# 原生源保持回返的逐点渐近

原生指令按各自真实时长完成时，平稳源状态的回返是否仍有[历元与 Abel 平均中的对数首项](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)？有。在一条固定完整轨道上，首项系数相同；原始 Palm 准备另乘最短时长与平均时长之比。证明先在每一个时长层上保留原生三角形结构，再控制由实际时长决定的矩阵乘积，最后对完整持久标记先验作一致的阈值夹逼。这样既允许格点钟，也保留平稳切口的长度偏置。

以下是既定 `MODEL` 内的 `ARGUED` 书面推导。经典 RH 的已证冻结输入为 [@thm-ou-ch03-imported-rh]，对应声明为 [D5.S3.Zeros.GRH.riemannHypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis)。它提供零点的临界线位置；下面的时钟、条件抽样与准备仍是模型合同，本页不赋予新推导 Lean 验证身份。

## 固定轨道、准确切口与逐点结论 {#ou-native-pointwise-return-law}

固定一条完整有限有符号轨道或完整射线轨道 $O$，$d=|O|$；源状态读数与 $d$ 的选择一致。每个字面地址
$g_bq=s_\alpha q\bar s_\beta$，$\alpha,\beta\in\{\pm1\}^3$，都在严格有符号守卫 $0<u_b(q)=q\cdot g_bq<1$ 下按原重数计入，包括逆地址。保持原条件地址律

$$
\begin{aligned}
K_z(q,b)&=\frac{w(u_b(q))u_b(q)^z}{D_O(z)},\qquad z=\kappa\lambda,\\
D_O(z)&=\sum_{b\text{ 合法于 }q}w(u_b(q))u_b(q)^z,
\qquad 0<w(v)<\infty.
\end{aligned}
$$

其中各权重固定，$0<\kappa<\infty$；轨道传递性使 $D_O(z)$ 与 $q$ 无关。该律给定持久标记与全部历元过去，在每一步都成立；标记只抽一次。实际保持时长为 $\tau_b(q)=-\log u_b(q)$。不能把一边缘分布相同但条件组成不同的过程代入此结论。

把不同合法重叠按 $U=v_1>\cdots>v_k$ 排列，置

$$
\begin{aligned}
\tau_i&=-\log v_i,\qquad
\delta=\tau_1>0,\qquad L=\tau_k<\infty,\\
b_i&=\log(U/v_i)=\tau_i-\delta,\qquad
n_0=d,\qquad \Delta_i=n_{i-1}-n_i.
\end{aligned}
$$

这里 $n_j$ 是只使用重叠至少 $v_j$ 的边图的连通分支数。完整急角可达性给 $n_k=1$；重叠保持的群传递作用把各分支互换，所以每个分支大小为 $d/n_j$。这些是[原生层图](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-levels)，不是删去地址后重新选定的物理模型。

原生完整时长计数 $c_i$ 在轨道上与源点无关。设 $a_i=c_iw(v_i)>0$，并写

$$
\begin{aligned}
Z(z)&=\sum_{i=1}^k a_i e^{-b_i z},\qquad
f_i(z)=\frac{a_i e^{-b_i z}}{Z(z)},\\
m_z&=\sum_i\tau_i f_i(z),\qquad
\bar m_O=\sum_\lambda p_\lambda m_{\kappa\lambda}.
\end{aligned}
$$

$Z(z)$ 只是本轨道的相对行归一化，不是零点先验的 $Z_a(u)$。由[原始平稳准备](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)，给定 $z$，切口源点均匀，待完成时长取 $\tau_i$ 的概率为 $\tau_i f_i(z)/m_z$，其剩余时间在 $(0,\tau_i)$ 均匀。随后完整时长独立同分布为 $f_i(z)$；源在半开保持区间中不变，历元取刚到达的源。切口不额外揭示未来终点。

保留[完整有符号、按重数计的 Poisson 先验](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)。正纵坐标 $\lambda$ 的重数为 $m_\lambda$ 时，

$$
\begin{aligned}
p_\lambda&=\frac{a m_\lambda}{Z_a(u)}
\left[\frac1{a^2+(u-\lambda)^2}+\frac1{a^2+(u+\lambda)^2}\right],\\
q(T)&=\sum_{\lambda>T}p_\lambda
\sim A\frac{\log T}{T},\qquad A=\frac a{\pi Z_a(u)}.
\end{aligned}
$$

