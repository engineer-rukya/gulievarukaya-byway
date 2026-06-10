import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionTopInstructor } from "./SectionTopInstructor";
import { MockContextProvider } from "@/context/provider";

const meta: Meta<typeof SectionTopInstructor> = {
    title: "Widgets/SectionTopInstructor",
    component: SectionTopInstructor,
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
                component: "Section top instructor",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionTopInstructor>;

export const Default: Story = {};
