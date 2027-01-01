# G.10 极小圆弧体上的边界输运与时钟

极小圆弧体的实际边界与圆 $S^3$ 参考模型给出不同的输运。先计算实际联络与法线时钟，再比较直达和折行。对于共享 Clairaut 时钟的精确反射比较，[比较次数的同阶上下界](appendix-g-clairaut-comparison-count.md)量化了在保留紧相位带上逼近完整 Spin 输运的代价。保留全部原生地址的缩小旋子则在原始钟下给出扩散与冻结的路径极限；其标记信息、实际体读数及几何边界可逐项求出。

## 短正交双路的实际边界输运 {#ou-actual-body-holonomy-transport}

`ARGUED` 采用旋转圆弧体边界的诱导欧氏度规。在方向 $v(\varphi)=\cos\varphi\,i+\sin\varphi\,j$ 的二维截面上，以 $u=(\theta-\pi/4)/\sqrt2$ 为自赤道起的带符号子午弧长，$f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$ 为横向宽度。度规为 $du^2+f(u)^2d\varphi^2$。在四维体中该截面为第三虚坐标反射的不动集合，故为全测地截面。在有向正交单位截面标架 $(e_1,e_2)=(\partial_u,f^{-1}\partial_\varphi)$ 中，由 Christoffel 符号 $\Gamma^u_{\varphi\varphi}=-ff',\Gamma^\varphi_{u\varphi}=f'/f$ 得 $\nabla e_1=f'(u)d\varphi\,e_2,\nabla e_2=-f'(u)d\varphi\,e_1$。故平行输运的向量角变化为 $-\int f'(u)d\varphi$，其中 $f'=(\cos\theta-\sin\theta)/\sqrt2$。同一坐标图上的圆球旋量度规给出角变化 $-\int\cos\theta\,d\varphi$。实际反射 $(u,\varphi)\mapsto(-u,\varphi)$ 使体边界联络角取负，其标架变换将 $e_1$ 送至 $-e_1$、$e_2$ 送至 $e_2$。

