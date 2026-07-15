"use client";

import { useState } from "react";

export function useBoardSearchState() {
  const [search, setSearch] = useState("");

  return {
    search,
    setSearch,
  };
}
