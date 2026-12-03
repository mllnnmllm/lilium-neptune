const screens = [...document.querySelectorAll(".screen")];
const show = (id) => {
  screens.forEach((screen) =>
    screen.classList.toggle("active", screen.id === id),
  );
  window.scrollTo({ top: 0, behavior: "auto" });
};

const titleEl = document.getElementById("chapter-title");
const quoteEl = document.getElementById("chapter-quote");
const proseEl = document.getElementById("chapter-prose");
const countEl = document.getElementById("chapter-count");
const progressEl = document.getElementById("progress");
const progressLabel = document.getElementById("progress-label");
const nextBtn = document.getElementById("next-btn");
const chapterDurations = [
  75_000, 85_000, 100_000, 255_000, 70_000, 95_000, 70_000, 105_000,
];
let current = 0;
let chapterTimer = 0;

function renderChapter(index) {
  current = Math.max(0, Math.min(index, chapters.length - 1));
  const chapter = chapters[current];

  countEl.textContent = `CHAPTER ${String(current + 1).padStart(2, "0")}`;
  titleEl.textContent = chapter.title;
  quoteEl.textContent = chapter.quote || "";
  proseEl.replaceChildren();

  chapter.paragraphs.forEach((text, i) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    paragraph.style.setProperty("--reveal-delay", `${i * 135}ms`);
    proseEl.appendChild(paragraph);
  });

  // Every chapter starts at the top, regardless of the previous scroll position.
  proseEl.scrollTop = 0;
  progressEl.style.width = `${((current + 1) / chapters.length) * 100}%`;
  progressLabel.textContent = `${String(current + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;

  nextBtn.innerHTML =
    current === chapters.length - 1
      ? "Finish the letter <span>↗</span>"
      : "Next page <span>→</span>";
  nextBtn.classList.remove("is-revealed", "pulse-flash");
  nextBtn.setAttribute("aria-hidden", "true");
  nextBtn.tabIndex = -1;
  nextBtn.disabled = true;

  window.clearTimeout(chapterTimer);
  chapterTimer = window.setTimeout(
    () => {
      nextBtn.disabled = false;
      nextBtn.classList.add("is-revealed", "pulse-flash");
      nextBtn.setAttribute("aria-hidden", "false");
      nextBtn.tabIndex = 0;
    },
    chapterDurations[current] ?? chapterDurations.at(-1),
  );

  const content = document.querySelector(".chapter-content");
  content.classList.remove("chapter-enter");
  void content.offsetWidth;
  content.classList.add("chapter-enter");
}

document.getElementById("begin-btn").addEventListener("click", () => {
  renderChapter(0);
  show("letter");
});
nextBtn.addEventListener("click", () => {
  if (nextBtn.disabled) return;
  if (current === chapters.length - 1) show("closing");
  else renderChapter(current + 1);
});
document.getElementById("restart-btn").addEventListener("click", () => {
  window.location.reload();
});

renderChapter(0);

// V5 — low-contrast atmospheric ornaments (decorative, non-interactive).
const ornamentSVG = {
  star: `<svg viewBox="0 0 100 100"><path d="M50 7 60 39 93 50 60 61 50 93 40 61 7 50 40 39Z"/><circle cx="50" cy="50" r="4"/></svg>`,
  satellite: `<svg viewBox="0 0 120 100"><g stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"><rect x="43" y="37" width="34" height="27" rx="5" transform="rotate(-18 60 50)"/><path d="m43 41-28-10-8 25 30 8M78 57l27 10 8-25-29-8M54 34l-6-15 10-5 7 16M66 66l7 15-10 5-7-16"/><circle cx="60" cy="50" r="5" fill="currentColor"/></g></svg>`,
  rocket: `<svg viewBox="0 0 100 110"><g stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M50 8C68 22 74 43 66 68L50 85 34 68C26 43 32 22 50 8Z" fill="rgba(238,232,221,.12)"/><circle cx="50" cy="43" r="9" fill="none"/><path d="M34 61 18 72 22 51M66 61 82 72 78 51M42 78 38 97 50 91 62 97 58 78" fill="rgba(220,210,194,.15)"/><path d="M44 85 40 100M56 85 60 100" stroke-linecap="round"/></g></svg>`,
  antenna: `<svg viewBox="0 0 100 100"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M50 46 37 81M50 46 63 81M34 82h32M50 46V86"/><path d="M28 24Q50 4 72 24M35 32Q50 19 65 32M42 39Q50 32 58 39"/><circle cx="50" cy="45" r="5" fill="currentColor"/></g></svg>`,
  lily: `<svg viewBox="0 0 100 100"><g fill="#f0ece4" fill-opacity=".78" stroke="currentColor" stroke-width="1.5"><path d="M50 53C36 36 34 13 49 5 61 18 62 39 50 53Z"/><path d="M50 53C55 31 73 13 85 22 82 40 67 52 50 53Z"/><path d="M50 53C72 43 94 48 95 63 78 74 61 66 50 53Z"/><path d="M50 53C28 43 6 48 5 63 21 74 39 66 50 53Z"/><path d="M50 53C45 31 28 12 15 21 17 39 33 51 50 53Z"/><path d="M50 53C38 59 31 80 43 94 56 84 59 64 50 53Z"/></g><circle cx="50" cy="52" r="4" fill="#c1ad91"/></svg>`,
};
function addOrnaments(target, layout) {
  if (!target) return;
  layout.forEach((item, i) => {
    const node = document.createElement("span");
    node.className = `ambient ${item.type} ambient-${i + 1}`;
    node.style.setProperty("--x", item.x);
    node.style.setProperty("--y", item.y);
    node.style.setProperty("--size", item.size);
    node.style.setProperty("--alpha", item.alpha);
    node.style.setProperty("--duration", item.duration || `${13 + i * 2}s`);
    node.style.setProperty("--delay", item.delay || `${-i * 1.7}s`);
    node.innerHTML = ornamentSVG[item.type];
    target.appendChild(node);
  });
}
addOrnaments(document.querySelector(".letter-ornaments"), [
  {
    type: "star",
    x: "9%",
    y: "13%",
    size: "22px",
    alpha: 0.24,
    duration: "11s",
  },
  {
    type: "lily",
    x: "5%",
    y: "43%",
    size: "62px",
    alpha: 0.12,
    duration: "18s",
  },
  {
    type: "satellite",
    x: "88%",
    y: "15%",
    size: "58px",
    alpha: 0.19,
    duration: "23s",
  },
  {
    type: "star",
    x: "92%",
    y: "38%",
    size: "17px",
    alpha: 0.3,
    duration: "8s",
  },
  {
    type: "rocket",
    x: "3%",
    y: "77%",
    size: "47px",
    alpha: 0.15,
    duration: "17s",
  },
  {
    type: "star",
    x: "73%",
    y: "88%",
    size: "13px",
    alpha: 0.22,
    duration: "9s",
  },
  {
    type: "lily",
    x: "83%",
    y: "55%",
    size: "44px",
    alpha: 0.11,
    duration: "19s",
  },
]);
addOrnaments(document.querySelector(".closing-ornaments"), [
  {
    type: "star",
    x: "12%",
    y: "14%",
    size: "24px",
    alpha: 0.32,
    duration: "9s",
  },
  {
    type: "satellite",
    x: "83%",
    y: "12%",
    size: "70px",
    alpha: 0.2,
    duration: "27s",
  },
  {
    type: "lily",
    x: "7%",
    y: "54%",
    size: "74px",
    alpha: 0.18,
    duration: "17s",
  },
  {
    type: "antenna",
    x: "88%",
    y: "65%",
    size: "68px",
    alpha: 0.23,
    duration: "21s",
  },
  {
    type: "rocket",
    x: "15%",
    y: "83%",
    size: "48px",
    alpha: 0.19,
    duration: "16s",
  },
  {
    type: "star",
    x: "76%",
    y: "84%",
    size: "16px",
    alpha: 0.3,
    duration: "7s",
  },
  {
    type: "star",
    x: "93%",
    y: "34%",
    size: "13px",
    alpha: 0.23,
    duration: "12s",
  },
  {
    type: "lily",
    x: "81%",
    y: "47%",
    size: "50px",
    alpha: 0.12,
    duration: "20s",
  },
]);

