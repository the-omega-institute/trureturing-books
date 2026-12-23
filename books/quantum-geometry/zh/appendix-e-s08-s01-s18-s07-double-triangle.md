# E.8.1.18.7 双三角临界书图能否以超三次速度逼近固定边半径 {#sec-appe-round-k4-double-triangle}

**手工推导，附整数区间证书。** 下述八页物理书图在临界缺陷 $e_b$ 恰有三个达到固定边高度的共享端点。在其归一化页中心的一个固定邻域内，任何缺陷恰为 $e<e_b$ 的书图，在 $e$ 充分接近 $e_b$ 时都满足高度差 $G\ge c\tau^3$，其中 $\tau=\cos e-\cos e_b$，$c>0$。给其中六页引入下文指定的位移，得到趋于同一极限的精确缺陷族，并在显式幅度 $A=8192$ 下达到 $G\sim(\mu A/2)\tau^3$。这组极限中心的尖锐阶为三次。趋于其他八页极限的超三次族是否存在，仍是开放问题。

记 $k=\cos e$，$K=\cos(e/2)$，$H=\sin(e/2)$，$u=\cos r(e)$。令 $j=u/K$，$h=\sqrt{1-j^2}$，于是 $u=1-2j^2$。下标 $b$ 表示在 $e_b$ 处取值。对具有四个单位中心 $P,Q,S,T$ 的一页，记 $F_i(W)$ 为遍历单位私顶点四元数 $y,z$ 时，五项余弦 $y\cdot P,y\cdot WQ,z\cdot S,z\cdot WT,y\cdot z$ 所能达到的最大公共下界。全书的高度和高度差为

$$
 B(W)=\min\{\operatorname{Re}W,F_1(W),\ldots,F_8(W)\},
 \qquad G=\max_{|W|=1} B(W)-u.
$$

## 哪些共享端点使临界书图达到最大高度？

取虚四元数基 $(x,e_y,e_z)$，满足 $xe_y=e_z$。两个平面的有序标准正交基分别为 $(x,e_y)$ 和 $(x,r_P)$，其中 $r_P=(610e_y+793e_z)/\sqrt{610^2+793^2}$。前三行取 $r=e_y$，其余五行取 $r=r_P$。逐行将轴种子归一化为 $(c,s)$，将滚转种子归一化为 $(d,l)$，再令

$$
 a=cx+sr,\qquad b=d(-sx+cr)+l(x\times r),
 \qquad I=-a,\quad I'=b,\quad N=II'.
$$

| 页 | 轴种子 | 滚转种子 |
| --- | --- | --- |
| 1 | $(132,991)$ | $(81,-997)$ |
| 2 | $(-1,0)$ | $(-733,-681)$ |
| 3 | $(132,-991)$ | $(-81,997)$ |
| 4 | $(1,0)$ | $(-733,-681)$ |
| 5 | $(-132,991)$ | $(81,-997)$ |
| 6 | $(-132,-991)$ | $(81,-997)$ |
| 7 | $(1,0)$ | $(586,-810)$ |
| 8 | $(-1,0)$ | $(1000,-29)$ |

