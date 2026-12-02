import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatsCard } from "./StatsCard";

const meta: Meta<typeof StatsCard> = {
    title: "Entities/StatsCard",
    component: StatsCard,
    tags: ["autodocs"],

    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "Card of stats",
            },
        },
    },

    argTypes: {
        value: {
            control: "text",
            description: "Value of the metric",
        },
        description: {
            control: "text",
            description: "Description of the metric",
        },
    },
};

export default meta;
type Story = StoryObj<typeof StatsCard>;

export const Default: Story = {
    args: {
        value: "250+",
        description: "Courses by our best mentors",
    },
};
