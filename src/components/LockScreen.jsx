import { useEffect, useMemo, useState } from "react";
import config from "../config.js";
import { pad2, t } from "../lib/template.js";

const TARGET_TIME = new Date(config.event.iso).getTime();

function getBadgeParts() {
  try {
    const parts = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      timeZone: "Asia/Jakarta",
    }).formatToParts(new Date(config.event.iso));

    const day = parts.find((part) => part.type === "day");
    const month = parts.find((part) => part.type === "month");

    return {
      date: day ? day.value : "--",
      month: month ? month.value.replace(".", "").toUpperCase() : "---",
    };
  } catch (error) {
    return { date: "--", month: "---" };
  }
}

function getRemainingParts(remaining) {
  const totalSeconds = Math.max(0, Math.floor(remaining / 1000));

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export default function LockScreen({ onUnlock }) {
  const T = config.texts;
  const [remaining, setRemaining] = useState(() => TARGET_TIME - Date.now());
  const badge = useMemo(getBadgeParts, []);

  useEffect(() => {
    const tick = () => setRemaining(TARGET_TIME - Date.now());
    tick();

    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!Number.isFinite(TARGET_TIME) || remaining <= 0) {
      onUnlock();
    }
  }, [remaining, onUnlock]);

  const { days, hours, minutes, seconds } = getRemainingParts(remaining);
  const labels = T.lock.labels;
  const countdownLabel =
    `${T.lock.countdownLabel}: ${days} ${labels.days}, ${hours} ${labels.hours}, ` +
    `${minutes} ${labels.minutes}, ${seconds} ${labels.seconds}`;

  return (
    <section className="lock-screen" id="lockScreen" aria-labelledby="lockTitle">
      <div className="lock-inner">
        <p className="eyebrow" id="lockEyebrow">
          {t(T.lock.eyebrow)}
        </p>
        <h1 className="display lock-title" id="lockTitle">
          {t(T.lock.title)}
        </h1>
        <p className="lock-lead" id="lockLead">
          {t(T.lock.lead)}
        </p>

        <div className="keepsake" aria-hidden="true">
          <span className="keepsake__ribbon keepsake__ribbon--left"></span>
          <span className="keepsake__ribbon keepsake__ribbon--right"></span>
          <span className="keepsake__card">
            <span className="keepsake__date" id="lockBadgeDate">
              {badge.date}
            </span>
            <span className="keepsake__month" id="lockBadgeMonth">
              {badge.month}
            </span>
            <span className="keepsake__heart">♥</span>
          </span>
        </div>

        <div className="countdown-wrap">
          <p className="countdown-until">
            <span id="lockUntil">{t(T.lock.until)}</span>
            <strong id="lockDate">{config.event.displayDate}</strong>
          </p>
          <div
            className="countdown"
            id="countdown"
            role="timer"
            aria-live="off"
            aria-label={countdownLabel}
          >
            <div className="countdown__unit">
              <span className="countdown__value" id="countdownDays">
                {pad2(days)}
              </span>
              <span className="countdown__label" id="countdownDaysLabel">
                {labels.days}
              </span>
            </div>
            <span className="countdown__colon" aria-hidden="true">
              :
            </span>
            <div className="countdown__unit">
              <span className="countdown__value" id="countdownHours">
                {pad2(hours)}
              </span>
              <span className="countdown__label" id="countdownHoursLabel">
                {labels.hours}
              </span>
            </div>
            <span className="countdown__colon" aria-hidden="true">
              :
            </span>
            <div className="countdown__unit">
              <span className="countdown__value" id="countdownMinutes">
                {pad2(minutes)}
              </span>
              <span className="countdown__label" id="countdownMinutesLabel">
                {labels.minutes}
              </span>
            </div>
            <span className="countdown__colon" aria-hidden="true">
              :
            </span>
            <div className="countdown__unit">
              <span className="countdown__value" id="countdownSeconds">
                {pad2(seconds)}
              </span>
              <span className="countdown__label" id="countdownSecondsLabel">
                {labels.seconds}
              </span>
            </div>
          </div>
        </div>

        <p className="lock-note" id="lockNote">
          {t(T.lock.note)}
        </p>
      </div>
    </section>
  );
}
