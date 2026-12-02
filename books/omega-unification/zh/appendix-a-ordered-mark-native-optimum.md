# 首个可见顺序阶与原生槽的最优读数

`MODEL / ARGUED` 两条实际路径可以匹配完整时钟与带符号自旋回返，却在沿途标记的时间顺序上不同。[路径对 (PO1)–(PO8)](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-path-order)给出了这样的 Thue–Morse 族。本页求它的首个可见标记阶，以及各原生槽只读自身标记时能保留的最大信号。中央秩的一个带符号标记达到最优值。它还给出对自适应经典设置选择和任意量子输入都精确的公共三值模拟。

以下结论是所述模型内的书面推导，未在本书形式化。实际几何与镜像传感沿用 PO1–PO8，有限算术和相位旗标沿用 [PF1–PF6](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-path-fed-parity)。

## 共同抽样与首个可见阶 {#ou-ordered-mark-law}

固定注册起点 $P$，令 $U_0=A,V_0=B$，并递归

$$
U_{n+1}=U_nV_n,\qquad V_{n+1}=V_nU_n,\qquad m=2^n,\quad n\ge1.
$$

每个字母是 PO1 的实际腰球闭路。两字共用镜像非负形式 $\alpha,\beta$ 和逐字日程。写 $a_W=\alpha(\dot\gamma_W)$、$b_W=\beta(\dot\gamma_W)$，则 $a_W+b_W$ 与字 $W$ 无关，每个字母块的积分都是一。独立抽取 $k$ 个时间提案，密度为 $\rho=(a_W+b_W)/m$，再按时间排序。取样处的标记为 $A$ 或 $B$，记其符号为 $s_i=+1$ 或 $-1$。重合时间及零密度点均为零概率事件。时间提案律、起点与归一化对两路相同。提案时刻保持私有，本页的完整标记记录是排序后的符号串。

记 $\mathbb P_W^{(k)}$ 为全部有序标记的律。对任意 $\ell=\ell_1\cdots\ell_k$，它有保留同块重复取样的精确式

$$
\mathbb P_W^{(k)}(\ell)
=\frac{k!}{m^k}
\sum_{\substack{h_1+\cdots+h_m=k\\
W_1^{h_1}\cdots W_m^{h_m}=\ell}}
\frac1{h_1!\cdots h_m!}.
\tag{OM1}
$$

这里 $h_j\ge0$，零次幂为空字。同块的 $h_j$ 个时间按序排列给出 $1/h_j!$。也可把 (OM1) 写成 $k!m^{-k}[\ell]\prod_j\exp(X_{W_j})$，其中 $X_A=X,X_B=Y$ 是非交换变量。

置

$$
K_n=2^{(n-1)(n-2)/2},\qquad k=n+1,\qquad
c_n=\frac{(n+1)!K_n}{m^{n+1}},\qquad
b_j=(-1)^j\binom nj\quad(0\le j\le n).
$$

则完整标记律满足

$$
\begin{aligned}
\mathbb P_{U_n}^{(r)}&=\mathbb P_{V_n}^{(r)}&& (0\le r\le n),\\
\mathbb P_{U_n}^{(n+1)}(s)-\mathbb P_{V_n}^{(n+1)}(s)
&=\frac{c_n}{2}\sum_{j=0}^n b_js_{j+1}.
\end{aligned}
\tag{OM2}
$$

证明可直接接续 PO8。令 $P_n=\prod_{U_n}\exp(X_{W_j})$、$Q_n=\prod_{V_n}\exp(X_{W_j})$，$D_n=P_n-Q_n$。有 $D_{n+1}=D_nQ_n-Q_nD_n$，且 $(Q_n)_1=2^{n-1}(X+Y)$。$D_1$ 的首项为 $[X,Y]$，故低于 $n+1$ 次的差全为零，其首项为

