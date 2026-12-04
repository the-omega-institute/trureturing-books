# J.3 逐拍穿喉的闭合帧：分类、失稳与对称保护 {#sec-klein64-closed-frames}

[§39.11.3](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3) 把一拍定义为先去相干、再穿喉。哪些态一拍之后回到自身？回到自身以后，一点小偏差是被抹平，还是被放大？这两个问题决定了那里的平衡闭合帧 $\rho^*$ 能不能当作回路的稳定归宿。

答案可以先用一句话说出：闭合帧很多，但除了八个对角槽，没有一个经得起任意小的扰动；有一个只用有理运算的量每拍严格上升，所以轨道不会绕圈，聚点都是闭合帧；平衡的闭合帧只在三位地址的平移对称保护下才稳得住；去相干强过一个临界强度，带相干的闭合帧整个消失。一拍映射本身是 `MODEL`，本页的结论都是由它出发的手工推导；最后一节列出只有浮点证据（`NUM`）或尚未证明的部分。

全页记号如下。$\rho$ 是 $8\times8$ 有理实对称半正定、迹为一的矩阵。$D_\eta$ 把计算基下每个非对角元乘以 $c=1-\eta$，$c$ 称为保留率。$\Theta(R)=R^2/\operatorname{Tr}(R^2)$，一拍是 $T_\eta=\Theta\circ D_\eta$。拍中态记为 $\sigma=D_\eta\rho$，$\tau=\operatorname{Tr}\sigma^2$，所以一拍把 $\rho$ 送到 $\sigma^2/\tau$。闭合帧是 $T_\eta$ 的不动点。$J$ 是全一矩阵；对角槽 $E_{ii}$ 是只有一个对角元为 $1$ 的态；视界态是 $I_8/8$。

## 闭合帧长什么样

闭合帧满足一个矩阵方程 $\tau\rho=\sigma^2$。这个方程看起来宽松，其实把闭合帧限制得很紧：对角元决定分块，每块上至多两个特征值，两个特征值的比由一个二次方程定出。下面设 $0<\eta<1$，$\rho$ 是闭合帧，$\Delta$ 是 $\rho$ 的对角部分。

**对角元决定分块。** 去相干只缩非对角元，所以 $\sigma=c\rho+\eta\Delta$。把 $\rho=(\sigma-\eta\Delta)/c$ 代入 $\tau\rho=\sigma^2$，解出

$$
\Delta=\frac{\sigma(\tau-c\sigma)}{\tau\eta}.
$$

于是 $\Delta$ 是 $\sigma$ 的多项式，与 $\sigma$ 交换，也与 $\rho=(\sigma-\eta\Delta)/c$ 交换。把 $\rho\Delta=\Delta\rho$ 逐元写出，就是 $\rho_{ij}(\rho_{ii}-\rho_{jj})=0$：对角元不同的两个指标之间没有相干。闭合帧因此按对角元的等值集分块。

**每块至多两个特征值。** 在对角元同为 $\delta$ 的一块上，$\sigma=c\rho+\eta\delta I$ 与 $\rho$ 同时对角化，$\rho$ 的每个特征值 $\lambda$ 都满足

$$
\tau\lambda=(c\lambda+\eta\delta)^2 .
$$

这是 $\lambda$ 的二次方程，所以至多两个根。有两个时，根与系数的关系给出 $\lambda_+\lambda_-=\bigl(\tfrac{\eta}{c}\bigr)^2\delta^2$，因而 $\lambda_->0$。只有一个特征值时它等于对角值，该块是平谱的，$\rho=\delta I$。

**二次方程定出比值。** 设块的大小为 $m$，$\lambda_+$ 的重数为 $k$，记 $\mu=\lambda_+/\delta$，则 $\lambda_-/\delta=\eta^2/(c^2\mu)$。块的迹为 $k\lambda_++(m-k)\lambda_-=m\delta$，化为

$$
k\mu^2-m\mu+(m-k)\frac{\eta^2}{c^2}=0 .
$$

**反过来，这些条件也够用。** 任取互不相交的指标块，块外的元全取零。在每块上取一个对角元恒为 $k/m$ 的秩 $k$ 正交投影 $\Pi$，再取上式的一个根 $\mu$，令块上 $\rho=\delta\bigl[\mu\Pi+\tfrac{\eta^2}{c^2\mu}(I-\Pi)\bigr]$，其中 $\delta=\tau\mu/(c\mu+\eta)^2$；平谱块与单点块取 $\delta=\tau$；最后由总迹为一定出 $\tau$。这样拼出的态都是闭合帧。验算分两步。块上的对角元是 $\delta\bigl[\mu\tfrac km+\tfrac{\eta^2}{c^2\mu}\tfrac{m-k}{m}\bigr]$，由上面的二次式恰为 $\delta$。块上 $\sigma$ 的两个特征值是 $\delta(c\mu+\eta)$ 与 $\eta\delta(c\mu+\eta)/(c\mu)$，由 $\delta$ 的取法，平方后分别等于 $\tau\lambda_+$ 与 $\tau\lambda_-$。

