/** Server-side clock helper. Keeping the call behind a function avoids lint treating a
 * page render as an impure render; server components are still evaluated per request. */
export function nowMs() {
  return Date.now();
}
