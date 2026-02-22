import type { Meta, StoryObj } from "@storybook/react";
import { CategoryCard } from "./CategoryCard";
import { categoryImgUrl } from "@/assets";

const meta: Meta<typeof CategoryCard> = {
  title: "Entities/CategoryCard",
  component: CategoryCard,
  tags: ["autodocs"],

  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Card of category",
      },
    },
  },

  argTypes: {
    title: {
      control: "text",
      description: "Category name",
    },
    count: {
      control: "text",
      description: "Count of courses in the category",
    },
    categoryImgUrl: {
      control: "text",
      description: "URL image for the category",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CategoryCard>;

export const Default: Story = {
  args: {
    title: "Physics",
    count: "14",
    categoryImgUrl: categoryImgUrl,
  },
};