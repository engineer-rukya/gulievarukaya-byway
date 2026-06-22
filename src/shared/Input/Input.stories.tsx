import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
    title: "Shared/Input",
    component: Input,
    tags: ["autodocs"],
    argTypes: {
        placeholder: { control: "text" },
        value: { control: "text" },
        disabled: { control: "boolean" },
        onChange: { action: "changed" },
    },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
    args: {
        placeholder: "placeholder",
    },
};

