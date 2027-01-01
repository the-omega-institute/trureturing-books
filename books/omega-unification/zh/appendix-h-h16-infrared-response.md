# 十六槽壁的红外外源希格斯响应 {#sec-ou-apph-h16-infrared-response}

**未经修改、希格斯源为零的 H.6 相互作用壁**，对缓慢变化的外源希格斯场产生怎样的二次响应？其首项质量为负，时间动能权重为正，空间对齐首项也为正；轻子与夸克通道的系数不同。同一个未配对真空的**方格能量为正**，因此 **Wilson 刚度为负**。正的希格斯输运并未使联合诱导的规范–希格斯模型成为健康理论。下文在给定模型内给出完整书面证明（`MODEL / ARGUED`），没有 Lean 验证。证明先分解相互作用配对的精确能量通道，再计算两跳反常收缩，最后在开盒上控制响应及其导数，随后取体相极限。

包含源归一化的主要公式为

$$
\begin{split}
M_\ell&=|y_\nu|^2+|y_e|^2,\qquad
M_q=3(|y_u|^2+|y_d|^2),\quad m_1=M_\ell+M_q,\\
\epsilon&=g e_0,\quad e_0=\sqrt{B/2},\quad B=56435097600,\quad
\Delta=g\sqrt B(\sqrt2-1),\quad
\alpha=\epsilon/\Delta=1+1/\sqrt2,\\
a_H(t)&=-\frac{2}{\epsilon}
 \left(\frac85M_\ell+\frac{20}{17}M_q\right)+O(t^2),\\
Z_\tau(t)&=\frac{2}{\epsilon^3}
 \left(\frac{332}{125}M_\ell+\frac{6828}{4913}M_q\right)+O(t^2),\\
J_H(t)&=\frac{t^2}{\epsilon^3}
 \left(\frac{8857}{1600}M_\ell+
 \frac{477409}{166464}M_q\right)+O(t^4).
\end{split}
\tag{1}
$$

作用量约定为归一化的**普通**时间有序物质迹的负对数。因此 $J_H>0$ 是 $\sum_{x,i}|\phi_x-W(U_{x,i})\phi_{x+i}|^2$ 的系数。第 7 节把 (1) 中每个 $O(\cdot)$ 替换为与体积无关的界；证明体相响应在整个允许窗口 $|t|/\Delta\le1/7680$ 内存在且可微，并在下列非零子窗口内以显式相对误差确定三个符号：

$$
0<|t|\le 2^{-46}\Delta.
\tag{2}
$$

(2) 中的小常数是证明所用的充分界，并非拟合尺度，也不表示符号成立的最大区域。在 $t=0$ 且 $m_1>0$ 时，质量与时间系数的符号仍为严格不等式，空间输运则恰为零。

## 1. 精确模型、探针与极限次序 {#sec-ou-h16-ir-law}

模型取自[谱希格斯附录的 H.6.1–H.6.3][H6]；源谱隙与未配对方格计算见[第七章 §7.3.4][Ch7]，占据块与支撑块证明见[附录 A][A]。这些原始引用均对应版本 `9cb78a256660f0bd80f0ea5c714223d8ff272743`。Pauli/CAR 约定、十六次张量及相互作用均保持不变。

对每个非空开矩形盒 $\Lambda\subset\mathbb Z^3$（允许边长为一），Hilbert 空间是 $32|\Lambda|$ 个模式上的有限外代数。格点按字典序排列，内部槽依次为

$$
(Q,u^c,d^c,L_{\rm lep},e^c,\nu^c),\qquad (6,3,3,2,1,1),
$$

再按自旋 $0,1$ 排列。$u^c$ 的像依次为 $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$，故第二个像相对于递增外积 $e_1\wedge e_3$ 带负号。轻子映射为 $v\mapsto\varepsilon v$，其中 $\varepsilon=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$，$\varepsilon_{01}=1$。自旋上的 $\varepsilon_{\rm spin}$ 是同一个矩阵，与激发能量 $\epsilon$ 不同。这些约定给出的正是 H.6.1 的映射 $P$，并未换用另一种识别。

取 $K_6=36,K_2=1$，定义同一个张量

$$
T_m(s)=\mathbf1_{|s|=m}K_m(-1)^r r!(m-r)!,\quad
r=\sum_{i=1}^m s_i,
\quad
A=\sum_s T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16})
\prod_{i=1}^{16}c_{i,s_i}^\dagger .
\tag{3}
$$

(3) 的乘积按槽的递增次序排列。记 $H_{16}=-g(A+A^\dagger)$，其中 $g>0$。Majorana 输入恒为零。对 $\phi\in\mathbb C^2$，定义

$$
\begin{split}
X(\phi)&=(\varepsilon\bar\phi,\phi)\operatorname{diag}(y_\nu,y_e)
\ \oplus\ ((\varepsilon\bar\phi,\phi)\operatorname{diag}(y_u,y_d)\otimes I_3),\\
S(\phi)&=\begin{pmatrix}0&X(\phi)\\X(\phi)^T&0\end{pmatrix},\quad
D(\phi)=(PS(\phi)P^T)\otimes\varepsilon_{\rm spin},\\
F^\dagger(\phi)&=\tfrac12\sum_{ij}D_{ij}(\phi)c_i^\dagger c_j^\dagger,
\quad O(\phi)=F^\dagger(\phi)+F(\phi).
\end{split}
\tag{4}
$$

特别地，一个跨槽矩阵元乘以 $c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger$；它作用于空真空所得向量的范数平方为**二**。顶点中没有 $1/\sqrt2$。保留酉映射 $P$、(4) 中的转置及自旋交替矩阵。配对内积为 $\langle D,E\rangle_2=\frac12\operatorname{tr}D^\dagger E$。

每条边只计一次，取 $y=x+\hat i$，$U_{xy}$ 表示**从 $y$ 到 $x$** 的输运。令 $L=R_{16}\otimes I_2$，则

$$
H[U,\phi]=\sum_x(H_{16,x}+O_x(\phi_x))+
t\sum_{xy}\{c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x\}.
\tag{5}
$$

所有算子的定义域均为整个有限 Hilbert 空间；它们有界且为偶算子。物理探针及实数 $t$ 下，(5) 自伴。取格距为一且 $\hbar=1$。一种相容的量纲约定是令 $\phi$ 无量纲，$y,g,t,\Delta,\epsilon$ 具有能量量纲；此时 $a_H,J_H$ 具有能量量纲，$Z_\tau$ 具有能量倒数量纲。也可把能量单位放入 $\phi$，令 Yukawa 耦合无量纲。固定的要求是 $y\phi$ 为能量，配对换算系数为一。格距为 $a_{\rm lat}$ 时，空间连续系数为 $a_{\rm lat}^2J_H$；能量密度还需除以格胞体积。这里不推导格距或绝对能量标定。

计算响应前即固定探针：对每个 $a=\nu,e,u,d$，取 $y_a=1$，其他 Yukawa 耦合均为零，并分别使用四个实单位极化

$$
(1,0),\quad(i,0),\quad(0,1),\quad(0,i).
\tag{6}
$$

“单位”指选定的配对能量单位。夸克探针有三个相同的颜色副本，故 $m_1=3$；轻子探针则有 $m_1=1$。一般 Yukawa 耦合由代数恢复，不作拟合，也不在看到符号后选择极化。

对时间支撑紧致的实源历史，或长度为 $\beta$ 的圆周上的周期历史，定义

$$
\begin{split}
Z_{\Lambda,\beta}[U,\phi]&=2^{-32|\Lambda|}
\operatorname{Tr}\,\mathcal T\exp[-\int_0^\beta H[U(\tau),\phi(\tau)]\,d\tau],\\
\mathcal S_{\Lambda,\beta}[U,\phi]&=-\log
\frac{Z_{\Lambda,\beta}[U,\phi]}{Z_{\Lambda,\beta}[U,0]}.
\end{split}
\tag{7}
$$

