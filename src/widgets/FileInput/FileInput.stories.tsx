import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileInput } from "./FileInput";

const meta: Meta<typeof FileInput> = {
    title: "Shared/FileInput",
    component: FileInput,
    tags: ["autodocs"],
    argTypes: {
        onFileSelect: { action: "file selected" },
    },
};

export default meta;
type Story = StoryObj<typeof FileInput>;

export const Default: Story = {};
