import type { Meta, StoryObj } from "@storybook/react-vite";
import { CategoryCard } from "../components/CategoryCard";
import { Provider } from "react-redux";
import { store } from "@/app/store";

const meta: Meta<typeof CategoryCard> = {
  title: "Entities/CategoryCard",
  component: CategoryCard,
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
type Story = StoryObj<typeof CategoryCard>;

export const Default: Story = {
  args: {
    id: "1",
  },
};