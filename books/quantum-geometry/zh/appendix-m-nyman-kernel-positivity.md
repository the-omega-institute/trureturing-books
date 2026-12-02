# M.7 Nyman 共享核正性与精确误差能量 {#sec-appm-nyman-kernel-positivity}

[空间证书](appendix-m-nyman-spatial-certificates.md)用区间多面体或分板迹界控制共享误差。本节先在固定锚点中点下求精确最坏能量，再在七函数与八函数空间构造有理锚点。对 $K=4,5,6,7$ 的逆 Gram 核比较分别覆盖每个 Gram 截止。六函数与八函数情形中的负单项式系数引出 Bernstein 基底；八函数情形通过有限 Bernstein 证书与逆序控制每个截止上的实际方向，无需先证明一致的核正性定理。

沿用空间证书在 $J=1$ 的非负多项式宽度 $D=(B^+-B^-)/2$、余数多项式 $V$ 与 Gram 逆矩阵 $\mathsf J_M$。记 $P_p(x)=1+x+\cdots+x^{p-1}$。本节是**手工推导，未另经 Lean 核验**；不使用 RH、狄利克雷 GRH 或零点单重性。

## M.7.1 三维误差与所有 Gram 截断 {#sec-appm-nyman-k4-kernel}

**四次余数核的最坏能量可精确求出（手工推导）。** 先求首个 Gram 截断处的精确最坏能量，再在下文推广到所有截断点。取 $J=1$，保留空间证书的多项式 $D$，写成

$$
\begin{aligned}
g(x)&=(1-x+x^2)(1-x^2+x^4),&
V(x)&=g(x)Q(x),\\
Q(x)&=\begin{pmatrix}
(1+x^2)(1+x+x^2)/2\\
(1+2x)(1+x)(1+x^2)/3\\
(1+2x+3x^2)(1+x+x^2)/4
\end{pmatrix},\\
\mathcal C_D&=\left\{\int_0^1D(x)V(x)\xi(x)\,dx:
                  \xi:[0,1]\to\mathbb R\text{ measurable},\ |\xi|\le1\right\},&
b_D&=\int_0^1D(x)V(x)\,dx.
\end{aligned}
$$

$g$ 的两个因子在 $[0,1]$ 上均至少为 $3/4$，故 $g>0$。因此，任意方向 $n$ 的支撑值为 $\int_0^1Dg|n^{\top}Q|\,dx$：取 $\xi=\operatorname{sgn}(n^{\top}Q)$ 即可达到。符号变化由次数至多为四的多项式控制。对实际逆矩阵 $\mathsf J_4$，另一个正性使求根也可以省去。

令 $a(x)=(1,x,x^2,x^3,x^4)^{\top}$，以 $Q(x)=Ua(x)$ 定义有理系数矩阵 $U$。直接相乘得到

$$
C:=U^{\top}\mathsf J_4U
 =\frac19\begin{pmatrix}
18&18&18&6&12\\
18&72&72&78&48\\
18&72&180&150&84\\
6&78&150&146&76\\
12&48&84&76&44
\end{pmatrix}.
$$

每个条目都为正。对 $e\in\mathcal C_D$，令 $\mu_i=\int_0^1Dg x^i\xi\,dx$、$\tau_i=\int_0^1Dg x^i\,dx$，其中 $0\le i\le4$。则 $e=U\mu$、$b_D=U\tau$，且 $|\mu_i|\le\tau_i$。逐项正性给出

$$
\begin{aligned}
e^{\top}\mathsf J_4e
 &=\sum_{i,j=0}^4C_{ij}\mu_i\mu_j
 \le\sum_{i,j=0}^4C_{ij}\tau_i\tau_j
 =b_D^{\top}\mathsf J_4b_D,\\
\max_{e\in\mathcal C_D}e^{\top}\mathsf J_4e
 &=b_D^{\top}\mathsf J_4b_D
 =:\mathcal K_D.
\end{aligned}
$$

取 $\xi\equiv1$ 或 $\xi\equiv-1$ 即达到此界。这求出了共享误差集合上的最大值，而不仅是矩阵上界；真实核误差只是该集合中的一个成员。对每组固定的 $N,L$，五个矩与 $\mathcal K_D$ 都是有理数。这一步计算用到了实际的 $M=4$ 逆矩阵；半正定本身并不蕴含逐项为正。

对前述 $N=L=0$ 例，精确积分给出

$$
\begin{aligned}
b_D&=\left(\frac{1670604911}{11174042880},
           \frac{700643407}{4190266080},
           \frac{1224383071}{7449361920}\right)^{\top},\\
\mathcal K_D
 &=\frac{17674711289416249763}{70233319284794265600}
 <\frac{13}{50}<\mathcal H_4<\mathcal E_4^{\mathrm{Lap}}.
\end{aligned}
$$

这里 $\mathcal H_4$ 采用空间证书的四个区间及分配量。共享集合的精确最大值约为 $0.25165707$，保留小数点后八位。这在完全相同的锚点中点下改进了证书，并未求出真实锚点误差。

**每个 Gram 截断处都由同一常符号达到最坏能量（手工推导）。** 半正定序控制能量，却不保留单个非对角条目的大小关系。为推广精确等式，令 $C_M=U^{\top}\mathsf J_MU$，指标为 $0\le i,j\le4$。对整数 $4\le s\le M\le t$，定义

$$
\begin{aligned}
p_i(s,t)&=(C_s)_{ii}-(C_t)_{ii},&
\ell(s,t)&=\min_{i,j}\left\{(C_t)_{ij}
                          -\frac{p_i(s,t)+p_j(s,t)}2\right\},\\
(C_M)_{ij}&\ge\ell(s,t).
\end{aligned}
$$

事实上，$0\preceq C_M-C_t\preceq C_s-C_t$。对半正定矩阵 $E$，有 $|E_{ij}|\le\sqrt{E_{ii}E_{jj}}\le(E_{ii}+E_{jj})/2$。此处其对角条目至多为 $p_i(s,t)$，因而得到所述下界，无须假设逐项单调。

再用一个有限矩阵覆盖全部更大的截断点。M.6.3 的 Gram 尾界给出 $0\preceq A-A_T\preceq(B/T)I$，其中 $B=181/144$。令

$$
\begin{aligned}
L_T&=(A_T+(B/T)I)^{-1},&
p_i^{\mathrm{tail}}&=\bigl[U^{\top}(\mathsf J_T-L_T)U\bigr]_{ii},\\
\ell_T^{\mathrm{tail}}
 &=\min_{i,j}\left\{(C_T)_{ij}
                    -\frac{p_i^{\mathrm{tail}}+p_j^{\mathrm{tail}}}2\right\}.
\end{aligned}
$$

对 $M\ge T$，有 $L_T\preceq\mathsf J_M\preceq\mathsf J_T$。对 $U^{\top}(\mathsf J_T-\mathsf J_M)U$ 应用同一条目界，即得 $(C_M)_{ij}\ge\ell_T^{\mathrm{tail}}$。下表所需的矩阵均为有理矩阵：先形成 $A_m=\sum_{1\le j<m}v_jv_j^{\top}/[j(j+1)]$，求其三阶逆矩阵，再计算上述最小值。末列给出有理数下界，并非小数估计。

| 覆盖的截断点 | 所计算的量 | 下界 |
| --- | --- | --- |
| $M=4$ | $\min_{i,j}(C_4)_{ij}$ | $666/1000$ |
| $M=5$ | $\min_{i,j}(C_5)_{ij}$ | $660/1000$ |
| $M=6$ | $\min_{i,j}(C_6)_{ij}$ | $596/1000$ |
| $M=7$ | $\min_{i,j}(C_7)_{ij}$ | $756/1000$ |
| $8\le M\le12$ | $\ell(8,12)$ | $187/1000$ |
| $12\le M\le24$ | $\ell(12,24)$ | $202/1000$ |
| $24\le M\le48$ | $\ell(24,48)$ | $381/1000$ |
| $48\le M\le96$ | $\ell(48,96)$ | $468/1000$ |
| $96\le M\le192$ | $\ell(96,192)$ | $510/1000$ |
| $M\ge192$ | $\ell_{192}^{\mathrm{tail}}$ | $116/1000$ |

因此，对每个整数 $M\ge4$，$C_M$ 的每个条目都大于 $1/10$。重复上述非负矩论证，对每个固定的非负多项式宽度 $D$ 得到

$$
\mathcal K_{D,M}:=\max_{e\in\mathcal C_D}e^{\top}\mathsf J_Me
                =b_D^{\top}\mathsf J_Mb_D\qquad(M\ge4).
$$