**强度一半时的维数—权重互换。** $\eta=\tfrac12$ 时 $\eta/c=1$，二次式分解为 $(\mu-1)\bigl(k\mu-(m-k)\bigr)$：两个特征值关于对角值互为反演，$\lambda_+\lambda_-=\delta^2$。整块 $m=8$、$\delta=\tfrac18$ 时

$$
\lambda_+=\frac{8-k}{8k},\qquad \lambda_-=\frac{k}{8(8-k)},\qquad k=1,2,3 .
$$

$k$ 维子空间共占权重 $(8-k)/8$，补空间占 $k/8$：维数与权重互换。三组数值为：$k=1$ 时 $\tfrac78,\ \tfrac1{56}$；$k=2$ 时 $\tfrac38,\ \tfrac1{24}$；$k=3$ 时 $\tfrac5{24},\ \tfrac3{40}$。对角元恒为 $k/8$ 的投影可取 $k$ 个 Walsh 特征（见下文平移不变扇区一节）的投影之和。$k=1$ 且取平凡特征，就得到正文的 $\rho^*=(I_8+6J_8)/56$。

**等幅块。** 在 $m$ 个槽上取 $\rho=(1-x)I_m/m+xJ_m/m$，其余元为零。一拍保持这个形状：

$$
x\mapsto\Phi_m(x)=\frac{2cx+(m-2)c^2x^2}{1+(m-1)c^2x^2} .
$$

平谱态（$x=0$）以外的闭合帧满足

$$
(m-1)c^2x^2-(m-2)c^2x+(1-2c)=0 .
$$

$m=8$ 时即 $7c^2x^2-6c^2x+(2\eta-1)=0$。$\lambda_+$ 单重的单块闭合帧都是这种形状，只差一个对角符号矩阵的共轭：对角元恒为 $1/m$ 的秩一投影，其向量的分量只能是 $\pm1/\sqrt m$。

## 线性化与失稳判据

闭合帧精确地回到自身。可是初态一旦偏开一点，偏差每拍乘以多少？在闭合帧处对无迹对称扰动 $Y$ 求导：

$$
DT(Y)=L(Y)-\operatorname{Tr}\bigl(L(Y)\bigr)\rho,\qquad L(Y)=\frac{\sigma\,D_\eta Y+D_\eta Y\,\sigma}{\tau}.
$$

$DT$ 的特征值称为乘子；$8\times8$ 无迹对称矩阵有 $35$ 维，乘子按重数共 $35$ 个。因为 $L(\rho)=2\sigma^2/\tau=2\rho$，在“$\rho$ 的倍数加无迹部分”的分解下 $L$ 是块三角的，所以 $L$ 在全体对称矩阵上的谱等于 $DT$ 的谱添上一个 $2$。$L$ 是两个自伴算子的复合：$A(Z)=(\sigma Z+Z\sigma)/\tau$ 半正定；$D_\eta$ 正定，在对角矩阵上是 $1$，在零对角矩阵上是 $c$。所以 $L=A\circ D_\eta$ 相似于对称半正定算子 $D_\eta^{1/2}AD_\eta^{1/2}$，乘子全是非负实数。

先看三个闭合帧。

| 闭合帧 | 乘子（重数） | 结论 |
|---|---|---|
| 对角槽 $E_{ii}$ | $c$（7），$0$（28） | $\eta>0$ 时吸引 |
| 视界 $I_8/8$ | $2$（7，对角方向），$2c$（28，相干方向） | 从不吸引 |
| $\rho^*$（$\eta=\tfrac12$） | $\tfrac7{16}$（1），$\tfrac{27\pm\sqrt{217}}{32}$（各 7），$\tfrac14$（20） | 鞍点，$\tfrac{27+\sqrt{217}}{32}\approx1.304$ |

一般的闭合帧不必逐个算谱。下面的判据只要找到一个扰动方向。

**判据。** 若有对称矩阵 $Z$ 满足 $\operatorname{Tr}(Z\rho)=0$ 且

$$
2\operatorname{Tr}(Z\sigma Z)>\tau\Bigl(\lVert Z_{\rm diag}\rVert^2+\tfrac1c\lVert Z_{\rm off}\rVert^2\Bigr),
$$

则 $DT$ 有大于 $1$ 的乘子。这里 $Z_{\rm diag}$、$Z_{\rm off}$ 是 $Z$ 的对角与非对角部分，范数是各元平方和的平方根。

证明如下。记二次型 $q(Z)=\langle Z,AZ\rangle-\langle Z,D_\eta^{-1}Z\rangle$，它正是判据两边之差除以 $\tau$。由 $\sigma^3=\tau\rho\sigma$ 得 $q(\sigma)=2\operatorname{Tr}(\rho\sigma)-\operatorname{Tr}(\rho\sigma)=\operatorname{Tr}(\rho\sigma)>0$；$\sigma$ 与 $Z$ 的交叉项是 $\langle A\sigma,Z\rangle-\langle\rho,Z\rangle=\operatorname{Tr}(\rho Z)=0$。所以 $q$ 在 $\sigma$ 与 $Z$ 张成的二维空间上正定。换元 $Z=D_\eta^{1/2}V$ 后，这说明对称算子 $D_\eta^{1/2}AD_\eta^{1/2}$ 在一个二维子空间上的瑞利商大于 $1$，由极小极大原理它至少有两个大于 $1$ 的特征值。$L$ 与它相似，去掉一个 $2$ 之后，$DT$ 还剩一个大于 $1$ 的乘子。

