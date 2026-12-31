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
### 粗刻度能保留高度阈值吗？ {#ou-gate-spread-rounded-grid}

`MODEL / ARGUED` 为了从射线读数恢复个别零点的高度，在六素数高斯射线实验中按重数等权抽取一个正 ζ 零点纵坐标，在整数截止 $n$ 处记 $U=\gamma/n$，只读取格号 $\lfloor(S_b(\gamma)-D_n)/h_n\rfloor$。在截高 $n$，风险是根据格号预测 $U$ 的最小期望平方误差。估计者知道截高、按重数加权的目录、格宽及该实验的偏移律；在记录实际偏移量的实验中，估计者也能读取它。格宽 $h_n$ 趋于零，且 $nh_n$ 趋于无穷。已知原点 $D_n=0$ 时，遍取这种刻度，恢复 $U$ 的最优均方风险所能达到的最小极限为 $1/12-24025/829952$，最大为 $1/12$。两种刻度都可取 $h_n\sim1/(5\sqrt n)$。 [高斯展开度与六素数门字频率](ch03-s04-s16-individual-gate-word-frequencies.md#ou-gate-selected-projective-spread)

`ARGUED` 在每个固定高区间 $U\ge\varepsilon>0$，中、高两组都满足 $S_g=\ell_g-a_g/(nU)+O_\varepsilon(n^{-2})$，其中 $(\ell_m,a_m)=(4/125,22/125)$，$(\ell_h,a_h)=(1/5,2/5)$。对于渐近均匀的组内高度，位于 $\ell_g-d/n$ 的格线在 $d>a_g$ 时给出阈值 $r_g=a_g/d$。每组在这个高区间至多占相邻两格，其余格线在 $1/n$ 尺度上远离读数。阈值 $r$ 使组内方差下降 $r(1-r)/4$。取零原点时，若中、高两组都出现切分，由 $25\ell_m=4\ell_h$ 与 $nh_n\to\infty$ 必有 $r_m=11r_h/4$。按 $26/64,6/64$ 的组权重最大化方差降幅，得到 $r_h=310/1621$。偶数组的展开度 $1/(1+4\gamma^2)$ 在高区间落入零号格。舍去的低区间质量趋于 $\varepsilon$，最后可令它趋于零。[取到上下界的刻度与有限目录风险](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344638181)

`ARGUED` 允许共同原点移动。取 $K_n=25\lfloor\sqrt n/25\rfloor$，在充分大的 $n$ 上用上述最优 $r_h$ 令 $h_n=(\ell_h-a_h/(nr_h))/K_n$。将原点从零移至 $1/n^2$，中、高两组的极限阈值保持，偶数组又在 $U\to1/2$ 处切分，多得的方差降幅为 $1/32$。这给出了所有已知确定性原点和粗格宽上的最小风险极限。事实上，偶数组若保留一个切分，则沿所取子列，离零最近的格线位于 $c/n^2+o(n^{-2})$，$c>1/4$。当另外两组也切分时，这个位移保持它们的极限阈值比。只有两组切分时，总降幅至多 $58/(64\cdot16)$，三组同时切分可以超过此值。若改在任意给定中心周围独立均匀抽取半宽为 $a_n$ 的原点偏移，且 $na_n\to\infty$，即使同时记录了实际偏移量，风险仍趋于 $1/12$。在高区间，格线落在展开度与其极限原子之间的概率为 $O_\varepsilon((nh_n)^{-1}+(na_n)^{-1})$。[移动原点的锐误差与 $1/n$ 尺度的极限律](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7344889876)

`MODEL / ARGUED` 相同的格号频率可以伴随不同的高度联合分布。保持上述调好的格宽，将原点移至 $v/n$ 并隐去 $v$。用上述最优 $r_h$ 记 $v(r)=a_h/r_h-a_h/r$。一种模型固定取 $v(1/2)$，另一种依已知的等权二点分布，在 $v(1/3)$ 与 $v(2/3)$ 之间独立于所抽零点地选取位移。两者的高组在极限下都等概率占两格，另两组各自集中在两种模型共有的一个格号。两个整数格号分布的总变差距离趋于零，其高度恢复风险却分别趋于 $119/1536$ 与 $17/216$。在第二种模型中，一并记录偏移量可把极限风险降至 $5/64$。[给定格号的条件均值与记录偏移量的收益](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345237780)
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

<a id="mirror-arc-octant-equal-clock-phase-interval"></a>
**在八分球中，知道钟份额以后，几何相位还有多少自由？** `MODEL` 在《量子几何》§30.7 的闭球面八分体取 $e_1,e_2$ 为两端点。把 §30.10 中线上的中转点推广到任意单位向量 $w=(x,y,z)$，其中 $x,y,z\ge0$。走最短大圆弧 $e_1\to w\to e_2$，沿直达弧折返。比较仪记录 $\det G(e_1,w,e_2)=z^2$ 及按该模型定义的底面钟份额 $1-z^2$。把这份额换算为随行钟的秒数仍需给出时空度规和行进时程。[八分球的定义](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [中线实验](https://github.com/the-omega-institute/trureturing-books/blob/2c1bff7593f8085ff5ac9667624e4c8f0c0c2b7d/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

`ARGUED` 设 $\Omega$ 为闭路所围的有向立体角，$t=\tan(|\Omega|/2)$，$r=\sqrt{1-z^2}$。球三角形公式给出 $t=z/(1+x+y)$，其中分子为三个顶点行列式的绝对值，分母为一加三个两两内积之和。固定 $0<z<1$ 时，八分球内可取得的全部值为

$$
\frac{z}{1+\sqrt2\,r}\ \le\ t\ \le\ \frac{z}{1+r}.
$$

因为 $x^2+y^2=r^2$，$x+y$ 在四分之一圆上连续取遍 $[r,\sqrt2\,r]$。中线 $x=y$ 取得最小相位幅度，边界 $xy=0$ 取得最大相位幅度。反过来，由 $z,t$ 可求和 $s=x+y=z/t-1$ 及积 $xy=(s^2-r^2)/2$，所以这两个读数把中转点确定到交换 $x,y$ 为止。

用[有序三投影迹](appendix-a-native-transverse-probe-resolution.md#ou-octant-ordered-trace-experiment)可计算这两条等钟路线的暗端口概率。

<a id="mirror-arc-octant-recover-two-leg-lengths"></a>
**总用时与几何相位合起来，能认出哪条路线？** `MODEL` 在[八分球的中转实验](#mirror-arc-octant-equal-clock-phase-interval)中，从 $e_1$ 经 $w=(x,y,z)$ 到 $e_2$，两段角长为 $a=\arccos x,\ b=\arccos y$。规定两段采用同一已知恒定角速度 $\omega>0$，途中和端点均不停等。实验室时钟给出总角长 $\ell=\omega T=a+b$。另做已标定的正反向干涉实验读出暗端口概率 $P=\sin^2(\Omega/2)$。

`ARGUED` 若中转点离开底边，即 $z>0$，这两个数已能重建无序的一对角长 $\{a,b\}$。令

$$
A=\cos(\ell/2),\qquad B=\cos((a-b)/2),\qquad K=\sqrt{2(1-P)}.
$$

由 $z^2=1-x^2-y^2$ 和 $\tan(|\Omega|/2)=z/(1+x+y)$，
$K=(1+x+y)/\sqrt{(1+x)(1+y)}=(1+2AB)/(A+B)$。
因 $z>0$，有 $\sin a\sin b>\cos a\cos b$，故 $\ell>\pi/2$ 且 $K-2A=(1-2A^2)/(A+B)>0$。于是 $B=(1-KA)/(K-2A)$，两段角长是 $\ell/2\pm\arccos B$。仅凭总用时和干涉读数，交换 $x,y$ 仍是同一读数；再记中转时刻 $a/\omega$，即可确定次序。当 $z=0$ 时所有底边中转点都给出 $\ell=\pi/2,\ P=0$。在恒速走过同一条直达弧的过程中，单靠这两项终点数据无法辨认在哪一处做过标记。

<a id="mirror-arc-first-rational-same-duration-pair"></a>
**端点、恒定角速度和总用时都相同，分母最小的两条不同有理路径在哪里？** `MODEL` 在[八分球钟实验](#mirror-arc-octant-recover-two-leg-lengths)中使用有理单位中转点 $w=(x,y,z)$，要求 $z>0$，并把交换 $x,y$ 的两点算作同一形状。允许任意有理制备，两段均无停等。以两点最小公分母中的较大者衡量一对路径的分母。

`ARGUED` 总角长 $\ell$ 给出 $H=-\cos\ell>0$，满足 $H^2+2xyH-z^2=0$。若两个有理中转点给出同一 $H$，把两个方程相减。当两点的 $xy$ 不同时，$H$ 必为有理数；当两点的 $xy$ 相同时，$z$ 和 $x^2+y^2$ 也相同，因而无序对 $\{x,y\}$ 相同。因此只需要在有理 $H$ 中寻找不同形状的重合。

`CERT` 第一次重合的分母是 $147$。两个中转点为 $(2,2,1)/3$ 与 $(22,142,31)/147$。二者均有 $H=1/9$，所以同角速度下的实际总用时严格相等。用已匹配动力学相位的正反闭路干涉，则 $\tan(|\Omega|/2)$ 分别为 $1/7$ 与 $31/311$，暗端口概率分别为 $1/50$ 与 $961/97682$。

`CERT` 下界可完全用整数复算。依次取 $1\le d\le147$、$0\le i<d$ 和 $i\le j\le\lfloor\sqrt{d^2-i^2}\rfloor$。只保留 $d^2-i^2-j^2=k^2$、$k>0$ 且 $\gcd(i,j,k,d)=1$ 的行，这恰好列出 $2279$ 个按坐标交换归并的离面有理点。再检查 $(ij)^2+(kd)^2$ 是否为完全平方 $m^2$；命中的 $85$ 行才有有理 $H$。按约分后的 $(m-ij)/d^2$ 分组，唯一包含多行的组是上述 $H=1/9$ 的两行。这一有限校验覆盖了所有更小分母。

`CERT` 在实验仓库根目录运行 `python3 experiments/ch39-omega-research/replay/rational-octant-clock.py` 可复算这张表。程序逐个枚举最小公分母不超过 147 的中转点，用整数平方判定筛出有理 $H$，再按约分后的值分组。输出分别列出两条重合路线的半立体角正切与暗端口概率。[复算源码](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/rational-octant-clock.py)

<a id="mirror-arc-rational-isochrone-phase-reference"></a>
**相位零点未知时，参考光路应占多少读出强度？** `MODEL` 使用[分母为 $3$ 和 $147$ 的等时中转路线](#mirror-arc-first-rational-same-duration-pair)。固定回路定向，使两候选的干涉相位 $\Omega_1,\Omega_2$ 都为正。以共同相位零点读取两组正交分量，一组来自已知零几何相位的参考回路，另一组来自待识别路线。扣除直流项后，把每组的余弦、正弦读数记成一个复数。若参考与待测读出的振幅分别为已标定的 $r,s>0$，无噪声的联合数据为 $e^{i\beta}(r,s e^{i\Omega_j})$。未知偏置 $\beta$ 在同一组数据中为两回路共有。误差上限 $\eta$ 取 $\mathbb C^2$ 的欧氏范数。

`ARGUED` 写 $z_j=e^{i\Omega_j}$。由两相位的半角正切 $1/7,31/311$ 代入 $z=(1-t^2+2it)/(1+t^2)$，得 $|z_1-z_2|=94/1105$，$\cos((\Omega_1-\Omega_2)/2)=1104/1105$。每个候选允许所有 $\beta$。在两条候选数据轨道上分别选择偏置后所得的最短距离 $D$ 满足

$$
D^2=2(r^2+s^2)-2\left|r^2+s^2 z_1\overline{z_2}\right|.
$$

因为平方距离的交叉项是两向量内积乘一个自由相位后的实部，可把它调到该内积的绝对值。在 $r^2+s^2$ 固定时，绝对值的平方为 $(r^2+s^2)^2-r^2s^2|z_1-z_2|^2$，故 $r=s$ 唯一使最短距离最大。以 $r^2+s^2=2$ 为单位时，最优 $D=2/\sqrt{1105}$。于是对所有允许偏置和测量误差都保证辨认路线的条件，在最优分配下恰为 $\eta<1/\sqrt{1105}$。达到等号时，一对最近数据的中点可由两路同时解释。如果没有参考分量，即 $r=0$，两路扫出的圆完全重合。

以下附录沿用这里的射线比较，分别研究时钟、输运和探测分辨率。 <a id="mirror-arc-qomega-octarcon-six-curvature-directions"></a> [模型 · 观察者能从等端点、等长、等旋量输运的路径对读出当地曲率吗？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-octarcon-six-curvature-directions) <a id="mirror-arc-qomega-spectrum-independent-curvature"></a> [模型 · 换一张零点高度表，还能辨认同一处曲率吗？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-spectrum-independent-curvature) <a id="mirror-arc-qomega-octarcon-six-rational-probes"></a> [模型 · 六根纯有理方向的测量误差能放大多少？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-octarcon-six-rational-probes) <a id="mirror-arc-qomega-route-clock-refresh"></a> [模型 · 途中换钟会掩盖多短的路径差异？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-route-clock-refresh) <a id="mirror-arc-qomega-clock-reference-centering"></a> [模型 · 在何处设定时间零点，可以消去换钟造成的背景？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-clock-reference-centering) <a id="mirror-arc-qomega-coherent-clock-budget"></a> [模型 · 复走同一对路径时，保留相位值得多少次比较？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-coherent-clock-budget) <a id="mirror-arc-qomega-waist-common-scale"></a> [模型 · 腰部和离腰部能用同一把钟尺吗？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-waist-common-scale) <a id="mirror-arc-qomega-natural-clock-aperture"></a> [要看清两条短路径上的零点配对，共同增益要有多大？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-natural-clock-aperture) <a id="mirror-arc-qomega-refresh-count-test"></a> [两条路线的自比较消去了总体均值中的共同背景。](appendix-g-closed-gate-errors.md#mirror-arc-qomega-refresh-count-test) <a id="mirror-arc-qomega-conjugate-or-refresh"></a> [模型 · 共轭零点和重新抽样能留下不同的记录吗？](appendix-g-closed-gate-errors.md#mirror-arc-qomega-conjugate-or-refresh)

- [横向探头分辨率](appendix-a-native-transverse-probe-resolution.md) <details><summary>逐项链接</summary><a id="mirror-arc-octant-fixed-clock-elliptic-density"></a> [在第一次有理重合的总用时上，干涉概率只有两种吗？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-fixed-clock-elliptic-density) · <a id="mirror-arc-octant-clock-inert-height"></a> [仅凭总角长，能排除哪些有理制备？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-clock-inert-height) · <a id="mirror-arc-octant-rational-clock-farey-density"></a> [有理八分球制备能把钟调得任意近，若要求精确命中，按分母统计又有多少？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-rational-clock-farey-density) · <a id="mirror-arc-two-rational-isochrones-read-primes"></a> [只切换两条严格等时的有理路径，能从端口计数读出哪项素数信号？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-two-rational-isochrones-read-primes) · <a id="mirror-arc-octant-swap-shutter-time"></a> [总时钟和干涉仪都认不出两段弧的先后，何时拍一张位置照片最有效？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-swap-shutter-time) · <a id="mirror-arc-octant-forbidden-clock-approximation"></a> [分母受限时，无从精确达到的三分之一钟读数可以逼近到哪里？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-forbidden-clock-approximation) · <a id="mirror-arc-octant-boundary-clock-denominators"></a> [在八分球的边界上选择中转点，精确的钟分母能筛出哪些素数？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-boundary-clock-denominators) · <a id="mirror-arc-octant-boundary-clock-zero-poles"></a> [只清点边界上的有理钟读数，怎样从计数误差中看见黎曼零点？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-boundary-clock-zero-poles) · <a id="mirror-arc-octant-two-sided-first-zero-bound"></a> [第一个黎曼零点对能把边界钟计数推到直线的两侧各多远？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-two-sided-first-zero-bound) · <a id="mirror-arc-octant-window-zero-budget"></a> [观察者若在一段有限的尺度范围内平均，有理钟计数的哪些零点频率仍会留下？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-window-zero-budget) · <a id="mirror-arc-octant-optimal-one-frequency-window"></a> [只要求消去一个给定的零点频率时，正权记忆窗必须跨越几拍相位？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-optimal-one-frequency-window) · <a id="mirror-arc-octant-two-endpoint-clocks"></a> [同一中转点换一个终点再计时，能恢复整个八分球吗？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-two-endpoint-clocks) · <a id="mirror-arc-octant-self-calibrating-clock-triad"></a> [若连角速度都要用实验确定，几次计时才够？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-self-calibrating-clock-triad) · <a id="mirror-arc-octant-best-clock-pair"></a> [三条绕行都能计时，若只精测两条，哪两条最能分开邻近的中转点？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-best-clock-pair) · <a id="mirror-arc-octant-clock-handedness"></a> [不知道从哪一拍开始计时，门的轮换方向能否留下一个镜像读数？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-clock-handedness) · <a id="mirror-arc-octant-unknown-common-offset"></a> [计时仪每次还有相同的启动延迟，一次直达对照够吗？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-unknown-common-offset) · <a id="mirror-arc-native-octahedron-clock-field"></a> [十二条正交弧都报相同用时，可以排除怎样的局部钟场？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-native-octahedron-clock-field) · <a id="mirror-arc-octahedron-cubic-clock-kernel"></a> [把局部钟场放宽到三次，十二条原生正交弧会漏掉哪些变化？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octahedron-cubic-clock-kernel) · <a id="mirror-arc-klein-clock-order-crossings"></a> [把计时标架沿一条反向缝合的闭路接起来，会有几对读数不得不相遇？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-klein-clock-order-crossings) · <a id="mirror-arc-all-orthogonal-clock-triads"></a> [若一次与两次正交等预算，局部时钟还能有多大的差异？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-orthogonal-clock-triads) · <a id="mirror-arc-polar-clocks-eleven-readings"></a> [只准沿连接一对南北极的经线计时，需要换几对极点才能判断局部钟是否均匀？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-polar-clocks-eleven-readings) · <a id="mirror-arc-octant-angular-clock-hecke"></a> [同一批有理边界钟，换个角向读法，哪些黎曼频率还能出现？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-angular-clock-hecke) · <a id="mirror-arc-octant-angular-first-zero"></a> [四倍角读数中，第一对黎曼零点真的留下了信号吗？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-angular-first-zero) · <a id="mirror-arc-octant-positive-angular-first-null"></a> [所有方向都至少保留百分之一的权重，还能使第一对零点从钟计数里消失吗？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-first-null) · <a id="mirror-arc-positive-angular-first-zero-alignment"></a> [观察者转动角权之后，仍能完全压去同一对黎曼零点吗？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-positive-angular-first-zero-alignment) · <a id="mirror-arc-positive-angular-frames-from-two-residues"></a> [标架方向未知时，能否从同一份素数钟目录反推出观察角？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-positive-angular-frames-from-two-residues) · <a id="mirror-arc-octant-positive-angular-two-nulls"></a> [同时消去计数变换的前两对共轭极点，各方向仍保留正权重，需要几阶角分辨率？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-positive-angular-two-nulls) · <a id="mirror-arc-octant-all-frame-holonomy"></a> [若所有观察标架都给一次与两次正交相同的相位输运，曲率一定为零吗？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-octant-all-frame-holonomy) · <a id="mirror-arc-directional-quarter-clock-blindness"></a> [若一只钟还对行进方向敏感，换遍所有正交标架能够检出多少变化？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-directional-quarter-clock-blindness) · <a id="mirror-arc-orthogonal-clock-synchronization-drift"></a> [若顺行和逆行的钟速可以不同，怎样判别这种差异来自局部漂移，还是来自两端的对时约定？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-orthogonal-clock-synchronization-drift) · <a id="mirror-arc-directional-clock-minimum-angular-degree"></a> [若转动钟的行进方向，只到二阶的各向异性能否瞒过全部正交弧？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-directional-clock-minimum-angular-degree) · <a id="mirror-arc-directional-short-arc-noise"></a> [短弧读数若只有有限精度，上一实验能分辨多小的局部钟差？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-directional-short-arc-noise) · <a id="mirror-arc-riemannian-quarter-clock-rigidity"></a> [若时钟沿已知轨道测量一个未知正定度规的长度，所有正交比较相等能否确定这个度规？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-riemannian-quarter-clock-rigidity) · <a id="mirror-arc-bounded-charge-phase-readout"></a> [若陈数的范围已知，怎样给额外的相位测量规定误差？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-bounded-charge-phase-readout) · <a id="mirror-arc-directional-adaptive-rational-arc"></a> [能否随仪器精度选短弧，使累计时差给出尽可能精确的局部钟差？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-directional-adaptive-rational-arc) · <a id="mirror-arc-orthogonal-light-conformal-clock-rates"></a> [在一个明确的时空模型里，每个标架的正交光程预算都相等，位于不同地方的钟还可以走得不同吗？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-orthogonal-light-conformal-clock-rates)</details>
- [八分原胞的面积与门权重](appendix-g-octant-gate-area.md) <details><summary>逐项链接</summary><a id="mirror-arc-pure-gate-one-sided-prime-rh"></a> [若素数幂窗口只有一侧可校准，仍能利用停机尾检验临界线吗？](appendix-g-octant-gate-area.md#mirror-arc-pure-gate-one-sided-prime-rh) · <a id="mirror-arc-surviving-angle-spin-three-residues"></a> [若只保存球面方向和当前整数四元数，能看出走到了第几拍吗？](appendix-g-octant-gate-area.md#mirror-arc-surviving-angle-spin-three-residues) · <a id="mirror-arc-octant-spin-prime-three-character"></a> [同一条门历史的三种四元数末态接收哪些素数幂？](appendix-g-octant-gate-area.md#mirror-arc-octant-spin-prime-three-character) · <a id="mirror-arc-octant-frame-origin-area-residual"></a> [给帧号平移一个常数，能把固定门历史的球面面积精确校准成平方反比吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-frame-origin-area-residual) · <a id="mirror-arc-octant-register-rotation-obstruction"></a> [八分球转过三分之一圈后，同一观察者还能接受完全相同的半数门吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-register-rotation-obstruction) · <a id="mirror-arc-interleaved-octant-gate-domain"></a> [两个镜像子胞在整数门中读出什么？](appendix-g-octant-gate-area.md#mirror-arc-interleaved-octant-gate-domain) · <a id="mirror-arc-octant-three-view-joint-law"></a> [绕八分球对角线从三个方位依次看同一个地址，需要记几次整除读数？](appendix-g-octant-gate-area.md#mirror-arc-octant-three-view-joint-law) · <a id="mirror-arc-octant-address-integer-landau"></a> [允许的整除路径随深度增长多快？](appendix-g-octant-gate-area.md#mirror-arc-octant-address-integer-landau) · <a id="mirror-arc-octant-area-weighted-landau-boundary"></a> [局部层号归零后，父胞中的贝里面积在多深的读数里还能看见？](appendix-g-octant-gate-area.md#mirror-arc-octant-area-weighted-landau-boundary) · <a id="mirror-arc-parent-berry-swapped-central-corner-blocks"></a> [交换角胞和中心胞，哪些观察还能读出先后？](appendix-g-octant-gate-area.md#mirror-arc-parent-berry-swapped-central-corner-blocks) · <a id="mirror-arc-gate-round-address-Landau"></a> [同样的 32 个门，每帧都能执行时，在父球面上占多大面积？](appendix-g-octant-gate-area.md#mirror-arc-gate-round-address-Landau) · <a id="mirror-arc-octant-reversed-loop-average"></a> [同一条胞边界来回各绕一次，怎样从仪器上分出方向和面积？](appendix-g-octant-gate-area.md#mirror-arc-octant-reversed-loop-average) · <a id="mirror-arc-parent-berry-alternating-block-poles"></a> [只改变换门的频率，正系数级数的边界能移动多远？](appendix-g-octant-gate-area.md#mirror-arc-parent-berry-alternating-block-poles) · <a id="mirror-arc-prime-corner-berry-two-shifts"></a> [对同一个角胞调转闭环，素数幂取样会读到怎样的误差？](appendix-g-octant-gate-area.md#mirror-arc-prime-corner-berry-two-shifts) · <a id="mirror-arc-octant-four-label-opposite-berry-loops"></a> [同一个角胞沿边界正转和反转，哪一组标签能读出方向？](appendix-g-octant-gate-area.md#mirror-arc-octant-four-label-opposite-berry-loops) · <a id="mirror-arc-octant-throat-address-reset"></a> [一帧的第三级能否成为下一帧的第零级？](appendix-g-octant-gate-area.md#mirror-arc-octant-throat-address-reset) · <a id="mirror-arc-octant-sphere-gate-lifetime"></a> [均匀选取根八分球上的一个方向，沿其唯一地址逐帧执行门，平均要等多少帧才第一次拒绝？](appendix-g-octant-gate-area.md#mirror-arc-octant-sphere-gate-lifetime) · <a id="mirror-arc-admissible-octant-area-stopping-moments"></a> [按父球面面积抽一条路径，第一次整除失败要等多少帧？](appendix-g-octant-gate-area.md#mirror-arc-admissible-octant-area-stopping-moments) · <a id="mirror-arc-spherical-gate-tail-coefficient"></a> [哪些球面顶点贡献了长时间通过的首项？](appendix-g-octant-gate-area.md#mirror-arc-spherical-gate-tail-coefficient) · <a id="mirror-arc-conditioned-direction-atoms"></a> [只给仍在运行的方向拍照，随着帧数增加，照片上会出现什么？](appendix-g-octant-gate-area.md#mirror-arc-conditioned-direction-atoms) · <a id="mirror-arc-gate-tail-prime-power-window-error"></a> [只在素幂深度读一次停机尾，几何误差能否小于素数计数的误差界？](appendix-g-octant-gate-area.md#mirror-arc-gate-tail-prime-power-window-error)</details>、[固定快门与热桥](appendix-g-fixed-clock-shutters.md) <details><summary>逐项链接</summary><a id="mirror-arc-antipodal-heat-bridge-observer-window"></a> [从南极到北极按全路径积分，若在中途打开一道观察窗，有多少路径会经过？](appendix-g-fixed-clock-shutters.md#mirror-arc-antipodal-heat-bridge-observer-window) · <a id="mirror-arc-heat-bridge-hopf-window-moments"></a> [从一极走到对极，哪一部分旋子相位能穿过观察窗？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-hopf-window-moments) · <a id="mirror-arc-heat-bridge-rational-window-numbers"></a> [若观察窗可用有理坐标直接划定，有限扩散时间的读数离高斯近似多远？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-rational-window-numbers) · <a id="mirror-arc-heat-bridge-linear-sum-condition"></a> [同一个对极点热传播读数，换用不同的线性展开会放大多少计算误差？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-linear-sum-condition) · <a id="mirror-arc-heat-bridge-tilted-endpoint-window"></a> [对极点附近，两条不同经线要到什么尺度才开始给出不同的路径权重？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-tilted-endpoint-window) · <a id="mirror-arc-heat-bridge-mesh-clock-and-length"></a> [总时长相同，把每一段再从中间切开时，路径的长度会读成多少？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-mesh-clock-and-length) · <a id="mirror-arc-heat-bridge-hopf-equator-charge"></a> [在赤道给定中点方位后，从一极到赤道、再从赤道到对极，随机输运保留多少旋子相位？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-hopf-equator-charge) · <a id="mirror-arc-klein-heat-loop-orientation-window"></a> [预先固定返回时刻，观察者能否分辨闭路中的奇数次与偶数次滑移反转？](appendix-g-fixed-clock-shutters.md#mirror-arc-klein-heat-loop-orientation-window) · <a id="mirror-arc-klein-orientation-two-clock-inverse"></a> [只在预定时刻读返回标架的定向，两位观察者能反推出条纹的尺度和相对位置吗？](appendix-g-fixed-clock-shutters.md#mirror-arc-klein-orientation-two-clock-inverse) · <a id="mirror-arc-heat-bridge-two-observer-cuts"></a> [在同一路径上连续打开两道八分体方位窗，第二次切割仍像一次独立抽样吗？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-two-observer-cuts) · <a id="mirror-arc-heat-bridge-hopf-random-variance"></a> [已固定赤道中点，能给两段随机弧的相位指定一个固定的噪声方差吗？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-hopf-random-variance) · <a id="mirror-arc-heat-bridge-hopf-zero-four-azimuths"></a> [把零点写入赤道中点的方位，四个相隔直角的观察方向还能留下哪一个素数信号？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-hopf-zero-four-azimuths) · <a id="mirror-arc-prime-rotor-two-window-phase-inverse"></a> [绕轴转动第二道窗，能从两次通过的概率恢复路径转过的角度吗？](appendix-g-fixed-clock-shutters.md#mirror-arc-prime-rotor-two-window-phase-inverse) · <a id="mirror-arc-prime-zero-scan-window-overlap"></a> [用共轭零点设置第二道窗的转角，两次切割能读出哪一部分素数信号？](appendix-g-fixed-clock-shutters.md#mirror-arc-prime-zero-scan-window-overlap) · <a id="mirror-arc-heat-bridge-two-quarter-windows-replay"></a> [在有限时间内，一条路径同时通过两道四分之一方位窗的概率是多少？](appendix-g-fixed-clock-shutters.md#mirror-arc-heat-bridge-two-quarter-windows-replay) · <a id="mirror-arc-one-prime-two-origin-path-law"></a> [若每次只用一个素数 $p$ 的各次幂，配对的零点还能看见路径转角的正负吗？](appendix-g-fixed-clock-shutters.md#mirror-arc-one-prime-two-origin-path-law) · <a id="mirror-arc-prime-aperture-connected-maximum"></a> [在能放行相同方位份额的窗口中，哪一种最容易看出素幂信号？](appendix-g-fixed-clock-shutters.md#mirror-arc-prime-aperture-connected-maximum)</details>
- [原生时钟的转角](appendix-g-native-clock-angles.md) <details><summary>逐项链接</summary><a id="mirror-arc-optical-lapse-null-curvature-support"></a> [在保留全部正交光程的时空中，再要求类光方向的里奇曲率非负，南北极静止钟的比值会有上界吗？](appendix-g-native-clock-angles.md#mirror-arc-optical-lapse-null-curvature-support) · <a id="mirror-arc-prime-rotor-hidden-lapse-variance"></a> [打开全部六枚素数旋子并随机选门，平均脉冲周期能发现三次钟速吗？](appendix-g-native-clock-angles.md#mirror-arc-prime-rotor-hidden-lapse-variance) · <a id="mirror-arc-octant-pulse-cycle-consistency"></a> [沿一次正交传脉冲，与经第三轴作两次正交传递，哪种读数应当完全相等？](appendix-g-native-clock-angles.md#mirror-arc-octant-pulse-cycle-consistency) · <a id="mirror-arc-two-prime-gate-zero-spectrum-angular-width"></a> [把观察轴轻轻转动，两处端点上的素数幂信号可以保留多宽？](appendix-g-native-clock-angles.md#mirror-arc-two-prime-gate-zero-spectrum-angular-width) · <a id="mirror-arc-prime-five-short-clock-arc"></a> [若校准器只许反复使用同一个素数旋子及其逆，按噪声选取的短弧端点有多难制备？](appendix-g-native-clock-angles.md#mirror-arc-prime-five-short-clock-arc) · <a id="mirror-arc-prime-orbit-origin-residue"></a> [每个起点都能逼近同一个观测方向时，精确终点还能辨认原来的轴吗？](appendix-g-native-clock-angles.md#mirror-arc-prime-orbit-origin-residue) · <a id="mirror-arc-prime-gate-orthogonal-gap-density"></a> [在任意门深，能否预先判定正交极点的误差会不会达到最小的格距？](appendix-g-native-clock-angles.md#mirror-arc-prime-gate-orthogonal-gap-density) · <a id="mirror-arc-dyadic-central-observer-node-readout"></a> [中央基本对称和使用观察者读出的哪个量？](appendix-g-native-clock-angles.md#mirror-arc-dyadic-central-observer-node-readout)</details>、[克莱因喉道的回路输运](appendix-g-klein-octant-loop-calibration.md) <details><summary>逐项链接</summary><a id="mirror-arc-klein-octant-two-channel-minimality"></a> [一个相位能否同时表示克莱因横向循环与八分球的有向贝里输运？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-klein-octant-two-channel-minimality) · <a id="mirror-arc-octant-attention-li-positive-readout"></a> [两条正交路线在同一终点会合时，自指角加在哪一臂？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-attention-li-positive-readout) · <a id="mirror-arc-pell-landau-octant-spin-root"></a> [回流后回到原来尺度，计数器还能记录什么？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-pell-landau-octant-spin-root) · <a id="mirror-arc-octant-thue-morse-landau-clock-drift"></a> [六位观察地址能在多大程度上区分兰道素数信号与探测器自身的漂移？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-thue-morse-landau-clock-drift) · <a id="mirror-arc-octant-gray-three-tap-phase-readout"></a> [六十四格观察帧若每次只换一个地址位，怎样在硬件地址上实现五次漂移消除？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-gray-three-tap-phase-readout) · <a id="mirror-arc-octant-randomized-polarity-prime-clock"></a> [保持脉冲间距固定，还能抑制高度归一化读数中的残余漂移吗？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-randomized-polarity-prime-clock) · <a id="mirror-arc-octant-finite-photon-prime-sign"></a> [前十万个正零点的有限读数，在多大背景偏差与计数噪声下还能分辨一次和两次过喉道？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-finite-photon-prime-sign) · <a id="mirror-arc-octant-all-prior-likelihood-register"></a> [如果路线先验在记录封存之后才指定，前十万个零点的一次观测究竟要留多少位？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-all-prior-likelihood-register) · <a id="mirror-arc-octant-six-bit-all-prior-risk-bound"></a> [只留一个六位门地址，能将事后选先验的辨路损失控制到多少？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-six-bit-all-prior-risk-bound) · <a id="mirror-arc-octant-worst-prior-bin-calibration"></a> [六位压缩最容易在哪个先验下损失辨路率？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-worst-prior-bin-calibration) · <a id="mirror-arc-octant-minimax-sixty-four-contiguous-gates"></a> [如果观察者能移动六十四个门的判别边界，最坏先验下还要损失多少？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-minimax-sixty-four-contiguous-gates) · <a id="mirror-arc-octant-sixty-four-gate-rearrangement"></a> [允许一个门地址接收许多互相交错的读数，六十四门能否进一步减少最坏损失？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-sixty-four-gate-rearrangement) · <a id="mirror-arc-octant-random-gate-strict-savings"></a> [在门的边界掷一次硬币，能否严格改善六位读出？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-random-gate-strict-savings)</details>
- [有限时钟校准](appendix-g-finite-clock-calibration.md) <details><summary>逐项链接</summary><a id="mirror-arc-octant-angular-clock-common-slope"></a> [遮住前两对零点以后，钟计数的平均斜率和波动怎样变化？](appendix-g-finite-clock-calibration.md#mirror-arc-octant-angular-clock-common-slope) · <a id="mirror-arc-rational-angular-frame-averages"></a> [把观察标架转几次再作正权平均，能保证读回等权钟计数吗？](appendix-g-finite-clock-calibration.md#mirror-arc-rational-angular-frame-averages) · <a id="mirror-arc-rational-angular-all-degrees"></a> [上一实验所需的七次和十七次，是否来自同一条计数律？](appendix-g-finite-clock-calibration.md#mirror-arc-rational-angular-all-degrees) · <a id="mirror-arc-hexagram-prime-lapse-calibration"></a> [若 §38.18 的六十四卦门能到达的每只静止钟都同速，还能漏掉哪一片空间？](appendix-g-finite-clock-calibration.md#mirror-arc-hexagram-prime-lapse-calibration) · <a id="mirror-arc-two-prime-gate-lapse-tomography"></a> [把两素数门的钟差检验用于任意球面多项式钟场，可完整恢复到几次？](appendix-g-finite-clock-calibration.md#mirror-arc-two-prime-gate-lapse-tomography) · <a id="mirror-arc-prime-gate-exact-denominator-depth"></a> [若接收钟的位置已经给出，有办法读出它到六个原生轴端的最短素旋子路线吗？](appendix-g-finite-clock-calibration.md#mirror-arc-prime-gate-exact-denominator-depth) · <a id="mirror-arc-two-prime-gate-positive-cubature"></a> [若观察者只要整个球面的平均钟速，同样的两枚素数门能测到多高的次数？](appendix-g-finite-clock-calibration.md#mirror-arc-two-prime-gate-positive-cubature) · <a id="mirror-arc-two-prime-gate-landau-residual"></a> [对十一次球面多项式都准确的素旋子制备，在黎曼零点驱动的振荡实验里仍会留下什么？](appendix-g-finite-clock-calibration.md#mirror-arc-two-prime-gate-landau-residual) · <a id="mirror-arc-conformal-wave-propagation-and-cut"></a> [若传播在观察者的中间切面上拼接，共形钟速会被计算两次吗？](appendix-g-finite-clock-calibration.md#mirror-arc-conformal-wave-propagation-and-cut) · <a id="mirror-arc-four-segment-orthogonal-tangent-report"></a> [共同终点的一根指针，能否分辨一次和两次正交？](appendix-g-finite-clock-calibration.md#mirror-arc-four-segment-orthogonal-tangent-report) · <a id="mirror-arc-four-segment-spin-lift"></a> [绕这对等时路线一周，$720^\circ$ 双覆盖的提升选中了哪个符号？](appendix-g-finite-clock-calibration.md#mirror-arc-four-segment-spin-lift) · <a id="mirror-arc-five-segment-full-spin-orthogonal-equivalence"></a> [把钟、终点和整套平行输运都交给观察者，一次与两次正交还能等价吗？](appendix-g-finite-clock-calibration.md#mirror-arc-five-segment-full-spin-orthogonal-equivalence) · <a id="mirror-arc-six-segment-orthogonal-splice-equivalence"></a> [如果还要求在相同的出发和抵达方向上接入其他路径，最短要几段？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-orthogonal-splice-equivalence) · <a id="mirror-arc-six-segment-three-letter-interior-clock"></a> [若到终点才知道完整边界报告，中途只看一次，观察者要存几个符号？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-three-letter-interior-clock) · <a id="mirror-arc-six-segment-ternary-reset-capacity"></a> [把每次辨路记录装入下一轮的六位地址，能一起封存几轮？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-ternary-reset-capacity) · <a id="mirror-arc-six-segment-denominator-five-one-bit-probe"></a> [能否用另一条有理观察轴，把一次中途观测压到一位？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-denominator-five-one-bit-probe) · <a id="mirror-arc-six-segment-finite-click-exact-cost"></a> [若仪器逐次给出点击，第二拍的一位记录要花多少次独立制备？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-finite-click-exact-cost) · <a id="mirror-arc-six-segment-each-route-click-cost"></a> [若每条路线自身的误判率都须低于 $1\%$，最少需要几次制备？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-each-route-click-cost) · <a id="mirror-arc-eight-pulse-closed-orthogonal-word"></a> [一次和两次正交能否回到同一原胞，并逐轮任意拼接？](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-closed-orthogonal-word) · <a id="mirror-arc-eight-pulse-prime-denominator-clock"></a> [若终点只给出一个不区分旋子正负的数，能否从它读出重置了几轮？](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-prime-denominator-clock) · <a id="mirror-arc-six-segment-hopf-phase-quotient"></a> [如果观察者沿霍普夫纤维忘掉连续相位，应该在哪一拍读？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-hopf-phase-quotient) · <a id="mirror-arc-six-segment-hopf-exceptional-fibres"></a> [沿哪一个相位方向取商，会让一对路线在指定时刻重合？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-hopf-exceptional-fibres) · <a id="mirror-arc-six-segment-uncalibrated-hopf-three-ticks"></a> [若纤维轴未标定，从实验前就选定的几拍才能保证辨路？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-uncalibrated-hopf-three-ticks) · <a id="mirror-arc-six-segment-adaptive-hopf-ticks"></a> [第一拍的观察可以决定下一次什么时候看，能省下一次读数吗？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-adaptive-hopf-ticks) · <a id="mirror-arc-six-segment-timing-fidelity-frontier"></a> [读头若稍早或稍晚到达第二拍，还能容许多大的保真度误差？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-timing-fidelity-frontier) · <a id="mirror-arc-six-segment-prime-port-null-control"></a> [零点配对能读回已经在边界报告中消失的正交转数吗？](appendix-g-finite-clock-calibration.md#mirror-arc-six-segment-prime-port-null-control) · <a id="mirror-arc-eight-pulse-positive-spin-divisor"></a> [怎样用素数乘积读出八段回路的正交次数，又检验非负性对谱信号的作用？](appendix-g-finite-clock-calibration.md#mirror-arc-eight-pulse-positive-spin-divisor)</details>
- [六段路径中的观察者](appendix-g-six-segment-interior-observers.md) <details><summary>逐项链接</summary><a id="mirror-arc-six-segment-linear-frame-error"></a> [在三拍辨路中，哪一步线性运算会怎样改变误差？](appendix-g-six-segment-interior-observers.md#mirror-arc-six-segment-linear-frame-error) · <a id="mirror-arc-six-segment-boundary-hint-colors"></a> [观察者在选下一拍以前，知道几个关于边界的位就够？](appendix-g-six-segment-interior-observers.md#mirror-arc-six-segment-boundary-hint-colors) · <a id="mirror-arc-six-segment-hopf-gram-mixtures"></a> [没有公共外部标架，若连纤维轴也随制备改变，哪些读数仍可辨路？](appendix-g-six-segment-interior-observers.md#mirror-arc-six-segment-hopf-gram-mixtures) · <a id="mirror-arc-six-segment-minimum-gram-ticks"></a> [同一个观察者要预先选定哪些时刻，才能在所有同边界路线中辨路？](appendix-g-six-segment-interior-observers.md#mirror-arc-six-segment-minimum-gram-ticks) · <a id="mirror-arc-six-segment-swap-pair-clock"></a> [没有公共方位标尺，怎样实际读取混合轴实验中的点积？](appendix-g-six-segment-interior-observers.md#mirror-arc-six-segment-swap-pair-clock) · <a id="mirror-arc-six-segment-hidden-axis-sharing"></a> [源有时会丢掉两副本之间的共轴关系，能从读数中查出丢失了多少吗？](appendix-g-six-segment-interior-observers.md#mirror-arc-six-segment-hidden-axis-sharing) · <a id="mirror-arc-six-segment-five-tick-visibility"></a> [五拍足以辨路时，还需要预先标定双副本的共轴率吗？](appendix-g-six-segment-interior-observers.md#mirror-arc-six-segment-five-tick-visibility)</details>、<a id="mirror-arc-qomega-native-loop-phase-tag"></a>[八拍闭合的返回读数](appendix-g-eight-pulse-return-readouts.md) · <a id="mirror-arc-eight-pulse-spin-abscissa-smoothed-cutoff"></a> [平滑乘积截断下的带符号迹](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-spin-abscissa-smoothed-cutoff) <details><summary>逐项链接</summary><a id="mirror-arc-eight-pulse-coherent-landau-return"></a> [所有路线具有相同钟长与输运时，路径和还能随观察而变吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-coherent-landau-return) · <a id="mirror-arc-eight-pulse-landau-register-bank"></a> [端点旋子相同的多轮拼接，能用几个黎曼零点符号读出正交次数？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-landau-register-bank) · <a id="mirror-arc-eight-pulse-landau-quadrature-sampler"></a> [六个谱符号若只能用逐次二元点击来读，需要多少次制备？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-landau-quadrature-sampler) · <a id="mirror-arc-eight-pulse-landau-detuned-quadrature"></a> [素数参考若偏离目标底数一个倒高度，六位信号会移到哪一个相位？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-landau-detuned-quadrature) · <a id="mirror-arc-eight-pulse-zero-memory-reset"></a> [八段环结束后回到同一基点，观察者若重置参考相位，会在下一轮留下什么可测差别？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-zero-memory-reset) · <a id="mirror-arc-eight-pulse-landau-common-phase"></a> [两种正交路线的计数读数若共同转过一个未知角，还能区分互补计数吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-landau-common-phase) · <a id="mirror-arc-eight-pulse-cyclic-order-memory"></a> [连正交总数也一样的两条闭路，喉道处的有限记忆还能保存什么？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-cyclic-order-memory) · <a id="mirror-arc-eight-pulse-fourth-signature-order"></a> [能直接从真实圆弧取出顺序信息吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-fourth-signature-order) · <a id="mirror-arc-eight-pulse-seam-measures"></a> [观察结果不随接缝改变，先选接缝还是先选闭路，会给出相同的系综吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-seam-measures) · <a id="mirror-arc-eight-pulse-phase-pilot"></a> [当观察者既不知道总相位，也不知道一个高度单位内的失谐量，怎样保住全部六位？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-phase-pilot) · <a id="mirror-arc-eight-pulse-signature-word-depth"></a> [对越来越长的闭路历史，有没有统一的有限积分阶数足以认出次序？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-signature-word-depth) · <a id="mirror-arc-eight-pulse-landau-two-prime-inverse"></a> [同一组素数和同一个线性反演，为什么只换一端的读数就能大幅改变误差？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-landau-two-prime-inverse) · <a id="mirror-arc-eight-pulse-landau-mass-constraint"></a> [如果读头知道各条历史的概率和为一，上一段的指数误差增益还会出现吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-landau-mass-constraint) · <a id="mirror-arc-eight-pulse-area-count-classification"></a> [观察者若连环境坐标的朝向都不知道，仍能由真实圆弧读出正交总数吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-area-count-classification) · <a id="mirror-arc-eight-pulse-frozen-transport"></a> [eight pulse frozen transport](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-frozen-transport) · <a id="mirror-arc-eight-pulse-angle-clock"></a> [只增加一个转弯，圆弧时钟一定变慢吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-angle-clock) · <a id="mirror-arc-eight-pulse-landau-turn-clock"></a> [一个处处非负的转角钟，能在黎曼零点窗口中改变两路的抵达次序吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-landau-turn-clock) · <a id="mirror-arc-eight-pulse-reflected-clock"></a> [哪种观察切片可以让两条不同闭路对一整族时钟同时等效？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-reflected-clock) · <a id="mirror-arc-eight-pulse-quadratic-clock"></a> [只读有理射线的钟，在什么方向上会读出同一时间？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-quadratic-clock) · <a id="mirror-arc-eight-pulse-even-clock"></a> [需要多高阶的射影钟，才能判断两条闭路对所有偶读数等时？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-even-clock) · <a id="mirror-arc-eight-pulse-hopf-clock"></a> [只看同一切面，沿途记录方向还能分辨两路吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-hopf-clock) · <a id="mirror-arc-eight-pulse-rational-hopf-axes"></a> [有理观察者能把两条闭路的霍普夫相位调到完全相同吗？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-rational-hopf-axes) · <a id="mirror-arc-eight-pulse-hopf-winding-count"></a> [一个模整圈的连接相位能读出多少次两正交闭路？](appendix-g-eight-pulse-return-readouts.md#mirror-arc-eight-pulse-hopf-winding-count)</details>
- <a id="mirror-arc-qomega-six-observer-windows"></a><a id="mirror-arc-qomega-operational-unit-budget"></a><a id="mirror-arc-qomega-rectangular-proper-clock"></a><a id="mirror-arc-qomega-clock-fidelity-compression"></a><a id="mirror-arc-qomega-native-mesh-orthogonal-return"></a>[八分原胞的路径与谱](appendix-g-prototile-throat-readouts.md) · <a id="mirror-arc-qomega-six-spin-prime-powers"></a> [在同一双弧上，素数与它的立方根怎样留下相反读数？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-six-spin-prime-powers) · <a id="mirror-arc-qomega-six-local-detector"></a> [六份态都到手后，分开测和放在一起测相差多少？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-six-local-detector) · <a id="mirror-arc-qomega-quartic-clock-shared-copies"></a> [保留同一拍的几份制备才能看出不同的切割？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-quartic-clock-shared-copies) · <a id="mirror-arc-qomega-three-native-detuning"></a> [母地址的对数频率偏离乘积时，三只钟的共同信号能保持多远？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-three-native-detuning) · <a id="mirror-arc-qomega-native-1536-cubic-population"></a> [若还要精确匹配三阶矩 $23/128$，原生圆弧的等权地址数必须且只须是 $1536$ 的倍数。](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-native-1536-cubic-population) · <a id="mirror-arc-qomega-single-frame-tenth-obstruction"></a> [模型 · 地址数与十一互素时，要重放十阶读数至少需要多宽的一帧？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-single-frame-tenth-obstruction) · <a id="mirror-arc-qomega-native-lost-switch-line"></a> [最快一行的换轴预算若只够 46 次，会留下怎样的读数？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-native-lost-switch-line) · <a id="mirror-arc-qomega-native-partition-entropy"></a> [两根钟轴已把每段脉冲对齐到终点的 $i$ 轴。](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-native-partition-entropy) · <a id="mirror-arc-qomega-prime-first-depth"></a> [模型 · 精确读数的分母在哪一层第一次出现素数 $p$？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-prime-first-depth) · <a id="mirror-arc-qomega-native-384-equal-slots"></a> [若允许把不同帧等概率混合，但坚持每个地址直接使用有理圆弧钟速，恰当的总地址数是 $384$ 的正整数倍。](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-native-384-equal-slots) · <a id="mirror-arc-qomega-native-axis-switch-cost"></a> [相同的输运需要多少次局部钟轴切换？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-native-axis-switch-cost) · <a id="mirror-arc-qomega-native-two-pulse-axes"></a> [每段都装一个双侧门，几根局部钟轴能复现整条路径的输运？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-native-two-pulse-axes) · <a id="mirror-arc-qomega-four-pair-log-margin"></a> [保留七阶等权表中 28 对不动，取原来的四对 $k=35,53,107,109$，令 $u_i=(k_i/180)^2$。](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-four-pair-log-margin) · <a id="mirror-arc-qomega-adaptive-native-support"></a> [让观察者按需继续读独立均匀的 64 分支字，就能给不同的单圆弧赋予不等的有理概率。](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-adaptive-native-support) · <a id="mirror-arc-qomega-finite-algebraic-rh-clock"></a> [模型 · 能选一张有限地址表，把全谱零点钟的一阶差异也消去吗？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-finite-algebraic-rh-clock) · <a id="mirror-arc-qomega-native-clock-concatenation"></a> [三模算术可以把上一段的深度界收紧到每一层。](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-native-clock-concatenation) · <a id="mirror-arc-qomega-native-circle-degree"></a> [对每个地址都从真实的有理圆弧参数取速率，匹配阶数会怎样变？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-native-circle-degree) · <a id="mirror-arc-qomega-pure-order-memory"></a> [模型 · 只记地址的一位，能挽回多少时钟顺序信息？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-pure-order-memory) · <a id="mirror-arc-qomega-pure-height-pell"></a> [模型 · 寄存器越宽，区分混合读数与纯态需要多少次测量？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-pure-height-pell) · <a id="mirror-arc-qomega-dyadic-pure-resolution"></a> [模型 · 哪些赤道平均值可由一个有理纯态精确给出？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-dyadic-pure-resolution) · <a id="mirror-arc-qomega-wiring-posterior-memory"></a> [若观察者能保留本次时钟接线顺序的一条带噪记录，恢复两条路径的次序要付出多少采样成本？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-wiring-posterior-memory) · <a id="mirror-arc-qomega-unlabelled-clocks"></a> [模型 · 观察者只丢掉时钟与路径的对应关系，还能分辨什么？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-unlabelled-clocks) · <a id="mirror-arc-qomega-small-aperture-moment-cost"></a> [当共同增益的最大值连第一臂的相位也无法充分展开时，恢复全部联合概率需要多少次独立测量？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-small-aperture-moment-cost) · <a id="mirror-arc-qomega-shot-aperture-tradeoff"></a> [模型 · 两条路的钟差变小时，需要重复多少次二值测量？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-shot-aperture-tradeoff) · <a id="mirror-arc-qomega-ordered-stable-calibration"></a> [模型 · 可交换性检验发现路线有序后，怎样复原全部配对概率？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-ordered-stable-calibration) · <a id="mirror-arc-qomega-ordered-pair-tests"></a> [模型 · 怎么检验八对零点实验中的路线交换对称性？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-ordered-pair-tests) · <a id="mirror-arc-qomega-finite-gain-shots"></a> [模型 · 要用几次二值检测落实共同增益扫描？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-finite-gain-shots) · <a id="mirror-arc-qomega-eight-zero-pairing"></a> [模型 · 八对正负零点在两条路上怎样配对？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-eight-zero-pairing) · <a id="mirror-arc-qomega-octarcon-three-height-witness"></a> [MODEL · 三只钟是否真正共用一个高度？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octarcon-three-height-witness) · <a id="mirror-arc-qomega-folded-gram-distance"></a> [每路角读数容许多大误差，才能掩盖相位无法闭合的现象？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-folded-gram-distance) · <a id="mirror-arc-qomega-octarcon-phase-cycle"></a> [MODEL · 观察者能否对每次输入都单独提取三钟的相位差？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octarcon-phase-cycle) · <a id="mirror-arc-qomega-octarcon-clock-gram"></a> [MODEL · 三个地址钟的有符号读数能否属于同一实标架？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octarcon-clock-gram) · <a id="mirror-arc-qomega-octarcon-shared-address-resonance"></a> [MODEL · 三个单钟均值随截断高度趋于零的地址钟能否共同读出路径奇偶？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octarcon-shared-address-resonance) · <a id="mirror-arc-qomega-octarcon-three-spectral-trials"></a> [MODEL · 三次检测共用一个零点纵坐标时，残留多少步数奇偶信息？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octarcon-three-spectral-trials) · <a id="mirror-arc-qomega-octarcon-three-binary-trials"></a> [MODEL · 终点每次只给一个二值读数，至少几次才含有奇偶信息？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octarcon-three-binary-trials) · <a id="mirror-arc-qomega-octahedral-parity-fidelity-optimum"></a> [一条实标记最多能把八面体转动的两种置换奇偶性分开多远？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octahedral-parity-fidelity-optimum) · <a id="mirror-arc-qomega-octarcon-native-round-joint"></a> [MODEL · 同一条正交返回路，门微分与圆弧平行输运何时一致？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octarcon-native-round-joint) · <a id="mirror-arc-qomega-octarcon-native-return-group"></a> [MODEL · 两次正交回到同一网点，切标架共有几种终态？](appendix-g-prototile-throat-readouts-part-2.md#mirror-arc-qomega-octarcon-native-return-group) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-prime-route-cancellation"></a> [可以让某个指定素数在终点方向上消去主项吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-prime-route-cancellation) · <a id="mirror-arc-qomega-octant-prime-clock"></a> [用素数时钟抽取整圈时，哪种接弧保留原来的方向？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-octant-prime-clock) · <a id="mirror-arc-qomega-equal-clock-pell"></a> [逐段时刻完全相同，终点切向量最多还能透露多少来路信息？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-equal-clock-pell) · <a id="mirror-arc-qomega-rational-octant-hexagon"></a> [只加有理观测点，能改变绕圈后的标架吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-rational-octant-hexagon) · <a id="mirror-arc-qomega-chair-corner-purity"></a> [Chair44 的 $56+8$ 与八标签密度矩阵可以怎样逐格对应？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-chair-corner-purity) · <a id="mirror-arc-qomega-two-face-order"></a> [闭路返回同一点后，第二个八分球面还记得第一个面的次序吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-order) · <a id="mirror-arc-qomega-internal-octant-hexagon"></a> [六条边都留在原胞内，仍能分辨这两条路线吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-internal-octant-hexagon) · <a id="mirror-arc-qomega-octant-observer-purity"></a> [原胞的 $56+8$ 个矩阵位置给出多大的去相干读数？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-octant-observer-purity) · <a id="mirror-arc-qomega-chair-spectral-inversion"></a> [给定八个角权重，有理态幅还剩多少歧义？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-chair-spectral-inversion) · <a id="mirror-arc-qomega-hexagon-prime-height"></a> [每一拍都只用有理数，精确标架要保留多少位？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-hexagon-prime-height) · <a id="mirror-arc-qomega-hidden-first-hinge"></a> [忘记第一个转折点后，终端标架和四个投影的迹能重建最后一次转折吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-hidden-first-hinge) · <a id="mirror-arc-qomega-two-face-local-factor"></a> [原胞闭路的计数正性与半线谱各自落在哪个量上？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-local-factor) · <a id="mirror-arc-qomega-two-face-spin"></a> [两条路线的终点切标架完全相同，旋量还能记住面序列吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-spin) · <a id="mirror-arc-qomega-two-face-elliptic"></a> [两张八分球面给出的二次因子对应什么算术对象？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-face-elliptic)</details> <details><summary>逐项链接</summary><a id="mirror-arc-qomega-prototile-inherited-cut"></a> [同一枚基础量子原胞，穿喉后还能认出母层观察者吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-prototile-inherited-cut) · <a id="mirror-arc-qomega-central-throat-berry"></a> [全部地址的取样频率相同，能否用一条圆弧闭路辨认原胞？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-central-throat-berry) · <a id="mirror-arc-qomega-rh-central-filter"></a> [用临界线上的零点给三个轴定标，穿喉还能留下一项与零点窗口无关的读数吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-rh-central-filter) · <a id="mirror-arc-qomega-rational-spin-holonomy"></a> [六十四胞中，哪些短弧边界的输运能由单个有理射影四元数精确表示？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-rational-spin-holonomy) · <a id="mirror-arc-qomega-six-prime-same-spectrum"></a> [读遍黎曼零点相位上的标量强度，能重建八槽密度态吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-six-prime-same-spectrum) · <a id="mirror-arc-qomega-bilateral-register"></a> [六素数如何在同一张八行八列表上精确运行？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-bilateral-register) · <a id="mirror-arc-qomega-zero-phase-density"></a> [把配对黎曼零点作为观察轴的方位，哪一种读数保留素数幂信号？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-zero-phase-density) · <a id="mirror-arc-qomega-common-zero-phase"></a> [三个局部观察者读到完全相同的密度矩阵，八槽原胞还保存什么？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-common-zero-phase) · <a id="mirror-arc-qomega-frozen-nonsquare-edge"></a> [qomega frozen nonsquare edge](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-frozen-nonsquare-edge) · <a id="mirror-arc-qomega-three-corner-fixed-metric"></a> [三次沿同一顶角穿喉，一把固定标尺还能认出原先的正交吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-three-corner-fixed-metric) · <a id="mirror-arc-qomega-corner-fibonacci-height"></a> [有理切面能把正交方向读得多么相近？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-corner-fibonacci-height) · <a id="mirror-arc-qomega-corner-height-staircase"></a> [观察者每多用一个整数地址，就能提高分辨率吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-corner-height-staircase) · <a id="mirror-arc-qomega-corner-prime-gates"></a> [哪些素数能读出角胞探针偏离最佳地址？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-corner-prime-gates) · <a id="mirror-arc-qomega-corner-finite-heat-signs"></a> [在有限尺度上能直接看到整除读数穿过线性项吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-corner-finite-heat-signs) · <a id="mirror-arc-qomega-corner-three-local-zeros"></a> [把平滑尺度细分到一个单位，还能确认线性交叉点吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-corner-three-local-zeros) · <a id="mirror-arc-qomega-native-cut-prime-label"></a> [同一对八段闭路，一颗素数怎样读出一次与两次直角？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-cut-prime-label) · <a id="mirror-arc-qomega-corner-landau-zero-poles"></a> [对角胞的素数读数作平滑后，误差能始终留在直线的一侧吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-corner-landau-zero-poles) · <a id="mirror-arc-qomega-native-root-memory"></a> [同一仪器只删去入射斜率，路径还能被认出吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-root-memory) · <a id="mirror-arc-qomega-corner-heat-pole-residue"></a> [第一对零点能为实际的双向波动给出多大的下界？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-corner-heat-pole-residue) · <a id="mirror-arc-qomega-native-cut-order-bracket"></a> [一块走一次直角，另一块走两次；交换两块的先后，还有什么能读出来？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-cut-order-bracket) · <a id="mirror-arc-qomega-six-block-records"></a> [六个原生闭路拼成的 $64$ 条路线，末端能读出几种？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-block-records) · <a id="mirror-arc-qomega-six-native-reading-cost"></a> [只在五个接缝更新，怎样从一个末端读出六块的先后？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-native-reading-cost) · <a id="mirror-arc-qomega-six-finite-resolution"></a> [有限位宽的读数还能分开同样的路径吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-finite-resolution) · <a id="mirror-arc-qomega-six-prime-preparation-cost"></a> [同一条路线换一个初始方向，要多付多少辨认代价？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-preparation-cost) · <a id="mirror-arc-qomega-six-octant-cut"></a> [把六拍切成前后三拍，仪器留下哪几个比特？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-octant-cut) · <a id="mirror-arc-qomega-six-prime-smoothing-crossings"></a> [按素数幂抽读时，线性归一化会朝哪个方向偏？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-smoothing-crossings) · <a id="mirror-arc-qomega-balanced-six-copies"></a> [把八卦标架补成整个四面体旋转群，原生双弧还能辨认吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-balanced-six-copies) · <a id="mirror-arc-qomega-route-li-deficit"></a> [在两条原生弧上，可以把黎曼零点的正性具体读成什么？](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-li-deficit) · <a id="mirror-arc-qomega-walsh-centroid-entropy"></a> [完全去相干后，观察者还能找回哪一个子胞？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-walsh-centroid-entropy) · <a id="mirror-arc-qomega-central-quantum-reset"></a> [把中央子胞重新当作母胞，怎样把态送回来？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-central-quantum-reset) · <a id="mirror-arc-qomega-walsh-centroid-fidelities"></a> [哪些重心对在去相干时变得更难区分？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-walsh-centroid-fidelities) · <a id="mirror-arc-qomega-corotating-reference"></a> [给观察者保留一根方向标尺](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-corotating-reference) · <a id="mirror-arc-qomega-adaptive-li-asymptotic"></a> [如果每个零点都用最佳标签，整项李系数还留下多少？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-adaptive-li-asymptotic) · <a id="mirror-arc-qomega-centroid-gram-flats"></a> [严格正性适用于哪些三点？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-centroid-gram-flats) · <a id="mirror-arc-qomega-prime-root-copy-count"></a> [黎曼零点选出的切向何时显出两路之差？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-prime-root-copy-count) · <a id="mirror-arc-qomega-prime-word-phase-slope"></a> [把六个素数开关串起来，观察者能还原哪些动作？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-word-phase-slope) · <a id="mirror-arc-qomega-spectral-centroid-map"></a> [黎曼零点的谱正性怎样传到原胞？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-spectral-centroid-map) · <a id="mirror-arc-qomega-spectral-octant-holonomy"></a> [同端点的两条路，钟差和输运是否随零点谱一起变化？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-spectral-octant-holonomy) · <a id="mirror-arc-qomega-clock-transport-inverse"></a> [只看钟差和输运，能找回原胞的度量吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-clock-transport-inverse) · <a id="mirror-arc-qomega-zero-phase-coherent-sampling"></a> [正零点的相位能采样多少个实振幅？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-zero-phase-coherent-sampling) · <a id="mirror-arc-qomega-positive-zero-octant-rule"></a> [最早用哪几个零点就能把三根相位轴调回正交？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-zero-octant-rule) · <a id="mirror-arc-qomega-positive-eight-phase-rule"></a> [八个系数可以读出之后，何时能把它们的距离也精确还原？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-eight-phase-rule) · <a id="mirror-arc-qomega-positive-sixtyfour-rule"></a> [扩大到六十四个独立实振幅](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-positive-sixtyfour-rule) · <a id="mirror-arc-qomega-klein-eight-octant-curvature"></a> [八枚球面八分胞能把正曲率一直带过克莱因接缝吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-klein-eight-octant-curvature) · <a id="mirror-arc-qomega-klein-three-axis-cover"></a> [在每个八分胞都能轮换的三根轴，沿接缝走完还能轮换吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-klein-three-axis-cover) · <a id="mirror-arc-qomega-rational-cone-polygon"></a> [只读有限个有理态，也能识别接缝吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-rational-cone-polygon) · <a id="mirror-arc-qomega-klein-clock-cone"></a> [保留一条无向切线的观察者，在有限半径还能看见接缝吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-klein-clock-cone) · <a id="mirror-arc-qomega-prime-cube-density-clocks"></a> [八个卦限共享一个零点时钟，与三轴各用一个时钟，能分辨吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-prime-cube-density-clocks) · <a id="mirror-arc-qomega-joint-seam-zero-detector"></a> [若只交付一个末态，素数时钟还能分辨接缝吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-joint-seam-zero-detector) · <a id="mirror-arc-qomega-six-prime-transport-field"></a> [六个素数寄存器可以精确记录全部六十四条子胞边界输运吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-six-prime-transport-field) · <a id="mirror-arc-qomega-one-bend-inverse"></a> [在一次正交直达与两次正交绕极之间，总时长和输运能定位折点吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-one-bend-inverse) · <a id="mirror-arc-qomega-one-bend-departure-marker"></a> [若观察者还保存一个出发方向，哪一条镜像路线更容易认？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-one-bend-departure-marker) · <a id="mirror-arc-qomega-two-bend-three-symbols"></a> [从一个折点增至两个，钟和输运还能认出多少路径？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-bend-three-symbols) · <a id="mirror-arc-qomega-frozen-octant-vertex-census"></a> [第三级八分球原胞有多少个面，又有多少条顶点射线？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-frozen-octant-vertex-census) · <a id="mirror-arc-qomega-face-vertex-orientation"></a> [观察者若只记面内一个顶点，还要保存什么才能找回原面？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-face-vertex-orientation) · <a id="mirror-arc-qomega-clifford-klein-descent"></a> [一条克莱因腰面能保留哪些双侧旋子门？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-clifford-klein-descent) · <a id="mirror-arc-qomega-orientation-memory"></a> [穿喉后的方向记忆](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-orientation-memory) · <a id="mirror-arc-qomega-throat-walk-returns"></a> [两拍之后，什么回到了原位？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-throat-walk-returns) · <a id="mirror-arc-qomega-anonymous-face-vertex"></a> [若选轴读顶点之后忘掉轴名，仍能读回哪个面？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-anonymous-face-vertex) · <a id="mirror-arc-qomega-rh-shared-orientation"></a> [同一个素数相位能穿过多少次细分？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-rh-shared-orientation) · <a id="mirror-arc-qomega-one-two-additive-clock"></a> [一步与两步作用相同时，什么钟还能走？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-one-two-additive-clock) · <a id="mirror-arc-qomega-face-spectrum-all-depths"></a> [把相干顶点读数推进到任意深度，一份制备的最坏无误成功率如何变化？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-face-spectrum-all-depths) · <a id="mirror-arc-qomega-scale-resolved-clock"></a> [穿喉后如何保留正的时间？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-scale-resolved-clock) · <a id="mirror-arc-qomega-bilateral-walsh-detector"></a> [八个对角地址占多大的球面积？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-bilateral-walsh-detector) · <a id="mirror-arc-qomega-two-bend-one-bit-average"></a> [起步只存一位时，平均能辨认多少条排程？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-two-bend-one-bit-average) · <a id="mirror-arc-qomega-native-second-cut"></a> [一拍与两拍在哪种读数上等价？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-second-cut) · <a id="mirror-arc-qomega-clock-mean-detail"></a> [拼接两段有理圆弧后，一次平均丢了多少？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-clock-mean-detail) · <a id="mirror-arc-qomega-native-orthogonal-lift"></a> [同一射影端点的直达与绕行](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-orthogonal-lift) · <a id="mirror-arc-qomega-orthogonal-clock-match"></a> [同一对事件之间，一次与两次正交能否积累相同固有时？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-orthogonal-clock-match) · <a id="mirror-arc-qomega-native-prime-probe"></a> [素数输入怎样改变一拍与两拍的返回率？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-prime-probe) · <a id="mirror-arc-qomega-full-frame"></a> [一次门和两次门能把整副标架送到同一方向吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-full-frame) · <a id="mirror-arc-qomega-terminal-tangent"></a> [同端点的两条路，可以只靠一根测向线分辨吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-terminal-tangent) · <a id="mirror-arc-qomega-closed-transport-spectrum"></a> [走回同一点时，随身携带的标架平均转了多少？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-closed-transport-spectrum) · <a id="mirror-arc-qomega-signed-tangent-blind"></a> [给定射影样点和正格拉姆行列式，能确定终点的切线读数吗？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-signed-tangent-blind) · <a id="mirror-arc-qomega-closure-conditioning"></a> [同样走四拍，中途要求回到起点会怎样？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-closure-conditioning) · <a id="mirror-arc-qomega-frame-prime-squares"></a> [素数一次项能看出闭路标架的转动吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-frame-prime-squares) · <a id="mirror-arc-qomega-prime-cube-frame"></a> [能构造一个在素数与素数平方上都读零的标架观测吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-cube-frame) · <a id="mirror-arc-qomega-midpoint-fidelity"></a> [把观测切口放在哪里，能读回输运的方向？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-midpoint-fidelity) · <a id="mirror-arc-qomega-midpoint-line-minimax"></a> [只知道中点射影线时，终点切线读数能估多准？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-midpoint-line-minimax) · <a id="mirror-arc-qomega-midpoint-radius-domains"></a> [$16/81$ 在哪些观测下是最大误差？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-midpoint-radius-domains) · <a id="mirror-arc-qomega-octant-arc-interpolations"></a> [一次正交和两次正交到达同一点时，可以用什么读数辨认来路？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-octant-arc-interpolations) · <a id="mirror-arc-qomega-inside-equal-clock"></a> [全程在闭八分胞内，逐段计时相同，能否重建路线？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-inside-equal-clock) · <a id="mirror-arc-qomega-midpoint-native-prior"></a> [两拍都均匀抽门时，中点射影线究竟留下多少误差？](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-midpoint-native-prior)</details>
- <a id="mirror-arc-qomega-uniform-half-gate"></a><a id="mirror-arc-qomega-native-half-gap"></a><a id="mirror-arc-qomega-real-clock-twist"></a><a id="mirror-arc-qomega-three-clock-readout"></a><a id="mirror-arc-qomega-half-catalyst"></a><a id="mirror-arc-qomega-diagonal-observer-floor"></a><a id="mirror-arc-qomega-ordered-octant-chirality"></a><a id="mirror-arc-qomega-parity-volume-permanent"></a><a id="mirror-arc-qomega-real-two-slope-square"></a><a id="mirror-arc-qomega-sharp-record-separation"></a><a id="mirror-arc-qomega-nested-prime-frame"></a><a id="mirror-arc-qomega-record-copy-cost"></a><a id="mirror-arc-qomega-throat-square-memory"></a><a id="mirror-arc-qomega-phase-informed-reset"></a><a id="mirror-arc-qomega-harmonic-classical-cuts"></a><a id="mirror-arc-qomega-cayley-third-cut"></a>[原胞寄存器的观测](appendix-g-prototile-observer-readouts.md) <details><summary>逐项链接</summary><a id="mirror-arc-qomega-partial-spin-reference"></a> [有限可见度的参考臂能认出旋量符号，也能认出整条路线吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-partial-spin-reference) · <a id="mirror-arc-qomega-spin-odd-spectrum"></a> [对反号敏感的观察者还在同一条谱线上吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-spin-odd-spectrum) · <a id="mirror-arc-qomega-coherent-word-recombination"></a> [记录路线后，六拍相干束在出口重新合成的概率是多少？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-coherent-word-recombination)</details> <details><summary>逐项链接</summary><a id="mirror-arc-qomega-eight-right-records"></a> [行观察者须做几种实验才能预报全部右素数单项式的结果？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-eight-right-records) · <a id="mirror-arc-qomega-two-full-rank-readings"></a> [满秩原胞为何只需两次行态层析便能预报八种滤波？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-two-full-rank-readings) · <a id="mirror-arc-qomega-simultaneous-cuts"></a> [两次正交切割何时可合为原胞上的一次测量？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-simultaneous-cuts) · <a id="mirror-arc-qomega-arc-purity-clock"></a> [有理弧的时间、空间两分量能给出一次可测的纯度损失吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-arc-purity-clock) · <a id="mirror-arc-qomega-walsh-two-cuts"></a> [哪两次切割会让八槽原胞的纯度对所有输入都到达 $1/8$？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-walsh-two-cuts) · <a id="mirror-arc-qomega-partial-walsh-sectors"></a> [两位注意力各只开启一部分时，$56$ 个非对角位置怎样分化？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-partial-walsh-sectors) · <a id="mirror-arc-qomega-minimal-phase-ports"></a> [要辨别三个地址因子共用相位还是独立抽取，最少须看几个因子？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-minimal-phase-ports) · <a id="mirror-arc-qomega-third-harmonic-prime"></a> [同一底数下，单个观察者看不到的素数幂能在三个观察者合读时出现吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-third-harmonic-prime) · <a id="mirror-arc-qomega-fifty-six-phase-sectors"></a> [$64=8+56$ 的矩阵中，哪些具体位置保存了共同相位？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-fifty-six-phase-sectors) · <a id="mirror-arc-qomega-three-factor-phase-reference"></a> [给三因子观察者加一根方位标尺，判断同源相位的成功率能提高多少？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-three-factor-phase-reference) · <a id="mirror-arc-qomega-relative-word-capacity"></a> [三个内部探针能区分多少种一次、两次正交闭路的拼接记录？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-relative-word-capacity) · <a id="mirror-arc-qomega-bilateral-hopf-cuts"></a> [同一原胞，固定左卦与固定右卦各能看见多少？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-hopf-cuts) · <a id="mirror-arc-qomega-bilateral-ray-readout"></a> [探头若也服从对径认同，会丢失哪些地址？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-ray-readout) · <a id="mirror-arc-qomega-bilateral-single-qubit"></a> [只交给观察者一份量子比特，他能猜中哪一卦？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bilateral-single-qubit) · <a id="mirror-arc-qomega-octant-second-copy"></a> [哪一份量子态开始显出左右切片的差别？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-second-copy) · <a id="mirror-arc-qomega-route-copy-count"></a> [同到 $e_2$ 的一段弧和两段弧，几份量子态能辨出所走的路？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count) · <a id="mirror-arc-qomega-many-copy-arc-error"></a> [第六份态显出差异以后，增加份数能把误判率压到多少？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-many-copy-arc-error) · <a id="mirror-arc-qomega-hidden-tangent-onset"></a> [观察者只知道切向的分布，几份态还能看出两条弧的差异？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-hidden-tangent-onset) · <a id="mirror-arc-qomega-launch-rational-qubit"></a> [把起步记号放进一个量子比特，最难区分的一对能有多准？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-launch-rational-qubit) · <a id="mirror-arc-qomega-launch-angle-noise"></a> [角度读数带误差时，多一个记忆符号能容纳多少偏差？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-launch-angle-noise) · <a id="mirror-arc-qomega-uniform-reset-history"></a> [每一帧都能重置，事后怎样读回完整行程？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-uniform-reset-history) · <a id="mirror-arc-qomega-streaming-frame-writes"></a> [只看到当前一帧的起步记号，能把整段行程依次写入相对相位计数器吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-streaming-frame-writes) · <a id="mirror-arc-qomega-octant-sign-fringe"></a> [在基础量子几何原胞上，端点和纯度都相同，能否读出一次与两次正交的路径差？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-sign-fringe) · <a id="mirror-arc-qomega-grid-positive-phase-copy"></a> [把两轴整数记录写进相位，哪些历史能被无误地认出？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-grid-positive-phase-copy) · <a id="mirror-arc-qomega-antipodal-proper-rotations"></a> [保留对径奇偶性时，哪种旋转能读到它？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-antipodal-proper-rotations) · <a id="mirror-arc-qomega-common-zero-sign-threshold"></a> [若只忘了零点纵坐标的正负号，观察者需要多付出什么？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-common-zero-sign-threshold) · <a id="mirror-arc-qomega-unknown-phase-pilot-threshold"></a> [若相位只知道属于一个角区间，用多少内部参照可识别矩形地址？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-unknown-phase-pilot-threshold) · <a id="mirror-arc-qomega-six-parity-settings"></a> [读出对径奇偶性需要逐一试遍两类旋转吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-parity-settings) · <a id="mirror-arc-qomega-parity-fixed-shot-minimax"></a> [每份原胞只能读出一个比特，辨认对径奇偶性需要多少份？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-parity-fixed-shot-minimax) · <a id="mirror-arc-qomega-bell-return-field"></a> [一次贝尔返回测量能保留整个最短弧系数域吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-return-field) · <a id="mirror-arc-qomega-bell-field-twelve-faces"></a> [删掉哪些面会让平均返回概率的系数域变小？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-field-twelve-faces) · <a id="mirror-arc-qomega-bell-composed-monitoring"></a> [走完六十四个面，什么时候测量？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-bell-composed-monitoring) · <a id="mirror-arc-qomega-blind-cut-inverse"></a> [切口在哪里、切得有多强，能用同一组终点读数反推吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-blind-cut-inverse) · <a id="mirror-arc-qomega-partial-bell-order"></a> [绕同一根轴的三个闭路，交换前两圈能读出来吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-partial-bell-order) · <a id="mirror-arc-qomega-hidden-station-order"></a> [如果连站点的先后也忘了，终点读数还保留什么？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-hidden-station-order) · <a id="mirror-arc-qomega-optimal-prime-launch-qubit"></a> [即使针对素数时钟重新选择记忆态，最困难的起步方向对还剩多少相干增益？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-optimal-prime-launch-qubit) · <a id="mirror-arc-qomega-exact-prime-launch-qubit"></a> [在强去相干区，最优起步记忆能否精确写出？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-exact-prime-launch-qubit) · <a id="mirror-arc-qomega-prime-path-phase-bit"></a> [读回原胞奇偶性时，保存零点相位的哪一位最直接？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-path-phase-bit) · <a id="mirror-arc-qomega-matched-filter-prime-bias"></a> [内部参考滤波器的命中强度处处非负，其零点平均相对圆周均值偏向哪一侧？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-matched-filter-prime-bias) · <a id="mirror-arc-qomega-paired-zero-reference"></a> [观察者能用同一个零点给两条路径作内部参照吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-paired-zero-reference) · <a id="mirror-arc-qomega-charge-ladder"></a> [六十四槽都可寻址时，相位参照能跨过哪些缺口？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-charge-ladder) · <a id="mirror-arc-qomega-six-prime-frame-harmonics"></a> [若六个卦位直接接到六个素数寄存器，哪种路径相位能够保留？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-six-prime-frame-harmonics) · <a id="mirror-arc-qomega-pure-octant-decision-tree"></a> [若观察者每次拿到同一纯态，能保证无误地判断其对径奇偶性吗？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-pure-octant-decision-tree) · <a id="mirror-arc-qomega-pulse-observer-axis-conic"></a> [两条正交路线接受相同总曝光时，观察者把第二次脉冲的轴固定在哪里？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-pulse-observer-axis-conic) · <a id="mirror-arc-qomega-leaf-holonomy-budget"></a> [根八分球的四分之一圈输运差，细分后还能读到多少？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-leaf-holonomy-budget) · <a id="mirror-arc-qomega-eight-slot-purification"></a> [八个卦限去相干后，有理纯化需要几维环境？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-eight-slot-purification) · <a id="mirror-arc-qomega-rational-dephasing-echo"></a> [两次切割之间保留环境，会看到什么？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-rational-dephasing-echo) · <a id="mirror-arc-qomega-double-dephase-curve"></a> [两次同强度的部分去相干](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-double-dephase-curve) · <a id="mirror-arc-qomega-prime-threshold-width"></a> [用素数相位选择一次操作](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-prime-threshold-width) · <a id="mirror-arc-qomega-second-cut-range"></a> [一次切割能约束第二次返回到什么程度？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-second-cut-range) · <a id="mirror-arc-qomega-walsh-frame-decoding"></a> [把三根测量轴写入八个卦限，抹去标签间的相干后还能读回多少？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-walsh-frame-decoding) · <a id="mirror-arc-qomega-two-octant-observers"></a> [从两个角度观察八分体，能否恢复同一偏振的全部五个参数？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-two-octant-observers) · <a id="mirror-arc-qomega-octant-phase-observer"></a> [沿用实观察切面时，相位的哪一部分仍无法分辨？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-octant-phase-observer) · <a id="mirror-arc-qomega-native-query-parity"></a> [同一隐藏卦门的一次与两次调用分别能读出什么？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-native-query-parity) · <a id="mirror-arc-qomega-minimal-pair-probe"></a> [这两次调用可以用多简单的仪器判读？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-minimal-pair-probe) · <a id="mirror-arc-qomega-serial-three-query"></a> [只有一个持续演化的寄存器，几次调用能判准卦门奇偶？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-serial-three-query) · <a id="mirror-arc-qomega-relative-phase-zero"></a> [实仪器怎样读出两路的相对相位？](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-relative-phase-zero)</details> · [参照标架、记忆与有理时钟](appendix-g-prototile-reference-clocks.md) · <a id="mirror-arc-qomega-octarcon-three-loop-readout"></a> [在《量子几何》§30.10 的整数射线细分中，沿同一角点 $(1,0,0)$，在前三层分别取其余两个顶点方向为 $(k,1,0),(k,0,1)$ 的球面三角形，$k=1,2,3$。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octarcon-three-loop-readout) · <a id="mirror-arc-qomega-octarcon-acquisition-order"></a> [零点取样实验每拍先平均相位信道，再将矩阵平方、归一化。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octarcon-acquisition-order) · <a id="mirror-arc-qomega-octarcon-first-refresh-position"></a> [在共用与重抽的原胞实验中，用归一的等幅纯态初始化双槽。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octarcon-first-refresh-position) · <a id="mirror-arc-qomega-octarcon-fixed-diagonal"></a> [八槽喉道模型中，给定各槽非负布居 $d_i$，假定至少一项为正，并限制在正布居支撑上。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octarcon-fixed-diagonal) · <a id="mirror-arc-qomega-midpoint-optimal-bandwidth"></a> [半程时钟的四次校准读数为 $\pm mh,\pm nh$，其中 $m=2863,n=1203,N=m+n=4066$。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-midpoint-optimal-bandwidth) · <a id="mirror-arc-qomega-observation-time-two-level"></a> [保持三态半程时钟的路线、段序和校准单位。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-observation-time-two-level) · <a id="mirror-arc-qomega-octarcon-spectral-basin-switch"></a> [在三个原生相位门的有限零点表实验中，给地址 $000$ 初始权重 $a=2/5$，给 $001,110$ 的等幅纯态权重 $b=3/5$，两块之间不放相干。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octarcon-spectral-basin-switch) · <a id="mirror-arc-qomega-klein64-streaming-display"></a> [沿用八槽帧的有理递推，令 $x_{n+1}=f(x_n)=(12x_n+24x_n^2)/(9+28x_n^2)$，$x_0=1$。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-klein64-streaming-display) · <a id="mirror-arc-qomega-minimum-clock-pointer"></a> [沿用共同实验室半程的四次读数，边长取 $1$，以 $\mu=77/30$ 校准钟面。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-minimum-clock-pointer) · <a id="mirror-arc-qomega-finite-native-phase-optimum"></a> [三门相位实验也可直接在前十万个表列零点高度上做。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-finite-native-phase-optimum) · <a id="mirror-arc-qomega-octarcon64-memory-crossing"></a> [同一个八分弧元，两拍以后，回到起始槽的概率相同就足以认定路径等价吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octarcon64-memory-crossing) · <a id="mirror-arc-qomega-uncertain-second-fourth"></a> [同一个门连续走两次或四次，探针误差怎样进入回返读数？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-uncertain-second-fourth) · <a id="mirror-arc-qomega-half-probe-stability"></a> [若探针只读到有限精度，能否约束没测过的方向？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-half-probe-stability) · <a id="mirror-arc-qomega-klein64-exact-denominator"></a> [喉道轨道上精确分母的增长](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-klein64-exact-denominator) · <a id="mirror-arc-qomega-native-three-phase-entanglement"></a> [三相位协议中的纠缠](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-three-phase-entanglement) · <a id="mirror-arc-qomega-shared-zero-native-menu"></a> [原生改写菜单中的共用零点](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-shared-zero-native-menu) · <a id="mirror-arc-qomega-klein64-readout-cost"></a> [区分喉道相邻节拍所需的精度](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-klein64-readout-cost) · <a id="mirror-arc-qomega-optimal-twisted-tick"></a> [翻面时钟的哪种测量最能识别拍号？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-optimal-twisted-tick) · <a id="mirror-arc-qomega-uniform-clock-route-transfer"></a> [等角速采样得到的素数信号，能否用于终点固有时也相同的路线？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-uniform-clock-route-transfer) · <a id="mirror-arc-qomega-midpoint-weak-memory"></a> [弱中途观测留下多少可恢复的记忆？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-midpoint-weak-memory) · <a id="mirror-arc-qomega-depth-three-equal-clock-field"></a> [八个等角时间间隔需要哪个坐标域？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-depth-three-equal-clock-field) · <a id="mirror-arc-qomega-clock-speed-regularity"></a> [把瞬时变速改为有限变速率，终点还能对钟吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-clock-speed-regularity) · <a id="mirror-arc-qomega-clock-resolution-arithmetic"></a> [同一素数时钟在不同时间分辨率下会给出相反偏差吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-clock-resolution-arithmetic) · <a id="mirror-arc-qomega-rational-trisection-memory"></a> [直角弧三等分需要几格能原样返回的记忆？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-rational-trisection-memory) · <a id="mirror-arc-qomega-half-turn-prime-products"></a> [四拍共享同一个零点时会记录哪种乘积？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-half-turn-prime-products) · <a id="mirror-arc-qomega-centroid-orientation-census"></a> [在三级原胞的哪些重心上，观察者应当换一个测量方向？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-centroid-orientation-census) · <a id="mirror-arc-qomega-prime-time-glimpse"></a> [若观察者连采样时刻也不知道，哪个素数时钟最能增强辨路？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-prime-time-glimpse) · <a id="mirror-arc-qomega-proper-clock-rest-intervals"></a> [在每个采样点都对准的两只钟，中间最多还要偏离多少？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-proper-clock-rest-intervals) · <a id="mirror-arc-qomega-glimpse-endpoint-directions"></a> [同一时刻出发和抵达，只看一次中途方向能辨出绕行吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-glimpse-endpoint-directions) · <a id="mirror-arc-qomega-purity-helstrom-threshold"></a> [对角纯度刚降到四分之一以下时，两个去相干信道至少有多容易分辨？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-purity-helstrom-threshold) · <a id="mirror-arc-qomega-native-third-fringe"></a> [在两个子门与父门的相位读出中，分别制备三条支路。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-third-fringe) · <a id="mirror-arc-qomega-rational-throat-nonattainment"></a> [另一个有限帧的例子来自《量子几何》§39.11的八槽寄存器。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-rational-throat-nonattainment) · <a id="mirror-arc-qomega-native-loop-reference"></a> [三条有序闭路 $(14,65,33),(21,26,55),(35,39,22)$ 的地址积都是 $30030$，左右旋子各自的有序乘积均为 $+1$。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-loop-reference) · <a id="mirror-arc-qomega-native-clock-midpoint-resolution"></a> [在有理切换点的双钟例子中，一只中途时钟即可辨路。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-clock-midpoint-resolution) · <a id="mirror-arc-qomega-native-parent-phase-sign"></a> [在 $14\cdot65=910$ 的原生拼接上，取单对共轭零点的纵坐标 $\pm\gamma$，令 $A=\gamma\log14$、$B=\gamma\log65$。](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-parent-phase-sign) · <a id="mirror-arc-qomega-native-splice-clocks"></a> [六个素数各有一个正的计时权重，哪种校准能保留最多条一步与两步的等时关系？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-splice-clocks) · <a id="mirror-arc-qomega-native-splice-rational-clocks"></a> [原生门 $14,65,910$ 的两条正交路线，能在有理射线处切换速率，同时对齐外钟和内钟吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-splice-rational-clocks) · <a id="mirror-arc-qomega-native-arcs-splice"></a> [能在同一对端点找到一次正交与两次正交，连带符号的原生输运和素数相位都一样吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-arcs-splice) · <a id="mirror-arc-qomega-native-prime-frame-memory"></a> [把所有地址位同时按一个未知掩码翻转，下一帧沿用同一掩码能留下什么痕迹？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-prime-frame-memory) · <a id="mirror-arc-qomega-native-cube-full-spectrum"></a> [把六个素数方向的一阶近似用于任意地址叠加，最大的有限样本误差有多大？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-cube-full-spectrum) · <a id="mirror-arc-qomega-native-prime-cube"></a> [八分弧元的两刀比较读出全部 $64$ 个原生地址时，算术修正先出现在哪些地址对上？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-native-prime-cube) · <a id="mirror-arc-qomega-octant-cut-prime-quotient"></a> [两只按合数标记的时钟，如何在直达与绕行的读数中显出一个素数？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octant-cut-prime-quotient) · <a id="mirror-arc-qomega-octant-two-cuts"></a> [连续切两次，只给观察者最后的寄存器，还能找回两条弧的区别吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octant-two-cuts) · <a id="mirror-arc-qomega-two-copy-prime-return"></a> [同一批零点能让哪个素数在八态测量中先显出偏差？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-two-copy-prime-return) · <a id="mirror-arc-qomega-octant-cut-reference"></a> [观察者只读最后一次切割的输出，需要多大参照才能认出八分球的直达路线？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octant-cut-reference) · <a id="mirror-arc-qomega-resampled-seven-axes"></a> [一步读数相同，第二步复用选中的带符号门或从同一组门中独立重抽，平均回返读数相差多少？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-resampled-seven-axes) · <a id="mirror-arc-qomega-octant-clean-pilot"></a> [观察者留下一份同相位的原胞，能读回多少信息？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octant-clean-pilot) · <a id="mirror-arc-qomega-coplanar-prime-reference"></a> [相同的零点样本能否在共面的原胞重心上留下有符号读数？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-coplanar-prime-reference) · <a id="mirror-arc-qomega-purity-forces-route-difference"></a> [原胞纯度达到 $1/8$ 时，两种衰减还能给出相同输出吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-purity-forces-route-difference) · <a id="mirror-arc-qomega-quarter-rational-divisions"></a> [哪些正交有理端点之间能做等时二分或三分？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-quarter-rational-divisions) · <a id="mirror-arc-qomega-pure-memory-pell"></a> [纯记忆可以多接近原位？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-pure-memory-pell) · <a id="mirror-arc-qomega-mixed-separable-mirror"></a> [三次分开读，什么时候应当沿同一条对角线？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-mixed-separable-mirror) · <a id="mirror-arc-qomega-two-clock-dephasing"></a> [相同纯度能保留不同的拍号吗？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-two-clock-dephasing) · <a id="mirror-arc-qomega-parity-dephasing-agreement"></a> [在八态原胞内，一次整体衰减何时精确等价于两次局部衰减？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-parity-dephasing-agreement) · <a id="mirror-arc-qomega-octant-real-reference"></a> [一个参照比特能让实测量读回多少朝向信息？](appendix-g-prototile-reference-clocks.md#mirror-arc-qomega-octant-real-reference)

<a id="mirror-s-arc-rational-clock-split"></a> [同一圆弧展度、端点与实验室总时能给出哪些随行钟读数？](ch03-s04-mirror-clock-resolution.md#clock-field-rational-clock-split)

<a id="mirror-s-arc-fixed-clock-field"></a> [同一对端点的全部 S 弧能测出空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-fixed-clock-field)

<a id="mirror-s-arc-translated-clock-field"></a> [分点、半径和朝向都固定，只平移圆弧体，能辨认空间钟速吗？](ch03-s04-mirror-clock-resolution.md#clock-field-translated-clock-field)

<a id="mirror-s-arc-translated-orthogonal-response"></a> [平移同一圆弧体时，再把装置转一个直角能改善哪些钟场读数？](ch03-s04-mirror-clock-resolution.md#clock-field-translated-orthogonal-response)

<a id="mirror-s-arc-reunion-gyroscope"></a> [两只钟走不同的太极弧，能否以相同速度重逢、读数相同，而携带的陀螺相差一个直角？](ch03-s04-mirror-clock-resolution.md#clock-field-reunion-gyroscope)

<a id="mirror-s-arc-proper-speed-budget"></a> [速度方差能将太极回路的固有时亏量夹得多紧？](ch03-s04-mirror-clock-resolution.md#clock-field-proper-speed-budget)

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

<a id="mirror-native-three-record-phase-mixtures"></a>
[即使读到了三条路径的全部记录内积，仅凭一次接缝前后的路径测量，能断定是哪种机制产生了它们吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-record-phase-mixtures)

<a id="mirror-native-three-axis-record-tomography"></a>
[两段演化结束后，若返回原端口的概率为 $11/27$，能据此判定观察者在中点保存了路径标号吗？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-three-axis-record-tomography)

<a id="mirror-quarter-equal-clock-onboard-turn"></a>
**一次正交与两次正交可以同地、同时、等钟重逢。再给双方同一条行进指令，会走到哪里？** `MODEL` 取静态乘积时空 $dt^2-R^2ds^2_{S^3}$，$c=1$、$R=2/\pi$，所以每条大圆的四分之一弧长为一。沿用[两条路线的等钟标定](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)，从 $1$ 前往 $i$。直接路线先静止 $9/4$，再以速率 $12/13$ 走一段。折线经 $j$，以速率 $3/5$ 走两段，允许在转角瞬时换向。双方都在实验室时刻 $10/3$ 抵达。直接钟记录 $9/4+(13/12)(5/13)=8/3$，折线钟记录 $(10/3)(4/5)=8/3$。这些等式规定了速率与等待时间。

`ARGUED` 先用随空间 Levi-Civita 连接平行输运的有向指针。沿一段正交弧 $x\to y$，初始切向 $y$ 变为 $-x$，与 $x,y$ 都垂直的方向保持固定。若初始指针是 $j$，直接路线把它送为 $j$；折线第一段把它送为 $-1$，第二段仍为 $-1$。令双方从重逢点 $i$ 出发，沿各自指针走相同圆心角 $\theta$。两个末端是

$$
x_{\rm direct}=i\cos\theta+j\sin\theta,\qquad
x_{\rm via}=i\cos\theta-1\sin\theta .
$$

再走一个象限，双方分别到 $j$ 和 $-1$，其方向点的内积为零。若由外部标架直接指向同一目标 $j$，两者都到 $j$。指令所用的参照系是这里可检验的差别。

任意单位初始指针 $a i+b j+d k$ 在两条路线后分别为 $-a+bj+dk$ 和 $-b-aj+dk$，二者内积恰为 $d^2$。同样续行后，两末端内积为 $\cos^2\theta+d^2\sin^2\theta$。当 $\sin\theta=0$ 时，一切指针都给出相同位置。其余角度恰有 $+k,-k$ 两个有向指针给出相同位置。沿 $j$ 的指针给出上面的直角结果。这里计算的是圆球的平行输运。两路的几何末端不同时，要复现两个末端，确定性控制器就必须能区分在 $i$ 的两个状态，例如读取随身指针或一位路线记录。固定的原生门字以 $i$ 为输入时，只给出一个带符号的输出。初始指针为 $j$ 且续行一个象限时，直达分支选用原生地址 $65$，折行分支选用地址 $10$，即可分别复现带符号的末端 $j$ 与 $-1$。从 $i$ 出发，原生门字的末端限于 24 个带符号的 Hurwitz 单位。连续圆弧及其计时由几何模型给出。

<a id="mirror-quarter-midpoint-three-first-arrivals"></a>
**观察者只接收闪光，能读出折线经过了赤道的哪一侧吗？** `MODEL` 在静态圆球乘积时空中，半径为 $R$，取 $c=1$。折线的中点为 $m=bj+ck$。携初始指针 $+i$，在重逢点 $i$ 沿随身方向续行已知角 $0<\theta\le\pi/2$，在 $x=i\cos\theta-m\sin\theta$ 发出一次闪光。接收站位于 $j,-j,k$，共享时钟零点，发射时刻未知。最早光信号走最短大圆弧。令 $s=\sin\theta$，$t_0$ 为发射时刻加 $R\pi/2$，则三个首达时刻分别为

$$
t_j=t_0+R\arcsin(bs),\quad t_{-j}=t_0-R\arcsin(bs),\quad t_k=t_0+R\arcsin(cs).
$$

从前两站的平均值读出 $t_0$。于是 $b=\sin((t_j-t_0)/R)/s$，$c=\sin((t_k-t_0)/R)/s$。同一次闪光就确定有向中点。

`ARGUED` 对整个实赤道圆，未知公共时移使两座固定接收站只留下一个连续的到时差 $D(m)$。函数 $D(m)-D(-m)$ 在半圈后变号，故至少一对对径点无法区分。上述三站达到了最少站数。若每个时间戳的绝对误差至多 $\eta$，两个扣除基准后的时间误差 $u,v$ 满足 $|u|\le\eta,\ |u|+|v|\le2\eta$，因为前两站的半差绝对值与半和绝对值之和至多 $\eta$。正弦函数为 $1$-Lipschitz，故原始重建在 $(b,c)$ 平面的欧氏误差至多 $2\eta/(R\sin\theta)$。续行角趋于零时，同一时间分辨率对应更大的方向误差。

<a id="mirror-quarter-receiver-first-prime"></a>
**两只钟同读之后，怎样把一个可测的路线差接到素数谱上？** `MODEL` 仍取 $R=2/\pi$。从 $i$ 沿两条路线带来的 $j,-1$ 指针各走同一角 $\theta\in[0,\pi/2]$，两端在同一实验室时刻发光。静止于 $j$ 的接收站与两个光源的圆心角分别为 $\pi/2-\theta$ 和 $\pi/2$，测得首达时差 $\delta=R\theta$。保存两个时间戳，再用共用相位参考制备两个等幅、同时到达合束器的相干通道。把两时间戳之差按单位增益转成相位差 $\Gamma\delta$。这是由读出装置施加的耦合。

`ARGUED` 用书中[经典临界线声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)给出的有符号零点纵坐标 $\gamma$。每次独立抽取一个 $\Gamma$，两通道共用此次抽样。按重数给每个条目概率 $1/[Z(1+\gamma^2)]$，$Z=\sum_\gamma(1+\gamma^2)^{-1}$。写 $F(u)=\mathbb E\cos(\Gamma u)$，则平衡合束器的暗端概率为 $P(\theta)=(1-F(R\theta))/2$。[显式公式的斜率跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出 $F'(\log m+)-F'(\log m-)=\Lambda(m)/(Z\sqrt m)$。扫描覆盖 $0\le R\theta\le1$，而 $\log2<1<\log3$，故内部只有一处素数幂折点：

$$
\theta_0=\tfrac{\pi}{2}\log2,\qquad P'(\theta_0+)-P'(\theta_0-)=-\frac{R\log 2}{2Z\sqrt2}.
$$

任意有限零点表产生光滑的余弦和。观测到有限差分时，要判定折点还需给出尾项与测量误差界。

<a id="mirror-arc-same-path-memory-different-clocks"></a>
**同一赤道展度、同一记忆标记、同一条纹，是否固定了运动钟走过的时间？** `MODEL` 在平直实验室中，从同一事件同时发出两只钟，让它们沿互为镜像的路线运动，在实验室时间 $T/2$ 到达坐标 $\pm d$，其中 $d=(3/5)cT/2$，再于 $T$ 返回原点。考虑两种速度安排。第一种在前半程以 $3c/5$ 匀速向外，后半程原路返回。第二种在前半程用 $7/8$ 的时间以 $4c/5$ 向外，再用 $1/8$ 的时间以相同速率向内，后半程按相反顺序折返。两者都满足中点条件，因为 $(7/8-1/8)(4/5)=3/5$。允许理想瞬时换向。每种安排内两只钟读数相等。用始终留在实验室的钟作参考，第一种的固有时为 $4T/5$，第二种为 $3T/5$。

`ARGUED` 单独用两路相干制备读取记忆。在两种速度安排中都指定等幅和纯标记 $d_0=(1,0)$、$d_1=(3/5,4/5)$，匹配其他自由度并扫描已标定的相对相位 $\phi$。平衡合束的亮端概率都是 $(1+(3/5)\cos\phi)/2$。若对每一轮的两路取相同先验，只读标记，最佳识路成功率为 $(1+\sqrt{1-|\langle d_0,d_1\rangle|^2})/2=9/10$。每种安排内与固有时成比例的共同相位在两路相减时消失。实验室比钟能读出两种安排相差的 $T/5$；条纹与这对标记给出同样的统计。这里的钟、路线标记和末端合束是三个独立指定的观测步骤。

<a id="mirror-arc-regional-clocks-radar-and-volume"></a>
[三座球壳站的钟、雷达回波与体积](ch03-s04-radar-clock-inversion.md#mirror-arc-regional-clocks-radar-and-volume)

<a id="mirror-arc-shell-volume-from-grazing-returns"></a>
[由掠射回波直接测量整个壳层的体积](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-from-grazing-returns)

<a id="mirror-arc-shell-volume-and-local-noise"></a>
[计时误差对体积和局部尺规的影响](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-and-local-noise)

- <a id="mirror-equator-acceleration-limited-clock"></a> [一只真实的钟在赤道刹停再往回走，给定推力能走出多远，又最多能积累多少固有时？](ch03-s04-mirror-clock-resolution.md#clock-field-equator-acceleration-limited-clock)
- <a id="mirror-equator-bounded-clock-range"></a> [在同样的加速度与赤道预算内，旅钟能读出哪些固有时？](ch03-s04-mirror-clock-resolution.md#clock-field-equator-bounded-clock-range)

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
### D.5.13.1 四面体路径记录及其判别 {#mirror-tetrahedral-path-discrimination}

从[四路见证](#mirror-native-four-path-phase-witness)出发，[三相位可见度阈值](#mirror-tetra-three-phase-threshold)和[可行混合](#mirror-tetra-native-mask-weights)刻画哪些标量相位制备可以重现这些记录。要在实验中区分制备，可把[单次通过](#mirror-tetra-single-use-distance)与[重复二元读出](#mirror-tetra-repeated-binary-readout)相比较。

- <a id="mirror-native-tetra-record-phase-threshold"></a> [同等比例削弱所有路径间的相干性，要削弱多少才能把四面体记录解释为标量相位噪声？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-tetra-record-phase-threshold)
- <a id="mirror-native-four-path-phase-witness"></a> [增加第四条相干参考路径，能否用一个有误差容限的量排除所有随机标量相位模型？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-four-path-phase-witness)
- <a id="mirror-tetra-three-phase-threshold"></a> [如果开关只能选三个等分相位，四条路径在什么可见度下仍能复现四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-three-phase-threshold)
- <a id="mirror-native-fiber-slice-phase-threshold"></a> [从同一组旋子沿不同虚轴切出相位圆，哪一刀能复现更高的四路径可见度？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-fiber-slice-phase-threshold)
- <a id="mirror-tetra-native-mask-weights"></a> [四条等时路径的相位读数达到标量上界时，还剩多少种解释？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-native-mask-weights)
- <a id="mirror-tetra-single-use-distance"></a> [只让四条路径经过一次接缝，能以多大把握认出四面体记录？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-single-use-distance)
- <a id="mirror-tetra-repeated-binary-readout"></a> [一次合束的判别优势很小，重复试验要几次才能把平均误判率压到百分之一？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-tetra-repeated-binary-readout)

### D.5.13.2 观察窗与六拍输运 {#mirror-observer-window-and-six-beat-transport}

[两个原生方向首次进入同一窗口](#mirror-native-first-overlapping-slices)给出观察窗的宽度。固定窗口后，可比较[每拍都作切口](#mirror-native-sixfold-projection-transport)与[保留全部试次并丢弃中途记录](#mirror-native-sixbeat-unread-all-trials)的读数。

<a id="mirror-native-first-overlapping-slices"></a>
[记忆窗容许多大的正交残差，才会把两种原生方向都收进来？](ch03-s04-s01-finite-signed-hopf-grid.md#finite-phase-native-first-overlapping-slices)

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

$s_1+s_2$ 随 $y$ 下降，在 $y=v$ 时等于 $\sqrt{|1-2u|}$。若该值小于 $a$，解 $s_1+s_2=a$ 就得到第二行。第一行的等号要求较短的取样段沿光线运动；第二行若 $p=0$，两段去程在上界处都沿光线运动。对于正钟读数与严格类时运动，第一行的上界和第二行在 $p=0$ 时的上界都只能逼近。第二行在 $p>0$ 时，沿上述两段直线去程并直线返回即可取等。$B=0$ 是分段光线的理想极限。特别在实验室的 $T/4$，上界简化为 $y_{\max}=\tfrac12\sqrt{q^2-p^2}$。取有理展度 $\nu=1/3$，即 $r=3/5,q=4/5$。若重逢读数为 $3T/5$，则此刻离轴距离至多为 $(\sqrt3/5)cD$，在理想折线协议中恰可达到。若读数为 $4T/5$，则每个去程时标的上界均为零。这样，端点钟和一个带实验室时标的位置标记给出了可以直接互相核对的两项观测。

<a id="mirror-minimal-arc-composable-camera-slices"></a>
**两张各自符合端点钟的照片，能否来自同一条路线？** `MODEL` 沿用[单时标的绕行实验](#mirror-minimal-arc-clock-transverse-excursion)。每半程历时 $D=T/2$，去程轴向位移为 $rcD$，$0<r<1$，记 $q=\sqrt{1-r^2}$。在去程时刻 $u_iD$ 拍下横向位置向量 $z_i$，位置用 $cD$ 归一化，轴向坐标未测。取 $0=u_0<\cdots<u_m=1$、$z_0=z_m=0$。从去程起点到回程终点的累计固有时读数是 $BT$。

`ARGUED` 记 $\delta_i=u_i-u_{i-1}$、$d_i=|z_i-z_{i-1}|$。每个 $d_i$ 都须不超过 $\delta_i$。满足这一条件时，令 $s_i=\sqrt{\delta_i^2-d_i^2}$、$C=\sum_i s_i$。所有照片和钟读数可以拼成一条分段因果路线，当且仅当 $0\le B\le q$ 且

$$
 C\ge\sqrt{r^2+\max(2B-q,0)^2}.
$$

若第 $i$ 段轴向位移为 $x_i$，以 $D$ 归一化的固有时至多为 $\sqrt{s_i^2-x_i^2}$。向量 $(x_i,\sqrt{s_i^2-x_i^2})$ 的长度为 $s_i$，而 $\sum_i x_i=r$。三角不等式给出去程至多累积 $D\sqrt{C^2-r^2}$ 的固有时，且必须有 $C\ge r$。取 $x_i=rs_i/C$ 并在每对相邻事件间直行可取到上界。回程至多贡献 $qD$。保持各时标位置，在每个直段上等时加入相反的垂直速度分量，可以把总钟读数连续降到分段光线的零极限。若要求每段严格类时，还须每个 $d_i<\delta_i$、$C>r$ 且 $B>0$。

取 $r=3/5$、$B=3/5$，在去程的三分之一、三分之二时刻都拍到距离轴 $4cD/25$ 的钟。若两个横向方向相同，则 $C=(2\sqrt{481}+25)/75$，允许的最大 $B$ 约为 $0.74751$。若方向相反，则 $C=(2\sqrt{481}+7)/75$。此时各段仍可因果通行，但最大 $B$ 约为 $0.55806$，与重逢读数冲突。一般地，若两方向夹角为 $\theta\in[0,\pi]$，中段的横向位移是 $2(4/25)\sin(\theta/2)$。代入上式即得 $\theta$ 至多约为 $143.85^\circ$。整体转动观察坐标保留这一相对夹角和判定。

<a id="mirror-minimal-arc-simultaneous-peak-radii"></a>
**一条路线能在两个时标上同时达到各自的最大绕行半径吗？** `MODEL` 沿用[多时标拼接条件](#mirror-minimal-arc-composable-camera-slices)，让相机在去程的 $uD$ 和 $(1-u)D$ 各曝光一次，其中 $0<u<1/2$。两张照片都只记录到轴的距离。令 $a=\sqrt{r^2+\max(2B-q,0)^2}$，求两个归一化半径中较小者所能达到的最大值。

`ARGUED` 若两个半径都至少为 $y$，首段和末段各自的 $s_i$ 至多为 $\sqrt{u^2-y^2}$，中段的 $s_i$ 至多为 $1-2u$。让两次拍到同一个横向向量、长度恰为 $y$，这三个界便同时取等。因此所求半径为

$$
 y_{\rm both}=
 \begin{cases}
 u,&a\le1-2u,\\
 \sqrt{u^2-(a-1+2u)^2/4},&a>1-2u .
 \end{cases}
$$

只在一个时刻曝光时，达到光锥截面的半径 $u$ 要求 $a^2\le1-2u$。两个时刻都达到该半径，则要求 $a\le1-2u$。故当 $0<a<1$ 且 $(1-a)/2<u\le(1-a^2)/2$ 时，两张照片分别都能达到各自的光锥上界，同时曝光就给出更小的共同上界。单张照片在这个光锥边界达到等号，要求最短采样段沿光线运动。严格类时路线可以逼近它。

取 $r=B=3/5$、$q=4/5$，让 $u=1/5$。两张照片分别允许半径 $cD/5$。即便方位完全自由，同一条路线两次都能达到的半径至多为 $cD\sqrt{(3\sqrt{13}-9)/50}\simeq0.190612\,cD$。此共同上界由三段类时直线及直线回程实现。因而自由选择每次观察的方位，也须保留两次观察之间同一段可用的行进时间。

<a id="mirror-minimal-arc-camera-quarter-power"></a>
**相机的微小位置误差会把推算的钟时上界改变多少？** `MODEL` 取[单次去程曝光](#mirror-minimal-arc-clock-transverse-excursion)，固定 $0<u<1$、$0<r<1$。比较可行的两个横向半径 $y,y'$，以 $cD$ 为单位，满足 $|y-y'|\le e$。记 $C(y)=\sqrt{u^2-y^2}+\sqrt{(1-u)^2-y^2}$，$q=\sqrt{1-r^2}$。给定位置记录后，可达到的最大重逢钟与实验室总时长之比是

$$
 L(y)=\frac{q+\sqrt{C(y)^2-r^2}}{2},\qquad C(y)\ge r .
$$

`ARGUED` 在两个内层根号及 $\sqrt{C^2-r^2}$ 都为正的闭区间内，$L$ 的导数有界，位置误差至多按常数倍线性传递。包括光锥边界在内则有统一界 $|L(y)-L(y')|\le e^{1/4}$。事实上，对 $\delta=u$ 或 $1-u$，两个可行半径都小于等于 $\delta$，故每个内层根号的变化至多为 $\sqrt{2\delta e}$。相加给出 $|C-C'|\le2\sqrt e$。利用 $C,C'\le1$ 对外层根号再取一次平方根差的上界，即得所述指数。

这个指数已经能在一个有理几何配置中取到其阶。固定 $u=(1-r^2)/2$、$y_0=u$，于是 $C(y_0)=r$，$L(y_0)=q/2$。将相机记录向内移 $e$，令 $z=\sqrt{2ue-e^2}$，则 $C(y_0-e)=z+\sqrt{r^2+z^2}$。因此

$$
 L(y_0-e)-L(y_0)=\tfrac12\sqrt{2zC(y_0-e)},\qquad
 \lim_{e\downarrow0}\frac{L(y_0-e)-L(y_0)}{e^{1/4}}
 =\sqrt{r/2}\,(2u)^{1/4}.
$$

例如 $r=3/5$、$u=8/25$ 时，极限系数为 $\sqrt6/5$。在同一邻域改用任何大于 $1/4$ 的指数，都无法得到有限的统一误差常数。原因可以落实到两项同时满足的边界条件。最短取样段耗尽横向光程，同时整条去程耗尽可供轴向位移使用的时长。此时的等号含有类光段。这个误差估计针对由位置推算的最大钟时，钟本身的直接计时精度须另行标定。

<a id="mirror-minimal-arc-clock-compatibility-overlap"></a>
**一对方向共用同一钟预算，就能把它们的相干重叠记作一吗？** 在[两张横向照片](#mirror-minimal-arc-composable-camera-slices)的算例中，$r=B=3/5$，两个半径均为 $4/25$。钟预算允许的相对方位角是 $0\le d\le\theta_*$，其中 $\pi/2<\theta_*<\pi$。取横向平面中的三个方向 $e_1,e_2,-e_1$。将两两相容记为一、不相容记为零，矩阵为

$$
 K=\begin{pmatrix}1&1&0\\1&1&1\\0&1&1\end{pmatrix}.
$$

`ARGUED` 对 $x=(1,-1,1)$，有 $x^{\mathsf T}Kx=-1$。归一化态的 Gram 矩阵必须半正定，所以这项钟时判定无法直接提供三条路径的相干重叠。它判定每对照片之间是否存在一段允许的运动。

`MODEL` 若设计路径标记，使相反两方向对应正交的归一化态 $\psi_1,\psi_3$，中间方向对应态 $\psi_2$，则有 $|\langle\psi_1,\psi_2\rangle|^2+|\langle\psi_3,\psi_2\rangle|^2\le1$。左边是中间态投影到两个正交标记上的总概率。若两组相邻方向的条纹可见度相同，便都至多为 $1/\sqrt2$。在平衡双路合束并扫描参考相位时，各组亮端口的峰值至多为 $(1+1/\sqrt2)/2\simeq0.85355$。令中间态为 $(\psi_1+\psi_3)/\sqrt2$ 即可达到等号。

也可以给连续方向选定一整族相干标记。对圆周上每个方向，取以它为中心、弧长为 $\theta_*$ 的圆弧指示函数，并在 $L^2$ 中归一化。两标记的内积等于重叠弧长除以 $\theta_*$，在最短角距 $d\in[0,\pi]$ 时为 $\max(1-d/\theta_*,0)$。于是钟预算内部的方向对有正重叠，在恰好相切的可行边界上重叠降到零。这个标记方案给出了额外的可见度预测，可用合束器比较。

<a id="mirror-minimal-arc-sampled-right-turn-defect"></a>
**把两段正交位移直连成一步，会怎样改变重逢钟的允许范围？** 在[多时标实验](#mirror-minimal-arc-composable-camera-slices)中，记相邻两段的归一化时长为 $\delta_i>0$，各段横向平均速度为 $v_i=(z_i-z_{i-1})/\delta_i$，速度以 $c$ 为单位。添上一个非负分量得到单位向量 $U_i=(v_i,\sqrt{1-|v_i|^2})$。精读取样时各段贡献 $s_i=\delta_i\sqrt{1-|v_i|^2}$，删去中间照片后，直连两端给出的贡献记为 $s_{\rm coarse}$。

`ARGUED` 展开平方，利用 $|U_i|=1$，得到

$$
 s_{\rm coarse}^2-(s_1+s_2)^2=\delta_1\delta_2\,|U_1-U_2|^2 .
$$

更一般地，把一串连续小段并成一步时，右边为 $\sum_{i<j}\delta_i\delta_j|U_i-U_j|^2$。在细读数据满足 $C_{\rm fine}\ge r$ 时，加回采样点保持最大钟读数的充要条件，是细段的横向平均速度全都相同。这里比较的是与位置数据相容的最大钟读数，两种记录也可能容许同一个较小读数。

沿用[两段正交位移的原生门计时算例](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-right-turn-proper-time-witness)，补入一段返回轴线的运动。取三个去程时段 $\delta=(1/4,1/4,1/2)$，横向平均速度依次为 $(3/5,0)$、$(0,3/5)$、$(-3/10,-3/10)$。去程末端的横向位移为零。只记录去程半程的横向位置，把前两段直连，得 $C_{\rm coarse}=\sqrt{82}/10$。再拍下去程四分之一时刻的位置，前两段的正交位移可以分别辨认，此时 $C_{\rm fine}=2/5+\sqrt{82}/20$。取 $r=3/5$，把两值代入 $(4/5+\sqrt{C^2-r^2})/2$，粗读与细读允许的最大 $B$ 分别约为 $0.73912$ 与 $0.70299$。若重逢钟读出 $18T/25$，粗读可以相容，加上这张照片就能排除该路线。若交换等长的头两段，四分之一时刻的横向位置会改变，亏量与两个钟上界均保持相同。

<a id="mirror-minimal-arc-camera-radius-exclusion"></a>
**相机位置要有多准，两张照片与端点钟的冲突才仍可判定？** `MODEL` 在[反向照片实验](#mirror-minimal-arc-composable-camera-slices)中保留 $r=B=3/5$。在去程的三分之一和三分之二处，两个相机中心读数为 $h e$ 和 $-h e$，其中 $h=4/25$，$e$ 是横向单位向量。两次真实位置可各自在中心周围半径 $\epsilon$ 的闭球内变化，长度以 $cD$ 为单位。

`ARGUED` 设 $k=\max(h-\epsilon,0)$。首末两段的横向位移至少为 $k$，中段至少为 $2k$。取真实位置 $ke,-ke$，三个下界同时取到。因此两张照片所允许的最大 $C$ 为 $2\sqrt{1/9-k^2}+\sqrt{1/9-4k^2}$。令它等于钟读数所需的 $a=\sqrt{13}/5$，写 $x=\sqrt{1/9-k^2}$，即得 $2x+\sqrt{4x^2-1/3}=a$。解得 $x=(a^2+1/3)/(4a)$、$k^2=23/975$。位置误差的临界半径为

$$
 \epsilon_*=\frac4{25}-\sqrt{\frac{23}{975}}\simeq0.00641047 .
$$

只要两次误差均小于这个确定的上界，所报位置与所报固有时就无法同属一条路线。误差允许到 $\epsilon_*$，两位置朝轴各挪动 $\epsilon_*$ 便有一条类时路线恰好给出该钟读数。

对一般凸定位区域也能给出短的排除证书。设第 $j$ 个真实横向位置属于紧凸集 $K_j$，端点为零，定义支撑函数 $h_{K_j}(w)=\max_{z\in K_j}w\cdot z$。任选一组横向向量 $p_i$，则这些位置所容许的每个 $C$ 都满足

$$
 C\le\sum_{i=1}^m\delta_i\sqrt{1+|p_i|^2}
       +\sum_{j=1}^{m-1}h_{K_j}(p_{j+1}-p_j).
$$

各段的不等式来自 $(p_i,1)$ 与 $(z_i-z_{i-1},s_i)$ 的柯西不等式，按位置合并一次项就得到支撑函数。只需一组 $p_i$ 使右侧低于所需的 $a$，即可排除整个定位区域。若最大值在各段 $d_i<\delta_i$ 的位置取得，取 $p_i=(z_i-z_{i-1})/s_i$。对每一项单独变动 $z_j$ 的一阶最优条件，正好使 $z_j$ 达到相应支撑函数的最大值，证书取等。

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

- <a id="mirror-arc-clifford-path-sum-depends-on-route-measure"></a> [同一紧致环面上，等预算、共端点的弧是否唯一确定归一化路径和？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#four-turn-phase-clifford-path-sum-depends-on-route-measure)
- <a id="mirror-arc-all-diagonal-trigram-right-turn-reunions"></a> [四拍直角重逢在整个连续起点球上还允许哪些三爻？](appendix-g-native-population-clock-calibration.md#four-turn-gates-all-diagonal-trigram-right-turn-reunions)
- <a id="mirror-arc-native-four-tick-fractran-address-trace"></a> [一次与两次转向的四拍重逢能否由一个整数 FRACTRAN 程序实际读出？](appendix-g-native-population-clock-calibration.md#four-turn-gates-native-four-tick-fractran-address-trace) · <a id="mirror-arc-octant-cyclic-gate-acceptance"></a> [根八分球按面积均匀取方向，一个固定观察方位的过门概率是多少？](appendix-g-octant-gate-area.md#mirror-arc-octant-cyclic-gate-acceptance)
- <a id="mirror-arc-octant-three-view-angular-posterior"></a> [长时间可执行的路径都穿过同一角窗时，能从末态读回观察方位吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-three-view-angular-posterior)
- <a id="mirror-arc-octant-unique-surviving-orientation"></a> [根球面只取样一次，一条很长的可执行地址还能同时属于几个固定观察方位？](appendix-g-octant-gate-area.md#mirror-arc-octant-unique-surviving-orientation)
- <a id="mirror-arc-octant-aperture-entrance-determinants"></a> [入口矩阵的行列式与一帧寄存器](appendix-g-octant-gate-area.md#mirror-arc-octant-aperture-entrance-determinants)
- <a id="mirror-arc-octant-orientation-tangent-cuts"></a> [只读取球面角度，能用两个二元切割把三个方位分开吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-orientation-tangent-cuts)
- <a id="mirror-arc-octant-sharp-perpendicular-cut-error"></a> [若两个二元读头必须相互垂直，最优摆放还会错判多少观察方位？](appendix-g-octant-gate-area.md#mirror-arc-octant-sharp-perpendicular-cut-error)
- <a id="mirror-arc-octant-chair-orbit-clock-offsets"></a> [对 64 门沿三轴循环逐个比钟，一个共同总量能校准多少个钟表零点？](appendix-g-octant-gate-area.md#mirror-arc-octant-chair-orbit-clock-offsets)
- <a id="mirror-arc-octant-three-clock-spectral-signs"></a> [配对零点留下钟差的余弦后，恢复先后顺序最少要读几次正弦？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-three-clock-spectral-signs)
- <a id="mirror-arc-octant-orbit-calibration-area-gain"></a> [若全局比钟按球面立体角加权，哪条三点轨道宜由总量反推？](appendix-g-octant-gate-area.md#mirror-arc-octant-orbit-calibration-area-gain)
- <a id="mirror-arc-octant-triplet-clock-wrap-gap"></a> [比较一条直达边与两段接续边，三个余弦能否检出一次整周回绕？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-triplet-clock-wrap-gap)
- <a id="mirror-arc-octant-three-clock-raw-cosine-gap"></a> [如果误差加在探测器的原始余弦读数上，多大误差会掩盖一次整周回绕？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-three-clock-raw-cosine-gap)
- <a id="mirror-arc-octant-lift-error-checkpoints"></a> [同一空间旋转闭合后，要以多高的精度保存每条边的旋量，才能读出一次绕行？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-lift-error-checkpoints)
- <a id="mirror-arc-octant-zero-winding-prime-clock-density"></a> [在正黎曼零点上逐个比钟，复用同一素数步长会改变整周回绕的频率吗？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-zero-winding-prime-clock-density)
- <a id="mirror-arc-octant-zero-winding-fejer-prime-bias"></a> [把探测窗平滑后，哪两个素数决定绕行读数的首项偏差？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-zero-winding-fejer-prime-bias)
- <a id="mirror-arc-octant-growing-winding-window"></a> [能否随零点高度不断收窄探测窗，同时保留可计算的素数偏差？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-growing-winding-window)
- <a id="mirror-arc-octant-fixed-total-clock-winding"></a> [逐个零点保持相同的终点相位与总钟差，能否只靠中途切分改变回绕读数？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-fixed-total-clock-winding)
- <a id="mirror-arc-octant-collision-moment-berry-regularity"></a> [八分球内多条独立方向经过多少层才分到不同子胞？这怎样决定贝里读数的边界导数？](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-moment-berry-regularity)
- <a id="mirror-arc-octant-address-entropy-orders"></a> [用一条方向编码地址与用多条方向寻找同胞，对观察者提出相同的记忆需求吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-address-entropy-orders)
- <a id="mirror-arc-octant-collision-leading-berry-constant"></a> [哪些角点决定面积碰撞及贝里边界导数的首项系数？](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-leading-berry-constant)
- <a id="mirror-arc-octant-collision-coefficient-index-one"></a> [面积矩指数从上方趋近一时，角点首项系数怎样增长？](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-coefficient-index-one)
- <a id="mirror-arc-octant-collision-posterior-directions"></a> [只知道多条方向在每一层都占同一子胞，能在原球面上把它们定位到哪里？](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-posterior-directions)
- <a id="mirror-arc-octant-rim-zeta-collision"></a> [只统计八分球三条外边上的同胞角点，能否直接读出经典黎曼零点？](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-zeta-collision)
- <a id="mirror-arc-octant-rim-divisibility-correlation"></a> [同一个八分球边界地址的两个互素整除门，其通过率能直接相乘吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-divisibility-correlation)
- <a id="mirror-arc-octant-rim-heat-landau-signs"></a> [用正的高斯窗扫描原始边界地址，线性主项的余差能长久保持同号吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-heat-landau-signs)
- <a id="mirror-arc-octant-native-hurwitz-bright-floor"></a> [§38.18 的 64 个原生双侧旋子能把边地址的多少强度送进标量端口？](appendix-g-octant-gate-area.md#mirror-arc-octant-native-hurwitz-bright-floor)
- <a id="mirror-arc-octant-positive-rim-window-phase"></a> [怎样在有限地址数下，用非负探测窗读到主项两侧的余差？](appendix-g-octant-gate-area.md#mirror-arc-octant-positive-rim-window-phase)
- <a id="mirror-arc-octant-rim-orthogonal-zero-channels"></a> [把同一个边界地址投到两条正交读出轴后，黎曼零点对应的极点会同时消失吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-rim-orthogonal-zero-channels)
- <a id="mirror-arc-octant-trivial-zero-hidden-angular-poles"></a> [在哪些平凡零点处，两条正交读数的极点会在总量中互相抵消？](appendix-g-octant-gate-area.md#mirror-arc-octant-trivial-zero-hidden-angular-poles)
- <a id="mirror-arc-octant-first-zero-angular-split"></a> [第一个黎曼零点在两个正交观测方向上各留下多少信号？](appendix-g-octant-gate-area.md#mirror-arc-octant-first-zero-angular-split)
- <a id="mirror-arc-octant-collision-prime-real-edges"></a> [按整个父球面的面积抽取子胞后，素数幂读数的实收敛边界在哪里？](appendix-g-octant-gate-area.md#mirror-arc-octant-collision-prime-real-edges)
- <a id="mirror-arc-octant-split-prime-adaptive-natural-boundary"></a> [只沿一个分裂素数的幂走，逐地址选门会怎样改变端口级数？](appendix-g-octant-gate-area.md#mirror-arc-octant-split-prime-adaptive-natural-boundary)
- <a id="mirror-arc-octant-hurwitz-angular-leakage-law"></a> [在全部可见的互素边地址上，原生门平均有多少强度留在标量端口外？](appendix-g-octant-gate-area.md#mirror-arc-octant-hurwitz-angular-leakage-law)
- <a id="mirror-arc-octant-hurwitz-pell-envelope"></a> [哪些有理地址最接近原生门的半强度极限？](appendix-g-octant-gate-area.md#mirror-arc-octant-hurwitz-pell-envelope)
- <a id="mirror-arc-octant-native-parity-priority"></a> [固定的“首条可整除门”能否选出每个边地址的最亮结果？](appendix-g-octant-gate-area.md#mirror-arc-octant-native-parity-priority)
- <a id="mirror-arc-octant-priority-bit-angular-precision"></a> [输出只有一位优先选择，读出这一位需要多少角精度？](appendix-g-octant-gate-area.md#mirror-arc-octant-priority-bit-angular-precision)
- <a id="mirror-arc-octant-one-two-cyclic-frame-orientation"></a> [同一原生门走一次与走两次，换观测角能对齐多少路径信息？](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-cyclic-frame-orientation)
- <a id="mirror-arc-octant-one-two-signed-spinor-witness"></a> [把翻向标尺带到旋量层后，一次门与两次门的符号还相同吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-signed-spinor-witness)
- <a id="mirror-arc-octant-each-gate-ten-two-step-words"></a> [只测初态与末态，能否辨认一个原生门走了一步还是两步？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-each-gate-ten-two-step-words)
- <a id="mirror-arc-octant-midpoint-rational-marker"></a> [一次中途读数怎样辨认一门路径与等端点的两门路径？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-midpoint-rational-marker)
- <a id="mirror-arc-octant-one-scalar-midpoint-detector"></a> [中途若只记录一个标量强度，仍能区分 64 种门和空闲吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-one-scalar-midpoint-detector)
- <a id="mirror-arc-octant-endpoint-bayes-length-error"></a> [首尾已知时，判断一次或两次门的最小平均误判率是多少？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-endpoint-bayes-length-error)
- <a id="mirror-arc-octant-native-additive-clock-classification"></a> [能给每个原生门分配一个固定的正时长，并要求一步与等端点的两步总是等时吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-native-additive-clock-classification)
- <a id="mirror-arc-octant-state-clock-stability"></a> [让一步的时长依赖当前状态，能否在三步闭环中同时保持正性与一步、两步等时？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-state-clock-stability)
- <a id="mirror-arc-octant-coherent-equal-budget-path-sum"></a> [所有路径的端点等价且总预算相同，能确定路径积分的亮强度吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-coherent-equal-budget-path-sum)
- <a id="mirror-arc-octant-spin-sign-conditioned-return"></a> [已知一个原生门字在射影上完全闭合，带符号的端点有多大概率也闭合？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-spin-sign-conditioned-return)
- <a id="mirror-arc-octant-noncommuting-history-invariant"></a> [反复应用全部“一步换两步”规则，会不会把所有同端点的路径都识别成同一条？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-noncommuting-history-invariant)
- <a id="mirror-arc-octant-five-leaf-budget-order"></a> [同一个有序门字、同一个正总预算，层级拼接能唯一确定各段的用时吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-five-leaf-budget-order)
- <a id="mirror-arc-octant-spectre-chair-signed-leaf-count"></a> [在 §30.9 的两种层级上，叶胞的拼接数能否保留旋量负号？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spectre-chair-signed-leaf-count)
- <a id="mirror-arc-octant-cyclic-spin-prime-landau"></a> [黎曼零点上的素数钟怎样读出一次门与两次门的带符号差别？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-cyclic-spin-prime-landau)
- <a id="mirror-arc-octant-recursive-stop-budget"></a> [每次 $L=3\mapsto L'=0$ 都守恒一份预算，能否因此断定所有分支都会在有限帧数内结束？](appendix-g-octant-gate-area.md#mirror-arc-octant-recursive-stop-budget)
- <a id="mirror-arc-octant-one-two-cut-zero-readout"></a> [在同一八分原胞上，一次正交切割与先后两次切割能读出同一个零点信号吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-one-two-cut-zero-readout)
- <a id="mirror-arc-octant-four-signed-clock-curvatures"></a> [只保存两只模三寄存器，观察者还能读出哪些带符号的闭环钟差？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-signed-clock-curvatures)
- <a id="mirror-arc-octant-free-four-spinor-loop"></a> [两只三元寄存器上全部可加钟差都为零，两条历史还可能相差一个旋量负号吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-free-four-spinor-loop)
- <a id="mirror-arc-octant-rh-rational-curvature-inverse"></a> [能从黎曼零点上的正强度读回一个有理闭环钟差，包括它的符号吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-rh-rational-curvature-inverse)
- <a id="mirror-arc-octant-identical-endpoint-prime-clock"></a> [完全相同的带符号末态能否携带不同的素数钟相位？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-identical-endpoint-prime-clock)
- <a id="mirror-arc-octant-history-ihara-zeta"></a> [把不能再缩短的闭环当作素路径，原生门的历史图有什么精确显式公式？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-history-ihara-zeta)
- <a id="mirror-arc-octant-ihara-phase-threshold"></a> [给历史图的一条边加上相位，哪些谱根还在原来的临界圆上？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ihara-phase-threshold)
- <a id="mirror-arc-octant-ihara-four-flux-test"></a> [四个独立相位都开启时，几步闭环足以检验全部顶点谱根？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ihara-four-flux-test)
- <a id="mirror-arc-octant-isospectral-observer-circle"></a> [知道所有步数的闭环总迹，能恢复观察者在一条指定路径上读到的相位吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-isospectral-observer-circle)
- <a id="mirror-arc-octant-twelve-exposure-phase-readout"></a> [只读四步闭环总迹，怎样主动恢复四条弦各自的相位？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-twelve-exposure-phase-readout)
- <a id="mirror-arc-octant-eleven-rational-phase-settings"></a> [观察者只用有理四分之一转，几次总迹就能复原全部弦相位？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-eleven-rational-phase-settings)
- <a id="mirror-arc-octant-unrestricted-linear-phase-lower-bound"></a> [若每次可独立选择四个任意参考相位，还能在线性读出中省去第十一次测量吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-unrestricted-linear-phase-lower-bound)
- <a id="mirror-arc-octant-graph-threshold-prime-clock"></a> [以经典黎曼零点为时钟，历史图的单边相位有多少次通过临界圆检验？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-graph-threshold-prime-clock)
- <a id="mirror-arc-octant-four-prime-loop-trace-bias"></a> [四个独立素数钟怎样分别进入四步与六步的闭环测量？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-prime-loop-trace-bias)
- <a id="mirror-arc-octant-four-prime-circle-fraction"></a> [四只不同素数钟驱动同一历史图，临界圆检验的通过率是否确实存在？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-prime-circle-fraction)
- <a id="mirror-arc-octant-loop-phase-error-margin"></a> [四只钟各自偏转一点，有限样本里已作出的临界圆判断会改变吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-loop-phase-error-margin)
- <a id="mirror-arc-octant-rh-phase-recovery"></a> [同一列实数总迹能否读出四条路径的复相位？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-rh-phase-recovery)
- <a id="mirror-arc-octant-eighteen-zero-inversion"></a> [经典零点时钟需要采多少次，才能做一次有误差界的有限反演？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-eighteen-zero-inversion)
- <a id="mirror-arc-octant-four-zero-quadrature"></a> [改变共同参考能否同时压低零点时钟的系统偏差和所需采样高度？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-four-zero-quadrature)
- <a id="mirror-arc-octant-rh-neighbor-phase-drift"></a> [用零点读出一条弦相位时，首阶误差由哪几条路径贡献？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-rh-neighbor-phase-drift)
- <a id="mirror-arc-octant-finite-turn-leakage"></a> [用 64 种固定转向覆盖任意深度的边地址，调暗误差能有多小？](appendix-g-native-phase-readouts.md#mirror-arc-octant-finite-turn-leakage)
- <a id="mirror-arc-octant-coherent-read-frame-errors"></a> [同一个局部转向误差跨 64 帧后会留下多少强度？](appendix-g-native-phase-readouts.md#mirror-arc-octant-coherent-read-frame-errors)
- <a id="mirror-arc-octant-four-quaternion-loop-reconstruction"></a> [把四条独立闭环的记忆升为旋量后，要拼接几条路径才能识别手性？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-four-quaternion-loop-reconstruction)
- <a id="mirror-arc-octant-width-and-spectre-period"></a> [在六比特计数窗中，§30.9 的 Spectre 读数最小周期是多少，Chair44 从第几代起恒为零？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-width-and-spectre-period)
- <a id="mirror-arc-octant-native-bilateral-swap-count"></a> [在 64 个原生双侧门中，有多少对标签确实能解释成同一个观察坐标系的交换？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-native-bilateral-swap-count)
- <a id="mirror-arc-octant-ten-replacements-read-backwards"></a> [把两次半拍的门交换先后，原来与一步等价的输运还相同吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ten-replacements-read-backwards)
- <a id="mirror-arc-octant-spectre-two-readout-prime-order"></a> [同样的单端口连续读两代，什么时候能复原 §30.9 的两种叶计数？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spectre-two-readout-prime-order)
- <a id="mirror-arc-octant-spectre-five-memory-defect"></a> [提高五进计数精度能填补单端口丢掉的那一层替换记忆吗？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spectre-five-memory-defect)
- <a id="mirror-arc-octant-one-missing-quinary-digit"></a> [跨帧时额外保留哪一位，才能恢复五个读数完全相同的完整态？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-one-missing-quinary-digit)
- <a id="mirror-arc-octant-spectre-pell-zero-clock"></a> [Spectre 的层级展开能否自带一个在经典零点处可校准的四弦时钟？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spectre-pell-zero-clock)
- <a id="mirror-arc-octant-reversal-frame-classification"></a> [“两条路径只差观察角度”对多少种双步顺序交换成立？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-reversal-frame-classification)
- <a id="mirror-arc-octant-spinor-lift-of-frame-exchange"></a> [若观察者以同一个参考系交换两条带标签的环，同步交换所有拼接需要什么条件？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-spinor-lift-of-frame-exchange)
- <a id="mirror-arc-octant-ordered-spinor-path-readout"></a> [两条闭环交换顺序后，带正反两向读数的观察者能看见差别吗？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-ordered-spinor-path-readout)
- <a id="mirror-arc-octant-parity-hidden-in-one-query"></a> [即使保存相干参考，一次调用能辨认原生门的两个符号乘积吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-hidden-in-one-query)
- <a id="mirror-arc-octant-reversed-history-parity-memory"></a> [每次帧重启都等权选一种双步表示并交换顺序，哪些初始标签信息会一直留下？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-reversed-history-parity-memory)
- <a id="mirror-arc-octant-two-use-hidden-parity"></a> [同一未知门连用两次，能看出一次读数隐藏的符号乘积吗？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-two-use-hidden-parity)
- <a id="mirror-arc-octant-parity-exposure-law"></a> [同一个原生门曝光 $r$ 次后，观察者读错一位隐藏符号的概率是多少？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-parity-exposure-law)
- <a id="mirror-arc-octant-reversal-return-landau-law"></a> [原生双步表示反复交换后的返回概率，在黎曼零点上给出什么正谱读数？](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-reversal-return-landau-law)
- <a id="mirror-arc-octant-coherent-reference-detects-every-exchange"></a> [若观察者能相干保留输入标签，一次通过未知门就能确定是否交换过两个半拍吗？](appendix-g-native-phase-readouts.md#mirror-arc-octant-coherent-reference-detects-every-exchange)
- <a id="mirror-arc-octant-minimax-reversal-probe"></a> [能否用同一枚输入探针，辨认所有会改变端点的双步倒序？](appendix-g-native-phase-readouts.md#mirror-arc-octant-minimax-reversal-probe)
- <a id="mirror-arc-octant-reversal-two-probe-planes"></a> [同一对路径在一个观察切片上完全相等，在另一个切片上能否给出相反的振幅？](appendix-g-native-phase-readouts.md#mirror-arc-octant-reversal-two-probe-planes)
- <a id="mirror-arc-octant-two-probe-isotropic-reversal"></a> [允许观察者交替选择两个输入切片时，最坏的路径区分能力究竟提高多少？](appendix-g-native-phase-readouts.md#mirror-arc-octant-two-probe-isotropic-reversal)
- <a id="mirror-arc-octant-complex-two-state-reference"></a> [若观察者还能保存独立的复相位，识别次序交换所需参考维数会改变吗？](appendix-g-native-phase-readouts.md#mirror-arc-octant-complex-two-state-reference)
- <a id="mirror-arc-octant-midpoint-ten-equal-histories"></a> [同一目标的十条双步历史，能在半拍处一次读出而让它们仍抵达同一末态吗？](appendix-g-native-phase-readouts.md#mirror-arc-octant-midpoint-ten-equal-histories)
- <a id="mirror-arc-octant-midpoint-idle-overlap-bound"></a> [换用任意相干参考，能把延迟单步与十种双步在中点的重叠同时降到多少？](appendix-g-native-phase-readouts.md#mirror-arc-octant-midpoint-idle-overlap-bound)
- <a id="mirror-arc-octant-ten-path-rh-memory-readout"></a> [若十条等端点路径共享一个终点强度读数，能从中恢复中点究竟记录了多少路径信息吗？](appendix-g-native-phase-readouts.md#mirror-arc-octant-ten-path-rh-memory-readout)
- <a id="mirror-arc-octant-entangled-two-midpoint-payloads"></a> [一次调用隐藏的两位符号，能否让两枚载荷同过该门后在中点无误读出？](appendix-g-native-phase-readouts.md#mirror-arc-octant-entangled-two-midpoint-payloads)
- <a id="mirror-arc-octant-ten-route-information-and-interference"></a> [在中点写入路径记忆后，十条等端点历史还能在终点保留多少相干合束强度？](appendix-g-native-phase-readouts.md#mirror-arc-octant-ten-route-information-and-interference)
- [无时标记忆的相位、纯度与环矩](appendix-g-native-phase-readouts.md#mirror-arc-octant-untimed-paired-sign-cut)
- [克莱因喉道的半线性复用与整除留存](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-semilinear-klein-throat)
- [静止参考臂的兰道漂移](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-stationary-reference-landau-drift)
- [经典零点上的反演与数值条件](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-ninety-classical-zero-memory-certificate)
- [端口波动、注意力权重与观察者记忆](appendix-g-native-phase-readouts.md#mirror-arc-octant-zero-variance-memory-dimension)
- [有限次查询怎样分辨原生门](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-three-uses-all-native-labels)
- <a id="mirror-arc-octant-unital-first-zero-floor"></a> [连续多次切割能把第一个零点从一个端口中完全消去吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-unital-first-zero-floor)
- <a id="mirror-arc-octant-adaptive-rational-dark-port"></a> [把选中的边地址带进下一帧，能否把一个正交端口精确调暗？](appendix-g-octant-gate-area.md#mirror-arc-octant-adaptive-rational-dark-port)
- <a id="mirror-arc-octant-dark-port-address-bits"></a> [一帧有 64 个门号，跨帧后需要保留多少位才能精确调暗？](appendix-g-octant-gate-area.md#mirror-arc-octant-dark-port-address-bits)
- <a id="mirror-arc-octant-zero-lift-berry-visibility"></a> [同一条八分球贝里回路怎样区分几何相位与谱钟的绕行符号？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-zero-lift-berry-visibility)
- <a id="mirror-arc-octant-fixed-clock-prime-resonances"></a> [固定总钟差 $\log6$，哪些中途切分留下素数偏差，移动多少会使它变号？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-octant-fixed-clock-prime-resonances)
- <a id="mirror-arc-native-reunion-sign-tag-visibility"></a> [两条原生弧都保持相干，为什么合并记录后仍可能看不见条纹？](appendix-g-native-population-clock-calibration.md#four-turn-gates-native-reunion-sign-tag-visibility)
- <a id="mirror-arc-octant-reset-gram-phase"></a> [第三级的输出重新作为第零级的输入，一个缩放常数能把下一层的贝里相位全部还原吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-reset-gram-phase)
- <a id="mirror-arc-octant-reset-prime-poles"></a> [跨过第三级重新寻址时，保留父胞度量会怎样改变素幂读数？](appendix-g-octant-gate-area.md#mirror-arc-octant-reset-prime-poles)
- <a id="mirror-arc-octant-reset-segment-extrema"></a> [相同帧数和重置次数下，怎样分段最容易保留一条地址？](appendix-g-octant-gate-area.md#mirror-arc-octant-reset-segment-extrema)
- <a id="mirror-arc-octant-sparse-reset-landau"></a> [保持同一个整数末态，只在稀疏的帧号重置，素幂级数还能有实奇点吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-sparse-reset-landau)
- <a id="mirror-arc-octant-spin-center-prime-powers"></a> [单素幂读头能看到旋量的正闭环吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-spin-center-prime-powers)
- <a id="mirror-arc-octant-sparse-natural-boundary"></a> [稀疏重置造成的奇点只出现于实轴吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-sparse-natural-boundary)
- <a id="mirror-arc-four-tick-single-shot-prime-tag"></a> [每个零点只读一次四拍合束器，随机的探测结果还能保留素数幂极限吗？](appendix-g-native-population-clock-calibration.md#four-turn-gates-four-tick-single-shot-prime-tag)

<a id="mirror-s-arc-reunion-spin-reference"></a>

**合束装置有未知的共同相位时，怎样检验一个整圈转动留下的旋子符号？** `MODEL` 在[等时重逢的双路干涉](#mirror-s-arc-reunion-spin-fringe)中，设两次制备间保持相同的复振幅因子 $A=\eta e^{i\varphi_0}$，$0<\eta\le1$。用同一相位基准扫描条纹，分别把自旋沿回路法线制备为正、负极化。测得的两个复条纹系数为 $C_+=A e^{-i\Delta/2}$ 与 $C_-=A e^{i\Delta/2}$。横向极化给出 $(C_++C_-)/2$。

`ARGUED` 比值 $C_-/C_+=e^{i\Delta}$ 消去共同因子，确定向量转角模 $2\pi$。变换 $(\Delta,A)\mapsto(\Delta+2\pi,-A)$ 保留上述所有读数，故即使三种制备都可用，仍有两个可能的旋子符号。加入一次对照，使两臂自旋演化相同，并实际保持同一装置因子 $A$；该次读数为 $C_0=A$。这时 $C_-/C_0=e^{i\Delta/2}$ 将转角确定到模 $4\pi$，可区分门字的 $+1$ 与 $-1$ 终点。

若每个极化读数的复平面绝对误差至多 $\epsilon<\eta$，从 $C_-/C_+$ 估出的转角在模 $2\pi$ 圆上的误差至多 $2\arcsin(\epsilon/\eta)$。因为从原点到半径 $\epsilon$、中心模长 $\eta$ 的误差圆画切线，其张角的一半正是 $\arcsin(\epsilon/\eta)$；两读数沿相反切线偏移时取等。若对照读数有独立误差 $\epsilon_0<\eta$，由 $C_-/C_0$ 恢复的转角在模 $4\pi$ 圆上的误差至多 $2[\arcsin(\epsilon/\eta)+\arcsin(\epsilon_0/\eta)]$。若此界小于 $\pi$，在两个相距 $2\pi$ 的候选提升中可保证选出正确的一个。两次扫描间的相位漂移须计入这些误差，或另行测定。

**各次扫描允许有不同相位漂移时，两个候选转角何时还能区分？** 在[采用两次极化扫描和一次对照扫描的旋子条纹模型](#mirror-s-arc-reunion-spin-reference)中，设共同对比因子的模长至少为 $\eta$。两次极化扫描各允许至多 $b$ 弧度的相位漂移和模长至多 $\epsilon$ 的复加性误差。对照扫描的对应界为 $b_0,\epsilon_0$。各次漂移可在界内分别变化。记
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

## 本节实验所用的圆弧与门

- <a id="mirror-arc-eight-octant-clock-metric"></a> [静止钟和八组符号方向的钟率，能否确定任意分段匀速路线的固有时？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-eight-octant-clock-metric) · <a id="mirror-arc-octant-berry-dark-port-poles"></a> [同一条贝里回路用两种方式读相位，素幂级数的实极点还会重合吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-berry-dark-port-poles) · <a id="mirror-arc-octant-linear-readout-exit"></a> [同一个线性读数可以对应相差一帧的两条门历史吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-linear-readout-exit) · <a id="mirror-arc-octant-angular-readout-conditioning"></a> [一个固定的线性读头能判定多少个帧边界？](appendix-g-octant-gate-area.md#mirror-arc-octant-angular-readout-conditioning) · <a id="mirror-arc-octant-berry-divisor-overlap"></a> [同一只贝里读头能从乘积缺额读出两个整数是否互素吗？](appendix-g-octant-gate-area.md#mirror-arc-octant-berry-divisor-overlap) · <a id="mirror-arc-octant-clock-optimal-diagonal-recovery"></a> [补测两个方向的钟时，怎样使对角度规误差最小？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-octant-clock-optimal-diagonal-recovery) · <a id="mirror-arc-prime-clock-octant-design-frequency"></a> [用共轭零点与用一对正交方向补测局部钟，能得到同样的度规信息吗？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-prime-clock-octant-design-frequency)
- <a id="mirror-arc-common-endpoint-clock-reconstruction"></a> [只读到达终点的钟，能否恢复途中何时沿哪个方向变慢？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-common-endpoint-clock-reconstruction) · <a id="mirror-pole-midpoint-clock-speed-threshold"></a> [在赤道与对极都对表的实验中，加上速限后还能容许多大的赤道绕行？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-clock-speed-threshold) · <a id="mirror-pole-midpoint-pointer-reconstructs-waypoints"></a> [在赤道相遇后又在终点同钟的实验里，一个中途读数能恢复多少路线？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-pointer-reconstructs-waypoints) · <a id="mirror-pole-midpoint-pointer-angular-resolution"></a> [给中途指针一个有限精度，两个路点会被放大多少误差？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-pointer-angular-resolution) · <a id="mirror-hexagram-uniform-two-step-source"></a> [比较两个方位的端点平均需要均匀制备旋子，实际要走几次六十四门？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source) · <a id="mirror-hexagram-rational-cut-signed-error"></a> [若只能用有理单位旋子逼近第二个观测方位，同一偏角在测量中有多大？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-rational-cut-signed-error) · <a id="mirror-arc-hurwitz-finite-path-clock-condition"></a> [要让六十四门中所有同拍数、同端点的路线严格等时，需要逐条检查任意长的历史吗？](appendix-a-complementary-calibration-design.md#mirror-arc-hurwitz-finite-path-clock-condition) · <a id="mirror-arc-hurwitz-finite-clock-stability"></a> [两步等时检验若每次只精确到 $\epsilon$，怎样把误差传到长路线？](appendix-a-complementary-calibration-design.md#mirror-arc-hurwitz-finite-clock-stability) · <a id="mirror-arc-native-unitary-flat-transport"></a> [把两步等时比较改为比较整套指针或自旋输运，还能从短路径判定所有长路径吗？](appendix-a-complementary-calibration-design.md#mirror-arc-native-unitary-flat-transport) · <a id="mirror-arc-finite-gain-flat-clock-alias"></a> [对两步计时的差值 $D$，在若干个增益上都几乎观测不到暗端口，能给 $|D|$ 一个绝对上界吗？](appendix-a-complementary-calibration-design.md#mirror-arc-finite-gain-flat-clock-alias) · <a id="mirror-arc-minimum-native-clock-comparison-bank"></a> [六十四门的同拍等时条件给出了所有边的形式。究竟需要测多少个两步钟差？](appendix-a-complementary-calibration-design.md#mirror-arc-minimum-native-clock-comparison-bank) · <a id="mirror-arc-native-address-clock-ranks"></a> [端点钟的 $528$ 项比较把走同一条边的不同门地址合在一起。若每个地址自带一只钟，需要多少比较？](appendix-a-complementary-calibration-design.md#mirror-arc-native-address-clock-ranks) · <a id="mirror-arc-native-address-flat-phase-characters"></a> [若六十四个地址只给一个不依赖寄存器的单位复相位，同拍同端路线的相位一致，是否也须给每个地址同一个相位？](appendix-a-complementary-calibration-design.md#mirror-arc-native-address-flat-phase-characters) · <a id="mirror-arc-random-gain-flat-clock-certificate"></a> [怎样消除固定增益的近回归，使暗端口读数可以界定真实钟差？](appendix-a-complementary-calibration-design.md#mirror-arc-random-gain-flat-clock-certificate) · <a id="mirror-arc-native-character-optimal-erased-endpoint"></a> [同端点的相位配平后，哪种观察还能识别门上采用的相位？](appendix-a-complementary-calibration-design.md#mirror-arc-native-character-optimal-erased-endpoint) · <a id="mirror-arc-hurwitz-minimum-interior-relabels"></a> [在带符号的二十四个旋子上，两条同端点、同为 $m$ 步的路线最少经几次局部替换才能相互变换？](appendix-a-complementary-calibration-design.md#mirror-arc-hurwitz-minimum-interior-relabels) · <a id="mirror-arc-native-fractional-clock-gate-law"></a> [一次均匀采样六十四门的更新，能否在相同端点读数下细分成两个半拍？](appendix-a-complementary-calibration-design.md#mirror-arc-native-fractional-clock-gate-law) · <a id="mirror-arc-half-tick-native-address-information"></a> [在原生门的半拍细分中，若左右三爻各自仍然均匀，两边的抽样至少要有多大关联？](appendix-a-complementary-calibration-design.md#mirror-arc-half-tick-native-address-information) · <a id="mirror-arc-coherent-half-gates-memory-cut"></a> [把两次半拍改为相干操作，观察者在中点的一次记忆能改变末端读数吗？](appendix-a-complementary-calibration-design.md#mirror-arc-coherent-half-gates-memory-cut) · <a id="mirror-arc-coherent-half-gate-clock-input-sign"></a> [在两次相干半拍之间留下可区分的记录，末端成功计数总会减少吗？](appendix-a-complementary-calibration-design.md#mirror-arc-coherent-half-gate-clock-input-sign) · <a id="mirror-arc-frequent-marked-native-clock-paths"></a> [在相干半拍实验中，把一拍分成越来越多的片段，并把每个片段的端点都记下来，最终会看到移动吗？](appendix-a-complementary-calibration-design.md#mirror-arc-frequent-marked-native-clock-paths) · <a id="mirror-arc-native-clock-continuous-monitor-strength"></a> [在逐步记录的实验中，每次只留下微弱印记，怎样从总保留数读出记录强度？](appendix-a-complementary-calibration-design.md#mirror-arc-native-clock-continuous-monitor-strength) · <a id="mirror-arc-zero-clock-scale-for-weak-marks"></a> [用零点钟触发微弱观察，该怎样在细分时调节增益？](appendix-a-complementary-calibration-design.md#mirror-arc-zero-clock-scale-for-weak-marks) · <a id="mirror-arc-shared-zero-clock-clustered-cuts"></a> [若整拍共用同一个零点，观察者的记录会分散到同样多的行程上吗？](appendix-a-complementary-calibration-design.md#mirror-arc-shared-zero-clock-clustered-cuts) · <a id="mirror-arc-zero-clock-finite-memory-blocks"></a> [每次都重新取零点与整趟共用一个零点之间，可以直接按记忆长度标定吗？](appendix-a-complementary-calibration-design.md#mirror-arc-zero-clock-finite-memory-blocks) · <a id="mirror-arc-prime-throat-signed-octant-word"></a> [同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？](appendix-a-complementary-calibration-design.md#mirror-arc-prime-throat-signed-octant-word) · <a id="mirror-arc-klein-throat-prime-denominator-gap"></a> [允许任意插入咽喉翻转，能否替代可生成性沙盘里缺少的素数弧？](appendix-a-complementary-calibration-design.md#mirror-arc-klein-throat-prime-denominator-gap) · <a id="mirror-arc-norm-five-dense-two-axis-approximation"></a> [没有范数十三的弧，探测器能分辨多小的空缺？](appendix-a-complementary-calibration-design.md#mirror-arc-norm-five-dense-two-axis-approximation) · <a id="mirror-arc-identical-endpoint-midpoint-window"></a> [两条路线对每个终点窗口都等价，赤道上的同一扇窗还能看出先后吗？](appendix-a-complementary-calibration-design.md#mirror-arc-identical-endpoint-midpoint-window) · <a id="mirror-arc-seven-rational-endpoint-windows"></a> [保留四个坐标平方以后，还要从几个固定方向观察，才能区分所有实四元数端点射线？](appendix-a-complementary-calibration-design.md#mirror-arc-seven-rational-endpoint-windows) · <a id="mirror-arc-klein-prime-eight-meridian-words"></a> [在素数旋子与咽喉门实验里，七次旋转与一次翻转的全部排列都能区分吗？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-arc-klein-prime-eight-meridian-words) · <a id="mirror-arc-klein-word-growth-and-octree"></a> [第一级数到八个的两种展开，在第二级还能数到同样多吗？](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-arc-klein-word-growth-and-octree) · <a id="mirror-arc-reflected-block-sampling"></a> [如果全拍终点和半拍都相同，观察者至少要保存哪些信息才能还原四步的先后？](appendix-a-complementary-calibration-design.md#mirror-arc-reflected-block-sampling) · <a id="mirror-arc-native-hexagram-reflected-orders"></a> [能用 §38.18 的六十四个原生门在整数寄存器上实现同端点、同半拍的时间反射吗？](appendix-a-complementary-calibration-design.md#mirror-arc-native-hexagram-reflected-orders) · <a id="mirror-arc-native-prime-tag-controller"></a> [同一部确定性的整数机器怎样在半拍显示同一旋子，却接着走不同的门？](appendix-a-complementary-calibration-design.md#mirror-arc-native-prime-tag-controller) · <a id="mirror-arc-paired-zero-quarter-shift"></a> [把观察中心移动四分之一拍，能用同一组黎曼零点辨认时间反射吗？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-paired-zero-quarter-shift) · <a id="mirror-arc-calibrated-prime-window-smoothing"></a> [在相同带宽下，给旋子路径读数加平滑窗，能把素数项的一阶校准误差消掉吗？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-calibrated-prime-window-smoothing) · <a id="mirror-arc-quarter-shift-one-prime-weil"></a> [四分之一拍的移窗差能否在显式公式的素数项中只选中一个素数？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-quarter-shift-one-prime-weil) · <a id="mirror-arc-full-zero-trace-symmetric-error"></a> [把增益向两侧各偏移一次，能否直接控制整份零点读数的误差？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-full-zero-trace-symmetric-error) · <a id="mirror-arc-klein-three-history-phase-port"></a> [三条历程时长相等，某个端点的探测概率能否降到零？](appendix-g-klein-octant-loop-calibration.md#mirror-arc-klein-three-history-phase-port) · <a id="mirror-klein-two-primes-detect-every-nonreal-zero"></a> [固定两只素数钟，能否保证每对非实零点都有一只有方向读数？](appendix-g-klein-octant-loop-calibration.md#mirror-klein-two-primes-detect-every-nonreal-zero) · <a id="mirror-prime-two-offsets-gate-hand-zero-sign"></a> [把门方向反过来，与把零点换成共轭零点，可以用同一组观测分辨吗？](appendix-g-klein-octant-loop-calibration.md#mirror-prime-two-offsets-gate-hand-zero-sign) · <a id="mirror-arc-all-starts-even-readout"></a> [同一个末端读数，什么时候在每个起点都看不出多走了一次正交弧？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout) · <a id="mirror-arc-two-moments-all-starts"></a> [若同一只表既记平均值也记波动，一次和两次正交还会处处等价吗？](appendix-a-native-haar-moment-denominators.md#mirror-arc-two-moments-all-starts) · <a id="mirror-arc-one-two-orthogonal-inverse-gain"></a> [正交平均在哪个方向压低误差，反过来重建时又会把误差放大多少？](appendix-a-native-haar-moment-denominators.md#mirror-arc-one-two-orthogonal-inverse-gain) · <a id="mirror-arc-native-tick-readout-law-gap"></a> [六十四门的仪表要保留哪些标签，才分得出一拍和两拍？](appendix-g-native-population-clock-calibration.md#mirror-arc-native-tick-readout-law-gap) · <a id="mirror-arc-two-blind-cuts-same-endpoint"></a> [两位观察者各自看不出走了一拍还是两拍，把同一终点的读数对齐以后能看出吗？](appendix-g-native-population-clock-calibration.md#mirror-arc-two-blind-cuts-same-endpoint) · <a id="mirror-arc-prime-clocks-reused-trigram-returns"></a> [同一个黎曼零点驱动两拍六十四门时，交换左右卦能使什么返回原位？](appendix-a-native-haar-moment-denominators.md#mirror-arc-prime-clocks-reused-trigram-returns) · <a id="mirror-arc-swapped-gates-dark-port"></a> [每条路径都走两拍时，64 种门地址能在同一个探测端口完全相消吗？](appendix-a-native-haar-moment-denominators.md#mirror-arc-swapped-gates-dark-port) · <a id="mirror-arc-rotor-prime-power-height-contrast"></a> [能否从同一套双侧门的两种观测设置直接读出素数幂权重？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-rotor-prime-power-height-contrast) · <a id="mirror-arc-prime-gram-joined-leg-defect"></a> [两段素数钟各自有实的相位读数，把它们相乘能否得到完整路径的读数？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-prime-gram-joined-leg-defect) · <a id="mirror-arc-cubic-clock-rational-feedback"></a> [每个零点只采用一个有理轴向种子怎样控制累计制备误差？](appendix-g-rational-clock-gap-readouts.md#mirror-arc-cubic-clock-rational-feedback) · <a id="mirror-arc-exact-triad-prime-fourth-gap"></a> [三个正交窗都已安装，哪一条隐藏轴最难与均匀球面区分？](appendix-a-native-haar-moment-denominators.md#mirror-arc-exact-triad-prime-fourth-gap) · <a id="mirror-arc-quarter-turn-detector-resolution"></a> [一次和两次正交的平均读数只差一点，观察切面可以有多大的方向差异？](appendix-a-native-haar-moment-denominators.md#mirror-arc-quarter-turn-detector-resolution) · <a id="mirror-arc-depth-four-missing-prime-exact-gap"></a> [缺少范数十三的弧时，走四枚范数五旋子，最近能把霍普夫方向送到哪里？](appendix-a-complementary-calibration-design.md#mirror-arc-depth-four-missing-prime-exact-gap) · <a id="mirror-arc-zero-catalogue-dephasing-invisible-total"></a> [有限零点表上，所有相干性都丢掉了，总点击率还能与完全相干时一模一样吗？](appendix-d-finite-gate-depth-and-return.md#mirror-arc-zero-catalogue-dephasing-invisible-total) · <a id="mirror-arc-dark-port-best-memory-bit"></a> [记录哪一位路径信息，才能使六十四门的全暗端口最亮？](appendix-d-finite-gate-depth-and-return.md#mirror-arc-dark-port-best-memory-bit) · <a id="mirror-arc-smooth-gate-prime-square-bias"></a> [平滑地选取三爻符号时，黎曼显式公式能预测两拍旋子返回率的偏差吗？](appendix-d-finite-gate-depth-and-return.md#mirror-arc-smooth-gate-prime-square-bias) · <a id="mirror-arc-swapped-prime-conjugate-optimal-probe"></a> [两拍交换地址后，哪一根探针最能读出共轭零点留下的方向差？](appendix-d-finite-gate-depth-and-return.md#mirror-arc-swapped-prime-conjugate-optimal-probe) · <a id="mirror-arc-all-half-route-clock-equivalence"></a> [允许把半段沿第一轴的时间拆成许多段，所有共端点路线合起来还会漏掉什么？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-all-half-route-clock-equivalence) · <a id="mirror-arc-prime-square-one-two-turn-holonomy"></a> [可否用一次与两次直角转向的水平相位差，在固定整数频率的高度极限中辨认素数幂？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-prime-square-one-two-turn-holonomy) · <a id="mirror-arc-complementary-visibility-prime-frequency"></a> [对互补路线平均后，单条路线相位的符号消失，怎样还能读出素数幂？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-complementary-visibility-prime-frequency) · <a id="mirror-arc-four-route-fourth-order-prime-harmonic"></a> [只改变允许路线的权重，能否把首次出现的角向素数幂信号从二阶移到四阶？](appendix-a-prime-weights-at-critical-bandwidth.md#mirror-arc-four-route-fourth-order-prime-harmonic)
- <a id="mirror-arc-clifford-common-endpoint-clock-carrier"></a> [共端点的两轴钟实验能否放在克利福德环面上，并回到同一条霍普夫纤维？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-clifford-common-endpoint-clock-carrier) · <a id="mirror-pole-midpoint-spin-two-passes"></a> [把有向中途指针换成一颗自旋，单次测量辨认相反接点顺序的概率有多大？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-spin-two-passes) · <a id="mirror-pole-tilted-spin-four-way-record"></a> [若把四方向的相位记忆直接交给空间输运制备，四份读数的正确率会变多少？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-tilted-spin-four-way-record) · <a id="mirror-pole-midpoint-whichway-visibility"></a> [如果观察者在两钟相遇的赤道事件给自旋留下一份记忆，再让两路相干抵达对极，终点会看到什么？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility) · <a id="mirror-hexagram-rotor-readout-paired-zero-corners"></a> [若切面的微小转动来自零点钟，怎样从轴向偏差与混合矩读出参考方位？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-rotor-readout-paired-zero-corners) · <a id="mirror-hexagram-heat-endpoint-positive-time"></a> [从相同的单位旋子出发，要等多久才能分辨有限门路径和与连续扩散？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-heat-endpoint-positive-time) · <a id="mirror-arc-clifford-one-two-turns-clock-and-transport"></a> [一条路线拐一次直角，另一条拐两次：同钟和同输运能否各自单独成立？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clifford-one-two-turns-clock-and-transport) · <a id="mirror-arc-clifford-two-turn-algebraic-witness"></a> [一次与两次直角转向的钟差、相位差，能给出带单位标定的精确数值吗？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clifford-two-turn-algebraic-witness) · <a id="mirror-arc-common-endpoint-phase-noise"></a> [相位只有有限精度时，交换两段短圆弧能把局部时程读到多准？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-common-endpoint-phase-noise) · <a id="mirror-arc-clifford-clock-quadratic-invisibility"></a> [共端点时钟与相位能唯一辨认时程时，有限精度能否统一保证辨认？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clifford-clock-quadratic-invisibility)
- <a id="mirror-arc-axis-conformal-clock-holonomy"></a> [一次与两次坐标直角转弯读出同一钟时，平行输运也一定相同吗？](appendix-a-lorentz-clock-recovery.md#mirror-arc-axis-conformal-clock-holonomy) · <a id="mirror-arc-axis-four-scale-holonomy"></a> [在四个尺度上把观察窗平移到每个位置都读到相同的钟和输运，下一层会怎样？](appendix-a-lorentz-clock-recovery.md#mirror-arc-axis-four-scale-holonomy) · <a id="mirror-pole-midpoint-detector-axis-knowledge"></a> [保持终点干涉相同，观察者能否通过改变记忆窗方向，读到更多的路径信息？](appendix-a-complementary-calibration-design.md#mirror-pole-midpoint-detector-axis-knowledge) · <a id="mirror-pole-marked-clock-two-calibrations"></a> [若中途的记忆标记与钟差同时影响亮度，怎样分开测量？](appendix-a-complementary-calibration-design.md#mirror-pole-marked-clock-two-calibrations) · <a id="mirror-pole-complex-marker-phase-disk"></a> [若两种中点记忆只相差一个相位，单看记忆辨不出路径，终点条纹还会变化吗？](appendix-a-complementary-calibration-design.md#mirror-pole-complex-marker-phase-disk) · <a id="mirror-hexagram-first-equator-26"></a> [把两端都固定为同一对极点，能在第一次穿过赤道时识别六十四门的路径吗？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-first-equator-26) · <a id="mirror-hexagram-first-equator-least-degree"></a> [第一次穿过赤道时，八次读数一定要这么高吗？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-first-equator-least-degree)
- <a id="mirror-arc-joint-clock-hopf-phase-history"></a> [在同一条霍普夫纤维上会合，同时读随身钟和水平输运，能否确定沿途的整体时程？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-joint-clock-hopf-phase-history) · <a id="mirror-arc-three-turn-clock-and-phase-sufficiency"></a> [同端点实验至少要允许几次直角转向，才能辨认每个连续的非恒定度规时程？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-three-turn-clock-and-phase-sufficiency) · <a id="mirror-pole-marker-random-axis-disclosure"></a> [中点自旋的测量轴能随机选择并记入日志时，何时应把测量方向放在横向平面？](appendix-a-complementary-calibration-design.md#mirror-pole-marker-random-axis-disclosure) · <a id="mirror-pole-marker-optimal-finite-axis-catalogue"></a> [随机横向轴若只能从 $K$ 种仪器设置中挑选，最坏情形会损失多少分辨率？](appendix-a-complementary-calibration-design.md#mirror-pole-marker-optimal-finite-axis-catalogue) · <a id="mirror-pole-marking-hexagram-hours"></a> [若用六十四卦门为中点自旋选择观测轴，一拍与两拍会给出相同的路径信息吗？](appendix-a-complementary-calibration-design.md#mirror-pole-marking-hexagram-hours) · <a id="mirror-hexagram-antipodal-bridge-first-hit-counts"></a> [七次矩匹配的权重与等概率抽取门地址得到的首次命中分布差多少？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-antipodal-bridge-first-hit-counts) · <a id="mirror-hexagram-antipodal-two-right-count"></a> [在三拍对极桥中，有多少条路线在两个接点都真的转过直角？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-antipodal-two-right-count) · <a id="mirror-arc-three-turn-rational-band-calibration"></a> [三次直角转向都安排在有理时刻时，哪些偶次谐波能被看见？](appendix-a-observed-clock-composition.md#mirror-arc-three-turn-rational-band-calibration) · <a id="mirror-arc-complement-recovers-missing-phase-bin"></a> [丢失一条路线的记录，何时还能恢复它的全部终点相位？](appendix-a-observed-clock-composition.md#mirror-arc-complement-recovers-missing-phase-bin)
- <a id="mirror-arc-three-turn-minimum-dwell-invisible-intervals"></a> [若每次转向后都必须沿选定方向走满一段时间，哪些时刻的度规差还能辨认？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-three-turn-minimum-dwell-invisible-intervals) · <a id="mirror-arc-finite-grid-three-turn-reconstruction"></a> [把一拍切成有限格，怎样从终点相位重建每格的平均度规差？](appendix-a-native-transverse-probe-resolution.md#mirror-arc-finite-grid-three-turn-reconstruction) · <a id="mirror-pole-hexagram-minimum-axis-labels"></a> [六十四卦产生的观测轴有六个带符号的结果，能否把日志压缩成更少的标号？](appendix-a-complementary-calibration-design.md#mirror-pole-hexagram-minimum-axis-labels) · <a id="mirror-hexagram-coherent-path-sum"></a> [若把六十四卦门的标号保持相干，到末端再擦除，一拍和两拍会给出怎样的端点？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum) · <a id="mirror-hexagram-one-two-same-program-ray"></a> [在六十四门的有限路径和中，能否让一次更新与两次更新给出完全相同的程序射线？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-one-two-same-program-ray) · <a id="mirror-hexagram-native-semicircle-pointer-gap"></a> [两个直角的门路径有平滑半圈给出相同的末端指针，这条半圈本身能否由原有门走出？](appendix-a-complementary-calibration-design.md#mirror-hexagram-native-semicircle-pointer-gap) · <a id="mirror-hexagram-native-semicircle-mixture-gap"></a> [如果每次从可走的平滑半圈里随机挑一条，只看平均指针，能否复现两个直角？](appendix-a-complementary-calibration-design.md#mirror-hexagram-native-semicircle-mixture-gap)
- <a id="mirror-arc-native-gate-right-turn-clock-reunion"></a> [在 64 个原生双侧卦门里，能否让一次与两次直角转向在四拍后同钟重逢？](appendix-g-native-population-clock-calibration.md#mirror-arc-native-gate-right-turn-clock-reunion) · <a id="mirror-arc-four-native-ticks-horizontal-hopf-phase"></a> [四拍重逢的两条原生路线，在标准霍普夫联络下相差多少？](appendix-g-native-population-clock-calibration.md#mirror-arc-four-native-ticks-horizontal-hopf-phase) · <a id="mirror-hexagram-signed-lift-parity"></a> [若把旋子 $q$ 与 $-q$ 存入两个可相干比较的标签，一拍与两拍的重合还留下什么？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-signed-lift-parity) · <a id="mirror-hexagram-input-odd-weight-optimum"></a> [怎样制备起点的两个符号，使一拍与两拍最容易分辨？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-input-odd-weight-optimum) · <a id="mirror-hexagram-one-two-rh-swap-prime"></a> [在一拍与两拍程序射线重合的设置上，若零点钟给负号引入相位差，怎样读出偏离？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-one-two-rh-swap-prime) · <a id="mirror-hexagram-coherent-pointer-half"></a> [随机选择半圈留下了指针偏差。若到终点才相干擦除路线记录，能否精确复现双直角输运？](appendix-a-complementary-calibration-design.md#mirror-hexagram-coherent-pointer-half) · <a id="mirror-hexagram-shared-control-spin-or-pointer"></a> [若同一组平滑路径既要供指针读取，又要允许改用自旋，相干擦除还有效吗？](appendix-a-complementary-calibration-design.md#mirror-hexagram-shared-control-spin-or-pointer)
- <a id="mirror-orthogonal-spin-repeated-clocks"></a> [用 $k$ 次独立的行程，可以把单次自旋读数改善到什么程度？](ch03-s04-radar-clock-inversion.md#mirror-orthogonal-spin-repeated-clocks) · <a id="mirror-arc-native-unread-two-step-signs"></a> [若观察者只漏掉一些中途读数，带符号的末端还能恢复多少？](ch03-s04-radar-clock-inversion.md#mirror-arc-native-unread-two-step-signs) · <a id="mirror-arc-omitted-midpoints-prime-corner"></a> [能否用首个素数折点测出遗漏中途观测后的符号偏差？](ch03-s04-radar-clock-inversion.md#mirror-arc-omitted-midpoints-prime-corner) · <a id="mirror-arc-literal-pointer-finite-scan"></a> [只测零点相位钟的斜率跳变，增益要扫到多大才能恢复指针的三个平方分量？](ch03-s04-radar-clock-inversion.md#mirror-arc-literal-pointer-finite-scan) · <a id="mirror-shell-finite-echo-volume-blindness"></a> [若在有限多个已知半径测量壳上钟速与径向光回波，两个观测站之间的空间还能怎样变化？](ch03-s04-radar-clock-inversion.md#mirror-shell-finite-echo-volume-blindness) · <a id="mirror-shell-echo-distance-volume-region"></a> [固定回波时长，再测得壳层的径向厚度，能给体积多紧的界？](ch03-s04-radar-clock-inversion.md#mirror-shell-echo-distance-volume-region) · <a id="mirror-hexagram-shared-path-tensor-witness"></a> [观察者让指针和自旋沿同一路线同时穿行，两者任选其一的模拟能否保留全部联合读数？](appendix-a-complementary-calibration-design.md#mirror-hexagram-shared-path-tensor-witness) · <a id="mirror-hexagram-coherent-pointer-rh-delay"></a> [相干半圈复现双直角指针时，怎样发现其中一条钟与其他支路失步？](appendix-a-complementary-calibration-design.md#mirror-hexagram-coherent-pointer-rh-delay) · <a id="mirror-hexagram-joint-choi-one-sided"></a> [指针与自旋同行时，能否在一次端点测量中得到一个只在双直角目标上出现的结果？](appendix-a-complementary-calibration-design.md#mirror-hexagram-joint-choi-one-sided) · <a id="mirror-hexagram-perfect-one-shot-shared-probe"></a> [若观察者可以改变同行探针的制备，能否把双直角的检出概率从一半推到一？](appendix-a-complementary-calibration-design.md#mirror-hexagram-perfect-one-shot-shared-probe) · <a id="mirror-hexagram-unknown-bisector-universal-port"></a> [事先只知道实验台的三条坐标轴，不知道双直角路线是哪条面对角，同行探针一次能有多大把握识别转折？](appendix-a-complementary-calibration-design.md#mirror-hexagram-unknown-bisector-universal-port) · <a id="mirror-hexagram-six-bisector-rays"></a> [统一的赤道平分轴探测成功后，保留下来的联合态还能告诉我们是哪条线吗？](appendix-a-complementary-calibration-design.md#mirror-hexagram-six-bisector-rays) · <a id="mirror-hexagram-k-successful-bisector-memories"></a> [若同一面对角平分轴在 $k$ 次独立成功的探测中保持固定，记忆可怎样合读？](appendix-a-complementary-calibration-design.md#mirror-hexagram-k-successful-bisector-memories) · <a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a> [在一次联合输运后，能否偶尔报出一条具体平分轴，且对所有其他平分轴与所有平滑路线都绝无误报？](appendix-a-complementary-calibration-design.md#mirror-hexagram-one-traversal-unambiguous-label-obstruction) · <a id="mirror-hexagram-first-hit-pulse-reads-order"></a> [经过 $i,j$ 和经过 $j,i$ 的两条路线具有同一个平分点。一次沿途操作能否辨认先后？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-first-hit-pulse-reads-order) · <a id="mirror-hexagram-first-hit-rh-order-clock"></a> [两路总固有时完全相同，把首次赤道脉冲接到零点钟上还能辨认接点的次序吗？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-first-hit-rh-order-clock) · <a id="mirror-hexagram-first-hit-all-ordered-classes"></a> [首次穿越时的相位脉冲能把全部二十四种有序接点分到多细？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-first-hit-all-ordered-classes) · <a id="mirror-hexagram-two-hit-echo-clock-sharing"></a> [若把零点脉冲施加两次，一次在进入赤道时，一次在离开时，第二次会加强还是擦除次序读数？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-two-hit-echo-clock-sharing) · <a id="mirror-hexagram-first-hit-quarter-phase-catalogue"></a> [在十二类有序路线之间辨认，一次穿越时给指针加多少相位最好？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-first-hit-quarter-phase-catalogue) · <a id="mirror-hexagram-all-inputs-first-hit-bound"></a> [四分之一周脉冲配合最大纠缠输入时正确率为 $3/4$。改用任意参考系统，一次穿越能否做得更好？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-all-inputs-first-hit-bound) · <a id="mirror-hexagram-two-traversals-exact-order-class"></a> [若允许同一条未知路线走两遍，能否突破单次辨认的 $3/4$ 上界，把十二类全部精确认出？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-two-traversals-exact-order-class) · <a id="mirror-hexagram-two-cut-required-input-correlations"></a> [两遍精确辨向使用了相关的输入权重。这种相关性是否为实验所必需？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-two-cut-required-input-correlations) · <a id="mirror-hexagram-controlled-spin-lifts-common-reversal"></a> [两遍指针测量已经识别十二类，如何进一步辨认两个接点同时反向的两条路线？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-controlled-spin-lifts-common-reversal) · <a id="mirror-hexagram-two-quarter-pulse-rh-noise"></a> [在两遍精确读出中，两次脉冲若受同一个零点钟扰动，会把目标错认成什么？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-two-quarter-pulse-rh-noise) · <a id="mirror-hexagram-neighbor-rejection-region"></a> [在两次共轭脉冲的实验中，只测一个增益就能核对哪些噪声模型？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-neighbor-rejection-region) · <a id="mirror-hexagram-only-rejection-recovers-zero-clock"></a> [两遍读头若只登记“拒收”，还能查出零点钟的谱吗？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-only-rejection-recovers-zero-clock) · <a id="mirror-hexagram-rejected-fraction-small-gain"></a> [双遍端点读头在小增益下很少出错。只看出错的尝试，全谱零点钟和有限零点表给出的拒收比例相同吗？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-rejected-fraction-small-gain) · <a id="mirror-hexagram-moving-zero-cutoff-crossover"></a> [有限表和全谱的拒收比例之间，若逐步增高零点表，能否得到一个可计算的过渡？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-moving-zero-cutoff-crossover) · <a id="mirror-arc-antipodal-winding-dark-readout"></a> [从圆的一端走到对径点，两种方向在什么相位下会完全相消？](appendix-a-native-haar-moment-denominators.md#mirror-arc-antipodal-winding-dark-readout) · <a id="mirror-arc-antipodal-winding-observer-memory"></a> [观察者只记住绕数除以 $d$ 的余数，对径绕行实验的半通量暗点还能保留多少？](appendix-a-native-haar-moment-denominators.md#mirror-arc-antipodal-winding-observer-memory)
- <a id="mirror-minimal-arc-time-profile"></a> [固定一条空间圆弧，同时出发、同时经过弧长中点、同时到达，两只随行钟能差多少？](appendix-g-two-route-arrival-and-proper-time.md#mirror-minimal-arc-time-profile) · <a id="mirror-arc-rational-travelling-clock-range"></a> [在同一条空间圆弧的两钟实验里，还能读出哪些钟时？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-rational-travelling-clock-range) · <a id="mirror-arc-clock-delay-and-memory-fringes"></a> [在两只钟沿同一圆弧行走的例子中，如何用干涉读出钟差？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-delay-and-memory-fringes) · <a id="mirror-clock-stations-invisible-speed-orders"></a> [若观察者在同一条弧上多次切割，同时记录每次到站的坐标时刻与固有时，能够恢复行走次序吗？](appendix-g-two-route-arrival-and-proper-time.md#mirror-clock-stations-invisible-speed-orders) · <a id="mirror-arc-clock-reconstruct-speed-resolution"></a> [从有限站点的读数逼近逐点速率，误差来自哪里？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-reconstruct-speed-resolution) · <a id="mirror-arc-clock-schedule-hexagram-parity"></a> [各站的两只钟都给出相同读数时，如何记录速率的先后？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-schedule-hexagram-parity) · <a id="mirror-arc-clock-schedule-spin-lift"></a> [双侧门指针记录快慢次序的奇偶时，还能推测自旋提升的正负吗？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-schedule-spin-lift) · <a id="mirror-arc-clock-cuts-first-prime-ratio"></a> [在快慢顺序相反的两次行程间，能否用采用经典 RH 冻结结果的零点钟模型定位观察切面？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-cuts-first-prime-ratio) · <a id="mirror-shell-radial-angular-sector-holonomy"></a> [取相同的两个端点，先沿半径再走圆弧，与先走圆弧再沿半径，能否得到同一指针方向？](ch03-s04-radar-clock-inversion.md#mirror-shell-radial-angular-sector-holonomy) · <a id="mirror-shell-quarter-and-rational-oblique-sector"></a> [把正交扇区从四分之一圈加到两次四分之一圈，能读出全部输运系数吗？](ch03-s04-radar-clock-inversion.md#mirror-shell-quarter-and-rational-oblique-sector) · <a id="mirror-hexagram-rational-second-catalog-tensor"></a> [同行探针的联合读数区分了原有半圈。若允许同一组门从另一个有理方位实际出发，结论怎样改变？](appendix-a-complementary-calibration-design.md#mirror-hexagram-rational-second-catalog-tensor) · <a id="mirror-hexagram-rational-joint-success-supremum"></a> [多加一个有理方位之后，保留联合输运的精确性，能把成功概率推到一吗？](appendix-a-complementary-calibration-design.md#mirror-hexagram-rational-joint-success-supremum) · <a id="mirror-hexagram-uniform-address-joint-synthesis"></a> [四条有理方位的精确合成需要怎样的地址资源？](appendix-a-complementary-calibration-design.md#mirror-hexagram-uniform-address-joint-synthesis) · <a id="mirror-hexagram-double-catalog-joint-optimum"></a> [在余弦 $3/5$、正弦 $4/5$ 的两组方位中，把体对角半圈也用上，能否提高联合探针的成功率？](appendix-a-complementary-calibration-design.md#mirror-hexagram-double-catalog-joint-optimum) · <a id="mirror-arc-rational-clock-dispersion"></a> [有理极小圆弧分配在每个时刻都满足平方和一。走完整条路后，两项平均读数在什么条件下仍满足同一个等式？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-rational-clock-dispersion) · <a id="mirror-arc-four-rates-endpoint-clock-match"></a> [同一条导轨、同一实验室总时长、同一终点固有时，能由两套完全不同的有理速率实现吗？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-four-rates-endpoint-clock-match) · <a id="mirror-arc-clock-spatial-signed-order-area"></a> [终点钟与路程相等时，怎样从沿途记录中读出两段的先后？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-clock-spatial-signed-order-area) · <a id="mirror-arc-two-segment-shared-zero-covariance"></a> [快慢两段倒置后，总固有时逐频相等。若观察者在半拍处切开，共用一个零点还能留下什么？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-two-segment-shared-zero-covariance) · <a id="mirror-arc-palindrome-clock-order-moment"></a> [两条路径若连钟与路程的有向面积都相同，还能记录什么？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-palindrome-clock-order-moment) · <a id="mirror-arc-arbitrary-finite-clock-signature"></a> [保留有向面积及更高阶记录，读到某一固定阶就足以确定所有路径吗？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-arbitrary-finite-clock-signature) · <a id="mirror-arc-bounded-switch-clock-moments"></a> [若事先知道一拍最多换速 $s$ 次，有限个矩能否辨认路径上的全部变速时刻？](appendix-g-two-route-arrival-and-proper-time.md#mirror-arc-bounded-switch-clock-moments) · <a id="mirror-arc-static-lapse-radar-through-clocks"></a> [所有匀速穿越钟都在终点对时，能据此确定不同区域的时间流速吗？](ch03-s04-radar-clock-inversion.md#mirror-arc-static-lapse-radar-through-clocks) · <a id="mirror-arc-static-lapse-clock-cell-reconstruction"></a> [只能在终点读钟，怎样找出静态时空带里究竟哪一段走钟较慢？](ch03-s04-radar-clock-inversion.md#mirror-arc-static-lapse-clock-cell-reconstruction) · <a id="mirror-arc-static-balanced-observer-clock-isometry"></a> [观察者用线性读数比较一段空间里各地的钟，会怎样改变差异的大小？](ch03-s04-radar-clock-inversion.md#mirror-arc-static-balanced-observer-clock-isometry) · <a id="mirror-arc-rh-first-prime-regional-clock-distances"></a> [把不同导轨安排的终点钟差送入配对零点探针，首个素数拐点能读出哪一段走得更快吗？](ch03-s04-radar-clock-inversion.md#mirror-arc-rh-first-prime-regional-clock-distances) · <a id="mirror-arc-rh-biased-window-signed-clock"></a> [首个素数拐点只依赖延迟绝对值。能否用一次相位扫描同时读出钟差的符号？](ch03-s04-radar-clock-inversion.md#mirror-arc-rh-biased-window-signed-clock) · <a id="mirror-arc-orthogonal-octant-clock-matching"></a> [在 $S^3$ 上，直接走一个正交弧段与经另一个方向走两个正交弧段，何时能在同一终点对时？](appendix-g-finite-clock-calibration.md#mirror-arc-orthogonal-octant-clock-matching) · <a id="mirror-arc-orthogonal-projected-maurer-cartan-phase"></a> [对同钟面的正交弧，能否给出一种两路完全相同的输运，又给出另一个可分辨方位的相位读数？](appendix-g-finite-clock-calibration.md#mirror-arc-orthogonal-projected-maurer-cartan-phase) · <a id="mirror-arc-octant-spin-connection-strength"></a> [对同一组正交弧段，若能改变指针服从的联络，闭路回指会怎样变化？](appendix-g-finite-clock-calibration.md#mirror-arc-octant-spin-connection-strength) · <a id="mirror-arc-orthogonal-four-native-detour-azimuths"></a> [两步正交绕行若都能与直达路对时，终点的指针能看出中途到底有多少种方向吗？](appendix-g-finite-clock-calibration.md#mirror-arc-orthogonal-four-native-detour-azimuths) · <a id="mirror-arc-orthogonal-two-entangled-detour-probes"></a> [把固定极化的指针换成两枚能联合制备的自旋，同一个中点方向能留下多强的终点差异？](appendix-g-finite-clock-calibration.md#mirror-arc-orthogonal-two-entangled-detour-probes) · <a id="mirror-arc-orthogonal-repeated-turn-query-limit"></a> [若可以重复输运同一枚指针，并在两次输运间调整它，多久能分辨离散绕行方位？](appendix-g-finite-clock-calibration.md#mirror-arc-orthogonal-repeated-turn-query-limit) · <a id="mirror-arc-all-hurwitz-holonomy-alias-classes"></a> [对同一族自旋联络，把所有原生路径都查一遍，能认证连续空间的平坦性吗？](appendix-g-finite-clock-calibration.md#mirror-arc-all-hurwitz-holonomy-alias-classes) · <a id="mirror-arc-two-rational-triangles-exact-flatness"></a> [增加一条有理路线，能否排除原生闭路的平坦假象？](appendix-g-finite-clock-calibration.md#mirror-arc-two-rational-triangles-exact-flatness) · <a id="mirror-arc-rational-waypoint-random-spin-test"></a> [在有理中点的检验中，若观察者每次随机选一个中点，有限精度能否稳定识别所有原生平坦假象？](appendix-g-finite-clock-calibration.md#mirror-arc-rational-waypoint-random-spin-test) · <a id="mirror-arc-logarithmic-rational-waypoint-bank"></a> [在随机中点检验中，已知 $1\le |k|\le K$ 时，要用多少个固定中点才能保证平均暗端口概率至少 $1/4$？](appendix-g-finite-clock-calibration.md#mirror-arc-logarithmic-rational-waypoint-bank) · <a id="mirror-arc-three-rational-waypoints-thirty-six"></a> [对 $1\le |k|\le36$，固定中点的最少数量能否精确算出？](appendix-g-finite-clock-calibration.md#mirror-arc-three-rational-waypoints-thirty-six) · <a id="mirror-arc-shared-unknown-reference-two-detours"></a> [若原生四方位的零方向没有对准实验室，重复自旋输运中还能读到格点吗？](appendix-g-finite-clock-calibration.md#mirror-arc-shared-unknown-reference-two-detours) · <a id="mirror-arc-klein-spin-periodic-unfolding-control"></a> [克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？](appendix-g-fixed-clock-shutters.md#mirror-arc-klein-spin-periodic-unfolding-control) · <a id="mirror-arc-rational-clock-and-speed-square-match"></a> [走两倍长的正交弧，能否同时匹配固有时和低增益下的首个计时响应？](appendix-g-finite-clock-calibration.md#mirror-arc-rational-clock-and-speed-square-match) · <a id="mirror-arc-length-double-evades-finite-clock-gains"></a> [预先选定有限种速率读数，能否保证区分一次与两次正交的弧长？](appendix-g-finite-clock-calibration.md#mirror-arc-length-double-evades-finite-clock-gains) · <a id="mirror-arc-fixed-duration-finite-separator"></a> [实验时长在选仪器之前已经固定，一组有限读数能否分清单弧与双弧？](appendix-g-finite-clock-calibration.md#mirror-arc-fixed-duration-finite-separator) · <a id="mirror-arc-orthogonal-area-uniform-detour"></a> [中间点的方位完全未知时，一个固定面积读数能辨出一次正交和两次正交吗？](appendix-g-finite-clock-calibration.md#mirror-arc-orthogonal-area-uniform-detour) · <a id="mirror-arc-area-midpoint-tolerance"></a> [折线路线的转接点只近似正交时，端点平面的面积判别能容忍多大偏差？](appendix-g-finite-clock-calibration.md#mirror-arc-area-midpoint-tolerance) · <a id="mirror-detour-area-sharp-midpoint-gap"></a> [中间点的两个点积都容许误差 $d$ 时，面积仪需要多准？](appendix-g-finite-clock-calibration.md#mirror-detour-area-sharp-midpoint-gap) · <a id="mirror-arc-area-phase-optimal-coupling"></a> [面积只通过一个周期相位显现时，怎样设定仪器增益？](appendix-g-finite-clock-calibration.md#mirror-arc-area-phase-optimal-coupling) · <a id="mirror-orthogonal-snapshot-count-by-wait"></a> [若两张快照之间允许停等，多少次中途观测才能保证看到正交绕行？](appendix-g-finite-clock-calibration.md#mirror-orthogonal-snapshot-count-by-wait) · <a id="mirror-orthogonal-single-scheduled-position-sample"></a> [只能在一个预先选定的实验室时刻拍一张投影，怎样保证认出绕行？](appendix-g-finite-clock-calibration.md#mirror-orthogonal-single-scheduled-position-sample) · <a id="mirror-orthogonal-equal-proper-time-hidden-gap"></a> [若两只钟还必须积累相同固有时，至少要有多长的观测空档，才能把一次和两次正交藏在里面？](appendix-g-finite-clock-calibration.md#mirror-orthogonal-equal-proper-time-hidden-gap) · <a id="mirror-arc-proper-time-prime-snapshot-probability"></a> [对一对事先固定、固有时相同的路线，用一个零点来安排多张快照，有多大机会拍到绕行？](appendix-g-finite-clock-calibration.md#mirror-arc-proper-time-prime-snapshot-probability) · <a id="mirror-arc-finite-prime-catalogue-worst-start"></a> [在书中已有的有限纵标表上，最难观察的绕行会被多少行拍到？](appendix-g-finite-clock-calibration.md#mirror-arc-finite-prime-catalogue-worst-start) · <a id="mirror-orthogonal-clock-matched-band-dwell"></a> [若照片只能分辨离端点圆周较远的位置，钟匹配还能保证多长的可见时段？](appendix-g-finite-clock-calibration.md#mirror-orthogonal-clock-matched-band-dwell) · <a id="mirror-arc-two-prime-shared-trigger"></a> [两只素数钟共用一台触发器，能多识别多少次正交绕行？](appendix-g-finite-clock-calibration.md#mirror-arc-two-prime-shared-trigger) · <a id="mirror-arc-first-128-zero-shutter-jitter"></a> [快门有计时误差时，前 128 个零点还能识别多少次绕行？](appendix-g-finite-clock-calibration.md#mirror-arc-first-128-zero-shutter-jitter) · <a id="mirror-arc-zero-index-at-shutter-threshold"></a> [要保证在前 128 个零点上识别至少 100 次绕行，快门最多可以差多少？](appendix-g-finite-clock-calibration.md#mirror-arc-zero-index-at-shutter-threshold) · <a id="mirror-arc-two-native-address-negative-lift-bit-cost"></a> [两拍原生门在射影上闭合、在旋子上却差一个负号，第二个地址至少要改几爻？](appendix-g-fixed-clock-shutters.md#mirror-arc-two-native-address-negative-lift-bit-cost)
- <a id="mirror-compact-round-shell-heat-resolution"></a> [把路径限制在紧致的三维球面上，能自动消去任意细尺度的贡献吗？](appendix-f-finite-cap-heat-traces.md#mirror-compact-round-shell-heat-resolution) · <a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a> [能否在同一个紧致三维球面上实际画出一次与两次正交转弯，使两路同长、同钟，末端的普通指针也重合？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-round-shell-one-two-orthogonal-same-clocks) · <a id="mirror-round-shell-equal-route-aperture-cut"></a> [一次和两次直角转弯的等时算例可以把纬线圆弧扫过的角度缩到半圈以内吗？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-round-shell-equal-route-aperture-cut) · <a id="mirror-round-one-two-join-detuning-first-prime"></a> [一次与两次正交转弯恰好等钟时，零点相位钟能测出多小的偏离？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-round-one-two-join-detuning-first-prime) · <a id="mirror-hexagram-all-equal-one-two-phase-masks"></a> [给六十四门的均匀控制加相位，哪些设置能让走一拍和两拍的程序态相同？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-all-equal-one-two-phase-masks) · <a id="mirror-hexagram-signed-phase-fidelity-bound"></a> [在二十四标签程序里，能否重新调整三类门相位，把一拍与两拍的差异消掉？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-signed-phase-fidelity-bound) · <a id="mirror-hexagram-discrete-haar-endpoint-test"></a> [重复六十四门的路径求和，怎样检验端点能否替代连续旋子平均？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-discrete-haar-endpoint-test) · <a id="mirror-hexagram-two-rotor-cuts-seventh-moments"></a> [把同一组端点从两个方位读取，能把连续平均的六次偏差消掉吗？](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-two-rotor-cuts-seventh-moments)
- <a id="mirror-arc-shell-static-clocks-radar"></a> [若把极小圆弧体的有理钟速律直接规定为引力红移，如何检验它对应哪种空间几何？](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-static-clocks-radar) · <a id="mirror-antipodes-great-arc-right-join-classification"></a> [若把过去极点和未来极点指定为 $S^3$ 上的对径点，圆弧的选取怎样改变一次与两次转弯的比较？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-antipodes-great-arc-right-join-classification) · <a id="mirror-antipodes-right-joins-bisector-spin"></a> [赤道上的两个正交接点能让末端指针看起来恰好走过了哪一条直达半圈？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-antipodes-right-joins-bisector-spin) · <a id="mirror-pole-clock-spin-circle-of-routes"></a> [知道极点间的末端输运，再加入零点钟，能恢复两个赤道接点吗？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-clock-spin-circle-of-routes) · <a id="mirror-pole-circle-four-coherent-memory-copies"></a> [在极点间尚未确定的方向圆上，观察者需要保留几份方向记忆？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-circle-four-coherent-memory-copies) · <a id="mirror-pole-circle-memory-error-exponent"></a> [把同一次抽取的接点方向的四份记忆推广到任意 $n$ 份，误判概率会怎样变化？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-circle-memory-error-exponent) · <a id="mirror-poles-equal-clock-midpoint-transport"></a> [两路若从同一极点出发，在赤道相遇后又在对极相遇，两次相遇时所有固有时相位都相同，中途还能测出什么？](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-poles-equal-clock-midpoint-transport) · <a id="mirror-arc-free-through-clock-lapse-histogram"></a> [如果让钟自由穿越，反复改变发射能量，两端的观察者能确定哪些区域走时较慢吗？](ch03-s04-radar-clock-inversion.md#mirror-arc-free-through-clock-lapse-histogram) · <a id="mirror-arc-free-clock-histogram-precision"></a> [自由穿越钟的两条曲线都测得很准时，钟速平方的分布能恢复到多准？](ch03-s04-radar-clock-inversion.md#mirror-arc-free-clock-histogram-precision) · <a id="mirror-arc-high-energy-clock-transport-resolution"></a> [若按搬移钟速值的代价来衡量误差，高能钟的分辨率限制还有多大？](ch03-s04-radar-clock-inversion.md#mirror-arc-high-energy-clock-transport-resolution) · <a id="mirror-arc-return-clock-abel-location"></a> [高能穿越只给出钟速分布。从两端各自发射会折返的自由钟，能定位钟速吗？](ch03-s04-radar-clock-inversion.md#mirror-arc-return-clock-abel-location) · <a id="mirror-arc-two-barrier-free-clock-blind-region"></a> [单峰折返实验能找出整条剖面。若有两座等高峰，两端的自由钟还能看见它们之间的钟速排列吗？](ch03-s04-radar-clock-inversion.md#mirror-arc-two-barrier-free-clock-blind-region)