其中 $a>0,u\in\mathbb R$ 固定。两符号与所有重数已计入 $p$；只因条件核依赖绝对纵坐标才作此合并。尾式由带重数的 Riemann–von Mangoldt 计数及分部求和得到，推导见上述链接。没有零点单性、有限窗重归一化或纵坐标矩前提。

给定 $z$，记真实平稳源保持回返为 $r_z(t)$。两种时间标记律及其回返是

$$
\begin{aligned}
r_z(t)&=\Pr_z(X(t)=X(0)\mid O),\\
\alpha_\lambda^p&=p_\lambda,\qquad
\alpha_\lambda^{\rm Palm}=\frac{p_\lambda m_{\kappa\lambda}}{\bar m_O},\\
R_\alpha(t)&=\sum_\lambda\alpha_\lambda r_{\kappa\lambda}(t).
\end{aligned}
$$

**逐点回返结论。** 令 $h(t)=\log\log t/\log t$，$t>e$。在实数时间 $t\to\infty$ 时，

$$
\begin{aligned}
R_p(t)-\frac1d&=C_Oh(t)+o(h(t)),\\
R_{\rm Palm}(t)-\frac1d
&=\frac\delta{\bar m_O}C_Oh(t)+o(h(t)),\\
C_O&=\frac{a\kappa}{\pi Z_a(u)d}\sum_{i=1}^k\Delta_i b_i.
\end{aligned}
$$

$C_O>0$ 当且仅当顶重叠图不连通，即 $n_1>1$。若 $n_1=1$，则存在本轨道常数 $C,c>0$，使每个有限 $z\ge0$ 都满足 $|r_z(t)-1/d|\le Ce^{-ct}$，两种完整先验混合也满足同一界。下面直接证明逐点结论；Abel 变换不承担这一步推断。

## 单个真实时长层上的三角形 {#ou-native-duration-layer-triangles}

令 $A_i(x,y)$ 计数从 $x$ 到 $y$、时长恰为 $\tau_i$ 的所有合法地址，置 $M_i=A_i/c_i$。于是原联合核恰好分解为

$$
Q_z(\tau_i)=f_i(z)M_i,\qquad
P_z=\sum_i f_i(z)M_i.
$$

同一时长的权重与标记因子在条件化中消去，所以 $M_i$ 与 $z,w$ 无关。逆地址使 $A_i$ 对称，常数行和使 $M_i$ 随机。下面需要比平均核的谱界更强的逐层谱界。

对 $s_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$ 有 $s_\alpha^3=-1$，故每个双侧字母 $g=g_b$ 满足 $g^3=I$，其逆字面地址是 $(-\alpha,-\beta)$。正交性给

$$
x\cdot gx=gx\cdot g^2x=g^2x\cdot x.
$$

若第一边合法，三个点互异，三条边及反向边具有同一重叠、同一时长。固定点的重叠为一，被严格守卫排除。射线商上也不能出现二周期；有符号三循环若使两个点互为负号，就会违背 $g^3=I$ 或严格急角。因此同一论证适用于完整射线读数，不要求群作用自由。

对每对逆地址，把每个合法三循环的无向邻接矩阵记为 $T$，在其三个顶点度数为二。其特征值为 $2,-1,-1$，故 $T\ge-\tfrac12\operatorname{diag}(\deg T)$。把这些不等式按全部地址重数求和，右边成为 $-c_iI/2$，得到

$$
-\tfrac12 I\le M_i\le I,\qquad
I-M_i^2\ge\tfrac12(I-M_i).
$$

上界来自对称随机矩阵的收缩性；后一式也可逐特征值核对：$1-r^2\ge(1-r)/2$ 对 $-1/2\le r\le1$ 成立。此处三循环是在同一时长层内求和，不能只从 $P_z\ge-I/2$ 反推该结论。

最后，给定完整时长序列，完成指令后的状态转移恰是相应 $M_i$ 的有序乘积。确实每一步联合条件概率为 $f_i(z)M_i(x,y)$，而 $f_i(z)$ 不依赖源与过去；逐步相乘并对状态求和给时长的乘积律。准确平稳切口给定当前源 $x$ 的第一边联合律为

$$
\Pr_z(\tau_0=\tau_i,\ X_{\rm next}=y,\ r\in dr\mid X(0)=x)
=\frac{Q_z(\tau_i)_{xy}}{m_z}\,dr,
\qquad 0<r<\tau_i.
$$

