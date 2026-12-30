"use client";

import { useEffect } from "react";
import { useAuth } from "@/lib/auth/store";

/** Loads the current user once when the app starts */
export default function AuthProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useAuth.getState().load();
  }, []);
  return children;
}
