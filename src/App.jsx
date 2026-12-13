import { useCallback, useEffect, useRef, useState } from "react";
import config from "./config.js";
import { t } from "./lib/template.js";
import { SCREENS } from "./lib/screens.js";
import { celebrateGreeting, resetConfetti } from "./lib/confetti.js";
import { useReducedMotion } from "./hooks/useReducedMotion.js";
import Atmosphere from "./components/Atmosphere.jsx";
import LockScreen from "./components/LockScreen.jsx";
import TopBar from "./components/TopBar.jsx";
import IntroScreen from "./components/IntroScreen.jsx";
import GreetingScreen from "./components/GreetingScreen.jsx";
import CandlesScreen from "./components/CandlesScreen.jsx";
import GalleryScreen from "./components/GalleryScreen.jsx";
import LetterScreen from "./components/LetterScreen.jsx";
import FinaleScreen from "./components/FinaleScreen.jsx";
import MusicNotice from "./components/MusicNotice.jsx";
import PreviewBadge from "./components/PreviewBadge.jsx";
import ScreenStage from "./components/ScreenStage.jsx";

const TARGET_TIME = new Date(config.event.iso).getTime();

export default function App() {
  const T = config.texts;
  const reducedMotion = useReducedMotion();

  const [preview] = useState(
    () => new URLSearchParams(window.location.search).get("preview") === "1"
  );
  const [initialScreen] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("screen");

    // Lompat langsung ke satu layar hanya di mode pratinjau.
    if (params.get("preview") === "1" && SCREENS.includes(requested)) {
      return requested;
    }

    return "intro";
  });
  const [initiallyLocked] = useState(
    () =>
      config.event.lockUntilEvent !== false &&
      !preview &&
      Number.isFinite(TARGET_TIME) &&
      Date.now() < TARGET_TIME
  );

  const [unlocked, setUnlocked] = useState(!initiallyLocked);
  const [currentScreen, setCurrentScreen] = useState(
    initiallyLocked ? null : initialScreen
  );
  const [opening, setOpening] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [noticeMounted, setNoticeMounted] = useState(false);
  const [noticeVisible, setNoticeVisible] = useState(false);

  const audioRef = useRef(null);
  const unlockedRef = useRef(!initiallyLocked);
  const screenRef = useRef(initiallyLocked ? null : initialScreen);
  const openedRef = useRef(false);
  const attemptedRef = useRef(false);
  const audioFailedRef = useRef(false);
  const reducedMotionRef = useRef(reducedMotion);
  const greetingCelebrated = useRef(false);
  const openingRef = useRef(false);
  const openTimer = useRef(null);
  const noticeTimers = useRef({ show: null, hide: null, unmount: null });

  useEffect(() => {
    document.title = t(T.pageTitle);
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", t(T.metaDescription));
    }
  }, [T]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.loop = true;
    audio.volume =
      typeof config.song.volume === "number" ? config.song.volume : 0.55;
  }, []);

  const clearNoticeTimers = useCallback(() => {
    const timers = noticeTimers.current;
    window.clearTimeout(timers.show);
    window.clearTimeout(timers.hide);
    window.clearTimeout(timers.unmount);
    timers.show = null;
    timers.hide = null;
    timers.unmount = null;
  }, []);

  const hideMusicNotice = useCallback(() => {
    clearNoticeTimers();
    setNoticeVisible(false);
    noticeTimers.current.unmount = window.setTimeout(() => {
      setNoticeMounted(false);
      noticeTimers.current.unmount = null;
    }, 320);
  }, [clearNoticeTimers]);

  const showMusicFallback = useCallback(() => {
    if (!openedRef.current) {
      return;
    }

    audioFailedRef.current = true;
    setMusicStarted(false);

    if (
      screenRef.current &&
      screenRef.current !== "greeting" &&
      screenRef.current !== "intro"
    ) {
      return;
    }

    clearNoticeTimers();
    setNoticeMounted(true);
    noticeTimers.current.show = window.setTimeout(() => {
      setNoticeVisible(true);
      noticeTimers.current.show = null;
    }, 20);
    noticeTimers.current.hide = window.setTimeout(hideMusicNotice, 8000);
  }, [clearNoticeTimers, hideMusicNotice]);

  const handlePlaying = () => {
    audioFailedRef.current = false;
    setMusicStarted(true);
    setMuted(audioRef.current ? audioRef.current.muted : false);
    hideMusicNotice();
  };

  const startMusic = useCallback(() => {
    const audio = audioRef.current;

    if (!config.song || !config.song.path || !audio) {
      showMusicFallback();
      return;
    }

    attemptedRef.current = true;

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          showMusicFallback();
        });
      }
    } catch (error) {
      showMusicFallback();
    }
  }, [showMusicFallback]);

  const toggleMute = useCallback(() => {
    if (!musicStarted) {
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.muted = !audio.muted;
    setMuted(audio.muted);
  }, [musicStarted]);

  const showScreen = useCallback((name) => {
    if (!SCREENS.includes(name)) {
      return;
    }

    screenRef.current = name;
    setCurrentScreen(name);
  }, []);

  const handleUnlock = useCallback(() => {
    if (unlockedRef.current) {
      return;
    }

    unlockedRef.current = true;
    setUnlocked(true);
    showScreen("intro");
  }, [showScreen]);

  const handleOpen = useCallback(() => {
    if (openingRef.current) {
      return;
    }

    openingRef.current = true;
    openedRef.current = true;
    setOpening(true);

    // Dipanggil langsung dari gestur pengguna agar diizinkan browser.
    startMusic();

    const delay = reducedMotionRef.current ? 20 : 620;
    openTimer.current = window.setTimeout(() => {
      showScreen("greeting");
      openingRef.current = false;
      setOpening(false);
      openTimer.current = null;
    }, delay);
  }, [showScreen, startMusic]);

  const handleRestart = useCallback(() => {
    if (openTimer.current) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }

    openingRef.current = false;
    setOpening(false);
    openedRef.current = false;

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch (error) {
        // Sebagian browser menolak seek saat metadata belum siap. Aman dilewati.
      }
      audio.muted = false;
    }

    attemptedRef.current = false;
    audioFailedRef.current = false;
    setMusicStarted(false);
    setMuted(false);
    greetingCelebrated.current = false;

    clearNoticeTimers();
    setNoticeMounted(false);
    setNoticeVisible(false);

    resetConfetti();
    showScreen("intro");
  }, [clearNoticeTimers, showScreen]);

  useEffect(() => {
    if (!currentScreen) {
      return undefined;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    if (screenRef.current !== "greeting" && audioFailedRef.current) {
      hideMusicNotice();
    }

    if (currentScreen === "greeting" && !greetingCelebrated.current) {
      greetingCelebrated.current = true;
      const reduced = reducedMotionRef.current;
      window.setTimeout(() => {
        if (screenRef.current === "greeting") {
          celebrateGreeting(reduced);
        }
      }, reduced ? 0 : 360);
    }

    return undefined;
  }, [currentScreen, hideMusicNotice]);

  useEffect(
    () => () => {
      if (openTimer.current) {
        window.clearTimeout(openTimer.current);
      }
      clearNoticeTimers();
    },
    [clearNoticeTimers]
  );

  return (
    <>
      <Atmosphere />

      {!unlocked ? (
        <LockScreen onUnlock={handleUnlock} />
      ) : (
        <>
          <TopBar
            musicStarted={musicStarted}
            muted={muted}
            onToggleMute={toggleMute}
          />

          <main id="app">
            <ScreenStage screen={currentScreen} reducedMotion={reducedMotion}>
              {currentScreen === "intro" && (
                <IntroScreen opening={opening} onOpen={handleOpen} />
              )}
              {currentScreen === "greeting" && (
                <GreetingScreen onNext={() => showScreen("candles")} />
              )}
              {currentScreen === "candles" && (
                <CandlesScreen
                  reducedMotion={reducedMotion}
                  onNext={() => showScreen("gallery")}
                />
              )}
              {currentScreen === "gallery" && (
                <GalleryScreen onNext={() => showScreen("letter")} />
              )}
              {currentScreen === "letter" && (
                <LetterScreen
                  reducedMotion={reducedMotion}
                  onNext={() => showScreen("finale")}
                />
              )}
              {currentScreen === "finale" && (
                <FinaleScreen
                  reducedMotion={reducedMotion}
                  onRestart={handleRestart}
                />
              )}
            </ScreenStage>
          </main>
        </>
      )}

      {preview && <PreviewBadge />}
      {noticeMounted && <MusicNotice visible={noticeVisible} />}

      <audio
        ref={audioRef}
        id="bgMusic"
        src={config.song && config.song.path ? config.song.path : undefined}
        loop
        playsInline
        preload="none"
        muted={muted}
        onPlaying={handlePlaying}
        onError={() => {
          if (attemptedRef.current) {
            showMusicFallback();
          }
        }}
      />
    </>
  );
}
