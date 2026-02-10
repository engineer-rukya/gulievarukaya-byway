import type { Meta, StoryObj } from "@storybook/react";
import { CategoryCard } from "./CategoryCard";
import {categoryImgUrl} from "@/assets";

const meta: Meta<typeof CategoryCard> = {
title: "Cards/CategoryCard",
component: CategoryCard,
tags: ["autodocs"],

parameters: {
  layout: "centered",
  docs: {
    description: {
      component: "Карточка категории",
    },
  },
},

argTypes: {
title: {
  control: "text",
  description: "Название категории",
},
count: {
  control: "text",
  description: "Количество курсов",
},
categoryImgUrl: {
  control: "text",
  description: "URL изображения категории",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CategoryCard>;

export const Default: Story = {
args: {
  title: "Design",
  count: "12",
  categoryImgUrl: categoryImgUrl,
  },
};