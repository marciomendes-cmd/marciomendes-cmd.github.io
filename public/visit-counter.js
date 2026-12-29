(() => {
  const API_URL = 'https://counterapi.com/api/marciomendes-cmd.github.io/view/portfolio';
  const STORAGE_KEY = 'marcio-portfolio-visits';
  let started = false;

  const render = (value) => {
    const formatted = Number(value).toLocaleString('pt-BR');
    document.querySelectorAll('[data-visit-counter]').forEach((element) => {
      element.textContent = `${formatted} VISITS`;
    });
  };

  const fallback = () => {
    try {
      const current = Number(window.localStorage.getItem(STORAGE_KEY) || 0);
      const next = current + 1;
      window.localStorage.setItem(STORAGE_KEY, String(next));
      render(next);
    } catch {
      render(0);
    }
  };

  const start = () => {
    if (started || !document.querySelector('[data-visit-counter]')) return;
    started = true;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);

    fetch(API_URL, { cache: 'no-store', signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`CounterAPI ${response.status}`);
        return response.json();
      })
      .then((data) => {
        const value = Number(data.value);
        if (Number.isFinite(value)) render(value);
        else fallback();
      })
      .catch(fallback)
      .finally(() => window.clearTimeout(timeout));
  };

  const observer = new MutationObserver(start);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  start();
  window.addEventListener('load', start, { once: true });
})();
