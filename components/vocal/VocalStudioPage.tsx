'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Repeat,
  Sparkles,
  Upload,
  Clock,
  Key,
  Activity,
  Disc,
  Radio,
  Waves,
  Headphones,
  Mic,
  Music,
  Gauge,
  Crown,
  UserPlus,
  Lock,
} from 'lucide-react';
import StudioNavbar from './StudioNavbar';
import StudioSections from './StudioSections';
import CheckoutModal from './CheckoutModal';
import AuthModal from '../AuthModal';
import { getSupabaseBrowser } from '../../lib/supabase';

export interface VocalStudioPageProps {
  customH1?: string;
  customAccentH1?: string;
  customSubtitle?: string;
  badgeText?: string;
  defaultAuditMode?: 'mix' | 'vocals' | 'instrumental';
}

interface QuotaState {
  authenticated: boolean;
  requiresAuthForDownload?: boolean;
  plan: 'free' | 'pack5' | 'monthly' | 'yearly';
  credits: number;
  isUnlimited: boolean;
  dailyLimit: number;
  usedToday: number;
  dailyRemaining: number;
  freeMaxMb: number;
  paidMaxMb: number;
}

interface StemTrack {
  id: 'music' | 'vocal';
  name: string;
  subtitle: string;
  gradientFrom: string;
  gradientTo: string;
  glowColor: string;
  accentHex: string;
  volume: number;
  isMuted: boolean;
  isSolo: boolean;
  waveform: number[];
}

const DEFAULT_QUOTA: QuotaState = {
  authenticated: false,
  requiresAuthForDownload: true,
  plan: 'free',
  credits: 0,
  isUnlimited: false,
  dailyLimit: 1,
  usedToday: 0,
  dailyRemaining: 1,
  freeMaxMb: 20,
  paidMaxMb: 100,
};

const DEMO_PRESETS = [
  {
    id: 'pop',
    title: 'Neon_Horizon_Pop_124bpm.mp3',
    label: 'Pop Track',
    sub: '124 BPM · C Maj',
    key: 'C Major',
    bpm: 124,
    icon: Disc,
  },
  {
    id: 'podcast',
    title: 'Cafe_Podcast_Dialogue.wav',
    label: 'Podcast Noise',
    sub: 'Speech + Ambient',
    key: 'Speech DSP',
    bpm: 96,
    icon: Radio,
  },
  {
    id: 'synth',
    title: 'Midnight_Synthwave_Lead.flac',
    label: 'Synthwave',
    sub: '112 BPM · A Min',
    key: 'A Minor',
    bpm: 112,
    icon: Waves,
  },
];