两种常符号仍达到最大值，包括退化情形 $D=0$。准备好 $b_D$ 后，每次 Gram 更新只需求一个有理二次型。对上面相同的 $N=L=0$ 中点，精确有理代入给出 $19/100<\mathcal K_{D,192}<1/5<1/4<\mathcal K_{D,4}$；新值约为 $0.19517067$，四舍五入至小数点后八位。这个下降针对已认证的共享误差集合，并非未知的真实误差。

## M.7.2 四维误差的系数正性 {#sec-appm-nyman-k5-kernel}

**四维误差在每个截断都由常号达到最大值（手工推导）。** 增加第五个 Nyman 函数后，误差空间变成四维，余数周期从 $12$ 升到 $60$。先算出首个格拉姆截断的精确最大值，再用一致正性覆盖所有后续截断。为与上文的三维矩阵区分，定义

$$
\begin{aligned}
v_j^{(5)}&=\left(\frac{j\bmod k}{k}\right)_{k=2}^5,&
A_M^{(5)}&=\sum_{j=1}^{M-1}\frac{v_j^{(5)}(v_j^{(5)})^{\top}}{j(j+1)},&
\mathsf J_M^{(5)}&=(A_M^{(5)})^{-1}\quad(M\ge5),\\
V_5(x)&=\sum_{j=1}^{60}v_j^{(5)}x^{j-1},&
S(x)&=P_3(x)P_4(x)P_5(x),&
g_5(x)&=\frac{P_{60}(x)}{S(x)}.
\end{aligned}
$$

因为 $P_3,P_4,P_5$ 两两互素且都整除 $P_{60}$，$g_5$ 是多项式；在 $[0,1]$ 上分子与分母都为正，故 $g_5>0$。每个坐标满足 $V_{5,k}=R_kP_{60}/P_k$，其中 $R_k(x)=\sum_{r=1}^{k-1}rx^{r-1}/k$。因此共同因子消去后，最高次数只有八次：

$$
\begin{aligned}
V_5(x)&=g_5(x)U_5a_8(x),&
a_8(x)&=(1,x,\ldots,x^8)^{\top},\\
U_5&=\operatorname{diag}(1/2,1/3,1/4,1/5)
\begin{pmatrix}
1&2&4&5&6&5&4&2&1\\
1&4&7&10&12&11&8&5&2\\
1&4&10&15&18&17&14&8&3\\
1&4&10&19&25&26&20&11&4
\end{pmatrix},\\
\mathsf J_5^{(5)}&=\frac1{18}
\begin{pmatrix}
252&-36&-180&15\\
-36&360&-144&-150\\
-180&-144&720&-390\\
15&-150&-390&625
\end{pmatrix}.
\end{aligned}
$$

最后一个矩阵直接乘以定义中的四项格拉姆和即得单位矩阵。令 $C_5=U_5^{\top}\mathsf J_5^{(5)}U_5$。逐行最小值给出一个有限有理正性证书：

$$
\left(\min_{0\le j\le8}(C_5)_{ij}\right)_{i=0}^8
 =\frac1{18}(21,72,108,108,123,81,54,27,21)^{\top}.
$$

特别地，每项至少为 $7/6$，从而 $V_5(x)^{\top}\mathsf J_5^{(5)}V_5(y)>0$ 对所有 $x,y\in[0,1]$ 成立。这依赖实际逆矩阵及其系数，不能只由半正定性推出。

现在允许任意非负可积宽度 $D$，并定义

$$
\begin{aligned}
\mathcal C_D^{(5)}&=\left\{\int_0^1D(x)V_5(x)\xi(x)\,dx:
                 \xi\text{ measurable},\ |\xi|\le1\right\},&
b_D^{(5)}&=\int_0^1D(x)V_5(x)\,dx,\\
\mu_i&=\int_0^1Dg_5x^i\xi\,dx,&
\tau_i&=\int_0^1Dg_5x^i\,dx\quad(0\le i\le8).
\end{aligned}
$$

与三维情形一样，$e=U_5\mu$、$b_D^{(5)}=U_5\tau$ 且 $|\mu_i|\le\tau_i$。于是

$$
e^{\top}\mathsf J_5^{(5)}e
 \le\sum_{i,j=0}^8(C_5)_{ij}\tau_i\tau_j
 =(b_D^{(5)})^{\top}\mathsf J_5^{(5)}b_D^{(5)},\qquad
\max_{e\in\mathcal C_D^{(5)}}e^{\top}\mathsf J_5^{(5)}e
 =(b_D^{(5)})^{\top}\mathsf J_5^{(5)}b_D^{(5)}.
$$

常号 $\xi\equiv\pm1$ 达到等号。若 $D$ 不几乎处处为零，每个求和差项都非负，等号特别迫使 $|\mu_0|=\tau_0$。因为 $g_5>0$，这又迫使 $\xi$ 在测度 $D(x)\,dx$ 下几乎处处为同一个符号；因此最大化向量恰为 $\pm b_D^{(5)}$。

把上文的拉普拉斯端点改用 $p=60$，取 $D=(\mathcal U_NH_{60,L}^+-\mathcal L_NH_{60,L}^-)/2$，就得到有理多项式宽度及有理最大值。实际锚点及同一端点中点满足

$$
q^{(5)}=\int_0^1V_5\frac{K}{P_{60}}\,dx,\qquad
\widehat q^{(5)}=\frac12\int_0^1V_5
 (\mathcal U_NH_{60,L}^++\mathcal L_NH_{60,L}^-)\,dx,\qquad
q^{(5)}-\widehat q^{(5)}\in\mathcal C_D^{(5)}.
$$

最粗的 $N=L=0$ 情形已有完全显式的检验：

$$
\begin{aligned}
D_0(x)&=\frac{60-2x-\sum_{r=2}^{59}x^r}{240},\\
b_{D_0}^{(5)}&=\frac1{240}\sum_{j=1}^{60}v_j^{(5)}
 \left(\frac{60}{j}-\frac2{j+1}-\sum_{r=2}^{59}\frac1{j+r}\right),\\
\frac{447}{500}&<(b_{D_0}^{(5)})^{\top}\mathsf J_5^{(5)}b_{D_0}^{(5)}
 <\frac{179}{200}.
\end{aligned}
$$

其精确有理值约为 $0.89474832$，保留小数点后八位。这个最大值针对整个共享集合；真实核误差只是其中一个成员。下面进一步证明每个后续截断都有同样形式的精确最大值。

**四维系数在全部截断处一致为正（手工推导）。** 首截断计算还能升级成每次更新都精确的证书。令

$$
\begin{aligned}
C_M^{(5)}&=U_5^{\top}\mathsf J_M^{(5)}U_5,&
B_5&=\sum_{k=2}^5\left(\frac{k-1}{k}\right)^2=\frac{6829}{3600},\\
A^{(5)}&=\sum_{j=1}^{\infty}\frac{v_j^{(5)}(v_j^{(5)})^{\top}}{j(j+1)},&
0&\preceq A^{(5)}-A_T^{(5)}\preceq\frac{B_5}{T}I.
\end{aligned}
$$

尾界来自 $\lVert v_j^{(5)}\rVert_2^2\le B_5$ 及 $\sum_{j\ge T}1/[j(j+1)]=1/T$。$A_5^{(5)}$ 正定，因为前四个余数向量线性无关；以后添加的都是半正定项。在前面端点定义 $p_i(s,t),\ell(s,t),L_T,\ell_T^{\mathrm{tail}}$ 中，分别代入 $U_5,A_M^{(5)},\mathsf J_M^{(5)},B_5$，并把指标改为 $0\le i,j\le8$；所得下界记为 $\ell_5(s,t)$ 与 $\ell_5^{\mathrm{tail}}(T)$。同一个半正定夹逼证明逐项下界，完全不要求系数随截断单调。

| 覆盖的截断 | 计算量 | 严格下界 |
| --- | --- | --- |
| $5\le M\le15$ | $\min_{5\le m\le15}\min_{i,j}(C_m^{(5)})_{ij}$ | $1048/1000$ |
| $16\le M\le24$ | $\ell_5(16,24)$ | $435/1000$ |
| $24\le M\le48$ | $\ell_5(24,48)$ | $242/1000$ |
| $48\le M\le96$ | $\ell_5(48,96)$ | $965/1000$ |
| $96\le M\le192$ | $\ell_5(96,192)$ | $982/1000$ |
| $192\le M\le384$ | $\ell_5(192,384)$ | $991/1000$ |
| $M\ge384$ | $\ell_5^{\mathrm{tail}}(384)$ | $551/1000$ |

每行只需定义中的有限有理格拉姆和、四阶逆矩阵及九阶系数矩阵；最后一行对 $A_{384}^{(5)}+(B_5/384)I$ 求逆。因而这张有限表覆盖所有整数 $M\ge5$，并给出 $(C_M^{(5)})_{ij}>1/5$。由于 $g_5>0$ 且 $a_8$ 的坐标非负，实际核也在整个 $[0,1]^2$ 上严格为正。

