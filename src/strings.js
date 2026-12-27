// ---------------------------------------------------------------------------
// Strings
// ---------------------------------------------------------------------------
import { STRINGS } from "./i18n/strings.js";


export const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const lang = (hass, config) => {
  const l = config?.language || (hass && (hass.locale?.language || hass.language)) || "en";
  return STRINGS[l] ? l : STRINGS[l.split("-")[0]] ? l.split("-")[0] : "en";
};

// Locale for Intl: the card's language option, else Home Assistant's full locale when its base matches.
export const intlLocale = (hass, config) => {
  const l = lang(hass, config);
  const src = config?.language || (hass && (hass.locale?.language || hass.language)) || "";
  const out = src && src.split("-")[0] === l.split("-")[0] ? src : l;
  return out === "pt" ? "pt-PT" : out;
};

export const t = (hass, config, key, vars = {}) =>
  String(STRINGS[lang(hass, config)][key] ?? STRINGS.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

// A duration in minutes: "4 mins", "1 hour 20 mins", "2 days", or in shorthand "4m", "1h 20m", "2d". `tr` gives a string
// from its key and its values.
export const DURATION_FORMATS = ["long", "short"];
export const durationText = (tr, min, format) => {
  const m = Math.floor(min);
  const unit = (u, n) => tr(format === "short" ? `short_${u}` : n === 1 ? `dur_${u}1` : `dur_${u}`, { [u]: n });
  if (m < 60) return unit("m", Math.max(1, m));
  if (m >= 1440) return unit("d", Math.floor(m / 1440));
  const hours = unit("h", Math.floor(m / 60));
  return m % 60 ? `${hours} ${unit("m", m % 60)}` : hours;
};
