const SLIDES_SELECTOR = "section";
const UP = ["ArrowUp", 38];
const DOWN = ["ArrowDown", 40];
const LEFT = ["ArrowLeft", 37];
const RIGHT = ["ArrowRight", 39];
const BACKSPACE = ["Backspace", 8];
const PAGE_DOWN = ["PageDown", 34];
const PAGE_UP = ["PageUp", 33];
const SHIFT = ["Shift", 16];
const ENTER = ["Enter", 13];
const FORWARD = [].concat(RIGHT, DOWN, PAGE_DOWN, ENTER);
const BACKWARD = [].concat(LEFT, UP, BACKSPACE, PAGE_UP);
let SELECTION_TYPE = true;

const Simpre = (window.Simpre = {});

function init() {
  const progressNode = document.querySelector("#progress");
  const slides = document.querySelectorAll(SLIDES_SELECTOR);
  const totalSlides = slides.length;
  let current = -1;
  let initialSlide = parseInt(window.location.hash.substr(1)) || 0;

  showSlide(initialSlide, "up");
  setSelectionType();

  document.querySelector("body").addEventListener("keyup", (e) => {
    const key = e.key || e.keyCode;
    if (FORWARD.includes(key)) {
      // ******************* forward
      nextSlide();
    } else if (BACKWARD.includes(key)) {
      // *********** backward
      previousSlide();
    }
    if (SHIFT.includes(key)) {
      setSelectionType();
    }
  });
  function nextSlide() {    
    if (current + 1 < totalSlides) {
      showSlide(current + 1, "up");
    }
  }
  function previousSlide() {
    if (current - 1 >= 0) {
      showSlide(current - 1, "down");
    }
  }
  function checkForOnChange(sectionEl, direction) {
    if (sectionEl && sectionEl.dataset && sectionEl.dataset.onchange) {
      const onchange = window[slides[current].dataset.onchange];
      if (onchange) {
        return onchange(sectionEl, direction);
      } else {
        console.error(`Function ${sectionEl.dataset.onchange} is not defined`);
      }
    }
    return true;
  }
  async function checkForOnEnter(sectionEl) {
    if (sectionEl.dataset && sectionEl.dataset.onenter) {
      const onenter = window[sectionEl.dataset.onenter];
      if (onenter) {
        await onenter(sectionEl);
        return;
      } else {
        console.error(`Function ${sectionEl.dataset.onenter} is not defined`);
      }
    }
  }
  async function showSlide(newIdx, direction) {
    if (newIdx === 0) {
      document.body.classList.add("first-slide");
    } else {
      document.body.classList.remove("first-slide");
    }
    if (current >= 0) {
      // Subsections
      if (slides[current].subCodeSections) {
        if (slides[current].subCodeSections[direction]()) {
          return;
        }
      }
      // Checking for onchange
      if (!(await checkForOnChange(slides[current], direction))) {
        return;
      }
      await new Promise((done) => {
        slides[current].style.opacity = 0;
        setTimeout(() => {
          slides[current].style.visibility = "hidden";
          done();
        }, 200);
      })
    }
    if (slides[current]) {
      slides[current].classList.remove("current");
    }
    current = newIdx;
    slides[current].style.visibility = "visible"
    slides[current].classList.add("current");;
    // Checking for onenter
    await checkForOnEnter(slides[current]);
    const postSlide = () => {
      updateProgress();
      setTimeout(() => {
        fit(slides[current]);
        location.href = "#" + current;
        setTimeout(() => {
          slides[current].style.opacity = 1;
        }, 1)
      }, 1);
    };
    // Checking for a code snippet. If we have one we are waiting,
    // till it disappears.
    let int;
    (function checkForScriptTag() {
      clearTimeout(int);
      if (slides[current].innerHTML.indexOf("<script") >= 0) {
        int = setTimeout(checkForScriptTag, 100);
      } else {
        postSlide();
      }
    })();
  }
  function updateProgress() {
    const percents = ((current + 1) / totalSlides) * 100;
    progressNode.style.width = percents + "%";
  }
  function setSelectionType() {
    const body = document.querySelector("body");
    body.classList.remove("selection-type-1");
    body.classList.remove("selection-type-2");
    body.classList.add(SELECTION_TYPE ? "selection-type-1" : "selection-type-2");
    SELECTION_TYPE = !SELECTION_TYPE;
  }
  Simpre.nextSlide = nextSlide;
  Simpre.previousSlide = previousSlide;
}

window.fit = function fit(node, containerBased = false, listen = true) {
  if (node.scaled) return;
  const rect = node.getBoundingClientRect();
  let w = rect.width;
  let h = rect.height;
  const resize = () => {
    let vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    let vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
    if (containerBased) {
      const rect = node.parentElement.getBoundingClientRect();
      node.parentElement.style.border = 'solid 1px #f00'
      vw = rect.width;
      vh = rect.height;
    }
    const ratio = w / h;
    // setting the right scale
    let newW = vw;
    let newH = newW / ratio;
    if (newH > vh) {
      newH = vh;
      newW = ratio * newH;
    }
    const scale = newW / w;
    node.style.display = "block";
    node.style.transformOrigin = "top left";
    node.style.transform = `scale(${scale}, ${scale})`;
    // setting the position
    const wAfterScale = node.getBoundingClientRect().width;
    const hAfterScale = node.getBoundingClientRect().height;
    node.style.position = "absolute";
    node.style.top = Math.max(0, (vh - hAfterScale) / 2) + "px";
    node.style.left = Math.max(0, (vw - wAfterScale) / 2) + "px";
    node.scaled = true;
  };
  resize();
  if (listen) {
    window.addEventListener("resize", resize);
  }
};

window.addEventListener("load", init);
