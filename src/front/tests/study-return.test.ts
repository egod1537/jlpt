import { describe, expect, it } from "vitest";
import { normalizedStudyRangeMenuHref, sessionRangeMenuHref, studyRangeMenuHref } from "@/lib/study-return";

describe("study return navigation", () => {
  it("removes only the selected range and preserves the book filters", () => {
    expect(studyRangeMenuHref("books=book-a&mode=weak&bookmarks=true&rangeStart=50&rangeSize=50&start=1"))
      .toBe("/study?books=book-a&mode=weak&bookmarks=true&start=1");
    expect(studyRangeMenuHref("folder=folder-a&range=all&start=1"))
      .toBe("/study?folder=folder-a&start=1");
  });

  it("does not invent a range picker for a direct study", () => {
    expect(studyRangeMenuHref("books=book-a&start=1")).toBeNull();
    expect(studyRangeMenuHref("books=book-a&rangeStart=-1&rangeSize=50&start=1")).toBeNull();
  });

  it("derives and validates a safe fallback for a resumed session", () => {
    expect(sessionRangeMenuHref(["book-a", "book-b"], "due", false))
      .toBe("/study?books=book-a%2Cbook-b&start=1&mode=due&includeReview=false");
    expect(normalizedStudyRangeMenuHref("/study?books=book-a&start=1"))
      .toBe("/study?books=book-a&start=1");
    expect(normalizedStudyRangeMenuHref("https://evil.example/study?start=1")).toBeNull();
    expect(normalizedStudyRangeMenuHref("javascript:alert(1)")).toBeNull();
  });
});
