import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: keyof React.JSX.IntrinsicElements;
  ariaLabelledby?: string;
}

export function Section({ 
  children, 
  className, 
  id,
  as: Component = "section",
  ariaLabelledby,
  ...props 
}: SectionProps) {
  return (
    <Component
      id={id}
      className={cn("section", className)}
      aria-labelledby={ariaLabelledby}
      {...props}
    >
      {children}
    </Component>
  );
}
