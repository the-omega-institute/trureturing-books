# 首个可见顺序阶与原生槽的最优读数

`MODEL / ARGUED` 两条实际路径可以匹配完整时钟与带符号自旋回返，却在沿途标记的时间顺序上不同。[路径对 (PO1)–(PO8)](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-path-order)给出了这样的 Thue–Morse 族。本页求它的首个可见标记阶，以及各原生槽只读自身标记时能保留的最大信号。中央秩的一个带符号标记达到最优值。它还给出对自适应经典设置选择和任意量子输入都精确的公共三值模拟。加入一个固定标记后，顺序差异在自由换切点、反向和换标签后仍保留，二维联络的迹将其检出。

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

## 自由切点、反向与自由薄同伦 {#ou-ordered-free-cut-trace}

把正则实际体记为 $\mathcal B$。允许把闭路的起点移到任意角位置，并允许保向重参数化、整体反向及 $\mathcal B$ 的任意环境等距变换，包括反转空间定向的等距变换。固定标记使这个等价范围内仍有匹配全部低阶空间读数的不同路径。对每个 $n\ge1$，置

$$
\begin{aligned}
M&=BA^3B^3,&\widehat U_n&=U_nM,&\widehat V_n&=V_nM,\\
m'&=2^n+7,&a_n&=2^{n-1}+3,&b_n&=2^{n-1}+4.
\end{aligned}
\tag{OM20}
$$

两字分别有 $a_n$ 次 $A$ 和 $b_n$ 次 $B$。在 PO1 的同一个 $P$ 注册代表中，长度为 $m'\ell_0$，其中 $\ell_0$ 是单块长度，历时为 $m'D$。两路逐时刻共享 $t_{\rm ref},\tau,C_{\rm leg},U_P$，完整回返为同一 $G_0^{m'}$ 和带符号的 $S_0^{m'}$。对任意一次固定的有限光滑空间一形式族，全部至 $n$ 次的迭代积分仍相同。确切地说，添加共同后缀将 PO8 的差右乘常数项为一的 $\mathcal S(M)$，故不会产生更低次项。这里的钟剖面在共同的 $P$ 注册代表中比较。任意重新切开可从一条腿的内部开始，并改变时间原点。下文的迹和循环标记律与该切点无关。

### 标记固定循环注册

$U_n,V_n$ 由互补的相邻双字母块组成，内部同字母连串的长度至多为二，首尾连串均长一。因此两个标记字都恰有一个长三的 $A$ 连串。它前后的 $B$ 连串分别长 $1$–$2$ 和 $3$–$4$。循环移位若使两字相同，必须对齐这个 $A^3$，删除共同标记后就给出 $U_n=V_n$，与首字母不同矛盾。反序会交换这两个不等长的相邻 $B$ 连串，故也不能对齐。全局互换 $A,B$ 会交换不相等的总次数 $a_n,b_n$。这排除了循环移位、反序、换标签及其任意组合。

### 一个二维的自由薄同伦不变量

继续使用共同的镜像归一化探针 $\alpha,\beta$，将其支撑管外的值零延拓到整个 $\mathcal B$。对任意 $t>0$，取其上的辅助实 $SL_2$ 联络

$$
\mathcal A_t=t(E_{12}\alpha+E_{21}\beta),\qquad
dH=H\mathcal A_t,\qquad H(0)=I_2.
$$

它在两个完整字母上的输运分别为

$$
A(t)=\begin{pmatrix}1&t\\0&1\end{pmatrix},\qquad
B(t)=\begin{pmatrix}1&0\\t&1\end{pmatrix}.
$$

这是沿实际路径定义的数学辅助联络。PO1 的自旋回返仍由原 Levi–Civita 联络给出。记 $P_n(t),Q_n(t)$ 为 $U_n,V_n$ 的剪切矩阵积，并置 $R=\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$。互补给出 $Q_n=RP_nR$。从 $P_1=A(t)B(t)$ 开始直接相乘，奇数 $n$ 时 $P_n=\left(\begin{smallmatrix}a&b\\b&d\end{smallmatrix}\right)$，偶数 $n$ 时 $P_n=\left(\begin{smallmatrix}a&b\\c&a\end{smallmatrix}\right)$。于是

$$
\begin{aligned}
P_n-Q_n&=
\begin{cases}
\delta_n\operatorname{diag}(1,-1),&n\text{ 为奇数},\\
\delta_n\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right),&n\text{ 为偶数},
\end{cases}\\
\delta_1&=t^2,\qquad
\delta_{n+1}=
\begin{cases}
2b\delta_n,&n\text{ 为奇数},\\
(b+c)\delta_n,&n\text{ 为偶数}.
\end{cases}
\end{aligned}
\tag{OM21}
$$

这里的矩阵元属于当前的 $P_n$。奇数步相乘后的两个非对角元是 $2ab,2bd$，偶数步相乘后的两个对角元是 $a^2+b^2,a^2+c^2$，因而得到上述递推。$t>0$ 时 $b,c>0$，故每个 $\delta_n>0$。由于非对角元的一次项均为 $2^{n-1}t$，递推还给出

$$
\delta_n(t)=2^{n(n-1)/2}t^{n+1}+O(t^{n+2}).
$$

标记的矩阵积及其迹差精确为

$$
\begin{aligned}
M(t)&=\begin{pmatrix}1+9t^2&3t\\4t+9t^3&1+3t^2\end{pmatrix},\\
\mathcal T_n(t)&=\operatorname{tr}(P_n(t)M(t))
-\operatorname{tr}(Q_n(t)M(t))\\
&=\begin{cases}6t^2\delta_n(t),&n\text{ 为奇数},\\
(t+9t^3)\delta_n(t),&n\text{ 为偶数}.
\end{cases}
\end{aligned}
\tag{OM22}
$$

因此一个固定选择 $t=1$ 已同时分离所有 $n$。重新切开闭路将输运矩阵共轭，规范变换也将闭路输运共轭。迹均保持不变。若光滑自由同伦 $F\colon S^1\times[0,1]\to\mathcal B$ 的微分秩至多为一，则 $F^*(d\mathcal A_t+\mathcal A_t\wedge\mathcal A_t)=0$。切开圆柱后，矩形上的平坦输运使两条边界闭路的输运由移动基点轨迹的输运共轭。因此它们有同一迹，(OM22) 给出精确的自由薄同伦障碍。全部路径位于 PO1 的同一个强凸腰球帽内，沿到 $P$ 的唯一短测地线可收缩。故它们在通常的固定基点同伦和自由同伦下都为零类。

这个障碍也经得住上述环境等距变换。自由薄同伦保持任意一形式的一次积分，可由 Stokes 公式及 $F^*d\omega=0$ 得到。用 $[A],[B]$ 表示沿两条定向瓣积分的一维流。两条路径的共同流为 $a_n[A]+b_n[B]$，其支集是两瓣只在 $P$ 相交的嵌入八字图。若一个环境等距变换，随后可选整体反向，能使一路与另一路自由薄同伦，流相等就迫使该变换保留这个支集及其唯一四价点 $P$，并在两瓣上诱导带符号置换。正而不等的权重 $a_n,b_n$ 迫使有效置换固定每瓣及其方向。没有整体反向时，字母顺序保持。加上整体反向时，两瓣的方向也须同时反转，所得正字顺序反序。

两种情况都保持剪切迹。事实上，换标签由 $R$ 同时共轭，而 $A(t)^{\mathsf T}=B(t)$ 说明反序的迹等于换标签后的迹。物理整体反向还把闭路输运取逆，$SL_2$ 中 $\operatorname{tr}(H^{-1})=\operatorname{tr}H$。结合 (OM22) 即排除这些自由薄等价。这个流的论证也适用于环境微分同胚。

### 一个有理扩充门的精确酉迹 {#ou-ordered-rational-projective-trace}

`MODEL / ARGUED` 对 (OM20) 的同一实际路径族，一个固定的有理酉编码可以同时分离所有 $n\ge1$ 的标记对。原生 64 门生成的字母在同一标记、同一平方迹接口下连 $n=1$ 都无法分离。[已有的单门扩充](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)恰好足够。这里逐字读取沿途的 $A,B$ 标签，控制一个留在 $P$ 的相干寄存器。它是独立于 (OM8) 随机旗标的确定性控制接口。

