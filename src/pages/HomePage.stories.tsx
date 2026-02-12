import type { Meta, StoryObj } from "@storybook/react";
import HomePage from "./HomePage";

const meta: Meta<typeof HomePage> = {
    title: "Pages/HomePage",
    component: HomePage,
    tags: ["autodocs"],

    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component: "Home page",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof HomePage>;

export const Default: Story = {};
