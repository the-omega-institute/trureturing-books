# 全平面 Hopf 匹配的带符号四元数角度下确界

对每个实观测平面及每个固定的原生对跖右因子类，不可变源文献 [S] 的“Relaxed lifts: the sharp signed-quaternion arc threshold”一节中式 (6) 的下界，都是精确全平面匹配的下确界。对任意严格的角度余量，每个类只需一张固定的 711 行原始表，就能在有限完整状态高度实现精确匹配。等号成立具有算术判据：将单位法向量定向为 $n\cdot\sigma\ge0$ 后，当且仅当 $n-\sigma$ 具有非零有理方向，才可在有限高度达到该界。这回答了 [S] 式 (7) 之后留下的问题，涵盖了不存在有理法向量的平面。证明通过有限二阶矩分解从有理初始载荷得到精确匹配。载荷及其高度随平面和余量变化。

## 模型、冻结输入与定理

将纯虚四元数与 $\mathbb R^3$ 等同。固定符号三元组 $\sigma\in\{-1,1\}^3$，代表类 $\{\sigma,-\sigma\}$，并令观测平面为 $P=n^\perp$，其中 $\|n\|=1$。选择 $n$ 的符号，使

$$
b=n\cdot\sigma\ge0,\qquad
\nu_*(b)=\frac{(b-1)^2}{4(2-b)},\qquad
\alpha_*(b)=\arccos(-\nu_*(b)). \tag{1}
$$

因此 $0\le b\le\sqrt3$。称非零向量具有**有理方向**，若它是某个非零 $\mathbb Q^3$ 向量的实数倍。称平面为有理平面，若其法向量具有有理方向。单位法向量仍可能是无理向量。

原始行先作用 $I$ 或 $V\mapsto\ell V\bar r$，再乘以一个正有理比例，其中 $\ell=(1+\alpha)/2$、$r=(1+\tau)/2$、$\alpha\in\{-1,1\}^3$，且 $\tau\in\{\sigma,-\sigma\}$。输出首次成为整数向量的那一行执行。完整整数状态包含相位标签，其欧氏范数就是高度。平稳律以允许的实数概率混合完整状态的首次返回周期，每个周期至多为 41，并在该周期各相位上均匀分布。本文只放宽带符号重叠非负这一条件。特别地，

$$
x_t=V_t/\|V_t\|,\qquad
c_{t,s}=\langle x_t,x_{t+s}\rangle,\qquad
H_u(x)=xu\bar x
$$

始终使用实际的带符号代表元。记

$$
d_s=\mathbb E(1-c_{t,s}),\qquad
d_s^u=\mathbb E\bigl(1-\langle H_u(x_t),H_u(x_{t+s})\rangle\bigr).
$$

保留 [S, “Model and prerequisites”及“Exact replay and scope”] 中的下列冻结输入。其固定版本来源为 [K]、[M] 和 [L]：

1. 在 $\mathcal I=[0.059999999,0.060000001]$ 上，带符号目标为

   $$
   d_s(T)=1-\frac{K(sT/41)}{K(0)},\qquad 1\le s\le23,
   $$

   使用相同的带符号核，且 $K(0)>0$。特别地，$d_1(T)>0$。
2. 23 个非常数二进制掩码的长度满足 $p_j\le41$、$\sum_jp_j=710$。令 $D$ 为其循环不匹配矩阵，则精确量 $\mu(T)=D^{-1}d(T)$ 在整个 $\mathcal I$ 上满足 $DD^{-1}=I$、$\mu_j(T)>0$ 及 $\sum_j\mu_j(T)<9/10$。这些是继承的向外取整有理区间结论，并非只在区间中点计算的概率。原有局部核范围 $23T/41<1/20<\log2$ 仍然适用。
3. [S] 与 [L] 的第一套标签布局为这些掩码相位分配了 710 个全局互异的正标签 $q_{j,t}\ge2$，最大为 725。每对循环相邻标签互素，包括周期首尾的相邻标签。该布局固定不变。

以上是本推广所用的数值与掩码前提。继承的角度下界来自 [S, 式 (5)–(6)]。重述该证明可以确定等号条件。[S] 中另一个针对参考平面的高度下界不参与本文论证。

