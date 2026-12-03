# 近直角接合的端点与标架读数

在带符号圆球 $S^3$ 上，四个连续路点 $q_0,q_1,q_2,q_3$ 的段长为 $a,b,a$，其中 $a=\pi/3$。记 $m=\cos a=1/2$、$\ell=\sin a=\sqrt3/2$、$t=\cos b$、$s=\sin b$、$\eta=\tan(b/2)/\sqrt3$、$p=\eta^2$。两接合处回指与前行切向的内积为 $\alpha,\beta$，零值表示直角。两种粗化分别以最短弧替换 $012$ 和 $123$，并在 $q_3$ 比较终点切标架输运。 [两种粗化路线](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-two-coarsenings-clock-and-frame)

## 端点与标架读数相同的两种初态 {#ou-corner-near-right-collision}

固定 $\alpha=0$ 与有符号直达重合 $r=q_0\cdot q_3=t$。记两三角形整体输运旋转轴的有向内积为 $\mu$。将外段切向分解到中段测地平面及其正交补，端点等式为

$$
\sqrt{1-\beta^2}\,\mu=t-\lambda\beta,\qquad \lambda=ms/\ell=\eta(1+t).
$$

由球面三角形行列式公式，内积为 $x$ 的接合处所对应的三角形半面积 $A_x$ 满足 $\tan A_x=\eta\sqrt{1-x^2}/(1+\eta x)$。相对单位旋子的标量部分为 $\cos A_0\cos A_\beta+\mu\sin A_0\sin A_\beta$。令 $A=1+pt$、$B=\eta-\eta^2\lambda$，射影标量 $H$ 因而为

$$
H(\beta)=\frac{A+B\beta}{\sqrt{1+p}\sqrt{1+p+2\eta\beta}}.
$$

在高重合带 $0<p\le1/2000$ 上该标量为正，故主旋转角为 $2\arccos H$。将 $H(\beta)=H(0)$ 平方得到非零根

$$
\beta_2=\frac{2A}{B^2}\left(\frac{A\eta}{1+p}-B\right)
       =4\eta\,\frac{(1-2p)(1+4p-3p^2)}{(1+p)^3},
\qquad t=\frac{1-3p}{1+3p}.
$$

两根 $\beta=0,\beta_2$ 均可在带符号球面实现。对第二根，$t>99/100$、$1-t^2>11p$、$1.99\eta<\lambda<2\eta$、$3.9\eta<\beta_2<4.1\eta$ 给出

$$
Q(\beta_2)=1-\beta_2^2-(t-\lambda\beta_2)^2
=(1-t^2)+2t\lambda\beta_2-(1+\lambda^2)\beta_2^2>9p.
$$

取正交单位标架 $q_1,w,e,v$，令 $q_2=tq_1+s w$、$q_0=mq_1+\ell e$。置 $w'=(q_1-tq_2)/s$ 与 $q_3=mq_2+\ell[\beta w'+\sqrt{1-\beta^2}(\mu e+\sqrt{1-\mu^2}v)]$ 即得构造。两种初态有相同的细路段长、直达端点重合与相对标架主旋转角。两项分组重合为 $mt$ 及 $mt+\ell s\beta$。在 $\beta_2$ 处粗路对数钟的差幅为 $K\log(1+\ell s\beta_2/(mt))\sim2Kb^2$。共同单位半径与速率下，粗路 S 弧时间差为 $\arccos(mt)-\arccos(mt+\ell s\beta_2)\sim2b^2/\sqrt3$。精确直角初态的两种差均为零。

冻结 RH 输入下，实际正零点纵坐标 $\gamma$ 给出标定 $b=2\arctan(1/(2\gamma))$。计数 $N(14)=0$ 将它放在上述带内。非零转角内积的绝对值渐近于 $2/(\sqrt3\,\gamma)$，原始投影切向残差渐近于 $\gamma^{-2}$。固定首角和端点重合后，直角初态处的标量导数为 $-\eta(1-t)(1-2p)/[3(1+p)^2]$。由 $H$ 与由主旋转角反演的局部增益分别渐近于 $12\sqrt3\,\gamma^3$ 与 $3\gamma$。 [@thm-ou-ch03-imported-rh]

## 登记中段的原生障碍 {#ou-corner-near-right-native-exclusion}

四个状态为 $PV,V,Y,GY$，其中 $V=LY$，中段逆动作 $L$ 来自一个登记门，外段 $P=mI+\ell J$、$G=mI+\ell K$ 取生成群中的 16 个常锐动作。记 $V\bar Y=t+sn$。首角精确正交给出 $V\cdot JY=0$，次角内积为 $\beta=V\cdot KY/s$。 [原生双角动作模型](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-native-two-corner-transport-resolution)

