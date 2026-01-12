import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignOut } from "@/components/sign-out";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      <main className="flex flex-col items-center gap-8 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-md w-full mx-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            대시보드
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            로그인에 성공했습니다!
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          {session.user.image && (
            <img
              src={session.user.image}
              alt={session.user.name}
              className="w-24 h-24 rounded-full border-4 border-gray-200 dark:border-gray-700"
            />
          )}
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {session.user.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {session.user.email}
            </p>
          </div>
        </div>

        <div className="w-full border-t border-gray-200 dark:border-gray-700 pt-6">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
            세션 정보
          </h3>
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 text-sm">
            <p className="text-gray-600 dark:text-gray-400">
              <span className="font-medium">User ID:</span> {session.user.id}
            </p>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              <span className="font-medium">Email Verified:</span>{" "}
              {session.user.emailVerified ? "Yes" : "No"}
            </p>
          </div>
        </div>

        <SignOut />
      </main>
    </div>
  );
}