::: {.theorem #thm-ou-native-hopf-lift-infimum title="全平面 Hopf 匹配的带符号四元数角度下确界" status="written-proof" proof="pf-ou-native-hopf-lift-infimum" repository="https://github.com/the-omega-institute/trureturing-books" source="Model, frozen inputs, and theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4623"}

存在一张恰有 711 行的原始表 $\mathcal T_\sigma$，它只依赖固定的类、冻结掩码和标签，且满足下列性质。

对每个实平面 $P=n^\perp$ 及每个 $\delta>0$，可在 $\mathcal T_\sigma$ 上选取有限多个整数初始载荷，并给出一个与 $T\in\mathcal I$ 无关的有限完整状态高度界，使每个跨度对应一个平稳律 $\lambda_T$，满足

$$
d_s^{\lambda_T}=d_s(T)=d_s^{u,\lambda_T}
\quad(1\le s\le23,\ u\in P,\ \|u\|=1),
\qquad
\max_{1\le s\le23}\operatorname*{ess\,sup}_{\lambda_T}
\arccos c_{t,s}<\alpha_*(b)+\delta. \tag{2}
$$

角度不等式对 $T$ 一致成立。即使允许使用该类中的任意原始表，在所有容许的有限高度精确匹配中，这个最大角度的下确界仍为 $\alpha_*(b)$。若先对 $T\in\mathcal I$ 取上确界，再对平稳律族取下确界，结果也相同。

当且仅当 $n-\sigma$ 具有有理方向时，该下确界能在有限高度达到。此时，同一张表 $\mathcal T_\sigma$ 在所有采样滞后及整个 $\mathcal I$ 上同时达到它。$b=0$ 时永远不可达到。$b=1$ 时判据恰为 $n$ 是有理向量。$b=\sqrt3$ 时总可达到。将 $(n,\sigma)$ 同时替换为 $(-n,-\sigma)$ 不改变判据。$b=0$ 时，$n$ 的两种定向都不可达到。

:::

::: {.proof #pf-ou-native-hopf-lift-infimum}

## 下界及其等号条件

对一对原生相邻状态写 $\bar xy=c+w$。正的行比例在归一化后消去。由 $(c+w)r=\bar x\ell x$ 的实部得到

$$
w\cdot(\pm\sigma)=c-1,\qquad
1-\langle H_u(x),H_u(y)\rangle
=2\bigl(1-c^2-(u\cdot w)^2\bigr). \tag{3}
$$

恒等步骤的 $c=1$。对每个有非零损失的状态对，若其右符号为 $-\sigma$，可在矩论证中将 $w$ 换成 $-w$。$c$ 和 $ww^{\mathsf T}$ 在这一步保持不变。所以整个矩论证可统一使用 $w\cdot\sigma=c-1$。该恒等式排除了 $c=-1$。

固定一个跨度，以 $(1-c)/d_1$ 对相邻状态对重新加权。由于 $d_1>0$，这给出一个概率测度。这一矩论证中的期望均相对于该测度。定义

$$
k=\mathbb E c,\qquad
M=\mathbb E\frac{ww^{\mathsf T}}{1-c}.
$$

则

$$
M\succeq0,\quad \operatorname{tr}M=1+k,\quad
\sigma^{\mathsf T}M\sigma=1-k,\quad
\frac{d_1^u}{d_1}=2(1+k-u^{\mathsf T}Mu).
$$

对 $P$ 中每条单位轴精确匹配，再取迹，令 $\nu=-k$，得到

$$
M|_P=(1/2-\nu)I_P,\qquad
n^{\mathsf T}Mn=\nu,\qquad
\sigma^{\mathsf T}M\sigma=1+\nu,\qquad
0\le\nu\le1/2. \tag{4}
$$

这里 $M|_P$ 表示对 $P$ 的压缩，并不声称 $P$ 是不变子空间。记 $s=b^2$、$A=3-s$、$a=\sigma-bn$。(4) 的最后一个不变量给出

$$
2b\,a^{\mathsf T}Mn=h(\nu),\qquad
h(\nu)=\frac{s-1}{2}+(4-2s)\nu.
$$

半正定性推出

$$
h(\nu)^2\le4sA(1/2-\nu)\nu,
\qquad
f_b(\nu):=(16-4s)\nu^2-4\nu+(s-1)^2/4\le0. \tag{5}
$$

这一展开在两个端点也成立。判别式为 $4s(3-s)^2$，较小根就是 (1) 中的 $\nu_*(b)$。于是 $\mathbb E c=-\nu\le-\nu_*$，因此仅在滞后一处，最大采样带符号角度就至少为 $\alpha_*$。若达到该界，则每个采样状态对都满足 $c\ge-\nu_*$，加权均值迫使

$$
\nu=\nu_*,\qquad c=-\nu_*
\quad\text{对每个有非零损失的相邻状态对成立}. \tag{6}
$$

现在确定 (6) 中可能出现的方向。设 $0<b<\sqrt3$。在正交标准基

$$
e=a/\sqrt A,\qquad f=(n\times a)/\sqrt A,\qquad n
$$

下，(4) 将对角元固定为 $d,d,\nu_*$，其中 $d=1/2-\nu_*>0$，并固定 $M_{ef}=0$ 及 $M_{en}=h(\nu_*)/(2b\sqrt A)$。(5) 的等号使 $e,n$ 子块奇异。对半正定矩阵，二次型为零的向量必在其核内。该子块的核向量具有非零 $n$ 分量，故还必须有 $M_{fn}=0$。当 $b=1$、$\nu_*=0$ 时，这也可由 $Mn=0$ 直接得到。因此整个矩阵唯一确定。

令

$$
v=n-\sigma,\qquad C=\frac{3-b}{4(2-b)},\qquad
w_\pm=C\bigl(v\pm n\times\sigma\bigr)
       =C\bigl(v\pm v\times\sigma\bigr). \tag{7}
$$

恒等式

$$
1+\nu_* =\frac{(3-b)^2}{4(2-b)},\qquad
d=\frac{3-b^2}{4(2-b)}
$$

给出 $w_\pm\cdot\sigma=-1-\nu_*$ 及 $\|w_\pm\|^2=1-\nu_*^2$。这里使用了 $v\perp n\times\sigma$、$\|v\|^2=4-2b$ 和 $\|n\times\sigma\|^2=A$。在这两个向量上赋相等质量，得到

$$
M_0=\frac{w_+w_+^{\mathsf T}+w_-w_-^{\mathsf T}}{2(1+\nu_*)},
\qquad
M_0|_P=dI_P,\qquad n^{\mathsf T}M_0n=\nu_*. \tag{8}
$$

平面恒等式使用 $aa^{\mathsf T}+(n\times a)(n\times a)^{\mathsf T}=A\Pi_P$，其中 $\Pi_P=I-nn^{\mathsf T}$。法向恒等式就是 $C^2(1-b)^2/(1+\nu_*)=\nu_*$。故 $M=M_0$，其像为 $\operatorname{span}\{v,n\times\sigma\}$。每个有非零损失的 $w$ 必位于该像内，因为正矩阵期望的某方向二次型为零，会迫使该方向分量几乎处处为零。在此像内，符号恒等式将 $v$ 的系数固定为 $C$，范数恒等式则只留下 (7) 中的两个选择。两者均有非零 $e$ 分量，而非零 $f$ 分量互为相反数。因此 $M_{ef}=0$ 迫使二者的加权质量相等。这证明：经过前述符号定向后，两接触点都必须出现，且没有其他可能。

整数原生状态的每个相邻相对四元数都是有理的：

$$
c+w=\frac{\bar V\,G(V)}{\|V\|^2},
$$

因为 $G$ 的矩阵元有理，正的行比例又已消去。因此，在 $0<b<\sqrt3$ 时有限达到该界，迫使 (7) 中的两个向量都有理。其和 $2Cv$ 是非零有理向量，故 $n-\sigma$ 具有有理方向。

反之，设 $v=\lambda m$，其中 $0\ne m\in\mathbb Q^3$。由于 $\sigma\cdot v=b-3$ 且 $\|v\|^2=2(2-b)$，有

$$
Cv=-\frac{(\sigma\cdot m)m}{2\|m\|^2}\in\mathbb Q^3,
\qquad
1+\nu_* =\frac{(\sigma\cdot m)^2}{2\|m\|^2}\in\mathbb Q. \tag{9}
$$

于是 $q_\pm=-\nu_*+w_\pm$ 都是有理单位四元数。下文构造用同一张表实现它们，并赋损失权重 $1/2,1/2$。(3) 与 (8) 就在极限角度处给出精确全平面匹配。

当 $b=0$ 时，(5) 迫使 $\nu_*=1/8$。等号需要一个有理 $w$，满足 $w\cdot\sigma=-9/8$、$\|w\|^2=63/64$。于是

$$
z=\frac{w+3\sigma/8}{3/4}
$$

将是垂直于 $\sigma$ 的有理单位向量。然而这样的向量不存在。通过改变坐标符号，可归约到 $\sigma=(1,1,1)$。清除分母后，写 $z=(a,b,-a-b)/d$，其中 $\gcd(a,b,d)=1$，且

$$
d^2=2(a^2+ab+b^2).
$$

首先 $d$ 为偶数。再模二计算，迫使 $a,b$ 都为偶数，矛盾。此外，若 $v=\lambda m$，则 $\lambda=-3/(\sigma\cdot m)\in\mathbb Q$，从而 $n$ 恰成为这种不存在的有理单位向量。所以 $b=0$ 时，等号与有理方向条件同时失败。

当 $b=1$ 时，$\nu_*=0$，且由 $\sigma\cdot v=-2$ 可知，$v$ 具有有理方向等价于 $n\in\mathbb Q^3$。当 $b=\sqrt3$ 时，$n=\sigma/\sqrt3$、$v\parallel\sigma$、$\nu_*=1/2$。单个有理四元数 $q=-r=-1/2-\sigma/2$ 的矩为 $M=nn^{\mathsf T}/2$，达到等号。下文给出其固定字母的整数提升。至此，达到性断言的所有边界情形均已覆盖。

## 任意严格余量下的精确有限有理混合

以下初等矩事实给出精确性，而不只是近似匹配的极限。记

$$
\mathcal H=\{t\in\mathbb R^3:\sigma\cdot t=-1\}.
$$

**有限矩事实。** 若 $Q\succ0$、$\sigma^{\mathsf T}Q\sigma=1$，且 $L<\operatorname{tr}Q<U$，则存在有限分解

$$
Q=\sum_i\theta_i t_it_i^{\mathsf T},\qquad
\sum_i\theta_i=1,\quad\theta_i>0,\quad
t_i\in\mathcal H\cap\mathbb Q^3,\quad L<\|t_i\|^2<U \tag{10}
$$

权重允许是实数。

证明时先固定 $R^2=\operatorname{tr}Q$，允许 $t_i$ 为实向量，且位于 $\|t\|^2=R^2$ 上。每个迹为 $R^2$、满足 $\sigma^{\mathsf T}Q\sigma=1$ 的半正定矩阵，都可以分解为满足相同约束的秩一矩阵。有限降秩证明如下。若当前秩 $r\ge2$，则支撑于其像空间上的对称矩阵空间维数为 $r(r+1)/2>2$。因此可选非零扰动 $B$，满足 $\operatorname{tr}B=\sigma^{\mathsf T}B\sigma=0$。由于迹为零，$B$ 不定。沿两个方向移动到半正定性即将失效的端点，可将原矩阵写成两个更低秩矩阵的凸组合，并保持两个约束。重复这一过程，最终到达秩一矩阵。将每个末端矩阵写成 $tt^{\mathsf T}$，选择 $t$ 的符号使 $\sigma\cdot t=-1$，则 $\|t\|^2=R^2$。

同样的论证适用于给定 $Q$ 在五维仿射空间 $\sigma^{\mathsf T}Q\sigma=1$ 内的一个小邻域：正定性与严格的迹界在该邻域保持成立。因此，$Q$ 位于所有满足 $t\in\mathcal H$、$L<\|t\|^2<U$ 的实矩阵 $tt^{\mathsf T}$ 所成凸包的相对内部。有理点在有理仿射平面 $\mathcal H$ 的这个开子集中稠密。为了得到对有理原子凸包的精确归属，先在上述邻域中选取包围 $Q$ 的小五维单纯形，将其六个顶点分别作有限实分解，再用同一开集中的有理点逼近这有限多个原子。扰动充分小时，$Q$ 对此单纯形的重心坐标仍严格为正。合并这些有限凸组合，并删去零权重，便得到 (10)。这证明了所需矩的精确分解，没有将它替换为近似矩。

现在将此事实用于负的标量重叠。若 $b=\sqrt3$，等号构造已满足任意余量，故只需考虑 $b<\sqrt3$。给定 $\delta>0$，选择 $\eta>0$，使

$$
\nu_*+\eta<1/2,\qquad
\arccos(-\nu_*-\eta)<\alpha_*+\delta.
$$

对 $0<b<\sqrt3$，令 $\nu^+$ 为 (5) 的较大根，并选

$$
\nu_*<\nu<\min\{\nu^+,\nu_*+\eta,1/2\}.
$$

此时两根互异，因此该区间非空。在前述基 $e,f,n$ 下定义

$$
M=\begin{pmatrix}
1/2-\nu&0&h(\nu)/(2b\sqrt A)\\
0&1/2-\nu&0\\
h(\nu)/(2b\sqrt A)&0&\nu
\end{pmatrix}. \tag{11}
$$

其 $e,n$ 子块行列式为 $-f_b(\nu)/(4b^2A)>0$，所以 $M\succ0$。直接代入可验证 (4) 的全部不变量。对 $b=0$，改取

$$
\nu=1/8,\qquad M=(3/8)\Pi_P+(1/8)nn^{\mathsf T}.
$$

这个矩阵正定，且因 $\sigma\in P$ 而满足 (4)。两种情形都有 $0<\nu<\nu_*+\eta$。令

$$
Q=\frac{M}{1+\nu},\qquad
R^2=\operatorname{tr}Q=\frac{1-\nu}{1+\nu},\qquad
L=\frac{1-\nu_*-\eta}{1+\nu_*+\eta},\qquad U=1.
$$

于是 $Q\succ0$、$\sigma^{\mathsf T}Q\sigma=1$，且 $L<R^2<1$，故可应用 (10)。定义有理单位四元数与正的损失权重

$$
c_i=\frac{\|t_i\|^2-1}{1+\|t_i\|^2},\qquad
w_i=\frac{2t_i}{1+\|t_i\|^2},\qquad
q_i=c_i+w_i,\qquad
\beta_i=\frac{\theta_i(1+\|t_i\|^2)}{1+R^2}. \tag{12}
$$

它们满足 $w_i\cdot\sigma=c_i-1$、$\sum_i\beta_i=1$，且

$$
-\nu_*-\eta<c_i<0.
$$

Hopf 不匹配损失除以带符号不匹配损失，得到二次型

$$
F_i|_P=\frac{4}{1+\|t_i\|^2}
\bigl(\|t_i\|^2 I_P-(t_it_i^{\mathsf T})|_P\bigr).
$$

这里有一个精确而非渐近的恒等式：

$$
\sum_i\beta_iF_i|_P
=\frac4{1+R^2}(R^2I_P-Q|_P)
=I_P. \tag{13}
$$

最后一步使用 $Q|_P=(1/2-\nu)I_P/(1+\nu)$ 以及 $1+R^2=2/(1+\nu)$。所以这个有限有理载荷混合具有所需平面读数，且每次不匹配的角度都严格小于 $\alpha_*+\delta$。下面的构造将在所有冻结滞后上保持此精确恒等式。

## 一张固定原始表与每个跨度的一个平稳律

一次性固定

$$
r=(1+\sigma)/2,\qquad G(X)=rX\bar r.
$$

这个原始字母的左右符号均为 $\sigma$，其逆的左右符号均为 $-\sigma$，仍在同一对跖类内。它保持实部坐标不变。在纯虚坐标上的矩阵是

$$
R_\sigma=\frac{-I+\sigma\sigma^{\mathsf T}+[\sigma]_\times}{2},
\qquad [\sigma]_\times v=\sigma\times v.
$$

其所有元素均为整数：对角元为零，非对角元是两个符号之和或之差的一半。由于矩阵正交，它是带符号坐标置换。因此对每个符号三元组，$G,G^{-1},I$ 都保持整数向量的本原性。

每个满足 $w\cdot\sigma=c-1$ 的有理单位四元数 $q=c+w$，都可用同一个 $G$ 作有理提升。写 $qr=1/2+U$，并令 $L=\sigma/2$。符号恒等式给出了这里的实部，且 $\|U\|=\|L\|=\sqrt3/2$。若 $X=L+U\ne0$，则由 $L^2=U^2$ 得到 $LX=XU$。若 $L+U=0$，选择任意非零的有理纯虚 $X\perp L$，仍有 $LX=XU$。因此

$$
rX=Xqr,\qquad Y=Xq=rX\bar r=G(X).
$$

清除 $X$ 的分母，再除去其整数坐标的最大公约数。由于 $G$ 是整数带符号置换，所得 $X,Y=G(X)$ 都是本原整数载荷、范数相等，且相对四元数为 $q$。这同时实现了 (12)、接触点 (7) 以及端点 $q=-r$。在该端点，可取与 $\sigma$ 垂直的本原纯虚向量 $X=(0,\sigma_2,-\sigma_1,0)$。

对每个冻结掩码相位，设源标签为 $q$、后继标签为 $q'$、当前位为 $a\in\{0,1\}$、下一位为 $a'$，放入行

$$
V\longmapsto(q'/q)G^{a'-a}(V).
$$

将这 710 行按源标签递减排序，最后添加无缩放的恒等保持行。这就是所需表 $\mathcal T_\sigma$。其行、比例和顺序都不依赖平面、余量、初始载荷或跨度。

对本原载荷 $V$，源标签为 $q$、后继标签为 $q'$ 的行在 $tV$ 上通过整数检验，当且仅当 $q\mid tq'$，因为其字母保持本原性。相邻标签互素使这等价于 $q\mid t$。在预定标签 $t$ 之前的每一行均有 $q>t$，故不能通过。预定行通过，并映到正确的后继带标签载荷。对单位保持状态，所有带地址行均失败。这就同时证明了每个载荷实际的首次通过语义。

对初始载荷对 $(X_i,Y_i)$，完整相位状态按掩码位取 $q_{j,t}X_i$ 或 $q_{j,t}Y_i$。其坐标最大公约数恰为标签。因此不同标签不能给出相同完整状态，即使去掉标签后的字有更短周期也一样。合并重复的 $q_i$ 后，在同一标签处可让不同载荷对应的状态互异：若 $X_i$ 相等，其 $q_i$ 也相等，而 $G$ 又是单射。因此完整状态的首次返回周期恰为 $p_j\le41$。单位保持状态与这些状态分离。所有完整状态的高度至多为

$$
725\max_i\|X_i\|, \tag{14}
$$

其中已计入相位标签。由于载荷只有有限多个，该界有限，且与跨度无关。

对掩码 $j$ 和载荷 $i$，赋予整个周期的概率

$$
m_{j,i}(T)=\mu_j(T)\frac{\beta_i}{1-c_i}, \tag{15}
$$

在其完整相位上均匀分布，并将剩余概率赋给保持状态。严格余量构造中 $c_i<0$。等号构造中 $c_i=-\nu_*\le0$。故

$$
\sum_{j,i}m_{j,i}(T)
\le\sum_j\mu_j(T)<9/10.
$$

这些都是允许的实数概率。每个跨度由此得到一个平稳律，同一载荷混合用于每个掩码与每个滞后。掩码位匹配时，两种损失均为零。无论不匹配的顺序如何，带符号损失为 $1-c_i$，角度为 $\arccos c_i$，Hopf 损失为 $(1-c_i)F_i(u)$。正标签不改变任何归一化读数。因此对所有 $1\le s\le23$ 同时有

$$
d_s^{\lambda_T}=\sum_jD_{s,j}\mu_j(T)\sum_i\beta_i=d_s(T),
\qquad
d_s^{u,\lambda_T}=\sum_jD_{s,j}\mu_j(T)\sum_i\beta_iF_i(u)=d_s(T).
$$

这里使用 (13)，等号情形则使用 (8) 与 (3)。其余采样状态对均有 $c=1$。这证明了 (2)、一致的有限高度断言，以及等号判据的充分性。结合下界，两个下确界断言也随之成立。实数权重是模型允许的平稳概率。行比例为有理数，初始载荷为整数。

## 一个不存在有理法向量但能达到下界的平面

取 $\sigma=(1,1,1)$，令

$$
n=\frac{(4+\sqrt7,-1+2\sqrt7,-1+2\sqrt7)}9.
$$

则 $\|n\|=1$、$b=(2+5\sqrt7)/9$、$\nu_*=7/18$。这个平面确实不是有理平面：$n_2/n_1=\sqrt7-2\notin\mathbb Q$，故不存在非零有理法向量。然而

$$
n-\sigma=\frac{\sqrt7-5}{9}(1,2,2)
$$

具有有理方向。公式 (7) 给出

$$
w_+=(-5/18,-5/6,-5/18),\qquad
w_-=(-5/18,-5/18,-5/6).
$$

对固定共轭字母 $G(a,b,c,d)=(a,d,b,c)$，可取整数提升

$$
(0,-1,-1,4)\longmapsto(0,4,-1,-1),\qquad
(0,4,-1,-1)\longmapsto(0,-1,4,-1).
$$

两对载荷均本原、范数平方均为 18，相对四元数的实部均为 $-7/18$，虚部正是上述向量。相等的损失权重给出 (8)。每个掩码上，两对载荷各自的周期概率为 $9\mu_j(T)/25$。因此同一张 711 行表在整个窗口上达到 $\arccos(-7/18)$，完整高度为 $725\sqrt{18}$。

作为比较，在有理平面上，本判据恰好化为 [S] 中的达到范围：单位法向量有理，或者 $P=\sigma^\perp$。事实上，写 $n=t m$，其中 $m\in\mathbb Q^3\setminus\{0\}$。若 $n-\sigma=\lambda v$ 具有有理方向，且 $m\not\parallel\sigma$，则 $tm-\lambda v=\sigma$ 是列向量线性无关的有理线性方程组，故 $t,\lambda$ 为有理数，从而 $n$ 有理。若 $m\parallel\sigma$，就是 $b=\sqrt3$ 的端点。因此，上述无理平面实例扩展了先前分类。不能达到等号的有理平面，包括 $b=0$，如今在任意严格余量下也都有精确的有限高度匹配。

:::

## 不可变来源与依赖

- **[S]** 源代码仓库 [`the-omega-institute/trureturing-experiments`，不可变修订 `5708d75c01df4002a4f80e2142a69956b68b3607`](https://github.com/the-omega-institute/trureturing-experiments/tree/5708d75c01df4002a4f80e2142a69956b68b3607)，文档 **“Right-factor classes for whole-plane Hopf matching”**，其中 **“Model and prerequisites”**、**“Relaxed lifts: the sharp signed-quaternion arc threshold”** 一节的式 (5)–(7) 及式 (7) 之后的开放问题，以及 **“Exact replay and scope”**。配套 `verify.py`，特别是 `PINS` 与第一套布局的回放。
- **[L]** 同一仓库，修订 `5664437eebe16c59f6914798a94287f68f7400b9`，[`experiments/omega-native-hopf-same-height/README.md` 的“The finite observation model”与“A smaller exact witness with composite tags”](https://github.com/the-omega-institute/trureturing-experiments/blob/5664437eebe16c59f6914798a94287f68f7400b9/experiments/omega-native-hopf-same-height/README.md#the-finite-observation-model)，及[其 `verify.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/5664437eebe16c59f6914798a94287f68f7400b9/experiments/omega-native-hopf-same-height/verify.py)，在 [S] 中以 `verify_same_height.py` 导入。这些文件提供第一套标签布局以及 [S] 使用的区间权重前提。
- **[M]** 同一仓库，修订 `013bdf7af07e95b0369b610e67f7bd1b57114bf3`，[`experiments/omega-native-cap41-signed-hopf-match/hopf24-masks.json`](https://github.com/the-omega-institute/trureturing-experiments/blob/013bdf7af07e95b0369b610e67f7bd1b57114bf3/experiments/omega-native-cap41-signed-hopf-match/hopf24-masks.json)。掩码字节以及两个导入的验证器、运行时文件，均由 [S, `verify.py`, `PINS`] 以摘要固定。
- **[K]** 带符号核：[`the-omega-institute/trureturing`，修订 `8e1644d356dc1d98fd9242d515babf316b3d4c58`，`D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelLocalPositivity.lean`，第 80 行起](https://github.com/the-omega-institute/trureturing/blob/8e1644d356dc1d98fd9242d515babf316b3d4c58/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelLocalPositivity.lean#L80)。区间实现见[`trureturing-experiments`，修订 `c4c298bb2df6f48e01685e8b4cbe3e3cdd543df1`，`experiments/omega-native-stationary-cap41/stationary-cap41-native.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/c4c298bb2df6f48e01685e8b4cbe3e3cdd543df1/experiments/omega-native-stationary-cap41/stationary-cap41-native.py)，其中包括运行时常数 `M=K(0)` 与局部带符号目标公式。
