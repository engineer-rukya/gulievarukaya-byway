import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
    title: "Shared/Button",
    component: Button,
    tags: ["autodocs"],
    argTypes: {
        label: { control: "text" },
        type: { control: "text" },
        disabled: { control: "boolean" },
        onClick: { action: "clicked" },
        onBlur: { action: "blurred" },
    },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
    args: { label: "Click me", disabled: false },
};

export const Disabled: Story = {
    args: { label: "Can't click", disabled: true },
};

export const Submit: Story = {
    args: { label: "Submit", type: "submit" },
};

