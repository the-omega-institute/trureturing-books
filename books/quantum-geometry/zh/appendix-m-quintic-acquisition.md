# 固定预算下的五次获取半径与漂移过渡 {#sec-appm-quintic-acquisition}

[前页的精确极小极大刻画](appendix-m-remote-noise-boundary.md#sec-appm-local-quadrature-fixed-budget)已把零时刻的单虚部分类化为四个倒数根的紧优化。本页计算小预算下的获取半径：先给出对任意正漂移界一致的二阶包围式，再求出固定漂移比的三次系数，解释两个阈值的不同过渡尺度及交叉附近的下一阶竞争，最后直接确定两层各自唯一的精确切换与半径平台。第一层的平台来自固定平衡向量，第二层来自随预算移动的自由极值向量。各估计互为补充；原有显式余项继续用于定量证书。

仍固定原来的 $y,C_0,\alpha>0$、$K=2+C_0y^2$、$T=y^2/(8192K^2)$。物理源为精确五次实根多项式，原点阶数为一或二，其余实根简单，规范高斯系数为零，严格漂移满足 $|a|<\alpha$，非零根平方倒数和至多 $C_0$，原始与剥离初始读数均受 $K$ 约束；简单类还保留 $1/4$ 的泊松尾界。不在热流前施加指数因子。记 $c=C_0y^2$、$d=\alpha y$，沿用前页的 $I_u,S_{c,d},\beta(c,d),b_*$。紧化中的零坐标与重根只用于极值，通过先收缩、再按所给漂移界选取足够小的泛型实扰动，可由严格满足全部预算的实际五次源逼近。

以下是完整书面论证，不是 Lean 验证。全部尖锐半径结论只针对零时刻的标量读数，不声称正时间的尖锐性、完整复读数相等或实际 $\Xi$ 的单重性。

## 对任意正漂移界一致的小预算包围式 {#sec-appm-quintic-small-budget-proof}

四个倒数根坐标还说明逆平方预算很小时临界半径怎样变化。设 $0<c\le1/100$，允许任意小的 $d>0$。令

$$
S_0=1+\frac{4c}{4+c},\qquad
B_0=\sqrt{\frac{4-3c}{4+5c}},\qquad
B_1=\sqrt{\frac2{S_0+4c^3}-1}.
$$

原量纲半径为 $y\beta(c,d)$，并满足一致的显式包围式

$$
B_1\le\beta(c,d)\le B_0,\qquad
1-c+\frac34c^2-6c^3<\beta(c,d)<1-c+\frac34c^2.
$$

以下给出完整估计。令 $P_x(u)=\sum_i g_x(u_i)$，由 $h(v)=v/(1+v)$ 在 $v\ge0$ 上的凹性和单调性得到

$$
P_0(u)\le4h(c/4)=\frac{4c}{4+c},\qquad
h''(v)=-\frac2{(1+v)^3}<0.
$$

紧化向量 $(\sqrt c/2,\sqrt c/2,-\sqrt c/2,-\sqrt c/2)$ 达到此界，漂移为零，尾和为 $4c/(4+c)\le1/4$。所以对每个 $b\ge0$、$d>0$ 都有 $S_{c,d}(b)\ge S_0$。实际逼近也可保持漂移恰为零：取倒数向量 $(p,-p,q,-q)$，其中正数 $p,q$ 互异、接近 $\sqrt c/2$，且 $2p^2+2q^2<c$。这里没有为给定漂移额度暗中加入正下界。

当 $|x|\le1$、$|u|\le\sqrt c\le1/10$ 时，$g_x$ 的分母至少为 $1-2|x||u|\ge4/5$。精确相减得到

$$
g_x(u)-g_0(u)
=\frac{u^2(2xu-x^2u^2)}{(1+u^2)((1-xu)^2+u^2)}.
$$

因为 $\sum_i|u_i|^3\le c^{3/2}$、$\sum_i u_i^4\le c^2$，且原点极点项至少损失 $x^2/2$，故

$$
\begin{aligned}
P_x(u)-P_0(u)&\le\frac52|x|c^{3/2}+\frac54x^2c^2,\\
I_u(x)&\le S_0+\frac52|x|c^{3/2}-Ax^2
\le S_0+\frac{25}{16A}c^3<S_0+4c^3,\\
A&=\frac12-\frac54c^2\ge\frac{3999}{8000}>\frac{25}{64}.
\end{aligned}
$$

由于 $6A>5/2$，当 $|x|\ge6c^{3/2}$ 时，二次增量严格为负。$S_0$ 已在零处取到，所以 $[-1,1]$ 上每个全局极大点都位于 $|x|<6c^{3/2}\le3/500<b_*$。因此在 $b\in[b_*,1]$ 上有 $S_{c,d}(b)=S_{c,d}(1)$，并且

$$
\beta(c,d)=\sqrt{\frac2{S_{c,d}(1)}-1},\qquad
S_0\le S_{c,d}(1)<S_0+4c^3.
$$

这就证明了根式包围式。为得到显式多项式余项，令 $Q=1-c+3c^2/4$。相乘得到

$$
(4+5c)Q^2-(4-3c)
=c^3\left(\frac{13}2-\frac{21}4c+\frac{45}{16}c^2\right)>0.
$$

在所述范围内，括号小于 $13/2$，且 $B_1,B_0,Q>49/50$。对最小根式，使用 $S_0+4c^3<1011/1000$ 并比较 $2/(1011/1000)-1$ 与 $(49/50)^2$；另外两个量更大。有理化遂得

$$
\begin{aligned}
0<Q-B_0&<\frac{13/2}{4\cdot49/25}c^3<c^3,\\
B_0^2-B_1^2&=\frac{8c^3}{S_0(S_0+4c^3)},\\
0<B_0-B_1&<\frac8{49/25}c^3<5c^3.
\end{aligned}
$$

合并这些不等式即得所述严格包围式。特别地，$\beta(c,d)=1-c+3c^2/4+O(c^3)$ 对所有正漂移界一致成立。二阶系数利用了符号平衡的全部四个倒数根，不能由集中于单根的构造提供。这些都是零时刻的书面证明。先前的有限热误差界可以扰动一个充分噪声裕量，却不能把尖锐半径、精确端点含义或碰撞见证直接转移到正时钟。

三次项才首次区分漂移预算。令 $\kappa=d/\sqrt c=\alpha/\sqrt{C_0}>0$，并定义

$$
A_\kappa=\begin{cases}
1/16,&0<\kappa<1,\\
1/8,&1\le\kappa<2,\\
5/16,&\kappa\ge2,
\end{cases}
\qquad B_\kappa=\frac34+A_\kappa.
$$

固定任意 $0<\eta\le1$。在 $0<\kappa\le1-\eta$ 或 $1\le\kappa\le2-\eta$ 时，要求 $0<c\le\min\{1/100,\eta^2/128\}$；在 $\kappa\ge2$ 时，只需 $0<c\le1/100$。则

$$
\left|\beta(c,\kappa\sqrt c)
-\left(1-c+\frac34c^2-B_\kappa c^3\right)\right|<480c^4.
$$

因而每个固定 $\kappa>0$ 都有这一三次展开；在 $\kappa=1,2$ 处取右侧系数，分别为 $B_\kappa=7/8,17/16$，而 $0<\kappa<1$ 时为 $13/16$。一致估计要求与下一个被排除的阈值保持所示距离；从阈值左侧随 $c$ 逼近的情形，不能直接套用这个余项界。这与前面对全部 $d>0$ 一致的二阶界相容。固定原来的 $C_0,\alpha$，令探针高度 $y\to0$，便保持 $\kappa$ 不变，得到量纲形式

$$
y\beta(C_0y^2,\alpha y)
=y-C_0y^3+\frac34C_0^2y^5
-B_{\alpha/\sqrt{C_0}}C_0^3y^7+O(C_0^4y^9),
$$

在上述条件下绝对误差小于 $480C_0^4y^9$；两个漂移阈值为 $\alpha=\sqrt{C_0},2\sqrt{C_0}$。

证明仍使用同一个紧化，而不改变物理源。因为尾和至多为 $c<1/4$，代换 $u=\sqrt c\,v$ 恰好给出可行域 $V_\kappa=\{v\in\mathbb R^4:\sum v_i^2\le1,\ |\sum v_i|\le\kappa\}$。记 $s=\sum v_i^2$、$p_j=\sum v_i^j$。前面的中心定位允许只在 $|x|\le6c^{3/2}$ 展开，且有一致估计

$$
\begin{aligned}
I_{\sqrt c v}(x)
&=1+cs-c^2p_4+c^3p_6+2xc^{3/2}p_3-x^2+E,\\
|E|&\le32c^4.
\end{aligned}
$$

为核对余项，令 $D_0=1+u^2$、$\delta=-2xu+x^2u^2$，使用精确恒等式

$$
\frac1{D_0+\delta}
=\frac1{D_0}-\frac\delta{D_0^2}
+\frac{\delta^2}{D_0^2(D_0+\delta)}.
$$

由 $|\delta|\le3|x||u|$、$D_0+\delta\ge4/5$，得到 $|g_x(u)-g_0(u)-2xu^3/D_0^2|\le13x^2u^4$。再用 $|D_0^{-2}-1|\le2u^2$、$g_0(u)=u^2-u^4+u^6-u^8/(1+u^2)$ 及原点项余量至多 $x^4$，总误差满足

$$
|E|\le c^4+4|x|c^{5/2}+13x^2c^2+x^4
\le(25+468c+1296c^2)c^4<32c^4.
$$

对 $x$ 配方，设 $G(v)=p_6+p_3^2$、$J_c(v)=cs-c^2p_4+c^3G(v)$，则

$$
\left|S_{c,d}(1)-\left(1+\max_{v\in V_\kappa}J_c(v)\right)\right|
\le32c^4.
$$

上界在实际极大点舍去负平方；下界对任意代理极大点取 $x=c^{3/2}p_3$，由 $|p_3|\le1$，它位于刚才的展开区间。这两步无需交换未经证明的极值。

令 $q=1-s\ge0$、$r=\sum_i(v_i^2-s/4)^2\ge0$，则 $p_4=s^2/4+r$。平衡向量 $(1/2,1/2,-1/2,-1/2)$ 在每个 $V_\kappa$ 中给出 $J_c=c-c^2/4+c^3/16$。又因单位球上 $G\le2$，代理极大点必有

$$
(1-c/2)cq+c^2r\le2c^3,\qquad
q\le3c^2,\qquad r\le2c.
$$

取 $\sigma_i=\operatorname{sign}(v_i)$，零坐标任选符号，并令 $w_i=\sigma_i/2$。分解平方差得到 $||v_i|-1/2|\le2|v_i^2-1/4|$，且 $\sum(v_i^2-1/4)^2=r+q^2/4$，所以

$$
\begin{aligned}
h:=\|v-w\|_2&\le2\sqrt r+q,&
\left|\sum v_i-\sum w_i\right|&\le2h,\\
|G(v)-G(w)|&\le21h\le42\sqrt r+21q,&
G(w)&=\frac1{16}+\frac{(\sum w_i)^2}{16}.
\end{aligned}
$$

其中六次幂均值估计给出 $|p_6(v)-p_6(w)|\le12h$，三次幂给出 $|p_3(v)-p_3(w)|\le6h$；由 $|p_3(v)|\le1$、$|p_3(w)|\le1/2$，平方之差至多 $9h$。因此常数 $21$ 对整个单位球有效。

现在 $|\sum w_i|$ 只能为 $0,1,2$，对应符号数 $2{:}2,3{:}1,4{:}0$。若 $\kappa\le1-\eta$ 而出现非平衡型，可行性便迫使 $\eta\le4\sqrt r+2q\le4\sqrt{2c}+6c^2<\eta$，矛盾；末项在 $c\le\eta^2/128$ 下至多为 $\eta/2+6\eta^4/16384<\eta$。若 $1\le\kappa\le2-\eta$，同一论证排除全同号型。若 $\kappa\ge2$，柯西不等式保证整个单位球满足漂移界。故相应允许的最大 $G(w)$ 恰为 $A_\kappa$，且某个可行等绝对值向量达到它。

对代理极大点，代入缺陷式并再次配方：

$$
\begin{aligned}
J_c(v)&\le c-\frac{c^2}4+A_\kappa c^3
-cq(1-c/2-21c^2)-\frac{c^2q^2}4
-c^2r+42c^3\sqrt r\\
&\le c-\frac{c^2}4+A_\kappa c^3+441c^4.
\end{aligned}
$$

这里 $1-c/2-21c^2>0$，且 $-c^2r+42c^3\sqrt r\le441c^4$。匹配的等绝对值向量给出无 $441c^4$ 项的下界。记 $S_{\rm ref}=1+c-c^2/4+A_\kappa c^3$，便有 $S_{\rm ref}-32c^4\le S_{c,d}(1)\le S_{\rm ref}+473c^4$。紧化允许等根，而前面的收缩与泛型扰动保证这些向量可由满足全部原始预算的实际五次源逼近，包括 $\kappa=1,2$ 的严格漂移端点。

最后令 $\phi(S)=\sqrt{2/S-1}$。$S_{c,d}(1),S_{\rm ref}\in[1,1.02]$，在此区间 $|\phi'(S)|^2=1/[S^3(2-S)]\le1$，故 $|\beta-\phi(S_{\rm ref})|\le473c^4$。取 $R_c=1-c+3c^2/4-(3/4+A_\kappa)c^3$，直接相乘时 $S_{\rm ref}(1+R_c^2)-2$ 的前三阶系数消失，四至九阶系数的绝对值分别至多为 $35/16,89/32,581/256,303/128,799/1024,1445/4096$。在 $c\le1/100$ 下加权求和小于 $3$。又有 $R_c,\phi(S_{\rm ref})>49/50$，所以

$$
|\phi(S_{\rm ref})-R_c|
=\frac{|S_{\rm ref}(1+R_c^2)-2|}
{S_{\rm ref}(\phi(S_{\rm ref})+R_c)}<2c^4.
$$

合并得到 $|\beta-R_c|<475c^4<480c^4$，完成三次比较。它保留原先精确五次源在临界半径的端点含义，仍然只评价零时刻的标量获取半径。

## 两个漂移阈值附近的不同过渡尺度 {#sec-appm-quintic-drift-transitions}

固定漂移比的三次系数在两个阈值处跳变，但每个正 $c$ 对应的紧优化仍连续。为分辨二者，记 $r_+=\max\{r,0\}$，定义

$$
\mathcal A(c,\kappa)=\max\left\{
\frac1{16},\quad \frac18-\frac{(1-\kappa)_+^2}{3c},\quad
\frac5{16}-\frac{(2-\kappa)_+}{c}\right\}.
$$

对每个 $0<c\le1/100$ 和每个 $\kappa>0$，同时有

$$
\begin{aligned}
\left|S_{c,d}(1)-\left(1+c-\frac{c^2}4+\mathcal A(c,\kappa)c^3\right)\right|
&\le160c^{7/2},\\
\left|\beta(c,d)-\left(1-c+\frac34c^2
-\left(\frac34+\mathcal A(c,\kappa)\right)c^3\right)\right|
&<170c^{7/2},\qquad d=\kappa\sqrt c.
\end{aligned}
$$

这个公式覆盖全部正漂移比，包括任意快趋近零的情形；它不替代前面适用区域内更精确的 $480c^4$ 界。

**三个符号型的共同邻域。** 沿用 $J_c,G,q,r,w,h$，记 $H_0=c-c^2/4$、$\zeta=v-w$。在代理极大点，已有 $q\le3c^2$、$r\le2c$。因此 $h\le2\sqrt r+q\le3\sqrt c$，且精确展开给出

$$
\begin{aligned}
w\cdot\zeta&=-\frac{q+h^2}{2},\\
r&=h^2+2\sum_i\sigma_i\zeta_i^3+\sum_i\zeta_i^4-\frac{q^2}4,\\
J_c(v)&=H_0-cq(1-c/2)-\frac{c^2q^2}4-c^2r+c^3G(v).
\end{aligned}
$$

于是 $|r-h^2|\le2h^3+h^4+q^2/4<63c^{3/2}$、$q+h^2<10c$，而 $|G(v)-G(w)|\le21h\le63\sqrt c$。第一条误差的系数至多为 $54+81\sqrt c+(9/4)c^{5/2}<63$。必要时同时反射各坐标，便可设 $m=\sum w_i\in\{0,1,2\}$；反射保留可行性与目标值，且 $G(w)=1/16+m^2/16$。松弛量 $q$ 始终保留，并未假定极大点位于单位球面。

**阈值一：切向漂移有非零一阶导数。** 先设 $0<\kappa\le1$，令 $\delta=1-\kappa$、$\lambda=\delta/\sqrt c$。$m=2$ 不可能：$|\sum(v_i-w_i)|\le2h\le3/5$ 会迫使 $\sum v_i\ge7/5>\kappa$。当 $m=1$ 时，取 $t=(1,1,1,1)-w$，则 $t\perp w$、$\|t\|_2^2=3$，且

$$
\delta\le-\sum_i\zeta_i
=\frac{q+h^2}2-t\cdot\zeta
\le5c+\sqrt3h.
$$

故这样的极大点满足 $\lambda\le3\sqrt3+5\sqrt c<6$。又由 $(a-b)_+^2\ge a^2-2ab$，

$$
\frac rc\ge\frac{\lambda^2}3
-\left(63+\frac{10\lambda}3\right)\sqrt c.
$$

代入缺陷式并舍去非正的 $q$ 项，$m=1$ 分支至多为 $H_0+c^3(1/8-\lambda^2/3)+146c^{7/2}$；$m=0$ 分支至多为 $H_0+c^3/16+63c^{7/2}$。此时 $\mathcal A$ 的第三项小于 $1/16$。

下界的平衡项已有精确见证。另一项仅在 $\lambda^2\le3/16$ 时需构造，故 $\lambda<1/2$、$\delta\le1/20$。取

$$
w=\frac{(1,1,1,-1)}2,\qquad t=(1,1,1,1)-w,\qquad
N=(1+\delta^2/3)^{-1/2},\qquad
v=N(w-\delta t/3).
$$

则 $\|v\|_2=1$、$0<\sum v_i=N(1-\delta)\le\kappa$，故可行。并且 $h^2=2(1-N)\le\delta^2/3$、$r\le\delta^2/3+3\delta^3$、$G(v)\ge1/8-13\delta$。因此

$$
\begin{aligned}
J_c(v)&\ge H_0+c^3(1/8-\lambda^2/3)
-(3\lambda^3+13\lambda)c^{7/2}\\
&>H_0+c^3(1/8-\lambda^2/3)-7c^{7/2}.
\end{aligned}
$$

加上前面从代理目标到真实 $S$ 的 $32c^4$ 误差，上界总误差至多 $149.2c^{7/2}$，下界至多 $10.2c^{7/2}$，均小于 $160c^{7/2}$；构造也涵盖 $\lambda=0$ 和渐近平局点。

**阈值二：切向一阶导数消失。** 设 $1\le\kappa\le2$，令 $\delta=2-\kappa$、$\lambda=\delta/c$。$m=0,1$ 的共同上界为 $H_0+c^3/8+63c^{7/2}$。$m=2$ 时，$w=(1,1,1,1)/2$，精确范数恒等式给出

$$
\sum v_i=2-(q+h^2)\le2-\delta,\qquad
h^2\ge\delta-q,\qquad
r\ge\delta-q-63c^{3/2}.
$$

将此代入缺陷式，使用 $q\le3c^2$ 以及 $G(v)\le5/16+63\sqrt c$，再加 $32c^4$，真实 $S$ 相对 $1+H_0+c^3\max\{1/8,5/16-\lambda\}$ 的上误差至多 $126c^{7/2}+35c^4\le129.5c^{7/2}$。

可行的 $m=1$ 等绝对值向量精确给出 $1/8$ 项。只在 $\lambda\le3/16$ 时需要另一见证，此时 $\delta\le3/1600$。令

$$
\begin{aligned}
w&=\frac{(1,1,1,1)}2,& e&=\frac{(1,1,-1,-1)}2,\\
a&=1-\delta/2,& b&=\sqrt{\delta-\delta^2/4},&v&=aw+be.
\end{aligned}
$$

由 $a^2+b^2=1$、$a>b\ge0$，向量在单位球面上，各坐标均正，且 $\sum v_i=2a=\kappa$。直接算得 $r=a^2b^2\le\delta$；对 $v_i^2$ 用詹森不等式，得 $p_6\ge1/16$、$p_3\ge1/2$，故 $G\ge5/16$。于是 $J_c(v)\ge H_0+c^3(5/16-\lambda)$，真实 $S$ 的下误差只有 $32c^4$。

若 $\kappa\ge2$，整个单位球可行，全正等绝对值向量精确给出 $H_0+5c^3/16$。共同邻域估计使任一极大符号型至多高出 $63c^{7/2}$，再加 $32c^4$ 仍小于 $160c^{7/2}$。三段合起来证明了对所有 $\kappa>0$ 的第一个统一界。

**转回精确半径与过渡极限。** 令 $A=\mathcal A(c,\kappa)\in[1/16,5/16]$、$S_{\rm ref}=1+c-c^2/4+Ac^3$、$R_c=1-c+3c^2/4-(3/4+A)c^3$。$S,S_{\rm ref}\in[1,1.02]$，故前面的 $\phi$ 利普希茨界使半径误差至多增加同样的 $160c^{7/2}$。需核对代数余项对连续的 $A$ 也有效：记 $B=3/4+A$，则 $S_{\rm ref}(1+R_c^2)-2$ 的四至九阶系数依次为

$$
\begin{gathered}
-(25/16+2A),\quad 27/16+7A/2,\quad -(69/64+7A/2+A^2),\\
B^2+(3/8+2A)B+9A/16,\quad
-(B^2/4+3AB/2),\quad AB^2.
\end{gathered}
$$

绝对值随 $A\ge0$ 增加，所以前面的六个系数界对整个区间成立。同一有理化给出 $|\phi(S_{\rm ref})-R_c|<2c^4$，总误差小于 $160.2c^{7/2}<170c^{7/2}$。

对固定 $\lambda\ge0$，令 $c\downarrow0$，有

$$
\begin{aligned}
\kappa=1-\lambda\sqrt c:
&\quad\mathcal A(c,\kappa)=\max\{1/16,1/8-\lambda^2/3\},\\
\kappa=2-\lambda c:
&\quad\mathcal A(c,\kappa)=\max\{1/8,5/16-\lambda\}
\end{aligned}
$$

在充分小的 $c$ 时精确成立，对有界 $\lambda$ 区间可一致选择。除以 $c^3$ 后余项至多 $170\sqrt c\to0$；两个极限三次系数的竞争点分别为 $\lambda_1=\sqrt3/4$、$\lambda_2=3/16$。这只是主导渐近系数的交叉，不定位有限 $c$ 的精确切换点，也不在平局处指定优化符号型。

几何原因在于 $m=1$ 型的漂移切向梯度平方范数为 $3$，缺额 $\delta$ 的最低四次缺陷代价为 $\delta^2/3$；$m=2$ 型的一阶切向导数为零，其缺额为 $q+h^2$，主导代价为 $\delta$。将乘以 $c^2$ 的代价与 $c^3$ 的符号型收益平衡，便分别产生 $\delta\asymp\sqrt c$、$\delta\asymp c$，而不是同一个尺度。

量纲形式的两个层为 $\alpha=\sqrt{C_0}-\lambda C_0y$、$\alpha=2\sqrt{C_0}-\lambda C_0^{3/2}y^2$；这是所给预算的一族，每次实验仍使用其固定原始预算。半径余项小于 $170C_0^{7/2}y^8$。固定 $C_0,\alpha$ 而令 $y\to0$ 时，$\kappa$ 不动，恢复前面的固定比值展开，并不穿过过渡层。

### 交叉附近的下一阶竞争 {#sec-appm-quintic-refined-crossovers}

主导系数平局时，切向方向的非对称性开始影响可保证的获取半径。简记 $S(c,\kappa)=S_{c,\kappa\sqrt c}(1)$，并定义

$$
\mathcal B_1(\lambda)=-\frac{\lambda^3}{9}-\frac{3\lambda}{8},\qquad
\mathcal B_2(\lambda)=\frac{2\lambda^{3/2}}{\sqrt3}.
$$

对每个紧区间 $I=[\lambda_-,\lambda_+]\subset(0,\infty)$，存在 $c_I,C_I>0$，使所有 $\lambda\in I$、$0<c<c_I$ 同时满足

$$
\begin{aligned}
S(c,1-\lambda\sqrt c)
&=1+H_0+c^3\max\left\{\frac1{16},
\frac18-\frac{\lambda^2}3+\sqrt c\,\mathcal B_1(\lambda)\right\}+R_1,\\
S(c,2-\lambda c)
&=1+H_0+c^3\max\left\{\frac18,
\frac5{16}-\lambda+\sqrt c\,\mathcal B_2(\lambda)\right\}+R_2,\\
|R_1|,|R_2|&\le C_Ic^4.
\end{aligned}
$$

可缩小 $c_I$ 使两个漂移比均为正。这里的常数一致但未求出数值；本结果不替代前面的显式 $170c^{7/2}$ 半径界，也不替代原适用域上更精确的 $480c^4$ 界。

**先证明代理极值耗尽范数预算。** 在单位球上，令 $a_2=(v_i^2)_{i=1}^4$。直接微分给出

$$
\begin{aligned}
\nabla^2J_c(v)
&=2c\,\mathrm{Id}-12c^2\operatorname{diag}(v_i^2)\\
&\quad+c^3\left[30\operatorname{diag}(v_i^4)
+18a_2a_2^{\mathsf T}+12p_3\operatorname{diag}(v_i)\right]\\
&\ge(2c-12c^2-12c^3)\,\mathrm{Id}>0.
\end{aligned}
$$

这里 $|v_i|\le1$、$|p_3|\le1$，方括号内前两项半正定。若极大点有 $s<1$，取非零零和方向 $e$；充分短的弦 $v\pm te$ 仍在单位球中，且漂移和完全不变，所以两端均可行。严格凸性使中点值小于两端值的平均，与极大性矛盾。因此每个全局代理极大点都满足 $s=1$。这一步只证明 $J_c$ 的结论；本渐近比较用已证的 $32c^4$ 误差联系实际有理读数，后文再直接证明实际极大点的范数饱和。

于是 $q=0$、$r=p_4-1/4\le2c$，且 $\|v-w\|_2\le2\sqrt{2c}$。故当 $c\to0$ 时，每个全局代理极大点均落在某个等绝对值符号顶点的任意小固定邻域内。反射与置换将全部情形归为 $m=\sum w_i=0,1,2$，没有遗漏其他符号型。

**球面图与共同余项。** 在每个顶点附近用切向坐标

$$
\begin{aligned}
v(z)&=\sqrt{1-\|z\|_2^2}\,w+z,&z\cdot w&=0,\\
F_c(z)&=-p_4(v(z))+cG(v(z)),&J_c(v(z))&=c+c^2F_c(z),\\
g_m(z)&=\sum_i v_i(z)=m\sqrt{1-\|z\|_2^2}+t_m\cdot z,
&t_m&=(1,1,1,1)-mw.
\end{aligned}
$$

在一个固定小切向球中，泰勒展开为

$$
\begin{aligned}
p_4(v(z))&=\frac14+\|z\|_2^2
+2\sum_i\operatorname{sign}(w_i)z_i^3+O(\|z\|_2^4),\\
G(w)&=\frac1{16}+\frac{m^2}{16},&
\nabla_zG(0)&=\frac{3m}{8}t_m,\\
\nabla_z^2F_0(0)&=-2\,\mathrm{Id}.
\end{aligned}
$$

这些函数在图中解析。有限多个顶点、导数连续性及较小闭球的紧性，保证可统一选择图半径与充分小的 $c$，使 $\nabla^2F_c\le-\mathrm{Id}$，并使下文的所有泰勒余项在这些图中一致有界。这也说明所用局部非退化性来自直接计算。

对 $m=0$，$\nabla F_c(0)=0$ 精确成立。两个漂移族中，该图在 $c$ 充分小时均无活跃漂移约束，严格凹性给出精确局部极值 $H_0+c^3/16$。在靠近阈值二的漂移族中，$m=1$ 图同样无活跃约束。其极大点满足 $\nabla F_c(z)=0$，由 $\nabla F_c(0)=O(c)$ 与负 Hessian 界得 $\|z\|_2=O(c)$，故该分支极值为 $H_0+c^3/8+O(c^4)$；顶点本身给出无误差的下界。此时 $m=0$ 分支低一个固定的 $c^3/16$，不能参与最大值竞争。

**第一层的精确约束极大点。** 令 $\delta=\lambda\sqrt c$、$\kappa=1-\delta$。全局邻域结论排除 $m=2$。对 $w=(1,1,1,-1)/2$，取

$$
\begin{aligned}
D&=\sqrt{\frac{4-\kappa^2}{3}},&
A&=\frac{\kappa+D}{4},&B&=\frac{3D-\kappa}{4},\\
v_\delta&=(A,A,A,-B),&3A^2+B^2&=1,&3A-B&=\kappa.
\end{aligned}
$$

当 $c$ 充分小时 $A,B>0$，其图坐标满足 $z_\delta=-(\delta/3)t_1+O(\delta^2)$。不能仅凭对称性就宣称极大；还需验证乘子符号与充分条件。前三个坐标的置换固定此点及两个图函数，在切空间中的共同不动子空间是 $t_1$ 张成的一维直线。因此两个梯度共线，且 $\nabla g_1\ne0$，存在乘子

$$
\nabla F_c(z_\delta)=\tau\nabla g_1(z_\delta),\qquad
\tau=\frac{2\delta}{3}+O(\delta^2+c)>0.
$$

由 $\lambda$ 在正紧区间内，最后的不等式一致成立。它来自 $\nabla F_0(z)=-2z+O(\|z\|_2^2)$、$\nabla F_c-\nabla F_0=O(c)$、$\nabla g_1=t_1+O(\|z\|_2)$。拉格朗日函数 $F_c-\tau g_1$ 在该点梯度为零；因 $\nabla^2g_1$ 有界且 $\tau\to0$，它在共同图球上的 Hessian 仍一致负定。沿图球内线段作带积分余项的泰勒展开，可得某个固定 $\eta_0>0$ 使

$$
F_c(z)\le F_c(z_\delta)+\tau(g_1(z)-\kappa)
-\eta_0\|z-z_\delta\|_2^2.
$$

每个可行点满足 $g_1(z)\le\kappa$，故 $v_\delta$ 是该图唯一极大点。这里用的是包含图球的凸性，不是假定约束可行集凸。

对上述精确向量展开得

$$
\begin{aligned}
A&=\frac12-\frac\delta6-\frac{\delta^2}{18}
+\frac{\delta^3}{54}+O(\delta^4),\\
B&=\frac12+\frac\delta2-\frac{\delta^2}{6}
+\frac{\delta^3}{18}+O(\delta^4),\\
p_4(v_\delta)&=\frac14+\frac{\delta^2}{3}
+\frac{\delta^3}{9}+O(\delta^4),\\
G(v_\delta)&=\frac18-\frac{3\delta}{8}+O(\delta^2).
\end{aligned}
$$

代入 $J_c$ 就得到 $H_0+c^3(1/8-\lambda^2/3)+c^{7/2}\mathcal B_1(\lambda)+O_I(c^4)$。与精确平衡分支取最大值，再加已证 $32c^4$ 的实际读数误差，证明第一个比较式。解析余项对 $\lambda\in I$ 一致。

**第二层由尖锐三次矩选择方向。** 令 $\delta=\lambda c$、$\kappa=2-\delta$。只剩 $m=1$ 分支与全正 $m=2$ 图竞争。对 $w=(1,1,1,1)/2$ 有 $t_2=0$，故漂移条件等价于

$$
g_2(z)=2\sqrt{1-\|z\|_2^2}\le2-\delta,
\qquad \|z\|_2\ge\rho:=\sqrt{\delta-\delta^2/4}.
$$

同时 $\nabla F_c(0)=0$。负 Hessian 界给出每个单位切向量 $e$、每个正图半径 $r_0$ 上

$$
\frac{d}{dr_0}F_c(r_0e)
=\int_0^{r_0}e^{\mathsf T}\nabla^2F_c(te)e\,dt<0.
$$

故该图极大点必须有 $\|z\|_2=\rho$，活跃漂移约束是推论。记 $a=1-\delta/2$，写 $v=aw+\rho e$，其中 $\sum e_i=0$、$\|e\|_2=1$。精确展开及 $G$ 的一阶切向导数为零给出

$$
\begin{aligned}
p_4(v)-\frac14
&=\rho^2+2a\rho^3p_3(e)
+\rho^4\left(p_4(e)-\frac54\right),\\
G(v)&=\frac5{16}+O(\delta),\\
J_c(v)&=H_0+c^3(5/16-\lambda)
-2c^{7/2}\lambda^{3/2}p_3(e)+O_I(c^4).
\end{aligned}
$$

余项对整个单位切向球面一致。尖锐的三次矩界可直接证明：每个这样的 $e$ 唯一写为

$$
e=\frac{(x+y+z,\ x-y-z,\ -x+y-z,\ -x-y+z)}2,
\qquad x^2+y^2+z^2=1,\qquad p_3(e)=3xyz.
$$

对 $x^2,y^2,z^2$ 用算术几何均值不等式得 $|p_3(e)|\le1/\sqrt3$，且

$$
e_* =\frac{(-3,1,1,1)}{\sqrt{12}},\qquad
p_3(e_*)=-\frac1{\sqrt3}
$$

达到下端。因此整个方向族有匹配的上、下界，所求修正为 $\mathcal B_2(\lambda)$。前面用于粗界的对称方向 $(1,1,-1,-1)/2$ 的三次矩为零，会漏掉这一正修正。当 $c$ 充分小时 $aw+\rho e_*$ 的坐标仍全正；它是紧化见证，物理逼近仍沿用严格预算的稠密性。与 $m=1$ 极值取最大值，再用 $32c^4$ 实际读数误差，即证第二个比较式。

**更细的交叉窗口与精确半径。** 对每个有限 $M\ge0$，允许 $|\mu|\le M$，定义

$$
\begin{aligned}
\kappa_1(c,\mu)&=1-\frac{\sqrt3}{4}\sqrt c-\mu c,&
\mathcal P_1(\mu)&=\max\left\{0,-\frac{\sqrt3}{6}
\left(\mu+\frac{19}{32}\right)\right\},\\
\kappa_2(c,\mu)&=2-\frac3{16}c-\mu c^{3/2},&
\mathcal P_2(\mu)&=\max\left\{0,\frac3{32}-\mu\right\}.
\end{aligned}
$$

当 $c\downarrow0$ 时一致有

$$
\begin{aligned}
S(c,\kappa_1)&=1+H_0+\frac{c^3}{16}
+c^{7/2}\mathcal P_1(\mu)+O_M(c^4),\\
S(c,\kappa_2)&=1+H_0+\frac{c^3}{8}
+c^{7/2}\mathcal P_2(\mu)+O_M(c^4),\\
\beta(c,\kappa_1\sqrt c)&=1-c+\frac34c^2-\frac{13}{16}c^3
-c^{7/2}\mathcal P_1(\mu)+O_M(c^4),\\
\beta(c,\kappa_2\sqrt c)&=1-c+\frac34c^2-\frac78c^3
-c^{7/2}\mathcal P_2(\mu)+O_M(c^4).
\end{aligned}
$$

这里 $O_M(c^4)$ 表示存在只依赖 $M$ 的有限常数与正截断，使整个所给区间内绝对误差受该常数乘 $c^4$ 控制，包括随 $c$ 变化的有界 $\mu$。为证前两式，分别在外层式中代入 $\lambda=\sqrt3/4+\mu\sqrt c$ 与 $\lambda=3/16+\mu\sqrt c$。直接计算

$$
-\frac{2(\sqrt3/4)}3\mu+\mathcal B_1(\sqrt3/4)
=-\frac{\sqrt3}{6}\left(\mu+\frac{19}{32}\right),
\qquad \mathcal B_2(3/16)=\frac3{32}.
$$

泰勒展开的系数误差为 $O_M(c)$，最大值函数对两输入的最大范数为 $1$-利普希茨，所以取最大值仍保留 $O_M(c^4)$ 的值误差，平局处也成立。最后 $\phi(S)=\sqrt{2/S-1}$ 在 $1$ 附近解析且 $\phi'(1)=-1$。若 $A_0$ 为 $1/16$ 或 $1/8$，则

$$
\begin{aligned}
S&=1+c-c^2/4+A_0c^3+Pc^{7/2}+O_M(c^4)\\
\Longrightarrow\quad
\phi(S)&=1-c+3c^2/4-(3/4+A_0)c^3-Pc^{7/2}+O_M(c^4).
\end{aligned}
$$

这证明两个半径式，新的分数阶项前没有另一个未知因子。

精细渐近分支的平局值因此为 $\mu=-19/32$ 与 $\mu=3/32$；外层参数中的相应渐近平局为 $\lambda=\sqrt3/4-(19/32)\sqrt c$、$\lambda=3/16+(3/32)\sqrt c$。这些展开本身只比较到已算出的阶数，不定位有限 $c$ 的唯一精确切换点，也不分类平局处实际有理读数的优化源。$O(c^4)$ 的值余项尚不能判定下一层 $O(c)$ 的外层参数位移。与平局保持固定正 $\mu$ 距离时，充分小 $c$ 下精细分支差的符号已确定；在平局处，上述最大值公式仍然有效。

### 第一层的唯一精确切换与半径平台 {#sec-appm-quintic-exact-first-switch}

第一层还能从实际读数直接消去渐近平局的不确定性。先完整证明这个窗口的精确判定，再处理第二层的自由极值分支。固定

$$
\varepsilon=\sqrt c,\qquad \lambda_0=\frac{\sqrt3}{4},\qquad
I_1=[\lambda_0/2,3\lambda_0/2],\qquad
\kappa=1-\lambda\sqrt c,\quad\lambda\in I_1.
$$

对所有充分小的 $c>0$，存在 $I_1$ 中唯一精确切换 $\lambda_*(\varepsilon)$；它在零附近实解析，且

$$
\begin{aligned}
\lambda_*(\varepsilon)&=\frac{\sqrt3}{4}
-\frac{19}{32}\varepsilon+O(\varepsilon^2),\\
\kappa_*(c)&=1-\frac{\sqrt3}{4}\sqrt c
+\frac{19}{32}c+O(c^{3/2}).
\end{aligned}
$$

记 $w_0=(1,1,-1,-1)/2$，沿用第一层的精确向量 $v_\delta=(A,A,A,-B)$，其中 $\delta=1-\kappa$。以 $E_1(c,\kappa)$ 表示该向量在下文唯一局部位置极大点的实际读数，令 $E_0(c)=S_0=1+4c/(4+c)$。则精确地

$$
S(c,\kappa)=\max\{E_0(c),E_1(c,\kappa)\}.
$$

当 $\lambda<\lambda_*$ 时，$E_1>E_0$，全部紧化优化向量是 $v_\delta$ 的置换与共同符号反射；当 $\lambda>\lambda_*$ 时，$E_0>E_1$，全部优化向量是 $w_0$ 的置换；在等号处恰有这两族。每个优化向量都有唯一极大位置，平衡向量的位置为零，共同反射使另一族的位置反号。这里不要求失利分支的局部位置也是其固定向量的全局位置极大点。精确半径满足

$$
\begin{aligned}
\beta(c,\kappa\sqrt c)&=\sqrt{\frac{4-3c}{4+5c}}
&& (\lambda\ge\lambda_*),\\
\beta(c,\kappa\sqrt c)&<\sqrt{\frac{4-3c}{4+5c}}
&& (\lambda<\lambda_*).
\end{aligned}
$$

小预算截断与余项常数在此只证明存在，未给出数值；原先显式 $170c^{7/2}$ 和 $480c^4$ 界仍在各自适用域内使用。

**实际目标也耗尽范数预算。** 前面的配方已证明每个源与位置的联合全局极大点满足 $|x|<6c^{3/2}$；它不是对每个固定向量的位置极值的断言。令 $x=c^{3/2}\xi$，实际有理目标写成

$$
\begin{aligned}
R(c,\xi,v)&=\frac1{1+c^3\xi^2}
+\sum_i\frac{cv_i^2}{1+cv_i^2-2c^2\xi v_i+c^4\xi^2v_i^2},\\
I_{\sqrt c v}(x)&=R(c,\xi,v),\qquad
\|v\|_2\le1,\quad |\xi|\le6.
\end{aligned}
$$

各分母在 $c=0$ 都等于一，因此 $R$ 在这个紧集附近解析。实际源分母也直接为正。对单坐标项，置 $a_0=-2c^2\xi$、$b_0=c+c^4\xi^2$，则

$$
\frac{d^2}{dv_i^2}\frac{cv_i^2}{1+a_0v_i+b_0v_i^2}
=\frac{2c(1-3b_0v_i^2-a_0b_0v_i^3)}
{(1+a_0v_i+b_0v_i^2)^3}.
$$

当 $0<c\le1/100$ 时，$|a_0|\le1/500$、$0\le b_0\le11/1000$，分母的底至少为 $499/500$，分子括号至少为 $1-33/1000-11/500000>24/25$。因此关于 $v$ 的对角 Hessian 正定，且一致有 $\nabla_v^2R=2c\,\mathrm{Id}+O(c^2)$。若联合极大点有 $\|v\|_2<1$，保持其 $\xi$，沿非零零和方向取充分短的双向弦。范数与漂移均可行，而严格凸性与极大性矛盾。故每个实际联合极大点也有 $\|v\|_2=1$。

**唯一解析的位置消元。** $H=\partial_\xi R/(2c^3)$ 有可去的解析延拓，精确表达式为

$$
\begin{aligned}
H(c,\xi,v)&=-\frac{\xi}{(1+c^3\xi^2)^2}
+\sum_i\frac{v_i^3(1-c^2\xi v_i)}
{(1+cv_i^2-2c^2\xi v_i+c^4\xi^2v_i^2)^2},\\
H(0,\xi,v)&=p_3(v)-\xi,\qquad \partial_\xi H(0,\xi,v)=-1.
\end{aligned}
$$

单位球上 $|p_3|\le1$，所以紧性与一致连续性保证：$|c|$ 充分小时，$H_\xi<-1/2$，且 $H$ 在 $\xi=-6,6$ 处分别为正、负。介值定理与严格递减性给出唯一根 $\xi(c,v)$，解析隐函数定理使其在 $\{0\}$ 乘单位球的邻域解析；局部解因唯一性相接。它对置换不变，对共同反射为奇，且一致有 $\xi(c,v)=p_3(v)+O(c)$。因为 $R_{\xi\xi}=2c^3H_\xi<0$，该根是局部区间内唯一极大位置。每个联合极大点必须使用这个根。

令 $E(c,v)=R(c,\xi(c,v),v)$。解析除法与代入给出

$$
\begin{aligned}
R&=1+cp_2-c^2p_4+c^3(p_6+2\xi p_3-\xi^2)+O(c^4),\\
E&=1+cp_2-c^2p_4+c^3G(v)+O(c^4).
\end{aligned}
$$

余项对任意固定有限阶导数也一致，因为在略大的紧邻域内分母不为零。球面上将联合极大值与 $E(c,w_0)=E_0$ 比较，利用 $G$ 有界，得 $p_4-1/4=O(c)$。恒等式

$$
p_4-\frac14=\sum_i(v_i^2-1/4)^2,\qquad
\|v-w\|_2\le2\sqrt{p_4-1/4},\quad
w_i=\operatorname{sign}(v_i)/2
$$

于是将每个实际极大点覆盖到等绝对值顶点的任意小共同邻域；$c$ 足够小时坐标均非零。$\kappa\to1$ 对 $\lambda\in I_1$ 一致，排除全同号顶点，只剩平衡与 $3{:}1$、$1{:}3$ 型。故这里的全局覆盖针对实际目标成立。

**精确局部分支与充分极大条件。** 在这些球面图中定义新的实际约化函数

$$
\widetilde F_c(z)=\frac{E(c,v(z))-1-c}{c^2}
=-p_4(v(z))+cG(v(z))+O(c^2).
$$

它在 $c=0$ 的奇点可去，联合解析，且 $\nabla_z^2\widetilde F_0(0)=-2\,\mathrm{Id}$。可统一选取小凸图球与小预算范围，使其中 $\nabla^2\widetilde F_c\le-\mathrm{Id}$。在 $w_0$，$H(c,0,w_0)=0$ 精确成立，因正负立方项的分母相同。此处 $R_v$ 的第 $i$ 个分量为 $2cv_i/(1+cv_i^2)^2$，与 $w_0$ 平行；由 $R_\xi=0$，包络恒等式给出 $E_v=R_v$。因此平衡图的切向梯度恰为零。其漂移约束不活跃，严格凹性证明唯一局部极大点就是 $w_0$，值为 $E_0$。

在正和 $3{:}1$ 图中，仍取 $w=(1,1,1,-1)/2$、$t=(1,1,1,1)-w$，并记 $g(z)=\sum_i v_i(z)=\sqrt{1-\|z\|_2^2}+t\cdot z$。前面的精确 $v_\delta$ 满足 $g(z_\delta)=\kappa$。前三坐标置换的不动切向空间仍是 $t$ 张成的直线，所以对实际函数同样有

$$
\begin{aligned}
\nabla\widetilde F_c(z_\delta)&=\tau(c,\delta)\nabla g(z_\delta),\\
\tau(c,\delta)&=2\delta/3+O(\delta^2+c)>0.
\end{aligned}
$$

这由 $z_\delta=-(\delta/3)t+O(\delta^2)$、$\nabla\widetilde F_c(z)=-2z+O(\|z\|_2^2+c)$、$\nabla g=t+O(\|z\|_2)$ 得到；$I_1$ 的正下端保证乘子正性一致成立。因 $\tau\to0$，拉格朗日函数 $\widetilde F_c-\tau g$ 的 Hessian 在整个共同图球中仍一致负定。故沿线段的积分泰勒公式给出固定 $\eta_1>0$，使

$$
\widetilde F_c(z)\le\widetilde F_c(z_\delta)
+\tau(g(z)-\kappa)-\eta_1\|z-z_\delta\|_2^2.
$$

可行点有 $g(z)\le\kappa$，另一侧漂移界在该图不活跃。因此 $v_\delta$ 是实际约化目标在图内唯一约束极大点；不需假定可行集凸。置换与反射处理其余图。再结合实际全局覆盖和区间外读数严格低于 $E_0$，便证明精确两分支公式及全部优化向量和位置的分类。

**精确单调性把渐近平局变成唯一切换。** 沿 $v_\delta$ 分支对 $\kappa$ 求导，由 $g(z_\kappa)=\kappa$ 与实际乘子恒等式得到无误差的包络导数

$$
\partial_\kappa E_1(c,\kappa)=c^2\tau(c,1-\kappa)>0.
$$

所以对每个充分小 $c>0$，$E_1-E_0$ 在整个 $I_1$ 上随 $\lambda$ 严格递减。置 $c=\varepsilon^2$、$\delta=\varepsilon\lambda$，利用前面已算出的 $p_4(v_\delta)$ 与 $G(v_\delta)$ 展开，得到

$$
\begin{aligned}
Q(\varepsilon,\lambda)
&=\frac{E_1(\varepsilon^2,1-\varepsilon\lambda)-E_0(\varepsilon^2)}
{\varepsilon^6}\\
&=\frac1{16}-\frac{\lambda^2}{3}
+\varepsilon\left(-\frac{\lambda^3}{9}-\frac{3\lambda}{8}\right)
+O(\varepsilon^2).
\end{aligned}
$$

分子联合解析，其关于 $\varepsilon$ 的低于六阶系数对 $\lambda$ 恒为零，因此商在零处有联合解析延拓；余项及导数在 $I_1$ 上一致。$Q(0,\lambda)$ 在两端异号，在 $\lambda_0$ 有唯一零点，且 $Q_\lambda(0,\lambda_0)=-\sqrt3/6\ne0$。解析隐函数定理给出局部解析根；端点符号与精确严格单调性证明它是整个窗口唯一的根。对正 $\varepsilon$ 也有精确式 $Q_\lambda=-\tau/\varepsilon<0$。在零处微分得到

$$
\lambda_*'(0)=
\frac{-\lambda_0^3/9-3\lambda_0/8}{2\lambda_0/3}
=-\frac{19}{32}.
$$

这就证明所述切换展开与精确分支判定。由 $\beta=\sqrt{2/S-1}$ 得到平衡平台公式。半径在切换处连续，但有精确折角：非平衡侧对 $\lambda$ 的导数为 $\varepsilon c^2\tau/(S^2\beta)>0$，平衡侧为零；切换处前者是 $(\sqrt3/6)c^3+O(c^{7/2})$，不声称半径跨切换解析。

优化向量有重复坐标，不能直接当作其余根简单的物理五次源。先收缩它们以获得范数与严格漂移余量，再取更小的泛型实扰动，使四个坐标非零互异；源 $z\prod_i(1-\sqrt c\,v_i z/y)$ 才是物理精确五次源。仍有尾和至多 $c<1/4$，原始初始读数至多 $1+2\sqrt c\le2+c=K$，剥离读数至多 $1+c<K$。因此稠密性把紧化极大值转成物理源的上确界，不声称物理达到极值；二重类下确界及其不可达到性不变。第一切换的精确判定与临界半径的端点三分法相容；第二层还需下述独立的局部优化。

### 第二层的唯一精确切换与移动极值平台 {#sec-appm-quintic-exact-second-switch}

第二层中，$3{:}1$ 分支的漂移约束不活跃，其最优向量不再固定在等绝对值顶点。必须先计算这条移动分支，才能确定精确切换的下一系数。仍取 $\varepsilon=\sqrt c$，这次固定

$$
I_2=[3/32,9/32],\qquad \kappa=2-\lambda c,\quad\lambda\in I_2.
$$

对所有充分小的 $c>0$，存在 $I_2$ 中唯一精确切换 $\lambda_2(\varepsilon)$，在零附近实解析，且

$$
\begin{aligned}
\lambda_2(\varepsilon)&=\frac3{16}+\frac3{32}\varepsilon
+\frac{93}{1024}\varepsilon^2+O(\varepsilon^3),\\
\kappa_2(c)&=2-\frac3{16}c-\frac3{32}c^{3/2}
-\frac{93}{1024}c^2+O(c^{5/2}).
\end{aligned}
$$

沿用实际位置消元后的 $E(c,v)$。存在 $w_1=(1,1,1,-1)/2$ 附近唯一的自由极大向量 $v_f(c)$；它关于 $c$ 实解析、范数为一、前三坐标相等，且 $v_f(0)=w_1$。置

$$
\begin{aligned}
E_f(c)&=E(c,v_f(c)),&w_2&=(1,1,1,1)/2,\\
a&=\kappa/2,&\rho&=\sqrt{1-\kappa^2/4},\\
v_+(\kappa)&=aw_2+\rho e_*,&E_+(c,\kappa)&=E(c,v_+(\kappa)).
\end{aligned}
$$

其中 $e_*=(-3,1,1,1)/\sqrt{12}$。在整个第二窗口，精确地

$$
S(c,\kappa)=\max\{E_f(c),E_+(c,\kappa)\}.
$$

$\lambda<\lambda_2$ 时全部紧化优化向量是 $v_+(\kappa)$ 的置换与共同反射；$\lambda>\lambda_2$ 时是 $v_f(c)$ 的置换与共同反射；等号处恰有这两族。每个优化向量仍有唯一极大位置，共同反射使位置反号。因此

$$
\begin{aligned}
\beta(c,\kappa\sqrt c)&=\beta_f(c):=\sqrt{2/E_f(c)-1}
&& (\lambda\ge\lambda_2),\\
\beta(c,\kappa\sqrt c)&<\beta_f(c)&& (\lambda<\lambda_2).
\end{aligned}
$$

这是关于漂移参数的平台，其值由移动的自由优化向量给出，不是第一层的平衡闭根式。截断与新余项常数只证明存在，未给数值；结论限于所给第二窗口与充分小的正预算。

**实际读数的四阶项与自由分支。** 前面关于实际范数饱和、唯一解析位置消元和等绝对值图覆盖的证明在排除符号类型之前都不依赖特定漂移窗口。故本窗口也适用，但现在必须保留全部平衡、$3{:}1$ 及全同号图。对已定义的 $R$ 再做一阶解析除法：

$$
\begin{aligned}
R&=1+cp_2-c^2p_4+c^3(p_6+2\xi p_3-\xi^2)
+c^4(-p_8-4\xi p_5)+O(c^5),\\
E&=1+cp_2-c^2p_4+c^3G+c^4W+O(c^5),\\
G&=p_6+p_3^2,\qquad W=-p_8-4p_3p_5.
\end{aligned}
$$

因 $\xi=p_3+O(c)$ 且 $2\xi p_3-\xi^2=p_3^2-(\xi-p_3)^2$，位置修正到 $c^5$ 阶才影响优化值，四阶项没有遗漏。上述余项对任意固定有限阶导数一致。只在范数一的球面图中，记实际约化函数

$$
F(c,z)=\widetilde F_c(z)
=-p_4(v(z))+cG(v(z))+c^2W(v(z))+O(c^3).
$$

它在 $c=0$ 的奇点可去，图原点处 Hessian 为 $-2\,\mathrm{Id}$；统一缩小凸图球与预算后，整个图内 $\nabla_z^2F\le-\mathrm{Id}$。全局定位把所有极大点放进更小的图球。

在 $w_1$ 处令 $t=(1,1,1,1)-w_1$，则 $t\perp w_1$、$\|t\|_2^2=3$，且

$$
\nabla_zG(w_1)=3t/8,\qquad W(w_1)=-5/64,\qquad
\nabla_zF(c,0)=3ct/8+O(c^2).
$$

解析隐函数定理与严格凹性给出图内唯一解析驻点 $z_f(c)$，也是唯一极大点。前三坐标的置换不变性与唯一性使它位于 $t$ 张成的直线上。具体地

$$
\begin{aligned}
z_f(c)&=3ct/16+O(c^2),\\
v_f(c)&=\sqrt{1-\|z_f(c)\|_2^2}\,w_1+z_f(c),\\
\sum_i v_f(c)_i&=1+9c/16+O(c^2).
\end{aligned}
$$

该图的漂移和接近一，$\kappa\to2$，所以漂移约束在整个小图内不活跃，且对 $\lambda\in I_2$ 一致。优化位移给 $F$ 的 $c^2$ 系数增加 $\|\nabla G(w_1)\|_2^2/4=27/256$，因此

$$
\begin{aligned}
E_f(c)&=1+c-\frac{c^2}4+\frac{c^3}8
+\left(-\frac5{64}+\frac{27}{256}\right)c^4+O(c^5)\\
&=1+c-\frac{c^2}4+\frac{c^3}8+\frac7{256}c^4+O(c^5).
\end{aligned}
$$

固定 $w_1$ 会错失 $27c^4/256$，改变切换系数。平衡图仍由 $w_0$ 唯一优化，值为 $E_0=1+c-c^2/4+c^3/16+O(c^4)$；它比 $E_f$ 低 $c^3/16+O(c^4)$，故不能成为本窗口的全局极大值。

**全正图先选半径，再精确选方向。** 在 $w_2$ 图中，切空间为 $V=\{z:\sum z_i=0\}$，漂移和恰是 $2\sqrt{1-\|z\|_2^2}$。图内坐标全正，可行条件正是 $\|z\|_2\ge\rho$。$F$ 对全部四坐标置换不变，而 $V$ 无非零不动向量，故对每个小 $c$ 都精确有 $\nabla_zF(c,0)=0$。对单位 $e\in V$ 及小的 $r>0$，

$$
\partial_rF(c,re)
=\int_0^r e^{\mathsf T}\nabla_z^2F(c,se)e\,ds\le-r<0.
$$

因此每个全正图极大点必须有 $r=\rho$。这从实际目标证明漂移饱和，不依赖渐近值余项。

置换不变性还迫使 $\nabla_z^2F(c,0)=h(c)\,\mathrm{Id}$：与全部坐标置换交换的对称矩阵具有相同对角元和相同非对角元，在零和空间上即为标量。减去这个完整的、依赖 $c$ 的二次项，定义

$$
L(c,r,e)=\frac{F(c,re)-F(c,0)-h(c)r^2/2}{r^3}.
$$

对 $r$ 的解析泰勒展开使其在 $r=0$ 联合解析延拓，且角向二阶导数一致有界。由前述精确 $p_4$ 恒等式，

$$
L(c,r,e)=-2p_3(e)+O(c+|r|)
$$

在整个单位切向球面上以角向 $C^2$ 范数成立。只减去 $c=0$ 的二次项会留下可能奇异的 $O(c/r)$，不能用于这个结论。

前面的 Hadamard 坐标与 AM--GM 还给出全部等号情形：$p_3(e)=-1/\sqrt3$ 当且仅当 $|x|=|y|=|z|=1/\sqrt3$ 且 $xyz<0$，恰是 $e_*$ 的四个置换。这四点是 $-2p_3$ 的非退化极大点。在 $e_*$ 处，球面切向量满足 $u_1=0$、$u_2+u_3+u_4=0$；乘子式 $\nabla p_3=A\mathbf1+Be_*$ 中 $B=-\sqrt3$，所以 $p_3$ 的约束 Hessian 是 $\operatorname{diag}(6e_*)-B\,\mathrm{Id}$，在该切空间上等于 $2\sqrt3\,\mathrm{Id}$。因此 $-2p_3$ 的角向 Hessian 为 $-4\sqrt3\,\mathrm{Id}$。

对每个小 $c,r$，$e_*$ 仍是 $L$ 的精确驻点：其末三坐标的置换稳定子在上述角向切空间没有非零不动向量，不变函数的梯度只能为零。角向 $C^2$ 收敛使四个小球面图中的 Hessian 保持负定，故每图唯一极大点恰为相应的 $e_*$ 置换。紧球面去掉这些图后的补集与 $-2p_3$ 的最大值有固定正间隙；一致收敛把所有角向极大点都放进这四图。因此对每个充分小的正 $c,r$，这四个方向是完整的精确极大点集合。取 $r=\rho=O(\sqrt c)$，全正分支的全部极大向量正是 $v_+(\kappa)$ 的置换；全负图由共同反射得到。结合自由分支、平衡分支的严格差距及全局图覆盖，便得所述精确两分支公式与完整优化分类。

**实际单调切换及其下一系数。** 因 $\rho_\kappa=-\kappa/(4\rho)<0$，沿精确全正分支有

$$
\partial_\kappa E_+(c,\kappa)
=-\frac{c^2\kappa}{4\rho}\,\partial_rF(c,\rho e_*)>0.
$$

$E_f$ 与 $\lambda$ 无关，$\kappa=2-\lambda c$，所以 $E_+-E_f$ 对 $\lambda$ 精确严格递减。为证交点存在并求系数，置

$$
c=\varepsilon^2,\qquad a=1-\lambda\varepsilon^2/2,\qquad
\rho=\varepsilon\sqrt{\lambda-\lambda^2\varepsilon^2/4}.
$$

这些式子在 $I_2$ 附近有带符号 $\varepsilon$ 的联合实解析延拓，故实际 $E_+$ 联合解析，$E_f(\varepsilon^2)$ 解析且为偶函数。在 $e_*$ 处 $p_4=7/12$，由精确球面恒等式及直接展开，

$$
\begin{aligned}
p_4(v_+)-1/4&=\rho^2-2a\rho^3/\sqrt3-2\rho^4/3,\\
p_3(v_+)&=1/2+3\rho^2/4+O(\rho^3),\\
p_6(v_+)&=1/16+3\rho^2/4+O(\rho^3),\\
G(v_+)&=5/16+3\rho^2/2+O(\rho^3),\qquad W(w_2)=-17/64.
\end{aligned}
$$

代入实际四阶展开，在 $I_2$ 上连同导数一致得到

$$
\begin{aligned}
E_+&=1+c-c^2/4+c^3(5/16-\lambda)
+c^{7/2}B(\lambda)+c^4A(\lambda)+O(c^{9/2}),\\
B(\lambda)&=2\lambda^{3/2}/\sqrt3,\\
A(\lambda)&=11\lambda^2/12+3\lambda/2-17/64.
\end{aligned}
$$

这里 $11\lambda^2/12$ 同时含有 $\rho^2$ 修正的 $\lambda^2/4$ 与方向四次项的 $2\lambda^2/3$。减去实际自由分支的值，得

$$
\begin{aligned}
Q_2(\varepsilon,\lambda)&=\frac{E_+-E_f}{\varepsilon^6}
=\frac3{16}-\lambda+\varepsilon B(\lambda)
+\varepsilon^2C(\lambda)+O(\varepsilon^3),\\
C(\lambda)&=11\lambda^2/12+3\lambda/2-75/256.
\end{aligned}
$$

分子的低于六阶 $\varepsilon$ 系数对 $\lambda$ 恒为零，故这个商在零处联合解析。在 $\varepsilon=0$，它在 $I_2$ 两端异号，唯一零点 $\lambda_{20}=3/16$ 满足 $Q_{2,\lambda}=-1$。解析隐函数定理给出局部解析根；一致端点符号和前面的精确单调性使它成为整个窗口的唯一交点。写 $\lambda_2=\lambda_{20}+b_1\varepsilon+b_2\varepsilon^2+O(\varepsilon^3)$，则

$$
\begin{aligned}
b_1&=B(\lambda_{20})=3/32,&B'(\lambda_{20})&=3/4,\\
C(\lambda_{20})&=21/1024,&
b_2&=B'(\lambda_{20})b_1+C(\lambda_{20})=93/1024.
\end{aligned}
$$

这证明切换展开、精确分支判定及自由分支平台。半径在切换处连续，但有真实折角：全正分支侧对 $\lambda$ 的导数是 $c\,\partial_\kappa E_+/(S^2\beta)>0$，自由分支侧为零。由 $F_r=-2\rho+O(c\rho+\rho^2)$，切换处的非零单侧斜率为 $c^3+O(c^{7/2})$，不声称跨折角解析。

两族优化向量都有重复坐标，仍只属于紧化问题。前面同样的收缩与泛型实扰动使倒数坐标非零互异，并同时保持原始严格漂移、范数、尾和及两种初始读数预算。因此实际物理五次源的上确界具有精确两分支值和上述平台，仍不声称物理达到极值。二重类下确界及其不可达到性、原先更尖锐的显式误差界与原热时间窗口均不变。

所有饱和紧化见证仍经收缩与依赖所给正漂移界的泛型扰动回到精确五次、简单非零根的物理源。原来的端点三分法不变：$b<\beta$ 有正的一致噪声裕量，$b=\beta$ 可无噪声阈值分类却无正一致裕量，$b>\beta$ 有实际标量碰撞。统一过渡式不声称完整复读数相等，也不解决正时钟的尖锐半径、实际 $\Xi$ 单重性或 Hecke、Dedekind、Artin 的一般 GRH 问题。
