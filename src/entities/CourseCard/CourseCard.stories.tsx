import type { Meta, StoryObj } from "@storybook/react";
import { CourseCard } from "./CourseCard";
import { coverImg } from "@/assets";

const meta: Meta<typeof CourseCard> = {
  title: "Entities/CourseCard",
  component: CourseCard,
  tags: ["autodocs"],

  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Card of course",
      },
    },
  },

  argTypes: {
    title: {
      control: "text",
      description: "Name of course",
    },
    discription: {
      control: "text",
      description: "Description of course",
    },
    price: {
      control: "number",
      description: "Price of course",
    },
    courseImgUrl: {
      control: "text",
      description: "URL image for course",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CourseCard>;

export const Default: Story = {
  args: {
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: coverImg,
  },
};