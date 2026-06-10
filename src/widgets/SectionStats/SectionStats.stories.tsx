import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionStats } from "./SectionStats";

const meta: Meta<typeof SectionStats> = {
    title: "Widgets/SectionStats",
    component: SectionStats,
    tags: ["autodocs"],

    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component: "Section stats",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionStats>;

export const Default: Story = {};
