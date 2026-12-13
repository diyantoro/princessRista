import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import config from "../config.js";
import { t } from "../lib/template.js";
import { useHeadingFocus } from "../hooks/useHeadingFocus.js";
import { ArrowIcon } from "./icons.jsx";

export default function LetterScreen({ reducedMotion, onNext }) {
  const T = config.texts;
  const titleRef = useHeadingFocus();
  const cardRef = useRef(null);
  const letterTimer = useRef(null);
  const [typedCount, setTypedCount] = useState(0);
  const [complete, setComplete] = useState(false);

  const chars = useMemo(
    () => Array.from(String(config.letter.body || "")),
    []
  );

  const finishLetter = useCallback(
    (wasSkipped) => {
      if (letterTimer.current) {
        window.clearInterval(letterTimer.current);
        letterTimer.current = null;
      }

      setTypedCount(chars.length);
      setComplete(true);

      if (wasSkipped && cardRef.current) {
        cardRef.current.scrollTop = 0;
      }
    },
    [chars.length]
  );

  useEffect(() => {
    if (complete) {
      return undefined;
    }

    if (reducedMotion || chars.length === 0) {
      finishLetter(false);
      return undefined;
    }

    const step = chars.length > 300 ? 3 : chars.length > 120 ? 2 : 1;
    let count = 0;

    letterTimer.current = window.setInterval(() => {
      count = Math.min(chars.length, count + step);
      setTypedCount(count);

      if (count >= chars.length) {
        finishLetter(false);
      }
    }, Math.max(12, Number(config.letter.typingSpeed) || 26));

    return () => {
      if (letterTimer.current) {
        window.clearInterval(letterTimer.current);
        letterTimer.current = null;
      }
    };
  }, [chars, reducedMotion, finishLetter, complete]);

  useEffect(() => {
    if (!typedCount || complete) {
      return;
    }

    const card = cardRef.current;
    if (card && card.scrollHeight > card.clientHeight) {
      card.scrollTop = card.scrollHeight;
    }
  }, [typedCount, complete]);

  const skipLetter = () => {
    if (!complete) {
      finishLetter(true);
    }
  };

  const handleKeyDown = (event) => {
    if (
      !complete &&
      (event.key === "Enter" || event.key === " " || event.key === "Spacebar")
    ) {
      event.preventDefault();
      skipLetter();
    }
  };

  const letterText = [
    t(T.letter.greeting),
    config.letter.body,
    config.letter.closing,
    config.letter.signature,
  ]
    .filter(Boolean)
    .join("\n\n");

  return (
    <section
      className="screen screen--letter"
      id="screen-letter"
      data-screen="letter"
      aria-labelledby="letterTitle"
    >
      <div className="screen-inner letter-inner">
        <p className="eyebrow" id="letterEyebrow">
          {t(T.letter.eyebrow)}
        </p>
        <h2
          ref={titleRef}
          className="display screen-title"
          id="letterTitle"
          tabIndex={-1}
        >
          {t(T.letter.title)}
        </h2>

        <div
          ref={cardRef}
          className={`letter-card${complete ? " is-complete" : ""}`}
          id="letterCard"
          role={complete ? undefined : "button"}
          tabIndex={complete ? undefined : 0}
          aria-label={complete ? undefined : t(T.letter.hint)}
          aria-roledescription={t(T.letter.screenLabel)}
          onClick={skipLetter}
          onKeyDown={handleKeyDown}
        >
          <span className="letter-card__tape" aria-hidden="true"></span>
          <span className="letter-card__flower" aria-hidden="true">
            ❀
          </span>
          <p className="letter-greeting" id="letterGreeting">
            {t(T.letter.greeting)}
          </p>
          <p className="letter-body">
            <span id="letterBody" aria-hidden="true">
              {chars.slice(0, typedCount).join("")}
            </span>
            <span className="type-cursor" id="letterCursor" aria-hidden="true"></span>
          </p>
          <span className="sr-only" id="letterA11y">
            {letterText}
          </span>

          {complete && (
            <div className="letter-signature" id="letterSignature">
              <p id="letterClosing">{t(config.letter.closing)}</p>
              <p className="letter-signature__name" id="letterSignatureName">
                {t(config.letter.signature)}
              </p>
            </div>
          )}
        </div>

        <p
          className={`letter-hint${complete ? " is-hidden" : ""}`}
          id="letterHint"
          aria-hidden="true"
        >
          {t(T.letter.hint)}
        </p>

        <button
          className="btn btn--primary"
          id="letterNext"
          type="button"
          disabled={!complete}
          onClick={onNext}
        >
          <span>{t(T.letter.next)}</span>
          <ArrowIcon />
        </button>
      </div>
    </section>
  );
}
