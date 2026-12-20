export function validateHelloAssoUrl(value?: string, widget = false): string | undefined {
  if (!value) return;
  try {
    const url = new URL(value);
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'www.helloasso.com' ||
      url.port ||
      url.username ||
      url.password ||
      url.hash
    )
      return;
    if (
      !/^\/associations\/[a-z0-9-]+\/(evenements|adhesions|collectes|formulaires|boutiques)\/[a-z0-9-]+(?:\/widget)?\/?$/.test(
        url.pathname,
      )
    )
      return;
    if (widget && !/\/widget\/?$/.test(url.pathname)) return;
    if (!widget && /\/widget\/?$/.test(url.pathname)) return;
    return url.toString();
  } catch {
    return;
  }
}