对 $y$ 求和表明切口时长与剩余时间的律不依赖均匀初源；条件后继仍是 $M_i$。往后时长按原 $f_i(z)$ 独立抽取，也独立于待完成时长及剩余时间。这是原条件地址律及平稳占据公式的推论，没有引入新的独立更新假设。

## 真实完成次数下的一致乘积估计 {#ou-native-stopped-duration-product}

固定层阈值 $j$。只为估计，沿用原过程的全部时长、待完成边剩余时间与完成时刻，把时长层 $i>j$ 的**状态移动**换成恒等，把其余状态矩阵保留：

$$
B_i^{(j)}=\begin{cases}M_i,&i\le j,\\ I,&i>j.\end{cases}
$$

这是证明中的比较过程；所要断言的仍是原过程。记 $\Pi_j$ 为在前 $j$ 层图各分支内取均值的正交投影，$H_j=I-\Pi_j$。此处 $H_j$ 是投影，和最后比较中的生成元 $H_z$ 不同。所有 $B_i^{(j)}$ 固定分支常数并与 $\Pi_j$ 交换，且是范数至多一的对称矩阵。其平均的 Laplacian 为

$$
\mathcal L_j(z)=\sum_{i\le j}f_i(z)(I-M_i).
$$

令 $a_*=\sum_i a_i$。由于 $Z(z)\le a_*$ 且 $b_i\le b_j$ 对 $i\le j$，二次型意义下

$$
\mathcal L_j(z)\ge e^{-b_jz}\mathcal L_j^0,
\qquad
\mathcal L_j^0=\sum_{i\le j}\frac{a_i}{a_*}(I-M_i).
$$

其能量是正系数的边差平方和，故 $\ker\mathcal L_j^0=\operatorname{ran}\Pi_j$。有限维紧致性给在 $\operatorname{ran}H_j$ 上的最小特征值 $\gamma_j>0$。各非平凡分支含三循环；若补空间为空，则比较回返已等于投影，以下界按零误差理解。逐层三角形界推出

$$
\sum_i f_i(z)(B_i^{(j)})^2
\le I-\tfrac12\mathcal L_j(z)
\le (1-\tfrac12\gamma_j e^{-b_jz})I
\quad\hbox{在 }\operatorname{ran}H_j\hbox{ 上}.
$$

设 $I_1,I_2,\ldots$ 是待完成边之后的独立时长层标签，$\Pr(I_l=i)=f_i(z)$，并置
$Y_n=H_jB_{I_1}^{(j)}\cdots B_{I_n}^{(j)}$。用未归一化 Hilbert–Schmidt 范数，条件于前 $n$ 次抽样，有

$$
\begin{aligned}
\mathbb E(\|Y_{n+1}\|_{\rm HS}^2\mid I_1,\ldots,I_n)
&=\operatorname{tr}\!\left[Y_n
\Big(\sum_i f_i(z)(B_i^{(j)})^2\Big)Y_n^*\right]\\
&\le(1-\tfrac12\gamma_j e^{-b_jz})\|Y_n\|_{\rm HS}^2,\\
\mathbb E\|Y_n\|_{\rm HS}^2
&\le(d-n_j)\exp(-\tfrac12\gamma_jn e^{-b_jz}).
\end{aligned}
$$

各行都位于 $\operatorname{ran}H_j$，故中间二次型界可用。矩阵不必两两交换；只使用新标签与过去独立。

现在保留由真实时长决定的完成次数。待完成边剩余时间至多 $L$，其后每个完整时长也至多 $L$。所以到 $t$ 至少完成
$n(t)=\max\{0,\lfloor t/L\rfloor-2\}$ 个待完成边之后的完整指令。对 $t\ge6L$，有 $n(t)\ge t/(2L)$。给定整条时长序列，比较转移是待完成边因子、前 $n(t)$ 个因子及其余已完成因子的乘积。前后因子都是保持 $\Pi_j$ 的收缩，故逐路径有

$$
\|\text{比较转移}-\Pi_j\|_{\rm HS}\le\|Y_{n(t)}\|_{\rm HS}.
$$

这一步仅用完成次数的确定下界，不把停止下标当作独立随机变量，也不使用可选停止。令比较平均转移为 $F_z^{(j)}(t)$，其均匀源回返为 $r_z^{(j)}(t)=d^{-1}\operatorname{tr}F_z^{(j)}(t)$。由 Jensen、Cauchy–Schwarz 与 $\operatorname{tr}\Pi_j=n_j$，

