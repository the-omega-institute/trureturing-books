# G.8.4 原生门间相位与有限目录读数

## 两道门之间的相位误差会留下什么读数？ {#ou-fiber-intergate-phase-drift-details}

用六爻门 $1\to1001$ 从未知初相 $q_he^{i\alpha}$ 制备。若两门之间多出相位 $q\mapsto qe^{i\beta}$，且 $|\beta|\le\eta$，则有效输入轴在以 $i$ 为中心、半径 $\delta=\min\{2\eta,\pi\}$ 的闭球冠上取遍。第一道门的右因子把中途转轴搬回 $i$ 的横轴，转角 $2\beta$ 给出极角，未知初相补齐方位。令 $s=\lambda/2$、$\Theta(h)=2\arctan(s/h)$。在临界线校准下，名义终点标量是 $W_k=\cos\Theta$。闭球冠在实验室轴上的投影区间为

$$
\bigl[\cos\min\{\pi,\Theta(h)+\delta\},\
\cos\max\{0,\Theta(h)-\delta\}\bigr].
$$

对 $x<y$，令 $\gamma=(\Theta(x)-\Theta(y))/2$、$\mu=(\Theta(x)+\Theta(y))/2$。清洁标量间距是 $2\sin\mu\,\sin(\max\{0,\gamma-\delta\})$。在 $[H,2H]$ 内要求分辨间距至少 $Hd$ 时，尺度 $s=H\sqrt{4-2d}$ 使顶端对的 $\mu=\pi/2$，并最大化其 $\gamma$。全带达到相同保证。设 $t=\sin(\min\{\arcsin(1/3),\,\delta+\arcsin(\min\{\epsilon,1\})\})$，逐项闭误差半径为 $\epsilon$ 时，最小最坏高度误差为 $2Ht/(1+t)$。 [球冠报告与二比一带的最坏误差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293534708)

在任意带 $[H,KH]$ 内，固定目标差 $Hd$ 后，最小清洁标量间距由顶端或底端的合格对给出。固定长度的割线差乘上相位因子 $\cos\delta-\cot\gamma\sin\delta$，正间距在带内至多先升后降。因此只需比较两端。若在顶端对最佳尺度 $H\sqrt{K(K-d)}$ 处，底端间距至少等于顶端间距，则该尺度已最优。否则在两端各自的最佳尺度之间，取两者距离相等且为正的唯一尺度。 [任意带宽的端点化与尺度方程](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293591932)

在 §38.18 的 4096 个有序两道门词中，512 个给出 $W_k$ 的球冠投影，512 个给出 $W_j$ 的球冠投影。两类门词的有效输入轴都返回 $\pm i$，有效输出分别落在 $\pm k$ 和 $\pm j$。其余词允许每个高度产生零报告。$W_j=\sin\Theta$ 对应的中心夹角为 $|\Theta-\pi/2|$，折叠会减小或保留两高度的夹角差。当最优间距为正时，$W_k$ 型词达到任意单点对的最优标量间距，也达到整个二比一带的最优保证。 [门词枚举和分类](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293650185)

### 完整方向和完整旋子能分开同一组高度吗？ {#ou-fiber-intergate-full-reports-details}

若保留完整终点霍普夫向量，两个候选的球冠中心相距 $2\gamma$。沿两中心之间的最短弧取点，得到最小清洁欧氏间距 $2\sin(\max\{0,\gamma-\delta\})$。若保留完整旋子，撤掉已知的左右门因子后，候选集合是 $q_he^{i\alpha}e^{v\beta}$，其中 $v\perp i$。两个候选的相对旋子可分解为两个 $\mathbb C_i$ 坐标，模长为 $\cos\gamma,\sin\gamma$。两侧自由初相对齐两个坐标的相位，中间横轴角差至多 $2\eta$，故最小旋子弦距为 $2\sin(\max\{0,\gamma-2\eta\}/2)$。两种读数的零误差分辨条件相同。 $\eta\ge\pi/4$ 时，任意两高度已可共享完整旋子。 [完整霍普夫向量](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293680416) · [完整旋子](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293681030)

