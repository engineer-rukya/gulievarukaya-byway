import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
    title: "Shared/Button",
    component: Button,
    tags: ["autodocs"],
    argTypes: {
        label: { control: "text" },
        disabled: { control: "boolean" },
        type: { control: "text" },
        onClick: { action: "clicked" },
    },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = { args: { label: "Click me" } };
export const Disabled: Story = { args: { label: "Can't click", disabled: true } };
export const Submit: Story = { args: { label: "Submit", type: "submit" } };