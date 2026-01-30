import { RectButton } from './RectButton';

export default {
  title: 'Components/RectButton',
  component: RectButton,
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
      options: ['service', 'contact'],
      description: 'Style variant of the button',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'default', 'lg'],
      description: 'Size of the button',
    },
    children: {
      control: 'text',
      description: 'Button label',
    },
  },
};

export const Service = {
  args: {
    variant: 'service',
    children: 'Services',
  },
};

export const Contact = {
  args: {
    variant: 'contact',
    children: 'Contact',
  },
};

export const Small = {
  args: {
    variant: 'service',
    size: 'sm',
    children: 'Small Button',
  },
};

export const Large = {
  args: {
    variant: 'contact',
    size: 'lg',
    children: 'Large Button',
  },
};

export const AllVariants = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <RectButton variant="service">Services</RectButton>
        <RectButton variant="contact">Contact</RectButton>
      </div>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <RectButton variant="service" size="sm">Small</RectButton>
        <RectButton variant="service" size="default">Default</RectButton>
        <RectButton variant="service" size="lg">Large</RectButton>
      </div>
    </div>
  ),
};
