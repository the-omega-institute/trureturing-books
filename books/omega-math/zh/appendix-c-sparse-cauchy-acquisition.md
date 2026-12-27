# 稀疏 Cauchy 采集与单重性三次精度 {#sec-om-appc-sparse-cauchy}

[C.2 的完整 Cauchy 矩阵](appendix-c.md#sec-om-appc-sign-certificate)保留的信息多于一个观测图。本节先比较两锚点平方模与稀疏复三角形读数，再比较完整迹 resolvent 的采集方式：后者把未知谱值放在 Cauchy 矩阵的列中，以复探针作为行。除逐处给出的冻结引用外，以下均为**手工推导**。其中关于行列式与差商的声明在任意交换环上成立（载体取在最低宇宙层，即 Lean 中的 `Type`），关于距离与窗口的声明只处理有理位置与有理报告，陈述时先通分为整数位置。这些声明在严格端只用 `OmegaInit` 与 `OmegaMath`，公理记录为 `[]`；官方端在商式行列式与差商恒等式两条上也记为 `[]`，其余各条记有 `propext`。图观测部分固定 $n\ge3$、$\alpha>0$ 及完整的带标签实出现列表 $\lambda_0,\ldots,\lambda_{n-1}$，允许重复。在观测边上取

$$
C_{ij}=\frac{\alpha}{\alpha-i(\lambda_i-\lambda_j)},\qquad Z_{ij}=u_iC_{ij}\overline{u_j},\qquad |u_i|=1.
$$

顶点相位在各边上必须一致；逐边独立的未知相位会破坏循环积。反向边取共轭。真实源类、固定高度与完整标签是前提，不是数值报告本身认证的事实。

## 两锚点与树观测障碍

**两锚点的稀疏采集（手工推导）。** 不必读取全部平方模。取源值分离的锚点 $p,q$，只读边 $pq$ 及其到其他每个标签的两条边，共 $2n-3$ 条。令 $R_{ij}=|C_{ij}|^2$、$D_{ij}=\alpha^2(1/R_{ij}-1)=(\lambda_i-\lambda_j)^2$，则

$$
\begin{aligned}
d&=D_{pq}>0,&t_p&=0,&t_q&=1,\\
t_i&=\frac{D_{pi}+d-D_{qi}}{2d}\quad(i\ne p,q),\\
(\lambda_i-\lambda_j)^2&=d(t_i-t_j)^2\qquad(i,j\text{ arbitrary}).
\end{aligned}
$$

证明是展开平方：置 $b=\lambda_q-\lambda_p$、$x=\lambda_i-\lambda_p$，分子为 $x^2+b^2-(x-b)^2=2bx$，故 $t_i=x/b$，包括两个锚点。所有带标签的碰撞类由此恢复，无须平方根。同读数的另一真实源具有相同的 $d,t_i$，锚点差只能为 $b$ 或 $-b$，所以恰相差平移或反射。源值为有理数时，[两锚点给出全部平方距离](lean:D5/S3/Geometry/Distances/LineAnchorDistances.distances_from_two_anchors)，以及[源唯一到平移或反射](lean:D5/S3/Geometry/Distances/LineAnchorDistances.positions_up_to_shift_and_reflection)，都已由 Lean 验证。平方模不能选择定向；若有第三个不同值，C.2 循环积公式中的三角形 $T_{pqi}$ 的虚部非零，额外知道其符号即可选定定向。这里不声称边数最优。

因此，有至少三个不同值时，同轨道的源恰相差共同平移；至多两个不同值时，反射也在同一轨道，因为全部三角形均实且模不变，根三角形判据适用。全相等情形亦包括在内。已有冻结声明 [`exists_real_rephasing_iff_triple_products_real`](lean:D5/S3/Quantum/PureState/BargmannRealRephasing.exists_real_rephasing_iff_triple_products_real)针对某一行没有零元素的 Hermitian 矩阵：它可重相位为实矩阵，当且仅当全部三点循环积为实；这里的手工特化是：Cauchy 源可如此重相位，当且仅当至多有两个不同值。本节与 C.2 的定量界不属于该声明。

这也给出精确源成员判据。对候选的逐元素非零 Hermitian 单位对角 $Z$，先对 $|Z_{ij}|^2$ 应用[C.2 的中心化秩一距离判据](appendix-c.md#sec-om-appc-sign-certificate)；若通过，重建源的两个可能定向，再逐项比较根三角形。至少一个定向通过，当且仅当 $Z$ 属于某个真实源轨道。近似满足等式不提供带噪稳定重建。

**连通树仍会丢失碰撞信息。** 在任意至少三个顶点的树上选路径 $p-v-q$，给互异源在三点赋值 $0,1,2$，其余点赋不同且避开这三值的整数。删边 $vq$ 后，把含 $q$ 的分量内所有源值改为 $2-\lambda_i$。分量内边长不变，唯一跨边 $vq$ 的长度也不变，却有 $\nu_p=\nu_q=0$。两源的观测平方模完全相同。[每棵至少有三个顶点的树，都有这样一对整数源](lean:D5/S3/Geometry/Distances/LineAnchorDistances.tree_distances_hide_repetition)：一个各值互异，一个有重复，而沿每条边的平方距离相同。复边读数也不能补救未知的顶点一致相位：对等模非零 Hermitian 边场 $Z,W$，从根相位一递归取 $\overline{u_w}=Z_{vw}/(u_vW_{vw})$；每个比值模为一，树无额外环约束，故全部观测边满足 $Z_{vw}=u_vW_{vw}\overline{u_w}$。例如 $\alpha=1$、$\lambda=(0,1,2)$、$\nu=(0,1,0)$，在边 $01,12$ 上用 $U=\operatorname{diag}(1,1,i)$ 即得相等。仅观测限制等价；完整 Cauchy 矩阵的秩不同。校准相位时，连通树可从复元素恢复有符号间距，属于另一信息模型。

## 稀疏三角形恢复有向坐标

不再把两个锚点连到全部标签，而是观测以标签 $0$ 为根的若干三角形。在一个三角形 $(0,i,j)$ 内置 $x=\lambda_i-\lambda_0$、$y=\lambda_j-\lambda_0$，并定义

$$
\begin{aligned}
R_{kl}&=|Z_{kl}|^2,&D_{kl}&=\alpha^2(1/R_{kl}-1),\\
H&=(D_{0i}+D_{0j}-D_{ij})/2,&T&=Z_{0i}Z_{ij}Z_{j0},\\
B&=\alpha^3\operatorname{Im}T/|T|^2.
\end{aligned}
$$

相位在 $T$ 中相消，平方模给出 $D_{0i}=x^2$、$D_{0j}=y^2$、$D_{ij}=(x-y)^2$。按这个定向乘开三个分母，得

$$
\frac1T=1+\frac{x^2+y^2-xy}{\alpha^2}-i\frac{xy(x-y)}{\alpha^3},\qquad H=xy,\qquad B=xy(x-y).
$$

最后一个恒等式使用 $\operatorname{Im}(1/T)=-\operatorname{Im}T/|T|^2$。若某条观测间距为零，便已知道存在重复。否则 $x,y,x-y$ 均非零，有理运算即可恢复定向，无须平方根：

$$
v=B/H=x-y,\qquad s=(D_{0i}-D_{0j})/v=x+y,\qquad x=(s+v)/2,\quad y=(s-v)/2.
$$

当 $n=2k+1$，取 $(0,2r-1,2r)$、$1\le r\le k$，其边集两两不交。当 $n=2k+2$，先在前 $2k+1$ 个标签上如此取三角形，再加 $(0,1,2k+1)$，共享边 $01$。边数分别为 $3k$ 与 $3k+2$，均为 $\lceil3(n-1)/2\rceil$。若观测间距均非零，这些三角形重建相对 $\lambda_0$ 的全部坐标；逐对比较便能发现不同三角形之间的碰撞。重叠坐标一致，因为每个表达式都等于同一实际源坐标。与读数经顶点一致重相位后相同的另一源，具有相同 $R,T$，故坐标相同，只差平移。若某条观测间距为零，两候选均非单重；这里不宣称重建所有退化碰撞类。

奇数 $n\ge5$ 与偶数 $n\ge6$ 时，边数少于 $2n-3$。这里每条复边含两个实正交分量，扇形则读取实平方模。因此边数较少不证明实标量采集总成本更低，也不证明图最优。

## 保留全部分母误差的带噪分离

**带完整分母误差的有限分离证书。** 假定读数来自上述真实源类，全部出现标签已齐全。每条扇形边取 $\varepsilon_e\ge0$，实报告满足 $|\widehat R_e-R_e|\le\varepsilon_e$，并要求 $\widehat R_e>\varepsilon_e$。计算

$$
\begin{aligned}
\widehat D_e&=\alpha^2(1/\widehat R_e-1),&
E_e&=\frac{\alpha^2\varepsilon_e}{\widehat R_e(\widehat R_e-\varepsilon_e)},\\
\widehat d&=\widehat D_{pq},&d_-&=\widehat d-E_{pq}>0.
\end{aligned}
$$

倒数差恒等式给出 $|\widehat D_e-D_e|\le E_e$，因为 $R_e\ge\widehat R_e-\varepsilon_e>0$。因此 $d\ge d_->0$、$\widehat d>0$，实际锚点确已分离。对非锚点置

$$
\begin{aligned}
\widehat t_i&=\frac{\widehat D_{pi}+\widehat d-\widehat D_{qi}}{2\widehat d},&
F_i&=\frac{E_{pi}+E_{pq}+E_{qi}+2|\widehat t_i|E_{pq}}{2d_-}.
\end{aligned}
$$

锚点取 $\widehat t_p=0$、$\widehat t_q=1$、$F_p=F_q=0$。记 $N_i=D_{pi}+d-D_{qi}$、$\widehat N_i=2\widehat d\widehat t_i$，则 $2d(t_i-\widehat t_i)=(N_i-\widehat N_i)-2\widehat t_i(d-\widehat d)$；三角不等式即给 $|t_i-\widehat t_i|\le F_i$。故

$$
\kappa=\min_{i<j}(|\widehat t_i-\widehat t_j|-F_i-F_j)>0
\quad\Longrightarrow\quad
\min_{i<j}(\lambda_i-\lambda_j)^2\ge d_-\kappa^2>0.
$$

反三角不等式给 $|t_i-t_j|\ge\kappa$，再用精确间距公式证明结论。必须先有 $\kappa>0$ 才能平方；区间交叠或输入裕量失败只表示证书无结论。若最初复边误差为 $\eta_e$，由真实元素模至多一可取 $\varepsilon_e=2\eta_e+\eta_e^2$；定向符号仍另用随后的循环积预算，分离证书不需要它。证书不验证任意报告的源成员身份，也不提供实际 $\Xi$ 的非循环采集或算术单重性。

**三角形报告。** 现在每条所选三角形边的复报告满足 $|\widehat z_e-Z_e|\le\eta_e$、$\eta_e\ge0$。以下量全部使用报告与已证误差。置 $m_e=|\operatorname{Re}\widehat z_e|+|\operatorname{Im}\widehat z_e|$ 及

$$
\begin{aligned}
\widehat R_e&=|\widehat z_e|^2,&E_{R,e}&=(2m_e+\eta_e)\eta_e,\\
\widehat D_e&=\alpha^2(1/\widehat R_e-1),&
E_{D,e}&=\frac{\alpha^2E_{R,e}}{\widehat R_e(\widehat R_e-E_{R,e})}.
\end{aligned}
$$

要求 $\widehat R_e>E_{R,e}$。平方模相减给出 $|\widehat R_e-R_e|\le E_{R,e}$，再用上述倒数差证明得 $|\widehat D_e-D_e|\le E_{D,e}$。将三个报告按定向相乘成 $\widehat T$，并置

$$
\begin{aligned}
\tau&=\prod_{e\in\triangle}(1+\eta_e)-1,&m_T&=|\operatorname{Re}\widehat T|+|\operatorname{Im}\widehat T|,\\
\widehat q&=|\widehat T|^2,&E_q&=(2m_T+\tau)\tau,&q_-&=\widehat q-E_q>0,\\
\widehat B&=\alpha^3\operatorname{Im}\widehat T/\widehat q,&E_B&=\frac{\alpha^3\tau+|\widehat B|E_q}{q_-}.
\end{aligned}
$$

展开真实元素与误差的乘积，保留每个非空误差项。真实元素模不超过一，故 $|\widehat T-T|\le\tau$、$|\widehat q-|T|^2|\le E_q$。因 $q=|T|^2\ge q_->0$，恒等式 $B-\widehat B=[\alpha^3(\operatorname{Im}T-\operatorname{Im}\widehat T)+\widehat B(\widehat q-q)]/q$ 证明 $|B-\widehat B|\le E_B$。对每个三角形继续取

$$
\begin{aligned}
\widehat H&=(\widehat D_{0i}+\widehat D_{0j}-\widehat D_{ij})/2,&
E_H&=(E_{D,0i}+E_{D,0j}+E_{D,ij})/2,\\
H_-&=|\widehat H|-E_H>0,&\widehat v&=\widehat B/\widehat H,&
E_v&=\frac{E_B+|\widehat v|E_H}{H_-},\\
v_-&=|\widehat v|-E_v>0,&\widehat Q&=\widehat D_{0i}-\widehat D_{0j},&E_Q&=E_{D,0i}+E_{D,0j},\\
\widehat s&=\widehat Q/\widehat v,&E_s&=\frac{E_Q+|\widehat s|E_v}{v_-},\\
\widehat x_i&=(\widehat s+\widehat v)/2,&\widehat x_j&=(\widehat s-\widehat v)/2,&F_i=F_j&=(E_s+E_v)/2.
\end{aligned}
$$

商恒等式 $v-\widehat v=[(B-\widehat B)-\widehat v(H-\widehat H)]/H$ 给出 $|v-\widehat v|\le E_v$。对 $s=Q/v$ 同用此式，得 $|s-\widehat s|\le E_s$，故 $|x_i-\widehat x_i|\le F_i$、$|x_j-\widehat x_j|\le F_j$。每个非根标签指定一个三角形，置 $\widehat x_0=F_0=0$；无需平均重叠估计。最后检验

$$
\kappa=\min_{i<j}(|\widehat x_i-\widehat x_j|-F_i-F_j)>0\quad\Longrightarrow\quad\min_{i<j}(\lambda_i-\lambda_j)^2\ge\kappa^2>0.
$$

结论由反三角不等式证明。分母裕量失败或区间交叠只表示无结论。高度、报告实虚部与误差界均有理时，整项检验只需有理运算。对任意固定的有限单重源，真实边平方模与循环积模均正，每个所选 $H,v$ 均非零。当全部 $\eta_e\to0$，误差趋零、坐标收敛，故充分准确的报告会通过。辅助模界对顶点一致相位一致成立。这是充分精度的存在性结论，不是源成员判定或实际 $\Xi$ 采集算法。

## 单重性的三次歧义与匹配的充分精度

缺少跨三角形边，会将先前的定向歧义变成实际单重性歧义。取三角形 $012,034$ 及两个真实源

$$
\lambda=\delta(0,1,2,3,-1),\qquad\nu=\delta(0,1,2,-3,1),\qquad\delta>0.
$$

第一源单重，最小间距为 $\delta$；第二源重复出现 $\delta$。[六条观测边上的平方距离全部相同](lean:D5/S3/Geometry/Distances/LineAnchorDistances.triangle_distances_hide_repetition)，平方模因此也精确相同。第二个三角形被反射，其循环积互为共轭，且

$$
\operatorname{Im}T_{034}(\lambda)=-\frac{12\alpha^3\delta^3}{D},\qquad D=(\alpha^2+9\delta^2)(\alpha^2+16\delta^2)(\alpha^2+\delta^2).
$$

$\alpha,\delta$ 为有理数时，算出虚部的一步是[冻结声明](lean:D5/S3/Geometry/Distances/LineAnchorDistances.triangle_orientation_of_third_order)：沿第二个三角形把三个因子 $\alpha+i(\lambda_k-\lambda_l)$ 相乘，两源的虚部分别为 $-12\delta^3$ 与 $12\delta^3$，实部相同；$0\le\delta\le\alpha/4$ 时还有 $\alpha^6\le D\le\tfrac{425}{128}\alpha^6$。

记 $d_G(\lambda,\nu)$ 为对第二源施加对角酉重相位后，六条边复元素最大差的下确界。模至多一的三因子乘积逐项相减，给出下界 $d_G\ge2|\operatorname{Im}T_{034}|/3$。上界取 $u_0=1$、$u_j=\overline{C(\lambda)_{0j}/C(\nu)_{0j}}$。根边等模使这些相位模为一，四条根边完全对齐。标签 $1,2$ 的相位为一，故边 $12$ 亦相同。仅边 $34$ 有残差；三角形乘积之差除以共同根边乘积，得

$$
r_\delta=\frac{24\alpha\delta^3}{(\alpha^2+16\delta^2)\sqrt{(\alpha^2+9\delta^2)(\alpha^2+\delta^2)}},\qquad d_G\le r_\delta.
$$

当 $0<\delta\le\alpha/4$，置 $t=\delta/\alpha$。$D/\alpha^6$ 的各因子至多为 $25/16,2,17/16$，乘积为 $425/128$。因此

$$
\frac{1024}{425}t^3\le d_G(\lambda,\nu)\le r_\delta\le24t^3.
$$

达到的上界 $r_\delta$ 不宣称是精确下确界。显式对齐的两组限制之中点，在半径 $r_\delta/2$ 同时兼容两源。因此仅接收该报告与半径的程序，不能对两候选都正确判断单重性。报告本身不必是源。与完整矩阵的镜像例子不同，这里包含一个重源。

**全部兼容报告的充分三次半径。** 归一化为 $\alpha=1$，取上式单重源及 $0<\delta\le1/4$。假定全部 $\eta_e\le\eta\le\delta^3/10^6$。以下特意保守的界验证整个三角形证书，对真实的顶点一致相位一致成立。

所有观测真实平方模至少为 $1/2$。因 $\eta\le1/1024$，报告模至多为 $1+\eta$，故 $m_e<3$、$E_{R,e}\le7\eta$、$\widehat R_e\ge7/16$、$\widehat R_e-E_{R,e}\ge3/8$。代入得 $E_{D,e}\le48\eta$、$E_H\le72\eta$、$E_Q\le96\eta$。两三角形均有 $|T|\ge1/2$，因为其分母乘积至多为 $425/128<4$ 与 $(17/16)^2(5/4)<4$。故 $\tau\le4\eta$、$m_T<3$、$|\widehat T|\ge7/16$、$E_q\le28\eta$、$q_-\ge1/8$。再由 $|B|\le12\delta^3$ 及 $|\operatorname{Im}T|=|B||T|^2\le12\delta^3$，得

$$
|\widehat B|\le8(12\delta^3+4\eta)\le97\delta^3,\qquad E_B\le8(4+97\cdot28/64)\eta<400\eta.
$$

真实 $|H|$ 为 $2\delta^2$ 或 $3\delta^2$，$|v|$ 为 $\delta$ 或 $4\delta$，且 $|Q|\le8\delta^2$。因此 $|\widehat H|,H_-\ge\delta^2$。直接将商相减并用证书公式，得

$$
\begin{aligned}
|\widehat v-v|&\le(400+4\delta\cdot72)\eta/\delta^2\le472\eta/\delta^2,\\
|\widehat v|&\le5\delta,&E_v&\le500\eta/\delta^2,&v_-&\ge\delta-972\eta/\delta^2\ge\delta/2,\\
|\widehat Q|&\le9\delta^2,&|\widehat s|&\le18\delta,\\
E_s&\le192\eta/\delta+18000\eta/\delta^2\le18048\eta/\delta^2,&F_i&\le10000\eta/\delta^2.
\end{aligned}
$$

这里 $|\widehat v|\ge\delta/2$ 用于界定 $\widehat s$。每条真实间距至少为 $\delta$；坐标误差一次用于比较中心，另一次用于扣除区间宽度。因此

$$
\kappa\ge\delta-4\max_iF_i\ge\delta-40000\eta/\delta^2\ge24\delta/25>0.
$$

因此全部所需裕量均通过。这些真实源界证明性能；证书本身只使用报告与已证误差。一般 $\alpha$ 时将坐标按 $\alpha$ 缩放：充分的无量纲误差为 $(\delta/\alpha)^3/10^6$，坐标误差再乘 $\alpha$。歧义与充分半径匹配的是这一稀疏族的三次指数，不是最优常数或所有图。非循环采集、完整重数计数、全部外部零点及归一化误差仍是独立义务。本节没有证明算术零点单重性，也没有提供独立 RH 路线。

## 完整迹 resolvent：探针、质量行与单重性 {#sec-om-appc-resolvent-acquisition}

图观测逐项比较已给定的出现标签；另一种读数把全部谱值求和。设 $s\ge1$，$\mu=\sum_{j=1}^r w_j\delta_{\lambda_j}$ 有 $r\le s$ 个互异实支撑值及正权，定义

$$
F_\mu(z)=\sum_{j=1}^r\frac{w_j}{\lambda_j-z},\qquad
W=\sum_{j=1}^r w_j,\qquad \operatorname{Im}z>0.
$$

完整的有限维计数迹 $\operatorname{Tr}(A-zI)^{-1}$ 中，$w_j$ 是本征值的正整数重数，$W=M$ 是完整维数。向量谱读数 $v^*(A-zI)^{-1}v$ 的权却是 $\|P_jv\|^2$；它可以为零，也不等于重数。以下识别测度的结论适用于正权；单重性推论另需完整计数源。

### 精确识别为何需要支撑数上界

任取 $s$ 个互异上半平面探针 $z_1,\ldots,z_s$，它们的精确复读数唯一确定至多 $s$ 原子的实测度。证明如下：两候选之差合并相同支撑后有 $t\le2s$ 个实极点，可写为实系数有理函数 $N(z)/D(z)$，其中 $\deg N\le t-1$。分母在非实探针处不为零。读数相等使 $N$ 在全部探针及其共轭处为零，共有 $2s$ 个互异根，故 $N=0$。在每个实支撑值处乘以 $\lambda-z$ 再取极限，即恢复相同的权。空支撑差直接为零。此唯一性证明只需实权；支撑数上界必须约束两候选。这是精确识别，不是稳定反演算法。

即使预先给定同一正总质量，任意预定的 $s-1$ 个探针也不能统一识别测度。选 $2s$ 个严格递增实数 $x_1<\cdots<x_{2s}$，置

$$
\begin{aligned}
P(z)&=\prod_{k=1}^{s-1}(z-z_k)(z-\overline{z_k}),&
D(z)&=\prod_{j=1}^{2s}(z-x_j),\\
c_j&=\frac{P(x_j)}{D'(x_j)},&
\frac{P(z)}{D(z)}&=\sum_{j=1}^{2s}\frac{c_j}{z-x_j}.
\end{aligned}
$$

最后一个等式乘以 $D$ 后，两侧次数至多为 $2s-1$，且在每个 $x_j$ 相等，故成立。实轴上 $P>0$，$D'(x_j)$ 的符号为 $(-1)^{2s-j}$，因此恰有 $s$ 个正 $c_j$ 和 $s$ 个负 $c_j$。因 $\deg P=2s-2$，无穷远的 $1/z$ 系数为零，故 $\sum_jc_j=0$。以正 $c_j$ 和负 $c_j$ 的相反数分别作权，得到支撑不交、各有 $s$ 原子、同正质量的两测度；其 $F$ 之差为 $-P/D$，在所有探针处为零。共同正缩放可给出任意指定的正总质量。此论证包括 $s=1$ 的空探针组。

支撑与探针为有理数及高斯有理数时，权均有理，清分母可得正整数权。例如

$$
\mu=6\delta_1+10\delta_3,\qquad
\nu=\delta_0+15\delta_2,\qquad W=16,\qquad F_\mu(i)=F_\nu(i)=6+4i.
$$

整数权与已知质量并未消除此类歧义。这里的锐阈值只针对预定探针上的整测度识别，既不是自适应查询下界，也不是固定维数中单重与重复计数谱的最少探针定理。一个复读数含两个实正交分量。

### 同一质量行节省一个探针

取 $q\ge0$ 个互异上半平面探针，记 $f_i=F_\mu(z_i)$、$f=(f_i)_{i=1}^q$，构造

$$
K_{ik}=\frac{f_i-\overline{f_k}}{z_i-\overline{z_k}},\qquad
G=\begin{pmatrix}W&f^*\\f&K\end{pmatrix},\qquad
V_{ij}=\frac1{\lambda_j-z_i}.
$$

[直接相减](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.weighted_quotients_divided_difference)给出 $K=V\operatorname{diag}(w_j)V^*$。给 $V$ 添加常数首行 $1$ 得矩阵 $B$，则 $G=B\operatorname{diag}(w_j)B^*$。特别地 $K_{ii}=\operatorname{Im}f_i/\operatorname{Im}z_i$，且

$$
\operatorname{rank}K=\min(q,r),\qquad
\operatorname{rank}G=\min(q+1,r).
$$

秩公式不预设未知支撑已分离可测。为证明它，取 $Q(x)=\prod_{i=1}^q(x-z_i)$。$B$ 的第 $j$ 列乘以非零数 $Q(\lambda_j)$ 后，各行成为 $Q(x)$ 及 $Q(x)/(x-z_i)$ 在支撑处的取值。后 $q$ 个多项式次数小于 $q$，且在 $z_k$ 处求值只留下第 $k$ 个，其值为 $Q'(z_k)\ne0$；它们线性无关。加上首一 $q$ 次多项式 $Q$，得到次数至多 $q$ 的一组基。在 $q+1$ 个互异实点求值可逆，因为非零的至多 $q$ 次多项式不能有 $q+1$ 个根。支撑更少时仅取常数行及所需探针行，支撑更多时取任意 $q+1$ 列。正权的 Gram 分解保持秩。去掉常数行后，同样清分母证明普通 Cauchy 秩公式；$q=0$ 时 $G=[W]$。

当 $r=q+1$ 时，还得到[明确的行列式](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.bordered_weighted_determinant)

$$
\det G=
\frac{\displaystyle\prod_jw_j\prod_{i<k}|z_i-z_k|^2
                 \prod_{j<\ell}(\lambda_j-\lambda_\ell)^2}
     {\displaystyle\prod_{i,j}|\lambda_j-z_i|^2}.
$$

常数可由上述多项式基算出：后 $q$ 行的系数行列式模方为探针 Vandermonde 模方，因为在全部 $z_i$ 求值时成为对角矩阵，其行列式是 $\prod_iQ'(z_i)$；除以求值 Vandermonde 后，模方恰为 $\prod_{i<k}|z_i-z_k|^2$。首一最高次行贡献模一，支撑求值贡献实 Vandermonde 平方，清列分母给出分母。空乘积也包括在内。所引声明在交换环上对两组探针 $z_i$、$z_i'$ 陈述，要求各 $\lambda_j-z_i$ 与 $\lambda_j-z_i'$ 可逆，这里取 $z_i'=\overline{z_i}$。没有常数行而 $r=q$ 时，$\det V$ 就是 [Cauchy 行列式](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.quotient_matrix_determinant)。

现在要求源是完整的 $M\ge1$ 次出现计数测度，权为正整数且 $W=M$。用 $q=M-1$ 个探针，$G$ 为 $M$ 阶半正定矩阵，所以

$$
G\succ0\quad\Longleftrightarrow\quad r=M
\quad\Longleftrightarrow\quad w_j=1\ \text{for every }j.
$$

这是秩公式与 $\sum_jw_j=M$ 的直接结果；$M=1$ 时无探针，$G=[1]$。一般正权的 $G\succ0$ 只说明至少有 $q+1$ 个可见支撑值，不说明权为一。向量读数即使对所有非实探针已知也可能漏掉重数：$A=\operatorname{diag}(1,2,3)$、$A'=\operatorname{diag}(1,2,2)$ 与 $v=(1,1,0)$ 给出相同向量 resolvent，维数相同，但只有前者单重；完整迹则不同。

### 完整单位计数谱的最优固定探针组 {#sec-om-appc-optimal-fixed-probes}

直接读取 Pick 满秩，并不是利用同一数据的唯一办法。**以下均为手工推导，未由 Lean 检查。** 已知整数 $M\ge2$、实数 $c$ 和 $L>0$，未知源是区间 $[c-L,c+L]$ 内完整的 $M$ 次实出现，每次权重为一，允许重复。在观察源之前选定探针，读取完整复数 $F(z)=\sum_{i=1}^M(\lambda_i-z)^{-1}$ 的两个实分量。精心设计的固定组只需 $q=\lceil M/2\rceil$ 个读数，即可恢复整个计数多项式及所有重数。反之，对每个少于此数的预定组、每个非空实开区间，都有读数相同的单重谱与恰含一个二重值的谱。下界中的谱可依赖给定探针组；这不是自适应或随机程序的下界。$M=1$ 的单重性无须读数，未知位置的识别仍需一个读数。

**先设计一组，再重构多项式。** 置 $n=2q$，选 $R>(M+1)L$，取 $t^n+1$ 的全部根。只查询上半平面的 $q$ 个点；实源的其余读数由共轭给出，无须新增观察。归一化为

$$
\begin{aligned}
\zeta_k&=\exp((2k+1)\pi i/n),&z_k&=c+R\zeta_k\quad(0\le k<n),\\
\mu_i&=(\lambda_i-c)/R,&r&=L/R,\\
g(t)&=\prod_{i=1}^M(t-\mu_i),&s(t)&=R F(c+Rt)=-g'(t)/g(t).
\end{aligned}
$$

$n$ 为偶数，故没有实探针；$g$ 在这些点不为零。最后的负号直接来自逐因子求导，重复因子也计入。对次数小于 $M$ 的 $h(t)=\sum_{j=0}^{M-1}h_jt^j$ 定义离散范数及算子 $D$：

$$
\begin{aligned}
\|v\|_n^2&=\frac1n\sum_{k=0}^{n-1}|v(\zeta_k)|^2,&Dh&=th'-Mh,\\
\|h\|_n^2&=\sum_{j=0}^{M-1}|h_j|^2,&\|Dh\|_n^2&=\sum_{j=0}^{M-1}(M-j)^2|h_j|^2\ge\|h\|_n^2.
\end{aligned}
$$

展开平方模即可证明：交叉项的系数是 $\zeta_k^{j-\ell}$ 的平均。$j=\ell$ 时为一；否则 $0<|j-\ell|<n$，等比和为零。偏移相位模为一，不改变对角项。另一方面，在单位圆节点上

$$
e(t)=tg'(t)/g(t)-M=\sum_i\frac{\mu_i}{t-\mu_i},\qquad
|e(t)|\le\frac{Mr}{1-r}=\varepsilon<1.
$$

若另一个实首一 $M$ 次多项式在这些探针处的对数导数已定义且相同，令 $h$ 为两多项式之差，则次数小于 $M$，且在所有节点上 $Dh=eh$。于是 $\|h\|_n\le\|Dh\|_n\le\varepsilon\|h\|_n$，迫使 $h=0$。这里甚至不要求竞争多项式的根也位于该区间；真实 $g$ 的位置界已足够。

写 $g=t^M+p$，通过以下实系数线性方程恢复次数小于 $M$ 的 $p$：

$$
(tp'+tsp)(\zeta_k)=-(Mt^M+ts t^M)(\zeta_k).
$$

共轭行只是同一实数据的表达。齐次算子的下界为 $1-\varepsilon$，故解唯一；真实源保证相容。$M$ 为奇数时是 $M+1$ 个实约束确定 $M$ 个实系数。恢复后由 $\gcd(g,g')$ 或完整实根隔离判定重数。例如 $M=4$ 时，围绕 $c$、半径 $R>5L$、角度 $\pi/4,3\pi/4$ 的两个探针已足够；直接用质量增广 Pick 矩阵读取完整秩则用了三个。减少读数用到的是完整单位计数与位置界，不能转用到任意正权。

**每个更小的预定组都丢失单重性信息。** 固定 $q$ 个互异上半平面探针 $z_j$，且 $2q<M$，任取非空实开区间 $I$。$q=0$ 时直接取区间中的任意单重与恰二重列表即可。设 $q\ge1$。以下 $2q$ 个实函数在 $I$ 上线性无关：

$$
\operatorname{Re}\frac1{(x-z_j)^2},\quad
\operatorname{Im}\frac1{(x-z_j)^2}\qquad(1\le j\le q).
$$

否则将实线性关系写成在 $z_j,\overline{z_j}$ 处有二阶极点的有理函数，清去分母。所得多项式在整个区间为零，故恒为零；各互异二阶极点的主部系数为零，又迫使原来的每个实系数为零。因此这些函数的取值向量张成 $\mathbb R^{2q}$，可以逐次选取 $2q$ 个互异点，使求值矩阵可逆。删除有限个已选点不会破坏张成性：若其余点有线性关系，连续性将其延到整个区间。补足成 $M-1$ 个互异点 $x_j\in I$，令 $a=x_1$，定义

$$
\begin{aligned}
G(z)&=(z-a)^2\prod_{j=2}^{M-1}(z-x_j),&m_1&=2,\quad m_j=1\ (j>1),\\
T_k(z)&=-m_kG(z)/(z-x_k)\quad(1\le k\le2q),&W_G(H)&=H'G-HG'.
\end{aligned}
$$

每个 $T_k$ 都是次数 $M-1$ 的实多项式，且 $T_k(a)=0$。对 $T_k/G$ 求导给出

$$
\frac{W_G(T_k)(z)}{G(z)^2}=\frac{m_k}{(z-x_k)^2}.
$$

前述可逆求值矩阵、正的列因子 $m_k$ 与非零的行因子 $G(z_j)^2$ 说明：从 $2q$ 个实系数 $u_k$ 到各 $W_G(\sum_k u_kT_k)(z_j)$ 的实线性映射可逆。因此可唯一选 $u_k$ 消去 $W_G(1)$ 的所有探针值，得到

$$
H=1+\sum_{k=1}^{2q}u_kT_k,\qquad H(a)=1,\qquad
\deg H<M,\qquad W_G(H)(z_j)=0.
$$

这只是有限线性求解，不需要隐函数定理。置 $A=G/(z-a)^2$，则 $A(a)\ne0$。在 $I$ 内为每个 $x_j$ 选互不相交的小闭区间；$a$ 的两端 $a-h,a+h$ 上，$G$ 的符号均为 $A(a)$ 的符号，其余各区间的两端符号相反。端点均不为根。令非零 $\tau$ 与 $A(a)$ 异号，并取

$$
0<|\tau|<\min_{\text{endpoints }x}\frac{|G(x)|}{1+|H(x)|},\qquad P=G+\tau H.
$$

所有端点符号保留，而 $P(a)=\tau$ 与其两端异号。介值定理在 $(a-h,a)$、$(a,a+h)$ 及其余 $M-2$ 个区间各给一根。$P$ 首一且次数为 $M$，故这 $M$ 个互异实根已耗尽次数，全都单重且在 $I$ 内；$G$ 恰有指定的二重值与其余单重值。又 $W_G(P)=\tau W_G(H)$ 在所有预定探针处为零，两多项式只含实根，因而分母均非零。于是 $P'/P=G'/G$，两完整单位计数预解式精确一致，证明所述下界。辅助系数 $u_k$ 不是谱权。

例如在已预定的探针 $i$ 处，取 $G(t)=t^3-t^2$、$H(t)=1-t+4t^2$。直接代入得 $W_G(H)(i)=0$；重复列表 $\{0,0,1\}$ 的读数为 $(1+5i)/2$。取 $\tau=1/1000$，$P=G+\tau H$ 在 $-1/10,0,1/10,9/10,1$ 处的值依次为 $-493/50000,1/1000,-806/100000,-7766/100000,1/250$。因此三个根分别位于 $(-1/10,0)$、$(0,1/10)$、$(9/10,1)$，全部单重，且在 $i$ 处读数不变。高斯有理探针下，一般构造也可选择有理节点、系数和 $\tau$；单重谱值是实代数数，不必有理。

**系数误差界不等于单重性容限。** 对上面的设计组，设每个上半平面报告满足 $|\widehat F-F|\le\eta$，补共轭，置 $\delta=R\eta$，并要求 $\varepsilon+\delta<1$。报告算子 $\widehat A h=th'+t\widehat s h$ 的下界为 $1-\varepsilon-\delta$。令实首一多项式 $\widehat g$ 是上述方程的最小二乘拟合；这个严格下界保证存在唯一解。在真实 $g$ 处，报告残差至多 $\delta\|g\|_n$；最小二乘性给拟合残差同一上界。两残差相减，并用单位圆上 $|g|\le(1+r)^M$，得到

$$
\|\operatorname{coeff}(\widehat g-g)\|_2
\le\frac{2\delta\|g\|_n}{1-\varepsilon-\delta}
\le\frac{2\delta(1+r)^M}{1-\varepsilon-\delta}.
$$

这些是归一化 $t$ 坐标的系数；回到原坐标须保留仿射替换的尺度。带噪拟合未必全实根；正向单重证书还须根隔离及严格符号或判别式裕量。即使支撑紧，令两个单重值 $a\pm d$ 趋向二重值 $a$，其余出现保持相同，以下差值仍趋于零：

$$
F_{\mathrm{simple}}(z)-F_{\mathrm{repeated}}(z)
=\frac{2d^2}{(a-z)((a-z)^2-d^2)}.
$$

故没有覆盖所有近碰撞源的统一正单重性噪声容限。半径条件 $R>(M+1)L$ 只是充分条件，不声称最优半径或条件数。这里没有取得实际 $\Xi$ 的完整窗口计数、正确坐标换算及全部外部零点、居中和背景误差，也没有证明算术单重性。

### 固定高度的聚簇精度锐阶 {#sec-om-appc-clustered-resolvent-precision}

最少精确读数并未决定可靠读出所需的位数。**以下仍是手工推导，未经 Lean 检查。** 保持上述完整 $M\ge2$ 次出现、单位权重、已知区间及设计组不变。若一个单谱的最小间距为 $\Delta>0$，该组将它与所有容许的重谱分开，距离下界为显式正常数乘 $\Delta^M$。这个指数是最坏情形的锐阶：对每个非空、固定、有限的上半平面探针组，都有同一区间内真实的单重／重根计数源，其读数距离恰为 $\Theta(\Delta^M)$。常数依赖 $M$、区间和探针位置，不宣称最优；$M=1$ 的单重性自动成立，不在此列。

**从两份真实源比较系数。** 令 $p,\widetilde p$ 为两份容许源在 $t=(z-c)/R$ 坐标下的首一计数多项式，$h=\widetilde p-p$，且 $s_p(t)=RF_p(c+Rt)=-p'(t)/p(t)$。设 $E$ 为已查询的上半组上两份精确 $F$ 读数差的最大模。实系数的共轭对称把同一界传到下半组。沿用上面的离散范数，得到

$$
\begin{aligned}
A_ph&=th'+ts_ph=Dh-e_ph,&|e_p|&\le\varepsilon,\\
A_ph&=t(s_p-s_{\widetilde p})\widetilde p,&
\|A_ph\|_n&\ge(1-\varepsilon)\|h\|_n,\\
\|\operatorname{coeff}(\widetilde p-p)\|_2
&\le\frac{RE(1+r)^M}{1-\varepsilon}.
\end{aligned}
$$

第一行是 $e_p=tp'/p-M$ 的代入，第二行来自两份对数导数恒等式；离散 Parseval 等式和反三角不等式给出下界。节点上 $|\widetilde p|\le(1+r)^M$ 给出最后一行。两份比较源都须符合采集契约；这比把任意带噪拟合当作真实源更强，也没有把未知幂矩当成已测数据。

**用符号括区间排除全部重谱。** 将 $p$ 的归一化单根排序为 $\mu_1<\cdots<\mu_M$，令 $d=\Delta/R$，围住每根的互不相交开区间为 $I_i=(\mu_i-d/3,\mu_i+d/3)$。任一端点处，本根因子模为 $d/3$，其余因子模至少 $2d/3$，所以

$$
|p(x)|\ge b_M(d)=\frac{2^{M-1}d^M}{3^M},\qquad
|h(x)|\le\sqrt{\sum_{j=0}^{M-1}|x|^{2j}}\,
\|\operatorname{coeff}h\|_2\le\sqrt M\|\operatorname{coeff}h\|_2.
$$

最后一步用到 $d\le2r$、$r<1/(M+1)$，故端点 $|x|\le5r/3<1$。每个括区间里恰有一个 $p$ 的单根，端点符号相反。于是若

$$
E<\tau_M(\Delta),\qquad
\tau_M(\Delta)=
\frac{(1-\varepsilon)2^{M-1}(\Delta/R)^M}
{3^M\sqrt M\,R(1+r)^M}.
$$

则 $|h|<|p|$ 保留两端符号。介值定理在每个 $I_i$ 内产生一个 $\widetilde p$ 的根；$M$ 个互异根已耗尽次数 $M$，每根必为单根。因此每个容许重谱与该参考源的读数距离均至少 $\tau_M(\Delta)$。

若同一复报告与两份源的最大绝对误差均不超过 $\eta$，三角不等式给出 $E\le2\eta$，所以 $\eta<\tau_M(\Delta)/2$ 排除共享报告的重谱。这是相对于已认证的单谱，或在已知最小间距承诺下的类间分离。实际拟合仍须给出经过证明的系数包围与符号括区间；任意噪声最小二乘输出不会自动实根化。若单独已有实首一拟合的系数误差界 $B$，同一符号论证在 $\sqrt M B<b_M(d)$ 时适用，不必预先假定拟合实根。

**达到该指数的真实计数源。** 令 $0<a\le L$，取第一类切比雪夫多项式 $T_M(\cos\theta)=\cos(M\theta)$，在原坐标中定义

$$
\begin{aligned}
C_M&=2^{1-M},&K_a&=C_Ma^M,\\
P_a(x)&=C_Ma^M T_M((x-c)/a),&Q_a(x)&=P_a(x)+K_a,\\
\Delta_a&=\alpha_Ma,&\alpha_M&=2\sin(\pi/M)\sin(\pi/(2M))>0.
\end{aligned}
$$

两者均首一、次数为 $M$。$P_a$ 的单根为 $c+a\cos((2j-1)\pi/(2M))$，$1\le j\le M$；相邻差为 $2a\sin(j\pi/M)\sin(\pi/(2M))$，最小值正是 $\Delta_a$。$Q_a$ 的根对应于奇数 $k\in\{1,\ldots,M\}$ 的 $\cos(k\pi/M)$。内点处，对余弦恒等式求导给出 $T_M'(\cos\theta)\sin\theta=M\sin(M\theta)=0$，故每个内点根至少二重。偶数 $M$ 有 $M/2$ 个内点，奇数 $M$ 有 $(M-1)/2$ 个内点和端点 $c-a$；这些最低重数已耗尽次数。故内点恰为二重，奇数情形的端点恰为单根。两份源都完整计数 $M$ 次、全在 $[c-a,c+a]$，且 $Q_a$ 确有重根；不宣称 $M>3$ 时只重一处。

只有常数项变化，牛顿恒等式因而给出两份源的前 $M-1$ 阶幂和相等，以及

$$
\sum_{Q_a(\nu)=0}\nu^M-\sum_{P_a(\lambda)=0}\lambda^M=-MK_a.
$$

这里根按出现次数求和；零阶计数也相等。这将迹矩比较接到当前读数模型，并不表示探针已取得这些矩。

由 $F_P=-P'/P$ 与 $Q_a'=P_a'$，每个上半平面探针满足

$$
\begin{aligned}
F_{Q_a}(z)-F_{P_a}(z)&=\frac{K_aP_a'(z)}{P_a(z)Q_a(z)},\\
|F_{Q_a}(z)-F_{P_a}(z)|&\le\frac{MC_Ma^M}{(\operatorname{Im}z)^{M+1}},\\
\lim_{a\to0^+}\frac{F_{Q_a}(z)-F_{P_a}(z)}{a^M}
&=\frac{MC_M}{(z-c)^{M+1}}\ne0.
\end{aligned}
$$

实根分解给出 $|Q_a(z)|\ge(\operatorname{Im}z)^M$、$|P_a'/P_a|\le M/\operatorname{Im}z$，证明第二行。$P_a,Q_a$ 逐系数趋向 $(x-c)^M$、$P_a'$ 趋向 $M(x-c)^{M-1}$，证明极限。固定有限非空组 $Z$ 上，最大模的归一化极限因此为正：

$$
\lim_{a\to0^+}\frac{\max_{z\in Z}|F_{Q_a}(z)-F_{P_a}(z)|}{a^M}
=\max_{z\in Z}\frac{MC_M}{|z-c|^{M+1}}>0.
$$

结合 $\Delta_a=\alpha_Ma$，读数距离为 $\Theta(\Delta_a^M)$。逐分量中点报告同时逼近两份源，最大误差恰为距离的一半。这既说明没有无间距承诺的统一正误差容限，也与设计组的充分界一起证明最坏情形指数 $M$ 的锐性；并非每份谱都如此病态。

固定高度是关键：令 $y_*=\min_{z\in Z}\operatorname{Im}z>0$；若探针随 $a$ 逼近实轴，$y_*^{-(M+1)}$ 随 $y_*\to0$ 增长，不能把上述界当作常数固定的 $a^M$ 精度预算。增加固定组内的探针数并不消除这个族的指数；自适应组、随间距缩放的高度、相对误差、任意实权重及未知总计数不在此契约内。$M=2,3$ 分别给出二次、三次阶；其他根保持分离的孤立两根碰撞是不同的局部情形。这里没有取得实际 $\Xi$ 的窗口计数、坐标换算及每个外部零点、中心化、背景和复读数的完整误差；算术零点单重性仍是开放问题。

### 近实轴标量读数的无参考谱单重性证书 {#sec-om-appc-near-real-scalar-certificate}

固定高度的病态并不排除另一种采集设计：把探针移近每个候选窗口，只读虚部。单个单位出现贡献一个正峰；若某窗为空，全部远处峰的总贡献仍有上界。**以下均为手工推导，未经 Lean 检查。** 中心的寻找与近实轴读数的取得都是独立输入，不是此证书的输出。

**先排除空窗，再用完整计数穷尽所有出现。** 给定整数 $M\ge2$，未知源是完整的 $N\le M$ 个实数出现 $\lambda_j$，每次权重为一，允许重合。选择 $M$ 个两两不交的开区间 $I_i=(x_i-r_i,x_i+r_i)$，其中 $r_i>0$，并取 $h_i>0$。在名义探针处定义

$$
\begin{aligned}
f(z)&=\sum_{j=1}^N\frac1{\lambda_j-z},\\
u_i&=h_i\operatorname{Im}f(x_i+ih_i)
=\sum_{j=1}^N\frac{h_i^2}{(\lambda_j-x_i)^2+h_i^2},\\
B_i&=\frac{Mh_i^2}{r_i^2+h_i^2}.
\end{aligned}
$$

实报告满足已证明的 $|\widehat u_i-u_i|\le\epsilon_i$、$\epsilon_i\ge0$。证书要求每个 $i$ 都有

$$
\widehat u_i-\epsilon_i>B_i.
$$

若 $I_i$ 为空，则所有 $|\lambda_j-x_i|\ge r_i$，每项至多 $h_i^2/(r_i^2+h_i^2)$，故 $u_i\le B_i$；但报告给出 $u_i\ge\widehat u_i-\epsilon_i>B_i$，矛盾。因此每窗至少有一次出现。从各窗选择一个出现指标；不交性使选择映射单射，故 $M\le N$。与输入 $N\le M$ 合用得 $N=M$，选择映射满射。任何窗内第二次出现或窗外出现都会留下未选指标，故各窗恰好一次、窗外没有出现。同值不可能位于两个不交窗口，因此整份源全部单重。这一可靠性证明没有预设简单参考谱，也不需要紧支撑；任意中心可使检验无结论。

严格不等号不可改成非严格：取中心 $-1,1$、开半径一及零点处二次出现，两读数恰等于 $B_i=2h^2/(1+h^2)$，但两窗均空。完整发生次数上界也不可删：在各中心各放一次、令高度充分小即可通过；再添一次重复只增加所有正读数，仍会通过。任意正总质量上界不能替代单位发生次数：一个单位原子分成两个同位置的半权原子，所有读数完全不变。

**设计高度及通过保证。** 若中心间距至少 $\Delta>0$，取

$$
r=\Delta/3,\qquad h=\frac{r}{\sqrt{2M-1}},\qquad B_i=\frac12.
$$

这些开窗不交；将 $h^2=r^2/(2M-1)$ 代入即得阈值。于是 $\widehat u_i-\epsilon_i>1/2$ 对所有不超过 $M$ 次的完整单位源都是可靠证书。为说明它确能通过，另假设每个中心恰有一次出现：自身贡献一，其余项非负，故 $u_i\ge1$。每个误差至多 $\epsilon<1/4$ 的报告都有 $\widehat u_i-\epsilon\ge1-2\epsilon>1/2$。原始虚部误差 $\eta$ 对应 $\epsilon=h\eta$，因此 $\eta<1/(4h)$ 足够。

若每个中心距某次出现至多 $ah$，其中 $0\le a<1$，自身峰至少 $1/(1+a^2)$；同样的证明给出充分条件

$$
\epsilon<\frac12\left(\frac1{1+a^2}-\frac12\right).
$$

$a=1/2$ 时为 $\epsilon<3/20$。这是关于所给中心的条件性通过保证，并不寻找中心。由于 $ah<r$，同一次出现不能服务两个窗口。每个探针只采一个实标量；这里没有最优查询数或谱重构结论。

**真实单重／重根源的同阶分离。** 固定中心恰为 $p=(x_1,\ldots,x_M)$ 的完整简单源，最小间距为 $\Delta$，以 $U(p)$ 记上述 $M$ 维归一化读数。任意重复的完整 $M$ 次源 $q$ 至多有 $M-1$ 个不同值，故至少一窗为空；在该指标 $U_i(q)\le1/2$，而 $U_i(p)\ge1$。反向构造则选 $p$ 中最近的相邻一对，把两次出现都移至中点，其他保持原位。两值之间没有其他值，所得源恰有一个二重值，且保持总计数及任何包含原谱的紧区间。每个归一化峰在 $[0,1]$ 内；每个探针上只变了两个峰，新旧两项和都在 $[0,2]$ 内。因此若 $D(p)$ 为到全部重复完整 $M$ 次源读数的下确界，便有

$$
\frac12\le D(p)=\inf_{q\ \mathrm{repeated}}\|U(p)-U(q)\|_\infty\le2.
$$

原始虚部读数的相应距离在 $1/(2h)$ 与 $2/h$ 之间。两个实向量有误差半径 $\epsilon$ 的共同报告，当且仅当距离至多 $2\epsilon$：必要性是三角不等式，充分性取逐分量中点。因此证书容许 $\epsilon<1/4$，而所构造的同计数单重／重根源在半径至多一时确有共同报告。这里只匹配精度尺度，不主张一般情形的最佳常数。

**两次出现的精确距离。** 取 $p=(-\Delta/2,\Delta/2)$，在两个中心用相同高度 $h$ 读数，令 $t=\Delta^2/h^2>2$。简单源的两读数都是 $A=(t+2)/(t+1)$。每个重复二次源都是 $q=(v,v)$；$v$ 到至少一个中心的距离不小于 $\Delta/2$，该读数至多 $C=8/(t+4)$。因 $A-C>0$，最大坐标差至少 $A-C$；$v=0$ 时两坐标同时等于 $C$，恰好取到下界。因此

$$
\begin{aligned}
D_2(t)&=\inf_{v\in\mathbb R}\|U(p)-U((v,v))\|_\infty
=\frac{t(t-2)}{(t+1)(t+4)},\qquad t>2,\\
D_2(27)&=\frac{675}{868}.
\end{aligned}
$$

设计高度在 $M=2$ 时给 $t=27$；中点报告的精确歧义半径为 $675/1736$，更小半径排除任何重复二次源与此参考共享报告。它是相对该参考的报告类分离，区别于保守证书保证通过所用的 $1/4$。这里不对 $t\le2$ 断言同一公式。

**把位置误差计入名义读数。** 设名义点 $z=x+ih$，实际点满足 $|z'-z|\le d<h$，在 $z'$ 取得的虚部读数有原始加性误差至多 $\eta$。报告仍乘以名义高度 $h$。对每个实出现，$|\lambda-z|\ge h$、$|\lambda-z'|\ge h-d$，故

$$
\begin{aligned}
\left|\frac1{\lambda-z'}-\frac1{\lambda-z}\right|
&\le\frac{d}{h(h-d)},\\
|\widehat u-u|&\le h\eta+\frac{Md}{h-d}.
\end{aligned}
$$

第一行由通分恒等式得到；求和后乘 $h$，再加测量误差得到第二行。将其右侧选作 $\epsilon$ 才覆盖实部及虚部的位置偏移。要使位置项小于给定 $b>0$，该界等价地要求 $d<bh/(M+b)$。若改用实际高度归一化，须另外计算高度变化项；外部零点或背景扣除的已证明名义归一化误差也须相加。

固定 $M$ 时，同时把源和探针坐标缩放正因子 $s$，则 $h$ 乘 $s$、原始 resolvent 除以 $s$、$u$ 不变。所以这里的常数量级是单位出现峰高的归一化误差，原始虚部尺度为 $1/h$；它不是随 $M$ 一致的整个变换相对误差界，因为 $u$ 可大至 $M$。这与固定高度的 $\Delta^M$ 障碍不矛盾：现在 $h$ 随间距变小，中心知识须精确到 $ah$，统一位置误差界还要求约 $h/M$ 的登记精度。

实际零点应用仍须独立取得完整有限窗发生次数上界、单位零点重数留数、真实纵坐标与全部链式因子、所要求小位移处的标量读数，以及每个探针处全部外部零点、中心化项和解析背景的误差。无限中心化的 $s$ 坐标 $\Xi$ resolvent 不能直接当作此有限未中心化纵坐标变换。RH 与 Dirichlet GRH 没有提供这些采集数据或零点单重性；一般 Hecke／Dedekind／Artin GRH 仍是另一类开放前沿。此有限证书没有给出新的独立 RH 证明或算术单重性定理。

### 无须计数或源中心的预定网格证书 {#sec-om-appc-count-free-grid}

空窗检验依赖完整发生次数上界。若改问「有无过高的峰」，正性提供另一条路：二重值必在附近留下超过单峰的读数。**以下均为手工推导，未经 Lean 检查。** 保留有限实单位出现源及上面的 $f$，但不向观察者提供总次数 $N$。给定待检闭区间 $[A,B]$、宽度 $W=B-A>0$ 与设计尺度 $\Delta>0$，预先选择

$$
\begin{aligned}
h&=\Delta/8,&n&=\lceil W/h\rceil,&x_i&=A+iW/n\quad(0\le i\le n),\\
U_h(x)&=h\operatorname{Im}f(x+ih)
=\sum_{j=1}^N\frac{h^2}{(\lambda_j-x)^2+h^2},&k&=n+1\le8W/\Delta+2.
\end{aligned}
$$

网格只依赖区间和设计尺度；$n\ge1$，网距 $W/n\le h$。端点也在网格内，所以区间每个值距某个中心至多 $h/2$。设实报告满足已证明的 $|\widehat U_i-U_h(x_i)|\le\epsilon_i$、$\epsilon_i\ge0$。要求**每个**中心都通过严格上峰检验

$$
\widehat U_i+\epsilon_i<\frac85\qquad(0\le i\le n).
$$

若区间中某个 $t$ 至少出现两次，在最近中心的两项之和至少 $2/(1+1/4)=8/5$；其余项非负。因此该中心必有 $U_h(x_i)\ge8/5$，与上误差界矛盾。这证明区间内每个出现值至多一次；只有另知整份源支撑在区间内，才得到全源单重性。可靠性不需要次数上界，也允许任意区间外正出现。

严格性不能删：若相邻网点距离恰为 $h$，在中点放两次出现，则这两个最近读数恰为 $8/5$、其他更小。任意正权出现也不能替代此单位出现契约：把一个单位原子分成两个同位置半权原子，全部读数不变。若允许无预算的带符号背景，权重 $-2$ 的同位置原子还能消去整个二重峰。检验失败只表示无结论；很近但不同的两值也能形成高峰。该证书不重构源，不估计未知最小间距，也不认证所选 $\Delta$ 就是真间距。

**分离源为何一致通过。** 另外假设完整源两两相距至少 $\Delta$。任取实数 $x$，将距离排序为 $d_1\le\cdots\le d_N$。前 $r$ 个值落在长度 $2d_r$ 的区间，其相邻间距至少 $\Delta$，故 $d_r\ge(r-1)\Delta/2$。最近项至多一；其余项用此下界，再以有限望远镜和估计：对整数 $L\ge1$，

$$
\begin{aligned}
\sum_{r=1}^L\frac1{r^2}
&\le1+\sum_{r=2}^L\frac1{r(r-1)}=2-\frac1L\le2,\\
U_h(x)&\le1+\frac{4h^2}{\Delta^2}\sum_{r=1}^{N-1}\frac1{r^2}
\le1+\frac{8h^2}{\Delta^2}=\frac98.
\end{aligned}
$$

$N=0$ 时读数为零，$N=1$ 时只需最近项界；不使用空和的望远镜公式。于是每个误差不超过 $\epsilon<19/80$ 的报告都通过，因为 $\widehat U_i+\epsilon_i\le9/8+2\epsilon<8/5$。系数二来自报告可能高估一次、检验又加上一次误差。这里的可靠性无间距前提；一致通过保证则需要完整源的间距承诺。误差是单位峰高归一化的绝对误差，常数未声称最优。

**任意固定高度也不能消除查询数量级。** 取固定归一化误差 $\epsilon=1/10$，考虑任何预定的 $k$ 个实中心 $c_i$ 和正高度 $h_i$。它们可依赖区间和 $\Delta$，但不能依赖未知源。对每份候选 $p$，读数为 $U_i(p)=h_i\operatorname{Im}f_p(c_i+ih_i)$，其中 $f_p$ 是其完整单位出现变换。若 $W>\Delta$ 且

$$
6k\Delta<W-\Delta,
$$

则区间内存在简单源 $p_t=(t-\Delta/2,t+\Delta/2)$ 与二重源 $q_t=(t,t)$，在全部这些探针处共享误差至多 $1/10$ 的报告。两源都恰有两次单位出现，简单源的间距恰为 $\Delta$。

证明如下。可用中点区间 $J=[A+\Delta/2,B-\Delta/2]$ 的长度为 $W-\Delta$；$k$ 个闭区间 $[c_i-3\Delta,c_i+3\Delta]$ 的并长度至多 $6k\Delta$。这个有限长度界可由排序、合并相交区间并求和直接证明。因此可选 $t\in J$ 位于并集外，使全部 $|t-c_i|>3\Delta$。置 $a=\Delta/2$、$d=t-c_i$、$K_h(s)=h^2/(s^2+h^2)$。直接微分及 $(s^2+h^2)^2\ge4s^2h^2$ 给出

$$
\begin{aligned}
K_h''(s)&=\frac{2h^2(3s^2-h^2)}{(s^2+h^2)^3},\\
|K_h''(s)|&\le\frac{6h^2}{(s^2+h^2)^2}\le\frac3{2s^2}\quad(s\ne0),\\
K_h(d+a)+K_h(d-a)-2K_h(d)
&=\int_{-a}^a(a-|v|)K_h''(d+v)\,dv.
\end{aligned}
$$

最后一式由两次微积分基本定理得到。因 $|d|>3\Delta\ge2a$，在积分区间 $|d+v|\ge|d|/2$，故二阶导数至多 $6/d^2$；三角权重积分为 $a^2$。对任意 $h_i>0$ 一致得到

$$
|U_i(p_t)-U_i(q_t)|\le\frac{6a^2}{d^2}
=\frac{3\Delta^2}{2d^2}<\frac16<\frac15.
$$

逐分量中点报告到两者的误差均小于 $1/12<1/10$。所以在此固定误差下，任何区分所有完整 $\Delta$ 分离简单源与区间内重根源的非自适应标量组都需 $k\ge(W-\Delta)/(6\Delta)$。与网格上界合用，当 $W/\Delta\to\infty$ 时查询阶为 $\Theta(W/\Delta)$。这没有优化常数，也不约束自适应程序、完整复数读数、导数、积分或把多次读数编码成一次的查询；更没有对任意小间距简单源的一致通过保证。

**位置登记也可不依赖次数。** 名义探针为 $z_i=x_i+ih$，实际探针满足 $|z_i'-z_i|\le d_i<h$，记 $\tau_i=d_i/h$。实际标量仍以名义 $h$ 归一化；报告相对此实际标量的完整加性误差为 $\epsilon_i$，原始虚部测量误差 $\eta_i$ 贡献 $h\eta_i$。定义

$$
\begin{aligned}
L(\tau)&=\frac{1-\tau}{(1+\tau)^2},&R(\tau)&=\frac{1+\tau}{(1-\tau)^2},\\
L(\tau_i)U_h(x_i)&\le U_i'=h\operatorname{Im}f(z_i')\le R(\tau_i)U_h(x_i).
\end{aligned}
$$

对每个实原子，$|\lambda-z_i|\ge h$；三角不等式使模长比 $|\lambda-z_i'|/|\lambda-z_i|$ 及高度比 $\operatorname{Im}z_i'/h$ 都在 $[1-\tau_i,1+\tau_i]$ 内。实际正项与名义正项之比恰为 $(\operatorname{Im}z_i'/h)|\lambda-z_i|^2/|\lambda-z_i'|^2$，故在 $[L,R]$ 内。逐项求和即得显示界；无须除以可能为零的总读数，空源也适用。

可靠证书改为对每个 $i$ 要求 $\widehat U_i+\epsilon_i<L(\tau_i)8/5$；对完整分离源，一致通过的充分条件是

$$
R(\tau_i)\frac98+2\epsilon_i<L(\tau_i)\frac85.
$$

例如 $\tau_i\le1/100$、$\epsilon_i\le1/10$ 足够：$L$ 在 $[0,1)$ 递减、$R$ 递增，在端点作有理比较即得严格不等式。这给出与 $N$ 无关、量级为 $h=\Delta/8$ 的充分位置预算，未优化该预算。

实际探针处额外的非负外部项只会提高峰，保留可靠性；若要保证通过，仍须证明其上界 $T_i$，并在上式左侧加入 $T_i$。所有带符号的解析背景或扣除误差须计入 $\epsilon_i$，否则可能抹去重峰。实际零点应用仍缺单位重数正纵坐标变换的识别、全部坐标因子、小高度采集、网格登记及完整外部／解析误差；上述有限论证并未取得这些数据，也未证明算术单重性或独立 RH。先看如何按报告选择下一次查询，再回到固定次数、精确复读数的坏组比较。

### 自适应二分：只细分尚未通过的窗口 {#sec-om-appc-adaptive-scalar-certificate}

预定网格在没有峰的地方也付出细网格成本。上峰证书却允许先查询宽窗口，只把尚未通过的窗口一分为二。以下是完整的**手工推导**；数据为有理数时，其中的可靠性与给定深度时的两种结局另由 Lean 验证，见逐处的链接，无界深度的终止、深度界与查询计数仍是手工推导。源仍为完整有限实出现列表 $\lambda_1,\ldots,\lambda_N$，每次权重一，允许重复及 $N=0$；$N$ 不是算法输入。测试闭区间 $I=[A,B]$，宽 $W=B-A>0$。每次查询返回实报告 $\widehat U$ 及已证明的误差 $e$，满足

$$
|\widehat U-U_h(c)|\le e,\qquad 0\le e\le\frac1{10}.
$$

报告和误差可依赖此前全部记录，甚至作不利选择。误差按名义单位峰高作绝对归一化。开始时只有窗口 $I$；按广度优先处理尚未通过的闭窗口 $J=[a,b]$。取长度 $\ell=b-a$、中心 $c=(a+b)/2$ 及高度 $h=\ell$，恰在

$$
\widehat U+e<\frac85
$$

时接受该窗口；否则以两个闭半窗替代它。所有窗口都接受后返回“$I$ 内单重”。也可给定有限深度预算，过程便总会结束：[要么 $I$ 的每个位置都落在某个接受窗口中，要么最深层有一个窗口未被接受](lean:D5/S3/Analysis/PeakWindowBisection.halving_ends_with_cover_or_refusal)，后一情形返回“无结论”。有理端点、报告及误差界使窗口、探针与严格比较均为有理运算；实际变换读数仍由采集契约供应。

**可靠性与端点。** $J$ 内每次出现都有 $|\lambda-c|\le\ell/2$，故对 $U_\ell(c)$ 至少贡献 $4/5$。两次出现，不论其值相等还是不同，都迫使 $U_\ell(c)\ge8/5$。于是[每个接受窗口至多含一次出现](lean:D5/S3/Analysis/PeakWindowBisection.at_most_one_occurrence)，按完整列表计重数。[有限接受覆盖排除 $I$ 中任何重复值](lean:D5/S3/Analysis/PeakWindowBisection.successful_run_excludes_repetition)；只有另知全源支撑在 $I$ 内，才认证全源单重性。两个闭半窗在中点重叠不会破坏覆盖或推论：单次出现可被两窗覆盖，重复端点却不能落在任何接受窗口中。

严格不等式还保护更强的“窗内至多一次”不变量：恰有两次出现分别位于窗口两端时，精确读数等于 $8/5$，不能接受。未通过不是重根证据，因为两个不同近值也可失败。单位正出现、完整读数及已证明误差仍不可省略。

**无需知道间距的定性终止。** 无界深度的过程终止，当且仅当完整有限源在闭区间 $I$ 内的每个值都单重。必要性由可靠性给出。充分性先处理空源：$\widehat U+e\le2e\le1/5$，根窗立即通过。非空时，重复支撑值构成有限集 $E$；在局部单重假设下，它与紧区间 $I$ 不交。取 $r>0$ 小于 $E$ 到 $I$ 的距离，并小于不同支撑值最小间距的一半；空集或不足两个不同值时，相应约束省略。每个 $c\in I$ 距离小于 $r$ 的出现至多一次：两不同值会违反间距，同值两次会违反 $E$ 的距离。其余每次贡献至多 $\ell^2/r^2$，故一致有

$$
U_\ell(c)\le1+\frac{N\ell^2}{r^2}.
$$

二分长度趋零；在某个有限深度使右侧至多 $9/8$。此后每个允许报告都满足 $\widehat U+e\le9/8+1/5=53/40<8/5$，所以有限多次查询后全部接受。证明允许 $I$ 外存在重复值。反之，$I$ 内的重复值总属于一个不能接受的子窗，故不能终止。这是**半判定**：只有有限的成功证书；不终止不是有限的否定答案。它也没有从报告取得有效终止深度。

**分离源的深度与逐层查询计费。** 另设完整源两两 $\Delta$-分离，$\Delta>0$。上节距离排序及有限望远镜和在任意高度给出 $U_h(c)\le1+8h^2/\Delta^2$。定义

$$
D=\min\{d\in\mathbb N:W2^{-d}\le\Delta/8\}.
$$

深度 $D$ 的每个已到达窗口都通过；$D=0$ 亦可。无界算法不读取 $\Delta$。关键是查询数不等于完整深度 $D$ 网格的大小。深度 $d$ 的名义中心间距为 $\ell=W2^{-d}$。固定一次出现 $\lambda$，将它到该层已查询中心集 $\mathcal C_d$ 的距离排序为 $s_1\le\cdots\le s_K$。前 $k$ 个中心跨度至少 $(k-1)\ell$、至多 $2s_k$，故 $s_k\ge(k-1)\ell/2$。最近峰至多一，其余用同一有限倒数平方和估计，得到（$K\ge1$）

$$
\sum_{c\in\mathcal C_d}
\frac{\ell^2}{(\lambda-c)^2+\ell^2}\le1+4\sum_{k=1}^{K-1}\frac1{k^2}\le9.
$$

空子集的和为零。对完整列表的 $N$ 次出现求和，交换两个有限和，该层真实读数总和至多 $9N$。此步**不要求源分离**，重复或区间外出现也按次数计费。失败窗口满足 $\widehat U+e\ge8/5$，而 $\widehat U+e\le U+2e\le U+1/5$，故真实读数至少 $7/5$。失败数 $F_d$ 及查询数 $Q$ 因而满足

$$
F_d\le\min(2^d,45N/7),\qquad
Q\le1+2\sum_{d=0}^{D-1}\min(2^d,45N/7).
$$

每个查询节点恰为根，或一个深度小于 $D$ 的失败节点的两个子节点之一；这证明后式，包括查询深度 $D$ 的叶子。$D=0$ 时空和给 $Q=1$，$N=0$ 时根窗接受亦给一。对 $N\ge1$ 令 $C_N=45N/7$、$d_0=\lceil\log_2 C_N\rceil$。$d<d_0$ 的几何和小于 $2C_N$，其后每层至多 $C_N$，所以

$$
\begin{aligned}
Q&\le1+2C_N\bigl(2+\max(0,D-d_0)\bigr),\\
Q&=O\!\left(N\left[1+\log_+\!\frac{W}{N\Delta}\right]\right),
\qquad \log_+t=\max(0,\log_2t).
\end{aligned}
$$

为核对正部与边界，$W/\Delta<1/8$ 时 $D=0$。其余情形 $D\le1+\log_2(8W/\Delta)$、$d_0\ge\log_2 C_N$，故 $D-d_0\le1+\log_2((56/45)W/(N\Delta))$；其正部至多 $2+\log_+(W/(N\Delta))$。常数绝对，$N$ 只是分析参数。

**与非自适应下界公平比较的有限版本。** 给定设计值 $\Delta$ 只用来规定深度预算 $D$，到该层不再分裂，输出“单重”或“无结论”。逐层计费从未要求分离，所以此有限查询界对每个完整有限源成立，包括重复源。只有在明确承诺“完整源全局 $\Delta$-分离，或 $I$ 内存在重复值”下，“无结论”才可解释为重复分支：分离源全部通过，重复值则保留未通过叶子。承诺外仍是无结论。

特别地，两类都限于 $I$ 内完整的两次出现，且 $W>\Delta$ 时，此有限承诺判别在每个允许报告下用 $O(1+\log(W/\Delta))$ 次查询；上节已证明，相同归一化误差 $1/10$ 下，每个非自适应标量组至少需 $(W-\Delta)/(6\Delta)$ 次。这给出对数与线性的自适应优势，未给最优自适应下界。一次查询是一个标量；高度与位置认证、位复杂度、运行时间、实际 $\Xi$ 求值及完整复采集成本没有被计入查询次数。

**定位误差与正尾项。** 仍以名义 $h=\ell$ 归一化，允许实际探针偏差至多 $\tau h$，$0\le\tau\le1/100$。误差 $e$ 现相对于实际标量。复用上节逐原子证明的 $L(\tau)U\le U'\le R(\tau)U$，改为在 $\widehat U+e<L(\tau)8/5$ 时接受。两次窗内出现仍阻止接受。$L$ 递减、$R$ 递增，而端点的两个精确裕量为

$$
\begin{aligned}
L(1/100)\frac85-R(1/100)\frac98-\frac15
&=\frac{21492197}{111088890}>0,\\
\frac{L(1/100)8/5-1/5}{R(1/100)}-\frac{13}{10}
&=\frac{6563549}{515150500}>0.
\end{aligned}
$$

因此分离源仍在深度 $D$ 通过，失败节点的名义读数至少 $13/10$；逐层界只须把 $45N/7$ 换成 $90N/13$。定性终止也保留，因为 $U\le1+N\ell^2/r^2$ 最终进入同一严格通过裕量。每个缩小高度处的位置认证仍是采集义务。

额外未知的非负外部项保留可靠性，却可能使窗口一直失败，不能自动保留终止或查询计费。上式的 $N$ 包括完整有限列表中全部外部出现；进一步的尾项须另有逐点及逐层预算，才能转移通过与复杂度结论。带符号背景或减法误差须计入完整加性误差。下面用局部有限计数及正尾界处理无限源，再回到使用另一输入契约的精确复读数坏组。

### 无限出现谱：可和性与尾项的查询代价 {#sec-om-appc-infinite-adaptive-certificate}

无限总计数不能放进 $9N$ 的逐层界，但读数不必因此失去意义。关键是局部有多少次出现，以及外部质量在当前高度贡献多少。以下是完整的**手工推导，未经 Lean 检查**；不提供算术零点采集或单重性。令 $J$ 为可数出现指标集，可有限或为空，$\lambda_j\in\mathbb R$；每次权重为一，相等值仍保留各自指标。先用非负扩展和定义

$$
S=\sum_{j\in J}\frac1{1+\lambda_j^2},\qquad
U_h(c)=\sum_{j\in J}\frac{h^2}{(\lambda_j-c)^2+h^2},\quad h>0.
$$

**恰好保证读数有限的条件。** $S<\infty$ 当且仅当某一正高度读数有限，也当且仅当全部正高度读数有限。固定 $c,h$，置 $L=\max(2,2c^2+h^2)$、$K=\max(2,(1+2c^2)/h^2)$。由 $(\lambda-c)^2\le2\lambda^2+2c^2$ 及 $\lambda^2\le2(\lambda-c)^2+2c^2$ 得

$$
\frac{h^2/L}{1+\lambda^2}
\le\frac{h^2}{(\lambda-c)^2+h^2}
\le\frac{h^2K}{1+\lambda^2}.
$$

两侧比较常数严格为正，逐有限部分和比较即证等价。不能把不可和实级数的默认取值当作读数。此后假设 $S<\infty$。它还保证每个有界区间内仅有有限个出现指标，包括全部重数：$[-M,M]$ 内每项对 $S$ 至少贡献 $(1+M^2)^{-1}$。反之，局部有限不够；全部单重的 $\lambda_n=\sqrt n$ 给 $S=\sum_{n\ge1}(n+1)^{-1}=\infty$，故每个正高度读数都无限。其发散可直接按二进制调和块验证。

完整复变换须保留补偿：

$$
F(z)=\sum_j\left(\frac1{\lambda_j-z}-\frac{\lambda_j}{1+\lambda_j^2}\right),\qquad
h\operatorname{Im}F(c+ih)=U_h(c).
$$

为证明这不是对发散预解式形式取虚部，将被加项写成 $(1+\lambda_jz)/((\lambda_j-z)(1+\lambda_j^2))$。在任一避开实轴、满足 $|z|\le M$ 的紧集上，$|\lambda_j|\ge\max(1,2M)$ 时，其模至多 $2(1+M)/(1+\lambda_j^2)$；其余仅有限项，且分母在该紧集上一致远离零。因此级数绝对局部一致收敛，与枚举无关，和函数全纯；减项为实数，逐项取虚部给出等式。未经补偿的级数未必收敛：$\lambda_n=n$ 在 $z=i$ 的实部项为 $n/(n^2+1)\ge1/(2n)$，而正读数仍有限。

**加宽窗口及完整外部预算。** 固定闭区间 $I=[A,B]$、$W=B-A>0$ 和 $R>0$，令 $K_R=[A-R,B+R]$，$N_R$ 为其中的有限出现次数。外部系数满足

$$
\begin{aligned}
C_R&=\sum_{\lambda_j\notin K_R}\operatorname{dist}(\lambda_j,I)^{-2}<\infty,\\
0&\le U_h(c)-U_{h,\mathrm{local}}(c)\le h^2C_R\quad(c\in I).
\end{aligned}
$$

确实，置 $M=\max(|A|,|B|)$，外部距离 $d>R$ 满足 $|\lambda_j|\le d+M$，故 $(1+\lambda_j^2)/d^2\le2+(1+2M^2)/R^2$；以此常数乘外部部分的 $S$ 即控制 $C_R$。各项的 $|\lambda_j-c|\ge d$ 给第二行。外部重复值保留全部重数，无须单重或分离。

使用上节相同的二分规则及名义读数误差 $|\widehat U-U_h(c)|\le e\le1/10$、$e\ge0$，在 $\widehat U+e<8/5$ 时接受。每次窗内出现仍贡献至少 $4/5$，所以局部可靠性和闭端点结论原样成立。无限深度程序**恰在闭区间 $I$ 内全部值单重时终止**，不要求整个无限源单重。必要性由可靠性给出。充分性只用有限的 $K_R$ 出现列表：其重复值远离 $I$，互异支撑值间有正的最小距离。选 $r>0$ 小于重复值到 $I$ 的距离及互异值间距的一半，略去空限制，则每个 $c\in I$ 的 $r$ 邻域至多有一次局部出现。因此

$$
U_h(c)\le1+h^2(N_R/r^2+C_R).
$$

充分深处附加项至多 $1/8$，每个允许报告都有 $\widehat U+e\le53/40<8/5$，所以有限层后全部接受。空局部列表也包含在内。反之，窗内重复值每层都在某个失败子窗中，包括共享端点，故阻止终止。这里仍只是半判定；不终止不构成有限否定，存在的 $r,C_R$ 也不是从报告中算出的数据。

**可执行深度须有有效尾界。** 另给 $\Delta>0$、局部 $K_R$ 出现列表两两 $\Delta$ 分离的承诺及有限实认证上界 $T\ge C_R$。上节有限距离排序证明给 $U_{h,\mathrm{local}}\le1+8h^2/\Delta^2$。取最小非负整数 $D$ 使

$$
h_D=W2^{-D}\le\Delta/8,\qquad h_D^2T\le1/8.
$$

于是每个到达的深度 $D$ 窗口满足 $U\le5/4$、$\widehat U+e\le29/20<8/5$。$D=0$ 和 $T=0$ 均允许。要用有理比较实际计算深度，应提供有理 $A<B$、正有理设计值 $\Delta$ 及有理认证上界 $T$，或其他有效界、或已证明满足上式的整数 $D$；任意实参数的存在不等于算法输入。有限预算版本仅在明确承诺「局部 $K_R$ 出现两两 $\Delta$ 分离，或 $I$ 内有重复值」时才可由未决叶判为重复分支。承诺外的简单源仍可能未决。

**局部计数加尾项的逐层计费。** 在深度 $d$ 置 $h_d=W2^{-d}$。上节中心间距证明将每次局部出现对全部已查中心的总贡献控制在 $9$；它不需要源分离。中心最多 $2^d$ 个，故完整外部贡献至多 $2^dh_d^2C_R=Wh_dC_R$。非负求和可与有限中心和交换；无需使用无限总计数。每次失败的真读数至少 $7/5$，故令 $a=45N_R/7$、$b=(5/7)W^2T$ 后，对任意有限深度预算 $D$ 有

$$
\begin{aligned}
F_d&\le\min(2^d,a+b2^{-d}),\\
Q_D&=1+2\sum_{d<D}F_d
\le1+2\sum_{d<D}\min(2^d,a+b2^{-d}).
\end{aligned}
$$

树恒等式只数深度 $D$ 之前失败节点的两个孩子。无局部分离时这个查询界也成立。更精确地，用 $\min(x,a+y)\le\min(x,a)+\min(x,y)$ 可把尾项代价降为平方根阶：

$$
Q_D\le1+2\sum_{d<D}\min(2^d,45N_R/7)
+\min\left(\frac{20}{7}W^2T,\,6\sqrt{5/7}\,W\sqrt T\right).
$$

证明只须估计 $H(b)=\sum_{d\ge0}\min(2^d,b2^{-d})$。总有 $H(b)\le2b$；$0\le b<1$ 时等号成立。若 $b\ge1$，置 $k=\lfloor\log_2\sqrt b\rfloor$、$t=2^k/\sqrt b\in(1/2,1]$。两段几何和给

$$
H(b)=2^{k+1}-1+b2^{-k}
=\sqrt b(2t+1/t)-1\le3\sqrt b-1,
$$

最后一步等价于 $(2t-1)(t-1)\le0$。$b<1$ 时 $2b\le2\sqrt b$，$b=0$ 单独成立，故 $2H(b)\le\min(4b,6\sqrt b)$，即得查询式。局部部分保留上节对数深度界，没有额外的尾项对数。特别是 $N_R=0$ 时，定性终止已经成立，将实际终止深度代入就给整个无深度输入程序的总查询界 $1+\min(4b,6\sqrt b)$。这里仅计标量查询，不计尾界取得、位复杂度、运行时间或实际函数采集。

**此策略确实需要平方根阶尾代价。** 对每个整数 $L\ge0$，取 $I=[0,1]$、$R=1$，令 $m=32\cdot4^L$，在 $3+k/m$、$0\le k<m$ 各放一次出现，再在整数 $5,6,\ldots$ 各放一次。整个无限源单重且加权可和，$N_R=0$，所以任意局部间距承诺都空真。然而对任意 $c\in I$ 及 $2^{-L}\le h\le1$，云团各距离小于 $4$，从而

$$
U_h(c)\ge\frac{mh^2}{16+h^2}
\ge\frac{32}{16+4^{-L}}\ge\frac{32}{17}>\frac85,\qquad
\frac m9\le C_R\le\frac m4+\frac13.
$$

第一式用 $x/(16+x)$ 递增；第二式用云团到 $I$ 的距离在 $[2,3)$，以及整数尾项 $\sum_{k\ge4}k^{-2}\le\sum_{k\ge4}[k(k-1)]^{-1}=1/3$。所有允许报告在直至第 $L$ 层的全部节点失败，已查询 $2^{L+1}-1$ 次，而 $C_R$ 为 $4^L$ 阶。这匹配上述二分上读数策略的平方根阶尾代价；没有证明任意自适应算法的下界。无定量尾界时，仅凭 $W,R,N_R$ 和局部设计间距不能统一规定终止深度，即使全源单重。

若完整读数另含非负背景 $\beta h^2$、$\beta\ge0$，可在停止及查询界中将 $C_R,T$ 换为 $C_R+\beta,T+\beta$；定量使用仍须提供认证上界。带符号背景、截断与减法误差必须进入完整误差，不得抹去重复峰。以上常数相对于名义位置读数；实际位置误差须认证并转入该误差，或另用上节 $L(\tau),R(\tau)$ 规则调整阈值及预算。该逐原子位置比较可由非负求和传至无限源，但并不供应位置或误差证书。

[实际 ξ 专题](appendix-c-actual-xi-acquisition.md#sec-om-appc-actual-xi-acquisition)从已有补偿展开、显式 θ 积分误差及终止的商细化，给出完整的数学标量供应方式。单次读数及定性半判定无需输入尾界；有效有限深度保证仍需上述定量承诺，已实现评估器、运行时间界及物理位置证书仍须另行取得。已证 RH 与狄利克雷 GRH 不供应单重性；一般 Hecke／Dedekind／Artin GRH 及各独立 RH 路线的实现、正性与全局传递义务仍然独立。

### 坏探针组仍可产生精确单重／重根歧义 {#sec-om-appc-counting-probe-ambiguity}

上述任意 $M-1$ 个互异探针的保证不能统一降为 $M-2$ 个。**手工推导：** 对每个 $M\ge3$ 及每个非空实开区间 $I$，存在两个完整的 $M$ 次出现谱，支撑均在 $I$ 内：一个全部单重，另一个恰有一个二重值、其余单重；还存在 $M-2$ 个互异上半平面探针，使两个完整计数预解式在每个探针处精确相同。每次出现的权重都是一，总量均为 $M$。探针随谱构造；这里没有证明每个预定探针组、最优固定组或自适应程序都会失败。这个区别不能由任意正权测度的反例替代。

这与前面的最优设计不矛盾：$M\ge4$ 时，这个坏组已有至少 $\lceil M/2\rceil$ 个探针。同样的数量可有好的设计，也可有读不出单重性的设计。

**产生相同读数的多项式束。** 置 $k=M-2$，取整数 $b_j=j$ 与正有理数 $c_j$，其中 $c_1=1$，定义

$$
\begin{aligned}
Q(z)&=\prod_{j=1}^k(z-b_j),&q(z)&=z^2Q(z),\\
h(z)&=-Q(z)+\sum_{j=1}^kc_jz^2\frac{Q(z)}{z-b_j},&
r(z)&=\frac{h(z)}{q(z)}=-\frac1{z^2}+\sum_{j=1}^k\frac{c_j}{z-b_j},\\
\mathcal W(z)&=h'(z)q(z)-h(z)q'(z)=q(z)^2r'(z),&p_t(z)&=q(z)+t h(z).
\end{aligned}
$$

$h$ 的表达式是多项式；其次数为 $M-1$，首项系数为 $C=\sum_jc_j>0$。$q,p_t$ 均为 $M$ 次首一多项式，而 $\mathcal W$ 为 $2M-2$ 次，首项系数为 $-C$。对实根首一多项式 $p=\prod_j(z-\lambda_j)$，乘积求导给完整计数读数 $F_p=-p'/p$，包括重根。因此

$$
F_{p_t}(z)-F_q(z)=-\frac{t\mathcal W(z)}{p_t(z)q(z)}.
$$

只须让 $\mathcal W$ 有 $M-2$ 个互异上半平面零点，并让 $p_t$ 全部实根且单重。

**恰有两个实临界零点。** 在实极点外，

$$
r'(x)=\frac2{x^3}-\sum_j\frac{c_j}{(x-b_j)^2}.
$$

当 $x<0$ 时它严格为负。在 $(0,1)$ 内，$r''(x)=-6/x^4+2\sum_jc_j/(x-b_j)^3<0$，而两端极限分别为正、负无穷，所以恰有一个单零点 $a$。当 $x>1$ 且避开极点时，仅保留 $c_1=1$ 就有 $r'(x)\le2/x^3-1/(x-1)^2<0$：多项式 $x^3-2(x-1)^2$ 在 $x=1$ 时为一，其导数 $3x^2-4x+4$ 处处为正。在每个 $b_j$，$\mathcal W(b_j)=-c_jq'(b_j)^2<0$。在零处，$\mathcal W(z)=2Q(0)^2z+O(z^2)$，故零是单根。于是 $\mathcal W$ 的实零点恰为 $0,a$，均单重。

还须排除非实重根，不能仅由实根数推断探针互异。$k=1$ 时直接得到

$$
q=z^2(z-1),\qquad h=z^2-z+1,\qquad
\mathcal W=-z(z^3-2z^2+4z-2).
$$

三次因子的判别式为 $-76$，且在零处非零，所以全部临界零点单重。

**有限参数选择排除全部非实重根。** 当 $k\ge2$，先仅用极点 $1,\ldots,k-1$，系数均为一，记所得对象为 $q_0,h_0,\mathcal W_0$ 及 $Q_0=q_0/z^2$。再加入极点 $b=k$、系数 $c>0$，直接展开给出

$$
\begin{aligned}
q&=q_0(z)(z-b),&h&=h_0(z)(z-b)+c q_0(z),\\
\mathcal W&=(z-b)^2\mathcal W_0-cq_0^2=z(A-cB),\\
A&=(z-b)^2\mathcal W_0/z,&B&=q_0^2/z=z^3Q_0^2.
\end{aligned}
$$

$A,B$ 均为 $d=2M-3$ 次多项式，且在复数域上互素。事实上，$B$ 的零点只有零与旧整数极点；$A(0)=2b^2Q_0(0)^2\ne0$，而在旧极点 $j$ 有 $A(j)=(j-b)^2\mathcal W_0(j)/j\ne0$。置 $D=A'B-AB'$；其最高次项相消，故 $\deg D\le2d-2=4M-8$，而

$$
[z^2]D=-3A(0)Q_0(0)^2=-6b^2Q_0(0)^4\ne0.
$$

若 $A-cB$ 有复重根 $u$，互素性保证 $B(u)\ne0$，两条根方程便给 $D(u)=0$、$c=A(u)/B(u)$。每个 $D$ 的根最多排除一个参数，所以坏参数至多 $4M-8$ 个。在 $1,\ldots,4M-7$ 中必能选择一个正整数 $c$，使 $A-cB$ 无重根；它在零处也非零。因此 $\mathcal W$ 无重根。旧 $\mathcal W_0$ 是否无重根无关紧要。这个有限选择可通过逐项计算 $\gcd(A-cB,(A-cB)')$ 完成，并不假定所有 $c_j=1$ 都有效。$c_j$ 只是辅助比值 $h/q$ 的系数，真实谱的每次出现权重仍是一。

结合次数、两个实单根与复共轭对称性，$\mathcal W$ 恰有 $M-2$ 个互异上半平面零点。将它们取为探针，尚须核验另一个谱确实单重。

**把二重值分裂为全部单实根。** 考察互不相交的开区间

$$
(-1/4,0),\quad(0,1/4),\quad
(b_j-1/4,b_j+1/4)\quad(1\le j\le k).
$$

在这些区间的非零端点集合 $E$ 上，$q$ 均非零。选有理 $t>0$ 使每个端点满足 $t|h(x)|\le|q(x)|/2$。例如取 $1/100$ 与全部 $h(x)\ne0$ 时的正有理数 $|q(x)|/(2|h(x)|)$ 的最小值。于是 $p_t$ 在这些端点与 $q$ 同号，而 $p_t(0)=-tQ(0)$ 与 $q(\pm1/4)$ 异号。前两个区间各含一根；每个 $b_j$ 的两侧端点符号相反，故其区间也含一根。共 $M$ 个互不相交区间给出 $M$ 个不同实根，耗尽首一 $M$ 次多项式的全部根与重数。因此 $p_t$ 的谱全部实且单重，$q$ 则恰在零处二重。又有 $p_t(b_j)=tc_jq'(b_j)\ne0$，两者无公共根。所有探针非实，分母均不为零，前述恒等式证明完整计数读数精确相同。

两谱均位于 $(-1/4,k+1/4)$，系数有理，根为实代数数。用有理 $A>0,B$ 作共同变换 $\lambda\mapsto A\lambda+B$，可把两谱放入任意指定的非空开区间 $I$；探针同时变为 $Az+B$，相应读数乘以 $A^{-1}$，所以相等性保留。这保留紧支撑，却没有保留一个事先固定的探针组。

**三个出现值的显式例子。** 取 $t=1/100$，则

$$
p_t=z^3-\frac{99}{100}z^2-\frac1{100}z+\frac1{100}.
$$

它在 $-1/4,0,1/4,3/4,5/4$ 的值依次为 $-13/200,1/100,-31/800,-53/400,323/800$，故三个不同实根分别落在上述三个区间。重复谱为 $\{0,0,1\}$。取三次式 $z^3-2z^2+4z-2$ 的唯一上半平面根 $z_*$，两个完整计数读数在此精确相同，而质量增广矩阵在两谱上相同，且

$$
\det G=\frac2{|z_*|^2|1-z_*|^2}>0.
$$

一般构造也一样：$M-2$ 个探针形成 $M-1$ 阶 $G$；重复谱恰有 $M-1$ 个不同支撑值，前述秩公式使 $G\succ0$。单重谱读数与总量相同，故产生同一个正定矩阵。因此，完整计数、紧支撑和过小矩阵的严格正性仍不能统一排除重根。任意子组也保留歧义。不过额外数据可以分辨这对谱：$p_t$ 的一阶幂迹为 $\sum_jb_j-tC$，$q$ 的为 $\sum_jb_j$。这里既未固定单重谱的最小间距，也未声称加入该迹后仍不可分辨，更未构造实际算术零点。

### 用报告和完整误差认证严格正性

令同一源的 $W$ 精确已知，复报告满足 $|\widehat f_i-f_i|\le\varepsilon_i$、$\varepsilon_i\ge0$。用报告构造 Hermitian 矩阵 $\widehat G$，置 $y_i=\operatorname{Im}z_i>0$，并定义

$$
\begin{aligned}
b_{00}&=0,&b_{0i}=b_{i0}&=\varepsilon_i,\\
b_{ik}&=\frac{\varepsilon_i+\varepsilon_k}{y_i+y_k}\quad(i,k\ge1),&
\rho&=\max_{0\le i\le q}\sum_{k=0}^q b_{ik}.
\end{aligned}
$$

因 $|z_i-\overline{z_k}|\ge y_i+y_k$，差商直接给出 $|\widehat G_{ik}-G_{ik}|\le b_{ik}$。置 $E=\widehat G-G$，利用 $b_{ik}=b_{ki}$，对任意复向量 $u$ 有

$$
|u^*Eu|\le\sum_{i,k}b_{ik}|u_i||u_k|
\le\frac12\sum_{i,k}b_{ik}(|u_i|^2+|u_k|^2)
\le\rho\|u\|^2.
$$

故 $\widehat G-\rho I\succ0$ 蕴含 $G\succ0$；在完整计数假设 $W=M$ 下取 $q=M-1$ 个互异探针，即可认证有限源单重。对一般 $q$，它只认证至少有 $q+1$ 个不同支撑值。高斯有理探针与报告、有理质量及误差界下，严格的 $LDL^*$ 正主元提供精确有理检验；判据不需输入未知最小谱隙。若质量也只有报告，其已证误差必须计入 $b_{00}$。检验失败只表示无结论，不能证明重复。

### 精确唯一性没有无条件的正噪声下限

固定有限探针组，令 $|z_i|\le R$。比较同质量的完整两次出现源 $\{T-\delta,T+\delta\}$ 与 $\{T,T\}$，其中 $\delta>0$。置 $u=T-z$，直接通分得

$$
F_{\mathrm{simple}}(z)-F_{\mathrm{repeated}}(z)
=\frac{2\delta^2}{u(u^2-\delta^2)}.
$$

若 $T>R$、$\delta\le(T-R)/2$，则 $|u|\ge T-R$、$|u^2-\delta^2|\ge3|u|^2/4$，因此

$$
\max_i|F_{\mathrm{simple}}(z_i)-F_{\mathrm{repeated}}(z_i)|
\le\frac{8\delta^2}{3(T-R)^3}.
$$

两读数向量的中点在右侧界的一半半径内兼容两源。即使固定简单谱隙 $2\delta$，令 $T\to\infty$ 也排除无支撑位置约束时的任何统一正误差容限。一个探针时，前一行列式化为

$$
\det G_{\mathrm{simple}}=
\frac{4\delta^2}{|T-\delta-z|^2|T+\delta-z|^2},\qquad
\det G_{\mathrm{repeated}}=0.
$$

这与精确识别或后验严格正证书并不矛盾；谱位置与探针几何也是采集信息。

**回到算术源。** 实际 $\Xi$ 对此有限质量行检验的应用须先取得正确纵标坐标中的对数导数、中心化和背景修正、包含重数的完整有限窗口计数 $M$，以及每个探针处全部外部零点和背景项的已证误差。单独的 RH 提供实纵标，不能代替这些读数或单重性。无穷支撑即使处处重复，也可能使每个有限 Pick 矩阵严格正定；无穷总质量不能充当上述有限质量行。Alpöge 的 theta-lift 大小估计与 Masullo、Weil、Connes、Burnol 或 de Branges 路线仍须各自证明实际源实现、正性与全局传递。此有限采集比较没有补齐那些义务，也未解决一般 Hecke、Dedekind 或 Artin GRH。
