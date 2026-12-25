// Conversions: a contact message sent and an installer of VeodarDental downloaded.
// The Hobby plan of Vercel has no custom events, so each one is counted as a view of a
// page that does not exist (/evento/…) and shows up in the list of pages of Web Analytics.
// CookieBox starts this only with consent, and its beforeSend drops anything sent after
// the visitor withdraws it. A path says what happened and on which page, never who.

/** The page as one path segment: /en/free-dental-software/ is "en-free-dental-software". */
const pageName = (pathname: string) => pathname.split('/').filter(Boolean).join('-') || 'inicio';

export const sentPath = (pathname: string) => `/evento/contacto-enviado/${pageName(pathname)}/`;
export const downloadPath = (file: string, pathname: string) => `/evento/descarga/${file}/${pageName(pathname)}/`;

/** Calls `count` with the path of every conversion from now on. */
export const watchConversions = (count: (path: string) => void) => {
  // ContactForm.astro announces it once the server has accepted the message.
  document.addEventListener('veo:sent', () => count(sentPath(location.pathname)));
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLElement>('[data-download]');
    if (link) count(downloadPath(link.dataset.download!, location.pathname));
  });
};
