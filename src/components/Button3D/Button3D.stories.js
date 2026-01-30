import { Button3D } from './Button3D';

export default {
  title: 'Components/Button3D',
  component: Button3D,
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
    orientation: {
      control: { type: 'select' },
      options: ['front', 'perspective', 'isometric', 'mounted'],
      description: '3D orientation of the button',
    },
    children: {
      control: 'text',
      description: 'Button label',
    },
  },
};

export const Front = {
  args: {
    orientation: 'front',
    children: 'PUSH',
  },
};

export const Perspective = {
  args: {
    orientation: 'perspective',
    children: 'PUSH',
  },
};

export const Isometric = {
  args: {
    orientation: 'isometric',
    children: 'PUSH',
  },
};

export const Mounted = {
  args: {
    orientation: 'mounted',
    children: 'PUSH',
  },
};

export const AllOrientations = {
  render: () => (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(2, 1fr)', 
      gap: '3rem',
      padding: '2rem'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <span style={{ color: '#aaa', fontSize: '12px', textTransform: 'uppercase' }}>Front</span>
        <Button3D orientation="front">PUSH</Button3D>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <span style={{ color: '#aaa', fontSize: '12px', textTransform: 'uppercase' }}>Perspective</span>
        <Button3D orientation="perspective">PUSH</Button3D>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <span style={{ color: '#aaa', fontSize: '12px', textTransform: 'uppercase' }}>Isometric</span>
        <Button3D orientation="isometric">PUSH</Button3D>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <span style={{ color: '#aaa', fontSize: '12px', textTransform: 'uppercase' }}>Mounted</span>
        <Button3D orientation="mounted">PUSH</Button3D>
      </div>
    </div>
  ),
};