于是对每个固定的非负可积宽度 $D$，前面的非负矩论证及等号条件在每个截断都成立：

$$
\begin{aligned}
\mathcal K_{D,M}^{(5)}
 &:=\max_{e\in\mathcal C_D^{(5)}}e^{\top}\mathsf J_M^{(5)}e
   =(b_D^{(5)})^{\top}\mathsf J_M^{(5)}b_D^{(5)}\quad(M\ge5),\\
\mathcal K_{D,M}^{(5)}
 &\downarrow(b_D^{(5)})^{\top}(A^{(5)})^{-1}b_D^{(5)}.
\end{aligned}
$$

若 $D$ 不几乎处处为零，最大化向量仍恰为 $\pm b_D^{(5)}$；$D=0$ 时集合退化为零向量。极限也由同样两个向量达到：逆矩阵连续收敛，故可对每个固定误差取极限，并用常号取得界。预备好 $b_D^{(5)}$ 后，每次格拉姆更新只需求一个有理二次型。对同一个 $D_0$ 和中点，精确代入给出

$$
\frac7{10}<\mathcal K_{D_0,384}^{(5)}<\frac{701}{1000}
 <\frac{447}{500}<\mathcal K_{D_0,5}^{(5)}.
$$

新最大值约为 $0.70016145$，保留小数点后八位。单调性始终固定同一个宽度与中点；提高精度后仍须重新计算中点与求解能量。这是共享误差集合的手工精确最大化，不是实际锚误差的测量，也不是独立的 RH 证明。空间证书的 $31$ 次与 $38$ 次比较表仍只用于 $K=4$。

## M.7.3 负系数与五维正核 {#sec-appm-nyman-k6-kernel}

增加第六个 Nyman 函数后，余数周期仍为 $60$，但误差空间升到五维。幂基下的逐系数正性确实失败；先在首个截断直接控制负项，再换到非负的 Bernstein 基，便能统一控制全部截断的核。所有结论仍是**手工推导，未另经 Lean 核验**。

$$
\begin{aligned}
v_j^{(6)}&=\left(\frac{j\bmod k}{k}\right)_{k=2}^6,&
A_M^{(6)}&=\sum_{j=1}^{M-1}\frac{v_j^{(6)}(v_j^{(6)})^{\top}}{j(j+1)},&
\mathsf J_M^{(6)}&=(A_M^{(6)})^{-1}\quad(M\ge6),\\
V_6(x)&=\sum_{j=1}^{60}v_j^{(6)}x^{j-1},&
S_6(x)&=P_3(x)P_4(x)P_5(x)(1-x+x^2),&
g_6(x)&=\frac{P_{60}(x)}{S_6(x)}.
\end{aligned}
$$

多项式 $S_6$ 是 $P_2,\ldots,P_6$ 的最小公倍式，故 $g_6$ 是多项式；在 $[0,1]$ 上分子、分母均为正，故 $g_6>0$。令 $R_k(x)=\sum_{r=1}^{k-1}rx^{r-1}/k$，并按下式定义五行十一列的有理矩阵 $U_6$：

$$
\begin{aligned}
Q_{6,k}(x)&=R_k(x)\frac{S_6(x)}{P_k(x)}\quad(2\le k\le6),&
Q_6(x)&=U_6a_{10}(x),&
a_{10}(x)&=(1,x,\ldots,x^{10})^{\top},\\
V_6(x)&=g_6(x)Q_6(x),&
\mathsf J_6^{(6)}&=\frac1{25}\begin{pmatrix}
350&-50&-250&100&-95\\
-50&500&-200&50&-310\\
-250&-200&1000&-550&10\\
100&50&-550&1300&-835\\
-95&-310&10&-835&1382
\end{pmatrix}.
\end{aligned}
$$

五项 Gram 和与所示逆矩阵相乘得到单位矩阵。记 $C_6=U_6^{\top}\mathsf J_6^{(6)}U_6$，指标从 $0$ 到 $10$。直接有理乘法给出首行和其余十行在内部子块上的最小值：

$$
\begin{aligned}
(C_6)_{0,*}&=\frac15(10,10,20,20,20,7,4,-2,2,-4,3),\\
\left(\min_{1\le j\le10}(C_6)_{ij}\right)_{i=1}^{10}
 &=\frac15(18,50,80,80,82,64,58,32,26,18)^{\top}.
\end{aligned}
$$

因此仅有 $(0,7),(7,0),(0,9),(9,0)$ 四处为负，值分别为 $-2/5,-2/5,-4/5,-4/5$。对 $0\le z\le1$，有 $z^7,z^9\le z$，所以首行的一次项就能控制这两项。其余项均非负，得到尖锐的归一化下界：

$$
\begin{aligned}
2z-\frac25z^7-\frac45z^9&\ge\frac45z,\\
Q_6(x)^{\top}\mathsf J_6^{(6)}Q_6(y)&\ge2+\frac45(x+y)\ge2
 \quad(0\le x,y\le1),\\
\kappa_6(x,y):=V_6(x)^{\top}\mathsf J_6^{(6)}V_6(y)
 &\ge2g_6(x)g_6(y)>0.
\end{aligned}
$$

第二行在 $x=y=0$ 取到 $2$。负系数因而不是核负性的反例。要推广到每个 $M\ge6$，不能假设逆矩阵序保持各个系数的大小；改用在区间上非负且总和为一的基：

$$
\begin{aligned}
\beta_i(x)&=\binom{10}{i}x^i(1-x)^{10-i},&
\beta(x)&=(\beta_0(x),\ldots,\beta_{10}(x))^{\top},\\
R_{ki}&=\begin{cases}\binom{i}{k}/\binom{10}{k},&k\le i,\\0,&k>i,\end{cases}&
a_{10}(x)&=R\beta(x),\\
Z_6&=U_6R,&
H_M&=Z_6^{\top}\mathsf J_M^{(6)}Z_6,\\
Q_6(x)^{\top}\mathsf J_M^{(6)}Q_6(y)
 &=\beta(x)^{\top}H_M\beta(y),&
\sum_{i=0}^{10}\beta_i(x)&=1.
\end{aligned}
$$

基变换来自恒等式 $x^k=\sum_{i=k}^{10}\binom{i}{k}\beta_i(x)/\binom{10}{k}$。因此，只要所有 Bernstein 系数 $(H_M)_{ij}$ 都大于 $3/2$，整个归一化核就大于 $3/2$。

有限个有理矩阵足以证明这一点。令

$$
\begin{aligned}
A^{(6)}&=\sum_{j=1}^{\infty}\frac{v_j^{(6)}(v_j^{(6)})^{\top}}{j(j+1)},&
B_6&=\sum_{k=2}^6\left(\frac{k-1}{k}\right)^2=\frac{9329}{3600},\\
0&\preceq A^{(6)}-A_T^{(6)}\preceq\frac{B_6}{T}I,&
L_T&=\left(A_T^{(6)}+\frac{B_6}{T}I\right)^{-1}.
\end{aligned}
$$

尾界由 $\lVert v_j^{(6)}\rVert_2^2\le B_6$ 和伸缩和 $\sum_{j\ge T}1/[j(j+1)]=1/T$ 给出。首个 Gram 矩阵半正定，而所示逆矩阵证明它可逆，故 $A_6^{(6)}$ 及所有后续 Gram 矩阵正定。对任意半正定夹逼 $X\preceq H_M\preceq Y$，置

$$
\begin{aligned}
d_i&=Y_{ii}-X_{ii},&
\alpha(X,Y)&=\min_{i,j}\left(Y_{ij}-\frac32\right),\\
\delta(X,Y)&=\min_{i,j}\left[\left(Y_{ij}-\frac32\right)^2-d_id_j\right],&
(H_M)_{ij}&\ge Y_{ij}-\sqrt{d_id_j}.
\end{aligned}
$$

最后一式对 $E=Y-H_M$ 使用 $0\preceq E\preceq Y-X$ 及 $|E_{ij}|^2\le E_{ii}E_{jj}\le d_id_j$。于是 $\alpha>0$、$\delta>0$ 就能仅以有理不等式证明每个系数大于 $3/2$。逆矩阵序给出下表中的夹逼；直接有理运算给出右两列：

| 覆盖的截断 | 下端 $X$ | 上端 $Y$ | $\alpha\ge$ | $\delta>$ |
| --- | --- | --- | --- | --- |
| $6\le M\le16$ | $H_{16}$ | $H_6$ | $1/2$ | $11/50$ |
| $16\le M\le192$ | $H_{192}$ | $H_{16}$ | $7/20$ | $3/25$ |
| $M\ge192$ | $Z_6^{\top}L_{192}Z_6$ | $H_{192}$ | $3/10$ | $9/250$ |

