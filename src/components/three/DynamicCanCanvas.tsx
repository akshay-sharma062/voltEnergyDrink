"use client";

import dynamic from "next/dynamic";

const PersistentCanScene = dynamic(() => import("./PersistentCanScene"), {
  ssr: false,
});

export function DynamicCanCanvas() {
  return <PersistentCanScene />;
}

