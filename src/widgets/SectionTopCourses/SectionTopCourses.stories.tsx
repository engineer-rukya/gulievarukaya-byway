import type { Meta, StoryObj } from "@storybook/react";
import { SectionTopCourses} from "./SectionTopCourses";

const meta: Meta<typeof SectionTopCourses> = {
    title: "Widgets/SectionTopCourses",
    component: SectionTopCourses,
    tags: ["autodocs"],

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
