# 原生源保持回返的逐点渐近

有限窗中的后验与付费回返由[完整门址记录](appendix-h-native-record-posteriors.md)先行说明。那里恢复的是有符号原生态，保留每次失败与原始历时；本页的长期分布回返则比较平稳概率，二者采用各自的验收对象。

原生指令按各自真实时长完成时，平稳源状态的回返是否仍有[历元与 Abel 平均中的对数首项](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)？有。在一条固定完整轨道上，首项系数相同；原始 Palm 准备另乘最短时长与平均时长之比。证明先在每一个时长层上保留原生三角形结构，再控制由实际时长决定的矩阵乘积，最后对完整持久标记先验作一致的阈值夹逼。这样既允许格点钟，也保留平稳切口的长度偏置。

对整个原有理高度准备或实 Haar 准备，回返总趋于其准确平衡基线；锐对数首项则需要跨轨道控制。[实际权重的对数延迟矩](#ou-native-geometric-return-control)足以恢复它。[同一个全域合法 Borel 权重](#ou-native-geometric-return-counterexample)却使三种原准备的归一化回返上极限均为无穷，说明有限全局平均持时本身不够。论证依次给出局部逐点证明、整个准备的准确归一化与极限通过条件，再构造原生慢模态并证明其速率障碍。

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
\quad\text{在 }\operatorname{ran}H_j\text{ 上}.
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

## 整个几何准备的基线与普通极限 {#ou-native-geometric-return-baselines}

从一条轨道走向整个原载体，问题变成：轨道上的逐点首项能否穿过几何积分？普通极限总能通过，除以 $h(t)$ 后则需要额外控制。本节起固定原发表的源射线读数 $X(t)=[q_{N(t)}]$，$O$ 表示其完整射线分支，$d(O)=|O|\le144$。若由有符号轨道索引同一准备，应取其大小的一半作为这里的 $d$；有符号状态回返是另一个观测量。

令 $\eta$ 分别为[原有理高度律或另行指定的实 Haar 律](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)，$\nu$ 为它在完整射线分支上的推前。沿用全部原生时长、全部地址重数及完整 $p_\lambda$，记

$$
\begin{aligned}
m_{O,\lambda}&=m_O(\kappa\lambda),&
\bar m(O)&=\sum_\lambda p_\lambda m_{O,\lambda},\\
B_\eta(z)&=\int m_O(z)\,d\nu,&
M_\eta&=\int\bar m(O)\,d\nu,\\
\delta(O)&=\min T_O,&L(O)&=\max T_O,\\
D_\eta&=\int\delta(O)\,d\nu.&
\end{aligned}
$$

这里 $0<\delta\le m_{O,\lambda}\le L<\infty$ 逐轨道成立；原几何均值界给 $B_\eta(z)\ge b_\eta>0$ 与 $M_\eta<\infty$，可取

$$
b_\mu=\frac{24\log2}{Z},\qquad
b_{\rm Haar}=\frac12\log\frac{256}{253}.
$$

$Z$ 仍为原**有符号点**高度律的归一化常数。三种平稳准备在不变标签 $(O,\lambda)$ 上的时间概率，以及各自的平衡基线，准确为

$$
\begin{aligned}
d\alpha_{\rm comp}&=p_\lambda\,d\nu,&
E_{\rm comp}&=\int\frac1{d(O)}\,d\nu,\\
d\alpha_{\rm Palm}&=\frac{p_\lambda m_{O,\lambda}}{M_\eta}\,d\nu,&
E_{\rm Palm}&=\frac1{M_\eta}\int\frac{\bar m(O)}{d(O)}\,d\nu,\\
d\alpha_{\rm mark}&=\frac{p_\lambda m_{O,\lambda}}{B_\eta(\kappa\lambda)}\,d\nu,&
E_{\rm mark}&=\int\sum_\lambda
\frac{p_\lambda m_{O,\lambda}}{B_\eta(\kappa\lambda)d(O)}\,d\nu.
\end{aligned}
$$

每个标签内仍使用前述准确平稳切口。$\alpha_{\rm Palm}$ 是**原乘积历元律**的悬挂：其轨道边际为 $\bar m\,d\nu/M_\eta$，给定轨道后的标记律才是 $p_\lambda m_{O,\lambda}/\bar m$。直接对局部 Palm 结论按 $\nu$ 平均会改变准备。$\alpha_{\rm mark}$ 的每个标记另除以 $B_\eta(\kappa\lambda)$，是第三种准备。分量准备允许无限全局事件强度，仍是平稳概率。

高度律在一个完整射线分支上的质量是
$\nu(O)=2d(O)h(O)^{-6}/Z$，故
$E_{\rm comp}=(2/Z)\sum_O h(O)^{-6}$；另外两式保留所示时长偏置。这些是同一不变分支内的回返基线，不是两个独立全局源点的碰撞概率。

Haar 几何下，忠实有效射影群 $\bar G$ 的阶为 $144$。每个非恒等元素的射线固定集包含于其四维正交代表的 $+1$ 或 $-1$ 特征子空间；这些是有限个真线性截面，Haar 测度为零。因此 $d(O)=144$ 几乎处处。三种时间概率都对 $\nu\times p$ 绝对连续，故三个 Haar 基线均为 $1/144$。

**无条件普通收敛。** 对每一个合法的共同正有限 Borel 权重 $w$，两种几何、三种准备均有

$$
R_\alpha(t):=\int r_{O,\kappa\lambda}(t)\,d\alpha(O,\lambda)
\longrightarrow E_\alpha\qquad(t\to\infty,\ t\in\mathbb R).
$$

事实上，固定 $O,\lambda$ 时，在[停止乘积估计](#ou-native-stopped-duration-product)中取全部时长层便给 $r_{O,\kappa\lambda}(t)\to1/d(O)$。被积函数在 $[0,1]$ 内，每个 $\alpha$ 是固定概率，有界收敛遂适用。对于任意趋向无穷的实数序列均如此，所以这是完整实时间极限。

这里也没有隐含可测选择。所有轨道函数都可在原球面上计算，再按 $\eta$ 积分。有限群作用、解析重叠、严格守卫、Borel 权重、有限正行归一化均为 Borel；分支大小与有限层图连通性也是有限关系的 Borel 判定。对固定 $t$，按 $\lceil t/\delta(O)\rceil$ 分成可数个 Borel 集后，切口积分及有限个原生路径概率给出回返的可测性。完整可数标记和保持可测性。

## 锐首项需要怎样的跨轨道控制 {#ou-native-geometric-return-control}

在每个完整射线分支上，令 $C(O)$ 为[固定轨道系数](#ou-native-pointwise-return-law)，所有 $n_j,\Delta_j$ 也在该射线图上计算。只用重叠至少 $1/2$ 的地址已经连通，所以 $\Delta_j>0$ 的每个 $j\ge2$ 都有 $v_j\ge1/2$。于是

$$
0\le C(O)\le A\kappa\log2,\qquad
0<\delta(O)\le\log2,\qquad A=\frac a{\pi Z_a(u)}.
$$

由 $m_O(z)\to\delta(O)$、$m_O(z)\le L(O)$ 及原几何可积界，有
$B_\eta(z)\to D_\eta$；因 $B_\eta(z)\ge b_\eta$，还得 $D_\eta\ge b_\eta>0$。因而以下候选系数在所有合法权重下都有限：

$$
K_{\rm comp}=\int C\,d\nu,\qquad
K_{\rm Palm}=\frac1{M_\eta}\int\delta C\,d\nu,\qquad
K_{\rm mark}=\frac1{D_\eta}\int\delta C\,d\nu.
$$

系数可积还不保证归一化余项可积。为明确需要控制什么，置

$$
\begin{aligned}
F_O(t)&=\sum_\lambda p_\lambda(r_{O,\kappa\lambda}(t)-1/d(O)),\\
V_O(t)&=\sum_\lambda p_\lambda m_{O,\lambda}(r_{O,\kappa\lambda}(t)-1/d(O)),\\
U_O(t)&=\sum_\lambda\frac{p_\lambda m_{O,\lambda}}{B_\eta(\kappa\lambda)}
(r_{O,\kappa\lambda}(t)-1/d(O)).
\end{aligned}
$$

逐轨道有 $F_O/h\to C$、$V_O/h\to\delta C$。第三个极限需单独核对：固定 $O$ 时，$m_{O,\lambda}/B_\eta(\kappa\lambda)\to\delta(O)/D_\eta$，且该比不超过 $L(O)/b_\eta$。因此

$$
\sum_{\lambda>T}\frac{p_\lambda m_{O,\lambda}}{B_\eta(\kappa\lambda)}
\sim\frac{\delta(O)}{D_\eta}q(T).
$$

把此有限测度的尾式代入[完整先验阈值夹逼](#ou-native-pointwise-full-prior)，带外误差乘其有限总质量，带内用其尾差，便得 $U_O/h\to\delta C/D_\eta$。这一步只在固定轨道上，尚未交换几何极限。

如果上述某一归一化族在 $\nu$ 下对所有充分大实时间一致可积，则其相应逐点极限可在 $L^1(\nu)$ 中通过。具体说，截到绝对值至多 $K$ 后用有界收敛；一致可积使截去部分的积分一致趋零，极限函数的尾部由 Fatou 控制。任取实时间序列即可完成极限。此条件是 $L^1$ 通过的充分条件；带符号的单个积分可能因抵消而收敛，不宣称一致可积对那种标量收敛必要。

下面给出由**实际共同权重**计算的充分条件，而不假设统一谱隙。定义

$$
\begin{aligned}
\rho(O)&=\frac{\min\{w(v):v\text{ 合法且 }v\ge1/2\}}
{\max\{w(v):v\text{ 合法}\}}\in(0,1],\\
c_0&=\frac1{32\cdot288\cdot287},\\
T(O)&=\max\left\{e,6L(O),\frac{8L(O)}{c_0\rho(O)}\right\},
\qquad G(O)=1+\log T(O).
\end{aligned}
$$

强边集非空且连通，每个轨道只有有限个重叠，所以这些数逐轨道有限。若

$$
\int G\,d\nu<\infty,
$$

则 $R_{\rm comp}(t)-E_{\rm comp}=K_{\rm comp}h(t)+o(h(t))$。若

$$
\int\bar m(O)G(O)\,d\nu<\infty,
$$

则原乘积历元 Palm 与单独 mark 准备分别有

$$
\begin{aligned}
R_{\rm Palm}(t)-E_{\rm Palm}&=K_{\rm Palm}h(t)+o(h(t)),\\
R_{\rm mark}(t)-E_{\rm mark}&=K_{\rm mark}h(t)+o(h(t)).
\end{aligned}
$$

**实际时长下的包络证明。** 原行和至多为 $64\max w$，而每条 $v\ge1/2$ 的地址概率至少为 $\rho\,2^{-z}/64$。对连通强边图选择生成树，沿树路径作 Cauchy 不等式；[已给出的树能量界](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-gap)遂给

$$
\operatorname{gap}(I-P_z)\ge c_0\rho(O)2^{-z}.
$$

常数使用至多 $288$ 个有符号点的保守界，对射线也有效。逐时长层的 $I-M_i^2\ge(I-M_i)/2$ 把它变成平方乘积的收缩。到 $t\ge6L$ 至少完成 $t/(2L)$ 个独立完整时长标签，Hilbert–Schmidt 二次均值开方再取归一迹，给出

$$
\left|r_{O,z}(t)-\frac1{d(O)}\right|
\le\exp\left[-\frac{c_0\rho(O)t}{8L(O)}2^{-z}\right]
\le\exp[-(t/T(O))2^{-z}],\qquad t\ge T(O).
$$

第一条待完成边仍按原长度偏置抽样，它的矩阵只是证明中的收缩因子。这里使用的是确定完成次数下界；没有把实际停止次数当作独立变量。

令 $H(s)=\sum_\lambda p_\lambda e^{-s2^{-\kappa\lambda}}$。对充分大 $s$，在 $\lambda=\log s/(2\kappa\log2)$ 处分开完整先验，得到

$$
H(s)\le e^{-\sqrt s}
+q\left(\frac{\log s}{2\kappa\log2}\right)\le C h(s).
$$

常数只依赖固定先验与 $\kappa$。对充分大的通用 $t$，若 $\log t\le2\log T(O)$，用概率界及 $1/h(t)\le\log t$；否则 $t/T>\sqrt t$，且 $h(t/T)\le2h(t)$。从而

$$
\frac{\sum_\lambda p_\lambda|r_{O,\kappa\lambda}(t)-1/d(O)|}{h(t)}
\le C G(O).
$$

加权版本可以保留 $\bar m$，不必粗换成 $L$。有限和微分给 $m'_O(z)=-\operatorname{Var}_{O,z}(\tau)\le0$，而 $e^{-s2^{-\kappa\lambda}}$ 随 $\lambda$ 递增。若 $a$ 递减、$b$ 递增，则
$\sum p ab\le(\sum p a)(\sum p b)$：把两边之差写成
$\tfrac12\sum_{i,j}p_ip_j(a_i-a_j)(b_i-b_j)\le0$ 即得；此处各函数在固定轨道有界。于是 $t\ge T$ 时

$$
\sum_\lambda p_\lambda m_{O,\lambda}e^{-(t/T)2^{-\kappa\lambda}}
\le\bar m(O)H(t/T).
$$

较小 $t$ 用总质量 $\bar m$。同样两区间论证给

$$
\frac{|V_O(t)|}{h(t)}\le C\bar m(O)G(O),\qquad
\frac{|U_O(t)|}{h(t)}\le\frac C{b_\eta}\bar m(O)G(O).
$$

结合已证的三个逐轨道极限，可测性与所列可积包络，支配收敛准确给出三个系数，Palm 最后除以 $M_\eta$。

几何部分已经有足够矩。高度律给 $L\le\log(4h^2)$，所以对每个固定 $r\ge0$，

$$
\int L^r\,d\nu\le\frac{288}{Z}
\sum_{h\ge1}(2h+1)^4h^{-6}\log^r(4h^2)<\infty.
$$

Haar 情形由单地址密度 $2/3$ 及并集界得
$\Pr(L>s)\le(128/3)e^{-s}$，故所有固定正阶矩也有限。特别地 $L\log^+L$ 可积。因为
$\log T\le C+\log^+L+\log(1/\rho)$，一个同时适用三种准备的便捷充分条件是

$$
\int(1+L(O))\log(1/\rho(O))\,d\nu<\infty.
$$

这些是充分条件，不是必要条件分类。$w=1$ 在两种原几何下都满足它们，无需全局时长下界；允许权重比无界，只要相应对数矩有限。

## 一个共同合法权重的原生慢模态 {#ou-native-geometric-return-counterexample}

原合同本身并不蕴含 $R_\alpha(t)-E_\alpha=O(h(t))$。同一个函数

$$
w(v)=\begin{cases}
1,&0<v\le3/4,\\
\exp((1-v)^{-8}),&3/4<v<1
\end{cases}
$$

就在两种原几何、全部三种准备中给出

$$
\limsup_{t\to\infty}\frac{R_\alpha(t)-E_\alpha}{h(t)}=+\infty.
$$

它在每个合法 $v$ 上严格正且有限，是全域 Borel 函数；重复重叠在任何地址、任何轨道上都取同一个值。以下保留全部 $64$ 地址、严格守卫与原标记概率。

先在 $1$ 附近写 $q=\cos r+\omega\sin r$，$0<r\ll1$，$\omega$ 位于方向 $(i+2j+4k)/\sqrt{21}$ 周围的固定小闭锥内。选择锥避开四面体旋转群的全部非平凡旋转轴。在 $q=1$，按 $\alpha,\beta$ 相差的符号数，原地址的 $8,24,24,8$ 个重叠分别为 $1,1/2,0,-1/2$。对八个等因子地址，直接用三维共轭旋转得

$$
1-u_{\alpha,\alpha}(q)
=\frac32\sin^2r\left[1-
\left(\omega\cdot\frac\alpha{\sqrt3}\right)^2\right].
$$

所选紧锥与四条对角轴有正角距，所以存在 $c,C>0$，使八个值均满足
$c r^2\le1-u_{\alpha,\alpha}\le C r^2$。它们严格合法，实际时长在 $c r^2$ 与 $C r^2$ 之间。其余地址由连续性在充分小邻域内全部小于 $3/4$；其中仍只保留 $0<u<1$ 的地址。特别地每条合法时长至少为 $c r^2$，即 $m_O(z)\ge c r^2$。这没有要求弱边的最大时长在此邻域有界。

在有效射影群中，$[1]$ 的稳定子是阶 $12$ 的对角子群 $K$。不固定 $[1]$ 的有限个群元素在足够小邻域无固定点；$K$ 在该锥中的虚方向上稳定子平凡。因此这里的射线轨道自由，$d=144$。八个等因子地址属于 $K$ 并生成它：两个同三阶商标签的不同半单位之比给出坐标四元数单位，其共轭生成 $Q_8$，再加一个半单位生成 $H$，取共同符号商即得 $K$。

在顶点 $[gq]$，把原地址共轭回 $q$ 只是置换原 $64$ 字母并保持重叠。因此上述八类强移动在群标签中是 $g\mapsto gk$，$k\in K$，保持十二个标签 $[g1]$；自由轨道被分成十二个各有十二射线的强块。该分块来自原作用，未另造链。

从完整先验中固定任一正质量有限标记 $\lambda_0$，置 $z_0=\kappa\lambda_0$。充分小 $r$ 时八个强因子的 $u^{z_0}\ge1/2$，权重至少为 $\exp(a_0r^{-16})$，其中 $a_0>0$ 固定。其余合法地址权重为一且 $u^{z_0}\le1$，所以每个顶点抽到弱地址的总历元概率满足

$$
\varepsilon_O\le C e^{-a_0r^{-16}}.
$$

取十二个标签上的非零零均值函数，并归一化其轨道 $L^2$ 范数为一。强边能量为零；弱边对称子核行和为 $\varepsilon_O$，其算子范数至多 $\varepsilon_O$，故弱边 Laplacian 的范数至多 $2\varepsilon_O$。Rayleigh 商因此给出完整原射线链的首个正谱隙

$$
0<\nu_2(O,z_0)\le2\varepsilon_O\le C e^{-a_0r^{-16}}.
$$

严格正性仍由完整合法图连通给出。这个极慢模式属于实际 $144$ 射线链；既未删边，也未改变原生时长。

## 从精确原生变换得到逐点速率的障碍 {#ou-native-geometric-return-abel-obstruction}

瞬时回返超额可以为负，不能把一个慢轨道的正贡献直接加到别的轨道上。这里用[准确源保持变换](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-held-abel-return)给出具有统一误差的非负比较量。固定 $O,z$，置

$$
\begin{aligned}
a_{O,z}(s)&=s\int_0^\infty e^{-st}(r_{O,z}(t)-1/d(O))\,dt,\\
J_{O,z}(s)&=\frac1{d(O)}\sum_{\ell=2}^{d(O)}
\frac{s m_O(z)}{s m_O(z)+\nu_\ell(O,z)}\ge0.
\end{aligned}
$$

对每个 $s>0$ 都有关键的跨轨道显式界

$$
|a_{O,z}(s)-J_{O,z}(s)|\le2sL(O).
$$

为核对常数，令 $\mathcal L=I-P_z$、$A_s=I-B_z(s)$，其中 $B_z(s)$ 和 $g_z(s)$ 为所引精确变换中的矩阵与标量，勿与几何均值 $B_\eta$ 混同。写 $x=sL$。原二次型界为

$$
e^{-x}(s m_O(z)I+\mathcal L)\le A_s
\le s m_O(z)I+\mathcal L,\qquad e^{-x}\le g_z(s)\le1.
$$

在常数的正交补上，置
$Q=d^{-1}\operatorname{tr}[\mathcal L(s m_O(z)I+\mathcal L)^{-1}]\le1$。
逆矩阵反序，乘 $\mathcal L^{1/2}$ 后取迹保序，故
$g_zd^{-1}\operatorname{tr}(\mathcal L A_s^{-1})$ 介于 $e^{-x}Q$ 与 $e^xQ$。
精确恒等式 $s\widehat F=I-g_z\mathcal L A_s^{-1}$ 给
$a=(d-1)/d-g_zd^{-1}\operatorname{tr}(\mathcal L A_s^{-1})$，而
$J=(d-1)/d-Q$。当 $x\le1$，差至多 $e^x-1\le2x$；当 $x>1$，由概率界 $|a|\le1$、$0\le J\le1$ 也得所示界。不要求矩阵交换。

三种准备下 $\int L\,d\alpha$ 都有限：分别由
$\int L\,d\nu$、$\int L^2\,d\nu/M_\eta$、$\int L^2\,d\nu/b_\eta$ 控制。概率有界允许 Fubini，所以整个准备的中心 Abel 变换为

$$
\mathcal A_\alpha(s):=s\int_0^\infty e^{-st}(R_\alpha(t)-E_\alpha)\,dt
=\int J_{O,\kappa\lambda}(s)\,d\alpha+O\left(s\int L\,d\alpha\right).
$$

这是处理所有其他轨道及所有负瞬时超额的地方。比较量非负，故可只取原先验中的 $\lambda_0$ 作下界。

**原有理高度质量。** 使用明确有理单位种子

$$
q_n=\frac{n^2-21+2n(i+2j+4k)}{n^2+21},\qquad
r_n=2\arctan(\sqrt{21}/n)\asymp n^{-1}.
$$

充分大 $n$ 时它位于上述自由锥内。其最小轨道高度不超过 $n^2+21$，所以原 $\nu$ 给该射线轨道至少 $c n^{-12}$ 的质量；这是原高度质量，不是重新挑选轨道分布。取
$s_n=\exp[-a_0r_n^{-16}/2]$。因 $m_O(z_0)\ge c r_n^2$，有
$\nu_2/(s_nm_O(z_0))\to0$，故 $J_{O_n,z_0}(s_n)\ge1/(2d)=1/288$。分量准备在此固定标记的质量至少为 $c n^{-12}$，原 Palm 与 mark 准备各至少为 $c n^{-14}$，后两者由 $m_O(z_0)\ge c n^{-2}$ 及固定有限正分母得到。因此

$$
\mathcal A_{\rm comp}(s_n)\ge c n^{-12}-O(s_n),\qquad
\mathcal A_{\rm Palm}(s_n),\ \mathcal A_{\rm mark}(s_n)
\ge c n^{-14}-O(s_n).
$$

各处正常数可不同。$h(1/s_n)\asymp n^{-16}\log n$，所以三个 Abel 比值均无界趋大。

**原实 Haar 质量。** 在同一角锥取壳 $R\le r\le2R$。球面体积元为常数倍的 $\sin^2r\,dr\,d\omega$，壳质量至少为 $cR^3$。上述谱隙界在壳上至多为 $C\exp(-a_1R^{-16})$，其中可取 $a_1=a_0/2^{16}$。令 $s_R=\exp[-a_1R^{-16}/2]$。由 $m_O(z_0)\ge cR^2$，比较量在整个小壳上至少为 $1/288$。分量质量给 $cR^3$，Palm 与 mark 的准确时间偏置给 $cR^5$，从而

$$
\mathcal A_{\rm comp}(s_R)\ge cR^3-O(s_R),\qquad
\mathcal A_{\rm Palm}(s_R),\ \mathcal A_{\rm mark}(s_R)
\ge cR^5-O(s_R).
$$

而 $h(1/s_R)\asymp R^{16}\log(1/R)$。这里使用正 Haar 体积的壳，没有给单一特殊轨道添加质量。

最后只使用一个 **Abelian 必要蕴含**。若有界函数 $e(t)=R_\alpha(t)-E_\alpha$ 最终满足 $e(t)\le K h(t)$，则其中心 Abel 变换至多为 $O(h(1/s))$。证明把积分分在 $t=s^{-1/2},s^{-2}$：第一段因有界性为 $O(\sqrt s)$；中段的 $h(t)\le C h(1/s)$，因为 $h$ 在充分大时间递减且 $h(s^{-1/2})/h(1/s)\to2$；末段的有界贡献至多为 $O(e^{-1/s})$。固定初始区间也是 $O(s)$。上述两种几何的三个正下界都与此矛盾。因此不存在任何最终有限上界 $K$，准确地说六个回返均有归一化上极限 $+\infty$。这没有从 Abel 渐近作 Tauberian 的逐点推断，也没有假设瞬时超额非负。

所有全局均值仍有限且正，因为原几何时长上界完全不依赖权重。每个固定轨道只有有限个有限正权与有限正时长，仍满足前面的逐点首项；失效的是跨轨道归一化余项的通过。边界 $r=0$ 的八个重叠为一而被删除，反例只取 $r>0$ 的严格合法近邻。

在所列充分控制下，任一整体系数为零恰当条件是顶重叠图几乎处处连通，因为 $C\ge0$、$\delta>0$ 且所有分母正。此时整体结论为 $o(h)$，不自动给统一指数率。格点相位、恒时长例外及可能的负有限时间超额均保留。正增益 $\kappa>0$ 与完整先验是此锐首项的合同；零增益或有限标记的轨道指数界不能替代跨轨道控制。

以上新推导仍是 `MODEL` 内的 `ARGUED` 结论。源射线基线及首项只记录准备偏置下的分支大小与层合并信息；它们不恢复地址词、残龄或持久标记后验，也不选择物理权重与绝对钟。下面比较不同外钟时，正须保留这个区别。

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
\Pr_z(\text{一次完成于 }(0,t])
=\sum_i\frac{f_i(z)}{m_z}\int_0^t dr
=\frac t{m_z},\qquad
r_z^{\mathrm{native}}(t)=1-\frac t{m_z}.
$$

对素数外钟，$1-e^{-sE}<sE$ 对 $s,E>0$，故 $0<f_N(E)<E$。严格守卫给 $P_z(x,x)=0$，所以 $d^{-1}\operatorname{tr}H_z=1/m_z$；连通性给 $d-1$ 个正能量。因此每个 $t>0$ 都有

$$
\begin{aligned}
\frac1d\operatorname{tr}e^{-tf_N(H_z)}
&>1-\frac t d\operatorname{tr}f_N(H_z)\\
&>1-\frac t{m_z}
=r_z^{\mathrm{native}}(t),\qquad 0<t<\delta.
\end{aligned}
$$

第一严格号使用正能量上的 $e^{-tx}>1-tx$；第二号使用 $f_N(E)<E$。在完整 $p$ 下逐项混合仍严格，所有项有界。相同微事件强度数出了簇内指令，而端点回返可隐藏闭词，所以强度匹配不迫使两时回返相同。

共同慢首项甚至不能确定绝对时间标度，因为每个固定 $c>0$ 都有 $h(ct)/h(t)\to1$。原生完整源律的[准确恢复](appendix-h-actual-guarded-intrinsic-epoch.md#ou-original-prime-cluster-recovery)仍使用其规定的密度 $W=\tau_0/m_z$ 与独立相位种子；[反射与同时事件合同](appendix-h-actual-guarded-intrinsic-epoch.md#ou-original-prime-cluster-clock-choice)也各自保留。源回返松弛仍兼容[跳跃窗的持久标记记忆](appendix-h-native-reflection-and-elapsed-time.md#ou-native-window-memory)。选择物理钟、权重、增益及原生门到真实圆弧体联络的对应，仍是统一目标中需要解决的问题。
