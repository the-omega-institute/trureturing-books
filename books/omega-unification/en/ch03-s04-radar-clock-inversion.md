# Recovering a stationary clock rate from radar and travel times

The observable is the time recorded by one clock carried out and back along the guide.

**Can a clock that travels out and returns recover the clock rates along a light guide?** `MODEL` Place instant reflectors at a family of endpoints along one prescribed, non-self-intersecting stationary guide from $p$. Each experiment uses the segment from $p$ to its endpoint $q$. For a reflection event let $\tau_e$ and $\tau_r$ be emission and reception times on the source clock. Define radar distance $r=c(\tau_r-\tau_e)/2$ and radar time $s=(\tau_r+\tau_e)/2$. Integrate the future light-segment formula in both directions, choosing a common zero for the source clock, to obtain
$$
r=N(p)\int_p^q\frac{ds_h}{N},\qquad
s=N(p)\left(t-\int_p^q\beta\right).
$$
The shift reverses sign on the return leg. On the two-dimensional spacetime swept out by this guide the metric is $f(r)^2(-c^2ds^2+dr^2)$, with $f(r)=N(q)/N(p)$.

`ARGUED` Transport an ideal clock to radar distance $r$ and back along the same guide at fixed radar speed $|dr/ds|=v$, with $0<v<c$ and negligible turnaround time. Write $C(r)$ for the elapsed time it records. Integrating proper time along its worldline gives
$$
C(r)=A\int_0^r f(x)\,dx,\qquad A=\frac{2}{v}\sqrt{1-v^2/c^2},\qquad f(r)=C'(r)/A .
$$
For example, at $v=3c/5$ with $f(r)=1+kr>0$ the reading is $C(r)=8(r+kr^2/2)/(3c)$. Every radar echo gives the same round-trip light time $2r/c$ at that distance. The quadratic term of the travelling clock's reading measures $k$.

Suppose each reading of $C$ has absolute error at most $\epsilon$, and $f$ is $H$-Lipschitz in radar distance. When both $r\pm h$ are accessible, differencing the two recorded trips gives
$$
\left|\frac{C_{\rm obs}(r+h)-C_{\rm obs}(r-h)}{2hA}-f(r)\right|
\le \frac{\epsilon}{Ah}+\frac{Hh}{2}.
$$
The second term is the average of $H|x-r|$ over the interval. For $H,\epsilon>0$ and an accessible spacing, choosing $h=\sqrt{2\epsilon/(AH)}$ gives the bound $\sqrt{2\epsilon H/A}$. This recovers the stationary clock rate relative to the source along the specified guide. The extra data are the elapsed times on the travelling clock for trips to different turning points.

Return to the [experimental setup](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-radar-moving-clock-inverse).
