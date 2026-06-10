import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHero } from "./SectionHero";

const meta: Meta<typeof SectionHero> = {
    title: "Widgets/SectionHero",
    component: SectionHero,
    tags: ["autodocs"],

    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component: "Section hero",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionHero>;

export const Default: Story = {};
