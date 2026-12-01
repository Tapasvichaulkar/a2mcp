import type { ComponentType, SVGProps } from "react";
import { Mail, Link, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

type Tone = "indigo" | "green";

type ContactItem = {
  // Name of the label in the "ContactInfo" section of the JSON files
  labelKey: "emailUs" | "linkedin" | "headquarters" | "phone";
  value: string;
  href?: string;
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;
  iconTone: Tone;
  valueClass: string;
  external?: boolean;
};

const CONTACTS: ContactItem[] = [
  {
    labelKey: "emailUs",
    value: "tapasvichaulkar@gmail.com",
    href: "mailto:tapasvichaulkar@gmail.com",
    icon: Mail,
    iconTone: "indigo",
    valueClass: "text-indigo-500",
  },
  {
    labelKey: "linkedin",
    value: "linkedin.com/in/tapasvichaulkar/",
    href: "https://linkedin.com/in/tapasvichaulkar/",
    icon: Link,
    iconTone: "indigo",
    valueClass: "text-indigo-500 underline underline-offset-2",
    external: true,
  },
  {
    labelKey: "headquarters",
    value: "Paris, France",
    icon: MapPin,
    iconTone: "green",
    valueClass: "text-emerald-500",
  },
  {
    labelKey: "phone",
    value: "+775 683 1674",
    href: "tel:+7756831674",
    icon: Phone,
    iconTone: "indigo",
    valueClass: "text-slate-900",
  },
];

const ICON_TONES: Record<Tone, string> = {
  indigo: "bg-indigo-50 text-indigo-500",
  green: "bg-emerald-50 text-emerald-500",
};

export default function ContactInfo() {
  const t = useTranslations("ContactInfo");

  return (
    <section aria-label={t("sectionLabel")} className="px-4 py-8 sm:px-6 lg:px-8">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {CONTACTS.map(({ labelKey, value, href, icon: Icon, iconTone, valueClass, external }) => {
          const valueEl = href ? (
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`break-words transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${valueClass}`}
            >
              {value}
            </a>
          ) : (
            <span className={valueClass}>{value}</span>
          );

          return (
            <li
              key={labelKey}
              className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-blue-50 p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)] sm:p-5"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${ICON_TONES[iconTone]}`}
                aria-hidden="true"
              >
                <Icon size={20} strokeWidth={1.75} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-base font-semibold text-slate-900">{t(labelKey)}</p>
                <p className="mt-1 text-base">{valueEl}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}