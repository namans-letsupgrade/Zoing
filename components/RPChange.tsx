import { gsap } from "gsap";

/**
 * Imperatively spawns a floating RP change badge above the provided anchor element,
 * animating it upwards and fading it out using GSAP.
 */
export function showRPChange(delta: number, anchor: HTMLElement) {
  if (typeof window === "undefined" || !anchor) return;

  // Create badge element
  const badge = document.createElement("div");
  badge.className = "font-display font-black text-[22px] tracking-wider whitespace-nowrap pointer-events-none select-none";
  
  // Set text and colors
  if (delta > 0) {
    badge.innerText = `+${delta} RP`;
    badge.style.color = "#1A7A3A"; // zgreen
  } else if (delta < 0) {
    badge.innerText = `${delta} RP`;
    badge.style.color = "#FF3008"; // zred
  } else {
    // 0 delta, nothing to show
    return;
  }

  // Calculate coordinates relative to document
  const rect = anchor.getBoundingClientRect();
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

  // Centered horizontally above the anchor element
  const posX = rect.left + scrollLeft + rect.width / 2;
  const posY = rect.top + scrollTop - 10;

  // Style the badge element
  badge.style.position = "absolute";
  badge.style.left = `${posX}px`;
  badge.style.top = `${posY}px`;
  badge.style.transform = "translate(-50%, -50%)";
  badge.style.zIndex = "99999";

  // Append to body
  document.body.appendChild(badge);

  // GSAP animation: y: 0 -> -80px, opacity: 1 -> 0, scale: 1 -> 1.3
  gsap.fromTo(
    badge,
    {
      y: 0,
      opacity: 1,
      scale: 1,
    },
    {
      y: -80,
      opacity: 0,
      scale: 1.3,
      duration: 1.4,
      ease: "power2.out",
      onComplete: () => {
        if (badge.parentNode) {
          badge.parentNode.removeChild(badge);
        }
      },
    }
  );
}

// Default export in case it is imported dynamically or as default
export default showRPChange;