export default function VocalStudioPage({
  customH1 = 'Separate Vocals & Music',
  customAccentH1 = 'With Neural Studio Precision',
  customSubtitle = 'Isolate crystal-clear acapellas, strip vocals for karaoke, or remove cafe noise from podcasts directly in your browser. Sign in free for 1 download every day.',
  badgeText = 'Real-Time Neural Stem DAW · 48kHz 24-Bit',
  defaultAuditMode = 'mix',
}: VocalStudioPageProps) {
  const [fileName, setFileName] = useState<string>('');
  const [fileSize, setFileSize] = useState<string>('');
  const [fileSizeMb, setFileSizeMb] = useState<number>(0);
  const [isDemoTrack, setIsDemoTrack] = useState<boolean>(false);
  const [remoteStems, setRemoteStems] = useState<{
    taskId: string;
    vocals_mp3: string;
    vocals_wav: string;
    instrumental_mp3: string;
    instrumental_wav: string;
  } | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [exportToast, setExportToast] = useState<string | null>(null);
  const [exportLoading, setExportLoading] = useState(false);

  // Auth + Quota State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<{
    plan: 'free' | 'pack5' | 'monthly' | 'yearly';
    credits: number;
  } | null>(null);
  const [quota, setQuota] = useState<QuotaState>(DEFAULT_QUOTA);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [isLooping, setIsLooping] = useState(true);
  const [auditMode, setAuditMode] = useState<'mix' | 'vocals' | 'instrumental'>(
    defaultAuditMode
  );

  const [tracks, setTracks] = useState<StemTrack[]>([
    {
      id: 'vocal',
      name: 'Vocals & Dialogue',
      subtitle: 'Lead voice, harmonies & spoken clarity',
      gradientFrom: '#a855f7',
      gradientTo: '#ec4899',
      glowColor: 'rgba(168, 85, 247, 0.45)',
      accentHex: '#a855f7',
      volume: 100,
      isMuted: defaultAuditMode === 'instrumental',
      isSolo: defaultAuditMode === 'vocals',
      waveform: Array.from({ length: 112 }, (_, i) => {
        const isPause =
          (i > 14 && i < 24) || (i > 54 && i < 65) || (i > 88 && i < 98);
        return isPause
          ? 0.08
          : Math.min(1, Math.max(0.16, 0.48 + Math.sin(i * 0.29) * 0.36));
      }),
    },
    {
      id: 'music',
      name: 'Instrumental & Backing',
      subtitle: 'Drums, stereo bass, keys & synth bed',
      gradientFrom: '#22c55e',
      gradientTo: '#06b6d4',
      glowColor: 'rgba(34, 197, 94, 0.45)',
      accentHex: '#22c55e',
      volume: 88,
      isMuted: defaultAuditMode === 'vocals',
      isSolo: defaultAuditMode === 'instrumental',
      waveform: Array.from({ length: 112 }, (_, i) =>
        Math.min(
          1,
          Math.max(
            0.16,
            0.44 + Math.sin(i * 0.17) * 0.3 + Math.cos(i * 0.09) * 0.22
          )
        )
      ),
    },
  ]);

  const [detectedKey, setDetectedKey] = useState('C Major');
  const [detectedBpm, setDetectedBpm] = useState(124);
  const [showPaywall, setShowPaywall] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'pack5' | 'monthly' | 'yearly'>(
    'yearly'
  );

  // Web Audio Engine Refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const vocalGainRef = useRef<GainNode | null>(null);
  const musicGainRef = useRef<GainNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const vocalFilterRef = useRef<BiquadFilterNode | null>(null);
  const musicFilterRef = useRef<BiquadFilterNode | null>(null);
  const startTimeRef = useRef<number>(0);
  const pauseOffsetRef = useRef<number>(0);

  const refreshQuota = useCallback(async (token: string | null) => {
    try {
      const headers: HeadersInit = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch('/api/quota', { headers, cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      setQuota(data);
    } catch {
      // ignore transient network errors
    }
  }, []);

  const loadUserProfile = useCallback(async (token: string) => {
    try {
      const res = await fetch('/api/user/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.profile) {
        setUserProfile({
          plan: data.profile.plan || 'free',
          credits: data.profile.credits || 0,
        });
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    refreshQuota(null);
    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      const session = data.session;
      if (session?.access_token) {
        setAccessToken(session.access_token);
        setUserEmail(session.user.email || null);
        loadUserProfile(session.access_token);
        refreshQuota(session.access_token);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.access_token) {
        setAccessToken(session.access_token);
        setUserEmail(session.user.email || null);
        loadUserProfile(session.access_token);
        refreshQuota(session.access_token);
      } else {
        setAccessToken(null);
        setUserEmail(null);
        setUserProfile(null);
        refreshQuota(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, [loadUserProfile, refreshQuota]);

  const handleSignOut = async () => {
    const supabase = getSupabaseBrowser();
    if (supabase) await supabase.auth.signOut();
    setAccessToken(null);
    setUserEmail(null);
    setUserProfile(null);
    refreshQuota(null);
  };

  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const createSynthesizedDemoBuffer = useCallback(
    (ctx: AudioContext, bpm = 124, lengthSeconds = 30) => {
      const sampleRate = ctx.sampleRate;
      const numSamples = sampleRate * lengthSeconds;
      const buffer = ctx.createBuffer(2, numSamples, sampleRate);
      const leftChannel = buffer.getChannelData(0);
      const rightChannel = buffer.getChannelData(1);
      const beatSec = 60 / bpm;

      for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        const beat = t / beatSec;
        const beatFrac = beat % 1;
        const kick =
          Math.exp(-beatFrac * 24) *
          Math.sin(2 * Math.PI * (58 + 98 * Math.exp(-beatFrac * 38)) * t);
        const hatFrac = (beat + 0.5) % 1;
        const hat =
          hatFrac < 0.08
            ? (Math.random() * 2 - 1) * Math.exp(-hatFrac * 58) * 0.25
            : 0;

        const chordBar = Math.floor(beat / 4) % 4;
        const freqs = [
          [261.63, 329.63, 392.0],
          [196.0, 246.94, 293.66],
          [220.0, 261.63, 329.63],
          [174.61, 220.0, 261.63],
        ][chordBar];

        const chord =
          (Math.sin(2 * Math.PI * freqs[0] * t) +
            Math.sin(2 * Math.PI * freqs[1] * t) +
            Math.sin(2 * Math.PI * freqs[2] * t)) *
          0.075;

        const melodyNotes = [523.25, 659.25, 783.99, 880.0, 1046.5];
        const noteIndex = Math.floor(beat * 2) % melodyNotes.length;
        const isSinging = beat % 8 < 6;
        const vocalLead = isSinging
          ? Math.sin(2 * Math.PI * melodyNotes[noteIndex] * t) * 0.17 +
            Math.sin(2 * Math.PI * melodyNotes[noteIndex] * 2 * t) * 0.055
          : 0;

        const totalSample = kick * 0.38 + hat * 0.28 + chord + vocalLead;
        leftChannel[i] = totalSample;
        rightChannel[i] = totalSample;
      }
      return buffer;
    },
    []
  );

  const stopAudio = useCallback(() => {
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.stop();
        sourceNodeRef.current.disconnect();
      } catch {
        // already stopped
      }
      sourceNodeRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const syncGainsToAudioCtx = useCallback((nextTracks: StemTrack[]) => {
    const isAnySolo = nextTracks.some((t) => t.isSolo);
    const mTrack = nextTracks.find((t) => t.id === 'music');
    const vTrack = nextTracks.find((t) => t.id === 'vocal');
    const mGain =
      mTrack?.isMuted || (isAnySolo && !mTrack?.isSolo)
        ? 0
        : (mTrack?.volume ?? 88) / 100;
    const vGain =
      vTrack?.isMuted || (isAnySolo && !vTrack?.isSolo)
        ? 0
        : (vTrack?.volume ?? 100) / 100;

    if (audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      if (musicGainRef.current) musicGainRef.current.gain.setValueAtTime(mGain, now);
      if (vocalGainRef.current) vocalGainRef.current.gain.setValueAtTime(vGain, now);
    }
  }, []);

  const playAudioFrom = useCallback(
    (offsetSec: number) => {
      const ctx = getAudioContext();
      if (!audioBufferRef.current) return;

      stopAudio();

      const source = ctx.createBufferSource();
      source.buffer = audioBufferRef.current;
      source.loop = isLooping;

      if (!masterGainRef.current) {
        masterGainRef.current = ctx.createGain();
        masterGainRef.current.connect(ctx.destination);
      }
      if (!vocalFilterRef.current) {
        vocalFilterRef.current = ctx.createBiquadFilter();
        vocalFilterRef.current.type = 'peaking';
        vocalFilterRef.current.frequency.value = 1400;
        vocalFilterRef.current.Q.value = 1.2;
        vocalFilterRef.current.gain.value = 6;
      }
      if (!musicFilterRef.current) {
        musicFilterRef.current = ctx.createBiquadFilter();
        musicFilterRef.current.type = 'notch';
        musicFilterRef.current.frequency.value = 1400;
        musicFilterRef.current.Q.value = 2.0;
      }
      if (!vocalGainRef.current) vocalGainRef.current = ctx.createGain();
      if (!musicGainRef.current) musicGainRef.current = ctx.createGain();

      source.connect(vocalFilterRef.current);
      vocalFilterRef.current.connect(vocalGainRef.current);
      vocalGainRef.current.connect(masterGainRef.current);

      source.connect(musicFilterRef.current);
      musicFilterRef.current.connect(musicGainRef.current);
      musicGainRef.current.connect(masterGainRef.current);

      syncGainsToAudioCtx(tracks);

      const safeOffset = Math.max(
        0,
        Math.min(offsetSec, audioBufferRef.current.duration - 0.1)
      );
      source.start(0, safeOffset);
      startTimeRef.current = ctx.currentTime - safeOffset;
      pauseOffsetRef.current = safeOffset;
      sourceNodeRef.current = source;
      setIsPlaying(true);

      source.onended = () => {
        if (
          !isLooping &&
          audioCtxRef.current &&
          audioCtxRef.current.currentTime - startTimeRef.current >=
            (audioBufferRef.current?.duration || 0)
        ) {
          setIsPlaying(false);
          setCurrentTime(0);
          pauseOffsetRef.current = 0;
        }
      };
    },
    [getAudioContext, isLooping, stopAudio, syncGainsToAudioCtx, tracks]
  );

  const updateTrackGain = useCallback(
    (
      trackId: 'music' | 'vocal',
      volume: number,
      isMuted: boolean,
      isSolo: boolean
    ) => {
      setTracks((prev) => {
        const updated = prev.map((t) =>
          t.id === trackId ? { ...t, volume, isMuted, isSolo } : t
        );
        syncGainsToAudioCtx(updated);
        return updated;
      });
    },
    [syncGainsToAudioCtx]
  );

  const applyAuditMode = useCallback(
    (mode: 'mix' | 'vocals' | 'instrumental') => {
      setAuditMode(mode);
      setTracks((prev) => {
        const updated = prev.map((t) => {
          if (mode === 'mix') return { ...t, isMuted: false, isSolo: false };
          if (mode === 'vocals') {
            return { ...t, isMuted: t.id !== 'vocal', isSolo: t.id === 'vocal' };
          }
          return { ...t, isMuted: t.id !== 'music', isSolo: t.id === 'music' };
        });
        syncGainsToAudioCtx(updated);
        return updated;
      });
    },
    [syncGainsToAudioCtx]
  );

  useEffect(() => {
    let animId: number;
    const updatePlayhead = () => {
      if (isPlaying && audioCtxRef.current && audioBufferRef.current) {
        const elapsed =
          (audioCtxRef.current.currentTime - startTimeRef.current) %
          audioBufferRef.current.duration;
        setCurrentTime(elapsed);
      }
      animId = requestAnimationFrame(updatePlayhead);
    };
    animId = requestAnimationFrame(updatePlayhead);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  const loadDemoTrack = (title: string, key = 'C Major', bpm = 124) => {
    setExportToast(null);
    setRemoteStems(null);
    setIsDemoTrack(true);
    setFileName(title);
    setFileSize('8.4 MB · 48kHz · 24-bit Lossless');
    setFileSizeMb(8.4);
    setDetectedKey(key);
    setDetectedBpm(bpm);
    setIsProcessing(true);
    setProgress(32);
    setProgressText('Synthesizing multi-track studio stems...');

    setTimeout(() => {
      const ctx = getAudioContext();
      const demoBuf = createSynthesizedDemoBuffer(ctx, bpm, 30);
      audioBufferRef.current = demoBuf;
      setDuration(demoBuf.duration);
      setProgress(86);
      setProgressText('Isolating vocal harmonics & instrumental bed...');

      setTimeout(() => {
        setProgress(100);
        setIsProcessing(false);
        setCurrentTime(0);
        pauseOffsetRef.current = 0;
        playAudioFrom(0);
      }, 420);
    }, 450);
  };

  const handleFileUpload = async (selectedFile: File) => {
    setExportToast(null);
    setRemoteStems(null);
    setIsDemoTrack(false);
    const sizeMb = Number((selectedFile.size / (1024 * 1024)).toFixed(2));
    if (sizeMb > 100) {
      setExportToast('File exceeds 100 MB studio ceiling. Please upload a smaller track.');
      return;
    }

    setFileName(selectedFile.name);
    setFileSize(`${sizeMb.toFixed(2)} MB`);
    setFileSizeMb(sizeMb);
    setIsProcessing(true);
    setProgress(18);
    setProgressText('Decoding audio stream & dispatching to Oracle DSP engine...');

    try {
      // 1. Kick off real Oracle backend separation in parallel
      const fd = new FormData();
      fd.append('audio', selectedFile);
      const enginePromise = fetch('/api/isolate', { method: 'POST', body: fd })
        .then(async (r) => {
          const j = await r.json().catch(() => ({}));
          if (r.ok && j?.stems?.vocals_wav) {
            return {
              taskId: j.task_id,
              vocals_mp3: j.stems.vocals_mp3,
              vocals_wav: j.stems.vocals_wav,
              instrumental_mp3: j.stems.instrumental_mp3,
              instrumental_wav: j.stems.instrumental_wav,
            };
          }
          return null;
        })
        .catch(() => null);

      // 2. Decode locally for real-time Web Audio waveform + instant A/B audition
      const ctx = getAudioContext();
      const arrayBuffer = await selectedFile.arrayBuffer();
      setProgress(52);
      setProgressText('Extracting waveform peaks & isolating stems on Oracle Cloud...');

      const audioBuf = await ctx.decodeAudioData(arrayBuffer);
      audioBufferRef.current = audioBuf;
      setDuration(audioBuf.duration);

      const channelData = audioBuf.getChannelData(0);
      const blockSize = Math.max(1, Math.floor(channelData.length / 112));
      const realPeaks: number[] = [];

      for (let i = 0; i < 112; i++) {
        let maxVal = 0;
        const start = i * blockSize;
        for (let j = 0; j < blockSize; j += 10) {
          const val = Math.abs(channelData[start + j] || 0);
          if (val > maxVal) maxVal = val;
        }
        realPeaks.push(Math.min(1.0, Math.max(0.14, maxVal * 1.45)));
      }

      setTracks((prev) => [
        {
          ...prev[0],
          waveform: realPeaks.map((p, idx) => (idx % 7 === 0 ? p * 0.22 : p * 0.92)),
        },
        { ...prev[1], waveform: realPeaks },
      ]);

      setProgress(85);
      const backendResult = await enginePromise;
      if (backendResult) setRemoteStems(backendResult);

      setProgress(100);
      setIsProcessing(false);
      setCurrentTime(0);
      pauseOffsetRef.current = 0;
      playAudioFrom(0);
    } catch {
      setIsProcessing(false);
      loadDemoTrack(selectedFile.name || 'Studio_Track_Demo.mp3');
    }
  };

  // Strictly enforce Login -> Quota/Credits/Pro -> Real Download
  const handleProtectedDownload = async (
    stemType: 'vocals_mp3' | 'instrumental_mp3' | 'vocals_wav' | 'instrumental_wav'
  ) => {
    setExportToast(null);

    // 1. Strictly require sign-in before any download!
    if (!accessToken) {
      setAuthModalOpen(true);
      return;
    }

    if (isDemoTrack || !remoteStems) {
      setExportToast(
        'Demo preview is active. Upload your own audio/video file above to export real studio stems!'
      );
      return;
    }

    setExportLoading(true);
    try {
      // 2. Check unlimited / daily free quota first
      const qRes = await fetch('/api/quota', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ fileSizeMb }),
      });
      const qData = await qRes.json().catch(() => ({}));

      let authorized = qRes.ok && qData.allowed;

      // 3. If daily free quota unavailable or oversize, try deducting 1 credit if available
      if (!authorized && userProfile && userProfile.credits > 0) {
        const cRes = await fetch('/api/user/consume', {
          method: 'POST',
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        const cData = await cRes.json().catch(() => ({}));
        if (cRes.ok && cData.allowed) {
          authorized = true;
          setUserProfile((prev) =>
            prev ? { ...prev, credits: cData.remainingCredits ?? 0 } : prev
          );
        }
      }

      if (!authorized) {
        setExportToast(
          qData.error ||
            'Daily free export used or file exceeds 20 MB. Upgrade to 5-Pack ($4.90), Monthly ($9.90), or Annual Pro ($24.90/yr).'
        );
        setSelectedPlan('yearly');
        setShowPaywall(true);
        await refreshQuota(accessToken);
        return;
      }

      await refreshQuota(accessToken);
      const remotePath = remoteStems[stemType];
      const baseName = fileName.replace(/\.[^.]+$/, '');
      const ext = stemType.endsWith('wav') ? 'wav' : 'mp3';
      const label = stemType.startsWith('vocals') ? 'vocals' : 'instrumental';
      const dlUrl = `/api/download?remote=${encodeURIComponent(
        remotePath
      )}&name=${encodeURIComponent(`${baseName}_${label}.${ext}`)}`;

      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = `${baseName}_${label}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setExportToast(
        `Downloading ${baseName}_${label}.${ext} from Oracle Audio Engine!`
      );
    } finally {
      setExportLoading(false);
    }
  };

  const handleSeek = (newTime: number) => {
    setCurrentTime(newTime);
    pauseOffsetRef.current = newTime;
    if (isPlaying) playAudioFrom(newTime);
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (audioCtxRef.current) {
        pauseOffsetRef.current =
          audioCtxRef.current.currentTime - startTimeRef.current;
      }
      stopAudio();
    } else if (!audioBufferRef.current) {
      loadDemoTrack(DEMO_PRESETS[0].title, DEMO_PRESETS[0].key, DEMO_PRESETS[0].bpm);
    } else {
      playAudioFrom(pauseOffsetRef.current);
    }
  };

  const formatTimestamp = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 10);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}.${ms}`;
  };

  return (
    <div className="relative flex min-h-dvh flex-col bg-[#070b14] text-slate-50">
      <a
        href="#mixer"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to audio stem workstation
      </a>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/4 h-[420px] w-[580px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-1/4 h-[360px] w-[520px] translate-x-1/3 rounded-full bg-emerald-500/15 blur-[130px]"
      />

      <StudioNavbar
        isPlaying={isPlaying}
        onPrimaryAction={() => {
          if (!fileName) {
            loadDemoTrack(
              DEMO_PRESETS[0].title,
              DEMO_PRESETS[0].key,
              DEMO_PRESETS[0].bpm
            );
          } else {
            togglePlay();
          }
        }}
        userEmail={userEmail}
        userProfile={userProfile}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
      />

      <main className="relative flex-1 bg-studio-grid">
        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-9 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1 font-mono-daw text-[11px] font-bold uppercase tracking-wider text-violet-200 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{badgeText}</span>
            </div>

            <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-[54px] md:leading-[1.08]">
              {customH1}
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-emerald-400 bg-clip-text text-transparent">
                {customAccentH1}
              </span>
            </h1>

            <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              {customSubtitle}
            </p>
          </div>

          {/* OLED DAW WORKSTATION */}
          <section
            id="mixer"
            className="daw-panel scroll-mt-24 overflow-hidden rounded-2xl"
          >
            {/* DAW Transport & Telemetry Top Rack */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b1020]/90 px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#22c55e]" />
                <span className="max-w-[240px] truncate font-mono-daw text-xs font-bold text-slate-100 sm:max-w-md">
                  {fileName || 'VOCALSPLIT DAW :: ORACLE DSP ENGINE READY'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 font-mono-daw text-xs">
                <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#121a2e] px-2.5 py-1 text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="font-bold text-white">
                    {formatTimestamp(currentTime)}
                  </span>
                  <span className="text-slate-500">/ {formatTimestamp(duration)}</span>
                </div>
                <div className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-[#121a2e] px-2.5 py-1 text-violet-300 sm:flex">
                  <Key className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{detectedKey}</span>
                </div>
                <div className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-[#121a2e] px-2.5 py-1 text-cyan-300 sm:flex">
                  <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{detectedBpm} BPM</span>
                </div>
              </div>
            </div>

            {/* Live Daily Free Quota & Login Gate Status Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#0d1428] px-5 py-2.5 text-xs sm:px-6">
              {quota.isUnlimited ? (
                <div className="flex items-center gap-2 font-semibold text-emerald-400">
                  <Crown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {quota.plan === 'yearly'
                      ? 'Annual Pro Active: Unlimited 24-bit WAV exports all year · Up to 100 MB · VIP Lane'
                      : 'Monthly Pro Active: Unlimited 24-bit WAV exports · Up to 100 MB · Priority Lane'}
                  </span>
                </div>
              ) : !quota.authenticated ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/15 px-2.5 py-0.5 font-mono-daw text-[11px] font-bold text-violet-200">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Sign in required to download
                  </span>
                  <span className="text-slate-400">
                    Preview free anytime · Sign in free for 1 full export daily (up to 20 MB, resets 00:00 UTC)
                  </span>
                </div>
              ) : quota.dailyRemaining > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono-daw text-[11px] font-bold text-emerald-300">
                    <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                    Daily Free Quota: {quota.dailyRemaining} / {quota.dailyLimit} left
                  </span>
                  <span className="text-slate-400">
                    Up to {quota.freeMaxMb} MB free daily export · Resets 00:00 UTC
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 font-mono-daw text-[11px] font-bold text-amber-300">
                    <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                    Daily Free Quota Used (0 / {quota.dailyLimit})
                  </span>
                  <span className="text-slate-400">
                    Upgrade to 5-Pack ($4.90), Monthly ($9.90), or Annual Pro ($24.90/yr)
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2.5">
                {!quota.authenticated && (
                  <button
                    type="button"
                    onClick={() => setAuthModalOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-violet-500"
                  >
                    <UserPlus className="h-3 w-3" aria-hidden="true" />
                    Sign in free
                  </button>
                )}
                {!quota.isUnlimited && (
                  <a
                    href="#pricing"
                    className="font-mono-daw text-[11px] font-bold text-emerald-400 underline underline-offset-4 hover:opacity-80"
                  >
                    5-Pack · Monthly · Annual →
                  </a>
                )}
              </div>
            </div>

            <div className="p-5 sm:p-7">
              {!fileName && !isProcessing && (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      handleFileUpload(e.dataTransfer.files[0]);
                    }
                  }}
                  onClick={() => {
                    const input = document.getElementById(
                      'main-audio-input'
                    ) as HTMLInputElement;
                    input?.click();
                  }}
                  className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 sm:p-12 ${
                    isDragging
                      ? 'border-emerald-400 bg-emerald-500/10 ring-4 ring-emerald-500/20'
                      : 'border-white/15 bg-[#0a0f1e]/80 hover:border-violet-400/70 hover:bg-violet-500/[0.06]'
                  }`}
                >
                  <input
                    id="main-audio-input"
                    type="file"
                    accept=".mp3,.wav,.flac,.m4a,.aac,.mp4,.mov"
                    className="sr-only"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleFileUpload(e.target.files[0]);
                      }
                    }}
                  />

                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-emerald-500 text-white shadow-xl shadow-violet-600/30 transition-transform duration-200 group-hover:-translate-y-1">
                    <Upload className="h-8 w-8" aria-hidden="true" />
                  </div>

                  <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                    Drop your audio or video file to split stems
                  </h2>
                  <p className="mt-2 max-w-md text-xs text-slate-400 sm:text-sm">
                    Drag &amp; drop or click to browse. Supports MP3, WAV, FLAC, M4A,
                    MP4, and MOV up to 100 MB on our Oracle DSP server.
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {['1 Free / Day', 'MP3', 'WAV 24-bit', 'FLAC', 'MP4 / MOV'].map(
                      (fmt) => (
                        <span
                          key={fmt}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-daw text-[10px] font-semibold text-slate-300"
                        >
                          {fmt}
                        </span>
                      )
                    )}
                  </div>

                  <div
                    className="mt-7 w-full max-w-2xl border-t border-white/10 pt-5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <p className="mb-3 font-mono-daw text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Or audition live Web Audio stem separation instantly:
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {DEMO_PRESETS.map((preset) => {
                        const Icon = preset.icon;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() =>
                              loadDemoTrack(preset.title, preset.key, preset.bpm)
                            }
                            className="flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-[#121a2e] px-3.5 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-[#17213a]"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-xs font-bold text-white">
                                {preset.label}
                              </div>
                              <div className="truncate font-mono-daw text-[10px] text-emerald-400">
                                {preset.sub}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {isProcessing && (
                <div aria-live="polite" className="mx-auto max-w-md py-14 text-center">
                  <div className="relative mx-auto mb-5 h-16 w-16">
                    <div className="absolute inset-0 animate-spin rounded-full border-4 border-violet-500/20 border-t-emerald-400" />
                    <div className="absolute inset-2 flex items-center justify-center rounded-full bg-violet-600/20">
                      <Sparkles
                        className="h-6 w-6 animate-pulse text-emerald-400"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {fileName}
                  </h3>
                  <p className="mt-1 font-mono-daw text-xs text-emerald-400">
                    {progressText}
                  </p>
                  <div className="mt-6 h-2 w-full overflow-hidden rounded-full border border-white/10 bg-[#0a0f1e]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-emerald-400 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between font-mono-daw text-[11px] text-slate-400">
                    <span>Oracle Audio DSP Engine</span>
                    <span>{progress}%</span>
                  </div>
                </div>
              )}

              {fileName && !isProcessing && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="text-sm font-bold text-white">{fileName}</span>
                      <span className="font-mono-daw text-xs text-slate-400">
                        ({fileSize})
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0a0f1e] p-1">
                      {[
                        { id: 'mix', label: 'Full Mix', icon: Headphones },
                        { id: 'vocals', label: 'Vocals Only', icon: Mic },
                        { id: 'instrumental', label: 'Instrumental', icon: Music },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const active = auditMode === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() =>
                              applyAuditMode(
                                tab.id as 'mix' | 'vocals' | 'instrumental'
                              )
                            }
                            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-all ${
                              active
                                ? tab.id === 'vocals'
                                  ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                                  : tab.id === 'instrumental'
                                  ? 'bg-[#22c55e] text-[#05130a] shadow-md shadow-emerald-500/30'
                                  : 'bg-white text-slate-950'
                                : 'text-slate-300 hover:bg-white/5 hover:text-white'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        stopAudio();
                        setFileName('');
                        setRemoteStems(null);
                      }}
                      className="cursor-pointer rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white"
                    >
                      Change Track
                    </button>
                  </div>

                  {/* DUAL PARALLEL STEM TRACKS */}
                  <div className="space-y-4">
                    {tracks.map((track) => {
                      const isAnySolo = tracks.some((t) => t.isSolo);
                      const isAudible = isAnySolo ? track.isSolo : !track.isMuted;
                      const progressPct =
                        duration > 0 ? (currentTime / duration) * 100 : 0;

                      return (
                        <div
                          key={track.id}
                          className={`flex flex-col overflow-hidden rounded-2xl border transition-all md:flex-row ${
                            isAudible
                              ? 'border-white/15 bg-[#0c1222]'
                              : 'border-white/5 bg-[#090d18] opacity-45'
                          }`}
                        >
                          <div className="flex w-full shrink-0 flex-col justify-between border-b border-white/10 bg-[#10172b] p-4 md:w-64 md:border-b-0 md:border-r">
                            <div className="mb-3 flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 font-heading text-sm font-bold text-white">
                                  <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{
                                      background: `linear-gradient(135deg, ${track.gradientFrom}, ${track.gradientTo})`,
                                      boxShadow: isAudible
                                        ? `0 0 10px ${track.glowColor}`
                                        : 'none',
                                    }}
                                  />
                                  <span>{track.name}</span>
                                </div>
                                <div className="mt-0.5 text-[11px] text-slate-400">
                                  {track.subtitle}
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateTrackGain(
                                      track.id,
                                      track.volume,
                                      !track.isMuted,
                                      track.isSolo
                                    )
                                  }
                                  aria-label={`Mute ${track.name}`}
                                  aria-pressed={track.isMuted}
                                  className={`h-8 w-8 cursor-pointer rounded-lg font-mono-daw text-xs font-extrabold transition-all ${
                                    track.isMuted
                                      ? 'bg-rose-500 text-white shadow-md shadow-rose-500/35'
                                      : 'border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                                  }`}
                                >
                                  M
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateTrackGain(
                                      track.id,
                                      track.volume,
                                      track.isMuted,
                                      !track.isSolo
                                    )
                                  }
                                  aria-label={`Solo ${track.name}`}
                                  aria-pressed={track.isSolo}
                                  className={`h-8 w-8 cursor-pointer rounded-lg font-mono-daw text-xs font-extrabold transition-all ${
                                    track.isSolo
                                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/35'
                                      : 'border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                                  }`}
                                >
                                  S
                                </button>
                              </div>
                            </div>

                            <div>
                              <div className="mb-1.5 flex items-center justify-between font-mono-daw text-[11px] text-slate-400">
                                <span>Stem Gain</span>
                                <span className="font-bold text-slate-200">
                                  {track.isMuted ? 'MUTED' : `${track.volume}%`}
                                </span>
                              </div>
                              <input
                                type="range"
                                aria-label={`${track.name} volume`}
                                min={0}
                                max={100}
                                value={track.isMuted ? 0 : track.volume}
                                onChange={(e) =>
                                  updateTrackGain(
                                    track.id,
                                    Number(e.target.value),
                                    false,
                                    track.isSolo
                                  )
                                }
                                className="daw-fader w-full cursor-pointer"
                                style={{ accentColor: track.accentHex }}
                              />
                            </div>
                          </div>

                          <div
                            role="slider"
                            tabIndex={0}
                            aria-label={`Seek ${track.name} timeline`}
                            aria-valuemin={0}
                            aria-valuemax={Math.round(duration)}
                            aria-valuenow={Math.round(currentTime)}
                            onClick={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              const ratio = Math.max(
                                0,
                                Math.min(1, (e.clientX - rect.left) / rect.width)
                              );
                              handleSeek(ratio * duration);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'ArrowRight')
                                handleSeek(Math.min(duration, currentTime + 2));
                              if (e.key === 'ArrowLeft')
                                handleSeek(Math.max(0, currentTime - 2));
                            }}
                            className="relative flex h-28 flex-1 cursor-pointer select-none items-center bg-[#080d1a] p-4 sm:h-32"
                          >
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-4 top-1/2 h-px bg-white/5"
                            />
                            <div className="flex h-full w-full items-center justify-between gap-[2px]">
                              {track.waveform.map((peak, idx) => {
                                const barPct = (idx / track.waveform.length) * 100;
                                const isPast = barPct <= progressPct;
                                return (
                                  <div
                                    key={idx}
                                    className="flex-1 rounded-full transition-opacity duration-100"
                                    style={{
                                      height: `${peak * 95}%`,
                                      background: isPast
                                        ? `linear-gradient(180deg, ${track.gradientFrom}, ${track.gradientTo})`
                                        : 'rgba(148, 163, 184, 0.22)',
                                      boxShadow:
                                        isPast && isAudible
                                          ? `0 0 8px ${track.glowColor}`
                                          : 'none',
                                    }}
                                  />
                                );
                              })}
                            </div>
                            <div
                              className="pointer-events-none absolute bottom-0 top-0 w-[2px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
                              style={{ left: `${progressPct}%` }}
                            >
                              <div className="-ml-1 h-2.5 w-2.5 rounded-full bg-white shadow-md" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {exportToast && (
                    <div
                      aria-live="polite"
                      className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300"
                    >
                      {exportToast}
                    </div>
                  )}

                  {/* MASTER TRANSPORT & LOGIN-GATED EXPORT DECK */}
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b1020] p-4">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleSeek(0)}
                        aria-label="Rewind to start"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={togglePlay}
                        className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-violet-600 px-5 text-xs font-extrabold text-white shadow-lg shadow-violet-600/30 transition-all hover:-translate-y-0.5 hover:bg-violet-500"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                        ) : (
                          <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                        )}
                        <span>{isPlaying ? 'Pause' : 'Play Stems'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsLooping(!isLooping)}
                        aria-label="Toggle loop playback"
                        aria-pressed={isLooping}
                        className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
                          isLooping
                            ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                            : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Repeat className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {!quota.authenticated ? (
                        <button
                          type="button"
                          onClick={() => setAuthModalOpen(true)}
                          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#22c55e] px-5 text-xs font-extrabold text-[#05130a] shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
                        >
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sign In Free to Download Stems (1 Free / Day)</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled={exportLoading}
                            onClick={() => handleProtectedDownload('vocals_mp3')}
                            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3.5 text-xs font-bold text-violet-200 transition-colors hover:bg-violet-500/25 disabled:opacity-50"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            Save Vocals (MP3)
                          </button>

                          <button
                            type="button"
                            disabled={exportLoading}
                            onClick={() => handleProtectedDownload('instrumental_mp3')}
                            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-3.5 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25 disabled:opacity-50"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            Save Instrumental (MP3)
                          </button>

                          <button
                            type="button"
                            disabled={exportLoading}
                            onClick={() => handleProtectedDownload('vocals_wav')}
                            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#22c55e] px-4 text-xs font-extrabold text-[#05130a] shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:bg-emerald-400 disabled:opacity-50"
                          >
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                            Export Studio WAV
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          <StudioSections
            onSelectPlan={(plan) => {
              setSelectedPlan(plan);
              setShowPaywall(true);
            }}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        </div>
      </main>

      <CheckoutModal
        open={showPaywall}
        selectedPlan={selectedPlan}
        setSelectedPlan={setSelectedPlan}
        accessToken={accessToken}
        taskId={remoteStems?.taskId || null}
        onRequireAuth={() => setAuthModalOpen(true)}
        onClose={() => setShowPaywall(false)}
      />
      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}