若同侧左乘的有符号体对角轴为 $j,k$，端点重合为 $(m^2+\ell^2j\cdot k)t+m\ell s\beta-\ell^2s\,n\cdot(j\times k)$。四元数共轭给出另一同侧情形。若轴不同，则 $j\cdot k\le1/3$，首项相对 $r=t$ 缺少至少 $t/2>49/100$。两个修正项的总模小于 $1/8$。因此同侧时轴必须相同，并有 $\beta=0$。

异侧时取 $J=\mathcal L_j$、$K=\mathcal R_k$ 与 $\widetilde k=Yk\bar Y$。记 $L$ 两因子的体对角为 $u,v$，并置 $d=Yv\bar Y$。中段等式给出 $u\cdot n=\eta$、$d\cdot n=-\eta$，以及在 $n^\perp$ 面从 $u$ 的投影到 $d$ 的投影旋转 $-b$。其中 $u\cdot d=(4t-1)/3$ 与 $sn=m\ell(u-d)-\ell^2u\times d$ 给出投影单位向量的内积 $t$ 与负向正弦。首角条件给出 $j\cdot n=0$。置 $\xi=j\cdot u=\pm1/3$、$C=u\cdot(n\times j)$，则 $|C|=\sqrt{8/9-p}$。若 $\widetilde k$ 在 $j,n\times j,n$ 中的坐标为 $(k_1,k_2,\beta)$，端点条件给出 $X=tk_1-sk_2=t-\lambda\beta$。记 $Y_0=sk_1+tk_2$，则 $Y_0^2=Q(\beta)$，且

$$
\widetilde k\cdot d=\xi X+CY_0-\eta\beta.
$$

在 $\beta_2$ 处有 $9p<Q(\beta_2)<29p$ 及 $|\xi(X-1)-\eta\beta_2|<9p$。故该内积与 $\xi$ 的偏差绝对值大于 $5\eta/2$ 且小于 $1/6$。原生内积 $k\cdot v$ 属于 $\{-1,-1/3,1/3,1\}$，排除非零根。因而在 $\alpha=0$、$r=t$ 且标架读数满足 $H=H(0)$ 时，原生路线在所给带内也有正交次角。

## 直达终点切向的输运 {#ou-corner-near-right-direct-tangent}

令 $d_*=(q_0-rq_3)/\sqrt{1-r^2}$，记相对终点切空间旋转为 $R_*$。为计算 $J_*=d_*\cdot R_*d_*$，沿直达弦分成两个三角形。三角形 $013$ 与 $023$ 的法向均在终点切空间中垂直 $d_*$，故仅相对旋子中两轴项的叉积向 $d_*$ 贡献向量分量。记 $g_{ij}=q_i\cdot q_j$、$W_i=\|q_0\wedge q_i\wedge q_3\|$，半面积的正弦为 $W_i/\sqrt{2(1+r)(1+g_{0i})(1+g_{i3})}$。轴行列式的绝对值为 $|\det(q_0,q_1,q_2,q_3)|\sqrt{1-r^2}/(W_1W_2)$。所以旋子向量沿直达切向的分量平方 $Z$ 满足

$$
Z(\beta)=\frac{(1-m)^2(1-t)^2Q(\beta)}
 {4(1+mt)(1+mt+\ell s\beta)},\qquad J_*=2H^2-1+2Z.
$$

在 $\beta_2>4\eta(1-2p)>2t\lambda$ 处，$Q$ 减小而分母增加，故 $Z(\beta_2)<Z(0)$。展开得 $Z(0)\sim12p^3$ 与 $Z(0)-Z(\beta_2)\sim288p^4$。于是 $J_*$ 的差渐近于 $1/(36\gamma^8)$，单位旋转轴沿直达切向的绝对分量差渐近于 $1/(2\sqrt3\,\gamma^3)$。对齐带符号端点后，两种读数仍分别区分两种初态。

在所给带内固定腿长 $(\pi/3,b,\pi/3)$，并保持 $\alpha=0$ 与 $r=t$，可行区间为 $Q(\beta)\ge0$。恒等旋转处的读数为 $H^2=1$ 与 $Z=0$。置 $D=1+p$、$w=D+2\eta\beta$ 与 $\sigma=2\eta A/B-D$。对 $k_H=B^2/(4pD)$ 有 $H^2/k_H=w+2\sigma+\sigma^2/w$。对 $k_Z=(1-m)^2(1-t)^2D/[4(1+mt)^2]$ 有 $Z/k_Z=Q(\beta)/w=a_Zw+b_Z+c_Z/w$，其中 $a_Z,b_Z,c_Z$ 依次是二次式 $Q((w-D)/(2\eta))$ 的二次、一次和常数系数。同一 $H$ 的不同 $w_1,w_2$ 必满足 $w_1w_2=\sigma^2$，其 $Z$ 差为 $k_Z(w_2-w_1)(a_Z-c_Z/\sigma^2)$。已构造的 $0,\beta_2$ 对保证最后因子非零。

