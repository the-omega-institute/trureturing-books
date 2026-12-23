# 14.1 不可克隆：保内积与平方内积 {#sec-no-cloning-overlap}

为什么经典世界可以随手复印一页纸上的文字，而量子世界却绝不允许一台通用机器把任意未知纯态 $\psi$ 精确复制成两份 $\psi \otimes \psi$？

传统的科普解释常常诉诸“测量会破坏量子态”，但这并没有触及幺正演化本身最底层的几何症结。真正的理由连测量都不需要提，它直接写在希尔伯特空间内积的两条基本性质里：

1. **线性等距演化必须保内积不变**：如果复制过程由联合空间 $H \otimes_{\mathbb{C}} H$ 上的一个复线性等距变换 $U$ 实现，那么在 $U$ 作用前后，任意两个输入态之间的内积重叠度 $z = \langle\phi, \psi\rangle_{\mathbb{C}}$ 必须分毫不差地保持原值 $z$；
2. **张量积克隆会把内积自动平方**：一旦状态 $\psi$ 与 $\phi$ 被各自复制成双份张量积 $\psi \otimes \psi$ 与 $\phi \otimes \phi$，根据张量积空间的内积乘法律，两份输出之间的内积立刻变成两个因子内积的乘积 $\langle\phi, \psi\rangle_{\mathbb{C}} \cdot \langle\phi, \psi\rangle_{\mathbb{C}} = z^2$！

一面要求“保内积 $z$”，一面又要求“变成平方 $z^2$”，两相碰撞，立刻逼出代数方程 $z = z^2$。在整个复平面 $\mathbb{C}$ 上，满足等于自身平方的数只有两个：**$z = 1$（两向量完全相同）或 $z = 0$（两向量严格正交）**！

下面的定理在无需假定空间完备或有限维的一般复内积空间 $H$ 上，完整形式化了这一不可克隆内积判据（内积在第一槽共轭线性、第二槽线性）。

