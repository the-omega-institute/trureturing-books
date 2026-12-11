# 物理重叠纤维折叠与条件性

## 负乘积纤维边界的径向分裂与端点渐近

`ARGUED` 有序重叠纤维的负乘积分支由赔率方程确定，
$$
F_{u,v}(X)=4X+\frac{uv}{X}+\frac{(u-v)^2X}{(X+u)(X+v)}=2,\qquad u=\frac p{1-p},\quad v=\frac q{1-q},\quad X>0.
$$
其整个多重性边界上的逆映射条件损失均为平方根阶。在对称点处边界具有显式二次曲率，而在有序端点 $q\downarrow0$ 处，相对 $p=2/3$ 的主偏移具有分数次幂阶 $q^{2/3}$。

固定赔率比 $k>0$，令 $(u,v)=\lambda(k,1)$、$X=\lambda R$。方程变为 $\lambda H_k(R)=2$，其中
$$
H_k(R)=4R+\frac{k}{R}+\frac{(k-1)^2R}{(R+k)(R+1)}.
$$
对全部正赔率，前面建立的严格凸性可由精确恒等式得到
$$
F_{XX}=\frac{2uv}{X^3}+2(u-v)\left(\frac{u}{(X+u)^3}-\frac{v}{(X+v)^3}\right)>0.
$$
例如当 $u\ge v$ 时，$v(u-v)/(X+v)^3<uv/X^3$，交换 $u,v$ 即得另一种情况。该函数在 $X>0$ 的两端发散。因此 $H_k$ 存在唯一极小点 $R_*(k)$，且 $H_k''(R_*)>0$。将隐函数定理用于 $H_k'=0$，得 $R_*(k)$ 及径向阈值 $\lambda_*=2/H_k(R_*)$ 在所有 $k>0$ 上解析。

令 $\epsilon=\lambda_*-\lambda\downarrow0$，两根满足
$$
R_\pm=R_*\pm\frac{2\sqrt\epsilon}{\lambda_*\sqrt{H_k''(R_*)}}+O(\epsilon),\qquad R_+-R_-=\frac{4\sqrt\epsilon}{\lambda_*\sqrt{H_k''(R_*)}}+O(\epsilon^{3/2}).
$$
确实可写 $H_k(R)-H_k(R_*)=(R-R_*)^2 B(R)$，其中 $B$ 解析且 $B(R_*)=H_k''(R_*)/2>0$。局部解析坐标 $(R-R_*)\sqrt{B(R)}$ 具有非零导数。令其分别等于 $\sqrt{2/\lambda-2/\lambda_*}$ 的两个符号并作解析反演。所得两根的偶次项相消。严格凸性与发散性保证两根趋于唯一极小点。

为度量单位制备的条件性，令 $\Pi=1/[(1+u)(1+v)]$、$a=\Pi u/2$、$b=\Pi v/2$、$c=(p+q)/2$、$r=\Pi\lambda R/2$。取 $w,x,z>0$、$y<0$ 的规范代表元
$$
Q(\lambda,R)=\left(\sqrt{c+r},\sqrt{(a+r)(b+r)/r},-\sqrt{r(r+b)/(r+a)},\sqrt{r(r+a)/(r+b)}\right).
$$
精确范数恒等式为 $\|Q\|^2=1-\Pi+\Pi\lambda H_k(R)/2$，且乘积满足 $xy=-r-b$、$xz=r+a$、$yz=-r$。在两个解分支上，这些恒等式给出单位范数和规定重叠 $p,q,pq$。固定 $\lambda_*$ 时，由范数恒等式与驻点条件得在 $R_*$ 上 $Q\cdot Q_R=0$。同时 $Q_{R,0}=\Pi\lambda_*/(4\sqrt{c+r})>0$。因此对射影距离 $d_{\rm proj}(Q_1,Q_2)=\sqrt{1-(Q_1\cdot Q_2)^2}$ 有
$$
\lim_{\epsilon\downarrow0}\frac{d_{\rm proj}(Q_+,Q_-)}{\sqrt\epsilon}=\frac{4\|Q_R(\lambda_*,R_*)\|}{\lambda_*\sqrt{H_k''(R_*)}}>0.
$$
任一分支至折叠点制备的距离具有上述系数的一半。这里欧氏弦距的首项由 $Q$ 的解析性与根展开得到，欧氏弦距乘 $\sqrt{(1+Q_1\cdot Q_2)/2}$ 即为射影弦距，并且在相合点保留领先系数。有序重叠对为 $(p,q)=(k\lambda/(1+k\lambda),\lambda/(1+\lambda))$，两个分量关于 $\lambda$ 的导数均严格为正。因此其相对折叠重叠对的偏移为 $\epsilon$ 阶。负乘积任一连续分支在折叠点处关于重叠对的局部 Hölder 指数都不能超过 $1/2$。下文证明在整个折叠上严格正则的固定标量配准，使相同逆条件性估计适用于每个折叠点的严格正则物理邻域。

