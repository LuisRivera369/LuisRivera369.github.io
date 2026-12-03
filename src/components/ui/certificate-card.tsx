import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { assetPath } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import type { Certificate } from "@/types/content";

interface CertificateCardProps {
  certificate: Certificate;
  locale: Locale;
  className?: string;
  style?: React.CSSProperties;
}

function formatDate(dateStr: string, locale: Locale): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString(locale === "es" ? "es-PE" : "en-US", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

export function CertificateCard({
  certificate,
  locale,
  className,
  style,
}: CertificateCardProps) {
  const t = useTranslations("certificates");
  const title = certificate.title[locale];

  return (
    <article
      className={cn(
        "card bg-base-300/20 border border-base-content/10 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
        className,
      )}
      style={style}
    >
      <div className="card-body">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            {certificate.badge && (
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl p-1.5">
                <Image
                  src={assetPath(certificate.badge)}
                  alt={certificate.institution}
                  fill
                  sizes="40px"
                  className="object-contain p-0.5"
                />
              </div>
            )}
            <div>
              <h3 className="card-title text-base text-base-content">{title}</h3>
              <p className="text-sm text-base-content/70">{certificate.institution}</p>
            </div>
          </div>
        </div>

        <p className="mt-1 text-xs text-base-content/60">
          {formatDate(certificate.date, locale)}
        </p>

        <div className="card-actions mt-3 items-center justify-between">
          <Badge variant="neutral" className="text-xs">
            {t(certificate.category)}
          </Badge>

          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-xs gap-1 text-primary"
              aria-label={t("credentialAria", { title })}
            >
              <ExternalLink size={14} />
              <span>{t("credential")}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
