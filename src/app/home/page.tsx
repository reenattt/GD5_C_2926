'use client';

import Game1 from "../../components/Game1";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {
    const isLogin = localStorage.getItem("isLogin");

    if (!isLogin) {
      router.replace("/auth/not-authorized"); // 🔥 pakai replace
    } else {
      setIsAllowed(true);
    }
  }, []);

  // ⛔ JANGAN render game kalau belum lolos
  if (!isAllowed) return null;

  return <Game1 />;
}