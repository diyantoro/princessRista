import { useEffect, useRef, useState } from "react";

// Durasi harus sejalan dengan `stage-out` di style.css.
const EXIT_MS = 290;

export default function ScreenStage({ screen, reducedMotion, children }) {
  const [view, setView] = useState(() => ({ screen, node: children }));
  const [leaving, setLeaving] = useState(false);
  const nodeRef = useRef(children);
  const timerRef = useRef(null);

  nodeRef.current = children;

  useEffect(() => {
    if (screen === view.screen) {
      return undefined;
    }

    if (reducedMotion) {
      setView({ screen, node: nodeRef.current });
      setLeaving(false);
      return undefined;
    }

    setLeaving(true);

    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setView({ screen, node: nodeRef.current });
      setLeaving(false);
      timerRef.current = null;
    }, EXIT_MS);

    return () => window.clearTimeout(timerRef.current);
  }, [screen, reducedMotion, view.screen]);

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
    },
    []
  );

  // Saat layar sudah sama, pakai children terbaru agar state di dalam layar
  // (misalnya animasi kado terbuka) tetap berjalan. Saat transisi keluar,
  // tampilkan salinan layar lama sampai animasinya selesai.
  const content = screen === view.screen ? children : view.node;

  return (
    <div
      className="screen-stage"
      id="screenStage"
      key={view.screen}
      data-phase={leaving ? "out" : "in"}
      inert={leaving}
    >
      {content}
    </div>
  );
}
