import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility to merge tailwind classes with clsx and tailwind-merge
 * This prevents class conflicts and allows for conditional styling
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
