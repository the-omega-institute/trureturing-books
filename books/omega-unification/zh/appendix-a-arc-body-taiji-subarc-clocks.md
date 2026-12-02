# 太极子弧的输运与时钟

## 太极子弧的霍普夫相位与超长 {#ou-taiji-subarc-holonomy-excess-details}

`ARGUED` 采用单位 $S^3$ 的定轴霍普夫联络与[太极 S 分界弧](https://github.com/the-omega-institute/trureturing-books/blob/5dece6a073cb842917b01ebe3283a73e0125280c/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)。在图册 $z=2u-1+2iw$ 中，上半弧满足 $|z|^2+\operatorname{Re}z=0$。逆立体投影把它送到余纬 $b=\pi/4$ 的小圆。若用 Cayley 标定，经典 RH [@thm-ou-ch03-imported-rh] 通过 $|(\rho-1)/\rho|=1$ 给出单位图册尺度。

一般取余纬 $0<b<\pi/2$、半经度跨度 $0<d<\pi/2$ 的小圆子弧。记 $c=\cos b$、$s=\sin b$。沿较短大圆弧返回并闭合，返回弧所在过球心的平面给出经度 $\varphi$ 处的余纬 $\tan b_g(\varphi)=\tan b\cos d/\cos\varphi$。按图册定向，霍普夫曲率为单位立体角形式的一半。顺时针绕行时，水平提升给出正相位 $\Phi$。以半径 $r$ 的圆球底空间度量路径长度，单位 $S^3$ 的黎曼浸没有 $r=1/2$。于是

$$
\Phi=\arctan(c\tan d)-cd,\qquad
\Delta=2r\bigl(sd-\arcsin(s\sin d)\bigr),
$$

其中 $\Delta$ 为小圆弧比返回弧多出的长度。两弧之间积分曲率得 $\Phi=\tfrac12\int_{-d}^d(\cos b_g-c)\,d\varphi$。以 $\sin\varphi$ 换元，第一项为 $\arcsin(\sin d/\sqrt{1+\tan^2 b\cos^2d})=\arctan(c\tan d)$。端点单位方向的点积为 $1-2s^2\sin^2 d$，故较短返回弧长为 $2r\arcsin(s\sin d)$。

记 $A=\sqrt{1-s^2\sin^2 d}$，导数比为 $\Phi'/\Delta'=\frac{s}{2rc}(1+\cos d/A)$。其中 $\cos d/A$ 的导数为 $-c^2\sin d/A^3<0$。两读数在 $d=0$ 都为零，且 $\Delta'>0$，故 $\Phi/\Delta$ 是递减导数比关于 $\Delta'$ 的加权平均。从 $\tan b/r$ 到 $(\pi/2)(1-c)/(2r((\pi/2)s-b))$，该比值严格递减。$d$ 趋零时，两项均按三次消失，$\Phi=cs^2d^3/3+O(d^5)$、$\Delta=rsc^2d^3/3+O(d^5)$。

取 S 分界弧端点 $(u,w)=(1/8,\sqrt3/8)$ 与 $(3/8,\sqrt3/8)$。其底空间单位方向点积为 $27/35$，故 $\tan d=2\sqrt6/9$。相位为 $\arctan(2\sqrt3/9)-\arctan(2\sqrt6/9)/\sqrt2$，区间积分将其夹在 $0.0149430072310882017639$ 与 $0.0149430072310882017641$ 弧度之间。反向绕行使相位变号。在以圆球底空间为空间的静态积度量下，若两路共同速度为 $0<v<1$，则坐标时与固有时之差的大小分别为 $\Delta/v$ 与 $\sqrt{1-v^2}\Delta/v$。这些弧长采用底空间的圆度量。此处若使用平面零 $\pi$ 弧长钟，需要换算度量。

### 由相位和弧长差恢复 Cayley 尺度 {#ou-taiji-cayley-phase-length-inverse}

`ARGUED` 在太极上半弧取 $z=R(e^{i\theta}-1)/2$，其中 $R>0$。圆方程 $|z|^2+R\operatorname{Re}z=0$ 经逆立体投影变成 $N_i+R N_k=1$，这里 $N_i=(1-|z|^2)/(1+|z|^2)$、$N_k=-2\operatorname{Re}z/(1+|z|^2)$。因此余纬满足 $\tan b=R$。圆球半径为 $r$ 时，弧长倍率是 $8rR/[2+R^2(1-\cos\theta)]$，从接合点起算的经度是 $2\arctan(\sqrt{1+R^2}\tan(\theta/2))$，连续延拓到终点取 $\pi$。

取经度半跨 $0<d<\pi/2$ 的子弧，读取正向相位 $\Phi$ 与弧长差 $\Delta$。记 $c=\cos b$、$s=\sin b$、$u=\sin d$、$w=\cos d$、$A=\sqrt{1-s^2u^2}$。子弧公式给出

$$
\Phi_b=s(d-uw/A^2),\quad \Phi_d=cs^2u^2/A^2,\quad
\Delta_b=2rc(d-u/A),\quad \Delta_d=2rs(1-w/A).
$$

用 $A^2-w^2=c^2u^2$ 化简得

$$
\det D_{b,d}(\Phi,\Delta)=2rs^2(1-w/A)(u-dw)/A>0.
$$

其中 $A>w$。又因 $(\sin d-d\cos d)'=d\sin d$，有 $u-dw>0$。固定 $\Delta>0$ 后，可行余纬满足 $E(b)>\Delta$，其中 $E(b)=2r((\pi/2)\sin b-b)$。严格凹性使可行集为区间。沿该区间的相位导数为 $s(u-dw)/A>0$。因此 $R=\tan b$ 与 $d$ 都由读数唯一确定。绕轴转动保持这两个读数，允许子弧沿小圆移位。

$E$ 在 $\arccos(2/\pi)$ 处最大。低于最大值时，记 $b_-<b_+$ 为 $E(b)=\Delta$ 的两根。固定该弧长差的相位取值区间以 $(\pi/2)(1-\cos b_\pm)$ 为开端点，对应 $d$ 趋于 $\pi/2$。这给出开子弧反演的精确存在条件。

小弧反演的分辨率降低。固定弧长差有 $b_\Phi=A/[s(u-dw)]$，固定相位有 $b_\Delta=-(A+w)/[2rc(u-dw)]$，在内部余纬均为 $d^{-3}$ 阶。若两项绝对误差各至多 $\xi$，且 $\xi$ 至多为 $\Delta$ 的固定小倍数，则内部紧余纬区间上的锐尺度误差为 $\xi/d^3$ 阶。固定弧长差时相位导数与 $\Delta$ 同阶，固定余纬时相位对 $\Delta$ 的导数有界。先比较共同弧长差，再比较共同余纬，即得上界。保持弧长差、变动余纬可使两相位相差至多 $2\xi$，同时尺度相隔 $\xi/d^3$ 阶。共同中点报告给出下界。直接使用弧长之比还有 $d^2$ 阶有限跨度偏差，具体为 $\Phi/\Delta=(R/r)(1-3c^2d^2/20+O(d^4))$。

对已知高度 $\gamma>0$ 的 $\rho=\sigma+i\gamma$，Cayley 尺度满足 $R^2-1=(1-2\sigma)/(\sigma^2+\gamma^2)$。它在 $\sigma\in[0,1]$ 上严格递减，经典 RH 输入给出 $R=1$。固定高度扰动图册尺度时，反演在 $R=1$ 处的导数为 $-(\gamma^2+1/4)$。故在临界带中央附近恢复实部，局部误差增益为 $(\gamma^2+1/4)d^{-3}$ 阶。 [钉版 Cayley 范数判据](https://github.com/the-omega-institute/trureturing/blob/ec34dca18974c7ccc035a1a2d59d6051dbe6948b/D5/S3/Midline/CayleyCriticalLine.lean)

### 平面钟与圆球钟的同到达比较 {#ou-taiji-planar-round-clock-details}

`ARGUED` 以 $(u,w)=(1+\cos\theta,\sin\theta)/4$ 参数化 S 分界弧的上半段，其中 $0\le\theta\le\pi$。在图册 $z=(e^{i\theta}-1)/2$ 中，平面弧长微元为 $d\ell_P=d\theta/4$。在半径 $r$ 的圆球底空间，立体投影给出 $d\ell_B=2r|dz|/(1+|z|^2)$。精确换算与小圆上递增的经度分别为

$$
\frac{d\ell_B}{d\ell_P}=\frac{8r}{3-\cos\theta},
\qquad \varphi(\theta)=2\arctan\!\left(\sqrt2\tan\frac{\theta}{2}\right),
$$

且由连续性取 $\varphi(\pi)=\pi$。倍率从 $4r$ 降至 $2r$。单位 $S^3$ 黎曼浸没取 $r=1/2$。圆球恒速使 $\varphi$ 随钟时线性变化。若平面速度恒为 $v_P>0$，则圆球速度为 $V(\theta)=8rv_P/(3-\cos\theta)$。

取静态积度量 $-dt^2+g_B$ 下的固有时泛函，其中 $g_B$ 为圆球空间度量，光速为 $1$。小圆路线保持平面恒速，且圆球速度始终小于 $1$。另一旅者走同端点的较短大圆弧，以恒定圆球速度在同一坐标时刻 $T$ 到达。记两路圆球弧长为 $L_a,L_g$。小圆路的平均速度为 $L_a/T$，且 $L_g<L_a$。由 $g(v)=\sqrt{1-v^2}$ 的凹性与严格递减性，

$$
\tau_a/T=\mathbb E g(V)\le g(L_a/T)<g(L_g/T)=\tau_g/T.
$$

对上半弧内部的平面对称区间 $[\theta_0-\eta,\theta_0+\eta]$，记 $\omega=4v_P$、$V_0=V(\theta_0)<1$、$C=r\varphi'(\theta_0)^3/(6\sqrt2)$。于是 $T=2\eta/\omega$，子弧公式给出 $L_a-L_g=C\eta^3+O(\eta^5)$。按 $\theta$ 均匀平均，有 $\operatorname{Var}V=V'(\theta_0)^2\eta^2/3+O(\eta^4)$。在平均速度处展开 $g$，用到 $g'=-v/\sqrt{1-v^2}$、$g''=-(1-v^2)^{-3/2}$。对称区间的平均展开只有偶次项，故固定 $V_0<1$ 时，

$$
\tau_g-\tau_a
=\left(\frac{V_0C}{\sqrt{1-V_0^2}}
+\frac{V'(\theta_0)^2}{3\omega(1-V_0^2)^{3/2}}\right)\eta^3+O(\eta^5).
$$

首项来自大圆路缩短的弧长。第二项来自平面恒速制备所引起的圆球速度变化。

有限子弧也可分开计算两项。令 $\mu=L_a/T$、$v_g=L_g/T$、$\Delta=L_a-L_g$、$\sigma^2=\operatorname{Var}V$、$m=\min V$、$M=\max V$。于是

$$
\tau_g-\tau_a=\Delta\,\frac{\mu+v_g}{g(\mu)+g(v_g)}+D,\qquad
\frac{T\sigma^2}{2(1-m^2)^{3/2}}\le D\le\frac{T\sigma^2}{2(1-M^2)^{3/2}} .
$$

这里 $D=T[g(\mu)-\mathbb E g(V)]$。在 $\mu$ 处使用带积分余项的泰勒公式，以 $-g''$ 在 $[m,M]$ 的最小值和最大值夹住凹性损失。有限区间 $[\theta_a,\theta_b]$ 上的二阶矩可由 $\bigl(\sin\theta/(3-\cos\theta)\bigr)'=8/(3-\cos\theta)^2-3/(3-\cos\theta)$ 求得。上半弧内部的两项贡献均为正。

### 原生门词与平面钟 {#ou-taiji-gate-planar-clock-details}

`ARGUED` 取有向霍普夫商 $\pi_i(q)=qi\bar q$ 与 64 个双侧门 $H(q)=aq\bar b$，左右旋子各自取八个卦旋子之一。固定门词仍有同样形式，$a,b$ 为相应的有序乘积。霍普夫商的输出为 $\operatorname{Ad}_a(q\bar b i b\bar q)$。它在每条右纤维 $qS^1_i$ 上为常数，当且仅当 $\bar b i b=\epsilon i$，其中 $\epsilon=\pm1$。下降后的映射为 $G(N)=\epsilon\operatorname{Ad}_a N$，保持圆球弧长。对联络 $A_i=\langle i,q^{-1}dq\rangle$，有 $H^*A_i=\epsilon A_i$，故输运后的水平闭环相位乘以 $\epsilon$，按 $2\pi$ 取模。 [原生双侧卦门 §38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/5dece6a073cb842917b01ebe3283a73e0125280c/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

八个卦旋子的共轭作用是 $A_4$ 中对角子群 $V_4$ 的两个非平凡陪集。右侧两因子的乘积落入 $V_4$，当且仅当两个陪集不同。四个对角作用各有八种有序实现。单个原生门都无法下降到定轴商。4096 个有序两步门词中有 2048 个下降，$\epsilon=+1$ 与 $\epsilon=-1$ 各占一半。 [同纤维门深实验](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7292753389)

单位平面图册的无穷远极点为 $P=-i$，其中 $z=0$ 提升为 $q=1$。立体投影度量给出 $d\ell_B=2r(1-P\cdot N)d\ell_P$。对已下降门词，避开图册极点后，路径对应点的平面速率乘以 $(1-P\cdot N)/(1-(G^{-1}P)\cdot N)$。太极小圆任一开弧上的向量张成 $\mathbb R^3$。向量之差张成圆平面，且该平面偏离球心。故开弧上保持平面速率的充要条件为 $GP=P$。对每个可下降的右侧有序乘积，$V_4$ 中恰有两个元素给出所需的 $\operatorname{Ad}_a i$ 符号，各有八种有序实现。两个条件同时成立的有序门词共 $512$ 个。

传输极点 $Q=G^{-1}P$ 取六个有向坐标轴之一。选截面 $q=(1+jz)/\sqrt{1+|z|^2}$ 与坐标轴 $(i,-j,k)$。取 $\tan(\theta_A/2)=2/3$、$\tan(\theta_B/2)=1/2$，两处的底空间方向分别是 $(9,12,8)/17$ 与 $(2,2,1)/3$。按极点顺序 $(+i,-i,-j,+j,+k,-k)$，速率倍率为

$$
u_A=(26/8,1,26/5,26/29,26/9,26/25),\qquad
u_B=(5,1,5,1,5/2,5/4).
$$

$\theta_A$ 处的一次已校准速率读数以至少 $1/25$ 的间隔分开六个极点。两处倍率之比具有同样的最小间隔，并消去共同正增益。若未知增益有下界 $g_0>0$，读数对的两个倍率向量 $u,v$ 各生成一条半射线。它们的最大范数距离为 $g_0|u_1v_2-u_2v_1|/\min(u_1+u_2,v_1+v_2)$。同时缩小两增益直至其中一个达到 $g_0$。把坐标和更大的向量固定在 $g_0$，另一个增益调至两坐标误差等大反号。若固定坐标和较小的一侧，则两个增益都取 $g_0$ 时最佳。六种极点中最近的是 $+j,-k$，距离为 $117g_0/2750$，故逐项速度的锐加性误差半径为 $117g_0/5500$。达到等号时，共同中点产生歧义。

对固定门，跟踪目标轴 $i'=bi\bar b$ 得 $\pi_{i'}(H(q))=\operatorname{Ad}_a\pi_i(q)$，并保持相应水平空间。若因子随时间变化，对 $aqb^{-1}$ 求导会给联络读数添上 $\langle\pi_i(q),a^{-1}\dot a\rangle-\langle i,b^{-1}\dot b\rangle$。比较动态输运时，门词还需配合插值路径。

### 用一次太极方向读数恢复下降后的门作用 {#ou-taiji-gate-action-direction-inverse-details}

`ARGUED` 经固定霍普夫轴下降的两步门词诱导 24 个映射 $G=\epsilon A$，其中 $\epsilon=\pm1$，$A$ 属于四面体旋转群 $A_4$。它们由三种循环坐标置换与任意坐标换号组成。八个对角映射各有 128 种有序实现，其余十六个各有 64 种。

读取相位符号和传输极点之前，先在太极上半弧固定所有候选极点共用的方向探针 $N$。对已校准的闭合子弧，读相位符号可得 $\epsilon$。平面速率曲线给出 $Q=G^{-1}P$，其中 $P=-i$ 为图册极点。每个 $(\epsilon,Q)$ 留下两个映射。其输出相对变换为绕 $P$ 半转，因为四面体旋转群中固定有向坐标轴的稳定子有两个元素。在所选 $N$ 处读有向像，两候选的距离为 $2\sqrt{1-(Q\cdot N)^2}$。以 $(i,-j,k)$ 为坐标轴，单位太极上半弧满足 $N=(x,y,z)$、$x+z=1$、$y=\sqrt{2xz}$。三坐标最大绝对值的最小值为 $2/3$，例如已用作第二次速率读数的 $N=(2,2,1)/3$。相应方向报告的锐欧氏误差半径为 $\sqrt5/3$。

只给定 $Q$ 时，四候选可独立翻转两个横向输出坐标。对 $N$，遍历所有极点的最小分离为 $2\min(x,y,z)$。最优半径为 $1/2$，在 $(1/2,1/\sqrt2,1/2)$ 达到。只用一次有向读数且没有已知钟读数时，24 个作用的最小分离为

$$
\min\!\left(2\min(x,y,z),\sqrt{(x-y)^2+(y-z)^2+(z-x)^2}\right).
$$

第一项来自同一置换内换号。不同循环置换之间，令符号对齐可使内积最大，得到第二项。令 $a=\min(x,z)$。第一项按 $2a$ 增大，第二项 $\sqrt{3-(1+\sqrt{2a(1-a)})^2}$ 递减。两者唯一的交点给出最优半径 $a_*\approx0.282942$，其中 $a_*\in(0,1/2)$ 满足

$$
a_*^4+2a_*^3+a_*^2-4a_*+1=0.
$$

误差严格小于各半径时可正确恢复。达到等号时，最近候选的中点产生歧义。这里恢复的是诱导底空间映射，同一映射可由多个有序门词实现。

商去像的整体符号会识别 $G$ 与 $-G$。十二个商作用在原始欧氏符号商上具有相同的锐单探针半径。同一置换内，单坐标换号的符号商距离是该坐标绝对值与另两个分量范数的较小者乘二。不同置换间的最大绝对内积仍由对齐符号取得。非零有向相位可区分最后的反足选择。若未知图像正增益的下界为 $g_0$，上述原始误差半径乘以 $g_0$，因为两个单位中心满足 $\|gu-hv\|^2=(g-h)^2+2gh(1-u\cdot v)\ge g_0^2\|u-v\|^2$，等号由 $g=h=g_0$ 取得。
