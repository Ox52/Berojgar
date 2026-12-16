import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-border placeholder:text-muted-foreground selection:bg-primary/25 selection:text-foreground flex field-sizing-content min-h-24 w-full rounded-[8px] border bg-[#2A2E35] px-3 py-2 text-sm text-foreground shadow-none transition-[color,box-shadow,border-color] outline-none hover:border-[#4A4F59] focus-visible:border-primary focus-visible:ring-primary/30 focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
