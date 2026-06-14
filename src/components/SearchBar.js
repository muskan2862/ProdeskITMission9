"use client";

import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <input
      type="text"
      placeholder="Search Movies..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full max-w-lg px-4 py-3 rounded-full bg-zinc-800 border border-zinc-700 text-white"
    />
  );
}