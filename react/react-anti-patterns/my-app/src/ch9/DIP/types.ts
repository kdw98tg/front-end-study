import { ReactNode, SyntheticEvent } from "react";

export type ButtonProps = {
  name?: string;
  //SyntheticEvent: 리엑트가 제공하는 공통 이벤트 타입임
  onClick?: (e: SyntheticEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  children?: ReactNode;
};

export interface Toggleable {
  isOpen: boolean;
  toggle: () => void;
}

export type PanelProps = {
  heading: ReactNode;
  content: ReactNode;
} & Partial<Toggleable>;
