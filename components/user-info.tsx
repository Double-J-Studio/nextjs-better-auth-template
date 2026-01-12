"use client";

import { useSession } from "@/lib/auth-client";
import { SignOut } from "./sign-out";

export function UserInfo() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div className="text-gray-500">로딩 중...</div>;
  }

  if (!session) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-xl shadow-lg">
      {session.user.image && (
        <img
          src={session.user.image}
          alt={session.user.name}
          className="w-20 h-20 rounded-full"
        />
      )}
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-900">{session.user.name}</h2>
        <p className="text-gray-600">{session.user.email}</p>
      </div>
      <SignOut />
    </div>
  );
}
