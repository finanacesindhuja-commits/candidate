import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';

const RouterContext = createContext(null);
export const useRouter = () => useContext(RouterContext);

export function Router({ children }) {
  const [path, setPath] = useState(window.location.pathname);
  const navigate = useCallback((to) => {
    window.history.pushState({}, '', to);
    setPath(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function Link({ to, children, className, style, onClick }) {
  const { navigate } = useRouter();
  const handle = (e) => { e.preventDefault(); if (onClick) onClick(); navigate(to); };
  return <a href={to} onClick={handle} className={className} style={style}>{children}</a>;
}
