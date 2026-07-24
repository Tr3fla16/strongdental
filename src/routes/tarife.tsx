import { createFileRoute, Link } from "@tanstack/react-router";
import { Stethoscope, Syringe, Sparkles, ShieldPlus, Phone, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/tarife")({
  head: () => ({
    meta: [
      { title: "Tarife — Strong Dental" },
      { name: "description", content: "Tarife pentru consultații de specialitate, extracții dentare, estetică dentară și tratamente stomatologice. Strong Dental, Timișoara." },
      { property: "og:title", content: "Tarife servicii stomatologice — Strong Dental" },
      { property: "og:description", content: "Tarifele variază în funcție de complexitatea tratamentului. Sunați pentru o estimare personalizată." },
    ],
  }),
  component: TarifePage,
});

const categories = [
  { icon: Stethoscope, title: "Consultații de Specialitate", desc: "Evaluare completă și plan de tratament personalizat." },
  { icon: Syringe, title: "Extracții Dentare", desc: "Extracții realizate cu anestezie locală, cu blândețe." },
  { icon: Sparkles, title: "Estetică Dentară", desc: "Soluții pentru un zâmbet luminos și armonios." },
  { icon: ShieldPlus, title: "Tratamente și Intervenții Stomatologice", desc: "De la carii, la proceduri mai complexe." },
];

function TarifePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Tarife</div>
        <h1 className="mt-3 font-display text-5xl font-semibold text-navy sm:text-6xl">
          Tarife personalizate.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Costul unui tratament depinde de complexitatea și de particularitățile fiecărui caz. După o consultație de specialitate, veți primi un plan de tratament clar, cu tarife detaliate, înainte de a începe orice procedură.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {categories.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl border border-border bg-background p-7">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-navy">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-5 font-display text-lg font-semibold text-navy">{title}</div>
            <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 rounded-3xl border border-cnas/30 bg-cnas/8 p-8">
        <div className="flex items-start gap-4">
          <Phone className="mt-1 h-6 w-6 shrink-0 text-cnas" />
          <div>
            <div className="font-display text-lg font-semibold text-navy">Vreți o estimare de preț?</div>
            <p className="mt-2 text-sm text-muted-foreground">
              Sunați la cabinet, la 0722 348 636, sau programați-vă online pentru o consultație — veți afla exact costul tratamentului potrivit pentru dumneavoastră.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          to="/programare"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-primary-foreground hover:bg-navy-deep"
        >
          Programează-te <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
