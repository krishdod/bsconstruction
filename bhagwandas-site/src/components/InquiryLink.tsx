"use client";

import type { ComponentProps } from "react";
import type { ProjectType } from "@/lib/contactSchema";
import { requestInquiry } from "./inquiry-events";

type Props = Omit<ComponentProps<"a">, "onClick" | "href"> & { service?: ProjectType };
export default function InquiryLink({ service, children, ...props }: Props) {
  return <a {...props} href="#contact" aria-haspopup="dialog" aria-controls="project-inquiry" onClick={(event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    requestInquiry(service);
  }}>{children}</a>;
}
