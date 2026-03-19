import type { Meta, StoryObj } from "@storybook/react";
import { CourseCard } from "./CourseCard";
import { MockContextProvider } from "@/context/provider";

const meta: Meta<typeof CourseCard> = {
  title: "Entities/CourseCard",
  component: CourseCard,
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
    id: 1,
  },
};