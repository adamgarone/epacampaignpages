import { Link } from "wouter";
import { intents } from "@/data/intents";
import { brand } from "@/data/shared";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[hsl(var(--navy-deep))] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <span className="font-display text-2xl font-extrabold tracking-tight">
              {brand.name}
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
              Attorney-reviewed estate plans, built around the moment that matters. Work at your
              own pace, with a licensed attorney guiding every step.
            </p>
          </div>
          <nav aria-label="Estate planning pages">
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {intents.map((intent) => (
                <li key={intent.slug}>
                  <Link
                    href={intent.path}
                    className="text-sm text-white/60 transition-colors hover:text-[hsl(var(--gold))]"
                  >
                    {intent.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>
            &copy; {year} {brand.name}. This page is for informational purposes and does not
            constitute legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
