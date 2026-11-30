# 所选级别的中心特征与 Hecke 投影

从[正重数类型与分裂 Hecke 分离](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram)出发，考察同一构造对所有所选级别中心特征的作用。以下为纸面推导。

**这些分裂处系数能识别整个所选级别的中心特征吗？** 记所选剩余群的中心为 $A=\prod_w k_w^\times$。对 $a\in A$，沿用上面的射线类构造，在每个所选处规定 $\alpha\equiv a_w$，在其共轭处规定 $\alpha\equiv1$。所选处与其共轭处互不相交。将所得最高项 Hecke 算子除以无穷处标量 $\chi_\infty(\alpha/\bar\alpha)$，它在级别空间上的作用就是 $a$ 的逆平移。若 $a$ 的阶为 $m$，把归一化算子记为 $U_a$。对目标中心特征 $\eta$，算子
$$
E_{a,\eta}=\frac1m\sum_{j=0}^{m-1}\eta(a)^j U_a^j
$$
在满足 $\omega(a)=\eta(a)$ 的类型上为一，在其余类型上为零。取 $A$ 的一组生成元，相应算子是中心中的平移，彼此交换。各投影的乘积恰选出目标中心特征的子空间。

同一个中心特征投影可含多个正重数的原始类型。在大小为 $q$ 的所选剩余域上，完全原始指数是模 $q^r-1$ 的单位，其在 $k_w^\times$ 上的限制由模 $q-1$ 的指数决定。中国剩余定理给出单位群上的满射，每条纤维有 $\varphi(q^r-1)/\varphi(q-1)$ 个指数。乘以 $q$ 在单位指数上的轨道长度为 $r$，且保持标量特征。因此每个原始标量特征对应 $\varphi(q^r-1)/(r\varphi(q-1))$ 个完全原始标签。这里该数大于一。数据给出 $r\ge3$，并由所选素数同余与 $2^s\mid N_1$ 得 $q\ge128$。将各素数幂的下界相乘得到 $\varphi(n)\ge\sqrt{n/2}$。所以标签数至少为 $\sqrt{(q^r-1)/2}/[r(q-1)]$，该式在 $r=3$ 已大于一，随后随 $r$ 递增。[可容许数据](https://github.com/the-omega-institute/trureturing/blob/6b3acec2150001d91ed36e04f75c408f9be43a7b/D5/S3/Zeros/GRH/New/Data/AdmissibleData.lean#L39-L55) · [Green 标签](https://github.com/the-omega-institute/trureturing/blob/6b3acec2150001d91ed36e04f75c408f9be43a7b/D5/S3/Zeros/GRH/Lib/LocalGL/Green/FrobeniusOrbits.lean#L37-L77)

从一个正重数的平衡标签组出发，在同一标量特征纤维中只换掉一个所选标签。两组的所选级别中心特征一致，恒等轨道贡献的正重数也相同。由上述构造得到的每个中心探针在两组上的标量相同。标签刚性保证它们实际出现的完整球面本征系集合互不相交。要指出区分两组的素位及系数，还需要额外的 Hecke 数据。
