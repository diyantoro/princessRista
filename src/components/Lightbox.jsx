import { useEffect, useLayoutEffect, useRef } from "react";
import config from "../config.js";
import { pad2, t } from "../lib/template.js";
import { CloseIcon } from "./icons.jsx";

export default function Lightbox({
  index,
  photo,
  originRect,
  missing,
  onClose,
  onImageError,
}) {
  const T = config.texts;
  const closeRef = useRef(null);
  const imageRef = useRef(null);

  // Foto "tumbuh" dari thumbnail yang diklik menuju posisi penuh.
  // Memakai Web Animations API supaya tidak bergantung pada timing requestAnimationFrame.
  useLayoutEffect(() => {
    const img = imageRef.current;
    if (!img || !originRect || typeof img.animate !== "function") {
      return undefined;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    const duration = reduced ? 280 : 720;
    let animation = null;

    const expand = () => {
      const target = img.getBoundingClientRect();
      if (!target.width || !target.height) {
        return;
      }

      const scale = Math.min(
        1,
        Math.max(0.08, originRect.width / target.width)
      );
      const dx =
        originRect.left + originRect.width / 2 - (target.left + target.width / 2);
      const dy =
        originRect.top + originRect.height / 2 - (target.top + target.height / 2);

      animation = img.animate(
        [
          {
            transform: `translate(${dx}px, ${dy}px) scale(${scale})`,
            borderRadius: "14px",
            opacity: 0.88,
          },
          {
            transform: "translate(0px, 0px) scale(1)",
            borderRadius: "18px",
            opacity: 1,
          },
        ],
        {
          duration,
          easing: "cubic-bezier(0.2, 0.86, 0.22, 1.02)",
          fill: "backwards",
        }
      );
    };

    if (img.complete && img.naturalWidth > 0) {
      expand();
    } else {
      img.addEventListener("load", expand, { once: true });
    }

    return () => {
      img.removeEventListener("load", expand);
      if (animation) {
        animation.cancel();
      }
    };
  }, [originRect, photo.path]);

  useEffect(() => {
    document.body.classList.add("no-scroll");

    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus();
    }, 40);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("no-scroll");
    };
  }, [onClose]);

  const alt = photo.caption
    ? `${t(T.gallery.photoAlt)} ${index + 1}: ${photo.caption}`
    : `${t(T.gallery.photoAlt)} ${index + 1}`;
  const caption = photo.caption || `${t(T.gallery.photoAlt)} ${index + 1}`;

  return (
    <div
      className="lightbox"
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t(T.gallery.dialogLabel)}
      aria-labelledby="lightboxCaption"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        className="lightbox__close icon-btn"
        id="lightboxClose"
        type="button"
        aria-label={t(T.gallery.closeLabel)}
      >
        <CloseIcon />
      </button>

      <figure className="lightbox__figure" id="lightboxFigure">
        <div className="lightbox__media">
          {!missing && (
            <img
              ref={imageRef}
              className="lightbox__image"
              id="lightboxImage"
              src={photo.path}
              alt={alt}
              onError={() => onImageError(index)}
            />
          )}
          <span
            className={`lightbox__fallback${missing ? " is-visible" : ""}`}
            id="lightboxFallback"
            aria-hidden="true"
          >
            <span className="photo-fallback__icon">♥</span>
            <span>
              {t(T.gallery.fallbackTitle)} · {pad2(index + 1)}
            </span>
          </span>
        </div>

        <figcaption className="lightbox__caption">
          <span className="lightbox__caption-text" id="lightboxCaption">
            {caption}
          </span>
          <span className="lightbox__counter" id="lightboxCounter">
            {index + 1} {t(T.gallery.counter)} {config.photos.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