表中只需计算 $A_6^{(6)},A_{16}^{(6)},A_{192}^{(6)}$ 及 $A_{192}^{(6)}+(B_6/192)I$ 的四个五阶有理逆矩阵，再逐项比较三个十一阶系数矩阵对。平方前同时核对正号，因而没有把负数平方后误判为正下界。三个区间覆盖全部整数 $M\ge6$，得到

$$
\begin{aligned}
(H_M)_{ij}&>\frac32\quad(0\le i,j\le10),\\
\kappa_M(x,y)&:=V_6(x)^{\top}\mathsf J_M^{(6)}V_6(y)
 >\frac32g_6(x)g_6(y)>0
 \quad(M\ge6,\ 0\le x,y\le1).
\end{aligned}
$$

这个统一下界不声称尖锐。对任意固定的非负可积宽度 $D$，定义共享集合与常号向量，并用双重积分比较每个截断的能量：

$$
\begin{aligned}
\mathcal C_D^{(6)}&=\left\{\int_0^1DV_6\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\right\},&
b_D^{(6)}&=\int_0^1DV_6\,dx,\\
(b_D^{(6)})^{\top}\mathsf J_M^{(6)}b_D^{(6)}-e^{\top}\mathsf J_M^{(6)}e
 &=\int_0^1\!\int_0^1D(x)D(y)\kappa_M(x,y)
       [1-\xi(x)\xi(y)]\,dx\,dy\ge0,\\
\mathcal K_{D,M}^{(6)}
 &:=\max_{e\in\mathcal C_D^{(6)}}e^{\top}\mathsf J_M^{(6)}e
   =(b_D^{(6)})^{\top}\mathsf J_M^{(6)}b_D^{(6)}\quad(M\ge6).
\end{aligned}
$$

核连续有界且 $D$ 可积，故 Fubini 交换合法。取 $\xi\equiv\pm1$ 达到等号。令 $\tau_0=\int_0^1Dg_6$、$\mu_0=\int_0^1Dg_6\xi$，能量差至少为 $(3/2)(\tau_0^2-\mu_0^2)$。若 $D$ 不几乎处处为零，等号迫使 $|\mu_0|=\tau_0$，故 $\xi$ 对测度 $D(x)\,dx$ 几乎处处为同一常号；每个截断的最大化向量均恰为 $\pm b_D^{(6)}$。若 $D=0$ 几乎处处，共享集合只有零向量。

逆矩阵连续收敛且保持序，因此

$$
\mathcal K_{D,M}^{(6)}\downarrow
 \max_{e\in\mathcal C_D^{(6)}}e^{\top}(A^{(6)})^{-1}e
 =(b_D^{(6)})^{\top}(A^{(6)})^{-1}b_D^{(6)}.
$$

对每个固定误差向量取极限得到上界，常号向量仍取到它。极限核至少为 $(3/2)g_6(x)g_6(y)$，同一个等号论证也刻画极限的全部最大化向量。

沿用 $p=60$ 的同一 Laplace 端点与中点，实际锚误差属于此共享集合。多项式宽度给出有理的精确最大值；例如上节的 $D_0$ 满足

$$
\begin{aligned}
b_{D_0}^{(6)}&=\frac1{240}\sum_{j=1}^{60}v_j^{(6)}
 \left(\frac{60}{j}-\frac2{j+1}-\sum_{r=2}^{59}\frac1{j+r}\right),\\
\frac{947}{1000}&<(b_{D_0}^{(6)})^{\top}\mathsf J_6^{(6)}b_{D_0}^{(6)}
 <\frac{237}{250}.
\end{aligned}
$$

首个有理值四舍五入到八位小数为 $0.94738989$。保持同一宽度与中点，到 $M=192$ 时有

$$
\frac{743}{1000}<\mathcal K_{D_0,192}^{(6)}<\frac{93}{125}
 <\frac{947}{1000}<\mathcal K_{D_0,6}^{(6)}.
$$

新的精确最大值约为 $0.74325071$，保留小数点后八位。准备好 $b_D^{(6)}$ 后，每次 Gram 更新只需求一个有理二次型；提高 Laplace 精度仍须重新计算中点与求解能量。这是整个包络集合的最大值，实际误差只是其中一个成员；它没有提供独立的 RH 证明。三维的 $31$ 次和 $38$ 次比较表仍只适用于 $K=4$。

## M.7.4 周期 420 的消因子与全部六维截断 {#sec-appm-nyman-k7-kernel}

增加第七个函数使余数周期从 $60$ 跳到 $420$，但共享误差并不需要保留一个四百余次的核。先消去每个分量共有的正因子，剩下的核对每个变量的次数都是十六。首截断的单项式系数全部为正；随后用有限端点与 Gram 尾界控制所有 $M\ge7$ 及极限逆矩阵。本小节仍是**手工推导，未另经 Lean 核验**。

定义六维余数向量、Gram 矩阵及其逆矩阵：

$$
\begin{aligned}
v_j^{(7)}&=\left(\frac{j\bmod k}{k}\right)_{k=2}^7,&
A_M^{(7)}&=\sum_{j=1}^{M-1}\frac{v_j^{(7)}(v_j^{(7)})^{\top}}{j(j+1)},&
\mathsf J_M^{(7)}&=(A_M^{(7)})^{-1}\quad(M\ge7),\\
V_7(x)&=\sum_{j=1}^{420}v_j^{(7)}x^{j-1}.
\end{aligned}
$$

$v_1^{(7)},\ldots,v_6^{(7)}$ 线性无关。事实上，若它们以系数 $c_j$ 组合为零，$k=7$ 的坐标先给出 $\sum_{j=1}^6jc_j=0$；再减去其余各坐标乘以 $k$ 的等式，得到 $\sum_j\lfloor j/k\rfloor c_j=0$。依次取 $k=6,5,\ldots,2$ 得到 $c_6=\cdots=c_2=0$，最后 $c_1=0$。因此 $A_7^{(7)}$ 正定。

沿用 $P_k(x)=\sum_{r=0}^{k-1}x^r$，令

$$
\begin{aligned}
R_k(x)&=\sum_{r=1}^{k-1}\frac r k x^{r-1},&
S_7(x)&=P_3(x)P_4(x)P_5(x)(1-x+x^2)P_7(x),\\
g_7(x)&=\frac{P_{420}(x)}{S_7(x)},&
Q_{7,k}(x)&=R_k(x)\frac{S_7(x)}{P_k(x)}\quad(2\le k\le7),\\
Q_7(x)&=U_7a_{16}(x),&
a_{16}(x)&=(1,x,\ldots,x^{16})^{\top}.
\end{aligned}
$$

$S_7$ 是 $P_2,\ldots,P_7$ 的首一最小公倍式：$P_2$ 整除 $P_4$，$P_6=P_3P_2(1-x+x^2)$，而 $S_7$ 展示的五个因子两两互素。它们均整除 $P_{420}$，故 $g_7$ 是次数为 $402$ 的多项式。在 $[0,1]$ 上各 $P_k$ 为正，$1-x+x^2\ge3/4$，所以 $g_7>0$。对每个 $k$，先把余数的周期 $k$ 求和，再乘以 $1+x^k+\cdots+x^{420-k}$，得到精确恒等式

$$
V_{7,k}(x)=R_k(x)\frac{P_{420}(x)}{P_k(x)}
          =g_7(x)Q_{7,k}(x).
$$

每个 $Q_{7,k}$ 的次数都是 $16$，上述定义唯一确定六行十七列的有理矩阵 $U_7$。直接乘以六项 Gram 和，验证下面的逆矩阵；再用 $Q_{7,k}=R_kS_7/P_k$ 展开系数，得到核的逐行最小值：

$$
\begin{aligned}
50\mathsf J_7^{(7)}&=\begin{pmatrix}
700&-100&-500&200&-400&245\\
-100&1000&-400&100&-800&210\\
-500&-400&2000&-1100&800&-910\\
200&100&-1100&2600&-1700&35\\
-400&-800&800&-1700&4600&-2520\\
245&210&-910&35&-2520&3381
\end{pmatrix},\\
C_7&=U_7^{\top}\mathsf J_7^{(7)}U_7,&
\left(\min_{0\le j\le16}(C_7)_{ij}\right)_{i=0}^{16}
 &=\frac1{10}(1,39,80,120,160,180,193,179,171,129,93,50,27,11,9,1,7)^{\top}.
\end{aligned}
$$

这给出了全部 $289$ 个系数的有理证书：每个至少为 $1/10$，而 $(C_7)_{00}=2$、$(C_7)_{10}=(C_7)_{01}=4$。因此

$$
\begin{aligned}
Q_7(x)^{\top}\mathsf J_7^{(7)}Q_7(y)
 &=\sum_{i,j=0}^{16}(C_7)_{ij}x^iy^j\ge2,\\
