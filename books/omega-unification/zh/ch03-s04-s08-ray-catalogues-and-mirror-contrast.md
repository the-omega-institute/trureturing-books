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

[同一组设置上的两个素数幂回声，能用不同观测切片分开吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-two-delay-prime-four)

<a id="mirror-native-prime-four-square-readout"></a>

[有限组延迟设置能检出分离出来的回声吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-prime-four-square-readout)

<a id="mirror-native-fixed-budget-sharing"></a>

[固定总延迟时能读出哪些标号共享关系？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-sharing)

<a id="mirror-native-fixed-budget-visibility"></a>

[同一总延迟能否校准未知可见度？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-fixed-budget-visibility)

<a id="mirror-native-unordered-delay-splits"></a>

[若可按任意顺序寻址源标号，至少要调几种钟时拆分？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unordered-delay-splits)

<a id="mirror-native-cutoff-mixture-collision"></a>

[固定总预算的四个概率能否分清谱截断变化与共享概率变化？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-mixture-collision)

<a id="mirror-native-cutoff-swap-calibration"></a>

[截断高度和可见度都未知时，还能辨认哪种不对称性？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cutoff-swap-calibration)

<a id="mirror-native-adjacent-cutoff-resolution"></a>

[分辨高处两个相邻截断要付出多少采样代价？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-adjacent-cutoff-resolution)

<a id="mirror-native-randomized-cutoff-drift"></a>

[探测器有漂移时能否区分七对与八对截断？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-randomized-cutoff-drift)

<a id="mirror-native-sequential-cutoff-stopping"></a>

[随机截断检验何时可以提前停止？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-sequential-cutoff-stopping)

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

[随机抽一次卦门和独立抽两次，哪些观测能分清？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-random-channel)

<a id="mirror-native-one-two-fixed-word-two-probes"></a>

[若同一隐藏门字能用两次，还能辨别它由几条指令组成吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-one-two-fixed-word-two-probes)

<a id="mirror-native-optimal-two-query-word-length"></a>

[能否给两个探针联合选择输入，提取隐藏字长留下的全部信息？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-optimal-two-query-word-length)

<a id="mirror-native-three-uses-projective-rotation"></a>

[若要读出隐藏门字实施的整个射影旋转，最少需要几次调用？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-projective-rotation)

<a id="mirror-native-estimate-word-reuse"></a>

[装置偶尔重新抽门时，能把复用频率和字长混合分开量出吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-estimate-word-reuse)

<a id="mirror-native-singlet-redraw-comparison"></a>

[两次抽门可以任意相关时，能以多大把握检出旋转已经改变？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-singlet-redraw-comparison)

<a id="mirror-native-indistinguishable-redraw-populations"></a>

[若把每个槽能做的一次读出都用上，实际改变率的区间还能缩小多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-indistinguishable-redraw-populations)

<a id="mirror-native-unbiased-equal-rotation-rate"></a>

[能否不用预设抽门分布，直接估计两旋转相等的比例？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-unbiased-equal-rotation-rate)

<a id="mirror-native-six-uses-certain-equality"></a>

[要在本次试验中确证两条门字实现同一旋转，最少要调用几次？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-six-uses-certain-equality)

<a id="mirror-native-rh-spectral-gate-score"></a>

[两次零点谐波读数能否检验一条相位路径是否仍符合原生旋子的离散重叠值？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-rh-spectral-gate-score)

<a id="mirror-native-four-uses-overlap-alphabet"></a>

[怎样判定一组未知相位路径是否全都符合三个原生重叠值？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-four-uses-overlap-alphabet)

<a id="mirror-native-body-axis-shared-frame"></a>

[几条只差观测方向的三分之一转路径，何时可以用同一套原生门解释？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-body-axis-shared-frame)

<a id="mirror-native-three-uses-hurwitz-membership"></a>

