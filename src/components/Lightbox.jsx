import { useEffect, useRef } from "react";
import config from "../config.js";
import { pad2, t } from "../lib/template.js";
import { CloseIcon } from "./icons.jsx";

export default function Lightbox({ index, photo, missing, onClose, onImageError }) {
  const T = config.texts;
  const closeRef = useRef(null);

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
