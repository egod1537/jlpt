import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RoundCountBadge } from "@/components/library/round-count-badge";

describe("round count badge", () => {
  it("puts the completed round count inside an accessible icon", () => {
    render(<RoundCountBadge count={3} showLabel />);
    const badge = screen.getByLabelText("3회독 완료");
    expect(badge).toHaveAttribute("data-round-count", "3");
    expect(badge).toHaveTextContent("3");
    expect(badge).toHaveTextContent("회독");
  });

  it("shows a stable zero state and caps oversized display text", () => {
    const { rerender } = render(<RoundCountBadge count={-1} />);
    expect(screen.getByLabelText("0회독 완료")).toHaveTextContent("0");
    rerender(<RoundCountBadge count={120} />);
    expect(screen.getByLabelText("120회독 완료")).toHaveTextContent("99+");
  });
});
