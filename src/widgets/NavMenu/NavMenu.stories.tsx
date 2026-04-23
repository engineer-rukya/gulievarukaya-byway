import type { Meta, StoryObj } from "@storybook/react";
import { NavMenu } from "./NavMenu";

const meta: Meta<typeof NavMenu> = {
    title: "Components/NavMenu",
    component: NavMenu,
};

export default meta;

type Story = StoryObj<typeof NavMenu>;

export const Default: Story = {
    render: () => (
            <NavMenu defaultActive={0}>
                <NavMenu.List>
                    <NavMenu.Item index={0}>First item</NavMenu.Item>
                    <NavMenu.Item index={1}>Another link</NavMenu.Item>
                    <NavMenu.Item index={2}>Navigation menu item</NavMenu.Item>
                    <NavMenu.Item index={3}>Navigation menu item</NavMenu.Item>
                </NavMenu.List>
            </NavMenu>
    ),
};