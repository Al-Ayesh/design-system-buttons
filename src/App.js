import React from 'react';
import { CircleButton } from './components/CircleButton';
import { RectButton } from './components/RectButton';
import { Button3D } from './components/Button3D';

export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      padding: 40,
      background: '#f7f7f7'
    }}>
      <h1 style={{marginBottom: 32}}>Design System Demo</h1>
      <section style={{marginBottom: 32, width: '100%', maxWidth: 600}}>
        <h2>CircleButton</h2>
        <div style={{display: 'flex', gap: 24, marginBottom: 16}}>
          <CircleButton variant="primary" onClick={() => window.location.reload()}>Reload</CircleButton>
          <CircleButton variant="secondary" onClick={() => window.location.href = '/'}>Accueil</CircleButton>
        </div>
      </section>
      <section style={{marginBottom: 32, width: '100%', maxWidth: 600}}>
        <h2>RectButton</h2>
        <div style={{display: 'flex', gap: 24, marginBottom: 16}}>
          <RectButton variant="service" size="default" onClick={() => window.location.reload()}>Reload</RectButton>
          <RectButton variant="contact" size="default" onClick={() => window.location.href = '/'}>Accueil</RectButton>
        </div>
      </section>
      <section style={{marginBottom: 32, width: '100%', maxWidth: 900}}>
        <h2>Button3D</h2>
        <div style={{display: 'flex', gap: 32, flexWrap: 'wrap'}}>
          <Button3D orientation="front" onClick={() => window.location.reload()}>Reload</Button3D>
          <Button3D orientation="perspective" onClick={() => window.location.href = '/'}>Accueil</Button3D>
          <Button3D orientation="isometric" onClick={() => window.location.reload()}>Reload</Button3D>
          <Button3D orientation="mounted" onClick={() => window.location.href = '/'}>Accueil</Button3D>
        </div>
      </section>
    </div>
  );
}
