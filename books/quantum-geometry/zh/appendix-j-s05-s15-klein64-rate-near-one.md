# J.5.15 保留率趋于一：逼近 $19$ 的速率与随机门下的典型行为 {#sec-klein64-rate-near-one}

[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 第 4 节与第 8 节合起来证明了：保留率 $c\to1^-$ 时，最好的领先常数 $r_{\mathrm{best}}(c)$ 趋于 $19$；而 $c=1$ 时纯态在 $\Theta$ 下不变，权重之比永远不变，$r_{\mathrm{best}}(1)=\infty$。本页回答两个接着的问题。第一，$r_{\mathrm{best}}(c)$ 以什么速率逼近 $19$？第二，$r_{\mathrm{best}}$ 是对手挑选最坏的门序列时的常数；在 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat) 的模型里门每拍独立均匀地抽取，这时要多少领先才够？答案。下界一侧有一个对数的修正：记 $\varepsilon=1-c$，$0<\varepsilon\le2^{-10}$ 时 $r_{\mathrm{best}}(1-\varepsilon)\ge19-24\,\varepsilon\log_2\tfrac1\varepsilon-53\,\varepsilon$（第 1 节），在列出的有限个 $\varepsilon$ 上常数 $53$ 可以换成 $4.575$（第 2 节）；系数 $24=80\times0.3$ 是权重之比对最大本征向量的角度的导数，乘以填充方向每拍把这个角度推向第一份的量（第 3 节）。上界一侧也有对数的修正，系数同样是 $24$：存在 $\varepsilon_0>0$，使 $0<\varepsilon<\varepsilon_0$ 时 $r_{\mathrm{best}}(1-\varepsilon)\le19-24\,\varepsilon\log_2\tfrac1\varepsilon+174\,\varepsilon$，所以 $r_{\mathrm{best}}(1-\varepsilon)=19-24\,\varepsilon\log_2\tfrac1\varepsilon+O(\varepsilon)$；$\varepsilon_0$ 没有显式的值，带显式范围的上界是 $0<\varepsilon\le2^{-12}$ 时的 $19-\tfrac{96}5\,\varepsilon\log_2\tfrac1\varepsilon+138\,\varepsilon$（第 4 节）。门随机时情形完全不同：初态近纯、最大本征向量在第二份上的份额 $\gamma_2$ 小于 $\tfrac12$ 时，$c\to1^-$ 时第一份胜出的概率按指数速率趋于 $1$（定理 T，第 5 节），典型的门序列上只要多数，不要 $19$ 倍；不过定理里的显式常数在数值上可及的参数处给不出非平凡的界。秩至多 $k$ 的态的领先常数在第 6 节：$1\le k\le8$ 时它在 $c\to1$ 时的极限是 $\min(5k-1,19)$；$k=2,3,4$ 时逼近 $5k-1$ 的偏差是 $\varepsilon\log\tfrac1\varepsilon$ 阶（$k=4$ 的上界一侧来自第 4 节）：$k=2,3,4$、$0<\varepsilon\le2^{-10}$ 时 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ge5k-1-2k(k-1)\,\varepsilon\log_2\tfrac1\varepsilon-C_k'\,\varepsilon$；$k=2,3$ 时存在 $\varepsilon_0>0$，使 $0<\varepsilon<\varepsilon_0$ 时 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\le5k-1-2k(k-1)\,\varepsilon\log_2\tfrac1\varepsilon+\hat C_k\,\varepsilon$，所以 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)=5k-1-2k(k-1)\,\varepsilon\log_2\tfrac1\varepsilon+O(\varepsilon)$；带显式范围的上界是 $0<\varepsilon\le2^{-12}$ 时的 $5k-1-c_k\,\varepsilon\log_2\tfrac1\varepsilon+\tilde C_k\,\varepsilon$（$C_k'=16,33,53$；$\hat C_2=53$、$\hat C_3=121$；$c_2=\tfrac{16}{15}$、$\tilde C_2=\tfrac{23}2$，$c_3=\tfrac{24}5$、$\tilde C_3=40$）。

