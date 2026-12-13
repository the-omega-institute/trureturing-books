# 完整门址记录中的后验与原生用时

一张静态照片可以隐藏零点高度，两张带时间的照片却会改变它的后验。原因很具体：最短指令几乎总在同一个三射线探测格内循环，较慢指令才把记录带出这个格。等待一次可见变化，会优先耗尽那些最难出现变化的来源分量。本节先把这条选择效应写成完整记录的似然，再比较保留记录的反射与有界观察方案。

以下推导由 Auric 与 Lexa 给出，来源为本书这一节的定义与完整书面证明。固定原生模型及其条件抽样、准备与理想读数合同；所有新结论均为条件书面数学，不增加 Lean 验证或物理实现证明。[历元后验](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)与[随机切口的预测状态](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction)分别处理较粗的记录；这里同时保留首尾待完成边、年龄和字面门址。

## 一只来源钟与全部六十四个地址 {#ou-native-record-model}

四元数乘法约定为 $(a+v)(b+w)=ab-v\cdot w+aw+bv+v\times w$，内积为 $\langle q,p\rangle=\operatorname{Re}(\bar q p)$。固定一个有理数 $0<h\le1/100$，置

$$
D=1+14h^2,\qquad a=\frac{1-14h^2}{D},\qquad
\lambda=\frac{2h}{D},\qquad q_h=a+\lambda(i+2j+3k).
$$

于是 $a^2+14\lambda^2=1$、$a>6\lambda>0$。记 $H$ 为二十四个 Hurwitz 单位，即八个坐标单位及十六个 $(\pm1\pm i\pm j\pm k)/2$。令 $S$ 为其中实部为 $1/2$ 的八个单位。每个地址 $b=(A,B)\in S^2$ 都有自己的位置与重数，作用为

$$
T_bq=Aq\bar B,\qquad b^\dagger=(\bar A,\bar B),\qquad
u_b(q)=\langle q,T_bq\rangle.
$$

只有严格带符号条件 $0<u_b(q)<1$ 下才定义 $\tau_b(q)=-\log u_b(q)$。负重叠不能取绝对值后入场。完整有符号载体 $O_h^{\rm s}=\{Lq_h\bar R:L,R\in H\}$ 有 $288$ 个状态，反足商有 $144$ 条射线。保留[全锐角可达性](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)的原合同：全部合法边组成连通图，中间状态使用完整四坐标。

为看清这个载体，令 $n=(1,2,3)$、$\eta=\|q_h-1\|<8h\le2/25$。若 $Lq_h\bar R=\epsilon q_h$，则 $\|L-\epsilon R\|\le2\eta<1$。不同 Hurwitz 单位距离至少一，所以 $L=\epsilon R$。Hurwitz 共轭在虚部上是偶符号变换与循环置换；它固定 $n$ 只可能是恒等。因此有符号稳定子只有共同中心符号，得到上述两个轨道大小。

四个最大的合法重叠及其时长为

$$
\begin{aligned}
u_j&=1-\frac{c_jh^2}{D^2},& (c_1,c_2,c_3,c_4)&=(12,52,76,84),\\
d_j&=-\log u_j,&\delta&=d_1,\qquad\Delta=d_2-d_1>0.
\end{aligned}
$$

每层恰有两个字面地址。确实，写 $A_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$，有

$$
u_{(A_\alpha,A_\alpha)}(q_h)
=1-\frac{[84-2(\alpha\cdot n)^2]h^2}{D^2}.
$$

$|\alpha\cdot n|$ 依次取 $6,4,2,0$，各出现两次。不同左右因子在 $q=1$ 的重叠至多 $1/2$，在 $q_h$ 改变至多 $2\eta$，故小于 $33/50<u_4$。因此 $\delta$ 是全轨道最短时长；固定 $h$ 后，有限合法时长还有最大值 $L=L_h<\infty$。这里没有让 $h\downarrow0$，也没有跨 $h$ 的统一正下界。

来源字母 $\Xi$ 包含每个非平凡零点的正负纵坐标及全部重数副本。反射 $R$ 逐副本配对 $\gamma_{R\xi}=-\gamma_\xi$。采用完整的原移位概率

