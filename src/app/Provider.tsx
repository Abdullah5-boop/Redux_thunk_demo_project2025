"use client";

import { Provider } from "react-redux";
import { ReactNode } from "react";
import store from "./Component/store";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return <Provider store={store}>{children} </Provider>;
}
