'use client';

import { Switch } from '@/components/ui/switch';
import { useTheme } from '@/context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <Sun
        className={`w-5 h-5 transition-colors ${
          theme === 'vs-dark' ? 'text-gray-400' : 'text-yellow-500'
        }`}
      />
      <Switch checked={theme === 'vs-dark'} onCheckedChange={toggleTheme} />
      <Moon
        className={`w-5 h-5 transition-colors ${
          theme === 'light' ? 'text-blue-400' : 'text-gray-400'
        }`}
      />
    </div>
  );
}