$$
(D_n)_{n+1}
=\frac{K_n}{2}\sum_{j=0}^n(-1)^j\binom nj
(X+Y)^j(X-Y)(X+Y)^{n-j}.
\tag{OM3}
$$

初值来自 $[X,Y]=[(X-Y),X+Y]/2$。将 (OM3) 与 $2^{n-1}(X+Y)$ 取右交换子，二项式递推给出下一式，且 $K_{n+1}=2^{n-1}K_n$。每个标记字在第 $j+1$ 位从 $X-Y$ 取得系数 $s_{j+1}$。代入 (OM1) 即得 (OM2)，并证明这一阶确实可见。$r=0$ 是共同的空记录。

## 各槽只读自身标记时的精确最优值 {#ou-ordered-native-optimum}

固定左素数 $p$、对应注册单位轴 $e$ 和一个有限非空零点目录，令 $\mu=m_p(T)$ 为 PF2 的精确校准均值。所求的设置类使用同一轴 $e$，每个槽预先选定一个函数 $r_i\colon\{\pm1\}\to[-1,1]$，其目标只能依赖自己的排序标记 $s_i$。各槽在同一调用内保持这些函数，重复调用间可以根据此前的公开输出作经典自适应选择。私有混合设置也允许。记

$$
\alpha_k=\left(\frac{|\mu|}{2}\right)^k,\qquad
B_n=\binom n{\lfloor n/2\rfloor},\qquad
\Delta=\alpha_k2^nc_nB_n
=\frac{|\mu|^{n+1}c_nB_n}{2}.
\tag{OM4}
$$

此类的精确最大系数差是

$$
\max_{r_1,\ldots,r_k}
\left|\alpha_k\mathbb E_{U_n}\prod_i r_i(s_i)
-\alpha_k\mathbb E_{V_n}\prod_i r_i(s_i)\right|=\Delta.
\tag{OM5}
$$

证明利用每个二元函数的完整凸域。其两个值组成正方形，四个顶点正是 $+1,-1,+s,-s$，因此每个函数都是这四种函数的混合。乘积读数对每槽线性，只需检查各槽的顶点选择。乘积顶点为 $\pm\prod_{i\in J}s_i$。由 (OM2) 及均匀符号的正交性，两路期望差只有在 $J=\{j+1\}$ 时非零，且此时等于 $\pm2^nc_nb_j$。最大绝对值正是 (OM5)。这也给出了有限的精确重放规则，直接从 (OM1) 与四顶点展开可恢复全部设置。

选 $j_*$ 为任一中央指标，使 $\binom n{j_*}=B_n$，取

$$
r_{j_*+1}(s)=(-1)^{j_*}s,\qquad r_i=1\quad(i\ne j_*+1).
\tag{OM6}
$$

$V_n$ 逐字互换 $U_n$ 的 $A,B$，共同抽样因而给出 $s\mapsto-s$ 的耦合。单标记的两路期望互为相反数。最优设置的两系数于是精确为

$$
d_U=+\Delta/2,\qquad d_V=-\Delta/2.
\tag{OM7}
$$

最优值针对固定同一单轴、逐槽标量函数的类。读取多个标记后共同编程一个槽，改变槽轴，或在一次调用内量子控制设置，分别定义了更大的实验类。

## 前向原生矩阵积、旗标与秩二归一化 {#ou-ordered-native-product}

`MODEL` 这里规定一个 $k$ 门实验。路径传感器运行实际字 $W$，双比特寄存器留在 $P$ 并保持恒等存储。回返后按 $1,\ldots,k$ 顺序施加 $k$ 个前向原生门，每门占同一 $\delta_{\rm nat}$。各槽的零点、偏移、六个公平相位开关及辅助随机数彼此独立，并独立于路径提案与量子输入。所有标记、原生标签和槽符号均为私有，只公开总旗标及最终量子输出。

沿用 PF2 的基础相位，令 $\varepsilon_{i,p}$ 为所选坐标的开关。槽符号取

