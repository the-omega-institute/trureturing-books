# 子域阶数与 Artin 因子的有理轨道 {#sec-om-appc-artin-subfields}

[表示重数比较](appendix-c.md#sec-om-appc-symmetry-multiplicity)说明，完整正则迹仍会丢失因子标签。算术提供了一组更丰富的读数：同一有限 Galois 扩张的所有中间域的戴德金函数。它们能否把每个 Artin 因子的零阶数分开？答案恰好由复不可约特征的割圆 Galois 轨道控制。下面先用 $S_3$ 看见恢复，再证明精确的信息边界，最后区分有限字符计算与实际算术函数。

以下均为**手工推导，未由 Lean 检查**；讨论的是已给定精确阶数的恢复，不是带误差的采集算法。字符平均与正交性采用 J.-P. Serre，*Linear Representations of Finite Groups*（1977，第 2–3、12 节，[10.1007/978-1-4684-9458-7](https://doi.org/10.1007/978-1-4684-9458-7)）的标准有限群表示论。本文给出恢复公式及所用中间步骤，不把书面推导计作新的内核验证。

## 从一个乘积到子域读数

按平凡、符号、标准表示排列 $S_3$ 的特征，它们在恒等元、换位、三轮换上的值依次为 $(1,1,1)$、$(1,-1,1)$、$(2,0,-1)$。令 $m_0,m_{\mathrm{sgn}},m_{\mathrm{std}}$ 为三个因子的局部阶数。对平凡子群、一个换位子群、$A_3$ 和全群，固定空间维数给出

$$
\begin{aligned}
e_1&=m_0+m_{\mathrm{sgn}}+2m_{\mathrm{std}},\\
e_2&=m_0+m_{\mathrm{std}},\qquad
e_3=m_0+m_{\mathrm{sgn}},\qquad e_G=m_0.
\end{aligned}
$$

所以 $m_0=e_G$、$m_{\mathrm{sgn}}=e_3-e_G$、$m_{\mathrm{std}}=e_2-e_G$。即使只读循环子群，也能先求 $m_0=(2e_2+e_3-e_1)/2$，再作相同的相减。原来只观察正则乘积的 $S_3$ 歧义，在扩大后的界面上确实消失，不能继续作为反例。

## 循环子群恰好恢复有理轨道总和

令有限群 $G$ 的指数为 $N$，$I$ 为其互不等价复不可约特征的集合，$E=\mathbb Q(\zeta_N)$，$\Gamma=\operatorname{Gal}(E/\mathbb Q)$。群 $\Gamma$ 对特征值的作用把 $I$ 分成轨道 $O$。对任意整数向量 $m=(m_\chi)_{\chi\in I}$，定义

$$
\begin{aligned}
\Theta(g)&=\sum_{\chi\in I}m_\chi\chi(g),\\
a_{H,\chi}&=\dim_{\mathbb C}V_\chi^H,\qquad
e_H(m)=\sum_{\chi\in I}a_{H,\chi}m_\chi,\\
M_O(m)&=\sum_{\chi\in O}m_\chi.
\end{aligned}
$$

精确结论是：任意两个整数向量 $m,m'$ 满足以下三个等价条件。

1. 对每个子群 $H\le G$，$e_H(m)=e_H(m')$。
2. 对每个循环子群 $C\le G$，$e_C(m)=e_C(m')$。
3. 对每个 $\Gamma$ 轨道 $O$，$M_O(m)=M_O(m')$。

**完整手工证明。** 表示在 $H$ 上的平均算子是到 $V_\chi^H$ 的幂等投影：重排有限和可见其像不变，且它在不变向量上为恒等。复数域上幂等算子的迹等于秩，故

$$
a_{H,\chi}=\frac1{|H|}\sum_{h\in H}\chi(h),\qquad
|H|e_H=\sum_{h\in H}\Theta(h).
$$

这里的割圆作用确实保持不可约性。半单分裂代数 $\overline{\mathbb Q}[G]$ 是全矩阵代数的乘积，故复不可约表示可在 $\overline{\mathbb Q}$ 上实现。把 $E$ 的自同构延拓到 $\overline{\mathbb Q}$ 后作用于该表示，仍保持简单性。若 $\sigma_a(\zeta_N)=\zeta_N^a$，每个 $g$ 的特征值都是阶数整除 $N$ 的单位根，所以

$$
\sigma_a(\chi(g))=\chi(g^a).
$$

平均式的左端是有理整数，因而 $a_{H,\chi}$ 在每个轨道上恒定；全部 $e_H$ 只依赖 $M_O$。这证明了第三条件推出第一条件，第一条件显然推出第二条件。

反向恢复是显式的。取 $C=\langle g\rangle$，$n=\operatorname{ord}(g)$；对 $d\mid n$，令 $C_d=\langle g^{n/d}\rangle$。用 $\mu$ 与 $\varphi$ 表示 Möbius 函数与 Euler 函数，置

$$
\begin{aligned}
U(C)&=\sum_{d\mid n}\mu(n/d)d\,e_{C_d},\\
R\Theta(g)&=\frac{U(C)}{\varphi(n)}.
\end{aligned}
$$

按元素所生成的子群划分 $C$。若 $B(D)$ 是 $\Theta$ 在 $D$ 的生成元上的和，则 $|C|e_C=\sum_{D\le C}B(D)$。循环子群由阶数的正因子唯一确定；有限除数 Möbius 反演遂给出

$$
U(C)=B(C)=\sum_{\substack{1\le a\le n\\(a,n)=1}}\Theta(g^a).
$$

当 $n=1$ 时取 $\mu(1)=\varphi(1)=1$，同样包含恒等元。由于 $n\mid N$，约化映射 $(\mathbb Z/N\mathbb Z)^\times\to(\mathbb Z/n\mathbb Z)^\times$ 满射：在整除 $n$ 的素数处把单位提升到 $N$ 中的更高素数幂，在其余素数处选择非零剩余类，再用中国剩余定理合并。该群同态的各纤维等大。结合特征的幂公式，得到

$$
\begin{aligned}
R\Theta&=\frac1{|\Gamma|}\sum_{\sigma\in\Gamma}\sigma(\Theta)\\
&=\sum_O\frac{M_O}{|O|}\sum_{\chi\in O}\chi.
\end{aligned}
$$

第二式用到每个轨道中，送往任一指定特征的自同构数相同，且整数 $m_\chi$ 被 $\Gamma$ 固定。最后，对任意 $\chi\in O$，不可约特征正交性给出

$$
M_O=\frac{|O|}{|G|}\sum_{g\in G}R\Theta(g)\overline{\chi(g)}.
$$

确实，代入上一式后，每项 $|G|^{-1}\sum_g\psi(g)\overline{\chi(g)}$ 在 $\psi=\chi$ 时为 $1$，其余为 $0$。故循环读数确定每个轨道总和，第二条件推出第三条件，等价性得证。

子群读数矩阵的有理秩因此恰为轨道数：轨道求和映射满射到有理轨道坐标，而上述公式给出其恢复。整数核则由同轨道内的坐标差 $b_\chi-b_\psi$ 生成，其中 $b_\chi$ 为单位坐标向量；选定轨道代表 $\chi_0$ 后，任何该轨道上的整数零和向量等于 $\sum_{\chi\ne\chi_0}m_\chi(b_\chi-b_{\chi_0})$。

所以所有个别坐标恰在每个不可约特征均为有理值时可恢复。这里允许有理系数逆，坐标是**复**不可约特征，并未声称各表示均可在有理数域上实现，也未声称任意整数读数均可实现。

## Schur 指标与整数相容性

$Q_8$ 的五个复不可约特征均为有理值；二维特征在 $1,-1$ 及三类非中心元素上的值为 $2,-2,0,0,0$，但其有理 Schur 指标为二。令 $Z=\{1,-1\}$，三条四阶循环子群的读数为 $e_i,e_j,e_k$，则

$$
\begin{aligned}
m_{\mathrm{two}}&=(e_1-e_Z)/2,\\
m_0&=(e_i+e_j+e_k-e_Z)/2,\\
m_i&=e_i-m_0,\qquad m_j=e_j-m_0,\qquad m_k=e_k-m_0.
\end{aligned}
$$

逐项核对即可：二维表示没有 $Z$ 或四阶子群不变向量，四个一维特征在 $Z$ 上均平凡，而每条四阶子群恰被平凡特征及一个非平凡一维特征消去。于是 $e_1=e_Z+2m_{\mathrm{two}}$、$e_Z=m_0+m_i+m_j+m_k$、$e_i=m_0+m_i$，其余两式相同。恢复分母保留真实的奇偶相容条件；式中的二不是额外的轨道重数或 Schur 指标修正。

## 单重性还剩多少歧义

现在假设 $m_\chi\ge0$。对大小为 $r$、总和为 $M$ 的一个轨道，在**该总和下所有非负整数分配**中，分类恰为：$M=0$ 或 $1$ 强迫各坐标至多一；$M>r$ 由抽屉原理强迫某坐标至少二；$2\le M\le r$ 同时允许单重分配与重复分配。最后一种情形的两种见证，是把一分别放在 $M$ 个坐标上，或把全部 $M$ 放在一个坐标上；恢复等价性保证两者的全部子群读数相同。

对完整向量，全部因子被强迫单重，当且仅当每个轨道总和至多一；某个重复因子被强迫出现，当且仅当某轨道总和超过其大小。若每个总和均不超过轨道大小，则可构造全体单重分配；其中任何轨道总和至少二时又可构造重复分配。这一分类限于指定观察模型。实点处的共轭关系、中心根数及额外算术条件可能排除某些分配。例如实点处实际共轭关系使 $m_\chi=m_{\bar\chi}$，所以 $C_3$ 非平凡轨道的总和二会确定 $(1,1)$。

非实临界线点仍有保留两种对称性的精确模型。取 $G=C_3$，特征按 $1,\chi,\bar\chi$ 排列；两个子群的读数行是 $(1,0,0)$ 与 $(1,1,1)$。取 $\gamma>0$、$z=(s-1/2)/i$，令平凡因子为 $F_0=1$，比较

$$
\begin{aligned}
A:\quad &F_\chi(z)=(z-\gamma)^2,\quad
F_{\bar\chi}(z)=(z+\gamma)^2,\\
B:\quad &F_\chi(z)=F_{\bar\chi}(z)=z^2-\gamma^2.
\end{aligned}
$$

两族对每个子群的完整乘积都相同：$P_G=1$、$P_1=(z^2-\gamma^2)^2$。在 $z=\gamma$，非平凡因子的阶数分别为 $(2,0)$ 与 $(1,1)$；在 $-\gamma$，第一族的阶数互换。实系数与直接代入给出

$$
F_{\bar\chi}(-z)=F_\chi(z),\qquad
F_{\bar\chi}(-\overline z)=\overline{F_\chi(z)}.
$$

在 $s$ 变量中，这正是单位根数一的抽象配对函数方程与通常的共轭关系，且全部零点都在 $\operatorname{Re}s=1/2$。相同整函数乘积也给出相同的乘积对数导数及其所有有定义的导数；提高这些乘积读数的精度无法分开两族。$\gamma=0$ 时两族阶数相同，所以正值条件不可删。

这些多项式**不是实际 Artin 或狄利克雷完成函数**。没有为它们提供算术 Euler 乘积、导子、Gamma 因子、完成函数增长或给定算术根数。反例只说明乘积与上述对称性本身不足，不证明实际重零点存在，也不排除借助额外算术数据恢复标签。

## 把恢复公式接回实际算术阶数

令 $K/\mathbb Q$ 有限 Galois，群为 $G$。在 $0<\operatorname{Re}\rho<1$ 处，假设各实际 Artin 函数具有非零亚纯芽。包含分歧因子的 Artin 形式论给出

$$
\begin{aligned}
\zeta_{K^H}(s)&=\prod_\chi L(s,\chi)^{a_{H,\chi}},\\
\operatorname{ord}_\rho\zeta_{K^H}
&=\sum_\chi a_{H,\chi}\operatorname{ord}_\rho L(s,\chi).
\end{aligned}
$$

第一式的指数来自 $\mathbb C[G/H]$ 的分解：Frobenius 互反律将各不可约重数识别为 $\dim V_\chi^H$。这是[固定域比较](appendix-c.md#sec-om-appc-symmetry-multiplicity)使用的标准算术输入；这里不把其全局解析理论重新构造出来。第二式的局部证明则完整而直接：将每个非零亚纯芽写作 $(s-\rho)^{m_\chi}$ 乘全纯单位，有限相乘后阶数相加，负阶数也包含在内。只比较未分歧 Euler 因子时，有限个遗漏因子在 $\operatorname{Re}s>0$ 都是单位，因为惯性不变空间上的 Frobenius 特征值是单位根。

将 $m_\chi=\operatorname{ord}_\rho L(s,\chi)$ 代入恢复公式，就从实际中间域阶数恢复了每个有理轨道的**有符号**总和。仅凭这些局部阶数等式，非单点轨道内的个别阶数仍未确定；若每个因子在此处全纯，才可令所有 $m_\chi\ge0$ 并应用上述单重性分类，同时保留实际函数的额外限制。一般 Artin 全纯性既不是这些线性等式的结果，也不是戴德金或狄利克雷 GRH 自动提供的输入。

甚至全部子群读数非负也不能仅凭等式推出各因子阶数非负。在 $S_3$ 中，$m=(2,0,-1)$ 给出 $(e_G,e_3,e_2,e_1)=(2,2,1,0)$；亚纯芽 $(t^2,1,t^{-1})$ 使每个子群乘积都没有极点，但一个因子有极点。这仍是芽模型，非实际 Artin 数据；实际诱导 Hecke 恒等式另有约束。它防止把乘积全纯性误用为因子全纯性。

对 $\mathbb Q$ 的循环三次扩张，这些特征属于狄利克雷理论，其临界带全纯性与零点定位已在相应已覆盖范围内；这里并未发现新的定位问题。各个实际因子的零点是否单重仍是另一个问题。本节的有限恢复公式和多项式模型均未解决它，也未解决一般 Hecke、戴德金或 Artin 前沿。
