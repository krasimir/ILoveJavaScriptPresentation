window.addEventListener('load', async () => {
  const strudelAPIScript = document.createElement('script');
  strudelAPIScript.src = '/slides/ilovejs/assets/js/strudel/strudel.api.js';
  strudelAPIScript.onload = async () => {
    const { initStrudel, samples } = window.$S;
    window.$s = await initStrudel();
    await samples("/slides/ilovejs/assets/js/strudel/piano.json");
    await samples("/slides/ilovejs/assets/js/strudel/vcsl.json");
    await samples("/slides/ilovejs/assets/js/strudel/tidal-drum-machines.json");
  };
  document.body.appendChild(strudelAPIScript);
  window.stop = () => {
    if (window.$s) {
      window.$s.stop();
    }
  }
  window.start = () => {
    if (window.$s) {
      window.$s.start();
    }
  };
});
