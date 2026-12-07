import { ReactNode, useState } from "react";
import { Toggleable } from "./types";

export type PanelProps = {
  heading: string;
  content: ReactNode;
} & Partial<Toggleable>;

const ExpandablePanel = ({ isOpen, toggle, heading, content }: PanelProps) => {
  return (
    <article>
      <header onClick={toggle}>{heading}</header>
      {isOpen && <section>{content}</section>}
    </article>
  );
};
