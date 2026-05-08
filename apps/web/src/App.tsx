import { Button, Card } from '@moon-demo/ui';

export function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 600, margin: '40px auto' }}>
      <h1>Moon Demo — Web App</h1>
      <Card title="Shared UI Components">
        <p>These components come from the shared <code>@moon-demo/ui</code> package.</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <Button label="Primary" onClick={() => alert('Primary!')} />
          <Button label="Secondary" variant="secondary" onClick={() => alert('Secondary!')} />
          <Button label="Disabled" disabled />
        </div>
      </Card>
    </div>
  );
}
