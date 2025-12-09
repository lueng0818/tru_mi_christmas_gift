import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  background?: "default" | "muted" | "white" | "image";
  backgroundImage?: string;
}

export function Section({
  children,
  className,
  containerClassName,
  background = "default",
  backgroundImage,
  ...props
}: SectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  const bgStyles = {
    default: "bg-background",
    muted: "bg-muted/30",
    white: "bg-white",
    image: "bg-cover bg-center bg-no-repeat bg-fixed relative",
  };

  return (
    <section
      ref={ref}
      className={cn(
        "py-20 md:py-32 overflow-hidden",
        bgStyles[background],
        className
      )}
      style={
        background === "image" && backgroundImage
          ? { backgroundImage: `url(${backgroundImage})` }
          : undefined
      }
      {...props}
    >
      {background === "image" && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
      )}
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={cn("container relative z-10", containerClassName)}
      >
        {children}
      </motion.div>
    </section>
  );
}
