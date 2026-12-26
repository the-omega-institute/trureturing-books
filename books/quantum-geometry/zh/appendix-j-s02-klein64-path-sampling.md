# J.2 独立选胞的整条历史与副本预算 {#sec-klein64-path-sampling}

假设理想读数只会落在对角线上，而一台仪器每拍有 $1/1000$ 的概率误报异址。单次很难发现这个偏差。独立地读 $T$ 拍，至少看到一次异址的概率却是 $1-(999/1000)^T$。要从单次实验走到一段任意长的历史，必须问每一拍会引入多大的新误差。[§39.11 的单拍实验](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2)

设 $R$ 是未知的八维密度矩阵，$d=8$，$p_i=R_{ii}$。第 $k$ 拍的累计相干保留率 $r_k\in[0,1]$ 预先给定。这一拍按 [§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) 的选胞模型，将对角权重 $p_i^2$ 和异址权重 $r_k^2|R_{ij}|^2$ 除以它们的总和 $Z_k$，得到概率律 $q_k$。每拍独立选胞，理想路径的分布为这些概率律的乘积。

## 沿同一测量方向的 Robin 余量 {#klein64-single-direction-robin-density}

本节推导由贡献者 loning 提出。

在根八分球测一次方向，随后各帧只细分包含该方向的胞。要估计固定深度上出现小余量的概率，先问每个父胞内，一个指定尾段最多能占多大面积。

以平面 $x+y+z=1$ 截每个胞的正锥。将生成父锥的三个整数列除以各自的坐标和，就得到截面三角形的顶点。列坐标和称为列高，排序为 $a\le b\le c$，记 $\kappa=c/a$。记父子列矩阵为 $V,W$，则子三角形的相对面积为 $|\det W/\det V|$ 乘以父列高之积，再除以子列高之积。因为截面上三个归一化列张成的四面体到原点的高固定，其体积与截面面积成正比。

保留一个角时，保留该列并把它分别加给其余两列，行列式绝对值不变。中心割用三对列和作新列，行列式绝对值翻倍。两种割法都令排序后的中间高和最大高至少增加原最小高 $a$，且最小高不下降。中心割还令最小高至少翻倍。因此 $r$ 帧的 $3r$ 次四分若含 $\ell$ 次中心割，新的三高至少为 $2^\ell a,b+3ra,c+3ra$。面积公式中的 $2^\ell$ 正好抵消，给出

$$
\frac{bc}{(b+3ra)(c+3ra)}\le \left(\frac{\kappa}{\kappa+3r}\right)^2
$$

作为指定尾段的面积上界。始终保留一个最矮角时，面积取到左式。例如根胞的九次四分中，最大相对面积恰为 $1/100$。

根胞的列高满足三角不等式，两种割法均保持该性质。中心割后有 $\kappa\le2$，紧随其后的角割有 $\kappa\le3$。更换所保留的角时，新选的列高至少是原中间高，而原最大高至多是原中间高的两倍，所以更换后也有 $\kappa\le3$。从根开始的第一角也满足此界。此后每保留一次同一角，比值就增加 $1$。所以固定深度上若末段连续保留同一角 $l$ 次，则 $\kappa\le l+2$。给定这段的第一角，后续 $l-1$ 次角割的相对面积至多为 $9/(l+2)^2$，由上式将割数 $3r$ 换为 $l-1$ 即得。对可能的起始位置求和，每个位置所有合格前缀的面积总和至多是根胞面积。于是对归一化平面面积 $\Pr_{\rm plane}$ 和 $x\ge2$，有

$$
\Pr_{\rm plane}(\kappa>x)\le \sum_{l+2>x}\frac{9}{(l+2)^2}\le\frac{18}{x},
$$

其中求和取 $l\ge1$。根胞以及以中心割结束的胞满足 $\kappa\le2$，而 $x<2$ 时可直接用概率至多一。现在给每个父胞至多选一个 $r$ 帧尾段。记 $f(x)=(x/(x+3r))^2$，所选尾胞的总平面概率至多为 $\mathbb E f(\kappa)$，即至多为 $\int_0^\infty f'(x)(18/x)\,dx=6/r$。

从截面径向投到单位球的面积雅可比为 $1/(\sqrt3\|x\|^3)\le3$。根截面面积为 $\sqrt3/2$，根球面胞 $O$ 的面积和向量面积分别为 $\pi/2$ 和 $(\pi/4)(1,1,1)$。对任意输入 Bloch 向量 $\mathbf s$，玻恩权 $1+\mathbf s\cdot\omega$ 至多为 $2$，在 $O$ 上的积分至少为 $\pi(2-\sqrt3)/4$。由此根胞条件玻恩概率至多是归一化平面概率的 $12\sqrt3/[\pi(2-\sqrt3)]<25$ 倍。所选尾胞因此合计至多有 $150/r$ 的条件概率。

记第 $t$ 帧的哨兵地址为 $q_t$，零门端点为 $n=64^kq_t>5040$，余量为 $R(n)=C\ln\ln n-D(n)$，其中 $C=e^\gamma$、$D(n)=\sigma(n)/n$。取 $P=\lfloor(\ln t)^3\rfloor$，以 $M$ 表示 $\operatorname{lcm}(1,\ldots,P)$ 的奇部。若 $M\nmid q_t$，某个奇素数幂 $p^b\le P$ 不整除任何零门端点。写 $e=v_p(n)<b$，则 $D(pn)=(1+\delta)D(n)$，其中 $\delta=p^{-e-1}/D(p^e)\in[2/(3P),1/3]$。令 $y=\ln\ln n$、$y'=\ln\ln(pn)$。[Axler 的定理 1.1](https://doi.org/10.1017/S0004972717000624) 给出

$$
R(n)\ge\frac{C\delta y-C(y'-y)-0.1209/(y')^2}{1+\delta}.
$$

当 $t$ 充分大时，$y\ge\ln(t\ln64)>\ln t$。故 $P\le y^3$ 且 $y'-y\le (\ln p)e^{-y}\le3(\ln y)e^{-y}$。因为 $0.1209/C<1/3$，误差 $C(y'-y)+0.1209/(y')^2$ 小于 $C/(3y^2)\le Cy/(3P)$。代回得 $R(n)>Cy/(4P)>C/(4\ln^2 t)$，对同一射线上的所有合法端点同时成立。

取 $r=\lfloor\log_{64}M\rfloor$。素数定理给出 $\ln M\sim P$，故 $r$ 与 $(\ln t)^3$ 同阶，且最终 $r<t$。固定父前缀后，$r$ 帧的算术后缀给出连续的 $64^r$ 个地址，蓝图换标与这些后缀一一对应。因为 $64^r\le M$，每个父胞至多有一个尾胞使 $M\mid q_t$。因此第 $t$ 层有端点余量未超过 $C/(4\ln^2 t)$ 的概率为 $O((\ln t)^{-3})$，常数与输入态无关。

令 $N(T)$ 为深度至 $T$ 的例外次数。对 $t\le\sqrt T$ 用概率至多一，对余下深度求和，得到 $\mathbb E N(T)=O(T/(\ln T)^3)$。对 $T=2^j$ 和固定 $0<\varepsilon<2$，Markov 不等式给出 $\Pr[N(T)>T/(\ln T)^{2-\varepsilon}]=O(j^{-1-\varepsilon})$。由 Borel–Cantelli 引理，此事件几乎必然只发生有限次。用 $N(T)$ 的单调性在相邻二次幂间插值，例外深度的自然密度几乎必然为零。

## 不等布居下的镜面极限 {#sec-klein64-weighted-mirror}

在归一化镜面坐标 $t\in[0,1]$ 上，中心与第三角的映射分别为 $f_0(t)=(1-t)/2$ 和 $f_1(t)=1/(2-t)$。若地址 $i$ 的三位为 $b_1b_2b_3$，则单帧映射是 $g_i=f_{b_1}\circ f_{b_2}\circ f_{b_3}$。[§39.11 的镜面编码与等幅维数](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#ex-ch39-klein64-mirror-law)

对任意基底布居 $p_i$，取各对角帧独立，帧权重为 $a_i=p_i^2/\sum_jp_j^2$，镜面极限律记为 $\mu_a$。令

$$
\begin{aligned}
H&=-\sum_i a_i\log a_i,\\
\lambda&=-\sum_i a_i\int\log\lvert g_i'(t)\rvert\,d\mu_a(t),\qquad 0\log0=0.
\end{aligned}
$$

若 $q=a_7<1$，几乎每一点的局部维数为 $H/\lambda$。沿用 §39.11 中等幅例子的柱区间论证，按帧计算信息量与收缩量。大数律给出 $H$，在连续尾点上取导数再用遍历定理给出 $\lambda\ge(1-q)\log2$。在 $n$ 帧深处，分母的畸变至多为 $3n$ 的多项式。尾点接近右端需以连续多个 1 起步，接近左端则需首位 0 后接连续多个 1。两种位置中，出现 $3m+3$ 个连续 1 都需要至少 $m$ 个完整的 7 号帧，两种事件的总概率至多 $2q^m$。取 $m=\lceil\sqrt n\rceil$，球与柱的半径比较仍只损失次指数因子。始终只取一个地址时得到一个点质量。

令前七个基底分量的整数振幅为 $4$，第八个为 $5$。在一个对角帧中，地址概率正比于布居的平方，也就是振幅的四次方。因此 $a_0=\cdots=a_6=256/2417$，$a_7=625/2417$。其典型维数介于 $0.92723$ 与 $0.94492$ 之间，严格高于等幅结果。两帧柱 $g_i g_j([0,1])$ 的质量为 $a_i a_j$。在它的两个有理端点求 $-\log|g_k'|$，即可夹住这个单调函数在柱内的值。对八个映射各用 64 个两帧柱求和，得到 $2.13173051<\lambda<2.17237000$。[区间核算与推导](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7413531039)

在所有独立帧权重上取最大值，维数与一之间仍留有正间隙。先固定 $q<1$。设当前柱右、左端点分母之比为 $v$，其 7 号子柱的相对长度为 $b(v)=1/(1+3v)$，进入该柱后分母比变为 $v'=v/(1+3v)$。记二元相对熵为 $D$，将其余七个子柱合并，连续两帧的权重与长度之间的期望相对熵至少为 $D(q\Vert b(v))+qD(q\Vert b(v'))$。当 $0<q<1$ 时，这个量在 $0<v\le2$ 上的下确界为正，因为两项无法同时为零，而第一项在 $v\downarrow0$ 时发散。若 $q=0$，第一项至少为 $-\log(6/7)$。逐帧的期望相对熵沿前缀相加给出 $-nH-\mathbb E\log|I_n|$，除以 $n$ 后趋于 $\lambda-H$。因此 $H<\lambda$。

剩下的角点 $q=1$ 只给出一个维数为零的不动点。令 $\epsilon=1-q\downarrow0$，把连续 $M$ 个 7 号帧与随后第一个异于 7 的帧 $i$ 编成一组，$\Pr(M=k)=\epsilon q^k$。七种 $g_i(t)$ 都在 $[0,3/4]$。由 $|(g_7^M)'(u)|=[1+3M(1-u)]^{-2}$，每组的负对数导数为 $2\log(M+1)+O(1)$，常数与尾点无关。Jensen 不等式与 $\Pr(\epsilon(M+1)<e^{-s})\le e^{-s}$ 给出 $\mathbb E\log(M+1)=\log(1/\epsilon)+O(1)$。平均组长为 $1/\epsilon$，故 $\lambda/\epsilon=2\log(1/\epsilon)+O(1)$；其余七种选择的条件熵有界，给出 $H/\epsilon=\log(1/\epsilon)+O(1)$。所以维数趋于 $1/2$。在角点之外，$H/\lambda$ 连续：每条地址的嵌套区间都缩至一点，故编码连续，而有限个对数导数有界连续。用上述极限值延拓至角点，得到紧概率单纯形上的连续函数。前面的整数例子超过 $1/2$，最大值因此由角点之外的某组真实权重达到，且严格小于一。

对一般输入 $R$，令 $P=\sum_i R_{ii}^2$，$C_{\rm off}=\sum_{i\ne j}|R_{ij}|^2$，则每拍异址概率为 $C_{\rm off}r_n^2/(P+C_{\rm off}r_n^2)$。若某个 $i\ne7$ 的布居为正，连续两次选到对角帧 $(i,i)$ 的概率就有统一正下界。其组合字中至少含两个中心。第三角矩阵逐项不小于 $I$，帧末交换与两种对角数字都可交换，故这个双帧矩阵逐项不小于中心矩阵的平方，后者各项均为正。最小与最大矩阵元之比给出共同重心权重的固定正下界，且这对帧把子胞送入母胞内部。不重叠的帧对独立，几乎必然发生无限次这样的收缩。剩下的输入 $R_{77}=1$ 总是收敛到角点。在反复进入内部的情形，§39.11 的首个异址数字论证说明，极限点属于前缀镜面弧之并，当且仅当地址最终全为对角帧。由各帧独立性，当 $C_{\rm off}=0$ 或 $\sum r_n^2<\infty$ 时，前缀镜面弧之并的概率为一，否则为零。在概率为一的情形，对角尾部以权重 $a_i$ 独立抽取的是**整帧**，同一帧内的三位可以相关。可数种前缀输运后的满概率载集维数仍等于上述加权镜面律的维数。

