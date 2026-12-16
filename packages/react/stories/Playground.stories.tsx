// Hand-written stories with live controls. The generated stories (from docs/examples.tsx) show
// recommended usage; these let you change one component's props and see the result.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, Avatar, Button, Checkbox, Input, Progress, Switch, Tag } from '../src';

export default { title: 'Playground', parameters: { layout: 'padded' } } satisfies Meta;

export const ButtonPlayground: StoryObj<typeof Button> = {
  name: 'Button',
  render: (args) => <Button {...args} />,
  args: { children: 'Save changes', variant: 'contained', color: 'primary', size: 'medium', loading: false, disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['contained', 'outlined', 'text'] },
    color: { control: 'inline-radio', options: ['primary', 'neutral', 'danger'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  },
};

export const InputPlayground: StoryObj<typeof Input> = {
  name: 'Input',
  render: (args) => <Input {...args} />,
  args: { label: 'Full name', helperText: 'As written on your ID', placeholder: 'Mira Shah', status: 'default', disabled: false },
  argTypes: { status: { control: 'inline-radio', options: ['default', 'success', 'danger'] } },
};

export const CheckboxPlayground: StoryObj<typeof Checkbox> = {
  name: 'Checkbox',
  render: (args) => <Checkbox {...args} />,
  args: { label: 'Remember me', disabled: false },
};

export const SwitchPlayground: StoryObj<typeof Switch> = {
  name: 'Switch',
  render: (args) => <Switch {...args} />,
  args: { label: 'Email summaries', disabled: false },
};

export const AlertPlayground: StoryObj<typeof Alert> = {
  name: 'Alert',
  render: (args) => <Alert {...args} />,
  args: { variant: 'subtle', color: 'primary', title: 'Your plan renews on 1 January', children: 'You can change or cancel it any time before then.' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['subtle', 'outlined', 'filled'] },
    color: { control: 'inline-radio', options: ['neutral', 'primary', 'success', 'warning', 'danger'] },
  },
};

export const TagPlayground: StoryObj<typeof Tag> = {
  name: 'Tag',
  render: (args) => <Tag {...args} />,
  args: { children: 'Approved', variant: 'subtle', color: 'success', size: 'medium', shape: 'rounded' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['subtle', 'outlined', 'filled'] },
    color: { control: 'select', options: ['neutral', 'primary', 'success', 'warning', 'danger', 'violet', 'magenta', 'coral', 'olive', 'cobalt'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    shape: { control: 'inline-radio', options: ['rounded', 'pill'] },
  },
};

export const ProgressPlayground: StoryObj<typeof Progress> = {
  name: 'Progress',
  render: (args) => <div style={{ width: 320 }}><Progress {...args} /></div>,
  args: { 'aria-label': 'Storage used', value: 60, max: 100, color: 'primary' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 5 } },
    color: { control: 'inline-radio', options: ['primary', 'success', 'warning', 'danger'] },
  },
};

export const AvatarPlayground: StoryObj<typeof Avatar> = {
  name: 'Avatar',
  render: (args) => <Avatar {...args} />,
  args: { initials: 'MS', size: 'default', tone: 'neutral' },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
    tone: { control: 'select', options: ['neutral', 'violet', 'magenta', 'coral', 'olive', 'cobalt'] },
  },
};
