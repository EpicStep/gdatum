'use client';

import { ChevronLeft, ChevronRight } from '@vega-ui/icons';
import {
  Pagination,
  PaginationListItem,
  PaginationTriggerIconButton,
  PaginationItem,
  PaginationEllipsis,
} from '@vega-ui/react';

import { useT } from '@/providers/I18nProvider';

import styles from './ServersPagination.module.css';

interface ServersPaginationProps {
  page: number;
  totalPages: number;
  onChange: (next: number) => void;
}

export function ServersPagination({ page, totalPages, onChange }: ServersPaginationProps) {
  const t = useT();
  if (totalPages <= 1) return null;
  const pages = buildPageList(page, totalPages);

  return (
    <div className={styles.wrapper}>
      <Pagination size="sm" aria-label={t.servers.paginationAria}>
        <PaginationListItem>
          <PaginationTriggerIconButton
            aria-label={t.servers.paginationPrev}
            disabled={page <= 1}
            onClick={() => onChange(page - 1)}
          >
            <ChevronLeft size={16} />
          </PaginationTriggerIconButton>
        </PaginationListItem>

        {pages.map((p, i) =>
          p === 'gap' ? (
            <PaginationListItem key={`gap-${i}`}>
              <PaginationEllipsis />
            </PaginationListItem>
          ) : (
            <PaginationListItem key={p}>
              <PaginationItem current={p === page} onClick={() => onChange(p)}>
                {p}
              </PaginationItem>
            </PaginationListItem>
          ),
        )}

        <PaginationListItem>
          <PaginationTriggerIconButton
            aria-label={t.servers.paginationNext}
            disabled={page >= totalPages}
            onClick={() => onChange(page + 1)}
          >
            <ChevronRight size={16} />
          </PaginationTriggerIconButton>
        </PaginationListItem>
      </Pagination>
    </div>
  );
}

type PageEntry = number | 'gap';

function buildPageList(page: number, totalPages: number): PageEntry[] {
  const pages: PageEntry[] = [];
  const range = 1;
  pages.push(1);
  if (page - range > 2) pages.push('gap');
  for (let p = Math.max(2, page - range); p <= Math.min(totalPages - 1, page + range); p++) {
    pages.push(p);
  }
  if (page + range < totalPages - 1) pages.push('gap');
  if (totalPages > 1) pages.push(totalPages);
  return pages;
}
