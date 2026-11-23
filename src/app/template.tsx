import { PageEnter } from "@/animations/PageEnter";

/** Route-enter wrapper (§5.11). Motion lives in `src/animations/PageEnter.tsx`. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageEnter>{children}</PageEnter>;
}
