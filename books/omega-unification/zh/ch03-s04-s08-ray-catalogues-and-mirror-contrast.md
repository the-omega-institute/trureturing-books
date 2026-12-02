# D.5 射线目录与镜像对比度

[矩形上的三元比较](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-ternary-rectangle)引出一个更一般的问题。给定一组射线，观察者可以恢复哪些符号，需要多少次运算？答案取决于射线目录、所要求的对比度，以及最终读数所用的参照。

## D.5.1 有符号旋量与射线的次序比较 {#mirror-ou-native-ternary-projective-reading}

`MODEL` 若仪器只读旋量射线，可用射影重叠 $P(U,V)=\langle U,V\rangle^2$ 比较两个终点。三元运算在射线上良定义，因为任一输入变号只会使输出整体变号。用上式两种次序的结果分别与 $C$ 比较，得到

$$
P_\pm=(S\pm D)^2,\qquad P_+-P_-=4SD,\qquad
S=G_{QA}G_{BC}+G_{QB}G_{AC}-G_{QC}G_{AB}.
$$

任意一个代表元变号都会同时翻转 $S,D$，故两个读数及其差均与代表元无关。这一项有序射影检验能区分两种补角当且仅当 $SD\ne0$。例如取 $Q=1,A=i,B=j,C=k$，四个旋量两两正交，$D=1$ 而 $S=0$。两种补角为 $k,-k$，有符号的 AXIOM-Ω 读数为一与零，射影读数都为一。这个例子在保持满秩时仍丢失次序信息。

在上述原生矩形上令 $h=\sin^2a\sin^2b$。正确补角和反向补角的射影读数差的模为 $4h(1-h)$。因此每个严格锐角的非退化矩形都可由此读数辨别两种补角。当 $a=b=\pi/2$ 时，极限矩形的四个顶点两两正交，射影差又降为零。对于两条都很短的边，差的首项为 $4a^2b^2$，给出读出次序所需分辨的尺度。

## D.5.2 射线目录缺少哪些符号？ {#mirror-ou-ray-gram-cycle-signs}

