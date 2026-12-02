# 由零点条件抽样精确制备循环律 {#ou-zero-cycle-stratified-preparation}

`ARGUED` 由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，所有非平凡零点的实部为 $1/2$。从不超过 $T$ 的正零点纵坐标按解析重数有放回抽样。每个原始六素数门标签有左右循环方向 $x=(\ell,j)\in\{-1,1\}^2$。记原始类别概率为 $p_x$，选定目标律 $q_x=(1+r\ell j)/4$，其中 $-1\le r\le1$。假设 $q_x>0$ 的类别都有 $p_x>0$。先依 $q$ 抽取目标类 $x$，再反复抽原始零点，保留首个命中该类的门标签。所得循环对恰服从 $q$，独立重复后任意深度 $D$ 的净循环位置恰服从 $q^{*D}$。协议使用类别与已选相关度，无需求出 $p_x$。每接受一步平均抽原始零点 $\sum_{x:q_x>0}q_x/p_x$ 枚。由[固定一步的频率估计](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)，$p_x=(1+O(1/\log T))/4$，故四类全部出现后，平均成本为 $4+O(1/\log T)$。[相关门抽样](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7293931854)

若有限目录能提供 $p_x$，保留一枚原标签的最优平均成本为

$$
M=\max_{x:q_x>0}\frac{q_x}{p_x}.
$$

逐枚以概率 $q_x/(Mp_x)$ 接受类别 $x$，目标质量为零的类别取零。接受概率为 $1/M$，接受后的类别律为 $q$。任一读取独立原始样本直至第 $K$ 枚停下、返回已读标签的协议，读到类别 $x$ 的期望次数为 $p_x\mathbb E K$。这是因为是否请求第 $k$ 枚只依赖此前的读数和选取随机性。返回类别 $x$ 的概率至多为该期望次数，给出 $q_x\le p_x\mathbb E K$。按固定一步频率界，最优平均成本为 $1+|r|+O(1/\log T)$。

若 $L$ 个目标步须使用互异纵坐标，先独立抽取 $L$ 个循环对，再在对应类别内分配互异零点。记类别 $x$ 的互异候选数为 $m_x$，目标序列对它的请求数为 $C_x$。可分配当且仅当所有 $C_x\le m_x$。条件于分配成功后的序列律与原目标律的总变差就是失败概率 $\Pr(\exists x:C_x>m_x)$。要以原概率实现每种目标序列，所有正概率类别都需要 $m_x\ge L$，因为每一步都可请求同一类。

应用[经典 RH 的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个一步稳定类占 $T\log T$ 重数计数的正比例。由[局部零点计数余项](ch03-riemann-zeros-fejer-and-landau.md)导出的重数界 $O(\log T/\log\log T)$，每类至少有常数乘 $T\log\log T$ 枚互异稳定纵坐标。因此取 $T$ 为足够大常数乘 $L/\log\log L$，即可支持所有目标序列。这里独立抽取的是目标循环对。实际纵坐标及各类别内的六素数门标签由目录分配决定。

## 恒速弧时恢复门词奇偶的条件 {#ou-native-clock-parity}

`ARGUED` 沿用[首返模型](ch03-s04-s16-individual-gate-word-frequencies.md#ou-first-return-to-integral-coordinates)的单位种子和克利福德分界种子。每个原生门在带符号 $S^3$ 上走最短圆弧，所有弧共用角速率 $v>0$。对深度 $d$ 的门词，记总时为 $\tau$，令 $L=6v\tau/\pi$，并用 $Z$ 计数零长门。令 $P$ 为六个折叠格指标之和的奇偶符号。在每轴上，跨一个格边界恰翻转一个余弦符号，且首格的符号全正。因此 $P$ 就是全部 $6d$ 个门符号的乘积。[太极 S 弧与恒速分割](https://github.com/the-omega-institute/trureturing-books/blob/44bd009202399d58f9960ef2b430d28f5f49a1/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L75)

在当前相对状态 $z\in 2T$ 下，将左旋子共轭到右旋子的坐标系。赫维茨共轭在三个虚轴上由三循环与成对变号生成，保留左三符号的乘积。分界种子在这一步之前另反转左符号乘积一次。若变换后的两套三符号相差 $m$ 位，步前步后的内积为 $1-m/2$。对 $m=0,1,2,3$，以 $\pi/6$ 为单位的角长分别是 $0,2,3,4$。记一步的角长单位数为 $\ell$，其零弧指示为 $z_0$，则 $m\equiv1+\ell+z_0\pmod 2$。所以 $L$ 是整数，单位种子给 $P=(-1)^{d+L+Z}$，分界种子给 $P=(-1)^{L+Z}$。已知 $Z$ 的奇偶时，总时的绝对误差严格小于 $\pi/(12v)$ 仍可通过舍入恢复 $P$。

单位种子的深度二门词 $(1,30)$ 与 $(42,78)$ 有同一带符号终点 $(-1,1,1,1)/2$，总角长均为 $2\pi/3$。前者先执行不耗时的零弧门，随后直达终点。后者经中点 $(1,1,1,1)/2$ 走两段 $\pi/3$ 的弧，给出完全相同的恒速轨迹。两者 $Z$ 的奇偶相反，因此 $P$ 相反。应用经典 RH 定理，[有限零点窗计数](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-stable-words-in-finite-window)保证在充分大带宽中两词各有稳定的实际零点实现。在奇偶最优区间里，同一恒速轨迹与同一终点因而可带有两个相反的最优编码标签。[前向词的二元编码](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-word-forward-two-label-spectrum)
