import config from "../config.js";
import { t } from "../lib/template.js";

export default function PreviewBadge() {
  return (
    <div className="preview-badge" id="previewBadge">
      {t(config.texts.previewBadge)}
    </div>
  );
}