V_7(x)^{\top}\mathsf J_7^{(7)}V_7(y)
 &\ge2g_7(x)g_7(y)>0\quad(0\le x,y\le1).
\end{aligned}
$$

第一行等号恰在 $x=y=0$ 成立。常数 $2$ 是消因子后核的精确下界；这里没有把它宣称为原核的统一下界。

**从首截断推进到全部截断。** 对次数十六的 Bernstein 基，记

$$
\begin{aligned}
\beta_i(x)&=\binom{16}{i}x^i(1-x)^{16-i},&
R_{ki}&=\begin{cases}\binom{i}{k}/\binom{16}{k},&k\le i,\\0,&k>i,\end{cases}\\
a_{16}(x)&=R\beta(x),& Z_7&=U_7R,\\
H_M&=Z_7^{\top}\mathsf J_M^{(7)}Z_7,&
Q_7(x)^{\top}\mathsf J_M^{(7)}Q_7(y)&=\beta(x)^{\top}H_M\beta(y).
\end{aligned}
$$

恒等式 $x^k=\sum_{i=k}^{16}\binom{i}{k}\beta_i(x)/\binom{16}{k}$ 来自二项式定理；各 $\beta_i\ge0$ 且和为一。本段的 $H_M$ 均指七函数情形。令

$$
\begin{aligned}
A_\infty^{(7)}&=\sum_{j=1}^{\infty}\frac{v_j^{(7)}(v_j^{(7)})^{\top}}{j(j+1)},&
\mathsf J_\infty^{(7)}&=(A_\infty^{(7)})^{-1},\\
B_7&=\sum_{k=2}^7\left(\frac{k-1}{k}\right)^2=\frac{586721}{176400},&
L_{192}&=\left(A_{192}^{(7)}+\frac{B_7}{192}I_6\right)^{-1}.
\end{aligned}
$$

由 $\lVert v_j^{(7)}\rVert_2^2\le B_7$、柯西不等式与伸缩和，对任意实向量 $z$ 有

$$
0\le z^{\top}(A_\infty^{(7)}-A_T^{(7)})z
 \le\lVert z\rVert_2^2B_7\sum_{j=T}^{\infty}\frac1{j(j+1)}
 =\frac{B_7}{T}\lVert z\rVert_2^2.
$$

这些 Gram 矩阵及极限均大于等于正定的 $A_7^{(7)}$，故都可逆。特别地，$M\ge192$ 时

$$
L_{192}\preceq\mathsf J_\infty^{(7)}
 \preceq\mathsf J_M^{(7)}\preceq\mathsf J_{192}^{(7)}.
$$

有限区间的逆矩阵序与此尾界共同给出下表的夹逼。沿用上节的 $d_i=Y_{ii}-X_{ii}$、$\alpha(X,Y)$ 与 $\delta(X,Y)$：若 $X\preceq H_M\preceq Y$，半正定矩阵 $Y-H_M$ 的二阶主子式给出 $(H_M)_{ij}\ge Y_{ij}-\sqrt{d_id_j}$。因而必须先核对 $\alpha>0$，再用平方后的 $\delta>0$。

| 覆盖的截断 | 下端 $X$ | 上端 $Y$ | $\alpha\ge$ | $\delta>$ |
| --- | --- | --- | --- | --- |
| $7\le M\le16$ | $H_{16}$ | $H_7$ | $1/2$ | $1/5$ |
| $16\le M\le192$ | $H_{192}$ | $H_{16}$ | $7/20$ | $3/25$ |
| $192\le M\le\infty$ | $Z_7^{\top}L_{192}Z_7$ | $H_{192}$ | $3/10$ | $1/100$ |

表中每行检查 $289$ 对有理系数。全部输入由上面定义的 $U_7$、$A_7^{(7)},A_{16}^{(7)},A_{192}^{(7)}$ 及尾逆矩阵唯一确定，直接有理运算得到右两列。三个 $\delta$ 最小值分别约为 $0.22924746,0.12422302,0.01393527$；证明使用表中的有理下界。于是，对所有整数 $M\ge7$ 及 $M=\infty$，有

$$
\begin{aligned}
(H_M)_{ij}&>\frac32\quad(0\le i,j\le16),\\
Q_7(x)^{\top}\mathsf J_M^{(7)}Q_7(y)&>\frac32,\\
\kappa_M(x,y):=V_7(x)^{\top}\mathsf J_M^{(7)}V_7(y)
 &>\frac32g_7(x)g_7(y)>0\quad(0\le x,y\le1).
\end{aligned}
$$

最后一行保留原核的两个正因子。常数 $3/2$ 不声称尖锐；极限直接包含在最后一个夹逼内，无需从一列严格不等式推断严格极限。

**一个共同符号函数给出整个共享集合的精确最大值。** 设 $D:[0,1]\to[0,\infty)$ 可积，$\xi$ 为实值可测函数且 $|\xi|\le1$ 几乎处处。记

$$
\begin{aligned}
\mathcal C_D^{(7)}&=\left\{\int_0^1DV_7\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\},&
b_D^{(7)}&=\int_0^1DV_7\,dx,\\
\mu_i&=\int_0^1Dg_7x^i\xi\,dx,&
\tau_i&=\int_0^1Dg_7x^i\,dx\quad(0\le i\le16).
\end{aligned}
$$

多项式在紧区间上有界，故这些积分都有限。对任意 $e\in\mathcal C_D^{(7)}$，有 $e=U_7\mu$、$b_D^{(7)}=U_7\tau$ 及 $|\mu_i|\le\tau_i$。对每个 $M\ge7$ 及 $M=\infty$，核的有界性与 $D$ 的可积性允许 Fubini 交换，得到

$$
\begin{aligned}
(b_D^{(7)})^{\top}\mathsf J_M^{(7)}b_D^{(7)}
 -e^{\top}\mathsf J_M^{(7)}e
 &=\int_0^1\!\int_0^1D(x)D(y)\kappa_M(x,y)
       [1-\xi(x)\xi(y)]\,dx\,dy\\
 &\ge\frac32(\tau_0^2-\mu_0^2)\ge0,\\
\mathcal K_{D,M}^{(7)}
 &:=\max_{e\in\mathcal C_D^{(7)}}e^{\top}\mathsf J_M^{(7)}e
 =(b_D^{(7)})^{\top}\mathsf J_M^{(7)}b_D^{(7)}.
\end{aligned}
$$

在 $M=7$，还保留更强的逐项估计：每项 $\tau_i\tau_j-\mu_i\mu_j\ge0$，故能量差为 $\sum_{i,j}(C_7)_{ij}(\tau_i\tau_j-\mu_i\mu_j)\ge2(\tau_0^2-\mu_0^2)$。取 $\xi\equiv\pm1$ 达到各截断及极限的最大值。若 $D$ 不几乎处处为零，则 $\tau_0>0$；等号迫使 $|\mu_0|=\tau_0$。对非负函数 $Dg_7(1-\xi)$ 或 $Dg_7(1+\xi)$ 用积分为零的判据，得到 $\xi$ 对测度 $D(x)\,dx$ 几乎处处为同一符号。各 $V_{7,k}$ 均有正常数项与非负系数，因此 $b_D^{(7)}$ 的各坐标为正，两个最大化向量恰为互不相同的 $\pm b_D^{(7)}$。若 $D=0$ 几乎处处，共享集合只有零向量。证明始终使用一个共同的 $\xi$，没有把各矩的符号当作可独立选取。

Gram 矩阵递增并收敛到正定极限，逆矩阵连续收敛且递减。因此同两个显式最大化向量给出

$$
\mathcal K_{D,M}^{(7)}\downarrow
 (b_D^{(7)})^{\top}\mathsf J_\infty^{(7)}b_D^{(7)}
 =\max_{e\in\mathcal C_D^{(7)}}e^{\top}\mathsf J_\infty^{(7)}e.
$$

**正核不等于小误差。** 周期 $420$ 的最粗 Laplace 宽度及其常符号向量为

$$
\begin{aligned}
D_0^{(7)}(x)&=\frac{420-2x-\sum_{r=2}^{419}x^r}{1680},\\
b_{D_0^{(7)}}^{(7)}&=\frac1{1680}\sum_{j=1}^{420}v_j^{(7)}
 \left(\frac{420}{j}-\frac2{j+1}-\sum_{r=2}^{419}\frac1{j+r}\right),\\
\frac{27798}{10000}
 &<(b_{D_0^{(7)}}^{(7)})^{\top}\mathsf J_7^{(7)}b_{D_0^{(7)}}^{(7)}
 <\frac{27799}{10000}.
\end{aligned}
$$

因为 $0\le x\le1$ 时 $2x+\sum_{r=2}^{419}x^r\le420$，该宽度非负。上式直接逐项积分，结果是有理数，首截断能量四舍五入到八位小数为 $2.77988679$。同一尾逆矩阵还给出跨全部截断的障碍。简记 $b_0=b_{D_0^{(7)}}^{(7)}$，直接有理运算得到

