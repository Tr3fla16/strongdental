import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/programare")({
  head: () => ({
    meta: [
      { title: "Programare online — Strong Dental" },
      { name: "description", content: "Programează-te online la Strong Dental, cabinet de stomatologie în Timișoara, pentru un zâmbet sănătos și fără durere." },
      { property: "og:title", content: "Programare online — Strong Dental" },
      { property: "og:description", content: "Programează-te online pentru un zâmbet perfect. Consultații și tratamente stomatologice în Timișoara." },
    ],
  }),
  component: ProgramarePage,
});

function ProgramarePage() {
  useEffect(() => {
    (async function () {
    const cal = await getCalApi({ namespace: "consultatie-medicina-interna" });
    cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Programare online</div>
        <h1 className="mt-3 font-display text-5xl font-semibold text-navy sm:text-6xl">
          Programează-te pentru un zâmbet perfect.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Rezervați o consultație direct din calendar. Veți primi confirmarea pe e-mail.
        </p>
      </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-background shadow-xl h-[640px] p-4">
  <Cal
    namespace="consultatie-medicina-interna"
    calLink="darius-giurgiu-zmuipm/consultatie-stomatologie"
    style={{ width: "100%", height: "100%", overflow: "hidden" }}
    config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true" }}
  />
</div>
     

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <InfoCard icon={MapPin} label="Adresă" value="Bd. 16 Decembrie 1989, nr. 43a, ap. 6, Timișoara" />
        <InfoCard icon={Phone} label="Telefon" value="0722 348 636" />
        <InfoCard icon={Mail} label="E-mail" value="strongdental@gmail.com" />
        <InfoCard icon={Clock} label="Program" value="Lun–Joi 14–22, Vin 9–14" />
      </div>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-background p-5">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-navy-soft">
        <Icon className="h-4 w-4" />
        {label}
      </div>
      <div className="mt-2 text-sm text-foreground">{value}</div>
    </div>
  );
}