$$
\Pr(F_i=f\mid\varepsilon_i,s_i)
=\frac{1+f\operatorname{sgn}(\mu)r_i(s_i)\varepsilon_{i,p}}2,
\qquad \operatorname{sgn}(0)=0.
\tag{OM8}
$$

因为 $|r_i|\le1$，每个概率都合法，边界也包括在内。$\mu=0$ 时取公平槽符号，无须除法。若 $\xi_i\in\{\pm1\}^6$ 是实际门标签，PF2 的开关积分给出

$$
\Pr(\xi_i,F_i=f\mid s_i)
=2^{-7}\bigl(1+f|\mu|r_i(s_i)\xi_{i,p}\bigr).
$$

把标签分为左右三符号 $\xi_{i,L},\xi_{i,R}$，并令 $u_\zeta=(1+\zeta_1i+\zeta_2j+\zeta_3k)/2$。实际门矩阵为 $\mathsf G_i=U(u_{\xi_{i,L}})\otimes\overline{U(u_{\xi_{i,R}})}$，一次作用是 $\mathsf G_k\cdots\mathsf G_1$。未加权的单槽平均是完全退极化 $\mathcal D_4=\mathcal D\otimes\mathcal D$，符号加权块是 $|\mu|r_i(\mathscr L_C\otimes\mathcal D)/2$，其中 $C=[e]_\times$，$\mathscr L_R(I)=0$、$\mathscr L_R(\sigma(v))=\sigma(Rv)$。给定全部标记后，各槽独立。令 $F=\prod_iF_i$，实际前向顺序的加权 Bloch 乘积和完整信道为

$$
\begin{aligned}
R(s)&=\left(\frac{|\mu|}{2}r_k(s_k)C\right)\cdots
\left(\frac{|\mu|}{2}r_1(s_1)C\right),\\
\Upsilon_W(A)&=\frac12\sum_{f=\pm1}|f\rangle\langle f|\otimes
\left[\mathcal D_4(A)+f d_W(\mathscr L_{C^k}\otimes\mathcal D)(A)\right],\\
d_W&=\alpha_k\mathbb E_W\prod_i r_i(s_i).
\end{aligned}
\tag{OM9}
$$

式中没有逆槽。最右边的矩阵作用最早，这保留实际前向乘法顺序。用 $\mathbf1_{\{F=f\}}=(1+f\prod_iF_i)/2$ 展开，未加权项给出 $\mathcal D_4^k=\mathcal D_4$，加权项由条件独立性给出 $R(s)$。总旗标对任何输入公平，方括号为给定旗标的条件信道，恒等式可张量任意辅助系统。丢弃旗标后精确得到 $\mathcal D_4$。

取有向正交基 $(a,b,e)$，其中 $e\times a=b$，令 $\Pi=I-ee^{\mathsf T}$，$Q_k$ 为绕已知轴 $e$ 转 $k\pi/2$ 的已知旋转。由于 $C^2=-\Pi$，有

$$
C^k=Q_k\Pi,\qquad \operatorname{rank}\Pi=2,\qquad\det Q_k=1.
\tag{OM10}
$$

所以奇数、偶数 $k$ 都可先撤销 $Q_k$，再在 $f=-1$ 时撤销绕 $e$ 的 $\pi$ 旋转，把左条件信道统一化为 Bloch 矩阵 $\operatorname{diag}(d_W,d_W,0)$。该矩阵对应 Pauli 概率

$$
P_d(+)=\frac14+\frac d2,\qquad
P_d(-)=\frac14-\frac d2,\qquad P_d(0)=\frac12.
\tag{OM11}
$$

