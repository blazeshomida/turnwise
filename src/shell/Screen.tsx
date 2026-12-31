import type { ReactNode } from "react";

import { Header } from "@/components/navigation/Header";

interface ScreenProps {
  title: string;
  /** A BackLink: the screen is a pushed page with the compact header. */
  back?: ReactNode;
  /** Page actions top right, such as a glass capsule. */
  actions?: ReactNode;
  children: ReactNode;
}

/** Each screen draws its own header, so its back link can name a typed route. */
export function Screen({ title, back, actions, children }: ScreenProps) {
  return (
    <>
      <Header title={title} leading={back} trailing={actions} />
      <section className="turnwise-screen pt-1 pb-7">{children}</section>
    </>
  );
}
