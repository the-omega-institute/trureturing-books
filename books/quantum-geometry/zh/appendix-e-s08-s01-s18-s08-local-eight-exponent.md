# E.8.1.18.8 固定端点附近的三分之十一阶 {#local-eight-page-exponent}

**手工推导，附整数区间证书。** 令 $e_b$ 为临界缺陷，$u_b$ 为对应的固定边高度。$u_b$ 是下列三次方程在 $(0,1)$ 中的唯一根。当缺陷 $e$ 从下方趋于 $e_b$ 时，固定边半径 $r(e)$ 的余弦为 $u>0$。

$$
 \begin{aligned}
  2u_b^3-5u_b^2-2u_b+1&=0, & \cos e_b&=-\frac{1+u_b}{3-u_b},\\
  \tau&=\cos e-\cos e_b, & u&=\cos r(e),\\
  1-2(u/K)^2&=u, & K&=\cos(e/2).
 \end{aligned}
$$

记第 $i$ 页的四个单位四元数中心为 $P_i,Q_i,S_i,T_i$。将第一个共用顶点的势固定为 $1$，第二个记为 $W$。私有拟合的最大高度记为 $F_i(W)$，共用高度记为 $B(W)$，在整个共用势球面上优化所得的高度差记为 $G$。

$$
 \begin{aligned}
  F_i(W)&=\max_{|y|=|z|=1}\min\{y\cdot P_i,\ y\cdot WQ_i,\ z\cdot S_i,\ z\cdot WT_i,\ y\cdot z\},\\
  B(W)&=\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\},\\
  G&=\max_{|W|=1} B(W)-u .
 \end{aligned}
$$