在 $[H,KH]$ 内，两种完整读数的最小半夹角都由顶端对决定，其最佳尺度为 $H\sqrt{K(K-d)}$。设 $\xi=\sin(\min\{\arcsin((K-1)/(K+1)),\omega\})$。若报告欧氏误差半径为 $\epsilon$，完整霍普夫读数取 $\omega=\delta+\arcsin(\min\{\epsilon,1\})$，完整旋子取 $\omega=2\eta+2\arcsin(\min\{\epsilon,1\})$。最小最坏高度误差均为 $HK\xi/(1+\xi)$，两种公式分别以各自的报告单位计量误差。

### 哪些门间边界可以重置相位？ {#ou-fiber-intergate-checkpoints-details}

对六爻门词，令 $R^{(m)}=R_m\cdots R_1$。在第 $m$ 道门后插入的右相位搬回制备坐标，其轴为 $\overline{R^{(m)}}iR^{(m)}$。若每个重置边界的轴都平行于 $i$，重置相位可合并到初相。若某处横轴允许任意重置，则根据 $i$ 轴、该横轴、$i$ 轴的三因子分解，任意两个高度都可产生同一个完整终点旋子。要容纳 $r$ 个任意重置边界并使终点输入轴返回 $\pm i$，每个非空区段至少需要两门。互逆右因子配对给出 $2(r+1)$ 道门，其中最后一对可用 $1\to1001$ 保留 $W_k$ 读数。 [边界条件与最短门数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293764411)

若有两个边界且它们搬回后的横轴互相正交，令各相位幅值上界为 $\eta_1,\eta_2$。相对旋子的允许横向角是 $\Gamma=\arccos(\cos D\cos V)$，其中 $D=\min(2\eta_1,\pi/2)$、$V=\min(2\eta_2,\pi/2)$。它给出最小完整旋子弦距 $2\sin(\max\{0,\gamma-\Gamma\}/2)$。两轴重合时角预算可直接相加。小正交预算给出首项 $2\sqrt{\eta_1^2+\eta_2^2}$。 [两个正交横轴的精确合成角](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293765093)

## 多个中途相位边界保留什么？ {#ou-fiber-checkpoint-report-equivalence}

把各中途相位搬回制备坐标，令 $P$ 为所有允许扰动因子的有序乘积集合，$A=\{e^{i\alpha}\}$ 为初相子群。撤去已知门因子后，高度 $h$ 的完整旋子集合为 $q_hAP$。记 $\tau(u)=\tfrac12d_{S^2}(i,ui\bar u)$，即单位旋子到 $A$ 的测地距离。两个候选的比较化为相对旋子到 $APP^{-1}A$ 的距离。$PP^{-1}$ 连通且含恒等元，其横向角 $\tau$ 取遍从零到 $\Gamma=\max_{p,p'\in P}\tau(p\bar p')$ 的区间。两侧初相在同一横向角上补齐两个复坐标的相位。因此，若名义霍普夫方向的半夹角为 $\gamma$，完整旋子的清洁弦距恰为 $2\sin(\max\{0,\gamma-\Gamma\}/2)$。各门轴与相位界的余弦为实代数数时，可在紧半代数参数域上最大化差乘积的两个横坐标平方和，先求 $\sin^2\Gamma$。 [有限边界的旋子间距](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293995859)

若终点有效输入沿 $\pm i$，完整霍普夫方向的清洁报告是一块角半径 $\delta_H=2\max_{p\in P}\tau(p)$ 的闭球冠。六爻门的搬回轴或平行于 $i$，或垂直于 $i$。对称相位预算使集合 $\{\bar p i p:p\in P\}$ 在绕 $i$ 转半周后保持不变。最外点与其半周旋转点给出直径 $2\delta_H$，直到球冠达到赤道。超过时，赤道上的两对径点给出直径 $\pi$。因此 $\Gamma=\min\{\delta_H,\pi/2\}$。完整终点方向与完整旋子都在 $\gamma\le\Gamma$ 时可共报。一个另行校准的斜轴可以破坏该等价。若其垂直分量长度为 $\sigma\in(0,1)$，相位上界 $0<\eta<\pi/4$，则 $\Gamma=\arcsin(\sigma\sin2\eta)$ 严格小于 $\delta_H=2\arcsin(\sigma\sin\eta)$。选取名义半角介于两者的正高度对，完整方向可以共报，旋子仍有正间距。 [原生边界的等价与斜轴反例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294004434)

