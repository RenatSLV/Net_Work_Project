import React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "./utils.js";

export function Label({ className, ...props }) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex mb-[5px] text-[#64748b] text-sm",
        className
      )}
      {...props}
    />
  );
}
