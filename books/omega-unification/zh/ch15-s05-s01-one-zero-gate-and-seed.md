# 同一个零点制备种子和门址

沿用[六素数门址与同向圆弧](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)。从 $0<\gamma\le T$ 的正零点纵坐标中，按解析重数等权抽取一枚。各键 $k$ 的相位是 $\{\gamma\log k/(2\pi)\}$。 保留原来的六个门址相位，再取复合键 $17\cdot29$、$19\cdot31$、$23\cdot37$ 的三个相位。用其小数部分给出 Hopf 种子的平方平面半径和两个角坐标。左乘固定旋子 $A$，取 $Ai\bar A=(i+j+k)/\sqrt3$，让两个坐标极纤维避开续接圆。九个坐标都来自同一次纵标抽样。应用[经典 RH 的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，一致 Landau 公式与 Erdős–Turán–Koksma 不等式给盒偏差 $D_T=O(1/\log T)$。各键的素因子支撑彼此不交，只有六条单素数坐标轴可产生素数幂主项。每个门址是有限个盒的并，概率为 $1/64+O(D_T)$。因此给定任一门址后，种子相对于 Haar 坐标仍有 $O(D_T)$ 的盒偏差。

当转角容差为 $\theta=2r$ 时，合格种子落在续接圆的半径 $r$ 圆管内。置 $h=D_T^{1/3}$，将两个相位坐标划成边长 $h$ 的方格。以方格中心半径 $r-Ch$ 与 $r+Ch$ 的径向截面夹住实际圆管。至多有 $O((r+h)/h^2)$ 个方格具有非空截面，每个截面只含有界个数的径向区间。两侧夹逼的 Haar 概率差为 $O((r+h)h)$，盒误差同阶。故“至少一门合格”和“选中的门合格”的误差都为 $O((r+h)h)$。后者在每个门址的 Haar 概率为 $\sin^2 r$。在前一事件中，若 $r\to0$ 且 $r^6\log T\to\infty$，这一制备仍保留 Haar 概率的交叠三次项。 [条件盒偏差与圆管概率迁移](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300244489)

## 六素数制备与门址观察的风险阶 {#ou-one-zero-address-rank-risk}

单侧门址只保留三个相位方向，双侧保留六个。在下面的制备中，前置 $L$ 标签相对各自完整基准的风险差分别为 $L^{-2/3}$ 与 $L^{-1/3}$ 阶；先看门址再编码时，编码对象缩成一个似然比，两者均为 $L^{-2}$ 阶。这里的 **MODEL / ARGUED** 指新增制备及其手工证明；算术输入沿用[经典 RH 冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)和 [C.1 的尖锐高度截断 Landau 估计](appendix-c.md#尖截断的陆道和)。零点给出相位向量。随机制备利用这些相位抽取符号组，由符号组确定因子门址及对应的门。

**制备与观察顺序。** 按 [§15.5.3 的门表](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)，固定素数顺序

$$
(p_1,\ldots,p_6)=(2,3,5;7,11,13),\qquad
u_j=\gamma\log p_j\bmod2\pi,\quad x_j=\cos u_j.
$$

取零点名册非空的截断 $T$。每次试验都独立地从 $0<\gamma\le T$ 按解析重数重新抽取纵坐标。在 $H_0$ 下，六个符号位独立且公平。在 $H_1$ 下，先均匀选一个位置 $j$，令该位的条件均值为 $a x_j$，其余五位独立公平，其中固定 $0<a<1$。因而对 $i=0,1$，

$$
P_i(s\mid u)=2^{-6}(1+i\beta s\cdot x),\qquad
\beta=a/6,\quad s\in\{-1,1\}^6.
$$

这里均值 $a x_j$ 对应正号概率 $(1+a x_j)/2$。记 $s=(A,B)$，左右各三位；正号的除数位是 $1$，负号是 $0$，地址为 $D(s)=\prod_{j=1}^6p_j^{(1+s_j)/2}\mid30030$。对应门仍是 $(1+A)q(1-B)/4$，其中三元符号向量视作纯虚四元数。右侧地址位是 $B$，右乘因子的虚部是 $-B$。

每次试验独立地以概率 $p_T$ 保留，保留与纵坐标、地址及假设无关。共做 $K_T$ 次，观察保留计数 $J_T\sim\operatorname{Bin}(K_T,p_T)$，置 $\lambda_T=K_Tp_T$。可见记录 $Y=f(s)$ 是门址的确定函数。前置编码用同一核 $Q(\ell\mid\gamma)$，后置编码用同一核 $Q(\ell\mid\gamma,Y)$，均有至多 $L$ 个标签；接收者总能看到 $(Y,\ell)$。编码核可随 $T,L$ 变化，但两假设相同，逐标记使用同一核并独立抽取私有随机数，不联合编码多个标记。所有风险均为等先验最优 Bayes 错误率。完整基准观察 $(\gamma,Y)$，使用完全相同的 $Y$、保留机制和计数。

在均匀的 64 个地址上，定义

$$
\pi_y=\Pr_{\rm unif}(Y=y),\qquad
b_y=\mathbb E_{\rm unif}[s\mid Y=y],\qquad
K=\sum_y\pi_y b_yb_y^\top.
$$

忽略空单元。给定相位，两假设的可见地址律分别为 $\pi_y$ 和 $\pi_y r_y(x)$，其中

$$
r_y(x)=1+\beta b_y\cdot x\in[1-a,1+a].
$$

**种子保真度决定保留了哪些方向。** 在种子 $1$，置 $h=d_H(A,B)$。门表给出的平方保真度是 $C=(1-h/2)^2$。其三类为 $h=0,2,\{1,3\}$，对应 $C=1,0,1/4$，均匀质量分别为 $1/8,3/8,1/2$。同时反转 $(A,B)\mapsto(-A,-B)$ 保持 $C$ 不变并使 $s$ 变号，所以 $b_C=0$。同一理由适用于精确 Hamming 距离或只看通行奇偶。它们单独出现时，连同完整纵坐标、任意标签、任意高度与试验次数，风险都精确为 $1/2$。

给定 $A$ 和精确的 $h$，每个右位的条件均值为 $(1-2h/3)A_k$：在三位中均匀翻转 $h$ 位即可。合并 $h=1,3$ 时，其权重为 $3:1$，均值为零。因此

$$
b_{A,C}=(A,\rho_C A),\qquad
(\rho_1,\rho_0,\rho_{1/4})=(1,-1/3,0),\qquad
\mathbb E\rho_C=0,\quad\mathbb E\rho_C^2=1/6.
$$

每个 $C$ 下 $A$ 仍均匀，故 $\mathbb E AA^\top=I_3$，从而全部矩阵项由下表给出。若只附加通行奇偶，右侧每位在偶类和奇类中均值都为零；它不改变单侧似然比，活跃秩仍为三。

| 可见记录 $Y$ | $b_y$ | $K$ | 活跃维数 $d$ | 前置指数 $q_{\rm pre}$ | 后置指数 $q_{\rm post}$ |
| --- | --- | --- | ---: | ---: | ---: |
| 左卦 $A$，或 $A$ 加通行奇偶 | $(A,0)$ | $\operatorname{diag}(I_3,0)$ | $3$ | $2/3$ | $2$ |
| 右卦 $B$，或 $B$ 加通行奇偶 | $(0,B)$ | $\operatorname{diag}(0,I_3)$ | $3$ | $2/3$ | $2$ |
| 双侧 $(A,B)$ | $(A,B)$ | $I_6$ | $6$ | $1/3$ | $2$ |
| 左卦加 $C$ | $(A,\rho_C A)$ | $\operatorname{diag}(I_3,I_3/6)$ | $6$ | $1/3$ | $2$ |
| 右卦加 $C$ | $(\rho_C B,B)$ | $\operatorname{diag}(I_3/6,I_3)$ | $6$ | $1/3$ | $2$ |

因此一侧加保真度虽仍容许另一侧的多个地址，却已恢复六维前置编码指数。秩来自条件均值的二阶矩，不来自可见地址数。

**风险定理（上述制备的手工证明）。** 对表中任一种记录，将 $K$ 限制在 $d$ 个活跃坐标上，它正定。记最优标签风险为 $R^o_{T,L}(Y)$，完整基准为 $G_T(Y)$，差为 $\Delta^o_{T,L}=R^o_{T,L}(Y)-G_T(Y)$，其中 $o=\mathrm{pre},\mathrm{post}$。相位改用独立 Haar 角、仍用同一实际计数 $J_T$ 时，差记为 $\Delta^o_{h,T,L}$。置

$$
q_{\rm pre}=2/d,\qquad q_{\rm post}=2,\qquad
\rho_T=C_0/\log T.
$$

对每个固定 $a\in(0,1)$ 和有限 $\Lambda$，存在正数 $c_a,C_a,C_{a,\Lambda},C_0$，对充分大 $T$、所有整数 $L\ge1$ 及 $\lambda_T\le\Lambda$，

$$
\begin{aligned}
c_a\Pr(J_T=2)L^{-q_o}
&\le\Delta^o_{h,T,L}\le C_{a,\Lambda}L^{-q_o},\\
\Pr(J_T=2)\bigl(c_aL^{-q_o}-C_a\rho_T^2\bigr)
&\le\Delta^o_{T,L}
\le C_{a,\Lambda}\bigl(L^{-q_o}+\rho_TL^{-q_o/2}\bigr).
\end{aligned}
$$

常数可依赖固定六素数和表中记录，不依赖编码核、$L,K_T,p_T$。若 $p_T\to0$ 且 $\lambda_T\to\lambda\in(0,\infty)$，则对固定 $L$，两种顺序的实际最优风险都收敛到对应的 Haar–Poisson 最优风险；极限风险差作为 $L$ 的函数为 $\Theta_{a,\lambda}(L^{-q_o})$。联合极限中，前置 $L\le c(\log T)^d$、后置 $L\le c\log T$ 均足以保持同一阶，$c>0$ 取得充分小。这是充分范围，并无必要性断言。

**证明的依赖次序。** 先用地址平均化识别活跃相位与非退化矩阵，再证明 Haar 似然密度、网格上界和两标记曲率下界，最后用 C.1 的有限频率盒及有界位移抖动迁回真实零点。下面用活跃余弦坐标证明 Haar 上界。

记 $X(u)$ 为活跃坐标上的余弦向量。在 $H_0$ 下 $Y$ 与相位独立。似然比只依赖活跃余弦和 $Y$，所以把纵坐标编码核对活跃相位条件平均，不改变任一假设下的输出律；前置核的平均与 $y$ 无关，后置则逐 $y$ 平均。完整纵坐标以及其余相位在给定活跃相位后也是辅助变量。这一约化在有限截断下同样成立，无须假设有限高度的各相位独立。

在 Haar 下，活跃余弦独立，密度为 $f(t)=1/(\pi\sqrt{1-t^2})$，$-1<t<1$。每个非零 $b_y$ 至少有三个绝对值为一的系数，且 $f\in L^{3/2}$。两次 Young 不等式先给 $f*f\in L^3$，再给 $f*f*f\in L^\infty$；其余独立的缩放 arcsine 项与概率测度卷积，保持有界性。相应和的密度在支撑内部任意紧区间上有正下界：对目标值 $t$，取各非零项为按其支撑半径比例分配的内部值，固定前面各项在小盒内，让末项补足；各密度在这些小区间上有正下界。用有限覆盖使下界在紧区间上一致。因此 $Z=\log r_Y(X)$ 在 $H_0$ 下具有有界的混合密度，并在零的某个邻域有正下界。因 $1-a>0$，对数和倒数的变量替换均有有界导数。任意 $m\ge1$ 个独立 $Z$ 的和，其密度上界不超过单标记的上界。

前置时，将活跃余弦立方体用 $n^d\le L$ 个盒均匀划分，取 $n=\lfloor L^{1/d}\rfloor$；后置时，将 $\log r_y$ 的有界公共值域划成 $L$ 段。用盒或区间代表值作似然检验，单标记对数误差至多 $C_a\delta$，其中前置 $\delta=L^{-1/d}$，后置 $\delta=L^{-1}$。当保留 $m$ 个标记时，代表检验与完整检验不同只能发生在 $|\sum Z_j|\le C_am\delta$。该带的 $H_0$ 概率至多 $C_am\delta$，而超额风险被积函数是 $|e^{\sum Z_j}-1|/2\le C_am\delta e^{C_am\delta}$。故条件风险差至多 $C_a^m m^2\delta^2$；$m=0$ 时差为零。不要求网格精确保留单标记检验。由

$$
\mathbb E e^{tJ_T}\le\exp\{\lambda_T(e^t-1)\},\qquad t\ge0,
$$

多项式乘指数的上界可一致求和，得到 Haar 上界。

两次保留读数使似然信息的损失产生二次风险代价。读门址前，矩阵 $K$ 将这个代价化为活跃余弦坐标中的平方误差。读门址后，只需比较一个似然比的平方误差。完整证明包括整个频率盒上的 Landau 估计及迁回有限零点表的有界位移论证。 [下界及有限高度比较](appendix-g-norm-five-zero-testing.md#ou-six-prime-address-cutoff-proof)

**有向 Hopf 记录及端点。** 在[双侧 Hopf cuts 证书](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts)中，取 $q=[1:2:3:4]$、单位极点 $n=(1,2,0)/\sqrt5$，并读出 $g n\bar g/\|g\|^2$，其中 $g=(1+A)q(1-B)/4$。证书对全部 2016 对地址作精确整数比较：64 个有向记录互异，最小平方弦距为 $2/375$。因此它与双侧地址可相互确定，本定理的双侧风险阶原样适用。记理想向量为 $y_s$；若另行指定报告 $z$ 满足欧氏弦误差 $\|z-y_s\|\le\varepsilon$，最近理想向量解码在 $\varepsilon<\sqrt{2/375}/2$ 时逐次正确，因为任意两个理想向量的距离严格大于 $2\varepsilon$。这是该误差方案下的有限码几何结论。

这里的比较始终是带相同可见记录的 Bayes 实验，不借用原始 norm-five 报告的保证，也不由数学记录推出物理仪器的实现。$a=0$ 或完全不保留时，风险精确为 $1/2$；$\lambda_T\to0$ 时也趋于 $1/2$。定理固定 $0<a<1$，其常数不要求在 $a\downarrow0$ 或 $a\uparrow1$ 时一致；$a=1$ 的零似然端点不在此证明范围。固定有限 $T$ 时，只要标签足以记录全部不同纵坐标，差即为零，因此不能把联合范围外的 $L\to\infty$ 写成统一正下界。该随机制备也没有声称适用于任意确定性原生抽样。

## 通常沿用原生门址时的混合制备 {#ou-one-zero-native-random-mixture}

**MODEL / ARGUED** 现在让每个标记新取的独立隐藏硬币在原生确定选择器与上述仿射随机制备之间选择；两假设使用相同的硬币法则。每次试验以概率 $1-t$ 在两假设下都取 $s_0=\operatorname{sign}x$，以概率 $t$ 使用上述 $P_i(s\mid u)$，其中零坐标取正号。六素数、字面门符号、独立试验、公共逐标记编码核和计数机制不变。一次实验固定精确左三元组、右三元组或双侧符号记录 $Y$，完整基准仍观察相同的 $(\gamma,Y)$。

在 $t=0$，两种编码顺序可精确相互模拟，所有标签预算和计数下风险均为 $1/2$。在每个固定 $t>0$，正率 Haar–Poisson 实验仍有前置单侧 $L^{-2/3}$、双侧 $L^{-1/3}$ 与后置 $L^{-2}$ 的尖锐指数。在这一正率实验中，对所有 $0<t\le1$ 一致的平方系数需要先保留一标记最优判别。前置最小预算为单侧 $14$、双侧 $94572$，后置为 $2$。在各自门槛以上，

$$
\Delta^o_{h,L}(t)=\Theta_{a,d,\lambda}(t^2L^{-q_o}),
\qquad q_{\rm pre}=2/d,\quad q_{\rm post}=2,
\quad 0<\lambda<\infty.
$$

固定预算低于门槛时，$t\downarrow0$ 的风险差为 $\Theta(t)$。两标记中，第一非匹配地址的质量和第二标记提供的判别曲率各贡献一个 $t$，给出平方系数。有限高度保留一致上下界及原有充分标签增长范围。完整实验、门槛证明、上下界和有界抖动转移见[附录 G 的混合制备分析](appendix-g-native-random-mixture.md#ou-native-random-mixture)。已证可逆的有向 Hopf 双侧记录同样适用。

**一侧连同种子保真度。** 若可见记录改为 $Y=(A,C)$，$C=(1-d_H(A,B)/2)^2$，仍以相同 $Y$ 的完整 $(\gamma,Y)$ 为基准，则原生匹配得分可能为负。具体地，在 $x=(e,e,e,9/10,-e,-e)$ 且 $0<e<1$ 时，原生单元恒为 $((+,+,+),0)$，其得分是 $\beta(11e/3-3/10)$，在 $e=9/110$ 穿过零。这个有符号的原生方向改变了混合比例系数。固定 $0<a<1$ 和任意正率 Poisson 计数，对所有 $0<t\le1$、整数 $L\ge1$ 一致有

$$
\begin{aligned}
\Delta^{\rm post}_{h,L}(t)&=\Theta_{a,\lambda}(tL^{-2}),\\
\Delta^{\rm pre}_{h,L}(t)&=\Theta_{a,\lambda}
\bigl(\max\{tL^{-2},t^{11/6}L^{-1/3}\}\bigr).
\end{aligned}
$$

两项在 $L\asymp t^{-1/2}$ 交叉。两标记损失在原生方向的平方误差权重为 $t$，在其余五个方向为 $t^2$，所得六维失真矩阵的行列式为 $\Theta(t^{11})$。先看 $Y$ 后只需编码一个标量。右侧连同 $C$ 的记录有相同结论，$t=0$ 时风险差精确为零。[附录 G 的保真度混合证明](appendix-g-native-random-mixture.md#ou-native-mixture-fidelity)给出构造性上界、含实际 $\Pr(J=2)$ 的下界及全部依赖。它还对均值有界的独立 Binomial 或 Poisson 计数给出有限高度估计。若两标记质量有正下界，后置 $L\le c\log T$、前置 $L\le c\max\{\log T,t^{5/2}(\log T)^6\}$ 是保留同阶的充分范围。新增结论为本制备模型内的书面证明，算术部分沿用前述冻结 RH 与 Landau 输入。

**任意门址粗化的分界。** 对任意 $Y=f(s)$，在均匀地址上取 $b_y=\mathbb E[s\mid y]$。原生得分 $\beta b_{f(\operatorname{sign}x)}\cdot x$ 在整个余弦立方体非负，当且仅当每个纤维内的每一坐标固定为一个符号或正负恰好各半。不平衡而又变化的坐标允许少数符号的幅度压过其余坐标，产生负原生方向。同一纤维也有正原生小盒。在 Haar 相位和满足 $\Pr(J=2)>0$ 的固定计数律下，这给两种顺序真正的固定预算 $\Theta_L(t)$ 损失，保留一标记符号也不能消去它。

满足非负判据且划分非盲时，令 $V=\operatorname{span}\{b_y\}$、$d=\dim V\ge1$。对任意相位法则，前置预算 $L\ge N(f)$、后置预算 $L\ge2$ 时都有 $O(t^2)$ 上界，其中 $N(f)$ 是 $V$ 中非零行超平面的开腔室数；这正是各自的精确符号门槛。在这些预算下，除精确单比特外，正率 Haar–Poisson 的尖锐阶为前置 $t^2L^{-2/d}$、后置 $t^2L^{-2}$。精确单比特 $f(s)=s_1$ 则两种顺序均为 $\Theta(t^3L^{-2})$，$L\ge2$。它与 $f(s)=(s_1,s_2s_3)$ 具有同一个 $K=e_1e_1^\top$，但后者有正非匹配记录，因而恢复平方系数。仅看奇偶 $s_2s_3$ 完全盲化，$d=0$ 且所有风险差为零。[附录 G 的全划分分类](appendix-g-native-random-mixture.md#ou-native-mixture-partitions)给出精确腔室门槛、有符号类联合阶、依概率分箱证明和有限高度范围。那里逐项保留实际计数因子，不要求全局得分密度有界。

**两个整除标志合读。** 单位种子的模四通行标志单独盲化，但可与同一六素数地址上的固定背景单指令 $[1/D(s)]$ 资格合读。背景 $n=13$ 恰缺其余五枚素数：资格单独只读出五个缺失相位的合方向，合读则再显露素数 $13$ 的方向，秩由一升为二。恰缺一枚素数时，秩仍为一，原生混合风险却从单比特的 $t^3L^{-2}$ 变为联合记录的 $t^2L^{-2}$，$L\ge2$。[附录 G 的整除标志分类](appendix-g-native-random-mixture.md#ou-native-mixture-divisibility-flags)给出全部缺失情形的守卫语义、纤维、得分、符号预算和有限高度条件；各实验均使用自身相同记录的完整基准。

固定非自适应资格列表读取同一完整门址时，多素数探针不能降低最坏纠错预算。允许至多 $e$ 次翻转与 $f$ 个标记擦除，令 $q=2e+f+1=2h+o$、$o\in\{0,1\}$，无奇偶需 $6q$ 次标量读数，额外可靠奇偶使之降为 $6h+5o$ 次，可损坏奇偶也按次计费时最优普通总数为 $7h+6o$。[附录 G 的尖锐读数预算](appendix-g-native-random-mixture.md#ou-native-mixture-probe-budget)证明混合翻转与擦除的全部边界，并给出具体背景整数及只保留解码地址时的原风险比较转移。

根据此前回复自适应选择查询时，无奇偶的精确预算为 $7e+6+f$，额外可靠奇偶的两类各为 $6e+5+f$。可选且可损坏的普通模四读数也逐次计费时，最优总数仍为 $7e+6+f$。[附录 G 的自适应读数证明](appendix-g-native-random-mixture.md#ou-native-mixture-adaptive-probe-budget)给出达到预算的策略与固定真地址的对抗下界，并保留解码后的原相位风险比较。

## 同一零点制备的一次与两次正交更新 {#ou-one-zero-native-axis-ticks}

`MODEL` 固定非零整数四元数的射线 $[q]$。采用 12 位小端门表，依次以四组三位分别控制左第一拍、左第二拍、右第一拍、右第二拍，置位表示负号。只用原生双拍门址 $450,452,449$，它们的右因子是实单位射线，左因子依次是 $i,j,k$ 的射线。每次更新都把选中的坐标单位乘在当前代表元左边。用一个正零点的素数 2 相位 $x=\{\gamma\log 2/(2\pi)\}$ 制备整条轨迹。将圆分为六个等长半开区间，依字典序选定不同轴的有序对 $(a,b)$。此后每个区间的前一份比例 $r$ 选回上上拍用过的轴，后一份比例 $1-r$ 选第三轴，并在所得子区间继续。均匀相位给出独立的回返决策，其中 $0\le r\le1$。[双侧门址编码](https://github.com/the-omega-institute/trureturing-experiments/blob/97258fb7332f8ea9608dfd5c3cd873b54fefa52e/experiments/ch39-omega-research/replay/native-axis-order/even-depth-frame-harmonics.py)[门址、条件区间和乘法约定](https://github.com/the-omega-institute/trureturing-experiments/blob/97258fb7332f8ea9608dfd5c3cd873b54fefa52e/experiments/ch39-omega-research/replay/native-axis-order/phase-word-horizon.md)

`ARGUED / CERT` 一次更新读到 $[a q]$，两次更新读到 $[b a q]$。后者是第三轴作用后的射线，因为不同坐标单位的乘积在忽略正负号后是余下的坐标单位。因此，只读末端时，两种深度在均匀相位上都给三条射线各 $1/3$ 的概率。对一条实际轨迹，前三条射线两两正交当且仅当前两轴不同；前四条还要求第三次用轴等于第一轴。这两个判据对任意非零整数起点成立，因为共同右乘 $q$ 将所有点积乘以 $q\cdot q$。外部重放使用 trureturing 提交 `3c2b40898227cb21e1bb59aaa3060dec83c488d8` 的严格 OmegaInit 与 OmegaMath 源码，数学导入以 `OmegaNativeAxisTriples`、`OmegaMath.Ternion.Heap.Core` 为根。受检的五条声明是有限表判据 `threeCriterion`、`fourCriterion`，适用于非零起点的 `threeSuccessive`、`fourSuccessive`，以及 `Omega.Ternion.triad_left_absorption`。五个根可达的 286 个声明在新内核中重放，公理数为零。对非零整数四元数 $x$ 和 $z$，[冻结的左吸收定理](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption)给出 $(x\bar x)z$ 与 $z$ 之间的有符号有理比例关系。由四元数范数恒等式，比例因子为正整数 $x\cdot x$。所钉提交 `5248a0acf8a75fe41db19b14917971dac22f1322` 中的 D5 冻结记录给出官方 Lean（`Init`）和严格 `OmegaInit` 双端编译及声明接口对照的结果。冻结记录中该声明的命题类型地址相同，分端测得的公理集为官方端 `[propext]`、严格端 `[]`。[冻结声明](https://github.com/the-omega-institute/trureturing/blob/5248a0acf8a75fe41db19b14917971dac22f1322/Golden/Frozen/state/D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lean.json) · [双端编译流程](https://github.com/the-omega-institute/trureturing/blob/5248a0acf8a75fe41db19b14917971dac22f1322/src/D5Checks/portable.py) · [有限判据与推广](https://github.com/the-omega-institute/trureturing-experiments/blob/c3dfb5d60a96728381231d39b8177847c598981e/experiments/ch39-omega-research/replay/native-axis-order/OmegaNativeAxisTriples.lean) · [三元吸收定理](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Ternion/Heap/Core.lean)。[严格证明及从源码重放](https://github.com/the-omega-institute/trureturing-experiments/blob/c3dfb5d60a96728381231d39b8177847c598981e/experiments/ch39-omega-research/replay/native-axis-order/strict-native-axis.md)

`CERT` 在前 384 个正零点上，一次和两次更新对 $(i,j,k)$ 的末端计数分别是 $(118,148,118)$ 与 $(120,143,121)$。它们的总变差为 $5/384$。若要求在同一输入逐点一致，可固定第一次观察的相位，只对第二次使用共同变换 $x\mapsto\varepsilon x+\theta$，其中 $\varepsilon\in\{-1,1\}$。在六区间的原排列上，即使允许再固定地重命名三条射线，均匀相位的最大吻合比例仍只有 $1/2$。一次更新的标签是三个相邻相同对，而两次更新的相邻标签始终不同。对齐的六个旋转最多匹配三格，中间相移给相邻两个对齐值的线性插值。对同一批 384 个零点，枚举全部变化点得到最大吻合数 220。按原标签相移 $22095/32768$ 圈即可达到。[相移证明与区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/4178f58a19cef31ef3aadbcda250c274f0f4ae0c/experiments/ch39-omega-research/replay/native-axis-order/rigid-endpoint-angles.md)

`ARGUED` 再观察整段时钟记录。设 $A_j$ 为单步用轴，将两步的射影乘积记为 $C_j=A_{2j-1}\oplus A_{2j}$，其中 $\oplus$ 是四条坐标射线的克莱因四元群运算。比较两种时钟各自记录的前 $m$ 个增量。$r=0$ 时，细记录按 $(a,b,c)$ 循环，粗记录按 $(c,b,a)$ 循环，均匀初始轴对使任意长度的记录同分布。$r>0$ 时，粗记录一次重复上一增量的概率为 $r^2$，细记录的相邻增量总不相同。在罕见回返尺度 $r\to0$、$mr\to\lambda>0$ 上，相邻重复的概率趋零，三项中首末相同且中间不同的情形仍以不趋零的概率出现。当 $r\to0$ 且 $mr\to\lambda<\infty$ 时，完整记录的总变差趋向 $\|\operatorname{Pois}(\lambda)-\operatorname{Pois}(2\lambda)\|_{\mathrm{TV}}$。这是因为粗记录可耦合到回返概率 $2r-r^2$ 的单步过程；当 $m\ge2$ 时，细记录和辅助记录的回返计数分别服从 $\operatorname{Bin}(m-2,r)$ 和 $\operatorname{Bin}(m-2,2r-r^2)$。完整记录距离与这两个二项分布之间的距离之差至多为 $(7m-13)r^2$，其中 $m\ge2$。在 $mr\to\infty$ 时，记录距离趋向 1。粗记录的每个增量包含两次选定的坐标更新，共四拍原生双侧门操作。[完整轨迹的耦合与有限算例](https://github.com/the-omega-institute/trureturing-experiments/blob/b3129a201144976bb4c7156e0ded26a6da74418a/experiments/ch39-omega-research/replay/native-axis-order/time-decimation.md)

对实际零点样本，沿用本节的临界线输入和显式公式，素数 2 相位的圆周区间差异度为 $O(1/\log T)$。取 $T\to\infty$、$0<r=r_T\to0$，两种时钟各比较 $m=m_T$ 个增量。若 $\log(1/r)=o(\log\log T)$，上述临界极限和趋于 1 的极限也适用于实际样本。对前者，先从制备出的细轴序列中保留回返次数至多为 $K$ 的序列。当 $m=1$ 时，两种观测都由初始区间决定。在 Haar 相位下，两者均匀分布于三条轴。记素数 2 相位的圆周区间差异度为 $D_T$，六个初始区间的经验分布与均匀分布的总变差至多为 $3D_T$，两种观测的经验分布之间的总变差因此至多为 $6D_T$。当 $m\ge2$ 时，长度为 $m$ 和 $2m$ 的轴序列分别需要 $m-2$ 和 $2m-2$ 次决策。每个保留的序列占据一个区间。对这些区间的误差求和，并用 Haar 分布下对应的二项分布上尾控制其余序列的样本概率缺额。第二种时钟将长度为 $2m$ 的序列按相邻两项依次配对相乘。这一映射作用于实际样本分布和 Haar 分布，不会增大两者的总变差。先令 $T\to\infty$，再令 $K\to\infty$。后者先限制到有限临界参数的前缀再取极限。这里每一条记录始终由同一个零点制备。[随高度增长的记录与所需条件](https://github.com/the-omega-institute/trureturing-experiments/blob/2ba228875a8b5ecd17f3e1a711a8d6dca0d2ef1b/experiments/ch39-omega-research/replay/native-axis-order/rare-phase-resolution.md)

## 时钟加倍后的预测记忆 {#ou-one-zero-axis-predictive-memory}

`ARGUED` 单拍末端都均匀，并不保证用观测历史预测下一拍时仍然等价。沿用[原生轴时钟](#ou-one-zero-native-axis-ticks)的六格字典序制备、固定回返概率和两步射影乘积。在均匀相位下，细记录有有限 Markov 阶，而每个严格介于零与一之间的回返概率都使粗记录没有有限 Markov 阶。这里，阶为 $k$ 指任意正概率有限历史的下一标签条件律，在历史长度至少为 $k$ 时只由最后 $k$ 个标签决定。记细、粗记录的最小阶为 $m_A,m_C$，不存在有限阶时记为无穷。记 $h_C$ 为生成粗记录所需的最少隐藏状态数，允许标签附在隐藏状态的转移上，即边发射隐藏 Markov 模型。精确分类为

$$
\begin{array}{c|c|c|c}
r&m_A&m_C&h_C\\ \hline
0&2&2&6\\
1/2&1&\infty&3\\
0<r<1,\ r\ne1/2&2&\infty&6\\
1&2&1&3
\end{array}
$$

这两种原生记录在所有有限长度上同分布，当且仅当 $r=0$。内点的差别还强于任意一个固定阶的失效：有限历史可给出无穷多个不同的下一标签条件律。下面给出这些结论的书面证明，再将其中一个可观测差值迁回有限高度零点样本。

置 $s=1-r$，以连续两个细轴及其第三轴为隐藏状态：

$$
X_n=(A_n,A_{n+1},A_n\oplus A_{n+1})=(a,b,c),\qquad
P((a,b,c),(b,a,c))=r,\quad
P((a,b,c),(b,c,a))=s.
$$

两种细转移各自置换六个不同轴三元组，所以六个初始格给出的均匀分布 $\pi=(1,1,1,1,1,1)/6$ 平稳。粗标签是 $X_{2j-1}$ 的第三坐标，隐藏转移矩阵为 $T=P^2$。将回返与选第三轴分别记为 $\mathrm R$ 与 $\mathrm T$ 时，两次决策的表为

$$
\begin{array}{c|cccc}
&RR&RT&TR&TT\\ \hline
X'&(a,b,c)&(a,c,b)&(c,b,a)&(c,a,b)\\
T(X,X')&r^2&rs&rs&s^2
\end{array}
$$

因此，在隐藏状态 $(a,b,c)$，下一粗标签为 $a,b,c$ 的概率依次是 $rs,s,r^2$。细记录的下一轴则以概率 $r$ 回到倒数第二轴，以概率 $s$ 取第三轴。两轴历史 $ab$ 与 $cb$ 对下一轴为 $a$ 的预测分别为 $r$ 与 $s$，所以 $r\ne1/2$ 时最小阶为二。在 $r=1/2$，给定当前轴，下一轴在其余两轴上等概率，与更早历史无关，最小阶为一；禁止相邻相同排除了零阶。

### 相同后缀仍保留可观测差值

固定 $0<r<1$、互异标签 $x,y,z$ 和整数 $k\ge1$。看到 $xz$ 后，最后隐藏状态 $(x,y,z),(y,x,z)$ 的未归一化权重为 $(s,rs)/6$。第一项来自 $TT$ 与 $TR$，质量为 $(s^2+rs)/6$；第二项来自 $RT$。粗标签保持不变只能经过 $RR$，它不改变隐藏状态，故每次保持只把两权重同乘 $r^2$。于是两段历史的质量相同，且

$$
\begin{aligned}
\mu_k
&=\Pr(C_1\cdots C_{k+1}=xz^k)
=\Pr(C_1\cdots C_{k+1}=yz^k)
=\frac{(1-r^2)r^{2k-2}}6,\\
\Pr(C_{k+2}=x\mid C_1\cdots C_{k+1}=xz^k)
&=\frac{2rs}{1+r},\\
\Pr(C_{k+2}=x\mid C_1\cdots C_{k+1}=yz^k)
&=\frac{s(1+r^2)}{1+r},\\
\delta&=\frac{s(1+r^2)-2rs}{1+r}=\frac{s^3}{1+r}>0.
\end{aligned}
$$

两段历史有同一个长为 $k$ 的后缀，质量均为正，预测却相差 $\delta$。这排除了每个有限 Markov 阶。在公平点 $r=1/2$，这给出直接的有限检验：两个预测分别为 $1/3$ 与 $5/12$，差为 $1/12$，对每个 $k\ge1$ 都成立。

要看见无穷多个预测，改取在两个固定标签间交替、长度为 $n+2$ 的历史。令 $p_n$ 为最后隐藏三元组的第一坐标等于倒数第二个可见标签的后验概率。前两个标签给出 $p_0=1/(1+r)$。再交替一次时，上表给出

$$
\begin{aligned}
p_{n+1}&=\frac{rp_n+s(1-p_n)}{r+s(1-p_n)},\\
\frac{p_{n+1}}{1-p_{n+1}}
&=\frac{p_n}{1-p_n}+\frac{s}{r},\qquad
p_n=\frac{1+ns}{1+r+ns}.
\end{aligned}
$$

下一标签回到倒数第二标签的概率为 $s(1-sp_n)$。固定 $n$ 的奇偶性就固定了最后两个标签，而 $p_n$ 严格递增，所以这些下一标签条件律互异。

端点直接由转移表得到。在 $r=0$，粗记录均匀混合两个方向的三周期；最后两标签决定方向，一个标签不能决定方向，故最小阶为二。细记录也是同一个均匀有向周期混合，因而两种记录在所有有限长度上同分布。在 $r=1$，粗记录是均匀抽取一个标签后恒定，最小阶为一。对每个 $r>0$，粗记录连续两标签相同的概率为 $r^2$，细记录则为零，故两拍记录已足以区分两种时钟。

### 隐藏状态数的尖锐下界

对有限标签词 $u,v$，包括空词，定义词概率矩阵 $H(u,v)=\Pr(C_1\cdots C_{|uv|}=uv)$。它的秩指所有有限子矩阵秩的上确界。若一个边发射模型有 $n$ 个状态、初始行向量 $\alpha$ 和逐标签非负矩阵 $E_c$，则 $H(u,v)=\alpha E_uE_v\mathbf1$，其中空词对应单位矩阵，故 $\operatorname{rank}H\le n$。

在当前六状态模型中，令 $R_u$ 为出现词 $u$ 时最后隐藏状态的未归一化分布，令 $O_v$ 为从某隐藏状态立即开始发射词 $v$ 的概率列。取 $R_{\varnothing}=\pi$、$O_{\varnothing}=\mathbf1$。词之间先走一步隐藏转移，所以

$$
H(u,v)=R_uTO_v.
$$

空词情形也成立，因为 $\pi T=\pi$ 且 $T\mathbf1=\mathbf1$。现在将标签记为 $0,1,2$。对每个 $c$ 取 $d=c+1\pmod3$，令 $e$ 为第三标签。选六行 $(c,dc)_{c=0,1,2}$ 和六列 $(c,cd)_{c=0,1,2}$。按隐藏状态块 $((d,e,c),(e,d,c))$ 排列，行矩阵和列矩阵分别是三个二阶块的直和，每块为

$$
B_R=\frac16\begin{pmatrix}1&1\\s&rs\end{pmatrix},\qquad
B_O=\begin{pmatrix}1&rs\\1&s\end{pmatrix},\qquad
\det B_R=-\frac{s^2}{36},\quad \det B_O=s^2.
$$

在 $r<1$，这两个六阶矩阵可逆。另将 $P$ 的行按源状态的第二坐标分组，列按目标状态的第一坐标分组；各组中的两种次序适当排列后，得到三个相同的块

$$
\begin{pmatrix}r&s\\s&r\end{pmatrix},\qquad
r^2-s^2=2r-1.
$$

因此 $r\ne1/2$ 时 $P$ 与 $T$ 可逆，上述六阶 $H$ 子矩阵也可逆。这给出 $r<1$、$r\ne1/2$ 时的六状态下界，原来的六状态模型达到它。在 $r=1/2$，$P$ 的秩为三，从分解得 $\operatorname{rank}H\le3$；一字词子矩阵则给出下界：

$$
\bigl(H(c,d)\bigr)_{c,d=0}^2
=\begin{pmatrix}
1/12&1/8&1/8\\
1/8&1/12&1/8\\
1/8&1/8&1/12
\end{pmatrix},\qquad
\det\bigl(H(c,d)\bigr)_{c,d=0}^2=\frac1{1728}.
$$

公平点的三状态实现可直接构造。隐藏状态 $b$ 是新一对细轴之前的边界轴，$d$ 是这一对的第二轴；转移发射其射影乘积 $c$。第一轴必须是 $c,d$ 的第三轴，它与 $b$ 不同恰好等价于 $b\in\{c,d\}$。公平细时钟每次从其余两轴等概率选择，故

$$
E_c(b,d)=\frac14\mathbf1_{\{c\ne d,\ b\in\{c,d\}\}}.
$$

这些矩阵之和为随机矩阵。取均匀边界初态，每个有序不同轴对都有两个可用的前边界，概率为 $2(1/3)(1/4)=1/6$，与原六格初态一致。这个模型因此生成同一粗记录，达到三状态下界。在 $r=1$，三个吸收状态各恒定发射自身标签即可；一字词子矩阵是 $(1/3)I_3$，秩为三，故也不能再减少。

### 从相位区间迁回有限高度

令 $\widehat{\Pr}_T$ 为对高度不超过 $T$ 的正零点按解析重数计数得到的经验概率，每个零点仍制备整条记录。这里才使用[经典 RH 冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)、[C.1 的 Landau 估计](appendix-c.md#尖截断的陆道和)与[前述相位区间估计](#ou-one-zero-native-axis-ticks)，沿用圆周区间差异度 $D_T=O(1/\log T)$。

历史 $xz^k$ 与 $yz^k$ 各占至多三个相位区间：最初的粗标签变化有 $TR,RT,TT$ 三种细决策路径，各自包含确定的首对细轴，此后每次保持都只能唯一延伸为 $RR$。再要求下一标签为 $x$，每条路径至多有两种延伸，所以各联合事件占至多六个区间。历史质量的经验误差因此至多为 $3D_T$，联合质量的误差至多为 $6D_T$。若 $\mu_k>3D_T$，对 $h\in\{xz^k,yz^k\}$ 有

$$
\left|
\widehat{\Pr}_T(C_{k+2}=x\mid C_1\cdots C_{k+1}=h)
-\Pr(C_{k+2}=x\mid C_1\cdots C_{k+1}=h)
\right|
\le\frac{9D_T}{\mu_k-3D_T}.
$$

确实，将经验联合质量与真实联合质量之差除以经验历史质量，再加上分母误差项，即得分子上界 $6D_T+3D_T$。将第二个经验预测减去第一个，所得差值相对于 $\delta$ 的误差至多为 $18D_T/(\mu_k-3D_T)$。这也是有限样本的判据：只要该上界小于 $\delta$，经验预测仍严格不同。

固定任一 $0<r<1$，若随高度增长的整数 $k=k_T\ge1$ 满足

$$
r^{2k_T-2}\log T\longrightarrow\infty,
$$

经验预测之差就收敛到 $s^3/(1+r)$。例如，对固定 $0<\varepsilon<1$，取

$$
1\le k_T\le
\frac{(1-\varepsilon)\log\log T}{2\log(1/r)}
$$

即可。这个转移直接比较各初始历史的相位区间计数，不需要给有限零点样本附加平稳性假设。因而，固定内点回返率的预测记忆差别在随高度增长的有限观测历史中仍然可见。

## 一个朝向位恢复两更新记录 {#ou-one-zero-axis-order-bit}

`MODEL / ARGUED` 保持上述原生门、单零点相位制备和无符号轴标签。在每对更新的射影乘积之外增加一个朝向位，就能从 $m$ 个读数逐点恢复已经消耗的 $2m$ 个细轴，反向也成立。这里增加的是读出通道。朝向位可由已有的有序制备控制器计算，不需要更多相位；下文分别给出中间 Hopf 读数与指定极小圆弧上的几何实现。

先固定代表元的符号。[钉定的地址编码](https://github.com/the-omega-institute/trureturing-experiments/blob/97258fb7332f8ea9608dfd5c3cd873b54fefa52e/experiments/ch39-omega-research/replay/native-axis-order/even-depth-frame-harmonics.py) 将十二位分为三位块 $L_1,L_2,R_1,R_2$，置位表示负号。令

$$
h_t=(1,1-2\operatorname{bit}_0(t),1-2\operatorname{bit}_1(t),1-2\operatorname{bit}_2(t)).
$$

按[双侧门约定](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)，两拍复合为

$$
q\longmapsto\frac{(h_{L_2}h_{L_1})q\,\overline{h_{R_2}h_{R_1}}}{16},\qquad
\overline{h_{R_2}h_{R_1}}=\bar h_{R_1}\bar h_{R_2}.
$$

整数乘法直接给出 $h_0h_2=4i$、$h_0h_4=4j$、$h_0h_1=4k$ 和 $h_0h_7=4$。因此块 $(2,0,7,0)$、$(4,0,7,0)$、$(1,0,7,0)$，即地址 $450,452,449$，在正归一化后确实分别左乘正的 $i,j,k$。一次这样的轴更新仍消耗两拍；一对轴更新消耗四拍。

用正代表元 $i,j,k$ 表示三个无符号轴。令 $B_j=A_{2j}A_{2j-1}$ 为带符号乘积，$C_j$ 为它的无符号轴标签。完整的逆表是

$$
\begin{array}{c|rrrrrr}
(a,b)&(i,j)&(i,k)&(j,i)&(j,k)&(k,i)&(k,j)\\ \hline
ba&-k&+j&+k&-i&-j&+i
\end{array}
$$

每个 $C_j=c$ 的纤维恰有两种相反次序，且 $ab=-ba$。写 $B_j=\epsilon_j C_j$，则 $\epsilon_j\in\{-1,1\}$ 是所需的一位。表的六个输出互异，所以逐对解码即恢复全部 $2m$ 个细轴，逐对相乘给出逆映射。这对每个制备相位、每个 $r\in[0,1]$ 都成立，包括有限实际零点样本。

终点射影四元数射线满足 $[baQ]=[abQ]$。对任意纯虚单位极点 $p$，终端 Hopf 读数 $H_p(u)=up\bar u/\lVert u\rVert^2$ 满足 $H_p(-u)=H_p(u)$；同时保留任意多个极点也不能区分这两个终点代表元。独立选择入射与出射射线的提升仍会留下相对符号歧义。若另行给定满足 $Q_{\rm out}=B Q_{\rm in}$ 的相干代表元，则

$$
B=\frac{Q_{\rm out}\overline{Q_{\rm in}}}{\lVert Q_{\rm in}\rVert^2}.
$$

同时翻转这两个代表元不改变 $B$，只翻转其中一个则会翻转 $B$。因而这里使用的相干性正是额外的读出信息。

在 Haar 相位模型中固定 $0<r<1$，令 $s=1-r$。当前 $B_j=ba$ 确定有序隐藏对 $(a,b)$ 及第三轴 $c$。由前节的两决策表，下一粗标签在 $(a,b,c)$ 上的概率向量为 $p_+=(rs,s,r^2)$；交换 $a,b$ 后为 $p_-=(s,rs,r^2)$。于是

$$
\lVert p_+-p_-\rVert_{\rm TV}=s^2,\qquad
\inf_{q\in\mathcal P(\{a,b,c\})}\max_{\sigma\in\{+,-\}}
\lVert q-p_\sigma\rVert_{\rm TV}=\frac{s^2}{2}.
$$

第二式的下界来自三角不等式，$q=(p_++p_-)/2$ 达到等号。这是在同一纤维两种朝向之间取最坏情形、预测器仅获纤维标签时的受控误差。若一个确定性的即时附加符号要对该纤维上所有先验都足以预测下一粗标签，即给定当前读数后下一粗标签与隐藏对条件独立，它必须区分两种朝向。取对两者都赋正质量的先验；若读数相同，其条件预测律就必须同时等于不同的 $p_+,p_-$。一位恰好足够。当前带符号乘积已识别隐藏对，而 Haar 模型中对的转移为 $T=P^2$，所以 $(B_j)$ 是一阶 Markov 过程。

`MODEL / ARGUED` 第一种几何实现读出两次轴更新之间的 Hopf 方向。将入射四元数归一化为 $\lVert Q\rVert=1$，固定纯虚单位探针极点 $p$，并独立校准入射方向 $n=Qp\bar Q$。在已知粗标签 $c$ 的纤维内，第一轴只有其余两轴 $a,b$ 两种可能。第一更新后的方向及其间距为

$$
\begin{aligned}
h_a=R_an&=2(n\cdot a)a-n,\qquad h_b=R_bn=2(n\cdot b)b-n,\\
\Delta_c=\lVert h_a-h_b\rVert
&=2\sqrt{(n\cdot a)^2+(n\cdot b)^2}
=2\sqrt{1-(n\cdot c)^2}.
\end{aligned}
$$

所以无噪声读数能区分次序，当且仅当 $n\ne\pm c$。对观测值 $z$，按 $(h_a-h_b)\cdot(z-(h_a+h_b)/2)$ 的正负判为 $a,b$。若误差是在环境欧氏空间中任意满足 $\lVert z-h_a\rVert\le\eta$ 或 $\lVert z-h_b\rVert\le\eta$ 的向量，$\eta\ge0$，则一次读数对两种朝向和所有这类误差都严格正确，当且仅当

$$
\eta<\frac{\Delta_c}{2}=\sqrt{1-(n\cdot c)^2}.
$$

确实，沿单位分离方向的误差投影至多为 $\eta$，而两个中心距中分超平面均为 $\Delta_c/2$。在等号处共同中点属于两个闭误差球，任何分类器都无法保证区分；更大误差同样如此。若 $\Delta_c=0$，两个无噪声中心已经相同。

已知初始方向或独立校准的 $n$ 可以仅凭先前无符号粗标签继续跟踪，因为 $\operatorname{Ad}(\epsilon c)=\operatorname{Ad}(c)$。这些坐标半周旋转只改变分量符号。若 $n_c=n\cdot c$，则

$$
\min_{c\in\{i,j,k\}}(1-n_c^2)=1-\max_c n_c^2\le\frac23,
$$

因为 $n_i^2+n_j^2+n_k^2=1$；等号当且仅当三个平方都为 $1/3$。因此体对角线方向是面对三种粗轴的最大最小选择，且在跟踪中保持这一性质：最坏间距为 $2\sqrt{2/3}$，严格误差阈值为 $\sqrt{2/3}$。

`MODEL / ARGUED` 第二种实现显式指定单位圆球旋子路径

$$
Q_\pm(t)=(\cos t\pm c\sin t)Q,\qquad 0\le t\le\pi/2.
$$

这是一项独立的圆弧观测规定，原生门的各拍之间并未因此指定插值。在 $S^3$ 中，$Q,cQ$ 正交且都是单位向量，两条路径均以单位速率走过长为 $\pi/2$ 的大圆弧，分别在其端点代表元 $Q,\pm cQ$ 之间极小。在射影商中，它们连接同一对射线，且

$$
d_{\mathbb{RP}^3}([Q],[cQ])=\arccos|\langle Q,cQ\rangle|=\pi/2.
$$

两条投影弧也达到该距离；内部点的 $Q$ 分量为正、$cQ$ 分量符号相反，故两弧不同。展开 $(\cos t\pm c\sin t)n(\cos t\mp c\sin t)$ 得

$$
H_p(Q_\pm(t))=n\cos(2t)+c(n\cdot c)(1-\cos(2t))
\pm(c\times n)\sin(2t).
$$

这正是四元数共轭的半角旋转式。在 $t=\pi/4$，固定极点 $p$ 的两个像为

$$
h_\pm=c(n\cdot c)\pm c\times n,\qquad
(c\times n)\cdot h_\pm=\pm\lVert c\times n\rVert^2.
$$

这个标量的符号恢复朝向位。两像相距 $2\lVert c\times n\rVert=\Delta_c$，因此盲集仍恰为 $n=\pm c$，任意环境欧氏误差的一次严格保证仍恰为 $\eta<\sqrt{1-(n\cdot c)^2}$，等号处仍由共同中点阻碍区分。

最后，令 $F$ 为上述细轴词到带符号乘积词的双射，限制在各自可达记录上。对任意相位律或相位律族 $\Pr_\theta$ 以及每个可达细词 $w$，都有

$$
\Pr_\theta(B_{1:m}=F(w))=\Pr_\theta(A_{1:2m}=w).
$$

所以同样消耗 $2m$ 次轴更新时，两种完整记录的事件概率与定义处的似然比完全相同；有限高度的实际零点经验律也逐点满足这个等价。这里没有算术转移误差。经典 RH 冻结定理在本章中的用途仍是为既有零点相位目录及其差异度估计提供算术来源。上面的一阶 Markov 断言与预测极小极大值属于 Haar 相位模型；在实际有限高度相位律下，记录双射本身不赋予这些条件预测律。