### 有限零点目录接近相位饱和时怎样选尺度和方向？ {#ou-fiber-catalogue-phase-saturation}

在固定目录中，记 $\gamma_i(s)$ 为第 $i$ 个合格点对的半夹角，$\gamma_*=\max_s\min_i\gamma_i(s)$。相位角预算 $\delta<\gamma_*$ 当且仅当存在一个尺度可保持全部点对的正间距。对每个点对，$W_k$ 标量的正间距随尺度严格先增后减，峰在其互反尺度。有限目录的最大最小间距若为正，最佳尺度唯一，或者等于某一对的互反尺度，或者是两对在相反单调支上给出相等正间距的尺度。后者可由次数至多六的方程求出。 [有限目录的尺度分支](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294142701)

固定制备尺度。若任一点对满足 $\gamma_i\le\delta$，两球冠相交，最坏标量间距为零。若所有 $\gamma_i>\delta$，允许选择平面探测轴，且名义方向全落在宽度至多 $\pi/2$ 的圆弧上，则用比例 $\sin(\gamma_i-\delta)/\sin\gamma_i$ 缩短各有向弦。固定尺度的最佳标量间距等于这些新弦的凸包到原点的距离。任一投影的球冠间距至多是对应缩短弦的投影幅度。最近凸包点给出的方向让各点对均处于同一投影半圆，因此在同一探测轴上同时达到上界。 [球冠投影和缩短弦凸包](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294250406)

七零点目录 $[26,52]$、高度差至少 $26/5$ 时，在全部未饱和的角预算下，$W_k$ 的最佳制备尺度仍由 $(\gamma_8,\gamma_{10})$ 的互反尺度给出，临界角约为 $0.06930031633$。十零点目录 $[31,62]$、高度差至少 $48/5$ 时，两控制对的半角在 $\lambda\approx103.9218409663$ 相等，临界角 $\gamma_*\approx0.09998052519$。两对的相反斜率使最佳尺度随 $\gamma_*-\delta$ 一次移动。固定 $W_k$ 的间距一次系数约 $1.99539867001164$。允许为整个目录选一个平面轴时，系数约 $1.99539868190111$，其极限轴在 $W_k$ 旁约 $0.00010866374$ 弧度。名义坐标使用经典临界线校准。 [固定轴的饱和展开](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294249972) · [可选平面轴的饱和展开](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294336805)

## 原生门报告的误差与兼容高度 {#ou-fiber-clock-inversion}

