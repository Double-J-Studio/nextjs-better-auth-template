import { SignIn } from "@/components/sign-in";
import { UserInfo } from "@/components/user-info";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      <main className="flex flex-col items-center gap-8 p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Better Auth + Google
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Next.js + Drizzle ORM + PostgreSQL
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <UserInfo />
          <SignIn />
        </div>
      </main>
    </div>
  );
}
