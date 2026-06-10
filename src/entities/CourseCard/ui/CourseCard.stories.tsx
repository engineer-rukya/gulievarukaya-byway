import type { Meta, StoryObj } from "@storybook/react-vite";
import { CourseCard } from "../components/CourseCard";
import { Provider } from "react-redux";
import { store } from "@/app/store";

const meta: Meta<typeof CourseCard> = {
  title: "Entities/CourseCard",
  component: CourseCard,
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
        component: "Card of course",
      },
    },
  },

  argTypes: {
    id: {
      control: "number",
      description: "Course ID",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CourseCard>;

export const Default: Story = {
  args: {
    id: "1",
  },
};