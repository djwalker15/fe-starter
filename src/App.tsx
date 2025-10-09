import React from 'react';
import { Hello } from "./components/Hello";

export default function App() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <h1>React + TypeScript + Vite</h1>
      <p>Starter template with Vitest, ESLint, Prettier, and CI/CD to Google Cloud Run.</p>
      <Hello name="World" />
    </main>
  );
}
