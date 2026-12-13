import config from "../config.js";
import { t } from "../lib/template.js";
import { useHeadingFocus } from "../hooks/useHeadingFocus.js";
import { ArrowIcon } from "./icons.jsx";

export default function GreetingScreen({ onNext }) {
  const T = config.texts;
  const titleRef = useHeadingFocus();

  return (
    <section
      className="screen screen--greeting"
      id="screen-greeting"
      data-screen="greeting"
      aria-labelledby="greetingTitle"
    >
      <span className="floating-heart floating-heart--one" aria-hidden="true">
        ♥
      </span>
      <span className="floating-heart floating-heart--two" aria-hidden="true">
        ♥
      </span>
      <span className="floating-heart floating-heart--three" aria-hidden="true">
        ♥
      </span>

      <div className="screen-inner greeting-inner">
        <p className="eyebrow" id="greetingEyebrow">
          {t(T.greeting.eyebrow)}
        </p>
        <h2
          ref={titleRef}
          className="display greeting-title"
          id="greetingTitle"
          tabIndex={-1}
        >
          <span id="greetingLead">{t(T.greeting.titleLead)}</span>
          <span className="greeting-name" id="greetingName">
            {t(T.greeting.name)}
          </span>
        </h2>
        <p className="fullname-line" id="greetingFullName">
          {config.recipient.fullName}
        </p>
        <p className="lead" id="greetingSubtitle">
          {t(T.greeting.subtitle)}
        </p>
        <button
          className="btn btn--primary"
          id="greetingNext"
          type="button"
          onClick={onNext}
        >
          <span>{t(T.greeting.next)}</span>
          <ArrowIcon />
        </button>
      </div>

      <div className="birthday-badge" aria-hidden="true">
        <span className="birthday-badge__number" id="badgeNumber">
          {t(T.greeting.badgeNumber)}
        </span>
        <span className="birthday-badge__month" id="badgeMonth">
          {t(T.greeting.badgeMonth)}
        </span>
      </div>
    </section>
  );
}
