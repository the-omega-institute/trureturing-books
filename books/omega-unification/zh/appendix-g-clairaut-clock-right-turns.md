# 同一 Clairaut 时钟下的一次与两次直角转向 {#ou-clairaut-clock-right-turns}

在正则极小圆弧边界的固定有向子午—方位截面中，一条具有一次真正内部直角转向的路径与一条具有两次这种转向的路径，可以有相同的空间端点，并且作为弧长函数的完整因果时钟也相同。下面给出这种情形的精确分类。端点匹配有两个分支；它们的并集存在，当且仅当归一化 Clairaut 大小满足 $k_*<k<1/\sqrt2$，其中 $k_*$ 是下文定义的唯一积分方程根，且

$$
                         0.58937<k_*<0.58938.
$$

端点预先给定时，仍须满足精确的分支方程。每一对合格路径都有非零的有向 Levi–Civita 输运差。在分别锚定于两个端点的法向相融度曲线中，一条处处相同，另一条则能区分两条路径。

## 设置与精确分类 {#ou-clairaut-clock-setting}

令

$$
 u_0=\frac{\pi}{4\sqrt2},\qquad r=\frac{\sqrt2-1}{2},\qquad
 f(u)=\frac{\sqrt2\cos(\sqrt2u)-1}{2},\qquad
 U(u)=\frac{1+\sqrt2\sin(\sqrt2u)}2.
$$

嵌入 $X(u,\varphi)=(U(u),f(u)\cos\varphi,f(u)\sin\varphi)$ 的定义域为 $|u|<u_0$，物理方位角为 $\varphi\in\mathbb R/(2\pi\mathbb Z)$，其度量为

$$
 g=du^2+f(u)^2d\varphi^2,
 \qquad(e_1,e_2)=(\partial_u,f^{-1}\partial_\varphi).
$$

事实上，$U'=\cos(\sqrt2u)$、$f'=-\sin(\sqrt2u)$，所以子午方向导数的范数为一。该截面就是实际圆弧体的全测地截面 [G]。下文所有路径均以单位弧长 $s\in[0,S]$ 参数化，由有限条测地线段组成，并且在每一点都有 $\dot u>0$，包括两端的单侧导数。每个角点都是直角；计数的转向必须严格位于出发点与到达点之间。光滑经过一个可能的角点不算转向。空间路径不必是 $C^1$ 的，但共同标量时钟是 $C^1$ 的。

对 $0<p<r/\sqrt2$，由下式唯一定义 $a,u_*>0$：

$$
 f(a)=\sqrt2p,\quad f(u_*)=p,\quad 0<a<u_*<u_0,
 \qquad H_p(u)=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}.
$$

任取满足下式的子午出发位置与到达位置：

$$
                 -u_*<u_-<-a<a<u_+<u_*,                 \tag{1}
$$

记

$$
 L=\int_{u_-}^{-a}H_p\,du,\quad
 B=\int_{-a}^{a}H_p\,du,\quad
 R=\int_a^{u_+}H_p\,du,\quad
 T=\int_a^{u_*}H_p\,du.                                \tag{2}
$$

最后一个积分是收敛的反常积分。将出发方位角归一化为零，以 $\Delta\in\mathbb R/(2\pi\mathbb Z)$ 表示给定的有向到达方位角。符号词记录 $d\varphi/du$ 的符号，分别对应 $-a,a$ 分出的三个区间，即使路径在某个分点处光滑，也保留该分点。

