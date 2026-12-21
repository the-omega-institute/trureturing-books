# 薄中腿处的内在原生路线

## 空间路线各腿的重建与比较

### 细尺度中轴站点之间的内禀最短腿 {#ou-rh-waist-one-join-intrinsic-leg}

固定细尺度中轴的原生站点、有符号端点和端点重置钟。把规定的每条逆高斯短法向弧换成连接同一弧体端点的内禀最短测地线。比较闭合回运时，公共回程也取内禀最短腿。设两外角为 $\alpha$，中角为 $\beta\asymp\alpha^3$，$\lambda=1/\sqrt2$、$\mu=\lambda-1/2$、$\kappa=1-\mu/\lambda=1/\sqrt2$。重置钟只由端点法向重叠的负对数之和给出，故替换后一次和两次拼接的钟仍精确相等。两次拼接的第二个角变为
$$
\frac{\pi}{2}+\left(\frac1{4\mu}+o(1)\right)\alpha\beta .
$$
首个接点由腰面弧和子午线构成，仍为直角。

对有符号 Spin 首项与两次拼接匹配的低阶一次拼接，分别记原加权 Spin 差和替换后的差为 $\Delta U_{\mathrm N}$ 和 $\Delta U_{\mathrm B}$。在高度轴为 $E_2$ 的定向腰面基 $(E_1,E_2,E_3)$ 中，
$$
\Delta U_{\mathrm B}-\Delta U_{\mathrm N}
=-\frac{\kappa}{48}\alpha^3\beta
\begin{cases}
E_1,&\text{高度导数为零的段在前},\\
E_3,&\text{携带高度的段在前}
\end{cases}
+o(\alpha^3\beta).
$$
沿真实法向离开方向的轴向差减少 $(1/96+o(1))\alpha^3\beta$。将行进段的弧长缩短量除以 $\alpha^3\beta^2$，各路线的极限如下，回程长度不计入。
$$
\begin{array}{c|c}
\text{两次拼接}&1/(96\mu)\\
\text{一次拼接，高度导数为零的段在前}&1/(360\mu)\\
\text{一次拼接，携带高度的段在前}&(1/96+1/360)/\mu .
\end{array}
$$
于是两次拼接相对携带高度段在前的一次拼接，其行进长度差增加 $(1/(360\mu)+o(1))\alpha^3\beta^2$。在原生安排上，这一增加量为 $(1/(2880\mu)+o(1))\alpha^9$。

