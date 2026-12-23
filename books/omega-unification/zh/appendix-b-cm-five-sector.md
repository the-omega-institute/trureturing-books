# I.4.1 五、七与九扇区的完整混合型下界

<a id="i41-五扇区的完整混合型下界"></a>

[局部化附录](appendix-b-cm-localization.md#sec-ou-appb-cm-complement)把原长度十区间的细格尾分解为相位扇区。仅增加载波数量仍会漏掉这些方向；这里同时保留五个相位扇区及其全部耦合。关键是让高载波的 Gamma 能量增长承担算术代价，而不把最低载波的 Gamma 下界用于所有载波。以下是带整数与有理区间证书的手工推导（`ARGUED`），不是 Lean 验证。

## 空间与完整匹配块

固定 $N=512$、$M=1024$、$m=NM=524288$、$h=10/m$、$\Delta=10/N$ 和 $T=2\pi/h$。取 $S_5=\{-2,-1,0,1,2\}$；对 $p\in\mathbb Z\setminus\{0\}$，每个扇区都允许独立的复 $N$ 维包络。记这些正交基向量的闭包为 $\mathcal S_5$。沿用母节的 $F_s$、$B_d=F^*\mathsf S_dF$ 及零延拓移位，不作周期首尾相接。

对每个算术位移 $r_n=(d_n+\theta_n)h$，$0\le\theta_n<1$，完整匹配块是

$$
\begin{aligned} A_n&=(1-\theta_n)B_{d_n}+\theta_nB_{d_n+1},\\ V^{pp}&=\frac12\sum_n a_n  \left(e^{ipTr_n}A_n+e^{-ipTr_n}A_n^*\right). \end{aligned}
$$

和式保留全部 $322$ 个带符号项，包括 $25,625,15625$ 处的本原修正。沿用已建立的 $A:=\sum_n|a_n|<97$ 及 $\|V_{10}\|<1269/50$。不能把三扇区的 $1536$ 维证书当作这里的 $2560$ 维证书。复共轭把 $(s,p)$ 送到 $(-s,-p)$，且保持算术型与 Gamma 型；平衡的 $S_5$ 因此允许只认证正载波。

## 两个完整跨块预算

令 $w_s=e^{2\pi is/M}$、$W=\operatorname{diag}(w_s)$、$D_0=I-W$、$J=\mathbf1\mathbf1^*$，并设

$$
\begin{aligned} (C_b)_{st}&=\frac1M\sum_{k=0}^{b-1}(w_t/w_s)^k,\\ K_b&=WJ/M-C_bD_0,\\ H_b(z)&=D_0+(1-z)K_b,\qquad |z|=1. \end{aligned}
$$

当 $d=aM+b$、$0\le b<M$ 时，双边包络移位的符号满足 $B_d(z)-B_{d+1}(z)=z^aW^bH_b(z)$。有限算子是它在原 $N$ 格上的正交压缩，故保留两个外端点；$b=M-1$ 的进位也在公式内。$C_b$ 是 Fourier 等距映射对坐标投影的压缩，所以 $0\preceq C_b\preceq I$，并有

$$
\|K_b\|\le5/M+2\sin(2\pi/M)<123/7168.
$$

[完整复算源码与验收回执](https://gist.github.com/AlyciaBHZ/db6156998367adaf83c21c803623625d/932b17bcbde7e3624de7f0180995a69b3b689aba)对每个 $b=0,\ldots,1023$、$j=0,\ldots,127$，以有理区间验证 $(33/2000)^2I-H_b(e^{2\pi ij/128})^*H_b(e^{2\pi ij/128})$ 的全部五个 LDL 枢轴严格为正。所有交叉扇区条目都参与消元。Machin 公式包围 $\pi$；约化到 $|x|<4$ 后，六十次 Taylor 多项式和 $4^{62}/62!$ 余项包围余弦。严格正枢轴使区间倒数与后续 Schur 消元始终包围真实矩阵。因而每个网格点的范数都小于 $33/2000$。

相邻角点之间的角距离最多 $\pi/128$，上面的 $K_b$ 界给出

$$
\kappa_5:=\sup_d\|B_d-B_{d+1}\|  <\frac{33}{2000}+\frac{22}{7\cdot128}\frac{123}{7168}  =\frac{6792357}{401408000}<\frac{17}{1000}.
$$

**保留正负载波抵消的 Gamma 估计。** 先写出完整压缩预解式。令 $0<\rho<1$、$u=1-\rho$、$\beta=\rho^M$，以 $\mathsf U$ 表示原 $N$ 个包络格上的零延拓一步移位，并设

$$
\begin{aligned} (a_\rho)_s&=(1-\rho w_s)^{-1},\qquad b_\rho=Wa_\rho,\\ A_\rho&=\operatorname{diag}_s\frac{1-w_s}{1-\rho w_s},\\ \mathcal R_\rho&:=F^*(I-\mathsf S_1)(I-\rho\mathsf S_1)^{-1}F\\  &=A_\rho\otimes I_N+  \frac{u(1-\beta)}M b_\rho a_\rho^{\mathsf T}\otimes  (I_N-\mathsf U)(I_N-\beta\mathsf U)^{-1}. \end{aligned}
$$

张量因子按扇区、包络排列；转置不取复共轭。这个有限恒等式保留两个外端点，因为 $\mathsf U^N=0$，其中的逆是有限几何和。它在 $\rho=0$ 连续延拓为 $F^*(I-\mathsf S_1)F$。验证公式时，先在双边包络符号 $|z|=1$ 上解 $y_k-\rho y_{k+1}=w_t^k$、$y_M=zy_0$：

$$
y_k=\frac1{1-\rho w_t}  \left(w_t^k+\frac{(z-1)\rho^{M-k}}{1-\beta z}\right).
$$

将 $y_k-y_{k+1}$ 与 $w_s^k$ 配对，利用 $\sum_{k=0}^{M-1}\rho^{M-k}w_s^{-k}=\rho w_s(1-\beta)/(1-\rho w_s)$，即得上式以 $\mathsf U=z$ 表示的五维对角加秩一符号。其非负移位幂再压缩回原有限区间，得到所写的有限恒等式。另一方面，直接由边界差的有限和，

$$
\mathcal R_\rho=\sum_{d=0}^{m-1}\rho^d(B_d-B_{d+1}), \qquad \|u\mathcal R_\rho\|\le\kappa_5.
$$

对每个 $\alpha_\ell=\ell+1/2$，取 $\rho_\ell=e^{-\alpha_\ell h}$。细格三角形与矩形积分给出误差块

$$
(E_\ell)^{pq}=\frac{u_\ell}h  \left[\frac{\mathcal R_{\rho_\ell}}  { (\alpha_\ell-ipT)(\alpha_\ell-iqT)}+  \frac{\mathcal R_{\rho_\ell}^*}  { (\alpha_\ell+ipT)(\alpha_\ell+iqT)}\right].
$$

逐项取绝对值会丢失载波符号之间的抵消。改用载波到 Gamma 项的算子

$$
(\mathcal L_Jc)_\ell=\sum_{p\ne0}\frac{c_p}{\alpha_\ell-ipT}, \qquad 0\le\ell<J.
$$

这里 $c_p$ 可取包络空间中的向量。对 $p>0$ 令 $e_p=(c_p+c_{-p})/\sqrt2$、$o_p=(c_p-c_{-p})/\sqrt2$。则 $\mathcal L_Jc=\mathcal L_e e+i\mathcal L_o o$，其中两个实核分别为

$$
(\mathcal L_e)_{\ell p}=\frac{\sqrt2\alpha_\ell}{\alpha_\ell^2+p^2T^2}, \qquad (\mathcal L_o)_{\ell p}=\frac{\sqrt2pT}{\alpha_\ell^2+p^2T^2}.
$$

这两个核可以先作完整求和。对任意绝对连续、总变差有限的可积函数 $f$，逐单位区间积分给出中点误差 $|\sum_{\ell\ge0}f(\ell+1/2)-\int_0^\infty f(x)\,dx|\le\frac12\int_0^\infty|f'(x)|\,dx$。取 $a=pT$、$b=qT$，有

$$
\int_0^\infty\frac{x^2\,dx}{(x^2+a^2)(x^2+b^2)}  =\int_0^\infty\frac{ab\,dx}{(x^2+a^2)(x^2+b^2)}
 =\frac\pi{2(a+b)}.
$$

第一个被积函数单峰，最大值为 $(a+b)^{-2}$；第二个单调递减，起点值为 $(ab)^{-1}$。因此，包括任意部分和的 Gram 核都逐项满足

$$
\begin{aligned} (\mathcal L_e^*\mathcal L_e)_{pq}  &\le\frac\pi{T(p+q)}+\frac2{T^2(p+q)^2}  \le\frac\pi{T(p+q)}+\frac1{2T^2pq},\\ (\mathcal L_o^*\mathcal L_o)_{pq}  &\le\frac\pi{T(p+q)}+\frac1{T^2pq}. \end{aligned}
$$

Hilbert 矩阵 $(p+q)^{-1}$ 的范数至多 $\pi$：用 Schur 权重 $p^{-1/2}$，将关于 $q$ 的递减和界于 $\int_0^\infty x^{-1/2}/(p+x)\,dx=\pi p^{-1/2}$。秩一核 $(pq)^{-1}$ 的范数是 $\sum_{p\ge1}p^{-2}<2$。这些逐项上界用于系数的绝对值，不将逐项比较误认作半正定序。于是

$$
\|\mathcal L_e\|^2\le\frac{\pi^2}T+\frac1{T^2},\qquad
\|\mathcal L_o\|^2\le\frac{\pi^2}T+\frac2{T^2},\qquad
\|\mathcal L_J\|^2\le\frac{2\pi^2}T+\frac3{T^2}.
$$

最后令 $\mathsf P(c)_p=c_{-p}$，并令 $\mathcal M_J$ 在第 $\ell$ 个 Gamma 坐标上等于 $u_\ell\mathcal R_{\rho_\ell}$。因 $\overline{(\alpha_\ell-ipT)^{-1}}=(\alpha_\ell+i pT)^{-1}$，完整部分误差精确分解为

$$
G_J-D_J=\frac1h\left(
 \mathsf P\mathcal L_J^*\mathcal M_J\mathcal L_J+
 \mathcal L_J^*\mathcal M_J^*\mathcal L_J\mathsf P\right).
$$

其中 $D_J$ 必须使用同一部分 Gamma 对角。$\mathsf P$ 是酉对合，$\|\mathcal M_J\|\le\kappa_5$。因而对每个 $J$、任意有限正负载波集合及其全部扇区耦合，

$$
\begin{aligned} \|G_J-D_J\|&\le\kappa_5\left(\frac{4\pi^2}{hT}+\frac6{hT^2}\right)  =\kappa_5\left(2\pi+\frac3{\pi T}\right)\\  &<\frac{17}{1000}\left(\frac{44}7+\frac3{1024000}\right)  =\frac{765952357}{7168000000}<\frac{107}{1000}<\frac18. \end{aligned}
$$

这里使用 $hT=2\pi$、$25/8<\pi<22/7$ 和 $T>327680$。任意有限载波集合可由全体有号载波上的算子作正交压缩，故不要求所选有限集合本身正负对称。该界由分析证明得到，没有重算算术匹配块或截断完整 Gamma 尾。

母节的全整数 Hilbert 对易子估计与上面的完整 Gamma 估计分别给出

$$
\begin{aligned} \|V_{\mathrm{off}\ p}\|&<\eta_5:=\frac{1649}{1000},\\ \|G_J-D_J\|&<\varepsilon_5:=\frac{107}{1000}<\frac18,\\ \varepsilon_5/2+\eta_5&=\frac{3405}{2000}. \end{aligned}
$$

相同的部分型一致比较与单调收敛论证给出精确定义域

$$
\mathcal S_5\cap\operatorname{Dom}\mathfrak g
 =\left\{\sum_{p\ne0}c_p:
   \sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty\right\},
$$

其中 $c_p$ 表示整个五扇区载波向量，有限载波和构成型核。

## 有限矩阵认证与最低载波

源码对 $1\le p\le12699$ 重新生成完整五扇区系数。相位和权重以分母 $W_0=2^{25}$ 包围，矩阵系数以分母 $D=2^{20}$ 舍入。每项、每个复系数的误差至多 $200/W_0+2/D$；每行含至多两个移位、五个目标扇区及其 Hermitian 反射。因此对候选 Hermitian 矩阵 $Q_p$，

$$
\|V^{pp}-Q_p\|\le\delta_5
 :=20\cdot322\left(\frac{200}{2^{25}}+\frac2{2^{20}}\right)
 =\frac{26565}{524288}.
$$

所有 $5\times5$ 矩阵乘法保持原顺序。写 $q_{-d}=q_d^*$，对平方的首行作整数卷积，再使用

$$
(Q_p^2)_{i+1,j+1}-(Q_p^2)_{ij}
 =q_{-(i+1)}q_{j+1}-q_{N-1-i}q_{-(N-1-j)}
$$

恢复全部有限矩阵条目。两项分别是进入和离开有限区间的贡献。复数模使用母节的有理弦上界；向上舍入的完整标量行和与整数平方根给出 $\|Q_p\|$ 的上界。源码在乘法之前检查整数范围；以任意精度直接乘法另验选定的内部及两端条目。这里没有用无限 Toeplitz 符号代替原有限矩阵。

最低载波采用更紧的四次幂认证。令 $d=2560$、$E=4096$，将 $EQ_1^2$ 的实、虚部逐项向零截断，得到整数 Hermitian 矩阵 $R$。每个复条目的误差小于 $2/E$，故

$$
\begin{aligned} \|Q_1^2-R/E\|&\le2d/E,\\ \|R\|&\le378654,\\ \|Q_1^2\|&\le\frac{378654+5120}{4096} =\frac{191887}{2048}. \end{aligned}
$$

第二行来自 $R^2$ 的全部标量行：两倍行和上界为 $286756372760$，且 $2\cdot378654^2$ 不小于该整数。再向上取平方根并加上 $\delta_5$，得到

$$
\|V^{11}\|\le\frac{1275367}{131072}.
$$

独立的任意精度复算核对 $Q_1^2$ 舍入后的 $125$ 个条目及 $R^2$ 的五个条目，包含内点和边界。这些有限复算支持相应整数程序；连续型与闭包论证仍由上述手工分析负责。

## 让 Gamma 增长承担载波代价

对正载波取 $t_p=327680p<pT$，完整 Gamma 级数及其正对数尾给出

$$
\tau_0(pT)>H_p:=\sum_{j=0}^{63}
 \frac{2t_p^2}{(j+1/2)((j+1/2)^2+t_p^2)}
 +\log\left(1+\frac{4t_p^2}{129^2}\right).
$$

将对数自变量写为 $2^e y$，$1\le y<2$，用正项级数

$$
\ell(y)=2\sum_{k=0}^{11}\frac{((y-1)/(y+1))^{2k+1}}{2k+1}
$$

从下方包围 $\log y$，并用 $e\ell(2)+\ell(y)$ 包围完整对数。所得有理下端再向下舍入到 $10^{-9}$，定义 $L_p$。$1\le p<64$ 使用各自的 $L_p$；其余有限载波使用单调性给出的 $L_{64}$。记相应完整算术范数上界为 $C_p$，对 $p=1$ 使用四次幂结果。[全部有限回执](https://gist.github.com/AlyciaBHZ/db6156998367adaf83c21c803623625d/932b17bcbde7e3624de7f0180995a69b3b689aba)逐一验收

$$
L_{\min(p,64)}/2-C_p>L_{12700}/2-1269/50,
\qquad 1\le p\le12699.
$$

高载波无需延长有限穷举。同一头部与正项对数尾在 $t_{12700}=4161536000$ 处给出 $L_{12700}=48209776263/1000000000$。完整 Gamma 符号 $\tau_0$ 的单调性将该下界推广到全部 $|p|\ge12700$。与 $\|V_{10}\|<1269/50$ 合并，匹配载波的对角下界严格大于 $L_{12700}/2-1269/50=-2550223737/2000000000$。

因此对每个非零 $f\in\mathcal S_5\cap\operatorname{Dom}\mathfrak g$，

$$
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
 >\frac{L_{12700}}2-\frac{1269}{50}-\frac{\varepsilon_5}{2}-\eta_5
 =-\frac{5955223737}{2000000000}>-\frac{149}{50}>-\frac{121}{40}.
$$

这给出了上述五扇区子空间上的完整混合下界。但 $s=3$ 的基向量仍与 $\mathcal S_5$ 正交。下面加入两个相邻扇区，先在 Gamma 增长足以承担完整算术代价的高载波范围控制这些新方向。

<a id="七扇区的高载波下界"></a>

## 七扇区的完整混合下界

保留上述 $N,M,h,T$、原区间及两端的零延拓，改取 $S_7=\{-3,-2,-1,0,1,2,3\}$。每个非零有号载波仍有独立的七扇区包络。沿用上文的 $W,D_0,C_b,K_b,H_b$，只将扇区指标扩大。所有跨扇区条目均保留，且 $0\preceq C_b\preceq I$ 给出

$$
\|K_b\|\le\frac7M+2\sin\frac{3\pi}M
 <\frac{181}{7168}.
$$

**角度覆盖的二次误差。** 对任意有限矩阵 $A,K$ 和正整数 $J$，令 $H(\theta)=A-e^{i\theta}K$、$\theta_j=2\pi j/J$。有

$$
\max_\theta\|H(\theta)\|
 \le\max_{0\le j<J}\|H(\theta_j)\|
   +\|K\|\left(1-\cos\frac\pi J\right)
 \le\max_{0\le j<J}\|H(\theta_j)\|
   +\frac{\|K\|\pi^2}{2J^2}.
$$

为证明它，取全局最大点 $\theta_*$，记最大值为 $F$。若 $F=0$ 则结论成立；否则取单位向量 $x$ 使 $\|H(\theta_*)x\|=F$，并置 $y=H(\theta_*)x/F$。标量函数 $f(\theta)=\operatorname{Re}\langle y,H(\theta)x\rangle$ 处处不超过 $F$，并在 $\theta_*$ 等于 $F$。令 $a=\langle y,Ax\rangle$、$b=\langle y,Kx\rangle$，则 $f(\theta)=\operatorname{Re}(a-e^{i\theta}b)$。若 $b=0$，它为常数；否则最大点满足 $e^{i\theta_*}b=-|b|$，所以

$$
f(\theta_*+\delta)=F-|b|(1-\cos\delta).
$$

取圆周距离不超过 $\pi/J$ 的最近网格点，使用 $|b|\le\|K\|$、$f(\theta_j)\le\|H(\theta_j)\|$ 和 $1-\cos\delta\le\delta^2/2$ 即得两式。这不要求谱范数可微或最大奇异值单重。

[七扇区的完整程序与精确收据](https://gist.github.com/AlyciaBHZ/2e4fbed72b73b8e355523d6635d0e72e/5acc10ea7f064f741eb548dace578dcfef3fbc9f)在每个 $b=0,\ldots,1023$ 和 $j=0,\ldots,7$ 上，对

$$
\left(\frac{23}{1000}\right)^2I
 -H_b(e^{2\pi ij/8})^*H_b(e^{2\pi ij/8})
$$

验证全部七个 LDL 主元严格为正。共 $8192$ 个矩阵、$57344$ 个严格主元，消元包含全部 $21$ 对跨扇区条目。区间尺度为 $10^{40}$，沿用上述 Machin 公式、余弦包围和正分母区间倒数；验收不使用数值特征值。将二次覆盖式用于 $A=D_0+K_b$、$K=K_b$、$J=8$，得到

$$
\kappa_7:=\sup_d\|B_d-B_{d+1}\|
 <\frac{23}{1000}+\frac{181}{7168}\frac{(22/(7\cdot8))^2}{2}
 =\frac{35050969}{1404928000}<\frac1{40}.
$$

这里仍先使用完整双边符号，再正交压缩到原来的 $N$ 个包络格；两个外端点和 $b=M-1$ 的进位均保留。独立的精确运算在 $\mathbb Q(\sqrt2,i)$ 中核对 $11025$ 个直接有限重叠条目，其中 $9800$ 个涉及端点、$1323$ 个涉及进位。这些有限核对支持程序；一般压缩恒等式由上文的推导给出。

有号 Cauchy 核的估计与包络因子维数无关。上文的有限预解式、反射分解及 Hilbert 矩阵界因此适用于七扇区，给出

$$
\begin{aligned} \|G_J-D_J\|&<\varepsilon_7  :=\frac1{40}\left(\frac{44}7+\frac3{1024000}\right)  =\frac{45056021}{286720000}<\frac4{25},\\ \|V_{\mathrm{off}\ p}\|&<\eta_7:=\frac{97}{40},\\ \varepsilon_7/2+\eta_7&=\frac{1435648021}{573440000}. \end{aligned}
$$

第一行对每个 Gamma 前缀及任意有限 Gamma 指标集成立，$D_J$ 必须使用与 $G_J$ 相同的指标。它对有限有号载波集一致，保留正负载波、跨扇区及完整 Gamma 尾部的贡献。算术界仍包含全部 $322$ 个有号项和三个本原修正。独立的精确核对还覆盖 $2205$ 个有限预解式条目、$441$ 个扭曲符号条目和三个有号二次型分解。

令 $\mathcal S_7$ 为全部 $p\ne0$ 的七扇区基向量的闭包。为在整个空间上给出下界，先用 Gamma 增长处理高载波。上文正项对数级数给出

$$
\begin{aligned}
L_{27000}&=\frac{6214780751}{125000000},\\
\tau_0(|p|T)/2-\|V^{pp}\|
 &>\frac{L_{27000}}2-\frac{1269}{50}
 =-\frac{130219249}{250000000},\qquad |p|\ge27000.
\end{aligned}
$$

**完整有限匹配块。** 剩余 $26999$ 个正载波使用完整的 $3584$ 维块。[有限复现程序与完整验收收据](https://gist.github.com/AlyciaBHZ/9e1af59f7ffafa0bc415ed0fdf50b643/7a5e80eb0ece77fc3a29a28e9eb3ee2ed97ff8af)保留全部 $322$ 个有号算术项、$25,625,15625$ 处的修正、每个扇区耦合及两个原端点。平衡扇区集的共轭还覆盖负载波。

沿用上文的相位与权重分母 $2^{25}$ 及系数分母 $D=2^{20}$。两个包络位移、七个目标扇区及 Hermitian 反射给出

$$
\|V^{pp}-Q_p\|\le\delta_7
 :=28\cdot322\left(\frac{200}{2^{25}}+\frac2{2^{20}}\right)
 =\frac{37191}{524288}.
$$

实际细位移模 $1024$ 的余数从不等于 $1023$，故插值与舍入使用同样的两个包络滞后。出现的滞后 $512$ 按原零延拓丢弃。上文有序的 $7\times7$ Toeplitz 平方递推保留两个有限端点修正。用同样的有理弦界包围完整标量行和，可认证其中 $26985$ 个正载波。它们使用 Gamma 下端点 $L_{\min(p,64)}$；对较大的有限载波，单调性允许使用 $L_{64}$。

其余载波为

$$
\mathcal P_4=\{1,2,3,4,5,6,7,8,9,10,11,12,14,18\}.
$$

它们使用各自的 $L_p$ 及更紧的四次幂界。对每个 $p\in\mathcal P_4$，将 $EQ_p^2$ 的实虚分量朝零截断，其中 $E=4096$，得到 Hermitian 整数矩阵 $R_p$。取 $d=3584$，完整条目误差与全行证书给出

$$
\begin{aligned}
\|Q_p^2-R_p/E\|&\le2d/E,\\
\max_i\sum_j|(R_p^2)_{ij}|&\le r_p^2,\\
\|V^{pp}\|&\le\sqrt{\frac{r_p+2d}{E}}+\delta_7\le C_p.
\end{aligned}
$$

验收时将最后的平方根向上取有理包围。例如，$r_1=407160$ 给出 $\|Q_1^2\|\le51791/512$ 及 $\|V^{11}\|\le10620487/1048576$。整数范围检查先于乘法，覆盖每个乘积、累加器与弦界运算。对每个四次幂块，独立的任意精度乘法核对 $245$ 个舍入平方条目及五个四次幂条目，包含内部与边界位置。另在载波 $2,3,64,3890,26999$ 上直接核对五个完整的 $7\times7$ 平方条目。这些抽查支持程序；验收使用每一标量行，而非仅凭抽查。

完整收据逐一验证

$$
\frac{L_{b(p)}}2-C_p>-\frac{130219249}{250000000},
\qquad 1\le p\le26999,
\qquad
b(p)=\begin{cases}p,&p\in\mathcal P_4,\\\min(p,64),&p\notin\mathcal P_4.\end{cases}
$$

这里 $C_p$ 是平方或四次幂证书向上取整的完整算术界。因此，同一个匹配载波下界对每个非零有号载波成立；没有用五扇区的较小压缩推断任何低载波块。

**精确定义域与完整混合下界。** 正的部分 Gamma 型单调收敛，且与相应部分对角型的误差一致有界。因此

$$
\mathcal S_7\cap\operatorname{Dom}\mathfrak g
 =\left\{\sum_{p\ne0}c_p:
   \sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

有限载波和是型核：加权对角尾与有界误差的尾均趋于零，无需以单独的 $L^2$ 收敛替代型收敛。完整交叉预算同时覆盖低高载波之间、正负号之间及扇区之间的耦合。对每个非零 $f\in\mathcal S_7\cap\operatorname{Dom}\mathfrak g$，有

$$
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
 >-\frac{130219249}{250000000}
   -\frac{1435648021}{573440000}
 =-\frac{5419811642457}{1792000000000}
 >-\frac{121}{40}.
$$

最后的严格余量为 $988357543/1792000000000$。这给出七扇区闭包上的完整混合下界，覆盖全部非零有号载波以及完整 Gamma 核和算术核。其余 $1017$ 个相位扇区仍在这个子空间之外。原连续尾的混合下界及带有限秩修正的 $17/2$ Schur 谱隙仍未解决。[Schur 附录](appendix-b-cm-multilevel-schur.md#sec-ou-appb-cm-signed-residual-certificate)已给出系数 $2/17$、余量 $1/10^8$ 的完整残差 Gram 验收；尚缺的是与它配套的连续下界。

## 九扇区边界与完整混合下界

<a id="九扇区边界与高载波下界"></a>

七扇区证书已经控制了一个平衡的相位压缩，但它不能覆盖新增的细格方向。本节把扇区扩展到 $S_9=\{-4,-3,-2,-1,0,1,2,3,4\}$，并把完整的跨扇区、正负载波和有限端点修正保留在同一个预算中。结论仍是手工推导（`ARGUED`），由有理区间与整数程序的独立回执支持，不是 Lean 验证。

继续取 $N=512$、$M=1024$、$m=NM=524288$、$h=10/m$ 和 $T=2\pi/h$。每个 $p\ne0$ 的载波具有独立的九扇区 $N$ 维复包络，记所有这些基向量的闭包为 $\mathcal S_9$。令 $w_s=e^{2\pi i s/M}$，$W=\operatorname{diag}(w_s)$，$D_0=I-W$，并定义

$$
\begin{aligned}
(C_b)_{st}&=\frac1M\sum_{k=0}^{b-1}(w_t/w_s)^k,\\
K_b&=WJ/M-C_bD_0,\\
H_b(z)&=D_0+(1-z)K_b,\qquad |z|=1.
\end{aligned}
$$

这里 $J=\mathbf1\mathbf1^*$，$0\le b<M$。当 $d=aM+b$ 时，双边包络符号满足 $B_d(z)-B_{d+1}(z)=z^aW^bH_b(z)$；它再正交压缩到原来的 $N$ 个包络格，因此两个外端点和 $b=M-1$ 的进位都保留。由于 $C_b$ 是坐标投影的 Fourier 压缩，$0\preceq C_b\preceq I$，从而

$$
\|K_b\|\le 9/M+2\sin(4\pi/M)<239/7168.
$$

完整回执在全部 $1024$ 个余数与八个等角样本上检查

$$
(3/100)^2I-H_b(e^{2\pi i j/8})^*H_b(e^{2\pi i j/8})\quad(0\le j<8)
$$

的九个 LDL 主元。共 $8192$ 个完整矩阵和 $73728$ 个严格正主元；每个九乘九消元保留全部 $36$ 对跨扇区条目。在 $10^{40}$ 的区间尺度上，使用 Machin 公式包围 $\pi$，并在约化到 $|x|<4$ 后使用六十次 Taylor 多项式及 $4^{62}/62!$ 余项包围余弦，并要求每次区间除法的分母下端点严格为正。支持性正弦引理把任意角度与最近的八角网格联系起来，损失为 $\|K_b\|\pi^2/(2\cdot8^2)$，所以

$$
\kappa_9:=\sup_d\|B_d-B_{d+1}\|
 <\frac{9152543}{280985600}<\frac{33}{1000}.
$$

独立的 $\mathbb Q(\sqrt3,i)$ 精确运算还核对了 $26973$ 个有限重叠条目，其中 $23976$ 个含外端点、$2187$ 个含进位；这些核对在 $M=12$ 上验证有限重叠恒等式，不估计 $M=1024$ 的谱。

### 完整 Gamma 与算术跨块预算

上文的有限预解式在九维扇区因子上保持同一形式。若 $0<\rho<1$、$u=1-\rho$、$\beta=\rho^M$，并令 $\mathsf U$ 是原 $N$ 个包络格上的零延拓一步移位，则

$$
\mathcal R_\rho=A_\rho\otimes I_N+\frac{u(1-\beta)}M b_\rho a_\rho^{\mathsf T}\otimes(I_N-\mathsf U)(I_N-\beta\mathsf U)^{-1}.
$$

其中 $(a_\rho)_s=(1-\rho w_s)^{-1}$、$b_\rho=Wa_\rho$、$(A_\rho)_{ss}=(1-w_s)/(1-\rho w_s)$。转置仍不取复共轭，且 $\mathsf U^N=0$ 使逆为有限和；因此两个端点修正没有被周期边界假设抹去。直接由有限边界差，$\mathcal R_\rho=\sum_{d=0}^{m-1}\rho^d(B_d-B_{d+1})$，故 $\|u\mathcal R_\rho\|\le\kappa_9$。

将正负载波配成偶、奇两部分后，完整 Gamma 误差仍可写成有号 Cauchy 算子的反射分解。由 $\|\mathcal L_J\|^2\le2\pi^2/T+3/T^2$，用 $hT=2\pi$、$T>327680$ 和 $25/8<\pi<22/7$，得到 $\varepsilon_9=(33/1000)(44/7+3/1024000)$；算术界则为 $\eta_9=97(33/1000)$。因此，对每个有限 Gamma 指标集和任意有限有号载波集合（对角型使用同一 Gamma 指标集），有

$$
\begin{aligned}
\|G_J-D_J\|&<\varepsilon_9:=\frac{1486848693}{7168000000}<\frac{21}{100},\\
\|V_{\mathrm{off}\ p}\|&<\eta_9:=\frac{3201}{1000},\\
\frac{\varepsilon_9}{2}+\eta_9&=\frac{47376384693}{14336000000}.
\end{aligned}
$$

这些预算保留完整 Gamma 尾、正负载波抵消，以及全整数 Hilbert 对易子中的全部 $322$ 个有号算术项，包括 $25$、$625$、$15625$ 的本原修正。独立的有理预解式回执核对 $3645$ 个有限条目、$729$ 个扭曲符号条目和三个有号二次型分解。定义域由单调的部分 Gamma 型与一致有界的误差共同确定：

$$
\mathcal S_9\cap\operatorname{Dom}\mathfrak g
 =\left\{\sum_{p\ne0}c_p:
   \sum_{p\ne0}\tau_0(|p|T)\|c_p\|^2<\infty\right\}.
$$

有限载波和是型核；这里的加权尾条件不能只以 $L^2$ 收敛替代。

### 最低载波的完整正下界

高载波的 Gamma 增长不能替代最低载波的匹配块证书。对 $p=1$，保留全部九个扇区、$322$ 个带符号算术项及两个有限端点，可得

$$
\begin{aligned} L_1&=\frac{14655530859}{500000000},\\ \|V^{11}\|&\le C_1:=\frac{10916271}{1048576},\\ \frac{L_1}{2}-C_1&=\frac{8693685402357}{2048000000000}. \end{aligned}
$$

这里 $L_1<\tau_0(T)$。它由上文完整 Gamma 正项级数的前 $64$ 项与积分尾界给出：取 $t=327680<T$，尾界为 $\log(1+4t^2/129^2)$。把对数参数写成 $2^e y$、$1\le y<2$，分别用 $2\sum_{k=0}^{11}((y-1)/(y+1))^{2k+1}/(2k+1)$ 下界 $\log y$ 与 $\log2$，再向下舍入至分母 $10^9$；遗漏的对数级数项均为正。

**从完整有限矩阵取得算子范数。** 令 $D=2^{20}$、$W_0=2^{25}$。相位与加权有限重叠系数先舍入至分母 $W_0$，乘积再舍入至分母 $D$，得到 Hermitian 块 Toeplitz 矩阵 $Q$。每个带权项的模小于 $49$，相位与系数舍入各自的模误差小于 $3/W_0$，故单项乘积误差不超过 $200/W_0+2/D$。对全部实际细格位移，整数区间还核对 $d_n\not\equiv1023\pmod{1024}$，所以相邻插值共用两个包络滞后；越过原区间的滞后由零延拓舍去。每行至多有两个滞后、九个目标扇区及两个 Hermitian 方向，因此

$$
\begin{aligned} \|V^{11}-Q\|&\le\delta_9,\\ \delta_9&=36\cdot322\left(\frac{200}{2^{25}}+\frac2{2^{20}}\right)  =\frac{47817}{524288}. \end{aligned}
$$

以下均为复 Euclidean 空间上的算子范数。写 $Q_{ij}=q_{j-i}/D$、$q_{-d}=q_d^*$，其中 $q_d$ 是九乘九 Gaussian 整数矩阵，$0\le i,j<N$。对 $S_{ij}=\sum_{k=0}^{N-1}q_{k-i}q_{j-k}$，直接移动有限求和指标得到

$$
S_{i+1,j+1}-S_{ij}
 =q_{-i-1}q_{j+1}-q_{N-1-i}q_{-(N-1-j)}
 \qquad(0\le i,j<N-1).
$$

两个乘积分别加入左端点和移除右端点，矩阵顺序不交换。它给出完整的 $Q^2=S/D^2$，而非周期符号的替代。取 $E=4096$，将 $EQ^2$ 每个实部、虚部向零截断，得到 Hermitian Gaussian 整数矩阵 $R$。标量条目误差小于 $2/E$；在维数 $4608$ 上，有限 Schur 行列和界给出

$$
\|Q^2-R/E\|\le\frac{2\cdot4608}{E}=\frac94.
$$

完整整数计算覆盖 $R^2$ 的全部 $4608$ 个标量行。令 $x=\max(|\Re z|,|\Im z|)$、$y=\min(|\Re z|,|\Im z|)$，故 $0\le y\le x$。节点 $0,5/12,3/4,1$ 的有理弦仍使用平方根上界 $1,13/12,5/4,99/70$，但可直接由齐次平方差证明：

$$
\begin{aligned}
(10x+2y)^2-100(x^2+y^2)&=8y(5x-12y),\\
(7x+4y)^2-64(x^2+y^2)&=(12y-5x)(3x-4y),\\
(53x+46y)^2-4900(x^2+y^2)&=(4y-3x)(697x-696y).
\end{aligned}
$$

在第一段 $12y\le5x$、第二段 $5x\le12y$ 且 $4y\le3x$、第三段 $3x\le4y$ 上，右侧对应因子均非负；第三段还用 $697x-696y=x+696(x-y)\ge0$。左侧线性式也非负，故分别除以 $5,4,35$ 后都至少为 $2|z|$。这包括 $x=y=0$，不需引入比值或除零分支。整数实现的向上取整为 $2x+\lfloor(2y+4)/5\rfloor$、$\lfloor(7x+4y+3)/4\rfloor$、$\lfloor(53x+46y+34)/35\rfloor$，与下文的 $\chi(x,y)$ 完全相同。

逐行向上取整后，绝对行和的两倍最大值不超过 $B=364595699334$，且 $2\cdot426963^2<B\le2\cdot426964^2$。Hermitian 对称也控制列和，且 Hermitian 矩阵的 Euclidean 算子范数满足 $\|A\|^2=\|A^2\|$，因此

$$
\begin{aligned}
\|R\|&\le426964,\\
\|Q^2\|&\le\frac{426964+9216}{4096}=\frac{109045}{1024},\\
\|Q\|&\le\frac{10820637}{1048576},\\
\|V^{11}\|&\le\frac{10820637}{1048576}+\delta_9=C_1.
\end{aligned}
$$

最后的平方根按整数不等式向上舍入。原程序在乘法前检查整数溢出界；任意精度整数独立核对 $405$ 个首次平方条目及五个第四次幂条目，完整行和证书仍由全矩阵计算提供。复现源码、摘要与原始验收回执见[最低载波的完整整数证书](https://gist.github.com/AlyciaBHZ/a8f46b858663cc6923bfab231559fab9/871fdc12cacb4d0d0e603aca048fb6257205ec4c)。这是一项手工数学与整数证书结果，不是 Lean 验证。

复共轭把 $(s,1)$ 送到 $(-s,-1)$，保持平衡扇区集以及两种完整型，故同一界覆盖 $p=-1$。记仅含这两个载波的子空间为 $\mathcal S_{9,\pm1}$；它是有限维的，包含于完整 Gamma 型的定义域。扣除已建立的完整跨扇区与正负载波预算后，每个非零 $f\in\mathcal S_{9,\pm1}$ 满足

$$
\begin{aligned}
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
 &>\frac{8693685402357}{2048000000000}
  -\frac{47376384693}{14336000000}\\
 &=\frac{13479413123499}{14336000000000}>\frac9{10}.
\end{aligned}
$$

这个正下界只覆盖最低的两个有号载波。为得到完整九扇区下界，还要逐个认证其余 $60998$ 个正匹配块，并保留它们与所有其他载波的耦合；下面将这些块与高载波界合并。

### 全部载波的匹配块与完整混合下界

<a id="高载波结果与未解决的低载波块"></a>

最低载波的计算展示了完整有限论证。更高载波能用 Gamma 增长支付更多算术代价。在 $p=61000$ 处，正项 Gamma 首部和对数尾给出

$$
L_{61000}=\frac{12837080001}{250000000},\qquad
\frac{L_{61000}}2-\frac{1269}{50}
=\frac{147080001}{500000000}.
$$

由于 $\tau_0$ 递增且 $\|V_{10}\|<1269/50$，这是每个 $|p|\ge61000$ 的严格匹配块下界。其余 $60999$ 个正块使用各自完整的 $4608$ 维证书；七扇区压缩不能替代它们。[复算源码](https://gist.github.com/AlyciaBHZ/a8f46b858663cc6923bfab231559fab9/871fdc12cacb4d0d0e603aca048fb6257205ec4c)保留全部 $322$ 个有号项，以及两个保持乘积次序的有限端点修正。

**完整有限匹配块。** 沿用最低载波的相位与权重分母 $2^{25}$、系数分母 $D=2^{20}$ 和误差 $\delta_9=47817/524288$。对每个 $2\le p\le60999$，完整 Toeplitz 平方递推给出全部标量行和。若两倍最大标量行和的整数上界为 $u_p$，则最小整数 $r_p$（满足 $2r_p^2\ge u_p$）给出

$$
\|V^{pp}\|\le C_p^{(2)}:=r_p/D+\delta_9.
$$

这些平方行和界足以处理 $60915$ 个载波。其余块连同已建立的最低载波，恰为

$$
\mathcal P_4=\{1,\ldots,71,74,75,78,79,81,82,84,85,92,96,101,125,127\}.
$$

对 $p\in\mathcal P_4$，把 $E_pQ_p^2$ 的各分量向零截断，得到 Hermitian 整数矩阵 $R_p$；其中 $E_1=4096$，其余取 $E_p=512$。令 $d=4608$。$R_p^2$ 的每个标量行都参与向上舍入的整数证书 $\max_i\sum_j|(R_p^2)_{ij}|\le\rho_p^2$。因此，Hermitian 矩阵的欧氏算子范数恒等式给出

$$
\|Q_p^2-R_p/E_p\|\le2d/E_p,\qquad
\|V^{pp}\|\le\sqrt{\frac{\rho_p+2d}{E_p}}+\delta_9\le C_p^{(4)}.
$$

将最后的平方根在分母 $D$ 上向上舍入，再加 $\delta_9$，定义 $C_p^{(4)}$。在 $\mathcal P_4$ 上取 $C_p=C_p^{(4)}$，其余载波取 $C_p=C_p^{(2)}$。乘法、端点更新及行和累加前均检查整数范围。每个细化块还独立直接相乘核对 $405$ 个舍入平方条目及五个四次幂条目，覆盖内部与边界位置；另直接核对五个完整 $9\times9$ 平方条目，使用载波 $2,3,1024,3890,60999$。这些样本用于核对程序；范数验收使用全部 $4608$ 个标量行。

[完整有限验收回执](https://gist.github.com/AlyciaBHZ/4e92e70961499061698dae7666da0683/d3429dfe76dcf837fa65cb7169cf43beea93858e)逐个核验所有载波：

$$
\begin{aligned}
\frac{L_{b(p)}}2-C_p&>\frac{147080001}{500000000},
 &&1\le p\le60999,\\
b(p)&=\begin{cases}p,&p\in\mathcal P_4,\\\min(p,1024),&p\notin\mathcal P_4.\end{cases}
\end{aligned}
$$

下端点 $L_p$ 使用上文已定义的正项有理对数展开；单调性允许在更大的未细化载波上复用 $L_{1024}$。共轭把 $(s,p)$ 送到 $(-s,-p)$ 并保持两个型，因此平衡扇区集把全部正块证书传给其负块伙伴。

**闭子空间上的结论。** 上述 Gamma 与算术跨块估计都正比于边界上界。保留证书给出的较紧数值 $\kappa_9^*=9152543/280985600$，完整跨块损失严格小于

$$
\ell_9^*:=\kappa_9^*\left(97+\frac{22}{7}+\frac3{2048000}\right)
=\frac{13139830245067403}{4028209561600000}.
$$

每个匹配块现在具有同一严格下界。只扣除一次 $\ell_9^*$，其中包括低、高载波之间的跨块项。先在有限载波和上，再推广到其精确 Gamma 型闭包：每个非零 $f\in\mathcal S_9\cap\operatorname{Dom}\mathfrak g$ 满足

$$
\begin{aligned}
\frac{\mathfrak g(f)/2+\langle f,V_{10}f\rangle}{\|f\|^2}
&>\frac{147080001}{500000000}-\ell_9^*\\
&=-\frac{7471807570231704923}{2517630976000000000}>-3>-\frac{121}{40}.
\end{aligned}
$$

相对于 $-3$ 的严格余量为 $81085357768295077/2517630976000000000$。上文的加权载波条件和一致有界的完整跨块误差保证型收敛。任意非零向量至少有一个非零载波分量，其对角余量严格为正，故闭包上的不等式仍严格成立。结论覆盖九扇区闭包内全部非零有号载波，已不限于高载波部分。

其余 $1015$ 个相位扇区仍在这个子空间之外。完整连续尾及带有限秩修正的 $17/2$ Schur 谱隙尚未解决。[Schur 附录](appendix-b-cm-multilevel-schur.md#sec-ou-appb-cm-signed-residual-certificate)已给出系数 $2/17$、余量 $1/10^8$ 的完整残差 Gram 验收；尚缺的是与它配套的连续下界。边界及完整跨块估计的来源见[九扇区证书](https://gist.github.com/AlyciaBHZ/35baf77c2bd86dc0cd515ccfd97c82bc/eaa4e27725f6cfad4273bae648995a37f76b5c96)。

## 十一扇区边界与高载波定义域 {#sec-ou-appb-cm-eleven-sector-boundary}

十一扇区同时加入两侧各一个相位方向，必须重新控制完整边界和扩大后的匹配块。[十一扇区专题](appendix-b-cm-eleven-sector.md)把边界、整数范数证书和混合下界连成完整论证；[原始端点表](appendix-b-cm-endpoints.md)保留逐块证据。

### 完整边界符号

完整边界的区间证书保留所有扇区耦合、两端零延拓和进位余数，见[边界符号](appendix-b-cm-eleven-sector.md#sec-ou-appb-cm-eleven-symbol)。

### 完整跨块预算与高载波下界

保留载波符号抵消的 Gamma 比较给出完整跨块预算，并由 Gamma 增长控制高载波，见[跨块预算与形式定义域](appendix-b-cm-eleven-sector.md#sec-ou-appb-cm-eleven-crossings)。

### 最低载波的完整下界

最低载波须使用扩大后的整数范数证书；逐块下界再扣除一次共同跨块预算，见[最低载波](appendix-b-cm-eleven-sector.md#sec-ou-appb-cm-eleven-low-carriers)及[载波带混合下界](appendix-b-cm-eleven-sector.md#sec-ou-appb-cm-eleven-mixed-floors)。
