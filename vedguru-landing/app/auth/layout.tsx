import type { ReactNode } from "react";

// Auth pages handle their own layout via AuthLayout component
export default function AuthRootLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