$+$、$-$ 分别选择 $I,\sigma(e)$，$0$ 时公平选择 $\sigma(a),\sigma(b)$。随后恢复已知旋转和公平旗标，并将右比特退极化，就精确模拟 (OM9)。归一化左 Choi 矩阵的四个特征值是 $1/4+d/2,1/4-d/2,1/4,1/4$。此处 $|d_W|\le\alpha_k\le\pi^{-k}<1/2$，因为 $|\mu|\le2/\pi$ 且 $k\ge2$，故信道和全部模拟概率合法。反过来，左比特与一个辅助比特的 Bell 制备，在上述已知校正后的 Bell 测量精确提取 (OM11)，把后两种 Pauli 结果合并为零。这一步保留秩二信道的两个非零 Bloch 方向。

## 公共三值模拟与精确有限风险 {#ou-ordered-native-risk}

若 $\Delta=0$，则 $\mu=0$，所有设置的系数均为零，使用共同律 $P_0$ 即可。以下设 $\Delta>0$。先看顶点设置。只有单标记顶点在两路下具有不同输出律，它们必为 $P_t,P_{-t}$，且 $|t|\le\Delta/2$。从 $Z\sim P_{\Delta/2}$ 出发，以一个已知独立硬币保留或翻转 $Z$ 的正负号，保留概率为 $(1+2t/\Delta)/2$，即可同时把两备择变成 $P_t,P_{-t}$。零值保持零。其余顶点的两路系数相同，可丢弃 $Z$ 并从共同的 $P_d$ 生成输出。共同系数由 (OM1) 精确确定。对四顶点的私有混合先抽顶点，再作此处理，就模拟每个允许的标量设置。

由 (OM9)–(OM11)，从同一个 $P_{\Delta/2},P_{-\Delta/2}$ 实验到任意设置的处理与未知路径无关，对任意量子输入和辅助系统成立。自适应经典选择可逐次代入这个模拟，未使用的样本补到预算末尾。最优固定设置 (OM6) 的 Bell 实验又能逐次提取全部三值样本。因此至多 $N$ 次新鲜调用的最优等先验平均错误恰为

$$
\begin{aligned}
R_N^*&=\frac{1-\operatorname{TV}
(P_{\Delta/2}^{\otimes N},P_{-\Delta/2}^{\otimes N})}{2}\\
&=\frac12\sum_{u+v+w=N}\frac{N!}{u!v!w!}\,
4^{-(u+v)}2^{-w}\\
&\quad\cdot\min\left\{
(1+\Delta)^u(1-\Delta)^v,
(1-\Delta)^u(1+\Delta)^v\right\}.
\end{aligned}
\tag{OM12}
$$

特别地 $R_0^*=1/2$，$R_1^*=1/2-\Delta/4$。三值分数的均值为 $\pm\Delta/2$，以零为样本均值阈值，Hoeffding 给出错误上界 $\exp(-N\Delta^2/8)$。另一边，

$$
\chi^2(P_{\Delta/2}\Vert P_{-\Delta/2})
=\frac{2\Delta^2}{1-\Delta^2},\qquad
\operatorname{TV}\le\frac12
\sqrt{\left(1+\frac{2\Delta^2}{1-\Delta^2}\right)^N-1}.
\tag{OM13}
$$

故对固定 $0<\delta<1/2$，当 $\Delta\downarrow0$ 时，最小预算为 $\Theta(\Delta^{-2})$。明确的必要、充分预算分别由

$$
N\ge\frac{\log(1+4(1-2\delta)^2)}
{\log(1+2\Delta^2/(1-\Delta^2))},\qquad
N\ge\frac{8\log(1/\delta)}{\Delta^2}
\tag{OM14}
$$

给出，充分预算向上取整。$\Delta=0$ 时每个预算的风险为 $1/2$。$\Delta>0$ 时三值律有共同的正支撑，任何有限预算都不能达到零错误。$\delta\ge1/2$ 时零调用足够。

## 预选不同槽轴的扩展 {#ou-ordered-fixed-axes-extension}

