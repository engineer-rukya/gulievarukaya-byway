import type { Meta, StoryObj } from "@storybook/react";
import { UserCard } from "./UserCard";
import {avatarUser} from "@/assets";

const meta: Meta<typeof UserCard> = {
title: "Cards/UserCard",
component: UserCard,
tags: ["autodocs"],

parameters: {
  layout: "centered",
  docs: {
    description: {
      component: "Карточка пользователя",
    },
  },
},

argTypes: {

userName: {
  control: "text",
  description: "Имя пользователя",
},
profession: {
  control: "text",
  description: "Профессия пользователя",
},
userImgUrl: {
  control: "text",
  description: "URL изображения пользователя",
    },
  },
};

export default meta;
type Story = StoryObj<typeof UserCard>;

export const Default: Story = {
args: {
  userName: "Ronald Richards",
  profession: "UI/UX Designer",
  userImgUrl: avatarUser,
  },
};