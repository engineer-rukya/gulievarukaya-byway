import type { Meta, StoryObj } from "@storybook/react-vite";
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
                component: "Section with instructor cards",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionBecomeInstructor>;

export const Women: Story = {
    args: {
        id: 1,
    },
};

export const Men: Story = {
    args: {
        id: 2,
    },
};