因此关于 $w,1/w$ 的两个线性等式可恢复 $\beta$。求 $w$ 时分母为 $c_Z-a_Z\sigma^2\sim36p$，由所构造对的 $w$ 差 $2\eta\beta_2\sim8p$ 得出。用 $k_H\sim1/4$、$k_Z\sim p^2$ 与 $c_Z\sim-1/(4p)$，从 $H^2$ 和 $Z$ 仿射求 $\beta$ 的系数绝对值分别渐近于 $1/(72p^{5/2})$ 和 $1/(72p^{7/2})$。它们量化这两个输入各自的加性读数误差放大。 [输运、时钟与反演复算](../replay/two-coarsenings-clock-and-frame.py)

## 端点与标架联合误差下的原生稳定性 {#ou-corner-near-right-native-stability}

保持登记中段逆动作、常锐原生外段与精确正交首角。在固定 $t$ 下，$r$ 是真实有符号端点重合，$H^2$ 是真实射影标架标量的平方。记 $\rho=r-t$、$D=1+p$ 及 $H_0=A/D$。设 $0<p\le1/2000$、$|\rho|\le p/64$ 与 $|H^2-H_0^2|\le p^2/64$。两外段动作必相同，次角精确正交。中间估计为

$$
|\beta|\le \frac{|H^2-H_0^2|+5p|\rho|}{p\eta}.
$$

一般 $r$ 的标量分子增加 $4p\rho/3$，故 $|H^2-H_t(\beta)^2|\le5p|\rho|$，其中 $H_t$ 为 $r=t$ 的连续公式。其分母大于 $9/10$，两个标量的绝对值均小于 $11/10$。在 $r=t$，精确差值分解为

$$
H_t(\beta)^2-H_0^2=\frac{B^2\beta(\beta-\beta_2)}{D(D+2\eta\beta)}.
$$

有理式给出 $B^2/[D(D+2\eta\beta)]>(9/10)p$ 与 $399/100<\beta_2/\eta\le4$。若 $\beta/\eta\ge2$，两条读数带推出 $|\beta/\eta-\beta_2/\eta|<[(1+5)/64]/[(9/10)2]$，从而 $31/8<\beta/\eta<33/8$。

原生体对角约束排除后一个区间。同侧不同轴仍使端点比 $t$ 至少低 $t/2-1/8>1/3$，同轴则次角也正交。异侧时记 $t'=t+4\rho/3$、$X=t'-\lambda\beta$ 与 $Y_0^2=1-\beta^2-X^2$。上述带给出 $10p<1-t'^2<13p$、$15p<2t'\lambda\beta<17p$ 及 $(1+\lambda^2)\beta^2<18p$，故 $7p<Y_0^2<30p$。沿用 $\xi,C$，有 $|CY_0|>2.4\eta$，而 $|\xi(X-1)-\eta\beta|<9p$。原生内积 $\widetilde k\cdot d=\xi X+CY_0-\eta\beta$ 将与 $\xi$ 有非零且小于 $1/6$ 的偏差。可取内积值的间隔至少为 $2/3$，故此情形不可能。

因此 $\beta/\eta<2$，即 $|\beta-\beta_2|>(19/10)\eta$。代入分解式得到所示估计，进而有 $|\beta|\le3\eta/32$。在该小区间，同一异侧等式给出 $9p<Y_0^2<14p$，因为交叉项的绝对值以 $4(3/32)p$ 为上界，二次项以 $(1+4p)(3/32)^2p$ 为上界。还有 $|\xi(X-1)-\eta\beta|<3p$ 与 $|CY_0|>2\eta$。末轴内积到 $\xi$ 的距离再次为正且小于 $1/6$，仅余同侧同轴动作，故 $\beta=0$。