$$
\begin{aligned}
\frac{83}{40}&<b_0^{\top}L_{192}b_0<\frac{519}{250},\\
\mathcal K_{D_0^{(7)},M}^{(7)}
 &\ge\mathcal K_{D_0^{(7)},\infty}^{(7)}
 \ge b_0^{\top}L_{192}b_0>\frac{83}{40}>2
 \quad(M\ge7).
\end{aligned}
$$

这里对所有 $M\ge7$ 使用 $\mathsf J_M^{(7)}\succeq\mathsf J_\infty^{(7)}\succeq L_{192}$。下界二次型约为 $2.07597915$；$519/250$ 只上界这个二次型，不是极限最大能量的上界。因而，仅增大 Gram 截断不能把这一粗宽度的认证预算降到 $1$ 以下。它控制整个包络的最坏能量，不给出未知实际锚误差的下界，也不否定 Nyman 路线。因此需要改进 Laplace 包络，并把改变后的宽度、中点与锚点求解能量一并接回实际方向；下面给出这一构造。

**先约分，再包络：次数为三十四的有理锚点（手工推导，未形式化）。** 粗宽度的障碍来自在整个 $P_{420}$ 上作近似。实际锚点的被积函数含有相同的因子 $g_7$；先消去它，再分别包络低次分母，能在重新计算中点后给出小于 $1$ 的完整方向误差界。以下沿用本节的 $Q_7,S_7,A_M^{(7)},\mathsf J_M^{(7)}$，并简记为 $Q,S,A_M,\mathsf J_M$；令 $A=A_\infty^{(7)}$。为避免混淆，这里的宽度作用于约分后的 $Q$，不是前面的 $V_7$。

先写出实际锚点。对数核及其端点连续延拓为

$$
\begin{aligned}
w_j&=\log\frac{j+1}{j}-\frac1{j+1},&
q&=\sum_{j\ge1}v_j^{(7)}w_j,\\
K(x)&=\frac{\int_0^1x^s\,ds-x}{1-x},&
K(0)&=0,\quad K(1)=\frac12.
\end{aligned}
$$

直接积分给出 $w_j=\int_0^1x^{j-1}(1-x)K(x)\,dx$。各分量非负，且 $\sum_jw_j\le1/2$，所以可逐分量交换求和与积分。周期求和与 $V_7=g_7Q$ 给出

$$
q=\int_0^1V_7(x)\frac{K(x)}{P_{420}(x)}\,dx
 =\int_0^1Q(x)\frac{K(x)}{S(x)}\,dx.
$$

取 $C(x)=1-x+x^2$。对 $k\in\{3,4,5,7\}$ 定义正多项式因子

$$
\begin{aligned}
z_k&=1-P_k/k,&0&\le z_k\le(k-1)/k,\\
h_k^-&=(1+z_k)/k,&h_k^+&=(1+z_k)/k+z_k^2,\\
z&=x(1-x),&0&\le z\le1/4,\\
h_C^-&=1+z,&h_C^+&=1+z+\frac43z^2,\\
H^-&=h_C^-\prod_{k\in\{3,4,5,7\}}h_k^-,&
H^+&=h_C^+\prod_{k\in\{3,4,5,7\}}h_k^+.
\end{aligned}
$$

清去正分母即可在整个区间证明倒数包络：

$$
\begin{aligned}
P_kh_k^-&=1-z_k^2,&
P_kh_k^+-1&=z_k^2(P_k-1)\ge0,\\
Ch_C^-&=1-z^2,&
Ch_C^+-1&=z^2(\tfrac43C-1)\ge0,\\
H^-&\le1/S\le H^+.
\end{aligned}
$$

最后一行使用 $C\ge3/4$ 以及所有因子的正性。对 $0<x<1$，在 $0\le s\le1$ 上分别积分 $x^s\le1-s+sx$ 和 $x^s\ge x[1+(1-s)(1-x)]$，得到 $x/2\le K(x)\le1/2$；第一式来自 $x^s$ 在 $x=1$ 的凹性切线，第二式来自 $x^{-(1-s)}$ 在 $x=1$ 的凸性切线乘以 $x$。端点由连续性补齐。因此可取

