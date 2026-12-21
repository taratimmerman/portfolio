const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const ordinalRules = new Intl.PluralRules("en-US", { type: "ordinal" });

const ordinalSuffixes: Record<Intl.LDMLPluralRule, string> = {
  zero: "th",
  one: "st",
  two: "nd",
  few: "rd",
  many: "th",
  other: "th",
};

export function formatReleaseDate(iso: string): string {
  const parts = dateFormatter.formatToParts(new Date(iso));
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;
  const year = parts.find((part) => part.type === "year")?.value;

  if (!month || !day || !year) {
    throw new RangeError(`Unable to format release date: ${iso}`);
  }

  const numericDay = Number(day);
  const suffix = ordinalSuffixes[ordinalRules.select(numericDay)];

  return `${month} ${numericDay}${suffix}, ${year}`;
}
