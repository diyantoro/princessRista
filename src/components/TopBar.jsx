import config from "../config.js";
import { t } from "../lib/template.js";
import { MutedIcon, SoundIcon } from "./icons.jsx";

export default function TopBar({ musicStarted, muted, onToggleMute }) {
  const T = config.texts;

  return (
    <header className="topbar" id="topbar">
      <button
        className={`icon-btn${muted ? " is-muted" : ""}`}
        id="muteBtn"
        type="button"
        aria-label={t(muted ? T.music.unmuteLabel : T.music.muteLabel)}
        aria-pressed={muted}
        hidden={!musicStarted}
        onClick={onToggleMute}
      >
        <SoundIcon />
        <MutedIcon />
      </button>
    </header>
  );
}
