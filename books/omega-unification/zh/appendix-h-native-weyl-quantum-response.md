# 有序五步 Weyl 场的真空极化 {#sec-ou-apph-native-weyl-quantum-response}

在至少有一个费米子反周期方向的四维环面上，有序五步 Weyl 真空在外加弱规范场上诱导出怎样的几何？六个坐标面元能否吸收其局域发散？**对数项采用 Weyl 场与平直 Regge 格点共有的度规。六个坐标面元无法吸收这一项。** 在链坐标中，真空振幅负对数的对数发散部分给出正半定的 Hessian，其中 $12$ 与 $13$ 两个平面之间有非零混合项。无论怎样选择标量面元刚度，这一矩阵元都为零。取物理商空间后，两者的差别依然存在。

我们在平均之前，对恒等链路及平行 Higgs 方向处的复振幅求导。由 Higgs 对齐与 Kato 平行移动规定的相位在此处的一阶、二阶变分均为零。即使动量格没有恰好采到极点中心，三个极点仍同号相加。有限部分仍能分辨各分支平移后的边界条件。

## 1. 结论与归一化 {#sec-ou-apph-native-response-result}

取周期 $b_i>0$ 固定且可公度的四维矩形环面，格点为 $x=hm$，$N_i=b_i/h\in\mathbb N$，$N_i\ge5$，令 $h\downarrow0$。用 $e_i$ 表示坐标向量，$e^i$ 表示对偶基的余向量，二者都用分量列表示。记 $\mathcal V=\prod_i b_i$，$s=(1,1,1,1)^{\mathsf T}$，并置

$$
 g=I-ss^{\mathsf T}/5,\quad G=g^{-1}=I+ss^{\mathsf T},\quad
 E=g^{1/2},\quad M=E^{-\mathsf T}=G^{1/2},\quad
 K(k)=|Mk|^2G-(Gk)(Gk)^{\mathsf T}.
 \tag{1}
$$

在 $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$ 上取满足 $\operatorname{tr}_D X=0$ 的分块对角 Hermitian 生成元 $X$，于是 $iX$ 属于 $G_6=S(U(3)\times U(2))$ 的李代数。在 $R_{16}=D^*\oplus\Lambda^2D\oplus\mathbf1$ 中取

$$
 B(X,Y)=\operatorname{tr}_{16}(X_{16}Y_{16})=4\operatorname{tr}_D(XY).
 \tag{2}
$$

这里 $X_{16}$ 是相应的 Hermitian 生成元。前两个直和项给出的特征值分别是 $-x_i$ 和 $x_i+x_j$，后者取 $i<j$。利用 $\sum x_i=0$ 求平方和，再极化即得 (2)。因此 $B$ 在实生成元空间上正定。色和弱同位旋生成元若在基本表示中平方的迹为 $1/2$，则在此二者的平方范数均为 $2$。对于 $Y_6=\operatorname{diag}(-2,-2,-2,3,3)$、$Y=Y_6/6$ 和 $T_3+Y$，相应的值是 $120,10/3,16/3$，其中 $T_3$ 在弱块的对角为 $(1/2,-1/2)$。无迹块与标量块正交。按物种顺序 $(V\otimes W,\Lambda^2V,V^*,W^*,\Lambda^2W,\mathbf1)$，重数为 $(6,3,3,2,1,1)$，$Y_6$ 荷为 $(1,-4,2,-3,6,0)$。惰性单态贡献为零。(2) 不含自旋或分支重数。

在周期标架中使用 $\partial+iA$ 的精确链路、第 2 节的概率律以及第 3 节的相对真空振幅 $\mathcal W_h$。置 $n_*=(0,1)^{\mathsf T}$，定义
$$
 \Gamma_h(A,n)=-\log\frac{\mathcal W_h(U[A],n)}{\mathcal W_h(I,n_*)},
 \qquad \Gamma_h(0,n_*)=0 .
 \tag{3}
$$
取对数的局部分支。先在 $A=0,n=n_*$ 处沿光滑实方向 $(A,\xi),(A',\xi')$ 求导，其中 $\xi,\xi'$ 为单位列向量的切向量，然后细化格点。将实分量按 $e^{ik\cdot x}$ 展开，整数 Fourier 标号对应 $k_i=2\pi m_i/b_i$，系数以 $1/\mathcal V$ 归一化。配对相反频率时将 $B$ 作复双线性延拓。各费米子共用绕回符号 $\eta_i=e^{2\pi i\omega_i}$，其中 $\omega_i=0,1/2$。对 $l=0,1,-1$ 记
$$
 \tau_{l,i}=\omega_i-l N_i/5\pmod1,\qquad
 \mathcal P_\tau=\{(2\pi(m_i+\tau_i)/b_i)_i:m\in\mathbb Z^4\}.
 \tag{4}
$$