::: {.theorem #thm-ou-clairaut-clock-right-turns title="共同时钟分类" status="written-proof" proof="pf-ou-clairaut-clock-right-turns" repository="https://github.com/the-omega-institute/trureturing-books" source="Common-clock classification theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4687"}

一次转向路径 $\Gamma_1$ 与两次转向路径 $\Gamma_2$ 具有上述给定空间端点以及共同的 $C^1$ 因果弧长时钟，当且仅当该时钟具有同一个大小 $p$、满足 (1)，且对 $\sigma=+1$ 或 $-1$，下表中有一行成立：

| 分支 | 精确尾段条件 | $\Gamma_1$ 的符号词 | $\Gamma_2$ 的符号词 | 所需 $\Delta\pmod{2\pi}$ |
|---|---|---|---|---|
| 右尾段 | $R=B$ | $\sigma(+,+,-)$ | $\sigma(+,-,+)$ | $\sigma L$ |
| 左尾段 | $L=B$ | $\sigma(-,+,+)$ | $\sigma(+,-,+)$ | $\sigma R$ |

时钟条件是以下精确检验，而非任意选取一个 $C^1$ 函数。给定 $U\in C^1([0,S])$，要求 $0<U<1$，并恢复

$$
 u(s)=\frac1{\sqrt2}\arcsin\frac{2U(s)-1}{\sqrt2}.
$$

其取值必须位于正则坐标图中，具有指定的子午端点，并对某个常数 $p\ge0$ 满足

$$
 \dot u=\sqrt{1-\frac{p^2}{f(u)^2}}>0,
 \qquad
 \dot U=\cos(\sqrt2u)\sqrt{1-\frac{p^2}{f(u)^2}}.       \tag{3}
$$

等价地，$0<\dot u\le1$ 且 $f(u)\sqrt{1-\dot u^2}$ 为常数。特别地，$p<\min_{[u_-,u_+]}f$，并且

$$
 S=\int_{u_-}^{u_+}\frac{du}{\sqrt{1-p^2/f(u)^2}}.       \tag{4}
$$

对于定理中的路径对，$p$ 必须为正且小于 $r/\sqrt2$。若未指定时钟曲线，(3)–(4) 就给出该曲线；若已经指定，则上述检验是必要的。因此，这一定理同时给出共同时钟的存在性判据，而不只是以已找到时钟为前提的判据。

右尾段分支的出发切向量相同；左尾段分支的出发切向量具有相反的方位分量，因而彼此不同。再要求初始切向量相同，便恰好只保留右尾段分支。若给定截面标架中的前向单位初始切向量 $(c,t)$，则除 (3) 外，还固定了 $p=f(u_-)|t|$，并在该分支中固定了 $\sigma=\operatorname{sgn}t$。

合格子午区间的并集与交集如下。固定 $p$，定义 $W_p(x)=\int_a^xH_p\,du$，其中 $a<x<u_*$。它严格递增，值域为 $(0,T)$。当 $B<T$ 时，存在唯一 $b\in(a,u_*)$ 使 $W_p(b)=B$。两个族恰好为

$$
 \mathcal I_R=\{[-x,b]:a<x<u_*\},\qquad
 \mathcal I_L=\{[-b,y]:a<y<u_*\}.                       \tag{5}
$$

不要求切向量匹配时，区间族为 $\mathcal I_R\cup\mathcal I_L$；其交集只有区间 $[-b,b]$。给定方位角 $\Delta=\sigma d$、$0<d<T<\pi$ 时，两个候选区间恰好是 $[-W_p^{-1}(d),b]$ 与 $[-b,W_p^{-1}(d)]$；两者重合，当且仅当 $d=B$。因此，端点可自由选取时，可能的方位角组成 $(-T,0)\cup(0,T)$，按模 $2\pi$ 理解。若 $B\ge T$，两个族都为空。对于固定的子午端点，令 $m=\min(-u_-,u_+)$、$M=\max(-u_-,u_+)$。必有 $u_-<0<u_+$，而允许两次内部转向的大小参数开区间为

$$
 \left(\frac{f(m)}{\sqrt2},\ \min\{f(M),r/\sqrt2\}\right). \tag{6}
$$

匹配还要求 $p>rk_*$、一个精确尾段方程以及表中给出的方位角。仅有全局阈值不能判定一个固定端点对。

:::

::: {.proof #pf-ou-clairaut-clock-right-turns}

## 时钟与端点的证明 {#ou-clairaut-clock-endpoint-proof}

在每条测地线段上，Clairaut 方程与单位速度条件给出

$$
 f^2\dot\varphi=c,\qquad \dot u^2+\frac{c^2}{f^2}=1.
$$

在接点处，$C^1$ 时钟使两侧的 $\dot u=\dot U/\cos(\sqrt2u)$ 相同，所以 $|c|$ 相同。另一条路径具有同一个时钟，故该大小在另一条路径上也相同。这就以单一的 $p$ 得到 (3)。当 $p>0$ 时，线段上有 $c=\sigma p$，单位切向量为 $(\sqrt{1-p^2/f^2},\sigma p/f)$。同号给出相同切向量。异号切向量垂直，当且仅当 $1-2p^2/f^2=0$，即位于 $-a,a$。严格递增的 $u$ 至多经过每个位置一次。因此，两次真正的内部转向迫使 (1) 成立，符号词为 $\pm(+,-,+)$；一次转向的符号词为 $\pm(+,+,-)$ 或 $\pm(+,-,-)$。

反过来，求解 (3)，在每个带符号区间上令 $d\varphi/du=\sigma H_p$，并采用表中的符号词。于是 $f^2\dot\varphi=\sigma p$；对 (3) 求导给出另一条测地线方程 $\ddot u=p^2f'/f^3=ff'\dot\varphi^2$。因此，各段都是单位速测地线，指定的符号切换为直角，而 (1) 保证这些角点严格位于内部。(3) 的右端在整个闭路径区间上光滑且为正，所以所得共同 $U(s)$ 是 $C^1$ 的，包括跨越角点处以及两个端点。

下文将证明 $0<L,R<T<\pi$ 且 $0<B<\pi$。一次转向的方位角总和为 $\pm(L+B-R)$、$\pm(L-B-R)$，两次转向的总和为 $\pm(L-B+R)$。将每个一次转向符号词与固定符号的两次转向词比较，所得差值除整体符号外为

$$
                  2(B-R),\quad 2L,\quad 2R,\quad 2(L-B).
$$

每个差值的绝对值都小于 $2\pi$。因此，模 $2\pi$ 相等就迫使通常意义的相等；尾段为正排除了中间两种情况。余下的情况恰好给出表中的两行及两个方向。这也证明了 (5)、其交集以及切向量结论。公式 (6) 正是 $a<m$，即 $\sqrt2p>f(m)$，再加上 $p<f(M)$ 与 $a>0$。

被排除的边界情形不可忽略。当 $p=0$ 时，(3) 给出 $\dot u=1$ 的子午线，没有直角转向。当 $p>r/\sqrt2$ 时，不存在直角符号切换的位置；当 $p=r/\sqrt2$，即 $k=1/\sqrt2$ 时，只剩唯一位置 $u=0$，因而至多一次转向。端点处即使恰是可能的转向位置，也不提供内部转向。位于 $|u|=u_*$ 的端点满足 $\dot u=\dot U=0$，被严格前向条件排除。这些约定适用于任意起止位置，并不限于对称区间。

## 唯一阈值及其证书 {#ou-clairaut-clock-threshold}

记 $k=p/r\in(0,1/\sqrt2)$。在正子午半轴上，

$$
 (f')^2=2(r-f)(1+r+f),\qquad r(1+r)=\tfrac14.
$$

令 $y=f/r$，则正向方位角测度为

$$
 \frac{k\,dy}{y\sqrt{y^2-k^2}\sqrt{2r(1-y)(1+r+ry)}}.
$$

使用递增代换

$$
 y=\frac{k}{\sqrt{\cos^2t+k^2\sin^2t}},\quad 0\le t\le\pi/2.
$$

它将 $y=k,\sqrt2k,1$ 分别映为 $t=0,\tau,\pi/2$，其中

$$
 \tau=\arcsin\frac1{\sqrt{2(1-k^2)}}.
$$

由于 $k\,dy/(y\sqrt{y^2-k^2})=\sqrt{1-y^2}\,dt$，约去 $\sqrt{1-y}$ 后得到

$$
 g_k(t)=\sqrt{\frac{1+y}{2r(1+r+ry)}},\qquad
 T(k)=\int_0^\tau g_k(t)\,dt,\quad
 B(k)=2\int_\tau^{\pi/2}g_k(t)\,dt.                    \tag{7}
$$

这就消除了端点奇性。在内部，$y$ 与 $g_k$ 都随 $t$ 严格递增。此外，

$$
 \sqrt2\le g_k(t)\le G:=\sqrt{2+\sqrt2}<2,\qquad
                       \pi/4<\tau<\pi/2.
$$

因此 $T<G\pi/2<\pi$、$B<G\pi/2<\pi$，上文使用的尾段界随之成立。

唯一性证明须区分两个参数范围。若 $0<k\le1/\sqrt3$，则 $\tau\le\pi/3$，由权重严格递增可得

$$
 \frac BT>
 \frac{2(\pi/2-\tau)g_k(\tau)}{\tau g_k(\tau)}\ge1.    \tag{8}
$$

对后一个范围，固定 $t$ 计算

$$
 h_k(t):=\partial_k\log g_k(t)
 =\frac{y(1-y)}{2k(1-k^2)(1+r+ry)}.
$$

对 $y$ 求导，函数 $w(y)=y(1-y)/(1+r+ry)$ 的导数为

$$
 w'(y)=\frac{(1+r)(1-2y)-ry^2}{(1+r+ry)^2}.
$$

该导数在下列位置之前为正、之后为负：

$$
 y_c=\frac1{1+\sqrt{(1+2r)/(1+r)}}<\tfrac12.
$$

特别地，若 $k\ge1/2$，则 $h_k(t)$ 随 $t$ 严格递减。若 $k<y_c$，它先增后减；这一论证并未断言 $B/T$ 在整个小 $k$ 范围内递减。令 $V=B/2$。在 (7) 的光滑积分下求导，得到

$$
 \frac{d}{dk}\log\frac BT
 =\langle h_k\rangle_{[\tau,\pi/2]}
  -\langle h_k\rangle_{[0,\tau]}
  -g_k(\tau)\tau'\left(\frac1V+\frac1T\right)<0
                                                        \tag{9}
$$

其中 $1/2\le k<1/\sqrt2$；平均值以正权重 $g_k\,dt$ 计算，且 $\tau'>0$。平均值之差与移动边界项都具有所示的严格符号。正性范围 (8) 与这一单调范围重叠。

为完整起见，由控制收敛可得 $B/T\to2$，其中 $k\downarrow0$。在上端令 $\delta=1/\sqrt2-k$、$A_0=\int_0^{\pi/2}g_{1/\sqrt2}(t)\,dt>0$，则

$$
 \ell:=\pi/2-\tau=\sqrt{2\sqrt2\,\delta}+O(\delta^{3/2}),\qquad
 B=2G\sqrt{2\sqrt2\,\delta}+O(\delta^{3/2}),
$$

因为 $g_k(\pi/2)=G$，且在此端点附近一致地有 $g_k(t)-G=O((\pi/2-t)^2)$。由对 $k$ 的光滑依赖可得 $\int_0^{\pi/2}g_k=A_0+O(\delta)$。所以

$$
 B-T=-A_0+3G\sqrt{2\sqrt2\,\delta}+O(\delta)<0
                                                        \tag{10}
$$

在上端附近成立。(8)–(10) 证明存在唯一根 $k_*$ 使 $B=T$，根下方有 $B>T$，根上方有 $B<T$。等号也必须排除：前向端点满足 $L,R<T$，所以 $B=T$ 将要求一个被禁止的转折端点。因此，存在某些合适端点，当且仅当 $k_*<k<1/\sqrt2$；这一阈值是关于端点存在性的阈值。

定位唯一根所需的有限数值输入，是[下文](#ou-clairaut-clock-certificate)原样给出的 `bracket.c`。它使用 128 位精度的 FLINT Arb 球算术，输入为精确有理数 $58937/100000,58938/100000$，并在 (7) 的两个角度区间上分别划分 32768 个等长小区间。对于递增权重，令 $n=32768$、$t_i=a+i(b-a)/n$，则

$$
 D^-_{[a,b]}=\frac{b-a}{n}\sum_{i=0}^{n-1}g_k(t_i)
 \le\int_a^b g_k\le
 D^+_{[a,b]}=\frac{b-a}{n}\sum_{i=1}^{n}g_k(t_i).
$$

因此，程序的 `lower` 包含 $2D^-_{[\tau,\pi/2]}-D^+_{[0,\tau]}$，`upper` 包含 $2D^+_{[\tau,\pi/2]}-D^-_{[0,\tau]}$。有理数除法、$r,\pi,\tau$、分点、权重与求和均使用包围精确值的球运算。整个下界球为正、整个上界球为负，才确立所需的严格符号；仅有打印出的十进制中点并不是证书。该证书以 Apple clang 21.0.0 和 FLINT 3.6.0 重新构建，程序退出码为 **0**，输出如下：

```text
58937/100000: lower [4.417342545442041e-5 +/- 3.90e-21], upper [4.891321015880299e-5 +/- 3.13e-21]
58938/100000: lower [-4.653214477134254e-5 +/- 3.16e-21], upper [-4.179249280891062e-5 +/- 3.16e-21]
program_exit=0
```

特别地，安全的向外界为：在较小有理数处，$B-T>4.4173425454420\,10^{-5}$；在较大有理数处，$B-T<-4.1792492808909\,10^{-5}$。复现时，将[完整证书](#ou-clairaut-clock-certificate)保存为 `bracket.c`，然后运行：

```sh
cc -O2 -Wall -Wextra -Wpedantic -I/opt/homebrew/include bracket.c \
  -L/opt/homebrew/lib -lflint -lmpfr -lgmp -o .bracket-replay
./.bracket-replay
replay_status=$?
printf 'program_exit=%s\n' "$replay_status"
rm -f .bracket-replay
test "$replay_status" -eq 0
```

其他安装方式只需将头文件与库的路径前缀替换为相应 FLINT 3.x 的位置。分段线性（PL）复现采用通过相同精确节点权重的仿射插值函数：其积分为 $M=(D^-+D^+)/2$，误差至多为 $E=(D^+-D^-)/2$。因此，$\widetilde F=2M_{[\tau,\pi/2]}-M_{[0,\tau]}$ 满足 $|(B-T)-\widetilde F|\le2E_{[\tau,\pi/2]}+E_{[0,\tau]}$，给出完全相同的上下包围和。单调性已足以保证这一 PL 误差界，无须任何未经证明的凸性假设。路径本身也可在共同变量 $w=\int_{u_-}^{u}H_p\,du$ 下以分段线性方位角复现：采用定理表中的带符号斜率，再由 (3) 恢复弧长。

## 有向输运与端点法向曲线 {#ou-clairaut-clock-readings}

截面的联络为

$$
 \nabla e_1=f'\,d\varphi\,e_2,\qquad
 \nabla e_2=-f'\,d\varphi\,e_1,
$$

所以平行向量的标架角变化为 $-\int f'\,d\varphi$ [G]。在角点处不额外旋转被携带向量。令

$$
 Q(u)=\arccos\frac p{f(u)},\quad q_-=Q(u_-),\quad q_+=Q(u_+),
 \qquad 0<q_\pm<\pi/4,
$$

于是 $Q'=f'H_p$ 且 $Q(-a)=Q(a)=\pi/4$。令 $\alpha_j$ 为平行输运 $P_j$ 的有向角，其中输运沿 $\Gamma_j$ 进行，角度在端点截面标架中表示。对 $-\sigma\,dQ$ 求和得到下表中所有符号，也包括非对称端点：

| 分支 | $\alpha_1$ | $\alpha_2$ | 角 $D=\alpha_2-\alpha_1$（对应 $P_1^{-1}P_2$） |
|---|---|---|---|
| $R=B$ | $\sigma(q_-+q_+-\pi/2)$ | $\sigma(q_--q_+)$ | $\sigma(\pi/2-2q_+)$ |
| $L=B$ | $\sigma(\pi/2-q_--q_+)$ | $\sigma(q_--q_+)$ | $-\sigma(\pi/2-2q_-)$ |

在任一分支中，被约束端点都满足 $|u|=b$，所以

$$
 |D|=J=\frac\pi2-2Q(b)\in(0,\pi/2),\qquad
 \sin J=\frac{2p^2}{f(b)^2}-1=\frac{f(a)^2}{f(b)^2}-1>0. \tag{11}
$$

这是实际的有向分离，不存在绕圈歧义。将 $P_1^{-1}P_2e_1$ 与原路折返的结果比较，沿 $e_2$ 读数，分别得到 $\sin D$ 与零。两者的闭标量误差区间不相交，当且仅当 $\varepsilon<\sin J/2$；等号时，中点与两者都相容。也可以比较任意共同单位指针在终点的像，其欧氏距离为 $2\sin(J/2)$，因此闭向量误差球分离，当且仅当 $\varepsilon<\sin(J/2)$。

环境空间中的单位法向量及其与锚点 $C=(u_C,\varphi_C)$ 的相融度为

$$
 N(u,\varphi)=(\sin(\sqrt2u),\cos(\sqrt2u)\cos\varphi,
                            \cos(\sqrt2u)\sin\varphi),
$$

$$
 q_C(u,\varphi)=s_Cs(u)+c_Cc(u)\cos(\varphi-\varphi_C),\quad
 s(u)=\sin(\sqrt2u),\quad c(u)=\cos(\sqrt2u),             \tag{12}
$$

其中 $s_C=s(u_C)$、$c_C=c(u_C)>0$。这直接由嵌入导出，并与 [E] 中的固定起点相融度一致。令 $A=(u_-,0)$、$E=(u_+,\Delta)$，记 $s_\pm=s(u_\pm)$、$c_\pm=c(u_\pm)$，并以 $q_{C,j}(u)$ 表示路径 $j$ 上的完整相融度曲线。这些原始相融度全局有定义，包括等于零或为负的情形。

逐段曲线如下。在左区间记 $x=\int_{u_-}^{u}H_p(v)\,dv$，在中区间记 $t=\int_{-a}^{u}H_p(v)\,dv\in[0,B]$，在右区间记 $z=\int_a^{u}H_p(v)\,dv\in[0,R]$。右尾段分支 $R=B$ 的两个方位角为

$$
 (\varphi_1,\varphi_2)=\sigma
 \begin{cases}
 (x,x)&u_-\le u\le-a,\\
 (L+t,L-t)&-a\le u\le a,\\
 (L+B-z,L-B+z)&a\le u\le u_+.
 \end{cases}
$$

此时 $\Delta=\sigma L$。两条路径在 $-a$ 之前相同，此后关于方位角 $\Delta$ 互为反射。因此在整个区间上，

$$
 q_{E,1}=q_{E,2},
$$

$$
 q_{A,1}-q_{A,2}
 =-2c_-c(u)\sin L
 \begin{cases}0&u\le-a,\\ \sin t&-a\le u\le a,\\
                       \sin(B-z)&a\le u\le u_+.
 \end{cases}                                           \tag{13}
$$

该差在 $-a<u<u_+$ 上严格为负。左尾段分支 $L=B$ 的方位角为

$$
 (\varphi_1,\varphi_2)=\sigma
 \begin{cases}
 (-x,x)&u_-\le u\le-a,\\
 (-B+t,B-t)&-a\le u\le a,\\
 (z,z)&a\le u\le u_+,
 \end{cases}
 \qquad\Delta=\sigma R.
$$

它们在 $a$ 之前关于出发方位角互为反射，此后相同。因此在整个区间上，

$$
 q_{A,1}=q_{A,2},
$$

$$
 q_{E,1}-q_{E,2}
 =-2c_+c(u)\sin R
 \begin{cases}\sin x&u_-\le u\le-a,\\
                \sin(B-t)&-a\le u\le a,\\0&u\ge a.
 \end{cases}                                           \tag{14}
$$

该差在 $u_-<u<a$ 上严格为负。正弦为正来自 $0<L,B,R<\pi$，且这些公式对两个方向 $\sigma$ 都成立。例如，(13) 在 $u=a$ 处的差距为 $2c_-c(a)\sin L\sin B>0$，(14) 在 $u=-a$ 处的差距为 $2c_+c(a)\sin R\sin B>0$；闭误差半径小于相应差距的一半，是该标量读数区分已知路径对的充要条件。对于具有区分作用的锚点的完整原始曲线，若误差按一致范数控制，精确条件为 $\varepsilon<\tfrac12\max_u|q_{C,1}(u)-q_{C,2}(u)|$；最大值为正，而中点曲线证明等号边界是精确的。

对数读数 $\Phi_C=-\log q_C$ 只在严格正的定义域 $q_C>0$ 上有定义。在两者共同为正且具有区分作用的部分，(13) 或 (14) 给出 $\Phi_{C,1}>\Phi_{C,2}$。这里不假设全局为正。如果整条路径都在此定义域中，则 $d\Phi_C$ 的积分是端点差，尽管完整曲线仍可不同。对于任一锚点，两条路径在出发点与到达点的相融度都分别相同。

只要 $\sin\Delta\ne0$，两个锚点的原始曲线合在一起便可重建物理方位角。事实上，共同时钟固定了 $u$，而

$$
 \xi(u):=\frac{q_A-s_-s(u)}{c_-c(u)}=\cos\varphi,\qquad
 \eta(u):=\frac{q_E-s_+s(u)}{c_+c(u)}=\cos(\varphi-\Delta)
$$

给出

$$
 \sin\varphi=\frac{\eta-\xi\cos\Delta}{\sin\Delta}.
$$

初始提升随后恢复方位角符号与转向。每一对合格路径都有 $\Delta=\sigma d$，其中 $0<d<T<\pi$，故该非退化条件自动成立。在两条对数读数都有定义处，通过 $q_C=e^{-\Phi_C}$ 可得到相同的重建。

小尺度对称构造 [E] 对应交集区间 $[-b,b]$，其中 $L=B=R$，符号词为 $++-$、$+-+$。当 $a$ 很小时，$f(3a)>p$；$H_p$ 随 $|u|$ 严格递增，所以 $W_p(3a)>B$，从而 $a<b<3a$。又有 $H_p=1/r+O(a^2)$ 在 $|u|\le3a$ 上一致成立，故 $B=2a/r+O(a^3)$、$b=3a+O(a^3)$。其法向量一致接近，使对数读数在全程都有定义。这个局部例子包含在上述分类中。更一般地，若端点堆指不依赖分段链的端点输运 $T(A,E)$，满足 $T(C,E)T(A,C)=T(A,E)$，则它在两条路径上给出相同结果。此外，对任意固定的共同纵坐标 $\gamma$，相位 $e^{i\gamma[U(s)-U(0)]}$ 逐点相同；以同一对纵坐标形成的比值也相同。这两项结论都不意味着 (11) 中的 Levi–Civita 输运相同；这些相位等式不使用 RH。

:::

## 完整数值证书 {#ou-clairaut-clock-certificate}

以下是用于严格根区间的完整、未改动 C 源码。上面的证明已说明其包围和的有效性；符号检验使用整个 Arb 球。

```c
#include <flint/arb.h>
#include <stdio.h>

enum { precision = 128, panels = 32768 };

static void weight(arb_t out, const arb_t angle, const arb_t k, const arb_t r)
{
    arb_t cosine, sine, denominator, y, factor;
    arb_init(cosine);
    arb_init(sine);
    arb_init(denominator);
    arb_init(y);
    arb_init(factor);

    arb_sin_cos(sine, cosine, angle, precision);
    arb_sqr(cosine, cosine, precision);
    arb_mul(sine, sine, k, precision);
    arb_sqr(sine, sine, precision);
    arb_add(denominator, cosine, sine, precision);
    arb_sqrt(denominator, denominator, precision);
    arb_div(y, k, denominator, precision);
    arb_add_ui(y, y, 1, precision);
    arb_mul(factor, r, y, precision);
    arb_add_ui(factor, factor, 1, precision);
    arb_mul(factor, factor, r, precision);
    arb_mul_2exp_si(factor, factor, 1);
    arb_div(out, y, factor, precision);
    arb_sqrt(out, out, precision);

    arb_clear(cosine);
    arb_clear(sine);
    arb_clear(denominator);
    arb_clear(y);
    arb_clear(factor);
}

/* Monotonicity of the weight makes left and right sums rigorous bounds. */
static void sums(arb_t lower, arb_t upper, const arb_t a, const arb_t b,
                 const arb_t k, const arb_t r)
{
    arb_t step, angle, value, interior;
    arb_init(step);
    arb_init(angle);
    arb_init(value);
    arb_init(interior);

    arb_sub(step, b, a, precision);
    arb_div_ui(step, step, panels, precision);
    for (unsigned long i = 1; i < panels; ++i) {
        arb_mul_ui(angle, step, i, precision);
        arb_add(angle, angle, a, precision);
        weight(value, angle, k, r);
        arb_add(interior, interior, value, precision);
    }
    weight(value, a, k, r);
    arb_add(lower, interior, value, precision);
    arb_mul(lower, lower, step, precision);
    weight(value, b, k, r);
    arb_add(upper, interior, value, precision);
    arb_mul(upper, upper, step, precision);

    arb_clear(step);
    arb_clear(angle);
    arb_clear(value);
    arb_clear(interior);
}

static int verify(unsigned long numerator, int positive)
{
    arb_t r, k, tau, half_pi, zero, tlo, thi, blo, bhi, lower, upper;
    arb_init(r); arb_init(k); arb_init(tau); arb_init(half_pi); arb_init(zero);
    arb_init(tlo); arb_init(thi); arb_init(blo); arb_init(bhi);
    arb_init(lower); arb_init(upper);

    arb_sqrt_ui(r, 2, precision);
    arb_sub_ui(r, r, 1, precision);
    arb_mul_2exp_si(r, r, -1);
    arb_set_ui(k, numerator);
    arb_div_ui(k, k, 100000, precision);
    arb_sqr(tau, k, precision);
    arb_neg(tau, tau);
    arb_add_ui(tau, tau, 1, precision);
    arb_mul_2exp_si(tau, tau, 1);
    arb_sqrt(tau, tau, precision);
    arb_inv(tau, tau, precision);
    arb_asin(tau, tau, precision);
    arb_const_pi(half_pi, precision);
    arb_mul_2exp_si(half_pi, half_pi, -1);
    sums(tlo, thi, zero, tau, k, r);
    sums(blo, bhi, tau, half_pi, k, r);
    arb_mul_2exp_si(blo, blo, 1);
    arb_mul_2exp_si(bhi, bhi, 1);
    arb_sub(lower, blo, thi, precision);
    arb_sub(upper, bhi, tlo, precision);
    printf("%lu/100000: lower ", numerator);
    arb_printn(lower, 16, 0);
    printf(", upper ");
    arb_printn(upper, 16, 0);
    putchar('\n');
    int ok = positive ? arb_is_positive(lower) : arb_is_negative(upper);

    arb_clear(r); arb_clear(k); arb_clear(tau); arb_clear(half_pi); arb_clear(zero);
    arb_clear(tlo); arb_clear(thi); arb_clear(blo); arb_clear(bhi);
    arb_clear(lower); arb_clear(upper);
    return ok;
}

int main(void)
{
    return verify(58937, 1) && verify(58938, 0) ? 0 : 1;
}
```

## 施加外部选择器的算术校准 {#ou-clairaut-clock-arithmetic}

将指定版本中冻结的经典 RH 定理 [RH]、其固定底数 Landau 推论 [L]，以及计入重数的 Riemann–von Mangoldt 来源 [RvM] 作为已证明的外部输入。几何分类仍是书面证明。另行施加外部选择器

$$
                  k(\gamma)=\frac{|\cos(\gamma\log2/2)|}{\sqrt2}.
$$

正零点按解析重数计次。在这一外加校准下，使得存在*某些*匹配空间端点与共同时钟的零点次数之极限比例 $\mathcal F$ 恰为

$$
                  \boxed{\mathcal F=\frac2\pi\arccos(\sqrt2\,k_*)}. \tag{15}
$$

这里的归一化必须区分窗口计数与累计计数。令

$$
 N(Y)=\sum_{0<\gamma\le Y}m_\gamma,\qquad
 D(Y)=\sum_{Y/2<\gamma\le Y}m_\gamma=N(Y)-N(Y/2).
$$

钉定的主估计 [RvM-main] 计算 $(T,2T]$ 中的零点。取 $T=Y/2$，得到

$$
 D(Y)=\frac{Y}{4\pi}
 \left(\log\frac{Y}{4\pi}+2\log2-1\right)+O(\log Y)
 \sim\frac{Y\log Y}{4\pi}.
$$

所以，该估计计算的是 $(Y/2,Y]$，它是 $(0,Y]$ 的子集；它给出 $N(Y)$ 的一个 $Y\log Y$ 阶下界，阶数指 $Y$ 增长时的量级。特别地，存在 $c_0>0$，使所有充分大的 $Y$ 都满足

$$
 N(Y)\ge D(Y)\ge c_0Y\log Y,\qquad \frac{Y}{N(Y)}\longrightarrow0.
$$

这一计数下界已足以处理归一化 Fourier 平均，此处无须累计计数的渐近等式。

对每个固定正整数 $n$，在固定底数 $x=2^n>1$ 处应用 [L]。已证明的 RH 输入将零点置于临界线上，并在 Landau 转换中给出因子 $\sqrt x=2^{n/2}$。由于 $2^n$ 处的 von Mangoldt 系数为 $\log2$，结果为

$$
 \frac1Y\sum_{0<\gamma\le Y}m_\gamma e^{in\gamma\log2}
 \longrightarrow-\frac{\log2}{2\pi\,2^{n/2}}.
$$

将这个收敛表达式乘以 $Y/N(Y)\to0$，得到

$$
 \frac1{N(Y)}\sum_{0<\gamma\le Y}m_\gamma e^{in\gamma\log2}
 \longrightarrow0.
$$

负 Fourier 频率是正频率的复共轭，零阶系数为一。由三角多项式在圆上连续函数中的稠密性，得到 $\gamma\log2\pmod{2\pi}$ 按重数关于 Haar 测度等分布。集合 $\sqrt2k_*<|\cos(t/2)|<1$ 的 Haar 测度为 $2\arccos(\sqrt2k_*)/\pi$。两个阈值分界点与上边界点均为 Haar 零测集，所以严格不等式给出相同的极限测度；但在几何上仍须排除 $k=1/\sqrt2$。由认证根区间得到精确界

$$
 \frac2\pi\arccos\!\left(\frac{58938\sqrt2}{100000}\right)
 <\mathcal F<
 \frac2\pi\arccos\!\left(\frac{58937\sqrt2}{100000}\right).
$$

这是通过外加选择器进行的模型校准。它不声称可以自主提取相位，不声称预先指定的端点可行，也不声称零点等间距或该选择器具有几何必然性。上面的分类与输运证明是确定性的。

## 来源 {#ou-clairaut-clock-sources}

- [G] [实际截面的度量、联络与反射](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)。
- [E] [小尺度对称等钟路径对及其相融度与输运读数](appendix-a-arc-body-transport.md#ou-body-equal-clock-rate-geodesics)。
- [RH] [冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18)。
- [L] [冻结的固定底数 Landau 相位极限 `actual_fixed_phase_tendsto`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86-L98)。
- [RvM] [冻结的 Riemann–von Mangoldt 来源与按重数计数的典范零点表示](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41-L83)。
- [RvM-main] [钉定的窗口计数归一化：$(T,2T]$ 的 `main`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L64-L79)。
