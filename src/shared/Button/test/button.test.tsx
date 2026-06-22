import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import { Button } from "@/shared";

describe("Button", () => {
    test("renders label", () => {
        render(<Button label="Click me" />);

        expect(screen.getByText(/click me/i)).toBeInTheDocument();
    });

    test("renders link with href", () => {
        render(<Button label="Go" herf="/home" />);

        const link = screen.getByRole("link");
        expect(link).toHaveAttribute("href", "/home");
    });

    test("button is disabled", () => {
        render(<Button label="Click" disabled />);

        const button = screen.getByRole("button");
        expect(button).toBeDisabled();
    });
});