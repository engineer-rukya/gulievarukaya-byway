import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionTopCategory } from "./SectionTopCategory";
import { MockContextProvider } from "@/context/provider";

const meta: Meta<typeof SectionTopCategory> = {
    title: "Widgets/SectionTopCtegoty",
    component: SectionTopCategory,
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
                component: "Section top ctegoty",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionTopCategory>;

export const Default: Story = {};
