import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "./Header";

const meta: Meta<typeof Header> = {
    title: "Widgets/Header",
    component: Header,
    tags: ["autodocs"],

    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component: "Header",
            },
        },
    },

    argTypes: {
        isAuth: { control: "boolean", description: "Indicates if the user is authenticated" },
        avatarUrl: { control: "text", description: "URL of the user's avatar" },
    },

};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {};
