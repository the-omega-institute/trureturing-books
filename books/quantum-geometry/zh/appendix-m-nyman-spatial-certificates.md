# M.6 三维 Nyman 误差几何与三十八次能量比较 {#sec-appm-nyman-spatial-certificates}

[投影平衡与有理证书](appendix-m-nyman-gram-certificates.md)把共享对数误差保留为线段之和，但逐项枚举对数的正负误差会随截断长度指数增长。这里直接利用实际 $K=4$ Nyman 基底：误差生活在三维空间，所有对数生成元却只沿有限个余数方向。先合并这些线段，再按支撑平面看多面体，就能把任意锚点截断的计算压到至多 $38$ 次能量比较。

以下是**手工推导，未另经 Lean 核验**；不使用 RH、狄利克雷 GRH 或零点单重性。精确性针对整个认证误差集合，不把集合的最坏值等同于未知的实际锚点误差。

## M.6.1 从共享对数到十一个方向

固定整数 $J\ge2$ 以及有理数 $m_j,h_j$，满足 $h_j\ge0$ 和 $|\log((j+1)/j)-m_j|\le h_j$（$1\le j<J$）。沿用前节的零尾基底 $\psi_k=\rho_k-\rho_1/k$，在倒数胞元上写

$$
\begin{aligned}
v_j&=\left(\frac{j\bmod2}{2},\frac{j\bmod3}{3},
                    \frac{j\bmod4}{4}\right)^{\top},&
\beta&=\left(\frac12,\frac23,\frac34\right)^{\top},\\
q&=\sum_{j\ge1}v_j\left(\log\frac{j+1}{j}-\frac1{j+1}\right),&
\widehat q&=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
                   +\frac{\beta}{2J}.
\end{aligned}
$$

由于 $0\le v_j\le\beta$，遗漏锚点向量在 $[0,\beta/J]$ 中。减去其中点后，每个保留的对数误差沿整个 $v_j$ 传播，遗漏部分则由三个坐标线段包住。因此

$$
q-\widehat q\in\mathcal Z
 :=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
       +\prod_{k=2}^4\left[-\frac{\beta_k}{2J},
                              \frac{\beta_k}{2J}\right].
$$

这里的乘积是三维坐标盒。定义 $\lambda_r=\sum_{1\le j<J,\ j\equiv r\pmod{12}}h_j$。周期 $12$ 的余数中，$r=0$ 给出零向量；$r=4,8$ 沿第二坐标轴，$r=6$ 沿第三坐标轴。其余八类各有一个不同方向。合并平行线段后，准确得到

$$
\mathcal Z=\left\{\sum_{i=1}^{11}a_id_ix_i:
                               -1\le x_i\le1\right\},
$$

其中 $d_i$ 为下表的整数列向量，$a_i$ 为非负有理数。

| $i$ | $d_i^{\top}$ | $a_i$ |
| --- | --- | --- |
| $1$ | $(1,0,0)$ | $1/(4J)$ |
| $2$ | $(0,1,0)$ | $1/(3J)+\lambda_4/3+2\lambda_8/3$ |
| $3$ | $(0,0,1)$ | $3/(8J)+\lambda_6/2$ |
| $4$ | $(6,4,3)$ | $\lambda_1/12$ |
| $5$ | $(0,4,3)$ | $\lambda_2/6$ |
| $6$ | $(2,0,3)$ | $\lambda_3/4$ |
| $7$ | $(6,8,3)$ | $\lambda_5/12$ |
| $8$ | $(6,4,9)$ | $\lambda_7/12$ |
| $9$ | $(2,0,1)$ | $\lambda_9/4$ |
| $10$ | $(0,2,3)$ | $\lambda_{10}/6$ |
| $11$ | $(6,8,9)$ | $\lambda_{11}/12$ |

这个等式保留原误差集合，没有再次取坐标盒。三个轴向系数严格为正，所以 $\mathcal Z$ 始终是三维多面体；其他系数可以为零。

**先减去周期均值，尾部就只需二阶宽度。** 上面的坐标盒把每个遗漏胞元都当作可以独立取到最大余数；真实的余数却每 $12$ 步回到原位。令

$$
\begin{aligned}
\mu&=\frac1{12}\sum_{r=0}^{11}v_r=\frac\beta2=\frac{d_{11}}{24},&
w_j&=\int_0^1\frac{t}{(j+t)^2}\,dt
       =\log\frac{j+1}{j}-\frac1{j+1},\\
s_J&=\sum_{j\ge J}w_j,&
Q_J&=\sum_{j\ge J}v_jw_j.
\end{aligned}
$$

不需要计算 Euler 常数，就能用有理数包住公共标量 $s_J$：

$$
\begin{aligned}
\frac1{2(j+1)(j+2)}&\le w_j\le\frac1{2j(j+1)},\\
\frac1{2(J+1)}&\le s_J\le\frac1{2J},&
\overline s_J&=\frac{2J+1}{4J(J+1)},&
\delta_J&=\frac1{4J(J+1)}.
\end{aligned}
$$

下界来自 $(j+t)^2\le(j+1)(j+2)$ 和 $\int_0^1t\,dt=1/2$。上界将 $t$ 与 $1-t$ 配对：$g(t)=(j+t)^{-2}$ 递减，故 $\int_0^1(t-1/2)g(t)\,dt\le0$，而 $\int_0^1g(t)\,dt=1/[j(j+1)]$。两端分别望远镜求和，得到标量区间的中点和半宽。

对坐标 $k=2,3,4$，记

$$
S_{J,k}(m)=\sum_{i=0}^{m-1}(v_{J+i,k}-\mu_k),\qquad
C_{J,k}=\max_{0\le m\le12}|S_{J,k}(m)|.
$$

零均值使 $S_{J,k}$ 以 $12$ 为周期，逐个余数相加给出下表；不要求 $J$ 是整周期端点。

| $J$ | $C_{J,2}$ | $C_{J,3}$ | $C_{J,4}$ |
| --- | --- | --- | --- |
| 偶数 | $1/4$ | $1/3$ | $1/2$ |
| 奇数 | $1/4$ | $1/3$ | $3/8$ |

权重 $w_j$ 非负、递减且趋于零。一次分部求和给出

$$
\begin{aligned}
Q_{J,k}-\mu_ks_J
 &=\sum_{i\ge0}S_{J,k}(i+1)(w_{J+i}-w_{J+i+1}),\\
|Q_{J,k}-\mu_ks_J|
 &\le C_{J,k}w_J\le r_{J,k}:=\frac{C_{J,k}}{2J(J+1)}.
