import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Code2,
  Compass,
  Play,
  Square,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  GENIE_WORLD_PRESETS,
  GenieWorldPreset,
} from '../data/portfolioData';
import {
  GenieMoveInput,
  GenieWorldSession,
  startGenieWorld,
} from '../lib/genieClient';

const KEY_MAP: Record<string, GenieMoveInput> = {
  KeyW: 'key_w',
  KeyA: 'key_a',
  KeyS: 'key_s',
  KeyD: 'key_d',
  ArrowUp: 'arrow_up',
  ArrowDown: 'arrow_down',
  ArrowLeft: 'arrow_left',
  ArrowRight: 'arrow_right',
};

export function GenieWorldStudio() {
  const [activeTab, setActiveTab] = useState<'projects' | 'world'>('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    FEATURED_PROJECTS[0].id,
  );

  const [selectedPreset, setSelectedPreset] = useState<GenieWorldPreset>(
    GENIE_WORLD_PRESETS[0],
  );
  const [worldPrompt, setWorldPrompt] = useState<string>(
    GENIE_WORLD_PRESETS[0].prompt,
  );
  const [customSteer, setCustomSteer] = useState<string>('');
  const [status, setStatus] = useState<
    'idle' | 'connecting' | 'live' | 'stopping' | 'error'
  >('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(120);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sessionRef = useRef<GenieWorldSession | null>(null);
  const pressedKeysRef = useRef<Set<GenieMoveInput>>(new Set());

  const stopSession = async () => {
    const active = sessionRef.current;
    sessionRef.current = null;
    pressedKeysRef.current.clear();
    if (active) {
      setStatus('stopping');
      await active.stop();
    }
    setStatus('idle');
    setRemainingSeconds(120);
  };

  useEffect(() => {
    return () => {
      const active = sessionRef.current;
      sessionRef.current = null;
      if (active) {
        void active.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (status !== 'live') return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  useEffect(() => {
    if (status !== 'live') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')
      ) {
        return;
      }
      const mapped = KEY_MAP[e.code];
      if (!mapped || e.repeat || !sessionRef.current) return;
      if (e.code.startsWith('Arrow')) {
        e.preventDefault();
      }
      if (!pressedKeysRef.current.has(mapped)) {
        pressedKeysRef.current.add(mapped);
        void sessionRef.current.sendKey('key_down', mapped);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const mapped = KEY_MAP[e.code];
      if (!mapped || !sessionRef.current) return;
      if (pressedKeysRef.current.has(mapped)) {
        pressedKeysRef.current.delete(mapped);
        void sessionRef.current.sendKey('key_up', mapped);
      }
    };

    const handleBlur = () => {
      if (!sessionRef.current) return;
      for (const k of pressedKeysRef.current) {
        void sessionRef.current.sendKey('key_up', k);
      }
      pressedKeysRef.current.clear();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [status]);

  const handleLaunchWorld = async () => {
    if (status === 'connecting' || status === 'live') return;
    setErrorMsg(null);
    setStatus('connecting');
    setRemainingSeconds(120);

    try {
      const resp = await fetch('/api/genie/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = (await resp.json()) as {
        interactionId?: string;
        authToken?: string;
        error?: string;
      };

      if (!resp.ok || !data.interactionId || !data.authToken) {
        throw new Error(
          data.error || "Serverdan Genie 4 sessiyasi uchun ruxsat olinmadi.",
        );
      }

      const videoEl = videoRef.current;
      if (!videoEl) {
        throw new Error('Video elementi tayyor emas.');
      }

      const started = await startGenieWorld(
        videoEl,
        data.interactionId,
        data.authToken,
        worldPrompt.trim() || selectedPreset.prompt,
        (errMessage) => {
          setErrorMsg(errMessage);
          setStatus('error');
          sessionRef.current = null;
        },
        () => {
          sessionRef.current = null;
          setStatus('idle');
          setRemainingSeconds(120);
        },
      );

      sessionRef.current = started;
      setStatus('live');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Interaktiv dunyoni ishga tushirishda xatolik yuz berdi.',
      );
      setStatus('error');
    }
  };

  const handleSteer = (text: string) => {
    if (!sessionRef.current || status !== 'live' || !text.trim()) return;
    void sessionRef.current.steerWorld(text.trim());
  };

  const activeProject =
    FEATURED_PROJECTS.find((p) => p.id === selectedProjectId) ??
    FEATURED_PROJECTS[0];

  return (
    <section
      id="loyihalar"
      className="mx-auto max-w-6xl px-6 py-20 border-t border-slate-800/80"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-cyan-400">
            Amaliyot va Tajribalar
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            LOYIHALARIM & INTERAKTIV STUDIYA
          </h2>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#111827] p-1 self-start"
          role="tablist"
          aria-label="Loyiha bo'limlari"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'projects'}
            onClick={() => setActiveTab('projects')}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-cyan-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            Dasturiy Loyihalar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'world'}
            onClick={() => setActiveTab('world')}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'world'
                ? 'bg-cyan-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            Interaktiv Dunyolar
          </button>
        </div>
      </div>

      {activeTab === 'projects' ? (
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-4">
            {FEATURED_PROJECTS.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`w-full text-left rounded-xl border p-5 transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-cyan-400/60 bg-[#131D33] shadow-[0_0_24px_-8px_rgba(34,211,238,0.25)]'
                      : 'border-slate-800 bg-[#0F172A]/85 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-base font-semibold text-white">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-cyan-400">
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{project.stack}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {activeProject.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {activeProject.stack} · {activeProject.highlights.join(' · ')}
                  </p>
                </div>
                <span className="font-mono text-xs text-cyan-400">
                  Kod namunasi
                </span>
              </div>

              <pre className="mt-5 overflow-x-auto rounded-lg border border-slate-800/90 bg-[#070C17] p-4 font-mono text-xs leading-relaxed text-cyan-100">
                <code>{activeProject.codePreview}</code>
              </pre>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
              <span>Algoritmik yondashuv va amaliy kodlash tajribasi</span>
              <button
                type="button"
                onClick={() => setActiveTab('world')}
                className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Interaktiv Dunyo Studiyasini sinash →
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-5 rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <div>
              <h3 className="text-base font-semibold text-white">
                Genie 4 Interaktiv Dunyo Yaratish
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Matnli tavsif asosida real vaqtda boshqariladigan 3D dunyo
                oqimini ishga tushiring va W, A, S, D tugmalari bilan
                harakatlaning.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-slate-300">
                Tayyor ssenariyni tanlang
              </span>
              <div className="grid grid-cols-1 gap-2">
                {GENIE_WORLD_PRESETS.map((preset) => {
                  const active = preset.id === selectedPreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      disabled={status === 'live' || status === 'connecting'}
                      onClick={() => {
                        setSelectedPreset(preset);
                        setWorldPrompt(preset.prompt);
                      }}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer disabled:opacity-60 ${
                        active
                          ? 'border-cyan-400/60 bg-cyan-400/10 text-white'
                          : 'border-slate-800 bg-[#0B1120] text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span className="font-medium">{preset.title}</span>
                      <span className="text-slate-400">{preset.category}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="world-prompt-input"
                className="text-xs font-medium text-slate-300"
              >
                Dunyo tavsifi
              </label>
              <textarea
                id="world-prompt-input"
                rows={3}
                value={worldPrompt}
                disabled={status === 'live' || status === 'connecting'}
                onChange={(e) => setWorldPrompt(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-[#0B1120] p-3 text-xs leading-relaxed text-slate-200 focus:border-cyan-400 focus:outline-none disabled:opacity-60"
                placeholder="Birinchi shaxs ko'rinishidagi interaktiv dunyoni tasvirlang..."
              />
            </div>

            <div className="flex items-center gap-3">
              {status !== 'live' ? (
                <button
                  type="button"
                  disabled={status === 'connecting' || status === 'stopping'}
                  onClick={() => void handleLaunchWorld()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  <Play className="h-4 w-4" />
                  {status === 'connecting'
                    ? 'Ulanmoqda...'
                    : 'Dunyoni Yaratish'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void stopSession()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-400 cursor-pointer whitespace-nowrap"
                >
                  <Square className="h-4 w-4" />
                  Sessiyani To‘xtatish
                </button>
              )}
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs leading-relaxed text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-5">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-slate-800 bg-[#070C17]">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
              {status !== 'live' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#070C17]/90 p-6 text-center">
                  <Compass className="h-9 w-9 text-cyan-400/80" />
                  <p className="mt-3 text-sm font-medium text-slate-200">
                    {status === 'connecting'
                      ? 'WebRTC dunyo oqimi tayyorlanmoqda...'
                      : 'Real vaqtli interaktiv dunyo ekrani'}
                  </p>
                  <p className="mt-1 max-w-md text-xs text-slate-400">
                    Boshlash tugmasini bosing. Ulangandan so‘ng W, A, S, D yoki
                    yo‘nalish tugmalari orqali harakatlaning.
                  </p>
                </div>
              )}

              {status === 'live' && (
                <div className="absolute top-3 right-3 rounded-md bg-slate-950/80 px-2.5 py-1 font-mono text-xs tabular-nums text-cyan-300 border border-cyan-400/30">
                  {remainingSeconds}s
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-slate-800/80 pt-4">
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { key: 'key_w', label: 'W', icon: ArrowUp },
                    { key: 'key_a', label: 'A', icon: ArrowLeft },
                    { key: 'key_s', label: 'S', icon: ArrowDown },
                    { key: 'key_d', label: 'D', icon: ArrowRight },
                  ] as const
                ).map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    disabled={status !== 'live'}
                    onMouseDown={() =>
                      sessionRef.current?.sendKey('key_down', key)
                    }
                    onMouseUp={() =>
                      sessionRef.current?.sendKey('key_up', key)
                    }
                    onMouseLeave={() =>
                      sessionRef.current?.sendKey('key_up', key)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700 bg-[#0B1120] text-xs font-mono font-semibold text-slate-200 hover:border-cyan-400/50 disabled:opacity-40 cursor-pointer"
                    aria-label={`${label} harakat`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                ))}
                <span className="ml-2 text-xs text-slate-400">
                  Harakat boshqaruvi
                </span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSteer(customSteer);
                  setCustomSteer('');
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={customSteer}
                  disabled={status !== 'live'}
                  onChange={(e) => setCustomSteer(e.target.value)}
                  placeholder="Yo'nalish buyrug'i..."
                  className="w-44 rounded-md border border-slate-800 bg-[#0B1120] px-3 py-1.5 text-xs text-slate-200 focus:border-cyan-400 focus:outline-none disabled:opacity-40"
                />
                <button
                  type="submit"
                  disabled={status !== 'live' || !customSteer.trim()}
                  className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/20 disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  Yo‘naltirish
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