**结论（手工推导）。** $0<\eta<1$ 时，除八个对角槽外，每个闭合帧都至少有一个大于 $1$ 的乘子。按第一节的结构分四种情形。

- 支撑上的对角元取两个以上的值。每个块的 $\rho_B$ 都满足 $L(\rho_B)=2\rho_B$，所以 $L$ 的特征值 $2$ 至少二重，$DT$ 有乘子 $2$。
- 支撑上的对角元恒为 $\delta=1/m$（$m\ge2$），且平谱，$\rho=I_m/m$。取支撑上对角、无迹的 $Z$，判据左边是 $(2/m)\lVert Z\rVert^2$，右边是 $(1/m)\lVert Z\rVert^2$。
- 两个特征值，$\lambda_+$ 的重数至少为二。设 $\Pi$ 为 $\lambda_+$ 的特征投影，取无迹的 $Z=\Pi Z\Pi\ne0$。这时 $\operatorname{Tr}(Z\rho)=\lambda_+\operatorname{Tr}Z=0$；判据左边为 $2(c\lambda_++\eta\delta)\lVert Z\rVert^2$，右边至多 $\tau\lVert Z\rVert^2/c$。由 $\tau\lambda_+=(c\lambda_++\eta\delta)^2$，判据化为 $c\lambda_+>\eta\delta$，而 $\lambda_+\lambda_-=(\eta\delta/c)^2$ 与 $\lambda_+>\lambda_-$ 正好给出它。乘子至少为 $2c\lambda_+/(c\lambda_++\eta\delta)$。
- 两个特征值，$\lambda_+$ 单重。这是 $x>0$ 的等幅块，记 $y=cx$。$m=2$ 时乘子为 $2/(1+y^2)=1/c$。$m\ge3$ 时，取分量和为零的向量 $v$，在 $Y_1=\operatorname{diag}(v)$ 与 $Y_2=v\mathbf 1^{\!\top}+\mathbf 1v^{\!\top}-2\operatorname{diag}(v)$ 张成的空间上
  $$
  L=\frac{1}{1+(m-1)y^2}\begin{pmatrix}2&2c(m-2)y\\ y&c\bigl(2+(m-4)y\bigr)\end{pmatrix}.
  $$
  闭合条件等价于 $1+(m-1)y^2=c\bigl(2+(m-2)y\bigr)$。代入后，特征多项式在 $1$ 处的值为
  $$
  -\frac{2y(1-c)}{c\bigl(2+(m-2)y\bigr)}<0,
  $$
  两个特征值都是实数，所以有一个大于 $1$。$m=8$、$\eta=\tfrac12$、$y=\tfrac37$ 时矩阵为 $\bigl(\begin{smallmatrix}7/8&9/8\\3/16&13/16\end{smallmatrix}\bigr)$，特征方程 $16\lambda^2-27\lambda+8=0$，这就是表中 $\rho^*$ 的七重鞍方向。

负根 $x<0$ 的等幅帧，大特征值落在 $m-1$ 维补空间上：$m\ge3$ 时属于第三种情形，$m=2$ 时与正根只差符号共轭。闭合可以精确成立，但在全空间里只有八个对角槽稳得住。

## 纯态的归宿

对角槽是唯一的稳定闭合帧，那么从一个纯态出发，轨道会落进哪一个槽？答案由最大的振幅决定：最大 $\lvert\psi_i\rvert$ 唯一时，轨道几何收敛到第 $i$ 个槽。

**化为正矩阵的递推。** 对角符号矩阵 $S$ 满足 $D_\eta(SXS)=SD_\eta(X)S$，所以改变 $\psi$ 的符号不改变任何对角元，可设 $\psi\ge0$。$\psi_i=0$ 的行与列始终为零，可以去掉；设剩下 $d\le8$ 个坐标。$D_\eta$ 与对角矩阵的合同变换交换，$\Theta$ 对正倍数不敏感。记 $w_i=\psi_i^2$，$W=\operatorname{diag}(w)$，令

$$
K_0=J,\qquad A_n=D_\eta K_n,\qquad K_{n+1}=A_nWA_n ,
$$

则对 $n$ 归纳得 $\rho_n\propto\operatorname{diag}(\psi)\,K_n\,\operatorname{diag}(\psi)$。记 $a_l=w_lK_n(l,l)$，则 $\rho_n(l,l)=a_l/\sum_k a_k$。每个 $K_n$ 半正定，各元严格为正，因而 $K(a,b)^2\le K(a,a)K(b,b)$。下面反复用到 $K'=AWA$ 的元：$K'(a,b)=\sum_lw_lA(a,l)A(l,b)$，其中 $A(l,l)=K(l,l)$，$A(a,l)=cK(a,l)$（$a\ne l$）。

