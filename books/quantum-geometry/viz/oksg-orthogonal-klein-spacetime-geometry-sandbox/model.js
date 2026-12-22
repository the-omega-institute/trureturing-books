/* OMEGA//OKSG-COSMOS · the immersed Klein surface, shared by the page (main.js) and the book's film.
   A classic script that defines one global, OKSGKleinPoint(u, v) → [x, y, z], with both angles in radians.
   One turn of v reflects the meridian: K(u, v + 2π) = K(−u, v), including its tangent plane. Two turns return every
   point. The spine u ∈ {0, π} is fixed by the reflection and returns after one turn. */
(function (root) {
  'use strict';
  root.OKSGKleinPoint = function kleinPoint(u, v) {
    const x = Math.sin(u), y = Math.sin(2 * u);
    const c = Math.cos(v / 2), s = Math.sin(v / 2);
    const r = 0.76 + 0.13 * Math.cos(u) + 0.35 * (c * x - s * y);
    return [r * Math.cos(v), r * Math.sin(v), 0.44 * (s * x + c * y)];
  };
})(globalThis);
