import type { Meta, StoryObj } from "@storybook/react";
import { InstructorCard } from "./InstructorCard";
import { Provider } from "react-redux";
import { store } from "@/app/store";

const meta: Meta<typeof InstructorCard> = {
    title: "Entities/InstructorCard",
    component: InstructorCard,
    tags: ["autodocs"],

    decorators: [
        (Story) => (
            <Provider store={store}>
                <Story />
            </Provider>
        ),
    ],


    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "Card of instructor",
            },
        },
    },

    argTypes: {
        id: {
            control: "number",
            description: "ID block",
        },
    },
};

export default meta;
type Story = StoryObj<typeof InstructorCard>;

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