**成对锥。** 取 $w_i\ge w_j$。若 $K$ 半正定、各元非负，$K(i,i)\ge K(j,j)$，且对每个 $k\notin\{i,j\}$ 有 $K(i,k)\ge K(j,k)$，则 $K'=(D_\eta K)W(D_\eta K)$ 仍满足这些条件，并有余量

$$
K'(i,i)-K'(j,j)\ge(1-c^2)(w_i-w_j)K(i,i)^2,\qquad K'(i,k)-K'(j,k)\ge c(1-c)(w_i-w_j)K(i,k)K(i,i).
$$

证明先由半正定性与 $K(i,i)\ge K(j,j)$ 得 $0\le K(i,j)\le K(i,i)$。对角一式：$l\notin\{i,j\}$ 的项是 $c^2w_l\bigl(K(i,l)^2-K(j,l)^2\bigr)\ge0$；$l=i,j$ 两项合计 $w_iK(i,i)^2-w_jK(j,j)^2-c^2(w_i-w_j)K(i,j)^2$，把 $K(j,j)$ 与 $K(i,j)$ 都换成更大的 $K(i,i)$，得到 $(1-c^2)(w_i-w_j)K(i,i)^2$。非对角一式：$K'(i,k)-K'(j,k)=\sum_lw_lA(l,k)\bigl(A(i,l)-A(j,l)\bigr)$，$l\notin\{i,j\}$ 的项都非负；$l=i$ 项是 $w_icK(i,k)\bigl(K(i,i)-cK(i,j)\bigr)$，$l=j$ 项是 $w_jcK(j,k)\bigl(cK(i,j)-K(j,j)\bigr)$。按 $K(j,j)-cK(i,j)$ 的符号分两种情形。若 $cK(i,j)\ge K(j,j)$，$l=j$ 项非负，$l=i$ 项至少 $c(1-c)w_iK(i,k)K(i,i)$。若 $cK(i,j)<K(j,j)$，在 $l=j$ 项中用 $K(j,k)\le K(i,k)$，两项之和至少 $cK(i,k)\bigl[w_iK(i,i)-w_jK(j,j)-c(w_i-w_j)K(i,j)\bigr]\ge c(1-c)(w_i-w_j)K(i,k)K(i,i)$。余量非负，所以条件保持。

$K_0=J$ 满足每一对 $(1,l)$ 的条件。设 $\lvert\psi_1\rvert$ 最大，则对所有 $n$ 与 $l\ne1$ 有

$$
K_n(1,1)\ge K_n(l,l),\qquad K_n(1,k)\ge K_n(l,k)\ (k\notin\{1,l\}),\qquad a_1\ge a_l .
$$

正文所说的排序性质是它的直接推论：$\rho_n(i,i)/\rho_n(j,j)=(w_i/w_j)\,K_n(i,i)/K_n(j,j)\ge w_i/w_j$。特别地 $\rho_n(1,1)$ 是最大的对角元，$\rho_n(1,1)\ge1/d$。

**结论（手工推导）。** 设 $\lvert\psi_1\rvert$ 严格最大，$q_j=1-w_j/w_1$，

$$
\varepsilon_j=\min\Bigl\{\sqrt{1+\tfrac{(1-c^2)q_j}{8}}-1,\ \frac{(1-c)q_j}{2+6c}\Bigr\}.
$$

则对每个 $j\ne1$ 和每个 $n$，

$$
\rho_n(j,j)\le\frac{w_j}{w_1}(1+\varepsilon_j)^{-2n},
$$

所以 $\rho_n\to E_{11}$，收敛是几何的。下面的证明给出把 $8$ 换成支撑大小 $d$、把 $2+6c$ 换成 $2+(d-2)c$ 的常数；两项都随 $d$ 递减，所以上式成立。

证明的想法是追踪一对坐标 $(1,j)$ 的比例。对 $t>0$，带比例的锥要求 $K(1,1)\ge t^2K(j,j)$ 且 $K(1,k)\ge tK(j,k)$（$k\notin\{1,j\}$）。设 $\theta_n$ 是使 $K_n$ 落在其中的最大 $t$，则 $\theta_0=1$，由上面的排序 $\theta_n\ge1$。只需证明 $\theta_{n+1}\ge\theta_n(1+\varepsilon_j)$，因为 $\rho_n(j,j)/\rho_n(1,1)=(w_j/w_1)K_n(j,j)/K_n(1,1)\le(w_j/w_1)\theta_n^{-2}$。全部估计都在原坐标里做。记 $K=K_n$，$t=\theta_n$，$K'=K_{n+1}$，$q_j(t)=1-w_j/(t^2w_1)\ge q_j$。锥与半正定性给出

$$
K(j,j)\le K(1,1)/t^2,\qquad K(1,j)\le K(1,1)/t,\qquad K(j,k)\le K(1,k)/t .
$$

