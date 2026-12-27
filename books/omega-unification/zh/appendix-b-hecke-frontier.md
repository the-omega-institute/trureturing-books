# I.2 Hecke 特殊值、范数下降与 GRH 边界

本节展开[第三章的 theta 提升](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)所用的 Hecke 特殊值，并区分可经范数下降到 Dirichlet GRH 的有限阶角色与仍需新零点控制的角色。

<a id="ou-aux-theta-mixed-gram"></a>

**一项分裂处系数如何决定提升后的正交性？** 固定紧凑证明的数据 $D$、温和扭曲 $\vartheta$ 与 $1\le j\le m$。令 $O=D.\mathrm{auxPair}(\vartheta,j)$，$L=D.\mathrm{auxLift}(\vartheta,j)$。$L$ 是从 $W_j$ 上主等级 $g$ 的形式到 $O.\mathrm{FormV}$ 的伴随提升，限制到好形式即得 `goodLift`。源端取 Petersson 内积，目标端取恒等嵌入的类和内积，两者都对第一变量共轭线性。$L$ 单射，且存在先于扭曲选定的 $A_j\ne0$，使 $\langle Lx,Ly\rangle$ 是各项 $A_j\,O.\mathrm{gramFactor}\,D.\mathrm{rallisTerm}(\vartheta,j,W_j,x,y,\gamma)$ 的和（`HasSum`）。[伴随提升](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.auxLift) · [混合 Rallis 公式及单射性](lean:D5/S3/Zeros/GRH/New/Exchange/CharacterLiftNorm.Data.auxLift_injective_and_hasSum_inner)

以下是从这些接口作的手工推导（`ARGUED`）。取非零 $x\in E_p,\ y\in E_s$，其中 $E_p=D.\mathrm{eigenPart}(W_j,p)$ 是同时本征空间。源端要求 $\bar w\ne w$ 且 $w,\bar w$ 都避开原先的所选处。目标端还要求 $w\notin O.\mathrm{places}.\mathrm{conjClosure}$，因而 $w,\bar w$ 也都避开 $\vartheta$ 的扭曲处。设源秩为 $r$，目标秩为 $n$，$d=O.\mathrm{rankDiff}$，$q=Nw$。令 $\nu_a,\nu_b$ 分别为 $O.a,O.b$ 在秩 $r,n$ 的 `frobValue`。提升在 $w$ 处的多项式由下式给出。[源端本征条件](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.isSphericalWith_of_mem_eigenPart) · [提升的球面性](lean:D5/S3/Zeros/GRH/New/Exchange/CharacterLiftNorm.Data.lifts_auxLift) · [目标多项式的定义](lean:D5/S3/Zeros/GRH/New/Rows/StackedDeterminants.AuxPair.Lifts)

$$
\begin{aligned}
H_{p,w}(T)&=\sum_{i=0}^{r}(-1)^i q^{\binom i2}p(w,i)T^i,\\
P_{p,w}(T)&=F_w(T)H_{p,w}(a_wT),\\
F_w(T)&=\prod_{\ell=0}^{d-1}(1-q^\ell\nu_a T),\qquad
a_w=q^d\nu_a/\nu_b .
\end{aligned}
$$

若两组系数在这里不同，令 $k$ 为 $0\le i\le r$ 中首个不同处。因 $q>1$，且两个特征标在素元处的值非零，$\nu_a,\nu_b,a_w$ 都非零。又因 $F_w(0)=1$，$P_{p,w}-P_{s,w}$ 的 $T^k$ 项为 $(-1)^k q^{\binom k2}a_w^k(p(w,k)-s(w,k))\ne0$。取该差多项式根集之外的 $X$。目标算子 $H_w(X)$ 在 $Lx,Ly$ 上的本征值分别为 $P_{p,w}(X),P_{s,w}(X)$。其伴随是 $H_{\bar w}(\bar X)$，两者对易，故 $H_w(X)$ 正规，相异本征值给出 $\langle Lx,Ly\rangle=0$。若系数只在扭曲处不同，或序列只在 $i>r$ 处不同，这一检验无法分开两者。[局部系数](lean:D5/S3/Zeros/GRH/Lib/Weil/Unramified/SphericalHecke.heckePolyEval) · [目标上的标量作用](lean:D5/S3/Zeros/GRH/New/Rows/StackedDeterminants.AuxPair.heckePolyOnForms_eq_smul) · [伴随](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.LevelPlaces.LevelForm.innerAt_heckePolyOnForms) · [对易性](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.AuxPair.heckePolyOnForms_comm)

选源端正交归一的本征形式 $e_i$，记 $G_{ik}=\langle Le_i,Le_k\rangle$。按上述可用系数分块，块间混合项为零。另选等距制备，把按重数展开的零点坐标逐一送到相应的 $e_i$。由 [@thm-ou-ch03-imported-rh]，每个 $\rho_i=1/2+i\gamma_i$ 给出单位相位 $c_i=(\rho_i-1)/\rho_i$。令 $C=\operatorname{diag}(c_i)$。源范数平方为 $\sum_i|z_i|^2$，提升范数平方由 $z^*Gz$ 变为 $z^*C^*GCz$。对所有输入保持提升范数，当且仅当 $G_{ik}\ne0$ 蕴含 $c_i=c_k$。在两坐标上令 $g=G_{12}$，$u=\bar c_1c_2$，变化量为 $2\operatorname{Re}(\bar z_1z_2g(u-1))$。对单位源输入，取两振幅等模并对齐相对相位，可达最大绝对变化 $|g|\,|c_1-c_2|$，其中 $|c_1-c_2|=|\gamma_1-\gamma_2|/(|\rho_1||\rho_2|)$。[零点坐标上的凯莱作用](lean:D5/S3/Midline/Cayley/ZeroHilbertCayleyUnitarity.zeroCayleyOperator_apply)

若以原提升范数平方为分母，令 $h=|g|/\sqrt{G_{11}G_{22}}<1$（单射性）。广义特征方程 $\det(C^*GC-\lambda G)=0$ 化为 $(1-h^2)(1-\lambda)^2=h^2|u-1|^2\lambda$。令 $t=h|u-1|/\sqrt{1-h^2}$，则两次提升范数之比 $\|LCz\|/\|Lz\|$ 的最大值为 $(\sqrt{4+t^2}+t)/2$，最小值为其倒数。即使同块内一对制备好的本征形式具有不同相位，要得到非零增益，仍须证实它们的混合 Rallis 值非零。

