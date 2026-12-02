# 六次重逢读数的有限钟速分辨率

**有读数噪声时，怎样选极小弧，才能测到钟速的二阶变化？** 对[三路重逢实验](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-mirror-clock-einstein-hessian)，再把两根导路的方向同时反转，得到同一起点两侧的六份归一化钟读数。沿原方向测得的半差、平均折行减直行之差记为 $O_R,E_R$，反转后记为 $O_{-R},E_{-R}$。取 $v=(O_R-O_{-R})/2$、$u=(E_R+E_{-R})/2$。在包含六条路线的球内，设 $|\nabla f|\le G$，三阶、四阶导数的算子范数分别至多为 $D_3,D_4$。

`ARGUED` 将 $f(p+\mathbf x)$ 与 $f(p-\mathbf x)$ 取半差和半和。半差的一阶泰勒余项至多为 $D_3|\mathbf x|^3/6$，半和的二阶泰勒余项至多为 $D_4|\mathbf x|^4/24$。用 $|\mathbf x|\le\sqrt2 R$ 和 $w=e-j$ 得

$$
\left|v-\tfrac R4 df_p(w)\right|\le \tfrac{\sqrt2}{3}D_3R^3,\qquad
\left|u-\tfrac{R^2}{24}\nabla^2 f_p(w,w)\right|\le \tfrac13 D_4 R^4 .
$$

同时 $|v|$ 和 $|Rdf_p(w)/4|$ 都至多为 $\sqrt2 GR/4$。若每份归一化读数的绝对误差至多为 $\sigma$，则 $u,v$ 的误差至多分别为 $2\sigma,\sigma$。用实测值形成 $\widehat Q=24(u_{\rm obs}-4v_{\rm obs}^2/3)/R^2$。由平方差公式，对上文的 $Q(w)$ 有

$$
|\widehat Q-Q(w)|\le BR^2+\frac{48\sigma+32\sigma^2}{R^2}+
\frac{16\sqrt2 G\sigma}{R},\qquad B=8D_4+\tfrac{32}{3}G D_3 .
$$

若 $B>0$，可选 $R=((48\sigma+32\sigma^2)/B)^{1/4}$，前提是导路空间允许。在导数界固定时，所得误差为 $O(\sqrt\sigma)$。这里的 $\sigma$ 是每份时长经运动因子与时长标尺归一化后的误差。

这个误差阶有对应的不可分辨实验。取 $a=w/\sqrt2$，$D_4>0$、$0<\sigma<1$、$\ell=(\sigma/(2D_4))^{1/4}$，并令

$$
f_\pm(p+\mathbf x)=1\pm\tfrac{\sigma}{2}
\bigl(1-\cos(\mathbf x\cdot a/\ell)\bigr).
$$

两钟速为正，在 $p$ 处均等于一，一阶导数都为零。四阶导数范数至多为 $D_4$，对任意给定正界 $G,D_3$，只要 $\sigma$ 充分小也满足这两项界。任意导路上的归一化平均与一相差至多 $\sigma$，故整份常数观测记录与两模型都相容。它们的 $Q(w)$ 却分别为 $\pm\sqrt{2D_4\sigma}$。容许读数误差相关时，再增加同类路线也无法改善最坏误差的阶。

返回[六次读数的定义](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-mirror-clock-resolution)。
