'use client';

import Image from 'next/image';
import { useLocale } from '../../lib/locale-context';
import { LoginForm } from '@/components/forms';
import SimpleSettingsDropdown from '@/components/common/SimpleSettingsDropdown';

// Force dynamic rendering to avoid SSR issues with theme provider
export const dynamic = 'force-dynamic';

export default function LoginPage() {
  const { t } = useLocale();

  return (
    <div className="min-h-screen relative flex items-center justify-center transition-colors duration-300">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/background/dashboardBg.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        {/* Enhanced gradient overlay with better dark mode support */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 via-purple-900/40 to-orange-900/50 dark:from-blue-950/70 dark:via-purple-950/60 dark:to-orange-950/70"></div>

        {/* Additional overlay for better contrast */}
        <div className="absolute inset-0 bg-black/20 dark:bg-black/40"></div>
      </div>

      {/* Settings Dropdown */}
      <div className="absolute top-6 right-6 z-20">
        <SimpleSettingsDropdown />
      </div>

      {/* Enhanced floating decorative elements */}
      <div className="absolute inset-0 z-5 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400/15 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-400/15 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-10 w-24 h-24 bg-orange-400/15 rounded-full blur-xl animate-pulse delay-500"></div>
        <div className="absolute top-32 right-32 w-20 h-20 bg-pink-400/10 rounded-full blur-xl animate-pulse delay-700"></div>
        <div className="absolute bottom-32 left-32 w-36 h-36 bg-cyan-400/10 rounded-full blur-xl animate-pulse delay-300"></div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 z-5 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping delay-2000"></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-white/20 rounded-full animate-ping delay-500"></div>
      </div>

      {/* Centered Login Form Container */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/30 dark:border-gray-700/30 overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-3xl">
          {/* Logo and Header Section */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 p-8 text-center relative overflow-hidden">
            {/* Animated background pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-white/5 to-transparent animate-pulse"></div>

            {/* Enhanced Logo */}
            <div className="relative z-10 mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-white/30 transform transition-transform duration-300 hover:scale-110">
                <Image
                  src="/images/logos/doggo-logo.png"
                  alt="Doggo Logo"
                  width={56}
                  height={56}
                  className="rounded-full"
                />
              </div>
            </div>

            {/* Enhanced Welcome Text */}
            <h1 className="text-3xl font-bold text-white mb-3 drop-shadow-lg">
              {t.login.title}
            </h1>
            <p className="text-white/80 text-sm leading-relaxed">
              {t.login.subtitle}
            </p>
          </div>

          {/* Form Section with enhanced styling */}
          <div className="p-8 relative">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-950/20 dark:to-purple-950/20 rounded-b-3xl"></div>
            <div className="relative z-10">
              <LoginForm />
            </div>
          </div>

          {/* Enhanced bottom decoration */}
          <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-pulse"></div>
          </div>
        </div>

        {/* Additional decorative elements around the form */}
        <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-400/20 rounded-full blur-sm"></div>
        <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-orange-400/20 rounded-full blur-sm"></div>
        <div className="absolute top-1/2 -left-6 w-4 h-4 bg-purple-400/20 rounded-full blur-sm"></div>
        <div className="absolute top-1/4 -right-6 w-5 h-5 bg-pink-400/20 rounded-full blur-sm"></div>
      </div>
    </div>
  );
}