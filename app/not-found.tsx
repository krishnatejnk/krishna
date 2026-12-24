import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="shell py-28">
      <h1 className="text-section">This page isn&apos;t here</h1>
      <p className="mt-4 max-w-[46ch] text-lead text-ink-soft">The address may have changed when I rebuilt the site. My projects are all on the home page.</p>
      <Button asChild className="mt-8"><Link href="/">Go to the home page</Link></Button>
    </div>
  );
}
