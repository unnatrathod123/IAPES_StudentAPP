import { createContext, useContext, useState } from 'react';

type AppStateContextType = {
  isOffline: boolean;
  setIsOffline: (val: boolean) => void;
};

export const AppStateContext = createContext<AppStateContextType>({
  isOffline: false,
  setIsOffline: () => {},
});

export const useAppState = () => useContext(AppStateContext);
