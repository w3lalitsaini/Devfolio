import React from 'react';
import Routes from './routes/Routes';
import { ThemeProvider } from './lib/theme';

const App = () => {
  return (
    <ThemeProvider>
      <Routes />
    </ThemeProvider>
  );
};

export default App;
