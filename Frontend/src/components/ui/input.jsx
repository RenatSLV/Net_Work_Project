import * as React from "react";

import { cn } from "./utils";

function Input({ className, width = '375px', type, ...props }) {

  return (
    <input
      type={type}
      data-slot="input"
      style={{ width }}
      className={cn(
        `h-[42px] rounded-[15px] pl-[35px] focus:outline-none`,
        className,
      )}
      {...props}
    />
  );
}

export { Input };