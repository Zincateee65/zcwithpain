import React from 'react';
import { AppProvider } from './AppContext';
import { AppShell } from './AppShell';

export const App: React.FC = () => (
  <AppProvider>
    <AppShell />
  </AppProvider>
);
export default App;
