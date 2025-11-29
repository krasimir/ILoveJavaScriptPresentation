window.onFishing = function(current) {
  const start = current.querySelector(".start-fishing");
  const stop = current.querySelector(".stop-fishing");
  let interval;
  function fishingStart(e) {
    const FRAMES = [
      "><((('>___________",
      "_><((('>__________",
      "__><((('>_________",
      "___><((('>________",
      "_____><((('>______",
      "______><((('>_____",
      "_______><((('>____",
      "________><((('>___",
      "_________><((('>__",
      "__________><((('>_",
      "___________><((('>",
      "__________<((('><_",
      "_________<((('><__",
      "________<((('><___",
      "_______<((('><____",
      "______<((('><_____",
      "_____<((('><______",
      "____<((('><_______",
      "___<((('><________",
      "_<((('><__________",
      "<((('><___________"
    ];

    let i = 0;
    interval = setInterval(() => {
      const frame = FRAMES[i % FRAMES.length];
      if (e.target.dataset.where === 'title') {
        document.title = frame;
      } else {
        location.hash = frame;
      }
      i++;
    }, 75);
    start.classList.add("hidden");
    stop.classList.remove("hidden");
  }
  function stopFishing(e) {
    clearInterval(interval);
    if (e.target.dataset.where === "title") {
      document.title = "I ❤️ JavaScript";
    } else {
      window.location.hash = "12";
    }
    start.classList.remove("hidden");
    stop.classList.add("hidden");
  }
  
  start.addEventListener("click", fishingStart);
  stop.addEventListener("click", stopFishing);
};