\end{aligned}
$$

有限和中的端项是有界前缀和乘以趋零的 $w_j$，因而消失；非负权重差之和恰为 $w_J$。这正是前节[锚点相位估计](appendix-m-nyman-gram-certificates.md)的第一次中心化；此处保留共同均值方向，不使用该节第二次中心化所得的更高阶坐标估计。

现在重新选取锚点，保留共同标量的不确定性：

$$
\begin{aligned}
\widehat q^{\mathrm{per}}
 &=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
      +\mu\overline s_J,\\
\mathcal Z^{\mathrm{per}}
 &=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
      +[-\delta_J\mu,\delta_J\mu]
      +\prod_{k=2}^4[-r_{J,k},r_{J,k}],\\
q-\widehat q^{\mathrm{per}}&\in\mathcal Z^{\mathrm{per}}.
\end{aligned}
$$

这仍是外包络，不假定公共标量、相位余项和保留的对数误差可以在真实数据中独立变化。因为 $\mu=d_{11}/24$，方向表无须增加一列：只将 $a_1,a_2,a_3$ 中的三个旧尾部系数依次换成 $r_{J,2},r_{J,3},r_{J,4}$，并将 $a_{11}$ 增加 $\delta_J/24$；其他对数系数保持原值。以下的 $76$ 区域、至多 $38$ 次能量比较均适用。

尾部自身的坐标半宽现在是 $\mu_k\delta_J+r_{J,k}=O(J^{-2})$。若保留的对数区间也取 $h_j\le J^{-3}$，则整个新包络满足

$$
\begin{aligned}
|e|&\le\frac1{J^2}\left(\frac{11}{16},\frac{11}{12},
                                    \frac{35}{32}\right)^{\top}
       \quad(e\in\mathcal Z^{\mathrm{per}}),\\
\max_{e\in\mathcal Z^{\mathrm{per}}}e^{\top}\mathsf J_Me
 &\le\frac{23125\,u_M}{9216J^4}\qquad(M\ge4).
\end{aligned}
$$

第一行把至多 $(J-1)J^{-3}\beta$ 的保留误差与四条尾部线段相加；第二行用 $\mathsf J_M\preceq u_MI$ 和三个有理数的平方和。所需对数区间仍由正项级数有限生成。这给出锚点能量的四阶截断预算，不对原始锐常数试探序列给出新假设或构造。

**第二次中心化把尾部宽度降至三阶。** 要进一步压低锚点能量，可保留[锚点相位估计](appendix-m-nyman-gram-certificates.md)的第二次中心化。对 $k=2,3,4$，沿用上面的 $S_{J,k}$，令

$$
\begin{aligned}
D_{J,k}&=\frac1k\sum_{m=1}^k S_{J,k}(m),&
T_{J,k}(m)&=\sum_{r=1}^m(S_{J,k}(r)-D_{J,k}),\\
E_{J,k}&=\max_{0\le m\le k}|T_{J,k}(m)|.
\end{aligned}
$$

两次中心化的前缀和都以 $k$ 为周期并在周期末归零。逐项相加给出以下有理数据；第二列为 $J\bmod k$。

| $k$ | 余数 | $D_{J,k}$ | $E_{J,k}$ |
| --- | --- | --- | --- |
| $2$ | $0$ | $-1/8$ | $1/8$ |
| $2$ | $1$ | $1/8$ | $1/8$ |
| $3$ | $0$ | $-2/9$ | $2/9$ |
| $3$ | $1$ | $1/9$ | $1/9$ |
| $3$ | $2$ | $1/9$ | $2/9$ |
| $4$ | $0$ | $-5/16$ | $5/16$ |
| $4$ | $1$ | $1/16$ | $1/4$ |
| $4$ | $2$ | $3/16$ | $1/4$ |
| $4$ | $3$ | $1/16$ | $5/16$ |

前节引用的 [Lean 锚点尾界](lean:D5/S3/Observer/Hilbert/NymanAnchorTailPhase.actual_anchor_tail_bound)给出 $|Q_{J,k}-\mu_ks_J-D_{J,k}w_J|\le E_{J,k}(w_J-w_{J+1})$。余下的有理包络和几何结论仍是手工推导。令

$$
\begin{aligned}
c_J&=\frac1{2J}-\frac1{12J^2},&
b_J&=\frac1{2J^2}-\frac2{3J^3},\\
\delta_J^{(2)}&=\frac1{120J^4},&
r_{J,k}^{(2)}&=\frac{E_{J,k}}{J^3}+\frac{3|D_{J,k}|}{4J^4}.
\end{aligned}
$$

前节的 digamma 余项界给出 $|s_J-c_J|\le\delta_J^{(2)}$；将 $(1+t/J)^{-2}$ 截至一次项并积分给出 $|w_J-b_J|\le3/(4J^4)$。对核 $t/(J+t)^2$ 沿 $J$ 求导并积分，得到 $0\le w_J-w_{J+1}\le\int_0^1 2t/J^3\,dt=J^{-3}$。因此可取

$$
\begin{aligned}
D_J&=(D_{J,2},D_{J,3},D_{J,4})^{\top},\\
\widehat q^{(2)}
 &=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
                  +\mu c_J+D_Jb_J,\\
\mathcal Z^{(2)}
 &=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
   +[-\delta_J^{(2)}\mu,\delta_J^{(2)}\mu]
   +\prod_{k=2}^4[-r_{J,k}^{(2)},r_{J,k}^{(2)}],\\
q-\widehat q^{(2)}&\in\mathcal Z^{(2)}.
\end{aligned}
$$

修正向量 $D_Jb_J$ 只改变中点，不是新生成方向。公共标量误差仍沿 $\mu=d_{11}/24$：将三个轴向尾系数换成 $r_{J,k}^{(2)}$，并给 $a_{11}$ 增加 $\delta_J^{(2)}/24$ 即可。方向表和以下至多 $38$ 次能量比较因而继续适用。

若保留的对数半宽满足 $h_j\le J^{-4}$，整个包络具有显式六阶锚点能量预算：

$$
\begin{aligned}
|e|&\le\frac1{J^3}\left(\frac{173}{240},\frac{127}{120},
                                  \frac{13}{10}\right)^{\top}
                     \quad(e\in\mathcal Z^{(2)}),\\
\max_{e\in\mathcal Z^{(2)}}e^{\top}\mathsf J_Me
 &\le\frac{191789\,u_M}{57600J^6}\qquad(M\ge4).
\end{aligned}
$$

