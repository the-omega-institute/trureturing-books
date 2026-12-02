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

**两段正交弧与直达弧等时，在接缝读取一次路径标号，会改变末端概率吗？** `MODEL` 使用[三轴的对数弧钟](#mirror-native-three-axis-clock-semigroup)。等长的两段锐角短弧在中点正交，直达弧角满足 $\cos c=\cos^2a$，故 $T(c)=2T(a)$。现在另行制备三个正交模式作为坐标轴标号 $0,1,2$ 的相干载体。令 $S$ 将标号循环前移一位，$S^{-1}=S^2$。只给正反两个移位指派复振幅 $u,v$，则 $uS+vS^{-1}$ 的酉性要求 $u\bar v=0$ 且 $|u|^2+|v|^2=1$。这是因为其伴随乘积中 $I,S,S^2$ 线性无关。要让两个方向在这个三模式空间内相干分支，可以再给保持原标号的振幅。

`ARGUED` 等权模式上的正交投影为 $\Pi=(I+S+S^2)/3$。选定耦合频率 $\omega>0$，令传播算符为 $U(t)=I+(e^{-i\omega t}-1)\Pi$。选 $\cos a=e^{-\pi/(K\omega)}$，每段弧钟 $T(a)=-K\log\cos a=\pi/\omega$。每半程于是施以有理矩阵 $I-2\Pi$，整程为恒等。以模式 $0$ 入射，中点到三个模式的振幅为 $1/3,-2/3,-2/3$。若中点保持相干，回到 $0$ 的三条路线振幅相加为 $1$。若在中点理想测量标号并舍弃读数，第二段的条件返回率与第一段的相应到达率相同，最终返回率为

$$
\left(\frac19\right)^2+2\left(\frac49\right)^2=\frac{11}{27}.
$$

若中点操作为 $\rho\mapsto\lambda\rho+(1-\lambda)\operatorname{diag}\rho$，$0\le\lambda\le1$，返回率为 $(11+16\lambda)/27$。外部钟时、两段传播与初末探针均固定。这个有限路径振幅和采用指定的三模式耦合与中点操作，原生门给出其中的循环标号。

<a id="mirror-native-three-mode-prime-visibility"></a>

**素数回声能区分谱相位平均和中点记录吗？** `MODEL` 采用上面的等时三模耦合器，三条路径对返回振幅的权重为 $w=(1,4,4)/9$。在中点给模式 $j$ 施加相位 $e^{id_j\Gamma_j}$，带符号纵坐标取自居中、宽度为一的泊松零点谱。记 $M(s)=\mathbb E\cos(s\Gamma)=Y(s)/Z$。每轮随机选定共享分组，同组使用一次抽取，各组独立抽取。记模式 $i,j$ 同组的概率为 $c_{ij}$。另以概率 $1-\lambda$ 独立测量中点模式标签并丢弃结果。取 $(d_0,d_1,d_2)=(0,s,-s)$，固定几何钟时，扫描相位增益。中点操作将第 $i,j$ 个非对角元乘以 $\lambda\mathbb E e^{i(d_i\Gamma_i-d_j\Gamma_j)}$，因此返回概率为
$$
 P(s)=\frac{11}{27}+\frac{\lambda}{81}
 \left(16M(s)+32\bigl(c_{12}M(2s)+(1-c_{12})M(s)^2\bigr)\right).
$$
零延迟值 $P(0)=(11+16\lambda)/27$ 标定剩余可见度。若仪器保留每轮实际抽取的纵坐标，在第二段前施加相应逆相位，则所有延迟都恢复这个返回概率。中点标签若被完整测量并丢弃，即使逆转相位，返回概率仍为 $11/27$。[等时耦合器与中点测量](#mirror-native-three-axis-coherent-cut)

`ARGUED` 在 $s_*=\log(2)/2$ 处，仅共享对所对应的项到达首个素数。斜率右限减左限为 $(64/81)\lambda c_{12}J$，其中 $J=\log(2)/(\sqrt2 Z)$。一般地，给模式 $i,j$ 施加相反延迟，剩余模式的延迟置零，斜率跳跃为 $4\lambda w_iw_j c_{ij}J$。当 $\lambda>0$ 时，轮换三次即可恢复三个两两共享率。共享率描述的是抽取机制，独立抽取时恰好抽中同一纵坐标也已计入独立项。[配对零点显式公式与斜率跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`CERT` 对模式 $1,2$，取 $d=10^{-3}$，用 $(P(s_*+d)-2P(s_*)+P(s_*-d))/d$ 估计跳跃。只要每个概率的绝对误差至多为 $10^{-4}$，跳幅误差就小于 $0.93$。由 $0.04586<Z<0.04614$ 及显式公式，在 $[0.28,0.73]$ 避开素数回声的位置，有 $|M''|\le(Z+2\cosh(0.365)+(1-e^{-0.56})^{-1})/Z<110$。在 $s_*$ 两旁 $0.01$ 之内取半宽 $0.05$ 的对称割线，由 $|M|\le1$ 得 $|M'|\le20+110(0.05)/2<23$。代入返回概率公式，这个邻域中跳点两侧的 $|P''|<527$。三点跳幅估计的总误差至多为 $527d+4\times10^{-4}/d$。当 $\lambda=1$ 时，$c_{12}=0$ 的跳幅为零，$c_{12}=1$ 的跳幅大于 $8$，阈值 $4$ 可区分这两种制备。[完整零谱的归一化界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-fractions-rational-certificate)

对一个三模输入只施加一次这样的对角相位通道，即使遍历全部延迟和末端测量，结果也只依赖两两共享率。当 $\lambda=0$ 时，每种分组混合对应的平均通道都会完全消去模式间的相干性。单凭该通道，三者全共享比例 $q$ 的可行区间是 $[0,1]$。可见度为正时，通道能确定三个两两共享率。固定一组可行的两两共享率后，$q$ 的精确可行区间为
$$
\max\!\left(0,\frac{c_{01}+c_{02}+c_{12}-1}{2}\right)\le q\le\min_{i<j}c_{ij}.
$$
因为仅一对共享的三个比例为 $c_{ij}-q$，全独立比例为 $1-\sum_{i<j}c_{ij}+2q$。例如，$1/4$ 全共享、$3/4$ 全独立，与三种仅一对共享各占 $1/4$、全独立占 $1/4$，会产生完全相同的通道。这个歧义针对一次相位通道读出。[三台探测器的实验](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions)还测量三台联合点击的概率。

<a id="mirror-native-three-mode-joint-phase"></a>

**同一轮内的两枚探针能确定剩余的三者全共享比例吗？** `MODEL` 将两枚可区分的三模探针制备在 $(|0,1\rangle+|2,2\rangle)/\sqrt2$。对两探针分别施加同一个对角相位变换，模式 $j$ 的相位为 $s\Gamma_j$，在同一轮内两者使用**同一组实际抽取的纵坐标** $(\Gamma_0,\Gamma_1,\Gamma_2)$。联合投影回制备的叠加态，成功概率为 $(1+C)/2$，其中 $C=\mathbb E\cos(s(\Gamma_0+\Gamma_1-2\Gamma_2))$。这里需要相干制备和联合测量。若两条历史的相干项具有固定的已知可见度 $v>0$，则实测对比为 $vC$，零延迟可标定 $v$。

`ARGUED` 记 $a=M(s)$、$b=M(2s)$。五种分组按全共享、仅 $01$ 共享、仅 $02$ 共享、仅 $12$ 共享、全独立排列，各自的对比为 $1,b^2,a^2,a^2,a^2b$。代入[两两共享率](#mirror-native-three-mode-prime-visibility)得
$$
 C=a^2b+c_{01}(b^2-a^2b)+(c_{02}+c_{12})(a^2-a^2b)+qA,\qquad
 A=(1-b)(1+b-2a^2).
$$
由于 $1+b=2\mathbb E\cos^2(s\Gamma)$，该系数等于 $2(1-b)\operatorname{Var}(\cos(s\Gamma))$，由此可以直接判定本探针是否退化。如果为第二枚探针独立重抽整组三个纵坐标，得到的是两份单次通道的乘积，单次读出的歧义依然存在。

`CERT` 在 $s=1/20$ 处，[完整零谱插值](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-fractions-rational-certificate)给出 $0.0892<a<0.1021$、$-0.1566<b<-0.1440$。取 $h=1/10$，在 $h/2,h$ 两处代入已有的 $1-M$ 界，并使用相同的 $Z$ 和 $Y(h)$ 标定区间。由端点代入得 $0.94<A<0.98$。两两共享率和谱标定精确时，若 $C$ 的绝对误差至多为 $\eta$，则 $q$ 的误差至多为 $\eta/0.94$。对于 $c_{01}=c_{02}=c_{12}=1/4$、$q$ 各为 $1/4$ 与 $0$ 的两种制备，联合投影概率相差 $vA/8>0.1175v$。将这一组联合读数与三个两两共享率结合，即可确定全部五种分组的比例。

<a id="mirror-native-three-mode-partition-visibility"></a>

**若每种分组的可见度都未知，要用几枚探针才能确定共享比例？** `MODEL` 每轮以概率 $p_\pi$ 选择分组 $\pi$，按上述方式抽取三个带符号的纵坐标。同轮所有探针使用这一组纵坐标。给定 $\pi$，每枚探针以概率 $v_\pi$ 保留相干性，否则其模式完全退相干。给定分组后，各探针的退相干事件相互独立，也独立于纵坐标。每种分组的可见度对所有模式对和延迟都相同，包括零延迟。若两条模式历史恰在 $r$ 枚探针上不同，则它们的非对角元乘以各分组相位因子的加权和，权重为 $p_\pi v_\pi^r$。因为每一处标签不同都需要该探针的非对角元得以保留。

`CERT` 即使所有可见度都严格为正，也有两种制备使**至多两枚并行探针的全部实验**得到相同结果。按全共享、仅 $01$ 共享、仅 $02$ 共享、仅 $12$ 共享、全独立排序，分别取 $m=(4,2,2,2,5)$ 和 $m=(2,4,4,4,1)$，并令
$$
p_\pi=m_\pi^2/53,\qquad v_\pi=1/m_\pi.
$$
在 $r=1$ 时，两种制备的总权重均为 $15/53$，共享任一指定模式对的分组权重和均为 $6/53$。这两个数确定任意延迟下仅一个标签不同的相干项。在 $r=2$ 时，两种制备的每个分组权重均为 $1/53$。对角元也相同，所以任意并行输入态和末端测量都无法区分两者。取三探针叠加态 $(|0,0,0\rangle+|1,1,1\rangle)/\sqrt2$，将延迟全设为零，再投影回制备态。对比为 $\sum_\pi p_\pi v_\pi^3$，两种制备的投影概率恰好相差 $3/1060$。

`ARGUED` 在可见度均为正的一般情形下，三枚并行探针也足够。对 $r=2,3$ 各做五种设置，分别重建五个权重 $x_\pi=p_\pi v_\pi^r$。每次使用在**全部** $r$ 枚探针上标签都不同的两条历史的等幅叠加。需要将较短的相位实验扩展到 $r$ 枚时，在每枚新增探针上为两条历史分配相异标签，延迟置零。这些探针仍经历退相干。所有延迟均为零时，由对比 $2P-1$ 读出总量 $X=\sum x_\pi$。依次选三个模式对，在第一枚探针的两个标签上施加相反延迟 $s,-s$，其余探针的延迟为零。记 $a=M(s)$、$b=M(2s)$、$B_{ij}=\sum_{\pi:i\sim_\pi j}x_\pi$，则对比为 $a^2X+(b-a^2)B_{ij}$。最后对两枚探针使用[两历史的联合设置](#mirror-native-three-mode-joint-phase)，其余探针延迟为零，得到对比
$$
 a^2bX+B_{01}(b^2-a^2b)+(B_{02}+B_{12})(a^2-a^2b)
       +(1-b)(1+b-2a^2)x_{\rm all}.
$$
在 $s=1/20$，完整零谱的界给出 $|b-a^2|>0.15$ 和 $(1-b)(1+b-2a^2)>0.94$。三组两两共享权重与 $x_{\rm all}$ 通过减法确定五个权重。将两次重建的结果记为 $y_\pi=p_\pi v_\pi^2$ 和 $z_\pi=p_\pi v_\pi^3$。当 $y_\pi>0$ 时，得到 $v_\pi=z_\pi/y_\pi$、$p_\pi=y_\pi^3/z_\pi^2$。若所有可见度均为正，这十种设置可确定全部分组概率及每个正概率分组的可见度。此时 $y_\pi=0$ 意味着该分组的概率为零，其可见度可以取任意正值。若允许零可见度，剩余质量 $1-\sum_{y_\pi>0}p_\pi$ 可以任意分配给 $y_\pi=0$ 的分组，其中分到正质量的分组必有零可见度。

<a id="mirror-native-three-mode-dictionary-tags"></a>

**若不同抽取可以相关，观测到相同纵坐标就能确认它们共用一次抽取吗？** `MODEL` 取一个有限的带符号零点纵坐标表，三个模式的边缘分布均为 $\mu(g)>0$，并设完整的三元联合分布 $P$ 已知。比例为 $q$ 的试验把从 $\mu$ 抽取的一项同时赋给三个模式。其余试验分别为三个模式赋值，允许使用具有这些边缘分布的任意联合分布。此时精确可行区间是
$$
 0\le q\le\min_g P(g,g,g)/\mu(g).
$$
从每个对角原子减去 $q\mu(g)$ 后须有非负剩余测度。反之，若 $q<1$，将剩余测度除以 $1-q$，即得所需的联合分布。若 $q=1$，则全部质量必落在对角线上并服从 $\mu$。例如，将带符号的泊松零点谱限制到首对 $\pm\gamma_1$。三次独立公平符号抽取，与在 $1/4$ 的试验中共享同一公平符号、其余试验均匀取六种非恒定符号三元组，有相同的三元分布。可行区间为 $[0,1/4]$。凡使用这一组三元值且只响应其数值的相位探针，无论有多少枚，其统计量在这两种制备中均相同。

`ARGUED` 即使不同组所赋的纵坐标彼此相关，仍可在制备源标定全部五种共享比例。对每次实际抽取独立生成一个已知偏置 $p$ 的伯努利标签，它与纵坐标及共享分组均独立。凡使用同一次抽取的模式都复制该标签。每轮标定都读出三个源端标签 $T_i$，保留全部试验。记 $X_i=T_i-p$。设模式 $i,j$ 同组的概率为 $c_{ij}$，三者全共享的概率为 $q$，则
$$
 \mathbb E(X_iX_j)=p(1-p)c_{ij},\qquad
 \mathbb E(X_0X_1X_2)=p(1-p)(1-2p)q.
$$
当仅一对共享或全部分开时，三重积中总有一个独立且均值为零的单项。三者全共享时，得到伯努利变量的三阶中心矩。对每次抽取取两个新公平比特的逻辑与即可实现 $p=1/4$，两个系数为 $3/16$ 和 $3/32$。三个仅一对共享的比例为 $c_{ij}-q$，全部分开的比例为 $1-\sum_{i<j}c_{ij}+2q$。这种标定须在源端取得抽取与模式之间的分配信息，相干路径中不必测量实际占据的模式。

对于公平标签，令 $S_i=2T_i-1$。三个符号同时翻转保持其联合律，得到
$$
 \Pr(S=s)=\frac18\left(1+\sum_{i<j}c_{ij}s_i s_j\right),\qquad s_i\in\{-1,1\}.
$$
故两两共享率相同的制备用公平标签产生完全相同的三标签记录。引入偏置即可得到所缺的三阶矩。[固定两两共享率时的单次读出歧义](#mirror-native-three-mode-prime-visibility)

<a id="mirror-native-paired-heights-at-log-four"></a>

**在素数幂延迟上，至少保留几对零点才能辨认共享分组？** `MODEL` 采用[同轮探针](#mirror-native-three-mode-joint-phase)，取单位可见度，分组之间独立抽取。把宽度为一的带符号泊松谱限制到前 $H$ 个正纵坐标及其共轭并重新归一化，按重数计。令 $H=\infty$ 表示完整零谱。记 $a=M_H(s)$、$b=M_H(2s)$、$U=\cos(s\Gamma)$。给待测的一对模式施加**相同**的延迟 $s$。在这两条历史之间，共享同次抽取的相位相消，因此对比为 $a^2+(1-a^2)c_{ij}$。固定两两共享率时，两探针设置中全共享比例的系数为 $A_H$。有
$$
 B_H=1-a^2=S_H+V_H,\qquad A_H=(1-b)(1+b-2a^2)=4S_HV_H,\qquad
 S_H=\mathbb E(1-U^2),\quad V_H=\operatorname{Var}(U).
$$
若 $H=1$，纵坐标的符号公平，而 $U$ 为常数。即使读取全部三个带符号纵坐标，也只会得到由三个两两共享率决定的[公平标签分布](#mirror-native-three-mode-dictionary-tags)。用同一组数值再增加探针仍然保有歧义。

`CERT` 对**每个** $2\le H\le\infty$ 和 $|s-\log4|\le0.001$，都有 $B_H>0.90$、$A_H>0.80$。因此在同一实际延迟下，先前两种具有 $c_{ij}=1/4$、全共享比例各为 $1/4,0$ 的制备，其联合投影概率之差为 $A_H/8>0.10$。这里允许共同的延迟标定误差。如果两种制备具有各自独立的延迟误差，则须另外比较。

复算时将规定的延迟区间等分成八段。取前 $256$ 个正纵坐标 $\gamma_j$，给每个表值加上半宽 $3\times10^{-9}$ 的误差。令 $w_j=2/(1+\gamma_j^2)$、$u_j=\cos(s\gamma_j)$，依次累加 $Z_n=\sum w_j$、$F_n=\sum w_ju_j$、$G_n=\sum w_ju_j^2$。将区间向外舍入，代入 $a=F_n/Z_n$、$S_n=1-G_n/Z_n$、$V_n=G_n/Z_n-a^2$，得到对 $2\le n\le256$ 均有 $B_n>0.9057$、$A_n>0.8024$。任何更高截断赋予这 $256$ 对零点的质量比例至少为 $r=Z_{256}/0.04614$。由非负性和全方差公式，$S_H\ge rS_{256}$、$V_H\ge rV_{256}$。在八段延迟区间上均有 $rB_{256}>0.9209$、$r^2A_{256}>0.8286$。[零点表与精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [完整零谱质量界](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

`ARGUED / CERT` 在 $s_0=\log4$ 处，完整谱曲线还具有斜率跳跃。令 $a=M_\infty(s_0)$、$b=M_\infty(2s_0)$、$Z=Z_\infty$、$J=\log2/(2Z)$。素数幂 $4,16$ 分别使 $M_\infty(s)$ 与 $M_\infty(2s)$ 关于 $s$ 的斜率右限减左限恰好同为 $J$。这里倍增的自变量贡献了因子二。因此
$$
 [B'_\infty]=-2aJ\in(0.60,0.79),\qquad
 [A'_\infty]=J\bigl(-4a(1-b)+2(a^2-b)\bigr)\in(1.03,1.62).
$$
取前 $10142$ 对零点，求其权重分别乘两个余弦的和，给每个分子加上 $\pm(0.04614-Z_{10142})$ 的尾项区间，再除以 $Z\in[Z_{10142},0.04614]$，即可得到 $-0.05208<a<-0.04003$、$-0.000038<b<0.01177$。有限高度的余弦和均为解析函数。若遗漏的质量比例为 $t$，由条件分布有 $\sup_s|M_H(s)-M_\infty(s)|\le2t$，由以上多项式有 $\sup_s|A_H(s)-A_\infty(s)|\le24t$。因此在任何给定的正幅值容差下，足够高的有限截断都能拟合全谱曲线，尽管有限截断的精确斜率跳跃为零。[配对零点显式公式在素数幂处的跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="mirror-native-prime-four-independent-drift"></a>

**两间实验室各自选择截断高度，还能用同一个概率阈值吗？** `CERT` 仍使用单位可见度的两探针联合投影，允许两间实验室各自选择至少含两对零点的前缀，也允许实际延迟独立落在 $|s-\log4|\le0.001$ 内。三项两两共享率都等于 $1/4$。三者全共享比例为 $1/4$ 时，联合投影概率为 $P_+=(1+(1+3a^2b)/4)/2$。三者全共享比例为零时，概率为 $P_0=(1+(b^2+2a^2+a^2b)/4)/2$。这里的 $a=M_H(s)$ 和 $b=M_H(2s)$ 均取实施该次测量的实验室的谱与延迟。在所有允许的截断与延迟上，
$$
 P_+>0.62400,\qquad P_0<0.52414.
$$
因此，即使两间实验室都不报告自己的截断高度和延迟偏差，只要概率读数的绝对误差至多为 $0.0498$，单阈值 $0.574$ 即可区分两种制备。

使用[八段延迟区间与前 256 对零点](#mirror-native-paired-heights-at-log-four)。对每个含 $2\le n\le256$ 对的前缀，分别用 $\cos(s\gamma_j)$、$\cos(2s\gamma_j)$ 直接累加两个余弦分子。除以 $Z_n$ 后将所得区间代入两个概率多项式，独立取 $P_+$ 的最小下端点与 $P_0$ 的最大上端点。对于更高的截断，各分子均加上 $\pm(0.04614-Z_{256})$ 的区间，分母则取自 $[Z_{256},0.04614]$。这包括完整零谱，也允许尾部各相位任意取值。向外舍入前得到的全局下界大于 $0.6240019$，全局上界小于 $0.5241364$。此误差预算针对总体概率的估计，可同时计入有限样本与仪器误差。

<a id="mirror-native-tetra-record-phase-threshold"></a>

**同等比例削弱所有路径间的相干性，要削弱多少才能把四面体记录解释为标量相位噪声？** `MODEL` 四条等时路径分别在同一二能级环境留下 $e_1=(1,0)$ 以及 $e_{2+k}=(1/\sqrt3,\sqrt{2/3}\,e^{2\pi ik/3})$，$k=0,1,2$。记 $G_{ij}=e_i^*e_j$。把这次制备与完全去相干的记录混合，得到 $C(p)=pG+(1-p)I$，其中 $0\le p\le1$。实验用同一相位参考测量成对复内积，并假定对角已归一。四面体记录在相位阻尼中的几何见 [Kayser、Luoma 与 Strunz](https://doi.org/10.1103/PhysRevA.92.052117)。

`ARGUED` 逐项计算得 $\sum_j e_je_j^*=2I_2$，故 $G^2=2G$，且 $i\ne j$ 时 $|G_{ij}|=1/\sqrt3$。取投影 $P=G/2$，以 $F(C)=\operatorname{tr}(PC)/4$ 作为读数，则 $F(C(p))=(1+p)/2$。遍历单位模长的标量相位向量 $z$，对二能级单位向量 $\psi$ 先对齐四项的相位，可得

$$
\max_{|z_j|=1}F(zz^*)=\frac18\left(\max_{\|\psi\|=1}\sum_j|e_j^*\psi|\right)^2
=\frac{2+\sqrt3}{4}.
$$

为验证第二个等号，设 $x_j=|e_j^*\psi|^2$。四个布洛赫单位向量 $n_j$ 是正四面体顶点，满足 $\sum n_j=0,\ \sum n_j n_j^\top=4I_3/3$。以 $\psi$ 的布洛赫单位向量 $u$ 写 $x_j=(1+n_j\cdot u)/2$，得到 $\sum x_j=2,\ \sum x_j^2=4/3$。若一项为 $0$ 或 $1$，其余三项由这两式强制相等。在 $0<x_j<1$ 的约束极值上，$1/(2\sqrt{x_j})$ 是 $x_j$ 的仿射函数；严格凸性使四项至多取两个不同值。若一值只有一项，两约束会使单项达到边界。余下内点只须比较两两相等的情形，两个取值为 $(1\pm1/\sqrt3)/2$。这时 $\bigl(\sum\sqrt{x_j}\bigr)^2=4+4\sqrt{2/3}$；两种边界的平方分别为 $6$ 和 $4+2\sqrt3$。最大值在 $\psi=e_1$ 达到。

反过来，令 $A=\sqrt3G+(1-\sqrt3)I$。四列的每一项模长都为一。等概率使用这四个相位向量给出 $AA^*/4=C(\sqrt3/2)$。独立公平符号的相关矩阵为 $I$，与它继续混合就覆盖全部 $0\le p\le\sqrt3/2$。故在这族制备中，允许任意相关的随机标量相位恰好能解释 $p\le\sqrt3/2$。若实验给每个非对角复内积的误差模界 $\epsilon$，十二项对 $F$ 的总误差至多为 $\sqrt3\,\epsilon/2$。实测读数减去这一项后仍超过 $(2+\sqrt3)/4$，即可排除整类相位噪声。

<a id="mirror-native-three-record-phase-mixtures"></a>

**即使读到了三条路径的全部记录内积，仅凭一次接缝前后的路径测量，能断定是哪种机制产生了它们吗？** `MODEL` 在[等时三模式接缝](#mirror-native-three-axis-coherent-cut)处，标号 $j$ 保持不变，同时环境进入单位态 $e_j$。实验可任意制备和测量路径，环境在这次使用后被舍弃。若 $G_{jk}=\langle e_j,e_k\rangle$ 对第二变量线性，路径输入矩阵的 $jk$ 元就乘以 $G_{kj}$。对于一组随机的单位复数 $z_j$，逐路施加相位 $z_j$，再对随机选择取平均，也得到这种形式，其中 $G_{jk}=\mathbb E(\bar z_j z_k)$。

`ARGUED` 对三个标号，每一个正半定、对角为一的复相关矩阵都有单位相位的概率混合分解。取书中给出的分解后，随机相位通道在每个矩阵单位 $|j\rangle\langle k|$ 上和环境模型给出相同的系数 $G_{kj}$。这组矩阵单位是整个算子空间的一组基，两种演化因此在任意路径输入上相等。张量恒等通道后仍相等，故带辅助量子系统的实验也有同样的统计。[三阶相位分解](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-omega-phase-correlation)

因此即使探针带辅助量子系统，任意只经过一次接缝的路径实验也能由相应的随机相位模型重现。给定具体的相位噪声分布时，观测到的内积仍可能排除该分布。重复使用同一环境时，跨次相关需要另行测量。[复相关矩阵的极点，Li 与 Tam](https://doi.org/10.1137/S0895479892240683) · [低维退相干通道，Buscemi 等](https://doi.org/10.1103/PhysRevLett.95.090501)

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

**增加第四条相干参考路径，能否用一个有误差容限的量排除所有随机标量相位模型？** `MODEL` 在接缝处制备四个可匹配时序的模式。以共同相位参考测量两两条纹，读取四个单位环境记录的复内积。对第二变量线性的内积记为 $G_{jk}$。第四模式和相位校准是附加的仪器条件。将这组可测内积组合成

$$
W=\left\|e_3-\frac{e_1+e_2}{\sqrt2}\right\|^2+
  \left\|e_4-\frac{e_1+i e_2}{\sqrt2}\right\|^2 .
$$

取 $e_1,e_2$ 为同一二能级环境中的正交单位向量，按式中两种叠加制备 $e_3,e_4$，便有 $W=0$。这是四条路径与二维记录系统的指定耦合。[低维退相干的四态算例，Buscemi 等](https://doi.org/10.1103/PhysRevLett.95.090501)

`ARGUED` 这里 $W$ 等于前文四路线性读数的一半，所以任何相关的随机标量相位混合均有 $W\ge 3-2\sqrt2$，且存在取等的制备。若对角已归一，每个复内积的误差模至多为 $\epsilon$，则展开第一个平方可见 $G_{12},G_{31},G_{32}$ 的实部误差分别最多贡献 $\epsilon,\sqrt2\epsilon,\sqrt2\epsilon$。第二个平方使用 $G_{12}$ 的另一正交分量。合并两项后，该内积的误差系数模为 $\sqrt2$，其余四个内积的误差系数模也各为 $\sqrt2$。因此实测 $\widehat W+5\sqrt2\,\epsilon<3-2\sqrt2$ 时，全部随机标量相位混合都与读数不符。其他类型的噪声需要独立控制。[四路相位界的推导](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-four-path-psd-obstruction)

<a id="mirror-native-three-axis-record-tomography"></a>

**中点返回率为 $11/27$，能据此判定观察者保存了路径标号吗？** `MODEL` 在[等时三模式接缝](#mirror-native-three-axis-coherent-cut)处，让标号 $j$ 留下单位环境记录 $e_j$，装置保持该模式。返回同一端口的三条路径具有正振幅 $w=(1,4,4)/9$。取内积对第二个变量线性，记 $G_{jk}=\langle e_j,e_k\rangle$。正交记录给出返回率 $11/27$。另一种制备取 $e_0=e_1=e$、$e_2=e^{i\phi}e$，$\cos\phi=-1/5$。其返回率也是 $|5+4e^{i\phi}|^2/81=11/27$。后一制备的三种环境态共用一条射线，校正第三路相位便可恢复满幅返回。

`ARGUED` 增加三块标定的相位片，给三个标号分别加相位 $0,t,3t$，逐次制备同一组记录。令 $m=(0,1,3)$，返回率成为

$$
P(t)=\left\|\sum_{j=0}^2 w_j e^{im_jt}e_j\right\|^2
=\frac{11}{27}+2\operatorname{Re}\sum_{j<k}w_jw_kG_{jk}e^{i(m_k-m_j)t}.
$$

三个正差频是 $1,2,3$，各只出现一次。记 $t_r=2\pi r/7$。在 $r=1,\ldots,6$ 六处测量，由 $P(0)=7(11/27)-\sum_{r=1}^6P(t_r)$ 补齐零点。对七个值作离散傅里叶平均，在频率 $m_k-m_j$ 处再除以 $w_jw_k$，便得到复数 $G_{jk}$。若六个实测概率的绝对误差各至多 $\eta$，代入补齐式后各误差系数为 $(e^{-i(m_k-m_j)t_r}-1)/(7w_jw_k)$，故每一项复内积的误差至多 $12\eta/(7w_jw_k)$。

六是这个测量类中辨识任意三记录矩阵的最少预设标量读数。三个复内积有六个实坐标，单位矩阵附近所有充分小的厄米零对角扰动仍为正定相关矩阵。各设置的返回率是这六个坐标的仿射函数，少于六行时沿其公共核作小扰动，便有不同记录矩阵给出相同的全部读数。

<a id="mirror-tetra-three-phase-threshold"></a>

**如果开关只能选三个等分相位，四条路径在什么可见度下仍能复现四面体记录？** `MODEL` 在[四面体记录的坐标系](#mirror-native-tetra-record-phase-threshold)中，将每条路径的标量相位限制为 $1,\omega,\omega^2$，其中 $\omega=e^{2\pi i/3}$。三相开关是此实验外加的标定。令 $C_{jk}=\mathbb E(\bar z_jz_k)$，去掉共同相位后设 $z_1=1$。目标 $C(p)=(1-p)I+pG$ 要求第一行三个非对角元都等于 $t=p/\sqrt3$，而有向循环 $23,34,42$ 的三个相关都等于 $it$。定义每轮的两个平均值

$$
X=(z_2+z_3+z_4)/3,\qquad D=(\bar z_2z_3+\bar z_3z_4+\bar z_4z_2)/3.
$$

`ARGUED` 每种三相制备都满足 $L=2\operatorname{Re}X+\operatorname{Im}D/\sqrt3-\operatorname{Re}D\le1$。后三条路径相位全相等时，$D=1$ 且 $\operatorname{Re}X\le1$。恰有两个相等时，$D=0$ 且 $\operatorname{Re}X\le1/2$。三者全异时，$X=0$ 且 $D=\omega$ 或 $\omega^2$。逐种代入便得上界。取期望后在目标矩阵上得到 $(2+1/\sqrt3)t\le1$，即 $p\le p_3=3/(1+2\sqrt3)$。

这个界可以达到。设 $b=1/(1+2\sqrt3)$。以概率 $b$ 取 $(z_2,z_3,z_4)=(1,1,1)$；以概率 $1-3b$ 等权取 $(1,1,\omega)$ 及其共轭的全部循环移位；以概率 $2b$ 等权取 $(1,\omega,\omega^2)$ 的三个循环移位。循环对称性使每个首行相关等于 $\mathbb E X=(1-b)/2$，每个有向边相关等于 $\mathbb E D=b+2b\omega=i\sqrt3 b$。因 $(1-b)/2=\sqrt3 b$，得到完整的目标矩阵。与独立均匀三相产生的 $I$ 再混合便可取遍 $[0,p_3]$。数值上 $p_3\simeq0.67203$。若六项复相关的误差模各至多为 $\epsilon$，则 $\mathbb E L$ 的误差至多为 $(2+2/\sqrt3)\epsilon$；实测值减去该界仍大于一即可排除此三相制备。

<a id="mirror-tetra-single-use-distance"></a>

**只让四条路径经过一次接缝，能以多大把握认出四面体记录？** `MODEL` 对[四面体记录制备](#mirror-native-tetra-record-phase-threshold)，记 $C(p)=(1-p)I+pG$、$P=G/2$ 和 $p_*=\sqrt3/2$。固定各臂的复相位约定，使路径矩阵单位 $|j\rangle\langle k|$ 乘以 $C_{jk}$。若接线读出共轭矩阵，则测量投影也取共轭。两种待辨情形等先验。其一为给定 $p$ 的制备，另一种容许任一相关的随机标量相位混合，探针与装置最初独立。

`ARGUED` 输入四臂等幅同相纯态，末端测量 $\{P,I-P\}$。目标制备在第一个端口的概率为 $(1+p)/2$，标量相位的概率至多为 $(1+p_*)/2$。当 $p>p_*$ 时，此实验给出的最坏情形成功率为 $1/2+(p-p_*)/4$。这个概率即使可带辅助系统也已经最优。取能以标量相位制备的边界 $C(p_*)$ 作为对手。任一纯联合输入可写成 $\sum_j\sqrt{d_j}|j\rangle|u_j\rangle$，其中 $\sum d_j=1$，非零分量对应的 $u_j$ 已归一。因 $|j\rangle|u_j\rangle$ 彼此正交，两个输出的差在其支撑空间中为 $(p-p_*)D^{1/2}(G-I)D^{1/2}$，$D=\operatorname{diag}(d_j)$。由 $G^2=2G$，$G-I$ 为酉矩阵。希尔伯特–施密特不等式给出

$$
\|D^{1/2}(G-I)D^{1/2}\|_1\le \|D^{1/2}\|_2\,\|(G-I)D^{1/2}\|_2=1 .
$$

凸性将上界推广到混合输入。等先验二元态判别的成功率是 $1/2$ 加上输出差迹范数的四分之一，故任何单次实验的最坏情形成功率都无法超过上述端口实验。当 $p\le p_*$ 时，标量相位模型可重现整个通道，最坏情形成功率为 $1/2$。例如 $p=1$ 时最优也只有约 $53.35\%$。这个值刻画单轮判别；通过许多次制备估计端口概率是另一项统计量。[Watrous，量子态与通道的判别，第 3 章](https://cs.uwaterloo.ca/~watrous/TQI/)

<a id="mirror-tetra-native-mask-weights"></a>

**四条等时路径的相位读数达到标量上界时，还剩多少种解释？** `ARGUED` 沿用[四面体记录的标量上界](#mirror-native-tetra-record-phase-threshold)。置 $P=G/2$、$A=\sqrt3G+(1-\sqrt3)I$，以 $a_k$ 表示 $A$ 的第 $k$ 列。采用矩阵约定 $\rho=zz^*/4$；若接缝以 $\bar z_j z_k$ 记录相关，则相位向量取共轭。使 $\operatorname{tr}(P\rho)$ 达到 $(2+\sqrt3)/4$ 的标量相位混合，恰好由四个纯态 $R_k=a_ka_k^*/4$ 混合而成。前文极值计算中，两两相等的内点和含零的边界均严格低于最大值。因此取等的 $\psi$ 必有 $|e_k^*\psi|=1$，与某个 $e_k$ 共线。四个重叠全部非零，相位对齐的取等条件就把各臂的相对相位唯一固定成 $a_k$。混合达到上界时，其组成必须以概率一达到上界。

每次只测一个二元投影 $R_k$，得到点击概率 $s_k=\operatorname{tr}(R_k\rho)$。当 $\rho$ 已在上述边界上，四个概率给出唯一的掩码权重。事实上 $A^*A/4=(\sqrt3/2)G+(1-\sqrt3/2)I$，故 $j\ne k$ 时 $\operatorname{tr}(R_j R_k)=1/4$。对 $\rho=\sum_k w_kR_k$，便有 $w_k=(4s_k-1)/3$。特别地，在对称边界 $C(\sqrt3/2)/4$ 处四个权重各为 $1/4$。[四面体相位阻尼制备](https://doi.org/10.1103/PhysRevA.92.052117)

`MODEL` 在已固定各臂相位的四面体坐标中，直接计算 $G_{23}=G_{34}=G_{42}=i/\sqrt3$ 和 $G_{1j}=1/\sqrt3$（$j=2,3,4$）。于是四个掩码只用 $1,i,-i$ 三个值。§38.18 的门字 $(1,330)$ 提供右乘 $i$ 的纤维参考，重复三次给出 $-i$。若仪器另能按路径标号相干地控制这些旋转，并保持共同的相位参考，就能合成边界掩码。若只给各臂施加随机实符号，即使加上任意逐臂固定的标定相位，也无法重现 $C(p)$ 的任意 $p>0$。这是因为实符号的三个成对相关之积为实数，逐臂固定相位在循环积中相消，而 $C_{12}C_{23}C_{31}=i(p/\sqrt3)^3$。[原生参考的制备](appendix-a-hopf-fiber-clocks.md#ou-fiber-right-corner-two-lifts)

<a id="mirror-native-first-overlapping-slices"></a>

**记忆窗容许多大的正交残差，才会把两种原生方向都收进来？** `MODEL` 取 §38.18 的 [24 个有符号单位](#mirror-octant-native-endpoint-length)。用无向纯虚轴 $n$ 张成平面 $V_n=\operatorname{span}_{\mathbb R}(1,n)$，记 $P_n$ 为欧氏正交投影。设装置接受满足 $\|q-P_nq\|\le\epsilon$ 的参考态。两个实单位在所有窗口内，以下考察非实单位所沿的不同虚轴。

`ARGUED` 若 $q=a+v$，其残差为 $|v|\sin\beta$，其中 $\beta\in[0,\pi/2]$ 是 $v$ 所在直线与 $n$ 的夹角。坐标轴上 $|v|=1$，体对角线上 $|v|=\sqrt3/2$。给定两轴间距 $\theta$，若窗口与两者的夹角分别为 $x,y$，则 $x+y\ge\theta$。沿连接两轴的最短射影弧可使 $x+y=\theta$。故两种残差的最大值在该弧上、两残差相等时最小。两条坐标轴相距 $\pi/2$，所得最小值为 $1/\sqrt2$。两条不同体对角线相距 $\arccos(1/3)$，最小值为 $1/2$。坐标轴与体对角线相距 $\theta=\arccos(1/\sqrt3)$，最优夹角满足

$$
\sin x=\frac{\sqrt3}{2}\sin(\theta-x),\qquad
\tan x=\frac{\sqrt2}{3},\qquad \epsilon_*=\sqrt{2/11}.
$$

所以任何 $\epsilon<\epsilon_*$ 的窗口至多容许一种非实轴向。在首次取等处，选择 $n=(3i+j+k)/\sqrt{11}$，则原生参考 $i$ 与 $(1+i+j+k)/2$ 的正交残差均为 $\sqrt{2/11}$。若探测器在这个平面上作投影测量，并按范数平方计概率，两个参考的窗外概率都为 $2/11$。误差阈值使用的是振幅，概率阈值则须平方。

<a id="mirror-tetra-repeated-binary-readout"></a>

**一次合束的判别优势很小，重复试验要几次才能把平均误判率压到百分之一？** `MODEL` 取[四面体相位记录](#mirror-native-tetra-record-phase-threshold)，令 $p_*=\sqrt3/2$、$p>p_*$、$q=(1+p)/2$、$q_*=(1+p_*)/2$。目标装置在每一轮独立实现同一通道。另一种装置在每一轮对四条路径施加一组标量相位，各轮相位可以经典相关。两种装置等先验。相位和投影的读出约定与前文一致。每轮用新探针，记录等幅输入在投影 $P=G/2$ 的端口是否点击。

`ARGUED` 两个矩阵 $G$ 和 $2I-G$ 都是对角为一的半正定矩阵，均能作为逐项乘在路径密度矩阵上的通道。由于 $G^2=2G$，对等幅输入它们的输出 $G/4$ 和 $(2I-G)/4$ 支撑正交。对任意 $p$，目标相关矩阵恰为 $C(p)=qG+(1-q)(2I-G)$。因此一枚取一概率为 $q$ 的比特足以选择每轮的通道分量，端口投影又能无误读回这枚比特。

记 $B_{n,x}(k)=\binom nk x^k(1-x)^{n-k}$。实验共用 $n$ 轮，点击 $k$ 次时若 $B_{n,q}(k)>B_{n,q_*}(k)$ 就判为目标，等号可任意打破。该规则在点击次数的上端接受目标。任一标量掩码在任何一轮的点击率都至多为 $q_*$。即使各轮相关，给定先前点击后，下一轮新探针的点击概率仍至多为 $q_*$；用同一串独立均匀数分别生成点击和成功率 $q_*$ 的硬币，即可逐轮将总点击数压在这串硬币的成功数之下。最不利标量装置可独立重复制备边界通道 $C(p_*)$，达到二项分布 $B_{n,q_*}$。于是这一规则的最坏等先验平均误判率为

$$
e_n=\frac12\sum_{k=0}^{n}\min\{B_{n,q}(k),B_{n,q_*}(k)\}.
$$

允许探针带辅助系统、在各轮之间按结果调整操作，也无法改进此最坏误差。对边界装置和目标装置，给定全部隐藏比特后，实验面对的是完全相同的一串通道分量。取得整串比特的观察者总可以模拟这种实验，整串比特的最小误差就是上式。在 $p=1$ 时目标每轮都点击，故 $e_n=q_*^n/2$；$e_{56}\simeq0.0102961$，$e_{57}\simeq0.0096064$，首次低于百分之一需 $57$ 轮。

<a id="mirror-native-fiber-slice-phase-threshold"></a>

**从同一组旋子沿不同虚轴切出相位圆，哪一刀能复现更高的四路径可见度？** `MODEL` 从 §38.18 的起点 $1$ 取全部可达的 $24$ 个有符号 Hurwitz 单位。固定纯虚单位方向 $n$，只准用其中落在圆 $S^1_n=\{\cos\theta+n\sin\theta\}$ 上的参考态。把 $n$ 标定为同一复测量仪的正虚方向，保持四臂相位约定，允许将各个参考相位按路径标号独立施加。这里使用的是从 $1$ 可制备的相位和另行规定的路径控制。[原生有符号端点轨道](#mirror-octant-native-endpoint-length)

`ARGUED` 有符号轨道由 $\{\pm1,\pm i,\pm j,\pm k\}$ 和十六个 $(\pm1\pm i\pm j\pm k)/2$ 组成。在三条无向坐标轴上，各交圆只有四次单位根；在四条无向体对角线上，各交圆给出六次单位根；其余轴向均只有实符号。对[四面体目标矩阵](#mirror-native-tetra-record-phase-threshold) $C(p)$，其中第一行的三个非对角元为 $t=p/\sqrt3$，定向循环 $23,34,42$ 的三个条目为 $it$。四相能实现前文给出的四个边界掩码，故其最高 $p$ 为 $\sqrt3/2$。实符号只能产生实相关，故其最高 $p$ 为零。

六相的锐阈值是 $p_6=3/(2+\sqrt3)\simeq0.80385$。去掉共同相位，把后三臂写成 $\zeta^{a_1},\zeta^{a_2},\zeta^{a_3}$，其中 $\zeta=(1+i\sqrt3)/2$。令 $X$ 为这三个相位的平均，$D$ 为三个定向边 $\bar z_2z_3,\bar z_3z_4,\bar z_4z_2$ 的平均。对每一种掩码都有 $\operatorname{Re}X+2\operatorname{Im}D/\sqrt3\le1$。下表给出可直接用整数复算的枚举。取 $c=(2,1,-1,-2,-1,1)$、$s=(0,1,1,0,-1,-1)$，以 $0$ 起编号，对 $a_1,a_2,a_3=0,\ldots,5$ 分别求 $m=\sum_j c_{a_j}=6\operatorname{Re}X$ 和 $k=\sum_j s_{(a_{j+1}-a_j)\bmod6}=6\operatorname{Im}D/\sqrt3$，令 $a_4=a_1$。

| $k$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 三元组个数 | 6 | 36 | 18 | 96 | 18 | 36 | 6 |
| 最大 $m$ | 0 | 2 | 4 | 6 | 4 | 2 | 0 |

于是 $m+2k\le6$。在目标上取期望，得到 $t(1+2/\sqrt3)\le1$。为达到此界，置 $b=2-\sqrt3$，按概率 $b,\ 3-9b,\ 8b-2$ 选择指数三元组 $(0,0,0),(0,1,4),(0,2,4)$，再均匀作循环移位。三组的 $(6\operatorname{Re}X,6\operatorname{Re}D,k)$ 依次为 $(6,6,0),(2,-2,2),(0,-3,3)$，且 $X$ 均为实数。因此所有首行相关都等于 $\sqrt3 b$，所有定向边相关都等于 $i\sqrt3 b$，故 $p=3b=p_6$。与逐臂独立的均匀六相混合即可降低 $p$。例如 $p=5/6$ 在坐标轴切片上可实现，在体对角线切片上已超过上界。

<a id="mirror-native-sixfold-projection-transport"></a>

**同一串卦门回到恒等时，途中每拍都用记忆窗切一次，末端也会回到原方向吗？** `MODEL` 取 §38.18 的 $q=(1+i+j+k)/2$，从单位态 $1$ 出发，每拍右乘 $q$。这拍可由地址 $7$ 后接 $330$ 实现。第一个门的左右因子为 $\bar q,(1+i-j-k)/2$，第二个为 $q,(1-i+j-k)/2$。依次作用 $x\mapsto Lx\bar R$ 后左因子乘积为一，右因子乘积为 $\bar q$。设仪器能对实四维振幅（嵌入复四维希尔伯特空间）作二元投影，保留平面 $V=\operatorname{span}_{\mathbb R}(1,n)$，其中 $n=(3i+j+k)/\sqrt{11}$。记正交投影为 $P$，测量时按范数平方计概率。两次实验给予门字相同的计时，在相应时刻选择是否启用投影。

`ARGUED` $V$ 内任一数的左乘均保持 $V$ 和 $V^\perp$，故对 $x\in V$ 有 $P(xq)=xP(q)$。逐拍投影给出

$$
P(q)=\frac12+\frac{5n}{2\sqrt{11}},\qquad
s=\|P(q)\|^2=\frac9{11},\qquad z=\frac{P(q)}{\sqrt s}=\frac{\sqrt{11}+5n}{6}.
$$

因 $q^3=-1$，连走六拍再投影必被保留，末态为 $1$。若每拍均投影，六次全部保留的概率为 $(9/11)^6$，条件末态为 $z^6=(679-80\sqrt{11}\,n)/729$。即使末端只测起始射线，全保留样本中的返回概率也从一变成 $(679/729)^2$。完全相同的六拍，由于插入的观察操作不同，给出两组可以分别计数的结果。

任意 $m$ 次都保留时，条件态为 $z^m$。这些条件态在相位圆上稠密。若 $z$ 是单位根，$(z+\bar z)^2$ 必为代数整数；这里该数为有理非整数 $11/9$，故转角是整圈的无理倍。取得第 $m$ 个条件态的成功概率为 $(9/11)^m$。相位的可达性与能积累多少有效样本可由同一模型分别计算。

<a id="mirror-native-sixbeat-unread-all-trials"></a>

**中途确实测量，但保留所有试次、忽略所有中途结果，末端还能看出切割时机吗？** `MODEL` 仍从 $1$ 出发，六拍中每拍右乘 $q=(1+i+j+k)/2$，比较分段 $(1,1,4)$ 与 $(2,2,2)$。每个段末都对同一平面 $V=\operatorname{span}_{\mathbb R}(1,n)$ 及其正交补作理想投影测量，$n=(3i+j+k)/\sqrt{11}$。每次的两个结果都进入总样本。最后探测固定射线 $(1+n)/\sqrt2$，末段的平面测量与这项更细的读出相容。

`ARGUED` 取纯虚单位 $m$ 沿 $q$ 的垂直于 $n$ 的虚部。写 $q=A+B m$，其中 $s=9/11$、$z=(\sqrt{11}+5n)/6$、$A=\sqrt s\,z$、$B=\sqrt{1-s}$。对 $a,b\in V$，态 $a+bm$ 右乘 $q$ 将两个平面分量变为 $(aA-bB,\ aB+b\bar A)$。所以从其中任一平面出发，下一次仍在原平面的概率均为 $s$。段长是三的倍数时，该段只乘实符号，留在原平面的概率为一；其余段均为 $s$。若有 $R$ 段长度不是三的倍数，窗内、窗外的概率差便依次乘 $2s-1$，最后窗内概率为 $[1+(2s-1)^R]/2$。本例两种分段均给出 $837/1331$。

因 $q^4=-q$，第一种分段在密度矩阵上等效于连续三次右乘 $q$ 并在每次操作后测量。第二种则由 $q^2=-q^{-1}$ 等效于三次右乘 $q^{-1}$。对第一种，三次都留在窗内的权重为 $s^3$，末端射线为 $z^3$。另有三种先离开再返回的历史，每种权重为 $w=s(1-s)^2$。依次在段末 $1,2$ 或 $1,3$ 或 $2,3$ 切换平面，所得射线为 $z,\bar z,z$。反向操作给出对应的共轭射线。射线 $e^{n\theta}$ 在指定端口的点击率为 $(1+\sin2\theta)/2$。合计全部试次后，两种分段的点击率分别为

$$
p_{(1,1,4)}=\frac{837-70\sqrt{11}}{2662},\qquad
p_{(2,2,2)}=\frac{837+70\sqrt{11}}{2662}.
$$

两者相差 $70\sqrt{11}/1331$。端口差包含所有返回窗内的历史；窗外终止的试次对该端口贡献零，也计入总次数。

<a id="mirror-native-one-two-cut-transport"></a>

**在闭合卦门字途中切一次或两次，怎样判定两种切法是否等价？** `MODEL` 每拍以地址 $7,330$ 实现右乘 $q=(1+i+j+k)/2$，使用同一个 $V=\operatorname{span}_{\mathbb R}(1,n)$ 记忆窗，$n=(3i+j+k)/\sqrt{11}$。将 $6N$ 拍分成正整数长度 $\ell_1,\ldots,\ell_b$，在每个段末投影，包含最后的终点。比较各条路线时，门字、时序、起点 $1$ 与末端探测器均相同；如测量占时，在相同的时隙预留读出时间。六拍共用十二条双侧地址指令。采用 Lüders 投影，窗内和窗外各自的二维相干分量都保留。记 $s=9/11$ 和 $z=(\sqrt{11}+5n)/6$。

`ARGUED` 在每段将 $\ell_j=3t_j+d_j$，其中 $d_j\in\{-1,0,1\}$。令 $R=\sum_j|d_j|$、$D=\sum_j d_j$，则 $3\mid D$。因 $q^3=-1$，一次段末投影在 $V$ 上的作用就是乘以 $(-1)^{t_j}s^{|d_j|/2}z^{d_j}$。全部保留的概率以及在此条件下的末态为

$$
p_{\rm keep}=s^R,\qquad x_{\rm keep}=(-z^3)^{D/3}.
$$

这里用了 $\sum_jt_j=2N-D/3$。数 $z$ 是无理圈转角，因为若它为单位根，有理数 $(z+\bar z)^2=11/9$ 就必须为整数。故可读出保留概率与完整条件射线时，两个安排等价恰好要求 $(R,D)$ 相同。只插入一次中途投影时，两段的居中余数互为相反数，恒有 $D=0$；是否损失样本则由 $R$ 决定。

取六拍，在第 $1,2$ 拍后切，或改在第 $2,4$ 拍后切。两种段长分别为 $(1,1,4)$、$(2,2,2)$，都有两次中途切割，保留率同为 $(9/11)^3$。它们的 $D$ 分别是 $3$ 和 $-3$，条件末态分别为 $(8\sqrt{11}-5n)/27$ 与 $(8\sqrt{11}+5n)/27$。用完全相同的末端射线 $(1+n)/\sqrt2$ 测量，后一切法的条件点击率高出 $80\sqrt{11}/729$。只保留总拍数、中途切割次数及样本存活率，会丢掉这项能由末端仪器区分的输运差。

若允许在任意相邻拍之间选择是否切割，$6N$ 拍共有 $2^{6N-1}$ 种时序。记 $a,b$ 为余数 $+1,-1$ 的段数，它们与 $(R,D)$ 一一对应。可行条件是 $a+2b\le6N$ 且 $3\mid(a+2b)$。最短正长度分别为一拍、两拍，剩余的三拍倍数可并入任一段；$a=b=0$ 时取整串为一段。令 $a+2b=3j$，则 $b$ 有 $\lfloor3j/2\rfloor+1$ 种取值。对 $j=0,\ldots,2N$ 求和，可区分的末端读数组合只有 $3N^2+3N+1$ 个。六拍的 $32$ 种时序给出 $7$ 组，十二拍的 $2048$ 种给出 $19$ 组。

<a id="mirror-sixbeat-one-bit-memory"></a>

**若观察者到最后一段开始时只能留下一个比特，应该记住什么？** `MODEL` 在[六拍未筛选实验](#mirror-native-sixbeat-unread-all-trials)中，两次中途结果 $J_1,J_2$ 以 $0$ 表示窗内、$1$ 表示窗外。观察者可把二者编码成一个经典比特，再按该比特选择末端测量。编码在末段操作之前完成，路径按原程序运行。固定起态、等先验及完整四模式末端读出。

`ARGUED` 以 $h=\sqrt{11}/1331$ 为单位，对每个中途标签，末态差 $B-A$ 在两个结束平面的对角均为零，其非对角元依次如下。同一列中被编码为同一个比特值的行先相加，再取绝对值；对两列和两个比特值求和，乘 $h$ 就是联合迹距离。

| $J_1J_2$ | 末端在窗内 | 末端在窗外 |
| --- | --- | --- |
| $00$ | $80$ | $35$ |
| $01$ | $-10$ | $0$ |
| $10$ | $-10$ | $0$ |
| $11$ | $10$ | $-35$ |

若 $00,11$ 同组，窗外列抵消，窗内列至多贡献 $110$。若它们分组不同，窗外贡献 $70$。窗内一组含 $80$、另一组含 $10$；将两个负项都归入后一组给出最大的绝对值之和 $90$。因此一位记忆的最优距离为 $160h$，等先验成功率为 $(1+160h)/2$。只须记住“两次是否都在窗内”，便能达到。允许随机编码也无法提高上界，因为随机编码是确定编码的混合，迹距离具有凸性。

若不存中途比特，直接按列求和给出 $70h$；若保留两位，则逐行逐列取绝对值得到 $180h$。三种记忆预算的最优一次成功率分别约为 $58.72\%,69.93\%,72.43\%$。这些值衡量的是与末态联合使用的记忆。两种时序对中途标签本身给出相同的分布。

<a id="mirror-native-luders-gate-process-test"></a>

**原生门的随机组合能模拟未读的记忆切割吗？** `MODEL` 取四元数实基底张成的四维复模式空间，令单位纯四元数 $n$ 指定记忆面 $V=\operatorname{span}\{1,n\}$。对合 $J_n(x)=nx\bar n$ 在 $V$ 上取 $+1$，在 $V^\perp$ 上取 $-1$。以概率 $\lambda\in[0,1]$ 切割并丢弃读数，其余试次放行。得到的 Lüders 通道为 $\rho\mapsto(1-\lambda/2)\rho+(\lambda/2)J_n\rho J_n^\dagger$。作为对照，每次独立抽取一个由 §38.18 门指令组成的词。它在单次试验中实施一个双侧旋转 $U_{L,R}(x)=Lx\bar R$，其中 $L,R$ 遍历 $24$ 个 Hurwitz 单位元，左右同时变号给出相同的旋转。共有 $288$ 个旋转，识别只差整体负号的旋转后得到 $144$ 个通道。门词仅作用于被测系统，探针和参考系的联合制备、测量属于实验设置。跨面相干项的倍率为 $1-\lambda$。

给输入接上一个同维参考系并制备最大纠缠态。记作用 $U$ 后得到的归一化向量为 $|U\rangle\!\rangle$，两向量的内积为 $\operatorname{tr}(U^\dagger W)/4$。用同一次测量读取落在 $|I\rangle\!\rangle$、$|J_n\rangle\!\rangle$ 两个正交方向的概率 $A,B$，其余分量进入第三个出口。令 $M=\max_i|n_i|$、$S=\sum_i|n_i|$。`ARGUED` 每个原生门混合都满足下式，斜率可以取到。

$$
 B\le t_n(1-A),\qquad t_n=\max\{M^4,S^4/15\}.
$$

实迹公式 $\operatorname{tr}(U_{a,b})/4=\Re(a)\Re(b)$ 给出 $A=(\Re L\,\Re R)^2$、$B=((n\cdot\Im L)(n\cdot\Im R))^2$。若一侧是实数，$B=0$。两侧都是坐标虚单位时，最大比值 $B/(1-A)$ 为 $M^4$。两侧都是半整数单位时，$A=1/16$，选取与 $n$ 匹配的符号即得 $S^4/15$。混合类型的比值至多 $M^2S^2/4$，由前两种上界的几何平均控制。线性不等式遂延伸到随机词。

切割的读数为 $(1-\lambda/2,\lambda/2)$。对非坐标轴有 $M<1$ 且 $S^4\le9$，故任意正强度切割都越过该界。坐标轴上的 $J_n$ 本身可由原生门实现，两项混合恰好给出切割通道。对六拍算例的 $n=(3i+j+k)/\sqrt{11}$，取 $t_n=81/121$，给三个出口依次赋分 $t_n,1,0$，切割的平均得分比任一随机门词至少高 $20\lambda/121$。这个界比较的是两种规定操作在同一探针上的统计。允许额外操作 $J_n$ 时，同一个通道也可由随机相位翻转实现。[Choi 的映射与矩阵对应](https://doi.org/10.1016/0024-3795(75)90075-0)

<a id="mirror-sixbeat-infer-hidden-cuts"></a>

**如果中途两次测量有时没有启用，末端统计能恢复开关的联合分布吗？** `MODEL` 固定[六拍时序](#mirror-native-sixbeat-unread-all-trials) $(1,1,4)$ 和起始射线 $1$。每次试验抽取一对经典开关 $a,b\in\{0,1\}$，各自控制第一、第二个中途窗口。启用时作理想 Lüders 测量并丢弃标签，关闭时让路径相干通过。令 $w_{ab}$ 为四个联合概率，开关独立于探针，各试次遵循同一制备。末端总是测量同一个正交基 $(1\pm n)/\sqrt2,(m\pm nm)/\sqrt2$。记 $I$ 为前两端口的总概率，$X$ 为二者的正端减负端，$Y$ 为后两端口的正端减负端，$h=\sqrt{11}/1331$。

`ARGUED` 四种制备分别给出下表。只启用一处时，设切割前的净右旋子为 $A+Bm$，其中 $A\in V$、$B$ 为实数。后一段在总共六拍内将它乘回恒等。第一处切割的 $A$ 与 $z$ 成比例，第二处的 $A$ 与 $\bar z$ 成比例，允许实符号。两条未读分支终止于窗内时都落在射线 $1$；终止于窗外时落在射线 $Am$，总概率 $2s(1-s)=36/121$，其中 $s=9/11$。这给出两行相反的 $Y$。两处都启用时，八条历史的窗外非对角元相消。

| $(a,b)$ | $I$ | $X/h$ | $Y/h$ |
| --- | --- | --- | --- |
| $(0,0)$ | $1$ | $0$ | $0$ |
| $(1,0)$ | $85/121$ | $0$ | $110$ |
| $(0,1)$ | $85/121$ | $0$ | $-110$ |
| $(1,1)$ | $837/1331$ | $-70$ | $0$ |

于是 $w_{11}=-X/(70h)$。令 $u=w_{10}+w_{01}$、$v=w_{10}-w_{01}$，得到

$$
u=\frac{1-I-(494/1331)w_{11}}{36/121},\qquad v=\frac{Y}{110h}.
$$

两种单独启用的概率为 $(u+v)/2,(u-v)/2$，两次都关闭的概率为 $1-u-w_{11}$。这些总体频率须非负；反过来，任何这样得到的非负权重都给出一个符合四端口数据的开关制备。在该模型中，两次启用独立等价于 $w_{00}w_{11}=w_{10}w_{01}$。整个反演只用一种末端测量设置。四端口的三个独立概率对应联合开关律的三个自由度。

<a id="mirror-native-cut-most-sensitive-axis"></a>

**观察者把记忆轴转到哪里，三个出口最容易分清切割与随机门词？** 沿用[同一探针的三个出口](#mirror-native-luders-gate-process-test)，令 $p_\lambda=(1-\lambda/2,\lambda/2,0)$ 为未读切割的出口概率，$\mathcal C_n$ 为在轴 $n$ 上测量所有随机原生门词所得的概率分布集合。`ARGUED` 用总变差 $d(p,q)=\tfrac12\sum_j|p_j-q_j|$ 衡量这项观测，有

$$
 \min_{p\in\mathcal C_n}d(p,p_\lambda)=\frac{\lambda}{2}(1-t_n).
$$

三个出口的分数 $(t_n,1,0)$ 都在 $[0,1]$，故平均得分差为总变差的下界。取达到斜率 $t_n$ 的一个原生门词，其第一个出口概率 $A_*$ 为 $0$ 或 $1/16$。以概率 $\lambda/[2(1-A_*)]$ 用这个词，其余用恒等词，就能精确匹配切割的第一个出口。第二个出口比目标少的概率恰好全在第三个出口出现，给出等号。这里距离仅针对这项固定的三出口测量。

写 $c=15^{1/4}$、$k=t_n^{1/4}$。三个坐标的绝对值各自至多 $k$，总和至多 $ck$。由于 $1<c<2$，在此约束下把质量尽可能集中至第一个坐标，平方和最大为 $k^2[1+(c-1)^2]$。具体地，将较小坐标的一部分移给较大且未满 $k$ 的坐标会严格增大平方和。单位轴的平方和为一，因此使 $t_n$ 最小的轴，除去符号与排列，恰为

$$
 n_*=\frac{(1,c-1,0)}{\sqrt{1+(c-1)^2}},\qquad
 t_{n_*}=\frac{1}{[1+(c-1)^2]^2}.
$$

当 $\lambda>0$ 时，最大可读距离约为 $0.36673719\,\lambda$。最优轴的非零坐标比是无理数，有理射影方向可以逼近它。举例来说，取整向量 $(31,30,0)$ 所张的轴，斜率就是 $923521/3463321$，可读距离约为 $0.36667118\,\lambda$。同一套门词、切割强度和探针只需转动切割轴和相应的读出轴，就能比较这两种设计。

<a id="mirror-sixbeat-optimal-final-port"></a>

**在同一六拍实验中，换一台更复杂的末端仪器，还能提高区分两种切割时序的把握吗？** `MODEL` 沿用[全部试次的末端计数](#mirror-native-sixbeat-unread-all-trials)。起始实射线固定为 $1$，时序 $A=(1,1,4)$ 与 $B=(2,2,2)$ 的先验各半。每段末执行保留平面内相干性的 Lüders 测量，舍弃全部测量标签，末端可对四个模式作任意测量。记 $h=\sqrt{11}/1331$、$s=9/11$，令 $z=e^{n\alpha}=(\sqrt{11}+5n)/6$。

`ARGUED` 以 $F$ 表示一次试验中发生窗内外切换的段末集合。每段的留存概率为 $s$，所以两种时序对每个 $F$ 都给权重 $s^{3-|F|}(1-s)^{|F|}$。在每个终止平面用有序实基 $(1,n)$ 或 $(m,nm)$ 读出。若 $A$ 给出其中的方向角 $j\alpha$，$B$ 给出其相反数，窗内的 $z^j$ 对应 $z^{-j}$，窗外的 $z^jm$ 对应 $z^{-j}m$，均允许相差整体负号。两个射线投影矩阵的对角完全相等。下表的最后一行是未归一化的 $B-A$ 非对角元，以 $h$ 为单位。它等于该历史的权重乘 $-\sin(2j\alpha)/h$。

| $F$ | $\varnothing$ | $12$ | $13$ | $23$ | $1$ | $2$ | $3$ | $123$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 结束平面 | $V$ | $V$ | $V$ | $V$ | $Vm$ | $Vm$ | $Vm$ | $Vm$ |
| $j$ | $3$ | $1$ | $-1$ | $1$ | $-2$ | $0$ | $2$ | $0$ |
| 非对角元除以 $h$ | $80$ | $-10$ | $10$ | $-10$ | $-35$ | $0$ | $35$ | $0$ |

同一平面的各列相加，$V$ 块的非对角元为 $70h$，$Vm$ 块完全相消。因此末态差的本征值是 $70h,-70h,0,0$，迹距离恰为 $70h$。固定输入下，一次最佳成功率为 $(1+70h)/2$。正本征方向正好是上一实验已使用的端口 $(1+n)/\sqrt2$。若末端另外拿到两次中途结果，每个历史的贡献可以分别取绝对值，组合迹距离变为 $180h$。若只让末端记录原二元端口的点击与否，附上完整历史后的经典总变差为 $110h$，因为窗外历史的两个方向都落入无点击端口。两条时序具有完全相同的标签概率；增益来自利用标签选择末端读出方式。[Watrous，二元态判别](https://cs.uwaterloo.ca/~watrous/TQI/)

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
