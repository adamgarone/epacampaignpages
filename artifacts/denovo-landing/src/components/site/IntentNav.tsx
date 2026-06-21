import { Link, useRoute, useLocation } from "wouter";
import { intents } from "@/data/intents";

export function IntentNav() {
  const [location] = useLocation();
  const activeIntent =
    intents.find((intent) => intent.path === location) ?? intents[0];

  return (
    <nav
      aria-label="Estate planning campaigns"
      className="sticky top-0 z-50 w-full border-b border-[hsl(var(--gold)/0.35)] bg-[hsl(var(--navy-deep))]"
    >
      <div className="mx-auto max-w-7xl overflow-x-auto">
        <ul className="flex min-w-max items-stretch">
          {intents.map((intent) => (
            <NavItem key={intent.slug} intent={intent} />
          ))}
        </ul>
      </div>
      <div className="border-t border-white/10 bg-[hsl(var(--navy))]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
            URL
          </span>
          <span
            data-testid="text-active-url"
            className="font-mono text-xs font-medium tracking-wide text-[hsl(var(--gold))]"
          >
            {activeIntent.path}
          </span>
        </div>
      </div>
    </nav>
  );
}

function NavItem({ intent }: { intent: (typeof intents)[number] }) {
  const [isActive] = useRoute(intent.path);

  return (
    <li>
      <Link
        href={intent.path}
        data-testid={`nav-${intent.slug}`}
        className={`group relative flex h-full items-center gap-2 whitespace-nowrap px-5 py-4 text-sm font-medium transition-colors ${
          isActive
            ? "text-[hsl(var(--gold))]"
            : "text-white/55 hover:text-white"
        }`}
        aria-current={isActive ? "page" : undefined}
      >
        <span className="tabular-nums">{intent.index}</span>
        <span className="hidden text-white/30 sm:inline">—</span>
        <span>{intent.navLabel}</span>
        <span
          className={`absolute inset-x-0 -bottom-px h-0.5 transition-opacity ${
            isActive ? "bg-[hsl(var(--gold))] opacity-100" : "opacity-0"
          }`}
        />
      </Link>
    </li>
  );
}
