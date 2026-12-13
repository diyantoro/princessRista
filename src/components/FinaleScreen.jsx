import { useState } from "react";
import config from "../config.js";
import { t } from "../lib/template.js";
import { celebrateCoupon } from "../lib/confetti.js";
import { useHeadingFocus } from "../hooks/useHeadingFocus.js";
import { HeartIcon, RestartIcon } from "./icons.jsx";

export default function FinaleScreen({ reducedMotion, onRestart }) {
  const T = config.texts;
  const titleRef = useHeadingFocus();
  const [claimed, setClaimed] = useState(false);

  const claimCoupon = () => {
    if (claimed) {
      return;
    }

    setClaimed(true);
    celebrateCoupon(reducedMotion);
  };

  return (
    <section
      className="screen screen--finale"
      id="screen-finale"
      data-screen="finale"
      aria-labelledby="finaleTitle"
    >
      <span className="sparkle sparkle--four" aria-hidden="true">
        ✦
      </span>
      <span className="sparkle sparkle--five" aria-hidden="true">
        ✦
      </span>

      <div className="screen-inner finale-inner">
        <p className="eyebrow" id="finaleEyebrow">
          {t(T.finale.eyebrow)}
        </p>
        <h2
          ref={titleRef}
          className="display screen-title"
          id="finaleTitle"
          tabIndex={-1}
        >
          {t(T.finale.title)}
        </h2>
        <p className="lead lead--compact" id="finaleLead">
          {t(T.finale.lead)}
        </p>

        <div className="coupon-wrap">
          <div
            className={`coupon${claimed ? " is-claimed" : ""}`}
            id="coupon"
            role="img"
            aria-label={t(T.finale.couponLabel)}
          >
            <span
              className="coupon__notch coupon__notch--left"
              aria-hidden="true"
            ></span>
            <span
              className="coupon__notch coupon__notch--right"
              aria-hidden="true"
            ></span>
            <span className="coupon__kicker" id="couponKicker">
              {t(T.finale.couponKicker)}
            </span>
            <span className="coupon__heart" aria-hidden="true">
              ♥
            </span>
            <h3 className="coupon__title" id="couponTitle">
              {t(T.finale.couponTitle)}
            </h3>
            <p className="coupon__subtitle" id="couponSubtitle">
              {t(T.finale.couponSubtitle)}
            </p>
            <span className="coupon__rule" aria-hidden="true"></span>
            <p className="coupon__detail" id="couponDetail">
              {t(T.finale.couponDetail)}
            </p>
            <div className="coupon__meta">
              <span id="couponValidity">{t(T.finale.couponValidity)}</span>
              <span id="couponCode">{t(T.finale.couponCode)}</span>
            </div>
            {claimed && (
              <span className="coupon__stamp" id="couponStamp">
                {t(T.finale.stamp)}
              </span>
            )}
          </div>
        </div>

        {claimed && (
          <p className="claimed-note" id="claimedNote">
            {t(T.finale.claimedNote)}
          </p>
        )}

        <div className="finale-actions">
          <button
            className="btn btn--primary"
            id="claimBtn"
            type="button"
            onClick={claimCoupon}
            disabled={claimed}
            aria-disabled={claimed}
          >
            <HeartIcon />
            <span>{t(claimed ? T.finale.claimed : T.finale.claim)}</span>
          </button>

          <button
            className="btn btn--quiet"
            id="restartBtn"
            type="button"
            onClick={onRestart}
          >
            <RestartIcon />
            <span>{t(T.finale.restart)}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
