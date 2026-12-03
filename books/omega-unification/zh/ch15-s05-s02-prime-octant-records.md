# 三个切面的观测历史能辨认什么？ {#ou-prime-octant-itinerary}

让观察者每次只记有向射线的三个坐标符号。在《量子几何》§30.6 的四分之一转实验中，24 个立方体旋转把起点 $(1,1,1)$ 送到全部八条有向体对角线，§30.7 的八个开八分体都已占到。加入模方为五的字母 $q=1+2i$，同一起点被送到 $(5,-7,1)/5$。原有的 $(1,-1,1)$ 与它同号，但新方向与任何原有对角线的归一化点积平方至多为 $169/225$。八个占位读数已经饱和，更细的角度读数仍揭示了一条原先不可达的方向。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

如果观察者继续深入同一个八分体，只知道自己仍在这三个坐标切面的同一侧，怎样找回选中的子三角？ `MODEL / ARGUED` 采用《量子几何》§30.7 的整数顶点细分。对有序列 $a,b,c$ 取本原边和 $x=a+b,y=b+c,z=c+a$。按 $(a,x,z),(x,b,y),(z,y,c),(y,z,x)$ 依次编为 $0,1,2,3$，连续三步就有 $64$ 个地址。以该子胞为新根时，原空间中两条局部射线的角度用 $M^{\mathsf T}M$ 读取，其中 $M=(a,b,c)$ 是当前三个顶点。若地址经过 $k$ 次中心分支，顶点张成的整数格的指数为 $2^k$。地址 $033$ 和 $303$ 都给指数 $4$，实际归一化 Gram 行列式却分别为 $8/3969$ 和 $2/539$。[整数格、换帧和乘积公式](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370028390)

对一条有标记的边，仪器读取 $K_{ab}=(a\cdot b)^2/[(a\cdot a)(b\cdot b)]$，另外两条边同理。保持书中顶点的次序，任取一个固定边只能得到 $19$ 个不同值。任取两条不同的固定边就能辨认该层的全部 $64$ 个地址。两个读数各自的绝对误差严格低于 $1/3465$ 时，判别对所有地址都有保证；若三条边全读，该界提高到 $1/756$。这两个半径都取自不同地址的最近读数向量在最大范数下距离的一半。达到半径时，中点可由两种地址共同报告。若再把顶点标签擦去并允许置换根胞的三个坐标轴，留下 $15$ 类形状，在这一层用归一化 Gram 行列式一个数就能分开它们。[全部地址、最近一对和误差证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370157394)

若观察者事先给出一根有理射线，四拍换根究竟要深入几层才能把它选作顶点？在当前胞的列基中，把射线写成非负本原三元组 $t=(a,b,c)$，令 $S=a+b+c$。若只有一个坐标非零，已经抵达顶点。若最大坐标 $t_j\ge S/2$，进入相应角胞，把它改成 $2t_j-S$；另外两项不动，坐标和严格减小。其余情形进入中心胞，把三个坐标分别改为 $S-2a,S-2b,S-2c$ 并除去公因数。两两相加是原坐标的两倍，因此 $S$ 偶时新和减半，$S$ 奇时和保持不变。和不变时，每项偏离 $S/3$ 的差都乘以 $-2$。除非三项相等，这种中心步只能连续出现有限次。于是每根有理射线都能在有限步判定。若抵达 $(1,1,1)$，它在每次再细分时都严格落于中心孩子内部。这给出了能一直瞄准、却永远不会成为顶点的方向。在角胞与中心胞的公共边上，两侧的本原逆坐标三元组互为置换。边的内部有两项非零，端点只有一项非零，所以任选一侧都能识别顶点。[整数逆变换与正向地址回放](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7372150225)

在下一次换根前能否看见这两类方向的差别？给每根新顶点标上出生边两侧较小的格指数，外边取唯一邻胞的指数。内边出生时分隔同一父胞的角孩子和中心孩子，两个指数的比恰为 $2$。以后每次用两端本原向量的和将这条边分成两段，两侧都由角孩子承接，指数之比保持。新中心取其出生胞的指数，中心孩子继承原来的等权中心。在第三层，指数为 $1,2$ 的新顶点各有 $27,3$ 根，指数为 $1,2,4$ 的新中心各有 $27,18,3$ 根。只在每个完整帧 $3h$ 计当层新生射线，$h\ge1$，将指数 $2^k$ 的计数乘以 $64^{-h}z^k$，记两份和为 $V(s),C(s)$，其中 $z=2^{-s}$。按共享边的出生层求和得
$$
C(s)=\frac{3(3+z)^2}{64-(3+z)^3},\qquad
(1+z)V(s)-C(s)=\frac{3z}{14}.
$$
两份非负级数在实点 $s=0$ 有简单极点，消去主部后 $2V-C$ 在该点的极限为 $5/7$。若先令 $s=0$，第 $h$ 帧中两倍的新顶点数减去新中心数，经加权为 $(3/2)8^{-h}$，对所有帧求和得到 $3/14$。由经典 RH [@thm-ou-ch03-imported-rh] 取 $s=\rho_1-1/2=i\gamma_1$，先在完整帧内求和，再对帧求和，得到 $2V-C\approx0.7364550+0.0008467i$。此处的收敛利用同帧指数相位的抵消。[逐边计数、内缝与第一枚非平凡零点纵坐标处的读数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7372252940)

三次重开局部根以后，若只保留三条有标记射线的相互夹角和定向，能继续原来的细分吗？这里的观察者在每次换根后都可以转动局部坐标轴。把地址每三位分一组，取 $012\,023\,100$ 和 $230\,201\,122$。两胞的三条有标记边分别等长，顶点次序也给出相同的定向，所以沿对应短弧绕行一圈的自旋 $1/2$ 贝里相位相同。两份本原整数列架的行列式都是 $2$。然而，第二胞的三列长度平方与第一胞对应列的比值为 $9,1,1/9$。再选一次中心胞时，三条新射线分别经过两列之和。父胞共同的归一化 Gram 行列式 $2/135868321755$ 随之变为两个不同的值 $8/14559647131029$ 和 $8/13769551894685$。在四个分支等概率、各步独立的模型中，两个前缀经过中心的次数也相同。用同一个黎曼零点高度 $\gamma$ 读取格指数相位，两次都得到 $2^{-i\gamma}$。[整数顶点、同向相位与非负算术级数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370330116)

观察者可以在换根前多测两个角，找回下一拍所需的相对长度。沿 $a,b$ 所在的大圆记 $\theta=\angle(a,b)$、$\phi=\angle(a,a+b)$。因为 $a\times(a+b)=(a+b)\times b$，有
$$
\frac{\|b\|}{\|a\|}=\frac{\sin\phi}{\sin(\theta-\phi)}.
$$
同样测一次 $a,c$ 边上的和射线，就有全部三列的相对长度。结合原来的三个夹角，它们确定本原列阵 $B$ 的 Gram 矩阵 $H=B^{\mathsf T}B$ 到一个共同正因子。下一步以局部列阵 $A$ 细分时，只需更新 $H\mapsto A^{\mathsf T}HA$，共同因子在角度读数中约去。深层窄胞对测角精度要求更高。例如连续 $n$ 次保留第一个角，得到 $a=(1,0,0)$、$b=(n,1,0)$。在此胞固定父角 $\theta$，用弧度计量 $\phi$，有 $\partial_\phi\log[\sin\phi/\sin(\theta-\phi)]=(n+1)^2+1$。同样微小的测角偏差在相对长度上会产生随深度增长的一阶相对误差。

