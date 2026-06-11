import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Link } from './Link';

const meta = {
  title: 'Reproductions/Link',
  component: Link,
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DynamicRoute: Story = {
  args: {
    href: '/foo/[bar]',
    as: '/foo/123',
    children: 'Hover me and inspect url',
  },
};