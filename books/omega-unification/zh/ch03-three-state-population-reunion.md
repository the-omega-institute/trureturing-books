# 三态母体的重逢读数

强度先限制可见的母体，再用四设置与两设置反演比较可辨识的权重。

<a id="reunion-readout-three-clock-intensity-inverse"></a>

**只测回返强度，究竟剩下哪些路径分布？** 在[三只有理钟](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes)的模型中，令 $a,b,c$ 为依次给钟 $3/5,4/5,1$ 的概率。写 $x=\theta/5$，去掉公共相位后测得 $I(x)=|a+b e^{ix}+c e^{2ix}|^2$。从两次相位设置即可列出与**整条曲线**相容的全部有序概率。取 $L=I(\pi),\,H=I(\pi/2)$，计算

$$
b'=\frac{1\pm\sqrt L}{2},\qquad K=\frac{1+L-2H}{8}.
$$

`ARGUED` 在这两点分别有 $L=(1-2b)^2$ 与 $H=(a-c)^2+b^2$，因此 $K=ac$。对每个候选 $b'$，若 $0\le b'\le1,\ K\ge0,\ (1-b')^2\ge4K$，就取二次式 $z^2-(1-b')z+K$ 的两个实根作两端权重，两种次序都保留，最后去掉重复解。各解产生同一条曲线，因为一次与二次余弦项的系数分别是 $2b'(1-b')$ 与 $2K$，常数项再由 $I(0)=1$ 固定。因此最多有四组解。从一组实际权重 $(a,b,c)$ 出发，存在不同的中间权重当且仅当 $b\ne1/2$ 且 $b^2\ge4ac$。例如分子为 $(1,5,6)$ 和 $(3,7,2)$、分母同为 $12$ 的两组，加上各自交换两端后的两组，恰好穷尽那个例子的所有可能。

<a id="reunion-readout-three-clock-mean-and-fringe"></a>

**从汇合时的干涉曲线，可以读到平均走了多久吗？** `MODEL` 给[三条有理弧](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes)的共同主节拍取单位时长，额外约定每臂的钟以其恒定 $q_j$ 速率记录这段时长。按路径标签采样时，平均累计读数为 $\mu=\sum_jp_jq_j$。无参照回返曲线 $P(\theta)=|\sum_jp_j e^{i\theta q_j}|^2$ 对起点的曲率直接给出方差 $P''(0)=-2\operatorname{Var}(q)$，由两次求导即得。

