# 用重逢读数测量局部钟场

## 六次重逢读数的有限钟速分辨率 {#clock-field-six-reunion-readings}

<a id="六次重逢读数的有限钟速分辨率"></a>

<a id="ou-c7-mirror-clock-einstein-hessian"></a>

**把两段正交弧的顺序对换，两份读数的和还能测出什么？** `MODEL` 考虑更广的定常时空 $g=\Omega(\mathbf x)^2\eta$，其中 $\eta$ 为闵可夫斯基度量，$\Omega>0$ 有三阶连续导数。保持同一套标记的光学直角坐标，在出发点 $p$ 用该点静止钟标定，令 $f(\mathbf x)=\Omega(\mathbf x)/\Omega(p)$。沿用[直角钟实验](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-einstein-right-turn-clock-slice)的时间表，$R$ 在固定光学坐标中计量。将各路固有时除以 $\Omega(p)T\sqrt{1-v^2/c^2}$，读数为沿路平均 $M=\int_0^1 f(\mathbf x(u))du$。这里 $u=t/T$。取正交单位向量 $e,j$，直达路为 $\mathbf x_D=p+Ru(e+j)$。两条折行路分别先走 $e$、先走 $j$。置 $w=e-j$ 和 $m(u)=\min(u,1-u)$，两路坐标便是 $\mathbf x_\pm=\mathbf x_D\pm R m(u)w$。

`ARGUED` 用三只相遇的钟构成半差 $O=(M_+-M_-)/2$ 和平均折行相对直行的差 $E=(M_++M_-)/2-M_D$。沿 $w$ 在直达路两侧作泰勒展开，$\int_0^1m\,du=1/4$，$\int_0^1m^2\,du=1/12$，故

$$
O=\tfrac R4\,df_p(w)+O(R^2),\qquad E=\tfrac{R^2}{24}\,\nabla^2 f_p(w,w)+O(R^3).
$$

在固定标架下 $\nabla^2$ 表示普通空间二阶导数。由于 $f(p)=1$，测量组合

$$
Q(w)=\lim_{R\to0}\frac{24}{R^2}\left(E-\tfrac43 O^2\right)
=-\nabla^2(1/f)_p(w,w)
$$

直接检验倒钟速的二阶变化。取 $w=e_i+e_j$ 与 $e_i-e_j$（$i<j$），正号通过反转第二条轴实现。六个 $Q$ 确定整个对称矩阵。两符号读数之差给出四倍的相应非对角元，半和给出两个对角元之和，三对这样的和确定三个对角元。

单点通过全部六项检验只确定该点的二阶导数。例如在原点附近取 $\Omega=1+\lambda x_1^3>0$，$\lambda\ne0$，六项在原点都为零。在连通开区域内逐点测量，因 $1/f=\Omega(p)/\Omega$，所有读数为零恰当且仅当 $1/\Omega$ 在固定坐标中为仿射函数。这就恢复了[定常共形真空族](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-optical-einstein-clock)的形式。若宇宙常数已预先指定，还须用一阶钟速读数核对仿射斜率的模。实际有限弧段只给出上述极限的近似。

<a id="ou-c7-mirror-clock-resolution"></a>

