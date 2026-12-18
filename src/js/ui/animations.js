/**
 * GSAP Scroll & Entrance Choreography
 * Refined, restrained animations honoring reduced-motion preferences.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function runPageAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Hero text staggered entrance
  const heroItems = document.querySelectorAll('[data-hero-animate]');
  if (heroItems.length) {
    gsap.from(heroItems, {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // Scroll-triggered element reveals
  const revealEls = document.querySelectorAll('[data-reveal]');
  revealEls.forEach((el) => {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.78,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // Animated skill bar widths
  const skillFills = document.querySelectorAll('[data-skill-level]');
  skillFills.forEach((bar) => {
    const level = Number(bar.getAttribute('data-skill-level') || 0);
    gsap.fromTo(
      bar,
      { width: '0%' },
      {
        width: `${Math.min(100, Math.max(0, level))}%`,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 92%',
          once: true,
        },
      },
    );
  });
}
