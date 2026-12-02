import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import { ButtonDownChevron } from "@/shared";

describe("ButtonDownChevron", () => {
    test("renders arrow icon", () => {
        render(<ButtonDownChevron />);

        const img = screen.getByRole("img", { name: /arrow/i });
        expect(img).toBeInTheDocument();
    });

    test("wraps with link", () => {
        render(<ButtonDownChevron herf="/test" />);

        const link = screen.getByRole("link");
        expect(link).toHaveAttribute("href", "/test");
    });
});