这里保留误差至多为 $\beta/J^3$，表中 $|D_{J,k}|$ 与 $E_{J,k}$ 的上界都是 $(1/8,2/9,5/16)$；再用 $J^{-4}\le J^{-3}$，逐坐标相加便得到第一行。第二行用 $\mathsf J_M\preceq u_MI$ 和三个常数的平方和。正项对数级数仍能在有限步内达到所需半宽。这个预算没有计算实际对数误差，也没有提供原始锐常数试探序列。

**第三次中心化给出四阶锚点宽度（手工推导）。** 上面的第二次中心化已经保留均值修正 $D_Jb_J$。再保留周期前缀 $T_{J,k}$ 的均值，便可把剩余宽度降一阶。沿用 $S_{J,k},D_{J,k},T_{J,k}$，定义

$$
\begin{aligned}
F_{J,k}&=\frac1k\sum_{m=1}^k T_{J,k}(m),&
U_{J,k}(m)&=\sum_{r=1}^m(T_{J,k}(r)-F_{J,k}),\\
G_{J,k}&=\max_{0\le m\le k}|U_{J,k}(m)|.
\end{aligned}
$$

空和取零。$U_{J,k}$ 同样以 $k$ 为周期并在周期末归零。逐项相加得到以下有理数据；第二列为 $J\bmod k$。

| $k$ | 余数 | $F_{J,k}$ | $G_{J,k}$ |
| --- | --- | --- | --- |
| $2$ | $0$ | $-1/16$ | $1/16$ |
| $2$ | $1$ | $1/16$ | $1/16$ |
| $3$ | $0$ | $-1/9$ | $1/9$ |
| $3$ | $1$ | $0$ | $1/9$ |
| $3$ | $2$ | $1/9$ | $1/9$ |
| $4$ | $0$ | $-5/32$ | $5/32$ |
| $4$ | $1$ | $-3/32$ | $1/4$ |
| $4$ | $2$ | $3/32$ | $5/32$ |
| $4$ | $3$ | $5/32$ | $1/4$ |

令 $\Delta w_j=w_j-w_{j+1}$，更高阶差分递归定义。对 $r=0,1,2,3$，核的导数与微积分基本定理给出

$$
\Delta^r w_J=(r+1)!\int_0^1\int_{[0,1]^r}
 \frac{t}{(J+t+u_1+\cdots+u_r)^{r+2}}\,du\,dt\ge0.
$$

$r=0$ 时略去内层积分。三个前缀和均有界，权重及其差分均趋零，故三次分部求和的端项消失，得到精确恒等式及余项界

$$
\begin{aligned}
Q_{J,k}-\mu_ks_J
 &=D_{J,k}w_J+F_{J,k}\Delta w_J
       +\sum_{i\ge0}U_{J,k}(i+1)\Delta^3w_{J+i},\\
|Q_{J,k}-\mu_ks_J-D_{J,k}w_J-F_{J,k}\Delta w_J|
 &\le G_{J,k}\Delta^2w_J\le\frac{3G_{J,k}}{J^4}.
\end{aligned}
$$

第一步不等式用 $\sum_{i\ge0}\Delta^3w_{J+i}=\Delta^2w_J$，第二步用 $6\int_0^1t\,dt=3$。此步及以下包络仍是手工推导，未另经 Lean 核验。

保留前面的有理近似 $c_J=(2J)^{-1}-(12J^2)^{-1}$、$b_J=(2J^2)^{-1}-2/(3J^3)$，令 $d_J=b_J-b_{J+1}$。其余项界给出

$$
\begin{aligned}
|s_J-c_J|&\le\delta_J^{(3)}:=\frac1{120J^4},\\
|\Delta w_J-d_J|&\le\frac3{4J^4}+\frac3{4(J+1)^4},\\
r_{J,k}^{(3)}&:=\frac{3G_{J,k}+3|D_{J,k}|/4}{J^4}
       +\frac{3|F_{J,k}|}{4}\left(\frac1{J^4}+\frac1{(J+1)^4}\right).
\end{aligned}
$$

写 $F_J=(F_{J,k})_{k=2}^4$，即可得到全有理的中点和误差集合：

$$
\begin{aligned}
\widehat q^{(3)}
 &=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
                       +\mu c_J+D_Jb_J+F_Jd_J,\\
\mathcal Z^{(3)}
 &=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
       +[-\delta_J^{(3)}\mu,\delta_J^{(3)}\mu]
       +\prod_{k=2}^4[-r_{J,k}^{(3)},r_{J,k}^{(3)}],\\
q-\widehat q^{(3)}&\in\mathcal Z^{(3)}.
\end{aligned}
$$

确定性修正 $D_Jb_J+F_Jd_J$ 只改变中点。三个坐标线段仍沿 $d_1,d_2,d_3$，公共标量误差仍沿 $\mu=d_{11}/24$。将轴向尾系数换成 $r_{J,k}^{(3)}$，并给 $a_{11}$ 增加 $\delta_J^{(3)}/24$，同一张表就仍只需至多 $38$ 次能量比较。四阶描述渐近速率，不保证每个较小截断下的区间都更窄。

三次中心化给出显式八阶锚点能量预算。若 $h_j\le J^{-5}$，保留对数误差的坐标半宽至多为 $\beta/J^4$。代入上面的相位常数并用 $(J+1)^{-4}\le J^{-4}$，得到

$$
\begin{aligned}
|e|&\le\frac1{J^4}\left(\frac{421}{480},\frac{481}{360},
                              \frac{571}{320}\right)^{\top}
                      \quad(e\in\mathcal Z^{(3)}),\\
\mathcal E_M^{(3)}
 &:=\max_{e\in\mathcal Z^{(3)}}e^{\top}\mathsf J_Me
 \le\frac{47597101\,u_M}{8294400J^8}\qquad(M\ge4).
\end{aligned}
$$

三个坐标常数分别为 $\beta_k+\mu_k/120+\max_{J\bmod k}(3G_{J,k}+3|D_{J,k}|/4+3|F_{J,k}|/2)$。能量界使用 $\mathsf J_M\preceq u_MI$ 和它们的平方和。前节的正项对数级数仍能在有限步内达到所需半宽；这个预算没有构造达到锐常数的原始试探序列。

**完整周期尾也有收敛的有理包络。** 反复中心化在增大 $J$ 时压低余项；另一种选择是在固定 $J$ 下提高整个周期尾的精度。本段允许 $J=1$，此时没有保留的对数项。先把权重写成正的 Laplace 积分，再令 $x=e^{-\tau}$：

