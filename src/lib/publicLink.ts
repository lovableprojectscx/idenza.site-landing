// Remove outgoing destinations from preview markup, including before hydration.
export function publicLink(value: string) {
  return __RELEASE_BUILD__ || /^(?:#|\/(?![\\/]))/.test(value) ? value : undefined;
}
