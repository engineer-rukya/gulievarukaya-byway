import type { Meta, StoryObj } from "@storybook/react";
import { InstructorCard } from "./InstructorCard";
import { menImg, womenImg } from "@/assets";

const meta: Meta<typeof InstructorCard> = {
    title: "Entities/InstructorCard",
    component: InstructorCard,
    tags: ["autodocs"],

    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "Card of instructor",
            },
        },
    },

    argTypes: {
        title: {
            control: "text",
            description: "Heading of the card",
        },
        textblock: {
            control: "text",
            description: "Text content of the card",
        },
        img: {
            control: "text",
            description: "URL image for the instructor",
        },
        imagePosition: {
            control: "select",
            options: ["left", "right"],
            description: "Position of the image in the card",
        },
        buttonTitle: {
            control: "text",
            description: "Text for the call-to-action button",
        },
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
    title: "Become an instructor",
    textblock:
      "Instructors from around the world teach millions of students on Byway. We provide the tools and skills to teach what you love.",
    img: womenImg,
    imagePosition: "left",
    buttonTitle: "Start your instructor journey",
    },
};

export const Men: Story = {
    args: {
        id: 2,
    title: "Transform your life through education",
    textblock:
      "Learners around the world are launching new careers, advancing in their fields, and enriching their lives.",
    img: menImg,
    imagePosition: "right",
    buttonTitle: "Checkout courses",
    },
};

