import { ThemeProvider } from '../ThemeProvider';
import Navigation from '../Navigation';

export default function NavigationExample() {
  return (
    <ThemeProvider>
      <div className="min-h-[200px] bg-background">
        <Navigation />
      </div>
    </ThemeProvider>
  );
}
