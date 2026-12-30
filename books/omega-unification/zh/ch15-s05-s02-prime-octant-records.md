# 三个切面的观测历史能辨认什么？ {#ou-prime-octant-itinerary}

让观察者每次只记有向射线的三个坐标符号。在《量子几何》§30.6 的四分之一转实验中，24 个立方体旋转把起点 $(1,1,1)$ 送到全部八条有向体对角线，§30.7 的八个开八分体都已占到。加入模方为五的字母 $q=1+2i$，同一起点被送到 $(5,-7,1)/5$。原有的 $(1,-1,1)$ 与它同号，但新方向与任何原有对角线的归一化点积平方至多为 $169/225$。八个占位读数已经饱和，更细的角度读数仍揭示了一条原先不可达的方向。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

如果观察者继续深入同一个八分体，只知道自己仍在这三个坐标切面的同一侧，怎样找回选中的子三角？ `MODEL / ARGUED` 采用《量子几何》§30.7 的整数顶点细分。对有序列 $a,b,c$ 取本原边和 $x=a+b,y=b+c,z=c+a$。按 $(a,x,z),(x,b,y),(z,y,c),(y,z,x)$ 依次编为 $0,1,2,3$，连续三步就有 $64$ 个地址。以该子胞为新根时，原空间中两条局部射线的角度用 $M^{\mathsf T}M$ 读取，其中 $M=(a,b,c)$ 是当前三个顶点。若地址经过 $k$ 次中心分支，顶点张成的整数格的指数为 $2^k$。地址 $033$ 和 $303$ 都给指数 $4$，实际归一化 Gram 行列式却分别为 $8/3969$ 和 $2/539$。[整数格、换帧和乘积公式](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370028390)

对一条有标记的边，仪器读取 $K_{ab}=(a\cdot b)^2/[(a\cdot a)(b\cdot b)]$，另外两条边同理。保持书中顶点的次序，任取一个固定边只能得到 $19$ 个不同值。任取两条不同的固定边就能辨认该层的全部 $64$ 个地址。两个读数各自的绝对误差严格低于 $1/3465$ 时，判别对所有地址都有保证；若三条边全读，该界提高到 $1/756$。这两个半径都取自不同地址的最近读数向量在最大范数下距离的一半。达到半径时，中点可由两种地址共同报告。若再把顶点标签擦去并允许置换根胞的三个坐标轴，留下 $15$ 类形状，在这一层用归一化 Gram 行列式一个数就能分开它们。[全部地址、最近一对和误差证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370157394)

若观察者事先给出一根有理射线，逐层细分多少次才能把它选作顶点？在当前胞的列基中，把射线写成非负本原三元组 $t=(a,b,c)$，令 $S=a+b+c$。若只有一个坐标非零，已经抵达顶点。若最大坐标 $t_j\ge S/2$，进入相应角胞，把它改成 $2t_j-S$；另外两项不动，坐标和严格减小。其余情形进入中心胞，把三个坐标分别改为 $S-2a,S-2b,S-2c$ 并除去公因数。两两相加是原坐标的两倍，因此 $S$ 偶时新和减半，$S$ 奇时和保持不变。和不变时，每项偏离 $S/3$ 的差都乘以 $-2$。除非三项相等，这种中心步只能连续出现有限次。于是每根有理射线都能在有限步判定。若抵达 $(1,1,1)$，它在每次再细分时都严格落于中心孩子内部。这给出了能一直瞄准、却永远不会成为顶点的方向。在角胞与中心胞的公共边上，两侧的本原逆坐标三元组互为置换。边的内部有两项非零，端点只有一项非零，所以任选一侧都能识别顶点。[整数逆变换与正向地址回放](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7372150225)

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

