# Optical returns of the Hopf fiber

The measured phase depends on the horizontal return and the chosen winding.

**When the Hopf direction returns to its starting point, has the spinor returned too?** Section 38.18 projects a spinor onto a spherical direction. Draw the preceding triangle on the base of the Hopf fibration. For $z=(z_1,z_2)\in S^3\subset\mathbb C^2$, use $\pi(z)=(2\Re(\bar z_1z_2),2\Im(\bar z_1z_2),|z_1|^2-|z_2|^2)$ with fibre action $z\mapsto e^{i\chi}z$. Define the one-form $\eta=\Im(\bar z_1dz_1+\bar z_2dz_2)$. Near the north pole write $z=e^{i\chi}(\cos(\theta/2),e^{i\varphi}\sin(\theta/2))$. Then

$$
\eta=d\chi+\tfrac12(1-\cos\theta)d\varphi,\qquad
d\eta=\tfrac12\pi^*\omega ,
$$

where $\omega$ is the outward area form of the unit sphere. Its total area is $4\pi$. For $\xi\ne0$ a smooth global one-form $\beta$ on the base cannot satisfy $d\beta=\xi R^2\omega$, since an exact two-form integrates to zero over a closed surface. On the spinor three-sphere, $2\xi R^2\eta$ is globally smooth.

`MODEL` Give guided light on the spinor space the spatial metric $h=R^2\pi^*g_{S^2}+L^2\eta^2$ and shift $\beta=2\xi R^2\eta$, where $g_{S^2}$ is the unit base metric and $L>2c|\xi|R^2$. The probe spacetime has metric $-c^2(dt-\beta)^2+h$. Horizontally lift the positively oriented triangular loop $B,A,C,B$ on the base, imposing $\eta=0$. Integration and Stokes' theorem give a final phase of $-E/2$ relative to the starting spinor, modulo $2\pi$, where $E$ is the spherical excess above. Complete the guide by travelling monotonically along the fibre through $\Phi_m=E/2+2\pi m$, with $m\in\mathbb Z$. This returns to the same signed spinor. Send two pulses simultaneously in opposite directions along this complete guide. The source clock registers each pulse on completion of its assigned itinerary, including every prescribed fibre turn. A pulse that crosses the source earlier continues along its guide. Let $\Delta\tau_m$ be the forward completion time minus the reverse completion time, and $\bar T_m$ their mean. Then

$$
\Delta\tau_m=4\xi R^2\Phi_m,\qquad
\bar T_m=\frac{R(2a+d)+L|\Phi_m|}{c}.
$$

Increasing the winding number $m$ by one changes the completion-time difference by $8\pi\xi R^2$ and leaves the projected guide unchanged. The mean uses the specified horizontal lift and fibre segment.

`ARGUED` Tag this time difference with a pair of zero ordinates $\pm\gamma$, $\gamma>0$, from the book's classical RH input. Let the gain $g$ convert this time difference to the spectral variable. The positive-height phase $e^{ig\gamma\Delta\tau_m}$ is identical for every winding precisely when $4g\gamma\xi R^2\in\mathbb Z$. For $\xi\ne0$, choosing $g=(4\gamma|\xi|R^2)^{-1}$ gives $e^{i\,\operatorname{sgn}(\xi)E/2}$. The equal-weight average of the phases at the two ordinates is $\cos(E/2)$. For $\tan(a/2)=1/2$ the instrument reads $4/\sqrt{17}$ for every $m$, although the source clock resolves the windings. The numerical prediction uses the specified coupling and gain calibration.

Return to the [experimental setup](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-hopf-optical-fiber-return).