**有读数噪声时，怎样选极小弧，才能测到钟速的二阶变化？** 对[三路重逢实验](#ou-c7-mirror-clock-einstein-hessian)，再把两根导路的方向同时反转，得到同一起点两侧的六份归一化钟读数。沿原方向测得的半差、平均折行减直行之差记为 $O_R,E_R$，反转后记为 $O_{-R},E_{-R}$。取 $v=(O_R-O_{-R})/2$、$u=(E_R+E_{-R})/2$。在包含六条路线的球内，设 $|\nabla f|\le G$，三阶、四阶导数的算子范数分别至多为 $D_3,D_4$。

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

<a id="ou-c7-signed-zero-mirror-clock"></a>

**如果钟只保存黎曼零点相位，还能检验倒钟速的二阶变化吗？** 对[镜像直角的三份校正读数](#ou-c7-mirror-clock-einstein-hessian) $M_+,M_-,M_D$，由[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，$\zeta$ 的每个非平凡零点的实部都是 $1/2$。从零点谱取一对纵坐标 $\pm\gamma$，$\gamma>0$。先保留正高度的标记，设标定增益给出非零的 $\kappa=g\gamma$。三路保存 $U_j=\exp(i\phi+i\kappa M_j)$，同一趟实验的参考相位 $\phi$ 可以未知。取两个相位乘积的虚部

$$
o=\frac{\Im(U_+\bar U_-)}{2\kappa},\qquad
e=\frac{\Im(U_+U_-\bar U_D^{\,2})}{2\kappa}.
$$

`ARGUED` 共同参考相位逐项消去。令 $O=(M_+-M_-)/2$、$E=(M_++M_-)/2-M_D$。两份读数恰为 $\sin(2\kappa O)/(2\kappa)$ 和 $\sin(2\kappa E)/(2\kappa)$。在固定增益下 $O=O(R)$、$E=O(R^2)$，故由 $|\sin x-x|\le |x|^3/6$ 得 $o-O=O(R^3)$、$e-E=O(R^6)$。用 $24(e-4o^2/3)/R^2$ 取极限，即可恢复上文的 $Q(w)$，整个过程直接使用相位乘积。

若两种高度等权且其符号不保存在记录中，情况取决于仪器还保存什么。取 $f_1=(1+\mathbf b\cdot\mathbf x)^{-1}$、$f_2=2-f_1$，在使两者为正的小球内实验，以原点标定。每条校正路线都有 $M_j^{(2)}=2-M_j^{(1)}$。若每次共同抽取一个等权符号 $S=\pm1$，只读各路之间的相位 $e^{iS\kappa(M_j-M_l)}$，两模型给出完全相同的联合分布；对换 $S$ 就逐条配对这一趟的记录。重复实验时，若整组符号的分布在同时取反下保持不变，这个配对也适用于全套记录。例如每趟独立等概率抽取符号即满足条件。第一模型在原点有 $Q_1(w)=0$，第二个却给 $Q_2(w)=-4[df_1(w)]^2$。在 $\mathbf b\cdot w\ne0$ 的方向，这些观测无法辨别两种二阶钟律。

相位参考提供一个可实施的额外读数。对要比较的相位差 $\kappa d$，在正负高度配对之前加入同样随 $S$ 变号的已知偏置 $\pi/2$，配对读数为 $\cos(\kappa d+\pi/2)=-\sin(\kappa d)$。在上述反射例中，取 $d=M_+-M_-$，只要 $\mathbf b\cdot w\ne0$ 且 $R$ 充分小，这份正弦读数就非零，能分辨两模型。若只对已配对的读数乘以 $i$，所得是 $i\cos(\kappa d)$。这里用到了零点的有符号纵坐标、共同抽样规则和参考相位的施加位置。

## 改变弧形导轨的半径、方位与速度 {#clock-field-arc-guide-readings}

<a id="clock-field-two-speed-curvature"></a>

**同一套圆弧导轨用两个速率各走一遍，怎样区分实验室加速度与潮汐曲率？** `MODEL` 将[加速实验室中的等分太极回路](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rindler-reunion)置于静态度量 $ds^2=-c^2N(y)^2dt^2+dx^2+dy^2$ 中，设正函数 $N$ 四次连续可微，中心处 $N(0)=1$。写 $g=N'(0),\ k=N''(0)$。每次实验取固定坐标弧速 $v$，静止观察者测得的局部速率为 $v/N(y)$。令 $\beta=v/c,\ \gamma=(1-\beta^2)^{-1/2}$，选取 $N>\beta$ 的圆盘。两路在同一事件重逢，外路固有时减内路固有时记作 $\Delta\tau_v$。

`ARGUED` 令 $F_v(y)=\sqrt{N(y)^2-\beta^2}$，$G_v(y)=(F_v(y)+F_v(-y))/2$。上下半圆的精确钟差为 $(2R/v)\int_0^\pi [G_v(R\sin\theta)-G_v(R\sin\theta/2)]\,d\theta$。取归一化读数 $D_v(R)=8v\Delta\tau_v/(3\pi\gamma R^3)$，则
$$
\left|D_v(R)-\big[k-(\gamma^2-1)g^2\big]\right|
\le \frac{5R^2}{64\gamma}\max_{|y|\le R}|F_v^{(4)}(y)|.
$$
二阶系数来自 $F_v''(0)=\gamma k-\beta^2\gamma^3 g^2$。对偶函数 $G_v$ 取三阶泰勒展开。对 $u\ge0$，积分余项在 $u$ 和 $u/2$ 的核之差非负，因而余项之差至多为 $\max|F_v^{(4)}|(u^4-(u/2)^4)/24$（按绝对值）。代入 $u=R\sin\theta$ 并用 $\int_0^\pi\sin^4\theta\,d\theta=3\pi/8$ 即得上界。

令两次实验的 $\lambda_i=\gamma_i^2-1$ 满足 $\lambda_2>\lambda_1$，对应的小半径极限为 $d_i$。两次读数给出
$$
g^2=\frac{d_1-d_2}{\lambda_2-\lambda_1},\qquad
k=\frac{\lambda_2 d_1-\lambda_1 d_2}{\lambda_2-\lambda_1}.
$$
实验室中心的固有加速度大小为 $c^2|g|$。取 $R^\rho{}_{\sigma\mu\nu}$ 的导数项为 $\partial_\mu\Gamma^\rho_{\nu\sigma}-\partial_\nu\Gamma^\rho_{\mu\sigma}$，直接计算中心处的正交标架分量 $R_{\hat0\hat y\hat0\hat y}=N''(0)/N(0)=k$。例如线性 $N$ 可以给出非零钟差而 $k=0$。在有限半径，将测量误差和上式的四阶余项一并带入两条线性公式。这一判据依赖指定的静态度量与速率协议。

<a id="clock-field-planar-tidal-clock"></a>

**只有一个速率时，旋转导轨和保留中途读数能否辨认潮汐曲率？** `MODEL` 在[双速实验](#clock-field-two-speed-curvature)中允许光滑静态钟速 $N(x,y)$ 依赖两个平面坐标，空间度量仍为欧氏度量。固定坐标速率 $0<v<c$，于中心归一化 $N(0)=1$。记 $\boldsymbol g=\nabla N(0),\ H=\nabla^2N(0)$，以及 $K=H-(\gamma^2-1)\boldsymbol g\boldsymbol g^\mathsf T$。设等分太极弧的直径方向为单位向量 $t$，逆时针转过直角为 $n$，外弧去程朝 $n$ 弯。对于不同半径的实验，各自在对端首次相遇和最后重逢时记录外钟读数减内钟读数。定义相应极限
$$
B_t=\lim_{R\downarrow0}\frac{v\Delta\tau_{\rm far}}{2\gamma R^2},\qquad
D_t=\lim_{R\downarrow0}\frac{8v\Delta\tau_{\rm loop}}{\pi\gamma R^3}.
$$

`ARGUED` 去程弧长测度之差的一阶矩为 $2R^2 n$。整圈则是外圆减去两个半径 $R/2$、圆心为 $\pm Rt/2$ 的圆，其奇数阶矩全部为零。在 $(t,n)$ 基底，二阶矩矩阵是 $\pi R^3\operatorname{diag}(1,3)/4$。对沿途积累率 $\sqrt{N^2-\beta^2}$ 展开，其中心梯度为 $\gamma\boldsymbol g$，黑塞矩阵为 $\gamma K$。于是
$$
B_t=\boldsymbol g\cdot n,\qquad D_t=3\operatorname{tr}K-2t^\mathsf T Kt.
$$
取 $t=e_1,e_2,(e_1+e_2)/\sqrt2$，依次将整圈读数记为 $D_1,D_2,D_{45}$。令 $S=(D_1+D_2)/4$，则
$$
\boldsymbol g=(-B_{e_2},B_{e_1}),\qquad
K_{11}=(3S-D_1)/2,\quad K_{22}=(3S-D_2)/2,\quad K_{12}=S-D_{45}/2 .
$$
加回 $(\gamma^2-1)\boldsymbol g\boldsymbol g^\mathsf T$ 就得到平面内全部三个潮汐分量 $R_{\hat0 i\hat0 j}=H_{ij}$，曲率符号约定同双速实验。若只测两个坐标轴方向，纯混合曲率 $H_{12}$ 可以改变而不影响这两个整圈极限。固定速率时，四次连续可微的 $N$ 使已归一化的中途和整圈读数分别有 $O(R)$ 和 $O(R^2)$ 的截断误差。[用钟测量引力场的更一般方案](https://doi.org/10.1103/PhysRevD.98.024032)

<a id="clock-field-two-speed-all-radii"></a>

**如果一缩再缩，每次两路都等时，何时能断定整个截面的钟速相同？** `MODEL` 沿用[两种坐标弧速的实验](#clock-field-two-speed-curvature)。现在只须 $N(y)$ 连续、$N(0)=1$，并在 $[-R,R]$ 上满足 $N>\beta_2>\beta_1>0$。对每个 $r=R,R/2,R/4,\ldots$，分别以 $v_i=c\beta_i$ 走完外圆和等分的内侧太极回路。

`ARGUED` 若每个半径在两个速率下的重逢钟差均为零，则整个 $[-R,R]$ 上都有 $N(y)=1$。取 $\Theta$ 在 $[0,2\pi]$ 均匀，令 $A_i(r)=\mathbb E\sqrt{N(r\sin\Theta)^2-\beta_i^2}$。因内圈的高度分布与半径 $r/2$ 的圆相同，钟差恰为 $(2\pi r/v_i)[A_i(r)-A_i(r/2)]$。逐次减半并用连续性得 $A_i(R)=A_i(0)=\sqrt{1-\beta_i^2}$。

在外圆上记 $Y=\sqrt{N(R\sin\Theta)^2-\beta_1^2}$ 和 $f(z)=\sqrt{z^2-(\beta_2^2-\beta_1^2)}$。两个已知平均值满足 $\mathbb E f(Y)=f(\mathbb E Y)$。函数 $f$ 在所用区间严格凹，等号要求 $Y$ 几乎处处为常数。$R\sin\Theta$ 的支撑为整个高度区间，连续性遂把 $N=1$ 推广到其每一点。

单一速率在全部半径上都等时，仍容许真正的潮汐曲率。固定 $\beta_1$，取非零且充分小的 $h$，令 $a=\sqrt{1-\beta_1^2}$ 以及 $N(y)=\sqrt{\beta_1^2+(a+hy)^2}$，在整个截面保持 $a+hy>0$。积累率便是 $a+hy$，对每一圆周的平均都为 $a$；然而 $N''(0)=\beta_1^2h^2>0$。第二种速率检验的正是第一种速率的这些相同读数所未决定的空间变化。

<a id="clock-field-finite-radii-rms"></a>

**只做有限次缩弧，而且每次读钟都有误差，还能约束空间钟速吗？** `MODEL` 在[双速逐级缩弧](#clock-field-two-speed-all-radii)的截面上，另知 $L\le N\le U$，其中 $L>\beta_2>\beta_1$，并有 $|F_i''|\le H_i$，$F_i(y)=\sqrt{N(y)^2-\beta_i^2}$。对 $r_j=R/2^j$，只测 $j=0,\ldots,m-1$。设各次真实钟差的绝对值至多为 $\eta_i$ 秒；可将仪器误差加到所观测的绝对钟差上取得这个上界。

`ARGUED` 令 $\Theta$ 为均匀角，$A_i(r)=\mathbb E F_i(r\sin\Theta)$。把每次两钟的钟差换算为 $A_i(r_j)-A_i(r_{j+1})$ 后相加，尾端的线性项由对称性抵消，得到
$$
|A_i(R)-F_i(0)|\le e_i,\qquad
e_i=\frac{v_i\eta_i}{2\pi R}(2^m-1)+\frac{H_i(R/2^m)^2}{4}.
$$
第一项说明钟面分辨率固定时，缩得更小的每一步都会放大归一化误差。第二项则随末端半径缩小而下降。

写 $\delta=\beta_2^2-\beta_1^2$，$M=\sqrt{(L^2-\beta_1^2)/(L^2-\beta_2^2)}$，$\kappa=\delta/(U^2-\beta_2^2)^{3/2}$。以 $Y=F_1(R\sin\Theta)$ 和 $f(z)=\sqrt{z^2-\delta}$ 表示两个速率的联系，$f'\le M$ 且 $-f''\ge\kappa$。于是
$$
\mathbb E\!\left[(N(R\sin\Theta)-1)^2\right]
\le \operatorname{Var}(Y)+e_1^2
\le \frac{2(Me_1+e_2)}{\kappa}+e_1^2 .
$$
第一步用到从 $Y$ 回到 $N=\sqrt{Y^2+\beta_1^2}$ 的导数至多为一。第二步由强凹性得到 $\kappa\operatorname{Var}(Y)/2\le f(\mathbb E Y)-\mathbb E f(Y)$，再以两个平均值的误差估计右端。该式约束的是沿外圆均匀取角时的均方钟速差。如果 $\eta_i=O(\eta)$，其余尺度及正的导数上界固定，平衡两项使末端半径取到与 $\eta^{1/3}$ 同阶的二分尺度，可给出 $O(\eta^{1/3})$ 的均方根误差上界。

<a id="clock-field-finite-radii-hidden-lapse"></a>

**在任意有限组半径上，两种速率都精确等时，能否排除光滑的非恒定钟场？** `ARGUED` 只记录[两路重逢钟差](#clock-field-two-speed-all-radii)时，可以构造一个光滑非恒定的 $N$ 通过所有这些测试。令 $M_s d=\mathbb E d(s\sin\Theta)$，其中 $\Theta$ 为均匀角。把每个测试半径 $r$ 和 $r/2$ 合并去重，按 $s_1>\cdots>s_m>0$ 排列，另设 $s_{m+1}=0$。

先造光滑非负偶函数 $d$，在中心附近为零，同时让所有 $M_{s_i}d=1$。取偶函数 $\chi$，在中心的一个小邻域内为零、稍远处为一，$0\le\chi\le1$。在每层 $s_{j+1}<|y|<s_j$ 内各放一个非零的非负光滑偶凸起 $u_j$，其支撑紧含于该层。矩阵 $M_{s_i}u_j$ 为上三角且对角元为正。缩小 $\chi$ 的过渡邻域时，所有 $M_{s_i}\chi^2\to1$，故用这个矩阵求得的校正系数 $\alpha_j\to0$。取 $d=\chi^2+\sum_j\alpha_j u_j$。校正只发生在 $\chi=1$ 的区域，系数足够小时 $d$ 在校正处仍为正，且 $\sqrt d$ 光滑。

令 $a=\sqrt{1-\beta_1^2}$，$f(z)=\sqrt{z^2-(\beta_2^2-\beta_1^2)}$，并定义 $q(t)=f(a)-[f(a+t)+f(a-t)]/2$。严格凹性与解析性使 $q(t)=t^2 h(t^2)$，其中 $h(0)>0$ 且 $h$ 在零附近解析。因此 $q$ 在非负小区间有逆，$q^{-1}(z)$ 在该处是 $\sqrt z$ 乘以一个光滑函数。对足够小的 $\lambda>0$ 取
$$
H(y)=\operatorname{sgn}(y)q^{-1}(\lambda d(y)),\qquad
N(y)=\sqrt{\beta_1^2+(a+H(y))^2}.
$$
$H$ 在中心邻域为零，是光滑奇函数，$N(0)=1$，且可使 $N>\beta_2$。第一种速率下，所有给定圆的平均积累率都是 $a$。第二种速率的偶部为 $f(a)-\lambda d(y)$，故这些圆的平均值都为 $f(a)-\lambda$。每一个测试只读取两个平均值之差，所以两种速率的全部钟差都为零。第二种速率的绝对平均值却比中心标定值少 $\lambda$，这指出了本例中会显露空间变化的另一项读数。

<a id="clock-field-absolute-ring-lapse"></a>

**如果保留两个绝对钟面读数，是否还需要一系列半径？** `MODEL` 在[两种坐标弧速的截面](#clock-field-two-speed-curvature)上，用半径 $R$ 的同一个外圆，分别以 $0<\beta_1<\beta_2$ 对应的速率 $v_i=c\beta_i$ 走一圈，保存各自的固有时 $\tau_i$。假设静态钟速 $N(y)$ 连续，并在截面上满足 $\beta_2<L\le N\le U$，其中 $L<U$。置 $A_i=v_i\tau_i/(2\pi R)$，这是 $F_i(y)=\sqrt{N(y)^2-\beta_i^2}$ 沿圆周的平均值。

`ARGUED` 令 $\delta=\beta_2^2-\beta_1^2$、$f(z)=\sqrt{z^2-\delta}$ 和 $Y=F_1(R\sin\Theta)$，其中 $\Theta$ 为均匀角。由严格凹性，
$$
G=f(A_1)-A_2\ge0,\qquad
\frac{2G}{M}\le\operatorname{Var}(Y)\le\frac{2G}{\kappa},\qquad
M=\frac{\delta}{(L^2-\beta_2^2)^{3/2}},\quad
\kappa=\frac{\delta}{(U^2-\beta_2^2)^{3/2}} .
$$
这是因为 $A_1=\mathbb E Y$、$A_2=\mathbb E f(Y)$，且 $\kappa\le-f''\le M$；在平均值处用泰勒公式并取期望即得。一个半径上 $G=0$ 就能断定整个高度区间的 $N$ 恒定，因为圆周所扫过的高度以整个区间为支撑。若 $G>0$，两次绝对计时给出的数值还界定了一种速率下沿圆周所见的钟速方差。

对有误差的读数，将 $A_i$ 的各自区间 $[a_i,b_i]$ 先与该速率的物理范围相交。若相交后均非空，则真实的 $G$ 在 $[f(a_1)-b_2,f(b_1)-a_2]$ 与 $[0,\infty)$ 的交集中。下端点为正时，即使考虑读数误差也能排除均匀钟场。[有限组相对钟差的反例](#clock-field-finite-radii-hidden-lapse)

<a id="clock-field-null-speed"></a>

**能否在一个固定半径上找出让两路恰好等时的速度？** `MODEL` 采用[对单一速率隐藏曲率的截面](#clock-field-two-speed-all-radii)，$N(y)^2=\beta_*^2+(a+hy)^2$，其中 $0<\beta_*<1$，$a=\sqrt{1-\beta_*^2}$，$h\ne0$。选定满足 $a+hy>0$ 的导轨半径 $R$，并让实验速率 $\beta c$ 保持类时。

`ARGUED` 积累率和二阶导数为
$$
F_\beta(y)=\sqrt{(a+hy)^2+\beta_*^2-\beta^2},\qquad
F_\beta''(y)=\frac{h^2(\beta_*^2-\beta^2)}{F_\beta(y)^3}.
$$
因此，$\beta<\beta_*$ 时 $F_\beta$ 严格凸，其偶部在正半轴严格递增；$\beta>\beta_*$ 时结论反向。整圈读数只比较偶部在 $R\sin\theta$ 和 $R\sin\theta/2$ 的值，故对每一个 允许的半径，外钟减内钟的符号都是 $\operatorname{sgn}(\beta_*^2-\beta^2)$。在 $\beta=\beta_*$ 时，$F_\beta(y)=a+hy$，两条完整路线等时，而首次相遇时外钟领先的有符号量满足 $v_*\Delta\tau_{\rm far}=2hR^2$。在该参数族内，连续调速找到零钟差便给出 $\beta_*$，中途读数给出带符号的 $h$，从而测出中心潮汐分量 $N''(0)=\beta_*^2 h^2$。

有限速度扫描的灵敏度也可给出界。在截面上记 $F_{\min},F_{\max}$ 为当前速率对应的最小、最大积累率。对二阶导数界积分两次并沿圆周平均，得到
$$
\frac{3\pi R^3 h^2|\beta_*^2-\beta^2|}{8vF_{\max}^3}
\le|\Delta\tau_v|\le
\frac{3\pi R^3 h^2|\beta_*^2-\beta^2|}{8vF_{\min}^3}.
$$
在两个实测速率处钟差可靠地异号，就把 $\beta_*$ 夹在两者之间。
