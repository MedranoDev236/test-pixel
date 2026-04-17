/* ============================================================
   APP.JS — Section 1 only
   ============================================================ */
'use strict';

// Handle broken images gracefully — show styled placeholder
document.querySelectorAll('.product-img').forEach(img => {
  img.addEventListener('error', function () {
    this.dataset.error = '1';
    this.style.background = '#f5f0ea';
    this.style.borderRadius = '8px';
    this.style.minHeight = '130px';
    this.style.display = 'block';
    // Remove src so it doesn't keep retrying
    this.removeAttribute('src');
  });
});

// CTA click prevent default (placeholder)
document.getElementById('ctaGetRock')?.addEventListener('click', e => {
  e.preventDefault();
});
