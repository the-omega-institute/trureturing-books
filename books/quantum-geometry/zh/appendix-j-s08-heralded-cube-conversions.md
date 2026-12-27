# J.8 立方体对跖转换的精确成功率 {#sec-heralded-cube-conversions}

装置收到同一纯量子比特的 $n$ 份副本，只知道其 Bloch 向量指向立方体的某个顶点。装置可以报告失败；一旦报告成功，就必须输出该顶点的 $m$ 份精确对跖态。在最不利的顶点上，成功率最多能有多大？八份输入、十份输出时答案是 $4/5$。同一个平面计算适用于所有正整数 $n,m$。八个顶点的非正交图及六份可逆编码见[第 39.11 节](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-reversible-cube-code)。

若只指定输出份数 $m=6a+r\ge1$（$0\le r<6$），精确对跖转换的最小输入份数为 $6a+b_r$，其中 $(b_0,\ldots,b_5)=(0,5,6,6,6,6)$。论证如下（手工推导）。记 $d=n-m$、$s=n+m$。在下一定理中取 $p=1$，确定性转换等价于 $(a^d,b^d)\in C_s$。先看可达性。六份换六份时 $(1,1)$ 是 $C_{12}$ 的顶点。五份换一份时 $(4/9,1/9)$ 落在 $C_6$ 连接 $(1/3,1/3)$ 与 $(1,-1)$ 的边上。把输入按六份一组处理，再弃去多余的输出，就达到 $6a+b_r$。多余的输入也可以弃去，故只需排除 $n=6a+b_r-1$。$C_s$ 的纵坐标不超过一，而 $r=0$ 时 $d=-1$ 给出 $b^{-1}=\sqrt3$。$r=1,2$ 时 $d=3$，$C_s=C_5$，它在高度 $b^3$ 处的横坐标至多为 $a^3/2$。$r=3$ 时 $d=2$，$C_s=C_8$，它在高度 $1/3$ 处的横坐标至多为 $1/3<a^2$。$r=4$ 时 $d=1$，$C_s$ 是半径 $1/\sqrt3$ 的圆盘，而 $a^2+b^2=1$。$r=5$ 时 $d=0$，$C_s=C_{10}$ 的纵坐标至多为 $1/3<1$。

