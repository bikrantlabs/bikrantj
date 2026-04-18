import languageMap from "@/public/languages.json";

const languageEntries = Object.entries(languageMap);

export function resolveLanguageLabel(language: string) {
  console.log(language, languageEntries);
  const normalized = language.trim().toLowerCase();

  if (!normalized) {
    return "Code";
  }

  const exactLanguage = languageEntries.find(
    ([name]) => name.toLowerCase() === normalized,
  );

  if (exactLanguage) {
    return exactLanguage[0];
  }

  const byExtension = languageEntries.find(([, extensions]) =>
    extensions.some(
      (extension) => extension.replace(/^\./, "").toLowerCase() === normalized,
    ),
  );

  if (byExtension) {
    return byExtension[0];
  }

  return "Code";
}
