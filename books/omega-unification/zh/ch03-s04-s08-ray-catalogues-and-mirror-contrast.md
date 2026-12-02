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

<a id="mirror-native-randomized-cutoff-drift"></a>

**探测器有漂移时能否区分七对与八对截断？** `MODEL` 只制备分组 $12$，每次试验都令 $s+t=L=\log2$。截断为 $n$ 对时，其理想对比度为 $M_n(s)^2$。每次独立抽取公平符号 $B$，选择 $s_+=483L/512$ 或 $s_-=100L/512$。两种设置的第一段实际延迟都允许偏离标称值至多 $0.0002$，由第二段补足同一总延迟。在这两个区间上，对比度差 $d_n=M_n(s_++e_+)^2-M_n(s_-+e_-)^2$ 满足
$$
 -0.04012<d_7<-0.03010,\qquad 0.03008<d_8<0.03952 .
$$
复算时对表列前八个正纵坐标各取半径 $3\cdot10^{-9}$ 的区间，在两个延迟区间上分别求区间余弦，按对应前缀的归一化权重 $2/(1+\gamma^2)$ 求均值，再平方。两个误差 $e_\pm$ 可在各自范围内分别变化。[七对与八对的校准](#mirror-native-cutoff-mixture-collision) · [零点表精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

设点击指示量为 $X\in\{0,1\}$。给定既往记录，共同的加性对比度偏移 $b_j$ 和正可见度 $V_j$ 可逐次漂移，两者在本次抽取公平设置前确定，两种条件点击概率均须属于 $[0,1]$。实际设置下的条件对比度为 $b_j+V_j M_n(s)^2$。取分数 $Y_j=B_j(2X_j-1)$。对两种可能的设置作条件平均，$b_j$ 抵消。七对时均值至多为 $-0.015V_j$，八对时至少为 $0.015V_j$。限定区间内的随机钟时漂移仍满足上述不等式。如果基线可以跟随本次选中的地址取值，在钟时误差为零时取 $b_{j,B}=-V_jM_n(s)^2$ 就能抵消全部对比度，两种截断的点击概率都变为一半。

`ARGUED` 预先固定试验次数 $N$，依 $\sum_jY_j$ 的符号作判断，正号对应八对。若以概率一有 $\sum_{j\le N}V_j\ge vN$，其中 $v>0$ 已知，则在每种截断下，误判概率都至多为 $\exp(-N(0.015v)^2/2)$，该界将平局也计入错误。因为 $[-1,1]$ 值分数减去其条件均值后，条件 Hoeffding 指数矩上界为 $\exp(\lambda^2/2)$。迭代后在指数 Markov 不等式中取 $\lambda=0.015v$，即得上述单侧概率。在 $v=0.8$ 时，$41{,}608$ 次试验足以将每种截断下的误判率控制在 $5\%$。

<a id="mirror-native-sequential-cutoff-stopping"></a>

**随机截断检验何时可以提前停止？** `ARGUED` 现在进一步要求每次试验的可见度均为 $V_j\ge v>0$，沿用抽取设置前确定偏移、钟时误差受限的条件。记 $a=0.015v$、$r=(1+a)/(1-a)$、$S_k=\sum_{j=1}^kY_j$。从零出发，第一次达到 $+A$ 时判为八对，第一次达到 $-A$ 时判为七对，其中 $A$ 为正整数。在每种截断下，平均停止时间都至多为 $A/a$，误判概率至多为 $1/(1+r^A)$。[随机设置与计分](#mirror-native-randomized-cutoff-drift)

八对时取有向分数 $W_k=S_k$，七对时取 $W_k=-S_k$。每一步均为 $+1$ 或 $-1$，条件均值至少为 $a$。设 $\tau$ 为停止时间，将条件漂移累加至 $\tau\wedge k$，得 $a\,\mathbb E(\tau\wedge k)\le\mathbb E W_{\tau\wedge k}\le A$。取极限，既得平均试验次数的上界，也可知试验以概率一停止。$W$ 走 $+1$ 的条件概率至少为 $(1+a)/2$，故 $r^{-W_k}$ 为上鞅，其停时值有上界 $r^A$。若判错方向的概率为 $q$，取极限给出 $qr^A+(1-q)r^{-A}\le1$，即得所述误判界。

取 $v=0.8$ 时，$a=3/250$、$r=253/247$。选取 $A=123$，误判概率小于 $0.049636$，平均试验次数至多为 $10{,}250$。实际试验次数是随机的。逐次可见度下界保证停止前每次读出的条件漂移都满足所用估计。

<a id="mirror-native-three-record-phase-mixtures"></a>

[即使读到了三条路径的全部记录内积，仅凭一次接缝前后的路径测量，能断定是哪种机制产生了它们吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-record-phase-mixtures)

<a id="mirror-native-three-axis-record-tomography"></a>

[两段演化结束后，若返回原端口的概率为 $11/27$，能据此判定观察者在中点保存了路径标号吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-record-tomography)

<a id="mirror-equator-acceleration-limited-clock"></a>

[一只真实的钟在赤道刹停再往回走，给定推力能走出多远，又最多能积累多少固有时？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-acceleration-limited-clock)

<a id="mirror-equator-bounded-clock-range"></a>

[在同样的加速度与赤道预算内，旅钟能读出哪些固有时？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-equator-bounded-clock-range)

<a id="mirror-right-rail-equal-clock-threshold"></a>

[同一时刻抵达，直达钟与直角折线钟要等多久才可能同读？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-equal-clock-threshold)

<a id="mirror-right-rail-midtime-clock-rate"></a>

[在直达钟和折线钟首次能同读时，另读一次中途的钟能分清路线吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-right-rail-midtime-clock-rate)

### D.5.13.1 四面体路径记录及其判别 {#mirror-tetrahedral-path-discrimination}

从[四路见证](#mirror-native-four-path-phase-witness)出发，[三相位可见度阈值](#mirror-tetra-three-phase-threshold)和[可行混合](#mirror-tetra-native-mask-weights)刻画哪些标量相位制备可以重现这些记录。要在实验中区分制备，可把[单次通过](#mirror-tetra-single-use-distance)与[重复二元读出](#mirror-tetra-repeated-binary-readout)相比较。

<a id="mirror-native-tetra-record-phase-threshold"></a>

[同等比例削弱所有路径间的相干性，要削弱多少才能把四面体记录解释为标量相位噪声？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-tetra-record-phase-threshold)

<a id="mirror-native-four-path-phase-witness"></a>

[增加第四条相干参考路径，能否用一个有误差容限的量排除所有随机标量相位模型？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-four-path-phase-witness)

<a id="mirror-tetra-three-phase-threshold"></a>

[如果开关只能选三个等分相位，四条路径在什么可见度下仍能复现四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-three-phase-threshold)

<a id="mirror-native-fiber-slice-phase-threshold"></a>

[从同一组旋子沿不同虚轴切出相位圆，哪一刀能复现更高的四路径可见度？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-fiber-slice-phase-threshold)

<a id="mirror-tetra-native-mask-weights"></a>

[四条等时路径的相位读数达到标量上界时，还剩多少种解释？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-native-mask-weights)

<a id="mirror-tetra-single-use-distance"></a>

[只让四条路径经过一次接缝，能以多大把握认出四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-single-use-distance)

<a id="mirror-tetra-repeated-binary-readout"></a>

[一次合束的判别优势很小，重复试验要几次才能把平均误判率压到百分之一？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-repeated-binary-readout)


### D.5.13.2 观察窗与六拍输运 {#mirror-observer-window-and-six-beat-transport}

[两个原生方向首次进入同一窗口](#mirror-native-first-overlapping-slices)给出观察窗的宽度。固定窗口后，可比较[每拍都作切口](#mirror-native-sixfold-projection-transport)与[保留全部试次并丢弃中途记录](#mirror-native-sixbeat-unread-all-trials)的读数。

<a id="mirror-native-first-overlapping-slices"></a>

[记忆窗容许多大的正交残差，才会把两种原生方向都收进来？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-first-overlapping-slices)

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

[四次相邻方向的条纹测量，能给闭环相位设下界吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-four-marker-loop-phase)

<a id="mirror-minimal-arc-rh-spectral-marker-loop"></a>

[给四个方向接上同一套零点频谱，改动观测延迟能否翻转闭环相位？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-marker-loop)

<a id="mirror-minimal-arc-rh-spectral-loop-errors"></a>

[若四个延迟各有误差，零点谱中还混入少量不对称频率，两种闭环仍能区分吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-spectral-loop-errors)

<a id="mirror-minimal-arc-sharp-spectral-staircase"></a>

[四方向都已标定时，任意调节共同频谱，能把闭环实部翻到多大？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-sharp-spectral-staircase)

<a id="mirror-minimal-arc-closed-lag-moment-disk"></a>

[再测一个三角闭环，能否判断几个延迟读数是否来自同一套频谱？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-closed-lag-moment-disk)

<a id="mirror-minimal-arc-rh-clock-rank-resolution"></a>

[一个采样间距能同时显出闭环翻号和四个线性独立的钟态吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-comparison-minimal-arc-rh-clock-rank-resolution)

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

对经典选择调用顺序的普通通道协议，每次最多三次调用不足以普遍识别这一总体参数。固定右手为恒等。用 $C,T$ 表示[两类均匀抽样](#mirror-native-indistinguishable-redraw-populations)，给定两槽各自的类别后，每槽独立从相应类别中抽取一个左手旋子。总体一等概率选择 $(C,C)$ 或 $(T,T)$，总体二等概率选择 $(C,T)$ 或 $(T,C)$。两者的联合律之差为 $(C-T)\otimes(C-T)/2$。任何至多三次调用的经典分支，至少有一个槽至多使用一次。该槽的单次平均通道对 $C$ 与 $T$ 相同，故此分支的全部概率差为零。即使按过去的读数选槽，将所有分支按其未归一化的概率相加仍有相同统计。总体一的相等率为 $(1/4+1/8)/2=3/16$，总体二为零。四次调用已经足以无偏估计相等率，均匀的三调用预算却无法从任意多个独立试验中恢复它。

<a id="mirror-native-six-uses-certain-equality"></a>

**要在本次试验中确证两条门字实现同一旋转，最少要调用几次？** `MODEL` 两个输入各提供一条固定的双侧赫维茨旋转通道，可以按经典记录选择下一次调用哪条通道，并可保留量子参考系。比较的是射影旋转，门字的拼法可以不同。[三次调用的完整旋转识别](#mirror-native-three-uses-projective-rotation)分别读出两条旋转，再比较标签，六次就能对每一对都给出确定答案。

`ARGUED` 五次调用甚至不能使一个从不把不同旋转认成相同的装置在双恒等输入上报出一次“相同”。按至多五次的槽位次序将接受结果分组，每组至少有一个槽位只用 $k\le2$ 次。另一槽位固定为恒等。在所选槽位令右手恒等，只让左手旋子 $q$ 变化。这组记录在量子网络的 Choi 表示中给出一个正检验算子 $E$。令 $u(q)$ 为 $U(q)$ 的向量化，组内接受概率是 $\|E^{1/2}u(q)^{\otimes k}\|^2$，规范化因子可吸收到 $E$ 中。由此得到的向量振幅是 $q$ 的四个实坐标的 $k$ 次齐次多项式。接受概率为零即此向量为零，组内的中间测量和反馈已经计入 $E$。[量子网络的检验算子](https://arxiv.org/abs/0904.4483)

在 $k=2$ 时，均匀坐标单位 $C=\{e_0,e_1,e_2,e_3\}$ 和均匀半整数代表 $H=\{(1,\pm1,\pm1,\pm1)/2\}$ 有相同二阶矩 $I_4/4$。所以接受振幅在两组上的均值相等。$H$ 全部异于恒等，$C$ 中也仅 $e_0$ 为恒等，其余项已为零，故 $e_0$ 的振幅也为零。$k=1$ 时 $H$ 张成四维空间，$k=0$ 时振幅是常量，结论相同。合并各组即得下界。这里固定了每个射影代表的符号，同一记录内 $k$ 固定，逐项为零的判据与这个选择无关。

因此，[四次调用的总体相等率估计](#mirror-native-unbiased-equal-rotation-rate)所用的负读数有操作上的原因。若五次以内的单次分数总是非负，且对任意总体都无偏，则它在每个不等输入上几乎必为零，而在双恒等输入上必须以正概率取正值。只把正值认作“相同”就与下界矛盾。

<a id="mirror-native-rh-spectral-gate-score"></a>

**两次零点谐波读数能否检验一条相位路径是否仍符合原生旋子的离散重叠值？** `MODEL` 在[冻结的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的临界线上，选定有限组共轭零点，在带符号的纵坐标 $\gamma$ 上给定对称概率权重。把 $\gamma$ 与一次路径钟差的乘积 $s\gamma$ 定为旋转相位。参考旋子为恒等，受测旋子的左手为 $\cos(s\gamma/2)+i\sin(s\gamma/2)$，右手恒等。每轮抽取一次纵坐标，两次单态比较沿用这个旋子，各自独立制备。耦合和抽样均属实验设置。

`ARGUED` 记 $M(s)=\mathbb E\cos(s\gamma)$。固定 $\gamma$ 时，每次返回单态的概率为 $z=(1+\cos(s\gamma))/2$。[两次单态返回的带符号分数](#mirror-native-unbiased-equal-rotation-rate)的条件均值是 $P(z)=(4z^2-z)/3$。由余弦倍角公式，
$$
m(s)=\mathbb E P(z)=\frac{2+3M(s)+M(2s)}6,\qquad P(z)=\frac43(z-1/8)^2-\frac1{48}.
$$
原生赫维茨旋子的三个重叠值 $z=0,1/4,1$ 分别给出 $0,0,1$。若实测的总体均值 $m<0$，超出这三个重叠值的试验比例至少为 $-48m$。这个系数可达。只取一对 $\pm\gamma_0$ 并设 $s=\arccos(-3/4)/\gamma_0$（$\gamma_0>0$），则每轮 $z=1/8$，$m=-1/48$。若另外让一部分试验使用 $z=0$ 的原生旋子，即可取遍全部负均值并达到同一比例界。单轮的分数本身可以为负；这个判据作用于总体均值。该读数检验的是所声明的相位耦合与原生重叠谱的相容性。

若两次分别重抽纵坐标，在相同边缘权重下，同一抽样的均值比重抽高 $\frac43\operatorname{Var}(z)$。单对共轭零点的两个符号给出相同的 $z$，故在这个例子中两种抽样完全同读。上述比例界对允许改变旋子总体的制备可达；固定目录和固定延迟时能达到哪些值还取决于目录本身。比如 $q=1/2+i\sqrt3/2$ 在离散群之外，仍有 $z=1/4$。两个谐波也可在相同权重下用两个延迟设置单独读取。单对算例采用精确纵坐标定义理想延迟。

<a id="mirror-native-four-uses-overlap-alphabet"></a>

**怎样判定一组未知相位路径是否全都符合三个原生重叠值？** `MODEL` 以恒等为已知参考，受测旋子在每轮固定，设实部的平方为 $z\in[0,1]$。赫维茨单位给出的标量集合是 $A=\{0,1/4,1\}$。检验目标是 $z$ 的取值范围，旋转轴可以未知。用[同一旋子的单态读出](#mirror-native-rh-spectral-gate-score)独立制备四次比较，记四个返回位为 $X_1,\ldots,X_4$。在给定旋子后，各位的返回概率都是 $z$。

`ARGUED` 读数 $X_1(1-X_2)(X_3-1/4)(X_4-1/4)$ 的总体均值为
$$
G=\mathbb E\!\left[z(1-z)(z-1/4)^2\right].
$$
被积式在 $[0,1]$ 上非负，且只在 $A$ 上为零，因此精确的总体均值 $G=0$ 当且仅当 $z$ 几乎必落在 $A$ 内。有限试验估计这个均值，单次分数允许为负。

三次调用的限制可以用两个有限总体说明。总体一在 $0,1/4,1$ 三处分别给权 $(21,56,1)/78$；总体二在 $1/8,1/2$ 两处给权 $(64,14)/78$。代入可验，零至三阶矩逐项相同，四阶矩之差为 $7/1664$（总体一减总体二）。两个 $G$ 因此分别为 $0$ 和 $7/1664$。

即使每次调用允许量子参考和自适应控制，仍可使这两个总体在三次以内完全不可区分。每轮给定 $z$ 后，用公平符号制备 $q=\sqrt z\pm i\sqrt{1-z}$，同一轮内保持符号。固定一条调用 $k$ 次的经典记录，其概率是旋子实坐标的 $2k$ 次齐次多项式，因为振幅与共轭振幅各含 $k$ 个旋子因子。在公平符号上平均，奇数个虚坐标的项消失，留下的每项都正比于 $z^{k-j}(1-z)^j$。当 $k\le3$ 时，两总体给出相同的所有记录概率。这个下界适用于标量重叠谱的检验；若要确认具体卦门的旋转轴，还需保留方向信息。 此处每次调用只在已知设置中施用一次同一未知旋子，恒等参考无需调用。若给相位钟换延迟，所得数据使用了不同的设置。

<a id="mirror-native-body-axis-shared-frame"></a>

**几条只差观测方向的三分之一转路径，何时可以用同一套原生门解释？** `MODEL` 一手的射影旋子若与恒等的重叠平方为 $1/4$，可选实部为正的代表 $q=(1+\sqrt3\,n)/2$，其中 $n$ 为单位虚四元数。原生半整数单位的无向轴是立方体的四条体对角线，每条轴的两种转向都允许。对一批制备只准更换一次共同的正交坐标架。这个设定也适用于从一对非零共轭纵坐标 $\pm\gamma_0$ 驱动的相位钟。取 $\gamma_0>0$ 和理想延迟 $s=\arccos(-1/2)/\gamma_0$，正负标号反转转向并保留同一轴线。纵坐标来自[冻结的经典 RH 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)所在的临界线，驱动方式和各旋转轴由制备指定。

`ARGUED` 合并重合的轴线，给剩下的每条任取一个单位代表 $n_j$。全部路径能共用一架，当且仅当任意两条不同轴满足 $|n_i\cdot n_j|=1/3$，且任意三条不同轴满足
$$
(n_i\cdot n_j)(n_j\cdot n_k)(n_k\cdot n_i)=-1/27 .
$$
正四面体的四个顶点方向可以定向到两两点积 $-1/3$，故条件必要。反过来，先将其余每根轴定向成与第一根点积 $-1/3$，三元乘积就迫使其余每对也取负号。对 $m$ 条轴，格拉姆矩阵成为 $(4I-J)/3$，其中 $J$ 为全一矩阵。由半正定性 $m\le4$，并可用正交变换将其映到四面体的 $m$ 个方向。若变换反向，同时反转全部目标代表就得到保向变换，仍指向同一组无向轴。零条或一条轴的情况直接成立。

例如，三根单位向量可有两两点积 $+1/3$，因为其格拉姆矩阵的特征值是 $5/3,2/3,2/3$。其中任何两根都能在某一原生坐标架上实现，三根却无法共用一架。记无向轴的投影为 $P_j=n_jn_j^{\mathsf T}$。三轴读数 $\operatorname{tr}(P_iP_jP_k)$ 恰是上式左端，与给代表选的符号无关。两组的格拉姆行列式分别为 $20/27$（乘积为正）和 $16/27$（乘积为负），而每对投影的重叠均为 $1/9$。

<a id="mirror-native-three-uses-hurwitz-membership"></a>

**在已经标定的旋子坐标系内，怎样检验未知输运是否落在原生门集合中？** `MODEL` 先考虑一手旋子。四条坐标射线与八条半整数射线组成射影赫维茨单位集合 $H$。每次试验复用同一未知单位旋子 $q$ 三次，用三个独立的最大纠缠参考分别制备通道的归一化 Choi 向量。在固定的泡利基下，联合态就是 $q^{\otimes3}$。测量它是否落在十二个原生立方张量 $h^{\otimes3}$ 所张空间的正交补上。

`ARGUED` 写 $x_j=q_j^2$。令上面的正交补事件为告警，其概率为
$$
F(q)=\sum_j x_j\!\!\sum_{\substack{i<k\\i,k\ne j}}(x_i-x_k)^2
=5\sum_jx_j^2-4\sum_jx_j^3-1 .
$$
在二十维对称立方空间中，四个纯立方坐标由坐标单位给出。取半整数代表 $(1,\pm1,\pm1,\pm1)/2$。去掉纯立方分量后，它们的八个符号特征各给一个独立方向。其中四个对应三个不同坐标的单项式，另外四个分别在固定 $j$ 时等权合并三个 $q_i^2q_j$（$i\ne j$）。每组三项在归一化对称基中的系数为 $\sqrt3\,q_i^2q_j$。减去各组均值，余项模平方相加即得第一式；用 $\sum_jx_j=1$ 展开得第二式。若有两或三个坐标非零，就能选到一个 $x_j>0$，使剩余三项中同时含有零与正数。若四项非零，告警为零要求每组三项相等，故四项均为 $1/4$。因此 $F$ 恰在 $H$ 上为零。例如 $q=(1+\sqrt3\,i)/2$ 与恒等的重叠平方也是 $1/4$，方向检验仍以 $3/8$ 的概率告警。

两次调用不足以在任意总体上检验这项性质。均匀抽取 $H$，二阶矩为 $I_4/4$；四阶矩中 $\mathbb E q_i^4=1/8$，$i\ne j$ 时 $\mathbb E q_i^2q_j^2=1/24$，其余项为零。这与单位三维球面在 $\mathbb R^4$ 中的均匀分布有相同的二阶与四阶矩。用 $a=(3+4i)/5$ 左乘整组，即作一次四维正交旋转，矩保持相同，而陪集 $aH$ 与 $H$ 不相交。固定调用次序并保留各中间记录时，$k$ 次普通通道调用的每一结果概率是旋子坐标的 $2k$ 次齐次多项式，由振幅和共轭振幅各贡献 $k$ 个因子。故两个总体在至多两次调用下给出相同的全部观测。

对双侧门可在同三次调用中分别投影左右 Choi 因子，任一手告警就记录下来。即使两手抽样相关，总体告警概率为零也等价于所抽旋转几乎必为原生双侧旋转。有限次无告警的记录仍需给出统计误差。

<a id="mirror-native-choi-prime-harmonics"></a>

**三次旋子调用的告警概率在哪里读到素数幂？** `MODEL` 从居中、宽度为一的泊松零点律抽取一个带符号纵坐标 $\gamma$，总配对权重为 $Z=\sum_{\gamma>0}2/(1+\gamma^2)$，按重数计。指定已标定的单位纯虚轴 $u$，每轮在三个 Choi 探针上复用同一旋子 $q=\cos(s\gamma/2)+u\sin(s\gamma/2)$。记 $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(t\gamma)/(1+\gamma^2)$，坐标轴和体对角轴的平均告警概率分别为
$$
 P_i(s)=\frac{1-M(2s)}4,\qquad
 P_{(i+j+k)/\sqrt3}(s)=\frac{1-M(3s)}9.
$$
将旋子坐标平方代入 $F=5\sum q_j^4-4\sum q_j^6-1$ 即可复算。角度为 $\theta=s\gamma$ 时，沿 $i$ 轴得到 $(\sin^2\theta)/2$，沿体对角轴得到 $(1-\cos3\theta)/9$。后一方向是原生因子 $(1+i+j+k)/2$ 的转轴。延迟扫描要求制备端能绕已标定的轴连续调节角度。[三次调用的 Hurwitz 告警](#mirror-native-three-uses-hurwitz-membership)

`ARGUED` 在 $k=2,3$ 时，相应的曲线为 $(1-M(ks))/k^2$。全谱显式公式给出，对于每个素数幂 $n$，$M'$ 在 $\log n$ 处的右极限减左极限为 $\Lambda(n)/(Z\sqrt n)$。所以在 $s=(\log n)/k$，所测概率的一阶导数**向下跳变**，幅度为 $\Lambda(n)/(kZ\sqrt n)$。其他正延迟处曲线光滑。第一个素数沿坐标轴出现在 $(\log2)/2$，沿体对角轴出现在 $(\log2)/3$。每个有限纵坐标目录给出的都是有限三角多项式，其导数连续。该跳变描述全谱总体均值。[显式公式及导数符号约定](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="mirror-native-complete-common-frame"></a>

**半转与三分之一转混在同一份记录时，如何为两手选择一个共同的观测架？** `MODEL` 将射影单位旋子写成实部与三维虚部。重叠平方 $z=(\operatorname{Re}q)^2$ 为 $1$ 时是恒等。其余原生候选只能是 $z=0$ 的半转与 $z=1/4$ 的三分之一转，把它们的无向轴分别收在 $C,D$。在各类内部合并重合的线。坐标架的三根轴不带标签。

`ARGUED` 整份记录符合一个共同赫维茨坐标架的条件如下。$C$ 内的不同线两两垂直。$D$ 满足[体对角线的二轴及三轴判据](#mirror-native-body-axis-shared-frame)。每对混合轴 $a\in C,\ b\in D$ 都有 $(a\cdot b)^2=1/3$，各代表取单位长。必要性可直接在立方体上读出。

若有两根坐标轴，垂直于它们的第三轴也已确定。任一 $b\in D$ 在前两根轴上的分量平方均为 $1/3$，故第三分量平方也为 $1/3$。若有两根不同的体对角线，选定单位代表 $b,c$ 使 $b\cdot c=-1/3$。令 $u,v$ 分别为 $b+c,b-c$ 的单位方向，$w=u\times v$。由 $b=u/\sqrt3+\sqrt{2/3}\,v,\ c=u/\sqrt3-\sqrt{2/3}\,v$，任何同时符合两项混合约束的单位轴 $a$ 都有 $(a\cdot u)(a\cdot v)=0$。代回可知全部解恰为三条无向线
$$
u,\qquad (v+w)/\sqrt2,\qquad(v-w)/\sqrt2 .
$$
它们就是上述两根体对角线所确定的立方体坐标轴。其余 $D$ 已由三轴判据置于同一个四面体，因而全部相容。最后，若只有一对混合轴，把 $b$ 向 $a^\perp$ 投影并归一为 $v$，另两根坐标轴就是 $(v\pm a\times v)/\sqrt2$。只有一根线时，绕它转动坐标架仍保留全部记录。因此任意一对相容的不同轴就已确定整套无标签原生坐标轴。

对于双侧输运 $LqR^{-1}$，若左右手可各自标定，分别对两份清单使用判据即可。若实验要求两手共用一次空间坐标变换，就对两份清单的并集使用同一判据。例如左手绕 $i$ 半转，右手绕 $(i+j)/\sqrt2$ 半转，各手单独可以标定，合并后两根半转轴的点积平方为 $1/2$，排除了共享原生坐标架。

<a id="mirror-native-acute-triple-frame-distance"></a>

**要把逐对相容的三根轴放进同一个原生坐标架，至少要改动多少观测值？** `MODEL` 取[三轴判据](#mirror-native-body-axis-shared-frame)中两两点积均为 $+1/3$ 的单位代表，组成列矩阵 $N$。用同一旋转后的立方体体对角线拟合三根无向轴，允许多根拟合到同一条对角线。误差取三项弦距平方的平均再开平方，每项允许选取代表符号。其最小值为
$$
\delta=\sqrt{2-\frac{2}{9}\left(2\sqrt2+\sqrt{21+4\sqrt{10}}\right)}
       \simeq0.287049 .
$$
这是单位方向向量上的弦距，采用其他误差定义会改变阈值。

`ARGUED` 选好目标三列及其符号，记为 $D$。展开三项距离平方，最优对齐相当于最大化三个点积之和。奇异值分解给出该和在正交变换下的最大值 $\|ND^{\mathsf T}\|_*$，即奇异值之和。若变换反向，同时翻转三根目标代表可得到同样好的保向旋转。写 $A=N^{\mathsf T}N=(2I+J)/3$，$G=D^{\mathsf T}D$。奇异值的平方可从 $AG$ 的特征值求出。

三根目标线全异时，其三对点积或全负，或恰有一项为负。全负时 $A,G$ 共享特征方向，奇异值之和为 $(\sqrt5+4\sqrt2)/3$。只有一项为负时，负点积所对应两列的指标差向量给出特征值 $8/9$。其余两个特征值的和为 $7/3$，积为 $40/81$，因为 $\operatorname{tr}(AG)=29/9,\ \det A=20/27,\ \det G=16/27$。此时奇异值之和为 $S=(2\sqrt2+\sqrt{21+4\sqrt{10}})/3>2.876$。恰有两根目标线相同时矩阵秩至多为二，$\operatorname{tr}(AG)\le37/9$，故奇异值之和至多为 $\sqrt{74}/3<2.868$。三线重合时至多为 $\sqrt5$。取所有情形中的最大值，便得 $\delta^2=2-2S/3$。若观测仪的均方根弦距误差严格小于 $\delta/2$，围绕该三轴制备与围绕所有共同原生坐标架制备的两个误差区间不相交。

<a id="mirror-native-cyclic-test-three-path-frames"></a>

**观察者能否在没有绝对方向参考时读出三条路径共用坐标架的障碍？** `MODEL` 比较[两两投影重叠都为 $1/9$ 的两组三轴](#mirror-native-body-axis-shared-frame)。其中原生三轴的点积乘积为 $B=-1/27$，另一组为 $B=+1/27$。每次试验对三根轴施加同一个均匀随机空间旋转，并独立公平地选择三条路径各自的转向。架与转向在本轮固定，下轮全部重新抽取。每条路径以相同的三分之一转角作用在一个自旋上。

`ARGUED` 只接触两条路径时，两个模型给出完全相同的通道对分布。因为两根无向轴的夹角相同，可以用保向旋转把一对轴线映到另一对。均匀抽架吸收了这个旋转，独立转向吸收了两个代表的符号变化。因而即使反复测量已接触的两条路径，只要每条经典选择记录在一轮内最多访问两个不同标签，全部观测的概率仍相同。这个结论使用逐轮重抽的协议。

三路各调用一次，用三个已知的最大纠缠自旋对制备 Choi 态。第 $j$ 个态在标量和虚四元数基下是 $\frac12|0\rangle\pm\frac{\sqrt3}{2}|n_j\rangle$。将三份态分别投影到虚部子空间，全部通过的概率为 $27/64$。通过后剩下的是三根轴的纯态直积，各自的符号成为整体相位。令 $V$ 将三个三维系统循环置换，在其不动子空间上测量投影 $(I+V+V^{-1})/3$。由于 $\langle V\rangle=B$，通过选通且投影点击的总概率为
$$
\frac{27}{64}\frac{1+2B}{3}=
\begin{cases}
25/192,& B=-1/27,\\
29/192,& B=+1/27 .
\end{cases}
$$
这个读数只对三个输出施加已知置换。在独立重复中，两种候选的点击率相差 $1/48$，可以由频数区分。保留同一架跨轮标定将改变两路径协议可获得的信息。

<a id="mirror-three-axis-helstrom"></a>

**固定原有三个探针时，怎样用三次调用最准确地判别轴的循环积？** `MODEL` 沿用[循环置换实验](#mirror-native-cyclic-test-three-path-frames)。两种制备的轴 $a,b,c$ 均有两两绝对内积 $1/3$，循环积 $B=(a\cdot b)(b\cdot c)(c\cdot a)$ 分别为 $\pm1/27$，先验各半。每次实验在三路共用一个 Haar 随机空间标架，各路独立等概率选择旋转方向。三路各作用一次于一对独立制备的最大纠缠自旋。方向平均消去标量与虚部之间的非对角项。三个 Choi 输出全在虚部的概率为 $27/64$。其余每个块最多含两条轴，在两种假设下完全相同。

`ARGUED` 全部通过后，测三条自旋一轴态的总角动量 $J$ 和三槽置换的对称类型。可分别改选三条轴的代表方向，使三个内积都等于 $\operatorname{sgn}(B)/3$。此时每个槽置换都由一个正交标架变换实现，若行列式为负则同时翻转三轴。故两种平均态都与 $SO(3)$ 旋转及 $S_3$ 置换对易。三个自旋一的耦合中，$J=0,1,2,3$ 的重数分别为 $1,3,2,1$。全对称三阶张量含 $J=3$ 和一个 $J=1$，全反对称张量含 $J=0$；余下两种 $J$ 各携带一个二维标准置换表示。因此五个联合分块各出现一次，平均态在每块上都是标量。

| 槽置换对称类型 | $J$ | 维数 | 三路通过后的分块概率 |
|---|---:|---:|---|
| 全对称 | 3 | 7 | $1/5-B/15$ |
| 全对称 | 1 | 3 | $1/45+2B/5$ |
| 全反对称 | 0 | 1 | $1/9+B/3$ |
| 混合 | 1 | 6 | $1/9-B$ |
| 混合 | 2 | 10 | $5/9+B/3$ |

将六个置换的期望作全对称和交错平均，得到总权 $(1+1/3+2B)/6$ 和 $(1-1/3+2B)/6$。为分出两个 $J=1$ 块，记 $v_1=(b\cdot c)a,\ v_2=(c\cdot a)b,\ v_3=(a\cdot b)c$。把一个向量与度量张量 $\delta$ 在三个槽位组合，得到通向 $J=1$ 的三个嵌入，其格拉姆矩阵在槽指标上的对角元为三、非对角元为一。用逆矩阵 $I/2-\mathbf1\mathbf1^\mathsf T/10$ 投影，得到总权 $\sum_i\|v_i\|^2/2-\|\sum_i v_i\|^2/10$。其中全对称部分为 $\|\sum_i v_i\|^2/15$。代入 $\|\sum_i v_i\|^2=1/3+6B$ 即得上表。

`CERT` 判为 $B>0$ 的最优点击事件是三路全通过且落在全对称 $J=1$、全反对称 $J=0$ 或混合 $J=2$。这些块恰是正循环积模型比负循环积模型权重更大的块。其余无信息的输出可一概判为负。按 $B<0,B>0$ 的顺序，无条件点击率为 $263/960,295/960$，故等先验成功率为 **$31/60$**。只测原循环投影的最优判决给 $49/96$，差为 $1/160$。逐块选取较大似然已达这三份既定 Choi 输出的 Helstrom 界。数值复核用 $7\times4\times7$ 个 Euler 旋转点作 Haar 积分，直接对角化两个 $27$ 维轴态之差；在上表顺序下得到本征值 $-2/2835,4/405,2/81,-1/81,1/405$，各重数即表中维数。

<a id="mirror-native-redrawn-frame-three-path-law"></a>

**三条路径没有始终共用同一个观测架时，三个联合读数还能认出内在的三轴关系吗？** `MODEL` 对[三路循环实验](#mirror-native-cyclic-test-three-path-frames)的三个标签随机分组，每组使用独立的均匀空间旋转，组内各路共享这个旋转。每路转向仍独立公平，每轮重新制备。三根未转动的轴两两投影重叠均为 $1/9$，固有三元积为 $b_0=\pm1/27$。记 $a$ 为三路同组的概率，$r_{ij}$ 为 $i,j$ 同组的概率，$R=\sum_{i<j}r_{ij}$。

`ARGUED` 记 $P_i$ 为旋转后的无向轴投影。两路同组时 $\operatorname{tr}(P_iP_j)=1/9$，独立抽架则均值为 $1/3$，故两路读数是 $1/3-2r_{ij}/9$。三路同组、只有一对同组、三路分组时，$B=\mathbb E\operatorname{tr}(P_1P_2P_3)$ 的条件均值依次为 $b_0,1/27,1/9$，因为独立均匀轴有 $\mathbb E P_i=I/3$。三类的权重依次是 $a,R-3a,1-R+2a$，于是
$$
27B-3+2R=(3+27b_0)a.
$$

这给出一个精确重合。原生三轴取 $b_0=-1/27$，在三路同组与全分开之间各选一半。另一组三轴取 $b_0=+1/27$，让三路同组及三种恰有一对同组的情形各占四分之一。双方都给出 $r_{ij}=1/2$ 与 $B=1/27$。而且每路普通调用一次时，所有联合读数的分布都相同。独立转向消去每路 Choi 态在标量与虚部之间的交叉项。联合 Choi 态的各块于是只含相应子集的投影矩 $\mathbb E\bigotimes_{i\in S}P_i$ 及固定标量因子。这些矩旋转不变，实坐标指标数为偶数，也在反射下不变。正交群不变张量由指标的两两配对张成。在至多三个投影上，配对收缩只给出常数、两轴重叠或三轴循环积，因为每个投影恰有两个指标。两份投影矩在所有这些配对上的收缩相等，故各块相同。[正交群积分与配对，Collins 与 Śniady](https://arxiv.org/abs/math-ph/0402073)

若能将同一分组分布转移到一个已知原生三轴参考，则参考给出 $a=(27B_{\rm ref}-3+2R)/2$。当 $a>0$ 时，样品有 $b_0=((27B-3+2R)/a-3)/27$。上述标定要求两次制备的分组协议可独立确认相同，仅凭两路边缘读数相等无法确认 $a$ 相同。当 $a=0$ 时，每轮至多有两根轴处于同架，参考和样品的联合数据均与固有三元积无关。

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