还可允许每槽预选不同的左原生坐标。记三个坐标的校准为 $\mu_a=m_{p_a}(T)$，令 $\mu_*=\max_a|\mu_a|$。在这个扩展类中，以 $\mu_*$ 代替 (OM4) 的 $|\mu|$ 所得 $\Delta_*$，精确给出 (OM12) 的最优风险。若槽 $i$ 选轴 $e_i$ 和校准 $\mu_i$，则 (OM9) 中的 $\alpha_k$ 与 $C^k$ 分别改为 $\prod_i(|\mu_i|/2)$ 和

$$
M=[e_k]_\times\cdots[e_1]_\times,\qquad
\|M\|_{\rm op}\le1,\qquad\operatorname{rank}M\le2.
$$

给出这个更大类的公共模拟证明。保向奇异值分解可写为 $M=O_1\operatorname{diag}(q_1,q_2,0)O_2^{\mathsf T}$，其中 $O_1,O_2\in SO(3)$、$0\le q_i\le1$。零奇异方向可吸收两个正交因子的行列式符号。独立取符号 $E_1,E_2$，均值为 $q_1,q_2$。矩阵 $Z_E=\operatorname{diag}(E_1,E_2,E_1E_2)$ 是已知保向旋转，且

$$
\mathbb E Z_E\operatorname{diag}(d,d,0)
=d\operatorname{diag}(q_1,q_2,0).
$$

在 (OM11) 的信道前施加 $O_2^{\mathsf T}$，后施加随机 $Z_E$ 和 $O_1$，就得到 Bloch 矩阵 $dM$。公平旗标的负块用核心平面的已知 $\pi$ 旋转生成。乘积增益至多 $(\mu_*/2)^k$，故每个单标记顶点的对称系数绝对值至多 $\Delta_*/2$，其余顶点仍为共同律。前面的硬币模拟与这个旋转处理相接，给出同一 $P_{\Delta_*/2},P_{-\Delta_*/2}$ 的公共模拟。混合与跨调用经典自适应也逐次适用。在达到 $\mu_*$ 的坐标上使用同轴设置 (OM6) 已达到 (OM12)，其中 $\Delta$ 换为 $\Delta_*$。若 $\mu_*=0$，所有设置都无信号。轴在调用开始前选定且与未读标记无关，槽间另插相干操作或让轴依赖标记需另行分析。

## 小阶数值、算术尺度与资源 {#ou-ordered-native-scales}

前两阶的全部常数如下，表中 $\mu=m_p(T)$ 保持精确有限校准。

| $n$ | $m$ | $k$ | $c_n$ | 最优局部期望差 $2^nc_nB_n$ | $\Delta$ | $(d_U,d_V)$ |
| --- | --- | --- | --- | --- | --- | --- |
| $1$ | $2$ | $2$ | $1/2$ | $1$ | $|\mu|^2/4$ | $(|\mu|^2/8,-|\mu|^2/8)$ |
| $2$ | $4$ | $3$ | $3/32$ | $3/4$ | $3|\mu|^3/32$ | $(3|\mu|^3/64,-3|\mu|^3/64)$ |

当 $n=1$，(OM2) 是 $(s_1-s_2)/4$。当 $n=2$，它是 $3(s_1-2s_2+s_3)/64$，最优设置只在中央槽使用 $-s_2$。PF4 的旧 ABA 指示函数给出系数差 $3|\mu|^3/128$，所以新系数差恰为其四倍。旧接口在这两路的系数为 $(3|\mu|^3/128,0)$，新接口为表中的对称系数。两者的有限风险分别由 PF6 与 (OM12) 给出。

