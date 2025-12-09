"use client";

import { Locale } from "@/i18n/config";
import { getTranslations } from "@/i18n";

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
  locale: Locale;
}

export default function ErrorMessage({ message, onRetry, locale }: ErrorMessageProps) {
  const t = getTranslations(locale);
  
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-6 text-center">
      <div className="flex flex-col items-center">
        <svg
          className="w-10 h-10 sm:w-12 sm:h-12 text-red-500 mb-3 sm:mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-base sm:text-lg font-medium text-red-800 mb-2">
          {t.common.errorLoadingUsers}
        </h3>
        <p className="text-xs sm:text-sm text-red-600 mb-4 px-2">{message}</p>
        <button
          onClick={onRetry}
          className="px-4 py-2 text-sm sm:text-base bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          {t.common.retry}
        </button>
      </div>
    </div>
  );
}