用这个度量读一次《量子几何》§30.10 的路径预算，换根的作用就可以定量检验。 `MODEL / ARGUED` 在子胞 $B=(a,b,c)$ 中取非零枢轴 $x=q(a+b)+pc$，其中 $p,q\ge0$。仪器测量单位方向 $x/\|x\|$ 垂直于父空间中平面 $\operatorname{span}(a,b)$ 的分量模平方。写 $r=(q,q,p)^{\mathsf T}$、$H=B^{\mathsf T}B$，由 $(a\times b)\cdot x=p\det B$ 得
$$
K_B(p,q)=\frac{p^2\det H}{(H_{11}H_{22}-H_{12}^2)\,r^{\mathsf T}Hr}.
$$
在正交根上这就是 $p^2/(2q^2+p^2)$。在子胞上，三列之间的内积非负，故 $q=0$ 给出最大法向份额。三级的 $64$ 个子胞中，这项最大份额落在 $[1/90,1/10]$，只有地址 $000,111$ 达到上端。取全中心 $333$ 时它等于 $32/473$。第二级每片内部任意两条射线的夹角余弦至少为 $4/5$，从而其任意后代的法向份额至多为 $9/25$。若观察者将借调量设为实测的最大法向份额，即 $\kappa_\perp=K_B$，加上面内预算 $1/5$ 后，总量至多为 $14/25$，低于阱深 $3/5$。原模型给定的外层借调量 $1/2$ 要由观察者的额外制备提供。[原模型的预算](https://github.com/the-omega-institute/trureturing-books/blob/146fe04bbb91c7a5e5e0089f5315b143b694bb95/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#sec-ch30-10-3) · [64 片的复算与任意深度的界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370798722)

同一测量还能接到零点读数。各步独立等概率选择子胞，在每个完整帧深度 $3h$ 对最大法向份额取平均，求和时把每条地址再乘其格指数的 $-s$ 次幂。所得非负系数级数记为 $N(s)$。连续两次选中心会使坐标和为一的截面上的子胞直径至少缩小一半，这给出 $\Re s>-\log_2(2\sqrt{43}-12)$ 内的绝对收敛。取上半平面的第一枚零点 $\rho_1$，由经典 RH [@thm-ou-ch03-imported-rh] 得 $s=\rho_1-1/2=i\gamma_1$，故每个格指数 $I$ 的权重 $I^{-s}$ 在此处为单位相位。几何尾界适用于整个虚轴。由前三轮和根胞得到 $N(i\gamma_1)\approx1.003970+0.002404i$，计入所有更深地址后的绝对误差小于 $0.000092$。若每轮重新制备一副正交根并把最大法向份额设为一，读到的级数则在实点 $s=0$ 有一个简单极点。[收敛估计、零点区间与无限尾界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370798722)

换根能保住全部夹角。若连三根射线的本原整数代表的欧氏长度也保住，外部晶格还看得见转动吗？取北向射线 $v=(1,1,1)$，用 $(3,2,1),(2,3,1)$ 和它围成第一个三角形，用 $(1,2,3),(2,1,3)$ 和它围成第二个。绕 $v$ 半转，对向量 $x$ 的作用为 $Qx=\tfrac23(x_1+x_2+x_3)v-x$。它将三个带标签顶点依次对应，两个正八分球三角形的立体角与闭路自旋相位相同。固定父格以后，$Qx$ 为整数向量的条件恰是 $3\mid x_1+x_2+x_3$，正好保留三分之一的格点。两组三列各自都是这个子格的一组基。一般地，两个整数列阵 $A,B$ 若相差一个有理旋转 $Q=BA^{-1}$，则 $Q$ 的最小分母整除 $|\det A|$。三平方模四排除了偶分母，故 $3$ 是能产生这种外部差异的最小指数。这里允许一般本原整列。原生四叉树的行列式只含素因子 $2$，其全尺度 Gram 已决定标架到有符号坐标置换。[正坐标构造及各奇素幂的整除界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7371568778)

把父格上的所有有理旋转都作为观测设置，按指数 $n$ 数不同的共同子格，记为 $f(n)$。固定父格的轴标签，每个子格只计一次。这个实验怎样用到黎曼零点？Baake 对立方晶格的计数给出 $f(1)=1$，偶数项为零，奇素幂处 $f(p^k)=(p+1)p^{k-1}$，互素指数的计数可相乘。以线性窗 $1-n/X$ 加权，令 $E(X)=\sum_{n\le X}f(n)(1-n/X)-X^2/\pi^2$。第一项是非负计数，第二项是其平滑主项。前者的 Dirichlet 级数 $\Phi(s)$ 含有因子 $1/\zeta(2s)$。在本书的经典 RH 输入下 [@thm-ou-ch03-imported-rh]，上半平面的第一枚零点 $\rho_1$ 在余项的 Mellin 变换中留下 $s=\rho_1/2$ 的极点。将单侧假设和一个十六次非负三角多项式代入 Landau 的正性论证，得到 $\limsup E(X)/X^{1/4}\ge0.04248$ 和 $\liminf E(X)/X^{1/4}\le-0.04248$。这里的下界针对给定线性窗，数的是不同共同子格；原生四拍门址的频率须另由细分规则计算。[Baake，命题 3.3](https://doi.org/10.1007/978-94-015-8784-6_2) · [Mellin 积分、两侧下界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7371627323)

`ARGUED` 回到模方为五的旋子字母，反复施加它，每步记录一次八分体。它保持 $x>0$，把 $y+iz$ 乘以 $z_0=(-3+4i)/5$。写 $z_0=e^{2\pi i\beta}$，取 $0<\beta<1$。若 $z_0$ 是单位根，则 $z_0+z_0^{-1}=-6/5$ 应为有理代数整数。因此每步转过的圈数是无理数，轨道在可达的四个八分体上各有 $1/4$ 的访问频率。长度为 $k$ 的连续记录恰有 $4k$ 种。它们在角度圆周上的分界点是 $j/4-r\beta$，其中 $0\le j<4$，$0\le r<k$。这些点两两不同。每个词对应若干四分之一圆弧的交集，在其首个圆弧内连通；稠密轨道访问每段开区间。起点相位 $1/8$ 避开所有边界。这里的操作始终是同一个门。

旋子提升还能读出另一项信息。对 §30.8 双覆盖实验中的 $u=(1+i)/\sqrt2$，有 $u^4=-1$、$u^8=1$。用 $u^4$ 作共轭时，每条空间射线都回到原位。整条轨道的旋子同时改号，也保持逐步的方向记录。另设有符号的参考旋子，就能在第四步和第八步读出相反的重叠符号。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)

§30.9 的膨胀矩阵把 $(S,M)$ 变为 $(7S+6M,S+M)$，两类计数中 Mystic 的极限占比为 $4-\sqrt{15}$。若固定一个规则，每步从有限长八分体记录输出一个符号，该符号的频率必在 $\tfrac14\mathbb Z+\beta\mathbb Z$ 中，因为每个被选记录对应以上述分界点为端点的区间。由盖尔丰德–施奈德定理，$\beta$ 是超越数：若 $2\beta$ 为无理代数数，取 $\log(-1)=i\pi$，则 $(-1)^{2\beta}=z_0$ 应为超越数。这个频率群不含无理代数数，从而排除了用这种规则产生上述 Mystic 占比的途径。Chair44 的八个单位立方格中占七格，计量的是原型的空间体积；相邻原型怎样拼合还取决于接触规则。这些推导依赖指定的旋子与观测规则，独立于冻结的经典黎曼猜想。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [盖尔丰德原文](https://www.mathnet.ru/eng/im4924) · [整数复算](https://github.com/the-omega-institute/trureturing-books/blob/f8d665c4bb202da05e50fa71dd6ce9386a6ff90e/books/omega-unification/replay/prime-octant-itinerary.py)

把一次八分球选址的六位送给另一种层级读头，哪些信息会随它传下去？ `MODEL / ARGUED` 将六位分作低、高两个三位字 $u,v$，坐标 $j$ 上的四进数字取 $u_j+2v_j$，故一帧选择中心的次数是 $k=u\cdot v$。在 Chair44 的代换闭包 $Y_0$ 中，以 $u,v$ 依次作为两层低位偏移。观察者保留全部前缀，直到粗层允许的标签在当前格址上全给出同一结果。第一帧后全部 $64$ 个前缀仍有歧义。两帧之后，按总中心数从零至六排列，尚有歧义的前缀数为 $(117,99,105,66,9,3,1)$。将每层未解码前缀的均匀质量乘上格指数的 $-s$ 次幂，再从零帧起求和。$s=0$ 给出平均等待 $221/105$ 帧。实际子椅的转移表在每两层检查一次时只需七类状态，最大特征值在实变量 $z=2^{-s}>0$ 上为 $(3+z^3)/64$。于是未解码级数的实收敛边界恰为 $-\log_2(61)/3$，那里有简单极点。[实际子椅的标签来源](https://github.com/the-omega-institute/trureturing-books/blob/f56f3e9eaf65f613cc0f78a25b12a725b78ad77a/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [带权转移与留数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7371189376)

在 Spectre 的两类型替换上，可以明确指定同样六位怎样接线。每层以一个三位字从八槽中选一槽。单砖的八槽填七个单砖和一个 Mystic，Mystic 的八槽填六个单砖、一个 Mystic、一个空槽。到空槽即停。从一枚单砖起步，每两层检查一次，计入两层都走通的历史。说明两个 Mystic 槽和那个空槽的号码，共有 $448$ 种接线。它们的无权两层计数矩阵都等于 $\left(\begin{smallmatrix}55&48\\8&7\end{smallmatrix}\right)$，按均匀帧权重从零帧起求和都得到 $4160/129$。以同一个 $z^k$ 标记走通的帧，则有 $100$ 个不同的计数矩阵。实收敛横坐标约在 $[-0.065676,-0.057885]$ 内，两端各有三种接线达到相应极值。改变槽号保留了替换计数，却会改变格指数与走通事件的关联。将一个槽进一步指认为砖面上的具体位置，需要相应的摆位数据。[全部接线与第一正零点的两端读数](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7371262918)

若让两个读头接收同一串六位字，两者能继续多久？只要 Chair44 的候选标签仍有多个且 Spectre 槽仍合法，就保留这条历史。依次写出单砖的 Mystic 槽、Mystic 自身的 Mystic 槽和空槽。两种接线 $(0,1,0),(7,6,7)$ 在两帧后均留下 $362/4096$ 的历史；若两端各自独立取字，该概率高出 $4953/1048576$。两种接线的首次停止时间在每个帧数上的分布也相同，平均为 $10909873/5248320$ 帧。格指数却能区分它们。按 $z=2^{-s}$ 标记存活前缀，前者的正实收敛半径是 $(3969/64)^{1/3}$，后者的是 $(\sqrt{249}-1)/2$。联合计数用书中的低位优先 Chair44 前缀和从根向下的 Spectre 槽。若在枚举中反转整个字，一端用图像向前更新时，另一端须用原像检验给定根的可行性。[联合转移与两帧直接复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7372485252)

**素数幂能为这些观测记录提供样本吗？** 取周期为 $T=\log(5)/\beta$ 的对数钟，在起始尺度 $X$ 把相位零点放在四分之一圆弧的边界上。尺度 $x$ 的相位为 $\log(x/X)/T$ 圈，故 $x\mapsto5x$ 恰好前进一个模方为五的旋子步。在完整一圈 $(X,Xe^T]$ 中，把边界归入以它为右端点的区间。每种长度为 $k$ 的记录选出一段长度为 $\ell$ 的起始相位区间，对应尺度区间 $(a,b]$。从素数幂中抽取的是起始样本，后续符号由已知旋转读出。

给 $n=p^j$ 赋权 $\Lambda(n)/n=\log(p)/n$，再把区间总权重除以 $T$。用连续测度 $dx/x$ 作同一计算，结果是 $\ell$。[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 提供[冻结的切比雪夫界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) 所需的输入。令 $C=7/8$、$f(X)=\log^2(X)/\sqrt X$。对 $X\ge5000$，以 $E(x)=\psi(x)-x$ 作分部积分，得到
$$
\left|\frac1T\sum_{a<n\le b}\frac{\Lambda(n)}n-\ell\right|
\le C f(X)\left(\frac2T+\ell\right).
$$
在除以 $T$ 之前，两个端点的误差合计至多 $2Cf(X)$；$|E(x)|/x^2$ 的积分至多为 $Cf(X)\log(b/a)$。这个界对任意长度的单个记录成立。要取得概率频率，还须用实测总权重归一化。

`ARGUED / CERT` 若记录的两个端点满足 $b-a>C(\sqrt a\log^2a+\sqrt b\log^2b)$，其中必有算术样本。取 $X=10^{12}$，此判据覆盖**全部 1908 种长度为 477 的记录**。长度增至 478 时，有区间超出该估计的分辨能力。在较小尺度可由精确筛法直接判定。取 $X=5000$，39578 个素数幂样本覆盖长度 92 的全部 368 种记录。长度 93 时恰缺一种，其区间包含的整数是 7130 至 7147。取 $X=10000$，第一种缺失记录的长度为 330。长度 329 时，归一化后的实测频率与几何区间长度之间的总变差为 $0.05313862$。对数钟属于模型选择，大尺度覆盖保证使用冻结的算术界，有限尺度的占位数由筛法给出。[区间界与筛法复算](https://github.com/the-omega-institute/trureturing-books/blob/547f6096b24559f7070254507fdd370d910d9973/books/omega-unification/replay/prime-octant-log-clock.py)

若要在区间 $(a,b]$ 中找到素数，可以从同一个下界中扣除高次素数幂的贡献。对每个 $j\ge2$，满足 $a<m^j\le b$ 的正整数 $m$ 至多有 $1+(b-a)/(j\sqrt a)$ 个，每个素底数的权重 $\log p$ 至多为 $(\log b)/j$。对 $2\le j\le\lfloor\log b/\log 2\rfloor$ 求和，利用 $\sum_{j\ge2}1/j^2<1$，可从切比雪夫增量的下界中扣去
$$
(\log b)\left(\frac{b-a}{\sqrt a}+\log\frac{\log b}{\log 2}\right).
$$
取 $X=10^{12}$，扣除后上述 1908 个区间各自的素数权重 $\sum_{a<p\le b}\log p$ 仍超过 $267496534$，因此每种记录都有素数起点。长度增至 478 时，其中 1911 个区间仍通过这个素数判据。剩余区间含有整数 $1960285590217$，试除至其平方根可验证它是素数。由此全部 1912 种记录都有素数起点。在有限筛查中，两种起点已经可以辨别。取 $X=5000$，首次出现“有高次素数幂而无素数”的记录长度为 457，区间内的整数为 6230 至 6245，唯一的素数幂是 $79^2$。取 $X=10000$，这种区别首次出现于长度 335，区间内的整数为 12166 至 12196，唯一的素数幂是 $23^3$。[素数与高次幂分别复算](https://github.com/the-omega-institute/trureturing-books/blob/a4737ddafe1a14fa7c632b26b9c39a61a9ba271f/books/omega-unification/replay/prime-octant-log-clock.py)

## 两圈的记录能分辨旋子在哪一层吗？ {#ou-two-turn-prime-spin}

在上面的对数钟上连续观测两圈，将相位写为 $j+u$，其中 $j\in\{0,1\}$、$0<u\le1$。固定 §30.8 所用的初始符号参考，在单位复数子群取连续提升 $q(j+u)=(-1)^j(\cos\pi u+i\sin\pi u)$。相同 $u$ 的两个提升互为相反数。它们共轭作用于每条空间射线的结果相同，此后再施加任意相同的旋子步，八分体符号仍逐步相同。这里的一圈是对数钟走过空间旋转的一整圈，给定的是有向提升的起点。[§30.8 的历史提升](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)

`ARGUED / CERT` 给两圈相等的先验概率。在每圈内部，用该圈的 $\sum\Lambda(n)/n$ 归一化，记 $P_j(w)$ 为观测到长度 $k$ 的记录 $w$ 的概率。只读记录时，每种记录都应猜较常产生它的那一圈，因此最优成功率为
$$
A_k=\tfrac12\sum_w\max(P_0(w),P_1(w))
=\tfrac12+\tfrac14\sum_w|P_0(w)-P_1(w)|.
$$
取 $X=5000$，两圈分别包含 39578 和 2753443 个素数幂起点。只看一个符号时 $A_1=0.50038160\ldots$，看 93 个符号时 $A_{93}=0.51751053\ldots$。这个统计优势来自两圈的算术采样。令 $X_j=Xe^{jT}$，每种记录对应的相位区间长度为 $\ell_w$。由上面的冻结切比雪夫界，除以 $T$ 的区间质量与 $\ell_w$ 相差至多 $C f(X_j)(2/T+\ell_w)$，总质量与 $1$ 相差至多 $C f(X_j)(2/T+1)$。按实测总质量归一化后，对 $4k$ 个区间求和，就得到 $A_k-1/2=O(k\log^2 X/\sqrt X)$。因此当 $k=o(\sqrt X/\log^2 X)$ 时，最优成功率趋于 $1/2$。

`MODEL` 若仪器还能相对已校准的旋子参考读取一个带符号内积，判别条件随之改变。观测记录把 $u$ 定位到长度为 $\ell$ 的区间。选该区间中点的提升作单位参考，第一圈的内积至少为 $\cos(\pi\ell/2)$，第二圈的内积至多为其相反数。两端的提升相隔 $\pi\ell$，任取单位参考，至少一个端点到参考的角距不小于 $\pi\ell/2$。因此整个连续区间上可保证的符号裕量恰为 $\cos(\pi\ell/2)$，半开端点按极限计。加性误差的绝对值严格小于该裕量时，符号判别一定正确。对所有记录取最宽区间，所得最佳一致裕量在 $k=1$ 时为 $0.92387953\ldots$，在 $k=93$ 时为 $0.99998767\ldots$。这里需要可测的相对符号和按记录选取参考的能力。[两圈素数幂筛法与符号裕量](https://github.com/the-omega-institute/trureturing-books/blob/b87c52a1e02becb8ba78c435f97624efb1d48cac/books/omega-unification/replay/prime-octant-log-clock.py)

### 参考只能由 64 卦门制备时 {#ou-native-spin-reference}

在上述带符号读数中，现从单位种子出发，用 §38.18 的双侧门制备参考。仪器保留校准好的相对符号，可以在输出端反转读数极性。枚举 $h_a\bar h_b/4$ 得到 23 个不同输出。加入反向极性恰得 24 个 Hurwitz 单位，含八个有符号坐标轴向量和十六个四坐标皆为 $\pm1/2$ 的向量。单位种子的一步输出只缺 $-1$。每个门的左右因子 $h_a/2,\bar h_b/2$ 都是 Hurwitz 单位，这个有限群对乘法封闭。任意长度的原生门字给出的参考也落在其中。若要求每步整除，留下的单位整点都在坐标轴上。[§38.18 的门表](https://github.com/the-omega-institute/trureturing-books/blob/e8b813180f3fb7adcc364fc41f05bb5376d1af94/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED / CERT` 对任意单位提升 $m$，从这组参考取得的最大内积绝对值为
$$
H(m)=\max\{\|m\|_\infty,\tfrac12\|m\|_1\}\ \ge\ 1/\sqrt2 .
$$
选取最大坐标或逐坐标选半单位的符号即可达到最大值。下界来自 $1=\sum m_i^2\le\|m\|_\infty\|m\|_1\le2H(m)^2$。等号恰在两个非零坐标的绝对值均为 $1/\sqrt2$ 时成立。在 $q(u)=(\cos\pi u,\sin\pi u,0,0)$ 上，首个八分体符号已足以选中绝对值最大的坐标并校准其极性。相位 $u=1/4$ 恰达到等号。因而每个记录长度 $k\ge1$ 的连续最坏误差裕量都等于 $1/\sqrt2$，只用整除门也能达到。相比之下，上段长度 93 的 $0.99998767\ldots$ 需要可自由选择的中点参考。

`MODEL / CERT` 固定最不利中点 $m=(e_0+e_1)/\sqrt2$，改变穿过该点的弧的方向。令 $b_1=(e_0-e_1)/\sqrt2$、$b_2=(e_2+e_3)/\sqrt2$、$b_3=(e_2-e_3)/\sqrt2$。弧为 $m\cos s+t\sin s$，其中 $t$ 为垂直于 $m$ 的单位切向，$|s|\le\delta\le\pi/8$。在中点具有正内积的六个单位参考是 $(m\pm b_j)/\sqrt2$，其他参考线在中点的读数为零或可由反转极性得到。选择一个参考覆盖整条弧，最佳一致符号裕量恰为
$$
\frac{\cos\delta-\sin\delta\min_j|\langle t,b_j\rangle|}{\sqrt2}.
$$
这是六个参考各自较差端点读数的最大值。只用整除门时，式中的最小值换成 $|\langle t,b_1\rangle|$。例如取 $(\cos\delta,\sin\delta)=(24,7)/25$。当 $t=b_1$ 时，整除门和全部有理门的裕量平方分别为 $289/1250$ 和 $288/625$。把切向改为 $(b_1+2b_2+2b_3)/3$，中点、弧长与两端对中点的保真度都相同，两种门表的裕量平方却都变为 $169/450$。两个例子的端点各有有理齐次坐标。这里测出的是弧相对固定参考装置的方向。

`ARGUED / CERT` **把弧转到任意方向，整个读数最弱时是多少？** 固定半角 $0<\delta\le\pi/8$。先给定弧的中点与切向，再从上述 24 个带极性的单位中选一个参考，沿整条弧保持不动。即使允许中点在 $S^3$ 上任取，所有弧中最小的最佳读数仍有精确值
$$
M(\delta)=\frac{\cos\delta-\sin\delta/\sqrt3}{\sqrt2}.
$$
等号要求中点恰有两个绝对值相等的非零坐标。把这两个坐标移到前两位并调成正号后，切向在 $b_1,b_2,b_3$ 上的三个分量必须等模。例如，两端取 $(3,2,1,0)/\sqrt{14}$ 和 $(2,3,-1,0)/\sqrt{14}$，则 $\tan\delta=\sqrt3/5$。使最小端点读数最大的参考恰有六个，读数平方为 $2/7$。这给出了有理齐次端点可以达到等号的例子。

上界来自前面的固定中点公式。下界需要控制同时改变中点与切向的情形。令 $\alpha=\tan\delta$，将中点坐标的绝对值排成 $p_0\ge p_1\ge p_2\ge p_3$。换到正交基 $(m_0,b_1,b_2,b_3)$，其中 $m_0=(e_0+e_1)/\sqrt2$。中点的新坐标为 $(a,x)$，其中 $a=(p_0+p_1)/\sqrt2$，$x=(p_0-p_1,p_2+p_3,p_2-p_3)/\sqrt2$。记 $r=\|x\|_2$。若 $r\ge3\alpha/4$，单靠最佳中点读数及其可能的最大下降量，已有严格强于 $M(\delta)$ 的下界。若 $0<r<3\alpha/4$，同时压低靠近中点的六个参考会迫使单位切向的后三个坐标的绝对值之和超过 $\sqrt3$，与柯西不等式矛盾。因此只有 $r=0$ 可以取等，再由固定中点公式得到切向条件。推导只用欧氏内积和这张门表。要将有符号读数用于 §30.8 的双覆盖实验，仪器还须保留相对极性的校准。[两种情形的逐步估计](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7359358994)

在有限算术样本中，最不利读数由最接近分界相位 $1/4$ 或 $3/4$ 的素数幂给出，距离按对数钟计算。取 $X=5000$，第一圈的最不利样本为 $15661$，裕量 $0.707116254243\ldots$；第二圈为 $14786221$，裕量 $0.707106784384\ldots$。这些值来自逐个核验分界两侧的相邻素数幂。对增大的 $X$，冻结的经典 RH 通过上述切比雪夫界控制相同的几何读数。令 $a=Xe^{T/4}$、$\epsilon=Cf(a)$。当 $\epsilon<1/3$ 时，取 $b=a(1+3\epsilon)$，由 $f$ 递减可得 $\psi(b)-\psi(a)\ge a\epsilon(1-3\epsilon)>0$。因此有样本在分界右侧至多 $\log(1+3\epsilon)/T$ 圈处。由坐标内积的连续性及其有界导数，样本最坏裕量高于 $1/\sqrt2$ 的量为 $O(\log^2 X/\sqrt X)$。门表的几何界独立于 RH。[整数门表、弧端点与素数幂复算](https://github.com/the-omega-institute/trureturing-books/blob/2d0b39933d6d42b622b7d1ec8fc1021cad08465b/books/omega-unification/replay/prime-octant-log-clock.py)

`ARGUED / CERT` **允许时钟跳拍或一拍输出多个符号，能否读出 §30.9 的 Mystic 比例？** 取范数为五的旋子，对它的每个长度为 $k$ 的八分体记录 $w$ 指定一个有限输出串。记串长为 $L_w$，其中的 Mystic 标签数为 $A_w$，允许空串。若平均输出长度 $D=\sum_w L_w\ell_w$ 为正，由起始相位的等分布性，依输出符号数计的比例为
$$
F=\frac{\sum_w A_w\ell_w}{\sum_w L_w\ell_w}.
$$
每个单元的长度 $\ell_w$ 都属于 $\tfrac14\mathbb Z+\beta\mathbb Z$，故可将 $F$ 写成有理系数的 $(a+b\beta)/(c+d\beta)$。若 $F$ 为无理代数数，交叉相乘便会使 $\beta$ 成为代数数，除非所得方程的两个系数同时为零。后一情形由分母非零可知 $F$ 为有理数。因此原有切面配合任意这种变长时钟，都无法产生 $4-\sqrt{15}$。若在一圈的 $4-\sqrt{15}$ 处增加一刀，统计相位落入 $(0,4-\sqrt{15}]$ 的次数，即可得到这个比例。目标数值由新增切面的位置给出。要重建铺砌的空间邻接规则，还需要额外的观测。

例如，让连续记录 $(0,1)$ 输出 $MM$，$(0,2)$ 输出 $S$，其余均输出空串。两个有效单元的长度为 $u=1/2-\beta$、$v=\beta-1/4$，故比例 $F=2u/(2u+v)=0.74240291\ldots$。按上文给每个素数幂起始样本赋权 $\Lambda(n)/(nT)$，在 $X=5000$ 后的第一圈测得 $0.74314597\ldots$。令各单元的误差界为 $e_w=(7/8)f(X)(2/T+\ell_w)$。当 $D>\sum_w L_w e_w$ 时，由冻结的切比雪夫界可得
$$
|F_X-F|\le\frac{\sum_w|A_w-FL_w|e_w}{D-\sum_w L_w e_w}.
$$
从实测分子减去 $F$ 倍的实测分母，其连续比较量恰为零，对余项逐项取界即可。取 $X=10^{12}$，本例的误差界小于 $0.001185$。这个采样估计通过切比雪夫界使用冻结的经典 RH。排除 Mystic 比例则只用到原有切面的位置和 $\beta$ 的超越性。

实测输出的总权重为正时，还能在每个有限样本上精确排除 Mystic 比例。将两个带 Mangoldt 权重的计数同时乘以 $T$ 和样本整数 $n$ 的一个公倍数，所得都是 $\log p$ 的非负整数系数和，分别等于 $\log A$、$\log B$，其中 $A\ge1$、$B>1$ 为整数。于是 $B^{F_X}=A$。由格尔丰德–施奈德定理，$F_X$ 不可能是无理代数数，因而也不可能等于 $4-\sqrt{15}$。 [复算变长时钟](https://github.com/the-omega-institute/trureturing-books/blob/2d0b39933d6d42b622b7d1ec8fc1021cad08465b/books/omega-unification/replay/prime-octant-log-clock.py)

### 观察者保留有限内部记忆时能读出哪些比例？ {#ou-octant-finite-memory}

给观察者一组有限状态。每拍读出当前象限 $j$，按象限与状态 $(j,s)$ 输出一个指定的有限符号串，再按 $s\mapsto f_j(s)$ 更新状态。允许输出空串。仍用范数为五的旋子步长 $\beta$ 和原有四个切面。取轨道不碰切面的初始相位，前面的种子 $1/8$ 就满足这一点。

`ARGUED` 若每个 $f_j$ 都是置换，令 $c$ 为四个置换生成的群从初态可到达的状态数。每一对“当前象限、可达状态”的出现频率恰为 $1/(4c)$。例如，设有三个状态，前两个象限分别交换 $(0\;1)$ 与 $(1\;2)$，其余两个象限保持状态。交换顺序会改变终态，但只数某一指定象限与状态配对的探测器，读数恒趋于 $1/12$。证明可以画成方格。每个状态配四个横向首尾相接的方格，从 $(j,s)$ 的上边穿到 $(j,f_j(s))$ 的下边。每升高一个单位向右走 $4\beta$ 个单位，轨线依次穿过的上边正好记录各拍的象限与状态。由 Gutkin–Veech 关于连通方格平移曲面上无理斜率轨线的等分布定理可得上述频率。过边前短短一段轨线扫出的条带，其面积等于边上区间长度乘以条带的竖直厚度。[无理方向等分布，定理 E](https://doi.org/10.1007/s40879-023-00623-2)

允许状态更新遗忘信息后，可能的频率更多。对**任意**这样的有限状态机，在一条给定轨道上，每输入一拍的极限计数都属于 $c^{-1}(\tfrac14\mathbb Z+\beta\mathbb Z)$，其中整数 $c$ 至少为一，至多为状态总数。只要平均输出串长为正，按输出符号数计的单一标签比例便可写成有理系数的 $(a+b\beta)/(d+e\beta)$。因此 §30.9 的 Mystic 比例 $4-\sqrt{15}$ 对有内部记忆的这类观察者仍不可达。证明用到旋转圆的一组有限覆盖层。足够长的容许历史把状态压到一个集合，此后每拍更新都将这个集合双射地送往下一集合。在相位区间上重标集合中的状态后，只需记录四个切面处的置换和相位绕圈时的一次置换。初态与开头一段有限的输入可以决定轨道最终进入哪个连通分支。上述方格曲面于是给出各区间的频率，恰为区间长度除以所在连通分支的层数。[推导及适用条件](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7359972505)

`MODEL / CERT` **算术读数如何看到一位记忆？** 在状态中存下前一象限，另有一位每拍翻转。前一象限为 0、当前象限为 1 且记忆位为 1 时计一次。前两项条件选中当前相位区间 $(\beta,1/2]$。无论记忆位从何值开始，奇数拍和偶数拍都在该区间上等分布，因为两拍对应的 $2\beta$ 仍是无理转数。按输入拍计的频率于是为 $(1/2-\beta)/2=0.07379180\ldots$。

在各个独立的素数幂样本上读取同一事件，须给出状态的制备方式。前一象限按相位 $u-\beta$ 制备。取尺度 $X$ 后的第一圈，令 $u=\log(n/X)/T$，将记忆位设为 $\lfloor\log_5(n/X)\rfloor\bmod 2$。尺度乘五恰前进一个旋子步并翻转这一位。在 $(\beta,1/2]$ 上，记忆位处处为 1。取 $X=5000$，所选整数为 $25000<n\le49051$，其中有 2293 个素数幂样本。按 $\Lambda(n)/n$ 加权后，它们占全圈总权重的 $0.14727325\ldots$。反转初始记忆位，同一批整数上的读数变成零。第一种制备的连续比较量是整个区间的长度 $\ell=1/2-\beta$。用上文冻结的经典 RH 与切比雪夫声明，记 $e(v)=(7/8)f(X)(2/T+v)$。若 $e(1)<1$，实测比例的误差至多为 $(e(\ell)+\ell e(1))/(1-e(1))$，取 $X=10^{12}$ 时小于 $0.000534$。初态的制备确定了算术估计实际控制的观测量。[算术复算](https://github.com/the-omega-institute/trureturing-books/blob/0b2723baeaece3558f21da38d3f6bea22d82246a/books/omega-unification/replay/prime-octant-log-clock.py)

固定 $X$，把观测延长到 $J$ 个整圈，又能检验一种极限。每圈中 $(\beta,1/2]$ 的有效部分为一个区间或空集，因为其长度 $\ell$ 小于 $\beta$。各圈未归一化权重的绝对误差可求和，总和至多为 $N=(7/8)(2/T+\ell)\sum_{j\ge0}f(Xe^{jT})$。对全部样本的权重，令 $D=(7/8)(2/T+1)\sum_{j\ge0}f(Xe^{jT})$。当 $J>D$，除以实测总权重后，相对连续 $J$ 圈占比的绝对误差至多为 $(N+\ell D)/(J-D)$。对事件区间内的每个固定相位，逐圈的记忆位由转数 $1/(2\beta)$ 的无理旋转采样一个半圆决定。因此随着 $J$ 增大，两种初态的素数加权比例都趋于 $\ell/2$。取 $X=5000$，经过 948 圈，任一初态的读数与 $\ell/2$ 之差均小于 $0.001135$。这里用 $1345/948$ 控制相位误差，用冻结的切比雪夫界控制权重误差。[定量估计](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7359972505)

换根时若同时轮换三根坐标轴，逐帧输出的门码能保留这个对称性吗？在 §30.7 的子胞树中，三位地址只有全中心的 $333$ 固定，其余是 $21$ 个三元轨道。§38.18 的一道门由左右两组三个符号标记，每组符号都恒定时才固定，故有 $4$ 个固定门与 $20$ 个三元轨道。记这两个集合上相应的循环都为 $g$。`MODEL / ARGUED` 要求每读一帧便可逆地输出一道门，后续输入只能延长输出。一次把 $333$ 配给一个固定门，另三个固定门必占用三个失配地址。将它们放在同一个三元轨道，其余轨道逐一配对，便有 $61/64$ 的一帧地址满足“先换轴再编码”和“先编码再换轴”的结果相同。若带着一个随根轴一起循环的方向标 $r\in\mathbb Z/3$，任选字典 $F$，按 $F_r(x)=g^rF(g^{-r}x)$ 逐帧编码，就能在全部地址上相容。[两种循环的实际轨道](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370357724)

起初没有方向标时，第一次遇到非固定地址，就能从它在三元轨道中的位置取得 $r$。已配准的前缀从此可保持每一步配准，全中心前缀仍面对原来的选择。若把全中心本身配给非固定门，四个固定门的原像和全中心这五个地址都会失配。于是在 $n$ 帧等权历史中，最少的失配数为 $D_0=0$、$D_n=3\cdot64^{n-1}+D_{n-1}$。两帧的 $4096$ 条历史中恰有 $3901$ 条可以配准。格指数记录所舍三元轨道的中心选择次数。轨道 $\{000,111,222\}$ 与 $\{012,120,201\}$ 都属 $k=0$，其加权失配读数完全相同。设它的一帧恰含 $k$ 次中心选择，$q=2^{-s}$、$P=(3+q)^3/64$。按每帧均匀权重，将每条失败历史乘上其格指数的 $-s$ 次幂。任意多个全中心前缀、首次失败帧、任意后缀给出的非负级数为
$$
E_k(s)=\frac{3q^k}{64(1-q^3/64)(1-P)}.
$$
三种选择 $k=0,1,2$ 在 $s=0$ 都有留数 $4/(63\log 2)$，而有符号差 $E_2-E_0$ 在该点延拓为 $-8/63$。冻结的经典 RH [@thm-ou-ch03-imported-rh] 给出 $s=\rho_1-1/2=i\gamma_1$，其中 $\gamma_1$ 是第一正零点纵标。在此取样，这个差的实部约为 $-0.01054$，虚部约为 $-0.03717$。因此各非负级数在实边界发散且留数相同，沿零点高度取样仍能读出失配地址落在哪一种指数上。[逐帧最优值](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370401493) · [正权、边界值与零点复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7370551951)

§38.18 的门表也给出了一次与两次正交的精确检验。取 $A=(1,1,1,1)/2$、$B=(1,1,-1,-1)/2$，令 $G(q)=Aq\bar B$。两个因子都满足 $U^2=-\bar U$，故对任意带符号的输入，连用两次 $G$ 都等于只用一次符号互补的门 $q\mapsto\bar A qB$。从 1 出发，两步经过 $1,\mathbf k,-\mathbf j$，一步从 1 直达 $-\mathbf j$。两条路径中每对相邻态都正交。若记忆位按每条指令翻转，则两条路径的最终记忆位相反。在此例中，观察者若报告整个内部状态，保留上述等价关系的充要条件是对所有可达输入，互补门的记忆更新都与两次更新的复合相同。只读几何端点的仪器已经给出相同读数。这个记忆位数的是指令。若要据此读取物理固有时，还须标定每步的时长。[两段路径的时钟](ch03-s04-s09-two-leg-clock-sharing.md)

### 一个 Chair44 拼块能分辨两条八分之一球路径吗？ {#ou-chair-registered-octant-paths}

`MODEL` 将两个端点配准为 $a=e_1$ 与 $b=e_2$。底面测地线经过 $m=(1,1,0)$ 的射线，极点绕行经过 $v=e_3$。每条射线都取原始非负整数代表。两条路径的长度分别为 $\pi/2$ 与 $\pi$，三向量 Gram 行列式分别为 $0$ 与 $1$。沿底面从 $e_1$ 走到 $e_2$，再沿待比较路径逆向返回。沿底面返回时，面积与相位均为零。极点路径对应闭路 $e_1\to e_2\to e_3\to e_1$。依《量子几何》§30.10 的约定，其有向面积为 $\pi/2$，自旋二分之一的 Berry 相位为 $-\pi/4$。在三维二进相位 $U$ 下，站点的颜色是 $b_U(x)=v_2(x-U)\bmod 2$，其中赋值取三个坐标赋值的最小值。例外相位 $U=x$ 的颜色可以任取。[八分之一球路径](https://github.com/the-omega-institute/trureturing-books/blob/aaa2e202cb558adccbca56d79cbd5875d6f1fd00/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md#L31) · [椅子相位与合法拼接](https://github.com/the-omega-institute/trureturing-books/blob/6d159fe3b77c7ab062141c13446855a462db4750/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#L268)

`ARGUED` 在 Haar 抽样下，每条路径的三个站点分属不同的模二余类，至多有一站亮起。赋值取 $j\ge0$ 的概率为 $(7/8)8^{-j}$，奇数赋值的总概率为 $1/9$。两条路径各个单亮模式的概率均为 $1/9$，全暗模式的概率均为 $2/3$。只依赖三个颜色的统计量在两条路径上都同分布。

固定参考格 $r=(1,1,2)$。恰在 $U\equiv m\pmod8$ 时记录相位标记。在这个事件上，参考格 $r$ 的相对地址为 $(0,0,2)\pmod8$。Tsiokos 的三级重合将 $168$ 个可能的父标签都映到标签 $78$。此时极点为暗，而底面中继点的赋值等于三加上一个 Haar 尾部的赋值。因此，标记且亮起的概率在底面为 $1/576$，在极点为零。对四位有限计数和两个 Gram 行列式，严格后端的 Lean 4.35.0 重放导入 `OmegaChairOctant`，依赖经 `OmegaHurwitzTransitions`、`OmegaMath.Algebra.Quaternion` 和 `OmegaInit.Data.Int.Basic` 展开。在新建内核中，以 `Omega.ChairOctant.marked_counts` 和 `Omega.ChairOctant.octant_gram` 为根共核对 $78$ 个声明，公理数为零。[Ioannis Tsiokos，*A strongly aperiodic monotile in three dimensions*，arXiv:2609.19214v1，定理 8.1](https://arxiv.org/html/2609.19214v1#S8.Thmtheorem1) · [有限重放](https://github.com/the-omega-institute/trureturing-experiments/blob/1cd7c23e59696e46c1e478baa11f891892855619/experiments/ch39-omega-research/replay/native-axis-order/chair-octant-zero-observer.md) · [根声明](https://github.com/the-omega-institute/trureturing-experiments/blob/1cd7c23e59696e46c1e478baa11f891892855619/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairOctant.lean) · [重放入口](https://github.com/the-omega-institute/trureturing-experiments/blob/1cd7c23e59696e46c1e478baa11f891892855619/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairOctant.lean) · [严格库版本](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8)

`ARGUED` 现在让观察者读取参考格的实际标签 $l$。相位几乎处处唯一决定标签。对于例外相位，可在其上任选一个合法铺砌；下文的未定前缀上界保证各种选择得到相同的极限概率。对中继点 $p$，用 $B_k(l)$ 表示按 $r-p$ 的前 $k$ 位相对地址映到 $l$ 的父标签集合，其中最浅层映射最后作用。Haar 抽样下各标签等概率。事件 $U\equiv p\pmod{2^k}$ 与标签 $l$ 同时出现的概率为 $q_k=|B_k(l)|/(168\cdot8^k)$，故该标签与亮色的联合概率为 $q_1-q_2+q_3-q_4+\cdots$。对标签 $78$，由第零级起底面原像数为 $1,7,49,168,168,\ldots$，极点原像数为 $1,1,7,0,0,\ldots$。相位标记之外也会出现该标签，尤其是标签 $78$ 与极点亮色的联合概率为 $1/10752$。给定该标签，两处亮色的条件概率分别为 $77/192$ 与 $1/64$。对所有标签求和，得到「一个标签加三个路径颜色」在两条路径上的总变差距离 $53/288$。两条路径先验等概率时，最优识别成功率为 $341/576$。[全部标签的精确计算](https://github.com/the-omega-institute/trureturing-experiments/blob/8f3f451c6fb18b4e98b2a1e09229ddd5a5adb13b/experiments/ch39-omega-research/replay/native-axis-order/chair-label-paths.md) · [置换证书](https://github.com/ioannist/six-birds-tiles/blob/d53d2245bc91c01cf81b6490a1cd6732e7f73bd3/certificates/candidate_certificate.json) · [精确枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/8f3f451c6fb18b4e98b2a1e09229ddd5a5adb13b/experiments/ch39-omega-research/replay/native-axis-order/chair-label-paths.py)

对于 $p=2,3,5$，符号检验 $\cos(2^j\gamma\log p)<0$ 给出相应相位坐标的第 $j$ 位，最低位在先。本书的六素数结果以引入的临界线定理为输入，给出每个固定深度柱集在正零点中的 Haar 极限频率，计数含解析重数。深度 $k$ 时每个站点颜色未定的极限频率为 $8^{-k}$。把位分成互不相交的三位块，由模重合可知参考标签未定的频率至多为 $(511/512)^{\lfloor k/3\rfloor}$。因此标签无法判定的零点所占上密度为零。令 $k$ 增大，算得的联合分布因而传递到采样极限。前 $2048$ 个正零点已出现全部 $168$ 个标签。标签为 $78$ 的 $12$ 个样本中，底面中继点亮八次，极点亮零次。将这项比较用于物理观测还须给出物理量到该组配准读数的映射。[固定深度六素数定理](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) · [零点样本与来源](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846) · [区间重放](https://github.com/the-omega-institute/trureturing-experiments/blob/8f3f451c6fb18b4e98b2a1e09229ddd5a5adb13b/experiments/ch39-omega-research/replay/native-axis-order/chair-label-zero-sample.py)

### 沿路径搬运切向后，连续观测与逐样本复位有何区别？ {#ou-octant-transport-memory}

`MODEL / ARGUED` 沿两条四元数门路径 $1\to-\mathbf j$ 与 $1\to\mathbf k\to-\mathbf j$，把球面 $S^3$ 上的切向量用圆度规的 Levi–Civita 联络平行移动。每段取有向短大圆弧。用直达路径的逆运输把终点标架送回起点，作共同校准。直达后返回保持标架，两段绕行后返回则产生闭路平行运输 $H$。在起点的标准切向基上，
$$
H\mathbf i=\mathbf i,\qquad H\mathbf j=\mathbf k,\qquad H\mathbf k=-\mathbf j .
$$
沿正交单位向量 $a$ 到 $b$ 的四分之一圆，切向 $b$ 被送到 $-a$，弧所在平面以外的向量保持不动。将这个规则依次用于 $1,\mathbf k,-\mathbf j,1$ 即得上式。两种路径有相同的有符号端点。读 $\mathbf i$ 的仪器也看到相同结果，携带横向切向 $\mathbf j$ 的仪器则可分辨四种回转。每拍都用同一三角形和同一个返回标架。[书中已有的八分体切向实验](ch03-s04-s04-prime-frequency-clock-filters.md)

$\mathbf j,\mathbf k,-\mathbf j,-\mathbf k$ 的相干有符号读数可以标定到什么精度？§38.18 的 24 个带极性原生参考中，每个坐标轴参考至少合并一对读数，每个半单位参考也只能给出两个数值。取 $\mathbf j,\mathbf k$ 两个参考，读数便是平面正方形的四个顶点，欧氏误差小于 $1/\sqrt2$ 时能唯一识别。若允许自由选择单个单位参考，$(\mathbf j+3\mathbf k)/\sqrt{10}$ 给出四个等距标量读数，唯一识别的误差半径为 $1/\sqrt{10}$。任取系数 $0\le a\le b$、$a^2+b^2\le1$，四个数 $\pm a,\pm b$ 的最小间距为 $\min(2a,b-a)$，故这个单参考半径最优。平方强度会把相反切向合并。

**持续携带一个切向。** 范数五旋子每拍使相位增加 $\beta$ 圈。当相邻象限为 $(0,1)$ 时走两段路径，其余走直达路径。令 $C_n$ 为前 $n$ 拍绕行的次数，则第 $n$ 次读数为 $H^{C_n}\mathbf j$。每拍绕行的频率是 $\ell=1/2-\beta$。在任意避开边界的轨道上，经过许多拍之后，四种末端切向各占 $1/4$，在任一给定相位区间 $I$ 内各占全部拍的 $|I|/4$。因为到达相位 $y$ 时的绕行指标为 $\mathbf1_{(0,1/2]}(y)-\mathbf1_{(0,\beta]}(y)$，可用四层方格曲面实现计数器。过相位零点时减一，在到达的前半圈加一，绕圈的减一置换连通全部四层。无理斜率流的等分布给出上述联合比例。[方格曲面上的等分布，定理 E](https://arxiv.org/pdf/2106.14001#page=20)

`CERT` **在各个素数幂上复位后重做 $q$ 拍。** 现在每个样本都从同一个切向 $\mathbf j$ 开始，只让样本决定初始相位。在 $X=5000$ 后的第一圈，共 39578 个素数幂。取 $q=17$，绕行次数只能是 2 或 3，分别有 19685 和 19893 个样本。按 $\Lambda(n)/n$ 加权，两个末端切向 $-\mathbf j,-\mathbf k$ 的份额分别为 $0.489738897873\ldots$ 和 $0.510261102126\ldots$。与四向均匀分布的总变差恰为 $1/2$。连续相位下，绕行三次的份额为 $17\ell-2$。取 $X=10^{12}$，冻结的经典 RH 经上文切比雪夫界给出该份额的采样误差小于 $0.005809$。[整数、权重与误差复算](https://github.com/the-omega-institute/trureturing-books/blob/c80c2dff2844ee135ce183112b18ad6681bca580/books/omega-unification/replay/prime-octant-log-clock.py)

即使把复位后的拍数任意增大，这个差别也会反复出现。取既约分数 $p/q$ 满足 $|\beta-p/q|<1/(2q^2)$，这样的分母有无穷多个。沿初始相位圆扫一圈，计数增加的位置为 $-k\beta$（$0\le k<q$），减少的位置为 $1/2-j\beta$（$1\le j\le q$），位置均按一圈取余。奇数 $q$ 时，两组位置严格交错，全圈只出现两个相邻计数。偶数 $q$ 时，每个增加位置和一个减少位置配对，全部配对小区间的总长度为 $q^2|\beta-p/q|/2<1/4$。其余区间上的计数相同，全圈至多出现三个计数。例如取 $p/q=92553/262624$，其中一个计数占相位圆的 $0.7600420010\ldots$，总变差为 $0.5100420010\ldots$。因此在这些任意大的拍数上，均匀起始相位与四向均匀分布的输出总变差至少为 $1/2$。对任意起始采样权重，也至少缺一个方向。这里的差别由是否保留此前的切向决定。[几何证明与边界约定](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7360641017)

### 加权素数余项能给出怎样的六爻门序列？ {#ou-quadratic-prime-gate-history}

`ARGUED` 双侧门所用的六个寄存器符号可以由精确算术读数选出。取 $M=1$ 及素数 $d>17$、$d\equiv7\bmod8$，令 $R_d(v)=\operatorname{primeError}(d,1,e^v)$，用 $\Delta R'_d(v)$ 表示右导数减左导数。每个素数 $p<d$ 处都有

$$
p\,\Delta R'_d(\log p)/\log p=1-(p/d).
$$

由 [@thm-ou-ch03-quadratic-prime-error]，有限和中的第 $n$ 项从 $v=\log n$ 起贡献 $\Lambda(n)(1-(n/d))(1/n-e^{-v})$。该项在起点取零，右导数增加 $\Lambda(n)(1-(n/d))/n$。线性漂移和初始常数的导数连续。因 $d\equiv7\bmod8$，$(2/d)=1$，在 $2$ 处的导数跳跃为零，解出的符号恒为正。在 $3,5,7,11,13$ 处的符号可由二次互反律、中国剩余定理和狄利克雷算术级数素数定理独立指定。因此原来的六个探针恰好能选出 32 个标签。若增加第七个探针 $17$，用它的读数填第一位，就能选出全部 64 个标签。这是按约定把实测符号配给门的构造。[算术有限和](https://github.com/the-omega-institute/trureturing/blob/e6e5b2f28e5f4aad332bd481b9f4675e0be9cb7c/D5/S3/Zeros/GRH/New/Endgame/PrimeError.lean#L72) · [导数公式与有限观测窗](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7371247976)

`CERT` 在原六个寄存器上，导数跳跃非零给出负号，跳跃为零给出正号。按 $(2,3,5;7,11,13)$ 将符号分为内外两个三爻 $a,b$，取 $T_{a,b}(x)=h_a x\bar h_b$，其中 $h_a=(1+a_1i+a_2j+a_3k)/2$。地址取各正号寄存器对应素数的乘积，因此无平方因子。辅助素数 $1559,607$ 分别给出地址 $30030,2002$，对应的门记作 $A,B$。在种子 $1$ 处，$A$ 固定 $1$，$B$ 得到 $-k$。两种次序分别给出 $A(B(1))=-i$ 和 $B(A(1))=-k$。两种次序使用相同的辅助素数，其乘积与每个寄存器上的符号乘积也相同。终点射线正交，途中每一步都得到整四元数。[第 38.18.4 节的寄存器与地址](https://github.com/the-omega-institute/trureturing-books/blob/9b550f0da68fe89fb7ab467451dfb9ffab09ea6f/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L486-L496)

严格 Lean 源码中的五个根核验两个模数的欧拉判别余数、$607$ 模 $8$ 的余数及从 $2$ 到 $24$ 的试除、四步施门所得分子的各坐标均可被 $4$ 整除，以及两个终点的单位范数与零点积。$1559$ 模 $8$ 的余数及从 $2$ 到 $39$ 的试除由加权素数钟前置模块中的独立定理核验。欧拉判别法和上面的导数公式把模算术读数与实函数联系起来。[五个根的源码](https://github.com/the-omega-institute/trureturing-experiments/blob/160d542e320b9bbe8213f2e2203d595b29604e8b/experiments/ch39-omega-research/replay/native-axis-order/OmegaQuadraticClockHexagram.lean#L17) · [前置模块的试除与同余](https://github.com/the-omega-institute/trureturing-experiments/blob/160d542e320b9bbe8213f2e2203d595b29604e8b/experiments/ch39-omega-research/replay/native-axis-order/OmegaWeightedPrimeClock.lean#L36)

实验指定使用 Lean 4.35.0 和 trureturing 提交 `3c2b40898227cb21e1bb59aaa3060dec83c488d8` 的严格 Omega 后端。重放入口载入 `OmegaQuadraticClockHexagram`，其直接导入为 `OmegaWeightedPrimeClock`、`OmegaInit.Data.Int.Basic` 和 `OmegaMath.Geometry.BargmannGram.Coordinates`。库的导入闭包由 `OmegaInit` (`Prelude`、`Core`、`Data.Nat.Basic`、`Data.Nat.Lemmas`、`Data.Int`、`Data.Int.Basic`、`Data.Int.Lemmas`、`Data.Int.Order`) 与 `OmegaMath` (`Data.Nat`、`Data.Ratio`、`Data.Int`、`Data.IntRatio`、`Geometry.BargmannGram.Coordinates`) 下所列模块构成。从这两份钉版 Git 源码开始，在空目录编译严格移植插件、13 个库模块和两个实验模块，再由宿主重放器导入本次编译的严格模块。空内核重放得到 86 条声明，包含入口所列的五个根，公理数为零。[重放后端](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaChecks/InitPort/StrictReplay.lean#L8) · [五根重放入口](https://github.com/the-omega-institute/trureturing-experiments/blob/160d542e320b9bbe8213f2e2203d595b29604e8b/experiments/ch39-omega-research/replay/native-axis-order/ReplayQuadraticClockHexagram.lean#L5) · [实验报告](https://github.com/the-omega-institute/trureturing-experiments/blob/160d542e320b9bbe8213f2e2203d595b29604e8b/experiments/ch39-omega-research/replay/native-axis-order/quadratic-clock-hexagram.md#L5) · [结果报告](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7371598380) · [从源码构建并重放](https://github.com/the-omega-institute/trureturing-books/pull/6707#issuecomment-7376971417)

用同一个辅助素数反复读数，只会反复施加同一个三阶门。这里的门序列允许在每一步独立选取辅助素数。从 $1$ 出发，这 32 个门能到达哪些状态？在 Hurwitz 单位对上做广度优先枚举，同时取负的单位对代表同一算子。32 个门生成全部 288 个双侧线性算子，可达 24 个带符号的种子终态，把 $q$ 与 $-q$ 视为同一条实射线后得到 12 条。在这 32 个算术读数选出的门中，若要求每一步所得状态都是整四元数，符合条件的门有 16 个，其内外三爻的 Hamming 距离为偶数。这 16 个门生成 96 个算子，可达八个带符号终态或四条射线。原生门的 64 个标签中有 32 个整门，它们生成的算子是四元数坐标的偶置换与偶数次坐标变号的组合。算术读数选出的 16 个整门也生成这同一组 96 个算子。整单位群 $Q_8$ 在 Hurwitz 单位群中正规，所以一个门能将某个整单位送到整单位，当且仅当它把 $1$ 送到整单位。分别用算术读数选出的全部 32 个门或其中 16 个整门作为字母表，所生成的线性算子的最大最短字长均为三。对这两种算术字母表，若字长不限，只保留六个寄存器各自的符号乘积，则每个可达的乘积报告都与该字母表所生成群的全部算子相容。任取允许的一门，连续追加四次会保持六个乘积，却等效于施加该门一次，因为门的三次方为恒等映射。[精确闭包枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/160d542e320b9bbe8213f2e2203d595b29604e8b/experiments/ch39-omega-research/replay/native-axis-order/quadratic-clock-hexagram.py#L34) · [门序与算术校准](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7371598380) · [原生整门群](appendix-a-rational-orthogonal-gates.md#ou-native-pell-gram-minimum)

### 复位后在哪一拍读数，会改变哪些结论？ {#ou-octant-observation-window}

`MODEL / ARGUED` 沿用[同终点两路的平行运输](#ou-octant-transport-memory)，在每个素数幂起点把切向复位为 $\mathbf j$。先走 $L$ 拍，再从随后的 $M$ 拍中等概率抽一拍读数。抽签与起点独立。随着 $M$ 增大，四个方向的概率都趋于 $1/4$，对所有起始相位、等候拍数 $L$ 和初始切向 $H^s\mathbf j$ 一致成立。即使算术样本固定，也能单靠延长观测窗口得到四向均匀分布。[平行运输的定拍复位实验](#ou-octant-transport-memory)在第 $q$ 拍出现的缺向说明，窗口宽度和等候时长是两个不同的实验参数。

令 $D_m(x)$ 为从相位 $x$ 连走 $m$ 拍所得的四向经验分布与均匀分布的总变差，即四个概率差的绝对值之和的一半。初始切向只循环置换四向。$D_m$ 是有限阶梯函数。在避开切面的轨道上，[平行运输模型的方格曲面等分布](#ou-octant-transport-memory)给出 $D_m(x)\to0$，又因 $0\le D_m\le1$，全圈平均 $\int_0^1D_m(x)\,dx$ 也趋于零。将长窗口拆成 $K$ 个长度 $m$ 的整块和不足 $m$ 拍的余段。整块的起始相位依次相差 $m\beta$。在无理转动下，区间命中比例对起点一致收敛到区间长度，故这些整块的 $D_m$ 平均值对起点一致趋于全圈平均。由总变差的凸性，余段至多再加 $m/M$。先固定 $m$ 令 $M$ 增大，再令 $m$ 增大，就得到所述一致性，包括按右端闭合规则读数的切面起点。[方格曲面的等分布，定理 E](https://arxiv.org/pdf/2106.14001#page=20)

`CERT` $M=4096$ 时，逐一检查全圈的 $8192$ 个相位区间，可达到的最大总变差恰为 $231/4096$。对 $X=5000$ 后第一圈的全部 $39578$ 个素数幂取 $L=0$，按 $\Lambda(n)/n$ 加权，总变差为 $0.0010979464922\ldots$。前者控制任何起点分布，后者保留这批起点的实际权重。窗口结论用到范数五旋子、圆球上的平行运输和独立抽签。AXIOM-Ω 的弧等价关系本身没有指定这三项。上文跨算术尺度估计固定时刻的采样误差时，用到了已冻结的经典 RH 及切比雪夫界。[观测窗口复算](https://github.com/the-omega-institute/trureturing-books/blob/33877c8503c2b6ea4f6107826438a6da6393ba59/books/omega-unification/replay/prime-octant-log-clock.py)

**抽签记录看上去均匀，起点仍可能与拍数相关。** 取 $X=5^6$，只保留 $5X,25X$ 两个素数幂。它们的起始相位为 $\beta,2\beta$，归一化权重为 $5/6,1/6$。方向落在 $\{\mathbf j,-\mathbf j\}$ 即算偶数。取 $M=4096,L=0$，两个起点的偶偶、偶奇、奇偶、奇奇读数分别出现 $1672,303,303,1818$ 次。独立抽签给出偶数概率 $1975/4096$。在所有保持两个起点权重且每拍等概率的联合制备中，偶数概率可取闭区间 $[1672/4096,2278/4096]$ 中的任意值。在两读数相反的拍上选偶数，便达到上端点。在两读数相同的拍上调节第二个起点的抽取概率，使它的总权重仍为 $1/6$。下端点同理，混合两种制备便得到中间值。

令 $\ell=1/2-\beta$。随着 $M$ 增大，可达区间的两端趋于 $(1-\ell)/2$ 与 $(1+\ell)/2$。两个种子在同一条轨道上相隔一拍，第一种子的首拍没有绕行。因此两读数只在第一种子所走的下一拍绕行时相反。绕行相位区间长为 $\ell$，[平行运输模型的相位与切向联合等分布](#ou-octant-transport-memory)把相反读数均分为偶奇和奇偶，各占 $\ell/2$。因 $\ell/2<1/6<1-\ell/2$，两种极端制备在充分长的窗口都可实现。时刻与种子的联合制备可以预先安排，同时记录二者的对应关系便能区分这些实验。[联合制备与极值证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7361272422)

还可以确定四向的全部极限概率。将四向按 $\mathbf j,\mathbf k,-\mathbf j,-\mathbf k$ 循环编号 $r=0,1,2,3$。两种起点在某一拍读数相异时，第二个起点总从 $r$ 移到 $r+1$。各条有向边上的可移动质量是 $c=\ell/4$。若沿边 $r$ 实际移动 $u_r$，则末端概率为 $p_r=1/4-u_r+u_{r-1}$，下标循环。四个 $u_r\in[0,c]$ 可以各自任取。因为所有可移动质量合计只有 $\ell<1/6$，其余拍上有足够余量补足第二个种子的权重。于是总变差为 $\tfrac12\sum_r|u_r-u_{r-1}|$，最大值是 $\ell/2$，把交替的两条边填满即可达到。在上述 $4096$ 拍中实际计数后，对全部联合制备求得的最大总变差为 $47/512$。

### 每次回到同一方向都准点，能否读出途中走时的差异？ {#ou-octant-return-clock}

`MODEL / ARGUED` 把四个带符号切向 $\mathbf j,\mathbf k,-\mathbf j,-\mathbf k$ 顺次编号 $r=0,1,2,3$。每一拍，直达路线保持编号，绕行使编号前进一格。引入一只局部钟。在方向 $r$ 直达一拍走时 $a_r$，绕行一拍走时 $b_r$，各值均在 $[0,1]$ 内。以全局一拍为单位，把这只钟的平均刻度定为 $v=4/5$。要求轨道上**每段回到同一切向的记录**，用时恰为拍数乘 $v$。这里回到同一切向时，相位仍可以不同。

这项要求等价于下列两个条件。
$$
a_r=v\quad(r=0,1,2,3),\qquad b_0+b_1+b_2+b_3=4v .
$$
[平行运输模型的相位与切向联合等分布](#ou-octant-transport-memory)保证四个方向都实际出现单拍直达，故每个 $a_r$ 都能用一次返回测定。沿轨道再等到累计发生四次绕行，四个方向各绕行一次，中间的直达已经校准，遂得到第二个条件。反过来，取 $F(0)=0$，令 $F(r+1)-F(r)=b_r-v$，下标按四取余。这时任意 $M$ 拍的总用时为 $Mv+F(r_M)-F(r_0)$。端点差的逐边求和正是冻结声明 [`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0) 的内容。从实际返回记录辨认这些刻度还用到了轨道的覆盖性质。

**一只沿途读数的仪器。** 每拍把出发切向显示到本拍结束，整个观测时段按局部钟均匀取样。令 $\ell=1/2-\beta$ 为绕行频率。方向 $r$ 先后承担全部拍中 $(1-\ell)/4$ 的直达和 $\ell/4$ 的绕行。按走时加权后，其长期份额为
$$
p_r=\frac{(1-\ell)v+\ell b_r}{4v}.
$$
固定 $\ell,v$ 后可以由四个份额反求四个 $b_r$。例如采用《量子几何》§30.5 的凯莱钟速 $(1-\nu^2)/(1+\nu^2)$，开口 $\nu=0,1/3,1/2$ 分别给出 $1,4/5,3/5$。圆上的分账有冻结依据 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)。令直达钟速为 $4/5$，偶数方向绕行为 $1$，奇数方向绕行为 $3/5$。每次返回都准点，沿途偶数方向却占局部走时的 $1/2+\ell/8$。若在每拍局部用时的一半处把显示从出发方向切到到达方向，则偶数份额恰回到 $1/2$ 的长期极限。两种仪器用的是同一只钟；区别来自切换读数的时刻。[局部钟速与空间半径](https://github.com/the-omega-institute/trureturing-books/blob/3bdb481614de74bed4de04e380f4642747beb281/books/quantum-geometry/zh/ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md)

**仪器切面的误差放大率也可以测定。** 若每拍前 $\theta$ 份局部走时显示出发切向，余下显示到达切向，则第 $r$ 份额中的 $b_r$ 被 $\theta b_r+(1-\theta)b_{r-1}$ 取代。比较同一标定 $v$ 下的两张可行钟速表，以四个分量中的最大绝对差度量误差。$\theta\ne1/2$ 时，从已测份额反解钟速的精确最坏放大率为 $4v/(\ell|2\theta-1|)$。确实，把钟速差向量乘 $\theta$，再与其循环移位的 $1-\theta$ 倍相加，所得最大绝对分量至少是原最大绝对值的 $|2\theta-1|$ 倍，交替增减的钟速差恰取等号。$\theta=1/2$ 时，四个相邻和正好抹去 $(1,-1,1,-1)$ 这一种差异。此时若另测一个已知方向的单次绕行时长，其余三个便由相邻和依次确定。

有理开口能使出发方向的走时分布偏离四向均匀多远？记 $C(u)=(1-u^2)/(1+u^2)$。允许 $b_r$ 在 $[0,1]$ 中取实数时，总变差的最大值为 $3\ell/16$，恰在 $(1,1,1,1/5)$ 的排列处取得。四个钟速总和固定，正偏差至多来自三个各高出 $1/5$ 的方向。若开口必须有理，$C(w)=1/5$ 要求 $w^2=2/3$，因而最大点取不到。有理开口仍可任意逼近这个界。取钟速 $(1,C(u),C(u),C(w))$，返回条件化为 $13u^2w^2+8u^2+3w^2=2$。例如 $(u,w)=(1/34,48/59)$ 给出总变差 $3451\ell/18512$。下述椭圆曲线上的有理点提供一列 $|u|\to0$ 的钟速表，每一项都严格满足返回条件。[有理开口的构造和上确界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7361784148)

`CERT` 从 $X=5000$ 后第一圈内的 $39578$ 个素数幂分别复位到 $\mathbf j$，各走 $17$ 拍。把每条记录的偶数方向走时和总走时分别按 $\Lambda(n)/n$ 加总，再取比，得 $0.62633998529665\ldots$。若先在每条记录内取比再加权平均，则得 $0.62691048630978\ldots$。在这个交替钟上，从偶数起点走 $M$ 拍的总走时（以五分之一拍为单位）是 $B=4M+\mathbf1_{r_M\in\{1,3\}}$。设单条记录的偶数走时份额为 $Y$，两种读数之差正好是 $\operatorname{Cov}(B,Y)/\mathbb E B$。对第一个实验，连续均匀起始相位给出 $0.62711874379563\ldots$。在 $X=10^{12}$，用已冻结的经典 RH 和切比雪夫界，可保证素数幂加权的走时比例与这个连续值相差小于 $0.000756$。在每个相位区间把偶数走时减去连续比例乘总走时，再对所得阶梯函数分部求和，便能同时计入相位边界和区间内部的误差。这里测量的是指定切向仪和钟速表的输出。将其标定到物理固有时还需给出沿实际世界线的计时数据。[走时与误差复算](https://github.com/the-omega-institute/trureturing-books/blob/9b2b374f21b6e68928b515e297ea1e6b4375d1d2/books/omega-unification/replay/prime-octant-log-clock.py) · [返回条件与算术界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7361784148)

**有限观测能看到中点切换遗漏的钟差吗？** 仍在每拍局部走时的一半切换显示。比较恒速钟与交替钟，后者的绕行刻度为 $v+\delta(-1)^r$，其中 $v=4/5,\ \delta=1/5$。令 $e_r$ 是记录方向 $r$ 的单位向量。对一条从方向 $s$ 到 $t$ 的任意有限路线，两钟在四个方向上累计走时的差，按“交替钟减恒速钟”计，恰为
$$
\Delta W=\frac{\delta}{2}\bigl((-1)^s e_s-(-1)^t e_t\bigr).
$$
直达步对两钟无差别。一次从 $r$ 到 $r+1$ 的绕行，把多出的 $\delta(-1)^r$ 平分给两端，这正是上式的一个端点差，沿路相加中间项消去。因此，每条回到原切向的记录上两钟逐项相同。若从方向 $0$ 走 $M$ 拍到方向 $2$，总走时仍相同，但方向 $0$ 的累计走时多 $\delta/2$，方向 $2$ 少同样多。只读奇偶的仪器会把这两项合并。

在固定的非奇异起点上，令 $D_M$ 为按各自总走时归一化的两种四向分布之间的总变差。轨道无穷多次访问每个方向。末态为 $0$ 时 $D_M=0$，末态为 $2$ 时 $MD_M=\delta/(2v)$。在奇数末态的子序列上，恒速钟的四向份额趋于均匀，总时长差为 $\delta$，代入端点差并归一化，仍得 $MD_M\to\delta/(2v)$。故有限窗口可以分辨两钟，分辨它们所需的概率精度随窗口长度而变。

`CERT` 对 $X=5000$ 的全部素数幂起点复位，按走时汇总，$17$ 拍时两钟四向分布的总变差为 $0.00781256903856\ldots$，$4096$ 拍时为 $0.00001595105593\ldots$。冻结的经典 RH 还给出大尺度检验。在 $X=10^{12}$、$M=17$ 时，先用上文切比雪夫界限制第三方向的末态权重 $\eta$。其余权重全在第二方向，后者在归一化读数中至少减少 $\delta(1-\eta)/(2(vM+\delta\eta))$，故四向总变差大于 $0.00354$。[端点读数复算](https://github.com/the-omega-institute/trureturing-books/blob/72f4b5a9caca3badba93e9ba7e5c9c1a39cf9abe/books/omega-unification/replay/prime-octant-log-clock.py)

**只读终点和总用时，最早几拍能还原全部绕行刻度？** 对上一节的一般返回准点钟，设 $F(0)=0$。从方向 $0$ 走 $M$ 拍到 $r$，钟上超过 $Mv$ 的有符号用时就是 $F(r)$，读齐 $F(1),F(2),F(3)$ 便能还原四个 $b_r$。在这条范数五轨道上，单一观测长度最早是七拍。两次绕行至少相隔三拍，因为一次、两次旋转的最短相位距离都超过绕行区间长度 $\ell$。到方向 $3$ 至少要三次绕行。七拍时，算术起点 $7559,5821,5003$ 分别到方向 $1,2,3$，其中 $5003$ 在第 $1,4,7$ 拍绕行。三次读数都来自同一套时钟标定。[判据与证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7362151798)

**仪器删去终点方向后，还能从用时读出哪些钟速？** 每次把切向复位到第 $0$ 层，取 $F_0=0$，把基准钟速校为 $v=4/5$。对每个观测拍数 $M$，按已知起点和权重 $\Lambda(n)/n$ 算出四个终层的概率 $p_{M,r}$。若路径停在第 $r$ 层，从读数扣去 $Mv$，恰好得到偏移 $F_r$。四个绕行钟速随之由 $b_r=v+F_{r+1}-F_r$ 给出，下标按模四循环。以下两种仪器使用同一批起点。[七拍重放](https://github.com/the-omega-institute/trureturing-books/blob/b7b8abb0bb77dad1dd36d78521170f216fc95f1e/books/omega-unification/replay/prime-octant-log-clock.py)

* 只留**平均用时**，每个拍数给出一个线性方程 $y_M=\sum_{r=1}^3p_{M,r}F_r$。仅测两个平均值，即使只考察常速钟附近的可行钟，仍有一个方向可以自由改变。在 $X=5000$，三个平均值就够了。遍历从前七拍中选三个拍数的所有组合，在各次均值误差上限相同的条件下，第 $3,6,7$ 拍能把最坏的偏移恢复误差压得最低。对应逆矩阵的最大绝对行和为 $65.21766986\ldots$。每次均值最多偏千分之一拍，恢复的单层偏移就可能相差约 $0.06522$ 拍。
* 保留**完整用时分布**，只测第七拍就够了。即使几层的钟显示同一时刻，该非零偏移处的权重也恰好等于这些层的概率之和。令 $g$ 为 $\{1,2,3\}$ 的不同子集之间最小的概率和差的绝对值。只要 $g>0$，每个非零读数上的权重就能唯一确定对应的层，其余各层的偏移均为零。此处最接近的两组是第 $1$ 层与第 $2,3$ 层之和，差为 $g=0.01539162901062\ldots$。若仪器还保留终点所属的轴，即使失去正负方向，不同钟的读数分布之间最小的总变差距离也会增至 $0.03309868107805\ldots$。这两个数使用归一化算术权重和精确的时间刻度。[权重与计时误差界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7362682632)

§30.6 的覆盖问题还能给出一个精确判据。素数 $7559,5821,5003$ 分别到达第 $1,2,3$ 层，三者的平方均已超出采样区间。如果不同层子集的权重相同，约去公共归一化因子后，就得到素数对数之间的有理线性关系，且上述某个素数的系数非零。清去分母再用整数的唯一分解，就能排除这种关系。此前用来检验 §30.9 有限输出频率的算术方法，在这里说明了为什么这三个有素数见证的层能够辨认。同一批路径也能检验权重对精度的影响。若每个起点只计一票，最接近的两组变为第 $1,3$ 层与第 $2$ 层。前者有 $13855+96$ 票，后者有 $13945$ 票，概率只差 $6/39578$。

仪器本身的计时抖动可用一维 Wasserstein 距离 $W_1$ 描述，即最优匹配下每单位权重平均移动多少时间。两只钟的纯用时分布满足 $W_1\ge g\max_r|F_r-G_r|$。取偏移相差最大的那一层，在它的两个读数之间任取一道门槛，两只钟落在门槛左边的层集合总是不同，累计概率就至少相差 $g$。这个下界可以取到。给最接近的一对子集分别设同一个小正偏移，其余层都设零，两只钟的总变差距离也恰为 $g$。保留精确时间刻度时，若观测分布的总变差误差严格小于 $g/2$，至多一只钟与数据相容。若仪器先把时间分箱，同一箱内的偏移变化可能完全看不出来。

`CERT` 仓库已冻结的经典 RH 还给出 $X=10^{12}$ 处的独立保证。在七拍钟的十四个相位区间上对切比雪夫余项分部求和，可得 $g>0.01374680$，无需枚举该尺度内的素数幂。$X=5000$ 的数字来自直接枚举。两项结果都依赖所选复位方式、算术权重和读出方式。例如，若将四个终层改为等权，互换两层的钟偏移就会给匿名仪器留下完全相同的分布。由此可见，在所有回返用时都相同的情形下，§30.7–30.8 所讨论的观测选择依然能产生可测差异。沿闭路累加 $F_{r+1}-F_r$ 得零只用到加法。若要从 AXIOM-Ω 得出这些钟，与物理固有时作比较，还需导出复位、权重与时钟的标定规则。 [算术余项估算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7362682632)

**如果每条路径的起始方向都隐藏，保存中途读数能多看见什么？** 设四个绕行用时相对于基准 $v=4/5$ 的偏移依次为 $x_0,\ldots,x_3$，总和为零。每个素数幂起点独立地从四个方向中等概率选一个起始方向 $S$。若一条路径绕行 $k$ 次，其总偏移就是从 $x_S$ 开始的连续 $k$ 项和。对任何 $k$，四种起点的平均偏移都为零。无论测多少种拍数，平均用时都只显示基准。若整批路径始终从同一未知方向出发，上文的七拍校准仍可恢复以该方向为起点的四个用时。若有比例 $\varepsilon$ 的路径从已知方向出发，其余均匀复位，每个拍数的平均偏移就缩为固定复位时的 $\varepsilon$ 倍。对已知的 $\varepsilon>0$，用均值反推钟速时的误差放大倍数恰好再乘 $1/\varepsilon$。

* **只记第四拍的总用时。** 四拍内最多绕行两次。仪器能区分四个用时在环上的相邻关系，却对整个环的反向排列给出相同分布。这个反向对称性在任意拍数都成立，因为一串连续边倒过来时，总和相同。前三拍最多绕行一次，连相邻关系都看不见。
* **记下同一条路径第一拍和第四拍的用时。** 从两个累积读数可分别算出首拍和后三拍的偏移。两次绕行只能发生在第 $1,4$ 拍，于是这一类路径给出有序对 $(x_S,x_{S+1})$。一次绕行的路径只在一个坐标上贡献偏移。用已知的起点权重扣去零次和一次绕行的贡献，就能恢复有向相邻对的计数，即使某些偏移相同或等于零也成立。在四条边的环上，这些有向计数把顺序确定到循环移位。例如，以 $1/20$ 拍为单位，环 $(1,2,-1,-2)$ 与其反向排列的总用时分布相同，保存首拍后，两者的总变差距离为 $0.09013273097823\ldots$。[两种仪器的重放](https://github.com/the-omega-institute/trureturing-books/blob/b2238d955ad4f2f039ec5ce240d49056a8eff7aa/books/omega-unification/replay/prime-octant-log-clock.py)

在 $X=5000$，以 $p_1,p_2$ 表示一次、两次绕行的算术概率。对于总用时仪器可区分的不同环，以及对成对计时仪器可区分的不同有向环，两种仪器各自的**最小总变差距离**都恰为 $p_2/2=0.04506636548911\ldots$。钟 $(t,t,-t,-t)$ 与 $(t,-t,t,-t)$ 使两个下界同时取到，其中 $0<t\le1/5$。仓库冻结的经典 RH 控制素数幂权重的余项，给出对每个 $X\ge10^{12}$ 都成立的下界 $p_2/2>0.04494760561$。这把 §30.8 的方向问题落实为一次可复现的比较：在 §30.6–30.7 的同一组可达路径上，观察者保留一拍记忆，就能读出仅靠总用时丢失的顺序。该结论属于这里指定的四方向钟模型。[辨识证明与算术界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7363297803)

**观察者需要记住刻度的哪一部分？** 仍取绕行偏移 $d(1,2,-1,-2)$ 和它的反向排列，$d=1/20$ 拍。仪器分别测量首拍和后三拍相对于基准的偏移，用同一把刻度间距为 $h$ 的尺读数。每条路径都独立、均匀地抽取 $U\in[0,h)$ 作为刻度偏移量，两次读数共用 $Q(z)=\lfloor(z+U)/h\rfloor$。只有绕行两次的路径能显示方向，其算术概率记作 $p_2$。

当 $h=2d$ 时，$U$ 落在前半格和后半格会产生方向相反的三角循环。把两类记录混在一起，正序与反序的读数分布完全重合。**每条记录只多留一位，标出 $U$ 落在哪半格，就能保留已知完整刻度偏移量时的全部方向信号。** 在 $X=5000$ 的样本上，总变差距离为 $3p_2/4=0.06759954823367\ldots$。若这位记忆以概率 $e$ 独立翻转，距离便乘以 $|1-2e|$。由前述冻结 RH 余项界，对每个 $X\ge10^{12}$，校准位准确时该距离都大于 $0.0674214$。[分箱计算与校准位证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7363836843)

下表给出正序与反序的总变差距离除以 $p_2$ 的精确值。保留刻度偏移量时比较 $(U,Q_1,Q_2)$，丢弃时只比较 $(Q_1,Q_2)$。对这组钟，一旦 $h\ge3d$，即使保存 $U$，两段分箱用时也失去方向信号。[有理数重放](https://github.com/the-omega-institute/trureturing-books/blob/06528e79a3998fe60fa7f13edfc4f82e54264638/books/omega-unification/replay/prime-octant-log-clock.py)

| 刻度间距 $h/d$ | 保存 $U$ | 丢弃 $U$ |
| --- | --- | --- |
| $1$ | $1$ | $1$ |
| $3/2$ | $2/3$ | $1/2$ |
| $2$ | $3/4$ | $0$ |
| $5/2$ | $3/10$ | $0$ |
| $3$ | $0$ | $0$ |

实际计时还须说明何时取整。取 $h=3d$ 和固定的 $U=d/4$。分别给首拍、后三拍的偏移分箱时，两种方向给出相同结果。若给首拍、前四拍的累计偏移分箱，再把两个箱号相减，同一只钟的正反方向却相距 $p_2/2$。两者使用同一条圆弧路径，测出的区别来自取整发生在哪一步。

`MODEL / ARGUED` **如果整组路径共用同一把未校准的尺呢？** 保持上述钟和 $h=2d$，每组只抽一次均匀刻度偏移量，随后隐去。每条路径仍独立地有放回抽取素数幂起点，并独立地选择初始方向。单条记录依然看不出正反。两条记录共用刻度后，第一条读数能透露第二条读数所用的刻度信息。在 $X=5000$ 的实验中，正向与反向的两条记录联合分布相距 $0.01563595400964\ldots$（总变差）。冻结的经典 RH 保证，在每个 $X\ge10^{12}$，这个两路径距离都大于 $0.0155$。若每条路径都重新抽取刻度并隐去，各条记录独立，任意多条的联合分布也完全相同。[两条路径的联合分布](https://github.com/the-omega-institute/trureturing-books/blob/4a6956191726b8d16e6a0624281c3496c05ccfde/books/omega-unification/replay/prime-octant-log-clock.py)

还有一种只在方向确定时报告的操作。在同一组内寻找两类读数：一条路径的两个箱号相同且非零，如 $(-1,-1)$；另一条路径的箱号异号，如 $(1,-1)$。前者确定刻度原点在哪半格，结合后者的先后次序即可确定方向。只见到一类时，两种方向仍都能生成整组记录。设 $P=p_2$ 为一条路径绕行两次的概率。每类读数各以概率 $P/4$ 出现，故 $n$ 条路径能给出无误判报告的最大概率为
$$
1-2(1-P/4)^n+(1-P/2)^n.
$$
在 $X=5000$，达到 $95\%$ 报告率最少需要 $162$ 条路径。仓库冻结的经典 RH 给出的 $P$ 下界还能保证，对于每个 $X\ge10^{12}$，$162$ 条路径的报告率都超过 $0.95025$。未报告的组保留方向未定。[覆盖率与最优性证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7364147552)

## 一条标记角胞路径上的贝里相位变化读出了怎样的素数加权尾和？ {#ou-octant-berry-sweep-tail}

**ARGUED。** 保留初始赤道的有向基 $e_1,e_2$，连续选取含极点的角胞。在八分球交互卡的四个子胞中，它的数字是 $2$，三步构成帧地址 $(222)_4=42$。经过 $j$ 步，三列为 $a=e_1+je_3$、$b=e_2+je_3$、$c=e_3$，因为下一角胞的列为 $(a+c,b+c,c)$。每步读取两条本原射线 $a+b$ 与 $a+b+c$，分别给出 $v_n=(1,1,n)$ 中的 $n=2j,2j+1$。一帧由此读出六个连续高度。在登记过基底的整数格中，$n=\det(e_1,e_2,v_n)$。对高度 $n\ge2$，若其有限赋值的支撑恰为单点 $\{p\}$，赋权 $\log p$，其余赋零。这给出冯·曼戈尔特权 $\Lambda(n)$。选取这种算术权以及保留赤道参照，都是该观察方式的定义。[角胞与两条探针](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370393542)

令 $r=\sqrt{t^2+2}$，其中 $t>0$。射线 $[1:1:t]$ 的余纬为 $\phi(t)=\arctan(\sqrt2/t)$。沿短大圆弧按 $e_1\to e_2\to(1,1,t)/r\to e_1$ 的顺序走闭路。按本书的自旋 $1/2$ 约定，所得贝里相位为 $-\beta(t)$，其中 $\beta(t)=\arctan(t/(r+2))$。选取从零递增至 $\pi/4$ 的分支。求导得到 $-\sqrt2\,\phi'(t)=2/r^2$ 和 $\beta'(t)=1/[r(r+1)]$。对第二式，$t/(r+2)$ 的导数为 $(2+2/r)/(r+2)^2$，其平方加一为 $2(r+1)^2/(r+2)^2$。[八分球路径、Gram 阶梯和有向贝里相位](https://github.com/the-omega-institute/trureturing-books/blob/9b550f0da68fe89fb7ab467451dfb9ffab09ea6f/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

对连续高度，取正的经线弧权 $A_n=\sqrt2(\phi(n)-\phi(n+1))$，再取带符号贝里相位下降量的两倍 $C_n=2(\beta(n+1)-\beta(n))$。两者之差具有严格为正的精确密度，
$$
D_n=A_n-C_n=\int_n^{n+1}\frac{2\,dt}{r^2(r+1)},\qquad r=\sqrt{t^2+2}.
$$
由此 $A_n=2n^{-2}+O(n^{-3})$、$C_n=2n^{-2}+O(n^{-3})$，而 $D_n=2n^{-3}+O(n^{-4})$。整个扫描使用同一列枢轴和同一个闭路定向。

记 $T_U(x)=\sum_{n>x}\Lambda(n)U_n$。将冻结定理 [riemannHypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) 代入[舍恩费尔德估计](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)，对实数 $x\ge5000$ 得 $|\psi(x)-x|\le(7/8)\sqrt{x}\log^2 x$。于是 $T_A$ 和 $T_C$ 的主项均为 $2/x$，误差均为 $O(x^{-3/2}\log^2(2x))$。两者之差 $T_D$ 的主项为 $1/x^2$，误差为 $O(x^{-5/2}\log^2(2x))$。事实上，当 $U_n=2n^{-k}+O(n^{-k-1})$ 且 $k=2,3$ 时，对 $\psi(x)=x+O(\sqrt{x}\log^2(2x))$ 作分部求和得主项 $M_k(x)=2x^{1-k}/(k-1)$。在二进区间上应用切比雪夫界，$U_n$ 中的余项对尾和的贡献为 $O(x^{-k})$。[冻结的解析输入](https://github.com/the-omega-institute/trureturing/blob/5c8ad2e4fe9c52358b14e0e8cc4f13e03266884b/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

对这三种权中的任何一种，只要求充分大时的下界 $T_U(x)-M_k(x)\ge -K x^{1/2-k}\log^2(2x)$ 即可推出 RH，相应的上界也足够。确实，$F(s)=\sum_{n\ge2}\Lambda(n)U_n n^{-s}$ 等于 $-2\zeta'(s+k)/\zeta(s+k)$ 加上在 $\Re s>-k$ 全纯的函数。减去主项的尾和，其梅林变换延拓为
$$
\frac{F(0)-F(s)}{s}-\frac{2}{(k-1)(s+k-1)}.
$$
实点 $1-k$ 的极点相消，在 $s=0$ 处的奇性可去。在满足 $s+k>1/2$ 的实轴上，黎曼 ζ 函数没有零点。尾部加入上述补偿后，被积函数保持同号。兰道实奇点定理因而给出在 $\Re s>1/2-k$ 的收敛性。若存在 $\Re\rho>1/2$ 的 ζ 零点，延拓式会在该区域内的 $s=\rho-k$ 出现极点。函数方程给出临界线断言的另一半。将减去主项的尾和变号即得上界版本。固定闭路定向给出几何增量的共同符号，算术前提约束补偿尾和在所有充分大截点上的读数。[Gram 权的兰道单侧推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369913243)