$$
\begin{aligned}
w_j&=\int_0^\infty e^{-j\tau}
             \frac{1-(1+\tau)e^{-\tau}}{\tau}\,d\tau
     =\int_0^1x^{j-1}(1-x)K(x)\,dx,\\
K(x)&=\frac{\int_0^1x^s\,ds-x}{1-x},&
K(0)&=0,&K(1)&=\frac12.
\end{aligned}
$$

第一式来自 $(j+t)^{-2}=\int_0^\infty\tau e^{-(j+t)\tau}\,d\tau$；积分非负，故可交换积分次序。端点取连续延拓。对整数 $a\ge1,p\ge2$，令

$$
\begin{aligned}
P_p(x)&=\sum_{r=0}^{p-1}x^r,&
T_{a,p}&=\sum_{n\ge0}w_{a+np}
       =\int_0^1\frac{x^{a-1}K(x)}{P_p(x)}\,dx,\\
Q_J&=\sum_{r=0}^{11}v_{J+r}T_{J+r,12}.
\end{aligned}
$$

几何级数中的 $1-x$ 与 $1-x^p$ 相消，周期尾因此成为有限个正系数的和。下面同时包住对数核与周期分母，所有积分最后都只剩有理多项式。

定义正有理数

$$
\gamma_n=(-1)^{n+1}\int_0^1\binom{s}{n}\,ds\quad(n\ge1),
\qquad
\gamma_1=\frac12,\quad\gamma_2=\frac1{12},\quad
\gamma_3=\frac1{24},\quad\gamma_4=\frac{19}{720}.
$$

对 $0<s<1$，二项式级数 $(1-(1-y)^s)/y$ 的系数全为正；逐项积分并令 $y\uparrow1$，得到 $\sum_{n\ge1}\gamma_n=1$。所以对整数 $N\ge0$，有

$$
\begin{aligned}
\mathcal U_N(x)&=\frac12-\sum_{m=1}^N\gamma_{m+1}(1-x)^m,&
\mathcal R_N&=\frac12-\sum_{m=1}^N\gamma_{m+1},\\
\mathcal L_N(x)&=\mathcal U_N(x)-\mathcal R_N(1-x)^{N+1},\\
0&\le\mathcal L_N(x)\le K(x)\le\mathcal U_N(x)\le\frac12
                   \qquad(0\le x\le1).
\end{aligned}
$$

确切的遗漏项为 $\sum_{m>N}\gamma_{m+1}(1-x)^m$，不超过 $\mathcal R_N(1-x)^{N+1}$。此外 $\mathcal L_N\ge\mathcal R_N[1-(1-x)^{N+1}]\ge0$。上界随 $N$ 递减，下界随 $N$ 递增，因为 $\mathcal L_{N+1}-\mathcal L_N=\mathcal R_{N+1}x(1-x)^{N+1}\ge0$。

对周期分母，取整数 $L\ge0$ 并写

$$
\begin{aligned}
z_p(x)&=1-\frac{P_p(x)}p,&0&\le z_p(x)\le\frac{p-1}p,\\
H_{p,L}^-(x)&=\frac1p\sum_{\ell=0}^Lz_p(x)^\ell,&
H_{p,L}^+(x)&=H_{p,L}^-(x)+z_p(x)^{L+1},\\
0&<H_{p,L}^-(x)\le P_p(x)^{-1}\le H_{p,L}^+(x)\le1.
\end{aligned}
$$

等式 $P_pH_{p,L}^-=1-z_p^{L+1}$ 和 $P_pH_{p,L}^+-1=z_p^{L+1}(P_p-1)$ 直接证明这两个界。下界递增；上界的相邻差为 $z_p^{L+1}(P_p-1)/p\ge0$，因而递减。于是

$$
\begin{aligned}
b_{a,p}^-(N,L)&=\int_0^1x^{a-1}\mathcal L_N(x)H_{p,L}^-(x)\,dx,\\
b_{a,p}^+(N,L)&=\int_0^1x^{a-1}\mathcal U_N(x)H_{p,L}^+(x)\,dx,\\
b_{a,p}^-(N,L)&\le T_{a,p}\le b_{a,p}^+(N,L),\\
b_{a,p}^+(N,L)-b_{a,p}^-(N,L)
&\le\mathcal R_N\frac{(a-1)!(N+1)!}{(a+N+1)!}
       +\frac1{2a}\left(\frac{p-1}p\right)^{L+1}.
\end{aligned}
$$

宽度估计把两个乘积之差界为 $\mathcal R_N(1-x)^{N+1}+z_p(x)^{L+1}/2$，再积分。每个端点都是有理数；例如多项式 $\sum_i c_ix^i$ 的相应矩为 $\sum_i c_i/(a+i)$。这些区间随 $N,L$ 增大而嵌套，并在固定 $a,p$ 下收敛到 $T_{a,p}$，因为 $0\le\mathcal R_N\le1/2$，阶乘比与几何项均趋零。这是收敛的精度控制，不声称给出更低的位复杂度或在每个小参数处优于中心化包络。

取 $p=12$，将 $b_{J+r,12}^\pm(N,L)$ 的中点与半宽记为 $\overline t_r,\kappa_r$。则

$$
\begin{aligned}
\widehat q^{\mathrm{Lap}}
 &=\sum_{1\le j<J}v_j\left(m_j-\frac1{j+1}\right)
                       +\sum_{r=0}^{11}\overline t_rv_{J+r},\\
\mathcal Z^{\mathrm{Lap}}
 &=\sum_{1\le j<J}[-h_jv_j,h_jv_j]
                       +\sum_{r=0}^{11}[-\kappa_rv_{J+r},\kappa_rv_{J+r}],\\
q-\widehat q^{\mathrm{Lap}}&\in\mathcal Z^{\mathrm{Lap}}.
\end{aligned}
$$

两处半宽分别属于保留对数和周期尾，独立编号。整个包络现在只沿余数方向：合并平行线段后，方向恰在旧表的 $d_2,\ldots,d_{11}$ 中，$d_1$ 的系数为零。共同核使真实系数彼此相关；这里仍取其外包络，不假定它们能独立变化。

**通过同一核耦合留数误差（手工推导）。** 区间包络允许各留数系数分别变化。在 $J=1$ 时，十二个系数实际共享同一个未知函数，因此可以在不改中点的前提下耦合误差。令

$$
\begin{aligned}
B^-&=\mathcal L_NH_{12,L}^-,&
B^+&=\mathcal U_NH_{12,L}^+,\\
B^0&=\frac{B^-+B^+}{2},&
D&=\frac{B^+-B^-}{2},\\
V(x)&=\sum_{r=0}^{11}v_{1+r}x^r,&
q&=\int_0^1V(x)\frac{K(x)}{P_{12}(x)}\,dx,\\
\widehat q^{\mathrm{Lap}}&=\int_0^1V(x)B^0(x)\,dx.
\end{aligned}
$$

