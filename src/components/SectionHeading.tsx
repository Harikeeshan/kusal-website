import { motion } from "framer-motion"
import { cn } from "../lib/utils"

interface SectionHeadingProps {
    title: string
    subtitle?: string
    className?: string
    align?: "left" | "center"
}

export function SectionHeading({
    title,
    subtitle,
    className,
    align = "center"
}: SectionHeadingProps) {
    return (
        <div className={cn("mb-12", align === "center" ? "text-center" : "text-left", className)}>
            {subtitle && (
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-blue-600 font-semibold uppercase tracking-wider text-sm mb-2 block"
                >
                    {subtitle}
                </motion.span>
            )}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold text-slate-900"
            >
                {title}
            </motion.h2>
            <div className={cn(
                "h-1 w-20 bg-blue-600 mt-4 rounded-full",
                align === "center" ? "mx-auto" : ""
            )} />
        </div>
    )
}
