# 奇异径向谱与有符号 Spin 模态

`MODEL / ARGUED` 本节证明原累积法线时间下的三个径向算子在两尖端的完整谱结论。共用的奇异定义域不需要端点条件；子午模式与两个 Spin 模式则各有独立的束缚和归一化证明。Spin 基态的共同能量满足

$$
\frac18<E<\frac{1307}{8100}<T_{\rm lo}=\frac78-\frac1{\sqrt2},
\qquad T_{\rm hi}=\frac78+\frac1{\sqrt2}.
$$

每列原对称 Neumann 切口都给出正单位基态的强极限。由此构成的反射偶、中心奇单位模态具有完整持续 RH 振幅，其范数却在两物理尖端一致发散。证明依次处理定义域、各势的束缚、原带比较、实际有符号载体及有条件速率检验。

沿用[实际法线输运](appendix-a-actual-normal-frame-dynamics.md#ou-actual-normal-frame-diffusion)的几何，固定

$$
\begin{aligned}
b_0=u_*&=\frac{\pi}{4\sqrt2},\qquad I=I^\circ=(-b_0,b_0),\qquad \rho=\sqrt2u,\\
f(u)&=\frac{\sqrt2\cos\rho-1}{2},\qquad p=f^2,\qquad D=6f^2+4f+1,\\
a&=D/p,\qquad Z=\int_I Ddu=\frac{\pi-1/2}{\sqrt2}.
\end{aligned}
$$

以下子午部分的 $E,g$ 指子午算子；进入 Spin 部分后，$E,g_\pm$ 指两个 Spin 算子。它们共用 $p,D$，势与基态不同。[基过程的两尖端完备化](appendix-a-actual-normal-frame-dynamics.md#ou-global-normal-time-base)保留其独立的路径与全初态范围。

## 法线输运与持续 RH 标记 {#ou-radial-rh-setting}

在固定正则带上先取 $d=2,3$、$m=d-1$，记 $a(u)=\|dN\|_g^2$、$p=f^m$，使用基密度正比于 $ap$ 且条件标架为 Haar 的平稳律 $\mu_e$。其正自伴 Hamilton 算子为 $H_0=-a^{-1}\mathcal L_H$；全局三维实现的闭形式在下文给出。令 $\Pi$ 为切标架纤维上的条件 Haar 平均。

实际水平输运以等距变换将进入标架送到最终标架，且基空间转移独立于进入标架，因此保持条件 Haar 并给出 $\Pi e^{-tH_0}=e^{-tH_0}\Pi$。精确有理旋子转移也直接满足此式。实际标架反射对易于这两个算子。

使用[导入的 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)提供的临界线零点。固定宽度 $w>0$，每个带符号纵坐标出现 $\gamma$ 保持原概率 $A/(w^2+\gamma^2)$，其中 $A$ 由完整出现律归一化，所有解析重数逐项计入。将该律按 $\lambda=|\gamma|$ 推前得到 $p_\lambda$。

条件于持续标记 $\lambda$ 与独立指定的固定增益 $\kappa>0$，以每单位实际累积法线时间速率 $\kappa\lambda$ 加入标架 Haar 刷新，保持实际基路径。其转移精确为

$$
P_{\lambda,t}=e^{-tH_0}\big[e^{-\kappa\lambda t}I+(1-e^{-\kappa\lambda t})\Pi\big].
$$

对易与投影恒等式使其为保持 $\mu_e$ 的强连续对称 Markov 半群。等价地，在独立 Poisson 标架重置事件之间沿实际随机平行输运运动。各纤维的非负 Hamilton 算子为 $H_\lambda=H_0+\kappa\lambda(I-\Pi)$；记完整直积分为 $H_{\rm RH}$，它保持实际反射商。故其平稳未来商观测的截面反射配对是平方条件范数。

此直积分采用最大图定义域：各 $\Psi_\lambda\in\mathcal D(H_0)$，且 $\sum_\lambda p_\lambda\|H_\lambda\Psi_\lambda\|^2<\infty$，同时 $\sum_\lambda p_\lambda\|\Psi_\lambda\|^2<\infty$。每个有限标记纤维只是有界自伴扰动，故其定义域确为 $\mathcal D(H_0)$。

热与幺正演化由有界谱函数给出；对任一向量，删去标记尾部造成的演化误差至多为该尾部向量范数的两倍。因而完整概率律足够，不要求标记矩。特别地，对标记恒定的单位模式可以属于 Hilbert 空间而不属于直积分生成元定义域。

相应的完整形式域也须保留标记方向的能量可积性。以 $\mathscr H=L^2(\mu_e)$、$\mathcal E$ 表示下文构造的水平闭形式，则

$$
\begin{aligned}
\mathcal D(\mathfrak q_{\rm RH})=\bigg\{\Psi\in L^2(p_\lambda;\mathscr H):\;&\Psi_\lambda\in\mathcal D(\mathcal E)\quad(p_\lambda\text{-a.e.}),\\
&\sum_\lambda p_\lambda\big(\mathcal E[\Psi_\lambda]
+\kappa\lambda\|(I-\Pi)\Psi_\lambda\|^2\big)<\infty\bigg\}.
\end{aligned}
$$

这是非负可测纤维形式的直积分：纤维中的有界扰动给出该和式，单调穷尽有限标记给出闭性。它的关联算子正是上述最大图域的 $H_{\rm RH}$。在后文的有符号载体上，以其 $L^2(\mu)$ 和水平形式代入，同一定义域公式原样适用。

## 子午模式的联络约化 {#ou-radial-meridian-reduction}

有一个特定反射几何模式给出精确读数。令 $E_u$ 为单位子午场、$h_f=f'/f$。对标架观测 $F_g(x,F)=\langle g(u)E_u(x),Fe_j\rangle$（$e_j$ 为切列），实际水平生成元等于在标架上计算粗联络 Laplacian。

在正交单位扭积标架中选取给定点处球面联络为零的角场 $E_i$。有 $\nabla_{E_u}E_u=\nabla_{E_u}E_i=0$、$\nabla_{E_i}E_u=h_f E_i$，且 $\nabla_{E_i}E_i$ 的子午部分为 $-h_f E_u$。对 $gE_u$，各角向二阶协变导数加方向修正贡献 $(h_f g'-h_f^2g)E_u$，径向贡献 $g''E_u$。因此 $H_0F_g=F_{\mathscr H_mg}$，其中 $\mathscr H_mg=a^{-1}(-g''-mh_fg'+mh_f^2g)$。

几何特征模式方程及反射边界条件为

$$
-(p g')'+m p h_f^2 g=E a p g,\qquad g'(\pm L)=0.
$$

因权在正则带上光滑且有正上下界，在质量约束 $\int ap g^2=1$ 下由紧 $H^1$ 嵌入，带权最小化存在极小者。Rayleigh 值 $E$ 为正，因为零能量要求 $g$ 恒定且 $h_fg=0$，故 $g=0$。最低特征函数为正且偶：取绝对值保持能量，ODE 唯一性排除非负解的零点，Neumann 初值唯一性给出单重性，径向系数的反射对称性给出偶性。

取有向约定 $J$ 翻转的切列 $e_j$。实际反射将 $E_u$ 送至反射点的负子午场，且 $SFJ$ 的所选携带列也换号，故观测为偶。若直接反射一个物理向量，则取奇特征函数以得到同样偶性。用条件 Haar 切列协方差 $I/d$ 将 $F_g$ 归一至单位范数。其纤维均值为零且 $H_0F_g=EF_g$。

## 共用的奇异形式与最大算子域 {#ou-radial-common-domain}

以下只取三维、$m=2$，以 $I^\circ=(-u_*,u_*)$ 区分开放内部与[基过程](appendix-a-actual-normal-frame-dynamics.md#ou-global-normal-time-base)的闭区间。令 $p=f^2$、$D=ap=6f^2+4f+1$、$V=2(f')^2$。在 $\mathcal H=L^2(I^\circ,Ddu)$ 上定义

$$
\begin{aligned}
\mathfrak q[g]&=\int_{I^\circ}(p|g'|^2+V|g|^2)du,\\
\mathcal Q=\mathcal D(\mathfrak q)&=\{g\in AC_{\rm loc}(I^\circ):\|g\|_{\mathcal H}^2+\mathfrak q[g]<\infty\}.
\end{aligned}
$$

**三个径向扇区共用的奇异定义域。** 以下先证明只依赖 $p,D$ 和有界实势的部分；它同时用于这里的子午势 $V=2(f')^2$ 和后文的两个 Spin 势 $V_\pm$。这些势的差是有界实乘法，故形式范数等价；在相同截断和磨光下，形式域、形式核与最大算子域的论证相同。阈值和基态则须按各自的势分别证明。以下 $H$ 表示原微分表达式 $D^{-1}[-(pg')'+Vg]$。

在任一端点令 $r$ 为向内距离，原宽度给出 $f=r/\sqrt2-r^2/2+O(r^3)$、$p=r^2/2-r^3/\sqrt2+O(r^4)$、$D=1+O(r)$。取 $x(u)=\int_0^u\sqrt{D(v)}/f(v)\,dv$、$s=(pD)^{1/4}$ 及 $(\mathcal Ug)(x)=s(u)g(u)$，则

$$
\mathcal U H\mathcal U^{-1}=-\partial_x^2+Q(x),\qquad Q=V/D+s_{xx}/s.
$$

$x$ 将 $I^\circ$ 映到整条实线，且 $s^2dx=Ddu$，所以 $\mathcal U$ 幺正；代入 $g=y/s$ 并微分，交叉一阶项恰好抵消。两端 $|x|=-\sqrt2\log r+O(1)$、$s=c r^{1/2}(1+O(r))$，子午势满足 $V=1-2\sqrt2r+O(r^2)$，因而 $Q\to1+1/8=9/8$，且 $Q$ 为光滑有界实函数。

实线上的 $-\partial_x^2$ 由 Fourier 变换在 $H^2(\mathbb R)$ 自伴；有界实乘法扰动仍自伴，截断与磨光在 $H^2$ 中稠密，故 $C_c^\infty$ 是算子核。

若 $y$ 及 $-y''+Qy$ 在 $L^2$，有界 $Q$ 使 $y''\in L^2$，Fourier 变换遂给出 $y\in H^2$。所以 $\mathcal D(H)=\mathcal U^{-1}H^2(\mathbb R)$：原坐标中恰要求 $g\in\mathcal H$、$g,pg'\in AC_{\rm loc}$，且上式微分表达式 $Hg\in\mathcal H$。

这里 $x$ 只用于幺正谱分析。若 $y=\mathcal Ug$，有限切口的原条件 $g'=0$ 变为 $y_x=(s_x/s)y$，而不是 $y_x=0$。下文的所有带比较都保留原 $u$ 与 $g'(\pm L)=0$。

有界实 $Q$ 的半线端点为 limit point：两个平方可积解的局部截断能量估计给出其导数在尾部平方可积，Wronskian 沿一列趋无穷点趋零；其常值因而为零，解线性相关。这在两端排除额外自伴边界参数。

原坐标中 $(pg')'=Vg-DHg\in L^1$，故通量有有限极限；若非零，由 $p\sim r^2/2$ 积分得 $g$ 有非零 $r^{-1}$ 主项，违反平方可积，故自动零通量。

形式域的完备性由局部加权 $H^1$ 完备性与 Fatou 得到。取端点宽 $\epsilon$ 的截断 $\chi_\epsilon$，在其导数支撑上 $p\le C\epsilon^2$、$|\chi_\epsilon'|\le C/\epsilon$，于是新增的导数能量至多 $C\int_{r<2\epsilon}|g|^2du\to0$。其余尾能量由可积性趋零，内部磨光证明所述核闭包等于最大有限能量形式。

常数 $1$ 属于算子域，因 $H1=V/D$ 有界；另一方面，靠一端取光滑截断乘 $r^{-1/4}$ 也在最大算子域中。故一般域元素无需有有限端点值。

## 子午阈值、基态与原 Neumann 归一化 {#ou-radial-meridian-ground}

因 $Q\to9/8$，在足够远的两尾上 $Q\ge9/8-\epsilon$。于固定两点作 Neumann 分割后，中间紧区间只有有限多个低于 $9/8-\epsilon$ 的能量，两尾没有；极小极大原理排除阈值以下的本质谱。

对每个 $k\ge0$，将归一光滑波包 $\ell^{-1/2}\chi((x-R)/\ell)e^{ikx}$ 放在 $R\to\infty$、$\ell\to\infty$ 的互不相交尾区，取支撑上 $Q\to9/8$，其能量残差范数趋零，且弱趋零。这给出所有 $9/8+k^2$ 的 Weyl 序列，故本质谱恰为 $[9/8,\infty)$，并直接否定形式嵌入及预解算子紧性。

以下直接证明最低值的取得及原带归一化，避免从预解收敛推断特征向量收敛。写 $W=V/D=(1-4f-4f^2)/(1+4f+6f^2)$。它在正半区严格从零增至一。正偶带基态满足 $(pg_L')'=D(W-E_L)g_L$，且两端通量为零。积分右侧得 $0<E_L<W(L)$；$W-E_L$ 只有一次变号，所以 $pg_L'$ 先降后升，在 $0<u<L$ 严格为负。对归一化 Rayleigh 等式随切口求导，内部项由本征方程抵消，Neumann 边界项给出

$$
\begin{aligned}
\frac{dE_L}{dL}&=2D(L)g_L(L)^2[W(L)-E_L]>0,\\
E_L&\le\frac{\int_{-L}^L Vdu}{\int_{-L}^L Ddu}
<\frac{\int_{I^\circ}Vdu}{Z}=\frac{\pi-2}{2\pi-1}.
\end{aligned}
$$

所用带本征对随 $L$ 光滑：将区间缩放为固定区间，系数光滑且最低根单重，归一化常微分方程的隐函数定理适用。严格的常数试函数比值比较来自 $W$ 随 $|u|$ 严格递增；全局比值 $(\pi-2)/(2\pi-1)<1/4$。

固定 $0<u_0<u_*$，带质量及 $\int p|g_L'|^2\le1/4$ 在 $u_0$ 附近给出统一 $H^1$ 值界；严格递减性使 $g_L(u)\le C_{u_0}$ 对所有 $u_0\le u\le L$ 成立。故两端均有 $\int_{r<\epsilon,\ |u|<L}Dg_L^2du\le C\epsilon$。这是独立的双尾紧性估计。

内部 ODE 估计和对角选列给出局部任意有限阶 $C^k$ 极限 $g$ 与能量极限 $\bar E$。双尾界使其完整质量为一，以 $\int_{I^\circ}Dg^2du=1$ 归一；Fatou 给出有限形式能量，分布方程与最大域识别给出 $Hg=\bar E g$。每个紧支撑测试最终属于所有带的 Neumann 形式域，故 $\bar E\le\inf\mathfrak q/\|\cdot\|^2=E$，反向由所得单位特征向量给出，因而 $\bar E=E$。

零能量会同时迫使 $g$ 为常数且 $Vg=0$，所以 $E>0$。常数的全局 Rayleigh 值是上式右端，但常数不满足本征方程，因为 $W$ 非常数，故该上界严格。阈值之下的谱离散，所得 $E$ 因而孤立。

取绝对值保持极小值，内部 ODE 唯一性使非负基态处处正。两最低解的 Wronskian 恒定，limit-point 端使其为零，故单重；偶系数与正单位归一化给出偶性及唯一性，所有子列于是收敛到同一个 $g$；局部收敛与双尾紧性同时给出零延拓的强 $L^2(Ddu)$ 收敛。

原端点方程是解析正则奇点方程，指标根为 $\alpha=(\sqrt{9-8E}-1)/2\in((\sqrt7-1)/2,1)$ 与 $-1-\alpha$，并给出

$$
g=c_\pm r^\alpha(1+O(r)),\qquad c_\pm>0.
$$

将 $g=r^\beta\sum_{n\ge0}a_nr^n$ 代入，首项为 $\beta(\beta+1)=2(1-E)$；两根之差在 $(\sqrt7,3)$，不是整数。递推的主分母为 $n(n+2\beta+1)$，对正整数 $n$ 非零且按 $n^2$ 增长；其余系数在零点解析，以几何级数作主级数即得正收敛半径，给出两 Frobenius 解。负根解不在 $L^2$，正解的首系数不能为零，故上式以及 $|g'|\sim c_\pm\alpha r^{\alpha-1}$ 成立。

基态值趋零而经典导数发散。通量积分与 $W-E$ 的一次变号还给出 $g'<0$ 于正半区。

给定接近端点的固定 $u_0$，$\sup_{u\ge u_0}g_L(u)\le g_L(u_0)\to g(u_0)$，再令 $u_0\uparrow u_*$，并在另一端反射，得到零延拓和常值延拓在闭区间上的一致收敛；零延拓在有限切口有跳跃，不属于全局形式域。

常值延拓 $\bar g_L$ 的尾导数为零，且 $\mathfrak q[\bar g_L]=E_L+\int_{|u|>L}Vg_L(L)^2du\to E$；其质量趋一。形式弱收敛及范数收敛于是给出加权形式强收敛。

## 原带算子的强比较 {#ou-radial-neumann-operators}

令 $R_L$ 为限制到 $(-L,L)$、$J_L$ 为零延拓。$J_L$ 是 $L^2(Ddu)$ 空间之间的等距嵌入，$R_L=J_L^*$、$J_LR_L\to I$。对非实 $z$ 和任意 $\phi\in C_c^\infty(I^\circ)$，充分大的 $L$ 使 $\phi$ 在切口附近恒零。因而 $R_L(H-z)\phi=(H_L-z)R_L\phi$，应用带预解并零延拓即得 $J_L(H_L-z)^{-1}R_L(H-z)\phi=\phi$。

$C_c^\infty$ 是 $H$ 的算子核，故 $(H-z)C_c^\infty$ 稠密；预解范数至多 $|\operatorname{Im}z|^{-1}$，上式遂推广到每个固定 Hilbert 向量的强预解收敛。在尾空间补零算子可将这些算子置于同一空间。

谱截断后用连续谱函数的一致逼近，得 $J_Le^{-tH_L}R_L\to e^{-tH}$（$t\ge0$）及 $J_Le^{-itH_L}R_L\to e^{-itH}$，对每个向量在紧时间段上一致强收敛。具体地，紧支撑核向量具有一致有界的 $\|H_LR_L\phi\|$，先控制高能谱尾，再用这些向量的稠密性及演化的收缩性推广；这同时处理 $t=0$。

固定有界实径向乘法 $r$ 保持同一算子核和统一谱下界，故此证明也给出 $H_L+r$ 到 $H+r$ 的上述极限。若固定实扰动的下界为负，先加同一个常数使算子非负，再使用收缩估计并移回该常数。这里没有范数预解收敛结论。

## 实际平稳内部标架 {#ou-radial-stationary-frame}

取此前径向规范的紧光滑角向／标架载体，以 $\nu$ 表示球面 Haar 乘条件标架 Haar，均归一化；只在 $I^\circ$ 上考虑实际法线 $N$ 和标架。平稳测度为 $d\mu_e=Z^{-1}Ddu\,d\nu$。在紧支撑光滑函数上取水平形式

$$
\mathcal E(B)=\frac1Z\int\left(p|\partial_u B|^2+\sum_i|H_i(u)B|^2\right)du\,d\nu.
$$

各 $H_i$ 的流在基空间保持球面 Haar，在纤维上是保持 Haar 的等距输运，故对 $\nu$ 无散度。分部积分使其导数可闭，局部穷尽使上述和形式可闭；Lipschitz 截断的链式法则给出 Markov 性。常数由径向端点截断逼近，其新增能量为 $O(\epsilon)$，而质量损失趋零，故 $1$ 在闭形式域且能量零，半群保守。

其局部生成元确为原 $a^{-1}\mathcal L_H$。内部光滑 SDE 的局部唯一性、[径向对数非击中估计](appendix-a-actual-normal-frame-dynamics.md#ou-global-normal-time-base)和紧纤维排除有限时爆炸，将闭形式扩散与实际内部随机输运识别；不存在需填入的尖端初始标架。

右纤维作用与水平输运交换并保持此形式，故其闭包的预解与各右作用及其 Haar 平均 $\Pi$ 对易；实际反射也保持形式，给出同样的对易关系，随后由谱演算传给半群。

对所选切列定义 $Tg=\sqrt{3Z}\langle gE_u,Fe_j\rangle$。条件 Haar 协方差 $I_3/3$ 给出 $\|Tg\|_{L^2(\mu_e)}^2=\int D|g|^2du$ 和 $\Pi Tg=0$；此前逐点联络计算在紧支撑核上给出 $H_0T\phi=TH\phi$。闭性先将它延伸到 $\mathcal D(H)$，再以 $(H-z)^{-1}$ 证明 $\operatorname{ran}T$ 在两个共轭预解下均不变，因此是约化扇区。于是 $F_g=Tg$ 是偶、单位、纤维均值零的精确能量 $E$ 模式。完整标架空间中的常数另有零能量，此处 $E$ 指子午扇区最低值。

带概率空间的真实等距嵌入为 $B_LB=\sqrt{Z/Z_L}\,1_{|u|<L}B$，其中 $Z_L=\int_{-L}^LDdu$。其归一带模式 $\sqrt{3Z_L}\langle g_LE_u,Fe_j\rangle$ 恰映到 $TJ_Lg_L$，所以前述模式和算子极限在此扇区保留概率归一化。

$gE_u$ 作为环境向量场在 $K$ 两尖端取零后连续；$|F_g|\le\sqrt{3Z}g$ 使标量尖端极限一致于方向、标架及规范。相反，$N$ 在正尖端沿方向 $v$ 趋于 $(1/\sqrt2,v/\sqrt2)$，不同方向不相容；这个零标量极限不选出连续的物理尖端法线或标架。

## 完整 RH 谱演算与定义域 {#ou-radial-rh-calculus}

记 $L_{\rm RH}(s)=\sum_\lambda p_\lambda e^{-s\lambda}$。这一部分只用单位模态 $\Phi$ 的 $H_0\Phi=\varepsilon\Phi$、$\Pi\Phi=0$，故适用于已经构造的子午模态 $\Phi=F_g$、$\varepsilon=E$，也适用于后文独立构造的 Spin 模态。对标记恒定的单位截面 $\Psi(\lambda)=\Phi$，每个有限标记纤维中有 $H_\lambda\Phi=(\varepsilon+\kappa\lambda)\Phi$。用逐分量复化后的有界谱演算，统一写成

$$
\langle\Psi,e^{-zH_{\rm RH}}\Psi\rangle
=e^{-z\varepsilon}\sum_\lambda p_\lambda e^{-z\kappa\lambda},\qquad \operatorname{Re}z\ge0.
$$

取 $z=t\ge0$ 得平衡热振幅 $e^{-\varepsilon t}L_{\rm RH}(\kappa t)$；取 $z=\mathrm it$、$t\in\mathbb R$ 得重构的幺正振幅。后一式去掉几何相位取实部，精确给出完整带符号零点余弦。这里的谱复单位与四元数参考单位不同。几何确定模态及 $\varepsilon$，完整零点律提供谱输入，刷新律及独立增益仍是指定的动力学条件。

对一般约化扇区乘标记空间中的向量，先保留有限标记，应用原带热／幺正的固定向量强极限，再用尾向量范数界去掉截止。各演化范数至多一，故固定标记误差平方可支配积分，紧时间段的一致极限也通过。

对单位常截面，删去概率尾 $\epsilon_Q$ 的平方范数误差是 $\epsilon_Q$，未归一振幅误差至多 $\epsilon_Q$，归一截止误差至多 $2\epsilon_Q$，一致于时间及带宽。因此 $E_L\to E$ 和归一模态强收敛给出原带振幅极限，标记去尾与带穷尽可任意联合趋近。这不从标量振幅反推全标架算子极限。

[原出现律的二进壳层计算](appendix-a-actual-normal-frame-dynamics.md#ou-normal-path-rh-gram)给出每壳未倾斜一阶矩贡献 $\gtrsim\log R$，所以实际 $\int\lambda\,dp_\lambda=\infty$。对任一这样的模态，$\Psi$ 的形式能量为 $\int(\varepsilon+\kappa\lambda)dp_\lambda=\infty$；它不在完整直积分形式或算子域，却仍是合法单位 $L^2$ 向量，可用上述有界热／幺正函数。故不对完整混合作零时导数、有限矩或 Taylor 断言。

## 固定标记下的子午速率检验 {#ou-radial-meridian-rate}

在固定标记下，令法线历时中的有界非负偶局部强度 $r_\lambda(u)$ 替换均匀速率。在纤维均值为零的扇区，新 Hamilton 算子为 $H_0+r_\lambda$。对归一特征模式记 $M_\lambda(t)=\langle F_g,\exp[-t(H_0+r_\lambda)]F_g\rangle$。若 $\nu$ 为其正谱概率测度，则每个 $t>0$ 满足 $M_\lambda(2t)-M_\lambda(t)^2=\operatorname{Var}_{\nu}(e^{-t\xi})\ge0.$

仅一个正 $t$ 的取等便迫使谱测度为一点，因为指数在有限非负能量上单射。故 $F_g$ 为 $H_0+r_\lambda$ 的特征向量，进而 $(r_\lambda-c)F_g=0$，其中 $c$ 为常数。全局 Haar 平均的径向概率恰为 $d\eta=Dg^2du$，在整个开放内部严格为正；在带上使用其相应归一版本。

故单个 $t>0$ 的两个标记条件测试 $M_\lambda(t)=e^{-(E+\kappa\lambda)t}$、$M_\lambda(2t)=M_\lambda(t)^2$ 精确刻画 $r_\lambda=\kappa\lambda$ 于内部几乎处处，反之亦然。尖端无平稳质量且模式值零，不受此判据约束。辅助度规 Brownian 时间的正恒定速率在法线时间中正比于 $1/a(u)$，在内部非常数，故不满足第二测试。

更局部地，$F_g\in\mathcal D(H_0+r_\lambda)$ 使谱二阶矩有限；用 $|e^{-tx}-1+tx|\le t^2x^2/2$ 及支配收敛 Taylor 展开得 $M_\lambda(2t)-M_\lambda(t)^2=t^2\operatorname{Var}_{\eta}(r_\lambda)+o(t^2)$。只需 $r_\lambda$ 有界可测，无需其导数。

这里方差由 $\|(H_0+r_\lambda)F_g\|^2-(\langle F_g,(H_0+r_\lambda)F_g\rangle)^2=\operatorname{Var}_\eta(r_\lambda)$ 得出。相同初始斜率仍不能测出此方差。

上述等号检验条件于完整的持续标记状态。即使每个纤维均已校准为常数 $\kappa\lambda$，非退化标记混合仍在 $E+\kappa\lambda$ 上有谱分散，正时间差一般严格为正；全律也可能没有展开所需的二阶矩。因此不能用无条件混合的零方差来刻画空间速率。这个平稳子午结果不转移到相干 Spin 扇区，不给出全初态物理尖端标架，也不选定物理 RH 增益、耦合或一次／两次正交的物理等价。

## 隔离 Haar 操作的一次与两次作用 {#ou-radial-haar-operation}

隔离的刷新操作本身也有一次／两次作用判据。设紧致标架旋转群上的协变刷新为概率测度右卷积 $R_\nu b=\int U_g b\,d\nu(g)$。它是 Haar $L^2$ 上的收缩算子。若 $R_\nu^2=R_\nu$，Hilbert 空间的收缩投影为正交投影：对像向量 $y$ 与核向量 $z$，收缩性使任意标量 $c$ 均满足 $\|y\|\le\|y+cz\|$，故正交。

对像向量 $b$，有 $\int\|b-U_g b\|^2d\nu(g)=2(\|b\|^2-\operatorname{Re}\langle b,R_\nu b\rangle)=0$。强连续性给出对每个支撑平移及支撑生成的闭子群 $G_\nu$ 的不变性。

反之每个 $G_\nu$ 不变向量在像中。故 $R_\nu$ 是 $G_\nu$ 的 Haar 平均投影，在恒等元处测试连续函数即可识别测度。若支撑生成整个紧标架群，则幂等刷新精确为全 Haar。有限群载体亦适用。故完整隔离刷新一次／两次等式及生成支撑，连同模式的法线时钟一次／两次测试，给出了选取标记正动力学的显式条件。

## 有符号 Spin 约化的原系数 {#ou-radial-spin-setting}

令 $b_0=\pi/(4\sqrt2)$、$I=(-b_0,b_0)$，仍用 $\rho=\sqrt2u$、$N=\sin\rho+v\cos\rho$、$f=(\sqrt2\cos\rho-1)/2$、$p=f^2$、$D=af^2=6f^2+4f+1$。法线时钟速率仍为 $a=2+2\cos^2\rho/f^2$。取 $S_v=\exp[(\pi/2-\rho)v/2]$，则 $S_v^2=N$；每个注册有符号标架对唯一写成 $(A,B)=(S_vq,\bar qS_v)$。

修正定向的反射 $(A,B)\mapsto(\bar B i,i\bar A)$ 在规范中是对合 $\mathcal R(u,v,q)=(-u,v,-vqi)$。

法线平面旋子的微分方程 $dA=(dN\bar N/2)A$ 给出 $dq=b(v\times dv)q$，$b=(1-\sin\rho)/2$。对三个坐标单位方向令 $X_i=e_i\times v$、$Y_i=e_i-v_i v$，水平场为 $H_i=(X_i,bY_iq)$。恒等式 $\sum_i X_i(Y_i)=0$、$\sum_iY_i^2=-2$、$vY_i=-X_i$、$\sum_i X_i^2(v)=-2v$ 及 $\sum_iX_iY_i=2v$（最后一项为四元数乘积）给出

$$
\sum_iH_i^2 q=-2b^2 q,\qquad
\sum_iH_i^2(vq)=-2(1-b)^2vq.
$$

两正交径向扇区在 $\mathcal H=L^2(I,Ddu)$ 中的原微分表达式为

$$
H_\pm g=D^{-1}[-(pg')'+V_\pm g],\qquad
V_\pm=\frac{(1\pm\sin\rho)^2}{2}.
$$

## Spin 定义域与两端阈值 {#ou-radial-spin-domain}

将上面[共同定义域证明](#ou-radial-common-domain)中的 $V$ 分别取为 $V_\pm$。两个闭形式 $\mathfrak q_\pm[g]=\int_I(p|g'|^2+V_\pm|g|^2)du$ 共享上面定义的最大有限能量域 $\mathcal Q$。该证明给出 $C_c^\infty(I)$ 形式核及算子核、两端 limit point、唯一最大自伴域 $\{g\in\mathcal H:g,pg'\in AC_{\rm loc},\ H_\pm g\in\mathcal H\}$，以及自动零通量；不施端点条件或添加原子。

两端 $p=d^2/2+O(d^3)$、$D=1+O(d)$，而 $s_{xx}/s\to1/8$。$H_-$ 的右、左势极限分别为 $3/4-1/\sqrt2$、$3/4+1/\sqrt2$，故逃逸阈值为 $T_{\rm lo}=7/8-1/\sqrt2$、$T_{\rm hi}=7/8+1/\sqrt2$；反射交换 $H_\pm$ 及两阈值。前述尾分割与 Weyl 波包证明逐端适用，本质谱底恰为 $T_{\rm lo}$，全局形式嵌入不紧。

## 严格束缚与正单位 Spin 基态 {#ou-radial-spin-ground}

记 $J(u)=\int_0^u f(v)^{-1}dv$。由 $f'=-\sin\rho$、$f''=-(2f+1)$、$(f')^2=1/2-2f-2f^2$，对 $w=f^\alpha e^{\beta J}$ 直接得到

$$
\begin{aligned}
\frac{DH_-w}{w}&=\frac34-\frac{\alpha(\alpha+1)}2-\beta^2\\
&\quad+(2\alpha^2+3\alpha-1)f+(2\alpha^2+4\alpha-1)f^2\\
&\quad+[1-(2\alpha+1)\beta]f'.
\end{aligned}
$$

取 $\alpha=2/5$、$\beta=5/9$，令 $C=1307/8100$，则 $H_-w/w=C-(254f/2025+13f^2/270)/D<C$。

两端幂为 $2/5\mp5\sqrt2/9$，均大于 $-1/2$；故 $w\in\mathcal Q$，且 $pww'\to0$，积分给出严格 Rayleigh 上界 $E<C<T_{\rm lo}$。最后一个比较等价于 $11561/16200>1/\sqrt2$，平方后为 $2(11561)^2>16200^2$。这只是一个足够的上界，$E$ 的精确指定是 $\min_{\|g\|_{\mathcal H}=1}\mathfrak q_\pm[g]$。

严格隙使最低值确实取得。取 $E<\zeta<T_{\rm lo}$。前述尾分割和内部紧嵌入说明 $[0,\zeta]$ 的谱子空间有限维，而最低值的定义使其非零。算子在此有限维空间上的最低特征值就是 $E$；同一有限维性排除向 $E$ 聚集的不同谱点，故 $E$ 孤立。

取绝对值保持形式，内部 ODE 唯一性排除非零非负极小者的零点，limit-point 端的唯一 $L^2$ 解给出各标量扇区的单重性。

以正相位归一 $\int_I Dg_\pm^2du=1$，反射给出 $g_+(u)=g_-(-u)$。

在同一恒等式取 $\alpha=\beta=1/2$，正比较函数 $w_0$ 满足 $(DH_-w_0)/w_0=D/8+(D-1)/8$。对紧支撑测试 $h$，展开导数并分部积分得到

$$
\mathfrak q_-[h]=\int_I p w_0^2\left|\left(\frac h{w_0}\right)'\right|^2du
+\int_I\frac{H_-w_0}{w_0}D|h|^2du.
$$

首项非负，再用形式核密度，给出 $\mathfrak q_-[h]\ge\|h\|^2/8+\int_I(D-1)|h|^2du/8$。因 $D>1$ 于内部，取得的基态有 $1/8<E<C$。这些最低值只属于两个指定径向扇区。

## 每列原 Neumann 切口的双尾紧性 {#ou-radial-spin-neumann}

在 $(-L,L)$ 保持 $g'(\pm L)=0$；光滑正权与紧 $H^1$ 嵌入给出正单位基态 $g_{\pm,L}$，标量 ODE 给出正性及单重性，反射给出共同能量 $E_L$。对向内距离 $d\in[\epsilon,\delta]$ 上、内侧满足 $h(\delta)=0$ 的尾函数，原外切口的值任意，精确恒等式为

$$
\begin{aligned}
\int_\epsilon^\delta d^2|h'|^2\,dd
&=\int_\epsilon^\delta|dh'+h/2|^2\,dd\\
&\quad+\frac14\int_\epsilon^\delta|h|^2\,dd+\frac\epsilon2|h(\epsilon)|^2.
\end{aligned}
$$

其非负切口项使 $\mathfrak q_{\pm,L}[h]\ge(T_{\rm tip}-o_\delta(1))\|h\|^2$ 一致于移动切口；没有替换 Neumann 族。

用上述 $x$ 坐标仅安放平方和为一的内区／双尾截断，使 $\sum|\partial_x\chi|^2\le C_0/R^2$，内区支撑于 $|x|\le2R$。IMS 误差为 $\int p\sum|\chi'|^2|g_L|^2\le C_0/R^2$。内区具有全局下界 $E$，双尾具有 $T_{\rm lo}-o_R(1)$，从而

$$
E_L\ge E+(T_{\rm lo}-E-o_R(1))\sum_{\rm tails}\|\chi g_L\|^2-C_0/R^2.
$$

将全局基态限制到带内是合法 Neumann 形式试函数，故 $\limsup E_L\le E$。上式先令 $L\to b_0$、再令 $R\to\infty$，得 $E_L\to E$，且两端的极限上质量至多 $C_0/[R^2(T_{\rm lo}-E-o_R(1))]\to0$。

局部能量界及 ODE 给出局部 $C^1$ 子列极限；双尾紧性保留范数一，最大域识别使其为能量 $E$ 的正基态。单重性与正相位遂使每列 $L\to b_0$ 都有 $J_Lg_{\pm,L}\to g_\pm$ 强 $L^2(Ddu)$ 及局部 $C^1$ 收敛，毋须切口单调或 $E_L$ 单调。

这里 $J_L$ 是字面零延拓，$R_L=J_L^*$ 是字面限制。前述[原带算子比较](#ou-radial-neumann-operators)的核证明同样适用于这两个有界势差，给出压缩预解、热半群及幺正群在固定向量上的强极限，且紧时间段上一致；固定有界实径向扰动也保持该证明。零延拓只比较 Hilbert 向量，通常不属于全局形式域；不作范数预解断言。

## Spin 尖端幂 {#ou-radial-spin-tips}

指标方程为 $\alpha(\alpha+1)=2(V_{\rm tip}-E)$，唯一可积支为

$$
\begin{aligned}
g_-(b_0-d)&=c_Rd^{-1/2+\sqrt{2(T_{\rm lo}-E)}}(1+O(d)),\\
g_-(-b_0+d)&=c_Ld^{-1/2+\sqrt{2(T_{\rm hi}-E)}}(1+O(d)).
\end{aligned}
$$

其中 $c_R,c_L>0$。低端幂在 $(-1/2,0)$，对端幂大于一；两指标根之差分别在 $(0,1)$、$(3,4)$ 内。因此前述解析 Frobenius 递推无共振，负支不可积，正基态的首系数非零；$g_+$ 反射交换两端。

每个基态在偏好尖端发散、在对端消失，同时 $p(g_-^2+g_+^2)$ 有界且在两端趋零。

## 实际有符号载体与单位模态 {#ou-radial-spin-carrier}

实际载体取 $X=I\times S^2\times\operatorname{Spin}(3)$，不压掉中心符号；以归一球面与有符号 Haar 测度，平稳律为 $\mu=Ddu\,d\sigma\,d\mathrm{Haar}/Z$，$Z=(\pi-1/2)/\sqrt2$。对这里的水平场使用前述水平形式 $\mathcal E$：$X_i$ 保持球面测度，$bY_iq$ 的左平移保持有符号 Haar，故无散度。分布导数、截断链式法则与径向非击中证明因而同样给出保守的实际内部平稳输运。

其形式闭包等于最大有限水平能量域：先将函数截断至有界，再以新增能量 $O(\epsilon)$ 的径向截断去掉两尾，在有限个光滑纤维图中作一阶场的局部磨光。常数由同一截断逼近而具有零能量。这一实现不选择物理尖端初始标架。

映射 $U_-g=\sqrt Zgq$、$U_+h=\sqrt Zhvqi$ 是互相正交的等距嵌入，因为 $\int\bar qvq\,d\mathrm{Haar}=0$。水平恒等式在紧支撑核上给出 $H_0U_\pm=U_\pm H_\pm$，标量本质自伴性和预解唯一性将它延伸为两个闭约化子空间。

水平流保持条件 Haar，且 $\Pi H_i=X_i\Pi$，所以 $\Pi$ 约化水平形式。由 $vY_i=-X_i$、$Y_iv=X_i$ 及 $b(-u)=1-b(u)$，对 $q\mapsto-vqi$ 微分得 $d\mathcal R(H_i)=H_i\circ\mathcal R$；径向导数仅换号而 $p,D$ 偶。故 $\mathcal R$ 及中心作用 $\mathcal C:q\mapsto-q$ 是形式的等距对称。三者都与算子及谱演算对易。将原 $F_{\mathrm{spin}}=g_-q-g_+vqi$ 单位化，定义

$$
F=\sqrt{Z/2}(g_-q-g_+vqi),\qquad
\|F\|_{L^2(\mu)}=1,\quad\Pi F=0,\quad H_0F=EF.
$$

在带概率律中取

$$
Z_L=\int_{-L}^L Ddu
=4L+\frac{3}{2\sqrt2}\sin(2\sqrt2L)-2\sin(\sqrt2L),
$$

并令 $F_L=\sqrt{Z_L/2}(g_{-,L}q-g_{+,L}vqi)$。真实概率空间嵌入为 $\mathcal J_LB=\sqrt{Z/Z_L}1_{|u|<L}B$，故 $\mathcal J_LF_L\to F$ 强收敛。幺正演化使用四个实四元数分量逐分量的复化；谱指数中的复单位与参考四元数 $i$ 是不同对象。

## 反射、中心符号与物理尖端 {#ou-radial-spin-symmetry}

直接代入得 $F\circ\mathcal R=F$、$F\circ\mathcal C=-F$。

$W=p(g_-'g_+-g_-g_+')$ 满足 $W'=-2\sin\rho\,g_-g_+$；上述幂使 $W(b_0)=0$，故 $W>0$ 于 $u>0$，$g_-/g_+$ 从腰部的一严格增加。带情形以 $W(L)=0$ 同证。腰部外两项模长不同，能分开中心符号对；腰部恰在 $q^{-1}vq=-i$ 时为零，此时 $\mathcal R$ 已将两符号状态等同。

反三角不等式给出 $|F|\ge\sqrt{Z/2}|g_--g_+|\to\infty$，在两物理尖端均一致于 $v,q$。

故无有限连续物理尖端迹；非零中心奇的 $F$ 也不能下降到共同改号的 Hopf 商。任意赋予零测尖端值只改变 $L^2$ 代表，不选出物理尖端标架或全初态物理完备化。

被动规范变换须同时变换算子和观测，才保留范数与振幅；保持原坐标公式而另换参考定义的是另一观测。

## Spin 的完整 RH 振幅与逃逸对照 {#ou-radial-spin-rh}

对已构造的单位 $F$，将[共同谱读数](#ou-radial-rh-calculus)中的 $\Phi,\varepsilon$ 取为 $F,E$。其原完整出现律、解析重数、持续绝对标记、独立增益和最大直积分图域均保持；同一公式在 $z=t\ge0$ 与 $z=\mathrm it$ 分别给出精确热和幺正振幅。上述概率尾界及固定标记原带强极限，连同 $\mathcal J_LF_L\to F$，证明完整律与原带可联合通过。实际发散的一阶高度矩使此单位常截面位于完整形式及算子域之外，故读数仍仅使用有界谱函数。

标量收敛不能反证向量逃逸。取同一 $H_-$ 在低阈值端的前述归一 Weyl 波包 $h_n$，则 $h_n\rightharpoonup0$ 且 $\|(H_--T_{\rm lo})h_n\|\to0$。谱演算给出其热、幺正矩阵系数分别趋于 $e^{-T_{\rm lo}t}$、$e^{-\mathrm iT_{\rm lo}t}$；加上同一 RH 标记只乘相应有界标记因子。例如对 $t\ge0$，非负谱上的指数函数为 $t$-Lipschitz，故

$$
\|(e^{-tH_-}-e^{-tT_{\rm lo}})h_n\|
\le t\|(H_--T_{\rm lo})h_n\|.
$$

幺正指数给出相同的 $|t|$ 界。乘上独立标记因子仍受同一界控制。它们没有强单位向量极限。实际基态的强极限来自严格隙和双尾估计，不能由这些标量代替。

## 固定标记下的 Spin 速率检验 {#ou-radial-spin-rates}

固定一个已记录标记，取有界非负偶径向 $r$，令 $H_r=H_0+r$。单位 $F\in\mathcal D(H_r)$，$H_rF=(E+r)F$。沿用前述谱方差证明，$M(t)=\langle F,e^{-tH_r}F\rangle$ 的 $\Delta=M(2t)-M(t)^2\ge0$，在任一正时间取零恰当 $r$ 空间几乎处处为常数：Haar 平均的径向概率 $d\eta=D(g_-^2+g_+^2)du/2$ 在内部处处正。

再加一次振幅校准 $M(t)=e^{-(E+\kappa\lambda)t}$ 恰好固定 $r=\kappa\lambda$，反向直接成立。有限谱二阶矩还给出 $\Delta=t^2\operatorname{Var}_\eta(r)+o(t^2)$。

## 全局速率矩与原带通过 {#ou-radial-spin-moments}

在上述有界非负偶率上再要求全局 $r\in H^1(I,du)$。对任意 $g\in\mathcal Q$，$fg\in H^1(I)$，因为 $(fg)'=f'g+fg'$，故有界。于是 $rg,r^2g\in\mathcal Q$；以 $r^2g_\pm$ 测全局弱基态方程合法，消去交叉项得 $\mathfrak q_\pm[rg_\pm]-E\|rg_\pm\|^2=\int p g_\pm^2|r'|^2du$。

在指定约化对上置 $K=H_r-E\ge0$，由 $KF=rF$ 及此形式恒等式，精确平移矩为

$$
\begin{aligned}
S_1&=\int r\,d\eta,\qquad S_2=\int r^2d\eta,\\
S_3&=\|K^{3/2}F\|^2=\int(r^3+|r'|^2/a)d\eta.
\end{aligned}
$$

以下有限时界取任意 $t>0$、$R>0$。对平移谱律的独立 $X,Y$，令 $j_t=\int_0^1e^{-t[(1-s)X+sY]}ds$。则 $e^{2Et}\Delta/t^2=\mathbb E[(X-Y)^2j_t^2]/2$。Jensen 给出 $j_t^2\ge e^{-t(X+Y)}$，故 $0\le1-j_t^2\le t(X+Y)$；三阶矩支配给出原有限时界及 $t\downarrow0$ 的首阶误差

$$
\begin{aligned}
0&\le\operatorname{Var}_\eta(r)-e^{2Et}\Delta/t^2\le t(S_3-S_1S_2)\le tS_3,\\
\frac{\operatorname{Var}_\eta(r)-e^{2Et}\Delta/t^2}{t}&\longrightarrow S_3-S_1S_2.
\end{aligned}
$$

在 $\max(X,Y)\le R$ 上 $j_t\ge e^{-tR}$，其补集的方差贡献至多

$$
\frac12\mathbb E[(X-Y)^2 1_{\max(X,Y)>R}]
\le\frac{\mathbb E[(X-Y)^2(X+Y)]}{2R}
=\frac{S_3-S_1S_2}{R}\le\frac{S_3}{R}.
$$

因此仍有 $\operatorname{Var}_\eta(r)\le e^{2t(E+R)}\Delta/t^2+S_3/R$。

对同一个全局 $r$ 的原带限制，强基态收敛给出 $\eta_L$ 的全变差收敛及 $S_{1,L},S_{2,L}$ 收敛；$fg_{\pm,L}$ 在长度有正下界的带上具有统一 $H^1$ 界，故一致有界。局部收敛后以 $C|r'|^2$ 支配导数积分，得 $S_{3,L}\to S_3$，所有有限时界随之通过。

仅局部或逐带 $H^1$ 不给全局导数预算。例如两端附近取 $r=1+\tfrac12\sin(1/d)$，内部光滑偶接合，则有界正且逐带 $H^1$，但由低端幂 $\alpha\in(-1/2,0)$，$p g_-^2|r'|^2$ 的积分含发散的 $d^{2\alpha-2}\cos^2(1/d)$。有限 $S_3$ 至少须保留相应加权导数可积性；变化的带速率还需其一致可积性。

上述矩结论条件于标记，不能无预算积分到完整高度混合；不同常数标记速率的无条件混合本已具有谱方差。

## Hopf 商、原生门与独立动力学标定 {#ou-radial-spin-algebra}

隔离有符号 Haar 操作的 $\Pi^2=\Pi$ 仍由前述紧群卷积证明负责，与此单模态的两时间检验及物理一次／两次正交分别独立。[原太极 Clifford–Hopf 章节](https://github.com/the-omega-institute/trureturing-books/blob/d303e2fef97a7de1dd13a1d283f4ca27e05583c5/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1)中，两非平行 Hopf 轴的状态共同改号、双侧操作数同时改号的作用核、六素数平方自由的 64 个门地址及有限门钟各保留原代数合同，均不消掉这里的中心奇模态或确定连续法线钟。特别 $\kappa$ 与 $2\kappa$ 保持这些代数、几何及 RH 律，却在正高度质量下给出严格不同的正时间热振幅。代数不单独选择动力学；此结论不选择物理准备、能量耦合或一次／两次正交的物理等价。