// V6 — randomized, continuous deep-space traffic across every screen.
(() => {
  const layer = document.getElementById("cosmos-layer");
  if (!layer) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) return;

  const svg = {
    rocket: `<svg viewBox="0 0 100 120" aria-hidden="true"><g stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M50 7C68 24 73 48 65 77L50 94 35 77C27 48 32 24 50 7Z" fill="rgba(194,207,255,.16)"/><circle cx="50" cy="45" r="10" fill="rgba(160,188,255,.2)"/><path d="M35 66 17 82 23 53M65 66 83 82 77 53M42 87 38 108 50 99 62 108 58 87" fill="rgba(160,188,255,.13)"/></g><path d="M44 91 40 116 50 105 60 116 56 91" fill="rgba(165,190,255,.6)"/></svg>`,
    station: `<svg viewBox="0 0 150 100" aria-hidden="true"><g stroke="currentColor" stroke-width="2" fill="rgba(158,180,255,.08)" stroke-linejoin="round"><rect x="59" y="34" width="32" height="30" rx="5"/><path d="M59 42H15V57H59M91 42H135V57H91" fill="rgba(119,151,255,.12)"/><path d="M21 42V57M30 42V57M39 42V57M48 42V57M102 42V57M111 42V57M120 42V57M129 42V57" /><path d="M69 34 64 17H86L81 34M69 64 64 83H86L81 64"/><circle cx="75" cy="49" r="7"/></g></svg>`,
  };

  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const vw = () => Math.max(document.documentElement.clientWidth, 320);
  const vh = () => Math.max(document.documentElement.clientHeight, 320);
  let active = 0;
  const maxActive = 12;

  function spawn(type) {
    if (active >= maxActive || reduceMotion.matches) return;
    const node = document.createElement("span");
    node.className = `cosmos-object ${type}`;
    const width = vw(),
      height = vh();
    // Start inside the viewport so every newly spawned object is actually visible.
    // Each object receives its own direction and travel distance for an asymmetric sky.
    const x = rand(width * 0.06, width * 0.94);
    const y = rand(height * 0.08, height * 0.92);
    // Trail-bearing objects travel toward the bright end of their trail.
    // Keep the path vector and visual rotation mathematically aligned.
    const angle = rand(-32, 32);
    const travelX = rand(width * 0.24, width * 0.58);
    const travelY = Math.tan((angle * Math.PI) / 180) * travelX;
    const stationX =
      (Math.random() < 0.5 ? -1 : 1) * rand(width * 0.12, width * 0.28);
    const stationY = rand(-height * 0.12, height * 0.12);
    const rocketHeading = (Math.atan2(travelY, travelX) * 180) / Math.PI + 90;
    const duration =
      type === "tiny-star"
        ? rand(4.5, 8)
        : type === "station"
          ? rand(27, 43)
          : type === "rocket"
            ? rand(14, 24)
            : rand(2.5, 5.2);

    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    node.style.setProperty("--duration", `${duration}s`);
    node.style.setProperty(
      "--travel-x",
      `${type === "station" ? stationX : travelX}px`,
    );
    node.style.setProperty(
      "--travel-y",
      `${type === "station" ? stationY : travelY}px`,
    );
    node.style.setProperty("--angle", `${angle}deg`);
    node.style.setProperty(
      "--tilt",
      `${type === "rocket" ? rocketHeading : rand(-12, 12)}deg`,
    );
    node.style.setProperty("--alpha", rand(0.32, 0.78).toFixed(2));
    node.style.setProperty("--length", `${rand(45, 125)}px`);
    node.style.setProperty(
      "--size",
      `${type === "station" ? rand(58, 104) : type === "rocket" ? rand(25, 43) : rand(2, 5)}px`,
    );
    if (type === "rocket") node.innerHTML = svg.rocket;
    if (type === "station") node.innerHTML = svg.station;
    layer.appendChild(node);
    active++;

    window.setTimeout(
      () => {
        node.remove();
        active = Math.max(0, active - 1);
      },
      duration * 1000 + 250,
    );
  }

  const kinds = [
    ["meteor", 27],
    ["shooting-star", 16],
    ["rocket", 7],
    ["station", 4],
    ["tiny-star", 34],
  ];
  function chooseKind() {
    const total = kinds.reduce((sum, item) => sum + item[1], 0);
    let roll = Math.random() * total;
    for (const [kind, weight] of kinds) {
      roll -= weight;
      if (roll <= 0) return kind;
    }
    return "meteor";
  }

  // Seed the sky immediately, then keep introducing new objects at irregular intervals.
  [
    "meteor",
    "tiny-star",
    "shooting-star",
    "rocket",
    "tiny-star",
    "station",
    "meteor",
  ].forEach((kind, i) => {
    window.setTimeout(() => spawn(kind), i * rand(420, 720));
  });

  function scheduleNext() {
    window.setTimeout(
      () => {
        spawn(chooseKind());
        if (Math.random() > 0.88)
          spawn(pick(["tiny-star", "meteor", "shooting-star"]));
        scheduleNext();
      },
      rand(1250, 2600),
    );
  }
  scheduleNext();

  // Respect a user changing the operating-system motion preference mid-session.
  reduceMotion.addEventListener?.("change", (event) => {
    if (event.matches) layer.replaceChildren();
  });
})();

