/* ===================================================
   Charles John Reyes — Website Interactivity (JavaScript)
   This file makes the page DO things.
   =================================================== */

// 1. Find every element on the page that has the class "reveal".
//    document.querySelectorAll(...) gives us a list of them.
const revealElements = document.querySelectorAll('.reveal');

// 2. An "Intersection Observer" watches elements and tells us
//    the moment they scroll into view on the screen.
const observer = new IntersectionObserver((entries) => {
  // For each element being watched...
  entries.forEach((entry) => {
    // ...if it is now visible on screen...
    if (entry.isIntersecting) {
      // ...add the "visible" class, which triggers the fade-in (see CSS).
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.15 // trigger when ~15% of the element is showing
});

// 3. Tell the observer to watch each reveal element.
revealElements.forEach((el) => observer.observe(el));

// 4. Highlight the nav link of the section you are currently viewing.
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, {
  rootMargin: '-40% 0px -55% 0px' // a section counts when it crosses the middle of the screen
});

sections.forEach((section) => spy.observe(section));
