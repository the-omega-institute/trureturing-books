# 圆弧体的反射商与固有时

[圆弧体注册与切标架输运](appendix-a-actual-body-transport.md)

## 全局垂直读轴及其反射商 {#ou-actual-body-global-hopf-quotient}

`ARGUED` 在选定的三维圆弧体上写 $q=\cos\theta+\sin\theta(\cos\phi\,i+\sin\phi\,j)$，其中 $0\le\theta\le\pi/2$。垂直单轴报告为
$$
H_k(q)=(\sin(2\theta)\sin\phi,-\sin(2\theta)\cos\phi,\cos(2\theta)).
$$
两尖点的值均与 $\phi$ 无关。此读数把闭弧体边界连续双射到整个单位球。实际反射 $\theta\mapsto\pi/2-\theta$ 只翻转最后一个坐标。弧体度量为 $d\theta^2/2+r(\theta)^2d\phi^2$，径向伸长为 $2\sqrt2$，横向伸长为 $\sin(2\theta)/r(\theta)=2(1+\cos\theta+\sin\theta)$。因此有全局锐弦界
$$
\frac{4\sqrt2}{\pi}\,d_{\rm body}(x,y)
\le |H_k(x)-H_k(y)|
\le 2(1+\sqrt2)\,d_{\rm body}(x,y).
$$
沿正则路径积分并补全两尖点，得到球面报告内禀距离为弧体距离的 $2\sqrt2$ 到 $2(1+\sqrt2)$ 倍。球面弦弧比为 $2/\pi$ 到 $1$。两尖点取到弦界下端，腰部的短角向割线逼近上端。

记 $q=a+bi+cj$。赤道报告 $P(q)=(2ac,-2ab)$ 的值域是闭单位盘，且两点报告相同当且仅当它们属于同一弧体反射类。设两报告为 $u,v$，记 $b_0=|u-v|$。允许反射任一点后，全球面报告的最短弦长 $D$ 由同号的隐坐标给出
$$
D^2=b_0^2+\big(\sqrt{1-|u|^2}-\sqrt{1-|v|^2}\big)^2.
$$
若 $r_0=|u|\ge s_0=|v|$，则 $s_0\ge|r_0-b_0|$。两高度的差至多为 $\sqrt{1-(r_0-b_0)^2}-\sqrt{1-r_0^2}$。由 $x/\sqrt{1-x^2}$ 递增，此式在 $b_0/2\le r_0\le1$ 上递增。取 $r_0=1$ 得锐界 $b_0\le D\le\sqrt{2b_0}$。两赤道点取下界，报告 $(1,0),(1-b_0,0)$ 取上界。

记 $d_I([x],[y])=\min(d_{\rm body}(x,y),d_{\rm body}(x,Iy))$，其中 $I$ 为弧体反射。当赤道报告相差至多 $\delta\le1$ 时，两反射类的最大距离为
$$
\frac{1}{\sqrt2}\arcsin\sqrt{\delta/2}
=\frac{\sqrt{\delta}}{2}+O(\delta^{3/2}).
$$
球面反射商弧长为 $2\arcsin(D/2)$。当 $\delta\le1$ 时，上述两极值报告的弧体代表可取在同一子午线上，取到径向伸长界。因此反射不变的投影精确保留等价类，在腰部的逆连续模为平方根阶。[证明与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304837015)

## 计时反射商的固有时 {#ou-actual-body-quotient-proper-time}

`ARGUED` 取 $c=1$ 单位下的静态直积度规，绝对连续提升 $q$ 的速率满足 $|\dot q|_g\le1$ 几乎处处。在精确、连续的计时报告下，反射商确定该提升的固有时。若 $x$ 为弧体反射 $I$ 的不动点，反射商距离与弧体距离相同。若 $x\ne Ix$，只要 $d_{\rm body}(x,y)<d_{\rm body}(x,Ix)/2$，三角不等式也给出这一相等关系。因此绝对连续提升的度量速率与其商路径的速率几乎处处相同，固有时为沿计时商路径对 $\sqrt{1-|\dot{\pi q}|^2}$ 的积分。

