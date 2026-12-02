import { SITE_INTERVIEW_LOCALES } from "@/lib/config/marketing-release";
import { NATIVE_SCRIPT_BY_LOCALE } from "@/lib/fonts";
import { LanguageAudioButton } from "@/components/marketing/LanguageAudioButton";
import { LanguageChip } from "@/components/marketing/LanguageChip";

const MESSAGES: Record<string, { text: string; status: string }> = {
  en: { text: "Find your words. Feel more prepared.", status: "Available now" },
  ur: { text: "اپنے ویزا انٹرویو کی تیاری کریں، اعتماد سے جواب دیں۔", status: "اب دستیاب ہے" },
  hi: { text: "अपने वीज़ा इंटरव्यू की तैयारी करें, भरोसे से जवाब दें।", status: "अब उपलब्ध है" },
  es: { text: "Prepárate para tu entrevista con tus propias palabras.", status: "Disponible ahora" },
};

export function LanguageWelcome() {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
        {SITE_INTERVIEW_LOCALES.map((locale) => {
          const script = NATIVE_SCRIPT_BY_LOCALE[locale.code];
          const message = MESSAGES[locale.code];
          return <div key={locale.code} className="lift-card flex min-w-0 flex-col items-start rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <LanguageChip locale={locale} size="sm" />
            {locale.status === "live" && <p className="mt-3 text-sm font-semibold text-primary">U.S. interview practice</p>}
            <p lang={locale.code} dir={script?.dir} className={`mt-5 text-lg leading-loose ${script?.className ?? ""}`}>{message.text}</p>
            {locale.code !== "en" && <p lang={locale.code} dir={script?.dir} className={`mt-3 text-sm text-muted-foreground ${script?.className ?? ""}`}>{message.status}</p>}
            <LanguageAudioButton language={locale.label} src={`/audio/language-samples/${locale.code}.mp3`} />
          </div>;
        })}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">These languages are for VisaPrepper practice. Check with your embassy or consulate about languages for your actual interview. The application interface remains English.</p>
    </>
  );
}