在平衡赔率附近记 $u=s e^\eta$、$v=s e^{-\eta}$、$X=s z$。齐次函数变为 $F=s H(z,\eta)$，其中
$$
H(z,\eta)=4z+1/z+\frac{4z\sinh^2\eta}{z^2+2z\cosh\eta+1}.
$$
当 $\eta=0$ 时唯一极小点是 $z=1/2$，且 $H_{zz}=16$。由唯一性与对称性，解析极小点是偶函数。展开 $H=H_0+A\eta^2+B\eta^4+O(\eta^6)$ 得
$$
H_0=4z+1/z,\quad A=4z/(z+1)^2,\quad B=A\bigl(1/3-z/(z+1)^2\bigr).
$$
极小点方程与代入该级数给出
$$
z_*(\eta)=1/2-\eta^2/27+O(\eta^4),\qquad m(\eta)=4+(8/9)\eta^2+(64/729)\eta^4+O(\eta^6).
$$
例如极小点的二次位移为 $-A'(1/2)/16=-1/27$，极小值的四次系数是 $B(1/2)+A'(1/2)(-1/27)+8/27^2=64/729$。阈值 $s_*=2/m(\eta)$ 的展开为 $1/2-\eta^2/9+10\eta^4/729+O(\eta^6)$。变回重叠得 $p+q=2/3-2\eta^2/81+O(\eta^4)$、$p-q=4\eta/9+O(\eta^3)$。故局部多重性边界的精确展开为
$$
p+q=\frac23-\frac18(p-q)^2+O((p-q)^4).
$$
在 $(1/3,1/3)$ 处的切线为 $p+q=2/3$，视作差坐标的函数时二阶导数等于 $-1/4$。前面研究的配准 $m=(0,1,0,-1)/\sqrt2$ 在该点具有严格正则弧，因此正则性延伸至解析折叠的一段以及相邻的径向分裂对。

在有序半区 $p\ge q$，固定 $0<v<1/2$ 并令 $u\ge v$ 增大。精确导数
$$
\partial_u F=\frac vX+\frac{X(u-v)(2X+u+v)}{(X+u)^2(X+v)}>0
$$
表明极小值严格随 $u$ 增加，证明方法是在较大 $u$ 的极小点处比较两函数。极小值连续，因为在正参数的任一紧集上发散项 $4X+uv/X$ 给出统一的紧子水平区间。$u=v$ 时极小值为 $4v<2$，而当 $u$ 增大时，由 $F\ge4\sqrt{uv}$ 知其发散。故存在唯一阈值 $u_*(v)>v$。若 $v\ge1/2$、$u\ge v$，相同下界只留下平衡折叠 $u=v=1/2$。

为分析端点，取 $v=h^3$、$X=z h^2$、$h>0$。对正 $u,z$ 的邻域，精确重标度表达式解析延拓至 $h=0$，
$$
\begin{aligned}
K(u,z,h)&=4zh^2+uh/z+\frac{(u-h^3)^2 z}{(u+zh^2)(z+h)}\\
&=u+h^2(3z+u/z^2)+h^3(-1-u/z^3)+O(h^4).
\end{aligned}
$$
$K_z$ 的常数和一次项恒为零，故 $K_z/h^2$ 解析延拓并有展开 $3-2u/z^3+3hu/z^4+O(h^2)$。端点方程 $K=2$、$K_z/h^2=0$ 在 $h=0$ 有解 $u=2$、$z=z_0=(4/3)^{1/3}$。它们在该点关于 $(u,z)$ 的 Jacobian 为
$$
\begin{pmatrix}1&0\\-2/z_0^3&12/z_0^4\end{pmatrix},
$$
此矩阵可逆。解析隐函数定理给出 $u(h),z(h)$。对充分小的正 $h$，驻点 $X=z(h)h^2>0$ 因严格凸性是唯一极小点，故以上方程选出实际的有序阈值。$u$ 的一次位移为零，$h^2$ 系数为 $-(3z_0+2/z_0^2)=-9z_0/2$。该系数关于 $z$ 的导数在 $z_0$ 为零，所以 $h^3$ 项系数为 $1+2/z_0^3=5/2$。因此
$$
u_*(h^3)=2-(9/2)z_0h^2+(5/2)h^3+O(h^4),
$$
$$
p_*(q)=\frac23-\frac12(4/3)^{1/3}q^{2/3}+\frac5{18}q+O(q^{4/3}),\qquad q\downarrow0.
$$
由解析的 $h$ 参数化，关于 $q$ 的导数趋于负无穷。另一个端点由交换 $p,q$ 得到。