要从同一方向的有限地址读出三个标号的长期精度，见[有限前缀的判据与整帧读者的存储界](appendix-j-s02-s01-klein64-lcm-prefix.md#klein64-lcm-prefix)。

## 三标号的联合余数频率 {#klein64-robin-joint-residues}

采用 [§30.12 的短控制字](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-three-label-short-control)。对奇数 $M$，可达状态为 $S=\{q: q_0+4q_1+7q_2\equiv3\pmod{\gcd(M,9)}\}$，控制字在任意两种相容状态间给出一条满分支。每次切分在 $S$ 上给出可逆仿射更新，故整帧映射保持单纯形不变律与 $S$ 上均匀概率的乘积。

Loning 用[整帧映射的有界失真论证](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#robin-long-zero-threshold)推出方向频率。对不变集中正测度的纤维，取有无穷多个平衡整帧前缀的柱密度点。有界失真将其中一列前缀映到同一个满测度终态纤维。再用短控制字给出的满分支，每个状态的纤维都为满测度。因此联合映射遍历。沿几乎每条根胞方向，各状态的访问频率为 $\gcd(M,9)/M^3$。乘积律也给出当前余数状态与未来几何后缀的独立性。

取 $M=9$，指定一个坐标为零剩下九种状态，指定两个剩下一种，三个同时为零无解。$81$ 种状态中恰有 $57,21,3$ 种各含零个、一个、两个零坐标。整除筛由此可在 $19/27$ 的深度认证全部三条射线。若 $n>5040$ 且 $9\nmid n$，则 $D(3n)\ge(13/12)D(n)$，其中 $D(n)=\sigma(n)/n$。令 $C=e^\gamma$、$y=\ln\ln n$、$y'=\ln\ln(3n)$，有 $y>21/10$、$y'-y<11/85$、$C>7/4$。由 Axler 不等式，
$$
\frac{D(n)}{Cy}
<\frac{12}{13}\left(1+\frac{11/85+0.1209/((7/4)(21/10)^2)}{21/10}\right)
<\frac{99}{100}.
$$
补零帧保留 $3$ 的赋值，所以这条射线上每个大于 $5040$ 的端点都满足 $R(n)>C\ln\ln n/100$。 [Axler 定理 1.1](https://doi.org/10.1017/S0004972717000624)

### 平方深度上的有号终端 {#klein64-robin-square-depth}

下列校准由 Loning 给出。 从根哨兵 $1$ 的第 $64$ 层开始。取 $W=64^{64}$，$b=\operatorname{bitlength}(2W)=386$，在乘积预算 $W$ 中预留 $S=2^{18}$。对每个奇素数 $p\le251$ 和每一项 $p^j\le2W$，以整数分数 $\lfloor b^3\ln(1+1/(p+\cdots+p^j))/\ln p\rfloor$ 排列可乘入的因子 $p$。按分数递减乘入，同分时按 $p$、$j$ 递增。遇见首项使乘积连同 $S$ 超过 $W$ 就停，该项为 $p=251,\ j=1$。将所得乘积连同 $S$ 逐次翻倍至 $(W/2,W]$，再翻一倍即进入根区间 $[W,2W)$。所得父址为
$$
q=2^{23}3^65^47^3(11\cdot13\cdot17\cdot19)^2\prod_{\substack{23\le p\le241\\p\ \mathrm{prime}}}p.
$$

八个半单位 $s_a=(1\pm i\pm j\pm k)/2$ 按符号顺序 $(+,-)$ 排列，记 $U_{8a+b}(x)=s_ax\bar s_b$。每一拍的新门左乘已有积。令 $G_h$ 为循环读下列门字的前 $h$ 拍所得门积，$G_0=I$。
~~~
21 41 28 52 55 47 50 58 27 42 54 7 51 4 25 45 34 33 10 25 42 48 47 44
~~~
逐步枚举整数矩阵 $4U_d$，每次相乘后除以 $4$ 保持同一标度，可核对 $0\le h<288$ 的有号矩阵 $H_h=U_0^{-h}G_h$ 两两不同。令 $P$ 为 $q$ 的首位哨兵 $1$ 之后 $64$ 个六十四进位的门积，同一乘法给出 $U_0^{-64}P=H_{199}$。在平方深度 $j^2$ 处令 $r=j\bmod576$，指定有号参考终端 $U_0^{j^2}H_{3\lfloor r/6\rfloor+(r\bmod3)}$。每个 $H_h$ 占两个相差三的余数位置。从 $j=8$ 起核对，实际补零门积 $U_0^{j^2-64}P$ 首次在 $j=397$ 匹配，下次在 $j=400$ 匹配。

对 $q$ 的各个四进位施加角标循环，得初始余数 $(0,29,16)$（模 $45$）。补零时三个余数各按 $w\mapsto64w+21e$ 更新，其中 $e=0,1,2$。经过 $k=397^2-64=157545$ 帧后余数为 $(0,2,16)$。所以两条伴标射线在首个匹配平方层就通过模 $45$ 筛。

写 $q=2^{23}m$，其中 $m$ 为奇数，置 $D=\prod_{p^\alpha\parallel m}(1+p^{-1}+\cdots+p^{-\alpha})$。在 $64^\ell q$ 处的余量为
$$
e^\gamma\ln(\ln q+\ell\ln64)-(2-2^{-23-6\ell})D .
$$
对 $\ell=0$ 与 $\ell=k$ 作 160 位向外取整的区间运算，两处余量分别严格落在 $(0.147710565,0.147710575)$ 和 $(14.051890665,14.051890675)$ 内，由此得到 §39.11 中的八位小数。

## 记录地址时怎样保留反馈帧 {#klein64-addresses-and-feedback-frame}

几何读者每拍需要一个有序地址，密度读者则要保留读完 $k\ge1$ 拍后的相干帧。设帧源可独立重备未知的归一化实 $8\times8$ 纯化 $B$。已读的地址可以决定下一拍的保留率 $c\in[0,1]$。从 $P_0=B$ 出发，每拍将前帧乘以其转置，再把乘积的非对角元乘以 $c$，得到该节点的帧 $P$。要求每个输入都有正成功率。给定输入、整批成功和已读地址，下一地址 $t$ 的条件概率须为 $P_t^2/\|P\|_F^2$，最后交付所走路径的纯帧 $P/\|P\|_F$。在深度 $j$ 上，只计对某些输入有正概率的历史。将其中用过的 $j$ 个保留率依次写下，写到第一个零为止，因为完全去相干后各拍只把对角元平方。用 $m_j$ 表示所得不同序列的个数。最小固定批次是 $n_{\min}=\sum_{j=1}^{k-1}2^j m_j+2^{k+1}m_k$。每个序列用 $2^j$ 份初始纯化制一帧，末层每个序列制两帧。等各组独立制备都成功后，按已读地址选择每拍要测的帧，并交付末组保留的另一帧，就达到此数。[J.3 的逐拍制备](appendix-j-s03-klein64-closed-frames.md#sec-klein64-closed-frames)

若各拍强度预定，则 $m_j=1$，故须 $L=3\cdot2^k-2$ 份。取只占两个对角槽的纯化，振幅正比于 $x,y>0$。第 $j$ 拍的振幅正比于 $x^{2^j},y^{2^j}$。把交付的末帧也测一次，整批成功且全部读数同在第一槽或同在第二槽的概率之比就是 $(x/y)^{2L}$。若至多用 $n$ 份，把两事件的概率乘以 $(x^2+y^2)^n$，得到两个 $2n$ 次齐次多项式 $f_0,f_1$。由 $y^{2L}f_0=x^{2L}f_1$，非零的 $f_0$ 须被 $x^{2L}$ 整除，故 $n\ge L$。两拍时，预定强度需 $10$ 份。若首拍保留部分相干，其地址可在两种不同的次拍强度之间作选择，则 $m_2=2$，须 $18$ 份。一般反馈树上，不同有效序列的帧范数平方两两互素，每个可达序列都给共同成功概率的多项式带来相应的次数下界。[固定强度的两槽推导](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7419786676) · [一般反馈树的证明](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7420232067)

备足最小批次，一次成功的机会有多大？以预定强度的两拍为例，三帧共用十份输入。记 $s_j=\|P_j\|_F^2$。在这个最小批次上，每台精确仪器的成功概率都是 $\gamma s_1s_2^2$，常数 $\gamma$ 与输入无关。单槽纯化 $B=E_{00}$ 给出 $s_1=s_2=1$。八槽平坦纯化 $B_0=I/\sqrt8$ 则给出 $s_1=1/8$、$s_2=1/8^3$，故它的成功率只有单槽的 $1/8^7$。[最小批次上的成功概率](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7423397791)

若可保存已成功的帧和读数，就能沿已走到的地址只重试当前制备，直至交付完整记录与末帧。设 $T$ 为总共调用初始纯化源的次数，要求在每个实输入上几乎必然交付。考虑 $B_0$ 附近的小对角扰动，第 $j$ 拍的振幅正比于各对角元的 $2^j$ 次方。沿单位切向将一槽调高、另一槽调低，读数分布的导数放大 $2^j$ 倍，Fisher 信息便放大 $4^j$ 倍。把 $k$ 个地址和末帧的一次读数相加，得到 $\mathbb E_{B_0}T\ge\sum_{j=1}^k4^j+4^k$。沿实际地址路径用先导测量选择滤波器，能在保留率只取 $0,1$ 时达到同一量级。因此在深度 $k$ 的二值反馈树上，最坏输入的最优期望调用数为 $\Theta(4^k)$。

当各拍可以任取保留率时，先看一个固定的地址前缀。去相干保迹，因此相邻两拍的迹可以配对。每对迹之比由一个平方和控制。

::: {.lemma #lem-klein64-spectral-trace-deficit title="迹差的平方和" lean="D5/S3/QuantumBounds/SpectralTracePrefix.matrix_deficit"}

设 $A$ 是 $d$ 阶实对称矩阵，按重数列出特征值 $\lambda_i$，且 $\lambda_r=1$。令 $M=(1+\sqrt d)/2$。则

$$M\operatorname{tr}(A^2)-\operatorname{tr} A=M\sum_{i\ne r}\left(\lambda_i-\frac{1}{2M}\right)^2.$$

从而 $\operatorname{tr}A\le M\operatorname{tr}(A^2)$，等号成立当且仅当每个 $i\ne r$ 都满足 $\lambda_i=1/(2M)$。

:::

::: {.lemma #lem-klein64-spectral-trace-prefix title="反馈前缀的迹乘积" lean="D5/S3/QuantumBounds/SpectralTracePrefix.matrix_prefix"}

设 $A_1,\ldots,A_j$ 为同阶 $d$ 的实对称矩阵，$j\ge1$。各矩阵的特征值均在 $[0,1]$ 内，且每个矩阵都有特征值 $1$。记 $t_i=\operatorname{tr} A_i$、$u_i=\operatorname{tr}(A_i^2)$。给定 $u_0>0$ 和实数 $\ell_i$，若 $\ell_i t_i=u_{i-1}$ 对 $1\le i\le j$ 成立，则

$$u_0\prod_{i=1}^j\ell_i^{-1}=t_j\prod_{i=1}^{j-1}\frac{t_i}{u_i}\le d\left(\frac{1+\sqrt d}{2}\right)^{j-1}.$$

:::

在反馈回路中取 $x_i=\|P_i\|_{\rm op}$、$A_i=P_i/x_i$（$i\ge1$）、$\ell_i=x_i/x_{i-1}^2$ 和 $u_0=\|B\|_F^2/x_0^2$。首拍保留的是 $BB^{\mathsf T}$ 的迹，所以这个取法也适用于非对称的 $B$。$j=1$ 时中间乘积为空，取值为 $1$。把这个前缀界代入复扰动与极化估计，再沿实际地址重试，便得到期望调用数的书面上界。

对一般实纯化，已证的最坏期望界为 $\Omega(4^k)$ 和 $O((2+4\sqrt2)^k)$，最优增长率仍开放。若行边缘 $BB^{\mathsf T}$ 在 $\mathbb F_2^3$ 的八个平移下不变，Walsh 基中的计算对任意保留率都给出 $O(4^k)$，且恒取 $c_i=1$ 即可达到这一最坏量级。[对角灵敏度与下界](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7423588634) · [一般实纯化的上界](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425509870) · [平移不变行边缘的上界](https://github.com/the-omega-institute/trureturing-books/issues/7381#issuecomment-7425452955)

## 允许无结论的三标号整除读者 {#klein64-heralded-divisibility}

在公开的整帧终点，读者可确证三个余数全非零、至少一个为零，或报出零余数的个数。每种任务都允许回答「无结论」，要求每个应当得到确证或计数的输入都有正成功率。固定奇模 $M\ge3$，置 $g=\gcd(M,9)$、$c=(1,4,7)$。以下按当前顶点偏移排列余数。

先构造所有测试共用的定长平移。固定起始标号时，每个算术子步按 $q\mapsto4q+a$ 更新，$a$ 为 $(3,3,3)$ 或 $(0,1,2)$ 的循环排列。较中央位改变一枚角位的三个差列有 Smith 不变量 $1,1,18$，由行列式及值为 $\pm1$ 的二阶子式即可核对。因此三列在奇模 $M$ 下生成 $c\cdot u\equiv0\pmod g$ 的整个核。取长度 $\ell=3\operatorname{ord}_M(4)$ 的纯中央块，更新模 $M$ 为恒等。只换块的末位，可平移一个差列。重复至多 $3(M-1)$ 块就能从任一相容起点到任一相容终点，空余长度用中央块填足。最后预留一个整帧让起始偏移为零的读者取算术 $000$。它在固定顺序下是保持相容类的可逆仿射映射，且末步复位顶点排列，故前面的平移只须指向这帧取逆的目标。于是所有 $c\cdot x\equiv3\pmod g$ 的前缀可在同一深度实现，而每个 $c\cdot w\equiv0\pmod g$ 决定一个共同长度 $L$ 的测试续写，其作用为 $x\mapsto64^L(x-w)$。齐次部分相同，任一终点余数为零恰当对应坐标相等。

### 三个余数全非零 {#klein64-heralded-all-nonzero}

第 $s$ 个子步后，将 $4^{-s}x_j\bmod M$ 写入第 $j$ 只比特的相位。逐步循环置换比特，并在各槽把相位指数增加 $4^{-(s+1)}$ 乘新槽的算术位，正好实现余数更新。终点投影到 $|-\rangle^{\otimes3}$，点击率是三个正弦平方的乘积。

对 $M>9$，按顺序列出两组各四个前缀 $x_{ef}=(0,9e,3+9f)$、$y_{ef}=(3,9e,9f)$，其中 $e,f\in\{0,1\}$。分别取 $w_{ef}=(-3,9(1-e),3+9(1-f))$、$w'_{ef}=(0,9(1-e),9(1-f))$。前缀满足相容条件，测试偏移满足齐次条件。对应配对的三项都不同，同组其余前缀至少有一项相同，第二组测试还与第一组每个前缀共享首项零。把每个续写与终点测量并成正效应，该效应消去此前各记忆态的支撑，却在对应态上有正期望。故每加入一个前缀，支撑之和至少增一维。三比特构造达到这里的八维下界。

### 至少一个余数为零 {#klein64-heralded-one-hit}

用三个 $M$ 维分块编码 $\sum_{j=0}^2|j,x_j\rangle/\sqrt3$。余数更新置换槽与各槽基态，保留三块振幅和相等的 $3M-2$ 维空间。终点投影到零余数的三个基向量并限制到该子空间。点击概率为零余数数目除以三。

令 $M>2g$，把标准代表分为 $A=\{0,\ldots,g-1\}$、$B=\{g,\ldots,2g-1\}$、$U=\{2g,\ldots,M-1\}$。每个槽 $j$ 与 $r\in U$ 取一个前缀与一个测试，使 $x_j=w_j=r$，其余两项在 $x$ 中取自 $A$、在 $w$ 中取自 $B$。两侧的同余条件均可凑足，因为 $c$ 的各系数在模 $g$ 下可逆。只有相配的前缀与测试有相等坐标。每个效应在本行支撑中有一个未被消去的向量，并消去其他各行的支撑。这些向量线性无关，给出 $3(M-2g)$ 维下界。

### 允许弃权的精确计数 {#klein64-heralded-hit-count}

若 $9\mid M$，可均匀随机漏掉一个初始槽，只存其余两个余数与漏槽位置。由模九同余恢复漏槽模九的值。该值非零时，另外两槽就给出完整计数。每个输入至少一槽模九非零，故 $3M^2$ 个状态给出至少 $1/3$ 的报数率。

取 $g=9$、$M>18$，沿用 $A,B,U$。为每对槽 $j<k$ 与每对 $(r,s)\in U^2$ 构造前缀和测试。两侧在 $j,k$ 处都放 $(r,s)$，再分别从 $A,B$ 补足第三项满足同余。对应的一对恰有两个相等坐标。不同配对只可能在一个槽相等，所以只有对应前缀可触发报数「二」。同一支撑论证给出 $3(M-18)^2$ 维下界。对 $M=\operatorname{odd}\operatorname{lcm}(1,\ldots,3157846)$，这些计数上下界的向上取整二进对数均为 $9\,111\,694$，确认至少一项为零的两个界则均给出 $4\,555\,848$。

## 保留精确的对角读数

以下手工推导固定实验资源。每次尝试最多取得 $n$ 份**原始态** $R$ 的独立拷贝，允许联合测量，并要求每个输入、每一拍的接受率都至少为同一常数 $a>0$。拒绝后可用新拷贝重新尝试。各拍独立使用随机数和制备，设备可读取拍号与保留率，跨拍不保存测量结果。比较的是各拍接受后输出的路径分布，用总变差 $\sup_A|\Pr(A)-\widetilde{\Pr}(A)|$ 衡量。

假设 $n\ge2$。给对角地址留出一条精确的读出通道很重要，因为即使相干已经消失，它们还会在以后每一拍出现。取 $b=(n+d-1)/(n-1)$，按 $1:b$ 随机选以下两个实验。

1. 分别测两份拷贝的计算基。两次同为 $i$ 就输出 $(i,i)$，其联合概率为 $p_i^2$。异址则拒绝。
2. 在 $n$ 份拷贝上取 $A_{ij}=\sum_{u=1}^n (|j\rangle\langle i|)_u$，下标 $u$ 表示只作用于第 $u$ 份。测量效应为 $E_{ij}=A_{ij}^*A_{ij}/[n(n+d-1)]$，余下效应归入拒绝。对角结果一律丢弃，异址结果以独立概率 $r_k^2$ 接受。

第二条通道确实定义了测量。将 $\sum_{ij}A_{ij}^*A_{ij}$ 展开，同份项合为 $ndI$，每一对有序的异份项给出一个交换两份寄存器的算子。每个交换算子至多为 $I$，故所有效应之和至多为 $I$。在乘积态上对固定 $(i,j)$ 取期望，同份项贡献 $np_i$，异份项贡献 $n(n-1)|R_{ij}|^2$。

两个实验合并并除去共同因子 $1/(1+b)$，接受权重恰为

$$
w_{ii}=p_i^2,\qquad
w_{ij}=r_k^2\left(|R_{ij}|^2+\frac{p_i}{n-1}\right)\quad(i\ne j).
$$

因此每次尝试至少以 $1/[d(1+b)]$ 的概率成功。若要求更高的固定门槛 $a<1$，可把独立尝试分为每组 $m$ 次，输出组内第一次成功，仅在全组失败时拒绝。因 $1+b\le d+2$，选择 $m$ 使 $1-(1-1/[d(d+2)])^m\ge a$ 即可。每组预算增为 $mn$，接受后的选胞律相同。

### 九个探针有误差时的母胞读数 {#sec-klein64-noisy-parent-probes}

固定一个完全正保迹细分信道 $\Phi$，输入维数 $d=8$，每个母标签有 $h=2$ 个子标签。把输出按母标签写成 $h\times h$ 块 $Y_{ab}(R)$。理想母胞律为 $q_{ab}(R)=|R_{ab}|^2/\operatorname{tr}(R^2)$，实测模型的母胞律为 $\|Y_{ab}(R)\|_F^2/\operatorname{tr}(\Phi(R)^2)$。记二者的总变差为 $E_\Phi(R)$。给定误差预算 $e_B,e_U$，在所有满足八个基态误差至多 $e_B$、等幅纯态误差至多 $e_U$ 的信道及一切输入态上，取 $E_\Phi(R)$ 的上确界。下面的手工推导说明，当两预算趋零，这个上确界为 $\Theta_{d,h}(\sqrt{e_B}+e_U)$。这些预算约束的是分布本身的总变差。

**基态读数控制哪些项？** 令 $B_{ai}$ 的第 $\alpha$ 列为第 $\alpha$ 个 Kraus 算子把输入 $i$ 送到输出母标签 $a$ 的子空间振幅。则 $Y_{ab}(R)=\sum_{ij}R_{ij}B_{ai}B_{bj}^*$。写 $D_i=B_{ii}$、$G_i=D_i^*D_i$。保迹性给出 $\sum_a\|B_{ai}\|_F^2=1$。在第 $i$ 个基态上，理想分布集中于 $(i,i)$，其余块的平方范数之和至多 $e_B\operatorname{tr}(\Phi(|i\rangle\langle i|)^2)\le e_B$。故对 $a\ne i$ 有 $\|B_{ai}D_i^*\|_F\le\sqrt{e_B}$，以及 $\|B_{ai}B_{ai}^*\|_F\le\sqrt{e_B}$。后者与秩至多为 $h$ 给出 $\|B_{ai}\|_F\le s=(he_B)^{1/4}$。以下取 $s\le1$。

**等幅读数如何补上交叉项？** 记等幅态为 $U=|+\rangle\langle+|$，$p=\operatorname{tr}(\Phi(U)^2)$，$X_a=\sum_i B_{ai}$，$H_a=X_a^*X_a$。输出块是 $X_aX_b^*/d$。逐个母胞的概率偏差至多 $e_U$，故 $|\operatorname{tr}(H_aH_b)-p|\le d^2e_U$，从而 $\|H_a-H_b\|_F\le2d\sqrt{e_U}$。由 $\|X_a-D_a\|_F\le(d-1)s$ 得 $\|H_a-G_a\|_F\le2(d-1)s+(d-1)^2s^2$。因此

$$
 M=\max_{a,b}\|G_a-G_b\|_F\le C_d s+2d\sqrt{e_U}.
$$

对任意输入，把 $Y_{ab}=R_{ab}D_aD_b^*+Z$。因 $\sum_{ij}|R_{ij}|\le d$ 且余项每项至少有一个错位因子，$\|Z\|_F\le ds$。对于仅左侧错位的 $F=B_{ai}$，$i\ne a$，与主项的 Frobenius 内积为 $\operatorname{tr}(G_bD_a^*F)$。将 $G_b$ 换成 $G_i$ 的代价至多 $Ms$。换过后用迹的循环性写成 $\operatorname{tr}((FD_i^*)(D_iD_a^*))$，其绝对值至多 $\sqrt{e_B}$。右侧错位由取伴随得到同一界，两侧错位时乘积范数至多 $s^2$。用 $sM\le C_d(s^2+e_U)$ 展开平方范数，即得对各块一致的估计

$$
 \left|\|Y_{ab}(R)\|_F^2-|R_{ab}|^2\operatorname{tr}(G_aG_b)\right|
 \le C_d(s^2+e_U).
$$

将此式用于等幅态，并用其逐胞概率界，得 $|\operatorname{tr}(G_aG_b)-p|\le C'_d(s^2+e_U)$。所以对任意态，实际未归一化的块权重与 $p|R_{ab}|^2$ 相差至多 $C''_d(s^2+e_U)$。对两个非负向量归一化，其总变差至多为未归一化的 $\ell^1$ 差除以第一个向量的总和。本处该总和是输出纯度，至少为 $1/(dh)$。对 $d^2$ 个块求和即得所述上界。

**两种误差分别能达到什么量级？** 令 $|-\rangle=(|0\rangle-|1\rangle)/\sqrt2$，以 $W_t=\exp(it|-\rangle\langle-|)$ 共轭并附加纯子态。等幅态完全不变，最大基态误差是 $1-\cos^4(t/2)$。输入 $(|0\rangle+i|1\rangle)/\sqrt2$ 时，纯态的平方模地址律在行上的边缘分布就是基底布居。第零行事件的概率差绝对值为 $|\sin t|/2$。小 $t$ 时它与基态误差的平方根同阶。另一方面，取 $(1-\lambda)R+\lambda\operatorname{diag}(R)$ 再附加纯子态。所有基态读数完全精确，$\lambda$ 从零增至一时，等幅态误差连续地从零走到 $1-1/d$。所以对每个足够小的 $e_U$ 都能使该态的误差恰为 $e_U$。在满足同一对预算的信道中分别取这两组例子，取两条下界的较大者，即得与上界同阶的下界。[双误差的推导与数值见证](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7421108132) · [九设置误差界的形式化请求](https://github.com/the-omega-institute/trureturing-requests/issues/1479)

**实验需要多少次信道调用？** 预先选定独立制备的九种探针，每次取得一份 $16$ 维量子输出。区分全部母胞读数精确与某个输入误差至少为 $\delta$，当 $0<\delta$ 足够小、两类错判概率各至多 $0<\alpha\le1/4$ 时，所需调用数的量级是 $\delta^{-2}\log(1/\alpha)$。对九个输出分别测量四比特 Pauli 基，由样本均值重建矩阵并作 Frobenius 最近密度矩阵投影。Pauli 系数个数固定，由 Hoeffding 不等式与联合界，用常数倍的上述次数，就能以概率至少 $1-\alpha$ 把九个 Frobenius 误差都控制在 $c\delta$ 以内。对任一输出 $\sigma$ 写 $V=\sigma/\|\sigma\|_F$，因 $\|\sigma\|_F\ge1/\sqrt{16}$，归一化映射是 $2\sqrt{16}$-Lipschitz 的。对基态 $i$，将 $V$ 的 $(i,i)$ 块置零后的范数就是 $\sqrt{E_\Phi(|i\rangle\langle i|)}$。等幅态的误差也有同一 Lipschitz 常数，因为两个单位矩阵向量的块平方范数分布的总变差至多为它们的 Frobenius 距离。取足够小的 $c$，用上界中的常数 $C$，便能以阈值 $\delta/(2C)$ 对估计的 $\sqrt{e_B}+e_U$ 作出判别。[Pauli 测量与投影最小二乘层析](https://arxiv.org/abs/1809.11162)

为证此数量级必要，比较恒等信道附加纯子态与上面的 $W_t$ 旋转附加同一子态。取 $|\sin t|/2=\delta$ 且 $t=O(\delta)$。在每个允许的探针上，两种纯输出的重叠模至少为 $\cos(t/2)$。对任意预定的 $N$ 次乘积输入，两种联合输出的迹距离至多 $\sqrt{1-\cos^{2N}(t/2)}$。最终即使允许集体测量，两种错判各至多 $\alpha$ 仍要求迹距离至少为 $1-2\alpha$。于是 $N\ge\log(1/[4\alpha(1-\alpha)])/[-2\log\cos(t/2)]$，给出同阶下界。

**第八个基态为何值得另测？** 在完全精确的概率下，只取七个基态和一个等幅态，八种预定纯态设置就已足够。若这七个基态完全准确，而等幅态的母胞分布误差至多为 $e$，这组特定设置能保证的最坏全态误差为 $\Theta(e^{1/4})$。上面的九设置估计说明，补测第八个基态且它也完全准确时，最坏误差降至 $\Theta(e)$。两处比较的都是母胞分布的总变差。

设 $m$ 是省略的标签，把 Stinespring 等距嵌入的子槽与环境联合振幅写成矩阵，用 Frobenius 范数度量。七个精确基态只能留在各自的母标签，于是 $V|i\rangle=|i\rangle u_i$（$i\ne m$），而 $V|m\rangle=\sum_a|a\rangle w_a$。有 $\|u_i\|_F=1$ 和 $\langle u_i,w_i\rangle_F=0$。等幅输入的各行振幅略去 $1/\sqrt d$ 后为 $X_i=u_i+w_i$、$X_m=w_m$。沿用 $H_a=X_a^*X_a$，上面的逐胞估计给出 $\|H_a-H_b\|_F\le2d\sqrt e$。差矩阵的秩至多为 $2h$，且 $\sum_a\operatorname{tr}(H_a)=d$。对每个已测标签，将其迹与平均迹比较，就有 $\|w_i\|_F^2=\operatorname{tr}(H_i)-1\le2d\sqrt{2he}$。在 $e=0$ 时漏测的基态也必留在母标签 $m$，原九态精确判据遂适用。

对一般输入，用 $R_{ab}X_aX_b^*$ 近似输出块 $Y_{ab}(R)$。唯一可能错位的输入是 $m$，每个错位因子 $w_i$ 的范数均为 $O_{d,h}(e^{1/4})$。主对角振幅与 $X_a$ 也至多相差同一量，且 $\sum_{ij}|R_{ij}|\le d$。因此块的范数误差及其平方范数误差均为 $O_{d,h}(e^{1/4})$。等幅读数又给出 $|\|X_aX_b^*\|_F^2-p|\le d^2e$，其中 $p$ 是等幅输出的纯度。用输出纯度下界 $1/(dh)$ 归一化，即得四次根上界。

精确检验所需的八种设置也是最少的。少于八个预定纯态都包含在某个非零真子空间 $S$ 中。按 $S\oplus S^\perp$ 捏合并附固定纯子态，保持所有这些探针，却将跨两个子空间的叠加纯态送成混态。在全态都精确的受控幺正表示中，若子态恒为同一纯态，每个受控幺正只能在占用的子射线之间引入相位，母态因而按对角幺正共轭并保持纯度。这就排除了较少设置的可能。[精确最小性推导](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7421583728)

下面的等距嵌入说明四次根确实能达到。以 $m=7$，把实二向量 $x$ 表示为子槽与环境的联合向量 $x_1|00\rangle+x_2|11\rangle$。取 $H=\operatorname{diag}(4/5,1/5)$、$K=\operatorname{diag}(-1/3,4/3)$，故 $\operatorname{tr}(HK)=0$ 且 $\operatorname{tr}K=1$。令 $s_0=1$、$s_m=-1$，其余 $s_a=0$。对小 $t>0$，令 $x_a$ 的分量为 $H+s_at^2K$ 对角元的正平方根。取 $n_0=(-x_{0,2},x_{0,1})$，$f=(t^2x_0+tn_0)/(1+t^2)$。因 $\|x_0\|^2=1+t^2$，有 $\|f\|^2=x_0\cdot f=t^2$。将 $|0\rangle$ 送到 $|0\rangle(x_0-f)$，将 $|m\rangle$ 送到 $|0\rangle f+|m\rangle x_m$，其余 $|i\rangle$ 送到 $|i\rangle x_i$。这些像两两正交、范数为一。丢弃环境后，七个基态的母胞分布完全精确。

等幅输入的行 Gram 矩阵为 $H+s_at^2K$。因 $\sum_a s_a=0$，归一化母胞概率恰为 $[\,\operatorname{tr}(H^2)+s_as_bt^4\operatorname{tr}(K^2)\,]/[d^2\operatorname{tr}(H^2)]$。只有四格偏离均匀律，总变差为 $e=25t^4/288$。将等幅输入的第 $m$ 个相位反转，理想母胞律仍均匀。第零行的振幅变为 $x_0-2f$，故其 Gram 矩阵在 $t=0$ 处的导数为 $D=\operatorname{diag}(8/5,-8/5)$，其余行的一阶导数为零。写 $L=\operatorname{tr}(HD)=24/25$，$h_0=\operatorname{tr}(H^2)=17/25$。第零行概率的分子 $\sum_b\operatorname{tr}(H_0H_b)$ 与总归一化分母在零点的导数分别为 $(d+1)L$ 和 $2dL$。该行概率与 $1/d$ 的差为 $(21/136)t+O(t^2)$，单独这一行事件就给出匹配的下界。[精确见证与独立核对](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7421908041)

**用这八种输入读出完整量子输出，需要多少次调用？** 仍区分全态精确与某态误差至少 $\delta$，预先独立制备这八种输入，反复使用同一无记忆信道。两类错判各至多 $\alpha\le1/4$ 时，对充分小的 $\delta>0$，所需调用数为 $\Theta(\delta^{-4}\log(1/\alpha))$。实验可直接测量输出的母标签布居。记 $p$ 为七个基态中测到错误母标签的最大普通概率，$u$ 为等幅输入上各母标签布居与 $1/d$ 的最大差的绝对值，$q$ 为此输入的母胞平方模读数总变差。全态精确时三者均为零。

沿用行振幅 $B_{ai}$，每个已测输入 $i$ 有 $\sum_{a\ne i}\|B_{ai}\|_F^2\le p$。对已测行 $i$，写 $D_i=B_{ii}$、$w_i=B_{im}$、$F_i=\sum_{j\ne i,m}B_{ij}$，则 $\|D_i\|_F^2\ge1-p$ 且 $\|F_i\|_F\le(d-2)\sqrt p$。输入列 $i,m$ 正交，将其余行的内积用柯西–施瓦茨估计，得 $|\langle D_i,w_i\rangle_F|\le\sqrt p$。展开 $\|D_i+w_i+F_i\|_F^2=d\Pr(i\mid+)$，得 $\|w_i\|_F^2\le du+p+C_d\sqrt p$。因此每个错位因子的范数均至多 $C_d(p^{1/4}+\sqrt u)$。用前述块近似与等幅态逐胞误差界再归一化，得到全态误差至多 $C_{d,h}(p^{1/4}+\sqrt u+q)$。

对七个基态分别测母标签，见到一次错标即拒绝。若 $p>c\delta^4$，每个设置取 $O(\delta^{-4}\log(1/\alpha))$ 次调用就可将漏检概率压到 $\alpha/2$。对等幅输入用前述 Pauli 层析把 Frobenius 误差控制在 $c'\delta^2$ 以内，失败概率至多 $\alpha/2$。布居是输出的线性函数，平方模读数有上面的 Lipschitz 界，因此可将 $u,q$ 的估计与常数倍 $\delta^2$ 的阈值比较。适当选择小常数，使通过时 $p^{1/4}+\sqrt u+q<\delta/C_{d,h}$，即得上界。

**随精度重选至多八种纯态，能否赶上九设置？** 每档 $\delta$ 均可预先重选列表，随后独立制备各个探针，最终允许集体测量。下面对所有列表给出一致的 $\Omega_d(\delta^{-3}\log(1/\alpha))$ 调用数下界。下文的七个基态与一个随精度倾斜的探针达到三次方下界。九设置仍是达到二次精度指数的最小数目。

若探针张成真子空间，前述捏合给出完全相同的探针输出。其全态误差在子空间的选择上有一致正下界：固定非平凡秩的正交投影构成紧集，归一化读数的分母有一致正下界，故全态误差是投影的连续函数。它在每个投影上为正，且非平凡秩只有有限种。空列表可任选一个这样的投影。其余情形取列表中的 $d=8$ 个独立单位向量 $v_i$。沿其余向量向 $v_i$ 作投影，再除以算子范数，写成 $L_i=v_i u_i^*$，其中 $u_i$ 是单位向量、$\operatorname{tr}(L_i)>0$，每个探针都是每个 $L_i$ 的实特征向量。记 $m=\max_{i,a\ne b}|(L_i)_{ab}|$。下文 $m$ 衡量投影偏离计算坐标轴的程度。

若 $m$ 小，选 $a$ 使 $|(v_i)_a|\ge1/\sqrt d$，则其余 $|(u_i)_b|\le\sqrt d\,m$，所以 $|(u_i)_a|\ge1/2$，继而其余 $|(v_i)_b|\le2m$。因迹为实数，第 $a$ 个对角元的虚部绝对值至多为其余对角元绝对值之和，即 $O_d(m^2)$。每个 $L_i$ 因此距实对角矩阵 $\operatorname{Re}\operatorname{diag}(L_i)$ 至多 $C_dm$，增大常数即可覆盖所有 $m$。若 $m=0$，计算基捏合对探针完全不可见。

用同一组分支做两种实验。先保留子标签，选达到 $m$ 的 $L=L_i$。取 $\lambda=(2/3,1/3)$、$k=(1,-2)$，定义

$$
 J_s=e^{ik_stL},\qquad B=\Bigl(\sum_s\lambda_sJ_s^*J_s\Bigr)^{-1/2},
 \qquad \Phi_t(R)=\sum_s\lambda_sJ_sBRBJ_s^*\otimes |s\rangle\langle s|.
$$

该信道保迹，$\Phi_0(R)=R\otimes\operatorname{diag}(\lambda)$ 精确。把 $L$ 换成实对角 $D=\operatorname{Re}\operatorname{diag}(L)$ 时，各 $J_s$ 均为对角幺正，故 $B=I$，各时刻的母胞律均精确。一般地，在一致的小区间 $|t|\le t_0$ 内有 $\|B-I\|\le C_dm t^2$。事实上 $\sum_s\lambda_sJ_s^*J_s$ 在 $t=0$ 取 $I$，其一阶导数因 $\sum_s\lambda_s k_s=0$ 消失。二阶导数由指数级数在有界矩阵集上对 $L$ 一致 Lipschitz。在 $D$ 处二阶导数恒为零，故比较后积分两次，再在 $I$ 附近取逆平方根即得估计。若探针满足 $Lv=\ell v$，在每支的净化环境去除相位 $e^{ik_st\ell}$，输出净化与精确净化相距至多 $C_dm t^2$，根保真度至少为 $1-C_dm^2t^4$。

量化这种扰动在其他输入上的行误差。对纯态 $\psi$ 写 $p_a=|\psi_a|^2$、$g_a=-2\operatorname{Im}(\bar\psi_a(L\psi)_a)$ 及 $z_a=g_a-p_a\sum_b g_b$。因为 $B'(0)=0$，去除标签权重后的布居为 $p_a+k_stg_a+O_d(t^2)$。将各支的布居乘积按 $\lambda_s^2$ 加权，再除以总权重，得第 $a$ 行概率导数为 $(2/5)z_a$，其中 $2/5=\sum_s\lambda_s^2k_s/\sum_s\lambda_s^2$。量 $P(L)=\max_{a,\psi}|z_a|$ 是矩阵实向量空间上的半范数。若它为零，取 $\psi_a=\rho$、$\psi_b=e^{i\varphi}\sqrt{1-\rho^2}$，令正 $\rho$ 趋零，则 $z_a/\rho\to-2\operatorname{Im}(L_{ab}e^{i\varphi})$。取遍相位便知每个非对角元为零。在商空间上用有限维范数等价性，遂有 $P(L)\ge c_d m$。行概率的二阶 $t$ 导数对 $\|L\|\le1$ 一致 Lipschitz 于 $L$，因为矩阵指数、$I$ 附近的逆平方根与纯度至少 $1/(2d)$ 的归一化均在此处光滑有界。与实对角 $D$ 的精确概率作比较，泰勒余项至多为 $C_dm t^2$。故取 $t_0$ 充分小时，全态误差至少为 $c'_dm t$。

当 $m\ge C_d\delta$，取 $t=\delta/(c'_dm)$。每个探针的净化重叠至少为 $1-C_d\delta^4/m^2$，故调用数至少为常数倍的 $m^2\delta^{-4}\log(1/\alpha)$。这同时给出每张非退化固定列表的四次方下界。

再丢弃 $\Phi_t$ 的子标签，附上固定的纯子态。作为对照，精确设备给原样输入附上同一子态。丢弃标签只会提高根保真度，因此每个已选探针的根保真度仍至少为 $1-C_dm^2t^4$。为寻找误差大的输入，取前面给 $L$ 选出的坐标 $a$。当 $m$ 充分小时，$L=vu^*$ 的两个单位向量在轴外的分量均为 $O_d(m)$。对角元 $v_a\bar u_a$ 的模为 $1-O_d(m^2)$，虚部是 $O_d(m^2)$，而 $\operatorname{tr}L>0$ 保证其实部为正。因此 $\|L-E_{aa}\|\le C_dm$，其中 $E_{aa}$ 投影到第 $a$ 个坐标。

任取 $b\ne a$，输入 $(|a\rangle+|b\rangle)/\sqrt2$。在 $L=E_{aa}$ 处，非对角相干元乘上 $\phi=\sum_s\lambda_s e^{ik_st}$。对角母胞的总概率从 $1/2$ 升至 $1/(1+|\phi|^2)$。因 $1-|\phi|^2=(4/9)(1-\cos 3t)$，增量为 $t^2/2+O(t^4)$。对每个 $L$，丢弃标签后的信道在零点的一阶导数都因 $\sum_s\lambda_s k_s=0$ 消失。由上述有界导数估计，归一化对角概率的二阶导数对 $L$ 一致 Lipschitz。积分两次，与坐标投影处的计算相差至多 $C_dm t^2$。固定充分小的 $m_*>0$，当 $m\le m_*$ 时取 $t$ 为 $\sqrt\delta$ 的适当常数倍，即得到至少 $\delta$ 的误差。这种设备需要 $\Omega_d(\delta^{-2}m^{-2}\log(1/\alpha))$ 次调用。

在 $C_d\delta\le m\le m_*$ 区间，两种下界的几何平均给出 $\Omega_d(\delta^{-3}\log(1/\alpha))$。对 $0<m<C_d\delta$，只用丢弃标签的下界即可。对 $m>m_*$，只用保留标签的下界即可。[三次方下界的推导](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7425516461)

::: {.theorem #thm-klein64-sharp-eight-probe-redesign title="八种重设计探针的最优校准代价" status="written-proof" proof="pf-klein64-sharp-eight-probe-redesign" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.2, Sharp calibration cost with eight redesigned probes" request="https://github.com/the-omega-institute/trureturing-requests/issues/1494"}
固定八维系统、二维子槽和同一无记忆信道。每档精度 $\delta$ 可事先重选至多八种系统纯态，每次独立制备并取得完整量子输出。在全态母胞读数精确与某个输入的总变差误差至少为 $\delta$ 之间作判别。对充分小的 $\delta>0$ 及 $0<\alpha\le1/4$，使两类错判各至多 $\alpha$ 所需的最少调用数为 $\Theta_d(\delta^{-3}\log(1/\alpha))$。
:::

::: {.proof #pf-klein64-sharp-eight-probe-redesign}
前述两个扰动已经给出对设置表一致的三次方下界。为达到它，置 $d=8$，保留 $d-1$ 个基态 $|i\rangle$，最后一种输入取 $w=r\sum_{i<d}|i\rangle+s|d\rangle$，其中 $s=\sqrt{1-(d-1)r^2}\ge1/2$。本段基底编号从 $1$ 到 $d$。记 $d_B$ 为 Bures 距离，其平方等于 $2-2\|\sqrt\rho\sqrt\sigma\|_1$。若在八个输入上均与同一母胞读数精确的信道相距至多 $e$（以完整输出的 $d_B$ 衡量），我们先证全态误差至多 $C_d(e+\sqrt{er}+e/r)$。

把比较的精确信道写成受控幺正形式 $R\mapsto U(R\otimes\tau)U^*$。对两个设备的输出都施以 $U^*$，每块的 Frobenius 范数保持。固定待测信道的一个 Stinespring 等距嵌入 $V$，将其环境补到足够大。由净化重叠表征，可在同一环境中分别选取 $\tau$ 的单位净化 $a_i,a$，满足 $\|V|i\rangle-|i\rangle a_i\|\le e$ 和 $\|Vw-wa\|\le e$。由等距性 $\langle V e_i,Vw\rangle=r$，故 $|r-r\langle a_i,a\rangle|\le2e$，于是 $\|a_i-a\|\le2\sqrt{e/r}$。设 $a_d=a$，以 $W|i\rangle=|i\rangle a_i$ 定义等距嵌入。在表达式 $V|d\rangle=(Vw-r\sum_{i<d}V|i\rangle)/s$ 中代入上述误差，有 $\|(V-W)|d\rangle\|\le[e+(d-1)re+2(d-1)\sqrt{er}]/s$。因维数固定，$\|V-W\|\le C_d(e+\sqrt{er})$。作用到密度矩阵再取部分迹，输出的迹范数差至多为 $2\|V-W\|$。归一化的平方块读数对输出是 Lipschitz 的，因为纯度至少为 $1/(2d)$。

把 $a_i$ 写成子槽乘环境的矩阵 $A_i$。有 $A_iA_i^*=\tau$，故 $G_i=A_i^*A_i$ 都满足 $\operatorname{tr}(G_i^2)=\operatorname{tr}(\tau^2)$。又有 $\|G_i-G_j\|_F\le C\sqrt{e/r}$。$W$ 的 $(i,j)$ 块的平方权重为 $|R_{ij}|^2\operatorname{tr}(G_iG_j)$。恒等式

$$
 \operatorname{tr}(\tau^2)-\operatorname{tr}(G_iG_j)=\tfrac12\|G_i-G_j\|_F^2
$$

把权重误差降至 $O(e/r)|R_{ij}|^2$。归一化并加上用 $W$ 替换 $V$ 的误差即得所要的界。取 $r=\sqrt\delta$ 和 $e=c_d\delta^{3/2}$，其中 $c_d$ 足够小，便使全态误差严格小于 $\delta$。

为核算调用数，先证固定维数 $D$ 下，$n$ 份相同态的估计可在全体密度矩阵上一致达到 $\mathbb E\,d_B^2(\rho,\widehat\rho)\le C_D/(n+1)$。按 $D$ 归纳，$D=1$ 时显然，有限个小 $n$ 用距离的直径界。用约半数拷贝分别测固定 Hermitian 基，对系数反演后投影到最近密度矩阵，得 $H$ 满足 $\mathbb E\|\rho-H\|_F^2\le C_D/n$。若 $\lambda_{\min}(H)\ge1/(2D)$，输出 $H$。除概率 $O_D(1/n)$ 的 $\|\rho-H\|_F\ge1/(4D)$ 事件外，两谱都有固定正下界，平方根在该区域为 Lipschitz，且 $d_B(\rho,H)\le\|\sqrt\rho-\sqrt H\|_F$。故此分支的风险贡献为 $O_D(1/n)$。

否则 $H$ 的最大特征值至少为 $1/D$，存在宽度 $\gamma\ge1/[2D(D-1)]$ 的相邻谱隙。令 $P$ 投影到该隙上方。除概率 $O_D(1/n)$ 的事件外，$\|\rho-H\|_F<\gamma/4$。谱投影扰动界表明，$\rho$ 的相同维数顶端谱投影与 $P$ 的算子范数差为 $O_D(\|\rho-H\|_F)$。按主角逐平面旋转得到幺正 $T$，将前者送到 $P$，且 $\|T-I\|$ 也满足该界。$T\rho T^*$ 已与 $P$ 交换。由净化、捏合的收缩性及三角不等式，$d_B(\rho,\operatorname{pinch}_P\rho)\le2\|T-I\|$。坏事件用直径界即可。

用余下 $m$ 份测二分投影 $\{P,I-P\}$。条件于先导记录，各块概率为 $p_j$、计数 $n_j$，其条件态可用各自的 $n_j$ 份拷贝递归估计，空计数时任选态。先以真权重 $p_j$ 拼合估计，正交块的平方 Bures 误差按 $p_j$ 加权求和。二项式恒等式给出 $p_j\mathbb E[1/(n_j+1)]\le1/(m+1)$。再把权重换为 $n_j/m$，额外的平方距离为 $\sum_j(\sqrt{p_j}-\sqrt{n_j/m})^2$，其期望至多 $2/m$，这由正质量项上 $(\sqrt p-\sqrt q)^2\le(p-q)^2/p$ 可得。三角不等式的平方完成归纳，零特征值也已包括在内。

对八种输出分别用 $O_d(e^{-2})$ 份拷贝，Markov 不等式与联合界使它们的 Bures 估计误差同时至多 $e/3$ 的概率至少为 $3/4$。在同一个精确信道参数族上拟合全部八个估计，若存在共同参数使最大距离至多 $e/3$ 就接受。该参数族紧，极小值存在。在好事件上精确设备通过。若另有输入误差至少 $\delta$，通过将意味着待测输出与某一共同精确设备处处相距至多 $2e/3$，与上面的稳定界矛盾。独立重复并取多数，$O(\log(1/\alpha))$ 批即可把两类错判各降至 $\alpha$。因 $e^{-2}=O_d(\delta^{-3})$，得到匹配的上界。[推导与独立核对](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7425692245)
:::

七个基态加等幅态的导数实例也可用同一公式核算：先取未归一化的投影 $L=(\sum_a|a\rangle)\langle7|$，给等幅输入的标签 $7$ 乘相位 $i$，有 $g_a=-2/d$（$a\ne7$）、$g_7=0$，行 $7$ 概率的导数为 $7/80$。[固定列表的推导](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7423500378) · [允许重选列表的一致下界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7423971945)

### 保留参考寄存器时，一种探针够不够？ {#sec-klein64-reference-probe}

若能在测量时保留参考寄存器，每次都可制备同一已知的系统与参考联合纯态。信道只作用于八维系统。设系统边缘态的最小特征值为 $\eta$，也就是最小施密特权重（施密特系数的平方）。实验要判别所有母胞概率都正确的信道，以及在某个输入上母胞总变差误差至少为 $\delta$ 的信道。各次独立制备，允许对所有输出做联合测量。对充分小的 $\delta>0$ 及 $0<\alpha\le1/4$，若 $\eta>0$，使两侧误判概率都至多为 $\alpha$ 的最少信道使用次数满足

$$
N=\Theta\!\left(\frac{\log(1/\alpha)}{\eta\,\delta^2}\right).
$$

常数对所有探针一致。若 $\eta=0$，存在两种给出完全相同探针输出的信道，却能在其余输入上产生固定正误差。故用一种纯态设置完成这项校准恰需满施密特秩。八维最大纠缠探针有 $\eta=1/8$。满秩探针携带整个信道信息的性质也用于辅助过程层析。[D’Ariano 与 Lo Presti 的过程层析](https://arxiv.org/abs/quant-ph/0211133)

**充分预算。** 记 $d=8$、子槽维数 $h=2$。在已知的施密特基中，对参考寄存器施加对角过滤算子，沿第 $i$ 个分量的振幅乘以 $\sqrt{\eta/\lambda_i}$，其中 $\lambda_i$ 为相应权重。参考边缘态由保迹性保持，每次成功概率恰为 $d\eta$。成功的输出等于向信道输入最大纠缠态所得的归一化 Choi 态 $J$，用已知基来表示。给定成功次数，对应的输出相互独立。二项分布的尾界表明，上式的次数取足够大的常数倍，就可以错误概率至多 $\alpha/3$ 收到足够的成功样本。用固定维数的 Pauli 层析，可使 Choi 态的 Frobenius 估计误差为足够小的常数倍 $\delta$，失败概率也至多 $\alpha/3$。[局部纠缠浓缩](https://arxiv.org/abs/quant-ph/9511030) · [投影最小二乘层析](https://arxiv.org/abs/1809.11162)

用输入 $R$ 的转置与 $J-J'$ 在输入指标上收缩，得到两种输出之差，其 Frobenius 范数至多为 $d\|J-J'\|_F$，因为 $\|R\|_F\le1$。每个输出 $\sigma$ 都有 $\|\sigma\|_F\ge1/\sqrt{dh}$。两归一化矩阵 $\sigma/\|\sigma\|_F$ 的距离控制其块平方概率的总变差，故读数差至多为 $2d\sqrt{dh}\|J-J'\|_F$。若某输入上的误差达到 $\delta$，该信道的 Choi 态到全域合法 Choi 态的紧集至少相距 $\delta/(2d\sqrt{dh})$。按估计态到此集合的距离作阈值判别即可。

**必要预算。** 取最小权重的一个系统本征投影 $P=vv^*$，其中 $\|v\|=1$。设两个子位标签的权重为 $u=(2/3,1/3)$，相应系数为 $k=(1,-2)$。比较合法信道 $\Phi_0(R)=R\otimes\operatorname{diag}(u)$ 与

$$
B=(I+2t^2P)^{-1/2},\qquad
A_s=\sqrt{u_s}(I+k_stP)B,\qquad
\Phi_t(R)=\sum_s A_s R A_s^*\otimes |s\rangle\langle s|.
$$

等式 $\sum_s u_s k_s=0$ 和 $\sum_s u_s k_s^2=2$ 保证 $\sum_s A_s^*A_s=I$。将子位标签同时复制到环境可得两种探针输出的一对纯化，其内积为 $\gamma=1-\eta+\eta/\sqrt{1+2t^2}$。因此 $N$ 次输出之间的迹距离至多为 $\sqrt{1-\gamma^{2N}}$。当 $\eta=0$ 时，两种输出对任意次数都一样。

为核对 $\Phi_t$ 在其他输入上产生多大偏差，取纯态 $\psi$，令 $p_a=|\psi_a|^2$、$g_a=2\operatorname{Re}(\overline{\psi_a}(P\psi)_a)$。由各标签上单行的平方权重求和并归一化，第 $a$ 行概率在 $t=0$ 的导数是 $(2/5)(g_a-p_a\sum_b g_b)$。若括号对所有输入和行均为零，取仅在 $a,b$ 两坐标非零的向量，令 $|\psi_a|$ 趋零并改变另一坐标的相位，可知 $P_{ab}=0$。再取两坐标等幅的向量，可知所有对角元相等，这与八维空间中 $P$ 的秩为一矛盾。秩一投影组成紧集，输出纯度有统一正下界，所以最大一阶偏差有统一正下界，泰勒余项一致为 $O(t^2)$。取 $t$ 为 $\delta$ 的适当常数倍，就有一行的偏差至少为 $\delta$。两侧误判至多 $\alpha$ 需要迹距离至少为 $1-2\alpha$，将上面的 $\gamma$ 代入即得次数下界。

**参考寄存器的施密特秩能省去几种制备？** 设每种已知联合纯态的施密特秩至多为 $1\le r\le8$。每次按预定设置独立制备，可以联合测量保留的参考与信道输出。要用精确概率判定所有输入的母胞读数，至少且只需 $\lceil8/r\rceil$ 种设置。要用 $O(\delta^{-2}\log(1/\alpha))$ 次调用完成上述带间隙的检验，最少固定设置数在 $r<8$ 时为 $\lceil9/r\rceil$，在 $r=8$ 时为一。例如用一个参考量子比特、容许秩二时，两个数分别为四和五。这里同一张设置表用于各档精度。

记第 $j$ 种探针的系统边缘态支撑为 $S_j$，则 $\dim S_j\le r$。若所有支撑之和仍为真子空间，按该子空间及其正交补捏合，将完整的系统与参考联合探针保持原样，却改变某个跨两子空间叠加态的母胞律。这给出向上取整的八维覆盖下界。反向构造从已有的七个基态加一个等幅态出发，每至多 $r$ 个目标态分成一组。在该组的张成空间 $S$ 上制备一个最大纠缠态。对任一单位目标矢量，在选定基中把参考投影到其坐标共轭矢量，成功率为 $1/\dim S$，留下的系统输出恰是此目标经信道的输出。组内目标可以不正交，参考测量按目标预先分配。如此精确检验只需 $\lceil8/r\rceil$ 种制备。同样分组全部九个探针，可达到二次精度速率。为每个目标预留固定倍数的独立试验，以二项尾界控制成功样本不足的概率。满秩时沿用上面的一种制备。

两种取整下界只在 $r<8$ 且 $r$ 整除八时相差一。若此时只用 $8/r$ 个支撑且能张成全空间，它们均有维数 $r$，并构成直和。若所有支撑都由计算基标签张成，它们将标签分成至少两组。按组捏合可通过每个联合探针，却改变某个跨组读数。否则取一个非坐标子空间，沿其余直和分量向它作投影并归一化，得含非零非对角元的 $L$。它在每个 $S_j$ 上都是实标量。复用前面的两标签信道 $J_s=e^{ik_stL}$，归一化因子 $B=I+O(t^2)$。在每个联合输入上 $J_s\otimes I$ 只产生相位。净化的环境分支抵消此相位后，完整输出的根保真度至少为 $1-O(t^4)$，而另一个系统输入的行读数有非零的一阶导数。对这张固定设置表，任何联合测量因此需要 $\Omega(\delta^{-4}\log(1/\alpha))$ 次调用。将前面的八探针四次方方案分组，便有一张精确最小设置表达到该阶。

二次精度指数本身也是下界。对比恒等设备与前述小相位旋转 $W_t$，两者附加相同纯子态。对任一系统与参考联合探针，设其系统边缘态为 $\rho$，两种联合输出的重叠模为 $|\operatorname{tr}(\rho W_t)|\ge\cos(t/2)$，而另一个输入的行读数已改变 $|\sin t|/2$。前面的乘积迹距离界于是给出 $\Omega(\delta^{-2}\log(1/\alpha))$ 次调用，即使完整参考可读也成立。[参考秩与设置数的推导](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7424785597)

### 一份输入能实现哪些选胞概率转移？ {#sec-klein64-stochastic-readout}

::: {.theorem #thm-klein64-stochastic-readout title="同维读出的随机转移" status="written-proof" proof="pf-klein64-stochastic-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.2, One-copy stochastic maps on cell readings" request="https://github.com/the-omega-institute/trureturing-requests/issues/1505"}
固定 $d\ge2$ 维读出基。设完全正、迹不增的线性成功分支 $\Phi$ 输入和输出均为 $d$ 维，每个态的成功概率都为正。令 $K$ 为有序槽上的列随机矩阵，要求对每个密度矩阵 $R$ 都有 $q(\Phi(R))=Kq(R)$，其中 $q_{ij}(X)=|X_{ij}|^2/\operatorname{tr}(X^2)$。这样的设备恰有两类。一类是 $\Phi(X)=pUXU^*$，其中 $0<p\le1$ 且 $U$ 是单项式幺正。另一类是 $\Phi(X)=\operatorname{tr}(FX)\tau$，其中 $0<F\le I$，$\tau$ 是固定密度矩阵。
:::

::: {.proof #pf-klein64-stochastic-readout}
记 $P(X)=\operatorname{tr}(X^2)$、$P'(X)=\operatorname{tr}(\Phi(X)^2)$。对输出槽 $a$ 记 $S_a(X)=\sum_bK_{ab}|X_b|^2$。在厄米矩阵的实坐标中，交叉相乘给出四次多项式恒等式 $P|\Phi(X)_a|^2=P'S_a$。齐次性将等式推广到正定锥，因而推广到整个实向量空间。$P$ 是正定二次型，在 $d^2$ 个变量上不可约，因为实一次因子的零集会包含非零向量。若读数随输入改变，至少一个 $S_a$ 不是 $P$ 的倍数。唯一分解遂给出 $P'=cP$，其中 $c>0$。

极化后二者在厄米矩阵上保持同一比例的 Hilbert–Schmidt 内积。复线性延拓给出 $\Phi^\dagger\Phi=c\,\mathrm{id}$。若 $\Phi$ 的 Kraus 算子为 $A_s$，则 $A_s^*A_t$ 是复合分支的 Kraus 算子。恒等信道的 Choi 矩阵秩一，所以每个 $A_s^*A_t$ 都是 $I$ 的标量倍数。取非零的 $A_s$，由输入输出同维可知它正比于某个幺正 $U$，其余算子也都正比于同一个 $U$。对角输入 $X=\operatorname{diag}(x_i)$ 的第 $k$ 个输出对角权重正比于 $(\sum_i|U_{ki}|^2x_i)^2$；由 $P'=cP$，它同时等于只含 $x_i^2$ 项的二次式的常数倍。比较交叉项，每行只得一个非零元素，故 $U$ 为单项式幺正。

若读数恒为 $v$，归一化输出的对角布居正比于 $(\sqrt{v_{ii}})_i$。迹为一确定比例，也确定纯度。归一化成功输出的集合是凸的，因为按各自成功概率的倒数调节输入混合权重就能实现任意输出混合。平方 Hilbert–Schmidt 范数严格凸，故这个等纯度凸集只有一个态 $\tau$。取 $F=\Phi^\dagger(I)$ 即得所述分支。反过来，两种形式都给出所需转移。

$K$ 的自由度可由基态及每对坐标的等幅叠加态读出。在幺正情形，去除共同的基置换后，对角槽固定，每对反向槽上各自作用一个 $\bigl(\begin{smallmatrix}t&1-t\\1-t&t\end{smallmatrix}\bigr)$，其中 $0\le t\le1$。在固定态情形，每个对角列等于 $v=q(\tau)$，每对反向列之和等于 $2v$。这些列条件也充分，因为相反方向总有同一权重。
:::

::: {.theorem #thm-klein64-finite-copy-child title="有限份输入下随机平移的最小子系统维数" lean="D5/S3/Quantum/AURICOmega/FiniteCopyReadout/CyclicChildDimension.cyclic_probes_force_child_bound D5/S3/Quantum/AURICOmega/FiniteCopyReadout/CyclicChildDimension.cyclic_child_bound_attained"}
以总和为一的正权重 $w_t$ 混合 $m$ 种不同的循环平移 $(i,j)\mapsto(i+t,j+t)\pmod d$。设备接收 $d\ge2$ 维态的 $N\ge1$ 份相同副本。完全正、迹不增的成功分支输出 $d$ 维母系统与 $h$ 维子系统的联合态 $Y$，按母系统分块，以 $\|Y_{ij}\|_F^2/\operatorname{tr}(Y^2)$ 读出各胞。若要求对每个输入都以正概率成功，并精确给出上述混合，则任意有限的 $N$ 所需的最小 $h$ 都等于 $m$。只要在一个基态和指定的 $2N+1$ 个等模纯态上精确读出目标，就能推出同一下界。
:::

::: {.proof #pf-klein64-finite-copy-child}
相位探针迫使单位圆上的各个母系统分块具有相同的 Kraus Gram 矩阵。所得秩界也适用于基态探针，而每种不同平移在该探针下都需要一个非零块。为每种平移配一个正交子标签，可在成功概率为一时达到此下界。

完整证明由 Lean 内核检查。
:::

先用一份输入实现目标。给每种平移保留一个正交的子标签，以概率 $\sqrt{w_t}/\sum_s\sqrt{w_s}$ 施行平移 $t$。正交分量的块范数平方相加，归一化后，各平移恰按 $w_t$ 加权。

证明下界时，令 $v(z)=e_0+z\sum_{i=1}^{d-1}e_i$。取 $z$ 遍历全部 $2N+1$ 次单位根，再取 $z=0$，每次都制备 $v(z)$ 归一化后的纯态。设 $A_a$ 为成功分支的 Kraus 算子，将各个 $A_av(z)^{\otimes N}$ 作为矩阵 $B(z)$ 的列。共同的归一化系数在读数中约去。将 $B$ 按行分成高度为 $h$ 的块 $B_i$，记 $G_i=B_i^* B_i$。联合输出正比于 $BB^*$，第 $(i,j)$ 块在归一化前的范数平方为 $\operatorname{tr}(G_iG_j)$。

每个相位探针的选胞概率均匀，平移后仍然均匀。比较 $(i,i),(j,j),(i,j)$ 三个权重，得到 $\|G_i-G_j\|_F^2=0$。在单位圆上，$G_i-G_j$ 的每个矩阵元都是幂次介于 $-N$ 和 $N$ 之间的 Laurent 多项式。乘上 $z^N$ 后次数至多为 $2N$，在 $2N+1$ 个单位根上为零，故在整个单位圆上为零。于是圆周上 $B^*B=dG_0$ 的秩至多为 $h$。$B(z)$ 的每个 $h+1$ 阶子式都是 $z$ 的普通多项式，也必在零点消失。因此 $B(0)$ 的秩至多为 $h$。另一方面，基态 $e_0$ 的目标读数迫使联合输出成为块对角矩阵，恰有 $m$ 个非零正半定块；它的秩至少为 $m$，且等于 $B(0)$ 的秩。故 $h\ge m$。[有限组相位探针与秩下界](lean:D5/S3/Quantum/AURICOmega/FiniteCopyReadout/CyclicChildDimension.cyclic_probes_force_child_bound)

在 Klein64 上，混合两种不同的循环平移要保留一个量子比特，混合全部八种要保留三个。即使用十份输入，只比较一个基态和二十一个相位态的精确概率，也足以推出这个维数下界。

<a id="klein64-octant-instrument"></a>

**八分球方向仪器的有限实现（手工推导）。** 记 $O$ 为正八分球，$\lambda$ 为其归一化面积，$P_v=(I+v\cdot\sigma)/2$。把测量和制备两处的 $P_v$ 展开为泡利基，可见成功分支 $\Phi_O(\rho)=\tfrac14\int_O\operatorname{tr}(P_v\rho)P_v\,d\lambda(v)$ 恰由总质量、一阶矩和二阶矩确定。把 $I$ 和三个泡利矩阵分别用作输入，反过来也能从该分支读出这些矩。因此匹配这些矩就是线性映射逐项相等，张量上参照系统的恒等映射仍相等。

由置换对称性及球坐标积分，$\mathbb E[v_i]=1/2$、$\mathbb E[v_i^2]=1/3$，而 $i\ne j$ 时 $\mathbb E[v_iv_j]=2/(3\pi)$。例如取 $z=v_3$ 作高度，$z$ 与方位角各自在 $[0,1]$ 和 $[0,\pi/2]$ 均匀，$v_1v_2=(1-z^2)\cos\varphi\sin\varphi$，积分给出交叉矩。令 $u(v)=(1,v)^{\mathsf T}$，二阶矩阵 $\mathbb E[uu^{\mathsf T}]$ 正定，因为非零仿射函数不可能在球面的开片上恒零。每个节点只提供一个秩一矩阵，故至少需四个。

**四个可自由选取的方向。** 令 $s=v_1+v_2+v_3$。它的均值为 $m=3/2$，二阶矩为 $1+4/\pi$。取 $s_+=\sqrt3$ 并设

$$
s_-=m-\frac{1+4/\pi-m^2}{s_+-m},
\qquad a=\frac{s_-+\sqrt{2(3-s_-^2)}}3,
\qquad b=\frac{s_--a}{2}.
$$

由 $3<\pi<16/5$ 及 $\sqrt3>5/3$ 得 $1<s_-<m$。于是 $(a,b,b)$ 是三个坐标严格为正的单位向量，坐标和为 $s_-$。取它的三个置换及 $v_+=(1,1,1)/\sqrt3$。给 $v_+$ 权重 $(m-s_-)/(s_+-s_-)$，其余权重三等分。这使 $s$ 的两矩恰为 $m,1+4/\pi$。置换对称性与单位长度据此确定各坐标的一阶、对角二阶与交叉二阶矩，全部与面积矩相同。

**预定方向表至多九项。** 矩点 $(v,vv^{\mathsf T})$ 的仿射包是 $\operatorname{tr}(vv^{\mathsf T})=1$ 的八维超平面。任何在开八分球上恒定的线性加二次函数也在全球面恒定。比较对径点得线性项为零，二次项只能是标量矩阵。面积的矩点在凸包的相对内部，否则存在一个支撑超平面，在全部矩点上切出同号且积分为零的函数。充分细的预定表在所有单位线性泛函上都一致逼近凸包的支撑值，所以该方向表的矩点凸包包含这个内点。按卡拉泰奥多里定理，八维中的凸组合可缩至九项。具体地，若项数更大，就沿仿射依赖调整权重，直至某个权重为零，反复去掉零项。

**改用有限制备表的 Bell 检验。** Bell 输入的系统边缘为 $I/2$，所以八分球成功概率为 $1/8$，条件方向服从 $\lambda$。给定 $v$，参照态是 $P_v^{\mathsf T}$。若制备 $P_z$，Bell 投影的通过率为 $\tfrac12\operatorname{tr}(P_vP_z)$。与沿 $v$ 制备相比，平均损失为 $\tfrac12\mathbb E[\sin^2(\angle(v,z)/2)]$。任何有限表在球面上面积为零，故损失严格为正，允许依 $v$ 随机选表项。 [八分球仪器正文](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-1)

### 固定子系统维数时，哪些选胞表可以出现？ {#klein64-retained-gram-tables}

先给定一张表，再问是否存在一个联合态产生它。当 $h=1$ 时，每个母胞块只有一个复数。增加子系统能级后，一块可以容纳多个互相正交的分量。

::: {.theorem #thm-klein64-retained-gram title="保留有限子系统的选胞表" lean="D5/S3/Quantum/AURICOmega/RetainedChildReadout/DensityReading.attainable_iff_rank_bounded_gram D5/S3/Quantum/AURICOmega/RetainedChildReadout/AttainableSets.attainable_compact D5/S3/Quantum/AURICOmega/RetainedChildReadout/AttainableSets.attainable_semialgebraic"}
设母系统有 $d$ 个标签，保留的子系统有 $h\ge1$ 个能级。概率表 $p$ 能写成某个联合密度态 $Y$ 的读数 $p_{ij}=\|Y_{ij}\|_F^2/\operatorname{tr}(Y^2)$，当且仅当存在同阶的复正半定矩阵 $G_i$，使 $p_{ij}=\operatorname{tr}(G_iG_j)$ 且每个 $G_i$ 的秩至多为 $h$。共同的矩阵阶数可取至多 $dh$。因此对每个固定的 $d,h$，可实现的读数构成紧的半代数集。
:::

::: {.proof #pf-klein64-retained-gram}
将 $Y$ 缩放到 Frobenius 范数一并写成 $BB^*$，按母标签把 $B$ 分成各有 $h$ 行的块 $B_i$。取 $G_i=B_i^*B_i$，由迹的循环性即得 $\|B_iB_j^*\|_F^2=\operatorname{tr}(G_iG_j)$。反过来，把所有 $G_i$ 限于它们的值域之和，维数至多为各秩之和。取各有 $h$ 行的因子使 $B_i^*B_i=G_i$，再把它们上下排成 $B$。由 $\sum_{ij}p_{ij}=1$ 得 $\|BB^*\|_F=1$，将 $BB^*$ 归一化到迹一即得所求态。密度态集紧，读数映射连续，故其像紧。固定的矩阵阶数把条件化成有限个实多项式等式与不等式；投影到 $p$ 的坐标后仍为半代数集。

若赋予两张表权重 $\alpha,1-\alpha$，将各自的因子乘以 $\sqrt\alpha,\sqrt{1-\alpha}$ 后作直和，就能用两个子系统维数之和实现混合表。 [直和构造的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/DensityReading.mix_density_tables)放宽到任意有限子系统维数，所得是完全正半定锥中总项和为一的截面。通常的 cpsd 秩极小化各因子的共同阶数；这里最小的子系统维数则是所有分解中最大单因子秩的最小值。[Gram 分解与回构](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7427149480) · [cpsd 秩的定义](https://www.sciencedirect.com/science/article/pii/S0024379516304888)
:::

**有理概率也可能需要复相位。** 取 $e_0,e_1,e_0+e_1,e_0+i e_1$ 的 Gram 矩阵并归一化为迹一。读数的四行依次为 $(1,0,1,1),(0,1,1,1),(1,1,4,2),(1,1,2,4)$，分母均为 $22$。 [复数实现的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/FourLabelWitness.complex_four_label_realization)若有实密度态产生同表，缩放其 Gram 向量后，前两个向量正交归一，后两个向量在这两个方向的投影已耗尽各自的平方范数二。后两者各自的坐标只能是 $(\pm1,\pm1)$，故内积的绝对值只能取零或二，而表要求 $\sqrt2$。 [实数下界的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/FourLabelWitness.real_four_label_obstruction)三个母标签上的半正定矩阵逐项取模仍半正定，故四是出现这种区别的最少标签数。

每个复数 $a+ib$ 都可换成行向量分别为 $(a,-b),(b,a)$ 的实二阶矩阵。对一个复联合态作此替换再除以二，便得到迹一的实联合态，母胞块的范数平方与全局纯度同时减半。这个逐态构造把子系统从 $h$ 个复能级增至 $2h$ 个实能级，并保留同一张母胞表。 [实化的 Lean 验证](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/Realification.realify_density)上述四标签例在 $h=1$ 时达到这个倍数。[有理反例与最近实态距离](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7427200291)

::: {.proposition #prop-klein64-unbounded-child title="八个母标签所需的精确子系统维数无上界" lean="D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/ExactChildDimension.exact_child_dimension D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/RationalDistance.indexed_variation D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralLimit.tetrahedral_limit"}
对每个整数 $k\ge1$，同一组 $64$ 个胞上都有一张有理概率表 $p_k$，使精确实现所需的最小子系统维数为 $k+1$。存在一张单用母系统即可得到的表 $p_\infty$，满足 $\operatorname{TV}(p_k,p_\infty)=\delta+\delta^2$，其中 $\delta=1/(4k+2)$。取 $k=100$，精确实现需要 $101$ 个能级，但与 $p_\infty$ 的总变差距离仅为 $403/161604<0.0025$。
:::

::: {.proof #pf-klein64-unbounded-child}
记 $n=2k+1$，$\lambda=4k/n$。使用 Mančinska、Prakash 与 Schafhauser 的奇数维四投影族。四个秩 $k$ 的投影 $P_i$ 作用在 $n$ 维空间上，和为 $\lambda I$，对指标置换对称。可从 $k=0$ 时一维空间上的四个零投影出发构造它们。令 $Q_i=I-P_i$、$\beta=4-\lambda$，用 $Vv=(Q_iv)_i/\sqrt\beta$ 把原空间等距嵌入四个值域的直和。将每个坐标分量投影至 $V$ 的像的正交补。该分量中的向量在 $V$ 的像上的投影消耗原平方范数的 $1/\beta$，故余下的平方范数比例均为 $1-1/\beta$。缩放后得到四个等距嵌入。它们的值域投影作用在 $2k+3$ 维正交补上，秩均为 $k+1$，总和为该空间恒等算子的 $\beta/(\beta-1)$ 倍。这就给出下一项，且构造保持四指标的置换对称。[四投影族，§7.1](https://arxiv.org/abs/2103.01729)

将八个因子标成 $(i,+),(i,-)$，分别取 $P_i,Q_i$。因子之和为 $4I$，故迹 Gram 矩阵除以 $16n$ 就是概率表 $p_k$。除法前的二阶对角块为 $\operatorname{diag}(k,k+1)$。其余各块的两行为 $(t,k-t),(k-t,1+t)$，其中 $t=k(\lambda-1)/3$，由指标对称及对 $j\ne i$ 求和 $\operatorname{tr}(P_iP_j)$ 得到。对这张表的任一正半定 Gram 分解，每对因子的和都是同一个 $T$，四个正号因子的和为 $\lambda T$。这是因为上述各线性关系的差的平方范数都由 Gram 表确定。每对因子之间的读数为零，故支撑正交。在 $T$ 的支撑上，正号因子可写为 $TE_i$，其中 $E_i$ 是与 $T$ 可交换的投影，且 $\sum_i E_i=\lambda I$。取迹并利用 $\gcd(4k,n)=1$，得 $n\mid\operatorname{rank}T$。每对因子的秩之和为 $\operatorname{rank}T$，较大者至少为 $k+1$。原构造达到了这个下界。

取 Bloch 球上正四面体四个方向的秩一投影及其四个补投影。不同正号投影的迹内积为 $1/3$，因子的 Gram 表除以 $32$ 后给出子系统维数为一的极限表 $p_\infty$。在 $16(p_k-p_\infty)$ 中，各对角块的对角元为 $-\delta,+\delta$。其余十二块各有两个对角元 $-\delta+4\delta^2/3,\delta+4\delta^2/3$，两个非对角元均为 $-4\delta^2/3$。将各项取绝对值，加总再除以 $32$ 即得总变差距离。[有理表的显式条目与维数证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7427339256)
:::

### 四面体选胞表需要哪些数？ {#klein64-rational-tetrahedron}

把八个母标签配成四对。每个对角胞的概率为 $1/32$，同一对中两个不同标签之间为零。来自不同对的两个标签同号时为 $1/96$，异号时为 $1/48$。取量子比特 Bloch 球上四个正四面体顶点及其对跖点，八个单位自旋向量的 Gram 矩阵经迹一归一化就给出这张表。若要求制备态的实部与虚部逐项有理，还需要多少子能级？

::: {.theorem #thm-klein64-gaussian-tetra title="四面体表的有理实现" lean="D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralRational.gaussian_rational_tetrahedral_exact_cost D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralRational.real_rational_tetrahedral_exact_cost"}
按母胞块的 Frobenius 范数平方归一化读数。若联合密度矩阵的条目限于高斯有理数 $\mathbb Q(i)$，则精确给出这张表所需的最小子系统维数为二。若条目限于实有理数，所需的最小维数恰为三。
:::

::: {.proof #pf-klein64-gaussian-tetra}
维数为一时，两个异对同号标签之间的概率与对角概率之比为 $1/3$，它必须是一个高斯有理数的模方。整数的两个平方之和若被三整除，两个整数都被三整除，因此非零高斯有理模方在三处的赋值总是偶数。$1/3$ 的赋值为负一。 [单能级下界](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/GaussianTetrahedralLower.gaussian_density_error_lower)

在有理四元数上取 $a=(1+i+j)/3$。令 $u$ 遍历三个纯虚四元数，其坐标依次为 $(2,2,0),(-2,0,2),(0,-2,-2)$。四个正号向量取 $e_1$ 以及 $v=(a,ua/2)$。这些向量均有范数一。两个不同的 $u$ 点积为 $-4$，叉积长度平方为 $48$，故 $|1+\bar u_i u_j/4|^2=3$。于是异对正号向量内积的模方都是 $1/3$。给 $e_1$ 配上 $e_2$；给每个 $v$ 配上 $(e_2-v\langle v,e_2\rangle)(1+i+j)$，它与 $v$ 正交且归一。每对是四元数二维空间的正交归一基，故异对异号内积模方为 $2/3$，异对负号之间为 $1/3$。

将 $z+wj$ 替换为两行分别为 $(z,w),(-\bar w,\bar z)$ 的复矩阵。这一表示保持乘法与共轭转置。有理四元数的像有高斯有理条目。对上述八个向量的 Gram 矩阵作此替换，得到迹为 $16$ 的正半定矩阵，每一块的 Frobenius 范数平方为对应四元数模方的两倍。归一化后即在两个子能级上得到所求表。 [高斯有理最小维数](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralRational.gaussian_rational_tetrahedral_exact_cost)

在实有理数上，把六个坐标标成四元集合的二元子集。给第 $i$ 个正号标签挑出含 $i$ 的三个坐标，负号挑出余下三个。将每个标签的三个坐标行向量叠成三行块，再叠起八个块得到 $B$。异对同号选择交于一个坐标，异对异号交于两个。故 $BB^{\mathsf T}$ 经迹一归一化就是三能级的实有理实现。[有理构造与精确内积](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7427915618) [实有理最小维数](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralRational.real_rational_tetrahedral_exact_cost)

为排除实有理的两个能级，设 $Y$ 是这样的联合态，$H$ 是它的像，$P$ 是投影到 $H$ 的正交投影。它可由像空间的有理基算出，有有理条目。令 $D_a$ 为母标签的坐标投影，取未归一化因子 $G_a=Y^{1/2}D_aY^{1/2}$。各对因子的和相等，因为各对和的差的平方范数由表算得为零。公共和为 $T=Y/4$。每对支撑正交，故在 $H$ 上，正号因子等于 $TE_i$，其中 $E_i$ 是与 $T$ 可交换的支撑投影。消去两侧的 $Y^{1/2}$ 得 $E_i=4PD_{i,+}P$，所以这些投影在 $H$ 上有理。每个因子秩至多为二，故 $\dim H\le4$。 [两能级障碍](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralRational.real_two_level_obstruction)

令 $A_i=2E_i-I$。由表可算得四个正号因子之和为 $2T$，故 $\sum_i A_i=0$。将 $A_1$ 分别与 $A_2,A_3,A_4$ 取半和，记为 $U,V,W$。四个 $A_i$ 分别是这三个轴按 $+++,+--,-+-,--+$ 取和。把它们的平方和 $I$ 逐个比较，可得三轴两两反交换且 $U^2+V^2+W^2=I$。以 $\operatorname{tr}(T^2\,\cdot)/\operatorname{tr}(T^2)$ 取均值，表的各项给出每轴均值为零、平方均值为 $1/3$。

三个平方彼此可交换并与三轴可交换。在它们的共同特征空间上，把非零轴归一化为对称对合。若三轴都非零，前两轴可写成在两半上分别取正负号以及交换这两半的算子。第三轴的非对角块必须是反对称的正交矩阵，因此两半各有二维，已占满整个 $H$。与三轴可交换的对称矩阵在两半上都是同一个与二维直角旋转可交换的对称块，必为标量。因此 $T=tI$，其中 $t$ 有理，且每个轴的平方为 $I/3$。写 $C_i=D_{i,+}|_H$，则 $4C_i^*C_i=E_i$，故 $2C_i$ 在 $E_i$ 的像上等距。恒等式 $E_1U^2E_1=E_1E_2E_1$ 给出正号标签间的块 $Y_{12}=4C_1TC_2^*$ 满足 $Y_{12}Y_{12}^{\mathsf T}=t^2 I/3$。其第一行的有理坐标经 $t$ 缩放后，模方须为 $1/3$，矛盾。

余下的共同特征空间可拆成直线和实平面。在一条直线上恰有一个轴非零，取值 $\pm1$。两个非零轴作用时，在第一个归一化对合的正半空间取 $T$ 的正交特征基，第二个对合将各基向量配到负半空间，给出二维不变平面。在每个这样的平面上 $T$ 为标量，两个非零轴都无迹。若全是直线，每轴须同时有正负号才能使均值为零，共需六维。若只有一个平面，缺失的轴必须占用另两条符号相反且权重相等的直线。若有两个平面，它们必须缺失不同的轴。因此总能选一轴 $U$，其核与像均为二维，$T$ 在两者上各为标量 $t_1,t_2$。两空间都是有理的，故两标量均有理。相应的 $E_1,E_2$ 在两平面上各秩一，在核上互补，在像上由 $E_1U^2E_1=E_1E_2E_1$ 可知交叠非零。于是交叉块 $Y_{12}$ 秩一，而对角块 $Y_{11}$ 的两个特征值为 $t_1,t_2$。有理秩一的二阶矩阵可写作两个有理向量的外积，其 Frobenius 范数平方是两个高斯有理范数之积。对角块范数平方 $t_1^2+t_2^2$ 也是高斯有理范数。两者之比理应仍是高斯有理范数，表中却为 $1/3$。这排除了最后一种可能。[实有理两能级障碍](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428120581)

若允许任意实数条目，最小维数恰为二。把复母态的每个条目换成对应的实二阶乘法矩阵，再归一化其迹，即得两个实子能级的实现。若只有一个实能级，每对正交因子均秩一，它们张成的公共支撑是实平面。由表的条目，四个正负因子之差的 Gram 矩阵秩为三。这四个差均与公共和迹正交，而实平面上与给定非零矩阵迹正交的对称矩阵空间仅有二维，矛盾。
:::

::: {.corollary #cor-klein64-tetra-denominator title="四面体读数的分母代价" lean="D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/GaussianTetrahedralLower.gaussian_density_error_lower D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/RealTetrahedralLower.real_two_level_density_error_lower D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralDenominatorUpper.gaussian_density_error_upper D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralDenominatorUpper.real_density_error_upper"}
令迹一联合密度矩阵所有条目的公分母至多为 $D$。使用一个高斯有理子能级，或两个实有理子能级时，与四面体表的最小总变差距离在 $D\to\infty$ 时均为 $\Theta(D^{-2})$。
:::

::: {.proof #pf-klein64-tetra-denominator}
设 $dY$ 的条目为整数（复情形为高斯整数）。全部胞的概率有公分母 $S=\operatorname{tr}((dY)^2)\le d^2\le D^2$。目标概率都是 $1/96$ 的整数倍。由上文的精确实现障碍，至少有一个坐标与目标相差 $1/(96D^2)$ 或更多，故总变差距离亦有这个下界。若只有一个高斯有理子能级，两个对称的非对角胞给出更强的下界 $2/(5D^2)$。[单子能级高斯有理下界](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/GaussianTetrahedralLower.gaussian_density_error_lower) · [双子能级实有理下界](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/RealTetrahedralLower.real_two_level_density_error_lower)

为达到同阶上界，令 $\omega=(-1+i\sqrt3)/2$。取 $e_1$ 以及三个自旋向量 $(1,(1+i)\omega^r)/\sqrt3$，其中 $r=0,1,2$，再给每个向量 $v$ 配上正交伙伴 $(-\overline{v_2},\overline{v_1})$。异对正号向量的内积模方为 $1/3$，故八个向量归一化到迹一的 Gram 矩阵给出目标表。它可写成 $A+\sqrt3 B$，其中 $A,B$ 具有高斯有理条目。在域中固定 $i$ 并反转 $\sqrt3$ 的符号，该自同构与复共轭可交换。把它作用于 Gram 分解，所得 $A-\sqrt3 B$ 也是正半定的迹一矩阵。因此在整个 $|t|\le\sqrt3$ 段上，$A+tB$ 都是密度矩阵。由于纯度至少为 $1/8$，归一化后的各项读数在这段上是 $t$ 的 Lipschitz 函数。

令 $a+b\sqrt3=(1+\sqrt3)(2+\sqrt3)^j$，其中 $j\ge0$。于是 $a^2-3b^2=-2$，故 $a/b$ 从下方逼近 $\sqrt3$，误差为 $2/[b^2(\sqrt3+a/b)]$。相邻分母之比小于四。取能消去 $A,B$ 全部条目分母的固定整数 $L$，选满足 $Lb\le D$ 的最大 $b$，则当 $D$ 足够大时 $b>D/(4L)$。所得态保持正半定，读数误差为 $O(D^{-2})$。 [单子能级高斯有理上界](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralDenominatorUpper.gaussian_density_error_upper)实化到两个子能级保持母胞读数，公分母至多翻倍。 [双子能级实有理上界](lean:D5/S3/Quantum/AURICOmega/RetainedChildReadout/UnboundedChild/TetrahedralDenominatorUpper.real_density_error_upper)[单侧 Pell 逼近构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428207293) · [实有理误差界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7428256273)
:::

### 让三面镜共读同一张表 {#klein64-common-readout-probabilities}

上述相等检验还可用来比较两个输入寄存器的制备。先确定每个寄存器单独容许哪些实密度表，再看它们合在一起可以产生怎样的读数。

在一套给定的行列坐标中，八维密度矩阵的最低纯度为 $1/8$。若固定每个胞上的实系数，让三面镜各自选行列，同一张表还能有多混合？将三级地址写成三个三位二进制数 $(x,y,z)$，其中 $z=x\mathbin{\oplus}y$。任取两个坐标作行列。要使每种读法都是实密度矩阵，交换任意两个坐标就必须保持胞的系数，因而六种读法给出同一个数值矩阵 $A$。例如 $I_8/8$ 的八个权重都在 $x=y$ 上，改用 $y,z$ 读时就全在第零列，这张表失去了对称性。

在这项附加条件下，纯度的下界为 $(47-24\sqrt2)/42\approx0.31093$（手工推导）。对三个指标同时作可逆的二进制线性换标并取平均，保持相容性且不会增大纯度。平均后只剩三个数：原点系数 $a$，三元组 $(0,i,i)$ 及其置换的系数 $b$，以及三个指标互异时的系数 $c$。其中 $a+7b=1$。若 $b=0$，态集中在原点。若 $b>0$，记 $u=a/b$、$v=c/b$，正半定性要求 $v\le1$、$u>0$ 和 $u(1+6v)\ge7$。在这一范围内极小化 $(u^2+21+42v^2)/(u+7)^2$，得到 $u=1+\sqrt8$、$v=(7/u-1)/6$。这给出一个秩七的实密度矩阵。取有理数 $u$ 趋近此值可以任意逼近下界。有理矩阵的纯度本身有理，故对一般相容有理密度表，它是下确界。

对蓝图给定的制备方式，还要从整数振幅 $\psi$ 出发，以 $r=1-\eta$ 保留非对角系数。同一胞可读作 $(i,i,0)$ 或 $(i,0,i)$，故每个非零指标上的振幅满足 $\psi_i^2=r\psi_i\psi_0$。当 $r>0$ 时，非零振幅的支撑在异或下闭合，构成子空间，其上除原点外的振幅都等于 $r\psi_0$。适当选择这些整数振幅，纯度最低可逼近 $0.37680616$。具体取 $r=p/q$ 和振幅 $(q,p,p,p,p,p,p,p)$，让 $r^2$ 趋近 $21t^3+9t^2+3t-1=0$ 的唯一正根即可。[推导与相容整数纯态的分类](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7412341309)

两份这样的表能以多小的概率读到相同标签？独立制备两个六种行列读法都相容的实密度态 $A,B$，在计算基上只读出标签是否相等，成功率为 $q=\sum_x A_{xx}B_{xx}$。若两端都从上述整数振幅制备再去相干，其对角分布都是原点与子空间均匀分布的概率混合。两个子空间 $H,J$ 的均匀标签相遇的概率为 $1/|H+J|$，故这类制备至少有 $1/8$ 的成功率。

在所有相容实密度态中，最小成功率是 $2/17$（手工推导与精确有理证书）。取 $\mathbb F_2^3$ 中任一二维子空间 $H$。一端取 $H$ 上的等幅纯态，另一端可取秩五有理态，其对角权重在原点、面内另外三点、面外四点上依次为 $20/68,4/68,9/68$，于是 $q=(20+3\cdot4)/(4\cdot68)=2/17$。证明先选对角总权重最小的平面，比较各点权重与面内平均值。若面内三个非原点权重都不高于平均值且面外四点都不低于平均值，平方和给出下界并唯一确定取等态。剩余的权重排列由对三位指标作可逆二进制线性换标和交换输入归为 17 类，每类都有严格超过 $2/17$ 的有理证书。七个平面各给出一对取等态，交换输入顺序便是全部十四个有序配对。[取等矩阵与证明](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7413246915) · [有理证书与复核器](https://github.com/the-omega-institute/trureturing-experiments/tree/22d7126ffe82fe1395adf401e7a93d12f2176fd4/experiments/octarcon-compatible-state-collision)

若两个寄存器可以相关，只要求各自的边缘表在六种读法下相容，标签相等的概率就能低于独立制备的 $2/17$。对联合态 $\tau$，这个概率是 $q=\sum_{i=0}^7\langle i,i|\tau|i,i\rangle$，双零事件只占其中一项。在所有可分态中，最小值是实代数数 $q_*\approx0.00957308561833$。取等只需共享经典随机数。均匀选一个非零标签 $j$，按原点、$j$ 和其余六点排列振幅，两端分别制备射线 $(a,b,1,1,1,1,1,1)$、$(c,d,1,1,1,1,1,1)$ 的归一化态，再以一半概率交换两端。精确参数由有理多项式方程的一个隔离根给出，其近似值为 $(a,b,c,d)\approx(1.3288,12.9930,3.60133,0.137652)$。于是 $q_*=(a^2c^2+b^2d^2+6)/[(a^2+b^2+6)(c^2+d^2+6)]$。

允许任意部分转置半正定（PPT）的联合态，最小值仍是 $q_*$。证明把对称平均后的矩阵元归为 $17$ 个轨道，对偶证书逐轨道将 $q-q_*$ 写为非负项之和，取等制备使各项全为零。用有理区间隔离方程组的根并验证证书矩阵在整个区间盒内正定，便得到精确下界（手工推导与有理证书）。对条目均为有理数的可分态和 PPT 态，$q_*$ 是不能达到的下确界。因此在这些边缘条件下，测得 $q<q_*$ 就能检出负部分转置纠缠。三级还有一个秩二有理联合态达到 $q=0$。[全标签碰撞证明与取等构造](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7414073908) · [根隔离与对偶证书](https://github.com/the-omega-institute/trureturing-experiments/tree/20b2b2aa30712a05a4b69bbb8a842ab1dcac6d55/experiments/octarcon-ppt-total-collision) · [零碰撞联合态与深度门槛](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7413416386)

有理性可以通过分母来检验。有理密度矩阵的八个相同标签对角元之和必为有理数。在上述取等制备中，对边缘约束下的四个振幅求一阶驻点，再引入一个拉格朗日乘子和目标值，得到六个整系数方程。取等点的雅可比矩阵在隔离盒内可逆。将方程齐次化并扰动后，行列式给出一个在 $q_*$ 消失的非零整系数多项式，其系数绝对值至多为 $225^{42504}<2^{340032}$。若 $q_*$ 是有理数，其既约分母必小于这一界。另一方面，区间运算把 $q_*$ 夹在两个行列式为一的法里邻分数之间，两分母之和有 $340041$ 个二进制位。中间每个有理数的分母都至少为这个和，故 $q_*$ 为无理数。[分母界、法里区间与可复算证书](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7419363735)

## 公平独立门的首端极小点 {#klein64-fair-robin-minima}

本节推导由贡献者 loning 提出。 记 $D(n)=\sigma(n)/n$，$R(n)=e^\gamma\ln\ln n-D(n)$。令 $P_t$ 为第 $t$ 帧的地址是其补零射线极小点的概率。

每帧独立均匀选一个算术门，从哨兵 $1$ 开始的地址 $q_t$ 在 $[64^t,2\cdot64^t)$ 的整数中均匀。记 $q_t=2^a b$，其中 $b$ 为奇数。令 $C=e^\gamma$、$h=\ln64$、$H=64C/63$。补零射线的相邻余量差为
$$
R(64^{k+1}q_t)-R(64^kq_t)
=C\ln\!\left(1+\frac h{\ln q_t+kh}\right)-\frac{63}{64}D(b)2^{-a-6k}.
$$
因为 $\ln q_t\ge h$，正的对数增量从一步到下一步至少保留一半。这由把它写成 $\int_0^h(\ln q_t+kh+u)^{-1}\,du$ 得到。负项的绝对值每步缩小到 $1/64$，故首步非负恰好判定起点为极小点，首步为正则判定起点为唯一极小点。等价的首步阈值为 $D(b)\le H2^a\ln(1+h/\ln q_t)=(H2^a/t)(1+O(1/t))$，误差对整层一致。

### 累计计数与奇部极限

在 $2^s\le t<2^{s+1}$ 写 $a=s+j$、$x=t/2^s$。固定 $j$ 时二赋值概率为 $2^{-s-j-1}$，给定此赋值，奇部在连续奇数区间中均匀。奇素数的有限组赋值由中国剩余定理趋于独立几何变量 $V_p$，其质量为 $(1-1/p)p^{-v}$。把奇约数和截到 $d\le L$，若区间有 $X$ 个奇数且末端为 $O(X)$，则每个奇 $d$ 的命中率至多为 $1/d+1/X$。因此截断尾的期望为 $O(L^{-1}+\ln(2X)/X)$。这给出完整奇部变量的极限 $Y=\prod_{p\ {\rm odd}} D(p^{V_p})$，且 $\mathbb E Y=\sum_{d\ {\rm odd}}d^{-2}<\infty$。同时可保留事件 $E_M=\{V_p\ge v_p(M)\text{ for all }p\mid M\}$，其中 $M$ 是固定奇数。

按深度对阈值取和，负端的 $j$ 由 $D(b)\ge1$ 截断，正端 $j>J$ 的块期望至多为 $O(2^{-J})$。单块期望的极限为
$$
\sum_{j\in\mathbb Z}2^{-j-1}\int_1^2\Pr(E_M,\ Y\le H2^j/x)\,dx
=\frac12\int_0^\infty\Pr(E_M,\ Y\le H/u)\,du
=\frac H2\,\mathbb E[\mathbf1_{E_M}/Y].
$$
代换 $u=x/2^j$ 将各区间拼成正半轴。阈值等号在 $x$ 的积分中可忽略，因为给定 $Y$ 后只对应一个 $x$。每块跨越的自然对数为 $\ln2$，故累计期望除以 $\ln T$ 的极限为上式再除以 $\ln2$。

为得到几乎必然的结果，先舍去每块起始的 $s^4$ 帧以及 $a>2s$ 的帧。两类舍去计数的期望跨块可求和。对其余候选使用 $s-O(1)\le a\le2s$，并取 $L=s^2$。上面的奇约数尾估计给出，对固定 $\varepsilon>0$，截断误差超过 $\varepsilon$ 的候选数的块期望为 $O_\varepsilon(s^{-2})$。用 $(1\pm\varepsilon)H2^a/t$ 夹住实际阈值，同时把截断奇部加减 $\varepsilon$，便得到最终夹住真计数的两个计数。给定块首的全部历史，前 $s^4$ 帧之后的随机尾至少在 $64^{s^4}$ 个连续整数中均匀。计数条件只依赖于模 $2^{2s+1}M\,\operatorname{lcm}(1,\ldots,L)$ 的余数，模数对数为 $O(s^2\ln s)$。以均匀余数替代实际条件律时，总变差乘以块长仍趋零，故上述积分也给出两个截断计数的条件块均值，分别代入 $Y+\varepsilon$、$(1-\varepsilon)H$ 与 $Y-\varepsilon$、$(1+\varepsilon)H$。

这些块计数要求末 $s-O(1)$ 位为零。若该位宽为 $u$，相距 $d$ 帧的两个要求在 $6d<u$ 时同时满足的概率为 $2^{-u}64^{-d}$，否则为 $2^{-2u}$。加总单项与成对概率，得一致有界的二阶矩。扣除条件块均值后是鞅差，除以块号 $s$ 后二阶矩可求和，故累积偏差几乎必然为 $o(s)$。令 $\varepsilon$ 递减到零，再用计数单调性在相邻块末之间插值，得到任意 $T$ 的极限。相同夹逼也适用于首步严格为正的计数。

### 定深的二进相位

$Y$ 的分布没有原子。用奇素数倒数和发散，把奇素数分成有限的连续组，使每组的赋值全零的概率都在 $1/3$ 与 $1/2$ 之间，可略去有限首段。取两份独立样本，则几乎必然有无穷多组恰好一份全零。条件于每组无序的两个对数贡献，每组的交换仍独立公平。在前 $n$ 组中取其中 $k$ 个有非零差的组，并固定其余贡献。两份总对数差要取指定值，这 $k$ 个正差的符号选择必须构成反链。其概率至多为 $2^{-k}\binom{k}{\lfloor k/2\rfloor}$。令 $n$ 增大，$k$ 几乎必然趋于无穷，故两份独立的 $Y$ 相等的概率为零。

沿 $t/2^{\lfloor\log_2t\rfloor}\to x$ 的子列，定深计数与上面的赋值分解一致，给出 $tP_t\to\sum_j x2^{-j-1}\Pr(Y\le H2^j/x)$。先对固定 $Y$ 求等比尾和。令 $v=\log_2t$、$u=v+\log_2(Y/H)$，得到
$$
B(v)=H\mathbb E[2^{u-\lceil u\rceil}/Y],\qquad
\widehat B_\ell=\frac{H^{1-iw}\mathbb E[Y^{-1+iw}]}{2(\ln2-2\pi i\ell)},\qquad w=2\pi\ell/\ln2 .
$$
无原子性与控制收敛给出连续性，且整数深度可以逼近每个相位。第二式是在一个周期内用 $e^{-2\pi i\ell v}$ 积分得到。每个奇素数的局部因子实部至少为 $1-2/p>0$，与一的距离至多为 $|-1+iw|/[p(p-1)]$，故复乘积非零。

对 $p\le10^6$ 逐个计算局部因子，将 $p^v\ge2^{80}$ 的项合为几何尾，并按其全部概率质量放宽区间。对于遗漏的素数，$\ln D(p^{V_p})\le1/(p-1)$，且非零的概率为 $1/p$。由 $e^{-z}\cos(wz)\ge1-z-w^2z^2/2$（$z\ge0$），局部因子的模至少为 $1-1/[p(p-1)]-w^2/[2p(p-1)^2]$，至多为一。用正整数尾和加总亏损，遗漏乘积的模至少为 $1-(1+w^2/(2\cdot10^6))/10^6$。160 位向外区间计算给周期均值在 $(1.0929688,1.0929712)$ 内，并给 $\pi|\widehat B_1|>0.13452$。把第一系数的相位旋到实轴，在余弦的正、负半周分别用 $B$ 的两端估计，得到 $\max B-\min B\ge\pi|\widehat B_1|$。

## 能同时达到各拍上界的输入

第 $k$ 拍的附加异址权重总计 $e_k=(d-1)r_k^2/(n-1)$。实际读数可按概率 $Z_k/(Z_k+e_k)$ 从理想律抽取，其余概率从附加权重抽取。让理想路径和实际路径在前一种情形共用同一次抽样。由于 $Z_k\ge\sum_i p_i^2\ge 1/d$，这给出了 $T$ 拍内至少有一次读数不同的概率上界。

取最大混合态 $R=I/d$，上述界恰好取等。理想路径总在对角线上，实际路径出现的任何异址都来自附加权重。对于全对角路径，实际分布的权重恰好是理想分布乘以来自理想分量的概率乘积。于是，对这台仪器，即使各拍预算改为 $n_k\ge2$，最坏总变差仍有精确值

$$
\sup_R d_{\rm TV}\!\left(\bigotimes_{k=1}^{T}\widetilde q_k,\bigotimes_{k=1}^{T}q_k\right)
=1-\prod_{k=1}^{T}\left(1+\frac{d(d-1)r_k^2}{n_k-1}\right)^{-1}.
$$

对可数无穷拍，同一耦合和同一个“曾经出现异址”的事件给出无穷乘积公式。它小于一，当且仅当 $\sum_k r_k^2/(n_k-1)<\infty$。固定 $n_k=n$ 时，若 $\sum_k r_k^2<\infty$，整条路径误差最多为 $d(d-1)\sum_k r_k^2/(n-1)$。例如在 $n=57$ 时，完全保留相干（$r_k=1$）的最坏误差为 $1-2^{-T}$。若每拍保留一半相干，$r_k=2^{-k}$（从 $k=1$ 起），则即使取整条无限路径，误差也至多为 $\sum_{k\ge1}4^{-k}=1/3$。

## 根八分球重新抽样的 Robin 概率 {#klein64-adaptive-robin-probabilities}

以下抽样界由 Loning 推导。每帧都在根八分球重新测方向时，记某个方向胞的面积和向量面积为 $a,b$，根胞的对应量为 $T,V$。对 Bloch 向量 $r$，条件命中率为 $(a+b\cdot r)/(T+V\cdot r)$。因 $T>\|V\|$，这个比值在整个态球上至多为 $x$，当且仅当 $xT-a\ge\|b-xV\|$。取等给出方程
$$
(T^2-\|V\|^2)x^2-2(Ta-V\cdot b)x+a^2-\|b\|^2=0
$$
的大根。按整数顶点积分并逐胞比较，得到 §39.11.1 的三枚极大门。因而即使输入态取决于全部既往记录，连续 $s$ 枚指定门的条件概率也至多为 $\beta^s$，其中 $\beta=10709/100000$。

令 $C=e^\gamma$、$D(n)=\sigma(n)/n$、$y=\ln\ln n$，余量为 $R(n)=Cy-D(n)$。若奇素数幂 $p^b\le P$ 不整除 $n$，令 $e=v_p(n)<b$。乘入 $p$ 使除数比增加比例 $\delta=p^{-e-1}/D(p^e)\ge2/(3P)$，且 $\delta\le1/3$。写 $y'=\ln\ln(pn)$。Axler 定理 1.1 给出
$$
(1+\delta)R(n)/C>\delta y-(y'-y)-0.1209/(C(y')^2).
$$
若 $y\ge\max(8,P^{1/3})$，则 $y'-y\le3\ln(y)e^{-y}$，且 $3y^2\ln(y)e^{-y}+0.1209/C<1/3$。代入得 $R(n)>Cy/(4P)$。Morrill 与 Platt 的定理 5 覆盖 $n>5040$ 且 $y\le30$。若 $y>30$ 且缺失素数 $5\le p\le300000$，则 $\delta=1/p$，而 $(y'-y)/y+0.1209/(Cy(y')^2)<13e^{-30}/30+0.1209/(1.7\cdot30^3)<1/300000$，同样给出严格正余量。补零保持奇素数赋值，故可在原始地址上作这些检验。 [Axler，定理 1.1](https://doi.org/10.1017/S0004972717000624) · [Morrill–Platt，定理 5](https://math.colgate.edu/~integers/v28/v28.pdf#page=6)

固定前缀后，长度 $s$ 的算术后缀组成连续的 $64^s$ 个地址。若 $64^s\le M$，其中至多一个地址是 $M$ 的倍数。蓝图换标对给定前缀是双射，故此事件的条件概率至多为 $\beta^s$。以 $5$ 至 $300000$ 的素数积为模数时可取 $s=71905$，更浅的地址均小于该模数。对增长的模数，令 $P_i=\lfloor(\ln i)^3\rfloor$，取 $M_i$ 为 $\operatorname{lcm}(1,\ldots,P_i)$ 的奇部。若 $M_i\nmid q_i$，在充分大的深度 $i$，每个合法后代都有 $y\ge\ln(i\ln64)>\ln i$，从而 $R(n)>C/(4\ln^2 i)$。素数定理给出 $\ln M_i\sim(\ln i)^3$。此时取 $s=\lfloor\log_{64}M_i\rfloor$，所得界比任意负幂下降得快，故最后异常深度的所有正阶矩有限。

对整条记录，按深度取事件 $\{\exists k\ge0:\ n=64^kq_i>5040,\ R(n)\le0\}$ 的并集。该并集也覆盖根据记录选定的停时与补零帧数，只要所选端点大于 $5040$。至 $2\cdot10^{29}$ 用 $71905$ 枚后缀门。从这里到 $10^{44}$ 有 $\ln i>67$，同一增乘界允许用 $5$ 至 $300763=67^3$ 的素数积，后缀取 $72102$ 门。再往后，令 $x=\ln i>100$、$z=\lfloor x^3\rfloor$。设 $h=\lfloor z/2\rfloor$。由阶乘赋值公式，$\binom{2h}{h}$ 的每个素数赋值至多为 $\lfloor\log_p(2h)\rfloor$，因此它整除 $\operatorname{lcm}(1,\ldots,z)$。因 $1\le j\le h$ 时 $(h+j)/j\ge2$，有 $\binom{2h}{h}\ge2^h$。去掉至多等于 $z$ 的二次幂因子，得 $M_i\ge2^{\lfloor z/2\rfloor}/z$。因 $x^3/156>2+\ln x/(2\ln2)$，下界给出 $\lfloor\log_{64}M_i\rfloor\ge x^3/13$，而 $M_i\le z!$ 保证这段后缀可放入 $i$ 帧。因 $\beta<e^{-2.2}$，此段每项小于 $i^{-1692}$。三段总和的上界为
$$
2\cdot10^{29}\beta^{71905}+10^{44}\beta^{72102}+\frac{(10^{44})^{-1691}}{1691}<10^{-69736}.
$$
固定版本的区间复算核对了全部 $64$ 个胞、两个后缀长度和这一数值界。 [区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/46bf3bbcbb5bfe1d553d9c6ddffb0dfda19242e6/experiments/quantum-geometry/replay/adaptive-octant-gates.py)

若从固定有限词典中独立抽取非空蓝图块，设最大块长为 $b$。若有权重为正且不交换的块 $U,V$，把最后 $2s$ 个块配成 $s=\lfloor\log_{64}M_i/(2b)\rfloor$ 对。此处 $i$ 数抽取的块，实际帧数至少为 $i$。固定较早的前缀，暴露每对的无序类型及其他类型的顺序。类型为 $\{U,V\}$ 的每对仍有两种等可能的顺序。它们长度相同，且每个蓝图角位给循环偏移增加该位编号减一，所以两种顺序到达同一偏移。不同顺序在同一位置产生不同门串。全部候选的后缀等长且不超过 $2bs$，故至多一个通过整除筛。对活跃对数的二项分布取平均，得概率上界 $(1-\pi_U\pi_V)^s$，其中 $\pi_U,\pi_V$ 为抽取权重。由 $\ln M_i\sim(\ln i)^3$，最后一个异常块号仍有所有正阶矩。若权重为正的块两两交换，将较短词从较长词的前端消去并归纳，可知所有词是同一个本原词的幂。从哨兵开始抽取这些块时，所得门流是纯周期流，可用 §39.11.1 的周期截止。

## 何时所有无记忆仪器都能被区分

若 $\sum_k r_k^2=\infty$，任取有限的统一预算 $n$ 与接受门槛 $a>0$。比较 $R_0=I/8$ 和 $R_1=(I+J)/16$，其中 $J$ 为全一矩阵。二者都满秩，且 $R_1^{\otimes n}\le(9/2)^n R_0^{\otimes n}$。任何一拍的“成功且报异址”都有正效应，两边对它取迹，除以各自的成功概率，就得接受后异址概率的比较式 $v_k^1\le(9/2)^n v_k^0/a$。不足 $n$ 份的实验可忽略补足的拷贝。

若 $\sum_k v_k^0=\infty$，独立性使仪器在 $R_0$ 上几乎必然无限次报异址，而理想路径始终对角。若该和有限，则 $\sum_k v_k^1<\infty$，仪器在 $R_1$ 上几乎必然仅有限次报异址；理想的异址概率却是 $7r_k^2/(4+7r_k^2)\ge 7r_k^2/11$，独立抽样几乎必然无限次报异址。这里用到的无穷次判据可直接从尾部概率看出。可和时，任意尾部至少出现一次的概率至多是尾和。发散时，在任一固定拍后永不出现的概率为零，因为各拍不出现的概率乘积为零。

因此，对于 $0<a<1$，存在一列无记忆仪器，使所有输入的无限路径误差随每次尝试的预算趋于零，**当且仅当** $\sum_k r_k^2<\infty$。在发散情形，每一台固定有限预算的仪器都至少在上述两态之一有总变差一。

**每次必须输出（$a=1$）会改变答案。** 仅考虑对角输入 $R_p=\operatorname{diag}(p,1-p,0,\ldots,0)$。每拍输出 $(0,0)$ 的概率 $f_k(p)$ 是至多 $n$ 次多项式。在 $n$ 份输入的基底字上，按零的个数合并测量效应的对角项，可把它写成 $n$ 次伯恩斯坦基底的线性组合，系数全在 $[0,1]$。前 $T$ 拍平均多项式的系数因此有收敛子列，极限仍是多项式 $f$。理想频率 $g(p)=p^2/[p^2+(1-p)^2]$ 是非多项式函数，故有有理数 $0<p<1$ 使 $f(p)\ne g(p)$。取子列长度 $T_j\ge2^j$，独立指示变量的平均方差至多为 $1/(4T_j)$。切比雪夫不等式和尾和界使观测频率沿这条子列几乎必然收敛到各自的极限 $f(p)$ 和 $g(p)$。于是无论阻尼如何安排，两种路径律都可由频率区分，最坏总变差为一。

## 带符号终端下的 Robin 极小余量 {#klein64-terminal-robin-mean}

本节推导由贡献者 loning 提出。

### 门群与奇余数的联合混合

沿用 §39.11 的公平门与左复合约定。把双侧算子写为 Hurwitz 单位对 $(l,r)$，同时变号给同一个算子。用坐标乘二后的整数 Hamilton 乘法枚举，门词 $(0,0)$、$(30,43)$、$(51,29)$ 的终端相同，后两词的两位整数分别为 $1963$、$3293$，且两数互素。三帧可达全部 $288$ 类，抵达恒等的词按地址模 $3$ 为 $0,1,2$ 分别有 $189,262,189$ 个。

对奇模 $d$ 作 Fourier 分解。在非零频率 $n$ 处，一个两帧块的算子取 $4096$ 个等权项的平均。数字 $64a+b$ 的项等于相应群平移乘以 $e^{2\pi i n(64a+b)/d}$。将零块与上面一个同终端块的项合并，范数至多为 $1-(2/4096)(1-|\cos(\pi nA/d)|)$，其中 $A$ 取 $1963,3293$ 中使 $nA$ 模 $d$ 非零的一个。拼接两帧块时，频率逐块乘以 $4096$。连续 $1+\lceil\log_{4096} d\rceil$ 块中，必有一次 $\|4096^j nA/d\|\ge1/(2\cdot4096)$，其中双竖线表示到最近整数的距离。否则各非零距离从至少 $1/d$ 起，每步恰扩大 $4096$ 倍。因此每组块积都有统一的严格收缩。零频处，三帧的群卷积在全部类上都有正的下界，指数趋于均匀。Fourier 反演给出每个余数与终端的联合概率误差 $O(\exp[-ct/(1+\ln d)])$。逆变换除以 $d$，故频率求和无需附加 $d$ 倍因子。

### 饱和值与整数极小点

令 $h=\ln64$、$C=e^\gamma$、$a=v_2(q)$、$H=2D(\operatorname{odd}q)$。把 $H$ 的奇约数和截到 $\exp(\sqrt t)$，逐项使用混合界。条件化的分母趋于 $1/288$，被截断部分按均匀整数的整除率 $1/d+64^{-t}$ 加总，再乘条件化的有界因子。于是
$$
\mathbb E[H\mid G_t=g]=2\sum_{d\ {\rm odd}}d^{-2}+O(e^{-c'\sqrt t})
=\pi^2/4+O(e^{-c'\sqrt t}).
$$
写 $x=\log_{64}q=t+\xi$，其中 $0\le\xi<1/6$，并记 $b=H2^{-a-1}$。精确余量为 $C\ln[h(x+k)]-H+b64^{-k}$。由约数和的调和上界 $b=O(t)$ 及相邻增量估计，取足够大的 $k=O(\ln t)$ 时，负的指数增量已小于正的对数增量，之后仍保持这个次序。因此只需在 $k=O(\ln t)$ 的范围取极小。在此范围作 Taylor 展开，误差为 $O((\ln t)^2/t^2)$，线性化极小值中的无量纲项为 $\xi+\min_{k\ge0}(k+(tb/C)64^{-k})$，线性模型的极小点同样在此范围内。

暂容许任意整数 $k$，令 $y=\log_{64}(63tb/(64C))$。比较相邻项，极小点可取 $k=\lceil y\rceil$，最小值为 $y+f(\lceil y\rceil-y)$，其中 $f(w)=w+(64/63)64^{-w}$，$0\le w\le1$。两端值相同，故可连续周期延拓。恢复 $k\ge0$ 时，改变量至多为常数倍 $(1+|y|)\mathbf1_{y<0}$。由 $H\ge2$ 和公平层的二赋值尾，给定任一终端时 $\Pr(y<-u\mid g)=O(64^{-u}/t)$ 对 $u\ge0$ 一致。因此裁剪的期望误差在原余量单位中为 $O(t^{-2})$。

### 共同周期与首谐波

固定少量开头门以逼近 $\xi$，固定少量末尾门以截断 $a$。在中间门串应用奇模与终端的联合混合，注意固定末尾门在奇模上为双射、在群上为平移。再用奇约数截断的期望尾界，可得给定任一终端时 $(\xi,a,H)$ 联合趋于 $(\log_{64}(1+U),A,2Y)$。其中 $U$ 在 $[0,1]$ 均匀，$\Pr(A=j)=2^{-j-1}$，$Y=\prod_{p\ {\rm odd}}D(p^{V_p})$ 的各 $V_p$ 独立且 $\Pr(V_p=v)=(1-1/p)p^{-v}$。三者独立。$\ln H$ 由 $H$ 的有界一阶矩得到一致可积性，$a$ 的几何尾也一致可积。令 $Z=\log_{64}[(63/(64C))Y2^{-A}]$，则
$$
P(s)=(2\ln2-1)/h+\mathbb E Z+\mathbb E f(-s-Z).
$$
连续周期平移一致连续，故相位子列的极限给出全部深度的余量渐近式。终端有限，余项对各终端一致。

记 $\tau=2\pi$、$\omega=\tau/h$。分别对 $w$ 与 $64^{-w}$ 积分得 $|\widehat f_1|=h/(\tau\sqrt{h^2+\tau^2})$。几何赋值给 $|\mathbb E e^{i\omega A\ln2}|=1/\sqrt3$。于是
$$
|\widehat P_1|
=\frac{h}{\tau\sqrt{3(h^2+\tau^2)}}\prod_{p\ {\rm odd}}
\left|(1-1/p)\sum_{v\ge0}p^{-v}\exp(i\omega\ln D(p^v))\right|.
$$
192 位区间计算对 $p\le10000$ 求和，把几何剩余质量压到 $2^{-128}$ 并计入实部和虚部。对遗漏素数，由 $\cos u\ge1-u^2/2$、$\ln D(p^{V_p})\le1/(p-1)$ 和 $\Pr(V_p>0)=1/p$，尾乘积的模介于 $1-\omega^2/[4(10000-1)^2]$ 与一之间。这给出 $\pi|\widehat P_1|>0.1534874353$。对任一连续实周期函数，将其值域中点移到零再按第一系数的相位积分，可得 $\max P-\min P\ge\pi|\widehat P_1|$。

## 留下未用的测量标签

若每拍必须输出，却可以把这拍用不完的标签留给下一拍，上述频率反例还约束什么设备？从原书的纯初态出发，各拍保留率已知，测两份独立拷贝的计算基就产生一个候选地址。也可让初始态任意而取所有 $r_k=0$。在这两个模型中，总接受同址、以概率 $r_k^2$ 接受异址，都给出正确的条件律。

每拍测 $2m$ 份新拷贝，把 $m$ 对标签依次入队。从队首开始检查，直到接受一对并输出，未检查的对留给后续各拍。若队列耗尽，就即时输出预设地址。允许队列随运行增长。把仪器与一条共享标签与随机数的理想无限输入流耦合，两条路径第一次可能不同，是理想采样器到第 $k$ 拍已需要超过 $mk$ 对的时候。

各拍的理想等待时间由独立输入流的连续片段给出，分别服从几何分布。成功率至少 $s=1/8$，故它们可逐拍由成功率固定为 $s$ 的独立几何等待时间控制。在对应的伯努利试验中，每组 $m$ 次的成功数 $X_j$ 独立且服从 $\operatorname{Bin}(m,s)$。若每个前缀都有 $\sum_{j=1}^k X_j\ge k$，则队中供给充足。置 $Y_k=1+\sum_{j=1}^k(X_j-1)$，首次供给不足恰使这个比较过程触及零。若 $0<\epsilon<1$ 且 $(1-s+s\epsilon)^m\le\epsilon$，则 $\mathbb E[\epsilon^{X_j-1}]\le1$。因此触零即停止的 $\epsilon^{Y_k}$ 期望始终至多为初值 $\epsilon$，而触零时其值为一。令拍数趋于无穷，可知整条路径误差至多为 $\epsilon$。取 $m=35$，因 $(701/800)^{35}<1/100$，**每拍至多 70 份新拷贝**便能把无限路径误差控制在 1% 以内。

### 已知缺失标号时的门记录 {#klein64-robin-erasure-codes}

沿用 §39.11 的 $U(8a+b)=(\min(a,b),\max(a,b))$ 和 $\rho$，记单帧的第 $i$ 个标号读数为 $V_i(g)=U(\rho^i g)$，其中 $i=0,1,2$。各读者只编码自己的记录。解码者收到两份带标号的消息后，必须辨认 $64^t$ 个门串之一，所以总位数至少是 $6t$。固定一侧每帧都读同一个非对角槽，仍有 $2^t$ 个门串，另一侧至少要发 $t$ 位。分别制备且无预共享纠缠的量子消息也满足这些界。固定一侧时，零误差要求另一侧的状态支撑彼此正交。遍历全体门串时，联合状态的支撑必须彼此正交。把经典消息编码为正交基态即得到相应的量子构造。

对两名读者，把各自的 $36$ 个槽作为二部图两侧的顶点，以 $(V_0(g),V_1(g))$ 为边。列举 $64$ 个门得到四条三边路、四条单边、三个四边环和三个十二边环。编码给每个顶点分配一个消息，使各边在 $K_{2^j,2^{6-j}}$ 中对应不同的消息对。取 $j=1,2,3$，在目标图的两侧分别给顶点配对，便把边划为 $16$ 个四边方块。方块的网格依次为 $1\times16$、$2\times8$、$4\times4$。在每种网格里取三组不重叠的方块，每组用同一行的三个方块。它们共用一个左顶点，依次绕行可用十二条不同的边形成闭迹。将三个十二边环分别放入这些闭迹。余下七块中，三块各容一个四边环，四块各容一条三边路及其补边。$j=4,5$ 交换两侧即可。于是单帧的各档 $(j,6-j)$ 均可实现。对 $t$ 帧，给第一读者选取 $[t,5t]$ 内的总位数，使其互补预算适合第二读者，再分成 $t$ 个介于 $1$ 与 $5$ 的整数。

下表给出单帧编码实例。按 $0\le a\le b\le7$ 的字典序排列槽。字符串的每个字符代表一份消息，数字及 A 至 V 依次代表整数 $0$ 至 $31$。

| 每帧位数 | 读者 0 | 读者 1 | 读者 2 |
| --- | --- | --- | --- |
| $(3,3)$ | 602042276434571610755613346135672606 | 123635765507443110006526213542771347 |  |
| $(1,5,5)$ | 000000000010101010111111101111110001 | S0123456T789ABCSDEFGHTIJKLUMNOUPQVRV | S0123456S789ABCTDEFGHUIJKLTMNOUPQVRV |
| $(2,4,4)$ | 010010000121213130333323313222220112 | B5F9D53CADB4367B20821A16A7EC04EE98F8 | 6551186764DBAC4CFD97EB209FCE03B328A8 |
| $(3,3,3)$ | 532214120304755507173026606153664474 | 同读者 0 | 同读者 0 |

逐个枚举 $g=0,\ldots,63$，在每份槽内取从零计的下标 $a(17-a)/2+b-a$。三路编码的每行任选两列都给出 $64$ 个不同消息对，两路编码行也给出 $64$ 个。三名读者要求任意两路恢复时，逐对的下界给出各 $c_i\ge t$，且任意 $c_i+c_j\ge6t$。若最短预算至少为 $3t$，每帧用共用的三位表。否则将最短预算写成 $t$ 个介于 $1$ 与 $3$ 的整数之和。循环平移读者标号，让预算最短者使用第一列，每帧采用相应行。另两路各用互补预算，由逐对不等式知都能满足自己的预算。加起三对下界得到总预算至少为 $9t$，共用表恰能达到。

第 20 层的固定区间复算给出唯一能使补零射线达到 $R<0.155$ 的父址 $q_*$。它补一帧零后的余量在 $(0.15452890,0.15452891)$ 内。次优候选大于 $0.15535445$，补至少两帧的统一下界大于 $0.1655$。每名读者只报告整段 $V_i$ 记录是否与 $q_*$ 匹配。两份匹配逐帧确定真实有序门，从而确定父址。目标的三份视图分别有 $18,17,19$ 个非对角槽，因此任一单路视图都可由不同的父址产生。若一名读者发零位，含此人的任意一对就不能总是判对阈值。每人发一位达到了下界。 [第 20 层余量的固定复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8e2d6b19d20e75f27d520b28017335cd6b963721/experiments/quantum-geometry/replay/robin-depth20-minimum.py)

**已知擦除位置（Loning）。** 公平门下，共用三比特表的任意两路消息独立均匀，第三路由这两路确定。逐帧给出缺失标号时，擦除的位置可以因帧而异。若某一路被替换且替换位置未知，门 $1,8$ 的第 $0$ 路观察相同。拼合来自两门的第 $1,2$ 路消息，所得三元组对任一门都只需替换一路。即使消息长度不限，接收者也无法保证恢复。对深度 $20$ 的阈值，转置 $q_*$ 的一个非对角槽可产生第 $0$ 路相同而阈值判定不同的地址，同一个拼合论证仍成立。

**第 $0$ 路另测一个余数。** 固定 $q_*=2523759673263656795310646970031865500$ 的第 $0$ 路无序记录。它有 $18$ 个可独立转置的非对角槽。对从右往左第 $j$ 帧的有序槽 $(a,b)$，转置给父址增加 $\Delta_j=7(b-a)64^j$，其中最右帧为 $j=0$。从只含 $0$ 的表开始，对每个 $\Delta_j$ 同时保留表中原有项及每项加 $\Delta_j$ 所得的新项，即逐一得到 $2^{18}$ 个差。逐项取余可核对，模 $21645$ 只有空转置给余数零，且 $21645$ 整除 $q_*$。每个 $2\le m<21645$ 都整除其中一个非零差。因此 $21645$ 是只在这一路末尾加一个余数便能唯一识别 $q_*$ 的最小模数。

### 用独立的层析记录估计异址权重

对任意未知混态，只要 $U=\sum_{k\ge1}r_k^2/k<\infty$，也能用经典记忆把整条路径误差任意压低。对角地址仍用两份标签匹配来抽取，只估计会随退相干逐渐减轻的异址权重。每拍另用 $M$ 份独立拷贝测量三个量子比特的 $d^2-1$ 个非恒等泡利串，每个串用相同份数。取 $M$ 为 $d^2-1$ 的倍数。第 $k$ 拍用截至当时的符号均值作线性重构，并按 Frobenius 范数投影到密度矩阵集合，得 $\widehat R_k$。每个均值的方差至多 $(d^2-1)/(Mk)$。泡利正交性和闭凸集最近点投影的收缩性给出 $\mathbb E\|\widehat R_k-R\|_F^2\le C/(Mk)$，其中 $C=(d^2-1)^2/d$。[Guţă 等，投影最小二乘态层析](https://arxiv.org/abs/1809.11162)

另用每拍 $2m$ 份拷贝向队列供应 $m$ 对计算基标签。每次取出队首标签时，按当前的拍数 $k$ 抛一枚独立的公平硬币。第一支仅在标签相等时接受，第二支以概率 $r_k^2|\widehat R_{k,ij}|^2$ 输出各异址 $(i,j)$，其余拒绝。第二支的概率和至多为 $\operatorname{tr}(\widehat R_k^2)\le1$。给定整条层析记录，候选流仍独立；无限供应时各拍的接受地址独立，权重分别为 $p_i^2$ 与 $r_k^2|\widehat R_{k,ij}|^2$。每次成功率至少 $s=1/(2d)$，队列耗尽的路径误差按上式取为 $\epsilon$。

给定层析记录，理想与估计分布的概率平方根分别来自两个非负振幅向量。两者的对角分量均为 $p_i$，异址分量分别为 $r_k|R_{ij}|$ 与 $r_k|\widehat R_{k,ij}|$，各自除以自身范数后得到概率平方根，二者归一化之前的范数都至少为 $1/\sqrt d$。归一化后两向量的欧氏距离至多为 $2\sqrt d\,r_k\|\widehat R_k-R\|_F$。平方 Hellinger 距离等于该距离平方的一半。独立分布的亲和度（各分量概率平方根的内积）按拍相乘，故乘积分布的平方 Hellinger 距离至多为逐拍之和。用总变差至多为 Hellinger 距离的 $\sqrt2$ 倍，对层析记录取期望，得到全路径总变差至多 $\epsilon+2\sqrt{dCU/M}$。同一界对所有有限前缀成立，而有限坐标事件生成路径空间，故可取无限时域。每拍总用量的硬上限是 $M+2m$。例如对每个固定的 $\beta>0$，取 $r_k=k^{-\beta}$ 都给出 $U<\infty$，所需预算可以依赖 $\beta$。

### 记忆维数固定时的窗口频率

这个缓存可保存任意多的经典标签。再考虑每拍都用同一仪器、每拍必须输出、每拍至多取 $n$ 份新拷贝的设备，其所有跨拍存储（含经典控制状态）都装在 $D$ 维量子记忆中。对前面的二点对角态 $R_p$，只有至多 $(n+2)D^2$ 个参数可能避开以下频率检验。

记 $A=(0,0)$。输出 $A$ 时的未归一化记忆更新 $T_p$ 作用在 $L=D^2$ 维自伴矩阵实空间上。给定一个输入基底字，更新是固定的线性映射；对长 $n$ 的基底字按其伯恩斯坦权重求和，$T_p$ 每个矩阵元都是次数至多 $n$ 的多项式。若窗口开始时的条件记忆态为 $\sigma$，则前 $l$ 拍全为 $A$ 的概率为 $\operatorname{tr}(T_p^l\sigma)$。令 $H_p(z)=\det(zI-T_p)=\sum_{l=0}^L c_l(p)z^l$。每个不重叠的 $L$ 拍窗口记录

$$
Z=\sum_{l=0}^L c_l(p)\,\mathbf1\{\text{窗口前 }l\text{ 拍全为 }A\},
$$

其中空串计为一。由凯莱–哈密顿定理，给定此前记录，模拟器的条件均值是 $\operatorname{tr}(H_p(T_p)\sigma)=0$。故不同窗口的量两两不相关，且对固定 $p$ 一致有界。$N$ 个窗口的样本均值方差为 $O(1/N)$，故样本均值沿 $N=2^j$ 几乎必然趋零。理想窗口则独立，其平均量沿同一子列几乎必然趋于 $H_p(g(p))$。

写 $P=p^2,\ Q=p^2+(1-p)^2$。主子式展开给出 $\deg c_l\le n(L-l)$。于是 $Q^LH_p(P/Q)$ 次数至多 $(n+2)L$，模 $Q$ 后只余 $P^L$。因为 $P,Q$ 互素，该多项式非零。在其有限个根之外，上述极限频率使两条路径律互相奇异。根处该检验没有结论。这个界约束时齐设备及每次实际输出的硬预算；若允许为一个输出反复掷币直到停机，有理函数币另有有限自动机构造。[Mossel 与 Peres，*New coins from old*](https://arxiv.org/abs/math/0304143)

### 实测窗口的 Robin 整除筛 {#klein64-robin-record-window}

本节推导由贡献者 loning 提出。

保留有序地址后，可以检验实测窗口中是否有严格负余量。取同一份蓝图在连续 $W\ge1$ 个整帧深度的记录，分别按三种初始循环标号解读。每种读法在整条蓝图的起点从哨兵 $1$ 起，带着已读前缀的地址进入所选窗口，再按 $q\gets64q+g$ 追加该帧的算术门 $g\in\{0,\ldots,63\}$。记 $C=e^\gamma$、$D(n)=\sigma(n)/n$，把合法整数 $n>5040$ 的 Robin 余量写作 $R(n)=C\ln\ln n-D(n)$。

先求非正余量所需的整除条件。设 $y=\ln\ln n\ge31$，某个素数 $p$ 满足 $p^{e+1}\le106y^3$，其中 $e=v_p(n)$。乘上 $p^{12}$ 只改变这一项的约数比，给出
$$
\frac{D(p^{12}n)}{D(n)}
=1+\frac{1-p^{-12}}{p^{e+1}-1}>1+\frac{d}{y^3},
\qquad d=\frac{4095}{4096\cdot106}.
$$
令 $y'=\ln\ln(p^{12}n)$。由 $\ln(1+u)\le u$ 得 $y'-y\le12e^{-y}\ln(106y^3)$。Axler 定理 2 给出 $D(p^{12}n)/C<y'+0.0094243/(y')^2$，故
$$
\frac{y^2 R(n)}C >
\frac{d-0.0094243-12y^2e^{-y}\ln(106y^3)}{1+d/y^3}
>\frac{1}{200000}.
$$
最后一步中，$y^2e^{-y}\ln(106y^3)$ 在 $y\ge31$ 上递减，乘上 $12$ 后在 $31$ 处小于 $12\cdot31^2\cdot16/10^{13}$。对 $y<31$ 的合法整数，Morrill–Platt 定理 5 直接给出 $R(n)>0$。所以若 $R(n)\le0$，每个不超过 $Q=106\cdot31^3=3157846$ 的素数幂都整除 $n$。 [Axler 定理 2](https://doi.org/10.1007/s11139-022-00683-0) · [Morrill–Platt 定理 5](https://math.colgate.edu/~integers/v28/v28.pdf#page=6)

令 $M$ 为 $\operatorname{lcm}(1,\ldots,Q)$ 的奇部。可用埃拉托斯特尼筛列出 $3$ 到 $Q$ 的奇素数，从各 $p$ 开始反复乘 $p$，直到再乘一次会超过 $Q$。所得 $227380$ 个最大幂的整数乘积有 $4555847$ 个二进位，故 $64^{759307}<M<64^{759308}$。补零乘上的是 $64$ 的幂，故只需保留 $M\mid q$ 的帧。若两次保留相隔 $h$ 帧，中间所读门的六十四进制数值 $z$ 满足 $0\le z<64^h$ 且 $M\mid z$。当 $z=0$ 时，两址属于同一段连续补零。当 $z>0$ 时，$z\ge M$ 迫使 $h\ge759308$。因此每种标号在窗口内至多保留 $\lceil W/759308\rceil$ 段。

设一段在窗口内的第一个地址为 $b$，实际读到 $b,64b,\ldots,64^s b$。由于 $M\mid b$，有 $b>5040$。沿用 §22.4 的整数比较法，令 $u_j=\lfloor\log_2 b\rfloor+6j$，取首个满足 $63\sigma(\operatorname{odd} b)/(b64^{j+1})\le18/u_j$ 的下标 $k$，其中 $\operatorname{odd} b$ 是 $b$ 的最大奇因子。余量在 $k$ 以前严格下降，从 $k+1$ 起严格上升。检验整条射线时只需取 $k,k+1$。检验实测端点时取 $\min(k,s),\min(k+1,s)$ 并去重。两份列表各有至多 $6\lceil W/759308\rceil$ 项。严格负值可由有理上界认证，实际最小余量恰为零时，列表仍可生成，符号细化可能一直继续。 [§22.4 的相邻极小值推导](ch22-s04-critical-line-and-rh.md#sec-ch22-4)

### 让仪器读公共时钟

若允许仪器根据拍数更换测量，仍能在有限窗口中找到可区分的频率。公共时钟只提供拍数。任何根据以往读数作出的选择都须由那 $D$ 维记忆承载。取 $D=1$ 为例，每拍概率是次数至多 $n$ 的多项式。沿某列拍数其系数收敛，极限仍是多项式，因而只能在有限多个 $p$ 与理想频率 $P/Q$ 相等。对于更大的记忆，把单拍读数换为窗口前若干拍全为 $A$ 的指示量即可。

仍令 $L=D^2$。选 $h_0=0$，递推 $h_{i+1}=h_i+1+\lfloor(n/2)\sum_{j=0}^i h_j\rfloor$，直至 $i+1=L$。取长度 $h_L$ 的不重叠窗口。在每个窗口内，给定输入基底字，各拍对应于输出 $A$ 的记忆更新都是有限维、完全正、迹不增的映射。它们位于紧集，可以选取同一个窗口子列，使每个偏移和每个基底字的映射都收敛。将极限映射按输入字概率混合再顺序复合。记 $v_h(p)$ 为取迹后的行向量，其与窗口初态配对，给出前 $h$ 拍全为 $A$ 的概率。向量各元是次数至多 $nh$ 的多项式，$v_0$ 是迹。

在有理函数域 $\mathbb R(p)$ 上，$L+1$ 行 $v_{h_0},\ldots,v_{h_L}$ 必线性相关。令 $r$ 是首个可用此前各行线性表示的下标，取前 $r$ 行的非零 $r$ 阶子式 $\Delta$。用克拉默法则清除分母，得到 $\Delta v_{h_r}=\sum_{j<r}\Delta_j v_{h_j}$，其中 $\Delta_j$ 是多项式，$\deg\Delta\le n\sum_{j<r}h_j$。理想路径以 $(P/Q)^h$ 替代这些行。由此得到的差乘以 $Q^{h_r}$ 等于

$$
W=\Delta P^{h_r}-\sum_{j<r}\Delta_j P^{h_j}Q^{h_r-h_j}.
$$

和式可被 $Q^{h_r-h_{r-1}}$ 整除。这个因子的次数严格大于 $\deg\Delta$，并且 $P,Q$ 互素，故 $W$ 非零。将同一线性组合施于窗口的前缀指示量。对每个固定 $p$，沿所选子列，模拟器的条件均值对所有窗口初态一致趋零。减去条件均值后，各窗口读数是有界鞅差，因此沿 $2^j$ 个所选窗口的样本均值仍几乎必然趋零。理想路径的窗口独立，极限为 $W/Q^{h_r}$。于是即便设备由公共时钟驱动，在 $W$ 的有限个根之外，路径总变差仍为一。

### 第一枚异址胞何时出现

若允许保存任意多的量子寄存器，最大混合态附近仍有一个限制。设每拍必须输出、每拍至多取 $n$ 份新拷贝、初始设备与未知输入无关。令 $S_T=\sum_{k\le T}r_k^2$。若 $\limsup_T S_T/T>0$（例如一直完整保留相干），则对任意这样一台设备，所有混态上的无限路径误差的上确界都是一。

取 $R_0=I/d$，并设 $R_\theta=[I+\theta(|0\rangle\langle1|+|1\rangle\langle0|)]/d$，其中 $0<\theta<1$。理想模型在 $R_0$ 上只报对角胞，在 $R_\theta$ 上第 $k$ 拍的异址概率是 $2\theta^2 r_k^2/(d+2\theta^2 r_k^2)$。截至第 $T$ 拍，模拟器中任一输出事件 $E$ 对应至多 $nT$ 份输入上的测量效应 $0\le F\le I$，因为可把中间操作与读数一起并入一次测量。记其模拟概率为 $u_\theta(E)$。令 $N=nT$，$B=(dR_\theta)^{\otimes N}$。对归一化迹用柯西–施瓦茨，并用 $F^2\le F$，得到

$$
u_\theta(E)^2\le (1+2\theta^2/d)^{nT}u_0(E).
$$

选取递增的 $T_j$，使 $S_{T_j}\ge cT_j$（某个 $c>0$）且 $S_{T_{j-1}}/S_{T_j}\to0$。令 $E_j$ 表示第一次报告异址发生在 $(T_{j-1},T_j]$。这些事件两两不交，故 $u_0(E_j)\to0$。对任意固定 $K>0$ 取 $\theta_j^2=K/S_{T_j}$，舍去不满足 $\theta_j<1$ 的有限前缀。上式的因子至多为 $\exp(2nK/(dc))$，故模拟器在 $R_{\theta_j}$ 上报告 $E_j$ 的概率也趋零。理想路径在前一窗口末端前出现异址的概率至多为 $2\theta_j^2S_{T_{j-1}}/d\to0$，至 $T_j$ 仍未出现的概率至多为 $\exp[-2K/(d+2)]$。于是路径误差的上确界至少为 $1-\exp[-2K/(d+2)]$。令 $K$ 任意增大即得结论。这里见证输入随窗口而变，推导给出的是一致误差的上确界。

这两种估计恰好判定了幂律保留率 $r_k=k^{-\beta}$（$\beta\ge0$）：对每个固定的正指数，经典记录已足以一致逼近无限路径；在 $\beta=0$，任意量子记忆仍有最坏误差上确界一。

### 对数衰减下的分块采样

取平方保留率 $r_k^2=1/\log(ek)$，其中 $\log$ 为自然对数。前面的 $U$ 发散。此时对任意 $\epsilon>0$，仍能用持久经典记录把无限路径总变差一致控制在 $\epsilon$ 内，对所有八维态都适用。设备每拍必报一个地址，且每拍的新拷贝数至多为固定的 $n(\epsilon)$。做法是每块独立测量一组样本，一次生成整块候选。先对该组测量的随机性取平均，再比较不同块的乘积分布。[原始手工推导](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7412882776)

**储备下一块候选。** 对 56 个有序异址各取 $R_{ij}$ 的实部和虚部，得到 112 个实参数 $\theta$。写 $E_{ij}=|i\rangle\langle j|$，测量 $(E_{ij}+E_{ji})/2$ 与 $(E_{ji}-E_{ij})/(2\mathrm i)$ 的期望分别是实部与虚部，两种读数均在 $[-1/2,1/2]$ 内。各坐标用不同拷贝，即使有共轭关系也逐个独立取样。分块 $2^j\le k<2^{j+1}$，$j\ge0$。第 $j$ 块长 $B=2^j$，设 $t=t_j=(1+j\log2)^{-1}$，故 $r_k^2\le t$。备 $M=CB$ 个候选和每坐标 $N=KB$ 个独立观测，$C,K$ 为待选正整数。理想辅助实验为每个坐标准备 $M$ 枚独立的 $\mathrm{Bernoulli}(t\theta^2)$ 硬币，所有坐标和块之间也独立。

消耗候选时，等概率选择对角分支或 112 个坐标分支之一。对角分支测两个独立计算基标签，匹配 $i$ 即接受 $(i,i)$。坐标分支取该候选的相应硬币，再按 $r_k^2/t$ 独立稀释，成功即接受其所属 $(i,j)$。一次尝试的各地址权重正比于 $R_{ii}^2$ 和 $r_k^2|R_{ij}|^2$。无限候选时，接受后才走到下一拍，独立的新候选给出目标的乘积律。有限块若候选用尽，就按固定地址补全该块，下一块重新开始。每个候选仅由对角分支贡献的成功概率就至少为 $b=1/(113\cdot8)$。若 $Cb\ge2$，块内理想候选未供足 $B$ 次接受的概率至多 $\Pr(\mathrm{Bin}(CB,b)<B)\le e^{-CbB/8}$。这些概率在所有块上的和可随 $C$ 增大而任意小。对真实设备和这个有限块理想实验使用同一个后处理，包括缺货时的补位，TV 不会增大。

**可观测的硬币制备。** 以下固定一个坐标。设 $T$ 为其 $N$ 个有界独立观测的均值，取 $A\ge8$，$\ell_j=A+8\log(j+2)$，$\tau_j=\sqrt{\ell_j/N}$。令 $q=tT^2\mathbf1_{|T|\ge\tau_j}$。给定 $T$，独立抽取 $M$ 枚成功率为 $q$ 的硬币。比较的是把 $T$ 积分后的整块分布与 $M$ 枚成功率 $p=t\theta^2$ 的独立硬币。每块、每坐标另取一组独立观测，故这些整块分布可以相乘。下文的隐含常数均为固定数值常数，与态、块数及 $A,C,K$ 无关。

**零点和过渡区。** 若 $|\theta|\le\tau_j/2$，Hoeffding 给出误触概率 $\Pr(|T|\ge\tau_j)\le2e^{-\ell_j/2}$。与全零阵列比较得该块 TV 至多 $2e^{-\ell_j/2}+Mt\theta^2$。若 $\tau_j/2<|\theta|\le2\tau_j$，对两个阵列分别以全零作比较，TV 至多 $Mt(2\theta^2+1/N)\lesssim Mt\theta^2$，因为 $\operatorname{Var} T\le1/N$。$\tau_j$ 递减。对非零 $\theta$，若 $J$ 是最后一个满足 $|\theta|\le2\tau_j$ 的块，则
$$
\sum_{j\le J} C2^j t_j\theta^2\ \lesssim\ C2^J\theta^2/(1+J)\ \lesssim\ (C/K)\ell_J/(1+J)\ \lesssim\ (C/K)(A+1).
$$
这个几何和估计可在 $J/2$ 处分段直接验证。若没有此类块就取空和。若 $\theta=0$，仅余可和的误触项。

**大于阈值的块。** 若 $|\theta|>2\tau_j$，在证明中令 $e=T-\theta$，$e'=e\mathbf1_{|e|\le|\theta|/2}$，并把 $q$ 换为 $q'=t(\theta+e')^2$。两者只可能在 $|e|>|\theta|/2$ 时不同，这给整个块至多 $2e^{-2\ell_j}$ 的耦合误差。设备始终只使用可计算的 $q$。令 $V=\sqrt M(q'-p)/\sqrt{p(1-p)}$，$V'$ 为其独立拷贝。对一枚硬币将两个似然比相乘后在目标律下取期望，再取 $M$ 次乘积，可得边缘混合块相对理想块的散度
$$
1+\chi_j^2=\mathbb E(1+VV'/M)^M\le \mathbb E e^{VV'}.
$$
因 $p\le1/4$、$|e'|\le|\theta|/2$，有 $|V|\lesssim\sqrt{Mt}\,|e|$。Hoeffding 的尾界给每个整数 $h\ge1$ 的矩界 $(\mathbb E|V|^h)^{1/h}\lesssim\sqrt{hMt/N}$。又有 $|\mathbb Ee'|=|\mathbb E[e\mathbf1_{|e|>|\theta|/2}]|\le2\mathbb Ee^2/|\theta|$。展开 $q'-p$ 得 $(\mathbb EV)^2\lesssim Mt/(N^2\theta^2)$。在指数级数中，一次项是 $(\mathbb E V)^2$；由 $h!\ge(h/\mathrm e)^h$ 和矩界，从二次项起的绝对和为 $O((Mt/N)^2)$，只要 $C/K$ 小于某个固定正数。综上
$$
\chi_j^2\ \lesssim\ \frac{Mt}{N^2\theta^2}+\left(\frac{Mt}{N}\right)^2.
$$
若 $J_*$ 是首个强信号块，对随后各块 $(K2^j)\theta^2\ge 4\ell_{J_*}2^{j-J_*}$。第一项之和为 $O(C/K)$，第二项之和为 $O((C/K)^2\sum_j t_j^2)$。由于 $t_j=(1+j\log2)^{-1}$，这里的平方和有限。乘积的 $1+\chi^2$ 是各因子的乘积，对任意多个强信号块，TV 因而至多为 $\frac12\sqrt{\exp[O(C/K+(C/K)^2\sum_jt_j^2)]-1}$。该界对块数一致，故同样控制无限乘积（有限前缀的 TV 上确界即全路径 TV）。可和的截断耦合误差另加一次。

**硬预算与量词。** 先选 $C$ 使所有块的理想缺货概率之和小于 $\epsilon/3$。再选 $A$ 使 112 个坐标的全部误触和截断尾概率总和小于 $\epsilon/3$。最后选 $K$，使 $C/K$ 满足矩级数约束，且所有弱块的 $O((C/K)(A+1))$ 与所有强块的乘积 TV 界加总后小于 $\epsilon/3$。三次选择均与 $R$ 无关。每块的下一块库存可分摊到本块各拍，每拍准备两份下一块的单位预算；首拍另提供首块自己的单位预算。所以每拍至多消耗 $3(112K+2C)$ 份状态，所有量子输入都可在到达时测成经典记录。由此处理了零相干、任意小的非零相干，以及在给定估计条件下抽样所产生的块内相关性。

### 哪些保留率日程允许有限的逐拍预算？ {#sec-klein64-critical-factory}

设 $a_k=r_k^2\in[0,1]$ 是事先给定的日程。仪器须在第 $k$ 拍输出该拍的选胞地址。每拍至多取 $n$ 份新拷贝，允许跨拍保存记录。将各拍按长度 $2^j$ 分块，记块内平均保留权重与越过阈值的块数为

$$
 A_j=2^{-j}\sum_{k=2^j}^{2^{j+1}-1}a_k,\qquad N(t)=\#\{j\ge0:A_j\ge t\}.
$$

下面的手工推导给出一个充要条件。任给误差 $\epsilon>0$，存在只用经典记忆的有限逐拍预算，使无限路径的总变差对所有八维混态都至多为 $\epsilon$，当且仅当

$$
 \sup_{0<t\le1}t\log(1+N(t))<\infty .
$$

预算可依赖日程和精度。若该上确界无穷，每个有限逐拍预算的设备即使带任意量子记忆，其路径误差在输入态上的上确界也是一。条件允许偶尔出现孤立的高保留率。对于连续施加去相干信道得到的单调不增日程，$a_{2^{j+1}}\le A_j\le a_{2^j}$，且 $A_j$ 本身不增。于是计数条件等价于 $\sup_j A_j\log(j+2)<\infty$，也就是忽略有限初段后 $r_k^2\log\log k$ 有界。特别地，$r_k^2\sim\kappa/\log\log k$ 允许每拍用固定数量的拷贝。构造用到光滑函数的 Bernstein 硬币制备方法。[光滑 Bernoulli 工厂](https://doi.org/10.1007/s00365-010-9108-5)

**在已知尺度上产生平方概率。** 取一个非对角元的实部或虚部 $\theta$。以对应可观测量 $O$ 作二元测量，效应为 $I/2\pm O$，所得正号的概率为 $p=1/2+\theta$。假设先导记录给出 $0<z\le1/2$，且 $1/2\le|\theta|/z\le3/2$。取固定的三阶连续可微函数 $F$，在 $1/2\le|u|\le3/2$ 时等于 $u^2/8$，在全实轴上取值介于 $\delta$ 与 $1-\delta$ 之间，其中 $\delta>0$。可在 $2/5<|u|<2$ 内用光滑截断将这个二次式与正常数相接。令 $f(x)=F((x-1/2)/z)$，故 $\|f^{(a)}\|_\infty\le D z^{-a}$，$1\le a\le3$。下文的常数 $D$ 与输入态及 $z$ 无关。

用 $m$ 个符号的正号比例 $x$ 定义系数 $c_m(x)=f(x)-x(1-x)f''(x)/(2m)$。在 $2m$ 个符号中给定正号总数 $h$，写 $x=h/(2m)$。取均匀的 $m$ 元子集，记其正号比例为 $Y$。超几何分布给出 $\mathbb EY=x$ 和 $\operatorname{Var}Y=x(1-x)/(2m-1)$。不放回抽样的 Hoeffding 界给出 $\mathbb E|Y-x|^3\le Dm^{-3/2}$。将 $f(Y)$ 在 $x$ 处展开至二阶，并用 $x(1-x)f''(x)$ 的 Lipschitz 常数至多 $Dz^{-3}$，得到

$$
|c_{2m}(x)-\mathbb E[c_m(Y)\mid h]|\le Dz^{-3}m^{-3/2}.
$$

这里二阶项相消后只余 $O(z^{-2}m^{-2})$。条件期望是由 $h$ 算出的有限和。升阶恒等式及用到的两个阶乘矩有冻结声明。[Bernstein 升阶](lean:D5/S3/Analytic/SeriesInequalities/OccilBernsteinDegreeElevation.degree_elevation) · [阶乘矩](lean:D5/S3/Analytic/SeriesInequalities/OccilBernsteinDegreeElevation.factorial_moments)

取 $m_0=\lceil L/z^2\rceil$、$m_i=2^im_0$。记从 $m_{i-1}$ 到 $m_i$ 的上述系数差为 $\Delta_i$，则 $|\Delta_i|\le d_i=DL^{-3/2}2^{-3(i-1)/2}$。选定足够大的 $L$，使 $S=\sum_{i\ge1}d_i<\delta/4$ 且 $|c_{m_0}-f|<\delta/4$。以概率 $2d_i$ 选第 $i\ge1$ 层，读入 $m_i$ 个符号，以概率 $1/2+\Delta_i/(2d_i)$ 输出 1。余下概率选第零层，以概率 $(c_{m_0}-S)/(1-2S)$ 输出 1。各概率均在 $[0,1]$ 内。逐层求期望时，低一层的条件期望恰与该层抵消。由于 $\mathbb E c_m$ 在样本比例上趋向 $f(p)$，输出 1 的概率恰为 $\theta^2/(8z^2)$。取 $s=5/4$，层数的几何尾给出所用符号数的 $s$ 阶矩至多 $D z^{-2s}$。若每个候选仅以概率 $tz^2$ 启用该过程，其余输出零，则成功率为 $t\theta^2/8$，成本 $W$ 满足

$$
\mathbb EW\le Dt,\qquad \mathbb EW^s\le Dt z^{-2(s-1)} .
$$

**按块平均值分配先导精度。** 计数条件等价于存在 $c>0$ 使 $\sum_{A_j>0}\exp(-c/A_j)<\infty$。若此和有限，它逐项控制 $N(t)e^{-c/t}$。反过来，若计数上界为 $K$，按 $m\le1/A_j<m+1$ 分组。每组至多有 $e^{K(m+1)}$ 项，取 $c>K$ 即可求和。固定这样的 $c$，取 $L_j=A+2c/A_j$，零平均值块取 $L_j=\infty$。为使先导阈值随块长平稳变化，取

$$
 \ell_j=\min\{A+j,\min_{0\le i\le j}(L_i+j-i)\},\qquad A\ge8 .
$$

于是 $\ell_j\ge A$、$\ell_{j+1}\le\ell_j+1$、$A_j\ell_j\le A+2c$。把每个 $L_i$ 对后续块的贡献按几何级数求和，得 $\sum_j e^{-\ell_j/2}\le(e^{-A/2}+\sum_i e^{-L_i/2})/(1-e^{-1/2})$。给块 $B=2^j$ 的每个实坐标准备 $PB$ 个独立先导符号。记正号比例减去 $1/2$ 为 $T$，令 $\tau_j^2=\ell_j/(PB)$。Hoeffding 界给出全部 112 个坐标、所有块满足 $|T-\theta|\le\tau_j/2$ 的例外概率至多 $224\sum_j e^{-\ell_j/2}$。在此好事件上，若 $z=|T|\ge\tau_j$ 就启用精确平方硬币，否则该坐标返回零且 $|\theta|\le3\tau_j/2$。

**一拍何时采够候选？** 复用 113 个等概率分支，每个候选独立准备两个基测量标签。对角分支若两标签相同，再以概率 $1/8$ 保留匹配。第 $k$ 拍的每个坐标分支用 $t=a_k$ 生成成功率 $a_k\theta^2/8$ 的比特。这使理想候选中各地址的相对权重恰给出 $q_k$。记住第一个合格候选，继续到本拍首个保留的对角匹配才结束这批候选。此时一定已有结果。批长 $G_k$ 独立于坐标符号和激活随机数，各拍独立，服从参数 $b_R=(\sum_i p_i^2)/(8\cdot113)\ge b=1/(8\cdot113\cdot8)$ 的几何分布。每块准备 $CB$ 个候选，$Cb\ge2$ 时，$\sum_{B\le k<2B}G_k>CB$ 的概率至多 $e^{-CbB/8}$，因为 $CB$ 个候选中的对角匹配数服从二项分布。

给每拍想象一条新的独立候选流。精确启用的坐标与理想路径共用结果，未启用的坐标只在理想比特成功时可能产生差异。每拍所比较的候选数均值至多 $1/b$。固定 $\theta\ne0$，记 $J$ 为满足 $2^j\theta^2\le 9\ell_j/(4P)$ 的最后一块。因 $\ell_j\le A+j$，这样的块只有有限个。对 $j\le J$ 有 $\ell_J/\ell_j\le1+(J-j)/A$。于是所有未启用块中漏掉理想比特的总概率至多

$$
 D\theta^2\sum_{j\le J}2^j A_j
 \le D(A+2c)\theta^2\,2^J/\ell_J
 \le D(A+2c)/P .
$$

没有这样的块时此项为零，$\theta=0$ 时理想比特本来就恒为零。

每坐标每块另备 $QB$ 个新符号。在给定好先导记录后，将每个启用坐标在该拍所有 $G_k$ 个候选上可能消耗的符号数全计入 $Y_k$，包括其他分支的备用符号。各拍这些上界独立。由 $G_k$ 与潜在成本独立、其 $s$ 阶矩一致有界，及 $(\sum_{l=1}^g w_l)^s\le g^{s-1}\sum_{l=1}^g w_l^s$，有 $\mathbb E Y_k\le Da_k$、$\mathbb E Y_k^s\le Da_k z^{-2(s-1)}$。取 $Q\ge2D$，先用联合界估计单拍成本超过 $QB$，再对截于 $QB$ 的独立成本之和用切比雪夫不等式。由 $y^2\mathbf1_{y\le QB}\le(QB)^{2-s}y^s$，库存不足的概率至多 $DQ^{-s}A_j(Bz^2)^{1-s}$。启用时 $z$ 与 $|\theta|$ 之比有固定上下界，且 $B\theta^2\ge\ell_j/(4P)$。块长每次翻倍，故在所有启用块上 $(B\theta^2)^{1-s}$ 的和至多 $DP^{s-1}$，对所有非零 $\theta$ 一致。

先选 $C$ 使候选耗尽的概率和足够小，再增大 $A,P,Q$，依次控制先导失准、漏掉理想比特和符号不足。将全部坐标与块的这些概率之和压至 $\epsilon$ 以下，就得到无限路径总变差界。实际设备从块内预存的独立记录依次取用，每次随机取用后余下的独立尾流与下一拍新开的流同分布。直到首次失配或库存用尽，这就实现了上述逐拍耦合。库存用尽时以固定地址填完该块。单位长度要备 $V=112(P+Q)+2C$ 份拷贝，上一块每拍备 $2V$ 份可供下一块，首拍还要备自身长度一的块。因此每拍硬上限为 $3V$。

把八个基标签平分为两组。每组取等幅单位向量 $u,v$，各自四个非零分量都为 $1/2$。取输入

$$
R_h=\tfrac12\bigl(uu^*+vv^*+h(uv^*+vu^*)\bigr),\qquad 0\le h<1 .
$$

地址的两个标签分居两组时称为跨组。各态对角分量都是 $1/8$，跨组的平方模之和为 $h^2/2$，同组异址的平方模之和为 $3/8$。故理想跨组率为 $b_k(h)=4h^2r_k^2/[1+(3+4h^2)r_k^2]$。输入 $R_0$ 允许同组异址，却永远不会给出跨组地址。

**为什么过多高平均值块会让每个有限预算失效？** 写 $v_k=a_k/(1+3a_k)$，$V_T=\sum_{k\le T}v_k$。有 $a_k/4\le v_k\le a_k$，上述独立理想读数每拍跨组的概率为 $4h^2v_k/(1+4h^2v_k)$。固定 $s\ge1$ 与 $0<\delta<1$，从满足 $A_j\ge t$ 的块中选取指标，彼此至少相隔 $g=\lceil\log_2(8s/(t\delta))\rceil$。丢弃 $2^jt/4<s$ 的初段，再从早到晚每次选最早可用的指标。每次至多占去 $g$ 个指标，得到的 $m$ 个窗口至少用到了剩余块数的 $1/g$。

令 $T_i=2^{j_i+1}-1$，$T_0=0$。由 $V_{T_i}\ge2^{j_i}t/4$，有 $T_i/V_{T_i}\le8/t$ 及 $V_{T_{i-1}}/V_{T_i}\le8\cdot2^{-g}/t\le\delta/s$。对窗口 $i$ 取 $h_i^2=s/(4V_{T_i})\le1/4$。在 $R_{h_i}$ 上，$T_{i-1}$ 之前跨组的概率至多 $\delta$。至 $T_i$ 的各拍跨组概率之和至少为 $s/2$，因为 $4h_i^2v_k\le1$。独立性给出至 $T_i$ 仍未跨组的概率至多 $e^{-s/2}$。首个跨组落在该窗的理想概率因而至少为 $1-\delta-e^{-s/2}$。

这些首跨组事件在 $R_0$ 的模拟输出中两两不交，故某个窗口的概率至多 $1/m$。即使允许量子记忆，至 $T_i$ 的任何事件在 $nT_i$ 份输入的共同乘积本征基中都由 $[0,1]$ 值的接受函数表示。两个本征符号在 $R_h$ 上的概率为 $(1\pm h)/2$，故相对 $R_0$ 的似然比二阶矩是 $(1+h_i^2)^{nT_i}$。由柯西–施瓦茨，此窗在 $R_{h_i}$ 上的模拟概率至多 $e^{ns/t}/\sqrt m$。若某个 $N(t)$ 无穷，便可任选大的 $m$。否则，若计数上确界无穷，$t\log(1+N(t))$ 可以任意大。丢弃的初段仅有 $O(1+\log(s/t))$ 个指标，随后按 $g$ 稀疏选取。对固定 $s,\delta$，这两步使 $t\log(1+N(t))$ 与 $t\log m$ 之差有界（只需考虑 $N(t)$ 至少是丢弃数两倍的阈值）。因此总能令模拟概率小于 $\delta$。将这一概率从理想概率中减去，让 $s$ 增大、$\delta$ 减小，得到输入上的总变差上确界一。[一般日程的推导与审读](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7419678189) · [一般判据的形式化请求](https://github.com/the-omega-institute/trureturing-requests/issues/1475#issuecomment-7419840330)

### 迭代对数衰减至少需要多少拷贝

若第 $k$ 拍的保留率满足 $r_k^2\sim\kappa/\log\log k$，其中 $\kappa>0$，可以问一个带数值的问题。在每拍必须输出、至多用 $n$ 份新拷贝的约束下，即使有任意量子记忆，所有混态上的路径误差上确界也至少是 $1-\exp(-8\kappa/n)$。例如 $\kappa=1$ 时，欲在所有输入上把误差控制在 1% 内，每拍至少需要允许 **796 份**拷贝。上面的构造已给出有限的充分预算。最少需要多少份仍待确定。以下对数均为自然对数。

取 $T_j=j!$。由 $r_k^2$ 的渐近式得到 $S_T\sim\kappa T/\log\log T$（对 $S_T$ 和 $T/\log\log T$ 取相邻差的比即得）。因此 $S_{T_{j-1}}/S_{T_j}\to0$ 且 $T_j/S_{T_j}\sim(\log j)/\kappa$。固定 $s>0$，置 $h_j^2=s/(4S_{T_j})$，忽略有限的起始项。到 $T_j$ 的跨组率之和趋于 $s$，因为 $r_k^2\to0$ 使 $\sum_{k\le T} r_k^4=o(S_T)$。此前一窗口末端的跨组率之和趋零，且单拍最大跨组率趋零。理想路径上各拍独立，展开无跨组概率 $\prod_k(1-b_k(h_j))$ 的对数即可知，首次跨组落在 $(T_{j-1},T_j]$ 的概率趋于 $1-e^{-s}$。

记这个窗口事件为 $E_j$。模拟器在 $R_0$ 上给这些不交事件分配的概率总和至多为一，因而沿一个子列有 $u_0(E_j)\le1/j$。所有 $R_h$ 共享本征向量 $(u\pm v)/\sqrt2$，其权重为 $(1\pm h)/2$。在至多 $N=nT_j$ 份输入上，每个模拟事件都等价于给这 $N$ 个符号串中的每一个指定一个 $[0,1]$ 接受概率，即相应测量效应在乘积本征基上的对角元。记输入 $R_{h_j}$ 相对于 $R_0$ 的符号串似然比为 $L_j$。在 $R_{h_j}$ 下，$\log L_j$ 是 $N$ 个独立的 $\log(1\pm h_j)$ 之和。它的均值为 $N(h_j^2/2+O(h_j^4))\sim (ns/(8\kappa))\log j$，方差为 $O(Nh_j^2)=O(\log j)$。

若 $ns<8\kappa$，取 $ns/(8\kappa)<a<1$。切比雪夫不等式给出 $\Pr_{h_j}(L_j>j^a)\to0$。在上述子列上，模拟事件概率至多为 $j^a u_0(E_j)+\Pr_{h_j}(L_j>j^a)\to0$。与理想窗口概率相减，再令 $s$ 从下趋于 $8\kappa/n$，得到所述路径下界。见证态可取有理矩阵，只需取有理 $h_j$ 使 $4h_j^2S_{T_j}\to s$。

## 同一测量方向上的零串频率 {#klein64-robin-zero-run-frequencies}

以下推导由 Loning 给出。 固定一个循环标号。根八分球只测一次方向。沿该方向逐次四分，将三个角标为 $0,1,2$，中心标为 $3$。每三个四分指令组成一帧。记第 $s$ 次四分后的整数地址为 $n_s$，其中 $n_0=1$，遇到数字 $d$ 就更新为 $4n_s+d$，所以 $q_t=n_{3t}$。以下均用同一个算术标号。沿方向的条件面积先在平面 $x_0+x_1+x_2=1$ 的单纯形上计算，根八分球的条件 Born 律对这一平面面积绝对连续。

### 固定长度的角柱

在参考单纯形中，角 $i$ 的逆枝以 $(1,x_j,x_k)/(2-x_i)$ 送入角胞，其中 $1$ 放在第 $i$ 位。中心逆枝是 $((1-x_2),(1-x_0),(1-x_1))/2$。相应的平面 Jacobian 分别为 $(2-x_i)^{-3}$ 和 $1/4$。令 $\rho=\prod_i(1-x_i)^{-1}$、$b_i=(1+x_i)/(1-x_i)$。对每条逆枝计算 $\rho$ 乘 Jacobian，再除以原来的 $\rho$，四项之和为 $(\sum_i b_i+2)/\prod_i b_i=1$。这给出不变概率 $\mu$，其相对坐标面积 $dx_1\,dx_2$ 的密度是 $A\rho$，其中 $A=4/\pi^2$。确实，在 $x_1+x_2=s$ 上积分得到核 $K(s)=-\ln(1-s)(1/s+1/(2-s))$。两项积分分别为 $\pi^2/6$ 与 $\pi^2/12$，由对数幂级数逐项积分可得。连续读到 $k$ 个零的角柱恰为 $x_0>k(x_1+x_2)$，故其 $\mu$ 质量为

$$
p_k=A\int_0^{1/(k+1)}K(s)\,ds,\qquad k^2(p_k-p_{k+1})\longrightarrow A .
$$

最后一式使用 $K(0)=1$ 的连续延拓及积分区间长度 $1/[(k+1)(k+2)]$。[Arnoux 与 Labbé 的 Reverse 算法不变密度](https://arxiv.org/abs/1508.07814)

固定奇数 $M$，把平面映射扩张到余数 $n_s\bmod M$。每个分支的仿射更新是置换，保持 $\mu$ 与余数均匀律之积。这个扩张也是遍历的。沿每个柱记录其三个整数射线的列高，也就是坐标和。三角不等式在四种分割下保持，中心割后的高比至多为 $2$，更换所保留角之后至多为 $3$。若只剩同一个角，设它高为 $a$，其他两高为 $b,c$。连续保留它 $j$ 次的相对面积是 $bc/[(b+ja)(c+ja)]$，趋于零。因此平面几乎处处出现无穷多个高比至多 $3$ 的柱。从每个这样的柱再切一步，任意两个归一化子顶点都在某个旧顶点上共享至少 $1/4$ 的权重，所以直径至多为原来的 $3/4$。这些柱因而生成平面的可测集。

对余数扩张中的正测度不变集，在一个正测度余数纤维取柱密度点，并沿该点取上述平衡柱。逆枝的 Jacobian 与 $(\sum_i h_i x_i)^{-3}$ 成正比，其中 $h_i$ 为列高，最大值与最小值之比至多 $27$。换元后，柱内相对面积趋零的补集在终态纤维仍趋于零。沿同一终态取子列，该纤维便有全测度。若 $M>1$，令 $r$ 为 $4$ 在模 $M$ 下的乘法阶。长 $r$ 的全中心块作用为恒等，把末位改为 $2$ 就平移 $-1$。每个这样的柱都映满参考单纯形。由不变性，从全测度纤维可达的所有纤维都有全测度。$M=1$ 时只需前面的柱论证。

由 Birkhoff 定理，在实际哨兵出发的几乎每条方向上，非零位之后至少有 $k$ 个零且该入口地址被 $M$ 整除的频率是 $(p_k-p_{k+1})/M$。平稳概率中的 $p_k-p_{k+1}$ 来自扣除前面一位也为零的情形。入口余数与几何词独立且均匀，因为分支更新为置换。对所有固定的 $k,M$ 可取共同满测集。

### 从零串入口到逐路径计数

用 $s$ 表示一个非零位的位置，$L_s$ 表示它之后的连续零位数。给定读到 $s$ 的记录 $\mathcal F_s$，把目标角的列高记为 $a$，令 $u_s=b/a$、$v_s=c/a$、$H_s=u_sv_s$。非零位刚作中心割或保留另一个角，故 $0<u_s,v_s\le2$。重复同一角的面积公式给出

$$
\Pr_{\rm plane}(L_s\ge k\mid\mathcal F_s)=\frac{H_s}{(k+u_s)(k+v_s)} .
$$

把每一入口的指示量减去这个条件期望，并乘以 $\mathbf1_{M\mid n_s}$。相邻非零位之间整串已揭示，所得有界鞅差的平均几乎必然趋零。因此把固定 $k$ 的遍历频率乘 $k^2$ 和 $(k+2)^2$，分别夹住归一化的入口权重，再令 $k\to\infty$，得到

$$
\frac1N\sum_{\substack{s\le N\\ s\ \text{为非零位}\\M\mid n_s}} H_s\longrightarrow \frac{A}{M}.
$$

取 $N=3T$、$m=\log_4 T$。在年龄阈值 $j=(\alpha+o(1))m$、$\alpha>0$ 下，合格入口贡献一个足够长的零串的期望为 $(1+o(1))H_s/(\alpha m)^2$。若数的是该串在阈值之后的完整帧末端，则对一个固定模 $3$ 的相位把上述尾概率求和，得到 $(1+o(1))H_s/(3\alpha m)$。取 $B=\lceil N^{7/10}\rceil$ 对串长截断。任一入口超出 $B$ 的条件概率至多 $4/B^2$，所以前 $N$ 个子步中出现超长串的概率为 $O(N/B^2)$，在几何子列上可求和。帧数截断的期望损失为 $O(N/B)$，跨越 $N$ 的末串至多影响 $O(B)$ 帧或一个段首。截断后的条件二阶矩至多 $O(\ln N)$，因为零串尾概率为 $O(k^{-2})$。至第 $N$ 位已经开始的入口在各自的 $\mathcal F_s$ 可知，逐串鞅差正交，故累计方差为 $O(N\ln N)$。在固定几何子列上用切比雪夫与 Borel–Cantelli，误差几乎必然为 $o(N/(\ln N)^2)$。初始零串几乎必然有限。相邻几何端点可夹住观察期限和确定阈值。取可数列几何比趋一，便得到全部整数期限的计数。以下应用到同一零串两种尾阈值时，阈值差 $O(\ln\ln T)$ 可以在两侧统一夹住。

### 起点极小、连续命中段与分数峰

写 $q_t=2^a b$，其中 $b$ 为奇数，$C=e^\gamma$、$h=\ln64$、$y=\ln q_t$、$D(n)=\sigma(n)/n$。余量 $R(n)=C\ln\ln n-D(n)$ 在相邻补零端点的增量为

$$
R(64^{k+1}q_t)-R(64^kq_t)
=C\ln\!\left(1+\frac{h}{y+kh}\right)
-\frac{63}{64}\,2^{-a}64^{-k}D(b).
$$

若起点最小，首增量非负且 $D(b)\ge1$，故 $a\ge\log_2 t-O(1)$。若 $a\ge\log_2 t+\log_2\ln t+C_0$ 且 $C_0$ 充分大，则 $D(b)=O(\ln t)$，负项严格小于首个正项。以后负项每步缩小至 $1/64$，正项衰减更慢，因为对数凹性给出相邻正项之比至少为 $(y+kh)/(y+(k+1)h)$。此时起点是唯一极小点。[Axler 的约数比上界](https://doi.org/10.1017/S0004972717000624)

在 $T/(\ln T)^3\le t\le T$，这两个门槛都对应串龄 $m+O(\ln\ln T)$，因为每个零子位增加两位二进尾零。前面跳过的帧数对两个首项都为低阶。由完整帧计数，起点极小或唯一极小的帧数都有首项 $AT/(M m)$。在同一串中，一旦标记了起点极小，之后沿零门前进仍然标记。一个非零整帧则把二赋值压到 $5$ 以下或等于 $5$，充分晚时会结束连续命中。因此在单次测量的记录中，每个合格零串至多产生一个命中段，段数首项为 $3AT/(M m^2)$。只取从段首起还长至少 $u\log_{64}T$ 帧的段，所需零串长从 $m$ 改为 $(1+u)m+O(\ln\ln T)$，所以段首取样比例趋于 $(1+u)^{-2}$。逐命中帧取样使用超过此阈值的剩余整帧，比例趋于 $(1+u)^{-1}$。在逐帧独立均匀选门时，一个充分晚的段首由当前历史决定，后续每帧要继续命中便须读到零，故条件段长尾为 $64^{1-\ell}$，$\ell\ge1$。

分数峰用 $D(n)/(C\ln\ln n)$ 取最大。相邻补零一步使该比值上升当且仅当 $2^{v_2(n)+1}<F(\ln n)$，其中 $F(y)=1+63\ln y/[64\ln(1+h/y)]$。$F$ 单调递增，且相邻步的阈值比至多 $(1+h/y)^2<64$，由对数凹性得到。对有前驱的端点，分数取峰恰当 $F(y)\le2^{v_2(n)+1}\le64F(y-h)$。除去深度窗口 $[F(th-h),F(th+\ln2)]$ 包含二次幂的层，令 $b_t=\lceil\log_2 F(th)\rceil$，则峰恰有 $b_t-1\le v_2(q_t)\le b_t+4$。到深度 $T$ 只有 $O(\ln T)$ 个例外层或档位切换，因为 $F(th)=O(t\ln t)$，每个二次幂至多进入两个相邻层的窗口。在这些深度附近去掉 $O(\ln T)$ 个子步，最多去掉 $O((\ln T)^2)$ 个入口或受影响的帧。

在剩下的每个入口之后，已有零位数 $k$ 时二赋值为 $2k+e_s$，$e_s\in\{0,1\}$。六档恰容三个连续的串龄，其中仅一个 $m_s$ 对齐整帧末端。由入口所在档位可预先选出 $m_s$，且在晚段内一致有 $m_s/m\to1$。固定 $\lambda\ge1$。达到峰且随后再读到至少 $\lceil(\lambda-1)m_s\rceil$ 个零位，等价于 $L_s\ge\lceil\lambda m_s\rceil$。逐串计数给出首项 $3AT/(M\lambda^2m^2)$。取 $M=\lambda=1$，即 $48T/[\pi^2(\log_2T)^2]$。取 $\lambda=2$ 比较同一分母，得到峰后至少再延续一个当前串龄的比例趋于 $1/4$。这些满测结论都由平面测度传给每个固定输入态的条件 Born 律。

### 极小帧号的平均修正 {#klein64-robin-mean-frame}

以下推导由 Loning 给出。 对几乎每个方向，$b_t=\operatorname{odd}(q_t)$ 满足 $D(b_t)=O(\ln\ln t)$。为控制大素因子的贡献，标记每次中心切分、中心后的首次角切分以及每次保留角切换。列高满足三角不等式。中心切分后最大高比至多为二。切换后保留列至少达到原中列的高度，所以新的高比至多为三。由重复保留同一角的面积公式，从标记前缀起再过 $j$ 次切分仍未标记的条件概率为 $O(j^{-2})$。间隔的条件均值与条件 $3/2$ 阶矩一致有界。将中心化的间隔除以其序号应用鞅收敛与 Kronecker 引理，得标记的下密度为正。

把每个标记移到紧随的整帧边界，至多多过两次切分。高比至多变为原来的四倍，一个边界至多收到三个标记。从这样的边界出发，连续读到三个中心的条件概率有统一正下界。行列式扩大八倍，结束时最高列至多是原最高列的八倍。对整帧的指示量应用鞅强大数律，几乎必然对所有充分大的 $r$，前 $r$ 帧中至少有 $c_0r$ 个全中心帧，其中 $c_0>0$。

按蓝图的列顺序，全中心帧与两个中心后接第一个角的帧，其矩阵分别为
$$
B_0=\begin{pmatrix}2&3&3\\3&2&3\\3&3&2\end{pmatrix},
\qquad
B_1=\begin{pmatrix}1&2&3\\2&3&3\\1&3&2\end{pmatrix}.
$$
两者均保持算术偏移。行列式分别为 $8,4$，对应矩阵元的比在 $[1/3,3]$ 内。左右乘非负列矩阵会保持逐项比较，故交换一个这样的帧使整词的平面面积乘上 $[1/54,54]$ 内的因子。

令 $G_R$ 表示每个长度 $r\ge R$ 的前缀至少有 $c_0r$ 个上述两类帧，$\bigcup_R G_R$ 具有全测度。对 $64^R\le d<2\cdot64^t$ 的奇数 $d$ 取 $r=\lfloor\log_{64}d\rfloor$。把深度 $t$ 的词分组，固定第 $r$ 帧后的后缀，并固定前缀中除这两种帧的选择之外的所有门。有 $J$ 个可交换位置的一组给出互异的算术前缀，同在宽度 $64^r$ 的区间内。交换保持偏移，故译出的算术后缀也固定。由于 $d$ 为奇数，一组内至多一个成员有 $d\mid q_t$。只要一组碰到 $G_R$，就有 $J\ge c_0r$。从可整除的成员起对所有交换求和，整组面积至少是该成员的 $(1+1/54)^J$ 倍。因此对某个 $\alpha>0$，有 $\Pr_{\rm plane}(G_R\cap\{d\mid q_t\})\ll d^{-\alpha}$。当 $d\ge2\cdot64^t$ 时整除事件为空。

取 $z=(\ln t)^2$，令 $V_t=\sum_{p>z,\ p\mid q_t}1/p$。将素数 $p>z$ 对应的因子 $1+(e^{3\ln t/p}-1)\mathbf1_{p\mid q_t}$ 的乘积展开，每个非常数项对应一个奇无平方因子整数 $d$。当 $t$ 充分大时 $e^{3\ln t/p}-1\le6\ln t/p$，故整除概率界给出
$$
\mathbb E_{\rm plane}[\mathbf1_{G_R}e^{3(\ln t)V_t}]
\ll \exp\!\left(O_\alpha((\ln t)z^{-\alpha})\right).
$$
于是 $\Pr_{\rm plane}(G_R\cap\{V_t>1\})\le t^{-3+o(1)}$。用 Borel–Cantelli 引理并对 $R$ 取并，得大素数乘积几乎必然有界。由 Mertens 乘积定理，$\prod_{p\le z}(1-1/p)^{-1}=O(\ln z)$，得到 $D(b_t)$ 的上界。

令 $k_t$ 为首个极小帧。前述增量公式的正项在 $k=O(\ln t)$ 时与 $1/t$ 同阶，且比 $64^{-k}$ 衰减得慢。Axler 的 $D(b_t)=O(\ln t)$ 上界保证第一个非负增量落在这一区间。比较两项给出
$$
k_t=\tfrac16[\log_2t-a+\log_2D(b_t)]_++O(1),\qquad a=v_2(q_t).
$$
若 $\ell_t$ 为末尾的零子位数，则 $a=2\ell_t+O(1)$。用刚证的几乎必然上界，$\log_{64}t-k_t$ 等于 $\frac13\min(\ell_t,\log_4t)+O(1+\ln\ln\ln t)$。

用固定视窗 $N=3T$，把串龄截在 $m\sim\log_4T$。在 $s$ 处的合格入口，对每个 $1\le j\le L_s$ 且 $s+j\equiv0\bmod3$ 贡献 $\min(j,m)$。条件期望为 $H_s(\ln m/3+O(1))$。对 $j\le m$，由尾概率公式得 $H_s/j+O(H_s/j^2)$，只取一个模三余类便给对数的三分之一。$j>m$ 的和为 $O(H_s)$。前述强律给合格入口权重 $N^{-1}\sum H_s\to A/M$。

把 $L_s$ 截在 $B=\lceil N^{7/10}\rceil$。每个入口损失的条件期望为 $O(m/B)$，截断贡献的条件二阶矩为 $O(m^2\ln N)$。按入口条件中心化后是正交的鞅差，且入口是否发生在 $N$ 以内由该入口的历史决定。沿任一固定几何子列，切比雪夫不等式和 Borel–Cantelli 引理给出累计误差几乎必然为 $o(N)$。从 $N$ 以前开始的任何串长于 $B$ 的概率为 $O(N/B^2)$，沿子列也可求和。跨过视窗的末串误差至多 $mB=o(N)$，记录开头的零串几乎必然有限。采用单调的截点 $m\sim\log_4 T$，实际累计贡献随视窗增大而单调。取可数个趋于一的几何比，便把渐近式扩展到所有 $T$。

恢复每帧自己的截点 $\log_4t$ 时，先略去前 $T/(\ln T)^2$ 帧，总量为 $O(T/\ln T)$。剩余截点夹在 $\lfloor\log_4(T/(\ln T)^2)\rfloor$ 与 $\lceil\log_4T\rceil$ 之间，两端都给同一首项 $AT\ln\ln T/M$。除以 $3T$，得到按帧计的平均修正系数 $A/(3M)=4/(3\pi^2M)$。这些几乎必然结论适用于每个固定输入态在根胞内的条件 Born 律。

### 单个深度与整段窗口的精度 {#klein64-robin-residue-window}

以下推导由 Loning 给出。 令 $C=e^\gamma$、$D(n)=\sigma(n)/n$、$L_z=\operatorname{lcm}(1,\dots,\lfloor z\rfloor)$、$g_z=\gcd(q_t,L_z)$。饱和奇部的截断误差记作 $F_t(z)=2D(\operatorname{odd}q_t)-2D(\operatorname{odd}g_z)$。射线估计 $\widehat m_t=C\ln(t\ln64)-2D(\operatorname{odd}g_z)$ 一致满足 $\widehat m_t-m_t=F_t(z)+O(\ln t/t)$。因为 $C\ln(t\ln64)-2D(\operatorname{odd}q_t)$ 是整条射线的下界，而补 $\lceil2\log_{64}(t+1)\rceil$ 帧零所得上界与它只差 $O(\ln t/t)$。后一步用到 $64^t\le q_t<2\cdot64^t$、$D(\operatorname{odd}q_t)=O(\ln t)$，以及二进亏量的几何衰减。

前面的奇整除估计给出 $\Pr(G_R,\ d\mid q_t)\ll d^{-\alpha}$，其中 $d\ge64^R$ 为奇数，$\alpha>0$ 为绝对常数，$\bigcup_R G_R$ 为满测集。置 $V=\sum_{p\mid q_t,\ p>z}1/p$，其中 $p$ 为素数。漏读的 Euler 因子总对数至多 $2V+O(z^{-1/2})$。在小素数幂中，$p\le\sqrt z$ 时每项为 $O(1/z)$，$\sqrt z<p\le z$ 的各项可按 $O(p^{-2})$ 求和。取 $s=(\alpha/2)z\ln z$，按无平方因子的乘积展开，再用 $e^{s/p}-1\le(s/p)z^{\alpha/2}$，得到
$$
\mathbb E[\mathbf 1_{G_R}e^{sV}]
\ll\exp(O(s z^{-\alpha/2})).
$$
固定 $z=c\ln t$ 和 $R$，由指数界和 Borel–Cantelli 引理，在 $G_R$ 上最终有 $V=O(z^{-\alpha/2}+\ln t/(z\ln z))$。由 Mertens 乘积，$2D(\operatorname{odd}g_z)=O(\ln z)$，故 $\limsup F_t(c\ln t)\le K/c$，其中 $K$ 为绝对常数。又有 $\mathbb E[\mathbf 1_{G_R}V]\ll z^{-\alpha}$。沿 $t_j=\lceil\exp(2^j)\rceil$，$\mathbf 1_{G_R}V\ln z$ 的期望可求和，所以在该子列 $F_{t_j}(c\ln t_j)\to0$。先取所有正有理 $c$，再用单调性，就在同一个满测集上得到任意实数 $c>0$ 的界。当 $z_t/\ln t\to\infty$ 时也可得 $F_t(z_t)\to0$。

### 短观察窗中的素数环带 {#klein64-robin-short-window-band}

以下推导由 Loning 给出。 沿用前面的标记，在中心切分、中心后的首个角切分及保留角切换处作记号。每次标记后的列高比至多为三。由重复角柱的面积公式，下一间隔 $L$ 超过整数 $v\ge1$ 的条件概率至多是 $(3/(v+3))^2$，其条件均值因而至多 $1+9\int_3^\infty u^{-2}\,du=4$。将标记对齐到下一整帧，列高比至多增至五，每帧至多并入三个标记。

若 $h$ 非减且 $\sum_t h(t)^{-2}<\infty$，取 $N=2^j$、$H=\min(h(N),N)$、$u=H/100$。由凝聚判别，$\sum_j N/H^2<\infty$，故 $H/\sqrt N\to\infty$。头 $10N$ 个间隔中任一个超过 $u$ 的概率为 $O(N/H^2)$。截断间隔 $L\mathbf 1_{L\le u}$ 的条件均值至多四，二阶矩为 $O(\ln H)$。取 $s=(\ln H)/(2u)$，其条件指数矩至多 $1+4s+O(s^2\sqrt H\ln H)$。对 $m=\lfloor H/100\rfloor$ 个连续间隔逐次相乘，截断和超过 $H/4$ 的概率在充分大 $H$ 时至多 $H^{-10}$，指数至多为 $-10.5\ln H+o(1)$。对头 $10N$ 个起点求并后仍可按 $j$ 求和。所以对充分晚的 $N$ 和每个 $T\in[N,2N]$，跨过含子步 $3T$ 的间隔，再读 $m$ 个间隔，所用时间都落在宽 $H$ 帧窗口的前半部。这给出正比于 $H$ 的对齐入口。取 $h(T)=\lfloor T^\theta\rfloor$、$1/2<\theta\le1$ 时同理。

记 $\lambda^3=\lambda^2+\lambda+1$、$\lambda>1$、$\kappa=\ln64/(9\ln\lambda)$。对齐入口处，任意指定的 $r$ 帧尾的条件面积为 $\gg\lambda^{-9r}$。排序列高 $a\le b\le c$ 的角更新逐项不超过 $(c,a+c,b+c)$，故 $a+\lambda b+\lambda^2c$ 至多乘 $\lambda$。中心使这个和至多乘二，并将行列式加倍。因 $2^{2/3}<\lambda$，该和除以行列式绝对值的立方根之后每步至多乘 $\lambda$。由面积公式 $|\det|/(abc)$ 及入口处有界的列高比，得到所述下界。

固定 $X=\ln T$、$Y=X/(\ln X)^2$ 及环带参数 $\delta>0$。取模数 $M=L_Y\prod_{c\ln(2T)<p\le(c+\delta)X}p$，其中乘积取遍素数。素数定理给出 $\ln M=(\delta+o(1))\ln T$。令 $r=\lceil\log_{64} M\rceil$，由 $64^r$ 个连续地址组成的续写区间至少含一个 $M$ 的倍数。写入指定尾的条件概率至少是 $T^{-\delta/\kappa+o(1)}$。从入口顺次选取至少相隔 $r$ 帧的试验，可在窗中完成约为 $H/r$ 次试验。估计失败概率时向未来完成规定次数，入口足够时这些试验自然都落在窗内。若 $H\gg T^\theta$ 且 $\delta<\kappa\theta$，全败的概率至多 $\exp(-T^{\theta-\delta/\kappa+o(1)})$，对整数 $T$ 可求和。对一般收敛窗宽，最终有 $H\ge\sqrt N$，可取 $\delta<\kappa/2$。

命中时读者已见 $L_Y$ 的奇部，环带内每个素数都超过 $c\ln t$，且整除 $q_t$。底数 $2D(\operatorname{odd}L_Y)$ 渐近于 $C\ln X$，环带至少再乘上 $\prod_p(1+1/p)$。分部求和给出此环带上 $\sum_p1/p=(\ln(1+\delta/c)+o(1))/\ln X$。因此漏读的约数比至少是 $C\ln(1+\delta/c)-o(1)$。令 $\delta$ 逼近 $\kappa\theta$ 得到短窗下界，取 $\theta=1$ 即得所述上极限下界。对一般收敛窗宽，令 $\delta$ 逼近 $\kappa/2$，得到窗口最大误差下极限的严格正下界。

### 整窗误差可任意小时的条件 {#klein64-robin-residue-window-criterion}

以下推导由 Loning 给出。 若 $\sum_t h(t)^{-2}=\infty$，置 $a_t=h(t)^{-2}$、$A_t=\sum_{u\le t}a_u$、$w_t=a_t/[(1+A_t)\ln(e+A_t)]$。对 $A_t$ 作积分比较可见这些权重非增、总和发散，且前 $t$ 项和为 $O(\ln\ln(t+3))$。固定 $c,\varepsilon>0$，由 $V$ 的一阶矩界得 $\Pr(G_R,\ F_t(c\ln t)>\varepsilon)\ll(\ln\ln t)(\ln t)^{-\alpha}$。对给定的权重前缀界作部分求和，可知在 $G_R$ 上这些高误差帧的 $w_t$ 总权几乎必然有限。对 $R$ 取并后仍为满测。

由前面的入口论证，全中心帧有正的下密度。它们的序号 $s_i=O(i)$，故由单调性知其总权发散。删去误差大于 $\varepsilon$ 的入口后仍发散，这个筛只用已经读到的地址。从每个保留入口开始，随后 $h(s_i)$ 帧全为零的条件概率至少为 $h(s_i)^{-2}\ge w_{s_i}$ 的某个固定正倍数。到下一全中心帧时，本次试验已有结果。条件 Borel–Cantelli 引理给出无穷多个成功窗口。窗中奇部固定、截断增大，故处处有 $F_t(c\ln t)\le\varepsilon$。用一致的射线估计即可得到绝对误差至多 $\varepsilon+o(1)$。取可数列 $\varepsilon\downarrow0$，即证判据。先取有理 $c$，再用截断的单调性，即在同一个满测集上得到任意实数 $c>0$ 的判据。平面面积下的满测结论也适用于每个固定输入的根胞条件 Born 律。
