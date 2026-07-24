import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, Phone, MapPin, Mail, Smile } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function Logo({ className }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 text-navy ${className ?? ""}`}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-[1.5px] border-current">
        <Smile className="h-[18px] w-[18px]" />
      </span>
      <span className="flex flex-col leading-tight text-left">
        <span className="font-display text-[13px] font-bold tracking-wide whitespace-nowrap">
          STRONG DENTAL
        </span>
        <span className="text-[9px] uppercase tracking-[0.14em] opacity-70 whitespace-nowrap">
          Stomatologie Timișoara
        </span>
      </span>
    </span>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Strong Dental — Stomatologie Timișoara" },
      { name: "description", content: "Cabinet de stomatologie în Timișoara. Consultații de specialitate, extracții dentare, estetică dentară și tratamente stomatologice, pentru un zâmbet sănătos și fără durere." },
      { name: "author", content: "Strong Dental S.R.L" },
      { property: "og:title", content: "Strong Dental — Stomatologie Timișoara" },
      { property: "og:description", content: "Cabinet de stomatologie în Timișoara. Consultații, extracții, estetică dentară și tratamente stomatologice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Strong Dental — Stomatologie Timișoara" },
      { name: "twitter:description", content: "Cabinet de stomatologie în Timișoara. Consultații, extracții, estetică dentară și tratamente stomatologice." },
      ],
    links: [
      { rel: "preconnect", href: "https://cal.com" },
      { rel: "dns-prefetch", href: "https://cal.com" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className="light" style={{ colorScheme: "light" }}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}

const navLinks = [
  { to: "/", label: "Acasă" },
  { to: "/servicii", label: "Servicii" },
  { to: "/despre", label: "Despre" },
  { to: "/tarife", label: "Tarife" },
  { to: "/programare", label: "Programare" },
] as const;

function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3 min-w-0" aria-label="Strong Dental — acasă">
          <Logo />
          <span className="hidden sm:flex flex-col leading-tight border-l border-border/70 pl-3">
            <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Stomatologie</span>
            <span className="text-[11px] text-muted-foreground/80">Timișoara</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.slice(0, 4).map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-navy"
              activeProps={{ className: "text-navy" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+40722348636"
            className="hidden items-center gap-2 text-sm font-medium text-navy sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            0722 348 636
          </a>
          <Link
            to="/programare"
            className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-navy-deep hover:shadow-md lg:inline-block"
          >
            Programează-te
          </Link>
          <button
            aria-label="Meniu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-border text-navy lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                className="border-b border-border/60 py-3 text-sm font-medium text-foreground last:border-b-0"
                activeProps={{ className: "text-navy" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/programare"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-navy px-5 py-3 text-center text-sm font-medium text-primary-foreground"
            >
              Programează-te
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border bg-navy-deep text-primary-foreground/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
        <div>
            <Logo className="text-primary-foreground" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            Cabinet de stomatologie în Timișoara. Consultații de specialitate, extracții dentare, estetică dentară și tratamente stomatologice.
          </p>
        </div>
        <div className="text-sm">
          <div className="mb-3 text-xs uppercase tracking-[0.16em] text-primary-foreground/60">Contact</div>
          <p className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> Bd. 16 Decembrie 1989, nr. 43a, ap. 6, Timișoara</p>
          <p className="mt-2 flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> 0722 348 636</p>
          <p className="mt-2 flex items-center gap-2"><Mail className="h-4 w-4 shrink-0" /><a href="mailto:strongdental@gmail.com" className="hover:text-primary-foreground break-all">strongdental@gmail.com</a></p>
        </div>
        <div className="text-sm">
          <div className="mb-3 text-xs uppercase tracking-[0.16em] text-primary-foreground/60">Program</div>
          <ul className="space-y-1 text-primary-foreground/80">
            <li>Luni – Joi · 14:00 – 22:00</li>
            <li>Vineri · 09:00 – 14:00</li>
            <li className="text-primary-foreground/50">Sâmbătă, Duminică · Închis</li>
            <li className="text-primary-foreground/50">*Program cu programare</li>
          </ul>
          <p className="mt-3 text-xs text-primary-foreground/60">Programări online, rapid și simplu.</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© {year} Strong Dental S.R.L. Toate drepturile rezervate.</span>
          <Link to="/termeni" className="hover:text-primary-foreground underline-offset-4 hover:underline">
            Termeni și Condiții
          </Link>
        </div>
      </div>
    </footer>
  );
}
