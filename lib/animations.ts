import gsap from "gsap";

let isTransitioning = false;

// Red swipe screen transition — call before every navigation
export function screenTransition(callback: () => void) {
  if (typeof window === "undefined") {
    callback();
    return;
  }

  // If a transition is already in progress, execute the callback immediately 
  // to avoid getting stuck or overlay spawning issues.
  if (isTransitioning) {
    try {
      callback();
    } catch (err) {
      console.error("Error in nested screenTransition callback:", err);
    }
    return;
  }

  isTransitioning = true;

  const overlay = document.createElement("div");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    background: "#FF3008",
    zIndex: "99999",
    transform: "scaleX(0)",
    transformOrigin: "left",
    maxWidth: "430px",
    margin: "0 auto",
    pointerEvents: "auto", // Intercept clicks during transition-in
  });
  document.body.appendChild(overlay);

  gsap.to(overlay, {
    scaleX: 1,
    duration: 0.22,
    ease: "power2.in",
    onComplete: () => {
      // Make it click-through immediately after swipe-in is done.
      // This ensures the next page buttons are fully clickable even if 
      // the swipe-out animation is still playing.
      overlay.style.pointerEvents = "none";

      try {
        callback();
      } catch (err) {
        console.error("Error in screenTransition callback:", err);
      }

      setTimeout(() => {
        gsap.to(overlay, {
          scaleX: 0,
          transformOrigin: "right",
          duration: 0.22,
          ease: "power2.out",
          onComplete: () => {
            if (overlay.parentNode) {
              overlay.parentNode.removeChild(overlay);
            }
            isTransitioning = false;
          },
        });
      }, 80);
    },
  });
}

// Stagger reveal for page content
export function pageReveal(selector: string, delay = 0) {
  gsap.from(selector, {
    y: 28,
    opacity: 0,
    duration: 0.45,
    stagger: 0.1,
    ease: "power2.out",
    delay,
  });
}

// Slack message typewriter reveal
export function slackReveal(containerRef: HTMLElement) {
  const lines = containerRef.querySelectorAll(".slack-line");
  gsap.from(lines, {
    opacity: 0,
    y: 6,
    stagger: 0.28,
    duration: 0.35,
    ease: "power1.out",
    delay: 0.3,
  });
}

// Card slide in
export function slideCards(selector: string, direction: "left" | "right" = "right") {
  gsap.from(selector, {
    x: direction === "right" ? 36 : -36,
    opacity: 0,
    stagger: 0.1,
    duration: 0.4,
    ease: "power2.out",
  });
}

// RP count animation
export function animateCount(element: HTMLElement, from: number, to: number, duration = 0.8) {
  const obj = { val: from };
  gsap.to(obj, {
    val: to,
    duration,
    ease: "power2.out",
    onUpdate: function (this: gsap.core.Tween) {
      const target = this.targets()[0] as { val: number };
      if (element) {
        element.textContent = Math.round(target.val).toLocaleString();
      }
    },
  });
}
