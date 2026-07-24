import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/termeni")({
  head: () => ({
    meta: [
      { title: "Termeni și Condiții — Strong Dental" },
      { name: "description", content: "Termenii și condițiile de utilizare a site-ului Strong Dental S.R.L, Timișoara." },
      { property: "og:title", content: "Termeni și Condiții — Strong Dental" },
      { property: "og:description", content: "Termenii și condițiile de utilizare a site-ului cabinetului medical." },
    ],
  }),
  component: TermeniPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function TermeniPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
      <div className="text-xs uppercase tracking-[0.18em] text-navy-soft">Informații legale</div>
      <h1 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">Termeni și Condiții</h1>
      <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
        Vă rugăm să citiți cu atenție acești termeni înainte de a utiliza site-ul Strong Dental S.R.L.
        Prin accesarea și utilizarea site-ului, sunteți de acord cu termenii de mai jos.
      </p>

      <Section title="1. Informații generale">
        <p>
          Acest site este operat de Strong Dental S.R.L, cu sediul în
          Bd. 16 Decembrie 1989, nr. 43a, ap. 6, Timișoara. Are ca scop prezentarea serviciilor stomatologice oferite și facilitarea
          programărilor pentru consultații și tratamente.
        </p>
      </Section>

      <Section title="2. Utilizarea site-ului">
        <p>
          Conținutul acestui site are caracter informativ și nu înlocuiește consultul medical de specialitate.
          Informațiile prezentate nu constituie diagnostic, prescripție sau recomandare terapeutică.
          Pentru orice problemă de sănătate, adresați-vă medicului dumneavoastră.
        </p>
      </Section>

      <Section title="3. Programări online">
        <p>
          Cererile de programare transmise prin intermediul site-ului au caracter de solicitare și nu reprezintă
          o confirmare automată. Cabinetul va confirma telefonic disponibilitatea intervalului orar solicitat.
          Pentru anulare sau reprogramare, vă rugăm să ne contactați cu cel puțin 24 de ore înainte.
        </p>
      </Section>

      <Section title="4. Prelucrarea datelor cu caracter personal">
        <p>
          Datele personale furnizate (nume, telefon, e-mail, motivul consultației) sunt prelucrate exclusiv
          în scopul programării și acordării serviciilor medicale, în conformitate cu Regulamentul (UE) 2016/679 (GDPR)
          și legislația națională privind protecția datelor.
        </p>
        <p>
          Aveți dreptul de acces, rectificare, ștergere, restricționare, opoziție și portabilitate a datelor,
          precum și dreptul de a depune plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal.
        </p>
      </Section>

      <Section title="5. Proprietate intelectuală">
        <p>
          Toate elementele acestui site (texte, imagini, logo, structură) sunt proprietatea
          Strong Dental S.R.L și sunt protejate de legislația privind drepturile de autor.
          Reproducerea, distribuirea sau utilizarea acestora fără acord scris prealabil este interzisă.
        </p>
      </Section>

      <Section title="6. Limitarea răspunderii">
        <p>
          Cabinetul depune toate eforturile pentru a menține informațiile de pe site actualizate și exacte,
          însă nu garantează absența erorilor sau întreruperilor. Utilizarea site-ului se face pe propria răspundere
          a vizitatorului.
        </p>
      </Section>

      <Section title="7. Modificări">
        <p>
          Ne rezervăm dreptul de a modifica oricând conținutul acestor termeni. Modificările intră în vigoare
          la momentul publicării pe site.
        </p>
      </Section>

      <Section title="8. Contact">
        <p>
          Pentru întrebări legate de acești termeni sau de prelucrarea datelor personale, ne puteți contacta la
          adresa Bd. 16 Decembrie 1989, nr. 43a, ap. 6, Timișoara, telefonic la{" "}
          <a href="tel:+40722348636" className="text-navy underline underline-offset-4">
            0722 348 636
          </a>
          , sau prin e-mail la{" "}
          <a href="mailto:strongdental@gmail.com" className="text-navy underline underline-offset-4">
            strongdental@gmail.com
          </a>
          .
        </p>
      </Section>
    </div>
  );
}