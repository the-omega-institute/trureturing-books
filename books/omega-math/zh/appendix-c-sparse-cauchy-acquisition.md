# 稀疏 Cauchy 采集与单重性三次精度 {#sec-om-appc-sparse-cauchy}

[C.2 的完整 Cauchy 矩阵](appendix-c.md#sec-om-appc-sign-certificate)保留的信息多于一个观测图。本节比较两锚点平方模与稀疏复三角形读数。以下均为**手工推导，未经 Lean 检查**。固定 $n\ge3$、$\alpha>0$ 及完整的带标签实出现列表 $\lambda_0,\ldots,\lambda_{n-1}$，允许重复。在观测边上取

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

证明是展开平方：置 $b=\lambda_q-\lambda_p$、$x=\lambda_i-\lambda_p$，分子为 $x^2+b^2-(x-b)^2=2bx$，故 $t_i=x/b$，包括两个锚点。所有带标签的碰撞类由此恢复，无须平方根。同读数的另一真实源具有相同的 $d,t_i$，锚点差只能为 $b$ 或 $-b$，所以恰相差平移或反射。平方模不能选择定向；若有第三个不同值，C.2 循环积公式中的三角形 $T_{pqi}$ 的虚部非零，额外知道其符号即可选定定向。这里不声称边数最优。

因此，有至少三个不同值时，同轨道的源恰相差共同平移；至多两个不同值时，反射也在同一轨道，因为全部三角形均实且模不变，根三角形判据适用。全相等情形亦包括在内。已有冻结声明 [`exists_real_rephasing_iff_triple_products_real`](lean:D5/S3/Quantum/PureState/BargmannRealRephasing.exists_real_rephasing_iff_triple_products_real)针对具有非零一行的 Hermitian 矩阵，刻画何时可重相位为实矩阵；这里的手工特化是：Cauchy 源可如此重相位，当且仅当至多有两个不同值。本节与 C.2 的定量界不属于该声明。

这也给出精确源成员判据。对候选非零 Hermitian 单位对角 $Z$，先对 $|Z_{ij}|^2$ 应用[C.2 的中心化秩一距离判据](appendix-c.md#sec-om-appc-sign-certificate)；若通过，重建源的两个可能定向，再逐项比较根三角形。至少一个定向通过，当且仅当 $Z$ 属于某个真实源轨道。近似满足等式不提供带噪稳定重建。

**连通树仍会丢失碰撞信息。** 在任意至少三个顶点的树上选路径 $p-v-q$，给互异源在三点赋值 $0,1,2$，其余点赋不同且避开这三值的整数。删边 $vq$ 后，把含 $q$ 的分量内所有源值改为 $2-\lambda_i$。分量内边长不变，唯一跨边 $vq$ 的长度也不变，却有 $\nu_p=\nu_q=0$。两源的观测平方模完全相同。复边读数也不能补救未知的顶点一致相位：对等模非零 Hermitian 边场 $Z,W$，从根相位一递归取 $\overline{u_w}=Z_{vw}/(u_vW_{vw})$；每个比值模为一，树无额外环约束，故全部观测边满足 $Z_{vw}=u_vW_{vw}\overline{u_w}$。例如 $\alpha=1$、$\lambda=(0,1,2)$、$\nu=(0,1,0)$，在边 $01,12$ 上用 $U=\operatorname{diag}(1,1,i)$ 即得相等。仅观测限制等价；完整 Cauchy 矩阵的秩不同。校准相位时，连通树可从复元素恢复有符号间距，属于另一信息模型。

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

第一源单重，最小间距为 $\delta$；第二源重复出现 $\delta$。六条观测边的平方模全部精确相同。第二个三角形被反射，其循环积互为共轭，且

$$
\operatorname{Im}T_{034}(\lambda)=-\frac{12\alpha^3\delta^3}{D},\qquad D=(\alpha^2+9\delta^2)(\alpha^2+16\delta^2)(\alpha^2+\delta^2).
$$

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
