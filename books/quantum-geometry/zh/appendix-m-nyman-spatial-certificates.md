# M.6 三维 Nyman 误差几何与三十八次能量比较 {#sec-appm-nyman-spatial-certificates}

[投影平衡与有理证书](appendix-m-nyman-gram-certificates.md)把共享对数误差保留为线段之和，但逐项枚举对数的正负误差会随截断长度指数增长。这里直接利用实际 $K=4$ Nyman 基底：误差生活在三维空间，所有对数生成元却只沿有限个余数方向。先合并这些线段，再按支撑平面看多面体，就能把任意锚点截断的计算压到至多 $38$ 次能量比较。

以下是**手工推导，未另经 Lean 核验**；不使用 RH、外部 GRH 或零点单重性。精确性针对整个认证误差集合，不把集合的最坏值等同于未知的实际锚点误差。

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

::: {.example #ex-appm-nyman-spatial-four-generators title="四条线段的实际 Gram 比较（手工推导）"}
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
:::

三维几何把有限锚点计算从逐对数符号的指数枚举中解脱出来，同时保留方向与停止预算。回到[有理平衡构造](appendix-m-nyman-gram-certificates.md)，它只替换有限方向证书的锚点项；构造达到锐常数的原始试探序列、独立 RH 证明及零点单重性仍须各自的额外论证。
