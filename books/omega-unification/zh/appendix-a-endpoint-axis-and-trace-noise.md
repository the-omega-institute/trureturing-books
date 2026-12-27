# G.12.3 端点轴等价类与迹噪声

以下给出在共同端点轴标架下可读的实际尖点输运数据。 [标量报告相同的两组比例](appendix-a-tip-joint-clock-and-transport.md#ou-body-intrinsic-tip-shape-ambiguity)

## 端点轴换标架保留哪些旋转数据 {#ou-body-intrinsic-tip-endpoint-frame}

固定切向三维空间内的有向登记端点轴 $e$，允许横向标架绕它转动。相对输运 $R$ 的旋转角满足 $0<\vartheta<\pi$ 时，下面一对观测可分类在此换标架下等价的旋转。
$$
\operatorname{tr}R,\qquad e\cdot V(R)
$$
迹确定 $\vartheta$。对有向旋转轴 $n$，反对称向量为 $V(R)=\sin\vartheta\,n$，故第二项确定 $e\cdot n$。任一绕 $e$ 固定轴的旋转可把 $n$ 的任一横向分量转到长度相同的另一个分量，给出所需的共轭。角为零时只有恒等旋转。角为 $\pi$ 时反对称向量为零，此时附加不变量 $e^\mathsf{T}Re=2(e\cdot n)^2-1$ 分类绕 $e$ 旋转下不定向的轴。这些结论针对旋转表示本身，也适用于由门字实现的移动标架。

在前节映射中用直接相对投影 $e\cdot V(R)=0$ 作为第二个观测，也能构造配对的比例组。原来的两个闭路旋转都为 $I+O(\epsilon^2)$，故与成对反对称报告的差为 $O(\epsilon^4)$，两者给出同一个极限映射。相同的不动点证明得到同一纵坐标处的两组精确比例，共有长度和迹，直接轴向投影为零。充分小尺度下两相对旋转的角都大于零且小于 $\pi$。对齐两个有向端点轴后，这两旋转通过绕该轴的旋转共轭。在共同的完整登记中，其输运向量在 $\gamma^{-3}$ 阶有差。

### 两个商空间坐标及其锐噪声界 {#ou-body-intrinsic-tip-endpoint-frame-noise}

取单位四元数提升，实坐标为 $c$，沿 $e$ 的虚部为 $z$，横向虚部范数为 $r$。置 $p=c+\mathrm i z$，则 $|p|^2=1-r^2$。提升变号使 $p$ 变为 $-p$，绕 $e$ 转动可对齐等长的横向分量。故复数平方 $p^2$ 确定等价类，取值范围为闭单位圆盘。它的两个实坐标是旋转观测
$$
\operatorname{Re}(p^2)=\tfrac12(\operatorname{tr}R-e^\mathsf{T}Re),\qquad
\operatorname{Im}(p^2)=e\cdot V(R).
$$
这由 $\operatorname{tr}R=4c^2-1$、$e^\mathsf{T}Re=1-2r^2$ 及 $e\cdot V(R)=2cz$ 得到。一个连续标量无法在此商空间单射。它在边界圆上的限制将给出到区间的同胚，但删去区间内点会使其断开，删去圆上一点仍连通。

两个此类等价类之间的射影弦距 $d$ 满足
$$
d^2=\min_{\sigma=\pm1}|p-\sigma p'|^2+(r-r')^2\ \le\ 2|p^2-(p')^2|.
$$
复数平方差可分解为 $(p-p')(p+p')$，两因子的模均不小于其中较小者。此外 $(r-r')^2\le|r^2-(r')^2|=\big||p^2|-|(p')^2|\big|$。故两个报告的误差均在 $\eta$ 内时，商空间一致恢复误差为 $O(\sqrt\eta)$。作配对下界，取恒等旋转与 $(c,z,r)=(\sqrt{1-t^2},0,t)$ 的提升。二者商报告相差 $t^2$，弦距至少为 $t$。

若要求每个报告都是一个固定参照的不变迹，充要数目为三个。要使其相对迹在绕 $e$ 转动时不变，参照的四元数提升须无横向分量。否则以纯横向单位虚部作候选提升，平方重叠随横向角变化。两个轴向参照迹给出 $(c,z)$ 上两个线性形式的平方。若两形式独立，恰使一个形式变号，就可得到报告相同的不同商空间点，并可同时缩放进入圆盘。两形式相关时至多给出一个独立标量。以 $1$、$e$ 及任一满足 $AB\ne0$ 的单位 $A+B e$ 为提升，三个参照迹确定 $c^2,z^2,cz$ 及 $p^2$。坐标登记 $e=i$ 时，可在两条纯原生参照 $1,i$ 之外使用有理轴向连接门 $(-7+24i)/25$。

### 以纯原生参考迹作仿射恢复 {#ou-body-intrinsic-tip-endpoint-native}

在坐标端点轴 $e=i$ 处，两个商空间坐标可由六个原始原生参照迹的仿射组合恢复。六是仿射恢复所需的最少数目。达到此数目时恰有四套参照集合。

记四元数坐标为 $(c,x,y,z)$。坐标参照 $1$ 和 $i$ 给出 $c^2$ 与 $x^2$。已知单位范数时，每条归一化半单位参照的迹为
$$
(c+s_1x+s_2y+s_3z)^2-1,\qquad s_1,s_2,s_3\in\{-1,1\}.
$$
平均 $s_1=1$ 的四个半单位参照迹，得到 $2cx$。因此这四个迹配合两个坐标迹即可恢复 $p^2=(c+\mathrm i x)^2$。

为证必要性，半单位二次型具有相同且正比于恒等的对角项。因此实坐标 $c^2-x^2$ 至少需要两条坐标参照。预算恰为两条时，它们改动的对角项只能是 $c,x$，因为仅去掉这两个指标才留下相同的目标对角元。虚坐标 $2cx$ 需要使用半单位参照迹的加权和。在八个符号三元组对应权重的 Walsh 展开中，一次或二次的六个系数除 $s_1$ 的系数外均须消失。余下形式为 $A+B s_1+D s_1s_2s_3$，其中 $B\ne0$。在固定 $(s_1,s_1s_2s_3)$ 的四个二元素组内，权重各自恒定。所得二乘二表格的两条对角线和相等。所以非零权重至少占两组，使用四个半单位。恰占两组时，该等式及 $B\ne0$ 给出四种选择。可以固定 $s_1$ 或 $s_2s_3$，各选一种符号。这涵盖全部最小集合。

### 原生原始报告的精确预算与一致稳定预算 {#ou-body-intrinsic-tip-endpoint-native-nonlinear}

在坐标轴 $e=i$ 下，允许任意反演算法时，精确恢复端点轴等价类仍至少需要六个互异的原生参照。成功的六参照组恰是上面的四个仿射构造。若要求对有界报告误差有一致 Lipschitz 界，则需要八个原生参照。每套成功的六参照或七参照组，其最坏误差仅为平方根阶。

精确有限分类使用如下几何检验。令 $E=\operatorname{span}\{1,i\}$，将参照分成正交补为 $U,W$ 的两组。若两个单位提升报告相同，其差与和正交并分别落入这样一对 $U,W$。反过来，两补空间中的任意非零正交向量可用同一比例缩放，作为两个单位提升的差与和，并给出相同报告。当且仅当这两个向量在 $E$ 上的投影均非零时，两个端点轴等价类不同。这是因为平面投影只模共同符号，而投影后的差与和正是这两个向量的投影。

任一投影秩为零时，该切分无此歧义。两秩均正且有一个为二时存在歧义。在另一空间取一个投影非零的向量。它的内积泛函之核的余维至多为一，无法包含于秩二投影之核。两秩均为一时，令 $\alpha,\beta$ 为 $U,W$ 投影的非零线性坐标。当且仅当 $U\times W$ 的内积是 $\alpha\otimes\beta$ 的非零倍数时，无此歧义。为证必要性，任取满足 $\alpha(u)\ne0$ 的 $u$，$W$ 上的泛函 $\langle u,\cdot\rangle$ 必须是 $\beta$ 的非零倍数，否则其核含有 $\beta$ 非零的向量。线性使倍数关系延伸到全部 $u$，且倍数泛函本身须为 $\alpha$ 的非零倍数。反向由该乘积直接得出。在实验仓库根目录运行 `python3 experiments/ch39-omega-research/replay/native-endpoint-quotient-certificate.py`，按此检验穷举至七个参照的全部子集。成功的七参照组为四个最小构造各添一条参照，或使用相同四个半单位配坐标参照 $1,j,k$ 或 $i,j,k$。

为作噪声下界，从 $E$ 内的单位提升出发，加入长度为 $t$ 的横向分量，并将其平面分量乘以 $\sqrt{1-t^2}$。所有坐标参照的变化均为 $t^2$ 阶。若半单位组固定 $s_1$，在 $E$ 中选取垂直于公共参照投影的初始提升。若还有一条半单位参照，再使横向方向垂直于该参照的横向投影。若半单位组固定 $s_2s_3$，则选垂直于公共横向直线的横向方向。若另有半单位参照，可使初始提升垂直于该参照在 $E$ 中的投影。两类的所有报告一阶改变量都为零，而商空间弦距至少为 $t$。这证明即使使用各条原始数值，下界仍为 $\sqrt\eta$ 阶。前述仿射组合给出同阶上界，七参照组遗漏的平面平方可用已知单位范数恢复。

为得到 Lipschitz 构造，取 $1,i$、四个满足 $s_1=1$ 的半单位，以及两个满足 $s_1=-1$、$s_2=1$ 且 $s_3$ 各取一符号的半单位。记 $p=(c,x)$、$w=(y,z)$、$a=c+x$ 与 $b=c-x$。前六报告对四个半单位按符号平均，给出 $pp^\mathsf T$、$yz$、$ay$ 及 $az$。在两个新增迹中扣除 $b^2$、$y^2+z^2$ 与已知带符号交叉项，给出 $b(y+z)$、$b(y-z)$。故观测还给出全部 $pw^\mathsf T$。若两个单位提升的报告接近，则要么两者的平面范数都离零有正距离，要么两者的横向范数都离零有正距离，因为平面范数平方差受报告差的常数倍控制。在第一种情形下，$pp^\mathsf T$ 在符号意义下以 Lipschitz 精度恢复 $p$，且 $\|pw^\mathsf T\|_{\mathrm F}/\|p\|$ 恢复横向范数。第二种情形下，由单位范数恒等式以 Lipschitz 精度恢复横向范数，再以该范数除 $pw^\mathsf T$。两个单位横向因子的内积绝对值至多为一，因此归一化张量的 Frobenius 距离控制平面坐标的射影距离。两种估计给出一致线性商弦距界。在正则商空间点作光滑扰动给出匹配的线性下界。

## 未知共同标架下的两次普通路线调用 {#ou-body-shared-frame-ordinary-pair}

两条闭路分别落在同一共轭类，仍可保留相互之间的输运关系。[腰部的同报路线](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)给出这样的几何实例。若只能各运行一次普通路线，单态比较能读出相对输运的射影标量，并且在下述随机标架模型中达到精确最优风险。

`MODEL` 固定已知的两条基点闭路，均包含同一返回腿，其 $SU(2)$ 提升写为

$$
U=wI+\mathrm i a\sigma_u,\qquad V=wI+\mathrm i a\sigma_v,
\qquad w,a\ge0,\quad w^2+a^2=1,\quad u\cdot v=\kappa\in[-1,1].
$$

这里 $u,v$ 是单位三维向量，$\sigma_n=n\cdot(\sigma_x,\sigma_y,\sigma_z)$ 是 Pauli 矩阵组合。一次路线调用提供普通自旋量子比特信道 $X\mapsto UXU^\dagger$ 或 $X\mapsto VXV^\dagger$。每对曝光前，独立抽取隐藏的 Haar 元素 $G\in SU(2)$，两次调用分别使用同一个共轭 $GUG^\dagger$、$GVG^\dagger$。$G$ 独立于假设和曝光前全部量子存储，实验者没有与 $G$ 相关的旁寄存器或对它的访问。假设 $h=0$ 时，参照和待测路线都为 $U$；$h=1$ 时，参照为 $U$，待测为 $V$，先验各为 $1/2$。

允许任意输入、输出辅助寄存器和量子存储，以及两次调用之间任意已知、与假设无关的量子仪器。所有制备与处理规则均不依赖未知假设。保留仪器的全部经典结果后，它是一个完全正保迹映射 $\mathcal M$。每对内恰有一次参照调用和一次待测调用，采用第一次调用前选定的任一定序；允许的省略或提前停止可用不再读取的辅助比特补齐调用。路线内部不可访问，调用既无逆路线或受控路线，也无相干叠加的调用顺序。

`ARGUED` 令

$$
s=\tfrac12\operatorname{tr}(U^\dagger V)=w^2+a^2\kappa,
\qquad \delta=\arccos s\in[0,\pi],\qquad p=1-s^2=\sin^2\delta.
$$

任意允许策略的两输出态 $\rho_0,\rho_1$ 均满足 $\|\rho_1-\rho_0\|_1/2\le p$，且此界可达。因此一对调用的最优等先验错误率精确为

$$
R_1^*=\frac{1-p}{2}=\frac{s^2}{2}.
$$

射影相对标量 $s^2$ 不受共同共轭或任一提升变号影响；这里的 $U^\dagger V$ 用于计算不变量，无须作为路线执行。分别观察任一单次调用的 Haar 平均信道均无假设信息。若两次调用各自抽取独立标架，则整个两调用过程也无信息。

若在同一假设下连续 $n$ 对各用独立的新共同标架，每对内的两次调用相邻，跨对允许任意量子存储、纠缠和经典反馈，则最优等先验风险满足

$$
\max\{0,(1-np)/2\}\ \le\ R_n^*\ \le\ (1-p)^n/2.
$$

::: proof
先看无信息结论。对单位方向 $n$，定义

$$
\begin{aligned}
\mathcal C_n&=w^2\operatorname{Id}+a^2\mathcal P_n+wa\mathcal L_n,\\
\mathcal P_n(X)&=\sigma_nX\sigma_n,\qquad
\mathcal L_n(X)=\mathrm i[\sigma_n,X].
\end{aligned}
$$

Haar 平均使一次矩为零，二次矩为 $\delta_{ij}/3$，故两条路线的单调用平均都为 $\overline{\mathcal C}=w^2\operatorname{Id}+(a^2/3)\sum_{j=x,y,z}\mathcal P_{e_j}$。独立标架下，即使有任意 $\mathcal M$，两假设的过程均为 $\overline{\mathcal C}\mathcal M\overline{\mathcal C}$，其中未调用寄存器上补恒等映射。独立刷新此实验任意多对也保持完全相同。

为达到共同标架的界，制备 $\lvert\Psi^-\rangle=(\lvert01\rangle-\lvert10\rangle)/\sqrt2$，一比特通过参照，另一比特通过待测，再测量是否仍为单态。对任意 $U\in SU(2)$，$(U\otimes U)\lvert\Psi^-\rangle=\lvert\Psi^-\rangle$，且

$$
\langle\Psi^-\rvert(U\otimes V)\lvert\Psi^-\rangle
=\tfrac12\operatorname{tr}(U^\dagger V)=s.
$$

所以每个隐藏标架下，非单态结果在 $h=0$ 时概率为零，在 $h=1$ 时概率为 $p$。非单态时判 $h=1$，否则判 $h=0$，错误率为 $(1-p)/2$。这使用 Andersson、Jex 与 Barnett 的双量子比特单态比较法，*Comparison of unitary transforms*（2003），[DOI:10.1088/0305-4470/36/9/310](https://doi.org/10.1088/0305-4470/36/9/310)；所核对的 [arXiv:quant-ph/0208153v1](https://arxiv.org/abs/quant-ph/0208153v1) §II.2，式 (21)–(26) 给出单态及其不同变换检出概率。下面给出本模型中涵盖任意中间仪器的上界。

设 $\chi\in SO(3)$ 为 $G$ 的像，$r=\chi u$、$t=\chi v$。先调用参照时，两假设的差映射为

$$
\Delta_{\mathcal M}
=\mathbb E[(\mathcal C_t-\mathcal C_r)\mathcal M\mathcal C_r].
$$

右侧第一调用中的恒等项因两边缘平均相同而消失。绕 $u,v$ 所张平面的法向转 $\pi$ 可同时使两向量变号；共线时取任一垂直轴。Haar 不变性使 $(r,t)$ 与 $(-r,-t)$ 同分布。$\mathcal P$ 为偶、$\mathcal L$ 为奇，因此混合项也消失，只留下

$$
\begin{aligned}
\Delta_{\mathcal M}
={}&a^4\mathbb E[(\mathcal P_t-\mathcal P_r)\mathcal M\mathcal P_r]\\
&+w^2a^2\mathbb E[(\mathcal L_t-\mathcal L_r)\mathcal M\mathcal L_r].
\end{aligned}
$$

给定 $r$，$t$ 在 $r\cdot t=\kappa$ 的圆上均匀。取 $r^\perp$ 中任一正交单位对 $e,f$，其条件一、二次矩给出

$$
\begin{aligned}
\mathbb E[\mathcal P_t-\mathcal P_r\mid r]
&=(1-\kappa^2)[(\mathcal P_e+\mathcal P_f)/2-\mathcal P_r],\\
\mathbb E[\mathcal L_t-\mathcal L_r\mid r]
&=(\kappa-1)\mathcal L_r.
\end{aligned}
$$

确切地，$t=\kappa r+\sqrt{1-\kappa^2}(e\cos\phi+f\sin\phi)$，对均匀 $\phi$ 平均即可；$\kappa=\pm1$ 时圆缩为一点，同式仍成立。以 $\|\cdot\|_\diamond$ 表示允许任意辅助系统的稳定迹范数。完全正保迹映射及 Pauli 共轭的该范数为一；左右乘 $\sigma_r$ 的范数各为一，故 $\|\mathcal L_r\|_\diamond\le2$。条件平均、三角不等式和复合的次乘性于是给出

$$
\begin{aligned}
\|\Delta_{\mathcal M}\|_\diamond
&\le2a^4(1-\kappa^2)+4w^2a^2(1-\kappa)\\
&=2(1-\kappa)a^2[2w^2+(1+\kappa)a^2]\\
&=2[1-(w^2+a^2\kappa)^2]=2p.
\end{aligned}
$$

先调用待测时，差映射改为 $\mathbb E[\mathcal C_r\mathcal M(\mathcal C_t-\mathcal C_r)]$。同一边缘与奇偶消去后，余下 $\mathcal P_r\mathcal M(\mathcal P_t-\mathcal P_r)$ 和 $\mathcal L_r\mathcal M(\mathcal L_t-\mathcal L_r)$；给定同一个 $r$ 使用上述条件矩，得到相同界。已知交换可把不同被调用比特送入统一调用寄存器。仪器的条件反馈包含在固定的 $\mathcal M$ 及其经典记录中，因此此估计涵盖任意辅助输入及全部无条件策略，不能通过只保留某个测量分支提高总判别率。初态、末端处理和测量的迹范数收缩给出输出半迹距至多 $p$。等先验二元态判别公式 $R=(1-\|\rho_1-\rho_0\|_1/2)/2$ 与单态构造合起来证明精确最优值。

所有边界均包含在计算中。$a=0$ 时两信道恒等；$\kappa=1$ 时两提升相同；$w=0,\kappa=-1$ 时两提升相反，仍是同一信道。由于 $s$ 是两个单位四元数提升的欧氏内积，$p=0$ 当且仅当 $V=\pm U$，即两普通信道相同，此时任何对数的风险均为 $1/2$。$p=1$ 当且仅当 $s=0$，单态测量一对即可精确判别。

对独立刷新标架的 $n$ 对，把全 $h=0$ 过程逐对替换为 $h=1$。每次替换前的任意存储均独立于该对的新标架；刚证得的辅助系统一致界使每次输出半迹距至多增加 $p$。后续处理收缩迹距，故混合过程的望远镜求和给出半迹距至多 $\min\{1,np\}$，即所述风险下界。每对独立使用单态，任一非单态结果就判 $h=1$，其错误率为 $(1-p)^n/2$，给出上界。零对时风险为 $1/2$。固定 $0<\epsilon<1/2$ 且 $0<p<1$，达到风险至多 $\epsilon$ 的最小对数 $N_\epsilon$ 满足

$$
\left\lceil\frac{1-2\epsilon}{p}\right\rceil
\le N_\epsilon\le
\left\lceil\frac{\log(2\epsilon)}{\log(1-p)}\right\rceil.
$$

因此 $p\to0$ 时 $N_\epsilon=\Theta(p^{-1})$。此处给出阶数和上下界，并未给出一般 $n$ 对的精确最优风险。跨对保持同一个隐藏标架时，旧存储可与下一对标架相关，望远镜论证所用的独立性不再成立。
:::

应用于[腰部同半径、同轴量的分支](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)，取参照 $q_1$，待测 $q_1$ 或 $q_3$。源构造在共同物理标架中给出正标量、相同虚半径、相同端点、实际弧长与恒速时长。经典 RH 输入 [@thm-ou-ch03-imported-rh] 用于选择充分大的正零点纵坐标，源段落的 Cayley 标定给出

$$
\delta=\frac{\gamma^{-4}}{192}+O(\gamma^{-6}),\qquad
p=\frac{\gamma^{-8}}{36864}+O(\gamma^{-10}).
$$

故在这里指定的无噪自旋信道实验中，每对独立刷新共同标架时，固定错误率的最优预算为 $\Theta(\gamma^8)$ 对，每对两次普通调用。源段落可执行相对闭环时读到的同一个 $\sin^2\delta$，现在由两次前向调用的单态比较读出。几何与 RH 提供路线及标定；提供相干量子比特、辅助系统和单态测量属于这里另列的读出模型，不由几何提升或 RH 自动构成，也不据此断言 TFT 或 $\Omega$-FRACTRAN 控制器可原生实现任意连续输运。

## 共同标架寿命与普通调用预算 {#ou-body-shared-frame-lifetime}

`MODEL / ARGUED` 同一个隐藏标架若能保持多对调用，可以把每条路线的小旋转先累积，再比较两个输运。对上节同标量、同共轭类的 $U,V$，下面给出这种收益的匹配上下界。它沿用[标架保持时间](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-frame-memory)中的分块思路，但信息来自两条路线的相对方向，适用于此处各自 Haar 平均完全相同的路线。以下是模型内的手工证明。

固定 $0<c_0\le2$，设 $-1\le\kappa\le1-c_0$，$a>0$ 充分小，并置 $\theta=\arcsin a$，故 $U=\exp(\mathrm i\theta\sigma_u)$、$V=\exp(\mathrm i\theta\sigma_v)$。沿用上节等先验假设：参照总为 $U$，待测在 $h=0$ 时为 $U$，在 $h=1$ 时为 $V$。几何数据已知至一个共同隐藏标架。

给定整数 $m\ge1$，实验者在首次调用前选定一个确定性日程，将 $N$ 次普通调用分为相邻的块，长度满足

$$
1\le L_j\le2m,\qquad \sum_jL_j=N.
$$

每块开始时独立抽取一个均匀 Haar 标架 $G_j\in SU(2)$，独立于假设及全部入块存储；该块所有调用都用同一个共轭，且没有与标架相关的旁信息。时间顺序固定，每个调用槽的参照或待测标签可由此前经典记录选择。允许任意辅助系统、跨块量子存储和与假设无关的完全正保迹处理，包括保存全部结果的仪器与反馈；不提供逆路线、受控路线、相干路线选择或相干调用顺序。每次参照或待测调用都计一，提前停止的策略可在余下槽中用不再读取的辅助比特补齐。

这里 $m$ 是一个共同标架最多容纳的调用对数，即最多 $2m$ 次调用；它不是量子存储容量或物理时间。块长由实验者预先选择，不随观测结果调整。这是可选择块长的寿命上限模型；若实际重置由外界任意安排，单凭同一个上限不能保证下述上界。

令 $N_\epsilon^*(a,m,\kappa)$ 为在这些日程与策略中，达到等先验平均错误率至多固定 $0<\epsilon<1/2$ 的最小最坏情况总调用数。则一致于所有整数 $m\ge1$ 及上述 $\kappa$，有

$$
N_\epsilon^*(a,m,\kappa)
=\Theta_{\epsilon,c_0}\!\left(\max\left\{a^{-1},\frac1{ma^2}\right\}\right)
\qquad(a\downarrow0).
$$

::: proof
先证明对任意允许策略的下界。固定实际的 $a,u,v$ 和全部处理规则，包括依赖已知 $a$ 的规则，再把每次调用的角度替换为变量 $t$。对单位向量 $n$，记

$$
\mathcal C_n(t)(X)=e^{\mathrm i t\sigma_n}Xe^{-\mathrm i t\sigma_n},\qquad
\mathcal L_n(X)=\mathrm i[\sigma_n,X].
$$

由于 $\|\sigma_n\|=1$，稳定迹范数满足 $\|\mathcal L_n\|_\diamond\le2$，从而 $\|\mathcal C_n'(t)\|_\diamond\le2$、$\|\mathcal C_n''(t)\|_\diamond\le4$；每个实数 $t$ 处的 $\mathcal C_n(t)$ 都是完全正保迹映射。经典标签选择在已退相干的记录寄存器上逐块作用，并保留该记录。块对角矩阵的迹范数相加，故这些导数界对标签条件调用仍成立，包括任意辅助寄存器；必要的经典退相干本身范数为一。这没有提供对路线的相干控制。

先固定完整的隐藏标架序列。每次待测调用的两个假设信道各距恒等信道至多 $2\theta$，故彼此菱形范数距离至多 $4\theta$；参照调用相同。将整个过程逐调用替换，前缀存储任意，后续处理收缩迹距，得到最终两态的半迹距 $D=\|\rho_1-\rho_0\|_1/2\le2N\theta$。对标架平均仍保留此界，故即使标架保持整个日程，也需要 $\Omega_\epsilon(a^{-1})$ 次调用。

再看一个长度为 $L$ 的新块。记 $T_{h,G}(t)$ 为含全部中间处理和经典记录的块信道，$\chi\in SO(3)$ 为 $G$ 的像。在 $t=0$ 处所有调用均为恒等，所以 $T_{h,G}(0)$ 是一个共同的、不依赖 $G$ 的信道。乘积的一阶导数每项只含一个生成元，其余调用为恒等。Haar 均匀性给出

$$
\mathbb E_G\sigma_{\chi u}=\mathbb E_G\sigma_{\chi v}=0,
\qquad \mathbb E_G T_{h,G}'(0)=0.
$$

第一式对每个经典标签分别成立；夹在生成元两侧的固定处理不依赖 $G$，故第二式成立。块内早先结果对以后标签的影响已经包含在这些完全正保迹映射中，不能另对某个块内结果条件化后再假定标架均匀。二阶乘积导数包含 $L$ 个二阶项和 $L(L-1)$ 个有序的一阶配对项，因而对任意辅助输入一致有

$$
\|T_{h,G}''(t)\|_\diamond
\le4L+4L(L-1)=4L^2.
$$

此界也允许在 Haar 平均下逐项求导。令 $\overline T_h(t)=\mathbb E_GT_{h,G}(t)$。在零点展开的积分余项给出

$$
\begin{aligned}
\|\overline T_h(\theta)-\overline T_h(0)\|_\diamond
&\le\int_0^\theta4L^2(\theta-t)\,dt=2L^2\theta^2,\\
\|\overline T_1(\theta)-\overline T_0(\theta)\|_\diamond
&\le4L^2\theta^2.
\end{aligned}
$$

块长和边界预先固定，新标架独立于入块存储，故可把整个策略写成这些平均块信道的复合，存储与反馈全部保留。逐块替换并用后续信道的收缩性，得到

$$
D\le2\theta^2\sum_jL_j^2\le4mN\theta^2.
$$

这一步不要求各块的输入态或输出记录独立。充分小的 $a$ 满足 $a\le\theta\le2a$。两种下界合起来给出 $D\le\min\{1,4Na,16mNa^2\}$；风险至多 $\epsilon$ 必须有 $D\ge1-2\epsilon$，于是得到所需的最大值下界。二阶估计对所有块长都成立，不需要额外假设 $ma\le1$。

为达到同阶上界，固定 $c=\pi/8$，取

$$
k=\min\{m,\lfloor c/a\rfloor\}.
$$

充分小的 $a$ 使 $k\ge1$ 且 $k\theta\le\pi/4$。每个长 $2k$ 的块制备一对单态，先让一半连续经过 $k$ 次参照，再让另一半连续经过 $k$ 次待测，最后测量是否仍为单态。整个日程只有定序的前向调用。在 $h=0$ 时，$U_G^k\otimes U_G^k$ 保持单态，其中 $U_G=GUG^\dagger$。在 $h=1$ 时，单态振幅为

$$
s_k=\tfrac12\operatorname{tr}((U^k)^\dagger V^k)
=\cos^2(k\theta)+\kappa\sin^2(k\theta).
$$

因此非单态概率在两个假设下分别为零和

$$
\begin{aligned}
p_k&=1-s_k^2\\
&=(1-\kappa)\sin^2(k\theta)
\left[2-(1-\kappa)\sin^2(k\theta)\right]
\asymp_{c_0}(ka)^2.
\end{aligned}
$$

确切地，$\sin^2(k\theta)\le1/2$，故方括号位于 $[1,2]$；再用 $c_0\le1-\kappa\le2$ 及 $2x/\pi\le\sin x\le x$（$0\le x\le\pi/4$）得到一致可比性，包括 $\kappa=-1$。概率不依赖隐藏标架。独立块重复 $J=\lceil\log(1/(2\epsilon))/p_k\rceil$ 次，只要出现非单态就判 $h=1$，否则判 $h=0$，风险为 $(1-p_k)^J/2\le\epsilon$。由于 $p_k\le1$，总调用数满足

$$
2kJ=O_{\epsilon,c_0}\!\left(\frac1{ka^2}\right)
=O_{\epsilon,c_0}\!\left(\max\left\{a^{-1},\frac1{ma^2}\right\}\right),
$$

其中 $k\asymp\min\{m,a^{-1}\}$ 的常数独立于 $m$。这完成上下界证明。
:::

在[实际腰部同报分支](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)，经典 RH 输入及源段落的 Cayley 标定仍是前提；它们给出

$$
a(\gamma)=\frac{\sqrt2}{384}\gamma^{-4}+O(\gamma^{-6}),\qquad
\kappa(\gamma)\longrightarrow0.
$$

因此对充分大的正零点纵坐标，一致于所有整数 $m\ge1$，普通调用预算为

$$
N_\epsilon^*(\gamma,m)=\Theta_\epsilon\!\left(\max\left\{\gamma^4,\frac{\gamma^8}{m}\right\}\right).
$$

$m=1$ 时，上界用 $k=1$，即上节的单对实验，恢复 $\Theta(\gamma^8)$ 总调用阶。在 $m\ll\gamma^4$ 区间，预算为 $\gamma^8/m$ 阶；交叉尺度为 $m\asymp a^{-1}\asymp\gamma^4$，此后预算饱和在 $\Theta(\gamma^4)$。实现该饱和预算只需每块 $k\asymp\gamma^4$ 次参照及同样次数待测，不必用满更长的寿命。若同一个 Haar 隐藏标架保持整个日程，逐调用下界仍成立，且重复上述单态实验的概率不依赖标架，同样达到 $\Theta(\gamma^4)$。

此前[主角不同路线的标架寿命比较](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-frame-memory)给出 $\Theta(\max\{\gamma^2,\gamma^4/B\})$，其中 $B$ 按单次调用计寿命。此处寿命上限为 $2m$，路线各自的共轭类相同，而小旋转振幅降为 $\gamma^{-4}$ 阶；参照与待测的共同标架关系使预算变为上式。这个比较给出固定错误率的阶数，不给出一般有限预算的精确最优风险或首项常数。

零调用的风险为 $1/2$；$a=0$ 或 $\kappa=1$ 时两普通信道相同，任何预算仍为 $1/2$。即使 $m\ge1$，若外界强制所有块均为单次调用，两标签的 Haar 平均信道相同，任意跨块策略也无信息。这说明可预选块长与独立新标架是结论的有效假设。这里的读出和存储能力仍采用上节无噪信道模型；调用数不等同于物理门数或经过时间，也不据此推广到任意标架分布或实际硬件。

## 原生有限共享标架：保留的预算与精确风险的差别 {#ou-body-native-shared-frame}

`MODEL / ARGUED` 把隐藏 Haar 标架换成精确均匀的原生四面体标架，一次调用的平均信道、独立标架下的无信息结论及上节的寿命预算均保留。小角度下，任意固定日程的最优风险也有一致误差界；但单对调用的有限角精确 Haar 风险一般不保留。以下给出完整的模型内推导，并在实际腰部分支比较两种原生抽样。

**原生共轭与路线供应。** 沿用[原生 Hamiltonian 槽与双侧编码](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-native-timing)：对原生单位 $c$，对角槽 $H_{c,c}$ 在编码旋子上实现 $D_c(q)=cq\bar c$。对八个半单位中的地址 $(A,B)$，先施加 $D_{\bar B}$，再施加 $D_A$，得到

$$
D_A D_{\bar B}(q)=(A\bar B)q\overline{A\bar B}.
$$

两槽都原生，因为 $\bar B$ 仍在这八个标签中。[既有地址重加权](appendix-a-native-haar-moment-denominators.md#ou-native-projective-sixth-moment)对偶、奇 Hamming 距离的每个地址分别赋概率 $1/96$、$1/48$。偶地址在四条坐标线上各有八个原像，奇地址在其余八条线上各有四个原像，故 $G=A\bar B$ 的射影线精确均匀于 $2T/\{\pm1\}$；可独立添一个公平提升符号得到均匀 $2T$，共轭无需这个符号。

路线供应另作 `MODEL` 规定：本节的 $U,V$ 是已供应的普通自旋子信道，原生字只供应其共同标架共轭。它不把任意连续路线综合为有限 TFT 或双侧 $\Omega$-FRACTRAN 字，也不把共轭槽数计作路线调用数。保留上节的访问与存储能力；抽样律不随固定路线参数、假设或先验改变，每次新抽样独立于全部入块记忆，且无标架相关旁信息。

把十二个共轭旋转记为 $T$。每个 $R\in T$ 唯一写成 $D C^j$，其中 $j=0,1,2$，$C$ 循环置换三个坐标，$D=\operatorname{diag}(s_1,s_2,s_3)$，$s_i=\pm1$ 且 $s_1s_2s_3=1$。均匀独立取 $D,j$ 时，$\mathbb E s_i=0$、$\mathbb E s_i s_k=\delta_{ik}$，再平均循环置换，得到

$$
\mathbb E_T R=0,\qquad
\mathbb E_T(Ru)_i(Rv)_j=\frac{u\cdot v}{3}\delta_{ij}.
$$

因此前文的 $\mathcal C_n=w^2\operatorname{Id}+a^2\mathcal P_n+wa\mathcal L_n$ 在任一单位轴上的平均均为 $w^2\operatorname{Id}+(a^2/3)\sum_i\mathcal P_{e_i}$，与 Haar 完全相同。若每次调用各用独立新标架，把每个调用替换为这个公共平均信道，按时间归纳即得两假设的完整过程相同。归纳保留所有量子记忆和反馈记录，故任意先验均不能从数据更新，等先验风险为 $1/2$。

**寿命预算与风险转移。** 上节逐调用下界不使用抽样律；块内一阶项抵消只使用 $\mathbb E R=0$；二阶导数界逐标架成立；单态实验也逐标架成立。因此其证明原样给出，对 $-1\le\kappa\le1-c_0$、$0<c_0\le2$，均匀于 $m\ge1$，

$$
N_{\epsilon,T}^*(a,m,\kappa)
=\Theta_{\epsilon,c_0}\!\left(\max\{a^{-1},(ma^2)^{-1}\}\right).
$$

实际腰部分支仍以[经典 RH 与 Cayley 标定](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)为输入，$a=(\sqrt2/384)\gamma^{-4}+O(\gamma^{-6})$、$\kappa\to0$，故预算仍为 $\Theta_\epsilon(\max\{\gamma^4,\gamma^8/m\})$。这一步只需一阶矩为零，不需要 Haar 的完整分布。

二阶矩还给出更强的风险比较。固定上节的一个块长 $L$ 及全部策略规则，将每次调用的角度换成变量 $t$，记包含所有反馈记录的块信道为 $T_{h,R}(t)$，并令 $\theta=\arcsin a$。在零点，$j=1,2$ 阶导数的每个乘积项是 $R$ 的 $j$ 次齐次多项式：每个生成元 $\mathcal L_{Rn}$ 线性于 $R$，固定仪器与记录控制不依赖 $R$。上述矩等式因此使两种标架律的零、一次、二次导数平均相同。这里比较完整仪器，不在已观测的块内分支上重新假定均匀性。

对任意实 $t$，一次调用的 $k$ 阶导数范数至多 $2^k$；乘积法则和多项式系数求和给出

$$
\|T_{h,R}^{(3)}(t)\|_\diamond
\le \sum_{k_1+\cdots+k_L=3}
\frac{3!}{k_1!\cdots k_L!}\prod_{i=1}^L2^{k_i}
=(2L)^3.
$$

经典标签控制在保留记录的直和块上满足同一界，任意辅助寄存器也不改变它。以下下标 $H$ 表示归一化 Haar 标架律。对两种平均信道各用二阶 Taylor 公式，其积分余项各至多 $(2L)^3\theta^3/6$，故每个假设均满足

$$
\|\overline T_{h,T}(\theta)-\overline T_{h,H}(\theta)\|_\diamond
\le\frac83L^3\theta^3.
$$

每块新标架独立于入块记忆，故可逐块望远镜比较。对同一策略与末次二元测量，每个假设下事件概率之差至多相应信道差的一半。若 $R_T^*,R_H^*$ 表示最优等先验风险，则对固定日程有

$$
|R_T^*-R_H^*|\le\frac43\theta^3\sum_jL_j^3.
$$

该界一致于全部策略；对同一可选策略集合取下确界仍成立。再允许预选满足 $L_j\le2m$、$\sum_jL_j=N$ 的日程，由 $\sum_jL_j^3\le4m^2N$ 得

$$
|R_T^*(N,m)-R_H^*(N,m)|\le\frac{16}3\theta^3m^2N.
$$

特别地，$ma=o(1)$ 且 $N=O((ma^2)^{-1})$ 时风险差为 $o(1)$。对一参照一待测，记最优输出半迹距为 $D_T^*=1-2R_T^*$；取 $L=2$ 并用逐标架单态下界，得到 $p\le D_T^*\le p+O(a^3)$。所以实际分支的最优单对风险为

$$
R_{1,T}^*(\gamma)=\frac12-\frac{\gamma^{-8}}{73728}+O(\gamma^{-10}).
$$

这保留首项；对固定实际物理轴，下节的[坐标参照轴精确等式](#ou-body-native-coordinate-reference-risk)还确定了所有充分大有限 $\gamma$ 的最优风险。

**两次调用已能破坏精确 Haar 等式。** 考虑命题“上述单对最优风险对均匀 $T$ 仍恒等于 $s^2/2$”。取 $w=1/2$、$a=\sqrt3/2$、$u=(1,1,1)/\sqrt3$、$v=-u$，两提升都是 Hurwitz 半单位。参照轴的 $T$ 轨道由四个符号向量 $\eta\in\{\pm1\}^3$、$\eta_1\eta_2\eta_3=1$ 给出，各概率 $1/4$。写

$$
U_\eta=\frac{I+\mathrm i\sum_j\eta_j\sigma_j}{2},\qquad
\lvert J_\eta\rangle=(U_\eta\otimes I)\lvert\Phi^+\rangle,
\qquad \lvert\Phi^+\rangle=\frac{\lvert00\rangle+\lvert11\rangle}{\sqrt2}.
$$

其内积为 $(1+\eta\cdot\zeta)/4$；不同的两个符号向量内积为 $-1$，故四个 $J_\eta$ 正交。参照调用作用于 Bell 对的一半，测量这两个寄存器即精确识别参照信道，足以确定待测在两假设下是 $U_\eta$ 或 $U_\eta^\dagger$。再用另一 Bell 对调用待测。条件纯输出的内积为 $\operatorname{tr}(U_\eta^{\dagger2})/2=-1/2$，因而可达半迹距 $\sqrt3/2$。

这也是最优值：额外免费公布整个标架只会帮助实验者，此时参照调用是已知操作，只剩一次待测调用。相对酉的两个本征值为 $-1/2\pm\mathrm i\sqrt3/2$。任意纯系统与辅助输入的输出内积是它们的凸组合，模至少 $1/2$，故半迹距至多 $\sqrt3/2$。混态由凸性覆盖，固定前后处理由迹距收缩覆盖，两种调用顺序均如此。因此

$$
R_{1,T}^*=\frac{2-\sqrt3}{4}<\frac18=R_{1,H}^*.
$$

一次调用时两平均信道相同，所以两次调用是出现差别的最小调用数。四面体旋转保留三次多项式 $xyz$，也直接说明二阶矩匹配不能推广成完整 Haar 矩匹配。

**实际腰部轴上的另一种原生抽样。** 只均匀抽偶地址，即每个偶地址概率 $1/32$，得到由恒等元和三个坐标半转组成的均匀 Klein 四群 $V_4$。仍有 $\mathbb E_{V_4}R=0$，故同一寿命预算保留；但二阶矩不再各向同性，一次调用的平均信道可因路线轴而异。以下最优值仍限于一参照一待测的单对模型。

固定原生坐标 $x=e_m,y=e_a,z=e_z$，[源分支的两虚部方向](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)满足 $u\to-e_z,v\to e_y$。若自旋子矩阵表示采用相反的 Pauli 符号，两轴同时反号，下述概率与界均不变。在极限轴处，$V_4$ 下两次 $h=0$ 调用的 $z$ 符号相同，而 $h=1$ 的 $z,y$ 符号独立公平。将两个查询比特制备为 $\Phi^+$，各调用一次并测量 Bell 基，按 $\Phi^+,\Phi^-,\Psi^-,\Psi^+$ 排列的概率为

$$
\begin{aligned}
P_0&=((w^2-a^2)^2,\ 4w^2a^2,\ 0,\ 0),\\
P_1&=(w^4,\ w^2a^2,\ w^2a^2,\ a^4).
\end{aligned}
$$

两酉作用在 Bell 态上的展开项合并到这四个基向量上；符号平均消去不同 Bell 分量之间的交叉项。$a^2<2w^2$ 时，上列概率的半 $\ell^1$ 距恰为 $3w^2a^2$。

为覆盖一般允许策略，令 $r=Ru,t=Rv$，先调用参照。按前文信道分解展开，并由一阶矩为零消去 $w^3a\mathbb E(\mathcal L_t-\mathcal L_r)\mathcal M$，得到一致于所有 CPTP $\mathcal M$ 的式子

$$
\begin{aligned}
\Delta_{\mathcal M}
=w^2a^2\bigl\{&\mathbb E[(\mathcal P_t-\mathcal P_r)\mathcal M]\\
&+\mathbb E[(\mathcal L_t-\mathcal L_r)\mathcal M\mathcal L_r]\bigr\}
+O_\diamond(a^3).
\end{aligned}
$$

这里余项范数至多 $8wa^3+2a^4$。在极限轴处，花括号内的边际项为 $(\mathcal P_y-\mathcal P_z)\mathcal M$，范数至多 $2$；交叉项因独立符号化为 $-\mathcal L_z\mathcal M\mathcal L_z$，范数至多 $4$。先调用待测时各项反向放置，界相同。

这些界也一致控制移向实际轴的极限：$\|\mathcal P_n-\mathcal P_{n'}\|_\diamond\le2\|n-n'\|$、$\|\mathcal L_n-\mathcal L_{n'}\|_\diamond\le2\|n-n'\|$，且 $R$ 等距，故花括号的变化至多常数乘 $\|u+e_z\|+\|v-e_y\|$，独立于 $\mathcal M$。于是任何策略半迹距至多 $3a^2+o(a^2)$；同一展开用于固定 Bell 探针及其测量，给出匹配下界。实际零点分支上因此有

$$
D_{1,V_4}^*=3a^2+o(a^2)
=\frac{\gamma^{-8}}{24576}+o(\gamma^{-8}),\qquad
D_{1,T}^*=2a^2+o(a^2).
$$

这比较同一实际路线、两个普通调用与不同隐藏原生标架律；$V_4$ 的较大首项包含边际轴信息，均匀 $T$ 则精确抹去单次调用的轴信息。

## 原生坐标参照轴下的两调用风险 {#ou-body-native-coordinate-reference-risk}

`MODEL / ARGUED` 固定已知单位轴 $u=-e_z$、$v=(X,Y,Z)$，令 $\kappa=-Z$。沿用[两次普通调用模型](#ou-body-shared-frame-ordinary-pair)的 $w,a\ge0$、$w^2+a^2=1$、等先验与访问约束；隐藏标架均匀取自 $T$，独立于假设及入块记忆，且无相关旁信息。允许预选任一定序、任意辅助系统、量子存储及保留全部结果的中间仪器。记最优风险为 $R_T^*$、最优输出半迹距为 $D_T^*=1-2R_T^*$，则精确有

$$
p=1-(w^2+a^2\kappa)^2,\qquad
p\le D_T^*\le\min\{1,p+2wa^3|XY|\}.
$$

若满足充分条件 $\sqrt3\,a|XY|\le w(1+Z)$，则两种调用顺序各自精确满足

$$
D_T^*=D_H^*=p,\qquad R_T^*=R_H^*=\frac{(w^2-a^2Z)^2}{2}.
$$

该条件包含等号边界，对任意单位 $v$ 在 $0\le a\le1/2$ 全部成立，无须 $XY=0$。[矩附录中的完整证明](appendix-a-native-haar-moment-denominators.md#ou-native-coordinate-reference-exact-risk)给出显式 Choi 证书，并由纯化推导涵盖全部允许策略的上界。下面的区间不需要这一附加条件，在更大角度仍可使用。

为推导此界，写 $R=D_sC^\ell$，其中三种循环与满足 $s_xs_ys_z=1$ 的四组符号独立均匀。置 $r=Ru,t=Rv$，并按 $(i,j,k)=(x,y,z),(y,z,x),(z,x,y)$ 登记循环。每个 $r=\epsilon e_i$（$\epsilon=\pm1$）的概率为 $1/6$。给定它，$s_i=-\epsilon$，其余两组符号等概率且 $s_js_k=-\epsilon$，故

$$
\begin{aligned}
t_i&=\kappa\epsilon,\qquad t_j^2=X^2,\qquad t_k^2=Y^2,\\
\mathbb E[t_j\mid r]&=\mathbb E[t_k\mid r]=0,\qquad
\mathbb E[t_jt_k\mid r]=-\epsilon XY.
\end{aligned}
$$

沿用 $\mathcal P_i=\mathcal P_{e_i}$、$\mathcal L_i=\mathcal L_{e_i}$，定义

$$
A_i=X^2\mathcal P_j+Y^2\mathcal P_k-(X^2+Y^2)\mathcal P_i,\qquad
Q_{jk}(H)=\sigma_jH\sigma_k+\sigma_kH\sigma_j.
$$

展开 Pauli 共轭并使用上述条件矩，得到

$$
\begin{aligned}
\mathbb E[\mathcal P_t-\mathcal P_r\mid r]&=A_i-\epsilon XYQ_{jk},\\
\mathbb E[\mathcal L_t-\mathcal L_r\mid r]&=(\kappa-1)\epsilon\mathcal L_i.
\end{aligned}
$$

先调用参照时，$\Delta_{\mathcal M}=\mathbb E[(\mathcal C_t-\mathcal C_r)\mathcal M\mathcal C_r]$。单调用平均相等，消去了 $\mathcal C_r$ 的恒等部分。代入 $\mathcal P_r=\mathcal P_i$、$\mathcal L_r=\epsilon\mathcal L_i$ 并平均 $\epsilon$，精确得

$$
\begin{aligned}
\Delta_{\mathcal M}=\frac13\sum_i\bigl\{&
a^4A_i\mathcal M\mathcal P_i-w^2a^2(1-\kappa)\mathcal L_i\mathcal M\mathcal L_i\\
&-wa^3XYQ_{jk}\mathcal M\mathcal L_i\bigr\}.
\end{aligned}
$$

另一三次项为 $wa^3\mathbb E[(\mathcal L_t-\mathcal L_r)\mathcal M\mathcal P_r]$，因含单个 $\epsilon$ 而消失。先调用待测时，将各乘积中的左右算子交换，依次得到 $\mathcal P_i\mathcal M A_i$、$\mathcal L_i\mathcal M\mathcal L_i$、$\mathcal L_i\mathcal M Q_{jk}$，系数不变。

由 $A_i=X^2(\mathcal P_j-\mathcal P_i)+Y^2(\mathcal P_k-\mathcal P_i)$，有 $\|A_i\|_\diamond\le2(1-\kappa^2)$。又 $Q_{jk}=\mathcal P_{(e_j+e_k)/\sqrt2}-\mathcal P_{(e_j-e_k)/\sqrt2}$，故 $\|Q_{jk}\|_\diamond\le2$；结合 $\|\mathcal L_i\|_\diamond\le2$ 及 $\|\mathcal M\|_\diamond=1$，两种顺序均满足

$$
\begin{aligned}
\|\Delta_{\mathcal M}\|_\diamond
&\le2a^4(1-\kappa^2)+4w^2a^2(1-\kappa)+4wa^3|XY|\\
&=2p+4wa^3|XY|.
\end{aligned}
$$

此界稳定于任意辅助输入；已知交换和全部仪器反馈均包含在固定的 CPTP 映射 $\mathcal M$ 中，因此它约束全部允许策略。逐标架单态比较给出下界 $p$，合起来证明所述区间。若 $XY=0$ 或 $wa=0$，便精确有 $D_T^*=p$、$R_T^*=R_H^*=(1-p)/2$，涵盖所有角度、$\kappa=\pm1$ 及模型端点。

对[经典 RH 与 Cayley 校准的实际同报腰部分支](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)，[下节固定源安装的轴计算](#ou-body-native-equivalent-marginals)给出 $u=-e_z$、$X/g\to-\sqrt2/24$、$Y\to1$，其中 $g=\gamma^{-2}$；同一源分支有 $a=(\sqrt2/384)g^2+O(g^3)$。由上述风险区间及 Haar 精确值，

$$
0\le R_H^*(\gamma)-R_T^*(\gamma)\le wa^3|XY|
=\left(\frac1{6\cdot384^3}+o(1)\right)\gamma^{-14}.
$$

这里 $w\to1$，系数为 $(\sqrt2/384)^3(\sqrt2/24)=1/(6\cdot384^3)$。这将此前 $O(a^3)=O(\gamma^{-12})$ 的风险差上界加强到 $O(\gamma^{-14})$。实际分支虽在充分大高度有 $XY\ne0$，但 $a\to0$，故由上述精确等式，所有充分大的源零点高度均有 $R_T^*=R_H^*$，在该范围内风险差精确为零；现有渐近余项不提供显式数值高度阈值。一般更大角度下，条件之外的精确最优值仍需另行判定。

## 相同边缘信道下的原生共享标架增益 {#ou-body-native-equivalent-marginals}

`MODEL / ARGUED` 能否精确隐藏每条路线的单调用标签，同时增强共享标架的联合信号？答案由一个三阶矩阵的核范数给出。下述首项公式覆盖本页的一次参照、一次待测实验；三点原生律在逐对校准安装下达到全局首项上界，而固定源安装也允许精确保持边缘相等并取得严格首项增益。

**假设与适用范围。** 保留前述 $U=wI+\mathrm ia\sigma_u,V=wI+\mathrm ia\sigma_v$、$w^2+a^2=1$ 及 $u\cdot v=\kappa$。取 $w,a>0$；小角极限指 $a\downarrow0$。在两个假设下使用同一个已知概率律抽取隐藏 $R\in SO(3)$，两调用共享该样本；概率律可依赖已知路线几何，但不依赖假设。记 $r=Ru,t=Rv,d=t-r,A=\mathbb ER$ 及 $B=\mathbb E[d r^{\mathsf T}]$。

保留任意辅助系统、量子记忆、保留全部结果的已知中间仪器与经典反馈，以及预选的任一种确定调用顺序。调用仅为正向普通信道，不含逆调用、受控调用或相干选择路线与顺序。路线仍由外部供应，原生门只供应共轭标架；已知控制酉和 Bell 制备、投影是显式读出资源。样本不向实验者披露，也没有与它相关的旁信息。独立刷新时，每个新样本独立于全部输入记忆。

要求两条单调用平均信道精确相同。这等价于以下两个分别成立的条件，不要求各自中心化：

$$
\mathbb Er=\mathbb Et,\qquad
\mathbb E[rr^{\mathsf T}]=\mathbb E[tt^{\mathsf T}].
$$

确切地，前述信道多项式在 Bloch 向量 $b$ 上为 $(w^2-a^2)b+2a^2nn^{\mathsf T}b-2wa[n]_\times b$，其中 $[n]_\times b=n\times b$。相等的反对称部分分别给出第一条件，相等的对称部分给出第二条件；反向代入即充分。$a=0$ 或 $w=0$ 时不能据此反推两个条件。

**普适两调用首项及其达到。** 以参照先调用，复用本页的 $\mathcal C_n=w^2\operatorname{Id}+a^2\mathcal P_n+wa\mathcal L_n$。边缘相等消去第一调用取恒等项时的全部 $w^2\mathbb E(\mathcal C_t-\mathcal C_r)\mathcal M$，所以

$$
\begin{aligned}
\Delta_{\mathcal M}&=w^2a^2\sum_{i,j}B_{ij}\mathcal L_{e_i}\mathcal M\mathcal L_{e_j}+\mathcal E,\\
\|\mathcal E\|_\diamond&\le8wa^3+2a^4.
\end{aligned}
$$

余项正是 $wa^3\mathbb E[(\mathcal P_t-\mathcal P_r)\mathcal M\mathcal L_r+(\mathcal L_t-\mathcal L_r)\mathcal M\mathcal P_r]+a^4\mathbb E[(\mathcal P_t-\mathcal P_r)\mathcal M\mathcal P_r]$；用 $\|\mathcal P_n\|_\diamond=1$、$\|\mathcal L_n\|_\diamond\le2$ 逐项得到所示常数。反向顺序把首项换成 $\sum B_{ij}\mathcal L_{e_j}\mathcal M\mathcal L_{e_i}$，余项亦反转放置。把 $B$ 作奇异值分解，每个单位方向的两生成子乘积范数至多为 $4$。因而最优输出半迹距离满足

$$
D^*\le2w^2a^2\|B\|_*+4wa^3+a^4,
$$

其中 $\|B\|_*$ 是奇异值之和。交换查询寄存器、保留仪器结果及其反馈均可纳入固定 CPTP 映射 $\mathcal M$，故此界对全部上述资源一致。

若 $B=P_0\Sigma Q_0^{\mathsf T}$，则已知正交矩阵 $O=P_0Q_0^{\mathsf T}$ 总满足 $\operatorname{tr}(O^{\mathsf T}B)=\|B\|_*$。当 $\det O=+1$，取其已知自旋提升 $K$，即 $K\sigma_nK^\dagger=\sigma_{On}$。制备 $\Phi^+$，在同一臂依次施加 $U_r,K,V_t,K^\dagger$，再测 $\Phi^+$ 投影。总酉为 $K^\dagger V_tKU_r$，其 Bell 振幅为

$$
\tfrac12\operatorname{tr}(K^\dagger V_tKU_r)=w^2-a^2t\cdot Or.
$$

在 $h=0$ 时以 $r$ 代 $t$。当 $\det O=-1$，令 $F=\operatorname{diag}(1,-1,1)$、$S=OF\in SO(3)$，并取 $S$ 的提升 $K$。一臂调用 $U_r$，另一臂在待测调用前施加 $K$、后施加 $K^\dagger$。由 $\langle\Phi^+|(U\otimes V)|\Phi^+\rangle=\operatorname{tr}(U^{\mathsf T}V)/2$ 及 $\sigma_r^{\mathsf T}=\sigma_{Fr}$，振幅仍为 $w^2-a^2t\cdot SFr=w^2-a^2t\cdot Or$。反向调用顺序也可实现：同臂依次施加 $V_t,K^\dagger,U_r,K$，用迹的循环性得到同一振幅；两臂方案的调用彼此交换。

两假设的平均投影概率之差为 $-2w^2a^2\operatorname{tr}(O^{\mathsf T}B)+a^4\mathbb E[(t\cdot Or)^2-(r\cdot Or)^2]$，末项绝对值至多 $a^4$。此二元观测与上界一起给出

$$
\begin{aligned}
2w^2a^2\|B\|_*-a^4&\le D^*\le2w^2a^2\|B\|_*+4wa^3+a^4,\\
D^*&=2a^2\|B\|_*+O(a^3).
\end{aligned}
$$

因 $\|B\|_*\le2$，余项常数对轴夹角、标架律和全部允许策略一致。这是弱角首项，不是有限角精确最优风险。

边缘条件还给出可直接检验的结构：

$$
\begin{aligned}
B+B^{\mathsf T}&=-\mathbb E[dd^{\mathsf T}],\\
B-B^{\mathsf T}&=[A(u\times v)]_\times,\\
\operatorname{tr}B&=\kappa-1.
\end{aligned}
$$

因此 $\|B\|_*\ge-\operatorname{tr}B=1-\kappa$，等号恰在 $B$ 对称负半定时成立。为核对必要性，写 $B=\sum_\ell s_\ell p_\ell q_\ell^{\mathsf T}$；等号要求每个 $s_\ell>0$ 的项均有 $p_\ell\cdot q_\ell=-1$，所以 $B=-\sum_\ell s_\ell p_\ell p_\ell^{\mathsf T}$，反向亦然。结合对称部分的符号，严格超过 Haar 首项的充要条件正是 $A(u\times v)\ne0$：保留的是平均有向面积。

独立刷新没有信息，因为逐调用替换为同一个平均信道仍使完整过程相等。寿命下界也无需单独中心化：在固定 $a,u,v$ 与策略后变动角度，块假设差在零处的一阶导数因 $A(v-u)=0$ 而为零；各块自身的一阶导数可不为零。沿用逐点 $\|T_{h,R}''\|_\diamond\le4L^2$，差的 Taylor 余项至多 $4L^2\theta^2$，其余混合替换证明不变。逐点单态方案的振幅仍是 $\cos^2(k\theta)+\kappa\sin^2(k\theta)$。故新块独立、长度可预选且上限为 $2m$ 时，仍有 $\Theta_{\epsilon,c_0}(\max\{a^{-1},(ma^2)^{-1}\})$；在源 RH 标定上为 $\Theta_\epsilon(\max\{\gamma^4,\gamma^8/m\})$。这里沿用 $0<\epsilon<1/2$、$0<c_0\le2$、$-1\le\kappa\le1-c_0$ 的范围。

**逐对物理校准安装下的锐界。** 对任何旋转律，凸性给出

$$
\|B\|_*\le\mathbb E\|d r^{\mathsf T}\|_*
=\sqrt{2(1-\kappa)}.
$$

假设已知路线平面被物理安装成垂直于原生体对角线 $e=(1,1,1)/\sqrt3$。均匀抽取原生旋转 $I,C,C^2$，其中 $C$ 绕 $e$ 转 $120^\circ$。记 $P_e=I-ee^{\mathsf T}$；对平面内任一单位 $n$，三点平均给出 $\mathbb ERn=0$ 及 $\mathbb E(Rn)(Rn)^{\mathsf T}=P_e/2$，因为平面上的一、二次非恒定角谐波之和为零。

取定向角 $\alpha$ 使 $v=\operatorname{rot}_e(\alpha)u$，则 $\cos\alpha=\kappa$，且 $B=(\operatorname{rot}_e(\alpha)-I)P_e/2$，所以 $BB^{\mathsf T}=(1-\kappa)P_e/2$。它的两个平面奇异值均为 $\sqrt{2(1-\kappa)}/2$，第三个为零，故达到所有使两边缘信道相同的旋转律中的全局首项常数 $2\sqrt{2(1-\kappa)}$，独立刷新仍无信息。若 $u,v$ 线性无关，中心化且边缘相等的律至少需三个支点：一个支点不能中心化；两个支点的中心化迫使等权且分别为相反轴，二阶矩相等又迫使两个秩一轴投影相等，因而 $u,v$ 共线。此三支点结论不声称所有最优律唯一。

在实际 RH 源分支逐对如此安装，$a^2=\gamma^{-8}/73728+O(\gamma^{-10})$、$\kappa\to0$，因此

$$
D^*=\frac{2\sqrt2}{73728}\gamma^{-8}+o(\gamma^{-8}).
$$

安装是已声明的物理校准；它不由有限原生门合成任意连续旋转。上述已知 $K$ 与 Bell 资源也仍须供应。

**固定源安装、逐对调权也有严格增益。** 现在固定原生坐标 $(e_x,e_y,e_z)=(e_m,e_a,e_z)$，不作上段逐对转动。[源分支](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)的角向先行闭路及公共返回腿留在反射固定的全测地 $x,y$ 平面，且其虚部不为零、方向趋于 $-e_z$，故精确有 $u=-e_z$。写 $v=(X,Y,Z)$，则 $Y\to1$；精确轴向零点给出 $v\perp\mathcal L^{-1}D$。

为避免与调用振幅 $a$ 混淆，把源形状参数记为 $a_{\rm shape},b_{\rm shape},w_{\rm shape}$，其和为 $H$，均趋于零。源端点 $D=p+xHm$ 与 $p=\sigma e_x+x\sigma e_y$、$m=-x\sigma e_x+\sigma e_y$ 给出

$$
\begin{aligned}
\frac{D_y}{D_x}&=\frac{x(1+H)}{1-x^2H},\qquad
\frac XY=-\frac hR\frac{D_y}{D_x},\\
\frac Xg&\longrightarrow-\frac{\sqrt2}{24}\ne0,\qquad g=\gamma^{-2}.
\end{aligned}
$$

这里 $h=1/\sqrt2,R=h-1/2$，$\mathcal L^{-1}$ 的 $x,y$ 特征值为 $R^2,hR$，并用 $x/g\to(\sqrt2-1)/24$。源上的基点输运沿实际支关于 $g$ 解析，虚部为 $O(g^2)$；把虚部除以 $g^2$，再除以解析正因子 $a/g^2\to\sqrt2/384$，所得方向仍解析。由 $Z\to0$ 得 $Z=O(g)$，无需它的首项系数。

定义 $\phi(n)=(n_y n_z,n_z n_x,n_x n_y)$，并令 $N=(u-v)\times(\phi(u)-\phi(v))$。直接展开得

$$
\begin{aligned}
N&=\bigl(X[Y^2-Z(1+Z)],\ Y[Z(1+Z)-X^2],\ Z[X^2-Y^2]\bigr),\\
N\cdot(u\times v)&=XY(1+Z)(1-3Z).
\end{aligned}
$$

所以 $N=O(g)$，而 $N\cdot(u\times v)/g\to-\sqrt2/24$。对充分大 $\gamma$，$N\ne0$ 且 $|N\cdot(u\times v)|/\|N\|_\infty$ 有正的一致下界。

用坐标编号 $x=0,y=1,z=2$，约定 $(C^k n)_i=n_{(i+k)\bmod3}$。令 $\eta=N/\|N\|_\infty$，对 $R=D_sC^k$、$D_s=\operatorname{diag}(s_x,s_y,s_z)$、$s_xs_ys_z=1$，赋予概率

$$
\Pr(R=D_sC^k)=\frac{1+s_x\eta_{(x+k)\bmod3}}{12},\qquad k=0,1,2.
$$

这些概率非负，每个循环类质量为 $1/3$。四个符号的和满足 $\sum_s s_i=0$、$\sum_s s_is_j=4\delta_{ij}$，所以只有 $x$ 行均值可不为零，$A=\frac13e_x\eta^{\mathsf T}$。于是 $A(u-v)=0$。对单位 $n$，平方坐标的平均均为 $1/3$；按 $(yz,zx,xy)$ 次序排列的非对角二阶矩向量恰为 $A\phi(n)$：例如 $s_ys_z=s_x$，另两项用同一符号恒等式及循环移位。因 $N\perp\phi(u)-\phi(v)$，两个完整二阶矩也相等。这给出精确相同的单调用信道，且

$$
\|A(u\times v)\|=\frac{|N\cdot(u\times v)|}{3\|N\|_\infty}\ge c>0.
$$

因此增益在源极限上也严格保留。具体地，若 $\liminf\|B\|_*=1$，由 $B$ 有界可取收敛子列；其极限的迹为 $-1$，核范数为 $1$，等号判据迫使它对称负半定，却与上式及 $B-B^{\mathsf T}=[A(u\times v)]_\times$ 矛盾。故 $\liminf D^*/a^2>2$，而均匀 $T$ 下 $D_T^*/a^2\to2$。这是固定安装下的一致严格首项增益，不主张有限高度最优性。各目标旋转的质量可分配到已有地址原像；依赖已知路线几何的精确实数权重是此模型的显式前提。若披露抽中的标架，以上隐藏边缘的论证便不适用。

**与 TFT 的同一代数组件。** [已出版的三输入运算](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition) $XY^{-1}Z$ 在矩阵表示中是 $SU(2)$ 的 $XY^\dagger Z$、$SO(3)$ 的 $XY^{\mathsf T}Z$。对供应的旋子取 $X=I,Y=U_r,Z=V_t$；在当前 Pauli 约定下，相对旋子 $(s,z)$ 满足 $s=w^2+a^2\kappa$、$z=wa(t-r)+a^2(r\times t)$。依旋子到旋转的符号约定，探针为 $\pm2sz$；相同第一矩使其平均成为 $\pm2sa^2A(u\times v)$，正是上面保留的有向面积；反向乘积可改变叉积项符号，其模相同。这里仅使用供应值及共同共轭，不把该代数恒等式当成额外逆路线访问、实验实现或算法运行时间结论。

## 原生标架概率的有限精度 {#ou-body-native-frame-probability-precision}

`MODEL / ARGUED` 精确实数调权在有限概率算术下能容忍多大误差？在上述可预选确定块长的模型中，普通权重误差的充分尺度为 $\delta=o(\min\{ma,1\})$；若每条路线各自的一阶矩保持原值，则放宽为 $\delta=o(1)$。下面的原生实验检验这两个完整过程尺度，并把近似精度与精确边缘相等的算术条件分开。

**逐假设的完整过程界。** 固定已知路线、理想标架律 $\mu$ 和近似律 $\nu$，令 $\delta=\operatorname{TV}(\mu,\nu)$、$\theta=\arcsin a$。两律均在两个假设下相同；每块开始前独立重抽一次，并独立于全部入块记忆。日程预选，$L_j\le2m$、$\sum_jL_j=N$，策略保留前节的辅助系统、全部仪器记录与反馈。原生门仍只供应共同共轭，普通路线调用另行供应。

对同一策略，记第 $h$ 个假设下最终状态为 $\rho_h^\nu,\rho_h^\mu$，并记 $D_h=\frac12\|\rho_h^\nu-\rho_h^\mu\|_1$。在长 $L$ 的块中，把全部调用角换成 $t$，沿用 $T_{h,R}(t)$。零角块 $T_h(0)$ 与 $R$ 无关；由 $\|\nu-\mu\|_1=2\delta$、$\|T'_{h,R}(t)\|_\diamond\le2L$，

$$
\begin{aligned}
\left\|\int T_{h,R}(\theta)\,d(\nu-\mu)(R)\right\|_\diamond
&=\left\|\int[T_{h,R}(\theta)-T_h(0)]\,d(\nu-\mu)(R)\right\|_\diamond\\
&\le4\delta L\theta,\qquad
D_h\le\min\{1,2\delta N\theta\}.
\end{aligned}
$$

后一式逐块替换平均信道并用收缩性得到，覆盖任意跨块量子记忆；任一固定末次测量的输出 TV 也满足同一界。若 $\mathbb E_\nu Ru=\mathbb E_\mu Ru$ 且 $\mathbb E_\nu Rv=\mathbb E_\mu Rv$，零点一阶导数的每项线性于相应路线轴，故其有符号积分为零。再减去 $\theta T'_{h,R}(0)$，由逐点 $\|T''_{h,R}(t)\|_\diamond\le4L^2$ 的积分余项得

$$
\begin{aligned}
\|\overline T_h^\nu-\overline T_h^\mu\|_\diamond&\le4\delta L^2\theta^2,\\
D_h&\le\min\left\{1,2\delta\theta^2\sum_jL_j^2\right\}
\le\min\{1,2\delta\theta^2\min(2mN,N^2)\}.
\end{aligned}
$$

等先验风险是两个事件概率的平均，故同一界也控制风险的绝对变化；对共同允许的全部策略及预选日程取下确界，仍控制 $|R_\nu^*(N,m)-R_\mu^*(N,m)|$。在 $N=O(\max\{a^{-1},(ma^2)^{-1}\})$ 上，分别代入得到开头的两个充分条件，一致于 $m\ge1$。它们比较同一假设在两律下的完整过程。

较弱条件 $\mathbb E_\nu Ru=\mathbb E_\nu Rv$ 只匹配近似律内部的两路线均值。若理想律具有相等边缘，且每次调用独立刷新，则信道多项式给出

$$
\overline{\mathcal C}_v^\nu-\overline{\mathcal C}_u^\nu
=a^2\int(\mathcal P_{Rv}-\mathcal P_{Ru})\,d(\nu-\mu)(R),\qquad
\|\overline{\mathcal C}_v^\nu-\overline{\mathcal C}_u^\nu\|_\diamond\le4\delta a^2.
$$

因此任意 $N$ 次独立新标架调用的两标签输出半迹距至多 $\min\{1,2N\delta a^2\}$。这是路线泄漏界；它不保证逐假设接近理想过程，也不覆盖长共享块。对 $0<a<1$，精确单调用相等还需前节的第二矩相等。

**普通误差尺度的原生见证。** 取 $\mu$ 为均匀 $T$、$\nu=(1-q)\mu+q\delta_I$，则 $\delta=11q/12$。取 $u=-e_z$、$v=e_y$，或实际分支的 $u=-e_z,v\to e_y$，并选单位 $b_0\perp u,v$。只选待测调用，在 $N$ 个独立刷新的单调用块间复用同一比特，这是允许的确定日程。均匀 $T$ 的 Bloch 信道为 $\lambda I$，$\lambda=1-4a^2/3$；近似律在路线轴 $n$ 下为 $(1-q)\lambda I+q\operatorname{Rot}_n(\pm2\theta)$。取共同相位约定，在 $n^\perp$ 上的复本征值及两路线的输出半迹距为

$$
z=(1-q)\lambda+qe^{2\mathrm i\theta},\qquad
D_\nu^{\rm route}=|z|^N|\sin(N\arg z)|\sqrt{\frac{1-\kappa}{2}}.
$$

确切地，两 Bloch 输出为 $|z|^N[\cos(N\arg z)b_0\pm\sin(N\arg z)n\times b_0]$；相减后取长度的一半即上式，反相位约定只共轭 $z$。令 $B=\max\{a^{-1},(ma^2)^{-1}\}$、$N=\lfloor cB\rfloor$、$q=d\min\{ma,1\}$，其中固定 $0<c,d\le1/4$。一致于 $q$，$\arg z=2qa(1+O(a^2))$，故 $N\arg z\to2cd$；又 $|z|\ge\operatorname{Re}z\ge1-2a^2$、$Na^2\le c$。于是当 $\kappa\to0$ 时

$$
\liminf_{a\downarrow0}D_\nu^{\rm route}
\ge e^{-2c}\sin(2cd)/\sqrt2>0.
$$

理想律在此新鲜调用日程下的两标签过程相同。取达到路线半迹距的测量，再用 TV 三角不等式，得到 $\max_hD_h\ge D_\nu^{\rm route}/2$。因此 $\delta\asymp\min\{ma,1\}$ 已可造成不消失的完整过程差异，检验了普通误差充分尺度的锐性。

**保持两个原始均值的见证。** 改取 $\nu=(1-q)\mu+q\operatorname{Unif}(V_4)$，$0<q\le1/2$。此时 $\delta=2q/3$，且两律均有 $\mathbb ER=0$。取 $k=\min\{m,\lfloor1/a\rfloor\}$、$J=\lceil c/(k^2a^2)\rceil$。每个新块重置输入为 $+z$，连续调用待测 $k$ 次后测 $z$；总调用数 $Jk\asymp_c B$，块长不超过 $2m$。令 $s^2=\sin^2(k\theta)$；对 $u=\pm e_z,v=e_y$，近似律的负号概率为

$$
p_0=\tfrac23(1-q)s^2,\qquad p_1=(\tfrac23+\tfrac q3)s^2.
$$

这是因为均匀 $T$ 给每根坐标轴质量 $1/3$，而 $V_4$ 保持 $z$ 轴、把 $y$ 轴留在其垂直面。实际 $u=-e_z$ 时同理有 $p_1-p_0=q(1-v_z^2)s^2$，且 $v_z\to0$。理想律下两概率均为 $2s^2/3$。对事件“全部 $J$ 次测量为正”，均值定理给出某个 $\xi\in[p_0,p_1]$ 使

$$
(1-p_0)^J-(1-p_1)^J
=J(p_1-p_0)(1-\xi)^{J-1}=\Omega_c(q).
$$

为核对一致常数，$k\theta\le1+O(a^2)$，故 $s^2\asymp k^2a^2$、$Js^2\asymp_c1$；又 $p_1\le5/6$、$Jp_1=O_c(1)$，所以 $(1-p_1)^{J-1}\ge\exp(-6Jp_1)$ 有正下界。三角不等式再次给出 $\max_hD_h=\Omega_c(q)$。此例证明保持原始均值后的 $O(\delta)$ 完整过程尺度也为锐阶；两个见证都不声称全局优化 Bayes 风险差具有相同下界。

**有限概率算术与精确相等。** 将十二个目标概率乘 $2^b$、逐项向下取整，再把缺少的计数依小数余数从大到小补齐，得到总和为 $2^b$ 的非负整数计数。每项概率误差至多 $2^{-b}$，故 TV 至多 $6\cdot2^{-b}$，且用 $b$ 个公平比特即可精确抽取所得律。在已有 RH 标定 $a\asymp\gamma^{-4}$ 上，完整过程误差消失的充分精度为

$$
2^{-b}=o(\min\{m\gamma^{-4},1\});\qquad
m=1:\quad b-4\log_2\gamma\longrightarrow+\infty.
$$

这是最坏预算的充分位精度，不是每个实例的必要位数；普通舍入也不自动保均值。精确角度与路线供应仍是独立前提。

有界公平比特还存在精确实现障碍。固定 $u=-e_z$、不平行的 $v$ 与 $0<a<1$。记 $\beta_k=\sum_s p(D_sC^k)$，并令非零实零和向量 $d_i=u_i^2-v_i^2$。由前节的对角第二矩公式，边缘相等迫使 $\sum_k\beta_kd_{i+k}=0$（下标模三）。取 $\omega=e^{2\pi\mathrm i/3}$；非零实零和三元组满足 $\sum_i d_i\omega^i\ne0$，因为该和为零时实、虚部分迫使三个坐标相等，零和又使其全零。循环 Fourier 变换因此迫使 $\sum_k\beta_k\omega^k=0$，即 $\beta_0=\beta_1=\beta_2=1/3$。固定或最多 $b$ 个公平比特的每项概率均为二进有理数，三个移位类的质量不可能为 $1/3$。这不妨碍用拒绝采样精确生成均匀三元选择，从而精确抽取均匀 $T$。

最后，精确有理权重与有限二进位应区分。把前节法向量改记为 $\mathcal N=(u-v)\times(\phi(u)-\phi(v))$，以区别调用数 $N$。在实际分支 $\mathcal N\ne0$、$\mathcal N\cdot(u\times v)\ne0$ 时，存在精确边缘相等且严格提高两调用首项的有理律，当且仅当 $\mathbb R\mathcal N$ 含非零有理向量。证明如下：上述移位质量及四符号的特征标反演给出

$$
p(D_sC^k)=\frac{1/3+\sum_i s_i A_{i,i+k}}4,\qquad A=\mathbb ER.
$$

第一矩与非对角第二矩相等分别要求 $A(u-v)=0$、$A(\phi(u)-\phi(v))=0$，所以 $A$ 的每行均平行于 $\mathcal N$。有理概率使 $A$ 有理；严格增益又要求 $A(u\times v)\ne0$，故必有非零有理行。反之，将该直线上的一个非零有理行缩小到绝对坐标均小于 $1/3$，作为 $A$ 的唯一非零行；反演式给出正有理概率，两个矩条件成立，且 $A(u\times v)\ne0$。实际 $\mathcal N$ 是否射影有理仍未知；这项精确算术条件与前面的近似精度界各自独立。

## 弱支轴向零点的长墙过渡 {#ou-body-intrinsic-tip-unequal-wall}

`ARGUED` 在弱支构造中取正的法向腿角比例 $X,M,Y$，沿用三分量输运计算的有向登记。记 $L=\log(1/\epsilon)$，以 $V$ 表示精确相对输运的反对称向量。近恒等的单位旋子提升为 $q=w+\mathbf v$，满足 $V=2w\mathbf v$。记 $\chi$ 为使用公共返回腿的两条端点轴读数之差。因各闭路输运均为 $I+O(\epsilon^2)$，它与 $e\cdot V$ 相差 $O(\epsilon^4)$。[不等法向腿角](appendix-a-tip-joint-clock-and-transport.md#ou-body-intrinsic-tip-unequal-angles)

短墙积与长墙积的正归一化如下，其中 $q_0=w$，且 $1\le j\le3$ 时 $q_j=v_j$。
$$
P_{\mathrm S}(q)=q_0q_1q_2q_3\!\!\prod_{s_i=\pm1}(q_0+s_1q_1+s_2q_2+s_3q_3),\qquad
P_{\mathrm L}(q)=\prod_{0\le i<j\le3}(q_i^2-q_j^2).
$$

零尺度的弱支转角位于纬度 $b=a+M$，角坐标为 $(k_y,k_z)$。法向直角与除幂后的实际等长方程为
$$
Xk_y+Yk_z=k_y^2+k_z^2,\qquad
k_y^2+(k_z-Y)^2=\left(Y+aX/b\right)^2.
$$
线性化给出 $k_y=Ya/M+O(a^2)$、$k_z=-Xa/M+O(a^2)$。直边比较多边形的面积第二分量为 $-Mk_z/2$。反行跨纬腿增加 $k_z[\mu-(a+b)/2]$，其中 $\mu=(ab/M)\log(b/a)$。故固定纬度的输运第二分量系数为 $A_2=k_z(\mu-b)=Xa+O(a^2\log(1/a))$。一致三阶输运系数在 $a=0$ 为 $(-MXY/4,0,0)$，其偏差为 $O(a\log(1/a))$，四阶输运余项在正比例紧集上一致。

对 $a\sim M^2\epsilon/(4L)$ 附近的 $\chi$ 零点，逐项代入得
$$
v_1\sim-\frac{MXY}{8}\epsilon^3,\qquad
v_2\sim\frac{XM^2}{8L}\epsilon^3,\qquad
v_3\sim\frac{XM^2}{8}\epsilon^3.
$$
所以短墙积 $P_{\mathrm S}$ 渐近于 $-M^5X^3Y\epsilon^9/(512L)$。当 $Y\ne M$ 时，充分小尺度下三个虚坐标的平方两两不等，且
$$
\epsilon^{-18}P_{\mathrm L}\longrightarrow
\frac{M^8X^6Y^2(M^2-Y^2)}{262144}.
$$
含实坐标的因子趋于一，其余因子按虚坐标 $1,2,3$ 的顺序取差。

还能求出对数修正。其余固定纬度分量为 $A_1=-(Yk_y+Xk_z)/2$ 与 $A_3=Mk_y+(X-k_y)(\mu-a)$。小 $a$ 展开给出
$$
MA_1-XA_2+YA_3
=XYa[\log(1/a)+\log M-1+c]+O(a^2\log(1/a)),
\qquad c=\frac{Y^2-X^2}{2XY}.
$$
在轴向零点 $a_*$，记 $B_*=M^2\epsilon/(4a_*)$。轴向三阶项和一致余项给出 $B_*-\log B_*=L+\log(4/M)-1+c+o(1)$。因此 $B_*=B+o(1)$，其中 $B=L+\log L+\log(4/M)-1+c$。记 $b_*=1/B_*$、$d=c+X/Y$，三个虚坐标的展开为
$$
\mathbf v=\frac{\epsilon^3}{8}\bigl(-MXY(1+cb_*),\ XM^2b_*,\ XM^2(1+db_*)\bigr)+O(\epsilon^4).
$$
第三项使用 $YV_3=-MV_1+XV_2+O(\epsilon^4)$。由 $c+d=Y/X$，短墙积的分母可由 $L$ 精细到 $B-Y/X+o(1)$。在 $Y=M$ 时，提取因子 $(XM^2\epsilon^3/8)^6$ 后，三个虚坐标平方差的乘积为 $2(X/Y)b_*[1+5(c+d)b_*/2+O(b_*^2)]$。此处长墙积的分母精细到 $B-5Y/(2X)+o(1)$，分子为 $M^{11}X^7\epsilon^{18}/131072$。

在经典 RH [@thm-ou-ch03-imported-rh] 给出的实际零点纵坐标 $\gamma$ 上，取 $Y=M+\delta/\log\gamma$ 且 $\delta$ 有界，可分辨更窄的过渡区。乘积标定给出 $\epsilon\gamma\to 1/(2\sqrt{X^2+2M^2})$，故 $L/\log\gamma\to1$。端点轴首项为 $(M,-X,Y)/\sqrt{X^2+M^2+Y^2}$，带有一致 $O(\epsilon)$ 误差。在轴向零点，
$$
M(V_1+V_3)=(M-Y)V_3+XV_2+O(\epsilon^4),\qquad
\frac{L(V_1+V_3)}{\epsilon^3}\longrightarrow\frac{XM}{4}(X-\delta).
$$
由 $(V_1-V_3)/\epsilon^3\to-M^2X/2$ 得
$$
\frac{L}{\epsilon^{18}}P_{\mathrm L}\longrightarrow
\frac{M^{11}X^6(X-\delta)}{131072}.
$$
特别地，$Y=M$ 属于正长墙积一侧。$X=M=Y=1$ 的短墙、长墙系数分别为 $-1/512$、$1/131072$。

每个充分大的正零点纵坐标上都存在 $\chi=0$ 且长墙积精确为零的路线。为避免预设轴向零点唯一，在 $(M^2/4,X)$ 附近改变 $(u,\delta)$，令 $a=\epsilon u/\log\gamma$、$Y=M+\delta/\log\gamma$，并记 $D=\sqrt{X^2+M^2+Y^2}$。连续读数对
$$
\left(\epsilon^{-3}\chi,
\frac{\log\gamma}{\epsilon^3}[V_1+V_3-D\chi/M]\right)
$$
在邻域内一致趋于
$$
\left(\frac{XM(u-M^2/4)}{\sqrt{X^2+2M^2}},\
\frac{Xu}{M}(X-\delta)\right).
$$
第二项由 $D\chi=MV_1-XV_2+YV_3+O(\epsilon^4)$、$V_2\sim\epsilon^2Xa$ 与 $V_3/\epsilon^3\to Xu$ 得出，两条极限都使用同一组一致输运估计。极限映射在 $(M^2/4,X)$ 的雅可比可逆。用其局部逆将零点附近的闭球拉回参数域。精确读数在闭球坐标中一致接近恒等映射，恒等映射减去读数所得的映射把闭球映入自身。由布劳威尔定理有不动点，故精确满足 $\chi=0$、$V_1+V_3=0$。于是 $P_{\mathrm L}=0$，三个虚坐标均非零且 $P_{\mathrm S}<0$。参考恒等输运满足 $P_{\mathrm S}=0$。

两读数同时为零时，$(Y-M)V_3=XV_2+O(\epsilon^4)$。由分量展开和 $\epsilon B^2\to0$，有 $Y-M=X/(B+d+o(1))$。换成零点纵坐标 $\gamma$，
$$
Y-M=
\frac{X}{\log\gamma+\log\log\gamma+\log(8\sqrt{X^2+2M^2}/M)-1+M/X+o(1)}.
$$

### 联立零点的局部唯一性与两条读数的精度 {#ou-body-intrinsic-tip-unequal-wall-stability}

固定 $X,M>0$，记 $\ell=\log\gamma$，取 $a=\epsilon u/\ell$ 与 $Y=M+\delta/\ell$。置 $D_0=\sqrt{X^2+2M^2}$，令 $\epsilon_0$ 是 $Y=M$ 时按乘积标定得到的尺度。记 $C=V_1+V_3$，用固定单位表达读数对
$$
F_\gamma=\left(\epsilon_0^{-3}\chi,
\ell\epsilon_0^{-3}(C-D_0\chi/M)\right).
$$
它在 $(u_0,\delta_0)=(M^2/4,X)$ 的邻域中按 $C^1$ 趋于
$$
F_0(u,\delta)=\left(\frac{XM}{D_0}(u-u_0),\
\frac{Xu}{M}(X-\delta)+\frac{\delta XM}{D_0^2}(u-u_0)\right).
$$
最后一项来自用 $D_0$ 代入 $D=\sqrt{X^2+M^2+Y^2}$ 的修正，因为 $\ell(D-D_0)/M\to\delta/D_0$。

先固定射击变量并取 $\mathcal D=a\partial_a$。在跨纬腿的变量 $x=R_a/R$ 下，定义式是 $T f(\epsilon T)=aU f(\epsilon aU)/x$，其中 $U$ 位于正紧区间。对 $T$ 及其尺度和形状导数已有的 $O(a/x)$ 界在施加 $\mathcal D$ 后仍成立。积分下端及其导数均为 $a$ 阶。在下端取每个普通 $x$ 导数最多损失一个 $a$ 的倒数，并伴有一个 $a$ 阶的下端导数。因此正规化角扫积分的 $\mathcal D$ 导数是 $O(a\log(1/a))$。跨纬长度超额为 $O(\epsilon^3a)$，施加 $\mathcal D$ 后同阶。共同的经向长度在对射击方程除幂之前消掉。

低纬短腿将实际纬度写为 $\epsilon aU$，其中 $U=1+\epsilon^2Z$，并以 $\epsilon\Phi$ 表示沿大圆的角参数。令 $Z,\Phi$ 的撇号表示仿射参数导数，且 $r(t)=t f(t)$。除幂后的方程为
$$
Z''=U f(\epsilon aU)r'(\epsilon aU)(\Phi')^2/h^2,\qquad
\Phi''=-2\epsilon^2 r'(\epsilon aU)Z'\Phi'/[U f(\epsilon aU)].
$$
零尺度边值问题是三角形系统，满足 $\Phi''=0$。速度为 $\epsilon^2aG$，其中 $G^2=h^2\epsilon^2(Z')^2+U^2 f^2(\Phi')^2$ 在指定角弦附近有正下界。经向单位切向分量除以 $\epsilon$ 后是 $hZ'/G$，长度除以 $\epsilon^2$ 后是 $a\int G$。系数在 $a=0$ 正则，$\mathcal D$ 导数一致为 $O(a)$。高纬短腿始终位于正则纬度。对缺陷按 $\epsilon$ 的幂除去低阶项时使用 Taylor 积分余式，其低阶系数对所有 $a$ 消失，故保有一次 $\mathcal D$ 的估计。一致可逆的射击雅可比把这些界传给精确形状变量。正比例紧集上还保有一次普通 $Y$ 导数的相应界。

把估计代入精确的速度角输运，分量展开的余项在取一次 $\mathcal D$ 或 $Y$ 导数后保持原阶。在新坐标中 $\partial_u=\mathcal D/u$，且 $\partial_\delta\epsilon=O(\epsilon/\ell)$。代入 $a=\epsilon u/\ell$ 得到所述 $C^1$ 极限，以及 $\partial_\delta(F_\gamma)_1=O(1/\ell)$。极限雅可比在零点的行列式为 $-X^2u_0/D_0$。在小的凸邻域内，各雅可比一致接近该可逆线性映射。沿线段积分给 $F_\gamma$ 一致双 Lipschitz 界，因此该邻域内的联立零点唯一。

若原始读数 $\chi,C$ 各有绝对误差 $\eta$，双 Lipschitz 界给出 $|\Delta\delta|=O(\ell\eta/\epsilon_0^3)$。再用第一条正规化读数的非零 $u$ 导数及小的 $\delta$ 导数，得到 $|\Delta u|=O(\eta/\epsilon_0^3)$。换回实际参数，最优局部误差阶为
$$
\left|\Delta Y\right|\asymp\min(1/\ell,\eta/\epsilon_0^3),\qquad
\left|\Delta a\right|\asymp\min(\epsilon_0/\ell,\eta/(\ell\epsilon_0^2)).
$$
上界是在固定较小坐标域内的最坏误差。下界分别固定 $u$ 改变 $\delta$ 或固定 $\delta$ 改变 $u$，取两组读数的中点作共同带噪报告。这两个方向上的原始导数分别是 $O(\epsilon_0^3/\ell)$ 与 $O(\epsilon_0^3)$。饱和量为各参数的坐标域直径。

在联立零点附近的精确 $\chi=0$ 曲线上，长墙积是 $C$ 乘以一个 $\epsilon_0^{15}$ 阶的因子。这里 $v_1^2-v_3^2=(V_1-V_3)C/(4w^2)$，其余两个虚坐标平方差各为 $\epsilon_0^6$ 阶，含实坐标的因子趋于一。乘因子除以 $\epsilon_0^{15}$ 后沿曲线按 $C^1$ 趋于 $M^{10}X^5/32768$。所以 $|d P_{\mathrm L}/dY|$ 是 $\epsilon_0^{18}$ 阶。轴向零曲线上单独读 $P_{\mathrm L}$ 时，最优 $Y$ 误差为 $\min(1/\ell,\eta/\epsilon_0^{18})$ 阶。有向线性坐标 $C$ 在该曲线上的斜率为 $\epsilon_0^3$ 阶。它将绝对观测误差放大到 $\gamma^3$ 阶，原长墙积则对应 $\gamma^{18}$ 阶的放大。

### 精确保留长墙的门字 {#ou-body-intrinsic-tip-exact-wall-gates}

在共同登记中使用单侧 Hurwitz 单位与 $g_i^2$ 的坐标共轭，其中 $g_i=(3+4i)/5$。长反射 $\tau(w,x,y,z)=(w,-z,y,-x)$ 是四元数共轭后再以单位纯虚元 $(i+k)/\sqrt2$ 作内共轭。它反转乘法顺序且平方为恒等。它保持 Hurwitz 单位，并将每个坐标连接门送到某个同类连接门或其逆。因此将门字倒序并逐字母代换即可实现 $\tau$，每个字母的成本有固定上界。[双侧有理连接门给出的纯因子](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

取轴向读数与长墙积同时为零时登记的旋子 $q$，满足 $x+z=0$。其正平方根 $q^{1/2}$ 的虚部同向，仍在该长墙。选与 $q^{1/2}$ 相距不超过 $s$ 的门字 $h$。新门字 $h\tau(h)$ 在施加反演时因倒序而保持，故精确落在长墙上。由范数乘法和 $\tau$ 的等距性，它距 $q$ 至多 $2s$。短墙距离为 $\epsilon^3/\log(1/\epsilon)$ 阶，取 $s$ 为其充分小的固定比例，所得门旋子保留三个虚坐标的符号，短墙积严格为负。

有限对称代数字母表沿用前述门读数的谱隙编译界。腿角比例固定时，$s$ 为 $\gamma^{-3}/\log\gamma$ 阶，所需字长为 $O(\log\gamma+\log\log\gamma)$。

单位门旋子的系数为有理数。设 $p$ 为相应的原始整数提升。范数 $N=\|p\|$ 是有理数且模方是整数，故 $N$ 为整数。虚部范数为 $\gamma^{-3}$ 阶，因此正实坐标 $w'=p_0/N$ 的亏量 $1-w'$ 为 $\gamma^{-6}$ 阶。差 $N-p_0$ 为正整数，所以 $N=\Omega(\gamma^6)$、$N^2=\Omega(\gamma^{12})$。若使用 $k$ 个分母为 $25$ 的纯连接字母，将旋子乘以 $25^k$ 后落入 Hurwitz 整数序。门字中的单位已经在该序中，连接门清除分母后也在该序中。故 $N\le 2\cdot25^k$，得到 $k\ge (6/\log 25)\log\gamma-O(1)$。

短反射 $\rho(w,x,y,z)=(w,x,-y,z)$ 是四元数共轭后再以 $j$ 作内共轭，也以固定开销保持字母表，且与 $\tau$ 交换。它将编译结果送到同一长墙上的另一门旋子，反转短墙积。因 $\rho$ 是 $F_4$ 的短反射，两个精确门旋子的扩展急性回返剖面相同，短墙符号区分其原生登记类。[急性原生词可达性与尖点合并](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)

### 精确轴向消除的第二个算术条件 {#ou-body-intrinsic-tip-axis-long-wall-arithmetic}

固定有向分析轴 $e=(e_1,e_2,e_3)$，其中 $e_2\ne0$。在正实部的编译旋子上施加直接轴向读数 $e\cdot V=0$。在长墙 $v_3=-v_1$ 上，该条件为 $v_2=\theta v_1$，其中 $\theta=(e_3-e_1)/e_2$。若 $\theta$ 无理，则此截面中实部为正的有理单位旋子只有恒等元，因为三个虚分量均被迫为零。

若 $\theta=r/s$，其中 $r,s$ 互素且 $s>0$，精确单位旋子的原始整数提升形如 $(A,Bs,Br,-Bs)$，具有整数范数 $N$。记 $D=2s^2+r^2$，范数方程为
$$
A^2+DB^2=N^2.
$$
纯平方连接字母表上，清除 $k$ 个连接分母后落入 Hurwitz 整数序，故 $N$ 整除 $2\cdot25^k$。若 $-D$ 模五是非平方，$5\mid N$ 将推出 $5\mid A,B$，与原始性矛盾。因此 $N\mid2$。距恒等元的弦距小于一时，实坐标大于 $1/2$，在这类分母的格点上只可能取恒等元。

更一般地写 $D=5^\nu D_0$，其中 $5\nmid D_0$。若 $\nu$ 为奇数或 $-D_0$ 模五为非平方，则 $v_5(N)\le\lfloor\nu/2\rfloor$。若 $5\mid N$，原始性与范数方程给出 $v_5(B)=0$。在 $\nu=0$ 时，非平方情形已处理。在 $\nu>0$ 时，若 $2v_5(A)\ne\nu$，两赋值的较小值等于 $2v_5(N)$。若两赋值相等，在最低的五幂处抵消会迫使 $-D_0$ 为平方。因而这些情形的分母有界，截面上只有有限个精确制备结果。

受阻的有理斜率稠密。在任意区间中取分子和分母均模五同余一的比 $r/s$。约分后 $D$ 模五为三倍非零平方，故 $-D$ 为非平方。有非平凡制备结果的斜率也稠密。用上述精确长墙门字逼近任一 $v_1\ne0$ 的近恒等长墙旋子，所得斜率趋于目标。对于一个距恒等元小于一且虚部非零的已制备旋子，$2w$ 严格位于一和二之间。对应轴向圆内的复单位不可能是单位根，因为单位根的有理迹必为整数。该旋子的幂在特定圆上给出稠密制备，每个均满足墙和轴的精确约束。

对非平方型的受阻斜率，距恒等元小于一的非恒等长墙门字一定有非零的轴读数。若其提升有整数坐标 $p_j$ 和范数 $N$，则余量为
$$
|e\cdot V|=\frac{2|w e_2|}{sN}|s p_2-r p_1|
\ \ge\ \frac{2|w e_2|}{sN}.
$$
在该模型中，即使长墙已精确满足，若直接轴读数的容许误差为 $\eta$，也需要 $N\ge 2|w e_2|/(s\eta)$。

### 判定有理轴向圆上的精确制备 {#ou-body-intrinsic-tip-exact-axis-circle}

记 $H$ 为 Hurwitz 单位群，$\mathcal H$ 为 Hurwitz 整数序。对六个有向坐标单位 $\eta$，置 $g_\eta=(3+4\eta)/5$。原生字母的双侧扩展包含任意两个 Hurwitz 单位的因子对，也包含任意 $(g_\eta,g_\zeta)$，后者对新增连接的两侧分别求内共轭即可得到。记 $L=\langle H,g_\eta\rangle$。[双侧字母表的纯因子构造](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

在模五分裂代数中取 $i=\operatorname{diag}(2,-2)$ 和 $j=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$。这两个矩阵和 $1,ij$ 张成矩阵代数。分子 $3+4\eta$ 模五为秩一幂等元。两个此类分子的积仅在方向反向时为零。方向相同由幂等性得到非零积，方向异轴时积的实部为 $9\bmod5$。把每个秩一矩阵写为一列一行之积，可见所有相邻积非零时整个积非零。Hurwitz 单位模五可逆。

用内共轭将 Hurwitz 因子移至词右端，再消去相邻的反向连接。由秩一计算，长度为 $n$ 的约化连接词乘一个 Hurwitz 单位后，其五进分母指数恰为 $n$。若同一旋子有两个不同的约化连接词，两个词的商会约化为一个落在 $H$ 中的非空词，与其五进分母指数为零矛盾。匹配的连接词再确定唯一的末单位。奇偶映射 $\pi:L\to\mathbb Z/2$ 计连接数模二。

任意双侧门字的两因子满足 $\pi(a)=\pi(b)$。反过来，任意两个连接可以由 $(g_\eta,g_i)(g_\zeta,g_i^{-1})=(g_\eta g_\zeta,1)$ 得到纯左因子，纯右同理，故任何奇偶相同的因子对都可实现。从恒等元出发的输出 $a\bar b$ 恰为 $L$ 的偶子群。若约化长度 $n=2m$，将连接词前后各 $m$ 个字母记为 $a,b$，末尾单位记为 $u$。对因子 $(a,\overline{bu})$ 的对应坐标轴连接并行，恰用 $m$ 个新增双侧连接得到目标。每个新增双侧连接至多增加二的分母指数，该次数为最小值。

可以从给定的有理单位候选恢复正规词。其最小公分母 $N$ 需整除 $2\cdot5^n$，其中 $n=v_5(N)$。当 $n>0$ 时令 $p=Nq$，检查六个条件 $(3-4\eta)p\equiv0\pmod{25}$。通过相当于左乘 $g_\eta^{-1}$ 后将分母指数减一。由 $(3-4\eta)(3+4\zeta)$ 的秩一两因子计算，六个秩一核的射影线互异，所以至多有一个条件通过。重复到指数为零并确认剩余 Hurwitz 单位。若初始指数为偶，恢复出的词给出最优的双侧连接次数。任一步失败均排除该字母表的精确制备。

对斜率 $r/s$ 的长墙轴向圆，置 $D=2s^2+r^2$，固定虚方向 $v=(s,r,-s)$。若五在二次域 $F=\mathbb Q(v)$ 中惰性或分歧，使用上面的有限分母判定。对分裂情形，考虑较大的形式字母表 $\pi_\eta/\sqrt5$，其中 $\pi_\eta=2+\eta$。$\pi_\eta$ 的模方为五，模五矩阵秩一。六条像线彼此不同，因为 $\eta\ne\zeta$ 时 $(2-\eta)(2+\zeta)$ 的实部 $4+\eta\cdot\zeta$ 模五非零，同向时积恰为五。给模方 $5^n$ 的 $p\in\mathcal H$，设 $n>0$ 且模五约化非零。其秩一约化的像线确定唯一的 $\eta$，使 $p'=(2-\eta)p/5\in\mathcal H$。模方减去一个五因子。由 $p=(2+\eta)p'$，所得商的约化仍非零。迭代得到这些因子的约化词及唯一的末尾 Hurwitz 单位。

将 $\mathcal H[1/5]$ 的单位乘以最小的 $5^n$，得到模方 $5^{2n}$ 的此类分子，在较大字母表中的正规词长 $2n$。此处 $g_\eta$ 是字母的平方。一个有理单位属于 $L$ 当且仅当其较大约化词的每个最大同轴同向段为偶长。偶长段可逐对分组，平方字母词的约化积仍保偶长段。分裂的二次域提供一个单位，用来判定整个圆有无可达的非平凡旋转。

取五上素理想 $\mathfrak p$，由理想类群有限可选正整数 $h$ 使 $\mathfrak p^h=(\alpha)$。比值 $\alpha/\bar\alpha$ 为范数一的无限阶元。它模序导子的与五互素部分约化到一个有限单位群，在该群中取其阶所对应的幂。由于五的幂在局部化中可逆，所得幂属于 $(F\cap\mathcal H)[1/5]$。记所得单位为 $q_0$。对 $(F\cap\mathcal H)[1/5]$ 中任一范数一单位，它和其逆均满足 $\mathbb Z[1/5]$ 上的首一方程 $T^2-2\operatorname{Re}(q)T+1=0$，所以在五之外各素理想处是单位。在惰性或分歧情形，共轭固定五上唯一的素理想，范数一使该赋值为零，所以仅有虚二次域的有限单位群可用。在分裂的两个素理想处，赋值相反且核有限。因此此局部序中同一圆上的每个无限阶元，都有一个幂等于 $q_0$ 的某非零次幂。

在较大正规表示中，向末尾 Hurwitz 单位的投影是同态，因为原生内共轭只置换有向轴。将 $q_0$ 取 $24$ 次幂消去该末尾单位，记所得自由词为 $w=a u a^{-1}$，其中 $u$ 循环约化。若 $u$ 具有多个轴段，则两个外接缝及每个内部 $u$ 与 $u$ 接缝在所有 $k\ge2$ 的 $w^k$ 中形态相同。若 $u$ 只有一个有向轴，则约化的外词不与中央段合并，只有中央段的长度乘 $k$。故若有任何正幂的所有轴段为偶，$w$ 或 $w^2$ 已满足。检查两词，再将成功者平方得到偶的双侧奇偶，即可判定该圆能否制备非挠元。成功时所得旋子的幂在特定圆上稠密。分裂而受阻的例子是 $r/s=2$。范数方程允许单位 $(1,2,4,-2)/5$，但首连接检验排除整个非挠圆。这里 $5\nmid D$，故正五进指数的原始提升中，$v$ 的虚系数是模五单位。乘 $3-4\eta$ 后垂直于 $\eta$ 的分量须模 $25$ 为零。对 $\eta=\pm j$ 要求 $s\equiv0\pmod{25}$，对 $\eta=\pm i,\pm k$ 要求 $r\equiv7s$ 或 $18s\pmod{25}$。所取斜率均无一满足。

精确重放检查范数五约化、普通连接归约、最优双侧分解，以及一组自由词的有限幂判定。从实验仓库根目录运行。

```sh
python3 experiments/ch39-omega-research/replay/two-sided-connector-normal-form.py
```

### 可达轴向圆的精确门字深度 {#ou-body-fixed-axis-minimal-depth}

对有限既约斜率 $r/s$，记 $v=(s,r,-s)$ 和 $D=2s^2+r^2$。因 $-2$ 模五为非平方，$r,s$ 互素给出 $5\nmid D$。设该圆有无限阶精确制备，则五在 $F=\mathbb Q(v)$ 中分裂。在两个五进嵌入下把单位 $q=w+t v$ 写成 $q_\pm=w\pm t\lambda$，其中 $\lambda^2=-D$ 且 $\lambda$ 为五进单位。两赋值为 $k,-k$。若 $k\ne0$，赋值相异，所以和与差的赋值同为 $-|k|$。用和差恢复 $w,t$，再用 $v$ 至少一个坐标是五进单位，知 $q$ 的最小公分母五指数恰为 $|k|$。若 $k=0$，相同公式给公分母五指数为零。

在此圆上的精确制备成群，其赋值像为 $k_0\mathbb Z$，其中 $k_0>0$ 为偶数。核由此圆上的 Hurwitz 单位组成。有限斜率排除坐标纯虚单位，而半单位要求 $r/s=\pm1$。这两个斜率的 $D=3$，有模五非平方阻碍。因此核为 $\{1,-1\}$。取赋值 $k_0$ 的一个门单位 $q_0$，精确制备恰为 $\pm q_0^m$，其最少新增双侧连接次数为 $|m|k_0/2$。若给出任一无限阶可达单位，便可在其分母五指数以内枚举并作逐字逆乘检查，找到最小 $k_0$ 及其见证。

例如 $g_i\tau(g_i)=(9+12i+16j-12k)/25$ 位于斜率 $4/3$，其五指数已为二，故该圆的 $k_0=2$。相差 $1/12$ 的既约邻斜率 $5/4$，满足 $-D\equiv3\pmod5$，具有非平方阻碍。

于是固定轴斜率的精确制备遵循无理圆转动的逼近律。令 $\alpha=\arg(q_0)/\pi$ 模一，使反足旋子归到同相位。记连分数分母为 $b_j$。前 $b_j$ 个 $\alpha$ 倍数分别落在等距网格 $1/b_{j+1}$ 邻域内，故 $O(k_0b_j)$ 次连接给出 $O(1/b_j)$ 的覆盖半径。对 $|m|\le b_{j+1}/4$，所有倍数离该网格至多 $1/(4b_j)$，网格邻域之间仍有至少 $1/(2b_j)$ 的间隙。故取充分小的固定 $c>0$，一致达到 $c/b_j$ 的相位误差需要 $\Omega(k_0b_{j+1})$ 次新增连接。特别地，在给定可达轴向圆上，精度 $\delta$ 的一致 $O(\delta^{-1})$ 连接预算，等价于生成元的连分数商有界。

### 各轴圆的最小门深计数 {#ou-body-fixed-axis-depth-spectrum}

令 $F$ 为由 $g_i,g_j,g_k$ 生成的自由群。在正规式 $w h$ 中，$w\in F$、$h\in H$。长墙上的偶词恰由 $\tau$ 固定，即 $h=\tau(h)$ 且 $w=h\tau(w)h^{-1}$。门深 $m>0$ 时，$w$ 有 $2m$ 个字母。其前 $m$ 个字母决定余词，输出为 $u h\tau(u)$。固定的 Hurwitz 单位有十二个，包括 $\pm1,\pm j$ 和满足 $z=-x$ 的八个半单位。$h\tau(\cdot)h^{-1}$ 在带符号坐标轴上诱导对合，其坐标置换是换位。Hurwitz 单位的内共轭只给偶置换，而 $\tau$ 交换 $i,k$。对合交换的两轴具有相同符号，且行列式为负，故剩余一根轴的符号为正。由此 $u h\tau(u)$ 中缝的两个字母都在约化后保留。最小门深恰为 $m$ 的墙上旋子数为 $72\cdot5^{m-1}$。

这一层有八个旋子在 $j$ 轴上。$g_j^2$ 见证其赋值像为 $2\mathbb Z$，零赋值子群为 $\{\pm1,\pm j\}$，故赋值 $\pm2m$ 各给四个旋子。每个最小门深为 $d$ 的有限斜率恰在 $d$ 整除 $m$ 的层贡献四个旋子 $\pm q_0^{\pm m/d}$。设 $N_d$ 为首次出现在门深 $d$ 的有限斜率数，则

$$
\sum_{d\mid m}N_d=18\cdot5^{m-1}-2,\qquad
N_m=\sum_{d\mid m}\mu(d)\bigl(18\cdot5^{m/d-1}-2\bigr),
$$

其中 $\mu$ 为 Möbius 函数。前五项为 $16,72,432,2160,11232$。

每一门深都有显式且互异的斜率。写 $(3+4i)^m=A_m+B_m i$。偶词 $q_m=g_i^m\tau(g_i^m)$ 的轴斜率为 $B_m/A_m$，门深为 $m$。它的循环约化词 $g_i^m g_k^{-m}$ 恰有两次带符号字母切换，故不是真幂。与它交换的 $L$ 中元素 $w h$，其 $h$ 的共轭必须把此循环词送到一个循环移位。Hurwitz 单位只循环置换三个轴，故保持轴集 $\{i,k\}$ 时两轴必须分别固定。两个字母的符号也固定，故 $h=\pm1$。自由群中与该词交换的元素组成由 $q_m$ 生成的循环群。于是此圆的全部精确制备为 $\pm q_m^n$，最小正门深恰为 $m$。因 $(3+4i)/5$ 的有理迹 $6/5$ 非整数，其角度除以 $\pi$ 为无理数。斜率 $B_m/A_m=\tan(m\arg g_i)$ 互异且在实射影直线上稠密。

整数复跑检查前五层的全部 $56{,}232$ 个墙上旋子，并将显式斜率公式核到第三十二层。

```bash
python3 experiments/ch39-omega-research/replay/fixed-wall-axis-depth-spectrum.py
```

### 同一纵坐标的实际路线出现两种算术结果 {#ou-body-intrinsic-tip-physical-axis-slopes}

在两读数的比较中改用直接相对投影 $\chi_{\mathrm{rel}}=e\cdot V$。以共同起点为基点的两条闭路输运均为 $I+O(\epsilon^2)$。因此双线性乘积项使配对轴读数改变 $O(\epsilon^4)$，且保一次带权纬度导数或一次形状导数。正规化坐标图中的两项变化分别为 $O(\epsilon)$ 与 $O(\epsilon\log\gamma)$。故联立零点的局部存在唯一性、锐误差估计及 $Y-M$ 的对数律在采用 $\chi_{\mathrm{rel}}$ 时仍成立。新零点精确满足 $e\cdot V=0$ 和 $V_1+V_3=0$。

固定 $M$，让 $t=X/M$ 在 $1$ 附近的紧区间变化。对任一充分大的正零点纵坐标 $\gamma$，两个射击映射和可逆的两读数雅可比给出联立局部零点关于 $t$ 的解析支。轴斜率为
$$
\theta_\gamma(t)=\frac{e_3-e_1}{e_2}
=-\frac{Y-M}{X}+O(\epsilon).
$$
第二式使用一致正规化的端点轴 $(M,-X,Y)/\sqrt{X^2+M^2+Y^2}+O(\epsilon)$。由 $Y-M\sim X/\log\gamma$，求倒数时的误差为 $O(\epsilon(\log\gamma)^2)=o(1)$。故在区间上一致有
$$
-\frac{1}{\theta_\gamma(t)}
=\log\gamma+\log\log\gamma+f(t)+o(1),
\qquad f(t)=\log(8\sqrt{t^2+2})-1+\frac{1}{t}.
$$
导数 $f'(1)=-2/3$，故在两个固定而相近的 $t$ 上，充分大 $\gamma$ 时轴斜率不同。其差为 $(\log\gamma)^{-2}$ 阶，所以每个这样的纵坐标均有宽度为此阶的实际斜率区间。

实解析函数若在开区间恒定，则在其连通定义域恒定。因此这一斜率在 $t$ 的每个开子区间均有变化，像中包含区间。具有模五非平方阻碍斜率的实际比例稠密，具有非平凡精确门制备斜率的实际比例也稠密。在后一类实际比例上，同斜率的非挠门旋子的幂能任意逼近几何旋子，并始终精确满足直接轴零和长墙。在具有非平方阻碍的实际比例上，近恒等有理门旋子中只有恒等元同时满足两式。

每个有理斜率在解析区间的原像都是离散集。因此，具有非恒等近恒等精确制备的比例构成可数稠密集。几乎处处的实际比例具有无理斜率，此时同时满足两式且实部为正的有理单位旋子只有恒等元。

实际斜率区间还给出有界算术成本的例子。取一个宽度为 $(\log\gamma)^{-2}$ 阶的区间，选 $(\log\gamma)^2$ 阶的 $s\equiv1\pmod5$，使区间乘以 $s$ 后包含某个 $r\equiv1\pmod5$ 的整数。约分保留非平方条件，且分母只会减小。在该实际比例上，近恒等的非恒等长墙门字，其直接轴余量至少为 $\Omega(1/(N(\log\gamma)^2))$。同一区间内可达斜率的构造是，取斜率位于区间中点且第一虚坐标为固定小正数的实长墙旋子。把它在墙内编译到足够小的区间宽度固定比例以内。中虚坐标与第一虚坐标之比在此邻域 Lipschitz 连续，所以编译出的斜率落在实际区间内。精确长墙编译用 $O(\log\log\gamma)$ 个字母给出该轴向圆上的一个非挠门旋子。反过来，斜率落在此区间的任一制备旋子，其原始提升满足 $0<|p_2/p_1|=O(1/\log\gamma)$。故 $|p_1|\ge c\log\gamma$，统一的门字分母界给出制备此类斜率至少需要 $\Omega(\log\log\gamma)$ 个字母。

### 原生迹碰撞下仍可恢复的有向输运坐标 {#ou-body-native-skew-collision-spaces}

固定三坐标登记中的实向量 $\ell\ne0$，记旋转的有向反对称向量为 $V=2w\mathbf v$。在全角域用固定原生迹恢复 $\ell\cdot V$，若 $\ell$ 的三个绝对坐标全等，最少需要两条。若恰有两项相等，最少四条。若两两不同，最少六条。恢复完整 $V$ 最少六条，恰有十六个六参照方案达界，由两个符号奇偶基各取三个半单位参照得到。

先看上界。虚三元组互反的半单位对给出 $s\cdot V=(T_{r_s}-T_{r_{-s}})/2$。将 $\ell$ 除以 $\|\ell\|_\infty$，在达到最大绝对值的一项上选择符号立方体的一个方形面。此面上的点最多用三个符号顶点作凸组合。当两项绝对值相等时，点在边或对角线上，可用两个顶点。三项全等时点本身为顶点。故分别用两、四、六条迹即可恢复有向量，所选迹的绝对误差至多 $\eta$ 时，有向量误差至多 $\|\ell\|_\infty\eta$。每个半单位奇偶类是四维旋子空间的正交单位基。四条迹之和为零，所以三条确定第四条。两个奇偶类各取三条，可恢复八条并得到完整 $V$。

为求精确下界，令 $q,p$ 是给出相同原生报告的单位提升，取 $u=q+p,\ v=q-p$。则 $u\cdot v=0$，每个参照 $r$ 满足 $u\cdot r=0$ 或 $v\cdot r=0$。反过来，将参照分配到两种条件，只要非零的 $u,v$ 满足条件且正交，将 $u\pm v$ 归一就得到同报的两单位提升。二者的反对称向量差正比于
$$
u_0\mathbf v+v_0\mathbf u .
$$
记 $U,W$ 为两部分参照的正交补。零配对的秩一张量 $u\otimes v$ 张成 $U\otimes W$ 中配对的核。可取基使配对矩阵的非零块为与秩同阶的单位阵。非对角基张量已经在核内，配对对角项之差可从 $(e_i+e_j)\otimes(f_i-f_j)$ 扣除非对角项得到。因此，每个划分下的碰撞差张成，等于此张量核在上式线性映射下的像。

精确重放用有理坐标把所有划分的像相加。可恢复的有向量是碰撞空间的正交补。各参照数的方案计数如下。

| 参照数 | 碰撞秩 0 | 碰撞秩 1 | 碰撞秩 2 | 碰撞秩 3 |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | 0 | 0 | 12 |
| 2 | 0 | 0 | 4 | 62 |
| 3 | 0 | 0 | 40 | 180 |
| 4 | 0 | 6 | 182 | 307 |
| 5 | 0 | 72 | 416 | 304 |
| 6 | 16 | 240 | 504 | 164 |

二、三条参照时，非零可恢复空间只可能为四条体对角射线。四、五条时，秩一碰撞空间对应的可恢复平面恰是六个坐标相等平面 $\ell_i=\pm\ell_j$。秩二碰撞空间对应的可恢复射线只来自四条体对角线和三条坐标轴。其余有向量需要六条。十六种秩零方案恰是两个奇偶基各取三条。

对实际联合读数 $e\cdot V$ 和 $V_1+V_3$，四条或五条参照在全角域可恢复两项的必要条件是 $e_1=e_3$，因为包含 $(1,0,1)$ 的坐标相等平面只有 $\ell_1=\ell_3$。联立零点的实际分支上，$e_3-e_1=(Y-M)/\sqrt{X^2+M^2+Y^2}+O(\epsilon)$ 对充分大纵坐标非零，故全角域需六条固定原生迹。恒等附近三条独立虚三元组的半单位迹由反函数定理恢复完整虚向量。两条固定迹在此局部域也无法得到两个独立有向量。这样的共同纤维会迫使参照张成分别含两个秩二二次型的值域 $\operatorname{span}\{1,\ell\}$，而两个 $\ell$ 独立。

即使第二参照可依首条迹选择，联合局部下界仍成立。在邻域中固定第一线性重叠的正则非零值 $a$。这条首报截面上的第二参照固定。两参照独立时，联合线性投影在其张成 $S$ 内沿 $r_1\cdot m=a$ 的仿射线段变化。因 $a\ne0$，线段张成 $S$。共同圆纤维迫使剩余二次块为标量阵，且该块对线段的交叉项消失。于是仍有同样不相容的两个值域要求。

若使用全部原生参照，则任意绝对噪声预算 $\eta$ 下的精确极小极大误差为
$$
\max_{\|v\|_2\le1,\ \|v\|_1\le\eta}\ell\cdot v .
$$
对与同一带噪报告相容的两组状态，有向配对的差给出 $\|\Delta V/2\|_1\le\eta$，而 $\|\Delta V/2\|_2\le1$。取可行有向量区间的中点给上界。反过来，上述交集中每个 $v$ 都是某一单位提升的反对称向量，取相同实部和相反虚部的提升，得到反对称向量 $-v$。两组坐标参照迹一致，各半单位迹差为 $2s\cdot v$。取共同中点使误差至多 $\eta$，给相同下界。若 $0\le\eta\le1$，该值为 $\|\ell\|_\infty\eta$，上述最少参照数的方案已能达到。

从实验仓库根目录运行碰撞空间枚举。

```sh
python3 experiments/ch39-omega-research/replay/native-skew-collision-spaces.py
```

### 带噪迹对精确轴向门制备的判别障碍 {#ou-body-native-arithmetic-observation}

在直接轴向与长墙读数都为零的解析分支上，固定一个充分大的正零点纵坐标。记登记的几何旋子为 $q(t)$。轴向圆允许无限阶精确门旋子的比例稠密，受模五非平方阻碍的比例也稠密。实验迹 $T_r(q(t))$ 随 $t$ 连续。

给定绝对噪声界 $\eta>0$，从两类各取一个任意邻近的比例。由于单位球面上 $|\langle r,q\rangle|\le1$，对每个单位探针 $r$，迹差都由 $8\|q(t)-q(t')\|$ 控制。因此整个中点函数
$$
r\longmapsto \tfrac12\left(T_r(q(t))+T_r(q(t'))\right)
$$
可以同时处于两条真实迹函数的 $\eta$ 误差内。任意探针序列均可得到这组共同允许答案，包括利用此前答案选择的探针。故在此几何分支，任何正的有界迹误差下都无法一致判别精确门制备。

使用精确重叠概率的 Bernoulli 探针也有同样障碍。假设自适应流程在每个比例几乎必然停止，并在这两类的每个比例上以严格大于 $1/2$ 的概率正确判别。在一处可制备比例取有限时间 $N$，使 $N$ 前判为可制备的概率超过 $1/2$。给定流程的独立随机种子，该事件是有限个二元历史的并。每个历史的概率是沿该历史各连续探针概率的有限乘积。对随机种子平均，由有界收敛仍得连续函数。故在充分近的受阻比例上，$N$ 前判为可制备的概率仍大于 $1/2$，矛盾。因此对这两个稠密类别，一致锐错误概率为 $1/2$，可由公平随机猜测达到。

若有理斜率的既约分母已知至多为 $B$，则可以精确重建。在物理分支上 $|V_1|$ 为 $\gamma^{-3}$ 阶，三条独立半单位迹在近恒等域以 $O(\eta)$ 绝对误差恢复 $V$。因此 $\eta$ 充分小时，比值 $\theta=V_2/V_1$ 的误差为 $O(\gamma^3\eta)$。分母均不超过 $B$ 的两个不同既约斜率至少相差 $B^{-2}$。故迹误差至多为 $\gamma^{-3}B^{-2}$ 的足够小固定比例，即可确定唯一有理斜率，再应用精确门字判定。对三条迹作 Bernoulli 采样，使用有界随机变量的集中界，$O(\gamma^6B^4\log(1/\rho))$ 个结果即可将失败概率控制为 $\rho$。

固定 $\gamma$ 时，分母指数在一条无界 $B$ 序列上为锐。取 $\theta(t)$ 正则反演支内的一个紧区间，使 $q$ 作为斜率函数为 Lipschitz。由可达斜率稠密，在区间内部取一列既约可达 $r_0/s_0$，其中 $s_0$ 趋于无穷。此处 $r_0$ 为模五单位，否则 $-2s_0^2$ 给出阻碍。考虑方程 $rs_0-r_0s=1$ 的整数解。它们是一条由 $(r_0,s_0)$ 生成的平移线。选择线参数模五，使 $r\equiv0\pmod5$，则 $s\equiv-r_0^{-1}\pmod5$，邻斜率 $r/s$ 有非平方阻碍。该线类的分母步长为 $5s_0$。取 $B=10s_0$，可选 $s\in[B/2,B]$。两既约斜率相差 $1/(s_0s)$，为 $B^{-2}$ 阶，且 $B$ 充分大时两者均在同一物理反演支内。迹差为 $O_\gamma(B^{-2})$，故此阶的绝对噪声导致无法一致判别。此处常数可依赖固定纵坐标及反演支。

在这一紧分支上，十二个原生重叠概率均远离零与一。相对旋转的实部和三个虚分量都非零，半单位重叠邻近其恒等值。故任一 Bernoulli 观测在这对邻近比例间的散度至多为 $O_\gamma(B^{-4})$。由条件散度的链式法则，自适应选择下一枚原生探针时每条报告也保有此界。对这两种比例的判别若要求两类错误概率均不超过 $\rho\le1/4$，需要 $\log(1/\rho)$ 阶的散度。因此达到该保证的一致有界采样预算，在上述序列上至少为 $\Omega_\gamma(B^4\log(1/\rho))$。
