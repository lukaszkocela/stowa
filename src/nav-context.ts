import { createContext, useContext } from 'react';
import type { Page } from './types';

/** Lightweight navigation without a router dependency. */
export const NavContext = createContext<(page: Page) => void>(() => {});

export const useNavigate = (): ((page: Page) => void) => useContext(NavContext);
