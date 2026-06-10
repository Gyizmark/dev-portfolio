/**
 * Simple className utility — joins truthy class strings.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
