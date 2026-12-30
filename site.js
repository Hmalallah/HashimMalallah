// Keep review copies and local development out of the live analytics.
if (location.hostname === 'hmalallah.github.io' && location.pathname.startsWith('/HashimMalallah/')) {
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', 'G-MNVCSRX9VE', { anonymize_ip: true });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-MNVCSRX9VE';
  document.head.append(script);
}
