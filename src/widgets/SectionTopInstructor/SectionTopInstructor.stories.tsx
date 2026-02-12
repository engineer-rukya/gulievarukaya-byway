import type { Meta, StoryObj } from "@storybook/react";
import { SectionTopInstructor} from "./SectionTopInstructor";

const meta: Meta<typeof SectionTopInstructor> = {
    title: "Widgets/SectionTopInstructor",
    component: SectionTopInstructor,
    tags: ["autodocs"],

    parameters: {
        layout: "fullscreen",
        docs: {
            description: {
                component: "Section top instructor",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionTopInstructor>;

export const Default: Story = {};
