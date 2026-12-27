# 临界谱带宽上的素数幂权重

以下各例考察零点谱的截断和边界项如何影响素数幂读数。

## 相邻素数幂同响应窗的有符号截断偏差 {#ou-app-prime-pair-signed-tail}

`MODEL` 在[可拼接的平滑窗口](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)中，斜坡上的平均取值只取决于位移均值。

取 $\ell=\log8$、$d=\log(9/8)/8$、$b=7d$，窗心为 $c_L=\ell+2d$、$c_R=\ell+6d$。令

$$
T_b(x)=(1-|x|/b)_+,\qquad
p_k(x)=\frac{k+1}{2d}(1-|x|/d)_+^k,\qquad
W_k=T_b*p_k,\quad k=1,2 .
$$

这里 $y_+=\max(y,0)$。两种 $p_k$ 都是支撑在 $[-d,d]$ 上的偶概率密度。两处正频窗的联合支撑是 $[\ell-6d,\ell+14d]$。由 $8^7>7^4\,9^3$、$10^4\,8^3>9^7$，支撑严格位于 $(\log 7,\log 10)$。 (`CERT` [144 位区间证书和输出](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7337956540))

`ARGUED` 在偏移 $2d$ 与 $6d$ 处，概率平均分别取自三角形在 $[d,3d]$ 与 $[5d,7d]$ 上的仿射段，故 $W_k(2d)=5/7$、$W_k(6d)=1/7$。把两路按窗心排序，完整读数及逆矩阵是

$$
Y=Aw,\quad w=(w_8,w_9)^{\mathsf T},\quad w_n=\frac{\Lambda(n)}{\sqrt n},
\qquad
A=\frac17\begin{pmatrix}5&1\\1&5\end{pmatrix},\qquad
A^{-1}=\frac1{24}\begin{pmatrix}35&-7\\-7&35\end{pmatrix}.
$$

`MODEL` 把两个已知地址上的权重作为模型输入。比较一组权重和它的换位时，按左、右窗心的顺序保留报告标签。设报告读数为 $Y(w)+e$，误差对 $e$ 可在闭盒 $[-\eta,\eta]^2$ 中任取，$\eta\ge0$。

`ARGUED` 记 $Pw=(w_9,w_8)^{\mathsf T}$。上面的响应矩阵给出 $Y(w)-Y(Pw)=(4/7)(w_8-w_9)(1,-1)^{\mathsf T}$。两盒在每一坐标上的中心距离均为 $(4/7)|w_8-w_9|$，所以恰在 $2\eta<(4/7)|w_8-w_9|$ 时不相交。若该距离为正且恰等于 $2\eta$，两盒只在两个盒心的中点相接。读数无误差时，$Y_L+Y_R=(6/7)(w_8+w_9)$，且 $|Y_L-Y_R|=(4/7)|w_8-w_9|$，故去掉窗心标签后，无序读数与这两项信息互相确定。

`ARGUED` 现在取经典 RH [@thm-ou-ch03-imported-rh] 下实际 $\zeta$ 的零点。投影 $\rho\mapsto\gamma$ 可由 $\rho=1/2+i\gamma$ 反解，按解析重数保留各次出现。偶检验将共轭两侧折合，纵坐标 $0$ 由 $\zeta(1/2)\ne0$ 排除。以角频率约定 $V_{k,c}(s)=\int_{\mathbb R}h_{k,c}(t)e^{-ist}\,dt$，取

$$
\begin{aligned}
V_{k,c}(s)&=W_k(s-c)+W_k(s+c),\\
h_{k,c}(t)&=\frac b\pi\cos(ct)\operatorname{sinc}^2(bt/2)\phi_k(t),\\
\phi_1(t)&=\frac{2(1-\cos z)}{z^2},\qquad
\phi_2(t)=\frac{6(1-\operatorname{sinc}z)}{z^2},\qquad z=dt .
\end{aligned}
$$

其中 $\operatorname{sinc}z=\sin z/z$，原点处取一。由卷积公式，$\phi_k$ 是 $p_k$ 的特征函数。对 $(k+1)\int_0^1(1-u)^k\cos(zu)\,du$ 分部积分即得上式，原点处两式皆连续取一。两种 $h_{k,c}$ 都是整函数，在每个固定水平条带内为 $O((1+|\Re t|)^{-4})$。

`ARGUED` Guinand–Weil 公式给出 $Y_{k,c}=\sum_{n\ge2}w_n W_k(\log n-c)=C_{k,c}-\pi\sum_\gamma h_{k,c}(\gamma)$。背景 $C_{k,c}$ 包含两个极点及伽马项。

因 $\int h_{k,c}(t)\,dt=V_{k,c}(0)=0$，常数项为零。在 $\psi=\Gamma'/\Gamma$ 的级数中用 Laplace 积分表示 $(j+1/4+it/2)^{-1}$，把积分变量换为 $2s$，以偶性取实部。极点用 Fourier 反演代入 $t=\pm i/2$，于是

$$
C_{k,c}=\int_0^\infty V_{k,c}(s)
\left[e^{s/2}+e^{-s/2}-\frac{e^{-s/2}}{1-e^{-2s}}\right]\,ds .
$$