$$
\rho_\xi=\frac{a_0}{Z_{a_0}(u_0)[a_0^2+(\gamma_\xi-u_0)^2]},\qquad
Z_{a_0}(u_0)=\sum_{\xi\in\Xi}\frac{a_0}{a_0^2+(\gamma_\xi-u_0)^2},
$$

其中 $a_0>0$、$u_0\in\mathbb R$。[计重数的零点计数](appendix-c-effective-zero-occurrence-sampling.md)保证 $0<Z_{a_0}(u_0)<\infty$ 且支持高度无界；不截断、不重归一化。[经典 RH 的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)在这里仅用于把实际零点写成 $1/2+i\gamma$。另由紧集内零点有限及 $\zeta(1/2)\ne0$，实际绝对高度有正的已达最小值 $\gamma_*$。这些解析输入与概率模型各负其责。

整条双向路径只抽一次 $\Xi$。规定原增益和原条件地址律 P7 为

$$
\begin{aligned}
\kappa_h&=\frac{\log(1/\delta)}{\gamma_*\Delta},\qquad s_\xi=\kappa_h|\gamma_\xi|,\\
Z(s)&=\sum_{b\text{ 合法于 }q}e^{-s\tau_b(q)},\qquad
K_\xi(q,b)=\frac{e^{-s_\xi\tau_b(q)}}{Z(s_\xi)}
\quad(b\text{ 合法}).
\end{aligned}
$$

非法地址概率为零。给定同一 $\Xi$ 与全部过去，每次新选择都服从此式。原始时长始终是 $\tau_b$，增益只进入 P7，不把原始钟乘以 $s_\xi$。

若 $gq=Lq\bar R$，则 $b=(A,B)\mapsto\theta_gb=(LA\bar L,RB\bar R)$ 双射全部地址，且 $u_{\theta_gb}(gq)=u_b(q)$。因此，合法原始时长的几何多重集由固定 $h$ 决定，既不依赖 $\Xi$，也不依赖原生态 $q$。对每个固定 $\Xi$，由 $K_\xi$ 加权的时长分布、$Z(s_\xi)$ 与 $m(s_\xi)$ 同样不依赖 $q$，但仍依赖绝对高度。逆地址保持重叠，因此历元平稳有符号质量为 $1/288$。便于计算的有限和为

$$
B(s)=\sum_{b\text{ 合法于 }q_h}e^{-s(\tau_b-\delta)},\qquad
V(s)=\sum_{b\text{ 合法于 }q_h}\tau_b e^{-s(\tau_b-\delta)},\qquad
m(s)=\frac{V(s)}{B(s)}.
$$

于是 $Z(s)=e^{-s\delta}B(s)$，$m(s_\xi)$ 是该来源自身的平均时长。全部合法地址仍在和中，$B(s)\to2$、$V(s)\to2\delta$，且 $\delta\le m(s)\le L$。有较慢合法边，故 $B,V$ 严格递减，而有限和微分给出 $m'(s)=-\operatorname{Var}_{K_s}(\tau)<0$。

原平稳切口 P8 必须逐分量归一：若 $Q_\xi$ 是平稳历元律，则

$$
P_\xi(F)=\frac1{m(s_\xi)}\mathbb E_{Q_\xi}\int_0^{\tau_0}F(\sigma_A\omega)\,dA,
\qquad P(d\xi,d\omega)=\rho_\xi P_\xi(d\omega).
$$

具体地，初始源 $q$、待完成地址 $b_0$ 与真实年龄 $A$ 的密度为

$$
P_\xi(q,b_0,A\in dA)=\frac{K_\xi(q,b_0)}{288m(s_\xi)}\,dA,
\qquad 0\le A<\tau_{b_0}(q).
$$

边的概率已有长度偏置 $K_\xi\tau_{b_0}/(288m)$；给定边后年龄均匀，残余是 $\tau_{b_0}-A$。不能以汇总均值代替这里的每个 $m(s_\xi)$。

## 记录一条尚未完成的边意味着什么？ {#ou-native-record-density-section}

在 $[0,T]$ 中，令 $b_0,\ldots,b_{N-1}$ 恰为已经选择的边，包含起始待完成边与终端待完成边。若没有完成，二者是同一条，$N=1$。令 $q_{j+1}=T_{b_j}q_j$、$\tau_j=\tau_{b_j}(q_j)$，置

$$
t_0=-A,\qquad t_j=-A+\sum_{i=0}^{j-1}\tau_i\quad(j\ge1).
$$

