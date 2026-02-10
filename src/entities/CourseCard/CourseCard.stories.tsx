import type { Meta, StoryObj } from "@storybook/react";
import { CourseCard } from "./CourseCard";
import {coverImg} from "@/assets";

const meta: Meta<typeof CourseCard> = {
title: "Cards/CourseCard",
component: CourseCard,
tags: ["autodocs"],

parameters: {
  layout: "centered",
  docs: {
    description: {
      component: "Карточка курсов",
    },
  },
},

argTypes: {
title: {
  control: "text",
  description: "Название курса",
},
discription: {
  control: "text",
  description: "Описание курса",
},
price: {
  control: "number",
  description: "Цена за курс",
},
courseImgUrl: {
  control: "text",
  description: "URL изображения курса",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CourseCard>;

export const Default: Story = {
args: {
  title: "Design",
  discription: "Курс по дизайну для начинающих",
  price: 12,
  courseImgUrl: coverImg,
  },
};