在基点不处于赤道的环路上，制备有向单位宽度梯度 $X=\nabla f/|\nabla f|$，沿 $Y=e_2$ 分析。带符号标量 $\langle Y,P_\gamma X\rangle=\operatorname{sgn}(f'(u_{\rm base}))\sin J$，其中 $J$ 为环输运角。在实际过去—未来反射下两个因子同时换号，乘积保持。固定基点逆转环路则使正弦取负。在赤道宽度梯度消失，反射标架的共轭将 $J$ 与 $-J$ 识别；带符号赤道读数需另一标架方向或侧标记。

一条显式规定环路依次取四个有理射线 $[4+3i],[4+3j],[3+4j],[3+4i]$。两个纵向位置宽度均为 $1/5$、因果坐标为 $2/5,3/5$。沿纬线和子午线连接，纬线方向角由零至 $\pi/2$。两折行路线长度相等且接头为直角。子午段对体边界输运角贡献为零，两纬线联络系数为 $\pm1/(5\sqrt2)$，故比较环角为 $-\pi/(5\sqrt2)$。同一已配准路径的圆球联络系数为 $4/5,3/5$，环角 $-\pi/10$。旋子提升为各自半角。各顶点及路径的圆坐标有精确有理参数化，纬线方向取 $v=((1-t^2)i+2tj)/(1+t^2)$，子午线采用原书有理斜率。所指定非赤道纬线可以是非最短测地路径。由 Gelfond–Schneider 定理，体输运相位 $e^{-i\pi/(5\sqrt2)}$ 及其旋子半角相位为超越数（它们是 $-1$ 以代数无理指数的复幂值）。若正弦或余弦为代数数，相应相位由二次方程亦为代数数，矛盾。故有限有理堆及代数归一化操作无法精确计算这些已配准体输运矩阵元。几何因果坐标及符号输运积分仍可保持精确。

在实际度规中取有理射线 $A=[101+100i]$、$B=[1+i]$、$C=[10001+9999i+200j]$，其 $(u,\varphi)$ 坐标为 $(-a,0),(0,0),(0,b)$，$a=\arctan(1/201)/\sqrt2$、$b=2\arctan(1/100)$。折行 $F=A\to B\to C$ 由子午测地线和赤道纬测地线（$f'(0)=0$）组成，接头为直角，长度 $L_F=a+f(0)b<1/100$。任何不长于它的竞争路径都留在 $|u|<1/50$，此带内 $f>1/6,|f'|/f<1/5$。常速参数化及紧性给出最短路径存在。若方向路径总变差大于 $b$，按其方向弧长分数换成短大圆弧会严格缩短，故最短路在指定截面内。

以常速 $L\le L_F$ 在 $[0,1]$ 上参数化，测地方程给出 $|u''|\le L^2|f'|/f<L^2/5$。$u'$ 的均值为 $a>1/1000$，故处处 $u'>0$。由于方向位移为正，Clairaut 常数 $p=f^2d\varphi/d\ell\in(0,f(-a))$。方程 $b=\int_{-a}^{0}\frac{p}{f(u)\sqrt{f(u)^2-p^2}}\,du$ 在此范围随 $p$ 严格增加，给出最短路径 $D$ 的唯一性。其方向图满足 $u_{\varphi\varphi}=ff'+2(f'/f)u_\varphi^2>0$，故位于弦 $-a(1-\varphi/b)$ 下方。体联络在 $F$ 两腿的积分为零。$F$ 后逆向 $D$ 的环具有正角 $J=\int_0^b f'(u(\varphi))d\varphi$。此带内 $f'\ge-u,f'\le f'(-a)=1/\sqrt{40402}$，给出 $0<ab/2\le J\le b/\sqrt{40402}<1/10000$。

该有向分析器对直达后逆自身读零，对折行后逆直达读 $\sin J$，实际过去—未来反射后同读。确定性闭误差半径小于 $\sin J/2$ 时且仅此时，两报告区间不交。正则点的直角折线非最短，故直达长度严格更小。在同一配准曲线上，圆球比较环的被积函数 $\cos(\pi/4+\sqrt2u)-1/\sqrt2$ 在 $-a\le u<0$ 严格介于零与 $f'(u)/\sqrt2$ 之间，其角和旋子半角都不同于体输运。端点堆给出链无关的端点输运，闭环为恒等；要联合配准实际度规输运与端点等价，必须包含此非平凡 holonomy。用这两个得分选出的两种等谱线功率概率律，还可由[相干参照的中心化指标秩](appendix-a-actual-normal-frame-dynamics.md#ou-coherent-rank-unknown-relative-clock)区分。 给直达和折行配平抵达时刻与固有时后，还可比较[滑移规则能看到哪些相位](appendix-g-two-route-arrival-and-proper-time.md#ou-equal-clock-mask-slip)。

## 实际法线联络的双侧有理旋子 {#ou-body-normal-bilateral-rotor-transport}

`ARGUED` 将旋转极小圆弧体的正则边界写作 $X=(U,rv)$，其中 $x=\cos\theta$、$y=\sin\theta$、$h=x-y$、$M=x+y$、$U=(1-h)/2$、$r=(M-1)/2$，且 $v\in S^{k-1}$、$k=2,3$。子午方向导数为 $(M,hv)/2$，横向切向量为 $(0,rw)$ 且 $w\cdot v=0$，故单位法线为 $N=(-h,Mv)/\sqrt2$。在原书斜率坐标 $x=2m/(1+m^2)$、$y=(1-m^2)/(1+m^2)$ 和单位方向 $v$ 取有理数时，放大法线 $n=\sqrt2N$ 为有理向量。实际过去—未来反射的环境线性部分 $S=\operatorname{diag}(-1,1,\ldots,1)$ 将 $n$ 送至 $Sn$，其斜率映射为 $m\mapsto(1-m)/(1+m)$。

对单位法线 $N,P$、$c=N\cdot P>-1$，令 $B=PN^T-NP^T$、$C(P,N)=I+B+B^2/(1+c)$。$N=P$ 时为恒等；否则在正交平面基 $N,e=(P-cN)/\sqrt{1-c^2}$ 中，$BN=\sqrt{1-c^2}e$、$Be=-\sqrt{1-c^2}N$，且 $1-(1-c^2)/(1+c)=c$，所以 $C$ 是余弦 $c$、正弦 $\sqrt{1-c^2}$ 的旋转，在共同正交补上恒等。故 $C\in SO(k+1)$ 精确对应两法线及切超平面。有理放大法线 $n=\sqrt2N,p=\sqrt2P$ 给出 $B=(pn^T-np^T)/2$、$c=n\cdot p/2$，故矩阵有理。逆向 $C(N,P)=C(P,N)^{-1}$，同时反射 $C(SP,SN)=SC(P,N)S^T$；依路径次序复合保留这些定律。

对于体边界路径的 $C^2$ 法线 $N(t)$，令环境输运方程 $Q'=A Q$、$Q(0)=I$，其中 $A=N'N^T-N(N')^T$。由 $AN=N'$ 及 $AV=-N(N'\cdot V)$（对切向量 $V$）可知，输运切向量的环境导数的切向投影为零，故诱导联络正是 Levi-Civita 联络。解为特殊正交矩阵。设 $\|N'\|\le M_1$、$\|N''\|\le M_2$，则在算子范数下 $\|A\|\le2M_1$、$\|A'\|\le2M_2$。对满足 $M_1\Delta\le1$ 的一步，Taylor 展开给出 $\|B-\Delta A(t)\|\le M_2\Delta^2$、$\|B\|\le2M_1\Delta$、$c\ge1/2$，故 $\|C-I-\Delta A(t)\|\le(M_2+4M_1^2)\Delta^2$。正交的真实一步解 $E$ 满足 $\|E(s)-I\|\le2M_1s$，对微分方程积分得 $\|E(\Delta)-I-\Delta A(t)\|\le(M_2+2M_1^2)\Delta^2$。各因子均正交，逐项替换乘积得到在时段 $T$、分割网格 $\epsilon$ 下的全局误差界 $\|C_{\rm path}-Q(T)\|\le(2M_2+6M_1^2)T\epsilon$。

对分段光滑路径可将各段误差相加。对于有理分段线性坐标路径，取有理参数采样便有有理放大法线。对任意光滑路径，在均匀分割中以法线误差 $o(\epsilon)$ 的有理图顶点逼近各采样点。当相邻法线点积至少为 $1/2$ 时，上述有理矩阵公式对两单位法线统一 Lipschitz，故累积顶点扰动误差也趋于零。公式与横向坐标图无关，即使采样跨越坐标图边界，每个有理顶点仍精确保留切空间配准。

当 $k=3$ 时将四个环境坐标识别为四元数。对于单位法线，$a=(1+P\bar N)/\sqrt{2+2c}$ 与 $b=(1+\bar N P)/\sqrt{2+2c}$ 均为单位旋子且 $aN=Nb$。写 $X=NY$。若 $P\ne N$，令 $b=\cos(\alpha/2)+e\sin(\alpha/2)$，其中 $\alpha=\arccos c$，$e$ 为 $\bar N P-c$ 方向的单位虚数。在 $\operatorname{span}\{1,e\}$ 上 $aXb=NbYb$ 相当于对 $Y$ 乘以 $b^2$，在其正交虚平面上由 $eY=-Ye$ 得 $bYb=Y$。这正是 $C(P,N)$。包括恒等变换在内，令 $A=2+p\bar n$、$B_0=2+\bar n p$、$D=4(2+n\cdot p)$，便有精确双侧形式 $C(P,N)X=AXB_0/D$，其中 $|A|^2=|B_0|^2=D>0$。这些关系的整数形式已由 Lean 验证：对整系数四元数 $n,p$，置 $s=n\cdot n$、$A=s+p\bar n$、$B_0=s+\bar np$、$D=s(s+2n\cdot p+p\cdot p)$，则 $|A|^2=|B_0|^2=D$（[`rotor_factor_norms`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_factor_norms)）；若再有 $p\cdot p=s$，则 $AnB_0=Dp$（[`rotor_normal`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_normal)）；若还有 $D\ne0$，则对每个整系数 $q$ 有 $p\cdot(AqB_0)=D(n\cdot q)$（[`rotor_tangent_dot`](lean:D5/S3/Quantum/AURICOmega/BodyNormalRotor.rotor_tangent_dot)）。放大法线满足 $n\cdot n=p\cdot p=2$，此时 $A,B_0,D$ 正是上文各式，且 $c>-1$ 给出 $D>0$。$n,p$ 为有理向量时，同乘公分母 $m\ne0$ 使 $A,B_0$ 乘 $m^2$、$D$ 乘 $m^4$，$q$ 的分母另行清除，除回即得 $AnB_0/D=p$ 与 $p\cdot(AqB_0/D)=n\cdot q$，故双侧映射 $X\mapsto AXB_0/D$ 把切向量仍送至切向量。定理没有陈述这个映射与 $C(P,N)$ 的矩阵式相等，也不覆盖一般实数单位法线，这两点由上面的平面分解论证，仍为 `ARGUED`。本页所引 `BodyNormalRotor` 与 `FoldedTransportGram` 的定理，严格端的冻结记录只用 `OmegaInit` 与 `OmegaMath`、公理为空，官方端记有 `propext`。清除有理分母即可用双侧四元数 FRACTRAN 分子所采用的左右算术操作实现这一步，因子依状态而变化。固定原生 64 字母表上的表达还需相应因式分解定理。先施行第一步再施行第二步时，分子成为 $A_2A_1 X B_{0,1}B_{0,2}$，分母相乘。环境四元数坐标下反射是 $S(X)=-\bar X$，且 $S(aXb)=\bar b S(X)\bar a$。

实际法线路径上的旋子提升满足 $X'=\frac12N'\bar N X+\frac12X\bar N N'$。确实，写 $X=NY$ 并令 $d=\bar N N'$，右式为 $N(dY+Yd)/2$。$d$ 为纯虚数，当 $Y$ 为实数时给出法线导数，而当 $Y$ 为纯虚数时为 $-N(d\cdot Y)$，正好是诱导切向输运。两个单位因子满足 $a'=(N'\bar N/2)a$、$b'=b(\bar N N'/2)$，均自一开始。归一化有限边因子具有相同的一阶展开与二阶局部误差。闭合路径基于 $N_0$ 时，由 $aN_0b=N_0$ 得 $b=\bar N_0\bar aN_0$，在切向识别 $X=N_0Y$ 下，环输运等价于对纯虚 $Y$ 以 $\bar N_0aN_0$ 共轭。这同时保留旋子提升符号和通常的切向旋转。

有限有理矩阵还对应一些精确的实际体路径。Gauss 映射 $X\mapsto N$ 在法线带 $|N_0|<1/\sqrt2$ 上有逆，由 $h=-\sqrt2N_0$、$M=\sqrt{2-h^2}$、$v=N_{\rm vec}/|N_{\rm vec}|$、$x=(M+h)/2$、$y=(M-h)/2$ 给出，其中此处 $N_0$ 为法线实分量。将完全位于此带内的最短球面大圆弧逆映射至真实体边界。沿该法线弧以恒角速率运动，环境反对称生成元为固定平面旋转生成元，因此其逆映射路径的实际平行输运精确为 $C(P,N)$。这一选路依据法线弧，实际体边界上的最短路径可有不同。

显式非交换环路可取放大法线 $n_0=(1,7,0,0)/5$、$n_1=(-1,7,0,0)/5$、$n_2=(1,0,7,0)/5$、$n_3=(1,0,0,7)/5$。它们对应于已配准有理点，$x,y$ 为 $3/5,4/5$ 或互换。环路 $0\to1\to2\to0$ 与 $0\to1\to3\to0$ 的法线弧均处于正则带内。各相邻单位法线点积为 $24/25$、$-1/50$ 或 $1/50$。沿球面弧，将端点的正弦比例组合等价写作正权弦组合后归一化，其首坐标绝对值由 $(1/(5\sqrt2))/\sqrt{(1+c)/2}\le\sqrt2/7<1/\sqrt2$ 控制。在 $n_0$ 处的切基 $T=(7,-1,0,0)/5$、$E=(0,0,1,0)$、$G=(0,0,0,1)$ 中，第一环 $L$ 与第二环 $R$ 的有理矩阵直接相乘得到

$$
\begin{aligned}
LT&=(49T-20E)/51,& LE&=(10T+49E)/51,& LG&=G,\\
RT&=(49T-20G)/51,& RE&=E,& RG&=(10T+49G)/51 .
\end{aligned}
$$

$LRT$ 的 $E,G$ 系数为 $-980/2601,-20/51$，而 $RLT$ 的两系数互换。因此这些经过已配准有理端点的指定路径的实际切向环输运不交换。端点堆由此扩充到具有精确有理双侧作用、可定量逼近度规联络的路径输运。实际体边界输运仍然依赖路径，前述规定的子午线—纬线矩形亦给出此现象。

交换环境坐标 $E,G$ 将第一条闭路等距送到第二条。若按同一弧长速度行进，两路逐段用时一致。现在每圈任选其一，走满 $n$ 圈。同一个报时对应恰好 $2^n$ 个不同的切向输运矩阵。要看出差别不会在后续行程中消失，把 $L,R$ 及其逆矩阵各乘 $51$。在模 $3$ 和模 $17$ 下，四个整数矩阵都是秩一，两个相邻字母的乘积仅在互为逆时为零。将各矩阵写为列向量乘行向量便知，任一非空约化词的整数分子在两个素数下都非零。因此在上述标架中，长度 $m$ 的约化词的最小公共分母恰为 $51^m$。任意两条不同的正向行程接上其中一条的逆程后，约化所得的非空词不可能给出恒等矩阵。

固定圈数也可以检验两条路径的选择怎样关联。随机各向同性地制备同一根单位切向，读取它与两圈后终态的内积。若两圈重复同一次公平选定的路线，均值为 $7003/7803$。若每圈各自公平独立选取，均值为 $7201/7803$。这两个数分别是 $(L^2+R^2)/2$ 与 $((L+R)/2)^2$ 的迹除以三。允许圈数任意增长时，两条转轴各有 $2\cos\theta=98/51$，这个有理数若是单位根与其逆之和便应为整数。故每个闭路的正整数次重复都在自己的轴圆周上稠密，两根正交轴的旋转可依次逼近任意三维切向旋转。[实际闭路的精确计数、双圈均值与复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302628728)

怎样让实际零点在同一试次中选择闭路？`MODEL` 每次取一枚正零点，高度为 $\gamma$。对 $p=7,11,13$ 取三个余弦的符号乘积，正走 $L$，负走 $R$。在第 $j$ 圈（从零计数）比较两种读相方式，一种取 $2^j\gamma\log p$，另一种取 $(\gamma+jb)\log p$，其中 $b=\pi/(2\log 13)$。两种方式按同一高度、圈数和弧速测量。以解析重数对正零点等权取样，冻结的经典 RH 与 Landau 显式公式给出三个初相的均匀环面极限。素数 $13$ 的一步相移为 $\pi/2$，使相邻字母相关为零。两方式各有四个等概率的双圈字。第三圈时，平移方式保留二步相关 $C_2=-(1-2\log7/\log13)(1-2\log11/\log13)$，倍相位方式的八字等概率。三个同字与其余六字的各向同性内积均值分别为 $309149/397953$ 与 $347549/397953$。据此，三圈平移均值减倍相位均值约为 $0.01085373$。在实际第 2049 至 4096 枚正零点上，两方式的双圈均值精确相同，三圈相差 $875/88434$。逐相位的校准误差至多 $3\times10^{-5}$ 弧度时，这个有限窗内的字母全部保持。[极限字律、实际零点隔离与复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303734984)

一根有固定朝向的探针会得到什么读数？在正交归一基 $T/\sqrt2,(E-G)/\sqrt2,(E+G)/\sqrt2$ 中，将单位探针写成 $(a,d,s)$。令 $k=-C_2/132651$。三圈输运内积的极限均值差为 $k(5000a^2+4650d^2-50s^2)$。这是将两时序的输运均值之差 $C_2(L-R)(L+R)(L-R)/8$ 取对称部分得到的。单轴恰在 $100a^2+93d^2=s^2$ 时漏检。两根互相垂直的探针中，总有一根给出至少 $2300k\approx0.00780112$ 的绝对均值差，因为两个读数之和至少是最小两个本征值之和。将这两个本征轴在自身平面内转过 $45^\circ$ 即达到下界。在上述有限窗，第二圈的各向同性平均虽相同，沿 $E$ 的均值已相差 $125/110976$。第三圈对任意正交双轴的锐下界约为 $0.00709511$。这些比较要求两种时序共用实验室轴和闭路接线。[固定轴二次型与有限窗本征值](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7303968167)

如果每种时序各自固定两根实验室轴，两者都能精确给出 $(17/20,17/20)$。设 $H$ 为三圈平均输运的对称部分。在法向为 $n$ 的平面内，把压缩算子的两个本征方向转过 $45^\circ$，两读数都等于 $(\operatorname{tr}H-\langle n,Hn\rangle)/2$。令 $n$ 从 $E$ 转到 $T/\sqrt2$，这个共同读数在两种时序中都跨过 $17/20$。完整三轴则保留迹，且每种时序均有安装让三数都等于迹的三分之一。因此，即使独立安装，三轴中最大绝对均值差的锐下界仍等于各向同性均值差，在上述有限窗中为 $875/88434$。[两轴共报和三轴的锐误差界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304064536)

允许两副双轴标架相差一个角度至多 $\delta$ 的固定保向旋转时，何时首次出现共报？用 $S,D$ 表示相位平移与倍相位的平均输运对称部分，$\tau=\operatorname{tr}(S-D)>0$。两个正交读数差的和等于迹差减去平面法向上的读数差。将平面内的轴转到两个差相等，可得最大绝对差的锐下界 $[\tau-M(\delta)]_+/2$，其中 $M(\delta)=\max_{\angle(u,v)\le\delta}(u^\mathsf{T}Su-v^\mathsf{T}Dv)$，$u,v$ 是单位法向。极限字律下 $S,D$ 共用三个本征方向，极端两轴所在平面已达到最大值。首次共报的相对转角约为 $5.58196383^\circ$。在实际第 2049 至 4096 枚正零点上，锐角严格位于 $5.0314308442^\circ$ 与 $5.0314308473^\circ$ 之间。下端由一个六阶有理二次型的正定性保证，上端由两个明确的法向实现。[平面法向与极限分辨率](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304216705) · [有限窗的有理矩阵与可达法向](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304290591)

### 增加一个有理门使归一化作用稠密 {#ou-body-single-dense-bilateral-gate}

`ARGUED` 给原生 64 双侧字母增加 $Z\mapsto gZ\bar g$，$g=(3+4i)/5$，以 $(a,b)$ 表示同序复合的因子对。置 $s=(1+i+j+k)/2$、$r=(1+i-j-k)/2$。$-js,sr$ 均为原生三爻字母，因此 $(s,s)(-js,s)^{-1}=(j,1)$、$(sr,s)(r,s)^{-1}=(s,1)$；互换两侧得到 $(1,j),(1,s)$，$s$ 共轭循环虚轴。写 $t=(g,g)$，以 $(j,1)$ 共轭得 $t'=(g^{-1},g)$，故 $t(t')^{-1}=(g^2,1)$、$tt'=(1,g^2)$ 分离两侧。以 $(j,j)$ 共轭得到 $t^{-1}$；四元数共轭保持八个原生三爻字母，也给出各原生逆字母。

记 $g=\exp(i\theta)$。若 $\theta/\pi$ 为有理数，则复 $i$ 平面中的 $g$ 是单位根。这样 $g+g^{-1}=6/5$ 就是有理代数整数，必须为整数。因此 $g^2$ 的幂在该面单位圆中稠密。用单侧 $s$ 因子共轭，在每一侧获得绕两个不同坐标轴的整条单位圆。Euler 旋转由这些圆生成任意单位四元数。因此归一化门串在 $\mathrm{Spin}(4)$ 中稠密，其作用在 $\mathrm{SO}(4)$ 中也稠密。特别地，它们可在算子范数下逼近每条正则弧体路径的环境平行输运。原生字母的每个因子都在有限 Hurwitz 群中，故至少要加一个字母才能得到这一稠密性。

在腰部法向 $i$，同一门系可以在严格固定该法向的同时逼近任意切向转动。令 $K$ 为 $g^2$ 与原生 Hurwitz 单位生成的群。上述单侧构造给出 $K\times K$，因为 $j,s$ 及其共轭生成 Hurwitz 单位。对每个 $b\in K$，因子对 $(ib\bar i,b)$ 属于 $K\times K$，固定 $i$，并在切标架中作用为 $Y\mapsto bY\bar b$。这些作用在 $\mathrm{SO}(3)$ 中稠密。对几乎每个正则法向，整个门串作用的精确稳定子只含恒等映射。门串只有可数个，每个非恒等的线性等距映射固定一个真向量子空间，其与单位球面的交集为零测集。

新增字母使用整数分子 $(3+4i)Z(3-4i)$ 和分母 $25$。给定作用于有理射线的有限门串，将其初始整数提升乘以所有步分母的乘积，便使指定的每一步保持整数。该结论针对给定门串与初始尺度。固定首个可整除规则的程序仍需证明其优先顺序选择这些地址。扩展门串归一化矩阵的元素落在 $\mathbb Z[1/2,1/5]$ 中。而上面的实际法向三角形把 $E$ 送到 $(14,-2,49,0)/51$，该向量及其反号都超出此环。因此对单条输运，算子范数逼近成立时仍可能无法用门串精确实现。

原生 64 个 Hurwitz 双侧字母的归一化因子具有半整数矩阵元。任一侧半拍连接子的归一化矩阵元属于 $\mathbb Z[1/2,\sqrt2]$，菱形 Householder 亦然。由这些操作组成的任意有限词，其正交代表矩阵元仍属于该环。由于 $\sqrt2$ 为无理数，环中的有理矩阵元只能属于 $\mathbb Z[1/2]$。然而第一法线三角环将单位切向输入 $E$ 送至 $(14,-2,49,0)/51$，具有非二进有理矩阵元。目标和每个词的归一化输出皆为单位向量，故射线相等要求两者相等至多相差符号。因此即使依输入选词，给定固定字母表上的任意有限词也无法实现这一个精确体环输运读数。依状态变化的有理双侧因子则给出了可以实现它的显式扩充。

在同一输入 $E$ 上还可求出精确到达误差。64 个原生双侧门给出十二条环境四元数射线。允许双侧 $1+i,1+j$ 半拍连接子及其逆，再加入以 $(-1,1,1,1)$ 为法向的菱形反射，轨道共有二十四条。其代表分别为坐标轴、四个分量均为 $\pm1$ 的向量、恰有两个非零 $\pm1$ 分量的向量，相反方向合为一条射线。归一后，它们与目标 $LE=(14,-2,49,0)/51$ 的最大绝对内积分别为 $49/51,65/102,63/(51\sqrt2)$。最近的射线仍是 $E$。故择符号单位弦距的最小值是 $2/\sqrt{51}$，秩一正交投影之差的最小算子范数是 $10\sqrt2/51$。[门轨道及距离复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302628728)

### 从严格锐角门字到算子逼近 {#ou-body-acute-dense-extension}

`MODEL` 保留全部 64 个原生地址及其重数，以有理半步 $E(q)=(2+i)q(2-i)/5$ 代替上节的新增门；上节的门将由 $E^2$ 实现。记原生 Hurwitz 群为 $H$，其忠实双侧作用为 $G=(H\times H)/\{\pm(1,1)\}$。令 $\mathcal A_{65}=\mathcal A_{64}\cup\{E\}$、$\mathcal A_{66}=\mathcal A_{65}\cup\{E^{-1}\}$，每个新增地址只出现一次。载体先取有符号实单位球 $S^3$；有理单位球 $Q=S^3\cap\mathbb Q^4$ 是保持的子集。每步仍只允许 $0<u_a(q)=q\cdot aq<1$，实际时长仍为 $\tau_a(q)=-\log u_a(q)$。以下是这个明确扩充模型中的 `ARGUED` 推导。

对 $q=a+bi+cj+dk$，$E$ 固定 $1,i$ 分量，在 $j,k$ 平面上的矩阵为 $\bigl(\begin{smallmatrix}3&-4\\4&3\end{smallmatrix}\bigr)/5$，逆作用为其转置。两者的重叠均为 $1-2(c^2+d^2)/5\in[3/5,1]$。它们恰在固定圆 $F=S^3\cap\operatorname{span}\{1,i\}$ 上被守卫排除；其余每一步都严格锐角，时长至多 $\log(5/3)$。由 $((2+i)/\sqrt5)^2=(3+4i)/5$ 得 $E^2=\operatorname{Ad}_{(3+4i)/5}$。设 $J=\operatorname{Ad}_j\in G$，则 $JEJ=E^{-1}$，所以 $\Gamma=\langle G,E\rangle$ 已由 $\mathcal A_{65}$ 的正向词生成。这里“正向”只指不使用逆字母符号，不指重叠换号。

对每个 $q\in S^3$，两套字母表中有限长合法词（包括空词）的端点集合都恰为 $\Gamma q$。确实，把任意群词的每个 $G$ 因子在当前状态换成[原生严格锐角路径](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)；遇到移动状态的 $E$ 就执行，遇到固定状态的 $E$ 就省去。65 地址的逆步用 $J,E,J$ 同样处理，66 地址则可直接执行逆地址。这样逐段保留精确有符号端点。反向包含由每个地址属于 $\Gamma$ 得到。上节对 $G,E^2$ 的稠密性证明使 $\overline\Gamma=\mathrm{SO}(4)$，故每个 $\Gamma q$ 在 $S^3$ 中稠密。有理性保持，却不表示所有有理种子彼此连通：从 $1$ 出发的坐标始终在 $\mathbb Z[1/2,1/5]$，因而达不到 $(2+i+2j)/3$。以上替换保留端点，不能据此认定替换词的全局算子相等或其时钟相等。

更强的算子结论也成立：对每个 $q\in S^3$、$T\in\mathrm{SO}(4)$ 和 $\varepsilon>0$，存在在 $q$ 处逐步合法的正向 $\mathcal A_{65}$ 词 $W$，使 $\|W-T\|_{\rm op}<\varepsilon$。对固定 $\varepsilon$，还存在有限词库 $\mathcal F_\varepsilon$ 及有限常数 $L_\varepsilon,C_\varepsilon$，使每对 $(q,T)$ 都能选到这样的词，长度至多 $L_\varepsilon$，累计实际时长至多 $C_\varepsilon$。66 地址亦然。中间状态允许使用全部四个坐标。

证明先取自由起点。令 $B=\bigcup_{g\in G\setminus\{I\}}(\operatorname{Fix}(g)\cap S^3)$。这是有限个真线性截面的并，闭且无内点，其补集为非空开集，并在 $G$ 下保持。若 $x\notin B$，原生合法词 $V$ 到达 $gx$ 就必有 $V=g$：$g^{-1}V\in G$ 固定 $x$。此外 $F\subset\operatorname{Fix}(\operatorname{Ad}_i)$，故自由点不在 $F$。令 $R_t$ 只转动 $j,k$ 平面。对每个 $g\ne I$，向量 $(g-I)R_tx$ 的分量形如 $A+B_0\cos t+C_0\sin t$，且在零处至少一分量非零。这一非零三角多项式在一周内至多有两个零点，所以只有有限个相位使 $R_tx\in B$。

$E$ 的平面转角 $\varphi$ 满足 $\cos\varphi=3/5$、$\sin\varphi=4/5$。若 $\varphi/\pi$ 有理，$(3+4i)/5$ 就是单位根，其与逆元之和 $6/5$ 应为整数，矛盾。因此正幂 $E^n$ 在该圆中稠密，且相位不重复；只有有限个终点 $E^nx$ 不自由。每个中间 $E$ 步仍合法，因为移动平面的模保持且非零。现在用稠密的 $\Gamma$ 词逼近目标，把每个 $G$ 因子由自由当前点精确实现，把每个 $E^{\pm1}$ 因子换成足够接近、终点仍自由的正幂。正交乘积的误差至多为各因子误差之和。这证明自由起点的算子逼近。一般起点 $q$ 由端点稠密性先经合法词 $U$ 到自由点 $x$，再于 $x$ 逼近 $TU^{-1}$，复合便得到所求 $W$。

每个得到的有限词在其起点的所有重叠严格处于 $(0,1)$，故在起点的一个邻域中仍合法，并有有限时长上界；算子误差的严格不等式也在目标的一个邻域中保持。紧空间 $S^3\times\mathrm{SO}(4)$ 的有限子覆盖给出词库和两个统一界。可缩小这些有限邻域，使所选词的重叠统一至少为某个 $\delta>0$；于是也可取 $C_\varepsilon=L_\varepsilon(-\log\delta)$。这给出存在性，不提供可计算选择器、逼近速率或固定首可整除程序。

为讨论实际抽样，在任一字母表上、每个有限 $z\ge0$ 定义 $c_z(q,a)=\mathbf1_{\{0<u_a(q)<1\}}u_a(q)^z$、$D_z(q)=\sum_a c_z(q,a)$、$K_z(q,a)=c_z(q,a)/D_z(q)$，此处明确取 $w=1$。每行可测且满足 $4^{-z}\le D_z(q)\le66$。为证明下界，固定一个原生左符号三元组 $\alpha$，令 $x=\bar q\alpha q$，则 $|x|^2=3$，原生重叠为 $(1+x\cdot\beta)/4$。八个右符号三元组的 $(x\cdot\beta)^2$ 平均为三，故某个 $\beta$ 在整体换号后满足 $0\le x\cdot\beta\le\sqrt3$，给出重叠 $[1/4,(1+\sqrt3)/4]$ 内的合法地址。

实际时钟有更强的逐词不爆炸性：从任意种子出发，每个无限合法词的屋顶和都发散，与地址怎样选择无关。若反而 $\sum_j\tau_j<\infty$，则端点步长 $|q_{j+1}-q_j|=\sqrt{2(1-e^{-\tau_j})}\to0$。紧性给出聚点 $q_*$。在有限字母表中，不固定 $q_*$ 的字母在该点的位移有正的最小值 $\delta$。当 $|q-q_*|<\delta/4$ 时，这些字母的位移大于 $\delta/2$。取足够晚的时刻，使其后所有步长都小于 $\delta/2$，再沿聚点子列进入该球。以后的字母只能固定 $q_*$，因而保持到它的距离，路径不会离球。该常距离又因 $q_*$ 仍是聚点而只能为零；下一步便违反严格守卫 $u<1$。若所有字母都固定 $q_*$，距离从一开始就恒定，同样矛盾。

所以每个有限实际时间区间只有有限次移动完成；初始边只走余段、端点等待或永久保持均不破坏延拓。对有限逆等距字母族应用同一证明，还排除已有双侧合法路径的向后累积，并不把 65 地址的反向选择核说成原核。此结论无须统一完成次数界、谱矩或有限期望完成强度。任意有限正 Borel 权重 $w(u)$ 与有限 $z$ 的合法行和仍有限且正，因为前述原生合法地址始终存在；它们因此定义全时的抽样路径，但不据此断言每种权重都有平稳概率。

对上述 $w=1$ 核，端点还几乎必然在每个开球中无穷次出现：对给定球选足够精细的有限算子词库，并为当前点选把它送往球心的目标算子；存在统一长度 $L$ 和重叠下界 $\delta>0$，使下 $L$ 步内入球的条件概率至少为 $(\delta^z/66)^L>0$。分块失败概率的几何界及可数开球基给出结论。每个指定有限合法词亦有正概率。

### 有理载体上的平稳概率障碍 {#ou-body-rational-epoch-obstruction}

65 地址的合法回返词不能代替单步逆地址。取 $q=j$、$p=Ej=(3j+4k)/5$，重叠为 $3/5$。若原生地址将 $p$ 送回 $j$，便有 $p\in Gj=H$。这里 $Gj=H$，因为左右 Hurwitz 乘法保持 $H$，而任意 $h\in H$ 都可由纯左 Hurwitz 乘法从 $j$ 达到；完整集合为八个轴向单位 $\{\pm1,\pm i,\pm j,\pm k\}$ 及十六个 $(\pm1\pm i\pm j\pm k)/2$。$p$ 不在此集合中，且 $Ep=(-7j+24k)/25\ne j$。因此任意有限严格正重叠权都给出正的前向概率和零的单步反向概率。66 地址的逆地址配对则保持重叠、守卫、时长及重数，未归一电导确实对称。这不证明所有扩充中字母数的全局最小性。

更强地，对两套字母表、任意有限 $z\ge0$ 及任意逐点有限严格正的 $w:(0,1)\to(0,\infty)$，有理球 $Q$ 上都不存在平稳历元概率，连非可逆的准备也不例外。置 $b_z(q,a)=\mathbf1_{\{0<u_a(q)<1\}}w(u_a(q))u_a(q)^z$、$D_z^w(q)=\sum_a b_z(q,a)$，并令 $C_z(q,p)=\sum_{a:aq=p}b_z(q,a)$、$P_z(q,p)=C_z(q,p)/D_z^w(q)$。守卫外权重定义为零，不对 $w$ 求值。有限地址及原生合法边使每个 $D_z^w$ 有限且严格正。

每个正交地址都是 $Q$ 的双射，并满足 $u_a(a^{-1}q)=u_a(q)$，故 $\sum_p C_z(p,q)=\sum_a b_z(a^{-1}q,a)=D_z^w(q)$。因此加权计数测度 $m_z(\{q\})=D_z^w(q)$ 不变；65 地址虽不对称，仍满足这条入出平衡。每个不可约分量恰为 $\Gamma q$。若种子在 $F$ 上，先由原生合法路径到 $jq\notin F$；否则直接取该种子。沿其互异的 $E^n$ 轨道，重叠为同一个 $v\in[3/5,1)$。不同性由 $\varphi/\pi$ 无理得到，而每点质量至少为 $w(v)v^z>0$。所以每个分量的 $m_z$ 总质量都无穷。

排除其他平稳概率需要以下完整论证。设可数不可约核 $P$ 有总质量无穷的不变测度 $0<m(x)<\infty$，并假设存在平稳概率 $\pi$。令 $f(x)=\pi(x)/m(x)$、$R(y,x)=m(x)P(x,y)/m(y)$。不变性使 $R$ 行和为一，且 $mR=m$、$Rf=f$。对严格凹函数 $\phi(t)=t/(1+t)$，有 $\sum_xm(x)\phi(f(x))\le1$。Jensen 不等式给 $R\phi(f)\le\phi(f)$；Tonelli 与 $mR=m$ 使两边积分相同且有限，因此每个状态都取等号。严格凹性及 $Rf(y)=f(y)$ 迫使每条 $P(x,y)>0$ 的边上 $f(x)=f(y)$，不可约性使 $f$ 为常数。非零常数无法在无穷质量的 $m$ 上归一化，零常数也不是概率，矛盾。将此论证用于每个分量即可；$Q$ 只有可数多个分量，任何概率都会给其中一个正质量，归一化限制亦将矛盾。

持久标记的相关准备不能解除此障碍。若 $(q,\lambda)$ 的联合历元概率平稳，标记不变使每个正质量标记上的条件律成为 $P_{\kappa\lambda}$ 的平稳概率，违背刚才的结论。这个结论涵盖完整可数标记律，无需任何谱矩。它针对保留状态与标记的历元过程；删去标记或只读取某个函数是另外的观测问题。

### 实球面的可逆准备与精确时长均值 {#ou-body-real-epoch-preparation}

正的构造改用实球面 Haar 概率 $m$、66 地址及 $w=1$。对有限 $z\ge0$，令 $Z_z=\int D_zdm$、$\pi_z=D_zm/Z_z$、$\nu_z(dq,a)=c_z(q,a)m(dq)/Z_z$。逆边 $(q,a)\mapsto(aq,a^{-1})$ 保持重叠、守卫、重数和 Haar 测度，因而保持 $\nu_z$，给出详细平衡；$4^{-z}\le D_z\le66$ 使 $\pi_z$ 全支撑。有理球 $Q$ 零测，准备已不同于原有理高度律。

在 $\mathbb C^2$ 坐标 $(\sqrt{1-t}e^{i\alpha},\sqrt t e^{i\beta})$ 下，Haar 体积元 $dt\,d\alpha\,d\beta/2$ 除以 $2\pi^2$，使 $t$ 均匀于 $[0,1]$。原生因子可共轭至同一实部 $1/2$ 半单位，故固定二平面、在垂直平面转 $2\pi/3$，重叠 $1-3t/2$ 的密度为 $2/3$。$E^{\pm1}$ 的重叠 $1-2t/5$ 在 $[r,1]$ 上密度为 $5/2$，$r=3/5$；固定圆及零重叠边界零测，仍被守卫排除。置 $b=\log(5/3)$、$t_z=z+1$、$A_z=128/3+5(1-r^{t_z})$，积分并微分得

$$
\begin{aligned}
Z_z&=\frac{128}{3}\int_0^1u^zdu+5\int_r^1u^zdu=\frac{A_z}{t_z},\\
R_z&=-\partial_zZ_z=\frac{A_z}{t_z^2}-\frac{5br^{t_z}}{t_z},\qquad M_z=\frac{R_z}{Z_z}=\frac1{t_z}-\frac{5br^{t_z}}{A_z}.
\end{aligned}
$$

每个 $u^z|\log u|^k$ 可积，许可微分并使全部屋顶矩有限；$R_z=\int\sum_a c_z\tau_a dm$ 是时长积分，$M_z$ 是历元平均屋顶。正积分给 $0<M_z<1/(z+1)$（含 $z=0$）；再微分得 $M'_z=-\operatorname{Var}_{\nu_z}(\tau)<0$，原生连续非常数屋顶保证严格性。以 $\ell$ 枚举[原完整 Poisson 律](appendix-h-native-reflection-and-elapsed-time.md#ou-native-persistent-posterior-detail)的带符号出现，保留重数，概率为 $p_\ell$，$\lambda_\ell=|\gamma_\ell|$、$z_\ell=\kappa\lambda_\ell$、固定 $\kappa>0$。经典 RH 的临界线身份由 [@thm-ou-ch03-imported-rh] 提供。一次抽取并保留 $\ell$ 后，$p_\ell\pi_{z_\ell}$ 平稳可逆、标记边际不变，状态与标记一般相关。

### 保留完整标记的平稳原始钟 {#ou-body-raw-clock-marked-suspension}

设带地址核详细平衡、屋顶正且均值 $M_z$ 有限，双向不爆炸。双侧平稳历元链律 $Q_z$ 按 $\tau_0/M_z$ 偏置整链，再均匀取当前年龄 $s\in[0,\tau_0)$，其余链按条件律延伸，边完成时接下一边。逐标记归一后的当前律为

$$
\Pr(dq,a,ds,\ell)=p_\ell\frac{c_{z_\ell}(q,a)m(dq)ds}{R_{z_\ell}},\qquad0\le s<\tau_a(q).
$$

悬挂测度 $Q_z(d\omega)ds/M_z$ 的年龄内部质量平移不变，屋顶流出与移位后的流入由 $Q_z$ 移位不变性抵消，故普通时间平稳。66 地址已逐词不爆炸；详细平衡使反向同核，故向后亦不爆炸，有限均值的偏置保持这些概率一事件。准备包含当前边和年龄，历元平稳不能代替它。合法边 $q\to p=aq$ 以 $\alpha=\arccos(q\cdot p)\in(0,\pi/2)$，在实际屋顶 $\tau=-\log(q\cdot p)$ 内恒角速走

$$
\gamma(q,p,s)=\frac{\sin((1-s/\tau)\alpha)q+\sin((s/\tau)\alpha)p}{\sin\alpha},\qquad0\le s\le\tau.
$$

弧端接合保证连续；逆地址与 $s\mapsto\tau-s$ 保持内部测度并逆转弧，年龄端点零测，详细平衡逆转双侧边序，故空间路径与标记联合律时间可逆。半开边保持源点的读法虽仍平稳，这里不对它断言空间时间可逆。每个标记积分为一，Tonelli 给出总概率一、原边际 $p$ 及混合不爆炸。有界观测的概率尾受其上确界乘尾质量控制，无需谱矩或截断模型；准备未恢复有理高度律。

若仅对整个历元混合作一次全局屋顶偏置，$\overline M=\sum p_\ell M_{z_\ell}\in(0,1]$，标记权改为 $p_\ell M_{z_\ell}/\overline M$。$M_z$ 严格递减使不同绝对高度受不同偏置，同高度内符号和重数比例不变。逐标记准备的完成强度由边界通量及 Tonelli 得 $\sum p_\ell/M_{z_\ell}$；仅在有限时，事件 Palm 标记律才可归一为正比于 $p_\ell/M_{z_\ell}$。

扩充的未计时包络与定时路径不同。沿用[原 64 地址闭守卫弦弧 $H_e$ 与注册](appendix-a-actual-body-transport.md#ou-boundary-native-literal-arc-pair)，令 $e=(g,L)$、$g\in\Gamma$、$L\in\mathcal A_{66}\cup\{\mathrm{id}\}$（65 地址亦可）。共种子两弧各取一相位，包络 $\mathcal B$ 是可数个五参数紧域的 Lipschitz 像之并；原分母下界 $1/\sqrt2$ 与覆盖论证使它在正则带乘积内六维零体积，固定种子时维数至多二。但先到第一端点再到第二端点已包含 $\widehat\rho(\Gamma q)^2$；端点稠密及注册连续满射给 $\overline{\mathcal B}=K^2$，固定种子亦然。故原闭零测支撑分离不移用，重叠零和一仍非指令。

包络未指定读取时刻。固定种子有有限非空合法首地址集，故首完成时长有正下界；$q=1$ 时新增被排除，原生合法重叠均为 $1/2$，下界为 $\log2$。有限词库不能任意压缩时长。可数 $\Gamma$ 在几乎每个法向的精确稳定子仅含恒等，近似算子不等于精确固定法向，$\mathbb Z[1/2,1/5]$ 障碍也保留。驻留或球面弧尚未交织实际 Levi-Civita 联络，亦未给出删标记 Markov 闭合或倾斜能量律。下文区分固定字母与变化字母的原始钟极限。

### 固定原时钟下的闭增量限制 {#ou-body-fixed-raw-clock-path-boundary}

`ARGUED` 在固定 65/66 地址 `MODEL` 内，固定 $H>0$。允许任意种子律及任意相关的完整持久 RH 标记、当前合法边和年龄准备，年龄可取 $[0,\tau)$ 任意值，屋顶端点按下一边读取；端点可零运动等待。比较针对全虚部 $d=3$ 实际体，不转移至选定 $d=2$ 纺锤。每边仍在原屋顶 $-\log u$ 内恒角速走最短有符号弧。模型序列可改变有限正增益、逐点有限严格正的 Borel 权重、准许的完整出现律及这些准备，无共同界；全部地址、符号、重数保留，每个高度有限，标记只抽一次，不截断、刷新、重置种子或另加空间连接线。

令 $V_T=\ker(T-I)$，对字面移动地址取并，不含保持用恒等。$E,E^{-1}$ 固定同圆，故两套字母共用 $\Sigma=\bigcup_T\widehat\rho(V_T\cap S^3)$。置 $d(x)=\operatorname{dist}(x,\Sigma)$、$B=5\sqrt{10}$、$m_{s,t}=\min_{r\in[s,t]}d(X_r)$。所有这些路径满足 $m_{s,t}|X_t-X_s|\le B(t-s)$，从而两时刻对落在闭集

$$
\mathcal R_h=\{(x,y):d(x)^2\le4Bh\ \text{或}\ d(x)|y-x|\le2Bh\}.
$$

**固定圆与弧内速度。** 原生作用固定二平面、在垂直平面转 $2\pi/3$，位移因子为 $\sqrt3$；$E^{\pm1}$ 固定 $\operatorname{span}\{1,i\}$，位移因子为 $2/\sqrt5$。故统一下界 $\sigma_*=2/\sqrt5$，未把稠密 $\Gamma$ 轨道当作有限集。注册为 $\widehat\rho(a+b)=((1+|b|-|a|)/2,ab/(1+|a|+|b|))$。球面点距为 $e$ 时，首分量差至多 $e/\sqrt2$；向量分子差至多 $\sqrt2e$、模至多 $1/2$，分母至少一、差至多 $\sqrt2e$，故向量分量差至多 $3e/\sqrt2$，给出全局 Lipschitz 常数 $L_R=\sqrt5$，含反足代表与两尖端。

有限个圆的 Lipschitz 像使 $\Sigma$ 紧且零测：正则三维带的有限光滑图局部双 Lipschitz、体积密度有界，以 $O(\varepsilon^{-1})$ 个半径 $O(\varepsilon)$ 球覆盖圆像，三维体积为 $O(\varepsilon^2)$。因此 $\Sigma$ 为真子集；两尖端因 $1,i$ 在 $E$ 固定圆上而已包含。

合法边记 $\alpha=\arccos(q\cdot Tq)$、$\tau=-\log\cos\alpha$、$q=q_\parallel+n\in V_T\oplus V_T^\perp$。弧相位 $r$ 的点 $y=A_rq+B_rTq$ 有非负系数，且 $A_r+B_r=\cos((r-1/2)\alpha)/\cos(\alpha/2)\ge1$，故 $|P_{V_T}y|\ge|q_\parallel|$。结合 $\sigma_T|n|=|Tq-q|=2\sin(\alpha/2)\le\alpha$，得 $\operatorname{dist}(y,V_T\cap S^3)^2=2(1-|P_{V_T}y|)\le2|n|^2$，从而 $d(\widehat\rho y)\le5\alpha/\sqrt2$。

又 $\tau=\int_0^\alpha\tan v\,dv\ge\alpha^2/2$，注册速度至多 $2L_R/\alpha$。当前点距 $\Sigma$ 至少 $\delta>0$ 时，速度至多 $B/\delta$，该整边时长至少 $\delta^2/25$。这是整边界，非余时界：均匀年龄下余时小于 $\varepsilon<\tau$ 的概率为 $\varepsilon/\tau$，余段保留原速度。逐词不爆炸使有限时段仅有有限接合，逐段积分速度即得乘积界；等待贡献零，$m_{s,t}=0$ 时自动成立。整边界也排除远离 $\Sigma$ 的累积，含首尾余段、尖端、相关截取与完整标记混合，无需有限完成强度。$u=1$ 仍排除；$u\downarrow0$ 时速度趋零，负重叠仍不放行。

**闭限制与目标见证。** 若 $d=d(X_s)>0$，首次离起点 $d/2$ 前速度至多 $2B/d$，故首次到达至少耗时 $d^2/(4B)$。于是 $d^2>4Bh$ 时位移至多 $2Bh/d$，其余落在 $\mathcal R_h$ 第一支。定义 $\mathcal P_H=\{X:(X_s,X_t)\in\mathcal R_{t-s},\ \forall s<t\}$。两支均闭、时刻求值连续，故它在一致拓扑中为闭逆像之交；这些路径律给它概率一，Portmanteau 将此性质传至弱极限，不预断紧性或极限存在。这里使用共同闭限制，并非有限变差或稠密零测包络的闭包。限制依赖固定有限字母的正横向因子与原恒速屋顶；多读相位仍不重计屋顶。

固定[三维法线时间目标及其完整密度证明](appendix-a-actual-body-transport.md#ou-boundary-native-literal-arc-pair)：$M=[-L,L]\times S^2$，$0<L<\pi/(4\sqrt2)$，$g=du^2+f^2g_S$，$f=(\sqrt2\cos(\sqrt2u)-1)/2$，$a=2+(2f+1)^2/f^2$，嵌入 $X=(J(u),f(u)v)$、$J=(1+\sqrt2\sin(\sqrt2u))/2$。生成元为 $a^{-1}\Delta_g$，两截面取 Neumann 条件。所引证明以 $\widetilde g=ag$ 化为光滑漂移 Laplacian，并核对紧致、完备、光滑边界与正系数，得到任意初律在正时的体积密度，故正时在内部且避开 $\Sigma$，无需热核严格正。

从内部 $x=(u_0,v_0)\notin\Sigma$ 出发并停在小邻域。用局部为 $u,u^2$、截面附近常值的光滑 Neumann 测试，鞅乘积恒等式给出 $du_r=2f'(u_r)/(a(u_r)f(u_r))dr+\sqrt{2/a(u_r)}d\beta_r$。置 $c(u)=\cos(\sqrt2u)\sqrt{2/a(u)}>0$，则 $[J(u_h)-J(u_0)]/\sqrt h\Rightarrow N(0,c(u_0)^2)$。具体地，局部系数光滑延拓为有界且导数有界，Itô 公式给出 $O(h)$ 漂移、$\mathbb E|u_r-u_0|^2=O(r)$；Itô 等距使 $\int_0^h[c(u_r)-c(u_0)]d\beta_r$ 的二阶矩为 $O(h^2)$，退出概率由连续性趋零。正方差高斯在零处无原子，且 $|X_h-x|\ge|J(u_h)-J(u_0)|$，故 $d(x)|X_h-x|/h\to\infty$ 依概率成立。

写 $r_+=\max(r,0)$，取有界连续测试 $\Psi_h(x,y)=\min\{1,(d(x)^2-4Bh)_+/h,(d(x)|y-x|-2Bh)_+/h\}$。其零集恰为 $\mathcal R_h$，每个模型及固定两时刻弱极限的期望均为零；目标从上述 $x$ 出发，两比值依概率趋无穷，期望趋一。在固定 $s>0$ 条件于 $X_s$，正时密度与有界收敛给出任意初律（含奇异和边界准备）的 $\mathbb E_\eta\Psi_h(X_s,X_{s+h})\to1$、$\Pr_\eta((X_s,X_{s+h})\in\mathcal R_h)\to0$。不对集中于 $\Sigma$ 的时间零准备断言此极限。

给定目标及 $s\in(0,H)$，选小 $h>0$ 使目标期望大于 $1/2$，再对模型序列固定此 $h$，即排除两时刻律及一致路径收敛。取 $s=H/2$、$h_j\downarrow0$，目标的 $\mathcal P_H$ 概率被各 $\mathcal R_{h_j}$ 概率控制，故为零，覆盖所有目标初律。

### 保留原生地址的缩小旋子与原始钟极限 {#ou-body-retained-native-raw-limit}

`MODEL` 每个有限阶段使用实的有符号 $S^3$、$w=1$ 和下述逐标记准备。有理 $0<\epsilon<1$，置 $\delta=2\arctan\epsilon$、$c=\cos\delta=(1-\epsilon^2)/(1+\epsilon^2)$、$b=-\log c$。完整字面多重集 $\mathcal A_{70,\epsilon}$ 含八个实部 $1/2$ 三爻半单位的全部 64 对 $q\mapsto Aq\bar B_0$，再各加一次

$$
q\mapsto h_{j,\pm}q,\qquad h_{j,\pm}=\frac{1-\epsilon^2\pm2\epsilon e_j}{1+\epsilon^2}=\exp(\pm\delta e_j),\quad j=i,j,k.
$$

新增地址的重叠恒为 $c\in(0,1)$，短弧长为 $\delta$，屋顶为 $b$。每个原生符号、地址和重数保留，不含另一模型的 $E^{\pm1}$。对有限 $z\ge0$，完整核仍为 $c_z(q,a)=\mathbf1_{\{0<u_a(q)<1\}}u_a(q)^z$、$u_a=q\cdot aq$、$D_z=\sum_{\mathcal A_{70,\epsilon}}c_z$、$K_z=c_z/D_z$。每条合法边在原屋顶 $-\log u_a$ 内恒角速走前述最短有符号弧，含当前余段；无等待、重置或重抽标记。

`ARGUED` 固定任意 $0<T<\infty$。取 $z=\lambda\epsilon^{-3/2}$ 时，每个固定有限 $\lambda>0$ 的平稳路径在 $C([0,T],S^3)$ 的一致度量下趋于 Haar 平稳、生成元为 $\Delta_{\rm round}/3$ 的 Brownian 运动 $B$；完整持久出现律的联合极限为 $p\otimes\operatorname{Law}(B)$。

另预先固定有限 $\Lambda_*>0$，不在原绝对高度支撑内，且两侧原出现概率均为正。正、离散、无界支撑中可取两个不同高度，再于其间避开可数支撑，便有这种阈值；指定数值仍须核对夹持条件。`MODEL` 改取 $\kappa_\epsilon=\log(1/\epsilon)/(\Lambda_*\epsilon^2)$、$z=\lambda\kappa_\epsilon$。`ARGUED` 对每个固定有限标记，平稳一致路径极限在 $0<\lambda<\Lambda_*$ 时为 $B$，在 $\lambda>\Lambda_*$ 时为常路径 $s\mapsto Q$，其中 $Q\sim\mu_F=64^{-1}\sum_{a\ \mathrm{native}}\sigma_{F_a}$、$F_a=\ker(a-I)\cap S^3$，$\sigma_{F_a}$ 为归一化圆弧长。求和保留字面重复；等号、任意种子和变化标记不在陈述内。记这两个路径律为 $\mathcal L_\lambda$。相位替换的范围在下面统一处理。

**几何、归一化与准备。** 置 $s=(1+i+j+k)/2$。直接乘法给出 $s^3=-1$，且 $s$ 的共轭循环 $i,j,k$，故三个互异陪集 $H=Q_8\cup Q_8s\cup Q_8s^2$ 构成 24 元 Hurwitz 群，元素恰为八个轴向单位与十六个带符号半单位。原生词均在 $G=(H\times H)/\{\pm(1,1)\}$ 内，有符号轨道至多 288 点。因 $A,B_0$ 实部同为 $1/2$，取 $A=dB_0\bar d$ 并换元 $q=dy$，原生作用共轭为 $y\mapsto B_0y\bar B_0$：固定二平面 $V_a$，在其垂直平面转 $2\pi/3$。因此 $x_a=|P_{V_a^\perp}q|^2$ 给出 $u_a=1-3x_a/2$。

[实球面投影积分](#ou-body-real-epoch-preparation)使 $x_a$ 在 Haar 律 $m$ 下均匀于 $[0,1]$，两个平面方向独立均匀。故每个原生重叠密度为 $2/3$，固定圆与零重叠边界零测，但指令仍排除它们。置 $C_0=128/3$、$t_z=z+1$、$S=6c^z$、$N(q)=\sum_{a\ \mathrm{native}}c_z(q,a)$。直接对全部 70 地址积分得

$$
H_k:=\int\sum_a c_z\tau_a^k\,dm=Sb^k+\frac{C_0k!}{t_z^{k+1}}.
$$

此式对每个整数 $k\ge0$ 成立，特别地 $Z=H_0=S+C_0/t_z$、$R=H_1=Sb+C_0/t_z^2$、$M=R/Z\in(0,\infty)$；历元和时间偏置当前整边的屋顶矩分别为 $H_k/Z,H_{k+1}/R$。$S\le D_z=N+S\le70$。原生逆地址为 $(\bar A,\bar B_0)$，新增逆地址交换正负号；$u_{a^{-1}}(aq)=u_a(q)$ 保持守卫、屋顶、字面重数和 Haar 测度。逆边变换保持 $\nu_z=c_zm/Z$，故 $\pi_z=D_zm/Z$ 全支撑并满足详细平衡，有理球质量为零。

不爆炸甚至逐词成立：无穷多个新增地址贡献无穷多个固定正屋顶 $b$；只有有限个新增地址时，余下原生尾留在一个有限 $G$ 轨道，其有限合法边的正屋顶有正最小值。逆闭字母族给出反向结论。由[平稳悬挂的完整证明](#ou-body-raw-clock-marked-suspension)，双侧平稳历元链按 $\tau_0/M$ 偏置，再均匀取年龄，恰得 $c_zm\,ds/R$；它普通时间平稳、空间时间可逆、双向不爆炸。偏置使用实际时长，未恢复有理高度准备。

记 $R_N=C_0/t_z^2$、$R_A=Sb$。当前边属原生的概率为 $R_N/R$。条件于新增边，源恰为 Haar，六符号及 $[0,b)$ 年龄各自独立均匀。条件于原生边，每个字面地址等概率 $1/64$，$\tau_0$ 有密度 $t_z^2\tau e^{-t_z\tau}$，两个平面方向仍独立均匀。因此 $\mathbb E\tau_0\le b+2/t_z\to0$，对上述两种增益的每个固定标记成立。

还将使用精确的屋顶边界通量：对非负边奖励 $F$，$\mathbb E\sum_{t_n\in(0,T]}F(q_n,a_n)=(T/R)\int\sum_a c_zF\,dm$。对一个屋顶基本域积分，将每项移到其起始屋顶，平移后的屋顶区间分割实时间轴；Tonelli 给出 $T\mathbb E_{Q_z}F/M$。相邻边奖励同样成立，不要求遍历性；每个固定阶段 $Z/R<\infty$。

**共同的六地址参照极限。** 纯六地址过程只用于比较，有限 70 地址核没有删边。每步仍用时 $b$、沿 $\exp(\pm s\delta e_j/b)q$ 运动。Haar 源和均匀年龄给出平稳参照 $Y_\epsilon$。定义 $X_j(q)=e_jq$，它们是左乘流生成的右不变正交单位场，$\nabla_{X_j}X_j=0$，故 $\sum_jX_j^2=\Delta_{\rm round}$。对光滑 $F$ 的对称 Taylor 展开一致给出

$$
\frac{(P_\epsilon-I)F}{b}=\frac{\delta^2}{6b}\sum_jX_j^2F+O_F(\delta^4/b)\longrightarrow\frac13\Delta_{\rm round}F.
$$

端点链嵌入 $\mathbb R^4$ 后，单步条件漂移为 $(c-1)q$，中心协方差为 $(\sin^2\delta/3)(I-qq^T)$，位移至多 $\delta$。$1-c=O(b)$、$\delta^2=O(b)$ 使漂移率与鞅括号率有共同界。对有界停时的长度 $h$ 增量，移到下一网格端点至多多出两步；可选抽样与漂移平方界给出二阶矩 $C_T[h+b+(h+b)^2]$。Aldous 准则给出阶梯路径紧性，最大跳趋零使极限连续。弧插值距阶梯路径至多 $\delta$，故在一致连续路径拓扑下紧；首条余边只将网格原点移至多 $b$。

光滑测试的离散鞅恒等式首尾余段误差为 $O_F(\delta+b)$；生成元一致收敛将补偿和送到 $\int_0^s\Delta_{\rm round}F(Y_r)dr/3$，紧球上的有界性许可鞅恒等式通过极限。极限由 Itô 方程 $dB=\sqrt{2/3}\sum_j e_jB\,dW_j-B\,ds$ 唯一确定：线性系数给出唯一性，Itô 公式保持 $|B|=1$。这里 $(c-1)/b\to-1$、$\sin^2\delta/(3b)\to2/3$，故生成元确为 $\Delta_{\rm round}/3$。每个部分左乘保持 Haar，参照极限因此 Haar 平稳，当前余段已包含。

**较低增益的累计控制。** 取 $z=\lambda\epsilon^{-3/2}$。原生长度积分 $L_N=C_0\int_0^1u^z\arccos u\,du\le C_0\sqrt{\pi/2}\,t_z^{-3/2}$，因为 $\tau=-\log\cos\alpha\ge\alpha^2/2$，再代入 $v=-\log u$。含首尾余段的原生累计长度和占钟满足 $\mathbb EV_N(T)=TL_N/R$、$\mathbb EB_N(T)=TR_N/R$，由平稳悬挂中对速度 $\alpha/\tau$ 和类型指示积分得到。全部几何长度积分为 $S\delta+L_N$，除以 $Z,R$ 分别给历元均长与单位原时均长。此时 $c^z\to1$、$R\sim12\epsilon^2$，两期望分别为 $O_\lambda(T\epsilon^{1/4})$、$O_\lambda(T\epsilon)$，初始原生概率为 $O_\lambda(\epsilon)$；原生开始强度却为 $C_0/(t_zR)\sim C_0\epsilon^{-1/2}/(12\lambda)$。

条件于当前新增边，用同一初始源、符号、年龄及后续新增符号构造 $Y_\epsilon$；条件新增时六选一恒均匀，每步新增概率至少为 $S/70>0$，故抽出的符号序列独立均匀且每个都会被用到。令比较钟 $A(s)=s-B_N(s)$。新增边上共同左乘等距，原生边上比较路径冻结，按有限接合归纳得 $\sup_{s\le T}d(X_\epsilon(s),Y_\epsilon(A(s)))\le V_N(T)$、$\|A-\mathrm{id}\|_\infty\le B_N(T)$。坏初始事件上补独立参照。误差及坏事件概率趋零，参照的连续紧性控制时间误差，无须独立性；实际过程始终在原始时间读取。这证明第一种增益的全路径结论，以下不把其累计界移用到对数尺度。

**对数尺度与固定圆极性。** 置 $L=\log(1/\epsilon)$、$r=\lambda/\Lambda_*$，则 $z=rL/\epsilon^2$、$b=2\epsilon^2+O(\epsilon^6)$、$c^z=\epsilon^{2r}(1+o(1))$。精确积分给出 $R_N/R_A\sim C_0\epsilon^{2-2r}/(12r^2L^2)$，所以 $r<1$ 时新增占钟趋一，$r>1$ 时原生占钟趋一。历元比 $Z_N/Z_A\sim C_0\epsilon^{2-2r}/(6rL)$，其中 $Z_N=C_0/t_z,Z_A=S$，不能代替时间比。

对一个固定圆，$x=|P_{V^\perp}q|^2$ 满足 $\Delta x=4-8x$、$|\nabla x|^2=4x(1-x)$，故 $(\Delta/3)(-\log x)=4/3$。将 $B$ 停在 $x\le\eta^2$ 的首次到达，局部化 Itô 公式和非负性给出概率上界 $[-\log x(q)+4T/3]/\log(\eta^{-2})$，初点在管内时该界亦至少为一。Haar 初态下 $\mathbb E[-\log x]=1$。令 $\eta\downarrow0$，每个离圆初态均不击中该圆，有限并 $F=\bigcup_aF_a$ 亦为极集。这是击中估计，非零体积推论；它本身不控制增长时窗。

**高支的切换通量与整路径冻结。** 设 $I=\int NS/(N+S)\,dm$。在平稳历元顶点 $q$，逆边详细平衡使入边类型概率为 $N/(N+S),S/(N+S)$；给定顶点，过去与未来的地址独立。乘历元密度 $(N+S)m/Z$，每个方向的类型切换概率都为 $I/Z$。屋顶边界通量除以 $M$，故真实时间的原生至新增通量精确为 $J=I/R=(S/R)\int N/(N+S)\,dm$，反向同值，总切换通量为 $2J$。

当 $S<1$ 时，$NS/(N+S)\le\sum_a\min(c_z(q,a),S)$。在 $w=S^{1/z}$ 分开原生积分，$\int_0^1\min(u^z,S)du=S[w/t_z+1-w]\le S[1/t_z+\log(1/S)/z]$。于是 $J\le(C_0S/R)[1/t_z+\log(1/S)/z]\le S(t_z+t_z^2b)=O_r(\epsilon^{2r-2}L^2)\to0$（$r>1$），其中用到 $R\ge C_0/t_z^2$、$\log(1/S)=zb-\log6$。平稳性使 $[0,T]$ 内原生至新增切换数的均值为 $TJ$。任何新增弧被走过，要么当前边已新增，要么其前有一次此方向切换；故概率至多 $R_A/R+TJ\to0$。这控制新增突发的入口；总新增开始强度 $S/R$ 本身可以发散。

还须排除宏观原生弧。固定 $0<\eta<\pi/2$，令 $v=\cos\eta$、$d_\eta=-\log v$。长度大于 $\eta$ 的当前原生弧概率至多 $v^{t_z}(1+t_zd_\eta)$，在 $(0,T]$ 内开始的条数均值至多 $Tt_zv^{t_z}$。分别积分 $(C_0/R)\int_0^v u^z(-\log u)du$ 与 $(TC_0/R)\int_0^v u^zdu$，再用 $R\ge C_0/t_z^2$ 即得，两界指数趋零，含初始余段。

除概率至多 $R_A/R+TJ+v^{t_z}[1+t_z(d_\eta+T)]$ 的事件外，全程只走长度至多 $\eta$ 的原生弧。端点都在同一个至多 288 点的 $Gq$ 轨道；短边图的连通分量内，删去顶点路径的回圈后至多留 287 边，球面直径至多 $287\eta$。每个弧内部及当前初点各再耗至多 $\eta$，故 $\sup_{s\le T}d(X_s,X_0)\le289\eta$。这不需要轨道点的统一间距，覆盖稳定子、重合点、交圆及任意多次短边完成，也不要求正逆交替。

先固定所需误差并选小 $\eta$，再令 $\epsilon\to0$，即得整路径振荡依概率趋零。条件原生当前边的 $\tau_0\sim\mathrm{Gamma}(2,t_z)$ 使 $x_a=2(1-e^{-\tau_0})/3\to0$；固定圆方向仍均匀。任意弧相位距源至多 $\arccos(e^{-\tau_0})\le\sqrt{2\tau_0}$，故 $X_0\Rightarrow\mu_F$。常路径嵌入连续，结合振荡界证明高支的一致路径极限，字面重复权重始终为 $1/64$。

**相位、完整标记与信息边界。** 保持同一屋顶偏置整链，将均匀年龄换成任意可测当前年龄，甚至允许依赖整条链。两路径只是大小至多 $\tau_0$ 的时间平移，而 $\mathbb E\tau_0\le b+2/t_z\to0$。由平稳性，规范路径在 $[-1,T+1]$ 也连续紧；其连续模使这些随机平移依概率消失。因此两支及较低增益均保留极限，未把非均匀年龄说成有限阶段平稳。

以 $\ell$ 枚举原完整带符号、计重数的出现，$\lambda_\ell=|\gamma_\ell|\in(0,\infty)$。每个时间律先以自己的 $R_{\epsilon,\lambda_\ell}$ 归一，再以原 $p_\ell$ 混合，一条路径只抽一次标记。标记边际精确为 $p$，双向不爆炸按可数混合传递。对有界连续联合测试，先在有限出现集 $E$ 应用逐标记极限；两端尾项差至多 $2\|F\|_\infty\sum_{\ell\notin E}p_\ell$，再令 $E$ 穷尽出现。有限集上的路径紧性与同一概率尾界也给出联合紧性。这不用谱矩、移动标记或截断实际模型，得到完整联合极限 $\sum_\ell p_\ell\delta_\ell\otimes\mathcal L_{\lambda_\ell}$，其中两支 $\mathcal L_\lambda$ 如前述。

因 $m(F)=0$、$\mu_F(F)=1$，低高支已由初始支撑几乎必然识别。同支内整个条件路径律与具体高度、符号及重数无关，观测路径后的出现后验是该支上重新归一的原 $p_\ell$。较低增益时则两支都为同一 Brownian 律，恢复前述乘积极限。对整个历元混合只作一次全局屋顶偏置会改成正比于 $p_\ell M_\ell$ 的标记权，属于另一合同；这里不要求 $\sum p_\ell/M_\ell<\infty$。二支差异不识别完整高度，也不产生加性能量 $\kappa\lambda$；例如低支 $\Delta_{\rm round}q=-3q$，坐标模态能量仍为一。

**共同当前准备与全路径结论。** 以下仍取对数增益，改变的只有初始准备。对每个固定标记，先把上述整链平稳悬挂单独归一，再条件于当前地址属于六个新增字母。该事件概率为 $Sb/R$；用它除 $c_zm\,ds/R$，恰得相互独立的 Haar 源 $q_0$、均匀六符号及均匀年龄 $s_0\in[0,b)$。偏置与条件只涉及当前边，故越过其端点后仍用原完整 $K_z$。过去及整条条件链可以依标记而异；这个准备一般不再是 70 地址过程的平稳律。各标记完成这一步之后才按原 $p_\ell$ 混合，标记边际不变。

`ARGUED` 对每个固定有限 $0<\lambda\ne\Lambda_*$ 和每个有限 $T$，共同准备的完整路径在 $C([0,T],S^3)$ 一致拓扑中趋于上述 Haar 平稳 Brownian 运动；全部原出现的联合极限为 $p\otimes\operatorname{Law}(B)$。下面给出更强的标记依赖 TV 消失估计，并量化高标记接近平稳空间律的原始时间下界。

**有限步对数障碍。** 取 $\eta=\epsilon^{1/4}$，先固定一个原生平面 $V$，记 $x=|P_{V^\perp}q|^2$、$f_V=-\log x$。上面的球面计算给 $\Delta f_V=4$、$f_V\ge0$、$\int f_Vdm=1$。当 $x(q)>\eta^2$ 且 $\epsilon\le1/4096$ 时，$\delta\le\eta/2$，每段 $\exp(te_j)q$、$|t|\le\delta$ 的横向模至少为 $\eta/2$，因为投影压缩距离而位移至多 $|t|$。一步首次进入管内的端点仍有 $x\ge\eta^2/4$，这也控制向内越界。

为核对离散漂移，沿此段置 $v=P_{V^\perp}\exp(te_j)q$、$w=|v|^2$、$\rho=|v|$。各阶 $v$ 导数的模至多一，故 $|w'|\le2\rho,|w''|\le4,|w'''|\le8,|w''''|\le16$，且

$$
(-\log w)''''=\frac{6(w')^4}{w^4}-\frac{12(w')^2w''}{w^3}
+\frac{3(w'')^2+4w'w'''}{w^2}-\frac{w''''}{w}.
$$

其绝对值至多 $416\rho^{-4}\le6656\eta^{-4}$。正负 Taylor 展开配对并平均三轴，给纯新增端点算子 $(P_\epsilon-I)f_V\le2\delta^2/3+(6656/24)\delta^4\eta^{-4}\le2b$（$x>\eta^2$）。最后一步由 $b\ge\delta^2/2$、$\delta\le2\epsilon$ 得到：主项除以 $b$ 至多 $4/3$，余项至多 $(6656/3)\epsilon\le2/3$。全程使用原步长与原屋顶。

从当前余边的终点开始，令 $Q_n$ 为 Haar 起始、以后符号独立均匀的纯新增端点链；该终点也为 Haar，并独立于以后符号。置 $\sigma_V=\inf\{n:x(Q_n)\le\eta^2\}$。初始已入管事件对停止势期望的贡献至多 $\int f_Vdm=1$；若以后首次进入，前述越界界使停止势有限且至多 $\log(4\eta^{-2})$。每个端点都是 Haar，精确击中圆的概率零。对有限 $n$ 求和停止前的条件漂移，得到 $\mathbb Ef_V(Q_{n\wedge\sigma_V})\le1+2bn$。命中时势至少为 $\log(\eta^{-2})$，故对全部字面平面（包括重合和相交）作并集界得

$$
\Pr\{\min_{0\le k\le n,a}x_a(Q_k)\le\eta^2\}
\le\frac{64(1+2bn)}{\log(\eta^{-2})}.
$$

新增弧距源至多 $\delta<\eta/2$，所以弧内部进入横向半径 $\eta/2$ 管必使一个源端点进入半径 $\eta$ 管；首条余边的源和终点也有此控制。这里没有用连续极限代替有限步到达估计。

**保留完整未来核的耦合。** 令 $Y_\epsilon$ 与实际路径 $X_\epsilon$ 共用当前源、符号和年龄，之后使用独立均匀六符号。给定全部符号及年龄，任一确定时刻的 $Y_\epsilon(t)$ 都是独立 Haar 源的固定左乘，故其空间律精确为 $m$。在每个匹配的未来源，按真实概率 $N/(N+S)$ 决定是否选原生；选新增时共用 $Y$ 的下一符号。首次原生选择前，两条连续路径、速度与原始钟完全相同，包括初始余边。失败后仍按完整核延伸 $X$。

原始时窗 $[0,H]$ 在首次失败前至多涉及 $n_H=\lceil H/b\rceil+2$ 个未来源，且 $bn_H\le H+3b$；不对失败后的原生完成次数设界。所有源避开上述管时，$N\le64e^{-3z\eta^2/2}$，故首次原生选择概率的并集界给出

$$
\begin{aligned}
\Pr\{X_\epsilon\ne Y_\epsilon\text{ 于 }[0,H]\}&\le\min(1,D_\epsilon(r,H)),\\
D_\epsilon(r,H)&=\frac{64(1+2bn_H)}{\log(\eta^{-2})}
+\frac{64n_H}{S}e^{-3z\eta^2/2}.
\end{aligned}
$$

第一项用于无条件纯端点链的管到达，第二项只在匹配且避管的真实决策点使用，不把成功事件下的参照误说成 Haar。初始余段被精确耦合；其时长至多 $b$、位移至多 $\delta$，无新时长或重置。固定 $r>0,T<\infty$ 时，$\log(\eta^{-2})=L/2$、$S=6\epsilon^{2r}(1+o(1))$、$z\eta^2=rL\epsilon^{-3/2}$，故 $D_\epsilon(r,T)\to0$。与纯新增完整路径紧性、鞅问题唯一性和余边控制结合，便得共同准备的逐标记全路径极限。平稳低支的当前原生概率 $R_N/R\to0$，去掉这个坏初始事件即得同一极限；没有条件化耦合成功后的参照律。

采用 $\operatorname{TV}(\mu,\nu)=\sup_A|\mu(A)-\nu(A)|$，令 $P_\epsilon$ 为出现与路径的联合律、$P_\epsilon^X$ 为实际路径边际。取 $e_{\epsilon,\ell}(T)=\min(1,D_\epsilon(\lambda_\ell/\Lambda_*,T))$。逐标记的耦合都以同一个有限阶段参照路径律 $Q_\epsilon=\operatorname{Law}(Y_\epsilon)$ 为目标，因此联合律与 $p\otimes Q_\epsilon$ 的 TV 距离至多 $a_\epsilon=\sum p_\ell e_{\epsilon,\ell}$，实际路径边际与 $Q_\epsilon$ 的距离也至多 $a_\epsilon$。三角不等式给出 $\operatorname{TV}(P_\epsilon,p\otimes P_\epsilon^X)\le2a_\epsilon\to0$。对任意有限出现集 $E$，$a_\epsilon\le\sum_{\ell\in E}p_\ell e_{\epsilon,\ell}+\sum_{\ell\notin E}p_\ell$；先取极限再穷尽 $E$ 得零，同一尾界与纯路径弱极限给出完整乘积极限。没有改变模型、谱矩或对变化无界标记的一致估计。可数出现空间的条件概率还给出 $\operatorname{TV}(P_\epsilon,p\otimes P_\epsilon^X)=\mathbb E\operatorname{TV}(\Pr(\ell\in\cdot\mid X_\epsilon),p)$，故任意有界路径决策优势消失；这不声称分段光滑路径向 Brownian 路径的 TV 收敛或无限 Shannon 信息收敛。

**实际弧点与对数时间代价。** 记共同准备的实际弧点律为 $\rho_{\epsilon,\lambda,t}$，完整未条件化平稳悬挂的弧点律为 $\nu_{\epsilon,\lambda}^{\rm stat}$。置 $U_\eta=\{q:\min_a x_a(q)\le\eta^2\}$。Haar 投影积分给 $m(U_\eta)\le64\eta^2$。未条件化平稳律的新增概率为 $\alpha_\epsilon=Sb/R$；条件原生时，前述 Gamma 密度给 $\mathbb Ex_a(q)\le(2/3)\mathbb E\tau_0=4/(3t_z)$。实际弧点 $y=A_vq+B_vaq$ 的非负插值系数满足 $A_v+B_v\ge1$，且 $a$ 固定 $V_a$，故 $|P_{V_a}y|\ge|P_{V_a}q|$，从而 $x_a(y)\le x_a(q)$，对每个相位都成立。因此

$$
\nu_{\epsilon,\lambda}^{\rm stat}(U_\eta^c)
\le\alpha_\epsilon+\frac4{3t_z\eta^2},\qquad
\alpha_\epsilon=O_r(\epsilon^{2r-2}L^2)\longrightarrow0\quad(r>1).
$$

取 $c_*=1/4096$、$H=c_*L$。一个覆盖整个时窗的耦合和精确 Haar 边际使每个 $0\le t\le H$ 都有 $\rho_t(U_\eta)\le64\eta^2+D_\epsilon(r,H)$。又 $bn_H\le H+3b$，故

$$
\begin{aligned}
\operatorname{TV}(\rho_t,\nu^{\rm stat})
&\ge1-256c_*-E_\epsilon(r),\\
E_\epsilon(r)&=\alpha_\epsilon+\frac4{3t_z\eta^2}+64\eta^2
+\frac{128}{L}+\frac{768b}{L}+\frac{64n_H}{S}e^{-3z\eta^2/2}\longrightarrow0.
\end{aligned}
$$

最后一个极限对每个固定 $r>1$ 成立：$t_z\eta^2\sim rL\epsilon^{-3/2}$，指数项压过其多项式和对数前因子。选 $\epsilon_0(r)\le1/4096$，使其下所有 $\epsilon$ 都有 $E_\epsilon(r)\le3/16$，便由 $256c_*=1/16$ 得到同时对所有时刻的 $3/4$ 界；有理限制不改变证明。此为充分截点的完整存在界，甚至有 $\liminf_{\epsilon\to0}\inf_{0\le t\le c_*L}\operatorname{TV}\ge15/16$。它控制实际离散步、向内越界、选择偏置和初始余边，所比较的也是当前弧点。

**实际注册及可测增量。** 始终使用 $\widehat\rho(a+b)=((1+|b|-|a|)/2,ab/(1+|a|+|b|))$，其全局 Lipschitz 常数可取 $L_R=\sqrt5$。它在一致连续路径空间上连续，故平稳两支分别注册为 $\widehat\rho(B)$ 与初律 $\widehat\rho_*\mu_F$ 的常路径；共同准备则给 $p\otimes\operatorname{Law}(\widehat\rho(B))$，固定时窗的依赖 TV 上界也由收缩传递。令 $\Sigma_F=\widehat\rho(F)$。正则纤维恰为反足对：首坐标给 $|b|-|a|$，结合 $a^2+|b|^2=1$ 唯一恢复两模，非零 $ab$ 再恢复反足对。两尖端的完整纤维分别为 $b=0$ 的两点与 $a=0$ 的整个 $S^2$。$F$ 对反足不变，故 $\widehat\rho^{-1}(\Sigma_F)\subset F\cup\{a=0\}\cup\{b=0\}$，Haar 零测。平稳低初律给 $\Sigma_F$ 零质量，高初律给满质量，连续体观测 $\operatorname{dist}(x,\Sigma_F)^2/(1+\operatorname{dist}(x,\Sigma_F)^2)$ 的低期望正、高期望零。

注册 TV 下界需要自己的事件。定义紧体像 $K$ 中的闭集 $B_\eta=\{x:\operatorname{dist}(x,\Sigma_F)\le\sqrt2L_R\eta\}$。因 $\operatorname{dist}(q,F_a)^2=2(1-\sqrt{1-x_a(q)})\le2x_a(q)$，有 $\widehat\rho(U_\eta)\subset B_\eta$。记 $h(\eta)=m(\widehat\rho^{-1}(B_\eta))$，闭集递减到上述零测饱和原像，概率的从上连续性给 $h(\eta)\to0$，包括两个奇异纤维。于是同一原始时窗内每个时刻都满足

$$
\operatorname{TV}(\widehat\rho_*\rho_t,\widehat\rho_*\nu^{\rm stat})
\ge1-\alpha_\epsilon-\frac4{3t_z\eta^2}-h(\eta)-D_\epsilon(r,c_*L).
$$

其下极限仍至少为 $15/16$。再缩小截点，使 $D_\epsilon\le1/4$、$\alpha_\epsilon+4/(3t_z\eta^2)\le1/8$、$h(\eta)\le1/8$，即得所有时刻的注册下界 $1/2$。该截点只另依固定注册与字母几何；下界不是将数据处理不等式倒用。

尖端折叠可精确计数。写 $A=(1+\alpha)/2,B_0=(1+\beta)/2$，$\alpha,\beta\in\{\pm1\}^3$。纯虚 $v$ 固定当且仅当 $(\beta-\alpha)\cdot v=0$、$(\alpha+\beta)\times v=0$。整个固定二平面纯虚恰在 $\beta=-\alpha$，共有八个字面对；其他固定圆与纯虚纤维至多交两点，弧长质量为零。故高初始注册律的未来尖端原子恰为 $8/64=1/8$，低初律无尖端原子。

还有无需支撑指示函数的连续增量观测。对首坐标 $U$ 置 $d=2U-1$、$g(U)=((\sqrt{2-d^2}-d)/2)^2-1/4$，则 $g\circ\widehat\rho=a^2-1/4$，两尖端亦成立。圆球上 $\Delta a=-3a$、$|\nabla a|^2=1-a^2$，故 $\Delta(a^2-1/4)=-8(a^2-1/4)$。上述 Haar 平面坐标中均匀半径平方与圆角独立，给出 $\mathbb Ea^2=1/4,\mathbb Ea^4=1/8$，方差为 $1/16$。因此未条件化平稳两支在每个固定 $t>0$ 的极限条件增量 $\mathbb E[(g(U_t)-g(U_0))^2\mid\ell]$ 分别为低支 $(1-e^{-8t/3})/8$、高支零；共同准备则每个标记均取前一个值。完整平稳混合的值为 $p_-(1-e^{-8t/3})/8$，$p_-=\sum_{\lambda_\ell<\Lambda_*}p_\ell$。低支使用平稳半群对本征函数的作用，高支使用整路径常值。这精确区分准备支撑与条件增量动力学，仍只给二元标记信息。

**注册后的局部几何边界。** Brownian 支在普通图取 $q=\cos\theta+\sin\theta\,v$、$0<\theta<\pi/2$、$\theta=\pi/4+\sqrt2u$。圆球度规为 $2du^2+\sin^2\theta\,g_{S^2}$，实际体为 $g=du^2+f^2g_{S^2}$；在任意紧普通图退出前，$\Delta_{\rm round}/3$ 注册为

$$
L_{\rm reg}=\frac16\partial_u^2+\frac{\sqrt2}{3}\cot\theta\,\partial_u+\frac1{3\sin^2\theta}\Delta_{S^2}.
$$

这由 $\Delta_{\rm round}=\partial_\theta^2+2\cot\theta\partial_\theta+\sin^{-2}\theta\Delta_{S^2}$ 换元得到，反足局部提升相同。在实际 $g$ 正交单位标架中主张量值为 $1/6,f^2/(3\sin^2\theta),f^2/(3\sin^2\theta)$，目标 $a^{-1}\Delta_g$ 则均为 $1/a$。因 $0<f=(\cos\theta+\sin\theta-1)/2<\sin\theta/2$，角径比 $2f^2/\sin^2\theta<1/2$，腰部为 $3-2\sqrt2$，任何正的状态依赖标量换钟都不能改成目标比值一。腰部注册子午漂移为 $\sqrt2/3$，目标为零；实际反射把 $\sin^{-2}\theta$ 换成 $\cos^{-2}\theta$，时间可逆性并不提供该几何对称。全路径穿越人为截面，核未规定 Neumann 反射。下面另外处理全局尖端处的预测闭合。

### 注册点何时足以预测未来？ {#ou-body-registered-round-predictive-state}

共同准备的有限时窗圆球极限擦去 RH 标记，却仍可能在同一注册点内保留方向记忆。保持原映射 $R(a,b)=\widehat\rho(a+b)=((1+|b|-|a|)/2,ab/(1+|a|+|b|))$、$K=R(S^3)$、未来尖端 $C=(1,0)$ 和初始圆球 Haar 律 $m$。以下 `ARGUED` 结论还适用于每个光滑保守生成元 $L=\beta\cdot\nabla+\frac12\operatorname{tr}(A\operatorname{Hess}_{\rm round})$：$A$ 为对称切向协方差，$\lambda_Lg\le A\le\Lambda_Lg$，其中 $g=g_{\rm round}$、$0<\lambda_L\le\Lambda_L<\infty$，$L1=0$，且 $L$ 与 $q\mapsto-q$ 对易。令 $X$ 为其连续扩散、$P_t$ 为半群、$Y=R(X)$、$\nu=R_*m$；Haar 是相同的初始律，不假定为一般 $L$ 的不变律。此系数类比较不改变前面原过程已导出的圆球极限。

四条分类是：①在补全、右连续的自然观测滤过内，$Y$ 在确定时刻为时间齐次 Markov 过程，有处处定义、联合 Borel 且满足 Chapman–Kolmogorov 的半群版本。②不存在适用于全部确定有符号提升的转移因子；也不存在紧体 $K$ 上从 $\nu$ 出发再现其两时刻律或完整路律的 Feller 半群，包括修改任意 $\nu$ 零集上的核行。一般 $L$ 的两时刻障碍对所有充分小正时差成立。③可观测首次未来尖端到达 $\tau$ 满足 $0<\tau<\infty$ 几乎必然、$\mathbb E_m\tau\le C_L<\infty$，射影到达律在 $\mathbb{RP}^2$ 全支撑；停止观测历史保留到达方向，故任何核版本的强 Markov 性都在此失败。④全部确定起点的完整未来连续观测路律（含时间零）相等，当且仅当 $q'=\pm q$；紧拓扑及标准 Borel 预测商均为 $\mathbb{RP}^3$。

**纤维及一个光滑拉回读数。** 写 $R(q)=(\eta,x)$、$d=2\eta-1$、$S=\sqrt{2-d^2}$、$D(\eta)=1+S$。则 $|a|=(S-d)/2$、$|b|=(S+d)/2$。$a\ne0$ 时选 $a=|a|$ 并取 $b=Dx/a$，恢复唯一反足对；过去尖端纤维仍为 $\{\pm1\}$，未来尖端纤维为整个 $\mathcal E=\{a=0\}=S^2$。故 $R=r\circ\pi$，$\pi:S^3\to\mathbb{RP}^3$，$r$ 只把 $E=\pi(\mathcal E)=\mathbb{RP}^2$ 压到 $C$，其余处有连续逆，包括过去尖端的射影极限 $[1]$；由显式逆或紧性及唯一聚点即可检验。对单位虚向量 $v$，连续体读数 $f_v(\eta,x)=D(\eta)^2(v\cdot x)^2$ 的拉回为全局光滑的 $F_v(a,b)=a^2(v\cdot b)^2$，且 $0\le f_v\le1/4$，未给尖端指定角方向。

**实际 $L$ 分辨每个非反足尖端对。** 在 $(0,w)\in\mathcal E$，$dF_v=0$、$\operatorname{Hess}_{\rm round}F_v=2(v\cdot w)^2da\otimes da$，且 $|\nabla a|=1$，故 $LF_v(0,w)=c_L(w)(v\cdot w)^2$，其中 $c_L(w)=\langle A_{(0,w)}\nabla a,\nabla a\rangle\in[\lambda_L,\Lambda_L]$ 为偶函数。漂移在这一阶为零，切向及混合协方差亦不贡献。$F_v,LF_v$ 光滑，紧球上 $M_v=\|L^2F_v\|_\infty<\infty$；两次 Dynkin 积分严格给出 $P_tF_v=F_v+tLF_v+\int_0^t(t-s)P_sL^2F_v\,ds$，余项一致至多 $M_vt^2/2$。对 $w'\ne\pm w$，令 $\delta=1-(w\cdot w')^2>0$、$v=(w-(w\cdot w')w')/\sqrt\delta$，则 $P_tF_v(0,w)-P_tF_v(0,w')\ge\lambda_L\delta t-M_vt^2>0$ 对所有充分小 $t>0$ 成立。这个正秩一矩阵 $c_L(w)ww^{\mathsf T}$ 的像正好记住 $[w]$；时差可依赖 $L$ 和点对。

**扩散工具的适用条件。** 取 $S^3$ 的光滑四元数正交标架，$A$ 的光滑正平方根列给出满秩切向场 $V_i$；令 $V_0=\beta-\frac12\sum_i\nabla_{V_i}V_i$，则 Stratonovich 方程 $dX=V_0dt+\sum_iV_i\circ dW_i$ 的生成元正是 $L$。紧性使光滑场可在管邻域延拓并截断为有界 Lipschitz 场，唯一强解定理因而适用。独立 Brownian 增量与路径唯一性先给确定时刻 Markov 性；对停时从上作二进逼近，路径连续性及下面的 Feller 估计把连续测试的条件期望传到停时，再由单调类推广至有界 Borel 测试，给出强 Markov 性。共同噪声的 BDG–Gronwall 估计给 $\mathbb E\sup_{s\le T}|X_s^q-X_s^{q'}|^2\le C_T|q-q'|^2$、$\mathbb E\sup_{s\le t}|X_s^q-q|^2\le Ct$（$t\le1$）。所用正时密度定理是：有界光滑且各阶导数有界的欧氏 Stratonovich 场满足抛物 Hörmander 条件时，正时转移有光滑密度（[Hairer，Theorem 1.2](https://www.hairer.org/notes/Malliavin.pdf)）。在内禀三维图内，噪声已张满切空间；紧子图上的光滑正协方差与漂移可延拓为全欧氏有界光滑一致椭圆系数。限制于该段尚未退出图的次概率端点律被此延拓律支配，故绝对连续。连续路径的最后一段必留在有限图覆盖的某一图内；对可数时段 $[t-1/n,t]$ 作确定时刻条件化，便得每个起点、每个 $t>0$ 的体积零集概率为零。因此 $P_t(q,\mathcal E)=0$；没有对四维环境 Lebesgue 测度误用密度定理，也未要求对称性或 Haar 平稳性。

**处处成立的 Borel 半群。** 反足对易性及扩散唯一性使 $-X^q$ 与 $X^{-q}$ 全路径同律，故 $Z=\pi(X)$ 有 $\mathbb{RP}^3$ 上的 Feller、强 Markov 半群 $H_t$；也可直接将 $L$ 下降为紧射影流形上的光滑椭圆扩散。在 $K\setminus\{C\}$ 取 $r$ 的逆 $\sigma$，另任选 $\sigma(C)=z_*\in E$。对有界 Borel $h$，置 $Q_0h=h$、$Q_th(y)=H_t(h\circ r)(\sigma(y))$（$t>0$）。这些是联合 Borel 概率核：光滑扩散给出 $H$ 的时空 Borel 核，$\sigma$ Borel，时间零单独定义。对每个 $z$、$s>0$ 有 $H_s(z,E)=0$，而 $\sigma(r(z'))=z'$ 在 $E$ 外成立，故 $Q_sQ_th(y)=H_sH_t(h\circ r)(\sigma(y))=Q_{s+t}h(y)$ 对所有 $y$、$s,t>0$ 成立；零时由 $Q_0=I$ 处理。这里每次选择固定 $z_*$ 都给出真正半群，未声称任意改行仍满足半群律。

在同一路径概率空间补全零集，取 $\mathcal F_t^Y=\bigcap_{u>t}\overline{\sigma(Y_s:0\le s\le u)}$，隐藏滤过 $\mathcal F^X$ 亦取通常增广。适应性及其右连续性给 $\mathcal F_t^Y\subset\mathcal F_t^X$。确定 $t=0$ 时用 $m(\mathcal E)=0$，确定 $t>0$ 时用上述密度，均得 $\sigma(Y_t)=Z_t$ 几乎必然。于是隐藏 Markov 条件期望 $H_s(h\circ r)(Z_t)$ 恰为可观测的 $Q_sh(Y_t)$，塔式法则给 $\mathbb E[h(Y_{t+s})\mid\mathcal F_t^Y]=Q_sh(Y_t)$（确定 $s,t\ge0$）。这证明第一条；固定时刻的零测纤维不能在随机到达时忽略。

**全部提升与所有 Feller 版本。** 全提升因子要求 $Q_th(Rq)=P_t(h\circ R)(q)$ 对全部 $q$ 成立，却在同属 $C$ 纤维的上述 $w,w'$ 上给出不同读数。更强地，若 $K$ 上 Feller 半群 $T$ 从 $\nu$ 出发再现某一分离时差 $t$ 的初始 Haar 两时刻律，条件期望唯一性、$\mathcal E$ 零测和反足等变性给 $(T_tf_v)\circ R=P_tF_v$ 在 $m$ 几乎处处成立。两边均连续，$m$ 全支撑迫使处处相等；在 $w,w'$ 上左边同为 $T_tf_v(C)$，右边不同，矛盾。固定 $v$，比较 $w=v$ 与任一 $w'\perp v$，便对每个充分小正时差得到此障碍。它排除所有初始零行修改，而再现完整路律必再现这些两时刻律。

**正且有限的可观测首次到达。** $\tau=\inf\{t\ge0:Y_t=C\}=\inf\{t\ge0:a(X_t)=0\}$；连续路径到闭集的首次到达是 $\mathcal F^Y$ 停时（有限区间距离的最小值可由有理观测求出）。Haar 初态避开 $\mathcal E$，连续性给 $\tau>0$。在任一符号半球令 $h=\pm a\in[0,1]$、$B_0=\|\beta\|_\infty$。由 $\operatorname{Hess}h=-hg$ 得 $Lh\le B_0\sqrt{1-h^2}-3\lambda_Lh/2$，且 $\Gamma(h)=\langle A\nabla h,\nabla h\rangle\ge\lambda_L(1-h^2)$。选 $h_0\in(0,1)$ 使 $B_0\sqrt{1-h_0^2}\le3\lambda_Lh_0/4$；置 $c=3\lambda_Lh_0/4$、$g_0=\lambda_L(1-h_0^2)$、$k=2(B_0+c)/g_0$。在 $h\ge h_0$ 用 $Lh\le-c$，在 $h\le h_0$ 用 $Lh\le B_0,\Gamma(h)\ge g_0$，均得 $Lh-k\Gamma(h)/2\le-c$。因此 $u(h)=(1-e^{-kh})/(ke^{-k}c)$ 非负、边界为零，且 $Lu=e^{k(1-h)}[Lh-k\Gamma(h)/2]/c\le-1$。每个半球的 $u(\pm a)$ 都有光滑延拓，停止 Itô 公式给 $\mathbb E_q(t\wedge\tau)\le u(|a(q)|)\le C_L=(1-e^{-k})/(ke^{-k}c)$。单调收敛再对 $m$ 积分，证明有限均值与几乎必然有限到达。

**实际边界到达的全支撑。** 这一步另行证明，不能由正时体积密度推出。固定 $w\in\mathcal E$ 及开片 $U\ni w$，取环境球半径 $r$ 使 $\mathcal E\cap B(w,r)\subset U$。上述共同噪声 SDE 的 Itô 形式在 $w$ 给 $a(X_t^w)=\sum_i(V_ia)(w)W_i(t)+\epsilon_t$，其中 $\mathbb E|\epsilon_t|^2\le Ct^2$：$La$ 有界控制漂移，噪声系数 Lipschitz、$\mathbb E|X_s^w-w|^2\le Cs$ 及 Itô 等距控制其余项。因此 $a(X_t^w)/\sqrt t$ 趋于方差 $c_L(w)>0$ 的中心高斯。可选 $\eta,p>0$ 及小 $t$，使 $\Pr(a(X_t^w)<-2\eta\sqrt t)\ge2p$，同时位移估计使 $\Pr(\sup_{s\le t}|X_s^w-w|\ge r/2)<p$。两好事件的交至少为 $p$。共同噪声初点估计使所有充分接近 $w$ 的 $q$ 都以概率大于 $1-p/2$ 满足 $\sup_{s\le t}|X_s^q-X_s^w|<\min(r/2,\eta\sqrt t)$。若再取 $a(q)>0$，则至少 $p/2$ 的概率使路径全留 $B(w,r)$ 而末态标量为负，故第一次赤道到达必在 $U$ 内。这样的 $q$ 构成正 Haar 质量邻域，积分得 $\Pr_m(X_\tau\in U)>0$。每个开片如此，故真实到达在 $S^2$ 及其射影像 $\mathbb{RP}^2$ 全支撑；不假定均匀到达。

**停止观测历史可恢复方向。** 写 $Y_s=(\eta_s,x_s)$。当 $s<\tau$ 充分接近 $\tau$ 时，$a_s\ne0$、$|b_s|\to1$，故 $x_s\ne0$ 且 $x_sx_s^{\mathsf T}/|x_s|^2=b_sb_s^{\mathsf T}/|b_s|^2$。沿 $(\tau-1/n)_+$ 的极限为 $W=b_\tau b_\tau^{\mathsf T}$，正是 $[X_\tau]\in E$。停止路径和 $\tau$ 都是 $\mathcal F_\tau^Y$ 可测的；随机时刻求值是连续路径与时间的 Borel 运算，故上述极限亦可测，分母为零时任意定义不影响最终极限。这没有把隐藏滤过当作已观测，亦允许较早经过过去尖端。

固定单位 $v$，比较 $w=v$ 与 $w'\perp v$，选一个充分小的固定 $t$，使 $G_t(w)=P_tF_v(0,w)$ 在两点不同。它在赤道上连续、偶且非恒定；两个读数分离的开片都有正到达概率。由 $\mathcal F_\tau^Y\subset\mathcal F_\tau^X$、隐藏强 Markov 性和 $[X_\tau]$ 的可测性，$\mathbb E[f_v(Y_{\tau+t})\mid\mathcal F_\tau^Y]=P_tF_v(X_\tau)=G_t(b_\tau)$。右边是非恒定随机变量，$Y_\tau=C$ 却恒定。任何核行 $Q_tf_v(C)$ 都是常数，故任何版本都无法使观测过程在 $\tau$ 满足强 Markov。

**圆特例的全正时差精确式。** 对原 Haar 平稳 $B$，$L=\Delta_{\rm round}/3$，置 $U_v=a^2+(v\cdot b)^2$。四维齐次 $n$ 次多项式的球面限制满足 $\Delta_{S^3}H=\Delta_{\mathbb R^4}H-n(n+2)H$，故 $\Delta F_v=2U_v-24F_v$、$\Delta U_v=4-8U_v$。解这两个线性热方程得 $P_tF_v=e^{-8t}F_v+k_t+c_t(U_v-1/2)$，其中 $k_t=(1-e^{-8t})/24$、$c_t=(e^{-8t/3}-e^{-8t})/8>0$（$t>0$）。在赤道取 $v=w$，期望差恰为 $c_t[1-(w\cdot w')^2]>0$，所以圆特例的全提升及 Feller 障碍在每个有限正时差成立，不需短时近似。其热密度亦可由球谐本征值 $-n(n+2)/3$、重数 $(n+1)^2$ 及正时指数衰减求出；一般 $L$ 不使用这些特殊恒等式。

圆特例还保留数值到达界及停时公式：在符号半球置 $\chi=\arccos|a|$、$u=(3/2)\chi\cot\chi$，极点取可去值 $3/2$。该函数在闭半球光滑，边界为零，$0\le u\le3/2$，而径向算子 $(\partial_\chi^2+2\cot\chi\,\partial_\chi)/3$ 直接给 $Lu=-1$。停止 Itô 与单调收敛给 $\mathbb E_m\tau\le3/2$。虚坐标旋转保持圆运动、Haar 初律和 $\tau$，有限到达使 $B_\tau$ 均匀于虚 $S^2$。因此 $W_v=(v\cdot b_\tau)^2$ 满足 $\mathbb EW_v=1/3$、$\operatorname{Var}W_v=4/45$，精确条件期望为 $k_t+c_t(W_v-1/2)$，方差为 $4c_t^2/45>0$。一般 $L$ 的有限均值与全支撑已经另证，不沿用 $3/2$、均匀到达或全正时差固定读数分离。

**完整未来律的精确商。** 令 $\mathcal L_q=\operatorname{Law}((R(X_t^q))_{t\ge0})$，比较包含时间零的整个连续未来。反足对易与扩散唯一性给 $\mathcal L_{-q}=\mathcal L_q$；反之时间零迫使 $Rq=Rq'$，纤维重构只留下反足对或赤道方向，而每个非反足赤道对由实际 $L$ 的小正时差读数分离。因此 $\mathcal L_q=\mathcal L_{q'}$ 当且仅当 $q'=\pm q$。共同噪声的有限时窗估计及 $R$ 一致连续性使 $q\mapsto\mathcal L_q$ 在局部一致路径空间的弱拓扑下连续（对每个整数时窗依概率收敛，再用可求和的窗口度量）；在圆模型更有 $B_t^q=U_tq$、$|U_t|=1$ 及 $|B_t^q-B_t^{q'}|=|q-q'|$。紧 $\mathbb{RP}^3$ 到 Hausdorff 路径律空间的连续单射是到其像的同胚，故同时给出紧拓扑及标准 Borel 预测商；射影扩散本身 Feller、强 Markov。这里最小状态指全部确定提升的未来律等价商，不是位数下界或唯一物理本体。

该结论覆盖光滑正偶标量改速、光滑反足等变漂移与所有严格一致椭圆的反足等变各向异性协方差；正法向方差使方向矩阵无法被漂移消去。例如 $L=(1+a^2)\Delta_{\rm round}/3$ 已有 $L^*1=(2-8a^2)/3\ne0$，所以 Haar 初始律不能偷换为平稳律。一般系数的分离时差依赖 $L$ 和点对。例如在圆生成元上加虚 $e_1,e_2$ 平面的旋转 Killing 漂移 $\omega D$，因 $D$ 与圆热交换，对 $v=w=e_1,w\prime=e_2$ 的固定读数差为 $c_t\cos(2\omega t)$，在 $t=\pi/(4\omega)$ 为零（$\omega>0$）；因此不能套用圆模型的全正时差固定见证。退化或奇异系数、赤道法向方差为零、非反足对称、不同注册或拓扑、直接在体上定义的扩散及边界重置均在此类之外，此处不对它们断言成功或失败；趋于退化的系数族亦无统一常数保证。

[变化有理法线网格](appendix-a-actual-normal-frame-dynamics.md#ou-actual-normal-frame-diffusion)通过实际法线、体积电导和反射截面产生 $a^{-1}\Delta_g$；[微小法线闭路](appendix-a-actual-normal-frame-dynamics.md#ou-actual-microloop-spin-limits)另以指定方差或突发强度产生有符号标架极限与 RH 能量。这些正构造及固定 65/66 地址、原 64 地址任意速度和稠密未计时包络的结论保留原合同；改速或外部加速不受固定原钟限制直接约束。共同准备的固定时窗擦去标记依赖，而高支平稳支撑可预编码标记；有限阶段核仍依标记。对数窗只给有限阶段高标记过程接近其平稳空间律的原始时间下界，不给合成准备的物理代价、该过程的最终收敛、混合上界、平均击中时间、平稳唯一性或长时与小步长极限交换。此处实 Haar 准备、变化字母、增益与阈值均是明确模型输入；实际几何协方差、联络及物理标记耦合怎样由原过程选择，仍待解决。经典 RH 的冻结算术输入与标准公理身份保持原文，本推导不增加 Lean 或物理统一结论；一次／两次正交的物理等价仍开放。

## 实际圆弧路径上的精确法线正交接合时钟 {#ou-body-normal-right-join-transport}

`ARGUED` 正则体边界的 Gauss 映射在子午方向的尺度为 $\sqrt2$，横向尺度为 $M/(\sqrt2 r)$。确实，法线 $N=(-h,Mv)/\sqrt2$ 对带符号子午弧长的导数满足 $h'=-\sqrt2M$、$M'=\sqrt2h$，故 $N'=(M,hv)$ 为子午单位切向量的 $\sqrt2$ 倍。横向单位切向量的导数尺度为 $M/(\sqrt2 r)$。因此法线映射以不同尺度精确保留子午与横向的正交分解。

对法线夹角为锐角的点对定义非线性配准时钟 $\tau_N(X,Y)=-\log(N(X)\cdot N(Y))$。实际反射在法线空间作正交作用，故这一时钟反射不变。当放大法线为有理数时其内积有理。若两个最短法线球面大圆弧在 $N_B$ 正交接合，弧长 $\alpha,\beta$ 为锐角，则 $N_A=\cos\alpha\,N_B+\sin\alpha\,e$、$N_C=\cos\beta\,N_B+\sin\beta\,f$，其中 $e,f$ 为相互正交的单位切向量。故 $N_A\cdot N_C=\cos\alpha\cos\beta$，且 $\tau_N(A,C)=\tau_N(A,B)+\tau_N(B,C).$

若在 $B$ 的两个法线切向量分别取子午和横向，则两条逆 Gauss 路径在诱导体度规下亦正交接合。当诸法线弧均处在正则带内时，折行路径及直达逆 Gauss 弧均具有前述精确双侧输运。这一标量等式比较其法线端点时钟。实际体最短测地长度与路径输运仍是独立的几何读数。

`ARGUED` 固定起点 $A$，在 $N_A\cdot N(X)>0$ 的区域定义势函数 $\Phi_A(X)=-\log(N_A\cdot N(X))$。任何留在该区域的分段光滑路径 $\gamma\colon A\to C$ 都积到同一个端点法线钟 $\int_\gamma d\Phi_A=\Phi_A(C)$。以同一弧长单位比较，局部速率为 $\frac{d}{ds}\Phi_A(\gamma(s))=-\frac{N_A\cdot dN_{\gamma(s)}(\dot\gamma(s))}{N_A\cdot N(\gamma(s))}$。

在反射腰部取 $N_A=(0,3/5,4/5,0)$、$N_B=(0,1,0,0)$、$N_C=(0,3/5,0,4/5)$。直达弧和经 $B$ 正交接合的折路均积到 $\log(25/9)$。按单位法线弧长计，折路的每腿速率都是从腿起点计的 $\tan s$，在接点左、右分别为 $4/3$ 和 $0$。直达弧的速率随法线弧长连续变化。

若改用逐段重置起点的时钟，记 $a=N_A\cdot N_B$、$b=N_B\cdot N_C$、$c=N_A\cdot N_C$，并取 $a,b,c>0$。记 $\epsilon=c-ab$，则固定起点钟在第二段的增量减去重置钟读数为 $-\log(1+\epsilon/(ab))$，在正交接头处恰为零。对可求长法线路径，若细分的最大法线步角不超过 $\pi/4$，逐段重置钟的和至多为法线总长乘最大步角，故随网格趋细而趋零。

在超静态度规 $-dt^2+g_B$ 中，两路若以各自恒速在共同坐标时刻 $\mathcal T$ 到达，固有时为 $\sqrt{\mathcal T^2-L^2}$，$L<\mathcal T$ 为实际路长。腰部折路较长，故固有时较短，端点法线钟却相同。[线积分、重置缺差与同端点算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320855893)具体核对这些区别；[四锚法线钟的反演与标定](appendix-a-actual-normal-frame-dynamics.md#ou-four-anchor-normal-clock-calibration)还可恢复末态法线，检验谱读数到法线的标定。

`ARGUED` 当每个连续子段都满足法线余弦乘积律，且起点和终点都在反射腰上时，路径能在体面上连续转两个直角吗？在四维旋转体的正则边界上，取三条位于正则带的 Gauss 法线球最短大圆弧。记第 $i$ 段的法线球角长为 $a_i$，并设 $0<a_i<\pi/2$。假定每个连续子段的端点内积等于各腿余弦之积。对相邻三个顶点，该规则给出 $q_{i-1}\cdot q_{i+1}=c_i c_{i+1}$。在 $q_i$ 的切面内，入射切向与出射切向的点积正比于 $c_i c_{i+1}-q_{i-1}\cdot q_{i+1}=0$。该内积规则唯一确定法线顶点的 Gram 矩阵，以起点法线 $q_0$ 和依次加入的三个单位残差方向 $e_1,e_2,e_3$ 为正交标架，可写 $q_i=c_iq_{i-1}+s_i e_i$，$c_i=\cos a_i$、$s_i=\sin a_i$。起点在腰时，首坐标轴为 $k_1 e_1+k_2 e_2+k_3 e_3$，其中 $|k|=1$。终点在腰等价于 $c_3c_2s_1k_1+c_3s_2k_2+s_3k_3=0$。法线球上两个正交切向经逆 Gauss 映射后，其内积正比于两个首坐标导数的乘积，因为子午与角向的逆尺度不同。第一折处的导数是 $c_1k_1,k_2$，第二折处是 $-s_2s_1k_1+c_2k_2,k_3$。若两乘积都为零，终点方程便迫使三个 $k_i$ 全为零。因而两条腰内法线腿可以实现一个真实直角，这样的三腿路径至少一处偏离直角。

取法线腿半角正切依次为 $1/20,1/15,1/3$，它们与匹配的两腿有相同端点内积 $178752/226565$ 和总法线角长。固定体的首坐标轴，改变整条三段路径相对该轴的定向。从两腰端的球面距离可知，所有允许的定向都使三段弧留在正则带。用区间算术遍历首尾在腰时允许的定向圆，将两处真实接点相对直角的较大偏差最小化，结果介于 $0.7067154573^\circ$ 与 $0.7067154575^\circ$。若允许首尾各自离腰，两处都成为精确直角所需的最小最大子午位移为 $\arcsin\sqrt{321126400/164602996889}/\sqrt2$，约 $0.03124248$。若只移动末端或要求两端具有同一有符号纬度，相应锐界分别为 $\arcsin\sqrt{12845056/2053267969}/\sqrt2$ 和 $\arcsin\sqrt{14400/1487209}/\sqrt2$。这些精确表达式由两个接点各选择一个零首坐标导数的四种线性系统得到，且均有正则带内的见证。达到独立端点的锐界时两端在相反纬度，匹配的两腿可在同一对实际端点间保持直角。两腿法线角约为 $0.2614712440,0.6150829838$ 弧度。两条路线有相同的端点内积 $H=178752/226565$，从而有相同的法线端点钟 $\tau_N=-\log H$。取同一个正零点高度 $\gamma$，两者的余弦读数都是 $\cos(\gamma\tau_N)$。比较真实历时还需要指定速度，并按实际诱导度量计算路长。[腰端的实际判角](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304642563) · [各定向的误差界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304692819) · [离腰位移与同端点构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304764543) · [原始推导提交](https://github.com/the-omega-institute/trureturing-books/commit/f782d15198afd1966eaadcf2ecdcb8cc94a32f53)

取达到这一最小位移的同一对实际端点，两腿有两种次序，每种次序可让入射或出射切线为角向。对每条腿按法线角参数 $t$ 写首坐标 $h=h_0\cos t+k\sin t$，以 $s=1-h^2$、$\beta=(1-1/\sqrt{2s})^2$ 记实际线元。将 $[(\beta+(1-\beta)(h')^2/s)/2]^{1/2}$ 逐腿积分，三腿的实际路长比上述四种两腿路线均多出 $0.01832$ 至 $0.03617$ 个长度单位。在超静态乘积度量中取光速为一，两条路线以同一恒速 $3/5$ 前进，则三腿累计固有时比两腿长 $0.02442$ 至 $0.04823$ 个时间单位。[正则带内的逐腿积分与四种安装](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7305009432)

保持这三条法线腿的角长，转动安装还能得到两条实际等长的路线。在三腿适配基中取首坐标轴 $(\sin u,-\cos u,0,0)$，两次接合的出射切线都为角向。两腿取较长腿在前，并使接合处的入射切线为角向。其余方向可以配准到三腿的同一对实际端点。当 $u$ 从 $0.1266$ 变到 $0.1269$ 弧度时，按上述线元积分所得的三腿减两腿路长差从正变负。连续性给出一个等长安装，两端最大的子午离腰量在 $0.08951$ 与 $0.08974$ 之间。若让每一处真实直角分别选择入射或出射切线为角向，并计入两种腿序，全部安装可归入十六种情形。以两个端点中较大的子午离腰距离为 $D$。在 $D\le0.07065$ 内，只有两种安装分支给出等实际长度，两者均使三腿第一接点的出射切线和第二接点的入射切线为角向。两腿按短腿在前、接点出射切线为角向时，$0.070575808157<D<0.070575808159$，达到全族的最小端点离腰量。长腿在前、入射切线为角向时，$0.070639756362<D<0.070639756364$。对两个候选安装区间逐段积分，路长差在各区间两端异号，且对安装角的导数严格为负。其余参数区间均由端点、安装或路长条件排除。[十六种安装与两个等长根的隔离](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308019568)

两路等速就有相同的到达事件、固有时和逐零点标量钟。沿同一条法线短弧的逆像闭合，在起点依次平行移动三根正交单位切向量，取初末内积的平均。各腿上切向量满足 $V'=-N\langle N',V\rangle$，逐腿合成给出三腿的平均值比两腿大约 $0.00127860$。这个归一化迹在各自旋转的标架中仍给出同一差值。[等长安装的区间积分与闭路输运](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7305397436)

还可让同一个零点控制两条等时路线的混合。记两腿、三腿的归一化迹为 $M_2,M_3$，令 $G=M_3-M_2$。对固定整数 $m>1$，两种制备以 $(1\pm\cos(\gamma\log m))/2$ 的概率选择三腿，其余选两腿。两制备的期望读数差为 $G\cos(\gamma\log m)$。在高度至多 $T$ 的正零点上按重数取平均，记差为 $C_m(T)$。经典 RH 把 $m^{\rho-1/2}$ 化为单位相位；固定 $m$ 的 Landau 显式公式给出 $-2\pi N(T)C_m(T)/(TG)\to\Lambda(m)/\sqrt m$，其中 $N(T)$ 为所取零点个数，$\Lambda$ 为 von Mangoldt 函数。在前 512 枚零点上取 $T=\gamma_{512}$，$m=4,6$ 的标定值分别约为 $0.34342433,-0.00391572$，极限分别为 $(\log2)/2,0$。这次线性标定将原始差值误差放大约 $3042.70$ 倍。[互补选路制备与有限零点窗复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7305896378)

一个有理端点例取放大法线 $n_A=(-1,7,0,0)/5$、$n_B=(1,7,0,0)/5$、$n_C=(23,161,144,192)/205$，平方模均为二。末点 $h=-23/205,M=289/205,x=133/205,y=156/205$，单位方向为 $(161,144,192)/289$。按 $AB,BC,AC$，单位法线内积为 $24/25,23/41,552/1025=(24/25)(23/41)$。由 $n_C\cdot(7,-1,0,0)=0$，$BC$ 初始切向横向，而 $AB$ 为子午向，构成真实直角。端点首坐标模至多 $1/(5\sqrt2)$、相邻内积为正，正权弦组合归一化后的首坐标模至多 $1/5<1/\sqrt2$，故最短法线弧都在正则带内。这给出精确时钟等式 $\log(25/24)+\log(41/23)=\log(1025/552)$。

沿环路 $B\to C\to A\to B$，记 $L=C(N_B,N_A)C(N_A,N_C)C(N_C,N_B)$。在切向量 $T=(7,-1,0,0)/5$ 与 $E=(0,0,3/5,4/5)$ 上，精确有理矩阵乘法给出

$$
LT=\frac{1559}{1577}T+\frac{336}{1577}E,\qquad
LE=-\frac{168}{1577}T+\frac{1559}{1577}E .
$$

与它们正交的切向量保持不变。在正交单位标架 $(T/\sqrt2,E)$ 中，带符号旋转角的余弦为 $1559/1577$，正弦为 $168\sqrt2/1577$。故一次与两次正交的标量时钟等式同实际不为零的路径环输运共存。带符号输运读数可区分折行与直达法线时钟路径，且两路共同的时钟和反射等价保持。

由 Gauss 映射的两个不同尺度还能给出法线时钟的精确正交条件。设两个非零实际正交切向量在子午—横向单位正交分解中的坐标为 $(p,v)$、$(q,w)$，则 $pq+v\cdot w=0$。其 Gauss 像内积为 $2pq+(M^2/(2r^2))v\cdot w$。由于 $M=2r+1$，尺度不同，最后一个内积为零当且仅当 $pq=0$。对于非退化锐角逆 Gauss 接头，法线时钟可加性等价于法线正交，因此 $pq=0$ 也是实际度规正交接头中的精确条件。在二维截面，一个腿必须取子午方向、另一个取横向。在三维边界，两腿可同时为横向。对任意此类非退化法线直角三角形，设两腿内积为 $a,b\in(0,1)$，$s=\sqrt{1-a^2}$、$t=\sqrt{1-b^2}$，法线端点为 $N_A=aN_B+se$、$N_C=bN_B+tf$，其中 $e\perp f$。三个平面旋转的直接乘法给出基于 $B$ 的闭合切向映射将 $e$ 送至 $((a+b)e-stf)/(1+ab)$，将 $f$ 送至 $(ste+(a+b)f)/(1+ab)$，并固定它们的切空间正交补。验证第一个等式可用 $C(N_C,N_B)e=e$、$C(N_A,N_C)e=e-s(N_A+N_C)/(1+ab)$，然后施行 $C(N_B,N_A)$。第二个等式由正交性和行列式一得到。故两腿严格正长时旋转不消失。显式实例的直达与折行输运的算子距离为 $6/\sqrt{1577}$，由旋转平面内单位切向量达到。共同制备的单位切向量若位于旋转平面内，两种向量读出的闭误差球不交当且仅当其共同半径小于 $3/\sqrt{1577}$。三维中以共同单位各向同性切向量制备时，两输出的平均归一化内积为归一化迹 $(1+2(1559/1577))/3=1565/1577$。这些读数在实际同时反射下保持。

对所有实际测地正交接头，仅依赖内禀距离的通用标量时钟存在更普遍的障碍。二维正则子午—横向截面的度规 $du^2+f(u)^2d\varphi^2$ 具有 Gaussian 曲率 $K(u)=2+1/f(u)$，在开区域变化。在强凸正则邻域中，以基点 $p$ 出发的两条等长、正交、最短测地腿长为 $\rho$，则两外端点距离 $c_p(\rho)$ 满足 $c_p(\rho)^2=2\rho^2-\frac{K(p)}{3}\rho^4+O(\rho^5).$

具体地，在 $p$ 的法坐标中，端点坐标为 $x=\rho e_1$、$y=\rho e_2$，度规为 $g_{ij}(z)=\delta_{ij}-R_{ikjl}(p)z^kz^l/3+O(|z|^3)$。最短弦的速度为 $O(\rho)$ 且 Christoffel 符号为 $O(\rho)$，故其加速度为 $O(\rho^3)$，位置和速度相对于欧氏直弦的误差均为 $O(\rho^3)$。固定端点使欧氏能量的交叉项消失，线性弦的曲率项为常数 $-K(p)|x\wedge y|^2/3=-K(p)\rho^4/3$，三次度规余项贡献 $O(\rho^5)$，即得距离展开。

设一个仅以距离为变量的有限实值函数 $A(d)$ 在此区域所有充分短的实际测地直角接头满足 $A(c)=A(a)+A(b)$。无需假设 $A$ 连续或解析。选取两个曲率不同的正则基点，在具有连续变化的单位正交标架和共同凸半径的坐标邻域中以路径连接它们。对所有充分小的正数 $\rho$，由曲率展开知两基点等长腿的外端距离 $c_1(\rho),c_2(\rho)$ 不同。连续移动基点可遍历两距离之间的整个区间。由于这一切距离所对应的 $A$ 值都等于 $2A(\rho)$，故 $A$ 在整个区间上为常数。中点 $m(\rho)=(c_1(\rho)+c_2(\rho))/2$ 连续、对 $\rho>0$ 为正，且在 $\rho\downarrow0$ 时趋于零。介值定理说明每个充分小的正距离 $d$ 都可取为这样的中点，位于某常值区间的内部。因而 $A$ 在一个连通正区间中的每点均局部常值，故在其上为常数。取两腿和外端距离均在该区间，常数等于自身两倍，即为零。上述曲率相关的法线时钟借助显式的配准端点依赖与指定路径族实现精确标量等价。

### 共同法线钟下的精确闭合迹差 {#ou-matched-orthogonal-trace-separation}

考虑上文各腿法线角均为正锐角的两段与三段构造。在三段构造中，每一步的新残差方向垂直于此前法线张成的整个空间。设两条路径有共同端点、总法线角与各腿重叠乘积，并沿同一条短法线弧闭合。其归一化闭合切向迹满足 $T_3>T_2$。保持这些腿数据的装置都满足这一不等式，包括实际弧长相等的装置。

在适配基下设 $N_0=e_0$、$N_j=c_jN_{j-1}+s_j e_j$，其中 $c_j=\cos\alpha_j$、$s_j=\sin\alpha_j$。前向旋转乘积 $M$ 把 $e_0$ 送到 $N_n$，把 $e_j$ 送到 $-s_jN_{j-1}+c_je_j$。后续旋转的平面都垂直于后一向量，因而固定它。设 $P=\prod_jc_j$、$V=N_n-Pe_0$，则闭合旋转为 $C=I+(P-1)e_0e_0^\top-\frac{VV^\top}{1+P}-Ve_0^\top+e_0V^\top.$

$M$ 正交给出 $V^\top MV=-P e_0^\top MV$、$V^\top Me_0=1-P^2$，其列向量又给 $e_0^\top MV=-\sum_j(1-c_j^2)\prod_{i\ne j}c_i$。取迹并减去固定法线后，链张成空间内的未归一化切向迹为 $[\sum_jc_j+\sum_j\prod_{i\ne j}c_i]/(1+P)$；每个未用切向方向再贡献一。实际逆 Gauss 弧的输运正是这些法线平面旋转，故整体重装只将闭合输运共轭，保留此迹。

对三段链记各腿余弦为 $A,B,C_0$，设 $P=ABC_0$、$Q=A+B+C_0+AB+AC_0+BC_0$，$S$ 为共同总角。匹配两段的余弦和为 $\sqrt{(1+\cos S)(1+2P-\cos S)}$，由余弦和角公式及两腿余弦为正得到。记 $W=(1+\cos S)(1+2P-\cos S)$，代入前式得 $T_3=\frac{Q}{3(1+P)}$、$T_2=\frac{1+2\sqrt W/(1+P)}3$。

设 $x,y,z$ 为三腿的正半角正切，$D=(1+x^2)(1+y^2)(1+z^2)$。代入半角公式并清除分母得到

$$
D^2[(Q-1-P)^2-4W]
=64xyz(x+y+z)\bigl[2(1-xy-xz-yz)+xyz(x+y+z)\bigr].
$$

因为 $S<\pi$，有 $1-xy-xz-yz>0$，故右侧严格为正。将 $(x,y,z)$ 同比缩向零时，这个正性保持且 $W>0$，所以 $Q-1-P$ 始终具有极限处的正号。这就给出 $Q-1-P>2\sqrt W$。

`ARGUED` 沿用上文的满跨度正交残差链，两路端点相同，并用同一短弧闭合。给定可实现的精确数据 $(S,t,g)$，能否恢复两组无序腿角？设每条腿都是正锐角，两路的总法线角 $S$ 已知，共同的余弦乘积 $P$ 数值未知。这里 $t=T_3-T_2$、$g=\Omega_2-\Omega_3$，$\Omega_j$ 是各路闭合切向输运的主转角。两腿的主转角满足 $\sin\Omega_2=(P-\cos S)/(1+P)$、$\cos\Omega_2=\sqrt W/(1+P)>0$，故 $0\le\Omega_3<\Omega_2<\pi/2$。由 $T_j=(1+2\cos\Omega_j)/3$，主支上的 $\arcsin(3t/(4\sin(g/2)))$ 就是两角的平均值。配合 $g$ 得到两角，再解出 $P=(\cos S+\sin\Omega_2)/(1-\sin\Omega_2)$。两条腿的法线角之差为 $\arccos(2P-\cos S)$，于是两腿由和与差确定。若 $P$ 已另行记录，$t,g$ 中任何一项都足以补全两角。

要恢复三腿，取其半角正切 $x_i$。记 $A,B,C$ 为这三个正数依次的一、二、三阶基本对称式。上面的迹式给出 $Q=(1+P)(1+2\cos\Omega_3)$。由各腿余弦 $c_i$ 满足 $\prod(1+c_i)=1+Q+P$，得 $D=\prod(1+x_i^2)=8/(1+Q+P)$。乘积 $\prod(1+ix_i)=\sqrt D\,e^{iS/2}$ 给出 $1-B$ 与 $A-C$；再由 $PD=(1+B)^2-(A+C)^2$ 取正的 $A+C$。三次多项式 $z^3-Az^2+Bz-C$ 的三个根按重数恢复三腿的半角正切。读数确定两组计重的无序腿角。它们保留角度及其重数，腿的先后次序还可不同。[三次反演与有理算例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7321293235)

对书中的三个半角正切 $1/20,1/15,1/3$，精确分数为 $P=178752/226565$、$\cos S=144957/226565$、$T_3=1214683/1215951$ 及 $W/(1+P)^2=163139768464/164281870489$。平方比较把 $T_3-T_2$ 严格夹在 $0.0012785$ 与 $0.0012787$ 之间。实际等长装置在同速时给出共同物理时间。因此同一保留零点与共同对数曝光给出的临界线相位可以相同，同时实际闭合切向输运仍有严格迹差。[冻结的临界线输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

`ARGUED` 固定总法线角 $S$，比较余弦乘积、端点和闭合短弧均相同的两条路线。[同钟路线的特例](#ou-equal-clock-route-frame-details)给出一个四阶迹差。对所有可配对形状，分辨率有多高？三腿角为 $\alpha,\beta,\gamma$，总和为 $S$。在上面的因式分解中，$xyz(x+y+z)=\alpha\beta\gamma S(1+O(S^2))/16$，还原迹差时的分母为 $48+O(S^2)$。这给出 $T_3-T_2=(\alpha\beta\gamma S/6)(1+O(S^2))$，即使某一腿所占的比例趋零，相对误差估计仍一致。令 $a,b,c$ 为三腿占比且 $c$ 最大。两腿配对要求 $P\le\cos^2(S/2)$，所以每个极限形状满足 $a^2+b^2+c^2\ge1/2$。由此 $c\ge1/2$ 且 $ab\le\min\{(c-1/2)^2,(1-c)^2/4\}$，故 $abc\le1/54$，等号仅在三腿比例为 $1:1:4$ 的排列处。这个比例确可配对。令 $d=\cos(S/3)$，三腿角取 $S/6,S/6,2S/3$，两腿角取 $S/2\pm h$，其中 $\sin h=(1-d)\sqrt{1+d}$，取小的正解，故 $h=O(S^2)$，两腿在小 $S$ 时均为正锐角。两边余弦乘积相同，从反射腰部的同一法线出发，旋转残差方向可配准终点。全程位于该法线半径 $S$ 的邻域内，对小 $S$ 可在正则带内取逆 Gauss 像。若还要求两条路线等长，可另选一种允许起点离开反射腰部的安装。取 $(A,B,C)=(1,1,4)$，下节[等长构造](#ou-short-orthogonal-signed-spin-clock)的形状条件成为 $6^2=2(1^2+1^2+4^2)$。这次将三腿的中腿置于腰部。两条路线仍共用首末端点，三处折角均为体面直角，两路正向体面长度相等。端点可随安装改变。[两腿转折处沿纬面出射的构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7318775832) 因此在这些法线时钟与端点相同的安装中，最大迹差的首项为 $S^4/324$。给两条路线的归一化迹读数各自分配同一个对称闭误差区间 $[-\varepsilon,\varepsilon]$，两种可能读数的区间在 $2\varepsilon=T_3-T_2$ 时首次相交。[短弧推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317956087)

### 共同短弧时钟下的有符号旋量测量 {#ou-short-orthogonal-signed-spin-clock}

取三个正数 $A,B,C$，令 $C$ 为其中最大者，并记 $s=A+B+C$、$e=AB+AC+BC$、$q=A^2B^2+A^2C^2+B^2C^2$。若 $s^2\leq2(A^2+B^2+C^2)$，则每个充分小的尺度 $t>0$ 都容许一条法线腿角为 $t(A,B,C)$ 的实际三段路径，以及一条与之共享端点、总法线角、重叠积时钟和实际弧长的两段路径。两条路径的三个接合在诱导体度量下均为直角。闭合切输运的归一化迹差为 $(ABC s/6)t^4+O(t^6)$，相对旋量到两个中心符号的距离都有严格正的二阶下界。

**匹配法线腿角。** 记 $P=\cos(tA)\cos(tB)\cos(tC)$、$S=ts$。当 $t$ 充分小时，在固定总角 $S$ 下，$\cos a_t\cos b_t$ 的取值区间为 $(\cos S,(1+\cos S)/2]$，由 $2\cos a_t\cos b_t=\cos S+\cos(a_t-b_t)$ 得到。三段的余弦积大于 $\cos S$。差值 $P-(1+\cos S)/2$ 的 $t^2$ 系数为 $[s^2-2(A^2+B^2+C^2)]/4$。在等号情形，利用 $e^2=q+2ABC s$，其 $t^4$ 系数为 $-ABC s/3$。因此总能取到匹配腿角 $a_t\leq b_t$。由总角及 $\sin a_t\sin b_t=P-\cos S$ 得 $a_t/t\to a$、$b_t/t\to b$，其中 $a\leq b$ 是 $X^2-sX+e$ 的两根。由 $s^2\leq2(A^2+B^2+C^2)<2Cs$ 得 $C>s/2$，再用多项式在 $A,C$ 处的正值 $BC,AB$ 得 $A<a\leq b<C$。

**实际弧长相等。** 取正交单位环境基 $N_1,V,E_2,E_3$，令 $N_0=\cos(tA)N_1-\sin(tA)V,\quad N_2=\cos(tB)N_1+\sin(tB)E_2,\quad N_3=\cos(tC)N_2+\sin(tC)E_3.$

将体的纬度轴装在 $K=uV+vE_3$ 的方向，其中 $u=\cos\vartheta$、$v=\sin\vartheta$。中段在腰线上，它在两端的角向切线使三段路径的两处法线直角都成为体度量直角。令 $F(\vartheta)=Au+Cv$。在满足 $|F|<b$ 的任意紧装置区间内，可使两段路径在接合处的入射切线为角向。置 $h_0=K\cdot N_0$、$K_0=K-h_0N_0$、$D=(N_3-PN_0)/\sqrt{1-P^2}$。两段路径的中间法线为 $N'=\cos a_t N_0+\sin a_t W$，所需腿角和角向入射条件等价于单位切向量 $W$ 满足 $W\cdot D=\frac{\cos b_t\sin a_t}{\sqrt{1-P^2}},\qquad W\cdot K_0=h_0\tan a_t.$

令 $L=\sqrt{a^2+b^2}$。两式右侧分别趋于 $a/L$ 和零，且 $|K_0|\to1$、$D\cdot K_0\to F/L$。二式的最小范数解的平方范数一致趋于 $a^2/(L^2-F^2)<1$。沿所张平面的定向切向垂线补齐范数，就可连续选取单位解。重叠积 $P=\cos a_t\cos b_t$ 保证两段路径的法线接合为直角，入射切线为角向使它也是体度量直角。

腰线上的经向与角向逆 Gauss 缩放分别记为 $\lambda=1/\sqrt2$ 和 $\mu=\sqrt2 r/M<\lambda$。定义 $g(k)=\sqrt{\mu^2+(\lambda^2-\mu^2)k^2}-\mu$。各腿的高度均为 $O(t)$，因而每单位法线角的实际弧长一致趋于 $\mu+g(k)$，其中 $k$ 为单位法线切线的一阶坐标导数的极限。这使用高度 $h$ 处的经向法线分量 $k/\sqrt{1-h^2}$ 和连续的角向缩放。三段的极限导数为 $u,0,v$。两段中的短腿极限导数为零，长腿由其总高度变化得到极限导数 $F/b$。因此实际弧长差除以 $t$ 一致趋于 $A g(u)+C g(v)-b g(F/b).$

在 $\vartheta=0$ 处，$g$ 的严格凸性与 $A<b$ 使该差为正。取右端为 $\vartheta_c=\arctan((b-A)/C)$ 的区间。其上 $v<F/b\leq u$ 且 $F<b$。在右端 $F/b=u$，差值为 $C[g(v)-(v/u)g(u)]<0$。该差的导数在全区间内满足 $-Av[g'(u)-g'(F/b)]-Cu[g'(F/b)-g'(v)]<0$，故极限零点为单根。实际弧长差除以 $t$ 在该极限零点附近解析。由 $b_t-a_t=2\arcsin\sqrt{(1+\cos(ts))/2-P}$，且根号内的首项为正的二阶项或四阶项，$a_t/t,b_t/t$ 有解析延拓。将五个小弧积分各自缩放到单位区间后，其高度和高度导数关于 $t$ 和 $\vartheta$ 解析。两段路径长腿的初始高度导数由端点计算时除以 $\sin b_t$，分子的高度为 $O(t)$ 且 $b_t/t\to b>0$，故零点可消。逆 Gauss 线元的平方根内为正，在腰线附近解析。隐函数定理给出每个充分小 $t$ 下局部唯一的解析等长装置。各弧位于正则带。在所述超静态模型中以共同的亚光恒速通过，两条路径的物理经过时间和固有时相等。

**旋量分辨率。** 设闭合切输运的主转角为 $\Omega_2,\Omega_3$，则 $3T_j=1+2\cos\Omega_j$。两段路径的精确迹给出 $\sin\Omega_2=(P-\cos S)/(1+P)$。对三段置 $(u_1,u_2,u_3)=(1-\cos(tA),1-\cos(tB),1-\cos(tC))$，迹的分子给出 $1-\cos\Omega_3=[2\sum_{i<j}u_i u_j-3u_1u_2u_3]/[2(1+P)]$。于是 $\Omega_2=et^2/2+O(t^4),\qquad \Omega_3=\sqrt q\,t^2/2+O(t^4),\qquad T_3-T_2=ABC s\,t^4/6+O(t^6).$

`ARGUED` [同钟路线的球面算例](#ou-equal-clock-route-frame-details)中，两腿均分，三腿为 $b,b,x$，其中 $x=2\arctan(\sin 2b)$。为什么这个构造同时给出两种读数的最大差值？固定每个充分小的总法线角 $S$，在共用端点、余弦乘积和闭合短弧的两腿与三腿正交残差链中，它同时最大化 $\Omega_2-\Omega_3$ 和 $T_3-T_2$。端点与余弦乘积 $P$ 在每一对路线内相同，允许随候选形状而变；每条闭合路线的基点切标架可独立旋转。两组最优腿角各自在排列意义下唯一。由 $2b+x=S$ 唯一确定 $b=S/6+S^3/162+O(S^5)$。角差的最大值为 $((9-\sqrt{33})/72)S^2+O(S^4)$，迹差的最大值为 $S^4/324+13S^6/69984+O(S^8)$。

写三腿占比为 $a,b',c$，其中 $c$ 最大，令 $v=ab'$、$e_0=c(1-c)+v$。极限形状的配对条件 $e_0\le1/4$ 给出 $1/2\le a^2+(b')^2+c^2\le c$ 及 $v\le\min\{(c-1/2)^2,(1-c)^2/4\}$。迹差和角差除以 $S^4,S^2$ 后的极限系数分别为 $cv/6$ 与 $(e_0-\sqrt{e_0^2-2cv})/2$。角展开对形状一致，因为 $1-\cos(Sa)=(Sa)^2(1+O(S^2))/2$，三项余弦亏量之积至多为各两项乘积之和的 $O(S^2)$ 倍。两个系数都随 $v$ 增加。在 $1/2\le c\le2/3$ 的上缘有 $e_0=1/4$，两者随 $c$ 增加；在 $c\ge2/3$ 的上缘有 $a=b'=(1-c)/2$，两者随 $c$ 减少而增加。由紧性，所有最优形状趋于同一交点 $a=b'=1/6$。在交点，两目标对 $v$ 的偏导均严格为正。归一化目标在 $(S^2,c,v)$ 中实解析，因此对充分小的正 $S$，这两个偏导在交点的一个固定邻域仍为正。固定 $c$ 将 $v$ 增至上缘，任何上缘之下的点都不能取最大。时钟边 $P=\cos^2(S/2)$ 与等短腿边横截，两目标沿时钟边和等短腿边对 $c$ 的导数分别严格为正、负。这些符号延续到小正 $S$，故精确最大值位于两边交点。在最优角组的极限比例处，[腰部等长构造](#ou-short-orthogonal-signed-spin-clock)有严格的端点配准余量，安装区间两端的归一化路长差异号。这两个严格条件在上述随 $S$ 变化的最优角组上保持，所以可以同时配平实际路长并使三处折角均为诱导度量直角。在上文的超静态时空中，以同一亚光恒速行进的等时路线也可达到这两个最大值。[角差的全形状优化](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7319457429) · [边界配对与六阶修正](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320624304)

`ARGUED` 对充分小的固定 $S$，在上面的共同最优形状中，两腿的角相等，三腿中较短的两角也相等。如何从接近最优的可实现读数反推这些角？设 $u$ 为三腿中较短两角占比之差的平方，$z$ 为两腿角占比之差的平方，$c$ 为三腿中最长一角的占比。两组角的共同余弦乘积允许随形状变化。乘积配平给出 $\cos(Sc)[\cos(S(1-c))+\cos(S\sqrt u)]=\cos S+\cos(S\sqrt z)$。约去 $S^2$ 的可去因子，极限方程为 $3c^2-2c+u-z=0$。在 $u=z=0,c=2/3$ 处对 $c$ 的导数非零，故 $c$ 可解析地写成 $S^2,u,z$ 的函数。在此分支上，邻近的非负 $u,z$ 对应可实现的配对形状。两条较短腿的占比之积为 $v=((1-c)^2-u)/4$，代入上文关于 $c,v$ 的归一化迹差与角差，即得下述解析延拓。

把同一 $S$ 下最优迹差、角差分别减去观测值，再除以 $S^4,S^2$。在 $(S,u,z)=(0,0,0)$，延拓后的两项损失关于 $(u,z)$ 的雅可比矩阵两行分别为 $(1/48,1/144)$ 与 $(9/(4\sqrt{33}),(1-3/\sqrt{33})/8)$，行列式为 $(1-9/\sqrt{33})/384$。在足够小的邻域，雅可比与该矩阵之差的算子范数小于其最小奇异值的一半。沿线段积分可知，对同一 $S$ 下、最优形状附近的两组可实现形状，若迹差、角差的读数分别相差至多 $\epsilon_T,\epsilon_A$，则平方差 $(u,z)$ 的变化量为 $O(\epsilon_T/S^4+\epsilon_A/S^2)$，常数对充分小的 $S$ 一致。开平方恢复角占比时，重根处的指数 $1/2$ 是锐的。沿 $z=0$ 改变 $u$，两项损失至多为 $O(u)$，两条较短腿的占比之差为 $\sqrt u$。[配平的解析延拓与误差传播](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320868731)

在同一个有基点的 Spin(3) 标架中取带符号单位提升 $g_2,g_3$。两条转轴的单位内积绝对值不超过一，故两个提升的坐标向量内积绝对值至多为 $\cos((\Omega_2-\Omega_3)/2)$。相对旋量 $R=g_3\bar g_2$ 到 $\{1,-1\}$ 的距离至少为 $d=2\sin((\Omega_2-\Omega_3)/4)=(e-\sqrt q)t^2/4+O(t^4)$，其二阶系数严格为正。对于从零转角连续延拓的提升，三角不等式也给出 $|R-1|=O(t^2)$。

共同的闭合弦使下界更强。记三段腿角的余弦和正弦为 $c_i,s_i$，并令 $V_0=N_3-PN_0$ 为闭合弦在共同起点的切向投影。在三段路径的适配基中，前述闭合输运公式给出反对称差的轴向坐标 $2\sin\Omega_3\,n_3=\frac{(s_2s_3(1+c_1),-s_1s_3(1+c_2),s_1s_2(1+c_3))}{1+P},$

其中 $n_3$ 为其单位转轴。前向切向块 $B$ 为上三角，在 $i<j$ 时 $B_{ij}=-s_is_j\prod_{i<k<j}c_k$。标量切向行的分量为 $w_j=-s_j\prod_{k<j}c_k$。闭合切向块为 $B-V_0w^\top/(1+P)$，减去其转置即得上式。与 $V_0=(s_1c_2c_3,s_2c_3,s_3)$ 取内积得到 $2\sin\Omega_3\,n_3\cdot V_0=s_1s_2s_3$。两段路径的转轴垂直于 $V_0$，因此两条转轴内积的绝对值至多为 $\sqrt{1-\kappa^2}$，其中 $\kappa=s_1s_2s_3/[2\sin\Omega_3\sqrt{1-P^2}]\in(0,1)$。四元数内积上界中的 $\cos((\Omega_2-\Omega_3)/2)$ 可由严格更小的 $\cos(\Omega_2/2)\cos(\Omega_3/2)+\sqrt{1-\kappa^2}\sin(\Omega_2/2)\sin(\Omega_3/2)$ 代替。

**素数幂校准。** 在相干测量模型中，成对制备 $g_jm_\gamma,g_2m_\gamma$，在共同曝光 $\tau$ 上保留同一个右乘标记 $m_\gamma=\exp(i\gamma\tau)$。临界线输入保证标记为单位旋量。给定端点，相对于四元数坐标参考 $1,i,j,k$ 分别进行条件独立的测量，得到期望为相应登记坐标的二值有符号结果。对任一输出坐标，恰有四对参考在第二个参考取共轭之后对该坐标有贡献。等概率选取一对，把两次测量之积乘以四及相应符号。其条件期望为 $(g_jm_\gamma)\overline{g_2m_\gamma}=g_j\bar g_2$ 的对应坐标。此处需要在同一个标架中相干测量有符号坐标。

固定整数 $n>1$。在两种互补制备中，测量臂分别以概率 $(1\pm\cos(\gamma\log n))/2$ 采用三段路径，其余情形使用两段路径。给定所选路径及共用标记，纯制备和混合制备须采用同一个条件有符号读数。在此条件下，两种条件期望四元数之差为 $(R-1)\cos(\gamma\log n)$。$R-1$ 至少有一个坐标 $h$ 的绝对值不低于 $d/2$。将这一坐标的读数差在高度 $T$ 以下的零点上按重数取平均并乘以 $-2\pi N(T)/(Th)$，固定 $n$ 的 Landau 极限给出 $\Lambda(n)/\sqrt n$。取从零角处同一恒等元连续延拓的两条提升，此时 $|h|$ 为 $t^2$ 阶。在固定截断和精度下，用有界有符号乘积测量时，$t^{-4}$ 阶的样本数已经足够。直接用迹差校准则要除以一个 $t^4$ 阶的量。有限高度的算术误差沿用固定 $n$ 的 Landau 估计。[临界线输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

分母可用独立的纯路径试验估计。令 $H=R-1$、$a_*=d/2$，并记 $c_T$ 为零点表上 $\cos(\gamma\log n)$ 的均值。用各 $M_0$ 次纯试验估计 $H$ 的四个坐标，选取绝对估计值最大的坐标 $|\widehat h|$，只在 $|\widehat h|\geq a_*/2$ 时报告比值。在两种混合制备中用各 $M_1$ 次新试验估计所选坐标的读数差 $\widehat D$，记该坐标真值为 $h$。以至少 $1-8e^{-M_0\eta^2/32}-2e^{-M_1u^2/64}$ 的概率，所有纯试验的坐标误差不超过 $\eta$，且 $|\widehat D-hc_T|\leq u$。两个界均来自有符号读数的区间 $[-4,4]$，其中混合界在给定纯试验数据后求得。若 $0<\eta\leq a_*/4$，分母会通过阈值并满足 $\left|\frac{\widehat D}{\widehat h}-c_T\right|\leq\frac{u+|c_T|\eta}{a_*-\eta}.$

这是把比值误差的分子展开为混合读数差误差和 $-c_T(\widehat h-h)$ 所得。在乘以 Landau 归一化因子 $2\pi N(T)/T$ 后，分母校准误差由固定 $n$ 下有界的 $2\pi N(T)|c_T|/T$ 控制，混合读数误差则带有 $2\pi N(T)/T$ 因子。因此固定 $n,T$ 后，该校准估计仍以 $t^{-4}$ 阶样本达到固定精度和置信度。

### 共有腰线标架及其门字的精确整数执行 {#ou-short-waist-native-replay}

固定在共同法线时钟匹配范围内的一组三段短弧比例 $A,B,C>0$。记两段匹配的极限比例为 $a\leq b$，它们是 $X^2-sX+(AB+AC+BC)$ 的根，其中 $s=A+B+C$。最大三段比例大于 $s/2$。该多项式在任一三段比例上的值为另两比例的乘积。因此较小的两个比例严格低于 $a$，最大的严格高于 $b$。

若匹配两段与三段从腰线出发并满足各自体度量直角，纬度轴在适配残差基中有分量 $(0,k_1,k_2,k_3)$，因为起点纬度高度为零。记三段腿角的余弦和正弦为 $c_j,s_j$。三段两处接合的一阶高度导数之积为 $c_1 k_1 k_2,\qquad (-s_2s_1k_1+c_2k_2)k_3.$

逆 Gauss 映射的角向与经向缩放不同，故两个体度量直角迫使上述两积为零。因此纬度轴仅有一个非零分量，其绝对值为一。设相应腿的比例为 $L$。在短弧尺度 $t$ 下，端点高度差的绝对值为 $tL+O(t^3)$。三段实际弧长除以 $t$ 的极限为 $\mu s+Lg(1)$，其中腰线缩放满足 $\lambda>\mu>0$，且 $g(k)=\sqrt{\mu^2+(\lambda^2-\mu^2)k^2}-\mu$。

两段路径的体度量直角也需要一条角向切线。与该切线相接的腿对端点高度差贡献 $O(t^3)$，因为其一端高度导数为零，且在单位法线弧长下满足 $h''=-h$。另一腿的极限比例 $\ell\in\{a,b\}$ 承担的极限高度导数绝对值为 $L/\ell$。若 $L$ 是最大比例，它大于两个可用的 $\ell$，故该两段装置不可行。对较小比例有 $L<\ell$。由严格凸性，两段实际弧长除以 $t$ 的极限 $\mu s+\ell g(L/\ell)$ 严格小于 $\mu s+Lg(1)$。所以固定比例的充分短等长装置无法以腰线作共同起点。逆向后每一连续法线子路径的余弦积不变，故逆向残差仍正交，同样排除共同终点在腰线上的情形。

等长装置的三段中腿位于腰线。取它的起点作为两条已闭合输运的共同参考点。先沿共同逆 Gauss 弧从该腰线点到原共同起点，再走闭合路径，最后沿共同弧折返。若公共前缀的切向输运为 $L_0$，新闭合作用即 $L_0^{-1}U_jL_0$。迹差保持，并可用 $L_0^{-1}$ 带回有向闭合弦。相同的公共前缀和折返保持经过时间、固有时及逐腿相加的时钟等式。旋转角向坐标可把共同登记的腰线法线置于 $i$。

在这个精确基点上，附加有理字母 $g=(3+4i)/5$ 给出归一化后固定 $i$ 的门字 $(ib\bar i,b)$，其切向共轭作用稠密。右因子的生成元及其逆构成 $\mathrm{SU}(2)$ 的一个固定稠密生成集，而且各纯左、纯右因子均能以有界字长实现。Solovay–Kitaev 算法于是能以 $O(\log(1/\epsilon)^c)$ 个字母，将给定的有符号切向提升逼近到 $\epsilon$，其中 $c=\log 5/\log(3/2)$。投影后的切向算子误差至多为 $2\epsilon$。对固定的 $\eta>0$ 取 $\epsilon=t^{2+\eta}$，便保持固定比例下的二阶分离。[Dawson 与 Nielsen 的 Solovay–Kitaev 算法](https://arxiv.org/pdf/quant-ph/0505030v2)

此短弧任务所需最短字长为对数阶。生成元矩阵的元素为代数数，生成群在 $\mathrm{SU}(2)$ 中稠密。因 $\mathfrak{su}(2)$ 的复张成为 $\mathfrak{sl}_2(\mathbb C)$，生成群也在 $\mathrm{SL}_2(\mathbb C)$ 中 Zariski 稠密，故可使用 Bourgain–Gamburd 谱隙。对称惰性随机游走的零均值算子范数在 $L$ 步后至多为 $(1-\kappa)^L$。取恒等元和目标处半径 $\epsilon$ 球的归一化指示函数，其 $L^2$ 范数平方为 $\epsilon^{-3}$ 阶。当 $L$ 取足够大的常数乘 $\log(1/\epsilon)$ 时，游走后的相关为正。有一个这样的门字把第一个球中的点送入第二个球，双不变距离给出至多 $2\epsilon$ 的目标误差。另一方面，长为 $L$ 的非恒等归一化门字与恒等至少有一个矩阵元相差 $25^{-L}$，因为每步除数至多为 25。若逼近相对短弧输运的误差小于其 $t^2$ 尺度的充分小固定比例，门字必为非恒等且距恒等为 $O(t^2)$。因此 $L\geq[2\log(1/t)-O(1)]/\log 25$。谱隙给出对数阶字长的存在性，上述 Solovay–Kitaev 提供编译算法。[Bourgain–Gamburd 定理 1](https://arxiv.org/pdf/1108.6264v1)

**整数规则的顺序执行。** 含 64 个原生规则的固定优先级列表，其可用门集合沿执行不变。双侧字母的两个因子在坐标单位子群模下相同时，归一化矩阵为整数矩阵。其余情况下，矩阵元均为 $\pm1/2$，精确整除域恰为坐标和为偶数的格点。每次执行保持范数平方，而其奇偶性等于坐标和的奇偶性。因此固定列表反复选出起初第一个可用门 $G$。每个原生 $G$ 的阶为三，累计作用只有 $I,G,G^2$。

指定的有限归一化门字可编译成带标量素数标签的顺序规则。令字长为 $L$，其分子整数矩阵和除数分别为 $B_i$、$d_i>0$，其中 $0\leq i<L$。由于 $B_i/d_i$ 正交，$\det B_i=\pm d_i^4$。取有理射线的本原整数代表 $x$，乘以 $\prod_i d_i$ 作为起始数据。每个前缀的分母整除该前缀各除数之积，故指定路径的中间数据 $x_i$ 都为整数。

选取与全部 $d_i$ 互素的四个不同保护素数 $p,q,r,s$。偶数 $i<L$ 取 $c_i=p^i q^{L-i}$，奇数 $i<L$ 取 $c_i=r^i s^{L-i}$，并令 $c_L=1$。以 $Q=c_0x_0$ 为初态，规则为 $Q\mapsto c_{i+1}B_i Q/(c_i d_i)$。给整数分子乘正标量标签后仍是双侧分子。指定规则把 $c_i x_i$ 精确送到 $c_{i+1}x_{i+1}$。

对每个保护素数，$x_i$ 各坐标的最低赋值始终为零。初值由本原性得到，且 $B_i$ 在该素数模下可逆、$d_i$ 为单位，所以这一性质保持。规则 $j$ 的输出标签 $c_{j+1}$ 与 $c_j$ 的支持无交集。在状态 $c_i x_i$，规则通过整除须有 $c_j\mid c_i$。各非终止标签的指数和均为 $L$，两族标签支持不交，故只能是 $j=i$。到达 $c_L=1$ 后全部保护条件失效，精确执行指定门字后停机。对带有理扩展的原生门，除数可取 $4,25$，四个保护素数可固定选取。新增径向比例与单个保护标签占 $O(L)$ 位，直接规则表共占 $O(L^2)$ 位。[Omega Math 的有序整除语义](https://github.com/the-omega-institute/trureturing-books/blob/31ca62e13aefed1802c1fb0e38df5f2dd981b10d/books/omega-math/zh/ch16-omega-fractran-and-nonabelian-stack.md?plain=1#L116-L124)

### 离开腰线的闭合控制 {#ou-actual-off-waist-controls}

`ARGUED` 在正则逆高斯坐标中，以 $s=bu$ 表示子午弧长，其中 $b=1/\sqrt 2$，$R(s)=b\cos(s/b)-1/2$。诱导度量为 $ds^2+R(s)^2g_{S^2}$。腰线上有 $R'(0)=0$。子午方向沿每条腰线曲线平行，因此所有局限于腰线的闭合控制都保持该方向。其余切向旋转可通过离开腰线的小回路获得。

在配准点取定向切标架 $(e_0,e_1,e_2)$，其中 $e_0$ 为子午方向。关于 $s$ 的反射使腰线球面为全测地面。横向方向球上的大圆及其全部子午线也构成一个全测地面，它是横向关于大圆平面的反射的不动点集。取其中两个面，在配准点分别与 $(e_0,e_1)$ 和 $(e_0,e_2)$ 相切。腰线处子午面的截面曲率为 $-R''(0)/R(0)=4+2\sqrt2$，腰线平面的截面曲率为 $[1-R'(0)^2]/R(0)^2=12+8\sqrt2$。在充分小的邻域内三者均为正。

在每个面取以配准点为顶点的小法向三角形，将其三条短大圆边作逆高斯拉回。两类面在法向空间中都是大二维球。它们在体边界中的法向沿面内路径平行。因此闭合输运固定该法向，并在面内旋转等于区域曲率积分的角度。三角形尺度从零连续增加时，有符号角度为正且是尺度的平方量级。反向经过回路得到相反角度。故沿三个正交轴的任意充分小的带符号旋转都可由介值定理精确实现，共用基点与标架。有限组合给出通常的三轴欧拉旋转。

控制菜单可以共用实际时长和对数重叠花费。在腰线以同一正速率加入短往返弧，其输运为恒等。法向角为 $a$ 时，往返弧增加长度 $2R(0)a$ 和对数花费 $2g(a)$，其中 $g(a)=-\log\cos a$，$0\le a\le a_0<\pi/2$。固定补偿长度，将角度和分成许多等角可使花费任意小。把同一角度和尽量集中为 $a_0$ 则得到随可补长度无界增长的花费。先选高于原有花费的共同目标，再选足够长的共同长度，使每条控制的集中花费超过所需补偿。对两组角度在固定总角度下插值，由连续性达到每条控制所需的精确花费。共同速度下的相同长度给出相同时长。固有时换算系数共用时也得到相同固有时。

`MODEL` 这里构造的是随路径携带的切标架旋转。若要读取概率为 $(1+\operatorname{tr}(QU))/4$ 的回返位，探测器需在同一探针上把校准控制 $Q$ 接到未知的回返旋转 $U$ 后。沿对应旋量联络输运并投影回共用 Bell 参考的自旋半探针，在实现该耦合时给出这条概率律。精确径向标签可以选择已标定的几何控制。在共用旋量标架中，Bell 点击概率以所选控制及回返旋转为条件，并且不受旋量整体相位影响。若要对同一回返旋转比较多种控制，须在每个保留的设置下重复制备同一路线。

### 等钟有理控制与整数前缀见证 {#ou-rational-equal-clock-collar}

`ARGUED` 固定单位法向为有理四元数 $i$ 的腰线登记点，记该点的单位子午向量为 $e$，取子午弧长带 $|s|\le h$。给定有限个切向旋转 $Q_j$，若 $\angle(e,Q_j e)=O(h)$，则可在此带内用有理双侧输运以任意精度逼近它们。所有所得路线的实际长度相同，各急角法线弧的 $-\log(N\cdot P)$ 之和也相同。以同一速率走完时，经历时间相同。控制数量和子午偏转界固定时，共同实际长度关于 $h$ 和逼近精度一致有界。

对每个目标，取实部非负的主单位旋子 $q$。平方根的旋子为 $(1+q)/|1+q|$。因为 $|1+q|\ge\sqrt2$，且旋子造成的子午单位向量位移是其横向分量范数的两倍，平方根的横向分量也至多为 $h$ 阶。任何使子午向量偏转 $\theta$ 的旋转都可分成腰线旋转、角为 $\theta$ 的纯混合平面旋转和另一腰线旋转。左侧腰线因子对齐 $e$ 的像，剩下的右因子固定 $e$。腰线旋转可以用有界长路线实现。对混合角，在子午面取固定短腰线底边，第三个法向顶点的子午弧长取 $h$ 的一小段固定比例。经中心投影可见三条短边都留在内侧半带。逆高斯映射的面积畸变有界且高斯曲率为正，故输运角与 $h$ 同阶。改变第三顶点高度和绕行方向，可得到两种符号的任意更小角度。重复次数有统一上界，各平方根路线的有限个顶点仍可微调。

任取奇数守卫模数 $G>0$。在球极参数式 $N(y)=((1-|y|^2)i+2y)/(1+|y|^2)$ 中，令 $y\in i^\perp$ 的各坐标取 $G$ 的倍数除以与 $G$ 互素的整数。这些参数稠密，且 $1+|y|^2$ 在模 $G$ 下可逆。所得有理单位法向在球面上稠密，分母与 $G$ 互素，模 $G$ 余 $i$。保持基点 $i$ 不动，逼近其余顶点。有限段短弧及其输运随顶点连续变化，因此逼近所得的路线 $P_j$ 仍在带内，其输运平方逼近 $Q_j$。

所有设置按同一顺序走完各区段，每段先正走 $P_k$。在第 $j$ 个设置中，选中的区段再正走一遍 $P_j$，其余区段的第二遍均沿刚才的路线反走。反走抵消该区段的输运。因为反走保留每条弧的实际长度和正端点重叠，各区段的长度和对数钟读数分别为 $2L(P_k)$ 和 $2C(P_k)$。两种钟在每个区段边界处都相同，弧段总数也相同。

还可逐段配平有序的钟读数。按行进次序排列每个 $Q_j$ 的三个纯旋转因子。各区段的理想回路先实现对应因子的一半转角，再在所属的腰线或子午法向二球面内有理化顶点。在腰线反射一个横向坐标，在子午面反射轴向坐标。两种反射都固定共同基点 $i$，反转所属曲面定向，且保留弧体度量。反射路线 $P^*$ 的输运由原输运经反射共轭得到，故平面旋转取逆。两种输运都固定基点处弧体切空间内、垂直于该曲面切平面的直线。启用某区段时走 $P,P$，其余区段走 $P,P^*$。反射保留弧段次序、实际长度和端点重叠。当装置能以同一速率走原路线或反射路线时，经过时间和累计负对数重叠在每条弧的全过程中相同，部分读数以该弧起点的法向为基准。固有时相等还需要共同的换算规则。反射仅改变固定坐标的正负号并固定 $i$，所以保留同余条件。

对相邻有理法向 $N,P$，以与 $G$ 互素的同一整数 $m_0$ 清去 $1+P\bar N$ 与 $1+\bar N P$ 的分母。记 $A=m_0(1+P\bar N)$、$B=m_0\overline{(1+\bar N P)}$、$d=|A|^2=|B|^2$，精确一步是 $X\mapsto AX\bar B/d$。由 $N,P\equiv i\pmod G$ 得两个分子因子模 $G$ 余 $2m_0$，且 $d\equiv4m_0^2\pmod G$。故归一化更新保留模 $G$ 的剩余类。取所有边实例的分母之积 $D$，以 $D$ 放大共同单位切向种子 $1$，每个前缀状态都是整四元数，且模 $G$ 余 $D$。固定整数见证 $1$ 的点积已足以保证所有前缀与 $G$ 互素。也可令整数见证从 $W=1$ 出发，按 $W\mapsto AW\bar B$ 更新，省去除法。双侧分子同时作用在两个输入上会把点积乘以 $d^2$，而状态更新还要除以 $d$，所以每一步的见证点积乘以 $d$。初始点积为 $D$，所有前缀都保留对 $G$ 的互素性。此整数执行使用实际法线弧的状态依赖双侧因子。固定 64 字母的执行还需要对可用指令做相应分解。

### 截面曲率与径向钟的四阶误差 {#ou-body-radial-clock-curvature}

`ARGUED` 四维旋转圆弧体的三维正则边界有度规 $du^2+f(u)^2g_{S^2}$，$u$ 为有符号子午弧长，$f=(\sqrt2\cos(\sqrt2u)-1)/2>0$。从单位法向求导得子午主曲率绝对值 $\sqrt2$，两个角向主曲率均为 $(2f+1)/(\sqrt2f)$；Gauss 方程给出子午、纯角向截面曲率 $K_m=2+1/f$、$K_t=(2+1/f)^2/2$。任意平面为 $K_m+(K_t-K_m)\xi$，其中 $\xi\in[0,1]$ 是其单位面积元在纯角向平面上的投影面积平方。腰部两端值为 $4+2\sqrt2,12+8\sqrt2$。

固定一点，连续旋转直角平面即可排除非零精确径向钟：充分短等腿的对边距离由四阶曲率项在两端平面取不同值，连续旋转遍历两者间的区间。其钟值全为 $2T(\ell)$。应用[上述常值区间论证](#ou-body-normal-right-join-transport)：区间中点连续趋零、遍历全部充分短距离，迫使钟在连通短区间局部恒定，正交加法再使常数为零。此处只改变同一点的平面，同样不要求距离函数连续。

在同一边界点取互相垂直的两条测地腿，腿长 $a,b$ 按固定正比例缩短，首末直接距离为 $d$。对径向钟 $T(\ell)=\alpha\ell^2+\beta\ell^4+o(\ell^4)$，$\alpha>0$，前文的正规坐标计算给出 $T(a)+T(b)-T(d)=a^2b^2(\alpha K/3-2\beta)+o(a^2b^2).$

要在该点用同一径向钟覆盖所有平面，最优四次系数为 $\beta=\alpha(K_t+K_m)/12$。它使两个端点的误差系数等幅反号，最坏绝对系数恰为 $\alpha(K_t-K_m)/6$。在腰部该值为 $\alpha(4/3+\sqrt2)$。在尖端附近，$f\to0$，该最坏系数发散。

比较纯角向截面与子午截面的四阶系数，可消去共同的 $\beta$，得到 $G(u)=\alpha(K_t-K_m)/3$。给定 $\alpha$ 后，这个差值确定 $f$，因为 $K_t-K_m=(2+1/f)/(2f)$ 随 $f$ 严格递减。在固定角向射线上，$f$ 严格随 $|u|$ 递减，因此读数恰好识别过去—未来反射类。在腰部，$f(0)-f(u)=u^2/\sqrt2+O(u^4)$，且 $K_t-K_m$ 对 $f$ 的导数在 $f(0)$ 处非零。于是 $G(u)-G(0)=Cu^2+O(u^4)$，其中 $C>0$。反演 $|u|$ 在腰部的最坏误差为平方根量级。离开腰部和尖端后，在任一闭子带上有线性误差界。[正交计时的曲率展开](ch03-s04-poisson-preparations-and-clock-readouts.md)

## 同钟路线的端点切向与标架输运 {#ou-equal-clock-route-frame-details}

沿用[原生门闭路标定](appendix-a-native-gate-calibration-and-clocks.md#ou-transverse-route-transport)的归一化。在单位旋子球 $S^3\subset\mathbb R^4$ 上取腿角 $0<a_i<\pi/2$、$s_i=\cos a_i$，要求每个连续子路径的端点内积为各腿余弦乘积。以下先用可配平路长的路线计算端点切向面积，再比较三腿及其首两腿合并后的完整标架回转。

在同一余弦乘积律下，一次和两次正交可以有相同的端点、路长和时钟读数。取 $0<b<\pi/4$，设 $x=2\arctan(\sin 2b)$、$a=x/2+b$。让两段取角长 $(a,a)$，三段取 $(x,b,b)$。两条路线总角长都是 $x+2b$。由 $1-\cos x=\sin x\sin 2b$ 得 $\cos^2a=\cos x\cos^2 b$，所以也有相同的首末内积。可将两路旋到同一对端点。按[静态乘积时空](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)取同一恒速，允许在接缝改变方向，两路便同时到达且累积同一固有时。

使用[固定起点法线钟势](#ou-body-normal-right-join-transport)，在上面法线球的一次与两次正交算例中，沿每条法线球短弧以共同的恒定法线角速度 $\nu>0$ 行进。取足够小的 $b$ 时可将两条路线放入同一正则带，并经逆 Gauss 映射送到实际弧体。写本段法线为 $N(\gamma)=P\cos s+U\sin s$，其中 $s$ 从零走到腿角 $a_i$，$P$ 是起始法线，$U$ 是单位起始切向。登记顶点间的余弦乘积律给出末端重叠 $(N(A)\cdot P)\cos a_i$，因此 $N(A)\cdot U=0$。代入便得重叠 $(N(A)\cdot P)\cos s$ 和局部钟速 $\nu\tan s$。它在每次接合之后从零开始，两个总读数仍同为 $-\log H$，参考时间同为 $S/\nu$。

以同一参考钟积分钟速平方，单段贡献为 $\nu(\tan a_i-a_i)$。因此两次接合与一次接合的钟速平方积分之差为 $\nu(\tan x+2\tan b-2\tan a)=\frac{4\nu v^3(1+v^2)}{(1-v^2)^2}>0$，其中 $v=\tan b$；代入 $\tan(x/2)=2v/(1+v^2)$ 与 $a=x/2+b$ 即得。累计等值而平方积分分辨局部剖面。

`ARGUED` 若在同一参考时间上保留钟速分布，还能稳定恢复各腿的法线角长。记 $\mu$ 为参考时间测度 $dt$ 按钟速推送得到的分布；已知共同总时间 $T$ 时，由归一化累计分布乘 $\nu T$ 恢复下式。每腿上 $r=\nu\tan s$ 且 $dt=ds/\nu$，故变换 $y=\arctan(r/\nu)$ 后的累计读数为 $G(y)=\nu\mu([0,\nu\tan y])=\sum_i\min(y,a_i)$。

相同角长的重数等于 $G$ 在该角长处的斜率降幅。即使数据有误差，也可直接比较累计分布。将两组角长升序排列，必要时补零至相同个数 $n$。当 $a_j<b_j$ 时，在 $(a_j,b_j)$ 内 $G_a$ 的斜率至多为 $n-j$，$G_b$ 的斜率至少为 $n-j+1$。故 $\max_j|a_j-b_j|\le2\|G_a-G_b\|_\infty$。

即使两路线共端点、共参考总时间，系数 $2$ 也可取等。取两组三腿 $A(m,d)=(m-d,m-d,m+2d)$、$B(m,d)=(m-2d,m+d,m+d)$，角均为正锐角。它们同和 $3m$。累计差 $G_B-G_A$ 在 $m-2d,m-d,m+d,m+2d$ 上依次为 $0,-d,d,0$，第二个排序角相差 $2d$。令 $\phi=\log\cos$。两组的对数余弦和之差 $Q(m,d)$ 是 $\Delta_d^3\phi(m-2d)+\Delta_d^3\phi(m-d)$，其中 $\Delta_d$ 是步长为 $d$ 的前向差分。每项都是 $\phi^{(3)}$ 的三重积分，故 $\phi^{(3)}(t)=-2\sec^2t\tan t$ 保证 $Q$ 为负，并随中心严格递减。取 $M>m+4d$ 且 $M+2d<\pi/2$，连续性给出 $0<d'<d$，使 $Q(M,d')=Q(m,d)$。两路分别拼合 $A(m,d)$ 与 $B(M,d')$、$B(m,d)$ 与 $A(M,d')$，总角长与余弦乘积都相等。两段累计差支撑不交，故范数仍为 $d$，排序角长的最大差仍为 $2d$。

要实现这两条六腿路线，每步在四维中取单位出射方向，同时垂直于当前法线、锚法线和已有的入射方向。逐次接合在法线球上成直角，从固定起点到各顶点满足前缀余弦乘积律，因此上面的钟速公式逐腿成立。相同末端重叠允许用固定锚法线的正交变换配准两路线的末端。将两组中心与间隔取小，可把整条路线都放在一个正则逆 Gauss 图内。这一构造使用前缀乘积律，较强的任意连续子段乘积律仍适用于前面的两腿与三腿算例。

`ARGUED` 等距阈值间距为 $h$，最小和最大阈值夹住两路全部腿角。两路各有 $n$ 腿，升序角长为 $a_j,b_j$。若所有阈值上 $|G_a-G_b|\le e$，置 $k=n-j+1$、$p=\lfloor2e/h\rfloor$、$\delta=2e-ph$，有统一上界

$$
|a_j-b_j|\le h(p+2-1/j-1/k)+\delta/\min(j,k)<(p+2)h.
$$

两路各自距同一观测至多 $\varepsilon$ 时，取 $e=2\varepsilon$；归一化累计分布先乘共同的 $\nu T$。证明令 $x=a_j<y=b_j$、$F=G_b-G_a$。在 $(x,y)$ 内 $F'$ 至少为一。若其中首末网格点为 $M,N$，$q=(N-M)/h$，则 $qh\le F(N)-F(M)\le2e$。边缘斜率界给出 $j(M-x)\le(j-1)h+e+F(M)$、$k(y-N)\le(k-1)h+e-F(N)$。两项余量和至多 $2e-qh$，故 $y-x\le h(q+2-1/j-1/k)+(2e-qh)/\min(j,k)$，随 $q$ 不减，取 $q=p$ 即得。无网格点时差小于 $h$，对 $p\ge1$ 已够；$p=0$ 时同单元积分给出 $h(1-1/\max(j,k))+2e/\max(j,k)$，亦不超过所列界。交换两路处理另一符号。

只有一条腿时，最高阈值读出整个腿角，所以 $|a_1-b_1|\le e$；当阈值区间容纳两个相距 $e$ 的许可正角时即可取等。若区间为 $[0,e]$ 且只允许正角，$e$ 仅为上确界。例如腿角 $0.10,0.11$ 在阈值 $0.10,0.20,0.30$ 处的读数差为 $0,0.01,0.01$，所列一般界此时给出 $0.02$。零误差是 $e=0$ 的特例，界为 $h[(j-1)/j+(n-j)/(n-j+1)]$。给定相邻正阈值 $L,M,R$，第一路取 $j$ 个 $L+h/j$ 和 $n-j$ 个 $R$，第二路取 $j-1$ 个 $L$ 和 $n-j+1$ 个 $R-h/(n-j+1)$。两路总角相等，在 $M$ 均读 $nM-(j-1)h$，在其余阈值也同读，第 $j$ 个角达到该界。

即使共端点、共参考总时间，与腿数无关的系数 $p+2$ 仍锐。固定 $e/h$，取 $L=h$、$R=(p+3)h$、$W=R-L$、整数 $j>\max(1,W/(2h))$，置 $x=L+W/(2j)$、$y=R-W/(2j)$。两路分别取 $j$ 个 $x$、$j-1$ 个 $R$，以及 $j-1$ 个 $L$、$j$ 个 $y$。总角相等，$F$ 在 $[L,R]$ 外为零，在 $[x,y]$ 等于 $t-(L+R)/2$，两侧以斜率 $-(j-1)$ 连回零。所有阈值差至多 $ph/2\le e$，排序角差为 $W(1-1/j)$。$p=0$ 正好给出零误差下的 $2h(1-1/j)$。

共同端点还需配平余弦积。令 $\phi=\log\cos$。$F$ 关于中点为奇函数、左负右正，故 $Q=\int_L^R F\phi''<0$；减去中点的 $\phi''$ 得 $|Q|\le W^3\sup|\phi'''|$。在另一个单元 $[R+h,R+2h]$ 中心 $m$，分别添两腿 $(m,m)$ 与 $(m-u,m+u)$，$0\le u\le h/2$，保留网格读数及总角。因 $\phi''\le-1$，新增差连续地从零增至至少 $h^2/4$；固定 $p$、充分小 $h$ 时可抵消 $Q$。用上文的前缀乘积构造将两路放进同一正则逆 Gauss 图、配准端点，新增腿不改变原第 $j$ 个角差。令 $j$ 增大，即逼近系数 $p+2$，含零误差系数二。

`MODEL / ARGUED` 可用实际黎曼零点选定这个网格。冻结的经典 RH [@thm-ou-ch03-imported-rh] 给出 $\rho=1/2+i\gamma$。取 $\gamma>0$，Cayley 值 $(\rho-1)/\rho=(\gamma+i/2)/(\gamma-i/2)$ 的主半角是 $h(\gamma)=\arctan(1/(2\gamma))$。用它作为法线角度网格的间距。

给定目标高度 $T$，可从它的上方选取一个距离有界的实际纵坐标。第三章的零点计数写成 $N(t)=L(t)+O(\log t)$，其中 $L'(t)=(2\pi)^{-1}\log(t/(2\pi))$。若余项绝对值在充分大时至多为 $K\log t$，固定 $C>4\pi K$，则 $N(T+C)-N(T)>0$ 对充分大的 $T$ 成立。取其中一个 $\gamma\in(T,T+C]$。[第三章的零点计数](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

令目标误差为 $e_T=\alpha h(T)/2$，其中 $\alpha\ge0$ 固定，$p=\lfloor\alpha\rfloor$。由 $h'(t)=-2/(4t^2+1)$， 可得 $0\le h(T)-h(\gamma)\le C/(2T^2)$，故 $2e_T/h(\gamma)=\alpha+O_\alpha(T^{-1})$，且比值至少为 $\alpha$。因此最终仍在 $[p,p+1)$ 内，包括整数阈值；单侧零点选择保留台阶。

若锚点周围有半径 $R_*$ 的正则逆 Gauss 球，令 $h=h(\gamma)$、$j=\lfloor R_*/(4(p+5)h)\rfloor$。当 $T$ 充分大时，上述两路的总法线角至多为 $(2j+1)(p+5)h<R_*$。它们共享端点与参考总时间，并有采样差 $ph/2\le e_T$。第 $j$ 个排序角的差为 $(p+2)h(\gamma)(1-1/j)$，与目标上包络 $(p+2)h(T)$ 相差 $O(T^{-2})$。冻结定理提供零点的实部，计数余项控制高度选择，Cayley 半角给出具体法线钟的标定。[有理高度证书](appendix-a-actual-normal-frame-dynamics.md#ou-certified-cayley-clock-thresholds)

沿共同短弧闭合后，三根正交切向的平均初末内积就是归一化迹，不需实验室方向标记。正锐角三腿 $(x,y,z)$ 的总长为 $s$、余弦积为 $H$ 时，匹配两腿 $(p,q)$ 存在恰当 $s<\pi$、$\max(0,\cos s)<H\le\cos^2(s/2)$，由 $2H=\cos s+\cos(p-q)$ 得到。以 $A_1,A_2$ 记一次、两次转弯的主回转角，球面直角三角形的 $\tan(H_{uv}/2)=\tan(u/2)\tan(v/2)$ 及三腿扇形的两条垂直回转轴给出 $\cos^2(A_j/2)=2\prod_{v\in I_j}\cos^2(v/2)/(1+H)$，$I_1=(0,p,q),I_2=(x,y,z)$。[共同法线钟的完整迹差证明](#ou-matched-orthogonal-trace-separation)已给出所有这些匹配的 $A_1>A_2$。特别地，对 $(a,a)$ 与 $(x,b,b)$，主角差首项为 $(9-\sqrt{33})b^2/2$，平均内积差首项为 $4b^4$。取同一正零点高度并以 $b=\arctan(\log2/\gamma)$ 选腿，两路算术钟同读 $\cos(-\gamma\log H)$；第一枚正零点处平均内积差约 $2.28836\times10^{-5}$。选腿是实验接线，输运用圆联络。[全参数与逐边输运](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304486775) · [小弧展开与实际零点](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304397721)

`ARGUED / CERT` 若到实际圆弧体上比较，并允许两路的总法线角不同，上述判别还能保留多少？保持同一对端点，先配平闭路转角。取三腿的半角正切为 $1/20,1/15,1/3$，记各腿法线角的余弦为 $c_j$，端点重叠为 $H=\prod_jc_j=178752/226565$。两腿的角余弦取方程 $X^2-BX+H=0$ 的两根，其中 $B=\prod_j(1+c_j)/2-1-H=404683/226565$。两根都在 $(0,1)$ 内，代入上面的半角公式，两个闭路的归一化输运迹同为 $1214683/1215951$。实际体面与法线球在对应点有相同的切空间，沿这两条路线平行移动都满足 $V'=-N\langle N',V\rangle$。

实际路长也可配平。采用[实际体面输运](#ou-actual-body-holonomy-transport)的安装坐标。在三腿路线的第一接点，以法线、入射切线和后续两根正交余量为基，使环境空间第一轴在此基中的坐标为 $(0,\cos t,0,\sin t)$。两腿取短腿在前，并使接点的出射高度导数为零。匹配两端高度和重叠 $H$ 即可配准端点。将诱导线元逐腿积分，三腿减两腿的路长差在 $t=0.05$ 时为正，在 $t=0.055$ 时为负，全区间内导数严格为负。根处的共同路长约为 $0.233002135284$，两路总法线角仍相差约 $0.065788907116$。在超静态模型中同时以同一恒速出发，两路固有时相等，使用同一零点标记时端点相位也相等。闭路转角相同仍留下一项可测差异。取两端法线所定的直达单位切向量 $n$，则 $(U-U^T)/2$ 的轴向量沿此方向的分量平方，在两腿闭路为零，在三腿闭路为 $810000/19379421721$。把整个装置一起旋转仍保留这个读数。[路长的区间积分与三根基向量的逐边输运](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308436117)

两条等长、等迹路线的轴向读数可以用来选择谱制备。[三对零点的热读数](appendix-f-finite-cap-heat-traces.md#ou-short-lag-three-pair-heat)使用这对路线，配平同一输入的平方投影并比较两种制备的短窗功率。

要用 64 个原生门测量轴向分量，把体标架第三轴对准端点给出的参考方向。右卦一旦固定，各个左卦在体标架中给出相同的末端读数。记右卦符号为 $s$，施门后的归一化迹为 $r_s$。用 $-s_3/8$ 对八个读数加权，求和得到 $Y=\chi/3$。记两路共同的主旋转角为 $A$。两腿的旋转轴在端点参考方向的赤道面内，取正向的三腿旋转轴则有纬角 $\lambda=\arcsin\sqrt{405317/30313442}$。若两台仪器各自对端点参考轴最多偏装 $\eta$，且方位角可自由选择，则两根旋转轴所能呈现的纬角在 $\eta=\lambda/2\approx3.32005^\circ$ 处首次相遇。此时完整旋转矩阵和全部 64 个门读数都可以相同。低于此角，两路容许的 $Y$ 值之间的最小间隔为 $\sin A\,[\sin(\lambda-\eta)-\sin\eta]/3$。偏装三度时，只要八个原始读数各自的绝对误差小于 $0.00010392$，这个有向均值仍可分辨两路。[临界装夹和有向均值的锐误差半径](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308637440)

一枚由实际零点选出的两拍门也能量到这个角度边界。按升序取前十二个素数，用同一正零点上各相位余弦的符号选门。第 $142$ 个正零点选出左、右因子 $(-k,1)$。将同一道门分别接在两条路线末端，测得的原始四维迹都是对应路线旋子轴向分量的 $4w$ 倍，其中 $w$ 是共同实部，$s$ 是共同虚部模长。两端架分别可以绕轴自由转动，且各自倾斜至多 $\eta$。当 $0\le\eta<\lambda/2$ 时，两路允许的轴向分量最接近于纬度 $\eta$ 与 $\lambda-\eta$ 处。原始迹或其绝对值的最小间距均为 $4ws[\sin(\lambda-\eta)-\sin\eta]$。对齐时的间距约为 $0.01293011$ 个迹单位，到 $\eta=\lambda/2$ 时降为零。对每种可达两拍门，分别对两条纬线取方位均值，两均值之差的绝对值给出两读数区间间距的上界。四种轴向门达到上式，其余门的上界严格更小。偏装低于临界角时，第 $142$ 枚是首个选中上述最大间距门的正零点。[两条纬线的均值、全门上界与零点地址](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317417199)

第七个零点也能达到同一临界倾角，但需要在每台上复现路线并保持安装不动，分两次读门。把原两拍门的两个左因子取共轭并交换拍次，保留右因子。对同一闭路旋子 $(w,x,y,z)$，两道迹为 $2z(-w+J)$ 和 $2z(-w-J)$，其中 $J=z+x-y$。取和便消去未知方位。由于 $|J|<w$，两个绝对迹的和也只依赖 $|z|$（固定 $w$）。当 $0\le\eta\le\lambda/2$ 时，两路有符号或绝对迹报告的最小最大坐标差均为 $2ws[\sin(\lambda-\eta)-\sin\eta]$。各取最近纬线并选 $x-y=-z$ 即达到该距离。当 $\eta\ge\lambda/2$ 时，两台仍可采用临界处的共同姿态，两路报告的最小间距为零。偏轴 $3.25^\circ$ 时，单独的第一道门已可同读，合用两道仍有约 $0.00013649$ 个原始迹单位的间距。[推导、偏轴姿态和有理包围](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7323597678)

若两位观察者各自转动仪器，能否用方位变化完全消去这个差异？保留端点确定的有向单位轴 $n$，允许各自绕它转动标架。写两个闭路的单位四元数为 $(w,an+u)$ 与 $(w',a'n+v)$，其中 $u,v\perp n$。两个旋转在这类观察者下等价，当且仅当 $(w,a)=\pm(w',a')$，因为其余自由度仅为横向分量的方位。遍历方位后的最大射线重合幅度为 $M=|ww'+aa'|+\lVert u\rVert\lVert v\rVert$，最小算子距离为 $2\sqrt{1-M^2}$。对于这对等时路线，两个正标量的平方都是 $405000/405317$，轴坐标的平方分别为零和 $1/95626$。代入得最小算子距离约为 $0.006478447739$，即两种输运即使转到最接近的方位，也还差 $0.37118836^\circ$ 的相对旋转。允许固定端点轴的镜像也给出同一数值，因为一条路线的轴坐标为零。半转时反对称轴分量总为零，此时辨别端点轴倾角还要读取 $n^TUn$。[完整方位判据、半转情形与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312260811)

`ARGUED` 对于这两条已配准的闭路，端架理想对准时，怎样从一串点击判别是哪条路线？把旋子作用于最大纠缠对的一半，并投影到轴向旋子的 Choi 态，可将第 $54$ 个正零点所选门的二次读数化为两种点击率 $0,c$，其中 $c=1/95626$。对第 $142$ 个正零点所选的线性迹门，用受控四维作用的 Hadamard 读出，点击率为 $1/2,(1+b)/2$，其中 $b=w\sqrt c$、$w^2=405000/405317$、$w>0$。在理想仪器上，两路线先验相等时，要使最优判对率达到 $3/4$，直接投影最少需要 $66{,}283$ 次独立制备，居中线性迹最少需要 $174{,}151$ 次。[门的零点地址与仪器](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7325991363)

实际读出若以同一已知概率 $e$ 独立翻转每个输出位，原点击率 $p$ 变为 $e+(1-2e)p$。用 Hellinger 距离比较两路线的可分程度，投影的距离在 $0\le e<e_*$ 时更大，在 $e_*<e<1/2$ 时线性迹的距离更大，其中 $e_*\approx0.00000589008230$。把每个点击率换为角度 $\arcsin\sqrt p$ 即可求得交点，因为两分布的亲和度等于角差的余弦。若只知 $0\le e\le E$，整个实验中翻转率固定，投影的两种路线可以在 $E=c$ 首次产生相同的点击序列分布：第一路取 $e=c$，第二路取 $e=0$。同批另测一个理想情况下恒报零的参考输入，就能从总体参考点击率识别 $e$。只要 $E<1/2$，两路的信号与参考点击率之差分别为 $0$ 与 $(1-2e)c$。[已标定与待标定读出的分界及复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7326292356)

`CERT` 这点剩余转角能在一个由实际零点选门的实验中读出。把两条路线的横向旋轴投影对齐，用三腿输运乘以两腿输运的逆，取正实部的相对旋子 $r$。将这份配准同时施于双侧四元数门 $X\mapsto uX\bar v$ 的输出，其四维迹读数就是 $4\operatorname{Re}(ru)\operatorname{Re}(rv)$。按升序将前十二个素数分给两个门各自的左右三爻，取同一零点高度上相位余弦的符号。第 $142$ 个与第 $287$ 个正零点分别选出理想迹为 $0$ 和 $1$ 的门，配准后的读数约为 $0.01293004$ 与 $0.99298090$。两数差的一半约为 $0.49002543$，恰是这台仪器区分不同理想迹档的逐次绝对误差半径上确界。每次读数的误差小于此值就能区分，在边界上两门可报出同一个中点。前 $286$ 个零点所给门的最近半间距仍约为 $0.49021229$。这个实验固定端点轴与配准方位，保留了等时、同闭路主角的两条路线之间的实际标架差。[逐边输运、实际零点对与全部门的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314024108)

`CERT` 改用绝对迹时，固定端架的误差半径仍是 $0.49002543$ 左右，最早仍由前 $287$ 个零点达到。若两道门共用一个未知滚转角，最早前缀缩短到 $142$。写 $r=(c,x,y,z)$，以 $z$ 为已配准的有向端点轴分量，令 $h=\sqrt{x^2+y^2}$。滚转保留 $z$ 与 $h$。当横向两分量均为 $h/\sqrt2$ 时，第 $56$ 个零点的门达到绝对迹一档的读数下界，第 $142$ 个零点的门同时达到零档上界。此时两次读数各允许约 $0.49000902$ 的误差便能共报同值。这是所有滚转和可达门中的首次接触。固定同一读头，只改变允许的观察方位，已经会改变最早限制分辨率的零点对。[四个取等方位与实际门字](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7316703924)

`CERT` 若要分别测量两条路线本身，可以在两条路线末端接上同一道门，两次读数共用一个滚转角 $\theta$。依次试前五个正零点所选的门，前四道各有可使两条路线同读的方位。第五道的左、右因子为 $(1+i+j-k)/2$ 与 $1$。设两腿与三腿路线的旋子在配准方位分别为 $(w,s,0,0)$ 和 $(w,b,0,a)$。三腿减两腿的迹差为 $2w[a+(s-b)(\cos\theta+\sin\theta)]$，在 $\theta=5\pi/4$ 取最小值，约为 $0.00593466$。若两份读数各有小于 $0.00296733$ 个迹单位的误差，第五道门仍能在任意共同方位区分路线。让两次安装绕同一有向端点轴各自转动，最早保证区分的变为第七个正零点。它选出的门以 $-k$ 为右因子，读出两腿旋子的轴向分量为零，三腿迹的绝对值却始终超过 $0.00619006$。即使只保留大小，一次与两次正交接合在这道门上仍可分辨。[前七道门、逐边矩阵与安装容差](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7316703924)

在端点轴精确对准时，末端门还可以选择一个素数频率读数。固定整数 $m>1$，在零点高度 $\gamma$ 处以概率 $(1-s_3\cos(\gamma\log m))/8$ 选择右卦。八个右卦的均匀平均为零。按上述概率选门后舍去门标签，均值为 $(\chi/3)\cos(\gamma\log m)$。对这对等时等迹的闭路，两腿读数为零，三腿保留谐波。冻结的[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出 $\rho=1/2+i\gamma$，故 Landau 零点和中的 $m^{\rho-1/2}=e^{i\gamma\log m}$。纵坐标取自实际零点表，选门概率由仪器制备给定。对取正向的三腿路线，在前 512 枚正零点高度上求平均，$m=4$ 时约为 $-0.0001902340$，$m=6$ 时约为 $0.0000021690$。这个截断高度的 Landau 归一化将均值误差放大约 $1805.27$ 倍。[右卦均值、有限零点窗和极限素数幂权重](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308436117)

逐个零点调整方位，与让同一方位覆盖整份零点目录，是两种可以分别检验的配准要求。在这对等时闭路上保持路径固定，只把第二套读出标架绕端点轴转过 $\gamma\log2$。由冻结的[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)，$2^{\rho-1/2}=e^{i\gamma\log2}$ 提供这一方位的单位相位。令 $A=405000/405317$、$v=317/405317$、$B=\sqrt{v(v-1/95626)}$。同一仪器另有固定方位 $\phi$ 时，两份单位提升的内积为 $A+B\cos(\gamma\log2+\phi)$。每个零点可独立校准时，最小算子距离总为 $2\sqrt{1-(A+B)^2}$。只许校准一次时，由 Landau 在二的各次幂上的公式及 Weyl 判据，实际正零点按重数计的相位均匀分布。此时最坏距离的上确界为 $2\sqrt{1-(A-B)^2}\approx0.1116331954$，距离的均方根趋于 $2\sqrt{1-A^2-B^2/2}\approx0.0790770340$。

有限目录无需假定相位已经均匀。将相位除以整周后依次排列，连同首尾接缝取最大空隙 $G$。覆盖所有相位的最短弧占整周的 $1-G$，让弧中心对准最佳方向即可。因此前 $N$ 枚零点在同一校准下的最小最坏距离为 $2\sqrt{1-[A-B\cos(\pi G)]^2}$。取 $N=8,32,128$，依次约为 $0.09369970,0.10639892,0.11070843$。[实际零点的最大空隙与固定校准的误差](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312354323)

`ARGUED` 若仪器预先校准 $k$ 个方位，并按可见的零点标签选用一档，极限覆盖比例至少为 $\tau$ 时，其中 $0<\tau\le1$，所需的最小最坏距离为 $2\sqrt{1-[A+B\cos(\pi\tau/k)]^2}$。每档容差在圆上截出一段相位弧。若各段半宽为 $r$，并集总长至多 $2kr$。等间隔方位取 $r=\pi\tau/k$ 即达到所需覆盖率。实际零点按重数等分布，有限目录的弧段计数误差对弧端点一致趋零，所以每份目录另选这 $k$ 档也有同一极限。`CERT` 保留全部标签时，两档和四档的极限距离分别约为 $0.07908467$、$0.04315141$。 [有限套方位的覆盖证明与实际零点复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7316999727)

`MODEL` 给两档仪器的选档信息可以只有一位。把 $\gamma\log q$ 化到 $[0,2\pi)$，只报告它位于哪个半圆，每一组零点共用一个方位。`ARGUED` 当 $q=2$ 时，两组目标相位分别稠密于各自半圆，其最小覆盖半径均趋于 $\pi/2$。当 $q=3$ 时，固定频率的 Landau 公式和 Weyl 判据使两个素数相位在二维环面上联合等分布，每组里的目标相位都稠密于整圆。即使逐目录拟合两个方位，最坏角半径也趋于 $\pi$。因而两种一位读出的极限算子距离分别约为 $0.07908467$ 与 $0.11163320$。`CERT` 在前 128 枚零点上分别对各组取最大空隙，两种距离约为 $0.07590840$ 与 $0.11016882$。[实际零点上的半圆位、误判率与覆盖证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7318017198)

在起点取出发单位切向 $v$，在终点取沿行进方向的到达单位切向 $w$。将两者都投到端点张成平面的正交补，用由起点 $q_0$ 和指向终点的单位切向 $n$ 确定的定向，读有向面积 $D=\det(q_0,n,v,w)$。设首末角距为 $d$。将 $n=(q_m-\cos d\,q_0)/\sin d$ 代入，沿首末两腿分别展开 $v,w$，得到 $D=-\frac{\det(q_0,q_m,q_1,q_{m-1})}{\sin d\,\sin a_1\,\sin a_m}.$

两段时行列式的两个内点参数是同一个折点，$D=0$。三段时，逐段正交余量给出分子绝对值 $\sin a_1\sin a_2\sin a_3$，所以 $|D|=\sin a_2/\sin d$，可恢复中间腿。共同保定向转动保持 $D$，共同反射只改其符号。这个实验在两端各测一根切向，只报告一个标量。取 $\cos b=24/25$、$\sin b=7/25$，三段的 $|D|$ 约为 $0.32514$。两路报告的绝对误差各小于 $|D|/2$ 时必能分开，达到这个误差时可在两值的中点同读。

**只测首末两腿的大圆平面。** `MODEL / ARGUED`　在四元数空间的单位圆球面 $S^3$ 上，每一腿沿大圆弧行进。若每个转角都为直角，而扭转可以自由变化，观察者仍可用两张无向平面辨别一次和两次转弯。一次转弯的两个主角为 $0,\pi/2$。两次转弯时记三个腿长为 $x,y,z\in(0,\pi/2)$，两个中间顶点为 $u,v$。首末两平面分别有正交基 $(u,e)$ 与 $(v,f)$，其中 $e,f$ 为垂直于中腿平面的单位向量。两组基的内积矩阵为 $\operatorname{diag}(\cos y,e\cdot f)$。因此两个主角是 $y$ 和 $\beta=\arccos|e\cdot f|$，次序取决于扭转。

以最大主角作为平面间的误差。两路各有两张平面，若每张的误差至多为 $\eta$，每个主角的误差至多为 $2\eta$。将两种解释的线对放进相同的两个正交主平面，在每个主平面内对齐线对的角平分线，再平分对应线之间的角，即得到两种解释共用的读数。固定 $y$、允许任意扭转和共同正交换架时，两种解释首次可重合的逐平面误差是 $\min(y,\pi/2-y)/4$。若另对端点和钟施加限制，可取的扭转也会随之减少。

每张有向平面还给出两根虚单位轴。取由单位四元数组成的有向正交基 $(q,w)$，两轴为 $w\bar q$ 与 $\bar qw$。基在平面内旋转时两轴不变。若用单位四元数 $a,b$ 共同换架，令 $q\mapsto aq\bar b$、$w\mapsto aw\bar b$，则左轴由 $a$ 共轭，右轴由 $b$ 共轭。分别令 $l,r$ 为两张平面对应轴的内积，取 $E=(l^2+r^2)/2$。无向平面换向、共同双侧换架或交换左右手性均保持 $E$。在坐标 $u=1$、$v=\cos y+i\sin y$、$e=j$、$f=Uj+Vk$ 中，$U^2+V^2=1$，两读数为 $U\cos y\pm V\sin y$，允许共同换号或交换。于是一次转弯的 $E=0$，两次转弯的 $E=\cos^2y\cos^2\beta+\sin^2y\sin^2\beta>0$。取 $U=\sin y$ 时，两个主角余弦的平方和在两路都为一，双侧读数仍可辨路。[平面主角与双侧读数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7310923337)

让 $e,f$ 分别指向首末端点，三腿的逐腿余弦积为 $P=\cos x\cos y\cos z$，端点余弦为 $H=P+\sin x\sin z\,U$。记 $s=x+y+z$。若两腿 $p,q$ 与它匹配，则 $p+q=s$ 且 $\cos(p-q)=2H-\cos s$。例如取 $x=z$、$(\cos x,\sin x)=(99,20)/101$，并取 $(\cos y,\sin y)=(3,4)/5$、$U=4/5$。此时 $\cos s=12363/51005$、$H=31003/51005$，上式给出两个正锐角 $p,q$。两路可共用端点、总长及静态乘积时空中的恒速，首末平面的双侧能量分别为 $0$ 和 $288/625$。端点钟均为 $-\log H$，三腿的逐段加性钟比它大 $\log(31003/29403)$。

以 [@thm-ou-ch03-imported-rh] 给出的临界线为输入，令 $x=z=b=\arctan(\log 2/\gamma)$、$y=5b$、$U=\sin y$。两类观察量随角尺度有不同的主项。钟差为 $\log(1+\tan^2 b\tan(5b))=5b^3+O(b^5)$，而 $E=\tfrac12\sin^2(10b)=50b^2+O(b^4)$。另用 $160$ 位精度的 Arb 包络计算前 $1024$ 个正纵标，$200<\gamma<400$ 含第 $80$ 至 $202$ 个，$600<\gamma<1200$ 含第 $342$ 至 $813$ 个。在这两组各 $123$ 与 $472$ 个高度上，逐点区间计算给出 $0<s<\pi/2$ 及 $\cos s<2H-\cos s<1$，故两腿长度 $(s\pm\arccos(2H-\cos s))/2$ 均为正锐角。三腿路线的平均 $E$ 约为 $2.94045\cdot10^{-4}$ 与 $3.28086\cdot10^{-5}$，平均钟差约为 $7.57242\cdot10^{-8}$ 与 $2.81949\cdot10^{-9}$。[四维外积与零点区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7310994597)

`ARGUED` 为读出端点和总钟省去的方向，比较三腿顶点 $q_0,q_1,q_2,q_3$ 与合并路线 $q_0,q_2,q_3$，记 $t=\arccos(s_1s_2)$、$d=\arccos(s_1s_2s_3)$。从同一切标架出发，对各路线顶点 $v_0=q_0,\ldots,v_m=q_3$，逐短弧平行移动，再由直达弧返回 $q_0$。若 $P_{uv}$ 为短弧 Levi-Civita 输运，回转为 $F=P_{v_m v_0}\circ P_{v_{m-1}v_m}\circ\cdots\circ P_{v_0v_1}$。取 $n$ 为 $q_0q_3$ 初始单位切向，横向单位正交对 $e,f$ 满足 $e\times f=n$。交换入射与分析方向各测一次，取差的一半，得到

$$
\chi=\tfrac12(\langle f,Fe\rangle-\langle e,Ff\rangle)
=\frac{\det(q_0,q_1,q_2,q_3)}{2\sin d}.
$$

一次转弯的回转留在含 $n$ 的三角切平面，故其 $\chi=0$。对三段路线，沿 $q_0q_2$ 分解成两个三角回转。单位球上两腿为 $A,B$ 的直角三角形给出球面超额 $H$，其中 $\tan(H/2)=\sin A\sin B/[(1+\cos A)(1+\cos B)]$。在 $q_0$ 取正向基 $(E_1,E_2,E_3)$，令 $E_1$ 指向 $q_2$，$q_1$ 的 $E_2$ 分量为负。记 $\sigma=\operatorname{sgn}\det(q_0,q_1,q_2,q_3)$。两个回转依序绕 $E_3$ 与 $-\sigma E_2$，超额分别对应腿长 $(a_1,a_2)$ 与 $(t,a_3)$。把乘积旋子的虚部乘以其实部的两倍，再投影到 $n=(s_3\sin t\,E_1+\sigma\sin a_3\,E_3)/\sin d$，即得 $\chi=\sigma\sin a_1\sin a_2\sin a_3/(2\sin d)$。三个正交余量的模长积正是行列式的绝对值。

固定有序腿长，共同保向等距变换留下两个镜向类，由 $\chi$ 的符号区分。允许共同反射时两类合并，$|\chi|$ 仍可区分两种转弯数。固定首末参考方向时，$F\mapsto\chi$ 在算子范数下的增益恰为一，恢复行列式的增益为 $2\sin d$。两路的标量误差若各至多 $\eta$，恰在 $2\eta<|\chi|$ 时保证分离。等腿缩小为 $a$ 时，间距为 $a^2/(2\sqrt3)+o(a^2)$。例如令每腿余弦为 $3/5$，三个相继的正交余量取正取向，则 $\sin d\,\chi=32/125$，一次转弯时为零。

取实际圆弧体上已配平实际长度与闭路主转角 $A$ 的两腿、三腿制备，各装一台八通道读头。若每台仪器各给八个读数加上自己的未知常数，还能读出哪些差异？参照端点方向，两条有向旋转轴的纬度分别为零与 $\lambda=\arcsin\sqrt{405317/30313442}$。每条路线的八个右卦共用一次固定装夹，允许各仪器独立偏装至多 $\eta<\lambda/2$，方位任意。左卦只重复同一读数。$s$ 与 $-s$ 两个右卦的归一化迹相减时，共同偏置抵消。若每个地址另有绝对闭误差 $e$，`ARGUED` 两组报告首次可能相同的误差半径为 $e_*=\frac{\sin A}{6}\big[\sin(\lambda-\eta)-\sin\eta+\cos\eta-\cos(\lambda-\eta)\big].$

固定装夹时，调节两台仪器的相对偏置，可把八个逐地址差值的最大绝对值降至其极差的一半。两份报告各可承担剩余差值的一半，所以逐读数的临界误差为该极差的四分之一，再对装夹取最小值。让两轴的水平投影同向、沿一根原生横轴安装，并让两份报告的偏置差把极值区间移到零的两侧，就能取等。准确配准与各偏装 $3^\circ$ 时，临界半径分别约为 $0.0011400160$ 与 $0.0001099585$。即使零点偏置完全未知，八个有标签的读数能容许的误差仍是仅用带符号均值时的 $1+\tan(\lambda/2)$ 倍。[等时路线及末端门](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308436117) · [全装夹下界、取等姿态及逐门复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7309862199)

若各台偏置的绝对值至多为 $B$，容许同一份报告的逐读数误差会怎样变化？写 $a=\eta$、$b=\lambda-\eta$、$w=(1-\cos A)/6$、$B_* = w(\sin 2b-\sin 2a)/2$。在全部 $0\le\eta<\lambda/2$ 上，临界误差恰为 $e_*+\max(0,B_*-B)$。偏置预算每增加一单位，临界误差便减少一单位，直到达到 $e_*$。取等要求两轴分别到达纬角 $a,b$，水平投影同向沿一根有向横坐标轴。在这四种安装中，八个地址差的极值中点都是 $-2B_*$。两台取相对偏置 $\min(2B,2B_*)$ 即可达到上述半径。其余安装可用一对第三爻相同的右卦控制最负读数，或由相反右卦的差检出更大的纬向信号。准确配准且每台零点预算为 $10^{-5}$ 时，逐读数临界误差约为 $0.00115995933488472$。[有限偏置预算与四个取等方位](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310185638) · [全部偏装角与方位的推导及矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310740826)

若两台仪器的正增益也可在 $[g_-,g_+]$ 中独立变化，四对相反地址的差还能检验刻度。保留每一对差的一半，共同偏置消去。对符号三元组 $s$，理想半差为 $-ug\,s\cdot m$，其中 $u=\sin A/3$，$m$ 为有向单位旋转轴。因而两路在四对地址上的最大半差之差为 $u\|g_2m_2-g_1m_1\|_1$。置 $g_*=\min(g_+,g_-\cos a/\cos b)$。各个原始读数独立容许闭误差时，四个半差都能共报的临界原误差是 $u[g_-(\cos a-\sin a)+g_*(\sin b-\cos b)]/2$。取两轴纬角 $a,b$，让水平投影同向沿一根横坐标轴，再选增益 $g_-,g_*$ 即可取等。第二台的增益足以配平两条水平投影后，半径只取决于轴向差。准确配准时，四个半差在增益比约 $1.00675323$ 处达到这一下限。若保留全部八个地址，现在允许每台仪器在八个地址上共用任意固定的加性偏置。只翻转第三个符号也能检出两路之差。令 $\kappa=2w/u$。将上式中的 $\cos a/\cos b$ 换成 $\cos a(1+\kappa\sin a)/[\cos b(1+\kappa\sin b)]$，便得每个亚临界偏角下八个原始读数的临界误差。准确配准时，增益转折提前到 $1.00350683$。例如增益在 $[1,1.01]$ 内时，八个原始读数与四个半差可承受的临界误差分别约为 $0.00111134$ 与 $0.00108479$。[两道全域下界与取等的刻度设置](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310901904) · [八个地址改变增益转折的原因](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7311011495)

如果两腿读头的第三轴固定在端点方向，只让三腿读头偏装，两个读头何时会把同一钟读数下的不同输运报成一样？设 $q=(1-\cos A)/3$。若偏装至多 $\eta<\lambda$，三腿旋轴在读头内的纬度至少为 $\lambda-\eta$。保留前两个爻，翻转第三爻，再作半差。两台的常偏置和固定读头的贡献都抵消。取前两个爻与三腿旋轴的横向分量反号，得到两份无测量误差报告的最大范数半距下界 $\sin(\lambda-\eta)[u+q\cos(\lambda-\eta)]/2$，其中两台的增益都至少为一。到 $\eta=\lambda$ 时，绕一根横轴便可把两个旋轴移到各自读头内相同的有向坐标，单位增益和零偏置使八项严格同读。因此单侧偏装使分辨半距首次降到零的角度恰为 $\lambda$，约 $6.640106^\circ$。当 $\tan(\eta/2)=1/32$ 时，`CERT` 半距大于 $0.000511375987162$ 个归一化门迹单位，所以每台逐读数误差至多 $0.0005$ 仍能分开。这个界使用同一路线的八个地址共用一次装夹。 [单侧装夹的严格界和复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313121125)

[首末切向的计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299256624) · [标架回转的计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7299254770)

### 用切向探头区分闭路旋转 {#ou-native-tangent-probe-calibration}

在共同基点配准右手基，闭路输运记为 $U,V\in SO(3)$，单位切向回返读数为 $h_v(U)=v^TUv$。原生符号三元组 $s\in\{-1,1\}^3$ 给出 $r_s(U)=\operatorname{tr}(R_sU)/3$，$R_s=(ss^T-I+[s]_\times)/2$、$[s]_\times w=s\times w$。分别以 $s_i,s_js_k$ 作八数均值的权重，取出对应非对角元的反对称及对称部分。因此八数同读恰当 $E=U-V$ 对角。由 $E=U(I-U^TV)$ 和三维旋转有固定轴，若 $d=\|E\|_2>0$，奇异值为 $d,d,0$，对角矩阵的两个非零元绝对值均为 $d$。

记 $x_i=v_i^2$。在八个原生读数都相同且 $d>0$ 的旋转对中，$|h_v(U)-h_v(V)|/d$ 的最小值为 $\min_{i<j}|x_i-x_j|$。任取两个不同坐标的权重，加上任意正负号再求和，其绝对值至少为这个间隔，而绕相应坐标轴的两个半转恰好达到它。将权重排为 $x\le y\le z$，相邻间隔若都至少为 $g$，就有 $1=x+y+z\ge3x+3g$。所以探头能保证的最大比值为 $1/3$，恰在平方坐标取 $(0,1/3,2/3)$ 的排列时达到。一个最优方向为 $v=(0,1,\sqrt2)/\sqrt3$。

采用这个方向，若两路在每个原生右卦上的读数差至多为 $\epsilon$，第九个读数之差至多为 $\eta$，则 $\lVert U-V\rVert_2\le3\eta+15\sqrt2\,\epsilon$。这个界允许九个读数均带误差，其中只对八个原生读数完全相同的情形给出锐系数。两路端点钟即使同读，仍可在共同标架中用这组探头比较绕行输运。[符号均值与旋转的同读情形](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307046165) · [稳定性推导与误差的精确核对](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307885626)

若两条路线可以各自调节仪器刻度，需要几根切向探头才能恢复完整旋转？令八个右卦的读数为 $y_s=b+g r_s(U)$，探头读数为 $b+g v^TUv$，其中 $g>0$ 与零点 $b$ 在一次实验内固定。八数的均值给出 $b$，前述符号加权均值给出 $gU$ 的六个非对角元。沿 $e_1,e_2$ 各测一次，扣去零点即补全前两列 $a_1,a_2$。第一列的长度给出 $g$，旋转的三列依次为 $a_1/g,a_2/g,(a_1\times a_2)/g^2$。这两根探头也是最少的。恒等旋转与三个坐标半转的八个原生读数均为零点，一根探头扣除零点后的读数只有正、负、零三种情形，四个旋转中总有两个可由正增益调到同读。

`ARGUED` 设两份理想报告的十个读数逐一相差至多 $\delta$，写 $D=gU-hV$。对上述两根坐标探头，有锐界 $\lVert D\rVert_2\le4\delta$。相对旋转在垂直于其转轴的平面上给出两个相等的最大奇异值，故从 $D$ 或其转置中取前两列都保留算子范数。两组已知列的算子范数平方取平均，得到原始读数差的凸函数。将 $\delta$ 归一化为一，八个原生差读数因三次符号系数为零而受一个超平面约束。该截面有七十个顶点，与两个探头的端点合出二百八十种情况，逐个代入二阶 Gram 矩阵，平均值均不超过十六。取 $U=I,g=1$，令 $V$ 绕 $(1,-1,0)/\sqrt2$ 半转且 $h=3$，零点相同。此时每个原生差读数为 $s_1s_2$，两根探头的差都为一，矩阵差的算子范数恰为四。若两台仪器的增益均至少为 $g_0>0$，由 $\lVert D\rVert_2^2=(g-h)^2+gh\lVert U-V\rVert_2^2$ 得 $\lVert U-V\rVert_2\le4\delta/g_0$。[有理顶点证书与取等的半转](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7311423548)

若探头只安装一次，两条路线可能共用同一个未知偏角。允许偏装多少，仍能把所有原生同读的旋转对分开？失去分辨的方向落在六个大圆 $v_i=\pm v_j$ 上。把名义方向各坐标的绝对值排为 $a\le b\le c$，到最近大圆的角距离为 $\arcsin(\min(b-a,c-b)/\sqrt2)$。若较小的间隔是 $m$，则 $1\ge a^2+(a+m)^2+(a+2m)^2\ge5m^2$。最大的临界角为 $r_*=\arcsin(1/\sqrt{10})$，名义方向取 $(0,1,2)/\sqrt5$ 的带符号排列时达到。偏角严格小于 $r_*$ 就能保证分辨。到临界角时，探头可以指向 $(0,1,1)/\sqrt2$，绕第二、第三坐标轴的两个半转在此同读。若相对这一最优安装的共同偏角至多为 $\delta<r_*$，每个因子 $|v_i\pm v_j|$ 均至少为 $\sqrt2\sin(r_*-\delta)$。故对原生读数相同的两路，第九读数之差至少保留算子距离的 $2\sin^2(r_*-\delta)$ 倍。

已知安装角的容差时，可以把探头转到保留读数幅度最多的方向。例如，设仪器对每个正零点高度 $\gamma$ 的标定偏角预算为 $\delta(\gamma)=\arctan(\log16/\gamma)$。最大球帽出现在第一枚正零点 $\gamma_1$，所以为它优化的同一安装给出全体正零点上的最优统一保证。令 $d=\log16/\gamma_1$，取名义方向 $(0,\sin\theta,\cos\theta)$，其中 $\tan\theta=(1-\sqrt2\,d)/(\sqrt2-d)$。在这个偏角预算下，两个限制读数幅度的探头都在同一坐标平面内，向相反方向偏转，较小的平方坐标间隔分别为 $\sin^2(\theta-\delta)$ 和 $\cos(2(\theta+\delta))$。令二者相等即得上述方向。全域最优安装可以取在此平面内，因为对两组间隔指定下界得到的两个圆锥是凸的，且对第一坐标变号对称。将球帽中心与其镜像平均再归一化，保留了对每个支撑半空间的余量。最优角约为 $30.67792^\circ$，第九读数差与算子距离之比的锐下界约为 $0.11230725$，反演误差增益约为 $8.90414$。此处素数幂和零点高度给出仪器的角度标定。[球帽优化、接触方向与第一零点的复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308957432)

若每次试验前分别装回探头，同一偏角预算会给出不同结论。名义方向取 $(0,1,2)/\sqrt5$，沿 $(0,2,-1)/\sqrt5$ 正反各偏装 $2\arctan(1/20)$。两个实际方向的第二坐标平方为 $x_\pm=(399\pm80)^2/(5\cdot401^2)$。绕第二坐标轴取两个旋转，正弦相同且为正，余弦依次为 $\pm c$，其中 $c=(x_+-x_-)/(2-x_+-x_-)$。八个原生读数相同。余弦为正时取 $x_-$，余弦为负时取 $x_+$，由 $x_-+(1-x_-)c=x_+-(1-x_+)c$，第九读数也相同。两次输运的算子距离为 $31920/159601$。名义方向只要有一个平方坐标严格介于零与一之间，任意小的独立偏装都能用同一构造产生同读。名义方向若落在坐标轴上，精确安装时就有不可区分的两个半转。[临界偏角、独立装夹与一种素数幂钟标定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308214542)

### 同一正法线钟下的有向分辨 {#ou-mirror-normal-loop-probe}

`ARGUED` 闭路的逐边钟相同，末态仍可能被一根有向探针分开。取法线 $N=(1,7,0,0)/\sqrt{50}$、$P=(7,49,24,32)/(9\sqrt{50})$、$Q=(7,49,-32,24)/(9\sqrt{50})$。把短弧 $N\to P\to Q\to N$ 和它的 $k$ 坐标镜像沿逆 Gauss 图拉回体面。三段法线内积依次为 $7/9,49/81,7/9$，整段留在正则带。逐边双侧旋子相乘后固定 $T=(7,-1,0,0)/\sqrt{50}$，在 $j,k$ 平面旋转 $\pm\theta$，其中 $(\cos\theta,\sin\theta)=(63/65,16/65)$。因此同一 $j$ 初态在两路有相同的逐边法线钟和姿态钟，末态的 $k$ 分量却相反。

在每一路，允许未知单位切向 $q$ 落在同一个球帽 $\langle j,q\rangle\ge\cos r$，其中 $0\le r\le\theta$。所有逐边姿态内积仍在 $(0,1)$。两类可分别选取未知初态。固定的 $k$ 探针将两类理想读数各自限制在 $[\sin(\theta-r),1]$ 和 $[-1,-\sin(\theta-r)]$。镜像初态 $\cos r\,j\mp\sin r\,k$ 给出这两个最近端点，同时有相同的逐边双钟。它们的末态差仅沿 $k$，所以任何单个线性单位探针的最坏间距都至多为 $2\sin(\theta-r)$。按每份报告的绝对误差计，误差小于 $\sin(\theta-r)$ 时可严格分辨，取等时两路可共报中点。取 $(\cos r,\sin r)=(99/101,20/101)$，这个锐误差半径为 $324/6565$。在 $r=\theta$，两个最坏初态给出相同的完整末态与逐边双钟。

在临界球帽 $r=\theta$，若每份末态读数容许绝对误差 $\epsilon$，一次有向初姿参考可以恢复路线的分辨。记 $c=\cos\theta$、$s=\sin\theta$，把每路真实初态写为 $q_\sigma=t_\sigma T+x_\sigma j+z_\sigma k$，其中 $x_\sigma\ge c$、$\sigma=\pm1$。末态读数是 $\sigma s x_\sigma+c z_\sigma$。当 $0\le\epsilon<cs$，末态共报要求 $z_--z_+\ge2\xi$，其中 $\xi=s-\epsilon/c$。两初态的球面角距至少为 $2\arcsin\xi$。两有向纬角 $\arcsin z_\sigma$ 的差也至少为此值，因为给定正弦值之差时，以零为中心的区间使反正弦增量最小。

取 $q_\sigma=cj+\sqrt{s^2-\xi^2}\,T-\sigma\xi k$ 即达到界。镜像保持每段的两种时钟，末态读数 $\pm\epsilon$ 可共报零。因此单次有向纬角参考可保证判路，当且仅当每份角误差 $\eta<\arcsin(s-\epsilon/c)$。完整初姿采用球面角误差时有相同阈值。$\epsilon=0$ 给出锐角误差界 $\theta$。无向极角在取等对上相同。若 $\epsilon\ge cs$，取 $z_+=z_-=0$，两路可用同一个初姿共报。 [取等构造与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7307315570)

`MODEL` 可另将有向读数 $y$ 配准为素数窗心 $t(y)=\log[(19683/2401)(1+y/64)]$。在正半轴上读 $W(y)=\sum_{n\ge2}\Lambda(n)K(\log n-t(y))/\sqrt n$。核在 $15/16\le e^v\le17/16$ 内取 $K(v)=(1-(16(e^v-1))^2)^6$，其余处取零。对 $-1\le y\le1$，窗内只有 $8=2^3$，加权窗值随 $y$ 严格递减。`CERT` 取 $(\cos r,\sin r)=(99/101,20/101)$ 的那一对镜像初态，误差前的读数为 $y=\pm324/6565$，相应窗值相差 $0.012192358$ 至 $0.012192359$ 个原加权单位。临界球帽 $r=\theta$ 的零误差末态碰撞给出同一个窗心。由[经典黎曼猜想的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个非平凡零点都可写成 $\rho=1/2+i\gamma$，其中 $\gamma\in\mathbb R$。因此显式公式中的归一化因子 $e^{(\rho-1/2)t}=e^{i\gamma t}$ 为纯相位。这里的数值界由素数侧直接求和，体面输运也可独立推得。把同一台仪器的读数接到窗心所需的配准仍是物理输入。[输运、取等与实际素数幂的复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306091657)

## 隐藏门地址时的单端点击 {#ou-transport-hidden-port-clicks}

`MODEL` 固定单位球面顶点 $e_1,(\cos(rx),\sin(rx),0),(\cos(rx)\cos x,\sin(rx)\cos x,\sin x)$，$r>0$ 固定、$x\downarrow0$。比较两腿直角折路与首末短弧，将切向输运扩展为携带法向的三维旋转，以各矩阵元平方作输入列到输出行的条件概率。每块独立均匀抽两个三循环地址，分别重排输入、输出；给定地址，块内制备独立，观察者选一个输入端，读一个输出点击，块间重抽地址。单次点击两路均匀；完整九项概率表则折路有零项而直路全正。[精确表](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304783614)

`ARGUED` 记一块 $m$ 次点击的 $H_m^2=1-\sum_y\sqrt{P_D(y)P_B(y)}$。两个不同循环偏移只能表示一次稀有跳转；$m\ge3$ 时，一个偏离众数的偏移在首阶指出公共偏移及跳转方向。另一潜在偏移需至少两次稀有跳转，可贡献 $O(x^4)$ 质量，但两路的质量差仅为 $O(x^6)$。每方向跳转概率首项为 $(1+r^2)x^2/3$，两路差依次为 $5r^2x^4/12,-7r^2x^4/12$。二点击先相加再平方，三点击以上分别平方相加；用质量 $q$、差 $\delta=o(q)$ 的贡献 $\delta^2/(8q)$，得固定 $m\ge2$ 下 $H_m^2/(mx^6)$ 的极限为 $r^4/[192(1+r^2)]$ 乘以 $m=2$ 时的一、$m\ge3$ 时的 $37$。输入端可依此前点击确定性选择；单点击块任意多个仍无信息，非平凡辨识所需总点击数为 $x^{-6}$ 阶。[固定块长证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304887337)

若同一地址下每个输入端取 $L$ 次且 $Lx^2\to c>0$，用偏移众数估计公共偏移，再检验三个指定方向都出现，给出

$$
\liminf_{x\downarrow0}\frac{H_{\rm block}^2}{3Lx^4}\ge\frac{r^2}{24}(1-e^{-cr^2})(1-e^{-c}).
$$

直路两强方向出现概率趋于 $1-e^{-cr^2},1-e^{-c}$，第三方向每块概率为 $cr^2x^2/4+o(x^2)$；真实偏移下折路缺第三方向。众数错判可能造成有限块误报，但在此标度比 $x$ 的任意正次幂更快衰减。即使给地址，单点击条件 TV 至多 $\sin^2(rx)\sin^2x$；逐次耦合匹配历史使 $N=o(x^{-4})$ 时总 TV 趋零。因此这套制备所需总点击数恰为 $x^{-4}$ 阶。[保持时长与样本数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304958627)

等腿 $r=1$ 时可保留完整块系数。置 $u=1-e^{-2c},s=2c/(e^{2c}-1)$，$K=1+\operatorname{Binomial}(2,s)$、$J\mid K\sim\operatorname{Binomial}(K,1/2)$。三无向边都出现时，弱边首阶只出现一次；其余边总次数各趋于均值 $2c$ 的泊松律，条件非空时单次概率为 $s$。在 $K$ 条单次边中，$J$ 条方向为折路容许，首阶记录比为 $P_B/P_D=4J/K$，故 $H_{\rm block}^2/(3Lx^4)\to u^2\mathbb E[(1-2\sqrt{J/K})^2]/12$。$c=1/4,1,3$ 分别保留已知地址均匀轮询系数 $1/12$ 的 $7.7823\%,57.1172\%,98.2811\%$；先取小弧极限再增大 $c$，比例趋一。[等腿计数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7305023713)

`MODEL` 每点击独立误读到另两个端口的概率各为 $q$ 时，$p$ 变为 $q+(1-3q)p$。固定 $c>0,0\le q\le q_0<1/3$，等腿完整块每点击平方赫林格距离与 $x^8/(q+x^4)$ 同阶；固定正误读率使总点击数为 $x^{-8}$ 阶。若 $q/x^4\to\lambda<\infty$，系数为 $u^2\mathbb E[(\sqrt{\lambda+1/4}-\sqrt{\lambda+J/K})^2]/3$，$\lambda=0$ 恢复无背景值。[误读界与极限](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7305278182)

## 沿路径积分的端点钟 {#ou-arc-body-path-integral-clock}

`MODEL` 取实际边界的因果坐标 $U(u)=(1+\sqrt2\sin(\sqrt2u))/2$。沿 $U$ 严格增加的分段光滑路径 $\gamma:A\to B$，把每一段的有向时间增量定义为 $dU$。若 $s$ 是实际弧长，则 总读数为 $\int_\gamma dU=U(B)-U(A)$，局部速率为 $dU/ds=\cos(\sqrt2u)\,du/ds$。

沿未来方向的子午线有 $du/ds=1$。方位角正在变化的斜行段上，$0<du/ds<1$。每单位弧长的时间增量可以随所在区域和行进方向改变。同起点、同终点的所有这类路径共享总读数，经过正交接头时只须把各段积分相加。[实际边界的因果坐标](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection)

`ARGUED` 这个钟也可直接比较一次与两次正交。于全测地的经纬截面取 $x(u)=\int_{u_0}^u dw/f(w)$。截面度规成为 $f(u)^2(dx^2+d\varphi^2)$，所以在 $(x,\varphi)$ 图中可用平面斜率检验直角。从 $(0,0)$ 到 $(D,0)$，取充分小的 $D>0$。一次折行依次用斜率 $1,-1$，各占 $x$ 增量 $D/2$。两次折行依次用斜率 $2,-1/2,2$，分别占 $D/10,4D/5,D/10$。两套方位角增量都恰好相消，每一对相邻斜率的积都是 $-1$。所有腿的 $x$ 都严格增加，因而 $U$ 严格增加。斜率为 $m$ 的腿有 $dU/ds=\cos(\sqrt2u)/\sqrt{1+m^2}$。两路在靠近起点的同一 $u$ 处分别以分母 $\sqrt2$、$\sqrt5$ 累积时间，全程却同为 $U(B)-U(A)$。

两路输运角仍可区分。令方位角为 $\varphi_1(x),\varphi_2(x)$，端点皆为零，分部积分给出角差 $\int_0^D f''(u(x))f(u(x))[\varphi_1(x)-\varphi_2(x)]dx$。第一路有向面积为 $D^2/4$，第二路关于中点反对称、积分零，故角差为 $f''(u_0)f(u_0)D^2/4+O(D^3)$。正则边界上该首项系数负，充分小时仍分离。[实际截面联络](#ou-actual-body-holonomy-transport)

一般地，可拼接相加且同端点等时的钟，从共同起点定义每个可达点的累计读数 $F$，续接即得两可达点间读数为 $F$ 之差；若用光滑一形式表示，它就是 $dF$。在此正则图内让共同终点变化，[一次与两次直角折行的局部判据](appendix-a-actual-body-transport.md#ou-conformal-right-join-clock)完整刻画这样的 $F$。下文腰部折返会返回原 $u$，单调时间另取静态乘积的坐标 $t$，随行钟积为 $\int\sqrt{1-v(t)^2/c^2}\,dt$，$v(t)$ 为实际空间速率。

### 完整钟速曲线能识别几个直角？ {#ou-body-equal-clock-rate-geodesics}

`ARGUED` 在实际边界正则二维截面上以弧长 $s$ 参数化，点号指 $s$ 导数，接头取单侧导数。因果坐标和单位速率条件恢复 $u=\frac1{\sqrt2}\arcsin\frac{2U-1}{\sqrt2}$、$\dot u=\dot U/\cos(\sqrt2u)$、$f(u)|\dot\varphi|=\sqrt{1-\dot u^2}$。未定的是方位速度符号；即使端点已知，该符号也可改变直角接头数目。

取充分小 $a>0$，置 $p=f(a)/\sqrt2$。因 $f(3a)\to f(0)>f(0)/\sqrt2$、$f$ 随 $|u|$ 严格递减，$|u|\le3a$ 上有 $f>p$。于是 $H(u)=p/[f(u)\sqrt{f(u)^2-p^2}]$ 正、偶且随 $|u|$ 严增。记 $I=\int_{-a}^aH$，等长区间 $[a,3a]$ 的积分较大，故恰有一个 $a<b<3a$ 满足 $\int_a^bH=I$，对称性亦给 $\int_{-b}^{-a}H=I$。

从 $(-b,0)$ 出发，在 $-b,-a,a,b$ 划出的三段上取 $d\varphi/du=\sigma H$。路线 $\Gamma_1$ 的符号依次为 $(+,+,-)$，路线 $\Gamma_2$ 为 $(+,-,+)$。三段的方位增量绝对值都是 $I$，两路同到 $(b,I)$。每个定号段满足 Clairaut 方程 $f^2\dot\varphi=\sigma p$ 与 $\dot u=\sqrt{1-p^2/f^2}>0$。求导得 $\ddot u=ff'\dot\varphi^2$，故这些段是实际全测地截面上的内在测地线。取小 $a$ 可使各段任意短。在 $u=\pm a$，两种单位切向量在 $(e_1,e_2)$ 标架中的分量为 $(1,\pm1)/\sqrt2$，内积为零。$\Gamma_1$ 平滑穿过 $-a$，只在 $a$ 转直角。$\Gamma_2$ 在两处各转一个直角。

两路从同一 $u$ 出发，且 $ds/du=(1-p^2/f^2)^{-1/2}$ 相同，因此总长及整个弧长区间上的 $u(s)$、$U(s)$、$\dot U(s)>0$ 均相同，包括接头两侧的钟速。只用这对端点计算的 AXIOM-Ω 读数也相同。在静态乘积时空 $-c^2dt^2+g_B$ 内，约定瞬时转向、全程以相同实际速率 $0<v<c$ 行进，则每走过弧长 $s$，两路的外加经过时间都是 $t(s)=s/v$，随行钟的固有时都是 $\tau(s)=(s/v)\sqrt{1-v^2/c^2}$。另一个短测地线构造同时配平总长与法向钟乘积。[内在测地线上的等时构造](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)

`ARGUED` 两路从 $A=(-b,0)$ 到 $B=(b,I)$ 的全程都用起点法线 $N_A$ 作参考。固定起点的钟读 $\Phi_A=-\log q$，其中 $\beta=\sqrt2 b$，法线内积为 $q(u,\varphi)=N_A\cdot N=-\sin\beta\sin(\sqrt2u)+\cos\beta\cos(\sqrt2u)\cos\varphi.$

两路上均有 $|u|\le b<3a$、$0\le\varphi\le2I=O(a)$，故 $a\to0$ 时 $q$ 一致趋于 $1$。充分小的 $a$ 使全程 $q>0$，又因 $q(A)=1$，两路的积分都是 $\int_{\Gamma_j}d\Phi_A=-\log q(B)$。这里积分的是势函数的有符号增量。逐段重置的钟会在接头处更换参考法线。[固定起点的法线钟](#ou-body-normal-right-join-transport)

记 $\Phi_j(s)=\Phi_A(\Gamma_j(s))$。两路在弧长 $s_C$ 处分岔于 $C=(-a,I)$。出射时均有 $\dot u=1/\sqrt2$，而 $\dot\varphi$ 分别为 $+p/f(a)^2$ 和 $-p/f(a)^2$。对 $-\dot q/q$ 作差，子午项抵消，出射弧长钟速之差为

$$
\dot\Phi_1(s_C^+)-\dot\Phi_2(s_C^+)
=\frac{2p\cos\beta\cos(\sqrt2a)\sin I}{f(a)^2q(C)}>0.
$$

由 $H=1/f(0)+O(a^2)$ 和三段积分相等，得 $I=2a/f(0)+O(a^3)$、$b=3a+O(a^3)$。代入 $d\Phi_A/du=-(q_u+\sigma Hq_\varphi)/q$，两路在 $C$ 的出射导数依次为 $(4\pm2/f(0)^2)a+O(a^3)$。乘以 $\dot u=1/\sqrt2$ 即得弧长钟速。因 $f(0)=(\sqrt2-1)/2$，$\Gamma_1$ 的读数上升，$\Gamma_2$ 的读数下降。

$ds/du$ 与 $H$ 均为偶函数，故腰部 $u=0$ 是共同的弧长中点，坐标钟均读 $U=1/2$，两路的方位角分别为 $3I/2$ 和 $I/2$。此处 $q=\cos\beta\cos\varphi$，法线钟的读数差为

$$
\Delta=\log\frac{\cos(I/2)}{\cos(3I/2)}
=-\log(2\cos I-1)>0\qquad(0<I<\pi/3).
$$

小角度下 $\Delta=I^2+O(I^4)$。对这两条已知路线，在腰部精确取样一次，绝对误差至多为 $\varepsilon$ 时，恰在 $\varepsilon<\Delta/2$ 可保证辨别路线。取等号时两路都能报告两个读数的中点。沿递增的 $U$ 确定 $u$ 后，$q$ 就确定了 $\cos\varphi$。在已知的定向范围 $[0,2I]\subset[0,\pi)$ 上，余弦严格递减，故完整读数曲线还原各段的方位角及其变化的符号。若未指定方位正向，反射 $\varphi\mapsto-\varphi$ 保持两种钟的读数。

在共同参考点 $(-a,I)$，沿 $e_2$ 读取出射单位切向量，依次得到 $+1/\sqrt2$ 和 $-1/\sqrt2$，间距为 $\sqrt2$。闭绝对误差界为 $\varepsilon$ 时，恰在 $\varepsilon<1/\sqrt2$ 可保证区分，临界时两路都能报告零。在共同终点沿 $e_2$ 读取入射切向量，则分别得到 $-p/f(b)$ 和 $+p/f(b)$。

若改为沿路平行输运同一向量，写 $Q(u)=\arccos(p/f(u))$，则 $Q'=f'H$。每段输运角 $-\int f'\,d\varphi$ 等于 $-\sigma\Delta Q$。$Q$ 为偶函数且 $Q(a)=\pi/4$，故两路的输运角分别为 $-J$ 与零。从起点沿 $\Gamma_2$ 去、逆 $\Gamma_1$ 回，比较 $P_1^{-1}P_2$ 在截面内转过正角 $J=\frac\pi2-2\arccos\frac{p}{f(b)}\in(0,\pi/2)$，满足 $\sin J=f(a)^2/f(b)^2-1$。

由于 $H=1/f(0)+O(a^2)$ 在三段上一致成立，积分相等给出 $b=3a+O(a^3)$。代入 $f(u)=f(0)-u^2/\sqrt2+O(u^4)$ 得 $J=8\sqrt2\,a^2/f(0)+O(a^4)$。制备 $e_1$、沿 $e_2$ 分析时，比较回路读 $\sin J$，原路往返读零，故两种报告的闭误差区间首度相交于半径 $\sin J/2$。将截面法轴对准门立方体的面轴，即可用下节的完整谱或最高八项均值观测同一转角。要以原生门执行这些空间测地段，还须给出各段的制备、门指令及计时。[腰部例子的门读数](#ou-waist-one-two-right-joins)

若以同一纵坐标 $\gamma$ 对两路的累计坐标钟 $C(s)=U(s)-U(0)$ 编码，两路的相位 $e^{i\gamma C(s)}$ 逐点相等。共用一对纵坐标时，相位之比也相等，对同一批配对读数取平均仍保留等式。若用实际零点纵坐标抽取门地址，固定深度的六素数律使用书中所引经典 RH 定理 [@thm-ou-ch03-imported-rh]，按解析重数计入正纵坐标。[六素数门字频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

### 局部钟速不同的两路如何积累相同的固有时？ {#ou-clairaut-static-lapse-proper-time}

`MODEL` 在共同起点 $A$ 把两只随行钟调零。$d\Phi_A$ 记录固定起点的法线投影势 $\Phi_A=-\log q$ 的有符号增量，$dU$ 记录因果坐标的增量。要计算随行钟的固有时，给实际空间度规 $g_B$ 配上静态时空度规 $g=-c^2n^2dt^2+g_B$。静止钟每单位坐标时积累的固有时为 $n$。沿上述两条等长的 Clairaut 路线，指定相同的常速 $v=ds/dt\in(0,c)$，并允许在接头处瞬时转向。当地静止观察者测得的行进速率为 $v/n$，随行钟的速率为 $d\tau/dt=\sqrt{n^2-(v/c)^2}$。空间测地段由 $g_B$ 给出。维持所选度规的物质源以及实现这套运动的力，仍是待定的动力学条件。

`ARGUED` 固定充分小的 $a_0>0$。腰部的两个方位角 $3I/2$ 与 $I/2$ 不同，中段的方位角 $I\pm\int_{-a}^u H(w)\,dw$ 又随 $(a,u)$ 连续变化。因此可取 $\eta,\delta>0$，使 $2\eta<a_0-\delta$，且当 $|a-a_0|\le\delta$、$|u|\le2\eta$ 时，两路的角向轨迹分别落在 $S^2$ 上两个互不相交的固定邻域内。各取光滑截断函数 $0\le\chi_j\le1$，支撑在第 $j$ 个邻域内，在该路于此带内扫过的紧致角位置集上恒为 $1$。取非零非负光滑函数 $k$，其支撑紧含于 $(\eta,2\eta)$。对固定的 $\varepsilon>0$ 和角位置 $\omega\in S^2$，令 $n(u,\omega)=1+\varepsilon\bigl[\chi_1(\omega)k(u)+\chi_2(\omega)k(-u)\bigr].$

这个光滑函数处处至少为 $1$，在两端尖点附近恒为 $1$。沿两路分别有 $n_1(u)=1+\varepsilon k(u)$、$n_2(u)=1+\varepsilon k(-u)$。若 $k(u_*)>0$，则在 $u=-u_*$ 处，两地静止钟的速率分别为 $1$ 和 $1+\varepsilon k(u_*)$。随行钟的速率也随 $n$ 严格增加。到达腰部时，只有 $\Gamma_2$ 经过了钟速升高的区域。记共同路长为 $L$，则在共同的 $U=1/2$、$t=L/(2v)$ 处，已有 $\tau_2>\tau_1$。

全程反射 $u\mapsto-u$ 交换两路的 $n$ 值，而弧长密度 $ds/du=(1-p^2/f^2)^{-1/2}$ 为偶函数。因此对任意连续函数 $h$，都有 $\int_{\Gamma_1}h(n)\,ds=\int_{\Gamma_2}h(n)\,ds$。取 $h(n)=\sqrt{n^2-(v/c)^2}/v$，两钟便在同一到达事件 $(L/v,B)$ 积累相同的固有时。在开区间 $|a-a_0|<\delta$ 内，每对路线都使用这同一个 $n$，等式对每个共同常速 $0<v<c$ 都成立。

若局部所有切向量落在未来类时开锥内的分段光滑路径都只依端点积累固有时，可从一个固定的邻近过去事件定义累计读数 $F(x)$。在局部坐标中选取这个过去事件，使连到 $x$ 及其邻近各点的直线段切向量都落在锥内。线段光滑依赖终点，故沿段积分得到的 $F$ 光滑。对锥内任意 $w$，续接初速为 $w$ 的短段给出 $dF_x(w)=\sqrt{-g_x(w,w)}/c$。平方后两边是切空间上的二次型，在开锥上相等便处处相等。于是 $g_x=-c^2dF_x\otimes dF_x$ 的秩至多为一，与维数至少为二的洛伦兹度规非退化矛盾。

### 以不同常速重走两路，终点钟读数能确定什么？ {#ou-clairaut-proper-time-speed-sweep}

`ARGUED` 沿两条等长 Clairaut 路线，固定静态度规 $g=-c^2n^2dt^2+g_B$ 与光滑正钟速 $n$。每次以共同常速 $v=ds/dt$ 重走，令 $\lambda(s)=n(\Gamma(s))$、$0<m\le\lambda\le M$，以 $\mu=(n\circ\Gamma)_*ds$ 记录各钟速所占路长，总质量为 $L$。对 $0<v<cm$，$dt=ds/v$ 给出

$$
v\tau(v)=G(z)=\int_{[m,M]}\sqrt{\lambda^2-z}\,d\mu(\lambda),\qquad z=(v/c)^2.
$$

因此相同 $\mu$ 给出所有容许常速下相同的终点读数；反向亦成立，只需精确同读的速度集在 $[0,cm)$ 内有聚点。证明在 $|z|<m^2$ 展开 $\sqrt{\lambda^2-z}=\lambda\sum_{k\ge0}\binom{1/2}{k}(-z/\lambda^2)^k$，级数在每个紧子盘上对 $\lambda\in[m,M]$ 一致收敛，可逐项积分。聚点包括零都在解析域内，恒等定理及非零二项式系数给出所有相同的矩 $\int\lambda^{1-2k}d\mu$。它们是 $\nu=T_*(\lambda d\mu)$ 的矩，$T(\lambda)=\lambda^{-2}$；多项式在紧区间 $[M^{-2},m^{-2}]$ 上稠密，故确定 $\nu$，再由 $T^{-1}(x)=x^{-1/2}$ 推回并除以正权重 $\lambda$ 即恢复 $\mu$。

总读数仍遗漏次序：上节反射保持弧长和 $\mu$，但到腰部时仅 $\Gamma_2$ 穿过钟速隆起，故 $\tau_2>\tau_1$。唯一性针对临界速度以下的精确数据；$v=cm$ 的边界行为与有误差反演另论。[截断频率反演](appendix-c.md#sec-ou-cutoff-rate-inversion)则从极限系数的导数得到钟速余弦变换。

只预选 $N$ 个速度 $v_i\in(0,cm)$ 时，若 $m<M$，连 $\mu$ 也不能确定。在 $(m,M)$ 取 $N+2$ 个互异 $\lambda_j$，以全一行和各行 $\sqrt{\lambda_j^2-(v_i/c)^2}$ 组成矩阵，取非零核向量 $d$。在两路角向轨迹分离带内的共同弧长区间，按相同次序设置这些钟速平台，首尾为 $m$；相邻平台使用同长、单调、端点各阶导数为零的光滑过渡。选能装入该区间的正平台长度，再取充分小的 $\varepsilon>0$，使两路长度 $\ell_j\pm\varepsilon d_j>0$，$\sum d_j=0$ 保证总长相同，过渡只平移，所占分布相同。因此 $\mu_1-\mu_2=2\varepsilon\sum d_j\delta_{\lambda_j}\ne0$，而其余矩阵行保证各指定速度的积分差为零，两钟在 $(L/v_i,B)$ 精确同读。

记这两条光滑剖面为 $h_r(s)$，带内共用光滑坐标 $s=s(u)$。用上节互不相交支撑的角向截断函数设 $n=m+\sum_{r=1}^2\chi_r(\omega)[h_r(s(u))-m]$，带外为 $m$。剖面在带边缘附近为 $m$，故一个光滑静态场同时实现两律。[带误差的稳定性](appendix-a-actual-normal-frame-dynamics.md#ou-clairaut-speed-noise) · [共同调速判别](appendix-a-clock-rate-inversion.md#ou-lapse-common-schedule-rigidity)

### 只在终点读钟，怎样分辨沿途钟速的先后次序？ {#ou-clairaut-ordered-lapse}

`ARGUED` 仍用上述静态度规、$0<m\le N(s)=n(\Gamma(s))\le M$。两钟从 $A$ 同时调零，只在 $B$ 比较；将先遇隆起的 $\Gamma_2$ 标为 $\mathrm e$，后遇的 $\Gamma_1$ 标为 $\mathrm l$。反射给 $N_{\mathrm l}(s)=N_{\mathrm e}(L-s)$，所以所有常速总读数相同。[反射剖面](#ou-clairaut-static-lapse-proper-time) · [常速扫描](#ou-clairaut-proper-time-speed-sweep)

两路前半程取 $a=cm/4$，在弧长中点瞬时换到 $b=cm/2$，共同到达时间为 $T=L(1/a+1/b)/2$。$dU,d\Phi_A$ 各自仍积成端点差。随行钟每单位弧长积累 $q_v(N)=\sqrt{N^2/v^2-c^{-2}}$；置 $h=q_a-q_b$，后半程用反射换元即得

$$
\tau_{\mathrm e}-\tau_{\mathrm l}=\int_0^{L/2}[h(N_{\mathrm e}(s))-h(N_{\mathrm l}(s))]ds>0.
$$

因 $q_v'(N)=N/[v\sqrt{N^2-v^2/c^2}]$，两个分母平方的差为 $(b^2-a^2)[N^2-(a^2+b^2)/c^2]>0$，故 $h'>0$；前半程 $N_{\mathrm e}\ge N_{\mathrm l}$，隆起内严格大于，证明正号。中点附近两剖面相同，可用同一光滑慢度 $p=1/v$ 过渡替代瞬时换速；让反射位置的两慢度之和恒为 $1/a+1/b$，便保持坐标历时与固有时差。

一个完全有理的两单位弧长段例子取 $c=1$、慢度依次 $5/3,125/117$、钟速次序分别 $(39/25,1)$ 与 $(1,39/25)$。$F(N,p)=\sqrt{N^2p^2-1}$ 的四值如下，行按慢度、列按 $N=1,39/25$ 排列：

$$
\begin{pmatrix}4/3&12/5\\44/117&4/3\end{pmatrix}.
$$

每个正表项平方等于 $N^2p^2-1$，共同坐标历时为 $320/117$，固有时为 $1624/585$ 与 $8/3$，差 $64/585$；常速下交换两钟速只交换两加项，和不变。

局部恢复 $N(x)$ 则在同一路线上重走三次。取光滑腿内部的 $x$、共同基准 $1/b<p_0<1/a$，以及紧支撑于 $(-1,1)$ 的光滑 $\psi$，满足 $\int\psi=0,\int\psi^2=1$。三次慢度为 $p_0$ 与 $p_\pm(s)=p_0\pm\kappa r\psi((s-x)/r)$。充分小 $r>0$ 使支撑留在腿内且 $a<v<b<cm$；首末速度相同，零均值保证三次坐标历时均为 $Lp_0$。任给纵向坐标加速度上限 $A_{\max}>0$，固定 $\kappa b^3\|\psi'\|_\infty\le A_{\max}$，便由 $|dv/dt|=|p'|/p^3$ 控制光滑段的速度变化，接头仍允许瞬时转向。

以终点数据 $\tau(p)=\int F(N(s),p(s))ds$、$F(N,p)=\sqrt{N^2p^2-c^{-2}}$，置 $Z(N)=-F_{pp}(N,p_0)=c^{-2}N^2/(N^2p_0^2-c^{-2})^{3/2}$。上述紧范围使根号一致正、$F_{pppp}$ 有界；在 $p_0$ 两侧展开，奇次相消，再换元 $y=(s-x)/r$，得到

$$
\frac{2\tau(p_0)-\tau(p_+)-\tau(p_-)}{\kappa^2r^3}
=\int_{-1}^1 Z(N(x+ry))\psi(y)^2dy+O(r^2)\longrightarrow Z(N(x)).
$$

连续性与 $\int\psi^2=1$ 给出极限。$Z(N)=c^{-2}/[N(p_0^2-c^{-2}/N^2)^{3/2}]$ 的分母严格增加，故 $Z$ 严格递减，精确数据唯一确定 $N(x)$。移动 $x$ 按弧长恢复各腿剖面，连续性给出接头与端点值；每次原读数误差至多 $\delta$ 时，差商误差至多 $4\delta/(\kappa^2r^3)$，固定正误差下随区间缩小而增大。

### 四条闭路上的随行钟与六十四卦读数 {#ou-four-route-clock-hexagram}

`ARGUED` 在放大法线 $n_0=(1,7,0,0)/5$ 对应的基点 $A$，沿用两条闭路 $L=(0,1,2,0)$、$R=(0,1,3,0)$ 和单位切向量 $E=j,G=k$。再取 $d_X=(3E+4G)/5$、$d_Y=(4E+3G)/5$。对 $H=X,Y$，从 $n_0$ 沿法线短大圆弧到 $p_H=(199n_0+40d_H)/201$ 再原路返回，以逆 Gauss 映射给出体上的往返路 $H$。[闭路与输运矩阵](#ou-body-normal-bilateral-rotor-transport)

因 $n_0\cdot d_H=0$，有 $\|p_H\|^2=(2\cdot199^2+40^2)/201^2=2$。从基点量起的法线角为 $\theta$ 时，单位法线 $N$ 的首坐标为 $\cos\theta/(5\sqrt2)$，故弧留在正则带内，且 $N_A\cdot N=\cos\theta\ge199/201$。在 $L,R$ 的顶点 $0,1,2,3$，与 $N_A$ 的点积依次为 $1,24/25,1/50,1/50$。短弧内部的法线是端点的正系数组合，故全程都可读 $\Phi_A=-\log(N_A\cdot N)$。

按行进次序走 $XLRY,\ XRLY,\ YLRX,\ YRLX$。交换 $j,k$ 的反射固定 $A$ 与首坐标，把 $X,L$ 分别等距映到 $Y,R$。四路逐段的弧长以及按弧长读取的 $U,\Phi_A$ 剖面因此相同。记全长为 $D$，每条路走完前两段恰在弧长中点回到 $A$。

在放大法线坐标 $z=\sqrt2N$ 中，以 $p_X$ 为心取半径 $1/25$ 的球。$Y$ 上 $3z_j-4z_k=0$，$L,R$ 各边上 $z_j,z_k$ 至少一个为零。$p_X$ 到这三个超平面的距离依次为 $56/1005,24/201,32/201$，均大于球半径。取 $t>0$ 时 $\rho(t)=e^{-1/t}$，其余处 $\rho(t)=0$。在静态度规 $g=-c^2n^2dt^2+g_B$ 中，球内取钟速 $n=1+\rho(1-625\|z-p_X\|^2)$，球外取 $1$，便得到一个光滑场，仅在 $X$ 的一段上遇到 $n>1$。四路各走遍四段一次，故钟速占用测度 $(n\circ\Gamma)_*ds$ 相同，在每个常速 $0<v<c$ 下的总固有时也相同。[常速扫描](#ou-clairaut-proper-time-speed-sweep)

四只钟在 $A$ 同时调零，以 $a=c/4$ 出发，在中点瞬时换到 $b=c/2$，同在 $T=D(1/a+1/b)/2=3D/c$ 返回 $A$。用 $q_v(n)=\sqrt{n^2/v^2-c^{-2}}$，令 $h=q_a-q_b$。因 $n^2\ge1>5/16=(a^2+b^2)/c^2$，有 $h'>0$。仅 $X$ 上的钟速偏离基准值 $1$，故先走与末走 $X$ 的钟读数分别为 $\tau_{\mathrm e},\tau_{\mathrm l}$，相差 $\tau_{\mathrm e}-\tau_{\mathrm l}=\int_X[h(n)-h(1)]\,ds>0$。[中点换速](#ou-clairaut-ordered-lapse)

各路都输运同一初始切向量 $E$。在 $X,Y$ 上，回程的输运抵消去程的输运。先 $L$ 后 $R$ 时，终端切向量 $V=RLE$ 的 $G$ 分量为 $(10/51)(-20/51)=-200/2601$。先 $R$ 后 $L$ 时，$RE=E$，故 $V=LRE=LE$ 的 $G$ 分量为零。

在同一环境四元数标架中，只在终点对 $V$ 应用六十四卦中的一个门，取 $u_L=(1+i+j+k)/2,\ u_R=(1-i+j-k)/2$。门输出 $u_LV\bar u_R$，取其实部即得与探针的点积 $\langle V,\bar u_Lu_R\rangle$。因 $\bar u_Lu_R=-k$，该点积为 $-G\cdot V$，标量强度为 $I(V)=(G\cdot V)^2$。记 $I_*=(200/2601)^2=40000/6765201$，四路按上述次序的（固有时，标量强度）为 $(\tau_{\mathrm e},I_*),(\tau_{\mathrm e},0),(\tau_{\mathrm l},I_*),(\tau_{\mathrm l},0)$。空间运动沿给定闭路进行，卦门仅用于终端测量。[六十四卦的标量强度](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

## 实际边界上的一次与两次直角折行 {#ou-waist-one-two-right-joins}

以不同的速率行进，可以让两条有不同转弯数的路线同时到达、累积相同的固有时。[钟速标定与切向输运](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)给出这样的路径。在[全程位于腰球面的算例](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)中，两路连长度也相同，平行输运的指针仍能辨别转弯数。

## Gram 行列式度量直达与折行切标架输运之差 {#ou-s3-transport-gram-deficit-transport}

`ARGUED` 在四元数圆单位 $S^3$ 上取三个单位点 $x,y,z$，相邻点对及端点对均非对跖。记 $u=x\cdot y$、$v=y\cdot z$、$w=x\cdot z$。将切空间用共用的左平移标架坐标化，比较从 $x$ 直达 $z$ 与经过 $y$ 的实际最短弧 Levi-Civita 平行输运。它们的单位旋子之间的投影保真度具有精确损失 $1-\kappa_{\rm proj}=\frac{1+2uvw-u^2-v^2-w^2}{2(1+u)(1+v)(1+w)}.$ 三点为有理点时，此式由整数定理 [`direct_folded_transport_gram`](lean:D5/S3/Quantum/AURICOmega/FoldedTransportGram.direct_folded_transport_gram) 换算得到。取公分母 $m\ne0$，令 $X=mx$、$Y=my$、$Z=mz$、$N=m^2$，定理给出 $M(K-L^2)=\Delta K$，记号见[整数载体](#ou-s3-transport-gram-integer-carriers)。非对跖条件使 $M\ne0$ 与 $K\ne0$，故 $1-L^2/K=\Delta/M$，左侧就是 $1-\kappa_{\rm proj}$，右侧上下同除以 $N^3$ 即得上式。一般实数单位点 Lean 未覆盖，由下面的展开证明，仍为 `ARGUED`。

事实上，单位本体增量 $g=\bar x y$、$h=\bar y z$ 的实部分别为 $u,v$，$gh=\bar x z$ 的实部为 $w$。本体增量为 $\exp L$ 的短测地线，在双不变圆球 Levi-Civita 联络的左坐标下满足平行方程 $V'=-[L,V]/2$。其转子由 $1+\overline{\exp L}$ 表示，归一化因子为 $\sqrt{2(1+\operatorname{Re}\exp L)}$。因此折行与直达转子分别由 $p=(1+g)(1+h)$ 与 $q=1+gh$ 的共轭表示。因为 $p=q+g+h$ 且单位四元数乘法保持内积，$p\cdot q=2(1+u+v+w)$。两者模平方的乘积为 $8(1+u)(1+v)(1+w)$。取归一化内积平方的补值并展开，分子即为三点 Gram 矩阵的行列式。虚四元数切空间上的归一化四元数共轭作用相等，当且仅当相对单位四元数为实数，即为 $\pm1$ 之一，恰对应零损失。

记 $r=gh$、$\mathbf g=\operatorname{Im}g$、$\mathbf r=\operatorname{Im}r$，则乘法给出 $q\bar p=2(1+u+v+w+\mathbf g\times\mathbf r)$。故折行后施加直达的逆作用即绕 $\mathbf g\times\mathbf r$ 旋转。令 $\delta=1-\kappa_{\rm proj}>0$、$a$ 为相对旋转的单位轴。将同一单位切向量 $n$ 沿两路输运，两个末向量的弦平方为 $4\delta(1-(n\cdot a)^2)$。固定方向恰在轴的两极隐藏差异，垂直于该轴时得到最大弦长 $2\sqrt{\delta}$。

在非退化锐角直角情形，$y$ 处两条切向量的内积为 $w-uv=0$。故 $w=uv$。对数钟在每段取正内积的 $-K_0\log$，其中 $K_0>0$，因此直达与折行的读数相等，且损失化为 $1-\kappa_{\rm proj}=\frac{(1-u)(1-v)}{2(1+uv)}>0.$ 有理点仍按上述方式化为整数，$w=uv$ 成为 $NW=UV$，[`right_join_transport_gram`](lean:D5/S3/Quantum/AURICOmega/FoldedTransportGram.right_join_transport_gram) 给出 $2(N^2+UV)(K-L^2)=(N-U)(N-V)K$。这里 $N^2+UV>0$ 且 $K>0$，两边相除并约去 $N^2$ 即得此式。一般实数情形由前一公式代入 $w=uv$ 得到，仍为 `ARGUED`。

### 小球帽上的三边比较能读出什么？ {#ou-three-edge-small-cap}

`ARGUED` 在单位四元数的圆球面 $S^3$ 上固定帽心，取充分小的正半径 $r$，以帽体积中的三个独立样本作参考分布。令 $P_i=q_iq_i^\top$、$A_i=P_i-EP_i$、$F=\operatorname{tr}(A_1A_2A_3)$，用密度 $1\pm cF/\|F\|_\infty$ 定义两种严格正的制备，其中 $0<c<1$。积分掉任何一个自旋子，另两个的联合分布都等于参考分布下的对应边缘分布。一次试验同时记录三个精确的实内积，便能计算实 Bargmann 乘积 $B=(q_1\cdot q_2)(q_2\cdot q_3)(q_3\cdot q_1)$。若读出的是精确比较份额 $\kappa_{ij}$，先用 $2\kappa_{ij}-1$ 换回内积。两种制备的 $B$ 均值相差 $(48c/875)r^4+O(cr^6)$。取独立于三元组的 Haar 左乘元，同时旋转三个自旋子，单个自旋子的边缘分布成为 Haar 分布，三个内积保持不变。三阶 Gram 行列式 $G=1+2B-\sum_{i<j}(q_i\cdot q_j)^2$ 的均值差是上述数值的两倍。理想读数 $G/r^4$ 有界，均值差趋于 $96c/875$。即使帽心不可见，两种制备的三边联合读数分布仍不同。两者相对于同一参考分布的密度都严格为正，因此一次试验无法确定是哪种制备。

若一个共同的 ξ 零点高度指定了**精确弧长** $r$，从帽心沿三个独立、各向同性的切向走到球帽边界，以所得端点为定长参考分布。每个球壳内按该参考分布重新中心化投影矩阵，并用该球壳上的 $\|F\|_\infty$ 归一化倾斜项。两种制备都保留对应的两体参考边缘分布。此时 $B$ 的均值差为 $(2c/9)r^4+O(cr^6)$。两种制备共用同一高度分布，可按该分布对精确的条件响应求平均。若三个端点都限制在同一条固定大圆，中心化投影矩阵均为同一二维实平面上的对称无迹矩阵，三个的乘积取迹恒为零。此时 $F$ 恒为零，$\|F\|_\infty=0$，所以该归一化倾斜构造在大圆上没有非平凡的版本。

推导锐归一化常数时，令 $x_i$ 为按 $1/r$ 缩放的切向坐标，$\bar x=(x_1+x_2+x_3)/3$、$y_i=x_i-\bar x$、$D=\sum_i|y_i|^2$、$V=(x_2-x_1)\times(x_3-x_1)$。三个循环叉积 $y_1\times y_2$、$y_2\times y_3$、$y_3\times y_1$ 都等于 $V/3$。由 Cauchy–Binet 公式，中心化三角形所在平面上的散布矩阵行列式等于三个子式的平方和，即 $3|V|^2/9=|V|^2/3$。其迹为 $D$，故行列式至多为 $D^2/4$，从而 $|V|^2\le 3D^2/4$。[球帽体积、定长端点与精确响应](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312898737)

在整个球面上，取三个独立的 Haar 自旋子作为参考分布，令 $A_i=P_i-I/4$，用 $1+tF$ 对三点加权，其中 $F=\operatorname{tr}(A_1A_2A_3)$。在非负区间的两个端点 $t=-8/3$ 和 $t=16/3$，任意两只自旋子的联合分布都是独立 Haar 对。对同一次制备的三个自旋子，令三条边各自给出条件独立的符号 $S_{ij}$，其中 $\Pr(S_{ij}=+1\mid q_1,q_2,q_3)=(1+q_i\cdot q_j)/2$。三个符号乘积的条件均值为 $B$。由精确 Haar 矩 $E_0 B=1/16$ 与 $E_0(BF)=1/192$，两端的 $\Pr(S_{12}S_{23}S_{31}=+1)$ 分别为 $151/288$ 和 $157/288$，相差 $1/48$。施加同一个双侧门逐点保持每条边的内积。可用独立于三元组的序号 $n$ 选择该门，抽样概率正比于 $\gamma_n^{-2}$，其中 $\gamma_n$ 是按重数枚举的第 $n$ 个正零点高度。[整球的奇偶率与精确 Haar 矩](https://github.com/the-omega-institute/trureturing-experiments/blob/b1937ac978ea3ff3f7eb1f9e6ace809011937d4b/experiments/ch39-omega-research/replay/ch39-spinor-triangle-law.md)

### 整数载体与相关旋子恒等式 {#ou-s3-transport-gram-integer-carriers}

在精确整数载体上，取 $X,Y,Z$ 具有共同的模平方 $N>0$，置 $U=X\cdot Y$、$V=Y\cdot Z$、$W=X\cdot Z$，且 $N+U,N+V,N+W>0$。将 Gram 损失公式的分子和分母清分母后分别得到 $N^3+2UVW-N(U^2+V^2+W^2)$ 和 $2(N+U)(N+V)(N+W)$。未归一化整数转子为 $\overline{(N+\bar X Y)(N+\bar Y Z)}$ 与 $\overline{N+\bar XZ}$。记前述分子为 $\Delta$、分母为 $M$，记两转子的内积为 $L$、模平方之积为 $K$。[`direct_folded_transport_gram`](lean:D5/S3/Quantum/AURICOmega/FoldedTransportGram.direct_folded_transport_gram) 证明，只要整系数四元数 $X,Y,Z$ 的模平方相同，就有 $M(K-L^2)=\Delta K$。上面的正性给出 $M>0$ 及 $K=4N^3M>0$，两边除以 $MK$ 得损失 $1-L^2/K=\Delta/M$。这里 $N$ 不必是平方数，所以坐标为整数与 $\sqrt N$ 之比的单位点也在内。例如 $X=(65,0,0,0)$、$Y=(39,52,0,0)$、$Z=(15,20,36,48)$ 给出 $u=3/5$、$v=5/13$、$w=3/13$ 及损失 $1/10$。加性钟读数相等时，投影旋子仍可区分两路输运。此比较采用上述圆球联络及共用端点标架。

相关实 Bloch 三角形旋子恒等式见钉版形式化 [ShortestGateHolonomy](https://github.com/the-omega-institute/trureturing/blob/a93ac745c3afb58d6ec61d9a0a8ba002948f43b7/D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.lean) 中的 `triangle_gram` 与 `shortest_gate_triangle_holonomy`。

### 几组端架读数足以辨出正交转角？ {#ou-transport-remounted-heights}

`MODEL / ARGUED` 在单位球面上取初始法向 $e_1$，将折行的两条正交短边固定为 $rx,x$，其中 $r>0$。记折行与同端点的最短弧的完整输运为 $B(x),D(x)\in SO(3)$。两条路线共用输入、输出端架。用可独立调节的旋转 $U,V$ 表示两端的坐标变换后，仪器读出 $UD(x)V$ 与 $UB(x)V$ 各自的逐项平方。只测一个三角形时，可把输出端架对准两次输运的中间位置，再把相对旋转轴对准一条坐标轴。两张表于是对应绕该轴转过相反半角，所有读数相等。[单高度端架构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302635746) 在几何实验中，取两个尺度 $x_i$，记 $D_i=D(x_i)$、$B_i=B(x_i)$，相对扭转均绕 $e_1$ 且角度在 $(0,\pi)$ 内。令 $M_i=D_i(D_i^\top B_i)^{1/2}$，平方根取主值，并记 $R=M_1^\top M_2$。若其旋转角小于 $\pi/2$，以单位四元数 $(s,X,Y,Z)$ 表示它，则 $s^2>1/2$，判据化为 $|2sX|\le Y^2+Z^2$。非退化扭转要求在两端选轴作半周转动：$M_i$ 将选定的输入切线送到选定的输出轴线，而每一端的两条线或相同、或垂直。求解由此产生的切平面二次式便得到判据。[双尺度推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302879263)

::: {.theorem #thm-ou-transport-shared-mounting-angle-criterion title="平方输运表与共用端架判据" lean="D5/S3/LinearAlgebra/Matrix/TransportTableSigns.squared_table_iff_endpoint_signs D5/S3/LinearAlgebra/Matrix/TransportTableSigns.shared_mounting_all_angles_iff"}
对实的 $3\times3$ 正交矩阵 $A,B$，其逐项平方表相等，当且仅当存在对角元均属于 $\{-1,1\}$ 的对角矩阵 $U,V$，使 $B=UAV$。对两个尺度 $i=1,2$，令 $D_i,B_i,M_i,S_i\in SO(3)$、$D_i=M_iS_i^{-1}$、$B_i=M_iS_i$，且 $(D_i^{-1}B_i)^2\ne I$。设 $S_i$ 的首行、首列为 $(1,0,0)$ 与其转置，切平面块两行为 $(c_i,-z_i),(z_i,c_i)$。记 $R=M_1^\top M_2$，取实数 $s,X,Y,Z$ 使其切平面块的两行为 $(1-2(X^2+Z^2),2(YZ-sX))$、$(2(YZ+sX),1-2(X^2+Y^2))$。存在固定的 $U,V\in SO(3)$，使 $UD_iV$ 与 $UB_iV$ 在两尺度处的逐项平方表均相等，当且仅当 $|2sX|\le Y^2+Z^2$ 或 $(2s^2\le1\ \text{且}\ 2X^2\le1)$。
:::

用 [@thm-ou-ch03-imported-rh] 中的临界线高度定标。取 $\kappa>0$，在 $\gamma\in[T,2T)$ 处置 $x=\kappa\gamma/(\gamma^2+1/4)$、$\epsilon=\kappa/T$。黎曼–冯·曼戈尔特计数保证可选三个高度，使 $x/\epsilon$ 分别趋于 $1/2,5/6,1$。允许看过三个高度后为这个倍频程重装一次端架。记 $g_T(U,V)$ 为三次测量中所有平方表项差的最大绝对值，则

$$
\liminf_{T\to\infty}\ \inf_{U,V\in SO(3)}
\frac{g_T(U,V)}{\epsilon^4}\ \ge\ \frac{25r^2}{9288}.
$$

其中四阶来自球面几何。每个表项差都有展开 $a_2x^2+a_3x^3+a_4x^4+O_r(x^5)$，因为两条路线在零尺度的输运和一阶变化相同。余项在端架的紧空间上一致。用两条内禀输运矩阵的迹差 $W=\operatorname{tr}D-\operatorname{tr}B=(1-\cos(rx))(1-\cos x)$ 归一化。固定输入和输出端架后，所报告的矩阵逐项平方最大差 $g(x)$ 满足 $\liminf_{x\downarrow0}g(x)/W\ge2/3$。若 $g_T/\epsilon^4$ 有界，三个不同尺度上的插值迫使端架极限处的 $a_2,a_3$ 逐项为零，故某项的 $|a_4|\ge r^2/6$。在三个极限节点上，从 $y^2(\alpha+\beta y+\chi y^2)$ 恢复 $\chi$ 的插值权重为 $24,-648/25,12$，其绝对值之和为 $1548/25$。这就给出上式。固定 $r$ 并取 $x$ 足够小使两腿均为锐角时，对齐原坐标轴所得最大逐项平方差为 $\sin^2(rx)\sin^2x$，从而达到四阶量级。[固定端架的迹估计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302684140) · [三高度推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302855401)

若读数精确，三个高度也可以靠得很近。在足够高的三个互异高度处，共用一对端架总会留下平方表项差。初始切面至多包含输入标架的两条坐标轴线。如果三个高度都看不出差异，就有两个高度共用同一条切轴；对应的输出线也须相同，因而 $M_i^\top M_j$ 须固定一条切轴。设 $x$ 是两尺度中较大者，$d>0$ 是其差。相对中点四元数的法向分量满足 $|X_{ij}|=r(2x-d)d/8+O_r(x^2d)$。中点输运关于尺度解析，且两尺度相等时相对旋转为恒等，所以余项带因子 $d$。首项至少为 $rxd/8$，故在充分小的互异尺度上 $X_{ij}\ne0$，排除了共同切轴。

`CERT` 两两可重合的实例如此产生。取 $r=6,\ \kappa=1$，按正零点序号分别选三组 $(80,128,202)$、$(342,529,813)$、$(1070,1629,2469)$。逐对用区间算术求中点四元数，九个判据余量 $Y^2+Z^2-|2sX|$ 均严格为正，九个 $|X|$ 也均严格为正。于是每组内任选一对都能另选端架使读数重合，但整组三次测量没有共同的盲测端架。对于三个间隔很小的高度，实际仪器所需的分辨率仍取决于表项差的大小。[实际零点、区间证书与三高度证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304153492)

## 哪些输运读数在共同续接后仍然相等？ {#ou-round-frame-common-continuation}

上文用转子比较了圆 $S^3$ 上两条路线的输运。在圆 $S^2$ 的八分体实验中，两路会合后可沿同一段弧续接，再比较所得标架矩阵的逐项平方表。

`ARGUED` 把圆 $S^2$ 视为纯虚四元数中的单位球面，固定初始标架并采用 Levi-Civita 联络。从 $x$ 到 $y$ 的非对跖短弧的转子为 $a_{xy}=\frac{1-yx}{\sqrt{2(1+x\cdot y)}}$。共轭 $q\mapsto a_{xy}q a_{xy}^{-1}$ 给出把 $x$ 送到 $y$ 的最短旋转，并沿弧平行输运单位切向量和弧平面的固定单位法向量。沿短弧拼接的路线，按行进次序将各段转子依次左乘到累积转子上。因此，共同续接就是用续接弧对应的同一个旋转左乘两个标架矩阵。

从 $x$ 出发回到 $x$ 的续接可实现绕 $x$ 的任意旋转。取单位向量 $u\perp x$，令 $H$ 绕 $x$ 转 $0<|\theta|<\pi$，再取 $v=Hu$。闭路 $x\to u\to v\to x$ 的输运就是 $H$。若第一段弧的旋转是 $G$，赤道弧的旋转就是 $H$，而从 $x$ 到 $v$ 的短弧旋转是 $HGH^{-1}$。闭路合成因而为 $(HGH^{-1})^{-1}HG=H$。两个四分之一转的闭路可实现半转。若允许末方向改变，则任意给定的 $W\in SO(3)$ 都可实现。以一段短弧或对跖情形下的两段短弧选定从 $x$ 到 $Wx$ 的输运 $G$，先走实现 $G^{-1}W$ 的闭路。

设 $R,S\in SO(3)$ 具有相同的第一列 $x$，记 $S=R\operatorname{Rot}_{e_1}(\phi)$，以 $X(M)$ 表示矩阵的逐项平方表。共同续接的输运 $W$ 左乘两个标架后，第一列仍相同。对任一横向列，设它在两个标架中的单位向量为 $r,s$。若 $w$ 是 $W$ 的一行转置所得的单位向量，对应表项之差就是 $w^{\mathsf T}(rr^{\mathsf T}-ss^{\mathsf T})w$。因为 $r\cdot s=\cos\phi$，该对称矩阵在 $x^\perp$ 上的迹为零，行列式为 $-\sin^2\phi$，故特征值为 $\pm|\sin\phi|$。

允许任意共同续接时，可将一行对准特征向量，因此 $\|X(WR)-X(WS)\|_{\max}$ 的最大值为 $|\sin\phi|$，其中 $\|\cdot\|_{\max}$ 取所有表项的最大绝对值。若只允许回到 $x$ 的闭路续接，第 $i$ 行在 $x^\perp$ 上的投影扫过所有方位，模平方保持为 $1-x_i^2$，所以最大值为 $(1-\min_i x_i^2)|\sin\phi|$。因此两路在所有共同闭路续接后仍有相同平方表，当且仅当 $S=R$ 或 $S=R\operatorname{Rot}_{e_1}(\pi)$。 [两个门设置下的圆腰指针](appendix-a-complementary-calibration-design.md#ou-two-settings-round-waist-pointers)

`MODEL` 在[圆球八分体的时空比较](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)中，取方位 $\beta=\pi/4$。直达输运 $D$ 与折行输运 $B=D\operatorname{Rot}_{e_1}(\pi/2)$ 的初始平方表相同。在该时空的速度安排下，两路有相同到达时间与固有时。对两路接上相同未来时序下的一段直达弧的空间反向弧。新输运分别为 $I$ 与 $\operatorname{Rot}_{e_1}(\pi/2)$，平方表的最大项差为一。共同续接后，两种时间仍分别相等。因此同一张平方表可以对应未来输运读数不同的两路。

在两路会合处，几何给出一对正交的输运切向。若能对这对切向共同施加四维有理标架制备，再分别施门，就能从一次跨路内积判断两个地址是否相同。具体取单位输入 $u=(2,-6,-5,-4)/9$ 与 $v=(5,6,-2,-4)/9$。以六个符号为地址，令 $H_s(q)=a_s q\bar b_s$，其中 $a_s=(1+s_1 i+s_2 j+s_3 k)/2$、$b_s=(1+s_4 i+s_5 j+s_6 k)/2$。两地址相同时，正交性给出 $J=\langle H_su,H_tv\rangle=0$。对全部 $4032$ 对有序异址逐一作整数乘法，得到 $|J|\ge 5/162$，其中 $64$ 对达到等号。

若两输入的四个分子都是整数、模长同为 $r$，每个正整数 $r<9$ 的每对正交输入都至少漏过一对异址。$r=9$ 时上述制备达到该半径的最大最小间距。测量绝对误差严格小于 $5/324$ 时，以 $5/324$ 为 $|J|$ 的判别阈值即可。若仪器只以 $(1+J)/2$ 的概率点击，固定同一对门重复测量可估计这一概率，此时总体概率的容许误差为严格小于 $5/648$。一次二值点击只给出该伯努利试验的一个样本。[整数枚举与半径最优性](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293385605)

这套实验使用标定后的圆球标架及明确的共同续接；[Gram 公式](#ou-s3-transport-gram-deficit-transport)另给圆 $S^3$ 共用端架下的精确投影差值和盲轴。AXIOM-Ω 端点映射 $T_{xy}(w)=[y,x,w]$ 满足 $T_{yz}T_{xy}=T_{xz}$，故其闭路恒等。比较极小圆弧读数必须指定输运与钟。[正文双回零筛选](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)可从各保留门字记录读相应平方项，路线制备在门字抽样时保持固定。

`MODEL` 在同一八分体中，还可以把一根材料切向带到终点，并擦去它的初始相位。起点切向 $j$ 经直达输运变成 $j$，经折行输运变成 $-i$。相位写作 $a+ib=e^{i\omega\gamma}$，其中带符号的零点高度有共同的偶分布，$\mu=\mathbb E[b^2]>0$。制备两个纯单位旋子 $ak+bj$ 与 $ak-bi$。由于 $\mathbb E[ab]=0$，擦去相位后，两路的平均三维旋转矩阵之差为 $D=2\mu\,\operatorname{diag}(-1,1,0)$。

固定并标定单位探测轴 $m$ 和输入轴 $s$，连续施加两个独立均匀的原生双侧门。在本段的一位判别和下段的五标签实验中，门与所制备的相位独立，两条路线采用相同的门抽样及标签规则。设两侧的合成旋转为 $A,B$。对于等先验的路线和点击概率为 $(1+\text{有符号读数})/2$ 的二值仪器，只需保留一个地址位，即 $d=m^\mathsf{T}ADB^\mathsf{T}s$ 的符号，取零时可任意约定。一次点击或未点击就给出正确率 $1/2+\mathbb E|d|/4$ 的判别。对所有标架取最坏值，独立均匀门地址给出 $1/2+\mu/16$。若改为在左右两侧分别等概率选取十二种合成旋转，用两次门实现所选旋转，最坏值提高到 $1/2+\mu/9$。二者的区别在于地址计数：四个对角符号旋转各有八种两步写法，其余八个各有四种。[经典 RH 的临界线结论](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)使全体非平凡零点能以实纵坐标进入显式公式。取 $2\omega=\log3$ 及 $h=\log(65/64)$，在正负纵坐标上取正比于 $(\cosh h-\cos(h\gamma))/(1+\gamma^2)$ 的权重。只含素数 $3$ 的平滑窗与前 $2048$ 对零点的尾界给出 $0.60528<\mu<0.61426$。上述两种抽样的一次判别在最坏标架下的正确率分别超过 $53.78\%$ 和 $56.72\%$。 [两门地址计数、尾界与最坏标架](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291008737)

`ARGUED` 若两条路线各自拟合未知单位轴，但每次重复制备都固定使用同一对轴，还能从点击频率辨路吗？两侧独立均匀抽取净旋转，再在实现该旋转对的两步原始门字中等权抽取。记 $C=A\operatorname{diag}(1,3,2)B^{\mathsf T}$。同一 $C$ 对应的原始门字数为 $32$ 的倍数，门字等权。按比例 $(b_\ell+\langle F_\ell,C\rangle_F)/32$ 分配标签 $\ell$，其中 $b=(7,5,5,5,10)$、$F_1=I$、$F_{2,3,4}=[e_{1,2,3}]_\times$、$F_5=-\sum_{\ell=1}^4F_\ell$。记 $X\in\{0,1\}$ 为点击结果，$g_i=\mathbb E[\mathbf1_{\{\mathrm{类}=i\}}(2X-1)]$。分类利用固定矩阵 $\operatorname{diag}(1,3,2)$ 在净旋转作用后对点积与三个叉积坐标加权。对两单位轴，点积的平方加叉积的平方范数为一。因此前四个带标签频率给出 $R=144\sqrt{\sum_{i=1}^4g_i^2}$，直达路恰有 $R=1-\mu$，折行路恰有 $R=1+\mu$。当 $\mu>0$，$R$ 在一的哪一侧决定路线，$|R-1|$ 给出横向相位矩。若四个有符号频率的欧氏误差至多为 $\eta$，只要 $144\eta<\mu$ 就能辨路。对任意四类标记，两种候选路线可各选一组固定轴，得到相同的全零频率，所以这个覆盖所有固定轴的总体判别至少要五类。 [五类地址的编码与最小性](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291184630)

`MODEL` 若把输入与输出共装在同一根单位轴上，还能擦去全部地址。每次试验可共同转动这根轴，方向与门抽样及条件相位律独立即可。右侧净旋转 $B$ 在十二种旋转中等权抽取；独立取 $Q=Q_y=\operatorname{diag}(-1,1,-1)$ 或 $Q=Q_z=\operatorname{diag}(-1,-1,1)$，概率分别为 $2/3$ 和 $1/3$，左侧取 $A=BQ$。对 $B$ 平均使旋转矩阵成为标量矩阵，故任意共同轴上的点击概率均为直达 $5/9+2\mu/9$、折行 $5/9-2\mu/9$。对 $\mu>0$，记录频率相对 $5/9$ 的方向可判别路线，偏差大小乘以 $9/2$ 即给出相位矩。这里读的是重复制备的点击率，门的左右地址由实验者相关抽取。 [共轴实验及其最优斜率](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291281377)

当相对门 $Q$ 可依赖隐藏高度时，保留边际概率 $\Pr(Q=Q_z)=1/3$，并要求给定高度、相对门及共同轴后，$B$ 仍在十二种旋转中均匀。令 $V=\sin^2(\omega\gamma)$、$v_z=\mathbb E[V\mid Q_z]$，则两路点击率分别变为 $(5+6\mu-4v_z)/9$ 与 $(5-2v_z)/9$。对上述固定素数三相位律，即使两条路线分别选择各自的耦合，前 $4096$ 对零点和尾项界仍保证直达率大于 $0.53484$、折行率小于 $0.50885$。用阈值 $0.522$ 即可在总体频率绝对误差至多 $0.0128$ 时辨路。若已知直达路线的点击率 $p_D$ 和条件矩 $v_z$，则 $\mu=(9p_D-5+4v_z)/6$。折行率 $p_B$ 单独确定 $v_z=(5-9p_B)/2$，若相位边际可以自由变化，其余三分之二质量上的相位律仍可改变总体矩 $\mu$。对于固定的素数三谱律，一个余弦窗已经给出 $\mu=(1-H(\log3)/Z_h)/2$。 [相位相关的门选择与截尾区间](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291397533)

`NUM` 也可只从素数侧描述这个阈值。取未归一化权重 $G_h(\gamma)=2(\cosh h-\cos(h\gamma))/(1+\gamma^2)$，令 $Z_h=\sum_\gamma G_h(\gamma)$、$H(x)=\sum_\gamma G_h(\gamma)\cos(x\gamma)$，两和均计入正负纵坐标及其解析重数。在零频率窗口计算伽马函数的对数导数给出 $Z_h\approx0.04308351106559$。已知连续三个素数幂窗口 $H(k\log3)/Z_h$（$k=1,2,3$），以三次多项式夹住选择 $Q_z$ 所占的三分之一质量的条件矩，可得任一与这些窗口相容的制备均满足直达率大于 $0.52320$、折行率小于 $0.51432$。对这一较大的制备类，阈值 $0.522$ 容许至多 $0.00120$ 的绝对误差。此前的 $0.0128$ 界使用固定的谱律。若已知两个总体共享同一相位边际，头两个窗口便足以保证直达率比折行率至少高 $0.00976$。允许在 $[0,1]$ 上任意拟合符合已给窗口的相位变量 $V$ 时，两窗无法给单个未知总体设定统一阈值，一窗也无法保证两个总体的次序。 [三个素数幂窗口的证书及两窗反例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291607062)

## 固定法向钟读数时最大的输运差 {#ou-body-fixed-normal-clock-transport}

`ARGUED` 对锐角法向直角三角形，记 $u=N_A\cdot N_B$、$v=N_B\cdot N_C$、$w=N_A\cdot N_C=uv$。用逆 Gauss 映射把三条最短法向弧拉回正则边界。以 $J$ 表示直达和折线路径在同一终点标架中的主值相对切向转角，以 $\delta=\sin^2(J/2)$ 表示投影保真度损失。每条实际路径上的输运与对应的法向弧输运相同，故可在法向球面使用上面的 Gram 公式得到 $\delta=\frac{(1-u)(1-v)}{2(1+w)}=\frac{1+w-u-v}{2(1+w)}$。

共同法向钟读数为 $\tau=-\log w$。固定它即固定 $w$，算术–几何平均不等式给出 $u+v\ge 2\sqrt w$，等号要求平衡分配 $u=v=\sqrt w$。保真度损失和转角的锐界为
$$
\delta\le\frac{(1-\sqrt w)^2}{2(1+w)},\qquad
|J|\le 2\arctan\frac{1-\sqrt w}{1+\sqrt w}.
$$

实际正则弧体上的经向与纬向直角接合可以实现每种分配 $w<u<1$、$v=w/u$。在法向坐标 $N=(\sin\lambda,\cos\lambda\,v_0)$ 中，令 $N_A=(\sin(\alpha/2),\cos(\alpha/2),0,0)$、$N_B=(-\sin(\alpha/2),\cos(\alpha/2),0,0)$，其中 $\alpha=\arccos u$。取 $N_C=vN_B+\sqrt{1-v^2}(0,0,1,0)$。两条折线腿在 $B$ 的切向分别是经向和纬向，且两条弧都留在 $|N_0|<1/\sqrt2$。直达法向角为锐角，最短弧的两个正弦插值系数均在 $[0,1]$ 中。两端点的第一坐标反号，直达弧也留在同一个正则带。固定同一钟读数既能实现最大损失，也能实现任意小的正损失。

仅用原生字母构成的闭门串无法实现上述非退化锐角接合的相对输运。其归一化环境映射为 $Z\mapsto aZ\bar b$，其中 $a,b$ 是 Hurwitz 单位。若它固定配准的基点法向 $N_B$，则 $a=N_Bb\overline{N_B}$。在左平凡化的切标架 $Z=N_BY$ 中，它作用为 $Y\mapsto bY\bar b$。Hurwitz 单位的实部属于 $\{0,\pm1/2,\pm1\}$，故该切向转角的余弦属于 $\{-1,-1/2,1\}$。锐角法向三角形满足 $0<\cos J<1$，因为两条锐角法向腿的角长 $\alpha,\beta$ 给出 $\tan(|J|/2)=\tan(\alpha/2)\tan(\beta/2)$。在检验字面整除之前，这个障碍已经适用于归一化的 64 字母门系。[双侧模 4 门编码](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)

`ARGUED` 若直接比较折行的合成旋转与固定字典，哪些结论只靠读数就能保留？先在实法向二球模型中固定一个定向三维标架。用 $R_{AB},R_{BC}$ 表示沿两腿的最短旋转。在同一标架内，将 $R_{BC}R_{AB}$ 与保持 $[1]$ 的原生门串所诱导的十二种 Hurwitz 切向共轭作用逐一比较。距离取两种旋转的相对主角。令 $K=\cos J$ 为同一单位探针在三角二球切面中沿两路输运后的末端内积。折行单位旋子的正标量部 $c$ 满足 $c^2=(1+u)(1+v)/4=(1+w)(1+K)/4$。第一式来自两腿旋转轴正交，由 $\delta=\sin^2(J/2)$ 有 $K=\cos J=1-2\delta$，代入上文的 $\delta$ 公式即得第二式。在该法向二球内让 $SO(3)$ 同时转动路线与探针，并保持门轴固定时，折行旋子遍历 $(c,rn)$，其中 $r=\sqrt{1-c^2}$、$n$ 遍历单位二球。恒等、三个坐标轴半转和八个半整单位作用的最大绝对旋子内积依次为 $c$、$r\|n\|_\infty$、$(c+r\|n\|_1)/2$。旋转距离随绝对内积严格递减。恒等在所有安装中都唯一最近，恰在 $(1+w)(1+K)>3$ 时成立。界上，沿体对角线安装的一枚半整门与恒等并列。若要用实际正则弧体测量这些旋转，直达弧与折行的两腿均须留在法向正则带 $|N_0|<1/\sqrt2$。选定赤道法向二球 $N_0=0$ 时，其中的全部整体旋转都满足此条件。[重装时的完整分类](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7311130164)

同一字典中，若轴向标定给出以 $n_0$ 为中心、角半径 $0\le\eta\le\pi$ 的闭球冠，恒等在每个允许安装中都唯一最近，当且仅当 $c>rM$。此处 $M=\sqrt3\cos(\max\{\beta-\eta,0\})$，$\beta=\arccos(\|n_0\|_1/\sqrt3)$ 是名义轴到最近有向体对角线的角距。由上述三类内积，给定轴的判据是 $c>r\|n\|_1$。而 $\|n\|_1/\sqrt3$ 等于与最近体对角线夹角的余弦。从 $n_0$ 沿最短弧走 $\min(\beta,\eta)$ 即取到球冠极值，故等号处存在恒等与半整门并列的安装。若只测得 $w=uv$，要求对每一种锐角腿长分配和该分配在球冠内的每一种实保向安装都成立，则等腿给出最小值 $c=(1+\sqrt w)/2$，判据化为 $w>(2M/\sqrt{1+M^2}-1)^2$。上文的赤道法向二球可实现这些安装。

取两腿半角正切都为 $1/2$，则 $w=9/25$、$K=15/17$、$c/r=4/3$。名义轴取第一坐标轴，首次并列的半径满足 $\cos\eta_*=(4+\sqrt{22})/9$。在 $\cos\eta=71/73$ 的球冠中，恒等处处唯一胜出，一个取到最大值的轴是 $(71,12,12)/73$，其 $\ell^1$ 范数为 $95/73<4/3$。球冠扩大到 $\cos\eta=49/51$ 时，轴 $(49,10,10)/51$ 的范数为 $23/17>4/3$，半整门 $(1,1,1,1)/2$ 在此唯一胜出。[球冠极值和逐门复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313646462)

`ARGUED` 在赤道法向二球内一起旋转折行及其切向探针，固定十二门标架。安装轴改变时，端点法向重叠 $w$ 与两路输运的探针末端内积 $K$ 均保持原值。把素数 $2,3$ 用作两个相位钟。对每个按解析重数计的正零点高度 $\gamma$，取 $\xi=\{\gamma\log 2/(2\pi)\}$、$\eta_3=\{\gamma\log 3/(2\pi)\}$，方位取 $2\pi\eta_3$。由经典临界线定理 [@thm-ou-ch03-imported-rh]及固定频率 Landau 公式，每个非零整字符的高度和为 $O_{a,b}(T)$，因 $2^a3^b\ne1$；除以 $N(T)\sim T\log T/(2\pi)$ 后，Weyl 判据给出二维环面上的均匀分布。取轴的第三坐标 $z=2\xi-1$ 时，面积元 $dz\,d\phi$ 给出均匀球面。取余纬 $\theta=\pi\xi$ 时，安装测度为 $d\theta\,d\phi/(2\pi^2)$。两种测度都给并列方向零质量。

每个固定的 $k$ 都先取零点高度极限。随后改变折行的腿长，使 $k=c/r=1-\varepsilon$ 从下方趋近一。每条折行都作两种安装。由[均匀球面上的面积计算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7315494638)，等面积安装中每枚坐标半转唯一最近的频率都是 $\varepsilon^2/\pi+O(\varepsilon^3)$。等角安装中，第三轴的频率变为 $4\sqrt2\log(1+\sqrt2)\,\varepsilon/\pi^2+O(\varepsilon^2)$，另两轴各为 $2\varepsilon^2/\pi^2+O(\varepsilon^3)$。由三类门的内积，第三轴唯一胜出等价于 $|n_z|-|n_x|-|n_y|>k$。把方位折到第一象限并记 $s=\cos\phi+\sin\phi$，极帽边界的极距为 $\varepsilon/s+O(\varepsilon^2)$。等角安装按极距计量这块帽。等面积安装还乘随极距趋零的正弦因子。两种标定由此产生不同的频率阶。[面积积分与前 128 个零点的逐门区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7316174833)

`ARGUED` 等角标定还可以在有限高度分辨两个素数的影响。用不同素数 $p,q$ 分别给出余纬与方位相位，令 $M_X,M_Y,M_Z$ 为三枚坐标半转的旋子内积平方除以 $r^2$ 后，在 $0<\operatorname{Im}\rho\le T$ 的非平凡零点多重集上的均值。记该多重集大小为 $N(T)$，$L_T=T/(2\pi N(T))$。写 $C=\cos(\gamma\log p)$、$D=\cos(2\gamma\log q)$，单个高度的三个得分为 $(1-C)(1+D)/4,(1-C)(1-D)/4,(1+C)/2$，总和恒为一。由经典临界线定理 [@thm-ou-ch03-imported-rh] 和定频 Landau 公式，两个组合 $1-2M_Z$ 与 $2(M_Y-M_X)$ 的首项分别为 $L_T\log(p)/\sqrt p$ 与 $L_T\log(q)/q$，两者余项均为 $O_{p,q}(\log^2(2T)/N(T))$。混合项 $CD$ 的频率底为 $pq^2$ 与 $p/q^2$。取大于一的底或其倒数后，都不是整数素幂，故混合项的和没有 $T$ 阶贡献。余纬钟由极轴得分留下首项，方位钟由两枚赤道轴的得分差留下首项。[推导及三个有限高度的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7316588104)

`ARGUED` 在等角安装中固定允许相等的素数 $p,q$。在每个正零点纵坐标 $\gamma$，把同一折行路线的单位旋轴 $n$ 安装在极角 $\theta=\pi\{\gamma\log p/(2\pi)\}$、方位角 $\phi=\gamma\log q+\phi_0$，花括号表示小数部分。两路都在同一个非空多重集 $0<\gamma\le T$ 上按解析重数平均。换一个方位零点，两轴的平方得分差可能变化。令 $Q_X=n_x^2$、$Q_Y=n_y^2$，沿从 $X$ 轴朝 $Y$ 轴转 $+45^\circ$ 的方向 $(e_X+e_Y)/\sqrt2$ 取平方读数 $Q_+$，则 $2n_xn_y=2Q_+-Q_X-Q_Y$。再沿同一把方位尺读取单位赤道参考，记 $A=2\langle(n_x+i n_y)^2\rangle_T$、$B=\langle e^{2i\phi}\rangle_T$。单位参考在每个零点的方位与被测方向同相，两个读数在整个高度窗共用一个固定的 $\phi_0$。共同转角使两路均值同乘一个单位复数，故 $B\ne0$ 时比值 $A/B$ 与标架的方位零点无关。对固定素数 $p,q$，分母在充分大高度非零。上面的定频公式给出不同素数时 $A/B\to1$；共用素数时两项混频变为 $p^3,p$，极限为 $1-(\sqrt p+1/\sqrt p)/2<0$。若两路复均值分别承受 $|\Delta A|\le\varepsilon$、$|\Delta B|\le\varepsilon$ 的独立复加性扰动，$B\ne0$ 时，$\operatorname{Re}(A/B)$ 与 $\operatorname{Re}(A\bar B)$ 同号。记 $d_T=|\operatorname{Re}(A\bar B)|/\sqrt{|A|^2+|B|^2+2|\operatorname{Im}(A\bar B)|}$，初始内积为零时取 $d_T=0$。若 $\varepsilon<d_T$，原有的严格符号保持；在 $\varepsilon=d_T$ 时可使内积为零。记 $c_*$ 为上述比值的极限。由于 $N(T)\sim T\log T/(2\pi)$，两种选钟方式都满足 $d_T\sim(\log q)|c_*|/[q\sqrt{1+c_*^2}\log T]$。[方位读数与固定频率推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317291328) · [两路均值的精确容错半径](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317362238)

`ARGUED` 怎样在每个零点的方位原点都可能偏移时分辨两枚素数钟？固定一条非退化折行和两枚允许相等的素数 $p,q$。所有零点样本保持折行形状相同，只按等角方案改变旋轴 $n$ 的安装方向，取余纬 $\pi\{\gamma\log p/(2\pi)\}$、方位 $\gamma\log q+\eta_\gamma$，花括号取小数部分。另制备单位赤道参考向量 $s$，方位取 $\gamma(\log q-u/T)/2+\eta_\gamma$。这里 $u$ 是无量纲速率失谐量，$u=0$ 时参考以标称方位角速率的一半转动。在同一有向标架、同一漂移状态下，分别对两条向量沿 $X,Y,(X+Y)/\sqrt2$ 读平方投影 $I_X,I_Y,I_+$，得到复坐标平方 $(I_X-I_Y)+i(2I_+-I_X-I_Y)$。逐样本将 $2(n_x+i n_y)^2$ 乘以参考 $(s_x+i s_y)^2$ 的共轭，再在同一个非空正零点多重集 $0<\gamma\le T$ 上按解析重数平均。共同偏移 $\eta_\gamma$ 精确消去。在固定相对方位原点校准为零时，读数为 $H_T(u)=\langle(1-\cos(\gamma\log p))e^{i\gamma\log q+iu\gamma/T}\rangle$。在 $u=0$，展开余弦后的三个基数为 $q,pq,q/p$。由定频显式公式与 [@thm-ou-ch03-imported-rh]，各非零频率的均值趋零。同素数时 $q/p=1$，常数项给出 $|H_T|\to1/2$；异素数时 $|H_T|\to0$。固定的相对方位未知只会转动复均值，因此在极限读数集合上给每类同一闭复误差圆盘，半径达到 $1/4$ 时才首次接触。[测量构造与零点复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320124242)

参考速率的偏差怎样改变分辨率？令 $N(T)$ 为所用正零点多重集的大小，记 $L=T/(2\pi N(T))$、$k=2\pi$、$I=[7\pi/4,9\pi/4]$。在此失谐区间，同素数模长的最小值为 $mL+o(L)$，其中 $m=(2k)^{-1}\int_0^1(1-\cos(ks))\,ds/s\approx0.19398$。任一最小点满足 $u=k+L\,\mathrm{Si}(k)+o(L)$，$\mathrm{Si}(k)=\int_0^k(\sin t)/t\,dt$。异素数模长的最大值为 $ML(\log q)/\sqrt q+o(L)$，其中 $M=2\sin(\pi/8)/(7\pi/4)$。这里固定 $p,q$，令 $T\to\infty$。对每个非零频率，把定频显式公式的累计余项 $E(t)=o(t)$ 分部求和，附加误差至多为 $|E(T)|+\sup_I|u|\int_0^T|E(t)|\,dt/T=o(T)$。对零频项，零点计数公式给出归一化窗 $D(u)+LJ(u)+o(L)$，其中 $J(u)=\int_0^1(1+\log s)e^{ius}ds$。这些展开在 $I$ 上一致。零频窗 $D(u)=\int_0^1 e^{ius}ds$ 在 $k$ 有简单零点，计数密度的下一项在该处留下虚部。沿实轴调整 $u$ 可消去同阶的实部。即使两类的失谐可在 $I$ 内分别选择，两类模长间的空隙仍为 $L(m-M\log(q)/\sqrt q)+o(L)$；对每组固定素数，首项系数大于 $0.09$。[首个窗零点附近的最坏失谐与锐空隙](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320126002)

若两路另有逐样本的相对方位误差，零失谐读数能容许多大偏差？允许相对方位误差依赖样本及截止高度，设其绝对值至多为 $a/2$ 弧度，复平方使相位误差预算成为 $a$。当 $0\le a\le a_*$ 时，同素数最小极限模长为 $[(\pi-a)\cos a-2a-\sin a]/(2\pi)$，异素数最大极限模长为 $(a+\sin a)/\pi$。异素数的两相位在二维环面等分布，把每个相位向同一方向转动至多 $a$，先达到该方向时即停，可达到上界。同素数以负实轴为角原点，权为 $1+\cos\theta$，从这条轴分别向两侧转开至多 $a$，先达到对径方向时即停，可达到下界。令 $a_*$ 为 $(0,\pi/2)$ 内 $(\pi-a)\cos a=4a+3\sin a$ 的唯一解。两个界在 $a=a_*$ 首次相等。允许的相对方位误差小于 $a_*/2\approx0.18610$ 弧度时，两类仍有严格空隙，等号时可读出同一极限模长。[相对方位误差的锐阈值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320311865)

回到已配准门轴的折行最近门判定。在与 $i,j,k$ 依次配准的右手 Hamilton 标架中，按 $A\to B\to C$ 折行，三顶点依次取 $(\cos\alpha,\sin\alpha,0)$、$(1,0,0)$、$(\cos\beta,0,\sin\beta)$，其中 $0<\alpha,\beta<\pi/2$。此时只需比较恒等与 $g=(1,1,-1,-1)/2$ 的共轭。$S=\sqrt{1-K^2}-w/(1+w)$ 为正时 $g$ 唯一最近，为负时恒等唯一最近，等于零时两门并列。若两个读数分别落在 $(0,1)$ 内的闭区间，先将矩形与实锐角可行域 $0<w<1,\ 2\sqrt w/(1+w)\le K<1$ 相交。交集为空时没有相容路线，否则 $S$ 在交集上的最小值与最大值之间每个值都可实现，零值对应并列。例如 $w\in[13/25,3/5],\ K\in[9/10,97/100]$ 只容许恒等。矩形角点 $(13/25,9/10)$ 违反可行性，用它会多报一种门。[误差窗的精确端点与并列情形](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7311182319)

对正零点 $\rho=1/2+i\gamma$ 使用经典 RH 的临界线结论。$(\rho-1)/\rho$ 实部为正的平方根是 $(\gamma+i/2)/\sqrt{\gamma^2+1/4}$。用该平方根的实部给定法向重叠 $w_\gamma$，由此为谱标签指定几何钟。沿着虚部递增的零点， 有 $\tau_\gamma=1/(8\gamma^2)+O(\gamma^{-4})$、$|J|_{\max}=1/(16\gamma^2)+O(\gamma^{-4})$、$\delta_{\max}=1/(1024\gamma^4)+O(\gamma^{-6})$。

当 $\gamma$ 足够大时，也可以把这组平衡间隔的折线路径接合点置于腰部。记 $\alpha=\arccos\sqrt{w_\gamma}$、$r_0=(\sqrt2-1)/2$。经纬截面的逆 Gauss 度量为 $d\lambda^2/2+r(\lambda)^2d\varphi^2$，其中 $r(\lambda)=(\sqrt2\cos\lambda-1)/2$。从腰部沿经向和赤道分别走法向角 $\alpha$，实际弧体的两腿总长为 $\alpha(1/\sqrt2+r_0)$。直达法向弧上的正弦插值在 $C^1([0,1])$ 中给出 $\lambda(t)=(1-t)\alpha+O(\alpha^3)$ 和 $\varphi(t)=t\alpha+O(\alpha^3)$。由 $r(\lambda)=r_0+O(\alpha^2)$，两条实际路径的长度之差为
$$
L_{\rm fold}-L_{\rm direct}=
\frac{1/\sqrt2+r_0-\sqrt{1/2+r_0^2}}{2\sqrt2\,\gamma}+O(\gamma^{-3}).
$$
首项系数为正。即使两条路径的法向钟读数相同，以同一恒定实际弧长速度遍历时也需要不同的时长。

### 闭合原生门的平均作用会损失多少迹？ {#ou-native-closed-average-trace-loss}

本义的 64 个双侧 Hurwitz 字母归一化后作用为 $X\mapsto aXb^{-1}$，其中 $a,b$ 为带符号 Hurwitz 单位。考虑分别固定所登记基点法线 $N$ 的门字。闭合条件为 $a=NbN^{-1}$，因此在虚四元数切向坐标 $X=Ny$ 上，每个闭合门字作用为 $y\mapsto byb^{-1}$，属于正四面体旋转群。实际整数程序还可能限制可用门字。[64 个门算子](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md)

令 $M$ 为这些闭合切向作用在标架 $(Ni,Nj,Nk)$ 中的正归一化平均。以 $(M-M^\top)y/2=v(M)\times y$ 定义反对称部分的轴向量 $v(M)$。恒等的迹为三，轴向量为零。坐标轴半转的迹为负一，轴向量为零。八个三阶作用的迹为零，轴向量恰为 $(\pm1,\pm1,\pm1)/2$。这来自单位四元数 $w+x$ 的共轭作用，其迹为 $4w^2-1$，反对称轴向量为 $2wx$。分别记三阶作用和半转的总权重为 $p,q$，则 $3-\operatorname{tr} M=3p+4q\geq6\|v(M)\|_\infty.$

对完整的正四面体稳定子群，当给定可达的反对称轴向量 $v\in[-1/2,1/2]^3$ 时，这就是最小迹损失。八个三阶轴向量是该立方体的顶点。以总权重 $2\|v\|_\infty$ 取这些顶点的一个凸组合，其余权重给恒等，便达到等号。真实的单位轴 $n$ 上转角为 $\theta$ 的旋转，反对称向量为 $\sin\theta\,n$，迹损失为 $2(1-\cos\theta)$。所以在小角度下，闭合原生门用平均来匹配该反对称分量时，需要 $\theta$ 的一阶迹损失。用于实际短弧的相对旋转时，旋转量为 $t^2$ 阶，迹损失由 $t^4$ 阶提高到 $t^2$ 阶。

**方向相关的算子误差。** 记完整正四面体稳定子群为 $G$，取 $C=\operatorname{cone}\{g-I:g\in G\}$ 及 $K_n y=n\times y$。方向一阶误差系数为 $\delta(n)=\operatorname{dist}_{\rm op}(K_n,C)$。每个非恒等生成元的迹至多为 $-3$，于是有界锥元素的非负系数之和有界。当 $0<\theta\leq1/2$ 时，中心 $(R_n(\theta)-I)/\theta$ 的范数至多为一，最近锥元素的范数至多为二。该元素的非负系数之和至多为二，乘以 $\theta$ 后即可与补足权重的恒等组成凸组合。因此到凸包的距离除以 $\theta$，等于该中心到锥的距离。中心趋于 $K_n$。

将作用压缩到有向平面 $n^\perp$，再对平面旋转取共轭平均。这一操作收缩算子范数，得到一个复标量。原生单位轴 $a$ 上的正向三阶转动具有平面损失 $3(1+(a\cdot n)^2)/4$ 和平面反对称分量 $\sqrt3(a\cdot n)/2$。半转的平面损失非负，反对称分量为零。由此该锥投影到斜率至多为 $\kappa=2x/[\sqrt3(1+x^2)]$ 的楔形区域，其中 $x=\|n\|_1/\sqrt3$。计算投影后 $K_n$ 到该区域的距离，得到 $\delta(n)\geq1/\sqrt{1+\kappa^2}\geq\sqrt3/2$。在体对角轴上，取同轴正向三阶旋转的生成元与零的非负组合即达到等号。其余轴的下界严格更大。

上界可用立方体符号分布构造。设 $m$ 为 $n$ 的两个最大绝对坐标之和，并令 $\mu=n/m$。八个符号向量 $s$ 上存在满足 $\mathbb E s=\mu$ 和 $\mathbb E(ss^\top)=I$ 的概率律。令权重为 $(1+\mu\cdot s+\lambda s_1s_2s_3)/8$。积为一的四个符号向量中任意两个恰在两个坐标上不同，故 $\mu\cdot s$ 的幅度范围至多为二。选择 $\lambda$ 将该范围移到 $[-1,1]$ 的中心，反号向量的权重也非负。符号特征的正交性给出所需矩。符号 $s$ 所索引的三阶生成元为 $(ss^\top-3I+K_s)/2$，因此平均生成元为 $-I+K_n/(2m)$。沿锥内这条射线优化得到 $\delta(n)\leq2m/\sqrt{1+4m^2}\leq2\sqrt2/3$。

后一上界在面对角轴上取到。取 $n=(1,1,0)/\sqrt2$，垂直平面的两条轴沿 $(1,-1,0)$ 与 $(0,0,1)$。绕 $n$ 的半转正规化该群，对它的共轭取平均可消去与 $n$ 的交叉项。交换前两个坐标的反射也正规化该群，将转置用此反射共轭仍保持目标。对此操作取平均可消去平面的对称非对角项。记 $P,Q$ 为平面的两个对角损失，$v$ 为平面反对称分量。三阶生成元的三元组为 $(3/2,1,\pm1/\sqrt2)$ 或 $(1/2,1,0)$，坐标半转的三元组为 $(1,2,0)$ 或 $(2,0,0)$。故总有 $2P-Q\geq2\sqrt2 v$。误差在平面上的压缩范数为

$$
\sqrt{((P+Q)/2)^2+(1-v)^2}+|P-Q|/2
\geq (2P-Q)/3+(2\sqrt2/3)(1-v)\geq 2\sqrt2/3.
$$

第一个不等式取欧氏范数的支撑单位向量 $(1/3,2\sqrt2/3)$。因此一阶方向误差系数的最小值为 $\sqrt3/2$，在体对角轴上取得，最大值为 $2\sqrt2/3$，在面对角轴上取得。等号适用于完整的归一化稳定子群，更小的实际或整数稳定子群仍满足这里的下界。这里的操作是对各自闭合的门字作凸平均。

四面体顶点的仿射置换表示保持此处的算子范数问题。令 $B$ 的四行为 $(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)$ 除以二，则 $B^\top B=I$。映射 $M\mapsto J_4/4+BMB^\top$ 将正四面体矩阵多面体与偶置换多面体对应，并保持差的算子范数。Collins 与 Perkinson 将该多面体表示为三个四面体的自由和。[《Frobenius Polytopes》定理 4.4](https://arxiv.org/pdf/1102.0988v1)

### 从输运恢复法向钟的误差 {#ou-body-normal-clock-transport-inverse}

`ARGUED` 对平衡分段 $u=v=\sqrt w$，记 $\tau=-\log w$，并取 $J\ge0$ 的取向。相对输运的两个读数为 $S(\tau)=\sin J=\tanh(\tau/2)$ 与 $D(\tau)=\sin^2(J/2)=(1-\operatorname{sech}(\tau/2))/2$。

在 $0\le\tau\le H$ 内，绝对误差至多 $\xi$ 的单条报告以相容钟区间中点为最优估计。对读数 $Z$ 置 $G_Z=Z^{-1}$、$d_Z=\min(2\xi,Z(H))$；最坏误差为宽 $d_Z$ 的读数区间上 $G_Z$ 最大增量的一半。让报告为两端读数中点即达到下界。有符号正弦的逆 $G_S(s)=2\operatorname{artanh}s$ 凸，最大增量在上端，精确误差为 $[H-G_S(S(H)-d_S)]/2=2\cosh^2(H/2)\xi+O(\xi^2)$（固定 $H>0$）。

保真度逆为 $G_D(d)=2\operatorname{arcosh}(1/(1-2d))$。由 $D'(\tau)=\operatorname{sech}(\tau/2)\tanh(\tau/2)/4$，其导数先降至唯一最小值再升；滑动区间跨过此最小点时，增量导数递增，故最大增量仍在值域端点。精确误差为 $\frac12\max\{G_D(d_D),H-G_D(D(H)-d_D)\}$。小 $\xi$ 时下端控制，给出 $\sqrt{8\xi}+O(\xi^{3/2})$：零点附近二次保真度只有平方根反演精度，有符号正弦在该处有有限局部增益。

分段未知时，仅凭两个输运读数只能对钟给出下界。固定任意 $w$，非退化分段能取得从任意小的正值到平衡最大值的全部幅度。若精确的有符号幅度为非零值 $s$，则当区间 $[2\operatorname{artanh}s,H]$ 非空时，其中每个钟值在此模型内均可行。

若共同钟已独立测得，保真度也确定无序分段。固定 $w$，记 $s_w=\sqrt w$、$A_w=2(1+w)$。$u,v$ 是乘积为 $w$、和为 $1+w-A_w\delta$ 的两根。令 $q=\delta_{\max}-\delta$，则失衡幅度为 $|u-v|=\sqrt{4s_w A_w q+A_w^2q^2}$。其斜率在正 $q$ 区间递减，所以误差为 $\xi$ 时，最宽的相容失衡区间从平衡端点开始。记 $d=\min(2\xi,\delta_{\max})$，则失衡幅度的精确极小极大误差是 $\sqrt{4s_w A_w d+A_w^2d^2}/2$。这给出两腿接近平衡程度的锐平方根证书。交换两腿标签保持两个报告标量。

对上述 Cayley 重叠 $w_\gamma$，连续标定满足 $d\tau_\gamma/d\gamma=-1/[\gamma(4\gamma^2+1)]$。沿标定曲线，有符号正弦的导数为 $-1/(8\gamma^3)+O(\gamma^{-5})$，保真度的导数为 $-1/(256\gamma^5)+O(\gamma^{-7})$。所以固定大的 $\gamma$，对原始读数的无穷小误差，虚部的局部反演增益分别渐近于 $8\gamma^3$、$256\gamma^5$。这些导数增益针对指定的连续标定，谱标签把可用虚部限制在零点集合中。

## 限制在一条大圆时，哪些三点读数仍可见？ {#ou-great-circle-three-point-orders}

[成对边缘、三点谐波与六阶分离的推导](appendix-a-complementary-calibration-design.md#ou-great-circle-three-point-orders-details)

<a id="ou-taiji-subarc-holonomy-excess"></a>[太极子弧的霍普夫相位与超长](appendix-a-arc-body-taiji-subarc-clocks.md#ou-taiji-subarc-holonomy-excess-details)

<a id="ou-taiji-planar-round-clock"></a>[平面钟与圆球钟的同到达比较](appendix-a-arc-body-taiji-subarc-clocks.md#ou-taiji-planar-round-clock-details)

<a id="ou-taiji-gate-planar-clock"></a>[原生门词与平面钟](appendix-a-arc-body-taiji-subarc-clocks.md#ou-taiji-gate-planar-clock-details)

<a id="ou-taiji-gate-action-direction-inverse"></a>[用一次太极方向读数恢复下降后的门作用](appendix-a-arc-body-taiji-subarc-clocks.md#ou-taiji-gate-action-direction-inverse-details)
