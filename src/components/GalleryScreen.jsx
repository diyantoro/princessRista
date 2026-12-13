import { useCallback, useRef, useState } from "react";
import config from "../config.js";
import { pad2, t } from "../lib/template.js";
import { useHeadingFocus } from "../hooks/useHeadingFocus.js";
import { ArrowIcon } from "./icons.jsx";
import Lightbox from "./Lightbox.jsx";

export default function GalleryScreen({ onNext }) {
  const T = config.texts;
  const titleRef = useHeadingFocus();
  const [photoState, setPhotoState] = useState(() =>
    config.photos.map(() => "unknown")
  );
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [lightboxOrigin, setLightboxOrigin] = useState(null);
  const lastFocused = useRef(null);

  const markPhotoMissing = useCallback((index) => {
    setPhotoState((previous) => {
      if (previous[index] === "missing") {
        return previous;
      }

      return previous.map((state, itemIndex) =>
        itemIndex === index ? "missing" : state
      );
    });
  }, []);

  const openLightbox = (index, trigger) => {
    lastFocused.current = trigger || document.activeElement;

    const rect = trigger ? trigger.getBoundingClientRect() : null;
    setLightboxOrigin(
      rect
        ? {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          }
        : null
    );
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(-1);

    const trigger = lastFocused.current;
    if (trigger && typeof trigger.focus === "function") {
      try {
        trigger.focus({ preventScroll: true });
      } catch (error) {
        trigger.focus();
      }
    }
  }, []);

  const activePhoto = lightboxIndex >= 0 ? config.photos[lightboxIndex] : null;

  return (
    <section
      className="screen screen--gallery"
      id="screen-gallery"
      data-screen="gallery"
      aria-labelledby="galleryTitle"
    >
      <div className="screen-inner gallery-inner">
        <p className="eyebrow" id="galleryEyebrow">
          {t(T.gallery.eyebrow)}
        </p>
        <h2
          ref={titleRef}
          className="display screen-title"
          id="galleryTitle"
          tabIndex={-1}
        >
          {t(T.gallery.title)}
        </h2>
        <p className="lead lead--compact" id="galleryLead">
          {t(T.gallery.lead)}
        </p>

        <div className="gallery-grid" id="galleryGrid">
          {config.photos.map((photo, index) => {
            const missing = photoState[index] === "missing";
            const alt = photo.caption
              ? `${t(T.gallery.photoAlt)} ${index + 1}: ${photo.caption}`
              : `${t(T.gallery.photoAlt)} ${index + 1}`;

            return (
              <button
                key={photo.path || index}
                className={`photo-card${missing ? " is-missing" : ""}`}
                type="button"
                aria-haspopup="dialog"
                aria-label={t(T.gallery.openLabel, { index: index + 1 })}
                onClick={(event) => openLightbox(index, event.currentTarget)}
              >
                <span className="photo-fallback" aria-hidden="true">
                  <span className="photo-fallback__icon">♥</span>
                  <span className="photo-fallback__label">
                    {t(T.gallery.fallbackTitle)}
                  </span>
                  <span className="photo-fallback__index">{pad2(index + 1)}</span>
                </span>

                {!missing && (
                  <img
                    alt={alt}
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                    src={photo.path}
                    onError={() => markPhotoMissing(index)}
                  />
                )}

                <span className="photo-card__badge" aria-hidden="true">
                  {pad2(index + 1)}
                </span>
                <span className="photo-card__peek" aria-hidden="true">
                  ↗
                </span>
              </button>
            );
          })}
        </div>

        <button
          className="btn btn--primary"
          id="galleryNext"
          type="button"
          onClick={onNext}
        >
          <span>{t(T.gallery.next)}</span>
          <ArrowIcon />
        </button>
      </div>

      {activePhoto && (
        <Lightbox
          index={lightboxIndex}
          photo={activePhoto}
          originRect={lightboxOrigin}
          missing={photoState[lightboxIndex] === "missing"}
          onClose={closeLightbox}
          onImageError={markPhotoMissing}
        />
      )}
    </section>
  );
}