分数阶边界在该有序端点附近具有实际正则制备。沿边界有 $\Pi\to1/3$、$a\to1/3$、$b=O(h^3)$、$r\sim z_0h^2/6$，故规范制备趋于 $Q_0=(1,1,0,1)/\sqrt3$。后续两个顶点 $B_0,C_0$ 具有极限重叠 $(p,q,d)=(2/3,0,0)$。同一配准 $m=(0,1,0,-1)/\sqrt2$ 给出高度 $(0,1/\sqrt6,1/\sqrt6)$。第一条腿和直达次弧的初始高度为零，法向角至多为 $\pi/2$，故标量高度单调达到另一端高度，最大平方高度为 $1/6$。中间四分之一圆弧的标量高度为 $(\cos t+\sin t)/\sqrt6$，最大平方高度为 $1/3$。这些界均严格小于 $1/2$，因此归一化弦的连续性使极限几何邻域中的弧保持在正则带。于是对每个充分小的正 $q$，相应折叠及其两个径向分支都存在严格正则的物理邻域。反转将结论传至另一端点。

`CERT` 精确复演 `native-global-negative-fibre-fold-boundary.py` 与独立补充符号检查验证了凸性导数恒等式、齐次范数及重叠恒等式、平衡系数、端点级数与极限 Jacobian，以及极限配准高度和重叠。两项检查均成功。逆条件性和边界展开由上述解析反演论证成立。

### 整个折叠上的同一固定正则标量配准

`CERT` 配准 $M=(0,1,0,-1)/\sqrt2$ 在负乘积多重性边界的每一点均给出严格正则的规定弧。对上面的规范代表元引入正的原始比值
$$
\ell=-y/x=\frac r{r+a},\qquad m=z/x=\frac r{r+b},\qquad A_0=a/r=(1-\ell)/\ell,\quad B_0=b/r=(1-m)/m.
$$
固定重叠时负乘积范数方程的驻点满足
$$
0=4-ab/r^2+\frac{(a-b)^2(ab-r^2)}{(r+a)^2(r+b)^2}.
$$
等价地，$(A_0B_0-1)[1-((A_0-B_0)/((A_0+1)(B_0+1)))^2]=3$。代入原始比值并记 $s=\ell+m$、$t=m-\ell$。$A_0 B_0-1$ 与 $(A_0-B_0)/[(1+A_0)(1+B_0)]$ 分别变为 $(1-s)/(\ell m)$ 与 $t$。从而
$$
4(1-s)(1-t^2)=3(s^2-t^2).
$$
由于 $\ell,m\in(0,1)$，有 $|t|<1$ 且 $s^2-t^2=4\ell m>0$，故 $s<1$。多项式 $3s^2+4(1-t^2)s+t^2-4$ 在 $s>0$ 上严格递增，在折叠方向处等于零。其在 $s=2/3$ 的值为 $-5t^2/3\le0$。因此每个严格负乘积折叠均满足 $2/3\le\ell+m<1$。

