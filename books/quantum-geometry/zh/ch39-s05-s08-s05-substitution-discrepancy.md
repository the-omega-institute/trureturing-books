# O.2.5 替代词交替偏差与对数平方界 {#sec-ch39-s05-s08-s05-substitution-discrepancy}

对于 Tribonacci 词，普通字母计数的平衡性与按位置奇偶加权的和是不同的量。沿用 $A=0$、$B=1$、$C=2$ 的字母编码，取整数权重

$$
\begin{aligned}
w(A)&=2,\qquad w(B)=1,\qquad w(C)=0,\\
F(v)&=\sum_{r=0}^{|v|-1}(-1)^r w(v_r),\\
W_{[s,s+m)}&=W_sW_{s+1}\cdots W_{s+m-1}.
\end{aligned}
$$

这里 $s,m\in\mathbb N$，位置从零编号；空字 $\varepsilon$ 满足 $F(\varepsilon)=0$。每个区段的首项都取正号，与全局起点 $s$ 的奇偶无关。前面的跃迁恰为 $t_X=\rho^{w(X)}$，故有限乘积满足

$$
\prod_{r=0}^{m-1}t_{W_{s+r}}^{\,(-1)^r}
=\rho^{F(W_{[s,s+m)})}.
$$

这说明交替电荷为什么会进入跃迁比值的估计，却尚未给出谱界。下面的精确陈述与构造来自 [Tribonacci 前缀反例的源证明](https://github.com/the-omega-institute/trureturing/pull/30577)。

::: {.theorem #thm-ch39-p2e-tribonacci-prefix-log-refutation title="实际 Tribonacci 词的统一对数区段界不成立" lean="D5/S1/Words/TribonacciPrefixRefutation.result"}
对上述固定的实际词 $W$ 与整数权重 $w$，有

$$
\neg\left(
\begin{aligned}
&\exists K\in\mathbb R,\quad 0<K\ \land\\
&\forall s,m\in\mathbb N,\quad
\left|F(W_{[s,s+m)})\right|
\le K\log(m+2)
\end{aligned}
\right).
$$

不等式中的整数电荷与自然数长度均视为实数，$\log$ 为自然对数；量词包含 $m=0$，没有长度下限或起点限制。
:::

::: proof
取 $\tau=\sigma^4$，将其逐字延伸到有限字。四次实际替代给出

$$
\begin{aligned}
\tau(A)&=ABACABAABACAB,&|\tau(A)|&=13,\\
\tau(B)&=ABACABAABAC,&|\tau(B)|&=11,\\
\tau(C)&=ABACABA,&|\tau(C)|&=7.
\end{aligned}
$$

每个 $\tau^n(X)$ 的长度都为奇数：$n=0$ 时长度为一；下一层分别拼接 $13$、$11$ 或 $7$ 个前层奇长块，故可对所有字母同时归纳。任意有限字的拼接恒等式为

$$
F(uv)=F(u)+(-1)^{|u|}F(v).
$$

因此，展开 $\tau^{n+1}(X)$ 时，每个前层块都翻转下一块的符号。令 $a_n=F(\tau^n(A))$、$b_n=F(\tau^n(B))$、$c_n=F(\tau^n(C))$。在上述三个实际像中逐块交替取号，得到对每个 $n\in\mathbb N$ 都成立的递推

$$
\begin{aligned}
(a_0,b_0,c_0)&=(2,1,0),\\
a_{n+1}&=a_n,\\
b_{n+1}&=2a_n-b_n,\\
c_{n+1}&=4a_n-2b_n-c_n.
\end{aligned}
$$

由 $a_{n+1}=a_n$ 与初值知 $a_n=2$，于是 $b$ 的递推化为 $b_{n+1}-2=-(b_n-2)$。再令 $d_n=(-1)^n(c_n-2)$，$c$ 的递推化为 $d_{n+1}=d_n-2$，且 $d_0=-2$。于是全层数的解为

$$
\begin{aligned}
a_n&=2,\\
b_n&=2-(-1)^n,\\
c_n&=2-(2n+2)(-1)^n.
\end{aligned}
$$

整块 $A$ 像的电荷恒为 $2$，却不能控制它内部的前缀。定义具体的有限字族

$$
U_0=\varepsilon,\qquad
U_{n+1}=\tau^{n+1}(C)U_n,\qquad m_n=|U_n|.
$$

新块接在前面。逐字恒等式 $\tau(A)=\tau(C)\,A\,BACAB$ 给出

$$
\tau^{n+1}(A)=
\tau^{n+1}(C)\,\tau^n(A)\,\tau^n(BACAB).
$$

空字 $U_0$ 是 $A$ 的前缀；若 $\tau^n(A)=U_nR_n$，则上式变成

$$
\tau^{n+1}(A)=
U_{n+1}R_n\,\tau^n(BACAB).
$$

归纳可知 $U_n$ 是 $\tau^n(A)=\sigma^{4n}(A)$ 的实际前缀，因而

$$
W_{[0,m_n)}=U_n.
$$

这一步使用的正是从 $A$ 出发的原始无限词，没有另设出现位置假设，也没有循环闭合或位置平移。三个四步像都非空，故 $m_n>0$（$n\ge1$）；对所有字母同时归纳，每层至多拼接十三个前层像，得到 $|\tau^n(X)|\le13^n$。结合前缀包含关系，

$$
0<m_n\le|\tau^n(A)|\le13^n\qquad(n\ge1).
$$

令 $q_n=F(U_n)$。新接在前面的 $\tau^{n+1}(C)$ 长为奇数，所以

$$
q_0=0,\qquad q_{n+1}=c_{n+1}-q_n.
$$

为显式解出这次累积，令 $r_n=(-1)^n(q_n-1)$。代入 $c_{n+1}$ 的公式，得到 $r_0=-1$ 与 $r_{n+1}=r_n-(2n+4)$。求和即得

$$
\begin{aligned}
q_n&=1-(-1)^n(n^2+3n+1)\\
&=\begin{cases}
-n(n+3),&n\text{ 为偶数},\\
(n+1)(n+2),&n\text{ 为奇数}.
\end{cases}
\end{aligned}
$$

故 $|q_n|\ge n^2$，包括 $n=0$。另一方面，当 $n\ge1$ 时，$13^n\ge1$ 且 $3\le3^n$，故 $m_n+2\le13^n+2\le3\cdot13^n\le39^n$，从而

$$
\log(m_n+2)\le n\log39.
$$

现在假设定理中被否定的统一界成立，取其常数 $K>0$，再取自然数 $n>K\log39$。因 $K\log39>0$，有 $n\ge1$。在真正从零开始的前缀上，

$$
\begin{aligned}
\left|F(W_{[0,m_n)})\right|
&=|q_n|\ge n^2\\
&>Kn\log39
\ge K\log(m_n+2),
\end{aligned}
$$

与 $s=0$、$m=m_n$ 时的统一界矛盾。这个反证覆盖每个正实数 $K$；从零开始的具体反例族是证明中的构造，不是另加假设，也不是由有限样本外推的结论。完整证明由 Lean 内核检查。
:::

反例族说明某些真实前缀的电荷可以逐层累积；要控制任意起点、任意长度的区段，还须同时控制每层块内部的所有前缀。这里可以复用一个与 Tribonacci 字母表无关的估计：每层至多留下一块未走完的子块，其余完整子块的电荷逐层相加。

下列前缀包络控制一般替代词的所有截取前缀，统一对数平方界控制实际 Tribonacci 词的任意区段；后文 [@thm-ch39-p2e-tribonacci-open-chain-zero-gap] 给出每个固定 $0<\rho<1$ 下，指定偶数开前缀的最小绝对特征值沿全序列趋零。定量的谱结论见附录 O.2.6 的两条手工推导。指定偶数开前缀的界对跃迁参数一致，固定参数的锐渐近式对任意起点一致。见 [@ex-ch39-p2e-tribonacci-prefix-rate] 与 [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]。

::: {.lemma #lem-ch39-p2e-substitution-prefix-envelope title="替代词的逐层前缀包络" lean="D5/S1/Words/SubstitutionPrefixEnvelope.prefix_envelope"}
设 $\mathcal A$ 为任意字母表，$w:\mathcal A\to\mathbb Z$ 为整数权重，$f$ 将每个字母映为一个有限字，并按拼接延伸到有限字。约定 $f^0(a)$ 为单字母字 $a$，且

$$
Q(v)=\sum_{r=0}^{|v|-1}(-1)^r w(v_r).
$$

设 $M\in\mathbb Z$、$B\in\mathbb N$、$H:\mathbb N\to\mathbb Z$ 满足

$$
\begin{aligned}
&0\le M,\qquad 0\le H(i)
&&\text{对所有 }i\in\mathbb N,\\
&|w(a)|\le M,\qquad |f(a)|\le B
&&\text{对所有 }a\in\mathcal A,\\
&|Q(f^i(a))|\le H(i)
&&\text{对所有 }i\in\mathbb N,\ a\in\mathcal A.
\end{aligned}
$$

则对所有 $j,t\in\mathbb N$ 与 $a\in\mathcal A$，

$$
\left|Q\bigl(\operatorname{take}_t(f^j(a))\bigr)\right|
\le P(j):=M+B\sum_{i=0}^{j-1}H(i).
$$

其中 $\operatorname{take}_t$ 取前 $\min(t,|f^j(a)|)$ 个字母，$j=0$ 时求和为空。结论包含空前缀、整个像与超出字长的截取指标；不要求字母表有限、像非空或像长具有特定奇偶性。
:::

::: {.proof #pf-ch39-p2e-substitution-prefix-envelope}
本证明依照 [源声明 `prefix_envelope`](lean:D5/S1/Words/SubstitutionPrefixEnvelope.prefix_envelope) 的陈述与论证展开。

局部从正号开始的交替和满足 $Q(uv)=Q(u)+(-1)^{|u|}Q(v)$，所以 $|Q(uv)|\le|Q(u)|+|Q(v)|$。零层像只是一个字母，所有前缀的绝对电荷至多为 $M$。将 $f^{j+1}(a)$ 写成由 $f(a)$ 指定的至多 $B$ 个 $j$ 层子块，任意前缀由若干完整子块与至多一个子块的前缀组成。完整部分贡献至多 $BH(j)$，未完成的部分由归纳假设控制在 $P(j)$ 内，故总量至多 $P(j)+BH(j)=P(j+1)$。若截取指标超过总长，则只有完整块；空像同样不增加电荷。整个归纳只用绝对值估计，不丢掉拼接时的相位。

完整证明由 Lean 内核检查。
:::

对于实际 Tribonacci 词，完整块的电荷公式给出线性的 $H(j)$，上式便给出二次的 $P(j)$。还需把任意实际区段放进合适层数的块中，才能得到与起点无关的界。

::: {.theorem #thm-ch39-p2e-tribonacci-uniform-log-squared title="实际 Tribonacci 词的统一对数平方区段界" lean="D5/S1/Words/TribonacciUniformLogSquared.uniform_log_squared"}
取 $\sigma(A)=AB$、$\sigma(B)=AC$、$\sigma(C)=A$，令 $W=\lim_{n\to\infty}\sigma^n(A)$ 为从 $A$ 出发、从零编号的无限词。赋予整数权重 $w(A)=2$、$w(B)=1$、$w(C)=0$，并在每个区段内部从正号开始定义

$$
F(W_{[s,s+m)})=\sum_{r=0}^{m-1}(-1)^r w(W_{s+r}).
$$

存在一个与起点及长度都无关的实常数 $C>0$，使

$$
\forall s,m\in\mathbb N,\qquad
\left|F(W_{[s,s+m)})\right|
\le C\bigl(\log(m+2)\bigr)^2.
$$

整数电荷与自然数长度在不等式中视为实数，$\log$ 为自然对数。量词包含 $m=0$，此时电荷为零；即使 $s$ 为奇数，区段首项仍取正号。
:::

::: {.proof #pf-ch39-p2e-tribonacci-uniform-log-squared}
本证明依照 [源声明 `uniform_log_squared`](lean:D5/S1/Words/TribonacciUniformLogSquared.uniform_log_squared) 的陈述与论证展开。

**完整块到前缀。** 沿用 $\tau=\sigma^4$。它的三个像长分别为 $13,11,7$。前面求出的完整块电荷为 $2$、$2-(-1)^j$ 与 $2-(2j+2)(-1)^j$，因此对所有字母 $X$ 与层数 $j$，

$$
|F(\tau^j(X))|\le H(j):=2j+4.
$$

把 [@lem-ch39-p2e-substitution-prefix-envelope] 用于 $M=2$、$B=13$ 与此 $H$，得到每个 $j$ 层像的所有前缀的共同包络

$$
\begin{aligned}
P(j)&=2+13\sum_{i=0}^{j-1}(2i+4)\\
&=2+13j^2+39j.
\end{aligned}
$$

这是对所有截取位置的控制，不能仅由完整 $A$ 块的恒定电荷 $2$ 代替。

**前缀到局部区段。** 设 $v$ 是 $T=\tau^j(X)\tau^j(Y)$ 的一个连续子字。$T$ 的每个前缀至多由这两个块各自的一个前缀拼成，故其绝对电荷至多为 $2P(j)$。若 $R$ 是 $v$ 之前的前缀，则 $R$ 与 $Rv$ 都是 $T$ 的前缀，而

$$
F(Rv)-F(R)=(-1)^{|R|}F(v).
$$

取绝对值得到

$$
|F(v)|\le4P(j)\le156(j+1)^2\qquad(j\in\mathbb N).
$$

这个两块估计不要求块长为奇数，也不预设这两个块在无限词中的出现位置。只落在一个块内的区段也适用，因为它是 $\tau^j(X)\tau^j(X)$ 的连续子字。

**实际词中的包含关系。** 三个 $\tau$ 像的长度都至少为 $7$。从零层长度为一出发，对所有字母同时归纳，每一步至少拼接七个前层像，故

$$
|\tau^j(X)|\ge7^j\qquad\text{对所有 }j\in\mathbb N,\ X\in\{A,B,C\}.
$$

现在固定任意 $s$ 与 $m>0$，取 $k=\lfloor\log_7 m\rfloor$、$j=k+1$，使 $7^k\le m<7^j$。选足够大的 $N\ge j$，使 $s+m\le|\tau^N(A)|$。由于这些 $A$ 像是 $W$ 的实际前缀，$W_{[s,s+m)}$ 恰等于从 $\tau^N(A)$ 删去前 $s$ 个字母后再取 $m$ 个字母的字。迭代的拼接恒等式进一步给出

$$
\tau^N(A)=\tau^j\bigl(\tau^{N-j}(A)\bigr).
$$

右边是按实际出现顺序排列的 $j$ 层块，且每一块都严格长于 $m$。从区段首字母所在块开始，长度为 $m$ 的区段只能留在这一块内，或进入紧随其后的第二块；若进入第二块，剩余长度小于 $m$，不可能穿过整个第二块。若首块已经是最后一块，则总长度条件保证区段在该块内结束。因此，整个实际区段确实包含于一块或两块相邻像中，可以应用上一段的 $156(j+1)^2$ 界。选择较高的 $N$ 只为容纳起点 $s$；决定估计大小的 $j$ 只由 $m$ 决定。

**层数到长度。** 由 $2^k\le7^k\le m$ 与对数的单调性，

$$
\begin{aligned}
k\log2&\le\log(m+2),\\
\log2&\le\log(m+2),\\
(j+1)\log2=(k+2)\log2&\le3\log(m+2).
\end{aligned}
$$

两边非负且 $\log2>0$，所以平方并代入区段估计，得到

$$
\begin{aligned}
|F(W_{[s,s+m)})|
&\le156(j+1)^2\\
&\le\frac{1404}{(\log2)^2}\bigl(\log(m+2)\bigr)^2.
\end{aligned}
$$

空区段的电荷为零，另行直接满足同一不等式。于是 $C=1404/(\log2)^2>0$ 是存在量词的一个充分见证；这里没有优化这个常数。

完整证明由 Lean 内核检查。
:::

::: {.remark #rem-ch39-p2e-tribonacci-refutation-boundaries title="交替偏差、谱文献与物理适用边界"}
**文献背景与适用边界，未作为本书的物理形式化结论。** 前缀反例中 $|q_n|\ge n^2$ 的平方是替代层数 $n$ 的平方，但已有的长度估计也确定了最坏情形的阶。在本备注中，记 $Q(s,m)=F(W_{[s,s+m)})$，并将电荷与长度视为实数参与以下不等式。对 $n\ge1$，已有 $0<\log(m_n+2)\le n\log39$；两边非负且 $\log39>0$，平方后结合 [@thm-ch39-p2e-tribonacci-uniform-log-squared]，用同一个 $C>0$ 得到

$$
\begin{aligned}
\frac{(\log(m_n+2))^2}{(\log39)^2}
&\le n^2\le|q_n|=|Q(0,m_n)|\\
&\le C(\log(m_n+2))^2.
\end{aligned}
$$

递推式给出 $m_{n+1}=|\sigma^{4(n+1)}(C)|+m_n>m_n$，因为每个字母像都非空。因此，这些实际前缀长度严格递增且无界，沿它们已得到对数平方阶的双侧界。$n=0$ 时 $m_0=q_0=0$，不在这个正下界的适用范围内。

为明确长度截止与精确长度的区别，在本备注中定义

$$
\begin{aligned}
P(M)&=\max_{\substack{m\in\mathbb N\\0\le m\le M}}|Q(0,m)|,\\
R(M)&=\sup_{\substack{s\in\mathbb N\\m\in\mathbb N,\ m\le M}}|Q(s,m)|.
\end{aligned}
$$

这里 $M\in\mathbb N$；$R(M)$ 中的起点 $s$ 遍历所有自然数，不受 $M$ 限制。$P(M)$ 是非空有限集的最大值；统一上界使 $R(M)$ 的非空取值集有上界。对每个正自然数 $M$，同一个常数 $C>0$ 满足

$$
\begin{aligned}
\frac{(\log(M+2))^2}{4(\log39)^2}
&\le P(M)\le R(M)\\
&\le C(\log(M+2))^2.
\end{aligned}
$$

下界可直接由已有前缀估计推出。当 $M\ge13$ 时，取 $n=\lfloor\log_{13}M\rfloor\ge1$，则 $13^n\le M<13^{n+1}$，而 $m_n\le13^n\le M$，故 $P(M)\ge|Q(0,m_n)|\ge n^2$。又由 $M+2\le3M$，

$$
\begin{aligned}
\log(M+2)&\le\log3+\log M\\
&\le\log3+(n+1)\log13\\
&\le(n+1)\log39\le2n\log39.
\end{aligned}
$$

平方并除以正数 $4(\log39)^2$ 即得所需下界。当 $1\le M\le12$ 时，用实际单字母前缀 $W_{[0,1)}=A$，其电荷 $Q(0,1)=2$，故 $P(M)\ge2$；同时 $\log(M+2)\le\log14<\log39$，所需下界的左端小于 $1/4$。上界则对每个 $m\le M$ 与任意 $s\in\mathbb N$ 使用统一界和 $0<\log(m+2)\le\log(M+2)$，再取最大值或上确界；$s=0$ 的情形给出 $P(M)\le R(M)$。因此，前缀累计最大值与所有起点的累计上确界都是对数平方阶，统一上界的最坏情形阶已经是锐的。这组双侧界采用粗略常数。$M=0$ 时 $P(0)=R(0)=0$，上述正下界不成立。

这仍须与每个精确长度上的断言区分开。完整 $A$ 像给出另一族实际前缀：令 $\ell_n=|\sigma^{4n}(A)|$，则前面的 $a_n=2$ 与实际前缀包含关系给出

$$
Q(0,\ell_n)=2,\qquad \ell_n\ge4n+1\qquad(n\in\mathbb N).
$$

长度下界来自 $\sigma^{k+1}(A)=\sigma^k(A)\sigma^k(B)$（$k\ge0$）：每个 $B$ 像非空，故长度从一开始，每一步至少增加一。因而 $\ell_n\to\infty$，而 $|Q(0,\ell_n)|/(\log(\ell_n+2))^2\to0$：不存在 $c>0$ 与 $m_0\in\mathbb N$，使所有 $m\ge m_0$ 都有 $|Q(0,m)|\ge c(\log(m+2))^2$。对所有起点同时要求这种下界也不成立，因为它包含起点零。

**手工推导。** 固定精确长度后再对起点取上确界，记 $E(m)=\sup_{s\in\mathbb N}|Q(s,m)|$。上面的冻结前缀反例的证明给出了字族 $U_n$ 及其电荷 $q_n$。冻结的统一对数平方界保证 $E(m)$ 有限，故 $R(M)=\max_{0\le m\le M}E(m)$。令 $D_n=n^2+3n+1$，则对每个 $n\in\mathbb N$，

$$
E(\ell_n)=\max_{0\le m\le\ell_n}E(m)=2D_n.
$$

下面用完整块的电荷和块内两端的前缀电荷证明这个等式。$n=0$ 时 $\ell_0=1$，空区段的电荷为零，单字母电荷最大为 $2$，由起点零的 $A$ 达到。

记 $h_n(X)=|\tau^n(X)|$、$\epsilon_n=(-1)^n$。从字面像可见，$\tau(C)$ 是 $\tau(B)$ 的真前缀，$\tau(B)$ 是 $\tau(A)$ 的真前缀。由于 $\tau$ 的每个字母像均非空，施加 $\tau^{n-1}$ 保持真前缀关系。故对 $n\ge1$，$h_n(C)<h_n(B)<h_n(A)=\ell_n$。对每种块 $\tau^n(X)$，在它自己的偏移范围 $0\le t<h_n(X)$ 内，前缀电荷都等于 $S(t)=Q(0,t)$。零层时三种块都只有偏移零，前缀均为空。对每个 $n\ge0$，上面的完整块公式给出 $F(\tau^n(X))=2-\epsilon_n d_n(X)$，其中 $(d_n(A),d_n(B),d_n(C))=(0,1,2n+2)$。

令 $Z_n(t)=\epsilon_n(S(t)-1)$ 及 $D_{-1}=-1$。下面在 $A$ 块的偏移范围 $0\le t<\ell_n$ 内证明这个界，因而它也适用于三种块各自的偏移范围。

$$
-D_n\le Z_n(t)\le D_{n-1}.
$$

在零层唯一的偏移为 $t=0$，且 $Z_0(0)=-1$。对 $n\ge1$，写 $\tau(A)=Y_0\cdots Y_{12}=ABACABAABACAB$。若 $t$ 落在第 $i$ 个子块 $\tau^{n-1}(Y_i)$ 内、距该块首 $u$ 个字母，则

$$
\begin{aligned}
Z_n(t)&=K_i-(-1)^i Z_{n-1}(u),\\
K_i&=\sum_{h=0}^{i-1}(-1)^h d_{n-1}(Y_h).
\end{aligned}
$$

当子块处在零层时，唯一的块内偏移对应空前缀。前面的 $i$ 个奇长子块各翻转一次符号。它们电荷中的常数项贡献 $2\sum_{h<i}(-1)^h$，再加上子块前缀中的常数项 $(-1)^i$，合为 $1$，正好被 $S(t)-1$ 消去。按字面像依次交替累计权重 $(0,1,2n)$，得到

$$
\begin{aligned}
(K_i)_{i=0}^{12}&=\bigl(0,0,-1,-1,-2n-1,-2n-1,-2n-2,\\
&\qquad -2n-2,-2n-2,-2n-1,-2n-1,-1,-1\bigr).
\end{aligned}
$$

由归纳假设，$\lvert Z_{n-1}(u)\rvert\le D_{n-1}$。于是无论 $i$ 的奇偶性如何，递推给出上界 $D_{n-1}$，下界为 $-(2n+2)-D_{n-1}=-D_n$。

对 $n\ge1$，用 $W=\tau^n(W)$ 把实际词分成 $n$ 层块。比较 $\tau(A)$ 与 $\tau(C)$ 的字母计数 $(7,4,2)$ 和 $(4,2,1)$，得到 $2h_n(C)=\ell_n+\ell_{n-1}>\ell_n$。因为 $C$ 块最短，任意两块的总长至少为 $2h_n(C)$。长度 $m\le\ell_n$ 的区段至多跨过两道块边界，否则其中至少包含两块完整的中间块。

把边界上的端点记为后一块的偏移零。设区段从块 $X_0$ 的偏移 $t$ 开始，跨 $j$ 道边界，在块 $X_j$ 的偏移 $r$ 结束，此处 $X_i$ 表示该块对应的字母。每块都为奇长，起点的局部符号由 $(-1)^t$ 恢复。按拼接公式减去起点前缀，再加上终点前缀，有

$$
\begin{aligned}
\epsilon_n(-1)^t Q(s,m)
&=-\sum_{i=0}^{j-1}(-1)^i d_n(X_i)+(-1)^j Z_n(r)-Z_n(t).
\end{aligned}
$$

这里交替完整块中的常数项与两端前缀的常数项抵消。由前缀界，右端在三种情形下满足

$$
\begin{aligned}
j=0:\quad &|Z_n(r)-Z_n(t)|\le D_n+D_{n-1}\le2D_n,\\
j=1:\quad &-(2n+2)-2D_{n-1}\le -d_n(X_0)-Z_n(r)-Z_n(t)\le2D_n,\\
j=2:\quad
&|d_n(X_1)-d_n(X_0)+Z_n(r)-Z_n(t)|\\
&\hspace{2em}\le 2n+2+D_n+D_{n-1}=2D_n.
\end{aligned}
$$

又因 $2n+2=D_n-D_{n-1}$，$j=1$ 的下界也至少是 $-2D_n$。这就控制了所有起点和所有 $m\le\ell_n$。

取等的区段由 $\tau(A)$ 中零编号第 $6$、$7$ 位的相邻 $AA$ 给出。施加 $\tau^n$ 后，实际词中出现两块相邻的 $\tau^n(A)$。在两块中各取偏移 $m_n=|U_n|$ 作为端点，区段长恰为 $\ell_n$。偏移是严格小于块长的，因为前缀构造中 $\tau^0(A)=U_0 A$，每次由 $\tau^n(A)=U_n R_n$ 得到新余字 $R_{n+1}=R_n\tau^n(BACAB)$，它始终非空。$U_n$ 由 $n$ 个奇长块拼成，故 $(-1)^{m_n}=\epsilon_n$。由 [@thm-ch39-p2e-tribonacci-prefix-log-refutation] 的证明，$q_n=1-\epsilon_n D_n$。区段以局部正号计得的电荷为

$$
Q\bigl(|\tau^n(ABACAB)|+m_n,\ell_n\bigr)
=(-1)^{m_n}(2-2q_n)=2D_n.
$$

同一个 $m_n$ 也使 $Z_n(m_n)=-D_n$，而 $n\ge1$ 时第一子块内取 $u=m_{n-1}$ 即达到 $D_{n-1}$。前三个正层数给出 $E(13)=10$、$E(149)=22$、$E(1705)=38$，可与独立的有限计算核对。[上游有限证书](https://github.com/the-omega-institute/trureturing/issues/30692#issuecomment-6889220282)

令 $\beta>1$ 满足 $\beta^3=\beta^2+\beta+1$，并记 $\Lambda=\beta^4$。由字面恒等式 $\sigma^3(A)=\sigma^2(A)\sigma(A)A$，长度 $L_k=|\sigma^k(A)|$ 满足 $L_{k+3}=L_{k+2}+L_{k+1}+L_k$。在 $k=0,1,2$ 上取 $L_k/\beta^k$ 的最小值和最大值作为正界，递推把两界传给所有 $k$。由 $\ell_n=L_{4n}$ 得 $\log(\ell_n+2)=n\log\Lambda+O(1)$，相邻两个截止长度的对数之比趋于 $1$。当 $\ell_n\le M<\ell_{n+1}$ 时，$2D_n\le R(M)\le2D_{n+1}$。于是

$$
\lim_{M\to\infty}\frac{R(M)}{(\log(M+2))^2}
=\limsup_{m\to\infty}\frac{E(m)}{(\log(m+2))^2}
=\frac{2}{(\log(\beta^4))^2}.
$$

其中精确长度的上极限由 $E(m)\le R(m)$ 从上方控制，并沿 $m=\ell_n$ 达到。

**有多少长度接近峰值？** 令 $\log_\Lambda x=\log x/\log\Lambda$，对 $0\le\gamma<1$ 定义

$$
A_\gamma(M)=\#\{1\le m\le M:E(m)\ge(2-\gamma)(\log_\Lambda(m+2))^2\}.
$$

令 $d=\log_\Lambda5$。对 $0\le\gamma<1$ 与所有充分大的 $M$，一致有

$$
\log A_\gamma(M)=d\log M+
  \Theta\!\left(\sqrt{\log M+\gamma(\log M)^2}\right).
$$

第二项介于该平方根的两个正绝对常数倍之间。因此恰在峰值系数处，长度数为 $M^d\exp(\Theta(\sqrt{\log M}))$。沿任何 $\gamma(M)\to0$ 的序列，计数指数都趋于 $d$。

先取 $\ell_{n-1}<m\le\ell_n$，此时 $\log_\Lambda(m+2)=n+O(1)$。上文跨越至多两个块边界的公式给出 $|Q(s,m)|\le |Z_n(t)|+|Z_n(u)|+O(n)$，其中 $t,u$ 为两端的块内偏移。若 $m$ 计入 $A_\gamma$，取达到 $E(m)$ 的因子。因每端都有 $|Z_n|\le n^2+O(n)$，两端各自都满足 $|Z_n|\ge(1-\gamma)n^2-O(n)$。

从每一端的长 $n$ 地址展开 $Z_r=K_i-(-1)^i Z_{r-1}$，初始符号选到展开的是 $|Z_n|$。在剩余 $r$ 层时，表中 $K_i=-2r\,\mathbf1_{\{4\le i\le10\}}+O(1)$。把一层的主项记为 $2r c_r$，则 $c_r\in\{-1,0,1\}$。称 $c_r=1$ 的层为满贡献层；此时传入该层的符号为负，且下标介于 $4$ 与 $10$ 之间。由 $|Q|$ 的上界和一致的 $O(n)$ 总误差，两端展开相对于 $2\sum_{r=1}^n2r$ 的亏量总和至多为 $\gamma n^2+O(n)$。每个 $c_r<1$ 的层至少亏去 $2r$。把两端的这些层、各自相邻的较粗一层（若存在）以及第 $1$ 层合成集合 $B$，则 $\sum_{r\in B}r\le\gamma n^2+Cn$，因为一个亏量层与紧邻层的权重之和至多为 $2r+1$。在 $B$ 外的每一层，两端在本层与相邻细层的系数均为一。为保持负号，本层的两个下标都必须是奇数，故都在 $\{5,7,9\}$ 内。

记 $a_r=|\tau^r(A)|,\ b_r=|\tau^r(B)|,\ c'_r=|\tau^r(C)|$。在有相应下标的任一父块中，走到子块 $5,7,9$ 所跳过的字数分别为 $g_r,g_r+u_r,g_r+2u_r$，其中

$$
g_r=3a_{r-1}+b_{r-1}+c'_{r-1},\qquad u_r=a_{r-1}+b_{r-1}.
$$

这是因为三个父像均为 $\tau(A)$ 的前缀，从下标 $5$ 到 $7$ 和从 $7$ 到 $9$ 各跳过一个 $A$ 和一个 $B$。同层两端的偏移之差只有五种可能，即 $d_ru_r$，$-2\le d_r\le2$。在 $B$ 中的层，每个下标同样唯一决定所跳过的前缀，故至多有 $13^2$ 种差值。长度 $m$ 等于终端偏移减去起端偏移，再加跨过的零至两个块的全长；该附加量只有有界种选择。令 $W_n=\gamma n^2+Cn$、$y=13^2/5$，则这一范围内的长度数至多为 $O(5^n)$ 乘以下式，

$$
\sum_{\sum_{r\in B}r\le W_n}y^{|B|}
 \le e^{\lambda W_n}\prod_{r=1}^n(1+y e^{-\lambda r})
 \le \exp(\lambda W_n+y/\lambda)\qquad(\lambda>0).
$$

末步用了 $\sum_{r\ge1}e^{-\lambda r}=1/(e^\lambda-1)\le1/\lambda$。取 $\lambda=\sqrt{y/W_n}$，按层求和至覆盖 $M$ 的首层，由 $\log\ell_n=n\log\Lambda+O(1)$ 及 $5^n$ 的几何增长，得到 $A_\gamma(M)\le C M^{\log_\Lambda5}\exp(C[\sqrt\gamma\log M+\sqrt{\log M}])$，对 $M\ge2$ 与 $0\le\gamma<1$ 一致。

为取下界，在实际的相邻 $\tau^n(AA)$ 两块上分别选一个偏移，两端逐层独立取 $5,7,9$。从 $A$ 出发，这三步总是进入 $B,A,A$，故所有选择都能实现。这三个奇下标均有 $K_i=-2r-1-\mathbf1_{\{i=7\}}$。由 $Z_0=-1$ 递推，每个端点恰有 $Z_n=-(n+1)^2-v_7$，其中 $v_7$ 为该端选择下标 $7$ 的次数。跨一个 $A$ 块的公式遂给 $|Q|\ge2(n+1)^2$。得到的长度为 $\ell_n+\sum_{r=1}^n d_ru_r$，每层五种差数字均可独立实现。每个 $\tau$ 像至少长七，故 $u_{r+1}\ge7u_r$，从而 $u_r>4\sum_{i<r}u_i$。比较两个不同数字串的最高差异位可知，所得 $5^n$ 个长度两两不同。它们都介于 $1$ 和 $2\ell_n$ 之间。从 $k=0,1,2$ 出发按长度递推，得 $|\sigma^k(A)|\le2\beta^k$。由 $\beta>\sqrt3$ 知 $2\ell_n+2\le6\Lambda^n<\Lambda^{n+1}$，故即使 $\gamma=0$，这些长度也全都严格超过阈值。

为构造更多互异长度，固定 $0\le k<n$。从第 $n$ 层到第 $k+1$ 层，两端仍各自独立取上述三个奇下标。进入两端剩余的第 $k$ 层块后，左端每一步都取下标 $7$，右端任选 $0\le v<h_k(C)$。左端的两种可能父型 $A,B$ 给出相同偏移，由上面的精确式得 $Z_k=-D_k$。再用 $Z_k(v)\le D_{k-1}$，跨一个块的公式给出

$$
|Q|\ge 2[(n+1)^2-(k+1)^2]+D_k-D_{k-1}
      =2(n+1)^2-2k(k+1) .
$$

不同的高位和至少相隔 $u_{k+1}$，因为同一增长界给出 $u_r-4\sum_{k<i<r}u_i\ge u_{k+1}$。追加的偏移取遍至多 $u_{k+1}$ 个连续整数，故共有 $5^{n-k}h_k(C)$ 个互异长度。由上文的块长恒等式，$h_k(C)\asymp\Lambda^k$。

为使下界一直适用至 $\gamma=0$，保留常数 $c=\log_\Lambda6<1$。由同一长度界，所有构造长度均满足 $\log_\Lambda(m+2)\le n+c$。$2(n+1)^2$ 超过 $(2-\gamma)(n+c)^2$ 的部分至少为 $4(1-c)n+\gamma n^2$。取充分小的绝对常数 $\delta>0$，令 $k=\lfloor\delta\sqrt{n+\gamma n^2}\rfloor$，对充分大的 $n$ 便有 $2k(k+1)<4(1-c)n+\gamma n^2$ 且 $k<n$。选使 $2\ell_n\le M$ 的最大 $n$，有 $\log M=n\log\Lambda+O(1)$。上述 $5^{n-k}h_k(C)$ 个互异见证使对数计数至少为 $n\log5+k\log(\Lambda/5)-O(1)$，这也给出了 $\gamma=0$ 处的正修正项。固定 $\gamma>0$ 时，还可对任意 $0<\alpha<\sqrt{\gamma/2}$ 取 $k/n\to\alpha$，故下计数指数至少为 $d+(1-d)\sqrt{\gamma/2}$。

**固定正亏量处的指数。** 对每个固定的 $0<\gamma<1$，极限 $d(\gamma)=\lim_{M\to\infty}\log A_\gamma(M)/\log M$ 存在，可由互异端点位移上的有限和求得。记下文定义的压力为 $P$，令 $I=\int_0^\infty(P(t)-\log5)\,dt$，则

$$
d(\gamma)=\frac1{\log\Lambda}\inf_{s\ge0}
\left[s\gamma+\int_0^1P(2sx)\,dx\right],
\qquad
\lim_{\gamma\downarrow0}\frac{d(\gamma)-\log_\Lambda5}{\sqrt\gamma}
=\frac{\sqrt{2I}}{\log\Lambda},\qquad 0<I<\infty .
$$

**互异位移的计数。** 给三类块赋长度 $v=(1,\beta-1,\beta^{-1})^{\mathsf T}$，于是 $\tau$ 的计数矩阵满足 $Mv=\Lambda v$。记 $P_i$ 为 $\tau(A)$ 的前 $i$ 个字母的计数行向量，$\chi_i=\mathbf1_{\{4\le i\le10\}}$。在一对端点地址上，左右分别选择下标 $i,j$ 时，位移数字为 $(P_j-P_i)v$。从第 $n$ 层降至第一层，长 $n$ 的路径给出 $z=\sum_{r=1}^n\Lambda^{r-1}(P_{j_r}-P_{i_r})v$。每个端点的状态包含块型以及展开 $Z_k$ 时的符号 $a=\pm1$。该步贡献 $2r c+O(1)$，其中 $c=-a\chi_i$，下一符号为 $a(-1)^{i+1}$。对一对端点取 $e=2-c_{\rm left}-c_{\rm right}\in\{0,1,2,3,4\}$。允许任意初始块型、符号和所有合法下标，记实现 $z$ 的长 $n$ 路径中 $\sum e_r$ 的最小值为 $g_n(z)$。定义

$$
S_n(t)=\sum_z e^{-t g_n(z)},\qquad
P(t)=\inf_{n\ge1}\frac{\log S_n(t)}n,\qquad t\ge0 .
$$

因 $\beta^{-1}=\beta^2-\beta-1$，各 $z$ 均为 $\mathbb Z[\beta]$ 中的代数整数。在任一非实嵌入下，$\Lambda$ 的共轭模为 $\beta^{-2}<1$，故由有限数字集及几何级数，所有共轭 $z'$ 的模均有与深度无关的上界 $B$。非零差的代数范数为非零整数，因此两个不同实位移至少相隔 $(2B)^{-2}$。整数偏移差恰为 $z$ 在线性映射 $L(a+b\beta+c\beta^2)=a+2b+4c$ 下的像。事实上，$L$ 把三种块长都送到一，而将块替换为其像会使代数长度乘以 $\Lambda$。写 $f(x)=x^3-x^2-x-1$，对其三个根作 Lagrange 插值得 $L(z)=\operatorname{Tr}_{\mathbb Q(\beta)/\mathbb Q}(\beta^3 z/f'(\beta))$，事实上，对任意多项式 $g$，插值式给出 $\operatorname{Tr}(g(\beta)/f'(\beta))$ 等于 $g$ 模 $f$ 余式的二次项系数。对 $x^3,x^4,x^5$ 这三个系数依次为 $1,2,4$。故 $L(z)=\beta^3 z/f'(\beta)+O(1)$，误差由 $z$ 的两个有界共轭一致控制。每个整数差从而只对应有界多个代数位移。给定跨过的块后，从差到长度只需加一个固定平移量。

将实现最小亏量的代表在两段之间切开，由于这两段位移唯一确定全位移，有 $S_{b+c}(t)\le S_b(t)S_c(t)$。故由次可加性，$n^{-1}\log S_n(t)\to P(t)$。这些函数均凸、非增且为 $4$-Lipschitz。长 $n$ 的所有位移满足 $|z|\le C\Lambda^n$ 且一致分离。反过来，在完整的 $\tau^n(A)$ 中选遍一端的偏移，另一端固定取零，得到 $\ell_n$ 个不同的整数差，而每个 $z$ 的重数有界。因此 $P(0)=\log\Lambda$。

**随深度变化的权重。** 令 $X_n(z)=\min 2\sum r e_r/n^2$，最小值取遍实现 $z$ 的路径，并取 $F_n(s)=n^{-1}\log\sum_z\exp(-ns X_n(z))$。将证明 $F_n(s)\to F(s)=\int_0^1P(2sx)\,dx$。把层数分为固定的 $k$ 个连续块，各长 $n/k+O_k(1)$。块内的 $2sr/n$ 按从细到粗编号替换为 $t_j=2s(j-1/2)/k$，每个权重的对数至多改变 $O(sn/k)+O_{s,k}(1)$。切开最小亏量路径，各段的和 $S_b(t_j)$ 相乘即给出带此对数误差的上界。

为给出反向不等式，每块内按位移各选一个最小亏量代表。在至多 $36^2$ 种首末双端状态组合中，保留总权重至少占 $1/36^2$ 的一种。每个端点可恰用两步从任一状态走到任一目标状态，第一步取下标 $0$ 到达 $A$，而 $A$ 的像中每种目标字母在两种奇偶下标都出现过。对两端分别应用此构造，在块与块之间预留两层连接选定的状态。每块长度只改变 $O_k(1)$，连接层为权重的对数贡献 $O_{s,k}(1)$。长 $b$ 的块有 $|z|\le C\Lambda^b$。拼接两块的总位移为 $\Lambda^{b+2}z_1+\Lambda^b z_{\rm link}+z_2$，其中连接位移 $z_{\rm link}$ 固定。给定总位移，$z_1$ 只能位于有界长的区间，由一致分离，至多有 $D$ 种选择，每种选择唯一确定 $z_2$。把后面所有细层看作满足同一长度界的一个后缀，反复应用此估计，重数至多为 $D^{k-1}$。全路径的最小亏量至多为所拼路径的亏量，因此下方的乘积估计在对数上至多损失 $k\log(36^2D)+O(sn/k)+O_{s,k}(1)$。还可在起始处预留两步，使两端都从 $A$ 和负号出发；同一下界对这种指定初态的配分和也成立。先令 $n\to\infty$，再令 $k\to\infty$，受限与不受限配分和均得到上述积分极限。

同一连接还给出 $P(t)$ 的有限上下界。固定块长 $b$，串接任意多个块，在相邻两块之间加两步。每次连接的亏量至多为八，每块选定的状态类至少保留 $1/36^2$ 的权重，每次连接的重数损失至多为 $D$。再用次可加性，得到

$$
\frac{\log S_b(t)-\log(36^2D)-8t}{b+2}\le P(t)\le\frac{\log S_b(t)}b.
$$

**从压力回到物理长度。** 对 $s>0$，$F(s)=(2s)^{-1}\int_0^{2s}P(t)\,dt$ 可微且凸。令 $a(s)=-F'(s)$。取正比于 $\exp(-ns X_n)$ 的概率，$|X_n-a(s)|<\epsilon$ 以外的质量指数衰减。事实上，对两侧尾部分别用 $F_n(s-h)$ 与 $F_n(s+h)$ 的指数上界，其中 $0<h<s$，再由可微性选足够小的 $h$ 即可。从 $A,A$ 和负号出发，以该初态下的最小值定义 $X_n$，同一论证仍成立。对每个 $a(s)<\gamma$，先计数上述典型区间，再令 $\epsilon\downarrow0$，得满足 $X_n<\gamma$ 的受限位移数的下指数至少为 $F(s)+sa(s)$。另一方面，任意 $s\ge0$ 处的指数上界使不受限位移数的上指数也至多为 $F(s)+s\gamma$。连续非增函数 $a(s)$ 趋于零，因为 $F$ 非增且有下界。令 $s$ 降至 $\inf\{s>0:a(s)<\gamma\}$。该端点若为正，有 $a(s)=\gamma$ 并达到最小值；若为零，所得下界趋于 $F(0)$。故对每个 $\gamma>0$，两侧均得 $\inf_{s\ge0}(F(s)+s\gamma)$。

在 $\ell_{n-1}<m\le\ell_n$ 的长度范围中，由跨零至两道边界的公式，每个计入的长度都有一对带符号端点满足 $X_n\le\gamma+O(1/n)$，跨块平移也只有有界种。反过来，从两个 $A$、两个负号出发的路径可由实际 $AA$ 的两个 $\tau^n(A)$ 块实现。对最小亏量代表，其电荷在整体符号下为 $2n(n+1)-n^2X_n+O(n)$。只要在 $\gamma$ 下方留任意固定正余量，就得到满足阈值且 $m\le2\ell_n$ 的长度。两方向的有界重数均保持计数指数。上界按层求和，下界取使 $2\ell_n\le M$ 的最大 $n$，即可换算为按 $\log M$ 归一化的指数。下确界公式在 $\gamma>0$ 上有限且凹，因而连续，所留余量可趋于零。

最后，两端一直取 $5,7,9$ 的零亏量路径给出 $5^n$ 个不同位移。对一个最小亏量代表，记 $T$ 为亏量为正的层的集合。在 $T$、其紧邻的较粗层与第一层以外，每层的差数字如上只有五种。给定 $T$，例外层至多 $2|T|+1$ 个，且总亏量至少为 $|T|$。对 $T$ 求和并记 $y=169/5$，得到

$$
0\le P(t)-\log5\le\log(1+y^2e^{-t}).
$$

故 $I$ 有限。由连续性及 $P(0)>\log5$，它严格为正。令 $J(u)=\int_0^u(P(t)-\log5)\,dt$。目标函数减去 $\log5$ 后为 $s\gamma+J(2s)/(2s)$。取 $s=\sqrt{I/(2\gamma)}$ 即知最小值至多为 $\sqrt{2I\gamma}$。在有限的 $s$ 区间上余量始终为正，故 $\gamma\downarrow0$ 时所有极小点均趋于无穷。此时 $J(2s)\to I$，由算术—几何平均不等式即得匹配的首项 $\sqrt{2I\gamma}$。

**峰值计数与移动阈值。** 令 $N=\log_\Lambda M$，并沿用上文的位移压力 $P$ 及 $I=\int_0^\infty(P(t)-\log5)\,dt$。在精确的峰值系数处，计数满足

$$
\log A_0(M)=N\log5+\sqrt{2IB_*N}+o(\sqrt N),
$$

其中 $B_*>0$ 定义如下。更一般地，对任意满足 $\gamma(M)\to0$ 的 $0\le\gamma=\gamma(M)<1$，

$$
\log A_\gamma(M)
=N\log5+\sqrt{2I N(B_*+\gamma N)}
  +o\!\left(\sqrt{N(1+\gamma N)}\right).
$$

临界尺度是 $\gamma$ 与 $1/N$ 同阶。若 $\gamma N\to u<\infty$，超出 $N\log5$ 的部分除以 $\sqrt N$ 后趋于 $\sqrt{2I(B_*+u)}$。若 $\gamma N\to\infty$，超出部分与 $\sqrt{2I\gamma}\,N$ 渐近相等。

令 $\kappa=\lim_n\ell_n/\Lambda^n=\beta^3/f'(\beta)$。由迹公式，$h_n(X)=\kappa\Lambda^n v(X)+O(\beta^{-2n})$，而块长界给出 $0<\kappa\le2$。在 $W$ 中取一个实际因子 $X_0\cdots X_j$，其中 $0\le j\le2$，再取整体符号 $\eta\in\{-1,1\}$。左右端点在 $Z_n$ 展开中的初始符号分别取 $-\eta$ 和 $\eta(-1)^j$。从 $X_0,X_j$ 出发，各取一条合法无限地址。自粗层起第 $q$ 步的位移数字记为 $\delta_q=(P_{j_q}-P_{i_q})v$，亏量记为 $e^{(q)}$。设

$$
x=\kappa\left(\sum_{i<j}v(X_i)+\sum_{q\ge1}\Lambda^{-q}\delta_q\right),
\qquad
b=-2\eta\sum_{i<j}(-1)^i\mathbf1_{\{X_i=C\}} .
$$

变分常数为

$$
B_*=\max_{\kappa/\Lambda\le x\le\kappa}
\left(\frac{24}{5}+b-4\log_\Lambda x-2\sum_{q\ge1}e^{(q)}\right).
$$

总亏量无穷时，目标值取 $-\infty$。合法地址空间紧，$x$ 连续，总亏量下半连续，故最大值可以达到。在实际因子 $AA$ 中取 $\eta=1$，两条地址相同且只用 $5,7,9$。此时 $x=\kappa$、$b=0$，每步亏量均为零，所以 $B_*\ge24/5-4\log_\Lambda\kappa>0$。

有限步即可给出收敛的上界。把 $x$ 截断到前 $J$ 步得到 $x_J$，取 $\delta=C\Lambda^{-J}$，其中 $C$ 严格大于 $\kappa\max_{i,k}|(P_k-P_i)v|/(\Lambda-1)$。目标函数只扣前 $J$ 步的亏量，令 $x$ 在 $[x_J-\delta,x_J+\delta]\cap[\kappa/\Lambda-\delta,\kappa+\delta]$ 内取值，再求最大值。取充分大的 $J$，使放宽后的长度壳仍为正。取达到上界的前缀序列的极限，再用下半连续性，可知这些上界趋于 $B_*$。长度至多三的实际因子，可从三个字母的像以及五对实际相邻字母 $AA,AB,AC,BA,CA$ 的像 $\tau(X)\tau(Y)$ 中枚举，因为三字母因子至多跨过一道像的边界。

粗层余量的最大值可显式求出。令 $y=x/\kappa$、$D=\sum_q e_q$、$g=D-b/2$。最大化余量等价于在 $\Lambda^{-1}\le y\le1$ 上最小化 $y\beta^{2g}$。整数 $g$ 非负。若 $g<0$，只能有 $D=0,b=2$。无限地址保持零亏量要求两个初始符号均为负，因而必须跨一道边界且 $\eta=+1$，此时 $b\le0$。若 $g\ge2$，目标值至少为一。跨两道边界时，区间含一个完整的中间块，故 $y\ge\beta^{-1}>0.49>y_*$。

记 $p_i=P_i v$。无限零亏量地址必须保持负号，逐层选奇下标 $5,7,9$。三类初始块的最小相对偏移均为 $t=p_5/(\Lambda-1)$。最大值为 $T_A=T_B=p_9/(\Lambda-1)$ 及 $T_C=(p_5+T_B)/\Lambda$，因为 $C$ 只允许下标 $5$。当 $g=0$ 且至多跨一道边界，若 $D=1,b=2$，须以 $\eta=-1$ 跨过一个 $C$ 块。此时两个初始符号均为正，至少耗费两单位亏量。因此 $g=0$ 时须零亏量跨过 $A$ 或 $B$。最小值唯一由 $BA$ 给出，左端逐层取 $9$，右端逐层取 $5$。此时 $y_*=(\beta-1)+t-T_B=(\beta^2-2)/(\beta+1)$，介于 $\Lambda^{-1}$ 与 $0.49$ 之间。

当 $g=1$ 时，展开一层就能比较所有候选。在 $A,B,C,AA,AB,AC,BA,CA$ 上各取两个方向，置 $D=1+b/2$。枚举合法的首对子下标 $i,j$，令 $d=D-e_1$。若 $d$ 小于子态中正号的个数，则略去该对。置 $a=y_0+(p_j-p_i)/\Lambda$，同块时 $y_0=0$，跨界时 $y_0=v(X_0)$。若两个子块的类型为 $X,Y$，则 $y$ 属于以下区间。

$
a+\Lambda^{-1}
\begin{cases}
[t-T_X,T_Y-t],&d=0,\\
[-v(X),v(Y)],&d>0.
\end{cases}
$

逐项代入留下 212 对，其中 17 对的区间上端小于零，其余 195 对的下端均大于 $19/100$。将 $f$ 代入有理端点可得 $1.839286755<\beta<1.839286756$，用此区间作四则运算即可复核这些严格比较。因此每个可行候选均有 $y\beta^2>(19/100)\beta^2>0.49$。使余量取到最大的实际长度比为 $x_*=\kappa y_*$，给出 $B_* = 24/5-4\log_\Lambda x_*$。

对一个深度为 $n$ 的实现，记 $x_n=m/\Lambda^n$、$w=2\sum_{r=1}^n r e_r$ 和 $H=\sqrt{n(1+\gamma n)}$。跨块公式给出的带符号电荷为 $2n^2+(2+b)n-w$，再加上各步有界的剩余项和一个有界的末端项。若 $x_n$ 落在正的紧区间内，阈值展开为

$$
(2-\gamma)(\log_\Lambda(m+2))^2
=2n^2+(4\log_\Lambda x_n-\gamma n)n+O(1+\gamma n).
$$

因此，对长度壳 $\ell_{n-1}<m\le\ell_n$ 内达到阈值的实现，有 $w=O(H^2)$。第 $r$ 层的正亏量至少耗去 $2r$，故正亏量层共有 $O(H)$ 个。标记这些层、它们紧邻的上一粗层以及第一层。其余层上，两个端点的符号均为负，且两个指标均在 $\{5,7,9\}$ 内。由 $K_i$ 表，给定位移数字 $d_r=(j_r-i_r)/2$，两端剩余项之和最大为 $2+(2-|d_r|)$，五个数字各自都能取到相应最大值。对五个数字等权平均，恰得 $14/5$。

固定 $\varepsilon>0$。至多有 $5^n\exp(-c_\varepsilon n+o(n))$ 个长度，存在达到阈值且未标记层的剩余项上界之和超过 $(14/5+\varepsilon)n$ 的实现。对固定的标记集合，未标记层独立等权选取五个数字，有界变量在此阈值处的偏差概率按指数衰减。由于 $H=o(n)$，选取 $O(H)$ 个标记层并在每层取至多 $169$ 种数字，总共只增加 $\exp(o(n))$ 倍。固定跨块构型后，位移数字序列决定一个物理长度。其余长度的剩余项总和至多为 $(14/5+\varepsilon)n+O(H)$。最粗端前 $J$ 步的代价为 $2n\sum_{q\le J}e^{(q)}+O(J^2)$。由迹公式，
$x_n=x_J+\kappa\sum_{q=J+1}^{n}\Lambda^{-q}\delta_q+O(\Lambda^{-n})$。
因此在 $J$ 固定且 $n$ 足够大时，$x_n$ 落在有限步上界所用的两个区间内。合并剩余项上界、阈值展开和有限步上界，固定充分长的前缀后，余下的代价预算至多为 $\gamma n^2+(B_*+3\varepsilon)n$。这个界在 $n$ 足够大且 $\gamma\to0$ 时成立。

为按此预算计数，记 $w_h(z)=h^2 X_h(z)$ 为深度 $h$ 的最小代价，并记 $\mathcal Z_{h,H}(\lambda)=\sum_z e^{-\lambda w_h(z)/H}$。初态可任取，也可限为两端均为 $A$ 且符号均为负，最小值在相应路径集合内求取。对每个 $\lambda>0$，当 $H\to\infty$ 且 $h/H\to\infty$ 时，深度加权的压力给出

$$
\frac{\log\mathcal Z_{h,H}(\lambda)-h\log5}{H}
\longrightarrow \frac{I}{2\lambda}.
$$

固定 $K>0$，截出最细的 $k=\lfloor KH\rfloor$ 层。由 $F_k(\lambda k/H)\to F(\lambda K)$，其压力超出 $k\log5$ 的部分除以 $H$ 后趋于 $(2\lambda)^{-1}\int_0^{2\lambda K}(P(t)-\log5)\,dt$。这里 $0\le X_k\le4(1+1/k)$ 给出一致的 Lipschitz 界。将最小代价的实现路径切开，可用两部分权重和的乘积控制总和。对较粗部分，标记其中的正亏量层、它们紧邻的上一粗层，以及这一部分最细的一层。令 $y=169/5$，则这部分的权重和至多为 $y5^{h-k}\prod_{r>k}(1+y^2 e^{-2\lambda r/H})$，乘积可延至无穷。其对数超出 $(h-k)\log5$ 的部分除以 $H$，至多为 $y^2e^{-2\lambda K}/(2\lambda)+o(1)$。求下界时，较粗部分留出两步连接，其余每层使用全部五种零亏量数字。从深度 $h$ 的受限初态出发，可选一个共同末态，保留常数比例的不同位移，再用固定的两步连接进入细段的受限初态。连接对 $w_h$ 的代价为 $O(KH)$。由粗段位移的分离性和细段位移界 $|z|\le C\Lambda^k$，拼接位移的重数有统一上界。令 $K\to\infty$，两种初态选择都得到所述压力极限。

指数倾斜给出预算 $aH^2$ 下的对数计数 $h\log5+H\sqrt{2Ia}+o(H)$，其中 $a>0$。上界取 $\lambda a+I/(2\lambda)$ 对 $\lambda$ 的最小值。在参数 $\lambda$ 的受限加权分布下，用参数 $\lambda\pm t$（$t>0$ 充分小）分别控制两尾，可知 $w_h/H^2$ 偏离 $I/(2\lambda^2)$ 一个固定距离的概率按指数下降。该中心值是极限压力导数的相反数。若以该值为中心、半径为 $\varepsilon$ 的小区间严格落在 $a$ 以下，计数的超出部分除以 $H$ 后的下极限至少为 $I/(2\lambda)+\lambda(I/(2\lambda^2)-\varepsilon)$。缩小区间，再令 $\lambda$ 下降到 $\sqrt{I/(2a)}$。若 $a$ 在正的紧区间内变化，可取 $a$ 收敛的子列，得到同样的渐近界。

这里归一化的物理预算为

$$
B(\rho)=(1-\rho)B_*+\rho,\qquad
\rho=\frac{\gamma n}{1+\gamma n},\qquad
H^2B(\rho)=n(B_*+\gamma n).
$$

固定前缀后，余下位移决定长度。用深度 $n-J$、预算 $(B(\rho)+3\varepsilon)H^2$ 的计数，再对有限个前缀求和，即得长度壳的上界。求下界时，固定一条达到 $B_*$ 的地址的充分长前缀，截在最后一次正亏量之后。于是当 $n$ 足够大时，所有补全所得的 $4\log_\Lambda x_n$ 与极值地址的 $4\log_\Lambda x$ 相差至多 $\varepsilon$。取 $H\ll k\ll n$，在中间 $n-J-k-2$ 层用五种零亏量数字，并在每层选取能达到剩余项上界的指标对。两端父块均为 $A$ 或 $B$，符号始终为负，所以每种选择都合法。剩余项之和至少为 $(14/5-\varepsilon)n$ 的数字序列所占比例趋于一。选定一个共同末态只损失常数因子，再用固定的两步连接进入符号均为负的 $A,A$。连接代价为 $O(k)$，最细 $k+2$ 层的剩余项也为 $O(k)$。取充分小的 $\varepsilon$ 使 $B(\rho)-4\varepsilon>0$，则代价至多为 $(B(\rho)-4\varepsilon)H^2$ 的每个受限细段位移都可接入。实现路径在 $\tau^n(X_0\cdots X_j)$ 中给出一个实际区段，其长度为正且至多为 $3\ell_n$。此区段的带符号电荷严格超过阈值，因为余量 $4\varepsilon H^2$ 大于两个各为 $\varepsilon n$ 的误差与 $o(n)$ 项之和。

粗段的零亏量数字为 $d_r\beta$，由于 $\Lambda>5$，不同数字序列的位移和不同。给定拼接位移，扣去固定前缀与连接的贡献并除以 $\Lambda^{k+2}$。由深度 $k$ 的位移界，粗段位移和落在固定宽度的区间内，代数分离性保证其中只有有界个可能值，每个值都决定细段位移。最后，跨过的块长只产生固定平移，迹公式保证每个构型中代数位移映到整数长度的重数有界。所以下界的对数计数至少为 $n\log5+H\sqrt{2I(B(\rho)-4\varepsilon)}+o(H)$，而长度壳上界的根式中为 $B(\rho)+3\varepsilon$。令 $\varepsilon\downarrow0$，两者的首项修正一致。

下界取满足 $3\ell_n\le M$ 的最大 $n$。上界对各长度壳求和，直到满足 $\ell_n\ge M$ 的最小深度，每个长度壳都使用同一 $\gamma(M)$。两个截止深度均为 $N+O(1)$。长度壳的修正量 $\sqrt{2In(B_*+\gamma n)}$ 随 $n$ 递增，误差除以 $H$ 后在 $n\to\infty$、$\gamma\to0$ 的联合极限中趋于零，而因子 $5^n$ 按几何级数求和。把任一截止深度换成 $N$，即得所述估计。误差范围内的下一阶修正仍是开放问题。

**一族低于峰值的指定长度。** 取 $m_n=h_n(A)+h_n(C)$，其中 $h_n(X)=|\tau^n(X)|$。在实际固定词上，

$$
E(m_n)=\tfrac23n^2+O(n),\qquad
\lim_{n\to\infty}\frac{E(m_n)}{(\log(m_n+2))^2}
=\frac1{24(\log\beta)^2}.
$$

这族长度的首项系数是峰值长度 $\ell_n$ 处的三分之一。为控制所有起点，须同步跟踪两端的块内偏移。

把 $h_k$ 按 $A,B,C$ 排成列向量，记 $P_i$ 为 $\tau(A)=\mathtt{ABACABAABACAB}$ 的前 $i$ 个字母的计数行向量。每个含子块 $i$ 的父像都有相同的前缀。将 $h_k$ 送到 $h_{k+1}$ 的矩阵 $M$ 的三行为 $(7,4,2),(6,3,2),(4,2,1)$。$W$ 中每对相邻字母至少有一个 $A$，因为非 $A$ 字母总在一个 $\sigma$ 像的末端，下一个像以 $A$ 开始。因此相邻两个第 $n$ 层块的总长至少为 $m_n$。一个长 $m_n$ 的区间跨过一道或两道边界。其长度超过最长块，而跨三道边界须在两个完整块之前再含一段正长后缀。令顶层的 $d$ 等于 $(1,0,1)$ 减去右边界被跨过的各块的类型计数。将边界点归入后一块，则两端的真偏移 $t,v$ 满足 $v-t=d h_n$。

若左右端分别下降到子块 $i,j$，则下一层的行向量和左端符号为

$$
d'=dM+P_i-P_j,\qquad p'=p(-1)^{i+1}.
$$

这是因为需从两个偏移中分别扣除所跳过的前缀长度。写 $T_k=-Z_k$，$\chi_i=\mathbf1_{\{4\le i\le10\}}$。上文递推给出 $T_k=2k\chi_i+(-1)^{i+1}T_{k-1}+O(1)$。计入一个整体符号及大小为 $O(n)$ 的整块项后，区间电荷由 $pT_n(t)+qT_n(v)$ 给出，其中 $p=\pm1$，$q=-p(-1)^{\sum d}$。这里 $\sum d$ 表示三坐标之和。初始向量扣除跨过的块之前坐标和为二，故 $\sum d$ 与跨界数同奇偶。下降后同一关系仍成立，因为 $M$ 各行之和为奇数且 $\sum P_i=i$。第 $k$ 层的主项因此为 $2k w$，其中 $w=p\chi_i-p(-1)^{\sum d}\chi_j$。

下面的有限表同时控制每条地址。对 $k\ge1$，有 $h_k(B)/h_k(A)\in[3/4,1]$、$h_k(C)/h_k(A)\in[1/2,2/3]$。事实上，记 $M_X$ 为对应行，则 $4M_B-3M_A=(3,0,2)$、$2M_C-M_A=(1,0,0)$、$2M_A-3M_C=(2,2,1)$。令 $\mathcal V=\{(12,b,c)^{\mathsf T}: b\in\{9,12\},\ c\in\{6,8\}\}$。第 $k\ge1$ 层的位移向量 $z$ 必须满足

$$
\min_{V\in\mathcal V}zV\le12,\qquad \max_{V\in\mathcal V}zV\ge-12 .
$$

这是因为两个真偏移之差的绝对值小于 $h_k(A)$，且线性函数在比值矩形的角点取得极值。$d$ 和 $-d$ 使用表中同一行。

| $d$（可取相反数） | $H(d,+1)$ | $H(d,-1)$ |
|---|---:|---:|
| $(0,0,0)$ | 1 | 1 |
| $(1,0,0)$ | 0 | 0 |
| $(0,1,0)$ | 1 | 0 |
| $(0,0,1)$ | 4 | 0 |
| $(1,-1,0)$ | 3 | 3 |
| $(1,0,-1)$ | 4 | 4 |
| $(0,1,-1)$ | 2 | 2 |
| $(1,-1,1)$ | 2 | 0 |

可直接按下列取值核对该表。初始时从 $(1,0,1)$ 扣除 $A,B,C,AA,AB,AC,BA,CA$ 中一个词的计数，经角点判据留下 $(1,0,0),(0,0,1),(1,-1,1),(-1,0,1),(0,-1,1),(0,0,0)$。对每个代表向量及其相反数、每个 $p$，遍取 $0\le i,j\le12$，按上式算 $d',p',w$，仅保留通过两条角点不等式的 $d'$。所有保留向量均在表中。对每个 $(d,p)$，取零与全部 $3w-2+H(d',p')$ 的最大值，即得其表中数值。例如从 $(d,p)=((0,-1,1),-1)$ 取 $(8,4)$，得 $d'=(1,0,-1)$、$p'=+1$、$w=0$，故 $3w-2+H(d',p')=2$。这 $30$ 个带符号状态给出 $284$ 个互异的有向状态对，状态对重复时取最大增益即可。每个从 $k$ 到 $k-1\ge1$ 的实际下降都在这些转移内，余下最后一步只贡献 $O(1)$。将 $3w-2\le H(d,p)-H(d',p')$ 乘以 $2k/3$ 并求和，由 $0\le H\le4$，其边界项与错位求和的余项均为 $O(n)$。逐层的有界误差之和也是 $O(n)$，得到 $E(m_n)\le(2/3)n^2+O(n)$。

为构造匹配因子，从实际存在的顶层三字词 $ABA$ 出发，两端分别位于首末 $A$ 块中。取 $d=(0,-1,1)$、$p=-1$，依次循环使用下标对 $(8,4),(6,12),(11,9)$。对应三步之前的端点类型、位移和左端符号为 $(AA,(0,-1,1),-1)$、$(BA,(1,0,-1),+1)$、$(AB,(-1,1,0),-1)$。各下标均在相应父像内，第三步返回初态，增益依次重复 $0,1,1$。恰好下降 $n$ 步后停止。三个状态的位移坐标和均为零，所以底层两个零偏移恰好实现所需位移。沿选定子块反向提升后，顶层两端均在块内且 $v-t=d h_n$。区间跨过前面的 $A,B$ 两块，长度恰为 $m_n$。按完整的三步分组，$\sum 2k w$ 与 $(2/3)\sum_{k=1}^n2k$ 相差 $O(n)$，故三种 $n$ 模三余数均得到匹配下界。最后有 $\log(m_n+2)=n\log\Lambda+O(1)$。

**偶数层 $C$ 块的四分之一长度。** 实际词的长 $20$ 前缀电荷为 $-4$，而所有长 $20$ 因子的电荷绝对值都不超过 $4$。在以下每个长度上，前缀也恰好达到了所有起点中的最大绝对值。

$$
L_r=\frac{h_{2r}(C)-1}{4},\qquad E(L_r)=2r(r+1)\qquad(r\ge1).
$$

在开头的 $\tau^{2r}(A)$ 中，自顶向下重复选择子下标 $1,7$，最后取偏移零，即得此前缀的右端点。这两步从 $A$ 到 $B$，再回到 $A$。记 $e_X$ 为字母 $X$ 的单位行，直接相乘得 $P_1M+P_7=(11,6,3)=e_C(M^2-I)/4$。把 $r$ 对步骤跳过的长度相加，中间项抵消，恰为 $L_r$，也说明了它是整数。两个下标在 $Z$ 的递推中都保持符号。下标 $1$ 的增量为零。遇到下标 $7$ 时还有 $k=2j-1$ 层，增量为 $-2k-2=-4j$。由 $Z_0=-1$ 及顶层层数为偶数，前缀电荷为 $-2r(r+1)$。

为证明上界，取 $n=2r$。由于 $L_r<h_n(C)$，区间至多跨一道块边界。沿用前面的端点公式，取 $T_k=-Z_k$，落在边界的端点归入后一块。对块内偏移 $t,v$ 以行向量 $z$ 记录 $4(v-t)=zh_k-1$。同块时从 $(z,p,q)=(e_C,p,-p)$、$p=\pm1$ 出发，分别考察端点差的两种符号。跨过块 $X$ 时从 $(e_C-4e_X,p,p)$ 出发，在 $pT_n(t)+qT_n(v)$ 上加整块修正 $-p d_n(X)$。

上界可由如下有限递推计算。写 $-K_i=2k\chi_i+c_i$，其中 $c=(0,0,1,1,1,1,2,2,2,1,1,1,1)$。从 $u=(z,p,q)$ 枚举 $0\le i,j\le12$，短母块中不存在的下标也纳入，所得最大值仍是上界。置

$$
v'=(z',p',q')=(zM+4(P_i-P_j),\,p(-1)^{i+1},\,q(-1)^{j+1}),
\qquad w=p\chi_i+q\chi_j,\quad c'=pc_i+qc_j .
$$

下降前两个前缀项合计贡献 $2kw+c'$。从各初态逐层生成后继，若子层为正，只保留满足以下两式的子态。

$$
\min_{1\le a\le3}(z'h_a-4h_a(A))<0,\qquad
\max_{1\le a\le3}(z'h_a+4h_a(A))>0 .
$$

块内整数偏移给出 $-4h_k(A)<zh_k<4h_k(A)$。矩阵 $M$ 的特征多项式为 $x^3-11x^2-5x-1$，故 $k\ge1$ 时 $h_k$ 均为 $h_1,h_2,h_3$ 的非负线性组合。以上两式因此保留所有实际端点对。层数奇偶性 $\eta=k\bmod2$ 由 $z\bmod4=(0,2\eta,1)$ 给出，每次更新行向量时翻转。

这些有限极值可直接复算。只剩一层时，在奇相位的 $u$ 枚举所有满足 $\sum_X z'_X=1$ 的下标对，此处直接使用零层条件。此时两个叶端偏移均为零，$T_0=1$，故取 $V_1(u)=\max(2w+c'+p'+q')$。对 $k=2,3,4,5$，在相应奇偶性的状态上取 $V_k(u)=\max_{u\to v'}(2kw+c'+V_{k-1}(v'))$，空集最大值记为 $-\infty$。从八个初态出发，按正层的两式取闭包，共有 40 个状态，按出发状态和下标对计共有 514 个正层转移，另有 112 个末层转移。第一至五层各有 $18,20,20,20,20$ 个有限值。

置 $B_k=\lfloor(k+1)^2/2\rfloor$。对每个 $u$ 取 $j=2+\eta$，令 $D_j(u)=V_j(u)-B_j$，$D_{j+2}$ 同理，并置 $a_u=(D_{j+2}(u)-D_j(u))/2$。同奇偶性的后续各层取上界 $U_k(u)=B_k+D_j(u)+(k-j)a_u$。代入上述 514 个下标对得到

$$
\min_{u\to v'}(2w+a_{v'}-a_u-1)=-8,\qquad
\max_{u\to v'}(2w+a_{v'}-a_u-1)=0 .
$$

在 $k=4,5$ 时，由极值递推与插值可得 $2kw+c'+U_{k-1}(v')\le U_k(u)$。因 $B_k-B_{k-1}=k+\eta$，固定奇偶性后左侧减右侧的斜率为 $2w+a_{v'}-a_u-1$。从第二、三层归纳，上界对以后各层均成立。将八个初态按同块、跨 $A$、跨 $B$、跨 $C$ 排列，每对依次取 $p=-1,+1$。对应 $a_u$ 为 $0,0,0,0,0,0,-2,2$，恰与整块修正的斜率抵消。修正后的 $V_2$ 减去 $B_2$，依次为 $0,0,-2,0,-2,0,0,0$。故任意实际区间的电荷绝对值均不超过 $B_{2r}=2r(r+1)$。由 $\log(L_r+2)=2r\log\Lambda+O(1)$，这列长度的归一化系数为 $1/[32(\log\beta)^2]$。

**手工推导。** 峰值之间，几乎所有长度也有对数平方下界。对每个固定的 $0<c<4/(8\log\beta)^2$，存在 $\delta>0$，使当整数 $M\to\infty$ 时，

$$
\#\{m\in\mathbb N:m\le M,\ E(m)<c(\log(m+2))^2\}
=O_c(M^{1-\delta}).
$$

取 $\eta=\sigma^8=\tau^2$，记 $H_j=|\eta^j(A)|=\ell_{2j}$。展开八步替代可得三个像长为 $149,125,81$，且 $\eta(A),\eta(B),\eta(C)$ 的前八个字母均为 $ABACABAA$。从上面的公式可知，各 $j$ 层完整块的电荷分别为 $2,1,-4j$，块长均为奇数。对固定的 $\eta^j(X)$，在整数偏移 $0\le t<|\eta^j(X)|$ 中均匀抽取一个，记局部前缀电荷（即 $S(t)$）的均值为 $\mu_j(X)$，令 $B_j=\max_X|\mu_j(X)|$。

将 $\eta(X)$ 写成 $Y_0Y_1\cdots$。在剩余层数为 $j\ge1$ 时，抽中的偏移落在第 $i$ 个子块的概率为 $p_i=|\eta^{j-1}(Y_i)|/|\eta^j(X)|$，给定该子块后，块内偏移仍为均匀分布。记前 $i$ 个完整子块的交替电荷为 $g_i$，则 $|g_i|\le596j$。由于每个子块均为奇长，局部前缀电荷为 $g_i+(-1)^iS(t')$，其中 $t'$ 是子块内的偏移。第 $0$、$7$ 个子块都是 $A$ 型，概率相等且至少为 $1/149$，因为 $|\eta^j(X)|\le149H_{j-1}$。这两个子块的均值项以相反的符号抵消，故

$$
\begin{aligned}
\mu_j(X)&=\sum_i p_i\bigl(g_i+(-1)^i\mu_{j-1}(Y_i)\bigr),\\
B_j&\le596j+(1-2/149)B_{j-1}.
\end{aligned}
$$

从 $B_0=0$ 归纳得 $B_j=O(j)$。从第 $k$ 层开始逐层揭示子块编号，前缀电荷的条件期望构成 Doob 鞅。揭示剩余 $j$ 层中的第一个编号时，条件期望的改变量等于 $g_i+(-1)^i\mu_{j-1}(Y_i)-\mu_j(X)$ 乘以前面层数传下来的符号。因此其绝对值至多为 $C_0j$（$C_0$ 为绝对常数）。到零层时偏移只能是零，鞅终值就是实际抽中的前缀电荷。Azuma–Hoeffding 不等式对这个有限鞅给出偏离初值至少 $a>0$ 的双尾概率上界 $2\exp(-a^2/(2\sum_{j=1}^k(C_0j)^2))$。[Azuma, *Weighted sums of certain dependent random variables* (1967)](https://doi.org/10.2748/tmj/1178243286)

对任意固定 $\varepsilon>0$，充分大的 $k$ 满足 $B_k\le\varepsilon k^2/2$。取 $a=\varepsilon k^2/2$，并用 $\sum_{j=1}^k j^2\le k^3$，将概率乘以块长（至多 $H_k$），可知每种 $k$ 层块中满足 $|S(t)|>\varepsilon k^2$ 的偏移数至多为 $O_\varepsilon(H_ke^{-\gamma_\varepsilon k})$，其中 $\gamma_\varepsilon=\varepsilon^2/(8C_0^2)>0$。这是均匀抽样对有限个实际偏移的计数。

再用前面构造的前缀对固定两个起点 $u=|U_{2k-1}|$、$v=|U_{2k}|$（$k\ge1$）。由 $q_n$ 的公式及 $U_n$ 的递推得

$$
S(u)-S(v)=8k(k+1),\qquad v-u=|\eta^k(C)|.
$$

对于每个 $m\ge0$，两个长度为 $m$ 的实际区段的绝对电荷分别为 $|S(u+m)-S(u)|$ 与 $|S(v+m)-S(v)|$。相减并用三角不等式得

$$
2E(m)\ge8k(k+1)-|S(v+m)-S(u+m)|.
$$

按 $W=\eta^k(W)$ 分块。前面已证明 $C$ 块最短，且 $2|\eta^k(C)|>H_k$。把边界点归入后一块，则相距最短块长的 $u+m$、$v+m$ 必落在同一块或相邻两块中。两端点所在块的起点处，全局前缀电荷之差的绝对值至多为 $4k$。又当 $0\le m\le M\le H_k$ 时，每个平移端点至多访问三个块（两个完整中间块的总长已经大于 $H_k$），且访问同一块时偏移互不相同。因此，除去总数为 $O_\varepsilon(H_ke^{-\gamma_\varepsilon k})$ 的长度，其两个端点的局部前缀电荷绝对值均至多为 $\varepsilon k^2$。恢复两端的全局奇偶符号并计入块起点之差，得到

$$
2E(m)\ge8k(k+1)-2\varepsilon k^2-O(k).
$$

对 $M\ge2$，取满足 $H_k\ge M$ 的最小 $k$。于是 $M\le H_k<149M$，并由上面的长度递推知 $\log H_k=8k\log\beta+O(1)$。选 $\varepsilon>0$ 使 $c(8\log\beta)^2<4-\varepsilon$。充分大的 $M$ 下，对上述未被除去的所有 $m\le M$，有 $E(m)\ge(4-\varepsilon)k^2-O(k)\ge c(\log(m+2))^2$。取 $\delta=\min\{1/2,\gamma_\varepsilon/(8\log\beta)\}>0$，异常长度数便为 $O_c(M^{1-\delta})$。这里的随机性仅用于计数块内偏移，得到的是固定实际词的确定长度集合。

**手工推导。** 在每个充分大的指定长度上，$E(m)$ 都具有平方对数阶。具体地，

$$
\liminf_{m\to\infty}\frac{E(m)}{(\log(m+2))^2}
 \ \ge\ \frac{1}{48(\log\beta)^2}.
$$

为把两个区间延长到指定长度并保留电荷差，取两个等长后缀，在两者右侧接上相同的词。令 $\theta=\sigma^{12}$。$\theta(A)$ 与 $\theta(C)$ 的最后十四个字母分别为 $A P_A$ 与 $C P_C$，其中

$$
P_A=\mathtt{ABACABABACABA},\qquad P_C=\mathtt{ABABACABAABAC}.
$$

按 $\sigma(A)=AB,\ \sigma(B)=AC,\ \sigma(C)=A$ 替换十二次，每步保留末尾至多十四个字母，即可得到这两个末段。按 $A,B,C$ 排列，两个 $P_X$ 的字母计数都是 $(7,4,2)$。若从左起依次以 $+,-,+,\ldots$ 计数，则 $P_A$ 得 $(7,-4,-2)$，$P_C$ 得 $(3,-2,0)$。

对 $X=A,C$，从空后缀 $V_0^X$ 出发，取 $V_{j+1}^X=V_j^X\theta^j(P_X)$。由 $\theta(X)$ 的末段是 $X P_X$，归纳可知 $V_j^X$ 是 $\theta^j(X)$ 的后缀。两个 $P_X$ 的普通字母计数相同，故 $t_j=|V_j^A|=|V_j^C|$。三个字母的 $\theta^j$ 像长均为奇数，每次追加的词由十三个奇长块组成，因此 $t_j\equiv j\pmod2$。

上文的完整块电荷公式在 $n=3j$ 时给出 $F(\theta^j(Y))=2-(-1)^j d_{3j}(Y)$，其中 $d_{3j}=(0,1,6j+2)$。两行带符号计数之差为 $(4,-2,-2)$，其分量之和为零，与 $d_{3j}$ 的内积为 $-12j-6$。依次拼接奇长块得

$$
F(\theta^j(P_A))-F(\theta^j(P_C))=(-1)^j(12j+6).
$$

把词追加到后缀时，此差还要乘 $(-1)^{t_j}=(-1)^j$。从零开始累加 $12j+6$，得 $F(V_j^A)-F(V_j^C)=6j^2$。

给定 $m\ge t_j$，取 $L\ge j$ 使 $|\theta^L(A)|\ge m-t_j$。由于 $\theta(A),\theta(C)$ 的末字母分别为 $A,C$，$\theta^L(X)$ 以 $\theta^j(X)$ 结尾。实际前缀 $\sigma^4(A)=\mathtt{ABACABAABACAB}$ 同时含有 $AA$ 和 $CA$。由 $W=\theta^L(W)$，两个后缀 $V_j^X$ 在 $W$ 中各有一处紧接着 $\theta^L(A)$。在两者右侧各接上该块的前 $m-t_j$ 个字母。追加部分的首项符号相同，故两个长 $m$ 区间的电荷仍相差 $6j^2$，其中至少一个的绝对值达到 $3j^2$ 或更大。

这两个见证也出现在每个足够长的局部窗口内。取使 $|\theta^j(A)|\le m$ 的最大 $j$，在构造中令 $L=j+1$。每个 $\sigma^5(Y)$ 都以 $\sigma^4(A)$ 开头，故 $W=\theta^{j+1}\sigma^5(W)$ 的每个块都含有这两个见证。由长度递推及 $A$ 在每层的像长均为最大，块长至多为 $|\sigma^{12j+17}(A)|\le C_1m$，其中 $C_1$ 是绝对常数。每个长 $\lceil 2C_1m\rceil$ 的区间都含有一个完整块。由 $|\theta^j(A)|\le m<|\theta^{j+1}(A)|$ 得 $j=\log m/(12\log\beta)+O(1)$，从而得到所述下界。前面的几乎处处估计在例外集合之外给出更大的下界系数。[上游问题](https://github.com/the-omega-institute/trureturing/issues/30692)

$m_n$ 是键序列的前缀长度，不能直接等同于前面指定的偶数格点数 $N_j$。

Adamczewski，*Symbolic discrepancy and self-similar dynamics*（[10.5802/aif.2079](https://doi.org/10.5802/aif.2079)，定理 1、命题 10–11）提供替代系统偏差与临界谱消去的一般框架。其加权下界中存在合适零均值字母权重的结论，并不自动指定这里随位置交替的权重；若把位置奇偶性编码进扩充字母表，还须另行核对本原性、频率、权重与消去条件。上面的证明直接计算原始字，既不借用该存在性结论来指定权重，也不据此主张机制或具体公式的文献新颖性。

对物理谱量，Juhász 从开边界横场 Ising 链得到辅助矩阵方法（[10.1103/PhysRevB.106.064204](https://doi.org/10.1103/PhysRevB.106.064204)，[arXiv:2206.11575v2](https://arxiv.org/abs/2206.11575v2)）：式 (6) 的 $2L\times2L$ 零对角开链矩阵（$L>1$，相邻耦合均非零）的正本征值，等于式 (7) 双对角矩阵的奇异值；式 (18)、(28) 给出最小正值的有限链上下界。其附录 B 式 (B4) 将常用近似能隙放在严格下界之下，该近似因而不能充作真能隙的上界。这里可比较的是辅助矩阵的谱问题，不能直接把原 Ising 多体能隙认作本跃迁链的多体能隙。

Hermisson 对多字母替代的边缘重整化特征值与无穷动力学指数的讨论（[10.1088/0305-4470/33/1/304](https://doi.org/10.1088/0305-4470/33/1/304)，[arXiv:cond-mat/9808238](https://arxiv.org/abs/cond-mat/9808238)，第 11 页）没有在该处给出本字的特定标度。Hida 的 Fibonacci XXZ 分析（[10.1143/JPSJ.73.2296](https://doi.org/10.1143/JPSJ.73.2296)，[arXiv:cond-mat/0404606v2](https://arxiv.org/abs/cond-mat/0404606v2)）中，式 (38) 的 $\Delta E\sim\exp[-\kappa(\log N)^2]$ 属于强弱耦合分离下的相互作用各向同性模型的微扰重整化；式 (28) 的自由 XY 情形给出的是有限指数幂律 $\Delta E\sim N^{-z}$。这些结论不替代对本链实际有限矩阵、端点、奇偶截断与所求谱量的核对。

[@thm-ch39-p2e-tribonacci-prefix-log-refutation] 排除了把该统一对数区段界当作逆矩阵估计前提的路线。[@thm-ch39-p2e-tribonacci-uniform-log-squared] 提供的是实际词上、对起点一致的交替电荷控制；结合前面的有限乘积恒等式，它可作为分析跃迁比值的组合输入。用实际奇数重复窗口估计完整逆矩阵的质量，可得指定前缀的参数一致界 $73728/N_j$。见 [@ex-ch39-p2e-tribonacci-prefix-rate]。对任意起点，双对角逆把谱距离联系到链内从局部偶数键起始的奇长区段的最大带符号交替电荷。对固定 $0<\rho<1$，其锐渐近式表明零能谱距离衰减快于任意反幂。这里允许选择链内区段的长度，而上文的 $E(m)$ 先固定精确长度 $m$。见 [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]。半填充时，[@rem-ch39-p2e-tribonacci-half-filled-interval] 用交替电荷界控制偶数区间的局部逆矩阵，再估计全链负能投影的空间压缩，得到区间熵的对数平方上界。该链的空间切口与内部窗的关系仍须建立。对每个固定阈值，在 $2n$ 个格点的半填充链中，中点熵超过该阈值的半链长 $n$ 占自然密度一，且对起点一致。每个起点都存在中点熵有界的子序列。[@rem-ch39-p2e-tribonacci-bounded-midpoints] 典型半链长的中点熵为对数阶。[@rem-ch39-p2e-tribonacci-typical-midpoint-order] 典型首项系数见 [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]，其他问题见 [@prob-ch39-p2e-fractal-horizon]。
:::

::: {.remark #prob-ch39-p2e-tribonacci-exact-length-lower-bound title="实际 Tribonacci 词逐长度下界的最优系数"}
**手工推导。** 固定长度再对起点取上确界，$E(m)$ 的最优下界系数是多少？对实际 Tribonacci 词，有

$$
\begin{aligned}
\liminf_{m\to\infty}\frac{E(m)}{(\log_\Lambda(m+2))^2}
&=\frac12,\\
\liminf_{m\to\infty}\frac{E(m)}{(\log(m+2))^2}
&=\frac{1}{32(\log\beta)^2}.
\end{aligned}
$$

对每个整数 $m\ge1$，取 $n=\min\{k\ge0:m<h_k(A)\}$。实际前缀 $\tau^{n+1}(A)$ 内有一段起于 $s$、长度为 $m$ 的区间，满足

$$
\bigl|F(W_{[s,s+m)})\bigr|\ge\frac{n(n+1)}2-7n-4.
$$

空区间给出 $E(0)=0$。

令 $I(X)=\{0,\ldots,|\tau(X)|-1\}$，以 $X[i]$ 表示 $\tau(X)$ 中从零编号的第 $i$ 个字母。令 $P_i$ 为 $\tau(A)$ 前 $i$ 个字母的计数行，$h_k$ 为长度列，均按 $A,B,C$ 排列。有限计算的输入为

$$
\begin{aligned}
(\tau(A),\tau(B),\tau(C))
&=(\mathtt{ABACABAABACAB},\mathtt{ABACABAABAC},\mathtt{ABACABA}),\\
h_0&=(1,1,1)^{\mathsf T},\qquad h_k=Mh_{k-1},\\
M&=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix}.
\end{aligned}
$$

把 $m$ 当作 $\tau^n(A)$ 中的块内偏移，逐层定位它所在的子块。所得地址为 $g_n,\ldots,g_1$，第 $k$ 层的剩余偏移 $R_k$ 满足

$$
R_n=m,\qquad R_k=P_{g_k}h_{k-1}+R_{k-1},\qquad R_0=0.
$$

由 $n$ 的最小性，$m\ge h_{n-1}(A)$，故 $g_n\in\{1,\ldots,12\}$。

在第 $k$ 层记状态为 $u=(c,a,b,d,p,q)$。$c$ 是目标块的字母，$a,b$ 是左右端点块的字母，$d\in\mathbb Z^3$ 是位移行，$p,q\in\{-1,1\}$ 是两端的符号。端点的块内偏移 $t,v$ 应满足 $v-t=R_k+d h_k$。根状态取 $\tau(A)$ 中的因子 $Y=X_0\cdots X_J\in\{\mathtt A,\mathtt{CA},\mathtt{AA},\mathtt{ACA}\}$，令 $(c,a,b)=(A,X_0,X_J)$，$d$ 为 $X_0\cdots X_{J-1}$ 的负计数行。对每个 $Y$，取两种 $p$，并令 $q=-p(-1)^J$。因此把跨过的 $J$ 个块的长度加回 $v-t$，便得到 $m$。

给定 $g=g_k\in I(c)$，对每个 $i\in I(a)$、$j\in I(b)$，从各自偏移中减去跳过的前缀长度，得到后继状态 $u'=(c',a',b',d',p',q')$，其中

$$
\begin{aligned}
d'&=dM+P_g+P_i-P_j,\\
(c',a',b')&=(c[g],a[i],b[j]),\\
(p',q')&=\bigl(p(-1)^{i+1},q(-1)^{j+1}\bigr).
\end{aligned}
$$

第 $1$ 层的终止条件是 $\sum_X d'_X=0$，因为第 $0$ 层的三个块内偏移均为零。

对这段区间，上文的拼接公式在 $T_k=-Z_k$ 的记号下成为

$$
p\epsilon_n(-1)^t Q(s,m)
=pT_n(t)+qT_n(v)-p\sum_{\ell=0}^{J-1}(-1)^\ell d_n(X_\ell).
$$

完整块修正项的绝对值至多为 $2n+2$。求和有零项、一项或两项，且各 $d_n(X)$ 均在 $[0,2n+2]$ 内，两项时取差。令 $\chi_i=\mathbf1_{\{4\le i\le10\}}$，则沿下标 $i$ 下降时

$$
\begin{aligned}
T_k &=2k\chi_i+c_i+(-1)^{i+1}T_{k-1},\qquad T_0=1,\\
(c_i)_{i=0}^{12}&=(0,0,1,1,1,1,2,2,2,1,1,1,1).
\end{aligned}
$$

故两端在第 $k$ 层的贡献为 $2kw+pc_i+qc_j$，其中 $w=p\chi_i+q\chi_j$。有限计算给该步赋代价 $1-2w$。

从八个根状态出发，对每个到达的状态 $u$ 和每个 $g\in I(c)$ 枚举上述所有 $(i,j)$。令 $D(u,g)$ 为满足终止条件的步的最小代价。记录终止步之后，只沿满足下列两项检验的后继继续枚举，直至闭合。

$$
\begin{aligned}
\max_{1\le r\le3}\bigl(d'h_r+h_r(a')+h_r(c')\bigr)&>0,\\
\min_{1\le r\le3}\bigl(d'h_r-h_r(b')\bigr)&<0.
\end{aligned}
$$

这里的 $h_1,h_2,h_3$ 依次为 $(13,11,7)^{\mathsf T}$、$(149,125,81)^{\mathsf T}$、$(1705,1431,927)^{\mathsf T}$。记保留下来的转移为 $(u,g)\to u'$，重合的转移只记最小代价 $C(u,g,u')$。这两个检验只用于限制枚举范围。区间的构造依赖合法的子块下标和终止等式。

所有空最小值取 $6$。在 $D(u,g)\le5$ 的项上置 $B_0(u,g)=\max\{0,D(u,g)\}$，其余项不赋值。对 $r=0,\ldots,6$ 同步更新。在 $B_r$ 已赋值的每个 $(u,g)$ 上计算

$$
\begin{aligned}
N_r(u,g;g')
&=\min_{\substack{u':\ (u,g)\to u'\\ (u',g')\in\operatorname{dom} B_r}}
\bigl(C(u,g,u')+B_r(u',g')\bigr),\\
\widetilde B_{r+1}(u,g)
&=\max\left\{B_r(u,g),\ \max_{g'\in I(c[g])}N_r(u,g;g')\right\}.
\end{aligned}
$$

若 $\widetilde B_{r+1}(u,g)\le5$，将其存入 $B_{r+1}$。其余项在 $B_{r+1}$ 中无值。闭合枚举得到 $948$ 个状态和 $80\,256$ 条转移。令 $H=B_7$，预算 $0,1,2,3,4,5$ 分别有 $2094,952,1068,494,619,3$ 项，共 $5230$ 项。逐项核对可得 $D(u,g)\le H(u,g)$，且每个 $g'\in I(c[g])$ 都满足 $N_7(u,g;g')\le H(u,g)$。在八个根中取最小预算，$g=0$ 无可用项，$g=1$ 的最小值为 $1$，$g=2,\ldots,12$ 的最小值均为 $0$。

给定目标地址，按 $g_n$ 选取预算至多为 $1$ 的根。每当 $k>1$，按下一下标 $g_{k-1}$ 选取达到上述后继不等式的一对端点子块。到第 $1$ 层取终止步。从第 $0$ 层的两个零偏移向上逐层加回跳过的前缀长度。每对偏移都落在所选父块内，位移等式也随之逐层恢复。若 $\tau(A)=UYV$，便取 $s=|\tau^n(U)|+t$，这里 $t$ 是恢复出的第 $n$ 层左偏移。两个端点都在 $\tau^n(Y)$ 内，位移加上跨过的块长恰为 $m$。

记所选路径在第 $k$ 层的预算为 $H_k$，并置 $H_0=0$。每一步满足 $2w_k-1\ge H_{k-1}-H_k$，乘以 $k$ 后求和得到

$$
\begin{aligned}
\sum_{k=1}^n2k w_k
&\ge\frac{n(n+1)}2-nH_n+\sum_{k=0}^{n-1}H_k\\
&\ge\frac{n(n+1)}2-n .
\end{aligned}
$$

两端的常数项合计最多损失 $4n$，第 $0$ 层最多损失 $2$，完整块修正最多损失 $2n+2$。这给出所述区间的电荷下界。由 $h_{n-1}(A)\le m<h_n(A)$ 得 $\log_\Lambda(m+2)=n+O(1)$，故以 $\Lambda$ 为底时下极限至少为 $1/2$。上文的偶层四分之一 $C$ 块长度 $L_r=(h_{2r}(C)-1)/4$ 满足 $E(L_r)=2r(r+1)$ 且 $\log_\Lambda(L_r+2)=2r+O(1)$，所以该下极限恰为 $1/2$。

**典型整数长度。** 对实际 Tribonacci 词，存在可计算的常数 $1.1742<g<1.63842$，使得对每个 $\varepsilon>0$，

$$
\#\left\{1\le m\le M:
\left|\frac{E(m)}{(\log_\Lambda(m+2))^2}-g\right|>\varepsilon\right\}=o(M).
$$

因此，该比值沿一个自然密度为一的长度集合收敛到 $g$。$g$ 的确切值仍是开放问题。

固定 $n\ge1$，以地址 $l_n,\ldots,l_1$ 定位 $0\le m<h_n(A)$ 在 $\tau^n(A)$ 中的偏移。第 $k$ 层的输入类型记为 $c$，剩余偏移记为 $x$。状态 $(c,a,b,d,p,q)$ 记录左右端点类型 $a,b$、符号 $p,q\in\{-1,1\}$，以及关系 $v-t-x=d h_k$ 中的整数进位行 $d$，其中 $t,v$ 是两端的块内偏移。沿用上文的 $M,h_k,P_i,I(X),X[i]$。根状态取自 $W$ 中长度为一至三的因子 $X_0\cdots X_J$，共

$$
A,\ B,\ C,\ AA,\ AB,\ AC,\ BA,\ CA,\ AAB,\ ABA,\ ACA,\ BAA,\ BAB,\ BAC,\ CAB.
$$

从 $\{A\}$ 开始，反复取当前各因子的 $\tau$ 像中长度为一至三的因子，直到集合稳定，即可复算该表。每个输出因子至多涉及三个非空字母像，因此该迭代恰好给出嵌套前缀 $\tau^k(A)$ 的短因子。对每个因子取 $(c,a,b)=(A,X_0,X_J)$、$d$ 为 $X_0\cdots X_{J-1}$ 的负计数行，并取两个 $p$，令 $q=-p(-1)^J$。

对标签 $l\in I(c)$ 和端点子块 $i\in I(a)$、$j\in I(b)$，后继状态与增益为

$$
\begin{aligned}
d'&=dM+P_l+P_i-P_j,& (c',a',b')&=(c[l],a[i],b[j]),\\
(p',q')&=(p(-1)^{i+1},q(-1)^{j+1}),&
w&=p\,\mathbf1_{\{4\le i\le10\}}+q\,\mathbf1_{\{4\le j\le10\}} .
\end{aligned}
$$

根状态或后继状态 $(c,a,b,d,p,q)$ 当且仅当满足以下两式时保留

$$
\min_{0\le r\le3}(d h_r-h_r(b))<0,\qquad
\max_{0\le r\le3}(d h_r+h_r(a)+h_r(c))>0.
$$

四个检验列分别为 $(1,1,1)^{\mathsf T}$、$(13,11,7)^{\mathsf T}$、$(149,125,81)^{\mathsf T}$、$(1705,1431,927)^{\mathsf T}$。矩阵 $M$ 满足 $M^3-11M^2-5M-I=0$，故每个长度列都是检验列的非负组合。块内偏移满足的约束 $-h_k(a)-h_k(c)<d h_k<h_k(b)$ 因而推出两项检验。不断加入保留的后继，直到状态集合闭合。源状态、标签、目的状态相同的边，保留最大增益。得到 20 个根状态、32 种进位行、948 个状态和 80,256 条带标签边。其中 356 个状态满足零层的接受条件 $\sum_X d_X=0$。

令 $V_n$ 为沿给定地址从根到接受状态的路径上 $\sum_{k=1}^n 2kw_k$ 的最大值。由 $W=\tau^n(W)$ 和 $2h_n(C)>h_n(A)$，每个长度为 $m$ 的区段都位于某个根因子对应的块中，边界偏移归入后一块。其端点偏移沿保留的边下降。反过来，零层的三个偏移都为零，接受等式给出该层所需的位移。逐层加回跳过的前缀长度，位移等式随之上移，恢复出的偏移就在选定子块内。根状态的进位行保证在该因子的实际出现处得到长度恰为 $m$ 的区段。对根状态的两个符号取最大值给出绝对电荷。每条取最大增益的边都有一对子块实现，因此合并重复边也保持该最大值。上文 $T_k=-Z_k$ 的递推给出第 $k$ 层的主项 $2kw_k$，两端常数造成的误差至多为 $4$。零层项至多为 $2$，顶层完整块项至多为 $2n+2$。因此在整个长度范围内都有 $|E(m)-V_n|\le6n+4$。

令 $\iota=pq(-1)^{\sum_X d_X}$。根状态均取 $\iota=-1$。由于 $M$ 的各行和为奇数，且 $\sum_X(P_i)_X=i$，读入标签 $l$ 后相位变为 $\iota(-1)^l$。词 $3333$ 有如下布尔复位性质。对每个状态 $s$，令 $R_0(s)=\{s\}$，令 $R_{k+1}(s)$ 为从 $R_k(s)$ 出发沿标签 $3$ 可到达的所有状态的并集。对每个源相位，$k=1,2,3,4$ 时不同的非空集合数依次为 $100,56,13,1$。在 $k=4$ 时，唯一的非空集合含 48 个状态，每个相位恰有 342 个源状态得到这个集合。因此，当两条路径以同一相位读入这四个标签时，可以用第一条的源状态和第二条的目的状态拼接。

输入状态为 $(c,\iota)$ 时，以概率 $r_{c[l]}/(\Lambda r_c)$ 选子块 $l$，转到 $(c[l],\iota(-1)^l)$，其中 $r=(1,\beta-1,\beta^{-1})^{\mathsf T}$ 是 $M$ 的 Perron 右向量。标签 $0,1,3$ 从任一类型分别到达 $A,B,C$，而从 $A$ 依次读 $1,0$ 可改变相位，因此链不可约。标签 $0$ 在 $A$ 给出自环，故链非周期，平稳输入具有遍历性。$(c,\iota)$ 的平稳概率为 $u_cr_c/(2u^{\mathsf T}r)$，其中 Perron 左向量为 $u^{\mathsf T}=(1,\beta^{-1},\beta^{-2})$。这是因为每个标签在两个相位间给出双射，且 $u^{\mathsf T}M=\Lambda u^{\mathsf T}$。从给定类型和相位出发，每个合法有限输入都存在一条满足这些输入条件、两端无额外限制的路径，称为自由路径。只需在输入前接一段从 $(A,-1)$ 到达给定类型和相位的地址。接成的地址对应初始 $A$ 块中的偏移，从零到该偏移的实际区段给出一条从根到接受状态的路径。取该路径对应原输入的部分即可。

在平稳输入下，令 $G_{i,j}$ 为步骤 $i$ 至 $j-1$ 的自由路径的最大无权增益，并取 $G_{i,i}=0$。它满足 $|G_{i,j}|\le2(j-i)$。把任一路径在连接处分开即得次可加性。由 Kingman 次可加遍历定理，$G_{0,n}/n$ 在 $L^1$ 中收敛于 $g$，其中 $g=\inf_{j\ge1}a_j/j$，$a_j=\mathbb E G_{0,j}$。令 $U_n$ 为对应的自由加权最大值，权重依次为 $2n,2(n-1),\ldots,2$。任一路径的加权增益等于各前缀增益之和的两倍。在达到 $G_{0,n}$ 的路径上，长为 $j$ 的前缀增益至少为 $G_{0,n}-G_{j,n}$，因此

$$
2nG_{0,n}-2\sum_{j=1}^n G_{j,n}\le U_n\le2\sum_{j=1}^n G_{0,j}.
$$

用平稳性和 $G_{0,j}/j$ 的极限可知，两界除以 $n^2$ 后都在 $L^1$ 中趋于 $g$。

在每个互不重叠的四步块上，读到 $3333$ 的条件概率至少为 $\delta=\min_c r_C/(\Lambda^4 r_c)>0$，因为标签 $3$ 总是通向 $C$。对从 $(A,-1)$ 出发的输入，取一条从根到接受状态的路径，在四步划分中首尾两个不同的复位块处，把自由加权最优路径接入其中。按时间顺序取条件概率可得，任意指定的连续 $s$ 个四步块均无复位词的概率至多为 $(1-\delta)^s$。因此以趋于一的概率可以完成两次拼接，且被替换的首尾段总长度 $b$（含拼接块）依概率满足 $b/n\to0$。每个替换步骤的加权增益变化至多为 $8n$，故在该事件上，根到接受状态的最大值介于 $U_n-8nb$ 与 $U_n$ 之间。$(A,-1)$ 在平稳分布下有正概率，条件化保留依概率收敛。由拼接和统一电荷误差可知，按从 $(A,-1)$ 出发的地址分布抽样时，$E(m)/n^2$ 依概率趋于 $g$。

为得到 $g$ 的有效下界，取两个相邻块各自的自由最优路径，再取一条贯穿两块的任意自由路径。从连接处向两边分别划分互不重叠的四步块，在每侧最近的复位块处拼接，保留复位块外侧的最优路径，中间使用贯穿路径。某一侧无复位时，该侧使用贯穿路径。对几何尾求和可知，每侧舍弃的步数期望至多为 $4/\delta$。这里计入复位块，若所有完整四步块都未复位，也计入不足四步的余段。每舍弃一步至多损失四个无权增益单位。因此

$$
a_j+a_k-32/\delta\le a_{j+k}\le a_j+a_k,\qquad
\frac{a_j}{j}-\frac{32}{\delta j}\le g\le\frac{a_j}{j}.
$$

后一组不等式由等长块迭代后取极限得到。固定 $j$ 后，从初始类型与相位对应的全部状态出发，沿每个合法 $j$ 步地址传递最大增益，对所得结果按平稳地址概率求平均，即可用有限代数和计算 $a_j$。上述夹逼和 $\beta$ 的有理区间计算给出任意指定精度。

五步地址给出数值上界。对每个从 $c$ 到 $y$ 的合法五位地址，沿指定标签逐步取最大增益，分别求两个初始相位的自由最大值 $G$。对所有这样的地址将两个值求和，记为 $N_{cy}$。按 $A,B,C$ 排列类型，可得

$$
N=\begin{pmatrix}1997625&1079787&585669\\1676351&906129&491468\\1067640&577181&312803\end{pmatrix},\qquad
g\le\frac{a_5}{5}=\frac{u^{\mathsf T} N r}{10\Lambda^5u^{\mathsf T}r}.
$$

这是因为从 $c$ 到 $y$ 的每个地址的条件概率为 $r_y/(\Lambda^5r_c)$，每个初始相位各占类型 $c$ 平稳质量的一半。

为求下界，在开头的 $A$ 块以地址 $7^n$ 定位左端。给定 $m<h_n(A)$，其右端落在前三块之一。左端在 $T$ 递推中的符号为 $+1$，跨过 $J$ 道边界后右端初始符号为 $q=-(-1)^J$。对合法的三个子下标 $w=(i,j,l)$，记

$$
R(w)=P_i M^2+P_j M+P_l,\quad s(w)=s_i s_j s_l,\quad H(w)=\chi_i+s_i\chi_j+s_i s_j\chi_l,\qquad s_i=(-1)^{i+1}.
$$

每三步分成一组，原来的左地址为 $777$，右地址为 $w$。将它们换为 $(b,w')$，要求各自保持末端类型与符号，且 $R(b)-R(777)=R(w')-R(w)$。两个端点因此移动相同的整数长度，下一组开始时类型与符号也与原来一致。在这些替换中求增益 $D(c,q,w)=H(b)-3+q(H(w')-H(w))$ 的最大值。保留原地址给出零，故最大值非负。对右端的两种初始符号及从 $c$ 到 $y$ 的所有三位地址，将 $D$ 相加得

$$
K=\begin{pmatrix}1062&578&230\\714&390&134\\552&300&116\end{pmatrix},\qquad
g\ge 1+\frac{u^{\mathsf T}Kr}{6\Lambda^3u^{\mathsf T}r}.
$$

此处右端符号按 $s_i$ 更新，两种符号的平稳质量仍各半。下标 $0$ 到达 $A$ 并翻转符号，$7$ 在 $A$ 处保持类型与符号，$1,3$ 分别由 $A$ 到达 $B,C$。故该链及其三步抽样均遍历。原右端增益 $qH(w)$ 的均值为零，左端每组的增益为三，而 $D$ 的平稳均值为 $u^{\mathsf T}Kr/(2\Lambda^3u^{\mathsf T}r)$。用各组起始层数的两倍作权重，给总和带来的误差为 $O(n)$，各组权重之和为 $n^2/3+O(n)$。分部求和可将遍历均值用于这些权重。在至多三个右端块中，每块的初始符号固定，且 $m$ 到块内偏移的映射为单射。利用下文地址概率与均匀计数的比较，下界在比例趋于一的长度集合上成立，与收敛到 $g$ 的结果合用即得所述不等式。将有理夹逼 $1.83928675521416<\beta<1.83928675521417$ 代入两式即得 $1.1742<g<1.63842$。

终止于 $y$ 的深度 $n$ 地址的概率为 $r_y/(\Lambda^n r_A)$。由于 $h_n(A)/\Lambda^n$ 介于两个正常数之间，该概率与整数偏移的均匀概率 $1/h_n(A)$ 之比也介于两个与 $n$ 无关的正常数之间。在均匀抽样下，$\log_\Lambda(m+2)/n$ 依概率趋于 $1$。上侧由 $\log_\Lambda(h_n(A)+2)=n+O(1)$ 控制，下侧对任意固定 $0<\eta<1$，满足 $m+2<\Lambda^{(1-\eta)n}$ 的偏移比例为 $O(\Lambda^{-\eta n})$。故对整数偏移均匀抽样，归一化差异量也依概率趋于 $g$。对任意整数 $M\ge1$，取使 $h_n(A)>M$ 的最小 $n$，有 $h_n(A)\le13 h_{n-1}(A)\le13M$，于是得到任意固定容差下的 $o(M)$ 异常计数。

最后选取递增截断点 $M_j$，使得对每个 $M\ge M_j$，容差 $1/j$ 下的异常比例至多为 $1/j$。在每个区间 $[M_j,M_{j+1})$ 中，只排除在该区间容差下异常的长度。当 $M$ 在第 $j$ 个区间内时，所有截至 $M$ 被排除的长度在容差 $1/j$ 下也异常，因此被排除的比例趋于零。沿余下的长度，该比值趋于 $g$。由本节开头的跃迁乘积公式，对任意固定的 $0<\rho<1$，长度为 $m$ 的交替跃迁乘积在所有起点上的对数绝对值最大为 $|\log\rho|E(m)$。沿同一长度集合，其自然密度一系数为 $|\log\rho|g$。
:::