$$
\begin{aligned}
B^-&=xH^-/2,&B^+&=H^+/2,&B^-&\le K/S\le B^+,\\
D&=(H^+-xH^-)/4,&B^0&=(H^++xH^-)/4,\\
b&=\int_0^1DQ\,dx,&\widehat q&=\int_0^1B^0Q\,dx,\\
q-\widehat q&\in\widetilde{\mathcal C}_D
 :=\left\{\int_0^1DQ\xi\,dx:\xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
\end{aligned}
$$

当 $D>0$ 时取 $\xi=(K/S-B^0)/D$，在其他点取零，即得集合包含关系。$D$ 和 $B^0$ 的次数均为 $34$；十二个分量被积多项式 $DQ_k,B^0Q_k$ 的次数至多为 $50$。因此 $b,\widehat q$ 的每个分量都是有理数，无需求出对数值。由 $H^+\ge H^->0$ 得 $D>0$ 于 $[0,1)$，而 $Q_k=R_kS/P_k>0$，故 $b$ 的六个分量都为正。这里只用函数在区间上的正性，不假设它们的全部单项式系数都为正。

**同一共享集合的精确能量，以及新中点的求解能量。** 前面的归一化核正性直接适用于 $Q$。也可在原来的共享集合中取宽度 $D/g_7$；$g_7$ 连续且严格为正，故该宽度仍可积。于是对所有 $M\ge7$ 及极限，最大值均由两个常号向量取得：

$$
\begin{aligned}
E_M&:=\max_{e\in\widetilde{\mathcal C}_D}e^{\top}\mathsf J_Me
       =b^{\top}\mathsf J_Mb,&
F_M&:=\widehat q^{\top}\mathsf J_M\widehat q,\\
E_M&\downarrow b^{\top}A^{-1}b,&
F_M&\downarrow\widehat q^{\top}A^{-1}\widehat q.
\end{aligned}
$$

最大化向量恰为不同的 $\pm b$。完整误差界其实只需有限截断 $M=16$ 的正性证书。沿用上文次数十六的 Bernstein 基、$Z_7=U_7R$ 和 $H_M=Z_7^{\top}\mathsf J_MZ_7$，直接有理矩阵乘法给出

$$
\min_{0\le i,j\le16}(H_{16})_{ij}
 =\frac{45067887020426270}{24283017783872417}>\frac{37}{20}.
$$

基函数非负且和为一，所以整个平方上的 $Q(x)^{\top}\mathsf J_{16}Q(y)>37/20$。对 $e=\int DQ\xi$，有

$$
b^{\top}\mathsf J_{16}b-e^{\top}\mathsf J_{16}e
 =\int_0^1\!\int_0^1D(x)D(y)Q(x)^{\top}\mathsf J_{16}Q(y)
 [1-\xi(x)\xi(y)]\,dx\,dy\ge0.
$$

连续有界核与可积宽度保证 Fubini 可用。令 $\tau=\int D$、$\mu=\int D\xi$，能量差至少为 $(37/20)(\tau^2-\mu^2)$；等号要求 $\xi$ 对测度 $D(x)\,dx$ 几乎处处为同一个常号。$M=7$ 的归一化核下界 $2$ 给出相同结论。把多项式逐项积分，再代入各个有限 Gram 逆矩阵，得到以下严格有理界：

| $M$ | $E_M$ 下界 | $E_M$ 上界 | $F_M$ 下界 | $F_M$ 上界 |
| --- | --- | --- | --- | --- |
| $7$ | $25863/100000$ | $25864/100000$ | $41882/100000$ | $41883/100000$ |
| $16$ | $23203/100000$ | $23204/100000$ | $37465/100000$ | $37466/100000$ |

该表的输入完全由上面的多项式和有限 Gram 和式确定；每个单项式 $x^n$ 的积分替换为 $1/(n+1)$。这给出了可复算的精确有理比较，不以采样正性代替连续区间证明。$E_M$ 是整个共享包络的最大能量，$F_M$ 是新中点的求解能量；两者都不是未知实际锚误差的测量值，也没有沿用粗包络的旧中点。

**把两项能量接回实际方向。** 令 $\rho_k(x)=\{1/(kx)\}$，$Tc=\sum_{k=1}^7c_k\rho_k$，并取

$$
\begin{aligned}
a&=(1,1/2,\ldots,1/7)^{\top},&
Z_0&=[e_k-e_1/k]_{k=2}^7,\\
H_0&=\left[\int_0^1\rho_k(x)\rho_l(x)\,dx\right]_{k,l=1}^7,&
A&=Z_0^{\top}H_0Z_0,&q&=Z_0^{\top}H_0e_1,\\
b_*&=e_1-Z_0A^{-1}q,&w_*&=Tb_*,\\
r_M&=e_1-Z_0\mathsf J_M\widehat q,&a^{\top}r_M&=1.
\end{aligned}
$$

这里 $e_k$ 是标准基向量。$TZ_0$ 在 $x\ge1$ 的尾部恒为零，在倒数小格上取值 $v_j^{(7)}$，故两条 Gram 与锚点恒等式成立。所有满足 $a^{\top}c=1$ 的系数恰为 $e_1+Z_0z$。其合成函数在 $x\ge1$ 的共同尾部为 $1/x$；内部范数的严格凸二次型由 $A>0$ 控制。驻点条件 $Z_0^{\top}H_0b_*=0$ 因而表明 $w_*$ 是尾矩为 $1$ 的唯一极小范数合成方向。

令 $R_M=A-A_M$、$e=q-\widehat q$、$y=\mathsf J_M\widehat q$。直接展开误差，再用二次型的变分公式，得到

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2
 &=(e-R_My)^{\top}A^{-1}(e-R_My)\\
 &\le e^{\top}\mathsf J_Me+y^{\top}R_My.
\end{aligned}
$$

具体地，对任意 $z$ 分别用 $2z^{\top}e-z^{\top}A_Mz\le e^{\top}\mathsf J_Me$ 与 $-2z^{\top}R_My-z^{\top}R_Mz\le y^{\top}R_My$，再取上确界。第二式只需 $R_M\succeq0$，不需矩阵可交换。

设 $u_M=\operatorname{tr}\mathsf J_M$。已有的 Gram 尾界给出 $0\preceq R_M\preceq(B_7/M)I$。由 $\mathsf J_M\preceq u_MI$ 得 $I\preceq u_MA_M$，所以 $y^{\top}R_My\le(B_7u_M/M)F_M$。对 $M\ge16$，逆序性还给出 $u_M\le u_{16}$、$F_M\le F_{16}$ 以及 $e^{\top}\mathsf J_Me\le E_{16}$。有限有理计算为

$$
u_{16}=\frac{4543384925553435462}{24283017783872417}
 <\frac{18711}{100}.
$$

于是对每个整数 $M\ge304$，

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2
 &\le E_{16}+\frac{B_7u_{16}F_{16}}M\\
 &<\frac{2321}{10000}
   +\frac{586721}{176400M}\frac{18711}{100}\frac{3747}{10000}\\
 &\le\frac{850501265339}{851200000000}
 <\frac{9993}{10000}<1.
\end{aligned}
$$

使用未舍入的 $M=16$ 数据，该固定上界在 $304$ 处约为 $0.99897248$，在 $303$ 处大于 $1$；$304$ 只是这个上界首次通过的整数，不是实际误差或更精细证书的最小截断。只用显式的 $\mathsf J_7$ 时，$E_7<13/50$、$F_7<21/50$、$u_7=14281/50$ 也给出所有 $M\ge540$ 的较弱保证。

**保留求解向量，覆盖每个可逆截断（手工推导，未形式化）。** 上面的 $304$ 门槛来自用 $u_MF_M$ 代替实际求解向量的平方范数。同一有理中点其实在所有整数 $M\ge7$ 都有小于 $33/40$ 的完整误差保证，无需再细分共享锚误差与 Gram 尾项的相关性。直接保留 $y_M=\mathsf J_M\widehat q$，由同一个能量分拆得到

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2
 &\le E_M+\frac{B_7}{M}\lVert y_M\rVert_2^2=:C_M,\\
\mathsf J_{m+1}
 &=\mathsf J_m-\frac{\mathsf J_mv_m^{(7)}(v_m^{(7)})^{\top}\mathsf J_m}
 {m(m+1)+(v_m^{(7)})^{\top}\mathsf J_mv_m^{(7)}}.
\end{aligned}
$$

第二行是 $A_{m+1}=A_m+v_m^{(7)}(v_m^{(7)})^{\top}/[m(m+1)]$ 的秩一求逆公式，分母严格为正。从本节显式的 $\mathsf J_7$ 出发，用已定义的有理矩 $b,\widehat q$，有限次有理运算给出

| 截断范围 | 每个 $C_M$ 的严格上界 |
| --- | --- |
| $M=7$ | $81/100$ |
| $M=8$ | $33/40$ |
| $9\le M\le15$ | $3/4$ |
| $16\le M\le31$ | $21/50$ |

例如 $C_7$ 与 $C_8$ 四舍五入到八位小数分别为 $0.80310817$ 与 $0.82487324$。表中每一行都是对应有限集合内逐个有理比较的结果；它既不假设 $\lVert y_M\rVert_2$ 单调，也不以采样代替无限尾部的证明。

对所有 $M\ge32$，复用本节的 $L_{192}=(A_{192}+(B_7/192)I)^{-1}$，并令

$$
\begin{aligned}
\mathsf D_{32}&=\mathsf J_{32}-L_{192},&
\Delta_M&=\mathsf J_{32}-\mathsf J_M,\\
0&\preceq\Delta_M\preceq\mathsf D_{32},&
y_M&=y_{32}-\Delta_M\widehat q.
\end{aligned}
$$

这些序关系来自 $L_{192}\preceq A^{-1}\preceq\mathsf J_M\preceq\mathsf J_{32}$，不涉及逐项序关系。计算同一批有限 Gram 矩阵，得到四个严格有理界：

$$
\begin{aligned}
\lVert y_{32}\rVert_2^2&<\frac45,&
\operatorname{tr}\mathsf D_{32}&<71,\\
\widehat q^{\top}\mathsf D_{32}\widehat q&<\frac{23}{1000},&
E_{32}&<\frac9{40}.
\end{aligned}
$$

正半定矩阵的每个特征值不超过其迹，故 $\Delta_M^2\preceq(\operatorname{tr}\Delta_M)\Delta_M$。于是

$$
\begin{aligned}
\lVert\Delta_M\widehat q\rVert_2^2
 &\le(\operatorname{tr}\Delta_M)\widehat q^{\top}\Delta_M\widehat q\\
 &\le(\operatorname{tr}\mathsf D_{32})\widehat q^{\top}\mathsf D_{32}\widehat q
 <\frac{1633}{1000}<\left(\frac{13}{10}\right)^2,\\
\lVert y_M\rVert_2&<\frac9{10}+\frac{13}{10}=\frac{11}{5}.
\end{aligned}
$$

最后一行还用了 $4/5<(9/10)^2$。结合 $E_M\le E_{32}$、$B_7<10/3$，对全部 $M\ge32$ 有

$$
\begin{aligned}
\lVert Tr_M-w_*\rVert_2^2
 &\le C_M<\frac9{40}+\frac{10}{3M}\left(\frac{11}{5}\right)^2
 \le\frac{35}{48}<\frac{33}{40}<1,\\
\lVert Tr_M-w_*\rVert_2^2&<\frac{33}{40}
 \qquad\text{for every integer }M\ge7.
\end{aligned}
$$

第二行将统一尾界与有限表合并；$M=7$ 已是可能的首个可逆截断，因为 $M<7$ 时 $A_M$ 的秩至多为 $M-1<6$。这是同一度数三十四中点的误差上界，不声称实际误差在 $M=8$ 最大，也不声称误差随截断单调。

这一构造修复的是固定七函数空间的锚点精度预算。它不提供函数个数趋于无穷时的误差趋零序列，不证明 Nyman 稠密性、零点单重性或独立的 RH 证明；它也没有缩短 theta-lift/Stepanov 机制的 Lean 证明。其价值在于：同一个实际合成方向同时具有有理中点、共享误差精确最大值，以及从首个可逆截断起包含 Gram 尾项的统一误差证书。

## M.7.5 从首个截止出发的第八个函数 {#sec-appm-nyman-k8-direction}

**先消因子，再验证实际方向（手工推导，未形式化）。** 增加一个函数会同时改变余数向量、Gram 矩阵与真实最小方向，不能直接沿用七函数的误差数值。不过周期从 $420$ 增至 $840$ 后，约去共同因子的分母只多出 $1+x^4$。下面在同一论证中重新构造有理中点，并证明八函数方向在每个可逆截止上的平方误差均小于 $37/40$。沿用前面的 $P_k,R_k,K$，定义

$$
\begin{aligned}
S_8&=S_7(1+x^4),&g_8&=P_{840}/S_8,&
Q_{8,k}&=R_kS_8/P_k\quad(2\le k\le8),\\
v_j^{(8)}&=((j\bmod k)/k)_{k=2}^8,&
V_8&=\sum_{j=1}^{840}v_j^{(8)}x^{j-1}=g_8Q_8,\\
A_M^{(8)}&=\sum_{j=1}^{M-1}\frac{v_j^{(8)}(v_j^{(8)})^{\top}}{j(j+1)},&
\mathsf J_M^{(8)}&=(A_M^{(8)})^{-1},&A^{(8)}&=A_\infty^{(8)},\\
B_8&=\sum_{k=2}^8((k-1)/k)^2=\frac{2887109}{705600}<\frac{41}{10}.&&&
\end{aligned}
$$

这里 $R_k=\sum_{j=1}^{k-1}(j/k)x^{j-1}$。由于 $P_8=P_4(1+x^4)$，每个商 $S_8/P_k$ 都是多项式；$S_8$ 的次数为 $21$，$Q_{8,k}$ 的次数为 $20$。对余数按周期求和即得上述分解，也可逐项相乘核对。各分母与 $Q_{8,k}$ 在 $[0,1]$ 上严格为正。

**新增因子的有理包络。** 令前面七函数构造的乘积为 $H_7^-,H_7^+$，并取

$$
\begin{aligned}
z_8&=(1-x^4)/2,&h_8^-&=(1+z_8)/2,&h_8^+&=h_8^-+z_8^2,\\
H_8^-&=H_7^-h_8^-,&H_8^+&=H_7^+h_8^+,&
H_8^-&\le1/S_8\le H_8^+,\\
D_8&=(H_8^+-xH_8^-)/4,&B_8^0&=(H_8^++xH_8^-)/4,\\
b_8&=\int_0^1D_8Q_8\,dx,&\widehat q_8&=\int_0^1B_8^0Q_8\,dx,&
q_8&=\int_0^1Q_8K/S_8\,dx.
\end{aligned}
$$

证明新增倒数界只需 $0\le z_8\le1/2$ 以及

$$
(1+x^4)h_8^-=1-z_8^2,\qquad
(1+x^4)h_8^+-1=x^4z_8^2\ge0.
$$

结合 $x/2\le K\le1/2$，得到 $D_8\ge0$ 及

$$
q_8-\widehat q_8\in\mathcal C_8
 :=\left\{\int_0^1D_8Q_8\xi\,dx:
 \xi\text{ measurable},\ |\xi|\le1\text{ a.e.}\right\}.
$$

在 $[0,1)$ 上 $D_8>0$。中点与半宽次数均为 $42$，十四个分量被积式次数不超过 $62$。将每个单项式 $x^n$ 的积分换成 $1/(n+1)$，即可精确得到全部有理输入；七函数的旧中点没有被移用。

**负单项式系数并不阻止核为正。** 写 $Q_8=U_8(1,x,\ldots,x^{20})^{\top}$。直接计算得到

$$
\mathsf J_8^{(8)}=\begin{pmatrix}
14&-2&-10&4&-8&4&36/35\\
-2&20&-8&2&-16&2&88/35\\
-10&-8&40&-22&16&-2&-648/35\\
4&2&-22&52&-34&2&-52/35\\
-8&-16&16&-34&92&-46&-176/35\\
4&2&-2&2&-46&100&-2012/35\\
36/35&88/35&-648/35&-52/35&-176/35&-2012/35&109152/1225
\end{pmatrix}.
$$

首个 Gram 矩阵由七个向量 $v_1^{(8)},\ldots,v_7^{(8)}$ 的正权外积组成，且与上式相乘为单位矩阵，故它正定。后续 Gram 矩阵仍正定。单项式系数矩阵 $U_8^{\top}\mathsf J_8^{(8)}U_8$ 的最小元素为 $-46/35$，因此这条系数检验失效。改用次数二十的 Bernstein 基底，取

$$
\begin{aligned}
\beta_i(x)&=\binom{20}{i}x^i(1-x)^{20-i},&
\mathcal R_{ki}&=\begin{cases}\binom{i}{k}/\binom{20}{k},&k\le i,\\0,&k>i,\end{cases}\\
Z_8&=U_8\mathcal R,&H_M^{(8)}&=Z_8^{\top}\mathsf J_M^{(8)}Z_8.
\end{aligned}
$$

有理矩阵乘法给出 $\min_{i,j}(H_8^{(8)})_{ij}=2$，且对每个整数 $8\le M\le39$，均有 $\min_{i,j}(H_M^{(8)})_{ij}>9/5$。基函数非负且和为一，故这些有限截止上的核在整个正方形上严格为正。前面的 Fubini 能量差论证于是给出

$$
E_M^{(8)}:=\max_{e\in\mathcal C_8}e^{\top}\mathsf J_M^{(8)}e
 =b_8^{\top}\mathsf J_M^{(8)}b_8\qquad(8\le M\le39).
$$

在这些截止上，最大向量恰为 $\pm b_8$；等号迫使共同函数 $\xi$ 对 $D_8(x)\,dx$ 几乎处处取同一常号。这是整个共享集合的结论，不是独立选择分量误差的符号。

**实际方向与无限截止尾部。** 在前面的实际合成构造中，把函数数目改为八：$Tc=\sum_{k=1}^8c_k\rho_k$，$Z_0=[e_k-e_1/k]_{k=2}^8$，$w_*^{(8)}=T(e_1-Z_0(A^{(8)})^{-1}q_8)$，$r_M^{(8)}=e_1-Z_0\mathsf J_M^{(8)}\widehat q_8$。同样的零尾、驻点与变分论证成立。令 $y_M^{(8)}=\mathsf J_M^{(8)}\widehat q_8$，得到

$$
\begin{aligned}
\lVert Tr_M^{(8)}-w_*^{(8)}\rVert_2^2
 &\le e^{\top}\mathsf J_M^{(8)}e+
 \frac{B_8}{M}\lVert y_M^{(8)}\rVert_2^2,\qquad e=q_8-\widehat q_8,\\
C_M^{(8)}&:=E_M^{(8)}+\frac{B_8}{M}\lVert y_M^{(8)}\rVert_2^2
 <\frac{37}{40}\qquad(8\le M\le39).
\end{aligned}
$$

末行是 $32$ 个分别进行的精确有理比较；输入由上述多项式、有限 Gram 和与逆矩阵完全确定。在 $M=8$，更具体的严格界为

$$
\begin{aligned}
\frac{26765}{100000}&<E_8^{(8)}<\frac{26766}{100000},&
\frac{41791}{100000}&<\widehat q_8^{\top}\mathsf J_8^{(8)}\widehat q_8<\frac{41792}{100000},\\
\frac{92306}{100000}&<C_8^{(8)}<\frac{92307}{100000}<\frac{37}{40}.
\end{aligned}
$$

不能用有限表格代替所有后续截止。为此令 $L_{256}^{(8)}=(A_{256}^{(8)}+(B_8/256)I)^{-1}$ 及 $\mathsf D=\mathsf J_{32}^{(8)}-L_{256}^{(8)}$。Gram 尾部界和逆序给出，对每个 $M\ge32$，

$$
\begin{aligned}
0&\preceq\Delta_M:=\mathsf J_{32}^{(8)}-\mathsf J_M^{(8)}\preceq\mathsf D,\\
\lVert y_{32}^{(8)}\rVert_2^2&<\frac34<\left(\frac9{10}\right)^2,&
\operatorname{tr}\mathsf D&<111,&
\widehat q_8^{\top}\mathsf D\widehat q_8&<\frac9{400},&E_{32}^{(8)}&<\frac6{25}.
\end{aligned}
$$

这里四个数值界均来自同样的有限有理运算。由正半定矩阵的平方不超过其迹乘自身，

$$
\begin{aligned}
\lVert\Delta_M\widehat q_8\rVert_2^2
 &\le(\operatorname{tr}\mathsf D)\widehat q_8^{\top}\mathsf D\widehat q_8
 <\frac{999}{400}<\left(\frac85\right)^2,\\
\lVert y_M^{(8)}\rVert_2&<\frac9{10}+\frac85=\frac52,\\
\lVert Tr_M^{(8)}-w_*^{(8)}\rVert_2^2
 &<\frac6{25}+\frac{41}{10M}\left(\frac52\right)^2
 \le\frac{1409}{1600}<\frac{37}{40}\qquad(M\ge40).
\end{aligned}
$$

末行只需 $e^{\top}\mathsf J_M^{(8)}e\le e^{\top}\mathsf J_{32}^{(8)}e\le E_{32}^{(8)}$，不需要假定后续每个核都为正。结合有限比较，全部整数 $M\ge8$ 上均得平方误差小于 $37/40<1$；而 $M<8$ 时 Gram 秩至多 $M-1<7$，不可逆。新增因子的倒数界、Bernstein 核证书与重算的中点因此一起覆盖首个可逆截止及全部尾部。这仍只是固定八函数空间的手工误差证书，不给出随函数数目增长而趋零的误差序列，也不证明 Nyman 密度或独立的 RH 路线。