若观测端点与标架标量平方为 $\widehat r,\widehat F$，相应误差界为 $\varepsilon_r,\varepsilon_F$，则 $|\widehat r-t|+\varepsilon_r\le p/64$ 与 $|\widehat F-H_0^2|+\varepsilon_F\le p^2/64$ 足以保证假设成立。在同一 RH 标定下，中间估计中的标架平方系数为 $\gamma^3$ 阶，端点系数为 $\gamma$ 阶。主旋转角在名义值的 $O(p)$ 邻域时，由 $H^2=(1+\cos\Theta)/2$，标量平方的变差至多为角误差乘 $p$ 再乘常数，故角度输入的系数亦为 $\gamma$ 阶。 [有理界与稳定性复算](../replay/two-coarsenings-clock-and-frame.py)

## 允许首角误差 {#ou-corner-near-right-first-corner-error}

在同一原生模型中，允许真实首角 $|\alpha|\le\eta/1024$，并对真实端点与标架标量平方保持 $|\rho|\le p/64$ 和 $|H^2-H_0^2|\le p^2/64$。两外段动作必相同，故精确有 $\beta=-\alpha$。中间估计为

$$
|\beta|\le\frac{|H^2-H_0^2|+5p|\rho|+55\eta^3|\alpha|}{p\eta}.
$$

连续格拉姆关系给出 $U=t+4\rho/3-\lambda(\alpha+\beta)+t\alpha\beta$ 与 $U^2\le(1-\alpha^2)(1-\beta^2)$。误差带蕴涵 $U>1-(13/2)p-(5/2)\eta|\beta|>0$，故 $\beta^2<13p+5\eta|\beta|$、$|\beta|<7\eta$。

相对精确正交首角，标量的分子为 $A+4p\rho/3+B(\alpha+\beta)+p(1+t)\alpha\beta$，分母为 $\sqrt{D+2\eta\alpha}\sqrt{D+2\eta\beta}$。对 $0$ 与 $\alpha$ 之间的首输入 $x$ 求导，导数分子为

$$
BD-\eta A-\tfrac43\eta p\rho+\eta B(x-\beta)+p(1+t)(D+\eta x)\beta,
$$

分母为 $(D+2\eta x)^{3/2}\sqrt{D+2\eta\beta}$，大于 $0.99$。分子各项总模小于 $24\eta^3$，标量绝对值小于 $1.1$。故从 $x=0$ 到 $x=\alpha$，标量平方的改变量至多为 $55\eta^3|\alpha|$。与上面的端点误差界及标量平方分解合用得

$$
\frac{B^2|\beta|\,|\beta-\beta_2|}{D(D+2\eta\beta)}
\le |H^2-H_0^2|+5p|\rho|+55\eta^3|\alpha|.
$$

若 $\beta/\eta\ge2$，由 $[(6/64)+(55/1024)]/[(9/10)2]<9/100$，右侧迫使 $31/8<\beta/\eta<33/8$。同侧不同外轴仍给 $r<t-1/3$，即在同侧估计的 $m\ell s|\beta|$ 一项改用 $|\alpha|+|\beta|$。同轴给出 $\beta=-\alpha$。

异侧使用 $j\cdot n=-\alpha$ 与 $j_0=(j+\alpha n)/\sqrt{1-\alpha^2}$。平行体对角轴满足 $|j\cdot n|=\eta$，在首角容差带之外，故 $\xi=j\cdot u=\pm1/3$。把投影内积中的 $\xi$ 改为 $\xi'=(\xi+\alpha\eta)/\sqrt{1-\alpha^2}$，并令 $C'=u\cdot(n\times j_0)$。此时 $X=U/\sqrt{1-\alpha^2}$、$Y_0^2=1-\beta^2-X^2$。在第二根的区间内，$|X-(t+4\rho/3-\lambda\beta)|<p/128$、$|\xi'-\xi|<p/1000$。于是 $6p<Y_0^2<31p$、$|C'Y_0|>2.3\eta$，且 $|\xi'X-\xi-\eta\beta|<10p$。所需内积 $\xi'X+C'Y_0-\eta\beta$ 将与 $\xi$ 有非零且小于 $1/6$ 的距离，排除所有允许的原生取值。因而 $|\beta-\beta_2|>(19/10)\eta$，得到所示误差界。

该界给出 $|\beta|\le151\eta/1024<3\eta/20$。在较小区间内，同一首角修正仍给 $|X-(t+4\rho/3-\lambda\beta)|<p/128$。由 $|\beta|<3\eta/20$，$1-\beta^2-(t+4\rho/3-\lambda\beta)^2$ 中的交叉项绝对值至多为 $3p/5$，二次项至多为 $(1+4p)(3/20)^2p$。故 $9p<Y_0^2<14p$，同时 $|\xi'X-\xi-\eta\beta|<3p$ 与 $|C'Y_0|>2\eta$。末轴内积到 $\xi$ 的距离再次为正且小于 $1/6$。只余同侧同轴动作，故 $\beta=-\alpha$。真实容差带得到证实后，该精确关系对首角测量误差的绝对值增益为一。 [三项原生误差复算](../replay/two-coarsenings-clock-and-frame.py)

