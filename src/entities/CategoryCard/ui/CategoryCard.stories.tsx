import type { Meta } from "@storybook/react-vite";
import { CategoryCard } from "../components/CategoryCard";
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
    id: {
      control: "number",
      description: "Category ID",
    },
  },
};

export default meta;

export const Default = {
  args: {
    id: "1",
    title: "Development",
    count: 12,
    categoryImgUrl: categoryImgUrl,
  },
};