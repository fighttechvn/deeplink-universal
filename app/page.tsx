"use client";
import Link from "next/link";
import { useEffect } from "react";

// export const metadata: Metadata = {
//   title: "Bun Next.js",
//   itunes: {
//     appId: "1592447008",
//   },
// };

export default function Home() {
  useEffect(() => {
    window.location.href = "https://upbasedev.web.app";
    setTimeout(function () {
      window.location.href =
        "https://apps.apple.com/vn/app/upbase/id1592447008";
    }, 1000);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-24">
      <Link href="https://app.stg.upbase.io/gGzVNxrzFgmY/schedule/day">
        Open Upbase (Link Dev)
      </Link>
      <Link href="https://app.upbase.io/46u2iCsBt8vwj6/schedule/day">
        Open Upbase (Link Prod)
      </Link>
    </main>
  );
}