取固定制备尺度 $s=\lambda/2$。四种单门设置分行读取 $uW(h)^{\mathsf T}$，其中 $u$ 是单位右相位向量。允许至多 $r$ 个准备重置边界，区段内相位固定。在互反高度 $xy=s^2$ 上，$W$ 的两坐标幅值为 $k,j>0$，第一坐标反号。对实际零点，以经典 RH 为条件。 [四次共同相位读数](appendix-a-hopf-fiber-clocks.md#ou-four-exposure-box-height)

### 闭误差预算怎样改变有记录边界的最少曝光数？ {#ou-fiber-reset-adaptive-noise}

对已知的互反高度对，记列幅值 $a=\max(k,j)$，$b=\min(k,j)$，比值 $\rho=b/a$。在一个共同相位区段内，三次自适应曝光与四次固定曝光分别有锐误差半径

$$
E_3=\frac{b}{\sqrt{\max\{1+4\rho+5\rho^2,\ 2+8\rho^2\}}},
\qquad E_4=\frac{ab}{\sqrt2}.
$$

三次策略先读小幅值列。首报足够远离零时，在同行改读大列。其余情况下，根据首报选择另一行的一列。两份参考读数把单位相位限制在方盒与圆周的交集。若某行所有允许相位在符号校正后都大于该行的误差阈值，同行未读的设置可使两候选的误差盒分离。临界点处，两种跨行选择都能续出使两种第三选择失效的报告。 [三次曝光的最优策略与临界见证](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291978803)

若每次重置在选择下一设置前可见，允许至多 $r$ 个边界，则 $\epsilon<E_3$ 时最少最坏次数为 $2r+3$。每个中断区段至多消耗两次，最后的区段执行三次策略。若 $E_3\le\epsilon<E_4$，这个次数升至 $3r+4$。对更短序列，可分段为每段至多三次，并在每段拼接三次策略的歧义见证。四设置周期序列取 $3r+4$ 次保证留出一个读齐四项的区段。若 $\epsilon\ge E_4$，两个候选即使全程保持相位也能为每种设置各选一份共同报告，重复设置仍可得到该份报告。 [完整的闭误差计数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292195179)

### 已收到的报告允许哪些高度？ {#ou-fiber-reset-height-inversion}

固定一个候选高度 $h$。每次标量报告 $Y$ 给所在行的单位相位分量一个闭区间，由 $W_\ell(h)u_i\in[Y-\epsilon,Y+\epsilon]$ 计算，此处下标 $\ell$ 指所读列。若列值为零，检验报告是否在零的误差区间内。每个区段累积两行各自的区间交集 $I_1,I_2$。两者非空时，只需检验

$$
\min_{v\in I_1}v^2+\min_{v\in I_2}v^2
\le1\le
\max_{v\in I_1}v^2+\max_{v\in I_2}v^2 .
$$

这个检验等价于矩形和单位圆有交点。边界隐藏时，每次取最长可行前缀再重启，得到最少区段数。任何可行区段的子区段仍可行，因而延长首段后，剩余部分所需区段数至多是原数减一。每个高度只需一次扫描。有理或实代数输入时，可把所有候选区间端点的相等、平方和等于一以及列值为零的高度作为切点。所得方程次数至多八。开区间内分段判据恒定，切点单独检验。若兼容集非空，返回其两极端的中点可使最坏绝对高度误差最小。 [隐藏边界的反演和兼容集](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292195752)

若角校准给出了相邻曝光之间相位二倍角的测地位移上界 $\delta_i$，候选高度的每份报告允许至多两个闭圆弧。逐次取上一组可达相位的 $\delta_i$ 邻域，再与当前报告的圆弧相交。若还可在当前间隙重置并能到达上一项，则当前报告允许的所有相位都可达。维护消耗不同重置次数时的圆弧即可判定高度。对同一无重置四曝光窗口，若三段位移预算之和是 $\Delta$，以路径中点的相位替代各曝光相位，每项读数变化至多 $2a\sin(\min\{\Delta/4,\pi/2\})$。互反高度之间的盒距离因此至少为 $\max\{0,\sqrt2\,kj-4a\sin(\min\{\Delta/4,\pi/2\})\}$。 [有界角位移的圆弧反演及误差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292223210)

四种设置共用同一相位且报告无误差时，四项读数恢复每个正高度。对任意正误差，连续带上的任意两高度可由足够短的共报链连接。链的相邻两项各有共同报告。带外尺度下交替读第二列的两行，若至多 $r$ 个边界均已记录且两候选使用同一份边界记录，取 $r+2$ 次曝光。若两候选各可有至多 $r$ 个隐藏边界，取 $2r+2$ 次曝光。在这两种设置下，至少有一对相邻曝光跨越两候选都未重置的间隙。在上述曝光安排下，两端高度 $x,y$ 的最短共报链为 $\lceil|W_j(x)-W_j(y)|/(2\sqrt2\,\epsilon)\rceil$ 步。链整体共用一份报告的充要条件是最大与最小 $W_j$ 值之差至多为 $2\sqrt2\,\epsilon$。 [共报链与传递闭包](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292223827)