多项式 $D$ 非负。将 $[0,1]$ 按有理端点分为区间 $I_1,\ldots,I_m$，记此分割为 $\mathcal P$；选定正有理分配量 $t_i$，使 $\sum_i t_i=1$，并定义

$$
\begin{aligned}
\alpha_i&=\int_{I_i}D(x)\,dx,&
C_i&=\alpha_i\int_{I_i}D(x)V(x)V(x)^{\top}\,dx,\\
C_{\mathcal P}&=\sum_{i=1}^m\frac{C_i}{t_i},&
e&=q-\widehat q^{\mathrm{Lap}},\\
ee^{\top}&\preceq C_{\mathcal P}.
\end{aligned}
$$

为证矩阵不等式，写 $K/P_{12}-B^0=D\xi$，其中 $|\xi|\le1$，在 $D=0$ 处取 $\xi=0$，再令 $e_i=\int_{I_i}VD\xi$。对任意实向量 $y$，加权柯西不等式给出

$$
\begin{aligned}
(y^{\top}e_i)^2&\le\alpha_i\int_{I_i}D(x)(y^{\top}V(x))^2\,dx
                     =y^{\top}C_iy,\\
(y^{\top}e)^2&\le\sum_i\frac{(y^{\top}e_i)^2}{t_i}
                     \le y^{\top}C_{\mathcal P}y.
\end{aligned}
$$

因此，同一个共享误差在所有方向上同时受控。各 $C_i$ 及 $C_{\mathcal P}$ 都是有理半正定矩阵；积分只是多项式矩。某段的误差宽度为零也不影响结论。对任意有理半正定矩阵 $W$ 取迹，即得 $e^{\top}We\le\operatorname{tr}(WC_{\mathcal P})$。特别地，

$$
\mathcal H_M:=\operatorname{tr}(\mathsf J_MC_{\mathcal P}),\qquad
 e^{\top}\mathsf J_Me\le\mathcal H_M.
$$

预先备好 $C_{\mathcal P}$ 的六个不同矩阵元后，每次更新 Gram 矩阵只需计算一个矩阵迹。这个备选预算是上界，不是共享误差集合上的精确最大值。单段积分或任意分配量未必优于区间证书；应保留两项已证上界中的较小者。

取 $N=L=0$，并使用 [@ex-appm-nyman-spatial-four-generators] 中列出的实际 $\mathsf J_4$，便有一个具体比较。此时

$$
D(x)=\frac{12-2x-x^2-\cdots-x^{11}}{48}.
$$

将积分分为四段。直接积分多项式可得，以下有理平方根上界满足 $\operatorname{tr}(\mathsf J_4C_i)<s_i^2$：

| $i$ | $I_i$ | $s_i$ |
| --- | --- | --- |
| $1$ | $[0,1/4]$ | $90/1000$ |
| $2$ | $[1/4,1/2]$ | $107/1000$ |
| $3$ | $[1/2,3/4]$ | $157/1000$ |
| $4$ | $[3/4,1]$ | $187/1000$ |

固定 $t_i=s_i/(\sum_j s_j)$，即 $(t_1,t_2,t_3,t_4)=(90,107,157,187)/541$。区间证书与共享核证书于是满足

$$
\begin{aligned}
\mathcal H_4
 &<\left(\frac{541}{1000}\right)^2
   =\frac{292681}{1000000}<\frac3{10}\\
 &<\frac{3365097145805036581}{10805126043814502400}
   =\mathcal E_4^{\mathrm{Lap}}.
\end{aligned}
$$

区间最大值在由 $n=(1,3,-3)$ 暴露的顶点达到。两个预算使用完全相同的 $\widehat q^{\mathrm{Lap}}$ 和 Gram 逆矩阵。共享核迹本身约为 $0.29061547$，四舍五入到八位小数。单段积分的迹超过 $2/5$，而分配 $t_i=1/4$ 所得值也大于 $\mathcal E_4^{\mathrm{Lap}}$：改进依赖保留分段内的相关性并选择分配量。这些数值都不是真实锚误差。


**四次余数核的最坏能量可精确求出（手工推导）。** 先求首个 Gram 截断处的精确最坏能量，再在下文推广到所有截断点。取 $J=1$，保留上面的多项式 $D$，写成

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

这里 $\mathcal H_4$ 采用上表的四个区间及分配量。共享集合的精确最大值约为 $0.25165707$，保留小数点后八位。这在完全相同的锚点中点下改进了证书，并未求出真实锚点误差。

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

**少一个法平面，只需三十一次能量比较。** 在旧排列中删去 $d_1^\perp$。其余平面在该平面上的截线只有七条不同直线：法向量的后二坐标分别沿 $(1,0),(0,1),(4,3),(8,3),(4,9),(2,3),(8,9)$。七条中心直线分出 $14$ 个区域；逐平面添加时的新区域数等于限制排列的区域数，故删去后剩 $76-14=62$ 个区域，成 $31$ 对相反区域。也可直接计数：新排列有 $18$ 条交轴，其中 $9,6,3$ 条分别属于 $2,3,4$ 个平面，故区域数为 $2+2[9+2\cdot6+3\cdot3]=62$。用下节同一法向量构造、只保留 $d_2,\ldots,d_{11}$，即得到至多 $31$ 个能量值；系数为零时仍然适用。旧的 $38$ 项表也仍有效，只会保留额外候选。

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

新最大值约为 $0.70016145$，保留小数点后八位。单调性始终固定同一个宽度与中点；提高精度后仍须重新计算中点与求解能量。这是共享误差集合的手工精确最大化，不是实际锚误差的测量，也不是独立的 RH 证明。上文的 $31$ 次与 $38$ 次比较表仍只用于 $K=4$。

## M.6.2 用法平面枚举全部顶点

用与误差向量配对的法向量 $n$ 看这个多面体。若 $d_i^{\top}n\ne0$ 对所有 $i$ 成立，其唯一支撑点为

$$
\sigma_i=\operatorname{sgn}(d_i^{\top}n),\qquad
z_\sigma=\sum_{i=1}^{11}\sigma_i a_id_i,\qquad
\max_{e\in\mathcal Z}n^{\top}e
      =\sum_{i=1}^{11}a_i|d_i^{\top}n|.
$$

