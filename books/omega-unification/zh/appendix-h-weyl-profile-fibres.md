# H.5 带标签 Weyl 观察者剖面的精确张量纤维 {#sec-ou-apph-weyl-profile-fibres}

若每位观察者都保留自己的标签，知道全部加权潮汐读数能把 Weyl 张量确定到什么程度？
答案是精确的：零剖面只有零张量；非零张量的二次迹不变量为零时，全部对偶圆都给出同一剖面；
该不变量非零时，只剩两个或四个明确的实张量。
机制分两步：先从剖面提取 Bel–Robinson 张量与二次迹不变量的实部，再解剩余对偶相位的一个实方程。
[Ferrando–Sáez 的重建与唯一性结果](https://arxiv.org/abs/1010.1123v1)是既有理论；
这里的纤维公式是把这一结果用于 $17:3$ 权重后的推论。
本节给出完整书面论证（`ARGUED`），并用不含不变量分母的四次多项式论证直接核实全部类型的唯一性。

## H.5.1 先给出精确纤维 {#sec-ou-apph-weyl-exact-fibre}

固定 [H.4.1](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-conventions) 的同一个实洛伦兹四维空间 $(V,g)$、
空间定向与时间定向，观察者集合为 $\mathcal H^+$。
沿用其 $*^2=-1$、$Q=E-iB$、$I_{\rm tr}=\operatorname{tr}Q^2$、$d=\operatorname{Re}I_{\rm tr}$，
以及 H.4 式 (10) 的四分之一 Bel–Robinson 张量 $T_C$。
定义带标签剖面 $\Phi_C:\mathcal H^+\to\mathbb R$ 为
$\Phi_C(u)=\kappa_C(u)=(17\|E_C(u)\|^2+3\|B_C(u)\|^2)/10080$。
纤维中的每个对象都是这个固定空间上的实代数 Weyl 张量；相等要求对每个相同的 $u$ 比较，
不重标观察者，也不取洛伦兹商。

置

$$
 \mathfrak F_C=\{D:\Phi_D=\Phi_C\},\qquad
 C_\theta=\cos\theta\,C+\sin\theta\,*C.
$$

仅当 $I_{\rm tr}=a+ib\ne0$ 时定义 $K_C=(aC-b*C)/\sqrt{a^2+b^2}$。精确结论为

$$
 \mathfrak F_C=
 \begin{cases}
 \{0\},&C=0,\\[1mm]
 \{C_\theta:\theta\in\mathbb R/(2\pi\mathbb Z)\},
       &C\ne0,\ I_{\rm tr}=0,\\[1mm]
 \{C,-C,K_C,-K_C\},
       &I_{\rm tr}=a+ib\ne0.
 \end{cases}
 \tag{F1}
$$

非零 $C$ 的实张量 $C,*C$ 线性无关，故张量参数化 $\theta\mapsto C_\theta$ 的精确周期为 $2\pi$。
末行当且仅当 $b=0$ 时只有两个元素，否则四个互异元素。
更精确地，$b=0,a>0$ 时 $K_C=C$；$b=0,a<0$ 时 $K_C=-C$。
$a=0,b\ne0$ 时 $K_C=-\operatorname{sgn}(b)*C$，纤维为 $\{C,-C,*C,-*C\}$。
$ab\ne0$ 时 $K_C$ 不等于 $C,-C,*C,-*C$ 中任何一个。
这些就是全部重合情形。
[H.5.5](#sec-ou-apph-weyl-phase)将同时证明必要性与每个所列张量的逆向充分性，包含全部 Petrov 类型。

例如，[H.4 式 (34)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range-information)的纯电 D 型只有正负号歧义；
把它对偶旋转 $\pi/8$ 后有四个张量，而一个具有互异特征值 $(1,\omega,\omega^2)$（$\omega=e^{2\pi i/3}$）的 I 型张量可有整圆歧义。
这些差别将在 H.5.6 逐项算出。

## H.5.2 从完整剖面提取张量数据，再看对偶 {#sec-ou-apph-weyl-extraction-duality}

由 [H.4 式 (16)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range-proof)，
$\kappa_C=\rho_C/252+d_C/1440$。
对同一有向且时间定向洛伦兹空间上的两个张量，精确有

$$
 \kappa_C(u)=\kappa_D(u)\ \text{对每个 }u\in\mathcal H^+
 \quad\Longleftrightarrow\quad T_C=T_D\ \text{且}\ d_C=d_D.
\tag{36}
$$

证明须使用整个函数，而不只是其取值域。
由齐次性，单位类时向量上的相等使四次多项式

$$
 \frac{(T_C-T_D)(v,v,v,v)}{252}
       +\frac{d_C-d_D}{1440}\,g(v,v)^2
$$

在开放的未来类时锥上为零，因此恒为零。
实向量空间上在开集消失的多项式所有系数均为零，也可通过四次求导看出。
极化得到对称张量恒等式
$(T_C-T_D)/252+(d_C-d_D)g_{(ab}g_{cd)}/1440=0$。
这里对称化取单位权，
$g_{(ab}g_{cd)}=(g_{ab}g_{cd}+g_{ac}g_{bd}+g_{ad}g_{bc})/3$。
取迹时，$T$ 全无迹，而四维中
$g^{ab}g_{(ab}g_{cd)}=(4+1+1)g_{cd}/3=2g_{cd}$，故 $d_C=d_D$，继而 $T_C=T_D$。
反向由读数公式直接成立。
[H.4 的正负号算例](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range-information)已经表明这些数据仍会丢失 $C$ 的信息；
后续论证将完全确定丢失的部分。

电磁权重不相等，使对偶相位可以被剖面检测。
直接用 $*^2=-1$，对 $C_\theta$ 有

$$
 E_\theta=\cos\theta E+\sin\theta B,\quad
 B_\theta=\cos\theta B-\sin\theta E,\quad
 Q_\theta=e^{i\theta}Q.
\tag{37}
$$

因此 $\rho_C,T_C,\xi$ 对偶不变；$T$ 的结论可直接把式 (37) 代入 H.4 式 (10) 核实。
但

$$
\begin{aligned}
 \kappa_{C_\theta}(u)&=\frac{\rho_C(u)}{252}
             +\frac{\operatorname{Re}(e^{2i\theta}I_{\rm tr})}{1440},\\
 m_{C_\theta}&=\frac\xi{252}
             +\frac{\operatorname{Re}(e^{2i\theta}I_{\rm tr})}{1440}.
\end{aligned}
\tag{38}
$$

其超额（H.4 式 (33)）、Petrov 类型与极小者集合保持不变。
最后一项可以从非零相位倍乘保持 $Q$ 的代数类型及实正交特征标架性质看出，
也可直接计算 $[E_\theta,B_\theta]=[E,B]$。
读数对全部对偶旋转不变，当且仅当 $I_{\rm tr}=0$：充分性由式 (38) 可见；
必要性是因为非零复数在全部旋转 $e^{2i\theta}$ 下的实部不是常数。
当对偶相位遍历时，下端点的完整范围为

$$
 \left[\frac\xi{252}-\frac{|I_{\rm tr}|}{1440},
       \frac\xi{252}+\frac{|I_{\rm tr}|}{1440}\right].
\tag{39}
$$

它非负，因为对 $\sum_i\lambda_i^2$ 使用三角不等式给出 $|I_{\rm tr}|\leq L=4\xi$。
作为常数核对，H.4 式 (34) 的纯电 D 型取对偶后 $E'=0,B'=-E_D$，
其下端点为 $3\cdot6/10080=1/560$，原来的下端点则为 $17/1680$。
所以等权超能的对偶不变性并不使 H.4 式 (1) 的加权读数对偶不变。

## H.5.3 既有重建结果及其全部适用情形 {#sec-ou-apph-weyl-reconstruction-input}

式 (36) 将辨识问题分为：固定 Bel–Robinson 张量有哪些实 Weyl 原像，以及其中哪些具有指定的 $d$。
第一个问题由 [Ferrando–Sáez，*Obtaining the Weyl tensor from the Bel–Robinson tensor*（下称 FR），引言与 §5](https://arxiv.org/abs/1010.1123v1)
解决。在固定有向洛伦兹四维空间上，非零实代数 Weyl 张量的四分之一归一化 Bel–Robinson 张量将它确定到对偶旋转。
具体地，对同一空间上的非零 $C,D$，

$$
 T_D=T_C
 \quad\Longleftrightarrow\quad
 D=\cos\theta\,C+\sin\theta\,*C
 \text{ 对某个 }\theta\in\mathbb R.
 \tag{F2}
$$

正向是 FR 引言问题 (III) 与 §5 五种重建情形的唯一性结论；逆向由式 (37) 代入 H.4 式 (10) 得到。
这是各槽已经识别的张量相等，不含洛伦兹取商或观察者重标。

须先匹配约定。FR 的实 Weyl 张量 $W$ 是这里的 $C$，FR 式 (1)（`BR-1`）正是 H.4 式 (10)，包括因子 $1/4$。
其自对偶张量为

$$
 \widehat{\mathcal W}=\tfrac12(C-i*C)=\tfrac12\mathcal C,
$$

实二形式 $A$ 产生的自对偶双矢量为 $(A-i*A)/\sqrt2$。
两边均用 $*F=iF$ 与号差 $(-+++)$；取 FR 的 Hodge 算子与 H.4 的固定定向一致。
反转定向会共轭全部自对偶式并反转相位参数，保留式 (F2) 和实纤维。
双矢量的 $1/\sqrt2$ 归一化既不改变特征方向，也不改变所比较的实张量。

FR 附录 A.2 规定自对偶双二形式的作用为
$\widehat{\mathcal W}(F)_{ab}=\tfrac12\widehat{\mathcal W}_{ab}{}^{cd}F_{cd}$，
故其算子是 H.4 式 (5) 的 $-\mathscr C$。
其特征值 $\widehat\lambda_i$、迹不变量 $a_{\rm FR},b_{\rm FR}$ 满足

$$
 \widehat\lambda_i=-\lambda_i,\qquad
 a_{\rm FR}=I_{\rm tr},\qquad b_{\rm FR}=-J_{\rm tr}.
 \tag{F3}
$$

所以当 $J_{\rm tr}\ne0$，$M=a_{\rm FR}^3/b_{\rm FR}^2-6=I_{\rm tr}^3/J_{\rm tr}^2-6$。
相反的算子符号不改变零条件、Petrov 类型或唯一性。
直接也有 $\widehat{\mathcal W}(C_\theta)=e^{i\theta}\widehat{\mathcal W}(C)$，与式 (37) 一致。

为了明确覆盖所有非零张量，把 $T$ 看成九维实无迹对称二张量空间上的自同态 $\mathscr T$，
$(\mathscr T X)_{ab}=T_{ab}{}^{cd}X_{cd}$。
按 [FR §2.2 的特征值引理](https://arxiv.org/abs/1010.1123v1)，其按代数重数计的九个复特征值是全部乘积
$\widehat\lambda_i\overline{\widehat\lambda_j}$。所以

$$
 \operatorname{Tr}\mathscr T^2=|I_{\rm tr}|^2,
 \qquad \operatorname{Tr}\mathscr T^3=|J_{\rm tr}|^2.
 \tag{F4}
$$

因为九个特征值的 $k$ 次幂之和为 $\bigl|\sum_i\widehat\lambda_i^k\bigr|^2$。
即使存在 Jordan 块，迹仍等于特征值幂之和：每个 Jordan 块的严格上三角部分对所有幂的迹贡献均为零。
这里是算子迹，$\mathscr T^2=0$ 比其迹为零强。

| 本节的 Weyl 情形 | Bel–Robinson 假设 | FR 的重建位置 |
| --- | --- | --- |
| $I_{\rm tr}J_{\rm tr}\ne0$，包括全部 II、D 及其余 I 型 | $\operatorname{Tr}\mathscr T^2\ne0$、$\operatorname{Tr}\mathscr T^3\ne0$ | §5.1 “Generic case”，`theore-regular` |
| N | $\mathscr T\ne0$、$\mathscr T^2=0$ | §5.2 “Type N”，`theorem-N` |
| III | $\mathscr T^3=0$、$\mathscr T^2\ne0$ | §5.3 “Type III”，`theorem-III` |
| I，$J_{\rm tr}=0,I_{\rm tr}\ne0$ | $\operatorname{Tr}\mathscr T^3=0$、$\operatorname{Tr}\mathscr T^2\ne0$ | §5.4 “Type $\mathrm{IM}^{\infty}$”，`theorem-I-infinit` |
| I，$I_{\rm tr}=0,J_{\rm tr}\ne0$ | $\operatorname{Tr}\mathscr T^2=0$、$\operatorname{Tr}\mathscr T^3\ne0$ | §5.5 “Type $\mathrm{IM}^{[-6]}$”，`theorem-I-6` |

第四行中，H.4 式 (7) 的根为互异的 $0,\pm\sqrt{I_{\rm tr}/2}$，所以确是具有一个零特征值的 I 型。
第五行的根为 $J_{\rm tr}/3$ 的三个不同立方根，共同模长与比值给出 $M=-6$。
若两个不变量都为零，式 (7) 与最小多项式分类只留下 III、N、O；
非零 III、N 由 FR §§2.2、3.4–3.5、5.2–5.3 的 BR 幂零条件区分。
因此该表穷尽全部非零情形，包含两个例外 I 型类；没有从迹为零直接推断算子幂零。

这里 $T$ 已经是某个实 Weyl 张量的 Bel–Robinson 张量。
由 H.4 式 (9)–(11)，$C\ne0$ 蕴含 $T_C\ne0$，故重建结果的非零与像空间假设均满足。
其证明和典范形是点态代数，不要求散度条件、场方程或邻近时空。
本节采用既有唯一性结论，不重新声称一般重建算法。

## H.5.4 无不变量分母的统一唯一性证明 {#sec-ou-apph-weyl-uniform-uniqueness}

还可以用通常的 Weyl 四次多项式，在本节约定下直接核实式 (F2) 的唯一性。
固定 H.4 的四标架，对 $z\in\mathbb C$ 令

$$
 t=1+|z|^2,\qquad
 n=\frac{(z+\bar z,\,-i(z-\bar z),\,1-|z|^2)}{t},
 \qquad k=t(e_0-n),
$$

$$
 v(z)=(1-z^2,\ i(1+z^2),\ -2z)^{\mathsf T},
 \qquad p_Q(z)=v(z)^{\mathsf T}Qv(z).
$$

$n$ 是实空间单位向量，$k$ 是未来零向量，复空间点积取双线性。
代入得 $v\cdot v=0$、$v\cdot\bar v=2t^2$、$v\cdot n=0$，
以及 $\operatorname{Re}(v)\times\operatorname{Im}(v)=t^2n$。
故存在正定向实正交标架 $(a,b,n)$，使 $v=t(a+ib)$。
四分之一归一化下的精确恒等式为

$$
 T_C(k,k,k,k)=|p_Q(z)|^2.
 \tag{U1}
$$

先核实 $z=0$ 的符号与常数，此时 $k=e_0-e_3$、$v=e_1+ie_2$。
置 $S_{ab}=C_{acbd}k^ck^d$、$\widetilde S_{ab}=(*C)_{acbd}k^ck^d$，两者都湮灭 $k$。
任意湮灭这个 $k$ 的对称张量均有 $S_{a0}=S_{a3}$，
所以洛伦兹平方范数约化为 $1,2$ 屏块的平方范数；无迹性又给 $S_{22}=-S_{11}$。
由 [H.4 的完整实重建式 (40)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction)，

$$
 S_{11}=\alpha=E_{11}-E_{22}+2B_{12},\qquad
 S_{12}=\beta=2E_{12}-B_{11}+B_{22}.
$$

把 $(E,B)$ 换成 $(B,-E)$，得 $\widetilde S_{11}=-\beta$、$\widetilde S_{12}=\alpha$、$\widetilde S_{22}=\beta$。
因此 H.4 式 (10) 给出

$$
\begin{aligned}
 T_C(k,k,k,k)&=\tfrac14(S_{ab}S^{ab}
                 +\widetilde S_{ab}\widetilde S^{ab})\\
              &=\alpha^2+\beta^2
               =|Q_{11}-Q_{22}+2iQ_{12}|^2.
\end{aligned}
$$

这对任意 $Q$ 证明 $z=0$ 的式 (U1)。
取把 $(e_1,e_2,e_3)$ 变为 $(a,b,n)$ 的正空间旋转，在该标架中应用同一恒等式，再把 $k$ 乘以 $t$。
$T(k,k,k,k)$ 乘以 $t^4$，$p_Q$ 乘以 $t^2$，故式 (U1) 对每个 $z$ 成立。

在复对称无迹 $3\times3$ 矩阵空间上，映射 $Q\mapsto p_Q$ 单射。按 $z$ 的升幂，其五个系数为

$$
\begin{gathered}
 Q_{11}-Q_{22}+2iQ_{12},\qquad
 -4(Q_{13}+iQ_{23}),\qquad 6Q_{33},\\
 4(Q_{13}-iQ_{23}),\qquad Q_{11}-Q_{22}-2iQ_{12}.
\end{gathered}
 \tag{U2}
$$

它们恢复 $Q_{33}$、$Q_{11}-Q_{22}$ 与全部非对角元；迹条件再恢复 $Q_{11}+Q_{22}$。

若 $T_C=T_D$，式 (U1) 给出对每个 $z\in\mathbb C$ 都有 $|p_{Q_C}(z)|^2=|p_{Q_D}(z)|^2$。
将系数向量写成 $(c_0,\ldots,c_4)$、$(d_0,\ldots,d_4)$，则
$c_i\bar c_j=d_i\bar d_j$ 对所有 $i,j$ 成立：
置 $z=x+iy$、$\bar z=x-iy$ 后是实变量 $x,y$ 上的多项式恒等式；
可逆复线性代换 $(x,y)\leftrightarrow(z,\bar z)$ 说明全部单项式 $z^i\bar z^j$ 线性无关。
若 $C\ne0$，H.4 式 (40) 与式 (U2) 说明某个 $c_j\ne0$。
于是 $|d_j|=|c_j|>0$，比较外积的第 $j$ 列，得每个 $i$ 都有
$d_i=\eta c_i$，其中 $\eta=d_j/c_j$、$|\eta|=1$。
由式 (U2)，$Q_D=\eta Q_C$。
写 $\eta=e^{i\theta}$，式 (37) 与实重建的唯一性给出 $D=C_\theta$。
这在全部代数类型、包括两个例外 I 型类上，统一证明了既有结论 (F2) 的唯一性方向。

## H.5.5 相位的必要性、充分性与全部重合 {#sec-ou-apph-weyl-phase}

首先，$*C$ 仍是实代数 Weyl 张量。
Weyl 张量的左右对偶一致，任一反对称指标对上的 Hodge 算子平方为 $-1$；
也可从 H.4 式 (40) 对实对称无迹对 $(B,-E)$ 的构造看出这一点。
故每个 $C_\theta$ 都属于允许的张量类。
若实数 $p,q$ 满足 $pC+q*C=0$，施以 $p\operatorname{Id}-q*$，得到 $(p^2+q^2)C=0$。
对 $C\ne0$，必有 $p=q=0$。
这证明 $C,*C$ 实线性无关，并由正弦、余弦系数的相等证明非零张量圆的精确周期为 $2\pi$。

若 $C=0$ 且 $\Phi_D=\Phi_C$，任一有限观察者处都有 $\kappa_D(u)=0$。
H.4 式 (9) 迫使 $D=0$；反之零张量有零剖面。
这单独证明式 (F1) 首行，没有除以零不变量，也没有对零张量使用非零重建结果。

现在取 $C\ne0$、$\Phi_D=\Phi_C$。
式 (36) 给出 $T_D=T_C\ne0$ 和 $d_D=d_C$；式 (F2) 给出 $D=C_\theta$。
由式 (37)–(38)，剩余条件精确为

$$
 \operatorname{Re}(e^{2i\theta}I_{\rm tr})
       =\operatorname{Re}I_{\rm tr}.
 \tag{F5}
$$

若 $I_{\rm tr}=0$，所有相位都满足式 (F5)。
反过来每个相位都保持 $T$ 与 $d=0$，所以式 (36) 给出整个带标签剖面相等。
线性无关性说明纤维是完整圆，只有相差 $2\pi$ 的相位重复同一个张量。
这既覆盖幂零张量，也覆盖 $I_{\rm tr}=0$ 的非幂零 I 型。

若 $I_{\rm tr}=a+ib\ne0$，置 $r=|I_{\rm tr}|>0$，选模 $2\pi$ 的 $\phi$ 使 $I_{\rm tr}=r e^{i\phi}$。
式 (F5) 化为

$$
 \cos(2\theta+\phi)=\cos\phi
 \quad\Longleftrightarrow\quad
 \theta\in\pi\mathbb Z\ \cup\ (-\phi+\pi\mathbb Z).
 \tag{F6}
$$

例如余弦差可分解为 $-2\sin(\theta+\phi)\sin\theta$，直接给出双向等价。
第一族相位产生 $C,-C$；第二族产生 $K_C,-K_C$，因为

$$
 C_{-\phi}=\cos\phi\,C-\sin\phi\,*C
       =\frac{aC-b*C}{r}=K_C.
 \tag{F7}
$$

每个所列张量反过来都具有所需剖面：其 BR 张量为 $T_C$，二次迹不变量为 $I_{\rm tr}$ 或 $\overline{I_{\rm tr}}$，
实部相同，故式 (36) 在每个相同观察者处成立。
这对每个允许张量证明了纤维公式的两种包含关系，不限于一般不变量非零的情形。

线性无关性也解决全部基数与重合。
$K_C$ 在实基 $C,*C$ 中的系数向量为 $(a/r,-b/r)$，欧氏长度为一。
它恰在 $b=0,a>0$ 时为 $(1,0)$，恰在 $b=0,a<0$ 时为 $(-1,0)$；
恰在 $a=0,b<0$ 时为 $(0,1)$，恰在 $a=0,b>0$ 时为 $(0,-1)$。
若 $b\ne0$，$K_C,-K_C$ 都不等于 $C,-C$；每个张量都非零，故也不等于自身的负号。
因此恰在 $I_{\rm tr}$ 非实时有四个互异元素，纯虚情形为 $\{\pm C,\pm*C\}$。
实非零不变量使式 (F6) 的两族相位重合，精确留下 $\{C,-C\}$。
$ab\ne0$ 时，四个系数向量也排除 $\pm*C$。没有其他情形。
由式 (38)，剖面作为对偶相位的函数在 $I_{\rm tr}\ne0$ 时精确周期为 $\pi$，
在 $I_{\rm tr}=0$ 时为常数；这与非零张量圆的精确 $2\pi$ 周期不同。

## H.5.6 纤维的精确算例 {#sec-ou-apph-weyl-fibre-examples}

令 $C_0$ 为 H.4 式 (34) 的纯电 D 型张量，写
$A_\alpha=\cos\alpha\,C_0+\sin\alpha\,*C_0$，用字母 $A$ 区别这一选定族与一般 $C$。
因 $I_{\rm tr}(C_0)=6$，整个带观察者标签的公式为

$$
\begin{aligned}
 \Phi_{A_\alpha}(u)&=\frac{\rho_{C_0}(u)}{252}
                  +\frac{6\cos(2\alpha)}{1440},\\
 I_{\rm tr}(A_\alpha)&=6e^{2i\alpha},\qquad
 K_{A_\alpha}=A_{-\alpha}.
\end{aligned}
 \tag{F8}
$$

末式由式 (F7) 中对偶旋转的复合得到。

| 选择 | 精确不变量 | 纤维 |
| --- | --- | --- |
| $A_0=C_0$ | $6$ | $\{C_0,-C_0\}$ |
| $A_{\pi/2}=*C_0$ | $-6$ | $\{*C_0,-*C_0\}$ |
| $A_{\pi/8}$ | $3\sqrt2(1+i)$ | $\{\pm A_{\pi/8},\pm A_{-\pi/8}\}$，四个互异张量 |
| $A_{\pi/4}$ | $6i$ | $\{\pm A_{\pi/4},\pm*A_{\pi/4}\}$，四个互异张量，$K_{A_{\pi/4}}=-*A_{\pi/4}$ |

取 $\omega=-\tfrac12+i\tfrac{\sqrt3}{2}$，则 $\omega^3=1$、$1+\omega+\omega^2=0$。
用 H.4 式 (40) 从以下矩阵构造非零 I 型零不变量例 $C_Z$：

$$
 Q_Z=\operatorname{diag}(1,\omega,\omega^2),\qquad
 E_Z=\operatorname{diag}(1,-\tfrac12,-\tfrac12),\quad
 B_Z=\operatorname{diag}(0,-\tfrac{\sqrt3}{2},\tfrac{\sqrt3}{2}).
 \tag{F9}
$$

特征值互异，$I_{\rm tr}=1+\omega^2+\omega^4=0$、$J_{\rm tr}=3$、$L=3$。
因此它属于 $\mathrm{IM}^{[-6]}$ 类，整个对偶圆为其纤维。
所示主观察者处，$E_Z^2=B_Z^2=3/2$、$\rho=3/4$、$\kappa=m=1/336>0$。
所以二次迹不变量为零不蕴含幂零、零下端点或端点不取到。
H.4 式 (34) 的纯电 I 型 $C_I$ 则有 $I_{\rm tr}=6,J_{\rm tr}=0$，
适用 $\mathrm{IM}^{\infty}$ 行，其纤维精确为 $\{C_I,-C_I\}$。

H.4 式 (35) 的 N、III 张量都非零且 $I_{\rm tr}=0$，各自也有完整对偶圆作为纤维。
两圆却是不同的纤维：给 $Q$ 乘非零相位保持幂零指数，而 H.4 式 (35) 的指数分别为二和三。
所以所示观察者的相同读数及相同取值域，不意味着带标签剖面相等。
零张量则有已经证明的单点纤维。
这些算例展示式 (36)、(F2)、(F5)–(F7) 的普遍论证，而不代替普遍证明。

## H.5.7 有条件的局部体积解释 {#sec-ou-apph-weyl-conditional-volume}

前述代数结果把加权读数当作定义的泛函。
若要把它解释为局部体积系数，另取光滑时间定向洛伦兹四维流形、点 $p$ 与固定 $u\in\mathcal H^+_p$。
假设一个邻域上 Ricci 平直，并在充分小、相对紧、因果凸且正规凸的邻域中工作，
使端点 $p_\pm=\exp_p(\pm\tau u/2)$ 所定区间的闭包对某个 $\tau_0>0$ 和每个 $0<\tau<\tau_0$ 都包含在内。
$\tau$ 是完整测地固有时长度。
若在这些条件下采用 [H.3 的独立固定观察者系数公式](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond)，则

$$
 \frac{24\,\operatorname{Vol}(I^+(p_-)\cap I^-(p_+))}{\pi\tau^4}
 =1+\tau^4\kappa_{C(p)}(u)+O_u(\tau^6).
\tag{41}
$$

式 (41) 是这里解释所需的独立几何输入，不是主观察者结果的推论。
把余项除以 $\tau^4$，在固定度规、点和观察者下令 $\tau\to0^+$，得到

$$
 \lim_{\tau\to0^+}\tau^{-4}
 \left[\frac{24\,\operatorname{Vol}(I^+(p_-)\cap I^-(p_+))}{\pi\tau^4}-1\right]
 =\kappa_{C(p)}(u).
\tag{42}
$$

先取这个极限，之后才能用 H.4 确定观察者变化时的取值域与下确界。
特别地，II、III、N 的不取到端点是系数 (42) 的极限。
观察者依赖的余项及代数结论不提供无界推进下统一的邻域大小或余项。
交换两种极限、最小化有限时长体积，或在式 (41) 内令 $u=u(\tau)$，均另需一致几何估计。
局部解释预设上述洛伦兹与真空条件，不推导这些条件。

若在这一个已识别的切洛伦兹空间上知道整个系数函数 (42)，式 (F1) 就给出其精确点态 Weyl 纤维。
仍须对每个固定观察者先分别令 $\tau\to0$，然后比较观察者。
这一辨识不重建全局度规或时空，也不成为所假定洛伦兹模型的第一性原理推导。
与 [H.3](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond)一致，全书仍保持
**4/4 模型见证、0/4 第一性原理推导**。

## H.5.8 原始来源与依赖 {#sec-ou-apph-weyl-fibre-sources}

- **FR**：Joan Josep Ferrando、Juan Antonio Sáez，*Obtaining the Weyl tensor from the Bel–Robinson tensor*，
  General Relativity and Gravitation **42**（2010），1469–1490，
  [10.1007/s10714-009-0921-8](https://doi.org/10.1007/s10714-009-0921-8)，
  [arXiv:1010.1123v1](https://arxiv.org/abs/1010.1123v1)。采用引言的唯一性陈述、§2 的分类与特征值关系、
  §5 的一般及四种例外重建情形、附录 A 的自同态约定。式 (F3)–(F4) 给出本节的精确换算。
  一般重建为既有工作；式 (F1) 是结合式 (36) 与标量条件 (F5) 后的剩余纤维。
- **FS 与 WCN**：主观察者的密度、等号和轨迹采用
  [FS，arXiv:1111.2755v2，§6](https://arxiv.org/abs/1111.2755v2) 与
  [WCN，arXiv:2007.15384v2，§§3、5.1、5.3](https://arxiv.org/abs/2007.15384v2)。
  完整书目和归一化见 [H.4.3](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-principal-input)、
  [H.4.8](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-spectrum-sources)。
- **公开书内依赖**：代数对象与迹约定见 [H.4.1](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-conventions)，
  六类范围及推进边界见 [H.4.2–H.4.5](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range)，
  实电磁重建见 [H.4.7](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction)，
  独立几何系数及其完整证明见 [H.3](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond)。

逐点纤维确定后，还可问相位能否随位置光滑变化。
[H.6](appendix-h-weyl-relative-phases.md#sec-ou-apph-weyl-relative-phases)在额外给定的光滑洛伦兹背景与无源自对偶方程下，
比较两个已满足方程且剖面相同的候选场，给出实湮灭子、局部可积性、全局周期与零边界的完整条件。
