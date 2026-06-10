import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionTopCourses } from "./SectionTopCourses";
import { MockContextProvider } from "@/context/provider";

const meta: Meta<typeof SectionTopCourses> = {
    title: "Widgets/SectionTopCourses",
    component: SectionTopCourses,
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
                component: "Section top courses",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof SectionTopCourses>;

export const Default: Story = {};