$$
\begin{aligned}
\left|r_z^{(j)}(t)-\frac{n_j}{d}\right|
&\le d^{-1/2}\mathbb E\|Y_{n(t)}\|_{\rm HS}\\
&\le C_j\exp(-c_jt e^{-b_jz}),\qquad t\ge6L.
\end{aligned}
$$

常数只依赖固定轨道与固定权重，不依赖任一有限 $z\ge0$。原生切口的长度偏置不妨碍此界，因为第一个因子也是收缩；本证明没有改动其分布。

## 弱层耦合与真实时间平台 {#ou-native-pointwise-layer-plateaus}

对 $j<k$，原历元抽中弱层的概率满足

$$
\varepsilon_j(z)=\sum_{i>j}f_i(z)
\le\frac{\sum_{i>j}a_i}{a_1}e^{-b_{j+1}z},
$$

因为 $Z(z)\ge a_1$。平稳切口的待完成边落入弱层的概率不超过 $(L/\delta)\varepsilon_j(z)$，由其长度偏置及 $m_z\ge\delta$。把原过程与比较过程用同一初始源、同一时长记录、同一剩余时间、同一强层后继随机选择耦合；在首次完成弱层移动之前，状态完全相同。

每个后续完整时长至少 $\delta$，所以到 $t$ 只需考虑前 $\lfloor t/\delta\rfloor+2$ 个后续抽样。即使实际完成数依赖这些抽样，确定前缀上的并集界仍给

$$
|r_z(t)-r_z^{(j)}(t)|
\le\left[\frac L\delta+\lfloor t/\delta\rfloor+2\right]\varepsilon_j(z).
$$

因此得到逐点证明所需的一致估计：对 $t\ge6L,z\ge0$，

$$
\left|r_z(t)-\frac{n_j}{d}\right|
\le C_j\exp(-c_jt e^{-b_jz})
+C_j(1+t)e^{-b_{j+1}z}.
$$

当 $j=k$，比较过程就是原过程，第二项为零。这既控制了高标记下的弱层等待，也控制了强层内部松弛，保持原始钟、条件律与准确切口，不依赖一般更新定理的一致速率。

## 完整先验的阈值夹逼 {#ou-native-pointwise-full-prior}

若 $k=1$，下一节的指数界直接完成结论。否则对 $j\ge2$ 令

$$
T_j(t)=\frac{\log t}{\kappa b_j},\qquad
S_t(\lambda)=\frac1d\sum_{j=2}^k\Delta_j
\mathbf1_{\{\lambda>T_j(t)\}}.
$$

固定 $0<\eta<1/4$，剔除各闭区间
$[(1-\eta)T_j(t),(1+\eta)T_j(t)]$。在余下任一标记处，满足 $\kappa b_i\lambda<\log t$ 的层构成前缀 $1,\ldots,j$；此时 $1/d+S_t(\lambda)=n_j/d$。若 $j\ge2$，有 $\kappa b_j\lambda<(1-\eta)\log t$；若 $j<k$，有 $\kappa b_{j+1}\lambda>(1+\eta)\log t$。对于 $j=1$，$b_1=0$ 已给第一项的指数界。平台估计遂一致给

$$
\left|r_{\kappa\lambda}(t)-\frac1d-S_t(\lambda)\right|
\le C e^{-ct^\eta}+Ct^{-\eta}=o(h(t))
$$

于所有未剔除标记，常数可对有限多个层取共同值。小标记也在此界内，无须用逐标记极限充当一致速率。

在剔除带上，实际回返与 $1/d+S_t$ 都在 $[0,1]$，误差至多一。为把端点原子也包括在上界中，把闭带外扩为用 $2\eta$ 的半开带；其 $p$ 质量至多

$$
\sum_{j=2}^k
\{q((1-2\eta)T_j(t))-q((1+2\eta)T_j(t))\}.
$$

由已知尾式，对任意固定 $c>0$，

$$
\frac{q(cT_j(t))}{h(t)}\longrightarrow\frac{A\kappa b_j}{c}.
$$

因此上述带质量除以 $h(t)$ 的上极限为 $O(\eta)$。端点阈值相等的标记也已包含；不要求零点间距或单性。先取 $t\to\infty$ 再取 $\eta\downarrow0$，得到

$$
\begin{aligned}
\sum_\lambda p_\lambda
\left(r_{\kappa\lambda}(t)-\frac1d\right)
&=\sum_\lambda p_\lambda S_t(\lambda)+o(h(t)),\\
\sum_\lambda p_\lambda S_t(\lambda)
&=\frac1d\sum_{j=2}^k\Delta_jq(T_j(t))
=C_Oh(t)+o(h(t)).
\end{aligned}
$$

