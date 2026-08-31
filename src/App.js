import React from 'react';
import './App.css';
import TodoList from './components/TodoList';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { SnackBarProvider } from './context/SnackBarContext';
import TodosProvider from './context/TodosContext';

const theme = createTheme({
  typography: {
    fontFamily: ['Alexandria', 'sans-serif'].join(', '),
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});

function App() {
  const appStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    width: '100%',
    padding: { xs: '16px', sm: '20px', md: '32px' },
    boxSizing: 'border-box',
    background: 'linear-gradient(135deg, #4527a0 0%, #1a1a2e 100%)',
    direction: 'rtl',
  };

  return (
    <ThemeProvider theme={theme}>
      <TodosProvider>
        <SnackBarProvider>
          <div className="App" style={appStyle}>
            <TodoList />
          </div>
        </SnackBarProvider>
      </TodosProvider>
    </ThemeProvider>
  );
}

export default App;
