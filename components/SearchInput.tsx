"use client";

import { useUserStore } from "@/store/userStore";
import { Locale } from "@/i18n/config";
import { getTranslations } from "@/i18n";

interface SearchInputProps {
  locale: Locale;
}

export default function SearchInput({ locale }: SearchInputProps) {
  const { searchQuery, setSearchQuery } = useUserStore();
  const t = getTranslations(locale);

  return (
    <div className="mb-4">
      <label htmlFor="search" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
        {t.common.search}
      </label>
      <input
        id="search"
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder={t.common.searchPlaceholder}
        className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-900 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors placeholder:text-gray-400"
      />
    </div>
  );
}

