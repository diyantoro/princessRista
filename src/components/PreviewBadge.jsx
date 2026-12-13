import config from "../config.js";
import { t } from "../lib/template.js";

const stamp = typeof __BUILD_STAMP__ === "string" ? __BUILD_STAMP__ : "";

export default function PreviewBadge() {
  return (
    <div className="preview-badge" id="previewBadge">
      {t(config.texts.previewBadge)}
      {stamp ? ` · ${stamp}` : ""}
    </div>
  );
}
