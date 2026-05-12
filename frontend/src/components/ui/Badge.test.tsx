import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders children", () => {
    render(<Badge>Active</Badge>);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("applies the default variant classes", () => {
    render(<Badge data-testid="b">Default</Badge>);
    const node = screen.getByTestId("b");
    expect(node.className).toContain("bg-white/10");
    expect(node.className).toContain("text-white");
  });

  it("supports the outline variant", () => {
    render(
      <Badge variant="outline" data-testid="b">
        Outline
      </Badge>,
    );
    const node = screen.getByTestId("b");
    expect(node.className).toContain("border");
    expect(node.className).toContain("text-silver-200");
  });
});
