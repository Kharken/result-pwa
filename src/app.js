if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { type: 'module' })
      .then(() => {
        console.log('Service worker registered!');
      })
      .catch(console.error);
  });
}
