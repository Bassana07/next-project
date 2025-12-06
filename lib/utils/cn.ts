// lib/utils/cn.ts
import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combine des classes conditionnelles et fusionne les classes Tailwind.
 *
 * @param inputs - Une liste de classes ou conditions
 * @returns La chaîne finale de classes CSS
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}