以 $w$ 表示法向纬度，法向高度为 $\sin w$，用 $\varphi$ 表示角向大圆坐标。在这一截面，弧体度量为 $\lambda^2dw^2+F(w)^2d\varphi^2$，其中 $F(w)=\lambda\cos w-1/2$。法向球度量为 $dw^2+\cos^2w\,d\varphi^2$。对于正角向跨度 $a$ 的短腿，固定角向大圆截面的反射是等距映射，由局部最短测地线唯一性，最短腿落在该截面。角动量守恒使角向坐标单调。对上述形状的度量，轨道图满足
$$
w''=FF'/\lambda^2+2(F'/F)(w')^2 .
$$
法向球取 $F=\cos w,\lambda=1$。两图 $w_{\mathrm B},w_{\mathrm N}$ 共用端点纬度 $w_0,w_1$，其线性插值记为 $w_L$。当 $a\asymp\alpha$、$w_i=O(\beta)$ 时，两图均满足 $w=O(\beta)$、$w'=O(\beta/a)$ 和 $w-w_L=O(a^2\beta)$。可对偏离线性插值的部分用零边界条件反解二阶导数。反解算子对函数与导数的界分别为 $O(a^2)$ 与 $O(a)$。取范数 $\|w\|_\infty+a\|w'\|_\infty$ 下半径为足够大倍数 $\beta$ 的球，方程右侧为 $O(\beta)$，且对该范数的 Lipschitz 界为 $O(1+\beta^2/a^2)$。因此在短跨度时得到压缩映射，其测地线在端点的凸法邻域内。

两图方程的一次纬度项分别为 $-(\mu/\lambda)w$ 与 $-w$，故两图之差满足零端点条件及 $(w_{\mathrm B}-w_{\mathrm N})''=\kappa w_L+o(\beta)$。解出首项得
$$
(w_{\mathrm B}-w_{\mathrm N})'(0)
=-\frac{\kappa a}{6}(2w_0+w_1)+o(a\beta),\qquad
\int_0^a(w_{\mathrm B}-w_{\mathrm N})\,d\varphi
=-\frac{\kappa a^3}{24}(w_0+w_1)+o(a^3\beta).
$$
在角向截面，两图都有一个固定的垂直切向。子午向和方位向的单位向量是共享的环境切标架，取其环境导数的切向分量可得平行移动角 $\int\sin w\,d\varphi$。因此单腿回运差的首项就是第二式的系数，旋转轴取该截面的定向轴。两次拼接的末腿有 $a\sim\alpha$、$w_0,w_1\sim\beta$。其逆高斯弧的出发纬度斜率为零，内禀最短腿的出发斜率为 $-(\kappa/2+o(1))\alpha\beta$。与入射单位子午切向的内积首项为该斜率乘 $\lambda/\mu$，由此得到钝角。若一次拼接的高度导数为零的段在前，接点在腰面，角向方向正交，首段始终在腰面，故最短腿仍在该处成直角。

两外弧的首项角向位移为 $\alpha E_1$ 与 $\alpha E_3$。对有符号回运匹配的一次拼接低阶拆分，中间点相对起点的角向位移是 $\alpha E_1+o(\alpha)$。这是由三角形 Spin 向量反推中间点得到的，其 $m$ 坐标渐近于 $-K/4$，$u$ 坐标为 $O(d)$，其中 $K=-\log c$。高度导数为零的段在前时，中间点纬度为零，另一顺序则为 $\beta+o(\beta)$。方向为 $E$、角向跨度为 $a$ 的长腿，其旋转向量修正是 $-\kappa a^3(w_0+w_1)(E_2\times E)/24+o(a^3\beta)$。公共回程在首项中相消。按序相乘时，腿的修正只被 $I+O(\alpha)$ 的旋转共轭，加权 Spin 坐标取旋转向量修正的一半。两种顺序下，分别只剩外段第二腿与第一腿的纬度和差异，于是得到两个显示的向量。

在固定端点，弧体测地线的长度一阶变分为零。角向图长度被积式对 $w'$ 的二阶导数趋于 $\lambda^2/\mu$。由于两图差为 $O(a^2\beta)$、其导数差为 $O(a\beta)$，含纬度差的项均为低阶。因此
$$
L_{\mathrm N}-L_{\mathrm B}
=\frac{\lambda^2}{2\mu}\int_0^a
   \big((w_{\mathrm B}-w_{\mathrm N})'\big)^2\,d\varphi+o(a^3\beta^2)
=\frac{a^3}{8\mu}\left(\frac{w_0w_1}{12}
                  +\frac{(w_1-w_0)^2}{45}\right)+o(a^3\beta^2).
$$
第二个等号来自以 $\kappa w_L$ 为强迫项的零边界解的导数平方积分。腰面弧和子午线没有长度损失。两端纬度都渐近于 $\beta$ 的长腿贡献 $1/(96\mu)$，从零到 $\beta+o(\beta)$ 的长腿贡献 $1/(360\mu)$。原生关系是 $\beta\sim\alpha^3/(2\sqrt2)$。复算在实际原生站点用打靶法解两条图方程，积分弧体长度及联络角，并检查两条保留原站点的捷径的有序回运乘积。

### 固定端点钟时修复第二个内禀直角 {#ou-rh-waist-one-join-intrinsic-repair}

固定细尺度中轴原生安排的有符号端点 $A,D$ 和第一个中间站 $P$，记原第二站为 $Q$。取各段的内禀最短腿，并保持端点重置钟总和。只移动 $Q$ 就存在一个连续修复，使两处接点都精确成直角。四点法向 Gram 仍满足连续子路径的乘积式。在从 $P$ 到 $D$ 的角向大圆截面内，记法向纬度和有符号方位为 $(w,t)$，取 $P=(0,0)$、$Q=(\beta,0)$。修复点满足
$$
w-\beta=-(A_0+o(1))\alpha^2\beta,\qquad
t=-(A_0+o(1))\alpha\beta^2,\qquad
A_0=\frac{\lambda}{2(\lambda+\mu)} .
$$
中腿重置钟的变化为 $-(A_0+o(1))\alpha^2\beta^2$，末腿的变化精确等于它的相反数。在原 64 门的固定有符号轨道内，没有能实现这项修复的非退化单站替换。

相对于在原站点之间走内禀最短腿，修复后的行进弧长变化为 $-(\lambda A_0+o(1))\alpha^2\beta$。在共同腰面标架下，含公共回程的加权 Spin 回运因移动该站而改变
$$
-\frac{A_0}{4}\alpha^3\beta E_1+o(\alpha^3\beta).
$$
沿真实法向离开轴的有符号投影因而减少 $(A_0/(4\sqrt2)+o(1))\alpha^3\beta$。固定所比较的一次拼接中间点时，将这项变化与原站点间的内禀腿替换合并，双拼接减去一次拼接的轴向差相对于规定逆高斯弧共减少 $(1/96+A_0/(4\sqrt2)+o(1))\alpha^3\beta$。

令 $F(w)=\lambda\cos w-1/2$，其中 $\lambda=1/\sqrt2$、$\mu=F(0)$、$\kappa=1-\mu/\lambda$。在以 $P$ 为基点的截面内，$D$ 的纬度与方位分别为 $W=\arcsin(\sin\beta\cos\alpha)$ 和 $\Phi=\operatorname{atan2}(\sin\alpha,\cos\alpha\cos\beta)$。固定的腰面入射腿垂直于这个全测地截面，故截面内的邻近中间点均给出首个内禀直角，首个法向接点也成直角。移动站点须满足乘积钟方程
$$
\cos w\cos t\,
\big[\sin w\sin W+\cos w\cos W\cos(\Phi-t)\big]
=\cos\alpha\cos\beta .
$$
这固定了后两段重叠之积。再用首个法向直角，可得到四点的全部连续子路径乘积。

写 $w=\beta+\xi\alpha^2\beta$、$t=\zeta\alpha\beta^2$，取有界的缩放变量。乘积钟余差除以 $\alpha^2\beta^2$ 后，在 $C^1$ 中趋于 $\zeta-\xi$。在 $(\beta,0)$ 处，乘积对 $w$ 的导数渐近于 $-\beta$，因为第二个重叠的纬度导数为零。对 $t$ 的导数渐近于 $\alpha$。对有界缩放变量展开，得到上述极限和导数。

在移动站点，入射单位切向的角向分量为 $(\mu/\lambda+o(1))t/\beta$，正子午向分量趋于一。近子午短腿的守恒角动量 $p$ 由
$$
t=\int_0^w\frac{\lambda p}{F(v)\sqrt{F(v)^2-p^2}}\,dv
$$
确定。它沿高度增加的分支有 $p=O(t/\beta)$，端点的角向分量为 $p/F(w)$。积分给出所述展开及其缩放导数。对长出射腿，利用图方程的零边界估计，出发纬度斜率为
$$
\frac{W-w}{\Phi-t}+\frac{\mu}{\lambda}\frac{\Phi-t}{6}(2w+W)
+o(\alpha\beta)
=-(\xi+\kappa/2)\alpha\beta+o(\alpha\beta).
$$
零边界图方程在固定缩放区间上由光滑压缩映射定义，可对缩放变量求导，因而展开在 $C^1$ 中成立。出射单位切向的子午向分量，首项是该斜率乘 $\lambda/\mu$。所以第二接点的两个前向单位切向内积除以 $\alpha\beta$ 后，在 $C^1$ 中趋于
$$
\frac\mu\lambda\zeta-\frac\lambda\mu(\xi+\kappa/2).
$$
两条极限线性方程的 Jacobian 可逆，共同零点为 $\xi=\zeta=-A_0$。因此对每个足够短的跨度，两条精确余差在该点的固定小缩放邻域内有唯一共同零点，得到连续修复站点和精确直角。

若候选点必须来自固定的有符号轨道，且所有重置额为正并保持总和，则各腿都是短腿。在固定腰面站的首个内禀直角，迫使下一腿的角向离开方向垂直于腰面入射方向，因此其短法向弧也在首接点成直角。乘积钟等式随即给出以候选第二站为唯一中间点的 $A$ 到 $D$ 的一次拼接钟条件。细尺度原生分支的分类只留下两个原中间站。选 $P$ 会使中腿塌缩，选 $Q$ 会保留内禀钝角。故固定轨道内无法进行该修复。 [固定有符号轨道的一次拼接分类](appendix-a-native-rh-spectral-realization.md)

由于方位项为 $O(t^2)$，中腿重置额变化为 $\tan\beta\,(w-\beta)+o(\alpha^2\beta^2)$。乘积钟方程决定末腿的相反变化。由同一个守恒角动量式，近子午腿的长度变化是 $\lambda(w-\beta)+o(\alpha^2\beta)$。用起点的一阶变分，长出射腿的长度变化为 $O(|t|+\alpha\beta|w-\beta|)=o(\alpha^2\beta)$。首腿和回程的端点与原路线相同。

在截面内，修复后的近子午腿对 $\int\sin w\,d\varphi$ 的贡献为 $O(\beta|t|)=o(\alpha^3\beta)$。对长腿按归一化方位表示，线性插值的图修正对起始纬度的导数为 $O(\alpha^2)$，对角向跨度的导数为 $O(\alpha\beta)$，由零边界方程求导得到。故新旧长腿之差的首项是从 $w-\beta$ 到零的线性插值，起始方位的移动只贡献低阶。相位变化为 $(\alpha/2)(w-\beta)+o(\alpha^3\beta)$，其轴运输到出发标架后趋于 $E_2\times E_3=E_1$。加权 Spin 向量取旋转角首项的一半，得到上述修复量。复算独立用积分和打靶解精确钟与内禀角方程，核验了位移、弧长和相位系数。

### 同端点钟的一次内禀直角路线 {#ou-rh-waist-one-join-intrinsic-comparator}

固定细尺度中轴的端点和原生直达重置钟。允许使用连续中间点，要求两条腿都是弧体内禀最短腿、接点成直角，且正的锐角重置因子之积等于 $c$。所有这些一次拼接路线中的最大行进长度为
$$
L_{\mathrm S,\max}=2\mu\alpha+O(\beta^2/\alpha).
$$
上一节修复的双内禀直角路线长度为 $L_{\mathrm D}=2\mu\alpha+(\lambda+o(1))\beta$，因此最短长度差仍渐近于 $\lambda\beta$。当每条路以各自的恒定弧体速度行进且在 $\mathcal T$ 共同到达时，一次拼接相对两次拼接的最小固有时超额为 $(2\mu\lambda/\mathcal T+o(1))\alpha\beta$。

在两腿钟接近均分的区域，写相邻重叠为 $x,y$，$xy=c$。终点法向纬度为 $W=\arcsin H$。第一类一次内禀直角路线的中间点在腰面。第二类将原规定的逆高斯直角中间点 $w_{\mathrm N}=\arcsin(H/y)$ 移到纬度
$$
w_{\mathrm B}=w_{\mathrm N}-(A_0+o(1))\alpha^2\beta,\qquad
A_0=\frac{\lambda}{2(\lambda+\mu)} .
$$
两个纬度都保留法向中间点圆允许的两个符号。对低阶拆分中有符号 Spin 首项匹配双路线的那个符号，记规定逆高斯路线的原差为 $\Delta U_{\mathrm N}$，修复各自内禀直角后的差为 $\Delta U_{\mathrm B}$。则
$$
\Delta U_{\mathrm B}-\Delta U_{\mathrm N}
=-\left(\frac{\kappa}{48}+\frac{A_0}{4}\right)\alpha^3\beta
\begin{cases}
E_1,&\text{腰面中间点},\\
E_3,&\text{移动后的离腰中间点}
\end{cases}
+o(\alpha^3\beta),\qquad \kappa=1-\mu/\lambda.
$$
两类沿真实离开弦的轴向差均减少 $(1/96+A_0/(4\sqrt2)+o(1))\alpha^3\beta$。

为控制所有钟拆分，设两法向角为 $\theta_1,\theta_2$。由 $\cos\theta_1\cos\theta_2=\cos^2\alpha\cos\beta$，两角均为 $O(\alpha)$，中间点在腰面起点的 $O(\alpha)$ 邻域。以起点为中心取角向法坐标和法向纬度 $w$。中心处的法向球度量为单位矩阵，弧体度量为 $\operatorname{diag}(\lambda^2,\mu^2,\mu^2)$，两者一阶导数都为零。因此 Christoffel 符号为 $O(\alpha)$。用单位仿射参数，当腿的坐标速度为 $O(\theta_i)$ 时，积分测地线方程给出端点坐标速度与坐标弦的差 $O(\alpha\theta_i^2)$，包括一条腿趋于退化的情形。度量矩阵与各自中心值的差为 $O(\alpha^2)$。

法向直角由乘积钟给出，内禀直角由约束给出。将弧体坐标弦内积减去 $\mu^2$ 倍的法向坐标弦内积，得到 $|w(W-w)|\le C\alpha^2\theta_1\theta_2$。由 $W=O(\beta)$ 得 $w=O(\alpha^2+\beta)=o(\alpha)$。于是弧体长度和等于 $\mu(\theta_1+\theta_2)+o(\alpha)$。归一化角平方之和趋于二，角之和的首项最大值只在两角渐近相等时取得。均分的腰面中间点存在且给出内禀直角，因此所有追求最大长度的拆分都有 $\theta_i\sim\alpha$，两角向跨度也都渐近于 $\alpha$。

在这一范围内，每条内禀腿和对应法向弧在中间点的角向方向相同。记其两方向夹角的余弦为 $\cos\chi$，前向法向纬度斜率为 $s_1,s_2$，前向内禀纬度斜率为 $t_1,t_2$。法向直角给出 $\cos\chi=-s_1s_2/\cos^2 w$，内禀直角给出 $\cos\chi=-\lambda^2t_1t_2/F(w)^2$，其中 $F(w)=\lambda\cos w-1/2$。$w=0$ 时首腿在腰面，两式均成立。$w\ne0$ 时，由相同角向跨度的图方程可得 $t_1/s_1=1+O(\alpha^2)$ 和 $t_2-s_2=O(\alpha(|w|+|W|))$。首腿斜率关于 $w$ 为奇函数，首项为 $w/a_1$，故比值估计在零高度附近一致。离腰的角方程成为 $t_2=M s_2$，其中
$$
M=\frac{F(w)^2}{\lambda^2\cos^2w}\frac{s_1}{t_1}\longrightarrow\frac{\mu^2}{\lambda^2}<1 .
$$
因此 $s_2=O(\alpha(|w|+|W|))$。出射图斜率又是 $(W-w)/a_2+O(\alpha(|w|+|W|))$，故 $|W-w|\le C\alpha^2(|w|+|W|)$，两类的纬度均为 $O(\beta)$。每腿的实际长度于是为 $\mu\theta_i+O(\beta^2/\alpha)$。函数 $\arccos(e^{-t})$ 在小对数钟上凹，故 $\theta_1+\theta_2\le2\arccos\sqrt c=2\alpha+O(\beta^2/\alpha)$。均分腰面路线从下方达到同一估计。双路线长度由两外腿与子午腿得到，移站量只改动 $O(\alpha^2\beta)$。将共同到达时刻下两个固有时平方根之差有理化，得到所述系数。

固定近均分重置因子时，角向跨度由 $\cos a_1=x/\cos w$ 和 $\cos a_2=(y-\sin w\sin W)/(\cos w\cos W)$ 决定。$w_{\mathrm N}$ 处出射法向斜率为零。在其 $O(\alpha^2\beta)$ 邻域，由法向端点斜率式可知 $s_2$ 对 $w$ 的导数为 $-(1+o(1))/\alpha$。零边界图方程给出 $t_2-s_2=-\kappa a_2(2w+W)/6+o(\alpha\beta)=-(\kappa/2+o(1))\alpha\beta$。对图方程求导可知修正项的导数为 $O(\alpha)$。故 $t_2-Ms_2$ 的导数为 $-(1-\mu^2/\lambda^2+o(1))/\alpha$，其唯一零点满足 $w-w_{\mathrm N}\sim-A_0\alpha^2\beta$，其中 $A_0=\kappa/[2(1-\mu^2/\lambda^2)]$。这些小纬度处的中间点高度不等式均为严格不等式，故两个反射符号均可取。之前的 $|W-w|=O(\alpha^2\beta)$ 已将所有离腰解限制在此根附近。

在匹配符号的低阶拆分上，两角向方向分别趋于 $E_1,E_3$，跨度渐近于 $\alpha$。由固定 $x,y$ 的纬度和法向弦投影重构中间点可知，纬度改变引起的角向点位移为 $O((\beta/\alpha)|w_{\mathrm B}-w_{\mathrm N}|)=o(\alpha^3\beta)$。凸法邻域内，内禀腿的平行移动对端点光滑，且一阶导数一致有界，因此角向位移只产生低阶回运修正。先在固定角向点上改变纬度，此时新旧腿留在同一截面。连接两中间点的子午段沿截面的联络角为零，其移动在两边比较中相消。由零边界图方程的导数估计，每条长腿的 $\int\sin w\,d\varphi$ 改变量为 $(\alpha/2)(w_{\mathrm B}-w_{\mathrm N})+o(\alpha^3\beta)$。两截面定向轴是 $E_2\times E_1=-E_3$ 与 $E_2\times E_3=E_1$。故离腰的一次回运加权 Spin 改变量为 $(A_0/4)\alpha^3\beta(E_3-E_1)+o(\alpha^3\beta)$，轴向首项相消。再计入逆高斯替换的变化量和双路线的移站修正，得到前述差向量。复算在均分钟解出了两类路线，并以环境旋转矩阵核验有符号回运。

### 固有时相等时的尖锐内禀回运差 {#ou-rh-waist-one-join-intrinsic-distance}

固定细尺度中轴的端点和原生重置钟。在共同定向离开标架中，将已修复的双内禀直角路线与所有同钟的一次内禀直角路线相比，两条路都用同一个内禀回程闭合。令 $\epsilon=\beta/\alpha$，则最小相对主转角满足
$$
\Theta_{\min}=\frac{\alpha\beta}{2}
\left(1-\frac38\epsilon^{2/3}+o(\epsilon^{2/3})\right).
$$
达到此修正阶最优的路线族，必须把对应原规定角向腿的对数钟份额取为 $1/2-\delta$，且
$$
\delta=\left(\frac12+o(1)\right)\epsilon^{2/3}.
$$
在超静态模型中，允许调整速度并在中间站停留时，同一最小回运角可在固有时精确相等下达到其渐近值。

为限制候选拆分，在腰面坐标中取起点联络系数为零的光滑标架。各条内禀测地腿和短法向弧都在距起点 $O(\alpha)$ 的范围内。对法向角 $\theta=O(\alpha)$ 的腿，用单位仿射参数，Christoffel 估计和共同端点弦给出两条坐标图及速度的差 $O(\alpha\theta^2)$。联络为 $O(\alpha)$，导数有界。代入两图和速度，两个联络生成元的差为 $O(\alpha\theta^3+\alpha^2\theta^2)$，从而单腿移动差为 $O(\alpha^4)$。法向联络在共享环境切空间内给出沿各自空间路径的诱导联络，因此一段钟趋于零时该估计仍一致。

修复后的双路线在 $U=w\mathbf v$ 坐标中有首项 $-\alpha^2E_2/4$。均分腰面的一次内禀直角路线给出 $O(\alpha\beta)$ 的差，所以接近最优的路线必须有相同的回运首项。法向直角三角形的精确投影半径平方是 $(1-x)(1-y)/[(1+x)(1+y)]$，其中 $xy=c$。在 $\alpha^2$ 尺度，半径的首项只在均分处最大。为了达到双路线的首项范数，两腿法向角必须都渐近于 $\alpha$，并选取匹配的有符号中间点。此时可用一次内禀直角路线的分类。两类中间点高度均为 $O(\beta)$，且同一个近均分钟拆分分别把它们与对应的规定逆高斯路线配对。离腰纬度修正在该范围一致为 $O(\alpha^2\beta)$。

由零边界图估计，替换为内禀腿使长腿联络角改变 $O(\alpha^3\beta)$。离腰中间点移动也使每个相关截面角改变 $O(\alpha^3\beta)$。其角向点位移为 $O((\beta/\alpha)\alpha^2\beta)$，在此尺度为低阶。双路线移站具有同阶的回运改变量。因此匹配的近均分配对中，内禀差与规定逆高斯差之差一致为 $O(\alpha^3\beta)=o(d\epsilon^{2/3})$，其中 $d\sim\alpha\beta/(4\sqrt2)$ 是原规定路线的轴向差。

在规定路线的横向拆分展开中，令 $\delta=k\epsilon^{2/3}$。有界 $k$ 下，平方横向差除以 $d^2$ 后一致等于
$$
1+\epsilon^{2/3}(-4k+8k^4)+o(\epsilon^{2/3}) .
$$
当 $|\delta|\gg\epsilon^{2/3}$ 时，角向坐标所能降低的量至多是 $|\delta|+\alpha^2$ 阶，径向平方损失至少是 $\delta^4/\epsilon^2$ 阶。结合一致的内禀误差可知，最优拆分仍在有界 $k$ 内。四次式的唯一最小值 $-3/2$ 在 $k=1/2$。原轴向差与拆分无关，加上轴向平方再转到内禀回运，得到最小 $U$ 差平方为
$$
d^2\left(2-\tfrac32\epsilon^{2/3}+o(\epsilon^{2/3})\right).
$$
两个回运都近单位元，由正标量 Spin 坐标变换可知，相对角是 $U$ 差范数的两倍，相对误差 $O(\alpha^4)$。原生轴向式给出 $2\sqrt2\,d=(\alpha\beta/2)(1+O(\alpha^2+\epsilon^2))$，两个误差都低于 $\epsilon^{2/3}$ 阶，故得主转角公式。

记最优拆分的行进长度为 $L_{\mathrm D},L_{\mathrm S}$，固定共同到达时刻 $\mathcal T>L_{\mathrm D}$。近均分损失 $O(\alpha\delta^2)=o(\beta)$，故 $L_{\mathrm D}\sim2\mu\alpha$、$L_{\mathrm D}-L_{\mathrm S}\sim\lambda\beta$。双路线以恒速 $L_{\mathrm D}/\mathcal T$ 行进，固有时相对总时长的亏损为
$$
B=\mathcal T-\sqrt{\mathcal T^2-L_{\mathrm D}^2}.
$$
一次路线以恒定行进速度移动总时长 $t_{\rm move}=(L_{\mathrm S}^2+B^2)/(2B)$，并在中间站停留其余时间。跨度充分短时 $B<L_{\mathrm S}<L_{\mathrm D}$，故 $L_{\mathrm S}<t_{\rm move}<\mathcal T$。恒等式 $t_{\rm move}-\sqrt{t_{\rm move}^2-L_{\mathrm S}^2}=B$ 给出精确固有时 $\mathcal T-B$。停留时长满足
$$
\mathcal T-t_{\rm move}
=\frac{L_{\mathrm D}^2-L_{\mathrm S}^2}{2B}
\sim\frac{\lambda}{\mu}\mathcal T\,\epsilon .
$$
重置额只取决于站点。空间平行移动在改变行进速度后保持相同，停留的移动为恒等映射。于是该时间安排在固有时相等下保留尖锐回运角。复算构造了修复后的内禀闭环，在三个拆分上检查四次修正，并计算精确固有时安排。