`ARGUED` 对[同一条曲线容许的四组权重](#reunion-readout-three-clock-intensity-inverse)，依次取分子 $(1,5,6),(6,5,1),(3,7,2),(2,7,3)$，分母均为 $12$。它们的钟读数方差都等于 $59/3600$，平均累计读数却分别为 $53/60,43/60,47/60,49/60$。给参照设置 $\theta=5\pi/2$，三臂的正弦读数依次为 $-1,0,1$，所以相干振幅的虚部直接读出 $D=c-a$。选择亮端口概率为 $P_Y=(1+\operatorname{Im}A)/2$ 的正交相位约定，就有 $\mu=(4+D)/5=(3+2P_Y)/5$。若还已从回返强度求出 $K=ac$，则 $a+c=\sqrt{D^2+4K}$，再用 $D=c-a$ 和总概率一即可唯一恢复所有权重，在有的路径权重为零时也成立。把这些模型钟读数解释为物理固有时，需要说明随行钟与弧的耦合。

<a id="reunion-readout-three-clock-cycle-inverse"></a>

**观察者若只拿到演化后的状态，能在终点恢复三只钟的权重吗？** `MODEL` 沿用[三弧回返实验](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes)的已知钟率 $q=(3/5,4/5,1)$，写路径权重为 $(a,b,c)$。在同一个路径基底中分别制备三份纯态 $|\psi_0\rangle,|\psi_s\rangle,|\psi_{2s}\rangle$，其第 $j$ 臂相对于初态获得相位 $tq_j$。测量三个副本上的有向循环置换 $V:|u,v,w\rangle\mapsto|v,w,u\rangle$。按其三个本征值记录结果，均值得到复数

$$
B(s)=\langle\psi_0|\psi_s\rangle\langle\psi_s|\psi_{2s}\rangle\langle\psi_{2s}|\psi_0\rangle
=A(s)^2\overline{A(2s)} .
$$

此操作只调用各时长的通常演化和一次联合读出。给任何一个状态整体乘上相位，三个内积中的相位因子都相消。

`ARGUED` 令 $z=e^{is/5}$，$F(z)=a+bz+cz^2$，则 $B=F(z)^2 F(z^{-2})$。这个 Laurent 多项式的指数从 $-4$ 到 $4$，两端系数为 $h_4=c^2a,\ h_{-4}=a^2c$。分别测 $s_j=10\pi j/9$，$j=1,2,3,4$。由 $B(0)=1$ 与 $B(s_{9-j})=\overline{B(s_j)}$ 补齐九次单位根上的取值，离散傅里叶反演给出两个系数。若 $ac>0$，取 $K=(h_4 h_{-4})^{1/3}=ac$ 即得 $a=h_{-4}/K,\ c=h_4/K,\ b=1-a-c$。于是即便[完整的两态回返强度](#reunion-readout-three-clock-intensity-inverse)尚有多解，三态的相对相位也足以读回路径权重。

端点权重可以消失时，循环读数有一项可直接核查的歧义。将分布 $(r,1-r,0)$ 移成 $(0,r,1-r)$，所有占据的钟率同时提高 $1/5$，振幅多出因子 $e^{is/5}$。两态回返和上述全部三态循环读数都保持相同，平均钟率却提高了 $1/5$。分辨这一整体平移还需一个有标号的路径读数或独立的绝对相位标尺。

<a id="reunion-readout-three-clock-two-cycle-settings"></a>

**只允许交换两份态和循环三份态时，至少要几种延迟设置才能读全路径权重？** `MODEL` 在[三态循环实验](#reunion-readout-three-clock-cycle-inverse)中，将每次可制备的时长限于等间距三元组 $(0,s,2s)$，两端路径权重 $a,c>0$。同一个 $s$ 下可在不同试次读取两项交换均值及整个复循环均值 $B$。两种预先固定的 $s$ 足以辨认全部有序权重。任何一种预先固定的 $s$ 都有不可区分的正权重。

`ARGUED` 写 $x=s/5,\ u=\cos x,\ K=ac,\ D=c-a$。在第一个设置取 $u=-3/5,\ \sin x=4/5$。由 $I(y)=|a+be^{iy}+ce^{2iy}|^2$ 得 $(1-I(y))/(2(1-\cos y))=b(1-b)+2(1+\cos y)K$。用 $y=x,2x$ 的交换读数便能解出 $K$，因为 $\cos2x=-7/25$。三态 Gram 行列式一方面为 $1-2I(x)-I(2x)+2\operatorname{Re}B$，另一方面用各路径分量展开 Vandermonde 行列式得 $bK(2-2u)^2(2-2\cos2x)$，故可求 $b$。

有向循环还读取端点的顺序。取 $\sin x>0$ 并令 $J(u)=\operatorname{Im}B/[2\sin x(1-u)]$。将 $a+be^{ix}+ce^{2ix}$ 写为 $e^{ix}[b+(1-b)u+iD\sin x]$，代入 $B$ 并展开即得

$$
J(u)=D[b(2b-1)-4Ku(1+u)],\qquad
D=\frac{25}{24K}\,[J(-3/5)-J(0)] .
$$

在第二个设置 $\cos x=0,\sin x=1$ 只须测循环虚部。解出 $D$ 后，$(a,c)=((1-b-D)/2,(1-b+D)/2)$。

要理解一次设置何以失效，对任意 $u$ 取 $a=(1-b)/3,\ c=2(1-b)/3$。在 $b=1/3$ 时，上式方括号至多为 $-1/81$，因为 $-4u(1+u)\le1$；当 $b$ 趋近一时方括号趋近一。中间必有 $D>0$ 且循环虚部为零的正权重。交换两端权重使 $B$ 取共轭而保持两个交换读数，所以整组测量完全相同。$\sin x=0$ 时循环本身已为实数。以 $u=-3/5$ 为例，$(13,26,25)/64$ 与 $(25,26,13)/64$ 都读到 $I(x)=1/40,\ I(2x)=9/100,\ B=-3/400$。两次设置的下界针对这里规定的联合读出。

<a id="reunion-readout-three-clock-spectral-cycle"></a>

**让三份弧态共用一个零点钟，能从汇合处读出什么？** `MODEL` 在[有向三态循环实验](#reunion-readout-three-clock-cycle-inverse)中，每次试验从同一偶分布抽取一个零点纵坐标 $\gamma$，给三份态的时长 $0,s,2s$ 都乘这个 $\gamma$。不同试次重新抽样。记 $M(t)=\mathbb E\cos(\gamma t)$，令 $x=s/5$。比较给三条弧的两种路径权重 $p=(1,5,6)/12$ 与 $w=(3,7,2)/12$。它们的两态回返概率在每个 $\gamma$ 上都相等。有向循环的总体均值之差 $\Delta=\mathbb E(B_p-B_w)$ 为实数，并满足

$$
144\Delta=-5+4M(x)+4M(2x)-4M(3x)+M(4x).
$$

`ARGUED` 写 $F(z)=a+bz+cz^2$，在 $F(z)^2F(z^{-2})$ 中把指数 $k,-k$ 的系数相加。两种制备相减后，按 $k=0,1,2,3,4$ 所得系数的分子依次为 $-5,4,4,-4,1$，分母为 $144$。只选定一个正负零点对时，取 $|\gamma|x=\pi/2$，便有 $\Delta=-1/18$。对任意有界零点截断，这组归一化系数的零、二、四次矩均为零，六次矩为 $10$。展开余弦即得 $\Delta=-\mathbb E(\gamma^6)x^6/72+O(x^8)$。

使用书中以经典 RH 为输入的、宽度为一的中心全谱制备时，[原点的显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)给出 $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$，$Z$ 为归一化总质量。上述系数的一次矩为 $1/36$，故全谱的起始信号是 $\Delta=|x|\log|x|/(72Z)+O(|x|)$。第一处正延迟素数折点位于 $x=(\log 2)/4$；只有 $M(4x)$ 碰到首个素数幂，$\Delta$ 对 $x$ 的右导数减左导数为 $\log 2/(36Z\sqrt2)$，若按仪器时长 $s$ 求导则再除以五。此处共享纵坐标是仪器的制备条件；这项推导用三态读数检验两种已知路径系综的差异。
