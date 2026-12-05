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
