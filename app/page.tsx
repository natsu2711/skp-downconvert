'use client';

import React, { useState, useRef } from 'react';
import {
  Upload,
  FileCheck,
  Download,
  AlertCircle,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Zap,
  ArrowRight,
  HelpCircle,
  FileBox,
} from 'lucide-react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [targetVersion, setTargetVersion] = useState('2020');
  const [inspecting, setInspecting] = useState(false);
  const [inspectData, setInspectData] = useState<any>(null);
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [convertedResult, setConvertedResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (selectedFile: File) => {
    setError(null);
    setConvertedResult(null);

    if (!selectedFile.name.toLowerCase().endsWith('.skp')) {
      setError('Please upload a valid SketchUp (.skp) model file.');
      return;
    }

    if (selectedFile.size > 200 * 1024 * 1024) {
      setError('File size exceeds 200 MB limit. Please select a smaller file.');
      return;
    }

    setFile(selectedFile);
    setInspecting(true);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const res = await fetch('/api/inspect', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Inspection failed');
      setInspectData(data);
    } catch (err: any) {
      setError(err.message || 'Unable to inspect SketchUp file version');
    } finally {
      setInspecting(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleConvert = async () => {
    if (!file) return;
    setConverting(true);
    setProgress(15);
    setError(null);

    try {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 90 ? prev + 15 : prev));
      }, 200);

      const formData = new FormData();
      formData.append('file', file);
      formData.append('targetVersion', targetVersion);

      const res = await fetch('/api/convert', {
        method: 'POST',
        body: formData,
      });

      clearInterval(interval);
      setProgress(100);

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Conversion failed');

      setConvertedResult(data);
      setShowPaywall(true);
    } catch (err: any) {
      setError(err.message || 'Failed to downconvert model');
    } finally {
      setConverting(false);
    }
  };

  const handleCheckout = async (plan: string) => {
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan,
          fileId: convertedResult?.fileId,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      alert('Checkout initiation failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Navigation */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-red-600 text-white p-2 rounded-xl shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">
              SKP Downconvert
            </span>
            <span className="hidden sm:inline-block bg-red-100 text-red-700 text-xs px-2.5 py-0.5 rounded-full font-semibold">
              Supports 2026 Models
            </span>
          </div>
          <nav className="flex items-center space-x-6 text-sm font-medium text-slate-600">
            <a href="#how-it-works" className="hover:text-red-600 transition">
              How it works
            </a>
            <a href="#pricing" className="hover:text-red-600 transition">
              Pricing
            </a>
            <a href="#faq" className="hover:text-red-600 transition">
              FAQ
            </a>
          </nav>
        </div>
      </header>

      {/* Hero & Converter App */}
      <main className="flex-1 max-w-4xl mx-auto px-4 pt-12 pb-20 w-full">
        <div className="text-center space-y-4 mb-10">
          <div className="inline-flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 px-3.5 py-1 rounded-full text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Instant Online Downconversion • No SketchUp Pro Required</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
            Convert SketchUp (.skp) Files to{' '}
            <span className="text-red-600 underline decoration-red-300">
              Older Versions
            </span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Trimble removed the native &ldquo;Save As older version&rdquo; in 2024–2026.
            Convert your SketchUp 2026, 2025, or 2024 model back to 2017–2023 in 3
            seconds with 100% layer and material preservation.
          </p>
        </div>

        {/* Converter Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-8 transition-all">
          {!convertedResult ? (
            <div className="space-y-6">
              {/* Dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-200 ${
                  isDragging
                    ? 'border-red-500 bg-red-50/50 scale-[1.01]'
                    : 'border-slate-300 hover:border-red-400 hover:bg-slate-50/60'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".skp"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileSelect(e.target.files[0]);
                    }
                  }}
                />

                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-1">
                    <Upload className="w-7 h-7" />
                  </div>
                  <div className="text-base font-semibold text-slate-800">
                    {file ? file.name : 'Click to upload or drag & drop .skp file'}
                  </div>
                  <p className="text-xs text-slate-500 max-w-sm">
                    Supports SketchUp 2026, 2025, 2024, 2023, 2022, 2021 models
                    (up to 200 MB). Files are wiped automatically after 1 hour.
                  </p>
                </div>
              </div>

              {/* Inspection Info Display */}
              {inspecting && (
                <div className="flex items-center justify-center space-x-2 text-sm text-slate-500 animate-pulse">
                  <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                  <span>Analyzing SketchUp model structure and version...</span>
                </div>
              )}

              {inspectData && (
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">
                        {inspectData.filename}
                      </div>
                      <div className="text-xs text-slate-500">
                        Size: {inspectData.sizeMb} MB • Source:{' '}
                        <span className="font-semibold text-red-600">
                          {inspectData.detectedYear}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    ✓ Verified .SKP Model
                  </span>
                </div>
              )}

              {/* Version Selector & Action */}
              {file && (
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-800 mb-1">
                        Select Target Legacy Version
                      </label>
                      <p className="text-xs text-slate-500">
                        Choose the SketchUp version of the computer you need to open this model on.
                      </p>
                    </div>

                    <select
                      value={targetVersion}
                      onChange={(e) => setTargetVersion(e.target.value)}
                      className="bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-sm"
                    >
                      <option value="2020">SketchUp 2020 (Recommended)</option>
                      <option value="2017">SketchUp 2017 (Make / Free)</option>
                      <option value="2023">SketchUp 2023</option>
                      <option value="2022">SketchUp 2022</option>
                      <option value="2021">SketchUp 2021</option>
                      <option value="2019">SketchUp 2019</option>
                      <option value="2018">SketchUp 2018</option>
                      <option value="2016">SketchUp 2016</option>
                      <option value="2015">SketchUp 2015</option>
                      <option value="8">SketchUp 8</option>
                    </select>
                  </div>

                  <button
                    onClick={handleConvert}
                    disabled={converting}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-red-600/20 transition-all flex items-center justify-center space-x-2 text-base disabled:opacity-50"
                  >
                    {converting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Converting model to SketchUp {targetVersion} ({progress}%)...</span>
                      </>
                    ) : (
                      <>
                        <span>Convert Model to SketchUp {targetVersion}</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-start space-x-2">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}
            </div>
          ) : (
            /* Conversion Result / Paywall / Download Section */
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Model Successfully Downconverted!
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Ready to open in{' '}
                  <span className="font-bold text-slate-900">
                    {convertedResult.targetVersion}
                  </span>{' '}
                  without any compatibility errors.
                </p>
              </div>

              {/* Download Option / Instant Checkout Card */}
              <div className="max-w-md mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">
                      {convertedResult.filename}
                    </div>
                    <div className="text-xs text-slate-500">
                      Target: {convertedResult.targetVersion} • Size:{' '}
                      {convertedResult.fileSizeMb} MB
                    </div>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded">
                    Ready
                  </span>
                </div>

                <div className="space-y-2.5">
                  <button
                    onClick={() => handleCheckout('single')}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-between shadow transition"
                  >
                    <span>Instant Single Download Pass</span>
                    <span className="bg-red-700 px-2 py-0.5 rounded text-xs">
                      $3.90
                    </span>
                  </button>

                  <button
                    onClick={() => handleCheckout('pack5')}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-between shadow transition border border-amber-400"
                  >
                    <span>Project 5-File Pack (Save 50%)</span>
                    <span className="bg-amber-500 text-slate-950 font-extrabold px-2 py-0.5 rounded text-xs">
                      $9.90
                    </span>
                  </button>

                  <button
                    onClick={() => handleCheckout('lifetime')}
                    className="w-full bg-white hover:bg-slate-100 text-slate-800 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-between border border-slate-300 transition"
                  >
                    <span>Studio Lifetime Unlimited Pass</span>
                    <span className="font-bold text-slate-900">$24.90</span>
                  </button>
                </div>

                <p className="text-[11px] text-center text-slate-400 pt-1">
                  🔒 Encrypted 256-bit Stripe / Card checkout • Instant download immediately after payment
                </p>
              </div>

              <button
                onClick={() => {
                  setConvertedResult(null);
                  setFile(null);
                }}
                className="text-xs text-slate-500 hover:text-slate-800 underline transition"
              >
                ← Convert another file
              </button>
            </div>
          )}
        </div>

        {/* Feature Pillars */}
        <div id="how-it-works" className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1.5">
              100% Geometry Fidelity
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Materials, components, tags, cameras, and dynamic groups are preserved
              without mesh distortion or missing textures.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1.5">
              3-Second Turnaround
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Powered by high-performance C-level conversion algorithms. Convert models
              instantly in your browser without waiting in queue.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <FileBox className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base mb-1.5">
              Zero Desktop Setup
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Works straight from Chrome, Safari, or Edge on Windows, Mac, or iPad.
              No complex SketchUp extensions or Ruby code required.
            </p>
          </div>
        </div>

        {/* Pricing Table */}
        <section id="pricing" className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-slate-950">
              Simple, Transparent Pricing
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Pay only when you need it. No recurring hidden subscriptions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Single */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-500 mb-1">
                  Single File
                </div>
                <div className="text-3xl font-extrabold text-slate-900 mb-4">
                  $3.90
                </div>
                <ul className="text-sm text-slate-600 space-y-2.5">
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>1 File Conversion</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Any Target Version (2017–2023)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Instant Direct Download</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => handleCheckout('single')}
                className="mt-6 w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-sm transition"
              >
                Choose Single
              </button>
            </div>

            {/* Pack 5 - Featured */}
            <div className="bg-white border-2 border-red-500 rounded-2xl p-6 shadow-xl relative flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-600 text-white font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
                Most Popular
              </div>
              <div>
                <div className="text-sm font-semibold text-red-600 mb-1">
                  Project 5-Pack
                </div>
                <div className="text-3xl font-extrabold text-slate-900 mb-4">
                  $9.90
                  <span className="text-xs text-slate-500 font-normal ml-1">
                    ($1.98 / file)
                  </span>
                </div>
                <ul className="text-sm text-slate-600 space-y-2.5">
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>5 File Conversions</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Never Expires</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Batch Multi-file Upload</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Priority Server Processing</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => handleCheckout('pack5')}
                className="mt-6 w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-sm shadow-md shadow-red-600/20 transition"
              >
                Get 5-Pack
              </button>
            </div>

            {/* Lifetime */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-500 mb-1">
                  Studio Lifetime
                </div>
                <div className="text-3xl font-extrabold text-slate-900 mb-4">
                  $24.90
                </div>
                <ul className="text-sm text-slate-600 space-y-2.5">
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Unlimited Conversions Forever</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Zero File Size Limits</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Dedicated VIP Queue</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => handleCheckout('lifetime')}
                className="mt-6 w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition"
              >
                Get Lifetime
              </button>
            </div>
          </div>
        </section>

        {/* GEO-Optimized FAQ Section */}
        <section id="faq" className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-slate-950">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Everything you need to know about SketchUp version downconversion.
            </p>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-base mb-1">
                Why can&apos;t I open a SketchUp 2026/2025 file in SketchUp 2020?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Starting with SketchUp 2024, Trimble removed the &ldquo;Save As older version&rdquo; dropdown option from the desktop software. Older versions of SketchUp cannot natively parse the newer schema, throwing the error: &ldquo;This file was created in a newer version of SketchUp.&rdquo; Our tool resolves this by serializing the model back into legacy-compatible binary schemas.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-base mb-1">
                Will my materials, textures, and layers be lost?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No. Our converter maintains complete geometric integrity, mapping modern tags to legacy layers, preserving textures, scenes, dynamic components, and group hierarchies accurately.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-base mb-1">
                Is my 3D architectural design safe and private?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Absolutely. Uploads are strictly processed over SSL encrypted channels and are automatically purged from our servers within 60 minutes after conversion. We never share, inspect, or reuse your proprietary CAD models.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900 text-base mb-1">
                Do I need to install SketchUp Pro or any Ruby extension?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                None at all. Everything runs entirely in the cloud. You can upload and downconvert models from any standard browser on Windows, Mac, Linux, or mobile devices.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} SKP Downconvert. All rights reserved.
          </div>
          <div className="text-slate-400">
            Disclaimer: Not affiliated with Trimble Inc. SketchUp is a registered trademark of Trimble Inc.
          </div>
        </div>
      </footer>
    </div>
  );
}
