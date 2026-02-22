import type { Meta, StoryObj } from "@storybook/react";
import { SectionBecomeInstructor } from "./SectionBecomeInstructor";

const meta: Meta<typeof SectionBecomeInstructor> = {
    title: "Widgets/SectionBecomeInstructor",
    component: SectionBecomeInstructor,
    tags: ["autodocs"],

    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component: "Section become instructor",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionBecomeInstructor>;

export const Default: Story = {};