**对角比。** $K'(1,1)=w_1K(1,1)^2+c^2\sum_{l\ne1}w_lK(1,l)^2$，$K'(j,j)=w_jK(j,j)^2+c^2w_1K(1,j)^2+c^2\sum_{k\notin\{1,j\}}w_kK(j,k)^2$。由 $t^2K(j,k)^2\le K(1,k)^2$，后一和式被前一和式的对应项抵消，再用上面三式，

$$
K'(1,1)-t^2K'(j,j)\ge w_1K(1,1)^2-w_jt^2K(j,j)^2-c^2K(1,j)^2(t^2w_1-w_j)\ge(1-c^2)\,q_j(t)\,a_1K(1,1).
$$

另一方面，半正定性给出 $w_lK(1,l)^2\le K(1,1)a_l$，所以 $K'(1,1)\le K(1,1)\sum_la_l$，即 $a_1K(1,1)\ge\rho_n(1,1)K'(1,1)$。合起来，$K'(1,1)-t^2K'(j,j)\ge\delta K'(1,1)$，其中 $\delta=(1-c^2)q_j(t)\rho_n(1,1)\ge(1-c^2)q_j/d$。于是 $K'(1,1)/K'(j,j)\ge t^2/(1-\delta)\ge t^2(1+\delta)$。

**非对角比。** 取 $k\notin\{1,j\}$。$K'(1,k)-tK'(j,k)=\sum_lw_lA(l,k)\bigl(A(1,l)-tA(j,l)\bigr)$ 中 $l\notin\{1,j\}$ 的项都非负。$l=1$ 项是 $w_1cK(1,k)\bigl(K(1,1)-tcK(1,j)\bigr)$，括号至少 $(1-c)K(1,1)$；$l=j$ 项是 $w_jcK(j,k)\bigl(cK(1,j)-tK(j,j)\bigr)$。若 $cK(1,j)\ge tK(j,j)$，丢掉 $l=j$ 项即可。否则用 $K(j,k)\le K(1,k)/t$，两项之和至少 $cK(1,k)\bigl[w_1K(1,1)-w_jK(j,j)-cK(1,j)(tw_1-w_j/t)\bigr]$，方括号至少 $(1-c)(w_1-w_j/t^2)K(1,1)$。两种情形都给出

$$
K'(1,k)-tK'(j,k)\ge c(1-c)\,q_j(t)\,a_1K(1,k).
$$

再估计 $K'(1,k)=c\,a_1K(1,k)+c\,a_kK(1,k)+c^2\sum_{m\notin\{1,k\}}w_mK(1,m)K(m,k)$。这里 $a_k\le a_1$；对每一对 $(1,m)$ 用不带比例的锥得 $K(m,k)\le K(1,k)$；半正定性与 $w_m\le w_1$ 给出 $w_mK(1,m)\le\sqrt{a_m\,w_1K(1,1)}\le a_1$。和式共 $d-2$ 项，所以 $K'(1,k)\le c\bigl(2+(d-2)c\bigr)a_1K(1,k)$。合起来，$K'(1,k)/K'(j,k)\ge t/(1-\varepsilon')\ge t(1+\varepsilon')$，其中 $\varepsilon'=(1-c)q_j(t)/\bigl(2+(d-2)c\bigr)\ge(1-c)q_j/\bigl(2+(d-2)c\bigr)$。