证据。第 1 节，第 4 节的两条上界（数值常数用有理数算出），第 5 节的模型、四次恒等式、平均漂移、两条引理与定理 T，第 6 节的上界、纯态的下界、族的不变性、$\mathfrak T_k'$ 的前向不变性（恒等式另用符号计算核对）、秩二与秩三的极限、全部 $k$ 的极限，以及 $k=2,3,4$ 时逼近 $5k-1$ 的速率的下界与 $k=2,3$ 时的两条上界（数值常数用区间算术与精确分数核对），是手工推导；定理 T 另用到两条文献结果（Azuma–Hoeffding 不等式与 Doob 极大不等式），推论 T′ 只是证明梗概。第 2 节是计算机辅助的证明，只对列出的 $\varepsilon$ 成立；第 6 节固定 $c$ 上的下界也是计算机辅助的证明（区间算术与向外舍入的有理数运算，两套程序）。第 3 节，以及第 6 节里这一族的临界比的展开，是解释与形式渐近，不是证明。第 4 节的「这条路的极限」一段是解释，其中两处是数值（`NUM`）。胜率、数据塌缩、族的临界比与它的拟合、秩二与秩三的族的临界比、低秩下界的态是否接近最优、它们的轨道、第 6 节引理 6 取等的形状与这一族的形状上的一拍、去掉 $T_1$ 门槛时的反例搜索与纯态的各项搜索只是数值（`NUM`），在第 5、6、7 节。$r_{\mathrm{best}}(1-\varepsilon)=19-24\,\varepsilon\log_2\tfrac1\varepsilon+O(\varepsilon)$ 里 $O(\varepsilon)$ 项的精确值只有猜想（第 8 节）。用到的前文结论是：J.5 的三个顶点标架（两两互无偏）、「随动坐标里的一拍」、结论 8 第 4 条证明里的八维随动坐标（带跨叶相干时的形式）与结论 8 第 3 条；J.5.13 第 1 节的五槽族、它的一拍、陷阱区域与对称线，第 4 节的下极限论证，第 8 节的「一拍后两份的迹」与定理 U。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 J.5：$c=1-\eta$，$D_\eta$，$\Theta(R)=R^2/\operatorname{Tr}R^2$，门、带符号置换的门与半整型的门，随动坐标、当拍的行与第 $a$ 行的顶点标架上的去相干 $E_a$（「随动坐标里的一拍」）；结论 8 的对角块 $A,D$ 与跨叶块 $B$（跟着换叶走，第一份指起初是 $A$ 的那一块），第 3 条的 $Q$（带符号置换，第 3 条里取负号个数为偶数的）；第 5 节照 J.5 的写法用 $a$、$b$ 标记行，第 1 至 3 节与第 6 节的 $a,b$ 是五槽族的参数。沿用 J.5.13，含义不变：$r_{\mathrm{best}}(c)$，$u_*$；第 1 节的五槽族 $a,b,g,\delta$，全一矩阵 $J_4$ 与全一向量 $\mathbf 1$，$h=a+b$，$d=h-\delta$，陷阱区域 $\mathfrak T$，块 $W$ 与它的本征值 $\lambda_W\ge\lambda_W^-$、单位本征向量 $\upsilon$ 与 $\varpi=\upsilon_2/\upsilon_1$，去相干之后的块 $W_c$ 与它的较大本征值 $\lambda_{W_c}$，$a_c=a+(1-c)b$；族的临界比 $\varrho_{\mathrm{crit}}(c)$；第 8 节的 $\Lambda,v,\Pi_1,\Pi_2,\gamma_1,\gamma_2,\hat v_1,U,T_1,d_i,\Sigma_2,U_c(c),\varsigma,\vartheta_c,\omega_c,\rho_\perp,P_\perp,\pi_j,r_{\mathrm{pot}}(c),r_{\mathrm{fam}}(c)$；“胜出”指较轻一份的权重趋于零。本页另引入的记号只在本页有效，与 J.5、J.5.13 的同名字母无关：$\varepsilon=1-c$（即 J.5 的 $\eta$），$L=\log_2\tfrac1\varepsilon$，欧拉常数 $\gamma_{\mathrm E}$；第 1 至 3 节的 $\phi,\phi_*,\xi,\xi_0,\xi_{\max},\mathcal X,\tilde z,\lambda_{W_c}^-,q(\phi),\kappa,\kappa_0,r_0,\bar n_1,n_1,x,\bar a_j,j_*,N,\bar\sigma_1,\bar\sigma_2,\bar\sigma,\bar\sigma_0,\beta_*,\Pi,\mathcal C(\varepsilon),y,Z,P,\mu,\mu_*,C_0$（$\xi_0,\kappa_0,r_0$ 各指所在那一段讨论的初态：第 1 节是定理的态，第 2 节是表里的定理的态与近最优的态，第 3、7 节是临界的态）；第 4 节的 $c_1,\ell,\hat\rho,\mathfrak q,\mathfrak m_\alpha,\mathfrak h,\mathfrak p,\mathfrak b,\mathfrak t,\underline U_c,\overline U,\mathfrak r,\bar{\mathfrak r},\bar\varepsilon,\nu_0,\mathfrak s,\mathfrak z,\mathfrak q_*,\mathfrak q_{\min},\mathfrak N,\mathfrak h_*,\Psi_\varepsilon,\mathfrak a_0,\mathfrak a_1,\mathfrak a_2,\Omega,\Upsilon,\varepsilon_0$ 与 $\mathfrak w,\mathfrak o,\mathfrak S,\mathfrak R_1,\mathfrak R_3,\mathfrak d,\mathfrak F,\chi,\mathbf a,\mathbf b,\mathbf u,\mathbf f_i,j_\star,\mathfrak l,B_\perp,\mathfrak e_B,\mathfrak e_D,\mathfrak e_X,\mathfrak u,\mathcal F,\mathfrak y,H,\hat n,\Phi,C,C_\star$（这一节的 $r_0$ 是所设初态的权重之比，下标 $n$ 表示第 $n$ 拍之后的值）；第 5 节的 $t,x,\sigma,\theta_\alpha,F,\lambda_\perp,t_\varepsilon,\hat\Lambda,\hat\Lambda_i,v',z,\iota,\zeta_\varepsilon,\mathcal E,\operatorname{diag}_a,w^{(a)}_i,Q_a^{(\alpha)},Q_a,f_a,\bar f,\tilde f_a,\bar\gamma,s,t_*,n_*,\gamma_{2,n},R_n,\tau_n,\digamma_n,\Delta_n,\Xi_n,\Xi^*,Y_n,\mathcal K,\hat f_k,\mathcal D_k,\mathcal M_m,\Lambda_2$；第 6 节的 $k,r^{(k)}_{\mathrm{best}},\Lambda_0,f,P_F,P_{F'},x_0,x_1,x_2,y_i,m_i,V,\mathfrak T_k',\tilde x_i,\tilde x_{\mathrm s},V_3,V_4,\mathcal L,\mathcal B,\mathcal B_h,\mathcal R,S_1,S_2,\psi,\psi_0,\varrho^{(k)}_{\mathrm{crit}},C_k,\mathfrak f,\bar{\mathfrak f},q_k,\mathfrak g_k,C_k',c_k,\tilde C_k,M_k,\mathfrak h_k,\mathfrak s_k,\overline U_k,p_i,p_{(1)},p_{(2)},\hat d_i,\mathfrak v,\Psi_k,\hat C_k,\hat U,\mathfrak m_{\mathbf b},\mathfrak W,\mathfrak o_{\mathbf b},\mathcal G,\mathcal H,\lambda_i(\cdot),K,\mathfrak n,\mathfrak x$（$c_k$ 只对 $k=2,3$ 定义，与第 4 节的 $c_1$ 无关；$\lambda_i(\cdot)$ 是第 $i$ 大的本征值），以及沿用第 3 节含义的 $\kappa,\kappa_0,\mu,\mu_*$（这里的 $\kappa_0$ 指第 6 节的初态，$\mu_*=\tfrac{2k}{5\ln2}$ 随 $k$ 变，$k=4$ 时就是第 3 节的 $\mu_*$）；第 6 节的速率几段另沿用第 1 节的 $\xi_0,\xi_{\max},\beta_*,\mathcal C(\varepsilon)$ 等记号（按 $k$ 推广，$k=4$ 时与第 1 节相同）、五槽族的 $b$（这一族里记 $3b=x_0-h$）与第 4 节的 $\ell,\hat\rho,\mathfrak m_\alpha,\mathfrak w,\mathfrak h,\mathfrak t,\underline U_c,\mathfrak b,\bar\varepsilon,\mathfrak r,\bar{\mathfrak r},\mathfrak N,\mathbf a,\mathbf b,\mathbf f_i,\mathfrak d,\mathcal F,\mathfrak y,H,\chi,\Phi,C,C_\star$（其中 $\mathfrak r,\bar{\mathfrak r},\mathfrak N$ 在那里另取；$r_0$ 指那几段所设初态的权重之比）。

## 下界：对数的修正

J.5.13 第 4 节的论证只给出一个 $c_0$ 的存在：对每个 $\varrho<19$，$c$ 足够接近 $1$ 时 $r_{\mathrm{best}}(c)\ge\varrho$，但不说多近。本节把它做成带速率的显式下界。思路仍是五槽族里的陷阱区域：取族里一个显式的态，它的权重之比只比 $19$ 少 $O(\varepsilon\log\tfrac1\varepsilon)$，再证明只用带符号置换的门时它在约 $L+\log_2L$ 拍内进入 $\mathfrak T$；由 J.5.13 第 1 节，进入之后第一份不胜出，所以 $r_{\mathrm{best}}$ 不小于这个态的权重之比。难点在于这个态贴着一个鞍点：它的最大本征向量离平衡的方向只差 $O(\varepsilon\log\tfrac1\varepsilon)$ 的角度，而三个填充方向在消失之前的约 $L$ 拍里一直把这个角度推向第一份；证明要逐拍控制这一推的总量，让角度在填充消失时仍留在第二份一侧。

**定理（手工推导）。** 对 $0<\varepsilon\le2^{-10}$，

$$
r_{\mathrm{best}}(1-\varepsilon)\ \ge\ 19-24\,\varepsilon\log_2\frac1\varepsilon-53\,\varepsilon .
$$

所用的态在五槽族里、相干取满（$4g^2=(a+4b)\delta$）：块 $W$ 的最大本征向量与第一叶 $\tfrac12\mathbf 1$ 方向的夹角比 $\arctan\tfrac12$ 大 $\xi_0=0.3\,\varepsilon L+O(\varepsilon)$（显式的值见下面「初态与拍数」），填充本征值是最大本征值的 $1-3.71\,\varepsilon$ 倍。只用带符号置换的门时，它在 $N<L+1.39+\log_2(L+0.53)$ 拍内进入 $\mathfrak T$。

**本征坐标里精确的一拍。** 设 $g>0$。$W=\bigl(\begin{smallmatrix}a+4b&2g\\2g&\delta\end{smallmatrix}\bigr)$ 是态在第一叶的 $\tfrac12\mathbf 1$ 与第二叶的 $e_1$ 上的块（J.5.13 第 1 节）。以 $\lambda_W-\lambda_W^-=1$ 归一（一拍的式子是齐次的，权重之比与 $\mathfrak T$ 都不受整体缩放的影响），记 $\upsilon=(\cos\phi,\sin\phi)$，$0<\phi<\tfrac\pi2$，即 $\tan\phi=\varpi$。于是 $W=\upsilon\upsilon^{\!\top}+\lambda_W^-I_2$，五槽族的参数是

$$
a+4b=\cos^2\phi+\lambda_W^-,\qquad 2g=\sin\phi\cos\phi,\qquad \delta=\sin^2\phi+\lambda_W^-,\qquad h=\tfrac14\bigl(3a+\cos^2\phi+\lambda_W^-\bigr),
$$

$a$ 是三个填充方向（第一叶里与 $\mathbf 1$ 正交的方向）上的本征值，相干取满就是 $\lambda_W^-=0$。由此

$$
d=\frac{1-5\sin^2\phi}{4}+\frac34\bigl(a-\lambda_W^-\bigr),\qquad 3b=\frac34\bigl(\cos^2\phi+\lambda_W^--a\bigr),\qquad \frac{4h}{\delta}=\frac{3a+\cos^2\phi+\lambda_W^-}{\sin^2\phi+\lambda_W^-}.
$$

J.5.13 第 1 节的去相干（第一叶的块变为 $(h-cb)I_4+cbJ_4$，跨叶块乘以 $c$）把块换成 $W_c=cW+\varepsilon\operatorname{diag}(h,\delta)$，把填充换成 $a_c=a+\varepsilon b$；平方不改变本征向量，只把本征值平方。把 $2\times2$ 对称矩阵的两个对角元之差加上 $i$ 乘以两倍的非对角元写成一个复数，它的模是两个本征值之差，辐角的一半是最大本征向量的角度；对 $W$ 这个复数是 $e^{2i\phi}$，对 $W_c$ 是

$$
\tilde z=e^{2i\phi}\bigl(1-\varepsilon\mathcal X\bigr),\qquad \mathcal X=e^{-2i\phi}\bigl(3b+i\sin2\phi\bigr),\qquad \operatorname{Re}\mathcal X=3b\cos2\phi+\sin^22\phi,\qquad \operatorname{Im}\mathcal X=d\sin2\phi ,
$$

$\operatorname{Tr}W_c=1+2\lambda_W^--3\varepsilon b$，较小的本征值是 $\lambda_{W_c}^-=\tfrac12(\operatorname{Tr}W_c-\lvert\tilde z\rvert)$。一拍之后两个本征值之差是 $\lambda_{W_c}^2-(\lambda_{W_c}^-)^2=\lvert\tilde z\rvert\operatorname{Tr}W_c$；重新归一，得

$$
a'=\frac{a_c^2}{\lvert\tilde z\rvert\operatorname{Tr}W_c},\qquad \lambda_W^{-\prime}=\frac{(\lambda_{W_c}^-)^2}{\lvert\tilde z\rvert\operatorname{Tr}W_c},\qquad \phi'=\phi+\tfrac12\arg(1-\varepsilon\mathcal X)=\phi-\tfrac12\arctan\frac{\varepsilon\,d\sin2\phi}{1-\varepsilon\operatorname{Re}\mathcal X},
$$

最后一式在 $1-\varepsilon\operatorname{Re}\mathcal X>0$ 时成立，这时 $\arg$ 落在 $(-\tfrac\pi2,\tfrac\pi2)$ 里，$\phi'$ 没有歧义。这些式子与 J.5.13 第 1 节 $(h,b,g,\delta)$ 的一拍逐项相同；两套各自独立写成的程序用符号计算核对过，其中一套另在两千个随机的五槽态上用六十位精度逐拍比较。进入 $\mathfrak T$ 的两个条件在这组坐标里是

$$
\delta-h=-d,\qquad g\ge\lvert b\rvert\iff2\sin\phi\cos\phi\ge\bigl\lvert\cos^2\phi+\lambda_W^--a\bigr\rvert .
$$

记 $\phi_*=\arctan\tfrac12$（这时最大本征向量在第二份上的份额 $\sin^2\phi_*=\tfrac15$），$\xi=\phi-\phi_*$（$\xi>0$ 时最大本征向量在第二份上的份额大于 $\tfrac15$；没有填充时，$\xi>0$ 一侧走向 $\mathfrak T$，$\xi<0$ 一侧走向第一份胜出，见第 3 节）。相干取满时权重之比是 $(3a+\cos^2\phi)/\sin^2\phi$；把 $a$ 写成 $1-\kappa$，它等于 $q(\phi)-3\kappa/\sin^2\phi$，$q(\phi)=4\csc^2\phi-1$。$q(\phi_*)=19$，$q'(\phi_*)=-80$，$q''(\phi)=8\csc^2\phi\,(2\cot^2\phi+\csc^2\phi)>0$，所以 $q$ 是凸的。

**窗口。** 下面固定 $0<\varepsilon\le2^{-10}$。称态满足窗口条件，若 $0\le\xi\le0.05$、$0\le\lambda_W^-\le0.18\,\varepsilon^2$、$0\le a\le1$。在窗口里 $\sin^2\phi\in[0.2,\,0.2431]$，$\cos^2\phi\in[0.7569,\,0.8]$，$\sin2\phi\le0.86$，$\cos2\phi\in[0.5,\,0.6]$，而且由 $\sin$ 在 $[0,\pi]$ 上的凹性，$\sin2\phi\le\tfrac45+\tfrac65\xi$。由此有三条基本的不等式：

- $\operatorname{Re}\mathcal X\le\tfrac34(0.8+0.18\,\varepsilon^2)\cdot0.6+0.86^2\le1.0997$：$3b\cos2\phi$ 在 $b\le0$ 时不为正，在 $b>0$ 时不超过 $\tfrac34(\cos^2\phi+\lambda_W^-)\cdot0.6$。
- $\operatorname{Tr}W_c\ge1-0.6001\,\varepsilon$：$3\varepsilon b\le\tfrac34\varepsilon(0.8+\lambda_W^-)$，而 $2\lambda_W^-\ge\tfrac34\varepsilon\lambda_W^-$。
- $\lvert\tilde z\rvert\ge\operatorname{Re}(1-\varepsilon\mathcal X)\ge1-1.0997\,\varepsilon$；特别地 $1-\varepsilon\operatorname{Re}\mathcal X>0$，上面 $\phi'$ 的式子可用。

**引理 1（$\lambda_W^-$ 一直很小）。** 在窗口里，一拍之后 $\lambda_W^{-\prime}\le0.172\,\varepsilon^2\le0.18\,\varepsilon^2$。证明。$W_c\succeq0$，所以 $\lambda_{W_c}^-\ge0$。$\operatorname{Tr}W_c-\lvert\tilde z\rvert\le2\lambda_W^-+\varepsilon(\operatorname{Re}\mathcal X-3b)$，而 $\operatorname{Re}\mathcal X-3b=-2\sin^2\phi\cdot3b+\sin^22\phi\le\tfrac32\sin^2\phi\,(a-\cos^2\phi)+0.7396\le\tfrac32\cdot0.2431\cdot0.2431+0.7396\le0.8283$，所以 $\lambda_{W_c}^-\le\lambda_W^-+0.41415\,\varepsilon$，于是 $\lambda_W^{-\prime}\le(0.18\,\varepsilon^2+0.41415\,\varepsilon)^2/\bigl((1-1.0997\,\varepsilon)(1-0.6001\,\varepsilon)\bigr)\le0.172\,\varepsilon^2$。

**引理 2（角度）。** 在窗口里

$$
-\frac3{10}\cdot\frac{1+1.5\,\xi}{1-1.0997\,\varepsilon}\,\varepsilon a\ \le\ \phi'-\phi\ \le\ 0.0233\,\varepsilon .
$$

证明。$\xi\ge0$ 给出 $1-5\sin^2\phi\le0$，又 $\lambda_W^-\ge0$，所以 $d\le\tfrac34a$。$d\le0$ 时 $\phi'\ge\phi$；$d>0$ 时由 $\arctan x\le x$（$x\ge0$），$\phi-\phi'\le\tfrac12\varepsilon\sin2\phi\cdot\tfrac34a/(1-\varepsilon\operatorname{Re}\mathcal X)$，再代入 $\sin2\phi\le\tfrac45(1+1.5\,\xi)$ 与第一条基本不等式。角度只在 $d<0$ 时增大，这时 $-d\le\tfrac14(5\cdot0.2431-1)+\tfrac34\lambda_W^-\le0.0539$，所以 $\phi'-\phi\le\tfrac12\varepsilon\cdot0.86\cdot0.0539/(1-1.0997\,\varepsilon)\le0.0233\,\varepsilon$。

**引理 3（填充）。** (a) 若 $a>\tfrac12$，记 $x=-\ln a$，则一拍之后 $x'\ge2x-1.41\,\varepsilon$。(b) 对每个 $a\in[0,1]$，$a'\le(a+0.20001\,\varepsilon)^2/(1-1.6998\,\varepsilon)$。证明。$x'=2x-2\ln(a_c/a)+\ln\lvert\tilde z\rvert+\ln\operatorname{Tr}W_c$。(a)：$a_c/a=1+\varepsilon b/a\le1+\tfrac\varepsilon4\bigl((0.8+0.18\,\varepsilon^2)/\tfrac12-1\bigr)$，所以 $2\ln(a_c/a)\le0.30001\,\varepsilon$；$a>\tfrac12$ 时 $3b\le\tfrac34(0.3+0.18\,\varepsilon^2)$，所以 $\operatorname{Re}\mathcal X\le0.8747$，$\ln\lvert\tilde z\rvert\ge-0.87535\,\varepsilon$；同理 $\operatorname{Tr}W_c\ge1-0.225\,\varepsilon$，$\ln\operatorname{Tr}W_c\ge-0.22505\,\varepsilon$。三项合计不超过 $1.41\,\varepsilon$。(b)：$a_c=ca+\varepsilon h\ge0$，$a_c-a=\varepsilon b\le\tfrac14\varepsilon(0.8+0.18\,\varepsilon^2)\le0.20001\,\varepsilon$，分母由后两条基本不等式，$(1-1.0997\,\varepsilon)(1-0.6001\,\varepsilon)\ge1-1.6998\,\varepsilon$。

**引理 4（进入 $\mathfrak T$ 的判据）。** 若态满足窗口条件，且 $4\xi\ge3a$、$1.8\,\xi\ge\lambda_W^-$，则它在 $\mathfrak T$ 里。证明。窗口里对 $t\in[\phi_*,\phi]$ 有 $\sin2t\ge0.8$，所以 $5\sin^2\phi-1=5\int_{\phi_*}^{\phi}\sin2t\,dt\ge4\xi$，于是 $\delta-h=-d\ge\xi-\tfrac34a\ge0$。再看 $g\ge\lvert b\rvert$。若 $\cos^2\phi+\lambda_W^--a\ge0$，要的是 $2\sin\phi\cos\phi-\cos^2\phi\ge\lambda_W^--a$：左边在 $\phi_*$ 处为零，导数 $2\cos2\phi+\sin2\phi$ 在窗口里不小于 $1.8$，所以左边不小于 $1.8\,\xi\ge\lambda_W^-$。否则要的是 $2\sin\phi\cos\phi+\cos^2\phi\ge a-\lambda_W^-$，而左边在窗口里不小于 $1.55>1\ge a$。

**初态与拍数。** 取 $\lambda_W^-=0$（相干取满）、$a_0=1-3.71\,\varepsilon$、$\phi_0=\phi_*+\xi_0$，即五槽族里的 $h=\tfrac14(\cos^2\phi_0+3a_0)$、$b=\tfrac14(\cos^2\phi_0-a_0)$、$g=\tfrac12\sin\phi_0\cos\phi_0$、$\delta=\sin^2\phi_0$；它半正定，且 $4g^2=(a+4b)\delta$。记

$$
\bar n_1=\Bigl\lceil\log_2\frac{\ln2}{2.3\,\varepsilon}\Bigr\rceil,\qquad \bar a_0=\tfrac12,\qquad \bar a_{j+1}=\frac{(\bar a_j+0.20001\,\varepsilon)^2}{1-1.6998\,\varepsilon},
$$

$j_*$ 为使 $\bar a_j\le0.013\,\varepsilon$ 的最小的 $j$（$\bar a_j$ 单调递减到 $O(\varepsilon^2)$，此后一直不超过 $0.013\,\varepsilon$），$N=\bar n_1+j_*$。拍数的界：$\bar a_3$ 随 $\varepsilon$ 递增，$\varepsilon=2^{-10}$ 时是 $0.0040014\ldots$，所以 $\bar a_3\le0.0041$；$\bar a_j\ge\varepsilon$ 时 $\bar a_{j+1}\le1.4426\,\bar a_j^2$，所以 $1.4426\,\bar a_{3+l}\le2^{-7.40\cdot2^l}$；$7.40\cdot2^l>L+0.529$ 时 $\bar a_{3+l}<\varepsilon$，下一拍 $\bar a\le1.443\,\varepsilon^2\le0.013\,\varepsilon$。取最小的这样的 $l$，则 $l\le1+\log_2\tfrac{L+0.529}{7.40}$ 而 $j_*\le3+l+1$，所以 $j_*\le5+\log_2\tfrac{L+0.529}{7.40}$；连同 $\bar n_1<L-0.7304$，

$$
N<L+1.39+\log_2(L+0.53)\le L+1.42+\log_2(L+5.74).
$$

再记

$$
\bar\sigma_1=1+\log_2\frac1{2.3\,\varepsilon}-\frac{\gamma_{\mathrm E}}{\ln2}+\frac{2.3\,\varepsilon}{\ln2},\qquad \bar\sigma_2=\sum_{j<j_*}\bar a_j+0.013\,\varepsilon N,\qquad \bar\sigma=\bar\sigma_1+\bar\sigma_2,
$$

$$
\beta_*=\frac{0.3\,\varepsilon\bar\sigma}{1-1.0997\,\varepsilon},\qquad \xi_0=\frac{\varepsilon/100+\beta_*(1+1.5\cdot0.0233\,N\varepsilon)}{1-1.5\,\beta_*},\qquad \xi_{\max}=\xi_0+0.0233\,N\varepsilon .
$$

$\xi_0$ 正是方程 $\xi_0-\beta_*(1+1.5\,\xi_{\max})=\varepsilon/100$ 的解。对 $0<\varepsilon\le2^{-10}$，$\xi_{\max}\le0.0033$（在 $\varepsilon=2^{-10}$ 处最大，是 $0.0032124\ldots$），远在窗口要求的 $0.05$ 之内；$\bar\sigma=L+O(1)$，所以 $\xi_0=0.3\,\varepsilon L+O(\varepsilon)$。

**归纳。** 对 $n\le N$ 归纳证明：第 $n$ 拍之后的态满足窗口条件，且 $\xi_n\ge\varepsilon/100$。

- 第一阶段的和。记 $n_1$ 为第一个使 $a_n\le\tfrac12$ 的 $n$。$n<n_1$ 时由引理 3 (a)，$x_n-1.41\,\varepsilon\ge2^n(x_0-1.41\,\varepsilon)$，而 $x_0=-\ln(1-3.71\,\varepsilon)\ge3.71\,\varepsilon$，所以 $x_n\ge2.3\,\varepsilon2^n$，即 $a_n\le e^{-2.3\varepsilon2^n}$。于是 $n_1\le\bar n_1$，且 $\sum_{n<n_1}a_n\le\sum_{n\ge0}e^{-2.3\varepsilon2^n}\le1+\int_0^\infty e^{-2.3\varepsilon2^t}dt\le\bar\sigma_1$（被加项对 $n$ 递减）。最后一步：积分等于 $\tfrac1{\ln2}\int_{2.3\varepsilon}^\infty e^{-u}u^{-1}du$，而 $0<y\le1$ 时交错级数给出 $\int_y^\infty e^{-u}u^{-1}du\le-\gamma_{\mathrm E}-\ln y+y$。
- 第二阶段的和。引理 3 (b) 的右边对 $a$ 递增，所以 $a_{n_1+j}\le\bar a_j$，$\sum_{n_1\le n<N}a_n\le\bar\sigma_2$；合起来 $\sum_{n<N}a_n\le\bar\sigma$。
- 角度。由引理 2，$\xi_n\le\xi_0+0.0233\,n\varepsilon\le\xi_{\max}$，且 $\xi_n\ge\xi_0-\beta_*(1+1.5\,\xi_{\max})=\varepsilon/100$。
- 其余两项。引理 1 给出 $\lambda_{W,n}^-\le0.18\,\varepsilon^2$。$a_n\le1$：第一阶段 $x_n>0$；第二阶段 $a\le\tfrac12$ 时下一拍 $a\le0.26$。
- 进入。$N-n_1\ge j_*$，所以 $a_N\le\bar a_{N-n_1}\le0.013\,\varepsilon$，$3a_N\le0.039\,\varepsilon\le4\xi_N$；又 $\lambda_{W,N}^-\le0.18\,\varepsilon^2\le1.8\,\xi_N$。由引理 4，第 $N$ 拍之后的态在 $\mathfrak T$ 里。

**比值。** 由 J.5.13 第 1 节，进入 $\mathfrak T$ 之后第一份不胜出，所以 $r_{\mathrm{best}}(1-\varepsilon)$ 不小于初态的权重之比 $r_0=q(\phi_0)-3\cdot3.71\,\varepsilon/\sin^2\phi_0$。$q$ 是凸的，所以 $q(\phi_0)\ge19-80\,\xi_0$；又 $\sin^2\phi_0\ge\tfrac15$。所以

$$
r_0\ \ge\ 19-80\,\xi_0-55.65\,\varepsilon .
$$

**常数。** 记 $\mathcal C(\varepsilon)=(80\,\xi_0+55.65\,\varepsilon)/\varepsilon-24L$，要证 $\mathcal C(\varepsilon)\le53$。记 $\bar\sigma=L+\bar\sigma_0$，$\Pi=(1+1.5\cdot0.0233\,N\varepsilon)/\bigl((1-1.0997\,\varepsilon)(1-1.5\,\beta_*)\bigr)$。由定义 $80\,\xi_0/\varepsilon=0.8/(1-1.5\,\beta_*)+24\,\bar\sigma\,\Pi$，所以

$$
\mathcal C(\varepsilon)=55.65+\frac{0.8}{1-1.5\,\beta_*}+24L(\Pi-1)+24\,\bar\sigma_0\,\Pi .
$$

对 $0<\varepsilon\le2^{-10}$：$\bar\sigma_0\le-0.2133$（$\bar\sigma_1-L$、$\sum_{j\le4}\bar a_j$ 的上界与 $0.013\,\varepsilon N$ 的上界 $0.013\,\varepsilon(L+1.42+\log_2(L+5.74))$ 都随 $\varepsilon$ 递增，换成它们在 $2^{-10}$ 处的值；$5\le j<j_*$ 的 $\bar a_j$ 都大于 $0.013\,\varepsilon$，每拍至少减半，和不超过 $2\bar a_5$，也换成 $2^{-10}$ 处的值；合计是 $-0.21330\ldots$），又 $\Pi\ge1$，所以最后一项不超过 $24\cdot(-0.2133)$；$\bar\sigma\le L$ 给出 $\beta_*\le0.3\,\varepsilon L/(1-1.0997\,\varepsilon)$；把 $N$ 换成上界 $L+1.42+\log_2(L+5.74)$ 之后，$L(\Pi-1)$ 展开的每一项都是正的，且在 $L\ge10$ 上随 $L$ 递减（把两个分母展开成几何级数之后，每一项是 $\varepsilon^p$（$p\ge1$）乘以一个正常数与至多 $p+1$ 个因子，每个因子是 $L$ 或 $L+1.42+\log_2(L+5.74)$；$L\ge10$ 时这些因子之积的对数导数不超过 $0.1\,(p+1)\le0.2\,p<p\ln2$），所以在 $L=10$ 处取最大。合起来 $\mathcal C(\varepsilon)\le52.781\le53$。直接算出的 $\mathcal C(\varepsilon)$ 在 $\varepsilon=2^{-10}$ 处最大，是 $52.7157\ldots$，$\varepsilon\to0$ 时趋于 $51.2189\ldots$。

$53$ 不是最优的常数：第 2 节在有限个 $\varepsilon$ 上把它降到 $4.575$，第 3 节的形式渐近给出族的临界比的常数 $C_0=2.1746\ldots$。差距来自证明里的粗估：填充的缺口取 $3.71\,\varepsilon$（最优的是约 $2.6083\,\varepsilon$），因为引理 3 (a) 把填充每拍对 $x=-\ln a$ 的拖累估为 $1.41\,\varepsilon$，而在 $a$ 接近 $1$ 时真实的值是 $0.3\,\varepsilon$；另有留给角度的余量 $\varepsilon/100$。这些粗估只影响 $\varepsilon$ 的系数，不影响 $24$。

## 有限个保留率上的证书

第 1 节的常数来自对整个区间 $0<\varepsilon\le2^{-10}$ 一致的估计。对单个的 $\varepsilon$，可以用精确的有理运算直接跟踪五槽族的一拍，看一个具体的态是否进入 $\mathfrak T$。这样得到的结论只对列出的 $\varepsilon$ 成立，但常数好得多。

**证书（计算机辅助的证明）。** 对 $\varepsilon=2^{-L}$（$L=4,5,\dots,40$）以及 $\varepsilon=10^{-2},10^{-3},10^{-4},10^{-6}$，

$$
r_{\mathrm{best}}(1-\varepsilon)\ \ge\ 19-24\,\varepsilon\log_2\frac1\varepsilon-4.575\,\varepsilon .
$$

所用的态在五槽族里、相干取满，填充本征值是最大本征值的 $1-\kappa_0$ 倍，$\kappa_0=(0.3+\mu_*)\varepsilon$，$\mu_*=\tfrac8{5\ln2}$；角度 $\xi_0=0.3\,\varepsilon Z(\mu_*\varepsilon)+0.03\,\varepsilon$，$Z(y)=\sum_{n\ge0}e^{-y2^n}$。这个形状来自第 3 节的形式渐近，$0.03\,\varepsilon$ 是留给角度的余量。$(19-r_0)/\varepsilon-24L$ 在 $\varepsilon=2^{-L}$ 上随 $L$ 单调上升，最大是 $\varepsilon=2^{-40}$ 处的 $4.5746228\ldots$，所以 $4.575$ 的舍入方向是保守的；四个十进的 $\varepsilon$ 上它也不超过 $4.575$。同样的程序也核对了第 1 节定理里的态：在这四十一个 $\varepsilon$ 上，它都在第 $N$ 拍之前进入 $\mathfrak T$，比 $N$ 早一到四拍；其中 $\varepsilon=2^{-L}$（$L=4,\dots,9$）与 $10^{-2}$、$10^{-3}$ 在定理的范围之外（$10^{-3}>2^{-10}$），在那里给出定理之外的点值下界。下表挑出几个 $\varepsilon$。

| $\varepsilon$ | 定理的态：进入的拍／$N$ | 定理的态：$(19-r_0)/\varepsilon-24L$ | 近最优的态：进入的拍 | 近最优的态：$r_0$ | 近最优的态：$(19-r_0)/\varepsilon-24L$ |
| --- | --- | --- | --- | --- | --- |
| $2^{-4}$ | $4$／$8$ | $36.68$ | $7$ | $13.50874822\ldots$ | $-8.1399$ |
| $2^{-7}$ | $8$／$10$ | $45.79$ | $10$ | $17.70655256\ldots$ | $-2.4387$ |
| $2^{-10}$ | $12$／$14$ | $49.87$ | $13$ | $18.76310955\ldots$ | $2.5759$ |
| $2^{-20}$ | $23$／$24$ | $51.22$ | $23$ | $18.99953788\ldots$ | $4.5662$ |
| $2^{-30}$ | $33$／$35$ | $51.22$ | $34$ | $18.99999932\ldots$ | $4.5747$ |
| $2^{-40}$ | $44$／$45$ | $51.22$ | $44$ | $18.99999999\ldots$ | $4.5747$ |
| $10^{-3}$ | $12$／$14$ | $49.85$ | $13$ | $18.75827786\ldots$ | $2.5434$ |

“进入的拍”是区间证书确认态落进 $\mathfrak T$ 的那一拍；$r_0$ 截断到八位小数，两列 $(19-r_0)/\varepsilon-24L$ 向上舍入到所示的位数（它们越大，下界越弱）。定理的态那一列随 $\varepsilon\to0$ 接近第 1 节 $\mathcal C(\varepsilon)$ 的极限 $51.2189\ldots$。

**算法与依赖。** 初态的 $\tan\phi_0$ 与 $\kappa_0$ 向上舍入到有理数（角度变大、填充变小，比值都只变小），权重之比 $4h/\delta$ 作为有理数精确算出；初态半正定、$4g^2=(a+4b)\delta$ 精确成立。然后用 J.5.13 第 1 节 $(h,b,g,\delta)$ 的一拍做区间迭代，$c=1-\varepsilon$ 是精确的有理数，每拍把区间的端点向外舍入到二进的格点上；判据是在整个区间盒上同时有 $\delta\ge h$ 与 $g\ge\lvert b\rvert$，再用 J.5.13 第 1 节的陷阱区域。两套各自独立写成的实现给出相同的进入拍数与相同的前十五位比值。一套的端点在 $2^{-600}$ 的格点上，$\tan\phi_0$ 舍入到 $2^{-200}$，终末区间宽度不超过 $10^{-162}$，全部证书合计不到一秒。另一套用 Python 的分数运算，初值舍入到 $10^{-70}$ 的十进格点，每拍把四个分量同乘一个精确的正有理数（$\mathfrak T$ 是锥，同乘正数不改变成员关系），再把端点舍入到 $2^{-900}$ 的格点，终末宽度不超过 $2\times10^{-255}$，八十二条证书合计约三秒。每条证书至多迭代 $44$ 拍。依赖：J.5.13 第 1 节的一拍与陷阱区域，以及区间运算的包含性质；程序实现了所述的算法，这不是形式验证。余量换成 $0.003\,\varepsilon$ 或更小时，轨道要在鞍点旁停留上千拍，朴素区间的包裹效应使六百位的格点不够，没有给出证书。

## 系数 $24$ 从哪里来

第 1、2 节证明了下界，但没有说明 $19$、$24$ 与 $4.575$ 这些数从哪里来。本节先说 $19$ 的构成，再用两个时间尺度的一阶摄动形式地推出族的临界比的展开。本节是解释与形式渐近，不是证明；它的数值旁证在第 7 节。

**$19=4+3\times5$（解释）。** $c\to1$ 时的临界态由两部分组成。一是块 $W$ 的最大本征向量 $\upsilon$，它在第二份上的份额是 $\sin^2\phi_*=\tfrac15$；单看它，两份的权重之比是 $\tfrac45/\tfrac15=4$，这是纯态的平衡点（第 6 节）。二是第一份里三个填充方向，本征值与最大本征值相同：每个方向给第一份添上一份与最大本征值相等的权重，合第二份权重的 $5$ 倍，却不帮第一份赢。所以权重之比是 $4+3\times5=19$。只许 $k-1$ 个填充方向时，同样的算术给出 $5k-1$（第 6 节）。

**角度的漂移（形式推导）。** 由第 1 节精确的一拍，到 $\varepsilon$ 的一阶，$\phi'-\phi=-\tfrac12\varepsilon\,d\sin2\phi+O(\varepsilon^2)$。在 $\phi_*$ 附近、相干取满时，$\tfrac12\sin2\phi_*=\tfrac25$，$d\approx-\xi+\tfrac34a$，所以

$$
\xi_{n+1}\approx\Bigl(1+\frac{2\varepsilon}5\Bigr)\xi_n-0.3\,\varepsilon a_n .
$$

没有填充时，$\xi=0$ 是一个鞍点：沿 $\xi$ 的方向每拍以 $1+\tfrac{2\varepsilon}5$ 的倍数慢慢离开，时间尺度是 $\tfrac1\varepsilon$；$\xi>0$ 一侧走向 $\mathfrak T$（引理 4），$\xi<0$ 一侧走向第一份胜出。填充在场时，每拍把 $\xi$ 推向第一份 $0.3\,\varepsilon a$。

**填充的寿命（形式推导）。** 把填充本征值与最大本征值之比写成 $1-\kappa$。到一阶，$\kappa_{n+1}=2\kappa_n-0.3\,\varepsilon$：平方使缺口翻倍，去相干每拍把填充向最大本征值拉近 $0.3\,\varepsilon$。取 $\kappa_0=(0.3+\mu)\varepsilon$，则 $\kappa_n=0.3\,\varepsilon+\mu\varepsilon2^n$，$a_n\approx e^{-\mu\varepsilon2^n}$（$\mu\le0$ 时填充追上最大本征值，第一份胜出）。填充约在 $\log_2\tfrac1{\mu\varepsilon}\approx L$ 拍后消失，远短于鞍点的时间尺度 $\tfrac1\varepsilon$；这期间 $\xi$ 被推动的总量是

$$
\sum_n0.3\,\varepsilon a_n\approx0.3\,\varepsilon Z(\mu\varepsilon),\qquad Z(y)=\sum_{n\ge0}e^{-y2^n}=\log_2\frac1y+\frac12-\frac{\gamma_{\mathrm E}}{\ln2}+P(\log_2y)+O(y),
$$

$P$ 是周期为 $1$ 的函数，幅度是 $2\lvert\Gamma(2\pi i/\ln2)\rvert/\ln2=1.573\ldots\times10^{-6}$（梅林变换的标准展开）。临界的态要在填充消失时恰好落在鞍点的稳定方向上，即 $\xi_0\approx0.3\,\varepsilon Z(\mu\varepsilon)$。

**权重之比（形式推导）。** 相干取满时权重之比是 $q(\phi_0)-3\kappa_0/\sin^2\phi_0$；在 $(\phi_*,\kappa=0)$ 处它对 $\phi$ 的导数是 $-80$，对 $\kappa$ 的导数是 $-15$。代入上面的 $\xi_0$ 与 $\kappa_0$，

$$
r(\mu)=19-\varepsilon\bigl(24\,Z(\mu\varepsilon)+4.5+15\mu\bigr)+O\bigl(\varepsilon^2L^2\bigr).
$$

这就是 $24$ 的来源：$24=80\times0.3$，即权重之比对角度的导数乘以填充每拍对角度的推动，再乘以填充在场的拍数 $Z(\mu\varepsilon)\approx L$。对 $\mu$ 取最大，$\mu_*=\tfrac{24}{15\ln2}=\tfrac8{5\ln2}=2.3083\ldots$，得到形式展开

$$
\varrho_{\mathrm{crit}}(1-\varepsilon)=19-24\,\varepsilon\log_2\frac1\varepsilon-C_0\,\varepsilon+O\bigl(\varepsilon^2\log^2\tfrac1\varepsilon\bigr),\qquad C_0=\frac{33}2+\frac{24}{\ln2}\Bigl(1-\gamma_{\mathrm E}-\ln\frac8{5\ln2}\Bigr)=2.1746540533\ldots
$$

$C_0$ 上还叠着一个以 $\log_2\varepsilon$ 为周期、幅度为 $24$ 乘以 $P$ 的幅度、小于 $3.8\times10^{-5}$ 的振荡。最优的形状是 $\kappa_0\approx(0.3+\mu_*)\varepsilon=2.6083\ldots\varepsilon$、$\xi_0\approx0.3\,\varepsilon Z(\mu_*\varepsilon)$；第 2 节的近最优的态就是它再给角度留 $0.03\,\varepsilon$ 的余量。余量使比值少 $80\times0.03\,\varepsilon=2.4\,\varepsilon$，所以那里的 $(19-r_0)/\varepsilon-24L$ 应趋于 $C_0+2.4=4.5746540\ldots$；第 2 节的证书在 $\varepsilon=2^{-40}$ 处是 $4.5746228\ldots$，相差约 $3\times10^{-5}$，在周期项的幅度之内。

**二阶项（形式推导）。** 二阶项里最大的一项是 $\tfrac12q''(\phi_*)\,\xi_0^2=260\,\xi_0^2\approx23.4\,\varepsilon^2L^2$，它使临界比变大；各项合起来的形式估计是 $22.8\,\varepsilon^2L^2$，数值拟合是 $22.6$（第 7 节）。$\varepsilon=10^{-3}$ 时这一项除以 $\varepsilon$ 仍约为 $2.2$，所以 $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ 收敛到 $C_0$ 很慢，这也是 J.5.13 第 9 节用 $(1-c)^p$ 拟合定不出 $p$ 的原因：$19-\varrho_{\mathrm{crit}}$ 不是幂律，是 $\varepsilon\log\tfrac1\varepsilon$。

## 上界一侧

**问题。** 下界一侧，$19-r_{\mathrm{best}}(1-\varepsilon)$ 至多是 $24\,\varepsilon\log_2\tfrac1\varepsilon+53\,\varepsilon$。上界一侧是否也有 $\varepsilon\log\tfrac1\varepsilon$ 阶的修正，即是否有常数 $c_1>0$ 使 $r_{\mathrm{best}}(1-\varepsilon)\le19-c_1\,\varepsilon\log\tfrac1\varepsilon$ 对充分小的 $\varepsilon$ 成立？J.5.13 第 8 节的上界 $19-8\,\varepsilon$（$0<\varepsilon\le\tfrac1{10}$）、$19-9.5\,\varepsilon$（$\varepsilon\le\tfrac1{40}$）、$19-9.9\,\varepsilon$（$\varepsilon\le\tfrac1{200}$）来自只看一拍的界，没有对数项；那里的数值表明加细的一拍界在 $c\to1$ 时接近 $19-10\,\varepsilon$，只看一拍到不了对数项（`NUM`）。本节跟踪约 $\log_2\tfrac1\varepsilon$ 拍，得到对数项，并证明它的系数同样是 $24$。

**结论（手工推导；其中的数值常数用有理数算出）。** 有两条。第一条带显式的适用范围：设 $0<\varepsilon\le2^{-12}$，则

$$
r_{\mathrm{best}}(1-\varepsilon)\ \le\ 19-\tfrac{96}5\,\varepsilon\log_2\frac1\varepsilon+138\,\varepsilon ;
$$

$\varepsilon\le2^{-16}$ 时 $138$ 可以换成 $132$。与第 1 节合起来，对 $0<\varepsilon\le2^{-12}$，

$$
19-24\,\varepsilon L-53\,\varepsilon\ \le\ r_{\mathrm{best}}(1-\varepsilon)\ \le\ 19-\tfrac{96}5\,\varepsilon L+138\,\varepsilon .
$$

例如 $\varepsilon=2^{-12}$ 时 $18.91674\le r_{\mathrm{best}}(1-\varepsilon)\le18.97745$，而 $19-9.9\,\varepsilon$ 是 $18.99759$。在 $\varepsilon\le2^{-12}$ 上这个上界总比 $19-9.9\,\varepsilon$ 小，因为 $L\ge12$ 时 $\tfrac{96}5L-138\ge92.4$。第二条给出对数项的系数，适用范围不显式：存在 $\varepsilon_0>0$，使 $0<\varepsilon<\varepsilon_0$ 时

$$
r_{\mathrm{best}}(1-\varepsilon)\ \le\ 19-24\,\varepsilon\log_2\frac1\varepsilon+174\,\varepsilon .
$$

与第 1 节合起来，

$$
r_{\mathrm{best}}(1-\varepsilon)=19-24\,\varepsilon\log_2\frac1\varepsilon+O(\varepsilon),\qquad \lim_{\varepsilon\to0^+}\frac{19-r_{\mathrm{best}}(1-\varepsilon)}{\varepsilon\log_2\frac1\varepsilon}=24 .
$$

第二条里的 $\varepsilon_0$（不超过 $2^{-12}$）没有算出显式的值，论证给出的值极小；带显式适用范围的上界仍是第一条。两条的证明依次在下面。

**记号与归一。** 沿用 J.5.13 第 8 节的 $\Lambda,v,\Pi_\alpha,\gamma_\alpha,U,T_1$、各格上的 $d_i,\pi_i$ 与 $\Sigma_2=\sum_{j\in2}d_j^2$。权重之比、$U$、$T_1$ 都不随态的数乘改变，所以本节把态按最大本征值归一：$\Lambda=1$，$0\le\rho\le I$，于是 $T_1=\operatorname{Tr}A\le4$，$U=\operatorname{Tr}D$，$d_i=\rho_{ii}\le1$。随动坐标里的一拍写成

$$
\rho'=\hat\rho^{\,2},\qquad \hat\rho=\frac{D_\eta(\rho)}{\ell},\qquad D_\eta(\rho)=c\rho+\varepsilon\operatorname{diag}\rho,\qquad \ell=\lambda_{\max}\bigl(D_\eta(\rho)\bigr),
$$

一拍之后仍有 $\Lambda'=1$。$c\le\ell\le1$：$\ell\ge\langle v,D_\eta(\rho)v\rangle=c+\varepsilon\sum_i\pi_id_i\ge c$，而 $\rho\le I$、$\operatorname{diag}\rho\le I$。另记

$$
\mathfrak q=T_1-3,\qquad \mathfrak m_\alpha=\operatorname{Tr}\bigl(\Pi_\alpha(\rho-\rho^2)\bigr)\ \ (\alpha=1,2),\qquad \mathfrak h(U,\mathfrak q)=2U(1-U)(\mathfrak q-U).
$$

第一份的每格 $d_i\ge\mathfrak q$（另外三格都不超过 $1$），$\mathfrak q\le1$。$\mathfrak m_\alpha\ge0$ 量第 $\alpha$ 份离投影有多远，$\rho$ 是投影时为零；$\operatorname{Tr}(\Pi_1\rho^2)=T_1-\mathfrak m_1$，$\operatorname{Tr}(\Pi_2\rho^2)=U-\mathfrak m_2$。下标 $n$ 表示第 $n$ 拍之后的值，$n=0$ 是初态。下面各步对任意一组按份分开的八格成立，所以与门序列无关。

**第一步：一拍里 $U$ 的损失。** 设 $U\le\mathfrak q$。

1. (a) $\sum_i\pi_id_i\ge\mathfrak q(1-U)+\Sigma_2$。第一份上 $d_i\ge\mathfrak q$、$\sum_{i\in1}\pi_i=1-\gamma_2$，所以左边不小于 $\mathfrak q+\sum_{j\in2}\pi_j(d_j-\mathfrak q)$。$\rho\ge vv^{\!\top}$ 给出 $0\le\pi_j\le d_j$，而 $d_j\le U\le\mathfrak q$，系数 $d_j-\mathfrak q\le0$，所以右边在 $\pi_j=d_j$ 处最小。
2. (b) 记 $\mathfrak p=1-\mathfrak q(1-U)-U^2$，$0\le\mathfrak p\le1$。若 $(1+c)(c-\varepsilon U^2)\ge2c^2U$，则

   $$
   U'\ \le\ \frac{c^2(U-\mathfrak m_2)+(1-c^2)U^2}{(1-\varepsilon\mathfrak p)^2}.
   $$

   证明。由 J.5.13 的「一拍后两份的迹」，$U'=\bigl(c^2(U-\mathfrak m_2)+(1-c^2)\Sigma_2\bigr)/\ell^2$，而 $\ell\ge c+\varepsilon\sum_i\pi_id_i\ge c+\varepsilon\bigl(\mathfrak q(1-U)+\Sigma_2\bigr)$。代入之后，右边对 $\Sigma_2$ 的导数与 $(1+c)\bigl(c+\varepsilon\mathfrak q(1-U)-\varepsilon\Sigma_2\bigr)-2c^2(U-\mathfrak m_2)$ 同号；$\Sigma_2\le U^2$、$\mathfrak q(1-U)\ge0$、$\mathfrak m_2\ge0$，所以后者不小于 $(1+c)(c-\varepsilon U^2)-2c^2U\ge0$。于是右边在 $\Sigma_2=U^2$ 处最大，这时 $c+\varepsilon\bigl(\mathfrak q(1-U)+U^2\bigr)=1-\varepsilon\mathfrak p$。
3. (c) 若另有 $\mathfrak h(U,\mathfrak q)\ge\varepsilon U(1-U)$，则

   $$
   U'\ \le\ U-(1-\varepsilon)^2\,\mathfrak m_2-\varepsilon\,\mathfrak h(U,\mathfrak q)+\varepsilon^2U(1-U).
   $$

   证明。$1-U-\mathfrak p=(1-U)(\mathfrak q-U)$，所以 (b) 的分子减去 $U(1-\varepsilon\mathfrak p)^2$ 恰为 $-(1-\varepsilon)^2\mathfrak m_2-\varepsilon\,\mathfrak h+\varepsilon^2U(1-U-\mathfrak p^2)$。在所设条件下它不大于零，除以 $(1-\varepsilon\mathfrak p)^2\le1$ 不会变大。

在 $U=\tfrac15$、$\mathfrak q=\tfrac45$ 处 $\mathfrak h=\tfrac{24}{125}=0.192$：每拍 $U$ 至少减少约 $0.192\,\varepsilon$。

**第二步：$T_1$ 与第一份的不纯度。**

1. (d) $T_1'\ge T_1-\mathfrak m_1-2\varepsilon$。$\ell\le1$，所以 $T_1'\ge\operatorname{Tr}\bigl(\Pi_1D_\eta(\rho)^2\bigr)=c^2(T_1-\mathfrak m_1)+(1-c^2)\sum_{i\in1}d_i^2\ge c^2(T_1-\mathfrak m_1)+\tfrac14(1-c^2)T_1^2$。它减去 $T_1-\mathfrak m_1-2\varepsilon$ 等于 $(1-c^2)\bigl(\tfrac14T_1^2-T_1+\mathfrak m_1\bigr)+2\varepsilon\ge-(1-c^2)+2\varepsilon=\varepsilon^2$。
2. (e) $\mathfrak m_1'\le2\,\mathfrak m_1+\tfrac{8\varepsilon}{1-\varepsilon}$。$\rho'-\rho'^2=\hat\rho^{\,2}-\hat\rho^{\,4}$，而 $0\le t\le1$ 时 $2(t-t^2)-(t^2-t^4)=t(1-t)^2(2+t)\ge0$，所以 $\mathfrak m_1'\le2\operatorname{Tr}\bigl(\Pi_1(\hat\rho-\hat\rho^{\,2})\bigr)$。$\ell(\hat\rho-\rho)=\varepsilon\operatorname{diag}\rho-(\ell-c)\rho$ 是两个夹在 $0$ 与 $\varepsilon I$ 之间的矩阵之差，范数不超过 $\varepsilon$，所以 $\lVert\hat\rho-\rho\rVert\le\tfrac\varepsilon{1-\varepsilon}$。对 $0\le X,Y\le I$，$(X-X^2)-(Y-Y^2)=\tfrac12\bigl((X-Y)(I-X-Y)+(I-X-Y)(X-Y)\bigr)$，$\lVert I-X-Y\rVert\le1$，所以 $\lVert(X-X^2)-(Y-Y^2)\rVert\le\lVert X-Y\rVert$。最后 $\lvert\operatorname{Tr}(\Pi_1Z)\rvert\le4\lVert Z\rVert$。

记 $\mathfrak b=\mathfrak m_{1,0}+\tfrac{8\varepsilon}{1-\varepsilon}$。由 (e)，$\mathfrak m_{1,n}+\tfrac{8\varepsilon}{1-\varepsilon}\le2^n\mathfrak b$，所以 $\sum_{j<n}\mathfrak m_{1,j}\le(2^n-1)\,\mathfrak b$；连同 (d)，

$$
\mathfrak q_n\ \ge\ \mathfrak q_0-(2^n-1)\,\mathfrak b-2\varepsilon n .
$$

第一份的不纯度每拍至多翻倍，所以 $\mathfrak q$ 在约 $\log_2\tfrac1{\mathfrak b}$ 拍里几乎不动；$\mathfrak b>8\varepsilon$，这段时间至多约 $\log_2\tfrac1\varepsilon$ 拍。对数项就从这里来。例如 $\mathfrak b=16\,\varepsilon$ 时，翻倍到 $\tfrac14$ 要 $L-6$ 拍。

**第三步：起初的不纯度。** (f) 对 $0\le\rho\le I$、$\lambda_{\max}(D)<1$，

$$
\mathfrak m_1\ \le\ (4-\operatorname{Tr}\rho)+\frac{1+\lambda_{\max}(D)}{1-\lambda_{\max}(D)}\,\mathfrak m_2 .
$$

证明。记 $\Omega=(I-D)^{-1/2}B^{\!\top}B\,(I-D)^{-1/2}$。$\rho-\rho^2\ge0$ 的第二份对角块给出 $B^{\!\top}B\le D-D^2$，所以 $0\le\Omega\le D$；记 $\Upsilon=D-\Omega\ge0$，则 $\mathfrak m_2=\operatorname{Tr}\bigl((I-D)\Upsilon\bigr)\ge\bigl(1-\lambda_{\max}(D)\bigr)\operatorname{Tr}\Upsilon$。$I-\rho\ge0$ 的舒尔补给出 $I-A\ge B(I-D)^{-1}B^{\!\top}\ge0$，所以 $\operatorname{Tr}(I-A)^2\ge\operatorname{Tr}\bigl(B(I-D)^{-1}B^{\!\top}\bigr)^2=\operatorname{Tr}\Omega^2$。而 $\operatorname{Tr}(A-A^2)=(4-T_1)-\operatorname{Tr}(I-A)^2$，$4-T_1=(4-\operatorname{Tr}\rho)+U$，$\operatorname{Tr}(B^{\!\top}B)=\operatorname{Tr}\bigl((I-D)\Omega\bigr)$，于是

$$
\mathfrak m_1-(4-\operatorname{Tr}\rho)\ \le\ U-\operatorname{Tr}\Omega^2-\operatorname{Tr}\bigl((I-D)\Omega\bigr)=\operatorname{Tr}\Upsilon+\operatorname{Tr}(D\Upsilon)-\operatorname{Tr}\Upsilon^2\ \le\ \bigl(1+\lambda_{\max}(D)\bigr)\operatorname{Tr}\Upsilon .
$$

**第四步：门槛。** (g) 记 $\mathfrak t=\tfrac{4\varepsilon}{25(2-\varepsilon)}$，$\underline U_c=\tfrac15-\mathfrak t$。则 $U_c(c)>\underline U_c$：$\varsigma(\tfrac15-\mathfrak t)=\tfrac15+\tfrac54\mathfrak t^2>\tfrac15$，所以 $\omega_c(\underline U_c)>\tfrac25c+\tfrac1{25}\varepsilon-(1+c)\bigl(\tfrac15-\mathfrak t\bigr)=-\tfrac4{25}\varepsilon+(2-\varepsilon)\,\mathfrak t=0$，而 $\omega_c$ 递减。由定理 U，只要某一拍 $U_n<\underline U_c$，第一份就对之后的每一条门序列胜出。

**第五步：合账。** 设 $0<\varepsilon\le\bar\varepsilon=2^{-12}$，记

$$
\mathfrak r=\tfrac{96}5\,\varepsilon L-138\,\varepsilon .
$$

$L\ge12$，所以 $\mathfrak r>0$；$\varepsilon L$ 在 $(0,2^{-12}]$ 上递增，所以 $\mathfrak r\le\bar{\mathfrak r}=\tfrac{96}5\cdot12\cdot2^{-12}=0.05625$。取一个权重之比 $r_0>19-\mathfrak r$ 的初态与任意一条门序列，要证第一份胜出；这就给出 $r_{\mathrm{best}}(1-\varepsilon)\le19-\mathfrak r$。可以设 $U_0\ge U_c(c)$，否则定理 U 已给出结论。下面的小数都是在 $\bar\varepsilon$、$\bar{\mathfrak r}$ 处取的最坏值，用有理数算出后按安全的方向舍入。

*初态。* $T_{1,0}=r_0U_0\le4$，所以 $U_0<4/(19-\mathfrak r)\le\overline U=0.211152$，$\nu_0=\tfrac{1+U_0}{1-U_0}\le1.535341$；$\mathfrak q_0=r_0U_0-3>\mathfrak q_*$，$\mathfrak q_*=(19-\mathfrak r)\,\underline U_c-3\ge0.788379$。记 $\mathfrak s=4-\operatorname{Tr}\rho_0$，它可正可负。$4-\mathfrak s=T_{1,0}+U_0>(20-\mathfrak r)U_0$，而 $4-20\,\underline U_c=20\,\mathfrak t$，所以

$$
U_0-\underline U_c\ <\ \frac{\mathfrak r\,\underline U_c+20\,\mathfrak t-\mathfrak s}{20-\mathfrak r}.
$$

(f) 与 $\lambda_{\max}(D_0)\le U_0$ 给出 $\mathfrak m_{1,0}\le\mathfrak s+\nu_0\,\mathfrak m_{2,0}\le\mathfrak z$，$\mathfrak z=\mathfrak s_++\nu_0\,\mathfrak m_{2,0}$。并且

$$
-\frac{\mathfrak s}{20-\mathfrak r}-(1-\varepsilon)^2\,\mathfrak m_{2,0}\ \le\ -\frac{\mathfrak z}{20-\mathfrak r} :
$$

$\mathfrak s\ge0$ 时 $\mathfrak z-\mathfrak s=\nu_0\,\mathfrak m_{2,0}$；$\mathfrak s<0$ 时由 $\mathfrak m_{1,0}\ge0$ 有 $\lvert\mathfrak s\rvert\le\nu_0\,\mathfrak m_{2,0}$，$\mathfrak z-\mathfrak s\le2\nu_0\,\mathfrak m_{2,0}$；两种情形都只需 $2\nu_0/(20-\mathfrak r)\le0.154\le(1-\varepsilon)^2$。$\mathfrak z$ 是起初第一份不纯度的一个上界，同一个量也把 $U_0$ 压低；下面要比较的正是这两种效果。

*区域。* 记 $\mathfrak q_{\min}=0.534961$。在 $\underline U_c\le U\le\overline U$、$\mathfrak q_{\min}\le\mathfrak q\le1$ 上：$U\le\mathfrak q$；(b) 的条件成立；$\mathfrak h\ge0.107>\tfrac14\varepsilon\ge\varepsilon U(1-U)$；$\mathfrak h$ 对 $\mathfrak q$ 是线性的，斜率 $2U(1-U)$，对 $U$ 递增，因为 $\partial_U\mathfrak h=2\bigl((1-2U)(\mathfrak q-U)-U(1-U)\bigr)$ 对 $\mathfrak q$ 递增、对 $U$ 递减，在 $(\overline U,\mathfrak q_{\min})$ 处是 $0.0409\ldots>0$。所以在这个区域里 (c) 适用，并且 $U'\le U-\varepsilon\,\mathfrak h+\tfrac14\varepsilon^2<U$。

*主情形：$\mathfrak b\le\tfrac18$。* 取 $\mathfrak N=\lfloor\log_2\tfrac1{4\mathfrak b}\rfloor$。于是 $2^{\mathfrak N}\mathfrak b\le\tfrac14$，$\mathfrak N\ge-\log_2\mathfrak b-3$，并且 $1\le\mathfrak N\le L-5$（因为 $\mathfrak b>8\varepsilon$）。设 $U_n\ge U_c(c)$ 对 $n<\mathfrak N$ 都成立，否则已由定理 U 胜出。对 $n\le\mathfrak N$，第二步给出 $\mathfrak q_n\ge\mathfrak q_*-\tfrac14-2\varepsilon(L-5)\ge\mathfrak q_{\min}$（$\varepsilon(L-5)$ 在 $(0,2^{-12}]$ 上递增）；对 $n$ 归纳，$(U_n,\mathfrak q_n)$ 落在上面的区域里，$U_{n+1}\le U_n$。把 (c) 对 $n<\mathfrak N$ 相加，只留 $n=0$ 的 $\mathfrak m_2$ 项：

$$
U_{\mathfrak N}\ \le\ U_0-(1-\varepsilon)^2\,\mathfrak m_{2,0}-\varepsilon\sum_{n<\mathfrak N}\mathfrak h(U_n,\mathfrak q_n)+\tfrac14\varepsilon^2\,\mathfrak N .
$$

记 $\mathfrak h_*=\mathfrak h(\underline U_c,\mathfrak q_*)$。$\mathfrak h(U_n,\mathfrak q_n)\ge\mathfrak h(\underline U_c,\mathfrak q_n)\ge\mathfrak h_*-\tfrac8{25}\bigl((2^n-1)\,\mathfrak b+2\varepsilon n\bigr)$，所以 $\sum_{n<\mathfrak N}\mathfrak h(U_n,\mathfrak q_n)\ge\mathfrak N\,\mathfrak h_*-\tfrac8{25}\bigl(\tfrac14+\varepsilon\,\mathfrak N^2\bigr)$。再用 $-\mathfrak N\le\log_2\mathfrak b+3$、$\mathfrak b\le\mathfrak z+\tfrac{8\varepsilon}{1-\varepsilon}$ 与初态的两个不等式：

$$
U_{\mathfrak N}-\underline U_c\ <\ \frac{\mathfrak r\,\underline U_c+20\,\mathfrak t-\mathfrak z}{20-\mathfrak r}+\varepsilon\,\mathfrak h_*\Bigl(\log_2\bigl(\mathfrak z+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)+3\Bigr)+\tfrac2{25}\varepsilon+\varepsilon^2\,\mathfrak N\bigl(\tfrac8{25}\mathfrak N+\tfrac14\bigr).
$$

右边对 $\mathfrak z\ge0$ 递减：它的导数不超过 $-\tfrac1{20}+\tfrac{\mathfrak h_*}{8\ln2}<-\tfrac1{20}+0.035$。起初的不纯度越大，对数里少掉的拍数越多，但它压低 $U_0$ 压得更多。所以可以取 $\mathfrak z=0$，得 $U_{\mathfrak N}-\underline U_c<\Psi_\varepsilon$，

$$
\Psi_\varepsilon=\frac{\mathfrak r\,\underline U_c+20\,\mathfrak t}{20-\mathfrak r}+\varepsilon\,\mathfrak h_*\Bigl(6+\log_2\tfrac1{1-\varepsilon}-L\Bigr)+\tfrac2{25}\varepsilon+\varepsilon^2\,\mathfrak N\bigl(\tfrac8{25}\mathfrak N+\tfrac14\bigr).
$$

*$\Psi_\varepsilon<0$。* 展开得 $\mathfrak h_*=\tfrac{24}{125}-\tfrac{162}{25}\mathfrak t-\tfrac8{125}\mathfrak r+\tfrac{14}{25}\mathfrak t\,\mathfrak r+\mathfrak t^2\bigl(\tfrac{102}5-\tfrac45\mathfrak r\bigr)+\mathfrak t^3(36-2\,\mathfrak r)$，所以 $\tfrac{24}{125}-6.5\,\mathfrak t-0.064\,\mathfrak r\le\mathfrak h_*<\tfrac{24}{125}$。用 $\underline U_c<\tfrac15$、$\tfrac1{5(20-\mathfrak r)}=\tfrac1{100}+\tfrac{\mathfrak r}{100(20-\mathfrak r)}$、$\mathfrak r\le\tfrac{96}5\varepsilon L$、$\log_2\tfrac1{1-\varepsilon}\le\tfrac{\varepsilon}{(1-\varepsilon)\ln2}$ 与 $\mathfrak N\le L$。含 $L$ 的两项 $\tfrac1{100}\cdot\tfrac{96}5L$ 与 $-\tfrac{24}{125}L$ 恰好抵消，剩下

$$
\frac{\Psi_\varepsilon}{\varepsilon}\ \le\ -\frac{138}{100}+\mathfrak a_0+\mathfrak a_1\,\varepsilon L+\mathfrak a_2\,\varepsilon L^2 ,
$$

$$
\mathfrak a_0=\frac{16}{5(2-\bar\varepsilon)(20-\bar{\mathfrak r})}+\tfrac{24}{125}\Bigl(6+\frac{\bar\varepsilon}{(1-\bar\varepsilon)\ln2}\Bigr)+\tfrac2{25},\qquad
\mathfrak a_1=\frac{26}{25(2-\bar\varepsilon)}+\tfrac14,\qquad
\mathfrak a_2=\frac{(96/5)^2}{100(20-\bar{\mathfrak r})}+\tfrac8{125}\cdot\tfrac{96}5+\tfrac8{25}.
$$

$\ln2$ 取下界 $0.6931$，得 $\mathfrak a_0\le1.312304$、$\mathfrak a_1\le0.770064$、$\mathfrak a_2\le1.733640$。$\varepsilon L$、$\varepsilon L^2$ 在 $(0,2^{-12}]$ 上递增，在 $\bar\varepsilon$ 处是 $\tfrac{12}{4096}$ 与 $\tfrac{144}{4096}$。所以右边不超过 $-1.38+1.375509<0$，$U_{\mathfrak N}<\underline U_c<U_c(c)$，第一份胜出。

*余下的情形：$\mathfrak b>\tfrac18$。* 这时 $\mathfrak z\ge\mathfrak m_{1,0}>\tfrac18-\tfrac{8\varepsilon}{1-\varepsilon}\ge0.123046$。$(U_0,\mathfrak q_0)$ 在上面的区域里，(c) 给出 $U_1\le U_0-(1-\varepsilon)^2\,\mathfrak m_{2,0}+\tfrac14\varepsilon^2$；连同初态的两个不等式，

$$
U_1-\underline U_c\ <\ \frac{\mathfrak r\,\underline U_c+20\,\mathfrak t-\mathfrak z}{20-\mathfrak r}+\tfrac14\varepsilon^2\ <\ 0 ,
$$

因为 $\tfrac15\bar{\mathfrak r}+\tfrac{16\bar\varepsilon}{5(2-\bar\varepsilon)}+5\bar\varepsilon^2\le0.011641<0.123046$。一拍之后第一份就满足定理 U 的条件。

*$\varepsilon\le2^{-16}$。* 把 $\bar\varepsilon$ 换成 $2^{-16}$、$138$ 换成 $132$，其余各条件照样成立，同样的三个常数给出的和不超过 $1.319265<1.32$。

**这条路的极限（解释）。** 权重之比对 $U$ 的灵敏度是 $100$：$r_0>19-\mathfrak r$ 只把 $U_0$ 压到约 $\tfrac15+\tfrac{\mathfrak r}{100}$ 以下。每拍损失 $0.192\,\varepsilon$、持续约 $L$ 拍，合起来就是 $\tfrac{96}5\,\varepsilon L$。(a) 与 (c) 的等号在一阶上能取到：最大本征向量在两份上的分量都沿当拍顶点标架的向量、第一份其余三个方向的本征值接近最大本征值（相对的差远大于 $\varepsilon$）时，一拍的 $(U'-U)/\varepsilon$ 是 $-0.192$（`NUM`）。所以“每拍的损失乘以拍数”这条路给不出比 $\tfrac{96}5$ 大的系数。第 3 节的族每拍损失 $0.3\,\varepsilon\times\sin2\phi_*=0.24\,\varepsilon$：那里最大本征向量在第二份上的分量沿 $e_1$，是轴标架的向量；在第一份上的分量沿 $\mathbf 1$，与轴标架四个向量的内积平方都是 $\tfrac14$。前一种态每拍损失得少，却过不了填充消失之后的阶段（`NUM`：所试的门序列下这种态的第二份都输）。下面的证明把这一点做成论证：第二份要不输，态就被逼成后一种形状。

**系数 $24$ 的证明。** 想法：第二份不输，就在某一拍逼出第 3 节的族的那种形状（最大本征向量在第二份上的分量沿某个顶点标架的一个向量，在第一份上的分量归一之后在这个标架里各分量都是 $\pm\tfrac12$），而这种形状在三个顶点标架里每拍都至少损失约 $0.24\,\varepsilon$。先用 $U$ 不能下降太多推出亏量之和小，再取亏量小的一拍定出形状，最后用块几乎不动把这个形状传给填充在场的每一拍。下面 $C$ 表示绝对常数，各处可以不同，$C_\star$ 是其中固定的一个；$\lVert\cdot\rVert$ 是算子范数；对角元 $d_i$、$\pi_i$ 都在当拍的八格里取，$v$ 可以是任一个单位的最大本征向量。

记 $\mathfrak w=U\sum_i\pi_id_i-\Sigma_2$，$\mathfrak w_+=\max(\mathfrak w,0)$，$\mathfrak w_-=\max(-\mathfrak w,0)$。

1. (h) 一拍：$U'\le U-c^2\,\mathfrak m_2-2c\varepsilon\,\mathfrak w_++\tfrac{2\varepsilon}c\,\mathfrak w_-+\tfrac{\varepsilon^2}{c^2}\Sigma_2$。证明。记 $\mathfrak o=\sum_i\pi_id_i\in[0,1]$。$U'$ 不超过 $c^2(U-\mathfrak m_2)+(1-c^2)\Sigma_2$ 除以 $(c+\varepsilon\mathfrak o)^2$，而分子减去 $U(c+\varepsilon\mathfrak o)^2$ 等于 $-c^2\mathfrak m_2-2c\varepsilon\,\mathfrak w+\varepsilon^2(\Sigma_2-U\mathfrak o^2)$（用 $1-c^2=2c\varepsilon+\varepsilon^2$）。把它拆成不大于零的 $-c^2\mathfrak m_2-2c\varepsilon\,\mathfrak w_+$ 与不超过 $2c\varepsilon\,\mathfrak w_-+\varepsilon^2\Sigma_2$ 的部分；$(c+\varepsilon\mathfrak o)^2\in[c^2,1]$，前者除以它不会变大，后者至多乘 $c^{-2}$。
2. (i) 三个亏量。记 $\mathfrak S=\sum_{i\in1}(\hat v_1)_i^4\ge\tfrac14$（$\hat v_1$ 是 $\Pi_1v$ 的单位化），

   $$
   \mathfrak R_1=U\gamma_1^2\bigl(\mathfrak S-\tfrac14\bigr),\qquad \mathfrak R_3=(1-U)\bigl(U^2-\Sigma_2\bigr),\qquad \mathfrak d=\mathfrak R_1+\tfrac12U(U-\gamma_2)^2+\mathfrak R_3 .
   $$

   三项都不小于零。若 $U\le\tfrac14$，则 $\mathfrak w\ge\mathfrak d-\tfrac12\bigl(U-\tfrac15\bigr)_+$。证明。$d_i\ge\pi_i$ 给出 $\sum_i\pi_id_i\ge\gamma_1^2\mathfrak S+\sum_{j\in2}\pi_j^2$。记 $\mathfrak F(x)=U\bigl(\tfrac14(1-\sum_jx_j)^2+\sum_jx_j^2\bigr)$（$x$ 取在第二份的四格上），直接展开得恒等式

   $$
   U\Bigl(\gamma_1^2\mathfrak S+\sum_{j\in2}\pi_j^2\Bigr)-\Sigma_2=\tfrac14U(1-U)(1-5U)+\mathfrak R_1+\bigl(\mathfrak F(\pi)-\mathfrak F(d)\bigr)+\mathfrak R_3 .
   $$

   $\mathfrak F$ 是凸的二次式：二次部分 $U\bigl(\tfrac14(\sum_j(\pi_j-d_j))^2+\sum_j(\pi_j-d_j)^2\bigr)\ge\tfrac12U(U-\gamma_2)^2$；一次部分的系数 $\partial_{x_j}\mathfrak F(d)=U\bigl(2d_j-\tfrac12(1-U)\bigr)\le\tfrac12U(5U-1)$，而 $\pi_j-d_j\le0$，所以 $\mathfrak F(\pi)-\mathfrak F(d)\ge\tfrac12U(U-\gamma_2)^2-\tfrac12U(5U-1)_+(U-\gamma_2)$。$U\le\tfrac14$ 时，$\tfrac14U(1-U)(1-5U)\ge-\tfrac{15}{64}\bigl(U-\tfrac15\bigr)_+$，$\tfrac12U(5U-1)_+(U-\gamma_2)\le\tfrac{10}{64}\bigl(U-\tfrac15\bigr)_+$。
3. (j) 块几乎不动。$\lVert\rho'-\rho^2\rVert\le4\varepsilon$：$D_\eta(\rho)-\rho=\varepsilon(\operatorname{diag}\rho-\rho)$ 的范数不超过 $\varepsilon$，所以 $\lVert D_\eta(\rho)^2-\rho^2\rVert\le2\varepsilon$，而 $\lVert\rho'-D_\eta(\rho)^2\rVert=1-\ell^2\le2\varepsilon$。$\rho^2$ 的三个块是 $A$、$B$、$D$ 各减去 $\rho-\rho^2$ 的相应块；$\rho-\rho^2\ge0$ 的对角块的范数不超过 $\mathfrak m_1$、$\mathfrak m_2$，非对角块的范数不超过 $\sqrt{\mathfrak m_1\mathfrak m_2}$。所以 $\lVert D'-D\rVert\le\mathfrak m_2+4\varepsilon$，$\lVert B'-B\rVert\le\sqrt{\mathfrak m_1\mathfrak m_2}+4\varepsilon$。
4. (k) 亏量小的一拍上的形状。设 $0.19\le U\le\tfrac14$，$\mathfrak d\le\chi\le10^{-4}$。则当拍的顶点标架里有一个向量 $\mathbf b$，另有一个在这个标架里各分量都是 $\pm\tfrac12$ 的向量 $\mathbf a$，使

   $$
   \bigl\lVert D-U\,\mathbf b\mathbf b^{\!\top}\bigr\rVert\le C\sqrt\chi,\qquad \bigl\lVert B-\sqrt{U(1-U)}\,\mathbf a\mathbf b^{\!\top}\bigr\rVert\le C\chi^{1/4}.
   $$

   证明。取第二份里 $d_j$ 最大的一格 $j_\star$，$\mathbf b$ 是这一格的标架向量，$\mathfrak l=U-d_{j_\star}$。$\mathfrak R_3=2(1-U)\sum_{j<k}d_jd_k\ge2(1-U)\tfrac U4\,\mathfrak l$，所以 $\mathfrak l\le C\chi$；$\lvert D_{j_\star j}\rvert\le\sqrt{d_{j_\star}d_j}$，于是 $\lVert D-U\mathbf b\mathbf b^{\!\top}\rVert\le2\,\mathfrak l+\sqrt{U\mathfrak l}$。$\tfrac12U(U-\gamma_2)^2\le\chi$ 给出 $0\le U-\gamma_2\le C\sqrt\chi$。写 $B=\mathbf u\,\mathbf b^{\!\top}+B_\perp$，$\mathbf u=B\mathbf b$，$B_\perp\mathbf b=0$；由 $B^{\!\top}B\le D-D^2$，$\lVert B_\perp\rVert^2\le\mathfrak l$，$\lVert\mathbf u\rVert^2\le d_{j_\star}(1-d_{j_\star})\le U(1-U)$。本征方程 $\rho v=v$ 的第二份分量是 $B^{\!\top}\Pi_1v=(I-D)\Pi_2v$；与 $\mathbf b$ 作内积，取 $v$ 的符号使 $v_{j_\star}\ge0$，并用 $v_{j_\star}^2\ge\gamma_2-\mathfrak l$、$\lvert v_j\rvert\le\sqrt{d_j}$，得 $\sqrt{\gamma_1}\,\langle\mathbf u,\hat v_1\rangle\ge(1-U)\sqrt{\gamma_2-\mathfrak l}-\sqrt U\,\mathfrak l$。两边除以 $\sqrt{\gamma_1}$，再用 $\gamma_2\ge U-C\sqrt\chi$、$\gamma_1\le1-U+C\sqrt\chi$，得 $\langle\mathbf u,\hat v_1\rangle\ge\sqrt{U(1-U)}\,(1-C\sqrt\chi)$，连同 $\lVert\mathbf u\rVert\le\sqrt{U(1-U)}$ 得 $\lVert\mathbf u-\sqrt{U(1-U)}\,\hat v_1\rVert^2\le C\sqrt\chi$，即 $\lVert\mathbf u-\sqrt{U(1-U)}\,\hat v_1\rVert\le C\chi^{1/4}$；指数 $\tfrac14$ 就出在这里：内积的误差已是 $\sqrt\chi$ 阶，换成距离再开一次平方根。最后 $\mathfrak S-\tfrac14=\sum_{i\in1}\bigl((\hat v_1)_i^2-\tfrac14\bigr)^2\le C\chi$，所以把 $\hat v_1$ 的各分量换成同号的 $\pm\tfrac12$ 得到的 $\mathbf a$ 满足 $\lVert\hat v_1-\mathbf a\rVert\le C\sqrt\chi$。
5. (l) 第一份。设 $\lVert D-\tfrac15\mathbf b\mathbf b^{\!\top}\rVert\le\mathfrak e_D\le\tfrac1{20}$，$\lVert B-\tfrac25\mathbf a\mathbf b^{\!\top}\rVert\le\mathfrak e_B\le1$，$\mathbf a$、$\mathbf b$ 是单位向量。则 $\bigl\lVert I-A-\tfrac15\mathbf a\mathbf a^{\!\top}\bigr\rVert\le\bigl(\tfrac{19}5-T_1\bigr)_++C(\mathfrak e_B+\mathfrak e_D)$。证明。$\tfrac25\mathbf a\mathbf b^{\!\top}\bigl(I-\tfrac15\mathbf b\mathbf b^{\!\top}\bigr)^{-1}\tfrac25\mathbf b\mathbf a^{\!\top}=\tfrac15\mathbf a\mathbf a^{\!\top}$，所以 $\lVert B(I-D)^{-1}B^{\!\top}-\tfrac15\mathbf a\mathbf a^{\!\top}\rVert\le C(\mathfrak e_B+\mathfrak e_D)$；舒尔补 $I-A\ge B(I-D)^{-1}B^{\!\top}$ 给出 $I-A-\tfrac15\mathbf a\mathbf a^{\!\top}\ge-C(\mathfrak e_B+\mathfrak e_D)I$，而它的迹是 $\tfrac{19}5-T_1$。四阶对称矩阵的本征值都不小于 $-C(\mathfrak e_B+\mathfrak e_D)$ 时，最大的本征值不超过迹加上 $3C(\mathfrak e_B+\mathfrak e_D)$，所以它的范数不超过 $(\tfrac{19}5-T_1)_++C(\mathfrak e_B+\mathfrak e_D)$。
6. (m) 这种形状在每个标架里的 $\mathfrak w$。设 $\lvert U-\tfrac15\rvert\le\mathfrak u\le\tfrac1{20}$，$\lVert I-A-\tfrac15\mathbf a\mathbf a^{\!\top}\rVert\le\mathfrak e_X\le\tfrac12$，$\lVert D-\tfrac15\mathbf b\mathbf b^{\!\top}\rVert\le\mathfrak e_D\le\tfrac1{20}$，其中 $\mathbf b$ 是某个顶点标架 $\mathcal F$ 的向量，$\mathbf a$ 在 $\mathcal F$ 里各分量都是 $\pm\tfrac12$。则不论当拍用三个顶点标架里的哪一个、$v$ 取哪一个最大本征向量，

   $$
   \mathfrak w\ \ge\ \tfrac3{25}-\tfrac14\mathfrak e_X-C(\mathfrak u+\mathfrak e_D).
   $$

   证明。$\sum_i\pi_id_i\ge\gamma_1\min_{i\in1}d_i+\sum_{j\in2}\pi_jd_j$，第一份上 $d_i\ge1-\tfrac15\langle \mathbf f_i,\mathbf a\rangle^2-\mathfrak e_X$（$\mathbf f_i$ 是当拍标架的向量），$\gamma_2\le U$，下面每种情形里右边对 $\gamma_2$ 都递减。三个顶点标架两两互无偏，并且在一个标架里各分量都是 $\pm\tfrac12$ 的向量，恰好是另两个标架之一的某个向量或它的反向。所以只有三种情形。当拍用 $\mathcal F$：$\langle \mathbf f_i,\mathbf a\rangle^2=\tfrac14$，$d_i\ge\tfrac{19}{20}-\mathfrak e_X$；第二份的对角元集中在 $\mathbf b$ 那一格，$\pi_j\le d_j$ 使 $v$ 在第二份上的份额也集中在那一格，$\sum_{j\in2}\pi_jd_j\ge\tfrac15\gamma_2-C\mathfrak e_D$，$\Sigma_2\le U^2$；主项是 $\tfrac{19}{20}U-\tfrac74U^2$。当拍用以 $\pm\mathbf a$ 为向量的那个标架：$d_i\ge\tfrac45-\mathfrak e_X$，第二份的四个对角元都在 $\tfrac1{20}\pm\mathfrak e_D$ 里，$\Sigma_2\le4\bigl(\tfrac1{20}+\mathfrak e_D\bigr)^2$；主项是 $\tfrac45U-\tfrac34U^2-\tfrac1{100}$。当拍用第三个标架：$d_i\ge\tfrac{19}{20}-\mathfrak e_X$，第二份同上；主项是 $\tfrac{19}{20}U-\tfrac9{10}U^2-\tfrac1{100}$。三个主项在 $U=\tfrac15$ 处是 $\tfrac3{25}$、$\tfrac3{25}$、$\tfrac{18}{125}$；$\mathfrak e_X$ 的系数是 $U\gamma_1\le\tfrac14$。

*合账。* 设 $0<\mathfrak r\le24\,\varepsilon L$，有一个权重之比 $r_0>19-\mathfrak r$ 的初态与一条门序列，使第一份不胜出。由定理 U 与 (g)，对每个 $n$ 有 $U_n\ge U_c(c)>\underline U_c$。要证 $\varepsilon$ 充分小时 $\mathfrak r>24\,\varepsilon L-174\,\varepsilon$。「第五步」里初态的各个不等式照样成立（那里只用到 $\mathfrak r$ 小）。

- *第一拍。* $U_0\le\mathfrak q_0$，由 (a)，$\mathfrak w\ge U(1-U)(\mathfrak q-U)\ge0$；(h) 给出 $U_1\le U_0-c^2\mathfrak m_{2,0}+\tfrac18\varepsilon^2$。连同初态的两个不等式与 $U_1>\underline U_c$，得 $\mathfrak z<\tfrac15\mathfrak r+20\,\mathfrak t+3\varepsilon^2\le C\varepsilon L$。于是 $\lvert\mathfrak s\rvert$、$\mathfrak m_{1,0}$、$\mathfrak m_{2,0}$、$\mathfrak b$ 与 $\lvert U_0-\tfrac15\rvert$、$\lvert T_{1,0}-\tfrac{19}5\rvert$ 都不超过 $C\varepsilon L$。
- *$U$ 留在 $\tfrac15$ 附近。* 取 $0<\mathfrak y\le\tfrac1{10}$，$H=\lfloor\mathfrak y/\varepsilon\rfloor$。由 (h) 与 (i)，只要 $U_n\le\tfrac14$，就有

  $$
  c^2\,\mathfrak m_{2,n}+2c\varepsilon\,\mathfrak d_n\ \le\ U_n-U_{n+1}+2\varepsilon\bigl(U_n-\tfrac15\bigr)_++\tfrac18\varepsilon^2 .
  $$

  特别地 $\bigl(U_{n+1}-\tfrac15\bigr)_+\le(1+2\varepsilon)\bigl(U_n-\tfrac15\bigr)_++\tfrac18\varepsilon^2$，对 $n\le H$ 归纳得 $\lvert U_n-\tfrac15\rvert\le C\varepsilon L$。把上式对 $n<H$ 相加：$\sum_{n<H}\mathfrak m_{2,n}\le C_\star\varepsilon L$，$\sum_{n<H}\mathfrak d_n\le C_\star L$。
- *亏量小的一拍。* 取 $\chi\le10^{-4}$，并设 $H>C_\star L/\chi$。则有 $\hat n<H$ 使 $\mathfrak d_{\hat n}\le\chi$（$H$ 拍的亏量之和不超过 $C_\star L$，而 $H\chi>C_\star L$，所以不可能每拍都超过 $\chi$）；(k) 给出这一拍的标架 $\mathcal F$ 里的 $\mathbf b$ 与 $\mathbf a$。由 (j)，对 $0\le n\le H$，$\lVert D_n-D_{\hat n}\rVert\le\sum_{j<H}(\mathfrak m_{2,j}+4\varepsilon)\le C_\star\varepsilon L+4\,\mathfrak y$，$\lVert B_n-B_{\hat n}\rVert\le\bigl(\sum_{j<H}\mathfrak m_{1,j}\bigr)^{1/2}\bigl(\sum_{j<H}\mathfrak m_{2,j}\bigr)^{1/2}+4\,\mathfrak y\le C\sqrt{\varepsilon L}+4\,\mathfrak y$；这里 $\sum_{j<H}\mathfrak m_{1,j}\le4+2\,\mathfrak y$ 来自 (d)。所以对 $0\le n\le H$，

  $$
  \bigl\lVert D_n-\tfrac15\mathbf b\mathbf b^{\!\top}\bigr\rVert+\bigl\lVert B_n-\tfrac25\mathbf a\mathbf b^{\!\top}\bigr\rVert\ \le\ \Phi,\qquad \Phi=C\bigl(\chi^{1/4}+\mathfrak y+\sqrt{\varepsilon L}\bigr).
  $$

- *填充在场的那些拍。* $\mathfrak b\le C\varepsilon L<\tfrac1{10}$，取 $\mathfrak N=\lfloor\log_2\tfrac1{5\mathfrak b}\rfloor$（与第五步的 $\mathfrak N$ 不同），于是 $1\le\mathfrak N<L\le H$（$\mathfrak b>8\varepsilon$；$H>C_\star L/\chi$，可设 $C_\star\ge1$），$2^{\mathfrak N}\mathfrak b\le\tfrac15$，$\mathfrak N\ge-\log_2\mathfrak b-\log_25-1$。对 $n\le\mathfrak N$，第二步给出 $\tfrac{19}5-T_{1,n}\le2^n\mathfrak b+C\varepsilon L$，(l) 给出 $\lVert I-A_n-\tfrac15\mathbf a\mathbf a^{\!\top}\rVert\le2^n\mathfrak b+C(\Phi+\varepsilon L)$，(m) 给出

  $$
  \mathfrak w_n\ \ge\ \tfrac3{25}-\tfrac14\,2^n\mathfrak b-C\Phi\qquad(n<\mathfrak N),
  $$

  不论对手这一拍用哪个标架（$\varepsilon L\le\Phi$）。$\Phi$ 小时右边为正。
- *相加。* 把 (h) 对 $n<\mathfrak N$ 相加，只留 $n=0$ 的 $\mathfrak m_2$ 项，并用 $\sum_{n<\mathfrak N}2^n\mathfrak b\le\tfrac15$：

  $$
  U_{\mathfrak N}\ \le\ U_0-c^2\,\mathfrak m_{2,0}-2c\varepsilon\Bigl(\bigl(\tfrac3{25}-C\Phi\bigr)\mathfrak N-\tfrac1{20}\Bigr)+\tfrac18\varepsilon^2L .
  $$

  同「第五步」：代入 $-\mathfrak N\le\log_2\bigl(\mathfrak z+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)+\log_25+1$ 与初态的两个不等式，右边对 $\mathfrak z$ 递减（$-\tfrac1{20}+\tfrac{0.24}{8\ln2}<0$），取 $\mathfrak z=0$；再用 $U_{\mathfrak N}>\underline U_c$：

  $$
  \frac{\mathfrak r}{5(20-\mathfrak r)}\ >\ \tfrac6{25}\,\varepsilon L-\Bigl(\tfrac6{25}\bigl(4+\log_25\bigr)+\tfrac1{10}+\tfrac2{25}\Bigr)\varepsilon-C\Phi\,\varepsilon L-C\varepsilon^2L .
  $$

  括号里的数小于 $1.698$。乘以 $5(20-\mathfrak r)=100-5\,\mathfrak r\ge100-120\,\varepsilon L$：$\mathfrak r>24\,\varepsilon L-169.8\,\varepsilon-C\Phi\,\varepsilon L-C\varepsilon^2L^2$。
- *参数。* 取 $\mathfrak y=(\varepsilon L)^{1/5}$，$\chi=2C_\star\mathfrak y^4$。这时 $C_\star L/\chi=\mathfrak y/(2\varepsilon)<H$，$\Phi\le C(\varepsilon L)^{1/5}$，所以 $C\Phi\,\varepsilon L+C\varepsilon^2L^2\le C\varepsilon\cdot\varepsilon^{1/5}L^{6/5}$，$\varepsilon$ 充分小时小于 $4\,\varepsilon$；上面用到的“$C\varepsilon L$ 小”“$\Phi$ 小”“$\chi\le10^{-4}$”“$\mathfrak y\le\tfrac1{10}$”也都成立。于是 $\mathfrak r>24\,\varepsilon L-174\,\varepsilon$。取 $\mathfrak r=24\,\varepsilon L-174\,\varepsilon$（$\varepsilon$ 小时它在 $(0,24\,\varepsilon L]$ 里）就得到矛盾，所以权重之比大于 $19-24\,\varepsilon L+174\,\varepsilon$ 的一份对每一条门序列都胜出。$\varepsilon_0$ 之所以小，是因为要 $(\varepsilon L)^{1/5}$ 小过一个绝对常数。

## 随机门下的典型行为

$r_{\mathrm{best}}$ 是对每一条门序列都要成立的常数：对手可以挑最坏的门序列，例如一直用带符号置换的门，这时 $c\to1$ 也要近 $19$ 倍的领先。J.5 的模型里门每拍独立均匀地从 $64$ 个里抽取。本节说明，门随机、初态近纯时情形完全不同：多数的一份几乎总是胜出。直觉是这样的：最坏的序列一直让同一行当拍，填充方向的推动每拍同向；随机门下三行轮流当拍，最大本征向量在第二份上的份额 $\gamma_2$ 的漂移在三行上平均之后只剩一个只依赖 $\gamma_2$ 的量，它把 $\gamma_2<\tfrac12$ 推向 $0$。

**模型（手工推导，取自 J.5）。** 在随动坐标里，带跨叶相干的八维态的一拍是 $\rho\mapsto\Theta(E_a(\rho))$，$E_a$ 在“两叶 × 第 $a$ 行的顶点标架”这组基上去相干（即 J.5 结论 8 第 4 条证明里的 $\mathbb E_a$：两个对角块上是单叶的 $E_a$，跨叶块乘以 $c$）：$E_a(\rho)=c\rho+\varepsilon\operatorname{diag}_a\rho$，$\operatorname{diag}_a\rho$ 是 $\rho$ 在这组基下的对角部分。当拍的行 $a_n$ 是三行上的马尔可夫链：留在原行的概率 $\tfrac12$，换到另外两行各 $\tfrac14$；第一份始终是起初的 $A$。只用带符号置换的门时当拍的一直是轴的那一行。记第 $a$ 行的顶点标架为 $w^{(a)}_1,\dots,w^{(a)}_4$，$\pi_j$ 为最大本征向量 $v$ 在当拍八格上的坐标的平方（J.5.13 第 8 节的记号，这里八格都用），$Q_a^{(\alpha)}=\sum_{j\in\alpha}\pi_j^2$（$\alpha=1,2$ 是两份），$Q_a=Q_a^{(1)}+Q_a^{(2)}$。

**三行平均的四次恒等式（手工推导）。** 对四维的任意向量 $x$，

$$
\frac13\sum_{a}\sum_{i=1}^4\bigl\langle w^{(a)}_i,x\bigr\rangle^4=\frac12\lVert x\rVert^4 .
$$

证明。轴标架给出 $\sum_ix_i^4$。两个半整标架合起来是八条半整线 $\tfrac12(\pm1,\pm1,\pm1,\pm1)$（不计正负号）；对十六个符号向量 $s$ 平均，$(\sum_is_ix_i)^4$ 的平均是 $3\lVert x\rVert^4-2\sum_ix_i^4$，所以八条线上的和是 $\tfrac12\bigl(3\lVert x\rVert^4-2\sum_ix_i^4\bigr)$。合起来是 $\tfrac32\lVert x\rVert^4$。单独一行不成立：$x=e_1$ 时三行分别给出 $1,\tfrac14,\tfrac14$。

**平均漂移（手工推导）。** 设 $\rho=vv^{\!\top}$ 是纯态。到 $\varepsilon$ 的一阶，$E_a(\rho)$ 的最大本征向量是 $v+\tfrac\varepsilon cP_\perp\operatorname{diag}_a(\rho)v$，它的第 $j$ 个坐标是 $v_j\bigl(1+\tfrac\varepsilon c(\pi_j-Q_a)\bigr)$，所以一拍之后 $\gamma_2$ 变为 $\gamma_2+\varepsilon f_a(v)+O(\varepsilon^2)$，

$$
f_a(v)=2\bigl(Q_a^{(2)}-\gamma_2Q_a\bigr).
$$

把四次恒等式用于 $\Pi_\alpha v$（看成四维的向量），得 $\tfrac13\sum_aQ_a^{(\alpha)}=\tfrac12\gamma_\alpha^2$，所以三行平均的漂移只依赖 $\gamma_2$：

$$
\bar f(\gamma_2)=\frac13\sum_af_a=\gamma_2(1-\gamma_2)(2\gamma_2-1),\qquad \bar f'\in\bigl[-1,\tfrac12\bigr],\qquad \max_{[0,1]}\lvert\bar f\rvert=\frac{\sqrt3}{18}.
$$

慢时间 $t=\varepsilon n$ 里，平均方程 $\dot\gamma=\bar f(\gamma)$ 的解 $\bar\gamma(t)$ 满足 $\tfrac{d}{dt}\ln\frac{(1-2\bar\gamma)^2}{\bar\gamma(1-\bar\gamma)}=1$：$\gamma_2<\tfrac12$ 时 $\bar\gamma$ 单调地流向 $0$，$\gamma_2>\tfrac12$ 时流向 $1$，$\tfrac12$ 是不稳定的平衡点。$\pi_j$ 是在当拍那一行的标架里量的，标架每拍都换，所以八格上没有封闭的常微分方程；三行平均之后封闭的只有 $\gamma_2$。

**定理 T（手工推导；用到两条文献结果）。** 设 $0<\varepsilon\le\tfrac1{20}$，门每拍独立均匀地抽取，起始的当拍行任意。设初态 $\rho_0$（以 $\operatorname{Tr}\rho_0=1$ 归一）满足 $\lambda_\perp=1-\Lambda\le2\varepsilon^2$（纯态满足），$\gamma_2$ 是它的最大本征向量在第二份上的份额。

- (a) 若 $\gamma_2\le\tfrac1{10}$，第一份对每一条门序列都胜出。
- (b) 若 $\tfrac1{10}<\gamma_2<\tfrac12$，记 $s=\tfrac12-\gamma_2$，$t_*=\ln\dfrac{64\gamma_2(1-\gamma_2)}{9(1-2\gamma_2)^2}\le2\ln\dfrac2{3s}$（平均方程从 $\gamma_2$ 流到 $\tfrac1{10}$ 所用的慢时间）。若 $\varepsilon\le s/\bigl(800(t_*+1)\bigr)$，则

  $$
  \Pr(\text{第一份胜出})\ \ge\ 1-2\exp\Bigl(-\frac{s^2}{1720\,\varepsilon(t_*+1)}\Bigr).
  $$

两份对调：$\gamma_2>\tfrac12$ 时第二份以同样的概率胜出。

**引理 1（一拍，手工推导）。** 设 $0<\varepsilon\le\tfrac1{20}$，$\lambda_\perp\le2\varepsilon^2$，当拍的行任意。记 $t_\varepsilon=(\varepsilon+c\lambda_\perp)/(c(1-\lambda_\perp))$；$\lambda_\perp=2\varepsilon^2$ 时 $t_\varepsilon/\varepsilon$ 对 $\varepsilon$ 递增，在 $\varepsilon=\tfrac1{20}$ 处是 $1.15842\ldots$，所以总有 $t_\varepsilon\le1.159\,\varepsilon$。则一拍之后：

1. $\lambda_\perp'\le t_\varepsilon^2\le1.342\,\varepsilon^2\le2\varepsilon^2$，最大本征值是单重的；
2. 一拍之后的最大本征向量 $v'$（取号使 $\langle v',v\rangle\ge0$）满足 $\lVert v'-v\rVert\le0.562\,\varepsilon$；
3. $\lvert\gamma_2(v')-\gamma_2(v)-\varepsilon f_a(v)\rvert\le1.49\,\varepsilon^2$。

证明。写 $\rho=\Lambda vv^{\!\top}+\rho_\perp$，$\rho_\perp\succeq0$，$\rho_\perp v=0$，$\operatorname{Tr}\rho_\perp=\lambda_\perp$；$E_a(\rho)=c\Lambda vv^{\!\top}+\mathcal E$，$\mathcal E=c\rho_\perp+\varepsilon\operatorname{diag}_a\rho$，$\lVert\mathcal E\rVert\le c\lambda_\perp+\varepsilon$。记 $E_a(\rho)$ 的本征值为 $\hat\Lambda=\hat\Lambda_1\ge\hat\Lambda_2\ge\dots$。第 1 条：$\hat\Lambda\ge\langle v,E_a(\rho)v\rangle\ge c(1-\lambda_\perp)$；$\operatorname{Tr}E_a(\rho)=1$，所以其余本征值之和不超过 $\varepsilon+c\lambda_\perp$。平方之后 $\lambda_\perp'=\sum_{i\ge2}\hat\Lambda_i^2/\sum_i\hat\Lambda_i^2\le(\sum_{i\ge2}\hat\Lambda_i)^2/\hat\Lambda^2\le t_\varepsilon^2$。$\hat\Lambda\ge0.945$，其余每个本征值不超过 $0.055$，所以最大本征值是单重的。第 2 条：写 $v'=\iota v+z$，$z\perp v$，$\iota=\sqrt{1-\lVert z\rVert^2}\ge0$。把 $E_a(\rho)v'=\hat\Lambda v'$ 投到 $v^\perp$ 上，得 $z=P_\perp\mathcal Ev'/\hat\Lambda$。$\rho_\perp v=0$ 给出 $P_\perp\mathcal Ev=\varepsilon P_\perp\operatorname{diag}_a(\rho)v$，它的模是对角元 $\rho_{jj}\in[0,1]$ 在权重 $\pi_j$ 下的标准差乘以 $\varepsilon$，不超过 $\varepsilon/2$。所以 $\hat\Lambda\lVert z\rVert\le\varepsilon/2+\lVert\mathcal E\rVert\lVert z\rVert$，即

$$
\lVert z\rVert\le\zeta_\varepsilon=\frac{\varepsilon/2}{c(1-\lambda_\perp)-c\lambda_\perp-\varepsilon}\le0.5615\,\varepsilon ,\qquad \lVert v'-v\rVert=\sqrt{2-2\iota}\le0.562\,\varepsilon .
$$

第 3 条：由 $\iota^2=1-\lVert z\rVert^2$，

$$
\gamma_2(v')-\gamma_2(v)=\frac{2\iota^2}{\hat\Lambda}\bigl\langle\Pi_2v,P_\perp\mathcal Ev\bigr\rangle+\frac{2\iota}{\hat\Lambda}\bigl\langle P_\perp\Pi_2v,\mathcal Ez\bigr\rangle+\bigl(\langle z,\Pi_2z\rangle-\gamma_2\lVert z\rVert^2\bigr).
$$

第一项里 $\langle\Pi_2v,P_\perp\operatorname{diag}_a(\rho)v\rangle=\sum_{j\in2}\pi_j\rho_{jj}-\gamma_2\sum_j\pi_j\rho_{jj}$；代入 $\rho_{jj}=\Lambda\pi_j+(\rho_\perp)_{jj}$，它与 $\Lambda(Q_a^{(2)}-\gamma_2Q_a)$ 之差是两个各不超过 $\lambda_\perp$ 的非负量之差。又 $Q_a^{(2)}-\gamma_2Q_a=\gamma_1Q_a^{(2)}-\gamma_2Q_a^{(1)}$，$Q_a^{(\alpha)}\in[\tfrac14\gamma_\alpha^2,\gamma_\alpha^2]$，所以 $\lvert Q_a^{(2)}-\gamma_2Q_a\rvert\le\max(\gamma_1\gamma_2^2,\gamma_1^2\gamma_2)\le\tfrac4{27}$；$\hat\Lambda\in[c\Lambda,1]$ 给出 $\iota^2\Lambda/\hat\Lambda-1\in[-(\zeta_\varepsilon^2+\lambda_\perp),\ \varepsilon/c]$。第二项不超过 $(c\lambda_\perp+\varepsilon)\zeta_\varepsilon/\hat\Lambda$（$\lVert P_\perp\Pi_2v\rVert=\sqrt{\gamma_1\gamma_2}\le\tfrac12$），第三项不超过 $\zeta_\varepsilon^2$。合起来

$$
\bigl\lvert\gamma_2(v')-\gamma_2(v)-\varepsilon f_a(v)\bigr\rvert\le\frac8{27}\cdot\frac{\varepsilon^2}c+\frac{2\varepsilon\lambda_\perp}{c(1-\lambda_\perp)}+\zeta_\varepsilon^2+\frac{(c\lambda_\perp+\varepsilon)\zeta_\varepsilon}{c(1-\lambda_\perp)} .
$$

取 $\lambda_\perp=2\varepsilon^2$，右边除以 $\varepsilon^2$ 随 $\varepsilon$ 递增，在 $\varepsilon=\tfrac1{20}$ 处是 $1.4891\ldots$，所以不超过 $1.49\,\varepsilon^2$；$\varepsilon\to0$ 时它趋于 $\tfrac8{27}+\tfrac14+\tfrac12\approx1.046$。

**引理 2（手工推导）。** 记 $\tilde f_a=f_a-\bar f(\gamma_2)$。则 $\sum_a\tilde f_a=0$（四次恒等式），

$$
\lvert\tilde f_a\rvert\le\tfrac12\gamma_2(1-\gamma_2)\max(1+\gamma_2,\,2-\gamma_2)\le\frac1{3\sqrt3}<0.1925,
$$

且对固定的行，$\tilde f_a$ 作为 $v$ 的函数是 $5$-李普希茨的。证明。写 $Q_a^{(\alpha)}=\gamma_\alpha^2(\tfrac12+\theta_\alpha)$，$\theta_\alpha\in[-\tfrac14,\tfrac12]$，则 $\tilde f_a=2\gamma_1\gamma_2(\gamma_2\theta_2-\gamma_1\theta_1)$，由此得第一条界。$f_a$ 对 $\pi_j$ 的偏导数在第二份的格上是 $2\bigl(2\pi_j(1-\gamma_2)-Q_a\bigr)\in[-2,1]$，在第一份的格上是 $-4\gamma_2\pi_j$，绝对值都不超过 $2$；$\lVert\Delta\pi\rVert_1\le\lVert\Delta(vv^{\!\top})\rVert_1\le2\lVert\Delta v\rVert$，$\lvert\Delta\gamma_2\rvert\le\lVert\Delta v\rVert$，$\lvert\bar f'\rvert\le1$，合计 $4+1=5$。

**定理 T 的证明。**

- 一直贴近纯态。由引理 1 第 1 条归纳，对每一条门序列都有 $\lambda_{\perp,n}\le2\varepsilon^2$；最大本征值一直单重，$v_n$ 除正负号外唯一，而 $\gamma_2$ 与 $f_a$ 只依赖 $v$ 的坐标的平方。
- 一拍的分解。记 $\gamma_{2,n}$ 为第 $n$ 拍之后的份额，$a_{n+1}$ 为第 $n+1$ 拍当拍的行，$a_0$ 为定理里起始的当拍行。由引理 1、2，$\gamma_{2,n+1}=\gamma_{2,n}+\varepsilon\bar f(\gamma_{2,n})+\varepsilon\tilde f_{a_{n+1}}(v_n)+R_n$，$\lvert R_n\rvert\le1.49\,\varepsilon^2$，$\lVert v_{n+1}-v_n\rVert\le0.562\,\varepsilon$。
- 泊松方程与鞅。转移算子 $\mathcal KF(a)=\tfrac14F(a)+\tfrac14\sum_bF(b)$ 在三行上和为零的函数上恰是乘以 $\tfrac14$，所以 $\hat f_k=\tfrac43\tilde f_{\cdot}(v_k)$ 满足 $\hat f_k-\mathcal K\hat f_k=\tilde f_{\cdot}(v_k)$。$v_k$ 只依赖 $a_1,\dots,a_k$，而给定过去时 $a_{k+1}$ 服从 $\mathcal K(a_k,\cdot)$，所以 $\mathcal D_{k+1}=\hat f_k(a_{k+1})-\mathcal K\hat f_k(a_k)$ 是鞅差，并且

  $$
  \sum_{k=0}^{m-1}\tilde f_{a_{k+1}}(v_k)=\mathcal M_m+\tfrac13\tilde f_{a_0}(v_0)-\tfrac13\tilde f_{a_m}(v_{m-1})+\tfrac13\sum_{k=1}^{m-1}\bigl(\tilde f_{a_k}(v_k)-\tilde f_{a_k}(v_{k-1})\bigr),\qquad \mathcal M_m=\sum_{k<m}\mathcal D_{k+1}.
  $$

  边界项不超过 $\tfrac23\cdot0.393=0.262$，李普希茨项每拍不超过 $\tfrac53\cdot0.562\,\varepsilon$；鞅增量落在可预测的区间 $[\min_b\hat f_k(b)-\mathcal K\hat f_k(a_k),\ \max_b\hat f_k(b)-\mathcal K\hat f_k(a_k)]$ 里，长度不超过 $\tfrac43\cdot2\cdot0.393=1.048$。这里的 $0.393$ 是引理 2 的 $\tfrac1{3\sqrt3}$ 的一个宽松的上界，常数没有优化。
- 与平均方程比较。记 $\bar\gamma_n=\bar\gamma(\varepsilon n)$，它满足 $\bar\gamma_{n+1}=\bar\gamma_n+\varepsilon\bar f(\bar\gamma_n)+\tau_n$，欧拉步的局部误差 $\lvert\tau_n\rvert\le\tfrac12\varepsilon^2\sup\lvert\bar f\bar f'\rvert\le\tfrac{\sqrt3}{36}\varepsilon^2<0.0482\,\varepsilon^2$。记 $\digamma_n=\gamma_{2,n}-\bar\gamma_n$，$\Delta_n=\varepsilon\tilde f_{a_{n+1}}(v_n)+R_n-\tau_n$，$\Xi_n=\sum_{k<n}\Delta_k$，$\Xi^*=\max_{n\le n_*}\lvert\Xi_n\rvert$，$Y_n=\digamma_n-\Xi_n$。由中值定理 $\digamma_{n+1}=(1+\varepsilon\bar f'_n)\digamma_n+\Delta_n$，$\bar f'_n\in[-1,\tfrac12]$ 是 $\bar f'$ 在 $\gamma_{2,n}$ 与 $\bar\gamma_n$ 之间某处的值；于是 $Y_{n+1}=(1+\varepsilon\bar f'_n)Y_n+\varepsilon\bar f'_n\Xi_n$。用 $0<1+\varepsilon\bar f'_n\le1+\tfrac\varepsilon2$ 与 $\lvert\bar f'_n\rvert\le1$，$\lvert Y_{n+1}\rvert\le(1+\tfrac\varepsilon2)\lvert Y_n\rvert+\varepsilon\Xi^*$，$Y_0=0$，所以（离散的格朗沃尔不等式）$\lvert \digamma_n\rvert\le\Xi^*\bigl(2e^{\varepsilon n/2}-1\bigr)$。
- 拍数与确定的部分。令 $n_*=\lceil t_*/\varepsilon\rceil$。$\bar\gamma$ 递减且 $\bar\gamma(t_*)=\tfrac1{10}$，所以 $\bar\gamma_{n_*}\le\tfrac1{10}$。$e^{t_*}=64(\tfrac14-s^2)/(36s^2)\le\tfrac4{9s^2}$，所以 $2e^{\varepsilon n_*/2}-1\le\tfrac4{3s}e^{\varepsilon/2}\le\tfrac{1.367}s$（这里 $\varepsilon\le\tfrac s{800}$）。确定的部分（边界项、余项、欧拉误差与李普希茨项）合计不超过 $0.262\,\varepsilon+(1.49+0.0482+\tfrac53\cdot0.562)\varepsilon^2n_*\le14.2\,\varepsilon(t_*+1)$，由 $\varepsilon\le s/(800(t_*+1))$ 不超过 $0.01775\,s$。
- 随机的部分。由 Azuma–Hoeffding 不等式（Hoeffding 引理用于可预测的区间）与 Doob 极大不等式（文献结果，未在本书形式化：W. Hoeffding，*Probability inequalities for sums of bounded random variables*，J. Amer. Statist. Assoc. 58（1963），[10.1080/01621459.1963.10500830](https://doi.org/10.1080/01621459.1963.10500830)；K. Azuma，*Weighted sums of certain dependent random variables*，Tôhoku Math. J. 19（1967），[10.2748/tmj/1178243286](https://doi.org/10.2748/tmj/1178243286)；R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，鞅一章 Doob 不等式一节），$\Pr\bigl(\max_{m\le n_*}\lvert\mathcal M_m\rvert\ge y\bigr)\le2\exp\bigl(-2y^2/(1.048^2n_*)\bigr)$。取 $y=0.01825\,s/\varepsilon$，用 $\varepsilon^2n_*\le\varepsilon(t_*+1)$，指数不小于 $s^2/(1649\,\varepsilon(t_*+1))$，更不小于定理里的 $s^2/(1720\,\varepsilon(t_*+1))$。
- 收尾。在上面的事件之外，$\Xi^*\le0.01775\,s+0.01825\,s=0.036\,s$，所以 $\lvert \digamma_{n_*}\rvert\le0.036\cdot1.367<0.0493$，$\gamma_{2,n_*}\le0.15$。$\operatorname{Tr}D\le\Lambda\gamma_2+\lambda_\perp$ 给出 $U\le\gamma_2+\lambda_\perp/(1-\lambda_\perp)$，所以 $U_{n_*}\le0.15+0.005/0.995<0.156$。另一方面 $\omega_c(0.16)=0.203196\,c-0.119196$，$c>0.58661$ 时为正；按定义，$\omega_c(U)>0$ 等价于 $\vartheta_c(U)<1$（把 $\vartheta_c(U)<1$ 两边乘开），由 J.5.13 第 8 节的定理 U，它又等价于 $U<U_c(c)$，所以 $U_c(c)>0.16$（这里 $c\ge0.95$）。由定理 U，此后对每一条门序列第一份胜出。(a) 不用概率：$\gamma_2\le\tfrac1{10}$ 时 $U_0\le0.1+0.005/0.995<0.1055<U_c(c)$。

**推论 T′（证明梗概）。** 固定一个初态，设它的最大本征值是单重的，最大本征向量在第二份上的份额 $\tfrac12-s$ 小于 $\tfrac12$。则 $c\to1^-$ 时第一份胜出的概率趋于 $1$。梗概：记 $\Lambda_2$ 为第二大的本征值。对每一条门序列，$\Lambda_2/\Lambda$ 一拍之后不超过 $(\Lambda_2/\Lambda+\varepsilon/c)^2$（$E_a(\rho)$ 的最大本征值不小于 $c\Lambda$，由外尔不等式第二大的不超过 $c\Lambda_2+\varepsilon\Lambda$）；它降到常数以下之后，改用对任意态都成立的 $\lambda_\perp'\le\bigl((\varepsilon+c\lambda_\perp)/(c(1-\lambda_\perp))\bigr)^2$（引理 1 第 1 条的证明没有用到 $\lambda_\perp\le2\varepsilon^2$），它二次地收敛到一个小于 $2\varepsilon^2$ 的不动点，所以 $O(\log\frac1{1-\Lambda_2/\Lambda})+O(\log\log\tfrac1\varepsilon)$ 拍内 $\lambda_\perp\le2\varepsilon^2$。这期间最大本征向量每拍的位移不超过 $(\varepsilon/2)/(c(1-\Lambda_2/\Lambda)-\varepsilon)$，总位移随 $\varepsilon\to0$ 趋于零，份额仍小于 $\tfrac12-\tfrac s2$；再从这一确定的拍起、以任意的当拍行接上定理 T（$s$ 换成 $\tfrac s2$），用马尔可夫性。显式的常数没有写出。

**这个界在数值可及的参数上是空的。** 定理 T 是定性的结论：$c\to1^-$ 时概率趋于 $1$，速率是指数的，过渡带的宽度按 $s\gtrsim\sqrt{\varepsilon t_*}$ 标度。它的显式常数差得很远：界 $1-2\exp(\cdot)$ 只在 $\varepsilon(t_*+1)<s^2/(1720\ln2)$ 时大于零。下表给出定理的条件与界所需的 $\varepsilon$（四位有效数字）。在 $c=0.99,\ 0.999$ 配 $\gamma_2=0.40,\ 0.45,\ 0.48$ 这六组参数上（与下面胜率表的取值相近），条件都不满足；硬代入公式，界在 $-1$ 与 $-0.997$ 之间，不给任何信息。而数值上（`NUM`），下一段的胜率表里 $c=0.99$ 时，$\gamma_2=0.40$ 的两种形状与 $\gamma_2=0.46$ 的随机形状都是 $400$ 局全由第一份胜出，远好于这些常数。

| $\gamma_2$ | 定理的条件：$\varepsilon\le$ | 界大于零：$\varepsilon<$ | 界不小于 $0.9$：$\varepsilon\le$ |
| --- | --- | --- | --- |
| $0.2$ | $1.744\times10^{-4}$ | $3.510\times10^{-5}$ | $8.121\times10^{-6}$ |
| $0.3$ | $7.731\times10^{-5}$ | $1.038\times10^{-5}$ | $2.401\times10^{-6}$ |
| $0.4$ | $2.630\times10^{-5}$ | $1.765\times10^{-6}$ | $4.083\times10^{-7}$ |
| $0.45$ | $1.013\times10^{-5}$ | $3.398\times10^{-7}$ | $7.863\times10^{-8}$ |
| $0.48$ | $3.121\times10^{-6}$ | $4.188\times10^{-8}$ | $9.690\times10^{-9}$ |

**胜率与数据塌缩（`NUM`）。** 纯初态，每格 $400$ 局，标准误不超过 $0.025$，个别格与多局平均相差一个半标准误左右（$c=0.9$、五槽、$\gamma_2=0.40$ 一格用同一程序另跑 $5000$ 局，第一份胜出的比例是 $0.933$，表里是 $0.9525$）；胜负只用定理 U 的证书判定（第一份胜出用 $\operatorname{Tr}D<U_c\cdot\langle x,\rho x\rangle$，$x$ 是数值的最大本征向量，瑞利商是 $\Lambda$ 的下界，所以判定是保守的；第二份胜出用两份对调之后的同一判据），双精度，每局从轴行起步。拍数上限 $2\times10^6$，实际最长约 $2.1\times10^4$ 拍，没有未分出的局。“随机”是两份各取 $S^3$ 上均匀的方向、每局重抽；“五槽”是五槽纯态 $(\sqrt{\gamma_1}\,\tfrac12\mathbf 1,\ \sqrt{\gamma_2}\,e_1)$。下表是第一份胜出的比例。

| $c$，形状 | $\gamma_2=0.40$ | $0.46$ | $0.48$ | $0.49$ | $0.50$ | $0.51$ | $0.52$ | $0.56$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $0.5$，随机 | $0.9675$ | $0.8375$ | $0.7075$ | $0.5875$ | $0.5125$ | $0.37$ | $0.2825$ | $0.095$ |
| $0.9$，随机 | $1$ | $0.97$ | $0.85$ | $0.7175$ | $0.51$ | $0.2675$ | $0.13$ | $0.01$ |
| $0.9$，五槽 | $0.9525$ | $0.65$ | $0.55$ | $0.5075$ | $0.4625$ | $0.385$ | $0.3725$ | $0.14$ |
| $0.99$，随机 | $1$ | $1$ | $0.99$ | $0.9325$ | $0.51$ | $0.07$ | $0.005$ | $0$ |
| $0.99$，五槽 | $1$ | $0.98$ | $0.82$ | $0.64$ | $0.52$ | $0.265$ | $0.13$ | $0.0025$ |
| $0.999$，随机 | $1$ | $1$ | $1$ | $0.9975$ | $0.515$ | $0$ | $0$ | $0$ |
| $0.999$，五槽 | $1$ | $1$ | $1$ | $0.9575$ | $0.5125$ | $0.0525$ | $0.0025$ | $0$ |

$c\to1$ 时曲线变成以 $\gamma_2=\tfrac12$ 为界的台阶，过渡带的宽度正比于 $\sqrt\varepsilon$：取 $\gamma_2=\tfrac12-0.1\sqrt\varepsilon$ 与 $\tfrac12-0.05\sqrt\varepsilon$，$c=0.99,\ 0.999,\ 0.9999$ 三处的胜率几乎相同，随机形状依次是 $0.9225,\ 0.9325,\ 0.9125$ 与 $0.79,\ 0.8225,\ 0.7875$，五槽形状依次是 $0.6875,\ 0.70,\ 0.715$ 与 $0.59,\ 0.57,\ 0.585$。五槽形状的过渡带约宽两到三倍：轴行与半整行推它的方向相反、幅度最大，涨落更大（解释）。另一套各自独立写成的程序在原坐标里施真实的六十四个门，在 $c=0.99,\ 0.999$ 上得到一致的胜率与塌缩。

**$\gamma_2=\tfrac12$ 处。** 换叶对称的纯态 $v=(x,Qx)/\sqrt2$，$Q$ 是负号个数为偶数的带符号置换，对每一条门序列都永远分不出胜负（J.5 结论 8 第 3 条；这一类态见 [J.5.14](appendix-j-s05-s14-klein64-swap-symmetric-class.md#sec-klein64-swap-symmetric-class)），所以定理 T 的 (b) 不能延伸到 $\gamma_2=\tfrac12$。数值上（`NUM`）：六十位精度跑六十拍，偶号的 $Q$ 给出 $\lvert\operatorname{Tr}A-\operatorname{Tr}D\rvert\le8\times10^{-62}$，奇号的 $Q$ 是约 $1.6\times10^{-3}$；双精度下这类态平均在约 $\tfrac{68}\varepsilon$ 拍后被舍入“判出”（$c=0.9$ 时约 $676$ 拍，$c=0.99$ 时约 $6807$ 拍），所以浮点的证书在恰好对称的态上不可信。一般的 $\gamma_2=\tfrac12$ 纯态胜率接近 $\tfrac12$：六个固定的随机形状各 $1000$ 局，$c=0.9$ 时在 $0.427$ 与 $0.565$ 之间，$c=0.999$ 时在 $0.497$ 与 $0.516$ 之间。线性化给出一个启发式的解释：$\gamma_2-\tfrac12$ 按 $e^{t/2}$ 放大一个 $\sqrt\varepsilon$ 量级的涨落，所以胜率是 $\tfrac12+O(\sqrt\varepsilon/\sigma)$，$\sigma$ 是依赖形状的涨落强度，靠近对称族的形状 $\sigma\to0$；这没有证明。

## 低秩的态

第 5 节说明门随机时多数就够。在最坏的门序列下，纯态与秩不超过三的态也只要比 $19$ 小得多的领先：$19$ 里的三个 $5$ 来自三个填充方向（第 3 节），秩至多 $k$ 的态只容得下 $k-1$ 个。记 $r^{(k)}_{\mathrm{best}}(c)$ 为使“秩至多 $k$、权重之比大于 $r$ 的初态对每一条门序列第一份都胜出”成立的 $r$ 的下确界；$k=1$ 是纯态，$k=8$ 就是 $r_{\mathrm{best}}(c)$。本节先给出上界、纯态与秩二秩三的族，再证极限与固定 $c$ 上的下界，最后是逼近 $5k-1$ 的速率：$k=2,3,4$ 的显式下界，$k=2,3$ 的显式上界与系数为 $2k(k-1)$ 的上界，以及这一族的临界比的形式渐近。

**上界（手工推导，定理 U 的推论）。** 以 $\operatorname{Tr}\rho=1$ 归一，秩至多 $k$ 的态有 $\Lambda\ge1/k$，所以 $U=\operatorname{Tr}D/\Lambda\le k\operatorname{Tr}D=k/(1+r)$，$r$ 是权重之比。于是 $r>k/U_c(c)-1$ 时 $U<U_c(c)$，由 J.5.13 第 8 节的定理 U 第一份胜出：

$$
r^{(k)}_{\mathrm{best}}(c)\le\frac k{U_c(c)}-1 ,
$$

右边在 $c\to1^-$ 时趋于 $5k-1$：纯态 $4$，秩二 $9$，秩三 $14$。$k\le4$ 时这正是 $r^{(k)}_{\mathrm{best}}$ 的极限，$k\ge5$ 时极限是 $19$（下面的“全部的 $k$”）。更一般地，初态的最大本征值为 $\Lambda_0$ 时，$r>1/(U_c(c)\Lambda_0)-1$ 就够。与 J.5.13 第 8 节比：秩五起这个界对每个 $c$ 都不如那里的 $r_{\mathrm{pot}}(c)$，因为 $r_{\mathrm{pot}}(c)\le4/U_c(c)<5/U_c(c)-1$；秩四时它在 $c=0.05$ 到 $0.999$ 的十四个点上都小于 $r_{\mathrm{pot}}(c)$（`NUM`，例如 $c=0.9$ 时约 $19.870$ 对 $20.0754$），但仍大于那里加细之后的界（$c=0.9$ 时 $16.7222$）。

**纯态（手工推导）。** 五槽纯态 $v=(\sqrt{\gamma_1}\,\tfrac12\mathbf 1,\ \sqrt{\gamma_2}\,e_1)$ 在五槽族里是 $a=0$、$h=b=\gamma_1/4$、$\delta=\gamma_2$、$g=\tfrac12\sqrt{\gamma_1\gamma_2}$，权重之比是 $\gamma_1/\gamma_2$；$\delta\ge h$ 与 $g\ge\lvert b\rvert$ 都等价于 $\gamma_1/\gamma_2\le4$。所以权重之比不超过 $4$ 的五槽纯态在 $\mathfrak T$ 里，只用带符号置换的门时第一份不胜出（J.5.13 第 1 节），$r^{(1)}_{\mathrm{best}}(c)\ge4$。连同上界，对每个 $0<c<1$，$4\le r^{(1)}_{\mathrm{best}}(c)\le1/U_c(c)-1$，所以 $\lim_{c\to1^-}r^{(1)}_{\mathrm{best}}(c)=4$。权重之比恰为 $4$ 时这是五格等幅的纯态；只用带符号置换的门时当拍的一直是轴行，一拍与五个格的置换可交换，所以永远平局。门随机时这个对称被半整型的门打破：它的 $\gamma_2=\tfrac15$，由定理 T（$s=0.3$），$c\to1^-$ 时第一份胜出的概率趋于 $1$。

**秩二、秩三的族（手工推导）。** 把 J.5.13 第 4 节的构造里三个填充方向换成 $k-1$ 个。在第一份里取对角元为常数、与 $\mathbf 1$ 正交的秩 $k-1$ 的投影 $P_F$（$k=2$：$ff^{\!\top}$，$f=\tfrac12(1,1,-1,-1)$；$k=3$：再加上 $\tfrac12(1,-1,1,-1)$ 方向的投影），$P_{F'}=I_4-\tfrac14J_4-P_F$，考虑

$$
A=x_1P_F+x_2P_{F'}+\tfrac14x_0J_4,\qquad B=g\,\mathbf 1e_1^{\!\top},\qquad D=\delta\,e_1e_1^{\!\top}.
$$

只用带符号置换的门时这一族不变（手工推导，另用符号计算核对）：记 $h=\tfrac14\bigl((k-1)x_1+(4-k)x_2+x_0\bigr)$、$y_i=cx_i+(1-c)h$，一拍（未归一）是 $x_1'=y_1^2$，$x_2'=y_2^2$，$x_0'=y_0^2+4c^2g^2$，$g'=cg(y_0+\delta)$，$\delta'=\delta^2+4c^2g^2$。这里 $x_1,x_2,x_0$ 是 $A$ 在 $P_F$、$P_{F'}$ 与 $\tfrac12\mathbf 1$ 上的本征值，$h$ 是 $A$ 的对角元；在随动坐标里，$32$ 个带符号置换的门给出同一个一拍（在轴标架里去相干，再平方），所以不要求 $P_F$ 在置换下对称。陷阱区域是 $\mathfrak T_k'=\{x_1\le x_0,\ x_2\le x_0,\ \delta\ge h,\ 3g^2\ge V\}$，$V=\tfrac14\sum_im_i(x_i-h)^2$，$(m_1,m_2,m_0)=(k-1,4-k,1)$；在五槽族（$x_1=x_2$）里它退回 $\mathfrak T$ 加上 $b\ge0$。四个条件都是齐次的（一次或二次），所以归一不影响成员关系。

**$\mathfrak T_k'$ 前向不变（手工推导，恒等式另用符号计算核对）。** 设 $k=2,3$，$0\le c\le1$，态在 $\mathfrak T_k'$ 里（连同 $x_i\ge0$、$g\ge0$ 与半正定条件 $4g^2\le x_0\delta$）。只用带符号置换的门时，一拍之后它仍在 $\mathfrak T_k'$ 里。所以进入 $\mathfrak T_k'$ 的态此后永远有 $\delta\ge h$，权重之比 $4h/\delta$ 不超过 $4$，第二份的权重不小于 $\tfrac15$，第一份不胜出。第四个条件的余量 $3g'^2-V'$ 在 $c=0$ 时恒为零；$c>0$ 时它为零恰在五槽族里 $g=b$ 而且 $\delta=h$ 或 $b=0$ 的态上：前者是 J.5.13 第 1 节的对称线，五格等幅的纯态是线上的一点；后者的 $A$ 是 $I_4$ 的倍数，没有跨叶相干。

证明。前三个条件：$0\le y_i\le y_0$ 给出 $x_i'\le x_0'$，而 $\delta'-h'=\delta^2-h^2+c^2(3g^2-V)\ge0$。第四个条件分八步。记 $\tilde x_i=x_i-h$：按重数 $m_i/4$ 加权，它的均值为零、方差为 $V$；再记 $V_3=\tfrac14\sum_im_i\tilde x_i^3$、$V_4=\tfrac14\sum_im_i\tilde x_i^4$。于是 $y_i=h+c\tilde x_i$；由 $x_1,x_2\le x_0$ 得 $\tilde x_0\ge0$，由 $x_i\ge0$ 得 $\tilde x_i\ge-h$。(1) 一拍之后 $h'=\tfrac14\sum_im_iy_i^2+c^2g^2$，其中 $\tfrac14\sum_im_iy_i^2=h^2+c^2V$。把 $x_0'$ 里的 $4c^2g^2$ 单独算出，

$$
V'=4c^2h^2V+4c^3hV_3+c^4(V_4-V^2)+2c^2g^2\bigl(y_0^2-h^2-c^2V\bigr)+3c^4g^4 ,
$$

前三项是 $y_i^2$ 按重数加权的方差。(2) 与 $3g'^2=3c^2g^2(y_0+\delta)^2$ 相减，

$$
3g'^2-V'=c^2\bigl(\mathcal L(g^2)-\mathcal R\bigr),\qquad \mathcal L(g^2)=g^2\bigl(\mathcal B+c^2V-3c^2g^2\bigr),
$$

其中 $\mathcal B=y_0^2+6y_0\delta+3\delta^2+2h^2+c^2V$，$\mathcal R=4h^2V+4chV_3+c^2(V_4-V^2)$。所以只需证 $\mathcal L(g^2)\ge\mathcal R$。(3) $\mathcal L$ 是 $g^2$ 的凹二次式，$\mathcal R$ 不含 $g$；在 $\mathfrak T_k'$ 里 $g^2$ 落在区间 $[\tfrac V3,\ \tfrac14x_0\delta]$ 里（下端是第四个条件，上端是半正定），所以只需看两个端点。(4) 下端 $g^2=\tfrac V3$：$\mathcal L(\tfrac V3)=\tfrac V3\mathcal B$。因为 $y_0\ge0$，$\mathcal B$ 对 $\delta\ge0$ 递增，而 $\mathcal R$ 不含 $\delta$，所以由 $\delta\ge h$ 只需看 $\delta=h$；这时的 $\mathcal B$ 记为 $\mathcal B_h=12h^2+8ch\tilde x_0+c^2\tilde x_0^2+c^2V$，而

$$
\tfrac V3\,\mathcal B_h-\mathcal R=4ch\,S_1+c^2S_2,\qquad S_1=\tfrac23\tilde x_0V-V_3,\qquad S_2=\tfrac13\tilde x_0^2V+\tfrac43V^2-V_4 .
$$

(5) $\tilde x$ 的分布是：权重 $\tfrac14$ 在 $\tilde x_0$ 上，其余的 $\tfrac34$ 是一个两点分布，以概率 $\tfrac{k-1}3$ 取 $\tilde x_1$、以概率 $\tfrac{4-k}3$ 取 $\tilde x_2$，均值是 $-\tfrac13\tilde x_0$，两个概率之积在 $k=2,3$ 时都是 $\tfrac29$。它的二、三、四阶中心矩依次是 $\tfrac29(x_1-x_2)^2$、$\tfrac2{27}(-1)^k(x_1-x_2)^3$、$\tfrac2{27}(x_1-x_2)^4$；例如 $V=\tfrac13\tilde x_0^2+\tfrac16(x_1-x_2)^2$。记 $\tilde x_{\mathrm s}$ 为 $\tilde x_1,\tilde x_2$ 中重数为 $1$ 的那一个（$k=2$ 时是 $\tilde x_1$，$k=3$ 时是 $\tilde x_2$），均值为零给出 $(-1)^k(x_1-x_2)=\tfrac12(3\tilde x_{\mathrm s}+\tilde x_0)$。把 $V,V_3,V_4$ 这样展开后代入，得 $S_1=\tfrac1{12}(x_1-x_2)^2(3\tilde x_0-\tilde x_{\mathrm s})$、$S_2=\tfrac1{24}(x_1-x_2)^2(3\tilde x_0-\tilde x_{\mathrm s})(\tilde x_0+\tilde x_{\mathrm s})$，合起来

$$
4ch\,S_1+c^2S_2=\frac c3\,(x_1-x_2)^2\,(3\tilde x_0-\tilde x_{\mathrm s})\Bigl(h+\frac c8\,(\tilde x_0+\tilde x_{\mathrm s})\Bigr).
$$

(6) 两个因子的符号：由 $\tilde x_{\mathrm s}\le\tilde x_0$ 得 $3\tilde x_0-\tilde x_{\mathrm s}\ge2\tilde x_0\ge0$；由 $\tilde x_0\ge0$ 与 $\tilde x_{\mathrm s}\ge-h$ 得 $h+\tfrac c8(\tilde x_0+\tilde x_{\mathrm s})\ge(1-\tfrac c8)h\ge0$。所以下端处 $\mathcal L(\tfrac V3)\ge\mathcal R$。(7) 上端 $g^2=\tfrac14x_0\delta$：

$$
\mathcal L\bigl(\tfrac14x_0\delta\bigr)-\mathcal L\bigl(\tfrac V3\bigr)=\Bigl(\frac{x_0\delta}4-\frac V3\Bigr)\Bigl(\mathcal B-\frac34c^2x_0\delta\Bigr),
$$

第一个因子不小于零（区间非空）；第二个也不小于零，因为 $y_0=cx_0+(1-c)h\ge cx_0$，所以 $\tfrac34c^2x_0\delta\le6cx_0\delta\le6y_0\delta\le\mathcal B$。于是 $\mathcal L(\tfrac14x_0\delta)\ge\mathcal L(\tfrac V3)\ge\mathcal R$。(8) $V=0$，即各 $x_i$ 都等于 $h$：这时 $\mathcal R=0$，区间的下端是 $0$，$\mathcal L(0)=0$；上面各步没有除以 $V$ 或 $\tilde x_0$ 的地方，照样成立。各个条件用在哪里：$\delta\ge h$ 只用在 (4)；$x_1,x_2\le x_0$ 用在 $\tilde x_0\ge0$ 与 (6) 的第一个因子；$x_i\ge0$ 用在 (6) 的第二个因子；$3g^2\ge V$ 与 $4g^2\le x_0\delta$ 是 (3) 里区间的两端。等号：$c>0$ 时 $\mathcal L$ 严格凹，(7) 的第二个因子为正，所以余量为零要求 $g^2=\tfrac V3$；$V>0$ 时 $x_i$ 不全相等，所以 $h>0$、$\tilde x_0>0$（否则各 $\tilde x_i\le0$ 而加权平均为零，只能都为零）；这时 (4) 的递增是严格的，(6) 的两个因子为正，于是还要求 $\delta=h$ 与 $x_1=x_2$；$V=0$ 时要求 $g=0$。这就是上面说的两类态。

例（$k=2$）：$x_1=4$，$x_2=1$，$x_0=6$，$\delta=4$，$g=2$，$c=\tfrac12$。这时 $h=3$，$(\tilde x_1,\tilde x_2,\tilde x_0)=(1,-2,3)$，$V=\tfrac92$，$V_3=3$，$V_4=\tfrac{57}2$；四个条件都成立，$g^2=4$ 在区间 $[\tfrac32,6]$ 里。由定义 $S_1=6$、$S_2=12$，$4ch\,S_1+c^2S_2=36+3=39$；(5) 的乘积式（$\tilde x_{\mathrm s}=\tilde x_1=1$）给出 $\tfrac16\cdot9\cdot8\cdot\bigl(3+\tfrac1{16}\cdot4\bigr)=39$。一拍之后 $(x_1',x_2',x_0',g',\delta')=(\tfrac{49}4,4,\tfrac{97}4,\tfrac{17}2,20)$，$h'=\tfrac{89}8$，$V'=\tfrac{4401}{64}$，$3g'^2=\tfrac{867}4$，余量 $3g'^2-V'=\tfrac{9471}{64}$，与 (2) 的 $c^2\bigl(\mathcal L(4)-\mathcal R\bigr)=\tfrac14\bigl(774-\tfrac{2913}{16}\bigr)$ 相同。

**$\lim_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)=5k-1$，$k=2,3$（手工推导）。** 上界是上面的 $k/U_c(c)-1$。下极限照 J.5.13 第 4 节的三步。取 $x_2=0$、块纯（$4g^2=x_0\delta$）、$x_0/\delta=\psi<4$、$x_1=(1-\kappa_0)(x_0+\delta)$，$0<\kappa_0<1$。这是一个态，本征值是 $x_1$（$k-1$ 重）、$x_0+\delta$ 与 $0$，秩恰为 $k$；权重之比是 $\bigl((k-1)x_1+x_0\bigr)/\delta=(k-1)(1-\kappa_0)(\psi+1)+\psi$。第一步，$c=1$ 时一拍是 $x_1'=x_1^2$、$x_2'=x_2^2$ 与块的平方：$x_2$ 保持为零，纯的块只放大、不变形，$x_1/(x_0+\delta)$ 按 $(1-\kappa_0)^{2^n}$ 趋于零。极限的形状 $x_1=x_2=0$、$x_0/\delta=\psi$ 使四个不等式都严格成立：$x_1=x_2=0<x_0$；$\delta>h=\tfrac14x_0$ 恰是 $\psi<4$；$V=3h^2$，而 $3g^2=3h\delta>3h^2$。所以 $c=1$ 时有限的某一拍 $n$ 的像落在四个严格不等式给出的开集里。第二步，用的是未归一的多项式递推：它的 $n$ 次复合对 $c$ 与初态是多项式，四个条件齐次，归一不影响成员关系，$x_i\ge0$、$g\ge0$ 与半正定由一拍自动保持（一拍把态映为态，$g'=cg(y_0+\delta)$ 不改变 $g$ 的符号）；所以存在 $c_0<1$，使 $c\in(c_0,1)$ 时同一个初态在第 $n$ 拍落进 $\mathfrak T_k'$，由前向不变性第一份不胜出，$r^{(k)}_{\mathrm{best}}(c)\ge(k-1)(1-\kappa_0)(\psi+1)+\psi$（定义里是严格的“大于”）。这一步只给出 $c_0$ 的存在，不给出它的值。第三步，令 $\kappa_0\to0$、$\psi\to4$，比值趋于 $5(k-1)+4=5k-1$，所以 $\liminf_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)\ge5k-1$；连同上界即得极限。固定 $c$ 上的实例见下表。

**全部的 $k$（手工推导，依赖 J.5.13 第 4、8 节）。** 对 $1\le k\le8$，$\lim_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)=\min(5k-1,19)$。秩至多 $k$ 的态随 $k$ 增多，所以 $r^{(k)}_{\mathrm{best}}$ 对 $k$ 不减，而 $r^{(8)}_{\mathrm{best}}=r_{\mathrm{best}}$。J.5.13 第 4 节给出 $\liminf r_{\mathrm{best}}\ge19$ 的态的本征值是 $a$（三重）、$\lambda+\delta$ 与 $0$，秩为 $4$，所以那里的论证给出 $\liminf_{c\to1^-}r^{(4)}_{\mathrm{best}}(c)\ge19$；于是 $4\le k\le8$ 时 $19\le\liminf r^{(4)}_{\mathrm{best}}\le\liminf r^{(k)}_{\mathrm{best}}\le\limsup r^{(k)}_{\mathrm{best}}\le\limsup r_{\mathrm{best}}=19$（J.5.13 第 8 节）。$k=1$ 是纯态一段，$k=2,3$ 是上一段。

**固定 $c$ 上的下界（计算机辅助的证明：两套独立写成的程序，不是形式验证）。** 下表每一行是上面极限一段里那种秩恰为 $k$ 的初态，$\delta=1$，$x_0/\delta$ 与 $\kappa_0$ 是表中的十进制小数（精确值）。用 $60$ 位精度的区间算术迭代真实的一拍、每拍以 $x_0+\delta$ 归一，在表中的拍上 $\mathfrak T_k'$ 的四个不等式与态的条件在整个区间上同时成立，所以由前向不变性 $r^{(k)}_{\mathrm{best}}(c)$ 不小于这个态的权重之比；下界是权重之比向下截断到四位小数。另一套程序用精确的有理数：一拍只含 $g^2$，所以初态里的无理数 $g$ 不出现；一拍对各量单调不减，所以分别迭代各量的下端与上端，每拍以同一个有理数归一（$g^2$ 除以它的平方）后把下端向下、上端向上舍入到 $2^{-256}$ 的整数倍。它在表中的拍得到同样的结论，而且表中的拍是它的检验第一次通过的拍。

| $k$ | $c$ | $x_0/\delta$ | $\kappa_0$ | 下界 | 进入 $\mathfrak T_k'$ 的拍 |
| --- | --- | --- | --- | --- | --- |
| $2$ | $0.5$ | $2.885874939$ | $0.529159036$ | $4.7155$ | $16$ |
| $2$ | $0.9$ | $3.423962939$ | $0.111301965$ | $7.3555$ | $10$ |
| $2$ | $0.99$ | $3.879571334$ | $0.0124078989$ | $8.6985$ | $12$ |
| $2$ | $0.999$ | $3.981124803$ | $0.00122203318$ | $8.9561$ | $15$ |
| $3$ | $0.5$ | $2.483381768$ | $0.640852455$ | $4.9854$ | $17$ |
| $3$ | $0.9$ | $3.078560460$ | $0.164550881$ | $9.8934$ | $10$ |
| $3$ | $0.99$ | $3.783399802$ | $0.0188274191$ | $13.1700$ | $11$ |
| $3$ | $0.999$ | $3.964488395$ | $0.00183721719$ | $13.8752$ | $14$ |

表里的态是在这一族里用浮点搜索（网格加局部加细）找到的进入 $\mathfrak T_k'$ 的权重之比最大的态；它们是否接近族内的上确界只有浮点搜索支持（`NUM`）。

**逼近 $5k-1$ 的速率：下界（手工推导；恒等式另用符号计算核对，数值常数用区间算术与精确分数核对）。** 对 $k\in\{2,3,4\}$ 与 $0<\varepsilon\le2^{-10}$，

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \ge\ 5k-1-2k(k-1)\,\varepsilon\log_2\frac1\varepsilon-C_k'\,\varepsilon,\qquad C_2'=16,\quad C_3'=33,\quad C_4'=53 .
$$

所用的态就是上面极限一段那种秩恰为 $k$ 的态（$k=4$ 时取 $P_F=I_4-\tfrac14J_4$、$P_{F'}=0$，没有 $x_2$，这一族就是五槽族，$x_1$ 就是那里的 $a$）：$x_2=0$，块纯，$x_0/\delta=\cot^2\phi_0$，$\phi_0=\phi_*+\xi_0$，$x_1=(1-\kappa_0)(x_0+\delta)$，其中 $\kappa_0=3.11\,\varepsilon,\ 3.41\,\varepsilon,\ 3.71\,\varepsilon$（$k=2,3,4$），$\xi_0=\tfrac{k-1}{10}\,\varepsilon L+O(\varepsilon)$ 的显式值见下面的「初态与拍数」。只用带符号置换的门时，它在 $N<L+1.39+\log_2(L+0.53)$ 拍内进入 $\mathfrak T_k'$。系数 $2k(k-1)=20k\times\tfrac{k-1}{10}$ 是权重之比对角度的导数，乘以 $k-1$ 个填充方向每拍把角度推向第一份的量。$k=4$ 时这就是第 1 节的定理：态相同，常数同为 $53$。

证明只写与第 1 节不同的地方，原样成立的步骤用“同第 1 节”指过去。$k$ 只从两处进来。一处是填充的总量 $\mathfrak f=(k-1)x_1+(4-k)x_2$（$k=4$ 时是第 1 节的 $3a$）：它在引理 2 里给出每拍对角度的推动 $\tfrac1{10}\,\varepsilon\mathfrak f$；$x_2$ 从零起，每拍被去相干推到至多 $\tfrac12\varepsilon^2$（引理 3 (c)），只在常数里留下可以忽略的一项。另一处是 $3b:=x_0-h$（五槽族里就是那里的 $3b$），它出现在去相干里，使引理 3 (a) 的拖累随 $k$ 变。（权重之比 $q_k$、$\mathfrak T_k'$ 的条件与 $\kappa_0$ 当然也随 $k$ 变；这里说的是逐拍的估计。）

**本征坐标里的一拍（$k=2,3,4$ 统一）。** 设 $g>0$。照第 1 节以 $\lambda_W-\lambda_W^-=1$ 归一（一拍是二次齐次的，权重之比与 $\mathfrak T_k'$ 的四个条件都不受正数倍数的影响），把块写成 $W=\bigl(\begin{smallmatrix}x_0&2g\\2g&\delta\end{smallmatrix}\bigr)=\upsilon\upsilon^{\!\top}+\lambda_W^-I_2$，$\upsilon=(\cos\phi,\sin\phi)$：

$$
x_0=\cos^2\phi+\lambda_W^-,\qquad 2g=\sin\phi\cos\phi,\qquad \delta=\sin^2\phi+\lambda_W^-,\qquad 4h=x_0+\mathfrak f,\qquad 3b=\tfrac34x_0-\tfrac14\mathfrak f,\qquad d=\frac{1-5\sin^2\phi}4+\frac{\mathfrak f}4-\frac34\lambda_W^- .
$$

去相干是 $W_c=cW+\varepsilon\operatorname{diag}(h,\delta)$ 与 $y_i=x_i+\varepsilon(h-x_i)$；第 1 节从 $\tilde z$ 到 $\phi'$ 的各式逐字成立（$\mathcal X$ 与 $\operatorname{Tr}W_c$ 里的 $3b$ 是这里的 $3b$，$a,a_c$ 换成 $x_1,y_1$），另加 $x_2'=y_2^2/(\lvert\tilde z\rvert\operatorname{Tr}W_c)$。两套各自独立写成的程序用符号计算核对过这些式子与上面的族的一拍；其中一套另在十二个随机点上与 $8\times8$ 的真实一拍比较，差不超过 $4\times10^{-51}$。权重之比是 $4h/\delta=(x_0+\mathfrak f)/\delta$。$\mathfrak T_k'$ 在这组坐标里是 $d\le0$、$x_1,x_2\le x_0$ 与 $3g^2\ge V$，后者由 $V=\tfrac14\sum_im_ix_i^2-h^2$ 展开为

$$
16\,(3g^2-V)=12\sin^2\phi\cos^2\phi-3x_0^2+2x_0\mathfrak f+\mathfrak f^2-4\bigl((k-1)x_1^2+(4-k)x_2^2\bigr).
$$

**窗口与三条基本不等式。** 固定 $k$ 与 $0<\varepsilon\le2^{-10}$。窗口条件是第 1 节的三条（$a$ 换成 $x_1$），$k\le3$ 时另加 $0\le x_2\le\tfrac12\varepsilon^2$。窗口里 $\mathfrak f\le3$，所以第 1 节的三角事实与三条基本不等式照样成立：第一条只用到 $\mathfrak f\ge0$ 给出的 $3b\le\tfrac34x_0$。$k\le3$ 时 $3b$ 恒正：$\mathfrak f\le k-1+\varepsilon^2$、$x_0\ge0.7569$，所以 $3b\ge0.06$；$3b<0$ 只在 $k=4$ 出现。

**引理 1、2。** 引理 1 的结论 $\lambda_W^{-\prime}\le0.172\,\varepsilon^2$ 与证明同第 1 节；其中 $3b<0$ 的那一支只服务 $k=4$，用的是 $-2\sin^2\phi\cdot3b=\tfrac12\sin^2\phi\,(\mathfrak f-3x_0)\le1.5\cdot0.2431^2$（只用 $\mathfrak f\le3$）。引理 2 的左端换成填充的总量：

$$
-\frac1{10}\cdot\frac{1+1.5\,\xi}{1-1.0997\,\varepsilon}\,\varepsilon\,\mathfrak f\ \le\ \phi'-\phi\ \le\ 0.0233\,\varepsilon ,
$$

证明同第 1 节，只是由 $d\le\tfrac14\mathfrak f$ 出发；$k=4$ 时左端就是第 1 节引理 2 的左端。

**引理 3（填充）。** (a) 若 $x_1>\tfrac12$，则一拍之后 $-\ln x_1'\ge-2\ln x_1-\mathfrak g_k\,\varepsilon$，$\mathfrak g_2=0.81$，$\mathfrak g_3=1.11$，$\mathfrak g_4=1.41$。(b) 对每个 $x_1\in[0,1]$，$x_1'\le(x_1+0.20001\,\varepsilon)^2/(1-1.6998\,\varepsilon)$。(c) 设 $k\le3$、$x_1\le1$，则 $x_2\le\tfrac12\varepsilon^2$ 一拍之后保持。证明。(a) 用第 1 节的恒等式 $-\ln x_1'=-2\ln x_1-2\ln(y_1/x_1)+\ln\lvert\tilde z\rvert+\ln\operatorname{Tr}W_c$。第一项：$(h-x_1)/x_1=\frac{x_0+(4-k)x_2}{4x_1}-\frac{5-k}4$，由 $x_1>\tfrac12$ 与窗口，它不超过 $\tfrac12\bigl(0.8+0.18\,\varepsilon^2+(4-k)\tfrac12\varepsilon^2\bigr)-\tfrac{5-k}4$，即 $-0.35$、$-0.10$、$0.15$ 加上 $\varepsilon^2$ 量级的项；由 $\ln(1+y)\le y$，$-2\ln(y_1/x_1)$ 不小于 $-2\varepsilon$ 乘以这个上界，$k\le3$ 时这个下界是正的，去相干帮着填充衰减。后两项：$\mathfrak f\ge(k-1)x_1>\tfrac{k-1}2$，所以 $3b\le\tfrac34(0.8+0.18\,\varepsilon^2)-\tfrac{k-1}8$，即 $0.475$、$0.35$、$0.225$ 加上 $\varepsilon^2$ 量级的项；于是 $\operatorname{Re}\mathcal X$ 不超过这个上界的 $0.6$ 倍加 $0.7396$，$\operatorname{Tr}W_c$ 不小于 $1$ 减去 $\varepsilon$ 乘以这个上界，再用 $\ln(1-y)\ge-y/(1-y)$。合起来，拖累 $\mathfrak g_k\varepsilon$ 只需不小于 $2\varepsilon$ 乘以第一项的上界，加上 $\varepsilon$ 乘以 $\operatorname{Re}\mathcal X$ 与 $3b$ 的上界（各除以 $1$ 减去 $\varepsilon$ 乘以它）；$k\le3$ 时第一项为负，所以 $\mathfrak g_2,\mathfrak g_3$ 比 $\mathfrak g_4$ 小。三项的界之和除以 $\varepsilon$ 在 $\varepsilon=2^{-10}$ 处最大，精确的有理数值是 $0.80084\ldots$、$1.10060\ldots$、$1.40039\ldots$。(b) 同第 1 节：$y_1-x_1=\varepsilon(h-x_1)\le\tfrac\varepsilon4\bigl(x_0+(4-k)x_2\bigr)\le\tfrac\varepsilon4(0.8+0.18\,\varepsilon^2+\varepsilon^2)\le0.20001\,\varepsilon$。(c) $y_2\le x_2+\varepsilon h$，而 $h\le\tfrac14\bigl(0.8+0.18\,\varepsilon^2+(k-1)+(4-k)\tfrac12\varepsilon^2\bigr)$，即 $h\le0.45001$（$k=2$）、$h\le0.70001$（$k=3$）；所以 $x_2'\le\varepsilon^2(\tfrac12\varepsilon+h)^2/(1-1.6998\,\varepsilon)$，而 $(\tfrac12\varepsilon+h)^2/(1-1.6998\,\varepsilon)$ 随 $\varepsilon$ 递增，在 $2^{-10}$ 处是 $0.2032\ldots$、$0.4914\ldots$，不超过 $\tfrac12$。

**引理 4（进入 $\mathfrak T_k'$ 的判据）。** 若态满足窗口条件，且 $\mathfrak f\le4\xi$、$\lambda_W^-\le1.8\,\xi$、$x_1,x_2\le0.37$，则它在 $\mathfrak T_k'$ 里。证明。$d\le0$ 同第 1 节：$d\le-\xi+\tfrac14\mathfrak f-\tfrac34\lambda_W^-\le0$。$x_i\le0.37\le\tfrac12x_0$，所以 $x_i\le x_0$。第四个条件：$(k-1)x_1^2+(4-k)x_2^2\le\max_ix_i\cdot\mathfrak f\le\tfrac12x_0\mathfrak f$，所以上面展开式里 $2x_0\mathfrak f$ 减去最后一项不小于零，又 $\mathfrak f^2\ge0$，于是 $16\,(3g^2-V)\ge12\sin^2\phi\cos^2\phi-3x_0^2=3(2\sin\phi\cos\phi-x_0)(2\sin\phi\cos\phi+x_0)$；第 1 节的引理 4 已说明 $2\sin\phi\cos\phi-\cos^2\phi\ge1.8\,\xi$，所以 $2\sin\phi\cos\phi-x_0\ge1.8\,\xi-\lambda_W^-\ge0$。态的条件 $x_i\ge0$、$g>0$、$4g^2\le x_0\delta$ 在这组坐标里自动成立。$k=4$ 时 $\mathfrak T_4'=\mathfrak T\cap\{b\ge0\}$，五槽族里 $V=3b^2$：这里由 $3g^2\ge V$ 一次得到 $g\ge\lvert b\rvert$，不像第 1 节那样分两种情形。

**初态与拍数。** 取 $\lambda_W^-=0$、$x_2=0$、$x_1=1-\kappa_0$、$\phi_0=\phi_*+\xi_0$，$\kappa_0=(\mathfrak g_k+2.3)\,\varepsilon$，这就是上面所说的态。块贡献一个非零本征值，$x_1>0$ 贡献 $k-1$ 个，其余为零，所以秩恰为 $k$。权重之比是 $r_0=q_k(\phi_0)-(k-1)\kappa_0/\sin^2\phi_0$，$q_k(\phi)=k\csc^2\phi-1$（$k=4$ 时就是第 1 节的 $q$）。$\bar n_1$、$\bar a_j$、$j_*$、$N$、$\bar\sigma_1$、$\bar\sigma_2$、$\bar\sigma$ 与 $k$ 无关，定义与拍数的界 $N<L+1.39+\log_2(L+0.53)$ 都同第 1 节。与 $k$ 有关的是

$$
\bar{\mathfrak f}=(k-1)\,\bar\sigma+(4-k)\tfrac12N\varepsilon^2,\qquad \beta_*=\frac{0.1\,\varepsilon\bar{\mathfrak f}}{1-1.0997\,\varepsilon},
$$

$\xi_0$ 与 $\xi_{\max}$ 照第 1 节的式子由这个 $\beta_*$ 定出；$k=4$ 时 $\bar{\mathfrak f}=3\bar\sigma$，与第 1 节逐字相同。对 $0<\varepsilon\le2^{-10}$，$\xi_{\max}\le0.0014,\ 0.0024,\ 0.0033$（$k=2,3,4$，都在 $2^{-10}$ 处最大），远在窗口的 $\tfrac1{20}$ 之内。

**归纳与比值。** 对 $n\le N$ 归纳，各步同第 1 节：第一阶段由引理 3 (a)，$-\ln x_{1,n}-\mathfrak g_k\varepsilon\ge2^n\bigl(-\ln x_{1,0}-\mathfrak g_k\varepsilon\bigr)\ge2.3\,\varepsilon2^n$（$-\ln(1-\kappa_0)\ge\kappa_0$），所以 $n_1$ 与第一阶段之和的界不变；第二阶段由引理 3 (b)；$k\le3$ 时 $x_{2,n}\le\tfrac12\varepsilon^2$ 由引理 3 (c)，于是 $\sum_{n<N}\mathfrak f_n\le\bar{\mathfrak f}$；由引理 2 逐拍相加，$\varepsilon/100=\xi_0-\beta_*(1+1.5\,\xi_{\max})\le\xi_n\le\xi_{\max}$。第 $N$ 拍：$x_{1,N}\le0.013\,\varepsilon$，$\mathfrak f_N\le(k-1)\cdot0.013\,\varepsilon+(4-k)\tfrac12\varepsilon^2\le0.04\,\varepsilon\le4\,\xi_N$，$\lambda^-_{W,N}\le0.18\,\varepsilon^2\le1.8\,\xi_N$，由引理 4 它在 $\mathfrak T_k'$ 里。由前向不变性（$k=4$ 时用 $\mathfrak T_4'\subset\mathfrak T$ 与 J.5.13 第 1 节），此后第一份不胜出，所以 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ge r_0$。$q_k$ 是凸的，$q_k(\phi_*)=5k-1$，$q_k'(\phi_*)=-20k$，又 $\sin^2\phi_0\ge\tfrac15$，所以

$$
r_0\ \ge\ 5k-1-20k\,\xi_0-5(k-1)\,\kappa_0 .
$$

**常数。** 记 $\mathcal C(\varepsilon)=\bigl(20k\,\xi_0+5(k-1)\kappa_0\bigr)/\varepsilon-2k(k-1)L$，$\Pi$ 同第 1 节。由定义 $20k\,\xi_0/\varepsilon=0.2k/(1-1.5\,\beta_*)+2k\,\bar{\mathfrak f}\,\Pi$，连同 $\bar\sigma=L+\bar\sigma_0$，

$$
\mathcal C(\varepsilon)=\frac{5(k-1)\kappa_0}\varepsilon+\frac{0.2k}{1-1.5\,\beta_*}+2k(k-1)\bigl(L(\Pi-1)+\bar\sigma_0\,\Pi\bigr)+k(4-k)\,N\varepsilon^2\,\Pi .
$$

上界的估计同第 1 节：$\bar\sigma_0\le-0.2132$；$\bar\sigma\le L$ 与 $N$ 的上界给出 $\beta_*$、$\Pi$ 与 $N\varepsilon^2\Pi$ 的上界，它们随 $\varepsilon$ 递增；$L(\Pi-1)$ 的上界在 $L\ge10$ 上随 $L$ 递减。所以 $\mathcal C(\varepsilon)$ 不超过它在 $L=10$ 处换成上界的值 $15.2199$、$32.6866$、$52.7782$（向上舍入），取 $C_2'=16$、$C_3'=33$、$C_4'=53$。直接按定义算出的 $\mathcal C(\varepsilon)$ 在 $\varepsilon=2^{-10}$ 处最大，是 $15.2144\ldots$、$32.6629\ldots$、$52.7157\ldots$，$\varepsilon\to0$ 时趋于 $15.0781\ldots$、$32.0844\ldots$、$51.2189\ldots$。$k=4$ 时证法与第 1 节有三处不同：引理 4 由 $3g^2\ge V$ 进入 $\mathfrak T_4'$；常数里 $N$ 直接换成上界 $L+1.39+\log_2(L+0.53)$，第 1 节放宽成 $L+1.42+\log_2(L+5.74)$；$\bar\sigma_0$ 的界取 $-0.2132$，第 1 节是 $-0.2133$。上确界的估计因此是 $52.7782$，第 1 节是 $52.781$，向上取整都是 $53$。$C_k'$ 不追求最优，差距的来源同第 1 节：主体是 $5(k-1)\kappa_0/\varepsilon$（$15.55$、$34.1$、$55.65$），因为引理 3 (a) 把拖累粗估为 $\mathfrak g_k\varepsilon$，而 $x_1$ 接近 $1$ 时真实的拖累是 $\tfrac{k-1}{10}\,\varepsilon$；另有留给角度的余量 $\varepsilon/100$。这些只影响 $\varepsilon$ 的系数，不影响 $2k(k-1)$。

**逼近 $5k-1$ 的速率：上界（手工推导；数值常数用精确分数核对）。** 对 $k\in\{2,3\}$ 与 $0<\varepsilon\le2^{-12}$，

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \le\ 5k-1-c_k\,\varepsilon\log_2\frac1\varepsilon+\tilde C_k\,\varepsilon,\qquad c_2=\tfrac{16}{15},\quad \tilde C_2=\tfrac{23}2,\qquad c_3=\tfrac{24}5,\quad \tilde C_3=40 .
$$

因为 $\tilde C_k<12\,c_k\le c_kL$（$\tfrac{23}2<\tfrac{64}5$，$40<\tfrac{288}5$），右边在整个范围上都小于 $5k-1$：特别地，$0<\varepsilon\le2^{-12}$ 时 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)<5k-1$，而上面的上界 $k/U_c(c)-1$ 总大于 $5k-1$。证明沿用第 4 节的归一 $\Lambda=1$、$0\le\rho\le I$ 与那里的 $U,T_1,\gamma_\alpha,\pi_i,d_i,\Sigma_2,\mathfrak m_\alpha,\mathfrak w$。秩只在初态用一次（引理 5）；此后每一拍的估计对任意的态成立，与门序列无关。直接引用的第 4 节的 (d)(e)(g)(h) 与 J.5.13 的定理 U，证明都只用 $0\le\rho\le I$、$\rho v=v$ 与一拍的形式，不用秩，也不用迹接近 $4$（第 4 节开头的 $T_1\le4$ 只是说明，没有被用到）。一拍损失的估计要换：第 4 节的 (a) 用 $d_i\ge T_1-3$，即三个填充把第一份四格中的三格填满；秩至多三时 $T_1$ 约为 $k-\tfrac15<3$，(a) 失效，由下面的引理 6 代替。

**引理 5（秩的条件）。** 若 $0\le\rho\le I$ 且 $\operatorname{rank}\rho\le k$，则 $\operatorname{Tr}\rho\le k$，且 $\mathfrak m_1+\mathfrak m_2=\operatorname{Tr}(\rho-\rho^2)\le\mathfrak s_k:=k-\operatorname{Tr}\rho$。证明。非零本征值至多 $k$ 个，都在 $(0,1]$ 里；每个对 $\operatorname{Tr}(\rho-\rho^2)$ 的贡献是它乘以一减去它，不超过一减去它，而至多 $k$ 个“一减去本征值”之和不超过 $k-\operatorname{Tr}\rho$。它取代第 4 节的 (f)：$\mathfrak s_k\ge0$，不再需要 $\nu_0$ 与 $\mathfrak s<0$ 的情形。

**引理 6（一拍的损失，取代第 4 节的 (a)）。** 设 $0\le\rho\le I$，$\rho v=v$，$\lVert v\rVert=1$，八格是任一组按份分开的标准正交基，$M_2=\tfrac13$，$M_3=\tfrac12$。若 $k=2$、$T_1\ge\tfrac53$、$U\le\tfrac25$，或 $k=3$、$3-T_1\le\sqrt3\,U$、$U\le\tfrac12$，则 $\sum_i\pi_id_i\ge(1-U)^2M_k+\Sigma_2$。因而 $\mathfrak w\ge U(1-U)^2M_k-(1-U)\Sigma_2\ge\tfrac12\mathfrak h_k(U)$（用 $\Sigma_2\le U\max_jd_j\le U^2$），其中 $\mathfrak h_k(U)=\mathfrak h\bigl(U,(1-U)M_k\bigr)$，$\mathfrak h$ 是第 4 节的函数：

$$
\mathfrak h_2(U)=\tfrac23\,U(1-U)(1-4U),\qquad \mathfrak h_3(U)=U(1-U)(1-3U),\qquad \mathfrak h_2(\tfrac15)=\tfrac8{375},\qquad \mathfrak h_3(\tfrac15)=\tfrac8{125} .
$$

证明（$\pi_i,d_i$ 都在所给的八格里取）。

1. $\rho\ge vv^{\!\top}$ 给出 $d_i\ge\pi_i$，$\rho\le I$ 给出 $d_i\le1$；所以 $\gamma_2\le U$，$\gamma_1=1-\gamma_2\ge1-U>0$。
2. 第一份。对 $i\in1$ 记 $p_i=\pi_i/\gamma_1$（和为 $1$）与 $\hat d_i=d_i-\pi_i\in[0,1]$，$\sum_{i\in1}\hat d_i=T_1-\gamma_1$，则 $\sum_{i\in1}\pi_id_i=\gamma_1\bigl(\gamma_1\sum_ip_i^2+\sum_ip_i\hat d_i\bigr)$。$k=2$：记 $p_{(1)}=\min_ip_i$。$\sum_ip_i\hat d_i\ge p_{(1)}(T_1-\gamma_1)$，由柯西不等式 $\sum_ip_i^2\ge p_{(1)}^2+\tfrac13(1-p_{(1)})^2$，所以括号不小于 $\tfrac13\gamma_1+p_{(1)}\bigl(T_1-\tfrac53\gamma_1\bigr)+\tfrac43\gamma_1p_{(1)}^2\ge\tfrac13\gamma_1$（$T_1\ge\tfrac53\ge\tfrac53\gamma_1$），即 $\sum_{i\in1}\pi_id_i\ge\tfrac13\gamma_1^2$。$k=3$：$T_1-\gamma_1\ge2-\tfrac{\sqrt3}2>1$（$U\le\tfrac12$，$\gamma_1\le1$）。记 $p_{(1)}\le p_{(2)}$ 为最小的两个 $p_i$，$\mathfrak v=\min(T_1-\gamma_1,2)-1\in(0,1]$。在 $0\le\hat d_i\le1$、和固定的约束下，线性函数 $\sum_ip_i\hat d_i$ 的最小值由先填 $p$ 最小的格取到，所以它不小于 $p_{(1)}+\mathfrak v\,p_{(2)}$；又 $\sum_ip_i^2\ge p_{(1)}^2+p_{(2)}^2+\tfrac12(1-p_{(1)}-p_{(2)})^2$。括号的这个下界减去它在 $p_{(1)}=0$ 处的值，是 $p_{(1)}\bigl(1-\gamma_1(1-p_{(2)})\bigr)+\tfrac32\gamma_1p_{(1)}^2\ge0$；在 $p_{(1)}=0$ 处它是 $\tfrac12\gamma_1+p_{(2)}(\mathfrak v-\gamma_1)+\tfrac32\gamma_1p_{(2)}^2$，对 $p_{(2)}\ge0$ 取最小，不小于 $\tfrac12\gamma_1-(\gamma_1-\mathfrak v)_+^2/(6\gamma_1)$。而 $(\gamma_1-\mathfrak v)_+=(3-T_1-2\gamma_2)_+$（$T_1-\gamma_1\le2$ 时是恒等式，否则两边都为零），所以 $\sum_{i\in1}\pi_id_i\ge\tfrac12\gamma_1^2-\tfrac16(3-T_1-2\gamma_2)_+^2$。
3. 切线。$\gamma_1^2=(1-U)^2+2(1-U)(U-\gamma_2)+(U-\gamma_2)^2$。$k=2$ 丢掉 $\tfrac13(U-\gamma_2)^2\ge0$。$k=3$：若 $3-T_1-2\gamma_2>0$，则 $0<3-T_1-2\gamma_2\le\sqrt3\,U-2\gamma_2\le\sqrt3\,(U-\gamma_2)$（用 $\gamma_2\ge0$ 与 $\sqrt3\le2$），所以 $\tfrac16(3-T_1-2\gamma_2)_+^2\le\tfrac12(U-\gamma_2)^2$，被 $\tfrac12\gamma_1^2$ 展开里的同一项抵消。两种情形都得 $\sum_{i\in1}\pi_id_i\ge(1-U)^2M_k+2M_k(1-U)(U-\gamma_2)$。
4. 第二份。$U-\gamma_2=\sum_{j\in2}(d_j-\pi_j)$，所以 $\sum_i\pi_id_i\ge(1-U)^2M_k+\sum_{j\in2}\bigl(2M_k(1-U)d_j-\pi_j\bigl(2M_k(1-U)-d_j\bigr)\bigr)$。$d_j\le U\le2M_k(1-U)$（$k=2$ 即 $U\le\tfrac25$，$k=3$ 即 $U\le\tfrac12$），$\pi_j$ 的系数不为正，又 $\pi_j\le d_j$，所以每一项不小于 $d_j^2$，和不小于 $\Sigma_2$。

等号能取到。$k=2$：$v=\bigl(\sqrt{(1-U)/3}\,(1,1,1,0),\ \sqrt U\,e_1\bigr)$，$\rho$ 是 $vv^{\!\top}$ 加上第一份第四格方向上的填充，它的本征值满足 $T_1$ 的门槛（例如接近 $1$）；$k=3$：$v=\bigl(\sqrt{(1-U)/2}\,(1,1,0,0),\ \sqrt U\,e_1\bigr)$，填充放在第一份的后两格。这时 $\sum_i\pi_id_i=(1-U)^2M_k+U^2$。所以 $M_k=\tfrac1{5-k}$ 是这条路最好的常数，它数的是：最大本征向量躲开填充占满的 $k-1$ 格，第一份里最少要挤进 $5-k$ 格；$T_1$ 的门槛（$\tfrac53$；$3-\sqrt3\,U$）保证填充确实占住了那 $k-1$ 格（`NUM`：去掉这个条件，搜索找到反例）。这一族的形状则是最大本征向量在第一份四格上平摊、再叠上全部填充，每拍损失大得多。数值上（`NUM`），取等的形状上一拍的 $(U-U')/\varepsilon$ 是 $0.02133$ 与 $0.06400$，正是 $\mathfrak h_k(\tfrac15)$；这一族的形状（填充的本征值 $x_1\to1$）是 $0.08$ 与 $0.16$（$x_1=0.99$ 时是 $0.0792$ 与 $0.1584$）。所以引理 6 的系数小不是估计粗，要到 $2k(k-1)$ 必须跨多拍论证，见下面系数为 $2k(k-1)$ 的上界。

**合账。** 固定 $k\in\{2,3\}$ 与 $0<\varepsilon\le\bar\varepsilon=2^{-12}$，$c_k=25k\,\mathfrak h_k(\tfrac15)$（$c_k$ 是对数项的系数，与保留率 $c=1-\varepsilon$ 无关）。本段记 $\mathfrak r=c_k\varepsilon L-\tilde C_k\varepsilon$（与第 4 节的 $\mathfrak r$ 不同）；$\tilde C_k<12\,c_k\le c_kL$，且 $\varepsilon L$ 在 $(0,2^{-12}]$ 上递增，所以 $0<\mathfrak r\le\bar{\mathfrak r}=12\,c_k\bar\varepsilon$。取秩至多 $k$、权重之比 $r_0>5k-1-\mathfrak r$ 的初态与任一条门序列。若某一拍 $U_n<U_c(c)$，定理 U 给出第一份胜出；下面设一切 $U_n\ge U_c(c)$，推出矛盾，于是 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\le5k-1-\mathfrak r$。$\mathfrak t$ 与 $\underline U_c<U_c(c)$ 是第 4 节 (g) 的。下面的小数都在 $\bar\varepsilon$、$\bar{\mathfrak r}$ 处取最坏值，用精确分数算出后按安全的方向舍入。

1. *初态。* $\operatorname{Tr}\rho_0=(1+r_0)U_0>(5k-\mathfrak r)U_0$，而由引理 5，$\operatorname{Tr}\rho_0=k-\mathfrak s_k$，$\mathfrak s_k\ge0$。所以 $U_0<\overline U_k:=k/(5k-\mathfrak r)\le0.2002$，并且

   $$
   U_0-\underline U_c\ <\ \frac{\mathfrak r/5-\mathfrak s_k}{5k-\mathfrak r}+\mathfrak t .
   $$

   又 $T_{1,0}=r_0U_0>(5k-1-\mathfrak r)\,\underline U_c$（$U_0\ge U_c(c)>\underline U_c$）。秩的条件只在这一步用到，连同引理 5 的 $\mathfrak m_{1,0}\le\mathfrak s_k$。
2. *大的 $\mathfrak s_k$。* 若 $\mathfrak s_k\ge\tfrac18-\tfrac{8\varepsilon}{1-\varepsilon}$，上式右边为负：$\tfrac15\bar{\mathfrak r}$ 加上 $5k$ 乘以 $\bar\varepsilon$ 处的 $\mathfrak t$ 是 $0.00083$（$k=2$）与 $0.00311$（$k=3$），小于 $\tfrac18-\tfrac{8\bar\varepsilon}{1-\bar\varepsilon}=0.12304\ldots$。这时 $U_0<\underline U_c$，矛盾。所以 $\mathfrak b=\mathfrak m_{1,0}+\tfrac{8\varepsilon}{1-\varepsilon}\le\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}<\tfrac18$。本段取 $\mathfrak N=\lfloor\log_2\tfrac1{8\mathfrak b}\rfloor\ge0$（与第 4 节的 $\mathfrak N$ 不同），于是 $2^{\mathfrak N}\mathfrak b\le\tfrac18$，$\mathfrak N\ge-\log_2\mathfrak b-4$，且 $\mathfrak N\le L-6$（因为 $\mathfrak b>8\varepsilon$）。
3. *$T_1$ 留在门槛之上。* 由第 4 节的 (d)(e)（与那里 $\mathfrak q_n$ 的下界是同一式），对 $n\le\mathfrak N$，$T_{1,n}\ge T_{1,0}-(2^n-1)\mathfrak b-2\varepsilon n>(5k-1-\bar{\mathfrak r})\,\underline U_c-\tfrac18-2\varepsilon(L-6)$。右边在 $\bar\varepsilon$ 处最小，是 $1.67126\ldots\ge\tfrac53$（$k=2$）与 $2.66898\ldots>3-\sqrt3\,\underline U_c$（$k=3$，后者是 $2.65362\ldots$）。$k=2$ 的余量只有约 $0.0046$；适用范围 $\varepsilon\le2^{-12}$ 就是由它与 $2^{\mathfrak N}\mathfrak b\le\tfrac18$ 的取法定下的。
4. *每拍的损失。* 对 $n<\mathfrak N$ 归纳，设 $U_n\le U_0$。于是 $0.19<\underline U_c<U_n<\overline U_k$，连同第 3 步，引理 6 的条件成立（$k=3$ 时 $3-T_{1,n}<\sqrt3\,\underline U_c<\sqrt3\,U_n$），不论这一拍用哪个标架、$v$ 取哪个最大本征向量；所以 $\mathfrak w_n\ge\tfrac12\mathfrak h_k(U_n)\ge\tfrac12\mathfrak h_k(\overline U_k)>0$，因为 $\mathfrak h_k$ 在 $[0.19,\overline U_k]$ 上递减（$\mathfrak h_k'$ 的实根是 $0.116\ldots$、$0.717\ldots$ 与 $0.150\ldots$、$0.738\ldots$，都不在这个区间里，而它在 $0.19$ 处为负）。第 4 节的 (h) 里 $\mathfrak w_-=0$，又 $\Sigma_2\le U^2$，所以

   $$
   U_{n+1}\ \le\ U_n-c^2\,\mathfrak m_{2,n}-c\varepsilon\,\mathfrak h_k(\overline U_k)+\frac{\varepsilon^2}{c^2}\,U_n^2\ <\ U_n ,
   $$

   最后一步是 $c\varepsilon\,\mathfrak h_k(\overline U_k)>\varepsilon^2\,\overline U_k^2/c^2$。
5. *相加。* 丢掉 $\mathfrak m_2$ 的项，并用 $\mathfrak N\le L$：$U_{\mathfrak N}\le U_0-c\varepsilon\,\mathfrak N\,\mathfrak h_k(\overline U_k)+\varepsilon^2L\,\overline U_k^2/c^2$。代入第 1 步与 $\mathfrak N\ge-\log_2\bigl(\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)-4$。$\mathfrak s_k$ 同时出现在 $U_0$ 的上界与 $\mathfrak N$ 的下界里，方向相反，所以要比较两者对 $\mathfrak s_k$ 的导数：右边对 $\mathfrak s_k$ 的导数不超过 $-\tfrac1{5k}+\mathfrak h_k(\overline U_k)/(8\ln2)$；后一项是 $0.00384\ldots$ 与 $0.01153\ldots$，远小于 $\tfrac1{5k}$。起初的不纯度越大，对数里少掉的拍数越多，但它压低 $U_0$ 压得更多，所以 $\mathfrak s_k=0$ 最坏，得 $U_{\mathfrak N}-\underline U_c<\Psi_k$，

   $$
   \Psi_k=\frac{\mathfrak r}{5(5k-\mathfrak r)}+\mathfrak t-c\varepsilon\,\mathfrak h_k(\overline U_k)\bigl(L-7+\log_2(1-\varepsilon)\bigr)+\frac{\varepsilon^2L\,\overline U_k^2}{c^2} .
   $$

6. *$\Psi_k<0$。* 用 $\frac1{5(5k-\mathfrak r)}=\frac1{25k}+\frac{\mathfrak r}{25k(5k-\mathfrak r)}$、$\mathfrak r\le c_k\varepsilon L$、$\overline U_k-\tfrac15=\frac{\mathfrak r}{5(5k-\mathfrak r)}$、$\mathfrak h_k(\overline U_k)\ge\mathfrak h_k(\tfrac15)-(\overline U_k-\tfrac15)\max\lvert\mathfrak h_k'\rvert$（最大值取在 $[\tfrac15,\overline U_k]$ 上，不超过 $0.347$ 与 $0.2409$）、$c\le1$、$c\varepsilon=\varepsilon-\varepsilon^2$ 与 $-\log_2(1-\varepsilon)\le\frac\varepsilon{(1-\varepsilon)\ln2}$。含 $L$ 的两项 $\frac{c_kL}{25k}$ 与 $-\mathfrak h_k(\tfrac15)L$ 恰好抵消，这就是 $c_k=25k\,\mathfrak h_k(\tfrac15)$ 的来历；剩下

   $$
   \frac{\Psi_k}\varepsilon\ \le\ -\frac{\tilde C_k}{25k}+7\,\mathfrak h_k(\tfrac15)+\frac4{25(2-\varepsilon)}+\varepsilon L\,\mathfrak h_k(\tfrac15)+\frac{c_k^2\,\varepsilon L^2}{25k(5k-\bar{\mathfrak r})}+\frac{\mathfrak h_k(\tfrac15)\,\varepsilon}{(1-\varepsilon)\ln2}+\frac{c_k\,\varepsilon L^2\max\lvert\mathfrak h_k'\rvert}{5(5k-\bar{\mathfrak r})}+\frac{\varepsilon L\,\overline U_k^2}{c^2} .
   $$

   除第一项外，右边各项都在 $\bar\varepsilon$、$\bar{\mathfrak r}$ 处最大（$\varepsilon L$、$\varepsilon L^2$ 在 $(0,2^{-12}]$ 上递增）。右边为负当且仅当 $\tilde C_k$ 超过其余各项之和的 $25k$ 倍；后者不超过 $11.49354$（$k=2$）与 $39.72003$（$k=3$），所以取 $\tilde C_2=\tfrac{23}2$、$\tilde C_3=40$。于是 $U_{\mathfrak N}<\underline U_c<U_c(c)$，与所设矛盾。$\tilde C_k$ 的主体是 $25k\cdot7\,\mathfrak h_k(\tfrac15)$（$7.46\ldots$ 与 $33.6$）：$7$ 是对数里少掉的拍数，来自起初的不纯度至少是 $8\varepsilon$，以及 $T_1$ 在跌破门槛之前只容许 $2^{\mathfrak N}\mathfrak b\le\tfrac18$；其次是 $25k\,\mathfrak t/\varepsilon$，约为 $2k$，即 $\underline U_c$ 比 $\tfrac15$ 低出的部分。

**逼近 $5k-1$ 的速率：系数为 $2k(k-1)$ 的上界（手工推导）。** 上面的上界用最大本征向量量每拍的损失，系数只到 $c_k$；改用一个不看本征向量的量，系数可以做到 $2k(k-1)$，代价是适用范围不显式。对 $k\in\{2,3\}$，存在 $\varepsilon_0>0$，使 $0<\varepsilon<\varepsilon_0$ 时

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \le\ 5k-1-2k(k-1)\,\varepsilon\log_2\frac1\varepsilon+\hat C_k\,\varepsilon,\qquad \hat C_2=53,\quad \hat C_3=121 .
$$

连同下界，$0<\varepsilon<\varepsilon_0$ 时 $-C_k'\,\varepsilon\le r^{(k)}_{\mathrm{best}}(1-\varepsilon)-\bigl(5k-1-2k(k-1)\,\varepsilon L\bigr)\le\hat C_k\,\varepsilon$，即 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)=5k-1-2k(k-1)\,\varepsilon L+O(\varepsilon)$，与 $k=4$ 的 $19-24\,\varepsilon L+O(\varepsilon)$ 同一形式。$\varepsilon_0$ 随 $k$ 变，与第 4 节的 $\varepsilon_0$ 不同，也没有显式的值，原因同第 4 节「系数 $24$ 的证明」：形状的误差 $\Phi$ 只有 $(\varepsilon L)^{1/5}$ 的量级。带显式范围的上界仍是上面系数为 $c_k$ 的那条。两侧的常数（$\hat C_k=53$、$121$ 与 $C_k'=16$、$33$）只说明余项是 $O(\varepsilon)$，不是它的精确值。

想法。最大本征向量 $v$ 可以在最大本征值与填充的本征值张成的近简并空间里转动、躲开填充，所以用 $v$ 量出的损失率只有引理 6 的 $\tfrac12\mathfrak h_k$。改为沿第 4 节「亏量小的一拍」定出的第二份方向 $\mathbf b$ 来量：

$$
\hat U=U\,\frac{\langle\mathbf b,\rho\mathbf b\rangle}{\lVert\rho\mathbf b\rVert^2},\qquad \mathfrak m_{\mathbf b}=\langle\mathbf b,(\rho-\rho^2)\mathbf b\rangle=\langle\mathbf b,\rho\mathbf b\rangle-\lVert\rho\mathbf b\rVert^2\ \ge\ 0 .
$$

$\hat U$ 不随态的正数倍改变，$\hat U\ge U$，$\hat U-U=U\,\mathfrak m_{\mathbf b}/\lVert\rho\mathbf b\rVert^2$；$\mathbf b$ 在第二份里，所以 $\mathfrak m_{\mathbf b}\le\mathfrak m_2$。$\hat U$ 只用 $\rho\mathbf b$，不用本征向量，每拍至少损失 $2\varepsilon\mathfrak W$（引理 8；$\mathfrak W$ 是把 $\mathfrak w$ 里的 $v$ 换成单位向量 $\rho\mathbf b/\lVert\rho\mathbf b\rVert$ 得到的量），而在三个顶点标架里都有 $\mathfrak W\ge\tfrac{k-1}{25}$ 减去小量（引理 7），即这一族的损失率 $\tfrac{2(k-1)}{25}$。代价挪到了起点：$\hat U_0$ 可能比 $U_0$ 大。秩至多 $k$ 的初态在此后约 $\log_2\tfrac1{\mathfrak s_k+2\varepsilon}$ 拍里都有清楚的谱隙（引理 9），于是 $\mathfrak m_{\mathbf b}$ 每拍几乎翻倍（引理 10）；单拍的 $\mathfrak m_2$ 又被 $U$ 的总预算封顶，所以起点的差只能是 $O(\varepsilon)$（引理 11），从第 $0$ 拍起就可以用 $\hat U$ 的损失率。

**骨架。** 固定 $k\in\{2,3\}$。本段设 $0<\mathfrak r\le2k(k-1)\,\varepsilon L$（与上面合账的 $\mathfrak r$ 不同），有一个秩至多 $k$、权重之比 $r_0>5k-1-\mathfrak r$ 的初态与一条门序列，使第一份不胜出；由定理 U 与 (g)，对每个 $n$ 有 $U_n\ge U_c(c)>\underline U_c$。要证 $\varepsilon$ 充分小时 $\mathfrak r>2k(k-1)\,\varepsilon L-\hat C_k\,\varepsilon$。$C,C_\star,\mathfrak y,H,\chi,\Phi$ 的用法同第 4 节「系数 $24$ 的证明」（$C_\star$ 在这里随 $k$ 变，对固定的 $k$ 无妨）。

1. *初态（秩只通过初态用到：这里与引理 9）。* 上面合账第 1 步的两个不等式照样成立：$U_0-\underline U_c<\frac{\mathfrak r/5-\mathfrak s_k}{5k-\mathfrak r}+\mathfrak t$，$T_{1,0}>(5k-1-\mathfrak r)\,\underline U_c$。由 $U_0\ge\underline U_c$，第一式给出 $\mathfrak s_k<\tfrac15\mathfrak r+(5k-\mathfrak r)\,\mathfrak t\le C\varepsilon L$；由引理 5，$\mathfrak m_{1,0}$、$\mathfrak m_{2,0}$ 与 $\lvert U_0-\tfrac15\rvert$ 都不超过 $C\varepsilon L$。这正是第 4 节「第一拍」要提供的东西，所以不需要 (a)。
2. *第 4 节原样可用的部分。* 第 4 节的 (d)(h)(i)(j)(k) 只用到 $0\le\rho\le I$、$\rho v=v$ 与一拍的形式（(d) 另用 $T_{1,0}\le4$，(i) 另用 $U\le\tfrac14$，(k) 另用 $0.19\le U\le\tfrac14$ 与 $\mathfrak d\le\chi$），不用秩，不用 $T_1$ 接近 $\tfrac{19}5$，也不用 (a)(l)(m)；所以那里的「$U$ 留在 $\tfrac15$ 附近」「亏量小的一拍」与「参数」原样成立，归纳要的初值 $\lvert U_0-\tfrac15\rvert\le C\varepsilon L$ 由第 1 步给出。于是对 $n\le H$ 有 $\lvert U_n-\tfrac15\rvert\le C\varepsilon L$，$\sum_{n<H}\mathfrak m_{2,n}\le C_\star\varepsilon L$；有向量 $\mathbf a,\mathbf b$ 使那里的形状不等式 $\lVert D_n-\tfrac15\mathbf b\mathbf b^{\!\top}\rVert+\lVert B_n-\tfrac25\mathbf a\mathbf b^{\!\top}\rVert\le\Phi$ 对 $0\le n\le H$ 成立，其中 $\mathbf b$ 是一个顶点标架 $\mathcal F$ 的向量，$\mathbf a$ 在 $\mathcal F$ 里各分量都是 $\pm\tfrac12$，因而是另一个顶点标架的向量或它的反向，记这个标架为 $\mathcal G$，第三个为 $\mathcal H$（与拍数 $H$ 无关）。取 $\mathfrak y=(\varepsilon L)^{1/5}$、$\chi=2C_\star\mathfrak y^4$，则 $\Phi\le C(\varepsilon L)^{1/5}$，并且 $\Phi\,\varepsilon L$、$\varepsilon^2L^2$ 与 $\varepsilon\sqrt{L\cdot\varepsilon L}$ 都是 $o(\varepsilon)$；下面写成 $o(\varepsilon)$ 的余项都只依赖 $\varepsilon$（与初态和门序列无关），除以 $\varepsilon$ 后在 $\varepsilon\to0$ 时趋于零：除了这几种量的常数倍，还有引理 11 里的 $\Phi\varepsilon$、$\mathfrak x\varepsilon$ 与 $\varepsilon/L$。
3. *填充在场的拍。* $\mathfrak b\le\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}\le C\varepsilon L$。照上面合账第 2 步取 $\mathfrak N=\lfloor\log_2\tfrac1{8\mathfrak b}\rfloor$，于是 $2^{\mathfrak N}\mathfrak b\le\tfrac18$，$\mathfrak N\ge-\log_2\mathfrak b-4$，$\varepsilon$ 小时 $1\le\mathfrak N\le L\le H$。由 (d)(e)，$n\le\mathfrak N$ 时 $T_{1,n}\ge T_{1,0}-(2^n-1)\,\mathfrak b-2\varepsilon n\ge k-\tfrac15-2^n\mathfrak b-C\varepsilon L$。

**引理 7（三个顶点标架里的 $\mathfrak W$）。** 把 $\mathfrak w$ 里的 $v$ 换成单位向量 $\rho\mathbf b/\lVert\rho\mathbf b\rVert$，记所得的量为 $\mathfrak W=U\sum_i\langle\mathbf f_i,\rho\mathbf b\rangle^2d_i/\lVert\rho\mathbf b\rVert^2-\Sigma_2$（$\mathbf f_i$ 是当拍八格的标架向量）。在骨架的形状下（$n\le H$），不论当拍用哪个顶点标架，$\mathfrak W$ 都不小于 $\tfrac1{25}\bigl(T_1-\tfrac45\bigr)$（$\mathcal F$）、$\tfrac3{25}$（$\mathcal G$）、$\tfrac1{25}\bigl(T_1-\tfrac15\bigr)$（$\mathcal H$）减去 $C\Phi$。证明。$\rho\mathbf b=(B\mathbf b,D\mathbf b)$，形状给出 $\lVert B\mathbf b-\tfrac25\mathbf a\rVert\le\Phi$、$\lVert D\mathbf b-\tfrac15\mathbf b\rVert\le\Phi$，所以 $\langle\mathbf b,\rho\mathbf b\rangle$ 与 $\lVert\rho\mathbf b\rVert^2$ 都在 $\tfrac15\pm C\Phi$ 里，单位向量 $\rho\mathbf b/\lVert\rho\mathbf b\rVert$ 离 $\bigl(\tfrac2{\sqrt5}\mathbf a,\tfrac1{\sqrt5}\mathbf b\bigr)$ 不超过 $C\Phi$；第二份的对角元满足 $\lvert d_j-\tfrac15\langle\mathbf f_j,\mathbf b\rangle^2\rvert\le\Phi$，第一份 $0\le d_i\le1$，又 $\lvert U-\tfrac15\rvert\le C\varepsilon L\le\Phi$。下面各式都省去 $C\Phi$。当拍用 $\mathcal F$：$\mathbf a$ 的各分量是 $\pm\tfrac12$，第一份每格分到的权重都是 $\tfrac15$，贡献不小于 $\tfrac15T_1$，与 $A$ 怎样填无关；第二份集中在 $\mathbf b$ 那一格，贡献 $\tfrac1{25}$；$\Sigma_2\le\tfrac1{25}$；合起来是 $\tfrac15\bigl(\tfrac15T_1+\tfrac1{25}\bigr)-\tfrac1{25}$。用 $\mathcal G$：第一份集中在 $\mathbf a$ 那一格，$\rho\ge0$ 在 $(\mathbf a,\mathbf b)$ 上的 $2\times2$ 主子式给出 $\langle\mathbf a,A\mathbf a\rangle\langle\mathbf b,D\mathbf b\rangle\ge\langle\mathbf a,B\mathbf b\rangle^2$，所以 $\langle\mathbf a,A\mathbf a\rangle\ge\tfrac45-C\Phi$；$\mathbf b$ 在 $\mathcal G$ 里各分量是 $\pm\tfrac12$，第二份四格都约为 $\tfrac1{20}$，$\Sigma_2\le\tfrac1{100}$；合起来是 $\tfrac15\bigl(\tfrac{16}{25}+\tfrac1{100}\bigr)-\tfrac1{100}=\tfrac3{25}$。用 $\mathcal H$：$\mathbf a$、$\mathbf b$ 在 $\mathcal H$ 里各分量都是 $\pm\tfrac12$，第一份同 $\mathcal F$，第二份同 $\mathcal G$。三个顶点标架两两互无偏，所以只有这三种情形（同第 4 节的 (m)）。$k=4$、$T_1=\tfrac{19}5$ 时三个值是 $\tfrac3{25},\tfrac3{25},\tfrac{18}{125}$，正是 (m) 的三个主项：那里用 $v$，这里用 $\rho\mathbf b$，在族的形状上两者相同；这里的界与第一份怎样填无关，所以秩小于四时照样成立。由骨架第 3 步，$n<\mathfrak N$ 时三者中最小的是 $\mathcal F$ 的那个，$\mathfrak W_n\ge\tfrac1{25}\bigl(k-1-2^n\mathfrak b\bigr)-C\Phi>0$。

**引理 8（$\hat U$ 的一拍）。** 在骨架的形状下（$n\le H$，$\Phi$ 与 $\varepsilon$ 足够小），若 $\mathfrak W\ge0$，则

$$
\hat U'\ \le\ \hat U-2\varepsilon\,\mathfrak W+C\bigl(\Phi\,\mathfrak m_2+\varepsilon\sqrt{\mathfrak m_2}+\varepsilon\,\mathfrak m_2+\varepsilon^2\bigr).
$$

证明。$\hat U$ 不随数乘改变，所以 $\hat U'=\operatorname{Tr}(\Pi_2\hat\rho^{\,2})\,\langle\mathbf b,\hat\rho^{\,2}\mathbf b\rangle/\langle\mathbf b,\hat\rho^{\,4}\mathbf b\rangle$，其中 $\ell^2\operatorname{Tr}(\Pi_2\hat\rho^{\,2})=c^2(U-\mathfrak m_2)+(1-c^2)\Sigma_2$（J.5.13 的「一拍后两份的迹」）。第一步不需要本征向量：柯西—施瓦茨不等式 $\langle\rho\mathbf b,\hat\rho^{\,2}\mathbf b\rangle^2\le\lVert\rho\mathbf b\rVert^2\lVert\hat\rho^{\,2}\mathbf b\rVert^2$ 给出 $\langle\mathbf b,\hat\rho^{\,2}\mathbf b\rangle/\langle\mathbf b,\hat\rho^{\,4}\mathbf b\rangle\le\lVert\rho\mathbf b\rVert^2\lVert\hat\rho\mathbf b\rVert^2/\langle\rho\mathbf b,\hat\rho^{\,2}\mathbf b\rangle^2$。把 $\ell\hat\rho=c\rho+\varepsilon\operatorname{diag}\rho$ 代入右边，$\ell$ 在比与迹之间相消；又 $c^2(U-\mathfrak m_2)+(1-c^2)\Sigma_2=c^2\bigl(U-\mathfrak m_2+(\tfrac{2\varepsilon}c+\tfrac{\varepsilon^2}{c^2})\Sigma_2\bigr)$。按 $\varepsilon$ 展开到一阶，右边的比是 $\lVert\rho\mathbf b\rVert^4/\langle\mathbf b,\rho^3\mathbf b\rangle^2$ 乘以 $1+\tfrac{2\varepsilon}c\bigl(\tfrac{\langle\rho\mathbf b,(\operatorname{diag}\rho)\mathbf b\rangle}{\lVert\rho\mathbf b\rVert^2}-\tfrac{\langle\rho^2\mathbf b,(\operatorname{diag}\rho)\mathbf b\rangle}{\langle\mathbf b,\rho^3\mathbf b\rangle}\bigr)-\tfrac{2\varepsilon}c\,\mathfrak o_{\mathbf b}$，再加 $O(\varepsilon^2)$，其中 $\mathfrak o_{\mathbf b}=\sum_i\langle\mathbf f_i,\rho\mathbf b\rangle^2d_i/\langle\mathbf b,\rho^3\mathbf b\rangle$。最后一项给出主项 $-\tfrac{2\varepsilon}c\hat U\mathfrak o_{\mathbf b}$，$\Sigma_2$ 一项给出 $+\tfrac{2\varepsilon}c\Sigma_2$，合起来是 $\hat U'\le\hat U-\tfrac{2\varepsilon}c\bigl(\hat U\,\mathfrak o_{\mathbf b}-\Sigma_2\bigr)$ 加上两项误差与 $C\varepsilon^2$。一项误差是中间括号里的差，它在 $\rho(\rho\mathbf b)=\rho\mathbf b$ 时为零，量的是 $\rho\mathbf b$ 离本征向量多远：它不超过 $C\varepsilon$ 乘以 $\rho(\rho\mathbf b)$ 到 $\rho\mathbf b$ 的倍数的最小距离（倍数取瑞利商 $\langle\mathbf b,\rho^3\mathbf b\rangle/\lVert\rho\mathbf b\rVert^2$ 时最小）；倍数取 $1$ 时距离的平方是 $\langle\mathbf b,\rho^2(I-\rho)^2\mathbf b\rangle$，而 $\rho^2(I-\rho)^2\le\tfrac14(\rho-\rho^2)$，所以这一项不超过 $C\varepsilon\sqrt{\mathfrak m_{\mathbf b}}\le C\varepsilon\sqrt{\mathfrak m_2}$。另一项是 $\lVert\rho\mathbf b\rVert^4/\langle\mathbf b,\rho^3\mathbf b\rangle^2$ 乘以 $U-\mathfrak m_2$ 与 $\hat U$ 之差，来自平方：零阶项是 $(U-\mathfrak m_2)\lVert\rho\mathbf b\rVert^4/\langle\mathbf b,\rho^3\mathbf b\rangle^2$，由 $\lVert\rho\mathbf b\rVert^4\le\langle\mathbf b,\rho\mathbf b\rangle\langle\mathbf b,\rho^3\mathbf b\rangle$，它不超过 $(U-\mathfrak m_2)\langle\mathbf b,\rho\mathbf b\rangle^2/\lVert\rho\mathbf b\rVert^4=\hat U\,\frac{1-\mathfrak m_2/U}{1-\mathfrak m_{\mathbf b}/\langle\mathbf b,\rho\mathbf b\rangle}$；$U-\langle\mathbf b,D\mathbf b\rangle$ 是 $D$ 在与 $\mathbf b$ 正交的三维上的迹，不超过 $3\Phi$，又 $\mathfrak m_{\mathbf b}\le\mathfrak m_2$，所以它不超过 $\hat U(1+C\Phi\,\mathfrak m_2)$。零阶项可能略大于 $\hat U$：平方这一步对 $\hat U$ 不一定有利，但至多不利 $C\Phi\,\mathfrak m_2$。$(1-c^2)\Sigma_2$ 一项同样处理。最后，$\hat U\ge U$ 与 $\langle\mathbf b,\rho^3\mathbf b\rangle\le\lVert\rho\mathbf b\rVert^2$ 给出 $\hat U\,\mathfrak o_{\mathbf b}-\Sigma_2\ge\mathfrak W\ge0$，而 $\tfrac{2\varepsilon}c\ge2\varepsilon$。

**引理 9（谱隙）。** 设 $0<\varepsilon\le\tfrac1{10}$，$0\le\rho_0\le I$，$\lambda_{\max}(\rho_0)=1$，$\operatorname{rank}\rho_0\le k$，$\mathfrak s_k=k-\operatorname{Tr}\rho_0$；记 $\lambda_i(\cdot)$ 为第 $i$ 大的本征值。对任意一列标准正交的八格（不必是顶点标架），每个 $n\ge0$ 有

$$
\lambda_{k+1}(\rho_n)\ \le\ 2\varepsilon^2,\qquad 1-\lambda_k(\rho_n)\ \le\ 2^n\,(\mathfrak s_k+2\varepsilon).
$$

证明。$0\le\operatorname{diag}\rho\le I$，所以由外尔不等式 $c\lambda_i(\rho)\le\lambda_i\bigl(D_\eta(\rho)\bigr)\le c\lambda_i(\rho)+\varepsilon$；取 $i=1$ 得 $c\le\ell\le1$；又 $\lambda_i(\rho')=\lambda_i\bigl(D_\eta(\rho)\bigr)^2/\ell^2$。上段：$\lambda_k(\rho')\ge c^2\lambda_k(\rho)^2$，所以 $1-\lambda_k(\rho')\le2\bigl(1-\lambda_k(\rho)\bigr)+2\varepsilon$，即 $1-\lambda_k+2\varepsilon$ 每拍至多翻倍；初态 $1-\lambda_k(\rho_0)\le\sum_{i\le k}\bigl(1-\lambda_i(\rho_0)\bigr)=\mathfrak s_k$。下段：$\lambda_{k+1}(\rho')\le\bigl(\lambda_{k+1}(\rho)+\varepsilon/c\bigr)^2$，$\lambda_{k+1}(\rho_0)=0$；若 $\lambda_{k+1}(\rho)\le2\varepsilon^2$，则 $\lambda_{k+1}(\rho')\le\varepsilon^2\bigl(2\varepsilon+\tfrac1{1-\varepsilon}\bigr)^2$，括号的平方随 $\varepsilon$ 递增，在 $\tfrac1{10}$ 处是 $\tfrac{3481}{2025}<2$。下段的界靠的是去相干在平方之前：每拍漏出的 $O(\varepsilon)$ 经平方变成 $O(\varepsilon^2)$。

**引理 10（缺陷的一拍）。** 设 $0\le\rho\le I$，$\lambda_{\max}(\rho)=1$，$0<\varepsilon\le\tfrac1{10}$，$\mathbf b$ 是任一单位向量，$\mathfrak m_{\mathbf b}$ 照上面定义。则一拍之后

$$
\mathfrak m_{\mathbf b}(\rho')\ \ge\ \langle\mathbf b,(\rho^2-\rho^4)\mathbf b\rangle-\frac{2\varepsilon}\ell\bigl(\lVert\rho\mathbf b\rVert^2+\lVert(\rho-\rho^3)\mathbf b\rVert\bigr)-\frac{7\varepsilon^2}{\ell^2} .
$$

证明。照第 4 节的 (e)，$\hat\rho-\rho=\tfrac\varepsilon\ell K$，$K=\operatorname{diag}\rho-\tfrac{\ell-c}\varepsilon\,\rho$，而 $0\le\ell-c\le\varepsilon$，所以 $-I\le K\le I$。$\mathfrak m_{\mathbf b}(\rho')=\lVert\hat\rho\mathbf b\rVert^2-\lVert\hat\rho^{\,2}\mathbf b\rVert^2$。展开：$\lVert\hat\rho\mathbf b\rVert^2\ge\lVert\rho\mathbf b\rVert^2+\tfrac{2\varepsilon}\ell\langle\rho\mathbf b,K\mathbf b\rangle$；$\lVert\hat\rho^{\,2}\mathbf b\rVert^2\le\langle\mathbf b,\rho^4\mathbf b\rangle+\tfrac{2\varepsilon}\ell\bigl(\langle\rho^3\mathbf b,K\mathbf b\rangle+\langle\rho^2\mathbf b,K\rho\mathbf b\rangle\bigr)+\tfrac{7\varepsilon^2}{\ell^2}$，二阶以上各项合计不超过 $\tfrac{523}{81}\cdot\tfrac{\varepsilon^2}{\ell^2}$（用 $\tfrac\varepsilon\ell\le\tfrac\varepsilon c\le\tfrac19$）。两式相减，一阶项是 $\tfrac{2\varepsilon}\ell$ 乘以 $\langle(\rho-\rho^3)\mathbf b,K\mathbf b\rangle-\langle\rho^2\mathbf b,K\rho\mathbf b\rangle$：前者不小于 $-\lVert(\rho-\rho^3)\mathbf b\rVert$；后者里 $\langle\rho^2\mathbf b,K\rho\mathbf b\rangle\le\langle\rho^2\mathbf b,(\operatorname{diag}\rho)\,\rho\mathbf b\rangle\le\lVert\rho^2\mathbf b\rVert\,\lVert\rho\mathbf b\rVert\le\lVert\rho\mathbf b\rVert^2$。

**引理 11（起点的差）。** 在骨架的前提下，对每个大于 $\tfrac25$ 的常数，$\varepsilon$ 充分小时 $\mathfrak m_{\mathbf b,0}$ 与 $\hat U_0-U_0$ 都不超过这个常数乘以 $\varepsilon$。若只用第 1 步，$\hat U_0-U_0\le C\,\mathfrak m_{2,0}$ 只是 $O(\varepsilon L)$，会吃掉对数项。所以倒着看：起初的缺陷若比 $\tfrac25\varepsilon$ 大出很多，由于谱分成两段（引理 9），它每拍几乎翻倍、每拍至多少掉约 $\tfrac25\varepsilon$（引理 10），约 $2\log_2L$ 拍后就会长到约 $L^2$ 倍，超过 $U$ 的下降给出的总预算 $\sum_n\mathfrak m_{2,n}\le C_\star\varepsilon L$。证明。取 $\mathfrak n=\lceil2\log_2L\rceil$，$\varepsilon$ 小时 $\mathfrak n<H$。由骨架第 1 步 $\mathfrak s_k\le C\varepsilon L$，所以 $\mathfrak x=2^{\mathfrak n}(\mathfrak s_k+2\varepsilon)\le2L^2(C\varepsilon L+2\varepsilon)\to0$；取 $\varepsilon$ 小到使 $3\mathfrak x<1$。由引理 9，$n\le\mathfrak n$ 时 $\rho_n$ 的谱在 $[0,2\varepsilon^2]$ 与 $[1-\mathfrak x,1]$ 这两段里。

1. $\rho^2-\rho^4=(\rho-\rho^2)\,\rho(I+\rho)$；在上段 $\rho(I+\rho)\ge(1-\mathfrak x)(2-\mathfrak x)\ge2-3\mathfrak x>0$，在下段 $\rho-\rho^2\le2\varepsilon^2$。所以 $\langle\mathbf b,(\rho_n^2-\rho_n^4)\mathbf b\rangle\ge(2-3\mathfrak x)\bigl(\mathfrak m_{\mathbf b,n}-2\varepsilon^2\bigr)$。
2. 在两段上 $\rho-\rho^3$ 分别不超过 $2\mathfrak x$ 与 $2\varepsilon^2$，所以 $\lVert(\rho_n-\rho_n^3)\mathbf b\rVert\le2\mathfrak x$（$\mathfrak x\ge4\varepsilon>2\varepsilon^2$）。
3. $\mathbf b$ 在第二份里，所以 $\lVert\rho_n\mathbf b\rVert^2\le\langle\mathbf b,\rho_n\mathbf b\rangle\le U_n\le\tfrac15+C\varepsilon L$。
4. 由引理 10 与 $\ell\ge c$，$\mathfrak m_{\mathbf b,n+1}\ge(2-3\mathfrak x)\,\mathfrak m_{\mathbf b,n}-\bigl(\tfrac25+o(1)\bigr)\varepsilon$，其中 $o(1)$ 由 $\mathfrak x$、$\varepsilon L$ 与 $\varepsilon$ 组成：缺陷每拍几乎翻倍，至多少掉约 $\tfrac25\varepsilon$。
5. 从 $\mathfrak n$ 倒推回 $0$：$\mathfrak m_{\mathbf b,0}\le\bigl(\tfrac25+o(1)\bigr)\varepsilon/(1-3\mathfrak x)+(2-3\mathfrak x)^{-\mathfrak n}\,\mathfrak m_{\mathbf b,\mathfrak n}$（几何级数 $\sum_{j\ge1}(2-3\mathfrak x)^{-j}=1/(1-3\mathfrak x)$，这里用到 $3\mathfrak x<1$）。
6. $\mathfrak m_{\mathbf b,\mathfrak n}\le\mathfrak m_{2,\mathfrak n}\le C_\star\varepsilon L$（骨架第 2 步），$(2-3\mathfrak x)^{-\mathfrak n}\le L^{-2}e^{3\mathfrak x\mathfrak n}$，而 $\mathfrak x\mathfrak n\to0$，所以第二项是 $o(\varepsilon)$。

最后，形状在 $n=0$ 也成立，给出 $\lVert\rho_0\mathbf b\rVert^2\ge(\tfrac25-\Phi)^2+(\tfrac15-\Phi)^2$，所以 $U_0/\lVert\rho_0\mathbf b\rVert^2\le1+C\Phi$，$\hat U_0-U_0=U_0\,\mathfrak m_{\mathbf b,0}/\lVert\rho_0\mathbf b\rVert^2$ 同样不超过 $\bigl(\tfrac25+o(1)\bigr)\varepsilon$。

**合账。** 由骨架第 3 步与引理 7，$n<\mathfrak N$ 时 $\mathfrak W_n\ge\tfrac1{25}\bigl(k-1-2^n\mathfrak b\bigr)-C\Phi>0$，引理 8 适用。把它对 $n<\mathfrak N$ 相加，用 $U_{\mathfrak N}\le\hat U_{\mathfrak N}$、$\sum_{n<\mathfrak N}2^n\mathfrak b\le\tfrac18$、$\sum_n\mathfrak m_{2,n}\le C_\star\varepsilon L$、$\varepsilon\sum_n\sqrt{\mathfrak m_{2,n}}\le\varepsilon\sqrt{L\cdot C_\star\varepsilon L}$ 与引理 11：

$$
U_{\mathfrak N}\ \le\ U_0+\bigl(\tfrac25+\tfrac1{100}\bigr)\varepsilon-\tfrac{2(k-1)}{25}\,\varepsilon\,\mathfrak N+o(\varepsilon).
$$

同上面合账的第 5 步，代入第 1 步与 $\mathfrak N\ge-\log_2\bigl(\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)-4$：右边对 $\mathfrak s_k$ 的导数不超过 $-\tfrac1{5k}+\tfrac{2(k-1)}{25\cdot8\ln2}$，即 $-0.0855\ldots$ 与 $-0.0378\ldots$，所以取 $\mathfrak s_k=0$；再用 $\tfrac{\mathfrak r}{5(5k-\mathfrak r)}=\tfrac{\mathfrak r}{25k}+O(\varepsilon^2L^2)$、$\mathfrak t=\tfrac2{25}\varepsilon+O(\varepsilon^2)$ 与 $\log_2\tfrac{8\varepsilon}{1-\varepsilon}+4=7-L+O(\varepsilon)$，得

$$
0\ \le\ U_{\mathfrak N}-\underline U_c\ <\ \frac{\mathfrak r}{25k}-\frac{2(k-1)}{25}\,\varepsilon L+\varepsilon\Bigl(\frac{14(k-1)}{25}+\frac2{25}+\frac1{100}+\frac25\Bigr)+o(\varepsilon).
$$

括号乘以 $25k$ 是 $\tfrac{105}2$（$k=2$）与 $\tfrac{483}4$（$k=3$）。取 $\mathfrak r=2k(k-1)\,\varepsilon L-\hat C_k\,\varepsilon$（$\varepsilon$ 小时它在 $(0,2k(k-1)\,\varepsilon L]$ 里），右边是 $\varepsilon\bigl(\tfrac{105}2-53\bigr)/50$ 或 $\varepsilon\bigl(\tfrac{483}4-121\bigr)/75$ 加上 $o(\varepsilon)$，$\varepsilon$ 小时为负，矛盾。所以 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\le5k-1-\mathfrak r$。任何大于 $\tfrac{105}2$、$\tfrac{483}4$ 的常数都可以代替 $53$、$121$；括号里依次是 $\mathfrak N$ 的下界里少掉的 $7$ 拍、$\underline U_c$ 比 $\tfrac15$ 低出的部分、$T_1$ 下降对 $\mathfrak W$ 的影响与起点的差。

**三条合起来。** $k=2,3$ 时 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)=5k-1-2k(k-1)\,\varepsilon L+O(\varepsilon)$，所以 $\lim_{\varepsilon\to0^+}\frac{5k-1-r^{(k)}_{\mathrm{best}}(1-\varepsilon)}{\varepsilon L}=2k(k-1)$，即 $4$ 与 $12$。在显式的范围 $0<\varepsilon\le2^{-12}$ 上已证的是下界与系数为 $c_k$ 的上界，即这个比值夹在 $c_k-\tilde C_k/L$ 与 $2k(k-1)+C_k'/L$ 之间。$k=4$ 时由 $r^{(4)}_{\mathrm{best}}\le r_{\mathrm{best}}$、第 4 节的上界与上面的下界，同样是 $19-24\,\varepsilon L+O(\varepsilon)$。

**这一族的临界比（形式渐近，不是证明）。** 上面的下界（所用的态就在这一族里，所以它对这一族的临界比同样成立）与系数为 $2k(k-1)$ 的上界（这一族的态秩恰为 $k$，所以 $\varrho^{(k)}_{\mathrm{crit}}\le r^{(k)}_{\mathrm{best}}$，上界对它也成立）已经证明，两侧对数项的系数都是 $2k(k-1)$；这一族里临界比的展开与常数 $C_k$ 的值仍只有形式渐近。照第 3 节的两个时间尺度，形式地展开这一族里临界的态；记号沿用第 3 节（$\kappa$、$\mu$、$\mu_*$、$Z$、$P$），只是坐标由角度 $\phi$ 换成 $\psi=x_0/\delta$（块纯时 $\psi=\cot^2\phi$，$\psi=4$ 对应 $\phi_*$），$1-\kappa$ 是填充的本征值 $x_1$ 与块的本征值 $x_0+\delta$ 之比。到 $\varepsilon$ 的一阶，一拍是

$$
\psi'-\psi=\frac\varepsilon2\,\psi\Bigl((k-1)(1-\kappa)+\frac{\psi-4}{\psi+1}\Bigr),\qquad \kappa'=2\kappa-\frac{k-1}{10}\,\varepsilon ,
$$

后一式取的是 $\psi=4$、$\kappa\to0$ 处的系数（$k=4$ 时就是第 3 节的 $0.3\,\varepsilon$）。推导：去相干把块 $\bigl(\begin{smallmatrix}x_0&2g\\2g&\delta\end{smallmatrix}\bigr)$ 变成 $\bigl(\begin{smallmatrix}y_0&2cg\\2cg&\delta\end{smallmatrix}\bigr)$，再平方，所以块纯时 $\psi'=(y_0^2+c^2x_0\delta)/(\delta^2+c^2x_0\delta)$；平方后块的行列式是去相干后的行列式的平方，块仍纯到 $O(\varepsilon^2)$；$x_1'=y_1^2$。取 $\kappa_0=\bigl(\tfrac{k-1}{10}+\mu\bigr)\varepsilon$，则 $1-\kappa_n\approx e^{-\mu\varepsilon2^n}$，填充每拍把 $\psi$ 推向第一份 $\tfrac\varepsilon2\psi(k-1)(1-\kappa_n)\approx2(k-1)\varepsilon(1-\kappa_n)$，合计 $2(k-1)\varepsilon Z(\mu\varepsilon)$。填充消失之后 $\psi=4$ 是不稳定的不动点，$\psi-4$ 每拍乘以 $1+\tfrac{2\varepsilon}5$，与第 3 节的鞍点相同；临界的态恰好停在它上面，所以 $\psi_0\approx4-2(k-1)\varepsilon Z(\mu\varepsilon)$。权重之比 $(k-1)(1-\kappa_0)(\psi_0+1)+\psi_0$ 对 $\psi_0$ 的导数是 $k$，对 $\kappa_0$ 的导数是 $-5(k-1)$，所以它约为 $5k-1-\varepsilon\bigl(2k(k-1)Z(\mu\varepsilon)+\tfrac12(k-1)^2+5(k-1)\mu\bigr)$。对 $\mu$ 取最大，$\mu_*=\tfrac{2k}{5\ln2}$，记这一族的临界比为 $\varrho^{(k)}_{\mathrm{crit}}$（以 $\mathfrak T_k'$ 判不胜出、以 J.5.13 的 $u_*$ 判胜出之间的分界），得到形式展开

$$
\varrho^{(k)}_{\mathrm{crit}}(1-\varepsilon)\approx5k-1-2k(k-1)\,\varepsilon\log_2\frac1\varepsilon-C_k\,\varepsilon,\qquad C_k=\frac{(k-1)^2}2+k(k-1)+\frac{2k(k-1)}{\ln2}\Bigl(1-\gamma_{\mathrm E}-\ln\frac{2k}{5\ln2}\Bigr),
$$

$C_2=4.1124\ldots$，$C_3=5.8177\ldots$，最优的 $\kappa_0$ 约为 $\bigl(\tfrac{k-1}{10}+\mu_*\bigr)\varepsilon$，即 $1.2541\ldots\varepsilon$ 与 $1.9312\ldots\varepsilon$；$C_k$ 上还叠着一个幅度为 $2k(k-1)$ 乘以 $P$ 的幅度的振荡。$k=4$ 时 $2k(k-1)=24$，$\mu_*$ 与 $C_4$ 逐项就是第 3 节的 $\mu_*$ 与 $C_0$（$\tfrac{(k-1)^2}2+k(k-1)=\tfrac{33}2$）：第 3 节里对角度的导数 $80$ 乘以每拍的推动 $0.3\,\varepsilon$，在这里成了对 $\psi$ 的导数 $k$ 乘以每拍的推动 $2(k-1)\varepsilon$。数值上（`NUM`，扩展精度浮点，对 $x_0/\delta$ 二分、对 $\kappa_0$ 黄金分割，第一份胜出的一侧用 $u_*$ 或“填充已消失而 $x_0/\delta>6$”的截断），$(5k-1-\varrho^{(k)}_{\mathrm{crit}})/\varepsilon-2k(k-1)L$ 在 $\varepsilon=10^{-4},\ 10^{-5},\ 10^{-6}$ 处，$k=2$ 是 $4.0859,\ 4.1081,\ 4.1118$，$k=3$ 是 $5.6941,\ 5.7977,\ 5.8148$，都从下方趋向 $C_k$；同一个程序取 $k=4$ 时，重现了第 7 节表中 $c=0.9999$ 与 $c=0.99999$ 两行的临界比的全部位数。另一套独立写成的程序（长双精度，胜出一侧只用 $u<u_*$、不用截断，对 $\kappa_0$ 作逐次抛物线插值）重算了这六个值与 $k=4$ 的两行，都一致到所列的位数；最优的 $\kappa_0/\varepsilon$ 在 $k=2$、$\varepsilon=10^{-5}$ 处约为 $1.254$，在 $k=3$、$\varepsilon=10^{-6}$ 处约为 $1.931$（最优处很平，第四位定不准）。已证的 $C_k'$（$16$、$33$、$53$）比形式值 $C_k$（$4.1124\ldots$、$5.8177\ldots$、$C_0=2.1746\ldots$）大一截：证明不追求最优的常数，差距的来源见上面的「常数」；上界一侧的 $\hat C_k$（$53$、$121$）同样只说明余项是 $O(\varepsilon)$。沿上面下界的态的轨道（`NUM`，六十位精度的真实一拍）：$k=2,3,4$ 与七个 $\varepsilon$（$2^{-30}\le\varepsilon\le2^{-10}$）上，它们都比 $N$ 早一到两拍进入 $\mathfrak T_k'$，$\xi_n/\varepsilon$ 的最小值是 $0.18$、$0.36$、$0.57$，远大于证明用的 $\tfrac1{100}$；在 $\varepsilon=2^{-10},\ 2^{-13},\ 10^{-4}$ 上保持 $\kappa_0$、把 $\xi_0$ 压到临界值以下 $10^{-6}\varepsilon$，轨道就改为第一份胜出，由此量出这些态的权重之比比同一 $\kappa_0$ 的临界比低约 $7.2\,\varepsilon$、$22\,\varepsilon$、$46\,\varepsilon$。

**纯态的搜索（`NUM`）。** 纯态里权重之比大于 $4$ 而第一份不胜出的例子没有找到：$c=0.3,\ 0.5,\ 0.7,\ 0.9$，$\gamma_2\in[U_c(c),\tfrac15)$；五槽纯态取 $\gamma_2=0.19999,\ 0.1999$ 与 $\tfrac12(U_c+\tfrac15)$，行的序列取长度不超过 $8$ 的全部词再接一种固定行（$19683$ 条）；随机纯态各 $300$ 个、词长不超过 $6$；顶点对 $200$ 个；从五槽形状加噪声出发的爬山每个 $c$ 二十条链、每条六十步；拍数上限 $2\times10^5$。每条序列都由定理 U 的证书判为第一份胜出。最慢的是五槽纯态本身：权重之比 $4.00025$ 时，四个 $c$ 依次要 $16,\ 24,\ 50,\ 157$ 拍。这只覆盖短词加固定行与小规模的爬山。

## 数值（`NUM`）

- 族的临界比在 $c\to1$ 的值（定义见 J.5.13 第 1 节，$c\le0.999$ 的值在 J.5.13 第 9 节）。相干取满，只用带符号置换的门，在本征坐标里迭代精确的一拍；第一份胜出用 J.5.13 已证的判据 $u_*$，进入 $\mathfrak T$ 算另一侧；对每个 $\kappa_0$ 把 $\xi_0$ 二分到 $10^{-18}$，对 $\kappa_0$ 用网格加逐次抛物线插值求最大，扩展精度，每条轨道至多 $\tfrac{3000}\varepsilon$ 拍，少数轨道到上限仍未分出。另一套程序直接迭代 $(h,b,g,\delta)$ 的一拍、对 $\kappa_0$ 作黄金分割，在 $c=0.99,\ 0.998,\ 0.999,\ 0.9999$ 上与上面这套程序的临界比一致到第十二位（$c=0.9999$ 的值在下表里，其余三个 $c$ 的值折算成 $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ 列在下一段）。

  | $c$ | $\varrho_{\mathrm{crit}}$ | $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ | $\kappa_0/\varepsilon$ | $\xi_0/\varepsilon$ |
  | --- | --- | --- | --- | --- |
  | $0.9995$ | $18.867855729838$ | $1.109717$ | $2.60088$ | $2.83167$ |
  | $0.9998$ | $18.940694118917$ | $1.624308$ | $2.60501$ | $3.22619$ |
  | $0.9999$ | $18.967924772245$ | $1.847180$ | $2.60654$ | $3.52540$ |
  | $0.99995$ | $18.982755620242$ | $1.982498$ | $2.60737$ | $3.82496$ |
  | $0.99998$ | $18.992465744219$ | $2.081418$ | $2.60789$ | $4.22125$ |
  | $0.99999$ | $18.995992473110$ | $2.121318$ | $2.60809$ | $4.52114$ |

  J.5.13 第 9 节的七个 $c$（$0.9,\ 0.95,\ 0.98,\ 0.99,\ 0.995,\ 0.998,\ 0.999$）上，$(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ 依次是 $-8.797527,\ -8.786958,\ -6.509463,\ -4.346175,\ -2.412114,\ -0.504282,\ 0.462686$，$\kappa_0/\varepsilon$ 从 $2.13211$ 升到 $2.59483$；两者都单调上升，与趋于第 3 节的 $C_0$ 与 $0.3+\mu_*=2.6083\ldots$ 相符。$\varepsilon=10^{-5}$ 时 $\xi_0/\varepsilon$ 的形式值 $0.3\,Z(\mu_*\varepsilon)$ 是 $4.5211$，与表中一致。
- 拟合。用 $\varepsilon\le10^{-3}$ 的七个点，把 $(19-\varrho_{\mathrm{crit}})/\varepsilon-24L$ 拟合为常数减去 $\varepsilon L^2$、$\varepsilon L$、$\varepsilon$ 三项：自由常数时常数项是 $2.17470679$，与 $C_0=2.1746540\ldots$ 相差约 $6\times10^{-5}$，与周期项的幅度同量级，所以一阶模型没有漏掉 $O(\varepsilon)$ 的项；固定常数为 $C_0$ 时 $\varepsilon L^2$ 的系数是 $22.604$，自由常数时是 $22.67$。$\varepsilon L$ 项的系数也不小（绝对值约 $55$），所以收敛很慢。
- 相干不取满时临界比更小：$4g^2$ 取满时的 $0.999,\ 0.99,\ 0.9$ 倍，在所算的 $c=0.9,\ 0.95,\ 0.99,\ 0.999$ 的九组上都比取满时小，例如 $c=0.999$ 取 $0.999$ 倍时是 $18.74857$ 对 $18.76035$。这只是这些点上的数值。
- 沿第 1 节定理的轨道（$\varepsilon=2^{-12},\ 2^{-20},\ 2^{-30}$）：第一阶段 $\lambda_W^-/\varepsilon^2$ 约为 $0.12$，进入 $\mathfrak T$ 时降到约 $0.040$，都在引理 1 的 $0.18$ 之内。
- 第 5 节的模型：在原坐标里直接施六十四个真实的门（由四元数乘法造出），二十条序列、每条三十拍，与随动坐标里“两叶 × 当拍行的顶点标架”上的去相干逐元比较，最大差 $9\times10^{-15}$；枚举全部 $64\times64$ 对门，行的转移概率是留在原行 $\tfrac12$、换到另两行各 $\tfrac14$。
- 第 5 节引理 1 的常数很宽：$\varepsilon=0.05,\ 0.02,\ 0.005$ 各两万个态（一部分 $\lambda_\perp=2\varepsilon^2$ 贴界）再各爬山，$\lambda_\perp'/t_\varepsilon^2$ 最大 $0.280$，$\lvert R\rvert/\varepsilon^2$ 最大 $0.252$，$\lVert v'-v\rVert/\varepsilon$ 最大 $0.321$，界分别是 $1$、$1.49$、$0.562$。引理 2 的界 $\tfrac1{3\sqrt3}$ 由抽样加爬山取到。

## 尚未证明的部分

- $O(\varepsilon)$ 项与显式的范围。已证的是 $0<\varepsilon<\varepsilon_0$ 时 $-53\,\varepsilon\le r_{\mathrm{best}}(1-\varepsilon)-19+24\,\varepsilon\log_2\tfrac1\varepsilon\le174\,\varepsilon$（第 1、4 节），其中 $\varepsilon_0$ 没有显式的值；带显式范围的上界里对数项的系数是 $\tfrac{96}5$，把系数 $24$ 做到显式的范围上没有做。第 1 节的态在五槽族里、只用带符号置换的门，所以同一个下界对族的临界比 $\varrho_{\mathrm{crit}}(1-\varepsilon)$ 也成立，而按定义 $\varrho_{\mathrm{crit}}\le r_{\mathrm{best}}$；于是 $0<\varepsilon<\varepsilon_0$ 时 $0\le r_{\mathrm{best}}(1-\varepsilon)-\varrho_{\mathrm{crit}}(1-\varepsilon)\le227\,\varepsilon$，$0<\varepsilon\le2^{-12}$ 时这个差不超过 $\tfrac{24}5\,\varepsilon\log_2\tfrac1\varepsilon+191\,\varepsilon$（手工推导）。$O(\varepsilon)$ 项的精确值只有猜想：$r_{\mathrm{best}}(1-\varepsilon)=19-24\,\varepsilon\log_2\tfrac1\varepsilon-C_0\,\varepsilon+o(\varepsilon)$，它由 J.5.13 第 10 节的猜想 $r_{\mathrm{best}}=\varrho_{\mathrm{crit}}$ 与第 3 节的形式渐近合起来得到。
- $C_0$。族的临界比的展开 $19-24\,\varepsilon L-C_0\,\varepsilon+O(\varepsilon^2L^2)$、$C_0$ 的闭式与二阶系数只有形式渐近与数值；“相干取满时临界比最大”也只在所算的点上成立。第 2 节的证书只给出下界的一半，而且只在列出的 $\varepsilon$ 上。
- 定理 T 的常数。显式的界在 $c\le0.999$ 这类数值可及的参数上是空的；把常数改到在 $c=0.99$ 之类的参数上有意义，没有做。推论 T′ 没有写出显式的常数。
- 一般的初态。$\gamma_2=\tfrac12$ 的一般形状胜率趋于 $\tfrac12$ 只有数值与启发式的论证；证明缺多拍形状演化下的鞅中心极限定理，以及逃出 $O(\sqrt\varepsilon)$ 的邻域之后由定理 T 接手的论证。在 $\gamma_2=\tfrac12$ 上永远平局的形状，已知的只有换叶对称的一类，没有完整的分类。最大本征值重根的初态没有讨论。
- 低秩的态。猜想：对每个 $0<c<1$，$r^{(1)}_{\mathrm{best}}(c)=4$，即纯态的 $\gamma_2<\tfrac15$ 时第一份对每一条门序列胜出；定理 U 只给出 $\gamma_2<U_c(c)$ 的情形，第 6 节的搜索没有找到反例。在第 6 节表中的 $c$ 上，$r^{(2)}_{\mathrm{best}}(c)$、$r^{(3)}_{\mathrm{best}}(c)$ 的值只知道夹在表里的下界与 $k/U_c(c)-1$ 之间；$2^{-12}<1-c<1$ 时，$k=2,3$ 的 $r^{(k)}_{\mathrm{best}}(c)<5k-1$ 没有证明。$k=2,3$ 时对数项的系数 $2k(k-1)$ 两侧都已证明，但上界一侧只在不显式的 $\varepsilon<\varepsilon_0$ 上成立；带显式范围的上界里系数只是 $c_k$（$\tfrac{16}{15}$、$\tfrac{24}5$），把系数 $2k(k-1)$ 做到显式的范围上没有做，原因同第 4 节：$\Phi$ 只有 $(\varepsilon L)^{1/5}$ 的量级。$O(\varepsilon)$ 项的精确值也不知道：已证的只是 $\varepsilon<\varepsilon_0$ 时它在 $-C_k'\,\varepsilon$ 与 $\hat C_k\,\varepsilon$ 之间，这一族的临界比的形式渐近给出 $-C_k\,\varepsilon$。
