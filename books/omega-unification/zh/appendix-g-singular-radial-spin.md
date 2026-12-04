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

## 保留有符号标架的有限时域极限 {#ou-retained-signed-limit}

`MODEL / ARGUED` 实际体位置在尖端压掉了方向和标架。若保留实际法线与相干双侧旋子，原网格还能否同时趋近两尖端？答案是：在已规定的共同精度下，水平路径与 Brownian 微闭路对全部当前初态都有连续路径极限；Haar 完成记录还须满足下文的精确初始字条件。这里给出书面论证，不把基路径或径向谱定理当作标架路径的证明。

令 $\bar I=[-u_*,u_*]$，并定义保留载体及实际体商

$$
\begin{aligned}
\mathsf E&=\bar I\times S^2\times\operatorname{Spin}(3),\\
\mathsf Q(u,v,q)&=\left((1+\sqrt2\sin\rho)/2,fv\right),\\
S_v&=\exp[(\pi/2-\rho)v/2],\qquad (A,B)=(S_vq,\bar qS_v).
\end{aligned}
$$

取三个欧氏坐标距离的和为 $d_{\mathsf E}$。实际法线为 $N=\sin\rho+v\cos\rho$。映射 $\Theta=(\mathsf Q,A,B)$ 在闭载体上连续且单射：$AB=N$ 给出 $u=\arcsin(\operatorname{Re}N)/\sqrt2$、$v=\operatorname{Im}N/|\operatorname{Im}N|$，再由 $q=\bar S_vA$ 恢复符号。因 $|\operatorname{Im}N|\ge1/\sqrt2$，这些比较映射及所用导数一致有界。$q$ 与 $-q$ 始终不同；$\mathsf Q$ 则把每个端点的整个 $S^2\times\operatorname{Spin}(3)$ 压成一个物理尖端。

