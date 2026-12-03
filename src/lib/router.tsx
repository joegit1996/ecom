import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';

type RouterCtx = {
  path: string;
  params: Record<string, string>;
  navigate: (to: string) => void;
  back: () => void;
};

const Ctx = createContext<RouterCtx | null>(null);

const parseHash = () => {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  const params: Record<string, string> = {};
  new URLSearchParams(queryPart).forEach((v, k) => (params[k] = v));
  return { path: pathPart, params };
};

export function RouterProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(parseHash());

  useEffect(() => {
    const onHash = () => {
      setState(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((to: string) => {
    if (!to.startsWith('#')) to = '#' + to;
    if (window.location.hash === to) return;
    window.location.hash = to;
  }, []);

  const back = useCallback(() => window.history.back(), []);

  return <Ctx.Provider value={{ ...state, navigate, back }}>{children}</Ctx.Provider>;
}

export const useRouter = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useRouter must be within RouterProvider');
  return ctx;
};

export function Link({
  to,
  children,
  className,
  onClick,
  style,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}) {
  const { navigate } = useRouter();
  return (
    <a
      href={'#' + to}
      className={className}
      style={style}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
