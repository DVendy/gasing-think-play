"use client";

import { useCurrentUser, useHydrated } from "@/lib/auth/store";
import type { User } from "@/lib/auth/types";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ProfileSidebar from "./ProfileSidebar";

type Props = {
  active: "profile" | "address" | "orders";
  title: string;
  action?: React.ReactNode;
  back?: { href: string; label: string };
  children: (user: User) => React.ReactNode;
};

/** Shared by every profile sub-page: auth guard, sidebar and page heading */
export default function ProfileLayout({
  active,
  title,
  action,
  back,
  children,
}: Props) {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useCurrentUser();

  useEffect(() => {
    if (hydrated && !user) router.replace("/login");
  }, [hydrated, user, router]);

  if (!hydrated || !user) return <div className="min-h-96" />;

  return (
    <div className="mx-auto grid w-full max-w-[1920px] items-start gap-8 px-32 pt-10 md:grid-cols-[17rem_1fr]">
      <ProfileSidebar user={user} active={active} />
      <div className="min-w-0">
        {back && (
          <Link
            href={back.href}
            className="mb-3 inline-flex items-center gap-1 text-xs font-bold text-[#12ad3c]"
          >
            <ChevronLeft className="size-4" /> {back.label}
          </Link>
        )}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">{title}</h1>
          {action}
        </div>
        {children(user)}
      </div>
    </div>
  );
}