::: {.theorem #thm-ou-apph-native-weyl-quantum-response title="有序五步 Weyl 场的真空极化" status="written-proof" proof="pf-ou-apph-native-weyl-quantum-response" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4474"}

**定理。** 设至少有一个共同绕回符号为负。对任意固定的 (6) 中的参数及任意指定的正半径，在以参考场为中心的实振幅小圆盘内，(3) 中的真空振幅非零。对有界的光滑变分方向对、允许的自旋符号及所有充分细的格点盒，可以统一选取这一圆盘。参考场处的一阶变分为零。对任意固定的逆长度 $\mu>0$，该处完整的复 Hessian 为
$$
\begin{aligned}
 D^2\Gamma_h[(A,\xi),(A',\xi')]
 &=\mathcal V\sum_{k,j,i} B(A_j(-k),A'_i(k))\,\mathcal T_{ji}(k;h)+o(1),\\
 \mathcal T(k;h)
 &=\frac{K(k)}{4\pi^2\sqrt5}
       \left(\log\frac1{h\mu}-\log\frac{|Mk|}{\mu}\right)
       +C(k)+\sum_{l=0,1,-1}\mathcal D_{\tau_l}(k).
\end{aligned}
\tag{5}
$$
在 $k=0$ 处将整个对数项和 $C(0)$ 置零。在 (5) 所列的阶次上，此时可能有贡献的仅为第 7 节的有限体积差项 $\mathcal D_\tau$。实对称二次多项式 $C$ 由第 6 节的收敛积分给出，含有序路径的接触项。按 (31a)，它分解为一个度规项及旋度的一个线性泛函的平方项。对于非零 $k$，各项均为横向张量。在这些周期和扭转条件下，绕行项为 $O_b((1+|k|)^{-2})$，相反的扭转给出相同的绕行张量。由于 $2\omega$ 为整数向量，总和为 $\mathcal D_\omega+2\mathcal D_{\tau_1}$。

若势的四阶加权 Fourier 范数有界（第 7.3 节），误差对这里允许的符号及剩余类一致为 $O_b(h(1+|\log h|))$。这一误差阶是最优的。附录 A.3 分离出产生它的奇 Fourier 项，并在 (A8) 中给出实正弦和余弦场的检验。在每个这样的格距上，Hessian 作用于实场的虚部都为零。没有独立的列向量项。破缺方向的纵向势仍属于物理场空间。

式 (5) 给出二阶导数。沿单一方向的 $t^2$ 系数为对角取值的一半。对 $\log\mathcal W_h$ 则符号反转。在度规体积 $dV_g=d^4x/\sqrt5$ 下，提取 $B$ 后，对数发散的 Hessian 系数为 $1/(4\pi^2)$，每个分支为 $1/(12\pi^2)$，乘在独立平面的度规收缩上。若写成 $\log(1/(h^2|Mk|^2))$，系数还要减半。诱导对数项将余度规确定为 (1)，相差一个整体尺度。其局域发散部分在六个坐标面元 Hessian 的线性张成空间之外，采用第 8 节的共同变量变换后仍然如此。因此既不能在指定的族内表示它，也不能用这个族抵消它。

若各方向全为周期边界，惰性单态的真空振幅恒为零，(3) 无定义。这里不主张行列式本身有一致的正下界，也不取有限振幅与连续极限的联合极限，不对玻色场积分。

:::

::: {.proof #pf-ou-apph-native-weyl-quantum-response}

证明遵循 Auric 与 Lexa 的 *Omega Unification* [中文原文，§1 定理、第 2–9 节及附录 A](https://github.com/the-omega-institute/trureturing-books/blob/a9662cc7f99648127ef94423a2a7d1a2ed6cf8c4/books/omega-unification/zh/appendix-h-native-weyl-quantum-response.md).

先确定相位和物理变量。计算行列式时，借鉴 Liu [11, §6 及附录 D] 将动量积分与有限体积差分开处理的方法。这里双顶点迹有三个奇性区，且闭合路径有指定次序。逐个极点减去齐次部分便可算出对数项，余项的二阶导数可积。再用求和与积分之差恢复自旋结构及和乐的影响。由此得到与 [5] 作比较所需的量子张量。

## 2. 场、严格定义域与逆算子估计 {#sec-ou-apph-native-response-domain}

### 2.1 固定的概率律与精确平行移动 {#sec-ou-apph-native-response-law}

每条正向边取 $G_6$ 的 Haar 概率测度，每个格点取完整的 $S^3\subset W$ 上的均匀球面概率测度，各因子独立，乘积记为 $d\lambda$。任意给定 $r_x>0$，令 $\phi_x=r_x n_x$。保留 $n_x$ 的全部相位。链路 $U_{xy}=(A_{xy},B_{xy})$ 从 $y=x+he_i$ 向 $x$ 作平行移动，反向取逆。定义两种偏差
$$
 \epsilon_\square=\|(D^*\oplus\Lambda^2D)(U_\square)-I\|_{\rm HS},
 \qquad d_e=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e ,
$$
其中 Hilbert–Schmidt 范数使用未归一化的迹，每个坐标方格只计一次。两种偏差均不含自旋符号。

沿用 [1, (5)–(8), 定理 1] 的约定，令 $c_0$ 为下文 (9) 中自由 Wilson 符号长度的最小值。取
$$
\begin{aligned}
 &0<c\le c_0,\quad N_*=\lceil32\pi/c\rceil,\quad g_0=c/2,\quad
 0<a_0\le c/(48N_*),\quad 0<d\le g_0/8,\\
 &L_0=252,\quad u(t)=t-\log(1+t),\quad C_0=u(L_0),\quad
 w_\nu(t)=(1-u(t)/C_0)_+^\nu,\\
 &0<\alpha,\beta<\infty,\qquad p=\alpha\beta,\qquad
 e^{-\beta S}=\prod_\square w_p(L_0\epsilon_\square/a_0)
                 \prod_e w_p(L_0d_e/d),\qquad
 d\mu_p=Z_p^{-1}e^{-\beta S}d\lambda .
\end{aligned}
\tag{6}
$$
这里先取正部再乘方。$a_0$ 是截断参数，与格距 $h$ 有别。$Z_p$ 为权重的积分。细化时固定这些参数。对变量 $(U,n)$，[1, 定理 1, §2.5] 在两个格点反射面时对每个 $p>0$ 证明了玻色反射正性，在涉及链路反射面时证明的范围是 $p\ge63$，包括端点。若直接反射列向量 $\phi$，还须半径在该反射下不变。响应计算只需要 $p>0$。[1] 中涉及链路反射面的界是否最优尚未解决。

由 $u'(t)=t/(1+t)$，密度为正当且仅当处处有 $\epsilon_\square<a_0,\ d_e<d$。各参考因子都有全支撑，故概率的支撑是这一开集的闭包。达到截断时作用量为无穷大，即使该边界点可以从开集内逼近也是如此。恒等链路和常方向 $n_*$ 有正密度邻域，常方向下取一条弱块为 $-I$ 的链路则有零密度邻域，因此 $0<Z_p<1$。权重依赖方向及其相对相位，与各正半径无关。半径、截断或幂次为零均不在 (6) 的定义内。

对于光滑联络，链路取 $U(h)$，其中
$$
 U(0)=I,\qquad U'(v)=U(v)i A_i(x+ve_i).
 \tag{7}
$$
酉性、分块结构的保持和总迹为零保证解留在群内。格点变换 $k_x$ 将链路变为 $k_xU_{xy}k_y^{-1}$，按 $W(k_x)$ 作用于列向量。对 $U(v)f(x+ve_i)$ 求导相当于插入 $\nabla_i=\partial_i+iA_i$。沿方格边界乘起四个平行移动的 Taylor 展开，一阶项与反向项抵消，两种顺序的混合导数异号出现，得到 $I+h^2[\nabla_i,\nabla_j]+O(h^3)$。列向量偏差为 $h\|\nabla_i^W n\|+O(h^2)$。因此固定光滑场在充分小的 $h$ 下严格位于正密度域内，对有界光滑场族一致成立。变分时可将 $n_*+t\xi+t'\xi'$ 归一化至长度一，其中 $\operatorname{Re}(n_*^\dagger\xi)=\operatorname{Re}(n_*^\dagger\xi')=0$。

### 2.2 谱与采样 {#sec-ou-apph-native-response-spectrum}

取计数测度，自旋公式中使用通常的 Pauli 矩阵 $X,Y,Z$。具体采用 [2, H.4.2]、[3, (1)–(4)] 与 [4, (8)–(12)] 的数据
$$
\begin{aligned}
 (\gamma_1,\ldots,\gamma_4)&=(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4=-Z\otimes Z,\qquad
 \gamma(u)=\sum_i\gamma_i u_i,\quad v_i=\gamma(Ee_i),\quad v_5=-\sum_{i=1}^4 v_i,\\
 (T_i f)(hm)&=\eta_i^{\mathbf1_{m_i=N_i-1}}R_{16}(U_{x,i})f(x+he_i),
 \quad 1\le i\le4,\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H&=\tfrac{61}{40}\chi+\sum_{j=1}^5
       \left(\tfrac12\chi(v_j-I)T_j+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad D_{\rm ov}=1+\chi\varepsilon,\qquad
 P=(1+\varepsilon)/2,\qquad Q=(1+\chi)/2 .
\end{aligned}
\tag{8}
$$
所以每个槽位均取 $5-139/40=61/40$，自由单态亦同。闭合路径中的全部绕回符号由前四步决定。内部端点处的消去保证协变性。为写出自由符号，令 $\theta_5=-\sum_{i=1}^4\theta_i$，则
$$
\begin{aligned}
 b(\theta)&=61/40-\sum_{j=1}^5\cos\theta_j,\qquad f(\theta)=\sum_{j=1}^5 v_j\sin\theta_j,\\
 H(\theta)&=\chi(b+if),\quad H(\theta)^2=\rho(\theta)^2 I,\quad
 \rho^2=b^2+\sum_{j=1}^5(\sin\theta_j-\bar s)^2,\\
 \bar s&=\tfrac15\sum_{j=1}^5\sin\theta_j,\qquad
 D_0(\theta)=1+(b+if)/\rho,\qquad c_0=\min_{\mathbb T^4}\rho .
\end{aligned}
\tag{9}
$$
由 $E^2=g$ 和闭合关系，五个 Clifford 向量的 Gram 矩阵元为 $\delta_{ij}-1/5$，由此得到平方公式。在 $f=0$ 时五个正弦相等。设主角为 $\varphi\in[-\pi/2,\pi/2]$，有 $j$ 个角取其补角，则闭合条件要求 $(5-2j)\varphi+j\pi=0\bmod 2\pi$。若 $j\ge2$，余弦和至多为一。若 $j=1$，余弦和为 $3/2$。若 $j=0$，五角相同，取 $0,\pm2\pi/5$，余弦和均严格大于 $61/40$。故 $c_0>0$。[1, §2.2, (13)–(14)] 给出更强的输入 $1/1000<c_0\le1/40$，并保证在整个支撑上两个带电块的 Wilson 绝对谱隙 $>g_0$，还给出第 3 节所用的路径界。其条件恰为 (6)、共同实符号、上述格点盒及 (8) 在这两个块上的限制。单态直接用 (9)。

自由动能算子的奇异值为 $\sqrt{2+2b/\rho}$。它们恰在 $\theta_l=(2\pi l/5)s$，$l=0,\pm1$ 处为零。此时 $P=1-Q$，每个槽位有两个轻场列变量和两个独立行变量。由 Clifford 关系，每个自由动量块上的 $H$ 都无迹，故自由 $P$ 在每个槽位的每个动量上的秩恒为二。中心附近有
$$
 D_0(\theta_l+u)=i z_l\gamma(Mu)+O(|u|^2),
 \qquad z_l=\frac{\cos(2\pi l/5)}{5\cos(2\pi l/5)-61/40}>0 .
 \tag{10}
$$
实际上 $v_i-v_5=\gamma(E(I+ss^{\mathsf T})e_i)=\gamma(Me_i)$，且 $b/\rho$ 在此处没有一次项。由 $D_{\rm ov}P=QD_{\rm ov}=2QP$，投影后的主符号为 $i z_l Q\gamma(Mu)|_{1-Q}$，奇异值的平方为 $z_l^2 |Mu|^2$。取列顺序 $00,11$ 和行顺序 $01,10$，则 $Q\gamma(w)|_{1-Q}$ 两行分别为 $(w_3+iw_4,w_1-iw_2)$ 与 $(w_1+iw_2,-w_3+iw_4)$，行列式为 $-|w|^2$。三个分支具有相同的手征性和定向标架，且 $\det M=\sqrt5$。这与 [5, (B1)–(B5)] 一致。用计数测度时，光滑行、列各乘 $h^{3/2}$，再由 (10) 中的 $D_{\rm ov}$ 提供 $h$，在 $d^4x$ 下得到系数 $z_l$。固定归一化常数在 (3) 中相消。

自由动量格满足 $e^{iN_i\theta_i}=\eta_i$，所以 $(\theta-\theta_l)/h$ 在局部遍历 (4) 的格点。任一坐标上的负号都使每个 $\tau_l$ 的相应分量距整数至少 $1/10$。由 (10) 与紧性，$D_0$ 最小奇异值的逐点下界为一个正数乘到三个中心的最短角距离。因此在采样格点上该奇异值至少为 $c_b h$，其中 $c_b>0$ 与所取含负号的自旋结构及剩余类无关。

用四个方向上表示后的生成元的上确界范数度量 $\|A\|_\infty$。由 (7)，每个坐标平移与自由平移相差至多 $h\|A\|_\infty$。逐项替换闭合乘积的因子，利用 (8) 得 $\|H-H_{\rm free}\|\le16h\|A\|_\infty$。在一条包围正谱且与正负谱都保持正距离的固定围道上，对 $P=\oint(z-H)^{-1}dz/(2\pi i)$ 使用预解式恒等式，得到 $\|D_{\rm ov}-D_{\rm free}\|\le C_b h\|A\|_\infty$。由 $c_0>0$ 及跳跃项范数有界，在充分细的格点上可取这样的围道。令 $C_b\|A\|_\infty<c_b/2$ 即得可逆性及 $\|(D_{\rm ov}/h)^{-1}\|\le2/c_b$。对固定的有界光滑场族，小振幅下此估计和严格正密度条件在充分细的格点上一致成立。对每个单独的盒子，由连续性可在可能更小的邻域内取得相同结论。

由同一分数偏移下界，(4) 上的连续自由算子 $i z_l\gamma(Mq)$ 有有界逆。这里没有使用一般连续背景上的逆算子估计。这些动能估计与 Wilson 谱隙是不同的条件。

例如，对第 1 节任一有界的光滑变分方向对族，按第 2.1 节归一化列向量，并在 $(t,t')$ 平面内取一个以零为中心的圆盘，使盘内处处有 $C_b\|t A+t'A'\|_\infty<c_b/2$。可取同一个半径适用于全部充分小的 $h$ 和上述各自旋选择。由第 2.1 节的一致估计，盘内严格满足正密度条件。在这一圆盘上也可直接看出 (12) 的路径有隙。因为 $\delta=O(h)$，将上述平移估计与第 3.2 节的路径界合用，在小 $h$ 时得到一致正下界。

由 $D_{\rm ov}P=Q D_{\rm ov}$ 及标架的等距性，Weyl 限制的最小奇异值至少为全算子的最小奇异值。振幅在圆盘上无零点，故可从圆心处指定的值出发提升至对数，得到 (3) 的光滑分支。无须要求在格点总数增长时映像始终留在某个固定的割平面中。

## 3. 真空振幅、相位与 Ward 恒等式 {#sec-ou-apph-native-response-phase}

### 3.1 对哪个标量求导？ {#sec-ou-apph-native-response-extraction}

使用 $\det Q\otimes(\det P)^*$，投影符号也表示其像空间。直和按 $D^*,\Lambda^2D,\mathbf1$ 排序，最后一项用固定的自由配对体积元。取 $P,Q$ 的标准正交列标架 $p_F,q_F$，置 $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$，其中线性对偶在相应标架的顶次外积上取值一。令 $n_P=\operatorname{rank}P$，$m_Q=32\prod_i N_i$，按顺序取独立奇坐标 $\vartheta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_{m_Q})$。列和行分别为 $p_F c,\bar c q_F^\dagger$。采用下文的单位截面 $\sigma$，按指定顺序提取系数来定义真空振幅
$$
 \mathcal W_h=\frac{e_F}{\sigma}
 [\vartheta_1\cdots\vartheta_{n_P+m_Q}]
 \exp(-\bar c D_L c),\qquad D_L=q_F^\dagger D_{\rm ov}p_F .
 \tag{11}
$$
等秩时得到 $(-1)^{m_Q(m_Q-1)/2}(e_F/\sigma)\det D_L$。每个对角配对贡献 $c_i\bar c_i$ 乘以相应矩阵元，收拢列变量给出上述符号，此处为 $+1$。在 $p_F\mapsto p_F A_0,\ q_F\mapsto q_F B_0$ 下，系数乘以 $\det A_0/\det B_0$，标架则乘以其倒数。改排成物种顺序 $(V\otimes W,\Lambda^2V,V^*,W^*,\Lambda^2W,\mathbf1)$ 时，外积和变量一同置换。

对左置的独立奇源，插入 $\exp(\sum s_i\vartheta_i)$，提取前将外部符号移到左边。递增次序的 $s_I$ 的系数由下式代替 (11) 中的方括号得到
$$
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\vartheta_{I^c}]\exp(-\bar c D_L c).
$$
展开各因子 $1+s_i\vartheta_i$ 再恢复次序即得。在代换 $\vartheta=T_0\vartheta'$ 下，源行向量变为 $sT_0$。若把源写在奇行变量的右侧，移到左边时须加负号。

在秩为 $r$ 的奇异向量标架中，每个正奇异值对给出 $1-\sigma_i\bar c_i c_i$，$\sigma_i>0$。由于动能映射是投影的两倍，$P\cap\ker Q$ 中的 $n_P-r$ 个零列以及经伴随识别为 $Q\cap\ker P$ 中的 $m_Q-r$ 个零行都必须由插入补齐。每个正奇异值对要么成对插入，要么全部由指数项提供。因此所需最低次数为 $n_P+m_Q-2r$，仅插入零变量时模为 $\prod_{i=1}^r\sigma_i$。最高次源项总能保留，而真空项要求 $n_P=m_Q=r$。这正是 [2, H.4.1–2, H.4.5] 和 [4, (11)–(13)] 的约定。真空振幅为零时，不用带源系数代替。

特别地，在物种基中，只要系数非零，各物种插入的列数减行数就等于该物种中 $P$ 的秩减去 $Q$ 的秩。环境空间的源通过 $p_F$ 限制到列，通过 $q_F^\dagger$ 限制到行。由等距性，所有独立的标架源都可由此得到。由第 3.2 节的配对及平行移动，总秩为偶数，故奇数阶矩均为零。(11) 中没有对镜像变量积分。

可逆的 $D_{\rm ov}$ 由交织关系将 $P$ 双射到 $Q$，也将各自的补空间双射到彼此，故 (11) 在第 2 节的邻域内非零。反之，若 (11) 非零，则秩相等且 $Q\cap\ker P=0$。故互补块 $2(1-Q)|_{1-P}$ 的核为零且两端等维，从而全算子也可逆。

全周期时必采到原点，当且仅当对每个 $i$ 均有 $5\mid N_i$ 时还采到另外两个中心。仅自由惰性单态就已在每个采到的中心给出两个零列和两个零行，任意背景场下均如此。含反周期方向时的估计只在小振幅范围内有效。例如，沿方向 $i$ 取色块的常对角元 $(-2\pi\omega_i/b_i,2\pi\omega_i/b_i,0)$，弱块为零且 $n=n_*$。此时 $V\otimes W$ 中一个色权在某一模式上抵消了全部扭转，因而在严格正密度域内出现动能零点，尽管 Wilson 算子仍有谱隙。所有面元和 Higgs 偏差都为零。

### 3.2 指定的截面 {#sec-ou-apph-native-response-section}

改变相位将改变 (11)，故在此明确写出 [6, 证明 §§4–5]、[3, §§1–4] 的构造。用 $\mathscr R$ 表示完整的格点群表示。置
$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\quad
 a_x=(I_3,S(n_x)^{-1}),\quad F_0=\mathscr R(a^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\\
 U'_t(xy)&=(A_{xy},\exp(t\log S(B'n_*))\operatorname{diag}(\det B',1)),
 \quad 0\le t\le1.
\end{aligned}
\tag{12}
$$
取主值对数。以 $z$ 为第二列的特殊酉矩阵唯一，恰为 $S(z)$，且 $\|I-S(B'n_*)\|=d_e\le d<1$。初始链路固定 $n_*$，末端链路给出对齐后的输入。由 [1, (14)]，带电块沿路径的最小 Wilson 特征值绝对值严格大于 $g_0-4d(1+\sqrt{1-d^2/4})>0$。因 $d>0$，等号情形 $8d=g_0$ 也包括在内。弱块相对末端链路的弦长至多为 $\delta$，只有 $W^*$ 与 $V\otimes W$ 发生变化。将连续两步分成一组，因实单位球面上两条长度 $\le\delta$ 的弦依次张开的总角至多为 $4\arcsin(\delta/2)$，第五步的变化至多为 $4\delta\sqrt{1-\delta^2/4}$。左乘 $\chi$ 后对角化特征值为 $\pm2/\sqrt5$ 的 $v_i$，可知每对正反跳跃项的范数变化至多为相应平移的变化。这就说明了严格余量的来源。插值路径本身无须落在概率支撑内。

在 $t=0$ 处结构群约化到 $H_2=\{(A_0,\operatorname{diag}((\det A_0)^{-1},1)):A_0\in U(3)\}$。记 $F=V\oplus(\det V)^{-1}$，于是 $D=F\oplus\mathbb C n_*$。以 Hermitian 对偶及其逆交换 $F^*$ 与 $F\wedge n_*$，在对偶单态和惰性单态上作共轭，在 $\Lambda^2 F$ 上规定
$$
 u\wedge j_m v=\langle v,u\rangle\operatorname{vol}_F .
$$
内积对第二个变量线性，有序单位体积元不变。两次施用时，互补指标对交换的符号为正。这些映射组成与剩余群作用等变的反酉对合 $j_m$。恰有 $\gamma_2,\gamma_4$ 为纯虚，故 $j_s=\gamma_2\gamma_4\,\mathrm{conj}$ 与各 Clifford 矩阵交换，平方为 $-I$。借助共同的实绕回符号和质量，$J=j_s\otimes j_m$ 保持 $P_0=P(U'_0)$ 和 $Q$。

在这两个空间中取配对基 $u_1,Ju_1,\ldots$ 的单位顶次外积 $p_0,q_0$。事实上 $u\perp Ju$，剩余正交补仍不变。配对基之间的酉变换有成共轭对的非实特征值，实特征空间的维数为偶数，故行列式为一。局部可光滑地作投影及成对正交归一化。即使初始链路变化，每一对对行列式联络的贡献仍为 $2\operatorname{Re}\langle u,du\rangle=0$。置
$$
 \dot K_t=[\dot P_t,P_t]K_t,\quad K_0=I,\quad P_t=P(U'_t),
 \qquad p_1=(\bigwedge^{\rm top}K_1|_{P_0})p_0,\qquad
 \sigma=F_0\cdot(q_0\otimes p_1^\vee).
 \tag{13}
$$
生成元为斜 Hermitian，且 $P_t\dot P_tP_t=0$、$[[\dot P_t,P_t],P_t]=\dot P_t$。所以 $K_t$ 沿这些子空间给出酉平行移动。由围道公式和有限维线性方程可得光滑依赖。格点变换 $k$ 后的新对齐满足 $a'k=r a$，其中 $r$ 属于剩余群，弱块为 $\operatorname{diag}(\det W(k_x),1)$。它在接收格点共轭 (12) 的指数项，交织整条路径。配对及平行移动的唯一性给出 $\sigma$ 的等变性，也涵盖稳定子。自旋结构含反周期方向时，在参考点动能同构也交织 $J$，故其极分解中的酉因子把配对基送到配对基，(11) 在此处为正。固定的非零惰性因子在 (3) 中相消。

### 3.3 复真空振幅的导数 {#sec-ou-apph-native-response-derivatives}

对于由 $Q\,d,P\,d$ 诱导的相对行列式联络，令 $\nabla\sigma=ij\sigma$。沿方向 $\partial$ 有
$$
\begin{aligned}
 ij(\partial)&=-\operatorname{Tr}(P_1 F_0^\dagger\partial F_0)
 -\int_0^1\operatorname{Tr}\big(P_t[\dot P_t,\partial P_t]\big)\,dt,\\
 \partial\log\mathcal W_h
 &=\operatorname{Tr}\big(Q(\partial D_{\rm ov})D_{\rm ov}^{-1}\big)-ij(\partial).
\end{aligned}
\tag{14}
$$
为证第一行，标架 $Z$ 中的行列式联络形式为 $\operatorname{Tr} Z^\dagger dZ$，其曲率为 $\operatorname{Tr} P\,dP\wedge dP$，其中 $P=ZZ^\dagger$。对标架形式求外微分，插入 $ZZ^\dagger$ 的部分是交换子的迹，其余部分用 $(1-P)dZ=dP\,Z$ 即得。在 (13) 中时间分量为零，初始场分量也为零。沿时间积分曲率，取对偶并撤销对齐。由于两个带电直和项上有 $(\det D)^{-1}=(\det D)^4=1$，各格点作用在 $Q$ 上的行列式为一，因而该子空间的标架项消失。这给出 [3, (6)]。在第二行中，利用交织关系，对 $\det D_L$ 取对数导数得到所示的动能迹加上 $\operatorname{tr} p_F^\dagger\partial p_F-\operatorname{tr} q_F^\dagger\partial q_F$。体积元之比的对数导数抵消这两项并减去 $ij$。

对任意 Hermitian 格点生成元 $\lambda$，令 $Z_\lambda=\mathscr R_*(i\lambda)$。联合切向量为
$$
 \delta_\lambda U_{xy}=i\lambda_x U_{xy}-U_{xy}i\lambda_y,\qquad
 \delta_\lambda n_x=i(\lambda_x)_W n_x .
$$
等变性给出 $ij(\delta_\lambda)=\operatorname{Tr}((Q-P)Z_\lambda)$。由 $\delta_\lambda D_{\rm ov}=[Z_\lambda,D_{\rm ov}]$，(14) 的动能迹也取同一值。因此在 (14) 的适用域内有联合 Ward 恒等式 $\delta_\lambda\log\mathcal W_h=0$。未作除法的 (11) 即使在零点也不变。(7) 中相应的联络变分为 $-\partial_i\lambda+i[\lambda,A_i]$。

现在在固定切片 $n=n_*$ 上计算相位。这里 $F_0=I$，在恒等链路处路径为常值。沿实切方向对 (12)、平移和预解式依次求导，可知路径投影的一阶变分是各含一次反 Hermitian 内部插入的项之和。在参考点，时间切向量的场导数也具有同样的单次插入形式。物理链路的二阶变分给出有序的双插入，使用非线性坐标时还可能含单次李代数插入。

在实格点基中，自由的自旋与格点因子都与同时作格点共轭的 $j_s$ 交换。这包括带符号平移、$H,\chi,Q$、自由投影和动能逆算子。将内部插入分离后，符号函数导数的自旋与格点系数也具备这一性质。事实上，带插入的跳跃含有实格点矩阵和由 (8) 构成的自旋系数，反向无穷小链路带来实负号。在共轭对称的围道上，共轭交换 $z,\bar z$ 处的预解式，同时反转围道和 $i$ 的符号。因此每个这样的自旋与格点迹均为实数。对内部插入有 $\operatorname{tr}_{16} iX_{16}=0$，而 $\operatorname{tr}_{16}(iX_{16}iY_{16})=-B(X,Y)$ 在两种顺序下均为实数。这一论证针对实场，在分解为复 Fourier 模式之前完成。

所以 (14) 的动能迹在原点为零，其一阶变分为实数，包括逆算子的导数和接触项。曲率积分在原点也为零。由于参考路径上 $\dot P_t=0$，这一积分的一阶变分只涉及
$$
 \operatorname{Tr}\big(P_{\rm free}[\partial'\dot P_t,\partial P_t]\big)
$$
在这条路径上的值。由双插入论证，此迹为实数。由 Hermitian 性和迹的循环性，此迹又为纯虚数，故必为零。因此在这一切片上，真空振幅对数的一阶变分为零，Hessian 为实。这里不能只诉诸反常抵消。例如局域三次迹确实抵消，因为对和为零的五个权有 $\sum_{i<j}(x_i+x_j)^3=\sum_i x_i^3$，而对偶使立方变号。仅此恒等式不能给出 (13) 或以上计算。

对可逆的 $D_{\rm ov}$，还有
$$
 \log|\mathcal W_h|=\tfrac14\operatorname{Tr}\log(D_{\rm ov}^\dagger D_{\rm ov})
                  =\tfrac12\log\det D_{\rm ov}.
 \tag{15}
$$
事实上，$D_{\rm ov}$ 是恒等算子与一个酉算子之和，因而正规，且 $\chi D_{\rm ov}\chi=D_{\rm ov}^\dagger$。非实特征值通过 $\chi$ 配成共轭对，在每一对特征空间之和上 $\chi$ 的迹为零。余下可能的特征值只有 $2$，由总迹可知其特征空间上也有 $\operatorname{tr}\chi=0$。因此正矩阵 $D_{\rm ov}D_{\rm ov}^\dagger$ 在 $Q$ 上的对数迹是全空间的一半，在该子空间上它表示 $D_L D_L^\dagger$。全行列式为正。这就证明了 (15)。前面的相位计算保证可以用 (15) 计算完整的复 Hessian。

列向量变化时，使用依赖于场的精确对齐 (12)。在参考点，链路切向量与原来的只差一个梯度。(15) 中的行列式单就链路已具有规范不变性。对规范恒等式求导，在驻点处切向量的导数乘以零，因而 Hessian 在任一变量上都消去无穷小规范切向量。故对齐梯度不再贡献，而对齐的二阶导数乘上了为零的一阶变分。这里使用了包含 (14) 回到原标架一项的完整等变性，方向 $i n_*$ 亦在其中。这证明了所有联合切向量上的实 Hessian 以及**该真空处固定列向量的横向性**。

也可直接检验 (14) 第一行。回到原标架时，$F_0^\dagger\partial F_0$ 及其场导数都是格点李代数元的表示，内部迹为零。余下的标架变分为 $\partial' P_1$ 与 $F_0^\dagger\partial F_0$ 乘积的迹，由双插入论证为实，由取伴随又为纯虚。对齐后的路径的一阶变分仍只有单次插入，故同一论证也适用于路径曲率。由此可见，在该点，测度流和它的一阶导数在联合切向量上均为零。

### 3.4 物理变量 {#sec-ou-apph-native-response-quotient}

记 $A_i^h(x)=\int_0^1 A_i(x+uhe_i)\,du$、$\Delta_i f=(f(x+he_i)-f(x))/h$ 及 $\mathcal B X=iX_W n_*$。在零场处 $\dot U_{x,i}=ih A_i^h$，且
$$
 (A_i^h,\xi)\longmapsto(A_i^h-\Delta_i\lambda,\xi+\mathcal B\lambda).
 \tag{16}
$$
只用无迹弱生成元的复非对角元和实对角元，就已能映满三维实切空间。令 $\mathfrak u=\ker\mathcal B$，$\mathfrak b=\mathfrak u^{\perp_B}$，其维数分别为九和三，并置 $J_{\mathcal B}=(\mathcal B|_{\mathfrak b})^{-1}$。取 $\lambda=-J_{\mathcal B}\xi$，可用零列切向量、破缺分量 $(A_i^h)_{\mathfrak b}+\Delta_i J_{\mathcal B}\xi$ 以及模去未破缺梯度的未破缺分量来表示轨道。常值稳定子 $H_2$ 同时作共轭作用。这是含稳定子点处的切空间描述。

具体地，按 (2) 的正交分解为
$$
 \mathfrak u=\{\operatorname{diag}(H_{\rm c},-\operatorname{tr}H_{\rm c},0): H_{\rm c}=H_{\rm c}^\dagger\},
 \quad
 X(z,t)=(-t I_3/4)\oplus
   \begin{pmatrix}-t/4&z\\\bar z&t\end{pmatrix}
 \ \in\mathfrak b .
$$
这里 $H_{\rm c}$ 为色矩阵。由迹约束、正交性和维数可知，$z\in\mathbb C,\ t\in\mathbb R$ 参数化整个正交补。特别地，$T_3+Y\in\mathfrak u$。在正交补上，$B(X,X)=8|z|^2+5t^2$，而 $\|\mathcal B X\|^2=|z|^2+t^2$，因为 $\mathcal B X=i(z,t)^{\mathsf T}$。

链路采用中点相位 $e^{ik\cdot(x+he_i/2)}$。此时差分乘子为 $i\widehat k_i$，$\widehat k_i=2\sin(hk_i/2)/h$。链路平均的乘子为 $\operatorname{sinc}(hk_i/2)$，其中 $\operatorname{sinc} z=\sin z/z$，在零处取一。因此光滑梯度精确映到格点梯度。对非平凡格点特征标，未破缺空间要模去复化的 $\widehat k\otimes\mathfrak u$。破缺空间中每个生成元仍保留四个分量。由第 3.3 节，其纵向分量是费米子 Hessian 的零方向，但在 (16) 中仍是物理分量。对平凡特征标，任何非零常势都不是无穷小周期梯度。代表元平移 $2\pi/h$ 时，中点符号也相应变化。这与 [5, (A5)–(A8)] 一致。

## 4. 精确的迹公式与三个奇性区 {#sec-ou-apph-native-response-trace}

### 4.1 顶点与各次插入的次序 {#sec-ou-apph-native-response-vertices}

以 $1,2$ 标记两个变分方向，记 $D_a,D_{12}$ 为 $D_{\rm ov}$ 在自由场处的导数，$S_0=D_{\rm free}^{-1}$。由 (14)–(15)，精确答案为
$$
 D^2\Gamma_h[1,2]=\tfrac12\operatorname{Tr}
       (S_0D_1S_0D_2-S_0D_{12}) .
 \tag{17}
$$
对逆算子求导给出两项之间的相对负号。因子 $1/2$ 来自独立行列的 Weyl 场。式中已包括投影的所有相关导数。尤其是，源标架的二阶导数无法产生真空项，因为线性拉回保持源的次数，而 (11) 取源的零次项。

下面逐一规定 (17) 中矩阵元的算法。使用格点变量 $m$，步长取一，入射特征标为 $e^{iu\cdot m}$，每条外腿各提出一个 $h$。取内部迹后可采用单位荷标量插入。事实上，两个生成元的任一种顺序均给出 (2)，其余零场因子在内部空间均为恒等。这也适用于两个不同且不交换的极化方向。对指标为 $i$、频率为 $v=hk$ 的外腿，在单位步长坐标中取一形式 $e^{iv\cdot x}dx_i$。沿从零出发的有向路径 $r$，单次插入因子为
$$
 i\int e^{iv\cdot r(t)}\,dr_i(t).
 \tag{18}
$$
若最终位移为 $d_r$，还要乘以 $e^{iu\cdot d_r}$，出射动量增加 $v$。两次插入时，取带有各自指数的两个微分在 $t_1<t_2$ 上的积分乘 $i^2$，再加上交换两个插入次序的项。由 (7)，在矩阵乘积中较早的因子在左。按每一线段的实际方向迭代积分方程，并乘起相邻路径，就得到这些规则。$T_5$ 的线段顺序为 $-e_4,-e_3,-e_2,-e_1$，其伴随的顺序为 $e_1,e_2,e_3,e_4$。两个插入落在同一段、不同段以及由带符号特征标处理的绕回都已包括。这里没有引入第五条直边。

把规则用于 (8)，保留其中的自旋系数，得到 $H_a,H_{12}$。记 $R_z=(z-H_{\rm free})^{-1}$，则 $D_{\rm ov}$ 的相应插入为 $2\chi$ 乘以下列各式沿正谱围道、对 $dz/(2\pi i)$ 的积分
$$
 R_z H_a R_z,\qquad
 R_z H_{12}R_z+R_z H_1 R_z H_2 R_z+R_z H_2 R_z H_1 R_z .
 \tag{19}
$$
每个预解式使用由右侧传入的动量。这是投影公式中逆算子的导数，特征值重合时仍然有效。所得自旋矩阵分别记为 $V_i(u;v)$ 和 $W_{ij}(u;v,w)$，后者的第 $i$ 腿带频率 $v$，第 $j$ 腿带频率 $w$。它们关于 $u$ 周期，在所有实动量上光滑，每一固定阶导数有界，因为 (18) 的路径长度有界，(9) 又使围道与每个动量处的谱保持正距离。在以下微分公式中暂记 $D=D_0(u)$，特别有
$$
 V_i(u;0)=D_i=\partial_{u_i}D,\quad
 W_{ij}(u;v,0)=\partial_{u_j}V_i(u;v),\quad
 W_{ij}(u;0,w)=\partial_{u_i}V_j(u;w).
 \tag{20}
$$
常值标量联络使所有自由动量平移相同的量，这对已有插入的路径也成立。对此求导即得 (20)。(20) 中自由符号上的下标表示动量导数。

在三个极点之外取 $S(u)=D_0(u)^{-1}$。记自由动量格为 $\mathcal U_h$，其归一化平均为 $\langle\cdot\rangle_h$。以 $j$ 为输出指标、$i$ 为输入指标定义张量
$$
\begin{aligned}
 J_{ji}(u,v)=\tfrac12\operatorname{tr}_4\{&
 S(u)V_j(u+v;-v)S(u+v)V_i(u;v)\\
 &-S(u)W_{ij}(u;v,-v)\},\\
 \Pi_h(k)&=h^{-2}\langle J(u,hk)\rangle_h,\qquad
 L(v)=\int_{\mathbb T^4}J(u,v)\,\frac{d^4u}{(2\pi)^4}.
\end{aligned}
\tag{21}
$$
对频率恰好相反的光滑外场，除去坐标体积和内部内积后，Hessian 为 $\Pi_h(k)$。两因子 $h$ 乘上对 $\mathcal V h^{-4}$ 个动量的迹后，再除以 $\mathcal V$，给出 $h^{-2}$。其余频率对只有在无量纲频率之和模 $2\pi\mathbb Z^4$ 为零时才有贡献。此时将 (21) 中的相应因子写成 $V_j(u+v;w)$ 和 $W_{ij}(u;v,w)$，其中 $w$ 是实际的返回频率，$v+w\in 2\pi\mathbb Z^4$。只对旋量动量模去倒格矢。(18) 的线段相位保留了原来的频率。结合 (17)–(19) 即覆盖所有混叠。这里全部符号都以原来的无量纲 $D_{\rm ov}$ 定义。

### 4.2 估计与 Ward 恒等式 {#sec-ou-apph-native-response-bounds}

记 $r(u)$ 为角环面上到最近中心的距离。由 (9)–(10) 以及逆算子的求导公式，
$$
 \|\partial^m S(u)\|\le C_m r(u)^{-1-m},\qquad
 S(\theta_l+u)=\frac{-i\gamma(Mu)}{z_l |Mu|^2}+O(1).
 \tag{22}
$$
余项求 $m$ 次导数后在局部为 $O(|u|^{-m})$。事实上，将线性符号代入逆矩阵差的恒等式。代替 $D_0$ 的误差及其 $m$ 阶导数为 $O(|u|^{2-m})$，在 $m\le2$ 时用 Taylor 公式，更高阶则用光滑性。再用乘积求导公式即得结论。

$r^{-2}$ 的积分和采样平均均有与细化无关的上界。半径 $R$ 的球中格点数至多为 $C(1+R/h)^4$，没有格点到某个中心的距离小于 $c' h$。按二进尺度分层求和，得极点邻球内的归一化和为 $O(R^2)$，径向积分也给出相同的界。对其他位置的球，利用它与极点的分离，或将其包在附近极点的较大邻球中，也得到该界，离散估计取 $R\gtrsim h$。按允许的外频率平移将置换动量格。由 Cauchy–Schwarz 不等式及顶点有界性，每个混叠系数除以体积后均为 $O(h^{-2})$。这里无须假定 $v$ 与分支之间的转移动量有正距离下界。

平移不变性与第 3 节给出
$$
 \Pi_h(k)k=0,\qquad k^{\mathsf T}\Pi_h(k)=0,\qquad
 \Pi_h(-k)=\Pi_h(k)^{\mathsf T}=\overline{\Pi_h(k)} .
 \tag{23}
$$
横向性等式使用了 (16) 的精确梯度关系。将 $k$ 换为 $v$，同样的恒等式对 $L(v)$ 成立。作 (2) 的内部迹后使用标量插入，即可在顶点上直接看清抵消。这里用 $v_i$ 表示动量分量，则
$$
\begin{aligned}
 \sum_i v_i V_i(u;v)&=D_0(u+v)-D_0(u),\\
 \sum_i v_i W_{ij}(u;v,w)&=V_j(u+v;w)-V_j(u;w).
\end{aligned}
\tag{23a}
$$
在 (18) 中作收缩，由微积分基本定理得到 $e^{iv\cdot d_r}-1$。若路径上还有另一个插入，同一因子就乘在它的积分上，因为两种标量次序填满两个区间的乘积。故收缩一个插入相当于取交换子 $[H,E_v]$，已有另一插入时则取 $[H_j,E_v]$，其中 $E_v$ 使波乘以 $e^{iv\cdot m}$。交换子满足乘积法则，$[R_z,E_v]=R_z[H,E_v]R_z$，并且 $\chi$ 与 $E_v$ 交换。对围道公式及其一阶变分应用这一法则，恰得 (23a)。这些是动量矩阵的代数恒等式，在角环面上对实转移动量也成立，仍保留原来的线段相位。

对满足 $v+w\in2\pi\mathbb Z^4$ 的频率对，取返回频率 $w$，将 (21) 的两项作收缩，再用迹的循环性，化为
$$
 \tfrac12\operatorname{tr}_4
   \big[S(u)V_j(u;w)-S(u+v)V_j(u+v;w)\big].
$$
在格点求和及积分中两项均相消。交换两条外腿并平移 $u$ 即得另一个收缩及转置恒等式。用 $j_s$ 共轭两个插入，动量取负并产生两个负号，这就证明了积分的共轭恒等式，亦可参看 (A1)–(A4)。由上面的界，即使奇点重合也可作这些平移。因此混叠项对各自的实际频率同样满足两条 Ward 收缩恒等式。零转移动量处的收缩本身没有内容。仅靠横向性，仍不能排除关于 $v$ 的一次交替项。

### 4.3 同时减去三个极点的齐次部分 {#sec-ou-apph-native-response-poles}

对 $q,k\in\mathbb R^4$，记 $t=Mq$，$w=Mk$，置
$$
 J^0(q,k)=
 2M^{\mathsf T}
 \frac{t(t+w)^{\mathsf T}+(t+w)t^{\mathsf T}-I\,t^{\mathsf T}(t+w)}
      {|t|^2 |t+w|^2}\,M .
 \tag{24}
$$
此张量局部可积，仅在积分中可任意指定孤立极点上的值。确切地说，(20) 和 (10) 给出的领头顶点为 $i z_l\gamma(Me_i)$，逆算子则由 (22) 给出。两个 $z_l$ 与两个逆算子中的相应因子相消。(17) 中每个 $-i$ 与一个 $i$ 配对。由反交换关系和迹的循环性，四个 Clifford 向量的迹等于四倍的配对和，其中第一、第三种配对取正，交叉配对取负。这就给出 (24) 及其符号。只含一个逆算子的接触项没有这一齐次次数的贡献。这里没有另外取分支平均、再计自旋迹或重新选取质量归一化的自由。

取光滑径向截断 $\zeta(r)$，在零附近为一，在充分小的固定半径以外为零，使角坐标中的三个平移后支撑两两不交且都包含在各自的局部坐标卡中。对充分小的 $|v|$，在角环面上定义
$$
 R(u,v)=J(u,v)-\sum_l\zeta(|M(u-\theta_l)|)\,J^0(u-\theta_l,v).
 \tag{25}
$$
每个平移后的自变量使用局部代表元。在中心附近令 $x=u-\theta_l$，由逆算子估计、顶点光滑性和 (20) 得
$$
\begin{aligned}
 |R(u,v)|&\le C(1+|x|^{-1}+|x+v|^{-1}),\\
 |\partial_u^m\partial_v^n R(u,v)|
 &\le C_{mn}|x|^{-1-m-n}\qquad (|v|\le|x|/2).
\end{aligned}
\tag{26}
$$
为得第一式，依次以 (22) 代入两个逆算子，再以中心值代入各顶点。顶点差为 $O(|x|+|v|)$，可用 $O(|x|+|x+v|)$ 控制，乘在两个一阶极点上。余下的接触项只含一个极点。第二式的条件使两个距离可比。顶点差的导数至多为 $C_j|x|^{1-j}$，包括 $j=0$。将 Leibniz 公式用于 (22)，即得任意固定阶的估计。环面其余部分上这些导数都有界。固定的小转移动量无法连接不同极点。大的转移动量，包括恰好连接中心的情形，将由混叠估计控制。

## 5. 常数项和一次项为何都消失 {#sec-ou-apph-native-response-low-orders}

由 (26)，$R$ 到二阶为止的 Taylor 系数均可积。在 $|x|\le 2|v|$ 内，由第一条界及对 $|v|^j|x|^{-1-j}$ 的积分可知，$R$ 及其二次以内的各 Taylor 项的积分都是 $O(|v|^3)$。在补集上，由三阶导数界，Taylor 余项积分为 $O(|v|^3(1+|\log|v||))$。齐次部分 (24) 的相应估计差一个幂次。特别地，它的一阶 Taylor 导数可积，用同样的分区，保留到一次项的误差为 $O(|v|^2(1+|\log|v||))$。所以 $L$ 在零处可微，导数为一阶导数的积分。沿各条射线使用 (23)，分别将两个矩阵指标与 $v$ 收缩并极化，可得 $L(0)=0$ 且 $T_{jil}=\partial_l L_{ji}(0)$ 关于三个指标完全交替。

计算交替部分时必须保留接触项。本段记 $R_{il}=\partial_{v_l}V_i(u;0)$，$D_i=\partial_{u_i}D_0$，$D_{jl}=\partial_{u_l}D_j$。在 (21) 中沿 $(v,-v)$ 对接触顶点求导，由 (20) 得 $\partial_{u_j}R_{il}-\partial_{u_i}R_{jl}$。另一项中，返回顶点给出 $D_{jl}-R_{jl}$，出射顶点给出 $R_{il}$。因 $\partial_{u_j}S=-S D_j S$，分部积分消去了所有 $R_{il},R_{jl}$ 项。例如 $\int\operatorname{tr} S\,\partial_{u_j}R_{il}=\int\operatorname{tr} S D_j S R_{il}$。由 (22)，挖去半径 $\epsilon$ 的邻球所得边界误差为 $O(\epsilon^2)$，外边界则按周期相消。因此
$$
 2T_{jil}=\int_{\mathbb T^4}\operatorname{tr}_4
       (S D_{jl} S D_i-S D_j S D_l S D_i)\,\frac{d^4u}{(2\pi)^4}.
 \tag{27}
$$
第一项的完全交替部分为零。对第二项，在中心以外写 $D_0=d_0 U$，其中 $d_0=\sqrt{2+2b/\rho}>0$，$U$ 酉。则 $N=\chi U$ 为 Hermitian 对合，且
$$
 S D_j=(\partial_{u_j}\log d_0)I+N\,\partial_{u_j}N .
$$
三个因子乘积的迹作完全交替化时，含标量因子的项只剩交换子的迹或直接相消。每个 $N\,\partial_{u_j}N$ 经 $N$ 共轭都变号，故三个这类因子的乘积迹为零。(27) 中所有积分均绝对收敛。于是 $T=0$。证明没有假定闭合路径在各个坐标的独立反射下不变。

## 6. 对数项与有限局域张量 {#sec-ou-apph-native-response-log}

去掉 (24) 两侧的矩阵，所得有理张量记为 $j(t,w)$，保留因子二。对 $t=rn$，$|n|=1$，上横线表示归一化球面平均。给定单位向量 $e$，置
$$
 A(r,e)=\overline{j(rn,e)-j(rn,0)},\qquad
 H(e)=\tfrac23(I-ee^{\mathsf T}).
$$
对每个 $r>0$ 都可精确计算球面平均。其结果为
$$
\begin{aligned}
 A(r,e)&=a_\perp(r)(I-ee^{\mathsf T})+a_\parallel(r)ee^{\mathsf T},\\
 a_\perp(r)&=
 \begin{cases}r^{-2}-r^2/3,&0<r\le1,\\2/(3r^4),&r\ge1,\end{cases}\\
 a_\parallel(r)&=
 \begin{cases}r^{-2}-2+r^2,&0<r\le1,\\0,&r\ge1.\end{cases}
\end{aligned}
\tag{28}
$$
事实上，记 $d_r(n)=|rn+e|^2$ 和 $U_r=\overline{1/d_r(n)}$。在四维中，函数 $x\mapsto |x+e|^{-2}$ 在 $-e$ 以外的 Laplace 算子值均为零。对 $r<1$，球面平均的导数等于梯度通量除以球面面积，故为零，得到 $U_r=1$。对 $r>1$ 则用 $U_r=r^{-2}U_{1/r}$。在 $r=1$ 处也有同一公式，因为 $d_r(n)=(r-1)^2+r|n+e|^2$，在 $-e$ 附近可用 $|n+e|^{-2}$ 的常数倍作控制函数，它在三维球面上可积。

由于 $e$ 的稳定子在其正交补上实现整个正交群，只要知道迹和纵向矩阵元即可确定 $A$。在 (24) 中代入 $2r n^{\mathsf T}e=d_r(n)-1-r^2$，利用 $\overline{d_r(n)}=1+r^2$ 及 $\overline{(n^{\mathsf T}e)^2}=1/4$，得到
$$
\begin{aligned}
 \operatorname{tr} A(r,e)
     &=\frac{2}{r^2}\big(1+(1-r^2)U_r\big),\\
 e^{\mathsf T} A(r,e)e&=r^{-2}-1+(r^2-1)U_r.
\end{aligned}
$$
将第一式减去第二式并除以三，即得 (28) 中的横向系数。特别地，在整个外区均有 $A(r,e)=r^{-4}H(e)$。定义
$$
\begin{aligned}
 c_\zeta&=\int_0^\infty(\zeta(r)-\mathbf1_{r<1})\,\frac{dr}{r},\\
 F(e)&=\int_0^\infty
  \left[r^3 A(r,e)-\mathbf1_{r\ge1}\frac{H(e)}r\right]\,dr+c_\zeta H(e)\\
 &=\left(\tfrac49+\tfrac23 c_\zeta\right)(I-ee^{\mathsf T})
       +\tfrac16 ee^{\mathsf T}.
\end{aligned}
\tag{29}
$$
最后一式来自对 $r^3a_\perp(r)$ 和 $r^3a_\parallel(r)$ 从零到一的积分。特别地，将 $|Mk|^2 F(Mk/|Mk|)$ 在 $k=0$ 延拓为零后，它是二次多项式。

对 (25) 中一个平移后的齐次部分，减去其在零转移动量的值，作变量替换 $t=M(u-\theta_l)$，再按 $s_v=|Mv|>0$ 缩放，令 $e=Mv/s_v$。用齐次次数 $-2$ 和 $|S^3|/(2\pi)^4=1/(8\pi^2)$ 得到差值
$$
\begin{aligned}
 &\frac{s_v^2}{8\pi^2\sqrt5}
 M^{\mathsf T}\left(\int_0^\infty \zeta(s_v r)\,r^3 A(r,e)\,dr\right)M\\
 &\quad=\frac{s_v^2}{8\pi^2\sqrt5}
 M^{\mathsf T}\left(H(e)\log(1/s_v)+F(e)\right)M .
\end{aligned}
\tag{30}
$$
事实上，当 $s_v$ 充分小时，$\int_1^\infty \zeta(s_v r)\,dr/r=\log(1/s_v)+c_\zeta$。(29) 中作减法后的积分只在 $r\le1$ 范围内有贡献，故对所有充分小的 $s_v$，在此处均有 $\zeta(s_v r)=1$。因子 $1/\sqrt5$ 来自内动量变换的 Jacobian。球面面积例如可通过径向坐标下的四维 Gauss 积分求得。

合并三个分支，应用 (26)–(27) 和常数项为零的结论，得到
$$
\begin{aligned}
 C(k)&=\frac12\int_{\mathbb T^4}
     (k\cdot\partial_v)^2 R(u,0)\,\frac{d^4u}{(2\pi)^4}
  +\frac{3|Mk|^2}{8\pi^2\sqrt5}
       M^{\mathsf T} F(Mk/|Mk|)M,\\
 L(v)&=\frac{K(v)}{4\pi^2\sqrt5}\log\frac1{|Mv|}
       +C(v)+O\big(|v|^3(1+|\log|v||)\big).
\end{aligned}
\tag{31}
$$
这里 $s_v^2 M^{\mathsf T}H(e)M=2K(v)/3$。这样直接从原算子的三个极点得到了带符号的系数。由每条射线上的展开唯一性，$C$ 与辅助截断无关。将 (23) 用于 $L$ 并比较二次项，得 $C$ 为实对称横向张量。特别地，由 (29)，$C$ 中第二项作用于 $k$ 给出 $|Mk|^2 Gk/(16\pi^2\sqrt5)$。含接触项在内的余项导数积分必须给出其相反数。若只保留三个齐次积分，就会漏掉这一有限纵向抵消。式 (31) 使用了整个 Brillouin 区。

### 有限张量中依赖路径次序的部分 {#sec-ou-apph-native-response-order}

还可进一步限制 (31) 的形式。对振幅 $a$ 定义
$$
 \Omega(k,a)=\tfrac12\sum_{i<j}(k_i a_j-k_j a_i).
$$
存在下文确定的两个实常数 $c_{\rm met},c_{\rm path}$，使得
$$
 a^{\mathsf T} C(k)a=c_{\rm met}\,a^{\mathsf T}K(k)a
                         +c_{\rm path}\,\Omega(k,a)^2 .
 \tag{31a}
$$
附录 A 将 (18) 中五种插入分别以位移中点为基准作分解，由此证明 (31a)。提出路径积分后留下的矩阵具有一种置换对称性，有序路径本身未必具有这一对称性。两个常数都可直接由 (31) 读出。取 $a_\pm=e^2\pm e^3$。在 $k=e^1$ 处，(1) 的度规二次型分别为 $8,4$，$\Omega$ 分别取值 $1,0$。因此
$$
 C_\pm=a_\pm^{\mathsf T}C(e^1)a_\pm,\qquad
 c_{\rm met}=C_-/4,\qquad c_{\rm path}=C_+-2C_- .
$$
这些收敛表达式无须预设有限常数的符号。所有极化上都正比于 (1) 的部分只有度规项。上述两个检验能将它与任何非零的路径贡献区分开。

## 7. 有限环面与光滑外场 {#sec-ou-apph-native-response-torus}

### 7.1 收敛的绕行项表达式 {#sec-ou-apph-native-response-winding}

对动量空间中有紧支撑的函数，置
$$
 \Delta_\tau f=\frac1{\mathcal V}\sum_{q\in\mathcal P_\tau} f(q)
           -\int_{\mathbb R^4} f(q)\frac{d^4q}{(2\pi)^4},
 \qquad
 \mathcal D_\tau(k)=\lim_{R_0\to\infty}
 \Delta_\tau\big[\zeta(|Mq|/R_0)J^0(q,k)\big].
 \tag{32}
$$
因为 $k$ 为周期频率，两极点 $0,-k$ 都不落在这些格点上。对光滑紧支撑的 $f$，沿动量格作周期化后展开 Fourier 级数，得到
$$
 \Delta_\tau f=\sum_{m\in\mathbb Z^4\setminus\{0\}}
 e^{2\pi i m\cdot\tau}\int e^{-i x_m\cdot q}f(q)\frac{d^4q}{(2\pi)^4},
 \qquad x_m=(b_i m_i)_i .
 \tag{33}
$$
事实上，为求 $m$ 处的系数，先在一个倒格原胞上积分，再平移各胞以铺满 $\mathbb R^4$。沿 $x_m/|x_m|$ 方向分部积分六次，使用全体六阶导数及 $\sum_{m\ne0}|x_m|^{-6}<\infty$，可将此和的绝对值之和控制在 $C_b\|\partial^6 f\|_1$ 以内。这就证明了绝对收敛及 Fourier 恒等式。对有奇性的低动量部分始终直接使用 (32) 的差。

在远离两个极点、半径 $R\gtrsim 1+|k|$ 的二进环带上，(24) 光滑局部化后的 $j$ 阶导数以 $C_j R^{-2-j}$ 为界。局部化函数取在内球上为一的光滑截断经尺度变换后的差，其 $j$ 阶导数为 $O(R^{-j})$。由 (33)，每一环带贡献 $O_b(R^{-4})$。求和即得 (32) 收敛，且与逐渐扩大的光滑截断无关。当 $R_0$ 大于 $1+|k|$ 的充分大常数倍时，尾项为 $O_b(R_0^{-4})$。外截断位于相邻两个尺度之间也有同一估计。这样定义可以控制条件收敛的镜像级数可能产生的边界项。

实际上，对周期频率 $k$ 有 $\mathcal D_\tau(k)=O_b((1+|k|)^{-2})$。为看清其中的抵消，记 $\psi(q)=Mq/|Mq|^2$。则 (24) 为固定的对称双线性表达式 $\mathscr J(\psi(q),\psi(q+k))$。当 $|k|$ 很大时，在两个极点周围使用相同的光滑截断，支撑半径为 $|k|/4$，在半径 $|k|/8$ 内为一。将第二块按一个格周期平移到第一块处。两块相加后，被积函数为
$$
 \mathscr J\big(\psi(q),\psi(q+k)+\psi(q-k)\big)
$$
乘以共同的截断。距零点约为 $R$ 时，由 $\psi$ 的奇性和中值定理，第二个自变量以 $C R/|k|^2$ 为界。其正阶导数在阶数为 $j$ 时由 $C_j |k|^{-1-j}\le C_j R^{1-j}/|k|^2$ 控制。因此，计入截断后整个乘积的各阶导数均以 $C_j R^{-j}/|k|^2$ 为界。在单位球上直接求和及积分得 $O_b(|k|^{-2})$，在支撑内更大的二进环带上，由 (33) 得到每一环带的界 $O_b(1/(|k|^2R^2))$。

两球以外、尺度为 $O(|k|)$ 的区域距两个极点都至少为 $|k|$ 的固定正数倍，同样的论证给出 $O_b(|k|^{-4})$。更大的壳层求和后也为同阶。有界 $k$ 只涉及有限种情形。常数可对有限种扭转统一选取。

张量 (24) 实对称，在 $q\mapsto-q-k$ 下不变。变换变量可得 $\mathcal D_{-\tau}(k)=\mathcal D_\tau(k)=\mathcal D_\tau(-k)$。由相同的外区估计，将大尺度光滑截断平移固定距离不改变 (32)。与 $k$ 收缩得到
$$
 J^0(q,k)k=2G\left(\frac q{|Mq|^2}-\frac{q+k}{|M(q+k)|^2}\right).
$$
按 $k$ 平移保持格点集与积分。固定 $k$ 后，利用单极点的齐次次数 $-1$，将平移后截断之差与该极点相乘，在 (33) 中的贡献为 $O_b(R_0^{-3})$。由此直接证明了横向性。这个恒等式并不约束 $\mathcal D_\tau(0)$。

### 7.2 恢复格点求和 {#sec-ou-apph-native-response-sampling}

当 $|hk|\le\epsilon_0$ 且 $\epsilon_0$ 与 $h$ 都充分小时，有
$$
 \Pi_h(k)=h^{-2}L(hk)+\sum_l\mathcal D_{\tau_l}(k)
       +O_b\big(h(1+|k|)^3+h^4\big).
 \tag{34}
$$
对 (25) 中的齐次项，作 $u=\theta_l+hq$ 即得此式，误差为 $O_b(h^4)$。因为每个动量在平均中占 $h^4/\mathcal V$，且 $J^0(hq,hk)=h^{-2}J^0(q,k)$。此时 (32) 中的截断尺度为 $1/h$。选取充分小的 $\epsilon_0$ 即可使用上面的尾项界。

对余项用固定的光滑分解，在各中心附近取 (26) 所用的内区，其余为光滑周期的外区。在外区对角环面上的 Fourier 级数分部积分六次，平均与积分之差为 $O_b(h^6)$。事实上，作差后只有 $m\ne0$ 的 $(m_iN_i)_i$ 频率保留下来，所乘相位的模均为一。再乘 $h^{-2}$ 得 $O_b(h^4)$。内区部分 $R_l$ 经缩放后，在 (32) 中的被积函数为
$$
 h^2 R_l(\theta_l+hq,hk).
$$
在半径为 $H_k=1+|k|$ 的充分大常数倍的球内，其绝对值以 $C(h^2+h/|q|+h/|q+k|)$ 为界。由于 $hH_k$ 有界，两个平移后的格点集具有相同的分离下界，且半径 $R\ge1$ 的球内格点数为 $O_b(R^4)$，故球内的积分与归一化和都为 $O_b(h H_k^3)$。此处分区使用光滑截断。在更大的二进环带上，直至支撑边缘，(26) 给出 $j$ 阶导数界 $C_j h R^{-1-j}$，导数落到分区函数上也成立。由 (33)，每个差项为 $O_b(hR^{-3})$。求和即证 (34)。这里用到了遍及整个动量格的动能逆算子估计，并且保留了每个奇性区的位移。

### 7.3 细化与混叠 {#sec-ou-apph-native-response-tails}

将 (31) 代入 (34)。对固定频率，与 $\mathcal T$ 之差为 $O_b(h(1+|k|)^3(1+|\log h|)+h^4)$，包括 $k=0$。该估计在 $|hk|\le\epsilon_0$ 的范围内同样成立，因为非零周期频率的长度有正下界，故 Taylor 余项中的对数绝对值以 $C_b+|\log h|$ 为界。这类估计中的长度按固定单位计量。在零点严格有 $L(0)=0$。

对两个外场分别记 $\|A\|_{(m)}=\sum_k(1+|k|)^m\sum_i\|A_i(k)\|_B$，其中范数使用 Hermitian 延拓。由分部积分，光滑场的这些范数有限。取 $\epsilon_0<\pi$，则两条外腿都在低频区时只有相反频率有贡献。上述误差求和后至多为 $O_b(h(1+|\log h|))$ 乘以两个四阶范数的乘积。

若其中一条外腿在低频区以外，则该腿在外区的 Fourier 系数绝对值之和至多为 $C h^4\|A\|_{(4)}$。由第 4.2 节一致的 $O_b(h^{-2})$ 混叠界，得到 $O_b(h^2)$ 乘以同一个范数乘积，即使直接在分支间转移的频率也包括在内。当 $|k|>\epsilon_0/h$ 时，(5) 中的张量由 $C_b(1+|k|)^2(1+\log(2+|k|))$ 控制。除以 $(1+|k|)^8$，得到这对范数下的尾项界 $O_b(h^6(1+|\log h|))$。这些估计保证了逐项使用 (17) 的合法性，证明了 (5) 及所述光滑场族上的一致性。它们没有给出对任意随截断尺度移动的外动量的一致逼近。

$\log(1/(h\mu))$ 的系数在所有细化中相同。固定剩余类和自旋符号后，分离此项即可得到收敛的有限部分。对一般序列，(4)–(5) 分别给出各个有限部分，并不要求它们相同。

若目标周期不可公度，取 $N_i=\lfloor b_i/h\rfloor$，使用实际周期 $b_i(h)=h N_i$，通过因子为 $b_i/b_i(h)$ 的对角映射拉回各场，并计入该映射对余向量的作用。在正周期的紧子集上，前述各分离及求和估计一致成立。为在固定 Fourier 标号 $m$ 下比较绕行项，令 $D_b=\operatorname{diag}(2\pi/b_i)$，改用标号坐标。由截断无关性和 (32) 中的变量变换因子，
$$
 \mathcal D_\tau(D_b m)
 =\frac1{\mathcal V}\lim_{R_0\to\infty}
  \left(\sum_{p\in\mathbb Z^4+\tau}-\int_{\mathbb R^4}d^4p\right)
       \zeta(|p|/R_0)J^0(D_b p,D_b m).
$$
此时极点固定在 $0,-m$。对一个周期求一次导数后，第 7.1 节的各项估计仍成立，标号坐标中以 $|m|$ 代替 $|k|$。事实上，(24) 在两个固定矩阵之间由 $t/|t|^2$ 及 $(t+w)/|t+w|^2$ 各分量的乘积组成。自变量 $MD_b p$ 和 $MD_b(p+m)$ 的周期导数都由自身长度的常数倍控制。函数 $p\mapsto\psi(D_b p)$ 及其周期导数均为 $-1$ 次齐次的奇函数。因此两个极点配对后的估计依然成立，在各环带上再对标号坐标求至多六次导数时也一样。内区紧集上的积分可用可积的极点界在积分号下求导，平移后的求和格点则避开两个极点。由 (33)，各二进尺度差项及其导数的级数均关于周期一致收敛。故固定扭转时，周期导数的界为 $O_b((1+|m|)^{-2})$。

拉回后光滑 Fourier 估计仍成立。体积和余向量变换因子的误差为 $O(h)$。对非零标号，因 $|MD_b m|$ 与 $|m|$ 可比，含动量的对数自变量只产生 $O(h)$ 的相对变化。由 (1) 和 (31)，无限体积各项包括发散项的改变量均由 $C_b h(1+|m|)^2(1+|\log h|+\log(2+|m|))$ 控制。绕行项的估计也涵盖零标号。按上文求和，即得以目标周期和实际剩余类表示的费米子响应 (5) 及其误差界。

### 7.4 用和乐分辨不同的剩余类 {#sec-ou-apph-native-response-holonomy}

在 $k=0$ 处，由 (20)，式 (21) 化为 $-\frac12\partial_{u_j}\partial_{u_i}\log\det D_0(u)$ 的平均乘以 $h^{-2}$。可以直接用和乐解释这一结果。取两两交换的常值生成元 $A_i\in\mathfrak u$，记它们在各内部公共特征线上的特征值为 $a^\lambda=(a_i^\lambda)_i$，按重数计。对定理所取的绕回符号，有精确公式
$$
 \frac{\mathcal W_h(U[A],n_*)}{\mathcal W_h(I,n_*)}
   =\prod_{u\in\mathcal U_h}\prod_{\lambda=1}^{16}
       \frac{d_0(u+h a^\lambda)^2}{d_0(u)^2},
 \qquad d_0(u)^2=2+2b(u)/\rho(u).
 \tag{34a}
$$
事实上，每条特征线使四个动量分量一同平移，第五步在平移后的自变量上闭合。所有面元及边偏差均为零。路径 (12) 为常值，且动能映射交织 $J$，故由第 3.2 节的极分解论证，只要平移后的各矩阵可逆，真空振幅就为正。每条特征线在每个动量上的两个 Weyl 奇异值均为 $d_0$。在零点处提取结果为零。因此由 (4)，比值为零当且仅当存在 $\lambda,l$，使每个 $i$ 同时满足 $e^{i b_i a_i^\lambda}=e^{-2\pi i\tau_{l,i}}$。每次命中中心都增加两个零列和两个零行。将任一 $a_i^\lambda$ 平移 $2\pi/b_i$，只会改变这条特征线上的动量标号。这种周期性并不使任何非零常势成为无穷小周期梯度。

由于 $\det D_0=d_0^4$，在零附近对 (34a) 的负对数求导即得上述平均。双插入迹与 (2) 对任意常值极化，包括破缺及不交换的方向，都给出同一个时空张量。这些场在更高阶上不一定平坦。

固定 $b_1$，取 $\omega=(1/2,0,0,0)$，让其余三个周期以 $b_1$ 的相同整数倍趋向无穷。对 (4) 中任一扭转，完整张量满足
$$
 \lim_{b_2,b_3,b_4\to\infty}\mathcal D_\tau(0)
 =-\frac{e_1 e_1^{\mathsf T}}{\pi^2\sqrt5\,g_{11}^2 b_1^2}
   \sum_{m\in\mathbb Z\setminus\{0\}}\frac{e^{2\pi i m\tau_1}}{m^2}.
 \tag{35}
$$
为证明此极限，先保留光滑截断。第一动量坐标与零保持正距离，其余三维的和因而按通常的求积收敛到积分。由于 $|x_m|\ge b_1|m|$，(33) 中的高频壳层界在这里一致成立。余下的差只在第一坐标上离散，记 $Q_g=|Mq|^2$。由 (24)，在零点以外有 $J^0(q,0)=-\partial_q\partial_q^{\mathsf T}\log Q_g$。采用逼近式
$$
\begin{aligned}
 J^0_\epsilon(q,0)
 &=\int_\epsilon^\infty\partial_q\partial_q^{\mathsf T}e^{-t Q_g}\,\frac{dt}t\\
 &= e^{-\epsilon Q_g}
       \left[4(Gq)(Gq)^{\mathsf T}(1+\epsilon Q_g)/Q_g^2-2G/Q_g\right].
\end{aligned}
$$
当 $\epsilon\downarrow0$ 时，此式在零点以外逐点收敛。其绝对值由 $C/|q|^2$ 控制，在半径 $R$ 的任一环带上，导数以 $C_j R^{-2-j}$ 为界，该界对 $\epsilon$ 一致，因为任意多项式与衰减的 Gauss 函数之积均有界。因此紧集上的部分由控制收敛得到极限，外部各壳层的差由 (33) 的一维版本一致可和。

对 $\epsilon>0$，作 Fourier 展开前，求和时第一坐标有隙，且在 $t$ 上取绝对值积分后有可积上界 $C e^{-\epsilon Q_g/2}/Q_g$，故绝对积分收敛。固定 $t$ 时，Gauss 函数及其各阶导数快速衰减，在第一坐标上作 Fourier 展开，留下非零镜像 $x=m b_1 e_1$。配方给出 Gauss 变换 $(4\pi t)^{-2}e^{-x^{\mathsf T}g x/(4t)}/\sqrt5$。两次求导使变换乘以 $-xx^{\mathsf T}$。因此每个镜像积分至 $t=0$，在乘上扭转相位前给出
$$
 -\frac{xx^{\mathsf T}}{16\pi^2\sqrt5}
 \int_0^\infty e^{-x^{\mathsf T}g x/(4t)}\,\frac{dt}{t^3}
 =-\frac{xx^{\mathsf T}}{\pi^2\sqrt5\,(x^{\mathsf T}g x)^2}.
$$
这里作代换 $x^{\mathsf T}g x/(4t)$，并用 $\int_0^\infty u e^{-u}du=1$。这些界对非零镜像绝对可和，故 (35) 中的交换次序及取极限都合法。

对相应多项式的 Fourier 系数分部积分两次可知，该级数在 $[0,1]$ 上等于 $2\pi^2(\tau_1^2-\tau_1+1/6)$。在 $N_1=0\bmod5$ 时，三个分支的第一扭转分量均为 $1/2$，三个多项式值之和为 $-1/4$。在 $N_1=2\bmod5$ 时，扭转分量为 $1/2,1/10,9/10$，和为 $7/100$。由已证极限和扭转选择的有限性，在充分大而**固定有限**的整数长宽比下，两个求和张量在 $11$ 分量上异号，与 $g$ 收缩后也异号。此时两种细化都存在。这证明了零动量及剩余类效应可以是非零的实数，迹可取两种符号。它不指定每个特征值的符号。对于任意盒子，(32) 也适用于绕行项为零或彼此相等的情形，无须除以这些值。

## 8. 几何与可减除项的范围 {#sec-ou-apph-native-response-geometry}

### 8.1 哪些项是局域的？ {#sec-ou-apph-native-response-local}

对线性无关的实余向量 $k,a$，写 $F_{ij}=k_i a_j-k_j a_i$，按反对称性延拓。在 Fourier 旋度中，相反频率处的两个因子 $i,-i$ 相乘得一。对 $B$ 范数为一的生成元，对数项的二次型正比于
$$
 a^{\mathsf T}K(k)a
 =|Mk|^2|Ma|^2-((Mk)^{\mathsf T}Ma)^2
 =F^{\mathsf T}(\Lambda^2G)F
 =\sum_{i<j}F_{ij}^2+\sum_j\Big(\sum_i F_{ij}\Big)^2 .
 \tag{36}
$$
二形式矩阵使用 $i<j$ 的分量及相应的子式。中间等号是 Gram 行列式恒等式，最后一个等号来自 $G=I+ss^{\mathsf T}$。向量相关时等式依然成立，再由极化和 (2) 即可推广。对 $k\ne0$，当且仅当每个分量都是梯度时取零。将实部和虚部的二次型相加得到 Fourier 系数的 Hermitian 范数平方。特别地，正的对数系数控制全部横向分量，每个生成元上的秩为三。对每个固定的非零频率，$h\downarrow0$ 时它支配该频率处的有界项。在光滑实方向上，领头对数项恰在闭的线性化联络上消失，其中包括任意常势。纯列向量变分也不给出这一项。在零频率处，由 (34) 知 (32) 给出的响应误差为 $O_b(h)$。这里不主张这些模式上存在正的逆算子。

在位置空间令 $F_{ij}=\partial_i A_j-\partial_j A_i$。二次 Taylor 系数 $[t^2]\Gamma_h(tA,n_*)$ 中 $\log(1/(h\mu))$ 的系数为
$$
 \frac{1}{16\pi^2}\int dV_g
       \sum_{i,j,r,s=1}^4 G_{ir}G_{js}\,B(F_{ij},F_{rs}).
 \tag{36a}
$$
事实上，两个旋度的乘积积分使相反频率配对，并给出因子 $\mathcal V/\sqrt5$。有序指标之和是 (36) 中独立平面收缩的两倍，因为对第二对指标反对称化就得到子式，而第一对指标的两种次序给出相同的值。由 (5) 的二阶导数转成 Taylor 系数时还要再乘以二分之一。

$K(k)\log(|Mk|/\mu)$ 是非局域项。将其限制在某个非零频率的各个倍数上，对横向极化得到平方乘以对数的增长，任何多项式都无法给出这种行为。随频率衰减的有限体积差项若非恒零，也不可能是常系数局域微分算子的符号。将假设存在的多项式限制到每条整数频率的倍数上即可看出，直线也经过零点。(35) 中零点的值已经依赖整个环面。这两项都无法通过调节局域刚度来改变。

这里任一实对称横向二次多项式 $C_{ab}(k)=T_{abij}k_i k_j$ 均能写成场强的局域二次型，其中 $T$ 在每对指标内对称，重复指标求和。事实上，极化横向性得到 $T_{abij}+T_{aibj}+T_{ajbi}=0$。记 $Q_C=a^{\mathsf T}C(k)a$。将此关系的第一个位置与 $a$ 收缩，其余三个位置分别与 $a,k,k$ 收缩，得 $T_{abij}a_a k_b a_i k_j=-Q_C/2$。由两对指标内的对称性，交换 $a,k$ 不改变这个混合收缩，所以 $k^{\mathsf T}C(a)k=Q_C$。展开即得
$$
 Q_C=\tfrac13 T_{abij} F_{ia}F_{jb}.
 \tag{37}
$$
因此 (31) 用同一套单位确定了全部有限局域项，包括混合矩阵元。给定 (3) 和 (5) 中所写的对数后，这个有限项已固定。改变 $\mu$ 使拆开的两个对数发生相反的平移。有限匹配约定可以在给出的响应与局域减除项之间移动一个横向局域多项式。它不能改变原式 (3)、发散系数、非局域对数或绕行差项。在指定分拆下，$C$ 的系数由 (31) 和 (31a) 给出。

为辨清宇称，注意在 (14) 完成相位计算后所用的动力学迹中没有未配对的手征插入。用 (8) 中的 $\chi H$ 及符号函数中的 $H^2=(\chi H)^\dagger(\chi H)$ 展开自旋因子，可见只含普通 Clifford 乘积。事实上 $D_{\rm ov}=1+(\chi H)(H^2)^{-1/2}$，自由的 $H^2$ 的预解式在自旋空间中为标量。对该式求导仍只留下这些乘积。利用迹的循环性及反交换关系，全迹化为成对收缩，奇数个因子的迹由 $\chi$ 共轭得零。没有自旋赝标量或虚的手征项留下。动量的一次奇项已由 (27) 单独排除。(5) 中保留的各项在 $k\mapsto-k$ 下为偶。(A6) 中更小一阶的项在该反演下为奇。

对数项在度规标架中宇称为偶。绕行项依赖于环面及扭转，并随两者一同变换。固定的有序正则化不必在单个坐标反射下不变。指定度规余向量坐标中的正交反射 $O$，有限多项式的偶、奇部分分别为
$$
 \tfrac12\big[C(k)\ \pm\ L^{\mathsf T} C(Lk)L\big],
 \qquad L=M^{-1}OM .
$$
例如，交换坐标轴 $1,2$ 是一个度规反射。它保持 $\Omega$ 中其余五个定向分量之和，使 $F_{12}$ 反号，故 $\Omega$ 变为 $\Omega-F_{12}$。因此奇部在 $a$ 上取值 $c_{\rm path}F_{12}(2\Omega-F_{12})/2$。对于 $k=e^1,\ a=e^2+e^3$，该值为 $c_{\rm path}/2$。这样，(31) 给出了检验正则化所致反射不对称贡献的显式方法，它与手征相位无关。这一项对所有极化都为零当且仅当 $c_{\rm path}=0$。绕行项要作同样的拉回比较，须一并变换周期格和扭转，或采用保持两者的反射。

即使固定了场强二次型的形式，仍有另一种歧义。假设场强上的两个常系数**对称双线性型**对每个 $k$ 和每种极化，包括内部方向的混合极化，给出相同的 Hessian。极化之后，每个内部块上的差 $D'$ 满足 $D'(u\wedge v,u\wedge z)=0$。再对 $u$ 极化，得到 $D'(u\wedge v,w\wedge z)$ 的第一与第三个变量之间的反对称性。连同两对变量内部的反对称性，这些对换生成所有置换。故此差完全交替，是下式的常数倍
$$
 \frac{F\wedge F'}{dx^1\wedge dx^2\wedge dx^3\wedge dx^4}
 \tag{38}
$$
由两对变量交换的对称性，内部系数为对称矩阵。反之，对共用的 $k$，(38) 为零。即使允许复系数，所考察的二次泛函也无法确定这一宇称为奇的密度。这个结论要求完整的共同波协向量检验、常系数及上述对称性。它既不确定全局拓扑角，也不对非局域核或仅在某一选定方向上不可见的项作分类。

### 8.2 共用一套实坐标 {#sec-ou-apph-native-response-coordinates}

在 [7, §10.2]、[5, 附录 C] 的平直 Regge 几何中，由 $j$ 个不同坐标步组成的链边长平方为 $h^2(j-j^2/5)$。单步和双步给出 (1) 中的切空间矩阵 $g$。物理位置为 $y=Ex$，动量与一形式按 $E^{-\mathsf T}=M$ 变换，且 $\det E=1/\sqrt5$。这同时给出 (10) 的对偶收缩与 (30) 中圈积分的 Jacobian。采用同一体积元，(36) 就是普通欧氏场强二次型。

在四维，对余度规作整体正缩放并不改变二形式的度规密度。反过来，在使 $G=I$ 的坐标中，旋转对角化另一个正定余度规。若在每个坐标二平面上都只差同一个比例，任意两个不同特征方向的特征值之积就必须相同，故全部特征值相等。于是诱导对数项及无限体积的非局域对数形状因子都采用 Weyl 场和平直 Regge 格点共有的几何。这并未给任意有限正则化项或完整相互作用理论指定度规。

一般地，$y=Lx$ 把 $k,a$ 变到 $L^{-\mathsf T}k,L^{-\mathsf T}a$，把 $G$ 变到 $LGL^{\mathsf T}$，把 $g$ 变到 $L^{-\mathsf T}g L^{-1}$，并将 $d^4x$ 写成 $|\det L|^{-1}d^4y$。与余向量配对的流按向量变换，若写成密度还要计入 Jacobian。守恒流满足 $k^{\mathsf T}j=0$。直接相乘可知，在这个商空间的对偶上，$g j/|Mk|^2$ 表示 $K(k)$ 的逆作用。零动量及破缺纵向零方向上无须求逆。局部比较允许共用任意一个实可逆 $L$，可将比较拉回 (1)。环面的周期格随坐标一同变换。

由 (10)，每个分支的每个内部槽位上 Weyl 主符号的行列式为 $z_l^2|Mk|^2$。因此即使混合全部 $48$ 个块，常值可逆的复行列归一化也保持动量因子 $|Mk|^{96}$。除去共同的 Fourier 因子后，实化所得行列式是原行列式模的平方，因为实矩阵再复化便分成原映射及其共轭。因此即使对加倍后的变量作可逆实变换，也保持相应的动量因子 $|Mk|^{192}$，至多差一个常数。取正根并极化仍得到同一余度规，至多差整体尺度。改变定向时，手征约定也同时变化。

对规范势，令 $U$ 为内部生成元空间。若常值可逆场映射对每个 $k$ 保持 $k\otimes U$，则它必为 $I\otimes B_0$。先检验 $e^i$，再检验 $e^i+e^j$，就能把各轴的内部映射等同起来。两个内部空间同构的描述之间同样成立。将任意方向的大倍数按倒格单位取整，可知周期频率方向稠密，故只检验这些方向已足够。若在场强上工作，保持所有 $k\wedge(\cdot)$ 空间，则取 $e^i,e^j$ 对应空间的交集就能固定各个 $ij$ 分量。对不同指标检验 $(e^i+e^j)\wedge e^l$，可将所有分量上的映射等同起来。

[5, §2.1] 对应于 (16) 中的混合轨道，还给出了更强的检验。在连续情形，轨道振幅为 $(-ik\otimes\lambda,\mathcal B\lambda)$。若作用于势与列切向量的常值可逆分块映射诱导相应的规范轨道，将 $k,-k$ 的势输出相加即知，从切向量到势的块必为零。因为它在 $\operatorname{im}\mathcal B$ 上的像对所有 $k$ 都必须落在 $k\otimes U'$ 中，而这些空间的交集为零。这里 $U'$ 为目标内部空间。作差后由前一检验，势块为 $I\otimes B_0$，故新参数为 $B_0\lambda$。比较相反频率下的切向量输出，得从势到切向量的块为零，余下的切向量块 $E_0$ 满足 $E_0\mathcal B=\mathcal B' B_0$。所以未破缺生成元仍映到未破缺生成元。特别地，允许的常值场或耦合归一化在固定非零检验方向上只给内部内积乘以一个正数。对不同动量分别选取横向标架之间的对应关系并不能定义这样的局域映射。

### 8.3 实际的玻色项 {#sec-ou-apph-native-response-bare}

裸作用量用 $\nu=\alpha$，相对于 $d\lambda$ 的负对数密度用 $\nu=p$。令
$$
 \kappa_G^{(\nu)}=\nu L_0^2/(C_0 a_0^2),\qquad
 \kappa_H^{(\nu)}=\nu L_0^2/(C_0 d^2).
$$
以 $w_{ij}>0$ 加权某个面元因子的负对数，会改变相应的作用量刚度。若只给密度乘以与场无关的常数，则归一化时即相消。原来的权重为 $w_{ij}=1$。这里只比较扩大后的标量族，并不由此推断改变幂次后仍有反射正性。对原概率律的全部反射面，已证保证范围 $p\ge63$ 给出 $\kappa_G^{(p)}\ge63 L_0^2/(C_0 a_0^2)$，在 $p=63$ 处取等。等价地，固定 $\alpha$ 时所述保证范围为 $\beta\ge63/\alpha$，固定 $\beta$ 时为 $\kappa_G^{(\alpha)}\ge63 L_0^2/(\beta C_0 a_0^2)$。这里的裸参数均有限且为正。

在真空处两个精确的二次 Taylor 系数为
$$
\begin{aligned}
 [t^2]S_{G,h}^{(\nu)}
 &=\tfrac12\kappa_G^{(\nu)}h^4\sum_{x,i<j}w_{ij}
   \|\Delta_i A_j^h-\Delta_j A_i^h\|_B^2,\\
 [t^2]S_{H,h}^{(\nu)}
 &=\frac{\kappa_H^{(\nu)}}{2h^2}h^4\sum_{x,i}
    \|\Delta_i\xi+\mathcal B A_i^h\|^2 .
\end{aligned}
\tag{39}
$$
事实上，$-\log w_\nu(t)=\nu t^2/(2C_0)+O(t^3)$，径向一阶导数在零处为零，径向二阶导数与一阶导数除以半径有相同的极限。因此将两式乘以二就得到真正的 Hessian。方格与边上两个差的一阶变分分别为离散旋度乘 $ih^2$ 和边向量乘 $-h$。第一项去掉 $ih^2$ 后是光滑旋度的方格平均，第二项中的向量为 $R_i=\partial_i\xi+\mathcal B A_i$ 的线段平均。因此第一行趋于以线性化 $F=dA$ 作场强的坐标积分。

由 [5, (A7)]，第二行的领头项是在 $\int\sum_i\|R_i\|^2d^4x$ 前乘以 $\kappa_H^{(\nu)}/(2h^2)$，有限修正是在 $\int\sum_i\|\partial_i R_i\|^2d^4x$ 前乘以 $-\kappa_H^{(\nu)}/24$。也可将线段平均的 sinc 因子平方得到 $1-h^2 k_i^2/12+O(h^4 k_i^4)$，并按第 7.3 节控制光滑 Fourier 尾项。对发散的边项，取极限之前须使用实际周期。

当 $\xi=0$ 且势未破缺时，边项的这两部分都为零。对齐后的破缺块中，由第 3.4 节，采用链路变量时，单位坐标体积内边项的 Hessian 相对于 $B$ 的特征值为 $\kappa_H^{(\nu)}/h^2$ 乘以 $1/8,1/8,1/5$。在非零的纵向振幅上这些值仍为正。在零动量处，面元的导数二次型在所有常势上都为零。

归一化玻色密度的负对数为 $\beta S+\log Z_p$。若再乘以真空因子，则在相差一个与场无关的常数的意义下，负对数中增加 (3)，(3) 前没有 $\beta$。若换成裸作用量的单位，贡献应为 $\Gamma_h/\beta$。对单个未经重标度的内部方向 $X$，每一平面的裸 Hessian 在链坐标单位下为 $\kappa_G^{(\alpha)}w_{ij}B(X,X)$，即该归一化下相应的逆耦合平方。若把耦合常数置于 $A$ 内的生成元前，则在 (2) 中出现该常数的平方。以度规单位计量、在负对数密度中读出的诱导逆耦合平方的发散部分为 $B(X,X)\log(1/(h\mu))/(4\pi^2)$。按独立平面计算的 Taylor 系数为其一半。若费米子真空振幅为零，用任何 $Z_p$ 都无法使它非零，以上也没有计算耦合体系的配分函数。

### 8.4 可表示性与抵消项的符号 {#sec-ou-apph-native-response-matching}

现在可以将 [5, §§2–3] 的裸作用量比较用于上面算出的量子响应。在提出 $d^4x$ 及 $B$ 的 Hessian 中记
$$
 \lambda_h=\frac{\log(1/(h\mu))}{4\pi^2\sqrt5}.
$$
当 $h\mu<1$ 时，场强上的局域发散项为 $+\lambda_h\Lambda^2 G$。由 $G$ 的子式，其对角元为 $3\lambda_h$，对互异指标的定向分量 $ij,il$，矩阵元为 $+\lambda_h$。该代表元上指标互不相交的分量之间矩阵元为零。(38) 只能改变指标互不相交的矩阵元。取 $k=e^1$，两极化 $e^2,e^3$ 的混合 Hessian 为 $\lambda_h$，而任何对角的平面二次型都给出零。将此 $k$ 乘以常数成为周期频率后，比较只多出频率平方因子。即使格距有限，(39) 中相应的垂直方向链路平均及其旋度也无法产生这一混合项。小振幅时这些光滑检验场严格位于正密度域内。选用未破缺生成元即可排除所有边项。(2)、(16) 和 (36) 给出整个李代数以及物理场空间上的结论。

因此，调节六个标量系数无法表示诱导发散项，即使允许取两组正系数之差也一样。有限张量 (31) 的矩阵元是固定的，无法消去像 $\lambda_h$ 一样增长的混合项。

在负对数密度中精确抵消 $-\log\mathcal W_h$ 的局域发散，需要取该发散张量的**负值**，另可计入不可见项和有限匹配约定。单独看这个抵消项，它在每个非零可分解场强上均为负。即使只要求对角改变量 $-3\lambda_h$，也终会用尽固定的有限正刚度。即便允许初始对角刚度随细化增大，或让增量取任一符号，仍然缺少混合项。对于 $\log\mathcal W_h$ 本身，两个符号都要反转。在 $h\mu=1$ 时，由分拆约定，单列的局域对数为零。这不能抵消固定 $\mu$ 下的紫外发散系数。

对已提出共同内部二次型 (2) 的实局域张量，在全部共用同一波余向量的检验上能用正平面系数匹配，当且仅当模去 (38) 后为对角形式，且所有对角元均为正。变更内部归一化时，各平面须用同一变换。若考虑增量，则检查改变后的总系数是否为正。该判据直接来自 (38) 的证明及各个平面上的检验。对实际发散项，仅一个共享指标的矩阵元就已使判据失败。

这一误差可以定量表示。任取 $i<j$，令 $k=e^i-e^j$，两极化为 $a_+=s$ 和 $a_-=2(e^i+e^j)-s$。两个极化的坐标旋度平方逐平面相同，在 $ij$ 平面取四，在四个邻接平面取一，在互补平面取零。(36) 的取值分别为 $40,8$。若 $T$ 为六个正权重之和，$r,l$ 为互补指标，则共同的面元二次型取值为 $D_{ij}=T+3w_{ij}-w_{rl}$。

于是，在所有非零可分解场强上，面元二次型与度规二次型之比的最大值至少为最小值的五倍。将检验限制到标准正交向量对，由紧性知极值存在。对于周期波，由第 8.2 节的频率方向稠密性可知，这两个极值分别给出上确界和下确界。由极值所满足的两个界 $D_{ij}/8,D_{ij}/40$ 可知，等号迫使所有 $D_{ij}$ 相等。先比较互补对，再比较所有对，就得到全部权重相等。反过来，等权重时恰好达到五倍，因为 (36) 除以 $|F|^2$ 后，随 $s$ 到波平面的投影长度平方从零变到四，所得值从一变到五。这就是 [5, (4), (6)–(8)] 的锐界。若两个极值为 $m_*,M_*$，使两端点误差平衡，得最优重标度因子为 $2/(m_*+M_*)$，最坏相对误差为 $(M_*-m_*)/(M_*+m_*)\ge2/3$。即使允许归一化后的对角形式序列，也不能在所有波上收敛到所需的非零张量。

事实上，无论有限常数取何值，(31a) 都能确定与这一标量族的交集。在 (5) 的局域部分令 $d_1=\lambda_h+c_{\rm met}$，$d_2=c_{\rm path}$。场强的 $12,13$ 与 $12,23$ 两个矩阵元为 $d_1+d_2/4$ 和 $-d_1+d_2/4$。即使模去 (38)，任何对角表示也要求二者均为零，故必有 $d_1=d_2=0$。在这一特殊情形下，所需增量为零，严格正的对角二次型本身不能表示它。去掉 $\lambda_h$，同一检验也适用于单独的有限多项式。因此，判定发散部分并不依赖有限多项式中是否存在尚未确定的抵消。

**有限局域项的几何。** 对含这两个系数的完整局域表达式，还可给出精确判据。置
$$
 \mathscr A_{ij}=\tfrac12\operatorname{sgn}(j-i),\qquad
 R_*=M^{-\mathsf T}\mathscr A M^{-1},\qquad w=Mk,\quad u=Ma .
$$
则 $\Omega(k,a)=w^{\mathsf T}R_* u$。当 $w\ne0$ 时，在 $u\perp w$ 上相对于 (36) 的三个特征值为
$$
 d_1,\quad d_1,\quad d_1+d_2 |R_*^{\mathsf T}w|^2/|w|^2 .
 \tag{40}
$$
事实上，第二个二次型是与 $R_*^{\mathsf T}w\perp w$ 配对所得值的平方。第三个特征值中所乘因子的准确范围为
$$
 \frac{|R_*^{\mathsf T}w|^2}{|w|^2}\in
 [\sigma_-,\sigma_+],\qquad
 \sigma_\pm=\tfrac14\pm\tfrac1{2\sqrt5}.
$$
为此，直接展开得 $\mathscr A s=(3,1,-1,-3)^{\mathsf T}/2$ 及 $\det\mathscr A=1/16$。因而
$$
 \|R_*\|_{\rm HS}^2
 =\operatorname{tr}(\mathscr A^{\mathsf T}g\mathscr A g)
 =3-\tfrac25|\mathscr A s|^2=1,\qquad
 \det R_*=(\det\mathscr A)/5=1/80.
$$
取标准正交坐标，使实反对称矩阵 $R_*$ 分为两个反对称块，右上角矩阵元分别为 $r_1,r_2$。取 $-R_*^2$ 的一个单位特征向量及其经 $R_*$ 作用后的归一化向量，即得第一个平面，其正交补也不变。因此 $r_1^2+r_2^2=1/2$，$r_1^2r_2^2=1/80$，解出这两个平方数恰为 $\sigma_\pm$。上述比值以 $w$ 在两个平面上的投影长度平方为权，取两者的加权平均。每个端点恰在相应平面上取到。对实波，局域二次型在每个方向的横向空间上都正定，当且仅当 $d_1>0$ 且 $d_1+d_2\sigma_\pm>0$ 同时成立。三个严格不等号都改为非严格不等号，即得半正定判据，零特征空间由 (40) 读出。因 $\lambda_h\to+\infty$，当 $h$ 充分小时，完整局域部分在这些空间上严格为正。

即使允许任意正定余度规，这个局域表达式在每个波上都等于某个度规二次型的同一非零常数倍，当且仅当 $d_2=0,\ d_1\ne0$。事实上，刚才得到的两个平面内的独立旋转保持该表达式。由第 8.2 节的度规唯一性论证，实现这一表达式的余度规在这些旋转下至多相差一个尺度因子，而旋转保持行列式，故余度规不变。因此它在各平面上必为标量，交叉块为零。在这组坐标中，其场强矩阵为对角形。此处用 $F$ 表示这组坐标中的 $w\wedge u$，则 $r_1 F_{12}+r_2 F_{34}$ 的平方有混合矩阵元 $r_1 r_2\ne0$，而 $13,24$ 元为零。由 (38)，若交替差能改变前一个矩阵元，则也必改变后一个。因此 $d_2=0$。充分性由 (36) 直接得到。当 $h\mu<1$ 时，对数发散项以正系数通过度规检验。以上比较使用有限项的收敛表达式，未判定 $c_{\rm path}$ 的符号或是否为零。

零权重使一个非零的平面检验取零，负权重则使其取负值。无穷刚度约束、奇异映射和去掉带电生成元均不在比较范围内。对单个模式，场强为零或二次型偶然相等都不能检验张量恒等式。需要混合平面项是关于二次局域响应的结论。这里并未构造替代作用量或重整化群流。

## 9. 与文献的关系及物理范围 {#sec-ou-apph-native-response-scope}

Kikukawa 与 Yamada [8] 利用 Wilson 算子的展开及逆平方根积分，对重叠算子展开到两次规范场插入。Ishibashi、Kikukawa、Noguchi 与 Yamada [9, §§2, 4, 图 4] 分析了真空极化的双顶点项及接触项。他们的四轴 Wilson 窗口 $-2r<M_0<0$ 只有一个自由极点，且第 4 节对连续极限的结构使用了旋转对称性假设。Adams 与 Lee [10, §2(iii)] 要求外动量为零时分母在原点以外非零。他们第 6 节讨论的朴素费米子和交错费米子情形，要求对称性将积分化为味重数乘以边长减半的动量区上的积分。这里沿一个坐标平移 $\pi$ 会将原点移出零点集，平移 $(2\pi/5)s$ 则会将 $\theta_1$ 移出零点集。因此，按半周期平移复制的标准做法以及按三个极点的位移将它们循环等同的做法都不成立。这里直接分开处理三个区域。

Liu [11, §§2, 3.1, 6, 7.1, 附录 A、B、D、E] 研究有限体积上四轴、质量参数为一、使用 Craig 测度的重叠算子与重构的连续行列式之间的匹配，其中的有限振幅定理要求连续逆算子有共同上界（TeX 标签 `thm:finite`）。这里借鉴了实场上有序迹的共轭、Weyl 模的四分之一对数迹、预解式顶点、无限体积减法及有限体积差的 Fourier 估计。本章的 (12)–(14) 检验另一种相位，(18)–(21) 保留有序路径，(25)–(34) 分别处理三个有偏移的动量格。计算没有预设超立方平均或连续相位的对应关系。

[12] 所述自由质量窗口和高阶模板修改没有计算 (17)。[3] 的流估计针对截面，[5] 的主部比较针对裸符号。这里与已有结果的比较以所引条件和段落为限，不作优先权声明。

这是一项书面的二次响应计算。它没有给出形式化内核验证，没有使用磁场惯性指数输入，也没有把轻场识别为双自旋镜像墙。它不证明耦合费米子测度的正性或相互作用连续极限的存在，也不预测重整化群轨迹。给定的经典 RH 将非平凡 zeta 零点定位在 $\operatorname{Re}\rho=1/2$ 上。零点的计数、隔离及估计各需相应的输入。此证明没有使用 RH 或算术校准。

按 [1, §3] 与 [13, §15.1] 从单一主联络和共同作用量出发且不允许事后拟合的标准，目前仍为 **4/4 MODEL, 0/4 first principles**。以下四项要求仍待满足。

1. 从同一作用量推出规范耦合、重阈值、绝对质量单位、Higgs 势及质量和 $v/M_P\sim10^{-17}$，包括连续匹配、高圈修正及 Planck 尺度的引力修正。
2. 选出恰好三代相互作用的手征费米子，使镜像退耦，得到严格局域、规范不变且连续极限无倍增子的四维相互作用手征测度。
3. 在同一真空中得到可迁移的 Yukawa 矩阵、CKM 与 PMNS 混合、CP 规律及包含重扇区反馈的中微子质量算子。判定 $qqq\ell/M_P^2$ 等六维算子的紫外系数是否逐阶为零，并预测质子寿命。
4. 由亏角和共同钟负载推出四维 Lorentz 号差下无质量螺旋度 $\pm2$ 的微分同胚协变传播及 Newton 归一化。在不预设宇宙视界的条件下推出正的 $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$，并控制电弱势和截断敏感性。

## 附录 A. 有序路径与有限多项式 {#sec-ou-apph-native-response-appendix-order}

### A.1 原有顶点的分解 {#sec-ou-apph-native-response-appendix-marks}

置 $d_j=e_j$（$j\le4$），$d_5=-s$，$Z a=(d_j^{\mathsf T}a)_{j=1}^5$ 以及 $C_j=\chi(\gamma(Ed_j)-I)/2$。本段 $Z$ 为五行矩阵，下文 $v_i$ 表示外动量的分量。在 (18) 的每个标量线积分中提出总位移中点处的相位，对波振幅 $a$ 所余的五个系数为
$$
\begin{aligned}
 (B_v a)_i&=\operatorname{sinc}(v_i/2)a_i\qquad(i\le4),\\
 (B_v a)_5&=-\sum_{i=1}^4 e^{iv^{\mathsf T}r_i}
                \operatorname{sinc}(v_i/2)a_i,\qquad
 r_i=\tfrac12\left(\sum_{j<i}e_j-\sum_{i<j\le4}e_j\right).
\end{aligned}
\tag{A1}
$$
事实上，$-e_i$ 方向的线段起于 $-\sum_{i<j\le4} e_j$，其中点相对 $-s/2$ 的位移为 $r_i$。反向使以同一中点为基准的一形式积分变号。取内部迹后，同一路径上二重积分的两种次序恰好填满两个区间的乘积。因此，同一路径上两个插入的系数相乘，并带有因子 $i^2$。

更确切地说，作此分解后，(19) 中第 $j$ 跳的单次插入自旋系数，以及 $H$ 的同一个二阶导数中第 $j,l$ 跳上频率相反的两个插入的自旋系数，分别为
$$
\begin{aligned}
 X_j(u,v)&=i(C_j e^{i d_j^{\mathsf T}(u+v/2)}
                 -C_j^\dagger e^{-i d_j^{\mathsf T}(u+v/2)}),\\
 Y_{jl}(u)&=-\delta_{jl}(C_j e^{i d_j^{\mathsf T}u}
                      +C_j^\dagger e^{-i d_j^{\mathsf T}u}).
\end{aligned}
\tag{A2}
$$
将 (19) 中相应的位置代入 $X_j,Y_{jl}$，另两项的单次插入各自选择一个跳跃指标，据此把 (21) 的积分写成 $5\times5$ 矩阵 $\mathcal M(v)$。于是
$$
 L(v)=B_{-v}^{\mathsf T}\mathcal M(v)B_v,\qquad
 B_0=Z,\qquad \mathbf1^{\mathsf T}B_v a=-i\Omega(v,a)+O(|v|^2|a|)
 \tag{A3}
$$
其中 $\mathbf1$ 有五个分量。这里只对 (8) 的导数重新分组，路径次序完整保留在 (A1) 中。

对频率相反的两个波还有精确的有限格距公式。把定义 $\mathcal M$ 的角积分换成 $\langle\cdot\rangle_h$，得到 $\mathcal M_h$。当 $v=hk$ 时，$h^2\Pi_h(k)=B_{-v}^{\mathsf T}\mathcal M_h(v)B_v$。下文的反演与交换论证也适用于 $\mathcal M_h$，因为在实绕回符号下格点集保持反演不变，也在按 $v$ 平移下不变。把 (A1) 写成实部与虚部之和 $B_v=L_v+iP_v^{\rm im}$，两部分关于 $v$ 分别为偶和奇。记实对称矩阵 $N=\mathcal M_h(v)$，则有
$$
\begin{aligned}
 h^2\Pi_h(k)={}&L_v^{\mathsf T}N L_v
             +(P_v^{\rm im})^{\mathsf T}N P_v^{\rm im}\\
 &+i\big(L_v^{\mathsf T}N P_v^{\rm im}
             -(P_v^{\rm im})^{\mathsf T}N L_v\big).
\end{aligned}
\tag{A4}
$$
末项关于两个指标反对称，在动量反演下为奇。这种虚的 Fourier 矩阵元与实场配对后得到实的 Hessian。它和 (11) 的相位变分是两回事。由 (31)、(32) 和 (34)，即使除以 $h^2$ 恢复 $\Pi_h$ 后，在固定 $k$ 时仍有 $\operatorname{Im}\Pi_h(k)\to0$。

### A.2 零转移动量矩阵及置换对称性 {#sec-ou-apph-native-response-appendix-symmetry}

在 $(u,v)\mapsto(-u,-v)$ 下，用 $\chi$ 共轭会交换 $C_j,C_j^\dagger$。它将自由矩阵送到自变量取负时的矩阵，(A2) 中每个单次插入多出一个负号，接触项不变。故 $\mathcal M$ 为偶函数。交换两个指标并平移圈动量得到对称性。在自变量取负处作自旋共轭 $j_s$，每个单次插入都变号，故矩阵为实。在 $v=0$ 附近有
$$
 \mathcal M(v)-\mathcal M(0)=O(|v|^2(1+|\log|v||)).
$$
事实上，将 $v,-v$ 处的被积函数平均，在中心的 $2|v|$ 邻域内使用第 4.2 节的双极点平方估计。在其余区域，由 (22) 和插入的光滑性，对转移动量作两次求导的界为 $C r(u)^{-4}$。内区贡献为 $O(|v|^2)$，外区积分产生对数。

在零转移动量处，$\mathcal M_{jl}(0)$ 的被积函数为 $-\tfrac12\partial_j\partial_l\log\det D_0$，这里先对 (9) 的五个角变量分别求偏导，再代入闭合关系。(A2) 中的插入恰是跳跃项的这些导数。这只是在极点之外、两个逆算子均存在时对标量符号所作的局部微分。取值时始终满足闭合关系。将一个指标同 $Z$ 收缩，得到一个 $O(r^{-1})$ 的周期函数对四个角坐标之一的全导数。与 (27) 一样，挖去的小球表面积分趋于零。因此 $\mathcal M(0)Z=0$。$Z$ 的像为 $\mathbf1^\perp$，故
$$
 \mathcal M(0)=c_{\rm path}\mathbf1\mathbf1^{\mathsf T},
 \qquad
 c_{\rm path}=-\tfrac12\int_{\mathbb T^4}
  \left.\partial_5^2\log\det D_0\right|_{u_5=-\sum_{i=1}^4u_i}
      \frac{d^4u}{(2\pi)^4}.
 \tag{A5}
$$
被积函数为 $O(r^{-2})$。由 (A3)，在差 $\mathcal M(v)-\mathcal M(0)$ 的两侧将 $B_v$ 及其相反频率的转置换为相应的 $Z$ 和转置，乘积中的误差为 $O(|v|^3(1+|\log|v||))$。在常数部分，领头贡献恰为 $c_{\rm path}\Omega(v,a)^2$。

还须确定 $Z^{\mathsf T}\mathcal M(v)Z$ 的多项式部分。该式保留了自由迹系数的一种置换对称性。五个 $d_j$ 中任意四个构成整数基，再加上第五个向量时总和为零，故每个置换 $\pi$ 都由整数幺模矩阵 $P_\pi d_j=d_{\pi(j)}$ 实现。自旋向量 $Ed_j$ 的 Gram 矩阵有相同的非对角元，所以 $O=EP_\pi E^{-1}$ 为正交矩阵。自旋空间的酉变换实现 $\gamma(x)\mapsto\gamma(Ox)$ 及 $\chi\mapsto(\det O)\chi$。对法向量为单位向量 $n$ 的反射，由反交换关系可取 $\chi\gamma(n)$，再把各次反射复合起来。

在 $(u,v)\mapsto(P_\pi^{-\mathsf T}u,P_\pi^{-\mathsf T}v)$ 并置换插入指标时，$H$ 的每一项和带插入的各阶导数均按此变换，外加同一符号 $\det O$。谱符号函数为奇函数，在 $D_{\rm ov}$ 中这一符号与 $\chi$ 所带的符号相消。

对 (19) 中带插入的项，可直接用同一套围道验证此点。当 $H$ 及其全部插入反号时，在各积分中令 $z=-z'$。每个预解式和每个插入各给出一个负号。预解式比带插入的因子多一个，再计入微分带来的负号，就剩下沿负谱正向围道的积分。只要导数阶数为正，被积函数在无穷远至少按 $|z|^{-2}$ 衰减，故该积分等于沿正谱围道积分的相反数。外面的 $\chi$ 抵消最后这个负号。圈积分测度不变。因此，投影所得的二次型在同时置换 $p=Zv$ 与 $q=Za$ 的分量时不变。

由于 $Z^{\mathsf T}Z=G$，对数项在此置换下不变。由 (31) 及 $\Omega(k,k)=0$，减去 $c_{\rm path}\Omega^2$ 后的二次多项式仍为横向。在分量和为零的超平面上，关于 $p,q$ 各为二次的置换不变多项式必为 $|p|^2|q|^2$、$(p^{\mathsf T}q)^2$ 和 $\sum_j p_j^2 q_j^2$ 的线性组合。为证此点，先用到分量和为零的超平面的正交投影把多项式延拓到全部五维向量上，该投影与置换交换。按四个指标之间的相等关系给单项式分组，再用容斥去掉互异限制。凡有指标单独出现，相应的和即为零。余下的划分只有两对或四个指标全相等。

令 $q=p$，横向性使结果为零。取 $(1,-1,0,0,0)$ 和 $(1,1,-1,-1,0)$，两者的 $\sum p_j^4$ 与 $|p|^4$ 之比不同，故第三个系数为零，前两个系数互为相反数。故所得多项式为 $|p|^2|q|^2-(p^{\mathsf T}q)^2=a^{\mathsf T}K(v)a$ 的常数倍。恢复常数矩阵的贡献即证 (31a)，其中 $c_{\rm path}$ 的符号约定由 (A5) 固定。

### A.3 非零的奇 Fourier 项与 (5) 的精确误差阶 {#sec-ou-apph-native-response-appendix-odd}

有序路径的效应在下一阶可以直接检出。定义
$$
\begin{aligned}
 \ell(k)^{\mathsf T}a&=\Omega(k,a),\qquad t_*=s/5,\qquad
 b_*(k)=K(k)t_*=|k|^2s-(s^{\mathsf T}k)k,\\
 H_3(k)&=b_*(k)\ell(k)^{\mathsf T}-\ell(k)b_*(k)^{\mathsf T}.
\end{aligned}
$$
向量 $b_*(k)$ 和 $\ell(k)$ 都垂直于 $k$。实三次矩阵 $H_3$ 是反对称的。采用格点盒的实际周期时，在 $0<|hk|\le\epsilon_0$ 上一致有
$$
 \Pi_h(k)=\mathcal T(k;h)
    +\frac{ih}{4\pi^2\sqrt5} H_3(k)\log\frac1{h|Mk|}
    +O_b\big(h(1+|k|)^3\big).
 \tag{A6}
$$
零点处沿用此估计，中间一项取零。这里的虚部始终指 Fourier 矩阵逐个矩阵元的虚部。

为证此式，令 $\mathcal Y=gZ^{\mathsf T}$，则 $\mathcal Y Z=I$。对第 $j$ 跳的插入，在极点处按单个角变量对 (9) 求导，得到自由符号的导数 $i z_l\gamma(Ed_j)$。因为此处 $f=0,\ b<0$，所以 $b/\rho$ 的导数为零。由于 $M\mathcal Y$ 的各列为 $Ed_j$，(A2) 中两个插入对应的齐次矩阵恰为 $\mathcal Y^{\mathsf T}J^0\mathcal Y$。接触项只含一个一阶极点。使用同样的截断减去三个齐次矩阵后，(26) 对每个矩阵元仍成立，因为其证明只需 (22)、插入的光滑有界导数及上述领头顶点。由第 5 节，作减法后的积分可作到二阶的 Taylor 展开。由于 $\mathcal M$ 和积分后的各齐次项均为偶函数，一次项为零。使用 (30) 得
$$
 \mathcal M(v)=\mathcal M(0)+
      \frac{\mathcal Y^{\mathsf T}K(v)\mathcal Y}{4\pi^2\sqrt5}
        \log\frac1{|Mv|}+O(|v|^2).
 \tag{A7}
$$
特别地，最后的余项为实。$B_v-Z$ 的前四行为 $O(|v|^2)$，第五行的一次项为 $-i\ell(v)^{\mathsf T}$，而 $\mathcal Y$ 的第五列为 $-t_*$。所以
$$
 \mathcal Y B_v=I+i t_*\ell(v)^{\mathsf T}+O(|v|^2).
$$
由 (A5) 和 (A3) 中最后一个等式，(A3) 中常数矩阵贡献的虚部为 $O(|v|^3)$。(A7) 的实余项所产生的虚部也至多为这一阶。用刚得到的展开在对数矩阵两侧相乘，所得纯虚项为 $i H_3(v)\log(1/|Mv|)/(4\pi^2\sqrt5)$，误差为 $O(|v|^4(1+|\log|v||))$。

对于 $L(v)$ 的实部，(31) 中的误差可改进为 $O(|v|^3)$。由 (23)，先将 $v,-v$ 两处平均再展开。在 (25) 中，内区的贡献仍如第 5 节那样为 $O(|v|^3)$。在 $|x|>2|v|$ 上，展开至三阶，奇次 Taylor 项在平均中相消。由 (26) 中的四阶导数界，余项至多为 $|v|^4\int_{2|v|}^1 r^{-2}dr=O(|v|^3)$ 的常数倍。齐次部分已由 (30) 精确给出。将实部及虚部估计与 (34) 合并，注意绕行项为实，即证 (A6)。由第 7.3 节，在 (5) 的 $\mathcal T$ 上加上 (A6) 所列修正项后，对固定周期下的同一类有界场族，误差为 $O_b(h)$。事实上，当 $|hk|>\epsilon_0$ 时，新增尾项除以 $(1+|k|)^8$ 后由 $C_b h(1+|k|)^{-5}(1+\log(2+|k|))$ 控制。周期经取整时，此处应使用实际周期和拉回后的场，再另行与目标周期比较。

为验证误差阶的最优性，令 $k=\nu e^2$，其中 $\nu=2\pi/b_2$，取一个固定的 $B$ 范数为一的未破缺生成元 $X$。置 $A_1=X\cos(\nu x_2)$、$A'_3=X\sin(\nu x_2)$，其余分量全为零。此时 $b_*(k)=\nu^2(1,0,1,1)^{\mathsf T}$，$\ell(k)=\nu(-1,0,1,1)^{\mathsf T}/2$，故 $(H_3(k))_{13}=\nu^3$。在 $k$ 处的系数分别为 $X/2$ 及 $X/(2i)$。由于 $N_2\ge5$，这里两个同频项的频率和不可能是倒格矢。将正负两频率分别配对即得
$$
 \frac1{\mathcal V}D^2\Gamma_h[(A,0),(A',0)]
   =\tfrac12\operatorname{Im}(\Pi_h(k))_{13}
   =\frac{h\nu^3}{8\pi^2\sqrt5}\log\frac1{h\sqrt2\,\nu}+O_b(h).
 \tag{A8}
$$
由于 $\mathcal T$ 为实且为偶函数，它对这对场的贡献严格为零。因此，若不计入这一项，(5) 的误差一般无法改进到 $O_b(h)$。所得结果是指定真空振幅负对数的实混合导数。

:::

## 文献 {#sec-ou-apph-native-response-references}

书中位置均指下列链接所标修订版的 *Omega Unification* 英文本。

1. [A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md#L7-L497), 定理 1， (5)–(8), (13)–(17), §§2.5–2.6 和 §3.
2. [H.4.1–2, ordered sources and the five-step light map](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-h16-common-sources.md#L9-L264), 特别是 (2)–(3)，以及 [H.4.5, volume elements](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-h16-common-sources.md#L401-L442).
3. [Exponential locality of the Higgs measure current on the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-native-higgs-current-locality.md#L7-L239), §§1–4, 特别是 (3)–(6), (10)–(12).
4. [The full light system, volume and extraction on the thermal box](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md#L90-L209), (6)–(13). 这里采用其有限维约定，矩形格点推广和符号见 [2, 3, 5]。
5. [A sharp obstruction to a common metric for coordinate plaquettes and five-step Weyl fields](https://github.com/the-omega-institute/trureturing-books/blob/56d153e169194249cf42548340166a72c7da3e17/books/omega-unification/en/appendix-h-native-principal-geometry.md#L7-L685), §§1–3 和附录 A–C, 特别是 (4), (14), (A5)–(A8), (B1)–(B5), (C1)–(C2).
6. [A weak Higgs doublet and the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md#L200-L290), 证明 §§4–5.
7. [Flat Regge lattice and conserved-source pole](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/ch10-regge-gravity-and-spin2.md#L228-L257), §§10.2–10.2.1.
8. Y. Kikukawa and A. Yamada, [Weak coupling expansion of massless QCD with overlap Dirac operator and axial U(1) anomaly](https://arxiv.org/abs/hep-lat/9806013), 按 $X_0,X_1,X_2$ 展开，直至 TeX 源文件中标为 `eqn:dex` 的公式。 [DOI](https://doi.org/10.1016/S0370-2693(99)00021-0).
9. M. Ishibashi, Y. Kikukawa, T. Noguchi and A. Yamada, [One-loop Analyses of lattice QCD with the overlap Dirac operator](https://arxiv.org/abs/hep-lat/9911037), §§2, 4, 图 4(a)–(b). [DOI](https://doi.org/10.1016/S0550-3213(00)00186-3).
10. D. H. Adams and W. Lee, [Structure of logarithmically divergent one-loop lattice Feynman integrals](https://arxiv.org/abs/0709.0781), §2(iii), §§3–4 及 §6 末尾关于味自由度的讨论. [DOI](https://doi.org/10.1103/PhysRevD.77.045010).
11. Z. Liu, [Matching lattice and continuum chiral determinants at finite volume](https://arxiv.org/abs/2611.16544v1), §§2, 3.1, 6, 7.1, 附录 A 的二次系数、附录 B 的顶点、附录 D 的真空极化及附录 E 的局域项 Taylor 界（TeX 标签 `eq:vacmatch` 和 `eq:jetsymbolerror`）。
12. 第 7 章，[五步自由窗口](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L45-L73) 和 [自由匹配](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L758-L771).
13. 第 15 章，[§15.1，四问的判据与算术范围](https://github.com/the-omega-institute/trureturing-books/blob/fd81fbd3217a8fae5bcc6cdbe1a653dae47e72ab/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L23).
