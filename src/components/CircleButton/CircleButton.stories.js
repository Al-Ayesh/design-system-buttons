import { CircleButton } from './CircleButton';

export default {
  title: 'Components/CircleButton',
  component: CircleButton,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#1a1a2e' },
        { name: 'light', value: '#ffffff' },
      ],
    },
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary'],
      description: 'Style variant of the button',
    },
    children: {
      control: 'text',
      description: 'Button label',
    },
  },
};


export const Primary = {
  args: {
    variant: 'primary',
    children: 'Primary',
  },
};

export const Secondary = {
  args: {
    variant: 'secondary',
    children: 'Secondary',
  },
};

export const AllVariants = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <CircleButton variant="primary">Primary</CircleButton>
      <CircleButton variant="secondary">Secondary</CircleButton>
    </div>
  ),
};