用 $\mathsf U(q)$ 表示单位四元数的二维酉表示，满足 $\mathsf U(pq)=\mathsf U(p)\mathsf U(q)$、$\operatorname{tr}\mathsf U(q)=2\operatorname{Re}q$。固定

$$
\begin{aligned}
g&=(3+4i)/5,& a&=g^2=(-7+24i)/25,& b&=(-7+24j)/25,\\
q(A)&=a,&q(B)&=b,&q(W_1\cdots W_L)&=q(W_1)\cdots q(W_L),\\
\chi(W)&=\left|\frac{\operatorname{tr}\mathsf U(q(W))}{2}\right|^2
=\bigl(\operatorname{Re}q(W)\bigr)^2.
\end{aligned}
\tag{OM25}
$$

$a,b$ 的范数均为一。下文证明 $\chi(\widehat U_n)\ne\chi(\widehat V_n)$ 对每个 $n\ge1$ 成立。平方迹消去了四元数代表的正负号。

先看原生字母的限制。原生门的每个因子都是 Hurwitz 单位，因此原生门串的因子仍在该群中。Hurwitz 单位模去 $\{\pm1\}$ 是 $A_4$，共轭作用将正四面体的四个顶点作偶置换。四元数 $1,i,j,k$ 的类组成正规 Klein 子群 $K$。非恒等元素的阶为二或三，所有二阶元素都在 $K$ 中。对于任意原生门串产生的一侧编码，记 $x=q(A),y=q(B)$ 在 $A_4$ 中的类。第一对加标记后的类是 $xy^2x^3y^3$ 与 $yxyx^3y^3$。若 $x$ 的阶为三，$x^3=1$，两者经循环移位均为 $xy^5$。若 $x=1$ 或 $y=1$，两者直接相等。若 $x,y$ 都为二阶，它们在 $K$ 中交换。剩下 $x$ 二阶、$y$ 三阶的情况，第一类为 $xy^2x$，与 $y^2$ 共轭，第二类为 $(yx)^2$。因为 $A_4/K$ 的阶为三，$yx\notin K$，故这两类都为三阶。平方实部分对阶一、二、三分别为 $1,0,1/4$，所以全部情况都有相同的 $\chi$。

这个障碍也逐因子适用于完整双侧观测。若一路的双侧积为 $(q_L,q_R)$，则

$$
\left|\frac{\operatorname{tr}\bigl(\mathsf U(q_L)\otimes
\overline{\mathsf U(q_R)}\bigr)}4\right|^2
=(\operatorname{Re}q_L)^2(\operatorname{Re}q_R)^2.
$$

两侧都由 Hurwitz 单位编码时，第一标记对的平方迹在每侧分别相同。这里排除的是这个固定标记与迹观测下的全阶分离。

对 (OM25) 给出完整递推。令 $p_n=q(U_n)$、$q_n=q(V_n)$，取整数分子

$$
\begin{aligned}
p_n&=\frac{r_n+x_ni+y_nj+z_nk}{25^{2^n}},&
q_n&=\frac{r_n+y_ni+x_nj-z_nk}{25^{2^n}},\\
(r_0,x_0,y_0,z_0)&=(-7,24,0,0),&
s_n&=x_n+y_n,&d_n&=x_n-y_n,\\
r_{n+1}&=r_n^2-2x_ny_n+z_n^2,&
x_{n+1}&=(r_n-z_n)s_n,&y_{n+1}&=(r_n+z_n)s_n,\\
s_{n+1}&=2r_ns_n,&d_{n+1}&=-2s_nz_n,&z_{n+1}&=s_nd_n.
\end{aligned}
\tag{OM26}
$$

交换 $i,j$ 并将 $k$ 变号是四元数自同构，它把 $p_n$ 送至 $q_n$。直接展开 $p_nq_n$ 得 (OM26)，$q_np_n$ 给出互换后的式子。全部虚部分子保持被四整除，$r_n$ 始终为奇数，故 $s_n$ 永不为零。从 $d_0=24,z_0=0$ 出发，递推进一步给出偶数 $n$ 时 $d_n\ne0,z_n=0$，奇数 $n$ 时 $d_n=0,z_n\ne0$。

标记的四元数由精确乘法得到

$$
T=q(M)=ba^3b^3=
\frac{1937282249+3391245000i+4162254432j+2162160000k}{25^7}.
$$

将这四个整数依次记为 $T_0,T_i,T_j,T_k$。注意 $T_i-T_j=-771009432\ne0$、$T_k\ne0$。若 $L=2^n+7$，两条标记字的实部分子差为

$$
25^L\bigl(\operatorname{Re}(p_nT)-\operatorname{Re}(q_nT)\bigr)
=-d_n(T_i-T_j)-2z_nT_k\ne0.
\tag{OM27}
$$

偶数 $n$ 时只有第一项非零，奇数 $n$ 时只有第二项非零。还须排除两实部恰好互为相反数。每个字母的整数四元数分子模四都是 $(1,0,0,0)$，所以长度 $L$ 的两条标记字的实部分子都模四余一。它们的和模四余二，不能为零。结合 (OM27)，两实部既不相同也不互为相反数，因而平方严格不同。这证明所有 $n\ge1$。

这个迹保留所需的对称性。循环换切点和闭路规范变换均将总积共轭。对瓣内部的切点，可取辅助酉联络 $\mathcal C=\theta(i\alpha+j\beta)$、$dH=H\mathcal C$，其中 $\cos\theta=-7/25,\sin\theta=24/25$。其完整两瓣输运正是 $a,b$，故移动基点的共轭论证同样适用。整体换标签由 $(i+j)/\sqrt2$ 共轭实现。反自同构 $J(q)=k\bar q\bar k$ 固定 $i,j$ 并保持实部，因此对整个正字反序也保持迹。这里的换标签、反序和切点变换作用于整个标记字。实际反向走同一个已定义联络则将总积取逆，单位四元数的逆仍有相同实部。于是这些变换及其组合保持 $\chi$，并可接续前面的流论证所限定的环境等距变换范围。

精确门串给出 (OM25) 与实际字母表的连接。以 $(u,v)$ 表示作用 $Z\mapsto uZ\bar v$，因子对逐项同序相乘。令 $s=(1+i+j+k)/2$，取原生字母 $h=(s,s)$、$e=(s,-js)$，其中 $-js=(1-i-j+k)/2$。令 $t=(g,g)$ 为已有扩充字母，则

$$
\begin{aligned}
c&=he^{-1}=(1,j),&
w&=tctc^{-1}=(g^2,1)=(a,1),\\
hwh^{-1}&=(sas^{-1},1)=(b,1),&sis^{-1}&=j.
\end{aligned}
\tag{OM28}
$$

这里 $jgj^{-1}=g^{-1}$，故 $w$ 的右因子是 $gjgj^{-1}=1$。原生逆字母仍是八乘八字母表中的一个字母。积 (OM28) 按通常算符约定由最右因子先作用，例如 $w$ 依次施行 $c^{-1},t,c,t$。$w$ 展开为两个扩充字母和四个原生字母。在 $a$ 的宏门中加入恒等串 $hh^{-1}$，就和 $hwh^{-1}$ 一样各用两个扩充字母、六个原生字母。对每种槽规定共同历时后，两种标签及全部 $L$ 块都有匹配的门日程。这证明增加一个生成元足够，而前面的第一对障碍证明增加零个不够。最小性针对该编码与迹合同所需的新增生成元数。

`MODEL` 在每个经过的瓣上读出其标签，依次施行相应宏门，始终保持寄存器相干。前向列向量电路的总积为 $\mathsf U(q(W_L))\cdots\mathsf U(q(W_1))$。上面的 $J$ 恒等式保证它与 (OM25) 有相同迹。将左比特与一个参考比特制备为 $|\Phi\rangle=(|00\rangle+|11\rangle)/\sqrt2$，宏门边界上的右作用为恒等，则投影回同一 Bell 态的概率是

$$
\begin{aligned}
\Pr(\Phi\mid W)&=
\bigl|\langle\Phi|(\mathsf U(q(W))\otimes I_2)|\Phi\rangle\bigr|^2
=\chi(W),\\
\Pr(\Phi\mid\widehat U_1)&=(118510574777/25^9)^2,\\
\Pr(\Phi\mid\widehat V_1)&=(2609318894777/25^9)^2.
\end{aligned}
\tag{OM29}
$$

