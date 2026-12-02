import type { Meta, StoryObj } from "@storybook/react-vite";
import { Search } from "./Search";
import { searchIcon } from "@/assets";

const meta: Meta<typeof Search> = {
    title: "Shared/Search",
    component: Search,
    tags: ["autodocs"],
    argTypes: {
        value: { control: "text" },
        placeholder: { control: "text" },
        leftIcon: { control: "text" },
        rightIcon: { control: "text" },
        onChange: { action: "changed" },
    },
};

export default meta;
type Story = StoryObj<typeof Search>;

export const Default: Story = { args: { value: "", placeholder: "Search..." } };
export const WithLeftIcon: Story = { args: { value: "", placeholder: "Search...", leftIcon: searchIcon } };
export const Disabled: Story = { args: { value: "Can't type", disabled: true } };