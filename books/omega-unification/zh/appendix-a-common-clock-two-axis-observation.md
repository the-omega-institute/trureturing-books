# 等时切向返回的观察不变量

## 同一组标量时钟下的两根输运轴

在登记腰点令单位法向为 $N_0$，定向正交切标架为 $(e_0,e_1,e_2)$，其中 $e_0$ 是子午方向。使用与 $(e_1,e_2)$ 相切的全测地腰面，以及与 $(e_0,e_2)$ 相切的全测地子午面。两者的法向像位于大二球上，并在同一切标架中给出正交返回轴。[离腰闭合控制](appendix-a-arc-body-transport.md#ou-actual-off-waist-controls)

在两面上分别走法向三角形 $N_0,V_+,V_-,N_0$ 的逆 Gauss 像，其中
$$
V_\pm=(127N_0+16(v\pm e_2))/129,\qquad
\cos\rho=127/129.
$$
腰面取 $v=e_1$，子午面取 $v=e_0$。三条法向边均为锐弧，且位于 $N_0$ 的半径 $\rho$ 球冠内。翻转 $e_2$ 的弧体反射固定基点并交换另两个顶点。令首尾边等时，每边使用时间对称的进度。反射便把正走回路 $P_j$ 按同一时间参数变成实际反走。它保持物理速度、与固定基准法向的内积，以及与各段对应重置法向的内积。因此两个方向的坐标、固有、固定参照与重置时钟逐点相同。

中性设置用 $P_1P_1^{-1}P_2P_2^{-1}$。两个主动设置分别用 $P_1P_1P_2P_2^{-1}$ 与 $P_1P_1^{-1}P_2P_2$。三种设置在同一基点返回，四种时钟历史一致。由 Gauss–Bonnet 与 Gauss 映射的面积公式，每个三角回路绕相应平行法向旋转带符号的球面面积 $E$。$N_0$ 处的直角给出 $\tan(E/2)=\sin^2\rho/(1+\cos\rho)^2=1/128$。两个主动设置的带符号 Spin 提升分别为 $(16383+256u_j)/16385$，其中 $u_j$ 是两根选定的正交单位虚轴，符号从零回路连续选定。

物理反射可在正则坐标中逐点核验。取 $b=1/\sqrt2$、$R(s)=b\cos(s/b)-1/2$，则 $X(s,\omega)=(1/2+b\sin(s/b))e_0+R(s)\omega$，法向为 $N(s,\omega)=\sin(s/b)e_0+\cos(s/b)\omega$。固定 $e_0$ 的环境反射 $M$ 将两式中的 $\omega$ 一同换为 $M\omega$，因此逆 Gauss 路径在每一时刻均等变。段时长可取到公共静态乘积时空中速度小于一，固有时率 $\sqrt{1-|\dot X|^2}$ 逐点相同。

两个物理曲率积分可直接计算。腰面半径为 $R(0)$，所以 $K_t\,dA=d\Omega$，其中 $d\Omega$ 是单位法向球面积。子午面以 $s$ 和大圆方位弧长 $t$ 参数化，度量为 $ds^2+R(s)^2dt^2$，故 $K_m\,dA=-R''(s)\,ds\,dt=b^{-1}\cos(s/b)\,ds\,dt$。这也是纬度 $s/b$、方位 $t$ 的法向球面积密度。因此两条三角回路在同一标架下的回归角幅值均为 $E$。单圈的 Spin 半角为 $E/2$，平方后单位四元数中的角为 $E$。提升的符号沿三角形缩到零的连续支选取。

光速取一时，坐标与固有时钟分别为 $t$ 和 $\int_0^t\sqrt{1-|\dot X|^2}\,du$。在第 $j$ 段内，固定参照与重置时钟分别为 $-\log(N_0\cdot N(t))$ 和 $\sum_{k<j}-\log(N_k\cdot N_{k+1})-\log(N_j\cdot N(t))$，其中 $N_k$ 为各段起始法向。反射固定 $N_0$，并把每个起始法向送到对应段的起始法向。上述内积在整段内保持相同。

对法向 $N$ 处的物理切向量 $V$ 统一使用四元数规范 $Y=\bar N V$。定向边 $A\to B$ 在此规范中的连续提升为 $(1+\bar B A)/\sqrt{2+2A\cdot B}$。将三个未归一化的因子按书写顺序逆于时间顺序相乘，在共同基点 $N_0=i$ 得到正标量部，向量部与标量部之比分别为 $-i/128$ 和 $k/128$。因此所列走法在同一登记 Spin 标架中的带符号轴为 $u_1=-i$、$u_2=k$。归一化并平方即得上述有理提升。两个旋转均有幅度为 $2\cdot16383\cdot256/16385^2$ 的非二进有理矩阵项，须超出固定 Hurwitz 字母表的系数环。

有理法向端点也可编译为每种设置十二次有序双侧 Ω-FRACTRAN 转移。对边 $A\to B$ 取左右因子 $1+B\bar A$、$1+\bar A B$，分母为 $2(1+A\cdot B)$。将因子清成整数，再用定长法向路径编译器的交替素数阶段标签。初始寄存器按十二个分母的乘积缩放，第 $i$ 步只有第 $i$ 个规则通过整数检验。复算核对全部三十六次转移和三次终止。程序选择逆 Gauss 弧，带符号 Spin 提升给出由这些物理路径产生的切输运。

## 观察的精确等价与近似等价

记两个主动旋转为 $s_1,s_2$，生成群为 $G$。每个提升的两个特征值 $\cos E\pm i\sin E$ 位于 $\mathbb Q(i)$，且均异于该域内的单位根。两轴的圆周闭包及其李括号因此给出 $\mathrm{SU}(2)$ 中的稠密生成。若同一个连续观察在每个输入方向上都给出相同的中性与主动读数，它便在整个单位切向球上不变。因此在每个固定范数的球面上它都是常值。只取一根无理角轴时，固定范数下保留的是轴向分量。

以 $d$ 表示弦距离，以 $|g|$ 表示由两个旋转及其逆组成的最短字长。在所有实值 $L$-Lipschitz 观察中，若每个输入都满足 $|f(s_jx)-f(x)|\le\varepsilon$，则最大可能振幅恰为
$$
\max_{x,y}\inf_{g\in G}\{\varepsilon |g|+L\,d(gx,y)\}.
$$
沿旋转字累加每步误差可得上界。为达到下界，固定 $x$ 并把下确界视作 $y$ 的函数。它具有 $L$-Lipschitz 界。代入 $g=s_jh$ 只使字长变化至多一，所以该函数满足差分界，且在 $x$ 处为零。紧球面与统一 Lipschitz 界保证极值取得。

对这两个代数控制，当 $\varepsilon/L\to0$ 时，振幅的尖锐阶是 $\Theta(\varepsilon\log(L/\varepsilon))$。字长不超过 $n$ 的约化字至多有 $2\cdot3^n-1$ 个。以它们作用于 $x$ 的像为球冠中心、取弦半径 $3^{-n/2}$，并集至多占归一化球面积的一半。取并集外的 $y$ 与 $n=\lfloor\log_3(L/\varepsilon)\rfloor$，每个字的代价至少为 $\min((n+1)\varepsilon,L3^{-n/2})$，给出对数阶下界。

Bourgain–Gamburd 定理给出这些代数提升的对称游走在 $L^2$ 中的谱隙，并将谱隙传到球面。设惰性游走在均值零子空间上的范数为 $\lambda<1$。以 $x,y$ 为中心的弦半径 $r$ 球冠各有面积 $\mu=r^2/4$，二者的 $n$ 步关联至少为 $\mu^2-\lambda^n\mu$。取 $n=O(\log(1/r))$ 使它为正，就有一个字把 $x$ 的 $r$ 邻域内一点送入 $y$ 的 $r$ 邻域。该字把 $x$ 送到距 $y$ 至多 $2r$ 处。取 $r=\varepsilon/L$ 即得匹配的上界。[Bourgain–Gamburd 谱隙](https://arxiv.org/abs/1108.6264)

若在归一化球面上以 $\|f\circ s_j-f\|_p$ 衡量差分，则对每个固定有限的 $1\le p<\infty$，振幅的尖锐阶为 $\Theta_p(L^{2/(p+2)}\varepsilon^{p/(p+2)})$。惰性游走的谱隙给出 $\|f-\int f\|_p\le C_p\varepsilon$。当 $1<p<\infty$ 时，在 $L^2$ 的指数衰减和 $P^n-\Pi$ 在 $L^1,L^\infty$ 上的范数上界二之间插值，再对 $(I-P)f$ 求和即可。$p=1$ 时，谱隙作用于指示函数，给出跨越质量至少为较小一侧质量的固定倍数。对中位数上下的水平集积分可得同一估计。若 $A=\|f-\int f\|_\infty$，弦半径 $A/(2L)$ 的一块球冠上偏差至少为 $A/2$，由面积可得振幅上界。球冠上的函数 $L(r-d(x,x_0))_+$ 的振幅为 $Lr$，各平移差分至多为 $2Lr(r^2/4)^{1/p}$，从而达到上述阶。

取有理形状参数 $r>0$，顶点 $[(1-2r^2)N_0+2r(v\pm e_2)]/(1+2r^2)$ 给出主动转角 $\theta=4\arctan(2r^2)$，物理回路长为 $O(r)$。上述对数尖锐阶针对每个固定非零 $r$。当 $r$ 变化时，线性观察 $a\langle w,x\rangle$ 给出下界 $D_r(\varepsilon,L)\ge2\min(L,\varepsilon/[2\sin(\theta/2)])$。任意两个方向可借助两根正交轴上的至多四次任意角旋转连接。将每个目标角舍入到最近的 $\theta$ 整数倍，至多用 $\lceil2\pi/\theta\rceil$ 步，弦误差至多为 $\theta/2$。故 $D_r(\varepsilon,L)\le\min(2L,4\lceil2\pi/\theta\rceil\varepsilon+2L\theta)$。若 $\varepsilon\ge L\theta^2$，联合极限的尖锐阶为 $\min(L,\varepsilon/\theta)$，常数可对小 $r$ 一致选取。

对任意固定的 $A>0$，若 $\varepsilon/L\ge\theta^A$，联合极限仍有同一尖锐阶。更一般地，取 $c=\log 5/\log(3/2)$，则有一致的小误差上界
$$
D_r(\varepsilon,L)\ \le\ C\min\!\left\{L,\frac{\varepsilon}{\theta}
\left[1+\frac{\log_+(L\theta/\varepsilon)}{\log(1/\theta)}\right]^c\right\}.
$$
将两根正交 Spin 轴上的三段 Euler 旋转舍入为 $\theta$ 的整数倍，得到算子范数误差 $O(\theta)$、字长 $O(\theta^{-1})$ 的初始网。在误差尺度 $\eta$，目标余项的对数为 $O(\eta)$，在虚四元数中可写成两个范数为 $O(\sqrt\eta)$ 的向量的李括号。两者指数的群交换子以误差 $O(\eta^{3/2})$ 近似余项。换成误差 $\eta$ 的字近似时，由 $VW-WV=[V-I,W-I]$ 可知仍保持该阶。每次细化至多让字长乘五，并将误差上界变为 $K\eta^{3/2}$，其中 $K$ 为常数。从初始误差 $O(\theta)$ 迭代到精度 $\rho$，字长至多为 $C\theta^{-1}[1+\log_+(1/\rho)/\log(1/\theta)]^c$。代入精确振幅公式，取 $\rho=\varepsilon/(L\theta)$，该比值较大时使用直径界。

## 原始两控制的更精细字覆盖

令 $\varphi=(1+\sqrt5)/2$。对每个 $c>\log 2/\log\varphi$，存在对 $0<\theta\le\theta_c$ 一致的常数 $C_c,\theta_c>0$，使原始等角控制满足
$$
D_r(\varepsilon,L)\le C_c\min\!\left\{L,\frac{\varepsilon}{\theta}
\left[1+\frac{\log_+(L\theta/\varepsilon)}{\log(1/\theta)}\right]^c\right\}
\qquad(\varepsilon,L>0).
$$
当 $\varepsilon/L$ 小于 $\theta$ 的每个固定正幂时，一致的最优阶仍是开放问题。

在 $\mathrm{SU}(2)$ 上采用角距离，令 $T=\log(1/\theta)$。对每个固定 $K$，上文的欧拉网和交换子细化在 $0\le t\le KT$ 以 $O(1/\theta)$ 的字长达到精度 $e^{-t}$。选一个字长为 $\ell$、在等角共轭输入上恰有 $n\ge2$ 阶消去的 Elkasapy 字，满足 $\log\ell/\log n<c$。当两个输入的旋子角均为 $\psi$、轴夹角为 $b$ 时，该字的位移为 $\psi^n(F(b)+O(\psi))$，余项对 $b$ 一致。字的对数有 $n$ 次齐次首项，且在紧的轴参数空间上泰勒余项一致。同时共轭不改范数，故首项范数给出连续的 $F$。轴同向时，字的阿贝尔化为零，故位移消失。恰为 $n$ 阶意味着 $\max F>0$。[Kuperberg，第 4 节和附录 8](https://arxiv.org/abs/2306.13158)

对每个 $t\ge T$，构造位移在 $[e^{-t},2e^{-t}]$ 内的字。固定足够大的 $A$，使 $(3/2)e^{-A}<\max F$。在起始区间 $T\le t\le nT+A$，将 $Be^{-t/n}$ 向上舍入为生成元旋子角 $\theta/2$ 的整数倍，并取第一生成元的对应幂。固定 $B$ 充分大，则所得 $\psi$ 介于 $Be^{-t/n}$ 与 $(B+\tfrac12e^{A/n})e^{-t/n}$ 之间。所需首项系数 $(3/2)e^{-t}/\psi^n$ 落在 $(0,\max F)$ 的一个紧子区间内。先取实现该系数的共轭元，再用粗欧拉网近似它。随 $\theta\to0$，泰勒与舍入的总误差一致为 $o(\psi^n)$，所以实际位移落在要求的区间内，字长为 $O(1/\theta)$。当 $t>nT+A$ 时，用尺度 $t'=(t-A)/n$ 的字作为共同输入，重复共轭构造。此时所需系数介于 $(3/2)2^{-n}e^{-A}$ 与 $(3/2)e^{-A}$ 之间。字长满足 $S(t)\le\ell S(t')+O(1/\theta)$。每步将 $t+A/(n-1)$ 除以 $n$，直至回到起始区间，因此 $S(t)=O(\theta^{-1}(t/T)^c)$，常数对 $\theta$ 一致。

对任意目标，先用字近似到精度 $e^{-u}$，其中 $u=(1-\beta)t$。余项可表示为两个尺度 $u$ 的小位移字的共轭之积。两个旋子角均为 $\psi$ 的单位四元数，其积的标量部随轴夹角遍历 $[\cos(2\psi),1]$。再同时共轭可设定余项的轴，且 $\psi\ge e^{-u}$。把两个共轭元换成精度为 $e^{-v}$ 的字，会使积产生 $O(e^{-u-v})$ 的误差，因为被共轭的字与单位元之差为 $O(e^{-u})$。取 $v=\beta t+B_0$，其中 $B_0$ 固定且充分大。字长满足
$$
W(t)\le W((1-\beta)t)+4W(\beta t+B_0)+2S((1-\beta)t).
$$
取充分小的 $\beta>0$，使 $(1-\beta)^c+4\beta^c<1$。增大 $K$ 并缩小角度上限，即可使 $t>KT$ 时的两个递归参数均落在 $[T,t)$，且 $(1-\beta)^c+4(\beta+B_0/t)^c$ 一致地严格小于一。由起始网和这一收缩界，按递归深度归纳得到 $t\ge T$ 时 $W(t)=O(\theta^{-1}(t/T)^c)$。在振幅公式中，当 $\varepsilon/(L\theta)$ 较小时取其为目标精度，较大时使用直径界。

## 四个经校准的有理控制

每根垂直轴各用两个角度，可得关于精度的对数型一致上界。沿用镜像三角形的有理法向标架 $N_0,v,e_2$，写另两个顶点为
$$
V_\pm=\frac{(1-x^2-y^2)N_0+2xv\pm 2ye_2}{1+x^2+y^2}.
$$
若 $E$ 是法向三角形的有向面积，行列式公式在正方向给出 $\tan(E/2)=2xy/(1+x^2-y^2)$。对任意充分小的正有理数 $t=\tan(E/2)$，取 $m=\lfloor t^{-1/2}\rfloor$、$Z=2m+t(1-m^2)$、$x=2(1-tm)/Z$、$y=t(1+m^2)/Z$。代入即验证有理解满足圆锥曲线方程。两坐标均为正且量级为 $\sqrt t$，所以锐角弧留在正则逆高斯球冠内。反向遍历给出负 $t$。镜像时钟恒等式仍成立，路长为 $O(\sqrt{|t|})$，双遍历沿有向轴 $u_j$ 的提升为 $(1+u_jt)/(1-u_jt)$。

设 $Q_j=\cos E_*+u_j\sin E_*$ 为上文的固定有理提升，令 $\alpha=E_*/(2\pi)$。取 $\alpha$ 的相邻连分数渐近分数 $p_k/q_k,p_{k+1}/q_{k+1}$，在每根轴上实现 $Q_j^{q_k},Q_j^{q_{k+1}}$。这些幂仍有有理系数，且以带符号相位 $2\pi(q_i\alpha-p_i)$ 趋于单位元。半角正切为有理数，因此可代入上述三角形构造。四类环路各占一个双遍历槽，所有未选槽的第二遍反向。中性设置反向全部四槽。镜像遍历使这套 24 弧协议的四个完整时钟历程一致。有理端点适用有序双侧相位守卫编译。

两个无向旋转角中的较大者 $\theta_k$ 满足 $\theta_k\asymp1/q_{k+1}$，因为 $1/(q_k+q_{k+1})<|q_k\alpha-p_k|<1/q_{k+1}$。由行列式恒等式 $p_{k+1}q_k-p_kq_{k+1}=\pm1$，每个固定 $Q_j$ 都可由对应的一对收缩提升精确表示，字长为 $|p_k|+|p_{k+1}|=O(\theta_k^{-1})$。例如 $1/402$ 和 $7/2815$ 给出 $2815-7\cdot402=1$。若每个校准控制的偏差至多为 $\varepsilon$，则每个固定控制的偏差至多为 $C\varepsilon/\theta_k$。代入固定双控制的谱隙估计得到
$$
D(\varepsilon,L)\le C'\min\!\left\{L,\frac{\varepsilon}{\theta_k}\left[1+\log_+(L\theta_k/\varepsilon)\right]\right\}.
$$
对这族四控制中充分大的 $k$，常数一致。

## 小步长下的平均幂次观察最优界

令 $D_p(\theta,\varepsilon,L)$ 表示两根垂直轴上的控制角均为 $\theta$ 时，弦距离 Lipschitz 常数至多为 $L$、两个 $L^p$ 偏差均至多为 $\varepsilon$ 的观察所能达到的最大振幅。设 $\eta=\varepsilon/(L\theta)$，并定义
$$
F_p(\eta)=
\begin{cases}
\eta^{2p/(p+3)},&1\le p<3,\\
\eta[\log(1/\eta)]^{2/3},&p=3,\\
\eta,&3<p<\infty.
\end{cases}
$$
对充分小的正 $\eta,\theta$，有双侧界
$$
c_p L F_p(\eta)\le D_p(\theta,\varepsilon,L)
\le C_p L\bigl(F_p(\eta)+\theta\bigr).
$$
对每个固定 $C_0$，在 $\theta\le C_0 F_p(\eta)$ 范围内因而得到一致的最优阶。

记两根轴的旋转向量场为 $X_1,X_2$。在第一根轴与球面的交点附近用坐标 $(y,z)$，有 $X_1=-z\partial_y+y\partial_z$、$X_2=-x\partial_z$，其中 $x=\sqrt{1-y^2-z^2}$。半径函数 $\rho=(z^4+y^2)^{1/4}$ 在阈值 $r$ 下的面积为 $O(r^3)$，且 $|X_i\rho|\le C$，普通球面梯度至多为 $C/\rho$。当 $1\le p<3$ 时，取高度 $A$ 的峰形函数，使其在 $\rho\le r/2$ 恒为 $A$，再线性下降至 $\rho=r$ 处的零。其 Lipschitz 界为 $CA/r^2$，方向导数的 $L^p$ 范数至多为 $C_p A r^{3/p-1}$。取 $r=\eta^{p/(p+3)}$、$A=c_pLr^2$。当 $p=3$ 时，固定小 $R$，取 $r=\sqrt\eta$、$M=\log(R/r)$，将 $(A/M)\log(R/\rho)$ 截断到 $[0,A]$。其 Lipschitz 界为 $CA/(Mr^2)$。每个二进环带对 $\rho^{-3}$ 的积分贡献为 $O(1)$，所以方向导数范数至多为 $CA/M^{2/3}$。取 $A=cL\eta M^{2/3}$。当 $p>3$ 时，取系数为 $cL\eta$ 的线性坐标即可。对每个构造，沿旋转轨道积分导数并利用面积不变性，得到有限步的偏差界。

连续情形的上界使用 $H_p(f)=\|X_1f\|_p+\|X_2f\|_p$。在赤道附近，两个场共同控制高度和经度坐标下的 $\partial_z$ 与 $z\partial_\phi$。对紧含于一张图内的区域，记两个方向的总周长为 $P$，经度投影长度为 $m$。沿 $z$ 切片得 $2m\le P$。区域位于 $|z|\le r$ 的面积至多为 $2rm$。在条带外，每个非空水平切片至少贡献 $2r$ 的加权周长，故其余面积至多为 $mP/(2r)$。取 $r=\sqrt P$ 得到 $2/3$ 的等周指数。在两极附近，向量场一致地张成切平面，平面周长不等式给出同一指数。用余面积公式和单位分解，可得 $\|g\|_{3/2}\le C(H_1(g)+\|g\|_1)$。若 $g\ge0$ 且正值集合的面积至多为一半，则可消去第二项。每个旋转按两根轴作有界总角度的欧拉分解，故对所有旋转取平均给出 $\|g-\int g\|_1\le C H_1(g)$。仅在零值集合上积分，这一范数也至少为 $\|g\|_1/2$。

取 $f$ 减去其中位数后的正部或负部 $g$，定义 $a_j=\inf\{a\ge0:\mu(g>a)\le 2^{-j}\}$，其中 $\mu$ 为归一化球面面积。分位数随 $j$ 递增，且 $a_1=0$。对 $g-a_j$ 截断到 $[0,a_{j+1}-a_j]$ 后应用 $L^{3/2}$ 界。当 $a_{j+1}>a_j$ 时，导数只位于面积至多 $2^{-j}$ 的层 $E_j=\{a_j<g<a_{j+1}\}$ 上，平台面积至少为 $2^{-j-1}$。由 Hölder 不等式得
$$
a_{j+1}-a_j\le C\,2^{j(1/p-1/3)}H_p(g;E_j).
$$
当 $p<3$ 时，得 $a_j\le C_p H_p(f)2^{j(1/p-1/3)}$。当 $p=3$ 时，各层不交，故 $a_j\le Cj^{2/3}H_3(f)$。在最大值 $A=\max g$ 处，半径与 $A/L$ 同阶的弦距球冠上 $g\ge A/2$，于是 $A\le C H_3(f)[1+\log_+(L/A)]^{2/3}$。在 $H_3(f)\le CL\eta$ 下得到所述临界上界。当 $p>3$ 时，层系数可求和，直接得到 $\max g\le C_p H_p(f)$。

对 $p<3$，令 $\delta=cA/L$。最大点处至少一个场的速度不小于 $1/\sqrt2$。关于该轴的高度和方位角给出一致的流盒。由 Lipschitz 界，长度与 $\delta$ 同阶的一条横截线段上 $g\ge3A/4$。沿其轨道运行时间 $r=\sqrt\delta$。若至少一半轨道在这段时间内达到 $g\le A/4$，沿轨道使用 Hölder 不等式得 $H_p(f)^p\ge c_p\delta A^p r^{1-p}$。否则 $g\ge A/4$ 的面积至少为 $c\delta r$，分位数界给出 $H_p(f)\ge c_p A(\delta r)^{1/p-1/3}$。两个式子均给出 $H_p(f)\ge c_p A(A/L)^{(3-p)/(2p)}$，所以 $H_p(f)\le CL\eta$ 时得到所述上界。

为将连续界用于有限步，在 $\mathrm{SO}(3)$ 上用以 $[\sin(M\alpha/2)/\sin(\alpha/2)]^6$ 为权重的归一化中心核对 $f$ 取平均，$\alpha\in[0,\pi]$ 为旋转角。Haar 角密度正比于 $\sin^2(\alpha/2)$。正弦比的上界为 $C\min(M,\alpha^{-1})$，在 $\alpha\le1/M$ 上有下界 $cM$。因此归一化积分量级为 $M^3$，第一角矩为 $O(M^{-1})$。平均后的 $f_M$ 保持 $L$-Lipschitz，与 $f$ 相差 $O(L/M)$，且中心性保证原有偏差界。在每条旋转轨道上，$f_M$ 为次数至多 $3(M-1)$ 的三角多项式。把轨道旋转移到积分核上后，由正弦比的平方恒等式，积分核是 $\cos\alpha$ 的 $3(M-1)$ 次多项式，而 $\cos\alpha(RR_i(-t))=(\operatorname{tr}(RR_i(-t))-1)/2$ 关于 $t$ 的三角次数至多为一。

取 $M$ 与 $\theta^{-1}$ 同阶且 $3(M-1)\theta\le1$。令 $k$ 为 $i\xi/(\exp(i\xi)-1)$ 经平滑截断后的可积逆傅里叶变换，截断在 $|\xi|\le1$ 上等于原函数，支集位于 $(-\pi,\pi)$。对轨道频率 $n$ 代入 $\xi=n\theta$ 即得
$$
X_i f_M(x)=\theta^{-1}\int_{\mathbb R} k(t)
 \bigl[f_M(R_i(\theta(t+1))x)-f_M(R_i(\theta t)x)\bigr]\,dt,
\qquad \int_{\mathbb R} k(t)e^{i\xi t}\,dt
 =\frac{i\xi}{e^{i\xi}-1}\quad(|\xi|\le 1).
$$
由 Minkowski 不等式和球面面积不变性，得 $H_p(f_M)\le C\varepsilon/\theta$。对 $f_M$ 使用连续估计，再加上平滑误差，即得有限步上界。

## 所有收缩尺度下的最优 $L^1$ 观察界

设 $\lambda=\varepsilon/L$、$\eta=\lambda/\theta$，其中 $L,\varepsilon>0$。当 $\theta,\eta$ 充分小时，对原始两个控制的 $L^1$ 偏差均不超过 $\varepsilon$、弦距 Lipschitz 常数不超过 $L$ 的观察，其最大振幅满足
$$
D_1(\theta,\varepsilon,L)\asymp L\max\{\lambda^{1/3},\sqrt{\eta}\}.
$$
常数对两个参数均一致。更一般地，固定 $1\le p<\infty$，记 $a=\|f-\int f\|_\infty/L$。若两项 $L^p$ 偏差均不超过 $\varepsilon$，则
$$
a\min(a,\theta)^{2/p}\le C_p\lambda\,\theta^{-1+1/p}.
$$

在原始两生成元的字覆盖界中任选一个固定的有效指数，例如初等交换子网给出的 $c=\log 5/\log(3/2)$。逐个将 Haar 旋转近似到精度 $\eta$，再积分其偏差，得到
$$
\|f-\textstyle\int f\|_p/L\le C(\lambda/\theta)B,\qquad
B=\left[1+\frac{\log_+(\theta/\lambda)}{\log(1/\theta)}\right]^c.
$$
取达到最大绝对偏差的点 $x_0$，选符号，使带符号的中心化观察的正部 $g$ 在该点取值 $La$。$g$ 保持原 Lipschitz 界和偏差界，并满足同一总体范数界。取以 $x_0$ 为中心、弦距半径为 $r=c_0\min(a,\theta)$ 的球冠 $E_0$，其中 $c_0$ 为小的固定常数。限制范数 $G_0=\|\mathbf1_{E_0}g\|_p/L$ 与 $ar^{2/p}$ 同阶。

精确 Spin 交换子能以受控字长生成任意小的旋转。选原始轴 $v$ 使 $|v\cdot x_0|\le1/\sqrt2$，记另一根轴为 $u$。令 $Q_1$ 提升绕 $v$ 的旋转或其逆，令 $P$ 提升绕 $u$ 的旋转。初始提升取正标量部。定义 $Q_{j+1}=PQ_jP^{-1}Q_j^{-1}$，并以 $\delta_j$ 表示无向旋转角。写 $Q_j=w_j+z_j$，以 $R=\operatorname{Ad}P$ 表示虚部上的作用。四元数乘法给出
$$
|Q_{j+1}-1|=2\sin(\theta/2)|(z_j)_\perp|,\qquad
|u\cdot z_{j+1}|=|\sin\theta|\,|(z_j)_\perp|^2 ,
$$
其中 $\perp$ 表示垂直于 $u$ 的分量。又有 $|z_{j+1}|=|Q_{j+1}-1|\sqrt{1-|Q_{j+1}-1|^2/4}$。到单位元的弦距从 $O(\theta)$ 开始逐步收缩。只要 $(z_j)_\perp\ne0$，比值 $|u\cdot z_{j+1}|/|z_{j+1}|$ 至多为 $|(z_j)_\perp|/\sqrt{1-|Q_{j+1}-1|^2/4}\le C\theta$。第一根轴垂直于 $u$。因此每个新向量均非零，且在小 $\theta$ 下，其垂直分量至少为总长度的一半。归纳得到
$$
c_1\theta\delta_j\le\delta_{j+1}\le C_1\theta\delta_j,\qquad
\delta_1=\theta,\qquad |Q_j|_{\rm word}\le3\cdot2^{j-1}.
$$

选第一旋转的方向，使轨道在某个 $[0,\pi]$ 内的角时间达到 $|u\cdot x|$ 的最大值。该值不低于 $1/\sqrt2$。取紧接其后的一段固定短区间内以 $\theta$ 为步长的中心，区间内 $|u\cdot x|\ge1/2$，共有至少 $c/\theta$ 个中心。从起点到该区间末端的全部等步中心相距至少 $\sigma\theta$。这来自圆轨道的弦距公式和绕 $v$ 的速度下界，其中 $\sigma>0$ 固定。

第 $j\ge2$ 阶段，对上一阶段的每个中心施加 $Q_j$ 的第 $0$ 至第 $\lfloor\kappa\delta_{j-1}/\delta_j\rfloor$ 次幂，$\kappa>0$ 为小常数。移位数介于 $c/\theta$ 和 $C/\theta$ 之间。第一阶段后的总偏移至多为 $\kappa\sum_{j\ge1}\delta_j=O(\theta)$，所以中心始终位于 $|u\cdot x|\ge1/3$ 内。由轴的分量界，绕 $Q_j$ 的速度一致有正下界。同一个原中心的各移位由圆轨道公式分开至少 $\sigma\delta_j$，可统一选小的 $\sigma$。不同原中心之间，原有间距 $\sigma\delta_{j-1}$ 至多减少 $2\kappa\delta_{j-1}$，在 $\kappa\le\sigma/4$ 和小角度下仍不少于 $\sigma\delta_j$。这些界限在每个阶段给出整个中心族的不变量。所有中心均在 $|u\cdot x|\ge1/3$ 内，任意两个不同中心的间距均不小于 $\sigma\delta_j$，包括来自不同早期族的中心。选小 $\theta$ 使 $C_1\theta\le1/2$，并令 $c_0\le\sigma/8$。进行到满足 $\delta_K\ge4r/\sigma$ 的最后阶段 $K$，则 $K\ge1$。每个阶段内所有移位并集互不相交，包括逐项相消时用到的中间移位。由停止条件和收缩下界得 $r>(\sigma/4)\theta(c_1\theta)^K$，故 $\log(1/r)\le C(K+1)\log(1/\theta)$。

设字 $W$ 的长度为 $\ell$，且 $F,WF,\ldots,W^nF$ 互不相交。对 $1\le m\le n$ 沿这些移位逐项相消得
$$
\|\mathbf1_F(g\circ W^m-g)\|_p^p
\le m^{p-1}\sum_{i=0}^{m-1}\int_{W^iF}|g\circ W-g|^p
\le m^{p-1}(\ell\varepsilon)^p.
$$
所以任一移位的限制范数损失至多为 $n^{1-1/p}\ell\varepsilon$。第一阶段把它用于起始球冠，其后用于上一阶段球冠的整个并集。设 $d=\lambda\theta^{-1+1/p}$，以 $G_j$ 表示第 $j$ 阶段并集上的限制范数除以 $L$。每个阶段的移位数量级为 $\theta^{-1}$，字长至多以 $2^j$ 增长，故
$$
G_j\ge(c_2/\theta)^{1/p}(G_{j-1}-C_p2^j d).
$$
若 $G_0$ 超过 $d$ 的一个充分大常数倍，前一步的增长使下一步的损失始终至多为继承范数的一半。于是 $G_j\ge q^jG_0$，其中 $q=(c_2/\theta)^{1/p}/2\ge4$。

此时令 $x=G_0/d$。由 $G_0\ge c_p r^{1+2/p}$ 和停止界，把 $\theta/\lambda$ 写成 $(\theta^{1/p}/G_0)x$，得到 $B\le C_p(K+1)^c(1+\log x)^c$。又因 $q\theta^{1/p}$ 为常数，且 $q^{K-1}$ 几何增长，故 $q^K\ge c_p\theta^{-1/p}(K+1)^c$。比较 $G_K\ge q^KG_0$ 与总体范数界 $G_K\le C d\theta^{-1/p} B$，得到 $x\le C_p(1+\log x)^c$，所以 $x$ 一致有界。两种情形均给出所述的 $a$ 的上界。

任意有限阶段用到的旋转都是原始双遍历返回的带符号字。将它们的原始类型段依次拼接，每次只激活一段，就能在同一组时钟下实现各端点及中性设置。字母在激活时用同符号的一对遍历，非激活时用相反符号。各设置因而共用全部四个逐点时钟历程。

当 $p=1$ 且 $\lambda\le\theta^3$ 时，该界给出 $a\le C\lambda^{1/3}$。若 $a>\theta$，则用 $a\le C\lambda/\theta^2\le C\lambda^{1/3}$。当 $\lambda\ge\theta^3$ 时，上文连续到有限步的估计给出 $D_1\le C L(\sqrt\eta+\theta)\le2C L\sqrt\eta$。为得匹配下界，取高度 $Lr$ 的弦距峰形函数。任一旋转导致的差值至多为 $L\min(r,\theta)$，且只支撑在面积为 $O(r^2)$ 的集合上。在前一个范围取 $r$ 为 $\lambda^{1/3}$ 的小常数倍，在后一个范围取为 $\sqrt\eta$ 的小常数倍。采用以经典黎曼猜想 [@thm-ou-ch03-imported-rh] 为输入的六素数保留零点配对制备时，充分大的 $T$ 给出一致有正下界和上界的密度，故最优阶仍成立。取两个对跖峰形函数的最大值可得偶见证，并抵消首阶的奇素数修正。

## 极细误差尺度下的最优平均幂次界

固定 $1<p<\infty$，设 $S=\log(1/\theta)$、$\lambda=\varepsilon/L$。存在 $A_p>0$，使得对充分小的 $\theta$ 和 $0<\lambda\le\exp[-A_p S\log(S+2)]$ 一致有
$$
D_p(\theta,\varepsilon,L)\asymp_p L\lambda^{p/(p+2)}.
$$
这一阶与一般的球冠下界相同。上界在前述证明的各阶段采用可变数量的互不相交移位。

精确 Spin 递推还有一个恒等式。若 $Q_j=w_j+z_j$ 且 $R=\operatorname{Ad}P$，则
$$
z_{j+1}\cdot z_j=w_j(Rz_j-z_j)\cdot z_j
=-w_j(1-\cos\theta)|(z_j)_\perp|^2.
$$
除以 $|z_j||z_{j+1}|$ 并使用交换子范数公式，得到相邻两根单位轴的内积绝对值至多为 $C\theta$。在最大点 $x_0$ 处，这样的两根轴至少有一根旋转速度一致有正下界。先取能移动 $x_0$ 的原始轴 $j_1=1$，再从接下来的两个指标中选一根有该速度下界的轴。于是 $j_i\le2i-1$，字长至多为 $C4^i$，而 $\Delta_i=\delta_{j_i}$ 满足 $c\theta^2\Delta_i\le\Delta_{i+1}\le C\theta\Delta_i$。

在起始球冠中取 $r=c_0a$，其中 $a=\|f-\int f\|_\infty/L$。前述球冠界保证在此细误差范围内，小 $\theta$ 下有 $a<\theta$。第 $i$ 阶段允许从零到 $n_i$ 次施加所选旋转，其中 $n_i\le N_\theta=\lfloor b_*/\theta\rfloor$，$b_*>0$ 为小常数。各中心相对 $x_0$ 的累计偏移至多为 $N_\theta\sum_i\Delta_i\le2b_*$，所以所选旋转在各中心仍有速度下界。同一移位族的中心由圆轨道公式分开至少 $\sigma\Delta_i$。不同原中心之间，原有距离 $\sigma\Delta_{i-1}$ 至多减少 $2N_\theta\Delta_i$。取小 $b_*$，可保留一半原距离，仍不少于 $\sigma\Delta_i$。停在满足 $\Delta_K\ge4r/\sigma$ 的最后阶段 $K$。逐项相消所用的中间移位并集也互不相交。相邻角度比的下界和停止条件合起来给出 $\log(1/r)\le C(K+1)S$。

以 $G_i$ 表示上述非负带符号偏差在阶段并集上的限制 $L^p$ 范数除以 $L$。令 $h_i=G_i/\lambda$，取
$$
n_i=\min\left\{N_\theta,\
\left\lfloor\left(\frac{h_{i-1}}{C_0 4^i}\right)^{p/(p-1)}\right\rfloor\right\}.
$$
固定 $C_0$ 足够大，则互不相交移位的损失 $n_i^{1-1/p}\ell_i\varepsilon$ 至多为上一阶段范数的一半，故 $h_i\ge\tfrac12(n_i+1)^{1/p}h_{i-1}$。若 $h_0$ 超过充分大的常数，在首次 $n_i=N_\theta$ 之前令 $b=p/(p-1)$，得到 $\log h_i\ge b\log h_{i-1}-C_p(i+1)$。由于 $\sum_{i\ge1}(i+1)b^{-i}$ 收敛，首次达到上限之前有 $\log h_i\ge c_p b^i$。对 $h_0$ 所取的常数也使这些阶段的倍数至少为八。因此只要深度允许，首次达到 $n_i=N_\theta$ 的阶段不晚于 $I_\theta=O_p(\log(S+2))$。此后倍数至少为八，而分母 $C_04^i$ 每次只乘四，所以持续使用 $N_\theta$。

前述球冠界给出 $a\le C_p(\lambda\theta^{-1+1/p})^{p/(p+2)}$。取充分大的 $A_p$，细误差假设与停止界即保证 $K\ge2(I_\theta+\lceil2p\rceil+2)$。至少 $K/2+\lceil2p\rceil$ 个阶段的倍数为 $\tfrac12(N_\theta+1)^{1/p}$，既不小于 $\theta^{-1/(2p)}$，也不小于八。取其中 $\lceil2p\rceil$ 个给出 $\theta^{-1}$ 因子，其余几何增长支配 $(K+1)^c$，其中 $c$ 为固定的字覆盖指数。于是 $G_K\ge c_p\theta^{-1}(K+1)^cG_0$。在总体界 $G_K\le C(\lambda/\theta)B$ 中，把 $\theta/\lambda$ 写成 $(\theta/G_0)h_0$。由 $G_0\gtrsim_p r^{1+2/p}$ 和停止界得到 $B\lesssim_p(K+1)^c(1+\log h_0)^c$。因此 $h_0\lesssim_p(1+\log h_0)^c$，所以 $h_0$ 一致有界。由 $G_0\asymp_p a^{1+2/p}$ 得到上界。取半径为 $\lambda^{p/(p+2)}$ 小常数倍的弦距峰形函数，其偏差幂由峰高的相应幂乘以球冠面积控制，给出下界。在黎曼猜想输入下，保留零点的密度有一致上下界，因此给 $A_p$ 留固定余量后，同一结论仍适用。

### 中间细精度的损失

sshx 的独立复核还给出极细范围之前的精细估计。设 $\alpha=p/(p+2)$、$H=\log(1/\lambda)$、$b=p/(p-1)$。对每个 $0<\kappa<(\alpha/2)\log b$ 及 $0<\lambda\le\theta^3$，
$$
D_p/L\lesssim_{p,\kappa}\lambda^\alpha
     \exp\!\bigl[C_{p,\kappa}S\exp(-\kappa H/S)\bigr].
$$
由上文最优界，只需考虑 $3S\le H\le A_p S\log(S+2)$。此范围内，Haar 界给出每阶段 $\log h_i\le2S$。达到最多移位数后，每阶段将 $h_i$ 至少乘以 $\theta^{-1/(2p)}$。当 $h_0$ 超过前述固定阈值时，始终有 $h_i\ge1$，故最多有 $\lceil4p\rceil$ 个达到移位上限的阶段。对前 $\max(0,K-\lceil4p\rceil-1)$ 个阶段应用未达上限的递推，得 $\log h_0\le C_p+C_p S b^{-K}$。由 $j_{K+1}\le2K+1$ 与 $\delta_{j+1}\ge c_1\theta\delta_j$，停止界可写为 $\log(1/r)\le S+2K(S+\log(1/c_1))+C$。前述球冠界还给出 $\log(1/r)\ge\alpha H-(p-1)S/(p+2)-C_p$。两者推出 $b^{-K}\lesssim_{p,\kappa}\exp(-\kappa H/S)$。利用 $a\lesssim_p(\lambda h_0)^\alpha$ 即得结论。当 $H/S\to\infty$ 时，相对纯球冠尺度的乘性损失至多为 $\theta^{-o(1)}$。固定密度上下界仅改变常数。

## 中间误差尺度的周期观察

原始两个控制允许构造振幅超过连续界与单球冠下界的观察。例如 $p=2$ 且 $\lambda=\varepsilon/L\asymp\theta^3$ 时，下述构造给出 $D_2\gtrsim L\theta^{10/7}$。此前单球冠和连续下界的幂次分别为 $3/2$ 和 $8/5$。

### 以旋转步长为周期的脉冲

在 $e_1$ 附近取关于 $e_2$ 的高度和经度，
$$
(x,y,z)=\bigl(\sqrt{1-y^2}\cos\phi,\ y,\ \sqrt{1-y^2}\sin\phi\bigr).
$$
归一化面积为 $dy\,d\phi/(4\pi)$。绕 $e_2$ 旋转保持 $y$ 并将 $\phi$ 平移 $\pm\theta$。绕 $e_1$ 的单位速度场 $X_1$ 满足 $X_1y=-z$、$X_1\phi=xy/(1-y^2)$。

记 $T(t)=(1-|t|)_+$、$H_\phi(\phi)=T(\operatorname{dist}(\phi,\theta\mathbb Z)/a)$。在 $\theta\le R\ll1$、$R^3\le a\le R^2$ 且 $a\le\theta/8$ 时，取
$$
f(y,\phi)=c_0 L a\,T(y/R^2)T(\phi/R)H_\phi(\phi).
$$
在图册外延拓为零，振幅为 $c_0La$。最小的截断尺度是 $a$，故由图册和测地距离与弦距的比较，Lipschitz 常数至多为 $C c_0L$。取小 $c_0$ 满足 $L$ 的预算。数出 $|\phi|\le R$ 内的脉冲区间，得到支撑面积至多为 $C aR^3/\theta$。绕 $e_2$ 旋转严格保持 $H_\phi$，其包络改变量至多为 $\theta/R$。在 $|\phi|\le R+\theta$ 上计数，差值支撑也满足同一面积界。

对第一控制，在导数支撑上有 $|X_1y|\lesssim R$ 和 $|X_1\phi|\lesssim R^2$，故
$$
|X_1f|\lesssim La(R/R^2+R^2/R+R^2/a)\lesssim La/R.
$$
沿保持面积的流积分得 $\|f\circ s_1-f\|_p\le\theta\|X_1 f\|_p$。因此两个偏差至多为 $C_p L\theta^{1-1/p}a^{1+1/p}R^{3/p-1}$。当 $R\ge16\theta$ 时，这个见证的第二偏差达到同阶。取 $|y|\le R^2/2$，在正向旋转前取 $R/4\le\phi\le R/2-\theta$ 内半径为 $a/2$ 的脉冲区间。包络恰好变化 $\theta/R$，其余因子至少为一半。

对 $1<p<3$ 取 $R=\sqrt a$。若 $\lambda\asymp\theta^s$ 且 $3(p+1)/(2p)<s<2+4/p$，令 $a$ 为 $(\lambda\theta^{-1+1/p})^{2p/(p+5)}$ 的充分小常数倍。此时 $\theta^2\ll a\ll\theta$，两项偏差均满足预算。在这个区间，幂次 $2p(s-1+1/p)/(p+5)$ 严格小于 $ps/(p+2)$ 和 $2p(s-1)/(p+3)$。在 $p=3$ 且 $2<s<10/3$ 固定时，同一构造也改善包含对数因子的临界连续下界。对 $p>3$ 取 $R=a^{1/3}$，偏差至多为 $C_pL\theta^{1-1/p}a^{(2p+6)/(3p)}$。

### 在高度和经度同时放置脉冲

当 $\theta^3\le a\le\theta^2/8$ 时，再将 $f$ 乘以 $H_y(y)=T(\operatorname{dist}(y,\theta^2\mathbb Z)/a)$，取 $\theta\le R\le a^{1/3}$。Lipschitz 界和振幅保持同阶。数出两族脉冲，得到支撑面积至多为 $C a^2R^3/\theta^3$。绕 $e_2$ 旋转仍只改变经度包络。

记绕 $e_1$ 旋转后的坐标为 $(y',\phi')$。在支撑及其旋转逆像的并集上，从任一属于支撑的端点出发，$(y,z)$ 平面内的短旋转轨道留在 $|y|\lesssim R^2$、$|\phi|\lesssim R$ 内。故 $|\phi'-\phi|\lesssim\theta R^2\le a\theta/R$。至少一个端点具有非零经度脉冲，因而 $\phi$ 与某个 $k\theta$ 相距至多 $Ca$。利用 $y'-y=(\cos\theta-1)y-\sin\theta\,z$ 和 $z=\phi+O(R^3)$，得到
$$
|y'-y+k\theta^2|
\lesssim\theta a+\theta R^3+\theta^2R^2+\theta^3R
\lesssim a\theta/R.
$$
$H_y$ 的周期性抵消整数倍的 $\theta^2$，高度脉冲变化至多为 $C\theta$。两个脉冲因子的变化均为 $O(\theta/R)$。由 $|y'-y|\lesssim\theta R$，包络也满足同一变化界。对差值支撑的并集积分，两个偏差范数均至多为 $C_p L\theta^{1-3/p}a^{1+2/p}R^{3/p-1}$。

对 $3<p<6$ 取 $R=a^{1/3}$ 和 $a\asymp\theta^t$，其中 $\max(2,9/(9-p))<t<3$。在 $\lambda\asymp\theta^s$ 且 $s=1-3/p+(2p+9)t/(3p)$ 时，调整 $a$ 的常数即保证两项预算。此时 $D_p\gtrsim L\theta^t$，且 $t<ps/(p+2)$、$t<s-1$。例如 $p=4$、$t=5/2$ 时，在 $\lambda\asymp\theta^{91/24}$ 下得到至少为 $L\theta^{5/2}$ 量级的振幅。

这些见证使用共用全部四个逐点时钟历程的两种切向返回。在黎曼猜想输入下，充分大的 $T$ 给出有一致正下界和上界的密度，因此结果推广到六素数保留零点配对制备。对见证与其对跖副本取最大值，得到同阶的偶见证，并抵消绝对配对幂中的首阶奇密度修正。

### 切向秩退化平面之外的球冠估计

设离球面均值的最大绝对偏差在满足 $|(e_1\times e_2)\cdot x_0|\ge\kappa>0$ 的点 $x_0$ 取得，其中 $\kappa$ 固定。记 $a=\|f-\int f\|_\infty/L$。互不相交移位的估计在此可加强为
$$
a\min(a,\theta)^{2/p}
\le C_{\kappa,p}\lambda\theta^{-(p-1)^2/p^2}B,
$$
其中 $B$ 是总体字覆盖因子。特别地，$p=2$ 且 $\lambda\asymp\theta^3$ 时有 $a\lesssim_\kappa\theta^{11/8}$。

映射 $(s,t)\mapsto R_2(t)R_1(s)x_0$ 在原点附近一个充分小的固定矩形上为双 Lipschitz。在原点，其微分的面积行列式绝对值至少为 $\kappa$。投影到 $x_0$ 的切平面保持原点处的微分，并在该矩形上使微分变化一致小。沿参数线段积分即得分离下界。在此网格中，绕第一根轴取 $n_1\asymp\theta^{-(p-1)/p}$ 步，绕第二根轴取 $n_2\asymp\theta^{-1}$ 步。中心的间距至少为 $c_\kappa\theta$，故半径为 $r=c'_\kappa\min(a,\theta)$ 的球冠在所有中间移位并集中互不相交。记起始限制范数除以 $L$ 为 $G_0\asymp_{\kappa,p}ar^{2/p}$。

若 $G_0$ 超过 $\lambda\theta^{-(p-1)^2/p^2}$ 的一个充分大常数倍，则第一阶段每份的损失 $\lambda n_1^{1-1/p}$ 至多为继承范数的一半。第一并集的范数至少为 $\theta^{-(p-1)/p^2}G_0$ 的固定倍数，并超过第二阶段每份损失 $\lambda n_2^{1-1/p}$ 的两倍。最终并集因而放大 $n_1^{1/p}n_2^{1/p}$ 量级的因子。将总体范数界 $C(\lambda/\theta)B$ 除以此因子即得所述估计。$G_0$ 较小时由 $B\ge1$ 直接得到该界。

## 三次误差下 $p=2$ 的全局上界

对原始两种垂直轴切向控制，若 $\lambda=\varepsilon/L\asymp\theta^3$，则
$$
D_2(\theta,\varepsilon,L)\lesssim L\theta^{15/11}.
$$
当预算中的比较常数固定时，该界对小 $\theta$ 一致。结合周期见证，振幅下界为 $L\theta^{10/7}$ 量级，上界为 $L\theta^{15/11}$ 量级。

记 $a=\|f-\int f\|_\infty/L$。取达到最大偏差的点 $x_0$，选择符号使中心化观察的正部 $g$ 满足 $g(x_0)=La$。字覆盖界的对数因子在此预算下有界，故 $\|g\|_2/L\lesssim\lambda/\theta$。前述球冠界给出 $a=O(\theta^{5/4})=o(\theta)$。若 $x_0$ 垂直于两旋转轴的坐标的绝对值至少为 $1/4$，则正则区域的估计给出 $a=O(\theta^{11/8})$。其余点使用到其中一根轴的径向距离。

在两根轴中，令 $u$ 为 $x_0$ 的绝对坐标较大的轴，另一根记为 $v$。先绕 $v$ 旋转，选符号使 $x(s)=R_v(s)x_0$ 的法向坐标绝对值在 $s=0$ 开始增长。在固定小区间 $0\le s\le\tau$ 内，$u$ 坐标远离零，法向坐标 $z(s)$ 符号固定，且 $|z(s)|\asymp |z(0)|+s$。这是因为法向坐标的导数等于带固定符号的 $u$ 坐标。$v$ 坐标 $w$ 保持固定。

取半径为 $r=c_0a$ 的起始弦距球冠，$c_0$ 为小常数。限制范数除以 $L$ 为 $G_0\asymp a^2$。令 $M=G_0/\lambda$，取 $n=\lfloor c_1\min(M^2,\theta^{-1})\rfloor$，$c_1$ 充分小。为排除 $a\ge K\theta^{15/11}$，先假设其对充分大的固定 $K$ 成立。则 $n$ 趋于无穷，且 $R=n\theta\le\tau$。前 $n+1$ 个移位的中心相距至少 $c\theta$，故球冠互不相交。由互不相交移位的估计，在筛选中心以前，每个球冠的归一化损失至多为 $\sqrt n\,\lambda\le G_0/2$。

在第一段轨道的后半段，记 $Z=|z(0)|+R$、$\sigma=(w^2+Z^2)^{1/2}$。到 $u$ 轴的径向距离 $\rho(s)=(w^2+z(s)^2)^{1/2}$ 与 $\sigma$ 同阶且单调，导数绝对值至少为 $c Z/\sigma$。每隔 $k=\lceil C_2\max(1,r\sigma/(\theta Z))\rceil$ 个中心保留一个。固定 $C_2$ 充分大，便有至少 $4r$ 的径向间隔。下文给出 $k=o(n)$，所以保留球冠数为 $n/k$ 量级。其并集 $F$ 上的归一化限制范数满足 $G_1\gtrsim G_0\sqrt{n/k}\gtrsim\lambda n/\sqrt k$。

第二次传播以绕 $u$ 的 $m=\lceil C_3\max(1,r/(\theta\sigma))\rceil$ 个原始步组成一个字，重复至 $n_2=\lfloor\tau/(m\theta)\rfloor$ 次。同一个中心的移位速度与 $\sigma$ 同阶，所以取足够大的固定 $C_3$ 后，弦距至少为 $4r$。不同中心到 $u$ 轴的径向距离在任意移位中保持固定。径向距离是位置的 $1$-Lipschitz 函数，故径向间隔也保证至少 $4r$ 的分离。整个中间移位并集因而互不相交。

两步幅之积满足
$$
k m\lesssim 1+\frac{a}{\theta R},\qquad
\frac{\theta n^2}{km}\gtrsim\min\!\left(\theta n^2,\frac{\theta^3n^3}{a}\right).
$$
第一式由 $1+O(a\sigma/(\theta Z))$ 与 $1+O(a/(\theta\sigma))$ 相乘得到，其中 $R\le Z\le\sigma\lesssim1$，且 $a=o(\theta)$。当 $n\asymp a^4/\theta^6$ 时，最小值的两项分别为 $a^8/\theta^{11}$ 和 $a^{11}/\theta^{15}$ 量级。在 $a\ge K\theta^{15/11}$ 下，第一项一致增长，第二项至少为 $K^{11}$ 的固定倍数。当 $n\asymp1/\theta$ 时，两项分别为 $1/\theta$ 和 $1/a$ 量级。同样的步幅界还给出 $k=o(n)$ 和 $m\theta=o(1)$。在未达到 $n$ 上限时，使用 $k/n\lesssim1/n+\theta^{10}/a^7$ 和 $m\theta\lesssim\theta+\theta^5/a^3$。达到上限时，两极限由 $a=o(\theta)$ 得到。

由 $m$ 步组成的字的偏差至多为 $m\varepsilon$，所以第二次互不相交的传播中，每个并集的归一化损失至多为 $\lambda m\sqrt{n_2}\lesssim\lambda\sqrt{m/\theta}$。取足够大的 $K$，步幅比值界使它至多为 $G_1/2$。最后的并集给出
$$
\|g\|_2/L\gtrsim G_1\sqrt{n_2}
\gtrsim(\lambda/\theta)\sqrt{\theta n^2/(km)},
$$
与总体范数界矛盾。故 $a=O(\theta^{15/11})$，得到振幅上界。在黎曼猜想输入下，六素数保留零点配对制备的密度具有一致正上下界，两种偏差预算与球面面积下的值同阶，因而结论也适用。

### 推广到任意固定的有限 $p>1$

记 $J=p^2+2p+3$，并令 $B=[1+\log_+(\theta/\lambda)/\log(1/\theta)]^c$ 为原始字覆盖因子。对充分小的 $\theta$ 和 $0<\lambda\le c_p\theta^{2+1/p}$，同一轨道论证给出
$$
\frac{D_p}{L}\lesssim_p
\max\left\{
\lambda^{p/(p+2)}\theta^{-(p-1)^2/[p(p+2)]}B^{(p-1)/(p+2)},
\bigl(\lambda^p\theta^{-(p-1)}\bigr)^{(p+1)/J}B^{p(p-1)/J}
\right\}.
$$
对严格低于 $\theta^{2+1/p}$ 的每个固定幂次预算，两项都改善了前述全尺度球冠上界的 $\theta$ 指数。

取小 $c_p$，前述球冠界保证 $a<\theta$。用 $G_0\asymp a^{1+2/p}$，取 $n=\lfloor c_1\min((G_0/\lambda)^{p/(p-1)},\theta^{-1})\rfloor$，使第一段的损失 $\lambda n^{1-1/p}$ 小于 $G_0/2$。在秩退化平面附近沿用步幅 $k,m$，故 $km\lesssim1+a/(\theta^2n)$。在固定正则区域用 $k=m=1$ 和正则两角矩形。两种情形均令
$$
X=\frac{\theta^{p-1}n^p}{km}
\gtrsim\min\!\left(\theta^{p-1}n^p,\frac{\theta^{p+1}n^{p+1}}{a}\right).
$$
当 $X$ 较大时，由 $k/n\le(n\theta)^{p-1}/X$ 和 $m\theta\le(n\theta)^p/X$，第一段保留足够多的中心，第二段也可取完整的 $n_2\asymp1/(m\theta)$ 个步幅。第一段保留范数至少为 $c\lambda n/k^{1/p}$。第二段每份损失至多为 $C\lambda m^{1/p}\theta^{-1+1/p}$，其与保留范数之比至多为 $C X^{-1/p}$。故最终并集的归一化范数至少为 $c(\lambda/\theta)X^{1/p}$。若 $X$ 超过 $B^p$ 的充分大倍数，即与 Haar 总体界矛盾。

在 $n$ 未达到上限时，代入 $n\asymp a^{(p+2)/(p-1)}\lambda^{-p/(p-1)}$。若 $a$ 超过所列两项的充分大倍数，$X$ 下界中的两项均超过所需的 $B^p$ 倍数。在达到上限时，$X\gtrsim\theta^{-1}$。令 $S=\log(1/\theta)$，当误差处在极细阈值 $\exp[-A_pS\log(S+2)]$ 以上时，$B^p=O((\log(S+2))^{cp})=o(\theta^{-1})$。在阈值以下，自适应传播所得的最优球冠界直接推出新界。故结论覆盖所述全部范围。

### 原始轴附近的三次传播

在 $p=2$ 的三次误差预算下，若达到最大绝对偏差的点到某个原始轴端点或其对跖点的弦距至多为 $C_*\theta^{5/36}$，其中 $C_*$ 固定，则归一化偏差满足 $a\lesssim_{C_*}\theta^{25/18}$。

假设 $a\ge K\theta^{25/18}$，其中 $K$ 为充分大的固定常数。全局 $15/11$ 界保证第一段长度 $n$ 未达到上限，故 $n\asymp a^4/\theta^6$、$R=n\theta=O(\theta^{5/11})$。第一轨道的保留子序列给出 $G_1\gtrsim\lambda n/\sqrt k$。第二轨道用同一步幅 $m$，但取
$$
j_2=\left\lfloor c_2\min\left\{\frac{n^2}{km^2},\frac{R}{m\theta\sigma}\right\}\right\rfloor.
$$
取小的固定 $c_2$，每份的损失至多为 $G_1/2$，总转角至多为 $c_2R/\sigma\le c_2$，故各移位并集互不相交。每个第二阶段中心相对其原中心移动至多 $C\sigma m\theta j_2\le CR$。第一段传播的偏移至多为 $R$，球冠半径满足 $r/R=O(\theta^5/a^3)=o(1)$。整个并集 $F_2$ 因而位于 $x_0$ 周围弦距 $CR$ 内，归一化范数至少为 $c\lambda n\sqrt{j_2/k}$。

能否进行第三次传播由以下两项控制。
$$
X_a=\frac{\theta n^3}{k^2m^2},\qquad
X_b=\frac{\theta n^2}{km\sigma}.
$$
前面的步幅乘积界给出 $X_a\gtrsim\min\{a^{12}/\theta^{17},a^{18}/\theta^{25}\}$。对 $X_b$，令 $d=a/\theta$。保留径向因子可得 $km\sigma\lesssim \sigma+d+d\sigma^2/R+d^2\sigma/R$。由 $d^2/R\asymp\theta^3/a^2=o(1)$，最后一项可并入 $\sigma$。以 $N$ 为轴平面的单位法向，写 $x_0=(u\cdot x_0)u+w v+z_0 N$。两项投影 $w,z_0$ 在 $\pm u$ 均为零，故 $|w|+|z_0|\le2d(x_0,\{\pm u\})$。由轴附近的假设和 $R$ 的界，得到 $\sigma\lesssim_{C_*}\theta^{5/36}$，于是
$$
X_b\gtrsim\min\left\{\frac{a^8}{\theta^{11}\sigma},\
                       \frac{a^7}{\theta^{10}},\
                       \frac{a^{11}}{\theta^{15}\sigma^2}\right\}.
$$
取足够大的 $K$ 和足够小的 $\theta$，$X_a,X_b$ 均可超过任意指定常数。由于 $\theta n=R=o(1)$，定义 $j_2$ 时取整前的两项均趋于无穷。第一阶段的抽取也满足 $k/n\lesssim 1/n+\theta^{10}/a^7=o(1)$。

第三次传播回到 $v$ 轴。取字长 $m_3=\lceil C_3 R/\theta\rceil$，其中固定的 $C_3$ 大于 $F_2$ 的外接球冠半径常数。该球冠中心的轨道速度有正下界。由圆轨道弦距公式，在固定小角区间内任意两个移位中心至少相距 $c m_3\theta$。取 $C_3$ 大于半径常数的四倍除以 $c$，外接球冠便互不相交，每个中间移位并集均位于对应球冠内。可用移位数 $j_3\asymp1/R$，每份归一化损失至多为 $C\lambda m_3\sqrt{j_3}\lesssim\lambda\sqrt{n/\theta}$。由 $j_2$ 的界，$G_2$ 与 $\lambda\sqrt{n/\theta}$ 的比值至少为 $c\sqrt{\min(X_a,X_b)}$。取充分大的 $K$，第三次传播的每份至少保留一半范数，使总体范数至少为 $c(\lambda/\theta)\sqrt{\min(X_a,X_b)}$，超过 Haar 上界。由此得到轴附近的估计。所列单周期见证恰在原始轴端点达到最大值。

对 $|z_0|\ge c_*\theta^{3/8}$ 的最大偏差点，$11/8$ 界仍一致成立，其中 $c_*>0$ 固定。若 $|z_0|<1/4$，在两段轨道的步幅界中保留 $Z$，得到 $km\lesssim1+a/(\theta Z)$。在 $a\ge K\theta^{11/8}$ 下，第一段未达到上限，且 $\theta n^2/(km)\gtrsim\min(a^8/\theta^{11},a^7Z/\theta^{10})$。两项分别至少为 $K^8$ 与 $c_*K^7$ 的固定倍数，故两段传播给出同一矛盾。结合轴附近的估计，远大于 $L\theta^{11/8}$ 的最大偏差只能出现在趋于秩退化平面的条带中，并且在上述轴邻域之外。

### 最优指数的一个充分 Green 函数界

当 $p=2$ 时，在归一化球面面积上记 $U_jf=f\circ s_j$，取惰性算子 $P=I/2+(U_1+U_1^*+U_2+U_2^*)/8$。对半径为 $\rho$ 的弦距球冠 $C$，令 $h_C=\mathbf1_C-\mu(C)$。每个固定有理形状下，固定控制对的谱隙使 $(I-P)^{-1}$ 在零均值函数上有界，故可定义中心化 Green 量 $G_\theta(C)=\langle h_C,(I-P)^{-1}h_C\rangle$。sshx 复核给出的充分条件是，在 $\rho=\theta^{10/7}$ 时，对所有球冠中心一致有 $G_\theta(C)\lesssim\rho^{5/2}/\theta$。在选好符号的中心化 $f$ 的最大点作球冠，可得 $\langle f,h_C\rangle\ge(\max f-L\rho)\rho^2/4$。谱 Cauchy–Schwarz 不等式与 $\langle f,(I-P)f\rangle\le\varepsilon^2/4$ 因而给出 $\max f\le L\rho+C\varepsilon\,\theta^{-1/2}\rho^{-3/4}$。在所取半径和三次误差下，两项均为 $O(L\theta^{10/7})$。振幅与 $L\rho$ 同阶的周期见证在第一根轴处的球冠配对为 $L\rho^3$ 量级，能量为 $O(L^2\theta\rho^{7/2})$，故该点的 Green 下界恰为所需尺度。一致 Green 上界仍待证明。

## 球冠 Green 函数的早期协方差与谱范围

对原始等角垂直控制，沿用上述惰性算子 $P$。记 $C_\rho(y)$ 为弦距球冠、$\mu$ 为归一化球面面积、$h_C=\mathbf1_C-\mu(C)$。在 $\theta$ 充分小、$\theta^2\le\rho\le a\theta$ 时，取固定小常数 $a,b>0$ 以及 $N=\lfloor b\rho/\theta^2\rfloor$。则
$$
\sup_{y\in S^2}\sum_{n=0}^N\langle h_{C_\rho(y)},P^n h_{C_\rho(y)}\rangle
 \asymp \frac{\rho^{5/2}}{\theta}.
$$
任一原始轴端点都达到下界的量级。

### 短时返回与带符号桥

对初始点 $x$，选原始轴 $v$ 使 $|v\times x|\ge1/\sqrt2$，向 $v\times x$ 的单位方向投影。给定所有轴与恒等步的选择以及另一根轴的符号，绕 $v$ 的 $m$ 次旋转仍各有独立公平的符号。在 $n\le c/\theta$ 时，每个前缀与后缀都在单位元的 $O(n\theta)$ 邻域。把一个 $v$ 符号从负改为正，末态投影变化恰为 $2\sin\theta\,w\cdot S(v\times x')$，其中 $w$ 是投影方向，$x'$ 为改动前位置，$S$ 为此步之后的旋转积。取小 $c$，该变化至少为 $c_1\theta$。若球冠直径 $2\rho<c_1\theta$，能进入该球冠的符号串构成反链。由 Sperner 不等式，条件概率为 $O((m+1)^{-1/2})$。对 $m\sim\operatorname{Bin}(n,1/4)$ 取平均得到 $P^n(x,C)\lesssim(n+1)^{-1/2}$，对起点和球冠一致。乘以 $\mu(C)=\rho^2/4$ 并求和到 $N$，即得上界。

下界从另一根原始轴的端点 $u$ 出发。记 $S_i$ 为绕 $v$ 的带符号计数，补偿后的位置为 $Y_i=R_v(-\theta S_i)X_i$。给定步类型与全部 $v$ 符号，只有 $u$ 步改变 $Y_i$。它绕轴 $a_i=R_v(-\theta S_i)u$ 作独立公平的正负旋转。两种旋转的平均为 $I-(1-\cos\theta)\Pi_{a_i}^\perp$。由 $|\Pi_{a_i}^\perp u|\le\theta|S_i|$ 和 Young 不等式，条件平方距离 $D_i=\mathbb E|Y_i-u|^2$ 满足
$$
D_i\le(1+C\theta^2)D_{i-1}+C\theta^4 S_i^2.
$$
再给定 $S_n=0$，所选 $M$ 个 $v$ 符号构成零和桥。若 $M\ge2$，不同符号的乘积均值为 $-1/(M-1)$，故任一部分计数的二阶矩至多为 $n$。若 $M=0$，计数恒为零。递推给出 $\mathbb E[|X_n-u|^2\mid S_n=0]\lesssim\theta^4n^2$。特征函数 $(3/4+\cos(t)/4)^n$ 在零点附近的积分给出 $\Pr(S_n=0)\gtrsim(n+1)^{-1/2}$。取小 $b$，由 Markov 不等式，至少一半的桥返回 $u$ 的 $\rho/2$ 邻域。对 $C_{\rho/2}(u)$ 内的任一起点施加同一串旋转，弦距保持，因而返回 $C_\rho(u)$。积分后得到 $\rho^2(n+1)^{-1/2}$ 量级的协方差下界，中心化项 $\rho^4/16$ 在该区间一致为较小阶。

一致逐点返回上界可延伸至 $n\le c'\theta^{-2}$。记单步矩阵为 $O_i$、前缀为 $M_i=O_i\cdots O_1$。鞅增量 $(O_i-\mathbb E O_i)M_{i-1}$ 为 $O(\theta)$，累计漂移为 $O(n\theta^2)$。对矩阵各元素用极大 Azuma–Hoeffding 不等式，前缀离开固定小单位元邻域的概率至多为 $C\exp[-c''/(n\theta^2)]$。取两个可比较且前缀均留在邻域内的符号串，按时间顺序逐个替换不同符号。每次替换使用较大串的前缀和较小串的后缀，二者均满足单次翻转公式的估计。故留在邻域且进入球冠的符号串仍构成反链。把独立步分为长度 $m=\lfloor n/2\rfloor$ 与 $n-m$ 的两段。若前段留在邻域，给定后段，目标的逆像仍为同半径球冠。若后段留在邻域，给定前段可固定后段起点。两种情形均适用反链界。若两段都离开邻域，保留前段离开邻域的条件，对后段使用无条件返回界。记 $F(n)=\sup_{x,y}P^n(x,C_\rho(y))$。对 $n\ge2$ 得
$$
F(n)\le C(n+1)^{-1/2}+p_{\rm bad}(m)F(n-m).
$$
在 $n\le c'\theta^{-2}$ 下取小 $c'$，由鞅界得 $p_{\rm bad}(m)\le1/4$。又因 $(n+1)/(n-m+1)\le2$，归纳即得整个范围上的返回上界。

若起点 $x$ 满足 $|(u\times v)\cdot x|\ge\kappa>0$，可同时对两轴的符号计数。固定 $\kappa$，在 $\rho\le a_\kappa\theta$ 与 $n\le c_\kappa\theta^{-2}/\log(1/\theta)$ 时，球冠进入概率至多为 $C_\kappa/(n+1)$。给定步类型，将两个符号格分别分解为对称链。此分解可按符号数归纳。对链 $A_j,\ldots,A_{m-j}$，在末端添加 $A_{m-j}\cup\{e\}$，将其余含新坐标 $e$ 的副本组成第二条链。每条链经过中间秩恰好一次。

在一对链的乘积中比较两个留在邻域的字，令前缀偏差至多为 $\delta\le\kappa/12$，两轴正号计数的变化为 $d_u,d_v$。每一根轴内部的改变方向相同。按时间顺序替换符号，将末态差除以 $2\sin\theta$，其主项为 $d_u u\times x+d_v v\times x$，误差范数至多为 $3\delta(|d_u|+|d_v|)$。两个切向列的行列式绝对值至少为 $\kappa$，最大奇异值至多为 $\sqrt2$，故主项范数至少为 $\kappa(|d_u|+|d_v|)/2$。取小 $a_\kappa$，每一对链的乘积中至多一个留在邻域的字进入球冠。对两项中央二项式之积取平均，并使用每根轴步数的二项分布下尾界，得到 $O(1/(n+1))$。在所述时段，离开邻域的概率也不超过同阶。因而在 $\rho=\theta^{10/7}$ 下，若球冠中心离秩退化平面有固定正距离，前 $N+1$ 项协方差之和仅为 $O_\kappa(\rho^2\log(N+2))$。

### 外侧谐波与时间范围的上界

各旋转保持球面谐波次数 $\ell$，且 $0\preceq P\preceq I$。若 $\ell\le1/\theta$，所有轴向频率满足 $|m\theta|\le1$，故精确 Dirichlet 型给出 $I-P$ 的下界 $c\theta^2(-X_u^2-X_v^2)$。用球面 Laplacian 与法轴频率界 $|m|\le\ell$，在该次数上有 $-X_u^2-X_v^2\succeq\ell I$。加法公式给出 $\|\Pi_\ell h_C\|_2^2\le(2\ell+1)\mu(C)^2$。将逆算子的界从 $1$ 求和到 $\lfloor1/\theta\rfloor$，低次部分的全时段协方差为 $O(\rho^4\theta^{-3})$。

对每个 $\ell\ge1$，用原始覆盖估计将每个 Haar 旋转近似到角误差 $1/(4\ell)$，字长至多为 $T_\ell=C\theta^{-1}[1+\log(2\ell)/\log(1/\theta)]^{c_0}$。在次数 $\ell$ 上，旋转算子误差至多为角误差乘以 $\ell$。该次数上的 Haar 平均为零，故逐项相消给出 $\|g\|_2\le\|g\|_2/4+T_\ell\max_j\|g-g\circ s_j\|_2$。该次数的逆谱隙因而为 $O(T_\ell^2)$。

对 $J\ge6$，球冠指示函数在 $J$ 以上的谐波平方质量为 $O(\rho/J)$。用上文的正中心三角核取平均，令 $M$ 与 $J$ 同阶，核的次数 $3(M-1)\le J$，第一角矩为 $O(1/M)$。旋转不变性使该平均在每个谐波次数上为标量。输出轨道的三角次数至多为 $3(M-1)$，故用最高频率 $\ell$ 检验即可看出高次部分被消去。球冠与转角为 $\alpha$ 的像的对称差面积至多为 $O(\rho\alpha)$，由弦距环带界可得。Jensen 不等式给出平均误差平方 $O(\rho/M)$。在二进次数区间上使用逆谱隙界，得全时段高次协方差界
$$
\sum_{n\ge0}\langle\Pi_{>J}h_C,P^n\Pi_{>J}h_C\rangle
 \lesssim \theta^{-2}\frac{\rho}{J}
       [1+\log(2J)/\log(1/\theta)]^{2c_0}.
$$

现在取 $\rho=\theta^{10/7}$ 和 $J=\lceil\theta^{-22/7}\rceil$。目标量级为 $\theta^{18/7}$。低次贡献更小，高于 $J$ 的贡献至多与目标同阶。中间次数的逆谱隙至多为 $O(\theta^{-2})$，故 $n\ge T_*=\lceil C_*\theta^{-2}\log(1/\theta)\rceil$ 的贡献至多为 $C\mu(C)\theta^{-2}e^{-c\theta^2 T_*}$，取大 $C_*$ 即低于目标。$I-P$ 中不小于 $(N+1)^{-1}$ 的谱隙在 $n>N$ 的贡献至多为 $(N+1)\langle h_C,P^Nh_C\rangle=O(\rho^{5/2}/\theta)$。剩余的等价估计只涉及次数 $\lfloor1/\theta\rfloor<\ell\le J$、时间 $N<n<T_*$ 和小于 $(N+1)^{-1}$ 的谱隙。这些谱范围上的协方差非负。此约化使用原始离散旋转。由黎曼猜想输入下的保留零点密度上下界，所得观察界可转移到该制备模型。

## 中间误差范围内的最优 $L^2$ 阶

对原始两种等角垂直控制，观察振幅满足
$$
D_2(\theta,\varepsilon,L)\asymp L(\lambda\theta^{-1/2})^{4/7},
\qquad \lambda=\varepsilon/L.
$$
这里 $\theta$ 充分小，且 $C_*\theta^4[\log(1/\theta)]^{7/2}\le\lambda\le c_*\theta^{9/4}$，其中 $C_*$ 固定且充分大，$c_*$ 固定且充分小。在三次误差下，量级为 $L\theta^{10/7}$。证明给出原始离散步行的完整球冠 Green 界 $C\rho^{5/2}/\theta$，适用于 $\theta^2[\log(1/\theta)]^2\le\rho\le a\theta$，其中 $a>0$ 为小绝对常数。

### 交换独立的步段

记 $A_e x=e\times x$ 为单位轴 $e$ 的反对称矩阵。将惰性步写成 $O_i=I+\theta B_i+E_i$，其中 $B_i$ 按步类型等于 $0,\pm A_u,\pm A_v$ 之一。各 $B_i$ 独立、中心化，且 $\|E_i\|\lesssim\theta^2$。令 $M_i=O_i\cdots O_1$。$M_i-I$ 的条件漂移至多为 $O(i\theta^2)$，鞅增量的期望平方和为 $O(i\theta^2)$。在 Frobenius 范数下有 $\mathbb E\|M_i-I\|^2\lesssim i\theta^2+i^2\theta^4$。展开乘积得
$$
M_q-I-\theta\sum_{i\le q}B_i
 =\theta\sum_{i\le q}B_i(M_{i-1}-I)+\sum_{i\le q}E_iM_{i-1}.
$$
第一个和为鞅，由上述二阶矩控制。第二个和的范数为 $O(q\theta^2)$。令 $s=\theta\sqrt q$，当 $q\theta^2\to0$ 时，两项除以 $s$ 后都在 $L^2$ 趋零。

当 $q\to\infty$ 时，$q^{-1/2}\sum B_i$ 的两项轴系数趋于协方差为 $I/4$ 的中心高斯。故对任意固定小 $\eta>0$，$M_q-I$ 落入 $sA_u$ 或 $sA_v$ 各自的 $\eta s$ 邻域的概率都有正下界。具体地，先用半径为 $\eta/2$ 的高斯邻域给首项概率取固定正下界，再扣去缩放余项超过 $\eta/2$ 的 Markov 上界。后者一致趋零。若一对独立的 $q$ 步字的两个乘积 $A,B$ 分别落入这两个邻域，称这对字有效。给定两个实际字组成的无序对，有效对的先后顺序为公平比特。互不相交的有效对的顺序比特条件独立，其他对的顺序可固定。令 $A$ 接近 $I+sA_u$、$B$ 接近 $I+sA_v$，正比特取乘积 $AB$，则
$$
AB-BA=[A-I,B-I]=s^2 A_{u\times v}+O(\eta s^2).
$$

### 三组符号

取 $q=\lceil B_0\rho/\theta^2\rceil$，其中 $B_0$ 为大常数。将 $n$ 步分为三个长度约 $n/3$ 的连续段，依次保留原始符号、成对的 $q$ 步字和成对的 $Q$ 步字，其中
$$
L_n=\lceil\sqrt{1+n/q}\rceil,\qquad Q=\lceil DqL_n\rceil
$$
且 $D$ 为固定大常数。当 $n/q$ 超过足够大的固定常数时使用两类字对，使 $Q\le n/24$。其余 $n$ 使用前面的单组估计。在 $n\le c_0\theta^{-2}$ 内，两类字长均趋于无穷，且 $Q\theta^2\lesssim q\theta^2+\sqrt{q\theta^2}=o(1)$，所以有效概率都有一致正下界。给定无序对、无效对的顺序和多余步。对第一段给定步类型和其中一根轴的符号。余下的原始符号及两组顺序比特均独立公平。比特数量 $m_0,m_1,m_2$ 来自互不相交的步段，二项试验次数依次为 $n,n/q,n/Q$ 量级，成功率均有正下界。同一长度采用相同的判定规则与无条件字分布，因此在给定无序对之前具有二项分布。

若一个字的所有前缀矩阵都在 $I$ 的固定小邻域 $\delta$ 内，称它为良好字。若起点满足 $|(u\times v)\cdot x|<1/2$，取轴坐标绝对值较大的轴为 $u$，并在第一段保留 $v$ 符号。把三组比特格分解为对称链，再将短字对的每条链切成至多含 $L_n$ 个顶点的连续段。由于 $m_1\le n/q$，切分后的链数至多为 $\binom{m_1}{\lfloor m_1/2\rfloor}+2^{m_1}/L_n\lesssim 2^{m_1}/\sqrt{m_1+1}$。

比较同一组三条链乘积中的两个良好字。每组内部的符号改变方向一致。记三组带符号变化数为 $d_0,d_1,d_2$，其中 $|d_1|\le L_n$。把每对字合为一步，记两个字合并后的矩阵为 $A_i,B_i$。乘积之差展开为 $\sum_i A_N\cdots A_{i+1}(B_i-A_i)B_{i-1}\cdots B_1$。后缀与 $I$ 相距至多 $2\delta$，前缀至多 $\delta$。二者均为旋转，所以每项与 $B_i-A_i$ 的算子范数差至多为 $3\delta\|B_i-A_i\|$。这一界同时适用于原始符号和两种交换字长。令 $w=u\times v$，末态差为
$$
(2\sin\theta)d_0(v\times x)+\theta^2(qd_1+Qd_2)(w\times x)+E,
\quad
|E|\lesssim(\eta+\delta)\bigl(\theta|d_0|+\theta^2q|d_1|+\theta^2Q|d_2|\bigr).
$$
若 $d_2\ne0$，则 $Q|d_2|\ge DqL_n\ge Dq|d_1|$。故总有 $|qd_1+Qd_2|\gtrsim q|d_1|+Q|d_2|$。两切向方向的行列式为 $x\cdot(v\times w)=u\cdot x$。选轴的规则给出 $|u\cdot x|^2\ge (1-|w\cdot x|^2)/2\ge3/8$，所以下界覆盖整个区域。取小 $\eta,\delta$，主项控制误差。由 $\rho\le a\theta$ 和 $q\theta^2\ge B_0\rho$，两个不同的字的末态相距大于 $2\rho$。所以每组三条链的乘积至多有一个良好字进入球冠。

条件概率至多为 $C[(m_0+1)(m_1+1)(m_2+1)]^{-1/2}$。对二项计数取平均并使用 $Q\asymp\sqrt{nq}$，得 $C(n+1)^{-1/2}(1+n/q)^{-3/4}$。在 $|w\cdot x|\ge1/2$ 的正则区域，原始两符号组的估计给出 $C/(n+1)$。故一致良好字上界为 $C b(n)$，其中
$$
b(n)=(n+1)^{-1}+(n+1)^{-1/2}(1+n/q)^{-3/4}.
$$
对无条件进入概率的上确界 $F(n)$ 使用前面的两段递推。若有一段良好，给定另一段，贡献至多为 $O(b(n))$。若两段均不良好，贡献至多为 $p_{\rm bad}(\lfloor n/2\rfloor)F(\lceil n/2\rceil)$。取小 $c_0$，使 $n\le T=\lfloor c_0\theta^{-2}\rfloor$ 时该不良概率至多为 $1/4$。由 $b(\lceil n/2\rceil)\le2^{5/4}b(n)$，归纳得 $F(n)\lesssim b(n)$。

### 完整 Green 界

协方差至多为 $\mu(C)F(n)$。求和至 $T$ 得 $O(\mu(C)\sqrt q)$。$b(n)$ 的第一项累积为 $O(\log(T+2))$，由 $\rho\ge\theta^2[\log(1/\theta)]^2$ 可吸收到 $\sqrt q$。第二项在 $q$ 前的和为 $O(\sqrt q)$，此后按 $n^{-5/4}$ 衰减，仍给同阶。另有 $\theta^{-2}b(T)\lesssim1+q^{3/4}T^{-1/4}\lesssim\sqrt q$。

取 $J=\lceil\theta^{-5}\rceil$。前面的字网估计使不超过 $J$ 的次数的逆谱隙一致至多为 $C\theta^{-2}$。这些次数上，每个 $P$ 的谱值 $p$ 的尾权重 $p^{T+1}/(1-p)$ 至多为 $C\theta^{-2}p^T$。因此这些次数在 $T$ 后的协方差至多为 $C\theta^{-2}\langle h_C,P^Th_C\rangle\lesssim\mu(C)\sqrt q$。由球冠谐波尾界，更高次数在所有时间的贡献为 $O(\theta^{-2}\rho/J)=O(\rho\theta^3)$，在所述半径范围内至多为 $C\rho^{5/2}/\theta$。再用 $\mu(C)=\rho^2/4$ 和 $\sqrt q\asymp\sqrt\rho/\theta$，即得完整 Green 界。前面的短时下界表明，在原始轴端点达到同阶。

对带符号的中心化 $f$，记其最大值为 $M$，在最大点作球冠。由球冠配对、Dirichlet 型和谱 Cauchy–Schwarz 不等式，$M\le L\rho+C\varepsilon\theta^{-1/2}\rho^{-3/4}$。取 $\rho=(\lambda\theta^{-1/2})^{4/7}$，预算条件保证它位于所述半径范围内。振幅参数为 $\rho$ 的小固定倍数的单周期脉冲给出匹配下界。这些估计适用于原始共同钟表返回。在黎曼猜想输入下，保留零点密度的一致正上下界将结果转移到六素数配对制备。

## 法轴附近的对数增强

记 $S=\log(1/\theta)$，固定 $0<\delta<1$。对充分小的 $\theta$、充分大的固定 $C_\delta$ 和小的固定 $c>0$，原始两控制的观察振幅满足
$$
D_2/L\asymp_\delta
\max\{(\lambda\theta^{-1/2})^{4/7},\ \lambda^{1/2}S^{1/4}\}
\quad\text{当}\quad
C_\delta\theta^{6-2\delta}S^{-1/2}\le\lambda\le c\theta^{9/4}.
$$
两种行为在 $\lambda=\theta^4 S^{7/2}$ 处交接。特别地，在每个 $4<s<6$ 的固定幂次预算 $\lambda\asymp\theta^s$ 下，相对单球冠的对数增强确实存在。

将 Green 界推广到 $\theta^{3-\delta}\le\rho\le a_0\theta$ 时，取 $q=\max\{q_*,\lceil B_0\rho/\theta^2\rceil\}$，其中 $q_*$ 为固定的大整数。首项高斯近似给出对所有字长至少为 $q_*$ 的有效概率下界。两种字长的缩放矩阵余项仍一致趋零。到 $T$ 为止，返回界 $b(n)$ 的和为 $O(S+\sqrt q)$，且 $\theta^{-2}b(T)=O(\sqrt q)$。将最高次数截断取为 $\lceil\theta^{-6}\rceil$。更高次数的完整尾部为 $O(\rho\theta^4)\lesssim\rho^2$，其余次数在晚时的和由逐次逆谱隙和 $T$ 时的返回界控制。故
$$
G_\theta(C)\lesssim \rho^2(S+\sqrt\rho/\theta).
$$

### 旋转周期格上的对数包络

在两根控制轴的单位法轴附近，使用图册 $(x,y,z)=(x,y,\sqrt{1-x^2-y^2})$。球面面积与平面面积同阶。令 $r=\sqrt{x^2+y^2}$、$R=\theta^{1-\delta/4}$、$M=\log(R/(4\theta))\asymp_\delta S$。给定 $\theta^{3-\delta}\le A\le a_1\theta$，其中 $a_1>0$ 为小常数，取
$$
E(r)=\min\{1,\max(0,\log(R/r)/M)\},\qquad
H(t)=(1-\operatorname{dist}(t,\theta\mathbb Z)/A)_+.
$$
在 $r=0$ 处令 $E=1$。观察函数 $f=c_1 L A E(r)H(x)H(y)$ 在图册外延拓为零，振幅为 $c_1 L A$。脉冲导数至多为 $1/A$，包络梯度至多为 $1/(4\theta M)$。取小 $c_1$，由图册及弦距比较得 Lipschitz 预算 $L$。

记非零集为 $F$。数出平面圆盘内的周期方块，可得 $\mu(F\cap\{r\le t\})\lesssim (A^2/\theta^2)(t+\theta)^2$。配对差只支撑在 $F\cup s_j^{-1}F$。两端点的半径相差 $O(\theta)$，故两端的 $r+\theta$ 同阶。由旋转保持面积，并集上的加权积分至多为 $F$ 上同一积分的固定倍数。

由径向导数，包络变化至多为 $C\theta/((r+\theta)M)$。在 $r=O(\theta)$ 时使用平台附近的导数界。绕第一轴旋转保持 $x$ 并将 $y$ 变为 $\cos\theta\,y-\sin\theta\,z$。由 $1-z=O(r^2)$，这个平移与 $-\theta$ 相差至多 $C\theta(r+\theta)^2$。第二轴给出针对 $x$ 的同阶估计，符号相反。由周期性，变化的脉冲因子至多改变 $C\theta(r+\theta)^2/A$。故在支撑并集上绝对配对差至多为
$$
CL\left[\frac{A\theta}{(r+\theta)M}+\theta(r+\theta)^2\right].
$$
用二进环带和圆盘计数，得 $\int_F(r+\theta)^{-2}\,d\mu\lesssim(A^2/\theta^2)(1+\log(R/\theta))$。另一项满足 $\int_F(r+\theta)^4\,d\mu\lesssim(A^2/\theta^2)R^6$。因此每项平方偏差至多为 $C_\delta L^2(A^4/S+A^2R^6)\lesssim_\delta L^2 A^4/S$，其中用了 $R^3/A\le\theta^{\delta/4}$。

对以法轴端点为中心的球冠，取 $A$ 为 $\rho$ 的固定大倍数，并取小 $a_0$。见证除以振幅后，在球冠上有固定正下界，由面积计数其均值为 $o(1)$。它与 $h_C$ 的配对至少为 $c\rho^2$，能量至多为 $C_\delta\rho^2/S$。Green 不等式给出 $G_\theta(C)\gtrsim_\delta\rho^2 S$。当 $\rho\ge\theta^2$ 时，原始轴端点的短时下界还给出 $\rho^{5/2}/\theta$。由此证实扩大范围内球冠 Green 上确界的最优阶。

### 两种观察尺度

球冠不等式给出
$$
M_f\le L\rho+C\varepsilon\left[\frac{\sqrt S}{\rho}
                                     +\theta^{-1/2}\rho^{-3/4}\right],
$$
其中 $M_f$ 为选好符号的中心化观察的最大值。取 $\rho$ 与结论中两种振幅尺度的最大值同阶。预算条件保证其适用。若第一项占优，半径至少为 $\theta^2 S^2$，单周期见证达到该界。若第二项占优，取 $A$ 为 $\lambda^{1/2}S^{1/4}$ 的小固定倍数，法轴见证满足预算并达到该阶。在黎曼猜想输入下，保留零点制备密度具有一致正上下界，故只改变固定常数。

## 三阶字尺度的精细过渡

对充分小的 $\theta$ 和 $0<\lambda\le c\theta^{9/4}$，原始两控制的一致最优阶为
$$
D_2/L\asymp
\max\left\{(\lambda\theta^{-1/2})^{4/7},\
\sqrt{\lambda}\,[1+\log_+(\sqrt{\lambda}/\theta^3)]^{1/4}\right\}.
$$
当 $\lambda$ 为 $\theta^6$ 量级或更小时，此式给出单球冠阶 $\sqrt{\lambda}$。

记 $w=u\times v$。在 $|w\cdot x|\ge1/2$ 的正则区域，把字分三段，前两段分别保留原始 $u,v$ 符号，末段依次使用固定步数的互不相交块。令 $U=R_u(\theta)$、$V=R_v(\theta)$、$W=[V,[V,U]]$，其中 $[g,h]=ghg^{-1}h^{-1}$。$W$ 与 $W^{-1}$ 的书写列表同长，且其乘积之差为
$$
W^{-1}-W=2\theta^3 A_u+O(\theta^4),
$$
因为 $[A_v,[A_v,A_u]]=-A_u$。当一个块取到两列表之一时有效。给定有效标志和无效数据，有效块的选择仍为独立公平比特，因为两列表的每个指定带符号步均以概率 $1/8$ 出现。三组计数的期望均为 $n$ 量级，并有二项分布下尾界。

取三组对称链的乘积，将细尺度链切成至多含 $\lceil\sqrt{n+1}\rceil$ 个顶点的连续段，链数仍与原来同阶。若前两组原始符号有变化，由切向行列式，其合成主位移至少为 $c\theta$。细尺度变化的总位移至多为 $O(\theta^3\sqrt{n+1})=O(\theta^2)$，其中 $n\le c_0\theta^{-2}$。拼接误差由三个位移尺度之和的小常数倍控制。故同一乘积链内，进入半径 $\rho\le a_0\theta$ 的球冠的良好字必须在两条粗尺度链上位置相同。固定粗位置后，两末态距离至少为细尺度秩差乘以 $c\theta^3$，故球冠最多容纳 $C(1+\rho/\theta^3)$ 个细位置。

对链数和比特数取平均，在正则区域，字是良好字且末态进入球冠的联合概率至多为 $C(1+\rho/\theta^3)(n+1)^{-3/2}$。原始两轴估计还给出 $C/(n+1)$。秩退化平面附近仍取 $q=\max(q_*,\lceil B_0\rho/\theta^2\rceil)$ 并用两尺度交换界。对下式仍可用同一两段归纳，因为 $b(\lceil n/2\rceil)\le2^{3/2}b(n)$。
$$
b(n)=\min\{(n+1)^{-1},(1+\rho/\theta^3)(n+1)^{-3/2}\}
    +(n+1)^{-1/2}(1+n/q)^{-3/4}.
$$
求和到 $T\asymp\theta^{-2}$ 得 $O(1+\log(1+\rho/\theta^3)+\sqrt q)$。

当 $\log(1/\rho)\le C_0\log(1/\theta)\log(2+\log(1/\theta))$ 时，取谐波截断 $J=\lceil(\rho\theta^3)^{-1}\rceil$。高次的贡献为 $O(\rho^2\theta)$ 乘以 $1+\log(2J)/\log(1/\theta)$ 的固定幂，因而为 $O(\rho^2)$。截断以下的晚时尾部由逆谱隙乘 $\mu(C)b(T)$ 控制。若 $\rho\ge\theta^3$，逆谱隙中的对数因子有界。若 $\rho<\theta^3$，$q$ 有界且 $\theta^{-2}b(T)=O(\theta^{1/2})$，可吸收较大的对数因子。于是完整 Green 界为
$$
G_\theta(C)\lesssim \rho^2[1+\log(1+\rho/\theta^3)+\sqrt\rho/\theta].
$$

对法轴见证，在 $\theta^3\le A\le c_1\theta$ 时取包络半径 $R=8\theta(A/\theta^3)^{1/6}$。此时 $M=\log(R/(4\theta))\asymp1+\log(A/\theta^3)$，且 $R^6/A^2=8^6\theta^3/A=O(1/M)$。同一加权支撑估计给出平方偏差 $O(L^2 A^4/M)$ 和 $LA$ 量级振幅。于是对数过渡可延伸到 $A$ 为 $\theta^3$ 量级处。

取两种振幅尺度的最大值为 $\rho$。因 $\sqrt{1+\log(1+r/\theta^3)}/r$ 递减，且在 $r=\sqrt\lambda[1+\log_+(\sqrt\lambda/\theta^3)]^{1/4}$ 处对数与所列因子同阶，谱球冠界给出上界。低于此前自适应细尺度阈值时，直接使用已经证明的纯球冠界。第一项占优时，$\lambda/\theta^4\gtrsim[\log(1/\theta)]^{7/2}$，故宽度远大于 $\theta^2$，单周期见证给出下界。第二项占优时，在变半径的法轴见证中取其小常数倍为 $A$。若对数有界，则单球冠已经达到下界。以黎曼猜想为输入时，同样通过密度比较将结果转移到保留零点制备。

再和连续估计合并，可得所有正误差预算上的一致最优阶。
$$
D_2/L\asymp\min\!\left(1,\,
\max\left\{(\lambda/\theta)^{4/5},\
(\lambda\theta^{-1/2})^{4/7},\
\sqrt{\lambda}[1+\log_+(\sqrt{\lambda}/\theta^3)]^{1/4}
\right\}\right).
$$
当 $\lambda\gtrsim\theta^{9/4}$ 且 $\lambda/\theta$ 较小时，连续上界中额外的 $O(\theta)$ 由其主尺度吸收。在这个范围内，其余两项也至多为连续尺度的常数倍。在 $\theta^{9/4}$ 以下，连续项至多为单周期项。当预算为 $\theta$ 量级或更大时，坐标型观察与直径界给出除以 $L$ 后的常数量级。

## $p=2$ 之外的平均幂次界

对同一对垂直旋转，记 $\lambda=\varepsilon/L$。对每个固定的 $2<p<3$，令 $a=(\lambda\theta^{-(1-1/p)})^{2p/(p+5)}$。当 $C_p\theta^{2/(p-1)}\le a\le c_p\theta$ 时，最优阶为 $D_p\asymp_p La$。对幂次预算 $\lambda\asymp\theta^s$，这覆盖 $3(p+1)/(2p)<s<1+6/[p(p-1)]$。此外，对每个固定的 $1<p<3$，在全部 $0<\lambda\le c_p\theta^{3+6/p}$ 上有 $D_p\asymp_p L\lambda^{p/(p+2)}$。

### 多于两种交换字长的返回界

固定整数 $m\ge1$，对球冠半径 $\rho\le a_0\theta$ 取 $q=\max(q_*,\lceil B\rho/\theta^2\rceil)$。惰性步行的进入概率满足
$$
F(n)\lesssim_m (n+1)^{-1}
 +(n+1)^{-1/2}(1+n/q)^{-(1-2^{-m})},
\qquad 0\le n\le c_0\theta^{-2}.
$$
在正则起点，良好字的两组原始符号给出第一项。在秩退化平面附近，保留一组原始符号，在互不相交的步段中使用 $m$ 组交换。字长从 $q_1=q$ 开始，取 $q_{j+1}=\lceil D q_j L_j\rceil$，其中 $L_j=\lceil\sqrt{1+n/q_j}\rceil$，$D$ 为大常数。当 $n/q$ 超过依赖 $m$ 的较大常数时，字长与 $n^{1-2^{-(j-1)}}q^{2^{-(j-1)}}$ 同阶，均可放入各自步段。由归纳，$q_j\theta^2=o(1)$ 一致成立，故沿用高斯有效概率界。若 $n/q$ 有界，原始单符号组的估计已经足够。

取对称链乘积，并把交换族 $i<m$ 的每条链切成至多含 $L_i$ 个顶点的连续段。长度为 $\ell$ 的链至多分成 $1+\ell/L_i$ 段，所有链长之和为 $2^M$。由 $M\le n/q_i$，总链段数至多为 $\binom M{\lfloor M/2\rfloor}+2^M/L_i\lesssim 2^M/\sqrt{M+1}$。固定条件数据后，字的全集为均匀的比特格乘积。各链段乘积在检验良好性与球冠进入之前已分割这个全集。设两个良好字的交换秩变化为 $d_i$。若 $j$ 是有变化的最大指标，则
$$
\sum_{i<j}q_i|d_i|\le\sum_{i<j}q_i L_i
 \le D^{-1}\sum_{i<j}q_{i+1}\le q_j/(D-1).
$$
末组交换压过此前所有组。两个切向列的行列式绝对值至少为 $\sqrt{3/8}$，最大奇异值至多为 $\sqrt2$，所以主项控制所有绝对位移尺度之和。取小的固定容差，使两个良好字的拼接误差至多为该下界的一半。不同字的剩余位移由 $q\theta^2\ge B\rho$ 与 $\rho\le a_0\theta$ 保证大于 $2\rho$。故每个链乘积至多一个良好字进入球冠。取计数平均后，原始组给出 $(n+1)^{-1/2}$，各交换组给出 $(1+n/q)^{-1}$ 的 $2^{-j}$ 次幂。其和为 $1-2^{-m}$。将 $n$ 替换为较长的一半，右端至多增大 $2^{3/2}$ 倍，所以仍可使用不良前半段概率的归纳。

### 由返回概率控制球冠的 $L^p$ 平均

对 $p\ge2$，平稳可逆路径 $(X_i)$ 满足 $\|f(X_n)-f(X_0)\|_p\lesssim_p\sqrt n\,\varepsilon$。其中 $D_i^+=f(X_i)-Pf(X_{i-1})$ 与 $D_i^-=f(X_{i-1})-Pf(X_i)$ 分别为正向和逆向鞅差。两和之差逐项相消，得到 $f+Pf$ 在端点间的变化。由条件 Jensen，每个鞅差的 $L^p$ 范数为 $O(\varepsilon)$。Burkholder 平方函数不等式与 $L^{p/2}$ 中的 Minkowski 不等式给出两和的 $O_p(\sqrt n\,\varepsilon)$ 界。来自 $f-Pf$ 的端点校正为 $O(\varepsilon)$。再给定起点可得 $\|f-P^nf\|_{L^p(\mu)}\lesssim_p\sqrt n\,\varepsilon$。

中心化后选符号，使最大值至少为振幅的一半。在最大点作半径 $\rho$ 的球冠 $C$，令 $\nu_n=P^n\mathbf1_C/\mu(C)$。该概率密度满足 $\|\nu_n\|_{p/(p-1)}\le(F(n)/\mu(C))^{1/p}$。因此从 $\nu_n$ 到 $\nu_{2n}$ 的平均变化至多为 $C_p\varepsilon\sqrt n(F(n)/\mu(C))^{1/p}$，第一步至多为 $C\varepsilon\mu(C)^{-1/p}$。取二进时刻至 $T\asymp\theta^{-2}$。固定幂次预算下字网估计给出 $\|f\|_p\lesssim_p\varepsilon/\theta$，故末次平均也由 $T$ 的同阶项控制。

取 $m$ 使 $3/2-2^{-m}>p/2$。交换项的二进和在 $q$ 前增长，此后几何衰减，至多为 $q^{(p-1)/(2p)}$ 量级。正则项至多为 $T^{1/2-1/p}$。加上球冠的 Lipschitz 误差得
$$
\max f\lesssim_p L\rho+
 \varepsilon\rho^{-2/p}\bigl[q^{(p-1)/(2p)}+\theta^{-1+2/p}\bigr].
$$
取 $\rho=a$ 并满足两项半径条件时，交换项吸收正则项，所得量级为 $La$。宽度为 $a$ 的小固定倍数的单周期脉冲，其两项偏差至多为 $C_p L\theta^{1-1/p}a^{(p+5)/(2p)}$ 乘相应的小常数因子。宽度位于 $\theta^2$ 和 $\theta/8$ 之间，故下界匹配。

### 细误差预算

对 $1<p\le2$，令 $a_f=\operatorname{osc}(f)/L$。除以 $L$ 后，有效 $L^2$ 预算至多为 $\lambda^{p/2}a_f^{1-p/2}$。记 $\alpha=1-p/2$、$a_*=\lambda^{p/(p+2)}$。若 $a_f=x a_*$ 且 $x\ge1$，有效预算为 $a_*^2x^\alpha$。当 $a_*\le\theta^3$ 时，显式 $L^2$ 尺度在该预算下均至多为 $C a_*x^{4\alpha/5}(1+\log x)^{1/4}$。幂次项直接由指数得出，对数项使用 $a_*\le\theta^3$。因 $4\alpha/5<1$，所得关于 $x$ 的不等式给出固定上界。

对 $2<p<3$，用此前三阶字将正则起点的返回界细化为 $\min((n+1)^{-1},(1+\rho/\theta^3)(n+1)^{-3/2})$。保持同一两段归纳与球冠平均论证，幂次预算时得到
$$
\max f\lesssim_p L\rho+\varepsilon\rho^{-2/p}
\left[(1+\rho/\theta^2)^{(p-1)/(2p)}
 +(1+\min(\theta^{-1},\rho/\theta^3))^{1-2/p}\right].
$$
括号内的第二项来自围绕 $T$ 与 $(1+\rho/\theta^3)^2$ 中较小者的求和。在细误差范围选 $\rho=\lambda^{p/(p+2)}\lesssim\theta^3$，则 $q$ 和 $1+\rho/\theta^3$ 有界。两个返回概率项都比 $(n+1)^{-p/2}$ 衰减更快，二进和一致有界。高于已有的自适应细尺度阈值时，末次字网估计的对数因子至多为 $\log(2+\log(1/\theta))$ 的固定幂。末次项按 $\theta$ 的正幂衰减，可吸收该因子。低于阈值时直接用自适应估计。由于 $\lambda\rho^{-2/p}=\rho$，两者均给出 $L\rho$ 的上界。对每个 $1<p<3$，单个弦距峰形函数给出匹配下界。上述估计通过固定的密度比较转移到以 RH 为输入的保留零点制备。

### 每个有限 $p$ 的多项式细误差阈值

对固定 $2\le p<\infty$，取正整数 $r$ 使 $r+2>p$，令 $k=2r+1$。在全部 $0<\lambda\le c_p\theta^{k(p+2)/p}$ 上有细尺度界 $D_p\asymp_p L\lambda^{p/(p+2)}$，常数可依赖 $r$。取 $r=\lfloor p\rfloor-1$ 即可。对 $p<2$，前面与 $L^2$ 的比较已给出相应多项式阈值。

在正则点，用两段分别保留原始 $u,v$ 符号。在退化平面附近，保留 $v$ 符号，在第二段取互不相交的两步组。若一组恰由两个正步 $U=R_u(\theta)$ 与 $V=R_v(\theta)$ 组成，则该组有效。给定无序步对，顺序为公平比特，替换差为 $UV-VU=\theta^2 A_{u\times v}+O(\theta^3)$。两种正步顺序原概率均为 $8^{-2}$。这两个区域中的切向行列式沿用前面的统一下界。

在两个区域另取 $r$ 段，分别选取固定奇数阶 $j=3,5,\ldots,k$ 的字。记 $W_1=V$、$W_{j+1}=[U,W_j]$。其脱离 $I$ 的首项为 $\theta^j\operatorname{ad}_{A_u}^{j-1}A_v$，在奇数 $j$ 时即 $\pm\theta^j A_v$。若一个块取到 $W_j$ 或其书写的逆字，则有效。两列表同长、概率相同，给定有效数据后为公平比特。选顺序使每项正替换为 $2\theta^j A_v+O_j(\theta^{j+1})$。由于组数和字长固定，$r+2$ 组的计数期望均与 $n$ 同阶，并有二项下尾界。

把各细尺度链切成至多含 $\lceil\sqrt{n+1}\rceil$ 个顶点的段，链数至多增大常数倍。按精确乘积拼接比较两良好字。沿 $v\times x$ 的变化中，首个变化阶压过所有更细阶的绝对值之和，因为相邻阶相差至少二且 $n\le c_0\theta^{-2}$。所以有符号系数控制该方向各项尺度之和。对另一方向使用切向行列式界。取小的前缀容差和 $\theta$，即可吸收拼接和展开误差。链乘积内不同字的末态至少相距 $c\theta^k$。若 $\rho\le b_p\theta^k$ 且 $b_p$ 小，每个链乘积至多有一个良好字进入球冠。故概率至多为 $C_p(n+1)^{-(r+2)/2}$。同一两段归纳中，将不良前半段的概率取小于 $2^{-(r+2)/2}$ 的一半。取足够小的 $c_0$ 即可，得到相同的无条件返回界。

取 $\rho=\lambda^{p/(p+2)}$，该球冠满足半径范围。由于 $r+2>p$，$\sqrt n F(n)^{1/p}$ 的二进和有界。在自适应细尺度阈值以上，末次因子按 $\theta$ 的正幂衰减，吸收字网对数。低于此阈值直接应用自适应界。于是 $\max f\lesssim_p L\rho+\varepsilon\rho^{-2/p}$，单球冠达到同阶下界。

### 相邻字尺度之间的上界

对 $r\ge2$、$k=2r+1$ 与 $\rho\le b_r\theta^{k-2}$，同一计数给出
$$
F(n)\lesssim_r (n+1)^{-(r+1)/2}
 \min\{1,(1+\rho/\theta^k)(n+1)^{-1/2}\},
\qquad n\le c_r\theta^{-2}.
$$
在一个链乘积中，只要指数至多为 $k-2$ 的某个位置发生变化，两个末态就相距超过 $2\rho$。固定这些位置后，末态距离至少为 $c_r\theta^k$ 乘末链的秩差，故最后一链至多有 $C_r(1+\rho/\theta^k)$ 个成功位置。省去末组则得到最小值中的第一项。两个良好字界都通过同一两段归纳。

记 $Z=\min(\theta^{-1},1+\rho/\theta^k)$。在多项式预算下，球冠平均误差除了 $L\rho$，至多为 $C_{p,r}\varepsilon\rho^{-2/p}$ 乘以下因子。当 $p<r+1$ 时为 $1$，当 $p=r+1$ 时为 $1+\log Z$，当 $r+1<p<r+2$ 时为 $Z^{1-(r+1)/p}$。在 $T$ 与 $(1+\rho/\theta^k)^2$ 中较小的时刻切分二进求和即可得到这些因子。

### 保留零点制备的定量比较

若制备相对球面面积的密度位于 $[1-d,1+d]$，其中 $0\le d<1$，则在同一偏差和 Lipschitz 预算下，
$$
(1+d)^{-1/p}D_p^{\rm area}\ \le\ D_p^{\rm prepared}
 \ \le\ (1-d)^{-1/p}D_p^{\rm area}.
$$
将面积下的可行观察乘以 $(1+d)^{-1/p}$，将制备下的可行观察乘以 $(1-d)^{1/p}$，分别得到两侧不等式。按下文对跖制备的记号，保留零点的首谐波密度给出 $d=O(a_T+e_T)$。若两侧均限制在对跖偶观察，同一比较可取 $d=O(e_T)$。由于旋转与对跖映射交换，每个配对幂分数均为偶函数，积分只使用对跖平均后的密度。其中首阶素数项相消。

## 在同一组时钟内合成更小的控制

原始两个控制还可通过字的乘积约束观察。对每个固定奇数 $k\ge3$，定义 $U_1(A,B)=B$ 和 $U_{j+1}(A,B)=[A,U_j(A,B)]$，其中 $[g,h]=ghg^{-1}h^{-1}$。取 $A=s_1^m$、$B=s_2^m$，$m\ge1$ 为整数，且 $a=m\theta$ 充分小。记 $X,Y$ 为原始两根垂直轴的无穷小旋转，则
$$
\log U_k(A,B)=a^k\operatorname{ad}_X^{\,k-1}Y+O_k(a^{k+1}).
$$
归纳时若 $\log U_j=a^jZ+O(a^{j+1})$，由 $\exp(aX)$ 共轭会使对数改变 $a^{j+1}[X,Z]+O(a^{j+2})$。随后的乘积对数中，两个首项相反，故第一个括号项至少为 $2j+1$ 阶。由 $2j+1\ge j+2$ 得到下一阶系数。奇数 $k$ 时该系数为 $(-1)^{(k-1)/2}Y$。交换两轴的字 $U_k(B,A)$ 具有对应的带符号 $X$ 系数。交换原始两轴的旋转将两字互相共轭，所以两字的旋转角严格相等，量级为 $a^k$，且两根轴趋于垂直。

以 $A,B$ 及其逆为字母，每个返回的字长至多为 $\ell_k=3\cdot2^{k-1}-2$。沿保持面积的字作用逐项相消，得到 $L^p$ 偏差至多为 $\ell_km\varepsilon$。这两个字与中性设置也可共用一个固定的物理时钟排布。依次放置两段字，每个字母用对应原始镜像三角形的 $2m$ 次遍历表示。激活段内，每个字母的所有遍历采用该字母的符号。非激活段内，每个字母以正反相间的方式遍历，在每组末端回到单位元。单独激活任一段或两段均不激活时，四个逐点时钟历程一致。总槽数至多为 $4m\ell_k$。有理回放核验了三阶、五阶、七阶两个带符号首项，以及三阶、五阶的代表性共同排布。

若两轴夹角的正弦有一致正下界，则上一节的平均幂次界仍成立。旋转坐标后，轴平面内的两个正交无穷小旋转可表示为这两个场的有界线性组合。中心核和轨道次数界对任意轴均适用，故有限步证明只需作同一换基。记 $\eta=\varepsilon/(L\theta)$。当 $\eta/a^{k-1}$ 为充分小的正数时，新控制对给出
$$
D_p(\theta,\varepsilon,L)
\le C_{p,k}L\bigl[F_p(C_k\eta/a^{k-1})+a^k\bigr].
$$
当 $1\le p<3$ 时，令 $\nu=2p/(p+3)$、$\gamma_k=k\nu/[k+(k-1)\nu]$。若 $\eta\ge\theta^{k/\gamma_k}$，将 $\eta^{\gamma_k/k}/\theta$ 向上取整为 $m$，两项便均为 $\eta^{\gamma_k}$ 量级。其中 $\gamma_3=6p/(7p+9)$ 在整个次临界范围内大于 $p/(p+2)$。当 $\eta^{\gamma_3}$ 同时小于 $\theta$ 时，得到更精细的上界。

当 $p=1$ 时，这给出了直接平滑范围之外的若干最优尺度。固定奇数 $k\ge3$，并令 $\varepsilon/L\asymp\theta^{3k}$。取 $m=1$，新控制角量级为 $\theta^k$，上界为 $O(L\theta^k)$。在半径 $r=c(\varepsilon/L)^{1/3}$ 的弦距球冠上取高度为 $Lr$ 的峰形函数。球冠面积为 $r^2/4$，每次旋转造成的偏差至多为函数质量的两倍。该函数达到 $L\theta^k$ 量级的振幅，给出匹配下界。取 $k=3$ 可得 $\varepsilon/L\asymp\theta^9$ 时 $D_1\asymp L\theta^3$。

最优 $L^1$ 阶也适用于下文六素数保留零点制备下的配对读数，并对充分大的 $T$ 一致。在黎曼猜想输入下，该制备密度有绝对常数的正下界和上界，故制备偏差与均匀球面偏差同阶。在对跖点复制峰形函数可使配对差的绝对值为偶函数，且保持原有质量量级，因此首阶的奇素数修正抵消。

### 阶数奇偶性及三阶排布的最小槽数

绕原始轴平面的法轴转半周，会把两个角度为 $\theta$ 的生成元共轭为对应的 $-\theta$ 生成元。因此任意固定字的局部对数中，偶数阶泰勒系数沿法轴，奇数阶系数在原始平面内。字长有界的两个同阶偶数阶返回因而无法形成一致横截的轴对。固定字长上限时只有有限多个字，所以允许字随 $\theta$ 改变也仍受该约束。

对两个三阶返回与中性设置，只用原始两类三角形的共同排布最少需要 $24m$ 槽。证明使用正有理形状参数下原始带符号提升的自由性。将原始旋子角的正切写成既约分数 $a_0/b_0$。垂直虚单位 $u,v$ 给出原始四元数因子 $b_0\pm a_0u,b_0\pm a_0v$，其范数平方均为 $d=a_0^2+b_0^2$。形状充分小时，$d>2$，且 $d$ 为奇数或二进赋值为一，故有奇素因子 $\mathfrak p$。模 $\mathfrak p$ 令 $h=b_0/a_0$，则 $h^2=-1$。将 $u$ 映射到 $\operatorname{diag}(h,-h)$，将 $v$ 映射到它与 $\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$ 的积。四个因子矩阵均为秩一，像为两条坐标轴和斜率 $\pm1$ 的直线。每个因子的核等于逆因子的像，故任一非空既约字的原始积模 $\mathfrak p$ 非零。若长度为 $n$ 的既约字给出单位端点，其原始积须为标量 $d^{n/2}$。奇数 $n$ 时，标量为整数要求 $d$ 为平方数。只要该标量为整数，就被 $\mathfrak p$ 整除，因此既约字不可能给出单位端点。

将两个原始类型映射到 $C_2*C_2$ 的两个对合，其 Cayley 图是一条直线。原点处两个相同类型组成一对，先向外一步再返回。取代数乘积顺序，$m=1$ 时两个三阶既约字的类型对列表为 $A(AB)^4 A$ 和 $B(BA)^4B$。一般 $m$ 时每对重复 $m$ 次。由自由性，任一实现排布中保留下来的字母必须依序通过对应的边，两个保留字母间被消去的段投影为闭游走。因此第一个端点要求从原点沿 $A$ 边至少向外通过 $6m$ 次，第二个端点要求沿 $B$ 边至少向外通过 $6m$ 次。中性设置要求两侧分别返回相同次数，故至少需要 $24m$ 槽。取类型对列表 $B,B,A,(AB)^4,A$，每对连续重复 $m$ 次。第一个目标跳过最前两组，第二个目标使用最前两组及中间八个 $AB$ 类型组。选中的对按目标符号同向遍历两次，跳过的对和平凡设置中的对均一正一反。精确回放核验了 $m=1,2$ 的乘积与共同类型序列。

对每个 $k\ge3$，同一论证给出两个交换轴的 $k$ 阶返回与中性设置的精确最小槽数 $4m(2^{k-1}+2k-4)$。在自由群中写 $U_k=A^{k-1}V_kA^{-(k-2)}$，其中 $V_2=BA^{-1}B^{-1}$，$V_{k+1}=V_kA^{-1}V_k^{-1}$。$V_k$ 的类型在 $B$ 与 $A$ 间交替，首尾均为 $B$，故 $B$ 字母数为 $b_k=2^{k-1}$。完整既约字有 $b_k+2k-4$ 个 $A$ 字母。两个目标迫使排布从原点向每侧各有 $m(b_k+2k-4)$ 次向外通过，中性设置又要求等数的返回。为达到下界，$m=1$ 时两目标的类型对列表分别写成 $A^{k-2}(AB)^{b_k}A^{k-2}$ 和 $B^{k-1}(AB)^{b_k}B^{k-3}$。共用中段，并分别串接两段前缀及两段后缀。每对连续重复 $m$ 次，即得所需槽数。精确回放核验了三阶、四阶、五阶和七阶的带符号乘积。

## 保留零点制备与有限配对读数

将单位切向球按八个等高带和八个等方位扇区划分，每区归一化面积为 $1/64$。给区块编号，使地址取补对应对跖反射。用六素数保留零点律选区，并在选中区内独立均匀取方向。中性与主动设置共用同一初始方向进行配对读数。这项条件输入制备属于观察模型。[静态六素数地址律](appendix-g-finite-prime-readout-calibration.md#ou-static-detector-prime-transport)

记 $F(s)=\sum_j\sigma_j(s)\log p_j/\sqrt{p_j}$。以 RH 为输入的保留零点展开给出区块 $s$ 上的制备密度 $64P_T(s)=1-(2a_T/\pi)F(s)+O(e_T)$。若可积评分 $h$ 的区块均值为 $h_s$，其制备期望与球面均值之差为 $-(2a_T/(64\pi))\sum_s F(s)h_s+O(e_T\|h\|_1)$。对跖偶评分的首项消失。奇评分的球面均值为零，与反射制备律作差时，其期望恰好加倍。制备律下的配对 $L^p$ 差分界，乘以 $(1-(2a_T/\pi)\|F\|_\infty-Ce_T)^{-1/p}$ 即给出球面面积律下的界。偶的幂次评分可将因子改进到 $(1-Ce_T)^{-1/p}$。用距各自子区不超过弦距离 $h$ 的有限代表点时，配对 $L^p$ 差分至多增加 $2Lh$。

在独立制备方向上取得精确配对读数时，区分“两条 $L^p$ 差分均至多 $\varepsilon$”与“至少一条达到 $2\varepsilon$”，在错误概率 $\delta<1/4$ 下恰需 $\Theta_p((L/\varepsilon)^{2p/(p+2)}\log(1/\delta))$ 个方向，对充分大的 $T$ 一致。上界将绝对差分截到 $M=C L^{2/(p+2)}\varepsilon^{p/(p+2)}$。差分的 $2L$-Lipschitz 性使超过 $M$ 的值在弦半径 $M/(4L)$ 的球冠内仍至少为 $M/2$。固定的大 $C$ 保证此时截断后的幂次均值仍至少为 $(2\varepsilon)^p$。没有截断时均值保持原值。以 $M^p$ 归一化再用有界变量 Chernoff 界，即得所需样本数。下界比较零函数与一个避开固定轴、半径正比于 $(\varepsilon/L)^{p/(p+2)}$ 的 Lipschitz 球冠函数。后者满足大差分条件。若所有制备方向都避开该球冠及其两个旋转逆像，则两种读数记录完全相同。该并集质量至多为半径平方阶，由此得到匹配的样本下界和对数置信因子。

### 固定法向投影的尖锐误差与单元格三阶障碍 {#ou-native-tangent-cubic}

固定单位法向 $n$。设 $x(0)=n$、$x'=\omega e\times x$，其中 $e$ 是垂直于 $n$ 的可测单位水平轴，$\omega$ 可积。令 $P=I-nn^{\mathsf T}$、$y=\int\omega e\times n$。若累计绝对物理 $SO(3)$ 角 $T=\int|\omega|\le\pi$，则
$$
\|Px(T)-y(T)\|\le T-\sin T\le T^3/6.
$$
此处以累计绝对角 $T$ 表示终点。对每个 $T$，第一个界都可达到。对 $N$ 步绝对物理角均为 $\theta$ 的路径，$N\theta\to0$ 时的尖锐上界首项为 $N^3\theta^3/6$。

旋转保持 $x$ 的模长。以绝对弧角 $s$ 为参数，记 $z=x\cdot n$，令 $w$ 是 $\omega e\times n$ 的单位水平方向。则 $(Px)'=zw$、$y'=w$。由自 $n$ 走过的球面距离至多为 $s$，有 $z\ge\cos s$。积分 $y'-(Px)'$ 即得上界。当 $w=a$ 恒定时，精确路径为 $x(s)=\cos s\,n+\sin s\,a$，达到等号。对应的带符号单位四元数提升逐步保持平方模，固定法向的加法向量 $n+y$ 的平方模则为 $1+\|y\|^2$。

等号条件可定量化。对 $0<T\le\pi$，令 $\epsilon=T-\sin T-\|y(T)-Px(T)\|$。当 $y(T)-Px(T)$ 非零时取其单位方向 $a$，否则任取单位水平方向 $a$。有
$$
\begin{aligned}
\epsilon&=\int_0^T(z-\cos s)\,ds+\int_0^T(1-z)(1-a\cdot w)\,ds,\\
\int_0^T(1-\cos s)\|w-a\|^2\,ds&\le4\epsilon.
\end{aligned}
$$
首式的两项均非负。由 $1-\cos s=(1-z)+(z-\cos s)$ 和 $0\le1-a\cdot w\le2$ 得第二式。故达到等号时 $w$ 几乎处处等于 $a$。当 $\epsilon>0$，在 $s_0=\epsilon^{1/3}\le T$ 处分段，用 $1-\cos s\ge2s^2/\pi^2$ 在后段施加 Cauchy–Schwarz，得到
$$
\int_0^T\|w-a\|\,ds\le (2+\sqrt2\pi)\epsilon^{1/3}.
$$
同一界控制 $x(s)$ 到 $\cos s\,n+\sin s\,a$ 的最大弦距。由 $x'=(n\times w)\times x$，对两个旋转方程之差用常数变易公式，弦距由两轴之差的积分控制。

在 $n=(0,0,1)$ 取相同物理角的两旋转 $A=R_y(\theta)$、$B=R_x(\theta)$，则
$$
\|ABn-BAn\|=\sqrt2\sin\theta(1-\cos\theta).
$$
对满足 $\|F(u)-F(v)\|\ge m\|u-v\|$ 的坐标图 $F$ 与固定平移向量 $a_0,b_0$，记 $d_A(x)=F(Ax)-F(x)-a_0$ 和 $d_B(x)=F(Bx)-F(x)-b_0$。有四项恒等式
$$
F(ABx)-F(BAx)=d_A(Bx)+d_B(x)-d_B(Ax)-d_A(x).
$$
因此以 $n$ 为基点的单元格上，四个缺陷的最大值至少为 $m\sqrt2\sin\theta(1-\cos\theta)/4$。正交投影坐标达到三阶。在与 $n$ 的弦距至多 $2\theta$ 的输入上，减去平移 $(\sin\theta,0)$ 和 $(0,-\sin\theta)$。由 $1-z=\|x-n\|^2/2$ 和 $1-\cos\theta\le\theta^2/2$，各坐标缺陷绝对值至多为 $3\theta^3$。

取 $0<\theta\le1/4$，记 $C$ 为弦半径 $\theta/16$ 的球冠，令 $U=C\cup A(C)\cup B(C)$。用整体归一化球面面积 $\mu$，限制在 $U$ 上的 $L^p(U,\mu)$ 缺陷在 $1\le p\le\infty$ 的尖锐阶为 $\theta^{3+2/p}$。由 $\|AB-BA\|\le2\theta^2$ 和 $\|(AB-BA)n\|\ge\theta^3/2$，在 $C$ 上的弦距差至少为 $\theta^3/4$。对四项恒等式取 $L^p$ 范数，再用面积不变性，得到最大缺陷的下界 $m\theta^3\mu(C)^{1/p}/16$，其中 $\mu(C)=\theta^2/1024$。由于 $\mu(U)\le3\mu(C)$，在 $U$ 用正交投影图即达到同阶。在角半径 $3\theta$ 的较大球冠上，由球面图像公式，正交投影的距离下界常数至少为 $\cos(3/4)>1/2$。若用 $U$ 上条件归一化的面积，则各 $p$ 对应的阶均为 $\theta^3$。

### 收缩角度下的配对样本复杂度

设 $\lambda=\varepsilon/L$、$\eta=\lambda/\theta$。当 $1\le p<\infty$、正参数 $\eta,\theta$ 充分小且 $T$ 充分大时，同一配对检验在错误概率 $\delta<1/4$ 下所需的独立制备方向数，一致地满足最优阶
$$
\Theta_p\!\left(
\min\left\{\lambda^{-2p/(p+2)},\ \eta^{-p}\right\}
\log(1/\delta)\right).
$$
在保留零点的黎曼猜想输入下，制备密度有绝对常数的正下界和上界。结论同样适用于独立均匀方向。

单位方向在旋转下的弦距变化至多为 $\theta$，所以每个配对差至多为 $L\theta$。在上文的有界变量检验中，改用截断阈值 $M=\min\{C_p L\lambda^{p/(p+2)},L\theta\}$。若第二项较小，读数全部保留。若第一项较小，上文的球冠论证仍保证大偏差情形下截断幂均值至少为 $(2\varepsilon)^p$。样本数上界因此为 $O_p((M/\varepsilon)^p\log(1/\delta))$。

为证下界，在垂直于第一根旋转轴的方向上放一个高度为 $Lr$ 的弦距峰形函数。其配对差来自两个同形峰，峰心 $a,b$ 相距 $s=2\sin(\theta/2)$。在面积至少为 $c r^2$ 的集合上，差值至少为 $cL\min(r,\theta)$。若 $s\ge r/2$，在 $a$ 周围半径 $r/16$ 的球冠内用三角不等式。若 $s<r/2$，令 $a=(0,0,1)$、$b=(\sin\theta,0,\cos\theta)$，取图册内的矩形 $-r/2\le x_1\le-r/4$、$|x_2|\le r/8$、$x_3>0$。其面积量级为 $r^2$，且
$$
d(x,b)^2-d(x,a)^2
=2[-x_1\sin\theta+x_3(1-\cos\theta)]
\ge c r\theta.
$$
两距离均至多为 $r$ 量级，且 $d(x,a)\le 3r/4$。第二个峰值为正时，除以两距离之和即得至少为 $L\theta$ 量级的差值。第二个峰值为零时，第一个值至少为 $Lr/4$。

取 $r=C_p\max\{\lambda^{p/(p+2)},\eta^{p/2}\}$，即可令偏差至少为 $2\varepsilon$。在球冠与其两个旋转逆像外，配对记录与零观察的记录完全相同。该并集的制备概率为 $O(r^2)$。两个假设在避开该并集的事件上有相同的联合分布，因此 $N$ 个方向下两类错误概率之和至少为 $(1-Cr^2)^N$，得到匹配的样本下界。对峰形函数及其对跖副本取最大值得到偶函数，且各量保持同阶。绝对配对幂分数因而抵消首阶的奇素数项。

#### 固定分箱的标量量化

设三个读数均用宽度为 $h$ 的 $Q_h(v)=h\lfloor v/h\rfloor$ 量化。若 $h\le\varepsilon/8$，最优样本阶仍然成立。每个取整误差落在 $[0,h)$，故绝对配对差至多改变 $h$。对精确差和量化差使用同一截断阈值 $M$，仍保留该扰动界。小偏差时，量化后的截断 $L^p$ 范数至多为 $\varepsilon+h$。大偏差时，至少一根轴的范数达到 $2\varepsilon-h$。两者仍有固定倍数间隔，故 Chernoff 上界保持同阶。精确读数一致的记录在量化后仍一致，所以下界也成立。

当 $h\ge C_p\varepsilon$ 时，可构造在任意样本数下都不可区分的大小偏差情形。令 $f_0=h/2$。在第一根轴的高度和经度坐标 $(z,\phi)$ 下，取平滑截断 $\chi$，满足 $|z|\le1/4$ 时为一，$|z|\ge1/2$ 时为零，且 $0\le\chi\le1$。取最接近 $\pi/\theta$ 的整数 $n$，令 $f_1=h/2+a\chi(z)\cos(n\phi)$，其中 $a=C'_p\varepsilon$。若 $h\ge4a$，任意方向的三个量化读数在 $f_0$ 和 $f_1$ 下均落入同一分箱。但在中央条带上，$f_1$ 的第一配对差绝对值为 $2a|\sin(n\theta/2)\sin(n\phi+n\theta/2)|$。制备密度有正下界，条带面积固定，且 $|\sin(n\theta/2)|$ 远离零，所以制备 $L^p$ 范数至少为 $c_pa$。截断使 Lipschitz 常数量级至多为 $O(an)=O(a/\theta)$，当 $\eta$ 足够小时至多为 $L$。取足够大的 $C'_p$ 即得到大偏差情形。因此在该配对模型中，分箱宽度的阈值量级为 $\varepsilon$。

## 从未配对的素数制备方向识别回返

在同一已标定的切向标架中，用前述 64 区保留零点制备独立取样，每次只观测回返后的单位方向。按选中区块内条件均匀的取样假设，以 RH 为输入可得相对于归一化球面面积 $\mu$ 的制备密度 $p_T=1-(2a_T/\pi)F+r_T$。余项 $r_T$ 在每个区块内为常数，且 $\|r_T\|_\infty=O(e_T)=o(a_T)$。记 $p_{T,R}=p_T\circ R^{-1}$，以 $S^{-1}R$ 的主旋转角为 $d=d(R,S)$。对充分大的 $T$，以下比较对所有 $R,S\in\mathrm{SO}(3)$ 一致成立。
$$
\operatorname{TV}(p_{T,R},p_{T,S})\asymp a_T d,\qquad
H^2(p_{T,R},p_{T,S})\asymp a_T^2 d,\qquad
W_1(p_{T,R},p_{T,S})\asymp a_T d.
$$
其中 $H^2(p,q)=1-\int\sqrt{pq}\,d\mu$，$W_1$ 采用弦距。两次回返使用同一制备律。

区块与其旋转像的对称差位于分段圆弧边界的 $d$ 邻域中，面积为 $O(d)$。六个符号全为正的区块 $C_*$ 唯一最大化 $F$，与其余区块相差一个固定的正间隔。$C_*$ 的旋转稳定子平凡。任取一段非零高度的纬线边界，其平面到原点的距离与该区其余边界圆的平面距离不同。保持区块的旋转必须固定这个平面，从而固定有向竖轴。它还必须保持长度为 $\pi/4$ 的方位角区间，因此只能是恒等。另有 $\mu(C_*\triangle QC_*)\gtrsim d(I,Q)$。沿单位轴 $v$ 作小角旋转，边界的法速度为 $v\times x$ 的球面余法向分量。若此分量在一段纬线上为零，则 $v$ 必须竖直，此时一段经线上的法速度非零。对每个轴可选一段避开角点且法速度有正下界的短弧，在邻近轴上仍成立。取轴球面的有限覆盖可使常数一致。旋转后边界在短弧附近可写成法向图，位移等于角度乘以法速度，加上一致的二阶余项。两图之间的条带落在对称差中。对远离零的角度，利用紧性和平凡稳定子得到面积下界。

由旋转不变性可取 $S=I$ 和 $R=Q$。密度之差支撑在各区块对称差的并集上，其面积为 $O(d)$。差的绝对值至多为 $O(a_T)$，并在 $C_*\triangle QC_*$ 上至少为 $c a_T$，由此得到总变差及平方 $L^2$ 距离的估计。密度一致有正下界和上界，故平方 Hellinger 距离具有同阶估计。

在对偶 Lipschitz 范数下，有符号测度 $Q_\#(F\mu)-F\mu$ 的大小与 $d$ 同阶。将 $x$ 与 $Qx$ 配对得上界。沿轴 $v$ 对光滑探针 $\phi$ 的积分求导，得到 $\int F(x)D\phi(x)[v\times x]\,d\mu(x)$。若对所有探针均为零，把等式用于与旋转流复合的探针，便得到 $F\mu$ 在该流下不变，与 $C_*$ 的平凡稳定子矛盾。可取三个对轴的导数张成对偶空间的探针，并缩放使其弦距 Lipschitz 常数至多为一。线性项给出与 $d$ 成比例的一致下界，二阶余项也是一致的。远离恒等旋转时，Lipschitz 探针能区分不同测度，紧性给出下界。旋转前后的面积项抵消。同一位移估计使制备余项的对偶范数至多为 $\|r_T\|_\infty d$，故结论在任意小的正角度下仍一致成立。

### 检验与估计

给定角距为 $d>0$ 的两个候选回返，两类错误率均至多为 $\delta<1/4$ 所需样本量为 $\Theta(\log(1/\delta)/(a_T^2d))$。下界取一种固定的允许制备，记其亲和度为 $A=1-H^2$。由 Cauchy–Schwarz 不等式，乘积律的总变差至多为 $\sqrt{1-A^{2N}}$，故错误率界要求 $A^{2N}\le4\delta(1-\delta)$，且 $-\log A\asymp a_T^2d$。

为得上界，设角距为 $d_{ij}$ 的候选 $i,j$ 的首阶密度为 $b_i,b_j$。以 $\operatorname{sgn}(b_i-b_j)$ 为评分，将其样本均值与两个首阶期望的中点比较。两期望相差 $\|b_i-b_j\|_1\gtrsim a_Td_{ij}$。评分仅支撑在两个首阶密度不同的集合上，面积为 $O(d_{ij})$，故方差为 $O(d_{ij})$，制备余项造成的期望偏移为 $O(e_Td_{ij})$。若实际旋转与其中一个候选相距至多 $c_*d_{ij}$，首阶总变差上界使其首阶期望的偏移至多为 $C a_T c_*d_{ij}$。取足够小的 $c_*$ 和充分大的 $T$，Bernstein 不等式在候选的两个邻域内给出 $2\exp(-cNa_T^2d_{ij})$ 的错误率上界。只需标定区块标签和首阶系数，允许余项未知。

对未知旋转，最坏情形的最优平均角误差为 $\Theta(\min\{1,(Na_T^2)^{-1}\})$。若 $Na_T^2$ 足够大，取 $\eta=(Na_T^2)^{-1}$ 及极大 $\eta$ 分离网。最近候选 $i_0$ 离真值至多 $\eta$。用半径 $\eta/2$ 的不交球计数，旋转群小球的 Haar 体积与半径的三次方同阶，所以距 $i_0$ 至多 $j\eta$ 的候选数至多为 $C(j+1)^3$。对每个候选，记录两两检验中击败它的候选的最大距离，无败时取零，选取使该值最小的候选。对 $j\ge1/c_*$，按距离分层求和，距 $i_0$ 超过 $j\eta$ 的候选中有任何一个击败它的概率为 $O(\exp(-c'j))$。在其余情形，$i_0$ 的最大落败距离至多为 $j\eta$，更远的候选都输给 $i_0$，故估计距真值至多 $(j+1)\eta$。积分此尾界得到平均误差上界。$Na_T^2$ 小时用群的有界直径。相距 $\min\{1,(Na_T^2)^{-1}\}$ 的一个小固定倍数的两个旋转具有一致为正的乘积亲和度，由两点检验得匹配下界。尾界还给出角误差至多 $0<e\le\pi/4$ 且失败概率至多 $\delta$ 的一致样本上界，阶为 $\log(1/\delta)/(a_T^2e)$。下界取相距 $3e$ 的两个旋转，其半径为 $e$ 的误差球互不相交。

### 标量时钟历程相同的两种比较

在四槽时序中，比较仅第一对主动与两对均主动的回返。每对主动回返的角度为 $\theta$ 时，两设置的相对角为 $\theta$。比较相反顺序时，取类型依次为 $1,2,1,2$ 的四对环路。一路激活第 $1,2$ 对，另一路激活第 $2,3$ 对。非主动对的第二次行进采用反射遍历，输运为恒等。每一槽均沿用同一反射论证，复位时钟也纳入此前各边累积的贡献。按时序左作用，共用标架中的输运分别为 $R_2R_1$ 与 $R_1R_2$。两个 Spin 提升的单位四元数乘积相差纯虚向量 $2\sin^2(\theta/2)(u_1\times u_2)$，内积为 $1-2\sin^4(\theta/2)$。小角分支的相对角为 $4\arcsin(\sin^2(\theta/2))\asymp\theta^2$。对有理三角形，可沿用同一法向圆弧编译器，按完整时序编号守卫并取全程除数的乘积缩放初值。因此，即使四条标量时钟历程逐点相同，两种比较的最优样本量仍分别为 $a_T^{-2}\theta^{-1}\log(1/\delta)$ 与 $a_T^{-2}\theta^{-2}\log(1/\delta)$ 阶。

## 球面热扩散下的角分辨率

设回返方向在时间 $h^2$ 的已知球面热扩散后读出，其中 $0<h\le h_0$，且 $h_0$ 为足够小的固定常数。记热算子为 $P$，两回返的主旋转角距为 $d$。沿用前述以 RH 为输入的制备，两次回返采用同一制备律时，有
$$
\operatorname{TV}(Pp_{T,R},Pp_{T,S})\asymp a_Td,\qquad
H^2(Pp_{T,R},Pp_{T,S})\asymp a_T^2\min(d,d^2/h),\qquad
W_1(Pp_{T,R},Pp_{T,S})\asymp a_Td.
$$
常数对充分大的 $T$ 和上述范围内的 $h,d$ 一致。

由旋转不变性取相对旋转 $Q$ 和恒等，令 $f=(p_T-1)/a_T$。有界阶梯函数 $f$ 在全正标记区块每条边上的跃差幅值一致有正下界。圆球的高斯热核上界给出 $\|Pf-f\|_1\le Ch$。距边界并集为 $s$ 的点以至多 $C\exp(-cs^2/h^2)$ 的概率离开原区块，而边界 $s$ 邻域的面积为 $O(s)$。积分即得估计，再用一致有界性得 $\|Pf-f\|_2\le C\sqrt h$。结合无扩散的位移下界，对固定充分大的 $K$，这些估计给出 $d\ge Kh$ 时的两个下界。热算子的收缩性使无扩散的上界在所有角度上成立。[热核估计](https://doi.org/10.1090/amsip/047)

当 $d\le Kh$ 时，将扩散后的密度差写为 $\int_0^d P(Q_t)_\#J_v f\,dt$，其中 $Q_t$ 绕单位轴 $v$ 旋转，$J_v$ 为其推前生成元。逐区积分表明，分布 $J_v f$ 为边界弧上的测度，密度等于有向跃差乘以余法向速度，总变差有界。半径 $s$ 的球中边界弧长为 $O(s)$，沿弧积分高斯热核上界可得 $\|P(Q_t)_\#J_v f\|_\infty\le C/h$，其 $L^1$ 范数仍有界。对 $t$ 积分得到 $L^1$ 上界 $Cd$ 和平方 $L^2$ 上界 $Cd^2/h$。

为得下界，沿用由标记区块横截短弧得到的轴邻域有限覆盖。所选短弧上的边界测度密度符号固定，幅值有一致正下界。取严格位于该弧内部的一段更短弧及其宽 $h$ 的邻域。在此邻域任一点，对 $0\le t\le d$，旋转后长弧上都有一段长 $h$ 的区间距它至多为 $C_Kh$。该区间上的热核至少为 $c_Kh^{-2}$。可能产生异号贡献的边界部分与较短弧相隔固定正距离，其贡献随 $h^{-2}$ 指数衰减。故导数在邻域内保持同一符号，幅值至少为 $c_K/h$。该邻域面积与 $h$ 同阶，积分得 $L^1$ 下界与 $d$ 同阶、平方 $L^2$ 下界与 $d^2/h$ 同阶。一致正的密度上下界将两者转为总变差和平方 Hellinger 距离。对 $W_1$，在第一个候选的标架中应用前述光滑探针。由 $C^1$ 收敛和位移界，将 $\phi$ 替换为 $P\phi$ 使探针差改变至多 $o_h(1)a_Td$。求上界时消去旋转下不变的均匀项，再对扩散后的有符号密度 $a_TPf$ 应用位移界，其 $L^1$ 范数为 $O(a_T)$。

### 区块余项未知时的最优检验

记 $\psi(d)=\min(d,d^2/h)$，令 $b_i,b_j$ 为角距 $d$ 的两个候选扩散后的首阶密度。对 $d\le d_0$，其中 $d_0$ 为足够小的固定常数，令 $\Pi_i$ 为到候选 $i$ 标架下 64 个扩散区块示性函数所张成空间的 $L^2(\mu)$ 正交投影。该空间已知。由旋转不变性，其 Gram 矩阵与 $i$ 无关，并在 $h\to0$ 时趋于 $I/64$。基函数均至多为一，故 Gram 投影公式给出 $\|\Pi_i f\|_2+\|\Pi_i f\|_\infty\le C\|f\|_1$。取 $g=(I-\Pi_i)(b_i-b_j)$。投影移去的 $L^2$ 范数至多为 $Ca_Td$，投影前的范数至少为 $ca_T\sqrt{\psi(d)}$，两者之比至多为 $\sqrt{\max(d,h)}$ 的常数倍。取充分小的 $d_0,h_0$ 后，有 $\|g\|_2\asymp a_T\sqrt{\psi(d)}$ 且 $\|g\|_\infty\le Ca_T$。两个首阶期望的间距为 $\|g\|_2^2$。

置于候选 $i$ 标架中的余项与 $g$ 正交。若实际旋转与任一候选的距离至多为 $c_*d$，从实际的扩散余项减去置于 $i$ 标架下的同区块值。对有界阶梯函数的上界表明，该差的 $L^2$ 范数至多为 $Ce_T\sqrt{\psi((1+c_*)d)}$。由 Cauchy–Schwarz 不等式，余项造成的评分偏移至多为 $O(e_T/a_T)\|g\|_2^2$。对 $d\ge d_0$ 直接用 $g=b_i-b_j$，因为此时 $\|g\|_2\ge ca_T$ 且余项的 $L^2$ 范数为 $O(e_T)$。两种情形下，偏离较近候选导致的首阶期望位移至多为 $Ca_T\|g\|_2\sqrt{\psi(c_*d)}$。由 $\psi(c_*d)\le c_*\psi(d)$，取小的 $c_*$ 和充分大的 $T$ 后，总偏移小于期望间隔的一个固定比例。用方差上界 $C\|g\|_2^2$ 和 Bernstein 不等式得到两两检验的错误率上界 $2\exp(-cNa_T^2\psi(d))$。

取固定制备律的亲和度下界，与检验上界匹配，得到样本量 $\Theta(\log(1/\delta)/(a_T^2\psi(d)))$。对未知旋转，沿用前述网格估计器，在网格足够细时取 $\eta=\max\{(Na_T^2)^{-1},\sqrt{h/(Na_T^2)}\}$。此时 $Na_T^2\psi(\eta)=1$，且对 $j\ge1$ 有 $\psi(j\eta)\ge j\psi(\eta)$。按旋转小球体积作同样的分层计数，得到关于 $j$ 的指数尾界。积分并结合两点下界得最优平均误差 $\Theta(\min\{1,\eta\})$。角误差半径 $0<e\le\pi/4$ 下的最优置信样本量为 $\Theta(\log(1/\delta)/(a_T^2\psi(e)))$，下界使用相距 $3e$ 的两点和 $\psi(3e)\le9\psi(e)$。因此，两种同钟比较分别在扩散宽度达到 $\theta$ 和 $\theta^2$ 量级时进入由扩散主导的区域。

## 局部角度测量与无向轴读数

角分辨率结论也适用于已标定的像素读数以及没有旋转对称性的局部模糊。令 $\mu$ 为单位切向球的归一化面积。所有回返设置共用同一个已知的观测通道 $X\mapsto Y$，其中 $X$ 是回返方向。在参考输入 $X\sim\mu$ 下，记输出律为 $\nu$。对每个输出指定代表方向 $z(Y)$，它与 $X$ 的测地距离几乎处处至多为 $w$。设 $0<w\le w_0$，并设在参考律下给定 $Y=y$ 时，$X$ 相对于 $\mu$ 的条件密度至多为 $M/w^2$，其中 $M$ 固定。若每个像素的直径至多为 $w$、面积至少为 $w^2/M$，确定性的像素标签就满足这些条件。半径为 $w$ 的归一化球冠模糊也是一个实例。通道可在各区域偏向不同方向。

记 $Bf(y)=\mathbb E_\mu[f(X)\mid Y=y]$。输入密度 $p$ 给出的输出密度相对于 $\nu$ 为 $Bp$。采用同一以 RH 为输入的制备时，角距为 $d$ 的两个回返满足
$$
\operatorname{TV}(Bp_{T,R},Bp_{T,S})\asymp a_Td,\qquad
H^2(Bp_{T,R},Bp_{T,S})\asymp a_T^2\min(d,d^2/w).
$$
对充分大的 $T$ 和充分小的 $w_0$，常数一致。代表方向 $z(Y)$ 的两种律在弦距下的 Wasserstein 距离也是 $a_Td$ 阶。该比较与总变差下界仅用到局部位移条件。

令 $\Delta=p_{T,R}-p_{T,S}$。任取弦距 Lipschitz 常数至多为一的探针 $\phi$，位移条件给出
$$
\left|\int \phi(z(y)) B\Delta(y)\,d\nu(y)-\int\phi(x)\Delta(x)\,d\mu(x)\right|
\le w\|\Delta\|_1.
$$
前述无模糊估计给出 $\|\Delta\|_1\lesssim a_Td$，其 Wasserstein 距离与 $a_Td$ 同阶。比较对偶范数可得代表方向的 Wasserstein 界。球面弦距直径为二，故也有输出总变差下界。条件平均的 $L^1$ 收缩性给出上界。

令 $\Gamma$ 为经 $S$ 旋转的各区块的边界并集。除零测集外，$\Delta$ 仅支撑在 $\Gamma$ 的 $d$ 邻域内。因此只有当 $z(Y)$ 距 $\Gamma$ 至多为 $d+w$ 时，$B\Delta$ 才可能非零。在参考联合律下，此时 $X$ 距 $\Gamma$ 至多为 $d+2w$，故输出支撑的 $\nu$ 测度为 $O(d+w)$。由 Cauchy–Schwarz 不等式及总变差下界得 $\|B\Delta\|_2^2\gtrsim a_T^2d^2/(d+w)$。求上界时，若 $d\le w$，半径为 $w$ 的球内区块发生变化的面积为 $O(dw)$。这是因为同心半径 $2w$ 的球内每条圆弧的长度为 $O(w)$，可用 $O(1+w/d)$ 个半径为 $d$ 的球冠覆盖。参考条件密度上界于是给出 $\|B\Delta\|_\infty\lesssim a_Td/w$，再乘以 $L^1$ 上界。若 $d\ge w$，直接使用一致的输入界 $\|\Delta\|_\infty\lesssim a_T$。输出密度仍一致有正下界和上界，故平方 Hellinger 距离与平方 $L^2$ 距离同阶。对这些区块上任意有界阶梯函数的两次旋转，上界仍成立，把 $a_T$ 换成该函数的一致范数即可。

### 已标定局部通道的统计分辨率

记 $\psi_w(d)=\min(d,d^2/w)$。比较角距 $d>0$ 的两个回返，两类错误率均至多为 $\delta<1/4$ 时，最优样本量为 $\Theta(\log(1/\delta)/(a_T^2\psi_w(d)))$，允许区块余项未知。对候选 $i$，构造已知的输出首阶密度 $b_i$ 及其 64 个函数 $B1_{R_iC}$ 所张成的空间。其 Gram 矩阵逐项为 $I/64+O(w)$，对候选一致。在参考联合律下，当 $X$ 位于旋转区块边界的 $2w$ 邻域外，$B1_{R_iC}(Y)$ 等于 $1_{R_iC}(X)$。邻域内各因子在 $[0,1]$ 中，故各 Gram 项与相应输入项的差至多为邻域质量。Gram 逆矩阵和基函数都有界，正交投影 $\Pi_i$ 满足 $\|\Pi_i g\|_2+\|\Pi_i g\|_\infty\lesssim\|g\|_1$。

候选接近时用评分 $g=(I-\Pi_i)(b_i-b_j)$。投影移去的 $L^2$ 范数为 $O(a_Td)$，至多是首阶差范数的 $O(\sqrt{\max(d,w)})$ 倍。首阶的期望间隔为 $\|g\|_2^2\asymp a_T^2\psi_w(d)$。从实际余项减去把同样的区块值放在候选 $i$ 标架下所得的输出余项。后者与 $g$ 正交。若实际旋转与任一候选的距离至多为 $c_*d$，有界阶梯函数的上界把剩余差的 $L^2$ 范数控制在 $Ce_T\sqrt{\psi_w((1+c_*)d)}$，评分偏移至多为 $O(e_T/a_T)\|g\|_2^2$。偏离较近候选造成的首阶偏移至多为 $Ca_T\|g\|_2\sqrt{\psi_w(c_*d)}$。若两候选距离有固定的正下界，则直接用未投影的差，此时余项也只占间隔的一小部分。两种情形均有 $\|g\|_\infty\lesssim a_T$，方差为 $O(\|g\|_2^2)$。取小的 $c_*$ 和充分大的 $T$，Bernstein 不等式在两边的候选邻域内给出错误率 $O(\exp(-cNa_T^2\psi_w(d)))$。固定制备律可得亲和度下界。将新指数代入前述旋转网格估计，最优最坏平均角误差为 $\Theta(\min\{1,\max((Na_T^2)^{-1},\sqrt{w/(Na_T^2)})\})$。角误差半径 $0<e\le\pi/4$ 下的最优置信样本量为 $\Theta(\log(1/\delta)/(a_T^2\psi_w(e)))$。

通道未知时，共用同一标定这一条件有实质作用。比较恒等与角度至多为 $w/2$ 的旋转 $R$。首种设置直接用半径 $w/2$ 的球冠模糊，第二种先施加 $R^{-1}$ 再用同一模糊。对充分大的固定 $M$，两者都满足宽度 $w$ 的分辨率条件，并在相同制备下给出完全相同的输出律。

### 借助参考回返比较两条路径

设通道未知，但两个独立观测臂共用该通道。两臂使用同一制备律，实验者可在参考臂固定执行回返 $S$。第二臂只可能采用 $S$ 或 $R$。记 $d=d(R,S)>0$，则每臂的最优样本量仍为 $\Theta(\log(1/\delta)/(a_T^2\psi_w(d)))$。实验者只需知道代表方向及其位移界 $w$。检验只用通道的局部性。

小角度时沿用无模糊证明中标记区块的横截边界弧。在 $S$ 的标架取嵌套区域 $V\Subset U$，使输入密度差在 $U$ 内的非零部分具有同一已知符号。符号由首阶跃差及 $o(a_T)$ 余项确定，较短弧扫过的条带在 $V$ 中具有至少 $ca_Td$ 的差值质量。若代表方向与 $V$ 相距至多 $w$，且与旋转后的边界并集 $\Gamma$ 相距至多 $d+w$，评分取该符号，其余取零。对小 $w$，第一个条件保证贡献评分的输入均位于 $U$ 内。两个条件纳入了 $V$ 中条带的全部输出。因此两种回返的评分期望相差至少 $ca_Td$。由边界邻域估计，任一臂中评分非零的概率为 $O(d+w)$。角距远离零时，改用单位 Lipschitz 探针区分首阶输入律，期望间隔仍有同样的下界。通过未知通道后探针差的变化为 $O(a_Tdw)$，且评分方差有界。原假设下两臂的评分期望相等。以 $a_Td$ 的固定小倍数为阈值，对两臂样本均值之差用 Bernstein 不等式可得样本上界。求下界时固定一个半径为 $w$ 的球冠模糊和一种制备律。两个假设下参考臂的律相同，第二臂的亲和度界已给出同阶样本下界。

### 投影到无向轴

只记录过 $x$ 的直线会把 $x$ 与 $-x$ 等同。此时相对于均匀直线律的密度，由球面密度 $p_{T,R}$ 的偶部给出。$-x$ 的地址是 $x$ 的补地址，故 $F$ 为奇函数，整个首阶项在这个读数中消失。记 $r_T^{\rm even}(x)=(r_T(x)+r_T(-x))/2$，直线密度提升到球面后为 $1+r_T^{\rm even}\circ R^{-1}$。固定制备时，区块面积估计给出总变差上界 $Ce_Td$ 和平方 Hellinger 距离上界 $Ce_T^2d$。若余项偶部也为零，所有回返的直线律都严格均匀。先作与对跖变换可交换的模糊时，首阶项也会被直线读数精确消去。因此，对标量时钟完全相同的同一组物理回返，两种投影给出不同的可辨识性结论。

## 有限校准与旋转的精确歧义

取一个小的分辨率宽度 $w>0$ 和任意有限的已知旋转校准菜单 $S_1,\dots,S_m$。每项校准都提供同一制备经指定回返后的完整输出律。对充分大的 $T$，存在两个不同的回返，在两种允许的未知局部通道下给出完全相同的数据。每个假设内部的所有回返均共用同一通道。两种通道使用同一组有限代表方向，满足局部位移界和具有绝对常数 $M$ 的逆条件密度界。它们对每个校准回返和各自的未知回返都给出完全相同的输出律。两个未知旋转可以任意接近，并可由具有相同标量时钟历程的路径实现。

对六个素数 $(13,11,7,5,3,2)$，64 个首阶带符号和任意两者之差的绝对值均大于 $3/500$。用 $\log(p_j)/\sqrt{p_j}$ 的[有理区间界](appendix-g-finite-prime-readout-calibration.md#ou-static-detector-prime-transport)构造 64 个区间并排序。将每个后继区间的下端点减去前一区间的上端点，最小值为 $6460224599/10^{12}$。所以对充分大的 $T$，目标网格中任意相邻区块的制备密度均有非零跃差。

选目标旋转 $R$，使其网格边界所在圆与任意校准网格的边界圆均不重合。重合要求两圆所在平面相同，故有限个禁集都是内部为空的闭集。目标网格是经线和纬线弧组成的连通集，并且只在有限多个点与校准边界相交。取极大 $w/4$ 分离网 $z_i$，分别取半径在 $(w/3,w/2)$ 内且与 $z_i$ 到目标网格的距离不同的球冠。用连续径向权归一化为报告概率 $k_i(x)$。每个权在开球冠内为正、外部为零、处处至多为一，并在半径 $w/4$ 的内球冠有一致正下界。球冠覆盖球面，且由填充计数知重叠数有界。参考质量 $\nu_i=\int k_i\,d\mu\ge cw^2$。通道以概率 $k_i(x)$ 报告标签 $i$，其代表方向为 $z_i$，逆条件密度为 $k_i/\nu_i$。

对内部与目标网格相交的球冠，若两个开球冠在网格上重叠，就连接其标签。受限球冠是连通网格的开覆盖，故此图连通。对一棵生成树中的每条边，重叠区中都有一个远离全部校准边界的光滑目标边界点。在重叠区内取位于该目标边界两侧的两个小闭圆盘。对每个校准，两圆盘均位于同一个校准区块中。令 $\eta_e$ 为两个归一化示性函数的差除以它对目标密度的有符号矩。分母等于非零的目标区块跃差。于是 $\eta_e$ 的积分为零，对每个校准输入的矩为零，对目标密度的矩为一。两圆盘与目标网格有正距离，因此对充分接近的回返 $R'$，此矩仍为一。

对不同但接近的 $R'$，令 $m_i=\int k_i(p_{T,R'}-p_{T,R})\,d\mu$。各 $m_i$ 之和为零，均随角距缩小而趋于零。内部与网格不相交的球冠有正的间隔，其 $m_i$ 为零。在生成树上取顶点净流入为 $-m_i$ 的有符号流量 $c_e$。每条边的流量为删去该边后某一分支的净量带符号之和，故所有流量趋于零。对每条定向边，在其终点的报告概率加 $c_e\eta_e$，在起点减去同一函数。逐点概率之和仍为一。原概率在有限个扰动支撑上有正下界，故充分接近时新概率仍非负。它们保留原球冠支撑界和参考质量。新旧概率对每个校准输入的矩相同。在 $R'$ 处各标签概率恰改变 $-m_i$，所以输出律等于原通道在 $R$ 处的输出律。

两根同钟轴的生成元生成 $\mathrm{SO}(3)$ 的稠密子群。因此可用有限字满足开稠密的目标条件，并在同一子群选任意接近的 $R'$。以同一时序容纳两个字所需的各对环路，在各设置中只激活所需槽位，其余用反射回溯。逆字母由同一环路的两次反向遍历实现，其标量时钟与正向一致。因此该歧义可发生在实际的同钟载体上。对未知通道，固定有限校准菜单仍留下精确的旋转歧义。

### 有限菜单下的定量角间隔

对任意 $m$ 项校准，上述两个不可区分的旋转可取角距至少 $cw^2/(m+1)^2$。令 $\tau=bw/(m+1)$，其中 $b>0$ 是小的绝对常数。全部校准网格的 $2\tau$ 邻域面积为 $O(m\tau)$。在 Haar 随机旋转下，目标网格的每一点在球面上均匀分布，故目标网格落入该邻域的弧长期望为 $O(m\tau)$。选一个旋转，使这段弧长小于 $w$ 乘以充分小的固定常数。用角距至多 $\tau$ 的可实现字逼近后，目标网格在 $\tau$ 邻域中的弧长仍有此界。

各球冠半径与其代表点到目标网格的距离至少相差 $w/16$，以各开球冠示性函数归一化报告概率。由重叠数上界，开球冠内的原概率一致下界为正。以同心半径 $13w/48$ 的内球冠覆盖网格，当两个内球冠在网格上相交时连接其标签，所得图连通。其余与目标网格相交的标签，通过离其中心最近的网格点接到一个包含该点的内球冠。两种边都在对应完整球冠的交集中包含一个以网格点为中心、半径 $w/16$ 的球。由填充计数，图的度有界。在每个这样的球内，可取一段长至少 $c_1w$、离各顶点及其他边至少 $c_2w$ 的光滑目标弧。若球心接近顶点，沿入射弧走过 $w$ 的一个小固定倍数即可，因为纬线与经线以固定正角相交，极点处经线也有不同切向。校准网格 $\tau$ 邻域内的总目标弧长小于 $c_1w$，故每条所选弧上都有距校准网格大于 $\tau$ 的点。目标弧两侧因而可取半径及离目标边界间隔均为 $\tau$ 阶的圆盘。

由一致跃差下界，归一化生成树函数满足 $\|\eta_e\|_\infty\le C/(a_T\tau^2)$。输出概率差满足 $\sum_i|m_i|\le\|p_{T,R'}-p_{T,R}\|_1\le Ca_Td$，每条树边的流量都不超过此和。树的度有界，故每个报告概率的扰动为 $O(d/\tau^2)$。取充分小的绝对常数 $c_3>0$，选择角距在 $c_3\tau^2$ 至 $2c_3\tau^2$ 之间的可实现回返 $R'$。圆盘的间隔和概率的非负性均得以保持，同时得到所述角间隔。

若能获得完整校准律，$m\ge1$ 时，用 $m$ 个旋转构造网格可得 $m^{-1/3}$ 阶的一致误差上界。Haar 小球体积给出该网格尺度，再由稠密性可取可实现字。选与目标输出律总变差最小的校准律。共用局部通道时 $\operatorname{TV}\asymp a_Td$，故最近网格点给出所述误差界。菜单大小对最优精度的影响仍有上下界间隔。

### 从完整输出律自适应校准

若可在看到目标的完整输出律后选择校准回返，则可构造收缩迭代。设 $Q_R,Q_S$ 为未知回返 $R$ 与本次参考 $S$ 的代表方向律。记 $b_U$ 为 $U$ 处的首阶输入密度，用 $\|\cdot\|_{\rm KR}$ 表示单位弦距 Lipschitz 探针的对偶有符号范数。局部位移界及旋转余项界给出
$$
\|(Q_R-Q_S)-(b_R-b_S)\mu\|_{\rm KR}
 \le C(a_T w+e_T)d(R,S).
$$
第一项误差至多为 $w\|p_{T,R}-p_{T,S}\|_1$。两臂共用同一区块余项，故第二项至多为 $Ce_Td(R,S)$。

用候选首阶差 $(b_U-b_S)\mu$ 最小化上式左端，所得候选记为 $S_{\rm new}$。由首阶 Wasserstein 下界与三角不等式，$d(R,S_{\rm new})\le C'(w+e_T/a_T)d(R,S)$。对小 $w$ 及充分大的 $T$，这个迭代收缩。从任意参考开始，查询 $m$ 次完整输出律后，误差至多为 $\pi[C'(w+e_T/a_T)]^m$。若查询必须用可执行字，第 $j$ 步可在稠密子群把目标函数近似到 $O(a_Tq^j)$，其中 $C'(w+e_T/a_T)<q<1$。近似递推给出 $O(q^m)$ 的误差。有限菜单下界针对预先指定的校准回返。自适应上界使用逐次参考的完整输出律。

### 自适应参考回返的最优样本量

设实验可独立重复获取目标读数，也可在查询的参考回返处独立取样。全程共用同一未知局部通道和同一制备律。对角误差半径 $0<e\le\pi/4$ 及失败概率 $\delta<1/4$，将目标与参考样本一并计入，最优总预算为
$$
\Theta\!\left(\frac{\log(1/\delta)}{a_T^2\min(e,e^2/w)}\right).
$$
上界只用局部性，需 $O(\log(1/e))$ 次参考查询，并可用可执行字作为参考回返。

对角距为 $d$ 的候选 $i,j$，参考臂证明给出仅依赖候选几何和 $w$ 的有符号有界评分。候选 $i$ 的评分期望比 $j$ 至少大 $ca_Td$，且任一回返下的方差为 $O(d+w)$，因为评分支撑的参考质量有此界，输入密度一致有界。由总变差上界，实际旋转若离其中一个候选至多 $c_*d$，其评分均值与该候选的偏移至多为 $Ca_Tc_*d$。

从包含真值、角半径为 $D=\pi$ 的旋转球开始。每一步在当前球内取网格尺度 $c_0D$，其中 $c_0$ 是充分小的固定常数。Haar 小球的体积为半径的三次方阶，故候选数有绝对上界。对目标和各候选均重新独立取样。对距离超过 $D/4$ 的每对候选，选评分均值更接近目标样本均值的候选。令 $i_0$ 为离真值最近的候选。包含 $i_0$ 的每场检验中，两候选评分的期望间隔均控制真值偏离 $i_0$ 的影响。所有被检验的距离在 $D/4$ 与 $2D$ 之间，因此每臂取 $C\log(C/\delta_j)(D+w)/(a_T^2D^2)$ 个样本，用 Bernstein 不等式和有限并集界可得 $i_0$ 赢得所有相关比较，失败概率至多 $\delta_j$。选择最大落败距离最小的候选，无败时该值取零。成功时所选候选距 $i_0$ 至多 $D/4$，距真值至多 $D/2$。用可执行字在一个网格尺度内逼近候选只改变常数。

每步减半半径，直至半径至多为 $e$。只要真值仍在当前球内，新样本使每步的保证在给定此前数据后仍成立。共 $m$ 步时取 $\delta_j=\delta\,2^{j-m-1}$。样本预算随步数几何增长，总和为 $O(\log(1/\delta)(1/e+w/e^2)/a_T^2)$。求下界时固定一个宽度 $w$ 的球冠模糊和一种制备，选相距 $3e$ 的两个目标。在两个假设下，任一指定参考查询的样本律相同。因此总预算为 $N$ 的自适应记录，可以由预先抽取的 $N$ 个目标样本加上生成参考响应的额外随机性模拟。两个角误差球互不相交，且球冠模糊后的平方 Hellinger 距离为 $O(a_T^2\min(e,e^2/w))$，故两点亲和度界给出所需的预算下界。

## 跨保留零点截点的精确无向轴读数

无向轴读数的首阶项抵消后，较小的精确信号仍保留在不同截点中。沿用同一制备的精确六位条件偏移律。在相位 $\theta$ 下，各位独立，符号均值为 $\kappa\cos\theta_j$，其中 $\kappa=2/\pi$。记乘积律为 $Q_\theta$，以 $P_T$ 表示将其对截至 $T$ 的正零点纵坐标按重数平均所得的律。以 RH 为输入，固定底数 Landau 和与 Weyl 判据给出六素数相位在环面上的联合等分布。[精确偏移律与相位等分布](appendix-g-finite-prime-readout-calibration.md#ou-static-detector-prime-transport)

令 $E$ 将地址向量与其补地址向量平均，记均匀地址律为 $u$。无向轴读数提升到球面后是区块密度为 $64EP_T$ 的偶律。对任意阈值 $T_0$，$T>T_0$ 时的向量 $EP_T-u$ 张成 31 维中心化偶地址空间。确实，$N(T)(EP_T-u)$ 在各不同零点纵坐标处的跳跃，等于正重数乘以 $EQ_{\theta_\gamma}-u$。后段截点所张成的空间包含这些跳跃。它是有限维闭空间，而相位尾集稠密，故该空间包含所有相位的 $EQ_\theta-u$。在 64 个符号顶点，$Q_\theta=M_\kappa\delta_s$，其中 $M_\kappa$ 是特征值为 $1,\kappa$ 的单比特对称通道的六重张量积。它可逆，固定 $u$，并与补地址变换可交换。$A_s=(\delta_s+\delta_{63-s})/2$ 张成偶空间，因此 $M_\kappa A_s-u$ 张成中心化偶空间。

区块对 $C_s\cup(-C_s)$ 的稳定子由恒等和一个半转组成。保持该集合的旋转置换它的两个开连通分支，二者闭包有正间隔。若固定分支，单区块稳定子论证给出恒等。若交换分支，绝对平面距离唯一的一段非零高度纬线迫使有向竖轴反向。该旋转是绕水平轴的半转。若区块的中央方位为 $\alpha$，水平轴方位须为 $\alpha+\pi/2$ 模 $\pi$，因为方位反射须把该区间移到相反区间。这个半转也确实交换两区。模 $\pi$ 不同的中央方位给出不同的非平凡稳定子，故全部区块对的共同稳定子平凡。对角距 $d$ 的两旋转，区块对各输出律总变差的最大值与 $d$ 同阶。小角时两个分支有分离间隔，可用单区块对称差下界。远离恒等时，最大值在紧集上连续为正。边界邻域估计给出一致上界。

在 $T_0$ 之后取至多 31 个截点，使其中心化偶向量组成一组基。若两旋转在这些截点的无向轴输出律都相同，二者的对比算子就在中心化偶空间和 $u$ 上为零，从而在每个区块对律上都为零，两旋转必相同。对这组固定截点，总变差之和与 $d$ 同阶，常数可依赖截点。将每个 $A_s-u$ 展开到该基上，再用三角不等式即可得下界。旋转边界扫过的面积界给出上界。

晚期截点还有随角距变化的下界。以 $\mathcal L$ 表示两个旋转的无向轴输出算子之差。某个区块对满足 $\|\mathcal L A_s\|_{\mathrm{TV}}\ge cd$，这里对差取总变差质量的一半。乘积通道逆的 $\ell^1$ 算子范数为 $\kappa^{-6}$。将 $M_\kappa^{-1}A_s$ 展开为区块对律，系数绝对值之和至多为 $\kappa^{-6}$，所以某个符号顶点有 $\|\mathcal L M_\kappa A_t\|_{\mathrm{TV}}\ge c\kappa^6d$。相位尾集反复接近这个顶点，给出至少为 $d$ 的固定倍数的单零点对比。相应的 $N(T)\mathcal L EP_T$ 跳跃至少同样大，因为重数至少为一。对跳跃两侧用三角不等式，得到
$$
\limsup_{T\to\infty}N(T)\operatorname{TV}(\operatorname{line}_{T,R},\operatorname{line}_{T,S})\gtrsim d.
$$
单个截点的上界仍为 $O(e_Td)$。因此，一组精确截点能通过制备律中的偶项恢复回返信息。

### 夹住一个零点的两个截点

在输出律和零点计数精确可用时，合适的两个截点已经足够。取一个相位，使各位符号均值为 $t_j=\tanh(2^jb)$，其中 $j=0,\ldots,5$、$b=1/64$。因 $\tanh(1/2)<\kappa$，该相位存在。此时的偶密度为
$$
64EQ_\theta(s)=
  \left(\prod_j\operatorname{sech}(2^jb)\right)
  \cosh\!\left(b\sum_j2^j\sigma_j(s)\right).
$$
这是因为 $1+\sigma t=\sqrt{1-t^2}\exp(\sigma\operatorname{arctanh}t)$，而补地址反转指数符号。带符号和恰为 $-63$ 至 $63$ 间的奇整数，其 32 个绝对值区分所有对跖格对。双曲余弦差值公式给出相邻偶密度值至少相差 $4b^2\prod_j\operatorname{sech}(2^jb)$。该相位某个固定邻域保留至少一半的间隔，零点相位在任意晚的纵坐标仍会进入此邻域。

取此邻域内的一个零点纵坐标 $\gamma$。令 $T_-,T_+$ 分别紧邻其左侧及位于其上，中间无其他不同纵坐标。记 $N_\pm=N(T_\pm)$、$m_\gamma=N_+-N_-$。于是 $N_+\operatorname{line}_{T_+,R}-N_-\operatorname{line}_{T_-,R}$ 等于回返 $R$ 下的单零点无向轴律乘以 $m_\gamma$。凡格对标签因旋转而变化，单零点密度之差至少等于一致的格值间隔，而前述几何下界给出最大格对对称差面积至少为 $cd(R,S)$。所以对所有旋转同时成立
$$
N_+\operatorname{TV}(\operatorname{line}_{T_+,R},\operatorname{line}_{T_+,S})
+N_-\operatorname{TV}(\operatorname{line}_{T_-,R},\operatorname{line}_{T_-,S})
\ \gtrsim\ m_\gamma d(R,S).
$$
两个截点的输出因此在所测跳跃的尺度上有一致下界。

一组具体截点为 $4597.82$ 和 $4597.83$，它们夹住第 $4096$ 个零点纵坐标。球算术验证了该纵坐标及相邻纵坐标相对于两个截点的位置，并验证该零点的 32 个折叠密度值任意两者之差的绝对值大于 $1/500$。

在这两个具体截点，任取一个累积折叠律也能单独辨认旋转。对前 $4095$ 和 $4096$ 个零点的区间贡献分别求和，得到两组格对值的间隔分别大于 $3.7\cdot10^{-6}$ 和 $1.6\cdot10^{-6}$。因此任一输出律相等都迫使相对旋转保持每个格对，从而只能是恒等。

## 已标定无向轴读数的方向分辨率

沿用上述两个已标定截点，每个截点独立取 $N$ 个无向方向。对候选回返 $R,S$，记第 $i$ 个截点的单样本平方 Hellinger 距离为 $H_i^2$，约定 $H^2=1-\text{亲和度}$。使两类错误率均至多为 $\delta<1/4$ 所需的 $N$ 与 $\log(1/\delta)/(H_-^2+H_+^2)$ 同阶。整个实验的亲和度为 $[(1-H_-^2)(1-H_+^2)]^N$。精确乘积模型将每个区块的密度限制在 $(1-\kappa)^6$ 与 $(1+\kappa)^6$ 之间，故似然比检验和 Cauchy–Schwarz 反向界给出匹配的样本阶。

设 $d,v$ 为 $S^{-1}R$ 的主角和单位旋转轴。将射影律提升为球面偶密度，亲和度保持不变。对 64 区网格的每条几何边 $e$，记球面余法向量为 $n_e(x)$，第 $i$ 个截点两侧的平方根密度之差为 $J_{i,e}$。记 $M$ 为两个截点各自任意两区的最大平方根密度差。对单位轴一致有
$$
H_-^2+H_+^2=d\,[A_-(v)+A_+(v)]+O(d^2M^2),\qquad
A_i(v)=\frac{1}{8\pi}\sum_e J_{i,e}^2\int_e |(v\times x)\cdot n_e(x)|\,ds.
$$
每条边只计一次。删去有限个顶点的 $Cd$ 邻域产生 $O(d^2M^2)$ 误差。由于相邻边的夹角一致有正下界，其余改变区块的位置只越过一条边。旋转后的法向图位移为 $d(v\times x)\cdot n_e(x)+O(d^2)$。条带宽度的绝对值和面积 Jacobian 给出该积分，在首阶速度为零处也成立。由 $H^2=\frac12\int(\sqrt f-\sqrt g)^2d\mu$ 及 $d\mu=dA/(4\pi)$ 得到归一化系数。

记所夹零点重数为 $m=N_+-N_-$。上文的加权总变差下界与 $O(d)$ 的区块变化面积给出
$$
c\,\frac{m^2}{N_-^2+N_+^2}\,d\ \le\ H_-^2+H_+^2
\ \le\ C(e_{T_-}^2+e_{T_+}^2)d.
$$
求下界时先用 $\operatorname{TV}_i\le C\sqrt{dH_i^2}$，再用加权 Cauchy–Schwarz。上界来自偶余项。固定这一对截点，两个单截点符号评分之和的均值差与 $d$ 同阶，方差为 $O(d)$，候选偏移带来的评分误差至多为角偏移的一个常数倍。因此旋转网格论证给出最优最坏平均角误差阶 $1/N$，其中常数可依赖截点。

### 同钟控制轴的斜率计算

在已标记坐标系中取 $x=u_1$、$y=u_2$、$z=u_1\times u_2$。南半球等高带从底部到赤道编号 $i=0,\ldots,3$，方位扇区从 $j\pi/4$ 到 $(j+1)\pi/4$ 编号 $j=0,\ldots,7$。南半球地址取 $8i+j$，对跖格取其补地址。下列数值采用这一标定。

高度 $h$ 的纬线边在扇区上的法速积分为 $\sqrt{1-h^2}\int |v_x\sin\phi-v_y\cos\phi|\,d\phi$。方位 $\phi$ 的经线边在纬度带上的积分为 $\int |v_z\cos\lambda-(v_x\cos\phi+v_y\sin\phi)\sin\lambda|\,d\lambda$。对于坐标轴，这些被积函数的零点落在扇区边界或赤道，因此各项均为初等积分。对累积区块密度作球算术包围，得到下列取舍后的数值，单位为 $10^{-6}$。

| 截点 | $A(x)$ | $A(y)$ | $A(z)$ | 轴平均 |
|---|---:|---:|---:|---:|
| $4597.82$ | $1.474333$ | $1.441593$ | $0.628343$ | $1.279059$ |
| $4597.83$ | $1.514333$ | $1.439210$ | $0.644971$ | $1.294976$ |
| 合计 | $2.988666$ | $2.880803$ | $1.273314$ | $2.574036$ |

区间端点认证了斜率次序。若每个主动对的角为小量 $\theta$，一个主动对和两个主动对的相对角为 $\theta$，相对轴趋向新增对的轴。两种相反次序的相对角为 $\theta^2+O(\theta^4)$，相对轴在忽略符号时趋向 $z$。表中的水平轴和法向轴项分别给出这两种变化的首阶系数。

### 标定坐标与最坏轴灵敏度

在同一回返之前，以已知旋转 $F$ 转动制备方向，并把 $F$ 随输出一起记录。给定 $F$，相对轴变为 $F^{-1}v$。因为两设置下 $F$ 的律相同，联合平方 Hellinger 距离等于条件距离的平均。对 $v$ 的球面平均与 $F$ 的选取方式无关。Haar 标定在每个 $v$ 取得该平均，因此对每个固定角度和截点，都使最坏轴的距离最大。由均匀轴在任一单位向量上的投影绝对值均值为 $1/2$，斜率为 $\overline A_i=\frac1{16\pi}\sum_e J_{i,e}^2\,\operatorname{length}(e)$。若把选用的截点也记录下来，每个样本的最佳局部最坏轴斜率等于最大的单截点均值，本例由 $4597.83$ 取得。若从记录中省去 Haar 标定坐标，则制备方向平均为均匀球面律，所有回返给出相同的无向轴律。

24 个保持定向的带符号坐标置换可作为有限标定菜单，其最坏轴斜率至少达到 Haar 值的 $2/3$。对其中均匀选取的 $F$ 及单位向量 $v,n$，$v\cdot Fn$ 的二阶矩为 $1/3$，其绝对值均值介于 $1/3$ 和 $1/\sqrt3$。该网格中，具有非零跃差的任何有限标定菜单都会留下方向差。沿任一边的 $x\times n_e(x)$ 都在一个平面内。取垂直于该平面的单位轴，沿横向扰动会使这条边的绝对投影积分产生非零的对称首阶差。其余各项对轴向量是凸函数，对称差非负。正倍数的欧氏范数在该单位轴可微，因此不能产生这个首阶差。

## 角分辨率尺度上的 Poisson 极限

固定有限个已标定截点，其折叠区块密度为正，每个截点独立取 $n$ 个无向轴样本。在一个已知回返附近取局部旋转 $\exp([u]_\times/n)$，其中 $\|u\|\le K$，且 $[u]_\times x=u\times x$。在每条边 $e$ 上将余法线 $n_e(s)$ 定向为从负区指向正区，记 $h_e(u,s)=(u\times x_e(s))\cdot n_e(s)$，两侧密度为 $c_{i,e}^\pm$。固定任意 $B>K+1$。对每个截点和每条边，在边界条带 $e\times[-B,B]$ 上取独立 Poisson 点过程。相对于弧长与缩放法向距离 $ds\,dt$，其强度为
$$
\lambda_{i,e}^{u}(s,t)
=\frac{c_{i,e}^-\mathbf 1_{t<h_e(u,s)}+
        c_{i,e}^+\mathbf 1_{t>h_e(u,s)}}{4\pi}.
$$
这组过程与原实验可双向转换，总变差误差一致为 $O_K(1/n)$，常数可依赖固定网格及标定菜单。

先给无向轴样本独立附上公平的对跖符号，得到球面偶律，反向可投影回无向轴。沿各边保留宽度 $B/n$ 的法向条带，距端点各截去弧长 $C/n$，其中 $C$ 为充分大的固定常数。包括极点在内，顶点处入射边夹角一致有正下界，故条带不相交。条带外发生区块变化的位置均落在总面积为 $O_K(n^{-2})$ 的顶点邻域。保留条带中的旋转边界可写成法向图，高度为 $h_e(u,s)/n+O_K(n^{-2})$。

保留条带内样本的边标签和缩放位置。给定保留的位置与数量，删去的样本独立服从补集上的条件律，原样本次序可由随机穿插恢复。补集质量为 $1-O_K(n^{-1})$，其中密度变化只发生在顶点邻域，故补集条件律与基准相差 $O_K(n^{-2})$ 的总变差。用基准补集样本重构的代价为 $O_K(n^{-1})$。对每个截点，保留数服从成功概率为 $O_K(1/n)$ 的二项分布。把它换成同均值的 Poisson 计数并维持给定计数的位置律，代价仍为 $O_K(1/n)$。得到的强度与上式的 $L^1$ 差为 $O_K(1/n)$。截去的弧长为 $O_K(1/n)$，缩放后面积 Jacobian 为 $1+O_K(1/n)$，每个法向门槛的缩放误差为 $O_K(1/n)$。在共同强度上耦合两 Poisson 过程，给出同阶的总变差界。反向转换时，若某截点的计数超过 $n$，或有点落在已截去的区段，就返回固定样本。这些事件已计入耦合误差。

参数 $u,w$ 间的 Poisson 对数似然为各观测点的对数强度比之和。每个截点的总强度差为零，因为其积分正比于 $\sum_e(c_{i,e}^--c_{i,e}^+)\int_e h_e(u-w,s)\,ds$，即无散旋转向量场按区块密度加权的外向通量。两个固定参数的对数似然因此服从复合 Poisson 律。对应亲和度为
$$
\exp\!\left[-\sum_i A_i(u-w)\right],
$$
其中将 $A_i$ 从单位轴齐次延拓。Poisson 亲和度的负对数为强度平方根差的平方积分的一半。在每条边，该差只支撑在两个门槛之间，宽度为 $|h_e(u-w,s)|$。这恢复了方向 Hellinger 系数，并给出 $1/n$ 角尺度上的非退化局部实验。代入同钟字，在单对与双对的比较中，$n\theta$ 趋于正常数时得到有限的非零分离。在两种相反次序的比较中，对应量为 $n\theta^2$。

## 热模糊与高斯角读数的过渡

固定同一组已标定截点密度，以生成元 $\Delta$ 作时间 $h^2$ 的球面热模糊。每个截点独立取 $n$ 个样本，令 $h\to0$。若边两侧区块值为 $c_{i,e}^\pm$，有符号法向高度 $ht$ 处的边界剖面为
$$
q_{i,e}(t)=c_{i,e}^-+(c_{i,e}^+-c_{i,e}^-)\Phi(t/\sqrt2),
$$
其中 $\Phi$ 为标准正态分布函数。记 $L_{i,e}=\sqrt{q_{i,e}}$、$g_e(v,s)=(v\times x_e(s))\cdot n_e(s)$。若相对角满足 $d/h\to r\in(0,\infty)$，各截点的单样本平方 Hellinger 距离之和为
$$
\frac{h}{8\pi}\sum_{i,e}\int_e\int_{\mathbb R}
     [L_{i,e}(t-rg_e(v,s))-L_{i,e}(t)]^2\,dt\,ds+o(h).
$$
将 $r$ 取实际值 $d/h$ 时，展开对有界的 $d/h$ 及所有单位轴 $v$ 一致。短时球面热核在 $h$ 尺度上趋于协方差为 $2I$ 的平面高斯。远离顶点的相邻两区趋于两个半平面，给出上述剖面。旋转边界的法向位移为 $dg_e(v,s)+O(d^2)$。未模糊密度差只支撑在宽度 $d$ 的边界邻域内，高斯上界因而控制尾部。在固定的缩放法向窗口中，删去顶点附近长 $\varepsilon$ 的弧段只耗费 $O(\varepsilon h+h^2)$。其余条带的面积元为 $h(1+O(h))\,dt\,ds$，归一化时再除以 $4\pi$。放大窗口并令 $\varepsilon$ 缩小即得积分。若 $h/d\to0$ 且 $d\to0$，热扰动对每个平方根密度的 $L^2$ 代价为 $O(\sqrt h)$，故恢复无模糊系数 $d\sum_i A_i(v)$。

若 $nh\to\rho\in(0,\infty)$，取 $\exp([u]_\times/n)$ 的局部旋转，$u$ 有界。极限是在各边与 $\mathbb R$ 的乘积上独立的 Poisson 过程，相对于 $ds\,dt$ 的强度为 $q_{i,e}((t-g_e(u,s))/\rho)/(4\pi)$。为作双向比较，先在 $1/n$ 法向坐标保留 $|t|\le B$。保留概率为 $O(B/n)$，二项到 Poisson 的误差为 $O(B^2/n)$，剖面近似使窗口内强度在 $L^1$ 收敛。用基准补集条件律重构窗口外样本。顶点邻域的总对比乘以 $n$ 后为 $O_B(1/n)$，而 $B/n$ 边界邻域之外的高斯尾界，使其余重构误差随 $B\to\infty$ 一致趋零。同一尾界允许在窗口外补上基准 Poisson 点。全条带的总强度为无穷，参数间强度差可积，积分仍由各截点的边界通量相消。若 $nh\to0$，以无模糊律替代整组热模糊样本的总变差代价为 $O(nh)$，恢复阶梯强度的 Poisson 极限。

若 $d/h\to0$，单样本 Hellinger 平方和为 $(d^2/h)[B(v,v)+o(1)]$，其中双线性型为
$$
B(u,v)=\frac1{8\pi}\sum_{i,e}
\left(\int_e g_e(u,s)g_e(v,s)\,ds\right)
\left(\int_{\mathbb R} L_{i,e}'(t)^2\,dt\right).
$$
旋转生成元 $X_v$ 作用于阶梯密度，得到边界弧上的有符号测度，其密度的绝对值由跃差和法速决定。对其作热扩散，再沿切向积分高斯核，得 $hX_vp_{i,h}(s,ht)\to\pm(c_{i,e}^+-c_{i,e}^-)g_e(v,s)\Phi'(t/\sqrt2)/\sqrt2$。边界弧上的热核高斯界控制平方积分，并给出 $\|X_vp_{i,h}\|_\infty=O(h^{-1})$、$\|X_vp_{i,h}\|_2=O(h^{-1/2})$。再对热核取一次空间导数可得 $\|X_v^2p_{i,h}\|_2=O(h^{-3/2})$。由密度正下界和首阶导数平方的乘积估计，平方根也满足最后的界。故平方根密度的旋转 Taylor 余项在 $L^2$ 的大小为 $O(d^2h^{-3/2})$，低于首阶尺度 $d/\sqrt h$。剖面导数给出上述双线性型，且在已认证的截点上正定。

若 $nh\to\infty$，取 $\exp([u]_\times\sqrt{h/n})$。在基准律下，任意有限组局部参数的对数似然收敛到 $Z(u)-I(u,u)/2$，其中 $Z$ 为协方差 $I(u,v)=8B(u,v)$ 的中心高斯线性泛函。每个样本的中心旋转评分一致为 $O(1/\sqrt{nh})$，总协方差由平方根密度公式收敛到 $8B$。二阶导数界使真实相对密度差与评分之差的中心和趋零。相同的一致界使这些相对密度差的平方和依概率收敛到 $I(u,u)$，对数的三阶余项也趋零。三角阵列中心极限定理于是给出似然极限。因此，$nh$ 有界时的可辨角尺度为 $1/n$，$nh$ 发散时为 $\sqrt{h/n}$。两种同钟比较分别将这一尺度施加到 $\theta$ 和 $\theta^2$ 阶的相对角。
