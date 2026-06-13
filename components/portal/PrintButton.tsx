"use client";

import { Button } from "@/components/ui/Button";

export function PrintButton({ children = "Download card" }: { children?: React.ReactNode }) {
  return (
    <Button size="lg" onClick={() => window.print()}>
      {children}
    </Button>
  );
}
