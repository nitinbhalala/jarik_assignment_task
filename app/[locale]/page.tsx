"use client";

import { useEffect, useMemo, useState } from "react";
import UserTable from "@/components/UserTable";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SearchInput from "@/components/SearchInput";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { useUsers } from "@/hooks/useUsers";
import { useUserStore, convertApiUserToUser } from "@/store/userStore";
import { Locale } from "@/i18n/config";
import { getTranslations } from "@/i18n";

export default function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const [locale, setLocale] = useState<Locale>("en");
  
  useEffect(() => {
    params.then(({ locale: loc }) => setLocale(loc));
  }, [params]);

  const t = getTranslations(locale);
  const { isLoading, error, fetchData } = useUsers();
  const { filteredUsers, currentPage, itemsPerPage } = useUserStore();

  // Calculate paginated users
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredUsers.slice(startIndex, endIndex).map(convertApiUserToUser);
  }, [filteredUsers, currentPage, itemsPerPage]);

  return (
    <main className="min-h-screen bg-gray-50 py-4 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {t.common.userManagement}
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              {t.common.userManagementDescription}
            </p>
          </div>
          <div className="flex-shrink-0">
            <LanguageSwitcher currentLocale={locale} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
          <SearchInput locale={locale} />
          
          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchData} locale={locale} />
          ) : (
            <>
              <UserTable users={paginatedUsers} locale={locale} />
              <Pagination locale={locale} />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