因而符号只在穿过平面 $d_i^{\perp}$ 时改变。这些平面把法向空间分成有限个开区域。每个区域给出一个顶点；反过来，每个顶点都有一个开集的暴露法向量，可在其中避开全部平面，故不会遗漏。某些 $a_i=0$ 时，不同区域可能给出同一顶点；所有 $a_i>0$ 时，区域与顶点一一对应，因为相对于一个区域的法向量，改变任一生成元符号都会严格减小支撑值。

不需要浮点角度或猜测符号的可行性。以下有理构造给出完整的区域符号表 $\Sigma$。

1. 对每对不同方向取叉积，约去公因子并统一首个非零坐标为正，得到无向交线 $\mathbb R\ell$。令 $I(\ell)=\{i:d_i^{\top}\ell=0\}$。
2. 在横截面 $\ell^\perp$ 中，边界射线是 $\pm(\ell\times d_i)$，$i\in I(\ell)$。选有理非零向量 $p\perp\ell$，以 $(p^{\top}b,(\ell\times p)^{\top}b)$ 为平面坐标。先分上下半平面，再用行列式符号排序，便能得到这些射线的循环顺序。对相邻射线代表 $b,b'$ 取 $t=b+b'$；至少有两条不同边界直线，所以夹角严格小于 $\pi$，$t$ 落在扇区内部。
3. 分别对 $w=\ell,-\ell$ 取正有理数

$$
\epsilon=\min\left(
 \{1\}\cup
 \left\{\frac{|d_k^{\top}w|}{2|d_k^{\top}t|}:
                 k\notin I(\ell),\ d_k^{\top}t\ne0\right\}\right).
$$

法向量 $n=w+\epsilon t$ 不在任何平面上：包含交线的平面由 $t$ 的内部位置决定符号，其余平面的扰动至多为原配对绝对值的一半。收集并去重这些 $n$ 的符号向量即可。

为什么只在交线附近取样就够？三个坐标平面已经属于排列，所以每个区域的闭包都包含在一个闭正交卦限内，是一个满维的尖多面锥。它至少有一条极射线；这条射线位于两张独立平面的交线上。区域在该射线附近对应横截面的一个开扇区，正是上述构造取样的对象。所有取样都在开区域内，且每个区域均被取到，这证明了完整性。

对这十一个方向，两两叉积恰好给出下表 $23$ 条无向交线。第二列列出所有包含该交线的平面编号，因此也能直接核对重合关系。

| $\ell^{\top}$ | $I(\ell)$ |
| --- | --- |
| $(0,0,1)$ | $\{1,2\}$ |
| $(0,1,0)$ | $\{1,3,6,9\}$ |
| $(0,3,-8)$ | $\{1,7\}$ |
| $(0,3,-4)$ | $\{1,4,5\}$ |
| $(0,3,-2)$ | $\{1,10\}$ |
| $(0,9,-8)$ | $\{1,11\}$ |
| $(0,9,-4)$ | $\{1,8\}$ |
| $(1,-3,2)$ | $\{4,10,11\}$ |
| $(1,0,-2)$ | $\{2,4,7,9\}$ |
| $(1,0,0)$ | $\{2,3,5,10\}$ |
| $(1,3,-2)$ | $\{8,9,10\}$ |
| $(2,-3,0)$ | $\{3,4,8\}$ |
| $(2,-3,4)$ | $\{5,7\}$ |
| $(2,3,-4)$ | $\{5,9,11\}$ |
| $(3,-3,-2)$ | $\{4,6\}$ |
| $(3,-3,2)$ | $\{7,10\}$ |
| $(3,0,-2)$ | $\{2,6,8,11\}$ |
| $(3,3,-2)$ | $\{6,10\}$ |
| $(4,-3,0)$ | $\{3,7,11\}$ |
| $(4,3,-4)$ | $\{5,8\}$ |
| $(5,-3,-2)$ | $\{7,8\}$ |
| $(6,-3,-4)$ | $\{6,7\}$ |
| $(6,3,-4)$ | $\{5,6\}$ |

其中 $13$ 条交线各在两张平面上，$6$ 条各在三张平面上，$4$ 条各在四张平面上。逐张加入平面时，新平面被已有平面截出的每条不同直线增加两个区域。最终排列的一条交线若在 $m_\ell=|I(\ell)|$ 张平面中出现，就被计数 $m_\ell-1$ 次。因此

$$
|\Sigma|=2+2\sum_\ell(m_\ell-1)
        =2+2(13+2\cdot6+3\cdot4)=76.
$$

这是对固定方向排列的精确计数。预先生成 $\Sigma$ 后，任何 $J$ 只改变系数 $a_i$。若全部非轴向系数也为正，多面体恰有 $76$ 个顶点；否则顶点数不会增加。

## M.6.3 三十八个能量值与有限停止

设 $W$ 为任意有理对称正半定矩阵。凸二次型在多面体上可于顶点取到最大值；又因 $z_{-\sigma}=-z_\sigma$，只需取 $\Sigma_+=\{\sigma\in\Sigma:\sigma_1=1\}$ 中的 $38$ 个代表：

$$
\max_{e\in\mathcal Z}e^{\top}We
       =\max_{\sigma\in\Sigma_+}z_\sigma^{\top}Wz_\sigma.
$$

系数为零、重合顶点或奇异 $W$ 均不影响等式。按模 $12$ 汇总需要 $O(J)$ 次有理算术操作；固定符号表和顶点算好后，每次更换 $W$ 至多比较 $38$ 个有理能量值。这是算术操作数的结论，不是关于输入位长的界。

应用于前节的实际 Gram 逆矩阵，令

$$
\begin{aligned}
A_M&=\sum_{1\le j<M}\frac{v_jv_j^{\top}}{j(j+1)},&
A&=\sum_{j\ge1}\frac{v_jv_j^{\top}}{j(j+1)},&
\mathsf J_M&=A_M^{-1},\\
\mathcal E_M^{\mathrm{sp}}
 &:=\max_{\sigma\in\Sigma_+}
                     z_\sigma^{\top}\mathsf J_Mz_\sigma,&
\varepsilon&:=\sum_{i=1}^{11}a_i|d_i|.
\end{aligned}
$$

这里 $M\ge4$；前三个余数行的行列式为 $1/4$，所以 $A_4$ 正定。始终固定 $J,m_j,h_j,\widehat q,\mathcal Z$，则逆矩阵序与有限项取极限给出

$$
\begin{aligned}
(q-\widehat q)^{\top}A^{-1}(q-\widehat q)
 &\le\mathcal E_M^{\mathrm{sp}}
 \le\max_{|e|\le\varepsilon}e^{\top}\mathsf J_Me,\\