**用正交提升对读取带符号圈数。** 在此模型中，将分裂处可区分的两支提升归一化。假设能在酉识别的共轭等级上相干制备等幅寄存器，能可逆地施加相位，并能作两次符号服从条件乘积律的输运交换测量。用第一对共轭零点标记两条提升线，选定凯莱比的方向为 $e^{i\delta}$，其中 $\delta=4\arctan(1/(2\gamma_1))$。在腰球面上取 $b=2\arctan((1+\sqrt2)\tan\varepsilon)$，两条路线的腿长分别为 $(\varepsilon+b/2,\varepsilon+b/2)$ 与 $(\varepsilon,b,\varepsilon)$，后者两次同向直角转弯。两路的总长及端点张角分别相等。对齐端点，用同一条短弧闭合两路。两次交换的有序圈数分别为 $(14,-14)$ 与 $(-14,14)$，负圈反走整个闭环，每圈贡献两倍的带符号自旋半角。设计入差分配准的交换相位为 $\theta_A,\theta_B$，给两次交换各加 $N\delta$，再给第一次加 $-127\delta$。私下抽取 $N=0,\pm14,\pm15$，抽样独立于误差和共同配准。$0$ 的概率为 $0.332588$，$\pm14$ 各为 $0.066563$，$\pm15$ 各为 $0.267143$。在相位指令误差计入之前，给定抽样前的相位，两符号相同的概率与 $5/8+\cos(\theta_A-\theta_B-127\delta)/16$ 相差至多 $2.5\times10^{-7}$。在 $\tan\varepsilon=0.2631$ 处，一转与二转路线的自旋半角每圈误差分别至多 $0.010$ 与 $0.011$ 弧度，每路差分配准误差至多 $0.020$ 弧度，每次交换的净相位指令误差至多 $0.0005$ 弧度，每路报告的总变差误差至多 $0.003$，则两份二值报告的总变差距离大于 $0.03725$。两条提升线在各寄存器中仍各占一半布居，两路的零点实部测度同为 $\delta_{1/2}$。[腰面输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [首个正纵坐标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [推导与数值界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351641385)

**从行空间能读出同一 Hecke 块内多大的增益？** 在块内换一对正交归一的形式，混合项可能随之改变。要知道最多能放大多少，只须比较提升拉伸最强与最弱的两个方向。以下从行体积公式所用的配对手工推导这个量（`ARGUED`）。

取一个 $m$ 重扭曲 $\theta$，在上文的辅助提升中取 $\vartheta=\theta^j$。令 $V_0=Y_0,\ V_1=W_j$。在 $Y_0$ 上，$L_0$ 是三角阵第 $j-1$ 行包含起始等距映射的第一次提升，在 $W_j$ 上取 $L_1=L$。行侧配对是 $N_0\langle L_0x,L_0y\rangle$，其中 $N_0=D.\mathrm{triangleOrder}(\mathrm{false},\theta,0)>0$，辅助侧取 $\langle L_1x,L_1y\rangle$。符号型满足间隙条件，两个主等级形式空间有限维。两条收敛求和公式给出同一个 Hecke 元素 $p$，在两侧分别以 $a_i\langle x,p_i y\rangle$ 表示配对，$p_i$ 是 $p$ 在该侧的作用。这里 $a_0$ 是三角阵该行的求和常数，$a_1=A_j\,O.\mathrm{gramFactor}$。[首步提升的配对](lean:D5/S3/Zeros/GRH/New/Exchange/TriangleArrows.Data.hasSum_inner_triLift) · [公共 Rallis 元素](lean:D5/S3/Zeros/GRH/New/Trace/GoodFormTransfer.Data.exists_common_hecke_rallis) · [行体积公式中的扭曲配对](lean:D5/S3/Zeros/GRH/New/Rows/RowVolume.Data.volume_iota_eq_prod_liftVolume)

固定源端完整的球面本征系 $\xi$，取 $X_i=\mathrm{goodForms}(V_i)\cap\mathrm{eigenPart}(V_i,\xi)$。在两侧出现的全部本征系的有限并集上，可选同一个 Hecke 元素 $e$，在 $\xi$ 上为恒等，在其余各块上为零。对两处均避开所选等级的源端分裂处 $w,\bar w$，$T_{w,k}^*=T_{\bar w,k}$ 且这些算子对易。因此能分开两个本征系的正规算子使相应本征空间正交。这些空间张成主等级形式空间，截取好形式的中心幂等元又保持每个本征空间，故 $e$ 在两侧好形式上的作用 $P_i$ 都是到 $X_i$ 的正交投影。[同时分解](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.iSup_eigenPart) · [选取一个本征系](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.exists_hecke_proj_eigenPart) · [源端伴随](lean:D5/S3/Zeros/GRH/Lib/Weil/Unramified/SphericalHecke.heckeSplit_adjoint) · [源端对易性](lean:D5/S3/Zeros/GRH/Lib/Weil/Unramified/SphericalHecke.heckeSplit_comm)

等级之外的 Hecke 代数作用保持好形式。记 $S_i=P_i p_i|_{X_i}$。于是 $b=epe$ 在好形式上的作用是 $S_i\oplus0$，即使 $p_i$ 把某些向量送出了 $X_i$，这个压缩也成立。两侧都满足标签刚性，对 $e$ 用好形式的迹等式，得到共同块维数 $s$。再对 $b^n$ 用同一等式，得到 $\operatorname{tr}(S_0^n)=\operatorname{tr}(S_1^n)$，$1\le n\le s$。牛顿恒等式据此给出相同的特征多项式。[好形式上的作用](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.heckeOnGood) · [好形式上的迹等式](lean:D5/S3/Zeros/GRH/New/Trace/GoodFormTransfer.Data.trace_heckeOnGood_eq)

设 $s>0$，用 $G_i$ 表示上述配对限制到 $X_i$ 的 Gram 算子。两侧提升各自单射，故 $G_i=a_iS_i$ 正定且 $a_i\ne0$。各除以自身的正迹，便有 $G_i/\operatorname{tr}G_i=S_i/\operatorname{tr}S_i$。若 $\lambda_k$ 是 $G_i$ 的本征值，$\bar\lambda$ 是其均值，则

$$
\begin{aligned}
\operatorname{Spec}\!\left(\frac{G_0}{\operatorname{tr}G_0}\right)
 &=\operatorname{Spec}\!\left(\frac{G_1}{\operatorname{tr}G_1}\right),\\
v_i=\frac{s\,\operatorname{tr}(G_i^2)}{(\operatorname{tr}G_i)^2}-1
 &=\frac{\sum_{k=1}^{s}(\lambda_k-\bar\lambda)^2}{s\bar\lambda^2}.
\end{aligned}
$$

谱按重数计。因此 $v_0=v_1$，其值为零恰在整块 Gram 为标量时。

辅助侧的对称性还能判定哪些混合项必为零。所选处 $M$ 上的等级群为 $H=\prod_{w\in M}\mathrm{GL}_r(k_w)$，其中 $k_w$ 是剩余域。源端的作用 $U=\mathrm{principalRep}$ 保持 $X_1$ 和 Petersson 内积。提升端的作用 $V=\mathrm{formAction}$ 保持恒等嵌入的类和内积。由 $L_1U_h=V_hL_1$ 得 $U_h^*G_1U_h=G_1$。[提升的等变性](lean:D5/S3/Zeros/GRH/New/Exchange/CharacterLiftNorm.Data.auxLift_principalRep) · [源端度量](lean:D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/Petersson.Space.inner_formRep) · [提升端度量](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.AuxPair.innerAt_formAction) · [本征空间的稳定性](lean:D5/S3/Zeros/GRH/New/Selmer/FitTwists.Data.principalRep_mem_eigenPart)

按 $H$ 的不可约型分解 $X_1=\bigoplus_\sigma V_\sigma\otimes M_\sigma$，Schur 引理给出 $G_1=\bigoplus_\sigma I_{V_\sigma}\otimes B_\sigma$，其中 $B_\sigma>0$。不同型之间的混合项为零，同一型内，只有 $B_\sigma$ 非标量才可能在源端正交的两支之间出现非零混合项。该型重数为一时，这些混合项全为零。整块只有一个型时，$v_1=0$ 正好检验 $B_\sigma$ 是否为标量。若有多个型，其中两个型上的标量不同就能使 $v_1>0$。标签刚性限定每个所选处至多出现一个本原标签，重数仍须另求。[辅助侧标签刚性](lean:D5/S3/Zeros/GRH/New/Trace/LabelRigidity.Data.hasRigidLabels_spaceW)

**归一化 Gram 谱能否下沉到一个指定的好型？** 固定好标签组 $c$，令 $E_c$ 为它的中心投影。每个局部标签的 Green 特征标不可约，故 $E_c$ 在所选等级群上截出一个不可约型的全部副本。等级外元素 $e,p$ 都与 $E_c$ 对易。正交投影 $Q=eE_c$ 在两侧各截取本征系 $\xi$ 和好型 $c$ 的共同窗口。以下把好形式迹公式中的支撑论证用于这个窗口。[Green 不可约性](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/Lib/LocalGL/Shintani/LabelCharacters.lean#L475-L481)

固定 $c$ 的一个本原坐标 $w$。两侧 $\xi$ 块在 $w$ 处各至多出现一个本原标签。用在两侧都未出现的本原标签替换 $c_w$，并使新旧局部投影在可约特征多项式上的系数相同。新标签组 $c'$ 的投影在两侧的 $e$ 块上都为零。对 $h=e$ 或 $h=(epe)^n$（$n\ge1$），$hE_c$ 的迹等于 $h(E_c-E_{c'})$ 的迹，因为 $h=he$。差的非零系数只出现在 $w$ 处有不可约剩余特征多项式的代表上。等级外 Hecke 代表在 $w$ 处平凡，主等级余类又固定该剩余矩阵。首一多项式的不可约约化于是满足原迹比较对整个余类的支撑条件。逐项比较，得到两侧 $hE_c$ 的迹相等。[替换标签及迹比较](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Trace/GoodFormTransfer.lean#L65-L103) · [局部替换](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Trace/BadShare.lean#L67-L82)

取 $h=e$ 给出两侧相同的窗口维数，除以共同的型维数即得相同重数。对 $n\ge1$，$(epe)^nE_c$ 的迹就是 $(Qp|_{\operatorname{im}Q})^n$ 的迹。在非零窗口，除以正的 Gram 迹可消去各自的 Rallis 标量，两侧归一化谱相同。在 $j=m$ 时，这比较 $Y_0$ 上第 $m-1$ 行和 $W_m$ 上用 $\theta^m$ 扭曲的辅助提升。对每个正重数好型分别应用，定端点上出现的 $(\xi,c)$ 在相配行侧以相同重数出现。要计算实际增益，仍须给出这两个对应窗口中某一窗的幂迹或提升读数。

**怎样用有限个 Hecke 读数确认一个本征系？** 回到 $W_j$ 的整个好形式空间，先固定一组好标签 $c$，用中心投影 $E_c$ 选出它的等型空间 $\tau_c\otimes M_c$，并记 $\operatorname{tr}_c(X)=\operatorname{tr}(E_cX)/\dim\tau_c$。给有限个等级外球面算子 $T_x$ 指定本征值 $\alpha_x$。偏差的平方和 $B_F=\sum_x(T_x-\alpha_x I)^*(T_x-\alpha_x I)$ 是半正定算子。一个向量在它的核中，恰好表示它通过了每一项读数检验。因为伴随由共轭处给出，$B_F$ 仍由有限支撑的 Hecke 元素表示。

取实多项式 $R$，使 $R(0)=1$。只须核对两个精确的迹
$$
\begin{aligned}
\operatorname{tr}_c((B_F R(B_F))^*B_F R(B_F))&=0,\\
\operatorname{tr}_c(R(B_F))&=1.
\end{aligned}
$$
第一式使 $B_F R(B_F)$ 在该型上为零，故 $P=E_cR(B_F)$ 是到 $\ker B_F\cap\operatorname{im}E_c$ 的正交投影。第二式表明核中恰有一份 $\tau_c$。其余球面算子与 $B_F$ 及等级群作用对易，在这唯一一份不可约型上各自为标量。因此这组有限读数已在所选型内确定完整的本征系，其余本征值为 $\operatorname{tr}_c(PT_y)$。Gram 压缩在这份型上也是标量，$\operatorname{tr}_c(PL_1^*L_1)$ 给出辅助提升的绝对范数增益平方。

若第一式成立且 $\operatorname{tr}_c(P)>1$，还须证明其余算子在选中窗口内均为标量，或证明某一完整本征系的重数下界等于窗口重数。例如，取两个重数方向，已测的球面算子都为标量，而 Gram 为 $\operatorname{diag}(1,3)$。所测窗口的前两个 Gram 幂迹为 $4,10$。将一个未测算子及其共轭处的伴随均取为 $\operatorname{diag}(0,1)$ 会把窗口分成两个本征系，同一批读数却仍成立。要给出算术实例，须在明确的等级和好标签上核对上述两条迹恒等式，再用对应的提升核计算一个 Gram 迹。

**定端点的恒等类中实际出现哪些等级型？** 固定一份可容许数据，在定端点 $W_m$ 取标准 Hermitian 格。设偶数 $N=N_1$，$r$ 为秩，$W$ 为无穷处的完整系数表示，$d>3$ 为与 $N$ 互素的奇素数，二次底域是 $\mathbb Q(\sqrt{-d})$。该 CM 域的单位根恰为 $\mu_N$。若还有阶含 $d$ 的单位根，连同原有的 $\zeta_N$ 就会生成阶 $Nd$ 的原始单位根。其次数超过 $[E:\mathbb Q]=2\varphi(N)$，而圆分域嵌入已把可能的阶限制在 $Nd$ 的因子。整数酉矩阵的每个非零元素在各复嵌入下的模都至多为一，范数又是非零整数，所以各模都等于一。每列因此只有一个单位根元素。最大整等级 $K_0$ 上恒等类的有理稳定子是 $S=\mu_N^r\rtimes S_r$。在主等级纤维 $S\backslash H$ 中，$H=K_0/K$ 对恒等点的稳定子是 $S$ 的忠实剩余像，因为所选处的剩余域阶 $q=g_i\equiv1\pmod N$。该轨道的系数表示由 $W|_S$ 诱导到所选等级群。[圆分域与所选等级](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Data/Different.lean#L192-L195) · [类函数模型](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/AlgebraicForms.lean#L103-L114)

好标签 $c$ 至少在一个所选处具有秩 $r$ 的本原标签。Green 特征标在该处非零时，特征多项式是一个不可约多项式的幂；尺度条件保证 $q>r$，稳定子的每个置换循环因此给出一个可分因子 $X^\ell-z$，其中 $z\in\mu_N$。于是各循环长度相同并整除 $r$，而 $r$ 是三的幂。所选剩余域满足 $3N\mid q-1$。若 $\ell>1$，则 $z$ 是立方，所给因子可约。故稳定子特征标与系数特征标的内积只须对标量求和。系数表示在 $z I$ 的标量指数是各无穷处行权之和，模 $N$ 为同一常数。各所选嵌入中的 $z$ 之积为一，故 $W$ 的总标量作用平凡。[可容许数据](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Data/AdmissibleData.lean#L39-L59) · [Green 支撑](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/Lib/LocalGL/Green/CuspidalSupport.lean#L37-L42) · [行权](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Seesaw/IndexTypes.lean#L286-L299)
若 $\tau_c$ 在对角 $\mu_N I$ 上的标量作用平凡，Frobenius 互反给出恒等轨道贡献的准确重数 $\operatorname{mult}_{\rm id}(\tau_c)=\dim W\,\dim\tau_c/(N^{r-1}r!)$。其余标量特征标的和为零。可在 $g_0$ 上方各处选本原标签，使其在 $\zeta_N I$ 上取 $e^{2\pi i/N}$，在 $g_1$ 上方各处取其倒数。两个素数族处数相同，故总标量作用平凡。本原标签的选择用固定的 Green 忠实特征标。先规定模 $N$ 的单位幂，再利用中国剩余定理选取与 $q^r-1$ 互素的指数。把每个固定处的指定单位根取倒数，得到第二组正重数标签。由同时分解，每一种等级型至少出现于一个完整球面本征系。标签刚性排除同一个本征系同时含有这两组标签。给出某一个本征系的具体名称及增益，仍须计算对应的 Hecke 读数和提升迹。[Green 参数](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/Lib/LocalGL/Green/FrobeniusOrbits.lean#L37-L77) · [两族所选处](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Data/ChosenPlaceLevels.lean#L31-L38) · [标签刚性](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Trace/LabelRigidity.lean#L41-L52) · [同时分解](https://github.com/the-omega-institute/trureturing/blob/ed60fa13238b4b4db0d86c99d73dbc9d99fe6ad8/D5/S3/Zeros/GRH/New/Selmer/FitTwists.lean#L174-L211)

**一个分裂处的 Hecke 系数能区分这两型吗？** 记第一组类型为 $c_+$，将各处标量取逆所得的类型为 $c_-$。固定任意有限排除集，纳入所选处、辅助扭曲处及其共轭处。选一个在 $g_0$ 上方的所选处 $w_0$，要求 $\alpha\equiv\zeta_N$，在排除集的其余各处要求 $\alpha\equiv1$。中国剩余定理给出模这些素理想之积的单位剩余类 $a$。经典射线类素理想定理给出 $(a)$ 所在射线类中的素理想有正密度（文献结果，未在本书形式化）。绝对剩余次数大于一的素理想密度为零，故可在该类中取未分歧的一次素理想 $w=(\alpha)$。射线类等价保证可选择满足上述剩余条件的生成元 $\alpha$，并且 $w\ne\bar w$。

令 $z=\alpha/\bar\alpha$。取分裂标量阿代尔元 $b$，其在 $w$ 为 $\varpi_w I$，在 $\bar w$ 为共轭逆，在其余处为单位元。于是 $zI=bk$，其中 $k\in K_0$ 为中心元。在所选处约化后，$k$ 在 $w_0$ 为 $\zeta_N I$，在其余所选处为单位元。最高项 Hecke 算子 $T_{w,r}$ 的双陪集只有一个右陪集，故在球面向量上就是 $b$ 的右平移。对代数形式，有理点左协变性给出 $f(gb)=f(zIgk^{-1})$。记 $\chi_\infty(z)$ 为 $zI$ 在共同系数表示 $W$ 上的标量。$k^{-1}$ 的右平移在两型上分别取所选标量特征的逆。因此
$$
T_{w,r}|_{c_\pm}=\chi_\infty(z)\zeta_N^{\mp1} I,\qquad
\frac{\lambda_+}{\lambda_-}=\zeta_N^{-2}\ne1 .
$$
这里 $\lambda_\pm$ 是两个本征值。共同的单位模因子为 $\chi_\infty(z)=\prod_\tau\overline{\Phi_\tau(z)}^{\nu_\tau}$，其中 $\nu_\tau$ 为 $\tau$ 处的行权重之和。可在任意上述有限排除集之外取得这样的分离。数值素位和本征值须指定具体算术数据后计算。[分裂处 Hecke 归一化](https://github.com/the-omega-institute/trureturing/blob/de12310548effea808b5e987554faf4e90747a1c/D5/S3/Zeros/GRH/Lib/Weil/Unramified/SphericalHecke.lean#L38-L45) · [代数形式的右平移](https://github.com/the-omega-institute/trureturing/blob/de12310548effea808b5e987554faf4e90747a1c/D5/S3/Zeros/GRH/Lib/Adelic/CuspForms/AlgebraicForms.lean#L103-L114)

从两型各取一个实际的单位本征形式 $x_\pm$，施加 $W_m$ 上固定的辅助提升。排除集已包含扭曲处，故所得分裂处对源端和目标端均适用。两个源 Hecke 多项式的最高次系数不同，提升公式中的共同因子和非零缩放保留该差异，故混合 Gram 项恰为 $\langle Lx_+,Lx_-\rangle=0$。由提升的单射性，两项对角元均为正。若用等距制备把两个实际零点坐标分配给 $x_+,x_-$，则对角酉凯莱钟保持这个二维窗口的提升范数。Gram 迹仍由两个待算的对角元决定。 所选级别中心特征的投影见[中心特征子页](appendix-b-hecke-central-characters.md)。

若 $s\ge2$，设 $0<\alpha\le\beta$ 是整块 Gram 的两端本征值。两侧的条件数 $\beta/\alpha$ 相同。把 Gram 压到任一源端正交归一对，得矩阵 $M$，其本征值满足 $\alpha\le\mu\le\nu\le\beta$。由 $M_{11}M_{22}\le(\mu+\nu)^2/4$ 以及 $h^2=1-\mu\nu/(M_{11}M_{22})$，得 $h\le(\nu-\mu)/(\nu+\mu)\le(\beta-\alpha)/(\beta+\alpha)$。取两端正交单位本征向量的归一化和与差便达等号。固定相位弦长 $\delta=|c_1-c_2|$，上文的参数在所有这些制备上的最大值遂为 $t_{\max}=\delta(\beta-\alpha)/(2\sqrt{\alpha\beta})$。若制备只许取某个至少二维的等型分量，公式用该分量自身的谱端点。

一个有限矩阵算例可同时看清压缩与制备。在两份三维空间中取 $e=\operatorname{diag}(1,1,0)$，令 $p$ 的对角为 $(4,1,2)$，另有 $p_{13}=p_{31}=1$，其余项为零。$p$ 将第一坐标向量映到块外，$epe$ 在块内的矩阵为 $\operatorname{diag}(4,1)$。两侧分别乘 $2,3$，归一化谱均为 $\{1/5,4/5\}$，$v_i=9/25$。坐标轴这一对给出 $h=0$，改取它们的归一化和与差则有 $h=3/5$。给算例指定一对相反的单位相位，便有 $\delta=2$、$t_{\max}=3/2$，最大范数比为 $2$。

算术上要检验整块的谱，须确定实际出现的 $\xi$，并算出行侧相应的幂迹。若将制备限制在某型，还须确定该型是否出现及其重数。对指定的一对实际零点，给出零点到形式的等距制备后，可直接用这两支形式的 Gram 项求得实际增益。高度论证用到行体积，单侧 Landau 论证仍需素数余项上界及能显露目标极点的扭曲。[极点与符号条件](appendix-b.md#sec-ou-appb-twist-noncancellation)

**相同的整步读数能否掩盖连续延迟的差别？** 取同一辅助伴随 theta 提升，令 $r\ge17$，系数空间非零，扭曲温和且可容许，并选两个分裂因子，使 $S$ 在第二个因子上的约化忠实。第一个因子自由作用于恒等陪集。对其正交归一的平移轨道按点稳定子平均，可在轨道的张成空间内嵌入射影点的置换空间。该作用在不同点的有序对上传递，故提升 Gram 的对角元相同，非对角元也相同，在零和子空间上化为 $\kappa I$，其中 $\kappa>0$。对十七个循环坐标向量 $u_j$，取 $[u_j]$ 与 $[u_j+u_{j+1}]$ 对应的点向量之差，得到十七个等长的正交方向。循环置换给出酉算子 $U$，傅里叶本征相位为 $2\pi k/17$。

令 $L=\log 2$、$h=2^{-24}$。在 [@thm-ou-ch03-imported-rh] 下，令 $m(t)$ 为 $\cos(t\gamma)$ 的加权均值，取黎曼零点纵坐标的正负两侧，计入重数，权重正比于 $h\,\operatorname{sinc}^2(h\gamma/2)$，其中 $\operatorname{sinc}(x)=\sin(x)/x$。在 $t=nL$ 取 $n=0,1,2,3,4,5,6,10,8$，模十七后将正负余数视为一组，恰好覆盖九组。十七点逆傅里叶求和给出匹配这九个矩的正本征线权重。固定标定 $p(t)=\beta+v(1-m(t))$，其中 $v>0$，取 $p(L)$ 减去 $L-h$ 与 $L+h$ 两处读数的均值，再除以 $v$。对全谱和重新归一化的 $|\gamma|\le 2^{57}$ 截断谱，所得反差均在 $0.03219$ 与 $0.03222$ 之间。

循环钟用同一标定。取 $e^{iLA}=U$，固定线取零频率，其余频率允许偏移 $2\pi j_k/L$，其中 $j_k$ 为整数。偏移保留九个已匹配的读数。相位为 $\pm\phi_k$ 的一对本征线，其中 $\phi_k=2\pi k/17$，对归一化反差的贡献为 $w_k\cos\phi_k[\cos(h(\phi_k+2\pi j_k)/L)-1]$，其中 $w_k$ 为正负两本征线的合并权重，生成元频率成对取相反数。主对数的反差绝对值小于 $10^{-12}$。让最大反差达到或超过算术反差所需的最小预算 $\max_k|j_k|$，全谱为 $823{,}860$，截断谱落在 $(823{,}000,825{,}000]$ 内。这里比较的是三处延迟读数合成的一个标量反差。[推导与有理区间核验](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291038471)

在圆弧模型里，读数能否由端点决定，取决于怎样把提升态制备为弧状态、怎样观测。若 $\pi$ 只记录端点或 Hopf 方向，经过输运 $U$ 的读数 $f(Ux)$ 恰在它沿 $\pi$ 的每条纤维恒定时才能由 $\pi(x)$ 决定。正交一次与两次可有相同端点，沿固定方向读取输运标架仍可把两路分开。对提升端的正交记忆投影 $P$，归一化读数是 $z^*Kz/(z^*Gz)$，其中 $K_{ik}=\langle Le_i,PLe_k\rangle$。在 $C^*GC=G$ 时，对所有非零输入保持这一读数，当且仅当 $C^*KC=K$。 [同一探针在两条正交路径上的读数](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)

在二进高斯格 $\mathbb Z_2[i]^3$ 上可算出一项有最短步数约束的端点读数（`MODEL`）。令 $\varpi=1+i$，免费使用整酉标架，只计把前两坐标送到 $(z_1+z_2,z_1-z_2)/\varpi$ 且固定第三坐标的门 $A$。记 $T$ 为后两坐标的交换。$g=ATATATA$ 的 $(1,1)$ 元为 $(-3-2i)/4$，须乘 $\varpi^4$ 才成为整元，因此至少用四次 $A$。同样写了四次 $A$ 的 $A^4=\operatorname{diag}(-1,-1,1)$ 只需整标架。左乘整酉标架只改变代表元，以下按这种等价关系计数。模 $\varpi^2$ 的行检验给出六个第一层选择。从第一、第二或第三层出发，每类有四个升层邻点，且每个升层结果都有唯一的降层邻点。因此第四层共有 $6\cdot4^3=384$ 类，每类恰需四步。

采用参考格回拉分裂和加性特征 $r\mapsto e^{2\pi i r}$（$r$ 为二进有理数）。令 $s_+,s_-$ 分别为格模型中归一化的两陪集等权叠加，第三坐标固定为 $(1+i)/2$，前两坐标取 $(1/2,i/2),(i/2,1/2)$ 或 $(1/2,1/2),(i/2,i/2)$。另假定两态分别标记一对实际共轭零点中正、负纵坐标的凯莱相位。固定源形式和实处数据，在这些格点态经计数门 $A$ 与整酉标架生成的线性空间上，假设提升对这些作用协变、相应目标作用为酉。另假设这些叠加及其坐标置换所张成空间的 Gram 形式为 $N$ 倍标准内积（$N>0$）。把记忆投影到 $p=(s_++s_-)/\sqrt2$ 的提升线上，格陪集配对给出 $g$ 对两态的归一化强度 $1/8,0$。用固定标架把 Bloch 球与端点方向对齐，其中 $X$ 为两态权重之差，$Z$ 为沿 $p$ 及其正交态的权重之差。固定记忆和施加 $g$ 后的读数分别为 $(1+Z)/2$ 和 $(1+X)/16$。赤道上从 $(1,0,0)$ 转到 $(0,\pm1,0)$ 时，固定记忆读数都是 $1/2$，施加 $g$ 后的读数从 $1/8$ 降至 $1/16$，两种方位转向给出相同读数。[格陪集计数与读数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266847894)

把 [@thm-ou-ch03-rallis-bridge] 用于上述格模型的提升范数仍须给出相容自守数据。归一化读数约去了公共因子 $N$，绝对校准的互补投影可从两项质量之和读出它。这个尺度可区分紧周期与十六种受限特征的分裂乘积。见[高斯标记包的绝对范数](appendix-b.md#sec-ou-appb-theta-chain-volume)。另设一个相干控制模型，取一对正交归一的提升包 $s_\pm$，以 $p=(s_++s_-)/\sqrt2$、$t=(s_+-s_-)/\sqrt2$ 为标记平面的基。假设包交换由酉平移 $Z$ 实现，受控门由酉平移 $V$ 实现，并可用 $V^{-1}$。还假设 $V$ 在标记平面内的压缩恰为到 $s_-$ 的投影。使用 [@thm-ou-ch03-rallis-bridge] 计算提升归一化所需的公共范数仍须给出相容的自守数据。取合成纵坐标 $\gamma=1000$，按 [@thm-ou-ch03-fejer-gap] 的凯莱变换令 $x+iy=1-1/(1/2+i\gamma)$。在三态 $(x,ya)$、$a\in\{1,\omega,i\}$ 上，以 $C D$ 为目标，其中 $\omega=(-3-4i)/5$、$D=\operatorname{diag}(1,\omega)$，$C=xI+iyX$，$X$ 交换 $p,t$。

为 $I,Z,V$ 三个平移制备相干旗标，按测量结果分别施加 $I,Z,V^{-1}$。设深度旗标的概率为 $b^2$、内部相位为 $v$，取振幅 $(a/\sqrt2,a/\sqrt2,-ib)$，其中 $a=\sqrt{1-b^2}$。先用 $((1+v)/2,(1-v)/2)$ 及其倒序作两行混合前两个旗标，所得三行记为 $F_1,F_2,F_3$。保持前两行之和，令 $d=(F_1-F_2)/\sqrt2$，取输出行 $d^{\prime}=cd+sF_3$、$F_3^{\prime}=-sd+cF_3$，其中 $s=2xy/(ab)$、$c=\sqrt{1-s^2}>0$。保留全部结果，读出标记平面上的密度块及平面外的总概率。将 $V$ 的制备概率从 $y$ 调至 $(\sqrt5/2)y$，并把内部方位相位从 $\omega$ 调为 $\omega e^{-i(2\sqrt5-2)y/5}$。在这个算例中，三态的最大迹距离乘以 $\gamma^2$ 由约 $4.00440$ 降至 $3.95734$，调节后各态的平面外概率乘以 $\gamma^2$ 约为 $2.00162$ 至 $2.00803$。 [旗标混合、误差下界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270103474)

**Hecke 特殊值与 Hecke GRH 的边界。** [@thm-ou-ch03-rallis-bridge] 提供提升内积的机制；同一紧凑版模块中的 [`LValueData.inner_trivialLift_self_eq_L`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/CharacterLiftNorm.lean#L191) 将其用于来自 $U(1)$ 的提升。以下是该外部源码的具体接口（`EXT-LEAN`），不另沿用定理盒的徽章。目标秩为 $2k$、$k>1$；[数据定义](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/AlgebraicPartDefs.lean#L91)要求 $\mu$ 在每个无穷处 $\tau$ 的权重为 $-(a_\tau+k)$，其中 $a_\tau=\operatorname{jetDeg}(\tau)\ge0$，有限处的分歧限于指定处集。令 $\Xi$ 为库中按等级指数归一化的提升，$h_X$ 为钩长因子，$d_X$ 为权表示维数，$M_X,Q_X$ 为数据中选定处与扭曲处的指标集，则

$$
\begin{aligned}
\langle\Xi,\Xi\rangle&=C_X A_Xh_Xd_X L^S(k,\mu^{-1})B_X^{2k-1},\\
A_X&=\prod_{i\in M_X}(Nw_i-1),\\
B_X&=\prod_{i\in Q_X}Nw_i,\qquad C_X\ne0.
\end{aligned}
$$

$C_X$ 保留源码中的商体积与 Euler 乘积归一化；$L^S$ 删除指定处及其共轭处的 Euler 因子，底层 Hecke 角色为 $x\mapsto\mu(x/\bar x)^{-1}$。整数 $k$ 使用库的酉归一化。特别地，源形式为常值 $1$ 并不使核中的 $\mu$ 平凡；有限阶辅助扭曲也不改变其非零无穷权重。

有限阶角色本身呈现另一种边界。以下为手工推导（`ARGUED`）：设 $E$ 为次数 $2g$ 的 CM 域，$\psi$ 为任意有限阶 Hecke 角色。每个复无穷处的 $\mathbb C^\times$ 连通，其连续有限像只能为 $1$，故

$$
L_\infty(s,\psi)=\Gamma_{\mathbb C}(s)^g,\qquad
\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s).
$$

Deligne 意义下的临界整数 $j$ 要求 $L_\infty(s,\psi)$ 在 $s=j$ 及对偶因子 $L_\infty(1-s,\psi^{-1})$ 在 $s=j$ 都无极点。$\Gamma$ 恰在非正整数有极点，因此两项条件分别为 $j\ge1$ 与 $j\le0$，不可能同时成立。有限阶 CM Hecke 角色没有临界整数；增加有限导子、乘有限阶角色或删除有限个 Euler 因子，都不改变这项无穷处障碍。这并不妨碍 $L(j,\psi)$ 在整数 $j>1$ 由绝对收敛 Euler 乘积非零，也不否定其 GRH。

**Dirichlet GRH 已覆盖的虚二次特例。** 范数拉回给出一类可分解为两个狄利克雷因子的 Hecke $L$ 函数。[`QuadField.eulerProd_one_eq_zeta_mul`](lean:D5/S3/Zeros/GRH/Lib/CM/Genus/QuadraticZeta.QuadField.eulerProd_one_eq_zeta_mul)已经给出其中未扭曲的一步：对素数 $d\equiv7\pmod8$、$K=\mathbb Q(\sqrt{-d})$ 及实数 $\sigma>1$，库中的 $\operatorname{eulerProd}(1,\sigma)=\zeta(\sigma)L(\sigma,\chi_d)$，$\chi_d(n)=(n/d)$。更一般的公式以下为手工推导（`ARGUED`）：设 $K$ 为任意虚二次域，判别式为 $D_K$，本原二次特征为 $\eta=\chi_K$；把本原狄利克雷特征 $\chi$ 视为有限阶 idele 类特征，令 $\theta=\chi\circ N_{K/\mathbb Q}$，则

$$
L_K(s,\theta)=L(s,\chi)L\bigl(s,(\chi\eta)^{\mathrm{prim}}\bigr).
$$

这里 $(\chi\eta)^{\mathrm{prim}}$ 是乘积诱导的本原特征，各函数保留其本原 Euler 因子。类域论把范数拉回对应到 Galois 特征的限制；指数为二的置换表示分成对称、反对称两条线 $1\oplus\eta$，故 $\operatorname{Ind}_{G_K}^{G_{\mathbb Q}}\theta\simeq\chi\oplus\chi\eta$，其中 $G_F=\operatorname{Gal}(\overline{\mathbb Q}/F)$，角色与其 Galois 对应使用同一记号。Artin $L$ 函数在诱导下不变（Milne，[Class Field Theory](https://www.jmilne.org/math/CourseNotes/CFT.pdf)，VIII §10），而每个素数处惯性不变子空间上的 Frobenius 行列式随直和相乘，因此分歧因子也保留。先在 $\operatorname{Re}s>1$ 比较 Euler 乘积，再由亚纯延拓得到全平面恒等式。

本原化不可省略。若 $\chi=\eta$，则 $\theta=1$、$(\chi\eta)^{\mathrm{prim}}=1$，公式给出 $\zeta_K(s)=\zeta(s)L(s,\eta)$；若改用模 $|D_K|$ 的主特征，会误多出 $\prod_{p\mid D_K}(1-p^{-s})$。在 $0<\operatorname{Re}s<1$ 内，两因子均全纯，零点重数相加，故本章引述的 Dirichlet GRH 已覆盖这些范数拉回 $L$ 函数，特别是每个虚二次域的 $\zeta_K$；这个临界带推论仍是手工组合。

对 $K$ 上的有限阶 Hecke 角色 $\psi$，范数拉回条件恰等价于 $\psi^\tau=\psi$，其中 $\tau$ 为 $K/\mathbb Q$ 的非平凡自同构。一个方向由 $N(\tau x)=N(x)$ 得到。反方向在 Galois 记号下，复共轭 $c$ 的阶为 $2$，且 $c\notin G_K$，故 $G_{\mathbb Q}=G_K\rtimes\langle c\rangle$；共轭不变性使 $\psi$ 可通过指定 $\chi(c)=1$ 延拓为连续有限阶 $G_{\mathbb Q}$ 特征。Kronecker–Weber 定理将其识别为本原狄利克雷特征，类域论再把限制识别为范数拉回；两个延拓相差 $\eta$。

新边界由不满足共轭不变性的角色给出。若 $\psi^\tau\ne\psi$，诱导表示限制回 $G_K$ 后为被 $\tau$ 交换的两条不同特征线。因此它没有 $G_{\mathbb Q}$ 不变的一维子空间，是不可约的二面体型表示，不能使用上述两条狄利克雷特征线的分解。这些 Hecke/Artin 情形仍需临界带零点控制；特殊值非消失与上述二次 $\zeta_K$ 特例都不补上这一步，也不推出零点单重性。

因此，把提升公式中带非零权重的角色直接换成有限阶 $\psi$，不能沿用原假设；若要经变权角色的特殊值逼近有限阶角色，还须另证极限、周期与分母控制。现有特殊值与体积机制服务于约 $76\,000$ 行紧凑证明的 Dirichlet GRH 终局，尚未给出一般 Hecke $L$ 函数的临界带零点控制，也不构造以黎曼零点为谱的自伴算子或单独构成独立的人类可读 RH 证明。一般 Dedekind、Hecke、Artin GRH 与零点单重性仍各需新的论证。[循环类域约化](appendix-i-cyclic-hecke-cutouts.md#sec-ou-appb-cyclic-cutout)解释有限阶 Hecke 与 Dedekind 前沿怎样相连，以及为何 $\mathbb Q$ 上的阿贝尔情形已经覆盖。

## 固定尺度上的二次扭曲均方 {#sec-ou-appb-twist-mollified-moment}

辅助素数的选择需要避开在目标区域内有零点的扭曲。固定一个本原 Dirichlet 特征后，可以先在每个二倍区间控制磨光后的 $L$ 值偏离 $1$ 的程度，再从这项均方估计得到有零点的素数个数。[辅助二次扭曲](appendix-b.md#sec-ou-appb-twist-noncancellation)

::: {.theorem #thm-ou-appb-twist-mollified-moment title="二次扭曲的归一化均方界" lean="D5/S3/Zeros/GRH/Lib/Analytic/QuadraticTwist/MollifiedMoment.sum_sq_mollified_quadTwist_div_le"}
设 $f\ge1$，$\psi$ 为模 $f$ 的本原复 Dirichlet 特征，$j\in\{0,1\}$ 满足 $\psi(-1)=-(-1)^j$。取 $0<a\le1/8$ 和紧集 $K\subseteq\{\operatorname{Re}s\ge 1/2+a\}$。对整数 $X\ge2$，记 $\mathcal D_X$ 为 $X<d\le 2X$、$d\equiv7\bmod8$ 且 $(d,f)=1$ 的素数集，并令 $\chi_d(n)=(n/d)$。磨光器取长度 $U=\lfloor X^{a/3}\rfloor$，

$$
M_d(s)=\sum_{m=1}^{U}\mu(m)(\psi\chi_d)(m)m^{-s}.
$$

存在 $C>0$，对每个这样的 $X$ 及每个 $s\in K$，都有

$$
\frac1X\sum_{d\in\mathcal D_X}
  \lvert L(s,\psi\chi_d)M_d(s)-1\rvert^2
  \le C X^{-a^2/2}.
$$
:::

::: proof
在 $1/\sqrt{2fX}$ 处分割 theta–Mellin 积分，将保留一侧的高斯级数截断到 $\lfloor X^{1/2+a/16}\rfloor$。与 $M_d$ 相乘后按指标乘积重新分组。低段使用 Möbius 消去，高段分别估计平方、二倍平方的共振项与其余项。合并下截点余项与高斯截断误差后，用高斯 Mellin 因子的模在 $K$ 上的统一正下界完成归一化。完整证明由 Lean 内核检查。
:::

**从逐点均方到圆盘上的坏素数个数（手工推导）。** 取 $\overline B(c,R)\subseteq\{\operatorname{Re}s\ge1/2+a\}$ 与 $0<r<R$，在外圆周上应用上述均方界。令 $F_d(s)=L(s,\psi\chi_d)M_d(s)-1$。这些扭曲均为非主特征，故 $F_d$ 在闭圆盘的邻域全纯。对每枚使内盘 $\overline B(c,r)$ 中出现 $L$ 零点的素数选一个零点 $w_d$。在 $w_d$ 处有 $F_d(w_d)^2=1$。按 AlyciaBHZ 的推导，对 $F_d^2$ 用柯西积分公式。外圆周上 $\lvert z-w_d\rvert\ge R-r$，故 $\lvert F_d(w_d)\rvert^2\le \frac{R}{2\pi(R-r)}\int_0^{2\pi}\lvert F_d(c+Re^{it})\rvert^2\,dt$。对选出的素数求和，再将 [@thm-ou-appb-twist-mollified-moment] 用于外圆周这个紧集，得到

$$
\#\{d\in\mathcal D_X : L(\cdot,\psi\chi_d)
       \text{ 在 }\overline B(c,r)\text{ 中有零点}\}
\le \frac{R}{R-r}\,C X^{1-a^2/2}.
$$

每枚素数至多计一次。常数可依赖固定的特征、圆盘与 $a$。将同一圆盘论证用于一般 Hecke 角色，还需为相应扭曲族建立均方界。

## 三次域的二面体例子 {#sec-ou-appb-cubic-hecke}

一个具体数域可以检验范数下降的边界。以下为手工推导（`ARGUED`），使用 Milne [Class Field Theory, VIII §10](https://www.jmilne.org/math/CourseNotes/CFT.pdf) 的 Artin $L$ 函数诱导性质。取 $f(x)=x^3-x-1$，$\alpha$ 为其实根，$F=\mathbb Q(\alpha)$。有理根只能为 $\pm1$，二者均非根；故 $f$ 不可约。三次多项式的判别式为

$$
\operatorname{disc}(f)=-4(-1)^3-27(-1)^2=-23.
$$

它平方自由，故整环指数为 $1$，$\mathcal O_F=\mathbb Z[\alpha]$。分裂域 $H$ 的群是 $S_3$：不可约性给出传递性，非平方判别式排除 $A_3$。其二次子域为 $K=\mathbb Q(\sqrt{-23})$；$H/K$ 为循环三次扩张。

唯一可能分歧的有限素数为 $23$。模 $23$ 有 $f=(x-3)(x-10)^2$，而 $23\nmid6$，故在分裂域中的惯性群由一个换位生成。它与 $A_3=\operatorname{Gal}(H/K)$ 交于单位元，所以 $H/K$ 在有限处无分歧；$K$ 只有复无穷处。约化正定本原二元二次型满足 $a\le\sqrt{23/3}<3$；逐项列出恰得 $(1,1,6),(2,1,3),(2,-1,3)$，故 $h_K=3$。类域论于是将 $H$ 识别为 $K$ 的 Hilbert 类域。取任意非平凡类角色 $\psi$，其阶为 $3$；共轭把理想类取逆，故 $\psi^c=\psi^{-1}\ne\psi$。按上面的下降条件，它不是 Dirichlet 角色的范数拉回。

**三次域、Hecke 与 Artin 三种读法。** $S_3$ 在三根上的置换表示分成平凡线与二维标准表示 $\rho$，而 $\rho=\operatorname{Ind}_{G_K}^{G_{\mathbb Q}}\psi$。两种二维表示在单位元、换位、三循环上的迹均为 $2,0,-1$，故上述识别成立。Artin 因子化与诱导不变性给出

$$
\zeta_F(s)=\zeta(s)L(s,\rho)
          =\zeta(s)L_K(s,\psi).
$$

先在 $\operatorname{Re}s>1$ 比较 Euler 乘积，再由亚纯延拓延伸；$\psi$ 非平凡，故 Hecke 理论给出 $L_K(s,\psi)$ 的整函数性。为看清未分歧的局部因子，令 $t=p^{-s}$：

| $f$ 模 $p\ne23$ 的不可约因子次数 | Frobenius 型 | $L_p(s,\rho)=\zeta_{F,p}/\zeta_p$ |
| --- | --- | --- |
| $1+1+1$ | 单位元 | $(1-t)^{-2}$ |
| $1+2$ | 换位 | $(1-t^2)^{-1}$ |
| $3$ | 三循环 | $(1+t+t^2)^{-1}$ |

$K$ 中惰性的素数对应换位，其唯一素理想范数为 $p^2$，且 Frobenius 平方为 $1$，给出中间一行。分裂素数对应单位元或三循环；两个素理想上的 $\psi$ 值互逆，给出另两行。

**分歧处不能遗漏。** 在 $23$ 处，$\mathcal O_F=\mathbb Z[\alpha]$ 使上述模素数分解给出两个剩余次数为 $1$ 的素理想，其中一个分歧，故 $\zeta_{F,23}=(1-23^{-s})^{-2}$。在 $K$ 中唯一的素理想 $\mathfrak p=(\sqrt{-23})$ 是主理想，故 $\psi(\mathfrak p)=1$，于是

$$
\frac{\zeta_{F,23}(s)}{\zeta_{23}(s)}
=L_{K,23}(s,\psi)=(1-23^{-s})^{-1}.
$$

也可直接在 Artin 表示上核对。令 $V=\{(z_1,z_2,z_3)\in\mathbb C^3:z_1+z_2+z_3=0\}$，把惯性生成元记为 $(12)$，则 $V^{I_{23}}=\mathbb C(1,1,-2)$。惯性在分解群 $D_{23}$ 中正规，而换位子群在 $S_3$ 中的正规化子就是自身，故 $D_{23}=I_{23}$。Frobenius 在这条不变线上作用为 $1$，于是局部定义给出

$$
L_{23}(s,\rho)
=\det\bigl(1-23^{-s}\rho(\operatorname{Frob}_{23})\mid V^{I_{23}}\bigr)^{-1}
=(1-23^{-s})^{-1}.
$$

这里 $\operatorname{Frob}_{23}$ 表示 $D_{23}/I_{23}$ 的任一提升；只有在惯性不变空间上，其作用才与提升的选择无关。不能把全体二维空间上的换位行列式当作分歧因子。

这里 $F$ 是非正规三次域；六次分裂域则满足 $\zeta_H=\zeta_K L_K(s,\psi)L_K(s,\bar\psi)$。共轭理想具有相同范数，使两个 Hecke 级数相同，但角色本身仍不相等。[LMFDB 的数域条目](https://www.lmfdb.org/NumberField/3.1.23.1)列出同一个三次域的判别式与 Galois 群；其标准多项式 $y^3-y^2+1$ 可由 $y=-1/\alpha$ 得到。

**同一因子的权一模形式。** 这个非阿贝尔例子还可以直接读成一条 $q$ 级数。以下结合经典 Hecke theta 级数理论作手工推导（`ARGUED`），未在本书形式化。令 $\operatorname{Im}z>0$、$q=e^{2\pi iz}$，并记

$$
\begin{aligned}
Q_0(x,y)&=x^2+xy+6y^2,\\
Q_1(x,y)&=2x^2+xy+3y^2,\\
Q_{-1}(x,y)&=2x^2-xy+3y^2,\\
\Theta_Q(z)&=\sum_{(x,y)\in\mathbb Z^2}q^{Q(x,y)}.
\end{aligned}
$$

三种型对应上面列出的三个理想类。每个类中的非零整理想按范数计数的生成函数为相应的 $(\Theta_Q-1)/2$；分母 $2$ 来自单位群 $\{\pm1\}$。选取类的次序使 $\psi$ 的值为 $1,\omega,\omega^2$，其中 $\omega=e^{2\pi i/3}$。代换 $y\mapsto-y$ 给出 $\Theta_{Q_1}=\Theta_{Q_{-1}}$，而 $1+\omega+\omega^2=0$ 消去常数项，故

$$
\begin{aligned}
g(z)&=\sum_{0\ne\mathfrak a\subseteq\mathcal O_K}
       \psi(\mathfrak a)q^{N\mathfrak a}\\
&=\tfrac12\bigl(\Theta_{Q_0}+\omega\Theta_{Q_1}
                    +\omega^2\Theta_{Q_{-1}}\bigr)\\
&=\tfrac12\bigl(\Theta_{Q_0}-\Theta_{Q_1}\bigr)
 =\sum_{n\ge1}a_nq^n.
\end{aligned}
$$

Hecke 的 theta 级数定理把非平凡且满足 $\psi^c\ne\psi$ 的无分歧类角色变成归一化尖点新形式：这里权为 $1$，level 为 $23$，特征为 $\chi_K=(\frac{-23}{\cdot})$。它恰是 [LMFDB 的 $23.1.b.a$](https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/23/1/b/a/)，也有简洁的乘积式

$$
\begin{aligned}
g(z)&=\eta(z)\eta(23z)
 =q\prod_{n\ge1}(1-q^n)(1-q^{23n}),\\
g(z)&=q-q^2-q^3+q^6+q^8-q^{13}-q^{16}+q^{23}+O(q^{24}).
\end{aligned}
$$

这里 $\eta(z)=q^{1/24}\prod_{n\ge1}(1-q^n)$。乘积恒等式不只靠有限项拟合：eta 乘积的两项模 $24$ 条件均为 $1+23=24$，给出相同的权、level 与特征，在 $\Gamma_0(23)$ 的两个尖点处阶数均为 $1$。该群的指数为 $24$，权一 Sturm 界为 $\lfloor24/12\rfloor=2$；两形式的 $q$、$q^2$ 系数同为 $1,-1$，因此恒等。LMFDB 同时记录了这条 eta 乘积式与 CM 判别式 $-23$。

按上述理想系数定义，在 $\operatorname{Re}s>1$ 有 $L(s,g)=\sum_{n\ge1}a_nn^{-s}=L_K(s,\psi)=L(s,\rho)$，再由解析延拓得到恒等式。权一的算术归一化已经以 $s=1/2$ 为中心，不需要额外平移。对每个 $p\ne23$，局部因子为 $(1-a_pp^{-s}+\chi_K(p)p^{-2s})^{-1}$；$a_p$ 按 $f$ 的三种分解型依次为 $2,0,-1$，与前表一致。在 $23$ 处唯一素理想为主理想，故每个 $r\ge0$ 都有 $a_{23^r}=1$，局部因子仍是 $(1-23^{-s})^{-1}$；特别是展开中的 $a_{23}=1$ 保留了分歧贡献。

**Fricke 对称与正 Mellin 核。** 乘积式还给出本例的一项无条件非消失结论。以下仍为手工推导（`ARGUED`）。[NIST DLMF §23.18(i)](https://dlmf.nist.gov/23.18#i) 的 eta 变换在主值平方根下为 $\eta(-1/z)=\sqrt{-iz}\,\eta(z)$。对 $g$ 的两个因子分别应用，并令 $h(t)=g(it/\sqrt{23})$、$t>0$，得到

$$
\begin{aligned}
g\left(-\frac1{23z}\right)&=-i\sqrt{23}\,z\,g(z),\\
h(1/t)&=t\,h(t).
\end{aligned}
$$

在正虚轴上，eta 乘积的每个因子都为正；相关几何级数收敛使无限乘积严格大于零。因此 $0<h(t)\le e^{-2\pi t/\sqrt{23}}$。反演式还给出 $h(t)\le t^{-1}e^{-2\pi/(\sqrt{23}t)}$，控制 $t\downarrow0$ 的端点。在 $\operatorname{Re}s>1$ 逐项作 Mellin 积分，再用这两个端点界延拓，得到完成函数

$$
\begin{aligned}
\Lambda_g(s)&=\left(\frac{\sqrt{23}}{2\pi}\right)^s
                 \Gamma(s)L(s,g)\\
&=\int_0^\infty h(t)t^{s-1}\,dt\\
&=\int_1^\infty h(t)\bigl(t^{s-1}+t^{-s}\bigr)\,dt.
\end{aligned}
$$

积分在每个复紧集上一致收敛，故定义整函数；第一行在 $\Gamma$ 的极点处按延拓理解。最后一行在 $s\leftrightarrow1-s$ 下不变，因此 $\Lambda_g(s)=\Lambda_g(1-s)$，根数为 $+1$。又因积分被积函数在实 $s=\sigma$ 时严格为正，$\Lambda_g(\sigma)>0$ 对每个实数 $\sigma$ 成立；$\Gamma(\sigma)>0$ 进一步给出 $L(\sigma,g)>0$ 对每个 $\sigma>0$ 成立。特别地，本例在实临界带没有零点，且中心值不为零；这仍未控制非实零点。

把中心移到 Fourier 变量，可以看清正性止于何处。对实数 $u$ 与复数 $w$，置

$$
\begin{aligned}
K_g(u)&=e^{u/2}h(e^u)>0,\qquad K_g(-u)=K_g(u),\\
\Xi_g(w)&=\Lambda_g(1/2+iw)
 =\int_{\mathbb R}K_g(u)e^{iwu}\,du\\
&=2\int_0^\infty K_g(u)\cos(wu)\,du.
\end{aligned}
$$

偶性来自 $h$ 的反演式；$K_g(u)\le\exp(|u|/2-2\pi e^{|u|}/\sqrt{23})$ 保证所有指数矩可积。乘积还能控制核的形状。以下为手工推导（`ARGUED`）。令 $c=2\pi/\sqrt{23}$、$x_n=cn e^u$，并置 $\ell(u)=\log K_g(u)$，则

$$
\begin{aligned}
\ell(u)&=\frac u2-ce^u
 +\sum_{n\ge1}\bigl[\log(1-e^{-x_n})+\log(1-e^{-23x_n})\bigr],\\
\ell''(u)&=-ce^u-\sum_{n\ge1}\bigl[\mathcal C(x_n)+\mathcal C(23x_n)\bigr],\\
\mathcal C(x)&=\frac{x\bigl((x-1)e^x+1\bigr)}{(e^x-1)^2}>0\qquad(x>0).
\end{aligned}
$$

在任意紧 $u$ 区间上，级数及前两阶导数都由多项式乘几何衰减的级数控制，故可逐项求导。恒等式 $\frac{d}{du}\log(1-e^{-x_n})=x_n/(e^{x_n}-1)$ 给出曲率公式；$x-1+e^{-x}>0$（其在 $0$ 处为零而导数在 $x>0$ 为正）给出 $\mathcal C(x)>0$。再用偶性得到全局界

$$
\ell''(u)<-ce^{|u|}<0\qquad(u\in\mathbb R).
$$

因此 $K_g$ 严格对数凹，唯一峰值在 $u=0$，且在 $u>0$ 严格递减。这比正性更强，仍不足以确定 Fourier 零点的位置。一个保留严格对数凹性的比较族可以说明这一点。令 $\varepsilon\ge0$，置

$$
\begin{aligned}
G_\varepsilon(u)&=e^{-(u/8)^2-\varepsilon\cosh u}
                    \bigl(2+\cosh(u/8)\bigr),\\
(\log G_\varepsilon)''(u)
&=\frac1{64}\left[-2+\frac{1+2\cosh(u/8)}{(2+\cosh(u/8))^2}\right]
   -\varepsilon\cosh u\\
&\le-\frac5{192}-\varepsilon\cosh u<0.
\end{aligned}
$$

这里用到 $3(1+2v)\le(2+v)^2$ 对 $v\ge1$ 成立，因为两端之差为 $(v-1)^2$。每个 $G_\varepsilon$ 都严格为正且偶对称；$\varepsilon>0$ 时还双指数衰减。采用 $\widehat G(w)=\int_{\mathbb R}G(u)e^{iwu}\,du$ 的约定，Gaussian 积分在 $\varepsilon=0$ 给出

$$
\begin{aligned}
\widehat G_0(w)&=8\sqrt\pi\,e^{-16w^2}
                  \bigl(2+e^{1/4}\cos(4w)\bigr),\\
w_*&=\frac{\pi+i\operatorname{arcosh}(2e^{-1/4})}{4},\qquad
\widehat G_0(w_*)=0.
\end{aligned}
$$

因 $1<2e^{-1/4}<2$，$w_*$ 是单零点且 $0<\operatorname{Im}w_*<1/2$。对任意固定 $M>0$，$G_0(u)e^{M|u|}$ 可积；$0<G_\varepsilon\le G_0$ 因此保证 $\widehat G_\varepsilon\to\widehat G_0$ 在复紧集上一致收敛。在完全位于 $0<\operatorname{Im}w<1/2$ 的充分小圆盘内孤立 $w_*$，Rouché 定理便保证：所有充分小的 $\varepsilon>0$ 都在该圆盘内保留一个零点。这一性质论证没有指定数值 $\varepsilon$（定量界见下文）。

完成函数 $\Lambda_\varepsilon(s)=\widehat G_\varepsilon(-i(s-1/2))$ 仍为整函数、满足 $s\leftrightarrow1-s$ 的函数方程，且在实轴上严格为正。这个族说明，即使再加上严格对数凹性和双指数衰减，也不能仅凭这些核性质排除带内非实零点。比较族没有保留原 Hecke Euler 乘积；原因子的 GRH 仍须排除 $\Xi_g$ 在 $|\operatorname{Im}w|<1/2$ 中的非实零点。

比较族对所有 $\varepsilon\ge0$ 严格对数凹。由上式的 Gaussian 零点可知，首次出现偏离临界线的带内零点时 $\varepsilon_*=0$。定量 Rouché 界表明，对每个 $0\le\varepsilon\le10^{-22}$，以 $w_*$ 为圆心、半径为 $1/100$ 的圆盘中恰有一个零点。 [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

当 $\varepsilon=10^{-12}$ 时，定向积分与线性 Rouché 界在以 $0.76367019695038678826+0.09600387633147200088i$ 为圆心、半径为 $10^{-10}$ 的圆盘内隔离出一个零点。这给出了具有双指数衰减的定量例子。 [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460) 下文把同一缺口写成具体的素数和估计。

**新增解析输入具体是什么？** 仍按手工推导（`ARGUED`），令 $m\ge1$。对 $p\ne23$ 置 $b_\rho(p,m)=\operatorname{Tr}(\rho(\operatorname{Frob}_p)^m)$；在 $p=23$ 则使用上述不变线，置 $b_\rho(23,m)=1$。未分歧系数为

| Frobenius 型 | $b_\rho(p,m)$ |
| --- | --- |
| 单位元 | $2$ |
| 换位 | $1+(-1)^m$ |
| 三循环 | $2$（$3\mid m$），否则 $-1$ |

模形式的 Fourier 系数与这里的幂迹须分清。对 $p\ne23$，Euler 因子的展开给出 $a_{p^2}=a_p^2-\chi_K(p)$，而矩阵的平方迹为 $b_\rho(p,2)=a_p^2-2\chi_K(p)$。例如 $p=5$ 在 $K$ 中惰性，$a_5=0$、$a_{25}=1$，但 $b_\rho(5,2)=2$。因此不能在下式中直接用 $a_{p^m}$ 替换 $b_\rho(p,m)$。

对 $\operatorname{Re}s>1$，Euler 乘积绝对收敛，可逐项取对数导数：

$$
\begin{aligned}
-\frac{L'(s,\rho)}{L(s,\rho)}
&=\sum_p\sum_{m\ge1}\frac{b_\rho(p,m)\log p}{p^{ms}},\\
\Psi_\rho(x)&=\sum_{p^m\le x}b_\rho(p,m)\log p.
\end{aligned}
$$

因而 $23$ 的精确贡献为 $\lfloor\log x/\log23\rfloor\log23$；其他素数的高次幂也不能从恒等式中删去。这给出一个明确的待证目标：若能独立证明对所有 $x\ge2$ 有 $|\Psi_\rho(x)|\le C\sqrt{x}\log^2(23x)$，其中 $C$ 与 $x$ 无关，则分部求和所得

$$
-\frac{L'(s,\rho)}{L(s,\rho)}
=s\int_1^\infty\Psi_\rho(x)x^{-s-1}\,dx
$$

右边在 $\operatorname{Re}s>1/2$ 局部一致绝对收敛，定义全纯函数。它在 $\operatorname{Re}s>1$ 与左边相同，故由亚纯延拓排除整个右半临界带中的零点；Hecke 函数的函数方程再把左半带零点反射到右半带。这里 $L_K(s,\bar\psi)=L_K(s,\psi)$，所以得到的是本例因子的 GRH。这只是说明该估计若获证明会完成哪一步，并未建立估计本身。

**为何不能只按剩余类重写这组权重？** 一次幂的迹在单位元、换位、三循环上为 $2,0,-1$；二次角色 $\chi_K$ 则为 $1,-1,1$，不能区分两种偶置换。例如 $47\equiv599\equiv1\pmod{23}$，但 $f$ 模 $47$ 没有根而模 $599$ 的三个根为 $323,348,527$，故其迹分别为 $-1,2$。事实上任取固定模数 $q\ge1$，令 $A=\mathbb Q(\zeta_q)$。交域 $H\cap A$ 是 $H/\mathbb Q$ 的阿贝尔子扩张，故包含于 $K$。单位元与三循环在该交域上都平凡，所以二者均能与 $\operatorname{Gal}(A/\mathbb Q)$ 的单位元一起提升到 $HA$。对这两个共轭类应用 [Milne, Algebraic Number Theory, Theorem 8.31, p. 147 的 Chebotarev 密度定理](https://www.jmilne.org/math/CourseNotes/ANT.pdf)，得到同一类 $p\equiv1\pmod q$ 内各有无穷多个迹为 $2$ 与 $-1$ 的未分歧素数。因此迹不能由任何固定模数的剩余类决定；有限组固定 Dirichlet 角色的线性组合也不可能精确给出它们。这个障碍针对按同余类重组系数的办法；新的二面体素数和估计仍须另找论证。

**辅助扭曲也可能擦掉目标因子。** [@thm-ou-ch03-quadratic-prime-error] 中的二次掩码提示另一种尝试：比较原表示与二次扭曲，再只观察 $p^m\equiv1\pmod q$ 的项。以下全为手工推导（`ARGUED`）；群论判据、域解释与局部计算不沿用该 Dirichlet 定理的徽章。

令 $C=\mathbb Q(\zeta_q)$、$M/\mathbb Q$ 为二次域，$G=\operatorname{Gal}(HCM/\mathbb Q)$。$\pi:G\to S_3$ 与 $u:G\to\operatorname{Gal}(C/\mathbb Q)$ 为限制映射，$\epsilon=\operatorname{sgn}\circ\pi$，$\eta:G\to\{\pm1\}$ 为固定域为 $M$ 的角色。记标准角色为 $\chi$，置换角色为 $b=1+\chi$。则

$$
\begin{aligned}
&\bigl[\forall g\in G,\ m\in\mathbb N,\quad u(g)^m=1\ \Longrightarrow
 (1-\eta(g)^m)\chi(\pi(g)^m)=0\bigr]\\
&\hspace{2em}\Longleftrightarrow\quad
 \ker u\cap\ker\epsilon\subseteq\ker\eta
 \quad\Longleftrightarrow\quad M\subseteq KC,\\
&\bigl[\forall g\in G,\ m\in\mathbb N,\quad u(g)^m=1\ \Longrightarrow
 (1-\eta(g)^m)b(\pi(g)^m)=0\bigr]\\
&\hspace{2em}\Longleftrightarrow\quad
 \ker u\subseteq\ker\eta
 \quad\Longleftrightarrow\quad M\subseteq C.
\end{aligned}
$$

第一项的必要性只需在两个核的交上取 $m=1$：偶置换的标准迹为 $2$ 或 $-1$，均非零。充分性则把包含关系用于 $g^m$；若 $\pi(g)^m$ 为奇置换，其标准迹已经为零。对置换角色，若 $u(g)=1$ 且 $\pi(g)$ 固定一个字母，$m=1$ 迫使 $\eta(g)=1$；否则它是三循环，取 $m=3$，置换迹为 $3$，而 $\eta(g)^3=\eta(g)$，仍得同一结论。反向把核包含用于 $g^m$ 即可。固定域对应反转包含关系，且 $\ker u\cap\ker\epsilon$ 的固定域为 $KC$，得到两个域条件。这里包括 $m=0$，其掩码恒为零。

**非盲掩码能检测什么？** 先取 $q=5$、$C=\mathbb Q(\zeta_5)$、$M_7=\mathbb Q(\sqrt{-7})$，令 $\eta_7=\chi_{-7}$、$\rho_7=\rho\otimes\eta_7$。以下为手工推导（ARGUED）。$H\cap C=\mathbb Q$：交域是 $H$ 的阿贝尔子扩张，故包含于 $K$，而 $C$ 的唯一二次子域是 $\mathbb Q(\sqrt5)\ne K$。$HC$ 只可能在 $5,23$ 处分歧，$M_7$ 却在 $7$ 处分歧，故 $M_7\cap HC=\mathbb Q$。因此

$$
\operatorname{Gal}(HCM_7/\mathbb Q)
\simeq S_3\times(\mathbb Z/5\mathbb Z)^\times\times\{\pm1\},
\qquad |G|=48.
$$

这里 $M_7\not\subseteq KC$，所以标准分量不再恒盲。更精确地，对 $p\nmid805$，记 $g=\operatorname{Frob}_{H,p}$、$u=p\bmod5$、$e=\eta_7(p)$。一次幂差为 $d_7(p,1)=(1-e)\chi(g)$。当 $u=1,e=-1$ 时，[Chebotarev 素数分布定理](https://www.jmilne.org/math/CourseNotes/ANT.pdf) 给出下表；密度相对于全部素数，不是条件密度。其余被选中的一次幂项均为零。

| $g$ 的类型 | 密度 | 标准差 $2\chi(g)$ | 置换差 $2b(g)$ |
| --- | --- | --- | --- |
| 单位元 | $1/48$ | $4$ | $6$ |
| 换位 | $3/48$ | $0$ | $2$ |
| 三循环 | $2/48$ | $-2$ | $0$ |

非零标准信号的素数密度为 $3/48=1/16$，但其有符号均值为零；完整置换信号则保留平凡线的主项：

$$
\frac{4\cdot1-2\cdot2}{48}=0,\qquad
\frac{6\cdot1+2\cdot3}{48}=\frac14.
$$

例如 $31\equiv101\equiv1\pmod5$ 且 $\eta_7(31)=\eta_7(101)=-1$；$f$ 模 $31$ 无根，模 $101$ 有三个根 $20,89,93$，故标准差分别为 $-2,4$。这次探测确实看见了两种非零迹类。

高次幂与分歧素数仍须保留。对任一表示 $\sigma$，用其自身惯性不变空间定义 $b_\sigma(p,m)=\operatorname{Tr}(\sigma(\operatorname{Frob}_p)^m\mid V_\sigma^{I_p})$，并置

$$
\begin{aligned}
d_7(p,m)&=b_\rho(p,m)-b_{\rho_7}(p,m),\\
\Delta_7(x)&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
                  d_7(p,m)\log p.
\end{aligned}
$$

对 $p\nmid805$，$d_7(p,m)=(1-\eta_7(p)^m)b_\rho(p,m)$；偶数 $m$ 的差为零。奇数 $m$ 被选中时必有 $p\equiv1\pmod5$。当 $\eta_7(p)=-1$ 时，三循环上的差为 $4$（$3\mid m$）或 $-2$（$3\nmid m$），单位元上为 $4$，换位上为 $0$。在三个特殊素数处，精确局部因子为

| $p$ | $L_p(s,\rho)$ | $L_p(s,\rho_7)$ |
| --- | --- | --- |
| $5$ | $(1-5^{-2s})^{-1}$ | $(1-5^{-2s})^{-1}$ |
| $7$ | $(1-7^{-2s})^{-1}$ | $1$ |
| $23$ | $(1-23^{-s})^{-1}$ | $(1-23^{-s})^{-1}$ |

在 $5$ 处，$\eta_7(5)=-1$ 只交换换位的两个特征值，且剩余类条件排除了所有 $5$ 的幂。在 $7$ 处，$f=(x-5)(x^2+5x+3)\pmod7$，二次因子不可约，故原表示未分歧且 Frobenius 为换位；$\eta_7$ 的非平凡惯性作用使扭曲表示没有惯性不变向量。在 $23$ 处，$\eta_7$ 未分歧且 $\eta_7(23)=1$，保留原有不变线。由于 $7$ 模 $5$ 的阶为 $4$，得到对每个 $x\ge1$ 的精确公式

$$
\Delta_7(x)=
\sum_{\substack{p^m\le x,\ m\ge1,\ p\nmid805\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 (1-\eta_7(p)^m)b_\rho(p,m)\log p
+2\left\lfloor\frac{\log x}{4\log7}\right\rfloor\log7.
$$

特别地，“偶次幂差为零”不能外推到分歧素数 $7$；这里它的被选中贡献恰来自偶次幂。Chebotarev 的素数计数渐近式与分部求和使上述一次幂和为 $o(x)$。又因 $|d_7(p,m)|\le4$，所有 $m\ge2$ 项的绝对值和至多为 $4\sqrt{x}\log x$：只需对 $p\le\sqrt{x}$ 使用 $\lfloor\log x/\log p\rfloor\log p\le\log x$。因此 $\Delta_7(x)=o(x)$；将定义中的 $\rho$ 换成 $1\oplus\rho$，同理得到 $x/4+o(x)$。这些都是定性结论；它们不提供平方根误差率，也不排除不同扭曲零点在有符号对数导数中抵消。前述针对 $\Psi_\rho$ 的平方根界仍是另需证明的零点控制输入。

**域包含导致的盲例。** 与此对照，仍取 $q=5$，令 $\chi_5=(\frac5{\cdot})$、$M=\mathbb Q(\sqrt{-115})$。$C$ 唯一的二次子域是 $\mathbb Q(\sqrt5)$，所以 $M\not\subseteq C$，但 $\sqrt{-115}=\sqrt{-23}\sqrt5$ 给出 $M\subseteq KC$。其本原角色为 $\eta=\chi_K\chi_5$，导子为 $115$。对 $p\nmid115$，若 $p^m\equiv1\pmod5$，则 $\chi_5(p)^m=1$，故

$$
\begin{aligned}
\eta(p)^m&=\chi_K(p)^m
 =\operatorname{sgn}(\operatorname{Frob}_p^m),\\
(1-\eta(p)^m)b_\rho(p,m)&=0.
\end{aligned}
$$

这保留全部素数幂：换位的偶次幂虽有标准迹 $2$，此时掩码却为零；奇次幂的迹本身为零。完整置换表示仍可留下信号。例如 $11\equiv1\pmod5$，$f$ 模 $11$ 只有根 $6$，故 Frobenius 为换位，$\eta(11)=-1$；标准掩码为 $0$，置换掩码却为 $2$，完全来自平凡线。

**分歧项决定比较的准确形式。** 对任意有限维、有限像复表示 $\sigma$，此处统一定义 $b_\sigma(p,m)=\operatorname{Tr}(\sigma(\operatorname{Frob}_p)^m\mid V_\sigma^{I_p})$。扭曲差在分歧处必须使用两组各自的不变空间，不能把它写成 $(1-\eta(p)^m)b_\rho(p,m)$。标准表示满足 $\rho\otimes\chi_K\simeq\rho$：其角色乘符号后不变，因为奇置换的标准迹为零。因此 $\rho\otimes\eta\simeq\rho\otimes\chi_5$，也包括分歧处。$\chi_5$ 在 $23$ 处无分歧且 $\chi_5(23)=-1$，于是

$$
\begin{aligned}
L_{23}(s,\rho\otimes\eta)&=(1+23^{-s})^{-1},\\
b_\rho(23,m)-b_{\rho\otimes\eta}(23,m)&=1-(-1)^m.
\end{aligned}
$$

$23$ 在模 $5$ 下的阶为 $4$，所以被选中的指数均满足 $4\mid m$，差仍为零。素数 $5$ 的全部幂则被进度条件排除；其原局部因子为 $(1-5^{-2s})^{-1}$，扭曲后因惯性无不变向量而为 $1$。这两处均已逐项处理，并未删除分歧贡献。

因此，对每个实数 $x\ge1$，全素数幂的精确比较为

$$
\begin{aligned}
\Delta_{\sigma,5}^{\eta}(x)
&=\sum_{\substack{p^m\le x,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \bigl(b_\sigma(p,m)-b_{\sigma\otimes\eta}(p,m)\bigr)\log p,\\
\Delta_{\rho,5}^{\eta}(x)&=0,\qquad
\Delta_{1\oplus\rho,5}^{\eta}(x)=\Delta_{1,5}^{\eta}(x).
\end{aligned}
$$

在 $23$ 处误用 $\eta(23)=0$ 的标量公式，会在标准分量中凭空留下 $\lfloor\log x/(4\log23)\rfloor\log23$；真实的标准扭曲差为零，而这个贡献确实存在于平凡分量。逐项消失也意味着：给两边乘相同的有限和权重，例如 $p^{-m}-x^{-1}$，仍看不见标准分量。这不是原 Dirichlet 余项的主项与归一化常数自动相同的声明。要让这种观测探测二面体因子，至少须排除 $M\subseteq K\mathbb Q(\zeta_q)$，再补上不抵消、素数误差与几何估计；仅让完整置换掩码非零还不够。

**四个扭曲的平均究竟保留哪些零点？** 上述逐项消失还可以在对数导数中精确看见。以下仍为手工推导（`ARGUED`）。取模 $5$ 的角色群 $\mathcal X_5=\{1,\nu,\chi_5,\bar\nu\}$，其中 $\nu(2)=i$、$\nu^2=\chi_5$。在表示的张量积中，每个角色均指其对应的原始 Galois 角色，乘积也先作原始化；特别地，$1$ 是平凡角色，保留素数 $5$ 的原始 Euler 因子。置

$$
\begin{aligned}
L_\lambda(s)&=L(s,\rho\otimes\lambda),\qquad
D_\lambda(s)=-\frac{L'_\lambda(s)}{L_\lambda(s)},\\
\mathcal P_{\sigma,5}(s)
&=\sum_{\substack{p,\ m\ge1\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
  \frac{b_\sigma(p,m)\log p}{p^{ms}}
  \qquad(\operatorname{Re}s>1).
\end{aligned}
$$

对 $p\ne5$，角色 $\lambda$ 未分歧，故其局部幂迹为 $\lambda(p)^m b_\rho(p,m)$；这也适用于 $p=23$ 的惯性不变线。角色正交性给出 $\frac14\sum_{\lambda\in\mathcal X_5}\lambda(p)^m=\mathbf1_{p^m\equiv1\ (\mathrm{mod}\ 5)}$。素数 $5$ 须单独处理：$\rho$ 在此未分歧且 Frobenius 为换位，所以 $L_{1,5}(s)=(1-5^{-2s})^{-1}$；其余三个角色在 $5$ 处分歧，使扭曲后的惯性不变空间为零。因此精确平均为

$$
\begin{aligned}
C_5(s)&=-\frac{L'_{1,5}(s)}{L_{1,5}(s)}
       =\frac{2\log5}{5^{2s}-1},\\
\mathcal P_{\rho,5}(s)
&=\frac14\left(\sum_{\lambda\in\mathcal X_5}D_\lambda(s)-C_5(s)\right).
\end{aligned}
$$

减去 $C_5/4$ 正好排除所有 $5$ 的幂，不能因 $5$ 不在该剩余类中就省略修正。素数 $23$ 则完整保留：其四个局部因子为 $(1-\lambda(3)23^{-s})^{-1}$，负对数导数的平均贡献为 $\log23/(23^{4s}-1)$，恰好选出指数 $4\mid m$。

现在令 $\widetilde D_\lambda$ 对应 $\rho\otimes\eta\otimes\lambda$。由 $\rho\otimes\chi_K\simeq\rho$ 与 $\eta=\chi_K\chi_5$，有 $\widetilde D_\lambda=D_{\chi_5\lambda}$。乘以 $\chi_5$ 置换 $\mathcal X_5$，并将恢复 $5$ 处局部因子的角色从 $\lambda=1$ 移到 $\lambda=\chi_5$；两个分歧角色相乘后，其原始乘积在 $5$ 处可以未分歧。两边平均须减去同一个 $C_5/4$，故

$$
\mathcal P_{\rho,5}(s)-\mathcal P_{\rho\otimes\eta,5}(s)
=\frac14\sum_{\lambda\in\mathcal X_5}
       \bigl(D_\lambda(s)-D_{\chi_5\lambda}(s)\bigr)=0.
$$

这个恒等式先在绝对收敛半平面成立，再由右侧给出亚纯延拓。它没有排除任何单个 $L_\lambda$ 的零点。事实上，由归纳不变性，$L_\lambda=L_K(s,\psi\cdot(\lambda\circ N_{K/\mathbb Q}))$。角色 $\psi$ 的阶为 $3$，而范数拉回角色的阶整除 $4$，故乘积非平凡；非平凡有限阶 Hecke 角色的 $L$ 函数全纯。对开临界带中的 $s_0$，令 $m_\lambda(s_0)\ge0$ 为 $L_\lambda$ 在此的零点重数，非零时取 $0$。局部分解 $L_\lambda(s)=(s-s_0)^{m_\lambda(s_0)}u_\lambda(s)$、$u_\lambda(s_0)\ne0$ 给出 $D_\lambda$ 的留数 $-m_\lambda(s_0)$；$C_5$ 在 $\operatorname{Re}s>0$ 全纯。因此

$$
\begin{aligned}
\operatorname*{Res}_{s=s_0}\mathcal P_{\rho,5}(s)
&=-\frac14\sum_{\lambda\in\mathcal X_5}m_\lambda(s_0),\\
\operatorname*{Res}_{s=s_0}
 \bigl(\mathcal P_{\rho,5}-\mathcal P_{\rho\otimes\eta,5}\bigr)
&=-\frac14\sum_{\lambda\in\mathcal X_5}
       \bigl(m_\lambda(s_0)-m_{\chi_5\lambda}(s_0)\bigr)=0.
\end{aligned}
$$

未作差的平均中，各零点重数同号相加，任一扭曲有零点便留下极点；有符号差却因角色置换将这些留数全部抵消。即使零点偏离临界线，后一恒等式仍成立，因而不能把这个恒零观测当作二面体 GRH 的零点排除估计。

**非盲的八重平均还需要什么非抵消条件？** 回到 $\eta_7=\chi_{-7}$ 与 $\rho_7=\rho\otimes\eta_7$，把上面的角色平均用于 $\Delta_7$，便能精确定位零点检测的剩余义务。以下仍为手工推导（`ARGUED`）。对 $e\in\{0,1\}$、$\lambda\in\mathcal X_5$，置

$$
L_{e,\lambda}(s)=L(s,\rho\otimes\eta_7^e\otimes\lambda),\qquad
D_{e,\lambda}(s)=-\frac{L'_{e,\lambda}(s)}{L_{e,\lambda}(s)}.
$$

仍将各角色乘积原始化。在 $5$ 处，$\eta_7(5)=-1$ 交换换位 Frobenius 的两个特征值，所以两组的 $\lambda=1$ 局部因子均为 $(1-5^{-2s})^{-1}$；其余三个 $\lambda$ 在 $5$ 处分歧，两组的惯性不变空间均为零。因而每一组都须减去同一个 $C_5/4$，对 $\operatorname{Re}s>1$ 有

$$
\mathcal P_{\rho\otimes\eta_7^e,5}(s)
=\frac14\left(\sum_{\lambda\in\mathcal X_5}D_{e,\lambda}(s)-C_5(s)\right).
$$

$7$ 处则不同。这里 $\lambda(7)=\lambda(2)$，而 $\eta_7$ 的非平凡惯性作用消去第二组的全部不变向量，故

$$
\begin{aligned}
L_{0,\lambda,7}(s)&=(1-\lambda(2)^2 7^{-2s})^{-1},\qquad
L_{1,\lambda,7}(s)=1,\\
C_7(s)&=\frac14\sum_{\lambda\in\mathcal X_5}
 \left(-\frac{L'_{0,\lambda,7}(s)}{L_{0,\lambda,7}(s)}\right)
 =\frac{2\log7}{7^{4s}-1}.
\end{aligned}
$$

最后一个等式选出 $4\mid m$ 的幂，每个幂迹为 $2$，与 $\Delta_7$ 中的取整项一致。在 $23$ 处，$\eta_7(23)=1$，两组的局部因子均为 $(1-\lambda(3)23^{-s})^{-1}$，逐项作差为零。于是保留全部原始局部因子的八重恒等式为

$$
\begin{aligned}
\mathcal D_7(s)&=\mathcal P_{\rho,5}(s)-\mathcal P_{\rho_7,5}(s)\\
&=\frac14\sum_{\lambda\in\mathcal X_5}
       \bigl(D_{0,\lambda}(s)-D_{1,\lambda}(s)\bigr)\\
&=\mathcal Q_7(s)+C_7(s),\\
\mathcal Q_7(s)&=
 \sum_{\substack{p,\ m\ge1,\ p\nmid805\\p^m\equiv1\ (\mathrm{mod}\ 5)}}
 \frac{(1-\eta_7(p)^m)b_\rho(p,m)\log p}{p^{ms}}
 \qquad(\operatorname{Re}s>1).
\end{aligned}
$$

$C_5/4$ 是两边相消的修正；$C_7$ 是真正保留下来的分歧贡献。若只研究未分歧的和 $\mathcal Q_7$，便必须从八重平均中减去 $C_7$。这些恒等式先在绝对收敛半平面成立，再由对数导数的有限和给出亚纯延拓。这两个修正均在 $\operatorname{Re}s>0$ 全纯，不能改变开临界带中的零点留数。

由 Hecke 归纳，$L_{e,\lambda}=L_K(s,\psi\cdot((\eta_7^e\lambda)\circ N_{K/\mathbb Q}))$；第二个角色的阶整除 $4$，不会抵消阶为 $3$ 的 $\psi$，所以八个函数均全纯。对 $0<\operatorname{Re}s_0<1$，令 $m_{e,\lambda}(s_0)$ 为零点重数，置

$$
\begin{aligned}
M_e(s_0)&=\sum_{\lambda\in\mathcal X_5}m_{e,\lambda}(s_0),\\
\operatorname*{Res}_{s=s_0}\mathcal D_7(s)
&=\operatorname*{Res}_{s=s_0}\mathcal Q_7(s)
 =-\frac{M_0(s_0)-M_1(s_0)}4.
\end{aligned}
$$

因此 $s_0$ 留下极点当且仅当两组的总重数不同；相等时所有简单极部相消。两组不能再由表示同构配对：在 $7$ 处，第一组各表示的惯性不变维数为 $2$，第二组均为 $0$。这种区别却不证明零点集合互不相交；上式中的抵消也不要求公共零点的角色指标相同。

即使独立证明 $\Delta_7(x)=O(\sqrt{x}\log^2x)$，分部求和也只使 $\mathcal D_7(s)=s\int_1^\infty\Delta_7(x)x^{-s-1}\,dx$ 在 $\operatorname{Re}s>1/2$ 全纯，从而迫使该区域的 $M_0=M_1$。要据此排除 $L_{0,1}=L(s,\rho)$ 的一个零点 $s_0$，还须证明 $M_0(s_0)\ne M_1(s_0)$；第二组在此全部非零是一个充分条件。[@thm-ou-appb-twist-polar-bridge] 的选择定理控制 Dirichlet 角色的二次扭曲；为这个二面体族构造同类的同时非零选择，还需要新的论证。

**更换辅助素数要支付多少导子？** 要避开一枚给定零点，可以让辅助二次角色变化，同时保留上述模 $5$ 的四角色平均。以下为手工推导（`ARGUED`）。取素数 $r\equiv7\pmod{40}$，令 $\eta_r=\chi_{-r}$、$\rho_r=\rho\otimes\eta_r$，并置

$$
L_{r,\lambda}(s)=L(s,\rho_r\otimes\lambda),\qquad
\lambda\in\mathcal X_5.
$$

这里 $-r$ 是基本判别式，$\eta_r$ 的本原导子恰为 $r$；$r\ne5,23$，且 $\eta_r(5)=-1$。$\mathbb Q(\sqrt{-r})$ 在 $r$ 处分歧，而 $KC$ 只可能在 $5,23$ 处分歧，故辅助域不包含于 $KC$，不会触发前面的恒盲判据。这个族的精确本原 Artin 导子为

$$
\begin{aligned}
\operatorname{cond}(\rho\otimes\lambda)
 &=23\cdot5^{2\mathbf1_{\lambda\ne1}},\\
\operatorname{cond}(\rho_r\otimes\lambda)
 &=23r^2\cdot5^{2\mathbf1_{\lambda\ne1}}
 =\begin{cases}23r^2,&\lambda=1,\\575r^2,&\lambda\ne1.\end{cases}
\end{aligned}
$$

逐处核对即可证明，而无需用表面 level 猜导子。所有有限分歧都温和，Artin 导子指数等于惯性不变空间的余维。在 $23$ 处，两个扭曲角色都未分歧，原有不变线保留，指数为 $1$。在 $r$ 处，$\rho\otimes\lambda$ 未分歧，非平凡的标量二次惯性使两个维度都失去不变向量，指数为 $2$。在 $5$ 处，$\lambda=1$ 时未分歧；其余三个本原角色均非平凡地作用于惯性，指数为 $2$。其余素数处指数为零。等价地，Hecke 角色 $\psi\cdot((\eta_r\lambda)\circ N_{K/\mathbb Q})$ 的有限导子理想为 $r\mathcal O_K$（$\lambda=1$）或 $5r\mathcal O_K$（$\lambda\ne1$）：在未分歧的局部扩张中剩余域范数满射，故这些温和角色不会在拉回后消失。两种理想的范数为 $r^2,25r^2$，再乘 $|D_K|=23$ 与上式一致。

原表示的复共轭有特征值 $1,-1$，有限阶 Dirichlet 扭曲至多交换二者。因此所有函数的无穷因子仍为 $\Gamma_{\mathbb C}(s)$；以高度 $T\ge1$ 计，解析导子的规模为 $\operatorname{cond}(\rho_r\otimes\lambda)(T+2)^2$。本原化也保留真实局部因子：在 $r$ 处 $L_{r,\lambda,r}=1$，在 $23$ 处为 $(1-\eta_r(23)\lambda(3)23^{-s})^{-1}$。后者与未扭曲因子未必逐项相同，但四角色平均只保留 $4\mid m$，此时 $\eta_r(23)^m=1$，两组的平均贡献仍完全相同。$5$ 处两组仍减去同一个 $C_5/4$；$r$ 处原表示的贡献仍留在差中，不能删去。

**从理想范数系数到二次大筛矩。** 在要求新的零点计数之前，先写清被平均的算术系数。以下是手工推导（`ARGUED`）。把 $\lambda^{\mathrm{prim}}$ 视为其本原导子上的 Dirichlet 角色，在与导子不互素的整数处取 $0$；特别地，$\lambda=1$ 时它在每个正整数处都是 $1$。由前面的理想级数与诱导恒等式，对 $\operatorname{Re}s>1$ 有

$$
\begin{aligned}
a_n&=\sum_{N\mathfrak a=n}\psi(\mathfrak a),\qquad |a_n|\le\tau(n),\\
L_{r,\lambda}(s)
 &=\sum_{0\ne\mathfrak a\subseteq\mathcal O_K}
 \frac{\psi(\mathfrak a)\eta_r(N\mathfrak a)
       \lambda^{\mathrm{prim}}(N\mathfrak a)}{(N\mathfrak a)^s}\\
 &=\sum_{n\ge1}\frac{a_n\eta_r(n)\lambda^{\mathrm{prim}}(n)}{n^s}.
\end{aligned}
$$

这里 $\tau(n)$ 是正因子数：范数为 $n$ 的理想数为 $\sum_{d\mid n}\chi_K(d)\le\tau(n)$，而 $|\psi(\mathfrak a)|=1$。这个公式保留本原局部因子。在 $r$ 处正次幂系数全为 $0$；在 $23$ 处则为 $[\eta_r(23)\lambda(3)]^k$。在 $5$ 处，$\lambda=1$ 保留 $a_{5^{2k}}=1$ 与 $a_{5^{2k+1}}=0$，其余三个角色使所有正次幂系数为 $0$。把 $\lambda=1$ 换成模 $5$ 的主角色会错误删掉前一组因子。

二次互反律给出 $\eta_r(n)=(n/r)$。给定 $X\ge2$ 与整数 $1\le N<X^2$，令 $\mathcal R_X$ 为 $X<r\le2X$ 中满足 $r\equiv7\pmod{40}$ 的素数。对不依赖 $r$ 的任意复系数 $c_{\lambda,n}$，先对每个平方自由正整数 $d$ 定义 $B_{\lambda,d}$，再对 $(d,10)=1$ 的这类 $d$ 定义 $\widehat B_{\lambda,d}$：

$$
\begin{aligned}
P_{r,\lambda}(t)&=\sum_{n\le N}c_{\lambda,n}\eta_r(n)n^{-it},\\
B_{\lambda,d}(t)&=\sum_{\substack{m\ge1\\dm^2\le N}}
                   c_{\lambda,dm^2}(dm^2)^{-it},\\
\widehat B_{\lambda,d}(t)
 &=B_{\lambda,d}(t)+B_{\lambda,2d}(t)
   -B_{\lambda,5d}(t)-B_{\lambda,10d}(t),\\
P_{r,\lambda}(t)&=
 \sum_{\substack{d\le N\text{ squarefree}\\(d,10)=1}}
       \widehat B_{\lambda,d}(t)\left(\frac d r\right).
\end{aligned}
$$

公式中的 squarefree 表示平方自由；越过支撑范围的 $B$ 取 $0$。证明先唯一写 $n=dm^2$；$m\le\sqrt N<X<r$ 使平方部分的角色值为 $1$。再用本族固定的 $(2/r)=1$、$(5/r)=-1$ 合并四种平方自由核。原始截断级数对应 $c_{\lambda,n}=a_n\lambda^{\mathrm{prim}}(n)n^{-u}$，其中 $u$ 为实数；平滑权或检测多项式须把各自系数完整放入 $c$。若 $N\ge X^2$，内和必须恢复 $r\nmid m$ 的限制，不能直接把依赖 $r$ 的系数交给同一个大筛公式。

因此平均值的精确形式与一个可用的经典上界为

$$
\begin{aligned}
K_X(d,e)&=\sum_{r\in\mathcal R_X}\left(\frac{de}{r}\right),\\
\mathcal M_X(T;N)&=\sum_{\lambda\in\mathcal X_5}
 \sum_{r\in\mathcal R_X}\int_{-T}^T|P_{r,\lambda}(t)|^2\,dt\\
 &=\sum_{\lambda\in\mathcal X_5}\int_{-T}^T
   \sum_{\substack{d,e\le N\text{ squarefree}\\(de,10)=1}}
   \widehat B_{\lambda,d}(t)\overline{\widehat B_{\lambda,e}(t)}
   K_X(d,e)\,dt\\
 &\ll_\varepsilon (XN)^\varepsilon(X+N)
   \sum_{\lambda\in\mathcal X_5}\int_{-T}^T
   \sum_{\substack{d\le N\text{ squarefree}\\(d,10)=1}}
     |\widehat B_{\lambda,d}(t)|^2\,dt.
\end{aligned}
$$

最后一行使用 Heath–Brown 的[实角色大筛定理 1，p. 237](https://doi.org/10.4064/aa-72-3-235-275)（文献结果，未在本书形式化）：对每个 $t,\lambda$，把外层扩大到 $2X$ 以下的正奇平方自由整数，再积分。隐常数只依赖 $\varepsilon>0$；这里没有额外声称更强的高度混合估计。右边保留了同一平方自由核内的交叉项，不能擅自换成 $\sum_n|c_{\lambda,n}|^2$。例如固定一个 $\lambda$，令 $N=M^2<X^2$，只在 $n=1^2,\ldots,M^2$ 取 $c_{\lambda,n}=1$；则每个 $r$ 的 $P_{r,\lambda}(0)=M$，平方为 $M^2$，而未合并系数的平方和仅为 $M$。平方因子的相干累加正是必须保留的代价。

**从倒数 Euler 系数到有限零点检测。** 大筛控制的是有限多项式；要让它看见零点，先用倒数系数消去短段，再把解析余项单独留下。以下为手工推导（`ARGUED`）。定义乘性函数 $\mu_g(1)=1$，其局部系数为

| 素数 | $\mu_g(p)$ | $\mu_g(p^2)$ | $\mu_g(p^k)$，$k\ge3$ |
| --- | --- | --- | --- |
| $p\ne23$ | $-a_p$ | $\chi_K(p)$ | $0$ |
| $p=23$ | $-1$ | $0$ | $0$ |

这是将每个局部因子取倒数所得：未分歧处为 $1-a_pp^{-s}+\chi_K(p)p^{-2s}$，$23$ 处则为 $1-23^{-s}$。因此 $|\mu_g(n)|\le\tau(n)$，且在 $\operatorname{Re}s>1$ 有 $L(s,g)^{-1}=\sum_n\mu_g(n)n^{-s}$。它并非只支撑在平方自由数上：$5$ 在 $K$ 中惯性，故 $\mu_g(25)=-1$。相反，$\mu_g(23^2)=0$，尽管 $a_{23^k}=1$。令

$$
\begin{aligned}
\xi_{r,\lambda}(n)&=\eta_r(n)\lambda^{\mathrm{prim}}(n),\\
M_{r,\lambda}(s;D)&=\sum_{d\le D}\frac{\mu_g(d)\xi_{r,\lambda}(d)}{d^s},\\
h_D(n)&=\sum_{\substack{d\mid n\\d\le D}}\mu_g(d)a_{n/d},\\
L_{r,\lambda}(s)M_{r,\lambda}(s;D)
 &=\sum_{n\ge1}\frac{h_D(n)\xi_{r,\lambda}(n)}{n^s}
 \qquad(\operatorname{Re}s>1).
\end{aligned}
$$

这里 $D\ge1$ 为整数。完全乘性使扭曲通过卷积，包括导子素数处的零值；全倒数的系数也恰为 $\mu_g(n)\xi_{r,\lambda}(n)$。在 $r$ 处所有正次幂项消失；在 $23$ 处一次项为 $-\eta_r(23)\lambda(3)$，高次项为零；在 $5$ 处 $\lambda=1$ 保留倒数因子 $1-5^{-2s}$，其余角色给出因子 $1$。全倒数乘积为 $1$，故

$$
h_D(1)=1,\qquad h_D(n)=0\ (2\le n\le D),\qquad
|h_D(n)|\le\sum_{d\mid n}\tau(d)\tau(n/d)=\tau_4(n),
$$

其中 $\tau_4(n)$ 计有序四元正整数乘积为 $n$ 的种数。这个短段消去是精确的，但绝对收敛域之外不能直接把无穷级数代入零点。

用平滑可明确补出这一步。设 $s_0=\beta+i\gamma$ 是 $L_{r,\lambda}$ 的零点，$1/2<\beta<1$，并取实数 $y\ge2$。在对辅助素数 $r$ 求平均时，$D,y$ 与下文的 $N$ 均固定。记 $\int_{(c)}$ 为沿 $\operatorname{Re}w=c$ 向上积分，则

$$
\begin{aligned}
I_{r,\lambda}(s_0;y,D)
 &=\frac1{2\pi i}\int_{(1/2-\beta)}
 L_{r,\lambda}(s_0+w)M_{r,\lambda}(s_0+w;D)
 \Gamma(w)y^w\,dw,\\
e^{-1/y}+\sum_{n>D}
 \frac{h_D(n)\xi_{r,\lambda}(n)e^{-n/y}}{n^{s_0}}
 &=I_{r,\lambda}(s_0;y,D).
\end{aligned}
$$

证明先在 $\operatorname{Re}w=2$ 用 [Mellin 反演](https://dlmf.nist.gov/2.5)逐项得到左边，再移线到 $1/2-\beta\in(-1/2,0)$。两线之间唯一可能的 Gamma 极点为 $w=0$，其留数是 $L_{r,\lambda}(s_0)M_{r,\lambda}(s_0;D)=0$。这里的 Hecke $L$ 函数整性及其在固定竖带内的多项式增长，结合 [Gamma 的竖向衰减](https://dlmf.nist.gov/5.11)，使水平边积分消失并保证竖线积分绝对收敛。这个论证只需零点至少一重。

截断误差也有显式预算。对整数 $N>D$，定义

$$
\begin{aligned}
E_{N,y}(\beta)&=\sum_{n>N}\tau_4(n)n^{-\beta}e^{-n/y}\\
 &\le\frac{16}{e^2}\zeta(2)^4y^2e^{-N/(2y)}.
\end{aligned}
$$

确实，先拆出 $e^{-N/(2y)}$，再用 $n^{-\beta}\le1$、$n^2e^{-n/(2y)}\le(4y/e)^2$ 及 $\sum_n\tau_4(n)n^{-2}=\zeta(2)^4$。所以若

$$
\begin{aligned}
|I_{r,\lambda}(s_0;y,D)|&\le\tfrac18,\qquad
E_{N,y}(\beta)\le\tfrac18,\\
\left|\sum_{D<n\le N}
 \frac{h_D(n)\xi_{r,\lambda}(n)e^{-n/y}}{n^{s_0}}\right|
 &\ge\tfrac14.
\end{aligned}
$$

最后一行由 $e^{-1/y}\ge1-1/y\ge1/2$ 与三角不等式推出。尾项条件的一个充分选择是 $N\ge2y\log(128\zeta(2)^4y^2)$。积分条件则可用本原函数方程与凸性界实现，但要把移线位置也纳入长度选择。

**移到临界线左侧能争取多少长度？** 以下仍为手工推导（`ARGUED`）。记 $q_{r,\lambda}=\operatorname{cond}(\rho_r\otimes\lambda)\le2300X^2$。经典 Hecke 函数方程是这里使用的文献输入，未在本书形式化；按 [LMFDB 的函数方程约定](https://www.lmfdb.org/knowledge/show/lfunction.functional_equation)，本族有

$$
\begin{aligned}
\Lambda_{r,\lambda}(s)
 &=q_{r,\lambda}^{s/2}\Gamma_{\mathbb C}(s)L_{r,\lambda}(s),\\
\Lambda_{r,\lambda}(s)
 &=\omega_{r,\lambda}\Lambda_{r,\bar\lambda}(1-s),
 \qquad |\omega_{r,\lambda}|=1.
\end{aligned}
$$

这里 $\rho$ 自对偶、$\eta_r$ 为实特征，故对偶族的指标是 $\bar\lambda$，导子及无穷因子均不变。在 $\operatorname{Re}s=1+2\varepsilon$，系数界给出 $|L(s)|\le\zeta(1+2\varepsilon)^2$；函数方程及 Gamma 比值的 Stirling 界给出另一边 $\operatorname{Re}s=-2\varepsilon$ 上的界 $\ll_\varepsilon[q_{r,\lambda}(2+|\operatorname{Im}s|)^2]^{1/2+2\varepsilon}$。固定竖带内的多项式增长允许用 Phragmén–Lindelöf 插值，得到下式。另一方面，把 $\tau(d)$ 展成约数对并用 $\sum_{b\le B}b^{-u}\le B^{1-u}/(1-u)$，可直接估计 mollifier。对 $0<u\le1/2$，两界为

$$
\begin{aligned}
|L_{r,\lambda}(u+it)|
 &\ll_\varepsilon
 [q_{r,\lambda}(2+|t|)^2]^{(1-u)/2+\varepsilon},\\
|M_{r,\lambda}(u+it;D)|
 &\le\sum_{d\le D}\tau(d)d^{-u}
 \le\frac{D^{1-u}(1+\log D)}{1-u}.
\end{aligned}
$$

固定 $1/2<\sigma<1$、$T\ge1$，并令 $\sigma\le\beta<1$、$|\gamma|\le T$。将积分再移到 $\operatorname{Re}w=u-\beta\in(-1,0)$ 不跨越任何 Gamma 极点，所以 $I_{r,\lambda}$ 的值不变。因 $u-\beta\in[u-1,u-\sigma]$ 与两端极点保持正距离，Gamma 的指数衰减给出对这些 $\beta,\gamma,r,\lambda$ 统一的估计

$$
\begin{aligned}
\mathcal C_X(T)&=2300X^2(T+2)^2,\\
I_{r,\lambda}(s_0;y,D)
 &=\frac1{2\pi i}\int_{(u-\beta)}
 L_{r,\lambda}(s_0+w)M_{r,\lambda}(s_0+w;D)
 \Gamma(w)y^w\,dw,\\
|I_{r,\lambda}(s_0;y,D)|
 &\ll_{\sigma,u,\varepsilon}
 \mathcal C_X(T)^{(1-u)/2+\varepsilon}
 D^{1-u}(1+\log D)y^{u-\sigma}.
\end{aligned}
$$

具体地，$2+|\gamma+v|\le(T+2)(1+|v|)$，而 $|\Gamma(u-\beta+iv)|(1+|v|)^{1-u+2\varepsilon}$ 的积分在所述闭实部区间上一致有界。常数依赖固定的 $\sigma,u,\varepsilon$；不主张令 $\sigma\downarrow1/2$ 或 $u\downarrow0$ 时仍一致。

取 $D=\lfloor X^a\rfloor$、$y=X^b$，其中 $0<a<b<2$，并将上述尾项充分下界向上取整作为 $N$。于是 $N\asymp_b X^b\log X<X^2$ 对足够大 $X$ 成立。固定 $T$ 并取足够小的 $\varepsilon>0$ 时，使积分也趋于零的充分参数窗是

$$
\begin{aligned}
(1-u)(1+a)&<b(\sigma-u),\\
|I_{r,\lambda}(s_0;y,D)|
 &\ll_{\sigma,u,T,\varepsilon}
 X^{(1-u)(1+a)-b(\sigma-u)+2\varepsilon}\log X.
\end{aligned}
$$

停在 $u=1/2$ 时，存在 $b<2$ 满足严格不等式的范围为 $\sigma>(3+a)/4$。继续左移则能覆盖每个固定的 $\sigma>1/2$：置 $\delta=\sigma-1/2\in(0,1/2)$，可显式选择

$$
\begin{aligned}
u=a&=\delta/2,\qquad b=2-\delta,\\
(1-u)(1+a)-b(\sigma-u)&=-\delta(2-\delta)/4,\\
0<\varepsilon&<\delta(2-\delta)/8.
\end{aligned}
$$

于是积分界为 $O_{\sigma,T,\varepsilon}(X^{-\delta(2-\delta)/4+2\varepsilon}\log X)=o(1)$，同时 $N<X^2$。对足够大 $X$，积分和尾项各不超过 $1/8$；$D,y,N$ 只依赖共同的 $X,\sigma,T$，不依赖 $r$ 或被检测的零点。这消除了逐点检测中的积分条件，尚未估计全族检测多项式的矩。

还须避免让系数随被检测零点的实部改变。固定 $1/2<\sigma\le\beta$，置 $\alpha=\beta-\sigma\ge0$，并定义

$$
\begin{aligned}
Q_{r,\lambda}(v,t)&=\sum_{D<n\le v}
 h_D(n)\lambda^{\mathrm{prim}}(n)n^{-\sigma}e^{-n/y}
 \eta_r(n)n^{-it},\\
\sum_{D<n\le N}\frac{h_D(n)\xi_{r,\lambda}(n)e^{-n/y}}{n^{s_0}}
 &=N^{-\alpha}Q_{r,\lambda}(N,\gamma)
   +\alpha\int_D^N Q_{r,\lambda}(v,\gamma)v^{-\alpha-1}\,dv.
\end{aligned}
$$

分部求和给出等式；右边非负权的总量为 $D^{-\alpha}\le1$。因此上述检测条件推出 $\max_{D\le v\le N}|Q_{r,\lambda}(v,\gamma)|\ge1/4$，其中系数 $h_D(n)\lambda^{\mathrm{prim}}(n)n^{-\sigma}e^{-n/y}$ 与 $r$ 无关，可进入前述平方类分组。代价是须控制部分和的最大值。该分组还要求完整检测长度 $N<X^2$，不能只检查 mollifier 的长度 $D$；若先将 $L$ 截到 $J$ 再与 $M$ 相乘，乘积的支撑上界为 $DJ$。

上述长度选择在每个固定条带与高度内给出统一的逐零点检测。最大部分和到积分矩的转换、平方类内交叉项的控制及多重零点的计数仍须证明，才能得到按重数的零密度界；不能把一次点值下界当成每重零点各贡献一次的积分下界。

**平方类能量怎样控制整个检测窗口？** 下面以手工推导（`ARGUED`）完成这些计数步骤，使用上面引用的 Heath–Brown 大筛。固定 $1/2<\sigma<1$、$T\ge1$ 与 $1\le D<N<X^2$。在壳层 $V<n\le\min\{2V,N\}$ 上置

$$
c_{\lambda,n}=h_D(n)\lambda^{\mathrm{prim}}(n)n^{-\sigma}e^{-n/y},\qquad
|c_{\lambda,n}|\ll_\varepsilon V^{-\sigma+\varepsilon}.
$$

最后一界由 $|h_D(n)|\le\tau_4(n)\ll_\varepsilon n^\varepsilon$ 得到，与 $D,y,r$ 无关。对壳层内任一区间 $J$，把系数限制到 $J$，记相应平方类和为 $B_{\lambda,d,J}$。保留同一平方类内的全部交叉项，直接数平方因子给出

$$
\begin{aligned}
|B_{\lambda,d,J}(t)|
 &\le\sum_{\substack{dm^2\in J}}|c_{\lambda,dm^2}|
 \ll_\varepsilon V^{-\sigma+\varepsilon}\sqrt{V/d},\\
\sum_{\substack{d\le2V\text{ squarefree}\\(d,10)=1}}
 |\widehat B_{\lambda,d,J}(t)|^2
 &\le4\sum_{\substack{d\le2V\text{ squarefree}}}|B_{\lambda,d,J}(t)|^2
 \ll_\varepsilon V^{1-2\sigma+\varepsilon}.
\end{aligned}
$$

这里把约数界中的任意小指数重新命名，吸收了 $\sum_{d\le2V}1/d\ll\log(2V)$。将系数换成 $c_{\lambda,n}\log n$ 时只多出对数因子。更关键的是，对壳层的任一不交区间划分，第二行左边再对各区间求和仍有同样的界：每个 $dm^2$ 只属于一个区间，且各区间绝对值和的平方之和至多为全壳层绝对值和的平方。不能先给每个区间同一个上界，再乘以区间个数。

这同时处理了两个最大值。二分壳层，任一前缀可写成每层至多一个区间之并；Cauchy 不等式只付出 $O(\log(2V))$。对每个区间的多项式 $F$，微积分基本定理与 Cauchy 不等式给出

$$
\sup_{|t|\le T}|F(t)|^2
 \le2\int_{-T-1}^{T+1}\bigl(|F(t)|^2+|F'(t)|^2\bigr)\,dt.
$$

例如在 $[t,t+1]$ 上积分 $F(t)=F(s)-\int_t^s F'(v)\,dv$ 即得此式。对 $F$ 和 $F'$ 分别应用大筛，并用不交划分的能量界对每层求和，再将壳层 $V=D,2D,4D,\ldots<N$ 合并，只损失可吸收到 $\varepsilon$ 中的对数因子。因此

$$
\begin{aligned}
\mathcal A_X(\sigma,T;D,N)
 &:=\sum_{r\in\mathcal R_X}\sum_{\lambda\in\mathcal X_5}
 \sup_{\substack{D\le v\le N\\|t|\le T}}|Q_{r,\lambda}(v,t)|^2\\
 &\ll_{\sigma,T,\varepsilon}(XN)^\varepsilon
 \sum_{V=D,2D,\ldots<N}(X+V)V^{1-2\sigma}\\
 &\ll_{\sigma,T,\varepsilon}(XN)^\varepsilon
 \bigl(XD^{1-2\sigma}+N^{2-2\sigma}\bigr).
\end{aligned}
$$

最后一步分别对递减的 $V^{1-2\sigma}$ 与递增的 $V^{2-2\sigma}$ 求几何和；这就是不能把全部壳层都付成 $X+N$ 的原因。本估计控制有限高度上的最大检测值，不把单个零点下界按重数重复累加。

**平均积分怎样放宽长度限制？** 逐参数要求 $I=o(1)$ 会把凸性损失带入检测长度。改为计数积分过大的参数，可以使用临界线二阶矩。以下仍为手工推导（`ARGUED`），不增加 Lean 验证结论。

写 $q=q_{r,\lambda}=c_\lambda r^2$，其中 $c_\lambda\in\{23,575\}$。在 $s=1/2+it$，由上述整函数的函数方程移动积分可得平滑近似函数方程（亦见 Iwaniec–Kowalski，[Analytic Number Theory, Proposition 5.3](https://doi.org/10.1090/coll/053)）：

$$
\begin{aligned}
V_s(x)&=\frac1{2\pi i}\int_{(2)}
 e^{w^2}\frac{\Gamma_{\mathbb C}(s+w)}{\Gamma_{\mathbb C}(s)}x^{-w}\frac{dw}{w},\\
L_{r,\lambda}(s)
 &=\sum_{n\ge1}\frac{a_n\xi_{r,\lambda}(n)}{n^s}V_s(n/\sqrt q)\\
 &\quad+\Omega_{r,\lambda}(t)
 \sum_{n\ge1}\frac{a_n\xi_{r,\bar\lambda}(n)}{n^{1-s}}V_{1-s}(n/\sqrt q),\\
\Omega_{r,\lambda}(t)
 &=\omega_{r,\lambda}q^{1/2-s}
 \frac{\Gamma_{\mathbb C}(1-s)}{\Gamma_{\mathbb C}(s)},
 \qquad |\Omega_{r,\lambda}(t)|=1.
\end{aligned}
$$

此处 $a_n$ 为实数。对任意固定 $C,A>0$ 与 $0<\eta<1$，当 $|t|\le C\log X$ 时，两和均可截到 $J=\lfloor X^{1+\eta}\rfloor<X^2$，误差为 $O_{A,C,\eta}(X^{-A})$。把 $V_s$ 的积分移至任意固定正实部可得大 $x$ 的任意幂衰减；移至 $-1/4$ 则越过 $w=0$，给出 $V_s(x)=1+O((1+|t|)^B x^{1/4})$。同样的移线给出 $|xV_s'(x)|\ll(1+|t|)^B\min\{x^{1/4},x^{-2}\}$，其中 $B$ 固定。因此权重关于 $x$ 的总变差至多为 $(1+|t|)$ 的固定幂，在所需高度只付对数因子。分部求和于是把依赖 $r$ 的权重移除，留下系数与 $r$ 无关的前缀和最大值；不能直接把原来的变权系数送进大筛。先将两个和分开估计，便无需控制随 $r$ 变化的根数。

在临界线，系数的绝对平方类能量满足

$$
\sum_{d\le J\text{ squarefree}}
 \left(\sum_{m\le\sqrt{J/d}}
 \frac{|a_{dm^2}|}{\sqrt d\,m}\right)^2
 \ll_\varepsilon J^\varepsilon.
$$

这是 $|a_n|\le\tau(n)\ll_\varepsilon n^\varepsilon$、调和和界及 $\sum_{d\le J}d^{-1}\ll\log(2J)$ 的直接结果；插入 $\log n$ 亦只付对数因子。绝对系数能量同时控制各层不交区间分割，故前述二分前缀法仍适用。对去掉权重的前缀多项式及其 $t$ 导数应用大筛，再用同一 Sobolev 不等式，得到

$$
\sum_{r\in\mathcal R_X}\sum_{\lambda\in\mathcal X_5}
 \sup_{|t|\le C\log X}|L_{r,\lambda}(1/2+it)|^2
 \ll_{C,\varepsilon}X^{1+\varepsilon}.
$$

具体地，先得到 $(XJ)^\varepsilon(X+J)$ 乘对数因子，再取足够小的 $\eta$ 与输入的 $\varepsilon$，重命名为上式的 $\varepsilon$。Sobolev 只对无权前缀使用，导数仅插入 $\log n$，不必求权重或 $\Omega$ 的导数。截断长度 $J<X^2$ 保证平方部分不被 $r$ 整除，原有平方类恒等式仍然精确；所有本原局部因子，包括 $23$ 处的因子，均保留在系数中。

现在将 $I(\beta+i\gamma;y,D)$ 理解为其竖线积分表达式，即使该点不是零点也有定义。对 $1\le D\le X$、$2\le y\le X^2$，有

$$
\begin{aligned}
\mathcal E_X(\sigma,T;y,D)
 &:=\sum_{r\in\mathcal R_X}\sum_{\lambda\in\mathcal X_5}
 \sup_{\substack{\sigma\le\beta<1\\|\gamma|\le T}}
 |I_{r,\lambda}(\beta+i\gamma;y,D)|^2\\
 &\ll_{\sigma,T,\varepsilon}X^{1+\varepsilon}D y^{1-2\sigma}.
\end{aligned}
$$

证明只需沿 $\operatorname{Re}w=1/2-\beta$：$|M(1/2+it;D)|\ll\sqrt D(1+\log D)$，而在 $\sigma\le\beta<1$ 上 $|\Gamma(1/2-\beta+iv)|$ 有统一可积的指数衰减包络。对 $|v|\le C\log X$，Cauchy 不等式和上式的 $L$ 最大值二阶矩给出所需界，且 $y^{1-2\beta}\le y^{1-2\sigma}$。尾部用凸性与 Gamma 指数衰减；取足够大的固定 $C$，可使它的总平方贡献为 $O(X^{-A}D y^{1-2\sigma})$。这控制矩形上的上确界，而不只控制某个预选零点。

**有限高度的选择需要什么计数界？** 固定 $1/2<\sigma<1$、$T\ge1$ 与 $X\ge2$，令

$$
\begin{aligned}
\mathcal R_X&=\{r:X<r\le2X,\ r\text{ prime},\ r\equiv7\pmod{40}\},\\
N_{r,\lambda}(\sigma,T)
 &=\sum_{\substack{L_{r,\lambda}(s)=0\\\sigma\le\operatorname{Re}s<1,\ |\operatorname{Im}s|\le T}}
      m_{r,\lambda}(s),\\
Z(X;\sigma,T)&=\sum_{r\in\mathcal R_X}\sum_{\lambda\in\mathcal X_5}
                         N_{r,\lambda}(\sigma,T).
\end{aligned}
$$

这些函数仍为整函数：范数拉回角色的阶整除 $4$，不能抵消三阶角色 $\psi$。上式按解析重数计数，每个有坏零点的辅助素数至少贡献 $1$；所以坏素数个数至多为 $Z(X;\sigma,T)$。由固定同余类的素数定理，$\#\mathcal R_X\sim X/(16\log X)$。因此有限尺度的充分条件与一种足够的渐近目标分别为

$$
\begin{aligned}
Z(X;\sigma,T)&<\#\mathcal R_X,\\
Z(X;\sigma,T)&=o_{\sigma,T}(X/\log X).
\end{aligned}
$$

第一行保证至少有一枚 $r$ 同时使全部四个函数在指定区域无零点；下面对每个固定 $\sigma>1/2$ 建立第二行。不能只说坏素数为 $o(X)$，因为候选素数本身也只有约 $X/\log X$ 枚。也不能混淆参数：在此族导子上限 $Y=2300X^2$ 下，形如 $O_{\sigma,T}(Y^\theta)$ 的界只有 $\theta<1/2$ 才自动给出所需节省；$\theta=1/2$ 还须另有足够的对数节省。

从检测到计数仍是手工推导（`ARGUED`）。记 $B_X(\sigma,T)$ 为至少一个 $L_{r,\lambda}$ 在指定区域有零点的 $r$ 的个数。只需使尾项预算统一不超过 $1/8$：若一个坏参数的积分上确界大于 $1/8$，它对 $\mathcal E_X$ 至少贡献 $1/64$；否则零点检测使它对 $\mathcal A_X$ 至少贡献 $1/16$。故 $B_X\le64\mathcal E_X+16\mathcal A_X$。重数可另用 Jensen 公式处理：以 $2$ 为圆心，取内半径 $R=T+3$、外半径 $2R$。Euler 乘积给出 $|L_{r,\lambda}(2)|\ge\zeta(2)^{-2}$；函数方程、凸性界及固定圆盘内的多项式增长给出外圆上 $\log|L_{r,\lambda}(s)|\ll_T\log X$。内圆包含所需矩形，Jensen 公式于是给出 $N_{r,\lambda}(\sigma,T)\ll_T\log X$，包括全部解析重数。因此

$$
\begin{aligned}
Z(X;\sigma,T)&\ll_T B_X(\sigma,T)\log X\\
 &\ll_{\sigma,T,\varepsilon}(XN)^\varepsilon
 \bigl(XD^{1-2\sigma}+N^{2-2\sigma}+XD y^{1-2\sigma}\bigr).
\end{aligned}
$$

这里再次重新命名任意小的 $\varepsilon$ 以吸收 $\log X$。置 $\delta=2\sigma-1\in(0,1)$，取

$$
\begin{aligned}
D&=\lfloor X^{\delta/2}\rfloor,\qquad y=X,\\
N&=\left\lceil2X\log(128\zeta(2)^4X^2)\right\rceil<X^2,\\
XD^{1-2\sigma}&\ll_\sigma X^{1-\delta^2/2},\\
N^{2-2\sigma}&\ll_\sigma X^{1-\delta}(\log X)^{1-\delta},\\
XD y^{1-2\sigma}&\le X^{1-\delta/2},\\
\kappa&=\delta^2/4>0,\\
Z(X;\sigma,T)&\ll_{\sigma,T}X^{1-\kappa}
 =o_{\sigma,T}(X/\log X).
\end{aligned}
$$

各长度与 $r$ 无关；$N$ 的选择保证尾项预算，且对足够大的 $X$ 满足全部长度约束。先取足够小的输入 $\varepsilon$ 吸收对数损失，即得最后一行。因此每个固定 $\sigma>1/2,T$ 都有同时无零点的四扭曲选择。作为比较，上文的移位逐点围道证明已覆盖每个固定的 $1/2<\sigma<1$，而平均积分预算去掉了将积分一致压到 $1/8$ 以下的要求。结论不提供全高度一致性，亦未建立同一参数的素数误差界。

对固定 $\sigma\in(1/2,1)$ 与 $T$ 下的平均估计（`ARGUED`），写 $D\asymp X^\beta$ 与 $y=X^\alpha$。三个幂指数 $1-\delta\beta$、$(1-\delta)\alpha$、$1+\beta-\delta\alpha$ 按权重 $1-\delta,\delta^2,\delta(1-\delta)$ 取平均，得 $1-\delta^2$。当 $\beta=\delta$、$\alpha=1+\delta$ 时三者相等。 [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

取 $D=\lfloor X^\delta\rfloor$、$y=X^{1+\delta}$ 和 $N=\lceil2y\log(128\zeta(2)^4y^2)\rceil$。对固定的 $0<\delta<1$，有 $D=o(N)$ 与 $N=o(X^2)$。上文的尾项界至多为 $1/(8e^2)$。 [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

因此对每个 $\eta>0$ 均有 $Z(X;\sigma,T)\ll_{\sigma,T,\eta}X^{1-\delta^2+\eta}$。此估计可得的节省指数上确界为 $\delta^2$，恰为 $\delta^2/4$ 的四倍。 [#3625](https://github.com/the-omega-institute/trureturing-books/issues/3625#issuecomment-7255233460)

记 $\delta=2\sigma-1$。取 $T=X^\theta$ 且 $0\le\theta<1$，在每个单位高度条带应用 Jensen 公式，再对各条带的探测器矩求和。Sobolev 积分区间的重叠次数有界。在 Mellin 余项中，近似函数方程在 $X^\varepsilon$ 损失内有效长度为 $XT$，按该尺度缩放后权重的总变差有界。取 $D\asymp X^\beta$ 与 $y=X^\alpha$，三个指数是 $1+\theta-\delta\beta$、$\theta+(1-\delta)\alpha$ 和 $1+2\theta+\beta-\delta\alpha$。最后一项来自逐高度二次特征大筛及其高度积分。 [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

在 $Z(X;\sigma,T)\ll_{\sigma,\theta,\varepsilon}X^{1-\kappa+\varepsilon}$ 中，由这三个指数得到的最优节省在 $\theta\le\min(\delta/(1-\delta),(1-\delta)/\delta)$ 时为 $\kappa=\delta^2-(1+\delta-\delta^2)\theta$。当 $\theta>\delta/(1-\delta)$ 时为 $\kappa=\delta-(2-\delta)\theta$，当 $\theta>(1-\delta)/\delta$ 时为 $\kappa=[2\delta^2-(1+2\delta)\theta]/(1+\delta)$。后两段的最优点分别落在 $\beta=0$ 和极限长度 $\alpha=2$ 的边界上。 [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

当 $0<\delta\le1/\sqrt2$ 且 $\theta<\delta^2/(1+\delta-\delta^2)$，或当 $1/\sqrt2\le\delta<1$ 且 $\theta<2\delta^2/(1+2\delta)$ 时，存在同一枚辅助素数使四个扭曲在 $\sigma\le\operatorname{Re}s<1$、$|\operatorname{Im}s|\le T=X^\theta$ 的矩形内同时无零点。另一个逐点围道条件的上限为 $\theta<\delta$。在所选素数处作留数比较仍需单独的素数误差估计（固定目标留数论断的量词仍如下文所述）。 [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

量词是先固定半带与高度，再选 $X,r$。给定假想零点 $s_0=\beta+i\gamma$、$1/2<\beta<1$，取 $1/2<\sigma\le\beta$、$T\ge\max\{1,|\gamma|\}$；若上述选择条件成立，则 $M_r(s_0)=\sum_\lambda m_{r,\lambda}(s_0)=0$，而 $L(s_0,\rho)=0$ 给出 $M_0(s_0)\ge1$。同样的角色平均于是给出

$$
\operatorname*{Res}_{s=s_0}
 \bigl(\mathcal P_{\rho,5}-\mathcal P_{\rho_r,5}\bigr)
 =-\frac{M_0(s_0)-M_r(s_0)}4
 =-\frac{M_0(s_0)}4\ne0.
$$

这说明怎样解除抵消，还没有排除零点：仍须对同一枚选中的 $r$ 建立使该差在 $\operatorname{Re}s>1/2$ 全纯的素数误差界，例如 $\Delta_r(x)=O_r(\sqrt{x}\log^2x)$，其中 $\Delta_r$ 由 $\Delta_7$ 的定义将 $\rho_7$ 换成 $\rho_r$ 得到。上述密度界已对每个固定 $\sigma>1/2,T$ 给出选择；它不要求一枚 $r$ 处理所有高度，也不给出 $\sigma\downarrow1/2$ 时的统一常数或有效最小 $r$。[后续算术测试](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-quadratic-averages)直接平均这组差值，检验素数误差是否随选择一起得到。

这个例子在三次 Dedekind、虚二次 Hecke、二维二面体 Artin 与权一模形式四种语言中指向同一个尚需零点控制的因子。在开临界带内两因子均全纯，故 $\zeta_F$ 的零点重数等于 $\zeta$ 与 $L_K(s,\psi)$ 的重数之和；已有 Dirichlet GRH 只控制前者。模形式的构造与上述恒等式并未解决这个新因子的 GRH，也不解决一般 Hecke/Dedekind/Artin GRH、零点单重性或独立人类证明问题。