若两个带标签镜像目录属于不同的保定向类，[一次与两次运算的判据](#mirror-ou-ray-ternary-depth-classification)决定取得正分离量所需的最少运算数。[有限程序的同余障碍](#mirror-ou-ray-congruence-obstruction)检验分离量能否达到一。

`ARGUED` 若只记录射影重叠 $P_{ab}=G_{ab}^2$，上面的有符号 Gram 矩阵需要另外恢复。把有非零重叠的指标连边。改变某个旋量代表元的符号，会翻转其所有关联边的符号，任一闭路上边符号的乘积却保持不变。选一棵生成森林，沿树选取代表元，使所有树边的内积为正。此时每条非树边的符号正是它与树形成的基本闭路的符号。因此两两绝对值与这些闭路符号一起，精确确定目录至整体正交坐标变换和各代表元的符号。对秩至多为四的实际目录，这给出一组充分的附加读数。[Chien & Waldron](https://arxiv.org/abs/1312.5393)

两两射影读数本身有时确实少一个符号。取三个旋量，使三个不同的两两内积绝对值均为 $1/4$。闭路符号取正或负时，Gram 行列式分别为 $1-3/16+2/64$ 与 $1-3/16-2/64$。两者都正定，可在实三维子空间中实现，且三项射影重叠完全相同。

若已恢复的目录张成实四维，还可判断它和其镜像是否等价至保定向变换。固定每条带标签射线的正交映射只能把其代表元乘以符号。由内积不变，符号在非零重叠图的每个连通分量上恒定。各分量的张成空间彼此正交，反转其中一个分量的符号会使四维定向乘以 $(-1)^{r}$，其中 $r$ 为该分量的秩。因此有奇秩分量时镜像可由保定向变换识别；全为偶秩时，同一正交等价类分成两个保定向等价类。若总秩不足四，在张成空间的正交补中翻转一个方向就可调整定向。

`ARGUED` 在四个线性无关的输入上，重新排列带标签的操作数有时就能恢复定向。设 $x=G_{12}G_{34},y=G_{13}G_{24},z=G_{14}G_{23}$。前面公式中的 $S$ 在排列后可取 $x+y-z,x+z-y,y+z-x$。这三数同时为零恰在 $x=y=z=0$。因此对于已指定的互为镜像的两个目录，存在一次三元操作、再与目录内一条射线作射影比较即可分辨它们，当且仅当能找到四个线性无关的输入，分成两对，每对内积都非零。任意重复的标签给出 $D=0$，故不能用这种方法辨别镜像。

取 §38.18 的五条原生射线，由 $1,i,j,k,H$ 表示，其中 $H=(1+i+j+k)/2$。非零重叠图由中心 $H$ 连向四条相互正交的射线。该图连通，张成空间为四维，故取四元数共轭所得的带标签镜像与原目录属于两个保定向等价类。任选四条标签都无法分成两对非零内积，所有一次三元操作后的目录内比较均看不到差别。

若允许两次三元合成，可先取 $U=[H,1,i]$，再取 $V=[U,H,1]=Hi\bar H$，与 $j$ 作一次射影比较。$H$ 的共轭使 $i,j,k$ 循环轮换，所以原目录给出 $V=j$，读数为一。在镜像目录上，相同带标签程序给出 $\bar H(-i)H=-k$，与镜像的 $-j$ 比较读数为零。每个步骤在输入独立变号时仍给出同一射线。因此对这个目录，在只允许从目录取初始制备、按给定堆运算合成并与原有射线比较的模型中，最少两次三元运算即可区分两种定向。

`ARGUED` 把中心射线改为任一单位旋量 $h=w+xi+yj+zk$，仍保留带标签的 $1,i,j,k$。两两射影读数现在给出 $w^2,x^2,y^2,z^2$。若四者都非零，任意具有相同数据的制备，固定四条坐标射线后，只能在坐标中分别选择符号。四个变号的乘积决定该变换的定向，改变 $h$ 的整体符号不改变此乘积。因此两个保定向等价类只差 $wxyz$ 的符号。若有一个坐标为零，可把对应轴翻转而保持整个目录，此时镜像属于同一个保定向类。

沿用两次合成 $hi\bar h$ 与 $j$ 的射影比较，在原目录与共轭镜像上分别得到

$$
P_+=4(xy+wz)^2,\quad P_-=4(xy-wz)^2,\quad
P_+-P_-=16wxyz .
$$

这是因为 $hi\bar h$ 的 $j$ 分量为 $2(xy+wz)$，逆旋转的对应分量为 $2(xy-wz)$。将已知坐标平方代入，两种预测的平均为 $4(x^2y^2+w^2z^2)$。故一次终点读数相对这个平均的偏差可确定定向。在四个坐标全非零时，两次三元操作均必要且充分；在任何一个为零时，这个目录没有待区分的镜像类。由算术几何平均不等式，满幅间隔 $|16wxyz|=1$ 恰在四个坐标的绝对值都为 $1/2$ 时取得。

以正交矩形的输入 $h=q_\pm$ 替代中心射线，间隔模为 $\sin^2a\sin^2b$。在两边都很短时它以 $a^2b^2$ 为首项。若其余校准精确，绝对误差严格小于 $8|wxyz|$ 可用上述单次读数区分两个已知镜像；达到该值时，中点读数便可能同时符合二者。

`ARGUED` 星形目录中的标签也属于观察者数据。设四条正交叶射线为 $e_i$，中心在各轴上的非零坐标为 $h_i$，可从射影重叠读取权重 $h_i^2$。给定两种互为镜像的制备，若部分叶标签被抹去，允许交换的叶子必须权重相同且保留的标签也相同。固定整个目录与中心射线的正交映射 $T$ 因此是一个带符号的置换，满足

$$
Te_i=\epsilon_i e_{\sigma(i)},\qquad
\epsilon_i=\delta\,h_{\sigma(i)}/h_i,\qquad
\det T=\operatorname{sgn}(\sigma).
$$

这里 $Th=\delta h$，$\delta=\pm1$。各 $\epsilon_i$ 的乘积为一，因为四个坐标比值的乘积为一。反之每个允许的置换都可用此公式选取符号而实现。故镜像在剩余数据下仍属两个保定向类，当且仅当每个允许互换的等权类都只有一项。只出现三条叶子时，把正交补取作固定的第四条坐标线，同一论证成立。

对一组原先无法区别的 $m$ 个等权叶子，逐个补上独有标签时，至少并且只需为其中 $m-1$ 个命名。留有两个未命名的同权叶子就允许一次换位，足以反转定向。在 $H=(1+i+j+k)/2$ 的四叶例中，四个权重都为 $1/4$，必须能识别至少三条叶子，才能保留本节两次三元运算所检验的镜像差。若四个权重两两不同，权重本身即可标识叶子。

`MODEL` 前面的两次三元运算将实际制备的中心射线作为操作数。如果改用外部已编定向的 §38.18 门地址，可以直接说明完成的是哪个实验。固定同一实验室标架，把两个候选输入取为 $h=w+xi+yj+zk$ 和 $\bar h$。对两者都施加相同的门 $p\mapsto Lp\bar R$，再与实验室的标量射线比较。其射影读数为 $\langle v,p\rangle^2$，其中 $v=\bar L R$。若 $v$ 是坐标射线，两种候选的读数相同。若 $v=(1,\epsilon_x,\epsilon_y,\epsilon_z)/2$，两种候选的读数之差为 $w(\epsilon_x x+\epsilon_y y+\epsilon_z z)$。

`CERT` 遍历 $64$ 枚门，全部八条半整数射线各作 $4$ 次参照，四条坐标射线各作 $8$ 次参照。因而对这个已校准的标量读出，最优绝对差为 $|w|(|x|+|y|+|z|)$。例如中心为上面的 $H$ 时，地址 $30$ 施加 $p\mapsto HpH$，原候选给出 $H^3=-1$，镜像候选给出 $H\bar H H=H$。两次射影读数为一和 $1/4$，相差 $3/4$。这个单地址实验使用两种制备共享的外部旋子和标量参照。内生实验则由实际输入组装 $hi\bar h$。

`ARGUED` “一次已足够”的分类对精确正交敏感，所需读数精度可以连续追踪。在五射线例中保持 $1,i,k,H$ 固定，把供比较的叶射线 $j$ 换成 $j_\theta=j\cos\theta+i\sin\theta$，取 $0<\theta<\pi/4$。新边只出现在 $i$ 与 $j_\theta$ 之间。要用一次运算看见镜像，匹配必须由这条边与 $H$ 到 $1$ 或 $k$ 的边组成。这样的四元组满足 $|S|=\sin\theta/2$，$|D|=\cos\theta/2$，因为其余两个配对乘积等于零，而行列式只有 $j$ 分量贡献。因此所有一次运算的最大射影间隔为 $\sin\theta\cos\theta$。

沿用两次合成 $Hi\bar H$ 与 $j_\theta$ 比较，原目录给出 $\cos^2\theta$，共轭镜像给出零。若每个概率读数有任意符号的绝对误差至多 $\delta$，则在

$$
\tfrac12\sin\theta\cos\theta\leq\delta<\tfrac12\cos^2\theta
$$

内，两个已知镜像可由这次嵌套检验分辨；任意只做一次运算的目录内比较，其误差区间均有交集。随着 $\theta$ 趋零，单次检验最优间隔与这个两次检验间隔之比为 $\tan\theta$。所以判断原生正交的可观测等价性时，允许多少次合成与仪器的绝对分辨率须一并给定。

## D.5.3 多一次三元运算能提高多少分辨率？ {#mirror-ou-ray-three-step-optimum}

`MODEL` 取星形目录的有理射线 $h=(1+2i+3j+4k)/\sqrt{30}$ 与四条坐标射线。一次操作可取任意三个可重复制备的现有操作数，允许重复选同一射线，最后与一个原目录射线比较。比较的两种输入为原目录及其四元数共轭。这里统计三元操作的总次数，每次已经制备的中间射线可在后续步骤中复用。

`CERT` 在至多两次操作下，射影读数的最大绝对间隔为 $32/75$；至多三次时增至 $27008/28125$。第三次的一个最优程序为

$$
U=[1,h,j],\qquad V=[k,h,U],\qquad W=[V,h,V],
$$

最后与 $h$ 比较。即使两次运算已使镜像可分，第三次仍可把这个例子的读数间隔从约 $0.427$ 提高到约 $0.960$。

为核对最优性，每个可用状态记录为一对射线，分别是同一程序在两个镜像上的输出。非零整四元数可代表射线，消去坐标公因子并统一整体符号即可精确去重。一次运算在原有五对之外产生 $26$ 个新状态对。枚举可以在前两步中同时制备的两个新状态，消去存放顺序得到 $1051$ 种组合。每个组合均与原目录合用，遍历第三次的三个操作数和最后的比较对象。至多两次和至多三次可达的不同输出对分别有 $200$ 与 $3364$ 个。这种计数保留了两个中间结果能否在同一程序预算中制备的信息。

## D.5.4 两个镜像上的联合可达闭包 {#mirror-ou-mirror-joint-reachability}

`ARGUED` 在允许重复使用精确制备并取任意有限个三元操作的模型中，还可以求出两个镜像输出的联合闭包。以标量射线为基点，旋量射线构成旋转群 $SO(3)$，乘法和取逆分别由 $[X,1,Y]$ 和 $[1,X,1]$ 实现。把中心 $h=\cos\theta+n\sin\theta$ 看作绕单位轴 $n$ 的空间旋转 $R$，转角为 $2\theta$。设 $n$ 的三个坐标都非零，且 $\theta/\pi$ 无理。一个程序在两个镜像上的成对输出所生成的群，其闭包是整个 $SO(3)\times SO(3)$。

事实上，种子包括镜像上相同的坐标半周旋转对和中心对 $(R,R^{-1})$。后者的整数次幂在一参数子群中稠密，其闭包李代数包含反对角方向。按三维旋转生成元与向量的通常对应，有

$$
(n,-n),\qquad
[(u,-u),(v,-v)]=(u\times v,u\times v)
$$

其中第二式说明反对角方向的括号变为对角方向。先用坐标半周同时共轭第一对，就能把 $n$ 的任意两个坐标同时翻转。由于三个坐标非零，这些向量张成全部三维空间。故得到完整的反对角子空间，其李括号再张成对角李代数。两者张成乘积群的六维李代数，而乘积群连通，所求闭包即为全群。这个论证采用闭子群定理。 [MIT 18.755](https://live.ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf)

在 $h=(1+2i+3j+4k)/\sqrt{30}$ 上，$2\cos(2\theta)=-28/15$。若 $\theta/\pi$ 有理，它就会是一个有理代数整数，须为整数，因此这个例子满足无理性条件。给定任意正容差，都有一个有限程序使两个输出分别接近标量射线与 $i$ 射线，使相对标量参照的射影间隔接近一。达到这种精度所需的操作次数及是否存在精确满幅程序，还须另行分析。

## D.5.5 只能逼近满幅的有理射线例子 {#mirror-ou-ray-congruence-obstruction}

[只能逼近满幅的有理射线例子](ch03-s04-norm-thirty-ray-contrast.md#hub-ou-ray-congruence-obstruction)。

## D.5.6 平方范数为三十时，读数能精确相差一吗？ {#mirror-ou-norm30-mod-four}

[平方范数为三十时，读数能精确相差一吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-ou-norm30-mod-four)。

## D.5.7 按整数高度计数，哪些中心只能逼近满幅？ {#mirror-integer-hub-height}

[按整数高度计数，哪些中心只能逼近满幅？](ch03-s04-norm-thirty-ray-contrast.md#hub-integer-hub-height)。

## D.5.8 缩短中心弧时，需要多少次操作才能分辨镜像？ {#mirror-shrinking-arc-cost}

[缩短中心弧时，需要多少次操作才能分辨镜像？](ch03-s04-norm-thirty-ray-contrast.md#hub-shrinking-arc-cost)。

## D.5.9 有限次能恰好分辨的中心，也可以任意靠近恒等射线吗？ {#mirror-finite-unit-contrast}

[有限次能恰好分辨的中心，也可以任意靠近恒等射线吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-finite-unit-contrast)。

## D.5.10 原始读数已经相差一时，算术探针能保留多少？ {#mirror-ou-ray-rh-binary-transport}

`MODEL` 让有序旋量比较先生成经典比特 $X$，镜像上其点击概率为 $P_+,P_-$。用同一增益 $g>0$ 把该比特转换为时钟滞后 $gX$，再从全带宽中心泊松谱抽取独立的带符号零点纵坐标 $\Gamma$。探针以概率 $(1-\cos(gX\Gamma))/2$ 输出点击 $Y=1$。只看算术探针时，两种输入的间隔满足

$$
r(g)=\frac{1-F_\eta(g)}2,\qquad
|\Pr_+(Y=1)-\Pr_-(Y=1)|=r(g)|P_+-P_-|.
$$

全谱各零点都有正质量，且任一固定非零增益处零点的相位在圆周均分布，所以 $0<r(g)<1$。因此即使平方范数 $12$ 的三步几何比较给出零与一，经过这一次算术投影后，也有正概率把输入的一读成零。

可以定量控制该损失。每次读出时令 $g$ 独立均匀分布于 $[0,G]$，$G>0$。若 $\gamma_1$ 是最小正零点纵坐标，给定 $X=1$ 的平均点击概率 $r_G$ 满足

$$
r_G=\tfrac12\!\left(1-\mathbb E\,\frac{\sin(G\Gamma)}{G\Gamma}\right),
\qquad |r_G-\tfrac12|\leq\frac{1}{2G\gamma_1}.
$$

在物理上假设同一经典比特可保留。给它作 $k$ 次条件独立读出，出现任一次点击就输出一，所得间隔恰为 $[1-(1-r_G)^k]|P_+-P_-|$。例如 $G\geq2/\gamma_1$ 时，损失比例至多是 $(3/4)^k$。即使几何制备本来就完全可分，这个算术通道的满幅也只能由不断增加的独立读出逼近。

另一种观测次序会改变成本。采用下文[带偏置的算术比较](#mirror-ou-ray-rh-biased-comparison)，将几何概率的预测值先转换为时钟滞后，再作零点探测。设几何读数差为 $\Delta>0$，增益为固定的 $g>0$。按两种预测作中心化并加已知偏置后，候选滞后为 $0,2\lambda$，其中 $\lambda=g\Delta/2$。零滞后从不点击。对另一个候选，每次独立读出的点击概率是 $u=(1-F(2\lambda))/2$；只要 $0<u<1$，要把漏检概率压至 $\alpha\in(0,1)$ 以下或等于它，所需的最少次数是 $\lceil\log(\alpha)/\log(1-u)\rceil$。

`ARGUED` 对前面的素数中心 $h_p$，两次操作的共轭测试给出 $\Delta=16p/(p^2+3)^2$，故 $\lambda\sim8g/p^3$。全带宽中心泊松谱满足 $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$。若把谱截在固定带宽 $B$ 内并重新归一化，要求带内有正质量，记二阶矩为 $V_B>0$。有限谱给出 $1-F_B(t)=V_Bt^2/2+O(t^4)$。于是两种探针在固定漏检率下所需的独立读出次数分别满足

$$
M_{\rm full}\sim \frac{\log(1/\alpha)}{24g c_\eta}\frac{p^3}{\log p},
\qquad
M_B\sim\frac{\log(1/\alpha)}{64g^2 V_B}\,p^6 .
$$

若先以 $O(\log p)$ 次可复用的三元操作执行上述乘方测试，则 $\Delta\to1$，全带宽点击概率趋于 $(1-F_\eta(g))/2>0$。此时足够的独立读出次数对 $p$ 有一致上界。有界谱满足 $F_B(g)<1$ 时也有这个结论。这里假设仪器能实现给定的增益和依赖预测值的偏置；所计数的是独立读出，物理时长还取决于制备、标定及每次读出的耗时。

## D.5.11 原生四面体中心的精确满幅读数 {#mirror-ou-ray-native-joint-subgroup}

`ARGUED` 对原生中心 $H=(1+i+j+k)/2$ 还可精确描述全部成对输出。在射线群中令 $K=\{1,i,j,k\}$，整体符号按同一射线识别，则 $K$ 是克莱因四元群。四面体旋转群是 $G=K\rtimes\langle H\rangle$，商 $G/K$ 为三阶循环群。每个种子对在两个商分量中互逆，因此成对输出落在

$$
\{(g_1,g_2)\in G^2:\ g_1K=(g_2K)^{-1}\}.
$$

反过来，种子包含对角的 $(v,v)$，其中 $v\in K$。以 $(H,H^{-1})$ 共轭得到 $(\sigma v,\sigma^{-1}v)$，其中 $\sigma$ 循环置换三个非平凡元。后面这组与对角子群只在单位元相交，因为 $\sigma v=\sigma^{-1}v$ 要求 $\sigma^2v=v$。两组都在交换群 $K\times K$ 中，故一起生成全部 $16$ 对。再乘以中心对的三个幂即得上式所有 $48$ 对。两个镜像各有 $12$ 个单独可达的输出，商条件精确规定哪些可以在同一程序中共同到达。

`CERT` 从同一个输入 $1$ 出发，§38.18 的地址 $(1,6,15,10,42)$ 分别单独制备出 $1,i,j,k,H$ 的射线。以这些带标签的射线及其镜像为种子，精确四元数遍历给出上述 $48$ 对。特别地，$K\times K$ 的每一对都精确可达，可在标量读数上得到一与零的完全分离。

## D.5.12 哪些四维射线目录确实需要第二次合成？ {#mirror-ou-ray-ternary-depth-classification}

`ARGUED` 固定有限个带标签的射线，并将重复射线合为一个顶点。比较这个目录与其指定的镜像，允许对已有制备执行三元运算并与原目录中的射线比较。若张成空间为四维且镜像属于不同的保定向等价类，那么一次运算足够，唯一的例外形状是**一条中心射线连向三条或四条彼此正交的叶射线**。在例外形状中恰需两次。这里的“连向”指实内积非零。

先看不连通的图。镜像可分要求所有分量的秩均为偶数；因此只能有两个秩二分量。各从中选取一对有边相连的不同射线，两对分属正交子空间，合起来给出有匹配的基，一次运算足够。再看满秩连通图。对每条边取其端点张成的二维平面。若有两个平面只有零交点，它们的端点也给出有匹配的基。否则所有这些平面两两相交于非零向量。

取两个不同平面，它们交于一条直线 $L$，共同张成三维空间 $E$。边平面的并张成四维，故还有一个不含于 $E$ 的边平面。它与上述两个平面的交线必相同，否则会被这两条交线张成并落入 $E$。因此它与 $E$ 相交恰为 $L$。同理，每个不含于 $E$ 的边平面都含 $L$；每个含于 $E$ 的边平面为了与外面的边平面相交，也必含 $L$。

将 $L$ 以外的射线按它们与 $L$ 张成的平面分组。不同组之间的射线必正交，否则它们的边平面必须包含 $L$，两组便重合。由满秩可知至少有两个组，连通性遂要求 $L$ 本身是目录中的射线。若某组有两条不同射线，它们就张成包含 $L$ 的整个平面，其他组都将垂直于 $L$，与连通性矛盾。因此每组只含一条叶射线，且都与 $L$ 非正交。四维满秩要求有三条或四条这样的叶射线。把任三条叶射线用保定向变换送到 $1,i,j$，中心在这三个方向上的分量非零，其第四分量由满秩或第四条叶射线的非零重叠保证。上文的两次共轭合成遂给出严格正的分离量。保定向的四维坐标变换均可写成左右单位旋子作用，因而保三元运算和射影读数。

`CERT` 作为有限复算，取全部 $12$ 条 Hurwitz 单位射线，四条来自坐标轴，八条来自模整体符号的半整数单位。逐一检查所有子集，满秩子集中有 $3410$ 个只需一次，$120$ 个恰需两次，另有 $3$ 个与其镜像保定向等价。

## D.5.13 成对零点的算术投影能否读出镜像符号？ {#mirror-ou-ray-rh-biased-comparison}

`MODEL` 由 [@thm-ou-ch03-imported-rh]，使用本章全带宽、以零为中心的带符号零点泊松谱 $F_\eta(t)=\mathbb E\cos(t\Gamma)$。在星形目录上，设接口能把有序射影读数相对两种预测平均值的偏差直接转成带符号滞后。增益为 $g>0$，两个镜像给出相反的滞后 $\pm\lambda$，其中 $\lambda=8g|wxyz|$。零点配对使 $F_\eta$ 为偶函数，因此从零开始的这一个谱读数对两个符号完全相同。

若仪器能在投影前加共同且已知的偏置 $b=\lambda>0$，两个待测滞后便成为 $0,2\lambda$。取点击概率 $(1-F_\eta(t))/2$，在零滞后下它为零，在另一镜像下为正。事实上，所有带符号零点都有正质量，若 $F_\eta(2\lambda)=1$，每个正零点纵坐标都须满足 $2\lambda\gamma\in2\pi\mathbb Z$。对任意固定非零 $\lambda$，零点的相位在圆周上均分布，排除了这种可能。[Ford & Zaharescu](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

当 $\lambda\downarrow0$，另一镜像的单次点击概率满足 $p\sim c_\eta\lambda\log(1/\lambda)$，其中 $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$。独立试验 $M$ 次全无点击的概率是 $(1-p)^M$。对固定容许漏检率 $0<\alpha<1$，足够的最小整数试次数为 $\lceil\log\alpha/\log(1-p)\rceil$，此式用于 $0<p<1$。以上要求仪器能在抽取零点相位之前施加并校准那个带符号滞后。

`ARGUED` 如果仪器先输出一次射影点击 $X\in\{0,1\}$，再按该记录运行算术程序，则能实现的符号判别有另一个上界。设两个镜像下 $X=1$ 的概率为 $P_+,P_-$。对给定的 $X$，下游可独立抽取零点、选偏置并随机输出 $Y$。其点击条件概率记为 $u=\Pr(Y=1\mid X=1)$、$v=\Pr(Y=1\mid X=0)$，假设同一程序用于两个镜像。由全概率公式，

$$
|\Pr_+(Y=1)-\Pr_-(Y=1)|
=|P_+-P_-|\,|u-v|\le |P_+-P_-|.
$$

对多个独立输入，任一后续检验的两种预测之差也至多为原始记录分布的全变差距离，因为任一输出事件的条件概率在零与一之间。这个限制只用到读数如何传递，适用于任意正概率谱。

在矩形星形例 $h=q_+$ 及其镜像上，$xy=wz$ 给出一种制备的单次概率为 $p=\sin^2a\sin^2b$，另一种为零。$M$ 次原始点击的全变差距离恰为 $1-(1-p)^M$：除全零记录外的每个记录都只可能来自第一种制备。如果要求另一种制备下绝不误报，“至少一次点击”便使漏检概率达到可取的最小值 $(1-p)^M$。因此当 $a=b$ 趋零，固定漏检水平的样本量按 $a^{-4}$ 增长。前段中泊松谱给出的对数因子对应能直接控制连续滞后的仪器；它的增益和该控制精度是额外的物理输入。

<a id="mirror-octahedral-phase-readout"></a>

**配对零点能分辨几种八面体闭路？** `MODEL / ARGUED` 取 §38.18 从 $1$ 可达的六条带符号坐标轴作为顶点。用短大圆弧连接相邻正交顶点，并沿每条弧水平输运。所得八面体球面上的每条整系数闭边链都界定一个整系数面链，两种填充相差整个球面的整数倍。每个有向面的面积为 $\pm\pi/2$，故面积模 $4\pi$ 的类给出恰好八个霍普夫相位 $e^{ik\pi/4}$，$0\le k<8$。取使一个面贡献正相位的绕向，重复寄存器 $42$ 所给的顶点回路即可达到各类。覆盖八个面的有向整球面在相位中回到 $1$。这套输运使用六十四门制备的顶点和另行实施的水平提升。[六轴可达轨道与寄存器 42](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-hurwitz-orbit)

`CERT` 设仪器将返回相位 $e^{i\phi}$ 的主角大小 $d(\phi)=\arccos(\cos\phi)$ 转为实延迟 $gd(\phi)$，读取对称零点分布的余弦均值。无论采用多少个无偏置增益，$k$ 与 $-k$ 的读数始终相同。取实际第一对零点 $\pm\gamma_1$，标定 $g=1/\gamma_1$ 后单次均值只取 $1,1/\sqrt2,0,-1/\sqrt2,-1$。如需恢复八个方向类，在第二次制备中先接上同向两次面回路，再取主角并测均值。两种制备给出 $(\cos\phi,-\sin\phi)$。枚举正八边形的八个坐标对，最大范数下最小间隔为 $1/\sqrt2$，故每坐标的绝对误差严格小于 $1/(2\sqrt2)$ 即可唯一定类，等号时最近两点的中点可同时相容。若用表值 $\widehat\gamma_1=14.134725142$ 的倒数标定，每坐标额外误差至多为 $\pi(3\times10^{-9})/\widehat\gamma_1<6.7\times10^{-10}$。冻结的临界线声明给出实部，纵标精度取自零点表。[冻结的临界线声明](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1) · [Odlyzko 零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

对宽度一的全谱中心泊松权，可用同一个几何参考，取 $g=0.1/\pi$。设 $d_k=\min(k\bmod8,(-k)\bmod8)$。两次延迟为 $(d_k,d_{k+2})/40$。八种整数对依次为 $(0,2),(1,3),(2,4),(3,3),(4,2),(3,1),(2,0),(1,1)$。每对不同类至少有一个坐标相差 $1/40$，且每个延迟都在 $[0,0.10]$ 内。由该区间的斜率界，两个归一均值组成的最大范数间隔大于 $1.34/40$，每坐标绝对误差小于 $1.34/80$ 足够。[全谱斜率的有限零点与谱尾证书](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

<a id="mirror-s-arc-octant-clock-grid"></a>

**恒速 S 弧能否精确给出一个八分体的返回相位？** `MODEL / ARGUED` 把 §38.18 的平面截面置于以外圆圆心为原点的复坐标中。外半圆半径为 $R$，内侧 S 弧的两段半径为 $pR,(1-p)R$。在同一平面弧速 $v$ 下，两条路径均用时 $\pi R/v$，首段占 S 弧时长的比例为 $p$。现在测量 S 弧的水平提升相对于外弧的纤维相位，取其主角大小。这个测量需要选定霍普夫联络及坐标尺度。对于等分 $p=1/2$，已有通量公式给出 $\Phi_R=\pi R^2/(1+R^2)$。故单位直径截面按原尺度 $R=1/2$ 给出 $\pi/5$，将坐标半径标定为 $1/\sqrt3$ 后精确给出一个八分体的 $\pi/4$。这两种标定下，S 弧与各自的外弧均同时到达。[S 弧的相对通量](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-s-arc-calibration) · [一个八分体的水平提升](#mirror-octahedral-phase-readout)

若改用本章的 Cayley 标定 $R=|(\rho-1)/\rho|=1$，该等式由冻结的临界线声明给出。令 $x=2p-1$，相对角为 $\Phi_1(p)=(\pi/2)(1-\sqrt2\,x/\sqrt{1+x^2})$。在 $0<p<1$ 上严格递减，因此精确匹配 $\pi/4$ 的换向时刻唯一，$p_*=(1+1/\sqrt7)/2$。这匹配的是两个实验的纤维相位幅角，平面恒速是 S 弧实验的时钟约定。[冻结的临界线声明](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1)

`ARGUED` 若控制器在 $N$ 个等时间隔中只能在第 $m$ 拍换向，相应设置两段半径使 $p=m/N$，两路总用时仍相等。设 $e_N=\min_{1\le m<N}|\Phi_1(m/N)-\pi/4|$。每个有限 $N\ge2$ 都有 $e_N>0$，且 $\liminf_{N\to\infty}N^2e_N=7\pi/32$。为见此，令 $j=2m-N$。$N,j$ 同奇偶。两者皆奇时 $N^2-7j^2\equiv2\pmod8$，皆偶时其差被 $4$ 整除，并且无理性排除零。对满足 $m/N\to p_*$ 的序列，
$$
N^2|m/N-p_*|=\frac{|N^2-7j^2|}{2\sqrt7\,|1+\sqrt7 j/N|},\qquad |\Phi'_1(p_*)|=\frac{7\sqrt7\pi}{16}.
$$
任何 $N^2 e_N$ 有界的子序列都要求最优分点趋于 $p_*$，故由分子至少为 $2$ 得下界。取 $N+j\sqrt7=(3+\sqrt7)(8+3\sqrt7)^k$，其范数恒为 $2$，两分量皆奇且 $j/N\to1/\sqrt7$，从而达到极限下界。`CERT` 第 $31$ 拍换向、共 $45$ 拍时，残差约为 $0.000339485$ 弧度。这个二次阶是特定拍数子序列的最优尺度。

<a id="mirror-s-arc-rational-clock-split"></a>

[同一圆弧展度、端点与实验室总时能给出哪些随行钟读数？](ch03-s04-mirror-clock-resolution.md#clock-field-rational-clock-split)

<a id="mirror-s-arc-fixed-clock-field"></a>

[同一对端点的全部 S 弧能测出空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-fixed-clock-field)

<a id="mirror-s-arc-translated-clock-field"></a>

[分点、半径和朝向都固定，只平移圆弧体，能辨认空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-translated-clock-field)

<a id="mirror-s-arc-translated-orthogonal-response"></a>

[平移同一圆弧体时，再把装置转一个直角能改善哪些钟场读数？](ch03-s04-mirror-clock-resolution.md#clock-field-translated-orthogonal-response)

<a id="mirror-s-arc-reunion-gyroscope"></a>

[两只钟走不同的太极弧，能否以相同速度重逢、读数相同，而携带的陀螺相差一个直角？](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-gyroscope)

<a id="mirror-s-arc-proper-speed-budget"></a>

[速度方差能将太极回路的固有时亏量夹得多紧？](ch03-s04-mirror-clock-resolution.md#clock-field-proper-speed-budget)

<a id="mirror-s-arc-reunion-clock-field"></a>

[只读重逢时的钟，沿途的哪一项区域差异会消失？](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-clock-field)

<a id="mirror-s-arc-rindler-reunion"></a>

[加速实验室中的两只钟何时给出不同的读数？](ch03-s04-mirror-clock-resolution.md#clock-field-rindler-reunion)

<a id="mirror-s-arc-local-speed-reunion"></a>

[沿途只维持当地静止观察者测得的恒速，怎样在同一事件对钟？](ch03-s04-mirror-clock-resolution.md#clock-field-local-speed-reunion)

<a id="mirror-s-arc-two-speed-curvature"></a>

[同一套圆弧导轨用两个速率各走一遍，怎样区分实验室加速度与潮汐曲率？](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-curvature)

<a id="mirror-s-arc-planar-tidal-clock"></a>

[只有一个速率时，旋转导轨和保留中途读数能否辨认潮汐曲率？](ch03-s04-mirror-clock-resolution.md#clock-field-planar-tidal-clock)

<a id="mirror-s-arc-two-speed-all-radii"></a>

[如果一缩再缩，每次两路都等时，何时能断定整个截面的钟速相同？](ch03-s04-mirror-clock-resolution.md#clock-field-two-speed-all-radii)

<a id="mirror-s-arc-finite-radii-rms"></a>

[只做有限次缩弧，而且每次读钟都有误差，还能约束空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-rms)

<a id="mirror-s-arc-finite-radii-hidden-lapse"></a>

[在任意有限组半径上，两种速率都精确等时，能否排除光滑的非恒定钟场？](ch03-s04-mirror-clock-resolution.md#clock-field-finite-radii-hidden-lapse)

<a id="mirror-s-arc-absolute-ring-lapse"></a>

[如果保留两个绝对钟面读数，是否还需要一系列半径？](ch03-s04-mirror-clock-resolution.md#clock-field-absolute-ring-lapse)

<a id="mirror-s-arc-null-speed"></a>

[能否在一个固定半径上找出让两路恰好等时的速度？](ch03-s04-mirror-clock-resolution.md#clock-field-null-speed)

<a id="mirror-s-arc-rational-equatorial-budget"></a>

[极小圆弧体的有理时间—空间分配，何时能由随行钟实际读出？](ch03-s04-mirror-clock-resolution.md#clock-field-rational-equatorial-budget)

<a id="mirror-s-arc-unmatched-clock-laws"></a>

[丢掉逐条配对后，圆弧展度与走钟率还能检验同一组路线吗？](ch03-s04-mirror-clock-resolution.md#clock-field-unmatched-clock-laws)

<a id="mirror-s-arc-sharp-velocity-dispersion"></a>

[一条已配对的钟记录至少需要多少速度变化？](ch03-s04-mirror-clock-resolution.md#clock-field-sharp-velocity-dispersion)

<a id="mirror-s-arc-unpaired-clock-confidence"></a>

[计时有误差、两批样本数不等时，能以多大置信度检出不相容？](ch03-s04-mirror-clock-resolution.md#clock-field-unpaired-clock-confidence)

<a id="mirror-s-arc-three-preparation-measures"></a>

[相同到达时刻能否确定观察者读到的钟率分布？](ch03-s04-mirror-clock-resolution.md#clock-field-three-preparation-measures)

<a id="mirror-s-arc-preparation-threshold-spacing"></a>

[两道不同的钟率阈值是否总能区分三种制备，间距又影响哪种误差？](ch03-s04-mirror-clock-resolution.md#clock-field-preparation-threshold-spacing)

<a id="mirror-s-arc-observer-window-lune"></a>

[转动记忆窗、反转球面月牙和记录路径，会分别改变哪个读数？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-observer-window-lune)

<a id="mirror-s-arc-lune-gram-width"></a>

[知道实 Gram 行列式和手性，还能否把窄月牙误判成宽月牙？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-lune-gram-width)

<a id="ou-memory-lune-assisted-fringes"></a>

[只读记忆窗内的标记，还能测到月牙的相位吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-memory-lune-assisted-fringes)

<a id="mirror-s-arc-stationary-meridian-pin"></a>

[相同到时与驻作用能否一起选出唯一经线？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-stationary-meridian-pin)

<a id="mirror-s-arc-unread-cut"></a>

[终点只读一次，中途多作一次正交标记，什么条件能保证两种读数等价？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-unread-cut)

<a id="mirror-s-arc-ordered-luders-cuts"></a>

[沿两条读出轴各切一次，互换次序能在终点看出来吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-ordered-luders-cuts)

<a id="mirror-s-arc-retained-clock-angle"></a>

[观察者若把两次选择都记下来，能从记录中标定圆弧展度吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-retained-clock-angle)

<a id="mirror-s-arc-two-cut-transport"></a>

[若两次切割之间存在未知输运，记录保留到哪一步才能区分旋转方向？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-transport)

<a id="mirror-s-arc-two-cut-affine-transport"></a>

[中间装置也能重置状态时，怎样分清它传递的信息与自身偏置？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-two-cut-affine-transport)

<a id="mirror-s-arc-fractran-click-memory"></a>

[整除门能生成给定的点击频率，连续两次点击会有怎样的关联？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-fractran-click-memory)

<a id="mirror-s-arc-hexagram-click-memory"></a>

[只用六十四卦门改变旋子，一个九次点击的二十五拍周期需要多少记忆？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-hexagram-click-memory)

<a id="mirror-s-arc-rotor-finite-click-test"></a>

[观察多少拍，能排除旋子只凭当前状态生成这条记录？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-rotor-finite-click-test)

<a id="mirror-s-arc-click-bit-errors"></a>

[如果观察者会记错一位，排除无辅助记忆的门表还需要读多久？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-click-bit-errors)

<a id="mirror-s-arc-reunion-spin-fringe"></a>

[等固有时的两条路线会产生多深的干涉条纹？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-reunion-spin-fringe)

<a id="mirror-s-arc-speed-permutation-spin"></a>

[在同一条 S 导轨对调快段的位置，两只钟和矢量陀螺都能相同吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-s-arc-speed-permutation-spin)

<a id="mirror-native-cyclic-spin-clock"></a>

[读数从门字的哪一拍开始，会改变干涉仪对输运次序的判断吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-spin-clock)

<a id="mirror-native-three-axis-clock-semigroup"></a>

[若把一次与两次的等价要求放在不同长度的弧上，可以得到哪些连续的三轴读数？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-three-axis-clock-semigroup)

<a id="mirror-native-cyclic-corner-time"></a>

[两种门词对所有输入的末端作用都相同，其较长路线的中点也能成为有限钟时的直角吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-cyclic-corner-time)

<a id="mirror-native-correlated-step-directions"></a>

[两步共用一次方向选择时，什么条件能让同一观察者把它们读作一步？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-correlated-step-directions)

<a id="mirror-native-one-two-random-frames"></a>

[只记录一个端点时重合的一步门和两步门，可以用一根坐标轴分辨吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-random-frames)

<a id="mirror-native-one-two-chiral-readout"></a>

[同一个双侧输运若由一门或两门实现，哪一种相位测量还能看出差别？](ch03-s04-mirror-clock-resolution.md#clock-cut-native-one-two-chiral-readout)

<a id="mirror-native-three-axis-coherent-cut"></a>

[两段正交弧与直达弧等时，在接缝读取一次路径标号，会改变末端概率吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-coherent-cut)

<a id="mirror-native-three-mode-prime-visibility"></a>

[素数回声能区分谱相位平均和中点记录吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-prime-visibility)

<a id="mirror-native-three-mode-joint-phase"></a>

[同一轮内的两枚探针能确定剩余的三者全共享比例吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-joint-phase)

<a id="mirror-native-three-mode-partition-visibility"></a>

[若每种分组的可见度都未知，要用几枚探针才能确定共享比例？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-partition-visibility)

<a id="mirror-native-three-mode-dictionary-tags"></a>

[若不同抽取可以相关，观测到相同纵坐标就能确认它们共用一次抽取吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-mode-dictionary-tags)

<a id="mirror-native-paired-heights-at-log-four"></a>

[在素数幂延迟上，至少保留几对零点才能辨认共享分组？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-paired-heights-at-log-four)

<a id="mirror-native-prime-four-independent-drift"></a>

[两间实验室各自选择截断高度，还能用同一个概率阈值吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-prime-four-independent-drift)

<a id="mirror-native-two-delay-prime-four"></a>

**同一组设置上的两个素数幂回声，能用不同观测切片分开吗？** `MODEL` 对历史 $|0,1\rangle$ 与 $|2,2\rangle$ 的等幅叠加，令第一枚探针的延迟为 $s$，第二枚为 $t$。两条历史的相位差为 $s\Gamma_0+t\Gamma_1-(s+t)\Gamma_2$。仍取单位可见度的两种制备，三个两两共享率均为 $1/4$，三者全共享比例分别为 $1/4$ 和零。记联合投影概率为 $P_+,P_0$。对于居中、宽度为一的带符号泊松零点谱，记 $x=M(s)$、$y=M(t)$、$z=M(s+t)$。由不同分组间独立抽取得
$$
 A(s,t)=8(P_+-P_0)=1-x^2-y^2-z^2+2xyz.
$$
按全共享、仅 $01$ 共享、仅 $02$ 共享、仅 $12$ 共享、全独立排列，五种分组的对比分别为 $1,z^2,y^2,x^2,xyz$。同一表达式也是谱概率空间中 $1,e^{is\Gamma},e^{i(s+t)\Gamma}$ 的 Gram 行列式。[同轮联合投影](#mirror-native-three-mode-joint-phase)

`ARGUED` 取完整零谱，令 $r=\log2$、$a=M(r)$、$b=M(2r)$、$J_2=\log2/(\sqrt2 Z)$、$J_4=\log2/(2Z)$。沿 $(s,t)=(r+u,r+u)$ 与 $(r+u,r-u)$，分别用 $D_+$、$D_-$ 表示 $u=0$ 处斜率的右限减左限。将标量自变量反向后，斜率跳跃的符号相同，故延迟 $r$ 所给的两项在两种切片上相等。总延迟 $s+t$ 在第一种切片上以速度二经过 $\log4$，在第二种切片上保持固定。因此
$$
 D_-=-4a(1-b)J_2,\qquad D_+-D_-=4(a^2-b)J_4.
$$
在 $r,2r$ 两处对前 $10142$ 对零点作区间求和，按前面的素数幂计算，以 $0.04614-Z_{10142}$ 控制每个延迟处遗漏的分子。得到 $-0.38255<a<-0.36856$、$-0.05208<b<-0.04003$ 和 $5.28<D_+-D_-<6.00$。两条单独延迟均经过首个素数时，两种切片相减仍可分离总延迟产生的回声。[表值与谱尾误差界](#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-prime-four-square-readout"></a>

**有限组延迟设置能检出分离出来的回声吗？** `CERT` 在 $r=\log2$ 处采用[双延迟概率对比](#mirror-native-two-delay-prime-four)，记 $r_\pm=r\pm h$，测量
$$
 R_h=\frac{A(r_+,r_+)+A(r_-,r_-)-2A(r_+,r_-)}{h}.
$$
由对称性，两个相对的角点共用一组设置。该混合差分消去每个只依赖一条延迟的项。取 $h=1/20000$，对两种制备各测三组设置，要求六个概率各自的绝对误差至多为 $10^{-6}$。完整泊松零谱给出的实测 $R_h$ 大于 $3$，仅保留前两对共轭零点并重新归一化时则小于 $3$。此比较采用指定的相位设置和单位可见度。

为控制有限步长误差，记 $a_\pm=M(r_\pm)$、$a=M(r)$、$b=M(2r)$、$e_\pm=M(2r\pm2h)-b$。直接展开得
$$
 hR_h=2(a^2-b)(e_++e_-)+2b(a_+-a_-)^2
 -(e_+^2+e_-^2)+2\sum_{\sigma=\pm}(a_\sigma^2-a^2)e_\sigma.
$$
对于完整谱，显式公式在 $r,2r$ 两侧所需的弧段上给出 $|M''|<100$。在 $[0.58,1.51]$ 中避开原子时，该界可用 $(Z+2\cosh(1.51/2)+(1-e^{-1.16})^{-1})/Z$ 估计。取长度为 $0.1$、远离邻近原子的单侧割线，可留在同一光滑区间内，并得 $|M'|\le2/0.1+100(0.1)/2=25$。于是 $|a_\pm-a|\le25h$、$|e_\pm|\le50h$、$|(e_++e_-)-2hJ_4|\le100(2h)^2$。利用 $|a^2-b|<0.21$、$|b|<0.053$ 代入展开式，得到 $|R_h-4(a^2-b)J_4|<16000h$。由 $A=8(P_+-P_0)$，六个原始概率的误差对结果的总影响至多为 $64\times10^{-6}/h=1.28$。因此完整谱给出的实测值大于 $5.28-0.8-1.28=3.20$。

若截到第二个正纵坐标 $\gamma_2<22$，则处处有 $|M'|\le22$、$|M''|\le22^2$。对 Gram 多项式求导可得 $|\partial_s\partial_t A|\le12\cdot22^2$。它在小方形上的积分为 $hR_h$，故截断谱的实测值绝对值至多为 $48\cdot22^2 h+1.28<2.45$。对于更高的截断，需重新界定有限步长误差。[前几个正纵坐标与表值精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-native-fixed-budget-sharing"></a>

**固定总延迟时能读出哪些标号共享关系？** `MODEL` 在历史 $|0,1\rangle$、$|2,2\rangle$ 中，给两枚可区分探针分配正延迟 $s,t$，令 $s+t=L=\log2$。用 $p_A,p_{01},p_{02},p_{12},p_I$ 表示五种分组的概率，分别为三个标号全共享、仅下标所示的一对共享、三者独立。各设置使用同一混合，各分组块独立抽样，可见度为一。令 $M$ 为居中、宽度为一的带符号泊松零点律的特征函数，写 $x=M(s)$、$y=M(t)$、$z=M(L)$。回返概率给出对比度
$$
 C(s,t)=2P(s,t)-1=p_A+z^2p_{01}+y^2p_{02}+x^2p_{12}+zxy\,p_I.
$$
交换两段延迟得到 $C(s,t)-C(t,s)=(y^2-x^2)(p_{02}-p_{12})$。取 $s=L/128$ 时，该系数介于 $-0.502$ 与 $-0.466$。谱系数已校准、两次概率读数的绝对误差各不超过 $\eta$ 时，两种分组概率之差的反推误差至多为 $8.59\eta$。这里固定的预算是两探针在相同增益下的相位延迟之和。[双探针历史与各分组对比度](#mirror-native-two-delay-prime-four)

`CERT` 四种设置就能恢复整个混合。依次取 $s=kL/128$，其中 $k=1,127,4,16$，以 $(1,y_k^2,x_k^2,x_ky_k)$ 为矩阵 $R$ 的各行。解 $R(\alpha,\beta,\chi,\omega)^\top=(C_k)_k$ 即得 $p_{02}=\beta$、$p_{12}=\chi$、$p_I=\omega/z$、$p_{01}=(1-\alpha-\beta-\chi-\omega/z)/(1-z^2)$ 及 $p_A=\alpha-z^2p_{01}$。对于这个混合的固定标量概率设置，四个已经最少。每个读数只给四维概率单纯形上的一个仿射泛函，只要存在非零核方向，就能在内部沿它找到一对读数相同的制备。

可按以下方式复算满秩证书。令 $u_k=(y_k^2+x_k^2)/2$、$v_k=x_ky_k$ 及 $d_1=y_1^2-x_1^2$。分别从 $(u_4,v_4),(u_{16},v_{16})$ 减去 $(u_1,v_1)$，所得两向量的有向行列式乘以 $-2d_1$ 即为 $\det R$。循环选取基点计算同一有向面积，并取包络交集。对前 $10142$ 个正纵坐标各取半径 $3\cdot10^{-9}$ 的区间，以区间余弦和权重 $2/(1+\gamma^2)$ 求和。记部分权重和为 $Z_H$，由 $Z<0.04614$ 得遗漏分子的绝对值至多为 $0.04614-Z_H$。再除以 $Z\in[Z_H,0.04614]$ 即得全谱的 $-0.383<z<-0.368$、$-0.0161<\det R<-0.0037$。[配对纵坐标、归一化与尾界](#mirror-native-paired-heights-at-log-four)

<a id="mirror-native-fixed-budget-visibility"></a>

**同一总延迟能否校准未知可见度？** `MODEL` 设所有设置的对比度都乘同一个可见度 $0<V\le1$，从而 $C_{\rm obs}=2P_{\rm obs}-1=VC$。记 $q_\pi=Vp_\pi$。把四设置的反演用于观测对比度，得到 $q_{02},q_{12},q_I$ 和 $\alpha=q_A+z^2q_{01}$。令 $K=q_{02}+q_{12}+q_I$，则对于模型允许的数据，全部相容可见度恰为
$$
 V\in[K+\alpha,\ K+\alpha/z^2]\cap(0,1].
$$
因为 $0\le q_{01}\le\alpha/z^2$、$q_A=\alpha-z^2q_{01}$，且 $V=K+\alpha+(1-z^2)q_{01}$。在原两条历史上，不论如何拆分 $L$，这些选择都给相同对比度。例如，三个标号全共享且可见度为 $z^2$，与仅 $01$ 共享且可见度为一，两种制备都给出 $C_{\rm obs}=z^2$。[固定预算的读数](#mirror-native-fixed-budget-sharing)

`CERT` 保持源标号及其联合分布。在 $s=127L/128$、$t=L/128$ 处，将读出的两条历史从 $|0,1\rangle,|2,2\rangle$ 改为 $|0,2\rangle,|1,1\rangle$，探测器可见度仍为同一个值。此时相位差为 $s\Gamma_0+t\Gamma_2-L\Gamma_1$，分组 $01$ 与 $02$ 的系数互换。减去在这一拆分处已有的对比度，得到
$$
 C'_{\rm obs}-C_{\rm obs}=(q_{01}-q_{02})\bigl(M(L/128)^2-z^2\bigr).
$$
前述区间计算给出 $0.7702<M(L/128)<0.7866$、$|z|<0.383$，故系数大于 $0.44$。若每个概率的绝对误差至多为 $\eta$，谱系数已校准，则 $q_{01}-q_{02}$ 的反推误差至多为 $4\eta/0.44$。第五个设置确定 $q_{01}$，进而得到 $q_A$、$V=\sum q_\pi$ 及 $p_\pi=q_\pi/V$。在该共同可见度模型中，固定标量概率设置最少需要五个，因为可行的 $q_\pi$ 有五维内部，每一项对比度都是其线性泛函。若 $V=0$，所有观测概率均为 $1/2$。如果更换历史后可见度另取未知值，就会多出一个待定参数。

<a id="mirror-native-unordered-delay-splits"></a>

**若可按任意顺序寻址源标号，至少要调几种钟时拆分？** `MODEL` 固定 $L=\log2$，把无序对 $\{s,t\}$ 计为一种拆分。改变历史所寻址的标号时保持源的联合概率律。记三种成对共享的系数为 $w=(z^2,y^2,x^2)$，令 $h=zxy$、$\bar w=(w_1+w_2+w_3)/3$。同一拆分中，置换标号仅使 $w$ 的三个分量变换次序。将三个含可见度的成对权重分解为 $q_{\rm pair}=S(1,1,1)/3+r$，其中 $\sum_i r_i=0$。这一拆分的每个读数都等于同一标量 $\mu=q_A+\bar w S+h q_I$ 加上 $r$ 的某个已知线性泛函，而 $r$ 只有两个独立分量。因此即使六种排列全测，在 $m$ 种无序拆分上全部读数的秩也至多为 $m+2$。已知正可见度时参数集有四维内部，共同可见度未知时有五维内部，所需的最少拆分数分别至少为二和三。

`CERT` 两种下界都可用最少的概率读数达到。可见度已知时先除去它，取 $q=p$。在 $s=L/128$ 处测三种循环置换，减去三个读数的均值。按循环矩阵的顺序排列时，系数矩阵在平面 $\sum r_i=0$ 上的行列式为 $\tfrac12\sum_{i<j}(w_i-w_j)^2>0.208$，因此可以恢复 $r$。在 $s=16L/128$ 处只测一次，减去已知的 $r$ 的贡献，即得第二项 $\mu$。在两处代入 $p_A=1-S-p_I$ 都有
$$
 \mu-1=(\bar w-1)S+(h-1)p_I.
$$
利用四设置实验的全谱区间，按上述次序组成的两个行向量的行列式介于 $-0.155$ 与 $-0.124$。两种无序拆分的四个概率遂确定全部分组权重。共同可见度未知时，五个设置的构造仅用到 $s/L=1/128,4/128,16/128$ 所代表的三种无序拆分。[四设置谱界](#mirror-native-fixed-budget-sharing) · [第五个可见度设置](#mirror-native-fixed-budget-visibility)

<a id="mirror-native-cutoff-mixture-collision"></a>

**固定总预算的四个概率能否分清谱截断变化与共享概率变化？** `CERT` 可见度为一，在 $L=\log2$ 处依次取 $s=kL/128$，其中 $k=1,127,4,16$。保留前 $n$ 对带符号零点时重新归一其权重，记 $s,L-s,L$ 处的三个余弦均值为 $x,y,z$。构造矩阵 $B_n$，首行为五个一，其余四行为对比度的系数 $(1,z^2,y^2,x^2,zxy)$。保留七对和八对时，这两个矩阵各自满秩。七对上的制备 $p=(1,1,1,1,1)^\top/5$ 与八对上的制备 $p'=B_8^{-1}B_7p$ 却给出四个完全相同的概率。依照全共享、$01$、$02$、$12$、独立的次序，$p'$ 的五个分量与 $0.17775,0.27632,0.24903,0.24903,0.04787$ 的偏差分别小于 $0.00002$。每一项都为正，首行方程保证总和严格为一。[固定总预算的分组对比度](#mirror-native-fixed-budget-sharing)

复算时，给零点表前八个正纵坐标各取半径 $3\cdot10^{-9}$ 的区间，权重为 $2/(1+\gamma^2)$。各延迟处的加权余弦和均除以同一截断的权重和。用区间展开行列式，得 $-0.0059570<\det B_7<-0.0059568$、$-0.010345<\det B_8<-0.010344$。用 $B_7p$ 替换 $B_8$ 的第 $j$ 列，将所得行列式除以 $\det B_8$，即可包住 $p'$ 的第 $j$ 项。如果仪器的截断已知为七对或八对，从原设置中任选一种拆分，另测一次纯 $01$ 参考制备。其回返概率 $(1+z^2)/2$ 在七对时介于 $0.66381$ 与 $0.66382$，在八对时介于 $0.64608$ 与 $0.64609$。若概率估计的绝对误差至多为 $0.008$，阈值 $0.655$ 可以辨认截断，随即选取对应的逆矩阵。四维满秩保证校准后的恢复。这里的精确重合适用于这一具体的四读数设计。[正纵坐标表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-native-cutoff-swap-calibration"></a>

**截断高度和可见度都未知时，还能辨认哪种不对称性？** `MODEL` 两种制备使用同一非空零点对前缀或同一全谱，并保持同一正可见度 $V$。取 $s=(\log2)/128$、$t=127s$，以 $(s,t)$ 处的观测对比度 $2P-1$ 减去 $(t,s)$ 处的对比度，记为 $D$。对未知混合，有 $D=Vd_n a$，其中 $a=p_{02}-p_{12}$、$d_n=M_n(t)^2-M_n(s)^2$。在仅 $02$ 共享的参考制备中，相应之差为 $D_{\rm ref}=Vd_n$，故 $D/D_{\rm ref}=a$。谱截断和共同可见度均未知时，用相同的两种钟设置测四个概率，就可以恢复这一有向分组概率差。[固定总预算的交换律](#mirror-native-fixed-budget-sharing)

`CERT` 仅取第一对时，$-0.079310<d_1<-0.079308$。从两对起的每个前缀以及全谱，均满足 $-0.747<d_n<-0.419$。复算时，对前 $10142$ 个正纵坐标各取半径 $3\cdot10^{-9}$ 的区间，每加入一对就累加两个余弦分子和共同的权重分母。对 $2\le n\le10142$，所得区间的最小下端点大于 $-0.746326$，最大上端点小于 $-0.419875$。对更长前缀和全谱，在两个分子上各计入遗漏权重界 $0.04614-\inf Z_{10142}$，分母取 $\inf Z_{10142}$ 至 $0.04614$ 之间，可将 $d_n$ 包在 $-0.502$ 与 $-0.466$ 之间。因此对一切允许的截断，单看 $D$ 的符号就能确定 $a$ 的符号与之相反。[全谱与尾项校准](#mirror-native-paired-heights-at-log-four)

若每项概率估计的绝对误差至多为 $\eta$，每个对比度差的误差就至多为 $4\eta$。由 $|a|\le1$，当 $V|d_n|>4\eta$ 时，用两项观测差的比值恢复 $a$，绝对误差至多为 $8\eta/(V|d_n|-4\eta)$。只要观测到的 $|\widehat D_{\rm ref}|$ 非零，也可直接以它作分母，得到误差上界 $8\eta/|\widehat D_{\rm ref}|$。后一证书只需要观测到的参考读数和给定的概率误差。

<a id="mirror-native-adjacent-cutoff-resolution"></a>

**分辨高处两个相邻截断要付出多少采样代价？** `MODEL` 固定分组概率 $p_\pi$，比较前 $n$ 对与前 $n+1$ 对带符号纵坐标。新增零点对在较长前缀中的权重为 $\tau=w_{n+1}/Z_{n+1}$。设其正纵坐标此前未出现过。分组 $\pi$ 有 $b_\pi$ 个独立块。在仅含原有纵坐标的三元记录上，较长前缀的概率律严格等于较短前缀相应分组的概率律乘 $(1-\tau)^{b_\pi}$。因此在原支撑上，较长前缀的逐点概率都不超过较短前缀，混合各分组后仍如此。少去的质量恰为看到新增纵坐标的概率。完整有符号三元记录的总变差距离恰为
$$
 \delta=\sum_\pi p_\pi\bigl(1-(1-\tau)^{b_\pi}\bigr),\qquad
 b_A=1,\quad b_{01}=b_{02}=b_{12}=2,\quad b_I=3.
$$
由三元记录生成的任何固定预算相位读数，其点击概率变化至多为 $\delta\le 1-(1-\tau)^3$。用耦合可知，即使新增纵坐标与旧值重合，这个上界依旧成立。随着 $\gamma_{n+1}$ 增大，$\tau\to0$。因而即使分组概率已知，也不存在能分清每一对相邻截断的固定正概率误差容限。[有限候选截断的校准](#mirror-native-cutoff-mixture-collision)

`CERT` 独立试验 $m$ 次，两个截断的先验概率相等时，读取完整有符号三元记录所能达到的最小误判率为 $(1-\delta)^m/2$。在全由旧值组成的记录上，较长前缀的乘积概率律逐点受较短前缀支配。只要出现一次新增纵坐标，就可判定为较长前缀。将数据加工为相位读数后，误判率仍受同一下界约束。取 $n=10141$、$n+1=10142$。给每个列表纵坐标取 $3\cdot10^{-9}$ 的误差半径，归一化配对权重 $2/(1+\gamma^2)$，得 $4.36120743\cdot10^{-7}<\tau<4.36120744\cdot10^{-7}$。三个标号全独立时 $\delta$ 最大。此时要让平均误判率至多为 $5\%$，至少需要 $\lceil\log(0.1)/(3\log(1-\tau))\rceil=1{,}759{,}899$ 组完整三元记录。在这个采样模型中，使用三个标号的任何相位实验要分辨上述两个截断，都至少需要这么多次独立试验。[纵坐标表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-native-tetra-record-phase-threshold"></a>

[同等比例削弱所有路径间的相干性，要削弱多少才能把四面体记录解释为标量相位噪声？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-tetra-record-phase-threshold)

<a id="mirror-native-three-record-phase-mixtures"></a>

[即使读到了三条路径的全部记录内积，仅凭一次接缝前后的路径测量，能断定是哪种机制产生了它们吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-record-phase-mixtures)

<a id="mirror-equator-acceleration-limited-clock"></a>

**一只真实的钟在赤道刹停再往回走，给定推力能走出多远，又最多能积累多少固有时？** `MODEL` 取[极小圆弧体的有理赤道预算](#mirror-s-arc-rational-equatorial-budget)。在平直惯性实验室中，钟在 $0,T/2,T$ 三个时刻静止，位置依次为 $0,d,0$。只允许沿同一直线运动，固有加速度的大小几乎处处至多为 $a>0$，相对论动量随实验室时间绝对连续，允许瞬时切换加速度。取 $T>0$，记 $H=T/2$、$r=d/(cH)$ 和 $A=aT/(4c)$。无推力约束时，中点瞬时掉头的最大固有时比为 $q=\sqrt{1-r^2}$。

`ARGUED` 每半程重新从 $t=0$ 起算，以指向该程目的地为正方向，写 $u=\gamma v/c$，则 $v/c=u/\sqrt{1+u^2}$ 且 $|\dot u|\le a/c$。因两端静止，$|u(t)|\le b(t)=(a/c)\min(t,H-t)$。给定 $0\le h\le A$，令 $u_h(t)=\min(h,b(t))$。将前后两段加减速和中间匀速段积分，得到每半程的归一化位移与固有时比

$$
r(h)=\frac{h}{\sqrt{1+h^2}}+\frac{1/\sqrt{1+h^2}-1}{A},
\qquad Q(h)=\frac{\operatorname{arsinh}h}{A}+\frac{1-h/A}{\sqrt{1+h^2}}.
$$

峰值 $h$ 对应速率 $ch/\sqrt{1+h^2}$。由 $r'(h)=(1-h/A)/(1+h^2)^{3/2}$，函数 $r(h)$ 从零严格增加到 $r(A)=(\sqrt{1+A^2}-1)/A$。这也是可达最远赤道位置，因为 $u_A=b$ 在每一时刻都给出最大的前向速度。这与[静止到静止的最早到达时间](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)给出相同的可达范围 $0\le r\le r(A)<1$。对可达的 $r$，用 $r(h)=r$ 选定唯一的 $h$。在每个时刻，函数 $(1+hu)/\sqrt{1+u^2}$ 对 $u\le b(t)$ 恰在 $u_h(t)$ 最大。其积分是固有时加上 $h$ 倍的位移除以 $c$；后项在指定端点间固定。因此在回程反向重放这段运动，便取到全程固有时比的上界 $Q_a(r)=Q(h)$，对应的最大固有时为 $TQ_a(r)$。

取 $\nu=1/3$，有 $r=3/5$。刚够到达这个赤道位置的推力满足 $aT/c=8r/(1-r^2)=15/2$，此时 $h=A=15/8$。钟可积累的最大固有时比为 $8\log(4)/15\simeq0.73936$。理想瞬时折返对应的有理数是 $4/5$。两个数的差可以在保持实验室总预算和中点不变时，由同一协议下的随行钟检验。

<a id="mirror-equator-bounded-clock-range"></a>

**在同样的加速度与赤道预算内，旅钟能读出哪些固有时？** `MODEL` 沿用[三个静止事件](#mirror-equator-acceleration-limited-clock)，要求每个半程沿直线朝其目的地单调运动，容许驻留。记 $H=T/2$、$A=aH/(2c)>0$、$r=d/(cH)$、$B(s)=s/\sqrt{1+s^2}$。以极限固有加速度从静止升到动量参数 $s$ 再减回零，两段占半程时间的比例为 $s/A$，产生归一化位移 $D(s)=(\sqrt{1+s^2}-1)/A$，使固有时相对于实验室时间损失比例 $F(s)=(s-\operatorname{arsinh}s)/A$。

`ARGUED` 对 $0<r\le D(A)$ 令 $h=\sqrt{(1+Ar)^2-1}$，令 $p$ 为上一段达到最大固有时时的巡航参数，即 $D(p)+(1-p/A)B(p)=r$。整个往返的固有时比恰能取到闭区间
$$
1-F(h)\ \le\ \frac{\tau}{T}\ \le\ Q(p)
=\frac{\operatorname{arsinh}p}{A}+\frac{1-p/A}{\sqrt{1+p^2}} .
$$
为证下界，考察一个半程，其峰值动量记为 $k$。对 $[0,k]$ 上任意连续非负函数 $f$，把积分在首次到达峰值时分开，两段均有 $\int f(u)|\dot u|\,dt\ge\int_0^k f(s)\,ds$。由 $|\dot u|\le 2A/H$，半程的时间平均满足 $\langle f(u)\rangle\ge A^{-1}\int_0^k f(s)\,ds$。取 $f=B$ 得 $D(k)\le r$，故 $k\le h$。令 $g(s)=s/(\sqrt{1+s^2}+1)$，则 $gB=1-1/\sqrt{1+s^2}$ 是瞬时钟损失。再取 $f(s)=[g(k)-g(s)]B(s)$，可得钟损失均值至多为 $F(k)+(r-D(k))g(k)$。此上界对 $k$ 的导数为 $(r-D(k))g'(k)\ge0$，因而损失最多为 $F(h)$。

取任意 $p\le k\le h$，按极限加速度升降到峰值 $k$，并以该峰值巡航半程时间的 $C=(r-D(k))/B(k)$，将剩余时间用于驻留。因为 $D(k)\le r$ 且 $D(k)+(1-k/A)B(k)$ 随 $k$ 增加，故 $0\le C\le1-k/A$。所得钟读数连续地从 $Q(p)$ 变到 $1-F(h)$，在返程重复即可取遍整个区间。$r=0$ 时全程静止。$r=D(A)$ 时上下界重合，必以饱和加速、减速走完每个半程。

`CERT` 取 $A=13/9,\ r=6/13$。最大、最小固有时两种半程的峰值速率分别为 $3c/5$ 和 $4c/5$，对应 $p=3/4,\ h=4/3$。两种钟比依次为 $(5+9\log2)/13$ 与 $(1+9\log3)/13$。两只旅钟一次同行，一只去程取最大、返程取最小，另一只交换顺序。把最小方案的驻留放在半程出发前；两钟均在规定时刻抵达赤道并静止。回到原点时两只钟同读 $T(6+9\log6)/26$，在赤道会合时却相差 $T[4-9\log(3/2)]/26\simeq0.013493T$。

<a id="mirror-right-rail-equal-clock-threshold"></a>

**同一时刻抵达，直达钟与直角折线钟要等多久才可能同读？** `MODEL` 在平直时空的惯性实验室内，直达导轨长 $\sqrt2\,\ell$，另一条导轨由两条互相垂直、各长 $\ell>0$ 的直线段组成。两钟在同一事件静止出发，在实验室时刻 $T$ 于同一终点静止会合。两者的固有加速度大小至多为 $a$，每段只朝目的地前进，允许驻留。折线钟必须在拐点静止，到达拐点的时刻可以自由选取。[单段可达钟区间](#mirror-equator-bounded-clock-range)

`ARGUED` 对长度为 $\ell$、历时为 $H$ 的一段，设 $x=a\ell/(2c^2)$、$S=aH/c$，用 $2c/a$ 作时间单位来量度钟损失 $H-\tau$。单段的最大损失为 $F(x)=\sqrt{x(x+2)}-\operatorname{arsinh}\sqrt{x(x+2)}$。为得到最小损失，令 $z$ 为巡航峰值快度一半的双曲正切。把单段的加速、巡航、减速解写成此参数，可得
$$
S_x(z)=\frac{x}{z}+(x+2)z,\qquad J_x(z)=(x+2)z-2\operatorname{artanh}z,\qquad
0<z\le z_0=\sqrt{\frac{x}{x+2}} .
$$
这里 $J_x$ 是最小损失。随着可用历时 $S$ 增加，$z$ 递减，$dJ_x/dS=-z^2/(1-z^2)$ 严格递增。因此损失对历时严格凸。由两腿等长，在总时 $T$ 固定时，各分得 $T/2$ 唯一地使折线钟的固有时最大。

记 $S=aT/(2c)$ 且取 $S=S_x(z)$。当 $S\ge S_{\min}=2\sqrt{x(x+2)}$ 时两路均可走通；直达一段的最小可行历时满足 $2\sqrt{\sqrt2 x(\sqrt2 x+2)}<2S_{\min}$。折线钟的损失区间为 $[2J_x(z),2F(x)]$，等分时间已能取遍。直达钟的最大损失为 $F(\sqrt2 x)<2F(x)$，因为 $F'(x)=\sqrt{x/(2+x)}$ 给出 $F(kx)<k^{3/2}F(x)$，$k>1$。在直达路上加入驻留，就能在每个可行历时实现其最大损失。一旦折线损失的下端降至该值或更低，折线钟也能取到该值。故两钟能取到同一读数，当且仅当 $2J_x(z)\le F(\sqrt2 x)$。临界点 $z_*$ 唯一，因为 $J_x$ 从零严格增至 $F(x)$。在 $S_{\min}\le S<S_x(z_*)$ 期间，两钟虽能会合，折线钟的最大读数仍小于直达钟的最小读数。

`CERT` 在 $x=1/4$ 时，$S_{\min}=1.5$，而 $1.64220<S_x(z_*)<1.64221$。校核可在 $0.21638873<z_*<0.21638875$ 代入临界方程。

`ARGUED` 缩短导轨也留下相对时间差。令 $x\downarrow0$，以 $z=yz_0$ 展开，$2J_x(yz_0)/F(x)$ 在 $0\le y\le1$ 上一致趋于 $3y-y^3$，而 $F(\sqrt2 x)/F(x)\to2^{3/4}$。设 $y_*\in(0,1)$ 是 $3y_*-y_*^3=2^{3/4}$ 的唯一解。最早可能同读的时刻 $T_*$ 与折线最早抵达时刻 $T_{\min}$ 之比趋于 $(y_*+1/y_*)/2\simeq1.09171347$。这个比例针对有有限固有加速度上限、拐点必须停下的两条平直导轨。

<a id="mirror-right-rail-midtime-clock-rate"></a>

**在直达钟和折线钟首次能同读时，另读一次中途的钟能分清路线吗？** `MODEL` 在[首次同读的实验](#mirror-right-rail-equal-clock-threshold)取 $x=a\ell/(2c^2)=1/4$，安排两钟在 $T_*$ 重逢时确实同读。折线两腿取唯一的最大固有时方案并等分时长。直达钟则取最小固有时方案。其动量参数 $u=\gamma |v|/c$ 从零以最大斜率增至 $h=\sqrt{\sqrt2 x(\sqrt2 x+2)}$，再以最大斜率降至零，只能在两端分配驻留。这也由下界的等号条件得到：达到 $F(\sqrt2 x)$ 必须达到峰值 $h$，两段饱和穿越已用尽全部位移。如果直达钟把驻留平分在两端，两钟在 $T_*/2$ 的累计读数也都恰为终点读数的一半。

`ARGUED` 用同步的实验室时标指定区间 $[T_*/2-\Delta t,T_*/2+\Delta t]$，每只钟记录此区间内的固有时增量，再除以 $2\Delta t$ 得到平均钟率。这样可以比较位于不同空间位置的两钟。写 $S=aT_*/(2c)$、$s=a(t-T_*/2)/c$、$w=a\Delta t/c$ 及 $m=2h-S$。折线钟在拐点静止，若 $w$ 小于该腿峰值动量，则窗口内 $u=|s|$。直达钟的峰值可移至 $s=b$，其中 $|b|\le S-h$，动量形状为 $u=(h-|s-b|)_+$。若 $0<w<\min(m,S-h)$，所有允许的直达方案都在该窗口内运动。其钟率 $1/\sqrt{1+u^2}$ 随 $|s-b|$ 增加，所以在中心对称的窗口上，最大平均值出现在 $|b|=S-h$。这给出可达到的两个界，
$$
B=\frac{\operatorname{arsinh}w}{w},\qquad D_{\max}
=\frac{\operatorname{arsinh}(m+w)-\operatorname{arsinh}(m-w)}{2w},
$$
其中 $B$ 是折线的平均钟率，$D_{\max}$ 是直达路线的最大平均钟率。

`CERT` 此例 $m\simeq0.18219494$、$S-h\simeq0.73000393$，折线的峰值动量大于 $0.45$。取 $w=1/10$ 得 $B\simeq0.99834079$，$D_{\max}\simeq0.98237534$。在这两种候选中，平均钟率读数的绝对误差严格小于 $(B-D_{\max})/2\simeq0.00798273$ 即能保证判别，等于此界时中间读数与两者均相容。如果只给两端固有时时戳的误差界 $\varepsilon$，而实验室定时准确，则平均钟率误差至多为 $\varepsilon/\Delta t$。此精度针对规定初态与严格终点同读的临界实验。

<a id="mirror-native-four-path-phase-witness"></a>

[增加第四条相干参考路径，能否用一个有误差容限的量排除所有随机标量相位模型？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-four-path-phase-witness)

<a id="mirror-native-three-axis-record-tomography"></a>

[中点返回率为 $11/27$，能据此判定观察者保存了路径标号吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-record-tomography)

<a id="mirror-tetra-three-phase-threshold"></a>

[如果开关只能选三个等分相位，四条路径在什么可见度下仍能复现四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-three-phase-threshold)

<a id="mirror-tetra-single-use-distance"></a>

[只让四条路径经过一次接缝，能以多大把握认出四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-single-use-distance)

<a id="mirror-tetra-native-mask-weights"></a>

[四条等时路径的相位读数达到标量上界时，还剩多少种解释？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-native-mask-weights)

<a id="mirror-native-first-overlapping-slices"></a>

[记忆窗容许多大的正交残差，才会把两种原生方向都收进来？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-first-overlapping-slices)

<a id="mirror-tetra-repeated-binary-readout"></a>

[一次合束的判别优势很小，重复试验要几次才能把平均误判率压到百分之一？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-repeated-binary-readout)

<a id="mirror-native-fiber-slice-phase-threshold"></a>

[从同一组旋子沿不同虚轴切出相位圆，哪一刀能复现更高的四路径可见度？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-fiber-slice-phase-threshold)

<a id="mirror-native-sixfold-projection-transport"></a>

[同一串卦门回到恒等时，途中每拍都用记忆窗切一次，末端也会回到原方向吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixfold-projection-transport)

<a id="mirror-native-sixbeat-unread-all-trials"></a>

[中途确实测量，但保留所有试次、忽略所有中途结果，末端还能看出切割时机吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-sixbeat-unread-all-trials)

<a id="mirror-native-one-two-cut-transport"></a>

[在闭合卦门字途中切一次或两次，怎样判定两种切法是否等价？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-one-two-cut-transport)

<a id="mirror-sixbeat-one-bit-memory"></a>

[若观察者到最后一段开始时只能留下一个比特，应该记住什么？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-one-bit-memory)

<a id="mirror-native-luders-gate-process-test"></a>

[原生门的随机组合能模拟未读的记忆切割吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-luders-gate-process-test)

<a id="mirror-sixbeat-infer-hidden-cuts"></a>

[如果中途两次测量有时没有启用，末端统计能恢复开关的联合分布吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-infer-hidden-cuts)

<a id="mirror-native-cut-most-sensitive-axis"></a>

[观察者把记忆轴转到哪里，三个出口最容易分清切割与随机门词？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-native-cut-most-sensitive-axis)

<a id="mirror-sixbeat-optimal-final-port"></a>

[在同一六拍实验中，换一台更复杂的末端仪器，还能提高区分两种切割时序的把握吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-sixbeat-optimal-final-port)

<a id="mirror-minimal-arc-clock-transverse-excursion"></a>

**只读重逢时的钟，能否限制去程在每个时刻偏离直线多远？** `MODEL` 在[有理赤道预算的三事件实验](#mirror-s-arc-rational-equatorial-budget)中，令每半程的实验室时长为 $D=T/2$，去程沿轴的净位移为 $rcD$，回程返回起点。规定 $0<r<1$，记 $q=\sqrt{1-r^2}$，重逢钟的实际读数为 $BT$，$0\le B\le q$。允许分段因果运动、瞬时转向及至少一个横向维度。去程时刻 $uD$ 的位置离轴距离记为 $ycD$，$0<u<1$。纵向坐标可变。

`ARGUED` 写 $p=\max(2B-q,0)$、$a=\sqrt{r^2+p^2}$、$v=\min(u,1-u)$。可达到的最大横向距离为

$$
 y_{\max}(u)=
 \begin{cases}
 v, & a^2\le |1-2u|,\\[2pt]
 \dfrac{\sqrt{(1-a^2)\,[a^2-(1-2u)^2]}}{2a}, & a^2>|1-2u|.
 \end{cases}
$$

回程至多累积 $qD$ 的固有时，去程至少要留下 $pD$。若在取样时横向到达 $y$，置 $s_1=\sqrt{u^2-y^2}$、$s_2=\sqrt{(1-u)^2-y^2}$。设两个纵向位移为 $x_1,x_2$，以 $cD$ 为单位，两者之和为 $r$。两段分别匀速直行时，每段的归一化固有时为 $\sqrt{s_i^2-x_i^2}$。两个向量 $(x_i,\sqrt{s_i^2-x_i^2})$ 的长度分别为 $s_i$。三角不等式给出去程固有时上界 $D\sqrt{(s_1+s_2)^2-r^2}$。取 $x_i=rs_i/(s_1+s_2)$ 使两向量同向即可取等。因此 $y$ 可行当且仅当 $0\le y\le v$ 且 $s_1+s_2\ge a$。低于最大钟读数的任意值也能实现。在已固定两端和时长的每个直段，通过两个等时、相反的垂直于该直段的速度增量保持平均速度不变，把两段的相同速率从直达速率连续提高到光速。固有时随之连续降至零。

$s_1+s_2$ 随 $y$ 下降，在 $y=v$ 时等于 $\sqrt{|1-2u|}$。若该值小于 $a$，解 $s_1+s_2=a$ 就得到第二行。第一行的等号要求较短的取样段沿光线运动；第二行若 $p=0$，两段去程在上界处都沿光线运动。对于严格类时的钟，这些边界值在正钟读数下只作为上确界。$B=0$ 是分段光线的理想极限。特别在实验室的 $T/4$，上界简化为 $y_{\max}=\tfrac12\sqrt{q^2-p^2}$。取有理展度 $\nu=1/3$，即 $r=3/5,q=4/5$。若重逢读数为 $3T/5$，则此刻离轴距离至多为 $(\sqrt3/5)cD$，在理想折线协议中恰可达到。若读数为 $4T/5$，则每个去程时标的上界均为零。这样，端点钟和一个带实验室时标的位置标记给出了可以直接互相核对的两项观测。

<a id="mirror-sixbeat-minimal-quantum-memory"></a>

**把一位中途记忆换成可取任意方向的量子比特，能提高六拍时序的辨认率吗？** `MODEL` 沿用[中途记录的四行数据](#mirror-sixbeat-one-bit-memory)。在相同的理想投影产生两个经典读数后，按标签 $j=00,01,10,11$ 制备一个记忆态 $\rho_j$。编码规则对两种时序相同。在最后一段中，记忆与路线系统各自演化，读者在终点可对记忆和四个路线模式联合测量。只把编码所得的记忆传给末端，不附带其他记录或预共享纠缠。

`ARGUED` 若 $h=\sqrt{11}/1331$，两个输出的迹距离除以 $h$ 为

$$
 \|80\rho_{00}-10\rho_{01}-10\rho_{10}+10\rho_{11}\|_1+35\|\rho_{00}-\rho_{11}\|_1 .
$$

这是因为每个终止平面的差算子在角基底上只有两个相同的非对角块；取迹范数再除以二，正好留下一个块的迹范数。该目标对记忆态是凸函数，故至少有一个纯态编码取到最大值。对二维记忆取 $\rho_{00},\rho_{11}$ 的单位布洛赫向量为 $u,v$，置 $x=|u-v|$。量子比特算子 $(sI+w\cdot\sigma)/2$ 的迹范数为 $\max(|s|,|w|)$。另两向量都取与 $80u+10v$ 反向，使第一项最大。两项合计为

$$
 20+\sqrt{8100-800x^2}+35x,\qquad 0\le x\le2 .
$$

其导数至少为 $35-1600/70>0$，故最大值 $160$ 在 $u=-v$ 处取得。最优解把 $00$ 单独编码，另三种标签共用与它正交的记忆态。即使末端可以联合测量，二维记忆的最佳单次辨认率仍为 $(1+160h)/2$。用三个正交记忆态分别记录 $00$、$11$ 和 $\{01,10\}$，即可取得完整历史的上界 $180h$。在这项先读出再编码的协议内，保全全部时序辨认能力所需的最小记忆维数正好为三。

<a id="mirror-sixbeat-loss-reveals-qubit-advantage"></a>

**若末端装置常常漏掉窗外信号，经典一位与量子比特还会同样有效吗？** `MODEL` 在[先读记录再编码的六拍实验](#mirror-sixbeat-minimal-quantum-memory)中，末端保留全部窗内信号，窗外信号独立地以概率 $k$ 被送达。漏掉的信号也计数，接收者读到一个共同的擦除标记。每一种中途历史在两种时序下给窗外的概率相等，所以即使连同记忆一起读取，擦除标记的贡献也严格抵消。读者保留全部试次。令 $h=\sqrt{11}/1331$。

`ARGUED` 最佳经典二值记忆的迹距离除以 $h$ 为 $\max(110,90+70k)$。把 $00,11$ 分到同组，窗外项为零，按窗内项的正负分组可取 $110$。把它们分开，窗外贡献为 $70k$，窗内最多为 $90$，隔离 $00$ 即可取到。对量子比特，用 $x$ 表示标签 $00,11$ 的布洛赫向量间距。窗外贡献乘上 $k$，于是需最大化 $20+\sqrt{8100-800x^2}+35kx$。当 $k\ge32/49$ 时，最优点仍是 $x=2$。当 $k<32/49$ 时，置 $z=\sqrt{800}\,x$，在半径 $90$ 的圆上最大化一个线性函数，即得

$$
 \frac{D_{\rm qubit}(k)}{h}=
 \begin{cases}
 20+90\sqrt{1+1225k^2/800},&0\le k<32/49,\\
 90+70k,&32/49\le k\le1.
 \end{cases}
$$

严格优势恰在 $0<k<32/49$ 出现，此时最优 $x$ 位于区间内部。例如取 $k=2/7$，两种经典分组都给 $110h$。量子比特给 $(20+135/\sqrt2)h$，同先验单次辨认率等于迹距离加一再除以二。窗外送达率改变的是终点还能利用哪一部分中途记录。

<a id="mirror-minimal-arc-composable-camera-slices"></a>

[两张各自符合端点钟的照片，能否来自同一条路线？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-composable-camera-slices)

<a id="mirror-minimal-arc-simultaneous-peak-radii"></a>

[一条路线能在两个时标上同时达到各自的最大绕行半径吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-simultaneous-peak-radii)

<a id="mirror-minimal-arc-camera-quarter-power"></a>

[相机的微小位置误差会把推算的钟时上界改变多少？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-quarter-power)

<a id="mirror-minimal-arc-clock-compatibility-overlap"></a>

[一对方向共用同一钟预算，就能把它们的相干重叠记作一吗？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-clock-compatibility-overlap)

<a id="mirror-minimal-arc-sampled-right-turn-defect"></a>

[把两段正交位移直连成一步，会怎样改变重逢钟的允许范围？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-sampled-right-turn-defect)

<a id="mirror-minimal-arc-camera-radius-exclusion"></a>

[相机位置要有多准，两张照片与端点钟的冲突才仍可判定？](ch03-s04-mirror-clock-resolution.md#clock-cut-samples-minimal-arc-camera-radius-exclusion)

<a id="mirror-minimal-arc-four-marker-loop-phase"></a>

**四次相邻方向的条纹测量，能给闭环相位设下界吗？** `MODEL` 在[三方向标记实验](#mirror-minimal-arc-clock-compatibility-overlap)中补入第四个方向。按 $e_1,e_2,-e_1,-e_2$ 排序，给每个方向一个归一化纯标记态 $\psi_j$。两对相反方向各自正交。沿环四个相邻重叠 $g_j=\langle\psi_j,\psi_{j+1}\rangle$ 的模均为 $v>0$，下标模四。四点 Bargmann 积的相位 $\Phi=\arg\prod_jg_j$ 取主值，改变各态的相位约定不会改变这个乘积。

`ARGUED` 可给四个标记重新选取相位，使每个相邻重叠都为 $v e^{i\Phi/4}$。此时 Gram 矩阵为循环矩阵，傅里叶基给出的四个本征值是 $1\pm2v\cos(\Phi/4)$ 和 $1\pm2v\sin(\Phi/4)$。正半定足以实现对应的四个向量，故可行域准确等于

$$
 v\le\frac{1}{2\cos(|\Phi|/4)},\qquad |\Phi|\le\pi .
$$

因此测得共同可见度 $v>1/2$ 时，可以仅由四组条纹的对比度推出 $|\Phi|\ge4\arccos(1/(2v))$。零闭环相位允许的最大 $v$ 是 $1/2$，在等号处 Gram 矩阵秩为三。若测得 $v=1/\sqrt2$，相位必须为 $\pi$ 模 $2\pi$。二维标记 $\psi_j=(|0\rangle+i^j|1\rangle)/\sqrt2$ 即可实现，相邻重叠乘积为 $-1/4$。这里的闭环量由四个标记的相干读数组成，使用它需要标定两对相反方向确实正交。

<a id="mirror-minimal-arc-rh-spectral-marker-loop"></a>

**给四个方向接上同一套零点频谱，改动观测延迟能否翻转闭环相位？** `MODEL` 取[四方向实验](#mirror-minimal-arc-four-marker-loop-phase)的二维标记 $\psi_j=(|0\rangle+i^j|1\rangle)/\sqrt2$，另备一个谱寄存器。在本书采用的[经典 RH 冻结声明](https://github.com/the-omega-institute/trureturing/blob/3d1bd3def6806395390d4c4b684ffc6942076ee3/D5/S3/Zeros/GRH.lean)下，取前 $H\ge1$ 对共轭零点或全谱，正纵标 $\gamma_j$ 的成对权重为 $w_j=2/(1+\gamma_j^2)$，正负号各半，归一化为概率律 $\mu_H$。在 $L^2(\mu_H)$ 中令 $\chi_t(\Gamma)=e^{i\Gamma t}$。实偶函数 $M_H(t)=\mathbb E_{\mu_H}\cos(\Gamma t)$ 给出 $\langle\chi_a,\chi_b\rangle=M_H(b-a)$。每个方向制备 $\psi_j\otimes\chi_{t_j}$，整次比较使用同一谱截断。$t_j$ 是谱寄存器的控制延迟。

`ARGUED` 取 $s=3/20$。按 $(0,s,0,s)$ 设置四个延迟，四点 Bargmann 积为 $-M_H(s)^4/4$。改用 $(0,s,2s,3s)$ 得 $-M_H(s)^3M_H(3s)/4$，因为回到第一个标记的延迟差为 $-3s$。两对相反方向始终正交。`CERT` 对每个非空前缀及全谱，$M_H(s)<-0.19$、$M_H(3s)>0.12$。故前一乘积为负，绝对值大于 $0.0003258$；后一乘积为正，绝对值大于 $0.0002057$。闭环相位分别为 $\pi$ 和 $0$ 模 $2\pi$。

复算时将表中前 $10142$ 个正纵标各扩大 $3\cdot10^{-9}$，用向外舍入计算 $Z_n=\sum_{j\le n}w_j$ 及两组 $\sum_{j\le n}w_j\cos(t\gamma_j)$。逐个前缀相除给出 $M_n(s)<-0.20960$、$M_n(3s)>0.14030$。对更长前缀与全谱，采用[谱总质量上界](#mirror-native-paired-heights-at-log-four) $Z_\infty<0.04614$。给两个分子各加区间 $[-R,R]$，其中 $R=0.04614-\inf Z_{10142}<0.000271$，再除以 $[\inf Z_{10142},0.04614]$，仍得上述符号界。两种延迟设置采用同一组几何方向；闭环乘积的差异来自标记态的谱相关。[Odlyzko 零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="mirror-minimal-arc-rh-spectral-loop-errors"></a>

**若四个延迟各有误差，零点谱中还混入少量不对称频率，两种闭环仍能区分吗？** `MODEL` 在[零点谱四标记实验](#mirror-minimal-arc-rh-spectral-marker-loop)中，四个控制延迟各自偏离规定值至多 $0.0005$，所以每个延迟差的误差至多 $0.001$。谱律为 $(1-\eta)\mu_H+\eta\nu$，其中 $0\le\eta\le0.01$，$\nu$ 是实频率上的任意概率律。同一次闭环使用同一谱律。取 $s=3/20$，保留理想的二维方向标记。

`CERT` 在 $[s-0.001,s+0.001]$ 上，所有非空截断及全谱都有 $M_H<-0.11$。在 $[3s-0.001,3s+0.001]$ 上，均有 $M_H>0.045$。用上一实验的零点表与总质量上界，把每个余弦的延迟参数换成相应闭区间再累加。前 $10142$ 个截断分别给出上界 $-0.12294$ 和下界 $0.05530$；把未计质量加入后，对更长截断及全谱仍得到上界 $-0.11636$ 和下界 $0.04911$。

`ARGUED` 受污染的特征函数落在以 $(1-\eta)M_H$ 为中心、半径 $\eta$ 的复圆盘中。短延迟的模至少为 $l_1=0.0989$，离负实轴的角偏差至多 $\alpha=\arcsin(0.01/(0.99\cdot0.11))$。长延迟的模至少为 $l_3=0.03455$，离正实轴的偏差至多 $\beta=\arcsin(0.01/(0.99\cdot0.045))$。负延迟给出复共轭，仍服从对应的角界。记两种延迟设置实际测得的四点积为 $G_{\rm alt},G_{\rm stair}$。四个短因子与三个短因子加一个长因子分别给出

$$
 \Re G_{\rm alt}\le-\tfrac14 l_1^4\cos(4\alpha)<-2\cdot10^{-5},
 \qquad
 \Re G_{\rm stair}\ge\tfrac14 l_1^3l_3\cos(3\alpha+\beta)>7\cdot10^{-6}.
$$

因此对四点积实部作符号测量，若其绝对估计误差至多为 $7\cdot10^{-6}$，在上述延迟和污染范围内仍能区分两种设置。相位本身在这些误差下可以连续偏转。

<a id="mirror-minimal-arc-sharp-spectral-staircase"></a>

**四方向都已标定时，任意调节共同频谱，能把闭环实部翻到多大？** `MODEL` 沿用[四方向零点谱实验](#mirror-minimal-arc-rh-spectral-marker-loop)的标记与合束规则。允许谱寄存器使用任意实频率概率律。固定 $s>0$，写 $m_j=\mathbb E e^{ijs\Gamma}$、$A=|m_1|$。交替延迟给出 $G_{\rm alt}=-A^4/4$，阶梯延迟给出 $G_{\rm stair}=-m_1^3\overline{m_3}/4$。所有频率同加一个常数时，各个闭环的延迟差之和为零，两个乘积都保持原值。单频钟总给出 $-1/4$。

`ARGUED` 若 $A>0$，取 $\delta=\arg m_1$、$X=\cos(s\Gamma-\delta)$。则 $\mathbb E X=A$，三倍角公式给出 $C=\Re(e^{-3i\delta}m_3)=\mathbb E(4X^3-3X)$，从而 $\Re G_{\rm stair}=-A^3C/4$。在给定 $A$ 时，$C$ 的全部可行值组成区间 $[\ell(A),1]$，其中

$$
 \ell(A)=
 \begin{cases}
 -1,&0\le A\le1/2,\\
 4A^3-3A,&1/2\le A\le1 .
 \end{cases}
$$

多项式 $T_3(x)=4x^3-3x$ 在 $[-1,1]$ 上的下凸包，从 $-1$ 至 $1/2$ 恒为 $-1$，之后与 $T_3$ 一致。均值不超过 $1/2$ 时，混合 $X=-1,1/2$ 取到下界；均值更大时取 $X=A$。混合 $X=-1/2,1$ 对每个 $A\in[0,1]$ 都取到上界。每个所选的 $X$ 令相位等概率取 $\pm\arccos X$，就能制备上述矩，混合上下界的制备给出整个区间。$A=0$ 时两个闭环乘积均为零。

正的阶梯实部能出现，当且仅当 $0<A<\sqrt3/2$。因此，交替延迟若已经给出 $|G_{\rm alt}|\ge9/64$，此标定下换用阶梯延迟也无从得到正实部。在所有谱律上，最大的正实部为 $1/16$。这是因为在 $1/2\le A\le\sqrt3/2$ 上需最大化 $(3A^4-4A^6)/4$，极值在 $A=1/\sqrt2$；其余区间给出的值更小。令频率等概率取 $\pm\pi/(4s)$ 即达此值。

<a id="mirror-minimal-arc-closed-lag-moment-disk"></a>

**再测一个三角闭环，能否判断几个延迟读数是否来自同一套频谱？** `MODEL` 对间距 $s>0$ 记 $m_j=\mathbb E e^{ijs\Gamma}$。交替延迟测得 $A=|m_1|$。在单独的谱寄存器上用时刻 $0,s,2s$ 做三角闭环，测得复数 $T=m_1^2\overline{m_2}$。用已标定的四方向阶梯闭环测得 $Q=-4G_{\rm stair}=m_1^3\overline{m_3}$。这三项观测都消去了共同的频率平移。[四方向标记与谱寄存器](#mirror-minimal-arc-rh-spectral-marker-loop)

`ARGUED` 若 $0<A<1$，置 $b=\overline T/A^2$、$d=\overline Q/A^3$。这等于把第一矩转到正实轴后读取第二、第三矩。定义

$$
 u=\frac{b-A^2}{1-A^2},\qquad
 c=A^3+(1-A^2)(2Au-Au^2),\qquad
 R=(1-A^2)(1-|u|^2).
$$

三项观测能来自一个共同的频率概率律，当且仅当 $|u|\le1$ 且 $|d-c|\le R$。要看这个圆盘从哪里来，取四个延迟态 $v_0,\dots,v_3$，其 Gram 矩阵的前三条上对角线依次为 $A,b,d$。向 $\operatorname{span}(v_1,v_2)$ 正交投影 $v_0,v_3$，投影后两者的内积是 $c$，两个残差的模方都是 $R$，残差内积为 $d-c$。这给出上述条件；反过来，在圆盘内总能选取这两个残差。所得矩阵确实可由一个频谱实现，因为把 $v_0,v_1,v_2$ 分别送到 $v_1,v_2,v_3$ 保持全部内积。将这个等距映射在四向量的张成空间中延拓成酉算子，对其作谱分解，用 $v_0$ 在各本征空间的模方作为权重即可，最多只需四个频率。[有限钟记录的 Toeplitz 维数判据](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-finite-clock-resolution)

例如，当 $A=1/2$ 且 $b=-1/2$ 时，圆盘缩成 $d=-1$ 一点。等概率的相位 $\pm\pi/3$ 可实现它。若 $b=1/4$，则圆心为 $1/8$、半径为 $3/4$，单独可能的 $d=1$ 与这个三角读数不相容。边界 $A=1$ 要求 $T=Q=1$；$A=0$ 要求 $T=Q=0$。此检验判定频谱的存在性，频率在采样间距下仍有 $2\pi/s$ 的混叠。

<a id="mirror-minimal-arc-rh-clock-rank-resolution"></a>

**一个采样间距能同时显出闭环翻号和四个线性独立的钟态吗？** `MODEL` 在[零点谱标记](#mirror-minimal-arc-rh-spectral-marker-loop)的纯谱寄存器上读取间距为 $s$ 的四个延迟态。使用同一个相位参考标定其复内积，置 $m_j=M_H(js)$。该谱律正负对称，所以三个真实矩均为实数。对照[有限维时钟判据](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-finite-clock-resolution)，四阶 Gram 矩阵对角为一、上对角线依次为 $m_1,m_2,m_3$。按指标反转的偶、奇子空间，它分解为两个矩阵

$$
 \begin{pmatrix}1\pm m_3&m_1\pm m_2\\m_1\pm m_2&1\pm m_1\end{pmatrix}.
$$

`CERT` 取 $s=1/8$。对任一至少含两对零点的截断和全谱，最小本征值均大于 $0.01719278$，其中最小者恰为前三对零点的截断。给前七个正纵标各加 $3\cdot10^{-9}$ 的区间余量，代入这两个小矩阵求特征值。对 $H=2,3,4,5,6$ 依次得到近似值 $0.020968,0.017193,0.021958,0.022431,0.027106$，每个显示值误差小于 $10^{-6}$。对 $H=3$ 更窄的区间为 $(0.01719278,0.01719280)$。对其余 $H\ge7$，未归一化 Gram 矩阵是每一对零点的正半定贡献之和。前七对已经给出统一下界 $\lambda_{\min}(G_7)Z_7/0.04614>0.03253$，其中 $Z_H=\sum_{j\le H}2/(1+\gamma_j^2)$。若只保留第一对，四个延迟态的秩为二。

对每个非空截断和全谱，仍有 $M_H(s)<-0.18$、$M_H(3s)>0.07$。采用前述零点表的 $10142$ 个逐前缀区间和，得到 $M_n(s)<-0.19479$、$M_n(3s)>0.08538$。用未计总质量界 $0.04614-\inf Z_{10142}$ 扩充分子后，更长截断的两个界为 $-0.18857$ 与 $0.07902$，全谱也适用。这保留了交替与阶梯延迟的闭环符号差异。在同样能翻号的 $s=3/20$ 上，$H=2$ 的最小本征值却在 $(3.768,3.774)\cdot10^{-6}$ 内。把观察间距改到 $1/8$，所有 $H\ge2$ 的最坏间隔至少增大 $4500$ 倍。[Odlyzko 零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

若三个复内积的绝对误差各至多 $0.0028$，保持单位对角与厄米对称，误差矩阵的最大绝对行和至多为 $0.0084$。在 $s=1/8$ 处，以重建矩阵最小本征值 $0.0085$ 为门槛，可把同样满足时移平稳、维数至多为三的标记制备与上述 $H\ge2$ 的制备区分开。若对照制备的平稳性未知，应独立测量四态的全部六对内积；只要每对误差仍在上述范围，绝对行和界就同样适用。

<a id="mirror-native-one-two-random-channel"></a>

**随机抽一次卦门和独立抽两次，哪些观测能分清？** `MODEL` 在[§38.18 的双侧指令](#mirror-native-luders-gate-process-test)中，左右旋子 $L,R$ 各自独立均匀取自 $T=\{(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2:\sigma_i=\pm1\}$。一个字实施 $U_{L,R}(x)=Lx\bar R$。比较等先验的两种字长，一条指令或两条独立指令相继作用。允许在复化的四元数四模式上制备任意输入并带参考系统，首先只用一次抽得的整段字，丢弃门码记录。

`ARGUED` 两种抽法在这一观测下给出完全相同的通道 $\rho\mapsto I_4\operatorname{tr}(\rho)/4$。令 $e_a$ 遍历 $1,i,j,k$。十六个 $U_{e_a,e_b}$ 在归一化矩阵内积 $\operatorname{tr}(V^\dagger W)/4$ 下构成正交归一基，因此用最大纠缠探针时，单门的 Choi 向量在这组基中的坐标是 $L\otimes R$。独立的符号使 $\mathbb E[LL^{\mathsf T}]=I_4/4$，右边也一样。所得 Choi 态为 $I_{16}/16$，它给出完全退极化通道。第二次独立抽门将此通道再复合一次，结果相同。

若观察者拿到的是已编译的精确旋转，两个分布的总变差则为 $27/32$。单侧两次相乘，积的实部是 $(1-\sum_i\sigma_i\tau_i)/4$，分别以概率 $1/8,3/8,3/8,1/8$ 取 $-1/2,0,1/2,1$。两侧的实部须同为 $1/2$ 或同为 $-1/2$，旋转才在原来的 $64$ 个单门中，概率为 $(3/8)^2+(1/8)^2=5/32$。两步时任一具体旋转的概率至多为 $1/64$，因为固定第一门与终点旋转便确定第二门。故总变差等于两步落在单门集合外的概率。若记录又识别整体只差负号的旋转，则只需两侧实部的绝对值均为 $1/2$，概率为 $1/4$。这时同一计算给总变差 $3/4$。可见读取编译器记录、读取射影旋转和只对四模式做一次过程实验，分别定义了不同的等价关系。

<a id="mirror-native-one-two-fixed-word-two-probes"></a>

**若同一隐藏门字能用两次，还能辨别它由几条指令组成吗？** `MODEL` 沿用[一次与两次随机抽门](#mirror-native-one-two-random-channel)的两种制备。每次试验先选字长并抽定一个完整门字，把它分别作用在两个独立制备的四维最大纠缠探针上。门码不交给接收者，接收者在末端可联合测量。单次试验内两探针共享这个已抽定的字。

`ARGUED` Choi 坐标为 $L\otimes R$。把两份左因子放在一起、两份右因子放在一起，两个假设的联合输出密度算子各为 $\Sigma_j\otimes\Sigma_j$。其中 $\Sigma_j$ 是单侧旋子射线 $q$ 在两次读取下的平均态 $\mathbb E[|q\otimes q\rangle\langle q\otimes q|]$。单步时射线均匀取自八个半整数方向。两步时，$64$ 个等可能的单侧有序乘积中，每个半整数射线出现四次，每个坐标射线出现八次。四元数乘法配合同时转动三个虚坐标即可核对这些数目。实部绝对值为 $1/2$ 的一半乘积均匀覆盖八个半整数射线，实部绝对值为一的八项落在实轴，其余二十四项均分到三个虚轴。

令 $D=(\sum_{i=0}^3|ii\rangle)/2$。对称子空间分为 $D$ 所在的一维、六个对称非对角方向、以及三个垂直于 $D$ 的对角方向。对半整数分布展开 $q\otimes q$，不同非平凡符号单项式相乘后平均为零。对坐标分布则只需平均四个 $|ii\rangle$ 的投影。由此得到各子空间上每个方向的本征值。

| 子空间 | 维数 | 单步 $\Sigma_1$ | 两步 $\Sigma_2$ |
| --- | ---: | ---: | ---: |
| $D$ 的张成空间 | $1$ | $1/4$ | $1/4$ |
| 对称非对角 | $6$ | $1/8$ | $1/16$ |
| 无迹对角 | $3$ | $0$ | $1/8$ |

两个假设在反对称部分的权重均为零。在 $\Sigma_1\otimes\Sigma_1$ 的支撑中，其每个权重都至少为 $\Sigma_2\otimes\Sigma_2$ 对应的权重。单侧两步留在单步支撑的概率为 $5/8$，故两份完整末态的迹距离为 $1-(5/8)^2=39/64$。只要左侧或右侧检出无迹对角分量，就判为两步，其余判为一步。在这两个给定探针、等先验条件下，最优单次辨认率为 $103/128$，约 $80.47\%$。若每个探针都重新抽完整门字，两份输入独立经历完全退极化，末态再次相同。

<a id="mirror-native-optimal-two-query-word-length"></a>

**能否给两个探针联合选择输入，提取隐藏字长留下的全部信息？** `MODEL` 仍用[同一抽样门字的两次调用](#mirror-native-one-two-fixed-word-two-probes)，两种字长等先验。四元数四模式复化后可表示为二阶复矩阵，作用为 $X\mapsto LXR^\dagger$。向量化后，左右作用分别为一个自旋 $1/2$ 酉矩阵及另一自旋矩阵的复共轭。记四个坐标四元数的射线集为 $C$，八个半整数射线集为 $T$。

`ARGUED` 在两次调用的左手自旋上选取对称三维子空间，使之与一个三维参考系最大纠缠，在右手自旋及其参考系上作同样制备。对单侧两个旋子，其相对旋子实部为 $t$ 时，对称平方表示的归一化迹为 $(4t^2-1)/3$。事实上，自旋矩阵的本征值为 $e^{\pm i\theta}$，$t=\cos\theta$，对称平方的本征值为 $e^{2i\theta},1,e^{-2i\theta}$。若一个旋子在 $C$、另一个在 $T$，相对旋子的实部绝对值为 $1/2$，故探针输出重叠恰好为零。两组输出的张成空间正交，可以分别在左右侧读出坐标类或半整数类。

单步一定给出 $(T,T)$。两步时每侧有 $1/2$ 的概率落在 $T$，两侧独立，故只有 $1/4$ 的试验也给出 $(T,T)$。出现 $(T,T)$ 判为一步，其余判为两步，等先验成功率为 $7/8$。这已达到[知道射影旋转记录时的界](#mirror-native-one-two-random-channel)。两种旋转分布的总变差为 $3/4$，给定旋转后任何普通通道调用的统计分布都只取决于该旋转。因此，即使再允许额外调用也无法超过 $(1+3/4)/2$。一次调用的最佳成功率是 $1/2$，两次调用配合三重态参考就能取得全部可辨认的字长信息。

<a id="mirror-native-three-uses-projective-rotation"></a>

**若要读出隐藏门字实施的整个射影旋转，最少需要几次调用？** `MODEL` 在[共用隐藏字的实验](#mirror-native-one-two-random-channel)中，现允许任意由 §38.18 指令生成的旋转。每次调用访问同一个普通四模酉通道。整体相位不可读，左右手各有十二个四元数射线可选，共给出 $144$ 个不同通道。

`ARGUED` 三次并行调用足够。取一手的三个自旋 $1/2$。前两个自旋的单态与第三个自旋的张成空间给出一个自旋 $1/2$ 表示，对相对旋子 $p$ 的归一化迹为 $t=\Re p$。对称三次方空间是四维，自旋本征值若为 $e^{\pm i\theta}$，此处四个本征值为 $e^{3i\theta},e^{i\theta},e^{-i\theta},e^{-3i\theta}$，归一化迹为 $2t^3-t$。在这两个互相正交的子空间分别制备最大纠缠探针，为它们配上正交参考标签，并以概率权重 $1/3,2/3$ 作纯态相干叠加。两个候选旋子产生的输出内积为

$$
 f(t)=\tfrac13 t+\tfrac23(2t^3-t)=\frac{t(4t^2-1)}{3}.
$$

两条不同的单侧 Hurwitz 射线，其相对旋子的实部只能取 $0,\pm1/2$，正好都是 $f$ 的零点。左右两手各用上述探针，两个候选双侧通道的输出内积便是两个单侧因子的乘积。因此 $144$ 种可能输出两两正交，一次联合测量即可精确区分。

两次调用达不到这个目标。单侧两次张量表示分成一维反对称和三维对称块。无论怎样选择未知旋子，整个矩阵都在维数至多为 $1^2+3^2=10$ 的线性空间中，双侧至多为 $100$。即使在两次调用之间加入已知操作或根据读数调整控制，也可以把记录连同辅助系统一起保留，写成已知等距映射。此时最终纯态是未知矩阵 $U\otimes U$ 的各个系数经过固定线性映射所得，故所有候选的输出张成空间仍至多为 $100$ 维，无法容纳 $144$ 个正交方向。于是读出完整射影旋转所需的最少调用数为三。

<a id="mirror-native-estimate-word-reuse"></a>

**装置偶尔重新抽门时，能把复用频率和字长混合分开量出吗？** `MODEL` 使用[两次调用的三重态探针](#mirror-native-optimal-two-query-word-length)。设一次试验以概率 $a$ 两次共用一个单步字，以概率 $b$ 共用一个两步字，以概率 $f=1-a-b$ 在两次调用之间独立重抽。在重抽分支，每次均按对应字长的均匀规则抽样。每个新字的每个指令独立均匀抽取左右旋子，两指令字中的指令也独立。给定分支，输入与抽样独立。

`ARGUED` 测量两个不相交事件。$E$ 表示左、右两手中至少一手的两次物理自旋进入反对称单态，$TT$ 表示两手都在半整数旋子的三重态 Choi 子空间中检出。复用字保持每手的三重态，故 $E$ 只来自重抽分支。该分支的两次通道均完全退极化，每侧两物理自旋与参考系的输出为 $I_{12}/12$，左右独立。因此每侧落在物理三重态的概率为 $3/4$，有 $\Pr(E)=7f/16$。

在三重态的实三维旋转基底中，四个坐标旋子的旋转矩阵为对角符号矩阵，张成三维对角空间。八个半整数旋子的旋转矩阵则沿两个互逆的三循环排列取非零值，每种排列的四组符号张成三维。归一化 Choi 向量因此占据六维非对角子空间。重抽时每侧点击这一子空间的概率为 $6/12$，在重抽和复用两步这两个分支中，$TT$ 概率均为 $1/4$。复用单步总给 $TT$。于是同一个测量设置给出

$$
 f=\frac{16}{7}\Pr(E),\qquad
 a=\frac{4\Pr(TT)-1}{3},\qquad b=1-a-f .
$$

这两项读数恢复三种机制的比例。重抽分支内的单步与两步字长在这里产生相同的输出，只有留到下一次调用的相关性才能保留这部分字长信息。

<a id="mirror-native-singlet-redraw-comparison"></a>

**两次抽门可以任意相关时，能以多大把握检出旋转已经改变？** `MODEL` 使用[复化四模式的左右手自旋](#mirror-native-optimal-two-query-word-length)，让两次普通通道调用分别取得 §38.18 生成的射影旋转 $g,h$。它们可以相关，且各自的分布可以有偏。将左手的两个调用槽制备在自旋单态上，右手也这样做。读出两对自旋是否都回到各自的单态。只要有一对离开，就报告旋转改变。

`ARGUED` 写 $t_L,t_R$ 为两手的相对四元数的实部，提升的选择可以改变符号。单态在共同的自旋旋转下不变，一侧的返回振幅因而等于相对自旋矩阵归一化迹 $t$。右侧的复共轭表示给出同一返回概率。给定抽到的门对，两侧独立，故报告改变的概率为 $1-t_L^2t_R^2$。相同射影旋转的误报率为零。两旋转若不同，则至少一侧的 $|t|$ 为 $0$ 或 $1/2$，所以报告改变的概率至少为 $3/4$。若观测到的总体报告概率为 $F$，两次实际射影旋转不相等的概率为 $p$，便有

$$
 F\le p\le\min(1,4F/3).
$$

达到这个最坏情形检出率只需各调用一次。任何要求零误报的普通通道实验，都须能处理第一槽是恒等门，而第二槽只在左手出现一个半整数旋转的情形。将辅助系统和中途操作纯化，第二槽前的左手约化态记为 $\rho$。两种输出纯化态的内积为 $\operatorname{tr}(\rho U)$，其中 $U=tI+i\,v\cdot\sigma$、$t=1/2$，故其模至少为 $1/2$。零误报的检测只能利用正交于恒等输出的分量，其检出率至多为 $3/4$。因此单态实验的最坏情形保证已经最优。$F=0$ 迫使两次实施的射影旋转几乎必然相同；多条指令历史可以产生同一旋转。

<a id="mirror-native-indistinguishable-redraw-populations"></a>

**若把每个槽能做的一次读出都用上，实际改变率的区间还能缩小多少？** 在[单态比较实验](#mirror-native-singlet-redraw-comparison)中，给定报告概率 $F$，令 $p$ 表示两槽的射影旋转不同的概率。`ARGUED` 对每个 $F\in[0,1]$，都有一组可实现的完整单次观测统计，使区间 $[F,\min(1,4F/3)]$ 内的每个 $p$ 都与它相容。

先固定第一槽为恒等旋转，第二槽的右手也固定为恒等。左手或者均匀抽四个坐标射线 $C=\{1,i,j,k\}$，或者均匀抽八个半整数射线 $T$。两种总体的单次左手通道都是 $\rho\mapsto I_2\operatorname{tr}(\rho)/2$。对 $C$ 这是四个 Pauli 共轭的平均，对 $T$ 则来自旋子系数的二阶矩 $I_4/4$。因此只要各槽每次试验各调用一次，任意输入、参考系统与读出都得到相同统计。坐标抽法有 $1/4$ 的概率两槽相等，半整数抽法下两槽总是不同，两者的单态报告概率都是 $3/4$。

要得到任意较低的 $F$，把这两个总体分别与同一对恒等门混合，两个原总体所占比例都取 $4F/3$。于是改变率分别为 $F$ 与 $4F/3$。若 $F>3/4$，改为与同一对必然报告改变的门混合，例如恒等与一个左手纯虚坐标旋转，让后者的混合比例为 $4F-3$。此时两种改变率为 $F$ 与 $1$。在任一情形下继续混合这两个观测相同的总体，即得中间的每个改变率。这个构造指出只靠单次调用所能保证的最坏精度。特定装置的额外校准可以另加约束。

<a id="mirror-native-unbiased-equal-rotation-rate"></a>

**能否不用预设抽门分布，直接估计两旋转相等的比例？** `MODEL` 每次试验抽一对可能相关的射影旋转 $g,h$，各自保持到该次试验结束。用[跨调用的单态比较](#mirror-native-singlet-redraw-comparison)独立制备两组探针。每组各调 $g,h$ 一次，并分别读取左、右两侧是否返回单态。于是给定门对时，每侧的两个返回位 $S_1,S_2$ 独立，成功概率同为 $z=t^2\in\{0,1/4,1\}$，两侧也条件独立。

`ARGUED` 只要分辨 $z=1$ 就能知道该侧的两旋子射线相等。在这三个容许值上，指示函数恰好等于 $(4z^2-z)/3$。于是每侧分别计分

$$
 W=\frac{4S_1S_2-(S_1+S_2)/2}{3}.
$$

返回次数为零、一、二时，分数依次为 $0,-1/6,1$。其条件均值恰为该侧相等的指示函数。将左右分数相乘，每次试验得到 $Y=W_LW_R$，其总体均值正好是射影旋转相等的概率。这个估计允许单次出现负分。在独立同分布的 $n$ 次试验中，$Y\in[-1/6,1]$，故 $n\ge49\log(2/\delta)/(72\epsilon^2)$ 足以使样本均值以至少 $1-\delta$ 的概率落在真值的 $\epsilon$ 范围内。

对经典选择调用顺序的普通通道协议，每次最多三次调用不足以普遍识别这一总体参数。固定右手为恒等。用 $C,T$ 表示[两类均匀抽样](#mirror-native-indistinguishable-redraw-populations)，同类标号下每槽独立抽一个左手旋子。总体一等概率选择 $(C,C)$ 或 $(T,T)$，总体二等概率选择 $(C,T)$ 或 $(T,C)$。两者的联合律之差为 $(C-T)\otimes(C-T)/2$。任何至多三次调用的经典分支，至少有一个槽至多使用一次。该槽的单次平均通道对 $C$ 与 $T$ 相同，故此分支的全部概率差为零。即使按过去的读数选槽，将所有分支按其未归一化的概率相加仍有相同统计。总体一的相等率为 $(1/4+1/8)/2=3/16$，总体二为零。四次调用已经足以无偏估计相等率，均匀的三调用预算却无法从任意多个独立试验中恢复它。

<a id="mirror-s-arc-reunion-spin-reference"></a>

**合束装置有未知的共同相位时，怎样检验一个整圈转动留下的旋子符号？** `MODEL` 在[等时重逢的双路干涉](#mirror-s-arc-reunion-spin-fringe)中，设两次制备间保持相同的复振幅因子 $A=\eta e^{i\varphi_0}$，$0<\eta\le1$。用同一相位基准扫描条纹，分别把自旋沿回路法线制备为正、负极化。测得的两个复条纹系数为 $C_+=A e^{-i\Delta/2}$ 与 $C_-=A e^{i\Delta/2}$。横向极化给出 $(C_++C_-)/2$。

`ARGUED` 比值 $C_-/C_+=e^{i\Delta}$ 消去共同因子，确定向量转角模 $2\pi$。变换 $(\Delta,A)\mapsto(\Delta+2\pi,-A)$ 保留上述所有读数，故即使三种制备都可用，仍有两个可能的旋子符号。加入一次对照，使两臂自旋演化相同，并实际保持同一装置因子 $A$；该次读数为 $C_0=A$。这时 $C_-/C_0=e^{i\Delta/2}$ 将转角确定到模 $4\pi$，可区分门字的 $+1$ 与 $-1$ 终点。

若每个极化读数的复平面绝对误差至多 $\epsilon<\eta$，从 $C_-/C_+$ 估出的转角在模 $2\pi$ 圆上的误差至多 $2\arcsin(\epsilon/\eta)$。因为从原点到半径 $\epsilon$、中心模长 $\eta$ 的误差圆画切线，其张角的一半正是 $\arcsin(\epsilon/\eta)$；两读数沿相反切线偏移时取等。若对照读数有独立误差 $\epsilon_0<\eta$，由 $C_-/C_0$ 恢复的转角在模 $4\pi$ 圆上的误差至多 $2[\arcsin(\epsilon/\eta)+\arcsin(\epsilon_0/\eta)]$。若此界小于 $\pi$，在两个相距 $2\pi$ 的候选提升中可保证选出正确的一个。两次扫描间的相位漂移须计入这些误差，或另行测定。

**各次扫描允许有不同相位漂移时，两个候选转角何时还能区分？** 在上述模型中，设共同对比因子的模长至少为 $\eta$。两次极化扫描各允许至多 $b$ 弧度的相位漂移和模长至多 $\epsilon$ 的复加性误差。对照扫描的对应界为 $b_0,\epsilon_0$。各次漂移可在界内分别变化。记
$$
r=\min\{\pi,\,2b+2\arcsin\min(1,\epsilon/\eta)\},\qquad
r_0=\min\{\pi,\,2b_0+2\arcsin\min(1,\epsilon_0/\eta)\}.
$$
`ARGUED` 令 $D\in[0,2\pi]$ 为两个候选转角在模 $4\pi$ 圆上的距离，$\delta=D/2$。同一判决对两种候选的所有允许参数均正确，当且仅当 $r<\delta<2\pi-r-r_0$。两种候选的读数能否相同，取决于它们的共同对比相位差能否落在三个闭圆弧的交集，极化弧的中心为 $\pm\delta$、半宽为 $r$，对照弧的中心为零、半宽为 $r_0$。在对照弧内，两极化距离中较大者的最小值为 $\min(\delta,2\pi-\delta-r_0)$，分别在零点或对照弧边界取到。特别地，两个候选只差旋子符号时，恰在 $r+r_0<\pi$ 时可以区分，等号处存在共报。[闭圆弧判据的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7341823643)

**若相位随扫描时刻线性漂移，对照应放在哪个位置？** 仍用两次极化和一次对照，但三次扫描等间隔，每次实验的共同相位增量呈线性，每个间隔的相位变化绝对值至多为 $B$。比较向量转动相同、旋子符号相反的两个候选。用上式的 $r,r_0$ 只计加性误差，即取 $b=b_0=0$，另记 $X=2B$ 与 $p=\pi-r_0$。当 $r$ 达到相应顺序的下列阈值时，两种候选可以共报。
$$
m_{\mathrm{middle}}=\min\{\max(\pi-X,0),p\},\qquad
m_{\mathrm{end}}=\max\{p-X,p/3\}.
$$
`ARGUED` 对照置于中间时，漂移之差 $x\in[-X,X]$ 把两个极化相位偏移移到相反方向，折合成间距参数 $\delta=\pi-|x|$（先将 $|x|$ 折到 $[0,\pi]$），故可用前述闭圆弧判据取最小值。对照放在一端时，两个极化相位差分别为 $\theta+x-\pi$ 与 $\theta+2x-\pi$。后者减去前者的两倍，模 $2\pi$ 等于 $\pi-\theta$。若这两个相位差都能落在半宽 $r$ 内，就需 $3r\ge p$，而第一项还要求 $r\ge p-X$。令 $\theta=r_0$、$x=\min(X,2p/3)$ 同时达到阈值。若对照精确且斜率无上界，居中的对照仍会共报，放在一端则可在 $\epsilon<\eta/2$ 时保证区分。[两种顺序的推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342335009)

**怎样消去共同线性漂移，读出完整的有符号转角？** 把对照置于时刻 $0$，两次极化置于 $1,2$，极化符号为 $s_1,s_2=\pm1$。对比因子与漂移斜率 $\beta$ 分别贡献到系数 $C_0=A$、$C_j=Ae^{i(j\beta+s_j\Delta/2)}$，其中 $j=1,2$。于是无误差读数满足
$$
\frac{C_0 C_2}{C_1^2}=e^{i(s_2-2s_1)\Delta/2}.
$$
`ARGUED` 取同一极化两次，可读出模 $4\pi$ 的有符号转角。取相反极化时，读数只确定模 $4\pi/3$ 的转角。若斜率任意，或其每间隔绝对值至多为 $B\ge\pi/2$，两个候选能保证区分恰在 $(s_2-2s_1)(\Delta'-\Delta)/2$ 到零的圆周距离大于 $r_0+3r$ 时。消去两候选的斜率之差后，该相位须等于对照残差加第二次极化残差、再减第一次极化残差的两倍（模 $2\pi$）。三个残差可分别在半宽 $r_0,r,r$ 内取值，故合成区间恰为 $[-r_0-3r,r_0+3r]$，等号处仍可共报。[相位消元与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342924283)

<a id="mirror-octant-native-endpoint-length"></a>

**八分体闭路的水平输运端点，需要几条原生门指令才能复现？** 从旋量 $1$ 出发，按给定方向绕[八分体三角形](#mirror-octahedral-phase-readout) $m$ 圈。记该方向的返回旋量为 $\exp(im\pi/4)$，反向则取共轭。比较整条指令对这个输入的有符号旋量输出。由 §38.18 的六十四门轨道，在基点 $i$ 上方可达的旋量恰为 $\{1,i,-1,-i\}$。因此 $m$ 为奇数时无法用任意原生门字精确得到目标。$m$ 模八为零时最少需要零条，为二或六时需要一条，为四时需要两条。一条指令从 $1$ 可达的 23 个有符号单位包含 $\pm i$ 且缺少 $-1$；用两条则可到达 $-1$。

`ARGUED` 即使整圈端点可以复现，单条边上的提升也受到距离限制。取正向短弧 $i\to j$，其从 $1$ 出发的水平终点为 $r=(1+k)/\sqrt2$。路径 $\exp(k\theta/2)$ 将 $i$ 共轭转到 $\cos\theta\,i+\sin\theta\,j$，且生成方向与霍普夫纤维垂直。对 24 个可达单位 $p$，其实四维内积为 $\langle p,r\rangle=(p_0+p_3)/\sqrt2\le1/\sqrt2$。坐标单位与半整数单位均满足此界，$p=(1+i+j+k)/2$ 取等且确实投影到 $j$。于是任何原生门字在这一个指定顶点处逼近规定水平旋量，最小球面角误差均为 $\pi/4$，最小弦距为 $\sqrt{2-\sqrt2}$。只记录基底方向 $j$ 时，这项误差完全消失。

## D.5.14 有符号旋量比较的原生参照 {#mirror-ou-native-signed-spinor-reference}

[有符号旋量比较的原生参照](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-native-signed-reference)

### D.5.14.1 带标签卦门的旋子读出 {#mirror-labeled-gate-spinor-readout}

[带标签卦门的旋子读出](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-labeled-gate-spinor)

## D.5.15 用三个标定标架恢复平方读数中的旋转 {#mirror-three-common-calibrations}

[用三个标定标架恢复平方读数中的旋转](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-three-frame-calibration)

### D.5.15.1 恒等旋转附近的误差放大 {#mirror-common-frames-near-identity}

[恒等旋转附近的误差放大](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-calibration-near-identity)

## D.5.16 用四项标量读数辨认门作用 {#mirror-four-projective-continuation-readings}

[用四项标量读数辨认门作用](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-four-scalar-gate)

[带时钟的矩形与观察者读数](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md)。