固定边高度的公式和页中心的坐标沿用四末组页的计算。[固定边高度与私有拟合](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

以 $1$ 为起点量度 $W$ 的转角。这里考察的闭帽为

$$
 \{W=\exp X:\ X\in\operatorname{Im}\mathbb H,\ |X|\le v_0\}
 =\{W:\ |W|=1,\ \operatorname{Re}W\ge7/9\},
 \qquad v_0=2\arcsin(1/3).
$$

存在一族精确缺陷为 $e$ 的真实八页书图，使这一闭帽上的最大高度满足

$$
 \max_{0\le |X|\le v_0} B(\exp X)
   =u+g_{\mathrm{loc}}\tau^{11/3}+o(\tau^{11/3}),\qquad g_{\mathrm{loc}}>0 .
$$

同一族书图在帽外有一个有限转角，给出一个与 $\tau$ 无关的正高度差下界。两个极限平面的交线限制了八页都能拟合的帽内转动。

## 标架与精确面缺陷

设 $\epsilon=\tau^{1/3}$，取虚四元数的定向标准正交基 $(e_x,e_y,n)$，其中 $e_xe_y=n$。用 $\operatorname{unit}$ 表示归一化。令 $(c_\phi,s_\phi)=\operatorname{unit}(57790,81610)$，$e_\phi=c_\phi e_y+s_\phi n$。早组三页的极限轴在平面 $\mathcal Q=\operatorname{span}(e_x,e_y)$，中组三页与末组两页的极限轴在 $\mathcal P=\operatorname{span}(e_x,e_\phi)$。以下整数对依页序给出极限帽角和横向转角，分别归一化为 $(c,s)$ 与 $(c_\omega,s_\omega)$。

| 页 | 帽角 | 横向转角 |
| ---: | ---: | ---: |
| 1 | (21895, 97574) | (27118, -96253) |
| 2 | (-99975, 2253) | (-99359, 11306) |
| 3 | (-1909, -99982) | (8164, 99666) |
| 4 | (1, 0) | (67366, 73904) |
| 5 | (48559, 87418) | (-73636, -67658) |
| 6 | (-55466, -83208) | (-62500, -78063) |
| 7 | (53573, -84439) | (-65023, -75974) |
| 8 | (-53573, 84439) | (66388, 74784) |

令 $r_i=e_y$（$i\le3$）或 $r_i=e_\phi$（$i\ge4$），取

$$
 \begin{aligned}
 \mathbf a_i^*&=ce_x+sr_i,\\
 b_i^*&=c_\omega(-se_x+cr_i)+s_\omega(e_x\times r_i),\\
 N_i^*&=-\mathbf a_i^*\times b_i^* .
 \end{aligned}
$$

两个三元组的三个循环行列式都严格为正，各自正张成所在平面。末组两轴反向。第 $4$ 页的极限轴沿两平面的交线，且 $\xi=(b_4^*\cdot n)^2-(N_4^*\cdot n)^2>0$。实际帽轴 $\mathbf a_i$ 在早组取 $\operatorname{unit}(\mathbf a_i^*-\epsilon n)$，在第 $4$ 页取 $\operatorname{unit}(e_x+M\epsilon e_\phi)$，其余取 $\mathbf a_i^*$。将 $b_i^*$ 投影到 $\mathbf a_i^\perp$ 后归一化为 $b_i$，并令 $I_i=-\mathbf a_i$、$N_i=I_i b_i$。

令 $\psi_i$ 在早组为 $A\epsilon^6$，在中组为 $B\epsilon^8$，在末组为零。常数 $A,M,B$ 将依次选定。记 $k=\cos e$、$K=\cos(e/2)$。逐页在 $K$ 附近解出 $m$。

$$
 \begin{aligned}
 b_m&=\sqrt{1-m^2}, & d&=\frac{k+m^2}{1-m^2},\\
 D&=\sqrt{(1-d)/2}, & E&=\sqrt{(1+d)/2},\\
 (2m^2-1)\sqrt{1-\psi_i^2}+2mb_mD\psi_i&=k .
 \end{aligned}
$$

当 $\psi_i=0$ 时，左端对 $m$ 的导数为 $4K>0$，故附近有唯一实根。令 $U=DI_i+Eb_i$、$V=-DI_i+Eb_i$、$R_i=\sqrt{1-\psi_i^2}+\psi_i I_i$。该页的四个中心依次为

$$
 (P,Q,S,T)=\bigl(m+b_m U,\ R_i(m-b_m U),\ -m+b_m V,\ R_i(-m-b_m V)\bigr).
$$

四个中心都是单位四元数。从顶点 $0$ 出发的辐条增益为 $1$，沿有向边 $12,23,31$ 的增益分别为 $QP^{-1},PS^{-1},ST^{-1}$，反向边使用逆增益。取私有顶点势 $x_2=yP_i^{-1}$、$x_3=zS_i^{-1}$，便得到定义 $F_i(W)$ 的五个余弦。四个面余弦为 $P\cdot Q$、$S\cdot T$、$P\cdot S$、$Q\cdot T$。前两个由标量方程等于 $k$，后两个都等于 $-m^2+b_m^2d=k$。面角用 $[0,\pi]$ 上的 $\arccos$ 定义，所以对每个充分小的正 $\tau$，每个面的缺陷都精确等于 $e$。任取满足下文严格界的有理 $A,M,B$，上述根选择与归一化便给出半代数族。[轴向位移与精确面方程](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

## 两条私有分支与共用端点的尺度

记 $W=\exp X$、$v=|X|$。在 $W=1$ 附近，四末组页的计算给出精确最优值 $F_i=\max(F_{i,+},F_{i,-})$，其中 $F_{i,+}$ 为弱分支，$F_{i,-}$ 为强分支。沿用该处的临界常数 $\lambda,\beta,\kappa$，再把关于 $e_b-e$ 的弱斜率系数除以 $2K_bH_b$，得到这里关于 $\tau$ 的系数 $\mu>0$，其中 $K_b=\cos(e_b/2)$、$H_b=\sin(e_b/2)$。[私有分支的计算](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

在实际页标架中定义二次型

$$
 q_i(X)=(N_i\cdot X)^2-(b_i\cdot X)^2-\kappa(\mathbf a_i\cdot X)^2 .
$$

设 $\sigma_i=\arcsin\psi_i$。在 $Q_i,T_i$ 上去掉左位移 $R_i$，保留选定的 $m$ 与页标架，得到参照页。它接收的共用转动为 $WR_i$。由 $\sigma_i=\psi_i+O(\psi_i^3)$，得 $W=1$ 附近的对数

$$
 \log(WR_i)=X-\sigma_i\mathbf a_i+O(\psi_i v).
$$

参考固定高度的改变量为 $-\lambda\psi_i/2+O(\tau\psi_i+\psi_i^2)$。因而在 $\tau,v,\psi_i$ 同时趋零时，有一致展开

$$
 \begin{aligned}
 F_{i,+}-u&=-\lambda\psi_i/2+(\mu+O(\tau))\tau\,\mathbf a_i\cdot X
              +\beta q_i(X)+R_{i,+},\\
 R_{i,+}&=O\bigl(\tau\psi_i+\psi_i^2+\psi_i v+(\tau+\psi_i)v^2+v^3\bigr),\\
 F_{i,-}-u&=\lambda\psi_i/2-(\lambda+O(\tau))\,\mathbf a_i\cdot X+R_{i,-},\\
 R_{i,-}&=O(\tau\psi_i+\psi_i^2+\psi_i v+v^2).
 \end{aligned}
$$

这里弱分支因位移产生的斜率误差为 $O(\psi_i)$，已计入 $O(\psi_i v)$。展开在各页的正交标架中进行，所以标架转动时估计仍一致。在固定端点，位移页的余量为 $\lambda\psi_i/2+o(\psi_i)$，末组余量为零。三组的余量阶依次为 $2$、$8/3$、$+\infty$。缩小邻域后，弱余项满足 $|R_{i,+}|\le \lambda\psi_i/6+\eta v^2$，其中 $\eta>0$ 可任取。取一个充分大的有理数 $\chi>0$，强分支相对 $u$ 的余量至多为 $\lambda\psi_i-\Lambda(\tau)\mathbf a_i\cdot X+\chi v^2$，其中 $\Lambda(\tau)=\lambda+O(\tau)\ge\lambda/2$。

先看整张闭帽。当 $v>0$ 时令 $t=X/v$，并记 $w=\tan(v/2)$。每张方向图把一个坐标固定为 $+1$ 或 $-1$，另两个遍历 $[-1,1]$，再将向量归一化。重放在六个闭方向图上覆盖 $0\le w\le1/\sqrt8$，逐盒找到一页，使其极限帽投影 $c=\mathbf a_i^*\cdot t$ 和三条加权双列界的余量都至少为 $10^{-14}$。每个 $0<v\le v_0$ 因而都有一页的极限私有高度严格小于 $u_b$。在 $w=0$，三条余量中的第二条化为

$$
 \frac{c}{\rho}\bigl(c^2+5p^2-q^2/\kappa\bigr)
 \ \le\ -\frac{c}{\rho\kappa}\,q_i^*(t),\qquad
 \rho=h_b/j_b,\quad p=b_i^*\cdot t,\quad q=N_i^*\cdot t .
$$

这里 $q_i^*$ 用极限标架计算，$h_b^2=(1+u_b)/2$，$j_b^2=(1-u_b)/2$，且 $5\kappa<1$。所以每个 $t$ 都有一页满足 $c\ge10^{-14}$ 且 $q_i^*(t)\le-d_*$，可取 $d_*=\rho\kappa\,10^{-14}$。[临界角的加权双列界](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

由紧致性与连续性，闭帽内任何高度至少为 $u$ 的端点都满足 $v\to0$。固定 $0<\eta\le\min(\beta d_*/4,\beta\xi/4,1)$。对上述选定页，实际二次型满足 $q_i(X)\le-d_* v^2/2$，且帽投影仍一致为正。若 $v\ge C_0\tau$，其中有理数 $C_0>1+16\mu/(\beta d_*)$，弱分支至多为 $u-\lambda\psi_i/3+2\mu\tau v-\beta d_*v^2/4<u$。强分支也低于 $u$，因为 $\psi_i=O(\tau^2)$ 与 $v^2$ 都是 $o(v)$。下文只需考虑 $v\le C_0\tau$。

取有理数 $A$ 使 $\lambda A/3>2\mu C_0+(\beta+1)C_0^2$。于是三张早组页的弱分支在此范围都低于 $u$。若 $B(\exp X)\ge u$，则早组强分支的上界给出

$$
 \epsilon z+C_E\epsilon^6\ge0,\qquad
 |\pi_{\mathcal Q} X|\le K_{\mathcal Q}(\epsilon z+C_E\epsilon^6),\qquad z=n\cdot X .
$$

这里 $\pi$ 为正交投影，可取有理数 $C_E>4(A+\chi C_0^2/\lambda)$，以及 $K_{\mathcal Q}>1/\min_{|t|=1,\ t\in\mathcal Q}\max_{i\le3}\mathbf a_i^*\cdot t$。先把三个强分支不等式乘上实际轴的归一化分母，再利用早组三轴的正张成，即得上述两个界。

取有理数 $V_0>4(C_E+1)$。若 $V_0\epsilon^5\le v\le C_0\tau$，这两个界给出 $z\ge v/2$、$|\pi_{\mathcal Q}X|\le2K_{\mathcal Q}\epsilon v$。选有理数 $M>(16K_{\mathcal Q}+4)/s_\phi$，令 $J=M+2K_{\mathcal Q}$。对充分小的 $\tau$，第 $4$ 页满足 $\epsilon v\le\mathbf a_4\cdot X\le J\epsilon v$，且 $X/v$ 一致趋近 $n$，故 $q_4(X)\le-\xi v^2/2$。强分支低于 $u$，因为 $\psi_4+v^2=O(\epsilon^2)\epsilon v$。弱分支的余量至多为

$$
 -\lambda B\epsilon^8/3+2\mu J\epsilon^4v-\beta\xi v^2/4
 \ \le\ \left(-\lambda B/3+\frac{4\mu^2J^2}{\beta\xi}\right)\epsilon^8 .
$$

取有理数 $B$ 使 $\lambda B/3>1+2\mu V_0+4\mu^2J^2/(\beta\xi)$，即排除此尺度。在 $v\le V_0\epsilon^5$ 上，同一个 $B$ 也使三张中组页的弱分支低于 $u$，因为 $\tau v\le V_0\epsilon^8$、$v^2=O(\epsilon^{10})$。

## 局部系数与有限转角

在 $W=1$，六张位移页有正余量，两张未位移页的高度为 $u$，共用边的余弦为 $1$。因此 $B(1)=u$。剩余端点若有高度至少 $u$，必须通过中组的三条强分支。实际中组轴仍在固定平面 $\mathcal P$ 中一致正张成，故 $|\pi_{\mathcal P}X|=O(\epsilon^8)$。两平面的投影共同控制 $|X|$。结合早组投影界，吸收 $O(\epsilon v)$ 项后得 $v=O(\epsilon^6)$。因此 $Y=\pi_{\mathcal P}X/\epsilon^8$ 的任一极限都属于紧三角形

$$
 \Delta_B=\{Y\in\mathcal P:\ \mathbf a_i^*\cdot Y\le B/2,\ i=4,5,6\}.
$$

这里 $B$ 是中组位移幅度。系数 $B/2$ 来自强分支的固定高度增量 $\lambda B\epsilon^8/2+o(\epsilon^8)$。选择实际帽投影为 $|\mathbf a_7^*\cdot X|$ 的末组页。其强分支至多为 $u+O(v^2)$，弱分支的余量至多为 $(\mu+O(\tau))\tau|\mathbf a_7^*\cdot X|+O(v^2)$。由于 $v^2=O(\epsilon^{12})=o(\epsilon^{11})$，闭帽最大高度的归一化上极限至多为

$$
 g_{\mathrm{loc}}=\mu\max_{Y\in\Delta_B}|\mathbf a_7^*\cdot Y|
 =\frac{\mu B}{2}\max_{4\le i<j\le6}
   \frac{|\mathbf a_7^*\cdot(\mathbf a_i^*+\mathbf a_j^*)|}
        {1+\mathbf a_i^*\cdot\mathbf a_j^*}.
$$

第 $i,j$ 条帽约束直线的交点为

$$
 Y_{ij}=\frac{B}{2}\,\frac{\mathbf a_i^*+\mathbf a_j^*}{1+\mathbf a_i^*\cdot\mathbf a_j^*}.
$$

每个交点满足第三条约束，因为三条轴有严格正的线性关系。反过来，对任意固定的内部点 $Y\in\Delta_B$ 且 $\mathbf a_7^*\cdot Y\ne0$，取同一个 $X=\epsilon^8Y$。六张位移页的强分支有 $\epsilon^6$ 或 $\epsilon^8$ 阶的严格正余量。两张末组页分别取得 $\mu|\mathbf a_7^*\cdot Y|\epsilon^{11}+o(\epsilon^{11})$ 与 $\lambda|\mathbf a_7^*\cdot Y|\epsilon^8+o(\epsilon^8)$，共用边余弦趋于 $1$。从内部逼近支撑顶点便得到匹配下界。原点在三角形内部，所以 $g_{\mathrm{loc}}>0$。

在原虚四元数基 $(e_x,e_y,n)$ 中取以下方向和有限转角。

$$
 v=2\arctan w,\qquad
 w=\frac{7330666}{10000000},\qquad
 t=\operatorname{unit}(9971078,-742432,-162503),\qquad W=\exp(vt).
$$

此处 $w>1/\sqrt8$，故这个端点在闭帽外。在 $\tau=0$，重放将四个移动后的中心 $(P_i,WQ_i,S_i,WT_i)$ 同时左乘 $W^{-1/2}=\exp(-vt/2)$，再用对称坐标逐页检验一对归一化整数向量。其分量以页基 $(1,I_i^*,b_i^*,N_i^*)$ 表示，其中 $I_i^*=-\mathbf a_i^*$。共用边余弦超过 $u_b+1/80000$，每页的五个私有余弦都超过 $u_b+39/100000$。把私有向量同时左乘 $W^{1/2}$ 即回到原标架。严格余量由连续性保留，因此固定这个 $W$，对所有充分小的正 $\tau$ 都有

$$
 G\ge B(W)-u>6\cdot10^{-6}.
$$

凡归一化页中心趋向同一极限的弧也有这个有限转角。全局优化能否达到 $11/3$，以及是否存在任何超三次弧，仍是开放问题。

在实验仓库根目录运行以下命令，可复核两个正关系、二次型所需的横向余量、闭帽覆盖、三角形支撑值与有限转角。区间端点以 $10^{-14}$ 为单位向外取整。[精确区间重放](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

    python3 experiments/quantum-geometry/replay/two-page-quaternion-check.py --local-eight-exponent
