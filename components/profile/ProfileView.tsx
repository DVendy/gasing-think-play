"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useCurrentUser, useHydrated } from "@/lib/auth-store";
import ProfileForm from "./ProfileForm";
import ProfileSidebar from "./ProfileSidebar";

export default function ProfileView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useCurrentUser();

  useEffect(() => {
    if (hydrated && !user) router.replace("/login");
  }, [hydrated, user, router]);

  if (!hydrated || !user) return <div className="min-h-96" />;

  return (
    <div className="mx-auto grid max-w-[1184px] items-start gap-8 px-6 pt-10 md:grid-cols-[17rem_1fr]">
      <ProfileSidebar user={user} />
      <div>
        <h1 className="mb-6 text-3xl font-bold">Profil</h1>
        {/* key remounts the form when the account changes */}
        <ProfileForm key={user.email} user={user} />
      </div>
    </div>
  );
}
