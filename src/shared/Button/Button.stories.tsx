import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
    title: "Shared/Button",
    component: Button,
    tags: ["autodocs"],

    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "Button component",
            },
        },
    },

    argTypes: {
        label: {
            control: "text",
            description: "Text displayed on the button",
        },
        type: {
            control: "select",
            options: ["button", "submit", "reset"],
            description: "Type of the button",
        },
        isDisabled: {
            control: "boolean",
            description: "Whether the button is disabled",
        },
        onClick: {
            action: "clicked",
            description: "Event when the button is clicked",
        },
    },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
    args: {
        label: "Button",
    },
};

