import type { Meta, StoryObj } from "@storybook/react";
import { UserCard } from "./UserCard";
import { avatarUser } from "@/assets";

const meta: Meta<typeof UserCard> = {
  title: "Entities/UserCard",
  component: UserCard,
  tags: ["autodocs"],

  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Card of user",
      },
    },
  },

  argTypes: {

    userName: {
      control: "text",
      description: "Name of user",
    },
    profession: {
      control: "text",
      description: "Profession of user",
    },
    userImgUrl: {
      control: "text",
      description: "URL image for user",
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