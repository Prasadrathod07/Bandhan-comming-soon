import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-senior-base font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-senior-blue text-white hover:bg-senior-blue/90 shadow-lg hover:shadow-xl",
        destructive:
          "bg-senior-rose text-white hover:bg-senior-rose/90 shadow-lg hover:shadow-xl",
        outline:
          "border-2 border-senior-blue bg-transparent text-senior-blue hover:bg-senior-blue hover:text-white",
        secondary:
          "bg-senior-green text-white hover:bg-senior-green/90 shadow-lg hover:shadow-xl",
        ghost: "hover:bg-senior-blue/10 hover:text-senior-blue",
        link: "text-senior-blue underline-offset-4 hover:underline",
        senior: "bg-gradient-to-r from-senior-blue to-senior-purple text-white hover:from-senior-purple hover:to-senior-teal shadow-lg hover:shadow-xl",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-10 rounded-md px-4 text-senior-sm",
        lg: "h-14 rounded-lg px-8 text-senior-lg",
        xl: "h-16 rounded-xl px-10 text-senior-xl",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
