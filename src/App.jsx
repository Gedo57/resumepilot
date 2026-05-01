import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext.jsx';
import AppRouter from './routes/AppRouter.jsx';
import { APP_META } from './utils/constants.js';

export default function App() {
  useEffect(() => {
    document.title = APP_META.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', APP_META.description);
    }
  }, []);

  return (
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  );
}
