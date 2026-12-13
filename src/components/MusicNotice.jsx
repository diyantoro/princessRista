import config from "../config.js";
import { t } from "../lib/template.js";

export default function MusicNotice({ visible }) {
  const T = config.texts;

  return (
    <div
      className={`media-notice${visible ? " is-visible" : ""}`}
      id="musicNotice"
      role="status"
    >
      <span className="media-notice__icon" aria-hidden="true">
        ♪
      </span>
      <span>
        <strong id="musicNoticeTitle">{t(T.music.fallbackTitle)}</strong>
        <span id="musicNoticeText">{t(T.music.fallbackText)}</span>
      </span>
    </div>
  );
}
