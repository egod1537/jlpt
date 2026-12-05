export function studyRangeMenuHref(queryString: string) {
  const query = new URLSearchParams(queryString);
  const rangeStart = Number(query.get("rangeStart"));
  const rangeSize = Number(query.get("rangeSize"));
  const selectedRange = query.get("range") === "all"
    || (Number.isInteger(rangeStart) && rangeStart >= 0 && Number.isInteger(rangeSize) && rangeSize > 0);
  if (!selectedRange) return null;
  query.delete("range");
  query.delete("rangeStart");
  query.delete("rangeSize");
  query.set("start", "1");
  return `/study?${query.toString()}`;
}

export function sessionRangeMenuHref(bookIds: string[], mode: string, includeReview: boolean) {
  if (!bookIds.length) return null;
  const query = new URLSearchParams({ books: bookIds.join(","), start: "1" });
  if (mode !== "all") query.set("mode", mode);
  if (!includeReview) query.set("includeReview", "false");
  return `/study?${query.toString()}`;
}

export function normalizedStudyRangeMenuHref(value: string | null) {
  if (!value) return null;
  try {
    const base = "https://jlpt.local";
    const url = new URL(value, base);
    if (url.origin !== base || url.pathname !== "/study" || url.searchParams.get("start") !== "1") return null;
    return url.pathname + url.search;
  } catch {
    return null;
  }
}
