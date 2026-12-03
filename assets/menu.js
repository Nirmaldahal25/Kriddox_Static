// Close the mobile menu after a link inside it is chosen.
// Kept in its own file because the page's CSP only allows scripts from this origin.
document.querySelectorAll('.menu a').forEach((link) => {
  link.addEventListener('click', () => { document.querySelector('.menu').open = false; });
});
