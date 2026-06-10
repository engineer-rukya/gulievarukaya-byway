import type { Meta, StoryObj } from "@storybook/react-vite";
import { UserCard } from "../components/UserCard";
import { Provider } from "react-redux";
import { store } from "@/app/store";

const meta: Meta<typeof UserCard> = {
  title: "Entities/UserCard",
  component: UserCard,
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
        component: "Card of user",
      },
    },
  },

  argTypes: {
    uid: {
      control: "number",
      description: "ID of the user from context",
    },
  },
};


export default meta;
type Story = StoryObj<typeof UserCard>;

export const Default: Story = {
  args: {
    uid: "1",
  },
};

