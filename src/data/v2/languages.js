// Languages offered in the language picker. `code` is the Google Translate
// language code; `label` is shown in the language's own script.
// Based on the most common languages spoken at home in Canada (2021 Census).
const languages = [
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "zh-CN", label: "简体中文", short: "ZH" },
  { code: "pa", label: "ਪੰਜਾਬੀ", short: "PA" },
  // Traditional Chinese, the written form most Cantonese speakers read
  { code: "zh-TW", label: "繁體中文", short: "ZH-TW" },
  { code: "es", label: "Español", short: "ES" },
  { code: "ar", label: "العربية", short: "AR" },
  { code: "tl", label: "Tagalog", short: "TL" },
  { code: "ur", label: "اردو", short: "UR" },
  { code: "fa", label: "فارسی", short: "FA" },
];

export default languages;
