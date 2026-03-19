import type { Meta, StoryObj } from "@storybook/react";
import { CategoryCard } from "./CategoryCard";
import { MockContextProvider } from "@/context/provider";

const meta: Meta<typeof CategoryCard> = {
  title: "Entities/CategoryCard",
  component: CategoryCard,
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
    id: 1,
  },
};