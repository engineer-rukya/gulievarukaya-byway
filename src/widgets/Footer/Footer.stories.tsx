import type { Meta, StoryObj } from "@storybook/react-vite";
import Footer from "./Footer";

const meta: Meta<typeof Footer> = {
    title: "Widgets/Footer",
    component: Footer,
    tags: ["autodocs"],

    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "Footer",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {};