这两个有理数由 $abT,baT$ 的实部直接相乘得到，且均在 $[0,1]$ 内。概率不同给出重复 Bell 读数中的可辨信号，有限次实验仍有抽样误差。该模型明确使用沿路标签控制、相干存储和 Bell 制备与读出。

### 任意有限字的固定双侧程序 {#ou-ordered-fixed-fractran}

`MODEL / ARGUED` 清分母之后，能否由一张固定的首个可整除规则表读取有理 TFT 门 $a,b$ 的任意有限二进制字？两条双侧规则就够了。在下面的编码上，每个字母恰好启用一条规则，读完后两条都失败。这也覆盖全部带标记的自由切点族。

对一般预先指定的门串，原生双侧门的整数分子除以 $4$，扩充门的整数分子除以 $25$。将第 $j$ 步写成整数线性映射 $N_j/d_j$，对初始整数提升 $Z_0$ 乘 $D=\prod_{j=1}^r d_j$。施行前 $k$ 步后得到 $(D/\prod_{j=1}^kd_j)N_k\cdots N_1Z_0$，因而每一步保持整数。要由一张固定规则表选择预定字，还须证明其他规则会被拒绝。下文对 $a,b$ 给出这个证明。

令 $\mathcal H_{\mathbb Z}$ 为 Lipschitz 整四元数，$N(q)=q\bar q$。取

$$
X_A=3+2i,\qquad X_B=3+2j,\qquad N(X_A)=N(X_B)=13,
$$

并令 $C_A=25a$、$C_B=25b$，于是 $N(C_A)=N(C_B)=625$。使用固定有序程序 $[R_A,R_B]$。对 $s\in\{A,B\}$，规则 $R_s$ 把整状态 $Q$ 送到

$$
R_s(Q)=\frac{C_sQ\bar X_s}{25\cdot13}
$$

当且仅当完整分子 $C_sQ\bar X_s$ 的每个坐标都被 $325$ 整除。这个逐坐标测试之前不做约分。

选取满足 $13\nmid N(u)$ 的整种子 $u$，其中包括 $u=1$。对 $W=w_1\cdots w_L$，定义

$$
P_k=C_{w_k}\cdots C_{w_1},\qquad
S_k=X_{w_L}\cdots X_{w_{k+1}},\qquad
Q_k=25^{L-k}P_k uS_k,
$$

其中 $0\le k\le L$，空积取 $1$。完整编码输入是 $Q_0$。在 $Q_k$ 处下一个应读字母是 $w_{k+1}$。若 $s=w_{k+1}$，则 $S_k=S_{k+1}X_s$，从而

$$
C_sQ_k\bar X_s
=25^{L-k}13P_{k+1}uS_{k+1}
$$

完整分子因此被 $325$ 整除，且 $R_s(Q_k)=Q_{k+1}$。这给出整四元数上的匹配跃迁。

同一状态会拒绝另一条规则。模 $13$ 化并用

$$
\rho(w+xi+yj+zk)=
\begin{pmatrix}w+5x&y+5z\\-y+5z&w-5x\end{pmatrix}
$$

把 $\mathcal H_{\mathbb Z}/13\mathcal H_{\mathbb Z}$ 识别为 $M_2(\mathbb F_{13})$。这里 $i\mapsto\operatorname{diag}(5,-5)$、$j\mapsto\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$、$k=ij$。两个基矩阵的平方均为 $-I$ 且彼此反交换，所以 $\rho$ 保持乘法。四个基像线性独立，且 $\det\rho(q)=N(q)\pmod {13}$。所以 $u$、每个 $C_s$、每个 $P_k$ 和 $25$ 在这个商中都可逆。两个右因子的秩一分解为

$$
\rho(X_A)=(0,1)^{\mathsf T}(0,6),\qquad
\rho(X_B)=(3,11)^{\mathsf T}(1,5)
$$

将所列列向量与行向量记为 $a_s,b_s^{\mathsf T}$。四个行列收缩 $b_s^{\mathsf T}a_t$ 按 $(s,t)=(A,A),(A,B),(B,A),(B,B)$ 排列，在 $\mathbb F_{13}$ 中依次为 $(6,1,5,6)$。因此对 $k<L$，$\rho(S_k)=\lambda a_{w_L}b_{w_{k+1}}^{\mathsf T}$ 且 $\lambda\ne0$，其右核由最右因子决定。非零秩一 $2\times2$ 矩阵的伴随阵像空间就是它的核。模 $13$ 下，乘积 $S_k\operatorname{adj}(X_s)$ 恰在 $\ker X_s=\ker S_k$ 时为零。行向量 $(0,6)$ 与 $(1,5)$ 不成比例，所以两个右核不同。这就给出

$$
S_k\bar X_s\equiv0\pmod {13}
\quad\Longleftrightarrow\quad s=w_{k+1}
$$

在这个表示中 $\bar X_s$ 正是 $X_s$ 的伴随阵。左侧可逆因子和模 $13$ 的单位 $25^{L-k}$ 不会改变这个零检验。因此只有匹配分子的模 $13$ 余数为零，而上面的整数计算又给出了因子 $25$。不匹配规则的坐标不能全被 $325$ 整除，于是保持 $R_A$ 先于 $R_B$ 的优先级就会准确选择下一个字母。

在 $k=L$ 时，$S_L=1$ 且 $Q_L=P_Lu$ 模 $13$ 可逆。因此两个 $C_sQ_L\bar X_s$ 都不为零模 $13$，两条规则都失败。$L=0$ 也包含在内。实际跃迁恰有 $L$ 次，然后精确停机。

停机时有

$$
\frac{Q_Lu^{-1}}{25^L}=q(w_L)\cdots q(w_1)
$$

前文的恒等式 $J(q)=k\bar q\bar k$ 可从这个反序乘积恢复 $q(W)$，并保持实部。取 $u=1$ 时，OM29 的观测量正好是

$$
\chi(W)=\frac{\operatorname{Re}(Q_L)^2}{N(Q_L)}
$$

已有标记输入 $\widehat U_1,\widehat V_1$ 因而精确给出 OM29 的两个概率，(OM27) 的论证继续分离每个 $n\ge1$ 的标记对。

每个阶段的平方范数为

$$
N(Q_k)=25^{2(L-k)}625^kN(u)13^{L-k}
=25^{2L}N(u)13^{L-k}
$$

所以每次跃迁都把平方范数除以 $13$，同一长度且使用同一种子的字在每条记录中都有相同范数。每个实际状态都不为零模 $13$，故四个坐标的 $13$-进赋值最小值为零。约定 $v_{13}(0)=\infty$，从 $v_{13}(N(Q_k))$ 中减去该最小值的两倍就得到 $L-k$。非零有理缩放 $Q\mapsto tQ$ 分别给这两个赋值加上 $2v_{13}(t)$ 和 $v_{13}(t)$，故这个差是有理射线不变量。实际整数规则仍依赖所选尺度。固定 $u$ 时，由所列范数界可知输入及每个状态的四坐标共占 $O(L+1)$ 比特，运行恰有 $L$ 次跃迁。

