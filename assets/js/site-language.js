(() => {
  const japaneseUrl = document.currentScript.dataset.japaneseUrl;
  const preferenceKey = 'wagen-language-preference';
  const regionalLanguageKey = 'wagen-regional-language';

  function readLanguage(storage, key) {
    try {
      return window[storage].getItem(key);
    } catch {
      return null;
    }
  }

  function saveLanguage(storage, key, language) {
    try {
      window[storage].setItem(key, language);
      return true;
    } catch {
      return false;
    }
  }

  function preferredLanguage() {
    return readLanguage('localStorage', preferenceKey)
      || readLanguage('sessionStorage', preferenceKey);
  }

  document.querySelector('.lang-link[hreflang]')?.addEventListener('click', event => {
    const link = event.currentTarget;
    const language = link.hreflang;
    if (!saveLanguage('localStorage', preferenceKey, language)
        && !saveLanguage('sessionStorage', preferenceKey, language)) {
      const destination = new URL(link.href);
      destination.searchParams.set('lang', language);
      link.href = destination.href;
    }
  });

  if (!japaneseUrl || new URLSearchParams(window.location.search).get('lang') === 'en') return;

  function openJapanesePage() {
    const destination = new URL(japaneseUrl, window.location.href);
    destination.search = window.location.search;
    destination.hash = window.location.hash;
    window.location.replace(destination.href);
  }

  const language = preferredLanguage() || readLanguage('sessionStorage', regionalLanguageKey);
  if (language) {
    if (language === 'ja') openJapanesePage();
    return;
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 1800);
  fetch('https://api.country.is/', {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: controller.signal,
  })
    .then(response => response.ok ? response.json() : null)
    .then(result => {
      if (!/^[A-Z]{2}$/.test(result?.country)) return;
      const regionalLanguage = result.country === 'JP' ? 'ja' : 'en';
      saveLanguage('sessionStorage', regionalLanguageKey, regionalLanguage);
      if ((preferredLanguage() || regionalLanguage) === 'ja') openJapanesePage();
    })
    .catch(() => { /* Keep the English page if the country lookup fails. */ })
    .finally(() => window.clearTimeout(timeout));
})();