§30.9 的膨胀矩阵把 $(S,M)$ 变为 $(7S+6M,S+M)$，两类计数中 Mystic 的极限占比为 $4-\sqrt{15}$。若固定一个规则，每步从有限长八分体记录输出一个符号，该符号的频率必在 $\tfrac14\mathbb Z+\beta\mathbb Z$ 中，因为每个被选记录对应以上述分界点为端点的区间。由盖尔丰德–施奈德定理，$\beta$ 是超越数：若 $2\beta$ 为无理代数数，取 $\log(-1)=i\pi$，则 $(-1)^{2\beta}=z_0$ 应为超越数。这个频率群不含无理代数数，从而排除了用这种规则产生上述 Mystic 占比的途径。Chair44 的八个单位立方格中占七格，计量的是原型的空间体积；相邻原型怎样拼合还取决于接触规则。这些推导依赖指定的旋子与观测规则，独立于冻结的经典黎曼猜想。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/c9367175d4b4cd10c88fc143dae21d827b20540a/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [盖尔丰德原文](https://www.mathnet.ru/eng/im4924) · [整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/e118598bfe42983eb54bc888d06330b56024e873/experiments/ch39-omega-research/replay/prime-octant-itinerary.py)

把一次八分球选址的六位送给另一种层级读头，哪些信息会随它传下去？ `MODEL` 将六位分作低、高两个三位字 $u,v$，坐标 $j$ 上的四进数字取 $u_j+2v_j$，故一帧选择中心的次数是 $k=u\cdot v$。在 Chair44 的代换闭包 $Y_0$ 中，以 $u,v$ 依次作为两层低位偏移。观察者保留全部前缀，直到粗层允许的标签在当前格址上全给出同一结果。`CERT` 第一帧后全部 $64$ 个前缀仍有歧义。两帧之后，按总中心数从零至六排列，尚有歧义的前缀数为 $(117,99,105,66,9,3,1)$。`ARGUED` 将每层未解码前缀的均匀质量乘上格指数的 $-s$ 次幂，再从零帧起求和。$s=0$ 给出平均等待 $221/105$ 帧。实际子椅的转移表在每两层检查一次时只需七类状态，最大特征值在实变量 $z=2^{-s}>0$ 上为 $(3+z^3)/64$。于是未解码级数的实收敛边界恰为 $-\log_2(61)/3$，那里有简单极点。[实际子椅的标签来源](https://github.com/the-omega-institute/trureturing-books/blob/f56f3e9eaf65f613cc0f78a25b12a725b78ad77a/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [带权转移与留数](https://github.com/the-omega-institute/trureturing-experiments/blob/7ca6e7baf2287cb36fe2e171a7668a0706ce389c/experiments/quantum-geometry/ch30-s09-notes/chair44-central-count-transfer.md)

在 Spectre 的两类型替换上，可以明确指定同样六位怎样接线。每层以一个三位字从八槽中选一槽。单砖的八槽填七个单砖和一个 Mystic，Mystic 的八槽填六个单砖、一个 Mystic、一个空槽。到空槽即停。从一枚单砖起步，每两层检查一次，计入两层都走通的历史。`CERT` 说明两个 Mystic 槽和那个空槽的号码，共有 $448$ 种接线。它们的无权两层计数矩阵都等于 $\left(\begin{smallmatrix}55&48\\8&7\end{smallmatrix}\right)$，按均匀帧权重从零帧起求和都得到 $4160/129$。以同一个 $z^k$ 标记走通的帧，则有 $100$ 个不同的计数矩阵。实收敛横坐标约在 $[-0.065676,-0.057885]$ 内，两端各有三种接线达到相应极值。改变槽号保留了替换计数，却会改变格指数与走通事件的关联。将一个槽进一步指认为砖面上的具体位置，需要相应的摆位数据。[全部接线与第一正零点的两端读数](https://github.com/the-omega-institute/trureturing-experiments/blob/d25b8e6ed6c711029b00f0b540c84917882be52b/experiments/omega-unification/spectre-slot-certificates/README.md#weights-on-successful-frames)

若让两个读头接收同一串六位字，两者能继续多久？只要 Chair44 的候选标签仍有多个且 Spectre 槽仍合法，就保留这条历史。依次写出单砖的 Mystic 槽、Mystic 自身的 Mystic 槽和空槽。`CERT` 两种接线 $(0,1,0),(7,6,7)$ 在两帧后均留下 $362/4096$ 的历史；若两端各自独立取字，该概率高出 $4953/1048576$。`ARGUED` 逐帧迭代联合转移矩阵可得，两种接线在各帧的首次停止时间分布相同，平均为 $10909873/5248320$ 帧。格指数却能区分它们。按 $z=2^{-s}$ 标记存活前缀，前者的正实收敛半径是 $(3969/64)^{1/3}$，后者的是 $(\sqrt{249}-1)/2$。联合计数用书中的低位优先 Chair44 前缀和从根向下的 Spectre 槽。若在枚举中反转整个字，一端用图像向前更新时，另一端须用原像检验给定根的可行性。[联合转移与两帧直接复算](https://github.com/the-omega-institute/trureturing-experiments/blob/ec524916f83967e16e66de75d289b16a012f2997/experiments/omega-unification/chair44-spectre-joint/README.md)

<a id="ou-spectre-prime-stopping-boundary"></a>

**按到达类型计数的 Landau 边界。** `MODEL` 按 loning 的停帧模型，沿用两类型槽表，从 $S$ 及登记数 $1$ 起步。每个字由两个有序的三位槽号组成。两槽都走通才重置到到达子胞，登记数在到达 $S$ 时乘 $2$，到达 $M$ 时乘 $3$。历史在首个遇空的帧结束，终帧保留完整六位，首槽已空也逐个计入八种预写的第二槽，登记数保持原值。令 $a_N$ 计数首次失败时登记为 $N$ 的完整历史，每条历史权重为一。$N=2^p3^q$ 唯一确定成功深度 $p+q$，所以每个 $a_N$ 有限。对实数 $X\ge1$，令 $V(X)=\sum_{N\le X}a_N$。[完整终帧的整数复算](#ou-spectre-terminal-word-replay) · [同一帧字的格指数读数](#ou-spectre-lattice-index-clock)

`ARGUED` 矩阵的列记起始类型，行记到达类型。成功列和对 $64$ 取补得到失败行 $f=(1,9)$。令 $x=2^{-s},\ y=3^{-s}$，$e_S=(1,0)^{\mathsf T}$，在绝对收敛域内对成功深度求矩阵几何和，得

$$
H(s)=\begin{pmatrix}55x&48x\\8y&7y\end{pmatrix},\qquad
F(s)=\sum_{N\ge1}a_N N^{-s}=f(I-H(s))^{-1}e_S
=\frac{1+65y}{D(s)},\qquad D(s)=1-55x-7y+xy .
$$

`CERT` 从 $S$ 起步，零次成功后有 $a_1=1$。一次成功分别贡献 $a_2=55$、$a_3=8\cdot9=72$。两次成功的次序 $SM$ 后有 $55\cdot8\cdot9=3960$ 条首败历史，$MS$ 后有 $8\cdot48\cdot1=384$ 条，合为 $a_6=4344$。[完整终帧的整数复算](#ou-spectre-terminal-word-replay)

`ARGUED` 实参数上，正矩阵 $H(s)$ 的 Perron 根严格递减，因 $H(5)$ 的左上元 $55/32>1$，其 Perron 根大于 $1$，而 $H(6)$ 的两列和均小于 $1$。因此有唯一的 $\sigma\in(5,6)$ 使 Perron 根等于 $1$。此处另一特征值为 $6^{-\sigma}$，将 $x,y$ 取在 $s=\sigma$ 处可得 $D'(\sigma)=(55-y)x\log 2+(7-x)y\log 3>0$，实极点为单极点。逐项取模后，正矩阵 $H(\Re s)$ 的几何和控制 $\Re s>\sigma$ 的绝对收敛。正系数与实极点给出 $\Re s\le\sigma$ 时绝对和发散，因此 $\sigma$ 是绝对收敛横坐标。若 $H(\sigma+it)z=z$ 有非零解，取模得到 $|z|\le H(\sigma)|z|$。用正左 Perron 向量配对迫使等号，矩阵正性使 $|z|$ 的两分量均非零。各行三角等号于是迫使两条自环相位满足 $2^{-it}=3^{-it}=1$。素因数唯一分解给出 $t=0$，故延拓函数在整条边界线上只有实点这一极点。

`ARGUED` 令 $U(t)=0$（$t<0$），$U(t)=V(e^{t/\sigma})$（$t\ge0$）。它非降且右连续，在 $t=0$ 有质量 $a_1$ 的原子。含此原子的 Laplace–Stieltjes 变换为 $F(\sigma z)$。减去 $C/(z-1)$ 后，它在 $\Re z=1$ 的每一点解析延拓。由 Wiener–Ikehara 定理，沿实数 $X\to\infty$ 有

$$
V(X)\sim CX^\sigma,\qquad C=\frac{1+65\,3^{-\sigma}}{\sigma D'(\sigma)}>0 .
$$

[Korevaar（2006），Wiener–Ikehara 定理 5.1](https://pure.uva.nl/ws/files/3884512/41210_S0002_9939_05_pdf#page=9)

`NUM` 在 $[5,6]$ 上对 $D$ 二分五十次，取所得区间的中点代入上式的 $C$，得 $\sigma\approx5.798700972,\ C\approx0.2745598503$。

`ARGUED` 只数至少走通两帧的首败历史时，对每个实数 $X\ge3$，恰去掉零次和一次成功的 $1+55+72=128$ 条，故仍有同一主项。这给出深类中已经首败的完整历史的单位权主项。固定记录长度 $n\ge2$，单端钟的加性误差为零。每条候选历史内的未知增益固定，各候选可分别拟合。截断时仍存活的前缀也归入深类。存在一个报告同时兼容所有深类成功帧数。[浅类的精确首败计数](#ou-spectre-terminal-word-replay) · [单端钟的三类合同](https://github.com/the-omega-institute/trureturing-experiments/blob/d25b8e6ed6c711029b00f0b540c84917882be52b/experiments/omega-unification/spectre-slot-certificates/README.md#a-single-readout-of-the-first-stop)

**余项的固定幂次与跳跃。** `ARGUED` 由 $\log3/\log2$ 的无理性，取 $t_m=2\pi q_m/\log2\to\infty$，使整数 $q_m$ 满足 $q_m\log3/\log2$ 到最近整数的距离趋零。平移后的分母与分子在紧集上一致趋回原函数。在以 $\sigma$ 为中心逐次缩小的圆盘上应用 Rouché 定理，得到分子未消去的一列非实极点。绝对收敛域和边界唯一性迫使它们从左侧逼近 $\Re s=\sigma$。对任何固定 $\delta>0$，若实截止有 $V(X)-CX^\sigma=O(X^{\sigma-\delta})$，则

$$
F(s)-\frac{Cs}{s-\sigma}=s\int_1^\infty (V(x)-Cx^\sigma)x^{-s-1}\,dx
$$

给出 $\Re s>\sigma-\delta$ 的全纯延拓，与这些极点矛盾。

`ARGUED` 按 loning 的推导，用 $\ell=(1,48\,2^{-\sigma}/(1-7\,3^{-\sigma}))$ 把 $H(\sigma)$ 变成列随机矩阵 $P_{ij}=\ell_iH(\sigma)_{ij}/\ell_j$。从 $S$ 启动，令 $W_j$ 数前 $j$ 步到达 $M$ 的次数。展开矩阵中的槽字重数，逐帧相乘得到每条成功前缀的链质量 $\ell_iN^{-\sigma}$，其中 $i$ 是末态。由 $\sigma>5$ 得 $\ell_M<2$，故两类末态均有 $f_i/\ell_i\ge1$。乘入完整终帧数 $f_i$，得 $a_NN^{-\sigma}\ge\Pr(W_j=v)$，其中 $N=2^{j-v}3^v$。二态链的第二特征值为 $\rho=6^{-\sigma}$。相隔 $h$ 步的到达指示量的协方差等于 $\rho^h$ 乘较早指示量的方差，所以 $\operatorname{Var}(W_j)\le j(1+\rho)/(4(1-\rho))<j/3$。切比雪夫不等式把至少 $2/3$ 的质量放在距均值不超过 $\sqrt j$ 的区间内，区间至多有 $2\sqrt j+1$ 个整数。于是每个 $j\ge1$ 都有某个 $v\in\{0,\ldots,j\}$ 的点质量至少为 $2/(9\sqrt j)$。由 $\log N\ge j\log 2$ 和成功深度的唯一性，无穷多个不同的整数 $N$ 满足

$$
a_N\ge\frac{2\sqrt{\log2}}9\,\frac{N^\sigma}{\sqrt{\log N}} .
$$


`ARGUED` 记 $E(X)=V(X)-CX^\sigma$。在上述每个 $N$，$E(N)-E(N^-)=a_N$，故两侧至少有一侧的绝对误差不小于 $a_N/2$，左侧取极限。对于整数截止，$E(N)-E(N-1)=a_N-O(N^{\sigma-1})$，扣去的量为 $o(N^\sigma/\sqrt{\log N})$。由于 $N-1$ 与 $N$ 的归一化尺度渐近相同，实数和整数截止都满足

$$
\limsup_{\substack{X\to\infty\\X\in\mathcal D}}
\sqrt{\log X}\left|\frac{V(X)}{X^\sigma}-C\right|
\ge\frac{\sqrt{\log2}}9,\qquad \mathcal D\in\{\mathbb R,\mathbb Z\}.
$$


<a id="ou-spectre-lattice-index-clock"></a>

**同一组六位字的格指数钟。** `MODEL` 固定八槽接线，从 $S$ 起步，独立均匀抽取六位帧。深度 $h$ 只保留 $h$ 帧均走通的前缀，含 $h=0$ 的空前缀。每帧 $(u,v)$ 的中心选择数为 $k=\operatorname{popcount}(u\mathbin{\&}v)$，一路累计为 $K=\sum k$，对应格指数 $2^K$。每条尚存前缀对 $T(s)$ 的实际贡献是 $64^{-h}2^{-sK}$，其中 $64^{-h}$ 是原抽样的概率。令 $A(z)_{ij}$ 为从 $j$ 到 $i$ 的成功帧的 $z^k$ 之和，$z=2^{-s}$。用首个非平凡零点 $\rho_1$ 的中心化坐标 $s=\rho_1-1/2$ 作谱读数的标定。 [格指数标权与零点标定](https://github.com/the-omega-institute/trureturing-experiments/blob/d25b8e6ed6c711029b00f0b540c84917882be52b/experiments/omega-unification/spectre-slot-certificates/README.md#weights-on-successful-frames)

`ARGUED` 对深度求和得 $T(s)=\mathbf{1}^{\mathsf T}(I-A(2^{-s})/64)^{-1}e_S$，其中虚轴上的级数绝对收敛，因为每种起始类型至多有 $63$ 个成功字。[格指数的逐帧权重与转移矩阵](https://github.com/the-omega-institute/trureturing-experiments/blob/d25b8e6ed6c711029b00f0b540c84917882be52b/experiments/omega-unification/spectre-slot-certificates/README.md#weights-on-successful-frames)

`NUM` 取首个正零点纵坐标 $\gamma_1\approx14.134725141734694$。经典 RH 给出该零点的横坐标 $1/2$，故校准参数为 $s=i\gamma_1$。按 $S$ 的 Mystic 槽、$M$ 的 Mystic 槽、$M$ 的空槽列接线，$(0,1,0)$ 与 $(7,6,7)$ 的 $T(i\gamma_1)$ 读数分别约为 $1.097860331+0.087575967i$ 与 $1.147545063+0.078227631i$。[LMFDB 零点表](https://www.lmfdb.org/zeros/zeta/) · [两套接线及第一正零点的读数](https://github.com/the-omega-institute/trureturing-experiments/blob/d25b8e6ed6c711029b00f0b540c84917882be52b/experiments/omega-unification/spectre-slot-certificates/README.md#weights-on-successful-frames) · [经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

对实际素幂阶梯 $\psi(X)=\sum_{n\le X}\Lambda(n)$，同一经典 RH 定理另给出 Schoenfeld 界的 RH 参数。对每个实数 $X\ge5000$，有 $|\psi(X)-X|\le(7/8)\sqrt X\log^2 X$。[Schoenfeld 的实截止界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)

`ARGUED` 单位权停帧计数的主项和余项使用两类型槽表、正系数及其转移矩阵。见[按到达类型计数的 Landau 边界](#ou-spectre-prime-stopping-boundary)。

<a id="ou-spectre-terminal-word-replay"></a>

**完整终帧的整数复算。** `CERT` 复算程序用接线 $(0,1,0)$，从 $S$ 起步，逐个列举成功深度 $0,1,2$ 的输入。每条历史的最后一帧遍历全部六位字，即使首槽遇空也遍历预写的第二槽。输出键是逐帧到达类型串，空串对应首帧失败。[槽接线输入](https://github.com/the-omega-institute/trureturing-experiments/blob/d25b8e6ed6c711029b00f0b540c84917882be52b/experiments/omega-unification/spectre-slot-certificates/README.md#weights-on-successful-frames) · [停帧模型的完整字约定](#ou-spectre-prime-stopping-boundary)

[复算源码](https://github.com/the-omega-institute/trureturing-experiments/blob/5ac313da070123180eb671f3d267ca5cb0395221/experiments/ch39-omega-research/replay/terminal-octant-slot-counts.py)

`MODEL` 把 §30.9.2 中反复嵌入第二个子槽的 $\Delta$ 根记为地址零，从每个正整数地址 $n$ 向右读含起点在内的 25 格。固定标定后，旋量的负号读数等价于 $0<\{(n+289)\alpha+(1-\alpha)/6\}<d$，其中 $\alpha=4-\sqrt{15}$，$d=\alpha^4=496\alpha-63$。[窗口标定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364536935)

`ARGUED` 同一符号行换一把等距刻尺，累计误差会怎样？从任一正地址出发，每隔 $q$ 格取样，记 $N$ 次采样的命中数为 $C(N)$。任何正整数步长都给极限频率 $d$。而 $|C(N)-Nd|$ 对所有 $N$ 有界的充要条件是 $q\mid496$。采样相位每步转过 $q\alpha$ 圈。若 $q\mid496$，窗的两个端点在圆周上相隔 $496/q$ 个采样步，计数和中的内部项相消；反向由无理转动的区间判据得到。逐格读取时，在所有起点和窗长上取绝对误差的上确界，得到 $1+495d$；每隔三格读取时，每个余类自身的绝对误差都无界。[步长判据](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364972925) · [连续窗的锐界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364934863)

`CERT` 在地址 $1$ 至 $208{,}320{,}102$ 上，三个模 $3$ 余类按 $1,2,0$ 的顺序分别命中 $18{,}066$、$18{,}084$、$18{,}072$ 次。第二列比线性预期多约 $10.07$ 次，三列合计只多约 $0.21$ 次。[两种精确整数复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365077514)

若观察者只登记出现过哪些有标号的连续瓦片，有限窗口能多早看出水平条带的周期？`MODEL` 取 §30.9.2 的九字母双侧替换行，方向固定，每个基础瓦片计作一格。用该行的第 $n$ 阶 $\Delta$ 像词作一块，在水平方向周期重复，比较同一窗宽下两边的完整词表。

`CERT` 周期块长为 63、496、3905 格时，词表首次出现差异的窗宽分别是 4、25、190 格。每次恰多出两个只在原行出现的词。例如 496 格周期行和原行拥有完全相同的 240 个 24 格词，扩大一格后两边分别有 247 和 249 个词。要核验无限行，只需展开全部 21 个合法相邻父字对，选到最短父块至少为窗宽减一的层级，每个窗口便至多横跨两个父块。这组阈值针对保留顺序的标号词；若只记录旋量终值，同一终值还可能来自不同的词。[规则、完整枚举与复算程序](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363872006)

`MODEL` 把 [§30.8.3](https://github.com/the-omega-institute/trureturing-books/blob/de022534a652f9a55e10107915132f4e3d714b53/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#sec-ch30-8-3) 的带符号参照用在 [§30.9.2](https://github.com/the-omega-institute/trureturing-books/blob/de022534a652f9a55e10107915132f4e3d714b53/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#sec-ch30-9-2) 的九字母水平条带上。每个 25 格窗口从 $+1$ 开始，沿 $+x$ 方向逐格读出。按最近三个标号查表，将四阶旋量乘以 $i$ 的相应次幂。周期对照重复 $\sigma^3(\Delta)$ 的 496 个标号，并按同一根对齐。用第二个子槽嵌套出的根 $\Delta$ 基础瓦片作地址 0，沿 $+x$ 每块瓦片计一格，从正整数地址开始读窗。[三字词标定与窗口制备](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364263872) · [根和取样约定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364428543)

`CERT` 对原行的全部合法 25 格词和对照行的 496 个周期起点，用上述标定所得的可达终态分别为 $\{1,i,-1,-i\}$ 和 $\{1,i,-i\}$。在有符号寄存器 $(1,i,-1,-i)$ 上，枚举 [§38.18.4](https://github.com/the-omega-institute/trureturing-books/blob/de022534a652f9a55e10107915132f4e3d714b53/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) 的 64 枚原生双侧门，四种查表增量各有一套对所有输入适用的两拍实现，两拍均逐坐标整除。 [合法窗口和周期起点复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364263872) · [两拍门号与整除复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364360185)

`ARGUED` 取射影类后，两行的可达集合都成为 $\{[1],[i]\}$。保留相对极性时，25 格中的 23 次三字词更新在两行都可按上述固定编排用 46 拍旋量门完成。查表与终态极性读出另计。 [带符号读出及门预算推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364360185)

`CERT` 在固定根之后逐格扫描至 22573，并对最先出现的负号地址试除，得到最小的素数起点 22573。展开全部九种四阶父块并核查接缝，每块恰含一个读到 $-1$ 的窗口，跨接缝窗口均无负号。父块占据半开地址区间 $[a,b)$ 时，该窗口从 $b-289$ 开始。 [五阶根块扫描与试除](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364428543) · [九种四阶块及接缝复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364536935)

`ARGUED` 设 $\alpha=4-\sqrt{15}$、$\rho=(1-\alpha)/6$。从含根瓦片的四阶父块起向右编号 $j=1,2,\ldots$。上述证书核对了九种四阶块及其接缝的 25 格窗口。在同一根、标定与嵌套分块下，短父块在前 $j$ 块中恰有 $\lfloor j\alpha+\rho\rfloor$ 个，因此负号地址为 $-857+3905j-496\lfloor j\alpha+\rho\rfloor$。按 $j\bmod496$ 分组后，每组在对应的地址剩余类中形成斜率为 $\alpha^{-4}$ 的 Beatty 序列。对模 $496$ 的 $240$ 个既约剩余类，分别使用所引 Beatty 子序列素数定理，斜率 $\alpha^{-4}$ 为二次无理数。其余地址类只有 2 和 31 可能为素数。求和得到该条带全部素数起点中读到负号的比例趋于 $\alpha^4$，约为 $0.02603\%$。此处按瓦片计数。 [嵌套地址与密度推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364536935) · [Banks–Shparlinski，推论 5.2](https://arxiv.org/pdf/0708.1015v1#page=10)

`MODEL` 符号窗的负号能预示空间截线的读数吗？等权取样上界内的奇素数 $p$。从 $p$ 读上述 25 格窗，同时在 §30.9.3 相位 $(1/3,0,0)$ 的三维层深着色中读 $(p,0,0)$ 与 $(p,2^s,0)$，其中 $s\ge0$ 是固定整数。从 Chair44 的合法接触规则取得这种着色读出仍是开放问题（`OPEN`）。[着色与开放问题](https://github.com/the-omega-institute/trureturing-books/blob/3049dd971c027510718ba748135762bc3b8efd18/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md?plain=1#L229-L239)

`ARGUED` 记 $K=v_2(3p-1)$。两处空间比特分别为 $K\bmod2$ 和 $\min(K,s)\bmod2$。从地址 $n$ 读取的符号窗终态为 $-1$ 恰当 $x_n=\{(n+289)\alpha+\rho\}$ 落在 $(0,d)$，其中 $d=\alpha^4$。第 $k$ 层 $K=k$ 给出模 $2^{k+1}$ 的一个奇余类，极限比例为 $2^{-k}$。该类内的素数相位等分布，故负号筛选保留每层比例。对 $L\ge1$，未计的层 $K\ge L$ 的素数极限比例是 $2^{1-L}$，且与负号联合的极限比例是 $d\,2^{1-L}$，所以可以逐层求和。对奇数层求和，得到负号条件下中心线读到 $1$ 的极限概率 $2/3$。对 $K=s+1,s+3,\ldots$ 求和，得到两比特不同的极限条件概率 $2^{1-s}/3$。[窗口相位](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364536935) · [空间层计数](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365205182) · [Banks–Shparlinski，定理 4.2](https://arxiv.org/pdf/0708.1015v1#page=7) · [联合律推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365524710)

`MODEL` 把第二次观测改为在同一符号行的 $p+h$ 处读同一窗口，其中 $h\ge0$ 是固定整数。只按第一个地址 $p$ 的素性抽样。

`ARGUED` 两窗对应同一长度为 $d$ 的圆弧，相差 $h\alpha$ 圈。交叠长度给出联合极限密度 $J(h)=\max(0,d-\|h\alpha\|)$，其中 $\|t\|$ 为到最近整数的距离。两窗各有极限密度 $d$，所以独立恰要求 $\|h\alpha\|=d-d^2$。由 $\alpha^2=8\alpha-1$ 得 $d=496\alpha-63$、$d^2=1905632\alpha-242047$，故 $h_*=1{,}905{,}136$ 满足 $h_*\alpha\equiv d^2-d\pmod1$。因 $0<d-d^2<1/2$，距离条件等价于 $h\alpha\equiv\pm h_*\alpha\pmod1$。$\alpha$ 无理，故整数解为 $h=\pm h_*$，唯一正偏移为 $h_*$。[双窗交叠公式](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364821231) · [独立偏移推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365524710)

`MODEL` 沿用上述根和标定，从奇素数瓦址 $p$ 起每隔 $h_*=1{,}905{,}136$ 格读一次，每个 25 格窗口都从 $+1$ 复位，以终态 $-1$ 为命中。后续地址可为合数。记 $\delta=d(1-d)$。`ARGUED` 给定首窗命中，归一化相位 $y=x_p/d$ 在素数取样极限下均匀分布于 $(0,1)$。它落在 $(1-d,1)$、$(0,\delta)$、$(\delta,1-d)$ 时，下次命中依次相隔 $1$、$3842$、$3843$ 个曝光步，极限条件概率依次为 $d$、$d(1-d)$、$(1-d)^2$。按全部奇素数首址取样时，每一对固定位置的相邻读数在极限下独立。长间隔仍会成串出现。每次 $3843$ 步返回都使 $y$ 增加 $d^2$，所以这样的间隔最多连续出现 $14{,}753{,}280$ 次，从首窗起达到上界的充要条件是 $x_p\in(d\delta,d\delta+d^4(2-d))$。[返回相位与次数上界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7366895830)

`CERT` 相位落在上述区间的最小素数瓦址是 $5{,}641{,}314{,}137{,}588{,}713$。精确的取整和给出 $50$ 个更早的非负整数瓦址落在该相位区间，每个都有非平凡因子。[最小首址的整数证书](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7367103169)

`CERT` 使用上述根、25 格标定和相位 $(1/3,0,0)$ 的着色，枚举 $2<p\le10^8$ 的素数。负号窗命中 $1{,}501$ 次。在其中 $264$ 次，两条相距四格（$s=2$）的截线读出不同的比特。[精确整数复算及代码](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365441454)

以上按瓦片地址选取素数起点。下面回到八分体记录，用对数尺度上的相位选取素数幂样本。

`MODEL` **素数幂能为这些观测记录提供样本吗？** 取周期为 $T=\log(5)/\beta$ 的对数钟，在起始尺度 $X$ 把相位零点放在四分之一圆弧的边界上。尺度 $x$ 的相位为 $\log(x/X)/T$ 圈，故 $x\mapsto5x$ 恰好前进一个模方为五的旋子步。在完整一圈 $(X,Xe^T]$ 中，把边界归入以它为右端点的区间。每种长度为 $k$ 的记录选出一段长度为 $\ell$ 的起始相位区间，对应尺度区间 $(a,b]$。从素数幂中抽取的是起始样本，后续符号由已知旋转读出。

给 $n=p^j$ 赋权 $\Lambda(n)/n=\log(p)/n$，再把区间总权重除以 $T$。用连续测度 $dx/x$ 作同一计算，结果是 $\ell$。[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 提供[冻结的切比雪夫界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) 所需的输入。令 $C=7/8$、$f(X)=\log^2(X)/\sqrt X$。对 $X\ge5000$，以 $E(x)=\psi(x)-x$ 作分部积分，得到
$$
\left|\frac1T\sum_{a<n\le b}\frac{\Lambda(n)}n-\ell\right|
\le C f(X)\left(\frac2T+\ell\right).
$$
在除以 $T$ 之前，两个端点的误差合计至多 $2Cf(X)$；$|E(x)|/x^2$ 的积分至多为 $Cf(X)\log(b/a)$。这个界对任意长度的单个记录成立。要取得概率频率，还须用实测总权重归一化。

`ARGUED / CERT` 若记录的两个端点满足 $b-a>C(\sqrt a\log^2a+\sqrt b\log^2b)$，其中必有算术样本。取 $X=10^{12}$，此判据覆盖**全部 1908 种长度为 477 的记录**。长度增至 478 时，有区间超出该估计的分辨能力。在较小尺度可由精确筛法直接判定。取 $X=5000$，39578 个素数幂样本覆盖长度 92 的全部 368 种记录。长度 93 时恰缺一种，其区间包含的整数是 7130 至 7147。取 $X=10000$，第一种缺失记录的长度为 330。长度 329 时，归一化后的实测频率与几何区间长度之间的总变差为 $0.05313862$。对数钟属于模型选择，大尺度覆盖保证使用冻结的算术界，有限尺度的占位数由筛法给出。[区间界与筛法复算](https://github.com/the-omega-institute/trureturing-experiments/blob/3bd44a2f67e3992d9160b1d257af7cd5f975c263/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

若要在区间 $(a,b]$ 中找到素数，可以从同一个下界中扣除高次素数幂的贡献。对每个 $j\ge2$，满足 $a<m^j\le b$ 的正整数 $m$ 至多有 $1+(b-a)/(j\sqrt a)$ 个，每个素底数的权重 $\log p$ 至多为 $(\log b)/j$。对 $2\le j\le\lfloor\log b/\log 2\rfloor$ 求和，利用 $\sum_{j\ge2}1/j^2<1$，可从切比雪夫增量的下界中扣去
$$
(\log b)\left(\frac{b-a}{\sqrt a}+\log\frac{\log b}{\log 2}\right).
$$
取 $X=10^{12}$，扣除后上述 1908 个区间各自的素数权重 $\sum_{a<p\le b}\log p$ 仍超过 $267496534$，因此每种记录都有素数起点。长度增至 478 时，其中 1911 个区间仍通过这个素数判据。剩余区间含有整数 $1960285590217$，试除至其平方根可验证它是素数。由此全部 1912 种记录都有素数起点。在有限筛查中，两种起点已经可以辨别。取 $X=5000$，首次出现“有高次素数幂而无素数”的记录长度为 457，区间内的整数为 6230 至 6245，唯一的素数幂是 $79^2$。取 $X=10000$，这种区别首次出现于长度 335，区间内的整数为 12166 至 12196，唯一的素数幂是 $23^3$。[素数与高次幂分别复算](https://github.com/the-omega-institute/trureturing-experiments/blob/c3b5671f36035538675924a3d240dc5806eabe08/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

## 固定四个零点，增加素数坐标会保留间隙吗？ {#ou-spin-fixed-pair-prime-extension}

`ARGUED` 固定四个正零点纵坐标以及原来的素数坐标，能否继续增加坐标而保留两批查询与完全自适应查询之间的间隙？[互补对判据](ch15-s05-s04-spin7-gate-address.md#ou-spin-coordinate-four-label-zero-frequencies) 把问题化为两个固定余弦读数何时相反。下面给出书面推导：冻结 RH 的切比雪夫界把连续对数占据量转为素数权重，并给出指数衰减的余项；这个推导没有新增 Lean 验证结论。

采用所引判据的偶数宽度 $n\ge4$ 模型：$n-1$ 个自由位之后附加它们的异或作为偶校验位，查询为全部坐标对比较及原来固定的校准读数 $\alpha(x)=x_0$。自由位在 $\cos(\gamma\log p)<0$ 时为一；余弦恰为零时预先固定取位规则。设原四地址恰有一个平衡划分，其唯一互补对来自不同的正纵坐标 $a,b$，另两地址的校准位相等。保持四个纵坐标、原自由坐标和校准位不变，新增任意偶数个不同素数坐标，再重算校验位。则扩维后恰有一个平衡划分，当且仅当每个新坐标都给 $a,b$ 相反的位。

证明如下。若新地址中有互补对，投影到原自由坐标也互补。原自由坐标数为奇数，故其校验位也相反，这只能是原来的唯一互补对。该对在新自由坐标上仍互补，恰好要求每个新增位相反；新自由坐标数仍为奇数，重算的校验位也随之相反。原自由字保留了四地址的互异性，另两地址的校准位仍相等，故互补对判据给出两个方向。沿用该处的预算记号和共享翻转预算 $e$，此类支持的 $J-H=\lfloor(e+1)/3\rfloor$，所以**正间隙要求 $e\ge2$**；$e=0,1$ 时只有同一个组合判据而无正间隙。

**固定频率的素数权重。** 对固定的 $a,b>0$、$a\ne b$，令

$$
D=\{t\ge0:\cos(at)\cos(bt)<0\},\qquad L_D(T)=|D\cap[0,T]|,\qquad w_p=\frac{\log p}{p},
$$

$$
S_D(T)=\sum_{\log p\le T}w_p\mathbf1_D(\log p),\qquad W(T)=\sum_{\log p\le T}w_p.
$$

由上面的[冻结 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) 和[冻结切比雪夫界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)，存在常数 $c_{a,b},c_{\rm all}$，使

$$
\begin{aligned}
S_D(T)&=L_D(T)+c_{a,b}+O\bigl((1+a+b)(1+T)^2e^{-T/2}\bigr),\\
W(T)&=T+c_{\rm all}+O\bigl((1+T)^2e^{-T/2}\bigr).
\end{aligned}
$$

这里 $T\to\infty$ 时所有频率保持固定，余项的隐含常数为绝对常数。先令 $\theta(x)=\sum_{p\le x}\log p$、$E(x)=\theta(x)-x$。高次幂差为 $\psi(x)-\theta(x)=\sum_{j=2}^{\lfloor\log x/\log2\rfloor}\theta(x^{1/j})=O(\sqrt x(1+\log x)^2)$；每项可用 $x^{1/j}\log x$ 控制，项数为 $O(\log x)$。结合冻结界并吸收 $1\le x<5000$ 的有界部分，得到同样的 $E(x)$ 界。对 $0\le v\le w$，Stieltjes 分部积分给出

$$
\sum_{v<\log p\le w}w_p-(w-v)
=\frac{E(e^w)}{e^w}-\frac{E(e^v)}{e^v}
+\int_{e^v}^{e^w}\frac{E(x)}{x^2}\,dx.
$$

因此 $[j,j+1]$ 内任一区间的权重与长度之差均为 $O((1+j)^2e^{-j/2})$。改变端点归属至多增加两个素数原子，各自权重至多 $(j+1)e^{-j}$。两余弦在一个单位区间内合计至多有 $2+(a+b)/\pi$ 个零点，将 $D$ 分成 $O(1+a+b)$ 段即可；人为加入的整数边界只计一次。逐块误差绝对可和，定义其总和为 $c_{a,b}$。从 $\lfloor T\rfloor$ 起的尾和以及含 $T$ 的部分块给出所列指数余项。对整个非负轴作相同计算即得 $W$ 的公式。

固定取位规则下，余弦零点可以有无限多个。把严格集合 $D$ 改为两位按该规则不同的集合 $D_\varepsilon$，只会在这些零点处增添原子。每个单位区间的原子数仍为 $O(1+a+b)$，故被增添权重的总和绝对收敛，$T$ 之后的尾和为 $O((1+a+b)(1+T)e^{-T})$。因此 $S_{D_\varepsilon}(T)$ 具有同一公式和连续占据量 $L_D(T)$，仅常数改为 $c_{a,b,\varepsilon}$，余项仍为 $O((1+a+b)(1+T)^2e^{-T/2})$。

**精确密度。** 连续占据量和归一化素数权重有同一极限

$$
\frac{L_D(T)}T\longrightarrow\delta(a,b),\qquad
\frac{S_D(T)}{W(T)},\ \frac{S_{D_\varepsilon}(T)}{W(T)}\longrightarrow\delta(a,b).
$$

若 $a/b$ 无理，则 $\delta=1/2$。若 $a/b=m/n$ 是既约正有理数，则

$$
\delta(a,b)=
\begin{cases}
\tfrac12,&m\text{ 或 }n\text{ 为偶数},\\
\tfrac12\left(1-\dfrac{(-1)^{(m+n-2)/2}}{mn}\right),&m,n\text{ 均为奇数}.
\end{cases}
$$

为证明此式，令 $s(x)=\operatorname{sgn}\cos x$，在零点之外有 $\mathbf1_D(t)=(1-s(at)s(bt))/2$。无理比值使二维环面流等分布：每个非零整数特征的频率 $ha+kb$ 非零，故其时间平均为零；不连续集的 Haar 测度为零。因此乘积平均为零。有理情形写 $a=mc,b=nc$，在周期 $2\pi/c$ 上计算平均。$s$ 的 $L^2$ 余弦系数在正奇数 $k$ 处为 $4(-1)^{(k-1)/2}/(\pi k)$，在偶数处为零。用 $L^2$ 内积和正交性，匹配项只能满足 $km=\ell n$，即 $k=nr,\ell=mr$。一方为偶数时没有匹配奇数项；双方为奇数时，利用 $\sum_{r\ge1,\ r\text{ 奇}}r^{-2}=\pi^2/8$，乘积平均为 $(-1)^{(m+n-2)/2}/(mn)$，得到所列密度。

对不同的正频率，$2/5\le\delta\le2/3$。负相关绝对值最大为 $1/3$，对应比值 $3$ 或 $1/3$。正相关最大为 $1/5$，对应 $5$ 或 $1/5$，因为不同互素奇数的乘积不可能为一，而乘积三给负号。故两个端点分别在一般频率比 $5$ 与 $3$ 处达到。这里没有断言实际零点纵坐标具有这些有理比值。若写 $L_D(T)=\delta T+R_{\rm cont}(T)$，有理比值时 $R_{\rm cont}$ 有界且周期，无理比值时这里只用 $R_{\rm cont}=o(T)$。指数尾界控制的是 $S_D-L_D-c_{a,b}$，不能省去 $R_{\rm cont}$。

**抽取两个不同的新素数。** 取 $e\ge2$。排除有限个已有素数后，把允许素数中满足 $\log p\in D_\varepsilon$ 的称为好素数。仍记截止 $\log p\le T$ 的全部允许权重为 $W$，好素数权重为 $W_D$，并令 $Q=\sum_{\rm all}w_p^2$、$Q_D=\sum_{\rm good}w_p^2$。在 $W^2>Q$ 时，先独立按概率 $w_p/W$ 抽取两次，再以两次不同为条件归一化，保留间隙的精确概率为

$$
\Pr_T(\text{保留间隙}\mid p\ne q)
=\frac{W_D^2-Q_D}{W^2-Q}\longrightarrow\delta(a,b)^2\in[4/25,4/9].
$$

分子与分母均由有序乘积权重扣除对角项得到。无序对各再除以二，比例相同。有限排除只改变加性常数，$W\sim T$、$W_D/W\to\delta$，而 $\sum_p w_p^2\le\sum_{n\ge2}(\log n)^2/n^2<\infty$，故对角项归一化后消失。无理比值或既约比值含偶数时极限为 $1/4$。正密度还保证排除后仍有无限多个好素数，从中可为同一四零点选择任意固定偶数个新坐标。这个概率来自明确的乘积权重抽样。确定的连续素数列表须逐个检查判据。

**原四零点的有限证书。** 取[原次序及误差约定](ch15-s05-s04-spin7-gate-address.md#ou-spin-coordinate-four-zero-prefix) 的 `zeros1` 行 $1,4,5,8$，表值分别为 $14.134725142,30.424876126,32.935061588,43.327073281$，各误差至多 $3\cdot10^{-9}$。原自由素数为 $(2,3,5)$，校准位为 $p=2$ 位。含重算偶校验位的四地址是 $1111,1100,1010,0101$，互补对为 $(\gamma_5,\gamma_8)$。下表给出 $k_{i,p}=\lfloor1/2+\gamma_i\log p/\pi\rfloor$ 的严格区间证书所确定的整数。位为 $k_{i,p}\bmod2$。

| 零点行 $i$ | $p=2$ | $p=3$ | $p=5$ | $p=7$ | $p=11$ | $p=17$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 3 | 5 | 7 | 9 | 11 | 13 |
| 4 | 7 | 11 | 16 | 19 | 23 | 27 |
| 5 | 7 | 12 | 17 | 20 | 25 | 30 |
| 8 | 10 | 15 | 22 | 27 | 33 | 39 |

复算沿用所引页的有理端点公式及 $\pi$ 括区间。[高宽度证书的对数常数](ch15-s05-s04-spin7-gate-address.md#ou-spin-coordinate-four-label-width) 中，$\log7,\log11,\log17$ 的下端分子分别为 $1945910149055,2397895272798,2833213344056$，分母均为 $10^{12}$，上端分子加一。对 $u=(p-1)/(p+1)$，取对数级数前 $256$ 项，尾界为 $2u^{513}/(513(1-u^2))$。所有常数界和上表 $24$ 个括区间均由有理比较核对，距各自单位区间的两端均严格超过 $1/100$。

在 $7,11,17$ 处，该互补对的两位分别为 $(0,1),(1,1),(0,1)$。加入 $7,11$ 后，六位地址为 $111111,110110,101011,010111$。逐对比较给出全部三个平衡划分，故间隙消失，$e=2$ 时 $(F,J,H,K)=(8,8,8,1)$。加入 $7,17$ 后则为 $111111,110110,101000,010111$，仍恰有一个平衡划分，$e=2$ 时 $(F,J,H,K)=(13,9,8,3)$。这些预算来自所引页的精确分类。有限证书只使用源表已声明的次序与误差来确定读数。

把同一组零点区间交叉相乘，可以核对 $\gamma_5/\gamma_8$ 严格位于 $6703/8818$ 与 $29452/38745$ 之间。两端的行列式 $29452\cdot8818-6703\cdot38745$ 等于一。对任意严格落在两端之间的有理数 $m/n$，整数 $u=29452n-38745m$ 和 $v=8818m-6703n$ 均为正。由行列式等式，$m=6703u+29452v\ge36155$，$n=8818u+38745v\ge47563$。因此分子分母皆奇时，$\delta$ 与 $1/2$ 相差至多 $\varepsilon=1/(2\cdot36155\cdot47563)=1/3439280530$。其余比值情形给出 $\delta=1/2$。于是按上述加权方式抽取两个不同素数，保留间隙的极限概率与 $1/4$ 相差至多 $\varepsilon(1+\varepsilon)<3\cdot10^{-10}$。

## 两两符号分布相同，三元乘积也会相同吗？ {#ou-prime-three-phase-parity}

`ARGUED` 固定三个正频率 $a=(a_1,a_2,a_3)$，在同一个素数 $p$ 读出 $X_j(p)=s(a_j\log p)$，其中 $s(x)=\operatorname{sgn}(\cos x)$，余弦为零时按预先选定的规则取 $\pm1$。对满足 $\log p\le T$ 的素数按 $w_p=(\log p)/p$ 加权，以实际总权重 $W(T)$ 归一化。若 $S(T)=\sum_{\log p\le T}w_pX_1(p)X_2(p)X_3(p)$，负号个数为奇数的概率在 $W(T)>0$ 时恰为 $(1-S(T)/W(T))/2$。频率可以取三个固定的零点纵坐标。此处变化的是素数 $p$。

取 $a=(1,\sqrt2,1+\sqrt2)$ 或 $a=(1,\sqrt2,\sqrt3)$，所得极限分布的三个两两边缘都均匀。两组的奇校验概率分别为 $1/4$ 和 $1/2$。因此，给定全部两两边缘分布仍有两种可能的三元规律。下面的整关系公式给出这一差别，并可在未知整关系秩时约束实际零点的偏差。

**整关系公式。** 令 $\Lambda=\{u\in\mathbb Z^3:u\cdot a=0\}$，记三符号乘积的极限均值为 $C=\lim_{T\to\infty}S(T)/W(T)$。秩为零时 $C=0$。若 $\Lambda=\mathbb Z u$，其中 $u$ 为本原生成元，则

$$
C=\begin{cases}
0,& \text{某个 }u_j\text{ 为偶数},\\
\dfrac{(-1)^{(|u_1|+|u_2|+|u_3|-3)/2}}{2|u_1u_2u_3|},& \text{三个 }u_j\text{ 均为奇数}.
\end{cases}
$$

在上节的素数权与连续长度比较中，每个单位对数区间的三个余弦合计至多有 $3+\sum_j a_j/\pi$ 个零点。将符号乘积在各常值小区间逐段求和，并用同样的端点原子界处理平局。沿用上节采用的冻结 RH 切比雪夫界，分块误差绝对可和，因而

$$
S(T)=\int_0^T\prod_{j=1}^3s(a_jt)\,dt+c_a+O\bigl((1+\textstyle\sum_j a_j)(1+T)^2e^{-T/2}\bigr).
$$

该误差界比较的是两种未归一化读数。由 $W(T)\sim T$，归一化极限等于连续时间平均。对整数向量 $v$，轨道 $t\mapsto(a_jt\bmod 2\pi)_j$ 上的角色 $e^{it v\cdot a}$ 在 $v\in\Lambda$ 时恒为一，其余时间平均趋于零。这也正是轨道闭包上的 Haar 积分。三角多项式的稠密性给出连续函数的等分布。由于每个频率为正，Haar 测度在每一坐标上的投影均匀，三个符号的间断集合因而为零测集，符号乘积也有相同的时间平均与 Haar 平均。

先用取值在 $[-1,1]$ 的 Fejér 均值近似 $s$，在间断点之外逐点收敛，故可对三个近似的乘积使用支配收敛。对奇整数 $m$，复 Fourier 系数为 $2(-1)^{(|m|-1)/2}/(\pi|m|)$，由在两个半圆上分别积分得到。所有偶数系数都为零，包括常数项。三个近似的乘积积分只保留 $\Lambda$ 中的频率。秩为零或一且生成元有偶数分量时都没有贡献。若三分量均为奇数，保留 $ku$ 中的奇数倍，系数乘积绝对值按 $|k|^{-3}$ 衰减，故可去掉 Fejér 系数并合并正、负倍数。所得为

$$
\frac{16(-1)^{(\sum_j|u_j|-3)/2}}{\pi^3|u_1u_2u_3|}
\sum_{\substack{k\ge1\\ k\text{ 为奇数}}}\frac{(-1)^{(k-1)/2}}{k^3}.
$$

在 $[0,\pi/2]$ 逐项积分绝对一致收敛的 Fourier 级数 $\sum_{n\ge1}\cos(nx)/n^2=\pi^2/6-\pi x/2+x^2/4$，得到最后的和为 $\pi^3/32$。这里用到的余弦级数可对右侧二次式直接分部积分得到。

秩为二时，三个频率在 $\mathbb Q$ 上张成一维，可写成 $a_j=c n_j$，其中 $c>0$，$n_j$ 为互素的三个正整数，意即共同最大公因数为一。令 $L=\operatorname{lcm}(n_1,n_2,n_3)$。在公共角度 $ct$ 上，所有变号点均为 $\pi/(2L)$ 的整数倍。将 $[0,2\pi]$ 等分成 $4L$ 段，取各段中点处的符号乘积并求算术平均，便精确得到 $C$。平移半圈将乘积乘以 $(-1)^{n_1+n_2+n_3}$，故三频整数之和为奇数时 $C=0$。

**相同的两两边缘，精确的三元差别。** 两组示例的每个频率比都无理，故两坐标轨道在二维环面均匀，各符号对的四种取值等概率。第一组的整关系由 $(1,1,-1)$ 生成，给出 $C=1/2$。第二组在 $\mathbb Q$ 上线性无关。若在有理关系中孤立 $\sqrt3$ 再平方，$\sqrt2$ 的系数必须为零，剩下的关系要求 $\sqrt3$ 或 $\sqrt{3/2}$ 有理，除非原关系平凡。对符号词 $x\in\{\pm1\}^3$，将点质量的指标 $\prod_j(1+x_j X_j)/8$ 展开并取平均，得极限点质量 $(1+C x_1x_2x_3)/8$。两组联合分布的总变差距离为 $1/4$。用这两个极限分布做等先验检验时，隐藏素数，只报告选中的符号。每个三元组至多读两个符号，成功率为 $1/2$。即使根据第一个符号选择第二个，结论也成立，因为两种假设下，第一个符号均匀，给定第一个符号后其余任一符号也均匀。直接读取乘积时，最优成功率为 $5/8$。在有限的共同截点，只读乘积的最优成功率为 $1/2+|C_1(T)-C_2(T)|/4$，其中 $C_i(T)$ 是第 $i$ 种分布的归一化乘积均值。TFT 模型中经标定的坐标轴有向四分之一转读数给出该乘积。[标定的 TFT 三符号读出](appendix-a-ordered-mark-native-optimum.md#ou-ordered-tft-parity)

对任意输入三元组 $X$，也可以显式制备 TFT 实验所需的条件掩码分布。从满足 $M_1M_2M_3=1$ 的四个符号词中等概率选取 $M$，使其与当前素数、假设及先前各次实验独立，再送入 $(M_1X_1,M_2X_2,M_3X_3)$。每次制备都保留原乘积。给定 $X$，逐项乘以 $X$ 将四个掩码一一对应到乘积为 $X_1X_2X_3$ 的四个词。因此，掩码后的三元组在给定乘积时均匀分布。下面用实际零点得到的三元组也可如此制备。要得到 TFT 风险模型的对称假设，用同一个素数分布，并在第二种假设下翻转一个已登记的符号。两种乘积均值随之互为相反数。对共振示例，均值绝对值的极限为 $1/2$。

在移动对数素数窗口中，丢番图条件给出一致误差界，而纵坐标证书可直接处理整关系格未知的情形。[有限素数窗口](appendix-a-prime-weights-at-critical-bandwidth.md#ou-three-phase-prime-window-error)

**三个真实零点的有限证书。** 即使不知道 $\Lambda$ 的秩，只要不存在三个系数全为奇数且 $|u_j|\le 2m-2$ 的整关系，就有 $|C|\le6/A_m$，其中 $A_m=(2m^2+1)/(3m)$。在以一圈为单位的圆上，令 $F_m(t)=m^{-1}(\sin(\pi m t)/\sin(\pi t))^2$，在整数处取连续延拓。由其三角形 Fourier 系数平方求和得 $\int F_m^2=A_m$。令 $K_m=F_m^2/A_m$，用 $K_m$ 卷积近似半圆符号。近似的绝对值不超过一，且仅含绝对值至多 $2m-2$ 的奇频率。因此三个近似乘积在轨道闭包上的平均为零。

在 $|t|\le1/2$ 上，$F_m(t)\le\min(m,1/(4mt^2))$。把 $\int_{-1/2}^{1/2}|t|F_m(t)^2\,dt$ 从 $1/(2m)$ 处分开估计，靠近零与远离零的两部分各至多 $1/4$，故 $\int |t|K_m(t)\,dt\le1/(2A_m)$。半圆符号平移 $t$ 的 $L^1$ 差为 $4|t|$，所以每一项的卷积误差至多 $2/A_m$。按顺序替换乘积中的三个因子，利用各因子绝对值不超过一且三个坐标的 Haar 边缘都均匀，得到所需的 $6/A_m$。

取 $(a_1,a_2,a_3)=(\gamma_1,\gamma_4,\gamma_5)$。使用原表的 $10^9$ 倍整数中心 $(14134725142,30424876126,32935061588)$，记作 $(h_1,h_2,h_3)$，各中心的误差至多三。固定 $i>0$ 并遍历 $i=1,3,\ldots,999$ 及 $j=-999,-997,\ldots,999$。对每对 $(i,j)$，在 $0\le r\le999$ 的整数中取最接近 $(999h_3-h_1i-h_2j)/(2h_3)$ 的一个，置 $k=2r-999$。两候选同近时给出同一绝对值。比较这 $500000$ 个整数 $|h_1i+h_2j+h_3k|$，最小为 $30560$，在 $(743,615,-887)$ 取到。整体变号覆盖负 $i$。真实线性组合的放大误差至多 $3(999+999+999)=8991$，故排除该范围内的全奇整关系。取 $m=500$，奇校验的极限概率距离 $1/2$ 至多 $3/A_{500}=1500/166667<0.009$。[零点表的行号与误差约定](ch15-s05-s04-spin7-gate-address.md#ou-spin-coordinate-four-zero-prefix)

三路相位还可各自加入固定偏移。秩一情形的乘积偏差仅依赖于一个整关系相位，可用来计算标定误差。[偏移下的 TFT 读数](appendix-g-tft-rotation-parity.md#ou-tft-three-phase-offsets) 进一步改变切面宽度并公开移相，可以恢复隐藏相位分布的每个 Fourier 模态，并确定有限指标盒的尖锐调用数。[可移相切面的整数关系](appendix-g-tft-phase-information-cost.md#ou-tft-integer-relations)

### 三符号乘积的偏差能有多大？ {#ou-prime-three-phase-sharp-bounds}

对任意三个互异的正频率，乘积均值满足 $-2/5\le C\le2/3$。下端和上端分别恰由 $(1,2,5)$ 和 $(1,2,3)$ 的置换与共同正倍数取到。故加权素数极限中的奇校验概率恰有锐区间 $[1/6,7/10]$。下面对下界使用有限整数枚举。

整关系格秩为零时 $C=0$。秩为一时 $C\le1/2$。若秩一公式给出负值，至少有一个奇系数的绝对值不小于三，故 $C\ge-1/6$。秩为二时，把频率同时缩放为最大公因数为一的整数。整数和为奇数时，上文的半圈平移给出 $C=0$。以下把两个奇频率记为 $a,b$，偶频率记为 $c$。

令 $Y(\theta)=s(a\theta)s(b\theta)s(c\theta)$、$Z(\theta)=Y(\theta+\pi/2)$，并记 $(A,B)=(a,b)/\gcd(a,b)$。在各正弦和余弦的零点之外，四分之一圈平移给出

$$
YZ=(-1)^{(a+b+c)/2+1}\operatorname{sgn}\sin(2a\theta)\operatorname{sgn}\sin(2b\theta).
$$

正弦符号在正奇数 $j$ 的系数为 $4/(\pi j)$。两函数的 $L^2$ 内积只保留指标 $(Br,Ar)$，其中 $r$ 为奇数，因此平均乘积为 $1/(AB)$。因 $A,B$ 是互异正奇数，$AB\ge3$，故 $2|C|\le\mathbb E|Y+Z|=1+\mathbb E(YZ)\le4/3$。

证明下界时取上文定义的平方 Fejér 核 $K=F_{11}^2/(81/11)$，在以圈为单位的坐标中令 $q=s*K$。核的 Fourier 系数为 $\kappa_j=(11/81)\sum_k f_k f_{j-k}$，其中 $f_k=(1-|k|/11)_+$。这些系数非负，且随 $|j|$ 弱递减。因为 $f$ 是半径 $0,\ldots,10$ 的中心整数区间指标的平均，而任意两个这种指标的卷积都从中心向外弱递减。$q$ 仅有绝对值至多 $19$ 的奇频率。

记 $P$ 为三个平滑符号的乘积均值。每个坐标均匀，$v\in[-1/2,1/2]$ 的平移使 $s$ 的 $L^1$ 差为 $4|v|$，故 $|C-P|\le12\int |v|K(v)\,dv$。在这一区间内分别对两个半区间积分，得 $|v|$ 的 Fourier 系数在零处为 $1/4$，在奇数 $j$ 处为 $-1/(\pi^2j^2)$，其余为零。有限卷积给出

$$
\sum_{j=1,3,\ldots,19}\frac{\kappa_j}{j^2}=\frac{144588189581564}{127013381229735}>\frac{91}{80}.
$$

由 $\pi<22/7$ 得到 $|C-P|<1143/4840<6/25$。若各分量绝对值至多 $19$ 的全奇整关系张成空间的维数至多为一，则 Fourier 和为零，或全部来自一条以本原向量 $u$ 生成的直线。后一情形下，上文的秩一级数在奇数倍 $r$ 处多一因子 $\prod_j\kappa_{r|u_j|}$。交错和各项绝对值递减，故和在零与首项之间。前因子为负时至少有一个 $|u_j|\ge3$。用 $\kappa_1=80/81$、$\kappa_3=268/297$、$\pi>31/10$ 得 $P\ge-16\kappa_1^2\kappa_3/(3\pi^3)>-4/25$，所以在这一情形 $C>-2/5$。

若 $C=2/3$，四分之一圈不等式的等号要求 $\{a,b\}=\{g,3g\}$，其中 $g=\gcd(a,b)$，且四分之一圈公式取正号。由 $\sin x\sin 3x=\sin^2x(3-4\sin^2x)$，除去有限多个点，$Y$ 与 $Z$ 相同的区间以 $k\pi/(2g)$ 为中心、半径为 $\pi/(6g)$。等号要求 $Y$ 在这些区间上恒为正，因为它在零附近为正。偶频率的第一处零点给出 $c\le3g$。除掉共同零点，第 $k$ 个区间上的两个奇频率的符号积为 $(-1)^k$，故每个间隙内必有一个偶频率零点。把边界处零点计入间隙，间隙长 $\pi/(6g)$ 仍小于零点间距 $\pi/c$，所以各恰有一个。计数得 $2c=4g$，本原三元组即 $(1,2,3)$。

若 $C\le-2/5$，必须有两个线性独立且各分量绝对值至多 $19$ 的全奇整关系。它们的叉积是本原频率组的非零整数倍。叉积的每一分量为偶数，而至少有一个频率是奇数，故该倍数为偶数。叉积分量的绝对值至多 $2\cdot19^2$，所以最大的本原频率至多 $361$。

在这一有限范围内，偶数和三元组的乘积为偶函数、周期为 $\pi$，因此只需在 $[0,\pi/2]$ 求均值。令 $L=\operatorname{lcm}(n_1,n_2,n_3)$，以 $\pi/(2L)$ 为整数单位。从正号开始，每经过一个整数切点 $jL/n_i$ 就翻号，其中 $j$ 为满足 $0<j<n_i$ 的奇数。重合切点给出零长度区间。复算如下。

~~~text
for 1 <= a < b < c <= 361 with gcd(a,b,c)=1 and a+b+c even:
    L = lcm(a,b,c)
    cuts = sort([j*L/n for n in (a,b,c) for odd 1 <= j < n])
    ends = [0] + cuts + [L]
    M = sum((-1)^i * (ends[i+1]-ends[i]) for 0 <= i <= len(cuts))
    check 5*M >= -2*L and 3*M <= 2*L
~~~

全部 $2\,791\,899$ 个三元组均通过。仅在 $(1,2,5)$ 和 $(1,2,3)$ 取得等号。同一范围内另外 $3\,703\,156$ 个本原三元组的和为奇数，均值为零。在归一化四分之一圈内，切点 $(1/5,1/2,3/5)$ 和 $(1/3,1/2)$ 直接给出两个端点值。

## 两圈的记录能分辨旋子在哪一层吗？ {#ou-two-turn-prime-spin}

在上面的对数钟上连续观测两圈，将相位写为 $j+u$，其中 $j\in\{0,1\}$、$0<u\le1$。固定 §30.8 所用的初始符号参考，在单位复数子群取连续提升 $q(j+u)=(-1)^j(\cos\pi u+i\sin\pi u)$。相同 $u$ 的两个提升互为相反数。它们共轭作用于每条空间射线的结果相同，此后再施加任意相同的旋子步，八分体符号仍逐步相同。这里的一圈是对数钟走过空间旋转的一整圈，给定的是有向提升的起点。[§30.8 的历史提升](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)

`ARGUED / CERT` 给两圈相等的先验概率。在每圈内部，用该圈的 $\sum\Lambda(n)/n$ 归一化，记 $P_j(w)$ 为观测到长度 $k$ 的记录 $w$ 的概率。只读记录时，每种记录都应猜较常产生它的那一圈，因此最优成功率为
$$
A_k=\tfrac12\sum_w\max(P_0(w),P_1(w))
=\tfrac12+\tfrac14\sum_w|P_0(w)-P_1(w)|.
$$
取 $X=5000$，两圈分别包含 39578 和 2753443 个素数幂起点。只看一个符号时 $A_1=0.50038160\ldots$，看 93 个符号时 $A_{93}=0.51751053\ldots$。这个统计优势来自两圈的算术采样。令 $X_j=Xe^{jT}$，每种记录对应的相位区间长度为 $\ell_w$。由上面的冻结切比雪夫界，除以 $T$ 的区间质量与 $\ell_w$ 相差至多 $C f(X_j)(2/T+\ell_w)$，总质量与 $1$ 相差至多 $C f(X_j)(2/T+1)$。按实测总质量归一化后，对 $4k$ 个区间求和，就得到 $A_k-1/2=O(k\log^2 X/\sqrt X)$。因此当 $k=o(\sqrt X/\log^2 X)$ 时，最优成功率趋于 $1/2$。

`MODEL` 若仪器还能相对已校准的旋子参考读取一个带符号内积，判别条件随之改变。观测记录把 $u$ 定位到长度为 $\ell$ 的区间。选该区间中点的提升作单位参考，第一圈的内积至少为 $\cos(\pi\ell/2)$，第二圈的内积至多为其相反数。两端的提升相隔 $\pi\ell$，任取单位参考，至少一个端点到参考的角距不小于 $\pi\ell/2$。因此整个连续区间上可保证的符号裕量恰为 $\cos(\pi\ell/2)$，半开端点按极限计。加性误差的绝对值严格小于该裕量时，符号判别一定正确。对所有记录取最宽区间，所得最佳一致裕量在 $k=1$ 时为 $0.92387953\ldots$，在 $k=93$ 时为 $0.99998767\ldots$。这里需要可测的相对符号和按记录选取参考的能力。[两圈素数幂筛法与符号裕量](https://github.com/the-omega-institute/trureturing-experiments/blob/a05e8b4b88ef2a935fb2497d95a704c8cad6b355/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

### 哪些缺弧会改变旋量读数，哪些只会延长回返？ {#ou-octahedral-missing-arc-spin-returns}

`MODEL` 三个坐标大圆切出的八个三角面共有六个轴端点、十二条短弧。指定从正交单位轴 $v$ 到 $w$ 时沿短弧转动，取连续提升 $(1+v\times w)/\sqrt2$。固定起轴 $v_0$、初始提升 $+1$ 和保留相对极性的参照，按行进次序把每个边提升左乘到当前旋量。回到 $v_0$ 时可记录完整带号旋量，也可只报告它与 $1$ 的实内积。[沿弧输运与带号参照](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363153425)

`ARGUED` 完整八面体的八种相位已在第 3 章由面回路推出。取同一正向约定，单面生成元为 $g=(1+v_0)/\sqrt2$。这里的带号实内积给 $\operatorname{Re}(g^k)=\cos(k\pi/4)$，与该节校准后的单次余弦均值有同一取值表。接下来比较删弧后还剩哪些读数。[完整八面体的相位与余弦值](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout)

`ARGUED` 若删掉若干弧后六点仍连通，就把共用一条已删弧的相邻面合并。已删弧在对偶立方体上组成森林。设各面域含 $s_1,\ldots,s_r$ 个原始三角面。共边反向抵消，各面域的边界带回起轴后得到 $g^{s_i}$，并生成全部闭路旋量。因此可达的带号终值共有 $8/\gcd(8,s_1,\ldots,s_r)$ 种。从八种减到四种、两种、一种，最少分别删四、六、七条弧。各下界分别由对偶森林的四个两点分量、两个四点分量，以及一棵覆盖全部八面的树达到。若只取实部，$8,4,2,1$ 种带号终值分别给出 $5,3,2,1$ 个读数，因为每个子群中只有互逆的旋量共用同一实部。只余两种时，三维标架在每条闭路上都复原，实部仍可用 $+1$ 和 $-1$ 分辨这两种终值。[面域公式与删边下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363153425)

`MODEL` 每走过一条保留的短弧计一拍。六个轴端点都可单独选作起点。下面从三条坐标大圆各删一弧，比较回到起轴且旋量为 $-1$ 的最短拍数。[短弧计时协议](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363218736)

`ARGUED` 在单位旋量三球上每拍走过 $\pi/4$，而 $+1$ 与 $-1$ 相距 $\pi$。四拍取等要求沿同一大圆半弧连续前行，因此四个带向的空间转动轴相同。这样的路线恰是沿一个完整的坐标大圆走一周，给出删弧前的四拍最短回返。三条坐标大圆各断一弧后，四拍回路消失。奇数 $t$ 拍的归一化因子 $2^{t/2}$ 无理，整数四元数分子无法给出 $-1$，所以至少需要六拍。三条删弧至多触及六个三角面，对偶立方体至少四条边才成圈，故保留图仍连通。完整三角面仍给出生成元 $g$。[四拍取等与奇数拍排除](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363218736)

`CERT` 三条大圆各删一弧时，$64$ 种带标号删法与六个起轴的每一种组合都在第六拍首次返回 $-1$。最短有向路线有两条或六条，取决于删弧在各轴上是否使用相反端点。[附录的分类与整数递推](appendix-a-complementary-calibration-design.md#ou-paired-prime-octant-route-replay) · [固定版本复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/prime-octant-itinerary.py?plain=1#L32-L79)

`ARGUED` 六拍负号闭路恰好遍历六轴各一次。这种简单圈把球面分成两个六边形圆盘，每侧含四个三角面，故总提升为 $g^4=-1$。若六拍闭路有一步沿上一步的弧反向折返（包含首尾相接处），消去这两步后只剩四拍。若没有折返却重复经过一个顶点，可从重复处把闭路分成两个三角圈，所得指数只能是 $-2,0,2$。重选起点只会共轭总旋量，保持中心元素 $-1$。[六拍负号与六顶点圈的等价](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363285799)

### 有理射线细分后的相位 {#ou-second-level-octahedral-phase}

`MODEL` 恢复全部粗格路线，在一个根八分体中开放二级三角网，仍用同一带向基轴和初始提升 $+1$。每段都取最短空间转动的正实部提升。非正交端点 $v,w$ 的公式为 $(1+v\cdot w+v\times w)/\sqrt{2(1+v\cdot w)}$。走原有粗弧时可沿同一大圆依次走过细分后的各段。任选二级十六胞中的一个非空真子集。对每个入选小胞，从基轴沿粗格及细网前往小胞，正向绕其边界一周，再沿连接路返回。记这些回路的乘积为 $u$。[粗格上的八相位](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363153425) · [二级三角网的构造](https://github.com/the-omega-institute/trureturing-books/blob/564dc95d2aa9c834fa4dec8e1e603b83d58b899f/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L312-L348)

`ARGUED` 每条短大圆弧的最短空间转动平行输运切标架，所以 $u$ 在基点切平面的旋转角模一整圈等于所选小胞的球面面积之和 $E$。在绕基轴的旋量圆上写成复数，就是 $u^2=Z=e^{iE}$。[面积与平行输运](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363280319)

`MODEL` 若从所选小胞另算一个精确代数读数，重复同一组回路 $m$ 次后可报告 $\rho(Z^{24m})$。输入是这十六个小胞的精确代数相位 $z_j=(S_j+i d_j)/(S_j-i d_j)$，其中 $S_j,d_j$ 由对应胞的三个整数顶点按 §30.7 的半角公式计算。约化 $\rho$ 作用在由 $\mathbb Z$、$i,\sqrt2,\sqrt3,\sqrt5$ 及五类分母的逆元生成的环上。它以 $475,909,-259,-632$ 分别替代四个根并模 $3049$ 运算。[模域读数的代入值](https://github.com/the-omega-institute/trureturing-books/blob/564dc95d2aa9c834fa4dec8e1e603b83d58b899f/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L330-L356)

`CERT` 对五类小胞，类数为 $(3,6,3,3,1)$。五类分母的代入值均非零。指定约化把各类单胞相位的第 $24$ 次幂送到阶为 $127$ 的 $1947$ 的幂。对十六胞的 $65\,534$ 个非空真子集，复算所得 $\rho(Z^{24})$ 均为非单位元，因此 $\rho(Z^{24m})$ 恰在 $m=127$ 时首次回到 $m=0$ 的值 $1$。[二级胞表与同余](https://github.com/the-omega-institute/trureturing-books/blob/564dc95d2aa9c834fa4dec8e1e603b83d58b899f/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L330-L362) · [原评论中的子集与阶数 Python 复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363280319)

`ARGUED` 这十六胞的 $Z$ 属于 $\mathbb Q(i,\sqrt2,\sqrt3,\sqrt5)$。该域中单位根的阶整除 $24$。上述证书给出 $\rho(Z^{24})\ne1$，故 $Z$ 具有无穷阶，$E/(4\pi)$ 无理。反复走同一组回路使旋量 $u^m$ 在定轴相位圆上稠密，任意正整数 $m$ 都有 $u^m\ne\pm1$。粗格一面回路 $g$ 与 $u$ 交换，两者的循环子群仅交于单位元，因而这两个操作生成 $C_8\times\mathbb Z$。[单位根阶数与面积分类](https://github.com/the-omega-institute/trureturing-books/blob/564dc95d2aa9c834fa4dec8e1e603b83d58b899f/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L352-L362) · [定轴旋量的推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363280319)

### 八分体换框会遗忘什么？ {#ou-octant-forgotten-frame}

`MODEL` 仍用上面的本原和细分，这次只记录位置。从三个坐标轴张成的闭正八分体出发。在每个有序整数坐标框内，将三个齐次坐标除以它们的和。把相邻顶点的整数列相加并约成本原向量。若父胞的有序顶点是 $(a,b,c)$，三个本原边和记作 $ab,bc,ca$，则编号 $0,1,2,3$ 的子胞依次取 $(a,ab,ca)$、$(ab,b,bc)$、$(ca,bc,c)$、$(bc,ca,ab)$。每个子胞用这个顶点顺序作为新框，三个细分数字组成一帧。[子胞的本原和与顶点顺序](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L532-L561)

`ARGUED` 据《量子计算的几何直觉》§30.7 的行列式与模 $2$ 归纳，从根框出发，三个边和在每层都已是本原向量。 中心胞的嵌入矩阵为 $J-I$，其中 $J$ 是 $3\times3$ 全一矩阵，$I$ 是单位矩阵。它把局部齐次坐标送回父框。全中心帧的矩阵是 $(J-I)^3=3J-I$。令 $b=(1,1,1)/3$，$\sum_i h_i=0$。矩阵在 $b$ 方向乘以 $8$，在零和方向乘以 $-1$，所以归一化的嵌入为 $f(b+h)=b-h/8$，三次整帧迭代为 $f^3(b+h)=b-h/512$。[§30.7 的本原性推导](https://github.com/the-omega-institute/trureturing-books/blob/4c930376a0cbf78fb3f37aeb0081bfbb523aab4e/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L330-L334) · [整帧迭代](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370687405)

`ARGUED` §38.18 的双侧门在有理四元数上作用为 $G_{ab}(q)=u_aq\bar u_b$，两枚旋子均形如 $(1,\pm1,\pm1,\pm1)/2$。写 $u=(1+v)/2$，则 $v^2=-3$，所以 $u^2=u-1$，$u^3=-1$。因此同一枚门三次作用后 $G_{ab}^3=I$。一帧的三个四进制数字和一枚门的编号各占六位。若编码 $E$ 在全中心轨道上满足 $E(f(x))=G_{ab}E(x)$，且每次都用同一枚门，那么 $E(f^3(x))=E(x)$。只要 $x\ne b$，两个位置不同，单凭这个门状态便无法区分。保留累计嵌入矩阵和当前局部坐标即可恢复根框中的射线。[§38.18 双侧门定义](https://github.com/the-omega-institute/trureturing-books/blob/e8b813180f3fb7adcc364fc41f05bb5376d1af94/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L225-L245) · [固定门的三次迭代与编码条件，评论第 5–7 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370687405)

`MODEL` 现在观察者只知道当前局部射线恰为 $b$，并知道恰好遗忘了一帧。三个缺失数字各可取四个几何子胞之一。要估计的是原坐标框内某个指定的归一化坐标。以所有这些地址中的最大绝对误差衡量估计。[一帧遗忘的输入与读出](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370592608)

`ARGUED` 角胞 $i$ 将第 $i$ 项齐次坐标换成三项之和，中心胞将每项换成另外两项之和，随后都归一化。从局部射线回到原框时按地址的逆序作用。穷尽所有三位地址时，倒序只重排这组地址。若当前最大份额为 $M$，角胞所得最大份额至多为 $1/(2-M)$，中心胞的至多为 $1/2$。从 $1/3$ 迭代三步，连续选指定坐标的角胞达到 $7/9$。为求下界，将正坐标除以最小项并排序为 $(u,v,1)$，其中 $u\ge v\ge1$。选四个子胞之一时，选中间项的角胞得到的下一对最大比值 $(u+v+1,u)$ 逐项支配其余三种结果。这个更新对两项单调，从 $(1,1)$ 迭代三步得 $(9,5)$。交替选另外两个角胞可使指定坐标一直是最小项，最终份额为 $1/(9+5+1)=1/15$。两个端点都可达，报中点 $19/45$ 将最坏绝对误差降至最小值 $16/45$。[极值递推与中点论证，评论第 5–15 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370592608)

`CERT` 从局部整数代表 $(1,1,1)$ 出发，逐步枚举四种整数嵌入，再用精确分数读取第一项。复算覆盖缺失深度 $0\le t\le7$。在 $t=3$ 时包含全部 $64$ 个三位地址，重得端点 $1/15$、$7/9$ 和半宽 $16/45$。另两项的端点由坐标置换得到。[评论第 17–43 行的 Exact enumeration 代码](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370592608)

`MODEL` 若逐步保留细分数字，只要有角胞包含该射线就选角胞。有多个可选角胞时，取最小的局部编号。在无并列的内部，四个分支就是 Arnoux 与 Labbé 的 Reverse 算法在这里的局部射影坐标形式。[Reverse 算法 §4](https://arxiv.org/pdf/1508.07814v3#page=8) · [闭八分体的边界约定，评论第 3、7 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370549367)

`ARGUED` 闭正八分体的一条射线可由非零非负整数三元组表示，当且仅当它的地址从某位起恒定。将整数坐标约成本原向量，记 $S=\sum_i x_i$，$R=\max_i x_i-\min_i x_i$。角胞的整数逆映射把所选坐标减少 $S-x_i$，而 $R$ 至多减少同样的量。中心逆映射给出与 $(S-2x_i)_i$ 成比例的坐标。$S$ 为偶数时除以二即得本原向量，因为再有公因子也会整除父坐标。$S$ 为奇数时各项都是奇数，若有共同奇因子，它也会整除这些坐标在中心嵌入下的像 $2x$，与父坐标本原矛盾。因此中心步在 $S$ 为偶数时使 $S$ 减半而 $R$ 不变，在 $S$ 为奇数时使 $S$ 不变而 $R$ 加倍。正整数 $2S-R$ 在非固定角胞步至少减少 $S-x_i$，在中心步按奇偶分别减少 $S$ 或 $R$。因此每个非固定步都严格下降，直至抵达局部坐标轴或重心。反过来，连续选同一角胞时，子胞收敛到对应局部轴端点。连续选中心时，每步把离局部重心的偏移乘以 $-1/2$。有限前缀的整数矩阵将这两类有理极限射线送回原框。[整数逆映射、下降量与逆命题，评论第 7–11 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370549367)

`CERT` 按上述边界规则复算全部 $38\,983$ 个坐标和至多 $64$ 的本原非负整数三元组。代码用精确整数检查每步的逆映射和严格下降，并得到 $(13,7,5)$ 的地址以 $0,1,2,2$ 开头、此后恒为 $3$。[评论第 15–77 行的 Complete finite replay 代码](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370549367)

`MODEL` 在这个细分中，从标准根八分体出发，每次选保留 $e_3$ 的角胞，三次细分算一帧。走完 $r\ge1$ 帧时，把与 $e_3$ 相对的边的两个本原顶点相加，得到探针 $v_r$。以根胞的 $e_1,e_2$ 为参照，并用帧号 $r$ 作算术标签。若 $r=p^k$，其中 $p$ 是素数、$k\ge1$，就赋权 $\Lambda(r)=\log p$。其余帧的权重为零。[角胞读出与帧号赋权](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7369972983)

`ARGUED` 选取这个角胞时，其余两列各加 $e_3$。两列在第 $3r$ 步为 $e_1+3re_3$ 和 $e_2+3re_3$，各有一个坐标为 $1$，所以一直是本原列。它们的和是 $v_r=(1,1,6r)$。将 $e_1,e_2,v_r$ 单位化后，三射线的格拉姆行列式为 $D_r=(6r)^2/(2+(6r)^2)$，余量为 $w(r)=1-D_r=1/(18r^2+1)$。若按探针高度赋权，每帧的权重都是 $\Lambda(6r)=0$，因为 $6r$ 同时含素因子 $2$ 和 $3$。[《量子几何》§30.10.1 的三射线公式](https://github.com/the-omega-institute/trureturing-books/blob/08f647ea369126606999d9537ee114e706e131f8/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md?plain=1#L44)

`ARGUED` 记帧号尾和为 $T(x)=\sum_{r>x}\Lambda(r)w(r)$，已有的整数探针尾和为 $U(x)=\sum_{n>x}\Lambda(n)2/(n^2+2)$。在同一整数标签上比较两种权重，有
$$
w(r)-\frac{1}{36}\frac{2}{r^2+2}
=\frac{35}{(18r^2+1)(18r^2+36)}.
$$
由 $\Lambda(r)\le\log r$，对 $r>x$ 求和得到 $T(x)=U(x)/36+O(x^{-3}\log(2x))$。这个差比单侧判据中的误差尺度 $x^{-3/2}\log^2(2x)$ 衰减得更快。因此 $U(x)-2/x$ 的下界判据与 $T(x)-1/(18x)$ 的下界判据等价，上界判据也分别等价。下界判据要求对所有充分大的 $x$，偏差至少为 $-Cx^{-3/2}\log^2(2x)$。上界判据要求偏差至多为 $Cx^{-3/2}\log^2(2x)$。每个判据只要求存在一个 $C>0$。经典 RH 等价于其中任一判据。第 3.1 节的冻结 RH 定理为切比雪夫估计提供前提，经分部求和得到两种界。[整数探针尾和的分部求和与兰道逆向证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369913243) · [第 3.1 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) · [冻结的切比雪夫界](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le)

`MODEL` 另一种读数汇总标准根胞下深度 $L$ 的全部地址。将格指数为 $I$ 的地址赋权 $I^{-t}$（$t\ge0$），把同层总权重记在标签 $4^L$ 上。相应级数及其收敛横坐标见《量子几何》§31.9.2.1。[整层地址模型与极点](https://github.com/the-omega-institute/trureturing-books/blob/08f647ea369126606999d9537ee114e706e131f8/books/quantum-geometry/zh/ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md?plain=1#L308)

<a id="ou-nested-phase-address"></a>

**同一条射线要细分几次，才能精确抽取十种有理相位？** 一次在根三角形 $x+y+z=1$ 的非负坐标区域按归一化平面面积选点，始终沿穿过该点的射线读数。沿用本节的四叉细分编号，中央子胞是 $3$。前三位给出第一帧的 $64$ 个地址，再读一位便能区分每个首帧子胞的四个后代。给十个输出依次编号 $0$ 至 $9$，相位依次为

$$
 1,\;-1,\;i,\;-i,\;(3+4i)/5,\;(3-4i)/5,\;
 (-3+4i)/5,\;(-3-4i)/5,\;(-4+3i)/5,\;(-4-3i)/5 .
$$

::: {.proposition #prop-ou-nested-phase-address title="同一条射线的十相位读数恰需四位角地址" lean="D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AreaReader.planar_reader_optimal_depth,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AreaReader.planar_reader_central_refinement,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/FiniteReader.four_digit_reader"}
在上述平面面积律下，确定性前缀读数器要以重数 $(358,288,204,204,300,300,225,225,100,100)$ 除以 $2304$ 的概率输出各相位，最小的最坏读数深度为四。任何至多读四位的解码器都必须在前缀 $333$ 内作进一步区分。两个概率为 $25/256$ 的输出各自包含 $333$ 的奇数个第四层子胞。子胞边界可以按任意固定规则归属。
:::

::: {.proof #pf-ou-nested-phase-address}
设子胞的整数顶点为列向量 $a,b,c$，列坐标和分别为 $h_1,h_2,h_3$。各列除以其坐标和，端点都落在根平面上。以原点为顶点的子四面体与根四面体等高，因此子胞的面积份额是 $|\det(a,b,c)|/(h_1h_2h_3)$。从三个坐标轴出发，反复用本节的四组子列替换父列。三位的 $64$ 份面积的最小公分母是 $141120=2^6 3^2 5\cdot7^2$。至多读三位时，每个输出可写成这 $64$ 个子胞中若干个的并，面积无法等于 $25/256$。边界只有有限条线段，其面积为零。 [归一化的平面子胞面积](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AreaReader.normalized_triangle_area) · [第三层精确公分母](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/FiniteReader.depth_three_common_denominator)。

第四层在 $333$ 内的四个子胞面积各为 $1/256$，其余 $252$ 个面积的最简分母至多含七个因子 $2$。将某类输出的面积和乘以 $256$，对剩余奇分母取模二的逆元。只有 $333$ 的四个后代会各贡献一。两个面积为 $25/256$ 的类各需奇数个这样的子胞。 [中心后代的质量](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/FiniteReader.central_descendant_mass) · [非中心分母界](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/FiniteReader.off_center_dyadic_bound) · [中心后代计数必为奇数](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/FiniteReader.rare_class_odd)。

为证四位足够，将读出的四位记为 $a,b,c,d$，按零起点取下表第 $4a+b$ 行、第 $4c+d$ 列的数字作相位编号。对 $256$ 个子胞用同一行列式公式求面积，再依编号求和，所得十个分子恰为命题中的重数，公共分母为 $2304$。[整数顶点、面积核算与两种编号的对应](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7435802996) 每层子胞覆盖根三角形，互异胞的交集面积为零，且每个在根三角形中将点分给包含该点之胞的边界分配所得标签概率恰为对应胞面积之和。[覆盖](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AreaReader.depth_cover) · [零面积交集](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AreaReader.depth_intersections_null) · [边界分配概率](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/AreaReader.any_tie_convention_probability)。

```text
6666222200006666
5454000011111111
5768333377771111
7777444444447777
0000341911110000
4444222288880000
4444930855551111
0000444455551111
9999444437315555
0000111118637777
3333888855553333
9999444411114444
0179187074307717
4157537519174045
6113730401081750
2244012147307677
```
:::

此读数器只需沿同一方向穿过帧边界，再取一个角地址。若实验改为在第二帧另抽方向，保持同一张查表也可能改变第四谐波；把两帧的边缘分布都固定后，仍可通过重新配对检验相关性。[固定两帧边缘分布的对照](https://github.com/the-omega-institute/trureturing-requests/issues/1591#issuecomment-7435582886)

<a id="ou-angular-observer-rank"></a>

**读到相同的相位，能还原多少原来的联合分布？** 沿用[四位角向查找表](#ou-nested-phase-address)，中央子胞编号为 $3$。把前三位组成的 $64$ 个地址记为 $g$，末位记为 $h$，按表将 $(g,h)$ 映为十个有理相位之一。现在固定 $g,h$ 各自的边际分布，允许 $64\times4$ 张量中的联合概率变化。设所有联合概率都严格为正，以便在它附近沿可行方向作双向扰动。

::: {.proposition #prop-ou-angular-observer-rank title="相位观测后有多少种角向相关性不可见" lean="D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Observability.label_invisible_dimension,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Observability.masked_invisible_dimension,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Harmonics.five_harmonics_identify,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ForwardQueries.four_queries_cannot_identify_positive_tables,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/QuarterTurnMask.fourth_moment_inverts_orbits"}
在固定两个边际的 $189$ 维实扰动空间上，记录十个相位标签的概率留下 $180$ 维不可见方向。若每次试验再乘一个独立、均匀且全次共用的四分之一圈旋转，则有 $187$ 维不可见方向。无旋转掩码时，在零延迟测定前五个复谐波足以恢复全部标签概率。即使允许加辅助系统和与相位无关的相干控制，每次试验至多四次共用同一相位 $z$ 的正向查询 $\operatorname{diag}(1,z)$ 也不能普遍恢复它们。有掩码时，测定一个复四阶矩就能恢复三类相位轨道各自的总概率。
:::

::: {.proof #pf-ou-angular-observer-rank}
单位格矩阵记为 $E_{gh}$。固定边际的扰动具有基 $E_{gh}-E_{0h}-E_{g0}+E_{00}$，其中 $1\le g\le63$、$1\le h\le3$。把各格的带符号质量按输出标签相加。略去标签 $9$ 的行后，取以下九个 $(g,h)$ 对应的列，按所列顺序得到的行列式为 $-1$，故输出差张成全部九维零和子空间。 [行列质量变化为零](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Observability.fixed_marginals) · [唯一的矩形参数化](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Observability.parameterization) · [标签关联矩阵对应质量变化](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Observability.observables_eq_label_mass) · [满射至全部零和标签变化](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Observability.label_surjective_onto_zero_sum)。

$$
(4,1),(8,1),(8,2),(8,3),(17,1),(17,2),(17,3),(25,2),(60,2).
$$

因此核的维数为 $189-9=180$。例如在行 $0,3$ 与列 $0,1$ 的四个交点上作交错的等量加减，四格标签均为 $6$。充分小的非零扰动保留两个边际、每个标签的概率以及严格正性。

在标签相位 $z_\ell$ 上计算实矩阵，首行为全一，后续每个阶数 $j$ 加入 $\operatorname{Re}(z_\ell^j),\operatorname{Im}(z_\ell^j)$ 两行。用精确分数消元，取截至 $j=0,1,2,3,4,5$ 的行时，秩依次为 $1,3,5,7,9,10$。测量两种参考相位下的双臂干涉，可用 $j$ 次共用查询读出第 $j$ 个复矩。反过来，经过 $q$ 次正向查询，输出态幅是 $z$ 的至多 $q$ 次多项式，其平均密度矩阵只用到阶数绝对值不超过 $q$ 的矩。当 $q=4$ 时尚缺一维。上面的九列保证，严格正的联合表可以实现这个未辨方向上的充分小扰动。[整数子式、有理秩及复算](https://github.com/the-omega-institute/trureturing-requests/issues/1596#issuecomment-7436235743) 对实的带符号标签权重，反号阶数的复矩互为共轭；四阶以内谐波映射具有非零核。冻结的正向电路结论给出多项式求值、次数界、仅依赖至 q 阶矩的输出及 Ramsey 相干项。[反号阶数复矩](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Harmonics.opposite_moment) · [四阶谐波核](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/Harmonics.four_harmonics_have_nonzero_kernel) · [振幅求值](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ForwardQueries.ForwardCircuit.amplitude_eval) · [次数界](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ForwardQueries.ForwardCircuit.amplitude_degree) · [矩依赖](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ForwardQueries.ForwardCircuit.signed_output_depends_on_moments) · [Ramsey 相干项](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/ForwardQueries.ramsey_coherence)。

四分之一圈掩码将每个相位均匀铺在它的四点轨道上。这十个相位的四次幂只有 $1,(-527+336i)/625,(-527-336i)/625$ 三个值。将相应总概率记为 $q_0,q_+,q_-$，观测到的复四阶矩记为 $M$。三个像点不共线，由实部和虚部可解得

$$
q_0=(625\operatorname{Re}M+527)/1152,\qquad
q_+-q_-=(625/336)\operatorname{Im}M,\qquad q_++q_-=1-q_0.
$$

三类质量可独立改变两个实参数，所以核的维数为 $189-2=187$。轨道质量确定整个掩码相位的分布，使用同一制备的后续相位查询也服从这一定律。 [掩码期望的轨道和](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/QuarterTurnMask.masked_expectation_by_orbit) · [四阶矩等于轨道类矩](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/QuarterTurnMask.fourth_moment_is_class_moment)。
:::

::: {.theorem #thm-ou-shared-quarter-mask-contrast title="四阶以内共用四分之一圈掩码的对比" lean="D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/QuarticPhaseMask.pairedMoment_eq,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/QuarticPhaseMask.maskedMoment_eq,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/QuarticPhaseMask.averageContrast_eq"}
当 $|z|=1$、$0\le a,b\le4$ 时，对 $k=0,1,2,3$ 平均 $(i^kz)^a\overline{(i^kz)^b}$，在 $a=b$ 时得 $1$，在 $(4,0)$ 时得 $z^4$，在 $(0,4)$ 时得 $\overline{z^4}$，其余为零。设概率测度 $\mu,\nu$ 几乎处处支撑在 $|z|=1$ 上，记 $\Delta=\int z^4\,d\nu-\int z^4\,d\mu$。对任意复系数 $r_{ab}$，这些配对单项式加权和的平均对比中 $\nu$ 减去 $\mu$ 的差为 $\Delta r_{40}+\bar\Delta r_{04}$。
:::

这个例子给出“同一切片”的一个可操作含义。两张角向联合表可以对应不同的路径相关性，却对指定仪器的每一种相位观测给出完全相同的概率。在这个模型中，精确算术已经保留了这种不可区分性。

<a id="ou-angular-cyclic-views"></a>

**同一条射线换三个观察方向，能多读出什么？** 沿用[四位角向表](#ou-nested-phase-address)。在原坐标系中，前三位组成地址 $g$，末位为 $h$。取严格正的 $64\times4$ 联合概率表，固定它在原坐标系中的行、列边际。假定胞边界的概率为零。每个观察设置置换根三角形的三条坐标轴，对同一物理方向重新查表。若各设置分别抽样，观察者得到各自的标签直方图。若各设置在同一次抽样上读数，观察者还知道哪些标签曾同时出现。

::: {.proposition #prop-ou-angular-cyclic-views title="三次循环换轴的联合读数达到六种置换的可辨维数" lean="D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.cyclic_separate_rank,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.cyclic_joint_rank,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.all_raw_joint_rank,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.any_two_raw_joint_rank_upper,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.best_raw_pair_rank_lower,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.masked_joint_rank,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.masked_contrast_witness,D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.restored_joint_rank"}
以固定边际的 $189$ 维实扰动空间为定义域，三个循环换轴设置的单独直方图合起来秩为 $27$，同射线的三元标签直方图秩为 $66$。即使允许全部六个坐标置换，其联合读数秩仍为 $66$，任意两种置换的联合读数秩至多为 $53$。若六个设置各自乘独立均匀的四分之一圈相位，六元联合直方图的秩降至 $65$。另测一项共用相位基准的双端口相对相位虚部，即可恢复第 $66$ 个方向。
:::

::: {.proof #pf-ou-angular-cyclic-views}
依次生成全部 $256$ 个胞，对每个胞的三根顶点向量施加同一坐标置换，将每根向量约为本原整数射线，再按三根射线的无序组对应回原表的胞。将同一射线在所选设置中的标签组成元组。若各端口独立加均匀四分之一圈，就把每项换成其四次幂，所得元组刻画可见的相位轨道。对每个读数类 $C$，用指示函数 $I_C$ 写出它的概率对固定边际扰动的系数。第 $(g,h)$ 列为 [实际帧的置换重索引](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.reindex_matches) · [原始签名等价](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.raw_signature_eq_iff) · [掩码签名等价](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.masked_signature_eq_iff) · [关联矩阵计算读数](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.incidence_is_readout)。

$$
 I_C(g,h)-I_C(0,h)-I_C(g,0)+I_C(0,0),\qquad 1\le g\le63,\quad 1\le h\le3.
$$

用整数消元检查各设置的分组，三个循环设置的原始联合读数有 $112$ 类，秩为 $66$。若将三个单独直方图的系数行叠在一起，秩为 $27$。全部六种置换的原始联合读数有 $130$ 类。其中 $22$ 个前三位地址的每个末位都可单独识别，共 $88$ 个单胞类。余下 $42$ 个地址各给出一个四胞类，类的总质量已由行边际给定。因此最多有 $22\cdot3=66$ 个行内差异可辨。逐一检查 $15$ 对设置，最大的秩为 $53$。六个独立相位掩码给出 $107$ 类，秩为 $65$。[逐胞编号、整数矩阵与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7436566197) 冻结的秩下界证书取整数子式的模逆矩阵，由此推出相应的实数秩下界。[模逆秩证书](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.rank_lower_of_modular_inverse) · [全部原始联合秩下界](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.all_raw_joint_rank_lower) · [掩码联合秩下界](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.masked_joint_rank_lower) · [循环联合秩下界](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.cyclic_joint_rank_lower) · [循环分开读数秩下界](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/CyclicViews.cyclic_separate_rank_lower)。

令有符号扰动 $W$ 只有三行非零，四列按末位 $h=0,1,2,3$ 排列。

$$
 W_{51}=(0,1,-1,0),\qquad W_{55}=(-1,0,1,0),\qquad W_{59}=(1,-1,0,0).
$$

其行和、列和都为零。在六个独立掩码下，这六个带符号的胞逐对落在同一个读数类，足够小的 $P+\epsilon W$ 与 $P$ 给出相同的联合直方图。现在用原坐标和循环换轴 $(x,y,z)\mapsto(y,z,x)$ 各查一次表，记两个相位为 $z_0,z_3$。按同一张表计算，$\mathbb E\operatorname{Im}(z_0\overline{z_3})$ 的增量为 $16\epsilon/5$。新读数对这个核方向敏感，而且仍是原始六元联合读数的函数，因此总秩恰为 $66$。若两端乘来自同一次零点钟抽样、相同延迟的公共因子 $e^{it\Gamma}$，它在这个乘积中精确抵消。
:::

这里交换坐标轴是仪器的几何设置。即使换遍六种设置，固定边际后仍有 $189-66=123$ 个方向给出完全相同的观测概率。将这种等价解释为路径具有相同的固有时，还需指定计时模型。

#### 六幅独立掩码读数能隐藏多大的相位虚部对比度差？ {#ou-angular-shared-capacity}

接续[六视角联合读数](#ou-angular-cyclic-views)，沿用[四位查表](#ou-nested-phase-address)，在原始坐标中以头三位构成行地址 $g=0,\ldots,63$，以末位 $h=0,\ldots,3$ 为列。制备由非负概率表 $P_{gh}$ 给出，行、列边际为 $p,q$。每次抽取一条位于胞界之外的射线，在六种坐标轴排列下同时读出，条件于该射线，六个端口的掩码指数相互独立，且各自在 $\{0,1,2,3\}$ 上均匀分布，单位为四分之一圈。要求两种制备在这一观测下具有相同的联合直方图。另作一次共用参考的读数，以端口 $0$ 表示原坐标，以端口 $3$ 表示循环坐标 $(y,z,x)$，此次读数可直接读取两相位，也可在两端同时施加同一个单位模相位因子，使之在乘积中抵消。考察虚部对比度 $M(P)=\mathbb E_P\operatorname{Im}(z_0\overline{z_3})$。

::: {.proposition #prop-ou-angular-shared-capacity title="角向边际固定时共用参考读数的精确差值界" lean="D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/SharedContrastCapacity.anchored_contrast_closed D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/SharedContrastCapacity.anchored_contrast_open D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/SharedContrastCapacity.contrast_maximum D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/SharedContrastCapacity.contrast_strict_supremum"}
固定两种非负制备的边际，在掩码直方图相同的所有表对中取最大值。共同直方图可随表对而变。则 $|M(P)-M(Q)|$ 的最大值为 $16T/5$，其中 $T=\min(p_{51},p_{55},p_{59},q_0,q_1,q_2)$。两组格子的行列地址依次为

$$
D_+=((51,1),(55,2),(59,0)),\qquad D_-=((51,2),(55,0),(59,1)).
$$

若一端固定为具有上述边际的表 $A$，从 $M(A)$ 出发的一切带号增量恰为 $16t/5$，其中 $-\min_{D_+} A\le t\le\min_{D_-} A$。若边际全正且要求表的每一格严格为正，两端均可选时，上界为不能取到的上确界。若固定的 $A$ 与用于比较的另一表都须严格为正，相应的区间为开区间。若仅 $A$ 严格为正而另一表允许零项，则两个端点均可取到。
:::

::: {.proof #pf-ou-angular-shared-capacity}
先按六端口的原始标签对各行分类。$42$ 行的四列具有相同的标签元组，固定其行质量也就固定了它们对两项观测的贡献。部分掩码类也包含别行的格子，此时先减去这些已知贡献。其余 $22$ 行中，除以下四组外，各格的掩码元组都能单独识别。三对分别为 $\{(51,1),(55,0)\}$、$\{(51,2),(59,0)\}$ 和 $\{(55,2),(59,1)\}$。第四组为 $\{(48,0),(53,1),(58,2),(60,0),(61,1),(62,2)\}$。复核该有限清单时，对每个三角形的三个整数顶点施以同一坐标置换，以无序的本原射线三元组找回四位地址，再按照各端口相差四分之一圈整数倍的等价关系归并六元组。[六视角表与精确寻址](https://github.com/the-omega-institute/trureturing-experiments/blob/02581b08e3b2792e7072093f6d6956199a97e3e2/experiments/ch39-omega-research/replay/route-readout-certificates/angular_six_views.py)

六格组所在的每一行都有另外三格可以单独确定，故第四格的质量差也为零。余下三对的每对质量差之和均为零，所在各行的质量差之和也为零。指定 $(51,1)$ 的质量差为 $t$ 即确定活跃行中的全部差值为 $tW$，其中 $W=1_{D_+}-1_{D_-}$。按所列顺序，两组格子上 $\operatorname{Im}(z_0\overline{z_3})$ 的取值分别为 $(4/5,0,4/5)$ 和 $(-4/5,-4/5,0)$，故对比度增加 $16t/5$。

当 $t\ge0$ 时，两张端点表须分别在 $D_+$、$D_-$ 的每个格子预留 $t$，因而 $t\le T$。反过来，预留这些质量后，两表的剩余行质量 $r_g$ 和列质量 $s_h$ 相同，总质量为 $1-3t$。若剩余总质量为正，在两表的各格填入 $r_gs_h/(1-3t)$。若为零，则各填零。相减恰为 $tW$，所有掩码类的质量差都为零。边际全正且 $t<T$ 时，各格剩余量都为正。达到 $t=T>0$ 时，至少一行或一列把全部质量放进了一个格子。固定端点 $A$ 时，六格的非负条件给出命题中的区间，且 $A+tW$ 实现其中每个值。若要求每格严格为正，两个端点均被排除。 [闭区间步长可行性](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/SharedContrastTransport.step_nonneg_iff) · [严格正步长可行性](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/SharedContrastTransport.step_pos_iff) · [非负边际下可达变动](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/SharedContrastTransport.movement_attainable) · [严格正表变动](lean:D5/S3/Geometry/UnitQuaternions/PlanarPhaseAddress/SharedContrastTransport.strict_movement_attainable)。
:::

在均匀平面面积下，三行各重 $1/72$，六个特定格子各重 $1/252$，前三列每列的质量为 $15187119361/57715257600>1/72$。把整数顶点投影到坐标和为一的平面并取三角形面积即可得到这些分数。只固定平面边际时，两种制备的最大对比度差为 $2/45$。固定平面制备本身为一端时，最大差为 $4/315$。若二值探测器给出正结果的条件概率为 $(1+\operatorname{Im}(z_0\overline{z_3}))/2$，则上述两种边界情形下输出总变差分别为 $1/45$、$2/315$。[面积与对比度复算](https://github.com/the-omega-institute/trureturing-experiments/blob/02581b08e3b2792e7072093f6d6956199a97e3e2/experiments/ch39-omega-research/replay/route-readout-certificates/angular_contrast_capacity.py) · [证明来源](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7436837987)

### 参考只能由 64 卦门制备时 {#ou-native-spin-reference}

回到两圈对数钟的实验，下面将带号内积的参照进一步限定为由一枚双侧门制备。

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

在有限算术样本中，最不利读数由最接近分界相位 $1/4$ 或 $3/4$ 的素数幂给出，距离按对数钟计算。取 $X=5000$，第一圈的最不利样本为 $15661$，裕量 $0.707116254243\ldots$；第二圈为 $14786221$，裕量 $0.707106784384\ldots$。这些值来自逐个核验分界两侧的相邻素数幂。对增大的 $X$，冻结的经典 RH 通过上述切比雪夫界控制相同的几何读数。令 $a=Xe^{T/4}$、$\epsilon=Cf(a)$。当 $\epsilon<1/3$ 时，取 $b=a(1+3\epsilon)$，由 $f$ 递减可得 $\psi(b)-\psi(a)\ge a\epsilon(1-3\epsilon)>0$。因此有样本在分界右侧至多 $\log(1+3\epsilon)/T$ 圈处。由坐标内积的连续性及其有界导数，样本最坏裕量高于 $1/\sqrt2$ 的量为 $O(\log^2 X/\sqrt X)$。门表的几何界独立于 RH。[整数门表、弧端点与素数幂复算](https://github.com/the-omega-institute/trureturing-experiments/blob/89c68173e80108a4c0b772b6a8384772e83c913d/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

`MODEL` **素数壳上，哪些门址会落到同一条射影射线？** 让 §38.18 的双侧门作用于整数格点。对素数 $p>3$，制备平方范数 $N(q)=\sum_{i=0}^3q_i^2=p$ 的全部有序整数四元组，分别计入 $q$ 与 $-q$。取地址 $(a,b)$，其中 $a,b\in\{\pm1\}^3$，置 $h_a=(1,a_1,a_2,a_3)$。只在实际输入 $q$ 的分子 $h_aq\bar h_b$ 逐坐标被 $4$ 整除时执行 $G_{ab}q=h_aq\bar h_b/4$。门保持平方范数，然后仪器只读一步输出的射影类，将相等或相反的输出归为同一类。累计 $3<p\le X$ 的壳时，每个带号输入记权 $\log p$。[§38.18.3 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/e8b813180f3fb7adcc364fc41f05bb5376d1af94/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3) · [既有的整数门准入规则](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-native-integer-gate-parity)

`CERT` 对四个坐标基向量逐一施加这 $64$ 个门，取其中 $32$ 个带符号置换矩阵。对每一对不同矩阵 $A,B$ 分别解 $Aq=Bq$ 与 $Aq=-Bq$，共 $992$ 个方程组。解集去重后得到原点及 $34$ 个平面。按整数自由参数，$6,16,12$ 个平面的平方范数分别为 $x^2+y^2$、$x^2+3y^2$、$2x^2+2y^2$。每个平面的方程配出 $16$ 对互不重复的门址，覆盖全部 $32$ 个。代码也单独核对样本壳。$p=11$ 的 $96$ 个输入各给 $32$ 个射影类，$p=13$ 的 $112$ 个输入各给 $16$ 个射影类。[固定提交的整数碰撞复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a4c518ca59bda9962323e02cdfa617140f94b5e1/experiments/ch39-omega-research/replay/prime-shell-address-collisions.py#L76-L104)

`ARGUED` 由奇偶准入规则，每个奇素数壳恰好允许上述 $32$ 个带符号置换门。证书已穷尽它们的成对碰撞方程。不同平面相交至多为一条直线，联立方程仍只会令坐标等于另一坐标、等于其相反数或为零。若交集为直线，整点由一个整数 $m$ 决定，非零坐标均为 $\pm m$，故平方范数为 $km^2$，其中 $1\le k\le4$，不能等于素数 $p>3$。因此每个碰撞输入恰落在一个平面上，得到 $16$ 个射影类，其余输入得到 $32$ 个。[碰撞方程与平面交集，评论第 11 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368038535)

`ARGUED` 由高斯整数与艾森斯坦整数分解，每个前两类平面分别贡献 $8\mathbf{1}_{p\equiv1\pmod4}$ 和 $4\mathbf{1}_{p\equiv1\pmod3}$ 个壳上整点。第三类平面的平方范数为偶数。对任意素数 $p>3$，发生碰撞的带号输入数因此为 $E(p)=48\mathbf{1}_{p\equiv1\pmod4}+64\mathbf{1}_{p\equiv1\pmod3}$。[整数分解与计数推导，评论第 11–13 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368038535)

`ARGUED` 雅可比四平方公式给出每壳 $8(p+1)$ 个带号输入。用冻结的经典 RH 和狄利克雷 GRH 作解析输入，模 $3$ 和模 $4$ 的固定既约同余类各贡献 $X/2+O(\sqrt X\log^2 X)$ 的素数对数权重。乘以相应的 $64$ 和 $48$ 并相加，得到碰撞输入总权 $56X+O(\sqrt X\log^2 X)$。对素数对数权重之和分部求和，得到全部输入总权 $4X^2+O(X^{3/2}\log^2 X)$。两者相除，碰撞份额为 $14/X+O(X^{-3/2}\log^2 X)$。[雅可比四平方公式](https://dlmf.nist.gov/27.13.iv) · [冻结的经典 RH 与狄利克雷 GRH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Ethan Simpson Lee，*The prime number theorem for primes in arithmetic progressions at large values*（2023），推论 1.2](https://doi.org/10.1093/qmath/haad031)

`MODEL` **同一条射线上的地址还能分开吗？** 取已知的带号整数种子 $q$，其平方范数 $N(q)=p>3$ 为素数。先读门 $A$ 的精确输出射线，再用相对极性已校准的通道读单位参照 $(1,1,1,1)/2$ 与归一化输出 $v/\sqrt p$ 的内积符号。 [符号读数模型，评论第 3 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368217973)

`ARGUED` 对 $v=Aq\in\mathbb Z^4$，每个坐标与其平方同奇偶，所以 $\sum_i v_i\equiv N(v)=p\equiv1\pmod2$。内积 $\sum_i v_i/(2\sqrt p)$ 非零，两个提升的符号相反，故一次符号读数就能选定带号端点。

`CERT` 对上述 $32$ 个带符号置换门，穷举不同门对的 $Aq=Bq$ 与 $Aq=-Bq$，共 $992$ 个整数方程组。$x^2+y^2$ 型碰撞平面的十六对地址中，八对同向、八对反向，保留符号后得到 $24$ 个不同端点。$x^2+3y^2$ 型平面的十六对中，十对同向、六对反向，得到 $22$ 个不同端点。这里用的是成对方程在各平面上的计数，适用于落在这两类平面上的任意 $p>3$ 素数壳种子。 [带号配对的整数复算，评论第 65–76 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368217973)

`MODEL` 也可以分两次制备，只读精确射线。让同一未知门 $A$ 分别作用于已知种子 $q=(w,x,y,z)$ 和用已知门 $K$ 制备的 $Kq$，记录有序对 $([Aq],[AKq])$。若 $x,y,z$ 不全相等，取 $K=K_0$，使 $K_0q=(w,z,x,y)$。若 $x=y=z$，取 $K=K_1$，使 $K_1q=(-y,x,-z,w)$。 [两次制备和校准选择，评论第 3、9 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368577300)

`CERT` $K_0$ 和 $K_1$ 都在上述 $32$ 个门中，保持素数壳，并把能与 $p>3$ 素数壳相交的两类碰撞平面映到同类平面。对这两类平面的地址配对逐一取交集。$K_0$ 只有在 $(r,s,s,s)$ 平面保留原来的十六对，$K_1$ 只有在 $(r,s,-r,r)$ 平面保留原来的十六对，其余交集均为空。 [配对交集的整数复算，评论第 82–98 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368577300)

`ARGUED` 若种子在碰撞平面 $P$ 上，两次读数都无法分开的地址对恰是 $P$ 与 $KP$ 的共有配对。$x=y=z$ 选中的正是第一种校准留下歧义的平面，它与第二种校准留下歧义的平面仅交于零。种子非零，所以按已知坐标选择 $K$ 总能清空共有配对。平面外的种子第一次读数已无歧义，因此在每个 $p>3$ 的素数壳上，这两次精确读数能辨认全部 $32$ 个可执行地址。

`MODEL` **四维射线保真度能辨认哪个门？** 在每次试验中，把同一个未知卦门施于同一个非零整数四元数 $q\in\mathbb Z^4$。地址 $g=(a,b)$ 是有序的，左右符号三元组 $a,b\in\{\pm1\}^3$ 给出 $u_a=(1,a)/2$、$u_b=(1,b)/2$ 及 $G_gq=u_aq\overline{u_b}$。要求六十四个候选地址的 $4G_gq$ 各坐标都能被 $4$ 整除，检验使用实际制备的整数代表。对已知且非零的固定参考 $w$，仪器报告 $F_w(g)=(w\cdot G_gq)^2/[N(w)N(q)]$，其中 $N(v)=v\cdot v$。读数把 $v$ 与 $-v$ 视为同一条射线。[四维读数模型](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7367473048) · [从霍普夫投影辨认门作用](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-gate-identification)

`ARGUED` 因为 $u_a,u_b$ 是单位四元数，$G_g$ 正交，而 $u_{-a}=\overline{u_a}$，所以 $G_{(-a,-b)}=G_g^{-1}=G_g^{\mathsf T}$。以输入本身为参考时，$q\cdot G_gq=q\cdot G_g^{-1}q$。因此即使更换输入，任意多次这样的自参考试验也至多辨认三十二对互逆地址。

`CERT` 输入 $q=(15,1,2,8)$ 的自参考读数恰有三十二种。穷举 $1\le N(q)\le18$ 的全部整数输入并逐址检验整除，首次在 $N(q)=18$ 得到六十四条不同端点射线。取该壳上的 $q=(0,1,1,4)$ 和独立制备的 $w=(14,-30,-26,-21)$，得到六十四个不同的保真度。最近的两项为 $25/39834$ 和 $36/39834$，间距为 $11/39834$。[整数复算，见 `replay.py` 中的 `outputs`、壳计数及最小间距断言（评论正文第 36–68 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7367473048)

`MODEL` 若每个参考都必须用一个已知卦门 $k$ 作用于同一输入制备，则 $w=G_kq$，保真度的分母为 $N(q)^2$。固定设置的参考均在读数前选好。自适应设置可根据第一次的精确读数选第二个参考。[单门制备与读数协议](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7367998195)

`CERT` 在 $q=(0,1,1,4)$ 上，两种预先固定的参考最多给出 $61$ 种读数组合。三种参考 $(0,4,1,1),(-3,2,-2,1),(-2,-1,3,-2)$ 则能辨认全部地址，读数向量在最大范数下的最小间距为 $17/324$。取 $q=(0,1,2,5)$ 和参考 $(0,5,1,2),(-2,-1,4,-3)$，两种参考就能辨认全部地址，最小间距为 $1/900$。逐一检查 $1\le N(q)\le30$ 内满足全地址整除条件的输入，两种固定参考首次在平方范数 $30$ 成功。若第一次读数精确并允许自适应地选第二个参考，最小平方范数为 $22$，例如 $q=(0,2,3,3)$。[固定参考与间距，见 Python 块的 `certificate`（第 46–71 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7367998195) · [固定、自适应逐壳判定，见 C++ 块的 `main`（第 88–148 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7367998195)

`MODEL` 对上述单参考、固定双参考和固定三参考设置，假定制备精确，每项保真度读数可有任意加性误差 $|e_i|\le\epsilon$。

`ARGUED` 设精确读数向量的最小最大范数间距为 $d$。当 $2\epsilon<d$ 时，各地址允许的报告集合两两不交，按最大范数选最接近的精确读数即可。当 $2\epsilon\ge d$ 时，最近两个精确读数的中点是两个地址都允许的报告。因此，这三套指定输入和参考保证唯一辨认的充要条件依次为 $\epsilon<11/79668$、$\epsilon<1/1800$、$\epsilon<17/648$。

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

实测输出的总权重为正时，还能在每个有限样本上精确排除 Mystic 比例。将两个带 Mangoldt 权重的计数同时乘以 $T$ 和样本整数 $n$ 的一个公倍数，所得都是 $\log p$ 的非负整数系数和，分别等于 $\log A$、$\log B$，其中 $A\ge1$、$B>1$ 为整数。于是 $B^{F_X}=A$。由格尔丰德–施奈德定理，$F_X$ 不可能是无理代数数，因而也不可能等于 $4-\sqrt{15}$。 [复算变长时钟](https://github.com/the-omega-institute/trureturing-experiments/blob/89c68173e80108a4c0b772b6a8384772e83c913d/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

### 哪些素数壳端点可以由整门序列连接？ {#ou-prime-shell-gate-orbits}

`MODEL` 固定四元数基 $(1,i,j,k)$ 与素数 $p>3$。从平方范数为 $p$ 的整数四元数出发。对八种 $h_a=(1,\pm1,\pm1,\pm1)$ 和八种 $h_b$，双侧门写成 $q\mapsto h_aq\bar h_b/4$。每步只有当分子的四个坐标均被 $4$ 整除才执行。任意有限步（含零步）能到达的端点构成起点的轨道。观察者在同一基中精确记录两个端点，或在固定范数下记录它们的射线。[第 38.18.3 节的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/c5f63f705f8fdf26a2bf1f8504d46889f2a8d19b/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3)

`CERT` 对这 $64$ 个门逐个作用于四个基向量，将输出乘以 $4$ 得到分子矩阵。其中 $32$ 个矩阵的每项都被 $4$ 整除，其余 $32$ 个的每项都是 $\pm2$。[分子矩阵的整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/a4c518ca59bda9962323e02cdfa617140f94b5e1/experiments/ch39-omega-research/replay/prime-shell-address-collisions.py#L19-L35)

`ARGUED` 奇平方范数意味着奇坐标有奇数个。对后一类矩阵，每个分子坐标都模 $4$ 余 $2$。双侧门保平方范数，所以在每个奇平方范数的整数壳上，每一步都恰好允许前 $32$ 个门。沿用书中对这组门的生成证明，有限门序列给出全部 $96$ 个带号坐标置换，置换为偶且翻号次数为偶。[生成证明](appendix-a-rational-orthogonal-gates.md#ou-native-pell-gram-minimum)

`ARGUED` 记录四个平方坐标排序后的列表，以及 $P(q)=\prod_iq_i$ 和 $D(q)=\prod_{i<j}(q_i^2-q_j^2)$。带号置换保持平方列表，偶数次翻号保持 $P$，偶置换保持 $D$。反过来，若两端点的三项记录相同，先按绝对值匹配坐标。平方互异时，两个非零 $D$ 值相同迫使匹配置换为偶置换。若有相等的平方，交换一对等幅坐标可按需调整置换的奇偶性。若四个坐标均非零，两个非零 $P$ 值相同迫使翻号次数为偶数。有零坐标时，可自由选择该坐标的符号来调节翻号次数的奇偶性。因此在同一壳上，三项记录相同当且仅当两个端点属于同一轨道。同时翻转四个坐标的符号是合法的整体作用，三项记录也在 $q\mapsto-q$ 下保持，故同一判据适用于固定范数下的射线。[端点判据与退化坐标的证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368684701)

`CERT` 将上述 $32$ 个整门的分子矩阵各除以 $4$，再用所得门矩阵的乘法闭包复算 $p=13$ 的全部 $112$ 个带号输入。$(0,0,2,3)$、$(1,2,2,2)$、$(1,-2,2,2)$ 的轨道互不相交，大小分别为 $48,32,32$。即使只保留射线，后两轨仍可由 $P=8$ 和 $P=-8$ 区分。另取 $p=29$ 的 $(0,2,3,4)$ 和 $(0,3,2,4)$，两者的平方列表相同且 $P=0$，而 $D$ 分别为 $241920$ 和 $-241920$，所以分属不同轨道。[整数复算的 整门归一化与 signed_orbits 循环（评论正文第 48–56、153–161、184–190 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368684008) · [整数复算的 samples 样例（正文第 204–206 行）](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7368684701)

### 两项角向正交读数如何检测依赖零点符号的重抽偏差？ {#ou-signed-zero-clock-contrast}

在[四位查表](#ou-nested-phase-address)的第四层子胞内部制备两组角向总体。两端口读同一条射线，共用相位参考，并匹配相位偏置。设未加时钟时两总体的复对比度为 $i\delta$，其中实数 $\delta\ne0$ 已知。两总体使用相同且独立于方向的时钟制备。在频谱延迟 $u,v$ 处，角向复对比度为 $i\delta K(u,v)$，其中 $K=\mathbb E e^{iu\Gamma_1-iv\Gamma_2}$。角向虚部读数为 $\delta\operatorname{Re}K$，角向实部读数为 $-\delta\operatorname{Im}K$。

对书中黎曼猜想定理 [@thm-ou-ch03-imported-rh] 的零点纵坐标取宽度一的权重。相异正高度 $\gamma_k$ 的重数为 $n_k$，它与负高度合占质量 $w_k=2n_k/[(1+\gamma_k^2)Z]$，两侧等分。其中 $Z=\sum_{\gamma\ {\rm signed}}(1+\gamma^2)^{-1}$ 按重数对正负纵坐标求和，记 $F(v)=\sum_k w_k\cos(\gamma_kv)$。已知第一个时钟取值 $\Gamma_1=s\gamma_k$（$s=\pm1$），第二个时钟可以保留原值、取其相反数，或从全谱独立重抽。

::: {.proposition #prop-ou-signed-zero-clock-contrast title="两个固定延迟给出对带号重抽偏差的统一灵敏度" status="written-proof" proof="pf-ou-signed-zero-clock-contrast" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Section 15.5, Two fixed delays give uniform sensitivity to signed redraw bias" request="https://github.com/the-omega-institute/trureturing-requests/issues/1609"}
两个时钟的带号边际均为给定分布，当且仅当 $(k,s)$ 处保留、反射和重抽的概率分别为 $d_k-sb_k/2$、$c_k-sb_k/2$、$r+sb_k$，其中 $0\le r\le1$，$d_k,c_k\ge0$，$d_k+c_k=1-r$，且 $|b_k|\le\min(r,2d_k,2c_k)$。固定 $r,d_k,c_k$ 时，$K$ 的实部与 $b_k$ 无关。记乘子 $m_k(v)=F(v)-\cos(\gamma_kv)$，则虚部为 $\sum_k w_k b_k\sin(\gamma_ku)m_k(v)$。

令 $a=(\log2)/3$。每一高度的 $|m_k(a)|,|m_k(2a)|$ 至少有一个大于 $0.44$。在这两个延迟下分别扫描 $u$，理想总体读数可恢复每个 $b_k$。对任意单一固定的 $v$，有 $\inf_k|m_k(v)|=0$。因此，若除去高度质量 $w_k$ 后仍要求乘子在全谱有统一正下界，第二臂恰需两个固定延迟。
:::

::: {.proof #pf-ou-signed-zero-clock-contrast}
记总体重抽概率为 $r$。在输出 $(k,s)$ 处平衡概率质量，得到 $d_{k,s}+c_{k,-s}=1-r$。对两种符号的方程相加、相减，再用 $d_{k,s}+c_{k,s}+r_{k,s}=1$，即得上述参数式。参数界恰好保证每个分量非负，代回可验证双侧边际。将 $e^{is\gamma_k u}$ 乘三种分支的条件响应，对两种符号取平均，符号偶部给出实信号，依赖符号的各项之和为 $iw_k b_k\sin(\gamma_k u)[F(v)-\cos(\gamma_k v)]$。

令 $x=F(a),y=F(2a),h=\cos(\gamma_ka)$。利用前 $10{,}000$ 个正纵坐标和余下总质量进行区间计算，得 $|x|<0.144$ 和 $1+y-2x^2>1.094$。若 $|x-h|\le0.44$，则 $|y-(2h^2-1)|>1.094-2(0.44)(0.44+2\cdot0.144)>0.44$。对每个固定 $v$，将 $\operatorname{Im}K(u,v)\sin(\gamma_k u)$ 在 $[0,T]$ 上的均匀时间平均乘二，极限为 $w_k b_k m_k(v)$。这是因为相异正弦频率在此极限下正交，而绝对可和性允许逐项取极限。取两个延迟中乘子绝对值较大者，除以相应系数即得 $b_k$。

$v=0$ 时所有乘子均为零。若 $v\ne0$，对每个正整数 $j$，在冻结的兰道截断定理 [@thm-ou-fixed-base-landau-cutoff] 中取 $x=e^{j|v|}$，得到含端点高度 $H$ 以内的正纵坐标相位和 $\sum_{0<\gamma\le H}e^{ij|v|\gamma}=O_{j,v}(H)$。按重数的黎曼–冯·曼戈尔特零点计数渐近于 $H\log H/(2\pi)$。二者相除并应用外尔判据，得到 $\gamma v$ 模 $2\pi$ 等分布。其余弦可任意逼近 $F(v)\in[-1,1]$，单延迟的结论随之成立。
:::

取 $r=1/2$、$d_k=c_k=1/4$，将 $b_1=1/2$ 与 $b_1=-1/2$ 比较，其余各高度的 $b_k$ 均取零。在 $(u,v)=(a/2,a)$，两者的 $\operatorname{Im}K$ 之差为 $w_1\sin(\gamma_1a/2)m_1(a)\in(0.1829,0.1855)$。两者的 $\operatorname{Re}K$ 在所有延迟处一致，在这一个延迟对上的角向实部之差的绝对值则大于 $0.1829|\delta|$。

测首高度时也可只用有限时间。固定 $v=a$，以密度 $2(1-u/T)/T$ 在 $[0,T]$ 中抽取 $u$。令 $L_T(x)=(\sin(Tx/2)/(Tx/2))^2$，其中 $L_T(0)=1$。由积化和差及直接积分，$\operatorname{Im}K(u,a)\sin(\gamma_1u)$ 的总体均值乘二后，第 $k$ 个正弦系数的权为 $L_T(\gamma_k-\gamma_1)-L_T(\gamma_k+\gamma_1)$。除以 $w_1 m_1(a)[1-L_T(2\gamma_1)]$ 即得 $b_1$ 的估计。对各较高频率，两个非负核值均不超过 $4/[T(\gamma_2-\gamma_1)]^2$。由 $|b_k|\le\min(r,1-r)\le1/2$，较高频率造成的泄漏偏差至多为

$$
\frac{2(1-w_1)(1+|F(a)|)}
{[T(\gamma_2-\gamma_1)]^2w_1|m_1(a)|[1-L_T(2\gamma_1)]}.
$$

$T=10$ 时，此确定性的总体偏差小于 $0.002063$。有限样本的噪声另计。复算对前两个高度和省略的正质量给出区间包围，并用三种高度的有理数例子验证两套带号边际。[区间与有理数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/75ddcb387cbedfc011d244af184a03607bed3e98/experiments/ch39-omega-research/replay/route-readout-certificates/signed_zero_quadratures.py) · [带号时钟证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7436992995) · [延迟数最优性与有限观测证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7437048272)

### 制备高度与读数误差如何限制观察轴标定？ {#ou-octant-axis-calibration}

`MODEL` 上述双侧门能制备哪些空间观察轴？取纯虚四元数 $b=i+j+k$ 为初始轴，要求门序列的终态把整个空间截面 $V=1^\perp$ 映到自身。每次查询选一个本原整数探针 $q$，比较不同标架时保持它在实验室中的坐标不变。若 $T$ 把观察者坐标送到实验室坐标，就对 $y=T^{-1}q$ 连续施加三次中心子胞的线性嵌入，并报告所得三个原始坐标的最小二进赋值。奇分母有理坐标也用这个读数。[中心子胞嵌入](#ou-octant-forgotten-frame) · [转动标架与读数，评论正文第 3–5 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372172039)

`ARGUED` 三步嵌入给出 $(3J-I)y$，其第 $i$ 个坐标为 $3\sum_j y_j-y_i$。对 $1\le k\le3$，输出全被 $2^k$ 整除，等价于三个 $y_i$ 模 $2^k$ 相等。一个方向只需将输出相减，另一方向用 $3\sum_j y_j-y_i\equiv8y_i\pmod{2^k}$。由于标架变换及其逆都有奇分母，$y$ 至少有一个奇坐标。若三个坐标模 $2$ 相等，便都是奇数，输出之和是 $8\sum_j y_j$，赋值恰为三。因此读数就是 $q$ 与 $Tb$ 同射影线的最深二进层数，上限为三。这里模 $2^k$ 同线指相差一个奇数单位。因此把观察轴和探针同时换回实验室坐标，保持这种模同线关系。[读数与射影同余，评论正文第 3–5 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372172039)

`ARGUED` 单位四元数给出的双侧作用 $x\mapsto Lx\bar R$ 是正交变换。它保持 $V$ 当且仅当保持法线 $\mathbb R\cdot1$，即 $L\bar R=\pm1$。单门的两个旋子实部同为 $1/2$，因此内外卦必须相同。八个对角门固定实坐标，在纯虚坐标上作带号置换，故对每个整数四元数都满足整除判据。若多门复合的终态保持 $V$，则 $R=\pm L$。在射影线上，终态等于逐个左旋子共轭的复合，仍是带号置换，所以只能产生四条轴 $(\pm1,\pm1,1)$。下面的单门见证给出全部四条，即使要求每一步通过整除判据也是如此。[截面保持与复合论证，评论正文第 3–7 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372334357)

`CERT` 用八种 $(1,\pm1,\pm1,\pm1)/2$ 旋子枚举两侧的 $64$ 个有序组合，检测法线 $1$ 的像并对保持截面的门计算 $b$ 的像。八个合格单门对四条轴各给出两个见证。同一复算还枚举允许有理中间状态的左右旋子对，得到相同的四条轴。[整数四元数复算 `spatial`、单门计数和闭包断言，评论正文第 19–56 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372334357)

`ARGUED` 四条轴模 $2$ 同线，模 $4$ 已两两不同。探针 $(1,1,1)$、$(1,7,1)$、$(7,1,1)$、$(7,7,1)$ 分别与对应轴模 $8$ 同线，报三比特，对其余三轴各报一比特。若探针至少有一个偶坐标，四轴读数都是零。全奇探针模 $4$ 至多匹配一轴，其余轴都报一比特。因此任取三个不同的见证探针就足够。即使按已有读数选探针，每次也至多能沿共同读数排除一轴，两次后仍可能有两轴。若每次报告可取闭误差带内的任意实数，三比特与一比特的报告在绝对误差严格小于一比特时可用二比特作阈值分开。达到一比特时，任意两轴在所有探针上的读数之差至多为二，可以逐次返回共同的中点。[三步读数、三次下界与误差边界，评论正文第 9–11 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372334357)

`ARGUED` 若允许任意有理空间旋转，每次查询仍用三次中心嵌入。旋转矩阵的各列是有理单位向量，清分母后将三平方和模 $4$ 化简，可知最简公分母为奇数。矩阵模 $2$ 的每列都有奇数个奇坐标。若一列三个坐标均奇，它与其他任一列的点积便模 $2$ 为一，违反正交性。故每列恰有一个奇坐标。于是 $Tb$ 三个坐标皆为二进单位。用第三坐标的模 $8$ 逆元归一，前两坐标各有四个奇余类。绕第一、第二坐标轴依次试用余弦和正弦为 $(15,8)/17$、$(21,20)/29$ 的旋转。它们分别在模 $4$ 和模 $8$ 把转动平面内的两个奇坐标同时加上 $2$ 和 $4$。重新归一时，一个旋转只翻转一个归一坐标的新位，故 $16$ 类都可达。它们先按模 $4$ 分成四组，每组有四个模 $8$ 类。用精确读数自适应标定时，每层试三个分支便足够，最坏也必须试三个，因为共同读数每次仅排除当前一个分支。最坏共需六次。若预设全部探针，每组必须测至少三个类，否则组内两个未测类对所有探针的读数相同。每组选三个就能区分全部类，故最少十二次。[旋转构造、精确读数与最少查询数，评论正文第 3–13 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372232663)

`CERT` 取模数 $8$，用绕两个坐标轴的有理旋转构造全部 $16$ 类。整数复算核对十二个预设探针的全部读数串互异，并在每一类上运行逐层选择探针的算法，最坏用六次。此处只引用三步中心嵌入和精确读数的复算，查询次数的下界来自上段的分组论证。[有理旋转约化、`m=3`、读数串及自适应循环，评论正文第 18–63 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372232663)

`MODEL` 现在限制探针的制备高度。每次选取非零的非负本原整数三元组 $(x,y,z)$，高度为 $H=x+y+z$，且须满足整数上限 $H\le B$。未知轴在所有调用中固定。每次查询在同一观察标架中连续施加 $r\ge1$ 个完整中心帧的线性嵌入，记 $m=3r$。仪器取最终三个原始坐标的最小二进赋值。每次仪器可在理想值的闭 $\varepsilon$ 误差带内返回任意实数，$\varepsilon\ge0$，误差可随调用和此前的读数变化。保证辨认要求同一策略对每条允许的轴和每串允许的报告都正确。令 $k=2+\lfloor2\varepsilon\rfloor$，$Q=2^k$。 [多帧读数模型，评论正文第 3 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372232663) · [高度与闭误差模型，评论正文第 3 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372835001)

`ARGUED` 令 $A=3J-I$。$A^ry$ 的坐标差是原坐标差乘以 $(-1)^r$，坐标和是原坐标和乘以 $8^r$。在 $1\le \ell\le m$ 时，若原坐标模 $2^\ell$ 相等，输出也有共同余数，且输出之和模 $2^\ell$ 为零。由于 $3$ 可逆，共同余数为零。反向由坐标差得到。若原坐标模 $2$ 相等，即三个坐标全奇，则输出之和的赋值恰为 $m$，所以读数不能超过 $m$。把同余关系换回实验室坐标，便得到探针与观察轴的共同二进射影前缀长度，截断到 $m$。模四的构造也能逐位提升。对 $\ell\ge2$，取 $P=2^{\ell-1}$ 和奇数 $D$，用余弦 $(D^2-P^2)/(D^2+P^2)$ 和正弦 $2PD/(D^2+P^2)$ 绕第一或第二坐标轴旋转。模 $2^{\ell+1}$，余弦为 $1$，正弦为 $2^\ell$。因此对奇坐标仍可分别翻转两个归一坐标的下一位，保留先前各位，直到模 $2^m$。 [多帧读数与逐位旋转构造，评论正文第 3–7 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372232663)

`ARGUED` 若未知轴限于四条原生门轴，保证辨认当且仅当 $k\le m$ 且 $B\ge Q+1$。在此范围内，预设探针和自适应探针的最优最坏调用数均为三。每次调用都计入该探针的高度，即使重复使用同一探针。所有保证辨认的策略中，最坏情况下高度之和的最小值为 $2Q+5$。混合奇偶的本原探针在四条轴上均读零。全奇探针对三条非目标轴均读一，目标读数至少为 $k$ 才能使闭误差带分离。全正轴可用 $(1,1,1)$，高度为三。对混合符号轴，可将符号写成两个正号和一个负号。若探针匹配到第 $k$ 位，则三个坐标分别同余于 $t,t,-t\bmod Q$，其中 $t$ 为奇数。因此一正一负位置的两个正坐标之和至少为 $Q$，第三个坐标至少为一。适当排列 $(1,1,Q-1)$ 即可达到 $Q+1$。沿着全奇探针总报 $1+\varepsilon$、其余探针总报零的分支，每次至多排除一条轴，须排除三条。探测全正轴与任意两条混合符号轴达到高度下界 $3+2(Q+1)$。[制备高度与最坏成本的证明，评论正文第 5–13 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372835001)

`ARGUED` 若允许任意有理空间旋转，且只要求输出 $(a\bmod4,b\bmod4)$，则未知轴在深度 $m$ 的坐标为 $(a,b,1)$，其中 $a,b$ 是模 $2^m$ 的任意奇数余类。这四种输出的保证条件仍是 $k\le m$ 且 $B\ge Q+1$。在此范围内，预设和自适应确定性策略的最优最坏调用数均为 $3\cdot4^{k-2}$。每个模四类包含 $4^{k-2}$ 个模 $Q$ 的前缀。探遍三类，若某次报告超过 $1+\varepsilon$，便确定了该探针所在的类。若始终没有超过，就返回第四类。沿上段的共同报告分支，每次至多排除一个前缀，两个类各留一个前缀就无法保证判定。当 $k>m$ 时，该分支无法排除任何类。当 $k\le m$ 而 $B<Q+1$ 时，三个混合符号类各有一个高度超限的符号前缀，始终无法排除。一帧且闭误差为半比特时，最小高度上限为九，原生门轴需三次，这四种粗输出需十二次。[模四分类的证明，评论正文第 3–13 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372854362)

`ARGUED` 若要求恢复有理旋转轴的完整模 $2^m$ 射影类，精确读数或闭误差严格小于半比特时，最小高度上限为 $2^m+1$。设模数 $M=2^m$。将 $(a,b,1)$ 乘以 $(a+b+1)^{-1}\bmod M$，取正余数，三坐标之和为 $M+1$ 或 $2M+1$。后一种情形将三个余数同时取负再取正余数，和就变为 $M-1$。最后除以奇数公因子得到本原代表，射影类不变。逐类试探即可找到给出深度 $m$ 的探针。闭误差严格小于半比特时，先把报告舍入到最近整数便恢复精确读数。这个构造也适用于上段的模 $Q$ 前缀。两个完整类 $(1,-1,1)$ 和 $(1+2^{m-1},-1,1)$ 只在最后一位不同。能分开它们的探针须落在其中一类，因而第二、第三坐标的和至少为 $2^m$，高度至少为 $2^m+1$。在任意探针上，这两类的理想读数最多相差一比特。因此在闭误差至少为半比特时，无论制备高度和调用次数如何，都无法保证恢复完整类。[全深度的制备构造与不可分辨对，评论正文第 3–11 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372844526)

`CERT` 对原生四轴，整数枚举在 $m=3,6$ 且 $2\le k\le m$ 时核对四类的最小高度以及从中选三类的最小高度和。对有理旋转的模四输出，复算穷举 $m=3$ 的全部 $65{,}536$ 个预设探针子集，取 $\lfloor2\varepsilon\rfloor=0,1$，并在 $m=6$ 核对可行前缀的制备高度与覆盖。对全深度输出，复算在 $2\le m\le9$ 核对代表制备，在 $2\le m\le7$ 另逐类穷举奇乘数以核对最小高度。任意帧数的保证与自适应下界由前述解析论证给出。 [原生探针枚举与断言，评论正文第 23–46 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372835001) · [模四覆盖和集合覆盖断言，评论正文第 21–71 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372854362) · [全深度制备与高度枚举，评论正文第 21–41 行](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372844526)

### 观察者保留有限内部记忆时能读出哪些比例？ {#ou-octant-finite-memory}

给观察者一组有限状态。每拍读出当前象限 $j$，按象限与状态 $(j,s)$ 输出一个指定的有限符号串，再按 $s\mapsto f_j(s)$ 更新状态。允许输出空串。仍用范数为五的旋子步长 $\beta$ 和原有四个切面。取轨道不碰切面的初始相位，前面的种子 $1/8$ 就满足这一点。

`ARGUED` 若每个 $f_j$ 都是置换，令 $c$ 为四个置换生成的群从初态可到达的状态数。每一对“当前象限、可达状态”的出现频率恰为 $1/(4c)$。例如，设有三个状态，前两个象限分别交换 $(0\;1)$ 与 $(1\;2)$，其余两个象限保持状态。交换顺序会改变终态，但只数某一指定象限与状态配对的探测器，读数恒趋于 $1/12$。证明可以画成方格。每个状态配四个横向首尾相接的方格，从 $(j,s)$ 的上边穿到 $(j,f_j(s))$ 的下边。每升高一个单位向右走 $4\beta$ 个单位，轨线依次穿过的上边正好记录各拍的象限与状态。由 Gutkin–Veech 关于连通方格平移曲面上无理斜率轨线的等分布定理可得上述频率。过边前短短一段轨线扫出的条带，其面积等于边上区间长度乘以条带的竖直厚度。[无理方向等分布，定理 E](https://doi.org/10.1007/s40879-023-00623-2)

允许状态更新遗忘信息后，可能的频率更多。对**任意**这样的有限状态机，在一条给定轨道上，每输入一拍的极限计数都属于 $c^{-1}(\tfrac14\mathbb Z+\beta\mathbb Z)$，其中整数 $c$ 至少为一，至多为状态总数。只要平均输出串长为正，按输出符号数计的单一标签比例便可写成有理系数的 $(a+b\beta)/(d+e\beta)$。因此 §30.9 的 Mystic 比例 $4-\sqrt{15}$ 对有内部记忆的这类观察者仍不可达。证明用到旋转圆的一组有限覆盖层。足够长的容许历史把状态压到一个集合，此后每拍更新都将这个集合双射地送往下一集合。在相位区间上重标集合中的状态后，只需记录四个切面处的置换和相位绕圈时的一次置换。初态与开头一段有限的输入可以决定轨道最终进入哪个连通分支。上述方格曲面于是给出各区间的频率，恰为区间长度除以所在连通分支的层数。[推导及适用条件](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7359972505)

`MODEL / CERT` **算术读数如何看到一位记忆？** 在状态中存下前一象限，另有一位每拍翻转。前一象限为 0、当前象限为 1 且记忆位为 1 时计一次。前两项条件选中当前相位区间 $(\beta,1/2]$。无论记忆位从何值开始，奇数拍和偶数拍都在该区间上等分布，因为两拍对应的 $2\beta$ 仍是无理转数。按输入拍计的频率于是为 $(1/2-\beta)/2=0.07379180\ldots$。

在各个独立的素数幂样本上读取同一事件，须给出状态的制备方式。前一象限按相位 $u-\beta$ 制备。取尺度 $X$ 后的第一圈，令 $u=\log(n/X)/T$，将记忆位设为 $\lfloor\log_5(n/X)\rfloor\bmod 2$。尺度乘五恰前进一个旋子步并翻转这一位。在 $(\beta,1/2]$ 上，记忆位处处为 1。取 $X=5000$，所选整数为 $25000<n\le49051$，其中有 2293 个素数幂样本。按 $\Lambda(n)/n$ 加权后，它们占全圈总权重的 $0.14727325\ldots$。反转初始记忆位，同一批整数上的读数变成零。第一种制备的连续比较量是整个区间的长度 $\ell=1/2-\beta$。用上文冻结的经典 RH 与切比雪夫声明，记 $e(v)=(7/8)f(X)(2/T+v)$。若 $e(1)<1$，实测比例的误差至多为 $(e(\ell)+\ell e(1))/(1-e(1))$，取 $X=10^{12}$ 时小于 $0.000534$。初态的制备确定了算术估计实际控制的观测量。[算术复算](https://github.com/the-omega-institute/trureturing-experiments/blob/83c3190e34462acf97bcf73ee8eca9e0223f8399/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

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

对于 $p=2,3,5$，符号检验 $\cos(2^j\gamma\log p)<0$ 给出相应相位坐标的第 $j$ 位，最低位在先。本书的六素数结果以引入的临界线定理为输入，给出每个固定深度柱集在正零点中的 Haar 极限频率，计数含解析重数。深度 $k$ 时每个站点颜色未定的极限频率为 $8^{-k}$。把位分成互不相交的三位块，由模重合可知参考标签未定的频率至多为 $(511/512)^{\lfloor k/3\rfloor}$。因此标签无法判定的零点所占上密度为零。令 $k$ 增大，算得的联合分布因而传递到采样极限。前 $2048$ 个正零点已出现全部 $168$ 个标签。标签为 $78$ 的 $12$ 个样本中，底面中继点亮八次，极点亮零次。将这项比较用于物理观测还须给出物理量到该组配准读数的映射。[固定深度六素数定理](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) · [零点样本与来源](https://github.com/the-omega-institute/trureturing-experiments/blob/8f3f451c6fb18b4e98b2a1e09229ddd5a5adb13b/experiments/ch39-omega-research/replay/native-axis-order/chair-label-paths.md#sampling-at-positive-zeta-zeros) · [区间重放](https://github.com/the-omega-institute/trureturing-experiments/blob/8f3f451c6fb18b4e98b2a1e09229ddd5a5adb13b/experiments/ch39-omega-research/replay/native-axis-order/chair-label-zero-sample.py)

### 沿路径搬运切向后，连续观测与逐样本复位有何区别？ {#ou-octant-transport-memory}

`MODEL / ARGUED` 沿两条四元数门路径 $1\to-\mathbf j$ 与 $1\to\mathbf k\to-\mathbf j$，把球面 $S^3$ 上的切向量用圆度规的 Levi–Civita 联络平行移动。每段取有向短大圆弧。用直达路径的逆运输把终点标架送回起点，作共同校准。直达后返回保持标架，两段绕行后返回则产生闭路平行运输 $H$。在起点的标准切向基上，
$$
H\mathbf i=\mathbf i,\qquad H\mathbf j=\mathbf k,\qquad H\mathbf k=-\mathbf j .
$$
沿正交单位向量 $a$ 到 $b$ 的四分之一圆，切向 $b$ 被送到 $-a$，弧所在平面以外的向量保持不动。将这个规则依次用于 $1,\mathbf k,-\mathbf j,1$ 即得上式。两种路径有相同的有符号端点。读 $\mathbf i$ 的仪器也看到相同结果，携带横向切向 $\mathbf j$ 的仪器则可分辨四种回转。每拍都用同一三角形和同一个返回标架。[书中已有的八分体切向实验](ch03-s04-s04-prime-frequency-clock-filters.md)

**两个闭环各走一次，能从终端切向读出先后吗？** 把上面的三段闭环记作 $X$。它在有序切基 $(\mathbf i,\mathbf j,\mathbf k)$ 上的作用是 $(\mathbf i,\mathbf k,-\mathbf j)$。循环置换坐标得到闭环 $Y$、$Z$，分别固定第二、第三根轴。采用右因子先作用的列向量约定，比较程序 $P=XY$ 和 $Q=YX$。二者都有相同的起终点与分段集合，在每段耗时与执行顺序无关的标定下总耗时也相同。观察者只记录最终的切空间变换，并允许三根轴在保持定向的条件下同时换名、变号。因此读数是该变换在立方体旋转群中的共轭类。附加的参考闭环与被测程序共用同一副标架。

::: {.proposition #prop-ou-closed-loop-order title="辨认两个八分体闭环执行次序的最短参考路径" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/OctantLoopOrder.shortest_references"}
若可附加的参考闭环仅有 $X,Y$ 及其逆，区分 $P,Q$ 最少需要两个参考闭环。若还能使用 $Z$，最少需要一个。
:::

::: {.proof #pf-ou-closed-loop-order}
由 $P=XQX^{-1}$，空参考给出相同读数。附加参考 $R$ 后读 $RP$ 或 $RQ$。若 $R=X^{\pm1}$，二者仍由 $X$ 共轭；若 $R=Y^{\pm1}$，共轭元为 $Y^{-1}$。现在取 $R=Q^{-1}=X^{-1}Y^{-1}$。令 $I$ 表示恒等变换，三轴分别绕正向转四分之一圈，直接作用于有序切基给出

$$
RQ=I,\qquad RP=\begin{pmatrix}0&-1&0\\0&0&1\\-1&0&0\end{pmatrix}.
$$

后一个矩阵把三根坐标轴依次送到另外的轴，三次作用回到原标架。它的迹为零，恒等变换的迹为三。若使用第三个闭环，一个参考已给出 $\operatorname{tr}(ZP)=-1$ 与 $\operatorname{tr}(ZQ)=1$。迹在标架变换下不变，所述下界均达到。[闭环矩阵与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7437080636)

完整证明由 Lean 内核检查。
:::

$\mathbf j,\mathbf k,-\mathbf j,-\mathbf k$ 的相干有符号读数可以标定到什么精度？§38.18 的 24 个带极性原生参考中，每个坐标轴参考至少合并一对读数，每个半单位参考也只能给出两个数值。取 $\mathbf j,\mathbf k$ 两个参考，读数便是平面正方形的四个顶点，欧氏误差小于 $1/\sqrt2$ 时能唯一识别。若允许自由选择单个单位参考，$(\mathbf j+3\mathbf k)/\sqrt{10}$ 给出四个等距标量读数，唯一识别的误差半径为 $1/\sqrt{10}$。任取系数 $0\le a\le b$、$a^2+b^2\le1$，四个数 $\pm a,\pm b$ 的最小间距为 $\min(2a,b-a)$，故这个单参考半径最优。平方强度会把相反切向合并。

**要读几次才能辨认整个切向变换？** **MODEL.** 每次让标记切向走过同一个未知闭环程序。它在三根原生坐标轴上施加一个保持定向的带符号置换 $g$。从这 24 个保持定向的立方体旋转中任选已知参考 $R$，在同一副标架中接上它，仪器读出 $\operatorname{tr}(Rg)$，或读出 $Rg$ 在立方体旋转群中的整个共轭类。一次实验只取得一个精确的终端读数，参考路径可以含多个转动。要恢复的是原生标架中的变换 $g$，允许多个路径词实现同一变换。记绕第一、第二、第三轴正转四分之一圈的操作为 $X,Y,Z$，乘积的右因子先作用。

::: {.proposition #prop-ou-four-trace-octant-transport title="四次终端读数辨认八分体的原生切向变换" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/OctantAdaptiveReadout.physical_class_readout D5/S3/Geometry/UnitQuaternions/Holonomy/OctantAdaptiveReadout.full_class_readout D5/S3/Geometry/UnitQuaternions/Holonomy/OctantAdaptiveReadout.finite_readout_counts D5/S3/Geometry/UnitQuaternions/Holonomy/OctantAdaptiveReadout.three_query_optimum"}
依次取四个固定参考 $I,X,Y,XY$，它们的迹读数能辨认全部 24 种切向变换。若各变换等概率出现，三次实验允许自适应选择任意参考旋转，即使每次读出完整共轭类，最大猜对概率也只有 $5/6$。若参考只能取 $I,X^{\pm1},Y^{\pm1},Z^{\pm1}$，两种仪器各自都留下恰好三对无法区分的变换。
:::

::: {.proof #pf-ou-four-trace-octant-transport}
立方体的 24 种保定向旋转忠实地置换四条无向体对角线。循环型给出共轭类，也确定迹。枚举 $Rg$ 的读数得到四条固定参考的 24 个不同记录，以及单轴参考下的 18 个单点和三个二元组。把首条参考乘进未知旋转并重新编号后续参考，可把第一次读数设为恒等参考。按五个共轭类分别优化后两次的读数，得到 $1+5+3+6+5=20$ 片可达叶。每片叶猜一个代表可达成功率 $20/24$。这项有限重构与决策树计数由 loning（2026）贡献。

完整证明由 Lean 内核检查。
:::

**线性读数何时会放大切向误差？** 前一项识别单个原生旋转，这里让未知量取遍实响应矩阵，以包含多条路径的平均。 设待测对象是一张实 $3\times3$ 切向变换矩阵 $A$，它也可以是多条路线输运的平均。组合上面标定出的八分体四分之一圈输运及其坐标循环置换可以实现立方体的 $24$ 个保定向带符号置换 $R$。在同一副已标定的保定向正交立方标架 $(e_1,e_2,e_3)$ 中逐个制备基切向。每次经同一 $A$ 后追加已知闭环 $R$，再测带符号重叠 $\langle e_i,RAe_i\rangle$。如果 $A$ 是路线平均，各输入与参考设置使用相同的混合概率。三次重叠相加给出 $\operatorname{tr}(RA)$。所有量作同一正交换基时，迹与弗罗贝尼乌斯范数保持不变。参考置换的奇偶性依据这副已标定的立方轴。把偶置换对应的十二个旋转排成一组，把奇置换对应的十二个排成另一组。

::: {.proposition #prop-ou-isotropic-loop-trace title="保持全部切向误差范数的十二个参考" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/OctantTraceFrame.signed_axis_references D5/S3/Geometry/UnitQuaternions/Holonomy/OctantTraceFrame.trace_energy_iff D5/S3/Geometry/UnitQuaternions/Holonomy/OctantTraceFrame.twelve_references D5/S3/Geometry/UnitQuaternions/Holonomy/OctantTraceFrame.panel_energy D5/S3/Geometry/UnitQuaternions/Holonomy/OctantTraceFrame.reconstruct D5/S3/Geometry/UnitQuaternions/Holonomy/OctantTraceFrame.one_erasure_sharp D5/S3/Geometry/UnitQuaternions/Holonomy/OctantTraceFrame.two_erasure_kernel"}
在 $24$ 个参考上取总和为一的非负权重。对每个实矩阵 $A$，加权读数平方和恰为 $\|A\|_F^2/3$ 的充要条件，是权重为上述两组均匀分布的凸组合。最少需要十二个参考。对任一极端组 $\mathcal T$，原始读数满足
$$
\sum_{R\in\mathcal T}\operatorname{tr}(RA)^2=4\|A\|_F^2,\qquad
A=\frac14\sum_{R\in\mathcal T}\operatorname{tr}(RA)R^\top .
$$
原始测量算子的条件数为一。丢失任一读数后条件数为二。丢失两个读数时，恰在两个旋转的无符号坐标置换相同时下降一秩。
:::

::: {.proof #pf-ou-isotropic-loop-trace}
本节的原始推导与复算由 loning 贡献。

把 $R^\top$ 的九个元素排成向量 $v_R$，读数就是它与 $A$ 的对应向量的内积。所需的加权矩阵 $\sum p_Rv_Rv_R^\top$ 为 $I_9/3$。在每个置换所占的三个位置上，有四种允许的符号组合。三处中任意两处已经决定第三处。该位置对的交叉项为零，故三种两两符号乘积的加权和都为零。在这四个符号组合上，这三种乘积与常数列两两正交，因此四个权重相等。

设每个置换的总权重为 $s_\pi$。每个偶置换与每个奇置换恰有一个公共位置，该位置只由这两个置换占据。对角项要求 $s_e+s_o=1/3$，故所有偶置换等权，所有奇置换也等权。反过来，每组的三个置换占据互不相交的三元位置组，每组内四个符号向量的外积之和为 $4I_3$。这给出两条公式及所有凸组合。原始读数的误差向量 $e$ 导致的重构误差至多为 $\|e\|_2/2$。删去一行后正规矩阵为 $4I_9-v_Rv_R^\top$，其中 $\|v_R\|^2=3$，故奇异值为一和二。每个位置组内任意三行张满三维，两行只张成二维，这也决定了两行缺失的后果。[权重分类与逐项复算](https://github.com/the-omega-institute/trureturing-experiments/blob/448cc098bee4cd2d0d6b2b617d548f8f70d6e5c1/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/isotropic-trace.md)
:::

**一次终端读数丢失或错记时，要读多少次？** **MODEL.** 回到 [@prop-ou-four-trace-octant-transport] 的单个未知旋转，并在同一组原生轴上从这 24 种立方体旋转中选择参考。分别考察两种故障。一种会标出哪个位置缺失，另一种会报出正确符号以外的任何合法符号，且不标出哪次读数有误。每次实验都重新准备同一未知变换。要求对每个变换及每种允许的故障都能正确恢复。

::: {.proposition #prop-ou-octant-corrupted-terminal-readings title="一次擦除或错记时所需的终端读数" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/OctantDistanceAndErasures.fixed_budgets D5/S3/Geometry/UnitQuaternions/Holonomy/OctantDistanceAndErasures.fixed_fault_criteria D5/S3/Geometry/UnitQuaternions/Holonomy/OctantDistanceAndErasures.marked_erasure_optimum D5/S3/Geometry/UnitQuaternions/Holonomy/OctantDistanceAndErasures.fixed_relative_bound D5/S3/Geometry/UnitQuaternions/Holonomy/OctantDistanceAndErasures.repeated_scan_optimum D5/S3/Geometry/UnitQuaternions/Holonomy/OctantSubstitutionReadout.substitution_optimum"}
读迹或读完整共轭类，最少实验次数均如下表。任意长度为 $n$ 的固定参考表，其最小汉明距离不超过 $\lfloor5n/12\rfloor$。重复完整的 24 个参考表项可以达到等号。

| 至多一次故障 | 固定参考 | 自适应参考 |
| --- | --- | --- |
| 标出位置的擦除 | 6 | 5 |
| 位置未知的错记 | 10 | 7 |
:::

::: {.proof #pf-ou-octant-corrupted-terminal-readings}
固定参考后，每个变换都产生一个读数词。两词的汉明距离就是对应读数不同的位置数。一次擦除可以抹掉唯一不同处。对距离为二的两词，各改其中一个不同位置就可得到相同记录。因此抵御一次标记擦除需要最小距离二，纠正一次未知错记需要最小距离三。这些距离也都足够，前者丢弃已标出的位置，后者选取与收到的记录最多相差一处的唯一可能词。

按上文四条体对角线的编号，把参考置换的像序列按字典序排列。前六个置换都固定第 $0$ 条对角线。逐对比较 $\binom{24}{2}$ 对迹读数词，前六个参考的最小距离为二，前十个参考的最小距离为三。核查下界时使用较细的共轭类读数。把全表参考同时右乘某一参考的逆，只把未知变换重新编号，故可固定一个参考为 $I$。其余参考构成可重复的无序多重集。五次实验共有 $\binom{27}{4}=17\,550$ 种此类表，九次共有 $\binom{31}{8}=7\,888\,725$ 种。依像序列将群元素编号为 $g_0,\ldots,g_{23}$，其中 $g_0=I$。对每组有序编号 $0=i_1\le i_2\le\cdots\le i_n<24$，计算
$$
d(i_1,\ldots,i_n)=\min_{0\le a<b<24}\sum_{j=1}^n
\mathbf 1_{\operatorname{type}(g_{i_j}g_a)\ne\operatorname{type}(g_{i_j}g_b)}.
$$
复合四项像序列以乘出置换，再把它的循环长度排序即得循环型。遍历上述有序编号取 $d$ 的最大值，$n=5$ 时得一，$n=9$ 时得二。追加参考只能增加或保持任意两词的汉明距离，所以这两个上界也排除了所有更短的参考表。

若擦除已标出，补做丢失的那次实验即可。四次有效读数足够，而若在四次中擦除第一次，只剩三次有效读数，仍无法保证辨认所有变换。若错记位置未知，记与已收记录有零处、一处差异的候选变换集分别为 $A,B$。初始 $A$ 有 24 个元素，$B$ 为空。参考 $R$ 得到读数 $c$ 时置 $M=\{g:\operatorname{read}(Rg)=c\}$，更新后的两个集合是 $A\cap M$ 与 $(B\cap M)\cup(A\setminus M)$。若 $|A\cup B|\le1$，该分支已判清。若已无剩余实验且仍有至少两个候选，该分支即失败。余下 $d>0$ 次实验时，检查是否存在一个参考，使每种读数对应的分支都能在 $d-1$ 次内判清。遍历 24 个参考得到，共轭类读数在深度六仍失败，迹读数在深度七已成功。由共轭类可确定迹，故这两个界对两种读法都成立。

再将每个 $g$ 与 $gD$ 配对，其中 $D=\operatorname{diag}(1,-1,-1)$。任何参考的左乘作用都置换这十二对变换。在恒等参考下，恰好五对给出不同读数，其中一对是 $I$ 与 $D$，另外四对各含一个对换和一个四循环。余下七对内部循环型相同。因此，$n$ 次实验在十二对之间合计产生 $5n$ 处差异，至少一对至多有 $\lfloor5n/12\rfloor$ 处差异。用全体 24 个参考逐一比较 276 对变换，最小距离为十。整表重复多少次，每对之间的距离便乘以多少。这项故障模型、有限枚举与计数证明由 loning（2026）贡献。
:::

**持续携带一个切向。** 范数五旋子每拍使相位增加 $\beta$ 圈。当相邻象限为 $(0,1)$ 时走两段路径，其余走直达路径。令 $C_n$ 为前 $n$ 拍绕行的次数，则第 $n$ 次读数为 $H^{C_n}\mathbf j$。每拍绕行的频率是 $\ell=1/2-\beta$。在任意避开边界的轨道上，经过许多拍之后，四种末端切向各占 $1/4$，在任一给定相位区间 $I$ 内各占全部拍的 $|I|/4$。因为到达相位 $y$ 时的绕行指标为 $\mathbf1_{(0,1/2]}(y)-\mathbf1_{(0,\beta]}(y)$，可用四层方格曲面实现计数器。过相位零点时减一，在到达的前半圈加一，绕圈的减一置换连通全部四层。无理斜率流的等分布给出上述联合比例。[方格曲面上的等分布，定理 E](https://arxiv.org/pdf/2106.14001#page=20)

`CERT` **在各个素数幂上复位后重做 $q$ 拍。** 现在每个样本都从同一个切向 $\mathbf j$ 开始，只让样本决定初始相位。在 $X=5000$ 后的第一圈，共 39578 个素数幂。取 $q=17$，绕行次数只能是 2 或 3，分别有 19685 和 19893 个样本。按 $\Lambda(n)/n$ 加权，两个末端切向 $-\mathbf j,-\mathbf k$ 的份额分别为 $0.489738897873\ldots$ 和 $0.510261102126\ldots$。与四向均匀分布的总变差恰为 $1/2$。连续相位下，绕行三次的份额为 $17\ell-2$。取 $X=10^{12}$，冻结的经典 RH 经上文切比雪夫界给出该份额的采样误差小于 $0.005809$。[整数、权重与误差复算](https://github.com/the-omega-institute/trureturing-experiments/blob/925f3012841fc610b16039dc6f53456dadde4ce7/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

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

<a id="ou-native-hexagram-input-cost"></a>

**如果只用原生的十二个方向，要几次端点读数才能辨认门址？** 采用前文的七次测量译码，以素数 $17$ 的读数填入第一寄存器，便可选遍 $64$ 个有序地址。观察者知道这个候选集合，固定其中一个未知地址，在各次复位后改变输入。计算平均次数与猜中率时，给这 $64$ 个地址等先验。沿用 §38.18 的双侧旋子和 §39.11 的射影约定，读出同一实验室标架中的完整四元数射线。一次读数指给出这条射线；用有限次抽样估计它所需的次数另计。记 $T\simeq A_4$ 为正四面体的十二个射影旋转，$V=\{1,i,j,k\}$ 为其中的克莱因四元子群（均取射影类），$S=T\setminus V$ 为八个卦旋子。地址 $(a,b)\in S^2$ 作用为 $G(q)=aqb^{-1}$。

::: {.proposition #prop-ou-native-hexagram-input-cost title="从射影端点辨认六十四门所需的输入" lean="D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativeGateProbe/AdaptiveCost.sharp_native_cost D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativeGateProbe/AdaptiveCost.sharp_two_reading_guess_count D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativeGateProbe/PolicyTransport.any_first_worst_and_total D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativeGateProbe/PolicyTransport.any_first_correct_guesses_le D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativeGateProbe/IntegerSeparation.rationalUnit_separates D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativeGateProbe/IntegerSeparation.sharp_identifying_integer_norm D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativeGateProbe/IntegerSeparation.rationalUnit_gaps D5/S3/Quantum/AURICOmega/ProjectiveDepth/NativeGateProbe/SingleProbeCount.real_common_group_distinct_outputs"}
输入限制于 $T$ 时，即使能根据前一次结果选择输入，精确辨址的最坏次数也是 $3$。若门址等概率，精确辨址的最小平均次数为 $5/2$，至多两次读数的最佳猜中率为 $3/4$。允许任意有理射影输入时，一个方向便可分开所有门。这样的方向以互素整数表示，其最小平方范数为 $9$。
:::

::: {.proof #pf-ou-native-hexagram-input-cost}
若首个输入为 $u\in T$，把每个输出和输入都右乘 $u^{-1}$，未知右因子随之替换成 $ubu^{-1}\in S$。故可从恒等元开始。第一次读出 $h=ab^{-1}$。在商群 $T/V\simeq C_3$ 上，$b,hb$ 的剩余类均非零。当 $h\in V$ 时有八个 $b$ 候选；当 $h\notin V$ 时仅有一个四元陪集。对第二个输入 $x$，剥去左因子 $h$ 后得到 $bxb^{-1}$。两个候选 $b,b'$ 给出同一结果恰当 $b^{-1}b'\in C_T(x)$，即其差与 $x$ 交换。

取三阶 $x$。它的三阶中心化子在每个 $V$ 陪集恰取一点，故两次探测产生 $32$ 个单地址记录和 $16$ 个双地址记录。若改取二阶 $x$，其中心化子为 $V$，两次读数只能产生 $16$ 个四地址记录。对每个第一次读数，任何第二次输入最多给出四种结果，故即使自适应，八地址组中也至少需要第三次读数才能保证辨址。具体而言，三阶输入把该组分成四对，二阶输入分成两个四元组，重复输入则保留整组。第三次取 $V$ 中任一二阶元，它与三阶输入的中心化子交集为平凡群，遂分开每一对。八地址组占等权门址的一半，给出平均次数和猜中率。

对一般射影输入 $q$，令 $K=T\cap q^{-1}Tq$。与 $(a,b)$ 给出同一输出的地址恰为 $(a(qkq^{-1}),bk)$，其中 $k\in K$ 且两因子仍属 $S$。若 $|K|=1,2,3,12$，依次有 $64,32,48,12$ 种输出。二阶元使每一地址配对。三阶群的两个非恒等元各给出 $4\cdot4$ 个有序碰撞，每一地址至多有一个伙伴。若 $K=T$，共轭只重排八个旋子，回到首个原生实验。其余阶数均可排除：若 $K$ 含两个不同的二阶元，$q$ 必置换三根坐标轴，从而正规化 $T$；而两个不同的三阶子群或同时出现二阶和三阶元都生成 $A_4$。

最后在 $[-\lfloor\sqrt N\rfloor,\lfloor\sqrt N\rfloor]^4$ 枚举平方范数为 $N$ 的互素整数四元组，认同相反号。对每组用整数 Hamilton 乘法计算 $(1,\boldsymbol\epsilon)q(1,-\boldsymbol\delta)$，两组三分量符号独立取遍。$N=1,\ldots,7$ 时每个输入所得射线数依次为 $12,12,48,12,32,48,48$；$N=8$ 无互素代表。$N=9$ 的有理单位输入 $(2,2,1,0)/3$ 给出 $64$ 条射线，两条不同输出间最大的平方保真度为 $289/324$。这里最小化的是输入方向的互素代表范数。[中点处范数 $18$ 的实验](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-midpoint-rational-marker)另要求实际整数载荷通过全部整除门并能识别空拍；要在整数寄存器上实施本段的射影测试，可先将代表乘四以清除门矩阵的分母。 完整证明由 Lean 内核检查。
:::

<a id="ou-optimal-hexagram-line-gap"></a>

**观察者量取输出方向要精确到什么程度？** 保留前文全部 $64$ 个候选地址，对一个已标定输入施加所选有理旋子，在同一标架中读出整条四元数射影直线。两条直线取单位代表，以 $\arccos|\langle u,v\rangle|$ 计角。两个不同标签若给出同一输出，其夹角为零。读数角误差严格小于最近两条输出线夹角的一半时，取最近者就能唯一译码。达到半角时，最近一对的中点与两种标签都相容。

::: {.proposition #prop-ou-optimal-hexagram-line-gap title="六十四个双侧门输出方向的最优角分离" status="written-proof" proof="pf-ou-optimal-hexagram-line-gap" repository="https://github.com/the-omega-institute/trureturing-experiments" source="Sharp angular resolution of a projective probe" request="https://github.com/the-omega-institute/trureturing-requests/issues/1631"}
取遍实射影输入，所能达到的最大最小夹角为 $\Delta_*=\arccos((18+\sqrt5)/22)$，约 $23.10003^\circ$。一个取等输入为 $[22:1+3\sqrt5:7-\sqrt5:0]$。有理输入可逼近 $\Delta_*$，每个有理输入的最小夹角都严格较小。若要求不同标签之间最大的绝对重叠度至多为 $23/25$，则合格方向的互素整数代表最小平方范数为 $2105$，可取 $[30:30:17:4]$。
:::

::: {.proof #pf-ou-optimal-hexagram-line-gap}
本节的原始推导与复算由 loning 贡献。

沿用前文的正四面体群 $T$ 和卦旋子集 $S$。每个 $k\in T$ 均可写成某对 $a,a'\in S$ 的 $a^{-1}a'$，因为模 $V$ 总有一个非零剩余类，乘 $k$ 后仍然非零。左右两侧可独立选择。求最大绝对重叠度 $F(q)$ 因此只需比较 $u$ 与 $qv q^{-1}$ 的单位代表，取遍 $(u,v)\in T^2\setminus\{(1,1)\}$。记 $R$ 为 $q$ 诱导的旋转。比较纯坐标轴与体对角方向，可得 $F$ 是下列四者的最大值：$1/2$、$R$ 各项绝对值的最大值、各行或各列绝对值之和的最大值的一半，以及 $(1+\max_{\epsilon,\delta\in\{\pm1\}^3}\epsilon^\top R\delta)/4$。

在 $R$ 任一侧乘立方旋转都保持这个最大值，输入取逆则转置 $R$ 并交换两因子。乘以距离最近的立方旋转的逆，使恒等元成为最近者之一。写 $q=[1:x:y:z]$，由立方共轭及取逆可令 $x\ge y\ge z\ge0$。分别与 $[1:1:0:0]$ 和 $[1:1:1:1]$ 比较，得到 $x\le\sqrt2-1$ 及 $x+y+z\le1$。

取 $N=1+x^2+y^2+z^2$，$t=(18+\sqrt5)/22$。第一根轴的对角元和两组体对角方向给出 $NF\ge\max(U,V_0,W)$，其中
$$
U=1+x^2-y^2-z^2,\qquad V_0=1+xy+xz+yz,\qquad W=(1+(x-y)^2+2(x+y)-z^2)/2 .
$$
在所给输入处，三者均等于 $tN$，其余各对代入后给出 $F=t$。[整数区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/448cc098bee4cd2d0d6b2b617d548f8f70d6e5c1/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/global-projective-probe.md)将 $[0,1/2]^3$ 对分，排除允许区域外的 $686$ 个方盒，在 $3775$ 个方盒内证明 $F\ge0.919822>t$，剩余 $55$ 盒到所给输入的最大坐标距离小于 $1/1000$。在该输入处，对每个指向允许侧的单位最大范数方向，$U-tN,V_0-tN,W-tN$ 中至少一个的方向导数达到 $1531/8000$。证书用有理区间检验这些方向所在的五个面。位移范数为 $s$ 时二次余项至多 $6s^2$，故凡 $0<s<1/1000$，至少一项严格为正。这也证明约化区域内取等点唯一。约化保持射影坐标的有理性，而有理方向稠密。

最后，$[60:21:13:0]$ 的绝对重叠度为 $3873/4210<23/25$，平方范数为 $4210$。枚举此上界以内的互素整数代表，认同坐标置换与变号。这些对称由立方共轭、取逆和左乘 $i$ 生成，其中左乘 $i$ 在变号置换意义下交换实部与第一虚部。将 $F$ 公式的平方范数分母清除，便得到最小范数和命题中的代表，其绝对重叠度同为 $3873/4210$。[整数组合复算](https://github.com/the-omega-institute/trureturing-experiments/blob/448cc098bee4cd2d0d6b2b617d548f8f70d6e5c1/experiments/ch39-omega-research/replay/route-readout-certificates/query-notes/global-projective-probe.md)
:::

<a id="ou-rational-gate-probe-height"></a>

[有限整数高度能把 64 门的角间隔逼近到什么精度？](ch15-s05-rational-hexagram-probe-height.md)

### 复位后在哪一拍读数，会改变哪些结论？ {#ou-octant-observation-window}

`MODEL / ARGUED` 沿用[同终点两路的平行运输](#ou-octant-transport-memory)，在每个素数幂起点把切向复位为 $\mathbf j$。先走 $L$ 拍，再从随后的 $M$ 拍中等概率抽一拍读数。抽签与起点独立。随着 $M$ 增大，四个方向的概率都趋于 $1/4$，对所有起始相位、等候拍数 $L$ 和初始切向 $H^s\mathbf j$ 一致成立。即使算术样本固定，也能单靠延长观测窗口得到四向均匀分布。[平行运输的定拍复位实验](#ou-octant-transport-memory)在第 $q$ 拍出现的缺向说明，窗口宽度和等候时长是两个不同的实验参数。

令 $D_m(x)$ 为从相位 $x$ 连走 $m$ 拍所得的四向经验分布与均匀分布的总变差，即四个概率差的绝对值之和的一半。初始切向只循环置换四向。$D_m$ 是有限阶梯函数。在避开切面的轨道上，[平行运输模型的方格曲面等分布](#ou-octant-transport-memory)给出 $D_m(x)\to0$，又因 $0\le D_m\le1$，全圈平均 $\int_0^1D_m(x)\,dx$ 也趋于零。将长窗口拆成 $K$ 个长度 $m$ 的整块和不足 $m$ 拍的余段。整块的起始相位依次相差 $m\beta$。在无理转动下，区间命中比例对起点一致收敛到区间长度，故这些整块的 $D_m$ 平均值对起点一致趋于全圈平均。由总变差的凸性，余段至多再加 $m/M$。先固定 $m$ 令 $M$ 增大，再令 $m$ 增大，就得到所述一致性，包括按右端闭合规则读数的切面起点。[方格曲面的等分布，定理 E](https://arxiv.org/pdf/2106.14001#page=20)

`CERT` $M=4096$ 时，逐一检查全圈的 $8192$ 个相位区间，可达到的最大总变差恰为 $231/4096$。对 $X=5000$ 后第一圈的全部 $39578$ 个素数幂取 $L=0$，按 $\Lambda(n)/n$ 加权，总变差为 $0.0010979464922\ldots$。前者控制任何起点分布，后者保留这批起点的实际权重。窗口结论用到范数五旋子、圆球上的平行运输和独立抽签。AXIOM-Ω 的弧等价关系本身没有指定这三项。上文跨算术尺度估计固定时刻的采样误差时，用到了已冻结的经典 RH 及切比雪夫界。[观测窗口复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b76d186ee761faa5aa7bc32672fddc02b66aec21/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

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

`CERT` 从 $X=5000$ 后第一圈内的 $39578$ 个素数幂分别复位到 $\mathbf j$，各走 $17$ 拍。把每条记录的偶数方向走时和总走时分别按 $\Lambda(n)/n$ 加总，再取比，得 $0.62633998529665\ldots$。若先在每条记录内取比再加权平均，则得 $0.62691048630978\ldots$。在这个交替钟上，从偶数起点走 $M$ 拍的总走时（以五分之一拍为单位）是 $B=4M+\mathbf1_{r_M\in\{1,3\}}$。设单条记录的偶数走时份额为 $Y$，两种读数之差正好是 $\operatorname{Cov}(B,Y)/\mathbb E B$。对第一个实验，连续均匀起始相位给出 $0.62711874379563\ldots$。在 $X=10^{12}$，用已冻结的经典 RH 和切比雪夫界，可保证素数幂加权的走时比例与这个连续值相差小于 $0.000756$。在每个相位区间把偶数走时减去连续比例乘总走时，再对所得阶梯函数分部求和，便能同时计入相位边界和区间内部的误差。这里测量的是指定切向仪和钟速表的输出。将其标定到物理固有时还需给出沿实际世界线的计时数据。[走时与误差复算](https://github.com/the-omega-institute/trureturing-experiments/blob/cbfaec6b0df4cd3a7f1b66ce233edbb21cde8646/experiments/ch39-omega-research/replay/prime-octant-log-clock.py) · [返回条件与算术界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7361784148)

**有限观测能看到中点切换遗漏的钟差吗？** 仍在每拍局部走时的一半切换显示。比较恒速钟与交替钟，后者的绕行刻度为 $v+\delta(-1)^r$，其中 $v=4/5,\ \delta=1/5$。令 $e_r$ 是记录方向 $r$ 的单位向量。对一条从方向 $s$ 到 $t$ 的任意有限路线，两钟在四个方向上累计走时的差，按“交替钟减恒速钟”计，恰为
$$
\Delta W=\frac{\delta}{2}\bigl((-1)^s e_s-(-1)^t e_t\bigr).
$$
直达步对两钟无差别。一次从 $r$ 到 $r+1$ 的绕行，把多出的 $\delta(-1)^r$ 平分给两端，这正是上式的一个端点差，沿路相加中间项消去。因此，每条回到原切向的记录上两钟逐项相同。若从方向 $0$ 走 $M$ 拍到方向 $2$，总走时仍相同，但方向 $0$ 的累计走时多 $\delta/2$，方向 $2$ 少同样多。只读奇偶的仪器会把这两项合并。

在固定的非奇异起点上，令 $D_M$ 为按各自总走时归一化的两种四向分布之间的总变差。轨道无穷多次访问每个方向。末态为 $0$ 时 $D_M=0$，末态为 $2$ 时 $MD_M=\delta/(2v)$。在奇数末态的子序列上，恒速钟的四向份额趋于均匀，总时长差为 $\delta$，代入端点差并归一化，仍得 $MD_M\to\delta/(2v)$。故有限窗口可以分辨两钟，分辨它们所需的概率精度随窗口长度而变。

`CERT` 对 $X=5000$ 的全部素数幂起点复位，按走时汇总，$17$ 拍时两钟四向分布的总变差为 $0.00781256903856\ldots$，$4096$ 拍时为 $0.00001595105593\ldots$。冻结的经典 RH 还给出大尺度检验。在 $X=10^{12}$、$M=17$ 时，先用上文切比雪夫界限制第三方向的末态权重 $\eta$。其余权重全在第二方向，后者在归一化读数中至少减少 $\delta(1-\eta)/(2(vM+\delta\eta))$，故四向总变差大于 $0.00354$。[端点读数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/548fe925acc1865deb9de2cbdab82ec985e7d9d2/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

**只读终点和总用时，最早几拍能还原全部绕行刻度？** 对上一节的一般返回准点钟，设 $F(0)=0$。从方向 $0$ 走 $M$ 拍到 $r$，钟上超过 $Mv$ 的有符号用时就是 $F(r)$，读齐 $F(1),F(2),F(3)$ 便能还原四个 $b_r$。在这条范数五轨道上，单一观测长度最早是七拍。两次绕行至少相隔三拍，因为一次、两次旋转的最短相位距离都超过绕行区间长度 $\ell$。到方向 $3$ 至少要三次绕行。七拍时，算术起点 $7559,5821,5003$ 分别到方向 $1,2,3$，其中 $5003$ 在第 $1,4,7$ 拍绕行。三次读数都来自同一套时钟标定。[判据与证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7362151798)

**仪器删去终点方向后，还能从用时读出哪些钟速？** 每次把切向复位到第 $0$ 层，取 $F_0=0$，把基准钟速校为 $v=4/5$。对每个观测拍数 $M$，按已知起点和权重 $\Lambda(n)/n$ 算出四个终层的概率 $p_{M,r}$。若路径停在第 $r$ 层，从读数扣去 $Mv$，恰好得到偏移 $F_r$。四个绕行钟速随之由 $b_r=v+F_{r+1}-F_r$ 给出，下标按模四循环。以下两种仪器使用同一批起点。[七拍重放](https://github.com/the-omega-institute/trureturing-experiments/blob/4ae3d685d3e2713adcda4e6a360ae8421ee30f36/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

* 只留**平均用时**，每个拍数给出一个线性方程 $y_M=\sum_{r=1}^3p_{M,r}F_r$。仅测两个平均值，即使只考察常速钟附近的可行钟，仍有一个方向可以自由改变。在 $X=5000$，三个平均值就够了。遍历从前七拍中选三个拍数的所有组合，在各次均值误差上限相同的条件下，第 $3,6,7$ 拍能把最坏的偏移恢复误差压得最低。对应逆矩阵的最大绝对行和为 $65.21766986\ldots$。每次均值最多偏千分之一拍，恢复的单层偏移就可能相差约 $0.06522$ 拍。
* 保留**完整用时分布**，只测第七拍就够了。即使几层的钟显示同一时刻，该非零偏移处的权重也恰好等于这些层的概率之和。令 $g$ 为 $\{1,2,3\}$ 的不同子集之间最小的概率和差的绝对值。只要 $g>0$，每个非零读数上的权重就能唯一确定对应的层，其余各层的偏移均为零。此处最接近的两组是第 $1$ 层与第 $2,3$ 层之和，差为 $g=0.01539162901062\ldots$。若仪器还保留终点所属的轴，即使失去正负方向，不同钟的读数分布之间最小的总变差距离也会增至 $0.03309868107805\ldots$。这两个数使用归一化算术权重和精确的时间刻度。[权重与计时误差界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7362682632)

§30.6 的覆盖问题还能给出一个精确判据。素数 $7559,5821,5003$ 分别到达第 $1,2,3$ 层，三者的平方均已超出采样区间。如果不同层子集的权重相同，约去公共归一化因子后，就得到素数对数之间的有理线性关系，且上述某个素数的系数非零。清去分母再用整数的唯一分解，就能排除这种关系。此前用来检验 §30.9 有限输出频率的算术方法，在这里说明了为什么这三个有素数见证的层能够辨认。同一批路径也能检验权重对精度的影响。若每个起点只计一票，最接近的两组变为第 $1,3$ 层与第 $2$ 层。前者有 $13855+96$ 票，后者有 $13945$ 票，概率只差 $6/39578$。

仪器本身的计时抖动可用一维 Wasserstein 距离 $W_1$ 描述，即最优匹配下每单位权重平均移动多少时间。两只钟的纯用时分布满足 $W_1\ge g\max_r|F_r-G_r|$。取偏移相差最大的那一层，在它的两个读数之间任取一道门槛，两只钟落在门槛左边的层集合总是不同，累计概率就至少相差 $g$。这个下界可以取到。给最接近的一对子集分别设同一个小正偏移，其余层都设零，两只钟的总变差距离也恰为 $g$。保留精确时间刻度时，若观测分布的总变差误差严格小于 $g/2$，至多一只钟与数据相容。若仪器先把时间分箱，同一箱内的偏移变化可能完全看不出来。

`CERT` 仓库已冻结的经典 RH 还给出 $X=10^{12}$ 处的独立保证。在七拍钟的十四个相位区间上对切比雪夫余项分部求和，可得 $g>0.01374680$，无需枚举该尺度内的素数幂。$X=5000$ 的数字来自直接枚举。两项结果都依赖所选复位方式、算术权重和读出方式。例如，若将四个终层改为等权，互换两层的钟偏移就会给匿名仪器留下完全相同的分布。由此可见，在所有回返用时都相同的情形下，§30.7–30.8 所讨论的观测选择依然能产生可测差异。沿闭路累加 $F_{r+1}-F_r$ 得零只用到加法。若要从 AXIOM-Ω 得出这些钟，与物理固有时作比较，还需导出复位、权重与时钟的标定规则。 [算术余项估算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7362682632)

**如果每条路径的起始方向都隐藏，保存中途读数能多看见什么？** 设四个绕行用时相对于基准 $v=4/5$ 的偏移依次为 $x_0,\ldots,x_3$，总和为零。每个素数幂起点独立地从四个方向中等概率选一个起始方向 $S$。若一条路径绕行 $k$ 次，其总偏移就是从 $x_S$ 开始的连续 $k$ 项和。对任何 $k$，四种起点的平均偏移都为零。无论测多少种拍数，平均用时都只显示基准。若整批路径始终从同一未知方向出发，上文的七拍校准仍可恢复以该方向为起点的四个用时。若有比例 $\varepsilon$ 的路径从已知方向出发，其余均匀复位，每个拍数的平均偏移就缩为固定复位时的 $\varepsilon$ 倍。对已知的 $\varepsilon>0$，用均值反推钟速时的误差放大倍数恰好再乘 $1/\varepsilon$。

* **只记第四拍的总用时。** 四拍内最多绕行两次。仪器能区分四个用时在环上的相邻关系，却对整个环的反向排列给出相同分布。这个反向对称性在任意拍数都成立，因为一串连续边倒过来时，总和相同。前三拍最多绕行一次，连相邻关系都看不见。
* **记下同一条路径第一拍和第四拍的用时。** 从两个累积读数可分别算出首拍和后三拍的偏移。两次绕行只能发生在第 $1,4$ 拍，于是这一类路径给出有序对 $(x_S,x_{S+1})$。一次绕行的路径只在一个坐标上贡献偏移。用已知的起点权重扣去零次和一次绕行的贡献，就能恢复有向相邻对的计数，即使某些偏移相同或等于零也成立。在四条边的环上，这些有向计数把顺序确定到循环移位。例如，以 $1/20$ 拍为单位，环 $(1,2,-1,-2)$ 与其反向排列的总用时分布相同，保存首拍后，两者的总变差距离为 $0.09013273097823\ldots$。[两种仪器的重放](https://github.com/the-omega-institute/trureturing-experiments/blob/bd7071f8afb1a9aea81eaee7627b9121b0d98b20/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

在 $X=5000$，以 $p_1,p_2$ 表示一次、两次绕行的算术概率。对于总用时仪器可区分的不同环，以及对成对计时仪器可区分的不同有向环，两种仪器各自的**最小总变差距离**都恰为 $p_2/2=0.04506636548911\ldots$。钟 $(t,t,-t,-t)$ 与 $(t,-t,t,-t)$ 使两个下界同时取到，其中 $0<t\le1/5$。仓库冻结的经典 RH 控制素数幂权重的余项，给出对每个 $X\ge10^{12}$ 都成立的下界 $p_2/2>0.04494760561$。这把 §30.8 的方向问题落实为一次可复现的比较：在 §30.6–30.7 的同一组可达路径上，观察者保留一拍记忆，就能读出仅靠总用时丢失的顺序。该结论属于这里指定的四方向钟模型。[辨识证明与算术界](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7363297803)

**观察者需要记住刻度的哪一部分？** 仍取绕行偏移 $d(1,2,-1,-2)$ 和它的反向排列，$d=1/20$ 拍。仪器分别测量首拍和后三拍相对于基准的偏移，用同一把刻度间距为 $h$ 的尺读数。每条路径都独立、均匀地抽取 $U\in[0,h)$ 作为刻度偏移量，两次读数共用 $Q(z)=\lfloor(z+U)/h\rfloor$。只有绕行两次的路径能显示方向，其算术概率记作 $p_2$。

当 $h=2d$ 时，$U$ 落在前半格和后半格会产生方向相反的三角循环。把两类记录混在一起，正序与反序的读数分布完全重合。**每条记录只多留一位，标出 $U$ 落在哪半格，就能保留已知完整刻度偏移量时的全部方向信号。** 在 $X=5000$ 的样本上，总变差距离为 $3p_2/4=0.06759954823367\ldots$。若这位记忆以概率 $e$ 独立翻转，距离便乘以 $|1-2e|$。由前述冻结 RH 余项界，对每个 $X\ge10^{12}$，校准位准确时该距离都大于 $0.0674214$。[分箱计算与校准位证明](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7363836843)

下表给出正序与反序的总变差距离除以 $p_2$ 的精确值。保留刻度偏移量时比较 $(U,Q_1,Q_2)$，丢弃时只比较 $(Q_1,Q_2)$。对这组钟，一旦 $h\ge3d$，即使保存 $U$，两段分箱用时也失去方向信号。[有理数重放](https://github.com/the-omega-institute/trureturing-experiments/blob/46f72ef390406f97769c8e08981aeea47e587bb4/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

| 刻度间距 $h/d$ | 保存 $U$ | 丢弃 $U$ |
| --- | --- | --- |
| $1$ | $1$ | $1$ |
| $3/2$ | $2/3$ | $1/2$ |
| $2$ | $3/4$ | $0$ |
| $5/2$ | $3/10$ | $0$ |
| $3$ | $0$ | $0$ |

实际计时还须说明何时取整。取 $h=3d$ 和固定的 $U=d/4$。分别给首拍、后三拍的偏移分箱时，两种方向给出相同结果。若给首拍、前四拍的累计偏移分箱，再把两个箱号相减，同一只钟的正反方向却相距 $p_2/2$。两者使用同一条圆弧路径，测出的区别来自取整发生在哪一步。

`MODEL / ARGUED` **如果整组路径共用同一把未校准的尺呢？** 保持上述钟和 $h=2d$，每组只抽一次均匀刻度偏移量，随后隐去。每条路径仍独立地有放回抽取素数幂起点，并独立地选择初始方向。单条记录依然看不出正反。两条记录共用刻度后，第一条读数能透露第二条读数所用的刻度信息。在 $X=5000$ 的实验中，正向与反向的两条记录联合分布相距 $0.01563595400964\ldots$（总变差）。冻结的经典 RH 保证，在每个 $X\ge10^{12}$，这个两路径距离都大于 $0.0155$。若每条路径都重新抽取刻度并隐去，各条记录独立，任意多条的联合分布也完全相同。[两条路径的联合分布](https://github.com/the-omega-institute/trureturing-experiments/blob/0e8996d423b9d8d1336d869329be4c73333e93cc/experiments/ch39-omega-research/replay/prime-octant-log-clock.py)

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
