// Google Analytics for the live site only. Counts page visits and a few button clicks.
// Stays off in Europe and for browsers that send a Global Privacy Control signal. Ad features are off for everyone.
// Clicks send a name such as "email_show", never the email address.
(() => {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const europe = /^(Europe|Arctic)\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)$|^Asia\/(Nicosia|Famagusta)$/.test(zone);
  if (location.hostname !== 'anthowest.github.io' || europe || navigator.globalPrivacyControl) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  gtag('js', new Date());

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-T2BKC3N8';
  document.head.append(tag);

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-track]');
    if (el) gtag('event', el.dataset.track);
  });
})();
