import type { Meta, StoryObj } from "@storybook/react";
import { SectionTopCategory } from "./SectionTopCategory";

const meta: Meta<typeof SectionTopCategory> = {
    title: "Widgets/SectionTopCtegoty",
    component: SectionTopCategory,
    tags: ["autodocs"],

    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component: "Section top ctegoty",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionTopCategory>;

export const Default: Story = {};
