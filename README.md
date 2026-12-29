# Polynomial Interpolation Register

A local algebra workbench for the unique polynomial of degree at most two through three fixed distinct symbolic x positions. Declare their integer y values, derive exact rational coefficients and evaluate a half-integer probe. The displayed continuous curve is the mathematical interpolant, not a fitted statistical model or forecast.

![Original three-node curve illustration](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/polynomial-interpolation-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Explore three nodes
Choose y values L,M,R at x=−1,0,1, each integer −3 through3. Probe index q ranges from−4 to4, representing x=q/2 (−2 to2). The draft plot, reduced rational coefficients and exact probe receipt update with native controls. Apply changes only valid distinct drafts; Undo restores prior applied state; Reset returns to the square through values1,0,1 and probe3/2. Invalid typed node values clear the draft curve while preserving axes and applied data. Presets remain drafts until applied. A native range moves the probe in half steps.

| L,M,R | Polynomial | Probe x | Exact probe value |
|---|---|---:|---:|
| 1,0,1 | x² | 3/2 | 9/4 |
| 0,1,3 | x²/2 + 3x/2 + 1 | 3/2 | 35/8 |
| −1,0,1 | x | −3/2 | −3/2 |
| 2,2,2 | 2 | 2 | 2 |
| 0,0,0 | 0 | 0 | 0 |

The node-check table displays declared values and the exact polynomial evaluation. Two SVG diagrams share the same coordinate scale; blue marks the three declared nodes, orange square the probe. The probe may lie outside the interval between the declared nodes but remains an evaluation of the unique declared polynomial, not a claim about unknown data.

## Exact coefficients and evaluation
Let f(x)=ax²+bx+c. Solving the three equations gives doubled integer coefficients A=L+R−2M, B=R−L, C=2M. Thus a=A/2,b=B/2,c=C/2. For q=2x, the exact numerator is Aq²+2Bq+4C over denominator8; reduce by greatest common divisor. Signed zero becomes ordinary zero. The independent oracle uses the direct Lagrange weighted expression Lq(q−2)+M(8−2q²)+Rq(q+2), also over8, without deriving the production coefficients.

The actual curve is a quadratic Bézier with x endpoints −2 and2 and x control0, with y endpoints f(−2),f(2) and y control 2f(0)−(f(−2)+f(2))/2. With linear x parameter and polynomial y, this exactly represents the interpolating quadratic over the displayed interval, including linear and constant cases. SVG uses fixed mapping xpx=150+30q and ypx=110−4y. Rational receipts remain exact; diagram geometry is coordinate arithmetic, not a physical measurement.

```mermaid
flowchart TD
 A[Draft declared node values and probe] --> B{Valid bounded integers?}
 B -- No --> C[Applied curve retained]
 B -- Yes --> D[Doubled integer coefficients]
 D --> E[Reduced rational probe evaluation]
 D --> F[Exact quadratic path]
 E --> G[Draft receipt]
 F --> H[Apply distinct snapshot]
 G --> H
 H --> I[Applied curve and node checks]
 I --> J[Undo or reset]
```

## Run and verify
Serve static site directory over HTTP; runtime has no dependencies. Node24 npm test checks all343 node triples ×9 half-step probes (3087 configurations), direct Lagrange numerator cross-check, reduced rational form, exact node reproduction, curve geometry at five sample positions, bounds and history. Hosted browser verifies actual SVG path/marker, rational coefficients and probe receipts, native slider/keyboard/touch, draft isolation, invalid input, constant/zero cases, reset and narrow viewport. The initial hosted results are recorded below.

## Sources and limits
Official NIST [DLMF §3.3 Interpolation](https://dlmf.nist.gov/3.3) provides the factual existence and uniqueness of a polynomial through distinct nodes and Lagrange interpolation context. No copied diagrams, examples, tables, source or prose. The symbolic values, graphic design, code and artwork are original. NASA Space Apps Create Your Own Challenge is broad independent educational inspiration only, not official participation or affiliation. No actual observations, statistical fitting, forecasting, engineering, real decision support, personal data, storage, external runtime or audio.

See [security](SECURITY.md), [contribution](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified deployment — 29 December 2026

Exact source commit `27b22f00daa7244ac34fead2f28cdbad6e19ee32` passed [Pages verification and deployment](https://github.com/brajesh31-dev/polynomial-interpolation-register/actions/runs/52532270305) and [CodeQL](https://github.com/brajesh31-dev/polynomial-interpolation-register/actions/runs/52532270393). A separate Newton finite-difference oracle verified 3,087 states and 27,783 Bézier positions with 67,914 comparisons. Actual live Square gave a=1, b=0, c=0 and f(3/2)=9/4, path M 30 94 Q 150 126 270 94. The half-coefficient preset drafted a=1/2, b=3/2, c=1 and f(3/2)=35/8 while the applied curve stayed unchanged; Apply updated the path and node table, and Undo restored Square. Linear, constant, zero, invalid draft, native slider End and Reset behaved as documented. See [testing evidence](docs/TESTING.md).
