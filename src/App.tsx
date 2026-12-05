import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './i18n/LanguageContext';
import { Home } from './pages/Home';

export function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Home />
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