此前的[逐字守卫编译与字面 $64$ 门限制](appendix-a-arc-body-transport.md#ou-short-waist-native-replay)保留各自范围。守卫编译覆盖一般有限归一化门串，带标量素数标签的规则表随门串改变。字面原生表则反复选择最初启用的同一门。本节固定的是两条双侧规则，随字长变化的是编码输入。它沿用[《Omega Math》§16.2 的右侧整除模型](https://github.com/the-omega-institute/trureturing-books/blob/100ed2c03150003158219069bd0575e6661de947/books/omega-math/zh/ch16-omega-fractran-and-nonabelian-stack.md#sec-om-ch16-omega-fractran-spinor-gate)的逐坐标测试，双侧门约定见[§15.5.3](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)。[《Omega Math》§14.4 的模 $5$ 非零归纳](https://github.com/the-omega-institute/trureturing-books/blob/100ed2c03150003158219069bd0575e6661de947/books/omega-math/zh/ch14-adelic-closure-and-hurwitz-primes.md#thm-ch14-reduced-word-non-scalar)提供了秩一方法，模 $13$ 的具体论证已完整写在上面。该构造的证据级别是 `MODEL / ARGUED`，[§16.1 冻结的标量 FRACTRAN 语义](https://github.com/the-omega-institute/trureturing-books/blob/100ed2c03150003158219069bd0575e6661de947/books/omega-math/zh/ch16-omega-fractran-and-nonabelian-stack.md#sec-om-ch16-scalar-fractran)仍针对标量程序。

算术状态携带完整字，未读后缀在右侧，其原始中间取向包含尚未消费的输入。一次跃迁消费一个字母，跃迁数给出算术拍数。输出解码恢复 OM28–OM29 的同一有理门积与标记迹。几何微字母日程、Bell 制备和沿路控制器仍按 OM28–OM29 的模型分别规定。

冻结经典 RH 继续为 (OM24) 的素数相位均值与 Landau 尺度提供独立的算术校准。(OM25)–(OM29) 的确定性酉迹只用有理门乘法和沿路标签，不使用零点抽样。两者在同一实际路径族上保留不同的可观测接口，门控制、存储与读出的物理代价仍由各自模型规定。


### 两槽边缘相同的 TFT 三元奇偶读出 {#ou-ordered-tft-parity}

任意已知轴角下的读出增益、完整奇偶保真条件及四分之一转角的自适应有限风险，见[旋转轴与奇偶保真](appendix-g-tft-rotation-parity.md#ou-tft-rotation-parity)。

`MODEL / ARGUED` 三个原始槽中，任意两个都可以完全不含奇偶信息，而固定前向积 $XY^{-1}Z$ 的一次有向 $j$ 轴测量精确恢复三符号之积。下面给出三个相连的结论：这一读出可由固定六条双侧整除规则精确实现；八种输入的径向范数日志相同；在明确的素数相位随机制备下，完整调用的最佳有限风险等于一个有偏符号实验，其固定误差调用数为 $\Theta(\log^2 T)$。这里沿用球面探针和精确算术模型，所有坐标均在共同登记的定向标架中比较。

**源槽与有向读出。** 固定潜在奇偶 $t\in\{\pm1\}$，独立抽取公平掩码 $\epsilon_1,\epsilon_2$，再置 $\epsilon_3=t\epsilon_1\epsilon_2$。三个原始标号槽为

$$
X=\frac{1+\epsilon_1 i}{\sqrt2},\qquad
Y=\frac{1+\epsilon_2 j}{\sqrt2},\qquad
Z=\frac{1+\epsilon_3 k}{\sqrt2},\qquad
\mathcal T=XY^{-1}Z.
$$

条件于任意 $t$，每个二槽符号对的四种取值各有概率 $1/4$，因为其中任意两个符号唯一决定第三个。因而至多两个原始标号槽的任意子集均匀，且其分布不依赖 $t$。允许事先固定槽，或在一份新鲜三元组上根据已见符号和独立私有随机数，经典自适应选择至多两个不同槽。首个符号公平；条件于其值，任何不同的第二槽符号仍公平。因此整个选择与读出记录也不依赖 $t$。这里允许直接看到所选符号及其旋转器，但完整源输入、未读槽和控制记录隐藏，不能读取编码它们的整数原始状态。

用 $q:v\mapsto qv\bar q$ 作用于单位虚四元数。最右因子先作用，实际时序为 $Z,Y^{-1},X$，于是

$$
j\ \xrightarrow{\ Z\ }\ -\epsilon_3 i
\ \xrightarrow{\ Y^{-1}\ }\ -\epsilon_2\epsilon_3 k
\ \xrightarrow{\ X\ }\ t j,\qquad
\langle j,\mathcal Tj\overline{\mathcal T}\rangle=t.
$$

这就是所需的一轴读出。必须保留有向 Hopf 向量的正负：若只报告无向直线 $\mathbb Rj$，两种输出就重合。在单位 $S^2$ 上，这三段短大圆弧各长 $\pi/2$；两个接点的入射与出射切向分别沿不同坐标轴，故各有一个正交转向。相干二能级版本制备 $+j$ 本征态并测量 $j$，输出的两个本征态正交，仍逐次确定性地给出 $t$。

**固定六条整除规则。** 将前一小节的双侧 $\Omega$-FRACTRAN 逐坐标整除约定和模 $13$ 表示直接用于有符号轴字母表 $\mathcal A=\{\pm i,\pm j,\pm k\}$。固定规则表为 $[R_i,R_{-i},R_j,R_{-j},R_k,R_{-k}]$，对每个 $v\in\mathcal A$ 取

$$
C_v=1+v,\qquad K_v=3+2v,\qquad
N(C_v)=2,\quad N(K_v)=13,\qquad
R_v(Q)=\frac{C_vQ\overline{K_v}}{13}.
$$

完整分子的四个整数坐标全被 $13$ 整除时且仅此时启用 $R_v$，测试前不约分。对任意满足 $v_{r+1}\ne-v_r$ 的有限时序字 $v_1\cdots v_L$，固定种子为 $1$，定义

$$
P_k=C_{v_k}\cdots C_{v_1},\qquad
S_k=K_{v_L}\cdots K_{v_{k+1}},\qquad
Q_k=P_kS_k\quad(0\le k\le L),
$$

空积为 $1$，完整输入为 $Q_0=S_0$。匹配字母 $v=v_{k+1}$ 时，$S_k=S_{k+1}K_v$，且 $K_v\overline{K_v}=13$，故 $C_vQ_k\overline{K_v}=13P_{k+1}S_{k+1}$，精确得到 $Q_{k+1}$。

还须排除全部错误规则。前述 $\rho$ 把每个 $K_v$ 化为非零秩一矩阵，把每个 $C_v$ 及 $P_k$ 化为可逆矩阵。对有符号坐标轴，$v\cdot w\in\{-1,0,1\}$，而 $K_vK_w$ 的实部为 $9-4v\cdot w$；它模 $13$ 为零当且仅当 $w=-v$，此时完整乘积正好是 $K_vK_{-v}=13$。因此 $K_vK_w\equiv0\pmod {13}$ 当且仅当 $w=-v$。又因 $\operatorname{adj}\rho(K_w)=\rho(K_{-w})$，秩一伴随阵判据说明 $K_v,K_w$ 的右核相同当且仅当 $v=w$。无相邻逆字母保证每个相邻秩一收缩非零，逐项相乘便知每个非空 $S_k$ 都是非零秩一矩阵，右核等于其最右字母 $K_{v_{k+1}}$ 的右核。左侧可逆累积不改变零检验，故

$$
C_vQ_k\overline{K_v}\equiv0\pmod {13}
\quad\Longleftrightarrow\quad v=v_{k+1}\qquad(k<L).
$$

在 $k=L$ 时，$Q_L=P_L$ 模 $13$ 可逆，而每个 $\overline{K_v}$ 非零，所以六条规则全部拒绝。$L=0$ 也如此。程序恰好跃迁 $L$ 次后停机，其归一化输出为 $Q_L/\sqrt{2^L}$。这沿用前一小节已说明来源的秩一方法，并将核分离具体应用到六个有符号轴。

本实验的时序标签为 $(v_1,v_2,v_3)=(\epsilon_3k,-\epsilon_2j,\epsilon_1i)$，相邻轴不同，因而满足上述条件。由范数乘法性 $N(Q_k)=N(P_k)N(S_k)$，终点和共同径向日志为

$$
\frac{Q_3}{\sqrt8}=\mathcal T,\qquad
\frac{Q_3j\overline{Q_3}}8=tj,\qquad
N(Q_k)=2^k13^{3-k},\qquad
\log N(Q_k)=k\log2+(3-k)\log13.
$$

八种符号三元组在每个算术拍 $k=0,1,2,3$ 都有同一范数和日志。整数中间态含完整编码的未读后缀；它的原始方向不是只含已读前缀的探针方向。解码后的终点才给出上述有向测量。

**素数校准与最佳有限风险。** 固定素数 $p$、高度 $T$，令 $N(T)>0$ 计数 $0<\xi\le T$ 的正非平凡零点纵坐标，含解析重数。隐藏假设 $h\in\{\pm1\}$ 在所有试验中保持不变。每次独立重抽一个等权纵坐标 $\xi$，规定条件制备

$$
\Pr(t=+1\mid\xi,h)=\frac{1+h\cos(\xi\log p)}2,
\qquad \epsilon_1,\epsilon_2\ \text{为独立公平掩码},\qquad
\epsilon_3=t\epsilon_1\epsilon_2.
$$

掩码还独立于 $\xi,h,t$。这一 Bernoulli 制备是模型的输入资源；假设改变的是奇偶制备，固定乘积与探针不变。条件于每个隐藏纵坐标及任意假设，二槽源律仍均匀。完整调用隐藏纵坐标、符号标签和控制记录，每次只给出新鲜完整旋转器 $\mathcal T$ 的普通操作，不提供槽间访问。定义原始余弦平均

$$
c_p(T)=\frac1{N(T)}\sum_{0<\xi\le T}\cos(\xi\log p),\qquad
\mathbb E[t\mid h]=h c_p(T),\qquad
m_p(T)=\frac2\pi c_p(T).
$$

最后一个量是前文一阶谐波圆偏移模型中的符号均值；本制备直接使用原始余弦，故这里的信号是 $c_p$。冻结经典 RH [@thm-ou-ch03-imported-rh] 提供 $\rho=1/2+i\xi$，从而 $p^{\rho-1/2}=e^{i\xi\log p}$。[附录 C.1 的尖截断陆道和](appendix-c.md#尖截断的陆道和)取 $x=p$、$J_T(0)=T$、$\Lambda(p)=\log p$，除以 $\sqrt p\,N(T)$ 再取实部，得到带负号的有限校准

$$
c_p(T)=-\frac{T}{2\pi N(T)}\frac{\log p}{\sqrt p}
+O_p\!\left(\frac{\log^2(3T)}{N(T)}\right),\qquad
|c_p(T)|\sim\frac{\log p}{\sqrt p\log T}.
$$

渐近式使用同一[零点计数归一化](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)，其中 $N(T)\sim T\log T/(2\pi)$；固定 $p$ 时余项相对主项趋零。RH 在这里提供临界线相位，所引解析估计提供平均的尺度；随机制备及其访问合同另作了明确规定。

任意至多二槽的源观测在两假设下完全同律，包括跨新鲜三元组的经典自适应策略。对完整调用，给定 $t$ 后，重新抽两个公平掩码就可重建完整带根旋转器的条件律，且这一步不依赖 $h$。因此一枚均值为 $h c_p(T)$ 的奇偶位能模拟任意输入和辅助系统上的完整普通调用。反向则由 $j$ 探针一次提取该位。逐次替换至多 $n$ 次新鲜完整调用，并用未用的位补满预算，证明含任意辅助系统、已知中间操作和自适应策略的最佳等先验风险，精确等于 $n$ 枚独立奇偶位的风险。

写 $\mu=|c_p(T)|$，当 $c_p(T)\ne0$ 时按其已知符号重标记输出，令 $b=(1+\mu)/2$、$a=(1-\mu)/2$。两假设的正号概率依次为 $b,a$。对 $0<\mu<1$，二项似然给出

$$
R_n^*=\frac12\sum_{r=0}^n\binom nr
\min\{b^ra^{n-r},a^rb^{n-r}\},\qquad R_0^*=\frac12.
$$

单个位的亲和度为 $A=2\sqrt{ab}=\sqrt{1-\mu^2}$，$n$ 位为 $A^n$。为写全所需界，对两种乘积概率质量函数 $P,Q$，有 $\sum\min(P,Q)\le\sum\sqrt{PQ}=A^n$，且 Cauchy–Schwarz 给出

$$
\begin{aligned}
\operatorname{TV}(P,Q)
&=\frac12\sum|\sqrt P-\sqrt Q|(\sqrt P+\sqrt Q)\\
&\le\frac12\sqrt{(2-2A^n)(2+2A^n)}
=\sqrt{1-A^{2n}},\\
\frac{1-\sqrt{1-(1-\mu^2)^n}}2
&\le R_n^*\le\frac12(1-\mu^2)^{n/2}.
\end{aligned}
$$

所以对固定 $0<\delta<1/2$，风险不超过 $\delta$ 的必要预算与充分预算分别为

$$
n\ge\frac{\log(1/[4\delta(1-\delta)])}{-\log(1-\mu^2)},\qquad
n\ge\frac{2\log(1/(2\delta))}{-\log(1-\mu^2)}.
$$

充分预算向上取整。因 $-\log(1-\mu^2)\sim\mu^2$，最少调用数为 $\Theta(\mu^{-2})=\Theta(\log^2 T)$，后一个等号针对固定素数和 $T\to\infty$。有限高度必须使用实际 $c_p(T)$：$\mu=0$ 时任意预算风险均为 $1/2$；$\mu=1$ 时一次调用完美；零调用始终风险 $1/2$。当 $0<\mu<1$ 时有限预算不可能零误差，因为两种位串律都有全支撑；目标误差至少 $1/2$ 则无需调用。

前文 (OM9)–(OM14) 的独立槽实验以及[第 15.5 节的独立 TFT 三槽三阶偏置](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)仍适用于各自的独立制备接口。这里的联合制备把相位偏置放入三符号奇偶相关，同时保持全部二槽边缘均匀；直接证明的乘积读出和条件模拟器给出其有限风险。模拟与提取正是 [Wilde–Berta–Hirche–Kaur 第 VII.2 节式 (239)–(240) 与定义 36](https://arxiv.org/html/1808.01498#S7.SS2)所述的环境参数化与可提取环境结构：本例的经典环境就是奇偶位，$j$ 探针提取它。具体三元乘积与六规则编码的证明已在本节给出。六条规则使用带符号轴旋转器和含未读字的输入编码；球面探针、共同标架、精确制备、隐藏控制及每次完整调用都是本模型的资源。这一构造的证据等级为 `MODEL / ARGUED`。

### 随高度增长的素数集与尖锐奇偶校准 {#ou-ordered-growing-prime-calibration}

`MODEL / ARGUED` 在上节的完整独立乘积接口中，让控制的素数集随零点高度增长，可以把固定素数的 $1/\log T$ 偏差提高到 $\sqrt{2/\pi}\,\log\log T/\log T$。下面在一个明确的有界、Haar 均值为零的傅里叶类中证明此系数最优，并给出达到同一渐近系数的直接制备。它沿用[六素数窄窗的平滑方法](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)与[随高度收窄的费耶尔快门](appendix-a-window-cutoffs-and-path-memory.md#ou-app-height-dependent-fejer-shutters)，同时控制增长的维数和频带。

**允许的类与结论。** 所有对数均为自然对数，$T$ 充分大。令

$$
H=\lfloor\log\log T\rfloor,\qquad
Y=\left\lfloor\frac{\log T}{20H}\right\rfloor,\qquad
\mathcal P=\{p\text{ 为素数}:p\le Y\},\qquad d=|\mathcal P|.
$$

在角环面 $(\mathbb R/2\pi\mathbb Z)^d$ 上使用归一化 Haar 测度 $d\theta$。令 $\mathcal C_T$ 为实三角多项式组成的类，满足 $\|f\|_\infty\le1$、$\int f\,d\theta=0$，且每个傅里叶模态 $m$ 满足所有坐标 $|m_p|<H$。记

$$
\mu_T(f)=\frac1{N(T)}\sum_{0<\gamma\le T}
 f((\gamma\log p)_{p\in\mathcal P}),\qquad
A_T=\max_{f\in\mathcal C_T}|\mu_T(f)|,
$$

其中正纵坐标按解析重数计数。这个有限维类闭且有界，因而紧致；线性泛函 $\mu_T$ 连续，最大值确实取到。冻结经典 RH [@thm-ou-ch03-imported-rh] 和下面的一致估计给出

$$
\begin{aligned}
A_T&=\frac{\sqrt{2/\pi}\,\log Y+O(1)}{\log T}
\sim\sqrt{\frac2\pi}\frac{\log\log T}{\log T},\\
\log Y&=\log\log T-\log\log\log T-\log20+o(1).
\end{aligned}
$$

因此加性精度也确定了 $\log\log\log T/\log T$ 项的系数为 $-\sqrt{2/\pi}$。最优性限定在 $\mathcal C_T$ 和上节规定的制备、隐藏记录与完整调用接口中。

每次独立重抽 $0<\gamma\le T$，给定固定假设 $h\in\{\pm1\}$，制备符号 $\tau$ 使

$$
\mathbb E[\tau\mid\gamma,h]=h f((\gamma\log p)_p).
$$

再抽两个独立公平掩码，与 $\gamma,h,\tau$ 及偏移独立，令 $\epsilon_3=\tau\epsilon_1\epsilon_2$，执行上节同一个 $XY^{-1}Z$。因此给定高度与假设，任意两槽的联合律仍然均匀。制备高度、偏移、符号标签与控制记录均隐藏；读出仍为定向 $j$ 探针。若 $n_\delta(T)$ 是等先验错误率不超过固定 $\delta\in(0,1/2)$ 所需的最少完整调用数，允许每次根据过去的观测经典自适应选择 $f\in\mathcal C_T$，则

$$
n_\delta(T)\sim\frac\pi2[\Phi^{-1}(1-\delta)]^2
 \left(\frac{\log T}{\log\log T}\right)^2,
$$

其中 $\Phi$ 为标准正态分布函数。以下依次证明一致算术校准、匹配制备与调用常数。

**增长频带上的一致陆道估计。** 令

$$
M=\exp\!\left((H-1)\sum_{p\le Y}\log p\right),\qquad
D=(2H-1)^d.
$$

标准切比雪夫界 $\sum_{p\le Y}\log p\le2Y$（充分大 $Y$）给出 $M\le T^{1/10}$。由 $d\le Y$，有 $\log D\le Y\log(2H-1)=o(\log T)$，即 $D=T^{o(1)}$。对任意非零模态，必要时取共轭，将频率写成 $x=\prod p^{m_p}=A/B>1$，其中 $A,B$ 互素且均不超过 $M$。唯一分解保证 $x\ne1$。

取离 $x$ 最近的素数幂 $q$。当 $x\ge2$ 时，相邻的 $2$ 的幂提供距离至多 $x/2$ 的候选；当 $1<x<2$ 时取 $q=2$。所以最近的 $q$ 总在 $[x/2,2x]$。若 $x\ne q$，整数差给出

$$
|x-q|\ge B^{-1},\qquad
|\log(x/q)|\ge\frac{|x-q|}{2x}\ge\frac1{2A},\qquad
\log x\ge\frac1A.
$$

在 [C.1 的尖截断公式](appendix-c.md#尖截断的陆道和)中用 RH 写 $x^\rho=\sqrt x\,e^{i\gamma\log x}$。除以 $\sqrt x$ 后，公式本身的两项余量由 $\sqrt x\le\sqrt{AB}$、$1/(\sqrt x\log x)\le\sqrt{AB}$ 控制。非共振时，再用 $|J_T(v)|\le2/|v|$ 和 $\Lambda(q)\le\log(2x)$ 控制保留的近频项。因此对整个频带一致有

$$
\sum_{0<\gamma\le T}e^{i\gamma\log x}
=-\frac{T}{2\pi}\frac{\Lambda(x)}{\sqrt x}
 +O\!\left(\sqrt{AB}\log^2(3T)\right),
$$

这里 $\Lambda(x)=0$，除非 $x$ 本身为整数素数幂。共振时 $q=x$、$J_T(0)=T$，余量同样成立。所用主文献是 [Ford–Soundararajan–Zaharescu，(1.6)，第 4 页](https://arxiv.org/pdf/0805.2745#page=4)；C.1 给出这里使用的一致形式。唯一分解使共振模态恰为 $\pm k e_p$，其中 $e_p$ 是素数 $p$ 的坐标向量，$1\le k<H$。

每个傅里叶系数的绝对值至多为 $1$。把至多 $D$ 个模态求和，再除以 $N(T)\asymp T\log T$，总余量为 $O(DM\log^2(3T)/N(T))=O(T^{-1/2})$（充分大 $T$），对 $f\in\mathcal C_T$ 一致。以 $\langle f,g\rangle=\int fg\,d\theta$ 记实配对，得到

$$
\begin{aligned}
\mu_T(f)&=-\frac{T}{2\pi N(T)}\langle f,G_Y\rangle+O(T^{-1/2}),\\
G_Y(\theta)&=2\sum_{p\le Y}\log p\sum_{k\ge1}p^{-k/2}\cos(k\theta_p),\\
F_Y(\theta)&=2\sum_{p\le Y}\frac{\log p}{\sqrt p}\cos\theta_p.
\end{aligned}
$$

$G_Y$ 中 $k\ge H$ 的项与 $f$ 正交。各素数坐标和各谐波的正交性给出

$$
\|G_Y-F_Y\|_2^2
=2\sum_{p\le Y}\frac{(\log p)^2}{p(p-1)}=O(1).
$$

右侧的无穷级数收敛。因此 $|\langle f,G_Y\rangle|\le\int|F_Y|\,d\theta+O(1)$，常数不随维数增长。

**绝对矩与匹配的费耶尔制备。** Haar 下各 $\Theta_p$ 独立且均匀。中心化独立项 $X_p=2(\log p)/\sqrt p\cos\Theta_p$ 的总方差为

$$
\sigma_Y^2=2\sum_{p\le Y}\frac{(\log p)^2}{p},\qquad
\sum_p\mathbb E|X_p|^3<\infty.
$$

三阶矩的收敛由与 $\sum_{r\ge2}(\log r)^3/r^{3/2}<\infty$ 比较得到。为得到加性而非相对误差，以独立中心高斯变量 $Z_p$ 逐项替换 $X_p$，保持各自方差。$Z_p$ 的三阶绝对矩之和也有限。函数 $g(s)=\sqrt{1+s^2}$ 的三阶导数一致有界，且 $0\le g(s)-|s|\le1$。每次对其余独立项之和条件化，作二阶 Taylor 展开；均值、方差项相消，余量至多为 $\|g'''\|_\infty(\mathbb E|X_p|^3+\mathbb E|Z_p|^3)/6$。求和后误差为 $O(1)$。高斯和的绝对矩因此给出

$$
\int|F_Y|\,d\theta=\sqrt{\frac2\pi}\,\sigma_Y+O(1).
$$

这里所需的 Mertens 和可由初等恒等式复核。令 $\psi(n)=\sum_{r\le n}\Lambda(r)=O(n)$。由 $\sum_{r\le n}\Lambda(r)\lfloor n/r\rfloor=\log(n!)$，除以 $n$，用切比雪夫界控制取整误差并用 Stirling 公式，得 $\sum_{r\le n}\Lambda(r)/r=\log n+O(1)$。指数至少为二的素数幂贡献总和有界，故 $S(y)=\sum_{p\le y}\log p/p=\log y+O(1)$。分部求和给出

$$
\begin{aligned}
\sigma_Y^2
&=2\log Y\,S(Y)-2\int_2^Y\frac{S(u)}u\,du
=(\log Y)^2+O(\log Y),\\
\sigma_Y&=\log Y+O(1),\qquad
\int|F_Y|\,d\theta=\sqrt{\frac2\pi}\log Y+O(1).
\end{aligned}
$$

取角归一化费耶尔核及其乘积

$$
K_H(u)=\frac1H\left|\sum_{r=0}^{H-1}e^{iru}\right|^2,\qquad
\mathcal K_H(\theta)=\prod_{p\le Y}K_H(\theta_p),\qquad
f_* =\mathcal K_H*\operatorname{sgn}(F_Y),
$$

其中 $\operatorname{sgn}(0)=0$。核非负、Haar 积分为一，故 $\|f_*\|_\infty\le1$，傅里叶支撑满足 $|m_p|<H$。所有坐标同时加 $\pi$ 使 $F_Y$ 变号，故其符号及卷积均有零 Haar 均值，$f_*\in\mathcal C_T$。偶核在每个一阶谐波上的乘子均为 $1-1/H$，所以

$$
\langle f_*,F_Y\rangle
=\left(1-\frac1H\right)\int|F_Y|\,d\theta.
$$

由 $\log Y=O(H)$，这项平滑损失为 $O(1)$。结合 $\|G_Y-F_Y\|_2=O(1)$ 与上界，得到 $\max_{f\in\mathcal C_T}|\langle f,G_Y\rangle|=\sqrt{2/\pi}\log Y+O(1)$，且 $f_*$ 达到同一加性精度。标准正零点计数

$$
N(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right)+O(\log T)
$$

使 $T/(2\pi N(T))=1/\log T+O(1/\log^2T)$。代回一致公式即证明所述 $A_T$，其中 $O(T^{-1/2})$ 可吸收进 $O(1)/\log T$。

直接采样无需展开 $D$ 个傅里叶系数：给定隐藏高度 $\gamma$，各素数独立抽取密度为 $K_H(u)\,du/(2\pi)$ 的偏移 $U_p$，计算 $F_Y((\gamma\log p+U_p)_p)$ 的符号，再乘 $h$ 得到 $\tau$。平局时使用独立公平符号。其条件期望恰为 $h f_*((\gamma\log p)_p)$；两个新鲜公平掩码随后完成上节的三槽制备。

**自适应完整调用的有限风险与正态极限。** 对每个已选的 $f$，上节的条件模拟器仍然精确：均值为 $h\mu_T(f)$ 的一枚符号，加两个公平掩码，模拟完整乘积在任意输入与辅助系统上的普通操作；$j$ 探针反向提取这枚符号。若 $A_T>0$，一枚最强符号 $B$ 满足 $\mathbb E[B\mid h]=hA_T$。给定过去的记录和本次选择的 $f$，用不依赖 $h$ 的规则另抽符号 $C$，与新鲜 $B$ 条件独立，令 $\mathbb E[C\mid f,\text{过去记录}]=\mu_T(f)/A_T$。则 $BC$ 恰有所需的条件均值。逐次使用新鲜 $B,C$ 和掩码可模拟经典自适应选取的整个调用过程。

因此至多 $n$ 次调用的最优风险恰为上节的 $R_n^*$，取 $\mu=A_T$。一方面，最强独立符号模拟所有策略；另一方面，紧致性给出的极值函数（必要时反号）及 $j$ 探针提取这组符号。$f_*$ 本身给出相同的尖锐渐近调用常数，不要求找到有限高度的精确极值函数。若 $A_T=0$，所有允许的调用都无信号；若 $A_T=1$，一次调用完美。$0<A_T<1$ 时有限调用的错误率严格为正。

具体写 $a=A_T\to0$。在正假设下，提取的正符号数 $K$ 服从 $\operatorname{Bin}(n,(1+a)/2)$；对数似然比在 $K=n/2$ 处换号，平局公平判决。因此

$$
R_n^*=\Pr_+(K<n/2)+\tfrac12\Pr_+(K=n/2),\qquad
\frac{n/2-n(1+a)/2}{\sqrt{n(1-a^2)/4}}
=-\frac{\sqrt n\,a}{\sqrt{1-a^2}}.
$$

当 $n\to\infty$ 且 $na^2\to s^2$（$s\ge0$）时，中心化 Bernoulli 三角阵列的项有界，总方差趋于无穷，满足 Lindeberg 条件。中心极限定理使标准化计数趋于标准正态，阈值趋于 $-s$；连续极限分布夹逼也使平局质量趋于零，故 $R_n^*\to\Phi(-s)$。若 $n$ 有界且 $a\to0$，风险直接趋于 $1/2$。令 $z=\Phi^{-1}(1-\delta)>0$，分别取整数预算接近 $(z-\varepsilon)^2/a^2$ 与 $(z+\varepsilon)^2/a^2$（$0<\varepsilon<z$），再用风险对 $n$ 单调不增夹逼最小整数预算，令 $\varepsilon\downarrow0$，得到 $n_\delta(T)\sim z^2/A_T^2$ 及上述常数。

这里每个样本是一枚独立重新制备的完整乘积。显式 $f_*$ 每次需要 $d$ 个素数相位求值、$d$ 个独立费耶尔偏移、一个符号得分、两个公平掩码以及既定的三门乘积。$n_\delta$ 计算完整调用数；总制备成本还须计入这些随 $T$ 增长的操作、零点抽样、所需精度与隐藏控制。该结果的证据级别为 `MODEL / ARGUED`，所证最优系数属于上述傅里叶类与调用接口。

若按声明的素数坐标累计制备成本，[尖锐相位预算定理](appendix-g-tft-phase-information-cost.md#ou-tft-phase-budget-theorem)给出允许自适应选取与停止时的最优风险，以及它与完整调用数最优性的差别。

### 宽素数得分的截断校准与常数奇偶信号 {#ou-ordered-clipped-prime-calibration}

`MODEL / ARGUED` 在同一完整乘积接口中，直接截断更宽素数集的得分，得到 Haar 平衡且信号与零保持常数距离的制备。令 $T$ 为充分大的有限高度，并置

$$
Y=\lfloor\sqrt T\rfloor,\quad L=\log Y,\quad a_T=\frac{T}{2\pi N(T)},\quad
w_p=\frac{\log p}{\sqrt p},\quad F(\theta)=2\sum_{p\le Y}w_p\cos\theta_p,\quad
X=F/L,\quad f=\operatorname{clip}_{[-1,1]}X.
$$

这里截断函数为 $\operatorname{clip}_{[-1,1]}x=\max\{-1,\min\{1,x\}\}$，直接作用于得分而不作傅里叶截断。在由 $p\le Y$ 的素数索引的相位环面上，各相位同时平移 $\pi$ 使 $F,X,f$ 反号，故 $|f|\le1$ 且在归一化角 Haar 测度下 $\int f\,d\theta=0$。以下 $\mathbb E_T$ 表示按解析重数等权平均 $0<\gamma\le T$，其中 $\theta_p=\gamma\log p$。

冻结经典 RH [@thm-ou-ch03-imported-rh] 与 [C.1 的锐高度截断](appendix-c.md#尖截断的陆道和)给出所需的两个矩。上节最近素数幂推导无需引入 $M$：对任意既约 $x=A/B>1$、$x\le T$，离共振时仍有 $|\log(x/q)|\ge1/(2A)$，且 $\log x\ge1/A$；又 $\log(3xT)\le2\log(3T)$。因此同一推导一致给出

$$
\mathbb E_T e^{i\gamma\log x}
=-a_T\frac{\Lambda(x)}{\sqrt x}
+O\!\left(\frac{\sqrt{AB}\log^2(3T)}{N(T)}\right).
$$

这里 $\Lambda(x)=0$，除非 $x$ 是整数素数幂；常数与 $A,B,T$ 无关。共振时 $J_T(0)=T$，特别地 $\Lambda(p)=\Lambda(p^2)=\log p$；$x=1$ 的平均严格为 $1$。这沿用上节引用的 [Ford–Soundararajan–Zaharescu，(1.6)，第 4 页](https://arxiv.org/pdf/0805.2745#page=4)及 C.1 的一致形式，适用于每个充分大的高度。

记 $S_2=\sum_{p\le Y}w_p^2$。上节的 Mertens 计算给出 $2S_2=L^2+O(L)$。在一次矩中 $\sqrt{AB}=\sqrt p$，而 $\sum w_p\sqrt p=\sum\log p=O(Y)$，故

$$
\mathbb E_TF=-2a_TS_2+O\!\left(\frac{Y\log^2(3T)}{N(T)}\right).
$$

二次矩的积化和差展开为

$$
F^2=2S_2+2\sum_{p\le Y}w_p^2\cos(2\theta_p)
+4\sum_{p<q\le Y}w_pw_q[\cos(\theta_p+\theta_q)+\cos(\theta_p-\theta_q)].
$$

对不同素数，唯一分解保证 $pq$ 与 $\max(p,q)/\min(p,q)$ 都无共振，且既约表示的 $\sqrt{AB}$ 都为 $\sqrt{pq}$；对角 $p^2$ 则给出 $\sqrt{AB}=p$。这些频率均不超过 $Y^2\le T$。于是

$$
\begin{aligned}
\mathbb E_TF^2&=2S_2-2a_T\sum_{p\le Y}\frac{(\log p)^3}{p^2}
+O\!\left(\frac{(\sum_{p\le Y}\log p)^2\log^2(3T)}{N(T)}\right)\\
&=L^2+O(L)+O(a_T)+O(\log T).
\end{aligned}
$$

最后一步用收敛级数 $\sum_p(\log p)^3/p^2<\infty$、Chebyshev 界和 $N(T)\asymp T\log T$。由上节 $a_T=1/\log T+O(1/\log^2T)$ 及 $L=\tfrac12\log T+O(T^{-1/2})$，得到全高度的一致归一化

$$
\mathbb E_TX=-\tfrac12+O(1/\log T),\qquad
\mathbb E_TX^2=1+O(1/\log T).
$$

对每个实数 $x$，$|\operatorname{clip}_{[-1,1]}x-x|=(|x|-1)_+\le x^2/4$：在 $|x|\ge1$ 时等价于 $(|x|-2)^2\ge0$，其余情形直接成立。因此

$$
\mu_T(f)=\mathbb E_Tf\le\mathbb E_TX+\tfrac14\mathbb E_TX^2
=-\tfrac14+O(1/\log T).
$$

每次重新独立抽取隐藏零点，按 $\Pr(\tau=1\mid\gamma,h)=(1+hf((\gamma\log p)_p))/2$ 制备奇偶位，再用两个相互独立且独立于 $\gamma,h,\tau$ 的公平掩码和 $\epsilon_3=\tau\epsilon_1\epsilon_2$ 执行同一 $XY^{-1}Z$。每个双槽边缘律仍在给定零点与假设后均匀；定向 $j$ 读数一次提取 $\tau$。给定 $\tau$ 的同一掩码模拟器重建完整普通调用，故上面的精确 Bernoulli 风险公式适用，取 $\mu=|\mu_T(f)|$，涵盖任意辅助系统、已知中间操作及自适应完整调用。充分大时 $\mu\ge1/5$，于是

$$
R_n^*\le\tfrac12(1-\mu^2)^{n/2}\le\tfrac12e^{-n/50},\qquad
n\ge\left\lceil50\log\frac1{2\delta}\right\rceil
\ \Longrightarrow\ R_n^*\le\delta\quad(0<\delta<1/2).
$$

这是固定误差下 $O_\delta(1)$ 次新鲜完整调用的保证。每次制备须计算 $\pi(Y)\sim2\sqrt T/\log T$ 个素数相位，并作一次得分截断、奇偶位随机制备与两个公平掩码；零点采样、实际相位精度及隐藏控制仍单独计费。此结论属于所规定的数学实验，不给出物理实现或不受限性能结论。上节傅里叶盒的最优性仍限于其 $\mathcal C_T$。

**仅由两矩给出的尖锐保证。** 对任意实随机变量 $Z$，设 $\mathbb EZ=m<0$、$\mathbb EZ^2=s^2<\infty$。取 $\alpha=-2m/s^2>0$，同一点态界给出奇有界校准器

$$
g(Z)=\operatorname{clip}_{[-1,1]}(\alpha Z),\qquad
\mathbb Eg(Z)\le\alpha m+\alpha^2s^2/4=-m^2/s^2.
$$

Cauchy–Schwarz 保证 $0<m^2/s^2\le1$。令 $Z=s^2/m$ 的概率为 $m^2/s^2$，其余概率置于 $0$，便有恰好这两个矩。任意奇函数 $|g|\le1$ 满足 $g(0)=0$，故此律下 $|\mathbb Eg(Z)|\le m^2/s^2$，而上述截断在非零原子取 $-1$，达到此界。$m^2=s^2$ 包括常量退化情形。因此这是奇标量校准器的普适两矩信息值；极限参数 $m=-1/2,s^2=1$ 给出 $1/4$。尖锐性针对矩约束下的所有实概率律，不断言真实零点测度的信号等于 $1/4$ 或此制备在该测度下最优。

### 忘掉切点的标记律何时首次不同

在正向实验中按共同密度 $(a_W+b_W)/m'$ 抽取 $k$ 个时间。只报告排序标记串的循环类 $[\ell]_{\rm cyc}$，则其概率为

$$
\frac{k!}{(m')^k}\sum_{v\in[\ell]_{\rm cyc}}[v]\mathcal S(W),
$$

其中每个不同字符串只计一次。任意重新切开把各时间及其密度一起按周期推送。排序记录仅循环移位，故该律与切点无关。还可把字符串按反序和全局换标签合并。两种商律的首个不同次数相同，均为

$$
k_{\rm free}(n)=
\begin{cases}n+2,&n\text{ 为偶数},\\n+3,&n\text{ 为奇数}.
\end{cases}
\tag{OM23}
$$

给出低阶全消失与首项非零的证明。令 $q$ 为自由结合代数按交换子的线性张成空间所取的商，它把同一循环类中的字相认。以下 $P_n,Q_n,D_n$ 表示 (OM3) 的形式级数。每个齐次次数都有 $q(D_n)=0$，因为 $D_n=P_{n-1}Q_{n-1}-Q_{n-1}P_{n-1}$。记 $S=X+Y$、$\partial(a)=[a,S]$，则 (OM3) 给出 $d_n=(D_n)_{n+1}=K_n\partial^nX$。标记级数 $E=e^Ye^{3X}e^{3Y}$ 的一次项是 $3X+4Y=4S-X$。因此 $q(D_nE)$ 至 $n+1$ 次全为零，在 $n+2$ 次唯一可能的剩余是 $q(d_n(4S-X))$。

循环恒等式给出

$$
q(\partial(a)b)=-q(a\partial(b)),\qquad
q(\partial^nX\,S)=0,\qquad
q(\partial^nX\,X)=(-1)^nq(\partial^nX\,X).
$$

第一式由把 $Sab$ 循环移到 $abS$ 得到，第二式用 $\partial(S)=0$，第三式把 $n$ 次交换子逐次移到另一因子。故奇数 $n$ 的 $n+2$ 次也为零。另一方面，代入 $X=tE_{12},Y=tE_{21}$ 后取迹，是每个齐次循环商上的线性泛函。(OM22) 的首个非零项在偶数 $n$ 时为 $2^{n(n-1)/2}t^{n+2}$，奇数 $n$ 时为 $6\cdot2^{n(n-1)/2}t^{n+3}$。它证明对应循环类概率确实不同，完成所有 $n\ge1$ 的 (OM23)。迹泛函同时保持反序和换标签，故进一步合并这两种字符串轨道后，首个不同次数仍相同。这里取商的是正向实验所观察的字符串。物理反向走路会使探针积分变号，其传感律须按反向路径另行定义。

### 规范切点接回原生读数

在固定的正向瓣标签下，把起点注册在唯一 $A^3$ 连串的开头。这个局部几何标记给出规范代表

$$
W_U^{\rm can}=A^3B^3U_nB,\qquad
W_V^{\rm can}=A^3B^3V_nB.
$$

它们在时间字的意义下有共同前缀和后缀，故级数差为 $e^{3X}e^{3Y}D_ne^Y$，首项仍是 $d_n$。于是 (OM2) 在 $k=n+1$ 次仍逐字成立，只须将 $c_n$ 换成 $c'_n=(n+1)!K_n/(m')^{n+1}$。使用 (OM6) 的同一个中央秩设置，(OM9) 的系数差精确为

$$
\Delta'_n=|\mu|^{n+1}
\frac{(n+1)!K_n}{(2^n+7)^{n+1}}
\frac12\binom n{\lfloor n/2\rfloor}.
\tag{OM24}
$$

这也由 (OM5) 的四顶点论证达到同轴逐槽标量类的最大系数差。规范切点显式增加了几何注册，所用的 $n+1$ 个有序标记因此可以早于 (OM23) 的无切点记录分离。标记打破了两路的互补耦合。两系数须各自用 (OM1) 计算，有限风险使用各自的 $P_{d_U},P_{d_V}$，(OM12) 的对称备择推导适用于前面的未标记族。

式 (OM24) 使用真实有限 $\mu=m_p(T)$，零校准时差为零。上面的冻结经典 RH 输入及固定素数 Landau 标度在这个已证明的旗标接口中继续适用。路径分离、自由薄同伦迹和 (OM23) 的组合证明均为几何与代数推导。辅助 $SL_2$ 联络与原生旗标实验各有明确的数学定义，物理实现所需的传感、存储及控制成本仍按模型单独计算。

这里使用 [Chen，*Iterated path integrals*](https://doi.org/10.1090/S0002-9904-1977-14320-6) 的拼接规则，以及 [Barrett](https://doi.org/10.1007/BF00671007) 和 [Caetano–Picken](https://doi.org/10.1142/S0129167X94000425) 所研究的由联络输运得到闭路 holonomy 的方向。所需的秩一同伦不变性和移动基点共轭已在上文直接证明。[Lejeune–Leroy–Rigo，Lemma 30](https://arxiv.org/abs/1812.07330) 给出未标记 Thue–Morse 字的散布子序列在至 $n$ 次相等、在 $n+1$ 次分离，并将该结果归于 Ochsenschläger。(OM1) 保留同块阶乘，(OM20)–(OM23) 再处理固定标记后的循环商与自由薄同伦。PF5–PF6 的三值提取及[环境参数化信道方法](https://arxiv.org/html/1808.01498#S7.SS2)用于上面的原生实验。[Books 的 TFT 三槽算术读数](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-zero-ternary-cubic-bias)针对其原三元运算，本页规定并计算 $k$ 个前向槽的实验。
