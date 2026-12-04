import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="rounded-[2rem] bg-kraft sm:rounded-[2.75rem]">
      <div className="container-site py-28 lg:py-40">
        <p className="text-sm font-semibold">Page not found</p>
        <h1 className="display mt-6 max-w-3xl text-6xl sm:text-8xl">This page is not in our catalogue</h1>
        <p className="mt-6 text-lg">The link may be out of date. Try the product range or go back to the home page.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild variant="ink" size="lg"><Link href="/products">View products</Link></Button>
          <Button asChild variant="outline" size="lg" className="border-ink/40"><Link href="/">Go to home page</Link></Button>
        </div>
      </div>
      </div>
    </section>
  );
}
