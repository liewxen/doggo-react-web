'use client';

import { useState, useRef, useEffect } from 'react';
import { useTheme } from '@/lib/theme-context';
import { useLocale } from '@/lib/locale-context';

export default function SettingsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themes = [
    { value: 'light', label: 'Light', icon: '☀️' },
    { value: 'dark', label: 'Dark', icon: '🌙' },
    { value: 'system', label: 'System', icon: '💻' }
  ] as const;

  const languages = [
    { value: 'en', label: 'English', flag: '🇺🇸' },
    { value: 'ms', label: 'Bahasa Malaysia', flag: '🇲🇾' }
  ] as const;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Settings Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group"
        aria-label="Settings"
      >
        <svg
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-90' : 'group-hover:rotate-12'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/30 dark:border-gray-700/30 overflow-hidden z-50 animate-in slide-in-from-top-2 duration-300">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 p-4">
            <h3 className="text-white font-semibold text-lg">Settings</h3>
            <p className="text-white/80 text-sm">Customize your experience</p>
          </div>

          <div className="p-4 space-y-6">
            {/* Theme Section */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <span className="text-lg">🎨</span>
                Theme
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {themes.map((themeOption) => (
                  <button
                    key={themeOption.value}
                    onClick={() => setTheme(themeOption.value)}
                    className={`p-3 rounded-xl text-sm font-medium transition-all duration-300 border-2 ${
                      theme === themeOption.value
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent shadow-lg scale-105'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-500 hover:scale-102'
                    }`}
                  >
                    <div className="text-lg mb-1">{themeOption.icon}</div>
                    <div>{themeOption.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Language Section */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <span className="text-lg">🌍</span>
                Language
              </h4>
              <div className="space-y-2">
                {languages.map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => setLocale(lang.value)}
                    className={`w-full p-3 rounded-xl text-sm font-medium transition-all duration-300 border-2 flex items-center gap-3 ${
                      locale === lang.value
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-500'
                    }`}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span>{lang.label}</span>
                    {locale === lang.value && (
                      <span className="ml-auto text-white">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Current Status */}
            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                <div>Active theme: <span className="font-medium">{resolvedTheme}</span></div>
                <div>Current language: <span className="font-medium">{locale === 'en' ? 'English' : 'Bahasa Indonesia'}</span></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}