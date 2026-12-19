"use client";

import { useEffect } from "react";

import { useAuthStore } from "@/store/AuthStore";

function AuthHydrator() {
  useEffect(() => {
    void useAuthStore.persist.rehydrate();
  }, []);

  return null;
}

export { AuthHydrator };