::: {.theorem #thm-klein64-heralded-copy-frontier title="立方体对跖转换的最优成功率" status="written-proof" proof="pf-klein64-heralded-copy-frontier" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Optimal heralded cube antipode rates" request="https://github.com/the-omega-institute/trureturing-requests/issues/1534"}
令 $a=\sqrt{2/3}$、$b=1/\sqrt3$、$g=(a^n,b^n)$、$s=n+m$。凸集 $C_k$ 以十二为周期。若 $k\equiv3\pmod6$，取以原点为圆心、半径 $1/\sqrt3$ 的闭圆盘。其余情形令 $c=\cos(k\pi/2)$，对 $\beta=c\pm\sqrt{c^2+3}$ 的两个值，取下列各点的凸包：
$$
\left(\frac{\pm\sqrt{3+2\beta\cos(k\pi/6)}}3,\frac\beta3\right).
$$
定义 $D=\{x:1+3x\cdot y\ge0\text{ 对所有 }y\in C_n\}$、$E=\operatorname{diag}(a^m,b^m)C_s$，用 $h_H(w)=\max_{x\in H}w\cdot x$ 表示支撑函数。最优成功率为
$$
p_{n,m}=\min\!\left(1,\inf_{h_D(w)>h_E(w)}\frac{h_D(w)-w\cdot g}{h_D(w)-h_E(w)}\right).
$$
空集的下确界取 $+\infty$。等价地，$p_{n,m}$ 是满足 $g\in(1-p)D+pE$ 的最大 $p\in[0,1]$。
:::

::: {.proof #pf-klein64-heralded-copy-frontier}
为每个顶点 $i$ 选一个单位旋量，用 $z_{ij}$ 表示非零内积的单位复相位。在 Hamming 距离一和二上分别令 Hermitian 矩阵 $A_k,B_k$ 的元素为 $z_{ij}^k$，其余位置填零。这两类内积的模分别为 $a,b$，对跖顶点相互正交。输入 Gram 矩阵因而是 $G_n=I+a^n A_n+b^n B_n$，自旋翻转给出的输出 Gram 矩阵为 $\overline{G_m}$。在等距扩张中，顶点 $i$ 的成功输出是指定的纯态与环境向量的张量积。环境向量的 Gram 矩阵 $T$ 半正定，其对角元是各顶点的成功率。失败分支的 Gram 矩阵为 $G_n-\overline{G_m}\circ T\succeq0$，其中 $\circ$ 表示逐项乘积。反过来，将两个半正定矩阵分解为 Gram 向量，分别附上正交的成功、失败标志，再把所得等距映射从输入张成空间延拓即可。

对立方体保向旋转取平均后，各顶点成功率相同，且共同值 $p$ 至少等于原最小值。若原旋量旋转为 $d_i\psi_{Ri}$，边相位变为 $z_{Ri,Rj}=d_i\bar d_j z_{ij}$。按这些相位的 $n+m$ 次幂对 $T$ 做群平均，可保持两项半正定条件。同一距离的有向边在群作用下构成一个轨道，含每条边的反向。故 $p>0$ 时，平均后 $T/p$ 的对角元均为一，两类边上的元素分别为 $xz_{ij}^{s}$、$yz_{ij}^{s}$，其中 $x,y$ 为实数。对跖位置的元素不进入失败矩阵。可取的 $(x,y)$ 恰为所有密度矩阵 $\tau$ 给出的 $(\operatorname{tr}(\tau A_s),\operatorname{tr}(\tau B_s))/3$。对 $8\tau$ 作平均得到单位对角元，每类有 24 条有向边，故除以三。逆向只需取 $\tau=T/(8p)$。

每对距离二的顶点间有两条由距离一的边构成的两步路径，对应三角形相位 $\pm\pi/6$。同一四面体内两条由距离二的边构成的两步路径对应 $\pm\pi/2$。再计入回到原点的路径可得
$$
A_k^2=3I+2\cos(k\pi/6)B_k,\qquad B_k^2=3I+2\cos(k\pi/2)B_k.
$$
若 $\cos(k\pi/6)\ne0$，两矩阵可交换。$B_k$ 的迹为零，故其两个根 $\beta$ 都出现。以 Hamming 奇偶符号作共轭保持 $B_k$、反转 $A_k$，所以每个 $\beta$ 特征子空间上的非零平方根都正负成对出现。联合期望值遍历上述多边形。在例外剩余类上，$A_k^2=B_k^2=3I$ 且 $A_kB_k+B_kA_k=0$。通往距离一邻点的四条混合路径之和等于边相位乘 $4\cos(k\pi/6)$。对跖端点 $i,-i$ 之间，以 $j,-j$ 为中间点得到相反振幅，因为 $P_j+P_{-j}=I$ 且两端正交。它们等模，而 $k$ 为奇数。于是对 $(u,v)\ne0$，$uA_k+vB_k$ 的最大、最小特征值为 $\pm\sqrt{3(u^2+v^2)}$，除以三就给出圆盘的支撑函数。

失败矩阵为 $(1-p)I+(a^n-pa^m x)A_n+(b^n-pb^m y)B_n$。当 $p<1$ 时，对所有密度矩阵取期望，半正定条件等价于 $g\in(1-p)D+pE$。在 $p=1$ 处，失败矩阵半正定且迹为零，故为零，即 $g\in E$。在 $p=0$ 处，输入 Gram 矩阵本身半正定。由上述极端特征值可知原点为 $C_n$ 的内点，故 $D$ 有界。取支撑函数得到包含两个端点的成功率公式。

若两者均为多边形，仅需检验 $D,E$ 的边的外法向。若出现圆盘或椭圆，用 $(1,t),(-1,t)$ 及两个竖直方向参数化。多边形的支撑函数在每段为 $t$ 的仿射函数，圆盘与椭圆的支撑函数为 $\sqrt{1+t^2}/\sqrt3$ 和 $\sqrt{a^{2m}+b^{2m}t^2}/\sqrt3$。在支持顶点变化处和 $h_D-h_E$ 的零点处分段。若两支撑函数相同，$g\in D$ 已保证该方向的不等式。在分母为正的每个开区间，比较比值的驻点值与两端单侧极限，包含无穷远端。常值区间任选一点即可。非常值代数分支的驻点有限。消去根式后隔离实根，再代回原方程排除增根。这样也涵盖比值未定义的相切方向。
:::

## 八份输入、十份输出

此时 $g=(16/81,1/81)$。$D$ 的顶点为 $(0,1),(\pm2/3,-1/3)$。缩放之前，$C_{18}$ 的顶点为 $(\pm1,-1),(\pm1/3,1/3)$。取方向 $w=(2,1)$，可算出 $h_D(w)=1$、$h_E(w)=7/27$、$w\cdot g=11/27$，故支撑不等式给出 $p\le(1-11/27)/(1-7/27)=4/5$。

下界取 $e=(32/243,-1/243)\in E$ 和 $d=(112/243,19/243)\in D$，后者位于边 $2d_1+d_2=1$ 上。代入即得 $g=d/5+4e/5$。这就达到上界，确定了最优概率。

## 两个地址是否属于同一四面体？

把 Klein64 的一个地址写成立方体顶点的有序对 $(v,w)$。发送者分别制备 $n$ 份顶点 $v$ 和 $m$ 份顶点 $w$ 的相同纯量子比特，所有比特经历同一个任意未知旋转，接收者没有额外参考系统。记两个顶点坐标符号的汉明距离为 $d$。两个四面体符号之积为 $(-1)^d$，故 $d$ 为偶数恰表示两顶点同属一个四面体。

::: {.theorem #thm-klein64-relative-parity title="无参考系时读取两个四面体符号的奇偶关系" status="written-proof" proof="pf-klein64-relative-parity" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Relative tetrahedral parity" request="https://github.com/the-omega-institute/trureturing-requests/issues/1545"}
对任意有限的 $n,m\ge1$，要求零误报的奇偶测量在全部 64 个地址上都只能报告「无法判定」。若每次必须作答，最坏情形的最优正确率超过 $1/2$ 当且仅当两组各有至少三份。$n=m=3$ 时它等于 $94/185$；当 $\min(n,m)$ 趋于无穷时，它趋于一。
:::

::: {.proof #pf-klein64-relative-parity}
旋量重叠的模方为 $c=1-d/3$。对共同旋转取平均，测量在最坏输入上的保证仍然成立。自旋 $n/2$ 与 $m/2$ 的耦合没有重数，故平均后的测量等价于先读取总自旋 $J=(n+m)/2-k$，再随机作答，这里 $0\le k\le\min(n,m)$。只要两个顶点是不同射线，每个扇区都有正概率。到该扇区的等变映射用交错行列式收缩 $k$ 对旋量，再对剩余旋量作对称化，得到非零的 $[v,w]^k\operatorname{Sym}(v^{\otimes(n-k)}\otimes w^{\otimes(m-k)})$。距离一和距离二奇偶相反，且都能进入每个扇区。因此，平均后两个确定报告的效应都在信号空间上为零。原效应为正，而平均保持它在该空间上的迹，故原效应也为零。[相对自旋测量](https://doi.org/10.1103/PhysRevA.70.032321)

若必须作答，在每个扇区取平均回答 $b_k\in[-1,1]$，其中 $+1$ 表示偶数距离。沿副本较多的一组取量子化轴。在较小的一组 $s=\min(n,m)$ 份中，下自旋数为 $\ell$ 的概率是 $\binom{s}{\ell}c^{s-\ell}(1-c)^\ell$。不同的 $\ell$ 对应不同的总磁量子数，计算各扇区概率时互不干涉。因此平均回答是 $c$ 的至多 $s$ 次多项式。若四个距离的正确率都超过 $1/2$，该多项式必须在 $1,2/3,1/3,0$ 四点严格交替变号，至少有三个不同实根。$s\le2$ 时等概率猜测达到 $1/2$。

设 $n\ge m$。把二项概率乘以相应 Clebsch–Gordan 系数的模方，第 $k$ 个扇区在重叠模方为 $c$ 时的概率为
$$
A_k(c)=\sum_{\ell=k}^{m}\binom m\ell c^{m-\ell}(1-c)^\ell\,
\frac{(n+m-2k+1)\,(m-k)!\,n!\,\ell!\,(n+m-k-\ell)!}{(n+m-k+1)!\,k!\,(n-k)!\,(m-\ell)!\,(\ell-k)!}.
$$

两组各三份时，扇区概率矩阵的行按 $d=0,1,2,3$ 排列，列按 $k=0,1,2,3$ 排列。以上二项概率乘以相应的 Clebsch–Gordan 系数模方，得到
$$
A=\begin{pmatrix}1&0&0&0\\61/108&37/108&1/12&1/108\\34/135&11/27&4/15&2/27\\1/20&1/4&9/20&1/4\end{pmatrix},\qquad B=\operatorname{diag}(1,-1,1,-1)A.
$$
取 $b=(3/185,-1/5,349/555,-1)^T$ 得 $Bb=(3/185)\mathbf1$。又取概率向量 $\lambda=(19,63,72,31)^T/185$，有 $\lambda^TB=(0,0,0,-3/185)$。故任何 $b$ 的最坏带符号偏差至多为 $3/185$，上述决策恰好达到，对应正确率 $(1+3/185)/2=94/185$。多余的副本可弃置。要证明极限，对每对比特作交换测试，其反对称结果的概率为 $d/6$。四个候选均值相隔 $1/6$；做 $s$ 次独立测试后选取距样本均值最近者，由 Hoeffding 不等式，错误率至多为 $2\exp(-s/72)$。
:::

## 从 64 个地址无误读出八类 {#sec-klein64-eight-orbit-readout}

每个顶点有十二份副本时，八个线性无关的地址之间仍有非零内积。允许测量回答「无法判定」时，无误识别单个顶点的最优最坏成功率是 $20/27$，无误识别两个独立制备的地址所成的有序对则是 $400/729$。推导如下（手工推导）。无误识别以成功率 $p_v$ 报告顶点 $v$，等价于 $\operatorname{diag}(p_v)\preceq G$，其中 $G$ 是八个码字的 Gram 矩阵。每个 $p_v\ge p$ 时有 $pI\preceq G$，反过来取全部 $p_v=p$ 即可，故最优值是 $G$ 的最小特征值。$729G$ 的特征值为 $924,792,664,540$，重数为 $1,3,3,1$，所以该值为 $540/729=20/27$。两个独立寄存器的 Gram 矩阵为 $G\otimes G$，其最小特征值为 $(20/27)^2=400/729$。若只知道两寄存器的标签可同时置换，八类地址读出的最优成功率约为 $0.7219163$。

分别制备[第 39.11 节](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-reversible-cube-code)的两个十二份码字。每个顶点带有一个四面体符号和一个四元集合中的标签。两寄存器共用一套标签；若标签可以同时作任意置换，能区分的只有两个符号和标签是否相同，共八类。测量可以回答「无法判定」，一旦作答就须在每个输入上判对整个类别。

::: {.theorem #thm-klein64-eight-orbit-optimum title="八类有序地址的最优无误读出" status="written-proof" proof="pf-klein64-eight-orbit-optimum" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Exact unambiguous readout of eight address classes" request="https://github.com/the-omega-institute/trureturing-requests/issues/1539"}
允许无结果时，最坏输入上的最优成功概率等于下文实对称 $2\times2$ 矩阵 $F$ 的较小特征值 $P$，且 $0.721916300268<P<0.721916300269$。
:::

::: {.proof #pf-klein64-eight-orbit-optimum}
十二份编码中，同符号的单寄存器 Gram 对角元为一，异标签内积为 $b=1/729$。异符号时，同标签内积为零，其余为 $a=64/729$。对两寄存器独立翻转符号作平均，四种符号对共用同一个 $16\times16$ 半正定成功块 $S$，相等与不等标签之间的成功块为零。对两个符号作傅里叶变换，失败 Gram 半正定等价于对 $e,f=\pm1$ 均有 $S\preceq H_e\otimes H_f$，其中 $H_e=(1-b)I+b\mathbf 1\mathbf 1^T+ea(\mathbf 1\mathbf 1^T-I)$。反过来，把成功和失败 Gram 分解成向量，附上互相正交的结果标志，再延拓等距映射，即可对原先 64 个码字实施测量。

再对同时置换四个标签与交换寄存器作平均。四个相等标签对分解为常数线和三维标准表示。六个对称的不等标签对分解为常数、标准和二维表示。六个反对称的不等标签对分解为标准表示及其符号扭转，各为三维。令 $A,B$ 为相等、不等两个常数分量的成功特征值，$C,D,E$ 为相等、对称不等、反对称不等三个标准分量的成功特征值。其余两分量均可取最大值 $M=u_+^2$。相等、不等输入的成功率分别为 $(A+3C)/4$ 和 $(B+3D+3E+5M)/12$，其中 $(l_+,l_-,u_+,u_-)=(924,540,664,792)/729$ 为 $H_\pm$ 在常数与标准分量上的特征值。

令 $h=(l_eu_f+u_el_f)/2$、$z=(l_eu_f-u_el_f)/2$。从张量基换到上述类别基后，常数及标准分量的上界矩阵为
$$
U=\tfrac12\begin{pmatrix}1&\sqrt3\\\sqrt3&-1\end{pmatrix},\quad W=\begin{pmatrix}1/\sqrt2&1/\sqrt2&0\\1/\sqrt2&-1/\sqrt2&0\\0&0&1\end{pmatrix},\quad T_{ef}=U^T\operatorname{diag}(l_el_f,u_eu_f)U,\quad N_{ef}=W^T\begin{pmatrix}h&0&z\\0&u_eu_f&0\\z&0&h\end{pmatrix}W.
$$

取 $J=\operatorname{diag}(1/2,1/(2\sqrt3))$、$K=\left(\begin{smallmatrix}\sqrt3/2&0\\0&1/2\\0&-1/2\end{smallmatrix}\right)$，定义 $F=J^TT_{--}J+K^TN_{+-}K+\operatorname{diag}(0,5M/12)$。对任一单位向量 $w=(x,y)^T$，用 $Jw$ 和 $Kw$ 分别检验两项半正定余量，得到 $x^2 q_{\rm eq}+y^2 q_{\rm neq}\le w^TFw$。右侧取最小即给出上界 $P$。

取其较小特征值的特征向量 $w=(1,r)^T$，其中 $r=(F_{11}-P)/(-F_{12})$。令 $(A,B)=(T_{--}Jw)/(Jw)$、$(C,D,E)=(N_{+-}Kw)/(Kw)$，除法逐坐标进行。特征方程给出 $q_{\rm eq}=q_{\rm neq}=P$。为检验原先 64 输入上的可行性，下表在各上界矩阵中减去相应对角成功矩阵，列出顺序主子式乘 $10^4$ 后的向下取整值。末项为零的两处由余量分别消去 $Jw$ 和 $Kw$ 精确保证。各低阶顺序主子式为正，因此由 Schur 补可知全部失败块半正定。交换两个符号只需用 $\operatorname{diag}(1,1,-1)$ 共轭标准块。成功特征值均为正，乘 $10^4$ 后向下取整依次为 $6938,4789,7312,7745,5708$。

| $ef$ | $T_{ef}$ | $N_{ef}$ |
| --- | --- | --- |
| $++$ | 3299, 1948 | 2607, 303, 177 |
| $+-$ | 2829, 1332 | 2764, 641, 0 |
| $--$ | 3285, 0 | 2612, 217, 50 |

用有理区间代入上述矩阵即可复核各个整数界。对有理端点 $c/d$ 的平方根，取 $j=\lfloor\sqrt{\lfloor10^{32}c/d\rfloor}\rfloor$，用区间 $[j,j+1]/10^{16}$ 包住它，得到 $2.080428166<r<2.080428167$。由此重建的 Gram 达到上界。
:::

该最优概率在 $\mathbb Q$ 上的代数次数为八。证明如下（手工推导）。记 $u=F_{11}$、$v=F_{22}$、$w=F_{12}$，展开定义得
$$
u=\frac{19907}{19683},\qquad v=\frac{1455539-139968\sqrt2}{1594323},\qquad w=\frac{-2331+268\sqrt3-2592\sqrt6}{59049}.
$$
$P$ 是 $q(x)=x^2-(u+v)x+uv-w^2$ 的根，系数在 $K=\mathbb Q(\sqrt2,\sqrt3)$ 中。在素数 $71$ 处取 $\sqrt2\mapsto12$、$\sqrt3\mapsto28$，则 $(u,v,w)\mapsto(15,67,17)$，判别式 $(u-v)^2+4w^2\mapsto26$。$26$ 不是模 $71$ 的平方剩余，故 $q$ 在 $K$ 上不可约。改变 $\sqrt2$ 的符号会改变一次项系数，只改变 $\sqrt3$ 的符号会改变常数项，因此 $q$ 的四个共轭两两不同，且都在 $K$ 上不可约。$P$ 在 $\mathbb Q$ 上的极小多项式被这四个二次式整除，而四者之积的系数为有理数，所以次数恰为 $8$。

## 用有限量子参考态读取四面体符号

将立方体的八个顶点按三个坐标符号之积分成两个正四面体。发送者从某个顶点制备 $n$ 份相同的纯量子比特，另发送 $r$ 个参考比特。参考态独立于顶点，接收者没有与它预先纠缠的辅助系统。两组比特经历同一个任意未知旋转 $U\in SU(2)$。接收者可以报告正号、负号或「无法判定」。每个顶点、每种朝向都要求错误概率为零。以下成功率取所有顶点和朝向中的最小值。

::: {.theorem #thm-klein64-quantum-reference title="未知朝向下的四面体符号读出" status="written-proof" proof="pf-klein64-quantum-reference" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, A finite reference for the tetrahedral sign" request="https://github.com/the-omega-institute/trureturing-requests/issues/1542"}
若双方可以共享一个独立于信号、用来选择参考态的经典随机标签，成功率为正当且仅当 $n\ge4$ 且 $r\ge4$。在 $r=4,\ n\ge4$ 时，最优成功率为
$$
p_{n,4}=\frac{n-3}{6(n+1)}.
$$
若每次发送同一个固定参考态，且接收者没有外部制备标签，成功率为正当且仅当 $n\ge4$ 且 $r\ge6$。在 $(n,r)=(4,6)$，最坏输入上的最优成功率为 $1/30$。
:::

::: {.proof #pf-klein64-quantum-reference}
固定一个报告符号，记另一四面体的四个禁报顶点为 $F$，单位旋量为 $\psi_i$。取相应测量效应平方根的一行 $\langle M|$ 和参考态的一个纯分量 $\eta$。对二分量向量 $y$ 与复二阶方阵 $g$，振幅 $f(y,g)=\langle M,y^{\otimes n}\otimes g^{\otimes r}\eta\rangle$ 是双次数 $(n,r)$ 的多项式。对每个 $i\in F$，无误性给出 $f(g\psi_i,g)=0$ 在 $SU(2)$ 上成立。其 Zariski 闭包是 $SL_2(\mathbb C)$，因为李代数 $\mathfrak{su}(2)$ 的复线性张成是 $\mathfrak{sl}_2(\mathbb C)$，且后一个群连通。由齐次性，该等式对所有可逆 $g$ 成立。在行列式 $[y,g\psi_i]=\det(y,g\psi_i)$ 的零集上，可逆 $g$ 对应稠密部分，在那里 $y$ 与 $g\psi_i$ 共线。这个行列式不可约，不同顶点给出的因子互不相伴。因此
$$
f(y,g)=Q_F(y,g)h(y,g),\qquad Q_F(y,g)=\prod_{i\in F}[y,g\psi_i].
$$
非零振幅要求 $n,r\ge4$。错误概率是非负项之和，故此论证也适用于混态的每个正权分量。对于连续的经典随机标签，先在可数稠密的旋转集合上取共同的满测度标签集，再用连续性推广。

写 $s_F=\operatorname{Sym}(\bigotimes_{i\in F}\psi_i)$，其中对称化取排列平均。令 $g=u\alpha^T$。上述等式的左边变成 $\langle M,y^{\otimes n}\otimes u^{\otimes r}\rangle(\alpha^T)^{\otimes r}\eta$，右边含因子 $[y,u]^4\prod_i(\alpha^T\psi_i)$。当 $r=4,5$ 时，$h$ 对矩阵元至多一次。非零的 $h$ 不会在所有秩一矩阵上恒为零，因这些矩阵张成整个矩阵空间。因此，能在某个分量上成功的一行有非零的左侧测量因子。固定使这个因子非零的 $y,u$，对参考态的每个纯分量，其二元多项式 $(\alpha^T)^{\otimes r}\eta$ 都被禁报四次式整除，恒零的多项式也满足此条件。若同一参考态能报告两个符号，则每个分量的多项式都被两个互素四次式的积整除，而成功的分量至少有一个非零多项式。这与 $r<8$ 矛盾，排除了 $r=4,5$ 的固定态。

当 $r=4$ 时 $h=h(y)$。秩一矩阵等式分离变量，迫使成功分量的对称投影正比于 $s_F$。相应测量行限制在两组对称张量上，其多项式为 $[y,u]^4h(y)$ 的常数倍。这些多项式恰构成总自旋 $J=(n-4)/2$ 的子空间 $W$：乘以不变的行列式四次方把次数 $n-4$ 的二元式等变地嵌入两组对称幂，而这一自旋在张量积分解中只出现一次。对 $u$ 极化，代入 $g^{\otimes4}s_F$，所得是完整的 $Q_F(y,g)h(y)$，比例系数已经由秩一等式确定。因此成功振幅完全由这两个投影给出。所有行的效应之和至多为恒等算子，投影后的效应至多为 $W$ 的正交投影 $P_W$。取单位参考态 $s_F/\|s_F\|$ 并测量 $P_W$ 即可达到此界。

取待报告顶点作量子化轴。信号的磁量子数是 $j=n/2$，只有参考态的 $m=-2$ 分量能进入 $J=j-2$。由旋转不变性，对参考系统取偏迹得到 $\operatorname{tr}_{\rm ref}P_W=(n-3)I/(n+1)$。故该分量被接收的概率系数是 $(n-3)/(n+1)$。若 $v_i$ 为禁报顶点的单位 Bloch 向量，用球面均匀概率和自旋二的相干态恒等分解可得
$$
\|s_F\|^2=\frac5{16}\int_{S^2}\prod_i(1+x\cdot v_i)\,d\mu(x)=\frac19.
$$
乘积中二次项、四次项的均值分别为 $-2/3,1/45$，奇次项均值为零。待报告顶点与禁报顶点的行列式模方依次为 $1,1/3,1/3,1/3$。因此归一化参考态落入 $m=-2$ 的概率为 $(1/27)/(1/9)=1/3$。在一个经典分支上只能报告一个符号。等概率选取要检测的符号即达到公式，对两类取等权平均给出相同的上界。$n=4$ 时 $P_W$ 是自旋二单态投影，成功率为 $1/30$。

六个参考比特的自旋二表示出现 $\binom61-\binom60=5$ 次。旋转在重数空间上作用为恒等。取其中两个正交向量，分别配上两种归一化四次式参考态，再以等幅叠加制成同一个纯态。接收者测量重数标签，然后在自旋二因子与四份信号上作相应的单态检测。这在所有顶点和朝向上均给出 $1/30$。多余比特可弃置。

为证明上界，对共同旋转平均测量，并在固定参考态的每个纯分量 $\eta$ 上估计八顶点的均值。总自旋 $J$ 的成功效应在重数空间上的每一行都给出映射 $L:V_2\to V_J$，其中 $V_2$ 为四份信号的自旋空间。四个禁报旋量的四次幂张成一个超平面，故 $L=hf^*$，$f$ 为该超平面的单位法向。两条符号线分别承载 $V_2|_{A_4}=1'\oplus1''\oplus3$ 中的两个非平凡一维特征标。任一可报告顶点与对应法向的内积模方为 $1/3$。

记 $\eta_j$ 为参考态的自旋 $j$ 分量，$c_j$ 为该行的对应部分。Clebsch–Gordan 正交关系给出 $\|\Pi_jL\|_{HS}^2=(2J+1)\|(I\otimes\langle c_j|)\eta_j\|^2/(2j+1)$。对自旋 $j$ 的一组正交基求平方范数之和即为投影的秩 $2J+1$，由此确定系数。$hf^*$ 的最高自旋分量为两个二元形式之积，有效行的该分量非零。六参考比特的最高自旋是三，故只有 $J=0,1$ 有贡献。自旋零的各行在参考态自旋二的两条正交特征标线上合计至少占用 $5\sum\|h\|^2$ 的权重。

当 $J=1$ 时，自旋三在参考态中仅有一个副本。其六次式须被禁报四次式整除。两个符号的四次式互素，故只能有一个符号有贡献，且所有二次因子 $h$ 成比例。可将这些行合成范数至多为一的一行 $c$，保持有效范数的平方和。$V_1$ 限制到 $A_4$ 是不可约表示，所以对自旋 $j$ 投影取偏迹，得到 $\|\Pi_j(hf^*)\|^2_{HS}=(2j+1)\|h\|^2/15$，其中 $j=1,2,3$。$j=2$ 投影落在三维四面体分量中，与自旋零的行所占的两条特征标线正交。记 $p_1,p_3$ 为参考态在自旋一、三的权重，$p_{2,3}$ 为在上述三维分量的权重。由 Cauchy–Schwarz 不等式，
$$
\sqrt5\,\|h\|=\sum_{j=1}^3\|(I\otimes\langle c_j|)\eta_j\|\le\sqrt{p_1+p_{2,3}+p_3}.
$$
合并自旋零和自旋一所得的界便有 $5\sum\|h\|^2\le1$。每行只在八个顶点中的四个上有贡献，且内积模方为 $1/3$，故八顶点的平均成功率至多为 $1/30$。由正性并对纯分量取平均，同一界也适用于混合参考态。
:::

::: {.corollary #cor-klein64-full-vertex-reference title="用有限参考态识别完整顶点" status="written-proof" proof="pf-klein64-full-vertex-reference" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Identifying the full vertex with a finite reference" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
在共同未知旋转下，若要无误识别具体的立方体顶点，接收方已知独立的参考制备标签时，最坏成功率为正当且仅当信号数 $n\ge7$、参考比特数 $r\ge7$。当 $r=7$ 时，最优成功率为 $35(n-6)/(369(n+1))$。只允许单一固定参考态时，正成功率阈值是 $n\ge7$、$r\ge8$。在 $r=8$ 时，下述八端口协议可达到 $(n-6)/(729(n+1))$。当 $(n,r)=(7,8)$ 时，该乘积参考态达到 $1/5832$，而在所有固定参考态中优化所得的精确最优成功率为 $5/198$。
:::

::: {.proof #pf-klein64-full-vertex-reference}
对每个待报告的顶点 $v$，有七条禁报射线。对应七个不同的行列式因子整除其成功振幅，故 $n,r\ge7$。在 $r=7$ 时，余因子只依赖信号旋量。前面的秩一代入与极化论证迫使参考态的对称分量位于 $s_v=\operatorname{Sym}(\bigotimes_{i\ne v}\psi_i)$ 张成的线上，且成功行位于最低总自旋 $(n-7)/2$。此时每个固定制备至多检测一个顶点；两个不同报告将要求某个有效分量的非零七次参考多项式在全部八个根上都为零。

取 $v$ 为北极。南极以及两组三个方位角相差 $120^\circ$ 的顶点给出参考多项式
$$
\frac{Y(2\sqrt2X^3+Y^3)(X^3-2\sqrt2Y^3)}{27}=\frac{2\sqrt2X^6Y-7X^3Y^4-2\sqrt2Y^7}{27}.
$$
由 $\|X^{7-k}Y^k\|^2=1/\binom7k$ 得 $\|s_v\|^2=(8/7+49/35+8)/729=41/2835$。归一化前极端分量的系数模方为 $8/729$，故归一化后的权重是 $280/369$。最低总自旋投影的偏迹给出因子 $(n-6)/(n+1)$。带制备标签的每个分支检测一个顶点。均匀选取八个分支即可达到由八顶点平均给出的最坏成功率上界，所得最优值在 $n=7$ 时为 $35/2952$。

固定参考态可选八个顶点旋量按已知次序排列的张量积。接收方均匀猜测 $v$，丢弃相应参考端口，再将其余七个比特投影到对称幂。此步以 $41/2835$ 的概率成功，制备出 $s_v/\|s_v\|$。随后的最低总自旋检测给出所述可达率，且不会误报顶点。

在 $n=7$ 时，保留八参考比特的自旋三与自旋四两个分量之间的相干性，可以求出固定参考态的精确最优值。记 $\hat s_v=s_v/\|s_v\|$，令 $f_v^*$ 为消去七个禁报信号的单位余向量。在自旋对偶下它对应 $\hat s_v$，且 $|f_v^*(\psi_v^{\otimes7})|^2=280/369$。对共同旋转平均 POVM 后，在一个纯参考分量上，成功效应在重数空间的每一行给出有效映射 $L=hf_v^*:V_{7/2}\to V_J$。其最高自旋投影为两个二元形式之积，自旋等于 $J+7/2$。参考态最高自旋为四，故 $J=1/2$。

自旋四的重数为一。因此，每条有效行的最高自旋投影都与参考态的自旋四八次式成比例，且该式被七次式 $\hat s_v$ 整除。对在每个顶点上均有正成功率的混合态，为每个顶点选一条在某个纯分量上成功的行。它在自旋四重数空间上的标量系数非零，因而在*每个*具有非零自旋四部分的纯分量上都有非零最高自旋投影。正性保证每个纯分量自身都无误报，所以它的八次式同时被全部八个七次式整除，只能与八个顶点形式的乘积成比例。这就迫使 $h$ 与缺少的旋量 $h_v=\psi_v$ 成比例。没有自旋四部分的分量不给出成功结果。

令 $t=\|\Pi_4(h_v\otimes\hat s_v)\|^2$。用北极旋量 $X$ 乘上文未归一化的七次式，所得八次式的范数平方为 $(8/8+49/70+8/8)/729=1/270$，因此 $t=(1/270)/(41/2835)=21/82$。按自旋二分之一输出的 Clebsch–Gordan Hilbert–Schmidt 归一化取
$$
y_v=\bigl(\sqrt{7/2}\,\Pi_3(h_v\otimes\hat s_v),\ \sqrt{9/2}\,\Pi_4(h_v\otimes\hat s_v)\bigr),\qquad H=\sum_v y_vy_v^* .
$$
把纯参考分量在这两个自旋空间的系数写为 $B=\operatorname{diag}(B_3,B_4)$，各块从重数空间映到相应自旋空间。同一顶点的有效行成比例，可合并为一行。八个重数列构成收缩映射 $C=(c_v)_v$，满足 $Bc_v=k_vy_v$。这是因为上述投影迹公式给出自旋 $j$ 的部分收缩的范数平方为 $(2j+1)\|\Pi_jL\|_{HS}^2/2$。于是 $\sum_v|k_v|^2y_vy_v^*\preceq BB^*$ 且 $\operatorname{tr}BB^*\le1$。八列 $y_v$ 等范数，取迹就把每个有效分量在八顶点上的平均成功率限制在 $(280/369)/\operatorname{tr}H$ 以下。混合态也服从同一上界。

为达到上界，给各旋量一致定相，使所有自旋四投影等于同一个八次式。对任何面法轴，八个顶点排成上下两个四点环，相应八次式中只出现指数 $0,4,8$，因而每个绕面法轴的四分之一转都固定此式。这样，自旋三分量之和也必须是立方体保向旋转的不变向量。在三次调和多项式模型中，坐标半转的不变量只有 $xyz$ 的倍数，但四分之一转使它变号。因此该和为零，$H$ 的交叉块消失。两对角块的秩分别至多为七与一，可装入八参考比特的自旋三与自旋四重数空间，其维数正是 $7$ 与 $1$。选取单一纯参考态满足 $BB^*=H/\operatorname{tr}H$。记 $Y$ 的列为 $y_v$，由极分解可选收缩映射 $C$ 满足 $BC=Y/\sqrt{\operatorname{tr}H}$。在总自旋 $1/2$ 上以其各列为测量行，并把互补效应归为失败，每个顶点的成功率均为
$$
\frac{280/369}{\operatorname{tr}H}=\frac{280/369}{4[7+2(21/82)]}=\frac5{198}.
$$
:::

## 无误读出全部 64 个有序地址 {#sec-klein64-full-ordered-readout}

::: {.theorem #thm-klein64-ordered-address-reference title="完整有序地址的参考态与标签阈值" status="written-proof" proof="pf-klein64-ordered-address-reference" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Reference and label thresholds for full ordered addresses" request="https://github.com/the-omega-institute/trureturing-requests/issues/1601"}
把一个胞写成立方体顶点的有序对 $(v,w)$，每端各发七份相同的顶点态。两个信号寄存器和独立制备的参考态经历同一未知旋转。要求每个地址都有正概率被正确读出，允许拒答，误报概率为零。参考量子位少于 $14$ 个时，任何独立的制备标签都无法满足要求。其余三个临界值如下。

| 参考量子位数 | $14$ | $15$ | $16$ |
|---|---:|---:|---:|
| 最少制备标签种数 | $36$ | $8$ | $1$ |

一般地，对 $h$ 个有序端点令 $N=7h$。在 $N$ 个参考量子位上最少需要 $\binom{h+7}{7}$ 种标签。在 $N+1$ 位上，最小值等于覆盖所有大小为 $h$ 的多重集所需的大小为 $h-1$ 的子多重集数，每个待覆盖多重集必须包含至少一个选中的子多重集。对 $h\ge2$，单个固定参考态所需的最小位数恰为 $N+2$。
:::

::: {.proof #pf-klein64-ordered-address-reference}
用 $\ell_i$ 表示八个顶点的线性自旋式，$O=\prod_i\ell_i$，$s_i=O/\ell_i$。每端的七份态构成八维空间的一组基，$s_i$ 在约定的对偶坐标中给出第 $i$ 个倒易向量。对任一纯制备分量，报出元组 $I$ 的成功测量行必须消去其余所有基向量。因此它是 $u_J f_I^*$，其中 $u_J$ 属于总自旋 $J$，$f_I$ 为各端倒易向量的张量积。限制到信号的最高自旋 $N/2$ 得到多项式 $S_I=\prod_{i\in I}s_i$（按出现次数计因子）。在此行的最高自旋投影中，Clebsch–Gordan 乘法给出非零的 $u_JS_I$，次数为 $N+2J$，必须由参考态的自旋 $N/2+J$ 提供。这就是[@cor-klein64-full-vertex-reference]证明中单端点测量行的多端点形式。

参考位数 $r<N$ 时该自旋不可用。在 $r=N,N+1$ 时，奇偶性分别迫使 $J=0,1/2$。最高参考自旋和上述最高耦合的重数都是一。对给定标签，选一个最高分量非零的纯成分。任一成功行在这里的耦合系数非零，作用于这个成分时仍非零。各成分的误报概率皆非负，因此共同的最高参考多项式须被每个可报告地址的 $S_I$ 整除。记 $n_i(I)$ 为字母 $i$ 的出现次数，报告族 $\mathcal A$ 的最小公倍式次数为 $8h-\sum_i\min_{I\in\mathcal A}n_i(I)$。在 $r=N$ 时，同一标签只服务于同一个多重集的排列。在 $r=N+1$ 时，该标签的全部元组共享一个大小为 $h-1$ 的子多重集。

为达到下界，对标签中每个指定顶点制备一个七位定向参考态。在 $r=N+1$ 时再加一个能读出任意顶点的固定八位参考态。接收者随机排列各参考态与有序信号寄存器的配对，只在所有局部测量都成功时才按原寄存器次序报告。每个含指定子多重集的元组都至少有一种正确配对。让每种标签均以正概率出现即可。对两个端点，八个 $(i,i)$ 强制选全八个单点。对三个端点，八个 $(i,i,i)$ 强制选全八个重复对；其余 $28$ 条简单边中，未选边须组成无三角形图。八顶点无三角形图最多有 $16$ 条边，完全二部图 $K_{4,4}$ 取到等号。因此三端点在 $21,22,23$ 位上的标签数依次为 $120,20,1$。

最后，在 $r=N+2$ 位时，信号的每个自旋 $\ell$ 在参考态中都有至少 $d_\ell=2\ell+1$ 个重数坐标。令 $j=r/2-\ell\ge1$，重数除以 $d_\ell$ 等于 $\binom r{j-1}/j\ge1$。在各自旋与同维重数空间之间取最大纠缠态，按振幅 $d_\ell/\sqrt{\sum d_\ell^2}$ 相干叠加。将信号与参考态投影到总自旋零，并保留不同 $\ell$ 对应的全部重数坐标。归一化单态收缩和最大纠缠态分别贡献 $1/\sqrt{d_\ell}$，故各块以同一振幅传入旋转不变的寄存器。随后对完整张量积基使用充分缩小的倒易投影即可无误读出。两端点的传送成功率为 $1/680$，还需乘末级读出的成功率。用两个独立的最优八位参考态，则每个地址的正确率均为 $(5/198)^2$。下文给出十四位带标签参考的精确成功率。下文给出固定十六位参考的最优率区间。
:::

::: {.theorem #thm-klein64-fourteen-tagged-rate title="十四个带标签参考量子位的最优地址成功率" status="written-proof" proof="pf-klein64-fourteen-tagged-rate" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Sharp tagged fourteen-qubit address readout" request="https://github.com/the-omega-institute/trureturing-requests/issues/1601"}
两个端点各给七份相同的信号量子位。独立于地址的十四位参考态可以带制备标签，信号与参考共同旋转。允许拒答且要求零误报时，对全部 64 个有序地址能保证的最优正确概率为
$$
 p_{14}=\left(\sum_{M}t_M^{-1}\right)^{-1}
       =0.0002886053736436839282762103478326344739\ldots .
$$
求和遍及 36 个无序顶点对 $M=\{i,j\}$，含重复顶点。取单位倒易七次式 $s_i,s_j$，令 $q_\ell=\|\Pi_\ell(s_i\otimes s_j)\|^2$，其中 $\Pi_\ell$ 投影到自旋 $\ell$。记 $A$、$B$ 分别为 $\sqrt{(2\ell+1)q_\ell}$ 在奇、偶自旋上的和，则 $t_M=(280/369)^2/[(2-\delta_{ij})(A^2+B^2)]$。
:::

::: {.proof #pf-klein64-fourteen-tagged-rate}
由上一定理，每个有非零报告的制备标签只服务一个无序对，且只有总自旋零扇区能报告。两个自旋 $7/2$ 的信号中，每个 $\ell=0,\ldots,7$ 各出现一次。交换端点给该扇区乘以 $(-1)^{7-\ell}$。设纯参考在各自旋上的权重为 $b_\ell$。单态收缩贡献 $1/\sqrt{2\ell+1}$，参考系数算符的范数至多为 $\sqrt{b_\ell}$。因此要产生该方向，测量行在此扇区的最小逆像范数平方至少为 $(2\ell+1)q_\ell/b_\ell$。沿目标方向取秩一参考分量即可取等。零权重扇区只可省去 $q_\ell=0$ 的项。

当 $i\ne j$ 时，两条最小范数逆像由上述符号酉变换互换。对成功系数作交换平均保持可行，故任意两方向成功率之和至多为均衡最优值的两倍。均衡时，将两行相加、相减，测量约束就分别落在奇、偶自旋上，并各带因子二。Cauchy–Schwarz 给出两类最优总权重之比 $A^2:B^2$，在类内取 $b_\ell\propto\sqrt{(2\ell+1)q_\ell}$。若 $i=j$，只有一行且全为奇自旋。每个端点的倒易重叠平方为 $280/369$，这给出式中的 $t_M$。对纯分量平均即得相同混态上界。为使每个有序地址的成功率至少为 $p$，分给 $M$ 的标签总概率至少是 $p/t_M$。逐对取等便得到所述调和公式。

相同、相邻、面对角和对跖四类各有 $8,12,12,4$ 对，每类的 $t_M$ 依次约为 $0.01689923,0.00920923,0.00924211,0.01025378$。在两个七次式的乘积上用总自旋 Casimir 的谱投影计算 $q_\ell$，四类的全部权重均为有理数。[可重跑的有理投影和平方根区间](https://github.com/the-omega-institute/trureturing-experiments/tree/71c94a43e70a05debd9bcece77f2fc4a46a414e1/experiments/klein64-tagged-address-readout)
:::

::: {.theorem #thm-klein64-fifteen-address-rate title="十五位参考的同时配对与对角胞极限" status="written-proof" proof="pf-klein64-fifteen-address-rate" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Simultaneous pairings and the diagonal limit with fifteen reference qubits" request="https://github.com/the-omega-institute/trureturing-requests/issues/1601"}
两个有序端点各发送七份信号。允许十五个参考量子位以及读者可见的独立制备标签，要求全部 $64$ 个输入上零误报。记 $p_{15}$ 为在所有胞上最大化的最坏正确率，$p_{\rm diag}$ 为在同一零误报要求下仅对八个对角胞计算并最大化的最坏正确率。则
$$
\frac{19600}{34448733}\le p_{15}\le p_{\rm diag}
=\frac{(280/369)^2}{8\min\{C(-1),C(1)\}^2}.
$$
下界约为 $0.0005689614187$，上界约为 $0.0026642134809$。下面给出 $C$ 的根式。允许任意多种可见标签时，精确最优率仍开放。下文将恰有八种标签时的最优率确定到小数点后九位。
:::

::: {.proof #pf-klein64-fifteen-address-rate}
保留七位定向参考 $C$ 与八位通用参考，均匀选取 $C$ 拟认证的顶点。设 $A,B$ 为两个有序信号寄存器。将 $C$ 分别与 $A$、$B$ 配对的两组成功效应，其和各自受单重态投影 $P_{AC},P_{BC}$ 支配，其余因子上作用恒等。在对称自旋空间，每个单重态都是维数 $d=8$ 的最大纠缠态。在正交基中收缩两次给出 $P_{AC}P_{BC}P_{AC}=P_{AC}/d^2$，从而 $\|P_{AC}+P_{BC}\|=1+1/d$。把两组效应同时乘 $8/9$ 后相加，同一报告的效应合并，余量作为弃答。两种配对各自在每个胞上给出 $(35/2952)(5/198)$，包括对角胞。因此新读出器零误报，在每个胞上达到 $175/328779$，即原率的 $16/9$ 倍。

更高的下界由八种制备给出。固定核心顶点 $i$，取十五个含 $i$ 的有序胞 $I$，令系数 $a_I$ 在 $(i,i)$ 为 $\sqrt2$，其余为 $1$。设 $h_I$ 为另一端点的单位旋量，$f_I$ 为两端单位倒易向量的张量积。在每条 $j=\ell\pm1/2$ 路径组成列矩阵 $Y_{j\ell}$，其第 $I$ 列为 $a_I\sqrt{(2j+1)/2}\,\Pi_j(h_I\otimes\Pi_\ell f_I)$。沿 $j=1/2,\ldots,15/2$ 分配参考质量 $b_j=(24,41,91,131,166,201,223,123)/1000$。低于最高自旋时取 $S_j=10^{-4}I+\sum_\ell Y_{j\ell}Y_{j\ell}^*$，参考态的块矩阵为 $Q_j=b_jS_j/\operatorname{tr}S_j$；最高自旋处取 $b_j$ 乘共同多项式 $O^2/\ell_i$ 的线投影。这些秩均可由十五位的重数实现。全部最小范数预像的 Gram 矩阵为 $H=\sum_{j,\ell}Y_{j\ell}^*Q_j^+Y_{j\ell}$。用 192 位复球算术对 $253I-H$ 消元，十五个对角主元的下端均超过 $1.49$（[区间消元程序](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/klein64-tagged-address-readout/fifteen_core.py)）。故预像列乘 $1/\sqrt{253}$ 后构成收缩，可作为零误报测量。每一非对角胞有两种核心各给一份强度，对角胞由唯一核心给双倍强度。均匀选核心即得全胞率 $(280/369)^2/(4\cdot253)$。

固定一个对角胞 $(i,i)$。记 $f=\hat s_i\otimes\hat s_i$ 为两端的单位倒易向量之积，其在正确输入上的重叠平方为 $(280/369)^2$。任一有效行是 $hf^*$ 的倍数，输出在自旋 $1/2$。同一纯制备的唯一最高自旋多项式迫使各行有相同的输出旋量直线。将行投到参考收缩映射的核的正交补后，它们平行，可合并强度。交换两信号使 $f$ 只含奇自旋 $\ell=1,3,5,7$。以顶点为 $z$ 轴，写 $w_\ell=\|\Pi_\ell f\|^2$，$M_\ell=\langle\Pi_\ell f,J_z\Pi_\ell f\rangle$。三重旋转使横向磁矩为零。对单位 $h$ 置 $t=\langle h,\sigma_z h\rangle$。自旋 $\ell+1/2$ 的投影为 $(\ell+1+\boldsymbol\sigma\cdot\boldsymbol J)/(2\ell+1)$。乘入行归一化因子 $(2j+1)/2$ 后，两个块给出
$$
u_{\ell,+}=\frac{(\ell+1)((\ell+1)w_\ell+tM_\ell)}{2\ell+1},\qquad
u_{\ell,-}=\frac{\ell(\ell w_\ell-tM_\ell)}{2\ell+1},\qquad
C(t)=\sum_{\ell}(\sqrt{u_{\ell,+}}+\sqrt{u_{\ell,-}}).
$$
这八个参考自旋 $j=\ell\pm1/2$ 各不相同。设 $b_j$ 为各块的参考态概率，$u_j$ 表示对应的 $u_{\ell,\pm}$。产生单位强度所需的行范数平方至少为 $\sum_j u_j/b_j\ge C(t)^2$。在每块沿目标取一条重数方向，令 $b_j\propto\sqrt{u_j}$，两处均取等。$C$ 是仿射非负函数的平方根之和，其最小值在区间端点达到。在 $\ell=1,3,5,7$ 的顺序下，
$$
w=(84/1681,4606/55473,15460/65559,151725/240383),\quad
M=(-84/1681,-882/18491,-14460/21853,-995925/240383).
$$
这些数由有限求和得到。以顶点为轴，$\hat s_i$ 在归一化 Dicke 基中的非零系数为 $(v_1,v_4,v_7)=(2\sqrt{2/7},\,-7/\sqrt{35},\,-2\sqrt2)/\sqrt{369/35}$，其中 $v_k$ 的磁量子数为 $7/2-k$。记 $p_{\ell m}=\bigl(\sum_{k+k'=7-m}\langle\tfrac72,\tfrac72-k;\tfrac72,\tfrac72-k'\mid\ell,m\rangle v_kv_{k'}\bigr)^2$，则 $w_\ell=\sum_mp_{\ell m}$、$M_\ell=\sum_mm\,p_{\ell m}$。由此得 $C(-1)\approx5.19759$、$C(1)\approx5.37462$。一条纯制备至多能报告一个对角胞，所以对角最坏率至多为单胞最优率的八分之一。均匀选取八个定向最优制备即达此界。
:::

::: {.theorem #thm-klein64-eight-label-optimum title="十五个参考比特与八种可见标签的最优读出率" status="written-proof" proof="pf-klein64-eight-label-optimum" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Optimal readout with fifteen reference qubits and eight visible labels" request="https://github.com/the-omega-institute/trureturing-requests/issues/1601"}
两个端点各给出七份顶点信号。在共同未知旋转、零误报和恰好八种可见制备标签下，十五个参考量子比特的最优最坏胞成功率满足 $0.000720338408<p_{15,8}<0.000720338484$，四舍五入至小数点后九位为 $0.000720338$。
:::

::: {.proof #pf-klein64-eight-label-optimum}
八个对角胞各需不同的标签。给报告 $(i,i)$ 的标签编号 $i$。若它还报告另一无序对，最高参考多项式必正比于 $O^2/\ell_i$，只能报告端点含 $i$ 的胞，对另一端 $j$ 的输出方向为 $\ell_j$。若某标签仅报告对角，称为孤立标签。两个标签同时孤立，会使连接二者的边无人读出。

先设每个标签均报告非对角胞。对立方体旋转和两个信号寄存器的交换取平均，同一端点的最高参考线保持固定，低自旋重数足以实现平均后的密度块；每一核心仍只需一个制备。每个非对角胞的成功量可在两端均分，对角胞由单一核心承担。取北极核心十五个胞的倒易列组成 $Z$，在信号自旋 $l$、参考自旋 $L=l\pm1/2$ 的块上，列为 $\sqrt{(2L+1)/2}\,\mathrm{CG}_{1/2,l}^{L}(\ell_j\otimes(f_I)_l)$。最高块压缩到指定直线。取 $W=\operatorname{diag}(2,1,\ldots,1)$，对角胞在首位。在 $\bigoplus_{(l,L)}Q_L\succeq ZWZ^*$ 下极小化 $C=\sum_L\operatorname{tr}Q_L$。施密特分解实现这些块，各标签以 $1/8$ 概率选取，故最优率为 $g^2/(4C_{\min})$，其中 $g=280/369$。有理原始和对偶证书给出 $199.832776165<C_{\min}<199.832797031$。

若有一个孤立标签，即使把它的对角报告免费提供，另外七个标签仍须覆盖其余 $63$ 个胞。在每一核心上取正对偶矩阵，使同一参考自旋的对角压缩之和至多为恒等。每个胞向允许报告它的端点收取最小的倒易列二次型值。相加所得总成本超过 $802.7866$，严格超过上述可达成本的四倍，故孤立情形不能改进最优率。证书用 $384$ 位区间核对正定主元和全部 $24$ 个正旋转。[八标签区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/klein64-tagged-address-readout/eight_labels.py)
:::

::: {.theorem #thm-klein64-any-label-optimum title="十五个参考比特与任意有限个可见标签" status="written-proof" proof="pf-klein64-any-label-optimum" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Fifteen reference qubits with any finite number of visible labels" request="https://github.com/the-omega-institute/trureturing-requests/issues/1601"}
两端各发送七个信号比特，共同经历同一未知旋转。要求对全部 64 个有序胞零误报，令 $p$ 为最坏胞的最优正确报告率。允许任意有限个与输入无关的可见制备标签，每个标签可使用十五比特参考混态。则 $0.000722602177<p<0.000722602254$。下述有限半定规划的精确最优值恰需十六个标签。能严格超过八标签成功率的最少标签数为九。最优值四舍五入到小数点后九位是 $0.000722602$，严格超过上文的八标签最优值。
:::

::: {.proof #pf-klein64-any-label-optimum}
对每个顶点各用一个星形制备，对每个重复端点另用一个专属制备。以 $i$ 为中心的星形给每个关联的有序非对角胞分配一个成功单位，给 $(i,i)$ 分配 $2(1-\eta)$ 个单位，其中 $\eta=369922707/10^9$。专属制备补足 $2\eta$ 个单位。合计十六个标签，每个胞都得到两个单位。记 $Z$ 为十五个归一倒易列构成的矩阵，$D=\operatorname{diag}(2(1-\eta),1,\ldots,1)$，专属对角胞的单位成本为 $C_d=\min\{C(-1)^2,C(1)^2\}$。证书中的矩阵满足 $\bigoplus_L Q_L\succeq ZDZ^*$。按参考成本分配标签概率，再用 Schmidt 构造，即得一致成功率 $g^2/[4(\sum_L\operatorname{tr}Q_L+2\eta C_d)]$，其中 $g=280/369$。

为证上界，可公开参考混态的纯分量并沿用原读出。若某个纯标签能报两个不同的无序对，它们必共有顶点 $i$，最高自旋直线必为 $O^2/\ell_i$；即使 $(i,i)$ 沉默也成立。对这些星形，正对偶矩阵给每个胞分配一个成本下界，取该距离类别、两种次序的倒易列二次型的最小值。对角胞再与 $C_d$ 取小，以包括专属对角制备。三个非对角类别的单位成本下界都小于 16。

只报一个非对角无序对的标签可自选单位输出旋量 $h$。由于参考最高自旋的重数为一，所有成功测量行共用这条旋量直线。信号自旋 $l$ 为奇数时，交换端点保持倒易列的投影，两种次序的成功量因而在该块相加。每个 $L=l\pm1/2$ 在这些奇数 $l$ 中仅出现一次。把倒易列视为 $h$ 的线性函数，记其 $2\times2$ Gram 矩阵为 $H_{lL}$。逐块用柯西–施瓦茨不等式，两种有序报告合计每一成功单位的成本至少为
$$
\left(\sum_{l\ {\rm odd},L}\sqrt{h^*H_{lL}h}\right)^2
\ \ge\ \lambda_{\min}\!\left(\sum_{l\ {\rm odd},L}\sqrt{H_{lL}}\right)^2.
$$
三类非对角距离的最小特征值均大于四。验证程序用 $\sqrt{H_{lL}+10^{-12}I}-10^{-6}I$ 给每个平方根取算子下界，再用 384 位区间运算检验正主元。因此同一组成本下界适用于全部纯分量。按各类胞数 $8,24,24,8$ 求和即得总成本下界，用 $g^2$ 除以该和便得所述概率上界。[可复算的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/3fac27087129e5e54674ce0a21cbc73fac543111/experiments/klein64-tagged-address-readout/all_labels.py)

有限优化还给出可以实现的真正最优值。令 $V(d)$ 为仅用每个顶点的一颗星和一个专属对角制备、使第 $c$ 类每胞成功需求达到 $d_c$ 的最低总成本。上述预算是参考块与报告权重的线性矩阵不等式。各自旋的正块秩都在可用重数之内，最高自旋限于已定的一条直线。迹成本有界的可行集是紧集，因此至多十六个标签即可实现此优化的最优值。在 $d=\mathbf1$，对偶证书给出 $V(\mathbf1)>796.8$。仅将一个非对角类的逐胞需求增加 $0.01$，三个可行证书分别给出小于 $800,799.28,797.28$ 的成本。凸且正齐次的 $V$ 在该内点有支持超平面。对立方体旋转及端点交换取平均，得到同类每胞的支持价格 $b_c$。若该类有 $n_c$ 个胞，则 $0.01n_c b_c\le V(\mathbf1+0.01e_c)-V(\mathbf1)$。代入 $n_c=24,24,8$，三个非对角单价都小于 16。因此即使允许单独服务一个非对角无序对的标签，其全部报告的计价也至多等于成本。对任意标签求和，得到 $p=g^2/V(\mathbf1)$。最后保留上一定理的七颗星，把第八颗换为本构造的一颗星和配对的专属对角。两种安排给该顶点各胞的份额相同。用两套证书的成本计算，成功率超过 $0.0007206206$，故九标签已严格优于八标签。[三项需求证书与九标签的成本](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/klein64-tagged-address-readout/all_labels.py)

最优成本下，每个非对角胞的支持价格严格小于 16，故专门服务单个非对角无序对的标签不能贡献成功报告。一个物理混态标签若能报告两个不同的无序对，其所有有贡献的纯分量必有同一星形中心。原因是每个成功测量行在唯一最高耦合上的系数非零，对每个最高自旋部分非零的分量都起作用；其余分量沉默。因此每个活跃标签只能承担八种星形或八种专属对角制备中的一种。若少于十六种，可旋转立方体使北极缺一项。对每个有序胞，在可用的关联星形中取最小对偶计价；若允许专属对角制备，也纳入该对角成本取小。正对偶矩阵给出的总成本在缺北极星形时大于 $829.48$，在缺北极专属对角时大于 $796.9667$。两者都高于已可实现的成本 $796.828$，故十六种均不可缺。[两份缺项证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/klein64-tagged-address-readout/all_labels.py)
:::

::: {.theorem #thm-klein64-sixteen-reference-top title="固定十六位参考态的最高自旋" status="written-proof" proof="pf-klein64-sixteen-reference-top" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, The top spin of a fixed sixteen-qubit reference" request="https://github.com/the-omega-institute/trureturing-requests/issues/1601"}
要求全部 64 个有序地址零误报。选定顶点 $v$，在两个坐标都避开 $v$ 的 49 个地址中，总自旋零对最坏地址的正确概率贡献严格小于 $(280/369)^2/912<25/39204$，即使读出器能看见制备标签。现取同一个固定的十六位参考密度 $\rho$，读出器独立于制备。若每个地址的正确概率都达到 $25/39204$，则自旋八块 $P_8\rho P_8$ 是 $O^2$ 所在线的一维投影的正倍数，其中 $O=\prod_v\ell_v$ 为倒易坐标下的立方体八次式。
:::

::: {.proof #pf-klein64-sixteen-reference-top}
令 $H$ 为这 49 个地址的单位倒易投影之和。从完整单态预算删去另十五个正项，原来的零误报约束仍成立。记 $D=\bigoplus_{\ell=0}^7(2\ell+1)I$、$g=280/369$。每个满足 $Y_{\ell\ell}\preceq(2\ell+1)I$ 的半正定对偶矩阵都给出 $p\le g^2/\operatorname{tr}(YH)$。令 $V_\ell$ 是 $HD^{1/2}$ 的自旋 $\ell$ 行块，$T_\ell=V_\ell V_\ell^*$。在各块上从 $K_0=I/256$ 开始迭代 $K_{n+1}=K_n(3I-T_\ell K_n^2)/2$。由 $\|T_\ell\|\le15\cdot49^2<256^2$，每个特征值 $t$ 上的 $\sqrt t K_n(t)$ 始终位于 $[0,1]$，也包括 $t=0$。将 $W_\ell=\sqrt{2\ell+1}K_{23}V_\ell$ 逐行叠成 $W$，则 $Y=WW^*$ 对偶可行。删去一个极点时，384 位区间证书将 $\operatorname{tr}(YH)$ 的偶、奇自旋贡献分别夹在 $(302.22,302.23)$ 和 $(610.96,610.97)$，总和超过 912。立方体旋转把结果移至任意 $v$。[49 胞证书程序](https://github.com/the-omega-institute/trureturing-experiments/blob/a2ef38e66e73284b59bd6a2ff4aeedd9e8b922f8/experiments/klein64-tagged-address-readout/omit_vertex.py)

因此避开 $v$ 的某个地址 $(a,b)$ 有成功的自旋一测量行，十六位上更高的总自旋已被排除。固定这一行。对 $\rho$ 支撑中的每个纯向量 $u$，其自旋八多项式 $T_u$ 满足 $cT_u=s_a s_bh_u$，其中 $s_i=O/\ell_i$，$h_u$ 为二次输出旋量。最高信号自旋七、最高参考自旋八及两者耦合到自旋一的重数都为一，故该行对所有 $u$ 给出同一标量 $c$。该行在某个分量上成功，而对应的最高自旋乘积非零，故 $c\ne0$。因 $s_a,s_b$ 都含 $\ell_v$，每个支撑向量均满足 $\ell_v^2\mid T_u$。遍历八个 $v$ 得 $O^2\mid T_u$。至少一个 $T_u$ 非零，且次数恰为十六，固定混态的秩一结论随之成立。两个独立的八位读出器达到上述比较概率。
:::

::: {.corollary #cor-klein64-sixteen-fixed-rate title="固定十六位参考的最优地址读出" status="written-proof" proof="pf-klein64-sixteen-fixed-rate" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Optimal fixed sixteen-qubit address readout" request="https://github.com/the-omega-institute/trureturing-requests/issues/1601"}
固定同一个十六位参考态，要求零误报。对全部 64 个有序地址能够保证的最优正确概率满足
$$
0.002088671816<p_{16}<0.002088672059.
$$
因此其四舍五入到小数点后九位的值为 $0.002088672$。
:::

::: {.proof #pf-klein64-sixteen-fixed-rate}
刚性定理还把固定参考的一般读出化为有限维优化。记 $I=(a,b)$，$f_I=s_a\otimes s_b$，$d_j=2j+1$，以 $f_{I,\ell}$ 表示信号的自旋 $\ell$ 分量。在统一的自旋自对偶约定下，令 $U_{I,0}=1$，令 $U_{I,1}$ 为与 $\ell_a\ell_b$ 成比例的单位二次式。对总自旋 $J=0,1$，在每条允许的耦合路径 $(\ell,L)$ 上，把 $Z_{I,J}$ 的相应块取为 $\sqrt{d_L/d_J}\,\Pi_L(U_{I,J}\otimes f_{I,\ell})$。对半正定矩阵 $Q_L$ 及满足 $s_{I,0}+s_{I,1}=1$ 的非负数 $s_{I,J}$，极小化 $t=\sum_L\operatorname{tr}Q_L$。把 $Q_8$ 限制在 $O^2$ 所在线上，并对每个 $J$ 要求
$$
 \bigoplus_{(\ell,L)}Q_L\ \succeq\ \sum_I s_{I,J} Z_{I,J}Z_{I,J}^* .
$$
同一 $L$ 在每条路径上复用同一个矩阵。最优概率即为 $g^2/t_{\min}$。对必要性，取纯参考分量的系数矩阵 $B_L$，对全部报告行应用收缩不等式，再对各纯分量加权求和，由 $B_LB_L^*$ 得到公共块 $Q_L$。对成功率较高的地址按相同比例削减两个报告扇区，使各地址的保证概率相等。反之，各低自旋的参考重数足以纯化 $Q_L$，自旋八块只需一维。由 Douglas 分解，两组矩阵不等式在两个正交的总自旋扇区分别给出收缩读出。归一化这个公共参考态后，所有概率都除以 $t$。乘积读出器已有 $25/39204$ 的保证，因此将最优问题限制在所述最高自旋线上足以涵盖所有更优方案。

立方体旋转在每个距离类的有序地址上传递。利用凸性取平均，可令两个报告权重只依赖距离类。交换端点和转动三分之一圈，把矩阵按信号自旋奇偶性与磁量子数模三分块。原问题和对偶问题的证书在各块中使用有理系数。384 位区间运算验证全部所需矩阵及共享参考自旋的对偶迹预算均有正 Schur 主元，将最小代价夹在 275.6722643156 和 275.6722962733 之间。取倒数即得所述概率区间。[可重跑的十六位程序与双证书](https://github.com/the-omega-institute/trureturing-experiments/blob/5e4525bb1602d430c3f076f02a4c8d364f7068bf/experiments/klein64-tagged-address-readout/README.md)
:::

十六位参考给出一个独立的扇区限制。若所有成功报告都处于总自旋零，即使允许任意制备标签，对全部地址所保证的概率也严格小于 $1120/1770093$。两个独立八位读出器可达 $(5/198)^2=25/39204$，高于这条界。因此，达到该乘积率的方案对至少一个地址须使用总自旋一。[单态扇区的精确对偶证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/klein64-tagged-address-readout/singlet_bound.py)

## 出现误报时，怎样检验八体纠缠？

仍取七份相同的立方体顶点信号与八个固定参考比特，十五个比特一起经历未知旋转。每次独立于参考态等概率选择顶点，用已知制备标签核对读出。记 $C,W$ 为正确和错误报告各自占**全部尝试**的比例所对应的总体概率，弃权也计入分母。若参考态可以写成跨某个二分割的乘积态的混合，即使混合的每一项选择不同分割，也称它为二分可分态。

::: {.theorem #thm-klein64-robust-reference title="容许误报的八比特参考态纠缠见证" status="written-proof" proof="pf-klein64-robust-reference" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Error-tolerant eight-qubit reference witness" request="https://github.com/the-omega-institute/trureturing-requests/issues/1555"}
对下述已校准的旋转不变读出器，每个二分可分参考态满足
$$
\sqrt C\ \le\ \sqrt{\frac5{198}\frac{179}{264}}+\frac14\sqrt{150W}.
$$
因此 $C\ge1/40$ 且 $W\le1/20000$ 足以认证真正的八体纠缠。
:::

::: {.proof #pf-klein64-robust-reference}
记参考总自旋投影为 $P_j$，令 $Q=P_3+P_4$，$T=P_3+P_4/3$。让等距映射 $D_v$ 把一个自由比特放在端口 $v$，并在信号和其余七个参考比特的对称子空间间制备归一化自旋 $7/2$ 单态。测量八个 $\sqrt2\,TD_v$ 的像空间，在其补空间上弃权。这八个映射是相互正交的等距映射。事实上，自由比特取均匀混合时，参考约化态为 $I_2/2\otimes I_8/8$，故 $D_v$ 的自旋四权重为 $9/16$。这一部分不依赖 $v$。自旋三部分沿八个端口中「一个对其余七个」的均值为零方向，归一化后两两内积为 $-1/7$。代入 $T$ 即得所需正交性。输入来自顶点 $i$ 时，收缩单态得到报告 $v$ 的参考效应
$$
E_{iv}=\tfrac14 T\bigl(I_v\otimes (|\psi_i^\perp\rangle\langle\psi_i^\perp|)^{\otimes7}\bigr)T .
$$

写 $\phi=\bigotimes_v\psi_v$，将 $(3P_4+P_3)\phi$ 归一化得到 $\eta$，再记 $P=|\eta\rangle\langle\eta|$。在此态上，读出器无误报，正确率为 $p=5/198$。令 $A=\sum_v E_{vv}/8$，$B=\sum_{i\ne v}E_{iv}/8$。二者都支撑在 $Q$ 上。正确效应中，向量 $h_v\otimes(\psi_v^\perp)^{\otimes7}$ 形成分块 Gram 矩阵，每行非对角块的算子范数之和为 $3(2/3)^3+3(1/3)^3=1$。对角块为恒等，故矩阵范数至多为二，计入平均系数得 $A\le Q/16$。

精确算术给出 $B\ge(Q-P)/150$。一种复算方法是按八位串的重量分块，用九个重量指示向量和各重量 $1,\dots,7$ 上的七个坐标差 $b_j-b_8$ 作为 $Q$ 的 58 列基 $L$。以 $(L^*L)^{-1}L^*BL$ 求特征多项式，零根为单根，其余因子连同重数为
$$
\begin{aligned}
&20736x^2-840x+5,\qquad 5038848x^3-494424x^2+14127x-110,\\
&(1944x-49)^2,\qquad (24x-1)^{13},\qquad (216x-5)^{13},\\
&(1451188224x^4-160310016x^3+5811264x^2-79764x+325)^3,\\
&(1451188224x^4-187183872x^3+8296128x^2-142276x+665)^3.
\end{aligned}
$$
其他每个首项为正的因子 $f$ 在作代换 $(-1)^{\deg f}f(1/150-z)$ 后各项系数均为正，故全部非零根大于 $1/150$。对 $\eta$ 的八个单比特分割，Schmidt 权重为 $179/264,85/264$。其余 119 个无序分割中，把振幅按分割排成矩阵 $X$，所得 $\operatorname{tr}[(XX^*)^2]$ 的最大值为 $251641/633600<(179/264)^2$。故所有分割的最大 Schmidt 权重为 $179/264$。

令 $F=\langle\eta|\rho|\eta\rangle$。将 $\sqrt A\sqrt\rho$ 按 $P$ 与 $Q-P$ 分解并取 Hilbert–Schmidt 范数，得 $\sqrt C\le\sqrt{pF}+\sqrt{150W}/4$。二分可分态的 $F$ 至多为上述最大 Schmidt 权重，结论随即成立。在 $W=1/20000$ 时，二分可分态的 $C$ 上界小于 $0.023257$。
:::

**有限计数。** 对同一个读出器，即使各轮制备随既往记录改变，只要在给定过去后当前顶点仍均匀且独立于参考态，就可以逐次检验「每轮的条件参考态都二分可分」。给正确、错误、弃权分别记分 $1,-50,0$。上界写成 $\sqrt C\le a_0+b_0\sqrt W$，其中 $a_0^2=895/52272$、$b_0^2=75/8$。对 $\sqrt W$ 配方，当 $\lambda>b_0^2$ 时 $C-\lambda W\le a_0^2\lambda/(\lambda-b_0^2)$。取 $\lambda=50$，得条件平均分至多 $\beta=895/42471$（手工推导）。令 $n_C,n_W$ 表示前 $n$ 次的正确和错误次数，则 $E_n=(101/100)^{n_C}(1/2)^{n_W}/(1+\beta/100)^n$ 是从一出发的非负上鞅：每个乘数的条件均值至多为一。在任意时刻越过 $1/\alpha$ 的概率至多为 $\alpha$。例如，假设一百万次中至少 25,000 次正确、至多 20 次错误，则 $\log E_n\ge25000\log1.01-20\log2-10^6\log(1+\beta/100)>24.185$，任意时刻有效的 $p$ 值上界为 $3.14\times10^{-11}$。这里使用了预先固定的记分及乘数。

## 允许少量误报，正确率能提高到多少？

读出器固定后，还可以选择八个参考量子比特的制备方式。要求零误报时，全部尝试中至多有 $5/198$ 能正确报出顶点。把允许的误报率放宽到约 $0.057\%$，可达到的正确率就从约 $2.525\%$ 提高到 $2.910\%$。下面给出每个误报预算对应的最优制备，优化范围包括所有八比特参考态。

::: {.theorem #thm-klein64-reader-frontier title="已校准立方体读出器的精确成功率曲线" status="written-proof" proof="pf-klein64-reader-frontier" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Exact success curve of the calibrated cube reader" request="https://github.com/the-omega-institute/trureturing-requests/issues/1557"}
对上述均匀独立的顶点与固定读出器，在 $0\le w\le1$ 上令 $S(w)=\max_{\rho:\operatorname{tr}(B\rho)\le w}\operatorname{tr}(A\rho)$。记 $a=253/7776$、$w_*=11635/1967328$，并令
$$
h(t)=\frac{1274828544t^3+117549792t^2+3084480t+21600}
{1274828544t^4+125089272t^3+3574131t^2+27830t},\qquad m(t)=-h'(t).
$$
则 $S(0)=5/198$；当 $w\ge w_*$ 时 $S(w)=a$。当 $t$ 从零趋向无穷时，$w(t)=h(t)/m(t)-t$ 从零严格递增至 $w_*$，且 $S(w(t))=a h(t)^2/m(t)$。每个最优值都可用纯参考态达到。
:::

::: {.proof #pf-klein64-reader-frontier}
令 $U=\operatorname{span}\{\eta,A\eta,BA\eta,B^2A\eta\}$，将 $A\eta$ 归一化得到 $u$。在上述 58 列基中做矩阵乘法，这四个向量线性无关，张成 $A,B$ 的公共不变子空间。两算符均自伴，故 $U^\perp$ 也不变。在 $U$ 上，正确效应为 $a|u\rangle\langle u|$，而 $\langle u,Bu\rangle=w_*<1/150$。在同一组基中，$A|_Q$ 的非零特征值为 $a$、$7/288$、$7/1944$（二重），以及 $279936x^2-8676x+35$ 与 $839808x^2-26028x+49$ 的根（各三重），除 $a$ 外都小于 $3/100$。故在 $Q\ominus U$ 上，$A$ 的最大特征值严格小于 $a$，且 $B\ge I/150$。因此对一切 $\lambda\ge0$，$u$ 上的期望 $a-\lambda w_*$ 严格超过该补空间内 $A-\lambda B$ 的所有期望值。在 $Q$ 以外两个效应都为零，$\eta$ 则给出严格正的得分。因此整个参考空间上 $A-\lambda B$ 的最大特征值在 $U$ 中达到。

对 $t>0$ 令 $R=(B|_U+tI)^{-1}$。秩一行列式恒等式给出上式的有理函数 $h=\langle u,Ru\rangle$，且 $m=\langle u,R^2u\rangle$。对 $B|_U+tI$ 定义的内积用柯西–施瓦茨不等式，得 $A|_U\le ah(B|_U+tI)$，在 $Ru$ 上取等。该纯态给出 $C=ah^2/m$ 与 $W=h/m-t$。在 $\lambda=ah>0$ 处的支撑不等式说明，对所有满足 $W\le w(t)$ 的参考态，此值最优。求导得 $w'=2(h\langle u,R^3u\rangle/m^2-1)>0$。这里柯西–施瓦茨不等式严格成立，因为 $|\langle\eta,u\rangle|^2=(5/198)/a$ 严格介于零与一之间，而 $B$ 在 $U$ 中的核由 $\eta$ 张成。令 $t$ 趋于零或正无穷，归一化后的参考态分别趋于 $\eta$ 或 $u$。零误报子空间和 $A$ 的全局最大值给出两个端点。
:::

整条曲线上的最优参考态都具有八比特真正多体纠缠。每个取等态与 $\eta$ 的重叠平方至少为 $g=(5/198)/a=2160/2783$，因为 $B\eta=0$ 且 $t^2m(t)\le1$。另一方面，二分可分态与 $\eta$ 的重叠至多为 $\mu=179/264<g$。把任一跨切分的乘积态沿 $\eta$ 及其正交补展开，它与取等态的重叠平方至多为 $\nu=(\sqrt{g\mu}+\sqrt{(1-g)(1-\mu)})^2$。对任一支撑斜率，$A-\lambda B$ 的第一、第二特征值之差至少为 $a-3/100$。这是因为 $A$ 在 $U$ 上秩为一，在 $Q\ominus U$ 上严格小于 $3I/100$，而该补空间的误报率超过 $w_*$。因此，即使每项采用不同切分，二分可分混合态在相同预算下的正确率仍比最优曲线至少低 $(a-3/100)(1-\nu)>0.0000308$（手工推导）。

对于**二分可分**参考态，同一对效应还给出一个更强的检验。正确报告记一分，错误报告扣四分。令 $P=|\eta\rangle\langle\eta|$。使 $A-4B\le dP$ 成立的最小 $d$ 为 $440/15843$（手工推导，数值由上述 58 列基中的精确有理运算得到）。记 $p=5/198$、$y=(Q-P)A\eta$。因 $B\eta=0$ 且 $A$ 在 $U$ 上秩一，$(Q-P)A(Q-P)$ 在 $U$ 上等于 $yy^*/p$。精确计算给出 $k_0=y^*B^+y/p=527/1452$，其中 $B^+$ 为伪逆。$(Q-P)A(Q-P)$ 相对于 $B$ 的最大广义特征值为 $(239+\sqrt{50881})/130<4$，故 $4B-A$ 在 $Q-P$ 的像空间上为正。对 $\eta$ 方向取舒尔补，得 $d=4p/(4-k_0)=440/15843$。取此值时，两边之差在 $Q$ 上有一个单零特征值，其余特征值均为正。减小 $d$ 后，在 $[(A-4B)|_Q]^{-1}\eta$ 上的期望变为负值，其中逆算符取在 $Q$ 上。二分可分态与 $P$ 的重叠至多为 $179/264$，因此其平均得分满足
$$C-4W\le895/47529.$$
正确率 $C\ge1/40$ 且误报率 $W\le1/650$ 即可见证八比特真正多体纠缠。求二分可分态的最优得分还需要在所有二分切分上优化。

### 能否同时优化参考态和探测器？

::: {.theorem #thm-klein64-gram-detector title="参考态与探测器的联合优化" status="written-proof" proof="pf-klein64-gram-detector" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Joint optimization of the reference and detector" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
从立方体八个顶点中均匀选择一个，将其七份信号与八个参考量子比特一起作同一未知旋转。固定参考的一个二分、小块的纯态及大块最高自旋的一条磁量子态直线。在每个顶点的正确率均达到给定值的条件下，同一个半定规划可在大块所有其余允许的纯态和所有旋转不变探测器上求得最小无条件平均误报率。对 $7|1$ 划分，每个报告矩阵的阶至多为 26。存在一个 $6|2$ 纯乘积参考态，只在两个总自旋扇区报告，使各顶点正确率恰为 $1/40$，平均误报率小于 $0.002291$。
:::

::: {.proof #pf-klein64-gram-detector}
把大块的 $b$ 个量子比特分解为 $\bigoplus_j V_j\otimes M_j$。自旋 $j=b/2-k$ 的重数是 $(2j+1)\binom bk/(b-k+1)$，当 $k\ge1$ 时至少为 $2j+1$。在每个较低自旋中取标准向量 $\sum_m|jm\rangle|\overline{jm}\rangle$，在最高自旋取所固定直线上的单位向量。于每个分量的重数空间作用映射 $L_j$，即可得到所有允许的纯态。其 Gram 矩阵 $X_j=L_j^*L_j$ 可取遍满足 $\sum_j\operatorname{tr}X_j=1$ 的半正定矩阵组，最高自旋对应一个标量。

将标准向量的相干直和与固定小块、顶点 $i$ 的信号耦合。在每个总自旋 $K$ 中对磁量子数取偏迹，得到重数空间上的半正定矩阵 $A_{Ki}$。令 $B_{Ki}=\sum_{v\ne i}A_{Kv}/8$。重数映射 $L_K$ 沿各条耦合路径取原映射的直和，在小块的重数指标上取恒等。对物理效应 $E_{Ki}$ 置 $T_{Ki}=L_K^*E_{Ki}L_K$。若所需正确率为 $c$，规划为
$$
\min\sum_{K,i}\operatorname{tr}(B_{Ki}T_{Ki}),\qquad
T_{Ki}\succeq0,\quad\sum_iT_{Ki}\preceq L_K^*L_K,\quad
\sum_K\operatorname{tr}(A_{Ki}T_{Ki})\ge c.
$$
右端上界以 $X_j$ 的副本为对角块，因此各约束都是线性矩阵不等式。反过来，分解 $X_j$，用 $L_K$ 的伪逆在其像空间上实现这些效应，剩余概率归入弃答。若小块只有一个量子比特，维数 $2,4,6,1$ 各自至多贡献两条耦合路径，即得阶数上界。

在六加二构造中，双比特块在耦合基下取 $(\sqrt6|0,0\rangle+\sqrt{19}|1,0\rangle)/5$。独立的六比特块使用自旋二及自旋三的一条直线，两个 Gram 矩阵的迹分别为 $0.5245$ 和 $0.4755$。只在 $K=1/2,3/2$ 时报告。绕立方体一条顶点轴旋转 $120^\circ$ 即生成两个三点环上的各项报告。证书给出的整数列经有理数正主元消元，满足全部 Gram 上界。直接收缩得到 64 个条件报告概率，每个原始正确率 $C_i$ 都大于 $0.0250748$。以概率 $1/(40C_i)$ 保留报告 $i$，可得到要求的八个正确率及 $W=0.00229026723536842359\ldots$。二分可分参考态上的全局最优值仍待求出。[整数列、消元与全部报告概率](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-compressed-vertex-detector/verify.py)
:::

### 允许读出器知道制备分支时，误报能降到多少？

::: {.theorem #thm-klein64-biseparable-error-floor title="任意二可分参考态的误报下界" status="written-proof" proof="pf-klein64-biseparable-error-floor" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, A wrong-report floor for every biseparable reference" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
发送者均匀选择一个立方体顶点，制备七份相同的信号。独立的八比特参考态可沿任一非平凡二分割制备为乘积态，也可将这些制备混合。两个寄存器经历同一未知转动。即使读出器知道选中了哪个制备分支，正确、错误报告占全部试验的比例 $C,W$ 仍满足
$$
C\le0.0249+10^{15}W .
$$
因而每个顶点的正确率均至少为 $1/40$ 时，$W\ge10^{-19}$。零误报时有更强的上界 $C\le2/81$。
:::

::: {.proof #pf-klein64-biseparable-error-floor}
先固定一个纯乘积分支及其读出器。七份信号的八个向量 $u_i$ 构成基，单位互易协向量满足 $f_i^*u_j=\sqrt g\,\delta_{ij}$，其中 $g=280/369$。一次报告 $i$ 的测量行与参考态收缩，得到映射 $A$，其输出自旋为 $J$。置 $h=Au_i/\sqrt g$ 和 $E=A-h f_i^*$。用互易基展开，得到所有行的误差平方和 $\sum\|E\|_{HS}^2\le56W/g\le e^2$，其中 $e=10\sqrt W$，而 $C=(g/8)\sum\|h\|^2$。参考态的自旋至多为四。对 $J>1/2$，$A$ 的最高自旋投影为零，$h f_i^*$ 在该投影上的范数平方却至少为 $\|h\|^2/\binom{2J+7}{7}$。这是两个对称张量作完全对称化的下界。因此高自旋行对 $\sum\|h\|^2$ 的贡献至多为 $10^6 e^2$。

只看 $J=1/2$。所有实际测量行的自旋四投影都沿参考态的同一条线 $z$，其范数平方和至多为 $2p_4/9$，其中 $p_4$ 是参考态的自旋四权重。设 $s_i$ 为其余七个顶点旋量的归一化对称积。映射 $M_i h=\Pi_4(h\otimes s_i)$ 的两个奇异值平方为 $t=21/82$ 和 $285/328$。若报告 $i$ 的这些行满足 $\sum\|h\|^2\ge1/80$，称该标签活跃。其输出只有两维，适当混合测量行，可取到范数至少为 $1/\sqrt{160}$ 的一列。于是 $z$ 到 $M_i$ 像空间的角度正弦至多为 $2\sqrt{160}\,e$。

两个不同标签活跃时，它们对应的七次式合起来在所有八个顶点都给出一个零点。八次式在这八点取值的共同核是立方体八次式 $o$ 的直线。将每个七次互易式乘以在相应顶点取值为一的单位线性式，可得范数至多为 $1/\sqrt g$ 的八次插值式。因此 $z$ 到 $o$ 的角度正弦至多为 $16\sqrt{160/g}\,e$。当 $W\le10^{-15}$ 时，此值小于 $10^{-4}$。在每个理想根周围取弦距离半径 $10^{-4}$ 的圆盘，Rouché 定理给出每盘恰有一个扰动根。两个局域因子因而选出标号的一个二分割。对较小块大小 $1,2,3,4$，理想最高自旋权重的最大值依次为 $21/82,12/41,1/6,3/10$。乘积态的迹距离对这四个上界的改变量依次至多为 $10^{-4}$ 的 $83,54,29,24$ 倍。故 $p_4\le0.3024$，再由 $\|M_i h\|\ge\sqrt t\|h\|$ 得
$$
C\le\frac g8\left[\frac{(\sqrt{2(0.3024)/9}+e)^2}{t}+10^6e^2\right]<0.0249 .
$$
具体地，$o$ 在单位旋量 $\psi$ 的对偶处取值的模为 $\sqrt{270}\prod_i|[\psi,\psi_i]|$。固定一个根，它到其余七个根的 $|[\cdot,\cdot]|^2$ 之积为 $(1/3)^3(2/3)^3=8/729$，其中最小的一个为 $1/3$。因此在该根的半径 $r=10^{-4}$ 的圆周上，此模至少为 $\sqrt{270\cdot8/729}\,(1-\sqrt3\,r)^7r>1.7r$，超过扰动项的上界，Rouché 定理适用。再记 $d(S)$ 为块 $S$ 中各单位旋量之积经对称化后的范数平方。每个根移动至多 $r$ 时，可选相位使单位旋量移动至多 $\sqrt2\,r$，故大小为 $k$ 的块的归一化多项式的正弦误差至多为 $\sqrt2\,kr/\sqrt{d(S)}$。两块合成的迹距离至多为 $r\sqrt{2k^2/d(S)+2(8-k)^2/d(S')}$，其中 $S'$ 为 $S$ 的补集。大小为 $1,\ldots,7$ 的块中，$d$ 的最小值依次为 $1,1/2,1/3,1/9,1/15,41/1620,41/2835$，代入即得上述四个倍数。

至多一个标签活跃时，对贡献最大的标签，$M_i$ 的伪逆范数小于二。将 $M_i h$ 投到 $z$ 再取伪逆，可把这些列逼近为秩一矩阵，残差范数至多为 $2e$。混合各行后只需估计一列。Clebsch–Gordan 归一化及行范数约束给出 $\sqrt{7/2}\|\Pi_3 A\|+\sqrt{9/2}\|\Pi_4 A\|\le1$。对 $h f_i^*$，记 $\|\Pi_4(h\otimes s_i)\|^2=u\|h\|^2$，则 $u\in[21/82,285/328]$，同一加权和的平方为 $[7/2+u+\sqrt{63u(1-u)}]\|h\|^2$。方括号关于 $u$ 为凹，在两端均大于 $7$，故加权和至少为 $5\|h\|/2$，因此该列的 $\|h\|\le(1+3e)/(5/2)$。其余七个标签各贡献至多 $1/80$。代入 $C$ 仍小于 $0.0249$。若 $W>10^{-15}$，用 $C\le1$ 即得所述不等式。该不等式对分支取平均后仍成立。$W=0$ 时，两个非零标签使 $z=o$，故可将上式中的 $0.3024$ 换成 $3/10$，得到 $2/81$。只有一个非零标签时，其上界更低。
:::

::: {.theorem #thm-klein64-magnetic-error-floor title="自旋三的磁方向与所有二分割的误报下界" status="written-proof" proof="pf-klein64-magnetic-error-floor" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Spin-three directions and the all-cut error floor" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
在前述七信号模型中，每个八比特二分可分参考态和旋转不变测量均满足 $C\le0.024+135000W$。这一结论也适用于与接收方共享独立制备标签的情形。若每个顶点均有 $C_i\ge1/40$，则 $W\ge1/135000000$。在 $W=0$ 时，平均正确概率满足 $C<0.02114$。
:::

::: {.proof #pf-klein64-magnetic-error-floor}
固定一个纯乘积制备分支。沿用前证的互易行 $hf_i^*$ 和七次自旋态 $s_i$，记 $g=280/369$、$t=21/82$、$t'=285/328$、$e^2=56W/g$。所有行的残差平方和至多为 $e^2$。在每个 $J>1/2$ 扇区，实际行在输入与输出耦合的最高自旋上投影为零。理想行的该投影则由乘以归一化七次式再对称化给出，其最小奇异值的平方大于 $1/32$。具体地，取 $n=2J=3,5,\ldots,15$，在基 $(\sqrt2)^jX^{n-j}Y^j$ 上使用对角度量 $D_n(j)=2^j/\binom nj$。未归一七次式的范数平方为 $369/35$，其非零系数为 $v_1=2,v_4=-7/4,v_7=-1/4$。令 $T_{ij}=v_{i-j}$，对各 $T^*D_{n+7}T-(369/1120)D_n$ 作有理消元，主元均为正。因此所有高自旋扇区对 $\sum\|h\|^2$ 的贡献至多为 $32e^2$。[七个有理矩阵与分割谱](https://github.com/the-omega-institute/trureturing-experiments/tree/1b60f1513e796c9d0b89bffad41d5744aab9df7d/experiments/octarcon-magnetic-error-floor)

设 $W\le10^{-8}$，则 $e<0.00086$。当标签的自旋 $1/2$ 行满足 $\sum\|h\|^2\ge1/80$ 时称其为活跃标签。若至多一个活跃，前证的秩一估计给出 $C\le(g/8)[((1+3e)/(5/2))^2+4e^2+7/80+32e^2]<0.024$。否则，令 $D$ 为参考态自旋四方向与立方体八次式 $o$ 的正弦距离。对标签 $i$，映射 $h\mapsto\Pi_4(h\otimes s_i)$ 的像由 $o$ 和垂直于 $o$ 的一个单位互易向量张成。这些互易向量两两内积的模至多为 $b_0=51/81$。八次相干态 Gram 矩阵的非对角绝对行和为 $b_0$，逆矩阵的条件数至多为 $(1+b_0)/(1-b_0)$；对每个二阶主子块，这给出归一化非对角元上界 $b_0$。对于两两内积模至多为 $b_0$ 的单位列与非负权 $l_i$，以向量的逐项绝对值估计加权 Gram 二次型，得最大特征值至多为 $b_0\sum l_i+(1-b_0)\max l_i$。以标签实际自旋四行的范数平方和为权。每个活跃标签的权至少为 $(\sqrt{t/80}-e)^2$，实际自旋四方向到各像空间距离的加权平方和至多为 $e^2$。两个活跃标签即给出 $D\le e/[(\sqrt{t/80}-e)\sqrt{1-b_0}]<0.0254$。

令 $q$ 为两个局部块均处于最高自旋的概率，$p_4$ 为全局自旋四的概率。以两个局部最高自旋为条件，制备为乘积态，与 $o$ 的重叠平方为 $(1-D^2)p_4/q$。对大小 $2,3,4$ 的分割，这个量分别不超过最大 Schmidt 权重 $1/3,1/4,3/10$。令 $c_1=2\sqrt2,c_4=-7,c_7=-2\sqrt2$，其余系数取零。在大小 $k$ 的分割上，归一化八次式的 Schmidt 矩阵元为 $c_{i+j}\sqrt{\binom ki\binom{8-k}j}/[\binom8{i+j}\sqrt{27/10}]$。对单端口分割，以局部自旋态为轴。对称化将七次式的第 $j$ 个 Dicke 系数乘以 $\sqrt{1-j/8}$，故 $q/p_4$ 是实际磁量子数分布在 $0,\ldots,7$ 上对 $(1-j/8)^{-1}$ 的期望。它有三次多项式下界 $L(j)=2(6j/7)-(1-j/8)(6j/7)^2$，在 $0,\ldots,8$ 上其值均在 $[0,96/7]$ 内。八次式在至多三个端口上的对称约化态均为最大混合态，沿任意轴的期望为 $\sum_{j=0}^8L(j)/9=24/7$。迹距给出此分割的 $q/p_4\ge(24-96D)/7$。合并各分割的估计得 $p_4/q<0.33355$。

若 $C\ge0.024$，低自旋行的范数平方和至少为 $L_0=8C/g-32e^2>0.253$。由自旋四行的范数预算，$p_4\ge(9/2)(\sqrt{tL_0}-e)^2>0.2895$，从而 $q>0.8679$。两个局部最高自旋耦合只给出一条自旋三路径，记其磁向量所在直线为 $\xi$。参考态自旋三系数矩阵在 $\xi^\perp$ 上的范数平方至多为 $1-q$。逐行将 $h$ 投影至缺失顶点的自旋态 $\psi_i$。垂直分量的合成范数满足 $s\le(e+D\sqrt{2/9})/\sqrt{t'}<0.014$，因为它在自旋四中的像与 $o$ 垂直，范数平方乘子为 $t'$。所得理想行与实际行的合成偏差至多为 $u=e+s<0.01486$。令 $\lambda_i$ 为标签 $i$ 所有平行系数的范数平方和，$\Lambda=\sum_i\lambda_i\ge L_0-s^2$。将它们在每个标签内作酉合并至一行，单行界给出 $\max\lambda_i\le(1+\sqrt8u)^2m<0.1504$，其中 $m=[\sqrt{(7/2)(1-t)}+\sqrt{(9/2)t}]^{-2}$。

理想磁向量 $\sqrt{7/2}\,\Pi_3(\psi_i\otimes s_i)$ 的范数平方为 $a=(7/2)(1-t)$，非对角内积的模至多为 $b=(7/2)t$。同一加权 Gram 估计给出任一直线外的能量至少为 $(a-b)(\Lambda-\max\lambda_i)>0.174$。在 $\xi^\perp$ 上，实际参考态与行残差却给出上界 $(\sqrt{1-q}+\sqrt{7/2}\,u)^2<0.154$，矛盾。故 $W\le10^{-8}$ 时 $C<0.024$。对误报较大的分支，将所有低自旋行在自旋三和四的实际列范数平方求和。测量为压缩映射，故总和至多为 $\operatorname{tr}(B_3B_3^*)+\operatorname{tr}(B_4B_4^*)\le1$。每个理想行的贡献至少为 $(7/2+t)\|h\|^2$，合成范数的扰动至多为 $\sqrt{9/2}\,e$。加上高自旋行得
$$
C\le F(W)=\frac g8\left[\frac{(1+\sqrt{9/2}\,e)^2}{7/2+t}+32e^2\right].
$$
由于 $F(0)=5/198>0.024$ 且 $\sqrt W,W$ 的系数非负，$(F(W)-0.024)/W$ 在 $W>0$ 上递减。在 $W=10^{-8}$ 时它小于 $134689$。斜率 $135000$ 的仿射界因而覆盖两个区间，对使用不同读出器的制备分支取平均后仍成立。

若 $W=0$ 且有两个非零标签，则 $D=0$，精确分割界给出 $p_4/q\le3/10$，并有 $s=u=0$。代入两个能量界，得 $C\le(g/8)[1+(a-b)m]/[(9/2)t/(3/10)+(a-b)]<0.02114$。单标签上界 $C\le(g/8)(2/5)^2$ 更小。
:::


::: {.theorem #thm-klein64-noisy-preparation-tag title="制备标签串错时的两种极限" status="written-proof" proof="pf-klein64-noisy-preparation-tag" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Two limits for errors in the preparation label" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
七份相同信号编码一个立方体顶点。制备方可按独立经典标签选择八比特二可分参考态。两组比特经历同一未知转动，接收方只收到该标签经过有限经典信道后的输出。若每个发送标签都有正概率变成每个接收符号，则完全禁止误报时，最优的最坏顶点正确率为 $4/397$。

对四符号对称信道，设每个标签以概率 $\epsilon$ 串错，三个错误符号等概率。记 $S(\epsilon,w)$ 为均匀顶点上的平均误报率至多为 $w$ 时可达的最优最坏顶点正确率。若 $\epsilon\downarrow0$ 且 $w=o(\epsilon)$，则 $S\to4/397$。若 $\epsilon,w\downarrow0$ 且 $w\ge(5/369)\epsilon$，则 $S\to5/369$。
:::

::: {.proof #pf-klein64-noisy-preparation-tag}
先求没有制备标签时的最优值。取一枚在八个顶点上都有正成功率的固定参考态。由[@thm-klein64-erasure-readout]证明的第一段，它的各纯分量在自旋三、四上的系数块都与同一个 $B=\operatorname{diag}(B_3,B_4)$ 成比例，故混合参考态的最差正确率是各纯分量单独取值的加权平均。二分可分态因此只需考察跨某一分割的纯乘积态。沿用[@cor-klein64-full-vertex-reference]证明中的 $\hat s_i$、$y_i$ 与 $H=\sum_iy_iy_i^*=\operatorname{diag}(H_3,H_4)$，记 $g=280/369$。有效行满足 $Bc_i=k_iy_i$ 且 $\sum_ic_ic_i^*\preceq I$，八个 $y_i$ 线性无关。于是最差正确率能达到 $p$，当且仅当 $(p/g)H\preceq BB^*$。

以八个顶点旋量的有序乘积 $\phi$ 为参照。它的自旋四分量给出 $B_4B_4^*=oo^*/270$，其中 $o$ 为单位八次式，而 $H_4=8\cdot\tfrac92\cdot\tfrac{21}{82}\,oo^*$。它的自旋三重数空间是坐标和为零的端口向量。设 $m_i$ 为第 $i$ 个坐标向量在其中的单位化投影，则 $\sum_im_im_i^*=\tfrac87I$。只对其余七个端口作对称化，得 $B_3m_i=\sqrt{41/2835}\,\Pi_3(\psi_i\otimes\hat s_i)$。又因 $H_3=\tfrac72\sum_i\Pi_3(\psi_i\otimes\hat s_i)(\psi_i\otimes\hat s_i)^*\Pi_3$，故
$$
B_3B_3^*=9a_0H_3,\qquad B_4B_4^*=a_0H_4,\qquad a_0=\frac{41}{102060},\qquad ga_0=\frac2{6561}.
$$

再看一般的纯乘积态。它的自旋四多项式是两块局部最高自旋多项式之积，且正比于立方体八次式，唯一分解便把八个顶点分成互补的两组 $S,S'$。对 $m$ 个顶点的组 $S$，记 $d(S),u(S)$ 为 $\phi_S=\bigotimes_{i\in S}\psi_i$ 在局部自旋 $m/2$、$m/2-1$ 上的权重，$\lambda_S$ 为所给态在局部最高自旋上的权重，$m=1$ 时 $u=0$。端口向量空间分解为块间方向与两个块内零均值子空间。前者只用两个局部最高自旋，后者用本块的次自旋和另一块的最高自旋。$\phi_S$ 的次自旋系数是 $m-1$ 阶方阵，并因 $\phi$ 的 $B_3$ 满秩而可逆，所以所给态的次自旋系数是在它右侧乘以 $\sqrt{\lambda_S/d(S)}\,T_S$。令 $\tau$ 为各 $T_ST_S^*$ 的最小特征值，$z=\min(1,9\tau)$。块间方向与自旋四的约束合起来，判据成为 $p\le\tfrac2{6561}\,z\,\lambda_S\lambda_{S'}/[d(S)d(S')]$。次自旋权重至少为 $\tau\lambda_Su(S)/d(S)$，总权重不超过一，故 $\lambda_S/d(S)\le9/[9d(S)+zu(S)]$，从而
$$
p\le\frac2{6561}\,z\,\frac9{9d(S)+zu(S)}\,\frac9{9d(S')+zu(S')}.
$$
$d(S)$ 由[@thm-klein64-tagged-zero-optimum]证明中的递推计算，而对其余 $m-1$ 个端口作对称化的投影之和给出 $u(S)=\frac{m-1}m\sum_{i\in S}d(S-i)-(m-1)d(S)$。在全部 $127$ 个分割上，$u(S)/[9d(S)+u(S)]$ 的两块之和至多为 $4/5<1$，所以右端随 $z$ 递增，取 $z=1$。较小块大小为 $1,2,3,4$ 时，右端的最大值依次为 $35/3807,\ 4/397,\ 10/1617,\ 2/225$。最大者 $4/397$ 出现在一对对跖顶点与其余六个顶点的分割上，此时 $(d,u)$ 分别为 $(1/2,1/2)$ 与 $(41/1620,85/324)$。对每块的 $\phi_S$ 施加 $3P_{m/2}+P_{m/2-1}$ 并归一化，得到 $T_S=I/3$，所有不等式取等。因此无标签最优值为 $4/397$。

设标签 $a$ 的先验为 $p_a$，参考态为 $\rho_a$，收到 $m$ 时的读出器为 $E^m$。误报率是非负项之和。信道有全支撑时，零误报要求每个 $E^m$ 在每个正权参考态上都没有误报。若协议在八个顶点上均有正成功率，则把所有读出器等概率混合，在平均参考态 $\bar\rho=\sum_a p_a\rho_a$ 上仍能正确报告每个顶点。上引各纯分量成比例的结论说明 $Q\bar\rho Q$ 秩为一，其中 $Q$ 投到参考态的自旋三与四。因此 $Q\rho_aQ=s_a Q\bar\rho Q$，其中 $s_a\ge0$ 且 $\sum_a p_a s_a=1$。只有总自旋 $1/2$ 能无误报地给出结论，该扇区只涉及 $Q$。从而在 $\rho_a$ 上，每项正确概率都是在 $\bar\rho$ 上对应概率的 $s_a$ 倍。用概率 $\sum_a p_a P(m\mid a)s_a$ 选择 $E^m$，便在同一枚 $\bar\rho$ 上重现了八项正确概率。无标签最优值 $4/397$ 因此给出上界，忽略标签就可取到。

当 $w=o(\epsilon)$ 时，从最优协议中取一个收敛子列。先验、四个二可分参考态与四组读出器均在紧集上。对保有正权的制备标签，每个串错符号的权重为 $p_a\epsilon/3$，故极限中每个制备与读出器的组合都无误报。上段按秩一情形重配读出器的论证再次给出 $4/397$。另一种极限中，选取均匀的对跖轴，旋转同一枚六加二参考态，并按接收轴给两个极点输出重新命名。轴收到正确时，最坏顶点正确率贡献 $(1-\epsilon)5/369$。轴串错时，所有已报告的极点都属于另一轴，平均误报率为 $\epsilon\,5/369$。完美标签的读出器可以模拟此信道；由紧性，其在 $w\downarrow0$ 时的最优值趋于零误报最优值 $5/369$。这给出第二个极限。两比特制备见[@thm-klein64-tagged-zero-optimum]。
:::

::: {.theorem #thm-klein64-block-tag-exponent title="经典侧信道的最优误报指数" status="written-proof" proof="pf-klein64-block-tag-exponent" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Optimal wrong-report exponent for a classical side channel" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
在七份信号、八个参考量子位的立方体顶点读出中，制备者独立于顶点选取一个长度为 $n$ 的经典词，并依词制备二可分参考态。经典词经过有限字母、处处正的无记忆信道 $W$，不使用反馈。给定所发词与顶点后，信道输出与量子寄存器条件独立。接收者可以依整个输出词选择测量，也可以拒答。设 $W_x$ 为输入 $x$ 的输出分布，且至少两行不同。在最坏顶点正确率趋于 $5/369$、均匀顶点平均误报率 $w_n\to0$ 的方案中，每次信道使用的最佳指数为
$$
\sup\liminf_{n\to\infty}\frac{-\log w_n}{n}
=\max_{x_1,x_2,x_3,x_4}\frac1{12}\sum_{m\ne a}D(W_{x_m}\Vert W_{x_a}).
$$
这里 $D(P\Vert Q)=\sum_y P(y)\log(P(y)/Q(y))$ 取自然对数。四元组允许重复字母，所发词的个数可随 $n$ 增长。
:::

::: {.proof #pf-klein64-block-tag-exponent}
对每个所发词 $s$，记 $P_s$ 为输出词的分布，$R_s$ 为按它平均的读出器。按所发词的概率给各个“条件参考态、平均读出器”对赋权。在这个紧空间中取弱极限，平均误报为零，各顶点的正确率都至少为 $5/369$。单个无误报源与读出器的八顶点平均至多为这个值。因此极限只支撑在四条轴的取等集合上，每条轴的质量为 $1/4$。分属不同轴的任意两个取等对，拿一个的源配另一个的读出器，平均误报至少为 $\kappa_*=25/13284$。由紧性和连续性，四个集合有两两不交的开邻域，异轴交叉误报均至少为 $\kappa_*/2$。充分大时每个邻域的质量超过 $1/8$，条件误报超过 $16w_n$ 的词总质量至多为 $1/16$。从每个邻域选一个条件误报至多为 $16w_n$ 的词。取等条件见[@thm-klein64-tagged-zero-optimum]，异轴误报的下界见[@thm-klein64-noisy-tag-threshold]的证明。

对所选四词，用 $a,m$ 标号。设 $f_a(y)$ 为源 $a$ 配输出词 $y$ 的测量时的平均误报。异轴时 $\mathbb E_{P_m}f_a\ge\kappa_*/2$。在 $P_m$ 下，对数似然比 $\log(P_m/P_a)$ 是独立有界项之和，均值为 $D(P_m\Vert P_a)$。切掉高于均值 $n^{2/3}$ 的尾部，只损失 $o(1)$ 的概率。变换测度得到 $w_n\ge(\kappa_*/64)\exp[-D(P_m\Vert P_a)-n^{2/3}]$。十二个有向散度的最小值至多为其平均值。乘积分布的散度按码字各列相加，每列的有向平均至多为公式右侧。任何可能超出上界的子列都可作前述紧性抽取，故上界成立。

为达到上界，依次使用最优四元组的全部 $24$ 个置换作码字列，循环至长度 $n$。每个有向散度均为 $n$ 乘该上界加 $O(1)$。仅当对另三词 $a$ 的对数似然比都至少为 $D(P_m\Vert P_a)-n^{2/3}$ 时，才接受词 $m$。其余情形拒答。正确词以概率 $1-o(1)$ 通过，而在另一个词 $a$ 下误收 $m$ 的概率至多为 $\exp[-D(P_m\Vert P_a)+n^{2/3}]$。把接受的词交给相应的极轴读出器，便得到所需指数。
:::

例如比特以概率 $1/4$ 独立翻转时，一个最优列含两个零和两个一，指数为 $(\log3)/3$。把 $000,011,101,110$ 各自的每一位重复 $60$ 次。任意两词在 $120$ 位上不同。候选词与每个竞争者相异的这 $120$ 位中，收到的词都至多有 $44$ 位与候选词不符，才接受该候选。配合四个不交的物理端口对，$180$ 次信道使用保证每个顶点的正确率高于 $0.0134837$，平均误报低于 $5.18\times10^{-21}$。数值来自两个精确的有理二项和。正确候选被某个竞争者否决的概率至多为 $3\Pr\{\operatorname{Bin}(120,1/4)>44\}<0.0049$。错误候选须在与真词相异的位上通过检验，三者合计的概率至多为 $3\Pr\{\operatorname{Bin}(120,3/4)\le44\}<2.752\times10^{-18}$，再乘异轴误报率 $25/13284$ 即得第二个数。

::: {.theorem #thm-klein64-feedback-tag-exponent title="反馈记录数与最优误报指数" status="written-proof" proof="pf-klein64-feedback-tag-exponent" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, How many feedback records attain the optimal wrong-report exponent?" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
沿用上面的有限正信道 $W$ 和正确率目标 $p_t=5/369$。发端在传输前选好二可分参考态和发送策略，两者独立于顶点。收端根据经典输出和独立随机数回传信息，可能的完整反馈记录至多 $L$ 种，含携带信息的时刻。给定发送策略和完整记录，$n$ 个输入字母便确定。收端可根据全部经典观测选物理测量并弃答。令 $s=\lceil4/L\rceil$，$\mu$ 遍历四字母列 $\boldsymbol x\in\mathcal X^4$ 的概率分布，则均匀平均误报 $w_n$ 的最优指数为
$$
E_s=\max_{\mu}\min_{1\le m\le s,\ 1\le a\le4,\ a\ne m}
\sum_{\boldsymbol x}\mu(\boldsymbol x)D(W_{x_m}\Vert W_{x_a}).
$$
一次长度为 $o(n)$ 的前导传输和一次回传即可达到该值。允许任意经典反馈时最优指数为 $\max_{x,x'}D(W_x\Vert W_{x'})$，四种完整记录已经足够。
:::

::: {.proof #pf-klein64-feedback-tag-exponent}
把发端私有随机性预抽入策略。沿用无反馈证明中对参考态与平均读出器的抽取，每个轴选一条策略，其误报至多为 $16w_n$，沿子列趋近该轴的最优对。每条策略 $m$ 在真输入下至少以 $1/L$ 的概率产生某一记录 $b_m$。再取子列使选择、分支概率和条件读出器收敛。每个正权极限分支都零误报，其正确均值至多为 $p_t$。加权均值已达 $p_t$，故 $b_m$ 上的条件读出器也在同一轴上取等。若 $f_a$ 是把收到的读出器用于另一轴 $a$ 的平均误报，则交叉轴下界给出 $\mathbb E_m[\mathbf1_{b_m}f_a]\ge\kappa_*/(2L)$，其中 $\kappa_*=25/13284$。这个交叉轴下界见[@thm-klein64-noisy-tag-threshold]的证明。

将收端随机数也计入观测。对指定记录 $b$，令 $B_b$ 为输出与随机数能按接收规则生成此记录的事件。它与发送策略无关。对每条策略 $u$，将它沿 $b$ 发出的完整字固定，所得乘积律记作 $Q_u^b$，并附上收端随机数的原分布。实际律在 $B_b$ 上等于 $Q_u^b$ 的限制，这是逐拍相乘条件信道概率的结果。在 $Q_m^b$ 下，对 $Q_a^b$ 的对数似然比是有界独立增量之和，其均值为两字的总散度 $D_{m,a}^b$。去掉超过均值加 $n^{2/3}$ 的部分仅损失 $o(1)$ 概率。在 $B_{b_m}$ 的剩余部分换测度，得 $16w_n\ge[\kappa_*/(4L)]\exp(-D_{m,a}^{b_m}-n^{2/3})$。至少 $s$ 个真轴选同一记录；把它们排在前面，所有相关有向散度都来自同一张四行码表，其列频率给出同一个 $\mu$。这些散度的最小值至多为 $nE_s$。

反向构造用两种输出分布不同的字母传送标号的两个二进制位，各重复足够多次，使前导长度 $k\to\infty$ 且 $k=o(n)$。收端以 $1-o(1)$ 的概率认对标号，只回传它所属的组；四个标号分至多 $L$ 组，每组至多 $s$ 个。将回传组排在前 $s$ 行，以最优 $\mu$ 的频率组成余下 $n-k$ 列，各列数舍入误差有界。每个组内候选都须通过对其他全部三个标号的似然比检验，阈值为各自总散度减 $n^{2/3}$。两种不同信道行的对称编排表明 $E_s>0$。真标号在正确组内以 $1-o(1)$ 的概率通过，任何错误候选通过的概率至多为 $\exp[-(n-k)E_s+O(n^{2/3})]$。通过者唯一时使用其理想读出器，其余弃答。四个不交端口制备由此保留每个顶点的极限正确率。对任意经典反馈，真策略下每次对数似然增量的条件均值至多为最大行散度，中心化后是有界鞅差。因此同样可删去概率 $o(1)$ 的上尾并在整个观测空间换测度。$s=1$ 时让一行与其余三行在每拍取达到最大散度的字母对即取等。
:::

二元输入时写 $d=D(P\Vert Q)$、$e=D(Q\Vert P)$、$H=d+e$、$M=\max(d,e)$。$L=1$ 时将两行置于每种字母的列在四轴间对称化，给出 $H/3$；各列的十二个有向散度的平均至多为此值。$L=2,3$ 时对换两个待检轴，令 $r$ 为两行字母相异的列比例。两行间的平均散度为 $rH/2$，对任一外部行的向外平均至多为 $M(1-r/2)$。在两行相同的列让它们取产生 $M$ 的源字母；在相异列均匀交换两行；两种情形的外部行都取产生 $M$ 的目标字母，即可同时取等。最大值在 $r=2M/(H+M)$ 处，为 $MH/(M+H)$。$L\ge4$ 时为 $M$。所以一比特反馈严格改善指数当且仅当 $d\ne e$。翻转率为 $1/4$ 的二元对称信道在 $L=1,2,3$ 时均给出 $(\log3)/3$，四种记录给出 $(\log3)/2$。

::: {.theorem #thm-klein64-hidden-feedback-exponent title="一次有噪回传的最优误报指数" status="written-proof" proof="pf-klein64-hidden-feedback-exponent" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, One noisy feedback symbol with a private receipt" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
沿用上述正的无记忆前向信道 $W$、预先制备的参考态及正确率目标。现在收端可在 $n$ 次前向使用中的某个预定时刻经有限反向信道 $V$ 发一次 $b$。只有前向发端看到回执 $z$；收端知道自己发出的 $b$，可用全部前向观测选读出器。记 $S_b=\{z:V(z\mid b)>0\}$。选四个可重复的反向输入 $b_1,\ldots,b_4$，让每一列为每个轴 $a$ 和回执 $z$ 指定一个前向字母 $x_a(z)$。对回传时刻和协议优化，误报指数恰为
$$
\max_{b_1,\ldots,b_4}\max_{\mu}\min_{\substack{m\ne a\\ z,z'\in S_{b_m}}}
\mathbb E_\mu D(W_{x_m(z)}\Vert W_{x_a(z')}).
$$
固定四个反向输入后，列分布 $\mu$ 给出一个有限线性规划。反向信道通过各个 $S_b$ 影响指数。
:::

::: {.proof #pf-klein64-hidden-feedback-exponent}
沿用上一定理的四轴抽取并选真轴 $m$ 下概率至少为 $1/|\mathcal B|$ 的 $b_m$。每个 $z\in S_{b_m}$ 都给出概率有正下界的支路，故其条件读出器趋向该轴的最优集，在另一轴 $a$ 上的误报有正下界。将策略 $u$ 的回执定为 $z$，记所得整字的前向乘积律为 $Q_u^z$。把收端随机数计入观测 $y$ 后，产生 $b$ 的事件 $B_b$ 只取决于前导和这些随机数。$(y,b,z)$ 的联合子概率律是 $\mathbf1_{B_b}(y)Q_u^z(dy)V(z\mid b)$，其中 $Q_u^z$ 含收端随机数的独立分布。收端在同一 $(y,b)$ 上使用同一个测量，所以可以把 $Q_m^z$ 下的误报与任意 $Q_a^{z'}$ 比较，只要 $z,z'\in S_{b_m}$。删去对数似然比超过乘积散度加 $n^{2/3}$ 的小概率上尾，再在 $B_{b_m}$ 上换测度。因 $V(z'\mid b_m)>0$ 是与 $n$ 无关的常数，每一对比较都给出相应指数上界。所有固定字的 $n$ 列共同给出一个 $\mu$。这也适用于任意已指定的回传时刻。

为取等，使用长度趋于无穷的次线性前导估计轴 $m$ 并发送 $b_m$。余下前向列按最优 $\mu$ 的频率排列，发端按实际回执选字。在收端已发送的 $b$ 下，只检验 $b_m=b$ 的候选 $m$。若存在 $z\in S_b$，使候选对所有 $a\ne m$ 及所有 $z'\in S_b$ 的对数似然比均至少为各自散度减 $n^{2/3}$，则接受该候选。正确前导下真实回执以 $1-o(1)$ 的概率通过。任何错误候选都须通过对真实轴及真实回执的比较，故换测度及有限并界给出所需指数。正阈值排除同时接受两个候选。接回理想四轴读出器即保留极限正确率。
:::

若前向为二元对称信道，两行间的散度皆为 $D>0$。反向信道一次能无错传四个符号时，四个支撑不交，收端可无混淆地回传暂定轴，指数达 $D$。否则任选四个 $b_m$，其中两个标号 $i,j$ 的支撑共享回执 $z$。再取第三轴 $h$，同一 $z$ 下的三条汉明距离 $ij,ih,jh$ 均受规划约束。每列三距离之和至多为二，故指数至多为 $2D/3$；忽略回传即可取等。翻转率 $1/4$ 时，这两种指数分别为 $(\log3)/2$ 和 $(\log3)/3$。

::: {.theorem #thm-klein64-noisy-tag-threshold title="保留最优共享标签成功率的精确噪声阈值" status="written-proof" proof="pf-klein64-noisy-tag-threshold" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Sharp noise threshold for the optimal shared-label success" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
对称四符号信道以概率 $\epsilon$ 将独立制备的轴标签替换为另外三个标签中均匀抽取的一个。在七份信号、八个二分可分参考端口的模型中，令 $\epsilon,w\downarrow0$，$w/\epsilon\to\kappa$。最优最差顶点正确率的极限等于 $5/369$ 的充要条件是 $\kappa\ge25/13284$。给四条几何轴分配两两不交的物理端口对可达到该阈值。在有限的 $\epsilon$ 下，这个方案给出
$$
C_i=(1-\epsilon)\frac5{369}+\epsilon\frac5{13284}\quad\text{对每个 }i,\qquad
W=\epsilon\frac{25}{13284}.
$$
:::

::: {.proof #pf-klein64-noisy-tag-threshold}
以 $D$ 表示收到所发标签，$X$ 表示均匀收到另一个标签。每个概率都是这两个条件概率按权重 $1-\epsilon,\epsilon$ 的混合。对有限 $\kappa$，由制备和读出器的联合紧性，极限目标为 $\max\{\min_i C_{D,i}: W_D=0,\ W_X\le\kappa\}$。最优方案的每个极限均满足这些约束。反过来，任一可行方案都给出对应的极限；若 $\kappa>0$，以比例 $\min(1,w/(\epsilon\kappa))$ 保留报告即可。$\kappa=0$ 时用前述全支撑论证。因此只须在完美标签的最优方案中求最小 $W_X$。全支撑情形见[@thm-klein64-noisy-preparation-tag]。

任一这样的最优方案都让四个标签均匀选择四条不同的几何轴。每个纯制备成分将两极置于物理端口对 $A=\{i,j\}$ 上，其最高自旋概率为 $3/4$，互补块为一。这两个权重由两项次自旋预算和头部预算取等给出，头部与次自旋的交叉项再迫使两极各取报告权重 $1/14$。在自旋三的零均值端口坐标中，令 $b_A=(\mathbf1_A-\mathbf1/4)/\sqrt{3/2}$、$e_A=(e_i-e_j)/\sqrt2$；$\mu$ 为自旋四重数向量。将三个已用路径坐标分别除以对应的制备振幅，得到两个正交归一的报告向量
$$
c_{A,\pm}=\sqrt{3/8}\,\mu+b_A/\sqrt8\ \pm e^{i\theta_A}e_A/\sqrt2 .
$$
压缩后的报告效应是这两个向量的投影。正压缩算子若在单位向量 $c$ 上期望为一，必固定 $c$ 并支配 $cc^*$。因此匹配读出器必须含有这两个投影，即使其制备还有未公开的随机性。对给定纯参考态只使用这两个投影，可使错收标签时的误报最小。所用的预算与取等分割见[@thm-klein64-tagged-zero-optimum]的证明。

真实物理端口对记为 $A$，收到的标签使用端口对 $M$。简记 $bb=\langle b_A,b_M\rangle$、$be=\langle b_A,e_M\rangle$、$eb=\langle e_A,b_M\rangle$、$ee=\langle e_A,e_M\rangle$。将真实两极的单位互易映射记为 $X_\pm=h_\pm\otimes s_\pm$，选取一致的八次式相位。置 $X_0=(X_++X_-)/2$、$D_0=(X_+-X_-)/2$、$K=\Pi_4X_0$、$B=X_0-K$。将必有的报告向量投影到三个已用坐标，所得映射乘以 $\sqrt{14}$ 为
$$
K+B(bb\pm2e^{i\theta_M}be)+D_0(e^{-i\theta_A}eb/2\pm e^{i(\theta_M-\theta_A)}ee).
$$
在真实的两个极点输入上，$K=X_0/4$、$B=3X_0/4$、$D_0=\pm X_0$，且 $\|X_0\|^2=g/4$、$g=280/369$。真实两极与所收标签两极的四种组合全属误报。对两组符号分别求和消去所有相位项，得到按先验加权的误报贡献 $g[(1+3bb)^2/16+9be^2/4+eb^2/4+ee^2]/112$。

| 共有物理端口数 | $bb$ | $be^2=eb^2$ | $ee^2$ | 真实两极的误报贡献 |
|---:|---:|---:|---:|---:|
| 2 | $1$ | $0$ | $1$ | $5/369$ |
| 1 | $1/3$ | $1/3$ | $1/4$ | $10/1107$ |
| 0 | $-1/3$ | $0$ | $0$ | $0$ |

两对端口不交时，两个报告的映射均为 $(4K-X_0)/(3\sqrt{14})$。在真实轴坐标中令 $S_+=(2\sqrt2 x^6y-7x^3y^4-2\sqrt2 y^7)/27$、$S_-=xS_+/y$、$O=xS_+$、$\sigma=41/2835$。此时 $X_0=(S_+,S_-)/(2\sqrt\sigma)$、$K=(\partial_xO,\partial_yO)/(8\sqrt\sigma)$。在各自旋态 $(u,v)$ 的对偶坐标 $(-v,u)$ 求值，映射的范数平方在两极为零，在其余六个顶点各为 $5/3321$。两个报告与六个输入组成十二个非零事件，其中两个正确、十个错误。按均匀先验加权，得到 $C_X=5/13284$、$W_X=25/13284$。表中两个正的极点下界均超过这个 $W_X$。对未公开的纯成分取平均仍保持下界。将四条轴配给不交的物理端口对，就能在每一对不同标签上达到下界，并使所有顶点的正确率相等。$0<\kappa<25/13284$ 时的精确曲线仍待求解。[全部端口对的枚举与八点求值](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-tagged-zero-error/noise.py)
:::

::: {.corollary #cor-klein64-fixed-tag-envelope title="四个固定不交端口制备的误差曲线" status="written-proof" proof="pf-klein64-fixed-tag-envelope" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Fixed-preparation label-noise tradeoff" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
固定前一定理中四个等概率、物理端口对两两不交的最优参考态，允许任意在匹配态上零误报的旋转不变读出器。在匹配条件律 $D$ 和均匀错配条件律 $X$ 下，$W_X\ge(5/36)C_D$，且在 $W_X\le\kappa$ 下最优的最差顶点匹配正确率为 $\min\{5/369,36\kappa/5\}$。
:::

::: {.proof #pf-klein64-fixed-tag-envelope}
只有匹配的两极可有正的正确率。将一个有贡献行的匹配映射记为 $kh_if_i^*$，正确概率为 $g|k|^2$，其中 $g=280/369$。记该行沿制备 $a$ 的块间方向 $b_a$ 的系数为 $\beta_a$，缩放使匹配制备 $m$ 满足 $\beta_m=k$。由 $\sum_a b_a=0$，得 $\sum_a\beta_a=0$，即使行在匹配态支撑之外还有分量也成立。在另一制备的六个非极点输入上，两条互易映射都为零，故前证中 $B=-K$、$D_0=0$。此行的作用除单位相位外等于 $(k-\beta_a)K$，且 $\|K\|^2=g/64$。六个输入中的五个会使该极点报告出错。Cauchy–Schwarz 不等式给出 $\sum_{a\ne m}|k-\beta_a|^2\ge16|k|^2/3$。乘以有序标签对先验 $1/12$ 和顶点先验 $1/8$ 并对行求和，得 $W_X\ge(5g/1152)\sum|k|^2=(5/36)C_D$。不交端口的方案取等，均匀舍弃一定比例的报告即可实现直线上所有较小的值。
:::

::: {.theorem #thm-klein64-erasure-readout title="七个共同顶点报告与经典擦除信道" status="written-proof" proof="pf-klein64-erasure-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Seven common vertex reports and classical erasure" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
在零误报条件下，有限经典制备信道达到 $p_t=5/369$ 的充要条件是存在四个输入，其输出支撑两两不交。若信道以概率 $q$ 保留其四值输入，否则输出专用擦除符号，记 $p_0=4/397$，则最优最差顶点正确率 $S(q)$ 满足
$$
\max\{p_0,q p_t\}\le S(q)\le \min\{p_t,\max\{p_0,4q p_t\}\}.
$$
特别地，$q\le369/1985$ 时 $S(q)=p_0$，$q>1476/1985$ 时 $S(q)>p_0$。当 $q\uparrow1$，有 $S(q)=q p_t+o(1-q)$。
:::

::: {.proof #pf-klein64-erasure-readout}
设同一零误报读出器在平均参考态上对至少七个顶点有正成功概率。在每个这样的顶点选一条成功行，记其自旋三重数向量为 $c_i$。对任一纯制备成分 $u$，其自旋四系数必须为立方体八次式上的 $\beta_u o$，因为两份不同的互易七次式已迫使这个整除关系。非零报告行的自旋四系数非零，故在每个自旋四非零的成分上都有作用。行方程为 $B_{u,3}c_i=\beta_u a_i z_i$，其中 $a_i\ne0$ 固定，$z_i$ 是互易极点映射自旋三部分经缩放后的向量。八个 $z_i$ 的秩为七，唯一线性关系的系数向量与全一向量成比例，故任取七个均独立。为验证这一点，按[@cor-klein64-full-vertex-reference]的证明定相，令 $D_{ij}=\langle\psi_i\otimes\hat s_i,\psi_j\otimes\hat s_j\rangle$，则 $z_i$ 的 Gram 矩阵正比于 $D-\tfrac{21}{82}\mathbf1\mathbf1^T$。取顶点 $i$ 的旋量为 $X$，顶点 $j$ 的为 $aX+bY$，其中 $b/a=c$ 在汉明距离一、二处可取 $1/\sqrt2,-\sqrt2$。对八次式 $(2\sqrt2X^7Y-7X^4Y^4-2\sqrt2XY^7)/27$ 作多项式除法，得 $D_{ij}=[8/7+(49+14\sqrt2\,c^3)/35]/(729\cdot41/2835)$。所以 $D$ 在距离 $0,1,2,3$ 处的值为 $1,32/123,11/123,0$，其特征值为 $84/41,48/41,80/123,20/41$，重数为 $1,3,3,1$。第一个属于全一向量且等于 $8\cdot\tfrac{21}{82}$，被恰好减去，其余均为正。有某个 $\beta_u$ 非零，故七个 $c_i$ 构成一组基。方程于是给出 $B_{u,3}=\beta_u B_3$，$B_3$ 对所有成分相同，$\beta_u=0$ 的成分亦然。因此各成分在自旋三和四上的投影都成比例。零误报时，较高总自旋扇区没有正确输出，舍弃这些扇区后，每一成分的正确率向量都是同一读出器在平均参考态上所得向量的非负标量倍数。用相应权重混合各读出器，即可在单一平均参考态上实现完整的标签方案正确率向量。

六个报告不足以迫使这种比例关系。取无标签最优的对跖两端口加另六端口的滤波参考态，再将这两个物理端口互换以得到第二个制备。在零均值端口坐标中，交换使端口内部差向量 $e$ 变号，并固定 $e^\perp$。非极点 $i$ 的互易行，其自旋三分量与 $T^{-1}m_i$ 成正比，其中 $m_i$ 是中心化端口向量，$T$ 在块间方向的乘子为一、在块内差向量的乘子为 $1/3$。六条非极点行都与 $e$ 垂直，自旋四分量也不随交换而变。只保留这六行即得六个共同报告。两个制备最高自旋分量相同，自旋三矩阵却都可逆且在 $e$ 上取不同值。因此两者的等权混合在自旋三和四上的压缩秩为二。

对擦除信道，忽略标签能达到 $p_0$；沿用完美标签方案并舍弃擦除试验能达到 $q p_t$。完美信道可模拟任意擦除信道。若擦除读出器对七个顶点成功，上述比例关系使整个方案受 $p_0$ 约束。否则，至少两个顶点在擦除时从不成功。由纯分支平均界，标签保留时八个顶点的正确率总和至多为 $8p_t$，故这两个缺失顶点中至少一个的成功概率至多为 $4q p_t$。当 $q\uparrow1$，对最优器件取收敛子列。保留标签时的极限必须达到 $p_t$，故四个制备分别支撑四条不同轴。任一最优参考态在六端口的次自旋路径上权重为零，而报告非极点必须使用此路径，其零错读出器因而只能报告本轴两极。共同擦除读出器在极限中对全部顶点都弃权，每次擦除的贡献趋零，得到所列一阶展开。两个阈值之间何时首次有严格优势，仍待确定。

对一般有限信道，四个两两不交的输出支撑能无误地传送四条制备轴。反过来若达到 $p_t$，每一对具有正联合概率的制备及所收读出器都须达到纯分支平均上界。根据两比特定理的取等条件，若两个制备可能产生同一输出，就必须使用同一条最优轴。四条轴均须出现，故从每条轴选一个输入即得四个输出支撑两两不交的输入。
:::


## 允许任意旋转不变探测器时，误报能降到多少？

::: {.theorem #thm-klein64-tagged-zero-optimum title="共享制备标签时的精确零误报读出" status="written-proof" proof="pf-klein64-tagged-zero-optimum" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Exact zero-error readout with a shared preparation label" request="https://github.com/the-omega-institute/trureturing-requests/issues/1544"}
七份相同信号编码一个立方体顶点。八比特二分可分参考态与信号经历同一个未知旋转。接收方可弃权，也可知道与顶点独立的离散制备标签。在零误报条件下，最差顶点的正确报告率最高为 $5/369$。达到此值时，共享标签的 Shannon 熵至少为两比特。两个均匀随机比特足以达到此值。
:::

::: {.proof #pf-klein64-tagged-zero-optimum}
一个分支由某一分割上的纯乘积态及旋转不变读出器组成。混合后最差顶点的正确率至多为各分支均匀顶点平均值的最大值。反过来，均匀抽取立方体旋转作用于分支并将旋转记入共享标签，可使各顶点的正确率都等于原分支的平均值。记 $g=280/369$，顶点 $i$ 的正确率写为 $g\lambda_i$。若只有一个报告有正概率，互易行界给出 $\lambda_i\le[\sqrt{(7/2)(1-t)}+\sqrt{(9/2)t}]^{-2}$，其中 $21/82\le t\le285/328$。分母平方大于 $7$，因为 $70t-64t^2-49/4$ 是凹二次式，在两个端点均为正。此分支的平均值严格小于 $g/56$。若至少两个报告有正概率，参考态的自旋四多项式必为立方体八次式，其八个互异线性因子分属于两个局部最高自旋多项式。

令 $k=|A|\le l=|B|$，$d(S)$ 为集合 $S$ 的单位顶点自旋态之积经对称化后的范数平方。记 $T^2=d(A)d(B)/(41/2835)$，$H=9/2+l/(2k)$。选取全局自旋四以及由两个局部最高自旋耦合得到的自旋三作为头两个坐标。标签在 $A$ 或 $B$ 时，报告列的这两个坐标分别为 $T(\sqrt{9/2},\sqrt{l/(2k)})$ 与 $T(\sqrt{9/2},-\sqrt{k/(2l)})$。若端口 $i$ 属于块 $S$，其余分量全在该块的次自旋路径上，范数平方为 $T^2[4(|S|-1)/|S|]\,(d(S-i)/d(S)-1)$。取八个顶点旋量的有序乘积作参照即可导出这些坐标。在坐标和为零的端口向量中，报告 $i$ 的自旋三列为 $\sqrt{7/2}\,m_i/\sqrt{41/2835}$，其中 $m_i=\sqrt{8/7}\,(e_i-\mathbf1/8)$。它在块间方向和块 $S$ 的零均值子空间上的范数平方分别为 $(8-|S|)/(7|S|)$ 与 $8(|S|-1)/(7|S|)$。前者乘以两块的最高自旋权重 $d(A)d(B)$，后者把 $d(S)$ 换成端口 $i$ 与其余端口对称积的次自旋权重 $d(S-i)-d(S)$，再乘公共因子 $(7/2)/(41/2835)$，即得上述各式。两个局部最高次多项式互素，故逆坐标变换的合同作用保持矩阵不等式。

将头两个坐标投影到 $A$ 中报告列的单位方向，对两个局部次自旋空间各取迹。设局部最高自旋权重为 $a,b$，三项预算和为 $ab+(1-a)b+a(1-b)\le1$。于是 $\sum_iL_i\lambda_i\le1$，其中对 $i\in S$ 有
$$
L_i=T^2\left[H_S+\frac{4(|S|-1)}{|S|}\left(\frac{d(S-i)}{d(S)}-1\right)\right],\qquad H_A=H,\quad H_B=16/H.
$$
下表涵盖 $k\ge2$ 的全部 119 个无序分割。取 $c(\varnothing)=1$，由 $c(S)=\sum_{i\in S}c(S-i)-\sum_{i<j\in S}[\operatorname{Ham}(i,j)/3]c(S-i-j)$ 计算 $d(S)=c(S)/|S|!$，其中 $\operatorname{Ham}$ 统计顶点二进制坐标不同的位数。$k=4$ 时每对互补集合只取一个代表。

| 较小块的大小 | 分割数 | 最小 $L_i$ | 取到 $7$ 的分割数 |
|---:|---:|---:|---:|
| 2 | 28 | $7$ | 4 |
| 3 | 56 | $1617/205$ | 0 |
| 4 | 35 | $322/41$ | 0 |

四个例外恰为四对对跖点。其余六个顶点的系数为 $4123/492>7$，故取等时只有两极可报告。在另外 24 个双端口分割中，最小系数为 $3388/369$。对八个等价的单端口分割，用头两个坐标与次自旋的交叉项构造正对偶矩阵。取头部单位向量 $v=(2,1)/\sqrt5$，$d$ 为对跖点次自旋列的三分之一，对偶矩阵的四个分块为 $vv^*,vd^*,dv^*,I$。由 $\|d\|^2=2/7$，其 Schur 补半正定，预算至多为一。单端口顶点及三个非零汉明距离的四类系数分别大于 $7.47,11.93,8.02,8.77$。因此全部 127 个分割都满足 $\sum_i\lambda_i\le1/7$。[单端口对偶与精确内积](https://github.com/the-omega-institute/trureturing-experiments/blob/9ee359646496166b2278847b5f5187c757346ee8/experiments/octarcon-tagged-zero-error/verify.py)

均匀抽取四条对跖轴之一。在这对端口及另六个端口上取 $a=3/4,\ b=1$，两极的报告权重各为 $1/14$。它们的次自旋坐标符号相反，交叉项相消。头部矩阵块的最大特征值为 $3/4$，次自旋权重为 $1/4$，故测量可实现。每个顶点落在所选轴上的概率为 $1/4$，其正确报告率为 $g/56=5/369$。

达到最优值时，每个正权重乘积成分的平均值都达到上界，并报告同一条最优轴的两极。固定共享标签也就固定了读出器，制备仍可含未公开的随机性。在其中一个成分上能作出报告的测量行必有非零自旋四重数系数，因为其互易映射的最高自旋投影非零。自旋四重数为一，且每个最优成分的自旋四权重都为正，因此该行在这些成分中都能作出报告。零误报迫使它们报告相同的两极，故共享标签决定所选轴。每条轴的两个顶点所需正确率之和至少为 $2g/56$，选中此轴的分支贡献 $g/7$，因而每条轴的概率至少为 $1/4$。四条轴只能均匀分布，任何决定该轴的离散标签的熵都至少为 $\log_2 4=2$ 比特。
:::

::: {.theorem #thm-klein64-biseparable-detector title="任意旋转不变探测器的顶点误报界" status="written-proof" proof="pf-klein64-biseparable-detector" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Error bounds over all invariant vertex detectors" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
七份相同信号编码八个立方顶点之一。八比特参考态固定、与顶点独立，并且是二分可分态，即各非平凡二分下乘积态的凸组合。制备方不给经典分支标签，双方也没有共享的制备随机变量。信号和参考经历相同的未知旋转。接收方可用任意旋转不变测量，报告一个顶点或放弃。记 $C_i$ 为输入顶点 $i$ 时正确报告的概率，$W$ 为对八个输入均匀平均的每次试验误报概率，包括放弃的试验在分母内。在所有参考态和探测器中，满足每个 $C_i\ge1/40$ 的最小 $W$ 记作 $\tau(1/40)$。则
$$
0<\tau(1/40)\le \frac{12053}{1375784}-\frac{1768\sqrt3}{859865}
=0.005199489655\ldots .
$$
右端由一个固定的 $7|1$ 二分制备达到。最优值仍待确定。
:::

::: {.proof #pf-klein64-biseparable-detector}
二分可分态是有限个紧乘积态集之并的凸包，而不变测量构成有限维紧集。约束 $C_i\ge1/40$ 闭，均匀猜测给出可行点，因此最小误报率可达。若它为零，所有输入都无误报，而二分可分参考态的无误最坏正确率至多 $4/397<1/40$。这就证明了严格正性。固定最优测量后，把各个纯制备送到九个数 $(C_1,\ldots,C_8,W)$。最优点位于该凸包的一个至多八维的面上，否则可保持八个正确率并继续降低 $W$。由 Carathéodory 定理，至多九个纯乘积项就可制备一个最优混态。所用的无误上限见[@thm-klein64-noisy-preparation-tag]的证明。

在七个参考比特中取自旋 $5/2$，其重数为六。令 $u_i=\psi_i^{\otimes5}$、$S=\sum_i u_i u_i^*$、$f_i=S^{-1/2}u_i$。在自旋空间与重数空间之间，以自旋对偶基制备系数矩阵 $S^{-1/2}/\sqrt{\operatorname{tr}S^{-1}}$；独立的第八比特指向一个面心。将七份信号的自旋 $7/2$ 与参考块耦合，选总自旋一。沿输入方向只有参考磁量子数 $-5/2$ 能通过，耦合系数的平方为 $3/8$。五次帧算子 $S$ 的谱为 $10/9$（四重）和 $16/9$（二重），故通过后重数向量为 $\sqrt g f_i$，$g=5/63$，磁量子态仍是沿输入方向极化的自旋一。由 $\sum_vf_vf_v^*=I$ 与 $\|f_i\|^2=3/4$，按 $f_vf_v^*$ 读出重数时正确率为 $9g/16$，误报率为 $3g/16$。对输出作均匀抽样，即可在各 $C_i=1/40$ 时得到 $W=1/120$。

再将极化载体与第八比特耦合。总自旋 $3/2$ 时只报告上半球四点，$1/2$ 时只报告下半球四点。令 $d=1/\sqrt3$，各分支在本侧和对侧输入上的概率 $(a,b)$ 依次为 $((2+d)/3,(2-d)/3)$ 和 $((1+d)/3,(1-d)/3)$。设 $X=\sum_{v\text{ 在本侧}}f_vf_v^*$，其谱为 $1,1,(1+d)/2,(1-d)/2,0,0$。这个谱可由半球四阶 Gram 矩阵的迹 $3$、平方的迹 $8/3$ 以及至多二秩的单位阵差读出。取 $R=bI+(a-b)X$ 和 $D=\operatorname{tr}(XR^{-1})/4$。面轴四分之一转动保证本侧各 $f_v^*R^{-1}f_v=D$。给顶点 $v$ 的测量效应取为 $R^{-1}f_v f_v^*R^{-1}/(40gaD^2)$，剩余效应归放弃。对 $X$ 的六个特征值 $\xi$ 代入 $\xi/[40gaD^2(b+(a-b)\xi)^2]$，两分支的效应和范数分别小于 $0.574$ 和 $0.963$，因此测量可实现。

每个输入的正确率恰为 $1/40$。对八个输入求和时，顶点 $v$ 的总报告率为 $1/(40aD)$。两分支的 $D$ 分别为 $927/770-243\sqrt3/1540$ 和 $99/32-27\sqrt3/32$，代入 $W=\tfrac1{80}\sum(1/(aD)-1)$ 即得右端。
:::

::: {.theorem #thm-klein64-six-two-detector title="固定六加二参考态时的双向误报界" status="written-proof" proof="pf-klein64-six-two-detector" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, Two-sided detector bounds for a fixed six-plus-two reference" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
把一对相反顶点分给两个参考端口，其余六个顶点分给另一块。在每个大小为 $m$ 的块上，对相应顶点自旋态的有序乘积施加 $3P_{m/2}+P_{m/2-1}$ 并归一化，取两块的乘积作为固定参考态。在前述七信号模型中，要求每个顶点的正确率 $C_i\ge1/40$，则这枚参考态在所有旋转不变测量上的最小每次误报概率满足
$$
0.0020211300<\tau_{6|2}^{\rm fixed}(1/40)<0.002743353745.
$$
允许优化所有二分可分参考态时，右端仍是可达误报率的上界。
:::

::: {.proof #pf-klein64-six-two-detector}
将那对相反顶点取为 $(1,0),(0,1)$。其余六个自旋态为 $(\sqrt{2/3},\omega^s/\sqrt3)$ 与 $(1/\sqrt3,-\sqrt{2/3}\,\omega^s)$，其中 $\omega=e^{2\pi i/3}$，$s=0,1,2$。在总自旋 $J=n/2$ 上，令 $V_i$ 为顶点 $i$ 的信号与参考态的联合系数矩阵，行标记重数，列按磁量子数递减排列。旋转不变测量在重数空间上看到 $\sigma_i=V_iV_i^*$，其迹包含进入此扇区的概率。下文的 $S=\sum_i\sigma_i$ 在每个扇区分别计算。

在 $J=1/2$ 上采用这枚参考态已有的零错读出，把各正确率以独立舍弃调至 $p=4/397$。在 $n=3,5$ 上分别分配正确概率 $c_3=9/1000$、$c_5=1/40-p-c_3$。取 $q_i=\psi_i^{\otimes n}$ 在归一化 Dicke 基下的坐标，定义
$$
z_i=(S+I/1024)^{-1}V_i\overline{q_i},\qquad
d_i=z_i^*\sigma_i z_i,\qquad E_i=c_n z_i z_i^*/d_i .
$$
于是 $\operatorname{tr}(E_i\sigma_i)=c_n$。令 $Z$ 以 $z_i$ 为列。对 $\operatorname{diag}(d_i/c_n)-Z^*Z$ 作区间 $LDL^*$ 消元，两扇区的最小主元分别超过 $14,84$，故各自剩有正的弃权效应。两个扇区每次尝试的平均误报分别介于 $0.00159432524338$ 与 $0.00159432524340$、$0.00114902850104$ 与 $0.00114902850106$ 之间。其余扇区均弃权，每个顶点的总正确率恰为 $1/40$。这枚参考态的零错读出及其正确率 $4/397$ 见[@thm-klein64-noisy-preparation-tag]的证明。

下界同时约束这枚参考态上的每一种读出。取 $t=23/4$ 和 $\epsilon=10^{-7}$，在 $n=1$ 取 $A$ 的列为 $V_i\overline{\psi_i}$，$e=(1,\ldots,1)/\sqrt8$。令 $Y_1=\epsilon I+(59/50)A(I-ee^*)A^*$，其余扇区令 $Y_n=\epsilon I$。对每个顶点及八个扇区，区间消元给出 $Y_n+tS-(1+t)\sigma_i\succ0$。分别乘报告该顶点的正效应并取迹求和，由每个扇区的效应和至多为 $I$，得到 $C-tW\le\sum_n\operatorname{tr}(Y_n)/8$，其中 $C=\sum_i C_i/8$。代入 $C\ge1/40$ 得 $W\ge0.00202113002409\ldots$。核验程序将八个参考自旋依次与信号自旋 $7/2$ 耦合，使用 256 位球区间复算两个效应和与全部 64 个对偶不等式。[固定版本核验程序](https://github.com/the-omega-institute/trureturing-experiments/tree/52d0e3a162da10b722d4c22023f9124fd03e7a92/experiments/octarcon-six-two-vertex-detector)
:::

::: {.corollary #cor-klein64-reference-score-fidelity title="参考态制备误差下的误报下界" status="written-proof" proof="pf-klein64-reference-score-fidelity" repository="https://github.com/the-omega-institute/trureturing-books" source="Appendix J.8, A wrong-report bound under preparation error" request="https://github.com/the-omega-institute/trureturing-requests/issues/1566"}
以刚才六加二分块的纯参考态 $|r\rangle$ 为制备目标。实际八比特参考态 $\rho$ 与顶点标签独立，记保真度平方为 $F=\langle r|\rho|r\rangle$。在七份信号、均匀顶点先验和共同未知转动下，若每个顶点的正确报告率至少为 $1/40$，则 $F\ge0.9999$ 时，每种转动不变读出器的平均误报率都大于 $0.0011011$。要做到零误报，必须有 $F\le206713175623/207000000000$。实际参考态可以是混态，也可以跨此分割纠缠。
:::

::: {.proof #pf-klein64-reference-score-fidelity}
按正确、错误、弃答的顺序，给三个结果赋分 $h=(1,-t,0)$，其中 $t=23/4$。固定同一读出器，记目标参考态上的结果分布为 $q$，实际参考态上的分布为 $p=(C,W,1-C-W)$。上面的对偶证书给出 $q\cdot h\le b=5351401/400000000$。用同一均匀先验制备信号、读出并按真实标签计分，便得到参考态上的三结果测量。测量后的经典保真度满足 $F\le(\sum_k\sqrt{p_kq_k})^2$。具体地，取内积为 $\sqrt F$ 的两个纯化，把每个测量效应的正平方根分别作用到两边，再用柯西–施瓦茨不等式并求和。

取 $0<\lambda<1/(t+b)$，令 $D_k=1+\lambda(h_k-b)$。由 $\sum q_kD_k\le1$，加权柯西–施瓦茨不等式给出 $F\le\sum p_k/D_k$。记 $c=1/40$，用 $C\ge c$ 及 $D_C>D_A>D_W$ 得
$$
W\ge\frac{F-c/D_C-(1-c)/D_A}{1/D_W-1/D_A}.
$$
代入 $\lambda=7/200$ 与 $F=0.9999$，右边为 $0.00110110329\ldots$。取 $W=0$ 并令 $\lambda$ 趋于上端点，得到 $F\le(t+b)[c/(1+t)+(1-c)/t]$。这给出陈述中的分数。只使用这条标称得分不等式时，三个结果的经典分布可以取到该端点。具体地，取 $p=(c,0,1-c)$，令 $H$ 为该端点值、$D_C=(1+t)/(t+b)$、$D_A=t/(t+b)$，再取 $q_C=c/(HD_C^2)$、$q_A=(1-c)/(HD_A^2)$ 与 $q_W=1-q_C-q_A=117965473/139207500000>0$。直接代入得 $q_C-tq_W=b$ 与 $(\sqrt{p_Cq_C}+\sqrt{p_Aq_A})^2=H$。物理参考态与读出器能否取到它仍待确定。
:::
