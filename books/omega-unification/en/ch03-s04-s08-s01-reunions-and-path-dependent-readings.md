# D.5.17 Clock reunions and path-dependent readings

## D.5.17.1 Sharp proper-time bound at bounded thrust {#reunion-bounded-thrust-time}

**With a thrust bound on every turn, how much proper time does the equal-clock reunion require?** `MODEL` In the [bounded-acceleration reunion](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-smooth-reunion-velocity-triangle), the two clocks must visit $U,V$ in opposite orders, starting and ending at rest. At $U,V$ impose inertial dwells of proper durations $3h/5,4h/5$, with $h>0$. Fix a proper-acceleration cap $A>0$ and allow the location and laboratory time of reunion to depend on the schedule. The sharp lower bound for the common clock reading is

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

`ARGUED` Proper acceleration magnitude is speed on the unit future velocity hyperboloid. Each change of velocity therefore takes at least the hyperbolic distance between its endpoints divided by $A$. Along $T,U,V,T$ the distances are $\operatorname{arcosh}(5/3),\operatorname{arcosh}(25/12),\operatorname{arcosh}(5/4)$. Their sum gives the logarithm in the bound. With piecewise continuous acceleration, follow each shortest geodesic at constant hyperbolic speed $A$ to attain all three bounds. The other clock takes the reversed velocity schedule, reuniting after the same proper time with the marked-direction difference already computed.

If the entire velocity history must be smooth, acceleration vanishes continuously at the boundary of every positive inertial dwell. The change of velocity therefore cannot attain the distance bound at constant speed $A$. Replace the ends of each constant-acceleration segment by progressively shorter smooth transitions below the cap, and adjust its duration so the integrated speed still equals the required distance. The total time then approaches the bound arbitrarily closely. The same value is a minimum for piecewise continuous acceleration and an infimum for smooth histories.

Return to the [two velocity schedules](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-steering-time-infimum).