对数取通过零源的解析分支。静态背景下迹为正；带时间输运的一般时间有序乘积的迹未必为正，这里不假定其正性。离散向前时间输运严格采用 H.6.4 的约定 $v_{j,x}:j\to j+1$，通过 $\Gamma(\bigoplus_xL(v_{j,x}))$ 插入，变换为 $v_j\mapsto k_{j+1}v_jk_j^{-1}$。协变时间差分是出射标架中的 $(\phi_{j+1,x}-W(v_{j,x})\phi_{j,x})/\delta$；其极限定义本页的 $D_\tau\phi$。不插入宇称的普通循环闭合在连续时间极限给出 (7)。因子 $2^{-32|\Lambda|}$ 在比值中消去。

在 (7) 中先于**固定盒**取 $\beta\to\infty$。对紧支撑插入，这给出归一化连通基态响应；对周期单频探针，则给出单位时间作用量。之后才取内部点的体相极限，或增长矩形上的每格点能量／作用量极限。低频与动量导数在第 6 节证明的一致全纯邻域中求取，不与空间连续极限或动力学规范场积分交换。

## 2. 完整二次响应及其精确谱公式 {#sec-ou-h16-ir-spectrum}

::: {.theorem #thm-ou-apph-h16-infrared-response title="红外外源希格斯响应" status="written-proof" proof="pf-ou-apph-h16-infrared-response" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Infrared external-Higgs response on the sixteen-slot wall, sections 1-9, equations (1)-(47a)" request="https://github.com/the-omega-institute/trureturing-requests/issues/4752"}
对任意非空有限开矩形盒，采用上述模型、探针、普通源迹及极限次序。设 $g>0$，Majorana 项为零，$t$ 为实数且 $|t|/\Delta\le1/7680$。任意固定物理链路下，零源基态简单且有谱隙，二次响应为 (8)–(9)、(11)，零跳跃精确符号为 (19)。对固定相容无限背景，局部核与局部基态具有体相极限。平坦链路下，标量分解 (13)、谱矩 (13a)、首项系数 (1) 及微分体相响应在三个方向均穷竭的矩形序列上成立。系数与导数余项由 (42)–(45) 及 (43) 给出。对 $m_1>0$ 和 $0<|t|\le2^{-46}\Delta$，平坦体相系数满足 $a_H<0$、$Z_\tau>0$、$J_H>0$；$t=0$ 时前两个符号仍严格成立，而 $J_H=0$。时间谱矩阵在整个允许窗口内非负。同一真空的四阶方格系数为 (46)，对应负的 Wilson 刚度。对 $m_1>0$ 及非零的允许 $t$，(47) 的第一个比值包络在整个窗口成立；第二个包络在严格分母条件 $D_->0$ 下成立，包含 $N_-<0$ 的情形，等号与去心极限见下文。若 $m_1=0$，整个希格斯核为零，两个归一化比值均无定义。
:::

::: {.proof #pf-ou-apph-h16-infrared-response}

令 $\Omega_t$ 为归一化的简单零源基态，$D_t=H[U,0]-E_t$。其谱隙是镜像壁谱隙：所引支撑块证明在整个允许跳跃窗口的零源处给出 $G\ge437\Delta/648$，并非 Wilson 算子谱隙。对实坐标源算子 $O_{xA}=\partial_{q_{xA}}O_x$，其中 $q=(\operatorname{Re}\phi_1,\operatorname{Im}\phi_1,\operatorname{Re}\phi_2,\operatorname{Im}\phi_2)$，连通核为

$$
\begin{split}
C_{xA,yB}(\tau)&=\langle\Omega_t,O_{xA}e^{-|\tau|D_t}(1-|\Omega_t\rangle\langle\Omega_t|)O_{yB}\Omega_t\rangle,\\
\mathcal S^{(2)}&=-\frac12\sum_{xA,yB}\int d\tau\,d\sigma\,
q_{xA}(\tau)C_{xA,yB}(\tau-\sigma)q_{yB}(\sigma),\\
K_{xA,yB}(\omega)&=-\left\langle O_{xA}\Omega_t,
\frac{D_t}{D_t^2+\omega^2}(1-|\Omega_t\rangle\langle\Omega_t|)
O_{yB}\Omega_t\right\rangle.
\end{split}
\tag{8}
$$

因此 $\mathcal S^{(2)}=\int\frac{d\omega}{2\pi}\,q(-\omega)^TK(\omega)q(\omega)$。(8) 与 (3)–(5) 一起给出**整个**二次核的精确有限体积谱公式，而不只是最初几个跳跃系数。谱分解时，最后一行可写为

$$
-\sum_{n>0}\frac{E_n-E_t}{(E_n-E_t)^2+\omega^2}
\langle\Omega_t|O_{xA}|n\rangle\langle n|O_{yB}|\Omega_t\rangle.
\tag{9}
$$

不在基态线上取逆。激发能级简并不会造成歧义，因为 (9) 可使用相应谱投影。第 6 节还给出收敛的系数递推及一致余项；(8) 并不替代所需响应系数的实际计算。

下面说明 (8) 没有漏掉反对称时间项。附录 A 的反酉粒子–空穴映射为

$$
\Theta c_{xi}\Theta^{-1}=(-1)^{x_1+x_2+x_3}c_{xi}^\dagger.
\tag{10}
$$

反转十六个产生算子的符号为 $(-1)^{120}=1$，故实张量 (3) 变为其伴随。重排有向边的符号为 $-\sigma_x\sigma_y=1$；复酉链路系数也成立，因为 $\Theta$ 将其共轭。因此 $\Theta H[U,0]\Theta^{-1}=H[U,0]$。另一方面，对**所有**实极化及复 Yukawa 耦合，重排 (4) 的两个产生算子给出 $\Theta O_{xA}\Theta^{-1}=-O_{xA}$。在简单基态线上选择被 $\Theta$ 固定的相位。于是实函数 $f$ 对应的矩阵元 $\langle O_{xA}\Omega_t,f(D_t)O_{yB}\Omega_t\rangle$ 全为实数；自伴性又使它们对两个源指标对称。这证明 (8)、单点响应为零及 Berry 项缺席。特别地，$\omega^2$ 的系数矩阵恰为

$$
Z^{\Lambda}_{xA,yB}=\langle O_{xA}\Omega_t,D_t^{-3}(1-P_t)O_{yB}\Omega_t\rangle\succeq0.
\tag{11}
$$

静态矩阵为负半定。只要简单且有隙的零源真空存在，这两个符号结论就成立；它们来自归一化的相互作用谱响应，而非高斯近似。

平坦链路下，全局 $G_6$ 在 $\phi$ 上的像为整个 $U(2)$。结合 (10) 及各空间坐标的独立反射，四个实探针 (6) 具有相同的体相标量符号。不同 Yukawa 项之间的交叉项消失，因为 (3) 与保持物种的跳跃在下列物种相位环面下不变：

$$
6\theta_Q+3\theta_u+3\theta_d+2\theta_L+\theta_e+\theta_\nu=0.
\tag{12}
$$

每个标记配对的荷向量为 $e_{\rm left}+e_{\rm right}$。两个不同此类向量的和或差不可能是 $(6,3,3,2,1,1)$ 的倍数：其 $Q$ 坐标绝对值至多为二，而由惰性坐标强制得到的非零整数倍在该坐标的绝对值至少为六。惰性坐标为零时也由同一约束排除。因此，两个插入只有属于同一物种且配对荷相反才可能中性。每个括号内，前 $m$ 槽与后 $m$ 槽的酉变换只要保持行列式乘积，就保持 (3)。跨半区配对表示具有唯一的不变二次范数。这使平坦链路下两个轻子函数相等、两个夸克函数相等，并给出三个颜色副本。因此，**在每一个跳跃阶数**都有

$$
K(\omega,p;t)=M_\ell k_\ell(\omega,p;t)+M_q k_q(\omega,p;t).
\tag{13}
$$

特别地，此平坦背景二次核不依赖 Yukawa 相对相位。对任意非平坦背景，除其协变导数展开外，不断言物种函数相等。

非零跳跃时的精确系数也由谱矩明确给出。固定一个实单位极化，令

$$
T^{(r)}_{xy}=\langle O_x\Omega_t,D_t^{-r}(1-P_t)O_y\Omega_t\rangle.
$$

在平坦体相中，第 6 节证明下列和绝对收敛，且

$$
a_H=-\sum_y T^{(1)}_{0y},\qquad
Z_\tau=\sum_y T^{(3)}_{0y},\qquad
J_H=\frac12\sum_y y_i^2T^{(1)}_{0y}\quad(i=1,2,3).
\tag{13a}
$$

等价地，可在开盒上取双重求和再乘 $1/|\Lambda|$，最后一个和使用权重 $(x_i-y_i)^2/2$，然后取体相极限。前两个双重和是相应的均匀源矩阵元。(9)、(13a) 及 (33) 精确规定所有系数；(1)、(42) 计算并包围物理主部系数。其余二次项的张量及频率 Taylor 系数均由同一收敛递推和 Cauchy 微分得到。

## 3. 精确的配对能量通道 {#sec-ou-h16-ir-pair}

使用原相互作用格点基态，而不是空 Fock 态：

$$
v=A|0\rangle/\sqrt B,\qquad
\omega_0=(|0\rangle+\sqrt2v+|32\rangle)/2,
\qquad H_{16}\omega_0=-2\epsilon\omega_0.
\tag{14}
$$

源占据块很小。源配对总把一个括号前半区的槽与后半区的槽相连。令

$$
F^\dagger=c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger,
\quad w=F^\dagger|0\rangle,\quad \|w\|^2=2.
$$

$v$ 在这两个槽上的双自旋约化密度具有单态本征值

$$
\lambda_m=\frac{m+1}{2m},\qquad
\lambda_\ell=\frac34,\quad\lambda_q=\frac7{12}.
\tag{15}
$$

归一化括号是两个对称自旋 $j=m/2$ 的单态。这直接来自 (3) 的系数：固定前半区计数 $r$ 时共有 $\binom mr^2$ 个字串，振幅为 $K_m(-1)^rr!(m-r)!$，从而 $m+1$ 个配对的对称自旋权态各有相同范数。由 $(J_1+J_2)^2=0$ 得 $\langle J_1\cdot J_2\rangle=-j(j+1)$。置换对称性使每个跨槽相关满足 $\langle s_a\cdot s_b\rangle=-(m+2)/(4m)$。自旋 $\tfrac12$ 单态投影为 $1/4-s_a\cdot s_b$，遂得 (15)。三个三重态本征值均为 $(m-1)/(6m)$。这同时推导了密度矩阵，而非由数值范数猜测其本征值。

CAR 展平中的带符号自旋补映射，是两个交替映射的乘积再乘一个依赖槽的共同符号；它保持单态线。因此

$$
A^\dagger A w=B\lambda_m w,
\quad u=Aw/\sqrt{B\lambda_m},\quad
\|u\|=\|w\|,
\quad F^\dagger v=Aw/\sqrt B.
\tag{16}
$$

最后一个等式也即精确恒等式 $[A,F^\dagger]=0$。(16) 证明二维循环子空间 $\mathcal C_w=\operatorname{span}\{w,u\}$ 不变：$Aw=\sqrt{B\lambda_m}u$、$A^\dagger u=\sqrt{B\lambda_m}w$，而粒子数给出 $A^\dagger w=Au=0$。在归一化的 $w,u$ 基中，平移后的格点 Hamilton 算子为

$$
\epsilon\begin{pmatrix}2&-c\\-c&2\end{pmatrix},\qquad
c=\sqrt{2\lambda_m}.
\tag{17}
$$

激发能量为 $\epsilon(2\mp c)>0$。(14) 中产生一对粒子的部分为 $(w+cu)/2$，完全位于 $\mathcal C_w$；两个本征通道的权重为 $\|w\|^2(1\pm c)^2/8$。完整粒子数扇区可以还有其他方向，但此源的谱测度无需穷尽它们。粒子–空穴对称性给出一个不相交的配对湮灭循环子空间，谱权重相同。这证明下文全部能量通道与归一化因子。(4) 中的 $P$ 符号只形成这些跨槽单态的线性组合。范数与约化密度本征值在所规定的半区内基变换下不变，未把 $PSP^T$ 替换为另一物理顶点。

对 $x=c^2$，定义

$$
f(x)=\frac{1+2x}{4-x},\qquad
z(x)=\frac{4+19x+4x^2}{(4-x)^3}.
\tag{18}
$$

对限于一个括号、具有 H.6 跨半区自旋单态形式的源矩阵，精确零跳跃符号为

$$
k_D(\omega;0)=-\frac{\|D\|_2^2}{4}
\sum_{s=\pm1}\frac{(1+sc)^2\epsilon(2-sc)}{\epsilon^2(2-sc)^2+\omega^2}.
\tag{19}
$$

因子为 $1/4$ 而非 $1/8$，因为包含两个粒子数块。展开两个正分母得

$$
k_D(\omega;0)=-\frac{\|D\|_2^2}{\epsilon}f(x)
+\frac{\|D\|_2^2}{\epsilon^3}z(x)\omega^2+O(\omega^4).
\tag{20}
$$

代入 $\|D_\ell(\phi)\|_2^2=2M_\ell|\phi|^2$、$\|D_q(\phi)\|_2^2=2M_q|\phi|^2$ 及 $x_\ell=3/2,x_q=7/6$，即得 (1) 的前两个首项系数。完整的零跳跃频率依赖由 (19) 给出，并非只有低频估计。

## 4. 两跳与空间符号 {#sec-ou-h16-ir-two-hops}

两跳所需的对象是**相互作用**格点的线性反常相关。对 $\tau>0$，令

$$
\left.\frac{d}{ds}\langle c_i e^{-\tau(H_{16}+sO(D)-E(s))}c_j\rangle_s\right|_{s=0}
=D_{ij}\,b_x(\tau).
$$

此导数包含两个端点基态向量及插入之间的演化，其值为

$$
b_x(\tau)=e^{-\epsilon\tau}
\left[\frac{f(x)}{\epsilon}+\frac{x-1}{4}\tau\right].
\tag{21}
$$

推导如下。单元素占据块表明，$c_i\omega_0$ 与 $c_i^\dagger\omega_0$ 的激发能量恰为 $\epsilon$，范数平方为 $1/2$。故两个端点向量的导数贡献 $e^{-\epsilon\tau}\partial_s\langle c_ic_j\rangle_s|_0$。对格点能量 (20) 求导，并使用 $F(D)=-\sum_{i<j}\bar D_{ij}c_ic_j$，得此等时导数为 $f(x)D_{ij}/\epsilon$。中间的 Duhamel 插入贡献

$$
-\tau e^{-\epsilon\tau}\langle\omega_0,c_iO(D)c_j\omega_0\rangle.
$$

只有 $O$ 的产生部分对此矩阵元有贡献。CAR 与 (15) 给出

$$
\langle c_iO(D)c_j\rangle_0
=D_{ij}/2+\langle F^\dagger(D)c_ic_j\rangle_0
=\frac{1-x}{4}D_{ij}.
\tag{22}
$$

最后一个等式中，配对占据权重为 $1/4+\lambda_m/2=(1+x)/4$：(14) 的全满分量贡献 $1/4$，$v$ 分量贡献 $\lambda_m/2$，空分量贡献零。这证明 (21)，包括中间能量通道项。遗漏该项会改变第 8 节的两个比值。

在各格点独立的非零小源下，关于跳跃的普通二阶基态微扰为

$$
E^{(2)}=-t^2\sum_{xy}\int_0^\infty
\langle h_{xy}(\tau)h_{xy}(0)\rangle_{\phi_x,\phi_y}\,d\tau.
\tag{23}
$$

不同边在此阶不可能贡献，因为会留下一个奇宇称端点。由 $N\bmod16$ 对称性，保持粒子数的正常格点相关对配对源的一阶导数为零。因此 (23) 中端点源的混合系数完全来自两种反常收缩。平坦链路下记 $T=c_x^\dagger c_y$，把 $y$ 湮灭算子移过下一个 $x$ 产生算子得

$$
\langle T(\tau)T(0)\rangle
=-\sum_{ij}\langle c_{xi}^\dagger(\tau)c_{xj}^\dagger\rangle
\langle c_{yi}(\tau)c_{yj}\rangle.
$$

由 (10)，源的一阶产生相关等于湮灭相关的共轭再乘负号。这是第二个负号。加上 $T^\dagger T^\dagger$ 后得到

$$
4\operatorname{Re}\langle D_x,D_y\rangle_2\,b_x(\tau)^2.
\tag{24}
$$

带链路的同一计算插入 $L(U)D_yL(U)^T$；H.6.2 的合同变换把其实配对内积化为 $2M_a\operatorname{Re}(\phi_x^\dagger W(U)\phi_y)$。这核实了键上从端点到基点的方向。

因此混合能量项为 $-8t^2M_a I(x)\operatorname{Re}(\phi_x^\dagger W\phi_y)$，其中

$$
I(x)=\int_0^\infty b_x(\tau)^2d\tau
=\frac1{\epsilon^3}\left[\frac{f(x)^2}{2}
+\frac{f(x)(x-1)}8+\frac{(x-1)^2}{64}\right].
\tag{25}
$$

由于 $J|\phi_x-W\phi_y|^2$ 的交叉项为 $-2J\operatorname{Re}(\phi_x^\dagger W\phi_y)$，得到

$$
J^{(2)}_a=4t^2M_a I(x)=\frac{t^2M_a}{\epsilon^3}j(x),\qquad
j(x)=2f(x)^2+\frac12f(x)(x-1)+\frac{(x-1)^2}{16}.
\tag{26}
$$

这证明 (1) 的第三个首项系数；两个预设非零通道中它都严格为正。计算使用相互作用态 $\omega_0$、其配对激发、奇激发代价与 CAR 符号，未使用 $g=0$ 的热系数。

## 5. 导数展开包含哪些项 {#sec-ou-h16-ir-derivatives}

在平移不变的平坦体相中，各空间坐标反射、立方旋转、全局 $U(2)$ 及 (10) 给出精确的低频／小动量形式

$$
K(\omega,p;t)=a_H(t)+Z_\tau(t)\omega^2+
2J_H(t)\sum_{i=1}^3(1-\cos p_i)+R_{\rm der}(\omega,p;t).
\tag{27}
$$

其中 $R_{\rm der}$ 从总导数阶数四开始。二阶项中以 $2(1-\cos p_i)$ 替换 $p_i^2$，会把一个显式解析的四阶项移入余项；精确界见第 7 节。在平坦背景附近的弱外部链路与时间输运下，(27) 的协变主部为

$$
\int d\tau\left[\sum_x\{a_H|\phi_x|^2+Z_\tau|D_\tau\phi_x|^2\}
+J_H\sum_{x,i}|\phi_x-W(U_{x,i})\phi_{x+i}|^2\right].
\tag{28}
$$

这是局部响应／慢探针陈述，不替代精确非局部核 (8)。

导数阶数至多为二时，被排除的项如下。完整 $U(2)$ 像的 $U(1)$ 子群禁止带荷反常 $\phi\phi$ 项；同一像也禁止实／虚分量或弱分量的质量劈裂。由 (10)、(11)，反对称一阶时间导数为零；对称一阶导数则是时间边界项。独立空间反射禁止空间一阶导数及 $\omega p_i$ 项，也使 $i\ne j$ 的 $p_ip_j$ 混合项为零。立方旋转使三个空间对角系数相等。曲率二形式的一次项没有可与之收缩的不变空间或时空二形式；这些反射／旋转排除其空间与时间分量。因此，此阶没有额外的不变二次主部项。

更高跳跃阶**确有**较长程二次项。(8)、第 6 节递推及 (27) 的余项均保留它们，并未断言非零 $t$ 下的精确核只有最近邻项。导数四阶允许 $\omega^4$、$\omega^2\sum p_i^2$、$\sum p_i^4$、$\sum_{i<j}p_i^2p_j^2$ 及其协变补全，均包含于 $R_{\rm der}$。边界格点可以具有不同的对角质量及方向／键响应，有限体积公式保留这些差异。对实的单位 Yukawa 探针，零源 Hamilton 算子在占据基中为实；实极化源算子为实，虚极化算子为纯虚。(10) 强制它们的混合谱矩阵元为实，故为零。再结合全局 $U(2)$ 与 (12)，平坦开盒的静态系数也是实标量系数。此时静态核等价地可写成全部格点对的键权 $J_{xy}=-K_{xy}(0)$，配以相应行和质量；远距权重不必全为正。(27) 的正主系数及 (26) 的正最近邻首项并不蕴含这一更强性质。

## 6. 一致谱隙、解析性与局部响应极限 {#sec-ou-h16-ir-limits}

本节直接在**实际开盒**上给出定量乘积真空论证，不类推周期立方体定理。局部维数有限，但不枚举完整多格点 Hilbert 空间。记参考乘积为 $\Omega_0=\bigotimes_x\omega_0$，并令 $p_x=|\omega_0\rangle\langle\omega_0|_x$。

### 6.1 谐波探针对应精确标架变换

引入用于计算的荷

$$
Q_x=N_{d^c,x}+N_{e^c,x}-N_{u^c,x}-N_{\nu^c,x}.
\tag{29}
$$

每个 $N_{R,x}$ 对物种 $R$ 的两种自旋占据求和。按 (3) 的槽次序，各物种的单模式荷为 $(q_Q,q_{u^c},q_{d^c},q_L,q_{e^c},q_{\nu^c})=(0,-1,1,0,1,-1)$。每个 $A_x$ 单项式的净荷为 $-3+3+1-1=0$，故 $[Q_x,H_{16,x}]=0$。(14) 的空态、每槽一粒子态及全满态均有荷零，故 $Q_x\omega_0=0$；八个正荷模式与八个负荷模式还给出 $\|Q_x\|=8$。

保持物种的物理跳跃一般不与单个 $Q_x$ 对易。令 $T_{xy,r}=c_{x,r}^\dagger L_r(U_{xy})c_{y,r}$，其中对物种 $r$ 的全部内部指标及两种自旋求和。由 $[Q_z,c_{x,r,i}^\dagger]=q_r\delta_{zx}c_{x,r,i}^\dagger$ 及相应的湮灭关系，逐项得到

$$
[Q_z,T_{xy,r}]=q_r(\delta_{zx}-\delta_{zy})T_{xy,r},
\qquad Q=\sum_z Q_z,\qquad [Q,T_{xy,r}]=0.
\tag{29a}
$$

因此，与所有物理跳跃及零源 Hamilton 算子 $H[U,0]$ 对易的是总荷 $Q$；局部荷 $Q_x$ 则生成格点协变变换及空间端点扭转。上夸克／中微子配对产生的荷为 $-1$，下夸克／电子配对产生的荷为 $+1$；(4) 第一希格斯列的共轭在这里不可缺少。对产生项及其伴随分别应用这些荷，得到

$$
O_x(e^{i\theta}\phi)=e^{i\theta Q_x}O_x(\phi)e^{-i\theta Q_x}.
\tag{30}
$$

对单频源 $\phi_x(\tau)=s n e^{i(p\cdot x+\omega\tau)}$，其中 $n$ 是固定单位弱列，令 $\theta_x=p\cdot x+\omega\tau$，$\mathcal U_\theta=\exp(i\sum_x\theta_xQ_x)$。在欧氏演化中写 $\psi=\mathcal U_\theta\widetilde\psi$；(30) 使变换后的源成为常量，而 (29a) 给出

$$
\mathcal U_\theta^{-1}T_{xy,r}\mathcal U_\theta
 =e^{iq_r(\theta_y-\theta_x)}T_{xy,r},\qquad
\mathcal U_\theta^{-1}\partial_\tau\mathcal U_\theta=i\omega Q.
\tag{30a}
$$

因此，对 $y=x+\hat j$，有向跳跃及其逆跳跃分别获得 $e^{iq_r p_j}$ 与 $e^{-iq_r p_j}$，欧氏生成元增加 $i\omega Q$。这是局部端点变换的结果。由于各 $Q_x$ 的谱为整数，当 $\omega\beta\in2\pi\mathbb Z$ 时 $\mathcal U_\theta(\beta)=\mathcal U_\theta(0)$，循环迹闭合不变，故首先在 Matsubara 频率证明恒等式。固定盒上，下文的孤立本征值及实部谱隙给出基态极限；趋于任意小实频率的 Matsubara 频率序列给出其连续值，恒等式再作全纯延拓。二次系数正是 (8)；在预解算子中插入荷为 $\pm1$ 的谱投影也可直接看出这一点。

这里的 $Q$ 只是原源迹的精确检验手段，不增加相互作用、物理规范场或改变 Hamilton 算子。复动量与复频率仅用于 Cauchy 界。

### 6.2 显式压缩映射常数

令

$$
\rho=\Delta/4096,\quad r_p=1/8,\quad \eta=\Delta/32,
\quad R=1/12,\quad C_y=16\sqrt{m_1},\quad s_0=\Delta/(1024C_y).
\tag{31}
$$

当 $m_1=0$ 时，所有源算子均为零，无需本部分。单位极化满足 $\|O\|\le C_y$。无需完整 Fock 维数即可核实此界：将配对矩阵反对称对角化，得 $\|F^\dagger\|\le2(|y_\nu|+|y_e|+3|y_u|+3|y_d|)$。加上伴随，再对八个右谱坐标应用 Cauchy–Schwarz，得 $\|O\|\le4\sqrt{8m_1}<16\sqrt{m_1}$。同一界适用于单个实极化的赋范复线性延拓；多个独立坐标则使用各振幅界之和。

取 $|t|\le\rho$、$|\operatorname{Im}p_i|\le r_p$、$|\operatorname{Im}\omega|\le\eta$，格点源范数 $u\le\Delta/1024$。动量与频率的实部不限。在每个非空激发支撑块 $S$ 上，自由算子

$$
D_0+i\omega Q,\qquad D_0=\sum_x(H_{16,x}+2\epsilon),
$$

是正规算子，实部至少为 $(\Delta-8\eta)|S|=(3\Delta/4)|S|$。$D_0,Q$ 对易且均保持激发支撑投影，故自由逆算子的前提已显式核实。

本节边界估计使用常数 **44**，而非依赖维数的界。乘积真空的一体密度为 $I/2$，反常配对为零，每个 $c_i^{(\dagger)}\omega_0$ 的能量为 $\epsilon$。将 $h_e^\dagger h_e$ 压缩到任一端点真空，界为 $16e^{2r_p}I$。因此，端点输入或输出为真空的块，其范数至多为 $4e^{r_p}$；剩余块至多为 $32e^{r_p}$。后者由各荷扇区内的酉对角化得到：一条边是 32 个彼此对易的双模式项之和，各项范数至多为 $e^{r_p}$。每个输入对应的四个输出块界之和至多为 $44e^{r_p}$。真空输出列只有两个奇端点，范数至多为 $4e^{r_p}$。这些结论对伴随也成立，因而涵盖复扭转下的输出真空情形。单格点源在同一列范数中至多耗费 $2u$。由度数 $d\le6$ 及 $e^{1/8}<8/7$，关联项界为

$$
J\le264e^{1/8}\rho+2u\le\frac{271}{3584}\Delta,
\qquad
J_v\le24e^{1/8}\rho+2u\le\frac{31}{3584}\Delta.
\tag{32}
$$

其中 $J_v$ 控制真空列的非空输出，$J$ 控制所有列。

采用[附录 A][A] 回顾的支撑块形式的 **Kirkwood–Thomas 对易产生算子方法**。Bravyi、DiVincenzo 与 Loss 的前驱工作 [BDL，§§2.1–2.4][BDL] 使用对易幂零量子比特产生算子、指数基态拟设及有限对易子展开，尤见其引理 1–2 及式 (8)、(14)、(17)。此处局部产生算子作用于偶 CAR 激发块；下文直接核实其代数以及逆算子、压缩映射和谱隙界，不借用量子比特定理的前提或小量常数。

令 $P_S$ 恰在 $S$ 上取 $1-|\omega_0\rangle\langle\omega_0|$，在外部取真空。对偶向量 $v_S\in P_S\mathcal F$，定义局部产生算子 $L_S(v_S)=|v_S\rangle\langle\Omega_S|$，在旁观因子上延拓为恒等。支撑相交的产生算子无论顺序如何乘积均为零；支撑不交者对易。对 $C=\sum_{S\ne\varnothing}L_S(v_S)$，求解

$$
v_S=-[(D_0+i\omega Q)|_S]^{-1}P_S e^{-C}Ve^C\Omega_0.
\tag{33}
$$

在范数 $r(v)=\max_x\sum_{S\ni x}|S|\|v_S\|$ 下，逆算子的代价为 $1/(|S|D_*)$，其中 $D_*=3\Delta/4$。原支撑至多含两个格点的项，在非零迭代对易子中至多含四个产生算子：该项每一侧的产生算子支撑必须不交，且各自须接触一个原格点。因此关联对易子和由 $JF(r)$ 控制，其中

$$
F(r)=\sum_{k=0}^4(1+k/2)(4r)^k/k!,\quad
F(R)=1055/648,\quad F'(R)=251/27.
\tag{34}
$$

关联计数如下：原双格点相互作用内的锚点，在乘对易子因子 $2^k/k!$ 前耗费 $J(2r)^k$；位于 $k$ 个产生算子之一的锚点耗费 $Jkr(2r)^{k-1}$，其中 $|S|$ 支付接触该产生算子的相互作用求和。两种计数给出 (34)。对一个产生算子因子作望远镜差分，差值界为 $JF'(R)$。因此映射 (33) 的球内界与 Lipschitz 界为

$$
\frac{J_v+J(F(R)-1)}{D_*}
\le\frac{130385}{1741824}<\frac1{12},\qquad
q=\frac{JF'(R)}{D_*}\le\frac{68021}{72576}<\frac{15}{16}.
\tag{35}
$$

一致收敛的迭代证明不动点的存在、唯一性及全纯依赖，无需假定未经证明的解析级数性质。它也给出每个系数的递推：在实际跳跃与源变量中展开 (33)，从 $C=0$ 开始，以低于 $n$ 阶的系数得到总次数 $n$ 的系数。每个逆算子均为精确自由支撑块逆，包含原格点能量通道。有限阶只涉及有限多个连通边／源支撑。

为隔离本征值，减去每个变换后的局部真空列及其标量真空值。剩余算子 $W_C$ 湮灭在其支撑上为空的块。对支撑为 $S$ 的输入，其输出列和至多为 $2JF(R)|S|$。共轭给出

$$
e^{-C}(D_0+i\omega Q+V)e^C=\alpha_\Lambda I+D_0+i\omega Q+W_C.
\tag{36}
$$

在模去真空线的商空间上，当 $\operatorname{Re}z<D_*-2JF(R)$ 时，$W_C(D_0+i\omega Q-z)^{-1}$ 的范数界为

$$
\max_{1\le l\le|\Lambda|}\frac{2JF(R)l}{lD_*-\operatorname{Re}z}<1.
$$

Neumann 逆及三角真空块给出简单孤立本征值，实部谱隙至少为

$$
G_*\ge\frac{585007}{1161216}\Delta>\Delta/2.
\tag{37}
$$

对实静态物理源，算子自伴，故这就是实际基态谱隙。从支撑和范数过渡到有限 Hilbert 范数所用的范数等价只需在固定盒成立；谱分离 (37) 不含这类体积因子。这为每个允许的零源 $t$ 及其邻域确定非零小源区域。特别地，原 $1/7680$ 窗口严格位于 (31) 的全纯跳跃圆盘内。

### 6.3 局部界、连通系数与微分极限

单有总能量界不足以证明局部性，故将这一步写出。改变一个局部源系数时，令

$$
\|\dot v\|_\Sigma=\sum_{S\ne\varnothing}|S|\|\dot v_S\|.
$$

微分后的映射 (33) 满足

$$
\|\dot v\|_\Sigma\le\frac{bF(R)}{D_*}+q\|\dot v\|_\Sigma,
\tag{38}
$$

其中 $b\le2C_y$ 是局部微分列界。为核实第二项，在对易子展开中标记求导的产生算子。对所有接触其支撑的原相互作用求和，代价为 $J|S|$。其余产生算子用已有界的关联范数 $r\le R$ 求和。自由逆消去 $\|\cdot\|_\Sigma$ 中的输出支撑大小。这正是 (35) 前的两种计数，但对标记产生算子使用总和，而不对锚点取最大值。它不假定最终激发支撑包含虚过程访问过的每个格点，从而避免错误的根支撑估计。

由 (35)、(38) 得 $\|\dot v\|_\Sigma<72C_y/\Delta$。对标量 $\alpha_\Lambda=\langle\Omega_0,e^{-C}Ve^C\Omega_0\rangle$ 求导并对各项求和，得到

$$
|\partial_{s_x}\alpha_\Lambda|
\le2C_yF(R)+JF'(R)\|\dot v\|_\Sigma<64C_y.
\tag{39}
$$

对模至多为一的任意第二源系数模式，在其半径 $s_0$ 的振幅圆盘上应用 Cauchy 界，控制二次核的相应行和。可选择该模式的相位逐项匹配系数，故这是绝对行和界，而非依靠抵消的和式界。对四个实源分量或其荷为 $\pm1$ 的线性组合应用此论证，并保留二次约定中的全部因子二，得到便于使用的界

$$
\max_x\sum_y|k^\Lambda_{a,xy}(\omega;t)|\le \mathcal B,
\qquad \mathcal B=2^{28}/\Delta
\tag{40}
$$

这里按单位 $M_a$ 计，并在整个 (31) 区域成立。事实上 $64C_y/s_0=2^{24}m_1/\Delta$，而 (40) 保留的因子十六超过实／复坐标及极化所需因子。均匀源的每格点系数也有相同界。复振幅只作为实源模型的全纯延拓使用。

$t$ 的系数还有一个代数上的局部性理由。若仅保留选定有限边集中的跳跃变量，Hamilton 算子与普通迹按其连通分量分解。由刚证明的唯一性，基态能量为各分量能量之和。因此，含两个标记格点的系数只有在跳跃边连接它们时才可能非零，且与所有未用格点无关。又因每个源与格点项为偶，每跳一次翻转两个端点的宇称，所以每个格点的跳跃关联度为偶。连接距离为 $r$ 的两点的连通贡献多重图，计重数后至少有 $2r$ 条边：一条 Euler 回路含连接两点的两条路径，各自长度至少为 $r$。

对 $t$ 应用 Cauchy 界并使用 (40)，得绝对行尾界

$$
\sum_{d(x,y)\ge r}|k^\Lambda_{a,xy}(\omega;t)|
\le\mathcal B\frac{u^{2r}}{1-u},\qquad u=|t|/\rho<1.
\tag{41}
$$

使用较弱的 $u^r$ 界也有相同结论。固定跳跃阶数时，只要内部点到边界的距离超过该阶，所有项就稳定。(40)–(41) 使剩余尾项一致可求和。于是对固定相容无限背景构造出体相局部核；平坦背景下得到其平移不变符号。在三个边长均趋于无穷的矩形穷竭上，边界平均系数也趋于同一极限：固定阶的差异只来自边界层，随后一致受控的尾项趋零。薄层有自己的低维体相，不能等同于三维体相。

极限真空也由局部可观测量确定，并非由自由参考态提供。在同一标量本征值方程中标记固定的有界偶局部可观测量 $A_Y$。其支撑列范数至多为 $b_Y=2^{|Y|}\|A_Y\|$。单个标记项 $e^{-C}A_Ye^C$ 至多含 $2|Y|$ 个产生算子，有限界为 $b_Y\sum_{k=0}^{2|Y|}(2|Y|R)^k/k!$；总和微分方程仍为 (38)，只需代入此有限标记界。与上文相同，固定阶连通系数稳定，跳跃尾项一致可求和。因此 $\langle A_Y\rangle_{\Omega_t^\Lambda}$ 收敛。宇称使奇期望为零。嵌套局部代数上的极限相容、归一且为正，因为每个有限体积期望都有这些性质。它们在局部 CAR 代数的范数闭包上定义偶态，且正是这些相互作用基态的极限。对每个固定局部 $A$，有限体积谱隙不等式

$$
\langle A^\dagger[H,A]\rangle_{\Omega_t^\Lambda}
\ge G\big(\langle A^\dagger A\rangle_{\Omega_t^\Lambda}
-|\langle A\rangle_{\Omega_t^\Lambda}|^2\big)
$$

可传到该态，因为对易子只涉及接触 $\operatorname{supp}A$ 的有限多个相互作用项。这就是相应的局部基态／谱隙不等式，未假设无限体积 Fock 空间求和，也未对不相容的冻结背景作平均。

这些界在更小的复频率／动量邻域也成立。其一致收敛允许对 $\omega,p,t$ 作 Cauchy 微分，从而证明 (1)、(27) 所用的微分极限。对每对固定紧支撑实源算子，基态谱公式还以 $\|O_x\|\|O_y\|e^{-G|\tau|}$ 控制时间相关；其全部时间矩均有独立于盒大小的控制。因此基态极限、局部体相极限及低频导数具有所声明的次序与控制。没有以有限温度热力学迹替代固定盒基态极限。

同一局部响应构造也适用于 (28) 所用的紧支撑、缓变链路历史。先在插入区间选时间规范；格点时间规范旋转与 $H_{16}$ 对易、固定 $\omega_0$，并保持所有列界。对依赖时间的有界 $V(a)$，以如下方程替换 (33)：

$$
v_S(\tau)=-\int_{-T}^{\tau}e^{-(\tau-a)D_{0,S}}
P_Se^{-C(a)}V(a)e^{C(a)}\Omega_0\,da.
\tag{41a}
$$

自由积分的代价为 $1/(|S|\Delta)$，故以更大的自由分母，(35)、(38) 仍成立。这些界对分段常数历史的时间区间数一致。为核实初始边界的遗忘，使用权重 $e^{h\tau}$、$h=\Delta/32$ 的时间范数应用差值界：自由积分代价至多为 $1/(|S|(\Delta-h))$，而 $JF'(R)<(45/64)\Delta<\Delta-h$。因此初始条件扰动或更早的标记插入至少按 $e^{-h(\tau-a)}$ 衰减，Volterra 预解算子收敛。局部总和版本是使用此分母的 (38)。对标量积分 $-\int\alpha(a)da$ 求导，遂得可积连通核，具有同一空间连通支撑限制及指数时间尾。源或链路导数标记实际的单格点或双格点项；证明使用其块范数，故同时适用于两者。固定盒上，由乘积真空重叠非零且外部静态演化收敛到简单基态投影，归一化乘积真空振幅与归一化普通基态迹给出同一紧插入极限。因此 (41a) 构造的核就是物理基态响应，并非另一演化规则。

刚建立的一致时空矩允许对有界光滑探针族，按规范协变时间差分及从端点到基点的空间差分作 Taylor 展开。有限迹的规范协变性给出这些差分的 Ward 恒等式。具体而言，对至多二阶的二次微分算子分部积分并重排协变导数，除总导数外，可能项只有标量质量、$(D_\mu\phi)^\dagger C^{\mu\nu}D_\nu\phi$ 及 $\phi^\dagger T^{\mu\nu}F_{\mu\nu}\phi$。导数对易子正是最后的曲率项。全局规范协变性使平坦内部系数在弱二重态上为标量。第 5 节的反射、旋转及时间对称性恰留下 $C^{00}=Z_\tau$、$C^{ij}=J_H\delta_{ij}$，其余分量及 $T^{\mu\nu}$ 为零。这证明包含链路及时间联络项的协变主部 (28)，并非另加最小耦合假设。曲率及四阶导数修正保留在局部解析余项内；(43) 给出平坦符号的显式界。对非常数光滑规范历史，相应余项常数还依赖该历史的有界导数，不对非均匀背景断言平坦 Fourier 符号。

## 7. 显式余项与符号区域 {#sec-ou-h16-ir-remainders}

令 $a_a,Z_a,J_a$ 表示 (13) 中每单位 $M_a$ 的系数，$\rho,r_p,\eta,\mathcal B$ 如 (31)、(40)，并令 $u=|t|/\rho$。子格符号翻转 $c_x\mapsto(-1)^{x_1+x_2+x_3}c_x$ 保持配对与格点项，反转 $t$，也反转带辅助扭转的跳跃。因此这些函数全为 $t$ 的偶函数。多圆盘上的 Cauchy 界给出

$$
\begin{split}
\left|a_a(t)+2f(x_a)/\epsilon\right|
&\le\mathcal B\frac{u^2}{1-u^2},\\
\left|Z_a(t)-2z(x_a)/\epsilon^3\right|
&\le\frac{\mathcal B}{\eta^2}\frac{u^2}{1-u^2},\\
\left|J_a(t)-j(x_a)t^2/\epsilon^3\right|
&\le\frac{\mathcal B}{r_p^2}\frac{u^4}{1-u^2}.
\end{split}
\tag{42}
$$

这些是在刚证明的体相意义下，对任意增长开盒系数的包络。固定最近邻非对角系数满足不含 $r_p^{-2}$ 的第三个界，因为它是空间矩阵系数而非动量导数。这也保证在下述符号窗口内，平坦或规范等价于平坦的链路上，每条实际存在的有限盒最近邻键均正对齐。固定边界点的质量与响应界来自 (40)；其高阶跳跃系数不必等于体相系数。

对 (27) 的导数余项，令 $v_0=|\omega|/\eta$、$v_i=|p_i|/r_p$，并设 $V=\sum_{i=0}^3v_i<1$。总次数至少为四的 Taylor 项满足

$$
|R_{\rm der}|\le m_1\mathcal B\frac{V^4}{1-V}
+\frac{|J_H|}{12}\sum_i|p_i|^4e^{|p_i|}.
\tag{43}
$$

第二项计入 (27) 中以键符号替换 $p_i^2$ 的误差。(43) 来自系数 Cauchy 界及多项式控制式 $\sum_{|n|=d}v^n\le V^d$；所有奇数项与被禁止的二次项已由对称性消失。它控制所述缓变探针展开，无需把频率或振幅当作拟合参数。

对 $0\le u<1$，定义无量纲误差

$$
\begin{split}
E_a(u)&=2^{28}\alpha\frac{u^2}{1-u^2},\\
E_Z(u)&=2^{38}\alpha^3\frac{u^2}{1-u^2},\\
E_J(u)&=2^{58}\alpha^3\frac{u^2}{1-u^2}.
\end{split}
\tag{44}
$$

于是 (42) 的误差分别至多为 $m_1E_a/\epsilon$、$m_1E_Z/\epsilon^3$、$m_1t^2E_J/\epsilon^3$。为得到可直接核实的符号结论，取 $0<|t|\le2^{-46}\Delta$，则 $u\le2^{-34}$。由 $\alpha^3<5$，整个子窗口内有

$$
E_a<2^{-38},\qquad E_Z<2^{-27},\qquad E_J<5/1023.
\tag{45}
$$

将其与 $2f_q=40/17>2$、$2z_q=13656/4913>2$、$j_q=477409/166464>2$ 比较，且轻子值更大，可知每个非零 Yukawa 通道均满足 $a_H<0,Z_\tau>0,J_H>0$。这些结论在所述体相中一致成立，局部首项键结论则适用于任意大小的盒。时间系数还由 (11) 在整个允许窗口内非负，无需依靠小余项。对允许窗口中未由 (42) 确定的部分，不断言空间符号为正。

## 8. 同一真空的规范比较与归一化比值 {#sec-ou-h16-ir-ratios}

第七章给出的未配对真空方格系数为

$$
E_0[U]=E_{\rm const}+\kappa_P\sum_P\operatorname{ReTr}_{16}R_{16}(U_P)+O(t^6/g^5),
\qquad \kappa_P=\frac{t^4}{8e_0^3g^3}=\frac{t^4}{8\epsilon^3}>0.
\tag{46}
$$

这是 (8)、(23) 使用的**同一零源相互作用真空**。源约定对十六个内部槽取迹，双自旋 CAR 重数已计入 (46) 的推导，不另乘自旋因子或除以十六。写成 $-\beta_W\operatorname{ReTr}U_P$ 时，诱导 Wilson 刚度为负。正的希格斯 $J_H$ 不改变此符号。$\phi=0$ 时 Hamilton 算子不含 Yukawa 项，因此 $\kappa_P$ 与 Yukawa 耦合无关。这里 $\kappa_P$ 指显示出的四阶系数，并不表示所有高阶规范项为零。

对 $m_1>0,t\ne0$，记 $w=M_\ell/m_1\in[0,1]$，并令

$$
\bar j=w\frac{8857}{1600}+(1-w)\frac{477409}{166464},\qquad
\bar z=w\frac{332}{125}+(1-w)\frac{6828}{4913}.
$$

对整个非零允许跳跃窗口 $0<|t|/\Delta\le1/7680$ 内的实数 $t$，有 $0<u\le8/15<1$。令

$$
N_\pm=\bar j\pm E_J(u),\qquad D_\pm=2\bar z\pm E_Z(u).
$$

下列第一个包络在整个窗口成立。第二个包络准确地只要求分母条件 $D_->0$，不要求分子符号。由 (42)–(44) 得

$$
\begin{split}
\left|\frac{t^2J_H}{m_1\kappa_P}-8\bar j\right|&\le8E_J(u),\\
\min\left\{\frac{N_-}{D_-},\frac{N_-}{D_+}\right\}
\le\frac{J_H}{t^2Z_\tau}
&\le\frac{N_+}{D_-}.
\end{split}
\tag{47}
$$

等价地，下端点为

$$
L(u,w)=
\begin{cases}
N_-/D_+,&N_-\ge0,\\
N_-/D_-,&N_-<0.
\end{cases}
\tag{47a}
$$

证明比值包络时，将实际系数缩放为 $n=\epsilon^3J_H/(m_1t^2)$ 及 $d=\epsilon^3Z_\tau/m_1$。(42) 与非负权 $w,1-w$ 给出 $N_-\le n\le N_+$、$D_-\le d\le D_+$。故 $d>0$，(47) 的比值恰为 $n/d$。固定 $d>0$ 时，此商随 $n$ 增大。因此下界是 $N_-/d$ 在 $[D_-,D_+]$ 上的最小值：$N_-\ge0$ 时在 $D_+$ 处取得，$N_-<0$ 时在 $D_-$ 处取得。由 $N_+=\bar j+E_J>0$，上界为 $N_+/D_-$。这些是允许区间矩形的极值角点，无需断言 Hamilton 算子实际实现这些角点。即使实际空间系数保持为正，负的分子下端点与分母下端点所构成的角点仍须纳入包络。

在 $N_-=0$ 时，两个下界公式均为零且连续相接；此时下界等号等价于 $n=0$，$d$ 可为任意允许值。$N_-\ne0$ 时，下界等号要求 $n=N_-$ 且分母为指定端点。上界等号要求 $n=N_+$、$d=D_-$。若 $D_-=0$，(42) 不再保证时间系数严格为正或给出有限商包络；原严格分母条件排除此边界，但不据此断言实际 Hamilton 比值在该处奇异。$D_-<0$ 时，同一区间信息也不能提供这样的包络。

这保留 $D_->0$ 的整个允许区域，包括 $N_-<0$，且不在 (2) 之外强加正空间符号。固定 $g>0$ 及满足 $m_1>0$ 的 Yukawa 耦合时，$t\to0$ 使 $E_J,E_Z\to0$。因此最终 $N_->0,D_->0$，(47) 的两个端点均趋于 $\bar j/(2\bar z)$；第一个包络趋于 $8\bar j$。故对预先声明的单位探针，以下是精确双侧**去心小跳跃极限**，有限 $t$ 误差由 (47) 给出：

| 探针 | $m_1$ | $\displaystyle\lim_{t\to0,t\ne0}\frac{t^2J_H}{m_1\kappa_P}$ | $\displaystyle\lim_{t\to0,t\ne0}\frac{J_H}{t^2Z_\tau}$ |
|---|---:|---:|---:|
| $y_\nu=1$ 或 $y_e=1$ | 1 | $8857/200$ | $44285/42496$ |
| $y_u=1$ 或 $y_d=1$，包含全部三色 | 3 | $477409/20808$ | $8115953/7865856$ |

第一个比值不依赖相对相位，一般 Yukawa 耦合下取上述凸组合。第二个比值是两个正加权和之比，不是末列的无权平均，其极限值位于表中两值之间。这些陈述不在零端点作除法：$t=0$ 时 $\kappa_P=J_H=0$，两个比值无定义；表中给出的是去心极限。$m_1=0$ 时整个希格斯核恰为零，两个归一化比值也均无定义。

## 9. 边界情形与物理解释 {#sec-ou-h16-ir-boundaries}

已接受的有限代数证据是书面证明的辅助证据。其范围是 (3) 的 5,544 个非零项、占据符号及跨槽约化密度矩阵。恒等式包括 $B$、具有正填满符号的 $A^2|0\rangle=B|32\rangle$、本征值为 $3/4,7/12$ 的单态本征向量及其精确 $A^\dagger A$ 作用、单位配对范数平方二、$[A,F^\dagger]|0\rangle=0$、配对湮灭范数及 (22)。带符号的 $P$ 使用标准外积坐标。有限探针范围是 (6) 的全部 16 种物种／极化选择，以及 Yukawa 相位为 $i$ 的相应选择，共 32 种。精确有理恒等式包含 (18)、(26)、(47) 的极限值及 (35)、(37) 的不等式。有限 $t$ 的区间推断在 $\mathbb Q(\sqrt2)$ 中覆盖两个通道及一个固定混合在分子变号两侧的四个角点、零分子边界及严格分母条件。特别地，$u=2^{-22}$ 的单位夸克区间矩形需要 (47) 的负分子分支；这不是实际 Hamilton 比值的反例。这些有限控制补充而不替代全参数区间证明。

第 2–7 节的数学论证建立超越有限检查的结论：谱归一化、两跳符号、开盒压缩映射、局部导数界、连通系数稳定及微分体相极限。精确有限检查核实其中的有限代数与常数，并非对这些论证的独立审查。原 H.6 的高温项在**迹的对数**中为 $+\beta^4t^2m_1\operatorname{Re}(\phi_x^\dagger W\phi_y)/12$，改取负对数后具有相容的对齐符号。它仍是 $g=0$ 时也成立的高温事实，未用于推导红外常数。

各边界情形如下。所有 Yukawa 耦合为零时，$O=0$ 且整个响应为零；只有部分为零时，直接省略相应 $M_a$，不出现遗漏的相位或交叉通道。单格点盒具有精确格点符号 (19)，没有空间项或方格项。无方格的盒没有方格可观测量，通用系数 (46) 的比较须在有方格的盒中进行。边长为一及开放边界点均由估计中的 $d\le6$ 涵盖。三维体相结论要求三个方向均穷竭。Majorana 参数始终为零；不对非零 Majorana 项断言 (29) 及所算通道。证明假设 $g>0$，不把 $g\downarrow0$ 与基态极限交换。子格酉变换使负 $t$ 具有相同响应。激发简并已由 (9) 的谱投影涵盖。

键的规范不变含义是实标量 $\operatorname{Re}(\phi_x^\dagger W(U_{xy})\phi_y)$，或 (28) 中的范数失配。协变性 $D(W(k)\phi)=L(k)D(\phi)L(k)^T$ 与单态 $A$ 一起，使普通源迹在源与链路的同时变换下不变，也包括所述时间输运。具体地，在有界源球上，令 $\mathcal A_{\rm ext}$ 为有限链路／源数据的有界连续函数代数，并令

$$
(\mathbb E_G f)(U,\phi)=\int_{G_6^\Lambda}f(k\cdot U,k\cdot\phi)\,dk.
$$

归一化 Haar 不变性给出 $\mathbb E_G^2=\mathbb E_G$，其像恰为不动点代数 $\mathcal A_{\rm ext}^{G_6^\Lambda}$。迹与补偿键都是不动点，故其系数下降到此不变代数。该操作投影的是读数，不是物质真空。真正动力学规范理论的物理 Hilbert 投影则是规范与物质态上的 $P_G=\int\mathcal R(k)dk$，物理迹须对不变 Hamilton 算子包含此投影。这是不同操作，不必保持此处计算的未投影响应。补偿键是允许的不变读数，未饱和带荷源或规范可变希格斯单点函数则不是。(7) 中没有规范场测度或 Gauss 投影，也不向该不同动力学问题转移谱隙。

负质量反映物质能量对外部线性配对源的凹性。在正时间归一化下，其首项质量比为

$$
\frac{a_H}{Z_\tau}=-\epsilon^2
\frac{(8/5)M_\ell+(20/17)M_q}{(332/125)M_\ell+(6828/4913)M_q}+O(t^2).
$$

这是外源响应读数，并非选定的希格斯真空或观测到的希格斯质量。(5) 不含动力学标量积分、稳定势、选定半径、非零规范可变期望、Lorentz 重构或绝对标定。所建立的相互作用结论是：有隙原镜像物质提供正的希格斯输运首项及非负时间谱权重，而同一真空的规范方格能量保留相反的 Wilson 刚度符号。这一限定结果不改变共同模型 Q1–Q4 的完成数。

:::

## 参考文献

- [H.6.1–H.6.6：精确谱源及 CAR／时间约定][H6]。
- [第七章 §7.3.4：原格点谱隙、冻结壁谱隙及带符号的未配对方格系数][Ch7]。
- [附录 A：占据块、格点秩／约化密度计算及“冻结链路与强电场的总谱隙”][A]。第 6 节针对新增源及复标架界，具体落实对易偶产生算子的支撑计数。
- S. Bravyi、D. DiVincenzo、D. Loss，[*Polynomial-time algorithm for simulation of weakly interacting quantum spin systems*，arXiv:0707.1894v1，§§2.1–2.4，尤见引理 1–2 及式 (8)、(14)、(17)][BDL]。第 6.2 节在使用处注明此 Kirkwood–Thomas 对易产生算子前驱方法；未将其量子比特稳定性定理用于本壁。
- [H.3.1：原欧氏正则化与普通／宇称闭合][H3]；[H.5.1：原模型的精确因子分解范围][H5]。此处未提取独立二次因子。
- D. A. Yarotsky，[*Ground states in relatively bounded quantum perturbations of classical lattice systems*，定理 1](https://arxiv.org/html/math-ph/0412040)。不以其周期立方体表述与存在性小量常数推断开盒源导数；定量开盒论证见第 6.2–6.3 节。

[H6]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-spectral-higgs.md
[Ch7]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability
[A]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-h16-odd-threshold.md
[H3]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md
[H5]: https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-quadratic-factor.md
[BDL]: https://arxiv.org/html/0707.1894v1#S2
