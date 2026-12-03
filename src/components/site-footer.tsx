import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Launchpad: building with AI, a Chamber of Commerce class.</p>
        <div className="flex gap-5">
          <Link href="/setup.md" className="hover:text-ink">Claude&apos;s playbook</Link>
          <Link href="/instructor" className="hover:text-ink">Instructor notes</Link>
        </div>
      </div>
    </footer>
  );
}
