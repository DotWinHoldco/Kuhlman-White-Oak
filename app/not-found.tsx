import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { LeafDivider } from "@/components/brand/Leaf";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-wo-paper px-6 text-center">
      <Logo lockup="mark" tone="charcoal" width={56} />
      <p className="wo-eyebrow mt-8">Page not found</p>
      <h1 className="wo-h2 mt-4">This path has grown over.</h1>
      <LeafDivider className="my-8" />
      <p className="wo-lede max-w-[440px]">
        We couldn&rsquo;t find the page you were looking for. Let&rsquo;s find your way back.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-[10px] bg-wo-ink px-6 text-[14px] font-medium text-wo-paper transition-colors hover:bg-wo-charcoal-2"
      >
        Return home
      </Link>
    </div>
  );
}