// V10 — restrained letter-page accents: existing lily ornaments + one Neptune matching the intro.
(() => {
  const layer = document.querySelector(".letter-ornaments");
  if (!layer) return;

  // One Neptune only, using the same illustration layers and surface treatment as the opening.
  const planet = document.createElement("div");
  planet.className = "letter-neptune planet-system";
  planet.setAttribute("aria-hidden", "true");
  planet.innerHTML = `
    <div class="neptune-illustration">
      <span class="planet-band band-one"></span>
      <span class="planet-band band-two"></span>
      <span class="planet-band band-three"></span>
      <span class="planet-mark"></span>
    </div>`;
  const introLilyOrbit = document.querySelector(".intro .lily-orbit");
  if (introLilyOrbit) planet.appendChild(introLilyOrbit.cloneNode(true));
  layer.appendChild(planet);
})();

// Background soundtrack — six sequential tracks with smooth crossfades.
(() => {
  const tracks = Array.from(
    { length: 6 },
    (_, i) => `./assets/audio/music-${String(i + 1).padStart(2, "0")}.mp3`,
  );
  const players = [
    document.getElementById("background-audio-a"),
    document.getElementById("background-audio-b"),
  ];
  if (players.some((player) => !player)) return;

  const FADE_IN_MS = 6000;
  const CROSSFADE_MS = 5000;
  const VIDEO_FADE_MS = 3500;
  let started = false;
  let activeIndex = 0;
  let activePlayer = 0;
  let transitioning = false;

  const fadeVolume = (player, from, to, duration, complete) => {
    const start = performance.now();
    const frame = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = progress * progress * (3 - 2 * progress);
      player.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
      if (progress < 1) requestAnimationFrame(frame);
      else if (complete) complete();
    };
    requestAnimationFrame(frame);
  };

  const prepareTrack = (player, index) => {
    player.src = tracks[index];
    player.volume = 0;
    player.load();
  };

  const stopPlaylist = () => {
    players.forEach((player) => {
      player.ontimeupdate = null;
      fadeVolume(player, player.volume, 0, VIDEO_FADE_MS, () => player.pause());
    });
    started = false;
  };
  window.stopBackgroundMusic = stopPlaylist;

  const attachTrackEvents = (player) => {
    player.ontimeupdate = () => {
      if (player !== players[activePlayer] || transitioning) return;
      if (
        Number.isFinite(player.duration) &&
        player.duration - player.currentTime <= CROSSFADE_MS / 1000 + 0.25
      ) {
        player.ontimeupdate = null;
        playNextTrack();
      }
    };
    player.onended = () => {
      if (player === players[activePlayer] && !transitioning) playNextTrack();
    };
  };

  const playNextTrack = async () => {
    const nextIndex = activeIndex + 1;
    if (nextIndex >= tracks.length) {
      fadeVolume(
        players[activePlayer],
        players[activePlayer].volume,
        0,
        CROSSFADE_MS,
      );
      return;
    }

    const outgoing = players[activePlayer];
    const nextPlayerIndex = 1 - activePlayer;
    const incoming = players[nextPlayerIndex];
    transitioning = true;
    prepareTrack(incoming, nextIndex);

    try {
      await incoming.play();
      fadeVolume(outgoing, outgoing.volume, 0, CROSSFADE_MS, () => {
        outgoing.pause();
        outgoing.removeAttribute("src");
        outgoing.load();
      });
      fadeVolume(incoming, 0, 0.72, CROSSFADE_MS);
      activeIndex = nextIndex;
      activePlayer = nextPlayerIndex;
      transitioning = false;
      attachTrackEvents(incoming);
    } catch (error) {
      incoming.pause();
      transitioning = false;
    }
  };

  const startPlaylist = async () => {
    if (started) return;
    started = true;
    activeIndex = 0;
    activePlayer = 0;
    const first = players[0];
    prepareTrack(first, 0);
    try {
      await first.play();
      fadeVolume(first, 0, 0.72, FADE_IN_MS);
      attachTrackEvents(first);
    } catch (error) {
      started = false;
    }
  };

  document
    .getElementById("begin-btn")
    ?.addEventListener("click", startPlaylist);
})();

// Closing video — playback is initiated only by clicking its dedicated play frame.
(() => {
  const video = document.getElementById("closing-video");
  const trigger = document.getElementById("closing-video-trigger");
  if (!video || !trigger) return;

  trigger.addEventListener("click", async () => {
    try {
      await video.play();
      window.stopBackgroundMusic?.();
      trigger.hidden = true;
    } catch (error) {
      trigger.hidden = false;
    }
  });

  video.addEventListener("ended", () => {
    trigger.hidden = false;
    video.currentTime = 0;
  });
})();
