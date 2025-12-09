import { User } from "@/types/user";
import { Locale } from "@/i18n/config";
import { getTranslations } from "@/i18n";

interface UserTableProps {
  users: User[];
  locale: Locale;
}

export default function UserTable({ users, locale }: UserTableProps) {
  const t = getTranslations(locale);

  if (users.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        {t.common.noUsersFound}
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table View - hidden on mobile */}
      <div className="hidden md:block w-full overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                {t.common.id}
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                {t.common.name}
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                {t.common.email}
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                {t.common.phone}
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                {t.common.role}
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                {t.common.status}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {user.id}
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {user.name}
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {user.email}
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {user.phone}
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {user.role}
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.status === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {t.common[user.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View - visible only on mobile */}
      <div className="md:hidden space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-medium text-gray-500">
                  {t.common.id}:
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  {user.id}
                </span>
              </div>
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  user.status === "active"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {t.common[user.status]}
              </span>
            </div>

            <div className="space-y-2 pt-2 border-t border-gray-100">
              <div>
                <span className="text-xs font-medium text-gray-500">
                  {t.common.name}:
                </span>
                <p className="text-sm font-medium text-gray-900 mt-1">
                  {user.name}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium text-gray-500">
                  {t.common.email}:
                </span>
                <p className="text-sm text-gray-600 mt-1 break-all">
                  {user.email}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium text-gray-500">
                  {t.common.phone}:
                </span>
                <p className="text-sm text-gray-600 mt-1">
                  {user.phone}
                </p>
              </div>

              <div>
                <span className="text-xs font-medium text-gray-500">
                  {t.common.role}:
                </span>
                <p className="text-sm text-gray-600 mt-1">
                  {user.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
