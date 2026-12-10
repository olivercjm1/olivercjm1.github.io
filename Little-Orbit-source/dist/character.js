// Your supplied SVG is preserved exactly. Load kuru.js with the defer attribute.
(() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-54 -144 108 210" width="108" height="210" aria-hidden="true">
            <!-- Back hair -->
            <ellipse cx="0" cy="-20" rx="40" ry="60" fill="#a4909b" stroke="#514550" stroke-width="1.2" />

            <!-- Head -->
            <circle cx="0" cy="-35" r="35" fill="#ffefe5" stroke="#514550" stroke-width="1" />

            <!-- Curved, tapered side hair -->
            <g fill="#a4909b" stroke="#514550" stroke-width="1.2" stroke-linejoin="round">
                <!-- Left side lock -->
                <path d="
    M -34 -66
    C -43 -51, -41 -26, -31 -10
    Q -27 -4, -25 0
    C -25 -17, -28 -34, -21 -53
    Q -25 -64, -34 -66 Z
  " />

                <!-- Right side lock -->
                <path d="
    M 34 -66
    C 43 -51, 41 -26, 31 -10
    Q 27 -4, 25 0
    C 25 -17, 28 -34, 21 -53
    Q 25 -64, 34 -66 Z
  " />

                <!-- Middle fringe -->
                <path d="
    M -40 -40
    C -40 -87, 40 -87, 40 -40
    Q 32 -45, 21 -42
    Q 12 -39, 7 -48
    Q -3 -36, -15 -41
    Q -30 -37, -40 -60 Z
  " />
            </g>

            <!-- Fine strands -->
            <g fill="none" stroke="#796773" stroke-width=".8" stroke-linecap="round">
                <path d="M -35 -45 Q -36 -26 -29 -12" />
                <path d="M 35 -45 Q 36 -26 29 -12" />
            </g>

            <!-- Original body -->
            <rect x="-25" y="0" width="50" height="60" fill="#f7f7f7" stroke="#292435" stroke-width=".65" />

            <g fill="#292435">
                <rect x="-18" y="-30" width="36" height="60" transform="translate(-15 30) rotate(10)" />
                <rect x="-18" y="-30" width="36" height="60" transform="translate(15 30) rotate(-10)" />
            </g>

            <!-- Collar -->
            <g fill="#ebcf99" stroke="#292435" stroke-width=".65">
                <rect x="-10" y="-1" width="20" height="2" transform="translate(-10 5) rotate(20)" />
                <rect x="-10" y="-1" width="20" height="2" transform="translate(10 5) rotate(-20)" />
            </g>

            <!-- Gold decorations -->
            <g fill="none" stroke="#ebcf99" stroke-width="4" stroke-linecap="round">
                <path d="M-41.213 56.213 L1.213 13.787" />
                <path d="M-1.213 13.787 L41.213 56.213" />
            </g>

            <!-- Left arm: original pose, shorter hands -->
            <g transform="translate(-25 10) rotate(-60.1606) translate(25 -10)" stroke="#292435" stroke-width=".65">
                <rect x="-57" y="5" width="24" height="10" fill="#ffefe5" />
                <rect x="-50" y="1" width="30" height="20" fill="#f7f7f7" />
                <rect x="-47" y="0" width="24" height="22" fill="#292435" />
            </g>

            <!-- Right arm -->
            <g transform="translate(25 10) rotate(60.1606) translate(-25 -10)" stroke="#292435" stroke-width=".65">
                <rect x="33" y="5" width="24" height="10" fill="#ffefe5" />
                <rect x="20" y="1" width="30" height="20" fill="#f7f7f7" />
                <rect x="23" y="0" width="24" height="22" fill="#292435" />
            </g>

            <!-- Hat with outline -->
            <g transform="translate(8 -77) rotate(8.0214)" stroke="#514550" stroke-width="1.2" stroke-linejoin="round">
                <path d="M-15-17 H15 L22 0 H-22 Z" fill="#edb0c4" />
                <path d="M-7.5-34 H7.5 L15-17 H-15 Z" fill="#f1d58f" />
                <path d="M0-51 L7.5-34 H-7.5 Z" fill="#a6cedc" />
                <circle cx="0" cy="-54" r="4" fill="#fff5e9" />
            </g>

            <!-- Original chest details -->
            <g fill="#ebcf99" stroke="#292435" stroke-width=".65">
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(30) translate(5 15)" />
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(-30) translate(-5 15)" />
            </g>

            <g fill="#5245d5">
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(40) translate(20 10)" />
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(60) translate(21 6)" />
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(90) translate(21 0)" />
            </g>

            <g fill="#b17ee7">
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(90) translate(25 -5)" />
                <rect x="-5" y="-2.5" width="10" height="5" transform="rotate(90) translate(35 0)" />
            </g>

            <!-- Seated legs -->
            <g fill="#ffefe5" stroke="#292435" stroke-width=".65">
                <rect x="-25" y="40" width="20" height="20" />
                <rect x="5" y="40" width="20" height="20" />
            </g>

            <!-- Original side hair -->
            <g fill="#a4909b">
                <path d="M-25-57 L-20-7 H-30 Z" />
                <path d="M25-57 L30-7 H20 Z" />
            </g>

            <!-- Slight smile -->
            <path d="M -3 -11 Q 0 -9 3 -11" fill="none" stroke="#000" stroke-width=".7" stroke-linecap="round" />

            <!-- Original purple eyes -->
            <g fill="#eda9e7">
                <rect x="-20" y="-35" width="10" height="10" />
                <rect x="10" y="-35" width="10" height="10" />
            </g>

            <g fill="#5b34ad">
                <rect x="-20.1" y="-35" width="10.2" height="6" />
                <rect x="9.9" y="-35" width="10.2" height="6" />
            </g>
        </svg>`;
  const css = `
        body {
            margin: 0;
            min-height: 100vh;
            display: grid;
            place-items: center;
        }

        #kuru {
            padding: 0;
            border: 0;
            background: transparent;
            cursor: pointer;
            touch-action: manipulation;
            transform-origin: center 97.14%;
            -webkit-tap-highlight-color: transparent;
        }

        #kuru svg {
            display: block;
            width: auto;
            height: min(82vh, 600px);
            max-width: 90vw;
            pointer-events: none;
        }

        #kuru:focus-visible {
            outline: 2px solid #5b34ad;
            outline-offset: 8px;
        }
    `;
  function mountKuru() {
    let kuru = document.getElementById('kuru');
    if (!kuru) {
      kuru = document.createElement('button');
      kuru.id = 'kuru';
      document.body.appendChild(kuru);
    }
    if (kuru.dataset.kuruMounted === 'true') return;
    kuru.dataset.kuruMounted = 'true';
    kuru.type = 'button';
    kuru.setAttribute('aria-label', 'Squeeze Kuru');
    kuru.innerHTML = svg;
    if (!document.getElementById('kuru-styles')) {
      const style = document.createElement('style');
      style.id = 'kuru-styles';
      style.textContent = css;
      document.head.appendChild(style);
    }

    let squeezeAt = -Infinity;
    let frameId = 0;
    kuru.dataset.action = 'sitting';

    function reset() {
      cancelAnimationFrame(frameId);
      frameId = 0;
      kuru.style.transform = '';
      kuru.dataset.action = 'sitting';
    }

    function animateSqueeze(now) {
      const age = (now - squeezeAt) / 1000;
      if (age >= 1.05) { reset(); return; }
      const squash = Math.max(-0.075, Math.min(0.26,
        Math.exp(-age * 5.8) * Math.sin(age * 17) * 0.32));
      kuru.style.transform = 'scale(' + (1 + squash * 0.55) + ',' + (1 - squash) + ')';
      frameId = requestAnimationFrame(animateSqueeze);
    }

    kuru.addEventListener('click', () => {
      cancelAnimationFrame(frameId);
      squeezeAt = performance.now();
      kuru.dataset.action = 'squeeze';
      frameId = requestAnimationFrame(animateSqueeze);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) reset();
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountKuru, { once: true });
  } else {
    mountKuru();
  }
})();