这是相对首项误差的控制，不是从 Abel 估计或无速率的有界收敛推来的结论。全部求和均使用完整先验。

对 Palm 准备，有限正时长律给 $\delta\le m_z\le L$，且 $m_z\to\delta$。后者由 $b_1=0<b_i$ 对 $i>1$，直接从 $f_i(z)$ 得到；收敛对 $z\ge\kappa T$ 一致。因此

$$
\left|\sum_{\lambda>T}\frac{p_\lambda m_{\kappa\lambda}}{\bar m_O}
-\frac\delta{\bar m_O}q(T)\right|
\le\frac{q(T)}{\bar m_O}
\sup_{\lambda>T}|m_{\kappa\lambda}-\delta|=o(q(T)).
$$

用此 Palm 尾式重复同一带质量夹逼即得第二个系数。$0\le r_z(t)\le1$、两先验都归一化，确保概率混合存在；上述一致平台与显式带质量才确保锐渐近的极限通过。未对不同轨道交换任何极限。

## 零系数、相位与严格边界 {#ou-native-pointwise-boundaries}

因 $b_1=0$、$b_j>0$ 对 $j\ge2$，且
$\sum_{j=2}^k\Delta_j=n_1-1$，故在正增益下 $C_O>0$ 恰等价于 $n_1>1$。若 $n_1=1$，$\Pi_1$ 已是全局均值投影。对原矩阵直接用

$$
I-\sum_i f_i(z)M_i^2
\ge\tfrac12(I-P_z)
\ge\tfrac12e^{-b_1z}\mathcal L_1^0
=\tfrac12\mathcal L_1^0
$$

于常数的正交补上，其正下界与标记无关。重复停止乘积证明给原过程统一指数界，再对任一时间标记律积分。这证明了零系数情形的更强结论，而非仅写 $o(h(t))$。

若所有合法时长都等于 $\ell$，归一化使核 $P$ 与标记无关，$m_z=\ell$。准确平稳相位在 $t/\ell=n+\theta$、$n=\lfloor t/\ell\rfloor$、$0\le\theta<1$ 时给

$$
F_z(t)=(1-\theta)P^n+\theta P^{n+1}.
$$