采用原始齐次方向 $(X,Y,Z)=(1,-\ell,m)$，相关量为
$$
D=1+\ell^2+m^2,\quad A=D+\ell-m+\ell m,\quad B=D-\ell+m+\ell m,\quad N=D-\ell-m+3\ell m,\quad E=A+B-N.
$$
连接恒等式给出 $x^2=N/(AB)$、$p=1-N/B$、$q=1-N/A$、$1-d=NE/(AB)$。令 $a_1=1-m$、$b_1=\ell+m$、$c_1=1-\ell$，三个配准高度为 $(x/\sqrt2)(a_1,b_1,c_1)$。对于重叠为 $P$、端点高度为 $h_0,h_1$ 的规定法向次弧，包含它的完整法向圆的平方标量振幅为
$$
J=\frac{h_0^2+h_1^2-2P h_0h_1}{1-P^2}.
$$
若该振幅小于 $1/2$，则完整法向圆均位于正则高度带内部。代入给出精确表达式
$$
1-2J_{AB}=\frac{P_1}{A(2B-N)},\quad 1-2J_{BC}=\frac{P_2}{B(2A-N)},\quad 1-2J_{AC}=\frac{P_3}{E(2AB-NE)},
$$
$$
\begin{aligned}
P_1&=A(2B-N)-B(a_1-b_1)^2-2Na_1b_1,\\
P_2&=B(2A-N)-A(b_1-c_1)^2-2Nb_1c_1,\\
P_3&=E(2AB-NE)-AB(a_1-c_1)^2-2NEa_1c_1.
\end{aligned}
$$
在每个严格折叠上，原连接条件给出 $A,B,N,E>0$。因 $2B-N=B(1+p)$、$2A-N=A(1+q)$、$2AB-NE=AB(1+d)$，其余因子也严格为正。

在更大的闭区域 $\ell,m\ge0$、$2/3\le\ell+m\le1$ 上，三个分子均严格为正。以 $U,V\in[0,1]$ 取 $s=(2+U)/3$、$\ell=sV$、$m=s(1-V)$ 参数化。对所得双次数为 $(n,k)$ 的多项式 $P(U,V)=\sum q_{ij}U^iV^j$，其张量 Bernstein 系数为
$$
\beta_{ab}=\sum_{i=0}^a\sum_{j=0}^b q_{ij}\frac{\binom ai\binom bj}{\binom ni\binom kj},\qquad 0\le a\le n,\quad 0\le b\le k.
$$
相应 Bernstein 基函数在单位方形上非负且总和为一，所以每个分子都由其最小 Bernstein 系数从下方界定。无需细分的精确有理计算给出

| 分子 | 双次数 | 正系数个数 | 最小系数 |
|---|---:|---:|---:|
| $P_1$ | $(4,4)$ | 25 | $14/27$ |
| $P_2$ | $(4,4)$ | 25 | $14/27$ |
| $P_3$ | $(6,6)$ | 49 | $133/81$ |

独立复演 `native-global-negative-fibre-fold-regularity.py` 确认所有系数及有理振幅恒等式。另一次精确检查通过展开 Bernstein 基表示重构了每个分子。因此，在每个严格折叠上使用同一原始固定配准，三个振幅均严格小于 $1/2$。每个折叠点处的连续性使附近两个径向解分支仍严格正则。这将物理平方根逆条件性定律建立于完整负乘积多重性边界，包括上文的平衡点与端点邻域。

## 重叠折叠点处的锐利局部不确定性直径

`ARGUED` 在完整物理负乘积折叠上固定任意赔率比 $k>0$。采用前面的 $H_k$、$Q(\lambda,R)$ 及极小点 $R_*$、阈值 $\lambda_*=2/H_k(R_*)$。在 $R_*$ 的固定充分小邻域内，以单个解析坐标 $R$ 参数化两个相接的分支：
$$
\lambda(R)=2/H_k(R),\qquad Q(R)=Q(\lambda(R),R),\qquad Y(R)=(p(R),q(R))=\left(\frac{k\lambda(R)}{1+k\lambda(R)},\frac{\lambda(R)}{1+\lambda(R)}\right).
$$
完整折叠的正则性定理在此邻域上给出共同固定的物理标量配准。令 $\Delta=R-R_*$、$c=\|Q'(R_*)\|>0$、$H''=H_k''(R_*)>0$，并取
$$
L=\max\left(\frac{k}{(1+k\lambda_*)^2},\frac1{(1+\lambda_*)^2}\right),\qquad a=\frac{L\lambda_*^2 H''}{4}>0.
$$
因为 $H_k'(R_*)=0$，有 $Q'(R_*)=Q_R(\lambda_*,R_*)$ 以及
$$
\lambda_*-\lambda(R)=\frac{\lambda_*^2H''}{4}\Delta^2+O(\Delta^3),\qquad \|Y(R)-Y(R_*)\|_\infty=a\Delta^2+O(|\Delta|^3).
$$
两个重叠分量关于 $\lambda$ 的一阶导数均为正，故得到最大系数 $L$。对 $R_*$ 收缩邻域中的任意两个参数 $R_1,R_2$，射影弦距满足一致展开
$$
d_{\rm proj}(Q(R_1),Q(R_2))=(c+o(1))|R_1-R_2|.
$$
事实上，微积分基本定理将 $Q$ 的差商表示为 $Q'$ 的均值，一致趋于 $Q'(R_*)$。射影弦距等于欧氏弦距乘 $\sqrt{(1+Q(R_1)\cdot Q(R_2))/2}$，后者一致趋于一。

