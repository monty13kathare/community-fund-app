"use client";

import React from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow p-4 flex justify-between">
        <h1 className="font-bold text-lg">Community Fund</h1>
        <button className="text-sm bg-black text-white px-3 py-1 rounded">
          Profile
        </button>
      </header>

      <main className="p-4 max-w-4xl mx-auto">{children}</main>
    </div>
  );
}