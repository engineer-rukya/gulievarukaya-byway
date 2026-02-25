import type { Meta, StoryObj } from "@storybook/react";
import { UserCard } from "./UserCard";
import { MockContextProvider } from "@/context/provider";

const meta: Meta<typeof UserCard> = {
  title: "Entities/UserCard",
  component: UserCard,
  tags: ["autodocs"],

  decorators: [
    (Story) => (
      <MockContextProvider>
        <Story />
      </MockContextProvider>
    ),
  ],

  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Card of user",
      },
    },
  },

  argTypes: {
    id: {
      control: "number",
      description: "ID of the user from context",
    },
  },
};


export default meta;
type Story = StoryObj<typeof UserCard>;

export const Default: Story = {
  args: {
    id: 1,
  },
};