\mathcal E_{M+1}^{\mathrm{sp}}
 &\le\mathcal E_M^{\mathrm{sp}},&
\mathcal E_M^{\mathrm{sp}}
 &\downarrow\mathcal E_\infty^{\mathrm{sp}}
 :=\max_{e\in\mathcal Z}e^{\top}A^{-1}e.
\end{aligned}
$$

有限停止预算也可直接保留。取有理 $g>0$ 满足 $A_4\succeq gI$，并令

$$
\begin{aligned}
B&=\|\beta\|_{\ell^2}^2=\frac{181}{144},&
u_M&=\min\{1/g,\operatorname{tr}\mathsf J_M\},\\
\mathcal F_M&=\widehat q^{\top}\mathsf J_M\widehat q,&
\vartheta_M&=\frac{Bu_M}{M},&
\mathcal S_M^{\mathrm{sp}}
 &=\mathcal E_M^{\mathrm{sp}}+\vartheta_M\mathcal F_M .
\end{aligned}
$$

令 $\mathsf B=[e_k^{(4)}-e_1^{(4)}/k]_{k=2}^4$，$r_M=e_1^{(4)}-\mathsf B\mathsf J_M\widehat q$，$a=(1,1/2,1/3,1/4)^{\top}$。则 $a^{\top}r_M=1$。前节的能量分裂将锚点误差和遗漏 Gram 能量分别估计，故对归一化最小范数方向 $w_*$ 有

$$
\|T_4r_M-w_*\|_2^2\le\mathcal S_M^{\mathrm{sp}},
\qquad
\mathcal S_M^{\mathrm{sp}}\downarrow
                     \mathcal E_\infty^{\mathrm{sp}}.
$$

确实，$0\preceq A-A_M\preceq(B/M)I\preceq\vartheta_MA_M$，分裂式给出的两项分别不超过 $\mathcal E_M^{\mathrm{sp}}$ 和 $\vartheta_M\mathcal F_M$。三者 $\mathcal E_M^{\mathrm{sp}},u_M,\mathcal F_M$ 都非增，且 $u_M\le1/g$、$\vartheta_M\to0$，从而得到单调性与极限。

若有理容差 $\eta>0$ 和某个 $M_0\ge4$ 满足 $\Delta_0:=\eta^2-\mathcal E_{M_0}^{\mathrm{sp}}>0$，则每个满足下式的整数截断均通过：

$$
M\ge M_0,\qquad
M\ge\frac{Bu_{M_0}\mathcal F_{M_0}}{\Delta_0}
\quad\Longrightarrow\quad
\mathcal S_M^{\mathrm{sp}}\le\eta^2.
$$

只要 $\eta^2>\mathcal E_\infty^{\mathrm{sp}}$，这样的有限 $M_0$ 就存在。这里停止的是可计算证书；实际误差不必逐步递减。若更换锚点或其误差集合，须重新计算证书。

周期均值包络也适用同一证明：固定 $J,m_j,h_j,\widehat q^{\mathrm{per}},\mathcal Z^{\mathrm{per}}$，用其新系数生成 $z_\sigma$，并重新计算 $\mathcal F_M$。得到 $\mathcal E_M^{\mathrm{per}}$、$\mathcal S_M^{\mathrm{per}}$ 及相同的单调性和严格余量停止界。特别地，若 $h_j\le J^{-3}$ 且

$$
J^4>\frac{23125\,u_4}{9216\eta^2},
$$

则 $M_0=4$ 已有正的锚点余量，随后上述有限 Gram 截断预算保证停止。这里更换了锚点，所以不能沿用旧的 $\mathcal F_M$。

二次中心化的包络同样适用：固定 $\widehat q^{(2)},\mathcal Z^{(2)}$，用其系数定义 $\mathcal E_M^{(2)},\mathcal S_M^{(2)}$，并重新计算 $\mathcal F_M$。若 $h_j\le J^{-4}$ 且

$$
J^6>\frac{191789\,u_4}{57600\eta^2},
$$

则 $M_0=4$ 已有严格正余量，以上单调性和有限停止预算随即成立。更换锚点精度时须重新开始这项固定数据的论证。

三次中心化时，固定 $\widehat q^{(3)},\mathcal Z^{(3)}$，用新中点重新计算 $\mathcal F_M$。同一论证给出 $\mathcal S_M^{(3)}=\mathcal E_M^{(3)}+\vartheta_M\mathcal F_M$ 的单调性与有限停止界。若 $h_j\le J^{-5}$ 且

$$
J^8>\frac{47597101\,u_4}{8294400\eta^2},
$$

则 $M_0=4$ 已有严格正的锚点余量，以上 Gram 截断预算保证停止。提高锚点精度时须使用新数据重新开始固定包络的论证。

完整周期尾方案也接入同一停止论证：固定 $J,N,L$、保留对数区间以及 $\widehat q^{\mathrm{Lap}},\mathcal Z^{\mathrm{Lap}}$，以至多 $31$ 项定义 $\mathcal E_M^{\mathrm{Lap}}$，并用新中点重算 $\mathcal F_M$。特别取 $J=1$，没有保留对数误差。令

$$
D_{N,L}=\frac{\mathcal R_N}{N+2}+\frac12\left(\frac{11}{12}\right)^{L+1}.
$$

各个周期系数区间的宽度不超过 $D_{N,L}$。由于 $\sum_{r=0}^{11}v_{1+r}=6\beta$，每个误差满足 $|e|\le3\beta D_{N,L}$，故

$$
\mathcal E_4^{\mathrm{Lap}}\le\frac{181}{16}u_4D_{N,L}^2.
$$

固定任意正有理容差 $\eta$，增大 $N,L$ 直到右端严格小于 $\eta^2$，就得到 $M_0=4$ 的正余量；随后固定该锚点，原有 Gram 截断预算保证有限停止。这里锚点精度可在固定胞元截断下收敛；它与中心化方案相比改变了中点和误差集合，不能沿用旧的求解能量，也不把包络能量当作实际误差。

对 $J=1$ 的共享核备选界，还须固定有理分割与正分配量。因 $C_{\mathcal P}\succeq0$ 固定，逆序关系使 $\mathcal H_M$ 单调不增，并收敛到 $\operatorname{tr}(A^{-1}C_{\mathcal P})$。定义

$$
\begin{aligned}
\mathcal E_M^{\mathrm{shared}}
 &:=\min\{\mathcal E_M^{\mathrm{Lap}},\mathcal H_M\},&
