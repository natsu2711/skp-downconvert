export interface VocalWorkflowConfig {
  slug: string;
  title: string;
  desc: string;
  h1: string;
  accentH1: string;
  badge: string;
  mode: 'mix' | 'vocals' | 'instrumental';
}

export const VOCAL_WORKFLOWS: VocalWorkflowConfig[] = [
  {
    slug: 'extract-vocals-from-song',
    title: 'Extract Vocals from Song Online — AI Acapella Separator',
    desc: 'Extract studio-quality clean vocals from any song online. Isolate acapella stems with lossless 24-bit audio precision using neural AI.',
    h1: 'Extract Clean Vocals From Any Song',
    accentH1: 'Studio 24-Bit Acapella Isolation',
    badge: 'Acapella Stem Pipeline · Lossless WAV',
    mode: 'vocals',
  },
  {
    slug: 'remove-background-noise-from-podcast',
    title: 'Remove Background Noise from Podcast Online — AI Voice Cleaner',
    desc: 'Eliminate microphone hum, room echo, air conditioner rumble, and street noise from podcast and speech recordings online.',
    h1: 'Remove Background Noise From Podcasts',
    accentH1: 'Broadcast-Grade Speech Clarity',
    badge: 'Dialogue Isolation Engine · 48kHz',
    mode: 'vocals',
  },
  {
    slug: 'acapella-extractor-online',
    title: 'Acapella Extractor Online — Separate Voice from Music for DJs',
    desc: 'Online acapella extractor powered by neural audio stem separation. Built for DJs, remixers, mashups, and music producers.',
    h1: 'Online AI Acapella Extractor',
    accentH1: 'Built For DJs & Remix Producers',
    badge: 'DJ Stem Splitter · Zero Phase Artifacts',
    mode: 'vocals',
  },
  {
    slug: 'separate-music-from-video',
    title: 'Separate Music from Video Online (.MP4, .MOV) — Extract Dialogue',
    desc: 'Upload MP4 or MOV video and instantly isolate spoken voice from background music and sound effects for Premiere, DaVinci, or CapCut.',
    h1: 'Separate Music & Speech From Video',
    accentH1: 'Direct MP4 & MOV Stem Extraction',
    badge: 'Video Audio Splitter · Premiere Ready',
    mode: 'mix',
  },
  {
    slug: 'remove-vocals-make-karaoke',
    title: 'Remove Vocals & Make Karaoke Backing Tracks Online',
    desc: 'Strip vocal tracks from songs to create pristine stereo instrumental backing tracks for karaoke, singing practice, and covers.',
    h1: 'Remove Vocals For Karaoke Tracks',
    accentH1: 'Full-Stereo Minus-One Backing',
    badge: 'Karaoke Instrumental Maker · 48kHz',
    mode: 'instrumental',
  },
  {
    slug: 'clean-interview-audio-noise',
    title: 'Clean Interview Audio Noise Online — Crystal Clear Speech',
    desc: 'Clean noisy interview recordings captured on phones or in crowded cafes. Boost speech clarity for journalism and Whisper transcription.',
    h1: 'Clean Noisy Interview Recordings',
    accentH1: 'Instant Cafe & Street Noise Removal',
    badge: 'Interview Speech Cleaner · Whisper Ready',
    mode: 'vocals',
  },
  {
    slug: 'extract-speech-from-youtube-audio',
    title: 'Extract Speech from Audio & Video Online — Clean Dialogue Track',
    desc: 'Extract clean spoken dialogue from video and audio tracks for video editing, Whisper transcription, and accurate subtitling.',
    h1: 'Extract Spoken Dialogue From Audio',
    accentH1: 'Clean Voice Tracks For Editing',
    badge: 'Creator Dialogue Isolator · Instant Preview',
    mode: 'vocals',
  },
  {
    slug: 'ai-vocal-isolation-free',
    title: 'Free Online AI Vocal Isolation — Dual-Track Neural Audio Studio',
    desc: 'Try AI vocal isolation online with unlimited live A/B browser previewing and 1 free full stem export daily.',
    h1: 'Free Online AI Vocal Isolation',
    accentH1: 'Real-Time Dual-Track DAW Preview',
    badge: 'Meta Demucs v4 · Browser Studio',
    mode: 'mix',
  },
];

export const VOCAL_WORKFLOW_MAP: Record<string, VocalWorkflowConfig> =
  Object.fromEntries(VOCAL_WORKFLOWS.map((w) => [w.slug, w]));

export function getVocalWorkflowBySlug(slug: string): VocalWorkflowConfig | null {
  return VOCAL_WORKFLOW_MAP[slug.toLowerCase()] || null;
}