取两个支撑不相交的腰部平滑子午线偏移 $\alpha_1,\alpha_2$，写出 $\theta(t)=\pi/4+\alpha_1(t)\pm\alpha_2(t)$ 两路。两者的端点、全部圆盘计时报告和固有时相同。在两段偏移分别取到非零值 $a_1,a_2$ 的时刻，全报告的重叠分别为 $\cos(2(a_1-a_2))$ 和 $\cos(2(a_1+a_2))$。取小偏移时两者为不同的正值，给出不同的对数钟读数。

圆盘投影也改变了确定性噪声的量级。用腰部静止路径与 $\theta_\delta(t)=\pi/4+a\sin(2\pi m t/L)$ 比较，其中 $a$ 为 $\sqrt\delta$ 的一个小固定倍数，整数 $m$ 的阶为 $a^{-1/4}$。两路有共同的有符号端点和一致有界的 $C^{3,1}$ 范数，而且全过程圆盘报告的差至多为 $2a^2\le\delta$。运动路径的弧体速度平方为 $\dot\theta_\delta^2/2$。其固有时亏损首项是 $\pi^2a^2m^2/(2L)$，阶为 $\delta^{3/4}$。即使连续采样，两路也可以共享同一条含噪报告，迫使最坏误差至少为 $\delta^{3/4}$ 的一个固定倍数。[证明与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304978990)

相对于腰部静止报告，这也是固有时亏损的上界。圆盘计时轨迹与该报告处处相差 $O(\delta)$ 时，有 $|\theta-\pi/4|=O(\sqrt\delta)$，方位偏差为 $O(\delta)$。对有界 $C^{3,1}$ 的坐标差 $f$，单侧四点差分精确再现三次多项式，故 $\|f'\|_\infty\le C(\|f\|_\infty/h+h^3)$。取 $h$ 的阶为 $\|f\|_\infty^{1/4}$，得到径向速度 $O(\delta^{3/8})$、角向速度 $O(\delta^{3/4})$，从而弧体速度平方和固有时总亏损均为 $O(\delta^{3/4})$。[腰部静止报告的上界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305068130)

## 正交接合时钟中的相对反射符号 {#ou-actual-body-right-join-parity}

`ARGUED` 设三点比较的中间点 $B$ 位于腰部，赤道报告为 $p_A,p_B,p_C$，端点 $A,C$ 的非零隐高度大小为 $a,c$。两腿重叠 $u=p_A\cdot p_B$、$v=p_C\cdot p_B$ 由报告给出。记 $w_0=p_A\cdot p_C$，则直达重叠为 $w=w_0\pm ac$，取号取决于两隐高度的相对符号。正重叠对数钟的可加条件为 $w=uv$。若 $|uv-w_0|\ne ac$，两种符号都不满足。若 $|uv-w_0|=ac$，恰有一种符号满足。共同反射保持这个相对符号。

在完整报告坐标中取 $A=(49,10,10)/51$、$B=(1,0,0)$、$C=(49,-10,10)/51$，则登记旋子射线依次为 $61-10i+49j$、$1+j$、$61+10i+49j$。反射 $C$ 得 $41+10i+49j$，赤道报告相同。两腿重叠均为 $49/51$。到 $C$ 的直达重叠为 $2401/2601$，对数钟精确可加。用反射提升时直达重叠为 $2201/2601$，单位对数钟的直达减折行读数为 $\log(2401/2201)$。这里的直角位于报告球。将两条报告切向拉回弧体时，由于两个平方倒伸长不同，实际度量下的内积非零。[有理数重放与证明](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305083357)

连续精确的圆盘轨迹给出隐高度大小，满足 $z^2=1-|P|^2$。对光滑高度的有限阶零点，零点阶数为奇数时恰好改变符号。足够平坦的零点允许光滑反射续接并保持圆盘读数，因而符号仍可不定。若高度在连通区间上解析，则任意两个相容的解析高度满足 $(z_1-z_2)(z_1+z_2)=0$。由解析恒等定理，全程只有一个总符号需要确定。冻结的临界线陈述 [@thm-ou-ch03-imported-rh] 给出非平凡零点 $\rho=1/2+i\gamma$。若模型选取有限个纵标 $\gamma$，用它们作频率制备实三角和，则高度解析，因而适用上述全局符号结论。无限零点律需要另证时间正则性。[精确计时反射商的符号恢复](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7305185516)
