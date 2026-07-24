import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Stethoscope,
  Sparkles,
  ShieldCheck,
  Smile,
  Syringe,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import clinicPhoto from "@/assets/clinic-photo.jpg";

const heroImage = "https://images.unsplash.com/photo-1704455306251-b4634215d98f?q=80&w=1200&auto=format&fit=crop";

export const Route = createFileRoute("/despre")({
  head: () => ({
    meta: [
      { title: "Despre Strong Dental — Stomatologie Timișoara" },
      { name: "description", content: "Cabinet de stomatologie Strong Dental, în Timișoara. Consultații, extracții, estetică dentară și tratamente stomatologice." },
      { property: "og:title", content: "Despre Strong Dental" },
      { property: "og:description", content: "Cabinet de stomatologie modern, dedicat unui zâmbet sănătos și fără durere." },
    ],
  }),
  component: DesprePage,
});

const values = [
  { icon: Smile, title: "Zâmbet sănătos", desc: "Fiecare tratament este gândit pentru un rezultat natural și de durată." },
  { icon: ShieldCheck, title: "Cabinet steril", desc: "Instrumentar sterilizat și proceduri de igienă riguroase, la fiecare vizită." },
  { icon: HeartHandshake, title: "Grijă și blândețe", desc: "Explicăm fiecare pas, pentru ca vizita la stomatolog să fie cât mai lipsită de emoții." },
  { icon: Stethoscope, title: "Consultații atente", desc: "Un diagnostic clar, urmat de un plan de tratament explicat pas cu pas." },
  { icon: Syringe, title: "Tehnici moderne", desc: "Proceduri realizate cu echipamente actuale, pentru un disconfort minim." },
  { icon: Sparkles, title: "Estetică dentară", desc: "Soluții pentru un zâmbet luminos, adaptate fiecărui pacient." },
];

function DesprePage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <img
              src={heroImage}
              alt="Cabinet Strong Dental, Timișoara"
              className="rounded-3xl object-cover shadow-xl shadow-navy/10"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Despre noi</div>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-[1.05] text-navy sm:text-6xl">
              Grijă pentru <em className="not-italic text-navy-soft">zâmbetul dumneavoastră.</em>
            </h1>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                Strong Dental este un cabinet de stomatologie în Timișoara, dedicat unor tratamente moderne, blânde și fără durere.
              </p>
              <p>
                Oferim servicii complete de medicină dentară — de la consultații de specialitate și extracții dentare, până la estetică dentară și tratamente stomatologice mai complexe, inclusiv implantologie — într-un spațiu curat, modern și steril.
              </p>
              <p>
                Fiecare pacient primește un plan de tratament clar, explicat pas cu pas, pentru ca vizita la stomatolog să fie cât mai confortabilă.
              </p>
            </div>
            <Link
              to="/programare"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-primary-foreground hover:bg-navy-deep"
            >
              Programează-te pentru un zâmbet perfect <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-mist/60 p-4">
              <img
                src={clinicPhoto}
                alt="Din cabinetul Strong Dental"
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
                loading="lazy"
              />
              <p className="text-xs text-muted-foreground">
                Din cabinetul nostru — consultație cu radiografie digitală, pentru un diagnostic precis.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Cum lucrăm</div>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy sm:text-5xl">
            O experiență calmă, la fiecare vizită.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-background p-7 transition-shadow hover:shadow-lg">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-navy">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-5 font-display text-lg font-semibold text-navy">{title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-accent/40 p-8 md:p-12">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-navy text-primary-foreground">
              <Smile className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-xl font-semibold text-navy">Un zâmbet sănătos, fără durere</div>
              <p className="text-sm text-muted-foreground">Cabinet de stomatologie modern, în Timișoara, Bd. 16 Decembrie 1989, nr. 43a.</p>
            </div>
          </div>
          <Link
            to="/programare"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-primary-foreground hover:bg-navy-deep"
          >
            Programează-te <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
