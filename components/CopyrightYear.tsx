"use client";

import { useEffect, useState } from "react";

// The year is set in the visitor's browser after the page loads, so it is
// always the current year, even on a static site that was built earlier.
const CopyrightYear = () => {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // Empty until the browser has set it, so the server and first render match.
  return <>{year ?? ""}</>;
};

export default CopyrightYear;