考虑精确以 $Y(R_*)$ 为中心的报告，并对两个标量分别给出误差预算 $|p-p_*|,|q-q_*|\le\delta$。在指定的固定赔率比局部负乘积族内，定义相容状态直径为可行状态对的 $d_{\rm proj}$ 上确界。因为 $H_k$ 在极小点左侧严格递减、右侧严格递增，且 $\lambda=2/H_k$，故两种重叠函数分别在每个分支上严格单调。由解析折叠反演，当 $\delta$ 充分小时，可行的参数区间端点为 $R_*\pm\sqrt{\delta/a}+O(\delta)$。所有相容状态都位于这些端点之间，而两个端点自身相容。由一致距离展开得到锐利渐近式
$$
\operatorname{diam}_{\rm overlap}(\delta)\sim\frac{2c}{\sqrt a}\sqrt\delta.
$$
在已知分支的情况下，对单侧区间使用相同论证，领先系数为 $c/\sqrt a$。在平衡折叠处以共同重叠 $P=p=q$ 度量误差，双侧系数为 $\sqrt{77}/7$。

加入一个保留实验坐标系的经校准带标签虚单位线探针 $n$。令 $T=\operatorname{Im}(\overline{Q(R_*)}Q'(R_*))$。单位制备曲线的切向量与 $Q(R_*)$ 正交，所以 $|T|=c$。对相应线投影矩阵报告 $P_n(Q)$，相对四元数的虚部为 $T\Delta+O(\Delta^2)$。由精确 Frobenius 线投影差平方公式 $8d_n(1-d_n)$，其中 $d_n$ 是垂直于 $n$ 的相对虚部的平方范数，得到
$$
\|P_n(Q(R))-P_n(Q(R_*))\|_F=b_n|\Delta|+O(\Delta^2),\qquad b_n=\sqrt{8(c^2-(T\cdot n)^2)}.
$$
三个坐标探针中至少两个满足 $b_n>0$。因为 $b_i^2+b_j^2+b_k^2=16c^2$，三者中 $b_n^2$ 的最大值至少为 $16c^2/3$。选择一个 $b_n>0$、能够分辨该切向变化的探针，加入精确以折叠为中心的投影矩阵报告，Frobenius 误差预算同取 $\delta$。此时每个相容状态都满足 $|\Delta|\le(\delta/b_n)(1+o(1))$。反之对充分小的 $\delta$，参数 $\Delta=\pm(\delta/b_n)(1-\sqrt\delta)$ 均相容，因为其投影误差为 $\delta-\delta^{3/2}+O(\delta^2)$，重叠误差为 $O(\delta^2)$。因此新的直径满足
$$
\operatorname{diam}_{\rm overlap+line}(\delta)\sim\frac{2c}{b_n}\delta.
$$
在平衡折叠处，已建立的 $r=-yz$ 切向量的平方范数为 $99/7$，相对虚部方向为 $(-5\sqrt7/7,2-3\sqrt7/7,2+3\sqrt7/7)$。局部制备参数的正则变换对 $c,b_n$ 施加相同尺度因子，故经校准的 $j$ 探针给出精确直径系数 $2c/b_j=\sqrt{99/[2(62+12\sqrt7)]}$。两个直径结论均针对带折叠中心报告的指定局部固定赔率比族。

`MODEL / ARGUED` 在导入 RH 的条件下，完整偶对称背景修正算术核 $K$ 的成对权重为正的 $a_\gamma=2/(\gamma^2+1/4)$，总质量为 $M=K(0)>0$。对对称抖动分布 $\nu$，令 $\phi(\omega)=\int\cos(\omega x)\,d\nu(x)$，谱平滑偏差为
$$
D_\nu(h)=\sum_{\gamma>0}a_\gamma(1-\phi(h\gamma))=M-\int K(hx)\,d\nu(x).
$$
正纵标按重数计。假设在指定算术时间 $\tau$ 上的标量报告误差及可选矩阵报告误差已校准为独立系数测试模型
$$
 e_j(\tau)=\frac1M\sum_{\gamma>0}a_\gamma(1-\phi(h\gamma))\operatorname{Re}(C_{\gamma,j}e^{i\gamma\tau}),\qquad |C_{\gamma,j}|\le1,
$$
$$
 E(\tau)=\frac1M\sum_{\gamma>0}a_\gamma(1-\phi(h\gamma))\operatorname{Re}(C_{\gamma,n}e^{i\gamma\tau}),\qquad \|C_{\gamma,n}\|_F\le1.
$$
矩阵方向取对称矩阵，实部按元素取值。两个标量通道与矩阵通道中的系数选择相互独立。令 $\delta(h)=D_\nu(h)/M$。由三角不等式及权重、乘子非负，误差向量位于半径为 $\delta(h)$ 的两个实区间与对称矩阵 Frobenius 球的直积内。反过来，对相应球中任意已指定实数 $e$ 或对称矩阵 $E$，若 $\delta(h)>0$，在该通道取全部系数为 $(e/\delta(h))e^{-i\gamma\tau}$ 或 $(E/\delta(h))e^{-i\gamma\tau}$。这些系数范数至多为一，并精确实现所选误差。当 $\delta(h)=0$ 时全部误差为零。因此独立性使误差集合恰好等于两个标量区间与可选矩阵球的直积，上述锐利确定性直径渐近式适用于这个完整校准误差类。

对任意具有有限二阶矩的非退化对称概率分布，令 $\mu_1=\mathbb E|X|>0$、$\mu_{1,\log}=\mathbb E(|X|\log|X|)$（约定 $0\log0=0$）和 $\mu_2=\mathbb EX^2$。已有库中完整背景修正核的尖点展开为 $K(t)=M+(t/2)\log t+c_0t+R(t)$，其中 $0<t\le1/2$ 时 $|R(t)|\le2t^2$、$c_0=(\gamma_E-1+\log(2\pi))/2$。绝对收敛及正质量还给出 $|K|\le M$。对 $t\ge1/2$，初等不等式 $|\log t|\le2t$、$2M\le8Mt^2$ 推出
$$
|M-K(t)+(t/2)\log t+c_0t|\le(8M+1+2|c_0|)t^2.
$$
故以 $C=\max(2,8M+1+2|c_0|)$ 将尖点余量界扩展至全域。由于矩假设下 $|X|\log|X|$ 可积，代入 $t=h|X|$ 得到严格通用展开
$$
\left|D_\nu(h)-\left[\frac{h\mu_1}{2}\log\frac1h-\frac h2\mu_{1,\log}-c_0h\mu_1\right]\right|\le C\mu_2h^2.
$$
特别地，$\delta(h)\sim[\mu_1/(2M)]h\log(1/h)$。 [完整背景修正核尖点余量](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L337)

因此在该模型中，固定赔率比的物理折叠具有锐利局部不确定性渐近式
$$
\operatorname{diam}_{\rm overlap}(\delta(h))\sim \frac{2c}{\sqrt a}\sqrt{\frac{\mu_1}{2M}}\sqrt{h\log(1/h)},\qquad
\operatorname{diam}_{\rm overlap+line}(\delta(h))\sim\frac{c\mu_1}{M b_n}\,h\log(1/h).
$$
对于带 $j$ 探针的平衡例，两个领先系数分别是 $\sqrt{77}\sqrt{\mu_1/(2M)}/7$ 与 $\sqrt{99/[2(62+12\sqrt7)]}\,\mu_1/(2M)$。这些量确定了同一经校准谱平滑下从折叠投影到横截几何观测时的局部不确定性指数变化。导入的 RH 谱公式和独立系数测试探测器的校准是算术应用前提。几何直径结论仅依赖物理折叠与投影矩阵模型，其成立独立于 RH。精确系数恒等式由 `native-global-rh-fold-noise-calibration.py` 检查并经独立成功复演。
