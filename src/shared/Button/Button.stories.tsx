import type { Meta, StoryObj } from "@storybook/react-vite";
import { ButtonDefualt } from "./Button";

const meta: Meta<typeof ButtonDefualt> = {
    title: "Shared/Button",
    component: ButtonDefualt,
    tags: ["autodocs"],
    argTypes: {
        label: { control: "text" },
        disabled: { control: "boolean" },
        type: { control: "text" },
        onClick: { action: "clicked" },
    },
};

export default meta;
type Story = StoryObj<typeof ButtonDefualt>;

export const Default: Story = { args: { label: "Click me" } };
export const Disabled: Story = { args: { label: "Can't click", disabled: true } };
export const Submit: Story = { args: { label: "Submit", type: "submit" } };