因为均匀初相位使完成次数恰为 $n$ 或 $n+1$，概率分别是 $1-\theta,\theta$；边界 $\theta=0$ 也成立。合法 Hurwitz 完整十二射线分支有 $\ell=\log2$，其[原始谱](appendix-h-native-reflection-and-elapsed-time.md#ou-native-body-support-retention-detail)为 $1,-1/2,0$，重数 $1,2,9$。所以 $n\ge1$ 时

$$
R(t)-\frac1{12}
=\frac16\left(-\frac12\right)^n
\left(1-\frac32\theta\right).
$$

它有真实的相位振荡与负回返超额，却指数趋零；$n=0$ 时应使用含 $P^0=I$ 的完整插值式。多时长的格点钟与非格点钟都已由停止乘积界覆盖。被控制的是源状态，不是整个年龄、相位或持久标记过程；证明没有假设回返超额非负。

在 $\kappa=0$ 边界，所有标记给相同固定有限核；对完整连通图重复原矩阵乘积界即得指数回返松弛。一组有限的有限标记也各有正谱隙，取其最小值给指数界。这些准备没有正的完整尾阈值机制；不声称正增益公式对 $\kappa\downarrow0$ 一致。

有多个时长时，每个有限 $z$ 的所有层概率都正，故 $m_z>\delta$，从而 $\bar m_O>\delta$。因此正系数情形的 Palm 首项严格小于分支首项；乘子 $\delta/\bar m_O=1$ 当且仅当所有合法时长相同。若 $C_O=0$，两个对数系数都为零，即使乘子小于一。

所有估计常数可依赖固定轨道、时长上下界及有限正权。权重趋零或无穷时不保证一致；零权、删去逆地址或重数、无限增益、改变条件抽样、预见后继的切口，以及隐藏状态跳跃的圆弧体商均不在此结论中。

作为正系数算例，[完整有符号 Pell 轨道](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)的 $q=(1+2j+2k)/3$ 有 $d=288,n_1=24,n_2=1$，且 $U=17/18,v_2=8/9$。代入已证明的层计数得

$$
R_p(t)-\frac1{288}
\sim\frac{23a\kappa}{288\pi Z_a(u)}\log\frac{17}{16}\,h(t).
$$

Palm 系数再乘 $\log(18/17)/\bar m_O$。这里没有使用 96 状态整前缀的计数。

## 相同慢首项与不同的素数外钟 {#ou-native-prime-pointwise-comparison}

仅在已发表的[完整射线轨道素数簇合同](appendix-h-actual-guarded-intrinsic-epoch.md#ou-original-prime-directed-clusters)内比较。它使用分支时间标记律 $p$、相同 $P_z$ 与 $H_z=(I-P_z)/m_z$；固定有限 $N$ 且 $a_N>0$ 的共同速率校准给保守端点转移

$$
e^{-tf_N(H_z)},\qquad
f_N(E)=\frac{\psi_N(E)}{a_N},\qquad
\psi_N(E)=\sum_s v_N(s)(1-e^{-sE}),\quad
a_N=\sum_s s v_N(s),
$$

其中有限个 $s>0$ 的速率 $v_N(s)$ 非负且至少一个为正。该端点钟保留簇内有向地址词，多个微事件可同刻发生。它不等于原生保持过程。

此固定 $N$ 也有分支系数 $C_O$。确实 $f_N(0)=0,f_N'(0)=1$，且 $f_N(E)>0$ 对 $E>0$；在公共紧区间 $[0,2/\delta]$ 上，$f_N(E)/E$ 连续延拓于零且有有限正上下界。[层谱隙](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) $\nu_{j,l}(z)\sim c_{j,l}e^{-b_jz}$ 因 $\delta\le m_z\le L$，经 $f_N(\nu_{j,l}(z)/m_z)$ 后保持相同指数与重数。每个 $b_j>0$ 模态的 $e^{-tf_N(\nu/m_z)}$ 在阈值带外分别一致趋于零和一；$b_j=0$ 模态有统一正下界而指数衰减。逐模态使用上一节的带质量夹逼，有限求和即给

$$
\sum_\lambda p_\lambda\frac1d\operatorname{tr}e^{-tf_N(H_{\kappa\lambda})}
-\frac1d=C_Oh(t)+o(h(t)).
$$

这里对有界标记区间的下界来自有限维连续性与连通性；高标记区间用所列层谱展开。所有常数可依赖此固定 $N$，没有 $N,t$ 的联合极限。

两钟在短时已有严格区别。对原生平稳切口，$0<t<\delta$ 至多完成一条指令，每条合法边都改变源状态或完整射线。由剩余时间密度，

$$
\Pr_z(\hbox{一次完成于 }(0,t])
=\sum_i\frac{f_i(z)}{m_z}\int_0^t dr
=\frac t{m_z},\qquad
r_z^{\rm native}(t)=1-\frac t{m_z}.
$$

对素数外钟，$1-e^{-sE}<sE$ 对 $s,E>0$，故 $0<f_N(E)<E$。严格守卫给 $P_z(x,x)=0$，所以 $d^{-1}\operatorname{tr}H_z=1/m_z$；连通性给 $d-1$ 个正能量。因此每个 $t>0$ 都有

$$
\begin{aligned}
\frac1d\operatorname{tr}e^{-tf_N(H_z)}
&>1-\frac t d\operatorname{tr}f_N(H_z)\\
&>1-\frac t{m_z}
=r_z^{\rm native}(t),\qquad 0<t<\delta.
\end{aligned}
$$

第一严格号使用正能量上的 $e^{-tx}>1-tx$；第二号使用 $f_N(E)<E$。在完整 $p$ 下逐项混合仍严格，所有项有界。相同微事件强度数出了簇内指令，而端点回返可隐藏闭词，所以强度匹配不迫使两时回返相同。

共同慢首项甚至不能确定绝对时间标度，因为每个固定 $c>0$ 都有 $h(ct)/h(t)\to1$。原生完整源律的[准确恢复](appendix-h-actual-guarded-intrinsic-epoch.md#ou-original-prime-cluster-recovery)仍使用其规定的密度 $W=\tau_0/m_z$ 与独立相位种子；[反射与同时事件合同](appendix-h-actual-guarded-intrinsic-epoch.md#ou-original-prime-cluster-clock-choice)也各自保留。源回返松弛仍兼容[跳跃窗的持久标记记忆](appendix-h-native-reflection-and-elapsed-time.md#ou-native-window-memory)。选择物理钟、权重、增益及原生门到真实圆弧体联络的对应，仍是统一目标中需要解决的问题。
