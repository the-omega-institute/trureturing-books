# G.12.2 端点轴等价类与迹噪声

以下给出在共同端点轴标架下可读的实际尖点输运数据。 [标量报告相同的两组比例](appendix-a-tip-joint-clock-and-transport.md#ou-body-intrinsic-tip-shape-ambiguity)

## 端点轴换标架保留哪些旋转数据 {#ou-body-intrinsic-tip-endpoint-frame}

固定切向三维空间内的有向登记端点轴 $e$，允许横向标架绕它转动。相对输运 $R$ 的旋转角满足 $0<\vartheta<\pi$ 时，下面一对观测可分类在此换标架下等价的旋转。
$$
\operatorname{tr}R,\qquad e\cdot V(R)
$$
迹确定 $\vartheta$。对有向旋转轴 $n$，反对称向量为 $V(R)=\sin\vartheta\,n$，故第二项确定 $e\cdot n$。任一绕 $e$ 固定轴的旋转可把 $n$ 的任一横向分量转到长度相同的另一个分量，给出所需的共轭。角为零时只有恒等旋转。角为 $\pi$ 时反对称向量为零，此时附加不变量 $e^\mathsf{T}Re=2(e\cdot n)^2-1$ 分类绕 $e$ 旋转下不定向的轴。这些结论针对旋转表示本身，也适用于由门字实现的移动标架。

在前节映射中用直接相对投影 $e\cdot V(R)=0$ 作为第二个观测，也能构造配对的比例组。原来的两个闭路旋转都为 $I+O(\epsilon^2)$，故与成对反对称报告的差为 $O(\epsilon^4)$，两者给出同一个极限映射。相同的不动点证明得到同一纵坐标处的两组精确比例，共有长度和迹，直接轴向投影为零。充分小尺度下两相对旋转的角都大于零且小于 $\pi$。对齐两个有向端点轴后，这两旋转通过绕该轴的旋转共轭。在共同的完整登记中，其输运向量在 $\gamma^{-3}$ 阶有差。

### 两个商空间坐标及其锐噪声界 {#ou-body-intrinsic-tip-endpoint-frame-noise}

取单位四元数提升，实坐标为 $c$，沿 $e$ 的虚部为 $z$，横向虚部范数为 $r$。置 $p=c+\mathrm i z$，则 $|p|^2=1-r^2$。提升变号使 $p$ 变为 $-p$，绕 $e$ 转动可对齐等长的横向分量。故复数平方 $p^2$ 确定等价类，取值范围为闭单位圆盘。它的两个实坐标是旋转观测
$$
\operatorname{Re}(p^2)=\tfrac12(\operatorname{tr}R-e^\mathsf{T}Re),\qquad
\operatorname{Im}(p^2)=e\cdot V(R).
$$
这由 $\operatorname{tr}R=4c^2-1$、$e^\mathsf{T}Re=1-2r^2$ 及 $e\cdot V(R)=2cz$ 得到。一个连续标量无法在此商空间单射。它在边界圆上的限制将给出到区间的同胚，但删去区间内点会使其断开，删去圆上一点仍连通。

两个此类等价类之间的射影弦距 $d$ 满足
$$
d^2=\min_{\sigma=\pm1}|p-\sigma p'|^2+(r-r')^2\ \le\ 2|p^2-(p')^2|.
$$
复数平方差可分解为 $(p-p')(p+p')$，两因子的模均不小于其中较小者。此外 $(r-r')^2\le|r^2-(r')^2|=\big||p^2|-|(p')^2|\big|$。故两个报告的误差均在 $\eta$ 内时，商空间一致恢复误差为 $O(\sqrt\eta)$。作配对下界，取恒等旋转与 $(c,z,r)=(\sqrt{1-t^2},0,t)$ 的提升。二者商报告相差 $t^2$，弦距至少为 $t$。

若要求每个报告都是一个固定参照的不变迹，充要数目为三个。要使其相对迹在绕 $e$ 转动时不变，参照的四元数提升须无横向分量。否则以纯横向单位虚部作候选提升，平方重叠随横向角变化。两个轴向参照迹给出 $(c,z)$ 上两个线性形式的平方。若两形式独立，恰使一个形式变号，就可得到报告相同的不同商空间点，并可同时缩放进入圆盘。两形式相关时至多给出一个独立标量。以 $1$、$e$ 及任一满足 $AB\ne0$ 的单位 $A+B e$ 为提升，三个参照迹确定 $c^2,z^2,cz$ 及 $p^2$。坐标登记 $e=i$ 时，可在两条纯原生参照 $1,i$ 之外使用有理轴向连接门 $(-7+24i)/25$。

### 以纯原生参考迹作仿射恢复 {#ou-body-intrinsic-tip-endpoint-native}

在坐标端点轴 $e=i$ 处，两个商空间坐标可由六个原始原生参照迹的仿射组合恢复。六是仿射恢复所需的最少数目。达到此数目时恰有四套参照集合。

记四元数坐标为 $(c,x,y,z)$。坐标参照 $1$ 和 $i$ 给出 $c^2$ 与 $x^2$。已知单位范数时，每条归一化半单位参照的迹为
$$
(c+s_1x+s_2y+s_3z)^2-1,\qquad s_1,s_2,s_3\in\{-1,1\}.
$$
平均 $s_1=1$ 的四个半单位参照迹，得到 $2cx$。因此这四个迹配合两个坐标迹即可恢复 $p^2=(c+\mathrm i x)^2$。

为证必要性，半单位二次型具有相同且正比于恒等的对角项。因此实坐标 $c^2-x^2$ 至少需要两条坐标参照。预算恰为两条时，它们改动的对角项只能是 $c,x$，因为仅去掉这两个指标才留下相同的目标对角元。虚坐标 $2cx$ 需要使用半单位参照迹的加权和。在八个符号三元组对应权重的 Walsh 展开中，一次或二次的六个系数除 $s_1$ 的系数外均须消失。余下形式为 $A+B s_1+D s_1s_2s_3$，其中 $B\ne0$。在固定 $(s_1,s_1s_2s_3)$ 的四个二元素组内，权重各自恒定。所得二乘二表格的两条对角线和相等。所以非零权重至少占两组，使用四个半单位。恰占两组时，该等式及 $B\ne0$ 给出四种选择。可以固定 $s_1$ 或 $s_2s_3$，各选一种符号。这涵盖全部最小集合。

### 原生原始报告的精确预算与一致稳定预算 {#ou-body-intrinsic-tip-endpoint-native-nonlinear}

在坐标轴 $e=i$ 下，允许任意反演算法时，精确恢复端点轴等价类仍至少需要六个互异的原生参照。成功的六参照组恰是上面的四个仿射构造。若要求对有界报告误差有一致 Lipschitz 界，则需要八个原生参照。每套成功的六参照或七参照组，其最坏误差仅为平方根阶。

精确有限分类使用如下几何检验。令 $E=\operatorname{span}\{1,i\}$，将参照分成正交补为 $U,W$ 的两组。若两个单位提升报告相同，其差与和正交并分别落入这样一对 $U,W$。反过来，两补空间中的任意非零正交向量可用同一比例缩放，作为两个单位提升的差与和，并给出相同报告。当且仅当这两个向量在 $E$ 上的投影均非零时，两个端点轴等价类不同。这是因为平面投影只模共同符号，而投影后的差与和正是这两个向量的投影。

任一投影秩为零时，该切分无此歧义。两秩均正且有一个为二时存在歧义。在另一空间取一个投影非零的向量。它的内积泛函之核的余维至多为一，无法包含于秩二投影之核。两秩均为一时，令 $\alpha,\beta$ 为 $U,W$ 投影的非零线性坐标。当且仅当 $U\times W$ 的内积是 $\alpha\otimes\beta$ 的非零倍数时，无此歧义。为证必要性，任取满足 $\alpha(u)\ne0$ 的 $u$，$W$ 上的泛函 $\langle u,\cdot\rangle$ 必须是 $\beta$ 的非零倍数，否则其核含有 $\beta$ 非零的向量。线性使倍数关系延伸到全部 $u$，且倍数泛函本身须为 $\alpha$ 的非零倍数。反向由该乘积直接得出。在仓库根目录运行 `python3 books/omega-unification/replay/native-endpoint-quotient-certificate.py`，按此检验穷举至七个参照的全部子集。成功的七参照组为四个最小构造各添一条参照，或使用相同四个半单位配坐标参照 $1,j,k$ 或 $i,j,k$。

为作噪声下界，从 $E$ 内的单位提升出发，加入长度为 $t$ 的横向分量，并将其平面分量乘以 $\sqrt{1-t^2}$。所有坐标参照的变化均为 $t^2$ 阶。若半单位组固定 $s_1$，在 $E$ 中选取垂直于公共参照投影的初始提升。若还有一条半单位参照，再使横向方向垂直于该参照的横向投影。若半单位组固定 $s_2s_3$，则选垂直于公共横向直线的横向方向。若另有半单位参照，可使初始提升垂直于该参照在 $E$ 中的投影。两类的所有报告一阶改变量都为零，而商空间弦距至少为 $t$。这证明即使使用各条原始数值，下界仍为 $\sqrt\eta$ 阶。前述仿射组合给出同阶上界，七参照组遗漏的平面平方可用已知单位范数恢复。

为得到 Lipschitz 构造，取 $1,i$、四个满足 $s_1=1$ 的半单位，以及两个满足 $s_1=-1$、$s_2=1$ 且 $s_3$ 各取一符号的半单位。记 $p=(c,x)$、$w=(y,z)$、$a=c+x$ 与 $b=c-x$。前六报告对四个半单位按符号平均，给出 $pp^\mathsf T$、$yz$、$ay$ 及 $az$。在两个新增迹中扣除 $b^2$、$y^2+z^2$ 与已知带符号交叉项，给出 $b(y+z)$、$b(y-z)$。故观测还给出全部 $pw^\mathsf T$。若两个单位提升的报告接近，则要么两者的平面范数都离零有正距离，要么两者的横向范数都离零有正距离，因为平面范数平方差受报告差的常数倍控制。在第一种情形下，$pp^\mathsf T$ 在符号意义下以 Lipschitz 精度恢复 $p$，且 $\|pw^\mathsf T\|_{\mathrm F}/\|p\|$ 恢复横向范数。第二种情形下，由单位范数恒等式以 Lipschitz 精度恢复横向范数，再以该范数除 $pw^\mathsf T$。两个单位横向因子的内积绝对值至多为一，因此归一化张量的 Frobenius 距离控制平面坐标的射影距离。两种估计给出一致线性商弦距界。在正则商空间点作光滑扰动给出匹配的线性下界。

## 弱支轴向零点的长墙过渡 {#ou-body-intrinsic-tip-unequal-wall}

`ARGUED` 在弱支构造中取正的法向腿角比例 $X,M,Y$，沿用三分量输运计算的有向登记。记 $L=\log(1/\epsilon)$，以 $V$ 表示精确相对输运的反对称向量。近恒等的单位旋子提升为 $q=w+\mathbf v$，满足 $V=2w\mathbf v$。记 $\chi$ 为使用公共返回腿的两条端点轴读数之差。因各闭路输运均为 $I+O(\epsilon^2)$，它与 $e\cdot V$ 相差 $O(\epsilon^4)$。[不等法向腿角](appendix-a-tip-joint-clock-and-transport.md#ou-body-intrinsic-tip-unequal-angles)

短墙积与长墙积的正归一化如下，其中 $q_0=w$，且 $1\le j\le3$ 时 $q_j=v_j$。
$$
P_{\mathrm S}(q)=q_0q_1q_2q_3\!\!\prod_{s_i=\pm1}(q_0+s_1q_1+s_2q_2+s_3q_3),\qquad
P_{\mathrm L}(q)=\prod_{0\le i<j\le3}(q_i^2-q_j^2).
$$

零尺度的弱支转角位于纬度 $b=a+M$，角坐标为 $(k_y,k_z)$。法向直角与除幂后的实际等长方程为
$$
Xk_y+Yk_z=k_y^2+k_z^2,\qquad
k_y^2+(k_z-Y)^2=\left(Y+aX/b\right)^2.
$$
线性化给出 $k_y=Ya/M+O(a^2)$、$k_z=-Xa/M+O(a^2)$。直边比较多边形的面积第二分量为 $-Mk_z/2$。反行跨纬腿增加 $k_z[\mu-(a+b)/2]$，其中 $\mu=(ab/M)\log(b/a)$。故固定纬度的输运第二分量系数为 $A_2=k_z(\mu-b)=Xa+O(a^2\log(1/a))$。一致三阶输运系数在 $a=0$ 为 $(-MXY/4,0,0)$，其偏差为 $O(a\log(1/a))$，四阶输运余项在正比例紧集上一致。

对 $a\sim M^2\epsilon/(4L)$ 附近的 $\chi$ 零点，逐项代入得
$$
v_1\sim-\frac{MXY}{8}\epsilon^3,\qquad
v_2\sim\frac{XM^2}{8L}\epsilon^3,\qquad
v_3\sim\frac{XM^2}{8}\epsilon^3.
$$
所以短墙积 $P_{\mathrm S}$ 渐近于 $-M^5X^3Y\epsilon^9/(512L)$。当 $Y\ne M$ 时，充分小尺度下三个虚坐标的平方两两不等，且
$$
\epsilon^{-18}P_{\mathrm L}\longrightarrow
\frac{M^8X^6Y^2(M^2-Y^2)}{262144}.
$$
含实坐标的因子趋于一，其余因子按虚坐标 $1,2,3$ 的顺序取差。

还能求出对数修正。其余固定纬度分量为 $A_1=-(Yk_y+Xk_z)/2$ 与 $A_3=Mk_y+(X-k_y)(\mu-a)$。小 $a$ 展开给出
$$
MA_1-XA_2+YA_3
=XYa[\log(1/a)+\log M-1+c]+O(a^2\log(1/a)),
\qquad c=\frac{Y^2-X^2}{2XY}.
$$
在轴向零点 $a_*$，记 $B_*=M^2\epsilon/(4a_*)$。轴向三阶项和一致余项给出 $B_*-\log B_*=L+\log(4/M)-1+c+o(1)$。因此 $B_*=B+o(1)$，其中 $B=L+\log L+\log(4/M)-1+c$。记 $b_*=1/B_*$、$d=c+X/Y$，三个虚坐标的展开为
$$
\mathbf v=\frac{\epsilon^3}{8}\bigl(-MXY(1+cb_*),\ XM^2b_*,\ XM^2(1+db_*)\bigr)+O(\epsilon^4).
$$
第三项使用 $YV_3=-MV_1+XV_2+O(\epsilon^4)$。由 $c+d=Y/X$，短墙积的分母可由 $L$ 精细到 $B-Y/X+o(1)$。在 $Y=M$ 时，提取因子 $(XM^2\epsilon^3/8)^6$ 后，三个虚坐标平方差的乘积为 $2(X/Y)b_*[1+5(c+d)b_*/2+O(b_*^2)]$。此处长墙积的分母精细到 $B-5Y/(2X)+o(1)$，分子为 $M^{11}X^7\epsilon^{18}/131072$。

在条件纵坐标 $\gamma$ 上，取 $Y=M+\delta/\log\gamma$ 且 $\delta$ 有界，可分辨更窄的过渡区。乘积标定给出 $\epsilon\gamma\to 1/(2\sqrt{X^2+2M^2})$，故 $L/\log\gamma\to1$。端点轴首项为 $(M,-X,Y)/\sqrt{X^2+M^2+Y^2}$，带有一致 $O(\epsilon)$ 误差。在轴向零点，
$$
M(V_1+V_3)=(M-Y)V_3+XV_2+O(\epsilon^4),\qquad
\frac{L(V_1+V_3)}{\epsilon^3}\longrightarrow\frac{XM}{4}(X-\delta).
$$
由 $(V_1-V_3)/\epsilon^3\to-M^2X/2$ 得
$$
\frac{L}{\epsilon^{18}}P_{\mathrm L}\longrightarrow
\frac{M^{11}X^6(X-\delta)}{131072}.
$$
特别地，$Y=M$ 属于正长墙积一侧。$X=M=Y=1$ 的短墙、长墙系数分别为 $-1/512$、$1/131072$。

每个充分大的条件纵坐标上都存在 $\chi=0$ 且长墙积精确为零的路线。为避免预设轴向零点唯一，在 $(M^2/4,X)$ 附近改变 $(u,\delta)$，令 $a=\epsilon u/\log\gamma$、$Y=M+\delta/\log\gamma$，并记 $D=\sqrt{X^2+M^2+Y^2}$。连续读数对
$$
\left(\epsilon^{-3}\chi,
\frac{\log\gamma}{\epsilon^3}[V_1+V_3-D\chi/M]\right)
$$
在邻域内一致趋于
$$
\left(\frac{XM(u-M^2/4)}{\sqrt{X^2+2M^2}},\
\frac{Xu}{M}(X-\delta)\right).
$$
第二项由 $D\chi=MV_1-XV_2+YV_3+O(\epsilon^4)$、$V_2\sim\epsilon^2Xa$ 与 $V_3/\epsilon^3\to Xu$ 得出，两条极限都使用同一组一致输运估计。极限映射在 $(M^2/4,X)$ 的雅可比可逆。用其局部逆将零点附近的闭球拉回参数域。精确读数在闭球坐标中一致接近恒等映射，恒等映射减去读数所得的映射把闭球映入自身。由布劳威尔定理有不动点，故精确满足 $\chi=0$、$V_1+V_3=0$。于是 $P_{\mathrm L}=0$，三个虚坐标均非零且 $P_{\mathrm S}<0$。参考恒等输运满足 $P_{\mathrm S}=0$。

两读数同时为零时，$(Y-M)V_3=XV_2+O(\epsilon^4)$。由分量展开和 $\epsilon B^2\to0$，有 $Y-M=X/(B+d+o(1))$。换成条件纵坐标，
$$
Y-M=
\frac{X}{\log\gamma+\log\log\gamma+\log(8\sqrt{X^2+2M^2}/M)-1+M/X+o(1)}.
$$

### 联立零点的局部唯一性与两条读数的精度 {#ou-body-intrinsic-tip-unequal-wall-stability}

固定 $X,M>0$，记 $\ell=\log\gamma$，取 $a=\epsilon u/\ell$ 与 $Y=M+\delta/\ell$。置 $D_0=\sqrt{X^2+2M^2}$，令 $\epsilon_0$ 是 $Y=M$ 时按乘积标定得到的尺度。记 $C=V_1+V_3$，用固定单位表达读数对
$$
F_\gamma=\left(\epsilon_0^{-3}\chi,
\ell\epsilon_0^{-3}(C-D_0\chi/M)\right).
$$
它在 $(u_0,\delta_0)=(M^2/4,X)$ 的邻域中按 $C^1$ 趋于
$$
F_0(u,\delta)=\left(\frac{XM}{D_0}(u-u_0),\
\frac{Xu}{M}(X-\delta)+\frac{\delta XM}{D_0^2}(u-u_0)\right).
$$
最后一项来自用 $D_0$ 代入 $D=\sqrt{X^2+M^2+Y^2}$ 的修正，因为 $\ell(D-D_0)/M\to\delta/D_0$。

先固定射击变量并取 $\mathcal D=a\partial_a$。在跨纬腿的变量 $x=R_a/R$ 下，定义式是 $T f(\epsilon T)=aU f(\epsilon aU)/x$，其中 $U$ 位于正紧区间。对 $T$ 及其尺度和形状导数已有的 $O(a/x)$ 界在施加 $\mathcal D$ 后仍成立。积分下端及其导数均为 $a$ 阶。在下端取每个普通 $x$ 导数最多损失一个 $a$ 的倒数，并伴有一个 $a$ 阶的下端导数。因此正规化角扫积分的 $\mathcal D$ 导数是 $O(a\log(1/a))$。跨纬长度超额为 $O(\epsilon^3a)$，施加 $\mathcal D$ 后同阶。共同的经向长度在对射击方程除幂之前消掉。

低纬短腿将实际纬度写为 $\epsilon aU$，其中 $U=1+\epsilon^2Z$，并以 $\epsilon\Phi$ 表示沿大圆的角参数。令 $Z,\Phi$ 的撇号表示仿射参数导数，且 $r(t)=t f(t)$。除幂后的方程为
$$
Z''=U f(\epsilon aU)r'(\epsilon aU)(\Phi')^2/h^2,\qquad
\Phi''=-2\epsilon^2 r'(\epsilon aU)Z'\Phi'/[U f(\epsilon aU)].
$$
零尺度边值问题是三角形系统，满足 $\Phi''=0$。速度为 $\epsilon^2aG$，其中 $G^2=h^2\epsilon^2(Z')^2+U^2 f^2(\Phi')^2$ 在指定角弦附近有正下界。经向单位切向分量除以 $\epsilon$ 后是 $hZ'/G$，长度除以 $\epsilon^2$ 后是 $a\int G$。系数在 $a=0$ 正则，$\mathcal D$ 导数一致为 $O(a)$。高纬短腿始终位于正则纬度。对缺陷按 $\epsilon$ 的幂除去低阶项时使用 Taylor 积分余式，其低阶系数对所有 $a$ 消失，故保有一次 $\mathcal D$ 的估计。一致可逆的射击雅可比把这些界传给精确形状变量。正比例紧集上还保有一次普通 $Y$ 导数的相应界。

把估计代入精确的速度角输运，分量展开的余项在取一次 $\mathcal D$ 或 $Y$ 导数后保持原阶。在新坐标中 $\partial_u=\mathcal D/u$，且 $\partial_\delta\epsilon=O(\epsilon/\ell)$。代入 $a=\epsilon u/\ell$ 得到所述 $C^1$ 极限，以及 $\partial_\delta(F_\gamma)_1=O(1/\ell)$。极限雅可比在零点的行列式为 $-X^2u_0/D_0$。在小的凸邻域内，各雅可比一致接近该可逆线性映射。沿线段积分给 $F_\gamma$ 一致双 Lipschitz 界，因此该邻域内的联立零点唯一。

若原始读数 $\chi,C$ 各有绝对误差 $\eta$，双 Lipschitz 界给出 $|\Delta\delta|=O(\ell\eta/\epsilon_0^3)$。再用第一条正规化读数的非零 $u$ 导数及小的 $\delta$ 导数，得到 $|\Delta u|=O(\eta/\epsilon_0^3)$。换回实际参数，最优局部误差阶为
$$
\left|\Delta Y\right|\asymp\min(1/\ell,\eta/\epsilon_0^3),\qquad
\left|\Delta a\right|\asymp\min(\epsilon_0/\ell,\eta/(\ell\epsilon_0^2)).
$$
上界是在固定较小坐标域内的最坏误差。下界分别固定 $u$ 改变 $\delta$ 或固定 $\delta$ 改变 $u$，取两组读数的中点作共同带噪报告。这两个方向上的原始导数分别是 $O(\epsilon_0^3/\ell)$ 与 $O(\epsilon_0^3)$。饱和量为各参数的坐标域直径。

在联立零点附近的精确 $\chi=0$ 曲线上，长墙积是 $C$ 乘以一个 $\epsilon_0^{15}$ 阶的因子。这里 $v_1^2-v_3^2=(V_1-V_3)C/(4w^2)$，其余两个虚坐标平方差各为 $\epsilon_0^6$ 阶，含实坐标的因子趋于一。乘因子除以 $\epsilon_0^{15}$ 后沿曲线按 $C^1$ 趋于 $M^{10}X^5/32768$。所以 $|d P_{\mathrm L}/dY|$ 是 $\epsilon_0^{18}$ 阶。轴向零曲线上单独读 $P_{\mathrm L}$ 时，最优 $Y$ 误差为 $\min(1/\ell,\eta/\epsilon_0^{18})$ 阶。有向线性坐标 $C$ 在该曲线上的斜率为 $\epsilon_0^3$ 阶。它将绝对观测误差放大到 $\gamma^3$ 阶，原长墙积则对应 $\gamma^{18}$ 阶的放大。

### 精确保留长墙的门字 {#ou-body-intrinsic-tip-exact-wall-gates}

在共同登记中使用单侧 Hurwitz 单位与 $g_i^2$ 的坐标共轭，其中 $g_i=(3+4i)/5$。长反射 $\tau(w,x,y,z)=(w,-z,y,-x)$ 是四元数共轭后再以单位纯虚元 $(i+k)/\sqrt2$ 作内共轭。它反转乘法顺序且平方为恒等。它保持 Hurwitz 单位，并将每个坐标连接门送到某个同类连接门或其逆。因此将门字倒序并逐字母代换即可实现 $\tau$，每个字母的成本有固定上界。[双侧有理连接门给出的纯因子](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)

取轴向读数与长墙积同时为零时登记的旋子 $q$，满足 $x+z=0$。其正平方根 $q^{1/2}$ 的虚部同向，仍在该长墙。选与 $q^{1/2}$ 相距不超过 $s$ 的门字 $h$。新门字 $h\tau(h)$ 在施加反演时因倒序而保持，故精确落在长墙上。由范数乘法和 $\tau$ 的等距性，它距 $q$ 至多 $2s$。短墙距离为 $\epsilon^3/\log(1/\epsilon)$ 阶，取 $s$ 为其充分小的固定比例，所得门旋子保留三个虚坐标的符号，短墙积严格为负。

有限对称代数字母表沿用前述门读数的谱隙编译界。腿角比例固定时，$s$ 为 $\gamma^{-3}/\log\gamma$ 阶，所需字长为 $O(\log\gamma+\log\log\gamma)$。

单位门旋子的系数为有理数。设 $p$ 为相应的原始整数提升。范数 $N=\|p\|$ 是有理数且模方是整数，故 $N$ 为整数。虚部范数为 $\gamma^{-3}$ 阶，因此正实坐标 $w'=p_0/N$ 的亏量 $1-w'$ 为 $\gamma^{-6}$ 阶。差 $N-p_0$ 为正整数，所以 $N=\Omega(\gamma^6)$、$N^2=\Omega(\gamma^{12})$。若使用 $k$ 个分母为 $25$ 的纯连接字母，将旋子乘以 $25^k$ 后落入 Hurwitz 整数序。门字中的单位已经在该序中，连接门清除分母后也在该序中。故 $N\le 2\cdot25^k$，得到 $k\ge (6/\log 25)\log\gamma-O(1)$。

短反射 $\rho(w,x,y,z)=(w,x,-y,z)$ 是四元数共轭后再以 $j$ 作内共轭，也以固定开销保持字母表，且与 $\tau$ 交换。它将编译结果送到同一长墙上的另一门旋子，反转短墙积。因 $\rho$ 是 $F_4$ 的短反射，两个精确门旋子的扩展急性回返剖面相同，短墙符号区分其原生登记类。[急性原生词可达性与尖点合并](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits)