第 $1$–$3$ 页和第 $4$–$6$ 页的轴各自在所在平面构成正回路。这里正回路指具有全为正系数的线性关系的极小轴集。在临界点取 $U=h_b I+j_b I'$、$V=-h_b I+j_b I'$，页中心为 $P,Q=K_b\pm H_bU$ 和 $S,T=-K_b\pm H_bV$。临界高度 $u_b$ 是 $2u_b^3-5u_b^2-2u_b+1=0$ 在 $(0.300896,0.300897)$ 内的根，且 $K_b=H_bj_b$。两个对内面的余弦为 $K_b^2-H_b^2=k_b$。由于 $U\cdot V=-u_b$，另两个面余弦为 $-K_b^2+H_b^2 U\cdot V=k_b$。从顶点 $0$ 出发的边增益取 $1$，其余有向边增益取 $QP^{-1},PS^{-1},ST^{-1}$，即可实现这些中心。在 $W=1$，两对中心的均值互为反向，把各页高度限制在 $u_b$，并由 $y=j_b+h_bN,\ z=-j_b+h_bN$ 达到。 [页增益与固定端点拟合](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

写 $W=\exp(vt)$，其中 $|t|=1$，$0\le v\le\pi$。当 $0<v\le v_0=2\arcsin(1/3)$ 时，加权双列判据排除至少一页达到高度 $u_b$。复算用六张闭立方体坐标图，每张固定一个坐标为 $\pm1$，其余两个坐标遍历 $[-1,1]$，再归一化到球面。复算对这些坐标图与 $0\le w=\tan(v/2)\le 1/\sqrt{8}$ 的直积作区间细分。每个通过的区间盒都选出一页，使 $a\cdot t>0$ 且三项加权余量为正。在 $w=0$，复算还对同一张选中的页检查

$$
 Q(t)=(N\cdot t)^2-(b\cdot t)^2-\kappa(a\cdot t)^2
 < -\frac{a\cdot t}{32},
 \qquad \kappa=\frac{1-u_b^2}{5-u_b^2}.
$$

复算共访问 209,314 个区间盒。这个界也用于控制位移族在固定端点附近的小转动。 [加权双列判据](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

在 $v_0\le v\le r(e_b)$ 内，若一页的响应 $h_b(a\cdot t)+j_b|b\cdot t|$ 超过下述均值阈值，则该页无法达到 $u_b$。

$$
 f_b(v)=\frac{1-2u_b^2+k_b\cos v}{\sin e_b\sin v}.
$$

各页响应的最大值就是 $h_ba_i\pm j_b b_i$ 的凸包的支撑函数。凸包有两个支撑四边形，其 $x$ 坐标分别为 $\pm h_b$。其余球冠顶点都严格位于相应支撑平面的内侧。第 $2,8$ 页给出负极四边形，第 $4,7$ 页给出正极四边形，每对的滚转向量线性无关。原点作为均值 $\pm h_bx$ 的中点属于凸包。若原点有支撑平面，其法向必在 $x^\perp$ 内并垂直于一对触页的两个滚转向量，故原点是内点。区间复算找到八个完全位于极点四边形内的顶点三元组。其余三元组中，528 个所定平面的两侧都有顶点，24 个所定平面到原点的距离平方比 $h_b^2$ 大 $0.0232785$ 以上。因此凸包包含半径为 $h_b$ 的球。若支撑值等于 $h_b$，接触点 $h_bt$ 所在面的距离至多为 $h_b$，故 $t=\pm x$。

我们有 $f_b(v_0)<h_b$、$f_b(r(e_b))=h_b$。$f_b'$ 的符号由 $-k_b-(1-2u_b^2)\cos v$ 决定，后者在这段区间严格递增。因此在 $v_0\le v<r(e_b)$ 时，$f_b(v)<h_b$。在极点 $W=\exp(\pm r(e_b)x)$，将中心左乘 $W^{-1/2}$ 后，两张触页各自的两个移动均值都等于 $u_bN$。两个私顶点均取 $N$，四项中心余弦等于 $u_b$，私顶点间余弦等于 $1$。对其余六页，下表给出同一坐标系 $(1,I,I',N)$ 中的整数私顶点对。将两个向量分别归一化，复算检查每对的五项余弦都大于 $u_b+0.0200789$。

| 向量对 | 第一私顶点向量 | 第二私顶点向量 |
| --- | --- | --- |
| 1 | $(-4445,-67720,49279,54460)$ | $(-55042,-57312,-34363,50049)$ |
| 2 | $(2457,0,0,-99970)$ | $(-63708,0,0,-77080)$ |
| 3 | $(-458,-59506,37783,70931)$ | $(-45957,-57872,-46502,48748)$ |
| 4 | $(-1737,64629,-49407,58129)$ | $(-48360,52612,35104,60506)$ |
| 5 | $(-4537,71034,-56219,42106)$ | $(-55210,52215,23742,60513)$ |

按页号，负极的向量对依次为 $(1,\ast,1,2,3,4,2,\ast)$，正极依次为 $(4,2,4,\ast,5,1,\ast,2)$，其中 $\ast$ 表示上述触页拟合。极点的共享边余弦等于 $u_b$，而 $v>r(e_b)$ 时，共享边余弦小于 $u_b$。因此达到最大高度的共享端点恰为 $1$ 和 $\exp(\pm r(e_b)x)$。

## 为什么邻域内的任意精确缺陷书图都有三次下界？

设一条半代数弧趋于上述页中心，其高度差为 $G\sim g\tau^p$，其中 $g>0$，$p>3$。令 $s_i=F_i(1)-u$，记 $a_i^{\rm ord}=\operatorname{ord}_\tau s_i$，余量恒零时取 $+\infty$。每个极点的两张触页至少有一张的阶不超过 $2$。若两张的余量同为 $o(\tau^2)$，就可利用已经检查的其余六页严格拟合，施加有限转角试探。在实际固定端点归一化中，将两对中心写成 $A_1\pm r_1U$ 和 $A_2n\pm r_2V$，令 $Z=-Vn^{-1}$。两个触页向量 $U+Z$ 分别趋于各自滚转向量的非零倍数，故可取趋于指定极点的公共单位法向，使各触页的两个带符号投影 $-U\cdot t$ 和 $Z\cdot t$ 相等。固定端点的带符号试探给出 $U\cdot Z\ge d_{\min}-O(s_i)$，其中 $d_{\min}=(1+3k)/(1-k)$。在 $v=r(e)$，移动后的两个均值的范数平方均至少为 $u^2+B_e^2-O(s_i)$，其中

$$
 \begin{aligned}
 D_e&=\sqrt{(1-d_{\min})/2}, & E_e&=\sqrt{(1+d_{\min})/2},\\
 B_e&=H(hE_e-jD_e), &
 (hE_e-jD_e)(hE_e+jD_e)&=(u+d_{\min})/2.
 \end{aligned}
$$

$u+d_{\min}$ 在 $k_b$ 处有一阶零点，且对 $k$ 的导数为正，故 $B_e\asymp\tau$。每张触页的两个归一化均值之间的余弦趋于 $1$。将转角缩短 $\tau^2$ 的充分小固定倍数，即得 $G\ge c_0\tau^2$，与 $p>3$ 矛盾。因此在每个极点各保留一张阶不超过 $2$ 的页。 [有限转角试探与带符号的固定端点估计](appendix-e-s08-s01-s18-s03-quartic-obstruction.md#sec-appe-round-k4-quartic-obstruction)

阶数组 $\mathcal D=\{i:p-1\le a_i^{\rm ord}<p\}$ 与 $\mathcal T=\{i:a_i^{\rm ord}\ge p\}$ 的极限有向轴各含一个正回路。对 $\mathcal D$ 取左端略小于 $p-1$ 的单位长度开窗口，使两端避开所有有限阶。若有方向对窗口内各页的参照轴具有正投影，并避开后续各页的赤道，窗口内各页得到强增益，后续各页得到弱增益，窗口前各页保留余量。对 $\mathcal T$，转角指数取在 $p$ 与所有非末端阶之间。较早的页保留余量，而 $\mathcal T$ 若有公共正开半球，则其各页得到强增益。两种试探的共享边余弦均趋于 $1$，整本书都会超过其最优高度。没有公共正开半球便有非负线性关系。将轴由 $I$ 统一反向改用 $a$，各回路的支撑集保持相同。 [尺度窗口](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

先保留上述两张低阶页，剩下六个轴为 $\pm x$、$q_\pm=c_*x\pm s_*e_y$ 和 $d_\pm=-c_*x\pm s_*r_P$，其中 $c_*,s_*>0$。由于 $x,e_y,r_P$ 线性无关，非负关系中每对横向轴的两个系数必须相等。极小支撑集为

$$
 \{x,-x\},\quad \{q_+,q_-,-x\},\quad
 \{d_+,d_-,x\},\quad \{q_+,q_-,d_+,d_-\}.
$$

任何两个不交的支撑集都用尽这六个轴。因此剩下六页的阶都至少为 $p-1$，其中正、负极各有一页。

在公共极限赤道 $x^\perp$ 上，剩下两张极点页各自的弱分支二次系数是 $(N\cdot t)^2-(b\cdot t)^2$ 的正倍数，强分支的二次系数在整个赤道上为正。在滚转和法向坐标中，强分支的两个分子分别为 $8u_b-2u_b^2/h_b^2-2j_b^2$ 与 $2/h_b^2-6j_b^2$，均为正。无论在两个极点各选哪张页，复算都得到滚转向量点积的绝对值大于 $0.5624$。给对应的两个滚转法向定向，使其点积为正。二者的角平分线与任一法向的夹角均小于 $\pi/4$，故在赤道的一个开邻域及其对径邻域内，两页的弱分支二次系数均为正。选一个这样的方向，同时避开四张横向页的极限赤道。将它投影到第一张保留页的当前参照赤道并归一化，再选择符号，使第二张保留页的选定参照线性项非负。$\tau$ 充分小时，两个符号均保持二次系数与绝对投影的严格余量。 [带符号的拟合分支及赤道二次系数](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

取 $v=\tau^\nu$，其中 $1<\nu<\min(p-2,(p-1)/2)$。两张保留页的余量各有 $\tau^2$ 的正倍数下界，选定分支的泰勒误差 $O(v\sqrt{s_i}+v^2)=o(s_i)$，所以余量得以保留。每张横向页至少增益 $\tau v$ 的正倍数，因为 $s_i+v^2=o(\tau v)$。对剩下两张极点页，两条实际分支在固定端点的高度均为 $u+O(s_i)$。由于 $\sqrt{s_i}=o(\tau)$，参照内积 $d$ 满足 $u+d\ge c_2\tau-O(\sqrt{s_i})>0$，其中 $c_2>0$。两条参照斜率因而异号，可以选取参照线性项非负的一条。两条分支的二次系数在选定的两个邻域均严格为正，方向漂移后由连续性保持。余项 $O(s_i+v\sqrt{s_i}+v^3)=o(v^2)$，故这两页各得 $v^2$ 的正倍数增益。由于 $2\nu<p-1$ 且 $1+\nu<p-1$，八张页在同一端点的余量均远大于 $G$，共享边余弦也趋于 $1$。这与 $G$ 的定义矛盾。 [实际拟合的泰勒估计](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-four-terminal)

若不存在一个固定邻域及常数 $c,\epsilon>0$，使得 $0<\tau<\epsilon$ 时 $G\ge c\tau^3$，便有书图的中心趋于指定极限，同时 $(\tau,G/\tau^3)\to(0,0)$。这些量的图是半代数集，因为精确面约束及定义高度差的优化都用四元数实坐标的多项式条件表达。曲线选取并用 $\tau$ 重新参数化后，得到趋于同样极限的半代数弧。临界值下方的严格改进给出 $G>0$，故该弧有首项指数 $p>3$。上述矛盾使邻域下界适用于任意扰动。

## 六个精确位移怎样达到三次阶？

保留上面的八组标架。在第 $1$–$6$ 页取满足 $\sin\theta_i=A\tau^2$ 的小正角 $\theta_i$，其中 $A=8192$，在第 $7,8$ 页取 $\theta_i=0$。逐页用下式构造，其中 $\theta=\theta_i$。

$$
 \begin{aligned}
 b_m&=\sqrt{1-m^2},&
 d&=\frac{k+m^2}{1-m^2},&
 (D,E)&=\left(\sqrt{\frac{1-d}{2}},\sqrt{\frac{1+d}{2}}\right),\\
 U&=DI+EI',& V&=-DI+EI',& R&=\cos\theta+I\sin\theta,\\
 P&=m+b_mU,& Q&=R(m-b_mU),\\
 S&=-m+b_mV,& T&=R(-m-b_mV).
 \end{aligned}
$$

在 $K$ 附近取方程 $z_m\cos\theta+y_m\sin\theta=k$ 的解 $m$，其中 $z_m=2m^2-1$，$y_m=2mb_mD$。在 $\theta=0$，左式对 $m$ 的导数为 $4K>0$，且 $m_\theta=-HD_e/2$。两个对内面的余弦均等于方程左式。两个跨对面的余弦均为 $-m^2+b_m^2d=k$，因为第二个跨对面使用的两个中心同乘 $R$。因此各页的四个面缺陷都恰为 $e$。

先排除两个外侧极点附近的端点。$QP^{-1}$ 与 $TS^{-1}$ 的虚部除以 $\sin e$ 后为 $D_s a\pm E_s b_s$，其中 $b_s=\cos\theta\, b+\sin\theta\, I b$，$D_s=(y_m\cos\theta-z_m\sin\theta)/\sin e$，$E_s=\sqrt{1-D_s^2}$。由 $y_m^2=(1+z_m)(-k-z_m)$ 及面方程得

$$
 D_s^2=-\frac{k+z_m}{1-k},
 \qquad D_s=D_e+\frac{K}{2H}\theta+O(\theta^2).
$$

在当前缺陷处使用阈值 $f_e(v)=(1-2u^2+k\cos v)/(\sin e\sin v)$。由于 $-k_b-(1-2u_b^2)u_b>0$，它在 $r(e)$ 的固定邻域内递增。在 $r(e)$，沿轴转动时未位移页的均值范数平方为 $u^2+B_e^2$，所以

$$
 f_e(r(e))-D_e=\frac{2B_e^2}{\sin e\sin r(e)},\qquad
 \lim_{\tau\downarrow0}\frac{f_e(r(e))-D_e}{(K_b/(2H_b))\tau^2}<8 .
$$

复算通过对 $B_e$ 所用恒等式求导检查最后一个比较。任一极点附近可写 $t=\cos\alpha(\pm x)+q$，其中 $q\in x^\perp$。该极点有一张位移页和一张未位移页的轴同为 $\pm x$。它们的滚转向量保持一致的线性独立性，故两页中较大的响应至少为 $D_e+c_1|q|-C_1|q|^2$。当 $|q|\ge L\tau^2$ 时，取足够大的 $L$ 和足够小的极点邻域，该响应超过 $f_e(r(e))$。当 $|q|\le L\tau^2$ 时，由上面的严格比较及 $A>8$，位移页一页的响应就有 $D_s-O(L^2\tau^4)>f_e(r(e))$。因此两个极点邻域直至 $v=r(e)$ 均被排除。$v>r(e)$ 时，共享边余弦排除高度 $u$。在固定端点和两个极点邻域之外，由临界书图仅有三个最大点、连续性和紧性得到排除。

在固定端点附近写 $W=\exp X$，并令 $X_i'=\log(\exp X\,R_i)$。第 $i$ 张位移页的私顶点问题恰为在 $X_i'$ 处的参照拟合。令 $u(m)$ 为 $u(m)=1-2(u(m)/m)^2$ 的正解，两条光滑参照分支为弱分支 $F_+$ 与强分支 $F_-$。在参照固定端点附近，私顶点高度等于这两条分支的最大值。写 $L_i(Z)=a_i\cdot Z$，令 $Q_i$ 为上文二次型在第 $i$ 组标架的表示，使用展开式

$$
 \begin{aligned}
 X_i'&=X-\theta_i a_i+O(\theta_i|X|),\\
 u(m)&=u-\lambda\theta_i/2+O(\tau\theta_i+\theta_i^2),\\
 F_+&=u(m)+(\mu\tau+O(\tau^2+\theta_i))L_i(X_i')
          +\beta Q_i(X_i')
          +O((\tau+\theta_i)|X_i'|^2+|X_i'|^3),\\
 F_-&=u(m)-(\lambda+O(\tau+\theta_i))L_i(X_i')
          +O(|X_i'|^2).
 \end{aligned}
$$

这里 $\lambda=(du/dm)_b H_bh_b$，对函数 $u(m)$ 有 $(du/dm)_b=4j_b^2/(K_b+4j_b)$。$\beta$ 为弱分支在滚转法向上的二次系数。斜率系数 $\mu$ 使用参数 $\tau=k-k_b$，在 $k_b$ 处对 $2H(hE_e-jD_e)/(4+K/j)$ 求导得到。

$$
 \begin{aligned}
 \beta&=\frac{2/h_b^2+2j_b^2}{4(1+4j_b/K_b)},\\
 \mu&=\frac{H_b}{2j_bh_b(4+K_b/j_b)}
       \left(\frac{1-u_b}{8u_b+1+k_b}+\frac{4}{(1-k_b)^2}\right).
 \end{aligned}
$$

参照展开来自固定端点的两个带符号解，其驻点方程组均非奇异。按球冠有向轴的符号约定，强分支的角斜率趋于 $-\lambda$。弱分支在赤道上的二次系数与轴向系数 $-\beta\kappa$ 一起给出 $Q_i$。 [精确位移与两条参照分支](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

复算检查 $\lambda>1/3$、$\beta<0.17$、$\mu<0.4$、$\mu/\beta<12/5$。在固定端点的充分小邻域内，若 $v=|X|\ge80\tau$，从 $w=0$ 的证书选出一页，使 $c=a_i\cdot(X/v)>0$ 且 $Q_i(X/v)<-c/32$。这些正投影有统一正下界。强分支承受与 $v$ 成正比的损失。弱分支的线性项与二次项的首阶上界为 $vc(\mu\tau-\beta v/32)$，至多等于 $-v^2$ 的某个固定正倍数。$X_i'$ 中的位移使这些项改变 $o(v^2)$，截距的位移非正。缩小邻域及参数区间后，泰勒余项小于严格的二次损失。若 $v\le80\tau$，六张位移页的弱分支均低于 $u$。其截距损失 $(u-u(m))/\tau^2$ 趋于 $\lambda A/2>A/6$，而由 $|Q_i(X_i')|\le|X_i'|^2$，可能的增益至多为 $80\mu+80^2\beta+o(1)<1120+o(1)$。于是任一最大点均须由六张位移页的强分支满足 $a_i\cdot X\le C_A\tau^2$。四根横向轴张成三维空间且和为零，故其最大投影至少是 $|X|$ 的固定正倍数。因此 $|X|=O_A(\tau^2)$。

由强分支的界，沿最大点列，$X/\tau^2$ 的任一聚点 $Y$ 在六张位移页上满足 $a_i\cdot Y\le A/2$。两张位移极点页给出 $|x\cdot Y|\le A/2$。在满足 $a_i\cdot X=|x\cdot X|$ 的未位移极点页，强分支高度至多为 $u+O(|X|^2)$，弱分支至多为 $u+(\mu+o(1))\tau |x\cdot X|+O(|X|^2)$。故 $\limsup G/\tau^3\le\mu A/2$。为得到匹配下界，取同一端点 $X=\tau^2 l x$，固定 $0<l<A/2$。六张位移页的强分支均给出二阶正余量。投影为正的未位移页在弱分支上增益 $\mu l\tau^3+o(\tau^3)$，另一张未位移页在强分支上得到二阶增益。共享边余弦趋于 $1$。令 $l$ 从下方趋于 $A/2$，即得

$$
 G=\frac{\mu A}{2}\tau^3+o(\tau^3),
 \qquad 1567.08<\frac{\mu A}{2}<1567.09 \quad (A=8192).
$$

该高度系数对应这里选定的位移幅度。相应的半径差与 $G/\sqrt{1-u_b^2}$ 渐近等价。重新选取这六张页的二次位移幅度，再给两张末组页作三次平移，可将半径系数降至 $0.472286$ 以下。

## 双极点位移怎样把三次半径差系数压到 $0.472286$ 以下？

沿用上表的八个页标架。存在一个物理八页族，对每个充分接近 $e_b$ 的 $e<e_b$，每页四个面的缺陷都恰为 $e$。以弧度计，记 $\delta=e_b-e$，并令 $R(e)$ 为在整个单位四元数球面上优化共享端点所得的自由半径。下述平衡位移达到

$$
\begin{aligned}
 r(e)-R(e)&=C_{\mathrm{bal}}\,\delta^3+o(\delta^3),\\
 0.47228542&\le C_{\mathrm{bal}}\le0.47228543,\\
 \limsup_{e\uparrow e_b}\frac{r(e)-M_8(e)}{\delta^3}
   &\le C_{\mathrm{bal}}<0.472286 .
\end{aligned}
$$

这里 $M_8(e)$ 是所有精确缺陷八页书图的最大自由半径。三次系数以下均按 $\delta$ 计。沿用 $\tau=k-k_b$，置 $s_b=\sin e_b=2K_bH_b$，$\eta=\tau/s_b$。于是 $\tau=s_b\delta+O(\delta^2)$，$\eta=\delta+O(\delta^2)$，且临界点处 $dk/d\delta=s_b$。按弧度计的弱斜率为 $\mu_\delta=s_b\mu$，其中 $\mu$ 是前述六页位移构造中按 $\tau$ 计的系数。

### 精确面缺陷与位移幅度

在第 $i$ 页绕 $I_i=-a_i$ 施加有符号位移 $\sigma_i$。取

$$
\begin{aligned}
 b_m&=\sqrt{1-m^2},&
 d&=\frac{k+m^2}{1-m^2},&
 D&=\sqrt{(1-d)/2},&
 E&=\sqrt{(1+d)/2},\\
 U&=DI_i+Eb_i,& V&=-DI_i+Eb_i,&
 R_i&=\exp(\sigma_i I_i),\\
 P&=m+b_mU,& Q&=R_i(m-b_mU),&
 S&=-m+b_mV,& T&=R_i(-m-b_mV).
\end{aligned}
$$

令 $m$ 为靠近 $K$ 的根，满足 $z_m\cos\sigma_i+y_m\sin\sigma_i=k$，其中 $z_m=2m^2-1$，$y_m=2mb_mD$。在 $\sigma_i=0$ 处，左边对 $m$ 的导数是 $4K>0$，故小的正、负位移均有唯一的局部根。页内两组中心对的面余弦由该方程给出，两项跨对面余弦均为 $-m^2+b_m^2d=k$。辐条增益取单位元，周边增益取 $QP^{-1},PS^{-1},ST^{-1}$，反向边取逆。位移用半角正切给出时，旋转及局部根使所得页族关于 $\eta$ 半代数。[精确面方程与两条拟合分支](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

由前文 $B_e=H(hE_e-jD_e)$ 的因式分解，在临界点有 $h_bE_b+j_bD_b=2j_bh_b$。对 $4u^2+(1+k)u-(1+k)=0$ 与 $d_{\min}=(1+3k)/(1-k)$ 求导，再乘以 $dk/d\delta=s_b$，得到

$$
\begin{aligned}
 B_e&=b_0\delta+O(\delta^2),\\
 b_0&=\frac{s_b H_b}{4j_bh_b}
   \left(\frac{1-u_b}{8u_b+1+k_b}+\frac{4}{(1-k_b)^2}\right),\\
 \Lambda&=u_bK_bh_b,\qquad A_0=b_0^2/\Lambda,\\
 \lambda&=\frac{4j_b^2H_bh_b}{K_b+4j_b},&
 \mu_\delta&=\frac{2b_0}{4+K_b/j_b},&
 \beta&=\frac{2/h_b^2+2j_b^2}{4(1+4j_b/K_b)} .
\end{aligned}
$$

这里 $\mu_\delta$ 是弱分支斜率对 $\delta$ 的导数。若对 $\tau$ 求导，所得系数为 $\mu_\delta/s_b$。取固定的 $\xi\ge0$，令

$$
 2\tan(\sigma_i/2)=
 \begin{cases}
    5200\,\eta^2 & i=1,3,5,6,\\
    A_0\eta^2+\eta^{5/2} & i=2,4,\\
    (2\xi/\lambda)\eta^3 & i=7,8.
 \end{cases}
$$

### 非零转角的两个极点怎样排除？

页面 $2,8$ 接触负极点，页面 $4,7$ 接触正极点。设 $a=\pm x$ 为该极点的共同轴。对任一接触页，若 $W=\exp(vt)$、$|t|=1$，两组移动后中心对的均值范数平方中较小者为

$$
 \mathcal D(v,t)=\frac{1+k\cos v-\sin e\,\sin v
             \left(D_s\,a\cdot t+E_s|b_s\cdot t|\right)}{2},
 \qquad
 \begin{aligned}
 b_s&=\cos\sigma_i\,b_i+\sin\sigma_i\, I_i b_i,\\
 D_s&=(y_m\cos\sigma_i-z_m\sin\sigma_i)/\sin e,\\
 E_s&=\sqrt{1-D_s^2}.
 \end{aligned}
$$

这是将 $QP^{-1}$ 与 $TS^{-1}$ 的虚部分别写成 $\sin e\,(D_s a\mp E_s b_s)$ 后所得。若该页达到高度 $u$，必有 $\mathcal D(v,t)\ge u^2$。当 $t=a$ 时，在左乘 $W^{-1/2}$ 的坐标系中，该平方范数为

$$
 \mathcal D(v,a)=
 \left[m\cos\frac{v-\sigma_i}{2}-b_mD\sin\frac{v-\sigma_i}{2}\right]^2
   +K^2\sin^2\frac{v-\sigma_i}{2}.
$$

第二项用到了 $b_m E=K$。在 $\sigma_i=0$、$v=r(e)$ 时，上式等于 $u^2+B_e^2$。临界点处第一项是一个在零点取值的平方，故其一阶导数为零。第二项在临界点的径向导数为 $K_b^2 j_bh_b=u_bK_bh_b$。于是 $\partial_v\mathcal D=\Lambda$，$\partial_{\sigma_i}\mathcal D=-\Lambda$，且在 $|\sigma_i|=O(\delta^2)$ 时

$$
 \mathcal D(r(e),a)-u^2=b_0^2\delta^2-\Lambda\sigma_i+O(\delta^3).
$$

共享边要求 $v\le r(e)$。在极点的固定小邻域内写 $t=a\sqrt{1-|z|^2}+z$，其中 $z\perp a$。由轴上径向导数的严格正性及 $\sin e\,\sin v\,E_s/2$ 的统一正下界，有与 $e$ 无关的常数 $c,C>0$ 使每张接触页满足

$$
 \mathcal D(v,t)\le
 \mathcal D(r(e),a)-c\bigl(r(e)-v\bigr)-c|b_s\cdot z|+C|z|^2 .
$$

同极点的两根滚转轴在临界点线性无关。其两项绝对投影之和统一控制 $|z|$。若两页都达到 $u$，将这两个不等式相加，吸收 $O(|z|^2)$ 项，并利用两个轴上余量均为 $O(\delta^2)$，得 $r(e)-v+|z|=O(\delta^2)$。这一估计也涵盖另一张接触页上任意固定的有符号三次位移。对第 $2$ 或第 $4$ 页，轴上余量为 $-\Lambda\delta^{5/2}+O(\delta^3)$，角向二次项最多补回 $O(\delta^4)$。因此这两个极点邻域均无端点能达到 $u$。临界书图只有前面证出的三个最大点。由紧性和连续性，达到 $u$ 的其余端点都落在 $1$ 的任意预定邻域内，只要 $e$ 足够接近 $e_b$。

在同一轴和同一配对方式下，若某个极点的标记页位移满足 $\sigma_i/\delta^2\to A<A_0$，且其配对页位移为 $O(\delta^3)$，则取 $t=a$、$v=r(e)-\varepsilon\delta^2$，其中 $\varepsilon>0$ 固定且充分小。两页的较小均值范数平方此时都超过 $u^2$ 一个正的二阶量。各自归一化的均值给出四个私有中心余弦，其相互余弦趋于 $1$。另外六页在临界极点的私有余量均大于 $0.0200789$，沿此试探端点仍有严格余量，共享边也得到二阶增益。故此时 $G\ge c_0\delta^2$，其中 $c_0>0$。这给出该极点位移方式的首阶阈值 $A_0$。所选的正 $\eta^{5/2}$ 修正确保在达到这个首阶幅度时仍能排除极点。

### 固定端点附近，哪些转角能达到 $u$？

写 $W=\exp X$，$L_i(X)=a_i\cdot X$，记前文的弱二次型为 $Q_i(X)$。参考页看到的对数为 $X_i'=\log(\exp X\,R_i)=X-\sigma_i a_i+O(|\sigma_i||X|)$。两条光滑分支的较大值就是该页的实际最优拟合。面方程给出 $m=K-H_bh_b\sigma_i/2+O(\delta|\sigma_i|+\sigma_i^2)$。对 $u_m=1-2(u_m/m)^2$ 关于 $m$ 求导，得到临界导数 $4j_b^2/(K_b+4j_b)$。所以参考页在 $X_i'=0$ 的高度为 $u-\lambda\sigma_i/2+O(\delta|\sigma_i|+\sigma_i^2)$。沿 $a_i$ 的强斜率为 $-\lambda+O(\delta+|\sigma_i|)$，弱斜率由 $2B_e/(4+K/j)$ 给出首阶项 $\mu_\delta\delta$。代入 $X_i'$ 后，强、弱分支满足

$$
\begin{aligned}
 F_{i,-}-u
   &=\lambda\sigma_i/2-(\lambda+O(\delta+|\sigma_i|))L_i(X)
        +O(\delta|\sigma_i|+\sigma_i^2+|X|^2),\\
 F_{i,+}-u
   &=-\lambda\sigma_i/2+\mu_\delta\delta L_i(X)+\beta Q_i(X)\\
   &\quad+O\bigl(\delta|\sigma_i|+\sigma_i^2+
            (\delta^2+|\sigma_i|)|X|+\delta |X|^2+|X|^3\bigr).
\end{aligned}
$$

余项在这八个固定标架及其给定小位移下统一成立。弱分支对应参考页的 $+N_i$ 私有解，强分支对应 $-N_i$。上式保留了位移在强、弱分支截距上相反的符号。[符号分支、二次型与局部最优性](appendix-e-s08-s01-s18-s01-four-terminal.md#four-terminal-cubic-coefficient)

先设 $v=|X|\ge70\delta$，且 $X$ 在固定端点的充分小邻域内。用前文 $w=0$ 的方向证书选一页，使 $L_i(X/v)>0$ 且 $Q_i(X/v)<-L_i(X/v)/32$。闭区间盒上的严格证书给所选投影一个统一正下界。强分支损失为 $v$ 的正倍数。弱分支的非正位移截距可舍去，其角向主项至多为 $vL_i(X/v)(\mu_\delta\delta-\beta v/32)$。因为 $\beta>0.16$，$\mu_\delta<0.34$，且 $0.16(70)/32>0.34$，这是一个统一的严格二次损失。其余项除 $O(v^3)$ 外均为 $o(v^2)$，缩小固定邻域即可吸收 $O(v^3)$ 项。因此这些端点达不到 $u$。若三次位移带负号，其额外截距为 $O(\delta^3)$，同样可被吸收。

再设 $v\le70\delta$。正交标架与 $0<\kappa<1$ 给出 $|Q_i(X)|\le v^2$。对四个非极点页，弱分支除以 $\delta^2$ 后的增益至多为

$$
 -\lambda\,5200/2+70\mu_\delta+70^2\beta+o(1)
 < -858+856.8+o(1),
$$

其中 $\lambda>0.33$，$\beta<0.17$。故只须考虑这些页的强分支。其余量若非负，就要求各自的 $L_i(X)\le C_1\delta^2$。这四根轴张成三维空间且和为零，所以其最大投影至少为 $|X|$ 的一个固定正倍数。由此对每个达到 $u$ 的端点统一得到 $|X|=O(\delta^2)$。在这一尺度，第 $2,4$ 页的弱分支均有严格的二阶损失，其相反的强分支投影约束进一步给出

$$
 q=|x\cdot X|\le (A_0/2+o(1))\delta^2 .
$$

### 固定端点与移动端点怎样决定系数？

在 $X=0$，第 $7,8$ 页的强分支各给出 $\xi\delta^3+O(\delta^4)$，其余六页有严格的二阶正余量。若 $\xi=0$，两张末端页无位移，在固定端点恰好达到 $u$。因此当 $\delta$ 充分小时 $G\ge0$。对任一最大点，从第 $7,8$ 页选出满足 $L_i(X)=q$ 的一页。其强余量至多为 $\xi\delta^3-(\lambda+O(\delta))q+O(\delta^4)$，弱余量为 $-\xi\delta^3+\mu_\delta\delta q+O(\delta^4)$。令 $g=\mu_\delta A_0/2$。这给出 $G/\delta^3\le\max(\xi,g-\xi)+o(1)$，也涵盖 $q$ 为三次或更小量的端点。

另取 $X=\pm(1-\varepsilon)(A_0/2)\delta^2 x$，其中 $0<\varepsilon<1$ 固定。两张标记极点页的强分支余量为正的二阶量。四张非极点页也有二阶正余量，因为 $A_0<6<5200$。投影为负的末端页在强分支上有 $\lambda(1-\varepsilon)(A_0/2)\delta^2+O(\delta^3)$ 的余量，投影为正的末端页在弱分支上给出 $[(1-\varepsilon)g-\xi]\delta^3+O(\delta^4)$。这些试探端点的共享边余弦趋于 $1$。先令 $\delta\downarrow0$，再令 $\varepsilon\downarrow0$，得到

$$
 \frac{G}{\delta^3}\longrightarrow\max(\xi,g-\xi).
$$

取 $\xi=g/2$。由 $G=\cos R(e)-u$，且 $\arccos$ 在 $u_b$ 处的导数为 $-1/\sqrt{1-u_b^2}$，得 $C_{\mathrm{bal}}=g/(2\sqrt{1-u_b^2})$，恰为 $\xi=0$ 时系数的一半。固定其余六页的位移，令第 $7,8$ 页各有独立的有限有符号系数，即 $\tan(\sigma_i/2)=(\xi_i/\lambda)\eta^3+o(\eta^3)$。在 $X=\delta^3(\xi_7-\xi_8)x/(2\lambda)$ 处，两张末端页的强分支都有三次系数 $(\xi_7+\xi_8)/2$。两个收缩后的二次尺度试探分别给出 $g-\xi_7$ 和 $g-\xi_8$ 的极限下界。因此

$$
 \liminf_{\delta\downarrow0}\frac{G}{\delta^3}\ge
 \max\left(\frac{\xi_7+\xi_8}{2},\,g-\min(\xi_7,\xi_8)\right)
 \ge \frac g2 .
$$

等号只可能在 $\xi_7=\xi_8=g/2$ 时成立，且上面的对称位移达到了它。这个最优性限于上述两个有符号三次系数。因为 $M_8(e)\ge R(e)$，所得构造给出本节开头的全局单侧界。无约束的最优系数和超三次精确缺陷族是否存在，仍是开放问题。

在实验仓库根目录运行下述命令，可复算临界方向证书、极点私有余量以及 $C_{\mathrm{bal}}$ 的向外舍入区间。[整数区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

    python3 experiments/quantum-geometry/replay/two-page-quaternion-check.py --double-triangle