::: {.theorem #thm-no-cloning-overlap title="量子不可克隆定理的内积判据" lean="D5/S3/Quantum/PureState/NoCloningInnerProductCriterion.no_cloning_inner_product_criterion"}
设 $H$ 为任意复内积空间，$U$ 为张量积空间 $H \otimes_{\mathbb{C}} H$ 上的复线性等距同构，$\psi, \phi, \mathrm{blank} \in H$ 为单位向量（$\norm{\psi} = \norm{\phi} = \norm{\mathrm{blank}} = 1$）。若同一个算子 $U$ 与空白态 $\mathrm{blank}$ 同时实现精确向量克隆

$$
U\bigl(\psi \otimes_{\mathbb{C}} \mathrm{blank}\bigr) = \psi \otimes_{\mathbb{C}} \psi, \qquad
U\bigl(\phi \otimes_{\mathbb{C}} \mathrm{blank}\bigr) = \phi \otimes_{\mathbb{C}} \phi,
$$

则 $\langle\phi, \psi\rangle_{\mathbb{C}} = \langle\phi, \psi\rangle_{\mathbb{C}}^2$，从而两向量要么完全相等（$\phi = \psi$）、要么严格正交（$\langle\phi, \psi\rangle_{\mathbb{C}} = 0$）。
:::

::: proof
记 $z = \langle\phi, \psi\rangle_{\mathbb{C}}$。由 $U$ 保内积与纯张量内积乘法律，输入内积 $z \cdot \norm{\mathrm{blank}}^2 = z$ 等于输出内积 $z^2$，即 $z(z - 1) = 0$。若 $z = 0$ 则正交；若 $z = 1$，则 $\norm{\phi - \psi}^2 = 1 - 2\operatorname{Re}(1) + 1 = 0$，故 $\phi = \psi$。完整证明由 Lean 内核检查。
:::

观察图 14 面板 I：在实非负重叠截面 $z = \cos\vartheta \in [0, 1]$ 上，保内积要求输出停在对角直线 $y = z$ 上，而双份张量积却把输出拽到了抛物线 $y = z^2$ 上。整条抛物线与对角线只交于两个端点 $(0, 0)$ 与 $(1, 1)$，在中间一切倾斜叠加方向 $0 < z < 1$（例如 $\vartheta = 45^\circ$ 时 $z = \frac{1}{\sqrt{2}} \approx 0.7071$，而 $z^2 = 0.5$）上，两曲线之间都裂开了一道不可弥合的几何鸿沟 $z - z^2 > 0$！

在引用 [@thm-no-cloning-overlap] 时，必须严格把握以下四条数学边界：

1. **复内积 $z \in \mathbb{C}$ 与实重叠截面 $\cos\vartheta$ 的区分**：定理中的 $z = \langle\phi, \psi\rangle_{\mathbb{C}}$ 一般是复数；仅当我们在取定实正交相位规范使 $z = \cos\vartheta \in [0, 1]$ 的截面上讨论时，方程 $z = z^2$ 才写为 $\cos\vartheta = \cos^2\vartheta$。同时切勿将希尔伯特空间重叠角 $\vartheta$ 与单比特布洛赫球面夹角 $\theta_{\mathrm{Bloch}}$ 混为一谈：由[第二章](ch02-born-rule.md)半角公式 $|\langle\phi, \psi\rangle|^2 = \cos^2(\theta_{\mathrm{Bloch}}/2)$，纯比特的布洛赫球面夹角是希尔伯特射线角的两倍（$\theta_{\mathrm{Bloch}} = 2\vartheta$）。
2. **精确向量相等与射影射线版本的区别**：[@thm-no-cloning-overlap] 的克隆前提要求严格的**向量等式** $U(\psi \otimes \mathrm{blank}) = \psi \otimes \psi$ 与 $U(\phi \otimes \mathrm{blank}) = \phi \otimes \phi$（使用同一个 $U$ 与同一个 $\mathrm{blank}$），因此当 $z = 1$ 时推出的是严格的向量同一 $\phi = \psi$，而非相差任意相位 $e^{i\alpha}$ 的“共线”。若讨论允许克隆输出带状态相关全局相位 $e^{i\alpha(\psi)}\psi \otimes \psi$ 的射影射线版本，则需对内积取模 $|\langle\phi, \psi\rangle| = |\langle\phi, \psi\rangle|^2$ 并另行固定相位规范。
3. **空间一般性**：定理对任意复内积空间 $H$ 成立，无需假定有限维或完备性。
4. **必要条件不等于通用克隆器构造**：$z \in \{0, 1\}$ 是存在满足两条克隆等式的线性等距算子 $U$ 的**必要条件**，不能反过来把该判据曲解为已构造出某种通用克隆装置。

普遍适用的确定性精确克隆受上述条件限制。要保护逻辑态，可以把它编码到互相正交的综合征子空间（[14.3 节](ch14-s03-logical-recovery.md)）。下面的短片把这两步连起来演一遍。

::: {.film src="no-cloning-syndromes"}
**复印不了，就藏进房间（2 分 29 秒）。** 紫色框里的复印机与转盘是比方：转盘把整个空间刚性地转动，白色的 $\psi$ 与灰色的 $\varphi$ 之间青色的重叠 $z$ 始终不变。配上同一张单位白纸，输入的重叠是 $z \cdot 1 = z$，两份拷贝的重叠却是 $z \cdot z$；取 $z = 0.6$，重叠得降到 $0.36$，夹角得从 $53.13^\circ$ 张到 $68.90^\circ$（品红的扇形），品红的缺口 $z - z^2$ 只在 $0$ 与 $1$ 处合上，最大值 $\frac{1}{4}$ 在 $z = \frac{1}{2}$。由此落到 [@thm-no-cloning-overlap]：能用同一空白态确定性地精确复制的两个单位态要么相同、要么正交。随后三比特码把 $\mathbb{C}^8$ 分成四间互相垂直的二维房（示意），每间房的两盏灯是综合征读数，亮起（品红）表示 $-1$；错误 $X_2$ 把琥珀色的箭头整个搬进 $(-,-)$ 那间房，钥匙 $S_i^*$ 只开自己那间（钥匙是比方）。把中间比特轻推一下（$\cos\theta\, I - i\sin\theta\, X_2$，$\cos^2\theta = 0.7$），噪声矩阵 $\sigma$ 的对角是青色的 $0.70$ 与 $0.30$，品红的交叉项 $\pm i\sqrt{0.21} \approx \pm 0.46i$ 在解码时被划掉，交回 $(0.70 + 0.30)\rho = \rho$（[@prop-orthogonal-syndrome-recovery]）。片尾列出边界：判据只是必要条件，近似复制的 $\frac{5}{6}$ 保真度是文献结果，未在本书形式化；这套码只防由单个比特翻转拼成的错误，防不了相位翻转；这里四间房铺满 $\mathbb{C}^8$（$\sum_i S_iS_i^* = I_8$），钥匙本身就是完整的信道。片中的数都标为屏幕计算（NUM），不是证明。
:::

如果允许设备报告失败，并且输入只可能来自已知的三态集合，仍可在报告成功时交付精确副本。取赤道上相隔 $120^\circ$ 的三态 $\psi_j=(|0\rangle+\omega^j|1\rangle)/\sqrt2$，其中 $j=0,1,2$，$\omega$ 是本原三次单位根。装置接收两份相同输入。成功分支交出三份精确副本，并留下一个可能随 $j$ 变化的单位辅助态。三种输入要求同一个成功概率 $p\in[0,1]$。

把两份输入与三份目标的 Gram 矩阵分别记为 $A,B$。成功辅助态的 Gram 矩阵 $C$ 半正定且对角全为 $1$。成功分支占去的 Gram 矩阵是 $p(B\circ C)$，其中 $\circ$ 表示逐项乘积。把失败分支留在正交空间，整个装置保内积，当且仅当差额 $R=A-p(B\circ C)$ 半正定。因为此时可以用 $R$ 构造失败向量，再把输入态线性地映到成功向量与失败向量之和。这一步使用有限纯态族的 Gram 判据。Chefles、Jozsa 与 Winter（2004，[定理 3](https://arxiv.org/pdf/quant-ph/0307227v1#page=6)及[式 (9)](https://arxiv.org/pdf/quant-ph/0307227v1#page=7)）。[^trine-gram-criterion]

::: {.theorem #thm-trine-heralded-cloning-threshold title="赤道三态两份到三份克隆的 Gram 阈值" lean="D5/S3/Quantum/PureState/TrineHeraldedCloning.trine_copy_grams D5/S3/Quantum/PureState/TrineHeraldedCloning.unrestricted_threshold D5/S3/Quantum/PureState/TrineHeraldedCloning.unrestricted_attainment D5/S3/Quantum/PureState/TrineHeraldedCloning.one_dimensional_threshold D5/S3/Quantum/PureState/TrineHeraldedCloning.one_dimensional_attainment"}
令 $v_j=\overline{\omega^j}/\sqrt3$，$P=vv^*$，$J$ 为全一矩阵。则 $A=3(I+P)/4$，$B=9I/8-J/8$。固定 $p\ge0$。存在半正定、对角全为 $1$ 的 $C$ 使 $A-p(B\circ C)$ 半正定，当且仅当 $p\le4/5$。对任意满足 $|z_j|=1$ 的复向量 $z$，取 $C=zz^*$ 时，该差额半正定当且仅当 $p\le2/3$。在 $p=4/5$ 处，$C=3(I-P)/2$ 满足条件，差额是 $3P/5$。在 $p=2/3$ 处，$C=zz^*$ 的差额是 $3P/4+zz^*/12$。
:::

::: {.proof #pf-trine-heralded-cloning-threshold}
不同标签的单份内积是 $(1+t)/2$，其中 $t$ 是非平凡三次单位根。用 $(1+t)^2=t$ 与 $(1+t)^3=-1$ 即可读出两份和三份的 Gram 矩阵。令 $Q=I-P$，它把向量正交投影到垂直于 $v$ 的平面。由 $C$ 的单位对角线可得

$$
R = \left(\frac34-\frac{9p}{8}\right) I+\frac34 P+\frac p8 C.
$$

若 $R$ 半正定，则 $QRQ$ 的迹非负。由于 $Q$ 的秩为 $2$，且 $\operatorname{tr}(QCQ)=\operatorname{tr}(C)-v^*Cv\le3$，有

$$
\begin{aligned}
0\le\operatorname{tr}(QRQ)
&\le 2\left(\frac34-\frac{9p}{8}\right)+\frac{3p}{8} \\
&=\frac32-\frac{15p}{8}.
\end{aligned}
$$

在 $p=4/5$ 处取 $C=3Q/2$，失败 Gram 为 $3P/5$。若 $C=zz^*$，沿同时垂直于 $v,z$ 的非零方向读取 $R$，得到 $3/4-9p/8\ge0$。在 $p=2/3$ 处，失败 Gram 为 $3P/4+zz^*/12$。两个端点以下的差额是端点差额和 $A$ 的凸组合。完整证明由 Lean 内核检查。
:::

于是，一维成功辅助空间即使允许每个标签取任意复相位，成功率也至多为 $2/3$。二维成功辅助空间足以达到 $4/5$。例如取辅助态 $(1,\omega^{2j})/\sqrt2$，它们的 Gram 矩阵正是 $3Q/2$。把这组输入与输出的 Gram 谱代入 Dunjko 与 Andersson（2012，[§3.1，式 (9)–(12)](https://arxiv.org/pdf/1206.5093v1#page=8)）的对称变换线性规划，按式 (9) 的归一化约定计算卷积，也得到不限制辅助空间维数时的 $4/5$。[^trine-symmetric-program]

如果三种输入等可能出现，但装置对每种输入可以有不同的成功率，是否能用一部分标签的较高成功率弥补另一些标签的损失？把成功辅助态乘上对应的成功振幅，记所得向量族的 Gram 矩阵为 $S$。对角元 $S_{jj}$ 就是标签 $j$ 的成功率，平均成功率是 $\operatorname{Re}\operatorname{tr}(S)/3$。与上面一样，只需把 $pC$ 换成 $S$，失败 Gram 便是 $R=A-B\circ S$。

::: {.theorem #thm-trine-average-optimum title="赤道三态克隆的平均成功率与唯一最优 Gram 矩阵" lean="D5/S3/Quantum/PureState/TrineHeraldedCloning.mean_success_bound D5/S3/Quantum/PureState/TrineHeraldedCloning.mean_success_eq_iff"}
对上述两份到三份的三态 Gram 矩阵 $A,B$，若 $S$ 与 $R=A-B\circ S$ 都半正定，则 $\operatorname{Re}\operatorname{tr}(S)/3\le4/5$。对于任意一对 $3\times3$ 复矩阵 $S,R$，两个半正定条件、差额等式与平均成功率等于 $4/5$ 同时成立，当且仅当 $S=6(I-P)/5$ 且 $R=3P/5$。
:::

::: {.proof #pf-trine-average-optimum}
令 $Q=I-P$，$D$ 为只保留 $S$ 对角元的对角矩阵。由 $B\circ S=(9D-S)/8$ 及 $Q_{jj}=2/3$，取迹可得

$$
12-5\operatorname{tr}(S)=\operatorname{tr}(PS)+8\operatorname{tr}(QR).
$$

右边两项分别是半正定压缩 $PSP$ 和 $QRQ$ 的迹，因而都非负。若取等号，$QRQ$ 的迹为零。由于 $QRQ$ 半正定且迹为零，$QRQ=0$。半正定性又保证 $x^*Rx=0$ 时 $Rx=0$，所以 $R$ 在 $Q$ 的像上为零。于是 $R$ 的像包含在 $P$ 的一维像中，其迹为 $3-12/5=3/5$，从而 $R=3P/5$。$B$ 的每个条目都非零，所以用 $B\circ S=A-R$ 逐项恢复得 $S=6Q/5$。反过来，这正是把上面 $p=4/5$ 的成功 Gram $C$ 乘以 $4/5$ 所得的可行矩阵。完整证明由 Lean 内核检查。
:::

因此，所有达到最优平均值的装置都有相同的三个成功率 $S_{jj}=4/5$。Dunjko 与 Andersson 的均匀化引理保证总有一个均匀装置可达到最优平均值。等号分类则确定了所有最优装置的 Gram 矩阵。[Dunjko 与 Andersson，§3，引理 2](https://arxiv.org/pdf/1206.5093v1#page=5)

若成功标志只有一维，则成功 Gram 矩阵形如 $S=zz^*$。这里的 $z$ 是外积分解中的向量，其分量是缩放后成功标志坐标的共轭。三个标签可以有不同的成功率 $|z_j|^2$。记 $D_\omega=\operatorname{diag}(1,\omega,\omega^2)$，令 $\tilde z=D_\omega z$。以 $D_\omega$ 作酉共轭把 $P$ 变为 $J/3$，其中 $J$ 是全一矩阵。该变换保持各标签的成功率和失败 Gram 矩阵的半正定性。

::: {.theorem #thm-trine-one-dimensional-mean title="三态一维标志的尖锐平均成功率" lean="D5/S3/Quantum/PureState/TrineSingleFlagMean.one_dimensional_mean_success_bound D5/S3/Quantum/PureState/TrineSingleFlagMean.one_dimensional_mean_success_eq_iff"}
对于等先验的三个赤道三态输入，一维成功标志的平均成功率至多为 $274/363$。当且仅当 $\tilde z$ 由 $\sqrt{2/3}(1,1,-13/11)$ 作坐标置换和整体单位相位乘法得到时，达到等号。
:::

::: {.proof #pf-trine-one-dimensional-mean}
令 $x=\sqrt{3/2}\,\tilde z$，则半正定矩阵 $H=12D_\omega R D_\omega^*$ 等于 $9\operatorname{diag}(1-|x_j|^2)+3J+xx^*$。最大振幅平方小于 $169/121$ 时，压缩到 $e_i$ 与 $e_j-e_k$ 张成的子空间可得振幅平方和严格小于 $2+169/121$。最大振幅平方至少为 $169/121$ 时，选取对应坐标 $i$，沿两个方向 $5e_j-11e_i$（$j\ne i$）检验半正定性。将两个不等式相加可知，上界 $2+169/121$ 减去振幅平方和所得差额的 $135$ 倍，至少为超出量 $|x_i|^2-169/121$ 的一个正倍数加上两个模方 $|x_j+(11/13)x_i|^2$ 各自的 $65$ 倍。达到上界时，超出量和两个模方都必须为零，故 $|x_i|=13/11$，且对每个 $j\ne i$ 有 $x_j=-(11/13)x_i$。当 $x=(1,1,-13/11)$ 时，$H$ 是向量 $(2,2,10/11)$ 的外积，因此上界可以达到。完整证明由 Lean 内核检查。
:::

最优的三个成功率为 $2/3$、$2/3$ 和 $338/363$，顺序可任意置换。允许不同的标签成功率把一维标志的最优值提高到 $2/3$ 以上。把成功空间放宽到二维则可达到 $4/5$。

最优均值要求三个输入的成功率相同。如果允许另外两个输入的成功率下降，指定标签最多能提高到多少？用上文的对角相位矩阵 $D_\omega$ 共轭成功和失败 Gram 矩阵 $S,R$，再在行与列中互换指定标签 $j$ 和标签 $0$。记得到的矩阵为 $X,Y$。残差关系化为 $8Y=6I+2J+X-9\operatorname{diag}(X)$，其中 $\operatorname{diag}(X)$ 只保留 $X$ 的对角元，且 $X_{00}=S_{jj}$。

::: {.theorem #thm-trine-designated-success title="三态精确克隆的指定标签成功率上界" lean="D5/S3/Quantum/PureState/TrineDesignatedSuccess.designated_success_bound D5/S3/Quantum/PureState/TrineDesignatedSuccess.designated_success_eq_iff"}
对任一三次本原单位根 $\omega$ 所确定的三个等距态，任取标签 $j$。设 $S$ 是 $3\times 3$ 复矩阵，以两份输入和三份目标的 Gram 矩阵 $A,B$ 定义 $R=A-B\circ S$。若 $S,R$ 均半正定，则 $S_{jj}\le 14/15$。两矩阵可行且等号成立，当且仅当 $S$ 的秩为一、$R$ 的秩为二，并且变换后的矩阵满足下式，其中 $u=(7,-5,-5)^\mathsf{T}$、$w=(2,5,5)^\mathsf{T}$、$d=(0,1,-1)^\mathsf{T}$。
$$
X=\frac{2}{105}uu^*,\qquad
Y=\frac{1}{60}ww^*+\frac{3}{28}dd^* .
$$
:::

::: {.proof #pf-trine-designated-success}
取 $v=(5,-1,-1)^\mathsf{T}$、$a=(10,7,7)^\mathsf{T}$，把残差公式代入 $v^*Yv$，得到
$$
2700\left(\frac{14}{15}-X_{00}\right)=112v^*Yv+a^*Xa+63d^*Xd .
$$
右侧都是非负二次型。等号迫使 $Xa=Xd=0$，故 $X$ 的像落在 $u$ 张成的复直线上。指定的对角元固定了系数 $2/105$。把这个 $X$ 代入残差关系，得到公式中的 $Y$。$w,d$ 线性无关，所以 $Y$ 的秩为二。反过来，式中的两个矩阵都是正系数的外积之和，且 $X_{00}=14/15$。完整证明由 Lean 内核检查。
:::

撤销标签交换和相位共轭，便得到每个指定标签唯一的最优 Gram 矩阵对。其余两个标签的成功率各为 $10/21$。成功辅助向量张成一维空间，失败向量张成二维空间。若三个输入仍等可能，这个方案的平均成功率是 $22/35$。前面的最优均值 $4/5$ 则要求三个标签都取 $4/5$。

也可以让两个标签共享优先权。把这两个标签排在前两位，记 $X,Y$ 为相位共轭并重排后的成功和失败 Gram 矩阵。把这两个标签的平均成功率推至最高时，两者的成功率恰好相同，第三个标签仍有余地。

::: {.theorem #thm-trine-paired-success title="三态精确克隆的双标签最优成功率" lean="D5/S3/Quantum/PureState/TrinePairedSuccess.paired_success_optimum"}
对上文的两份到三份克隆，任取两个不同的输入标签。设成功矩阵 $S$ 与失败残差 $R=A-B\circ S$ 均半正定，按上文相位共轭并重排，把指定标签放在坐标 $0,1$。 任一可行方案都满足 $(X_{00}+X_{11})/2\le 6/7$。等号成立时，第三个标签的成功率恰好遍历 $0\le t\le 9/16$。每个 $t$ 确定一对 Gram 矩阵
$$
X=\frac67 vv^*+t ee^*,\qquad Y=\frac17 ww^*+\left(\frac9{16}-t\right)ee^*,\quad
v=(1,-1,0)^\mathsf{T},\quad w=(1,1,7/4)^\mathsf{T},\quad e=(0,0,1)^\mathsf{T}.
$$
:::

::: {.proof #pf-trine-paired-success}
取 $u=(1,1,0)^\mathsf{T}$，残差关系给出 $12-7(X_{00}+X_{11})=8v^*Yv+u^*Xu$。等号迫使 $Yv=Xu=0$。前两行确定成功矩阵的 $2\times2$ 块，第三行的两个方程分别确定余下两个非对角元的差与和，所以两者都为零。用 $e$ 检查 $X$ 得到 $t\ge 0$，用 $(-7/4,0,1)^\mathsf{T}$ 检查 $Y$ 得到 $t\le 9/16$。在此区间内，两个矩阵都是半正定外积之和，又满足残差关系。撤销相位共轭和重排，便得到原标签下达到上界的矩阵对。 完整证明由 Lean 内核检查。
:::

成对最优给出一段平台，单标签最优给出同一条权衡曲线的一个端点。固定一个标签的成功率 $p$，问另外两个标签的共同成功率 $q$ 最大能取多少。相位共轭后，把单独指定的标签排在第一位。记 $b=\min(q,6-8q)$，并令
$$
G(p,q)=\sqrt{p(q+b)/2}+2\sqrt{(1-p)(10-8q+b)}.
$$

::: {.theorem #thm-trine-equal-pair-frontier title="两个三态标签成功率相等时的可行域" lean="D5/S3/Quantum/PureState/TrineEqualPairFrontier.equal_pair_success_feasible_iff D5/S3/Quantum/PureState/TrineEqualPairFrontier.equal_pair_success_maximum_iff"}
任选本原三次单位根和标签顺序，精确克隆可实现 $(p,q,q)$，当且仅当 $0\le p\le1$、$0\le q\le6/7$ 且 $G(p,q)\ge2$。这里的可实现性指 $S$ 与 $A-B\circ S$ 都半正定，且 $S$ 按给定顺序的对角元为 $(p,q,q)$。

存在可行 $q$ 当且仅当 $0\le p\le14/15$。在这个区间内，可行 $q$ 的最大值 $Q$ 总能达到。

- 当 $p\le9/16$ 时，$Q=6/7$。
- 当 $9/16<p\le338/363$ 时，$Q$ 是 $[2/3,6/7]$ 内方程 $\sqrt{p(6-7Q)/2}+8\sqrt{(1-p)(1-Q)}=2$ 的唯一解。
- 当 $338/363<p\le14/15$ 时，
$$
Q=\frac{1}{p}\left(\frac{2p+\sqrt{72p(1-p)(14-15p)}}{28-27p}\right)^2.
$$
:::

::: {.proof #pf-trine-equal-pair-frontier}
对两个等成功率标签的交换以及复共轭取平均，保持两个 Gram 矩阵的半正定性。沿这两个标签基向量之差检验半正定性，可得两者之间的非对角元至多为 $b$。在其正交补上，把该元增至 $b$ 会同时增加两个 Gram 矩阵的一项对角元。两项行列式约束给出 $|x|\le a$ 和 $|2+x|\le G(p,q)-a$，其中 $a=\sqrt{p(q+b)/2}$，$x$ 是涉及单独标签的非对角元。因为 $a\le1$，两约束有公共解当且仅当 $G(p,q)\ge2$，此时可取 $x=-a$。对可行的 $p$，当 $q$ 从 $2/3$ 增至 $6/7$ 时，$G(p,q)$ 严格递减。在 $6/7$ 和 $2/3$ 处求值，得到 $p$ 的两个分界点。对 $q\le2/3$ 的公式以 $\sqrt{pq}$ 配方，取较大的根，得到最后一支。完整证明由 Lean 内核检查。
:::

在转折点 $(p,q)=(338/363,2/3)$，[@thm-trine-one-dimensional-mean] 的最优方案以秩一的成功 Gram 矩阵达到上界。若把单独标签推至 $p=14/15$，其余标签的最大共同成功率是 $10/21$。

::: {.theorem #thm-trine-equal-pair-frontier-rigidity title="上边界上唯一的 Gram 矩阵对及其秩" lean="D5/S3/Quantum/PureState/TrineEqualPairFrontierEquality.equal_pair_success_maximum_rigidity D5/S3/Quantum/PureState/TrineEqualPairFrontierEquality.equal_pair_success_maximum_ranks"}
固定可行性证明中的相位与标签顺序。设 $q$ 是给定 $p$ 时的最大共同成功率，令 $b=\min(q,6-8q)$，$a=\sqrt{p(q+b)/2}$。原模型中的成功 Gram 矩阵记为 $S$，残余 Gram 矩阵记为 $R$。将变换相位后的残余 Gram 矩阵记为 $R_{\mathrm{adj}}$，令 $M=8R_{\mathrm{adj}}$。调整相位后的成功 Gram 矩阵 $X$ 与缩放后的残余 Gram 矩阵 $M$ 唯一确定，各元素如下。
$$
X=\begin{pmatrix}p&-a&-a\\-a&q&b\\-a&b&q\end{pmatrix},
\qquad
M=\begin{pmatrix}
8(1-p)&2-a&2-a\\
2-a&8(1-q)&2+b\\
2-a&2+b&8(1-q)
\end{pmatrix}.
$$
换回原坐标即可确定 $S$ 与 $R$。两者的秩如下。

| 指定标签的成功率 $p$ | $\operatorname{rank}S$ | $\operatorname{rank}R$ |
| --- | ---: | ---: |
| $0$ | 1 | 2 |
| $0<p<9/16$ | 2 | 2 |
| $9/16\le p<338/363$ | 2 | 1 |
| $338/363$ | 1 | 1 |
| $338/363<p\le14/15$ | 1 | 2 |
:::

::: {.proof #pf-trine-equal-pair-frontier-rigidity}
当 $q<6/7$ 时，最大性迫使标量可行性不等式取等号。残余矩阵的压缩半径随 $\operatorname{Re}X_{12}$ 严格递增，因此两个压缩上界之和只有在 $\operatorname{Re}X_{12}=b$ 时才能达到二。当 $q=6/7$ 时，这个实部的上下界都等于 $b=-q$。在 $b$ 处，向量 $e_1-e_2$ 在至少一个 Gram 矩阵上的二次型为零。由半正定性，该向量属于该矩阵的核。非对角元的仿射关系因而给出复数等式 $X_{12}=b$ 及 $X_{01}=X_{02}=u$。成功矩阵的压缩给出 $|u|\le a$。两段曲线上，两条实部界迫使 $\operatorname{Re}u=-a$。平台上 $a=0$。所以处处有 $u=-a$。

在基 $e_0,(e_1+e_2)/\sqrt2,(e_1-e_2)/\sqrt2$ 下，两个反对称特征值分别是 $q-b$ 和 $6-8q-b$。成功矩阵的对称块行列式为零，且恰在 $p>0$ 时非零。残余矩阵的对称块迹为正。当使用八倍残余矩阵 $M$ 时，这个块的行列式在两段曲线上为零，在平台上为 $(128/7)(9/16-p)$。由此得到表中的秩。在第二个接点，两个反对称特征值同时为零。 完整证明由 Lean 内核检查。
:::

下面的通用近似克隆对任意纯输入都交出输出，保真度衡量副本的准确程度。

::: {.remark #rem-buzek-hillery-isometry-literature title="Bužek–Hillery 通用 1→2 克隆等距与 5/6 最优性边界"}
**文献结果，未在本书形式化。** Bužek 与 Hillery（1996）构造了一台对一切输入一视同仁的通用 $1 \to 2$ 克隆机（单拷贝最优保真度由 Gisin 与 Massar 于 1997 年证明；出处见 [@ex-buzek-hillery-three-marginals]）。它使用输入、空白副本与辅助“机器”比特 $M$ 三个量子比特，把单位态 $\psi$（及其正交单位态 $\psi^\perp$）等距映至

$$
\lvert\psi\rangle \;\longmapsto\; \sqrt{\tfrac{2}{3}}\;\lvert\psi\rangle\lvert\psi\rangle\lvert\psi^\perp\rangle_M \;-\; \sqrt{\tfrac{1}{3}}\;\frac{\lvert\psi\rangle\lvert\psi^\perp\rangle + \lvert\psi^\perp\rangle\lvert\psi\rangle}{\sqrt{2}}\;\lvert\psi\rangle_M .
$$

对两个克隆体求偏迹，机器比特落在约化态 $\frac{1}{3}\lvert\psi\rangle\langle\psi\rvert + \frac{2}{3}\lvert\psi^\perp\rangle\langle\psi^\perp\rvert$ 上。在纯态重叠（平方保真度）约定 $F_j = \langle\psi\rvert\rho_j\lvert\psi\rangle$ 下，任意有限 Kraus 保迹 $1\to 2$ 克隆信道在六个泡利本征态上的两克隆体联合平均保真度均不超过 $5/6$（对应开方保真度 $\sqrt{5/6}$），从而对每个信道都存在最坏纯输入满足 $\min\{F_1, F_2\} \le 5/6$；而 Bužek–Hillery 信道对一切纯输入一致达到 $F_1 = F_2 = 5/6$。该最坏共同保证的平方和证明另有独立的外部 MIT 许可 Lean 仓库 [qubit-cloning-lean](https://github.com/JD-Jones-ASES/qubit-cloning-lean/tree/f619a52e67849f80205127e3ba7877f7f7658e50) 形式化（未并入本书工具链，此处不主张本地内核复核）；下文 [@thm-cloning-machine-spectrum] 的本书形式化范围严格限于所定义机器约化态的谱与熵。
:::

Lean 模块 `D5/S3/Quantum/CloningMachine` 直接把这一候选机器约化态矩阵定义出来，并证明它的谱与输入无关。

::: {.definition #def-cloning-machine-reduced-state title="正交补比特、克隆机的机器约化态与机器熵" lean="D5/S3/Quantum/CloningMachine.orthogonalQubit D5/S3/Quantum/CloningMachine.machineReducedState D5/S3/Quantum/CloningMachine.binaryEntropyBits D5/S3/Quantum/CloningMachine.machineEntropy"}
对单比特态向量 $\psi = (\psi_0, \psi_1) \in \mathbb{C}^2$：

1. **正交补比特** [`orthogonalQubit`](lean:D5/S3/Quantum/CloningMachine.orthogonalQubit)：$\psi^\perp := (-\overline{\psi_1},\, \overline{\psi_0})$；
2. **机器约化态** [`machineReducedState`](lean:D5/S3/Quantum/CloningMachine.machineReducedState)：
   $$
   \rho_M(\psi) \;=\; \frac{1}{3}\,\psi\,\psi^{*} \;+\; \frac{2}{3}\,\psi^\perp\,(\psi^\perp)^{*};
   $$
3. **二元比特熵** [`binaryEntropyBits`](lean:D5/S3/Quantum/CloningMachine.binaryEntropyBits) $h_2(p) = -p\log_2 p - (1 - p)\log_2(1 - p)$，以及**机器熵** [`machineEntropy`](lean:D5/S3/Quantum/CloningMachine.machineEntropy) $= h_2(\frac{1}{3})$。
:::

::: {.theorem #thm-cloning-machine-spectrum title="克隆机机器约化态的输入无关谱与机器熵的闭式" lean="D5/S3/Quantum/CloningMachine.orthogonal_qubit_inner D5/S3/Quantum/CloningMachine.machine_reduced_is_density D5/S3/Quantum/CloningMachine.machine_reduced_det D5/S3/Quantum/CloningMachine.machine_reduced_spectrum D5/S3/Quantum/CloningMachine.machine_entropy_closed_form"}
沿用 [@def-cloning-machine-reduced-state] 的记号：

1. **正交性**（无需归一化）：$\psi^* \psi^\perp = 0$；
2. 若 $\psi$ 为单位向量（$\psi^* \psi = 1$），则 $\rho_M(\psi)$ 是迹一正半定密度矩阵，行列式为 $\det\rho_M(\psi) = \frac{2}{9}$，且在 $\mathbb{C}$ 上的谱恰为与输入无关的 $\bigl\{\frac{1}{3},\, \frac{2}{3}\bigr\}$；
3. **机器熵闭式**：$h_2(\frac{1}{3}) = \log_2 3 - \frac{2}{3}$。
:::

::: proof
正交性由点积展开直接得到。单位归一化时，两项外积正半定且迹和为 $\frac{1}{3} + \frac{2}{3} = 1$；直接展开 $2\times 2$ 行列式得 $\frac{2}{9}$，故特征多项式为 $X^2 - X + \frac{2}{9} = (X - \frac{1}{3})(X - \frac{2}{3})$，谱为 $\{\frac{1}{3}, \frac{2}{3}\}$；最后将 $\log_2\frac{1}{3} = -\log_2 3$ 与 $\log_2\frac{2}{3} = 1 - \log_2 3$ 代入二元熵即得 $\log_2 3 - \frac{2}{3}$。完整证明由 Lean 内核检查。
:::

[@thm-cloning-machine-spectrum] 严格证明的是 [@def-cloning-machine-reduced-state] 中给定 $2\times 2$ 矩阵的密度态性质、行列式、输入无关谱与机器熵闭式；它与三比特克隆等距偏迹之间的对应见下例（[@ex-buzek-hillery-three-marginals]）。

::: {.example #ex-buzek-hillery-three-marginals title="Bužek–Hillery 克隆机的三个边缘态：克隆体保真度 5/6，机器比特反向收缩到 1/3"}
**文献结果，未在本书形式化**（V. Bužek 与 M. Hillery，Phys. Rev. A **54**, 1844, 1996；最优性见 N. Gisin 与 S. Massar，Phys. Rev. Lett. **79**, 2153, 1997；亦见 [@rem-buzek-hillery-isometry-literature]）。下面的三个边缘态由该克隆等距直接求偏迹得到，并已对随机输入态作数值核对。

记输出态为 $\lvert\Omega\rangle = \sqrt{\frac{2}{3}}\,\lvert\psi\psi\rangle\lvert\psi^\perp\rangle_M - \sqrt{\frac{1}{3}}\,\lvert S\rangle\lvert\psi\rangle_M$，其中 $\lvert S\rangle = \frac{1}{\sqrt{2}}\bigl(\lvert\psi\psi^\perp\rangle + \lvert\psi^\perp\psi\rangle\bigr)$。

- **机器比特。** $\lvert\psi\psi\rangle$ 与 $\lvert S\rangle$ 正交，对两个克隆体求偏迹时交叉项消失，剩下 $\rho_M = \frac{2}{3}\lvert\psi^\perp\rangle\langle\psi^\perp\rvert + \frac{1}{3}\lvert\psi\rangle\langle\psi\rvert$，正是 [@def-cloning-machine-reduced-state] 中的 $\operatorname{machineReducedState}\ \psi$。
- **单个克隆体。** 两项的机器因子 $\lvert\psi^\perp\rangle$ 与 $\lvert\psi\rangle$ 正交，对机器求偏迹后克隆对处于混合态 $\frac{2}{3}\lvert\psi\psi\rangle\langle\psi\psi\rvert + \frac{1}{3}\lvert S\rangle\langle S\rvert$。再对另一个克隆体求偏迹：$\lvert\psi\psi\rangle$ 贡献 $\lvert\psi\rangle\langle\psi\rvert$，$\lvert S\rangle$ 贡献 $\frac{1}{2}\bigl(\lvert\psi\rangle\langle\psi\rvert + \lvert\psi^\perp\rangle\langle\psi^\perp\rvert\bigr)$，合计

  $$
  \rho_{\mathrm{clone}} \;=\; \Bigl(\frac{2}{3} + \frac{1}{6}\Bigr)\lvert\psi\rangle\langle\psi\rvert + \frac{1}{6}\,\lvert\psi^\perp\rangle\langle\psi^\perp\rvert \;=\; \frac{5}{6}\,\lvert\psi\rangle\langle\psi\rvert + \frac{1}{6}\,\lvert\psi^\perp\rangle\langle\psi^\perp\rvert .
  $$

设输入的布洛赫矢量为单位向量 $\vv{r}$（于是 $\lvert\psi^\perp\rangle$ 对应 $-\vv{r}$）：

| 子系统 | 约化态的本征值 | 布洛赫矢量 | 与输入的保真度 $\langle\psi\rvert\rho\lvert\psi\rangle$ | 熵（比特） |
| :---: | :---: | :---: | :---: | :---: |
| 输入 | $1,\ 0$ | $\vv{r}$ | $1$ | $0$ |
| 克隆体一、克隆体二 | $\frac{5}{6},\ \frac{1}{6}$ | $\frac{2}{3}\,\vv{r}$ | $\frac{5}{6} \approx 0.8333$ | $0.6500$ |
| 机器比特 | $\frac{2}{3},\ \frac{1}{3}$ | $-\frac{1}{3}\,\vv{r}$ | $\frac{1}{3}$ | $\log_2 3 - \frac{2}{3} \approx 0.9183$ |

机器一行的本征值与熵即 [@thm-cloning-machine-spectrum] 的结论 2 与 3。数值核对（三个随机输入态）：克隆体保真度 $0.833333$，克隆体与机器的布洛赫收缩因子 $0.666667$ 与 $-0.333333$，机器谱 $\{0.333333,\ 0.666667\}$，行列式 $0.222222$；上式在计算基上的线性延拓与对一般 $\psi$ 的表达式只差整体相位，并保持内积。

由此可见，确定性精确克隆受 [@thm-no-cloning-overlap] 的 $z = z^2$ 判据阻断；而在上述近似克隆方案中，每个克隆体的布洛赫矢量均匀收缩到 $\frac{2}{3}$，机器比特则携带着长度为 $\frac{1}{3}$ 的反向布洛赫矢量与输入方向无关的熵 $\log_2 3 - \frac{2}{3} \approx 0.918$ 比特，三个边缘态的混合度均源于三体纯态纠缠。
:::

::: {.figure src="ch14-approx-clone"}
**近似克隆的代价：克隆体缩到 2/3，机器反向带走 1/3。** 琥珀色的点是球皮上的输入 $\vv{r}$；青色的箭头是每个克隆体的布洛赫矢量 $\frac{2}{3}\vv{r}$，落在青色虚线圆上；品红的箭头是机器比特的 $-\frac{1}{3}\vv{r}$，落在半径 $\frac{1}{3}$ 的品红虚线圆上。三个矢量由克隆等距求偏迹算出。文献结果，未在本书形式化；机器比特的谱见 [@thm-cloning-machine-spectrum]。
:::

[^trine-gram-criterion]: Chefles, Anthony, Richard Jozsa, and Andreas Winter. 2004. “On the Existence of Physical Transformations between Sets of Quantum States.” *International Journal of Quantum Information* 2 (1), 11–21. [10.1142/S0219749904000031](https://doi.org/10.1142/S0219749904000031).

[^trine-symmetric-program]: Dunjko, Vedran, and Erika Andersson. 2012. “Transformations between Symmetric Sets of Quantum States.” *Journal of Physics A: Mathematical and Theoretical* 45 (36), 365304. [10.1088/1751-8113/45/36/365304](https://doi.org/10.1088/1751-8113/45/36/365304).
