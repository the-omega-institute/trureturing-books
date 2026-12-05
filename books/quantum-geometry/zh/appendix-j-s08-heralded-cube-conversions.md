# J.8 立方体对跖转换的精确成功率 {#sec-heralded-cube-conversions}

装置收到同一纯量子比特的 $n$ 份副本，只知道其 Bloch 向量指向立方体的某个顶点。装置可以报告失败；一旦报告成功，就必须输出该顶点的 $m$ 份精确对跖态。在最不利的顶点上，成功率最多能有多大？八份输入、十份输出时答案是 $4/5$。同一个平面计算适用于所有正整数 $n,m$。八个顶点的非正交图及六份可逆编码见[第 39.11 节](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-reversible-cube-code)。

::: {.theorem #thm-klein64-heralded-copy-frontier title="立方体对跖转换的最优成功率" status="written-proof" proof="pf-klein64-heralded-copy-frontier" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7429598049" request="https://github.com/the-omega-institute/trureturing-requests/issues/1534"}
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
为每个顶点 $i$ 选一个单位旋量，用 $z_{ij}$ 表示非零内积的单位复相位。在 Hamming 距离一和二上分别令 Hermitian 矩阵 $A_k,B_k$ 的元素为 $z_{ij}^k$，其余位置填零。这两类内积的模分别为 $a,b$，对跖顶点相互正交。输入 Gram 矩阵因而是 $G_n=I+a^n A_n+b^n B_n$，自旋翻转给出的输出 Gram 矩阵为 $\overline{G_m}$。在等距扩张中，顶点 $i$ 的成功输出是指定的纯态与环境向量的张量积。环境向量的 Gram 矩阵 $T$ 半正定，其对角元是各顶点的成功率。失败分支的 Gram 矩阵为 $G_n-\overline{G_m}\circ T\succeq0$，其中 $\circ$ 表示逐项乘积。反过来，将两个半正定矩阵分解为 Gram 向量，分别附上正交的成功、失败标志，再把所得等距映射从输入张成空间延拓即可。[成功分支的 Gram 判据](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7429317615)

对立方体保向旋转取平均后，各顶点成功率相同，且共同值 $p$ 至少等于原最小值。若原旋量旋转为 $d_i\psi_{Ri}$，边相位变为 $z_{Ri,Rj}=d_i\bar d_j z_{ij}$。按这些相位的 $n+m$ 次幂对 $T$ 做群平均，可保持两项半正定条件。同一距离的有向边在群作用下构成一个轨道，含每条边的反向。故 $p>0$ 时，平均后 $T/p$ 的对角元均为一，两类边上的元素分别为 $xz_{ij}^{s}$、$yz_{ij}^{s}$，其中 $x,y$ 为实数。对跖位置的元素不进入失败矩阵。可取的 $(x,y)$ 恰为所有密度矩阵 $\tau$ 给出的 $(\operatorname{tr}(\tau A_s),\operatorname{tr}(\tau B_s))/3$。对 $8\tau$ 作平均得到单位对角元，每类有 24 条有向边，故除以三。逆向只需取 $\tau=T/(8p)$。

每对距离二的顶点间有两条由距离一的边构成的两步路径，对应三角形相位 $\pm\pi/6$。同一四面体内两条由距离二的边构成的两步路径对应 $\pm\pi/2$。再计入回到原点的路径可得
$$
A_k^2=3I+2\cos(k\pi/6)B_k,\qquad B_k^2=3I+2\cos(k\pi/2)B_k.
$$
若 $\cos(k\pi/6)\ne0$，两矩阵可交换。$B_k$ 的迹为零，故其两个根 $\beta$ 都出现。以 Hamming 奇偶符号作共轭保持 $B_k$、反转 $A_k$，所以每个 $\beta$ 特征子空间上的非零平方根都正负成对出现。联合期望值遍历上述多边形。在例外剩余类上，$A_k^2=B_k^2=3I$ 且 $A_kB_k+B_kA_k=0$。通往距离一邻点的四条混合路径之和等于边相位乘 $4\cos(k\pi/6)$。对跖端点 $i,-i$ 之间，以 $j,-j$ 为中间点得到相反振幅，因为 $P_j+P_{-j}=I$ 且两端正交。它们等模，而 $k$ 为奇数。于是对 $(u,v)\ne0$，$uA_k+vB_k$ 的最大、最小特征值为 $\pm\sqrt{3(u^2+v^2)}$，除以三就给出圆盘的支撑函数。

失败矩阵为 $(1-p)I+(a^n-pa^m x)A_n+(b^n-pb^m y)B_n$。当 $p<1$ 时，对所有密度矩阵取期望，半正定条件等价于 $g\in(1-p)D+pE$。在 $p=1$ 处，失败矩阵半正定且迹为零，故为零，即 $g\in E$。在 $p=0$ 处，输入 Gram 矩阵本身半正定。由上述极端特征值可知原点为 $C_n$ 的内点，故 $D$ 有界。取支撑函数得到包含两个端点的成功率公式。

若两者均为多边形，仅需检验 $D,E$ 的边的外法向。若出现圆盘或椭圆，用 $(1,t),(-1,t)$ 及两个竖直方向参数化。多边形的支撑函数在每段为 $t$ 的仿射函数，圆盘与椭圆的支撑函数为 $\sqrt{1+t^2}/\sqrt3$ 和 $\sqrt{a^{2m}+b^{2m}t^2}/\sqrt3$。在支持顶点变化处和 $h_D-h_E$ 的零点处分段。若两支撑函数相同，$g\in D$ 已保证该方向的不等式。在分母为正的每个开区间，比较比值的驻点值与两端单侧极限，包含无穷远端。常值区间任选一点即可。非常值代数分支的驻点有限。消去根式后隔离实根，再代回原方程排除增根。这样也涵盖比值未定义的相切方向。[平面公式的完整推导](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7429598049)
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

两组各三份时，扇区概率矩阵的行按 $d=0,1,2,3$ 排列，列按 $k=0,1,2,3$ 排列。以上二项概率乘以相应的 Clebsch–Gordan 系数模方，得到
$$
A=\begin{pmatrix}1&0&0&0\\61/108&37/108&1/12&1/108\\34/135&11/27&4/15&2/27\\1/20&1/4&9/20&1/4\end{pmatrix},\qquad B=\operatorname{diag}(1,-1,1,-1)A.
$$
取 $b=(3/185,-1/5,349/555,-1)^T$ 得 $Bb=(3/185)\mathbf1$。又取概率向量 $\lambda=(19,63,72,31)^T/185$，有 $\lambda^TB=(0,0,0,-3/185)$。故任何 $b$ 的最坏带符号偏差至多为 $3/185$，上述决策恰好达到，对应正确率 $(1+3/185)/2=94/185$。多余的副本可弃置。要证明极限，对每对比特作交换测试，其反对称结果的概率为 $d/6$。四个候选均值相隔 $1/6$；做 $s$ 次独立测试后选取距样本均值最近者，由 Hoeffding 不等式，错误率至多为 $2\exp(-s/72)$。[扇区概率与有理数上下界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430713658)
:::

## 从 64 个地址无误读出八类 {#sec-klein64-eight-orbit-readout}

分别制备[第 39.11 节](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#thm-klein64-reversible-cube-code)的两个十二份码字。每个顶点带有一个四面体符号和一个四元集合中的标签。两寄存器共用一套标签；若标签可以同时作任意置换，能区分的只有两个符号和标签是否相同，共八类。测量可以回答「无法判定」，一旦作答就须在每个输入上判对整个类别。

::: {.theorem #thm-klein64-eight-orbit-optimum title="八类有序地址的最优无误读出" status="written-proof" proof="pf-klein64-eight-orbit-optimum" repository="https://github.com/the-omega-institute/trureturing-books" source="Issue 7351, comment 7430368985" request="https://github.com/the-omega-institute/trureturing-requests/issues/1539"}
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

用有理区间代入上述矩阵即可复核各个整数界。对有理端点 $c/d$ 的平方根，取 $j=\lfloor\sqrt{\lfloor10^{32}c/d\rfloor}\rfloor$，用区间 $[j,j+1]/10^{16}$ 包住它，得到 $2.080428166<r<2.080428167$。由此重建的 Gram 达到上界。 [全体分块证书](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430368985) · [原十六维问题的独立界](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430364645)
:::

该最优概率在 $\mathbb Q$ 上的代数次数为八。[八次性证书](https://github.com/the-omega-institute/trureturing-books/issues/7351#issuecomment-7430405768)
