(function () {
  const INITIAL_CURRENT = 0;
  let currentIndex = INITIAL_CURRENT;
  let current;
  let writingInt = null,
    writingSpeed = 80,
    isRan = false,
    SLIDES,
    $root,
    $cli,
    $result;

  function next() {
    if (currentIndex < SLIDES.length - 1) {
      currentIndex++;
      current = SLIDES[currentIndex];
    } else {
      return true;
    }
    showSlide();
  }
  function previous() {
    if (currentIndex > 0) {
      currentIndex--;
      current = SLIDES[currentIndex];
    } else {
      return true;
    }
    showSlide();
  }
  function showSlide() {
    // console.log(`showSlide`, current);
    const { keepCurrent, skipRun, autoRun } = current;
    isRan = false;
    clearTimeout(writingInt);
    if (!keepCurrent) {
      $root.innerHTML = "";
    }
    setTimeout(() => {
      write(() => {
        if (skipRun) {
          isRan = true;
        } else {
          if (autoRun) {
            run();
          }
        }
      });
    }, 0);
  }
  function toRuns(str) {
    const runs = [];
    const re = /(%([^%]+)%|@([^@]+)@|\n|\t|#([^#]+)#)/g;
    let last = 0,
      m;

    while ((m = re.exec(str))) {
      if (m.index > last) runs.push({ text: str.slice(last, m.index) });
      if (m[2]) {
        runs.push({ text: m[2], className: "variable" });
      } else if (m[3]) {
        runs.push({ text: m[3], className: "keyword" });
      } else if (m[0] === "\n") {
        runs.push({ text: "", className: "br" });
      } else if (m[0] === "\t") {
        runs.push({ text: "", className: "tab" });
      }
      last = re.lastIndex;
    }
    if (last < str.length) runs.push({ text: str.slice(last) });
    return runs;
  }
  function buildNodes(container, runs) {
    const nodes = [];
    for (const r of runs) {
      let node;
      if (r.className === "br") {
        node = document.createElement("br");
      } else if (r.className) {
        node = Object.assign(document.createElement("span"), { className: r.className });
      } else {
        node = document.createTextNode("");
      }
      if (r.className) node.textContent = "";
      container.appendChild(node);
      nodes.push({ node, full: r.text, shown: 0 });
    }
    return nodes;
  }
  function typeRuns(container, text, speed = 30, done = () => {}) {
    const { writingSpeedRandomness } = current;
    const initialSpeed = speed
    const runs = toRuns(text);
    const nodes = buildNodes(container, runs);
    let i = 0, timer;

    (function go() {
      // find next node with remaining chars
      while (i < nodes.length && nodes[i].shown >= nodes[i].full.length) i++;
      if (i >= nodes.length) {
        return done();
      }

      const n = nodes[i];
      n.shown++;
      n.node.textContent = n.full.slice(0, n.shown);
      if (writingSpeedRandomness) {
        const from = initialSpeed;
        const to = initialSpeed + writingSpeedRandomness;
        speed = Math.floor(Math.random() * (to - from + 1)) + from;
      }
      timer = setTimeout(go, speed);
    })();

    // return a small control API if you want to stop later
    return { stop: () => timer && clearTimeout(timer) };
  }
  function write(done = () => {}) {
    const { text, style, styleResult, skipRun, noCursor, writingSpeed: wSpeed } = current;

    $cli = document.createElement("div");
    $cli.classList.add("cli");
    $cli.setAttribute("style", style || '');
    $cli.classList[noCursor ? 'add' : 'remove']("ran");
    $root.appendChild($cli);
    
    $result = document.createElement("div");
    $result.classList.add("result");
    $result.setAttribute("style", styleResult || style || "");
    if (!skipRun) {
      $root.appendChild($result);
    }

    if (wSpeed < 0) {
      $cli.textContent = text;
      done();
    } else {
      typeRuns($cli, text, wSpeed || writingSpeed, done);
    }
  }
  function run() {
    let { text: code, result: predefinedResult, dontFormatString, typeResult, type } = current;

    if (type === 'strudel') {
      const phases = [
        `
        setcpm(22)
        s("bd sd").fast(2).bank("RolandTR909")
        `,
        `
        setcpm(22)
        s("bd sd [~ bd] sd").fast(2).bank("RolandTR909")
        `,
        `
        setcpm(22)
        stack(
          s("bd sd [~ bd] sd").fast(2).bank("RolandTR909"),
          note("<[c5] [b4] [b4]>").fast(4).delay(.5).s("piano")
        )
        `,
        `
        setcpm(22)
        note("<[c5] [b4] [b4]>").fast(8).dec(.5).s("piano")
        `,
        `
        setcpm(22)
        note("<[c5, e5, a5]!8 [b4, e5, a5]!3 [b4, e5, g5]!5>").fast(8).dec(.5).s("piano")
        `,
        `
        setcpm(22)
        stack(
          note("<[c5, e5, a5]!8 [b4, e5, a5]!3 [b4, e5, g5]!5>").fast(8).dec(.5).s("piano"),
          note("<[c5 - b4 c5 -@13 b4 c5 - b4 c5 - e5 b4 -@16 b4 c5 - b4 c5 - e5]>/2").dec(.3).delay(.2).delaytime(.2).s("vibraphone")
        )
        `,
        `
        setcpm(22)
        stack(
          note("<[c5, e5, a5]!8 [b4, e5, a5]!3 [b4, e5, g5]!5>").fast(8).dec(.5).s("piano"),
          s("bd [sd bd@2] bd sd, hh oh hh!6").dec(.3).bank("RolandTR909"),
          note("<[c5 - b4 c5 -@13 b4 c5 - b4 c5 - e5 b4 -@16 b4 c5 - b4 c5 - e5]>/2").dec(.3).delay(.1).delaytime(.2).s("vibraphone")
        )
        `
      ];
      try {
        if (!phases[current.phase]) {
          $s.stop();
        } else {
          $s.evaluate(phases[current.phase], false).then(() => {
            $s.start();
          });
        }
      } catch(err) {
        console.error(err);
      }
      isRan = true;
      return;
    }

    try {
      let result = typeof predefinedResult !== 'undefined' ? predefinedResult : (new Function(`return ${code}`))();
      if (typeof result === 'string') {
        if (result !== "undefined" && !dontFormatString) {
          result = result === '' ? '""' : result
          result = `"${result}"`;
        }
      }
      if (typeResult) {
        typeRuns($result, result, 15);
      } else {
        $result.textContent = result;
      }
      gsap.fromTo($result, { x: "-10px" }, { x: "+0", duration: 0.5, opacity: 1 });
      $cli.classList.add("ran");
    } catch(err) {
      console.error(err);
    }
    isRan = true;
  }

  window.typeOnEnter = function (container) {
    $root = container.querySelector(".typein-wrapper");
    SLIDES = window[container.dataset.slides];
    currentIndex = SLIDES.currentSlide || INITIAL_CURRENT;
    current = SLIDES[currentIndex];
    showSlide();
  };
  window.typeOnChange = function (container, direction) {
    if (direction === 'up') {
      if (!isRan) {
        run();
        return false;
      }
      $cli.classList.add("ran");
      return next();
    } else {
      return previous();
    }
  };
})();