/* eslint-disable react-refresh/only-export-components */
'use client';

import NextLink from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  children?: ReactNode;
};

export function Link({ to, children, ...props }: LinkProps) {
  return <NextLink href={to} {...props}>{children}</NextLink>;
}

export function useNavigate() {
  const router = useRouter();
  return (to: string | number, _options?: { state?: unknown; replace?: boolean }) => {
    if (typeof to === 'number' && to === -1) router.back();
    else if (typeof to === 'string') {
      if (_options?.state && typeof window !== 'undefined') {
        sessionStorage.setItem('questafrika-navigation-state', JSON.stringify(_options.state));
      }
      if (_options?.replace) router.replace(to);
      else router.push(to);
    }
  };
}

export function useLocation() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  let state: unknown = null;
  if (typeof window !== 'undefined') {
    const stored = sessionStorage.getItem('questafrika-navigation-state');
    state = stored ? JSON.parse(stored) : null;
  }
  return { pathname, search: searchParams.toString() ? `?${searchParams}` : '', state };
}
