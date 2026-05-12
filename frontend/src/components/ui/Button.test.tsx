import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: React.PropsWithChildren<{ href: string }> & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { Button } from "./Button";

describe("Button", () => {
  it("renders a <button> by default and fires onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Send</Button>);

    const button = screen.getByRole("button", { name: "Send" });
    await userEvent.click(button);

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders an <a> when an href is provided", () => {
    render(<Button href="/contact">Talk to us</Button>);

    const link = screen.getByRole("link", { name: "Talk to us" });
    expect(link).toHaveAttribute("href", "/contact");
  });

  it("applies size and variant utility classes", () => {
    render(
      <Button variant="metal" size="lg" data-testid="b">
        Big
      </Button>,
    );

    const node = screen.getByTestId("b");
    expect(node.className).toContain("bg-metal-gradient");
    expect(node.className).toContain("text-base");
  });
});
