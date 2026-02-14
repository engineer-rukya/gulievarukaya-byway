import type { Meta, StoryObj } from "@storybook/react";
import { Search } from "./Search";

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
        value: {
            control: "text",
            description: "Value input",
        },
        icon: {
            control: "text",
            description: "Optional icon for the search input",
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

export const WithIcon: Story = {
    args: {
        placeholder: "Search with icon...",
        value: "",
        icon: "searchIcon",
    },
};