相容条件 $\mathcal C_T$ 包含全部严格守卫、$0\le A<\tau_0$ 和 $t_{N-1}\le T<t_N$。源在 $[t_j,t_{j+1})$ 保持 $q_j$，等号处使用新源；终端年龄为 $T-t_{N-1}$。从旧边的残余到最后一条边的选择，所有完成、失败分支与实际钟读数都在记录中。

完整记录 $\mathcal H$ 还保留每次曝光的全四坐标体读数、原 old49 标签、规定顺序的并列裁决及所有仪器结果。同刻重复曝光对同一个标签先相乘；不产生新来源。这里的“完整”指声明的原生与仪器记录代数；原不可变来源块 $\Xi$ 另行保留，不把它偷偷当成可访问标签。

参考测度是有限有符号状态／地址字符串的计数测度、初始年龄的 Lebesgue 测度 $dA$ 与所声明辅助结果的共同支配测度之积。完成时刻与体读数是这些坐标的确定性像，没有另乘独立的时间密度。给定原生路径，设辅助结果密度为 $J_\xi(\mathcal H)$，归一化时包括所有结果。只有共同制备、控制及条件仪器核不再依赖来源标签时，才可写成同一个 $J(\mathcal H)$。

::: {.theorem #thm-ou-native-record-density title="完整原生记录的密度与短慢后验" status="written-proof" proof="pf-ou-native-record-density" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix H, native record density and posterior" request="https://github.com/the-omega-institute/trureturing-requests/issues/2019"}
在上述固定 $h$、完整来源 P7/P8 模型中，相对所声明参考测度，有限记录的密度与后验为

$$
\begin{aligned}
E(\mathcal H)&=\sum_{j=0}^{N-1}(\tau_j-\delta)\ge0,\\
\ell_\xi(\mathcal H)&=
\frac{\mathbf1_{\mathcal C_T}J_\xi(\mathcal H)e^{-s_\xi E(\mathcal H)}}
{288m(s_\xi)B(s_\xi)^N},\\
\pi_{\mathcal H}(\xi)&=
\frac{\rho_\xi\ell_\xi(\mathcal H)}{\sum_\zeta\rho_\zeta\ell_\zeta(\mathcal H)}.
\end{aligned}
$$

后验在混合密度正且有限处定义，因而几乎处处适用。若 $J_\xi=J>0$，则每个来源出现均有正后验质量。令 $s_*=\kappa_h\gamma_*$，该记录后验对原先验的最大统一下界为

$$
U(\mathcal H):=\inf_\xi\frac{\pi_{\mathcal H}(\xi)}{\rho_\xi}
=\begin{cases}
\ell_*(\mathcal H)/\sum_\xi\rho_\xi\ell_\xi(\mathcal H)>0,&E(\mathcal H)=0,\\
0,&E(\mathcal H)>0,
\end{cases}
$$

其中 $\ell_*$ 是在 $s_*$ 的同式取值。这个二分也由下文同一确定时窗中的两个实际受支持事件实现。
:::

::: {.proof #pf-ou-native-record-density}
从一次 P8 密度开始，只乘入后来新选的 $N-1$ 个 P7 因子，得到

$$
\ell_\xi=\frac{\mathbf1_{\mathcal C_T}J_\xi}{288m(s_\xi)}
\prod_{j=0}^{N-1}\frac{e^{-s_\xi\tau_j}}{Z(s_\xi)}.
$$

起始待完成边在 P8 中已经选过，其完成不再抽样。终端边虽未完成，既已选择且记录，就必须贡献一个因子。代入 $Z=e^{-s\delta}B$ 得密度式。逐分量相位积分与逐步条件归一保证其积分为一；Bayes 公式给出后验。固定 $h$ 的正下界 $\delta$ 保证有限窗只有有限次完成。可数概率混合的密度几乎处处有限；精确年龄使用密度，并不声称单个年龄有正点概率。

在相容的 $J>0$ 记录上，所有有限 $s_\xi$ 的因子都正。分母中的 $mB^N=VB^{N-1}$ 严格递减到 $2\delta\,2^{N-1}$。若 $E=0$，似然最小值在最小支持高度取得。若 $E>0$，沿实际无界高度，似然渐近于 $J e^{-s_\xi E}/(288\delta2^N)$，故下界为零。

下面给出同窗构造，亦核对它不是受强制的程序。令

$$
s=(1+i+j+k)/2,\quad b_+=(s,s),\quad b_-=(\bar s,\bar s),\quad
c=(r,r),\quad r=(1-i+j+k)/2.
$$

在原字典中 $b_+,b_-,c$ 分别为地址 $63,0,27$。从 $q_h$ 出发，$b_+$ 到达 $q_1=a+\lambda(3i+j+2k)$，时长 $\delta$。在 $q_1$，$b_-$ 返回同一有符号 $q_h$，重叠为 $u_1$；$c$ 到达 $a+\lambda(-i+2j-3k)$，重叠为 $u_4$。这些均由上述四元数乘法直接展开，且在整个指定 $h$ 区间严格合法。

取 $I=(0,\delta/4)$、同一确定终点 $T=3\delta/2$。事件 $E_S$ 指原切口源为 $q_h$、年龄在 $I$、待完成边为 $b_+$，且下一地址是 $b_-$；事件 $E_L$ 将这个下一地址换成 $c$。旧边在 $\delta-A$ 完成，终端年龄 $\delta/2+A\in(\delta/2,3\delta/4)$ 小于两种终端时长，所以两事件都恰有一次完成、两次已选边。取 $C=|I|/288$，对未指定的辅助结果全部求和，便有

$$
\begin{aligned}
\ell_S(\xi)&=P_\xi(E_S)=\frac{C}{V(s_\xi)B(s_\xi)},\\
\ell_L(\xi)&=P_\xi(E_L)=\ell_S(\xi)e^{-s_\xi(d_4-\delta)},\\
\alpha_j&=\sum_\xi\rho_\xi\ell_j(\xi)>0,\qquad
\pi_j(\xi)=\frac{\rho_\xi\ell_j(\xi)}{\alpha_j}\quad(j=S,L).
\end{aligned}
$$

两事件互斥，补集也有正概率，例如初始源不是 $q_h$。短事件的精确下界为 $\ell_S(s_*)/\alpha_S>0$，慢事件为零。精确年龄及共同正辅助密度的细化保留同一计算；任意其他细化必须用自己的 $J_\xi$。所有事件是原 P7/P8 下自然发生的分支，未改变任何地址选择。
:::

相同的曝光终点不保证相同的来源准备。两个事件在终点都仍保持 $q_1$，终端待完成边却不同；慢事件还以 $e^{-s_\xi(d_4-\delta)}$ 重加权来源。若继续到下一次完成，短、慢分支实际总历时分别为 $2\delta-A$ 与 $\delta+d_4-A$。在事件上 $A$ 均匀，平均分别为 $15\delta/8$ 与 $d_4+7\delta/8$；失败与其后回返另计。

从已经到达的历元开始比较时，必须先完成并保留旧待完成边。旧记录及它的似然仍在；不能在到站时重新装入 $\rho$ 或 P8。隐藏年龄或地址时，对上述密度沿全部相容路径积分。[只知尚未完成的滤波](appendix-h-native-reflection-and-elapsed-time.md#ou-native-censored-epoch-filter-detail)正是这类推前，不能反过来替代更细记录的后验。

## 反射保留的是哪一个联合律？ {#ou-native-record-reflection-section}

原生核只看 $|\gamma_\xi|$，不等于原移位先验关于零对称。若共同仪器也只看这一高度，同一原生记录不能改变一对正负来源的赔率；一个新增符号读数却可以。先把这条边界写清，才谈“同一来源”。

::: {.proposition #prop-ou-native-record-reflection title="移位来源下保留记录的平衡反射" status="written-proof" proof="pf-ou-native-record-reflection" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix H, shifted native retained-record reflection" request="PENDING_NATIVE_RECORD_REFLECTION"}
设保留记录满足 $\ell_{R\xi}(\mathcal H)=\ell_\xi(\mathcal H)$，且后验有全支撑。对每个正高度副本 $k$，写 $g_k>0$，则

$$
\frac{\pi_{\mathcal H}(+,k)}{\pi_{\mathcal H}(-,k)}
=\frac{a_0^2+(g_k+u_0)^2}{a_0^2+(g_k-u_0)^2}.
$$

在额外的经典控制模型中，保留不可变 $\Xi$，以概率 $a_\xi$ 设置附加输出 $Y=R\xi$，否则 $Y=\xi$。使 $(\mathcal H,Y)$ 与 $(\mathcal H,\Xi)$ 同律的最大反射概率由

$$
a_\xi=\min(1,\rho_{R\xi}/\rho_\xi)
$$

取得。它等于

$$
\begin{aligned}
M_{\mathcal H}&=1-\|\pi_{\mathcal H}-R_*\pi_{\mathcal H}\|_{\rm TV}\\
&=1-\sum_k W_{\mathcal H}(k)
\frac{2|u_0|g_k}{a_0^2+u_0^2+g_k^2}
\ge1-\frac{|u_0|}{\sqrt{a_0^2+u_0^2}}>0,
\end{aligned}
$$

其中 $W_{\mathcal H}(k)=\pi_{\mathcal H}(+,k)+\pi_{\mathcal H}(-,k)$，全变差采用事件上确界。若 $F$ 为这次接受／拒绝旗标，构造还给出 $(\mathcal H,F,Y)\overset d=(\mathcal H,F,\Xi)$。它不保证连同随机工作带或其他旁观者的同律；若要求 $(\Xi,\mathcal H,Y)\overset d=(\Xi,\mathcal H,\Xi)$，则只能有 $Y=\Xi$ 几乎处处。

对任意后验 $\pi$，若另允许“原先验重抽”分支，且该分支条件输出确为 $\rho$、与输入独立，则保留输出后验的最大总重抽概率恰为 $\inf_\xi\pi(\xi)/\rho_\xi$。此结论仅规定 $(\mathcal H,Y)$ 投影，不额外保证重抽旗标的联合律。
:::

::: {.proof #pf-ou-native-record-reflection}
反射成对的似然消去，得到赔率；若同号同高的副本似然也相同，它们的后验质量同样相等。固定记录，一对输入后验质量记为 $p,q$。输出同律要求两方向反射流相等，且都不超过 $\min(p,q)$。接受率 $\min(1,q/p)$ 与 $\min(1,p/q)$ 恰达到该界。逐对求和给 $M=2\sum_k\min(p_k,q_k)=1-\|\pi-R_*\pi\|_{\rm TV}$。对两移位 Cauchy 质量直接通分，有

$$
\frac{|p_k-q_k|}{p_k+q_k}
=\frac{2|u_0|g_k}{a_0^2+u_0^2+g_k^2}
\le\frac{|u_0|}{\sqrt{a_0^2+u_0^2}},
$$

最后一步是 $g^2+c^2\ge2gc$，$c=\sqrt{a_0^2+u_0^2}$。接受流在每对内平衡，拒绝流为恒等，所以分别保留 $F=1$ 与 $F=0$ 的联合质量，证明含旗标等式。若还保留不可变 $\Xi$ 并与对角参考比较，参考事件 $Y\ne\Xi$ 的概率为零，故任何正反射都被排除。

工作带的边界可在一对 $p>q$ 上看见。若用保留的独立均匀数 $U$ 决定接受，当 $U>q/p$ 时，较大质量输入拒绝、较小质量输入仍反射，两个都输出较大质量标签；而参考输入仍在两个标签上有质量。因此含 $U$ 的联合律一般不相等。只保留平衡旗标的结论不能推广到任意更细记录。

最后设总重抽质量为 $r$。输出在标签 $\xi$ 上至少收到 $r\rho_\xi$，所以 $r\le\pi(\xi)/\rho_\xi$ 对每个 $\xi$ 成立。反过来，以输入依赖概率 $r\rho_\xi/\pi(\xi)$ 重抽，否则保持输入。保持部分质量为 $\pi-r\rho$，重抽输入总质量为 $r$，输出质量为 $\pi-r\rho+r\rho=\pi$。下确界本身也可取，证明尖锐性。
:::

当 $u_0\ne0$ 时，拒绝只会发生在符号与 $u_0$ 相同的来源上，所以保留下来的旗标本身也是下一次更新的数据。这个反射是来源纵坐标反射，不是四元数反足。它需要来源配对访问和精确比率随机选择，原生门址没有供应这些控制。共同已知制备的有限维显示仪器可以满足所需偶性：例如 $L_{q,b}=\sqrt{K_\xi(q,b)}|T_bq\rangle\langle q|\otimes V_b$，其中 $O_b$ 为 $T_b$ 的四维 Hamilton 基矩阵，$V_b=\operatorname{diag}(1,O_b,I_3)$；每个地址的完整辅助结果求和仍为 $K_\xi(q,b)$。若还给定相同初始显示态及控制，剥去这个标量后的结果核在配对来源上相同。任意相干双向载荷则须另给共同制备合同。

偶性必须对实际仪器逐项核对。额外相位仪器若有结果概率 $(1\pm\sin(t\gamma_\xi))/2$，一次结果可以改变符号赔率；但对高度为 $g>0$ 的一对反射来源，当 $\sin(tg)=0$（包括 $t=0$）时，两边的结果似然相同，赔率不变。新的接受率须按实际后验取 $\min(1,\pi(R\xi)/\pi(\xi))$。若完整公开标签已经指出 $\Xi$，则保持其相关性的非平凡反射为零。归一化的仪器本身不能保证这些更强等式。

## 把稀有等待换成保留全部结果的观察 {#ou-native-record-cost-section}

为区分“没有动”和“动了但没出探测格”，还需明确原读数。对单位代表 $x+v$、$x>0$、$r=\|v\|>0$，全四坐标体注册为

$$
\varrho([x+v])=(U,W),\qquad U=(1+r-x)/2,\qquad
W=(x+r-1)v/(2r).
$$

标量射线去过去尖端，整个纯虚平面去未来尖端。本载体没有纯虚点，所以体注册在这 $144$ 条射线上单射。old49 另按十二中心射线选最大绝对点积，中心提升取首个非零坐标为正，按其四坐标字典序裁决；将代表元朝所选中心提升 $c$ 定向为 $q'$，使点积为正，再对 $\operatorname{Im}(\bar c q')$ 按轴 $D_0=(1,1,1)$、$D_1=(1,1,-1)$、$D_2=(1,-1,1)$、$D_3=(-1,1,1)$ 的最大绝对点积顺序裁决。纯虚点报告 `tip`，零相对虚部取 $D_0$。

在种子处，中心 $[1]$ 的分数 $a$ 大于其他轴分数及 $(a+6\lambda)/2$；四轴分数为 $(6,0,2,4)\lambda$，故没有并列。群搬运给出

$$
\Phi([Lq_h\bar R])=([L\bar R],\operatorname{Ad}_R D_0).
$$

这里每个格恰有三条射线：$H/\{\pm1\}$ 的共轭群中，$D_0$ 的稳定子是 $\{I,C,C^2\}$，$C(x,y,z)=(z,x,y)$，于是同格恰相差 $(s,s)$ 的三循环。恰有两条最短出边留在该格，其余合法边离开；因为射线作用自由，而不同字面地址的射线算子互异，没有第三条同格边。全部 $48$ 个非尖端标签均出现，仍是原 $49$ 字母表，不换成另一个探测器。

::: {.theorem #thm-ou-native-record-cost title="有界观察、原生回返与稀有等待的成本边界" status="written-proof" proof="pf-ou-native-record-cost" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix H, all-outcome native observation and return cost" request="https://github.com/the-omega-institute/trureturing-requests/issues/2018"}
保持上述固定 $h$、原 P7/P8 和理想原生读数。取 $0<t<\delta$，令 $B_t$ 表示两次全体读数不同，$V_t$ 表示两次 old49 标签不同。对每个来源置 $p_\xi=1/B(s_\xi)$、$e_\xi=1-2p_\xi$。全部结果的概率为

$$
\begin{array}{c|ccc}
(B_t,V_t)&(0,0)&(1,0)&(1,1)\\ \hline
P_\xi&1-t/m(s_\xi)&2tp_\xi/m(s_\xi)&te_\xi/m(s_\xi).
\end{array}
$$

结果 $(0,1)$ 不可能。固定窗 $[0,T]$ 后完成其终端待完成边，全部结果的原生历时至多 $T+L$。

若继续原过程至其第 $k=\lfloor T/\delta\rfloor+2$ 次未来抵达初始有符号状态 $q$，停止时刻 $\sigma>T$ 几乎处处有限，且对每个 $\Xi$ 都有

$$
\mathbb E_\xi\sigma\le[575/2+288(k-1)]L,
\qquad
\mathbb E_\xi N_\sigma\le1+287L/\delta+288(k-1),
$$

其中 $N_\sigma$ 是完成数。这个回返只恢复原生有符号状态。

相反，若 $W_{49}$ 是原平稳过程首次离开初始 old49 标签的时刻，则

$$
\mathbb E_\xi W_{49}\ge\frac{m(s_\xi)}{2e_\xi},\qquad
\sum_\xi\rho_\xi\mathbb E_\xi W_{49}=\infty.
$$

全体读数首次变化的时刻 $W_B$ 则满足

$$
W_B\le L,\qquad
\mathbb E_\xi W_B=\frac{\sum_bK_\xi(q,b)\tau_b(q)^2}{2m(s_\xi)}\le L/2.
$$
:::

::: {.proof #pf-ou-native-record-cost}
短于 $\delta$ 的窗口最多包含初始待完成边的一次完成。每个合法地址对应的终端年龄带 $A\in[\tau_b-t,\tau_b)$ 长度恰为 $t$；对 P8 积分并对全部源求和，完成概率为 $t/m$。任一合法完成改变射线与全体读数；其中两条最短地址总概率为 $2p_\xi$，保持 old49，其余改变 old49。得到穷尽的三结果律，和恰为一。对终端残余用 $0<R\le L$ 即得 $T+L$ 的确定界。

回返使用状态转移矩阵 $P_\xi(q,y)=\sum_{b:T_bq=y}K_\xi(q,b)$。完整连通性使它在固定 $\xi$ 时是有限不可约链；每条连通路径概率严格正，从每个状态可在有限步内到 $q$，对有限状态取最小正概率就给出几何尾界。因此以下单分量周期均值有限；没有声称该最小概率对 $\xi$ 一致。

从历元状态 $q$ 到下一次返回 $q$，令 $v(y)$ 为返回前访问 $y$ 的期望次数。把整个周期的入流与出流相减给 $vP_\xi=v$，且 $v(q)=1$。唯一均匀平稳向量于是给出每个 $v(y)=1$，周期平均步数为 $288$。每次访问的条件平均屋顶为同一个 $m=m(s_\xi)$，故周期平均历时为 $288m$。写 $H_\xi(y,q)$ 为从历元 $y$ 到 $q$ 的平均原始历时，拆去周期首边得

$$
\sum_bK_\xi(q,b)H_\xi(T_bq,q)=287m.
$$

P8 在给定源 $q$ 下对初始边按 $K_\xi\tau_b/m$ 取样。给定该边，平均残余是 $\tau_b/2$；故首次未来抵达 $q$ 的均值为

$$
\frac1m\sum_bK_\xi(q,b)\tau_b
[\tau_b/2+H_\xi(T_bq,q)]
\le L/2+287L=575L/2.
$$

以后每个完整回返周期平均代价 $288m\le288L$。相同步数计算将首个周期拆为一次完成及平均 $287$ 步的后续命中，P8 的偏置至多乘 $L/m\le L/\delta$，得到所列完成数界。初次抵达后还含 $k-1$ 个正周期，每个至少耗时 $\delta$；因此 $\sigma\ge(k-1)\delta>T$。继续到达并不重置任何已选门、年龄或来源。所有结果及完整记录都保留。

最后，非最短完成在平稳来源分量中的强度是 $e_\xi/m$。可直接在 P8 的相位积分中，对每个完成重新编号历元；各相位区间拼成实轴，故区间 $(0,u]$ 的期望完成数为 $ue_\xi/m$。离开初始 old49 必须包含这样的完成，所以 $P_\xi(W_{49}\le u)\le ue_\xi/m$。将 $1-ue_\xi/m$ 从零积分至 $m/e_\xi$，得下界 $m/(2e_\xi)$。

两条最短项之外至多 $62$ 项，每项超额时长至少 $\Delta$，所以

$$
e_\xi\le31e^{-s_\xi\Delta},\qquad
\mathbb E_\xi W_{49}\ge\frac{\delta}{62}e^{\kappa_h\Delta|\gamma_\xi|}.
$$

沿无界实际高度，原移位 Cauchy 单出现质量最终至少为某个正数乘 $|\gamma_\xi|^{-2}$。相应非负期望项甚至不趋零，Tonelli 定理给出原先验平均发散。每个固定来源的等待仍几乎处处有限：有限不可约链反复命中外格状态。这一发散是全来源平均的成本结论。

每条合法边都改变全体读数，所以首次全体变化恰是旧边残余。按 P8 长度偏置及边内均匀年龄积分，得到所列二阶屋顶矩公式，再以 $\tau_b^2\le L\tau_b$ 得上界。本证明不使用有限高度截断或另抽来源。
:::

三结果观察的实践意义是允许“未变”也成为数据。若第 $j$ 类结果似然为 $L_j(\xi)$，则它自己的来源后验为 $\rho_\xi L_j(\xi)/\sum_\zeta\rho_\zeta L_j(\zeta)$。对预先规定的可积评分 $f$，保留全部结果给出

$$
\sum_j\alpha_j\sum_\xi\pi_j(\xi)f(\xi)=\sum_\xi\rho_\xi f(\xi).
$$

这是把 Bayes 分式约去后的全结果恒等式，不是取得 $f(\Xi)$ 的仪器。慢记录仍可有用，但不能丢掉补集后把其条件谱当作原谱，也不能默认重抽完整试验的成本有限。新读数、控制旗标或工作带出现时，先把它们乘入真实联合似然。

原生有符号状态的付费回返也不是原准备的完整返回。停止时原始钟已经前进，新待完成地址与年龄改变，显示载荷、相干参照及仪器旁观者未必恢复。对这里的有界观察与原生回返协议，若一次来源取得与 P8 准备的成本可积，每次原生选择的收费与单位历时费率统一有界，且全部辅助控制、储存和读数总成本由一个固定开销加上每次原生完成的统一有界收费支配，则上述完成数及历时界足以保证总成本可积。辅助工作界须由协议另行声明，例如固定次观察读数与每次完成的有界辅助总工作；也可直接要求辅助总成本在实际联合律下可积。仅有每次操作收费有界，或仪器核归一化，都不会自动给出所需的操作数或总工作界。

为写出一般成本条件，令 $\mathcal H_{\rm nat}$ 只记录原生历史坐标，$o$ 收集全部辅助记录，包括连续工作带；完整记录仍为 $\mathcal H=(\mathcal H_{\rm nat},o)$。记 $P_\xi^{\rm nat}$ 为所用协议下原生历史的实际边缘律，$\mathsf J_\xi(do\mid\mathcal H_{\rm nat})$ 为实际条件辅助测度，对 $P_\xi^{\rm nat}$ 几乎处处的历史满足 $\int\mathsf J_\xi(do\mid\mathcal H_{\rm nat})=1$。当前文所用共同支配测度存在时，仍用 $J_\xi(\mathcal H)$ 表示其密度。一般情况下必须另核对

$$
\begin{aligned}
\mathbb E C_{\rm total}
&=\sum_\xi\rho_\xi\int P_\xi^{\rm nat}(d\mathcal H_{\rm nat})\\
&\qquad\int\mathsf J_\xi(do\mid\mathcal H_{\rm nat})
C_{\rm total}(\xi,\mathcal H_{\rm nat},o)<\infty.
\end{aligned}
$$

辅助记录只有离散时，内层积分才写为求和；每项结果在联合律中只计一次。这里包括一次来源取得、P8 准备、实际残余与后续等待、校准精度、全部接受／拒绝、读取和每项所需回返；重叠历时只计一次。非负收费允许该积分为无穷。一个特定稀有等待很贵，不推出所有允许程序都不可能；有界窗与原生状态回返已给出不同的可行数学合同。

本节没有实现来源相位、反射访问或原先验工厂。$s^3=-1$ 给出的一次与两次共轭词关系使用 $120^\circ$ 字母，不能称作两条正交路线的证明。完整有序路径的正半角 Spin、左右 Hopf 积分、全部仪器与物理钟仍须在同一个来源和参照合同下匹配。全结果评分恒等式也没有产生 SAME 的同一组 Data、primeError、remainder 与常数，没有产生在全部素数、位置、互素扭曲、列和共轭之前固定的同一个全局行族及公共非零因子，也没有接通普通与 $N$ 两条接口；全部素数幂、非约化与分歧情形、二进位置、模数之外的尾项及绝对尺度仍须满足各自条件。这里解决的是原生记录怎样改变来源分布与等待代价；这些更大的几何、算术和物理目标继续保留原要求。
