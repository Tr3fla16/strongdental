import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ShieldCheck,
  Clock3,
  Sparkles,
  Plus,
  Star,
} from "lucide-react";
import { useState } from "react";
import { services } from "@/lib/services-data";

const heroImage = "https://images.unsplash.com/photo-1704455306251-b4634215d98f?q=80&w=1200&auto=format&fit=crop";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Trust />
      <Services />
      <AboutTeaser />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-accent/60 blur-3xl" />
        <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-navy/5 blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:pb-28">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-navy-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-cnas" />
            Strong Dental · Timișoara
          </span>
          <h1 className="mt-6 font-display text-[42px] font-semibold leading-[1.05] text-navy sm:text-[54px] lg:text-[64px]">
            Un zâmbet sănătos,<br />
            <span className="italic text-navy-soft">fără durere.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Consultații de specialitate, extracții, estetică dentară și tratamente stomatologice — într-un cabinet modern, curat și blând cu fiecare pacient.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/programare"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-lg shadow-navy/20 transition-all hover:bg-navy-deep hover:shadow-xl"
            >
              Programează-te pentru un zâmbet perfect
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/servicii"
              className="inline-flex items-center gap-2 text-sm font-medium text-navy underline-offset-4 hover:underline"
            >
              Vezi serviciile
            </Link>
          </div>

          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
            <Stat value="Modern" label="cabinet & aparatură" />
            <Stat value="Fără" label="durere, cu grijă" />
            <Stat value="100%" label="steril și curat" />
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent to-mist" />
          <img
            src={heroImage}
            alt="Cabinet Strong Dental, Timișoara"
            width={1200}
            height={1500}
            className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-navy/10"
            loading="eager"
          />
          <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl border border-border bg-background/95 p-4 shadow-xl backdrop-blur">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cnas/15 text-cnas">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-navy">Cabinet steril și modern</div>
              <div className="text-xs text-muted-foreground">Instrumentar sterilizat pentru fiecare pacient</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-navy">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
    </div>
  );
}

function Trust() {
  const items = [
    { icon: Sparkles, title: "Zâmbet sănătos", desc: "tratamente moderne, gândite pentru confortul dumneavoastră." },
    { icon: ShieldCheck, title: "Cabinet steril", desc: "igienă și sterilizare riguroasă, la fiecare vizită." },
    { icon: Clock3, title: "Programări online", desc: "alegeți ziua și ora care vi se potrivesc, în câteva secunde." },
  ];
  return (
    <section className="border-y border-border bg-mist/60">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:grid-cols-3 lg:px-8">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy/10 text-navy">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-semibold text-navy">{title}</div>
              <p className="mt-0.5 text-sm text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Servicii stomatologice</div>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy sm:text-5xl">
            Îngrijire completă, pentru toată familia.
          </h2>
        </div>
        <Link
          to="/servicii"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-navy underline-offset-4 hover:underline"
        >
          Toate serviciile <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {services.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="group rounded-2xl border border-border bg-background p-7 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-navy transition-colors group-hover:bg-navy group-hover:text-primary-foreground">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-5 font-display text-lg font-semibold text-navy">{title}</div>
            <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutTeaser() {
  return (
    <section className="bg-navy py-20 text-primary-foreground lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-8">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-primary-foreground/60">Despre cabinet</div>
          <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
            Grija pentru zâmbetul dumneavoastră.
          </h2>
        </div>
        <div className="space-y-5 text-primary-foreground/80">
          <p>
            Strong Dental este un cabinet de stomatologie din Timișoara, dedicat unor tratamente complete, realizate cu blândețe și atenție la nevoile fiecărui pacient.
          </p>
          <p>
            De la consultații de specialitate și extracții dentare, până la estetică dentară — inclusiv implantologie — și tratamente mai complexe, fiecare vizită este gândită pentru confortul dumneavoastră, într-un cabinet curat, modern și steril.
          </p>
          <Link
            to="/despre"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-foreground underline-offset-4 hover:underline"
          >
            Aflați mai multe <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote: "Domnul Szilard este un profesionist în acest domeniu. Servicii impecabile și oferă multă răbdare.",
    name: "George Simon",
  },
  {
    quote: "Experiență, mai ales în implanturi! Mulțumesc lui Szilard ptr. O lucrătură perfectă.",
    name: "Imre Szekely",
  },
  {
    quote: "Medic ambițios, ochii formați pentru estetică, foarte atent, lucrează cu grad înalt de profesionalism!",
    name: "I. Veronica",
  },
];

function Testimonials() {
  return (
    <section className="border-y border-border bg-mist/60">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="text-center">
          <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Ce spun pacienții</div>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy sm:text-5xl">
            4,5
            <span className="ml-2 inline-flex align-middle">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-6 w-6 ${i < 4 ? "fill-navy text-navy" : "fill-navy/40 text-navy/40"}`} />
              ))}
            </span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">din 8 recenzii pe Google</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border-t-2 border-navy bg-background p-7 shadow-sm"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-navy-soft text-navy-soft" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm italic leading-relaxed text-muted-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 font-display text-sm font-semibold text-navy">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Este dureroasă o extracție dentară?",
    a: "Extracțiile se realizează sub anestezie locală, astfel încât procedura să fie cât mai lină și confortabilă. Veți primi și indicații clare pentru perioada de vindecare.",
  },
  {
    q: "Cum fac o programare?",
    a: "Vă puteți programa online, alegând ziua și ora din calendar, sau telefonic, la 0722 348 636.",
  },
  {
    q: "Ce acte trebuie să aduc la consultație?",
    a: "Cardul național de sănătate și actul de identitate. Dacă aveți radiografii sau investigații mai vechi, vă rugăm să le aduceți — ajută la stabilirea unui plan de tratament corect.",
  },
  {
    q: "Cât durează o consultație de specialitate?",
    a: "O consultație standard durează de obicei între 20 și 40 de minute, în funcție de complexitatea cazului și de investigațiile necesare.",
  },
  {
    q: "Tratați și copii?",
    a: "Da, cabinetul primește pacienți de toate vârstele, într-un cadru calm și prietenos.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-4xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="text-center">
        <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Întrebări frecvente</div>
        <h2 className="mt-3 font-display text-4xl font-semibold text-navy sm:text-5xl">
          Tot ce trebuie să știți.
        </h2>
      </div>

      <div className="mt-12 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-background">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8"
                aria-expanded={isOpen}
              >
                <span className="font-display text-base font-semibold text-navy">{f.q}</span>
                <Plus
                  className={`h-5 w-5 shrink-0 text-navy-soft transition-transform ${isOpen ? "rotate-45" : ""}`}
                />
              </button>
              {isOpen && (
                <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground md:px-8">
                  {f.a}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Nu ați găsit răspunsul? Sunați la{" "}
        <a href="tel:+40722348636" className="font-medium text-navy hover:underline">
          0722 348 636
        </a>
        .
      </p>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8 lg:py-28">
      <div className="rounded-[2.5rem] bg-gradient-to-br from-accent via-background to-mist p-12 text-center shadow-xl md:p-20">
        <h2 className="font-display text-4xl font-semibold text-navy sm:text-5xl">
          Programează-te pentru un zâmbet perfect.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Alegeți serviciul, ziua și ora — programarea durează sub un minut.
        </p>
        <Link
          to="/programare"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-lg shadow-navy/20 transition-all hover:bg-navy-deep"
        >
          Programează-te online
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
