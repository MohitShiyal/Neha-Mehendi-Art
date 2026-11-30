const n = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#FFFDD0">
  <title>Mehendi Artistry 3D Filmstrip</title>
  <base href="/">
  <style>
    :root {
      color-scheme: light;
      font-family: "Cinzel", "Playfair Display", Georgia, "Times New Roman", serif;
      background: #FFFDD0;
    }

    * {
      box-sizing: border-box;
    }

    html,
    body {
      width: 100%;
      height: 100%;
      margin: 0;
      overflow: hidden;
      background: #FFFDD0;
    }

    body {
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }

    button {
      font: inherit;
    }

    .stage {
      --pointer-x: 50%;
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 440px;
      overflow: hidden;
      isolation: isolate;
      perspective: 1450px;
      cursor: grab;
      touch-action: none;
      background:
        linear-gradient(90deg, rgba(128, 0, 0, 0.05) 1px, transparent 1px) 50% 0 / 25% 100%,
        repeating-linear-gradient(
          0deg,
          transparent 0,
          transparent 109px,
          rgba(128, 0, 0, 0.08) 110px,
          transparent 111px
        ),
        radial-gradient(circle at var(--pointer-x) 48%, rgba(255, 253, 208, 0.95), transparent 36%),
        #FFFDD0;
    }

    .stage.is-dragging {
      cursor: grabbing;
    }

    .stage::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 5;
      pointer-events: none;
      opacity: 0.28;
      background:
        repeating-radial-gradient(circle at 12% 18%, rgba(128, 0, 0, 0.12) 0 0.5px, transparent 0.7px 4px),
        repeating-radial-gradient(circle at 78% 71%, rgba(255, 253, 208, 0.6) 0 0.5px, transparent 0.8px 5px);
    }

    .stage::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 4;
      pointer-events: none;
      background: linear-gradient(
        90deg,
        rgba(128, 0, 0, 0.15),
        transparent 14%,
        transparent 86%,
        rgba(128, 0, 0, 0.15)
      );
    }

    .deck {
      position: absolute;
      inset: 0;
      z-index: 2;
      transform-style: preserve-3d;
    }

    .card {
      --focus: 0;
      position: absolute;
      top: 50%;
      left: 50%;
      width: clamp(160px, 17vw, 245px);
      aspect-ratio: 0.68;
      padding: 7px;
      overflow: hidden;
      border: 1.5px solid rgba(255, 253, 208, calc(0.45 + var(--focus) * 0.5));
      border-radius: 8px;
      color: #FFFDD0;
      background: linear-gradient(150deg, #800000, #550000);
      box-shadow:
        0 calc(12px + var(--focus) * 28px) calc(22px + var(--focus) * 44px)
          rgba(128, 0, 0, calc(0.3 + var(--focus) * 0.35)),
        0 0 calc(var(--focus) * 26px) rgba(128, 0, 0, calc(var(--focus) * 0.35)),
        inset 0 0 0 1px rgba(255, 253, 208, calc(0.25 + var(--focus) * 0.35));
      appearance: none;
      outline: none;
      transform-style: preserve-3d;
      will-change: transform, opacity, filter;
      cursor: pointer;
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
    }

    .card::before {
      content: "";
      position: absolute;
      inset: 5px;
      z-index: 3;
      border-radius: 6px;
      border: 1px solid rgba(255, 253, 208, calc(0.2 + var(--focus) * 0.3));
      pointer-events: none;
    }

    .card:focus-visible {
      box-shadow:
        0 26px 50px rgba(128, 0, 0, 0.45),
        0 0 0 4px rgba(255, 253, 208, 0.75);
    }

    .portrait {
      position: absolute;
      inset: 7px 7px 27%;
      overflow: hidden;
      border-radius: 5px;
      background: #550000;
    }

    .portrait img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      transform: scale(calc(1.04 + (1 - var(--focus)) * 0.05));
      filter:
        sepia(calc((1 - var(--focus)) * 0.2))
        saturate(calc(0.75 + var(--focus) * 0.38))
        contrast(1.05);
      transition: filter 0.25s ease, transform 0.25s ease;
    }

    .footer {
      position: absolute;
      right: 7px;
      bottom: 7px;
      left: 7px;
      height: calc(27% - 7px);
      display: grid;
      grid-template-columns: clamp(26px, 3.2vw, 38px) 1fr auto;
      align-items: center;
      gap: clamp(6px, 0.7vw, 10px);
      padding: clamp(6px, 0.8vw, 10px);
      color: #FFFDD0;
      background: rgba(128, 0, 0, 0.95);
      border-radius: 5px;
      border: 1px solid rgba(255, 253, 208, 0.35);
      text-align: left;
    }

    .index {
      display: grid;
      width: clamp(23px, 2.7vw, 35px);
      aspect-ratio: 1;
      place-items: center;
      border: 1.5px solid #FFFDD0;
      border-radius: 50%;
      color: #FFFDD0;
      font: 700 clamp(8px, 0.75vw, 11px)/1 ui-monospace, "SFMono-Regular", monospace;
      background: rgba(255, 253, 208, 0.2);
    }

    .meta {
      min-width: 0;
    }

    .name,
    .role {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .name {
      color: #FFFDD0;
      font-size: clamp(8.5px, 0.88vw, 12.5px);
      font-weight: 700;
      letter-spacing: 0.03em;
      line-height: 1.15;
      font-family: Georgia, "Playfair Display", serif;
    }

    .role {
      margin-top: clamp(2px, 0.3vw, 4px);
      color: rgba(255, 253, 208, 0.85);
      font-size: clamp(5.5px, 0.55vw, 8px);
      font-weight: 700;
      letter-spacing: 0.12em;
      line-height: 1;
      text-transform: uppercase;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    .zoom-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: clamp(22px, 2.4vw, 28px);
      height: clamp(22px, 2.4vw, 28px);
      border-radius: 50%;
      background: rgba(255, 253, 208, 0.2);
      border: 1px solid rgba(255, 253, 208, 0.45);
      color: #FFFDD0;
      opacity: calc(0.5 + var(--focus) * 0.5);
      transition: background 0.2s, transform 0.2s;
    }

    .card:hover .zoom-btn {
      background: rgba(255, 253, 208, 0.45);
      transform: scale(1.12);
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (max-width: 650px) {
      .stage {
        min-height: 520px;
        cursor: ns-resize;
        background:
          linear-gradient(90deg, rgba(128, 0, 0, 0.05) 1px, transparent 1px) 50% 0 / 50% 100%,
          repeating-linear-gradient(
            0deg,
            transparent 0,
            transparent 87px,
            rgba(128, 0, 0, 0.08) 88px,
            transparent 89px
          ),
          radial-gradient(circle at 50% 50%, rgba(255, 253, 208, 0.9), transparent 35%),
          #FFFDD0;
      }

      .card {
        width: clamp(150px, 48vw, 190px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .card {
        will-change: auto;
      }
    }
  </style>
</head>
<body>
  <main class="stage" id="stage" aria-label="Interactive 3D Mehendi Artistry Showcase">
    <h1 class="sr-only">Mehendi 3D Filmstrip Showcase</h1>
    <p class="sr-only">Swipe, drag, scroll, or use the arrow keys to browse hand-drawn bridal mehendi photos.</p>
    <div class="deck" id="deck" data-testid="filmstrip"></div>
  </main>

  <script>
    (() => {
      let origin = "";
      if (typeof window !== "undefined") {
        if (window.__PARENT_ORIGIN__) {
          origin = window.__PARENT_ORIGIN__;
        } else if (window.location && window.location.origin && window.location.origin !== "null") {
          origin = window.location.origin;
        }
      }
      origin = origin.replace(/\\/+$/, "");
      
      const artworks = [
        {
          name: "Royal Bridal Peacock & Jaali",
          role: "Full Arm • Jaali Detailing",
          image: "/images/gallery/bridal-back-hand.jpg",
          id: "bridal-back-hand-peacock"
        },
        {
          name: "Rajasthani Palace & Elephant Cuff",
          role: "Rajasthani Motif • Jharokha",
          image: "/images/gallery/bridal-palace-elephant-cuff.jpg",
          id: "bridal-palace-elephant-cuff"
        },
        {
          name: "Sacred Swans & Lotus Palms",
          role: "Bridal Palms • Lotus Work",
          image: "/images/gallery/bridal-swans-jharokha-palms.jpg",
          id: "bridal-swans-jharokha-palms"
        },
        {
          name: "Sacred Kamdhenu & Calf Palms",
          role: "Kamdhenu Motif • Auspicious",
          image: "/images/gallery/sacred-kamdhenu-cow-palms.jpg",
          id: "sacred-kamdhenu-cow-palms"
        },
        {
          name: "Graceful Twin Peacocks Backhand",
          role: "Twin Peacocks • Floral Cuffs",
          image: "/images/gallery/bridal-peacock-backhand.jpg",
          id: "bridal-peacock-backhand"
        },
        {
          name: "Ornate Bridal Feet with Payal",
          role: "Bridal Feet • Payal Design",
          image: "/images/gallery/bridal-feet-payal.jpg",
          id: "bridal-feet-payal-swans"
        },
        {
          name: "Modern Arabic Floral Trail",
          role: "Arabic Flow • Floral Vine",
          image: "/images/gallery/arabic-flow-floral.jpg",
          id: "arabic-flow-floral-trail"
        }
      ];

      const stage = document.querySelector("#stage");
      const deck = document.querySelector("#deck");

      const cards = artworks.map((artwork, index) => {
        const card = document.createElement("button");
        card.className = "card";
        card.type = "button";
        card.dataset.index = String(index);
        card.setAttribute("aria-label", \`Focus \${artwork.name}, \${artwork.role}. Click to view full resolution.\`);
        
        const path = artwork.image.startsWith("/") ? artwork.image : ("/" + artwork.image);
        const imgSrc = artwork.image.startsWith("http")
          ? artwork.image
          : (origin ? (origin + path) : path);

        card.innerHTML = \`
          <span class="portrait">
            <img src="\${imgSrc}" alt="\${artwork.name}" onerror="if(!this.dataset.errored){this.dataset.errored='1';this.src='\${path}';}" loading="eager">
          </span>
          <span class="footer">
            <span class="index">\${String(index + 1).padStart(2, "0")}</span>
            <span class="meta">
              <span class="name">\${artwork.name}</span>
              <span class="role">\${artwork.role}</span>
            </span>
            <span class="zoom-btn" title="View Full Resolution">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 3 21 3 21 9"></polyline>
                <polyline points="9 21 3 21 3 15"></polyline>
                <line x1="21" y1="3" x2="14" y2="10"></line>
                <line x1="3" y1="21" x2="10" y2="14"></line>
              </svg>
            </span>
          </span>\`;
        deck.append(card);
        return card;
      });

      const count = cards.length;
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const state = {
        phase: 0,
        target: 0,
        base: 0,
        pointerX: 0,
        pointerY: 0,
        active: false,
        lastInput: performance.now()
      };

      function wrappedDelta(index, phase) {
        let delta = index - phase;
        while (delta > count / 2) delta -= count;
        while (delta < -count / 2) delta += count;
        return delta;
      }

      function nearestIndex() {
        return (Math.round(state.phase) % count + count) % count;
      }

      function moveTo(index) {
        const current = nearestIndex();
        let delta = index - current;
        while (delta > count / 2) delta -= count;
        while (delta < -count / 2) delta += count;
        state.base += delta;
        state.target = state.base;
        state.active = false;
        state.lastInput = performance.now();
      }

      function notifyParent(index) {
        try {
          window.parent.postMessage({
            type: "character-carousel-select",
            index: index,
            item: artworks[index]
          }, "*");
        } catch (e) {
          console.warn("Parent notification error:", e);
        }
      }

      let dragStartX = 0;
      let dragStartY = 0;
      let dragDistance = 0;
      let isPointerDown = false;
      let startTarget = 0;

      stage.addEventListener("pointerdown", (event) => {
        isPointerDown = true;
        dragStartX = event.clientX;
        dragStartY = event.clientY;
        dragDistance = 0;
        startTarget = state.target;
        stage.classList.add("is-dragging");
        stage.setPointerCapture?.(event.pointerId);
      });

      stage.addEventListener("pointermove", (event) => {
        const rect = stage.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
        const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
        state.pointerX = nx;
        state.pointerY = ny;

        if (isPointerDown) {
          const dx = event.clientX - dragStartX;
          const dy = event.clientY - dragStartY;
          dragDistance = Math.hypot(dx, dy);

          const compact = innerWidth < 650;
          const sensitivity = compact ? 0.006 : 0.0042;
          const deltaMove = compact ? -dy * sensitivity : -dx * sensitivity;

          state.target = startTarget + deltaMove;
          state.base = state.target;
          state.active = true;
          state.lastInput = performance.now();
        } else {
          state.active = true;
          state.target = state.base + (innerWidth < 650 ? ny * 1.8 : nx * 2.5);
          state.lastInput = performance.now();
        }

        stage.style.setProperty("--pointer-x", \`\${(nx + 1) * 50}%\`);
      });

      const handlePointerUp = (event) => {
        if (!isPointerDown) return;
        isPointerDown = false;
        stage.classList.remove("is-dragging");
        state.base = Math.round(state.target);
        state.target = state.base;
        state.active = false;
        state.lastInput = performance.now();
      };

      stage.addEventListener("pointerup", handlePointerUp);
      stage.addEventListener("pointercancel", handlePointerUp);

      stage.addEventListener("pointerleave", () => {
        if (!isPointerDown) {
          state.active = false;
          state.pointerX = 0;
          state.pointerY = 0;
          state.target = state.base;
          stage.style.setProperty("--pointer-x", "50%");
        }
      });

      cards.forEach((card, index) => {
        card.addEventListener("click", (event) => {
          if (dragDistance > 12) {
            return;
          }
          const active = nearestIndex();
          if (active === index) {
            notifyParent(index);
          } else {
            moveTo(index);
          }
        });

        const zoomBtn = card.querySelector(".zoom-btn");
        if (zoomBtn) {
          zoomBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            moveTo(index);
            notifyParent(index);
          });
        }
      });

      stage.addEventListener("wheel", (event) => {
        event.preventDefault();
        const direction = Math.sign(Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX);
        if (!direction) return;
        state.base += direction;
        state.target = state.base;
        state.active = false;
        state.lastInput = performance.now();
      }, { passive: false });

      addEventListener("keydown", (event) => {
        const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
        const backward = event.key === "ArrowLeft" || event.key === "ArrowUp";
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          notifyParent(nearestIndex());
          return;
        }
        if (!forward && !backward) return;
        event.preventDefault();
        state.base += forward ? 1 : -1;
        state.target = state.base;
        state.active = false;
        state.lastInput = performance.now();
      });

      window.addEventListener("message", (event) => {
        if (!event.data) return;
        if (event.data.type === "character-carousel-goto" && typeof event.data.index === "number") {
          moveTo(event.data.index);
        }
      });

      let previousTime = performance.now();

      function render(time) {
        const deltaTime = Math.min(32, time - previousTime);
        previousTime = time;
        const ease = reducedMotion ? 1 : 1 - Math.pow(0.001, deltaTime / 1000);

        if (!state.active && !isPointerDown && time - state.lastInput > 3600) {
          const idle = time - state.lastInput - 3600;
          state.target = state.base + Math.sin(idle * 0.00042) * 1.8;
        }

        state.phase += (state.target - state.phase) * ease;
        const compact = innerWidth < 650;
        const activeIndex = nearestIndex();
        const horizontalSpacing = Math.min(180, Math.max(120, innerWidth * 0.125));
        const verticalSpacing = Math.min(130, Math.max(90, innerHeight * 0.12));

        cards.forEach((card, index) => {
          const delta = wrappedDelta(index, state.phase);
          const distance = Math.abs(delta);
          const focus = Math.exp(-distance * distance * 1.25);
          const side = Math.max(0, 1 - distance / 4.5);
          const direction = Math.sign(delta);
          const x = compact
            ? delta * 26 + Math.sin(delta * 0.9) * 28
            : delta * horizontalSpacing;
          const y = compact
            ? delta * verticalSpacing
            : distance * 8 + state.pointerY * focus * 10;
          const z = focus * 155 - distance * 150;
          const scale = 0.55 + side * 0.15 + focus * 0.55;
          const rotateX = compact ? delta * 2.2 : -state.pointerY * focus * 3.5;
          const rotateY = compact
            ? -delta * 5.2
            : -direction * (distance > 0.2 ? 14 + Math.min(distance, 3) * 5 : 0) + state.pointerX * focus * 3;
          const rotateZ = compact ? delta * -1.4 : delta * 0.7;

          card.style.setProperty("--focus", focus.toFixed(4));
          card.style.zIndex = String(Math.round(1000 - distance * 100));
          card.style.opacity = String(Math.max(0.12, side * 0.78 + focus * 0.22));
          card.style.filter = \`blur(\${Math.max(0, distance - 1.4) * 0.35}px)\`;
          card.style.transform = [
            "translate(-50%, -50%)",
            \`translate3d(\${x.toFixed(2)}px, \${y.toFixed(2)}px, \${z.toFixed(2)}px)\`,
            \`rotateX(\${rotateX.toFixed(2)}deg)\`,
            \`rotateY(\${rotateY.toFixed(2)}deg)\`,
            \`rotateZ(\${rotateZ.toFixed(2)}deg)\`,
            \`scale(\${scale.toFixed(4)})\`
          ].join(" ");
          card.setAttribute("aria-current", index === activeIndex ? "true" : "false");
        });

        requestAnimationFrame(render);
      }

      requestAnimationFrame(render);
    })();
  <\/script>
</body>
</html>
`;
export default n;
export { n };
