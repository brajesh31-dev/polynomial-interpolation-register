# Exact symmetric interpolation

State left,middle,right are integer−3..3, q integer−4..4. Fixed distinct x nodes −1,0,1. Let f(x)=ax²+bx+c. From equations a−b+c=L, c=M, a+b+c=R derive doubled coefficients A=L+R−2M, B=R−L, C=2M. Display reduced a=A/2,b=B/2,c=C/2. Probe x=q/2 exact rational. f(q/2)=(Aq²+2Bq+4C)/8, reduced with Euclidean gcd and positive denominator. Signed zero normalized. Node checks are actual polynomial evaluations at q−2,0,2. No floating approximation in numeric receipts.

Independent Lagrange oracle uses fixed nodes' basis weights: L×q(q−2)/8+M×(8−2q²)/8+R×q(q+2)/8. Cross-check rational numerator/denominator via BigInt and reduced denominator gcd. All343 node triples ×9 probe positions exhaust config bounds.

The displayed curve uses exact endpoint y values f(−2), f(2) and quadratic control y=2f(0)−(f(−2)+f(2))/2, x control0. Bézier parameter t maps x=−2+4t, so the curve is exactly this polynomial. SVG viewBox300×220, fixed xpx150+30q, ypx110−4y. Probe square centered at mapped rational position, declared node circles at q−2,0,2. Over displayed interval, bounded y values lie within ±21 by Lagrange weight bound, same plot scale for both diagrams. This is symbolic evaluation even outside the three-node interval, not forecasting.

Draft separate from applied; invalid node input clears only draft curve and disables Apply. Distinct valid snapshots enter history capped32; Undo restores previous applied input and draft; Reset clears.