两个比合起来，$K_{n+1}$ 落在比例为 $t\min\{\sqrt{1+\delta},\,1+\varepsilon'\}\ge\theta_n(1+\varepsilon_j)$ 的锥里，这就是所要的增益。最后，半正定性给出 $\lvert\rho_n(k,l)\rvert\le\sqrt{\rho_n(k,k)\rho_n(l,l)}$，所以 $(1,1)$ 以外的元都几何地趋于零。

**一个例子。** $\psi=(2,1,1,1,1,1,1,1)$、$\eta=\tfrac12$ 时，第一槽权重依次为 $\tfrac4{11},\ \tfrac{46}{95},\ \tfrac{20512}{30389},\dots\to1$。这里 $q_j=\tfrac34$，$\varepsilon_j=\sqrt{137/128}-1\approx0.0346$。

最大振幅并列时，轨道不会选边：交换并列的两个坐标与一拍交换，所以它们对应的对角元始终相等，上面的增益也不再成立。$m$ 个槽等幅、其余为零的纯态留在第一节的等幅线上，结局见下文临界强度一节。

## 对称保护：平移不变扇区

$\rho^*$ 在全空间里是鞍点。它失稳的七个方向有什么共同点？答案是它们都破坏了三位地址的平移对称；只要对称不被破坏，$\rho^*$ 就是吸引的。

**协变性。** 一拍与带符号置换矩阵的共轭交换。置换把对角元换到对角元，符号矩阵把 $(i,j)$ 元乘以 $s_is_j$、不动对角元，所以它们与 $D_\eta$ 交换；$\Theta$ 与任何正交共轭交换。因此带符号置换的任一子群的不变态构成一拍下的不变集。在不变集内吸引的闭合帧，对保持该对称的扰动是稳定的。

**Walsh 对角化。** 取三位地址的平移群 $\mathbb Z_2^3$：$x\mapsto x\oplus a$。不变的对称矩阵形如 $\rho_{xy}=f(x\oplus y)$，在 Walsh 特征 $\chi_a(x)=(-1)^{a\cdot x}$ 下对角化：

$$
\rho=\frac18\sum_a\lambda_a\,\chi_a\chi_a^{\!\top},\qquad\sum_a\lambda_a=1,\quad\lambda_a\ge0 ,
$$

对角元恒为 $\tfrac18$。等幅线是其中平凡特征一档、其余七个特征另一档的那一条线。

**扇区内的一拍。** 本节记拍中谱为 $\mu_a=c\lambda_a+\tfrac{\eta}{8}$，其和为一。一拍化为谱上的映射

$$
\mu_a'=c\,\frac{\mu_a^2}{\sum_b\mu_b^2}+\frac{\eta}{8},\qquad \mu_a'-\mu_b'=\frac{c(\mu_a+\mu_b)}{\sum_d\mu_d^2}\,(\mu_a-\mu_b).
$$

第二式是间隙律：次序与并列都被保持；两对间隙之比每拍乘以两对之和的比，和较大的一对间隙相对长得更快。

**扇区内的闭合帧。** 闭合帧的谱只有两档（上档 $k$ 个特征）或者平谱（视界）。上档 $k\ge2$ 的在扇区内也不稳定：把上档内部拉开的扰动，乘子为 $2c\lambda_+/(c\lambda_++\eta/8)>1$。上档单重、取等幅线较大根的那一个在扇区内吸引：沿等幅线的乘子小于 $1$，把下档内部拉开的乘子是 $2c\lambda_-/(c\lambda_-+\eta/8)<1$。视界在扇区内的乘子是 $2c$（七个对角方向不在扇区里），所以恰在 $\eta>\tfrac12$ 时吸引。

$\eta=\tfrac12$ 的 $\rho^*$ 在扇区内的乘子为 $\tfrac7{16}$（一个）与 $\tfrac14$（六个）。失稳的七个方向（乘子约 $1.304$）属于置换群的七维标准表示，其中没有平移不变的向量；所以每一个失稳方向都破坏平移对称。闭合是靠对称守住的。

**收敛（手工推导）。** 设平移不变态的最大 Walsh 权重唯一。则轨道收敛，极限要么是视界，要么是以该特征为上档的两档闭合帧；$\eta\le\tfrac12$ 时极限不是视界。

证明如下。把八个拍中权重按大小编号，$\mu_1$ 最大，$\mu_8$ 最小。记 $d=\mu_1-\mu_8>0$，$r_j=(\mu_j-\mu_8)/(\mu_1-\mu_8)\in[0,1)$（$j\ge2$）。由间隙律

$$
r_j'=r_j\,\frac{\mu_j+\mu_8}{\mu_1+\mu_8}\le r_j\bigl(1-\kappa_jd\bigr),\qquad\kappa_j=1-r_j(0)>0,
$$

所以 $r_j$ 不增。若 $\sum_nd_n<\infty$，则 $d_n\to0$，轨道趋于视界。否则每个 $r_j\to0$。记 $R=1+\sum_{j\ge2}r_j$，$Q=1+\sum_{j\ge2}r_j^2$，直接计算得

$$
d'=\frac{c\,d\,\bigl(2+(8-2R)d\bigr)}{1+(8Q-R^2)d^2}.
$$

$R=Q=1$ 时右边是等幅线上的映射 $\phi(d)=cd(2+6d)/(1+7d^2)$（此时 $d=cx$）。于是 $d_{n+1}=\phi(d_n)+e_n$，$e_n\to0$。$\phi$ 连续，不动点只有有限个。若 $d_n$ 不收敛，取上下极限之间的一个非不动点 $p$。$\phi(p)>p$ 时，$n$ 充分大后，从 $p$ 以上不能一步落到 $p$ 以下（用 $\phi$ 递增）；$\phi(p)<p$ 时反过来。这与无穷次往返矛盾，所以 $d_n$ 收敛到 $\phi$ 的不动点。

再排除视界。$\eta<\tfrac12$ 时 $2c>1$，$d$ 很小时 $d'>d$。$\eta=\tfrac12$ 时，若 $d_n\to0$，由 $d'/d=1-O(d)$ 知 $\sum d_n=\infty$，于是 $R\to1$，此后 $d'/d=(1+3d)/(1+7d^2)>1$（$d$ 小），矛盾。

下表按 $m=8$ 汇总，$\eta_c$ 见下一节。

| 每拍强度 | 平移不变扇区内 | 全空间 |
|---|---|---|
| $\eta<\tfrac12$ | 视界排斥，八个单特征闭合帧吸引 | 只有八个对角槽吸引 |
| $\tfrac12<\eta<\eta_c$ | 视界与闭合帧都吸引 | 同上 |
| $\eta>\eta_c$ | 只剩视界 | 同上 |

## 临界强度与跃变

去相干越强，带相干的闭合帧越难维持。它在多强的去相干下消失，消失时是连续地淡出，还是一下子掉下去？

**临界强度。** 等幅块的二次方程有实根，当且仅当 $(m-2)^2c^2+8(m-1)c-4(m-1)\ge0$，即

$$
\eta\le\eta_c(m)=\frac{m}{\bigl(1+\sqrt{m-1}\bigr)^2},
$$

临界处的重根是 $x_c=\frac{m-2}{2(m-1)}$（两根之和为 $(m-2)/(m-1)$）。$m=8$ 时 $\eta_c=(16-4\sqrt7)/9\approx0.602$，$x_c=\tfrac37$。$m=5$、$m=10$ 时 $\eta_c$ 是有理数 $\tfrac59$、$\tfrac58$。$m=2,\dots,8$ 的 $\eta_c$ 依次约为 $0.5000,\ 0.5147,\ 0.5359,\ 0.5556,\ 0.5729,\ 0.5883,\ 0.6019$：块越大，带相干的闭合帧撑得住越强的去相干。

**根的位置。** $\eta<\tfrac12$ 时一正一负，负根大于 $-1/(m-1)$，仍是合法的态。$\eta=\tfrac12$ 时两根为 $0$ 与 $(m-2)/(m-1)$。$\tfrac12<\eta<\eta_c(m)$（$m\ge3$）时有两个正根，线上较大的吸引、较小的排斥，平谱态也吸引，是双稳。$\eta>\eta_c(m)$ 时只剩平谱态。

**两种消失方式。** $m=2$ 时闭合条件是 $c^2x^2=2c-1$，相干在 $\eta\to\tfrac12$ 时连续地降到零。$m\ge3$ 时，相干在 $\eta_c(m)$ 处从 $x_c>0$ 直接掉到零，并在 $(\tfrac12,\eta_c)$ 上有滞后窗口。

**从等幅纯态出发。** 取 $x=1$。$\Phi_m$ 在 $[0,1]$ 上递增，其导数的符号同 $(1-cx)\bigl(1+(m-1)cx\bigr)$；又 $\Phi_m(1)<1$，所以 $x_n$ 单调下降。$\eta\le\eta_c(m)$ 时它收敛到较大根，否则收敛到 $0$。$m=8$、$\eta=\tfrac12$ 的精确轨道就是正文的 $1,\ \tfrac{10}{11},\ \tfrac{65}{74},\ \tfrac{44590}{51479},\dots\to\tfrac67$。

## 一个只升不降的量

最大对角元、纯度都可以在一拍里下降。那么一般初态的轨道会不会一直绕圈、永不落定？不会：有一个量每拍都上升，只在闭合帧上停住。

**定义。** 对态 $\rho$，记 $\sigma=D_\eta\rho$，

$$
\Lambda(\rho)=\frac{\bigl(\operatorname{Tr}\sigma^3\bigr)^2}{\bigl(\operatorname{Tr}\rho\sigma\bigr)^3}.
$$

分母为正，因为 $\operatorname{Tr}\rho\sigma=c\operatorname{Tr}\rho^2+\eta\sum_i\rho_{ii}^2$。有理的态给出有理的 $\Lambda$。

**结论（手工推导）。** 设 $0<\eta<1$。则 $\Lambda(T_\eta\rho)\ge\Lambda(\rho)$，等号成立当且仅当 $\rho$ 是闭合帧。

证明分三步。

第一步是一个恒等式。对任意对称矩阵 $X,Y$，

$$
\operatorname{Tr}Y^3-\operatorname{Tr}X^3-3\operatorname{Tr}\bigl(X^2(Y-X)\bigr)=\operatorname{Tr}\bigl[(Y-X)(Y+2X)(Y-X)\bigr].
$$

展开两边即可验证。$X,Y$ 半正定时右边非负。

第二步是一个内积。$D_\eta$ 在对称矩阵上自伴且正定（对角矩阵上乘 $1$，零对角矩阵上乘 $c$），所以 $\langle U,V\rangle_\eta=\operatorname{Tr}\bigl(U\,D_\eta^{-1}V\bigr)$ 是内积，记其范数为 $\lVert\cdot\rVert_\eta$。于是 $\lVert\sigma\rVert_\eta^2=\operatorname{Tr}\rho\sigma$，$\Lambda(\rho)^{1/2}=\operatorname{Tr}\sigma^3/\lVert\sigma\rVert_\eta^3$。

第三步是比较。下一拍的拍中态是 $\sigma'=D_\eta(\sigma^2)/\tau$。取

$$
X=\frac{\sigma}{\lVert\sigma\rVert_\eta},\qquad Y=\frac{D_\eta(\sigma^2)}{\lVert D_\eta(\sigma^2)\rVert_\eta},
$$

两者都半正定，且 $\operatorname{Tr}X^3=\Lambda(\rho)^{1/2}$，$\operatorname{Tr}Y^3=\Lambda(T_\eta\rho)^{1/2}$。直接计算，

$$
\operatorname{Tr}(X^2Y)=\frac{\lVert D_\eta(\sigma^2)\rVert_\eta}{\lVert\sigma\rVert_\eta^2},\qquad \operatorname{Tr}X^3=\frac{\langle D_\eta(\sigma^2),\sigma\rangle_\eta}{\lVert\sigma\rVert_\eta^3}\le\frac{\lVert D_\eta(\sigma^2)\rVert_\eta}{\lVert\sigma\rVert_\eta^2},
$$

后一步是柯西–施瓦茨不等式。所以 $\operatorname{Tr}\bigl(X^2(Y-X)\bigr)\ge0$，由恒等式得 $\operatorname{Tr}Y^3\ge\operatorname{Tr}X^3$。等号要求柯西–施瓦茨取等，即 $D_\eta(\sigma^2)$ 与 $\sigma$ 成比例；两者归一到迹为一后相等，即 $\sigma'=\sigma$，也就是 $\rho$ 是闭合帧。

**推论（手工推导）。**

- 没有周期大于一的轨道。
- 换标号也回不来。带符号置换的共轭与 $D_\eta$ 交换，也不改变迹，所以 $\Lambda$ 在这类共轭下不变。如果一拍之后的态与原态只差一次槽的重排或变号，那么 $\Lambda$ 没有上升，原态已经是闭合帧，一拍之后与原态完全相同。
- 每条轨道的聚点都是闭合帧，相邻两拍之差趋于零。理由是 $\Lambda$ 连续、有界、沿轨道单调，在聚点处它不再上升。
- $\Lambda\le1$，等号只在八个对角槽上取到。理由是 $\operatorname{Tr}\rho\sigma-\operatorname{Tr}\sigma^2=c\eta\bigl(\operatorname{Tr}\rho^2-\sum_i\rho_{ii}^2\bigr)\ge0$，且 $\operatorname{Tr}\sigma^3\le(\operatorname{Tr}\sigma^2)^{3/2}$。
- 几个取值：$m$ 个槽上的平谱态 $I_m/m$ 取 $1/m$，与 $\eta$ 无关；视界取 $\tfrac18$；$\eta=\tfrac12$ 的 $\rho^*$ 取 $\tfrac{32}{175}$；对角槽取 $1$。

**一种读法。** 一拍是三次型 $\operatorname{Tr}\sigma^3$ 在椭球 $\lVert\sigma\rVert_\eta=1$ 上的幂迭代：取梯度 $\sigma^2$，用 $D_\eta$ 换成该内积下的梯度，再归一。闭合帧恰是这个三次型在椭球上（半正定矩阵范围内）的临界点，对角槽是它的最大值点。

**例。** 取 $c=\tfrac9{10}$、$\rho=\tfrac25E_{11}\oplus\tfrac35J_7/7$。最大对角元一拍后从 $\tfrac25$ 降到 $\tfrac{1400}{4037}$，而 $\Lambda$ 逐拍约为 $0.448,\ 0.488,\ 0.592,\ 0.724$，一直上升。

## 尚未证明的部分

- 一般位置的混合初态收敛到某个对角槽，尚未证明。已经知道每条轨道的聚点都是闭合帧，也知道除对角槽外的闭合帧都线性不稳定。还缺两步：其一，闭合帧可以成连续的一族，轨道收敛到其中单独一个尚未证明；其二，一般位置的初态不会落进不稳定闭合帧的吸引集，这需要中心稳定流形一类的论证，这里不作断言。浮点实验（`NUM`）中的随机混合初态全部收敛到对角槽：正文的 $1800$ 个随机态之外，另有 $2000$ 个随机混合态（维数至多八，每个至多两万拍）全部收敛到对角槽，没有见到周期轨道。
- 落进哪一个槽，没有找到一般的规则，而且答案随强度改变（`NUM`）。两个极端各有一个启发式的答案：去相干很强时一拍几乎只看对角元，最大的对角元胜出；去相干很弱时轨道先贴近最大本征矢对应的纯态，再按上面纯态一节由最大分量决定。两者可以指向不同的槽。三个槽上的 $\rho=\tfrac1{23}\bigl(\begin{smallmatrix}9&6&3\\6&4&2\\3&2&10\end{smallmatrix}\bigr)$ 最大对角元在第三槽，最大本征矢的最大分量在第一槽。六十位浮点迭代中，它在 $c=0.1,\ 0.3,\ 0.5,\ 0.6$ 落到第三槽，在 $c=0.65,\ 0.7,\ 0.9,\ 0.99$ 落到第一槽，二分得到的分界约在 $c\approx0.6426$。
- 最大对角元、纯度、对角纯度都不单调，上一节的例子给出最大对角元的下降；单调的是 $\Lambda$。
- 最大振幅并列、另有较小分量、$\eta$ 落在滞后窗口时，极限是哪一个闭合帧尚未证明。
- $\Theta$ 不能由有限份未知输入的测量精确实现，这与 [§39.11.2](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2) 选胞律的限制同源；把一拍读成物理过程需要另外的依据。

[推导与复核记录](https://github.com/the-omega-institute/trureturing-books/issues/7381)
