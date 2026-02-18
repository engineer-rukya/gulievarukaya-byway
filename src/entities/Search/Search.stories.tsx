import type { Meta, StoryObj } from "@storybook/react";
import { Search } from "./Search";
import { searchIcon } from "@/assets";

const meta: Meta<typeof Search> = {
    title: "Entities/Search",
    component: Search,
    tags: ["autodocs"],

    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "Search component for searching content",
            },
        },
    },

    argTypes: {
        placeholder: {
            control: "text",
            description: "Placeholder text for the search input",
        },
        leftIcobn: {
            control: "text",
            description: "Optional left icon for the search input",
        },
        value: {
            control: "text",
            description: "Value input",
        },
        rightIcon: {
            control: "text",
            description: "Optional icon for the search input (defaults to searchIcon)",
        },
        onChange: {
            action: "changed",
            description: "Event when the search input value changes",
        },
    },
};

export default meta;
type Story = StoryObj<typeof Search>;

export const Default: Story = {
    args: {
        placeholder: "Search...",
        value: "",
    },
};

export const WithLeftIcon: Story = {
    args: {
        placeholder: "Search with icon...",
        value: "",
        leftIcobn: searchIcon,
    },
};

export const CustomRightIcon: Story = {
    args: {
        placeholder: "Search with icon...",
        value: "",
        rightIcon: searchIcon,
    },
};