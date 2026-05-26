import { motion, useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { IconPause, IconPlay, IconVolumeOff, IconVolumeOn } from "./VideoIcons";

const VIDEO_SRC = "/platform-demo.mp4";
const POSTER = "/hardware-tablet.png";

export function PlatformDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(sectionRef, { once: false, margin: "-15%" });
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const loadVideo = useCallback(() => {
    const v = videoRef.current;
    if (!v || loaded) return;
    v.src = VIDEO_SRC;
    v.load();
    setLoaded(true);
  }, [loaded]);

  const togglePlay = useCallback(async () => {
    const v = videoRef.current;
    if (!v) return;
    if (!loaded) {
      v.src = VIDEO_SRC;
      v.load();
      setLoaded(true);
      await new Promise<void>((resolve) => {
        if (v.readyState >= 2) resolve();
        else v.addEventListener("loadeddata", () => resolve(), { once: true });
      });
    }
    if (v.paused) {
      try {
        await v.play();
        setPlaying(true);
      } catch {
        /* autoplay policy */
      }
    } else {
      v.pause();
      setPlaying(false);
    }
  }, [loaded]);

  useEffect(() => {
    if (inView && !loaded) loadVideo();
  }, [inView, loaded, loadVideo]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, [loaded]);

  return (
    <section id="demo" className="platform-demo" ref={sectionRef}>
      <motion.div
        className="platform-demo__header"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <p className="section-tag">Plataforma en acción</p>
        <h2 className="section-title">
          Míralo
          <br />
          <span className="text-accent">funcionar.</span>
        </h2>
        <p className="section-lead">
          Recorrido real de Orion Fleet Control: mapa en vivo, operación de flota y la
          misma interfaz que usa tu equipo en turno — no un mockup de marketing.
        </p>
      </motion.div>

      <motion.div
        className="platform-demo__stage glass"
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <div className="platform-demo__chrome">
          <span className="platform-demo__dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="mono platform-demo__label">SynecT · Orion Fleet Control</span>
          <span className="platform-demo__live mono">
            <i aria-hidden />
            Demo en vivo
          </span>
        </div>

        <div className="platform-demo__viewport">
          <video
            ref={videoRef}
            className="platform-demo__video"
            poster={POSTER}
            playsInline
            muted={muted}
            loop
            preload="none"
            aria-label="Demostración en video de la plataforma SynecT"
          />

          {!playing && (
            <button
              type="button"
              className="platform-demo__play"
              onClick={togglePlay}
              aria-label={loaded ? "Reproducir demo" : "Cargar y reproducir demo"}
            >
              <span className="platform-demo__play-ring" aria-hidden />
              <span className="platform-demo__play-icon" aria-hidden>
                <IconPlay />
              </span>
              <span className="platform-demo__play-text">
                {loaded ? "Reproducir plataforma" : "Ver demo"}
              </span>
            </button>
          )}

          {playing && (
            <div className="platform-demo__controls">
              <button
                type="button"
                className="platform-demo__ctrl"
                onClick={togglePlay}
                aria-label="Pausar"
              >
                <IconPause />
              </button>
              <button
                type="button"
                className="platform-demo__ctrl"
                onClick={() => {
                  const v = videoRef.current;
                  if (!v) return;
                  v.muted = !v.muted;
                  setMuted(v.muted);
                }}
                aria-label={muted ? "Activar sonido" : "Silenciar"}
              >
                {muted ? <IconVolumeOff /> : <IconVolumeOn />}
              </button>
            </div>
          )}

          <div className="platform-demo__vignette" aria-hidden />
        </div>
      </motion.div>

      <p className="platform-demo__hint mono">
        Mapa · flotas · analítica · operación 24/7
      </p>
    </section>
  );
}
