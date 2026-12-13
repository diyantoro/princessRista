import config from "../config.js";

/**
 * Mengganti placeholder {name}, {fullName}, {date}, dan sebagainya
 * dengan nilai dari config. Placeholder yang tidak dikenal dibiarkan.
 */
export function t(text, extra) {
  const values = {
    name: config.recipient.nickname,
    fullName: config.recipient.fullName,
    date: config.event.dateLabel,
    time: config.event.timeLabel,
    fullDate: config.event.displayDate,
    song: config.song.title,
    ...extra,
  };

  return String(text == null ? "" : text).replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(values, key) ? values[key] : match
  );
}

export function pad2(value) {
  return String(value).padStart(2, "0");
}