冻结经典 RH [@thm-ou-ch03-imported-rh] 提供临界线输入。[固定素数 Landau 公式](appendix-c.md#尖截断的陆道和)及[零点计数归一化](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)给出

$$
\mu=a_T\ell_p+O(e_T),\qquad
\ell_p=-\frac{2\log p}{\pi\sqrt p}\ne0,\qquad
e_T=o(a_T),\quad a_T\sim(\log T)^{-1}.
$$

固定 $n,p$ 后，$\Delta\sim c_nB_n|\ell_p|^{n+1}a_T^{n+1}/2$，固定错误率的调用阶为 $(\log T)^{2(n+1)}$。有限 $T$ 的 (OM4) 与 (OM8) 始终使用真实 $\mu$，零校准坐标给出完全无信号的旗标信道。Landau 渐近只负责尺度和充分高处的非零性。

每次最优调用仍须抽取并排序 $k$ 个时间提案。选定中央秩后，只须在该时刻作一次局部传感，其余槽目标全为常数。一次新鲜复合含一条 $m$ 块实际路径和 $k$ 个原生门，预算 $N$ 因而对应 $kN$ 个门、$kN$ 个时间提案和 $N$ 个被传感的标记。模型规定传感、缓存与设置在共同日程内完成。静止寄存器的总时为 $t_{\rm p}+mD+k\delta_{\rm nat}+t_{\rm r}$，移动载体则把 $mD$ 换成 PO2 的共同固有时积分。相同固定重复次数保留两路等时。校准、生成提案及控制器处理的物理成本需另给实现。

## 取得全部标记时的信号与样本量 {#ou-ordered-full-mark-comparison}

另行给予观察者全部 $k=n+1$ 个标记，就得到由 (OM1) 定义的经典实验。令 $S_0,\ldots,S_n$ 独立公平取 $\pm1$，$\mathcal V_n=\binom{2n}{n}$。由 (OM2)，全部标记的精确总变差及最佳单秩标记的总变差分别是

$$
\begin{aligned}
\operatorname{TV}_{\rm all}
&=2^{n-1}c_n\mathbb E\left|\sum_{j=0}^nb_jS_j\right|,\\
\operatorname{TV}_{\rm rank}&=2^{n-1}c_nB_n.
\end{aligned}
\tag{OM15}
$$

例如 $n=1,2$ 时，$\operatorname{TV}_{\rm all}$ 分别为 $1/2,3/8$，均等于 $\operatorname{TV}_{\rm rank}$。一般地，Vandermonde 恒等式给出 $\sum_jb_j^2=\mathcal V_n$。Stirling 公式给出

$$
B_n\sim2^n\sqrt{\frac2{\pi n}},\qquad
\mathcal V_n\sim\frac{4^n}{\sqrt{\pi n}},\qquad
\frac{\max_j|b_j|}{\sqrt{\mathcal V_n}}\longrightarrow0.
$$

归一化符号和的特征函数是 $\prod_j\cos(tb_j/\sqrt{\mathcal V_n})$。其对数为 $-t^2/2+O(t^4B_n^2/\mathcal V_n)$，故该和趋于标准正态。二阶矩恒为一使绝对值一致可积，因而其绝对一阶矩趋于 $\sqrt{2/\pi}$。于是

$$
\frac{\operatorname{TV}_{\rm rank}}{\operatorname{TV}_{\rm all}}
\sim\left(\frac\pi n\right)^{1/4},\qquad
\frac{\operatorname{TV}_{\rm native}}{\operatorname{TV}_{\rm all}}
\sim\alpha_k\left(\frac\pi n\right)^{1/4},\qquad
\operatorname{TV}_{\rm native}=\Delta/2.
\tag{OM16}
$$

还可确定原始标记的固定错误率样本阶。任一 $U_n,V_n$ 都由相邻的互补双块组成，共有 $Q=m/2$ 个盒子。每个盒子在提案律下质量为 $1/Q$，内含等质量的 $A,B$ 两块。给定盒子计数与排序，一个盒子内 $l\ge1$ 次取样的标记模式为有序二项模式，单模式概率为 $\binom lj/2^l\le1/2$。最后的不等式从 $l=1$ 开始，由二项概率逐次取相邻平均得到。

记 $R$ 为被抽到的盒子数，$u(s)=2^{-k}$ 为均匀标记律。条件于盒子计数，各模式相对 $u$ 的比至多 $2^{k-R}$。盒子全不同时，每个标记独立公平。逐次揭示盒子，第 $i+1$ 次碰到旧盒子的条件概率至多 $i/Q$，故

$$
\frac{(Q)_k}{Q^k}
\le\frac{\mathbb P_W^{(k)}(s)}{u(s)}
\le\mathbb E2^{k-R}
\le\prod_{i=0}^{k-1}\left(1+\frac iQ\right).
\tag{OM17}
$$

这里 $(Q)_k/Q^k$ 是盒子全不同的概率，$k>Q$ 时为零。取 $k=n+1$、$n\to\infty$，并用碰撞的并合界和右端的指数界，得到两路对所有标记串一致满足 $\mathbb P_W^{(k)}(s)=2^{-k}(1+O(k^2/m))$。

令 $H_n=2^nc_n\sqrt{\mathcal V_n}$，则 $H_n\to0$，因为 $c_n=(n+1)!2^{-(n^2+5n-2)/2}$。将 (OM2) 的平方求和，并用 (OM17) 替换分母，得到

$$
\chi^2(\mathbb P_{U_n}^{(k)}\Vert\mathbb P_{V_n}^{(k)})\sim H_n^2.
\tag{OM18}
$$

亲和度 $A_n=\sum_s\sqrt{\mathbb P_{U_n}^{(k)}(s)\mathbb P_{V_n}^{(k)}(s)}$ 还满足

$$
1-A_n=\frac12\sum_s
\frac{(\mathbb P_{U_n}^{(k)}(s)-\mathbb P_{V_n}^{(k)}(s))^2}
{(\sqrt{\mathbb P_{U_n}^{(k)}(s)}+\sqrt{\mathbb P_{V_n}^{(k)}(s)})^2}
\sim H_n^2/8.
$$

对 $N$ 次独立完整标记记录，$\chi^2$ 为 $(1+\chi^2)^N-1$，而亲和度为 $A_n^N$。前者结合总变差上界给出必要阶 $\Omega(H_n^{-2})$，后者结合 $1-\operatorname{TV}\le A_n^N$ 给出充分阶 $O(H_n^{-2})$。故固定错误率的原始标记记录数恰为 $\Theta(H_n^{-2})$。

两实验的重复次数之比因此为

$$
\Theta\left(\frac{H_n^2}{\Delta^2}\right)
=\Theta\left(\alpha_k^{-2}\frac{\mathcal V_n}{B_n^2}\right)
=\Theta(\alpha_k^{-2}\sqrt n).
\tag{OM19}
$$

这是 $n\to\infty$、非零校准下的阶比较。两边每次都计 $k$ 个提案时，总提案数有同一比值。若计实际传感的标记，最优原生实验每次一个，完整标记实验每次 $k$ 个，比值为 $\Theta(\alpha_k^{-2}/\sqrt n)$。完整标记接口公开更多信息，原生接口还占用 $k$ 个门。上述计数分别说明提案、传感和门的数量，没有给它们指定相同物理价格。

PO8 已证明 Chen 顺序积分的首个非零次数，并记录了 Thue–Morse 散布子序列的既有 $k$-二项结果，见 [Lejeune–Leroy–Rigo，Lemma 30](https://arxiv.org/abs/1812.07330)。本页的 (OM1) 保留同块阶乘，(OM2) 给出完整抽样律，(OM5) 再对指定局部槽类求最优值。PF5–PF6 已有单设置的三值提取，(OM12) 用同一个实验同时支配全部允许设置。[环境参数化信道方法](https://arxiv.org/html/1808.01498#S7.SS2)提供公共模拟的数据处理框架。[Books 的 TFT 三槽算术读数](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)仍针对其原三元运算，本页另行规定并计算 $k$ 个前向槽的实验。