伽马级数的有限和在实轴上由 $O(\log(2+|t|))$ 控制，与 $h_{k,c}$ 的乘积可积。变换支撑远离零点，频率侧的指数级数一致收敛。[Guinand–Weil 公式，引理 5](https://arxiv.org/pdf/1309.1526v1#page=6) · [Digamma 级数，式 5.7.6](https://dlmf.nist.gov/5.7.E6)

**哪些频率留下三次项？** `ARGUED` 保留 $|\gamma|\le H$，用同一背景得截断读数 $Y_{k,c,H}$。记 $E_{k,c}=Y_{k,c,H}-Y_{k,c}$，等于 $\pi\sum_{|\gamma|>H}h_{k,c}(\gamma)$。单位高度零点计数为 $O(\log(2+|t|))$，给两核的绝对值尾和界 $O(H^{-3}\log(2H))$。有符号的和还可利用各项的相位。

固定 $\lambda>0$，记 $D_\lambda=\Lambda(e^\lambda)e^{-\lambda/2}$，非素数幂处取零。将固定频率的兰道公式除以 $e^{\lambda/2}$，得 $S_\lambda(t)=\sum_{0<\gamma\le t}e^{i\lambda\gamma}=-D_\lambda t/(2\pi)+R_\lambda(t)$，其中 $R_\lambda(t)=O_\lambda(\log(2t))$。对右闭前缀分部求和，对于 $m>1$ 有

$$
\sum_{\gamma>H}\frac{e^{i\lambda\gamma}}{\gamma^m}
=-\frac{D_\lambda}{2\pi(m-1)H^{m-1}}
 -\frac{R_\lambda(H)}{H^m}
 +m\int_H^\infty \frac{R_\lambda(t)}{t^{m+1}}\,dt .
$$

末两项之和为 $O_\lambda(H^{-m}\log(2H))$，即使 $H$ 恰等于一个纵坐标，端点也由 $R_\lambda(H)$ 正确计入。线性密度项为实数，只有余弦尾含该项。[固定频率兰道和，Gonek 式 (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1) · [本书硬端点问题的原讨论 #1927](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7290785838)

将正负谱合并，得 $E_{k,c}=(4/b)\sum_{\gamma>H}(1-\cos b\gamma)\cos(c\gamma)\phi_k(\gamma)/\gamma^2$。对 $p_1$，尾和是

$$
E_{1,c}=\frac8{bd^2}\sum_{\gamma>H}
\frac{(1-\cos b\gamma)(1-\cos d\gamma)\cos(c\gamma)}{\gamma^4}.
$$

展开分子，频率为 $c$、$c\pm b$、$c\pm d$、$c\pm b\pm d$，都落在 $\ell+jd$ 的网格上，其中 $-6\le j\le14$。与素数幂匹配只需检查 $j=0,8$。左窗仅有 $c_L+b-d=\log 9$，右窗仅有 $c_R-b+d=\log 8$，两项余弦系数均为 $1/4$。

对 $p_2$，$\phi_2$ 中的常数分子只留下 $c,c\pm b$，左窗的 $j=-5,2,9$ 和右窗的 $j=-1,6,13$ 全避开这两个地址。平方密度在中心仍有折点，因而 $\phi_2$ 的二次衰减首项仍在。

含 $\operatorname{sinc}(d\gamma)$ 的项多一因子 $1/\gamma$，且是同一组固定频率上的正弦组合，由上式的虚部得到 $O(H^{-5}\log(2H))$。因此，以左右顺序记偏差向量，

$$
E_1(H)=-\frac{(w_9,w_8)^{\mathsf T}}{3\pi bd^2 H^3}
       +O(H^{-4}\log(2H)),\qquad
E_2(H)=O(H^{-4}\log(2H)).
$$

固定两窗及其背景时，第一种窗的恢复偏差有非零三次首项。第二种的恢复偏差与第一种之比为 $O(\log(2H)/H)$，这里比较两者的最大范数。

`MODEL` 在有限高度 $H$ 的两假设比较中，为每个 $v\in\{w,Pw\}$ 单独指定已校准的截断读数 $Y_{k,H}(v)$，定义 $E_k(H;v)=Y_{k,H}(v)-Av$。报告为 $Y_{k,H}(v)+e$，误差 $e$ 可取遍闭盒 $\|e\|_\infty\le\eta_{\rm rep}$，其中 $\eta_{\rm rep}\ge0$。对前文已定的实际 $\zeta$ 谱，这个定义给出 $E_k(H;w)=E_k(H)$。换位假设须另行指定它的截断读数。

`ARGUED` 施加 $A^{-1}$ 后，相对于 $v$ 的精确最坏误差是 $\|A^{-1}E_k(H;v)\|_\infty+7\eta_{\rm rep}/4$。取截断偏差绝对值最大的恢复坐标，将误差各项符号与逆矩阵相应行对齐，再选共同正负号使两项偏差相加。两假设的报告盒恰在 $\|Y_{k,H}(w)-Y_{k,H}(Pw)\|_\infty>2\eta_{\rm rep}$ 时分离。若只掌握两项截断偏差的范数上界，可取 $\eta_{\rm rep}$ 加上其中较大的界作为以完整读数为中心的共同外接半径。外接盒分离即足以判别。

`CERT` 下表只复算实际 ζ 谱的 $w=(\log 2/\sqrt 8,\log 3/3)^{\mathsf T}$，两核 $k=1,2$，截高 $H=128,256,512,1024$ 及零报告误差。用 python-flint 0.9.0 的 $144$ 位 Arb 球算术，取实际正纵坐标的右闭前缀，按解析重数计。 [144 位区间证书和输出](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7337956540)

背景积分在 $s=c+du$ 的折点 $u=-8,-7,-6,-1,0,1,6,7,8$ 间分段，再减去有限零点和与精确素数侧读数。下表为 $\|A^{-1}E_k(H)\|_\infty$ 的舍入值。

| 截高 $H$ | 正纵坐标数 | 线性密度 $p_1$ | 平方密度 $p_2$ |
| ---: | ---: | ---: | ---: |
| 128 | 42 | $3.80163748\times10^{-3}$ | $4.86480999\times10^{-3}$ |
| 256 | 111 | $2.08240941\times10^{-4}$ | $4.54990211\times10^{-4}$ |
| 512 | 278 | $8.66065399\times10^{-6}$ | $3.85650966\times10^{-5}$ |
| 1024 | 668 | $2.99785059\times10^{-6}$ | $2.92774175\times10^{-6}$ |

两种密度在 $H=512$ 与 $1024$ 处的偏差大小次序相反。

[素数频率与时钟筛选中的主结论](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-pair-signed-tail)

::: {.proposition #prop-ou-poisson-tail-prime-cube title="泊松高尾 Gram 矩阵与六素数立方体" status="written-proof" proof="pf-ou-poisson-tail-prime-cube" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix D, Poisson tail Gram matrices and the six-prime cube" request="https://github.com/the-omega-institute/trureturing-requests/issues/1597"}
固定宽度 $a>0$，在实际 $\zeta$ 零点的正负纵坐标上按重数赋予权重 $(a^2+\gamma^2)^{-1}$，归一化得到全谱泊松律。将它条件化于 $|\gamma|>H$，记所得余弦均值为 $F_H(s)=\mathbb E[\cos(s\gamma)\mid |\gamma|>H]$。对任意固定的两两不同的实数时刻 $t_1,\ldots,t_d$，令 $K_H(i,j)=F_H(t_i-t_j)$。记 $L_H=\log(H/(2\pi))+1$，取 $B_{ii}=0$，并令 $B_{ij}=b(t_i-t_j)$（$i\ne j$），其中 $b(s)=\Lambda(e^{|s|})e^{-|s|/2}$，$\Lambda$ 在整数素数幂以外取零。则在算子范数下

$$
K_H=I-\frac{B}{L_H}+O(H^{-1}) .
$$

误差对固定网格和任意有界正宽度范围 $0<a\le A$ 一致。同一网格上，由原全谱泊松律得到的 Gram 矩阵严格正定。

特取 $(p_1,\ldots,p_6)=(2,3,5,7,11,13)$，把这些素数的平方自由子集乘积的对数 $t_S=\log\prod_{i\in S}p_i$ 选为 $64$ 个时间地址，空集对应 $0$。极限矩阵 $B=\lim_{H\to\infty}L_H(I-K_H)$ 的非零项恰位于六维布尔立方体的 $192$ 条无向边上。它的 Walsh 特征值为 $\lambda_\epsilon=\sum_{i=1}^6\epsilon_i(\log p_i)/\sqrt{p_i}$，其中 $\epsilon\in\{-1,1\}^6$。最小间距 $\Delta$ 严格满足

$$
0.0064602246089990<\Delta<0.0064602246089991 .
$$
:::

::: {.proof #pf-ou-poisson-tail-prime-cube}
沿用本节的经典黎曼假设输入，将零点写为 $\rho=1/2+i\gamma$。正负纵坐标成对，取余弦后只需用正纵坐标求和，公因子 $2$ 在归一化时消去。[经典黎曼假设](lean:D5/S3/Zeros/GRH.riemannHypothesis)

对固定非零时滞 $s$，上面的固定频率兰道尾公式给出主密度 $-b(s)/(2\pi)$。时滞为零时，用 Riemann–von Mangoldt 计数公式，主密度为 $\log(u/(2\pi))/(2\pi)$。记正尾上用 $w(u)=(a^2+u^2)^{-1}$ 加权的余弦和为 $M_s$，则 $M_0$ 是未归一的尾质量。设右闭前缀的两个余项分别由 $C_s\log(2u)$ 和 $C_0\log(2u)$ 控制，且对所有 $u\ge H$ 成立。对 $H\ge 2\pi$，分部求和各有一个端点项和一个积分项。由 $w(u)\le u^{-2}$、$|w'(u)|\le 2u^{-3}$，二者合计至多为 $C_jD_H$（$j=s,0$），其中 $D_H=(2\log(2H)+1/2)/H^2$。

在两个主密度积分中以 $u^{-2}$ 代 $w(u)$，用 $0\le u^{-2}-w(u)\le a^2u^{-4}$ 控制误差。写 $h=L_H/(2\pi H)$，则 $M_s$ 与 $-b(s)/(2\pi H)$ 之差至多为 $E_s$，而 $M_0$ 与 $h$ 之差至多为 $E_0$，其中

$$
\begin{aligned}
E_s &= C_sD_H+\frac{b(s)a^2}{6\pi H^3},\\
E_0 &= C_0D_H+\frac{a^2}{2\pi H^3}
       \left(\frac{\log(H/(2\pi))}{3}+\frac19\right).
\end{aligned}
$$

若 $E_0<h$，由 $F_H(s)=M_s/M_0$ 得到

$$
\left|F_H(s)+\frac{b(s)}{L_H}\right|
\le r_s:=\frac{E_s+(b(s)/L_H)E_0}{h-E_0}.
$$

固定时滞时 $r_s=O(H^{-1})$，在 $0<a\le A$ 上可用 $A$ 代入余项界。对角恰为 $1$。对称余项矩阵的最大绝对行和至多为 $(d-1)\max_s r_s$，其中最大值取遍网格的非零时滞。这给出算子范数界，单点网格则直接成立。全谱 Gram 是相位向量的外积平均，其二次型下界为正的尾概率乘以 $K_H$ 的二次型。因 $K_H\to I$，充分大的 $H$ 使 $K_H$ 的最小特征值至少为 $1/2$，故全谱 Gram 严格正定。

两地址的较大整数乘积除以较小者。由唯一分解，这个比值恰在两个子集只差一个素数 $p_i$ 时为整数素数幂，且此时比值就是 $p_i$。因此 $B=\sum_{i=1}^6[(\log p_i)/\sqrt{p_i}]X_i$，其中 $X_i$ 翻转第 $i$ 位。每个位给出 $32$ 条无向边。归一 Walsh 特征向量 $S\mapsto 2^{-3}\prod_{i\in S}\epsilon_i$ 在 $X_i$ 下的特征值为 $\epsilon_i$。两个不同符号组的向量内积在其符号不同的一个坐标上求和即为零。这些向量构成正交归一基，给出上述极限谱。对每个 $\log p$，取反双曲正切级数的前 $140$ 项并用几何尾界包围余项，再用整数平方根包围 $\sqrt p$。有理算术将全部符号和的区间排序，验证其互不重叠，再对相邻区间作差，严格包围最小间距。[最小间距的有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9db4eed870d1fdbce9e1e434148443d8c622c12b/experiments/omega-unification/written-proof-certificates/six-prime-clocks.py)

在 $H\ge2\pi$、前缀余项界有效且 $E_0<h$ 时，若 $63 L_H\max_s r_s<\Delta/2$，则 $L_H(I-K_H)$ 的有序特征值与 $B$ 的对应特征值之差至多为 $63 L_H\max_s r_s$。这是实对称矩阵的 Weyl 扰动界，因而有限高度的特征值区间互不相交。也可用已经证实的间距下端点代替此充分条件中的 $\Delta$。
:::

## 固定纬度上的四个高斯读数 {#ou-four-gaussian-latitude-inverse}

在固定纬度上，已知热尺度 $s$ 充分小时，取共同截止 $T\ge4/s$，并将漂移和背景限制在给定范围内。此时四道高斯谱读数将带符号坐标的误差控制在与读数误差同阶。横向坐标互为反射的两个端点在漂移与背景相同时给出相同的理想读数。[四道热读数的稳定性估计](appendix-f-finite-cap-heat-traces.md#ou-heat-four-gaussian-latitude)

## 高斯钟的三个素数对 {#ou-waist-gaussian-clock-prime-pairs}

[三对素数的高斯钟读数](appendix-g-waist-spin-calibration.md#ou-waist-gaussian-clock-prime-pairs)给出每份制备各有一只素数钟可能失效时，区分两条等长路线的共同误差半径。

## 怎样从九圈后的点击奇偶性读出素数幂？ {#ou-waist-odd-count-single-cutoff}

在九圈三槽模型中，点击总数的奇偶保有整条记录的总变差距离。在同一截止高度以空窗标定后，可以从奇数计数的总体概率差估计素数幂权重。[奇偶读数、窗口与截断误差](appendix-g-two-route-arrival-and-proper-time.md#ou-nine-lap-prime-power-contrast)

## 五个素数钟相位的多信号读数 {#ou-prime-stations-with-shared-phase}

`MODEL` 给早、晚两条相干路径编码为 $|E\rangle,|L\rangle$。相位器保持早路不动，给晚路乘 $z$。每批抽一次 $z$，对其中的每份信号使用同一设置，再舍去设置标签。比较两种参考，一种在圆周上均匀抽取，另一种在素数 $2$ 的五个相位 $z_j=\exp(i\gamma_j\log 2)$ 上抽取，其中 $\gamma_j$ 是按高度排列的第 $j$ 枚正零点纵坐标，$j\in\{1,2,6,7,11\}$。先制备信号并选定门，再独立抽取参考。令 $M_m=\sum_j w_j z_j^m$，取满足 $M_0=1,\ M_1=M_2=0$ 的权 $w_j$。 `CERT` 固定零点纵标的区间包围给出这组方程的唯一解，并确认五个权均为正。[五站正权的构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7330269339)

`ARGUED` 在 $r$ 份信号中，把恰有 $k$ 份走晚路的历史投影记为 $\Pi_k$。给定联合输入 $\rho$，五站相位平均把 $\Pi_k\rho\Pi_\ell$ 乘以 $M_{k-\ell}$，圆周均匀平均则只保留 $k=\ell$ 的块。两种参考在所有输入与测量上相同，当且仅当 $M_1,\ldots,M_r$ 全部消失。若其中一个 $M_m$ 非零，可相干叠加晚路计数相差 $m$ 的两条历史，再调节读头相位测出其干涉。由此，五站参考在一份、两份上精确实现均匀相位平均，即使制备中还带一个未经过相位器的辅助系统。

`ARGUED` 三份信号首次留下差异。此时只有 $|EEE\rangle$ 与 $|LLL\rangle$ 之间的相干仍能区分两种参考。`CERT` 对五站作区间计算得 $|M_3|\simeq0.694250576$。`ARGUED` 设两个极端历史上的概率分别为 $p_0,p_3$，其间的输入相干块为 $B$，块中可含辅助系统。两态的迹距离为 $D=|M_3|\,\|B\|_1$。正块矩阵的分解给出 $\|B\|_1\le\sqrt{p_0p_3}\le1/2$。制备两条极端历史的等幅叠加，并按第三矩的相位测量对称、反对称组合，便达到 $D=|M_3|/2$。若各份独立制备为早晚等幅的纯态，则 $p_0=p_3=1/8$，得到 $D=|M_3|/8$。

`MODEL` 再考虑带经典旗标的储存。每份的早、晚相干储存端口各有无条件概率 $1/4$。相移器只作用于储存成功的信号，整组储存旗标在抽取共同参考前产生且独立于该参考。在全储存旗标下，三份信号仍为早晚等幅纯态的乘积。 `ARGUED` 全储存块的条件迹距离为 $|M_3|/8$。其余旗标块至多有两份信号受到相移，由 $M_1=M_2=0$，两种参考在这些块的输出相同。正交旗标块的迹距离按概率加权相加，设 $p_{\mathrm{all}}$ 为全储存概率，则按所有制备计的距离为 $D=p_{\mathrm{all}}|M_3|/8$。若三份带旗标的储存操作也彼此独立，则全储存概率为 $(1/2)^3=1/8$，给出 $D=|M_3|/64$。在两种参考等先验时，辨认参考的最佳成功概率是 $(1+D)/2$。若每份各自独立更新参考，则两种单份信道的任意张量幂仍相同。[三份联合读出的推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7330935632)

`MODEL` 保留一个门位，就能检验这种相同是否取决于观测切口。让两种参考都给同一份信号加相位，并报告 $\Re(ze^{-i\theta})\ge0$ 是否成立，边界计入正标签。切向 $\theta$ 事先固定且已知。`ARGUED` 设五站在正半圆的总权重为 $q_\theta$，其中的未归一首矩为 $t_\theta=\sum_{j:+}w_jz_j$。均匀参考的对应量为 $1/2,e^{i\theta}/\pi$。在正标签块，两种输出之差的对角项由质量差决定，非对角项由首矩差决定。将读头转到首矩差的相位后，这个差映射是恒等与晚路变号两种作用的实线性组合。两个系数的绝对值之和给出带辅助系统时的上界，而两种作用将平衡纯输入变为正交态，故该界可达。负标签块反号，最优单份迹距离因而是 $D(\theta)=\max(|q_\theta-1/2|,|t_\theta-e^{i\theta}/\pi|)$。

`ARGUED` 改变切向，只有在十个边界方向 $\arg z_j\pm\pi/2$ 才会换站。每段内正标签的质量和首矩恒定，首矩差的极值可由两端点及段内与首矩同向或反向的切向求得。`CERT` 用所引纵标与权的区间包围遍历各段，并单独纳入闭半圆的边界站，得到 $\min_\theta D(\theta)\simeq0.0683420244$ 和 $\max_\theta D(\theta)\simeq0.205314841$。例如在 $101.82^\circ$ 方向，正标签选中第 2、6、7 站，只读这个标签的频率即达到最小距离。任何固定切向都留下差异。`ARGUED` 若每批独立且均匀抽取切向，隐藏切向且整批只产生一个标签，则每个站点的正标签概率都是 $1/2$，在一份和两份信号上均恢复精确相等。[十个切口与单份迹距离的区间计算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7331287334)

`MODEL` 若每个信号都报告一个门位，两个门位和一次干涉读数还可分开两种记忆。第一份均匀抽隐藏切向，并独立地从所选参考分布抽相位。第二份以概率 $s$ 复用相位，以概率 $c$ 复用切向；两项决定彼此独立，未复用的量各自独立重抽。给每份记半圆符号 $F_i=\operatorname{sgn}\Re(z_i e^{-i\theta_i})$。制备 $(|EL\rangle+|LE\rangle)/\sqrt2$，相移后投到这两条历史的对称、反对称组合，得到 $Y=\pm1$。`ARGUED` 两份复用相位时干涉均值为一，独立抽相位时因首矩为零而给零，故 $\mathbb E Y=s$。记 $G=\mathbb E(F_1F_2)$、$H=\mathbb E(F_1F_2Y)$。两相位相距短角 $d$ 时，共用均匀切向的符号积均值为 $K(d)=1-2d/\pi$。独立抽相位时记 $g=\mathbb E K(d)$、$J=\mathbb E[K(d)\cos d]$，于是 $G=c[s+(1-s)g]$、$H=c[s+(1-s)J]$。

`ARGUED` 均匀相位给 $g=0$、$J_0=4/\pi^2$。将实测的 $s$ 代入 $W=[s+(1-s)J_0]G-sH$，均匀参考在全部复用概率下均给零。五站上 $W=c(1-s)[(1-s)gJ_0+s(g+J_0-J)]$。`CERT` 用所引区间包围对两个独立站点求正权和，括号内两个系数分别约为 $0.02502656$ 与 $0.02632536$，均为正。`ARGUED` 因此恰在 $c>0,\ s<1$ 时，这三个总体均值能排除任何复用参数的均匀参考。若 $c=0$，两门位独立公平；若 $s=1$，条件门位分布与同一站点的选择无关。两种边界上，完整的两份带标签信道均相同。[配对干涉、连续参考与五站双重求和](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7332465176)

## 隐去延迟位置后需要几份信号？ {#ou-waist-erased-delay-copies}

`MODEL / ARGUED` 在这个四模实验中，全组信号共用一次安装和四个相互独立的均匀模相位。沿有向环回到原模的相干项可以保留下来。取[两条等钟速腰面路线](appendix-a-arc-body-transport.md#ou-body-equal-clock-rate-geodesics)，将首处分岔的符号编码为[占据计数算例](appendix-h-four-spectrum-clock-readings.md#ou-waist-occupation-count)的同一个四模态 $G_\sigma$。角频率为 $(-\alpha,\alpha,\beta,-\beta)$，取首两枚正纵标及其共轭对。给定谱时刻，各份信号独立制备并演化。全组共用一次均匀的对内置换及一组对角重相位。给定置换和谱时刻表，各模相位仍相互独立且在圆周上均匀。两路采用同一谱时刻表分布，整张时刻表独立于安装置换。保留端口身份和联合态，直到作相干 Born 测量。 [@thm-ou-ch03-imported-rh] · [@ex-ou-first-two-ordinates-prime-certificate]

共同重相位只留下行字与列字中各模出现次数相同的矩阵元。沿方环选定一个方向，令第 $j$ 条边的正反次数为 $p_j,q_j$，对角槽数为 $\ell$。每个顶点进出平衡，故四条边的 $p_j-q_j$ 同为整数 $k$。标记边的总次数与 $k$ 同奇偶，只有奇数 $k$ 能区分路线。槽数满足 $n=4|k|+2\sum_j\min(p_j,q_j)+\ell$。所以三份及以下全态相同。四、五份的带符号项恰走有向方环一圈，另有零个或一个对角槽。四种安装的环频差多重集都是 $\{-S,-D,D,S\}$，其中 $S=\alpha+\beta$、$D=\beta-\alpha$。时刻可交换时，频差的排列给出同一平均相位，两种保向与两种反向安装的路线差抵消，故五份及以下仍全态相同。

让一个已知槽相对其余槽的共同基准延迟 $\tau$，记 $F=\mathbb E[\sin(\alpha\tau)\sin(\beta\tau)]$。对四种安装取平均，四份带符号的平衡矩阵元大小为 $2|F|/16^4$。当 $F\ne0$，这 $48$ 项分属六个四维块，每块的交叉块为 $ikJ_2$ 或其伴随，其中 $J_2$ 是二阶全一矩阵，$k=2F/16^4$。每块的非零特征值为 $\pm2k$，故全态迹距离为 $12|k|=3|F|/8192$。

独立于安装置换，均匀抽取延迟槽。再独立地按同一律抽取延迟量 $\tau$，随后擦去槽位标签。对行字 $r=(0,2,1,3,0,2)$、列字 $c=(2,1,3,0,2,0)$，末两槽沿同一条边往返。在四种安装中，环的符号依次为 $(-,+,+,-)$，往返边的频差绝对值依次为 $(S,D,D,S)$。均匀平均六个延迟位置时，四个环位置的贡献相消。另两个位置的贡献给出矩阵元 $2i\,\mathbb E[4(\cos(D\tau)-\cos(S\tau))]/(4\cdot6\cdot16^6)=2iF/(3\cdot16^6)$。置换平均后的态对槽位排列不变，把效应 $(I+i\lvert r\rangle\langle c\rvert-i\lvert c\rangle\langle r\rvert)/2$ 对槽位排列再平均仍有点击差 $2|F|/(3\cdot16^6)$。该固定二元读数也给出六份全态迹距离的下界。

槽数公式在六份时只容许一圈加两个对角槽，或一圈加一条往返边。前者仍由安装平均抵消。换环向或换往返边只改变符号或互换 $S,D$，故后者的大小相同。两种环向、四条往返边各给出 $6!/2!$ 种槽序，因为六条有向边中恰有一条出现两次。因此 $F\ne0$ 时差矩阵共有 $2880$ 个同模非零元。故在这两种单槽延迟安排下，四份带标签与六份无标签各自的全态重合条件恰为 $F=0$。`NUM` 若 $\tau$ 支撑在 $[0.08,0.09]$，两正弦为正，乘积的对数严格凹，区间计算在两端验证 $F>0.898$。保留延迟标签至少需要四份，隐藏标签至少需要六份，两界均可达到。按固定采集律独立重复整组制备时，点击频率收敛到相应的总体概率。 [环路计数、全态差与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337101770)

## 同一批零点怎样支持三槽钟的反馈判路？ {#ou-adaptive-three-slot-prime-tails}

直达和折行路线虽有相同的霍普夫端点，在给定误差范围内，比较标定的三槽时钟上下两个相邻间隙的尾概率，仍能判别路线。对所有可能查询的阈值同时控制误差，就可以重复使用同一批谱样本。[带反馈的阈值估计与样本数](appendix-g-two-route-arrival-and-proper-time.md#ou-three-slot-adaptive-clock-sampling)

## 用一个固定交换设置分辨等时路线 {#ou-fixed-exchange-recurrent-lags}

在给定的全谱三角窗和共用时延扰动范围内，选择回归时滞后，同一个交换分析器保留逾 $99\%$ 的连续锁相间隔。[回归时滞与读数界](appendix-g-two-route-arrival-and-proper-time.md#ou-recurrent-exchange-phase-estimate)

## 相位孔径下两次谱抽样的联合读数 {#ou-app-prime-fresnel-pairing}

在同一孔径设置下比较两次谱抽样。取理想点端，并沿用中点切口的一维自由传播核与高斯孔径。[中点切口与孔径标定](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-native-fresnel-midcut)

<a id="filter-fresnel-prime-tag"></a>

**素数幂相位能区分共用绝对纵坐标与独立重抽吗？** `MODEL` 取原生直角切口和随机正负相位梯度，匹配孔宽 $\sigma^2=a$。在该切口实验的标定单位中取 $M=L=\hbar=K=g=1$，于是 $a=\operatorname{artanh}(t^2)$，$d=\sqrt2\,t/(1+t^2)$。给定正纵坐标 $\gamma$，在孔径中心 $d,0$ 分别以相位关闭时本处的强度作除数，然后将两处归一强度相减，得到
$$
 W_t(\gamma)=e^{-a\gamma^2/2}\bigl(\cosh(d\gamma)-1\bigr).
$$
按中心宽度为一的泊松律抽取纵坐标，正负合并后第 $\gamma$ 项的权重正比于 $2m_\gamma/(1+\gamma^2)$，$m_\gamma$ 为重数。对整数 $x>1$，同步记录余弦 $\cos(\Gamma'\log x)$，以切口强度差加权，读 $Q_x=\mathbb E[W_t(\Gamma)\cos(\Gamma'\log x)]/\mathbb E W_t(\Gamma)$。余弦与强度差均为偶函数，故两路沿用同一绝对纵坐标即可。这个统计量取两个总体均值之比。若独立重抽，读数恰为 $\mathbb E\cos(\Gamma'\log x)$，与弧参数无关。[匹配孔宽处的相位读数](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-native-paired-phase-cut)

`ARGUED` 共用全谱抽样时，
$$
 \lim_{t\downarrow0}\log(1/t)\,Q_x=-\frac{\Lambda(x)}{\sqrt x}.
$$
具体地，把分子与分母都写成未归一的正纵坐标和。以 $\gamma^{-2}$ 代替 $(1+\gamma^2)^{-1}$ 各只产生 $O(t^2)$ 误差，因为 $W_t(\gamma)\le C t^2\gamma^2$ 且 $\sum_\gamma(1+\gamma^2)^{-1}<\infty$。置 $u=t\gamma$，$f_t(u)=e^{-a u^2/(2t^2)}(\cosh(du/t)-1)/u^2$ 并在零处连续延拓。$f_t,f_t'$ 在 $[0,1]$ 上一致有界，在无穷远处有共同的高斯衰减上界。令 $I=\int_0^\infty e^{-u^2/2}(\cosh(\sqrt2 u)-1)u^{-2}\,du>0$。由 $a/t^2=1+O(t^4)$、$d/t=\sqrt2+O(t^2)$，积分 $\int f_t=I+O(t^2)$。将 $2t^2 f_t(t\gamma)$ 分部求和，黎曼–冯·曼戈尔特零点计数给出分母 $(t/\pi)[I\log(1/t)+O(1)]$。相应的朗道余弦计数主项为 $-H\Lambda(x)/(2\pi\sqrt x)$，其 $O_x(\log(2+H))$ 余项经分部求和贡献 $O_x(t^2\log(2/t))$，故分子为 $-tI\Lambda(x)/(\pi\sqrt x)+O_x(t^2\log(2/t))$。因此非素数幂处有更强的 $Q_x=O_x(t)$。若固定有限目录再缩弧，$W_t(\gamma)/t^2\to\gamma^2$，共用读数趋于以 $m_\gamma\gamma^2/(1+\gamma^2)$ 加权的有限余弦均值。[冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [朗道固定频率公式，式 (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

`CERT` $t=1/64$ 时，以下区间包含全谱的总体读数。

| $x$ | 共用绝对纵坐标 | 独立重抽 |
|---|---:|---:|
| $2$ | $(-0.234440,-0.234439)$ | $(-0.3825,-0.3686)$ |
| $6$ | $(0.040865,0.040866)$ | $(0.2843,0.2977)$ |

共用时保留 $0<\gamma\le H=1024$ 的 $668$ 项，独立时保留 $0<\gamma\le H=10000$ 的 $10142$ 项。对各纵坐标加减 $3\cdot10^{-9}$ 作区间运算。对 $H\ge2\pi e$，以按重数求和的尾界 $\sum_{\gamma>H}\gamma^{-2}\le L_H$ 为界，其中 $L_H$ 由局部恢复中的 $L_T$ 取 $T=H$ 得到。独立时未归一的分母尾项在 $[0,2L_H]$，分子尾项绝对值不超过 $2L_H$。共用时上述两界再乘 $e^{-aH^2/2+dH}$，因为 $H>d/a$ 后该包络递减。上述尾界作用于未归一的和。从有限目录的条件均值出发时，须先乘回其保留权重。对扩大后的正分母和带符号分子作区间除法，就把未列出的全部零点纳入表中。[Odlyzko 零点表与精度说明](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [正纵坐标尾项估计](https://doi.org/10.1090/mcom/3652) · [局部恢复中的尾界公式](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-finite-zero-certificate)

<a id="filter-fresnel-finite-mark-couplings"></a>

**若两个时钟的读数始终与独立抽样的预测相符，能据此确定两路抽到的高度独立吗？** `MODEL` 将[切口实验](#filter-fresnel-prime-tag)限制在 $n$ 个互异的正纵坐标 $\gamma_j$，两路边缘概率均为已知正向量 $p$。令 $P_{ij}$ 为切口高度取 $\gamma_i$ 且时钟高度取 $\gamma_j$ 的概率，$w(t)_i=W_t(\gamma_i)$，$c_x(j)=\cos(\gamma_j\log x)$。读数为 $w(t)^TPc_x/(w(t)^Tp)$。将常数行 $\mathbf1^T$ 与所用的各行 $c_x^T$ 排成矩阵 $A$，记其秩为 $r$。

`ARGUED` 令 $E=P-pp^T$。在任一非空开弧参数区间上，各标记始终与独立法同读，当且仅当 $EA^T=0$，此外边缘分布要求 $\mathbf1^TE=0$。为证必要性，注意 $W_t(\gamma_j)$ 在 $0<t<1$ 上实解析。若它们的一个线性组合在开区间上恒为零，则在整个区间上为零。当 $t\uparrow1$，$a=\operatorname{artanh}(t^2)\to\infty$ 且 $d\to1/\sqrt2$。将线性组合除以最小高度的 $e^{-a\gamma_j^2/2}$，只有该项留下非零因子 $\cosh(\gamma_j/\sqrt2)-1$。逐一消去各高度即得线性无关。由此每一行扰动都在 $\ker A$ 中，前 $n-1$ 行可自由选择，最后一行由列和确定。乘积分布严格为正，故其附近保持读数的扰动维数恰为 $(n-1)(n-r)$。对任意 $m$ 个固定标记，取 $m+2$ 个不同正高度就足以构造一对同读的不同分布。

`CERT` 取前四个实际正纵坐标，$p_j$ 正比于 $(1+\gamma_j^2)^{-1}$，令 $A$ 的行依次为 $\mathbf1^T,c_2^T,c_6^T$。删去其第 $j$ 列得到 $A_{-j}$，置 $b_j=(-1)^{j-1}\det A_{-j}$、$v=b/\|b\|_\infty$。用 $14.134725142,21.022039639,25.010857580,30.424876126$ 各自加减 $3\cdot10^{-9}$ 计算，四个带符号子式依次位于 $(-0.757,-0.756)$、$(1.316,1.317)$、$(-0.736,-0.735)$、$(0.174,0.175)$。令 $\epsilon=p_4^2/2$，则
$$
 P=pp^T+\epsilon(e_1-e_4)v^T
$$
严格为正，且由 $Av=0$ 同时保持边缘与两个标记的所有读数。四个高度中任取三个对应的列都独立。用这份目录作成反例至少需要四个高度，每一非零扰动行都须改变四格，列和为零又至少需要两行。上式恰改变八格。这里的支撑数计算于绝对纵坐标上。[Odlyzko 零点表与精度说明](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

增加延迟 $\log11$，有 $1.87664<v^Tc_{11}<1.87665$。仅用 $t=1/64$ 即得此例与独立法的读数差 $\epsilon(w_1-w_4)v^Tc_{11}/(w^Tp)\in(-0.019114,-0.019113)$。若要恢复这四个高度上任意具有指定边缘的联合分布，取 $t=1/10,1/16,1/32$ 与 $x=2,6,11$ 的九种组合。令 $B$ 的四行依次为 $\mathbf1^T$ 及三行 $w(t)^T$，$C$ 为 $A$ 增补 $c_{11}^T$。区间代入给出 $0.0062072<\det B<0.0062073$，$v^Tc_{11}\ne0$ 确保 $C$ 可逆。将九个读数各乘回 $w(t)^Tp$，加上已知边缘，即组成 $BPC^T$ 的全部元素，两侧求逆就得到 $P$。正联合分布在固定四点边缘下有九个自由度，所以九个固定标量线性读数也是识别全部联合分布的下界。

<a id="filter-fresnel-nine-readout-errors"></a>

**九项强度比各有绝对误差时，单格联合概率还能读准多少？** `MODEL` 取[前四个正零点的九项读数](#filter-fresnel-finite-mark-couplings)，视两路的边缘 $p$ 与探针矩阵均已标定。目录的纵坐标区间用来包围各个准确标定下的放大率。三个时钟仍为 $\log2,\log6,\log11$，三个弧参依次为 $h/10,h/16,h/32$。把上一段矩阵 $B$ 的各探针行除以 $w(t)^Tp$，所得矩阵记作 $\widetilde B_h$。从 $\widetilde B_h^{-1},C^{-1}$ 各删去第一列，分别得到 $L_h,R$。记 $\|A\|_\infty=\max_i\sum_j|A_{ij}|$，$\|A\|_{\max}=\max_{ij}|A_{ij}|$。

`ARGUED` 设九项归一读数的误差矩阵为 $E$，各自满足 $|E_{rs}|\le\delta$。相同边缘下，反演出的概率矩阵误差为 $L_hER^T$。故精确的最坏误差放大系数为
$$
 K(h)=\sup_{\|E\|_{\max}\le1}\|L_hER^T\|_{\max}
     =\|L_h\|_\infty\|R\|_\infty .
$$
逐项取绝对值得上界。取两个最大行和所在的行，把 $E$ 设为这两行符号向量的外积即取等。

`CERT` 在原来的 $h=1$ 处，用前段纵坐标区间求逆，得 $61.7748<K(1)<61.7751$。最大行分别为 $L_1$ 的第三行、$R$ 的第一行，二者的符号依次都为 $s=(-1,1,-1)^T$。对 $\delta=10^{-4}$，取两张表
$$
 P_\pm=pp^T\pm\delta(L_1s)(Rs)^T .
$$
两表中每一格均大于 $0.011$，边缘都是 $p$，九项读数距乘积表的对应读数均恰为 $\delta$。切口取第三个高度而时钟取第一个高度的概率 $P_{31}$ 在两表之间相差 $2\delta K(1)\in(0.0123549,0.0123551)$。仪器报出乘积表的九项读数时，两个候选都满足误差限制，故任何估计在其中至少一个候选上的该格误差不小于 $\delta K(1)$。这里的 $\delta$ 约束最终归一强度比。

`ARGUED` 当 $h\downarrow0$，$K(h)=h^{-4}(\kappa+O(h^2))$。记 $\xi_j=\gamma_j^2$、$\mu=p^T\xi$，向量各次幂按分量取。将归一行 $w(t)^T/(p^Tw(t))$ 展到 $t^4$，其 $1,t^2,t^4$ 三项系数是关于 $\xi$ 的一、二、三次多项式，首项系数分别为 $1/\mu,-1/(3\mu),19/(360\mu)$。令 $J$ 的行为 $\mathbf1^T,\xi^T/\mu,-(\xi^2)^T/(3\mu),19(\xi^3)^T/(360\mu)$。以实际展开系数替换这些多项式的首项，只会在 $J$ 上左乘一个单位下三角矩阵。取 $V$ 第一行为 $(1,0,0,0)$，其余行为 $(0,1,b,b^2)$，其中 $b$ 依次取 $10^{-2},16^{-2},32^{-2}$。先将 $\widetilde B_h$ 左乘 $V^{-1}$，再将第三、四行除以 $h^2,h^4$，就得到上述展开系数矩阵加 $O(h^2)$。$V$ 与 $J$ 可逆，因其节点各自互异。单位下三角变换固定最后一个基向量 $e_4$。令 $D$ 表示从 $J^{-1}e_4e_4^TV^{-1}$ 中删去第一列后的矩阵，便有 $\kappa=\|D\|_\infty\|R\|_\infty$。要在这些缩小的弧参上维持固定的单格反演误差保证，归一读数的误差预算须相应缩到 $h^4$ 阶。

`CERT` 对上述四个指定纵坐标，仍以每个表列值为中心取半径 $3\cdot10^{-9}$。在该区间盒内，用拉格朗日基多项式的首项系数包围 $J^{-1}e_4$ 和 $e_4^TV^{-1}$，用余子式与行列式包围 $R$，由两项行和范数得 $68.0548<\kappa<68.0551$。[零点目录与精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="filter-fresnel-gain-budget"></a>

**缩弧时，调孔宽或提高相位增益能恢复多少分辨率？** `MODEL` 仍测[同一组九项归一强度比](#filter-fresnel-nine-readout-errors)，弧参 $t=h/m$，$m=10,16,32$，只调切口的物理设置。沿用 $a=\operatorname{artanh}(t^2)$、$d=\sqrt2\,t/(1+t^2)$ 的标定单位。取 $v=\sigma^2/a>0$，$b=v/(1+v^2)\le1/2$，在切口施加等概率的正负梯度 $\pm g\gamma$。两个孔径中心分别除以本处相位关闭时的强度，前述高斯公式给出强度差
$$
 W(\gamma)=e^{-A\gamma^2}(\cosh(D\gamma)-1),\qquad
 A=bag^2,\quad D=2bdg .
$$
各时钟继续以 $w=W(\gamma_j)$ 形成 $w^TPc_x/(w^Tp)$，其中有限目录、边缘和时钟均按前段标定。

`ARGUED` 允许三档任取正孔宽和非零增益。令 $r=h\max_m|g_m|$。当 $r\to0$，取 $\xi_j=\gamma_j^2$，将 $W$ 除以 $D^2/2$ 后再展开，所得向量为 $\xi+(D^2/12-A)\xi^2+O(r^4)$。这里 $A=O(r^2),\,D=O(r)$，余项在四个高度及所有孔宽上一致，其按 $p$ 加权的均值趋于 $p^T\xi>0$。令 $u_j$ 正比于 $\prod_{\ell\ne j}(\xi_j-\xi_\ell)^{-1}$ 并取 $\max|u_j|=1$。拉格朗日插值给出 $u^T\mathbf1=u^T\xi=u^T\xi^2=0$。因此
$$
 P_\pm=pp^T\pm0.005\,u(e_1-e_4)^T
$$
具有相同边缘，每格均为正，因为 $\min p_j>0.108$。两表最大单格差为 $0.01$，全部九项归一读数之差却均为 $O(r^4)$。即使孔宽逐档随弧调整，固定增益时任何有界误差的反演仍要面对这对候选。若要在任意小弧上保持一致有界的反演放大率，三档中最大相位增益至少须达 $1/h$ 阶。

`CERT` 三档共用实际增益 $g=1/h$ 并各取匹配孔宽 $\sigma^2=a$，足以达到这个阶。在 $0<h\le0.1$ 上，三个对比度均值 $w^Tp$ 均大于 $0.3295$，前段定义的九项误差放大率均小于 $68$。复算时，令 $z=h^2/m^2$，用 $1\le\operatorname{artanh}(z)/z\le1+z^2/[3(1-z^2)]$ 同时包住整段弧参，取
$$
 A=\frac{\operatorname{artanh}(z)/z}{2m^2},\qquad
 D=\frac{\sqrt2}{m(1+z)} .
$$
以四个纵坐标的区间求出 $w^Tp$ 及各归一行，再求逆矩阵行和，即得上述界。各孔径处若单独测得的带标记、无标记平均强度各有绝对误差 $\epsilon$（以本处已标定的相位关闭强度为单位），则分子与分母的差分误差均至多 $2\epsilon$。由 $|Q_x|\le1$，当 $2\epsilon<0.3295$ 时，单格概率误差至多为 $68\cdot4\epsilon/(0.3295-2\epsilon)$。两个关闭强度与开放切口端点强度之比均至少为 $1/(e\sqrt2)$，因为在匹配孔宽处它们分别为 $1/\sqrt2$ 与 $e^{-d^2/(2a)}/\sqrt2$，而 $d^2\le2a$。

恢复长度尺度 $L$ 后，最高目录高度所需的相位梯度为 $\gamma_4/(Lh)$。对进入相位器时有有限动能、且与梯度符号独立的自由探针，乘 $e^{\pm i\gamma Y/(Lh)}$ 使横向动量平移 $\pm\hbar\gamma/(Lh)$，符号平均的动能增量为 $\hbar^2\gamma^2/(2ML^2h^2)$。这给出了上述分辨率所需的相位梯度与探针能量尺度。

## 平滑计数如何辨认分割的动量区间？ {#ou-finite-band-variance-gap}

取傅里叶窗 $\widehat g(h)=[1-(8h/7)^2]_+^2$。由经典黎曼猜想 [@thm-ou-ch03-imported-rh] 的临界线输入，对按重数计入的正零点，在 $[0,T\log T/(2\pi)]$ 上均匀抽取展开坐标的原点，用 $g$ 作平滑计数，方差趋于 $49/320$。在强度为 $1$ 的平稳标量行列式点过程模型中，长度为 $1$ 的完全占据动量集 $E$ 给出结构因子 $S_E(h)=1-|E\cap(E+h)|$，相应方差为 $V(E)=\int|\widehat g(h)|^2 S_E(h)\,dh$。比较 $I=[0,1]$ 与 $E_\delta=[0,1-\delta]\cup[1,1+\delta]$，其中 $0<\delta\le1/8$。当 $2\delta\le|h|\le7/8$ 时，两个结构因子都等于 $|h|$。它们在近原点处的差是底宽 $2\delta$、峰高 $\delta$ 的三角形（取正频率）。因此 $V(I)=49/320$，方差差随 $\delta$ 趋零以 $2\delta^2$ 为首项，而到最近单位区间的 $L^1$ 距离是 $2\delta$。在分割 $\delta=1/8$ 处，方差差为 $4816531/169414560$。[带限方差推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294519185)

## 时钟抖动下的双区间点击探测器 {#ou-detector-split-band-click-jitter}

**模型算例。** 在等长腰球面的一转路与二转路上，分别制备占据集 $E=[0,1]$ 与 $E=[0,1/2]\cup[1,3/2]$ 的平稳标量行列式点击流，核为 $k_E(r)=\int_E e^{2\pi i u r}\,du$。位移前，结构因子 $1-|E\cap(E+h)|$ 加上原点单位质量，以帐篷 $W(h)=(1-2|h|)_+$ 积分，依次读得 $13/12$ 与 $7/6$。在同一标定时间单位下，每次试验独立地以概率 $q$ 开启时钟抖动，开启时每个点击独立等概率移前或移后 $7/16$，静默时保持原时刻。各点击另以概率 $0<p\le1$ 独立保留，位移后在 $[0,1/2]$ 内收集时间戳，擦除时钟设置。用二点密度 $1-|k_E(r)|^2$ 对位移后两点均落在窗内的原始点对位置积分，再按位移与保留概率平均，可得唯一的 $q\approx0.948135666439$ 使全窗有序对数的期望 $\mathbb E[N(N-1)]$ 相等。此时一转路在开头 $1/16$ 内至少出现两次点击的概率仍高出 $p^2/6144$ 以上。频带归属是探测器的制备条件。用真实零点验证该制备还需建立到读出端口的标定关系。[蒙哥马利配对主定理](https://doi.org/10.1090/pspum/024/9944) · [等长腰球面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342633269)

## 只测两端会错过哪一段素数相位？ {#ou-four-multiple-endpoint-only}

`MODEL` 固定一个素数 $p$，从黎曼 $\zeta$ 函数的非平凡零点高度 $0<\gamma\le T$ 中按重数均匀取样，读出相位 $x=\{\gamma\log p/(2\pi)\}$。当 $|mx-j|>t$ 对 $m=1,2,3,4$ 和所有整数 $j$ 都成立时，相位才通过。仪器把同一个起始相位向前平移预设的 $d$ 圈。比较两端都通过与闭线段上每一点都通过。若 $x+d>1$，两种实验都判未通过，分母始终为按重数计的 $N(T)$。[上游 `clearance_volume` 的连续扫描及零位移长度](https://github.com/the-omega-institute/trureturing/blob/7e4de48a511d408669e5e0ffe7256794091e932f/D5/S3/Observer/Conditioning/FourMultiplePhaseClearance.lean#L210-L215)

`ARGUED` 当 $0<t<1/7$ 且 $0\le d\le t/2+\min(t/6,(1-7t)/12)$，两端通过而整段未通过的起点总长度为 $2\max(0,d-t/2)$。把 $j/m$ 化为既约分数 $a/q$ 后，同心禁区中最宽的一条半宽为 $t/q$。四阶 Farey 邻点 $a/q,b/r$ 之间便留下长度 $(1-(q+r)t)/(qr)$ 的开放窗口。六个窗口的最短长度是 $(1-7t)/12$。内部禁区中，只有 $1/4$ 和 $3/4$ 附近的两条宽为 $t/2$，其余宽至少 $2t/3$，所以 $d\le2t/3$ 时跨不过它们。跨过闭禁区 $[u,v]$ 要有 $v-d<x<u$。相邻窗口各长至少 $d-t/2$，所以在所给步长范围内，这两条窄带各贡献 $\max(0,d-t/2)$，对应起点互不相交。于是步长不超过 $t/2$ 时两种判定一致，刚超过便会在正测度的起点上分歧。[原始区间推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7377421891) · [有理参数复算](#ou-four-multiple-endpoint-only-exact)

`ARGUED` 固定 $p,t,d$。由冻结定理 [@thm-ou-ch03-imported-rh]，非平凡零点写成 $\rho=1/2+i\gamma$。对每个固定整数 $k>0$，在尖截断的 Landau 公式中取底数 $p^k$，再除以 $p^{k/2}$，得到 $\sum_{0<\gamma\le T}e^{ik\gamma\log p}=O_{p,k}(T)$。负频取共轭。按重数计的 $N(T)\sim T\log T/(2\pi)$ 使每个非零频率的平均趋零。Weyl 判据将这些边界有限的通过集及漏检集的长度转为以所有 $N(T)$ 为分母的极限频率。[附录 C.1 的尖截断公式](appendix-c.md#尖截断的陆道和) · [固定频率推导](https://github.com/the-omega-institute/trureturing/issues/38714#issuecomment-7361978540)

### 指定步长的有理复算 {#ou-four-multiple-endpoint-only-exact}

`CERT` 取 $t=1/40$、$d=1/64$ 圈。六个开放窗口的长度按对称性成对，分别是 $7/32$、$11/160$、$7/48$。每个窗口都长于 $d$，整段通过的长度为 $2(7/32+11/160+7/48)-6/64=371/480$。两条窄带各增加 $1/64-1/80=1/320$ 的端点通过起点，所以两端均通过的长度是 $371/480+1/160=187/240$。三个数都以一整圈为分母，适用于这组容差和步长。

`ARGUED` 用同一组参数和任一固定素数 $p$，由上面的 Landau 与 Weyl 推导，按重数计的正零点上，两端和整段通过比例分别趋于 $187/240$ 和 $371/480$，漏检比例趋于 $1/160$。

## 下偏差事件与剩余混合能量估计 {#ou-three-clock-residual-mixed-energy-calculation}

取三个固定的不同素数作为钟的标签。记 $L=\log T$，取 $0<\epsilon<1/2$ 及 $D^{1-2\epsilon}\asymp L$，令 $\delta=D^{-1-\epsilon}$、$n=\lceil1/\delta\rceil-1$。对每个 $0<\gamma\le T$ 的正零点纵坐标，钟 $r$ 的相位以圈计为 $x_r=\gamma\log r/(2\pi)\bmod 1$。在读取纵坐标前，为每只钟预设一个至多有 $CD$ 个中心的集合，常数 $C$ 与 $D$ 无关。下偏差事件 $E_{\rm lower}$ 是三只钟的相位都在各自中心集合的闭 $\delta$ 邻域内，距离为 $\|x-y\|=\min_{j\in\mathbb Z}|x-y-j|$。

例如，可为每只钟预先选定一个分母 $d_r\le D$，取网格 $\{a/d_r:0\le a<d_r\}$。[有理匹配构造](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-three-clock-infinite-directional-obstruction)使用的是有理单位圆点：取 $e^{2\pi i x}$ 的两个坐标可共用分母 $q\le D$ 的中心。用既约斜率 $a/b$ 参数化圆点时，约分前的分母为 $a^2+b^2$，公因子至多为 $2$。因此只需计数 $a^2+b^2\le 2D$ 的整数对，并另计参数化漏掉的一个点，共有 $O(D)$ 个中心。对圆点改用弦距半径 $\delta$ 也适用以下估计，因为弦距不超过 $\delta$ 的点位于圆周距离 $\delta$ 的邻域内。若允许普通相位分数 $x=a/q$ 遍历所有 $q\le D$，则不满足这里的中心数条件。

对任一中心集合，令 $V$ 为其闭 $2\delta$ 邻域。取单位积分的 Fejér 核 $F_m$，其中 $m=n+1$。在 $\|y\|\le 1/(2m)$ 上，正弦界给出 $F_m(y)\ge4m/\pi^2$。若 $x$ 在闭 $\delta$ 邻域，则 $x-y$ 在 $V$ 内对所有这些 $y$ 都成立，因为 $1/(2m)\le\delta$。于是 $P(x)=(\pi^2/4)(\mathbf 1_V*F_m)(x)$ 在该邻域上至少为一，处处介于 $0$ 与 $\pi^2/4$ 之间，次数至多为 $n$。其均值为 $O(D\delta)=O(D^{-\epsilon})$，由 Parseval 恒等式和同一个上界，Fourier 系数平方和也是 $O(D^{-\epsilon})$。

取三钟中任意两个不同素数 $p,q$。记 $\lambda=k\log p+\ell\log q$、$\mu_T(k,\ell)=N(T)^{-1}\sum_{0<\gamma\le T} e^{i\gamma\lambda}$，其中零点按重数计入。对两个上界多项式的积求经验均值。常数项与两条频率轴的贡献合计为 $O(D^{-\epsilon})$。每条轴上的贡献等于一只钟的上界多项式的常数系数，乘以另一只钟的上界多项式的经验均值减常数系数。经验均值受多项式的一致上界控制。混合高频部分满足 $O(D^{-\epsilon}\sqrt S)$，其中 $S$ 是 $1\le|k|,|\ell|\le n$ 且 $|\lambda|>L$ 时 $|\mu_T(k,\ell)|^2$ 的总和。

低频混合项满足 $\sum_{1\le|k|,|\ell|\le n,\ |\lambda|\le L}|\mu_T(k,\ell)|=O_M(L^{-M})$，其中 $M>0$ 任意固定。由经典 RH，在精确高度截断的 Landau 公式中除以 $\sqrt{x}N(T)$，其中 $x=e^{|\lambda|}$。利用两固定素数的对数线性形式下界 $|\lambda|^{-1}\le L^{O(1)}$，公式的余项至多为 $O(L/\sqrt T+T^{-1}L^{O(1)})$。对 $|\lambda|\le C\log L$，最近的素数幂 $Q\le 2x$，且 $|\lambda|-\log Q\ne0$，因为 $k,\ell$ 都非零。Baker–Wüstholz 下界给出 $\bigl\lvert|\lambda|-\log Q\bigr\rvert\ge\exp[-O((\log L)^2)]$。用 $|J_T(v)|\le 2/|v|$，归一化后的素数幂项小于 $L$ 的任意固定负幂。对 $C\log L<|\lambda|\le L$，用 $|J_T(v)|\le T$ 得到 $O(e^{-|\lambda|/2})$。因 $n=L^{O(1)}$，取足够大的固定 $C$ 即得所需的求和界。因此，下偏差事件的比例至多为 $O(D^{-\epsilon}+D^{-\epsilon}\sqrt S)$。若 $S=o(D^{2\epsilon})$，该比例便趋于零。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [精确高度截断的 Landau 公式](appendix-c.md#尖截断的陆道和) · [Baker–Wüstholz 对数线性形式下界](https://doi.org/10.1515/crll.1993.442.19)

同一个精确高度的 Landau 公式还控制所需能量中较宽的一段。对 $L<|\lambda|\le W_A=2L-A\log L$，有
$$
|\mu_T(k,\ell)|^2\ll e^{-|\lambda|}+L^2 e^{|\lambda|}/T^2.
$$
第一项直接界住素数幂主项，允许频率接近素数幂。固定 $k$，正负两段频率分别落在公差为 $\log q$ 的等差数列。用等比求和分别把第一项和第二项界为 $O_q(e^{-L})$ 与 $O_q(L^2e^{W_A}/T^2)$。故 $L<|\lambda|\le W_A$ 的总能量为 $O(n/T+nL^{2-A})$。

余下部分可由零点差检验。对各不相同的纵坐标 $t_1<\cdots<t_J$，设 $K_{ij}=\exp(-|t_i-t_j|/h)$，$r_j=\exp(-(t_{j+1}-t_j)/h)$。逆二次型为
$$
v^*K^{-1}v=|v_1|^2+\sum_{j<J}\frac{|v_{j+1}-r_jv_j|^2}{1-r_j^2}.
$$
这由递推 $Y_{j+1}=r_jY_j+\sqrt{1-r_j^2}\,Z_{j+1}$ 的协方差分解得出，其中创新项相互独立且方差为一。在此协方差内积中作 Cauchy–Schwarz，可得 $|\sum_j u_j|^2\le C_h u^*Ku$，最优常数为 $C_h=1+\sum_{j<J}(1-r_j)/(1+r_j)\le 1+T/(2h)$。取 $u_j=m_j e^{it_j\lambda}$，其中 $m_j$ 是 $t_j$ 处的重数。令 $B_h$ 为 $|\lambda|>W_A$ 的混合频率上 $u^*Ku/N(T)$ 的均值。当 $0<h\le T$ 时，剩余能量为 $O(n^2 B_h/(hL))$。固定 $\eta>0$，取足够大的 $A$，使中间条带的能量为 $O(D^{2\epsilon-\eta})$。若在 $h=D^{1+2\epsilon+\eta}$ 处有 $B_h=O(1)$，则剩余能量也是 $O(D^{2\epsilon-\eta})$。代入上面的事件界，得比例为 $O(D^{-\epsilon}+D^{-\eta/2})$。真实零点在这个增长尺度上的平均量仍待估计。

## 宽窗内四个素数读数的标定 {#ou-wide-window-four-prime-calibration-calculation}

同端点、等长的两条腰面路线用同一组素数标定四个通道。固定真实高度时，比较不同素数的相位可排除精确碰撞。若仪器按宽窗抽取零点高度并允许规定的相关标定修正，则两路的完整报告可以同分布。[四通道模型、窗宽和修正界](appendix-a-waist-design-corrections.md#ou-waist-wide-window-prime-share-calibration)

## 三次跨端口功率能否恢复八点制备？ {#ou-eight-ordinate-cross-port-powers}

用前八个正纵标标定频率 $x_j=\gamma_j/44$ 并减去它们的均值后，设每个端口谱原子均为秩至多为一的半正定矩阵，对角权重已知，零至四阶混合矩为零。在时刻 $1,2,3$ 测得的跨端口功率把混合谱权重确定到共同相位。对任何预定的两个时刻，都存在一组容许的共同对角权重，使两种相差不止一个共同相位的制备给出相同的功率。[双端口反演与误差界](appendix-a-waist-design-corrections.md#ou-coherent-eight-ordinate-inversion)

## 三点相关能恢复多少相干相位？ {#ou-determinantal-phase-recovery}

在平稳标量行列式模型中，二点读数给出核的模方。三个探针中的两个靠拢时，得到的曲率又约束核的相位。设各候选分布的各阶绝对矩均有限。局部读数给出各阶中心矩，所有阶共用一次反射选择。若该矩列唯一确定分布，则中心化分布也确定到同一次反射。恢复原分布的均值还需要一项独立的位置读数。三频带构造给出了需要更多探针的例子。[相位恢复、三频带反例与探针间距](appendix-d-agreement-counts-and-height-reuse.md#ou-determinantal-phase-recovery-derivation)

## 欧拉因子与零点高度截断

**开临界带之外的一个素数幂权重。** 设 $L_2(z)=\zeta(z)(1-2^{-z})$ 为模 $2$ 的主特征 $L$ 函数。附加因子在开临界带内处处非零，所以两套零点连重数也相同。经典黎曼猜想的冻结定理给出这些共同零点的形式 $\rho=1/2+i\gamma$。因此两源在相同滞后和相同谱宽 $\eta>0$ 下，给出同一归一化的中心泊松读数。[经典黎曼猜想的冻结定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [正滞后的显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`MODEL` 取 $p_0=(4+2i+2j+k)/5$、$p_1=ip_0i^*$、$p_2=kp_0k^*=jp_1j^*$。从 $p_0$ 到 $p_2$ 可走直达短弧，也可经 $p_1$ 走两条正交短弧。固定 $u=(1+i+j+k)/2$，以 $G(q)=uqu^*$ 的 Hopf 向量 $G(q)kG(q)^*$ 在 $k$ 轴及其正交补上的平方投影作为记忆读数。两路都以 $p_2$ 为终点，读数都是 $(9/25,16/25)$。两路取相同的恒定速度，另行选定共同的仿射时长标定，使直达窗心为 $\log 8$，折路窗心为 $\log 6$。 [原生半转的直折三角形](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias)

令 $\ell=\log2$、$d=\ell/64$，用 $g_c(s)=e^{s/2}\max(1-|s-c|/d,0)$ 读取素数幂测度，再除以 $\ell$。直达窗只含 $8=2^3$，折路窗没有素数幂。删去 $2$ 的欧拉因子后，保留读数在两路都为零。若能另取边界项，就把 $\widehat g_c(w)=\int g_c(s)e^{iws}\,ds$ 在复中心坐标 $w=2\pi n/\ell+i/2$ 上求和并除以 $\ell$。周期化 $e^{-s/2}g_c(s)$ 后在 $s=0$ 处取 Fourier 级数，直达窗的边界项为 $1$，折路窗为 $0$。直达窗若只代入实纵标，会把这项多乘 $\sqrt8$。

若制备以固定比例 $t$ 取 $\zeta$，其余取 $L_2$，并能分别取得保留项与边界项的归一化均值，则直达读成 $(t,1-t)$，折路读成 $(0,0)$。对给定的 $t$，逐项绝对误差小于 $\max(t,1-t)/2$ 时，两路可分。在所有混合比例中，最小的容限是 $1/4$。取 $t=1/2$ 并让误差达到 $1/4$，两路就都能报出 $(1/4,1/4)$。两项之和可由共同的全谱与极点、Gamma 背景求得，只保留路线差别。边界项仅保留 $|n|\le128$ 时，两路的总分仍至少相差 $0.94993934$。 [边界项推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300724382)

接下来在同一个零点谱上设高度上限。在中心 $u$、半宽 $a$ 的带符号零点泊松谱上，三门反转对比是 $\sum_{k=0}^{6} b_k\mathbb E\cos(kt\gamma)$，其中 $16(b_0,\ldots,b_6)=(3,-9,9,-4,3,-3,1)$。前文已求得全谱在小增益下的首项 $At(3/32)\log(65536/28125)$。以下追踪截断丢失的质量。

`ARGUED` 为在小相位增益下读出正的全谱信号，仪器需要多宽的零点带宽？取 $t=\pi h/3>0$、$L=\log(1/t)$，按 $|\gamma|\le H$ 接受标签并将读数重新归一化，记截断对比为 $\Delta_{u,H}(h)$。保持中心 $u$ 与宽度 $a$ 固定。若 $tH/L\to c\in(0,\infty)$，则

$$
\lim_{t\downarrow0}\frac{\Delta_{u,H}(h)}{At}
=\frac{3}{32}\log(65536/28125)-\frac{3}{16\pi c},
\qquad A=a/Z_a(u).
$$

因此当 $c>2/(\pi\log(65536/28125))$ 时，截断谱最终读出正差；当 $0<c<2/(\pi\log(65536/28125))$ 时读出负差。相位带宽 $tH$ 在这个判别尺度上按对数增长。

为计算未接受的贡献，把正负纵标配对。归一化的成对核权为 $2A/\gamma^2+O(\gamma^{-4})$。由正纵标计数公式 $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$，非振荡尾质量的首项为 $A(\log(H/(2\pi))+1)/(\pi H)$，误差为 $O(\log H/H^2)$。门序对比的常数谐波 $b_0=3/16$ 乘上此质量，就给出公式中的第二项。对每个 $1\le k\le6$，沿平滑密度积分余弦 $\cos(ktx)$ 并分部积分，得界 $O(\log H/(tH^2))$。把计数误差作 Stieltjes 分部积分，边界与导数项合计至多为 $O(\log H/H^2+t\log H/H)$。在所给尺度下两类误差都是 $o(t)$，核权余项也只有 $O(\log H/H^3)$。从前述全谱对比扣去这段尾部，接受质量趋于一，故再次归一化保持所示极限。在临界常数处，该极限为零，单靠这个首项无法判别读数符号。

`ARGUED` 在临界带宽上还要多保留多少零点？沿用 $L=\log(1/t)$，置 $b_0=3/16$、$C=(3/32)\log(65536/28125)$ 与 $c_*=b_0/(\pi C)$。令相位上限 $T=tH=c_*(L+\eta\log L+s)$，其中 $\eta,s$ 固定。记 $W(T)=\sum_{k=1}^6 b_k\sin(kT)/k$。则

$$
\frac{L\Delta_{u,H}(h)}{At}
=C[(\eta-1)\log L+s-1-\log(c_*/(2\pi))]
+\frac{W(T)}{\pi c_*^2}+o(1).
$$

因此直接取 $T=c_*L$ 时，截断读数最终仍为负；若 $\eta>1$ 则最终为正。在 $\eta=1$、$s=1+\log(c_*/(2\pi))$ 的更细尺度，符号随带边相位改变。事实上 $W(\pi/2)=-31/60$、$W(3\pi/2)=31/60$。因为 $T$ 随充分大的 $L$ 连续严格递增且无界，可以选取两列趋零增益，使截断读数分别保持这两个符号。

为核对边缘相位，对每个非零谐波的平滑尾部再作一次分部积分。写 $f(x)=\log(x/(2\pi))/x^2$，则 $\int_H^\infty f(x)\cos(ktx)\,dx$ 的首项为 $-f(H)\sin(kT)/(kt)$。余项由常数乘以 $\log H/(t^2H^3)$ 控制，因为 $f'$ 最终单调且趋于零。除以 $t$ 后该余项为 $O(L^{-2})$，前述零点计数误差及全谱小相位余项在这个归一化后都是 $o(1/L)$。未归一化的接受读数除以 $At$，因而等于

$$
C-\frac{b_0}{\pi}\frac{L+\log T-\log(2\pi)+1}{T}
+\frac{L+\log T-\log(2\pi)}{\pi T^2}W(T)+o(1/L).
$$

上式按原谱的单位总质量计算。截断损失的质量为 $O(t)$，恢复条件归一化只改变高阶余项。

<a id="ou-shared-prime-power-unordered-ports"></a>

**共用素数幂时钟下的无序端口（`MODEL / ARGUED / CERT`）。** 取足够窄的偶窗，逐个隔离 $n=p^k$，其中 $p=2,3,5,7$、$k=1,2$。将两个在这四个素数处均不分歧的本原狄利克雷因子的完备显式公式相加，扣除已知背景，并另给精确的局部行列式。$\zeta$ 与狄利克雷因子的临界线依据分别见 [@thm-ou-ch03-imported-rh]。记局部特征值为 $a,b$，归一化的偶窗余量为 $B_k=\operatorname{Re}(a^k+b^k)$。行列式 $ab$ 给出 $|a+b|^2=2B_1^2-B_2-2\operatorname{Re}(ab)$。因 $|a^2+b^2|^2=(|a+b|^2-2)^2$，每个素数至少有一个正增益地址。各地址取增益 $G=(\log p)^2p^{-k}|a^k+b^k|^2$。沿用等长腰面路线，取一转路线的第二个镜像折角，以 $\beta$ 记终端指针夹角。此折角给出 $(\cos\beta,\sin\beta)=(47959,9240)/48841$，故 $\beta\notin(\pi/2)\mathbb Z$。若为 $\pi/2$ 的整数倍，则每个相位的两端口都只会重合或换位。仪器在各地址给出共用相位 $x=\phi+\tau\log n$。当 $G>0$ 时，将 $x$ 和 $x-\beta$ 代入无序读数 $\{G\cos^2 x,G\sin^2 x\}$，两路读数相同当且仅当 $2x-\beta$ 是 $\pi/2$ 的整数倍。[腰面输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

取 $\tau=\gamma_1$ 为 $\zeta$ 的首个正纵标 [@ex-ou-first-two-ordinates-prime-certificate]。来自不同素数的 24 对地址中，$2\gamma_1\log(n/m)$ 与 $(\pi/2)\mathbb Z$ 的距离都大于 $0.024960$ 弧度。每条候选记录可被替换一个整素数组，两条记录的替换位置可以不同。余下仍有两个不同素数的正增益组，共用的 $\phi$ 无法使两组同时失去分辨力。再看一个碰撞例子。用 $\zeta$ 与模 $677$ 的本原二次特征，四个素数都是非平方剩余，这组地址中只有 $4,9,25,49$ 的增益为正。上限为 $48$ 时，比较中去掉 $2,3$ 两组后只剩 $25$，取 $\phi=\beta/2-\tau\log25$ 即可使读数相同。上限为 $49$ 时，若允许连续调钟，取 $\tau=\pi/(8\log(7/5))$，仍令 $\phi=\beta/2-\tau\log25$，则 $25,49$ 两处的两路读数分别相同。若允许两路各自拟合原点，其中一路把原点平移 $\beta$，即可使所有读数重合。[推导与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359668134)

<a id="ou-registered-two-row-height"></a>

**原点分布可变时，两条读数需要多高的零点？** `MODEL` 在单位圆三球面上，从 $1$ 直达 $Q=(1+i+j+k)/2$ 的弧与经 $(1+i)/\sqrt2$ 的两段正交弧，末端 Hopf 读数同为 $Qi\bar Q=j$。分别给两路赋号 $\sigma=+1,-1$，另用仪器把符号写入对数时延 $t=H(B+\sigma Z)$，这里 $H=1/16$、$|B|\le3/8-\eta$、$\eta>0$。$Z$ 独立于 $B$，在 $(-1/4,1/8,3/8)$ 上的概率依次为 $(2/5,1/2,1/10)$。两路使用同样的两条带标签读数。每路可分别拟合原点分布，以及本路两行共用的正增益和加性偏置。

`ARGUED` 由经典 RH [@thm-ou-ch03-imported-rh]，用实际带符号的零点纵坐标 $\gamma$ 及其重数 $m_\gamma$。每行取总体均值 $\operatorname{Re}\sum_{|\gamma|\le T}m_\gamma c_\gamma\,\mathbb E e^{i\gamma t}$，预算为 $\sum_\gamma m_\gamma|c_\gamma|\le1$。令 $n=\lceil\log_2(1/\eta)\rceil\ge64$。在 $T=256\cdot113/(Hn\eta)$ 可构造两行，其增益前之差恒与 $\sigma$ 同号，绝对值大于 $1/(40Cn)$，其中 $C$ 与 $\eta$ 无关。两行相减消去共同偏置，正增益保号。若增益有下界 $g_0>0$，每行报告的绝对误差严格小于 $g_0/(80Cn)$ 时也保号。

构造从奇阶梯函数出发。在正半轴上，以 $1/8$ 为格距，六格的值依次为 $(2,3,3,-2,-4,3)$，外侧取零。将素数 $2$ 窗的平滑半径从 $\eta$ 放宽到 $n\eta/2$。令 $D=H/8$、$d=Hn\eta$，取奇函数 $U(x)=x(\sin x/x)^4$，连续延拓为 $U(0)=0$。修正项为 $F_d(t)=64\sum_{q=-6}^6 c_q U((t-qD)/d)$，其中 $c_{-q}=c_q$，$(c_0,\ldots,c_6)=(5,2,-1,-6,-3,10,-33)/40$。在 $F_d(-t)$ 中将 $q$ 换成 $-q$，由 $U$ 的奇性即得 $F_d(-t)=-F_d(t)$。

若 $kD$ 是离 $HB$ 最近的格点，正号路线的三种时钟偏移分别为 $-2D,D,3D$。相应的三个最近项共有自变量 $(HB-kD)/d$，其权重在提出 $64$ 后为 $(4c_{k-2}+5c_{k+1}+c_{k+3})/10$。代入上述系数，$k=-3,\ldots,3$ 依次给出 $(1,0,0,0,0,0,-1)/10$。在左端点内侧自变量为正，右端点内侧为负，因此这两项都补偿跨界平滑的损失。其余平移项可用 $64\sum_{q=-6}^6|c_q|=184$ 和 $|U(x)|\le |x|^{-3}$（$x\ne0$）估计。显式公式先孤立素数 $2$，再用带限核把连续频率的修正转到实际纵坐标上。以 $\eta=2^{-68}$ 为例，充分截高约为 $2.009\times10^{24}$，取整前恰为只用半径 $\eta$ 平滑时的 $1/34$。 [构造、谱预算与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300020017)

下界允许两路分别取 $B=-\sigma(1-8\eta/3)Z'$，其中 $Z'$ 是 $Z$ 的独立副本。交换负号路线中的 $Z,Z'$，耦合后的两个时延的平均距离为 $13\eta/300$。因此在单位增益、相同偏置下，任一允许的行在两路间相差至多 $13\eta T/300$，允许每行绝对误差为 $13\eta T/600$ 时，逐行取中点即可共报。给定统一的判别余量 $\kappa/n$，$\kappa>0$，若要保证两路记录的最大坐标差至少为该余量，必有 $T\ge300\kappa/(13\eta n)$。与上述构造合看，以增益作用前的行读数衡量，达到 $1/n$ 阶余量的最小截高量级为 $1/(\eta n)$。若以原始报告衡量，统一下界还需要增益下限 $g_0>0$。此时两路内部对比反号且绝对值均大于 $g_0/(40Cn)$，故报告在最大范数下的距离大于 $g_0/(40Cn)$。否则两路可取相同偏置与增益 $\kappa/(4n)$，单位行预算使任何截高下的报告坐标差都至多为 $\kappa/(2n)$。当 $\eta=0$，交换性使两路时延分布完全相同。

<a id="ou-two-clock-jensen-cutoff-proof"></a>

**混合两种速率的谱读数时，保留多高的零点才能判断与平均速率读数的差？** `MODEL` 两段等时且共用一个速率标尺，速率按等概率取 $(0,1)$ 或 $(1,0)$。抽取其中一段，把该段的速率乘以同一探测延迟 $t>0$，得到参数 $0$ 或 $t$，并读取一次谱响应。另一次实验以两段的平均速率 $1/2$ 读取 $t/2$。固定谱宽 $\eta>0$，成对零点的原始响应为 $Y_H(s)=2\sum_{0<\gamma\le H}\cos(s\gamma)/(\eta^2+\gamma^2)$，按重数计正高度。两实验的期望读差为 $\Delta_H(t)=(Y_H(0)+Y_H(t))/2-Y_H(t/2)$。若用单个相干钟累计整个总延迟 $t$，两种顺序的终点读数均为 $Y_H(t/2)$。当截尾至少保留一个正高度时，按保留质量归一化等于把两实验读数同除以 $Y_H(0)>0$。

`ARGUED` 令 $L=\log(1/t)$，精确取 $H=\kappa L/t$，其中 $\kappa>0$ 固定。当 $t\downarrow0$ 时，
$$
\frac{\Delta_H(t)}{t}=\frac{\log 2}{4}-\frac{1}{2\pi\kappa}
-\frac{\log L}{2\pi\kappa L}+O_{\eta,\kappa}(L^{-1}).
$$
因此在 $\kappa>2/(\pi\log 2)$ 时最终为正，在 $0<\kappa\le 2/(\pi\log 2)$ 时最终为负。等号处的符号使用了给定的精确截高。若只知 $Ht/L\to\kappa$，仍有上述前两项给出的极限。

先看全谱 $Y=Y_\infty$。[宽度一的零延迟展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)给出 $Y(s)=Y(0)+s\log(s)/2+B s+O(s^2)$。改变固定宽度只使每个系数改变 $O_\eta(\gamma^{-4})$，改变量的二阶导数级数绝对一致收敛，故此展开仍成立。代入 $t,t/2$，线性项相消，得到 $\Delta_\infty(t)=t\log(2)/4+O_\eta(t^2)$。

记 $R_H(s)=Y(s)-Y_H(s)$。将计重公式 $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$ 用于 $(H,\infty)$，得到 $R_H(0)=(\log(H/(2\pi))+1)/(\pi H)+O_\eta(\log H/H^2)$。在 $s=t$ 和 $s=t/2$ 两处都可使用[本附录的截尾估计](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)。对光滑主密度的余弦积分分部一次，得 $O(\log H/(sH^2))$。对计数余项作斯蒂尔切斯分部，边界项与权重导数共为 $O_\eta(\log H/H^2+s\log H/H)$。所以两个振荡尾项各为 $O_{\eta,\kappa}(t/L)$。将 $(R_H(0)+R_H(t))/2-R_H(t/2)$ 从全谱差中扣去，并用 $\log H=L+\log L+\log\kappa$，即得该式。这个阈值可检验上述制备与谱读数的组合，将读数解释为固有时还需另行标定。

同样的尾部估计还可用于转角处的时钟投影。

**转角投影的算例（模型内算例，ARGUED）。** 取门 $143$ 的直达路线 $1\to-j$ 与连续两次门 $210$ 的折路 $1\to k\to-j$，沿用等到达事件、等固有时的速度安排。另带一台与旋量运动独立的相干钟，假定其相位与固有时成正比。由冻结的经典黎曼猜想定理 [@thm-ou-ch03-imported-rh]，非平凡零点的实部为 $1/2$。本实验对每个正零点高度 $\gamma\le\Gamma$ 的正负两侧模各赋权 $m_\gamma/(2Z_\Gamma\gamma^2)$，其中 $m_\gamma$ 为解析重数，$Z_\Gamma=\sum_{0<\gamma\le\Gamma}m_\gamma/\gamma^2$。直达路线在终点投影到初态所在的直线，折路在转角和终点各做一次同样的投影，且投影不改变预定运动。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [门与速度安排](ch03-s04-poisson-preparations-and-clock-readouts.md)

记 $F_\Gamma(t)=Z_\Gamma^{-1}\sum_{0<\gamma\le\Gamma}m_\gamma\cos(\gamma t)/\gamma^2$，其中 $t$ 为总相位时间。折路每段用一半固有时，两种未归一化返回振幅分别为 $F_\Gamma(t)$ 和 $F_\Gamma(t/2)^2$。若制备仅保留一对共轭零点，并以 $14.134724\le\gamma\le14.134726$ 为输入，则在 $t=0.01$ 时直达减折路的振幅差为 $-\sin^2(\gamma t/2)$，介于 $-0.0050$ 与 $-0.0049$ 之间。任意固定非空截断在充分短时也给出负差。

令 $D_\Gamma(t)=F_\Gamma(t)-F_\Gamma(t/2)^2$，$Z=\lim_{\Gamma\to\infty}Z_\Gamma$。全谱在短时给出相反的差 $D_\infty(t)\sim t\log2/(4Z)$。若 $\Gamma t/L\to\lambda>0$，则 $ZD_\Gamma(t)/t\to(\log2)/4-1/(2\pi\lambda)$。因此等长两段的首项判别阈值为 $\lambda_*=2/(\pi\log2)\approx0.91845$。这里尾部估计使用谐波 $1-2\cos(v/2)+\cos v$，而两个单段亏损的乘积只贡献 $O(t^2L^2)$。在 $\Gamma t=\lambda_*(L+\kappa\log L+O(1))$ 的尺度上，固定 $\kappa\ne1$ 时最终符号与 $\kappa-1$ 相同。短时的两个返回振幅均为正。以所有初始试验为分母比较每条路线通过全部投影的概率时，平方后的概率差与对应振幅差同号。以下先比较折路的额外检查时刻，再在每次试验中固定两次测量的时刻，改换带符号模的配对，考察连续投影能读出什么。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298714079)

现在把折路的额外检查设在全程的比例 $a$ 处，允许时钟在转角之外检查。两路从同一相干态出发，沿用校准相位和理想投影。每次检查都返回初态所在的直线才计为成功。仅查终点的成功概率是 $F_\Gamma(t)^2$，加查一次则是 $F_\Gamma(at)^2 F_\Gamma((1-a)t)^2$。在充分短的相位时间内，按同一顺序相减，振幅差与概率差同号。

固定 $\Gamma=L/t$，比较加查一次与仅查终点的成功概率。把前者减去后者，以 $t/Z$ 为单位，若在中点加查，差值趋于 $1/\pi-(\log 2)/2\approx-0.02826370$。若在四分之一处加查，差值趋于 $1/\pi-\log 2+(3/8)\log 3\approx0.03714231$。因此在同一截高下，两种检查时刻的效果相反。[检查时刻的推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370271527)

<a id="ex-ou-waist-frequency-sign-pairing"></a>

**等长腰面路线上的两次等概率读数（模型内算例，ARGUED）。** 在圆腰面上取 $x=\sin(\pi/8)$、$y=\cos(\pi/8)$、$A=yi+xk$、$D=yj+xk$。沿大圆走 $A\to k\to D$ 或 $A\to i\to j\to D$，分别转一次和两次直角，角长均为 $3\pi/4$。在静态乘积时空中，两路同时出发，以相同的恒定亚光速行进，便在同一事件到达，经历相等的固有时。两路平行输运同一初始指针 $j$，得到正交的抵达方向 $xj-yk$ 和 $-i$。用同一个等距标定将它们分别编码为四模时钟的 $e_1^+$ 和 $e_2^+$。由经典黎曼猜想定理 [@thm-ou-ch03-imported-rh]，两对共轭零点为 $1/2\pm\mathrm i\gamma_j$，其中 $\gamma_1,\gamma_2$ 为最小的两个互异正纵坐标。时钟在相位时延 $h$ 内让 $e_j^\pm$ 乘上 $e^{\pm\mathrm i\gamma_j h}$，两路将固有时换算为相位时间的比例相同。[腰面输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [零点纵坐标表值](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-native-real-echo-blind-order)

将 $e_j^+$ 与 $e_{\pi(j)}^-$ 配对，以和、差方向 $(e_j^+\pm e_{\pi(j)}^-)/\sqrt2$ 对应探测器的两个结果。连续做两次同样的理想投影测量，中间让时钟自由演化相位时间 $h$。保留同一次试验的两个符号，舍去高度和频率正负标签。第一次测量把初始正频率模投影到配对两模的叠加态。第二次测量时，它们的相对相位给出同号概率 $(1+\cos((\gamma_j+\gamma_{\pi(j)})h))/2$。单看任何一次测量，两个符号各占一半。自由演化保持正频率平面，两个单次测量效应在这个平面上都是恒等算子的一半。若用同样的固定效应在平面内连续测量，两次符号的四种组合等概率。交叉调换负频率伙伴后，两路都读到频率 $\gamma_1+\gamma_2$，故在任一共用时延下都给出相同的联合分布。在 $h=1/20$ 时，这个共同分布与均匀分布的总变差距离约为 $0.09298$。

`CERT` 采用同高度配对，名义时延 $h_0=1/20$ 时，两路的同号概率相差约 $0.33171$。同号与异号各自等分为两种有序记录，所以只留同号判定位就保留了全部总变差距离。若两路的时延各自偏离名义值至多 $0.001$，且时延的选取与第一次测量的符号无关，距离仍大于 $0.29938$。余弦在所用的相位范围严格递减，两个相位区间最早在 $2\gamma_1(h_0+\varepsilon)=2\gamma_2(h_0-\varepsilon)$ 时相接。因此首次容许两路分布重合的时延误差半径为 $h_0(\gamma_2-\gamma_1)/(\gamma_2+\gamma_1)\approx0.00979515$。在时延误差半径为 $0.001$ 时，每路同号概率的报告绝对误差达到最小概率差的一半时首次容许共用报告，约为 $0.14969017$。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346198927)

<a id="ou-unread-waist-terminal-pass"></a>

**只读末次投影时的腰面路线差。** `MODEL` 若中间的投影照常进行，但只报告最后一位，先离开制备直线、后来返回的试验也能贡献一次通过。取有理腰球面上的等长一转与两转路线，两路以同一恒定亚光速从同一点出发，瞬时转向且无停留，故有共同的到达事件和固有时。两路平行输运同一个初始指针，选择给出较小终端夹角 $\Delta$ 的折点，弦距平方为 $17056900/1895470369$，故 $u=\sin^2(\Delta/2)=4264225/1895470369$。[等长腰面路线与有理弦距](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

以一转路线的到达方位为零，共用分析器把方位 $\varphi$ 编码为 $e^{i\varphi J/2}\psi_H$，其中 $J$ 乘以纵坐标的符号，$\psi_H$ 是上述按重数赋倒平方权、截高为 $H$ 的单位制备态。令 $P$ 投到此直线，$Q=I-P$。仪器在到达时和随后每隔 $h=T/n$ 个相位时间施加二值吕德斯投影，共 $n+1$ 次。到达后的相位演化由同一生成元 $G$ 乘以带符号纵坐标，单步演化为 $W=e^{ihG}$。每次忽略结果的投影将 $\rho$ 更新为 $P\rho P+Q\rho Q$。有限维记录寄存器的偏迹恒等式给出该分块公式。[未读记录的边缘态恒等式](lean:D5/S3/Quantum/Decoherence/NonselectiveMarginalization.nonselective_recording_marginal)

`ARGUED` 由于 $J\psi_H\perp\psi_H$，到达时的未读投影给两条初始方向 $\psi_H,J\psi_H$ 分配权重 $\cos^2(\varphi/2),\sin^2(\varphi/2)$。令 $p_P,p_Q$ 分别为从这两个方向继续测量得到的末次通过概率，以所有发射为分母，则一转减两转的末次差为 $g_n=u(p_P-p_Q)$。要求每次都通过时，差为 $u|a|^{2n}$，其中 $a=\langle\psi_H,W\psi_H\rangle$。若两个报告各有绝对误差半径 $\eta$，末次报告的闭区间恰在 $|g_n|>2\eta$ 时分离。

`NUM` 取 $H=23$ 和四个 $1/50$ 间隔。窗内两个正纵坐标分别在 $[14.134724,14.134726]$ 和 $[21.022039,21.022041]$，均为单零点。可将各复振幅除以相应的制备振幅，此时 $P$ 取带权均值，$Q$ 扣除该均值。逐步乘相位并作这两个投影，把末次通过的各历史的范数平方相加，得到末次差 $[0.000913154,0.000913179]$，全通过差 $[0.001437473,0.001437481]$。两种读法都区分路线，数值差不同。[双纵坐标窗](appendix-a-window-cutoffs-and-path-memory.md#ou-app-li-two-axis-short-time) · [区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342420795)

`ARGUED` 固定总相位时间 $T>0$，令非空截高 $H_n$ 满足 $H_n\log n/n\to\lambda\in[0,\infty)$。由经典 RH 与计重零点计数律，有

$$
g_n\ \longrightarrow\ u\exp\!\left(-\frac{\lambda T^2}{2\pi Z}\right),
\qquad Z=\sum_{\gamma>0}\frac{m_\gamma}{\gamma^2}.
$$

由正负对称，$a$ 为实数。用 $hH_n\to0$ 对余弦展开，一步离开制备直线的概率 $\ell=1-a^2$ 渐近由 $h^2N(H_n)/Z_{H_n}$ 给出，故 $n\ell\to\lambda T^2/(2\pi Z)$，全通过差趋于上式。末次差还需控制返回。对 $0<a<1$，令 $x=QW^*\psi_H/\sqrt{\ell}$，将 $QWQ$ 在补空间写成极分解 $V(I_Q-(1-a)xx^*)$。由 $V$ 的幂构成的 Gram 矩阵控制首次进入制备直线的振幅之和，给出从任意补空间单位向量在 $n$ 步内首次通过的概率上界

$$
B_n=\min\!\left(1,\frac{n\ell\|A_n\|}{(1-(1-a)/2)^2}\right),
\qquad A_n=\frac1n\sum_{j=0}^{n-1}(V^*)^jxx^*V^j .
$$

从 $P$ 出发的返回贡献和从 $Q$ 出发的末次通过概率都至多为 $B_n$，所以 $|g_n-ua^{2n}|\le u B_n$。若 $\ell=0$，两个子空间都不变。若 $\lambda=0$，由 $n\ell\to0$ 得 $B_n\to0$。

若 $\lambda>0$，把 $V$ 在 $P$ 上延拓为恒等。从分块矩阵可见延拓与 $W$ 的算子范数差为 $O(\sqrt{\ell})=o(hH_n)$，因为 $\sqrt{N(H_n)/Z_{H_n}}/H_n\to0$。对接近零的相角，正弦与相角的差是更高阶，故除以 $hH_n$ 后，两个相角算子的范数差为 $o(1)$。又因 $x$ 渐近为归一化的 $-iG\psi_H$，乘上 $G$ 恰消去倒平方权，使缩放后的高度分布由 $N(yH)/N(H)\to y$ 控制。由此，$V$ 的归一化相角在向量 $x$ 中的谱分布趋于 $[-1,1]$ 上的均匀分布。计算 $A_n$ 的平方 Hilbert–Schmidt 范数时，若两个归一化相角相距至少 $d>0$，归一化几何和的模至多为 $\pi/(TH_n d)$。靠近对角线的贡献可用极限分布无原子性任意压小。因此 $\|A_n\|\to0$，末次差和全通过差有相同极限。[零点计数](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2) · [补空间返回估计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342420795)

单对正负模给出一个对照。另取相位步长使 $n\ell\to1$，例如 $n=m^2$、单模步角为 $2\arctan(1/(2m))$。此时两状态以概率 $\ell$ 互换，从两个初态出发的末次通过率之差为 $(1-2\ell)^n\to e^{-2}$，全通过率为 $(1-\ell)^n\to e^{-1}$。只控制累计离开量不足以令两种读法具有同一极限。固定 $T$ 的实际零点谱论证还用到了补空间中的谱扩展，范围是上述有限 $\lambda$。[单对模的计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342420795)

**共用起点的两次保真度读数（模型内算例）。** 在折路到达转角的同一个坐标时刻比较两路的前缀。以一段弧长除以光速为时间单位，直达路仍在等待，两路此时的固有时依次为 $5/3$ 和 $4/3$。令相干钟的相位时间随固有时按 $3q/5$ 的比例增长，得到时延 $q$ 和 $4q/5$。从同一全谱初态分别制备出发态和两个前缀态，每个带符号模的权重为 $m_\gamma/(2Z\gamma^2)$。在 $|\gamma|\le 12/(5q)$ 内选一个正交投影，两对状态共用它。要求三种制备各有至少一半的接受概率，读数为每对两次都接受后归一化态的平方重叠。

设 $a_1=1$、$a_2=4/5$。从各带内前缀态扣除沿带内出发态的分量，再除以对应全谱缺差（$1$ 减平方重叠）的平方根。在零点计数公式中令 $u=q\gamma$，截取频带后得到 $0\le u\le12/5$ 的积分。全谱归一化使用 $1-\cos(a_i u)$ 的权重，其除以 $u^2$ 后在零点附近有界、在无穷远可积。由此两条余量的归一化 Gram 矩阵随 $q\downarrow0$ 趋于 $B$。若令 $f_i(u)=(e^{ia_i u}-1)/(u\sqrt{a_i})$，则 $B_{ij}=\pi^{-1}\int_0^{12/5}\Re(\overline{f_i(u)}f_j(u))\,du$。分部积分可用 $J(s)=s\operatorname{Si}(sR)-(1-\cos(sR))/R$、$R=12/5$ 计算各元，$B_{ij}=[J(a_i)+J(a_j)-J(|a_i-a_j|)]/(\pi\sqrt{a_i a_j})$，其中 $\operatorname{Si}(v)=\int_0^v(\sin u)/u\,du$。区间复算给出 $B_{12}\simeq0.59637448$，两个对角元约为 $0.65481$ 和 $0.55298$，各自超过 $1/2$，所以分别标定时各对都能精确保留。共用投影还须控制余量的线性组合。记第 $i$ 个前缀的接受概率为 $r_i$。完全保真时，投影后去掉所接受起点的方向，归一化余量的范数平方就是 $r_i$。由于两个输入前缀都趋近出发态，二者的接受概率之差趋于零。输出端的归一化余量范数均至少为 $1/\sqrt{2}$，两者的范数之差趋于零，因而第一条乘 $3$ 减第二条乘 $4$ 的范数平方下极限至少为 $1/2$。正交投影与去除出发方向的操作都不放大范数，而带内同一组合的极限平方范数小于 $0.428$，故共用投影无法同时精确保留两项。

`ARGUED` 现在求最优通过率，允许它低于前例要求的 $1/2$。固定 $R>0$ 和两个相异的正时延比例，取频带 $|\gamma|\le R/q$，把前述积分的上限换为 $R$ 来定义 $B$。允许对每个 $q$、指定的频带与时延重新标定同一个正交投影。以起点和两个前缀中最低的通过率衡量这次标定。记 $B$ 的对角元为 $x,y$，交叉项的模为 $h$，且 $m=\min(x,y)$。在 $q\downarrow0$ 时，秩至多二的投影精确保留两项保真度的最优通过率趋于 $\rho_2=(xy-h^2)/(x+y-2h)$。秩至多三时，若 $h\le m$，极限是 $m$，否则仍是 $\rho_2$。为看出维数的作用，取通过率收敛的子列。三个输入态彼此趋近，因此通过率有共同极限 $r$，两个归一化输出余量的极限 Gram 矩阵 $C$ 的对角元同为 $r$，且 $0\preceq C\preceq B$。扣除起点所占的一维后，秩二要求两个余量共线，故 $|C_{12}|=r$。秩三容许 $0\le |C_{12}|\le r$。把相位对齐 $B_{12}$ 后，$B-C$ 的行列式条件分别为 $(h-r)^2\le(x-r)(y-r)$ 与 $\max(0,h-r)^2\le(x-r)(y-r)$。结合 $r\le m$ 即得两种上界。将最优 $C$ 略微缩小以留出余量，再按实际全谱缺差调整两条余量的长度，就得到精确保真的压缩映射，可利用带内的空余维数实现为正交投影。更高秩亦受上述秩三界约束。取本例的时延比例，$R=12/5$ 时两种极限均约为 $0.42772310$，$R=6$ 时分别约为 $0.87908581$ 和 $0.89118549$。[压缩映射、秩约束与带宽积分](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320360319) · [多个时延的投影极限](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-coherent-prefix-many-delays)

回到 $a_1=1$、$a_2=4/5$ 和 $R=12/5$，保留整个频带的谱投影仍能辨路。记 $b(q)=q\log(1/q)/(2Z)$。当 $q$ 充分小时，即使两个时延各偏离至多 $q/20$，且每个平方重叠读数各有至多 $b(q)/100$ 的绝对误差，直达路的报告缺差仍比折路大 $b(q)/16$ 以上。事实上，在归一化时延 $a$ 的这个闭区间上，零点计数渐近式给整带缺差 $b(q)\,2J(a)/\pi+O(q)$，余项一致。由于 $J'(a)=\operatorname{Si}(aR)>0$，噪声前的最差首项差由 $a=19/20,17/20$ 取得，其系数在 $(0.10641304,0.10641306)$ 内。取 $q$ 充分小可把两项余差之和控制在 $b(q)/100$ 内，再扣除两次报告误差便得上述界。两路仍有相同的终点旋量、到达事件和总固有时。[数值系数的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320470020) · [联合带宽、误差界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307680602)

同一对前缀也可用[带标记的换位测量](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-marked-swap-lag)分辨。那项测量以全部记录为分母读取单比特点击率。

<a id="ou-waist-binary-tie-arrival-filter"></a>

**二值记录同报时的到达滤波。** `MODEL` 上面的保真度比较分别制备的状态。若在同一次行程中先触发投影，再让两个分支各自走到终点，二值记录可以精确同报，但还可在投影的补空间里读出方向。取实际边界上深度 $1/100$ 的一转、两转路线，用该处的长度比 $h=L_2/L_1$、时间单位 $\ell=L_1/c$ 和共用到达时刻 $T_{\rm arr}=\ell(h^2+1/4)$。原速度安排保持不变，把一转路线的等待 $W=\ell(h^2-1)$ 移到第一段，先行进 $m=5\ell(9/4-h^2)/18$ 再停。长度积分给 $1.99<h^2<2.01$，故共用触发 $4T_{\rm arr}/9$ 严格落在这段等待内。扣去运动段的钟速亏量 $2m/5$，一转在触发时已走过总固有时的 $r=5/9$，匀速的两转则读 $s=4/9$。测量不改变预定运动。[实际腰部的路线与钟速标定](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)

另带一个相干钟，固有时分数为 $t$ 时的状态为 $x(t)=U(t)x(0)$，其中 $U(t)$ 在纵坐标 $\gamma$ 上乘以 $e^{i\varepsilon t\gamma}$。用经典 RH 的带符号纵坐标 [@thm-ou-ch03-imported-rh]，按重数取第一 Li 权 $1/(1/4+\gamma^2)$，以 $w(|\gamma|/H)$ 渐消后归一化为平方振幅。窗 $w(v)$ 在 $v\le1/2$ 为一、在 $v\ge1$ 为零，中间为 $1-3z^2+2z^3$，其中 $z=2v-1$。触发与到达都用同一对投影 $P,Q$，其中 $P$ 投到 $\operatorname{span}\{x(0),x(1)\}$，$Q=I-P$。两个触发分支都相干续演，无重置。

`ARGUED` 写 $F(t)=\langle x(0),x(t)\rangle$、$k=F(1)$。正负对称使 $F$ 实而偶。将 $Px(t)$ 写成 $\alpha_t x(0)+\beta_t x(1)$，由平面的 Gram 矩阵得到 $\alpha_t=[F(t)-kF(1-t)]/(1-k^2)$、$\beta_t=\alpha_{1-t}$。触发通过的分支到达时是 $y_t=U(1-t)Px(t)$，另一分支是 $x(1)-y_t$。两路的触发通过率 $p=\|Px(t)\|^2$ 相同，因为反转谱符号再施加 $U(1)$ 会交换 $x(r),x(s)$，并保持端点平面。在以 $x(1)$ 为首向量的标准正交基中，$Py_t$ 的坐标为 $(p,N_t/\sqrt{1-k^2})$，其中 $N_t=\alpha_t F(1-t)+\beta_t F(2-t)-kp$。因此两项到达通过的联合概率为 $p^2+N_t^2/(1-k^2)$、$(1-p)^2+N_t^2/(1-k^2)$，其余两项由共同的触发边际补足。

记 $M=\sum_\gamma m_{|\gamma|}/(1/4+\gamma^2)$ 为按正负号和重数计的全谱第一 Li 质量，$S=\varepsilon/M$、$L=\log(1/\varepsilon)$、$b=SL$。取 $H=\kappa L/\varepsilon$。在所用的固定正时延上，中心泊松钟的短时展开给 $1-F(t)=\nu t-(S/2)t\log t-B_H+o(S)$，其中 $\nu=b/2+O(S)$，去掉的质量比例满足 $B_H/S\to A/(\pi\kappa)$，$A=18-24\log 2$。振荡尾部是 $o(S)$。将此式代入上面的坐标，两个标签都是通过的概率之差除以 $S$ 趋于 $C-DA/(\pi\kappa)$，其中

$$
g(t)=(1+t)\log(1+t)-t\log t,\qquad
C=rs[rg(s)-sg(r)]>0,\qquad D=2rs(r-s)>0.
$$

$C>0$ 来自 $g$ 的严格凹性和 $g(0)=0$。在 $\kappa=DA/(2\pi C)$ 与 $2DA/(\pi C)$ 两端，极限分别为 $-C$ 和 $C/2$。充分小的 $\varepsilon$ 保留这两个符号，连续渐消窗允许在中间选一个共用截高，使四格有序二值记录精确相同。此时 $N_r,N_s=b rs+O(S)>0$，平方相等便给出 $Py_r=Py_s$。给定任一触发标签，到达态在端点平面中的条件态都相同，补空间的总质量也相同。[中心泊松钟的短时展开](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) · [截高存在性推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326786509)

在 $Q$ 内沿 $Qx(13/9)$ 滤波，参考态用同一标定和截高另行制备。去除端点平面后，$\langle Qx(t),Qx(v)\rangle/b$ 的首项为 $\min(t,v)-\min(t,1)\min(v,1)$，误差为 $O(1/L)$。它是区间指示函数去掉 $[0,1]$ 方向后的内积。参考方向对应区间 $[1,13/9]$，触发通过分支在该直线上的点击系数分别为 $100/729$ 和 $64/729$。另一分支的补空间向量为 $-Qy_t$，给出同样的系数。以全部发射为分母，一转与两转的点击率分别为 $(200/729)b+O(S)$ 和 $(128/729)b+O(S)$，差为 $(8/81)b+O(S)$。

若滤波效应在 $Q$ 内的算子范数偏差至多 $1/20$，每一路的点击率改变量由补空间总概率乘以 $1/20$ 控制。该总概率的首项为 $2b(1220/6561)$。再容许每路至多 $b/100$ 的绝对报告误差，充分小增益下，一转的报告仍比两转高 $b/25$ 以上。截高论证给出小增益下的存在性，实际全谱的有限增益起效点仍无数值界。方向读数依赖共同的相干制备、相位标定和滤波参考。[滤波系数及误差界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326786509)

`ARGUED` 有限谱也可以重新配重以保留指定读数。冻结的经典 RH 定理给出每个非平凡零点的实部为 $1/2$。其纵坐标 $\gamma=\operatorname{Im}\rho$ 按重数计，用 $H(\gamma)=(3\varepsilon/4)\operatorname{sinc}^4(\varepsilon\gamma/4)$ 归一化成概率律 $\mu$，其中 $\varepsilon=1/64$、$\operatorname{sinc} u=\sin(u)/u$，并合并共轭纵坐标。令 $\ell_x=\log 4-\varepsilon/2+x\varepsilon/4$，取 $f_x(\gamma)=\sin(\gamma/2)\sin((\ell_x-1/2)\gamma)$，$x=0,1$。这两个载波的均值各由时延 $\ell_x-1$ 与 $\ell_x$ 的余弦读数给出。 [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [配对谐波读数](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-paired-harmonic-memory)

用 $S(u)=\sum_\gamma H(\gamma)\cos(u\gamma)$ 表示全谱的余弦读数，则 $\mathbb E f_x=[S(\ell_x-1)-S(\ell_x)]/[2S(0)]$。对这两个均值和总质量作区间线性求解。以数值核对的前四个正纵坐标区间为输入，第 1、2、4 个零点给出正权约 $0.792,0.026,0.182$，第 1、3、4 个给出正权约 $0.734,0.079,0.187$。这三条约束的一个三列行列式非零，故解集是一条仿射直线。两个候选端点各有一个不同的坐标为零，沿直线从任一端点向外延伸，该坐标即为负。因此前四个正零点上的可行概率律恰为两端点之间的线段。线段上每个制备都给出相同的归一化仿射读数 $\mathbb E(c_0+c_1f_0+c_2f_1)$。

`NUM` 两种归一化制备都读取非负函数 $1+f_0f_1$。全谱读数为 $\sum_\gamma H(\gamma)(1+f_0(\gamma)f_1(\gamma))/S(0)$，按重数求和；对已配重的有限概率律 $\nu$，读数为 $\mathbb E_\nu[1+f_0f_1]$。分别减去 $1$ 后，全谱的混合矩在 $0.15627$ 与 $0.15647$ 之间，线段上的混合矩在 $0.04701$ 与 $0.04852$ 之间。用余弦展开计算全谱时，两个一阶矩的素数幂项只来自 $4$，混合矩的素数幂项只来自 $16$。

对两个制备使用相同的高度相关概率 $r=3/4+f_1/4$。每次抽一个高度，以概率 $r$ 让两个公平符号 $\sigma,\tau$ 共用一次抽样，否则独立抽样。给定高度和符号，独立生成均值为 $\sigma\sin(\gamma/2)$ 与 $\tau\sin((\ell_0-1/2)\gamma)$ 的两个 $\pm1$ 读数 $U,V$。乘积 $UV$ 的均值为 $(3/4)\mathbb E f_0+(1/4)\mathbb E(f_0f_1)$。二值读数的总变差等于均值差绝对值的一半，两边的一阶矩又相等。因此全谱与线段上任一制备的乘积分布总变差等于混合矩差的八分之一，均超过 $0.01346$。 [显式公式与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291405279)

## 小频带内的最优正权相位压缩 {#ou-appa-positive-phase-compression-details}

小带宽的[一般首项公式与证明](appendix-a-transfer-spectrum.md#ou-appa-li-cayley-positive-compression)把逼近误差的首项常数写成正交多项式的平方范数除以 $(2m)!$，再乘以有限维算子的最小范数。先看一、两个节点时的明式，再要求节点必须取自实际零点。

当 $m=1$ 时，锐常数为 $h_1(\mu)(1/24+1/(8\sqrt5))$。在常数及二次归一 Legendre 多项式组成的偶块中，$H_2$ 的对角条目为 $1/6,0$，非对角项为 $1/\sqrt{180}$。奇块特征值为 $-1/6$。当 $m\ge2$ 时，移动节点可严格减小固定 Gauss 规则的领先常数。$H_{2m}$ 的核在对角线之外为正，取绝对值的二次型不等式给出简单的最大正特征值，正的特征函数，且其模严格超过其余特征值。沿 $-H_{2m-2}$ 微扰，这个最大特征值的一阶导数严格为负。

当 $m=2$ 时，记 $t=1/10+c_1/6$。在 $0,2,4$ 次的偶块中，$H_4+c_1H_2$ 对角为 $(t-1/30,1/30,0)$。位置 $(0,2)$ 和 $(0,4)$ 的非对角项分别为 $(6t+4/35)/\sqrt{180}$、$1/210$，余下一项为零。在 $1,3$ 次的奇块中，对角为 $(-t,0)$，非对角项为 $-1/(10\sqrt{21})$。使范数最小的 $t$ 是下式在 $(0,1/1000)$ 内的唯一根。

$$
264600t^3-34020t^2+1596t-1=0 .
$$

在该点，偶块特征值为 $t$ 和 $\pm\sqrt{1/(1323000t)}$，奇块范数严格较小。偶块的两个极端特征值在根附近均随 $t$ 增加。对负根 $\lambda$，导数符号由 $1+2BB'/(\lambda-1/30)$ 决定，其中 $B=(6t+4/35)/\sqrt{180}$，且此范围 $2BB'<1/30$。正根用同一公式也得正导数。两个范数分支相交时斜率异号，由凸性得到全局最小值。除以 $4!$ 后约为 $0.001437408310$，再乘 $h_2(\mu)$。

**限制到真实零点。** 由 [@thm-ou-ch03-imported-rh]，每个非平凡 $\zeta$ 零点都可写为 $1/2+i\gamma$，其中 $\gamma$ 为实数。对固定整数 $r\ge1$，记 $p=2r-1$。尾律 $\mu_T$ 在每个正零点高度 $\gamma>T$ 对应的两个频率 $u=\pm Ta(\gamma)$ 分别赋与 $(\gamma^2+1/4)^{-r}$ 成正比的相同权重，计重数，其中 $a(t)=2\arctan(1/(2t))$。两种符号一起归一。取 $b=n/T$ 并令 $T\to\infty$、$b\to0$。Riemann–von Mangoldt 公式与 Stieltjes 分部积分给出每个固定 $j$ 的 $\int u^{2j}\,d\mu_T\to p/(p+2j)$。代入光滑计数密度并换元到 $T/t$，未归一偶矩渐近为 $T^{-p}\log T/[\pi(p+2j)]$。奇矩恒为零。极限概率律 $\mu_\infty$ 在 $[-1,1]$ 上的密度为 $(p/2)|u|^{p-1}$，所有固定阶矩 Gram 行列式严格为正。

每个 $T$ 都对当期 $\mu_T$ 的矩做拟合。由矩 Gram 行列式为正、根互异且在区间内部，以及权重的 Vandermonde 公式，$m$ 次 Gauss 多项式及权重收敛到 $\mu_\infty$ 的对应量。极限 Gauss 规则处的矩雅可比中，带权 Hermite 列线性独立。在该点应用逆函数定理，得到一个逆导数有界的共同邻域。因此对所有充分大的 $T$，最优拟合所需的低阶偶矩改动均可一致实现，并保持偶性、正权与内部节点分离。最高阶矩差趋于 $h_m(\mu_\infty)$。对于误差为 $O(b^{2m})$ 的任意序列，取系数的有界性与 $T$ 无关，逼近测度的任一弱极限都必须是 $\mu_\infty$ 的 Gauss 规则。再用同一奇偶反射论证，即得取 $\mu_\infty$ 的上式常数作为下界。两向论证都用当期矩，无需低阶矩的收敛速率。

计数公式保证高处每个足够大的固定长度高度窗至少有一个零点。拟合所得的各非零频率统一远离零和区间端点，所以在同一符号支路均有距离 $O(T^{-1})$ 的实际频率。若 $m=2k$，用这类实际频率替换 $k$ 个正节点，再取对应负节点。调整各对的总权重，使偶矩与连续拟合规则匹配至 $2k-2$ 阶。平方节点的极限互异，Vandermonde 矩阵的逆一致有界，故权重改动为 $O(T^{-1})$ 且仍为正。低于 $d=m$ 的偶矩均相同，奇矩均消失。若 $m=2k+1$，取 $d=m+1$。以单个正实际频率 $u_*$ 替换中央零节点，并令 $0<u_*\le b^{d-1}/T$，这可由零点高度无上界实现。其余节点仍取正负对。包含 $u_*^2$ 的平方节点 Vandermonde 矩阵的逆仍然一致有界，故匹配至 $2k$ 阶偶矩的权重改动仍为 $O(T^{-1})$。未配对中央节点的奇部核由 $b u_*\le b^d/T$ 控制。

在两种情形中，由节点与权重界及 $u^\ell$ 在 $[-1,1]$ 上的导数界，各阶未匹配偶矩的差为 $O((1+\ell)/T)$。从第 $d$ 阶起求和 Taylor 级数，额外算子误差为 $O(b^d/T)$。因此条件 $Tb^{2m-d}\to\infty$ 使额外误差成为 $o(b^{2m})$，取真实零点仍保留连续节点的最优首常数。

## 用实际零点重加权的相干相位读数

<a id="ou-three-phase-positive-bandwidth"></a>

**整段滞后上三相位读数的正权带宽。** `ARGUED` 沿用同一 $\operatorname{sinc}^4$ 窗，令 $u=1/256$、$H(\gamma)=3u\operatorname{sinc}^4(u\gamma)$。经典 RH 给出临界线上的带符号零点纵标，以解析重数计数并以 $Z=\sum_\gamma H(\gamma)$ 归一为概率律 $\mu$。令 $M=\mathbb E_\mu\gamma^2$。带宽 $B$ 的制备 $\nu$ 可重新分配概率，只用 $|\gamma|\le B$ 且 $H(\gamma)>0$ 的实际共轭零点对，同一对内正负平分，并精确保留二阶矩 $M$。三个相位 $e^{ijt\gamma}$（$j=-1,0,1$）共用一次纵标抽样。整段 $h\le t\le2h$ 共用一套权重，误差取最小 Gram 特征值相对于全谱值的最大相对偏差。[三相位 Gram 读数](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-frame-phase-gram) · [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

令 $D_\nu(t)=\mathbb E_\nu(1-\cos(t\gamma))^2$。二阶矩界保证至少半数质量在固定高度以内，且正高度支撑离零有间隙。因此奇特征值 $2\mathbb E_\nu\sin^2(t\gamma)$ 在整段上有正的 $h^2$ 阶下界。偶块的行列式为 $2\operatorname{Var}_\nu(\cos(t\gamma))$，大特征值为 $3+O(h^2)$，故小特征值为 $2D_\nu(t)/3+O(h^4)$。全谱的 $\sin^4(u\gamma)$ 加权计数到高度 $Y$ 为 $3Y\log Y/(8\pi)+O(Y)$，由零点计数和频率 $2u,4u$ 的陆道界得出。分部求和并用 $\int_0^\infty(1-\cos x)^2/x^4\,dx=\pi/6$，得全谱最小特征值渐近于 $Kt^3\log(1/t)$，其中 $K=1/(8u^3Z)$。相对误差有界的制备也由偶块小特征值控制。[冻结的陆道包络](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

置 $x=t/h$。绝对纵标的缩放高度为 $y=h|\gamma|$ 时，它对 $D_\nu(xh)/x^3$ 的贡献相对于首点的比例为

$$
q_y(x)=\frac1{x^3}\left(\frac{\sin(xy/2)}{\sin(y/2)}\right)^4 .
$$

在 $1<x\le2$、$0<y<\pi$ 时，$q_y(x)$ 随 $y$ 下降，因为 $z\cot z$ 在 $(0,\pi)$ 递减。故正权混合的归一化曲线逐点不低于带边曲线。若 $hB\to b\in(0,2\arccos(2^{-1/4})]$，则 $q_b$ 的最小值为 $1$，记峰值为 $r_b$，由 $x=\min(2,2z_0/b)$ 取到，其中 $4z_0\cot z_0=3$、$0<z_0<\pi/2$。首点和峰值迫使极限最大相对误差至少为 $(r_b-1)/(r_b+1)$。

三对实际零点可达到这个极限。取两对固定纵标，平方分别小于和大于 $M$，再取一对靠近带边的 $g_h$，使 $hg_h\to b$。上述加权计数保证每个固定相对宽度的带边区间最终都有窗权为正的纵标。给近带边对分配总质量

$$
p_h=\frac{3Kh^3\log(1/h)}{(1+r_b)(1-\cos(hg_h))^2}.
$$

它对二阶矩只贡献 $O(h\log(1/h))$。由总质量和二阶矩的两个线性方程确定固定两对的质量，充分小的 $h$ 下两者均为正。固定两对在 $D_\nu$ 中只贡献 $O(h^4)$，所得特征值之比一致趋于 $2q_b(x)/(1+r_b)$。

带边曲线的峰值随 $b$ 严格下降，较大的带宽也保留较小带宽的所有可行权重。用门槛两侧的固定缩放带宽夹逼，得到整段相对误差至多 $20\%$ 时，最小带宽渐近于 $2\arccos((3/4)^{1/4})/h\approx0.7494688654/h$。此处峰值在 $x=2$，带边曲线从 $1$ 增至 $3/2$。当 $hB\to1$ 时，若仅验两端，最优误差趋于约 $8.52\%$。整段最优值约为 $10.21\%$，峰值在 $t/h\approx1.68946$（`NUM`）。在这个带宽，仅验两端可以满足 $9\%$，整段无法达到这一精度。这些阈值描述 $h\downarrow0$ 的极限，固定 $h$ 时的误差取决于有限谱及其权重。[正权下界、三对零点构造及门槛数值界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294155176)

<a id="ou-five-phase-exact-zero-pair-compression"></a>

**五相位与二阶矩的精确配重（`ARGUED`）。** 沿用上面的全谱权重 $H(\gamma)=3u\,\operatorname{sinc}^4(u\gamma)$，其中 $u=1/256$。由临界线定理 [@thm-ou-ch03-imported-rh]，对实纵标的两个符号按解析重数求和，记归一化常数为 $Z=\sum_\gamma H(\gamma)$。零点计数 $O(T\log T)$ 和 $H(\gamma)=O(|\gamma|^{-4})$ 保证总权重及二阶矩收敛。$\zeta(1/2)\ne0$，这也可由交错 $\eta(1/2)$ 级数看出。设归一化纵标为 $\Gamma$，记 $F(s)=\mathbb E\cos(s\Gamma)$、$\mu_2=\mathbb E\Gamma^2$。五相位 Gram 的条目为 $G_{jk}=F((j-k)t)$，$0\le j,k\le4$。

在每个 $0<t<1/512$，从 $H(x)>0$ 的实际共轭对 $\pm x$（$x>0$）中选点。非负对权之和为一，每对平分给两符号，选点与配权均可随 $t$ 改变。报告向量 $(x^2,\cos(tx),\cos(2tx),\cos(3tx),\cos(4tx))$ 的期望落在实际取值的凸包。由五维 Carathéodory 定理，至多六对即可精确保持 $G$ 与 $\mu_2$。[积分落在实际凸包的冻结声明](https://github.com/the-omega-institute/trureturing/blob/d5c400a96791976b4bef6048c6db3339564687db/D5/S3/Analytic/Convexity/MeasurableFiniteMoments.lean#L108)

五对的障碍来自伽马项。取变换约定 $\widehat g(\gamma)=\int g(v)e^{i\gamma v}\,dv$。$H$ 的逆变换是四重盒卷积 $g=3u(\mathbf1_{[-u,u]}/(2u))^{*4}$，也即

$$
g(v)=\frac1{32u^3}\sum_{j=0}^4(-1)^j\binom4j(v-(2j-4)u)_+^3 .
$$

用 $g_s(v)=[g(v+s)+g(v-s)]/2$ 代入显式公式。下文的分段多项式测试也可先以光滑偶概率密度卷积，再取极限。其变换至少二阶衰减，足以控制零点和及伽马积分。$0<s<2u$ 时支集半径 $4u+s<\log2$，素数项消失。极点项是 $2H(i/2)\cosh(s/2)$。伽马背景的积分核为 $K(v)=2e^{-v/2}/(1-e^{-2v})$，在正半轴积分 $K(v)[g_s(0)-g_s(v)]$，另有乘 $g_s(0)$ 的常数项。对任一内部 $s$，靠近 $v=0$ 的积分可在同一三次多项式片内展开，差量含因子 $v^2$。其余部分对每个平移项分别在移动结点处分段积分，此时核在正半轴解析，且尾部指数衰减。这给出 $F$ 在 $0<s<2u$ 的实解析性。[经典显式公式的冻结声明](https://github.com/the-omega-institute/trureturing/blob/d5c400a96791976b4bef6048c6db3339564687db/D5/S3/Weil/ZetaBridge/ClassicExplicitFormula.lean#L138)

对余项 $r_s=g_s-g-s^2g''/2$，每个截断三次项在其结点 $\kappa$ 贡献 $(s-|v-\kappa|)_+^3/2$，仍乘原系数。所以近零时 $r_s(0)=c s^3$，$c=3/(32u^3)$。由于 $K(v)=1/v+O(1)$，从 $v=s$ 积起的常数差量给出 $c s^3\log(1/s)$，而 $0<v<s$ 的差量和常数背景合计为 $O(s^3)$，远离零的凸起和极点余项均为 $O(s^4)$。有限个有效零点对只能给出 $O(s^4)$，因此有效支撑无限且 $Z>0$。于是

$$
F(s)=1-\frac{\mu_2s^2}{2}+a s^3\log(1/s)+O(s^3),\qquad a=c/Z>0 .
$$

给各报告添上质量坐标，令 $\Delta(t)$ 为五个不同候选对的列 $(1,x_i^2,\cos(tx_i),\ldots,\cos(4tx_i))^{\mathsf T}$ 后接全谱列 $(1,\mu_2,F(t),\ldots,F(4t))^{\mathsf T}$ 的行列式。从四个余弦行消去常数和二次项。按全谱列展开，候选列的首项取互异的偶次数 $4,6,8$，给出 $t^{18}$ 和平方纵标的 Vandermonde 因子。全谱列给出 $t^3\log(1/t)$，频率系数是行 $(k^4/4!,-k^6/6!,k^8/8!,k^3)$（$k=1,2,3,4$）组成的行列式，等于 $1/14$。直接从质量和二阶矩两行取全谱项则为 $O(t^{28})$。因此

$$
\Delta(t)\sim \frac{a}{14}t^{21}\log(1/t)\prod_{i<j}(x_j^2-x_i^2).
$$

每组五对只能在该非零解析行列式的孤立零点处匹配，即使允许有符号权重也是如此。用零权补足更小支撑，遍历可数个五元组，就得到除至多可数个滞后外恰需六对。每个固定有限目录在区间内部的紧子区间上只有有限个候选例外。若某组五对的 $\Delta(t)\ne0$，全谱列到该组候选列所张空间的欧氏距离为 $|\Delta(t)|/\|n\|_2$，其中 $n$ 是按全谱列展开所得的带符号余子式向量。固定有限目录在例外之外可对这些距离取正的最小值。若要在无界目录上统一控制近似误差，须另证误差下界。[样条推导、行列式及复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296361411)

返回[截断谱的实验](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)。

<a id="grouped-prime-power-tail-proof"></a>

**分组带宽与闭端点（`ARGUED`）。** 这里沿用 C.9.7 的 $g, H, X, h, T$ 和全谱公式 $S_\infty=P-C+I$，取 $U=T/32$。 [固定版测试数据](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/omega-unification/zh/ch03-s04-s09-s01-prime-jump-calibration.md#jump-signed-prime-power-test-data)

按素数幂的指数拆成 $g=\sum_{r=1}^{12}g_r$。记 $H_r=\widehat g_r$、$A_r=\sum_p|a_{p^r}|$、$P_r=\sum_p\epsilon_p E_{p^r}/r$，所以全谱公式中有 $\sum_r P_r=C$。取 $n_r=279857^r$ 和 $b_r=1/[2(n_r+1)]$。较低的幂次有较宽的对数间隔，可以选较大的 $b_r$。这样高度端的平均核更窄，扩张后的凸起仍避开相邻整数对数。取偶的单位质量核 $K_b(v)=(3b/8\pi)\operatorname{sinc}^4(bv/4)$，其中 $\operatorname{sinc}x=\sin x/x$，在零处取 $1$。其傅里叶变换 $Q_b=\widehat K_b$ 支撑于 $[-b,b]$。$\operatorname{sinc}(bv/4)$ 的变换与 $[-b/4,b/4]$ 的示性函数成正比，其四重卷积的支撑为 $[-b,b]$。对 $\operatorname{sinc}^2 x$ 的三角形变换用 Parseval 等式，得 $\int_{\mathbb R}\operatorname{sinc}^4 x\,dx=2\pi/3$，故 $K_b$ 的质量为 $1$。积分 $\operatorname{sinc}^4 x\le\min(1,|x|^{-4})$ 得

$$
\int |v|K_b(v)\,dv<6/b,\qquad
\int_{|v|\ge w}K_b(v)\,dv\le \frac{64}{\pi(bw)^3}\quad(w>0).
$$

令 $\chi=1_{[-U,U]}$，$M_r=1-\chi*K_{b_r}$。用 $d=1-|x|$ 积分 C.9.7 的 Cauchy 估计中的 $2e\,d^{-2}e^{-1/(4d)}$，得 $\|\phi''\|_1<96$。因此 $t\ne0$ 时有 $|H_r(t)|\le\min(4hA_r,192A_r/(ht^2))$，第一项在零处也适用。以 $V=1/h$ 分拆，$|\gamma|\le V$ 的部分用 $4hA_r N(V)$，$|\gamma|>V$ 时用 $(384A_r/h)\int_V^\infty N(v)v^{-3}\,dv$。由 C.9.7 的全局计数和 $\log V<\log(2U)<161$，得 $\sum_\gamma m_\gamma |H_r(\gamma)|<10^6 A_r$。

为细化近区界，在 $0<x<1$ 上，$|\phi'|$ 的对数导数分子为 $1-3x^4$，分母为 $x(1-x^2)^2$。所以 $|\phi'|$ 是单峰的，且 $\|\phi''\|_1=4\max_{0<x<1}|\phi'(x)|\le32/e<12$。最后一个不等式由 $z=(1-x^2)^{-1}$ 代入 $|\phi'(x)|\le2e z^2e^{-z}$ 得到。若 $|v|\le U/2$ 时某个示性函数发生变化，相应零点必满足 $h|\gamma|\ge125/4$，包括闭端点上的零点。令

$$
H_r(t)=2h\,\widehat{\phi}(ht)\sum_p a_{p^r}\cos\bigl(t\log(p^r)\bigr),
$$

作两次分部积分，得 $|\widehat{\phi}(h\gamma)|\le12/(125/4)^2=192/15625$。与 $\|\phi\|_1\le2$ 相比，近区平移界可乘以 $96/15625$。

以 $M_r$ 替换 $1-\chi$ 的误差，是平移窗误差对核的平均。若 $|v|\le U/2$，$\chi(\gamma)$ 与 $\chi(\gamma-v)$ 只可能在距 $U$ 或 $-U$ 不超过 $|v|$ 的位置不同。这两个闭区间合计至多用 $|v|+2$ 个长度为 $4$ 的闭窗覆盖。从每个长 $2|v|$ 区间的左端开始逐窗覆盖，$v=0$ 时各用一窗。窗中心 $y$ 满足 $U-|v|-2\le |y|\le U+|v|+2$，故 $|y|\ge8$ 且 $|y|+4<2U$。每窗解析重数之和至多为 $(256/41)\log(|y|+4)<1100$。例如 $v>0$ 时，$-U$ 原属闭窗，但 $-U-v$ 已出窗。$v<0$ 时，$U$ 有对称情形。两个闭区间都计入各自端点的全部解析重数。若 $|v|>U/2$，则用全谱绝对和的界。对 $K_{b_r}$ 积分，得两部分误差的上界。 [闭窗重数界](lean:D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Integral.sum_analyticOrderNatAt_fourWindow_le_of_riemannHypothesis)

$$
4hA_r\,1100(6/b_r+2)\frac{96}{15625},\qquad
\frac{64\cdot10^6 A_r}{3(b_r U/2)^3}.
$$

傅里叶反演给出 $f_r=g_r-g_r*L_r$，其中 $L_r(u)=Q_{b_r}(u)\sin(Uu)/(\pi u)$，在零处取连续延拓值，且 $\widehat f_r=H_r M_r$。$f_r$ 是实偶光滑紧支测试函数。由 $h+b_r<1/(n_r+1)$，扩张后的凸起仍只在原来的整数对数处被取样，并且 $f_r(0)=0$。在各凸起的中心计算卷积，同一个 Weil 公式给出素数项 $D_rP_r$，其中

$$
D_r=1-\frac{2}{\pi}\int_0^1\phi(x)Q_{b_r}(hx)\frac{\sin(125x/2)}{x}\,dx .
$$

这里 $hU=125/2$。在积分中令 $Q_{b_r}(hx)=1$ 所得的系数记为 $D$。由 $K_{b_r}$ 的一阶绝对矩得 $|Q_{b_r}(u)-1|\le6|u|/b_r$，故素数项的替换误差至多为 $4h|P_r|/b_r$。在支撑 $1<|u|\le\log(n_r+1)$ 上，C.9.7 的极点与无穷处两核的绝对值之和小于 $4\sqrt{n_r+1}$。由 $|Q_{b_r}|\le1$ 和 $b_rU>1$，在 $[-b_r,b_r]$ 上积分 $\min(U,1/|u|)/\pi$，得 $\|L_r\|_1\le(2/\pi)(1+\log(b_rU))<108$。所以第 $r$ 组连续项的绝对值至多为 $4\sqrt{n_r+1}\cdot4hA_r\cdot109$。对每组的 $f_r$ 应用 C.9.7 的冻结 Weil 公式。其傅里叶变换快速衰减，因此零点和与无穷处积分都绝对收敛。合并四类误差，就得到以 $-DC$ 为中心的 $R_U$ 区间。

`CERT` 对同一个测试函数和闭截止，细化后的有理区间为

$$
R_U\in [2731879038729397618745629725385244796,
          2731879038729397618745629725385253362]\times10^{-66}.
$$

区间宽为 $8566\times10^{-66}=8.566\times10^{-63}<10^{-62}$。复算使用 $10^{58}$ 的四次根夹逼尺度、$10^{72}$ 的组权重外舍入尺度，以及 $1{,}200$ 个每板 $36$ 节点的面板。闭窗端点仍计入。

<a id="grouped-prime-power-tail-replay"></a>

**闭窗带符号尾和的有理复算（`CERT`）。** Python 3 程序由固定素数、符号与系数方程重建十二组权重，并验证尾和与闭窗和的外舍入。

复算程序汇总十二组的四类上界，核对总和小于 $6\times10^{-61}$。程序以 $10^{58}$ 的尺度用整数四次幂夹住 $p^{-1/4}$，再用 $1{,}200$ 个面板、每板 $36$ 个对称节点的有理插值计算 $D$ 所需积分。近区平移项带有 $96/15625$ 因子，组权重以 $10^{72}$ 的尺度向外舍入。对 $F(x)=\phi(x)\sin(125x/2)/x$，取 Cauchy 半径 $\min(1-x,48/125)$。由 $\sin(125z/2)/z=\int_0^{125/2}\cos(tz)\,dt$，圆盘中正弦因子的界为 $(125/2)e^{24}$。令 $d=1-x$。当 $d\le48/125$ 时，用凸起的界 $e\,e^{-1/(4d)}$，并在 $1/(4d)=36$ 处得到 $d^{-36}e^{-1/(4d)}$ 的最大值 $(144/e)^{36}$。当 $d>48/125$ 时，Cauchy 界至多为 $(125/2)e^{25}(125/48)^{36}$。两种情形均给出 $|F^{(36)}(x)|/36!<(375/2)144^{36}$。正弦因子的积分式在 $x=0$ 仍成立，凸起在 $x=1$ 平坦延拓。在归一化面板 $[-1,1]$ 上把相反节点成对相乘，$36$ 个节点因子乘积的绝对值至多为 $1$。于是积分插值余项至多为 $(375/2)(144/2400)^{36}$。程序把这一余项加入向外舍入的 Taylor 求值区间。对 $z=x^2/(1-x^2)$，先把指数 $-z$ 缩小 $256$ 倍，再平方八次。若 $z\ge200$，直接用 $0\le e^{-z}<10^{-70}$。正弦与余弦的角先缩小 $64$ 倍，再倍角六次。缩小后的自变量绝对值小于 $1$，交错级数的余项由首个略去的项控制。用 Machin 公式给出 $\pi$ 的有理区间。最后沿用同一素数权和上文 $P,I$ 的界，从全谱区间减去尾和区间。 [固定版测试数据](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/omega-unification/zh/ch03-s04-s09-s01-prime-jump-calibration.md#jump-signed-prime-power-test-data)

[复算源码](https://github.com/the-omega-institute/trureturing-experiments/blob/5ac313da070123180eb671f3d267ca5cb0395221/experiments/ch39-omega-research/replay/grouped-prime-power-tail.py)

<a id="ou-waist-tent-delay-contact-calculation"></a>

**前八对零点与全谱何时允许两路同读？** `MODEL` 在圆腰球面取一转路线 $(P,P)$ 与两次同向直角转弯的路线 $(\epsilon,b,\epsilon)$，其中 $\tan\epsilon=1/4$、$b=2\arctan((1+\sqrt2)\tan\epsilon)$、$P=\epsilon+b/2$。由 $\sin P=\sqrt2\cos\epsilon\sin(b/2)$，两路的端点余弦相同。配准端点后，两路同长，在超静态乘积时空中以相同的恒定亚光速行进，坐标时与固有时分别相等。用同一短测地线闭合两路，将输运登记为 $q=A+Bi$。两路的 $B/A$ 依次为 $\tan^2(P/2)$、$\tan(b/2)\sin\epsilon$，两份平方权重的乘积 $x=A^2B^2$ 依次约为 $0.02816627$、$0.02053841$。[腰面输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) [原帐篷窗与路线制备](ch03-s04-s04-prime-frequency-clock-filters.md#ou-waist-tent-delay-contact)

在地址 $(h,k)$ 以 $u=\operatorname{Re}(h q\bar k)^2$ 输入标定的响应 $F(u)=8(1+3u-4u^2)/15$。原生地址 $0,6,1,2$ 的 $u$ 依次为 $A^2,B^2,(A+B)^2/4,(A-B)^2/4$。按 $(1,1,-1,-1)/4$ 加权得到 $-4/15+4x/3$，再减去出发旋子 $1$ 的同一读数得到 $4x/3$。端点作差消去每路固定的地址偏置，零和权重消去各端点与地址无关的偏置。[原生门标定](appendix-g-waist-spin-calibration.md)

以第三章标定的帐篷权抽取带符号纵标。地址、档位 $m\in\{4,6\}$ 与纵标彼此独立，地址与档位均匀抽取，每次的两个端点共用三者。在平均前以相干参考将端点差乘以 $\cos((\log m+v_m)\gamma)$，在 $m=4$ 档取负号。只保留总体均值 $R=(4/3)x\kappa$，其中 $C=S/Z$ 按各自谱制备的总质量归一化，$\kappa=[C(\log6+v_6)-C(\log4+v_4)]/2$。两路可各自拟合 $|v_4|,|v_6|\le\delta$，两档偏移在采集期间固定。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`ARGUED / CERT` 前八对零点在 $\delta\le0.009$ 时，$C$ 在 $\log4$ 附近递减、在 $\log6$ 附近递增。故 $\kappa$ 的极小、极大值分别取两档同为 $-\delta$、同为 $+\delta$。导数证书在 $j/2000$ 上取样。令 $M_2=\sum_\gamma H(\gamma)\gamma^2/Z$，其中求和只取这八对零点。逐项求导得 $|C''|\le M_2$。两窗的网格导数绝对值分别超过 $0.47889$ 和 $0.30294$，最近网格点引入的误差至多 $M_2/4000<0.240710$，故网格间也保持各自的符号。全谱在 $\delta\le0.015$ 时，未归一化读数满足 $S(\log6+v)=B(\log6+v)$ 与 $S(\log4+v)=B(\log4+v)-(\log2)(1-|v|/\eta)/2$，其中光滑背景在相应区间内满足 $0<B'<1/5$。两式均除以此谱制备的总质量 $Z$ 得到 $C=S/Z$。在 $\log4$ 档，素数平方的尖点使最小值取在 $v_4=0$，最大值仍在 $+\delta$。于是全谱的 $\kappa$ 极小、极大值分别取 $(v_6,v_4)=(-\delta,+\delta),(+\delta,0)$。[八枚正纵标的包围区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

连续性使两路分别取遍报告区间。记 $x_1>x_2$ 为两路的权重乘积，$\kappa_-,\kappa_+$ 为上述正系数的极值，相向端点的有符号间隙为 $G=(4/3)(x_1\kappa_--x_2\kappa_+)$。区间计算给出首次相接半径分别落在 $(0.0086,0.0087)$（八对）与 $(0.014,0.015)$（全谱）。在 $\delta=0.009$，八对可精确同读，而全谱的 $(3Z/2)G$ 介于 $0.0010249330$ 与 $0.0010249331$ 之间。若两路报告各另有闭加性误差半径 $e$，同读恰在 $G\le2e$ 时可行。这里 $\delta$ 限制档位延迟，$e$ 限制平均后的标量报告。[端点消偏、首次相接与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344434543)

## 登记高度箱的功率读数与素数 2 附近的相位读数 {#ou-registered-height-four-shutters-details}

直达与折行路径的端点份额相同。用上升和下降的权重分别标定两路后，登记高度箱的四个功率读数可在给定误差范围内分开两路；在素数 $2$ 附近增加半整数频移标签 $j=1/2$，可再读取该档的相位。[三道快门的四次功率读数与半档频移的相位](appendix-g-octant-path-clock-readouts.md#ou-octant-registered-height-prime-phase)

## 移窗后的配对零点、单素数项与全谱误差

<a id="mirror-arc-paired-zero-quarter-shift"></a>

**把观察中心移动四分之一拍，能用同一组黎曼零点辨认时间反射吗？** `MODEL` 两条四步记录的强度分别为 $(1,0,1,1/5,1)$ 和 $(1,1/5,1,0,1)$。以半拍为原点，五个取样时刻是 $u=-1/2,-1/4,0,1/4,1/2$。第一条减第二条给出带符号测度 $D=(\delta_{1/4}-\delta_{-1/4})/5$。书中冻结的[经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出非平凡零点的实部 $1/2$。利用共轭对称，选取非空有限组正零点纵坐标 $0<\gamma\le H$，每个共轭对的总权重为 $w_\gamma>0$，在正负纵坐标间平分，所有对的总权重之和为一。以 $g>0$ 校准增益，定义实探测核 $C(u)=\sum_\gamma w_\gamma\cos(g\gamma u)$。

`ARGUED` 关于半拍对称的观测严格给出 $\int C(u)\,dD(u)=0$。把同一探测器的参考时刻从 $u=0$ 移到 $u=+1/4$，即向后一整个采样间隔，差分读数变为

$$
\int C(u-1/4)\,dD(u)=\frac15\sum_\gamma w_\gamma[1-\cos(g\gamma/2)]
=\frac25\sum_\gamma w_\gamma\sin^2(g\gamma/4).
$$

若 $0<g\le4/H$，则所有正弦自变量都在 $(0,1]$ 中。由该区间上 $\sin x\ge x\sin 1$ 可得差分至少为 $g^2\sin^2(1)\sum_\gamma w_\gamma\gamma^2/40>0$。同一对路径在中心读数下等价，在移窗读数下可区分。RH 在此确定谱的位置，路径样本和仪器增益另由模型指定。

<a id="mirror-arc-calibrated-prime-window-smoothing"></a>

**在相同带宽下，给旋子路径读数加平滑窗，能把素数项的一阶校准误差消掉吗？** `MODEL` 半拍镜像路径给出移窗因子 $(1-\cos(at))/5$，取 $a=\log2+\delta$。令 $K_W(x)=(1-|x|/W)_+$，比较两种用于显式公式的频窗 $F_1=K_{2L}$ 和 $F_2=(K_L*K_L)/(2L/3)$，星号表示卷积。二者中心值为一，支集都是 $[-2L,2L]$。取 $L>0,\ |\delta|+2L<\log(3/2)$。移窗后的正素数幂中只有 $2$ 能贡献，在 $|\delta|\le L$ 时其系数为 $[\log2/(10\pi\sqrt2)]F_j(\delta)$。这里所比的是[显式公式](appendix-a-two-shape-tangent-clocks.md#ou-native-bridge-weil-prime-trace)中的素数项。

`ARGUED` 写 $r=|\delta|/L\le1$。三角窗的相对损失为 $1-F_1(\delta)=r/2$。求卷积时把 $y$ 换成 $y/L$，在两个分段线性因子的折点分段积分，得到 $(K_L*K_L)(\delta)=L(2/3-r^2+r^3/2)$。于是

$$
1-F_2(\delta)=\frac32r^2-\frac34r^3 .
$$

两种窗的逆傅里叶权重均非负，因为三角窗对应平方 sinc，卷积对应这些权重的平方乘正常数。以 $r=1/10$ 为例，相同支持宽度下，前一窗损失 $1/20$，平滑窗损失 $57/4000$。对全部 $0<r<1-1/\sqrt3$，平滑窗的损失严格更小。对完整谱读数的误差评估还须计入极点项与伽马项对校准的响应。

<a id="mirror-arc-quarter-shift-one-prime-weil"></a>

**四分之一拍的移窗差能否在显式公式的素数项中只选中一个素数？** `MODEL` 在[移窗实验](#mirror-arc-paired-zero-quarter-shift)中，用强度序列 $(1,0,1,1/5,1)$ 减去 $(1,1/5,1,0,1)$。其移窗差在零点纵坐标 $t$ 上为 $(1-\cos(at))/5$，其中 $a$ 等于增益的一半。取 $a=\log 2$，选 $0<L<\log(3/2)$。令 $K_L(x)=(1-|x|/L)_+$，并用它的傅里叶逆变换 $b_L(t)=L\,\operatorname{sinc}^2(Lt/2)/(2\pi)$ 对各频率加权，这里 $\operatorname{sinc}(y)=\sin(y)/y$，在零点连续延拓。记 $h(t)=b_L(t)(1-\cos(at))/5$。按[本书采用的显式公式和变换约定](appendix-a-two-shape-tangent-clocks.md#ou-native-bridge-weil-prime-trace)，$\widehat h(x)=\int h(t)e^{-ixt}\,dt$。

`ARGUED` 调制使 $\widehat h(x)=[K_L(x)-(K_L(x-a)+K_L(x+a))/2]/5$。在正素数幂的对数中，只有 $\log 2$ 落入支集，其值是 $\widehat h(\log 2)=-1/10$。基带止于 $\log 2$ 之前，正向移窗止于 $\log 3$ 之前。由书中[冻结的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)，在实纵坐标上对全部非平凡零点按重数求和，得到

$$
\sum_\gamma h(\gamma)=h(i/2)+h(-i/2)+\frac1{2\pi}\int_{\mathbb R}h(t)\bigl[\Re\psi(1/4+it/2)-\log\pi\bigr]\,dt+\frac{\log2}{10\pi\sqrt2},
$$

其中 $\psi=\Gamma'/\Gamma$。函数 $h$ 是整函数，在任一固定水平带中按 $O((1+|t|)^{-2})$ 衰减，零点和及积分绝对收敛。左端是未归一化、非负的谱读数。最后一项是这个带宽下的全部素数幂贡献，完整读数还含极点与伽马项。

<a id="mirror-arc-full-zero-trace-symmetric-error"></a>

**把增益向两侧各偏移一次，能否直接控制整份零点读数的误差？** `MODEL` 对记录 $(1,0,1,1/5,1)$ 减去 $(1,1/5,1,0,1)$，把半拍置于零，得到 $D=(\delta_{1/4}-\delta_{-1/4})/5$。将实余弦探测中心移至 $+1/4$ 后，单频差为 $(1-\cos(a\gamma))/5$，这里 $a$ 是增益的一半。取 $L>0$，令 $B(t)=\operatorname{sinc}^4(Lt/2)$，其中 $\operatorname{sinc}(y)=\sin(y)/y$ 并在 $0$ 取 $1$。采用书中[冻结的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)，对所有有符号零点纵坐标按重数求和，定义 $S(a)=\sum_\gamma B(\gamma)(1-\cos(a\gamma))/5$ 和 $M_2=\sum_\gamma B(\gamma)\gamma^2$。利用 $N(T)=O(T\log T)$ 及 $B(t)=O((1+|t|)^{-4})$，按倍增区间求和可得 $M_2<\infty$。

`ARGUED` 在 $a+\eta$ 和 $a-\eta$ 分别取一次读数并做等权平均，其偏离 $S(a)$ 的量为

$$
\frac{S(a+\eta)+S(a-\eta)}2-S(a)=\frac15\sum_\gamma B(\gamma)\cos(a\gamma)[1-\cos(\eta\gamma)].
$$

因此任意实数 $a,\eta$ 均有绝对误差上界 $M_2\eta^2/10$。在 $a=0$ 处用支配收敛可得该差除以 $\eta^2$ 趋于 $M_2/10$，给出全域常数的锐性。若装置只取一次 $S(a+\eta)$，一般仍有 $S'(a)\eta$ 这一项。同样的扫描可选在 $a=\log2$，但此处上界已经覆盖全部谱贡献。双侧方案使用相对目标大小相等、方向相反的半增益偏移，使两次读数的一阶项相消。在 $a=0$ 处，偶性给出 $S(-\eta)=S(\eta)$，只取其中一次也足够。

## 素数幂读数与共用零点的格拉姆差

<a id="mirror-arc-rotor-prime-power-height-contrast"></a>

**能否从同一套双侧门的两种观测设置直接读出素数幂权重？** `MODEL` 固定整数 $m\ge2$，用地址 $(L,R)$ 和 $(R,L)$ 连走两拍，记录旋子是否回到 $+1$。给定正零点纵标 $\gamma$ 后，左右三爻的第一对共用同一符号，第二对独立取号且均值均为 $\cos(\gamma\log m+\phi)$，第三对各取独立公平符号。各对用独立随机源。取标定相位 $\phi=0,\pi/2$，分别记条件返回概率为 $P_0(\gamma),P_{\pi/2}(\gamma)$。同一行在两种设置下都测量。用高度 $T$ 归一化差值总和，记为 $D_m(T)=T^{-1}\sum_{0<\gamma\le T}(P_{\pi/2}-P_0)$，纵标按解析重数计。

`ARGUED` 返回要求三对的左右符号乘积相同。第一对乘积为一，第三对为独立公平比特，故 $P_\phi=(1+\cos^2(\gamma\log m+\phi))/4$。两种设置之差为 $-\cos(2\gamma\log m)/4$。将[书中核验的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)用于[附录 C.1 的显式公式](appendix-c.md)，取 $x=m^2$ 并除以 $\sqrt x=m$。若 $m$ 为素数幂，取到共振，积分恰为 $T$，$\Lambda(m^2)=\Lambda(m)$；若 $m$ 有至少两个不同素因子，最近素数幂的振荡积分对 $T$ 有界。于是对每个固定 $m$ 有

$$
D_m(T)=\frac{\Lambda(m)}{8\pi m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

`CERT` 用 128 位的 `acb.zeta_zeros(1, 129)` 分离相邻纵标，直接对前 128 项累加 $-\cos(2\gamma\log m)/(4\cdot284)$。高度 284 正好计入前 128 个正纵标。用 128 位区间算术求上式左端，$m=2,4,6$ 的值依次在 $(0.013813,0.013815)$、$(0.002978,0.002981)$、$(-0.000880,-0.000877)$ 中。相应极限为 $\log2/(16\pi)$、$\log2/(32\pi)$ 和零。

若在每一行、每种设置只做一次独立的实际门抽样，用两次返回指示量的差代替概率差，得到估计 $\widehat D_m$。记所计零点数为 $N(T)$。若 $N(T)=0$，两个和都为零。若 $N(T)>0$，对于 $u>0$，Hoeffding 不等式给出 $\Pr(|\widehat D_m-D_m|\ge u)\le2\exp[-u^2T^2/N(T)]$，因为差值来自 $2N(T)$ 个值域长度为一的独立项。若每种设置在每行另有至多 $\epsilon_T$ 的系统性概率偏差，归一化后的偏差上界为 $2\epsilon_T N(T)/T$。故抽样波动趋于零，且 $\epsilon_T=o(1/\log T)$ 足以使标定偏差也趋于零。这使推导得到的素数幂权重与实际运行这套随机门实验所需的精度可以分别核验。

<a id="mirror-arc-prime-gram-joined-leg-defect"></a>

**两段素数钟各自有实的相位读数，把它们相乘能否得到完整路径的读数？** `MODEL` 取不同的固定素数 $p,q$，给同一正零点纵标 $\gamma$ 配三个标签 $m_a=1,p,pq$，对应相位 $2\gamma\log m_a$。每行等权计数，纵标至多为 $T$ 并按解析重数计，行数记为 $N(T)>0$。记 $G_{ab}$ 为相位差的余弦平均。这个矩阵半正定，因为每一行的三个平面单位向量都给出一个格拉姆矩阵。把同一个零点及其同一个共轭符号用于两段，整条路径的实读数为 $G_{13}$。若两段独立抽取零点并各自独立等概率选择共轭符号，则两次复相位的期望均为实数，乘积的平均为 $G_{12}G_{23}$。

`ARGUED` 取 $h_T=T/(2\pi N(T))$、$A=\log(p)/p$、$B=\log(q)/q$。从[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)和[附录 C.1](appendix-c.md)在 $p^2,q^2,(pq)^2$ 的三个固定频率估计可得

$$
G=I-h_T
\begin{pmatrix}0&A&0\\ A&0&B\\0&B&0\end{pmatrix}
+O_{p,q}\!\left(\frac{\log T}{T}\right).
$$

前两个频率是素数幂，第三个含两个不同素因子，余项逐元成立。于是 $G_{13}=O_{p,q}(\log T/T)$；对独立重抽的读数，相乘后留下 $ABh_T^2$ 的主项。因 $h_T\log T\to1$，有 $(\log T)^2(G_{13}-G_{12}G_{23})\to-AB$。同一个正矩阵还给出一个可校准的不敏感方向：将标签 $1,pq$ 分别以 $B,-A$ 加权，中间标签的权重取零，一阶频移矩阵就把这个组合送到零。另两条正交方向的特征值偏移为 $\pm h_T\sqrt{A^2+B^2}+O_{p,q}(\log T/T)$。

当 $p=2,q=3,T=284$ 时，对 128 个正纵标的包围区间计算给出 $G_{13}\in(0.00779,0.00780)$，而 $G_{12}G_{23}\in(0.01427,0.01428)$。两种观测使用相同的素数与零点表，拼接时是否保留同一行和同一相位符号决定了可观测差。

## 用空窗标定紧致提升的相位 {#ou-compact-lift-empty-window-calculation}

`MODEL / ARGUED` 空窗也能校准紧致提升的背景。沿用第三章的 $L$，在固定霍普夫标架中把 $v_3i+v_1j+v_2k$ 编成单位向量 $y=(v_3,v_1+iv_2)$，以第一坐标线为记忆窗。若能给第二坐标施加已标定相位 $\alpha$，提升范数平方为 $N_\alpha(y)=1+\operatorname{Re}(e^{i\alpha}z)$，其中 $z=\bar y_1y_2$。一次倾转及其后再转四分之一圈方位的端点分别为 $(4i+3j)/5$、$(4i+3k)/5$。二者的记忆份额同为 $16/25$，在 $\alpha=-\pi/4$ 的读数 $\sqrt2(N_\alpha-1)$ 也同为 $12/25$。 [紧致提升](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)

取 $\delta=1/20$，将四份 $[-1/80,1/80]$ 上的均匀概率密度卷积，再除以卷积在零处的值，得半宽为 $\delta$ 的偶窗 $g$，其余弦变换为 $H(\gamma)=(3\delta/4)\operatorname{sinc}^4(\delta\gamma/4)$，这里 $\operatorname{sinc}(x)=\sin(x)/x$。由经典 RH，零点写为 $1/2+i\gamma$。在每个纵标将相位 $-\pi/2\pm t\gamma$ 的两次范数平方取平均后减去 $1$，以 $H(\gamma)$ 加权，对正负纵标按解析重数求和，得 $Q_t=(\operatorname{Im}z)\sum_\gamma H(\gamma)\cos(t\gamma)$。 [@thm-ou-ch03-imported-rh]

对 $t>\delta$，显式公式给出 $Q_t=(\operatorname{Im}z)(B_t-A_t)$。这里 $A_t=\sum_{n\ge2}\Lambda(n)g(\log n-t)/\sqrt n$，而 $B_t$ 是极点与 Gamma 背景，即在正半轴上将 $2\cosh(u/2)-e^{-u/2}/(1-e^{-2u})$ 对 $g(u-t)\,\mathrm du$ 积分。参照窗 $v=\log6$ 没有素数幂且 $B_v>0$，故 $(B_t/B_v)Q_v-Q_t=A_t\operatorname{Im}z$。 [紧支撑二阶连续可微测试的显式公式](lean:D5/S3/Weil/ZetaExplicit/Main.EF_lit_zetaZeroConfig) · [归一化](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

在 $t=\log4$，窗只采到 $2^2$，后一个端点的完整读数比前一个大 $6\log(2)/25$。由 $H(\gamma)\le192\delta^{-3}|\gamma|^{-4}$ 与双侧 Li 和 $\sum_\gamma(\gamma^2+1/4)^{-1}=2+\gamma_{\rm E}-\log(4\pi)<1/20$，两窗共用截高 $|\gamma|\le2500$ 时，乘在 $\operatorname{Im}z$ 上的系数偏差小于 $1/40$，端点差仍大于 $37/250$。在 $t=\log10$，完整读数相同，同一截高的绝对差小于 $9/500$。这里的误差来自遗漏谱项，平衡系数使用完整背景。 [完整 Li 和](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_pairWeight_hasSum) · [Li 和上界](https://github.com/the-omega-institute/trureturing/blob/97be6150ea27d5693f8c9d93a1d5976565afedad/D5/S3/Weil/Mertens/IntegratedExplicit/RobinActualWeightedBound.lean#L277) · [平衡推导与尾界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290684048)

相位 $0,-\pi/2$ 已足以恢复 $z$。所有对角相位的范数仍只给出 $z$，而记忆份额 $p=|y_1|^2$ 满足 $p(1-p)=|z|^2$。单位射线上的同读由 $[y_1,y_2]\mapsto[\bar y_2,\bar y_1]$ 给出。例如 $(4/5,3i/5)$ 与 $(3/5,4i/5)$ 同读，份额分别为 $16/25$、$9/25$。若可先作已标定的 Hadamard 混合 $(y_1,y_2)\mapsto(y_1+y_2,y_1-y_2)/\sqrt2$，范数平方变成 $1/2+p$，这两态分别给出 $57/50$、$43/50$。

把算例用于自守提升时，须核定所选窗口的 Petersson Gram 矩阵，并实现相干制备、相位驱动与混合。这里的 Hermitian Gram 矩阵决定提升范数。对另一个问题，固定实参照下的 Gram 秩即使在同一旋子轨道内也可改变，同秩的指针也可分属不同轨道。 [两种方向的精确反例](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

## 互补可见度与有限高度素数幂响应

<a id="mirror-arc-prime-square-one-two-turn-holonomy"></a>

**可否用一次与两次直角转向的水平相位差，在固定整数频率的高度极限中辨认素数幂？** `MODEL` 在[克利福德环面的共端点路线](appendix-a-native-transverse-probe-resolution.md#mirror-arc-clifford-common-endpoint-clock-carrier)上，分别用 $S_1=[0,T/2]$ 与 $S_2=[0,T/4]\cup[3T/4,T]$ 走第一轴，补集走第二轴。令一次与两次转向的时序在每行都相同。以已知正零点纵标 $\gamma$ 和固定整数 $m\ge2$ 设定度规参数

$$
d_\gamma(t)=\epsilon\cos(2\pi t/T-3\pi/4+2\gamma\log m),\qquad 0<\epsilon<1 .
$$

这是由零点选择的一组实验输入。用同一相位参照读取水平末端，将符号标定为第一条减第二条的度规联络积分，记作 $\Delta_\gamma$。

`ARGUED` 两时序仅交换 $I=[T/4,T/2]$ 和 $J=I+T/2$。在 $J$ 上调制反号，而 $I$ 的中心位于 $3T/8$。直接积分得

$$
\Delta_\gamma=\sqrt2s\left(\int_I d_\gamma-\int_J d_\gamma\right)
=\frac{2s\epsilon T}{\pi}\cos(2\gamma\log m).
$$

当 $2s\epsilon T/\pi<\pi$ 时，主值相位读数就给出该带符号实数。两条路线在每一行都到达同一旋子，标准圆球联络的相位差为零。

现在用高度 $X$ 归一化，按解析重数计入 $0<\gamma\le X$。利用[书中冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，在[附录 C.1 的显式公式](appendix-c.md)中取固定 $x=m^2$、除以 $m$ 并取实部，得到

$$
\frac1X\sum_{0<\gamma\le X}\Delta_\gamma
=-\frac{s\epsilon T}{\pi^2m}\Lambda(m)
+O_{m,s,\epsilon,T}\!\left(\frac{\log^2 X}{X}\right).
$$

当 $m$ 是素数幂时共振积分等于 $X$，当 $m$ 含至少两个不同素因子时最近素数幂的积分有界。取 $s=\epsilon=1/2,\ T=2\pi$，此时标定后两路线的相位差振幅恰为一弧度。用[已核验的高度归一化门对比量 $D_m(284)$](#mirror-arc-rotor-prime-power-height-contrast)乘以 $-4$，在 $m=2$ 时相位和除以高度约为 $-0.05526$，在 $m=6$ 时约为 $0.00351$。相应极限分别为 $-\log2/(4\pi)$ 和零。这里零点驱动可标定的度规时程，推得的是这套输运协议中的相位信号。

<a id="mirror-arc-complementary-visibility-prime-frequency"></a>

**对互补路线平均后，单条路线相位的符号消失，怎样还能读出素数幂？** `MODEL` 在[用黎曼 ζ 函数零点的正纵标设定路线输入的实验](#mirror-arc-prime-square-one-two-turn-holonomy)中，固定整数 $m\ge2$，令 $\theta=2\gamma\log m$。第一轴时间集取 $S=[0,T/4]\cup[T/2,3T/4]$ 或其补集，两路线等权。输入 $d(t)=\epsilon\sin(4\pi t/T+\theta+\phi)$ 时，积分给出相对于圆球输运的相位 $\pm A\cos(\theta+\phi)$，其中 $A=\sqrt2s\epsilon T/\pi$。用同一参照读取归一化相干和的实部 $V_\phi=\cos(A\cos(\theta+\phi))$。为每个正零点各制备 $\phi=0,\pi/2$ 两次。

`ARGUED` 令 $Q_\gamma(A)=2(V_{\pi/2}-V_0)/A^2$。由余弦在零点的二阶展开及余项界 $|x|^4/24$，两项合计给出

$$
|Q_\gamma(A)-\cos(4\gamma\log m)|\le (A^2/12)(\sin^4\theta+\cos^4\theta)\le A^2/12 .
$$

记 $N(X)$ 为按解析重数计入的 $0<\gamma\le X$ 总数。[书中冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)使每个零点贡献的实部与临界线上的余弦对应。在[附录 C.1 的显式公式](appendix-c.md)中固定 $x=m^4$，有 $\Lambda(m^4)=\Lambda(m)$、$\sqrt{x}=m^2$。因此

$$
\frac1X\sum_{0<\gamma\le X}Q_\gamma(A)=-\frac{\Lambda(m)}{2\pi m^2}
+O_m\!\left(\frac{\log^2 X}{X}\right)+E_X,\qquad |E_X|\le\frac{N(X)A^2}{12X}.
$$

因 $N(X)=O(X\log X)$，取 $A=1/\log X$ 就可用每次有限而非零的增益得到上述固定 $m$ 的极限。素数幂的极限严格为负，含至少两个不同素因子的整数极限为零。若仪表每次读取 $V_\phi$ 的绝对误差至多 $\eta$，单行 $Q_\gamma$ 的附加误差至多 $4\eta/A^2$，因此缩小增益需要相应的读出精度。

若每个可见度读数的绝对误差不超过 $\eta$，高度归一化的测量误差至多为 $4\eta N(X)/(XA^2)$。取 $A=1/\log X$，$N(X)=O(X\log X)$ 给出充分条件 $\eta=o((\log X)^{-3})$。

`CERT` 将高度取为 284、$A=1/4$，以 128 位球算术求首 129 个正零点，验证第 128 和 129 个纵标夹住 284。对前 128 个纵标逐一代入 $Q_\gamma$、求和除以 284，在 $m=2,4,6$ 时分别得到 $-0.01186,-0.02936,-0.06213$（保留五位小数）。这一高度上，含素因子 2 与 3 的 $m=6$ 给出的绝对读数最大，提供了有限高度幅值排序与素数幂极限判据分离的实例。

<a id="ou-four-click-calibration-thresholds"></a> 四次点击只报总数时，固定每个带标签的三点击边缘律仍允许改变四阶奇偶项。共同和各自拟合的标定给出不同的首次重合阈值。[两种标定下的计数律](appendix-a-waist-design-corrections.md#ou-four-click-population-and-calibration)

<a id="mirror-arc-four-route-fourth-order-prime-harmonic"></a>

**只改变允许路线的权重，能否把首次出现的角向素数幂信号从二阶移到四阶？** `MODEL` 在[互补弧的相干和](#mirror-arc-complementary-visibility-prime-frequency)中，设 $H=T/2$、$\omega=2\pi/H$、$\lambda=s/\sqrt2$。用第一轴时间集 $S(a,c)=[0,a]\cup[a+c,H+c]$ 走三次直角转向。对输入 $d(t)=\epsilon\sin(\omega t+\theta)$，相对于标准圆球输运的联络积分为 $(2\lambda\epsilon/\omega)\operatorname{Re}(e^{i\theta} Z)$，其中 $Z=(1-e^{i\omega a})(1-e^{i\omega c})$。取 $(a,c)/H=(1/4,3/4)$ 或 $(1/4,1/4)$，所得 $Z$ 分别等于 $2$ 和 $-2i$。再加上这两条路线的补路线，四条等权。所有转向都在八分之一拍的整数倍。

`ARGUED` 以 $B=4\lambda\epsilon/\omega$ 记增益，四条路线的归一化相干和为

$$
V(\theta)=\tfrac12[\cos(B\cos\theta)+\cos(B\sin\theta)] .
$$

其二阶项 $-B^2/4$ 与 $\theta$ 无关，四阶项为 $B^4(3+\cos4\theta)/192$。把输入角再转过 $\pi/4$ 并取差，就有

$$
\left|\frac{96[V(\theta)-V(\theta+\pi/4)]}{B^4}-\cos4\theta\right|\le\frac{2B^2}{15}.
$$

这里对每个余弦用六阶余项界 $|x|^6/720$，再用 $\cos^6\theta+\sin^6\theta\le1$。每个归一化相干和的读数若有误差 $\eta$，所得差分的附加误差至多 $192\eta/B^4$。

令 $\theta=2\gamma\log m$，其中 $m\ge2$ 是固定整数，按解析重数取 $0<\gamma\le X$。在[书中核验的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)下，[附录 C.1 的显式公式](appendix-c.md)在 $x=m^8$ 给出 $\cos4\theta$ 之和除以 $X$ 的极限 $-\Lambda(m)/(2\pi m^4)$。四路线差分的泰勒截断误差经高度归一化后至多 $2N(X)B^2/(15X)$，取 $B=1/\log X$ 时也趋于零。若每次相干读数的绝对误差不超过 $\eta$，高度归一化的测量误差至多为 $192\eta N(X)/(XB^4)$。取 $B=1/\log X$ 且 $\eta=o((\log X)^{-5})$，这项误差也趋于零。

`CERT` 以 $B=1/4$、高度 284、首 128 个正零点作 128 位球算术验证，$m=2,4,6$ 的四路线差分和各除以 284 后分别为 $-0.02942,-0.05601,-0.00105$（五位小数）。同样的端点预算允许不同的角向谐波成为首个可见项，这里由四条路径的制备对称性决定。

## 六个素数参考位怎样读出共钟？ {#ou-shared-prime-clock-experiment}

固定 $a>0$。在实际 $\zeta$ 零点的带号纵坐标 $|\gamma|>H$ 上，按解析重数以 $(a^2+\gamma^2)^{-1}$ 加权并归一化，得到泊松高尾律。对 $p_j=2,3,5,7,11,13$，把第 $j$ 位制备为 $(\lvert0\rangle+e^{i\Gamma_j\log p_j}\lvert1\rangle)/\sqrt2$。共钟制备的六位使用同一次抽样 $\Gamma_j=\Gamma$，独立制备的六位分别从同一概率律重抽。两种制备先验各半。给定抽样值时状态是六个比特的乘积，两种平均态均完全可分。共用的是驱动参考位的随机纵坐标。

::: {.proposition #prop-ou-shared-prime-clock-readout title="六素数钟的局部与联合判别" status="written-proof" proof="pf-ou-shared-prime-clock-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix D, Local and collective discrimination of six-prime clocks" request="https://github.com/the-omega-institute/trureturing-requests/issues/1603"}
采用上面的制备及书中的经典黎曼假设输入 [@thm-ou-ch03-imported-rh]。记 $L=\log(H/(2\pi))+1$、$b_j=(\log p_j)/\sqrt{p_j}$。逐位测量泡利 $X$，对任意 $k=2,\ldots,6$ 个不同参考位组成的集合 $S$，共钟读数的联合累积量为

$$
-\frac{(k-1)!}{L^k}\prod_{j\in S}b_j+O(H^{-1}),
$$

故在充分大的 $H$ 时严格为负。独立重抽的联合累积量恒为零。在 $H\to\infty$ 时，任意联合测量的最优成功率 $P_{\rm joint}$ 和逐位测量 $X$ 后作最优经典判决的成功率 $P_X$ 均有展开

$$
\frac12+\frac{C_2}{L^2}+\frac{C_4}{L^4}+\frac{C_6}{L^6}+O(H^{-1}).
$$

令 $e_k(x)=\sum_{|S|=k}\prod_{j\in S} b_jx_j$，其中 $x\in\{-1,1\}^6$。对 $k=2,4,6$，$C_k=256^{-1}\sum_x\operatorname{sign}(e_2(x))e_k(x)$。三项依次落在有理开区间

$$
\begin{aligned}
&(0.3166583167852744,\,0.3166583167852745),\\
&(-0.0529809744523630,\,-0.0529809744523629),\\
&(-0.0052902754098362,\,-0.0052902754098361).
\end{aligned}
$$

差值满足 $0\le P_{\rm joint}-P_X=O(L^2/H^2)$。
:::

::: {.proof #pf-ou-shared-prime-clock-readout}
记尾律的余弦均值为 $F_H(s)=\mathbb E\cos(s\Gamma)$。由经典 RH 输入，将本页的固定频率兰道尾估计用于次幂 $m=2$。把 $\gamma^{-2}$ 换成 $(a^2+\gamma^2)^{-1}$ 的正尾总误差为 $O_a(H^{-3}\log H)$，这是由逐项差至多 $a^2\gamma^{-4}$ 和零点计数得到的。对正纵坐标的计数作分部求和，主密度 $\log(u/(2\pi))/(2\pi)$ 给出尾质量 $L/(2\pi H)+O_a(H^{-2}\log H)$。正负两侧的因子 $2$ 在归一化时消去。因此对固定的 $s\ne0$，$F_H(s)=-\Lambda(e^{|s|})e^{-|s|/2}/L+O_{s,a}(H^{-1})$，其中 $\Lambda$ 在整数素数幂以外取零。 [固定频率兰道尾估计](#ou-app-prime-pair-signed-tail) · [@prop-ou-poisson-tail-prime-cube]

给定纵坐标，各位的 $X$ 读数条件独立，均值为 $\cos(\Gamma_j\log p_j)$。共钟的单点均值为 $m_j=F_H(\log p_j)=-b_j/L+O(H^{-1})$。两个或更多不同素数的余弦乘积展开为频率 $\sum_{j\in S}\pm\log p_j$ 上的余弦。由唯一分解，$e^{|s|}$ 在这些频率上既不为一也不是整数素数幂，故共钟的多位乘积矩为 $O(H^{-1})$。累积量按集合分拆对乘积矩求和，只有全为单点的分拆能给出超过该误差阶的项，其系数 $(-1)^{k-1}(k-1)!$ 乘以 $\prod_{j\in S}m_j$ 就得到所述负首项。独立制备的读数独立，故混合累积量为零。

在计算基中，用子集 $T$ 标记取值为 $1$ 的比特，对应地址 $t_T=\log\prod_{j\in T}p_j$。共钟态 $\rho$ 的 $(T,U)$ 元为 $F_H(t_T-t_U)/64$。仅当两地址差一个比特 $j$ 时，$64\rho$ 才有 $-b_j/L$ 的非对角首项。记 $X_j$ 为翻转第 $j$ 位的算符，则 $\rho=(I-\sum_j b_jX_j/L)/64+O(H^{-1})$。独立态 $\sigma=2^{-6}\bigotimes_j(I+m_jX)$，因为带号尾律的正弦均值为零。

令 $\delta=\rho-\sigma=D+E$，其中 $D=\operatorname{diag}_X\delta$，$E$ 是在乘积 $X$ 基中的非对角部分。这个基就是地址立方体的 Walsh 基，符号记录为 $x$。逐项展开独立态的乘积，在固定维数下得到 $\|E\|=O(H^{-1})$ 及

$$
D_{xx}=-\frac1{64}\sum_{k=2}^6(-1)^k e_k(x)L^{-k}+O(H^{-1}).
$$

等先验下，给定记录 $x$，选择使该记录更可能出现的制备，给出 $P_X=1/2+\|D\|_1/4$，其中 $\|\cdot\|_1$ 是迹范数。任意二元测量用一个效应 $0\le M\le I$ 判共钟，成功率为 $1/2+\operatorname{Tr}(M\delta)/2$。取 $\delta$ 的正谱投影使其最大，得 $P_{\rm joint}=1/2+\|\delta\|_1/4$。

有理复算包围各 $b_j$ 并遍历 $64$ 个符号组，得到 $\min_x|e_2(x)|>0.0674954$ 及上列系数区间。因此在充分大的 $H$ 时，$D_{xx}$ 的符号为 $-\operatorname{sign}(e_2(x))$，且 $|D|\succeq cL^{-2}I$，其中 $c>0$。求绝对值后将 $x$ 与 $-x$ 配对，奇数阶项抵消，留下 $C_2,C_4,C_6$。 [六素数读数的有理复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9db4eed870d1fdbce9e1e434148443d8c622c12b/experiments/omega-unification/written-proof-certificates/six-prime-clocks.py)

对 Hermitian 矩阵 $A$ 和正定 $Y$，对 $Y^{1/2}$ 与 $Y^{-1/2}|A|$ 用 Hilbert–Schmidt 柯西–施瓦茨不等式，再用 $2uv\le u^2+v^2$，得 $2\operatorname{Tr}|A|\le\operatorname{Tr}Y+\operatorname{Tr}(A^2Y^{-1})$。取 $A=D+E$、$Y=|D|$。因 $E$ 的对角为零，迹中的线性项消失。于是

$$
0\le\|D+E\|_1-\|D\|_1
\le\tfrac12\operatorname{Tr}(E^2|D|^{-1})=O(L^2/H^2).
$$

所以两种判别法有相同的对数幂展开，有限高度仍容许联合测量提高成功率。
:::

## 移动三相位素数窗口的统一误差界 {#ou-three-phase-prime-window-error}

`ARGUED` 设 $a_j=m_j\omega+n_j\nu>0$，其中 $1\le j\le3$、$m_j,n_j\in\mathbb Z$，且 $\omega>0$。假定 $\alpha=\nu/\omega$ 满足 $\|k\alpha\|\ge\kappa |k|^{-\sigma}$ 对每个 $k\ne0$ 成立，其中 $\kappa>0$、$1\le\sigma<2$，$\|\cdot\|$ 表示到最近整数的距离。对实偏移 $\phi=(\phi_1,\phi_2,\phi_3)$ 及任意函数 $H:\{\pm1\}^3\to[-1,1]$，令

$$
f_\phi(t)=H\bigl((s(a_jt+\phi_j))_{j=1}^3\bigr),
\qquad
C_\phi=\int_{\mathbb T^2}H\bigl((s(m_jx+n_jy+\phi_j))_{j=1}^3\bigr)\,\frac{dx\,dy}{(2\pi)^2}.
$$

这里 $\mathbb T=\mathbb R/(2\pi\mathbb Z)$，$s(u)=\operatorname{sgn}(\cos u)$ 在零点取预先固定的符号。令 $S_f(B,T)=\sum_{B<\log p\le B+T}(\log p)f_\phi(\log p)/p$，以 $W(B,T)$ 表示 $f_\phi=1$ 时的同一加权和。窗口左端为 $B\ge0$，长度为 $T>0$。存在只依赖频率表示及上述丢番图参数的常数 $K,A>0$，使任意偏移、函数 $H$ 及窗口都满足

$$
\begin{aligned}
|S_f(B,T)-C_\phi W(B,T)|&\le K+A(1+B)^2e^{-B/2},\\
|W(B,T)-T|&\le A(1+B)^2e^{-B/2}.
\end{aligned}
$$

当 $W(B,T)>0$ 时，把第一式右端除以 $W(B,T)$ 就得到归一化均值与 $C_\phi$ 的误差界。特别地，随 $T$ 增大，误差对 $B$ 及 $\phi$ 一致为 $O(T^{-1})$。含 $B$ 的项来自素数权重。

对 $|H|\le1$ 取上确界再除以二，得到完整三符号素数分布与环面分布的总变差距离上界 $(K+A(1+B)^2e^{-B/2})/(2W(B,T))$。

**连续窗口。** 取 $L=2\pi/\omega$。将左端平移 $B$ 相当于给偏移加上 $a_jB$，而环面平移保持 $C_\phi$，故连续积分可从零开始。定义

$$
F(v)=\int_0^L H\bigl((s(a_ju+\phi_j+n_jv))_{j=1}^3\bigr)\,du.
$$

第 $r$ 个长度为 $L$ 的完整块贡献 $F(2\pi r\alpha)$。在 $[0,L]\times[0,2\pi]$ 内，符号边界为 $u=(\pi/2+\ell\pi-\phi_j-n_jv)/a_j$，其中 $\ell$ 是整数。与该矩形相交的直线条数有一个只依赖频率的上界。加上 $u=0,L$ 两条线。在相邻交点对应的 $v$ 之间，依 $u$ 排列的边界顺序及区间内的符号固定，故 $F$ 仿射。完全重合的直线可视为同一条边界。对每个 $v$，余弦为零的 $u$ 只有有限个，因此支配收敛给出交点及周期接缝处的连续性。斜率和分段数都有一致上界，所以 $F'$ 的全变差一致有界。在各段上分部积分可得 $|\widehat F(k)|\le M/k^2$，其中 $k\ne0$ 且 $M$ 一致选取。对 $F$ 取均值时换元为 $x=\omega u$、$y=\nu u+v$，在模 $2\pi$ 下内层 $v$ 积分覆盖一整圈，因此 $\widehat F(0)=LC_\phi$。

当 $N\le k<2N$ 时，各点 $k\alpha\bmod1$ 以及零点两两的圆周距离至少为 $\kappa/(2N)^\sigma$。将各点到零的距离从小到大记为 $d_1,\ldots,d_N$，零的两侧每向外增加一个最小间距，至多再容纳两点，故 $d_j\ge\kappa j/(2(2N)^\sigma)$。由此 $\sum_{N\le k<2N}\|k\alpha\|^{-1}=O_{\kappa,\sigma}(N^\sigma\log(2N))$。再用 $|1-e^{2\pi ik\alpha}|\ge4\|k\alpha\|$ 按二进区间求和，得到

$$
\sum_{k\ne0}\frac{|\widehat F(k)|}{|1-e^{2\pi ik\alpha}|}<\infty
$$

且该和对 $H,\phi$ 一致有界。频率 $k$ 在任意个完整块上的几何级数绝对值至多为 $2/|1-e^{2\pi ik\alpha}|$。绝对收敛和末尾不足一块的误差至多 $2L$，给出一致的连续误差 $|\int_B^{B+T} f_\phi(t)\,dt-C_\phi T|\le K$。

**素数窗口。** 将冻结 RH 的切比雪夫估计用于[对数长度至多为一的区间权重比较](ch15-s05-s02-prime-octant-records.md#ou-spin-fixed-pair-prime-extension)。对非负整数 $j$，在 $[j,j+1]$ 的任何子区间内，素数权重减长度为 $O((1+j)^2e^{-j/2})$，允许任一种端点约定。每个单位区间内三个余弦的零点数至多为一个由 $a$ 决定的常数。按 $f_\phi$ 的常值区间拆分，并单独计入落在边界的素数原子，每个原子权重至多为 $(j+1)e^{-j}$。对 $j\ge\lfloor B\rfloor$ 求和得到 $S_f(B,T)=\int_B^{B+T}f_\phi(t)\,dt+O_a((1+B)^2e^{-B/2})$。取常值一即得 $W$ 的界。即使素数落在右端点或余弦零点，常数仍一致。

也可以直接计算算术误差。对所有 $x\ge1$，有 $|\theta(x)-x|\le8\sqrt x(1+\log x)^2$。在 $x\ge5000$ 时合用冻结的 $\psi(x)$ 界及 $\psi(x)-\theta(x)\le\sqrt x(\log x)^2/\log 2$。在 $x<5000$ 时，用 $|\theta(x)-x|\le x(1+\log x)$ 和 $\sqrt x/(1+\log x)<8$。在 $[j,j+1]$ 的半开子区间内，分部求和给出两个端点项和一项对数长度至多为一的积分，各项至多为 $8(j+2)^2e^{-j/2}$。恢复右端点预定的取值，至多再加 $2(j+1)e^{-j}$。单位区间内的常值段数至多为 $M_a=4+\sum_j\lceil a_j/\pi\rceil$。记 $b=\lfloor B\rfloor$、$q=e^{-1/2}$，置

$$
P(B)=26(b+2)^2e^{-b/2}\frac{1+q}{(1-q)^3}.
$$

对各区间求和时用 $b+r+2\le(b+2)(r+1)$ 及 $\sum_{r\ge0}(r+1)^2q^r=(1+q)/(1-q)^3$。于是 $S_f$ 与 $W$ 的未归一化比较误差分别至多为 $M_aP(B)$ 及 $P(B)$。特别地，$T>P(B)$ 时窗口内的素数权重为正。

**有限奇偶实验。** 对 $a=(1,\sqrt2,1+\sqrt2)$，取 $(\omega,\nu)=(1,\sqrt2)$。若 $m$ 是最接近 $k\sqrt2$ 的整数，则 $|2k^2-m^2|\ge1$ 给出 $\|k\sqrt2\|\ge(2\sqrt2|k|+1/2)^{-1}$，故可取 $\sigma=1$。零偏移且 $H(x)=x_1x_2x_3$ 时，[三符号计算](ch15-s05-s02-prime-octant-records.md#ou-prime-three-phase-parity)给出环面均值 $1/2$。均匀的偶校验掩码在每个有素数的有限窗口中保留奇偶，并使所有两两边缘分布严格均匀。第二个假设翻转一个登记符号时，使用增益为一的标定读出，等先验最优成功率为 $(1+|S_f(B,T)/W(B,T)|)/2$。上式给出 $3/4+O(T^{-1})$，对窗口起点一致。

**前缀误差的最优阶。** 取 $B=0$、$H(x)=x_1x_2x_3$，并设 $|C_\phi|<1$。记 $D(T)=S_f(0,T)-C_\phi W(0,T)$、$G(T)=\int_0^T(f_\phi(t)-C_\phi)\,dt$。可求和的区间误差表明 $D(T)-G(T)$ 收敛到一个常数。令 $L=\limsup_{T\to\infty}|D(T)|$。若 $L$ 有限，则对任意 $\epsilon>0$，在充分靠后的半轴上，$G$ 的振幅至多为 $2(L+\epsilon)$。在该半轴上取长为 $T$ 的区间，$G$ 在每个常号段单调。由余弦零点的间距，常号段数至多为 $4+T\sum_j a_j/\pi$。由于几乎处处有 $|f_\phi-C_\phi|=1-C_\phi f_\phi$，单位时间的全变差趋于 $1-C_\phi^2$。每段变差至多为尾部振幅，故令 $\epsilon$ 趋于零可得

$$
\limsup_{T\to\infty} T\left|\frac{S_f(0,T)}{W(0,T)}-C_\phi\right|
\ge \frac{\pi(1-C_\phi^2)}{2\sum_j a_j}.
$$

这里使用了 $W(0,T)/T\to1$。当 $L$ 无穷时不等式亦成立。用奇偶测试可得总变差误差的下界为上式右端的一半。标定成功率的绝对误差也有同一下界，因为 $S_f/W$ 收敛到 $C_\phi$，充分大的截点上取绝对值保持差的绝对值。$C_\phi=0$ 时任意截点都成立。对零偏移共振例，成功率误差乘以 $T$ 的上极限至少为 $3\pi/[32(1+\sqrt2)]$。

**用零点纵坐标证书给出的有限窗界。** 上面的素数窗比较只用到三个固定正频率。即使整关系格未知，也可以结合有限证书使用此比较。采用[三符号计算](ch15-s05-s02-prime-octant-records.md#ou-prime-three-phase-parity)中的平方 Fejér 核及其归一化常数 $A_m=(2m^2+1)/(3m)$。令 $m\ge2$、$d=2m-2$，并假定

$$
\Delta\le |k_1a_1+k_2a_2+k_3a_3|
\quad\text{对每个满足 } |k_j|\le d\text{ 的全奇向量 }k\in\mathbb Z^3,
\qquad \Delta>0.
$$

对 $H(x)=x_1x_2x_3$，记 $J_d=(4/\pi)\sum_{1\le k\le d,\,k\ \mathrm{为奇数}}1/k$。则

$$
\left|\int_B^{B+T} f_\phi(t)\,dt\right|
\le \frac{6T}{A_m}+\frac{4\pi}{A_m}\sum_{j=1}^3\frac1{a_j}
     +J_d^3\min\{T,2/\Delta\}.
$$

每个平滑符号的绝对值至多为一，随时间的周期为 $2\pi/a_j$。其与原符号的 $L^1$ 误差在一个周期内平均至多为 $2/A_m$，误差非负，故剩余不足一周期的积分误差至多为整周期误差 $4\pi/(a_jA_m)$。逐一替换三个因子即得前两项。平滑乘积只含所述奇频率。由余弦符号的 Fourier 系数及核的概率归一化，其系数绝对值之和至多为 $J_d^3$。每个指数项在窗口内的积分绝对值至多为 $\min\{T,2/\Delta\}$，且与偏移无关。在右端加上 $M_aP(B)$，再除以 $W(B,T)$ 即可约束归一化素数奇偶均值的绝对值。对 $(\gamma_1,\gamma_4,\gamma_5)$，所引计算中的整数区间证书在 $m=500$ 时给出 $\Delta=(30560-8991)/10^9$。因此只用这些实际纵坐标的表列区间和冻结的切比雪夫输入，就能给出有限窗中标定奇偶判别优势的上界。

**利用各模式权重缩小上界。** 对同一组纵坐标区间及 $m=500$，任何窗口内平滑乘积的积分绝对值小于 $1.1$。在上面的连续界中，可将 $J_d^3\min\{T,2/\Delta\}$ 换为 $\min\{J_d^3T,1.1\}$。

令 $h=(14134725142,30424876126,32935061588)$ 为按 $10^9$ 放大的表列中心。记 $N_v=\sum_{|s|<m}(m-|s|)(m-|v-s|)_+$，其中 $x_+=\max(x,0)$。平方 Fejér 核在 $v$ 处的乘子为 $N_v/N_0$。对正奇数 $v\le d$ 置

$$
Q=10^{12},\qquad L_0=10^5,\qquad
c_v=\left\lceil\frac{637L_0N_v}{1000vN_0}\right\rceil,
\qquad Q_1=2\sum_{v=1,3,\ldots,997}c_v .
$$

由 $2/\pi<637/1000$，$c_v/L_0$ 同时约束平滑符号在模式 $\pm v$ 处系数的绝对值。对每个正奇数 $i\le d$ 和满足 $|j|\le d$ 的带符号奇数 $j$，令 $k_0=2\lfloor-(h_1i+h_2j)/(2h_3)\rfloor+1$。这是最接近第三坐标共振中心的奇整数之一。枚举 $k=k_0+2r$，其中 $-16\le r\le16$，保留 $|k|\le d$ 的项。对保留的三元组置 $D_{ijk}=|h_1i+h_2j+h_3k|-3(i+|j|+|k|)>0$。这些项及其整体取负项的积分绝对值之和至多为

$$
\frac1Q\sum_{\text{保留的 }(i,j,k)}
\left\lceil\frac{4\cdot 10^9 Q\,c_i c_{|j|} c_{|k|}}{D_{ijk}L_0^3}\right\rceil .
$$

因子四来自单个指数项的积分界 $2/|k\cdot a|$ 和整体符号的两种选择。未保留的第三坐标在放大的线性式中距中心至少 $33h_3$。扣除纵坐标的最大误差，间隔至少为 $(33h_3-9d)/10^9$。故未保留项之和至多为 $2\cdot10^9(Q_1/L_0)^3/(33h_3-9d)$。按上式用整数除法向上取整，得 $N_0=83333500$、$Q_1=448858$，保留三元组共 $15139311$ 个。保留项分子为 $924762796301$，未保留项的界向上取整到 $1/Q$ 单位后为 $166411942295/Q$，两部分之和小于 $1.1$。完整连续积分还需加上前述平滑与不完整周期的误差。对素数分布再加 $M_aP(B)$，并以 $W(B,T)$ 归一化。

例如，$B\ge50$ 且 $T\ge1200$ 时，对这三个纵坐标任意偏移下的标定成功率都小于 $0.5095$。此时 $M_a=30$、$(4\pi/A_{500})\sum_j a_j^{-1}<0.006$，且 $P(B)\le P(50)<10^{-4}$。最后一界由 $e>27/10$、$q<5/8$ 及 $P$ 的公式得出。直接比较可见，$T\ge1200$ 时 $(6T/A_{500}+1.106+30\cdot10^{-4})/[2(T-10^{-4})]<0.0095$。
