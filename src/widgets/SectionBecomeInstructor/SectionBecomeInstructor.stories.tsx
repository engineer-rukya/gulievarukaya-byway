import type { Meta, StoryObj } from "@storybook/react";
import { SectionBecomeInstructor } from "./SectionBecomeInstructor";
import { MockContextProvider } from "@/context/provider";

const meta: Meta<typeof SectionBecomeInstructor> = {
    title: "Widgets/SectionBecomeInstructor",
    component: SectionBecomeInstructor,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <MockContextProvider>
                <Story />
            </MockContextProvider>
        ),
    ],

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
