import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const meta: Meta<typeof Select> = {
    title: "Shared/Select",
    component: Select,
    tags: ["autodocs"],
    argTypes: {
        value: { control: "text" },
        placeholder: { control: "text" },
        onChange: { action: "changed" },
    },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
    args: {
        placeholder: "Choose a coin",
        options: [
            { value: "btc", label: "Bitcoin" },
            { value: "eth", label: "Ethereum" },
        ],
    },
};