**共同精度与结论。** 使用[原网格与原钟](appendix-a-actual-normal-frame-dynamics.md#ou-actual-normal-frame-diffusion)，固定同一个 $C<\infty$：顶点误差至多 $Ch^5$，质量、电导和角速率的相对误差至多 $Ch^4$，且 $c_\delta h\le\delta\le C_\delta h$；保留完整球面、精确反向和反射匹配。对每列 $L\to u_*$、$n\to\infty$、$h=L/n$ 以及满足这些界的每种选择，不限制 $h/(u_*-L)$。初态可在顶点，或在任一已选非零水平边上，带任意进入有符号标架和原实际年龄。只要其**当前保留状态**律趋于 $\eta$，原连续水平路径就在每个有限 $[0,T]$ 上于 $C([0,T],\mathsf E)$ 弱收敛。此结论包括奇异角向、任意标架、端点质量及其混合。仅有体位置律不足以指定 $\eta$。

记 $\beta=(1-\sin\rho)/2$、$X_i=e_i\times v$、$Y_i=e_i-v_iv$，$H_i=(X_i,\beta Y_iq)$。极限生成元及其 Itô 方程为

$$
\begin{aligned}
\mathcal G&=D^{-1}\left[\partial_u(p\partial_u)+\sum_{i=1}^3H_i^2\right],\\
dU&=(p'/D)dt+\sqrt{2p/D}\,dB_0,\\
dV&=\sqrt{2/D}\sum_iX_i\,dB_i-2V D^{-1}dt,\\
dq&=\sqrt{2/D}\,\beta\sum_iY_iq\,dB_i-2\beta^2qD^{-1}dt.
\end{aligned}
$$

四个 $B_i$ 独立，但 $V,q$ 使用**同一组** $B_1,B_2,B_3$。恒等式 $\sum X_i(Y_i)=0$、$\sum Y_i^2=-2$ 给出所列漂移；径向平行输运恰保持 $q$，无额外径向规范项。完整角向／标架括号为

$$
\begin{aligned}
d\langle(V,q)\rangle_t&=\frac2D\sum_i(X_i,\beta Y_iq)\otimes(X_i,\beta Y_iq)dt,\\
d\langle V,q\rangle_t&=\frac{2\beta}{D}\sum_iX_i\otimes(Y_iq)dt,\\
d\langle U,V\rangle_t&=d\langle U,q\rangle_t=0.
\end{aligned}
$$

交叉括号一般非零。独立添加一组标架噪声会改变此水平过程。

这些系数在紧载体上光滑，$D\ge1$。在环境邻域作光滑截断后，Picard、鞅最大值估计及 Gronwall 给出全局强解、路径唯一性和平方最大值稳定性。Itô 范数恒等式保持 $|V|=|q|=1$。径向系数在端点为零；连续性与唯一性使 $U$ 留在 $\bar I$，端点起步时 $U$ 恒定而 $(V,q)$ 仍演化。内部的停止对数距离具有有界漂移和括号，按[原非击中证明](appendix-a-actual-normal-frame-dynamics.md#ou-global-normal-time-base)排除有限时击中。故所得律保守、连续、Feller 且强 Markov。其物理尖端投影恒定；保留的端点律以指定的 $(v,q)$ 为输入。

原连续 Neumann 带也收敛到它。同步耦合带解与全局解，以 $\epsilon=u_*-L$、$Z=U^L-U$ 及 $\psi(Z)=(|Z|-\epsilon)_+^2$ 比较。上切口 $Z\ge-\epsilon$，下切口 $Z\le\epsilon$，故两个调节项对 $\psi$ 均非正；$\psi'$ 连续，广义 Itô 公式没有局部时原子。原漂移／括号界与 Gronwall 得 $\mathbb E\sup_{t\le T}|U_t^L-U_t|^2\le C_T\epsilon^2$。对共同噪声下光滑的 $(V,q)$ 再用同一估计，得整个 $d_{\mathsf E}$ 的平方界。初始点的稳定性随后把它推广到任意弱收敛的保留初始律，包括切口和端点制备。

## 从原钟到全初态有符号极限 {#ou-retained-signed-clock-proof}

全初态微观结论需要直接检查有符号特征。沿用[共同精度的基证明](appendix-a-actual-normal-frame-dynamics.md#ou-global-normal-time-base)中的标称中心 $u_j$、实际纬度 $\widehat u_j$、原辅助速率 $G_n$、目的地钟 $\sigma_{xy}$，令 $\epsilon=u_*-L$。该处逐边计算给出

$$
\begin{aligned}
f(u_j)&\ge c(\epsilon+h/2),\qquad 0<\sigma_{xy}\le C_1h^2,\\
a_n(x)&=\sum_yG_n(x,y)\sigma_{xy},\qquad D_n=p(u_j)a_n,\\
D_n&=D-p(L)1_{\rm outer}+O(h^2),\\
\|D_n-D\|_\infty&\le C(h^2+\epsilon^2),\qquad c\le D_n\le C.
\end{aligned}
$$

角向项用精确内积 $N_x\cdot N_y=1-\cos^2(\sqrt2\widehat u_j)(1-\cos\delta)(1-v_i^2)$ 求和；$\sum_i(1-v_i^2)=2$ 消去角向奇性。径向中点通量给出 $2p$，外行恰缺 $p(L)$。这解释了分母估计为何一致至尖端，而非使用发散的 $a_n$ 上界。

在同一原辅助路径上取 $A_n(s)=\int_0^sa_n(X_r)dr$、$Y_t=X_{A_n^{-1}(t)}$，及原累计目的地钟 $R_n(t)=\sum_{r\le A_n^{-1}(t)}\sigma_{X_{r-}X_r}$。证明坐标 $Y$ 的生成元是 $B_n=G_n/a_n$；实际选边仍是原 $P_n=G_n/\sum_yG_n$，没有给物理路径添加指数等待。精确补偿给出

$$
\mathbb E\sup_{t\le H}|R_n(t)-t|^2\le4C_1h^2H,
\qquad \frac{d\langle R_n-\operatorname{id}\rangle_t}{dt}
=\sum_yB_n(Y_t,y)\sigma_{Y_ty}^2\le C_1h^2.
$$

坐标／钟的交叉括号为 $O(h)$，仍保留原边与其钟的相关性。固定网格上的二进时段最大值界及 Borel–Cantelli 给出 $R_n(t)/t\to1$，排除原累计时间的 Zeno 累积。

在此坐标中，径向速率为 $p(u_j\pm h/2)(1+O(h^4))/(h^2D_n)$，角向速率为 $(1+O(h^4))/(\delta^2D_n)$，总速率至多 $Ch^{-2}$。实际法线短旋子与光滑 $S_v$ 的二阶展开，一致给出角向步的 $H_i$ 流二阶射流，余项 $O(\delta^3)$。因此配对步给出 $D_n^{-1}\sum H_i^2$，误差 $O(h)$。相对 $O(h^4)$ 的非光滑近似误差乘一次差分也只有 $O(h^3)$；不对误差求导。径向边严格保持 $v,q$，故两个径向交叉括号恰为零；角向漂移与所有坐标乘积的特征一致趋于上式，特别包括 $V/q$ 的交叉项。外行径向括号缺项仅为 $p(L)/D_n=O(\epsilon^2)$。

保留移动切口调节，令 $\ell_h=L-h/2$、$k_n^\pm=p(L)/(hD_n)$ 于相应外行、其余为零，$K_n^\pm(t)=\int_0^tk_n^\pm(Y_s)ds$。径向分解为

$$
U_t=U_0+\int_0^tb_n(Y_s)ds+M_t^u+K_n^-(t)-K_n^+(t),
\qquad b_n\longrightarrow p'/D
$$

一致成立，因补回缺项后是中心差分。$p(L)/h$ 未必趋零，不能预先删除 $K_n^\pm$。驱动和 $(V,q)$ 有有界漂移／括号及 $O(h)$ 跳长；其鞅增量满足 $\mathbb E\sup_{s\le r\le s+\zeta}|M_r-M_s|^4\le C(\zeta^2+h^2\zeta)$。分割并作并集界给出连续极限紧性。原区间 Skorokhod 映射把它传给 $U$ 与净调节。宽度趋于 $2u_*>0$；在驱动振幅小于半宽的时段不能交替触及两端，每个单侧调节增量由驱动振幅控制，故两者分别紧。$U^2$ 恒等式的调节项为 $-2\ell_h(dK_n^++dK_n^-)$，又给出 $\mathbb E(K_n^+(T)+K_n^-(T))\le C_T$。由 $\int(\ell_h\mp U)dK_n^\pm=0$ 传递各端点支撑。

四阶界使鞅及乘积鞅一致可积，全部联合特征因而传到极限。角向噪声映射的核是 $\operatorname{span}(v)$；取其伪逆并在核内补独立 Brownian 分量，径向零系数处亦补独立分量，便表示出上述共享噪声 SDE，加向内调节。同步径向平方差中的调节项非正，Lipschitz 估计给出反射解唯一性，继而给出 $(V,q)$ 唯一性。无调节解本已留在区间内，故两个极限调节都为零。这一识别包含任意保留端点质量。

钟的一致界使其单调广义逆在有限时段趋于恒等；实际弧与对应端点的 $\mathsf E$ 距离为 $O(h)$，连续极限模量遂恢复原连续路径。已选初始边的剩余时间至多 $C_1h^2$、当前到目的地距离 $O(h)$；走完原剩余弧后耦合原未来抽样，趋零时间平移不改变极限。紧载体上的弱初态收敛与已证路径稳定性完成全初态结论。

原平稳边／年龄律未归一为 $\widehat w_xG_n(x,dy)ds$、$0\le s<\sigma_{xy}$，并条件取有符号 Haar。其起点质量为 $\widehat w_xa_n=hD_n(1+O(h^4))$。Riemann 和及弧直径界给出当前律趋于

$$
d\nu=Z^{-1}Ddu\,d\sigma\,d\mathrm{Haar},\qquad
Z=(\pi-1/2)/\sqrt2.
$$

两 Haar 因子都为概率，不另乘双覆盖的二。反射为 $\mathcal R(u,v,q)=(-u,v,-vqi)$；每个 $H_i$ 对球面乘 Haar 无散度，原带对称性及路径收敛给出全局平稳可逆性。普通时间反射是条件平方范数；复合 $\mathcal R$ 只在其不变未来代数上有此正性，完整代数的测试 $u$ 给 $-\int u^2d\nu<0$。有限物理相位的反向还需原弧剖面交织，不能从辅助图可逆性推得。

共同常数是现行联合结论的一部分。历史上若只要求固定 $L$ 的 $O_L(h^4)$，把角速率再乘 $1+(h/(u_*-L))^4$ 仍满足那个较弱合同；沿 $L=nu_*/(n+1)$、$h=u_*/(n+1)$，因子为二。取同样合法弧和更细有理逼近，内部极限却为 $D_2^{-1}[\partial_u(p\partial_u)+2\sum H_i^2]$、$D_2=2p+4\cos^2\rho$，在测试 $u^2$ 上已与 $\mathcal G$ 不同。它只反驳无共同精度的旧读法，不满足本节的共同 $C$，也不反驳现行基定理。

若极限初始律没有保留端点质量，还可采用较弱的局部精度：在每个固定内部紧带上，顶点误差 $e_K$ 与相对速率／质量误差 $\eta_K$ 满足 $e_K/h^2+\eta_K/h\to0$，角步比较常数固定，并满足下文对应的合法性、累计钟／舍入与初始相位条件。停止的有符号测试误差为 $O_K(h+e_K/h^2+\eta_K/h)$；原钟在该带有正下界和有限上界，其鞅括号为 $O_K(h^2)$。故停止路径和钟联合收敛，逆钟给出同一停止水平律；微闭路按下文预算通过。再用内部对数非击中界和两层嵌套切口，使有限时段进入尖端小邻域的概率趋零，最后去掉初始小邻域的任意小质量。由此得局部精度下的内部联合定理，不把它扩成全端点初态定理。原平稳制备若采用此局部版本，还需其通量归一化及尖端质量紧性；共同 $C$ 已由上式直接保证这些条件。

## 合法微闭路与 Brownian 全当前初态 {#ou-retained-literal-brownian}

使用[原三角形、正根及精确钟](appendix-a-actual-normal-frame-dynamics.md#ou-actual-microloop-spin-limits)。每条实际法线短弧都须锐角且严格留在 $|\operatorname{Re}N|<1/\sqrt2$；对 $N\cos t+V\sin t$ 的实部分量，在端点及导数零点检验极值即可。三角形的三弧均在以基点为中心、半径 $2\arctan r<\pi/2$ 的凸球帽内；此半径加舍入裕量小于 $\pi/4-|\rho|$ 是所有平面／方向的充分条件。它不是必要条件。外行中心有 $h/2$ 后退量，水平角弧仅鼓出 $O(h^2)$，故对任意网格／尖端比均存在合法选择，例如足够小的有理 $r\asymp h^3$ 配更细舍入。

保持 $\mathbb Q^4$ 与 $(\mathbb Q/\sqrt2)^4$ 图分别相容，固定精确基点、闭合、反向与反射符号。稠密图只给有理初态弱逼近；它不把可数有理律变成精确 Haar。实 Haar 标架可由有理旋子矩阵作用。轴上的恒等角边有零钟可省去，惰性双三角字虽终点恒等却有正钟，必须完整保留。严格法线边界只能作为极限保留面，不能成为有限弧。

固定有限 $\lambda>0$、$\kappa>0$、$0<\alpha<1$。令 $d_\lambda=\kappa\lambda/[3(1-\alpha)]$，保持原 $M=\max(1,\lceil48d_\lambda/r^2\rceil)$，则 $\phi_r=\arctan r^2$、$\tau\sim r^4/(6d_\lambda)$、$\phi_r^2/(6\tau)\to d_\lambda$。要求 $r\to0$、$\tau=o(h^2)$ 及每圈实际旋子和钟误差为 $o(\tau)$。逐顶点误差 $\varepsilon_r\le r^8$ 给 $O(M\varepsilon_r)/\tau=O(d_\lambda^2r^2)\to0$；也允许更细舍入。所有受支持方向均须合法，不删选或重抽方向。

原选边核的平均目的地钟有一致下界。辅助总离开率 $\lambda_n\le C/(ph^2)$，而 $a_n\ge c/p$，故 $\mathbb E[\sigma_{j+1}\mid\text{当前顶点}]=a_n/\lambda_n\ge ch^2$。将此式累加到首次越过水平时段 $H$，用超调至多 $C_1h^2$，先截断停止指标再单调收敛，得

$$
\mathbb E N_h(H)\le C(1+H/h^2).
$$

此处使用角向好轴及速率比较；尖端附近径向选择概率本身没有统一正下界。原分配 $\lfloor(1-\alpha)\sigma_j/(\alpha\tau)\rfloor$ 的总取整损失至多 $\tau N_h$，故趋零。独立对称六选闭路的 Taylor 余项为 $O(\phi_r^4/\tau)\to0$，漂移和括号为 $O(1)$，故其右乘游走在竖直时间中趋于 $d_\lambda\Delta_{\rm Spin}$。水平左输运与这些右增量精确交换；等距乘积的逐项误差由累计实际误差控制。钟分配于是给出

$$
\mathcal G_{B,\lambda}=\alpha\mathcal G+(\kappa\lambda/3)\Delta_{\rm Spin}.
$$

它把全部水平漂移和括号（包括 $V/q$ 交叉项）乘 $\alpha$；竖直独立噪声另加漂移 $-\kappa\lambda q$ 与括号 $2\kappa\lambda(I_4-qq^{\mathsf T})/3$。

初态还可在已选单圈、其任意原子弧／年龄，或一条水平边所原分配的剩余块内。未抽取的后续闭路保持原独立六选律。已选单圈的剩余时间 $O(\tau)$、位移 $O(r)$；剩余原分配块总时间 $O(h^2)$，其新鲜对称选择的总漂移和括号也是 $O(h^2)$，最大值估计使其操作趋于恒等。走完该块再用全初态水平定理，证明全部这些当前初态在 $C([0,T],\mathsf E)$ 中收敛到 $\mathcal G_{B,\lambda}$。任意预先条件化的长同向字不属于这种新鲜选择初态。

每个有限构造都有限；极限不提供固定物理弧长速率。在内部紧集，每圈长 $\asymp r$、钟 $\asymp r^4/d_\lambda$，故正竖直时段的总变差为 $d_\lambda r^{-3}$ 阶，微边数为 $d_\lambda^2r^{-6}$ 阶。

## Haar 完成字与精确初始层 {#ou-retained-haar-initial-layer}

保持原惰性双三角分布

$$
\mu_r=\tfrac12\delta_1+\tfrac1{12}\sum_{j=1}^3
\left(\delta_{\exp(2\phi_re_j)}+\delta_{\exp(-2\phi_re_j)}\right).
$$

对 $r\to0$，$k$ 个独立字母弱趋于**有符号** Haar，当且仅当 $kr^4\to\infty$。基本表示乘子精确为 $(\cos^2\phi_r)^k=(1+r^4)^{-k}$，给出必要性。在每个固定次数 $m\ge1$，单步 Fourier 矩阵为 $I-m(m+2)\phi_r^2I/3+O_m(\phi_r^4)$，故小 $r$ 时其范数至多 $1-c_mr^4$。取幂消去每个非平凡固定表示，Peter–Weyl 一致逼近连续测试给出充分性，不需要全表示统一谱隙。所有有限卷积仍有可数支集，此处不作全变差 Haar 收敛断言。

每个完整字还须有总钟 $\vartheta_n\to0$ 和总舍入误差趋零。共同细分数为 $M_H$ 时，总钟 $2k\tau(r,M_H)\sim16kr^2/M_H$；逐顶点误差 $\varepsilon$ 可用 $kM_H\varepsilon\to0$ 控制。$k$ 增长时，单独 $\varepsilon\le r^8$ 未必够，须按完整字选更细舍入。每个三角形回到同一基点，故法线／体位置偏移始终为 $O(r)$。

在内部紧集，完整字的实际弧长为 $kr$ 阶，$kr^4\to\infty$ 迫使它发散。细分保持原弧迹及输运而减小对数钟，并未消除这项物理变差。

从完成字或顶点起步，保留水平时间中强度 $\kappa\lambda$ 的每次 Poisson 到达及顺序，吸附到下一个原水平顶点，延误至多 $C_1h^2$。有限时段到达数几乎必然有限；全部追加钟、舍入与吸附误差遂趋零。将有限列表的增量耦合到 Haar 并对齐完成时间，得完成记录于 $J_1$ 中收敛到

$$
\mathcal G_{J,\lambda}=\mathcal G+\kappa\lambda(\Pi-I),
$$

其中 $\Pi$ 只平均有符号纤维。不同到达若在有限网格吸附到同一顶点仍按原序执行；连续 Poisson 列表最终分离，允许上述 $J_1$ 对齐。

**初始未完成字。** 令 $z_n^-$ 为完成记录保存的字前状态，$z_n^c$ 为实际当前状态，$z_n^+$ 为执行原剩余字后的状态，剩余钟 $\varrho_n\le\vartheta_n+o(1)\to0$。在真正部分完成的情形，原记录先保持 $z_n^-$，在 $\varrho_n$ 跳到 $z_n^+$；恰已完成时记录就是 $z_n^+$。三者的法线／体坐标相差 $O(r)$，有符号标架却可相差一阶。

对这个单字、完成后恢复原新鲜未来律的初始层，在每个固定 $T>0$ 上精确条件如下：

- 原完成记录在 $[0,T]$ 上从 $\eta$ 收敛于目标 $J_1$ 律，当且仅当 $\mathcal L(z_n^-)\Rightarrow\eta$ 且 $d_{\mathsf E}(z_n^-,z_n^+)\to0$ 依概率。
- 若 $\mathcal L(z_n^c)\Rightarrow\eta$，包含零时刻及正时刻的实际物理有限维观测从该当前态收敛于目标律，当且仅当 $d_{\mathsf E}(z_n^c,z_n^+)\to0$ 依概率。
- 要让原记录与同一**联合当前制备**同时相容，还须 $d_{\mathsf E}(z_n^-,z_n^c)\to0$；单独的记录边际只需第一条，不要求这个更强耦合。

第一条的必要性是 $J_1$ 在零点的紧性：趋零完成时刻处的非消失跳跃不能被固定零点的时间同胚移走。充分性由删除趋零大小的初始跳跃、趋零时间平移及新鲜未来的初态连续性得到。第二条的充分性由在 $z_n^+$ 重启得到；为证必要性，取 $(z_n^c,z_n^+)$ 的任一联合极限。其两时刻测试为 $\int f(c)P_tg(b)d\Gamma(c,b)$；若等于所称当前态律，令 $t\downarrow0$，强连续性迫使 $\Gamma$ 在对角线上。只相同的边际律不足以替代此条件。一般初态的正时间层由 $z_n^+$ 边际启动；这不改变其零时刻仍为 $z_n^c$ 的事实。

若剩余 $m_n$ 个完整字母在已观测前缀条件下仍独立且服从 $\mu_r$，未完成的单个字母只有 $O(r)$ 偏移，那么实际剩余操作趋于恒等恰当 $m_nr^4\to0$ 依概率。充分性用 $\mathbb E|R-1|^2=2[1-(1+r^4)^{-m_n}]$ 及截断，必要性用相同基本表示。$m_nr^4\to s\in(0,\infty)$ 时，固定表示展开给出生成元 $\Delta_{\rm Spin}/3$ 的时间 $s$ 热律；趋无穷时为 Haar。若初始已条件化整串，字数本身不足：约 $r^{-2}$ 个同向字母已有非零极限转角，虽 $m_nr^4\to0$。此时仍应使用实际端点距离条件。

**合法反例。** 在趋腰部的有理顶点取方向 $e_1$、字前 $q=1$，选有理 $r\asymp h^2$、$k=\lceil r^{-6}\rceil$、$M_H=\lceil r^{-10}\rceil$，逐顶点舍入至多 $r^{24}$。所有方向的球帽半径远小于 $ch$ 后退量；精确根、反向和同图条件均满足。完整字钟 $O(r^6)\to0$，总舍入误差 $O(r^8)\to0$，而 $kr^4\to\infty$。初始化在第一字母完成之后，第一字母按原律抽样，其因子趋于一；余下 $k-1$ 个字母仍按原独立律。因此 $z_n^c,z_n^-\to z_0=(0,e_1,1)$，剩余字却趋于 Haar。实际 $\operatorname{Re}q$ 在零时刻趋于一，在任意固定正时刻均值趋零；目标当前态半群满足 $P_t\operatorname{Re}q(z_0)\to1$ 当 $t\downarrow0$。完成记录也有趋零时刻的一阶跳跃。这直接反驳无条件的 Haar 全当前初态结论，未改未来到达律、未使用非法弧或旧 $O_L$ 误差。

若初始还储存已经到达的字队列，不得删除它们。须对整个剩余队列要求总剩余钟趋零；完成记录另要求所有中间完成状态相对初始记录的最大偏移趋零，仅最终乘积抵消不够。普通未经条件化的 Poisson 过去在长度 $O(h^2)$ 的剩余水平边中留下待处理到达的概率是 $O_\lambda(h^2)$，任意初态条件化不自动继承此界。

原平稳历时制备在每个固定标记下处于未完成字内的概率为 $O(\kappa\lambda\vartheta_n)\to0$，故是满足初始条件的一类制备。对满足相应条件的制备，物理连续标架有确定时刻有限维、按序前后态／时间和有界时间积分极限：用完成记录替换字内读数，积分误差至多为常数乘以总字内时间。物理体投影仍一致收敛，因为每字为闭合 $O(r)$ 偏移。连续物理标架不在 $J_1$ 中趋于真正跳跃律：$J_1$ 时间同胚下连续函数的一致极限仍连续。即使端点残差消失，也不能据此控制字内全部标架振幅。

## 完整持续 RH 律与有界谱读数 {#ou-retained-rh-bounded-calculus}

冻结的[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)仍提供同一临界线输入。保持所有带符号纵坐标出现及解析重数的原权 $A/(w^2+\gamma^2)$，推前为 $\lambda=|\gamma|$ 的概率 $p_\lambda$；$\kappa$ 独立指定。先对每个有限标记证明以上初态、合法性和误差条件，再归一每个条件历时律，最后按原 $p_\lambda$ 混合。跨标记直接用未归一通量／屋顶重赋权，会改变甚至破坏该概率律。

Riemann–von Mangoldt 计数与二进壳层给出 $q_R=\Pr(\lambda>R)=O(\log R/R)$。任一有界适用路径测试 $F$ 满足

$$
|\mathbb E F-\mathbb E[F\mid\lambda\le R]|
\le2\|F\|_\infty q_R.
$$

有限截高只含有限出现，先传递各条件极限，再去尾，便证明完整律，亦允许任何趋无穷的归一截高与所述合法分辨率／切口联合趋近。标记相关制备须保留各条件初态及剩余字条件；在离散标记载体上的联合弱收敛给出有限截高要求。此论证不用统一 $\lambda$ 误差或高度矩。实际一阶高度矩发散，故不将条件到达数平均成有限期望；每个标记下有限率 Poisson 列表仍几乎必然有限。标记保持在 Markov 载体中，擦除持续标记一般不再是半群。

在 $L^2(\nu)$ 中记 $H_0=-\mathcal G$、$C_{\rm S}=-\Delta_{\rm Spin}$。水平左输运与右纤维作用交换，故与条件 Haar 投影 $\Pi$ 及双不变 Casimir 强对易。两种平稳非负 Hamilton 算子为

$$
H_{B,\lambda}=\alpha H_0+(\kappa\lambda/3)C_{\rm S},\qquad
H_{J,\lambda}=H_0+\kappa\lambda(I-\Pi).
$$

次数 $m$ 的附加能量分别为 $\kappa\lambda m(m+2)/3$ 与 $\kappa\lambda1_{m\ge1}$。$m=0$ 均为零，$m=1$ 相等，$m=2$ 已是 $8\kappa\lambda/3$ 与 $\kappa\lambda$；水平项也分别乘 $\alpha$ 与一。基本模式的一致不能推出整个算子相同。

原连续带概率空间的嵌入为 $\mathcal J_Lb=\sqrt{Z/Z_L}1_{|u|<L}b$。同步路径比较先给连续测试的强热极限，收缩与稠密性推广至所有 $L^2$ 向量；在缩小的补空间加恒等半群后，Laplace 积分给强预解极限。预解谱演算给紧支撑连续能量函数的极限；逐向量谱截断控制高能尾，再得每个有界连续能量函数，包括幺正指数的强极限。相同证明适用于上述两种带扩展，标记方向以尾向量范数控制。任意不连续 Borel 能量函数的跨带极限需谱连续集条件；固定算子的有界 Borel 演算与标记去尾则分别成立。这里没有为原有限弧相位插值指定位置态 Hamilton 算子。

一个无需基态或尖端发散读数的有界全局测试是 $F_0=(q-vqi)/\sqrt2$。Haar 消去交叉项使 $\|F_0\|_{L^2(\nu)}=1$；它中心奇、反射偶、$\Pi F_0=0$ 且 $C_{\rm S}F_0=3F_0$，但未必是 $H_0$ 本征向量。逐分量复化后，对独立的完整标记制备，令 $c_B=\alpha,c_J=1$，则

$$
\langle F_0,e^{-tH_X}F_0\rangle
=\langle F_0,e^{-tc_XH_0}F_0\rangle L_{\rm RH}(\kappa t),\qquad t\ge0.
$$

几何热因子在有限时间严格正，因为是非零向量正谱测度对严格正指数的积分。实谱时间则在基本扇区使用有界恒等式 $e^{itc_XH_0}e^{-itH_{X,\lambda}}=e^{-i\kappa\lambda t}I$，积分后取实部得到完整带符号 RH 余弦；不除以可能为零的幺正相关。此交互绘景恒等式是谱演算，不是已导出的物理操作。下文原 Spin 基态的严格束缚、双尾紧性和单位模态仍各由其完整谱证明负责；不能由本节有界因子反推。

保留端点的数学完备化、共同改号的 Hopf 状态商、双侧操作数的共同符号核及 64 个有限门地址各有不同观测合同。以上有限时域定理不选择物理尖端制备、$\alpha,\kappa$、度量／能量耦合或一次／两次正交的物理等价。接下来回到内部平稳载体，证明原径向谱及其可归一模式。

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