## 连续外弧加宽时的根合并 {#ou-corner-continuous-outer-angle-transition}

允许等长锐角外段 $a,a$，其中 $m=\cos a\in(0,3/4]$，首角精确正交，直达重合仍为 $r=t=\cos b$。这项计算记 $\ell=\sin a$、$x=\tan(b/2)$、$q=\sqrt{(1-m)/(1+m)}$、$\eta=qx$、$p=\eta^2$、$D=1+p$ 与 $\lambda=m\sin b/\ell$。相对主旋转仍有正半角余弦 $H$，满足

$$
H(\beta)=\frac{A+B\beta}{\sqrt D\sqrt{D+2\eta\beta}},
\qquad A=1+pt,\qquad B=\frac{\eta(1+mt)}{1+m}.
$$

轴关系为 $\sqrt{1-\beta^2}\mu=t-\lambda\beta$。由 $A\eta-BD=\eta(1-t)(m-p)/(1+m)$，标量平方的差精确为

$$
H(\beta)^2-H(0)^2=\frac{B^2\beta(\beta-\beta_2)}{D(D+2\eta\beta)},
\qquad
\beta_2=\frac{2A(1-t)(m-p)(1+m)}{\eta(1+mt)^2D}.
$$

为给出一致界，置 $y=x^2$、$d=(1-m)/(1+m)$，并写成

$$
S=\frac{1+(2+d)y+y^2-dy^3}{(1+dy)^3},
\qquad \beta_2=\frac{4x(m-p)S}{\ell(1+y)},\qquad 2\lambda=\frac{4xm}{\ell(1+y)}.
$$

$S$ 的分子减分母为 $2(1-d)y+(1-3d^2)y^2-(d+d^3)y^3$，故在 $x\le1/28$ 时有 $|S-1|<3y$。用 $\ell>33/50$ 得 $|\beta_2-2\lambda|<20x^3$、$|\lambda|<2.3x$ 与 $|\beta_2|<5x$。于是 $Q(\beta_2)=1-\beta_2^2-(t-\lambda\beta_2)^2$ 与 $1-t^2$ 的差小于 $279x^4$，再由 $1-t^2>3.98x^2$ 得 $Q(\beta_2)>3.6x^2$。因此在所给外段与中段带内，第二初态可在连续带符号球面实现。由 $N(14)=0$，实际正零点的共同 Cayley 标定均在此带内。 [@thm-ou-ch03-imported-rh]

第二根取 $m-p$ 的符号，并恰在下值与零根合并

$$
m_*=\frac{\sqrt{(1+x^2)^2+4x^2}-(1+x^2)}2=x^2-2x^4+O(x^6),
$$

由 $m(1+m)=x^2(1-m)$ 得出。在所给带上一致有 $\beta_2=4x(m-p)[1+O(x^2)]/\ell$。对固定的 $\nu>-1$、$\nu\ne0$，取 $m=(1+\nu)x^2$ 得两根距离 $4|\nu|x^3[1+O(x^2)]$。两个分组重合之差为 $\ell\sin b\,\beta_2=8x^2(m-p)[1+O(x^2)]$。单位速率下两条粗路 S 弧时间的有符号差等于此量除以 $\ell$，相对误差为 $O(x^2)$。固定 $m>0$ 时差的绝对值为 $x^2$ 阶，按上述尺度改变 $m$ 时为 $x^4$ 阶。

在 $m=p$ 处，令 $h=H(\beta)^2-H(0)^2$。固定 $x$，当 $h>0$ 足够小时，两条局部反演分支满足 $|\beta_\pm|=(1+x^2)\sqrt{h/p}+O_x(h)$。由二次方程 $B^2\beta^2=hD(D+2\eta\beta)$ 可得两分支绝对值之差为 $2D\eta h/B^2$。又因 $H(0)=(1-p^2)/(1+p^2)$ 且 $dH^2/d\Theta=-\sin\Theta/2$，有 $\Theta(0)-\Theta(\beta)=\frac{1-p}{2(1+p)}\beta^2+O_x(|\beta|^3)$。两分支各自的角度反演系数为 $\sqrt{2(1+p)/(1-p)}$，取局部极限后再令 $x\to0$，此系数趋于 $\sqrt2$。 [根合并与可行性复算](../replay/two-coarsenings-clock-and-frame.py)
