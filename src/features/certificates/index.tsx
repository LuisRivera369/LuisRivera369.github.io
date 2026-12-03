"use client";

import { useLocale, useTranslations } from "next-intl";
import { SectionShell } from "@/components/layout/section-shell";
import { CategoryTabs } from "@/components/ui/category-tabs";
import { PaginationBar } from "@/components/ui/pagination-bar";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CertificateCard } from "@/components/ui/certificate-card";
import { usePaginatedFiltered } from "@/hooks/use-paginated-filtered";
import {
  certificateCategoryIds,
  type Certificate,
  type CertificateFilter,
} from "@/types/content";
import type { Locale } from "@/i18n/routing";

const ITEMS_PER_PAGE = 4;

export default function CertificatesSection({
  certificates,
}: {
  certificates: readonly Certificate[];
}) {
  const t = useTranslations("certificates");
  const locale = useLocale() as Locale;

  const {
    activeFilter,
    setActiveFilter,
    paginatedItems,
    currentPage,
    setCurrentPage,
    totalPages,
    isEmpty,
    gridRef,
  } = usePaginatedFiltered(certificates, ITEMS_PER_PAGE, "category", true);

  const categories: { id: CertificateFilter; label: string }[] = [
    { id: "all", label: t("all") },
    ...certificateCategoryIds.map((id) => ({ id, label: t(id) })),
  ];

  return (
    <SectionShell id="certificates" title={t("title")}>
      <div className="mb-8">
        <CategoryTabs<CertificateFilter>
          categories={categories}
          active={activeFilter as CertificateFilter}
          onChange={(id) => setActiveFilter(id)}
        />
      </div>

      {isEmpty ? (
        <p className="py-16 text-center text-base-content/60">{t("empty")}</p>
      ) : (
        <div ref={gridRef}>
          <ScrollReveal>
            <div
              key={`page-${activeFilter}-${currentPage}`}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {paginatedItems.map((certificate, index) => (
                <CertificateCard
                  key={certificate.id}
                  certificate={certificate}
                  locale={locale}
                  className="card-enter"
                  style={{ animationDelay: `${index * 80}ms` }}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      )}

      {!isEmpty && (
        <div className="mt-8 flex justify-center">
          <PaginationBar
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </SectionShell>
  );
}
