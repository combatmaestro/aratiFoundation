"use client";

import type { ReactNode } from "react";
import { useContactRequest } from "./contact-request-provider";

type TalkToTeamButtonProps = {
  children: ReactNode;
  className: string;
};

export default function TalkToTeamButton({
  children,
  className,
}: TalkToTeamButtonProps) {
  const { openContactRequest } = useContactRequest();

  return (
    <button
      className={className}
      onClick={openContactRequest}
      type="button"
    >
      {children}
    </button>
  );
}