\mathcal S_M^{\mathrm{shared}}
 &:=\mathcal E_M^{\mathrm{shared}}+\vartheta_M\mathcal F_M,\\
\mathcal E_M^{\mathrm{shared}}
 &\downarrow\min\{\mathcal E_\infty^{\mathrm{Lap}},
                    \operatorname{tr}(A^{-1}C_{\mathcal P})\},&
\mathcal S_M^{\mathrm{shared}}
 &\downarrow\mathcal E_\infty^{\mathrm{shared}}.
\end{aligned}
$$

其中 $\mathcal E_\infty^{\mathrm{shared}}$ 表示上一行的最小值。两项能量界控制同一个真实锚误差，因此能量分拆与有限停止论证可直接将 $\mathcal E_M^{\mathrm{sp}}$ 换为 $\mathcal E_M^{\mathrm{shared}}$；在 Gram 截断公式中使用 $\Delta_0=\eta^2-\mathcal E_{M_0}^{\mathrm{shared}}>0$ 即可。极限值是已证上界，未必等于真实能量或共享误差集合上的精确最大值。最小值不超过 $\mathcal E_M^{\mathrm{Lap}}$，故原有精度保证仍然成立。改动 $N,L$ 会改变中点，须重算 $\mathcal F_M$；改动分割或分配量后，也须先固定新数据才能使用单调性。


对同一固定的 $D$，精确最大值 $\mathcal K_{D,M}$ 不超过前面的任一预算：区间包络包含 $\mathcal C_D$，面板矩阵界也适用于 $\mathcal C_D$ 的每个成员。将固定的首截断上界替换为当前最大值，定义

$$
\begin{aligned}
\mathcal E_M^{\mathrm{pos}}
 &:=\mathcal K_{D,M},&
\mathcal S_M^{\mathrm{pos}}
 &:=\mathcal E_M^{\mathrm{pos}}+\vartheta_M\mathcal F_M,\\
\mathcal S_M^{\mathrm{pos}}
 &\downarrow b_D^{\top}A^{-1}b_D.
\end{aligned}
$$

固定锚点时，逆序性使 $\mathcal K_{D,M}$ 单调不增，$A_M\to A$ 给出所述极限。沿用上面的有限停止式，改取 $\Delta_0=\eta^2-\mathcal E_{M_0}^{\mathrm{pos}}>0$ 即可。极限锚点项是 $\mathcal C_D$ 在 $A^{-1}$ 能量下的精确最大值，未必等于真实误差。当 $N,L\to\infty$ 时，$\int_0^1D\,dx\to0$，于是五个非负矩与 $\mathcal K_D$ 均趋零，任意正容差最终都有正锚点余量。精度改变后仍须重新计算中点与 $\mathcal F_M$，再固定数据使用停止式。


::: {.example #ex-appm-nyman-spatial-four-generators title="同一 Gram 矩阵下的尾部包络（手工推导）"}
取 $J=2$、$m_1=49/72$、$h_1=1/72$。正项对数级数给出 $2/3\le\log2\le25/36$，所以这些参数合法。此时只有三个尾部坐标线段和一条对数线段非零，恰有 $14$ 个几何顶点、$7$ 对相反顶点。实际矩阵及最大值为

$$
\begin{aligned}
\mathsf J_4&=
 \begin{pmatrix}
14&-2&-28/3\\
-2&20&-44/3\\
-28/3&-44/3&248/9
\end{pmatrix},&
\varepsilon&=\left(\frac{19}{144},\frac{37}{216},
                                  \frac{55}{288}\right)^{\top},\\
z_*&=\left(\frac{19}{144},\frac{37}{216},
                                 -\frac{53}{288}\right)^{\top},&
\mathcal E_4^{\mathrm{sp}}
 &=z_*^{\top}\mathsf J_4z_*=\frac{7909}{2592}
   <\frac{18517}{5832}
    =\max_{|e|\le\varepsilon}e^{\top}\mathsf J_4e .
\end{aligned}
$$

两者之差为 $2887/23328$。这比较的是同一锚点中点所配的两个认证集合；不测定实际对数误差。通用表仍正确，但去重后这里只需比较 $7$ 个能量值。

在同样的 $J=2,m_1,h_1$ 下，周期均值方案改用尾部中点 $\mu\overline s_2=5\mu/24$。它有五条非零生成线段、$22$ 个顶点和 $11$ 对相反顶点；精确计算为

$$
\begin{aligned}
\widehat q^{\mathrm{per}}
 &=\left(\frac{41}{288},\frac7{54},\frac{71}{576}\right)^{\top},&
\varepsilon^{\mathrm{per}}
 &=\left(\frac{11}{288},\frac5{108},\frac{35}{576}\right)^{\top},\\
 z_*^{\mathrm{per}}
 &=\left(\frac5{288},\frac1{54},-\frac{31}{576}\right)^{\top},&
\mathcal E_4^{\mathrm{per}}
 &=\frac{157}{1152}<\frac{13241}{46656}
   =\max_{|e|\le\varepsilon^{\mathrm{per}}}e^{\top}\mathsf J_4e.
\end{aligned}
$$

同样的数据代入二次中心化公式则给出

$$
\begin{aligned}
\widehat q^{(2)}
 &=\left(\frac{41}{288},\frac{61}{432},\frac5{36}\right)^{\top},&
\varepsilon^{(2)}
 &=\left(\frac{329}{11520},\frac{653}{17280},
                          \frac{1007}{23040}\right)^{\top},\\
\mathcal E_4^{(2)}
 &=\frac{8761987}{66355200}
   <\frac{23895217}{149299200}
    =\max_{|e|\le\varepsilon^{(2)}}e^{\top}\mathsf J_4e.
\end{aligned}
$$

例如最大值在 $z=(-163/5760,-647/17280,847/23040)^{\top}$ 取到。右侧坐标盒与 $\mathcal Z^{(2)}$ 使用同一中点，两者之差为 $3344597/119439360$。这个算例直接代入实际半宽。

每一次相关包络与坐标盒的比较都使用同一中点；不同尾部方案之间的比较则同时改变了尾部中点和误差集合，不能解释为旧候选向量在相同中点下的误差改善。所有数字仍是包络最坏能量，不是实际锚点误差。

:::

三维几何把有限锚点计算从逐对数符号的指数枚举中解脱出来，同时保留方向与停止预算。回到[有理平衡构造](appendix-m-nyman-gram-certificates.md)，它只替换有限方向证书的锚点项；构造达到锐常数的原始试探序列、独立 RH 证明及零点单重性仍须各自的额外论证。
