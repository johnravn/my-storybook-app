import { useState } from 'react';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Input } from './components/Input';
import { Badge } from './components/Badge';
import './App.css';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Storybook Component Showcase</h1>
        <p>Explore our component library built with Storybook</p>
      </header>

      <main className="app-main">
        <section className="component-section">
          <h2>Buttons</h2>
          <div className="component-showcase">
            <Button label="Primary Button" variant="primary" onClick={() => setCount(count + 1)} />
            <Button label="Secondary Button" variant="secondary" />
            <Button label="Success Button" variant="success" />
            <Button label="Danger Button" variant="danger" />
            <Button label="Disabled Button" disabled />
          </div>
          <p>Count: {count}</p>
        </section>

        <section className="component-section">
          <h2>Input Fields</h2>
          <div className="component-showcase">
            <Input
              label="Email"
              placeholder="Enter your email"
              type="email"
              value={inputValue}
              onChange={setInputValue}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
            />
            <Input
              label="Username"
              placeholder="Enter username"
              error={inputValue.length > 0 && inputValue.length < 3}
              errorMessage="Username must be at least 3 characters"
            />
          </div>
        </section>

        <section className="component-section">
          <h2>Badges</h2>
          <div className="component-showcase">
            <Badge label="Default" variant="default" />
            <Badge label="Primary" variant="primary" />
            <Badge label="Success" variant="success" />
            <Badge label="Warning" variant="warning" />
            <Badge label="Danger" variant="danger" />
            <Badge label="Rounded" variant="primary" rounded />
          </div>
        </section>

        <section className="component-section">
          <h2>Cards</h2>
          <div className="cards-grid">
            <Card
              title="Simple Card"
              shadow
            >
              This is a simple card with just text content. Cards are great for displaying information in a structured way.
            </Card>

            <Card
              title="Card with Footer"
              footer={
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  <Button label="Cancel" variant="secondary" size="small" />
                  <Button label="Save" variant="primary" size="small" />
                </div>
              }
              shadow
            >
              This card includes a footer with action buttons. Perfect for forms and interactive content.
            </Card>

            <Card
              title="Card with Image"
              imageUrl="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"
              shadow
            >
              This card features an image at the top. Great for showcasing visual content alongside text.
            </Card>
          </div>
        </section>

        <section className="component-section">
          <h2>Combined Example</h2>
          <Card
            title="User Profile"
            imageUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"
            footer={
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <Badge label="Active" variant="success" size="small" />
                  <Badge label="Premium" variant="primary" size="small" />
                </div>
                <Button label="Edit Profile" variant="primary" size="small" />
              </div>
            }
            shadow
          >
            <div style={{ marginBottom: '12px' }}>
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={inputValue}
                onChange={setInputValue}
              />
            </div>
            <p style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>
              This card demonstrates how multiple components work together to create a complete UI.
            </p>
          </Card>
        </section>
      </main>
    </div>
  );
}

export default App;
