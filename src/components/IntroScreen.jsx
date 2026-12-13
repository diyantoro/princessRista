import config from "../config.js";
import { t } from "../lib/template.js";
import { useHeadingFocus } from "../hooks/useHeadingFocus.js";
import { ArrowIcon } from "./icons.jsx";

export default function IntroScreen({ opening, onOpen }) {
  const T = config.texts;
  const titleRef = useHeadingFocus();

  return (
    <section
      className="screen screen--intro"
      id="screen-intro"
      data-screen="intro"
      aria-labelledby="introTitle"
    >
      <span className="sparkle sparkle--one" aria-hidden="true">
        ✦
      </span>
      <span className="sparkle sparkle--two" aria-hidden="true">
        ✦
      </span>
      <span className="sparkle sparkle--three" aria-hidden="true">
        ✦
      </span>

      <div className="screen-inner intro-inner">
        <p className="eyebrow" id="introEyebrow">
          {t(T.intro.eyebrow)}
        </p>
        <h1
          ref={titleRef}
          className="display intro-title"
          id="introTitle"
          tabIndex={-1}
        >
          {t(T.intro.title)}
        </h1>
        <p className="fullname-line intro-fullname" id="introFullName">
          {config.recipient.fullName}
        </p>

        <div
          className="gift-wrap"
          role="button"
          tabIndex={opening ? -1 : 0}
          aria-label={t(T.intro.open)}
          onClick={() => {
            if (!opening) {
              onOpen();
            }
          }}
          onKeyDown={(event) => {
            if (
              !opening &&
              (event.key === "Enter" ||
                event.key === " " ||
                event.key === "Spacebar")
            ) {
              event.preventDefault();
              onOpen();
            }
          }}
        >
          <div
            className={`gift${opening ? " is-opening" : ""}`}
            id="giftBox"
            aria-hidden="true"
          >
            <span className="gift__shadow"></span>
            <span className="gift__lid">
              <span className="gift__bow gift__bow--left"></span>
              <span className="gift__bow gift__bow--right"></span>
              <span className="gift__knot"></span>
            </span>
            <span className="gift__box">
              <span className="gift__ribbon"></span>
              <span className="gift__pattern"></span>
            </span>
            <span className="gift__shine"></span>
          </div>
          <span className="gift-tag" id="giftTag">
            {t(T.intro.giftTag)}
          </span>
        </div>

        <p className="lead" id="introLead">
          {t(T.intro.lead)}
        </p>

        <button
          className="btn btn--primary"
          id="openBtn"
          type="button"
          onClick={onOpen}
          disabled={opening}
        >
          <span>{t(T.intro.open)}</span>
          <ArrowIcon />
        </button>
        <p className="hint" id="introHint">
          {t(T.intro.hint)}
        </p>
      </div>
    </section>
  );
}
