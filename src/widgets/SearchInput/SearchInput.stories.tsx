import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchInput } from "./SearchInput";

const meta: Meta<typeof SearchInput> = {
    title: "Shared/SearchInput",
    component: SearchInput,
    tags: ["autodocs"],
    argTypes: {
        value: { control: "text" },
        placeholder: { control: "text" },
        onChange: { action: "changed" },
        onSearchClick: { action: "search clicked" },
    },
};

export default meta;
type Story = StoryObj<typeof SearchInput>;

export const Default: Story = {
    args: {
        placeholder: "Search...",
    },
};
