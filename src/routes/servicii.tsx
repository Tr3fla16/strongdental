import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services-data";
import clinicPhoto from "@/assets/clinic-photo.jpg";

export const Route = createFileRoute("/servicii")({
  head: () => ({
    meta: [
      { title: "Servicii Stomatologice — Strong Dental" },
      { name: "description", content: "Consultații de specialitate, extracții dentare, estetică dentară și tratamente stomatologice, în Timișoara." },
      { property: "og:title", content: "Servicii Stomatologice — Strong Dental" },
      { property: "og:description", content: "Servicii stomatologice complete în cabinetul Strong Dental, Timișoara." },
    ],
  }),
  component: ServiciiPage,
});

function ServiciiPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Servicii stomatologice</div>
        <h1 className="mt-3 font-display text-5xl font-semibold text-navy sm:text-6xl">
          Pentru un zâmbet sănătos, fără durere.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          De la consultații de rutină până la tratamente mai complexe, fiecare procedură este realizată cu grijă, în cabinet modern și steril.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <img
          src={clinicPhoto}
          alt="Din cabinetul Strong Dental"
          className="h-48 w-full rounded-2xl object-cover sm:h-56"
          loading="lazy"
        />
        <img
          src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800&auto=format&fit=crop"
          alt="Instrumentar stomatologic steril"
          className="h-48 w-full rounded-2xl object-cover sm:h-56"
          loading="lazy"
        />
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop"
          alt="Pacientă cu un zâmbet sănătos"
          className="h-48 w-full rounded-2xl object-cover sm:h-56"
          loading="lazy"
        />
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
        {services.map(({ icon: Icon, title, long, desc }) => (
          <article key={title} className="bg-background p-8 md:p-10">
            <div className="flex items-start gap-5">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-navy">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-navy">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{long ?? desc}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 rounded-3xl bg-navy-deep p-10 text-primary-foreground md:p-14">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Programează-te pentru un zâmbet perfect</h2>
            <p className="mt-3 max-w-xl text-primary-foreground/75">
              Alegeți serviciul dorit, ziua și ora din calendarul online. Confirmarea este imediată.
            </p>
          </div>
          <Link
            to="/programare"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-foreground px-6 py-3.5 text-sm font-medium text-navy transition-transform hover:scale-[1.02]"
          >
            Programează-te acum <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}