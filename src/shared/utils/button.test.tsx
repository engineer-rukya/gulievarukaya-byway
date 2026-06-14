import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import { ButtonDefualt } from "@/shared";
import "@testing-library/jest-dom";

describe("ButtonDefault", () => {
    test("renders label", () => {
        render(<ButtonDefualt label="Click me" />);

        expect(screen.getByText(/click me/i)).toBeInTheDocument();
    });

    test("renders link with href", () => {
        render(<ButtonDefualt label="Go" herf="/home" />);

        const link = screen.getByRole("link");
        expect(link).toHaveAttribute("href", "/home");
    });

    test("button is disabled", () => {
        render(<ButtonDefualt label="Click" disabled />);

        const button = screen.getByRole("button");
        expect(button).toBeDisabled();
    });
});