[在已经标定的旋子坐标系内，怎样检验未知输运是否落在原生门集合中？](ch03-s04-norm-thirty-ray-contrast.md#hub-word-native-three-uses-hurwitz-membership)

<a id="mirror-native-choi-prime-harmonics"></a>

[三次旋子调用的告警概率在哪里读到素数幂？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-prime-harmonics)

<a id="mirror-native-choi-selecting-harmonics"></a>

[一根轴能消去哪几次谐波，怎样读出一次谐波？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-selecting-harmonics)

<a id="mirror-native-choi-fixed-delay-optimum"></a>

[在同一延迟用线性组合恢复基频，最坏误差最小是多少？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-choi-fixed-delay-optimum)

<a id="mirror-native-complete-common-frame"></a>

[半转与三分之一转混在同一份记录时，如何为两手选择一个共同的观测架？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-complete-common-frame)

<a id="mirror-native-acute-triple-frame-distance"></a>

[要把逐对相容的三根轴放进同一个原生坐标架，至少要改动多少观测值？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-acute-triple-frame-distance)

<a id="mirror-native-cyclic-test-three-path-frames"></a>

[观察者能否在没有绝对方向参考时读出三条路径共用坐标架的障碍？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-cyclic-test-three-path-frames)

<a id="mirror-three-axis-helstrom"></a>

[固定原有三个探针时，怎样用三次调用最准确地判别轴的循环积？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-three-axis-helstrom)

<a id="mirror-native-redrawn-frame-three-path-law"></a>

[三条路径没有始终共用同一个观测架时，三个联合读数还能认出内在的三轴关系吗？](ch03-s04-norm-thirty-ray-contrast.md#hub-probe-native-redrawn-frame-three-path-law)

<a id="mirror-three-axis-serial-bell-return"></a>

**让同一个自旋走完三条路径，终点能读出三轴的共同坐标架吗？** `MODEL` 使用[三轴制备](#mirror-native-cyclic-test-three-path-frames)。三根轴 $n_j$ 共同旋转，两个候选制备的每对轴都有 $(n_i\cdot n_j)^2=1/9$。将每个旋子写成 $q_j=c+\epsilon_j h n_j$，其中 $c^2+h^2=1$，$\epsilon_j$ 是独立公平符号。取一个最大纠缠自旋对，将其中一个自旋连续通过三个门，中途直接传递，最后测量是否回到原来的贝尔态。其余控制均已知。

`ARGUED` 记 $z=c^2,\ G_{ij}=n_i\cdot n_j$。给定转向时，返回概率为三门四元数乘积实部的平方。实部展开中，常数项是 $c^3$，三项成对转向系数为 $-ch^2G_{ij}$，三符号项系数的绝对值是 $|h|^3|\det(n_1,n_2,n_3)|$。在八种转向上平均使不同符号项正交，从而
$$
p=z^3+z(1-z)^2\sum_{i<j}G_{ij}^2+(1-z)^3\det G .
$$
取三分之一转 $z=1/4$。共有原生坐标架的三轴给出 $\det G=16/27$ 和 $p=5/16$；两两点积可全取正的三轴给出 $\det G=20/27$ 和 $p=3/8$。两组等先验时，点击就选后一组，未点击就选前一组，正确率为 $17/32$。反转三个门的次序会改变三符号项的符号，公平转向平均后的这个端点概率仍相同。

这个正确率对所指定的整段串联通道和只在端点实施的测量已经最优。共同均匀旋转使总旋子的虚部各向同性，平均共轭通道可按四个泡利操作的概率 $p,(1-p)/3,(1-p)/3,(1-p)/3$ 实现。掷出泡利标签后的操作在两个候选制备下相同，故任何端点实验的可分辨度都受这两份标签分布的全变差限制。用贝尔对读出可达到此界。它也给出了改变探针走法后的具体增益：此前[三份独立 Choi 探针](#mirror-three-axis-helstrom)的最佳等先验正确率是 $31/60$。

<a id="mirror-three-axis-adaptive-success"></a>

**在三次调用之间控制探针，能把串联自旋读出的成功率提高多少？** `MODEL` 沿用[三轴实验](#mirror-three-axis-serial-bell-return)，三个带标签的自旋通道各可调用一次。轴点积之积 $B=\pm1/27$ 的两种制备等先验，共享按 Haar 测度抽取的空间标架，每个门独立等概率选取转向。允许任意输入、辅助量子存储、中途量子操作和测量，以及末端判决。每轮调用具有确定的时间次序。两个假设下标签均可交换，依经典测量结果选择下一个未用标签，等价于对未用时隙重命名。门序的相干叠加需要另立模型。

`CERT` 记单轮最优成功率为 $p_*$。有理证书给出
$$
\frac{112682188401179}{210000000000000}\ \le p_*\le\
\frac{214632771581}{400000000000}.
$$
区间宽度小于 $8\times10^{-8}$。其下端已比只读取串联末端的 $17/32$ 高出 $0.00533$ 以上。

`ARGUED` 以 $Y_3X_3Y_2X_2Y_1X_1$ 排列六个量子位，$Y_i$ 为输出，$X_i$ 为输入。令 $\Delta$ 是两种制备的平均**未归一化** Choi 算子之差，轴点积之积为正的制备列在前。判决器的两个正算子 $E,F$ 满足 $E+F=I_{Y_3}\otimes S_2$、$\operatorname{Tr}_{X_3}S_2=I_{Y_2}\otimes S_1$、$\operatorname{Tr}_{X_2}S_1=I_{Y_1}\otimes S_0$ 和 $\operatorname{Tr}S_0=1$。每个这样的判决器均可实现，成功率为 $(1+\operatorname{Tr}E\Delta)/2$。取 $U\succeq0,\ U\succeq\Delta$、$\operatorname{Tr}_{Y_3}U\preceq I_{X_3}\otimes V$、$\operatorname{Tr}_{Y_2}V\preceq I_{X_2}\otimes W$ 和 $\operatorname{Tr}_{Y_1}W\preceq uI_{X_1}$，沿三个约束依次取迹即得成功率上界 $(1+u)/2$。[判决器的实现与归一化，定理 12](https://arxiv.org/abs/0904.4483)

在书库中运行 `python3 books/omega-unification/replay/three-axis-comb-certificate.py` 即可复算。程序用六个轴指标 $(a,a,b,b,c,c)$ 的十五种配对构造 $\Delta$。若三对都连接不同轴，配对张量与两种制备的轴矩之差收缩得 $2/27$，其余为零。Haar 平均给出偶阶各向同性张量，位于这些配对张量的线性张成空间，故各收缩值决定该张量。对两个转向取平均后，每个门的单位四元数虚部扇区权重为 $3/4$，故三门因子为 $27/64$。程序以整数消元核查有理判决算子及对偶约束余量的正定性。[复算程序](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-comb-certificate.py) · [整数证人数据](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-comb-witness.json)

<a id="mirror-three-axis-parallel-success"></a>

**把三个并行输入纠缠起来，能否达到串联探针的识别率？** `MODEL` 使用相同的[三个带标签门和等先验制备](#mirror-three-axis-adaptive-success)。在调用前，将三个输入与任意参考系统联合制备，末端对三个输出和参考系统作一次联合测量。`CERT` 最优成功率恰为 $101/192$，比三个独立纠缠对的最优值 $31/60$ 高出 $3/320$。将一个门的输出送入下一个门即能达到 $17/32$，比所有并行制备的最优值再高 $1/192$。

`ARGUED` 在 Choi 算子之差 $\Delta$ 中，将三个输出量子位排在三个输入量子位之前。令 $P_s=\frac16\sum_{\pi\in S_3}U_\pi$ 投影到输入的对称子空间，$P_m=I-P_s$ 的秩为四。在判决器的转置约定下，并行判决算子满足 $0\preceq E\preceq I_{\rm out}\otimes\rho$，其中 $\rho$ 是输入密度算子。点击概率之差至多为 $\operatorname{Tr}[(I_{\rm out}\otimes\rho)\Delta_+]$，而
$$
\operatorname{Tr}_{\rm out}\Delta_+=\frac{7}{480}P_s+\frac5{96}P_m.
$$
故最大点击差至多为 $5/96$。制备 $P_m/4$ 的一个纯化。在除以四之前，压缩算子 $(I_{\rm out}\otimes P_m)\Delta(I_{\rm out}\otimes P_m)$ 的正本征值为 $1/240,1/36,1/12$，重数分别为 $10,3,1$。加权和除以四恰为 $5/96$，投影至正本征空间即达到此值。等先验成功率为 $(1+5/96)/2=101/192$。

有理复算可取 $\Delta$ 的不同本征值集合 $S=\{-1/24,-1/420,0,1/120,1/30,1/12\}$。对每个 $a\in S$，将 $\prod_{b\in S\setminus\{a\}}(\Delta-bI)/(a-b)$ 作用于单位矩阵，所得投影按 $\max(a,0)$ 加权求和，即得 $\Delta_+$，其输出偏迹如上。压缩矩阵另有两个本征值 $-5/144$ 和 $0$，重数为 $6$ 和 $44$，用同一插值对各投影取迹可得重数。[精确 Choi 矩阵的构造](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-comb-certificate.py)

<a id="mirror-three-axis-two-stages"></a>

**若只在两批门之间控制一次，应把两个并行门放在前还是放在后？** `MODEL` 将[三轴实验](#mirror-three-axis-adaptive-success)的三次普通门调用分到两个时刻。同批的门各有独立输入端口，在任一输出可用之前备好这一批的联合输入。两批之间可以保留量子存储，并施加任意量子操作和测量。两种调度的随机公共标架及各门独立转向具有相同分布。

`CERT` 将有理证书向外舍入，得等先验单轮成功率的区间。

| 第一批门数 | 第二批门数 | 最优成功率 |
| --- | --- | --- |
| 2 | 1 | $[0.5365818493,\ 0.5365819181]$ |
| 1 | 2 | $[0.5336671926,\ 0.5336672511]$ |

两个并行门先行，成功率严格高出 $0.00291459$ 以上。这种调度可在 $8\times10^{-8}$ 以内逼近一般[三阶段上界](#mirror-three-axis-adaptive-success)。两门先行的最优值与允许三个阶段的最优值是否严格相等，仍待确定。

`ARGUED` 将每批量子位合成一个输入寄存器和一个输出寄存器。依时间先后，两批寄存器维数 $(d_1,d_2)$ 分别为 $(4,2)$ 或 $(2,4)$。按 $Y_2X_2Y_1X_1$ 排列，判决算子及辅助算子满足 $E+F=I_{Y_2}\otimes S$、$\operatorname{Tr}_{X_2}S=I_{Y_1}\otimes R$、$\operatorname{Tr}R=1$。对偶上界采用 $U\succeq0,\ U\succeq\Delta$、$\operatorname{Tr}_{Y_2}U\preceq I_{X_2}\otimes V$ 和 $\operatorname{Tr}_{Y_1}V\preceq uI_{X_1}$。两个算例只需更换寄存器分组。在书库中运行 `python3 books/omega-unification/replay/three-axis-two-stage-certificate.py`，即可用整数消元核验两种可行判决器及两个上界。[复算程序](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-two-stage-certificate.py) · [整数证人数据](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-two-stage-witness.json)

<a id="mirror-serial-bell-prime-aliases"></a>

**素数幂重叠能否消除或反转串联 Bell 概率差的斜率跳变？** `MODEL` 对锐角三元组和原生三元组使用同一种三次旋转串联的端点测量。每轮抽取同一个带符号的泊松零点纵坐标 $\gamma$，三次旋转的角度均为 $s\gamma$，转向分别独立公平选取。令 $z=\cos^2(s\gamma/2)$，两个 Gram 行列式之差为 $4/27$。因此，锐角制备的 Bell 回返概率减去原生制备的回返概率为 $\Delta(s)=(4/27)\mathbb E\sin^6(s\gamma/2)$。由六次幂公式得到
$$
 216\Delta(s)=10-15M(s)+6M(2s)-M(3s),
$$
其中 $M$ 为宽度为一的归一化零点余弦均值。[串联 Bell 回返](#mirror-three-axis-serial-bell-return) · [三次登记切割的六次幂恒等式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-shared-spectral-draw)

`ARGUED` 对全谱记 $J(s)=\Delta'(s+)-\Delta'(s-)$。谐波 $M(ks)$ 在 $ks=m\log p$ 处的斜率跳变为 $k\log p/(Zp^{m/2})$。由整数唯一分解，每个可能的跳变位置都唯一写成 $s=(a/b)\log p$，其中 $p$ 为素数，$a,b$ 是互素正整数，$b=1,2,3$。令 $y=p^{-a/2}$，总跳变如下。

| 最简分母 $b$ | 有贡献的谐波次数 | $72ZJ(s)/\log p$ |
|---|---|---:|
| $1$ | $1,2,3$ | $-y(5-4y+y^2)$ |
| $2$ | $2$ | $4y$ |
| $3$ | $3$ | $-y$ |

只有次数可被 $b$ 整除的谐波有贡献。在 $\log p$ 的整数倍处三项同时重合，而 $5-4y+y^2=(2-y)^2+1$ 保证总跳变严格向下。在 $s=(\log n)/2$，若整数 $n>1$ 为素数的奇数次幂，则跳变向上。若为素数的偶数次幂，则向下。其余整数处跳变为零。取 $n=2,4,6$ 就能看到全部三种情况，且概率差 $\Delta$ 始终非负。有限谱前缀给出解析函数，其导数跳变为零。[泊松显式公式及斜率约定](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="mirror-serial-bell-spectrum-inversion"></a>

**串联 Bell 概率差能否确定原来的零点余弦均值？** `ARGUED` 在多种延迟下分别使用同一对路径制备，并保持其谱律。写 $G(s)=1-M(s)$，定义 $Tf(s)=(2/5)f(2s)-(1/15)f(3s)$，则实测概率差满足 $G=(72/5)\Delta+TG$。在有界函数上有 $\|T\|_\infty\le7/15$，而 $0\le G\le2$。反复代入，按延迟加倍和变为三倍的次数收集各项，便得到对每个 $s>0$ 均成立的公式
$$
 G(s)=\frac{72}{5}\sum_{j,k\ge0}
 \binom{j+k}{j}\left(\frac25\right)^j
 \left(-\frac1{15}\right)^k\Delta(2^j3^k s).
$$
在这些延迟测得的串联概率差唯一确定有界解。全谱和有限目录均适用这一反演。[串联 Bell 概率差的三项谐波](#mirror-serial-bell-prime-aliases)

若只保留 $j+k<h$，其中 $h$ 为正整数，便恰好使用 $h(h+1)/2$ 种不同延迟，最长为 $3^{h-1}s$。遗漏量为 $T^hG$，其绝对值至多为 $2(7/15)^h$。若每个 $\Delta$ 的测量误差至多为 $\eta$，总误差则至多为
$$
 2(7/15)^h+27\bigl(1-(7/15)^h\bigr)\eta .
$$
有限和的系数绝对值之和为 $(72/5)\sum_{\ell<h}(7/15)^\ell$。由唯一分解，各项所用延迟互异，允许每个读数的加性误差分别取值时，使其符号与系数符号相同即可达到该噪声项。无穷线性反演的相应放大因子为 $27$。每个差由两个概率相减得到，若两项概率各有至多 $\varepsilon$ 的误差，可取 $\eta=2\varepsilon$。

<a id="mirror-serial-bell-three-prime-readings"></a>

**有限延迟的测量能否区分向上跳变、向下跳变和零跳变？** `CERT` 对全谱的串联 Bell 试验，取 $n=2,4,6$、中心 $s_n=(\log n)/2$、步长 $h=0.001$。在每个中心附近用两种路径制备，分别估计 $s_n-h,s_n,s_n+h$ 三处的 $\Delta$。记
$$
 Q_n=\frac{\Delta(s_n+h)-2\Delta(s_n)+\Delta(s_n-h)}h .
$$
若延迟经精确标定，每个中心的六项概率估计各有至多 $10^{-5}$ 的绝对误差，则观测所得 $Q_2>0.2$、$Q_4<-0.2$、$|Q_6|<0.2$。[素数幂斜率分类](#mirror-serial-bell-prime-aliases)

在误差估计中，所有谐波自变量 $k(s_n\pm h)$、$1\le k\le3$ 均在 $0.34$ 与 $2.70$ 之间。在相应各区间内遇到的素数幂对数都恰好位于中心。$n=2$ 时仅 $k=2$ 遇到 $2$，$n=4$ 时三个谐波分别遇到 $2,4,8$，$n=6$ 时没有素数幂。在这些原子以外，宽度为一的显式公式与 $0.0458<Z<0.04614$ 给出
$$
 |M''|\le1+\frac{2\cosh(1.35)+(1-e^{-0.68})^{-1}}{0.0458}<140 .
$$
因此中心两侧的开区间上均有 $|\Delta''|<(15+6\cdot4+9)140/216<32$。积分两侧的单侧 Taylor 余项可知，计入测量误差前有 $|Q_n-J(s_n)|<32h$。六个概率误差再贡献至多 $8\cdot10^{-5}/h=0.08$。精确跳变分类给出 $J(s_2)>0.590$、$J(s_4)<-0.394$、$J(s_6)=0$，从而得到上述三个读数阈值。[局部显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [归一化常数界](#mirror-native-paired-heights-at-log-four)

<a id="mirror-three-axis-four-call-frame-calibration"></a>

**能否用样品自身判定三条路径有多少次共用坐标架？** `MODEL` 沿用[随机分组观测架](#mirror-native-redrawn-frame-three-path-law)。记 $a$ 为三路同组的概率，$r_{ij}$ 为两路同组概率，$R=\sum_{i<j}r_{ij}$。各轮重新抽分组与各组的均匀旋转；同一轮重复调用同一标签时，旋子和转向都固定。原来每两根轴的点积平方是 $1/9$，其内在三元积 $b_0$ 为 $+1/27$ 或 $-1/27$。

`ARGUED` 将第一路调用两次，另两路各调用一次。四份独立的 Choi 探针全通过虚部筛选的概率为 $81/256$。在通过的试验中，把第一路的两个副本分别与第二路和第三路作交换测量。两次交换本征值之积的条件均值，等于旋转后单位轴的统计量
$$
K=\mathbb E[(n_1\cdot n_2)^2(n_1\cdot n_3)^2].
$$
在三路同组、仅 $12$ 同组、仅 $13$ 同组、仅 $23$ 同组、全部分开的情形中，五个均值依次为 $1/81,1/27,1/27,11/135,1/9$。第四项用到均匀轴 $u$ 的四阶球面矩 $\mathbb E[(u\cdot v)^2(u\cdot w)^2]=(1+2(v\cdot w)^2)/15$，其中 $v,w$ 为单位轴。将五个条件均值按分组概率相加即得
$$
32a=405K-45+30(r_{12}+r_{13})+12r_{23}.
$$
两路交换读数已经给出各 $r_{ij}$。其余四种分组的概率随之确定：只共享 $ij$ 的概率是 $r_{ij}-a$，全分开是 $1-R+2a$。当 $a>0$ 时，原有循环读数 $B$ 给出 $b_0=((27B-3+2R)/a-3)/27$。当 $a=0$ 时，各组最多容纳两条路径；即使反复调用同一轮的固定门，两个内在三轴制备的完整通道分布仍相同。

对任意分组律，识别全部五个分组概率所需的最小最坏情形单轮调用上限是四次。三路同组概率 $a>0$ 时，这些读数连同循环读数还确定内在三元积 $b_0$。在 $a=0$ 这一层，任意调用次数下两个 $b_0$ 的完整数据分布相同。前述重合制备的 $r_{ij}$ 都是 $1/2$，原生与锐角两组的 $K$ 却分别为 $5/81$ 和 $17/405$。若每轮至多调用三次，访问全部标签的记录每路恰用一次，已由联合 Choi 态重合覆盖。只访问两个或一个标签时，抽到的通道本身就有相同的联合分布，重复调用也保持相同。对依赖早期结果的选择可按整条标签次序分别计算未归一化记录概率。四次调用方案从多轮读数中识别五个分组概率。单轮的带符号交换读数有抽样波动。

<a id="mirror-three-axis-rare-frame-sample-cost"></a>

**三路共架的比例很小时，判定内在三轴关系要观察多少轮？** `MODEL` 使用[四次调用的自行标定](#mirror-three-axis-four-call-frame-calibration)，各轮独立，只在轮间传递经典记录。设全共享比例满足 $a\ge a_0>0$。令 $S$ 为均匀选一对标签时的投影重叠均值，$K$ 为均匀选择重复标签时的四次交换乘积均值，$B$ 为三路循环积均值。这三项都在相应的虚部筛选通过后读取；$B$ 可测循环置换的厄米实部。

`ARGUED` 将自行标定式对三个重复标签平均，代入 $R=9/2-27S/2$，得到不含除以 $a$ 的判定量
$$
3+108S+864B-1215K=32a(27b_0).
$$
固有循环积 $b_0=\pm1/27$，故左端符号就是待测符号。若三个样本均值的误差均不超过 $e<32a_0/2187$，判定正确。每个通过的读数都在 $[-1,1]$ 内，每种设置取得 $n$ 个通过样本时，三项中任一均值超出该误差的概率至多为 $6\exp(-ne^2/2)$。各设置的通过率至少为 $81/256$，每个通过样本所需的平均制备次数有固定上界。

对于固定的目标误判率，$a_0^{-2}$ 的试验数量级有相应下界，即使每轮允许量子辅助和经典反馈。取子模型：以概率 $a=a_0<1$ 让三根轴同架，否则给它们独立均匀的架。设三种条件记录律为 $s_+,s_-,p_0$，分别表示两种固有循环的全共享试验和全独立试验。在至多四次普通调用的一轮中，若记录的标签次序只访问两条或更少路径，则 $s_+=s_-$。若访问三条，调用数的分配是 $1+1+1$ 或 $2+1+1$ 的排列。在这些记录上有 $s_\pm\le144p_0$。

为验证这个支配界，将同一标签的 $k$ 份归一化 Choi 向量记作 $v=q^{\otimes k}$，并令 $\mu_k=\mathbb E vv^*$ 为均匀转架后的矩。旋转在轨道上传递，$v^*\mu_k^+v$ 是常数，其中 $+$ 取支撑上的逆。取均值即知该常数等于 $\operatorname{rank}\mu_k$，故 $vv^*\le(\operatorname{rank}\mu_k)\mu_k$。一次的秩为 $4$，两次的秩至多为 $9$，后者因为 $q_0^2=1/4$ 且 $\sum_{i=1}^3q_i^2=3/4$ 给出一条对称二次关系。逐标签相乘并施加该标签次序的正检验算子，得到 $9\cdot4\cdot4=144$，其中已计入本轮各步的中间记录。

于是单轮两份混合律 $p_\pm=(1-a)p_0+a s_\pm$ 满足 $\mathrm{KL}(p_+\Vert p_-)\le\chi^2(p_+\Vert p_-)\le288a^2/(1-a)$：在有差异的记录上用 $(s_+-s_-)^2\le s_+^2+s_-^2$ 和上述支配界，再对全部记录积分即可。对轮间经典记录用相对熵链式法则和 Pinsker 不等式，等先验平均误判率至多为 $\delta<1/2$ 至少需要 $(1-a)(1-2\delta)^2/(144a^2)$ 个独立制备。此处轮数上界指固定实验轮数，下界允许按以往的经典记录选择下一轮的测量。

<a id="mirror-three-axis-fixed-trial-frame-sign"></a>

**若实验必须在预定轮数内结束，三种探针该各做多少次？** `MODEL` 使用[共架稀少时的符号判定量](#mirror-three-axis-rare-frame-sample-cost)。保留包括筛选未通过在内的每一轮。对两路交换、三路循环置换实部、四路交换乘积的设置，都在筛选未通过时记零。三份独立样本的均分依次记为 $\bar X_2,\bar X_3,\bar X_4$。通过率依次为 $9/16,27/64,81/256$，故原来的判定量由
$$
D=3+192\bar X_2+2048\bar X_3-3840\bar X_4
$$
无偏估计，其均值为 $32a(27b_0)=\pm32a$。选择 $D$ 的符号作为决定，恰好为零时可随机选。

`ARGUED` 三个原始分数的取值区间长度依次为 $2,3/2,2$，因为循环置换的实部本征值为 $1$ 或 $-1/2$。乘权后的区间长度为 $384,3072,7680$。对独立样本应用 Hoeffding 界，指数分母中出现三项长度平方分别除以各自轮数的和。固定总轮数时由柯西–施瓦茨不等式，轮数按长度之比 $1:8:20$ 分配使该和最小。取 $N=29m$，分别做 $m,8m,20m$ 轮，单侧误判概率至多为
$$
\exp\!\left(-\frac{2N(32a)^2}{(384+3072+7680)^2}\right)=\exp(-Na^2/60552).
$$
按排定方案全部执行时共调用未知门 $106m$ 次。这个分配优化的是给定制备轮数下的量程界。

<a id="mirror-native-parallel-angle-comparator"></a>

**两段短弧的先后次序只产生很小的相对转角时，观察者能否确定地分辨它们？** `MODEL` 观察者可并行调用两个固定的单自旋通道 $U,V$ 各 $N$ 次。两份制备或者给出同一射影旋转，或者满足已标定的 $|\operatorname{tr}(U^\dagger V)|/2=\cos\theta$，其中 $0<\theta\le\pi/2$ 是相对空间转角的一半。转轴未知，允许在两组调用之间预先制备纠缠态，再对全部输出作一次联合测量。

`ARGUED` 在每组 $N$ 个自旋中取总自旋 $j$ 的一份表示，将两组制备为这一表示的归一化单态。在 $U,V$ 作用后返回原单态的振幅为相对旋转在该表示的归一化迹
$$
f_{2j}(\theta)=\frac{\sin((2j+1)\theta)}{(2j+1)\sin\theta}.
$$
这是因为共同旋转保持单态，一侧约化态为 $I/(2j+1)$。在正迹代表上写上式即可；换代表时同一组 $N$ 次调用的所有振幅都乘同一符号。令 $N=\lceil\pi/\theta\rceil-1$。若 $(N+1)\theta=\pi$，最高自旋 $N/2$ 的单态就使两种可能的输出正交。否则 $N\ge2$ 且 $f_N<0<f_{N-2}$。将自旋 $N/2$ 和 $(N-2)/2$ 的两种单态作相干叠加，前者权重为 $f_{N-2}/(f_{N-2}-f_N)$。两个子空间均保持不变，测量返回初态时，两个相对旋转表示的振幅恰好相消。同门时返回概率为一，指定相对角时为零。

这是允许任意未知轴的普适并行比较器所需的最小单侧次数。固定一侧为恒等，另一侧调用 $k$ 次，设两侧初态与辅助系统均已纯化。确定区分要求非零角的每个轴方向都使输出与恒等输出正交。对旋转轴均匀平均，这个内积是 $f_k,f_{k-2},\ldots$ 的凸组合，权重即各自旋子空间中的初态概率。当 $(k+1)\theta<\pi$ 时，各项严格为正。另一侧交换角色可得相同下界。作为算例，绕两条正交轴各走 $\pi/3$ 再比较两种次序，有 $\cos\theta=7/8$，上述通用方案每侧六次。最高自旋的叠加权重为有理数 $6832/10095$。

对夹角为 $\beta$ 的两条轴，各走小空间转角 $t$。交换两段的先后次序给 $\theta=2\arcsin(\sin^2(t/2)|\sin\beta|)$，取 $t$ 足够小。固定 $|\sin\beta|>0$，得到 $N\sim 2\pi/(t^2|\sin\beta|)$。若改用彼此独立的正序与待测 Choi 态，单次交换测量的反序告警概率仅为 $\sin^2\theta/2\sim t^4\sin^2\beta/8$。这个次数比较使用同一门字在各次调用中稳定复现的假设。

<a id="mirror-singlet-fejer-harmonic-difference"></a>

**同一延迟下，相邻的单态自旋阶数能恢复哪一项零点谐波？** `MODEL` 比较恒等旋转与 $q_\gamma=\cos(s\gamma/2)+i\sin(s\gamma/2)$。每轮在旋子一侧的全部 $N$ 次调用中复用同一泊松带符号纵坐标 $\gamma$。制备并检验两侧自旋 $N/2$ 表示之间的单态，记平均回返概率为 $P_N(s)$，令 $M(t)=\mathbb E\cos(t\gamma)$。相对旋转在此表示下的对角相位为 $e^{i(N/2-j)s\gamma}$，其中 $0\le j\le N$。将归一化相位和取模平方，按下标差 $k$ 计数，得到 Fejér 权重
$$
 A_N=(N+1)^2P_N=(N+1)+2\sum_{k=1}^N(N+1-k)M(ks).
$$
定义 $P_0=A_0=1$、$A_{-1}=0$。对三角形权重作二阶差分，对每个 $N\ge1$ 得 $2M(Ns)=A_N-2A_{N-1}+A_{N-2}$。对归一化为总概率一的有限零点目录，同一恒等式也成立。[自旋单态回返振幅](#mirror-native-parallel-angle-comparator)

`ARGUED` 若每项所测概率的加性误差绝对值至多为 $\varepsilon$，此反演的最大误差为 $C_N\varepsilon$，其中 $C_1=2$、$C_2=17/2$，$N\ge3$ 时 $C_N=2N^2+1$。这些常数是所测概率系数的绝对值之和，零次调用的读数精确已知。若一个仿射恒等式要求对全泊松零点律的所有延迟都成立，则再添加有限多个同延迟阶数也不能降低系数绝对值之和。事实上，$1,M(s),\ldots,M(Ks)$ 作为正延迟的函数线性无关。最高的非常数谐波是唯一在 $(\log2)/K$ 处发生斜率跳变的一项。由高阶向低阶递推，任何恒为零的组合中各项系数都须为零。因此由三角形公式，反演中各阶系数均唯一，常数项由 $P_0$ 固定。[全谱斜率跳变](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="mirror-singlet-positive-law-minimax"></a>

**相位概率律的正性或非线性处理，能否改善同一延迟的最坏误差？** `ARGUED` 固定非零延迟，允许共用相位服从圆上任意偶概率律。各阶单态回返均可测量，每项回返概率分别允许至多 $\varepsilon$ 的绝对误差。当 $N\ge3$、$0<\varepsilon\le1/[4(3N^2+2)]$ 时，估计第 $N$ 个余弦矩的最小最坏误差恰为 $(2N^2+1)\varepsilon$，允许非线性估计也一样。上界由[三个相邻阶数](#mirror-singlet-fejer-harmonic-difference)给出。

从圆周均匀相位律出发，其第 $j$ 阶回返为 $1/(j+1)$。令 $d_N=d_{N-2}=\varepsilon$、$d_{N-1}=-\varepsilon$，其余 $d_j=0$。写 $D_j=(j+1)^2d_j$，对 $k\ge1$ 令 $b_k=(D_k-2D_{k-1}+D_{k-2})/2$，负下标的 $D_j$ 延拓为零。只有 $k\le N+2$ 各项可能非零。两个偶密度
$$
 \frac{1\pm2\sum_{k=1}^{N+2}b_k\cos(k\theta)}{2\pi}
$$
均已归一化，且由 $2\sum_k|b_k|\le4\varepsilon(3N^2+2)\le1$ 知它们处处非负。由余弦正交性，二者的余弦矩分别为 $\pm b_k$。用三角形权重对二阶差分求和即恢复 $D_j$，故两种相位律在所有阶数的回返概率与均匀律之差恰为 $\pm d_j$。均匀律的整组读数与两者同时相容，而二者的第 $N$ 个余弦矩分别为 $\pm(2N^2+1)\varepsilon$。该下界针对允许任意偶相位律的未知制备。零点目录确定时，其余弦矩也可直接按目录权重计算。

<a id="mirror-singlet-fejer-prime-scaling"></a>

**提高自旋阶数并缩短每次调用的延迟，素数幂折点怎样变化？** `ARGUED` 先固定阶数 $N\ge1$。使用[冻结的临界线定理](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)，取居中、宽度为一的带符号全谱 $M=F_1$，其中 $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ 为按重数计的总配对权重。在 $s=(a/b)\log p$ 处，单态回返概率的斜率右极限减左极限为
$$
 J_N(s)=\frac{2b\log p}{(N+1)^2Z}
 \sum_{\ell=1}^{\lfloor N/b\rfloor}\ell(N+1-b\ell)p^{-a\ell/2},
$$
其中 $p$ 为素数，$a,b$ 为互素正整数。只有次数 $k=b\ell$ 的谐波在这里遇到素数幂，各项均为正，该式列尽正延迟上的所有跳变。首个折点在 $s=(\log2)/N$，斜率跳变为 $2N\log2/((N+1)^2 Z\sqrt2)$。[单态谱权重](#mirror-singlet-fejer-harmonic-difference) · [全谱素数幂跳变](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

现在固定 $x=(N+1)s>0$ 并令 $N$ 增大。由 $M$ 的连续性，归一化的 Fejér 加权和是收敛的黎曼和，得到
$$
 H(x)=\lim_{N\to\infty}P_N(x/(N+1))
 =2\int_0^1(1-u)M(xu)\,du
 =\frac{2}{x^2}\int_0^x(x-t)M(t)\,dt.
$$
因此 $(x^2H)''=2M$，$H$ 在正延迟上有连续的二阶导数。对于素数幂 $n$，$H$ 在 $x=\log n$ 处的三阶导数右极限减左极限为 $2\Lambda(n)/(Z\sqrt n\,(\log n)^2)$。在两侧的开区间分别对 $x^2H$ 求导，再用低阶导数的连续性，即得该式。有限阶的首个折点在 $x=(1+1/N)\log2$，转换为 $x$ 坐标后，其一阶导数跳变为 $2N\log2/((N+1)^3 Z\sqrt2)$。极限中的三阶导数读数由积分公式给出。若仅使用有限零点目录，同一积分在 $x>0$ 光滑。

<a id="mirror-native-third-turn-order-reference"></a>

**同一对原生门先后对调，终点何时能读出拼接次序？** `MODEL` 固定同一手的两条不同体对角线，绕各线走一个三分之一转。记两个单位旋子为 $A,B$，比较编译所得的代数乘积 $AB,BA$，先走 $B$ 再走 $A$ 得到 $AB$。这里读出单量子比特因子。通道的归一化 Choi 内积在固定泡利基中等于两个单位四元数的实内积，换代表的符号不影响其绝对值。

`ARGUED` 一般地，若两腿的空间转角为 $\alpha,\beta$，单位轴为 $n,m$，则
$$
\langle AB,BA\rangle
=1-2\sin^2(\alpha/2)\sin^2(\beta/2)\bigl(1-(n\cdot m)^2\bigr).
$$
两个乘积的实部相同。其虚部之差为 $2\operatorname{Im}(A)\times\operatorname{Im}(B)$，由两单位向量的弦距公式即得上式。原生三分之一转有 $\sin^2(\alpha/2)=\sin^2(\beta/2)=3/4$，不同体对角线满足 $(n\cdot m)^2=1/9$，代入恰得零。因此，若两门的方向与转向已经相对于实验室标定，给未知门字调用一次就可用一对正交 Choi 态识别这两种次序。在两条正交轴上各走半转，上式反而取 $-1$；此时射影通道相同，符号留在旋子提升上。

若在两个假设下使用相同的有向门对抽样律，再独立抽一个未记录的均匀空间转架共同作用在这对门上，然后只给观察者编译后的一个词，$AB$ 与 $BA$ 甚至具有完全相同的随机通道律。给定原门，它们的实部及虚部长度逐项相同，而均匀转架把任一非零虚部的方向变为均匀。重复调用那个固定的编译词也只是在探测同一分布。若另给一个由本轮同一对有向门生成的 $AB$ 参考，各调用参考与样品一次，两个 Choi 输出的反对称投影在次序相同时永不点击，反序时则以 $(1-|\langle AB,BA\rangle|^2)/2=1/2$ 点击。这里的参考保留了两路共同的坐标架与转向。 若允许把输入跨两个词制成[自旋单态](#mirror-native-singlet-redraw-comparison)，同一组调用的单态返回概率就是 $|\langle AB,BA\rangle|^2$；在本例中，一次匹配参考与一次样品调用已能确定地区分同序与反序。

<a id="mirror-native-order-class-bit-reference"></a>

**若观察者多记一比特，能把反序检出率提高多少？** `MODEL` 使用[同轮的正序参考与未知次序样品](#mirror-native-third-turn-order-reference)，每个词各以一个独立的最大纠缠探针调用一次。两门的体对角线不同，原转向独立公平，坐标架共同均匀转动。正序与反序的 Choi 向量记作 $q,r$，有 $q\cdot r=0$。保留原有三分之一转的正实部代表，其乘积的实部 $c$ 在两种次序下相同，等概率为 $0$ 或 $1/2$。要求测量在次序相同的输入上绝不告警。

`ARGUED` 给定 $c=1/2$，同序态为 $q\otimes q$，其中 $q=(1/2,\sqrt3\,n/2)$，$n$ 遍历单位球面。它们张成十维对称空间中的九维子空间。的确，沿一条方向及反向取差给出三个一次球面坐标；无迹二次型给出五个独立方向；剩下一项为常数。唯一缺失的对称方向为
$$
w=\frac{3|00\rangle-\sum_{j=1}^3|jj\rangle}{\sqrt{12}},
$$
这里 $|0\rangle$ 为标量 Choi 基向量。反序态在反对称子空间的权重是 $1/2$。又因 $q_0r_0=1/4$ 且虚部内积为 $-1/4$，它在 $w$ 上的权重为 $1/12$。同时读取这两个正交事件就以 $7/12$ 的概率检出反序。零误报测量必须消去同序态的整个张成空间，这个数已经最优。

给定 $c=0$ 时，两旋子纯虚，同序态张成三维轴空间的整个对称平方，最佳检出率为 $1/2$。若两个类别都可能出现却没有类别记录，纯虚同序态在 $w$ 上有非零分量，两类同序态合起来张满十维对称空间，于是同一测量的最佳无误报检出率也是 $1/2$。若记忆留存本轮的类别比特，就可逐类选择测量，平均达到 $(7/12+1/2)/2=13/24$。这些最优值均针对上述两个固定 Choi 探针及共同转架的实验。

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
