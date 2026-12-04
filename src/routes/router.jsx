// Minimal client-side router on the History API.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const RouterContext = createContext(null);
const read = () => ({ path: window.location.pathname, state: window.history.state });

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(read);
  useEffect(() => {
    const onPop = () => setLocation(read());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const navigate = useCallback((to, { replace = false, state = null } = {}) => {
    window.history[replace ? 'replaceState' : 'pushState'](state, '', to);
    setLocation(read());
  }, []);
  const value = useMemo(() => ({ ...location, navigate }), [location, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, state, children, ...props }) {
  const { navigate } = useRouter();
  const onClick = (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    navigate(to, { state });
  };
  return <a href={to} onClick={onClick} {...props}>{children}</a>;
}

export function Redirect({ to, state }) {
  const { navigate } = useRouter();
  useEffect(() => { navigate(to, { replace: true, state }); }, [to]);
  return null;
}
