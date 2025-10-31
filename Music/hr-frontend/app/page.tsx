"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login");
  }, [router]);

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "2rem", textAlign: "center" }}>
      <h2>Redirecting to login...</h2>
    </div>
  );
}
