import {
  Stethoscope,
  Syringe,
  Sparkles,
  ShieldPlus,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
  long?: string;
};

export const services: Service[] = [
  {
    icon: Stethoscope,
    title: "Consultații de Specialitate",
    desc: "Evaluare stomatologică completă, într-un cadru curat, modern și fără stres.",
    long: "Consultația de specialitate cuprinde un control amănunțit al dinților și al gingiilor, discutarea oricăror disconforturi și stabilirea unui plan de tratament clar, explicat pas cu pas.",
  },
  {
    icon: Syringe,
    title: "Extracții Dentare",
    desc: "Extracții realizate cu blândețe, cu tehnici moderne pentru un disconfort minim.",
    long: "Extracțiile dentare sunt realizate cu anestezie locală și tehnici atente, pentru un proces cât mai lin și un disconfort redus. Veți primi și indicații clare pentru perioada de vindecare.",
  },
  {
    icon: Sparkles,
    title: "Estetică Dentară",
    desc: "Soluții pentru un zâmbet luminos și armonios, adaptate fiecărui pacient.",
    long: "De la albire profesională la corectarea esteticii dentare, tratamentele sunt gândite să vă redea încrederea într-un zâmbet natural și sănătos.",
  },
  {
    icon: ShieldPlus,
    title: "Tratamente și Intervenții Stomatologice",
    desc: "Tratamente complete, de la carii la intervenții mai complexe, cu aparatură modernă.",
    long: "Tratamentele stomatologice acoperă o gamă largă de intervenții — de la tratarea cariilor, până la proceduri mai complexe — realizate cu echipamente moderne, într-un cabinet steril.",
  },
];
