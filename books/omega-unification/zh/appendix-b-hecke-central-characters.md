# 所选级别的中心特征与 Hecke 投影

从[正重数类型与分裂 Hecke 分离](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram)出发，考察同一构造对所有所选级别中心特征的作用。以下为纸面推导。

**这些分裂处系数能识别整个所选级别的中心特征吗？** 记所选剩余群的中心为 $A=\prod_w k_w^\times$。对 $a\in A$，沿用上面的射线类构造，在每个所选处规定 $\alpha\equiv a_w$，在其共轭处规定 $\alpha\equiv1$。所选处与其共轭处互不相交。将所得最高项 Hecke 算子除以无穷处标量 $\chi_\infty(\alpha/\bar\alpha)$，它在级别空间上的作用就是 $a$ 的逆平移。若 $a$ 的阶为 $m$，把归一化算子记为 $U_a$。对目标中心特征 $\eta$，算子
$$
E_{a,\eta}=\frac1m\sum_{j=0}^{m-1}\eta(a)^j U_a^j
$$
在满足 $\omega(a)=\eta(a)$ 的类型上为一，在其余类型上为零。取 $A$ 的一组生成元，相应算子是中心中的平移，彼此交换。各投影的乘积恰选出目标中心特征的子空间。

同一个中心特征投影可含多个正重数的原始类型。在大小为 $q$ 的所选剩余域上，完全原始指数是模 $q^r-1$ 的单位，其在 $k_w^\times$ 上的限制由模 $q-1$ 的指数决定。中国剩余定理给出单位群上的满射，每条纤维有 $\varphi(q^r-1)/\varphi(q-1)$ 个指数。乘以 $q$ 在单位指数上的轨道长度为 $r$，且保持标量特征。因此每个原始标量特征对应 $\varphi(q^r-1)/(r\varphi(q-1))$ 个完全原始标签。这里该数大于一。数据给出 $r\ge3$，并由所选素数同余与 $2^s\mid N_1$ 得 $q\ge128$。将各素数幂的下界相乘得到 $\varphi(n)\ge\sqrt{n/2}$。所以标签数至少为 $\sqrt{(q^r-1)/2}/[r(q-1)]$，该式在 $r=3$ 已大于一，随后随 $r$ 递增。[可容许数据](https://github.com/the-omega-institute/trureturing/blob/6b3acec2150001d91ed36e04f75c408f9be43a7b/D5/S3/Zeros/GRH/New/Data/AdmissibleData.lean#L39-L55) · [Green 标签](https://github.com/the-omega-institute/trureturing/blob/6b3acec2150001d91ed36e04f75c408f9be43a7b/D5/S3/Zeros/GRH/Lib/LocalGL/Green/FrobeniusOrbits.lean#L37-L77)

从一个正重数的平衡标签组出发，在同一标量特征纤维中只换掉一个所选标签。两组的所选级别中心特征一致，恒等轨道贡献的正重数也相同。由上述构造得到的每个中心探针在两组上的标量相同。标签刚性保证它们实际出现的完整球面本征系集合互不相交。要指出区分两组的素位及系数，还需要额外的 Hecke 数据。

## 同一中心特征内的归一化带符号零点读数 {#ou-hecke-primitive-type-clock}

`ARGUED` 用完整的所选剩余群 $H=\prod_w\mathrm{GL}_r(k_w)$，在同一标量中心特征内分辨一个不可约类型。记 $V_g$ 为 $g\in H$ 在定号辅助提升上的[酉目标作用](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram)，取一个实际出现的不可约类型 $\tau$，其特征标为 $\chi_\tau$。群代数投影及其对应的对合为
$$
E_\tau=\frac{\dim\tau}{|H|}\sum_{g\in H}\overline{\chi_\tau(g)}\,V_g,
\qquad J=2E_\tau-I.
$$
由特征标正交性，投影在 $\tau$ 分量上是恒等，在其余类型上为零。酉性保证这是正交投影。由提升的等变性和单射性，$\tau$ 型的非零纯源向量提升后，得到 $J$ 的非零 $+1$ 本征向量。另一个实际出现类型的非零纯源向量提升后，得到 $-1$ 本征向量。这两个类型可以在剩余群的中心上具有相同的标量特征。

`MODEL` 对临界线上零点 $\tfrac12+i\gamma$，取 Cayley 相位 $c_\gamma=(\tfrac12+i\gamma-1)/(\tfrac12+i\gamma)$。在提升态之外制备二态辅助系统 $(|0\rangle+c_\gamma|1\rangle)/\sqrt2$。令辅助因子上的算子满足 $Y|0\rangle=i|1\rangle$、$Y|1\rangle=-i|0\rangle$。以同一提升态的总强度归一化，$J\otimes Y$ 的期望为
$$
\pm\operatorname{Im}c_\gamma=\pm\frac{\gamma}{\gamma^2+1/4}.
$$
给定正纵坐标时，读数的符号区分两种类型。若类型和纵坐标的符号都未知，同时反转二者会保持读数。分子是所示带符号读数乘以 $\|Lx\|^2$，分母是 $\|Lx\|^2$，故读数无需极化 Gram 矩阵的交叉项。实验需要指定的乘积制备，并能对非零提升态作上述测量。对[位于 $[14,44]$ 的八个已获证书的正零点](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)，任一类型的绝对读数至少为 $176/7745$，因为 $\gamma/(\gamma^2+1/4)$ 在 $\gamma>1/2$ 时单调递减。对任意非平凡黎曼 $\zeta$ 零点，[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) 保证上述临界线条件。所选处之外的具体分离 Hecke 系数和物理圆弧实现仍需另行解决。

`MODEL` 第二种实验只选定一个剩余共轭类。取 $g\in H$，并从 $H$ 均匀抽取 $a$。在同一 Cayley 标记的 $|1\rangle$ 支上，把 $V_{aga^{-1}}$ 作用于提升态。令 $X$ 交换两个标记态，在重复制备上测量正交的两项读数 $X,Y$。记纯类型 $\tau$ 的维数为 $d_\tau=\dim\tau$，则归一化并平均后的复读数为
$$
\mathbb E\langle X\rangle+i\mathbb E\langle Y\rangle
 =c_\gamma\,\frac{\chi_\tau(g)}{d_\tau}.
$$
平均前，$c_\gamma$ 后的因子是 $V_{aga^{-1}}$ 的矩阵系数除以该提升态的范数平方。共轭平均与不可约作用交换。在该类型的一份副本上取迹，标量即为 $\chi_\tau(g)/d_\tau$，各副本的标量相同。

`ARGUED` 对标量中心特征相同的两个不等价类型 $\tau,\sigma$，由特征标正交性得到
$$
\frac1{|H|}\sum_{g\in H}
\left|\frac{\chi_\tau(g)}{d_\tau}-\frac{\chi_\sigma(g)}{d_\sigma}\right|^2
=d_\tau^{-2}+d_\sigma^{-2}.
$$
在标量中心元上，被求和项为零。因此至少有一个非中心共轭类使复读数的差值绝对值至少为 $\sqrt{d_\tau^{-2}+d_\sigma^{-2}}$，其中用到了 $|c_\gamma|=1$。比较共轭类代表元上的已知有限群特征标，即可选择这个类。把 $\gamma$ 和 $-\gamma$ 两次实验的复读数相减，相当于把各归一化特征标乘以 $2i\gamma/(\gamma^2+1/4)$。保持同一共轭类，并使用上文已经验证的正零点窗口，所得两类型读数的差值绝对值至少为 $(352/7745)\sqrt{d_\tau^{-2}+d_\sigma^{-2}}$。这些界使用指定的受控剩余群作用和带符号标签的相位制备。

### 选择正则椭圆共轭类 {#ou-hecke-regular-elliptic-gap}

`ARGUED` 对上文只在一个所选处有区别的两组标签，可在该处从 $\mathbb F_{q^r}^{\times}$ 的满次数元素所给的乘法映射中选择分离共轭类。记 $N=q^r-1$。两个局部原始标签对应互不相交的乘法特征 Frobenius 轨道，各有 $r$ 项。在满次数元素 $x$ 的乘法映射上，局部 Green 特征标等于轨道在 $x$ 处的值之和，再乘共同符号 $(-1)^{r-1}$。由标量乘法公式可得此式，因为向量空间在 $\mathbb F_q[x]$ 上是一维。代入恒等元，同一公式给出共同维数 $D_q=\prod_{i=1}^{r-1}(q^i-1)$。[标量乘法公式](https://github.com/the-omega-institute/trureturing/blob/3b498b9733b761b960c3c665a4032dd513cd15ae/D5/S3/Zeros/GRH/Lib/LocalGL/Green/CuspidalAtScalars.lean#L42) · [Green 特征标的符号](https://github.com/the-omega-institute/trureturing/blob/3b498b9733b761b960c3c665a4032dd513cd15ae/D5/S3/Zeros/GRH/Lib/LocalGL/Green/GreenTau.lean#L72)

记 $P$ 为整个循环群上两轨道和之差，略去共同符号。由 $2r$ 个不同特征的正交性，$P$ 的均方为 $2r$，且 $|P|\leq2r$。设落在真子域中的元素数为 $B$。真子域的扩张次数至多是 $\lfloor r/2\rfloor$，故由等比和得 $B/N\leq q^{1-\lceil r/2\rceil}/(q-1)$。对允许的域阶 $q\geq128$ 和秩 $r\geq3$，被去掉的均方贡献满足
$$
4r^2 B/N\leq 16r/[q(q-1)]\leq r/1016.
$$
这里 $n=\lceil r/2\rceil\geq2$ 给出 $r\leq2n$ 和 $n\leq2q^{n-2}$。因此至少有一个保留的共轭类在归一化前的间距不小于 $\sqrt{(2-1/1016)r}$。其余所选处均取恒等元后，那些张量因子在归一化特征标中约去。因此受控复读数的间距至少为 $\sqrt{(2-1/1016)r}/D_q$。

有限搜索可用 $\mathbb F_{q^r}^{\times}$ 的生成元幂 $x=\xi^k$。对每个整除 $r$ 的素数 $p$，若 $N$ 都不能整除 $k(q^{r/p}-1)$，则保留 $k$。这样排除了极大真子域，也就排除了所有真子域。在保留的指数上比较两个轨道和，直到证实间距严格大于 $\sqrt r$。当秩为三时唯一的真子域是 $\mathbb F_q$，共同的标量特征使 $P$ 在其非零元素上为零。此时正则元素上的均方恰为 $2rN/[N-(q-1)]$。共轭类搜索只需有限群特征数据。在上文已获证书的零点窗口内，使用纵坐标的两个符号可把归一化分离下界乘以至少 $352/7745$。
