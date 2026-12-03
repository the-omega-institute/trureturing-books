# 小弧次序与素数时钟读数

## 单弧与两段正交路线的哪些读数相同？ {#ou-small-arc-order-comparison}

`MODEL / ARGUED` 从单位四元数的恒等元出发。固定一个正零点纵标 $\gamma$，用速率同为 $A>0$ 的三个独立指数时延构造角度 $\Theta=\gamma H$ 和 $\Theta'=\gamma(H_2-H_1)$，角度按 $2\pi$ 取模。两个时延之差的密度为 $Ae^{-A|h|}/2$，故 $\Theta'$ 与乘上独立均匀正负号的 $\Theta$ 同分布。把每个角折叠到它在圆上距零的角距离 $s\in[0,\pi]$，两种制备所得的距离同分布。在成对制备中，给定 $s$ 后主值角的正负号各占一半。[角时钟与频率归一化](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#ou-angular-sector-frequency-source)

指定总腿长 $0<L\le\pi/2$，记 $t=s/\pi$，令 $a=Lt$、$b=L(1-t)$。单次制备取通往 $Q_+=e^{ia}e^{jb}$ 的最短测地弧。成对制备沿两条正交轴依次移动，由折叠前的主值角符号选择 $Q_+$ 或反序乘积 $Q_-=e^{jb}e^{ia}$。长度采用单位三维球面上的角距离。按 $1,i,j,k$ 的坐标 $(w,x,y,z)$ 展开乘积，得到

$$
Q_\pm=(\cos a\cos b,\ \sin a\cos b,\ \cos a\sin b,\ \pm\sin a\sin b).
$$

在 $w>0$ 处，两种次序给出相同的对数读数 $-\log w$。若 $L=\pi/2$ 且 $t\in\{0,1\}$，读数趋于 $+\infty$。这两个分段比的概率均为零。直达弧长为 $\arccos w$，两腿总长为 $L$。三条路径上的每一点到恒等元的角距离都至多为 $L$。当 $L=\pi/2$ 且 $0<s<\pi$ 时，对数读数为 $-\log((\sin s)/2)$。[四元数坐标与时钟制备核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7319312390)

对每个固定的 $L$，有界可测端点读数 $F$ 在两种制备中**逐个正纵标**给出相同均值，当且仅当 $F(Q_+(s))=F(Q_-(s))$ 对几乎所有 $s$ 成立。此条件也使读数的整个分布相同。为证必要性，记两端读数之差为 $g$。由折叠密度，在每个 $\lambda=A/\gamma$ 处有 $\int_0^\pi g(s)\cosh(\lambda(\pi-s))\,ds=0$。积分关于 $\lambda$ 为整函数。正纵标无界，这些参数便在零处聚集，故零点处各偶阶导数都消失。$(\pi-s)^2$ 的多项式在 $[0,\pi]$ 上的连续函数中稠密，因此 $g$ 几乎处处为零。若仅对一个给定频率律取平均，所得测量条件较弱。

**小弧上的读数差有多大？** 选原生 Hurwitz 参考 $U=(1+i+j+k)/2$，做一次成功概率为 $\langle U,Q\rangle^2$ 的伯努利读出。对整数代表，严格声明 `Omega.Ternion.kappa` 用点积的平方除以两范数平方的乘积。在 $L=\pi/2$、$\tan(s/2)=1/2$ 处，两种次序的整数代表为 $(2,1,4,\pm2)$，读数分别为 $81/100$、$25/100$。在 `trureturing@3c2b40898227` 的严格 Omega 后端，空内核重放了 `Omega.AxisRayReadout` 命名空间下的四个根声明（`forwardDot`、`backwardDot`、`forwardReference`、`backwardReference`）。其传递依赖闭包共 204 个声明，使用零条公理。[严格保真度定义](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Ternion/Heap/Fidelity.lean#L27) · [严格重放](https://github.com/the-omega-institute/trureturing-experiments/blob/d776b7915096c6f738874be8458721933c4aeca5/experiments/ch39-omega-research/replay/ch39-native-axis-order-frame.md#复算)

对任意上述 $L$，直达路线的成功概率比公平选择两种次序时的平均成功概率高出

$$
\Delta_L(t)=\tfrac12(\cos a\cos b+\sin L)\sin a\sin b.
$$

这是因为 $x+y=\sin L$，两种次序的重叠平方相减，再除以二即得公平混合的差值。两条腿都有正长度时，差值严格为正，同一投影设置就能给出两个不同的伯努利分布。对所有分段比取最大值，等分 $a=b=L/2$ 达到锐界 $(1-\cos L)(1+\cos L+2\sin L)/8$。事实上，令 $d=\cos(a-b)$，差值的八倍为 $(d-\cos L)(d+\cos L+2\sin L)$，在 $[\cos L,1]$ 上严格递增。

`ARGUED / CERT` 当 $L\downarrow0$ 时，$\Delta_L(t)/L^2$ 在 $0\le t\le1$ 上一致趋于 $t(1-t)/2$。沿用临界线输入 [@thm-ou-ch03-imported-rh]，设 $S_2=\sum_{\gamma>0}\gamma^{-2}$，按重数计，对每枚零点赋予 $\gamma^{-2}/S_2$ 的抽样权，并取 $A=S_2^{-1/2}$。平均差值除以 $L^2$ 的极限为 $0.0824147222546582034792\ldots$。设 $k=\pi A/\gamma$，则 $t$ 的条件密度为 $k\cosh(k(1-t))/\sinh k$。对 $t(1-t)/2$ 积分得到 $\coth(k/2)/(2k)-1/k^2$。将双曲余切展开为部分分式，平均系数便为 $\sum_{n\ge1}T(A/(2n))/(2\pi^2 n^2)$，其中 $T(u)=\mathbb E[\gamma^2/(\gamma^2+u^2)]$。各预解式的级数交替，比值绝对值至多为 $A^2/(4\gamma_1^2)<0.055$。复算程序从 $\log\xi$ 提取负次矩，用首个省略项控制余项。这一比较固定了时钟律和参考相位。把仪器的物理用时对应到路径角长，还需要速度标定。[区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/d776b7915096c6f738874be8458721933c4aeca5/experiments/ch39-omega-research/replay/native-axis-order/small-orthogonal-order.py)

**一个固定的观察标架能交换两种次序吗？** 设 $R(w,x,y,z)=(w,x,y,-z)$。固定 $L$ 后，对每个 $s$ 都把 $Q_+(s)$ 送到 $Q_-(s)$ 的正向正交变换唯一，等于 $G_L=R(I-2nn^\mathsf{T})$，其中 $n=(\sin L,-\cos L,-\cos L,-\sin L)/\sqrt2$。正序弧满足 $w-z=\cos L$、$x+y=\sin L$，故落在 $n^\perp$ 内。它的两个端点线性无关，中点又有非零 $k$ 分量，因此这条弧张成整个超平面。超平面上的限制与行列式共同确定四个坐标上的作用。特别地，$G_L$ 将共同起点移动角距离 $\arccos(\cos^2 L)$。在 $L=\pi/2$ 时，$G(w,x,y,z)=(z,x,y,-w)$，以它共轭会置换原生的 64 个门址。独立公平抽选恒等或 $G$ 作用于正序端点，得到成对制备的端点律。单一确定标架会保持支撑的拓扑，而这里两种支撑分别是一条闭弧和两条仅在两端相接的弧。[整数实现与原生门置换](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320657691)

**用几种原生预备门可以读出换序？** 把两个独立标记的输入取为 $x=e^{iu},z=e^{jv}$。同一枚零点可用 $u=\gamma\log2,v=\gamma\log3$ 提供这两个已知相位。源端逐路预备，将两条腿 $X,Z$、中槽的单位元 $1$ 及正向比较态 $XZ$ 一同送过标架变换 $F$。接收端保留中槽 $F(1)$，按独立标定的外槽次序计算 $[F(X),F(1),F(Z)]=F(X)\overline{F(1)}F(Z)$，再与 $F(XZ)$ 比较。保向双侧标架给出 $F(XZ)$，反向标架给出 $F(ZX)$。取 $b=(1+i+j-k)/2$，第二路总取 $Z=bz$，第一路依次取 $X=x$ 与 $X=ix$。在这两次实验中，$Z$ 的虚部沿 $j,k$ 的分量平方和都为 $1/2$。写 $t=\sin^2u$，两种设置给 $A=|\operatorname{Im}X\times\operatorname{Im}Z|^2$ 的值为 $t/2,(1-t)/2$。单位旋量 $XZ,ZX$ 的内积为 $1-2A$，故射影损失 $1-\langle XZ,ZX\rangle^2$ 分别为 $t(2-t),1-t^2$。至少一种设置的损失达到 $3/4$，两者在 $t=1/2$ 同时达到此值。

第一路可用空门词或按顺序用地址 $(1,3003)$，第二路用 $(2,30030)$。这些 64 卦双侧门词对已载入的输入实现所需的左乘，整体符号在射影读数中消去。独立选择两路地址是此装置的控制条件。只用一组固定的左乘时，两条相位圆所在的平面向三维虚部空间投影。任一投影降秩，其圆就含实旋量。两投影满秩时，两张像平面至少交于一线，选对应的相位可令两虚部平行。两种情形都有一次读数完全相同。对两组固定原生预备，枚举十二个射影 Hurwitz 左因子，并在每条腿上取四个齐次相位方向，即可核验 $3/4$ 是最优的一致下界。[门地址、有限上界与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350011719)

`MODEL / ARGUED` 如果沿同一条太极 S 弧布置两台平面标尺，观察者还可以选择在哪里读数。设每台的两条主轴分别保留振幅 $1$ 与 $1/\sqrt2$，第二台相对第一台的有效角度为 $\theta$。比较一次投回与连续两次投回时，允许在两端分别等距换架。只记成功后的射线，两种操作对全部输入可重合的条件是 $\cos^2\theta=3\sqrt2-4$。把成功与失败也记下来，最小的最坏输入概率差是 $(3-\sqrt5)/4$，在 $\cos^2\theta=2\sqrt5-4$ 处达到。路径相同，改变记录项就改变了标尺要找的角度。[奇异值、旗标概率与可达角](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7326513304)

在标尺上另装连续调制器，用素数 $p$ 把方向预置为 $\gamma\log p/2\pmod\pi$。取单位尺度的霍普夫位置图 $z=2u-1+2iw$，用这个图册的联络相位标定标尺方向。沿 S 弧择取两个有序站点，标准 Hopf 水平搬运能再改变的角度遍及 $[-\alpha,\alpha]$，其中 $\alpha=\pi(1-1/\sqrt2)/2$。记上段两个目标在第一象限内的角为 $r,f$，且 $r>f$。预置角落入以 $\pm r$ 为中心、半宽 $\alpha$ 的两弧之一，就可择站达到射线目标。旗标目标同理。由冻结的经典 RH 和 Landau 显式公式，正零点的这些素数相位按重数等分布。两类实验可在同一零点预置下各择站点的极限比例是 $(4\alpha-2(r-f))/\pi\approx0.431431$。前 $1024$ 个正零点中，素数 $2$ 有 $495$ 个可供两类实验使用，素数 $3$ 有 $485$ 个，两根接线共用的有 $219$ 个。[相位弧长、联合密度与逐零点复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7326578741)

若要求同一物理站点同时读两根接线，可把第一台固定在出去半臂的过去极。给素数 $2$ 接线指定射线目标 $\pm r$，给素数 $3$ 接线指定旗标目标 $\pm f$。沿途两根接线的预置角都减去同一个水平相位 $s\in[0,\alpha]$。在预置角对构成的环面上，精确达标的集合是四条斜线段，因而在正零点中的密度为零。两根接线各允许 $\varepsilon$ 弧度的角偏差时，每条线段沿两个坐标分别加宽，扫出的面积为 $4\varepsilon(\alpha+\varepsilon)$。四个区域首次相触前，共站达标的密度是 $16\varepsilon(\alpha+\varepsilon)/\pi^2$，公式在首触点 $\varepsilon=(\pi-2r-\alpha)/2$ 也成立。取 $1^\circ$ 容差，极限比例约为 $1.351\%$。前 $1024$ 个正零点中有 $16$ 个达标，其中第 $898$ 个所需的角容差最小，约为 $0.00978^\circ$。[共同站点的面积与逐零点核算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7327439809)

### 同一零点的两个素数相位怎样读出外槽次序？ {#ou-ou-prime-heap-order-density}

`MODEL / ARGUED` 给定实际输入旋子 $y$ 和两条登记的正交虚轴。用同一枚零点的纵坐标 $\gamma$ 设定角度 $u=\gamma\log2$、$v=\gamma\log3$，制备 $X=e^{iu}y$、$Z=e^{jv}y$。按三元比较 $[X,y,Z]=Xy^{-1}Z$ 正向和逆向执行，在共同标架 $(y,iy,jy,ky)$ 下得到两个输出。前三项相同，第四项分别为 $\pm\sin u\sin v$。取 $W=\sin^2u\sin^2v$，两个次序的内积为 $D=1-2W$。用已标记的正向射线作参考，逆向执行的保真度损失是 $R=1-D^2=4W(1-W)$。读出次序需要这样的参考或等价的有符号分析轴。

由[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个实际非平凡零点均可写为 $\rho=1/2+i\gamma$。因此 $r^\rho/\sqrt r=e^{i\gamma\log r}$，Landau 的固定频率公式给出每个非零整数模的均值趋于零。这里用到两个素数的乘法独立性。故两个相位在二维环面上联合均匀，按重数计零点。两项正弦平方各服从反正弦律，其乘积密度是 $2K(1-w)/(\pi^2\sqrt w)$，其中 $K(m)$ 是取参数 $m$ 的第一类完全椭圆积分。保真度损失的平均值趋于 $7/16$。积分区间 $0.45<w<0.55$ 给出 $R>0.99$ 的极限比例 $0.0532433188\ldots$。在这些有标记的测量上，两种次序分别给出一和小于 $0.01$ 的保真度，共同阈值可以容许每个读数有小于 $0.495$ 的加性误差。[Landau 的固定频率公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

在 $140<\gamma\le280$ 的全部 $78$ 枚零点中，只有第 $55$ 枚过了这条线。其 $\gamma=153.024693811\ldots$，损失为 $0.9934188848\ldots$。若两次都用同一凯莱半角 $\arctan(1/(2\gamma))$，第四项的幅度便是 $1/(1+4\gamma^2)$，射影损失随高度按 $\gamma^{-4}$ 衰减。若改用同一素数的两个谐波 $(u,2u)$，则 $W=4A^2(1-A)$，其中 $A=\sin^2u$。此时两个输出内积的平均值仍为 $1/2$，射影损失的平均值变为 $9/16$。这些平均只比较指定的相位制备和已标记读数。[极限密度、有限高度的素数幂偏差与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348328302)

若两条制备轴的夹角 $\alpha$ 也需校准，同一枚零点还能提供多少信息？令 $\beta=\sin^2\alpha$，两旋量乘积在两轴法向上的分量彼此反号，其平方为 $\beta W$。于是损失为 $R=4\beta W(1-\beta W)$。只保留上述极限分布的一阶矩，会把 $\beta=7/9$ 与 $\beta=1$ 都读成 $7/16$。二阶矩在极限中区分二者。在有限窗口内，两矩甚至可以同时重合。第 19、20、21 枚正零点给 $\beta\approx0.7598070904$ 与 $\beta\approx0.9470298132$ 相同的一阶与二阶经验矩。两个精确参数可由这三枚零点的前四个 $W$ 矩解一个二次方程得到。

保留零点编号时，每个 $W$ 都已知。若仪器报告 $Y=B_0+gR$，其中背景 $B_0$ 和增益 $g>0$ 固定而未知，在三个不同的 $W$ 上插值 $Y=B_0+B_1W+B_2W^2$ 即可。只要 $B_1>0$，便有 $\beta=-B_2/B_1$。在首 64 枚正零点中，按 $W$ 递增选第 60、4、52 枚，使三点差商的最坏二次系数噪声最小。若 $g=1,\beta=1/2$，各报告的绝对误差至多 $0.001$，恢复的 $\beta$ 误差小于 $0.004323$。共同换标架保留这个读数，夹角 $\alpha$ 与 $\pi-\alpha$ 也给出同一结果。[有限窗口的同矩解与三点标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350551660)

### 素数范数壳上的两次直角转向 {#ou-prime-half-shell-two-right-turns}

`ARGUED` 取平方范数同为 $N=2p$ 的整数四元数 $Q_0,Q_1,Q_2,Q_3$，其中 $p$ 为奇素数。选提升使三条短腿的重叠分子 $m=Q_0\cdot Q_1$、$n=Q_1\cdot Q_2$、$r=Q_2\cdot Q_3$ 均在 $(0,N)$。若路线在两个内部顶点都作直角转向，其对数时之和无法等于同端点射影直弧的对数时。命题覆盖壳上任意选定的整数端点弧，包括由《量子几何》§38.18 原生门得到的路线。

两项切向正交分别给出 $N(Q_0\cdot Q_2)=mn$ 和 $N(Q_1\cdot Q_3)=nr$。令 $k=Q_0\cdot Q_3$，等时要求 $mnr=N^2|k|$。因此 $m,n,r$ 中至少两项等于 $p$，即 $N$ 以下唯一的正的 $p$ 倍数。若 $n=p$，两个直角方程迫使外腿分子均为偶数，产生矛盾。故 $m=r=p$ 且 $n=4|k|$。置偶整数 $u=n/2$，则 $0<u<p$。再记 $b=u/p$、$d=k/N$。

从归一化向量的 Gram 矩阵中消去中间一对。该对的 Gram 行列式为 $B=1-b^2$。与该对正交的两个外侧残量的平方长度均为 $3/4$，内积为 $d-b/4$。四点 Gram 行列式为

$$
B\left[\frac9{16}-(d-b/4)^2\right].
$$

由于 $|d|=b/4<1/4$，此值为正。它也等于四个原始向量的整数行列式除以 $N^2$ 后的平方，故为有理平方。

当 $d=b/4$ 时，行列式迫使 $B$ 为有理平方。左乘 $\overline Q_1$ 并除以 $N$ 后，转向点变为单位四元数。该点两侧的有理虚切向残量互相正交，平方长度分别为 $3/4,B$。用有理反射把后者归一化后的方向送到一个坐标轴，其垂直向量就会把 $3/4$ 写成两个有理平方之和。非零的二平方和在 $3$ 处的赋值为偶数，故此情形不成立。

当 $d=-b/4$ 时，行列式要求 $(p^2-u^2)(9p^2-4u^2)$ 为平方。第二个因子减去第一个的四倍为 $5p^2$，且第一个与 $p$ 互素，故两因子的最大公约数整除 $5$。其共同无平方因子部分为 $1$ 或 $5$。若为 $5$，记两因子为 $5w^2,5z^2$，则 $(z-2w)(z+2w)=p^2$。两个不同的正因子只能为 $1,p^2$，于是 $w=(p^2-1)/4>p/\sqrt5$，与 $5w^2=p^2-u^2$ 矛盾。

若共同无平方因子部分为 $1$，写成 $p^2=u^2+w^2$ 和 $9p^2=4u^2+z^2$。第二式模三迫使 $3\mid u,z$，再除以九得到另一组以 $p$ 为斜边、偶直角边为 $2u/3$ 的勾股数。两个正偶边都小于素数 $p$，两组均本原。素数斜边的本原勾股数的偶边唯一，因为互素的共轭高斯因子分别是 $p$ 上方两个共轭高斯素元平方的相伴元。因此 $u=2u/3$，与 $u>0$ 矛盾。

`MODEL` 沿用前面的两处直角转向，现在允许从同一平方范数 $N$ 的整数四元数壳上自由选取端点。相邻内积 $m,n,r$ 在连续提升下均属于 $(0,N)$。给定起点代表后，逐点取正重叠，就确定了直达内积 $k=Q_0\cdot Q_3$。共同的对数幅度钟取 $T=-\tfrac12\log\kappa=-\log(|Q\cdot R|/N)$，其中 $\kappa=(Q\cdot R/N)^2$。零重叠对应无穷时，此处比较有限等时。 [射影保真度](https://github.com/the-omega-institute/trureturing-books/blob/cabf750f7237a63231250c6d6eb6dfe5c6377d16/books/omega-math/zh/ch03-canonical-ternion-manifold.md?plain=1#L106) · [对数幅度钟](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-clock-prime-rank)

`ARGUED` 两个切空间直角给出隔点内积 $mn/N,nr/N$。三段对数时相加就是三段重叠积的负对数，与直达时相等恰当 $mnr=N^2|k|$。给定 $m,n,r$ 和 $k$ 的符号便得到整个 Gram 矩阵。若四点有整坐标，Gram 行列式就是整数坐标矩阵行列式的平方，容许为零。反向走可取 $m\le r$。 [切向投影与 Gram 筛选条件](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343685677)

`CERT` 对 $1\le N<15$，整除和平方检验只留下 $N=10$ 的一组与 $N=12$ 的两组。对 $2\le N<30$ 且 $N\equiv2\pmod4$，只留下 $N=10,26$ 各一组。在 $N=15$ 固定 $Q_1=(1,1,2,3),Q_2=(-1,3,2,1)$。取两端 $(-1,1,-2,3),(-3,-1,2,1)$ 得 $(m,n,r,k)=(5,9,5,1)$，两个隔点内积都是 $3$。改用 $(3,2,1,1),(-3,1,1,2)$ 得 $(10,9,10,-4)$，两个隔点内积都是 $6$。 [完整整数筛选与直接见证复算中的 gram_candidates、lower、half 和见证循环](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343685677)

`ARGUED` 在 $N=12$，每个向量有零个或四个奇坐标，任意两点内积为偶数，筛表中的两组都要求奇内积。在 $N=10,26$，每点恰有两个奇坐标。两组的 $n$ 都是偶数，故 $Q_1,Q_2$ 的奇坐标集合相同或互补，这使 $Q_0$ 与它们的内积同奇偶，与筛表的 $m$ 奇、$mn/N$ 偶矛盾。因此自由选点时两种直达符号的最小平方范数都是 $15$。同时右乘 $1+i$ 把内积和平方范数都加倍，保留归一化内积，于是 $N\equiv2\pmod4$ 的最小平方范数对两种符号均为 $30$。 [奇偶排除与倍增恒等式](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343685677)

`MODEL` 若要逐腿制备这四个端点，每拍允许从 $8\times8$ 个双侧门 $Q\mapsto h_aQ\bar h_b/4$ 中选择一个，$h_a,h_b$ 的形式均为 $(1,\pm1,\pm1,\pm1)$。仅当分子的四个坐标均被 $4$ 整除时才执行该拍。整体反号给出同一射影态。每腿容许有限门字，仍在四个选定端点读钟。 [双侧旋子门](https://github.com/the-omega-institute/trureturing-books/blob/cabf750f7237a63231250c6d6eb6dfe5c6377d16/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L237-L241) · [同壳整除模型](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343629218)

`CERT` 在 $N=15$ 和 $N=30$，这些门与反号把带符号整数态分别分成两个 $96$ 元类和两个 $288$ 元类。逐类按上述六个点积检查，每类的等时路线计数均为零。对 $1\le N\le430$ 扫描同一制备条件，第一条可制备的等时路线出现在 $N=430$。取四点 $(-1,-2,-8,-19),(-19,-8,-2,-1),(-5,-12,-15,6),(-7,14,-13,4)$。按 $(-,-,-),(-,-,+),\ldots,(+,+,+)$ 将两侧的符号组各编号 $0$ 到 $7$，三腿依次使用门字 $[(0,0),(1,2)]$、$[(0,0),(7,3)]$、$[(7,3)]$。邻积为 $70,215,86$，隔点内积为 $35,43$，直达内积为 $7$。三段端点重叠积为 $7/430$。 [小壳证书中的 partition 与 count_paths](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343629218) · [首壳证书中的 C++ 整数搜索、门字与 Python 字长复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343816061)

`MODEL` 固定 $N=430$ 上一条合格路线的四个端点，保持每拍整除的制备条件，改为在每个原生门前后取射影重叠绝对值。逐拍钟读数是这些重叠积的负对数。 [逐拍读出约定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344136987)

`CERT` 上述五拍门字的重叠分子为 $207,123,387,86,86$，重叠积为 $229149/46225000$。在 $N=430$，所有合格的四端点路线分布在四个各含 $288$ 个带符号态的可达类，直达重叠均为 $7/430$。对这四个类中的每个态和每个可执行门，绝对内积分子 $s$ 的模七余数集合恰为 $\{1,2,3,4,5\}$。 [逐拍整数证书中的 qualifying_orbits、steps 和五拍分数断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344136987)

`ARGUED` 对 $N=430$ 的任一合格四端点路线，重选有限制备字仍留在该路线的可达类内。由模七证书，所有实际读到的 $s$ 都与 $7$ 互素，且 $7\nmid430$。因此每拍重叠 $s/430$ 在 $7$ 处的赋值为零，任意有限积的赋值也为零。直达重叠 $7/430$ 的赋值为一，所以两个重叠积不同，取负对数仍不同。 [模七证书与赋值论证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344136987)

`MODEL` 固定上文 $N=430$ 的四个检查点 $Q_0,\ldots,Q_3$，每条腿均可重选制备字，允许全部由 64 枚原生门组成、连接该腿指定端点且逐拍输出为整数的有限词。保留四个检查点，在任意一拍之后可加读。将整体反号视为同一射线，收缩相邻同射线读数并保留检查点标签。观测由有序射线序列及每条腿的区间数确定。每对相邻观测态 $p,q$ 贡献因子 $|p\cdot q|/430$，只比较总积为 $7/430$ 的观测。 [抽样范围、分腿标签与收缩规则](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344639256)

`CERT` 对固定的四个检查点，逐拍整除的门从 $Q_0$ 可达 $144$ 条射线，且每条允许路径上的状态都在其中。有限枚举给出 $47$ 种观测，分腿区间数 $(1,1,1)$、$(1,1,3)$、$(1,2,2)$ 分别有 $1$、$38$、$8$ 种。四个检查点之间的最短门字长为 $(2,2,1)$，上文五拍门字达到下界。 [轨道和序列枚举，`spectra`、`factorizations`、`realizations`](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344639256) · [最短门字，`distances` 与 `count_costs`](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343816061)

`ARGUED` 若保留 $k\ge3$ 个观测区间，重叠分子 $s_i=|p\cdot q|$ 满足 $\prod_i s_i=7\cdot430^{k-1}$。上述固定轨道的 `spectra` 证书给出如下整数分子范围。只含素因子 $2,5,7,43$ 的正分子至多含一个因子 $5$，而具有这种素因子范围的单拍分子均不被 $5$ 整除。因此恰有 $k-1$ 个区间的分子被 $5$ 整除，这些区间各至少省一次中间读数。恢复等时总积的任何抽样至少省两次读数。五拍门字只读四个检查点，恰省两次。 [`spectra` 的精确整数分子表及赋值论证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344639256)

`MODEL` 仪器准确记录分腿标签，并读取每对相邻采样态的保真度 $(p\cdot q)^2/430^2$。每次采样还读取当前态对四个检查点各自的保真度。[四参考报告](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345219089)

`CERT` 对上述 $47$ 个序列，四参考仪器给出 $44$ 种报告。其中 $41$ 种各辨认一个序列，三种各对应一对。每对仅有一个采样态不同，每次都是 $x=(1,-2,8,-19)$ 与 $y=(2,1,-19,-8)$ 互换。[报告分类及共同盲对，`hidden`](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345219089)

`ARGUED` 两态满足 $x\cdot y=0$。将上文检查点的代表同时反号后，两态与四个检查点的内积依次为 $(-300,0,215,215)$ 和 $(-300,0,-215,-215)$，平方后符号差消失。按 Hamilton 乘法有 $y=x\mathbf i$。沿单位纯虚轴 $u$ 的 Hopf 读数记作 $H_u(q)=qu\bar q/430$。以 $\mathbf i$ 共轭固定 $\mathbf i$，并把 $\mathbf j$ 变为其相反向量，所以两态在 $\mathbf i$ 轴上的像相同，在 $\mathbf j$ 轴上的像相反。读取 $\mathbf j$ 轴的有向像就能区分两态。另取参考射线 $r$，平方内积之差可分解为 $(r\cdot(x-y))(r\cdot(x+y))$。额外的保真度可以辨认两态，当且仅当该乘积非零。[《量子计算的几何直觉》中的射影 Hopf 读数](https://github.com/the-omega-institute/trureturing-books/blob/c25f4fb06d610ca156842385924a70da05b2eb0a/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L321) · [内积和符号判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345219089)

`CERT` 在同轨的 $144$ 条射线中，两个例外超平面各含九条，交集有两条。在四个检查点参考之外增设第五参考，有 $128$ 种选法可区分所有 $47$ 个序列。[超平面计数，`hidden`](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345219089)

`MODEL` 现在仪器只保留准确的分腿标签、相邻保真度，以及每次采样对同一条同轨参考 $r$ 的保真度。每个数值通道仍使用上述平方保真度，彼此独立地允许至多 $\varepsilon$ 的绝对误差。[单参考仪器和误差模型](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345004085)

`CERT` 对参考 $r$，在每一对分腿标签相同的不同序列中，取两份报告各通道绝对差的最大值，再在这些序列对中取最小值。对于上述 $47$ 个序列，$144$ 条参考射线中有 $57$ 条的最小间距为正。唯一使最小间距最大的射线由 $(8,-1,-2,19)$ 表示，其最小间距为 $3240/430^2$。[单参考间距，`compare`，以及一对最近报告](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345004085)

`ARGUED` 对任意两份标签相同的报告，当且仅当每个数值通道的差至多为 $2\varepsilon$，两者的闭误差盒相交。此时两份报告的中点是共同的可能读数。所以，对上述四个检查点、$47$ 个序列和最优参考，保证在全部容许误差下唯一识别的充要条件是 $\varepsilon<81/9245$。[闭误差阈值和中点见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345004085)

`MODEL` 四个端点若读出相同，变化的参考还能分开两态吗？沿用本节刚列出的平方范数 $430$ 的等时路线，按所列顺序取四个检查点 $Q_0,\ldots,Q_3$。用它们作参考，比较同壳的 $x=(1,-2,8,-19)$ 与 $y=(2,1,-19,-8)$ 的射影保真度。再从 $Q_0$ 的可达类选初始参考射线 $r$，并选一枚在这次读出中保持固定的双侧门 $g(q)=h_a q\bar h_b/4$，按前面的整除规则反复执行。第 $n$ 拍把 $g^n r$ 分别与 $x,y$ 作平方内积，有差异便记 $f_n=1$，否则记零。 [四端点与参考射线制备](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345506914)

`ARGUED` 写 $h_a=1+u$，其中 $u$ 是虚部且 $u^2=-3$，则 $(1+u)^3=-8$，所以 $(h_a/2)^3=-1$。双侧的负号相消，故 $g^3=I$，$f_{n+3}=f_n$。 [双侧门的三拍恒等式](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-order-erased-spinor-gap)

`CERT` 将所列整数代表代入点积，两态分别给出 $(300,0,-215,-215)$ 与 $(300,0,215,215)$。平方再除以 $430^2$，四个检查点的射影保真度逐一相同。逐一计算 $Q_0$ 所在可达类的 $144$ 条射线与 $64$ 枚门的组合，所得 $f_0f_1f_2$ 恰为全部七个非零三比特字。 [四个代表与两态坐标见评论首段，门的枚举见 `replay()` 及 `counts` 断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345506914)

`MODEL` 给定已知实数截高 $X>2$。对正整数拍 $1\le n<X$ 取三角权 $w_n=\Lambda(n)(1-n/X)$，其中 $\Lambda$ 为冯·曼戈尔特函数，$D=\sum w_n>0$。仪器报告一个标量，其理想值为所有拍的加权平均 $R_f(X)=\sum_{1\le n<X}w_n f_{n\bmod3}/D$。用这份报告恢复三拍字，所有字共用同一截高，允许的加性误差为 $|e|\le\varepsilon$。 [三角权与单读数模型](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345572929)

`ARGUED` 记 $V=\sum_{3\mid n}w_n$、$C=\sum\chi_3(n)w_n$，其中 $\chi_3$ 是模三非主特征，在余数 $0,1,2$ 上依次取 $0,1,-1$。按余数分解可得 $R_{011}=1-V/D$、$R_{010}=(D+C-V)/(2D)$。对模一平凡特征和模三原始奇特征分别使用 Dudek、Grenié 和 Molteni 的积分显式公式，再除以 $X$。按钉版的经典 RH 与模三狄利克雷零点位置，非平凡零点项是 $-X^\rho/[\rho(\rho+1)]$ 的和。固定模数的零点计数为 $O(T\log T)$，这些系数的绝对值之和有限，余项为 $O(1+\log X/X)$。所以当 $X\to\infty$ 时，$D=X/2+O(\sqrt X)$、$C=O(\sqrt X)$。由于 $V$ 只含三的幂，有限几何级数给出 $V=\log X+O(1)$。因此 $011$ 漏读三的幂，份额为 $2\log X/X+O(1/X)$。$010$ 的读数为 $1/2+O(X^{-1/2})$，此式给出偏离 $1/2$ 的上界。钉版零点位置见 [@thm-ou-ch03-imported-rh]。 [积分显式公式，引理 2.1、式 (2.3)](https://arxiv.org/pdf/1606.08616v2#page=3) · [三角平滑与临界线推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345506914)

`CERT` 在 $X=5$，只有第 $2,3,4$ 拍获得正权。七种读数恰为 $\log k/\log144$，其中 $k=2,8,9,16,18,72,144$，相邻 $k$ 的最小比值为 $9/8$。 [截高五的 `values` 与精确比值断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345572929)

`ARGUED` 令 $r(X)$ 为七个三拍字的最小成对读数距离之半。各字的闭误差区间两两不交，恰当 $\varepsilon<r(X)$。在 $2<X\le4$ 时，第 $4$ 拍尚无正权，$100$ 与 $110$ 的读数相同。首个可区分七个字的整数截高为 $5$，此时容差的充要条件是 $\varepsilon<\log(9/8)/(2\log144)$。等号处，$k=8,9$ 的两种读数可共报中点。 [首个整数截高与锐闭盒半径](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345572929)

`CERT` 对这七个字和同一三角权，严格区间比较覆盖 $5\le X\le511$ 的 $507$ 个整数截高，每处比较 $21$ 对字，最大半间距在 $16$ 处，落在 $(0.052546090,0.052546091)$。实数证书将 $[4,16]\cup[17,512]$ 分为 $509$ 个闭区间，每段选出一对半间距在两端均小于 $0.053$ 的字。在 $[16,17]$ 内，两对半间距的交点 $X_*\in(16.2687675729977,16.2687675729978)$，交点的最小半间距落在 $(0.05420321935758,0.05420321935761)$。 [整数证书 `certificates()` 与极值断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345988966) · [实数证书 `exclude()` 与交点断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7346214507)

`ARGUED` 余下的截高用解析界处理。当 $X\ge512$ 时，比较仅第零位不同的 $001$ 与 $101$，得 $r(X)\le V/(2D)$。取 $m=\lfloor X/4\rfloor$，由中央二项式系数的逐素数赋值和最大项界，得 $D\ge m\log2-\tfrac12\log(2m+1)$。再用 $V\le\log X$，按 $2^k\le X<2^{k+1}$ 分段得 $r(X)\le10/246$。在相邻整数之间，各对字的带符号半间距是分母为正的一次分式，绝对值的最大值在端点取得。在 $[16,17]$ 内，字对 $110,001$ 的半间距严格增加，字对 $001,010$ 的半间距严格减少。$r(X)$ 处处不超过两条曲线的较小值，该上界仅在交点 $X_*$ 取最大值，证书保证 $r(X_*)$ 达到该上界。合并上述证书和全域论证，$r(X)$ 在整数截高上唯一最大于 $16$，约为 $0.052546091$，在全体实截高上唯一最大于 $X_*$。两个最优设置中，互补字 $001,110$ 都达到最小间距。因此在闭误差半径恰等于 $r(X)$ 时，两字均可报告 $1/2$。 [整数最优值与无限尾部](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345988966) · [实数交点的精确表达式与全域证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7346214507)

`MODEL` 沿用上面的七个三拍字、截高 $X>2$ 和权重 $w_n$。令 $a,b,c$ 是余数 $0,1,2$ 各自的归一化质量。选定起拍 $j$ 后，仪器报告 $R_j+e_j$，其中 $R_j=af_j+bf_{j+1}+cf_{j+2}$，下标按模三计算。各误差可独立取遍 $[-\varepsilon,\varepsilon]$。判别目标为未知字 $f$。预先选取起拍，再按已知 $X$ 选用一套对全部七字相同的存储权重。 [三种已标起拍与容差模型](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7350695767)

`ARGUED` 由上文的 $a=V/D$ 与 $b-c=C/D$ 得 $(a,b,c)\to(0,1/2,1/2)$。先只采集两个预定起拍，取 $j=0,1$。极限上同报须满足字差 $v_0=v_1=-v_2$，故唯一相撞的是 $001,110$。有限截高时该对的最大坐标差为 $\max(|1-2b|,|1-2c|)=a+|b-c|$，其余各对的最大坐标差在极限至少为 $1/2$。因此对所有充分大 $X$，两次曝光可以保证识别恰当且仅当 $\varepsilon<(a+|b-c|)/2$。此阈值趋于零。循环换标覆盖另两种预定起拍对。 [两起拍的闭误差推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7350695767)

`MODEL` 采集全部三个起拍，取 $\lambda_j\ge0,\sum_j\lambda_j=1$，只存 $Y=\sum_j\lambda_j(R_j+e_j)$。[三起拍凸组合协议](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7350695767)

`CERT` 在极限权 $(0,1/2,1/2)$、零误差及 $\lambda=(5,3,1)/9$ 下，将七个字的理想标量从小到大排序，得到 $(2,3,4,5,6,7,9)/9$，最小间距 $1/9$。 [有理数复算中的 w、lam、v 及间距断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7350695767)

`ARGUED` 令 $Kf=(R_0,R_1,R_2)^{\mathsf T}$，则理想报告是有效权 $y_{\rm eff}=K^{\mathsf T}\lambda$ 的非空子集和。极限 $K$ 的特征值为 $1,-1/2,-1/2$。故对所有充分大的有限 $X$，取 $\lambda=(K^{\mathsf T})^{-1}(2,3,4)^{\mathsf T}/9$ 仍得上述七个值，权重和为一，且由连续性三项均为正。将任意有效权排为 $u\le v\le z$，记最小间距为 $g$。若 $z\le1/2$，则 $v-u,z-v\ge g$ 给出 $z\ge1/3+g$，互补两字又给出 $1-2z\ge g$，故 $g\le1/9$。若 $z>1/2$，因 $z\le\max(a,b,c)<5/9$ 最终成立，互补两字的间距 $2z-1<1/9$。因此，要使绝对误差容限不随截高消失，三个预定起拍足够且必要。只存一个经校准的凸组合时，在所有充分大 $X$ 下，最佳阈值恰为 $\varepsilon<1/18$。凸权使合成误差恰好取遍 $[-\varepsilon,\varepsilon]$，等号处最近两字可报告同一中点。 [有限截高的校准与最优性证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7350695767)

`MODEL` 若同一仪器的三个起拍共用未知的加性零点，还能容许多大的误差？沿用同一截高的三角素数幂权。字母表取七个非零三拍字。上文的制备证书只覆盖平方范数 $430$ 的四个固定检查点、所列两隐态、$144$ 条可达射线及 $64$ 道双侧门（`CERT`）。 [七字制备复算 `replay()` 与 `counts` 断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345506914)三次带标签的报告是 $S_j=\sum_{k=0}^2w_k f_{j+k}+s+e_j$，下标按模三计算，$w=(a,b,c)$ 依次为余数类 $0,1,2$ 的归一化质量。一次判别只收到这组三次带标签的曝光。共同偏移 $s$ 可为任意实数，不同候选解释可以采用不同的 $s$。闭盒 $[-\epsilon,\epsilon]^3$ 中每个误差三元组都允许。比较两种存储方式：保留 $S_1-S_0,S_2-S_0$，或仅保留一个按已知权重固定的实线性组合。两种都采集三个带标签的起拍，判别目标均为未知字。 [共同零点与误差模型](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7351625191) 另有允许重排的采集方式。复算程序分别核对循环或任意重排下的字重、保留首拍标签时的七字分离半径，以及保首拍时的非线性标量存储。 [这三种协议的复算源码](https://github.com/the-omega-institute/trureturing-books/blob/b5e3a7d4cd4cec1c881ab5243c93fd9dcb1ebd95/books/omega-unification/replay/prime-exposure-quotient.py) 下载固定版本的脚本后，在保存目录运行 `python3 prime-exposure-quotient.py` 即可复算这三组输入。[完整源码、SHA-256 与运行结果](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7358387648)

`ARGUED` 设 $m,q,M$ 是从小到大排列的三权，$A=M-m>0$。两个差分保留报告模去共同平移后的全部信息。设 $K_{ji}=w_{i-j\bmod3}$，并记 $z=K(f-h)$。从 $f$ 的报告减去 $h$ 的报告，取零点之差 $s_f-s_h=-(\max_i z_i+\min_i z_i)/2$。这样最大与最小分量互为相反数，所得最大范数最小，等于极差的一半。两份误差之差恰好取遍 $[-2\epsilon,2\epsilon]^3$，所以首次允许共报的半径是极差的四分之一。全一字与单一位字或双一位字的理想差有极差 $A$。两个不同的同字重字给出两列之差。它包含一个绝对值为 $A$ 的分量，且三项之和为零，故极差至少为 $A$；跨两种非常字重时，去掉常数后，同一列的两倍有极差 $2A$，不同两列逐项相加有极差 $A$。所以最近字对的锐半径是 $r_2=A/4$。一个线性数若要消去未知零点，其三个系数之和必须为零；缩放至一范数为二后，其合成误差可取遍 $[-2\epsilon,2\epsilon]$。记这种单数存储的最优逐次曝光误差半径为 $r_1$。两种协议都要求实际误差界严格小于相应半径。 [七个字的距离与单线性读数的最优性](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7351625191)

`ARGUED` 令 $t=\min(q-m,M-q)/A$，$D_t=1-t+t^2$。损失倍数 $r_2/r_1$ 在 $0\le t\le1/3$ 为 $(3-2t)/D_t$，在 $1/3\le t\le1/2$ 为 $(2+t)/D_t$。写 $y=K^{\mathsf T}\lambda$，其中 $\lambda$ 为零和线性系数。七个理想标量是 $0,\pm y_i$。经置换和整体变号，$y=(x,z,-x-z)$，$0\le x\le z$，最小间距为 $\min(x,z-x)$。把间距归一为一即须 $x\ge1,z\ge x+1$。在零和面上，$L=(K^{\mathsf T})^{-1}$ 是循环矩阵。取负大坐标所在列的最小和最大元素对应的两行，它们在 $y$ 上的输出分别是 $x,z$ 的非负与非正系数线性式。第三项等于前两项和的相反数。因此 $\|Ly\|_\infty$ 随 $x,z$ 分别非减，每个排列的最小值在 $(1,2)$ 取到。对所有单位间距的排列，记 $B$ 为 $\|Ly\|_\infty$ 的最小值。三维零和向量满足 $\|\lambda\|_1=2\|\lambda\|_\infty$。把系数的一范数固定为二，最佳间距就是 $1/B$，两闭误差区间在间距等于 $4\epsilon$ 时相交，故 $r_1=1/(4B)$ 且 $r_2/r_1=AB$。三权减去同一常数，只给每个字的报告加一个可消去的共同偏移。除以 $A$ 同比缩放两个半径；循环换标与反向换标只重排七字和曝光，必要时将已归一的权逐项取补，又只改变符号及共同偏移。于是可把权化到 $(0,t,1)$。此时逆映射在零和面上就是按 $K$ 乘再除以 $D_t$，这是因为 $K^{\mathsf T}K=D_t I$ 在该面上成立。此时在零和面上只需比较 $(1,2,-3)$ 的两个循环排列类。两类输出的最大绝对值分别为 $\max(3-2t,2+t)$ 和 $3-t$。取较小者并除以 $D_t$ 就得到两段公式。其值在 $3$ 与 $10/3$ 之间。两权相等或相邻权差之比为 $1:2$（不计顺序）时达到下界，三权成非恒定等差数列时达到上界。均匀权下即使无误差也无法区分全部七字。 [分段公式与取等推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7351821057)

`ARGUED` 对于上文的素数权，由 [@thm-ou-ch03-imported-rh] 中经典 RH 与模三 Dirichlet GRH 的零点位置及上文的积分显式公式，$a=2\log X/X+O(1/X)$、$b-c=O(X^{-1/2})$。充分大 $X$ 时，$a$ 最小，$|b-c|$ 是较小的相邻权差，因此 $t=2|b-c|/(1-3a+|b-c|)=2|b-c|+O(1/X)$。代入第一段的展开 $r_2/r_1=3+t+O(t^2)$，得 $r_2/r_1=3+2|b-c|+O(1/X)$。 [素数投影展开](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7351821057)

`CERT` 回到自由选点，平方范数 $450$ 的四个端点给出另一条负直达内积的等时路线。直接代入

$$
Q_0=(-1,11,18,2),\quad Q_1=(1,5,10,18),\quad
Q_2=(-6,10,5,17),\quad Q_3=(-2,-2,-9,19).
$$

三条腿的重叠分子为 $270,400,270$，两个隔点分子均为 $240$，直达分子为 $-144$。两处转向均为直角，三条腿归一化重叠的乘积等于直弧绝对重叠 $8/25$。 [四点坐标与直接复算](https://github.com/the-omega-institute/trureturing-books/blob/cabf750f7237a63231250c6d6eb6dfe5c6377d16/books/omega-unification/zh/ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md?plain=1#L59-L64)

`MODEL` 若用实际零点目录选壳或制备，[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出目录中非平凡零点的位置。 [临界线输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

## 哪些对称性恰在直角处出现？ {#ou-native-projective-orthogonal-jump}

`ARGUED` 对两条有次序的无向输入直线，夹角恰好变为直角时，观测能识别的有理旋转可以改变。取 $A=(1,-1,1)$、$B_t=(1,-1,-2)+tA$，其中 $t$ 为有理数。每个 $t\ne0$ 时，两直线唯一的非恒等稳定子是绕 $(1,1,0)$ 的原生半转，故读数能判定未知有理旋转是否原生。到 $t=0$ 两线垂直，绕两条输入轴的半转都保持原读数，其原始旋子平方范数分别为三和六。同一个恒等读数此时也能由非原生旋转产生。另取 $A=(1,-1,0)$、$B_t=(1,1,-2)+tA$，公共法线的平方范数为三，属于禁止情形。每个 $t\ne0$ 都能区分原生群中的全部旋转，而在直角处，绕 $A$ 的原生半转造成精确重合。 [无向直线的稳定子计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332471063)

## 一个旋转可以多接近只改变一个输入的符号？ {#ou-native-projective-mixed-sign-tolerance}

`ARGUED` 符号歧义出现时的最小角容差也能求出。选有向单位代表 $a,b$，使 $0<\theta=\angle(a,b)<\pi/2$，并给其平面定向，使从 $a$ 到 $b$ 的短转动是逆时针的。在 $SO(3,\mathbb R)$ 上极小化 $Ra$ 与 $a$ 的夹角和 $Rb$ 与 $-b$ 的夹角中的较大者。两条读数的最大角误差最小值为 $\pi/2-\theta$。两个输入之间的角距离和两个带符号目标之间的角距离相差该值的两倍。在输入平面中，取 $a$ 与 $b$ 顺时针垂线的角平分线作轴，绕它半转即可达到此界。对有理输入轴，有理旋转达到此实数最小值的充要条件是 $\sin\theta$ 为有理数。其余情形下，有理旋转的稠密性给出相同的下确界，唯一的实最优旋转为无理旋转。[稳定子与混合符号的最小误差](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332471063)

## 两个有向输入的夹角收拢时，精度怎样变化？ {#ou-native-coalescing-input-power}

`ARGUED` 本节及接下来的三节使用同一坐标标架，取 $a=e_1$、$b=(\cos\beta)e_1+(\sin\beta)e_2$。候选旋转 $Q$ 的高度 $h$ 是其本原整数四元数代表的欧氏范数，代表元相差整体符号。给定目标旋转 $R$，两轴的误差取 $\max(\|Qa-Ra\|_2,\|Qb-Rb\|_2)$。固定 $R$，令夹角 $\beta$ 随原生高度预算 $H$ 改变。固定 $\sigma\ge0$，若夹角为 $H^{-\sigma}$ 弧度，则对 Haar 测度下几乎所有目标，在每个充分大的预算上，两条读数的最佳共同弦误差都满足
$$
             H^{-\min(2,(4+\sigma)/3)+o(1)}.
$$
固定正交输入保留完整标架的精度，误差幂次为 $4/3$。夹角取 $H^{-1}$ 时幂次为 $5/3$，夹角减至 $H^{-2}$ 或更小时，幂次达到单轴的 $2$。固定 $0<\beta\le\pi/2$ 时，双轴最大弦误差与完整标架算子弦误差之比的精确下界为 $\sin(\beta/2)$。处理变化的夹角时，证明用一个复行列式和一个实行列式控制成对近邻整旋子的数目，再用素数范数的旋转控制未覆盖的 Haar 测度。[误差幂次](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332411438) · [角度体积与畸变](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332247965)

## 黎曼猜想给出的斜率包络需要多精确的角向读数？ {#ou-native-rh-gram-precision}

`MODEL / ARGUED` 沿用[第 15.5.1 节的算术射线](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-1)。应用[经典 RH 的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，切比雪夫估计和有理近似误差给出 $|u_n-n|\le E_n=(7/8)\sqrt n\log^2 n+2$。该界用于 $n\ge5000$，而充分大的 $n$ 满足 $E_n\le n/2$。先考察独立的测量模型，其中 $n\ge2$ 已知，未知斜率 $u$ 满足 $|u-n|\le E$、$0<E\le n/2$。两条射线的有符号正弦与平方 Gram 读数为
$$
S_n(u)=\frac{u-n}{\sqrt{(1+n^2)(1+u^2)}},\qquad D_n(u)=S_n(u)^2.
$$

在斜率区间内，$S_n'(u)=(1+nu)/[\sqrt{1+n^2}(1+u^2)^{3/2}]\asymp n^{-2}$，常数独立于 $n,E$。若 $S_n$ 的绝对测量误差至多为 $\eta$，裁剪到可行读数后求逆，最坏斜率误差与 $\min(E,n^2\eta)$ 同阶。反过来，相距足够小常数倍 $\min(E,n^2\eta)$ 的两个斜率可以给出同一含误差读数。

若只测得误差至多为 $\delta$ 的 $D_n$，并保留一个无误的符号位，则裁剪、开方再求逆，最坏误差与 $\min(E,n^2\sqrt\delta)$ 同阶。下界取同为正号的 $u=n+d,n+2d$，其中 $d$ 为该量的足够小常数倍。二者的平方读数差至多为 $O(d^2/n^4)$，可落到同一测量值。若擦去符号位，区间内可以选出 $S_n$ 读数互为相反数的两个斜率，间隔与 $E$ 同阶，且精确平方读数相同。

代入 $E_n$，使最坏反演误差比黎曼猜想给出的斜率包络低一个渐近阶，平方读数绝对误差须为 $o(n^{-3}\log^4 n)$，有符号正弦误差须为 $o(n^{-3/2}\log^2 n)$。这里的误差下界适用于包络内的未知斜率测量。算术序列 $u_n$ 由最小公倍数的有理近似定义。[Gram 投影精度的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352077149)

### 固定有理参考 $(1,1)$ 能保留多少精度？ {#ou-native-rh-separated-gram}

`ARGUED`。沿用上文由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)导出的算术斜率包络。记 $L=n-E_n$、$U=n+E_n$。当 $n$ 充分大时，$L\ge n/2\ge\sqrt3$。相对固定有理射线 $(1,1)$，平方 Gram 读数为
$$
D(u)=\frac{(u-1)^2}{2(1+u^2)},\qquad
D'(u)=\frac{u^2-1}{(1+u^2)^2}.
$$
导数在包络内为正且与 $n^{-2}$ 同阶。绝对误差至多为 $\delta$ 时，把读数裁剪到可行区间再求逆，最坏误差至多为 $\min\{E_n,n^2\delta\}$ 的常数倍。任意参考角 $\theta$ 的读数 $\sin^2(\arctan u-\theta)$ 导数的绝对值至多为 $(1+u^2)^{-1}\le4/n^2$。因此可选两个间距与 $\min\{E_n,n^2\delta\}$ 同阶的斜率，使每条参考都能回复两个真实值的同一中点。即使后续参考取决于先前读数也一样。这给出未知斜率模型中的同阶下界。

有限噪声下，这条固定射线也接近最优。给定斜率间距 $h$，令 $V=U-h$、$A(u)=\arctan u$、$G(h)=\sin(A(U)-A(V))$。不限制参考时最大端点读数差为 $G(h)$。固定射线的读数差为
$$
D(U)-D(V)=G(h)\cos(\arctan(1/V)+\arctan(1/U)).
$$
由于 $U,V\ge n/2$，余弦因子至少为 $\cos(4/n)$。对不受限参考和有限参考分别应用精确的端点差判据，再用 $G$ 的凸性与 $G(0)=0$，可知固定射线的极小极大误差介于不受限误差与其 $\sec(4/n)=1+O(n^{-2})$ 倍之间。此界包括误差达到包络半径的情况。要把斜率恢复到 $o(E_n)$，需要 $\delta=o(n^{-3/2}\log^2 n)$。 [《OMEGA MATH》的精确散度界](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch06-bargmann-gram-spherical-trigonometry.md#ou-projective-spread-finite-reference-library)

### 有理参考能否校准共同的未知增益与偏置？ {#ou-native-rh-gram-gain-offset}

`MODEL / ARGUED`。沿用 $n\ge2$ 及 $0<E\le n/2$ 时的斜率包络 $[n-E,n+E]$，令 $A=\arctan u$。方位为 $\theta$ 的参考给出 $y_\theta=B+g\sin^2(A-\theta)$，其中固定的 $B\in\mathbb R$ 和 $g\ge g_*>0$ 均未知。每个读数的绝对误差至多为 $\delta$。三个固定有理参考给出斜率极小极大误差，其量级为
$$
\min\{E,n^2\delta/g_*\}.
$$
即使数据精确并可自适应选择第二个参考，两个参考也可能留下 $E$ 量级的误差。

取方位为 $0,\pi/2,\pi/4$ 的有理射线 $(1,0)$、$(0,1)$、$(1,1)$。两个线性组合
$$
X=y_{\pi/2}-y_0=g\cos(2A),\qquad
Y=y_0+y_{\pi/2}-2y_{\pi/4}=g\sin(2A)
$$
消去共同偏置。两个坐标的误差分别至多为 $2\delta$ 与 $4\delta$。精确数据下，$g=\sqrt{X^2+Y^2}$、$u=(g-X)/Y$。有噪声时，记实测二向量为 $z$，并令 $p(u)=(\cos(2\arctan u),\sin(2\arctan u))$。在允许区间内选择使 $z\cdot p(v)$ 最大的斜率 $v$。它也使 $p(v)$ 到 $z/g$ 的距离最小，故三角不等式给出 $|p(u)-p(v)|\le2\sqrt{20}\delta/g_*$。该弦长等于 $2|u-v|/\sqrt{(1+u^2)(1+v^2)}$，斜率误差遂至多为 $\sqrt{20}(1+(n+E)^2)\delta/g_*$。另可用包络中点给出最坏误差 $E$。两界一起覆盖较大噪声。为证任意读数数目的下界，固定 $B$ 及 $g=g_*$。对任一参考，关于 $u$ 的导数绝对值至多为 $4g_*/n^2$。取相距为 $\min\{E,n^2\delta/g_*\}$ 的充分小固定倍数的两个斜率。每次参考均可用中点读数同时拟合二者，包括根据前读数选择参考的情形。

对两次精确读数，先令共用的首读数为零。即便采用确定性自适应规则，此值也会固定第二个参考。写 $d_j(u)=\sin^2(\arctan u-\theta_j)$。若两个参考是同一条射影射线，对任意斜率取 $B=-g d_1(u)$，两次读数都可为零。其余情形有
$$
d_2(u)-d_1(u)=\sin(\theta_1-\theta_2)\sin(2\arctan u-\theta_1-\theta_2).
$$
$2\arctan u$ 的角区间长度小于 $\pi$，所以该差至多有一个零点。斜率区间有一个长度至少为 $E$ 的子区间，其内部差值非零且同号。在该内部取相距至少为 $E/2$ 的两个斜率。取同号的共用第二读数，模至少为二者差值模的较大者乘 $g_*$。各斜率的增益取该第二读数除以 $d_2(u)-d_1(u)$，再设 $B=-g d_1(u)$。所得两组读数完全相同，且两增益都满足先验。

对临界线输入所给的算术包络 $E=E_n$，若 $\delta/g_*=o(n^{-3/2}\log^2 n)$，三个经此校准的有理参考可将斜率恢复到 $o(E_n)$。这里使用射影射线的平方 Gram 读数。

### 三个聚拢的有理参考能否达到全角度的精度？ {#ou-native-rh-gram-clustered-references}

`MODEL / ARGUED`。沿用共同未知增益与偏置的模型，其中正整数 $n\ge5$，$0<E\le n/2$，$g_*>0$，每次读数的绝对误差至多为 $\delta\ge0$。考察两条斜率 $u,v$，写 $t(u)=\arctan(1/u)$，$p(t)=(-\cos2t,\sin2t)$ 和 $q_\theta=(\cos2\theta,\sin2\theta)$。两组理想读数之差为 $C-\mathbf d\cdot q_\theta/2$，其中 $\mathbf d=g p(t(u))-g' p(t(v))$，而两个偏置之差可令 $C$ 任取实数。在全角度上，对 $C$ 取最小后的最大差是 $\|\mathbf d\|_2/2$。再在 $g,g'\ge g_*$ 上取最小，得到 $g_*|\sin(t(u)-t(v))|$，因为
$$
\|\mathbf d\|_2^2=(g-g')^2+4gg'\sin^2(t(u)-t(v)),
$$
且 $g=g'=g_*$ 取等。

令 $t_0=t(n)$，$a=\arctan(E/(1+n(n-E)))$。整个斜率包络都满足 $|t(u)-t_0|\le a$。取角 $\omega$ 使 $2a\le\omega\le3a$ 且 $\tan\omega$ 为有理数。三个参考角为 $\theta_0+\pi/2,\theta_0+\omega,\theta_0-\omega$，其中 $\theta_0=\pi/4-t_0$。由 $\tan\theta_0=(n-1)/(n+1)$ 及正切加法公式，三个参考都是有理射线。三个双角方向是同一单位圆上的不同点，故精确读数确定偏置与两个双角坐标。

写 $r=q_{\theta_0}$。两个靠近 $r$ 的双角方向与 $-r$ 相减，分别给出 $2\cos\omega$ 倍的两个单位向量，其方向相对 $r$ 为 $\pm\omega$。对 $t=t(u)>t'=t(v)$，令 $m=(t+t')/2$、$\Delta=t-t'$。单位向量 $p'(m)/2$ 相对 $r$ 偏转 $-2(m-t_0)$，因此夹在这两个单位向量之间。沿 $r$ 的坐标给出一个非负线性组合，其两个系数之和至多为 $\sec\omega$。于是三参考的双角读数极差至少为 $2\cos^2\omega$ 倍的 $\mathbf d\cdot p'(m)/2$。这个投影恰为 $(g+g')\sin\Delta$，与增益之差无关。优化共同常数 $C$ 后，最大读数差为双角读数极差的四分之一。因此两斜率的三参考最小差至少为 $g_*\cos^2\omega\sin\Delta$。

设 $U=n+E$，$G(h)=g_*\sin(\arctan U-\arctan(U-h))$。在斜率差固定为 $h$ 的所有候选配对中，全角度读数差的最小值为 $G(h)$，对应包络上端。令 $h_*$ 为满足 $G(h)\le2\delta$ 的最大 $h\in[0,2E]$。这对斜率可以在每个参考上给出相同的中点读数，因而任意自适应策略的最坏误差至少为 $h_*/2$。反过来，与任一组三参考含噪读数相容的斜率，其直径至多 $h_*\sec^2\omega$。这是因为 $G$ 在包络内递增且凸，$G(0)=0$，未饱和时 $G(h_*)=2\delta$。凸性可由 $V=U-h$ 及 $\Delta=\arctan U-\arctan V$ 时 $G''(h)=g_*(2V\cos\Delta-\sin\Delta)/(1+V^2)^2>0$ 直接检验。取相容斜率上下确界的中点，最坏误差至多为 $\min\{E,h_*\sec^2\omega/2\}$。由于 $\omega\le3a=O(E/n^2)$，相对因子至多为 $1+O(E^2/n^4)$。若 $2\delta\ge G(2E)$，两端斜率给出共同读数，最坏误差恰为 $E$。

## 可以异常精确逼近的旋转目标集有多大？ {#ou-native-coalescing-input-dimension}

`ARGUED` 在上面的固定坐标标架中取 $\sigma\ge0$，按通常的旋转角度量计算 Hausdorff 维数。对每个候选旋转按它自己的高度 $h$ 取夹角 $h^{-\sigma}$，要求两输入的最大弦误差无穷多次小于 $h^{-\tau}$，其中 $\tau>0$。令 $v=\max(0,\tau-\sigma)$，则目标集的 Hausdorff 维数为 $\min(3,4/v,1+(4-v)/\tau)$，约定 $4/0=+\infty$。原生旋转与全部有理旋转给出相同的维数。局部看，第一条轴的读数提供两个宽度为 $h^{-\tau}$ 量级的坐标，剩余旋转相位给出第三个坐标，其宽度的幂次为 $h^{-v}$。[维数与矩形质量转移](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332423515)

## 在反平方临界开角处，两种精度怎样区分？ {#ou-native-critical-opening-log-laws}

`ARGUED` 当夹角按高度的平方反比收拢时，同一预算内的典型误差与目标在无穷多个高度能达到的误差有各自的对数阈值。取 $\beta(h)=h^{-2}(\log h)^b$，原生群记 $\delta=1/2$，全部有理旋转记 $\delta=0$。若对每个候选按它自己的高度 $h$ 选择夹角，则对 Haar 测度下几乎所有目标，两条有向读数无穷多次达到最大弦误差 $<h^{-2}(\log h)^{-a}$ 的充要条件是
$$
 a\le\min\left(\frac{1-\delta}{2},\frac{1-\delta-b}{3}\right).
$$
若两条轴按最终预算 $H$ 固定，再选取高度不超过 $H$ 的全部候选，则最佳误差的任一固定分位数（分位概率介于零与一之间）都与 $H^{-2}(\log H)^g$ 同阶，其中 $g=\max(\delta/2,(\delta+b)/3)$。特别地，在夹角 $h^{-2}$ 下，无穷次命中的端点对原生旋转是 $a=1/6$，对全部有理旋转是 $a=1/3$。在同一给定预算内，两者的分位数中 $\log H$ 的幂次分别为 $1/4$ 和零。[临界夹角的对数阈值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332523828)

## 达到临界开角前，怎样用对数幂区分两类门？ {#ou-native-slow-opening-log-law}

`ARGUED` 固定 $0\le\sigma<2$，在每个候选自身的原始旋子高度 $h$ 取开角 $h^{-\sigma}$。对 Haar 几乎处处的目标旋转，双轴最大弦误差小于 $h^{-(4+\sigma)/3}(\log h)^{-a}$ 的候选有无穷多个，原生门恰需 $a\le1/6$，全部有理旋转恰需 $a\le1/3$。在同一预算 $H$ 和同一目标下，两组候选统一采用开角 $H^{-\sigma}$，则原生与全有理最佳误差比的对数除以 $\log\log H$ 依概率趋于 $1/6$。 [收拢双轴的对数律](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332564496)

## Dirichlet 零点定位怎样选出指定同余类中的原生素数壳？ {#ou-native-grh-progression-shell}

`ARGUED` 仓库中已验证的 Dirichlet 零点位置结论可用于在指定算术级数中选取旋子素数壳。令 $X=3H^2/4,\ Y=H^2/4$。取四的倍数 $q$ 和其中满足 $a\equiv1\bmod4$ 的既约剩余类。若 $X\ge(23\varphi(q)\log q)^2,\ Y\ge\varphi(q)(\log X+8)\sqrt X$，则由 Dudek、Grenié 和 Molteni 的短区间定理，该类中存在 $H^2/2<p<H^2$ 的素数。该壳由欧氏高度为 $\sqrt p$ 的本原整数旋子构成。其 $4(p+1)$ 个原生旋转将第一坐标向量 $e_1$ 映到恰好 $2p$ 个不同的有向读数。例如 $H=1000,q=20,a=1$ 可取 $p=500041$，得到 $2000168$ 个旋转、$1000082$ 个方向。 钉版官方 Mathlib 后端对 `LFunction_eq_zero_re_of_isPrimitive` 记录的公理为 `Classical.choice`、`Quot.sound` 和 `propext`。该声明覆盖每个正导子的本原特征，断定实部严格介于零与一的零点位于临界线上。 [钉版 Lean 定理](https://github.com/the-omega-institute/trureturing/blob/9a55199d10c44245480ca1bb7c7110aa9a7e70bb/D5/S3/Zeros/GRH.lean#L26) · [公理记录](https://github.com/the-omega-institute/trureturing/blob/9a55199d10c44245480ca1bb7c7110aa9a7e70bb/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json) · [短区间定理](https://arxiv.org/abs/1606.08616)

## 选定的素数壳可以达到怎样的双轴精度？ {#ou-native-prime-shell-two-readings}

`ARGUED` 若两条有向输入轴的夹角为 $\beta\in[0,\pi/2]$，则按 $SO(3)$ 上的 Haar 概率抽取目标，只在这一个壳上选取最佳旋转。对每个固定分位概率 $u\in(0,1)$，两条读数的最大弦误差的 $u$ 分位数都与 $\max(p^{-1/2},(\sin\beta/p)^{1/3})$ 同阶。短区间定理给出可用的素数壳，对归一化的壳 Hecke 算子使用 Parzanchevski–Sarnak 的 Ramanujan 估计，结合双读数球的体积即可控制角覆盖。[Hecke 算子的归一化](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331965057)所引用的 Lean 结果给出所有导子下本原 Dirichlet 特征在临界带中的零点位置；选壳与角精度估计使用已发表的解析定理。[同余类条件、壳与误差分位数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332671377)

## 模七特征怎样改变镜像壳层的平面读数？ {#ou-mod-seven-mirror-shell-projections}

`MODEL` 前面先选定素数旋子壳，再比较两轴读数的角精度。现在取附录中两套七格铺砌在平方范数五处的镜像壳层 $A=\{\pm(2,-1,0),\pm(0,2,-1),\pm(-1,0,2)\}$ 与 $B$，交换 $A$ 的前两轴就得到 $B$。令 $\chi$ 为模七二次特征，在 $1,2,4$ 上取 $+1$，在 $3,5,6$ 上取 $-1$，在七的倍数上取零。对 $X\ge2$，从全部素数幂 $p^k\le X$（$p\ne7,\ k\ge1$）中按 $\log p$ 的相对权重抽取一次。按 $\chi(p^k)=\chi(p)^k$ 的符号选壳，再从该壳均匀抽取一点。第一种制备正号取 $A$、负号取 $B$，第二种制备对调两壳。仪器只报告该点在共同标定的过原点平面 $P=n^\perp$ 上的精确正交投影。[镜像壳层](appendix-a-complementary-calibration-design.md#ou-bilateral-registered-chair-observer) · [素数幂制备规则](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7358807476) · [共标定投影仪器](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357846853)

`ARGUED` 令 $T=\sum_{m\le X,\,7\nmid m}\Lambda(m)$，$D=\sum_{m\le X}\Lambda(m)\chi(m)$。$\Lambda$ 是冯·曼戈尔特函数。素数幂 $2$ 保证 $T\ge\log 2>0$。正负事件的未归一化权重分别是 $(T+D)/2$ 和 $(T-D)/2$。记 $U_A,U_B$ 为两个均匀壳层的投影分布。按 $T$ 归一化后，两份混合分布之差为 $(D/T)(U_A-U_B)$，所以总变差恰为 $v(P)|D|/T$，其中 $v(P)=d_{\rm TV}(U_A,U_B)$。两壳不相交，跨壳两点的投影重合当且仅当它们的差平行于法向。因此 $36$ 个跨壳差已给出全部可能重合的方向，其余方向两份投影分布的支撑集不相交，故 $v(P)=1$。若两壳投影到各点的计数分别为 $c_A(u),c_B(u)$，则 $v(P)=1-\frac16\sum_u\min\{c_A(u),c_B(u)\}$。[投影重合判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357846853) · [交换制备与总变差推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7358807476)

`CERT` 输入为上述两个六点整数壳层。遍历 $36$ 个跨壳差，将平行向量视为同一法向，共得十二个方向。对每个法向 $n$，以 $a\times n$ 作投影的等值检验，逐值取两壳计数较小者并求和。$(1,-1,0)$ 的排列给出三个方向，重合份数均为六，故 $v(P)=0$。$(1,1,0),(4,-1,-1),(1,1,-1)$ 的排列给出九个方向，重合份数均为二，故 $v(P)=2/3$。计数适用于这对六点壳层在共标定平面上的精确正交投影。[十二个无向法向的整数复算](appendix-a-complementary-calibration-design.md#ou-seven-chair-shadow-integer-replay)

`ARGUED` [@thm-ou-ch03-imported-rh] 中的冻结定理给出模七的 Dirichlet GRH 与模一的经典 RH。Ernvall-Hytönen 与 Palojärvi 的定理 3 按 $\log p$ 计入每个素数幂，对模七的六个既约类分别给出主项 $X/6$ 和误差 $O(\sqrt X\log^2 X)$。相加得 $T=X+O(\sqrt X\log^2 X)$，按 $\chi$ 加权则六个主项相消，得 $D=O(\sqrt X\log^2 X)$。故该制备与仪器下两份读数的总变差在 $X\to\infty$ 时为 $O(v(P)\log^2 X/\sqrt X)$。[Ernvall-Hytönen 与 Palojärvi，定理 3](https://arxiv.org/pdf/2003.01925v4#page=2)

### 有界读数误差下，素数钟的两类权重差还剩多少？ {#ou-complementary-prime-clock-transport}

`MODEL` 固定非空有限奇素数集 $S$ 与相反的二次特征表 $\sigma,-\sigma$。令 $Q=\prod_{\ell\in S}\ell$，取与 $Q$ 互素且特征表为这两者之一的素数幂 $n=p^k\le X$，每项按 $\log p$ 加权。两类总权为 $T_+,T_-$，在分母为正时记 $b=|T_+-T_-|/(T_++T_-)$。选两条欧氏高度至多为 $H$ 的本原整射线，使各自平方范数在除尽每个 $\ell$ 的幂后具有这两种符号表。一份制备按抽得的符号表选射线，另一份交换两条编码射线。两份制备共用九条探针，每个 Hurwitz 正交基取三条。两份读数的距离取九项均方根差。仪器可在理想报告的闭半径 $\epsilon$ 球内任意输出，同一编码射线在两份制备中使用同一输出分布。[制备与观测约定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360064009)

`ARGUED` 若两份理想报告相距 $d$，两种制备的输出律之间，最小平均运输距离 $W_1$ 恰为 $b\max(d-2\epsilon,0)$。误差球不交时，沿两球心连线比较报告的均值，差的绝对值至少为此数。将两份报告各向对方移 $\epsilon$，只需搬运质量 $b$，正好达到下界。两球相交后可共用中点。[运输距离的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360064009)

`ARGUED` 当高度至多为 $H$ 的两类编码均非空时，记它们之间的最小理想报告距离为 $\Delta(H)$。固定 $S$ 和符号表时，两类在充分大的 $H$ 均非空，且 $H^2\Delta(H)\to1/3$。若两条整射线的二阶子式平方和至少为二，九探针的角距界给出 $1/(3H^2)$ 的下界。若该和为一，输入同在坐标平面中，直接计算给出相同下界。在含缺失坐标轴的平面内，射线 $(m+1,m)$ 与 $(m,m-1)$ 在 $m\to\infty$ 时使报告距离渐近达到下界 $1/(3H^2)$，其中 $H$ 为两者中较大的高度。两平方范数的乘积为 $4m^4+1$。逐个素数选定 $m$ 的同余条件并用中国剩余定理拼合，就能按指定次序得到相反符号。因此在所有容许编码和共同仪器上，最小运输距离为 $b\max(\Delta(H)-2\epsilon,0)$。[九探针角距界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359875399) · [整数子式与逐素数构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359949403)

`ARGUED` 固定 $S$ 时，[引入的零点定位定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) 给出 $Q$ 及其各因子模下的 GRH，包括模一的经典输入。由 Ernvall-Hytönen 与 Palojärvi 定理 3 的既约类估计，每种符号表的质量都是 $X/2^{|S|}+O_S(\sqrt X\log^2 X)$，因为恰有 $\varphi(Q)/2^{|S|}$ 个既约类给出指定符号表。因此 $b=O_S(\log^2 X/\sqrt X)$。这项算术界控制总体权重，$\Delta(H)$ 则取决于编码高度。[既约类估计](https://arxiv.org/pdf/2003.01925v4#page=2) · [符号表权重恒等式](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360064009)

### 几份同一射线的制备能显出素数钟的权重差？ {#ou-prime-clock-joint-copy-readout}

`MODEL` 沿用上面的两张相反特征表与权重差 $b$，总权须为正。第一种制备约定用第一类选十二条 Hurwitz 原生射线 $A=\{[e_i]:0\le i\le3\}\cup\{[(1,\pm1,\pm1,\pm1)]\}$，用第二类选十二条二坐标射线 $B=\{[e_i\pm e_j]:0\le i<j\le3\}$。族的选择只使用抽到的特征表。另一种制备交换两族。给两种制备相同的先验。每次在指定族中均匀抽一条射线，按单位代表制备同一纯态的 $n$ 重张量积。观察者通过任意联合测量判断使用了哪种制备。 [均匀抽样与制备约定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361229393)

`CERT` 对上述两组各十二条射线的单位代表取均匀平均，两族具有相同的二阶和四阶张量矩。因此观察者收到一份或两份时，两种制备的密度矩阵相同。三份时令 $M=16(\rho_{A,3}-\rho_{B,3})$，其中 $\rho_{F,3}$ 是族 $F$ 内对同一射线三重张量积取均匀混合所得的密度矩阵。精确有理矩阵满足 $M^3=M$、$\operatorname{tr}M=0$、$\operatorname{tr}M^2=16$，故三个副本的两族密度差各有八个 $+1/16$ 和 $-1/16$ 特征值。[精确有理程序 replay() 中的等矩与 64 维谱断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361229393)

`ARGUED` 交换编码使两种混合态之差等于族间密度差乘以带符号的权重差，后者的绝对值为 $b$。由等先验的迹范数公式，取差矩阵的正谱投影及其补，最优猜对率在一、两份时为 $1/2$，三份时恰为 $1/2+b/4$，故在 $b>0$ 时三份首次可区分。固定非空有限奇素数集 $S$ 并令 $X\to\infty$，前述 GRH 权重估计给出优势 $O_S(\log^2X/\sqrt X)$。若每一份都重新独立抽射线，每族的单份混合均为 $I/4$，任意份数的联合态也相同。[Watrous 定理 3.4](https://cs.uwaterloo.ca/~watrous/TQI/TQI.3.pdf#page=5) · [既约类估计，定理 3](https://arxiv.org/pdf/2003.01925v4#page=2)

`MODEL` 用门地址制备时，仍按上面的两种编码选族，在每族固定一个种子。每步在 $64$ 个带标号的双侧有理门地址中独立均匀抽取一个，施行 $q\mapsto h_aq\bar h_b/4$，其中 $h_a,h_b$ 各取 $(1,\pm1,\pm1,\pm1)$ 的八种取值。保留全部射影输出。每次试验只抽一条门词，施于分别制备的两份同一种子。制备端留存门词，观察者只收到两份输出纯态。 [门制备与观察约定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361277923)

`CERT` 对上述两族的每条输入射线逐一枚举全部 $64$ 个地址，共 $1,536$ 个门作用。每族分成三个正交基，种子所在基的每条目标射线一步各有八个地址，其他八条各有四个。九对跨族基的双副本内积表经行列重排均由两个 $2\times2$ 的全 $1/2$ 块组成，其余项为零。 [整数程序 replay() 中的门像计数和九对基的重叠断言](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361277923)

`ARGUED` 设 $J$ 为族内均分，$K$ 为每个基内均分。由上述门像计数，一步转移为 $P=J+(K-J)/4$。因 $JK=KJ=J$ 且 $J,K$ 均幂等，整数 $t\ge1$ 步后的分布为 $(1-4^{-t})U_F+4^{-t}U_C$，其中 $U_F$ 是族内均匀律，$U_C$ 是初始基内均匀律。两族的均匀双副本态相等，剩余差由两种子的初始基贡献。跨族基的内积表有两个奇异值为一、两个为零。两组双副本向量的张成空间共享两维，各自余下的两维互相正交。各基的均匀态是相应投影的四分之一，故两态之差具有两个 $+1/4$ 和两个 $-1/4$ 特征值，迹范数为一。按同一条门词制备两份并沿用等先验交换编码，最优猜对率为 $1/2+b4^{-t}/4$。 [基间谱与有限步推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361277923) · [等先验最优二元测量](https://cs.uwaterloo.ca/~watrous/TQI/TQI.3.pdf#page=5)

`MODEL` 若要精确均匀制备，一次门抽样落回初始基时以一半概率接受，其余全收。拒绝后从原种子重新独立抽样。 `ARGUED` 初始基内外每条射线的单次接受质量均为 $1/16$，故接受后的射线在族内均匀，总接受率为 $3/4$，平均需 $4/3$ 次门抽样。 [接受规则及其推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361277923)

## 两腿总长取何值时，交换次序仍能保持原生门字典？ {#ou-small-arc-native-observers}

两腿总长为 $L=\pi/4$ 或 $L=\pi/2$ 时，正向换序标架保留全部 64 个原生门址。[标架分类与例外分割比](appendix-a-rational-orthogonal-gates.md#ou-variable-scale-native-observer-details)

### 同一射线的两个整代表，能通过相同的门吗？ {#ou-native-integer-gate-parity}

`MODEL` 寄存器保存非零整四元组 $q$。每一对卦地址尝试 $h_aq\bar h_b/4$，四个坐标均为整数时才通过，并保存所得整四元组，供下步作同一检验。观察者可读到通过标志以及通过后的射影射线。设 $e(q)=\|q\|^2\bmod 2$。

`CERT` 左右卦三爻的汉明距离为偶数时，$32$ 个门各为带符号置换矩阵；距离为奇数时，另外 $32$ 个门的每项均为 $\pm1/2$。可对四个坐标基向量逐门求像，并交叉检查全部 $64\times4^4$ 个地址与模四输入组合。[整数门矩阵与余数核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361388244)

`ARGUED` 对一个奇类门，每个输出坐标是四项带符号整坐标和的一半。各和的奇偶性均为 $\sum_iq_i\bmod 2=e(q)$。故偶范数时六十四个门全部通过，奇范数时恰有三十二个偶类门通过。门保范数，相同射线的两代表经同一通过门后的射线也相同。归纳可知，给定射线和这一位就确定了按过去结果选址的任意有限通过记录与射线记录。同一射线上若能取到两种位值，试任一奇类门，一次即分开。只有本原整代表范数为奇数的射线会出现这两种位值。[充分性与必要性](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361388244)

`MODEL / ARGUED` 取同一射线的两种初值 $e_0$ 与 $2e_0$，等先验。每一步均匀抽址，拒绝后在原状态重抽，进行 $t\ge1$ 个通过步骤。若观察者只拿到同一终态射线制备的纯态副本，单份的最优猜对率为 $1/2$，两份的为 $1/2+(1-4^{-t})/4$。小初值始终留在四条坐标轴，大初值可遍历三组原生正交基。每个基的单份混合皆为 $I/4$，两份副本能分辨基间余下的差别。[整范数壳、重试与双副本读出](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361309786)

## 隐藏原生标架后，还能分辨哪些换序效应？ {#ou-native-orbit-circle}

`MODEL / ARGUED` 取两腿总长 $L=\pi/2$。在此标定下，两种次序的单位端点为 $Q_\epsilon(s)=(\sin s,1-\cos s,1+\cos s,\epsilon\sin s)/2$，其中 $0\le s\le\pi$，$\epsilon=\pm1$。 允许观察者使用原生门生成的 288 个标架变换。对于两条标定端点弧 $Q_\epsilon(s)$，其中次序 $\epsilon=\pm1$、$0\le s\le\pi$，取 $y=\epsilon\cos(2s)$，并将坐标区间的 $-1$ 与 $1$ 认同，就能给每条原生轨道唯一编号。按时间次序施加门址 $1,55$，可在正序路线上把 $s$ 与 $\pi-s$ 认同。对 $0\le s\le\pi/2$，门址 $5$ 把正序的 $s$ 送到反序的 $\pi/2-s$。这个四分之一周区间的两个端点都是 Hurwitz 单位，属于同一轨道。在区间内部，Hurwitz 不变六次矩确定 $|y|$，短根线性形式之积 $D$ 确定非零 $y$ 的符号。所得拓扑圆上的每个点恰代表一条原生轨道。[轨道分类与门字恒等式](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321234357)

这两种制备在同一圆上有不同的概率密度。给定正频率 $\gamma$ 与指数钟速率 $A$，直达制备取正序端点，成对制备对每个保留的端点只选择一次次序，给定频率与折叠角后，两种次序的条件概率均为 $1/2$。判据 $D>0$ 在每个频率上都使两种轨道律的事件概率差达到最大。取临界线定理 [@thm-ou-ch03-imported-rh] 为输入，按逆平方加权的全体正零点取样，总变差为 $\frac12\mathbb E[1-\operatorname{sech}(\pi A/(4\gamma))]$，取值在 $(0.0102968735575984499630,0.0102968735575984499635)$。若重复对同一端点进行射线观测，并始终保留同一个均匀抽取的隐藏原生标架，可以逼近这个值。每个固定有限观测次数可达到的距离都更小。在两种制备先验等概率时，若一种观测给出的总变差为 $V$，最优判对概率就是 $(1+V)/2$。[折叠密度、射线重构与 xi 区间核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321234357) · [轨道区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b8bff4bbc57952c8edc73dfb745ca44b12835772/experiments/ch39-omega-research/replay/native-axis-order/native-orbit-circle.py)

在四元数坐标 $(w,x_1,x_2,x_3)$ 中，取[原生门标架分类](appendix-a-rational-orthogonal-gates.md#ou-variable-scale-native-observer-details)中的短根乘积 $D=w x_1x_2x_3\prod_{e,f,g=\pm1}(w+ex_1+fx_2+gx_3)$。在两个有序端点上，$D(Q_\epsilon)=\epsilon\sin^4(2s)\cos(2s)/256$。令 $t=\arccos y$，$a=A/(2\gamma)$，则直达制备在 $t$ 处的密度为 $a\cosh(a(\pi-t))/\sinh(\pi a)$。逆序密度由它关于 $\pi/2$ 反射得到。对每个正频率，直达密度大于反射密度的区间都是 $0<t<\pi/2$。在该区间积分即得上述最优事件及总变差。

给定单位参考 $p$，一次射线测量命中的概率是 $\langle p,q\rangle^2$。重复测量使用同一单位端点 $q$ 的独立副本，始终保留同一个独立均匀抽取的原生标架。给定端点与标架，每次所选参考确定当前读数的命中概率，试验使用独立随机数。 最少需要联合使用六次观测的结果，才能区分两种制备的读数分布。短根乘积的坐标次数为十二。次数低于十二的标量原生不变多项式，在二十四胞体的全部对称下均保持不变，其中有一个标架变换可在相同角度把正序端点送到反序。因此，前五次观测的所有二元序列在两种制备下均同分布。即使允许根据先前读数改变单位参考，最优六次试验仍可重复使用同一个校准种子，仅保留命中次数的奇偶位。对于同一零点律，其总变差在 $(0.00001850088309121661189897464,0.00001850088309121661189897465)$。取 $0$ 与 $z^3-12z^2+36z-24$ 的三个根，各自除以十二后取带符号平方根，再撤销把 $D$ 化为范德蒙德乘积的正交坐标变换，即得最优种子。[六次观测的阈值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320973759) · [最优校准与命中奇偶位](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321197177) · [六测最优值复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b8bff4bbc57952c8edc73dfb745ca44b12835772/experiments/ch39-omega-research/replay/native-axis-order/native-optimal-parity.py)

观测剩余次序差异所需的精度来自弧的接触方式。在轨道坐标区间认同的端点，依时间次序施加门址 $1,65$，两条符号分支的切向会对齐。同一相位 $s$ 下，两旋子的距离变为 $1-\cos s$。即使另外优化对侧分支的相位，距离仍按 $s^2$ 缩小。在完整正零点钟下，最优 $n$ 次观测总变差距离轨道总变差的差额因而是 $n^{-1/4}$ 量级。下界允许依据前次读数选择任意单位参考，上界仅用原生 Hurwitz 射线作层析重构。[二阶接触、统计界与门字核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321434780) · [切向对齐复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b8bff4bbc57952c8edc73dfb745ca44b12835772/experiments/ch39-omega-research/replay/native-axis-order/native-orbit-contact.py)

## 投影到原生轨道圆以后，还能读出哪些谱信息？ {#ou-native-orbit-spectrum}

`ARGUED / CERT` 令 $x=A/\gamma$ 为钟速率与正频率之比。圆上一点的坐标是 $y=\epsilon\cos(2s)$，区间两端认同。对每个有限正速率，折叠角均有密度，故粘合点的概率为零，混合后亦然。在此点给奇数阶切比雪夫多项式指定任意值，都得到同一总体均值。它的偶数阶切比雪夫矩满足 $\mathbb E T_{2k}(y)=\mathbb E[x^2/(x^2+16k^2)]$，可确定 $x$ 在 $(0,\infty)$ 上的完整分布。即使根据已实现的折叠角度选择次序 $\epsilon$，这一恢复仍然成立。对于按逆平方加权的正零点律，取 $A=(\sum_i\gamma_i^{-2})^{-1/2}$，以 $m_\gamma$ 表示解析重数。原子 $x$ 的质量等于 $m_\gamma x^2$，因此精确总体观测给出归一化零点高度及其整数重数。另给一个独立尺度就能确定绝对高度。若给定频率后角度与次序独立，记 $b(x)=2\Pr(\text{正序}\mid x)-1$，以 $\mu$ 表示速率比的分布。对奇数 $n$，$T_n$ 的矩等于 $x^2/(x^2+4n^2)$ 对 $b(x)\,d\mu(x)$ 的积分。全体奇数阶矩合起来确定几乎每个频率上的正序概率。[变换唯一性、尺度与 xi 核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321670163) · [谱矩与有限反例复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b8bff4bbc57952c8edc73dfb745ca44b12835772/experiments/ch39-omega-research/replay/native-axis-order/orbit-spectrum-identification.py)

给定全体正偶数阶或全体正奇数阶的子列，可在右半平面作变换 $H_\lambda(z)=\int x^2z/(x^2+z^2)\,d\lambda(x)$ 来证明唯一性。对有限正测度有 $\operatorname{Re}H_\lambda\ge0$。若两个这样的测度在相应子列上的读数相同，则两者的有界 Cayley 变换在该子列的 $z=2n$ 处相同。映到单位圆盘后，因 $\sum_n 2/(2n+1)$ 发散，这些采样点违反 Blaschke 条件。因此变换在整个右半平面相同，再由 Stieltjes 变换的唯一性恢复测度。对奇数阶数据，将同一论证用于带符号差测度的正部和负部。逆平方零点律的二阶和四阶谐波分别为 $0.00430692514294113707\ldots$ 和 $0.00108516108685975824\ldots$。有限多个读数可以在支撑不交的两种速率律上精确相同。第一种在 $x=2,4$ 处取概率 $119/151,32/151$，第二种在 $x=1,3$ 处取概率 $1547/4832,3285/4832$。二阶、四阶谐波逐项相同，而六阶谐波相差的绝对值为 $4032/13771955$。

允许次序依赖角度时，同一轨道律可以对应相距很远的正序概率。令 $f$ 为直达制备在坐标 $t=\arccos y$ 上的密度，记 $f^R(t)=f(\pi-t)$，以 $g$ 表示观测密度。若 $g+g^R=f+f^R$，可实现的正序先验恰是 $[\operatorname{TV}(g,f^R),\,1-\operatorname{TV}(g,f)]$。写出分给正序的质量密度 $h$，就可将其夹在 $(g-f^R)_+$ 与 $\min(f,g)$ 之间，两个端值都满足 $g=h+f^R-h^R$。在实际正零点律上，独立公平选序产生的精确报告也可由约 $0.01029687$ 到 $0.98970313$ 之间的任一正序先验实现。[正序先验的精确可辨区间](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321677558)

## 单个素数壳会错过哪些目标旋转？ {#ou-native-prime-shell-radial-gap}

`MODEL / ARGUED` 固定模四余一的素数 $p$，取所有平方范数为 $p$ 的整数四元数代表的旋转，相差整体符号的计作同一旋转。对目标旋转 $T$ 和夹角为 $\beta$ 的两根有向单位输入轴，用一个壳上旋转同时逼近两个目标像，记两根轴上较大弦误差的最小值为 $D$。令 $m=\lfloor\sqrt p\rfloor$，取 $a_j=2\arccos((m-j)/\sqrt p)$，其中 $j=0,1$。整数旋子的标量坐标只能取整数，所以壳上的旋转角避开整个区间 $(a_0,a_1)$。取这个区间的中间一半，按 Haar 测度均匀抽取的目标落入该环带的概率与 $p^{-3/4}$ 同阶。用夹角 $0<\beta\le\pi/2$ 的两根有向轴观测，每个这样的目标都有至少 $2\sin((a_1-a_0)/8)\sin(\beta/2)$ 的最大弦长误差。固定开角时，这个下界与 $p^{-1/4}$ 同阶，误差中位数则与 $p^{-1/3}$ 同阶。取 $p=500041$ 和两根正交轴，环带的概率为 $0.0000350055\ldots$，显式误差下界为 $0.01311258\ldots$。[径向空隙与 Haar 测度](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332930104)

## 哪些误差矩能测出径向空隙？ {#ou-native-prime-shell-error-moments}

`MODEL / ARGUED` 固定 $0<\beta\le\pi/2$，按 Haar 测度均匀抽取目标旋转。单壳方差和双轴误差球体积给出 $\Pr(D>r)\ll_\beta\min(1,1/(pr^3))$，其中 $0<r\le1/4$。积分 $kr^{k-1}\Pr(D>r)$，再用中位数下界，可得 $0<k<3$ 时 $\mathbf E D^k\asymp_{\beta,k}p^{-k/3}$。当 $k>9$ 时，仅用径向空隙就有 $\mathbf E(p^{1/3}D)^k\gg_{\beta,k}p^{(k-9)/12}$。缩放误差的中位数有界，其高阶矩却发散。这些估计仍给不出 $3\le k\le9$ 时各阶矩的准确量级。 [径向空隙](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332930104) · [单壳方差与分位数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7332671377)

## 两个素数门依次作用后，能从终点读出顺序吗？ {#ou-native-prime-step-endpoint-law}

`MODEL / ARGUED` 对本实验用到的正整数 $n$，令 $\mu_n$ 是平方范数为 $n$ 的原始整数四元数所代表的旋转上的均匀分布，相反符号计作同一旋转。每一步独立抽取。取两个不同的模四余一素数 $p,\ell$，两种顺序的终点分布都是 $\mu_{p\ell}$。若在同一素数壳上抽两次，则 $\mu_p*\mu_p=(\mu_1+p\mu_{p^2})/(p+1)$。平方范数为 $p\ell$ 或 $p^2$ 的原始乘积模 $p$ 后秩为一，其核线决定四个可能的范数 $p$ 的右旋转因子，每个右因子唯一确定左因子。两枚范数 $p$ 的旋子若相乘得到非原始乘积，它等于 $p$ 乘一个单位。四个单位旋转各有 $4(p+1)$ 种有序分解。固定具体的一对门，交换顺序可以改变第一轴读数。将旋子 $(1,2,0,0)$ 与 $(2,0,3,0)$ 依次相乘，两种顺序所得第一轴的既约分母分别为 $65$ 和 $13$。 [右因子与卷积分布](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333029881)

## 一根有向轴可以区分一步和两步吗？ {#ou-native-prime-step-hopf-decision}

`MODEL / ARGUED` 取相等先验概率，比较从 $\mu_p$ 抽一步与独立抽两步。完整终点确定其原始旋子高度，因此可以零误判地区分两种实验。两根不平行的精确有向输入轴就足以还原完整终点。若只观测精确方向 $Re_1$，取其三个坐标的最小公共正分母。一步后分母 $1,p,p^2$ 处的概率依次为 $(2,p-1,0)/(p+1)$，两步后为 $(p+3,2(p-1),p(p-1))/(p+1)^2$。固定一个有正概率的分母，各可达方向等概率。最优判别在分母为 $p^2$ 时判两步，其余判一步，误判率为 $(3p+1)/(2(p+1)^2)$。 [高斯提升与分母计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331753427)

`CERT` 在 $p=5$ 时，误判率为 $2/9$。遍历全部 $24^2$ 个有序旋转对，得到四个单位终点各 24 次，120 个原始范数 25 终点各四次。取素数 5 与 13，两种顺序均得到 336 个范数 65 终点各四次，并给出 130 个有向第一轴读数。 [精确端点计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333029881)

### 只看次序能分辨一次正交和两次正交吗？ {#ou-marked-ray-rank-depth}

`ARGUED` 另作一个平面模型的比较。取六个素数 $p=2,3,5,7,11,13$ 的 $\cos(\gamma\log p)$ 符号所选的高斯极小射线，并标记这条射线。在高度 $n$ 以内的正零点中按重数等权、独立、有放回抽取 $k$ 次。以相等的先验概率选择一个共同步数，对每条标记射线施行一次或两次 $J(x,y)=(-y,x)$。对每次抽到的纵坐标 $\gamma$，在两个可能的步数下均相对于该次抽样的同一条射线 $(1,2\gamma)$ 测量展开度。两步后的标量展开度为 $S$，一步后为 $1-S$。保留抽样编号和读数的完整次序，包含并列。若比较精确读数，两种步数的次序分布的总变差距离是 $O(k^2/n)$。高度 125 以上的展开度决定纵坐标。到高度 $n$，每个这样高度附近的单位区间含 $O(\log(2+n))$ 个零点，低处的目录只增加固定个数。除以 $N(n)\sim n\log n/(2\pi)$，每个原子的质量至多 $O(1/n)$。对成对并列取并界即可，因为给定所有读数互异，两种步数下的每个排列都等可能。[标记射线与纵坐标反演](ch03-s04-s16-individual-gate-word-frequencies.md#ou-gate-selected-projective-spread)

在**比较之前**按已知格线量化，会改变哪些读数并列。取 $M_n=125\lfloor\sqrt n/125\rfloor+1$，将标量读数乘 $M_n$ 后取下整，再比较所得整数。经典黎曼猜想 [@thm-ou-ch03-imported-rh] 给出临界线上的零点位置。六素数门字的锐截止频率律与黎曼–冯·曼戈尔特计数给出：对每个门字 $\omega$ 和 $0<a\le1$，有 $N_\omega(an)/N(n)\to a/64$。因此在给定任一门字后，高度除以 $n$ 渐近服从均匀分布。两步下从小到大的三组的极限质量为 $p=(16,13,3)/32$，极限展开度为 $0,4/125,1/5$。在 $\varepsilon n\le\gamma\le n$ 上，偶数组展开度严格为正，且为 $O_\varepsilon(n^{-2})$，另两组偏离各自极限的量是 $O_\varepsilon(n^{-1})$。其中 $4M_n/125$ 与 $M_n/5$ 的小数部分分别为 $4/125$ 和 $1/5$。对固定的 $\varepsilon>0$ 和充分大的 $n$，每组落入各自的一格，取补后组序反转。令 $\varepsilon\downarrow0$，即得每个固定 $k$ 下的三标签极限律。[锐截止门字频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

记 $Y_i$ 为第 $i$ 次抽样在校准格线上的格号。在三次抽样的极限律中，两步下 $Y_1=Y_2<Y_3$ 的概率比 $Y_1=Y_2>Y_3$ 大 $\sum_i p_i^2(\sum_{j>i}p_j-\sum_{j<i}p_j)=819/16384$。并列对有三种选法，对总变差的贡献相同。全异、全等次序的概率差均为零。因此最优判别成功率趋于 $(1+2457/16384)/2=18841/32768$。只抽一次或两次，两种步数的极限次序律相同。[校准格线与抽样次序](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7346106787)

另一种仪器只报告带抽样编号的精确展开度完整弱序（含并列），并逐次附上二值标签 $f(W)$，由**同一次零点取样**的六位门字计算。固定 $k\ge1$，在所有确定性二值标签中，最优极限成功率是 $1-2^{-k}$。设标为一的极限比例为 $p$，则所有标签相同的极限概率为 $p^k+(1-p)^k$。给定它们都等于某个极限概率为正的标签，抽样仍然独立同分布，最大原子质量趋零，次序在两种步数下的总变差随之趋零。仅这类事件就使极限误判率至少为 $[p^k+(1-p)^k]/2\ge2^{-k}$。门字的汉明重量奇偶达到等号。在高零点段，取补前每个偶数组展开度都小于每个奇数组展开度。样本中各有一例，比较它们的方向便能确定步数。两类奇偶的极限质量各占一半。

抽取两次，奇偶标签的成功率趋于 $3/4$。选择某一个指定素数的符号作为标签时，成功率趋于 $33/64$。枚举其余五位，给定正、负标签时，三组依次占 $u=(16,15,1)/32$、$v=(16,11,5)/32$。若同组，两次抽样的高度除以 $n$ 后趋于两个独立均匀变量，且该组展开度在高零点段随高度严格单调。因此在两步且两标签相异的条件下，正标签读数小于负标签读数的极限概率，比正标签读数大于负标签读数的极限概率高 $\sum_{i<j}(u_i v_j-u_j v_i)=1/16$。异标签的概率趋于 $1/2$，得到总变差 $1/32$。若用仪器实现任一标签，须建立被测射线与其自身六符号门字之间的对应。[同次零点标签与最优奇偶界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7346427583)

## 长程素数游走的终点还可以区分哪些步数？ {#ou-native-prime-walk-parity}

`MODEL / ARGUED` 从恒等旋转出发，每一步独立地按素数壳上的均匀分布 $\mu_p$ 抽门。观测者知道 $p$、抽门分布、$k\ge1$ 和固定的步数差 $h\ge1$，以相等先验比较走了 $k$ 步和走了 $k+h$ 步两种假设。完整旋转确定步数的奇偶性。若 $h$ 为奇数，精确完整终点对每个 $k$ 都可零误判地区分两种假设。只观察精确的有向坐标轴 $Re_1$ 时，最优误判率在 $k\to\infty$ 时趋于 $2p/(p+1)^2$。若 $h$ 为偶数，任一观测的最优误判率均趋于 $1/2$。原始旋子平方高度的素数指数在零处必上升，其他位置以上升概率 $p/(p+1)$ 和下降概率 $1/(p+1)$ 移动。只读坐标轴时，提升到旋子所含的一部分 $p$ 因子会从分母中消失。在高壳上，分母丢失奇数个 $p$ 因子的概率趋于 $2p/(p+1)^2$。取 $p=5,h=1$，单轴误判率从 $k=1$ 时的 $2/9$ 趋于 $5/18$。 [径向游走与终点判别](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333249433)

## 把素数拍作为制备输入，象限观察者能恢复多少算术信息？ {#ou-prime-tick-quadrant-decoding}

`MODEL` 前面的游走从固定素数壳随机选门。这里按拍号安排同轴旋转。取有理种子 $G=(2,3,6)/7$，每个正整数拍施绕正 $x$ 轴的旋子 $1+i$，素数拍再施一次 $1+2i$。两者均按四元数共轭 $qG\bar q/\norm{q}^2$ 作用，横向符号足以确定八分体，因为 $x=2/7$ 恒定。设 $\pi(n)$ 是不超过 $n$ 的素数个数。制备端给定素数时刻，观测端从第零拍与每拍终点的 $y,z$ 符号恢复所施的额外转动。观察者知道象限的正向循环次序，标签可以整体平移。以四分之一圈为一格，两种旋子分别前进 $1$ 格和 $\rho=2\arg((-3+4i)/5)/\pi$ 格。种子的横向方向为 $\arg(1+2i)$，所以初相位为 $\beta=\rho/2$。[种子、转量与复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357170886)

`ARGUED` 由于 $2\cos(\pi\rho/2)=-6/5$ 是非整数有理数，额外旋转在圆上的乘子不可能是单位根。若它是单位根，它与其逆之和便是有理代数整数。于是 $\rho$ 无理，$\beta+j\rho=(j+1/2)\rho$ 对每个非负整数 $j$ 都避开整格边界。前 $n$ 拍累计越过 $Q(n)=n+\lfloor\beta+\rho\pi(n)\rfloor$ 个象限边界。由 $-\sqrt{2}/2<-3/5<0$ 得 $1<\rho<3/2$。连续两拍的象限标签取正向模四差，差为一表示只有基本转动，差为二或三表示施加了一次额外转动，因为素数拍共转 $1+\rho$ 格，跨过两个或三个格界。把差为二或三的拍数相加就得到 $\pi(n)$。[逐拍解码推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357170886)

`ARGUED` 取整残差 $Q(n)-n-\rho\pi(n)=\beta-\{\beta+\rho\pi(n)\}$ 的值集闭包为 $[\beta-1,\beta]$，因为 $\pi(n)$ 历遍非负整数且无理旋转稠密。减去区间中点 $\beta-1/2$ 后，每个有限拍的绝对残差都严格小于半格，上确界为半格。在经典 RH [@thm-ou-ch03-imported-rh] 下，取自然对数和 $\mathrm{li}(x)=\mathrm{PV}\int_0^x dt/\log t$。结合文献中的双侧式 (6.18) 与半格界，得 $n\ge2657$ 时，$Q(n)-n-(\beta-1/2)$ 与 $\rho\,\mathrm{li}(n)$ 相差严格小于 $\rho\sqrt n\log n/(8\pi)+1/2$。区间两端到常数校正的最大距离在中点唯一取最小值，故半格是取整残差的最优界。[居中半格推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357170886) [Lowell Schoenfeld, *Sharper Bounds for the Chebyshev Functions θ(x) and ψ(x). II*（1976），第 339 页，推论 1，式 (6.18)](https://doi.org/10.1090/S0025-5718-1976-0457374-X)

`MODEL` 沿用同一种子与基本转动，每个素数拍可施加或省去额外转动。每块只读首末象限，已知块首累计实际额外转数 $j$ 和块长 $L$。[漏转与端点采样协议](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357226307)

`ARGUED` 若块内 $L\le6$ 拍的编号都大于三，至多有两个素数拍，因为它们只占模六的 $1,5$ 两类。末象限标签减首标签再减基本转量 $L$，结果模四为 $\lfloor\{\beta+j\rho\}+m\rho\rfloor\bmod4$。对块内实际额外转数 $m=0,1,2$，因为 $1<\rho<3/2$ 且 $\{\beta+j\rho\}<1$，取模前的三个值严格递增且都小于四，故可唯一恢复 $m$。全转时 $m$ 等于块内素数个数。若两个素数拍中实际只转了一次，两端读数无法指出是哪一拍，因为同轴旋转可交换。任意连续三拍至多有两个素数，因为其中有偶数，而包含 2 的连续三个正整数只能是 $1,2,3$ 或 $2,3,4$。因此任意正整数起点的三拍以内也适用同一解码。第 1 至 3 拍只有两个素数拍，可从 $j=0$ 先解码这一块，之后每块以 $j+m$ 标定下一块。[块首标定与六拍保证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357226307)

`CERT` 从同一种子的 $(Y,Z)=(3,6)$ 起，省去正分母，基本步作 $(Y,Z)\mapsto(-Z,Y)$，额外步作 $(Y,Z)\mapsto(-3Y-4Z,4Y-3Z)$。在第 2、3 拍都额外转动，两路在第 4 拍后有同一分子坐标 $(123,-114)$。第 5 至 11 拍比较在 5、7、11 三处全转与全漏。两路的末分子坐标 $(y,z)$ 分别为 $(-7926,-19407)$ 和 $(-114,-123)$，同为负负象限，实际额外转数分别为三和零。若窗口也可从第 2 拍开始，两路在第一拍后同为 $(-6,3)$，第 2 至 5 拍在 2、3、5 三处全转与全漏的末分子坐标分别为 $(-834,87)$ 和 $(-6,3)$，同为负正象限。[七拍与四拍的整数递推及坐标见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357226307)

`ARGUED` 结合上述解码证明与两个碰撞，对给定种子、旋子及块首标定的漏转制备族，从任意正整数拍起步时，保证所有不超过该长度的窗口均可恢复实际次数的最大长度为三。从第 4 拍或以后起步时，最大长度为六。[统一采样界及反例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357226307)

## 哪些单轴可以还原终点或判定奇偶性？ {#ou-native-prime-gate-three-axes}

`MODEL / ARGUED` 以长度已知的原始整数向量 $W$ 表示有向标定轴，观测值取精确有理向量 $RW$。在范数为五的独立素数门模型里，一次精确的有向轴观测能保留多少信息，取决于输入轴 $W$。取 $(1,1,0)$ 可以确定整个终点。纯四元数 $W$ 的特征多项式 $X^2+2$ 在模五时不可约，本原旋子高度平方为 $5^e$ 时，读数分母恰为 $5^e$，只有恒等旋转固定这根有向轴。取 $(1,1,2)$ 可以确定步数奇偶性。把输出三坐标的乘积除以输入的坐标乘积，在三元域中所得恰为 $(-1)^k$。范数为 25 的旋子 $(1,2,2,4)$ 固定这根轴，因此同一读数可对应不同终点。取坐标轴 $(1,0,0)$ 连奇偶性也会丢失，单个范数为五的旋子 $(1,2,0,0)$ 就固定它。 有理观测的识别结论由算术推导给出。即使选用能识别整个终点或保留奇偶性的输入轴，各个高度也没有统一的正的弦距容差。范数五旋子 $(1,2,0,0)$ 的一列奇次幂趋向恒等旋转。 [三种算术观测](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333377027)

`EXT-LEAN` 在 $\mathbb F_3$ 上，严格 Omega 证明平方范数为 $-1$ 的四元数门作一次归一化作用时，三坐标的乘积变号。对每个追加的门都具有平方范数 $-1$ 的有限门串，每步贡献一次这样的符号变化。两个根位于 `Omega.PrimeGateParity` 命名空间，分别为 `stepFlips` 和 `pathProduct`。后端 `3c2b408` 使用 Lean 4.35.0，在新空内核中重放包括这两个根在内的 54 条声明，公理数为零。导入模块为 `OmegaInit.Prelude` 和 `OmegaPrimeGateParity`。 [严格根声明](https://github.com/the-omega-institute/trureturing-experiments/blob/4e1b3ce8429b595356aa13ec20b6dec22138b775/experiments/ch39-omega-research/replay/native-axis-order/OmegaPrimeGateParity.lean) · [空内核重放](https://github.com/the-omega-institute/trureturing-experiments/blob/4e1b3ce8429b595356aa13ec20b6dec22138b775/experiments/ch39-omega-research/replay/native-axis-order/prime-gate-parity-replay.md)

## 第二拍能揭示首拍分子的哪些信息？ {#ou-native-hidden-lift-laws}

`MODEL / ARGUED` 沿用[整数右指令与六素数观测律](appendix-a-rational-orthogonal-gates.md#ou-six-prime-instruction-depth)。首拍分子能否执行，由它对于该拍分母的剩余类决定。超过当前分母所需的随机数位会影响实际后继。取 $P=(6,3,2,1)$、$Q=(6,3,2,-1)$，依次使用分母五和二。首拍分子的四个坐标独立均匀取自 $0,1,2,3,4$，次拍四个坐标独立均匀取自 $0,1$。在一万条等可能路径中，两步都成功的路径分别有 224 和 208 条。首拍改取中心代表 $-2,-1,0,1,2$，计数变为 176 和 240 条，差值改变符号。若首拍每个坐标都扩至 $0,\ldots,9$，两态的两步成功概率同为 $1/50$。这三套首拍取样所得模五分布完全相同。一般地，对任意两个非零的整数四元数初态，若每步都按剩余分母之积独立均匀取样，则两个初态在任意正整数分母的每个有限序列上，直到首次失败为止观测到的成功与失败记录同分布，当且仅当其平方范数和各自的坐标最大公因数都相同。[整数代表反例与完整分类证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324305732) · [两拍计数](https://github.com/the-omega-institute/trureturing-experiments/blob/083249e84e1dc753d9e0c3472c34b2d21d1323ad/experiments/ch39-omega-research/replay/native-axis-order/hidden-chain-lifts.py)

## 哪些有理分割具有相同的反序执行阈值？ {#ou-native-primitive-height}

`MODEL / ARGUED` 总半角为 $\pi/4$ 时，取首段斜率 $n/m$，其中 $0<n<m$，且 $m,n$ 互素。令 $g=\gcd(m+n,m-n)$。使反序端点也能撤销正序第二段的最小正整数倍为 $d=(m^2+n^2)/g$，两个原始端点的平方范数都为 $2d^2$。对任意 $d>1$，若其素因子都模四余一，恰有 $2^{\omega(d)}$ 个首段斜率具有这一高度，否则个数为零。这里 $\omega(d)$ 是不同素因子的个数。高斯整数分解在每对共轭素因子中选取一个，交换互补角段会交换原始斜率的两类奇偶性。[执行阈值与高度重数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324281953)

取六素数门址，将隐藏分子按剩余分母之积均匀抽取。在这条弧上，全部停止指令记录的观测律只辨别 $v_5(d)$ 和 $v_{13}(d)$。两赋值的任意给定组合在每个开角窗内都稠密，且高度无上界。给高度至多 $H$ 的每个原始斜率一票，斜率总数渐近于 $H/\pi$，角度趋于均匀分布。两个可见赋值在极限中彼此独立，并与角度独立。在每个固定的开角窗内，两个赋值均为零的斜率占比趋于 $4/7$。高度上限为十万时，首段斜率至多 $1/2$ 的 18,797 个样本中有 10,741 个属于此类，斜率大于 $1/2$ 的 13,041 个样本中有 7,451 个属于此类。[角度计数律与原始剩余类密度](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324281953) · [高度重数](https://github.com/the-omega-institute/trureturing-experiments/blob/083249e84e1dc753d9e0c3472c34b2d21d1323ad/experiments/ch39-omega-research/replay/native-axis-order/critical-height-fibers.py) · [角窗计数](https://github.com/the-omega-institute/trureturing-experiments/blob/083249e84e1dc753d9e0c3472c34b2d21d1323ad/experiments/ch39-omega-research/replay/native-axis-order/critical-height-statistics.py)

## 哪些 ζ 零点进入执行阈值计数与角度测量？ {#ou-native-height-zeta}

`MODEL / ARGUED` 每个原始内点首段斜率在其反序执行阈值 $d$ 处计一票，在 $d=1$ 处另加一个形式常数项。高度在高斯整数中的分解给出 Dirichlet 级数

$$F(s)=\prod_{p\equiv1\ (4)}\frac{1+p^{-s}}{1-p^{-s}}
=\frac{\zeta(s)L(s,\chi_{-4})}{(1+2^{-s})\zeta(2s)}.$$

其在一处的留数为 $1/\pi$。本书钉住了 Lean 定理 `riemannHypothesis` 和 `LFunction_eq_zero_re`。由这两条定理，每个非平凡 ζ 零点 $\rho$ 对应的 $s=\rho/2$ 处分子的两个因子都非零。每个这样的点都是同重数的极点。限定到某个六素数观测等价类，相当于固定 $v_5(d)$ 和 $v_{13}(d)$，给含形式常数项的级数 $F$ 乘上两个在 $\operatorname{Re}s>0$ 无零点的局部因子。计算实际内点时，恰在 $(0,0)$ 类须从乘积减去形式项 $1$。由完整类内计数得到的延拓保留全部这些极点。有限直方图给出的是整的 Dirichlet 多项式。

`CERT` 首个半零点的留数区间给出下式的数值界。令 $A(H)$ 为 $d\le H$ 的内点首段斜率数，仅用第一个半零点就得到

$$\limsup_{H\to\infty}\frac{|A(H)-H/\pi|}{H^{1/4}}>0.12418987072.$$

[极点重数、冻结输入及留数区间](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324414585) · [首个留数](https://github.com/the-omega-institute/trureturing-experiments/blob/083249e84e1dc753d9e0c3472c34b2d21d1323ad/experiments/ch39-omega-research/replay/native-axis-order/critical-height-zeta.py) · [Lean 定理](https://github.com/the-omega-institute/trureturing/blob/9a55199d10c44245480ca1bb7c7110aa9a7e70bb/D5/S3/Zeros/GRH.lean#L18) · [量词](https://github.com/the-omega-institute/trureturing/blob/9a55199d10c44245480ca1bb7c7110aa9a7e70bb/D5/S3/Zeros/GRH/Statements.lean#L17) · [书仓锁定记录](https://github.com/the-omega-institute/trureturing-books/blob/c4f522f58fd9ae02cc5f09c52de82b923bfab24b/trureturing.lock.json)

`ARGUED` 取前六对零点组成非负余弦乘积，可对不带角权的计数分别给出正向与负向的偏差界。`CERT` 令 $E(H)=A(H)-H/\pi$，则 $E(H)/H^{1/4}$ 的上极限至少为 $0.36611966299$，下极限至多为 $-0.36611966299$。区间计算逐一排除了相差一个符号视为同一频率的全部 358 个混合频率上的共振。 [六频率证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324503263) · [带符号频率核验](https://github.com/the-omega-institute/trureturing-experiments/blob/083249e84e1dc753d9e0c3472c34b2d21d1323ad/experiments/ch39-omega-research/replay/native-axis-order/six-height-oscillations.py)

测量角度的 $\cos(8\theta)$ 时，分子变为高斯 Hecke 特征 $(z/|z|)^8$ 的 $L$ 函数。`CERT` 调和 theta 计算核准它在前六个 ζ 半零点处非零。令 $W(H)$ 为对所有高度至多 $H$ 的原始内点斜率求和所得的 $\cos(8\arctan(n/m))$ 总量。则 $\limsup_{H\to\infty} W(H)/H^{1/4}\ge 0.26244541460$，且 $\liminf_{H\to\infty} W(H)/H^{1/4}\le-0.26244541460$。`OPEN` 对这一角度测量，其余半零点处是否发生抵消仍待判定。

`ARGUED` 固定原始有理角 $v$、方向一侧及在 5、13 处任意给定的一对非负赋值。在该侧取具有这对赋值且满足 $d(w)\le H$ 的其他斜率 $w$。保持上述选择固定并令 $H\to\infty$，最小角距 $\Delta_H$ 满足 $\sin\Delta_H\sim1/\sqrt{2d(v)H}$。因此局部间距可恢复原角所对应的反序执行阈值。[高斯 theta、六个核验频率与极小弧间距](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324429311) · [高斯角谐波](https://github.com/the-omega-institute/trureturing-experiments/blob/083249e84e1dc753d9e0c3472c34b2d21d1323ad/experiments/ch39-omega-research/replay/native-axis-order/height-angle-theta.py)

## 计入射线的每个正向整数代表后会怎样？ {#ou-native-ray-dilation-spectrum}

`MODEL / ARGUED` 固定正序时，原始端点 $P$ 的坐标最大公因数为一，其正向整数代表恰为 $X=\ell P$，$\ell=1,2,\ldots$。它们的径向高度 $h(X)=\sqrt{N(X)/2}$ 等于 $\ell d(P)$。固定撤销指令在反序状态 $\ell Q$ 上还需放大 $d(P)/\gcd(d(P),\ell)$ 倍才首次可行，在 $\ell P$ 上已经可行。同一个径向高度 493 既可由原始阈值 17 放大 29 倍产生，也可由原始阈值 29 放大 17 倍产生。两态还具有同一六素数停止指令观测律。

固定 $v_5(d),v_{13}(d)$，用 $A(s)$ 计数实际原始内点的高度，排除高度一处的形式项，再按径向高度计数这些射线的全体正整数代表。直接枚举即得后一个级数在 $\operatorname{Re}s>1$ 等于 $\zeta(s)A(s)$。若在六个门址素数处进一步指定 $k_p=v_p(\ell)$，所得状态类的级数与原始级数之比为

$$\frac{C_{\mathbf k}(s)}{A(s)}=L^{-s}\zeta(s)\prod_{p\mid30030}(1-p^{-s}),\qquad L=\prod_{p\mid30030}p^{k_p}.$$

此处取由 $\operatorname{Re}s>1$ 延拓所得的亚纯函数商，零点出现在 $\rho$ 本身。其延拓在 $0<\operatorname{Re}s<1$ 内的零点恰为全部非平凡 ζ 零点，且重数相同。这个枚举恒等式独立于对零点位置的判定。若最小原始高度为 $d_0$，截至 $H$ 的两份精确重数直方图所能恢复的共同放大系数范围恰到 $\lfloor H/d_0\rfloor$。[两个计数之商、个体反例与有限反演边界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324933632)

## 哪些整数指令看得见顺序？ {#ou-native-labelled-order-guards}

`MODEL / ARGUED` 总半角为 $\pi/4$ 时，记原始反序执行阈值为 $d$。保留整四元数分子的标签，分母取 $30030$ 的正因子，只读指令能否执行。对每个有限的带标签指令串，两种顺序的答案都相同，当且仅当五和十三都不整除 $d$。在每个固定开角窗中，这类分割在原始首段斜率中的渐近占比为七分之四。若 $p=5$ 或 $13$ 整除 $d$，方程 $t^2=-1\bmod p$ 的两个根选出不同特征直线。在同一端点的新副本上测试四个分子与分母的组合 $(j+2,5),(j-2,5),(j+5,13),(j-5,13)$。每个可区分的正序至少通过一项，反序四项全都失败。要覆盖全部可区分的原始分割，至少需要四项。六个严格 Omega 证明根给出执行判据、相对四元数恒等式及 32 个具体指令的判定。选取 trureturing 版本 `3c2b4089` 的严格 OmegaInit 与 OmegaMath 库，在新的 Lean 4.35.0 内核重放这 284 个传递声明，公理依赖为空。[锁定的整数步](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Computability/QuaternionFractran.lean)[精确判据、四个见证与严格核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325096110)

正反次序采用同一个隐藏分割先验，在固定角窗中，对给定高度上限内的原始首段斜率等权抽样。当上限增大，在同一端点的新副本上做零至四项测试，最优总变差分别趋于 $0,1/6,1/3,8/21,3/7$。对这一先验，自适应选择具有相同的极限值。若只保留一个端点，沿实际后继执行，遇首次失败就停止，在所有有限带标签程序上取最优，总变差的极限为 $1/6$。一个分母为五的测试就达到这个极限。沿成功路径走到第 $h$ 步，记依序相乘的分子为 $T_h=C_1\cdots C_h$，分母之积为 $M_h=D_1\cdots D_h$。首个有效的奇素数测试是第一个满足以下条件的前缀：存在奇素数 $p\mid M_h$，使 $v_p(\operatorname{content}T_h)<v_p(M_h)$，其中 content 是四个坐标的最大公因数，且 $v_p(0)=\infty$。例如依次执行 $(2,1)$ 和 $(j+2,10)$ 后约去因子二，首次有效测试在五处。在这一前缀固定任一有效奇素数。合看正反两种次序，所有能通过该前缀的分割在该素数处至多属于一种带符号类型。若多个素数同时有效，能通过的分割须同时满足它们的条件。[重置预算与自适应策略](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325454824) · [单副本锐界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325479124) · [随机标签时钟界](https://github.com/the-omega-institute/trureturing-experiments/blob/129edb7402388a3bd360904d4b3eed9c5fc89b18/experiments/ch39-omega-research/replay/native-axis-order/labelled-arc-primes.py) · [严格 Omega 证明](https://github.com/the-omega-institute/trureturing-experiments/blob/129edb7402388a3bd360904d4b3eed9c5fc89b18/experiments/ch39-omega-research/replay/native-axis-order/OmegaLabelledGuard.lean) · [重放入口](https://github.com/the-omega-institute/trureturing-experiments/blob/129edb7402388a3bd360904d4b3eed9c5fc89b18/experiments/ch39-omega-research/replay/native-axis-order/ReplayLabelledGuard.lean)

## 同一条指令能连续走几步？ {#ou-native-surviving-undo-steps}

`MODEL / ARGUED` 固定总半角为 $\pi/4$ 的一个原始有理分割。首段斜率为 $n/m$，令 $g=\gcd(m+n,m-n)$、$d=(m^2+n^2)/g$，再写 $A=m+ni$、$B=(m+n)/g+((m-n)/g)j$。右乘子为 $B^{-1}=\bar B/N(B)$，其整数分母为 $N(B)=((m+n)/g)^2+((m-n)/g)^2=2d/g$。该分母随分割而定，可以超出上一节所取的 $30030$ 的因子菜单。每一步都在右侧乘以这一乘子，各坐标均为整数时沿实际后继继续。从正序 $\ell AB$ 出发，前 $k\ge1$ 步全部成功的充要条件为 $c_kd^{k-1}\mid\ell$。反序 $\ell BA$ 的充要条件为 $c_kd^k\mid\ell$。其中 $g=1$ 时 $c_k=2^{\lfloor k/2\rfloor}$，$g=2$ 时 $c_k=1$。对 $d$ 的任一奇素因子，$\bar B$ 的二次方程给出 $\bar B^h\equiv(2\operatorname{Re}B)^{h-1}\bar B$。反序一次乘法后仍有一个坐标在该素数下可逆，正序则先约去末尾的 $B$。当 $g=1$ 时，$\bar B^2/2$ 的范数为奇数，由此得到每两步增加一次的因子二。取 $A=2+i$、$B=3+j$，放大五倍后两个次序都恰好成功一次，放大十倍后正序成功两次、反序一次。[连续撤销与高度计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325710137)

对每个次序分别按起始径向高度 $\ell d$ 计数通过前 $k$ 步的整数代表。正序取 $r=k$，反序取 $r=k+1$，并记 $j=\lfloor k/2\rfloor$。互补分割在同一 $d$ 下交换两种奇偶类型，对各自允许的倍数求和，得到狄利克雷级数 $(1+2^{-js})\zeta(s)(F(rs)-1)/2$，其中 $F(u)=\zeta(u)L(u,\chi_{-4})/[(1+2^{-u})\zeta(2u)]$。级数在 $\operatorname{Re}s>1$ 绝对收敛。使用书中锁定的 `riemannHypothesis` 与 `LFunction_eq_zero_re`，其亚纯延拓在正实部半平面内的非实极点恰为 $\rho/(2r)$，重数与非平凡黎曼零点 $\rho$ 相同。对 $r\ge2$，未经平滑的整数代表计数有线性主项和负的 $H^{1/r}$ 次项。一次反序撤销时，起始高度不超过 $10^8$ 的代表恰有 $11{,}363{,}414$ 个通过。[推导、误差界与可复算的计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325710137) · [执行阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/129edb7402388a3bd360904d4b3eed9c5fc89b18/experiments/ch39-omega-research/replay/native-axis-order/repeated-unwind.py) · [计数与系数](https://github.com/the-omega-institute/trureturing-experiments/blob/129edb7402388a3bd360904d4b3eed9c5fc89b18/experiments/ch39-omega-research/replay/native-axis-order/unwind-height-series.py)

## 从整数程序停下的时刻能读出什么？ {#ou-native-stopped-height-recovery}

`MODEL / ARGUED` 在总半角 $\pi/4$ 的原生弧上抽取原始分割，记阈值为 $d$、$m,n$ 一奇一偶的指示量为 $\delta$，再以概率 $\ell^{-u}/\zeta(u)$ 独立抽取整数倍数，$u>1$。制备端提供该分割对应的右撤销指令，观察者只读反序端点直到首次失败前的连续成功步数 $L$。当 $u$ 已知时，完整总体分布能恢复 $(d,\delta)$ 的联合分布。偶数拍的生存概率恰是 $[0,1]$ 上 $X=(2^\delta d^2)^{-u}$ 的各阶矩，因而唯一确定其分布。由于 $d$ 为奇数，可从整数 $2^\delta d^2$ 读出两个参数。若 $u$ 未知，奇数拍又给出 $\mathbb E[d^{-u}X^j]$。在每个正质量原子 $x$ 处，奇数拍矩测度的质量除以偶数拍矩测度的质量给出 $v=d^{-u}$。一旦混合奇偶类型有正概率，$v^2/x=2^{\delta u}$ 就能确定 $u$。若每个首段整数对都为奇奇型，高度五配指数四、高度二十五配指数二，给出的整条反序停止律就相同。同一高度与奇偶类型仍会合并不同角度，例如高度 65 的斜率 $1/8$ 和 $4/7$ 给出相同的停止律。[已知指数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325836042) · [未知指数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325922493)

用公平硬币选择首段或其互补段，可以保留 $d$ 并让各高度的两种奇偶类型等概率。在独立制备的正反序实验中，记第一次反序成功概率为 $R_1$、连续两次正序成功概率为 $F_2$，则 $2F_2/R_1-1=2^{-u}$。设总体至多含 $s$ 种高度，$u$ 未知时，要从正反序各自的精确总体读数恢复指数和高度分布，最坏情形恰须观察到第 $\max(2,2s-1)$ 步。校准后，反序概率给出 $d^{-u}$ 的前 $2s-1$ 阶矩。范德蒙德矩阵反演给出恢复，在 $2s$ 个可取高度上的交错权重给出下界。若只有一种高度且 $u$ 已知，要在等先验下把区分 $d=5^i$ 与 $5d$ 的出错率控制在 $1/4$，独立反序运行次数仍须达到 $d^u$ 的量级。[最少观察步数与抽样代价](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325963334)

## 所有原始分割共同接受哪些输入？ {#ou-native-common-undo-lattice}

`MODEL / ARGUED` 给定非零整数 Hamilton 四元数 $B_1,\ldots,B_k$，依次执行右指令 $\bar B_i/N(B_i)$。程序从整数输入 $x$ 到达整数终点 $q$ 的充要条件为 $x=qB_k\cdots B_1$。从终点反向乘回去即可重建每个实际中间状态。有限词及其单步形式作为两个严格 Omega 根，在空内核中重放了 251 个传递声明，公理数为零。由此可得，成功输入组成格 $\Lambda B_k\cdots B_1$，其中 $\Lambda=\mathbb Z^4$。$B_i$ 的右乘在四个实坐标中是尺度为 $\sqrt{N(B_i)}$ 的相似变换，行列式绝对值为 $N(B_i)^2$。由此输入格在不断扩大的整点盒子中的密度为 $\prod_iN(B_i)^{-2}$。[整数指令词、严格重放与共同输入密度](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326402597)

在总半角为 $\pi/4$ 的原生弧上，首段斜率 $n/m$ 的阈值为 $d=(m^2+n^2)/\gcd(m+n,m-n)$。固定同一个分割，两种次序同时成功的输入格在 $m,n$ 奇偶不同时为 $d^2\Lambda(1+j)$，两者均奇时为 $d^2\Lambda(1+i)$。各格均有八个最短非零向量，平方范数为 $2d^4$。每个可达高度 $d>1$ 都含两类分割。若同一输入必须在此高度的所有原始分割上完成两种次序，恰须 $x/d^2$ 的四个坐标都是整数且奇偶相同。这个共同输入格就是 $2d^2\mathcal H$，其中 $\mathcal H=\mathbb Z^4\cup(\mathbb Z+\tfrac12)^4$ 为 Hurwitz 整数环。其最短壳的平方范数为 $4d^4$，由放大 $2d^2$ 倍的 24 个 Hurwitz 单位组成。[奇偶条件、格指数与共同的 24 点壳](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326230389) · [严格 Omega 等价式](https://github.com/the-omega-institute/trureturing-experiments/blob/dfc6b77db3a81127393546244040300d322ce354/experiments/ch39-omega-research/replay/native-axis-order/OmegaUndoWord.lean) · [独立重放](https://github.com/the-omega-institute/trureturing-experiments/blob/dfc6b77db3a81127393546244040300d322ce354/experiments/ch39-omega-research/replay/native-axis-order/ReplayUndoWord.lean) · [整数格核验](https://github.com/the-omega-institute/trureturing-experiments/blob/dfc6b77db3a81127393546244040300d322ce354/experiments/ch39-omega-research/replay/native-axis-order/undo-word-overlap.py)

用两个互补首段即可检验共同输入格。若 $P_\epsilon=(a,b,c,\epsilon e)$，互补分割的乘积为 $P'_\eta=(a,c,b,\eta e)$，其中 $a-e=d$、$bc=ae$。两个制备各自任意选择次序。$P_\epsilon\overline{P'_\eta}$ 的标量坐标为奇数，并且模 $d$ 的每个奇素因子都等于 $(3+\epsilon\eta)e^2$，故与 $2d^2$ 互素。两条指令词的共同输入格含有 $2d^2\mathcal H$，其指数也恰为 $8d^8$。因此，两次互补制备能确认同一输入在该高度的所有原始角与次序都被接受。反过来，若要从所选输入识别隐藏指令词，限制输入平方范数至多为 $2d^2$，则有 $M=2^{\omega(d)+1}$ 种带次序的假设。不同假设的八个左单位倍构成互不相交的轨道，因此最短非零壳上每次查询至多命中一个假设。识别分割与次序所需的最坏确定性查询数为 $M-1$，只识别次序时为 $M/2$。[两次互补检验与最少查询数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326594555)

## 每个可达高度只计一次，得到怎样的谱？ {#ou-native-distinct-height-boundary}

`MODEL / ARGUED` 同一高度 $d$ 的全部原生分割共同接受的 24 个最短输入，其欧氏长度都是 $2d^2$。每个可达 $d>1$ 的素因子都满足 $p\equiv1\bmod4$。每种高度计一票得到 $G(s)-1$，其中 $G(s)=\prod_{p\equiv1\bmod4}(1-p^{-s})^{-1}$。逐一计数原始首段斜率则得到 $F(s)-1$，其中 $F(s)=\zeta(s)L(s,\chi_{-4})/[(1+2^{-s})\zeta(2s)]$。比较欧拉因子可得 $G(s)^2=F(s)G(2s)$。`CERT` 整数筛在 $(1,10^6]$ 计得 87,881 种高度。`ARGUED` 截至 $X$ 的种数渐近为 $\sqrt{G(2)}X/(\pi\sqrt{\log X})$。[几何表示、陶伯推导与筛法](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326563952)

采用书中锁定的 RH 和狄利克雷 GRH，按不同高度计数的级数以虚轴为自然边界。倍角恒等式把对数导数 $J=G'/G$ 延拓为正实部半平面上的 $\tfrac12\sum_{k\ge0}F'(2^ks)/F(2^ks)$。设 $\rho=1/2+i\gamma$ 是两个一次 $L$ 函数中至少一个的非实零点，二者在该点的重数分别为 $m_\chi,m_\zeta$。对于 $j\ge1$，$J$ 在 $\rho/2^j$ 的留数为 $(m_\chi-m_\zeta)/2^{j+1}$。导子四与导子一的正纵坐标零点数之差为 $T\log(4)/(2\pi)+O(\log T)$。因此对于任意 $\tau>0$ 和充分大的 $j$，从 $2^j\tau$ 到 $2^j\tau+\sqrt{2^j\tau}$ 的区间内都有一个狄利克雷特征的零点，其重数超过黎曼零点在该处的重数。对应的 $J$ 的极点趋近 $i\tau$。复共轭给出负半轴，原点可用一条经过认证的零点序列处理。通过虚轴任一点的亚纯延拓，都会迫使对数导数在极点聚点处亚纯。[留数、零点数差与六条经过认证的零点序列](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326563952) · [整筛与区间核验](https://github.com/the-omega-institute/trureturing-experiments/blob/1cf10f70d48731bcb15bd26a493eac2fa3e191c0/experiments/ch39-omega-research/replay/native-axis-order/distinct-height-branches.py)

对每个有限高度上限，不同高度的指示函数 $g(n)$ 和原始斜率的计数 $a(n)$ 均可精确互算。约定高度一的系数为一，则 $g(n)=1_{a(n)>0}$，而 $G(s)^2=F(s)G(2s)$ 给出 $a(n)=\sum_{uv=n}g(u)g(v)-\sum_{b^2\mid n,\,b\ge2}g(b)a(n/b^2)$。采用锁定的 RH 和狄利克雷 GRH，任何 $0\le\lambda<1$ 的混合权重 $\lambda a+(1-\lambda)g$ 都保留虚轴自然边界，因为可从级数中减去亚纯的 $\lambda F$。若对高度上限 $H$ 内的不同高度等权抽样，分母取 $30030$ 因子的全部带标签次序检验都无法分辨的比例趋近 $(1-1/5)(1-1/13)=48/65$。若对原始斜率等权抽样，这个比例为 $4/7$。[有限重建与六素数观测](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326594555)

## 多少条指令词能认证共同输入格，多少次测试能识别隐藏指令词？ {#ou-native-word-family-index}

`MODEL / ARGUED` 在同一原始高度 $d$，任取一个非空的两步原生指令词族，其重建乘积为 $P_i$，平方范数均为 $n=2d^2$。相对于其中任意一个基准 $P_0$，令 $D$ 为各 $P_0P_i^{-1}$ 约分后分母的最小公倍数。共同输入格在 Lipschitz 整数格中的指数恰为 $n^2D^2/\gcd(2,D)$。对 $d$ 的每个奇素因子，先把矩阵的一行限制在基准词接受的格上，其余词就在一个剩余坐标上施加相互包含的整除条件。素数二只区分混合奇偶与双奇两种格。因而可保留基准词，并为每个素数选一个达到最强条件的词来检验整个交集。在具有 $k$ 个不同素因子的所有高度及给定词族中，最少所需词数的最坏值在 $k=1,2$ 时为二，$k\ge3$ 时为 $k+1$。在 $d=123437$，首段斜率为 $43/495$、$131/326$、$109/334$、$61/346$ 的四个正序词构成一个缺一不可的词族。[共同输入格指数与 920 组联合 Smith 核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326889976) · [最少词数、例子与证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327053166)

识别隐藏指令词也有可计算的代价。将可选输入的平方范数限制为至多 $2d^2$，则固定高度的最坏识别查询数为 $Q(d)=2^{\omega(d)+1}-1$。对不超过 $H$ 的不同高度等权抽样时，其均值渐近于 $2\sqrt{\log H}/\sqrt{G(2)}$，而 $\log(Q+1)/\log\log H$ 依概率收敛到 $(\log 2)/2$。对原始首段斜率等权抽样时，高度按 $2^{\omega(d)}$ 加权，均值达到 $\log H$ 量级，依概率极限为 $\log 2$。在 $H=10^6$ 时，两种抽样的精确均值分别为 $548675/87881$ 和 $1368649/159139$。[高度分布与识别代价](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327053166) · [整矩阵 Smith 标准形核验](https://github.com/the-omega-institute/trureturing-experiments/blob/b095973581e6dbfee54da7cc80223336884a4eed/experiments/ch39-omega-research/replay/native-axis-order/native-word-family-index.py)

## 哪一条 Hopf 相机轴能从共同最短壳上判定全部后续指令？ {#ou-native-hopf-common-shell}

`MODEL / ARGUED` 取总半角 $\pi/4$，固定已知原始高度 $d$。在 24 个最短共同输入 $x=2d^2u$ 上，按所有整数右指令词的成功与首次失败记录区分，恰有三个执行等价类，对应于 Hurwitz 单位 $u$ 的三个左 $Q_8$ 轨道。固定非零虚轴 $v$，有向图像 $H_v(x)=xv\bar x/N(x)$ 或其无向直线能决定等价类，当且仅当相机轴避开四条体对角线。$Q_8$ 外的单位绕某条体对角线旋转 $120^\circ$ 或 $240^\circ$。在 $d=5$，输入 $50$ 和 $25(1+i+j+k)$ 对 $v=i+j+k$ 给出相同有向图像。对 $A=2+i$ 和 $B=3+j$，它们都能以任一次序走完两次撤销。随后追加同一条 $(1-j)/2$，只有第一个输入能继续。`CERT` 对这个高度五算例，严格 Omega 后端 `3c2b408` 在空内核中重放 `Omega.HurwitzCamera.camera_equal`、`orderBA`、`orderAB`。这三个根的依赖闭包含 191 个传递声明，公理数为零。算例导入带标签的整数门、四元数运算与严格整数基础。[严格重放后端](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaChecks/InitPort/StrictReplay.lean) · [导入的整数门](https://github.com/the-omega-institute/trureturing-experiments/blob/acc066d1a34d71e2d0a8c5f3e49550c358ffb6d2/experiments/ch39-omega-research/replay/native-axis-order/OmegaLabelledGuard.lean)。`ARGUED` 在标准相机 $v=i$ 下，三条无向坐标轴恰好标出三个执行类。在单位相机轴中，达到最佳值的恰为三个坐标轴及其反向。它们使最小跨类距离达到最大值 $\sqrt2$，其中无向读数取两种符号下较小的距离。因此单位代表元上范数小于 $1/\sqrt2$ 的加性欧氏误差仍容许唯一辨别。[相机分类与严格反例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327395759) · [相机分离的锐界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327587853) · [严格整数步](https://github.com/the-omega-institute/trureturing-experiments/blob/acc066d1a34d71e2d0a8c5f3e49550c358ffb6d2/experiments/ch39-omega-research/replay/native-axis-order/OmegaHurwitzCamera.lean) · [三个重放根](https://github.com/the-omega-institute/trureturing-experiments/blob/acc066d1a34d71e2d0a8c5f3e49550c358ffb6d2/experiments/ch39-omega-research/replay/native-axis-order/ReplayHurwitzCamera.lean)

若高度隐藏，且 $u$ 独立于高度均匀抽取，则对不同高度等权抽样与对原始斜率等权抽样，任意多台归一化相机的联合读数都同分布。整数门 $1/5$ 恰在 $5\mid d$ 时通过，两种制备的极限通过率分别为 $1/5$ 和 $1/3$。 这是因为 $H_v(2d^2u)=uv\bar u$，而标量整数门读出坐标的整除性。[高度与相机观测律](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327587853)

## 一条 Hopf 像的无向直线能恢复未知的有序分割吗？ {#ou-native-hopf-word-shell}

固定总半角 $\pi/4$。取原始首段角 $0<\alpha<\pi/4$，互补的第二段角为 $\beta=\pi/4-\alpha$。

`MODEL / ARGUED` 若输入来自**单条指令词自己的最短壳**，则即使高度未知，标准 Hopf 图像的无向直线也能恢复原始分割和执行次序。令 $t=\cos(2\beta)$、$w=\sin(2\beta)$，其中 $\beta$ 为第二段半角。正序的三个坐标绝对值为 $(t,tw,w^2)$，反序则为 $(t,0,w)$。第一个坐标的绝对值确定 $\beta$，随后便得到 $n/m$。中间坐标恰在反序时为零。在 $A=2+i$、$B=3+j$ 的例子中，两组绝对值分别为 $(4/5,12/25,9/25)$ 与 $(4/5,0,3/5)$。若仅知 $d\le H$，两种次序的投影读数之间最小弦距渐近于 $\sqrt{2/H}$。[隐藏高度、固定整数门与单词重建](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327587853)

## 各自都有观测碰撞的相机，能否共同判定整数执行类？ {#ou-native-hurwitz-camera-array}

`MODEL / ARGUED` 固定已知高度 $d$，对其[由 24 点组成的共同壳](#ou-native-hopf-common-shell)上的同一个输入 $2d^2u$，用单位方向 $v_j$ 同时观测。各相机的权重 $w_j$ 为正且总和为一。每个方向上的两个单位读数取欧氏距离，无向直线读数可选择使距离最小的符号。将各通道的距离按权重取均方根，所得最小跨执行类距离满足
$$ D_{\rm or}^2=3-\max_{\varepsilon}\varepsilon^\mathsf{T}\!\left(\sum_j w_jv_jv_j^\mathsf{T}\right)\varepsilon,\qquad
D_{\rm line}^2=2-\max_{\varepsilon}\sum_j w_j\,\left|(\varepsilon\cdot v_j)^2-1\right|. $$
其中 $\varepsilon$ 取 $(\pm1,\pm1,\pm1)$，整体反号视为同一项。不同执行类输入的相对旋转绕一条体对角线转过 $120^\circ$ 或 $240^\circ$，所有通道经历同一旋转。只要所有相机轴没有同时落在同一条体对角线上，联合读数就能判定此后每个词的成功与首次失败记录；全落在同一条时存在碰撞。两种模式的最佳距离均为 $\sqrt2$。对有向读数，上式中的加权矩阵为对角矩阵当且仅当达到最佳值。对无向读数，每一条相机轴都必须为某条坐标轴或其反向。[联合距离、最优方向与解码](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328139043)

在 $k$ 条不同体对角线上各放一台相机，取相同权重，$1\le k\le4$。每台单独使用时都有碰撞。相对旋转至多固定一条所选直线，其余相机的旋转后向量与原向量点积均为 $-1/3$。于是 $D_{\rm or}^2=\tfrac83(1-1/k)$，$D_{\rm line}^2=\tfrac43(1-1/k)$。若有 $r<k$ 个已知通道缺失，保留其他通道原有权重，则最坏情形下只须将 $1-1/k$ 改为 $(k-r-1)/k$。在这 $k$ 条轴上等权能使保底距离最大。不同执行类的精确读数至少有 $k-1$ 个具名通道不同，且有一对达到下界。因而在任意 $e$ 个通道读数被替换、$r$ 个已知通道缺失时能恢复原类的充要条件是 $2e+r<k-1$。四台无向相机可以纠正一条错误读数，或容许两条已知通道缺失。`CERT` 以有理数进行四元数运算，直接枚举了 192 对跨类输入，并逐项核对含通道缺失在内的 130 种配置。[证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328139043) · [精确枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/075695a412bb1c6f177322f85048427973b4f0c1/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-camera-arrays.py)

## 优先扫描的整数程序能从一个停机时刻读出执行类吗？ {#ou-native-hurwitz-priority-time}

`MODEL / ARGUED` 在同一已知高度的共同壳上，一次体对角线观测可同时兼容三个执行类。沿预定的右指令序列保留实际后继，在第一次失败时停止。通过每个前缀的输入构成整数四元数环上的左模。只要其中包含两个不同壳类，就已张成整壳。首次出现分歧时至少两类给出相同终止记录，因此均匀抽取单位时，最优正确分类率为 $2/3$，只需尝试除以二即可达到。允许复位到同一初始输入时，两次试验足够。不限制正分母时，所需总步数的最坏值恰为二；限制分母为 $30030$ 的因子时，恰为三。[首次失败的轨迹与同输入复位](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327879412)

采用优先扫描时，每一拍都从头扫描同一张有序规则表，应用第一条能得到整数坐标的规则，全部失败便停机。取两条规则
$$ \big[\,1/2,\;(1-i-j-k)/2\,\big] $$
并记 $h=(1+i+j+k)/2$，则 $Q_8$、$Q_8h$、$Q_8\bar h$ 三类的停机步数分别为一、二、三。由于 $d$ 为奇数，坐标类输入被除以二后立即停机。半整数单位方向先右乘一次或两次 $\bar h$，随后进入坐标类。即使允许任意分母，规则表仍至少需要两项。分母限定为 $30030$ 的因子时，要由停机时刻精确识别三类，最坏情形至少须执行三拍。严格 Omega 定理 `Omega.HurwitzPriority.deterministic` 证明，对这张规则表，每个可执行的优先扫描单步有唯一后继。`CERT` 在 $d=5$ 时，`depth_one`、`depth_two`、`depth_three` 分别核查从 $50$、$25(1+i+j+k)$、$25(1-i-j-k)$ 出发的完整轨迹。后端 `3c2b408`（Lean 4.35.0） 在空内核中合并重放这四个根，依赖 `OmegaLabelledGuard`、严格整数基础与 OmegaMath 四元数运算，闭包含四个根在内共 228 个声明，公理数为零。[重放后端](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaChecks/InitPort/StrictReplay.lean)。[推导及适用范围](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327879412) · [严格程序](https://github.com/the-omega-institute/trureturing-experiments/blob/08a8d8b4f18d206bde2660f35f68eec8a069288b/experiments/ch39-omega-research/replay/native-axis-order/OmegaHurwitzPriority.lean) · [四个重放根](https://github.com/the-omega-institute/trureturing-experiments/blob/08a8d8b4f18d206bde2660f35f68eec8a069288b/experiments/ch39-omega-research/replay/native-axis-order/ReplayHurwitzPriority.lean)

若另取与 $(d,u)$ 独立的正整数尺度 $\ell$，其抽取概率为 $\ell^{-w}/\zeta(w)$，指数 $w>1$ 未知，则停机时刻为 $L=v_2(\ell)+C$，其中 $C$ 为未作倍乘时的类别停机步数。程序先逐一除去因子二。令 $q=2^{-w}$，则 $v_2(\ell)$ 服从几何分布。由 $\min(L,4)$ 的总体分布得到 $q=\Pr(L\ge4)/\Pr(L\ge3)$，继而得到 $\Pr(C=k)=(a_k-qa_{k-1})/(1-q)$，其中 $a_k=\Pr(L=k)$、$a_0=0$、$1\le k\le3$。若只观察到三步，即使固定在同一高度且相机读数相同，$w=2$ 和 $w=3$ 的两个人群也能对三种截断读数给出同一概率 $1/4,1/4,1/2$。[尺度分布、反演与反例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327984974)

## 哪些单枚原生门可以换成两枚？ {#ou-native-primitive-guard-depth}

`MODEL / ARGUED` 采用 §38.18 的 64 个地址。每枚指令是 $A\mapsto L A\bar R$，其中 $L,R$ 取自八枚 Hurwitz 单位 $(1\pm i\pm j\pm k)/2$。矩阵首列是 $L\bar R$。三爻的 Hamming 距离为 $m$ 时，其实部为 $1-m/2$，故偶 $m$ 给带符号坐标单位，奇 $m$ 给半单位。其余各列是首列左乘 $L i\bar L,L j\bar L,L k\bar L$ 所得，这三者是带符号的虚坐标单位。距离为偶数时，门矩阵为带符号坐标置换。距离为奇数时，全部矩阵项为 $\pm1/2$，且输出为整当且仅当 $A$ 的坐标和为偶数。恰两奇的输入平方范数为二模四。整数输出保持平方范数，故也恰有两个奇坐标。

原生门先检查输出为整，再除以四个输出坐标的正最大公因子。恰两奇的本原输入沿全程允许所有原生门。其它输入取奇范数 Hurwitz 提升。奇和取 $\widehat A=A$，四全奇取 $\widehat A=A/2$。整输出的公因子不能含奇素数，因为逆门分母至多为二。四全奇给全偶输出时，平方范数模八表明公因子恰为二。每个合法步骤因此在所选提升上保留相同的带符号双侧作用。

Hurwitz 整环到 $\mathbb F_4$ 的映射取 $1,i,j\mapsto1$，$h=(1+i+j+k)/2\mapsto\omega$，其中 $\omega^2+\omega+1=0$。这些像保留整基底 $1,i,j,h$ 的乘法，共轭映到平方。写 $\phi(\widehat A)=\omega^r$。奇和为 $r=0$，四全奇按模四为三的坐标数的奇偶取 $r=1$ 或 $2$。令 $\phi(L\bar R)=\omega^d$。门合法时把 $r$ 加上 $d$。$d=0$ 时对所有类合法，$d\ne0$ 时仅对 $r\ne0$ 合法。固定重复一枚 $d\ne0$ 的门，$0,-d,d$ 和两奇类在首个失败前分别成功 $0,1,2,\infty$ 次。三次二值整除观察充分且必要。首枚偶门给同一报告，首枚奇门成功后尚有三个类。

每次均匀独立抽取地址而隐去地址标签时，设 $L$ 是首个失败前的成功次数。奇和、任一四全奇类和两奇的 $\Pr(L\ge n)$ 分别为 $2^{-n}$、$2(3/4)^n-2^{-n}$ 和 $1$。从四全奇类出发，32 个地址留在本类，16 个进入另一全奇类，16 个进入奇和类。对首次进入奇和的步数求和即得尾律。

**恰取的指令数。** 记 $C_c$ 为像为 $\omega^c$ 的 Hurwitz 单位余类，$S_c\subset C_c$ 为实部 $1/2$ 的四枚原生因子，$c=1,2$。乘法满足 $S_cS_{-c}=Q_8\setminus\{-1\}$ 和 $S_cS_c=C_{-c}$。混合乘积 $x\bar y$ 在两因子相等时给 $1$，相异符号三元组恰差两位，再按取逆和循环置换得到六个纯虚单位。同类乘积 $x^2=-\bar x$ 给四枚负实部单位，不同因子相乘时实部为 $1/2$，经 $Q_8$ 共轭得四枚正实部单位。

两步目标的左右余类 $c,e$ 均非零时，每步位移只能是 $e-c$。从四全奇类 $r$ 出发，目标对 $c-e=r$ 会在首步进入奇和类，第二步的整除遂失败。这一目标对包含 32 个带符号作用与 16 个射线作用。恰 16 枚原生单门给这 16 个不同射线作用，均无严格二步射线替代。若恰一侧目标类为零，取首枚门的左右类相等。零侧的混合乘积与另一侧的完整余类在识别双侧同时变号后给全部目标。若两侧目标类都为零，同时识别变号后仅缺中心反号 $A\mapsto-A$。其余非零目标对由同类乘积覆盖。为任一目标添加末枚偶门，使它的左右类等于目标的任一非零侧，则前两步的目标至少有一侧为零。若两侧目标本来都是零，末枚取任一同类偶门。恰三步覆盖全部可达带符号作用。

| 本原制备 | 恰两步的带符号作用 | 恰两步的射线作用 | 恰三步的带符号作用 |
| --- | ---: | ---: | ---: |
| 奇和 | 95 | 48 | 96 |
| 四全奇 | 255 | 128 | 288 |
| 两奇 | 287 | 144 | 288 |

允许至多两步时，四全奇类的全部 144 个射线作用都可达，因为恰两步缺失的射线作用各有单门代表。表中以作用为单位计数。全奇本原种子 $(11,3,5,7)$ 与 $(11,3,5,9)$ 的带符号稳定子平凡，故在实际端点射线上也有恰两步的障碍。实际弧时取决于具体路线与弧钟。

对任一四全奇类，十六枚无替代的单门中有十二枚 Hamming 距离为一。它们在 $1$ 的内积均为 $1/2$。单位输入 $q$ 若满足 $\|q-1\|<1/4$，由 $|\langle q,gq\rangle-\langle1,g1\rangle|\le2\|q-1\|$，这些门仍有正内积。取 $A=(M,3,5,7)$，奇 $M>4\sqrt{83}$ 时归一后满足此界，$M$ 的两个模四余数给两个全奇类。它的带符号稳定子平凡。若作用移动 $1$，则 $\|g1-1\|\ge1$，其余坐标的变化范数至多 $2\sqrt{83}$。若作用固定 $1$，则对三个虚坐标作有符号置换，只有恒等能固定三个绝对值互异且非零的坐标。随 $M$ 增大，这十二条锐球弧的角长趋向 $\pi/3$，并保留恰两步的端点障碍。

**临界线零点抽样。** 由经典 RH 定理，所有非平凡零点都在临界线上。固定 $n$，从每个截至 $T$、按重数计的正零点纵坐标 $\gamma$，用 $6n$ 枚互异固定素数选出 $n$ 个原生地址。由固定频率的 Landau 公式和 Weyl 判据，硬位 $\operatorname{sgn}\cos(\gamma\log p)$ 的经验律趋于均匀独立。也可在给定 $\gamma$ 后独立抽取取值 $\{-1,1\}$ 的随机位，使各位均值为 $\cos(\gamma\log p)$。对执行类路径和前 $n$ 次中首个整除失败所决定的任何事件，其零点平均概率与均匀地址律相差 $O(T^{-1})$，常数依赖固定素数组。将事件按 $2n$ 个三爻符号积作 Walsh 展开。每一非常数项的频率 $\log x=\sum_p\pm\log p$ 至少含三枚不同素数。$x$ 与 $1/x$ 均非素数幂，故 Landau 主项全部消失。RH 给每个无权零点和 $O_x(\log T)$ 界，零点数为 $T\log T$ 阶。Walsh 常数项给均匀地址下的事件概率。 [Landau 围道与零点窗](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

### 两门分量中的整旋子路径 {#ou-native-primitive-integer-paths}

`ARGUED` 严格整载体只允许输出为整坐标的卦门。$\sigma=1$、$\sigma=-1$ 两分量分别对应内外爻偶数、奇数 Hamming 距离。偶数情形的门矩阵第一列 $L\bar R$ 是带符号坐标单位，奇数情形的四坐标均为 $\pm1/2$。其余列 $(L e_j\bar L)(L\bar R)$ 具有相同类型，因为 $L$ 共轭对虚坐标轴作带符号循环置换。故偶门为有符号置换，奇门的整定义域恰是偶和子格 $D_4=\{A\in\mathbb Z^4:\sum_j A_j\equiv0\pmod2\}$。平方范数模二等于坐标和模二，因此每步保持奇偶。奇和种子的整路径始终只走带符号置换门。带符号重叠仍可包含坐标的交叉项。用 $(1+i+j+k)/2$ 在两侧作共轭，使 $i,j,k$ 循环置换。坐标平方相同的奇和输入 $(1,1,1,0)$ 与 $(1,-1,1,0)$，与各自像的归一化带符号重叠分别为 $2/3$ 和 $0$。对奇和种子统一乘二保持原射线，并可在此后沿全部原生门字作整转移。

若每步取本原代表，可制备恰两个奇坐标的种子。其平方范数模四为二，所以任意整输出仍恰两奇，共因子只能为奇数。约去公因子后继续保持这一制备条件。若本原输入四坐标全奇，恰十六枚奇门给全偶输出。奇门任两行的符号模板差两位，因此与全奇输入的点积模四相同。第一行符号积与四个输入余类的符号积相符时为模四零。八条半单位射线中恰四条有该符号积，每条四地址，故共有十六枚。全偶输出的平方范数模八为四，约去二后为奇范数，本原射线进入奇和分量。

任意近恒等 lift $q=(s,v)$ 都能由恰两个奇坐标的本原制备逼近。取奇整数 $M$，将 $Mv/s$ 三分量取整，各调至多一单位使空间坐标恰一奇。所得四坐标公因子是奇数，规一射线在固定恒等邻域有一致 $O(M^{-1})$ 弦误差。统一高度指数是尖的。在斜率图 $v/s$ 中，高度至多 $M$ 的有理射线各坐标要么为零，要么绝对值至少 $1/M$。所以取一坐标斜率为 $\delta$ 阶的目标，即给统一弦精度 $\delta$ 所需高度的 $\delta^{-1}$ 阶下界。

## 在固定有理弧上，哪些整数高度可以达到？ {#ou-native-rational-arc-height-set}

`MODEL / ARGUED` 将总斜率固定为任意既约正有理数 $b/a$，令总半角为 $\arctan(b/a)$，记 $K=a^2+b^2$，取原始首段斜率 $0<n/m<b/a$。其互补段的坐标为 $(am+bn,bm-an)/g$，其中 $g$ 是两个分子的最大公因数。两种乘法次序的平方范数均为 $Kd^2$，整数径向高度为 $d=(m^2+n^2)/g$。记 $\mathcal S$ 为仅含 $1\bmod4$ 素因子的正整数集合。$K$ 为偶数时高度属于 $\mathcal S$，$K$ 为奇数时属于 $\mathcal S\cup2\mathcal S$。截至 $X$，对应集合中至多漏掉 $O_{a,b}(X/(\log X)^{3/4})$ 项。因此 $K$ 为偶数时，不同高度的首项常数与总斜率一相同，$K$ 为奇数时则是其一点五倍。证明选取满足 $g=1$ 的原始高斯整数首段，固定 $K$ 的素因子对应的方向，利用其余素因子的共轭选择进入规定角区。角傅里叶系数的模平方化为 $\cos^2(4\ell e_p\theta_p)$ 的乘积。`CERT` 在总斜率 $1/2$ 处，高度 13 无法达到。截至 $10^4$，大于一的 1630 个允许高度中恰有 1018 个能够达到。误差常数依赖所固定的圆弧。[角区证明与精确枚举](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7327331940) · [径向高度精确枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/acc066d1a34d71e2d0a8c5f3e49550c358ffb6d2/experiments/ch39-omega-research/replay/native-axis-order/rational-arc-height-support.py)

## 要辨别每个原始分割，Hopf 相机需要怎样的精度？ {#ou-native-primitive-split-precision}

`MODEL / ARGUED` 固定总半角 $\pi/4$，取满足 $0<n<m$、$\gcd(m,n)=1$ 的原始首段。按[单条指令词的最短壳逆解](#ou-native-hopf-word-shell)，每组读数取自该有序指令词所接受的最短非零输入。加性误差用环境欧氏距离度量，无向读数比较两个符号。记 $\alpha=\arctan(n/m)$、$d=(m^2+n^2)/\gcd(m+n,m-n)$。在各条指令词自己的最短输入上，取角度 $\alpha,\alpha'$ 的两个反序无向 $i$ 相机读数，两组像之间的最小弦距为 $D_Q=2\sin|\alpha-\alpha'|$。正序则为 $D_P=D_Q\sqrt{1+\cos(2\alpha)\cos(2\alpha')}$。给定 $d\le H$，在不同斜率间取最小值，两种同序弦距均渐近于 $\sqrt2/H$。事实上 $D_Q=2|mn'-m'n|/\sqrt{(m^2+n^2)(m'^2+n'^2)}$，两组奇奇坐标的行列式为偶数，而奇偶类型不同的两组平方范数之积至多为 $2H^2$。取行列式为一的一对原始坐标，令混合奇偶组与奇奇组的平方范数分别趋近高度上界 $H$ 和 $2H$，便可任意逼近此下界的常数。将两个角同时换为相对 $\pi/4$ 的余角，可让正序乘因子趋于一。因此联合恢复分割与次序时，每次读数的最坏加性误差须严格小于有限最小弦距的一半，该阈值渐近于 $1/(\sqrt2 H)$。单读次序的相应阈值渐近于 $1/\sqrt{2H}$。`CERT` 在 $H=10^5$ 的 31,838 个原始斜率上，$H\min D_Q=1.4279900\ldots$、$H\min D_P=1.4558445\ldots$。[证明与精确有限距离](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328227116) · [有限高度的精确距离](https://github.com/the-omega-institute/trureturing-experiments/blob/04817650673deb7803013d757081a2ac0d2d0110/experiments/ch39-omega-research/replay/native-axis-order/first-shell-split-resolution.py)

## 对任意两条正交整数腿，反复撤销能测到什么？ {#ou-native-arbitrary-orthogonal-undo}

`MODEL / ARGUED` 取两条正整数原始正交腿 $A=m+ni$、$B=r+sj$。从 $\ell AB$ 或 $\ell BA$ 出发，反复右乘 $B^{-1}$，直到下一状态出现非整数坐标。置 $M=r^2+s^2$、$O=M/\gcd(2,M)$、$D=O/\gcd(O,n)$。给定深度 $k\ge1$，$M$ 为偶数时令 $c_k=2^{\lfloor k/2\rfloor}$，为奇数时令 $c_k=1$。要连续成功 $k$ 步，正序的充要条件是 $c_kO^{k-1}\mid\ell$，反序则是 $c_kO^{k-1}D\mid\ell$。从末态右乘 $B$ 的整数次幂即可重建每个中间状态。反序多出的因子来自 $BA\bar B^k=mM\bar B^{k-1}+nB^{k+1}i$，两项分别落在互不重叠的坐标平面。取 $A=6+5i$、$B=2+j$，两有序积的第四坐标互为相反数，但 $D=1$，所有深度的放大量门槛都相同。对既约总斜率 $b/a$，令 $d=(m^2+n^2)/\gcd(am+bn,bm-an)$。$d$ 的奇部整除 $D$，所得商整除 $a^2+b^2$ 的奇部。因此对一切不整除 $2(a^2+b^2)$ 的素数，这条门对高度的赋值读数都是精确的。[证明与精确整数复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328090968)

`CERT` 直接用整数相乘，在 89,401 对有序原始输入上逐一检查两种次序的前九步，共计 1,609,218 个前缀。 [整数门枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/04817650673deb7803013d757081a2ac0d2d0110/experiments/ch39-omega-research/replay/native-axis-order/arbitrary-leg-undo.py)

## 两条高斯整数轴能生成哪些有理旋转？ {#ou-native-rotation-membership}

`MODEL / ARGUED` 考虑原始正高斯整数腿及其逆元生成的群在方向上的作用。秩二探测方向的三个坐标在 $\mathbb Q$ 上张成二维空间。把这个方向写为 $\alpha x+\beta y$，其中 $x,y\in\mathbb Q^3$ 线性无关，$\alpha,\beta$ 在 $\mathbb Q$ 上线性无关。有理旋转保持其无向读数，当且仅当它将 $x,y$ 同时乘以同一个符号。负号对应绕这个平面的原始法向量作半周转。

对于由 $i$、$j$ 两轴的原始高斯整数腿生成的有理旋转群，惰性素数给出充要判据。原始整数四元数 $q$ 所表示的旋转属于这个群，恰当且仅当 $N(q)$ 没有 $3\bmod4$ 的素因子。证明逆向包含时，先实现所有 Hurwitz 单位和范数为二或五的因子。在分裂素数 $p\ge13$ 处，Hurwitz 序模 $p$ 给出 $M_2(\mathbb F_p)$。旋转 $1+i,1+j$ 生成射影矩阵群中的正八面体群 $S_4$，而 $1+2i$ 在该子群之外。Dickson 的素域子群分类说明它们在 $p+1$ 条像线上传递。于是用这些小因子的乘积 $z$，可将范数为 $p$ 的高斯素元 $g$ 的像线送到目标的像线。此时 $\bar g\bar z q/p$ 属于 Hurwitz 序，其范数中的大素因子按重数少一个。反复约去即可构造所需的指令词。将相差整体符号的旋子计作一个，分解程序测试了各坐标绝对值至多为四的 2,928 个原始整数旋子，精确重建全部 944 个通过判据的旋转。故对原始法向量 $w$，其垂直平面内的秩二探测方向出现原生半周转歧义，恰当且仅当 $N(w)$ 没有惰性素因子。计数 $E(B)$ 及其基于 Dirichlet GRH 的 Euler 乘积因此度量这种歧义的实际发生数。[构造性成员判据与整数分解程序](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329362105) · [球计数与主项常数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328906798)

成员判据用于旋转。从给定整数状态执行分解出的指令词，还须逐步满足相应的整除条件。 [整数分解程序](https://github.com/the-omega-institute/trureturing-experiments/blob/8828906cb6e1501903121935981f0956e1496be3/experiments/ch39-omega-research/replay/native-axis-order/native-rotation-membership.py)

## 单一素数的各层旋转中，哪些固定给定有向轴？ {#ou-native-prime-axis-class-order}

`MODEL / ARGUED` 取素数 $p\equiv1\bmod4$，从一根有向整数轴 $W$ 的精确有理像 $RW$ 观察范数为 $p$ 的门所生成的旋转。设 $W$ 本原，$d=|W|^2>1$，$p\nmid d$，且 $-d$ 在模 $p$ 下是平方。记 $u$ 为 $p$ 上方任一素理想在二次序 $\mathbb Z[\sqrt{-d}]$ 的可逆真理想类群中的阶。固定 $W$ 的旋转，其本原旋子高度平方为 $p^e$ 时，所有正指数 $e$ 恰为 $u$ 的倍数。每个这样的指数上有两个旋转，将相反符号的旋子认同后，两个共轭理想各给出一个。这是因为固定该轴的本原旋子形如 $(s,tW)$，且 $s^2+dt^2=p^e$，其中 $s,t$ 互素。对应的主理想只能是恰好一侧素理想的幂。反过来，每个成为主理想的幂都给出固定该轴的旋子。[类阶与固定轴的旋转](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333738292)

## 使用分裂素数时，多少步后单轴首次混淆终点？ {#ou-native-prime-camera-depth}

`MODEL / ARGUED` 如果只考虑至多 $k\ge1$ 步能到达的终点，则一次这样的观测能确定终点，当且仅当 $2k<u$。它能确定步数奇偶性，当且仅当 $2k<u$ 或 $u$ 为偶数。读数相同的两个终点之相对旋转固定 $W$，且至多需要 $2k$ 步。反过来，将长度为 $u$ 的固定轴门串拆成长度至多相差一的两段 $FG$，终点 $F^{-1}$ 和 $G$ 就有相同读数。在 $p=5$ 时，三根轴 $(1,1,3),(1,2,3),(1,3,4)$ 的 $u$ 依次为 $3,4,6$，首次出现的正互素解 $(s,t)$ 依次为 $(9,2),(11,6),(109,12)$。它们首次不能区分终点的步数预算依次为二、二、三。第一根轴在此时也会混淆奇偶性，后两根轴则在任意步数下都能辨认奇偶性。[有限步数与算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333745551)

## 三坐标乘积恒为零时，一根有向轴还保留步数奇偶性吗？ {#ou-native-class-parity-zero-product}

`MODEL / ARGUED` 取 $p=89$ 和 $W=(0,1,4)$，这里 $d=17$，类阶为二。方程 $s^2+17t^2=89$ 的候选均满足 $|t|\le2$，逐一代入可见无解。下一壳上的互素对 $(64,15)$ 满足 $64^2+17\cdot15^2=89^2$。原始旋子 $(64,15W)$ 固定 $W$，所以完整终点可有歧义。所有固定轴的指数皆为偶数，故精确有理读数能确定步数奇偶性。由于 $89\equiv5\bmod12$，每一范数 89 的门模三后都按带符号置换作用。无论步数多少，$W$ 的像模三总有一个坐标为零。 [理想类群与坐标乘积恒零的例子](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333738292)

## 固定门素数时，能用轴的选择指定首次混淆终点的步数吗？ {#ou-native-prescribed-prime-camera-depth}

`MODEL / ARGUED` 固定素数 $p\equiv1\bmod4$ 与整数 $m\ge2$。在范数为 $p$ 的门所生成的群内，可以选取一根本原整数轴，使固定它的非恒等旋转首次出现在本原旋子高度平方为 $p^m$ 的壳上。在首指数为 $m$ 且 $p\nmid |W|^2$ 的所有本原整数代表元 $W$ 中，最大的长度平方恰为 $p^m-4$。首次混淆终点的步数预算为 $k=\lceil m/2\rceil$。当 $m$ 为奇数，这也是首次混淆步数奇偶性的预算。当 $m$ 为偶数，任意预算下都能辨认奇偶性。

取 $d=p^m-4$，它模八余一或五。由本原三平方定理，可选取 $W\in\mathbb Z^3$，使其长度平方为 $d$，且三个坐标的最大公因数为一。本原旋子 $(2,W)$ 固定此有向轴，范数为 $p^m$。对任一本原旋子 $Q$，若其范数为 $p^e$ 且 $e\ge2$，则它模 $p$ 的矩阵秩为一。取核直线相同的范数 $p$ 的门 $b$，则 $U=Q\bar b/p$ 为范数 $p^{e-1}$ 的整旋子，且 $Q=Ub$。若有素数整除 $U$ 的每个坐标，它也整除 $Q$ 的每个坐标，故 $U$ 仍为本原旋子。迭代到范数 $p$ 时，余下的旋子本身就是一个门，于是 $(2,W)$ 可写成长为 $m$ 的门串。此外 $-d\equiv4\bmod p$。由于 $d>p^{m-1}$，较低正指数壳上的方程 $s^2+dt^2=p^e$ 均无 $t\ne0$ 的解。由于 $d>1$，单位壳中固定此轴的旋转只有恒等旋转。再应用上文的理想类阶与有限步数判据即可。[本原三平方判据，§1](https://arxiv.org/abs/1411.1272) · [素数门分解](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333029881)

为证上界，将首个固定轴的旋子写为 $(s,tW)$，其中 $t\ne0$。若 $|t|\ge2$，则 $|W|^2\le p^m/4<p^m-4$。当 $|t|=1$ 时，取 $s=0$ 与 $p\nmid |W|^2$ 矛盾。取 $|s|=1$ 将给出 $|W|^2=p^m-1\equiv0\bmod4$，迫使三个坐标全为偶数。因此 $|s|\ge2$，得到 $|W|^2\le p^m-4$，而 $|s|=2$、$|t|=1$ 达到等号。取 $p=5$，三根轴 $(1,2,4),(2,6,9),(2,16,19)$ 的长度平方依次为 $21,121,621$，分别实现首指数 $2,3,4$。[锐界与算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333974720)

## 素数门相机忽略朝向时，单根轴损失哪些信息？ {#ou-native-prime-projective-axis}

`MODEL / ARGUED` 固定素数 $p\equiv5\bmod24$，考虑由范数为 $p$ 的整数四元数生成的旋转。取 $A=(1,1,0)$，其有向像能确定旋转。由于 $X^2+2$ 在模 $p$ 下不可约，当本原旋子高度平方为 $p^e$ 时，该像的最简分母恰为 $p^e$。无向直线仍确定这个分母，因而能辨认步数奇偶性。在每个完整的正指数壳上，每条直线读数恰对应两个终点。绕第三坐标轴的半周旋转 $K$ 将 $A$ 送到 $-A$，且属于该群。任取范数为 $p$ 的旋子 $q$，范数同为 $p$ 的 $kq$ 与 $\bar q$ 的乘积是 $pk$，代表 $K$。有向稳定子平凡，因此直线稳定子恰由恒等与 $K$ 构成。右乘 $k$ 只是将四个整数坐标置换并改变其中的符号，保持本原高度，将不同终点两两配对。当预算 $h\ge2$ 时已包含整个单位壳，所有至多 $h$ 步可达的终点也按同样方式配对。[素数门的有向观测](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333738292) · [射影观测](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334190092)

## 两根无向直线何时能共同确定旋转？ {#ou-native-prime-projective-pair}

`MODEL / ARGUED` 在同一素数与门群下取 $B=(1,1,2)$。其有向像能辨认步数奇偶性，但其无向直线会将零步终点与某个一步终点混淆。事实上，$p=2a^2+3c^2$。由二次互反律，模 $p$ 时 $-1$ 是平方，$2$ 与 $3$ 都是非平方，故可取 $t^2\equiv-6\bmod p$。本原二次型 $[p,2t,(t^2+6)/p]$ 的判别式为 $-24$，并且表示 $p$。该判别式下的两个约化型是 $x^2+6y^2$ 与 $2x^2+3y^2$。第一个型无法表示 $p\equiv2\bmod3$。向量 $n=(a-c,-a-c,c)$ 垂直于 $B$ 且长度平方为 $p$，故纯旋子 $(0,n)$ 一步就将 $B$ 送到 $-B$。取 $p=5$ 时可以选 $n=(0,-2,1)$。

同时读取 $A,B$ 的直线便能辨认终点。由于 $A\cdot B=2$，同时保持两条直线的旋转只能给两根向量相同的符号。正号给出恒等旋转。负号给出绕公共法向 $(1,-1,0)$ 的半周旋转，其本原旋子高度平方为二。该群的本原高度平方只能是奇素数 $p$ 的幂。若将整个范数二壳加入生成集，便纳入这个半周旋转，联合稳定子的阶成为二。为作有限核对，枚举相反符号视为相同的本原范数 $p$ 旋子，至多乘两步，将每个像化成忽略整体符号的本原整数直线。在 $p=5$ 时，$148$ 个终点在 $A$、$B$ 和双线上依次给出 $74$、$100$、$148$ 种读数。在 $p=29$ 时，对应四个计数为 $3604$、$1802$、$3364$、$3604$。[素数门分解](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7333029881) · [射影稳定子](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334190092)

## 有多少个有理观测平面允许原生半周转？ {#ou-native-ambiguous-plane-count}

`MODEL / ARGUED` 令 $E(B)$ 为欧氏长度至多 $B$、平方范数不含高斯惰性素因子的带符号原始法向量数。采用覆盖全部导子的 Dirichlet GRH 输入，欧氏球中有 $E(B)\sim K B^3/\sqrt{\log B}$，其中
$$K=\frac6\pi\prod_{p\equiv1(4)}\left(1+\frac1{p(p+1)}\right)\prod_{p\equiv3(4)}(1-p^{-2})^{-1/2}.$$
每个入选平方长度都形如 $e n m^2$，其中 $e\in\{1,2\}$，$n$ 平方自由，$n,m$ 的素因子均为分裂素数。记 $D=-4en$。由高斯三平方公式和二次序类数公式，有符号原始表示数为 $r_3^*(enm^2)=(24/\pi)m\sqrt{en}\,L(1,\chi_D)\prod_{p\mid m}(1-\chi_D(p)/p)$。特别地，$r_3^*(1)=6$。计算光滑一次矩时，非平方的 Jacobi 符号扭转项经 Mellin 反演后发生抵消。扭转分裂素数级数的平方分解为两个 Dirichlet $L$ 函数及收敛因子；临界线右侧的无零点性给出该处的解析平方根。余下的平方项再对 $m$ 求和，得到上述绝对收敛乘积。乘至素数 $99{,}991$ 的值为 $2.16102151679\ldots$。取 $B=100$ 时精确计数为 $993{,}762$。计数结论使用解析推导及宿主 Lean 中的零点位置定理。[一次矩与 Euler 乘积](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328906798) · [增长量级的独立证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328723255) · [宿主 Lean 的 Dirichlet 无零点定理](https://github.com/the-omega-institute/trureturing/blob/9a55199d10c44245480ca1bb7c7110aa9a7e70bb/D5/S3/Zeros/GRH.lean#L22) · [有限计数与乘积截断程序](https://github.com/the-omega-institute/trureturing-experiments/blob/8828906cb6e1501903121935981f0956e1496be3/experiments/ch39-omega-research/replay/native-axis-order/native-detector-leading-constant.py)

## 有歧义的观测平面，其法向量指向哪里？ {#ou-native-ambiguous-plane-directions}

`MODEL / ARGUED` 这些平面法向量在方向上趋于均匀分布。对固定的非常数球谐函数 $Y$，即使给予任意径向权重 $|c_n|\le1$，半径 $B$ 内的原始向量加权和仍为 $O_Y(B^{5/2})$。相应的三平方球谐 theta 级数是尖点形式。对 Fourier 系数应用 Parseval 等式，再用 Möbius 反演除去坐标的共同因子，即得此界。它小于径向计数 $E(B)\asymp B^3/\sqrt{\log B}$ 的量级。对任意有界 Jordan 可测集 $A$，记 $E_A(B)$ 为 $BA$ 内的入选法向量数。球面均匀分布和每个固定 $t>0$ 的径向极限 $E(tB)/E(B)\to t^3$ 给出 $E_A(B)/E(B)\to\operatorname{vol}(A)/(4\pi/3)$。特别地，若球的主项常数为 $K$，盒 $[-B,B]^3$ 的常数就是 $6K/\pi$。此处计数保留法向符号；按无向平面计数时，每对反向法向量对应同一平面。[角向估计与区域极限](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329000855)

## 一个原生旋子的多少倍可以由整数指令实际到达？ {#ou-native-minimum-integer-dilation}

`CERT / ARGUED` 从八个带符号的坐标单位之一出发，乘以 $i$ 轴或 $j$ 轴的原始高斯整数腿，每条腿的实部为正，虚部坐标可正可负且非零。令 $D(q)$ 为存在乘积等于 $D(q)q$ 的最小正整数尺度。范数为 13 的旋子 $q=(1,2,2,2)$ 首次出现在尺度十。精确乘积为 $(-k)(1+2i)(2+3j)(1+i)(1+2j)(1+i)=10q$。逆推时枚举所有可能的末腿，可排除一至九的尺度。在尺度十处，`Omega.NativePrimeDilation.fiveTickUndoAtTen` 核验全部五条连续的有条件逆指令。严格后端 `3c2b408`（Lean 4.35.0） 在空内核中重放这个根，依赖 `OmegaUndoWord`、严格整数基础与 OmegaMath 四元数运算，闭包含 272 个传递声明，公理数为零。[重放后端](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaChecks/InitPort/StrictReplay.lean)。[整数重建与严格见证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329490848) · [穷举整数重建](https://github.com/the-omega-institute/trureturing-experiments/blob/518473f9792d6843c0bee769909c2097a39bce04/experiments/ch39-omega-research/replay/native-axis-order/native-dilation-cost.py) · [严格 Omega 定理](https://github.com/the-omega-institute/trureturing-experiments/blob/518473f9792d6843c0bee769909c2097a39bce04/experiments/ch39-omega-research/replay/native-axis-order/OmegaNativePrimeDilation.lean) · [空内核重放](https://github.com/the-omega-institute/trureturing-experiments/blob/518473f9792d6843c0bee769909c2097a39bce04/experiments/ch39-omega-research/replay/native-axis-order/ReplayNativePrimeDilation.lean)

## 在分裂素数壳上，整数放大成本怎样增长？ {#ou-native-prime-shell-dilation}

`MODEL / ARGUED` 对分裂素数 $p$，在范数为 $p$ 的 $8(p+1)$ 个带符号整数旋子中，对每个 $1\le L<p$，满足 $D(q)\le L$ 的至多有 $O(L^2/\sqrt{\log(2L)})$ 个。若一个指令词合成了 $dq$，且 $1\le d\le L<p$，则恰有一条腿的范数含 $p$。在其前缀与后缀中，至少一侧的范数不超过 $L$。模 $p$ 后，这条秩一腿的像线和核线是其自身旋转轴的两条特征线。两条允许轴 $i,j$ 合计给出四条固定的候选线。对固定的短前缀 $U$，$q$ 的像线是这四条线经 $U$ 变换后的候选之一。对固定的短后缀 $V$，$q$ 的核线是这四条线经 $V^{-1}$ 变换后的候选之一。每条线至多对应 24 个旋子。因此所需尺度的中位数至少为 $c\sqrt p(\log p)^{1/4}$。令 $\gamma=1+(2/3)\log_5 2$，则全壳上有 $D(q)\le p^{2\gamma+o(1)}$，而比例趋于一的旋子满足 $D(q)\le p^{\gamma+o(1)}$。这些上界利用范数五的 Ramanujan 图传送高斯像线，同时计入用两条允许轴实现第三条轴的整数放大成本。[计数下界与 Ramanujan 图上界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329314692) · [范数五的 Ramanujan 图定理](https://doi.org/10.1007/BF02126799)

## 有理探测方向到什么高度会首次混淆两个原生旋转？ {#ou-native-rational-projective-budget}

`MODEL / ARGUED` 以原始带符号整数向量 $w$ 表示有理探测方向。对给出相同无向读数的两个不同原生旋转 $R_1,R_2$，取 $R_1^{-1}R_2$ 的原始整数旋子的欧氏长度为相对高度。发生碰撞的旋转对所能达到的最小相对高度就是首次歧义高度。首次原生无向歧义的高度，是满足 $u\perp w$ 且 $|u|^2$ 无惰性素因子的最短原始向量 $u$ 的长度。在坐标平面中选择一条垂直轴，就能在高度 $|w|$ 以内找到碰撞。若均匀抽取长度不超过 $B$ 的带符号原始探测向量，当 $T\log B=o(B)$ 且 $T\to\infty$ 时，高度 $T$ 内这些垂直轴线的平均数（相反符号计作同一条轴线）渐近于
$$\frac{9K\zeta(3)}{16\zeta(2)}\frac{T^2}{B\sqrt{\log T}}.$$
证明对每个 $u$ 在余体积为 $|u|$ 的垂直格内计数原始探测向量，再用[基于 Dirichlet GRH 的球计数](#ou-native-ambiguous-plane-count)求和。因此对任意固定 $\alpha<1/4$，首次歧义高度超过 $\sqrt B(\log B)^\alpha$ 的概率趋于一。固定 $0<a<1$，在环壳 $aB<|w|\le B$ 中，若 $T^2\le aB$，两条不同的短垂直轴将给出比 $w$ 更短的非零整数叉积，故每个探测方向至多有一条合格的垂直轴线。此时碰撞概率等于轴数均值，渐近式多出因子 $(1-a^2)/(1-a^3)$。[关联计数与有限算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329603751)

`CERT` 在 $16<|w|\le32$ 中共有 99,936 个带符号原始探测向量。轴高上限为 4 时，恰有 29,040 个向量各有一条允许轴。上限为 6 时，58,080 个向量有至少一条允许轴，关联总数为 67,728。 [精确关联计数](https://github.com/the-omega-institute/trureturing-experiments/blob/4f342d74255195822a4ffa712342fddada32d1d6/experiments/ch39-omega-research/replay/native-axis-order/native-camera-incidences.py)

## 秩二方向的无理参数怎样决定读数间距？ {#ou-native-rank-two-irrationality}

`MODEL / ARGUED` 对于秩二方向 $A+tB'$，设 $A,B'$ 是线性无关的有理向量、$t$ 是无理数，并且绕该平面法向量的半周转不属于原生群。单个无向读数可识别全部原生旋转。取相对原始四元数的欧氏长度至多为 $T$ 的非恒等原生旋转，记其读数与恒等读数间的最短无向弦距为 $\delta(T)$，则 $-\log\delta(T)/\log T$ 的上极限恰为 $t$ 的无理性指数。距离下界来自 $1,t$ 的整数线性式。选取两个坐标，使其比值为 $t$ 的非常数有理分式线性变换，再取连分数渐近分数，便得到坐标平面内的原生半周转。统一间距 $\delta(T)\asymp T^{-2}$ 恰在 $t$ 为坏逼近数时成立。在同一可识别平面内选取 Liouville 数后，沿一个子序列，间距小于任意多项式倒高度尺度。[精度分类](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329662506)

## 随机实探测方向的两种读数可以有多近？ {#ou-native-random-real-camera}

`MODEL / ARGUED` 在单位球面上均匀抽取 $v$。令 $R$ 遍历原始四元数欧氏长度至多为 $T$ 的非恒等原生旋转，取 $\min(\|Rv-v\|,\|Rv+v\|)$ 的最小值为无向弦距 $\delta_v(T)$。令 $N_T$ 为长度在 $(T/2,T]$ 内的不同原生半周转轴线数。基于 Dirichlet GRH 的球计数给出 $N_T\sim(7K/16)T^3/\sqrt{\log T}$。当 $sN_T\to0$ 时，$\delta_v(T)\le s$ 的概率趋于零；当 $sN_T\to\infty$ 时，该概率趋于一。半周转轴近乎垂直于探测方向时，会使所测向量近乎反向。两条轴同时如此的概率涉及轴夹角正弦的倒数。角向均匀分布与近邻轴对的统一计数给出其均值 $\pi/2$，从而得到二阶矩估计。对几乎每个固定标定方向，均有 $\limsup_{T\to\infty}(-\log\delta_v(T))/\log T=3$。在 $1/N_T$ 的固定倍数处，极限分布仍待确定。[随机实方向、球带交集与精度指数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329944498)

## 在临界灵敏度下，哪些平面会让大量半周转轴同时产生歧义？ {#ou-native-critical-planar-clusters}

`MODEL / ARGUED` 在 $T/2<|u|\le T$ 的壳层里，在单位球面上均匀抽取的方向 $v$ 能测到 $Z_T$ 条满足 $|v\cdot u|\le\epsilon |u|$ 的原生半周转轴。灵敏度取临界尺度 $N_T\epsilon\to\lambda>0$ 时，前两个下降阶乘矩趋于 $\lambda,\lambda^2$。还有一种罕见的同时歧义。在阈值 $9T^2/(8\pi)$ 处，
$$
       \Pr\!\left(Z_T\ge\frac9{8\pi}T^2\right)\sim3\epsilon^2 .
$$
三条无向坐标法线各自对应一个平面，壳中该平面全部轴的数目除以 $T^2$ 趋于 $9/(4\pi)$。对其中一条法线 $w$，记 $r=\sin(\angle(v,w))/\epsilon$。当 $r\le1$ 时，相机测到该平面的全部轴。固定 $r>1$ 时，测得比例趋于 $(2/\pi)\arcsin(1/r)$，在 $r=\sqrt2$ 时恰为一半。法线两端 $r<\sqrt2$ 的两个球冠对此半密度事件合计贡献渐近概率 $\epsilon^2$。一般地，对长度为整数 $m$ 的原始法向 $w$，平面密度为 $A_w=(9/(4\pi m))\prod_{p\mid m,\ p\equiv3(4)}p/(p+1)$。对其余原始法向，二次剩余筛给出平面密度零。若 $c>0$ 固定且阈值 $cT^2$ 避开所有平台值 $c=A_w$，每条满足 $A_w>c$ 的无向法线贡献 $\tfrac12\csc^2(\pi c/(2A_w))\,\epsilon^2$。三维格的体积填装估计说明，这种规模的聚簇只能来自有限多个平面。利用钉版壳层计数，一个坐标平面就足以使第三下降阶乘矩至少按 $\log T$ 增长。固定探测条数的极限分布仍待判定。[填装及矩下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330050106) · [平面分类与尾概率常数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330083022)

## 两组平面阵列的交叉点积能同时缩小到什么程度？ {#ou-native-two-plane-orthogonality}

`MODEL / ARGUED` 用单位向量代表无向直线，取较小的夹角 $0\le\alpha,\beta\le\pi/2$。固定夹角为 $\beta$ 的两条无向空间轴，再将两条标定线安置在规定夹角 $\alpha$ 上。四个点积绝对值中，最大者所能达到的最小值为 $\sin(\alpha/2)\sin(\beta/2)$。交换待测轴与标定线，误差保持相同。在三维欧氏空间中，对各自张成平面的两组有限无向轴，把各组方向按模 $\pi$ 的角度排在圆上，记最大空隙为 $G_A,G_B$。两组的最优误差为 $\cos(G_A/2)\cos(G_B/2)$。可令两平面的交线分别对准各组最大绝对点积最小的方向，并令其余两个平面内方向互相垂直。在更高维空间，两组张成空间的维数之和等于环境维数加一时也有这个乘积结构。若在二维空间放置两组正交基，则最优值为 $1/\sqrt2$，高于两个因子的乘积 $1/2$。`CERT` 在整数 Cayley 坐标上，四次读数的平方和恒等式、平面矩阵块的能量恒等式及其非负整数权下界已在严格后端 `3c2b408`（Lean 4.35.0）重放，导入 `OmegaMath.Geometry.Cayley3D.Matrix` 与严格整数基础，涵盖三个根、205 条传递声明、零公理。[阵列定理](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330270084) · [严格代数与归一化](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330414702) · [严格重放后端](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaChecks/InitPort/StrictReplay.lean) · [严格整数恒等式](https://github.com/the-omega-institute/trureturing-experiments/blob/4533d8939f809252084388c7d89abee4c8044c98/experiments/ch39-omega-research/replay/native-axis-order/OmegaTwoPlaneOrthogonality.lean) · [空内核重放](https://github.com/the-omega-institute/trureturing-experiments/blob/4533d8939f809252084388c7d89abee4c8044c98/experiments/ch39-omega-research/replay/native-axis-order/ReplayTwoPlaneOrthogonality.lean)

## 两台标定相机可以同时漏辨多少条半周转轴？ {#ou-native-two-camera-shell}

`MODEL / ARGUED` 设两台相机的单位方向 $v_1,v_2$ 之间的较小夹角为 $\alpha$。由 $u$ 代表的壳层轴线同时落在两条观测带内，是指 $|v_i\cdot u|\le\epsilon |u|$ 对 $i=1,2$ 均成立。在原生半周转轴壳层 $T/2<|u|\le T$ 内，令 $M_T(\alpha)$ 为能同时落在两台相机半宽 $\epsilon$ 探测带内的最多轴数。取单相机临界灵敏度 $N_T\epsilon\to\lambda>0$。若 $\alpha/\epsilon\to s$，则 $M_T(\alpha)/T^2\to(9/(4\pi))f(s/2)$。其中 $0\le r\le1$ 时 $f(r)=1$，$r>1$ 时 $f(r)=(2/\pi)\arcsin(1/r)$，并取 $f(\infty)=0$。由此，两组读数能够共同保留坐标平面半数轴的极限夹角为 $2\sqrt2\,\epsilon$，在阈值两侧分别成立严格判断。若夹角固定为正，充分大的壳层至多留下一个共同轴，也存在恰好保留一个的定向。[双相机壳层计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330299554)

## 双平面最优值何时能由原生旋转取到？ {#ou-native-rational-attainment}

`MODEL / ARGUED` 固定两对夹角严格介于零和直角之间的有理轴。若要用有理旋转达到四个点积绝对值的最优界，每对轴的单位代表之和、之差所定的直线都须为有理线。把每对的角平分线、差向线与法线列作标架，旋转须将自己的角平分线送到另一对的法线，差向线送到差向线，法线送到角平分线。每对对应线的有理代表还须具有相同的平方范数类，类按相差一个有理平方识别。这些条件也充分，给出四个有理旋转；对其原始旋子检验素因子即可判定有无原生极小值。例如两侧都用 $(1,6,-2),(-1,2,-6)$，两轴的平方长度同为 $41$，最佳绝对点积为 $9/41$。四个有理极小旋转的旋子平方范数为 $18,18,9,9$，都含惰性素数 $3$。原生旋子高度限制为 $T$ 时，超出 $9/41$ 的最小误差恰为 $1/T$ 量级。[达到最优值的判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330643453) · [四个极小旋转与锐界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330470872)

## 保持转轴时，原生旋转能把缺失的有理旋转逼近到什么程度？ {#ou-native-pell-axis-approximation}

`MODEL / ARGUED` 固定原生群以外的一个有理旋转，在原始旋子的欧氏长度至多为 $T$ 的原生旋转中，它与最近旋转的角距离随 $T$ 增大按 $1/T$ 缩小，常数依赖于目标。在同一条轴线上即可达到这个上界的量级。取其原始旋子 $q_0=(s,v)$，令 $s\ge0$、$D=|q_0|^2$。因 $D$ 含惰性素因子，$A=D-1$ 为正非平方数。利用范数为一的 Pell 单位，可构造一列相邻比有界的递增整数 $n$，以及满足 $y^2=A n^2+2sn+1$ 的整数 $y$。于是 $1+nq_0$ 的虚部为 $nv$，平方范数为 $n^2+y^2$，并且 $n,y$ 互素，每一步都给出原生旋转。对任一原生旋转的原始旋子 $q$，其旋子直线均与目标 $q_0$ 的旋子直线不同，故两者的整数外积非零，给出角误差下界。`CERT` 严格后端 `3c2b408`（Lean 4.35.0）导入 `OmegaMath.Algebra.Quaternion` 与严格整数基础，已重放 Pell 轨道范数、旋子的 Gram 恒等式及双平方范数恒等式，涵盖三个根、188 条传递声明、零公理。[Pell 构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330604598) · [重放源码](https://github.com/the-omega-institute/trureturing-experiments/pull/634) · [严格重放后端](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaChecks/InitPort/StrictReplay.lean) · [Pell 与 Gram 恒等式](https://github.com/the-omega-institute/trureturing-experiments/blob/202d03697622513188648b8e7eaf6656e62d83fa/experiments/ch39-omega-research/replay/native-axis-order/OmegaNativePellAxis.lean) · [空内核重放](https://github.com/the-omega-institute/trureturing-experiments/blob/202d03697622513188648b8e7eaf6656e62d83fa/experiments/ch39-omega-research/replay/native-axis-order/ReplayNativePellAxis.lean) · [同轴逼近的整数核验](https://github.com/the-omega-institute/trureturing-experiments/blob/202d03697622513188648b8e7eaf6656e62d83fa/experiments/ch39-omega-research/replay/native-axis-order/native-pell-axis.py)

## 按旋子高度计有多少原生旋转，它们怎样覆盖旋转群？ {#ou-native-full-shells-and-covering}

`MODEL / ARGUED` 取原始旋子的欧氏长度为高度，相差整体符号的旋子代表同一旋转。高度 $T$ 以内原生群中的不同旋转数渐近于 $K_4 T^4/\sqrt{\log T}$，其中 $K_4=(15/16)\prod_{p\equiv1(4)}(1+p^{-2})\prod_{p\equiv3(4)}(1-p^{-2})^{1/2}$；在 $T=100$ 时恰有 $42\,246\,832$ 个。利用 Jacobi 四平方公式并去除公因子，可以计数每个原始壳层。沿任何趋于无穷的非空平方高度序列，旋转方向在 $SO(3)$ 上趋于 Haar 均匀分布，这由球谐权的尖点形式估计给出。对每个实旋转，一致构造可达 $O(T^{-1/2})$ 角误差。选取绝对值较小的一个旋子坐标，将另三维的方向近似为长度 $m$ 为整数的整数向量，再取与 $m$ 互素的剩余坐标；所得平方范数是两个互素整数的平方和。最坏情形误差下界为 $1/T$ 量级。[计数与壳层分布](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331297521) · [全群一致逼近](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331101819)

## 在指定整数轴上，原生转角的最大空隙有多大？ {#ou-native-fixed-axis-covering}

`MODEL / ARGUED` 固定一条原始整数转轴 $w$，取该轴上原始旋子长度至多为 $T$ 的原生旋转，可以把该轴的每个实转角逼近到 $O_w(T^{-2/3})$。当 $w\cdot w$ 非平方时，两族二次参数给出这个上界。在一个奇素数处作二次非剩余检验，可知两族的有限有理斜率像不相交。当 $|w|=m$ 为整数时，在平面旋子格的一类固定同余点中取整，给出更强的 $O_w(T^{-1})$ 上界。在这种情形，充分大 $T$ 下最大的转角空隙恰为 $2\arctan(m/A_T)\sim2m/T$。其中 $A_T$ 是不超过 $\sqrt{T^2-m^2}$、且与 $m$ 的所有高斯惰性素因子互素的最大整数；有一条最大的空弧紧邻恒等旋转。[两族参数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331019334) · [整数长度轴的空弧](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330982550)

## 哪种素数限制会改变几乎每个旋转可达到的精度？ {#ou-native-prime-metric-threshold}

`MODEL / ARGUED` 固定同一个实旋转目标，用旋转角测量误差，允许使用哪些门会改变可达到的精度。以原始整四元数表示有理旋转，整体反号视为同一表示，记其欧氏长度为 $H$。对 Haar 测度下几乎每个目标，无穷多个原生旋转达到误差 $<H^{-4/3}(\log H)^{-a}$ 的充要条件是 $a\le 1/6$。允许全部有理旋转时，临界条件是 $a\le 1/3$。取 $a=1/4$，同一个典型目标有无穷多个达到精度的有理逼近，其中只有有限多个来自原生门。原生门要求旋子的平方范数没有 $3\bmod 4$ 素因子。这组素数共同决定每个高度可用的方向数。 [素数剩余类与临界指数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331510180)

## 怎样判定收缩观测球中有无穷多次命中？ {#ou-native-monotone-ball-law}

`MODEL / ARGUED` 设目标误差半径 $\psi(h)$ 单调不增且趋于零。若禁用的奇素数在有限个例外以外构成固定模数的一组既约剩余类，占全部既约类的比例为 $\delta<1$，则判据为 $\sum_{h\ge2}h^3\psi(h)^3/(\log h)^\delta$。级数发散时，无穷多次命中的目标占全部 Haar 测度，收敛时其测度为零。原生群对应 $\delta=1/2$，所有有理旋转对应 $\delta=0$。每个二进高度壳内的中心数与 $H^4/(\log H)^\delta$ 同阶。对两个高度同时作上界筛，可控制造成观测球重叠的中心对数。与壳计数及旋转平移不变性相结合，这给出级数发散时的结论，并允许半径跳降。对 $0<s<3$，把判据中的 $\psi(h)^3$ 换成 $\psi(h)^s$，则发散和收敛分别对应每个非空球内的 Hausdorff $s$ 维测度为无穷和零。上述判据描述随高度增长反复逼近的目标。要在指定的有限高度控制所有目标的最大误差，另需覆盖估计。 [原生旋转对估计](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331501357) · [单调逼近定理](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331505749) · [素数剩余类对照](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331510180)

## 保留一条有向坐标轴还能判定有理旋转的原生成员资格吗？ {#ou-native-coordinate-hopf-membership}

`MODEL / ARGUED` 相机只保留一个有理标架的第一条有向轴，仍能判定原生门的素数限制。把单位方向约为 $(A,B,C)/d$，取 $d>0$。当且仅当 $d$ 没有 $3\bmod4$ 素因子，给出这个读数的所有有理旋转都属于原生群。该方向的最小整数旋子平方高度在 $A$ 为奇数时等于 $d$，在 $A$ 为偶数时等于 $2d$。在高斯整数上将射影旋子对 $[u:v]$ 约至互素，其余整数提升都是把两项同时乘一个高斯整数 $z$。原始整旋子要求 $z$ 的实、虚部互素，故其范数不含惰性素因子。最小提升的 Hopf 坐标在约分时至多约去一个 2。这使读数的最简分母足以判定整条有理纤维是否原生。例如最简分母为三的方向没有原生提升，而 $(3,4,0)/5$ 的每个有理提升都属于原生群。 [高斯整数提升与分母](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331753427)

## 限定旋子高度后，有多少个不同的有向坐标轴读数？ {#ou-native-coordinate-hopf-height-count}

`MODEL / ARGUED` 每个满足条件的奇分母 $d$ 恰有 $6\varphi(d)$ 个不同有向读数。其中 $2\varphi(d)$ 个的最小平方高度为 $d$，另有 $4\varphi(d)$ 个为 $2d$。旋子高度不超过 100 时，原生群有 $42\,246\,832$ 个旋转，这台相机能读出 $14\,879\,526$ 个方向。相机将相差一个绕输入轴的有理相位的旋转识别为同一方向。[纤维判据与计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331753427)

`CERT` 在旋子高度十以内直接枚举整数四元数，逐壳核对两个计数、各提升的原生成员资格和各读数的最小平方高度。Jacobi 四平方公式与 Euler 函数复算得到高度一百的总数。[精确枚举与算术计数](https://github.com/the-omega-institute/trureturing-experiments/blob/ca78365b07de9a28ce13d97036d61cb53b629b1c/experiments/ch39-omega-research/replay/native-axis-order/native-coordinate-hopf-count.py)

## 典型有向球面方向会反复达到怎样的收缩误差？ {#ou-native-coordinate-camera-log-precision}

`MODEL / ARGUED` 对单条有向 Hopf 读数，记 $H$ 为实现候选方向所需的最小原始旋子高度。对球面均匀抽取的目标，几乎必然有无穷多个不同原生方向达到角误差 $<H^{-2}(\log H)^{-a}$ 的充要条件是 $a\le 1/4$。允许全部有理旋转时，临界条件变为 $a\le 1/2$。更一般地，对单调不增且趋于零的正半径 $\psi$，判据为 $\sum_{h\ge2} h^3\psi(h)^2/\sqrt{\log h}$。级数发散时无穷次命中的目标占全部球面面积，收敛时其面积为零。允许全部有理旋转的判据去掉对数分母。在高斯射影坐标中，两个邻近中心 $x/m,y/n$ 给出很小的非零行列式 $xn-my$。固定该行列式，用高斯整数上的 Kloosterman 和估计同时筛选两个范数，便能控制观测球重叠的对数目。 [高斯整数筛与收缩目标](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331914999)

## 在同一固定高度预算下，最佳角误差相差多少？ {#ou-native-coordinate-camera-fixed-budget}

`MODEL / ARGUED` 也可以在同一给定预算下比较两组门。高度不超过 $H$ 时，原生方向到球面目标的最小角误差，其任一介于零与一之间的固定分位数都与 $H^{-2}(\log H)^{1/4}$ 同阶。允许全部有理旋转时相应尺度为 $H^{-2}$。对同一个均匀抽取的目标方向，记两种最佳误差分别为 $D_{\rm n},D_{\rm q}$，则 $\log(D_{\rm n}/D_{\rm q})/\log\log H$ 依概率趋于 $1/4$。这个比值比较同一预算下各自的最佳近似。无穷次命中的判据允许每个目标在各自不同的高度达到给定精度。[逼近级数与固定预算估计](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331914999)

## 一条轴的读数何时能判定成员资格或识别旋转？ {#ou-native-line-membership-and-injectivity}

`MODEL / ARGUED` 当相机输入是一条无向直线，判定门的归属与识别具体旋转各有自己的条件。设 $J$ 为保持输入读数的有理旋转所成的群，$G$ 为原生群。共享同一读数的全部有理旋转构成陪集 $RJ$，其中 $R$ 为给出该读数的一个旋转，因此读数能判定未知有理旋转是否原生的充要条件是 $J\subseteq G$。已知旋转原生时，能从读数唯一识别它的充要条件是 $J\cap G=\{1\}$。对 $(1,\sqrt2,0)$ 所在直线，唯一的非平凡有理稳定子元素是绕第三轴的原生半转。因此读数能判定原生归属，却会将两个原生旋转识别为同一个读数。对 $(1,\sqrt2,-1-\sqrt2)$ 所在直线，绕 $(1,1,1)$ 的半转平方范数为三，属于原生门禁止的情形。这个读数能区分全部原生旋转，而恒等旋转与该非原生半转给出同一条直线。 [相机稳定子证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331938992)

## 哪些有理轴可以保留原生成员资格？ {#ou-native-rational-membership-axes}

`MODEL / ARGUED` 当输入轴由原始整向量 $w$ 张成时，有向读数和无向读数能判定原生归属的充要条件相同，即 $|w|$ 是整数且没有 $3\bmod4$ 的素因子。这些轴恰是坐标轴的原生轨道。在所有长度不超过 $X$ 的原始整向量中，它们所占比例的量级为 $1/(X\sqrt{\log X})$。[相机稳定子、两组实例与轴计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331938992)

## 固定高度时完整标架能达到什么精度？ {#ou-native-full-frame-budget}

`MODEL / ARGUED` 给定高度预算，可以在全部可用的门中取最佳误差。对完整旋转，设禁用的素数剩余类占比为 $\delta<1$，记高度不超过 $H$ 的最佳误差为 $D_H$，并令 $s_H=H^{-4/3}(\log H)^{\delta/3}$。均匀抽取目标旋转时，在 $1\le x\le H^{1/4}$ 上有 $\Pr(D_H\le s_H/x)\ll x^{-3}$ 和 $\Pr(D_H>x s_H)\ll x^{-3/2}$。因此固定同一高度和同一个 Haar 目标，原生群与全有理旋转群的最佳误差之比取对数，再除以 $\log\log H$，所得值依概率趋于 $1/6$。对几乎所有目标，每个充分大的预算给出的最佳误差都有幂次 $H^{-4/3+o(1)}$。在高度 $T$ 的一个二进壳内，以各壳上旋转为中心，取旋转角半径 $s_T=T^{-4/3}(\log T)^{\delta/3}$ 的球，其并集的 Haar 测度有一个正常数下界。用素数范数旋子平移这些球，度数为 $p+1$ 的四元数 Hecke 算子方差估计给出例外集测度的上界。[完整旋转的分位数与逐预算估计](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331965057)

## 范数只允许有限多个素数时还能达到什么精度？ {#ou-native-finite-prime-budget}

`MODEL / ARGUED` 若旋子的平方范数只允许含 2 和固定非空有限集合中的奇素数，完整旋转的误差幂次也会改变。对几乎所有目标，每个充分大的高度预算下，最佳误差为 $H^{-2/3+o(1)}$。只允许奇素数五就能达到这一幂次。给定 $\tau>0$，无穷多次达到误差 $<H^{-\tau}$ 的目标集具有 Hausdorff 维数 $\min(3,2/\tau)$。对 $k$ 个允许的奇素数，旋转数目的量级为 $H^2(1+\log H)^{k-1}$。这些解析结论用到 Jacobi 壳计数与 Ramanujan 谱界。[有限素数集合](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7331964020)

## 固定有理平面与旋转轴上的原生方向怎样分布？ {#ou-native-fixed-plane-counts}

`MODEL / ARGUED` 固定原始整数法向 $w$。绕 $w$ 的原生旋转与垂直平面 $w^\perp$ 中的原生半周转轴，两类计数都取决于 $|w|$ 的算术性质。若 $|w|=m$ 为整数，任一类在高度 $T$ 以内的数目均渐近于 $\pi T^2/(2m\zeta(2))\prod_{p\mid m,\ p\equiv3(4)}p/(p+1)$。若 $|w|$ 非整数，各类计数均渐近于 $K_L T^2/\sqrt{\log T}$，每个格子都有正的主项常数。绕轴旋转的高度取原始四坐标旋子的欧氏长度，半周转的高度取原始三坐标轴向量的长度，相反符号表示同一轴。两种算术情形下，固定弧段所占的份额均趋于其弧长在相应射影旋子圆或无向轴圆上的比例。旋转的物理转角等于射影旋子角的两倍。在非平方情形，平方长度可写为虚二次域 $\mathbb Q(\sqrt{-w\cdot w})$ 的范数乘以一个固定系数。在有限多个素数以外，一个有理素数须在该域与 $\mathbb Q(i)$ 内同时分裂，原始理想才可选取其上的一个素理想。有限射线类编码其余同余条件，角度 Hecke 特征给出各弧的份额。逐点固定 $(1,1,0)$ 轴的旋转，其常数为 $\sqrt{\pi\log(1+\sqrt2)}/(4\zeta(2))$。[固定格与角度分布](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330793764)

`CERT` 高度 $T=100$ 以内恰有 $1128$ 个这样的旋转，含恒等旋转。枚举满足 $a^2+2b^2\le100^2$ 的互素整数对 $(a,b)$，相差整体符号的只计一次，并剔除范数含 $3\bmod8$ 素因子的整数对。[对角轴](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330642587)

## 随机相机超过移动计数阈值的概率是多少？ {#ou-native-moving-camera-threshold}

`MODEL / ARGUED` 在 $T/2<|u|\le T$ 的壳层、单相机灵敏度满足 $N_T\epsilon\to\lambda>0$ 时，这些较稀的平面也能容纳 $T^2/\sqrt{\log T}$ 量级的共同歧义轴。若计数阈值为 $tT^2$，且 $t\downarrow0,\ t\sqrt{\log T}\ge b>0$，均匀随机相机的领先概率仍来自长度为整数的法线。这个概率渐近于 $C\epsilon^2t^{-2}\log(1/t)$，其中 $C=6a^2B/\pi^2,\ a=9/(4\pi)$，并且 $B=\tfrac12\prod_{p\equiv1(4)}(1-p^{-2})\prod_{p\equiv3(4)}(1-1/(p(p+1)))$。在这一窗口里，二维筛把非平方平面的合计贡献控制在 $O_b(\epsilon^2)$。三维壳层计数使用仓库钉版的 Dirichlet GRH 输入。[随高度变化的阈值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330827234)

## 有限素数幂和能分辨小弧上的次序差吗？ {#ou-small-arc-prime-calibration}

`ARGUED / CERT` [正交双段与直达单弧](#ou-small-arc-order-comparison)的二次系数也能从素数端给出区间。由 [@thm-ou-ch03-imported-rh]，非平凡零点满足 $\Re\rho=1/2$。设 $H(z)=\sum_{\gamma>0}(\gamma^2+z)^{-1}$，按重数计。则 $A^2=1/H(0)$，二次系数为 $C=\sum_{n\ge1}H(A^2/(4n^2))/(2\pi^2 n^2H(0))$。将 $\xi$ 的零点配对写成乘积，得到 $z>0$ 时的恒等式 $H(z)=(\xi'/\xi)(1/2+\sqrt z)/(2\sqrt z)$。由此可以在欧拉乘积绝对收敛的半平面内取值，复算同一系数。

展开 $H(16-y)=\sum_{j\ge0}B_j y^j$，其中 $B_j=\sum_{\gamma>0}(\gamma^2+16)^{-j-1}$。取整数截断点 $X\ge2$，在 $s=1/2+\sqrt{16-y}$ 处计入 $\xi$ 的伽马因子和初等因子，并用素数幂和 $-\sum_{p^m\le X}(\log p)p^{-ms}$ 计算 $\zeta$ 的对数导数。在 $|y|\le8$ 内有 $\Re s\ge\sigma=1/2+\sqrt8$。截去的级数对 $H$ 的贡献绝对值至多为 $E=(2\sqrt8)^{-1}\int_X^\infty(\log v)v^{-\sigma}\,dv$。由柯西估计，$B_j$ 的误差至多为 $E/8^j$。

从素数端还能算出 $q=16\sqrt{B_1}<0.092$。每项 $(\gamma^2+16)^{-1}$ 均不超过 $\sqrt{B_1}$，故在整个 $0\le y\le16$ 上，$J$ 次截断的余项介于零与 $B_0q^{J+1}/(1-q)$ 之间。取 $y=16$ 可夹住 $H(0)$，并核实 $A^2/4<16$。将 $(16-A^2/(4n^2))^j/n^2$ 对所有 $n$ 求和，只需用伯努利数算出至 $\zeta(2j+2)$ 的各偶数点值。权重 $1/(2\pi^2 n^2)$ 的总和为 $1/12$，故除以 $H(0)$ 之前，这一截断对分子的误差贡献至多为上述一致余项界的十二分之一。取 $X=2^{20}$、$J=10$，所得区间给出 $0.08241472216<C<0.08241472235$。这一包围使用 82,267 个素数幂以及无穷处因子。[区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/27c94ba2c4250c72413de3a1e63bd78b3324b6bc/experiments/ch39-omega-research/replay/native-axis-order/prime-power-small-arc.py)

## 已知二阶项能预测下一阶时钟读数吗？ {#ou-small-arc-quartic-readout}

`ARGUED / CERT` 记 $m=t(1-t)$，其中 $t$ 为两腿分割比。在 $\Delta_U=(w+\sin L)z/2$ 中展开 $w=\cos(Lt)\cos(L(1-t))$ 与 $z=\sin(Lt)\sin(L(1-t))$，得到

$$
\Delta_U=\tfrac12mL^2+\tfrac12mL^3-\tfrac13m(1-2m)L^4+O(L^5).
$$

在紧参数矩形上，关于 $L$ 的前五阶导数都有界，因此余项对 $0\le t\le1$ 一致。均值的二、三阶系数都等于 $C=\mathbb E[m]/2$。四阶系数 $D_4=(2\mathbb E[m^2]-2C)/3$ 还依赖 $m$ 的二阶矩。例如一种制备固定 $m=1/8$，另一种令 $m=0$ 与 $m=1/4$ 各占一半。两者的 $C$ 相同，$D_4$ 不同。

对指定的零点逆平方加权律，四次伯努利多项式 $m^2-1/30$ 的傅里叶余弦系数为 $-3/(\pi^4 n^4)$。记 $k=\pi A/\gamma$，则折叠钟给 $\cos(2\pi nt)$ 的条件均值为 $k^2/(k^2+4\pi^2 n^2)$。将一减去该分式后对频率取平均，得到 $\mathbb E[m^2]=3\sum_{n\ge1}H(A^2/(4n^2))/(\pi^4 n^4 H(0))$。上述有限素数幂计算给出 $-0.03307019642<D_4<-0.03307019625$。[素数幂区间与有理恒等式](https://github.com/the-omega-institute/trureturing-experiments/blob/4eb9dacd0a6cd77889e96440fc2716927784996f/experiments/ch39-omega-research/replay/native-axis-order/prime-small-arc-quartic.py)

另取原生参考 $U'=(1-i-j+k)/2$，其命中概率差为 $\Delta_{U'}=(w-\sin L)z/2$。两种读数都用同一分割比律比较直达与公平双序。因为 $w-z=\cos L$，逐点有 $\Delta_U+\Delta_{U'}-\cot L\,(\Delta_U-\Delta_{U'})=z^2$。将这一组合的均值除以 $L^4$，对 $\mathbb E[m^2]$ 的向下偏差至多为 $L^2/48$。事实上，由两腿范围上的 $0\le x-\sin x\le x^3/6$ 可得 $0\le m-z/L^2\le m(1-2m)L^2/6$。两种概率差相减时的绝对测量误差，在该组合中的系数为 $|\cot L|$。[推导与读出协议](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7322853739)

## 一次与两次直角转弯的双读数分离 {#ou-one-two-right-turn-separation}

`ARGUED` 在带符号单位旋子球上，对每条有两处局部直角的三段路径，选一条起终点与它相同、只有一处直角的两段路径来比较。记每对路径的首末内积为 $g>0$。第一个读数是归一化对数时差 $X=\log(g/\prod_i\cos a_i)$，其中 $a_i$ 是逐段角长。第二个是沿路径前进并沿端点短弧返回的横向交换输运 $\chi$。对两段路径，两者均为零。余弦乘积律给出 $X=0$，回路位于三维线性子空间内，垂直于该空间的向量始终平行，故 $\chi=0$。任意 $0<g<1$ 均可实现这样的比较路径。取转角点在两个端点的角平分方向与端点平面的单位法向所张成的平面内，使它与两个端点的内积均为 $\sqrt g$。

对三段等长路径取 $0<a\le\pi/6$，记 $s=\cos a$、$t=\sin a$、$\lambda=t^2/s^3$、$\rho=(1+s+s^2)/(1+s)$。两端余向量在中间两点的公共正交补内，设其有向夹角为 $\theta$，且 $x=\cos\theta$、$y=\sin\theta$。端点重叠和输运给出

$$
X=\log(1+\lambda x),\qquad \chi=t^2 f_a(x)y,\qquad
f_a(x)=\frac{1+[(1-s)/(1+s)]x}{2\sqrt{(\rho-x)(1+s^3+t^2x)}}.
$$

最小的最大坐标差恰为 $-\log(1-\lambda n_*)$，其中 $n_*\in(0,1/3)$ 是 $-\log(1-\lambda n)/t^2=f_a(-n)\sqrt{1-n^2}$ 的唯一解。负余量一侧的时差幅值严格递增，输运幅值严格递减，故极小值在交点取得。在 $n=1/3$，归一化时差至少为 $1/3$，而 $f_a(-1/3)\le f_a(0)\le4/\sqrt{143}$，乘 $\sqrt{8/9}$ 后小于 $1/3$。正余量一侧若要匹配某个 $n\le n_*$ 的时差幅值，必须取 $p=n/(1-\lambda n)$。由 $\lambda<2/5$ 得 $p<2/5$ 且 $p-n\le(p+n)/14$。利用 $(\log f_a)'\ge6/55$ 和 $|[\log\sqrt{1-z^2}]'|\le10/21$（$0\le z\le2/5$），两侧输运幅值之比的对数至少为 $6(p+n)/55-10(p-n)/21$。它在 $p>0$ 时为正。零余量处的幅值也超过负侧极小。因此恰有两个镜像取向达到最小分离。[三段输运公式与复算](https://github.com/the-omega-institute/trureturing-books/pull/4957)

两路各自的每个坐标若可有绝对误差 $\epsilon$，保证区分要求 $2\epsilon$ 严格小于上述最小分离值。边界处两个闭误差盒相交。读数除以 $a^2$ 一致趋于 $(x,y/[2\sqrt{3-2x}])$，余项为 $O(a^2)$。因此等长时的锐误差半径为 $ma^2/2+O(a^4)$，其中 $8m^3+13m^2=1$ 的唯一正根 $m$ 约为 $0.257672247842$。

总角长固定为 $\sigma$ 时，可优化各腿长。令 $a_i=\sigma u_i$、$\sum_i u_i=1$、$w=u_1u_3$、$S=\sum_i u_i^2$。二阶读数为 $\sigma^2 w(x,u_2y/[2\sqrt{S-2wx}])$。最小分离出现在 $x=-z$ 的负半圆。在那里固定 $u_2$，两坐标幅值随 $w$ 增大，故最优二阶分配的首末腿等长。记中腿与首腿的比值为 $R$。平衡两读数给出 $R=2\sqrt{2}\,z\sqrt{(1+z)/(1-5z^2)}$。在 $0<z<1/\sqrt5$ 上，$z/(2+R)^2$ 的唯一最大点满足

$$
R\left(1+\frac{z}{1+z}+\frac{10z^2}{1-5z^2}\right)=2.
$$

负半圆上 $S-2wx\ge1/3$，展开可对所有腿长比例取一致余量。固定最优比后，全圆的分母平方也有统一正下界。由此得到跨所有比例的最优最坏分离 $0.0286601581155\,\sigma^2+O(\sigma^4)$。达到该首项的比例约为 $(0.3389070083,0.3221859834,0.3389070083)$，对应的噪声半径是分离值的一半。

## 五、六条等长短腿的锐钟差 {#ou-short-orthogonal-clock-minimax}

在单位球面 $S^3$ 上取 $m=5$ 或 $6$ 条角长同为 $\alpha$ 的选定圆弧，要求每个局部转角为直角，依次取急角提升 $q_0,\ldots,q_m$。对每个连续子路，用直接端点绝对重叠与相邻重叠的乘积之差量钟。令 $\delta_m(\alpha)$ 为所有路径中最小的最大绝对差，记 $h=2\sin(\alpha/2)$。锐短角律为
$$
\delta_m(\alpha)=C_m h^2+O(h^4),\qquad
C_5=\sqrt[3]3-1,\qquad 0.536994844<C_6<0.536994845.
$$
$C_6$ 是下列多项式在所示区间的唯一根。
$$
p(e)=e^6+6e^5-e^4-22e^3-11e^2+10e+1.
$$
采用 $\kappa>0$ 的标量钟 $-\kappa\log$ 时，主阶系数都乘 $\kappa$。经典 RH 定理给出零点的临界线位置。若以同一个正零点纵标 $\gamma$ 给每腿赋 Cayley 角 $\alpha=2\arctan(1/(2\gamma))$，则 $h^2=4/(4\gamma^2+1)$。沿这些短角，最优重叠差为 $C_m/\gamma^2+O(\gamma^{-4})$。极小化的路径是选定的球面圆弧。 [四腿正交 Gram 方程](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

### 约到单位切向增量

令 $u_i=(q_i-q_{i-1})/h$ 为单位弦。局部真直角给出 $u_i\cdot u_{i+1}=-h^2/4$。径向分量 $u_i\cdot q_0$ 都是 $O(h)$，因为 $u_i\cdot q_{i-1}=-h/2$ 且 $\|q_{i-1}-q_0\|\le(i-1)h$。向 $q_0^\perp$ 投影后，平方长度为 $1+O(h^2)$，相邻内积为 $O(h^2)$。先归一第一个投影，随后逐个减去在前一个单位向量上的分量再归一，得到相邻正交的单位切向链 $v_i$。它与投影之差在所有路径上一致为 $O(h^2)$。比较弦和与切向和的平方长度时，径向和只贡献自身的平方。

反过来给定 $q_0^\perp$ 中任一相邻正交单位链 $v_i$。每条弧的方向取各自指定向量沿此前弧段的平行移动。前条弧抵达时的方向正是前一个指定向量经同样移动的结果，故各连接是直角。从 $q$ 到 $q'$ 的平行移动使切向量 $v$ 改变 $-(v\cdot q')(q+q')/(1+q\cdot q')$。这里 $v\cdot q'=O(h)$，且 $q+q'$ 向 $q_0^\perp$ 的投影是 $O(h)$，故每次移动的初始切平面投影改变 $O(h^2)$。利用 $u_i=-\sin(\alpha/2)q_{i-1}+\cos(\alpha/2)v$，单位弦的投影与已移动方向也只差 $O(h^2)$。

若 $m\alpha<\pi/2$，所有端点重叠为正。端点恒等式 $q_i\cdot q_j=1-\tfrac12h^2\|\sum_{k=i+1}^j u_k\|^2$ 与乘积 $(\cos\alpha)^{j-i}=1-(j-i)h^2/2+O(h^4)$ 给出
$$
C_m=\min_{\substack{v_i\in S^2\\ v_i\cdot v_{i+1}=0}}\qquad
\max_{1\le i\le j\le m}
\left|\sum_{i\le r<s\le j}v_r\cdot v_s\right|.
$$
腿数固定，两向估计都是一致的。应用 $-\kappa\log$ 时，重叠差一致乘上 $\kappa(1+O(h^2))$。

### 五步极小值

先取正交单位向量 $v_1,v_2$。用 $v_{i+2}=a_i v_i+b_i(v_i\times v_{i+1})$、$a_i^2+b_i^2=1$ 参数化切向链。间隔二、三、四的内积依次是
$$
a_i,\qquad b_i b_{i+1},\qquad a_i a_{i+2}-b_i a_{i+1}b_{i+2}.
$$
六步时，间隔五的内积为 $a_4 b_1b_2+b_4(a_3a_2 b_1+b_3a_1)$。这些式子由相邻向量的叉积递推得到。

若目标值至多 $e\le1/\sqrt5$，各 $|a_i|\le e$。设相邻两个间隔三的内积翻号，必要时反向，先取正内积再取负内积。记相应的三个 $a_i$ 为 $x,y,z$，$s=\sqrt{1-e^2}$。两个四步和要求
$$
x+y+\sqrt{(1-x^2)(1-y^2)}\le e,\qquad
y+z-\sqrt{(1-y^2)(1-z^2)}\ge-e.
$$
在 $[-e,e]$ 上，第一式左边随 $x$ 增加，第二式左边随 $z$ 增加。用 $x=-e,z=e$ 得 $s\sqrt{1-y^2}+|y|\le2e$。左边在该区间随 $|y|$ 增加，故翻号需要 $e\ge1/\sqrt5$。

若两个间隔三的内积同号，五步和为
$$
x+y+z\ \pm\ s_y(s_x+s_z)+xz-y s_xs_z,\qquad s_x=\sqrt{1-x^2}
$$
其中 $s_y,s_z$ 类推。正号时，把 $x,z$ 换成非正值只会降低和，因为与它们符号相关的线性项是 $x(1+z)$ 和 $z(1+x)$。在非正象限，$s_y-y s_z>0$ 与 $s_y-y s_x>0$ 使两偏导都为正，故取 $x=z=-e$。剩下关于 $y$ 的凹函数在端点 $-e$ 最小。最小值 $2-2e-e^2-e^3$ 在所述区间大于 $e$。负号时，求最大值可将 $x,z$ 换成非负值。此时 $s_y+y s_z>0$ 与 $s_y+y s_x>0$ 使两偏导为正，故取 $x=z=e$。剩下凸函数在端点 $y=e$ 最大，给出 $2e+3e^2+e^3-2$。若它达到 $-e$，必有 $(1+e)^3\ge3$。

取 $e=\sqrt[3]3-1<1/\sqrt5$，三个 $a_i$ 都等于 $e$，三个 $b_i$ 的符号交替。三步和是 $e$，四步和是 $2e+e^2-1\in[-e,e]$，五步和是 $-e$。这正好达到 $C_5$ 的下界。

### 六步极小值

令 $(a_i)=(e,e,x,-e)$，$(b_i)$ 的符号为 $(+,-,+,+)$，记 $B=\sqrt{1-e^2}$、$X=\sqrt{1-x^2}$。第一个五步和 $F$ 是 $2e-B^2+(1+e)(x-BX)$，六步和 $G$ 是 $2e-1-e^3+(1+e)(2-e^2)x$。令 $F=-e$、$G=e$，得到
$$
x=\frac{1-e+e^3}{(1+e)(2-e^2)},\qquad
BX=x+g,\qquad g=\frac{e^2+3e-1}{1+e}.
$$
最后一个条件平方并清去正分母，得到 $p(e)=0$。$p$ 在所给夹定区间严格下降，两端异号。区间上 $x$ 与 $x+g$ 均正，故根满足未平方的等式。余下非平凡和是三个四步值 $e^2+2e-1,e-g,2x-e+g$ 与另一个五步值 $x(2-e^2)-e^2$。用有理区间代入，四者都严格在 $(-e,e)$ 中，且 $0<x<e$。因此根 $e_*$ 可达。

全局认证采用以 $10^{12}$ 缩放的闭整数区间端点。若目标值 $e\le0.536994845$，四个 $a_i$ 都在 $[-0.536994845,0.536994845]$。所有 $b_i$ 同时反号保持各步和，所以首个 $b_i$ 可取正。对八个符号例分别二分最宽坐标，只有某个完整步和区间与 $[-0.536994845,0.536994845]$ 不交时才排除该盒。乘积和开方取外包络。共检查 26,294 个盒，把所有候选经必要反向限定到 $(+,-,+,+)$ 和下列区间。
$$
a_1,a_2\in[0.536,0.538],\qquad a_3\in[0.234,0.236],\qquad a_4\in[-0.538,-0.536].
$$
同一复算用 99,856 个盒排除 $e\le0.536994844$。在保留的区间上，以 $d b_i/d a_i=-a_i/b_i$ 对步和求区间导数，得
$$
F_{a_1},F_{a_2},F_{a_3},G_{a_3},G_{a_4}>0,\qquad
G_{a_i}F_{a_3}-G_{a_3}F_{a_i}<0\quad(i=1,2).
$$
整数区间计算和导数包络可用 Python 3 运行源文件 books/omega-unification/replay/short-orthogonal-clock-minimax.py 复算。

任一目标值至多 $e_*$ 的竞争点都落在上述区间。把 $a_4$ 降到 $-e_*$ 会降低 $G$ 且保持 $F$。给定首两个坐标时，$F$ 在 $a_3=x_*$ 的值至多为 $-e_*$，其中 $x_*$ 是上面构造的根坐标。初始 $F$ 至少为 $-e_*$，故在区间内降低 $a_3$ 至 $F=-e_*$，使 $G$ 下降。再沿此水平集将 $a_1,a_2$ 提到 $e_*$。每次提高时，$F$ 在当前 $a_3$ 的值至少为 $-e_*$，在 $x_*$ 的值至多为 $-e_*$。$F$ 对 $a_3$ 严格递增，把下一个坐标限定在 $x_*$ 与当前值之间。约束导数让两次提高都降低 $G$。在终点 $(e_*,e_*,x_*,-e_*)$ 有 $G=e_*$，故原竞争点有 $G\ge e_*$。导数的不等号为严格不等号，同时把极小系数确定到反向与 $b_i$ 的同时反号。

## 每个连续子区间都能等绝对钟的最长路径 {#ou-projective-contiguous-five-leg-bound}

`ARGUED` 取 $S^3$ 上依次采用急弧提升的路径 $q_0,\ldots,q_m$，记 $a_i=q_{i-1}\cdot q_i$ 并要求 $0<a_i<1$。要求每处局部转角为直角，并且每个连续子路径的端点绝对重叠等于相邻重叠的乘积。这样的路径最长有五条腿。这里用绝对重叠扩展了[有向连续乘积比较](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)。

置 $T_i=\prod_{k=1}^i a_k$、$x_i=T_i^2$、$v_i=T_iq_i$，空积为一。$i<j$ 时，缩放内积为带符号的 $x_j$。若最初三腿的端点符号为正，首四点的 Gram 矩阵是 $M_{ij}=x_{\max(i,j)}$。三个差 $v_i-v_{i+1}$ 与 $v_3$ 互相垂直。对 $j>3$，记 $s^{(j)}$ 为其相对这组基的四个重叠符号。范数条件是 $x_j^{-1}=(s^{(j)})^\top M^{-1}s^{(j)}$。若 $j<k$ 且 $q_j,q_k$ 重叠为正，则要求 $(s^{(j)})^\top M^{-1}s^{(k)}=x_j^{-1}$。

在差分基中，后一配对是三个符号差与末位符号的正权内积。取到自配对时，非零符号差和末位符号必须保留。$x_j$ 严格下降，又要求至少新增一个差。$q_4$ 的末两位都是正号，全正向量只给出 $x_4=x_3$。其余三种之中，$(-,+,+,+)$ 只可延到 $(-,+,-,+)$，$(+,-,+,+)$ 无法再延，$(-,-,+,+)$ 只可延到 $(+,-,+,+)$。两个延长后的向量都已无法继续增加差。第一种选择对任意三条给定急腿都能实际延成五腿。由范数等式选定 $x_j$，再由对基的重叠重建 $v_j$。

因此六腿路径的首末三腿窗口都必须取负号。对初始负号置 $w_i=v_i-v_{i+1}$，$i=0,1,2$，并令 $w_3=v_3$，记 $d_i=x_i-x_{i+1}$。唯二非零交叉内积为 $w_0\cdot w_2=2x_3$ 与 $w_0\cdot w_3=-2x_3$。从 $w_0$ 减去这两根方向的投影后，平方长度为 $h=d_0-4x_3^2/d_2-4x_3$。

记 $\delta_i(s)=s_i-s_{i+1}$、$\ell(s)=s_3$、$W(s)=\delta_0(s)-2x_3\delta_2(s)/d_2+2\ell(s)$。当 $h>0$ 时，逆 Gram 配对为

$$
s^\top M^{-1}t=\frac{\delta_1(s)\delta_1(t)}{d_1}+\frac{\delta_2(s)\delta_2(t)}{d_2}
+\frac{\ell(s)\ell(t)}{x_3}+\frac{W(s)W(t)}{h}.
$$

取 $s=s^{(4)}$、$t=s^{(6)}$。$s$ 的末两位为正，$t$ 的末位为负。于是 $\delta_2(s)=0$、$W(s)\ge0$、$W(t)\le0$。末位项为负，故配对严格小于 $s$ 的自配对。这与一处局部直角要求 $q_4\cdot q_6$ 为正的乘积重叠相矛盾。

故 $h=0$，后续符号向量必须满足 $W(s)=0$。末两位正号迫使 $s^{(4)}=(-,+,+,+)$，因此 $q_1\cdot q_4>0$。反序可得 $q_2\cdot q_5>0$ 及 $q_2\cdot q_6<0$。换到以 $q_1$ 起始的正三腿基，$q_5$ 的符号向量为 $(-,+,+,+)$。此时 $q_6$ 只能取 $(-,+,-,+)$，却迫使 $q_2\cdot q_6>0$。因此六腿不可能，得到五腿上界。

有理五腿见证依次取单位四元数 $(72,60,20,15)/97$、$(0,12,4,3)/13$、$(0,0,4,3)/5$、$(0,0,0,1)$、$(-5,0,0,12)/13$、$(-5,6,-18,12)/23$。五个相邻重叠依次为 $(65/97,5/13,3/5,12/13,13/23)$。十五项精确内积核对全部连续比较，其中至多两腿的有向重叠均为正。以 $145015$ 清分母可把六点置于同一整数范数壳。以 $P=(116012,1,41375,-29110)$ 作左乘、$R=(-3,0,0,-2)$ 作右乘，还得到六个本原整数点，每点恰有两个奇坐标，平方范数同为 $208234869310$。归一化 Gram 内积保持。对各相邻射线的 320 次原生门址精确比较均不命中，这些腿采用所选端点间的圆弧。若用经典 RH 定理所给临界线上的已定标零点纵标选态，几何上界仍适用于所得子目录。

### 有理壳上能实现哪些五腿符号？ {#ou-projective-five-leg-rational-signs}

沿用上一节的连续等钟和局部直角条件，依次记录三段三腿重叠的符号，简记符号列为 $s_j=s^{(j)}$。正首段的转移及其反向留下 $++-$、$-++$、$+-+$、$-+-$ 和 $---$ 五种。先前的有理路径给出 $++-$，反向路径给出 $-++$。下列六枚单位四元数实现 $+-+$。
$$
\frac{(68544,23560,42408,12369)}{84881},\quad
\frac{(0,40,72,21)}{85},\quad
\frac{(0,0,24,7)}{25},\quad
(0,0,0,1),\quad
\frac{(0,-21,0,20)}{29},\quad
\frac{(2945,-8568,0,8160)}{12193}.
$$
相邻重叠为 $(2945/4993,15/17,7/25,20/29,11832/12193)$。只有 $04,14,15$ 三对为负，十五项绝对重叠均等于相应连续乘积。共同左乘 $(-714990,64270,214221,969253)$ 给出平方范数为 $1500683347850$ 的六个本原整数点，各有两个奇坐标。320 枚相邻直接原生门影像均与指定目标射线不合。路径使用选定圆弧。任一共同整数壳归一后，再共同左乘第一点的共轭，可得有理单位四元数 $\overline{Q_0}Q_i/N$ 而保持重叠，因此下文排除也适用于共同整数壳。

首段三腿为负时，用上一节逆配对中的 $h,d_i,W$，记 $c=a_3$、$u=x_3/d_2=c^2/(1-c^2)$。末段三腿为负使 $s_5$ 以 $(-,+)$ 收尾，故 $W(s_5)=s_{50}-s_{51}+4u+2>0$，迫使 $h>0$。在 $-+-$ 型，第四个符号列为 $(\sigma,+,+,+)$。若 $\sigma=-$，自配对给 $x_4=x_3$，故 $\sigma=+$ 且 $W(s_4)=2$。正的 $45$ 配对因此要求 $W(s_5)=2$，给出 $u=1/2$ 和 $c^2=1/3$。于是排除有理 $-+-$ 型。

对 $---$ 型，令 $A,B,C$ 分别为 $04,15,05$ 的符号。此时 $s_4=(A,-,+,+)$、$s_5=(C,B,-,+)$。写 $y=h/d_1$，正的 $45$ 配对给出
$$
y=\frac{W(s_4)(W(s_5)-W(s_4))}{6+2B}.
$$
缩放 Gram 行列式为 $h d_1 d_2 x_3$，故 $y(1-c^2)$ 必为有理平方。对 $(A,B,C)=(+,+,+),(-,-,-),(+,+,-)$，所需的平方分别为 $3c^2-1,2c^2,4c^2-2$。第一种给出本原等式 $P^2+Q^2=3R^2$，模 3 排除。第二种与 $c>0$ 矛盾。每项重叠是某个有理单位相对四元数的标量坐标。若其既约公分母为偶数，模 4 迫使四个分子全奇，四个平方和模 8 等于 4，故公分母的二进赋值为一。因此 $v_2(c)\ge-1$。最后一种在 $v_2(c)\ge0$ 时赋值为一，在 $v_2(c)=-1$ 时模 8 为七。

对于互为反向的 $(+,-,+),(-,+,+)$，配对给出 $W(s_4)^2/y=4/u$。令 $b=a_2$，第四个自配对给出 $a_4^{-2}=(1+3b^2)/(1-b^2)$。于是 $(1-b^2)(1+3b^2)$ 必为有理平方 $z^2$。代入 $X=-3b^2,Y=3bz$ 得 $E:Y^2=X(X-1)(X+3)$。相对根 $(0,0)$ 的二同源曲线为 $Y^2=X(X^2-4X+16)$。两个平方类像的阶分别为四和一。$E$ 上 $(0,0)$ 与 $(3,6)$ 的类生成 $1,-1,3,-3$，二同源曲线只容许 $1,2$。类 2 要求互素的 $U,V$ 满足 $M^2=2U^4-4U^2V^2+8V^4$，模 16 排除，故秩为零。好约化素数 5 和 7 各给八点。有理点是无穷远点、$(0,0),(1,0),(-3,0),(-1,\pm2),(3,\pm6)$，均无法给出有理 $0<b<1$。

$---$ 型仍开放的长边符号是 $(-,-,+),(+,-,-),(-,+,-)$，后两者互为反向。

## 扫描弧长，一个参考能读出多少分割信息？ {#ou-pure-axis-angle-scan}

`MODEL / ARGUED` 固定两条腿的轴，把仪器标定到单位四元数 $k$。每次重新制备端点，只测一次命中。各角长 $L$ 共用同一分割比分布，两种先后次序给出相同的总体命中率 $F(L)=\mathbb E[\sin^2(Lt)\sin^2(L(1-t))]$。若在任意开的小弧区间精确知道这条曲线，就能恢复两腿的无序分割，即 $v=|2t-1|$ 的完整分布。交换两腿 $t\leftrightarrow1-t$ 保持每次试验的命中概率。

写 $\phi(u)=\mathbb E\cos(uv)$。由积化和差，

$$
8F(L)=1+\phi(2L)-4\cos L\,\phi(L)+2\cos^2 L.
$$

由于 $0\le v\le1$，该式给出 $F$ 的整函数延拓。在 $L=n\pi$ 处，令 $b_n=(-1)^n\phi(n\pi)=\mathbb E\cos(2\pi nt)$，则 $4b_n=3-8F(n\pi)+b_{2n}$。迭代 $J$ 次后，余项 $b_{2^Jn}/4^J$ 的绝对值至多 $4^{-J}$。这给出 $\cos(\pi v)$ 的全部切比雪夫矩，从而确定 $v$ 的分布。这里使用了精确曲线在实测区间外的延拓。对于上文的折叠指数钟，给定 $x=A/\gamma$ 时，第 $n$ 个余弦均值为 $x^2/(x^2+4n^2)$。当 $x$ 有界时，所有 $b_n$ 给出 $G(y)=\mathbb E[yx^2/(1+yx^2)]$ 在 $y=1/(4n^2)$ 的值，由零点附近的解析性确定 $x^2$ 的各阶矩。在逆平方正零点钟下，$x$ 处的原子质量是 $m_\gamma x^2$，所以能恢复归一化高度与重数。求绝对高度还需给定尺度 $A$。

上节的双参考方案从固定角长的路线差读出同一个 $z^2$。正序端点对 $U=(1+i+j+k)/2$ 的命中概率为 $[\cos(Lv)+\sin L]^2/4$。将其总体曲线 $P$ 精确延拓后，由 $P(L)-P(-L)=\sin L\,\phi(L)$ 也能恢复 $\phi(L)$。对两种先后次序，标定到 $k$ 的参考的条件命中概率都是四元数第四坐标的平方 $z^2$。严格 Omega 见证核验有理端点的整数代表对 $U$ 的读数。连续角长的反演和稳定性界由本节的解析推导给出。 [双参考恒等式](#ou-small-arc-quartic-readout) · [整数见证](https://github.com/the-omega-institute/trureturing-experiments/blob/d776b7915096c6f738874be8458721933c4aeca5/experiments/ch39-omega-research/replay/native-axis-order/OmegaAxisRayReadout.lean)

### 至多两点的无序分割需要几档弧长？ {#ou-two-atom-angle-scan}

`MODEL / ARGUED` 每档只记录一个精确的总体命中率。在 $v=|2t-1|$ 支撑至多两点的全部概率律中，最坏情形恰需三档。如果概率质量集中在一个端点，一档正弧长的读数就足够，因为核在两端分别达到严格极值。取 $h,2h,3h$，任意 $0<h\le\pi/6$ 均可。原子可在端点、可合并，权重也可为零。每次试验的核是 $f_L(v)=[\cos(Lv)-\cos L]^2/4$，总体读数是 $F(L)=\mathbb E[f_L(v)]$。

先固定第一档 $0<L_1\le\pi/2$ 和一点 $v_0\in(0,1)$。因 $f_{L_1}$ 严格递减，任取 $0<v_1<v_0<v_2<1$，都能让两点律与 $\delta_{v_0}$ 首读相同。在 $v_1$ 上放概率

$$
w=\frac{f_{L_1}(v_0)-f_{L_1}(v_2)}{f_{L_1}(v_1)-f_{L_1}(v_2)}
$$

并在 $v_2$ 上放 $1-w$，其中 $0<w<1$。在 $(v_1,v_2)$ 的开矩形内取一小圆。第二档即使依首读选择，对整圆仍是同一角长。沿半圆，两个对径参数的第二读数之差连续地走到自身的相反数，故必经过零。对径点的支撑不同，从而得到两个不同的两点律，且两档都同读。

三档读数能分开这类概率律，是因为两律的差最多涉及四个节点。令 $c=\cos h$、$r=\cos(hv)-c$、$A_h=12c^2-3$、$B_h=12c$。二倍角、三倍角公式给出 $4f_h=r^2$、$f_{2h}=r^2(2c+r)^2$、$4f_{3h}=r^2(A_h+B_hr+4r^2)^2$。从这三行和常数行消元，得到同一函数空间的一组基

$$
1,\quad r^2,\quad r^3(4c+r),\quad
r^4(B_h^2+2A_h+8B_hr+16r^2).
$$

非零线性组合中，五、六次项的系数同号或同时为零。因 $A_h,B_h,c>0$，四次项系数是三、五次项系数的正系数线性组合。因此三次至六次项略去零系数后至多换号一次。再计二次项和常数项，至多换号三次。若常数项为零，则至多换号两次，另计根 $r=0$。笛卡尔符号法则因此排除四个不同的非负根。由于 $v\mapsto r$ 在 $[0,1]$ 上一一对应，任选四个节点求值都得到可逆矩阵。节点少于四个时可补点，赋差权为零。归一化与三档同读迫使每个差权为零。

**精确两档碰撞。** 取 $\tan(h/2)=1/5$，四个 $v_i$ 由 $\tan(hv_i/2)=1/6,1/8,1/10,1/20$ 依次给定。此时 $c=12/13$，$r_i$ 依次为 $11/481,3/65,75/1313,375/5213$。用 $(1,f_h(v_i),f_{2h}(v_i))^\mathsf{T}$ 作三行矩阵的四列。删第 $i$ 列的行列式乘 $(-1)^{i-1}$，得到该矩阵的一个零空间向量，符号依次为 $(+,-,+,-)$。将正、负部分分别归一化成概率律。前两档共同命中率依次为 $1527238469484421875/2234896353345811446668$ 与 $933734857394839336875/94424370928860533621723$。在 $3h$ 档，取自负权的概率律减去取自正权的概率律，读数差恰为

$$
\frac{190559574614466183527362483200}{16310816009917370184700191934356599}>0.
$$

也可从整数腿复算读数。在 $h$ 档，四对腿的实部与虚部坐标依次为 $((31,1),(29,11))$、$((41,3),(3,1))$、$((51,5),(49,15))$、$((101,15),(99,25))$。两条腿的虚部分别沿 $i$ 轴和 $j$ 轴。在 $mh$ 档，把每对中的两腿分别作 $m$ 次幂，再用乘积的第四坐标的平方除以平方范数。

### 两枚带标记的参考怎样读出分割朝向？ {#ou-signed-reference-angle-scan}

`MODEL / ARGUED` 在同一固定标架中，记 $u=2t-1$，由 $\sigma=\pm1$ 标记乘积 $Q_\sigma=(w,x,y,\sigma z)$ 的顺序。两腿交换弧长时 $d=x-y=\sin(Lu)$ 翻号，$z=[\cos(Lu)-\cos L]/2$ 不变。取 $P_\pm=(0,1,-1,\pm1)$。用 $\kappa(p,q)=(p\cdot q)^2/(\|p\|^2\|q\|^2)$ 读射线保真，两个平方分别为 $(d+\sigma z)^2/3$ 与 $(d-\sigma z)^2/3$。相减留下交叉项

$$
\begin{aligned}
D&=\tfrac34\bigl(\kappa(P_+,Q_\sigma)-\kappa(P_-,Q_\sigma)\bigr)
   =\sigma K_L(u), \\
K_L(u)&=zd=\frac{\sin(2Lu)-2\cos L\sin(Lu)}4.
\end{aligned}
$$

固定正序时，$D$ 的符号指出哪条有标记的腿更长，等分和两端的 $D$ 都为零。改变乘积顺序也会翻转这个符号。任一整数代表乘非零整数，包括整体取负，三枚参考的保真读数均不变。这里用单位元作法则 I 的三元迁移中点。外槽交换使第四坐标翻号，具体体现了法则 III 的次序敏感。有理射线的保真度采用法则 II 的有理值读数。对实数弧长，同一个归一化平方重叠公式取实数值。例如取 $t=1/2$、$L=\pi/4$，两个有号参考的保真度都等于 $\sin^4(\pi/8)/3=1/8-\sqrt2/12$。 [《OMEGA MATH》§1.3](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/omega-math/zh/ch01-axiom-omega-and-cic.md#sec-ch01-mother-laws)

在六素数门编码下，地址 $N$ 以 $2,3,5,7,11,13$ 的整除位依次指定左右三元组的符号，整除取正。给定整数输入 $X$，把两枚 Hurwitz 半单位加倍成整数旋子 $S,T$，门输出为 $SX\bar T/4$。同取 $X=(0,-1,1,1)$，地址 $30030$ 给出 $P_+$，地址 $14$ 给出 $-P_-$。地址 $10$ 在输入 $1$ 上给出 $k$。取 $t=1/3$、$L=3\arctan(1/4)$，用整数腿 $(4,1,0,0)$ 与 $(15,0,8,0)$ 相乘得 $Q_+$ 的代表 $(60,15,32,8)$。两门参考的保真度依次为 $27/4913$、$625/14739$，故 $D=-8/289$，纯 $k$ 命中率为 $64/4913$。换成 $t=2/3$ 或单独换序时，$D=8/289$，纯 $k$ 读数相同。门址在这里用来制备参考射线，角扫描的信号端点由两段实数圆弧指定。 [《量子几何》§38.18.4](https://github.com/the-omega-institute/trureturing-books/blob/4f2ed78f3d8de0b57b69f7fc4128123a9871e3cb/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

令 $\mu$ 为 $u$ 的概率律，$R(u)=-u$，$\mu^\pm=(\mu\pm R_*\mu)/2$。在各档共用 $\mu$ 且强制正序时，纯 $k$ 的精确曲线给出偶部 $\mu^+$，有号差的总体曲线 $\int K_L\,d\mu$ 给出内点上的奇部 $\mu^-$。为证第二点，$K_L$ 在反射下为奇，且在 $u=\pm1$ 时恒为零。其积分是 $L$ 的整函数，所以任意非空开区间上的精确值确定零点处的全部 Taylor 系数。

对 $n\ge1$，$L^{2n+1}$ 的系数是关于 $u$ 的奇多项式，在 $\pm1$ 处为零。由正弦和余弦展开，最高项 $u^{2n+1}$ 的系数为 $(-1)^n(2^{2n}-1)/(2(2n+1)!)$，故可写成 $u(1-u^2)$ 乘关于 $u^2$ 的恰 $n-1$ 次多项式。依次消去低次项，得到将有符号测度 $u(1-u^2)\mu^-$ 按 $u\mapsto u^2$ 推前所得的各阶矩。多项式在紧区间 $[0,1]$ 上稠密，这些矩确定该测度的推前。加权后测度为偶，故推前测度在正、负两半轴上的提升各取一半。于 $0<|u|<1$ 除去非零权，即恢复奇部。中心点的奇部自动为零。两条曲线合起来确定完整的内点律及两端总质量。比如 $\delta_{-1}$ 与 $\delta_1$ 的两条曲线都恒为零。

若序偏置 $\beta(u)=\mathbb E[\sigma\mid u]$ 在扫描中固定，第二通道给出的是 $(\beta\mu)^-$ 在内点的限制。已知 $\beta$ 时，由 $(\beta\mu)^-=\beta_{\mathrm e}\mu^-+\beta_{\mathrm o}\mu^+$ 可先扣除已知项，再在偶部 $\beta_{\mathrm e}\ne0$ 处除权。公平换序的差为零。若偏置未知，在同一对镜像内点上取质量 $(3/4,1/4)$ 且 $\beta=1/2$，或取质量 $(5/8,3/8)$ 且 $\beta=1$，两者给出同样的偶部与同样的加权奇部，因而整段扫描同读。

短弧上 $K_L(u)=L^3u(1-u^2)/4+O(L^5)$，余项在 $[-1,1]$ 上一致。两参考的绝对读数误差分别为 $|\epsilon_+|,|\epsilon_-|$ 时，差 $D$ 的绝对误差至多为 $3(|\epsilon_+|+|\epsilon_-|)/4$。以 $D/L^3$ 估计三次系数时，读数误差乘以 $L^{-3}$，另有 $O(L^2)$ 的缩弧偏差。

采用本节的折叠指数制备时，每个实际正零点纵标 $\gamma$ 给出严格递减的 $t$ 密度 $\lambda_\gamma\cosh(\lambda_\gamma(1-t))/\sinh\lambda_\gamma$，其中 $\lambda_\gamma=\pi A/\gamma>0$。在 $0<L\le\pi/2$ 上，$K_L(2t-1)$ 对中点反射为奇，且在 $0<t<1/2$ 严格为负。把 $t$ 与 $1-t$ 配对积分，正序总体差严格为负。固定的倒平方纵标混合保留这个符号，且无端点原子。此处的临界线来自已引用的经典黎曼定理，符号来自所规定的制备和射影保真模型。本节的算术标定通过 $\xi$ 的对数导数和素数幂级数求值 $H(z)$。局部平滑素数读数则使用指定测试函数的显式公式，包括极点与无穷位项。把 $L$ 换算为实测时间还需标定弧长比例与速率。 [@thm-ou-ch03-imported-rh] · [素数幂标定](#ou-small-arc-prime-calibration) · [局部素数幂读数](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery)

### 要多精确才能区分两个分割律？ {#ou-pure-axis-scan-stability}

取 $v=j/N$，分别以公平二项分布 $\operatorname{Bin}(N,1/2)$ 在偶数和奇数条件下抽取 $j$。若以 $|v-v'|$ 衡量距离，两个分布的运输距离 $W_1$ 为 $1/N$。这是因为在 $0\le j<N$ 时，截至第 $j$ 格的累积概率差为 $(-1)^j\binom{N-1}{j}/2^{N-1}$，其绝对值在各格上的积分恰为 $1/N$。两个特征函数之差为 $2^{1-N}(1-e^{iu/N})^N$。将其实部代入 $F$ 的积化和差恒等式，在 $0\le L\le\ell\le\pi/2$ 上，命中率之差不超过 $(1/4+2^{-N})(\ell/N)^N$。例如 $N=16$ 时，两种分割相距 $1/16$，而整个可测角长范围内的命中率差小于 $2\times10^{-17}$。对任意分割律，上界比 $N$ 的每个负幂都衰减得快，因此不存在以该区间内 $F$ 的最大误差控制 $W_1$ 的统一正 Hölder 指数。

若允许给实际正零点重新配权，固定钟速 $A$，以 $|x-x'|$ 为运输成本，频率比律之间的运输距离也无法由同一区间内 $F$ 的最大误差按任何统一的正 Hölder 指数控制。为看出这一点，选 $N+2$ 个真实高度，对每个写出条件矩 $1,\mathbb E[v^2\mid x],\ldots,\mathbb E[v^{2N}\mid x]$。矩阵有非零核向量，其正负部归一化成支撑不交的两组概率。余弦的泰勒余项使它们的命中率差在整个区间至多为 $[(2\ell)^{2N+2}+4\ell^{2N+2}]/[4(2N+2)!]$。由黎曼–冯·曼戈尔特计数的 $O(\log T)$ 余项，固定充分大的 $D$，每个充分高的 $(T,T+D]$ 都有零点。可在 $(3Dj,3Dj+D]$ 中各取一个，$j=N,\ldots,2N+1$。所选高度为 $O(N)$，间距至少 $2D$，所以两组频率比之间的 $W_1$ 至少为 $c_A/N^2$。阶乘上界的任意固定正幂都比它衰减更快。这里比较的是可重配的频率概率。书中的完整逆平方钟对所有正零点指定权重。 [弧长扫描反演与精度界的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7324551132)

## 复位到同一隐高度，能给整数指令增加多少辨别力？ {#ou-hurwitz-stopped-height-parity}

`MODEL / ARGUED` 取互不相同的素数 $b,p_1,\ldots,p_k\equiv1\pmod4$，其中 $k\ge1$。固定总半角 $\pi/4$，要求同一输入能执行该高度的所有原始分割与两种顺序的两步整数撤销指令。每个子集 $S$ 给出一个可达高度 $d_S=b\prod_{i\in S}p_i$。取最短共同壳向量 $2d_S^2u$，其中 $u$ 是固定的 Hurwitz 单位，也可在两种制备中按同一分布独立于 $S$ 抽取。一种总体在偶数大小的子集上均匀抽样，另一种在奇数大小的子集上均匀抽样。每台归一化 Hopf 相机在两种制备下的初始读数同分布。实验允许任意带标签的非零有理四元数右乘指令，可根据归一化相机读数和此前的通过记录选取下一条指令。每次运行有限，在第一次失败时停止，也可提前结束。可见量为归一化读数及停止记录。[每个高度的共同壳](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326230389) · [整数右乘的执行条件](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Computability/QuaternionFractran.lean)

单次制备的最优总变差为 $\delta_k=2^{1-k}$。例如取六个可变素数时，最优停止记录的总变差为 $1/32$。从同一总体独立制备 $N$ 次，每次重抽高度，若单位随机也独立重抽，最优总变差为 $1-(1-\delta_k)^N$。若每次可恢复到隐高度上的*同一个初始向量*，$k$ 次运行即可准确判断奇偶，最坏情形确实需要 $k$ 次。达到这些界时允许以选定素数及其乘积为分母的标量指令。[停止记录的有限穷举](https://github.com/the-omega-institute/trureturing-experiments/blob/67bc68f8854ff2023f047ba29065abebad62a2b7/experiments/ch39-omega-research/replay/native-axis-order/stopped-height-parity.py)

固定单位和观测者的随机种子。沿连续成功的路径，前 $j$ 条指令的形式输出为 $d_S^2v_j$，其中 $v_j=2u C_1\cdots C_j$，$C_i$ 为所选右乘子。这条路径上的相机读数均与正尺度无关。前缀成功当且仅当 $v_1,\ldots,v_j$ 各坐标约分后分母的最小公倍数整除 $d_S^2$。这项条件要么不可满足，要么要求一组素因子 $T_j$ 全部出现。这些集合随前缀增长。在所有包含真子集 $T_j$ 的子集中，翻转任一不在 $T_j$ 中的指标，就把偶数大小与奇数大小的超集一一配对。只有要求全部素因子时，通过率才有差，其符号固定、绝对值为 $\delta_k$。非零的差在前缀序列中只占一个连续区段。相邻两次通过率相减给出首次失败的概率，末端另有全程通过的结果，所以总变差至多为 $\delta_k$。除以 $\prod_i p_i$ 即可达到该界，因为每个 $2u$ 的坐标最大公因数都是一或二。

独立重抽时，在此前记录一致的条件下，最大耦合使下一次记录一致的概率至少为 $1-\delta_k$。重复使用乘积指令可达到相应的总变差界，因为只有一种总体有机会通过。同高度复位后可逐个测试 $p_i$。要看次数下界，取 $S=\varnothing$ 的记录。这条路径上的成功前缀都没有要求任何可变素数。第一次失败时，至多一个单元素子集能在空集失败的位置通过。因此每次运行至多将一个单元素子集与空集分开。少于 $k$ 次时，仍有一个奇数大小的子集与偶数大小的空集给出完全相同的记录。

## 一次遇错即停的观测能分辨任意高度分布到什么程度？ {#ou-hurwitz-stopped-height-chain}

`MODEL / ARGUED` 沿用前一奇偶算例的 $k$ 个可选素因子、固定的 Hurwitz 单位，或独立于高度、在两个总体中同分布的单位，以及可自由选择的带标号有理右乘指令。设 $P,Q$ 是隐藏子集的任意两个分布，对每个共同采用的单次策略，比较两总体在首次失败或主动停止前产生的记录分布。记这些策略所能取得的最大总变差距离为 $D$。则

$$
D\ \ge\ \frac{2\,\mathrm{TV}(P,Q)}{M_k},\qquad M_k=\max_{1\le r\le k}2^r\binom{k}{r}.
$$

六个可选素数时，在支撑不交的分布中最小值为 $1/120$。取达到 $M_k$ 中最大值的秩 $r$，均匀抽一个 $r$ 元集 $R$，再按所属总体均匀抽取 $R$ 的偶数元或奇数元子集，即可取等。对 $R$ 平均后，条件 $T\subseteq S$ 的通过概率仅在 $|T|=r$ 时有差，差的绝对值为 $2^{1-r}/\binom{k}{r}$。固定 $R$ 时，含有 $R$ 以外元素的要求在两个总体中都失败；对 $R$ 的每个真子集，都可用一个自由位将两种奇偶性配对。[Loning，trureturing-experiments 有限复算程序 `stopped-height-chain.py` 的 `main` 入口](https://github.com/the-omega-institute/trureturing-experiments/blob/66e13887ce0092b4b5dc2789313dcd532a8577dd/experiments/ch39-omega-research/replay/native-axis-order/stopped-height-chain.py)

令 $m=P-Q$、$z(T)=\sum_{S\supseteq T}m(S)$。给定单位和观测者的随机种子，每个可行前缀的成功要求一组素数在场，要求集逐步扩大。遇到对全部剩余输入都不可能的指令时，记录终止。记 $T_0=\varnothing$。在可行的第 $j$ 步首次失败，其概率在两个总体间的有符号差为 $z(T_{j-1})-z(T_j)$。若最后一个可行前缀为 $h$，随后主动停止或下一步必定失败，则末尾记录的概率差为 $z(T_h)$。加密这条链只会增加或保持变差。单位和观测者的独立随机种子在两个总体中的联合先验相同。由总变差的凸性，对这个先验取平均后仍有同一上界。依次用链上新加入的素数做标量除法，对每个单位都能实现这条链。因此 $2D$ 恰为极大链 $C_0=\varnothing\subset C_1\subset\cdots\subset C_k=[k]$ 上序列 $0,z(C_1),\ldots,z(C_k),0$ 的最大总变差。在上面的取等构造中，每条极大链恰经过一次非零层。

为证下界，均匀抽一条极大链，记 $y_t=z(C_t)$。给定 $C_s=S$，$C_t$ 在包含 $S$ 的 $t$ 元集中均匀分布。记 $B_s(y)=\sum_{t=s}^k(-1)^{t-s}\binom{k-s}{t-s}y_t$、$L(y)=\sum_{s=0}^k\binom{k}{s}|B_s(y)|$。布尔格 Möbius 反演给出 $m(S)=\mathbb E[B_s(y)\mid C_s=S]$。先取绝对值再按秩求和，得 $\|m\|_1\le\mathbb E L(y)$。在每条固定链上，分别对 $y$ 的正部和负部取超过给定阈值的集合。每个集合是若干连续区间之并，每个区间各有一次进入和离开。按相邻阈值的增量加权后，区间系数绝对值之和恰为链上变差的一半，至多为 $D$。[Richard P. Stanley，《Enumerative Combinatorics》第一卷第二版，例 3.8.3，第 306 页](https://math.mit.edu/~rstan/ec/ec1.pdf)

对层区间 $[a,b]$，将指标写成两道层阈值之差。$b<k$ 时，两道阈值在第 $k$ 层的末项相消。$b=k$ 时，剩下的一个末项的绝对值为 $c_k=1$。由二项式交错部分和，$L(1_{[a,b]})$ 的上界为 $c_{a-1}+c_b$。其中 $c_k=1$，$c_0,\ldots,c_{k-1}$ 是 $F_k(x)=((1+2x)^k-x^k)/(1+x)$ 的系数，展开可得 $c_i=\sum_{s\le i}\binom{k}{s}\binom{k-s-1}{i-s}$。这些系数单峰。$k=1,2,3$ 时依次为 $(1),(1,3),(1,5,7)$。在系数列外补零并取一阶差分 $d_i$，乘 $1+2x$ 后差分为 $d_i+2d_{i-1}$。在原来的符号转折以前两项均非负，以后均非正，至多一对异号，因而仍单峰。在 $F_k=(1+2x)F_{k-1}+x^{k-1}$ 中，$k\ge4$ 时修正后的末项 $2^k-1$ 仍小于倒数第二项 $(k-2)2^{k-1}+1$。末尾添上 $c_k=1$ 也保持单峰。因此不同位置的两项之和至多是最大的相邻和，而 $c_{r-1}+c_r=2^r\binom{k}{r}$。由此 $\|m\|_1\le M_kD$，得到所述下界。[完整推导与奇偶算例对照](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328060975)

## 反复复位同一向量，能多准确地区分所选素数个数的奇偶？ {#ou-hurwitz-reset-budget}

`MODEL / ARGUED` 回到含 $k\ge1$ 个可选素数的奇偶制备。隐藏子集 $S$ 在指定类中均匀抽取，分类依据是所选素数个数 $|S|$ 的奇偶性。最短公共壳向量为 $x_S=2d_S^2u$，其中 $d_S=b\prod_{i\in S}p_i$，互异素数 $b,p_1,\ldots,p_k$ 全都模 $4$ 余 $1$。Hurwitz 单位 $u$ 固定，或按两类共有的分布独立于 $S$ 抽取。观察者最多可作 $m\ge0$ 次有限运行，每次都从同一个 $x_S$ 开始，连单位也一并恢复。观察者保留此前的记录，读取归一化 Hopf 图像，自适应选取带标号、受整数守卫约束的非零有理四元数右乘指令。一次失败结束当前运行，也可主动停止。观察者的随机种子独立于制备。两类完整记录的最大总变差距离为

$$
D_{k,m}=2^{1-k}\sum_{j=0}^{\min(m,k)-1}\binom{k-1}{j}.
$$

取空和得到 $D_{k,0}=0$。六个可选素数时，一至六次运行的距离依次为 $1/32,3/16,1/2,13/16,31/32,1$。两种奇偶等先验时，最优判断的正确概率为 $(1+D_{k,m})/2$。[奇偶制备与整数守卫](#ou-hurwitz-stopped-height-parity)

二项和来自失败次数。固定单位与观察者的随机种子。沿着指令均成功的路径，归一化读数与高度无关。每个前缀或者在所有高度上都失败，或者要求某个集合 $T$ 的素数全部出现。模拟器可以逐个揭示成员位，重建观察者的记录。若 $T$ 含有已知缺失的素数，就立即报告失败。否则跳过已知出现的素数，按固定顺序检查 $T$ 中尚未查看的位，遇到第一个零或查完整个集合就停止。恒不可能的前缀无需查看任何位。因此一次指令即使成组测试，每个新查出的零也会结束一次运行。

等权混合两种奇偶，$k$ 个成员位便是独立的公平硬币。模拟器停止时，若还有未查的位，翻转其中一位就在两种奇偶之间给出等后验质量的配对。若查完全部位，奇偶就已确定。因此模拟器记录的总变差等于查完全部 $k$ 位的概率，由它重建的观察者记录至多达到这个距离。停止后将未查下标按递增顺序附到末尾，补全查看次序。给定此前记录，每个新位仍是公平硬币，所以即使次序自适应，排在前面的 $k-1$ 位也独立而公平。要查到此顺序中的末位，前 $k-1$ 位的零必须少于 $m$ 个。该事件的二项概率给出上界，对共同的单位与种子分布取平均仍保留此界。[复位曲线的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328570517)

取定顺序逐个除以 $p_i$ 即可达到上界。因为 $2u$ 的坐标最大公因数为一或二，且各素数互异而为奇数，每次除法都读出一个成员位。每遇到一次除法失败，就恢复 $x_S$ 并从下一个下标继续。扫描恰在前 $k-1$ 位的零少于 $m$ 个时读到末位。这些记录给出奇偶，其余每条记录都有未查位，可以把两种奇偶一一配对。有限复算程序在 $1\le k\le4$、$0\le m\le k$ 时遍历自适应测试链求最优值，并在 $1\le k\le12$、$0\le m\le k+1$ 时枚举标量扫描的记录。[Loning，trureturing-experiments 中 `hurwitz-reset-budget.py` 的模块入口 `__main__`](https://github.com/the-omega-institute/trureturing-experiments/blob/471e717342ec698d67a737e9a6d8c1e630a62ec9/experiments/ch39-omega-research/replay/native-axis-order/hurwitz-reset-budget.py)

从同一奇偶分布依次作 $N\ge1$ 次独立的完整制备。每个向量最多运行 $m$ 次，结束该向量的观测后才换下一个，后续策略可以使用此前的全部记录。最优距离是 $1-(1-D_{k,m})^N$。先固定共用的观察者种子。给定此前记录已匹配，最大耦合能以至少 $1-D_{k,m}$ 的概率匹配下一对记录。对每个制备重复标量扫描取到等号。只要有一次扫描查完所有位，就确定了共同的奇偶。若始终没有查完，这些记录在两类中质量相同。

完整制备之间的独立性也包括单位。取 $k=2$、$b=5$、$p_1=13$、$p_2=17$，从指定奇偶类独立抽取两个子集。写 $h=(1+\mathbf i+\mathbf j+\mathbf k)/2$。第一个单位从 $\{1,h\}$ 均匀抽取，独立于两个子集。若第一个子集含下标 1，第二个单位便取 $h$，否则取 $1$。在任一奇偶类下，第二个单位都均匀分布，又独立于它自己的子集。对第一个向量除以 $17$，就读出第一个子集的第二位。因为 $h\mathbf j\bar h=\mathbf k$，第二个向量的归一化 $\mathbf j$ 轴图像在单位为 $h$ 时给出 $\mathbf k$，在单位为 $1$ 时给出 $\mathbf j$，从而读出第一个子集的另一位并确定奇偶。这里每个向量各运行一次即可使距离达到 $1$，两次完整制备相互独立时同一预算的距离为 $3/4$。[制备间单位相关的构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7328563931)

## 制备高度有上限时，一次运行能把支撑不交的两种分布区分到什么程度？ {#ou-hurwitz-height-cap}

`MODEL / ARGUED` 前面的单次运行实验可以自由选取一组素数，其全体乘积再乘基准素数也是一个允许高度。现在给制备设置高度上限 $H$。固定素数 $b\equiv1\pmod4$，取高度 $bn\le H$，其中 $n$ 无平方因子，各素因子均模 $4$ 余 $1$，且异于 $b$，也取 $n=1$。总半角为 $\pi/4$ 时，在最短公共壳上使用向量 $2(bn)^2u$。Hurwitz 单位固定，或由同一分布独立于 $n$ 抽取。观察者按两类共用的策略自适应地选择带标号的非零有理四元数右乘，读取整数守卫结果与归一化 Hopf 图像，首次失败时停止，也可提前结束。其私有随机种子独立于制备。对每一对支撑不交的高度分布，先在这些策略中取记录总变差距离的最大值，再在这样的分布对中取最小值，记为 $d_b(X)$，其中 $X=H/b$，并要求上限内至少有一个可变素数。[单次运行的链变差公式](#ou-hurwitz-stopped-height-chain)

记 $p_*$ 为允许选取的最小可变素数，$A_b(X)=\sum_{n\le X}2^{\omega(n)}$ 只对允许的乘积求和，$\omega(n)$ 是其素因子个数。当 $X\ge p_*$ 且区间 $(X/p_*,X]$ 含允许的乘积时，

$$
\frac{2}{A_b(X)-1}\ \le\ d_b(X)\ \le\ \frac{2}{A_b(X)-A_b(X/p_*)}.
$$

用标量除法可以测试给定乘积是否整除隐藏的乘积。约数反演把这些测试合在一起，给出下界。要取得上界，按权重 $2^{\omega(n)}$ 从顶端区间抽取乘积，再按所属的奇偶类从其素因子中均匀抽一个偶子集或奇子集。这个区间里没有两个不同的允许乘积相互整除，一次运行至多触及一个能区分两类的要求。因为 $A_b(X)\sim C_bX$ 且 $C_b>0$，固定 $b$ 时最坏距离的阶为 $b/H$。若上限 $L$ 限制初始向量的长度，则 $2(bn)^2\le L$，距离的阶变为 $b/\sqrt L$。[高度计数与有限算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7329437538)

精确答案取决于整除关系。在任意有限且向下封闭的素数支撑族 $D$ 中，赋予 $S$ 权重 $2^{|S|}$。若一组支撑中任意两个都互不包含，就称它为反链。记 $W(D)$ 为反链总权重的最大值。只要 $D$ 至少包含两个支撑，最小的单次运行距离就等于 $2/W(D)$。空支撑对应可实际制备的基准高度 $b$。若删去这个制备，反演测度在底点还须有零质量，优化问题随之改变。

取 $b=5$、$X=1000$，此时没有可行的三素数乘积。以每个允许素数为顶点，每个允许素数对为边，所有边及孤立点就构成最大权反链。事实上，若反链选取了一些非孤立顶点，以所有相邻边替换这些顶点，因每条边只有两个端点，所获权重至少等于原有权重。此例有 11 条边和 71 个孤立点，故 $W=4\cdot11+2\cdot71=186$，$d_5(1000)=1/93$。只要高度上限容得下至少一个可变素数而容不下任何三素数乘积，同一图公式都适用。

对数值高度族 $D_X$，归一化宽度 $W(D_X)/(C_bX)$ 存在正极限 $\kappa_b$。因此 $X d_b(X)\to2/(C_b\kappa_b)$。对 $b=5$，单独处理小于 97 的九个允许素数，得到

$$
\frac{88731700}{95812041}\ \le\ \kappa_5\ \le\ \frac{9833118193676}{10617727404375}.
$$

以左端点为基数，右端点比它高约百万分之 2.2511。若用 $L$、$U$ 分别表示上述下端点与上端点，则 $2/(C_5U)\le\lim_{X\to\infty} Xd_5(X)\le2/(C_5L)$。[精确宽度、高度极限与整数计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7330586350) · [约去配对与最大权反链的证明](appendix-a-rational-arc-clock-classification.md#ou-hurwitz-height-cap-proof)

高度上限增大时，有限实验以多快的速度接近极限规律？令 $W_b(X)=W(D_X)$、$K_b=C_b\kappa_b$、$Q=\sqrt{\log X\,\log\log X/2}$。对每个固定的 $b$ 以及一切充分大的实数 $X$，

$$
W_b(X)/X=K_b+O_b(e^{-Q}),\qquad Xd_b(X)=2/K_b+O_b(e^{-Q}).
$$

让素数截点随 $X$ 增大而调整即可得到这个误差界。宽度误差能否节省一个固定幂次仍未确定。[定量收敛与边界算例](appendix-a-rational-arc-clock-classification.md#ou-hurwitz-height-rate-proof)

## 对高度计数作指数平滑后，还能读出哪些项？ {#ou-hurwitz-height-heat}

`MODEL / ARGUED` 继续取基准素数 5。允许的 $n$ 无平方因子，各素因子均模 $4$ 余 $1$ 且异于 5，权重为 $a(n)=2^{\omega(n)}$，包括 $a(1)=1$，其余正整数的权重为零。把高度 $5n$ 的硬截断 $5n\le5X$ 换成指数衰减权重 $e^{-n/X}$。记 $C_5$ 为硬截断计数的主项系数，则对每个 $\varepsilon>0$，平滑和满足

$$
S(X)=\sum_{n\ge1}a(n)e^{-n/X}
=C_5X+B_5X^{1/3}+O_\varepsilon(X^{1/4+\varepsilon}),\qquad C_5>0,\quad B_5<0.
$$

要在不知道 $C_5$ 时读出较小的一项，可取 $E(X)=S(2X)-2S(X)$。此时 $E(X)/X^{1/3}$ 趋于正常数 $(2^{1/3}-2)B_5$，而 $E(2X)/E(X)$ 趋于 $2^{1/3}$。减去所列两项后，误差不能是 $O(X^{1/4})$。每个非实 zeta 零点 $\rho$ 都使 Mellin 变换在 $\rho/2$ 处具有至少二阶的极点。这些结论适用于指数加权的高度计数。最优首败辨别距离的相应修正项仍待解决。[硬截断的高度计数](#ou-hurwitz-height-cap) · [Euler 因子、留数与四次根误差的障碍](appendix-a-rational-arc-clock-classification.md#ou-hurwitz-height-heat-proof)
