# 三维钟的子午截面与正交路径读数

取同角或等腿的正交路径测量钟时，考察由这些读数能恢复的方向信息。[两种三角形的钟时检验](appendix-a-two-shape-tangent-clocks.md#ou-clock-homogeneous-shapes)给出所用的拼接规则。

## 子午面上的确定性读数 {#meridian-clock-plane-readouts}

`ARGUED` 在三维切空间的小球内取一条固定轴 $e$。若每个包含这条轴的平面都通过上述两形状及镜像的精确拼接检验，连续非负读数在每个截面上必为 $c_P|v|^2$。各截面在同一段轴上重合。任选允许的 $r>0$，读数 $F(re)/r^2$ 就给出所有 $c_P$ 的共同值。因此这些共轴截面足以推出三维球内的同一二次钟。这一实验要求在各个受测平面内改变方位。

共轴检验对有符号读数留下额外自由度。沿用直角坐标，以 $z$ 为共同轴。在 $x^2+y^2>0$ 处取 $F(x,y,z)=x^3/(x^2+y^2)$，在轴上取零。该函数连续，且在每个共轴平面内是线性的，因为沿方位 $\phi$ 它等于有符号横向坐标乘以 $\cos^3\phi$。在赤道平面，位移 $2e_x,e_y$ 的拼接残差却为 $-2/5$，等比缩小两腿仍保留非零残差。若再使整个赤道平面也通过检验，则每个子午截面上的公共二次系数和轴向线性项从轴上定出，余下的横向线性项由赤道读数给定。因此完整的有符号读数为 $c|v|^2+\ell(v)$，其中 $\ell$ 是三维实线性泛函。

若只能测 $M\ge1$ 个等方位共轴平面，设固定半径上的归一化读数 $H(u)=F(ru)/r^2$ 相对单位球面距离的变化率至多为 $L$，且在这些平面上均读为 $c$。每个方向到最近被测大圆的球面距离至多为 $\pi/(2M)$，相邻两平面正中的赤道方向达到该距离。于是 $\|H-c\|_\infty\le L\pi/(2M)$。取 $H(u)=c+L\,\mathrm{dist}(u,S)$、$S$ 为被测大圆的并集，即达到上界。

## 平均方向读数与二次型 {#meridian-clock-averaged-quadratics}

`ARGUED` 如果每个起步方向都给出平均等时，能否据此认定逐次正交拼接也等时？在三维切空间内，令第一腿为单位向量 $u$，第二腿为 $tv$，其中 $v$ 在垂直于 $u$ 的单位圆上均匀抽取。取正的反向对称计时函数

$$
T(x)=|x|^2\bigl[1+P_6(x_3/|x|)/32\bigr],\qquad P_6(s)=(231s^6-315s^4+105s^2-5)/16,\qquad T(0)=0 .
$$

其直达时间减去分段时间为 $D_t=T(u+tv)-T(u)-T(tv)$。沿圆周展开多项式，利用 $\langle\cos^{2k}\theta\rangle=\binom{2k}{k}/4^k$ 与奇次矩为零，得到

$$
\mathbb E[D_t\mid u]=\frac{P_6(u_3)}{32}\frac{21t^2(4t^2-7)}{16(1+t^2)^2}.
$$

取 $t=\sqrt7/2$，每个起步方向的条件均值都为零。可是在 $u=e_1,\ v=e_2\cos\theta+e_3\sin\theta$ 时，记 $z=\sin^2\theta$，逐次差为 $441z^2(5-6z)/5632$，其均方根为 $3087/90112$。仅取 $16$ 个等间距方向也精确给出这两个矩，因为平方后的最高三角次数为 $12$。若两腿同时缩短为原来的 $r$ 倍，时间差随 $r^2$ 缩小，除以 $r^2$ 后的差保持原值。

该时钟在原点外强凸。沿球面单位速大圆，$P_6(n_3)$ 及其一阶、二阶导数的绝对值分别至多为 $1,6,36$。可把它写成 $(n_3+i(n_1\cos\phi+n_2\sin\phi))^6$ 关于 $\phi$ 的均值：复线性投影及其沿大圆的导数模长均至多为 $1$。径向二次延拓的海森矩阵由标量项、径向与切向交叉项、球面海森项组成，故时钟的最小海森特征值至少为 $2-(2+6+36)/32=5/8$。在 $e_3,e_1$ 上，平行四边形恒等式的左边减右边为 $-63/1024$，排除了二次型时钟。这给出了通过每个起步方向的均值检验、仍在一条正交路径上显示差异的具体模型。

`ARGUED` 如果把两腿改为等长，平均计时还能隐去哪些角向分量？写 $T(x)=|x|^2 f(x/|x|)$，设 $f$ 是单位球面上平方可积的偶函数。固定第一腿 $u$，沿垂直单位圆均匀抽取第二腿 $v$，令 $g(u)$ 为 $T(u+v)-T(u)-T(v)$ 的条件均值。球面上的距离与范数均取均匀测度下的 $L^2$ 范数。记 $\mathcal Q$ 为所有实对称二次型在单位球面上的限制。则

$$
\operatorname{dist}(f,\mathcal Q)\le\frac{4096}{2145}\,\|g\|_2 .
$$

这个常数可以达到。特别地，所有起步方向上平均等时（允许零测集）恰好选出二次型；添加一个大正的常数角向项可以让达到界的计时函数也处处为正。

在球谐次数 $\ell$ 上，对与 $u$ 的点积为 $c$ 的圆取平均，其乘子为 $P_\ell(c)$。这由旋转对称性及在极点代入轴对称球谐得到。等腿直达方向与 $u$ 的点积为 $1/\sqrt2$，归一化前的平方长度为 $2$。因此 $g$ 的乘子是 $m_\ell=2P_\ell(1/\sqrt2)-1-P_\ell(0)$。次数 $0,2$ 上的乘子都为零；它们恰好张成 $\mathcal Q$。对偶次数 $4\le\ell\le126$，用勒让德多项式系数作有理数计算可得 $|m_\ell|$ 的最小值 $2145/4096$，在 $\ell=10$ 取得。

要验证其余无限多项也满足该界，对 $0<\theta<\pi$ 将 $(\cos\theta+i\sin\theta\cos\phi)^\ell$ 对 $\phi$ 作圆周平均，即得 $P_\ell(\cos\theta)$。取模，应用 $1-y\le e^{-y}$，并在 $0\le\phi\le\pi/2$ 用 $\sin\phi\ge2\phi/\pi$，得到 $|P_\ell(\cos\theta)|\le\sqrt{\pi/2}/(\sqrt{\ell}\sin\theta)$。当 $\ell\ge128$ 时，故有 $|m_\ell|\ge1-(2\sqrt\pi+\sqrt{\pi/2})/\sqrt{\ell}>2145/4096$。按次数正交求和给出稳定界；取任一非零的十次球谐便达到等号。这里刻画的是从均值可识别的二次型类，类内不同方向的计时仍须用方向读数区分。

`ARGUED` 保留每条等腿正交路径的时间差，还能检验二次型内部的各向异性。按均匀分布抽取整个有序正交标架 $(u,v)$，令 $D=2f((u+v)/\sqrt2)-f(u)-f(v)$，$\bar f$ 为角向均值。在上述偶函数模型中有可达的界

$$
\|f-\bar f\|_2\le\sqrt{\mathbb E D^2/3}.
$$

因此等长正交路径的逐次均方差若为零，钟速就必须在几乎每个方向上相同。非恒定的二次型可以通过前面的条件均值检验，其各向异性在这里产生严格正的均方差。以 $f(n)=1+c(n_3^2-1/3)$ 为例，取非零且充分小的 $c$ 可保持正性并达到等号。

令 $w=(u+v)/\sqrt2$。三个单位向量的单独边际都均匀，$u\cdot v=0$ 且 $u\cdot w=v\cdot w=1/\sqrt2$。展开 $D^2$ 后对标架平均，球谐次数 $\ell$ 的平方范数系数为

$$
h_\ell=6+2P_\ell(0)-8P_\ell(1/\sqrt2).
$$

常数项给出 $h_0=0$。偶次数 $2\le\ell\le126$ 的有理数计算给出最小值 $h_2=3$。对于 $\ell\ge128$，由前面的圆周积分估计，$h_\ell\ge6-(2\sqrt{\pi/2}+8\sqrt\pi)/\sqrt{\ell}>3$。将各阶相加即得上界，二次球谐说明常数最优。若每条报告时间差与其真实值之差的均方根至多为 $\delta$，可以用报告差的均方根加 $\delta$ 作为真实均方根的上界。

`MODEL` 一次制备只报告一个比特时，怎样检验正交拼接的方向误差？沿用上述均匀正交标架与偶函数 $f$，设其方向振幅有已知上界 $\operatorname{ess\,sup}f-\operatorname{ess\,inf}f\le W$，其中 $W>0$。每次从居中的完整泊松制备中抽取一个带符号零点纵标 $\Gamma$，同次比较的直接路径与折线路径共用它。另取均值为 $1$ 的指数随机增益 $Y$，标架、零点和增益相互独立。设有效相位尺度为 $\tau>0$，理想探测器在给定三者时以 $[1-\cos(Y\tau\Gamma D)]/2$ 的概率点击。等长双腿缩放到半径 $r$ 时，$\tau$ 已含计时尺度 $r^2$。

记 $M(x)=\mathbb E[(1+\Gamma^2x^2)^{-1}]$ 为[随机增益下的全谱响应](ch03-s04-s02-four-leg-orthogonal-routes.md)，$\sigma^2=\|f-\bar f\|_2^2$。单次制备的总体点击率 $q$ 满足

$$
q\ge \frac{3\sigma^2}{8W^2}\,[1-M(2W\tau)] .
$$

`ARGUED` 对指数增益积分后，条件点击率为 $\tau^2\Gamma^2D^2/[2(1+\tau^2\Gamma^2D^2)]$。由 $|D|\le2W$，分母中的 $D^2$ 可用 $4W^2$ 替换而得到下界。标架与纵标独立，且上面的逐路径估计给出 $\mathbb E D^2\ge3\sigma^2$。全谱中纵标非零，故任意 $\tau>0$ 下，点击率为零恰好对应几乎处处各向同性。

例如取已知的正下界 $\gamma_*\le|\Gamma|$，标定 $\tau=(2W\gamma_*)^{-1}$，则 $M(2W\tau)\le1/2$。对于 $\sigma\ge W/10$ 的时钟，单次点击率至少为 $3/1600$。在这个理想探测模型中，对 $2454$ 次独立制备都未点击的概率至多为 $(1-3/1600)^{2454}<1/100$。各向同性时点击率恰为零。这个阈值给出了实验设计的漏检率，实验应用还须标定增益、暗计数与探测效率。

## 扫描增益与有限样本 {#meridian-clock-finite-samples}

`ARGUED` 在这个理想单比特实验中，连续改变有效尺度 $\tau$ 还能读出哪些信息？记 $X=|D|$，令 $q(\tau)$ 为上述总体点击率。在 $0<s<1$ 内有

$$
\mathbb E X^s=
\frac{4\sin(\pi s/2)}{\pi\,\mathbb E|\Gamma|^s}
\int_0^\infty q(\tau)\,\tau^{-1-s}\,d\tau .
$$

完整居中泊松制备的单个纵标权重按高度的负二次幂衰减，正纵标计数为 $O(T\log T)$，故这个带内的谱矩有限且严格为正。把非负条件点击率放入积分，交换期望与积分，以 $y=\tau|\Gamma|X$ 换元。常数来自 $\int_0^\infty y^{1-s}/(1+y^2)\,dy=\pi/[2\sin(\pi s/2)]$。当 $X=0$ 时贡献为零。独立采样使乘积的矩分解为两个因子。因为 $0\le X\le2W$，其矩作为复变量 $s$ 的函数在 $\Re s>0$ 全纯。一个实开区间上的精确值决定全部正整数矩，加上总质量就决定有界区间上 $X$ 的分布。该结论需要完整的精确增益曲线；解析延拓本身没有给出带噪数据的稳定反演。

若只关心多少路径严格等时，还可以用大增益极限 $\Pr(D=0)=1-2\lim_{\tau\to\infty}q(\tau)$。每个非零残差的随机增益余弦在该极限消失。假如另知所有非零 $X$ 至少为 $h>0$，且 $|\Gamma|\ge\gamma_*>0$，则在有限增益上取 $b=(1+\tau^2\gamma_*^2h^2)^{-1}$ 及 $m=1-2q(\tau)$，就有 $\max\{0,(m-b)/(1-b)\}\le\Pr(D=0)\le m$。这是把非零残差的剩余余弦逐个限制在 $[0,b]$ 所得的区间。

`ARGUED` 有限条记录能把严格等时的路径比例估到多准？比较两个实际属于上述模型的切空间时钟 $T_0(x)=|x|^2$ 和 $T_\epsilon(x)=|x|^2+\epsilon x_3^2$，其中 $\epsilon>0$。二者都正定、光滑且可逆。在均匀正交标架 $(u,v)$ 上，第一个时钟的残差恒为零，第二个时钟的残差为 $D=2\epsilon u_3v_3$。后者几乎处处非零，而且 $|D|\le\epsilon$，因为 $u_3^2+v_3^2\le1$。严格等时的路径比例由 $1$ 变为 $0$，但可以让钟速改变量任意小。

给理想单比特读出至多 $N$ 次独立制备，每次的尺度允许根据此前的记录选择，且有 $\tau\le\tau_{\max}$。对 $0<s<1$，两种时钟的完整观测记录在全变差距离上相差至多

$$
\min\!\left\{1,\ \frac{N}{2}(\tau_{\max}\epsilon)^s\mathbb E|\Gamma|^s\right\}.
$$

的确，对指数增益积分以后，以 $z=\tau|\Gamma D|$ 表示的条件点击率满足 $z^2/[2(1+z^2)]\le z^s/2$。把两次实验的随机选取共用到首次点击，平坦时钟始终不点击。即使扫描可以自适应地改变尺度，完整记录出现分歧的概率也由至多 $N$ 个上述上界之和控制。这里记录包括所选尺度、点击与可选的标架标签，增益与纵标在每次制备中独立重抽。取 $\epsilon$ 足够小，就使两种记录的距离任意接近零。两个时钟先验等概率时，任何判别的平均误判率因而可任意接近或高于 $1/2$。指定有限样本数与最大增益后，要一致地判定严格等时比例，还需要约束可接受的非零残差或改为指定一个时间容差。

`ARGUED` 对上述二次时钟，完整零点谱还给出一个可比较的样本数尺度。取固定有效尺度 $\tau>0$，写 $t=\tau\epsilon$，并用无量纲相位单位。记 $F(z)=\mathbb E\cos(z\Gamma)$，令 $c=\lim_{z\to0}(1-F(z))/(|z|\log(1/|z|))>0$ 为[居中泊松制备的尖点系数](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)。单次点击概率满足

$$
q_\epsilon\sim\frac{2c}{3\pi}\,t\log(1/t)\qquad(t\downarrow0).
$$

令 $B=2|u_3v_3|$，则 $q_\epsilon=\mathbb E[1-F(tYB)]/2$。均匀标架的第三行是均匀球面点，故可以写成 $u_3=\sin\theta\cos\phi,\ v_3=\sin\theta\sin\phi$。因此 $\mathbb E B=\mathbb E\sin^2\theta\,\mathbb E|\sin(2\phi)|=4/(3\pi)$，又有 $\mathbb E Y=1$。在 $Y\le t^{-1/2}$ 上，尖点展开的相对误差随 $t$ 一致趋于零，且 $\mathbb E[YB|\log(YB)|]$ 有限，零处的被积函数按连续延拓取值。余下的指数尾对点击率的贡献至多 $e^{-t^{-1/2}}$。对尖点取平均即得上式。

对 $0<\alpha<1$，在已指定的两个简单假设之间，以首次点击判为各向异性。使漏检率不超过 $\alpha$ 的最少独立制备数满足

$$
N_\alpha=\left\lceil\frac{\log\alpha}{\log(1-q_\epsilon)}\right\rceil
\sim\frac{3\pi\log(1/\alpha)}{2c\,t\log(1/t)}.
$$

这里假定平坦时钟没有暗计数，且每次保持同一固定尺度。该尺度的对数因子来自完整零点谱，而球面常数来自正交标架的取样。

### 固定旋转与零点边缘律时的最小短时滞损失 {#ou-quadratic-clock-coupling-minimax}

在固定弧角的搬运标架实验中，取 $f(n)=n^{\mathsf T}Hn$，其中 $H$ 为固定的正定对称矩阵。两条路径使用同一方向速率，并在相位比较中使用同一个有符号纵坐标 $\Gamma$。旋转 $R$ 的边缘分布为 $SO(3)$ 上的 Haar 测度，允许与 $\Gamma$ 相关。记 $D(R)=f(Ru)+f(Rv)-2f(Rw)$ 为以一段钟时计的差，其中 $u,v$ 正交且为单位向量，$w$ 是其张成平面内的单位向量。矩阵 $uu^{\mathsf T}+vv^{\mathsf T}-2ww^{\mathsf T}$ 的特征值为 $1,-1,0$。因此 $D=b^{\mathsf T}Hb-c^{\mathsf T}Hc$，其中 $b,c$ 是 Haar 标架中的两个有序向量，且 $\mathbb E D^2=\frac25\|H-\frac13\operatorname{tr}(H)I\|_{\mathrm F}^2$。在此二次模型中，差值的分布与指定弧角无关。[固定弧角的标架与差值](appendix-a-two-shape-tangent-clocks.md#shape-ou-fixed-angle-direction-rate)

对任意 $\tau>0$，纵坐标律有一个非零原子，就能对所有耦合一致地区分标量矩阵与各向异性矩阵。若 $H$ 各向异性，差值为非常数，每个等值集的 Haar 测度为零。在单位四元数上它是至多四次的多项式。在球极坐标图中，每个等值集对应 $\mathbb R^3$ 上非零多项式的零集，图外只余零测度点。若原子 $\gamma_0$ 的质量为 $p>0$，集合 $\{1-\cos(\tau\gamma_0D)<\eta\}$ 的 Haar 测度随 $\eta\downarrow0$ 趋于零。选 $\eta>0$ 使该测度小于 $p/2$，则每种耦合的期望损失至少为 $\eta p/2$。若 $H$ 是标量矩阵，则每个标架都有 $D=0$。

二阶矩可直接计算。设 $X=b^{\mathsf T}Hb$、$Y=c^{\mathsf T}Hc$。球面四阶矩给出 $\mathbb E X^2=[(\operatorname{tr}H)^2+2\operatorname{tr}(H^2)]/15$。给定 $b$ 后，第二向量在其垂直圆上均匀，所以 $\mathbb E[Y\mid b]=(\operatorname{tr}H-X)/2$。代入 $2(\mathbb E X^2-\mathbb E XY)$ 即得上述二阶矩。

使用全谱有符号 Poisson 零点律时，即使允许耦合随 $\tau$ 变化，也有精确的短时滞极限。令 $A=|\Gamma|$、$B=|D|$，以 $Q_A,Q_B$ 表示其递增分位数函数。对各向异性 $H$ 定义
$$
J_H=\int_0^1 Q_A(1-u)^2Q_B(u)^2\,du .
$$
则 $0<J_H<\infty$，且
$$
\lim_{\tau\downarrow0}\frac{\inf\mathbb E[1-\cos(\tau\Gamma D)]}{\tau^2}
=\frac{J_H}{2}.
$$
下确界遍历指定标架律与有符号零点律的所有耦合。一个固定耦合就能达到此极限系数。

为证有限性，令 $L=\lambda_{\max}(H)-\lambda_{\min}(H)>0$。给定垂直于 $b,c$ 的轴，这两向量的剩余转角 $\phi$ 均匀。将 $H$ 在该平面的压缩对角化，可将 $D$ 写成其特征值差乘以平移转角后的 $\cos(2\phi)$。该特征值差至多为 $L$，所以在 $0\le t\le L$ 上有 $\Pr(B\le t)\ge2\arcsin(t/L)/\pi$，从而 $Q_B(u)\le\pi Lu/2$。全谱 Poisson 权重与累积零点计数给出 $\Pr(A>t)=O(\log(2t)/t)$，故当 $u\downarrow0$ 时 $Q_A(1-u)=O(\log(2/u)/u)$。平方乘积在零附近由常数乘 $\log^2(2/u)$ 控制。纵坐标非零，且 $D=0$ 的集合为零测度，故积分严格为正。[全谱 Poisson 律及谱尾](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

对边缘律固定的非负变量 $X,Y$，可将 $\mathbb E[XY]$ 写为 $\Pr(X>s,Y>t)$ 在 $s,t\ge0$ 上的积分。相交概率至少为 $\max(\Pr(X>s)+\Pr(Y>t)-1,0)$，将分位数反向配对可同时达到所有这些下界。应用于 $A^2,B^2$，最小二阶矩即为 $J_H$。要在原始边缘律上实现它，先抽 Haar 标架，再用 $B$ 的连续分布函数置 $U=F_B(B)$，取 $A=Q_A(1-U)$，最后按给定 $A$ 的条件符号概率抽取符号。用可积的 $A^2B^2/2$ 作控制，支配收敛即给出上极限。

为证下极限，$A,B$ 的边缘律固定，所以耦合族紧。在任意趋零的时滞序列中取损失与下确界相差 $o(\tau^2)$ 的耦合，并取具有相同边缘律的弱收敛子列。将归一化余弦损失乘一个在高度 $M$ 内为一、在 $2M$ 以上为零的连续截断。损失非负，因而该截断给出下界。由 $B\le L$，Taylor 展开在截断区域一致。弱收敛给出下极限至少为极限耦合的截断二阶矩的一半。再令 $M$ 增大，就得到至少 $J_H/2$。在这个 Haar 模型中，即使每个时滞都能重新配对零点与方向，平方阶仍是最小渐近阶。独立配对则给出 $\tau\log(1/\tau)$ 阶的正 Poisson 尖点项。[独立配对的固定弧角尖点项](appendix-a-two-shape-tangent-clocks.md#shape-ou-fixed-angle-direction-rate)

对有限标架律，最小渐近阶由 $B=0$ 的质量决定。若该质量严格介于零和一之间，反向配对会把 $A$ 的整个高端尾部放入零差值，故 $J_H$ 有限且为正，同一极限证明依然适用。若所有差值都为零，则每种耦合的损失都为零。一个例子是将 $b,c$ 安装在坐标轴上，再使用原生带符号置换标架，取 $H=I+\epsilon(e_1e_2^{\mathsf T}+e_2e_1^{\mathsf T})$、$0<|\epsilon|<1$。这个二次型正定且各向异性，每根被采样的轴速率都为一。[原生旋子给出的坐标置换](ch03-s04-s01-finite-signed-hopf-grid.md#finite-hopf-four-scalar-gate)

#### 有限标架的锐 Poisson 系数 {#ou-finite-frame-poisson-coefficients}

令 $S$ 为 $B$ 的有限支撑，每个列出的值都有正概率。定义 $f_-(u)=\min_{b\in S}(1-\cos(bu))$ 和 $f_+(u)=\max_{b\in S}(1-\cos(bu))$。记遍历所有耦合时期望损失的下确界和上确界为 $C_-(\tau)$、$C_+(\tau)$。全谱有符号 Poisson 律在每个正零点出现项上的成对权重为 $2A_{\mathrm P}/\gamma^2+O(\gamma^{-4})$，其中 $A_{\mathrm P}=\sum_j p_j a/Z_j$。两个极值都满足
$$
C_\pm(\tau)=\frac{A_{\mathrm P}}{\pi}\tau\left[I_\pm\log(1/\tau)+K_\pm\right]
 +O\!\left(\tau^2\log^3(1/\tau)\right),\qquad
I_\pm=\int_0^\infty\frac{f_\pm(u)}{u^2}\,du,\quad
K_\pm=\int_0^\infty\frac{f_\pm(u)\log(u/(2\pi))}{u^2}\,du .
$$
$S$ 不含零时，两个首项系数都为正。有限标架的各个概率可影响误差界，式中的两个系数仅取决于支撑。若 $0\in S$，下包络恒为零，更小的二次项由前面的分位数公式给出。[成对 Poisson 权重](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

对任一极值，先忽略各残差的概率限制，逐点包络就给出相应界。固定高度 $T_0$，使 $\Pr(A>T_0)$ 小于 $B$ 的最小原子概率。当 $A>T_0$ 时，按固定顺序从达到包络的残差中选择一个。每种残差占用的概率都小于其限额。在 $A\le T_0$ 时，按各残差剩余的概率比例抽取。在各残差类内按原条件律抽标架，并恢复给定 $A$ 时的原符号条件概率。两种边缘律由此保持。低段相位的绝对值至多为 $\tau T_0L$，所以这个耦合与逐点包络的差为 $O(\tau^2)$。

谱和中有 $f_\pm(u)=O(\min(u^2,1))$。两函数局部 Lipschitz，且几乎处处有 $|f_\pm'(u)|\le L\min(1,Lu)$。由于 $\sum_\gamma\gamma^{-2}$ 对正零点出现项收敛，成对权重的误差贡献为 $O(\tau^2)$。对其余谱和，使用误差为 $O(\log^2 x)$ 的累积计数，以密度 $\log(x/(2\pi))/(2\pi)$ 代换。分部求和中，$x^{-2}f_\pm(\tau x)$ 的导数在 $1/\tau$ 以下为 $O(\tau^2/x)$，以上为 $O(\tau/x^2+x^{-3})$。固定高度的边界项为 $O(\tau^2)$，无穷远边界项为零，得到式中的误差。将密度积分下限延至零也只付出 $O(\tau^2)$。令 $u=\tau x$ 即得 $I_\pm,K_\pm$，两积分在两端均绝对收敛。[累积零点计数界](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error)

将初始残差的两根轴安装在坐标轴上，取 $H=\operatorname{diag}(1,2,3)$。均匀原生四面体旋转产生 $S=\{1,2\}$，因为差值取自两个不同对角元之差。此时 $I_-=2\pi/3-\sqrt3/2$，$I_+=5\pi/6+\sqrt3/2$。求第一项时，用偶性延伸至实轴，再在一个周期内使用周期和 $\sum_{k\in\mathbb Z}(u+2\pi k)^{-2}=1/[4\sin^2(u/2)]$。两种余弦损失除以 $4\sin^2(u/2)$ 后分别为 $1/2$ 和 $1+\cos u$。后者恰在 $(2\pi/3,4\pi/3)$ 较小。把最小值在一周期上积分并除以二，即得 $I_-$。两个包络积分之和为 $3\pi/2$，从而得到 $I_+$。[原生四面体旋转](appendix-a-two-shape-tangent-clocks.md#shape-ou-finite-frame-clock)

#### 用有理安装复现 Haar 二阶矩 {#ou-native-rational-quadratic-clock-mounts}

令 $M=bb^{\mathsf T}-cc^{\mathsf T}$ 为初始差值张量。用 $M_d,M_o$ 表示它的对角与非对角部分，用 $H_d,H_o$ 表示 $H$ 的去迹部分的相应分量。对均匀原生四面体旋转 $R$，
$$
\mathbb E_R\bigl[\operatorname{tr}(H RMR^{\mathsf T})^2\bigr]
=\frac{\|M_d\|_{\mathrm F}^2}{2}\|H_d\|_{\mathrm F}^2
+\frac{\|M_o\|_{\mathrm F}^2}{3}\|H_o\|_{\mathrm F}^2 .
$$
平方作用于迹的标量值。对偶数根轴变号取平均，消去混合项，并使三个非对角分量的协方差对角化。循环置换使三项权重相等。在零迹对角平面上，三阶循环以 $2\pi/3$ 旋转，与它交换的实对称协方差必为标量矩阵。该协方差的迹是 $\|M_d\|_{\mathrm F}^2$，所以得到式中的对角系数。恰在张量的两部分都非零时，两类各向异性都可检测。由于 $\|M\|_{\mathrm F}^2=2$，要使每个方向都具有 Haar 系数，必须有 $\|M_d\|_{\mathrm F}^2=4/5$。[坐标平面内的有限标架标定](appendix-a-two-shape-tangent-clocks.md#shape-ou-finite-frame-clock)

单个有理安装达不到该条件。和为零的三个有理对角元可以写成 $(x,y,-x-y)$，于是要求 $x^2+xy+y^2=2/5$。写成互素整数坐标 $x=X/Z,y=Y/Z$，则 $5(X^2+XY+Y^2)=2Z^2$。由此先得 $5\mid Z$，再得 $5\mid X^2+XY+Y^2$。判别式 $-3$ 模 5 为非平方，所以 $X,Y$ 也都被 5 整除，与互素矛盾。

两个有理安装足够。第一个取 $M=\operatorname{diag}(1,-1,0)$，第二个在前两根轴所在平面旋转，余弦 $3/5$、正弦 $4/5$。两种对角范数的平方分别为 $2$ 和 $98/625$。在施加均匀原生旋转之前，以 $67/192$、$125/192$ 的概率选择这两种安装。混合后的对角范数平方平均为 $4/5$，因此对每个 $H$ 都复现 Haar 二阶矩。第二个旋转使用 $2+k$ 的有理旋子射线，其偶范数整数代表 $(4,0,0,2)$ 满足原生门整除条件。在固定弧角实验中，直接方向 $w=xu+yv$ 取 $x=20/29$、$y=21/29$，就能在任一安装下使用有理初始切向，所对应的 $\cos a=20/21$。安装概率是额外标定的制备输入。[原生门的整数守卫](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-native-integer-gate-parity)

#### 一致逼近独立 Poisson 首项系数 {#ou-native-quadratic-clock-cusp-calibration}

独立抽取零点与标架时，$\tau\log(1/\tau)$ 的系数为 $(A_{\rm P}/2)\Phi(H)$，其中 $\Phi(H)=\mathbb E|\operatorname{tr}(HM)|$，$M$ 是标架旋转后的安装张量。取 $H=I+e_3e_3^{\mathsf T}$，则 Haar 下的 $\Phi$ 为 $4/(3\pi)$。球面坐标给出幅值 $(1-z^2)|\cos(2\phi)|$，其中 $z$ 在 $[-1,1]$ 上均匀，且与经度 $\phi$ 独立。上述两个有理安装的均值分别为 $2/3$ 与 $14/75$。按指定权重混合后得到 $17/48$，即 Haar 值的 $17\pi/64$，同时精确复现 Haar 二阶矩。[独立抽样的短时滞展开](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

事实上，任何支撑在至多 $N$ 个安装张量上的概率律，在去迹二次型的单位 Frobenius 球面上逼近 Haar 的 $\Phi$ 时，都有严格正的一致误差。取 $U=\operatorname{diag}(1,-1,0)/\sqrt2$ 和 $V=(e_1e_2^{\mathsf T}+e_2e_1^{\mathsf T})/\sqrt2$。$H_\theta=U\cos\theta+V\sin\theta$ 都是 $U$ 的旋转。在所有 $H_\theta$ 上加同一个足够大的标量矩阵，可以使它们正定而保持差值。由 Haar 不变性，圆上各点的 Haar 值同为 $c=\Phi_{\rm Haar}(U)$。由 $\mathbb E D^2=2/5$ 及 $|D|\le\sqrt2$ 有 $c\ge\sqrt2/5$。有限律给出至多 $N$ 项正弦函数的绝对值之和。每个非零项在圆上有两个零点，所以存在长为 $\pi/N$、内部无零点的区间。在此区间内，和式是单个正弦函数，其两个端点的平均等于中点值乘 $\cos(\pi/(2N))$。于是若一致误差为 $\varepsilon$，则
$$
\varepsilon\ \ge\ c\,\frac{1-\cos(\pi/(2N))}{1+\cos(\pi/(2N))}
=c\tan^2\!\bigl(\pi/(4N)\bigr).
$$

另一方面，有限有理律可以精确复现 Haar 二阶矩，并使 $\Phi$ 的误差一致趋零。具体地，对任一整数 $m\ge1$，至多 $m+1$ 种有理安装加均匀原生四面体旋转，可将 $\Phi$ 的一致误差控制在 $18/\sqrt m$ 以内。安装概率均可取有理数。因此以 $H$ 的去迹部分的 Frobenius 范数为单位，Poisson 首项系数的绝对误差小于 $9A_{\rm P}/\sqrt m$。

先对 $M=\operatorname{diag}(1,-1,0)$ 独立抽取 $m$ 个 Haar 安装，得到张量 $M_i$。对去迹二次型的单位 Frobenius 球，$|\operatorname{tr}(HM_i)|$ 的样本均值一致误差的期望至多为 $4\sqrt2/\sqrt m$。对称化带来因子二，因球内含零，绝对值上确界可再用因子二处理。对绝对值函数应用 Rademacher 压缩后，线性读数的相应上确界期望为 $\mathbb E\|\sum_i\epsilon_i M_i\|_{\rm F}/m\le\sqrt{2/m}$，其中 $\epsilon_i$ 是独立公平符号。单侧压缩可逐项证明。把正负符号对应的两个上确界之和写成对两个二次型取上确界，用 $||x|-|y||\le |x-y|$，再交换二次型来选择 $x-y$ 的符号。

由 Haar 二阶矩恒等式，样本对角能量 $\alpha=m^{-1}\sum_i\|(M_i)_d\|_{\rm F}^2$ 的均值为 $4/5$，取值在 $[0,2]$。方差界给出其绝对误差的期望至多为 $1/\sqrt m$。所以存在样本使两种误差之和小于 $7/\sqrt m$。在样本的原生四面体轨道上取平均，保持对角能量，且 $\Phi$ 的一致误差不会增大。再以有理旋子射线逼近各原始安装，使张量的 Frobenius 误差小于 $1/(4\sqrt m)$。有理逼近四元数坐标后归一即可得到稠密射线。$\Phi$ 的误差至多增大该范数，对角能量的误差至多增大其 $2\sqrt2$ 倍，两种误差之和仍小于 $8/\sqrt m$。

最后在所得有限律中混入前述两种有理安装之一，选取对角能量位于 $4/5$ 另一侧的安装。该能量与 $4/5$ 的距离至少为 $402/625$。若有理样本的对角能量为 $\alpha$，所加权重至多为 $(625/402)|\alpha-4/5|$。令最终能量恰为 $4/5$ 就能确定一个有理权重。单位球上的单项绝对读数在 $[0,\sqrt2]$，所以 $\Phi$ 的误差至多再增加该权重的 $\sqrt2$ 倍。最终误差小于 $18/\sqrt m$。每个有理射线都有可用于原生标架操作的偶范数整数代表。此标定要求制备能独立于实际零点抽样来选择有理重置安装。[原生标架制备](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-exact-prefix-cubature)

#### 在每个小区域内匹配矩以加快逼近 {#ou-native-quadratic-clock-cusp-stratification}

使用至多 $N$ 种有理安装加均匀原生四面体旋转，可以精确保持 Haar 二阶矩，并把 $\Phi$ 的一致误差降至 $O(N^{-1}\log N)$。这里 $H$ 的去迹部分范数至多为一，且 $N\to\infty$。Poisson 首项系数的误差界再乘 $A_{\rm P}/2$。在每个小区域内匹配线性差值后，只有差值同时取正、负的区域会产生误差。各区域独立抽取求积公式可进一步降低误差。

为一致控制接近零的概率，将 Haar 标架中的 $b,c$ 在其平面内旋转 $45$ 度。差值 $D$ 与 $2v^{\mathsf T}Hu$ 同分布，其中 $u$ 在球面上均匀，$v$ 在其垂直圆上均匀。若 $H$ 的特征值 $\lambda_i$ 由小到大排列，去掉圆周因子与因子二后的幅值平方为
$$
\|Hu-(u^{\mathsf T}Hu)u\|^2
=\sum_{i<j}(\lambda_i-\lambda_j)^2 u_i^2u_j^2 .
$$
当 $L=\lambda_3-\lambda_1>0$ 时，至少有一个极端特征值与另两个各相差至少 $L/2$，其对应坐标的绝对值 $z$ 在 $[0,1]$ 上均匀。所以 $D$ 的条件幅值至少为 $Lz\sqrt{1-z^2}$，且 $|D|\le t$ 的条件概率至多为 $\min(1,t/(Lz\sqrt{1-z^2}))$。这里用到 $0\le s\le1$ 时 $2\arcsin(s)/\pi\le s$。积分时，在 $z\le1/2$ 用 $2t/(Lz)$，在 $z\ge1/2$ 用 $2t/(L\sqrt{1-z})$。当 $0<t\le L$ 时得到 $O((t/L)\log(eL/t))$。去迹部分的 Frobenius 范数为一时，$L\ge1/\sqrt3$，所以该界一致成立。

轴对称二次钟 $H=I+e_3e_3^{\mathsf T}$ 的小差值概率确实含有对数项。此时 $|D|=(1-z^2)|\cos(2\phi)|$，$z$ 在 $[0,1]$ 上均匀，且与经度 $\phi$ 独立。$a=1-z^2$ 的密度为 $1/(2\sqrt{1-a})$。$a\le2t$ 的贡献为 $O(t)$。在其余范围把 $2\arcsin(t/a)/\pi$ 展至线性项，余项 $O((t/a)^3)$ 的积分为 $O(t)$。线性项积分给出 $(t/\pi)\log(1/t)+O(t)$。

把单位四元数划分为 $O(k^3)$ 个直径 $O(1/k)$ 的区域。例如按绝对值最大的坐标及其符号选图，将其余三个坐标除以该绝对值，再对所得立方体划分网格。归一化在各图上是 Lipschitz 的，张量映射 $q\mapsto R_qMR_q^{\mathsf T}$ 也是 Lipschitz 的，所以每块的张量直径至多为 $h=O(1/k)$。在每个 Haar 质量为正的区域，以去迹张量的五个坐标和标量 $\|M_d\|_{\rm F}^2$ 应用 Carathéodory 定理。区域闭包中至多七个带正权节点就能复现这六项条件均值，再把其权重乘区域质量。差值同号的区域对 $\Phi$ 的贡献精确。其余区域在 $\|H_0\|_{\rm F}=1$ 时全部落在 $|D|\le h$，且每块的误差至多为 $h$ 乘其质量。由小差值概率界，总误差为 $O(h^2\log(e/h))$。齐次性把一致界推广到单位球。对角能量仍精确为 $4/5$。[有限标架中的矩匹配](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-exact-prefix-cubature)

为得到更小的误差，先在各区域内用有限测度逼近条件 Haar 律，并保留该区域原质量 $p_i$，使总体 $\Phi$ 和对角能量的误差各自不超过 $k^{-3}$。可以再细分区域，把每小块的质量移到张量距离 $O(k^{-3})$ 内的代表点，并选足够小的常数。对每个条件有限测度，固定其六项矩后，可行权重组成一个概率多面体。每个顶点至多有七项正权重，因为支撑更大就存在线性依赖，可以在保持归一和六项矩的同时双向移动。把原权重写成顶点的凸组合，在各区域独立按此组合抽取一个顶点。抽到的求积公式保持该有限测度的条件矩，期望仍为该测度。

固定单位 $H_0$ 后，随机误差只来自差值异号的区域。区域 $i$ 的贡献取值区间长度至多为 $p_i h$。各坐标图在立方体上的球面密度有界，所以 $p_i=O(k^{-3})$。这些区间长度的平方和满足
$$
h^2\max_i p_i\,\Pr_{\rm Haar}(|D|\le h)=O(k^{-6}\log k).
$$
在单位 Frobenius 球面上选一个 $k^{-3}$ 网。它有 $O(k^{15})$ 个点。由 Hoeffding 不等式，每点误差超过 $C k^{-3}\log k$ 的概率至多为 $2\exp(-cC^2\log k)$，其中 $c>0$ 为绝对常数。取足够大的 $C$，就存在一组求积公式使误差界在整个网上同时成立。目标与求积均值关于 $H_0$ 都是 $\sqrt2$-Lipschitz 的，故误差界可延伸到整个球面。此时对角能量与有限测度相同，与 $4/5$ 至多相差 $k^{-3}$。

用有理四元数射线逼近每个节点，使其张量移动至多 $k^{-3}/8$。旋转矩阵的各项是四元数坐标的齐次二次式除以模方，故为有理数。若共 $m$ 个节点，取整数分母 $Q\ge32mk^3$，将前 $m-1$ 个权重向下舍入到 $1/Q$ 的倍数，末项补足总质量。权重的绝对变化量之和至多 $2m/Q$。由于能量在 $[0,2]$ 内且关于张量是 $2\sqrt2$-Lipschitz 的，而单位球上单项 $\Phi$ 在 $[0,\sqrt2]$ 内且关于张量是 $1$-Lipschitz 的，两项误差各自至多再增加 $k^{-3}$。对四面体群取平均，再用上一构造中位于目标能量另一侧的有理安装把能量精确恢复到 $4/5$。新增权重为 $O(k^{-3})$。因此只需 $O(k^3)$ 种有理安装，误差为 $O(k^{-3}\log k)$。取 $k$ 与 $N^{1/3}$ 成比例且比例常数足够小，即得所述界。

#### 由同一个零点相位选取标架 {#ou-same-zero-frame-selector}

固定任意有限标架律，设其张量为 $M_j$，正权重为 $p_j$，并记 $d_j=\operatorname{tr}(HM_j)$。取全谱有符号 Poisson 律中的零点 $\Gamma$。存在一个与时滞无关的选取规则，使标架边际精确为 $(p_j)$，而期望损失为

$$
\mathbb E[1-\cos(\tau\Gamma d_J)]
=\frac{A_{\rm P}}2\Bigl(\sum_j p_j|d_j|\Bigr)\tau\log(1/\tau)+O(\tau).
$$

误差在去迹形式的单位 Frobenius 球内一致。规则只在固定的低高度段内使用私有随机化。在高段，把 $|\Gamma|\log2\bmod 2\pi$ 所落的半开圆弧作为标签，弧长比例为 $p_j$。选固定 $T_0\ge2$ 使高段总质量小于 $\min_j p_j$。若高段中标签 $j$ 的质量为 $q_j$，低段便以概率 $(p_j-q_j)/\Pr(|\Gamma|\le T_0)$ 抽取 $j$。这要求能读取相位所在圆弧，并允许拆分低高度原子的概率。固定低段引入的损失差为 $O(\tau^2)$。

在高度窗 $(X,X+h]$ 上，$X$ 充分大且 $0\le h\le X$。对 $1\le k\le\lfloor(\log_2 X)/2\rfloor$，在 $2^k$ 处相减两个尖锐截断 Landau 和，再用 RH 除以 $2^{k/2}$，第 $k$ 个相位和的主项为 $-h\log 2/(2\pi\,2^{k/2})$，误差为 $O(X^{1/4}\log^2 X)$。Erdős–Turán 区间差异界把窗内标签数与 $p_j$ 乘零点数之差控制在 $O(h+X^{1/4}\log^3 X)$，对弧端点一致。这里零点数除以谐波截断阶为 $O(h+\log X)$，而主项按 $1/k$ 加权可求和。将窗口按二倍高度累加，得到从固定低端起的累计差异 $O(X)$。[尖锐截断 Landau 和](appendix-c.md#尖截断的陆道和) · [累积零点计数](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error)

比较每个标签的选取损失与按 $p_j$ 独立选取的损失。用成对主权重 $2A_{\rm P}/\gamma^2$ 替换实际权重只产生 $O(\tau^2)$ 误差。在 $T_0$ 到 $1/\tau$ 之间，对 $g_j(x)=x^{-2}(1-\cos(\tau x d_j))$ 分部求和，结合 $|g'_j(x)|=O(\tau^2/x)$ 和累计差异 $O(x)$，得误差 $O(\tau)$。从 $1/\tau$ 到 $\tau^{-2}$ 按长度 $1/\tau$ 分窗，末窗可缩短。每窗各前缀的差异为 $O(1/\tau)$。若左端为 $n/\tau$，则 $g_j$ 的上界与总变差均为 $O(\tau^2/n^2)$，所以再分部求和并对 $n$ 求和仍为 $O(\tau)$。$\tau^{-2}$ 以上的全部 Poisson 质量为 $O(\tau^2\log(1/\tau))$。因此对任意固定有限标架律，同一零点选取得到独立准备的主系数，并精确保留该律的二阶标架矩。取上节的有理标架律时，主系数对 Haar 的一致误差仍为 $O(N^{-1}\log N)$。[独立短时滞展开](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

允许随机化时，两次已校准的有符号相位设置便足以保留独立准备的线性项。令 $\theta=\Gamma\log2$，选 $c_1,c_2$ 使 $|c_1|+|c_2|=1$ 且 $F=c_1\sin\theta+c_2\sin(2\theta)$ 在全谱 Poisson 律下均值为零。这只需要校准两个总体正弦均值。按概率 $|c_k|$ 选一个设置，读取条件均值为 $\sin(k\theta)$ 的符号，再按 $c_k$ 的符号翻转读数。给定结果 $\pm1$，从 $(p_j\pm a_j)$ 抽取，其中 $\sum_j a_j=0$、$|a_j|\le p_j$。这样得到精确边际 $p_j$，也无需判定高度区间。至少有两个标签时可取非零 $(a_j)$，而相位等分布保证非零 $F$ 在零点上非常数。

因 $F$ 为奇函数而余弦损失为偶函数，配对后读数的修正由正负权重差控制。每个正零点出现项的权重差为 $B/\gamma^3+O(\gamma^{-5})$，其中 $B$ 为常数，由有理 Poisson 核在无穷远展开得到。余项给出 $O(\tau^2)$。在 $2$ 和 $4$ 处取 Landau 和的虚部，得到正纵坐标的累积 $F$ 和为 $O(\log^2 X)$。对 $x^{-3}(1-\cos(\tau x d_j))$ 分部求和，其导数在 $1/\tau$ 以下为 $O(\tau^2/x^2)$，以上为 $O(\tau/x^3+x^{-4})$。两段合计与独立准备的损失差为 $O(\tau^2)$，在同一单位球内一致。这个选择器同时保留主系数和下一线性项。

## 扫描弧长，一个参考能读出多少分割信息？ {#ou-pure-axis-angle-scan-details}

[推导与计算](appendix-a-rational-arc-clock-classification.md#ou-pure-axis-angle-scan-details-derivation)

### 至多两点的无序分割需要几档弧长？ {#ou-two-atom-angle-scan-details}

[推导与计算](appendix-a-rational-arc-clock-classification.md#ou-two-atom-angle-scan-details-derivation)

### 两枚带标记的参考怎样读出分割朝向？ {#ou-signed-reference-angle-scan-details}

[推导与计算](appendix-a-rational-arc-clock-classification.md#ou-signed-reference-angle-scan-details-derivation)

### 要多精确才能区分两个分割律？ {#ou-pure-axis-scan-stability-details}

[推导与计算](appendix-a-rational-arc-clock-classification.md#ou-pure-axis-scan-stability-details-derivation)

## 有限斜率下哪些方向需要补测？ {#ou-forward-clock-bounded-slopes}

`MODEL / ARGUED` 沿用[正则截面上的直角路线](appendix-a-actual-body-transport.md#ou-conformal-right-join-clock)，把沿 $dx$ 积累的局部速率记为 $h(z,m)$。设 $h$ 关于位置 $z$ 与斜率 $m$ 为 $C^1$，仪器允许的斜率为 $[-M,M]$，$M\ge1$。直角两腿的斜率相乘为 $-1$，故一折和两折路线的每条腿都满足 $1/M\le |m|\le M$。支撑在 $|m|<1/M$ 的光滑速率扰动在这些比较中不可见。

对缺失的斜率 $q$，比较直达腿与斜率依次为 $1,-1,1$ 的两折路线。三腿的 $x$ 宽度依次为 $D(1+q)/4,D(1-q)/2,D(1+q)/4$，均为正，两路的端点位移都是 $(D,Dq)$。连续性使补测斜率的一组稠密集足以覆盖整个缺失区间。若漏掉一个开区间，支撑在其中的光滑扰动仍然不可见。

设每次受测的读数差绝对值至多为 $\varepsilon D$，其中 $D$ 是两条路线的共同横宽。将各对路线缩到起点 $z$，令 $\ell_p(q)$ 为斜率 $p,-1/p$ 的速率在平均斜率 $q$ 处的仿射插值。直角比较给出 $|\ell_p(q)-\ell_1(q)|\le\varepsilon$，适用于两对斜率都能到达的 $q$。当 $p\ge1$ 时，连续性把此界延伸到 $[-1/p,1]$。在该区间上两端的误差均至多为 $\varepsilon$。外推至 $p$，得到

$$
\left|h(z,p)-\ell_1(p)\right|
\le \varepsilon\left(1+\frac{2(p-1)}{1+1/p}\right)
\le (2M-1)\varepsilon .
$$

反转方位处理另一端的外推。补测方向的误差至多为 $\varepsilon$，所以整段 $[-M,M]$ 上的拟合误差至多为 $(2M-1)\varepsilon$。当 $\varepsilon=0$ 时，速率为 $A(z)+B(z)m$。交换斜率 $1,-1$ 的一折路线的腿序，并用同一条两折路线比较，可在任意小的菱形上检验零环流。因此 $B_x=A_\varphi$，矩形内沿路的增量为 $dF$。在有限斜率区间内，所有速率为正的充要条件是 $A>M|B|$。

误差对 $M$ 的线性增长可以达到同阶。取光滑偶函数 $g$，在 $|m|\ge1/M$ 时有 $g(m)=|m|$，在其余区间有 $0\le g(m)\le1/M$。例如用支撑在 $(-1/M,1/M)$ 内的光滑偶概率核与绝对值作卷积。设 $h(z,m)=2+\varepsilon g(m)$。对于任意合法斜率对 $p,-1/p$，平均斜率为 $q$ 时，插值得到的 $g$ 读数位于 $[|q|,|q|+1]$。超出 $|q|$ 的量在 $q=0$ 处最大，为 $2p/(1+p^2)\le1$。于是任意受测直角路线对的读数差都不超过 $\varepsilon D$。补测的 $g(q)$ 与 $1,-1$ 参考值 $1$ 之差也不超过 $1$。任一仿射拟合同时考虑 $-M,0,M$ 三点时，一致误差至少为 $\varepsilon(M-g(0))/2$。

### 有限次补测能把遗漏斜率上的残差读到多准？ {#ou-forward-clock-blind-slope-sampling}

假定直角比较精确，故在可见斜率上 $h(z,m)=\ell_1(m)$。固定 $z$，盲区宽度为 $W=2/M$，残差 $r(m)=h(z,m)-\ell_1(m)$ 的两个端点值已知为零。加入任何共同的端点势增量都会保持路线比较，绝对速率需由独立校准给出。设 $r$ 为 $C^2$ 且 $|r''|\le\Lambda$。每次补测给出一个斜率处的局部残差，误差绝对值至多为 $\varepsilon$。用 $N$ 个等距内点与两个精确端点作分段线性插值，误差至多为 $\varepsilon+\Lambda W^2/(8(N+1)^2)$。直接估计为零的误差至多为 $\Lambda W^2/8$。

沿全零读数选取的任意确定性方案，必留出长度至少 $W/(N+1)$ 的间隔。在该间隔内取一个长度为 $W/(N+1)$ 的子区间，把固定的光滑紧支撑函数缩放到其中，令二阶导数上界为 $\Lambda$，可得到高度与 $\Lambda W^2/(N+1)^2$ 同阶的正负两个扰动。它们给出相同的全零读数。若方案采用随机选择，将带随机符号的扰动均匀放进 $2(N+1)$ 个等长子区间之一。给定随机种子，在全零读数下至多访问 $N$ 个子区间，因此至少半数情况下两个符号仍给出同一输出。期望一致误差的下界保留同一量级。另取一个高度为 $\min\{\varepsilon,c\Lambda W^2\}$ 的光滑扰动，其中 $c>0$ 是固定常数。它可在所有斜率上由误差掩盖。合并两个下界，最优最坏一致误差与下式同阶，随机方案按最坏期望一致误差计。

$$
\min\left\{\Lambda W^2,\ \varepsilon+\frac{\Lambda W^2}{(N+1)^2}\right\}.
$$

## 一段直行与两段正交折行分别测到什么？ {#ou-forward-clock-direct-broken-local}

`MODEL / ARGUED` 在规则子午面取 $s=(x+\varphi)/2$、$t=(x-\varphi)/2$，两条正坐标轴互相正交，而且都向前。把局部钟写成连续的正齐次速率 $F(q,v)$，沿路线积分。记 $A=F(q,e_s)$、$B=F(q,e_t)$，并设两条轴的时率为 $C^1$。从同一点出发，比较沿 $v=ae_s+be_t$ 直行与先走 $s$ 腿再走 $t$ 腿的折行，两条路线的位移都是 $hv$，且 $a,b>0$。

当两条路线的差为 $o(h)$ 时，除以 $h$ 并令 $h$ 趋零，得到 $F(q,v)=aA(q)+bB(q)$。在每个点、每个正向方向上都满足这个条件，钟就沿整个正向锥积分一形式 $A\,ds+B\,dt$。此时直行减折行的二阶项是 $-ab h^2 K(q)/2$，其中 $K=\partial_s B-\partial_t A$。若差还是 $o(h^2)$，矩形上便有端点势 $T$，满足 $dT=A\,ds+B\,dt$。不同地点的局部时率可以不同，每条同端点路线的总读数都是 $T(q_{\rm end})-T(q_{\rm start})$。

平直时空的固有时可以区分直行与折行。令 $\tau=s+t$、$\xi=\nu(s-t)$，其中 $0<\nu<1$，令光速为 $1$。两条坐标腿都是未来向类时的，两种折行的固有时都是 $h\sqrt{1-\nu^2}(a+b)$。同端点的直行固有时为 $h\sqrt{(a+b)^2-\nu^2(a-b)^2}$，在 $a,b>0$ 时严格更长。

### 两种尺度能否分开方向误差与时钟曲率？ {#ou-forward-clock-direct-broken-two-scales}

`MODEL / ARGUED` 固定一个方向 $v=ae_s+be_t$，令 $G(q,v)=F(q,v)-aA(q)-bB(q)$。设 $A$、$B$ 与 $F(\,\cdot\,,v)$ 的空间一阶导数均有 Hölder 指数 $\alpha\in(0,1]$，半范数由 $L$ 控制。把共用端点改为 $q\pm hv/2$，记直行减同顺序折行的差为 $D_h$。直行以 $q$ 为中心，$s$ 腿中点相对 $q$ 偏移 $-hb e_t/2$，$t$ 腿中点偏移 $ha e_s/2$。把各段的泰勒展开沿路径积分，有
$$
D_h=hG(q,v)-\frac{ab}{2}h^2K(q)+O(Lh^{2+\alpha}).
$$

当每次比较的绝对误差至多为 $\eta$ 时，用两次报告 $\widetilde D_h$、$\widetilde D_{h/2}$ 构造
$$
\begin{aligned}
\widehat G&=\frac{4\widetilde D_{h/2}-\widetilde D_h}{h},\\
\widehat K&=\frac{4(2\widetilde D_{h/2}-\widetilde D_h)}{ab h^2}.
\end{aligned}
$$
两个误差分别为 $O(Lh^{1+\alpha}+\eta/h)$ 和 $O(Lh^\alpha+\eta/h^2)$，常数可依赖固定方向。下界所用模型将相同的半范数界施于所有归一化方向。只要规则坐标区容得下 $h=(\eta/L)^{1/(2+\alpha)}$ 的路线，误差可同时降到 $O(L^{1/(2+\alpha)}\eta^{(1+\alpha)/(2+\alpha)})$ 和 $O(L^{2/(2+\alpha)}\eta^{\alpha/(2+\alpha)})$。

两个误差量级都可以达到下界，即使允许随机、自适应地比较任意正向路线。取基准时率 $C(a+b)$，其中 $C$ 足够大，使扰动后的时率保持正值。在 $q$ 周围半径 $r$ 的圆盘加上正负两种扰动，振幅为 $cLr^{1+\alpha}$。检测 $G$ 时，扰动乘上一个关于方向的光滑因子，在两条轴上取零，在受测方向取一。检测 $K$ 时，扰动乘上轴线性因子 $a$，并令空间扰动函数在中心的 $t$ 导数为 $1/r$。因 $s+t$ 沿正向路线单调，路线在支撑区内的 $s+t$ 总增量至多为 $2\sqrt{2}r$。取 $r$ 为 $(\eta/L)^{1/(2+\alpha)}$ 的一小固定倍数，所有报告都能在误差允许范围内返回基准读数。两个扰动符号给出同一读数序列，却使被估计量相差上述量级。

洛伦兹度量反演、路线门构造与轴比变化的推导集中在[由子午路线恢复洛伦兹钟率](appendix-a-lorentz-clock-recovery.md)。

- [哪些同端点路线在一族度量下等时？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-path-equivalence)
- [有限带噪声的钟差能把速度分布恢复多准？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-velocity-stability)
- <a id="ou-forward-clock-lorentz-defect-inversion"></a> [三个方向的直折钟差能否恢复子午面的洛伦兹形式？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-defect-inversion)
- <a id="ou-forward-clock-lorentz-minimal-directions"></a> [更高维的固有时二次型需要多少个方向？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-minimal-directions)
- <a id="ou-forward-clock-lorentz-slab-inversion"></a> [有限段路线能把共同钟率与混合项分开多准？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-slab-inversion)
- <a id="ou-forward-clock-lorentz-two-comparisons"></a> [容许路线多次折行时，两次比较是否足够？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-two-comparisons)
- <a id="ou-forward-clock-lorentz-gated-switching"></a> [二值路线设计需要多少次切换？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-gated-switching)
- <a id="ou-forward-clock-lorentz-mixed-profile-count"></a> [多个混合率需要几次同端点比较？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-mixed-profile-count)
- <a id="ou-forward-clock-lorentz-higher-moments"></a> [更光滑的时率怎样减少路线折行？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-higher-moments)
- <a id="ou-forward-clock-lorentz-moment-switches"></a> [怎样从目标矩算出最少的切换位置？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-moment-switches)
- <a id="ou-forward-clock-lorentz-jacobi-gates"></a> [恒定占空比的切换点来自哪些正交多项式？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-jacobi-gates)
- <a id="ou-forward-clock-lorentz-gate-duty-conditioning"></a> [占空比逼近端点时，切换位置会放大多少误差？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-gate-duty-conditioning)
- <a id="ou-forward-clock-digital-moments"></a> [等长时隙能否精确匹配高阶矩？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-digital-moments)
- <a id="ou-forward-clock-minimum-half-duty-slots"></a> [五阶半占空比的等长时隙最少要几个？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-minimum-half-duty-slots)
- <a id="ou-forward-clock-lorentz-smooth-routes"></a> [光滑转向能否保持同端点的观测精度？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-smooth-routes)
- <a id="ou-forward-clock-lorentz-smooth-direction-moments"></a> [保留方向矩能否放宽转向时间？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-smooth-direction-moments)
- <a id="ou-forward-clock-lorentz-fixed-axis-ratio"></a> [两轴时率比固定但未知时，有限比较还能达到原精度吗？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-fixed-axis-ratio)
- <a id="ou-forward-clock-lorentz-variable-axis-ratio"></a> [轴比沿路线变化时，哪些精度可以保持？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-variable-axis-ratio)
- <a id="ou-forward-clock-lorentz-axis-curl-budget"></a> [两种轴向顺序能否直接测出时率旋度？](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-axis-curl-budget)

## 带误差的直角折行怎样测量局部环流？ {#ou-forward-clock-curl-noise}

`MODEL / ARGUED` 沿用[极小圆弧体正则截面的直角路线](appendix-a-actual-body-transport.md#ou-conformal-right-join-clock)。设前向钟按一形式 $\omega=A\,dx+B\,d\varphi$ 积分，$K=B_x-A_\varphi$ 在坐标距离下的 Lipschitz 常数至多为 $L>0$。每次试验返回同端点的一折路线减去两折路线的读数，绝对误差至多为 $\delta>0$。每次误差可在此界内任取。

要测内点 $z$，设 $s>0$，取起点 $p=z-(2s,s)$、位移 $a=(s,s)$ 和 $b=(s,-s)$。一路按 $(2a,b)$ 走，另一路按 $(a,b,a)$ 走。两路均前向，转折均为直角，并有共同终点。消去共有的首段后，两路的有向差围成以 $z$ 为中心的正方形，面积为 $2s^2$，外接圆半径为 $s$。两路都在中心半径 $\sqrt5s$ 的坐标圆盘内。将观测差除以有向面积。由格林公式，这给出 $K$ 在正方形上的平均值，测量误差至多为 $\delta/(2s^2)$。平均值与 $K(z)$ 相差至多 $Ls$。当上述圆盘在图内时，取 $s=(\delta/L)^{1/3}$，单次比较的误差至多为 $\tfrac32 L^{2/3}\delta^{1/3}$。

即使允许任意次数的自适应比较，误差的阶也无法改进。取单位圆盘内的光滑紧支撑函数 $\rho$，使 $\partial_2\rho(0)=1$，并设 $M=\|\rho\|_\infty$、$C=\|\nabla\partial_2\rho\|_\infty$。以 $z$ 为中心取两个正钟，令 $A_\pm(q)=2\pm \eta r\rho((q-z)/r)$、$B_\pm=0$，其中 $\eta>0$ 在此式中是振幅，$r=C\eta/L$。两钟的 $K(z)$ 分别为 $\mp\eta$，其 Lipschitz 常数均不超过 $L$。因为每条腿的 $x$ 均增加，每条路线在支撑内用掉的总横宽至多为 $2r$。因此相对于常钟 $2\,dx$，每条路线的读数变化至多为 $2\eta r^2M$，每次比较变化至多为 $4\eta r^2M$。取 $\eta=(\delta L^2/(4MC^2))^{1/3}$，并令 $\delta$ 足够小，使支撑留在图内且两钟均为正。此时两只钟都能返回常钟的零差，每次试验得到同样的数据，自适应选择也相同。任一确定性估计在两种模型中至少有一种绝对误差不小于 $\eta$。随机选择时，让两种模型使用同一随机种子，零差数据给出共同输出 $X$。由 $\mathbb E|X-\eta|+\mathbb E|X+\eta|\ge2\eta$，至少一种模型的期望绝对误差不小于 $\eta$。因此对固定 $L>0$ 和固定内点，小误差下的最优最坏误差与 $L^{2/3}\delta^{1/3}$ 同阶。

有向环流等于 $d\omega$ 对有向区域的积分。相对于实际诱导面积 $f(u)^2\,dx\wedge d\varphi$，密度是 $K/f(u)^2$。在固定测点换用这一密度时，误差界乘以 $1/f(u(z))^2$。

### 路线读数接近时，局部时率离端点势有多远？ {#ou-forward-clock-approximate-endpoint}

`MODEL / ARGUED`。在同一正则子午截面上取 $s=(x+\varphi)/2$、$t=(x-\varphi)/2$。沿 $s$ 或 $t$ 正向前进，$x=s+t$ 都增加，两种方向互相正交。取坐标矩形 $V$，假设路线可在其外一圈邻域内行走。令 $W$ 为严格位于 $V$ 内的较小矩形。钟的一形式为 $\omega=A\,ds+B\,dt$，令 $d\omega=K\,ds\wedge dt$，$K$ 的坐标 Lipschitz 常数至多为 $L$。若所有同端点的一次、两次直角折行的读数差至多为 $\delta$，则 $W$ 上存在端点势 $F$，使
$$
\|\omega-dF\|_{\infty,W}\le C\bigl(L^{1/3}\delta^{2/3}+\delta\bigr).
$$
常数依赖选定的矩形。固定 $L>0$ 时，前一项的小误差指数正好达到下界。这个估计容许端点势自身的局部导数变化。

取 $V$ 内任一轴对齐矩形，其正向边宽为 $a,b$。在左下角之前沿 $s$ 轴留一段短距离 $\eta$。从这个更早的起点，比较行程 $(a+\eta,b)$ 的一次折行与行程 $(\eta,b,a)$ 的两次折行，两者均先向 $s$ 正向。消去公共的第一小段，差值就是矩形边界积分。因此所有矩形的 $K$ 通量至多为 $\delta$。将 $K$ 从 $V$ 的左下角积分到 $(s,t)$，记所得矩形通量为 $U(s,t)$。有 $\|U\|_\infty\le\delta$ 且 $\partial_s\partial_t U=K$。

取半径 $h$ 的光滑偶对称单位质量核 $\rho_h$，其中 $h$ 小于 $W$ 到 $V$ 边界的距离。用该核平滑得到 $U_h,K_h$。把导数移到核上可知 $(\partial_t U_h)\,dt$ 的范数至多为 $C\delta/h$，其外微分为 $K_h\,ds\wedge dt$。再用平移的修正一形式
$$
R_h(z)=\int \rho_h(v)\int_0^1
  \bigl(K(z+\theta v)-K(z)\bigr)(v_s\,dt-v_t\,ds)\,d\theta\,dv .
$$
核的一阶矩为零，所以去掉其中的 $K(z)$ 不改变平均。对余下部分取外微分，出现 $\partial_\theta K(z+\theta v)$，故 $dR_h=(K_h-K)\,ds\wedge dt$。Lipschitz 界给出 $\|R_h\|_\infty\le CLh^2$。于是 $(\partial_t U_h)\,dt-R_h$ 的外微分等于 $d\omega$。从 $\omega$ 减去这一形式，所得闭一形式在 $W$ 上有势。取 $h$ 与 $(\delta/L)^{1/3}$ 同阶，并限制在矩形允许的固定半径内，即得上界。$L=0$ 时用固定半径，$\delta=0$ 时所有小矩形通量为零。

为达到下界，在 $W$ 的内部选一点 $z_0$。在常数钟 $2\,dx$ 上加 $cLr^2\phi((z-z_0)/r)\,dx$，其中 $\phi$ 光滑、支撑在单位圆盘内，且 $\partial_s\phi-\partial_t\phi$ 在内部一小正方形上有正下界。取小的固定 $c$，新曲率的 Lipschitz 常数至多为 $L$。任一前向路线在支撑内累计的 $x$ 位移至多为 $Cr$，所以任一比较的变化为 $O(Lr^3)$。该小正方形的缩放副本却有至少 $c' Lr^3$ 的通量。端点势在闭路上的积分为零，用通量除以周长可知新钟距任意端点势至少为 $c''Lr^2$。取 $r$ 与 $(\delta/L)^{1/3}$ 同阶便得到下界。若每次差值读数可带绝对误差 $\epsilon$，两种钟还可共享中点读数，因此自适应或随机选路线仍有同阶的最坏误差下界。

### 端点势距离是否恰好由单位长度闭路环流决定？ {#ou-forward-clock-loop-duality}

`ARGUED`。在固定坐标矩形 $W$ 上，令
$$
Q(\omega)=\inf_F\|\omega-dF\|_{\infty,W},
$$
其中范数使用同一个正定度量的对偶范数，$F$ 在 $W$ 的邻域内光滑。则
$$
Q(\omega)=\sup_{\gamma}
 \frac{\left|\oint_\gamma\omega\right|}{\operatorname{length}(\gamma)},
$$
上确界取所有非恒定分段光滑闭路。这个等式说明单位长度环流正好刻画局部时率离端点势的距离。

任意梯度沿闭路积分为零。对残差逐点使用对偶范数不等式并沿闭路积分，立即得到右侧不超过 $Q(\omega)$。反向不等式取内点 $z_0$，令 $F(z)$ 为从 $z_0$ 到 $z$ 的路径代价 $\int\omega+\lambda\,ds$ 的下确界，其中 $\lambda$ 是右侧上确界。闭路假设保证代价没有负循环。把 $x$ 到 $y$ 的短线段接到近似最优路径及其反向路径上，得到
$$
|F(y)-F(x)-\int_{[x,y]}\omega|\le\lambda\,\operatorname{length}([x,y]).
$$
因此 $F$ 是 Lipschitz 函数，几乎处处可微，短线段极限给出 $\|dF-\omega\|_*\le\lambda$。以内缩和卷积逼近，得到邻域内光滑势的同一上界，故等式成立。对实际度量只需使用同一度量的局部范数和长度，度量系数的连续性在逼近中带来可消失误差。

若 $\omega$ 为 $C^1$，闭路还可约化为简单多边形。分段曲线用内接多边形逼近，长度和积分同时收敛。一般位置下把交点处分解成有向简单环，原闭路的长度和环流分别是这些环的和。于是格林公式把右侧写为
$$
\sup_P\frac{\left|\int_P K\,ds\,dt\right|}
                 {\operatorname{perimeter}(\partial P)},
\qquad d\omega=K\,ds\wedge dt,
$$
上确界取 $W$ 内的简单多边形区域 $P$。所以读数完全相等时，所有闭路环流为零，路线读数只依赖端点，局部速率仍可沿不同方向取不同值，因为 $dF$ 对速度向量的作用随位置和方向变化。比如 $F_a(s,t)=s+a t$ 在从 $(0,0)$ 到 $(1,0)$ 的所有路线都读出 $1$，但 $dF_a=ds+a\,dt$ 随 $a$ 改变。

### 有限次路线比较能恢复多少局部时率？ {#ou-forward-clock-finite-endpoint}

`MODEL / ARGUED`。保留矩形 $V$ 与内矩形 $W$，设 $K$ 的 Lipschitz 常数至多为固定 $L>0$。每次比较带绝对误差至多 $\epsilon$，并以 $\inf_F\|\widehat\omega-\omega-dF\|_{\infty,W}$ 衡量恢复误差。用 $T$ 次确定性查询时，充分大的 $T$ 与充分小的 $\epsilon$ 下，最坏误差的最优量级为
$$
\Theta\!\left(L/T+L^{1/3}\epsilon^{2/3}\right).
$$
上界使用预先选定的矩形，下界允许自适应比较。

把 $V$ 剖分为边长与 $h$ 同阶的矩形网格。每个节点读取从 $V$ 左下角到该节点的矩形通量 $U$。左边与下边的读数是已知的零，故最多需要 $O(h^{-2})$ 次查询。设 $U^I$ 为精确节点值的双线性插值，$\widehat U^I$ 为带噪节点值的插值，两者差至多为 $\epsilon$。在每个网格单元内，$\partial_s\partial_t U^I$ 等于 $K$ 在该单元的平均值 $\overline K$。竖边上的切向导数 $\partial_t U^I$ 从两侧相同，故分布导数也没有额外的边界项。

在单元 $[a,a+w]\times[b,b+v]$ 上记 $f=K-\overline K$，令 $m(t)$ 为 $f(\cdot,t)$ 在横边方向的平均值。取单元一形式 $\xi=A_c\,ds+B_c\,dt$，其中
$$
 A_c(s,t)=-\int_b^t m(t')\,dt',\qquad
 B_c(s,t)=\int_a^s (f(u,t)-m(t))\,du .
$$
有 $d\xi=f\,ds\wedge dt$。$B_c$ 在两条竖边上为零，$A_c$ 在两条横边上为零，后者用到 $f$ 的单元均值为零。拼接后的 $\xi$ 因此没有边界环流项，且 $\|\xi\|_\infty\le CLh^2$。

用上文半径 $h$ 的对称核平滑，取估计 $\widehat\omega=(\partial_t\widehat U^I_h)\,dt$。其精确读数版本的外微分是 $\overline K_h\,ds\wedge dt$，平滑后的 $\xi_h$ 补上 $(K_h-\overline K_h)\,ds\wedge dt$。再扣除上文的 $R_h$，这两个形式之和的外微分就是 $d\omega$。因此误差在除去一个端点势后至多为 $C(Lh^2+\epsilon/h)$。取 $h$ 与 $\max(T^{-1/2},(\epsilon/L)^{1/3})$ 同阶，并留出常数以满足查询预算。

下界在 $W$ 的内部放置 $T+1$ 个相离圆盘，半径 $r$ 与 $T^{-1/2}$ 同阶。每个圆盘放一个上文的局部钟扰动，乘以待选的系数 $a_j$，其中 $|a_j|\le1$，并共同加在 $2\,dx$ 上。支撑相离使曲率的 Lipschitz 界保持为 $L$。用常数钟的精确读数运行确定性策略，这条记录至多给出 $T$ 个关于系数的线性条件。取最大坐标绝对值为一的非零核向量，则扰动钟具有相同的自适应记录。在单位系数的圆盘内，通量被对应正方形的周长除后至少为 $cLr^2$，给出 $L/T$ 级的端点势商距离。上文固定单圆盘的共同读数构造给出另一项下界，也适用于随机策略的期望均匀误差。

### 随机选择路线能降低有限预算的最坏误差吗？ {#ou-forward-clock-randomized-finite-endpoint}

`ARGUED`。以算法随机性下的期望均匀商距离计，允许自适应随机比较时，最优误差仍为 $\Theta(L/T+L^{1/3}\epsilon^{2/3})$。只需证明精确读数下的预算项。

取 $n=2(T+1)$ 个相离圆盘，半径 $r$ 与 $n^{-1/2}$ 同阶，沿用各盘内的扰动基 $g_j$。在盘中选定小正方形，记 $g_j$ 沿其边界的积分为 $b_j$，与 $Lr^3$ 同阶。将估计在该回路上的积分除以 $b_j$，再截断到 $[-1,1]$，得到系数估计 $\widehat a_j$。因为回路长为 $O(r)$、端点势的环流为零，钟的商距离至少为 $c Lr^2\|\widehat a-a\|_\infty$。

用 $a=\sigma Z$ 作辅助先验，其中 $Z$ 的坐标是独立标准高斯，$\sigma=c_0/\sqrt{\log(n+1)}$。先分析未截断先验，并把策略按任意固定方式延伸到不可行的读数。固定策略的随机种子。每次比较都是给定此前记录后已知的一条线性测量。逐次作高斯条件化，记录给出的剩余协方差为正交投影 $P$，秩至少为 $n-T$。若下一条测量在剩余子空间为零，协方差不变，否则在该子空间中再去掉一维。由剩余高斯的中心对称性，任意估计的条件期望误差至少为 $\sigma\mathbb E\|PZ'\|_\infty$，其中 $Z'$ 是独立标准高斯。

由 $\operatorname{tr}P\ge n/2$，至少 $n/3$ 个坐标有 $P_{jj}\ge1/4$。又因为 $\sum_i P_{ji}^2=P_{jj}\le1$，可逐个选取至少 $n/195$ 个这样的坐标，使不同坐标间有 $|P_{ij}|\le1/8$。所选高斯坐标的两两差方差至少为 $1/4$。Sudakov–Fernique 比较将其期望最大值下界化为同样多个方差 $1/8$ 的独立高斯的期望最大值，量级为 $\sqrt{\log(n+1)}$。当 $n$ 有界时，使用一个方差至少为 $1/2$ 的坐标。乘以 $\sigma$ 即得固定正下界，且与随机种子无关。

最后条件化到可行事件 $\|a\|_\infty\le1$。截断后的系数误差至多为 $1+\|a\|_\infty$。由并集界，高斯尾概率至多为 $2n\exp(-u^2/(2\sigma^2))$。积分得立方体以外对期望的贡献至多为 $(4+2\sigma^2)n\exp(-1/(2\sigma^2))$。小的固定 $c_0$ 使该贡献小于未条件化下界的一半，因此可行先验仍有固定正的平均系数误差。先验与种子独立，故某个固定可行的钟在策略随机性下达到 $Lr^2$ 级的期望下界。

### 一组路线读数能同时恢复时钟曲率和局部时率吗？ {#ou-forward-clock-holder-curvature-and-rate}

`MODEL / ARGUED`。保持同一截面和矩形，假设时钟一形式为 $C^2$，曲率 $K$ 的 $\alpha$-Hölder 半范数至多为 $L>0$，其中 $0<\alpha\le1$。用 $T$ 次比较，每次绝对误差至多为 $\epsilon$。固定 $L$、$T$ 充分大且 $\epsilon$ 充分小时，两种损失的最优量级分别为
$$
\begin{aligned}
\|\widehat K-K\|_{\infty,W}
&\colon \Theta\!\left(L T^{-\alpha/2}
                +L^{2/(2+\alpha)}\epsilon^{\alpha/(2+\alpha)}\right),\\
\inf_F\|\widehat\omega-\omega-dF\|_{\infty,W}
&\colon \Theta\!\left(L T^{-(1+\alpha)/2}
                +L^{1/(2+\alpha)}\epsilon^{(1+\alpha)/(2+\alpha)}\right).
\end{aligned}
$$
同一组固定矩形读数达到两项上界。两项下界都适用于自适应随机比较，损失取算法随机性下的期望。

沿用以 $V$ 左下角为公共顶点的网格读数，网格单元边长与 $h$ 同阶。在每个单元中，四角读数的混合差除以面积，给出 $K$ 的单元均值，误差至多 $C\epsilon/h^2$。均值与单元中任一点的 $K$ 值相差至多 $CLh^\alpha$。用半径 $h$ 的核平滑单元估计可得到连续估计，仍有 $O(Lh^\alpha+\epsilon/h^2)$ 的一致误差。

对一形式使用同一批读数构造 $(\partial_t\widehat U^I_h)\,dt$。单元均值被扣除后，剩下的曲率至多为 $CLh^\alpha$，因此逐单元原函数的范数至多为 $CLh^{1+\alpha}$。平移修正 $R_h$ 中的曲率变化至多为 $L|\theta v|^\alpha$，再乘以 $|v|$ 给出同阶的界。卷积后的读数误差经一次微分为 $O(\epsilon/h)$。所以扣除端点势后的误差至多为 $C(Lh^{1+\alpha}+\epsilon/h)$。两项估计都取 $h$ 与 $\max(T^{-1/2},(\epsilon/L)^{1/(2+\alpha)})$ 同阶。

下界使用半径 $r$ 的局部扰动 $cLr^{1+\alpha}\phi((z-z_j)/r)\,dx$，其中 $\phi$ 是固定光滑轮廓，中心的 $\partial_s\phi-\partial_t\phi$ 为正。曲率扰动为 $Lr^\alpha$ 级，Hölder 半范数至多为 $CcL$。在不同支撑各取一点时，将两个曲率值分别同另一个点处的零值比较，可知相离圆盘上的扰动以系数 $|a_j|\le1$ 叠加后，整体半范数仍至多为 $2CcL$。取小的固定 $c$ 即满足先验。单一扰动沿任一前向路线的积分至多为 $CLr^{2+\alpha}$。取 $r$ 为 $(\epsilon/L)^{1/(2+\alpha)}$ 的足够小的固定倍数，扰动钟与常数钟可共享中点读数，给出两个噪声下界。

为得到预算下界，取 $2(T+1)$ 个相离圆盘，$r$ 与 $T^{-1/2}$ 同阶，沿用[随机路线的系数下界](#ou-forward-clock-randomized-finite-endpoint)。在每个圆盘中心用曲率估计除以已知的扰动曲率，或用内部小正方形的回路读数除以已知通量，分别得到同一组系数的估计。系数误差的固定下界转化为 $Lr^\alpha$ 级的曲率误差和 $Lr^{1+\alpha}$ 级的一形式商误差。

## 子午截面的路线比较能检出哪些环流？ {#ou-forward-clock-global-winding}

`MODEL / ARGUED` 在有限斜率模型的极小圆弧体正则截面上，把方位角保留为模 $2\pi$ 的坐标。设 $\omega=A\,dx+B\,d\varphi$ 闭合，且允许 $|d\varphi/dx|\le M$，其中 $M\ge1$。角周期

$$
P=\int_0^{2\pi}B(x,\varphi)\,d\varphi
$$

与 $x$ 无关，因为 $B_x=A_\varphi$。在普适覆盖上积分可得势函数。把绕圈数增加一圈，相同物理端点的读数便相差 $P$。全截面上的单值端点钟存在当且仅当 $P=0$。[有限斜率模型](#ou-forward-clock-bounded-slopes)

设两端的主方位差为 $\theta\in[0,\pi]$，横宽为 $D$。凡带实际直角且腿宽均为正的路线，平均斜率严格落在 $(-M,M)$。两个最靠近零的不同方位提升可取 $\theta$、$\theta-2\pi$。要使两者都能到达，恰须

$$
D>(2\pi-\theta)/M.
$$

该阈值是不可达到的下确界，因为平均斜率的极值需要另一符号的腿宽为零。对非负的目标平均斜率选斜率对 $M,-1/M$，对负的选 $1/M,-M$，按平均斜率分配正横宽。将一条腿分成位于另一腿两侧的两段，便得到同样位移的两折路线。由此可用一折和两折各走其中一个提升，一次比较读出带符号的 $P$。若只要求某对端点可行，最小横宽的下确界在 $\theta=\pi$ 时取得，为 $\pi/M$。

### 一次绕行比较能确定整条圆柱带的端点势吗？ {#ou-forward-clock-noisy-global-winding}

`MODEL / ARGUED`。在正则子午圆柱上取闭带 $W=[a,b]\times(\mathbb R/2\pi\mathbb Z)$，并在两端留出进行局部路线比较的邻域。限定前向路线的角斜率绝对值至多为 $M\ge1$，且 $b-a>\pi/M$。若时钟曲率的 $\alpha$-Hölder 半范数至多为 $L>0$，每次比较误差至多为 $\epsilon$，则以整条带上扣除端点势的均匀距离计，$T$ 次比较的最优误差量级仍为
$$
\Theta\!\left(LT^{-(1+\alpha)/2}
       +L^{1/(2+\alpha)}\epsilon^{(1+\alpha)/(2+\alpha)}\right).
$$
这里固定 $L$，令 $T$ 充分大且 $\epsilon$ 充分小。上界仅用一次绕行差为一圈的比较，其余比较的两条路线在角坐标展开后也有相同端点。下界允许自适应随机比较，并取最坏期望损失。

在带的两端取相差 $\pi$ 的角端点。两个角坐标展开分别给出斜率均值 $\pi/(b-a)$ 与 $-\pi/(b-a)$，都严格落在 $(-M,M)$ 内。正向展开取斜率 $M,-1/M$，负向展开取 $1/M,-M$，用两个正宽度实现各自的斜率均值。在负向展开上，把第一腿拆为两段放在另一腿两侧，就得到两次直角折行。两条路线都在带内，绕行差恰是一圈，长度有统一上界。

用有限个角坐标图覆盖整条带，固定从属于这组图的光滑单位分解 $\chi_j$。将剩余的 $T-1$ 次比较分给各图的[局部矩形网格](#ou-forward-clock-holder-curvature-and-rate)。设 $\sigma$ 是与同一批报告相容的两个时钟一形式之差，$R$ 是所示误差量级。每个图内 $\sigma$ 的局部读数与零相差至多 $2\epsilon$。局部恢复界于是给出一形式 $\beta_j$，其外微分等于 $d\sigma$，范数为 $O(R)$，定义域覆盖 $\chi_j$ 在带内的支撑。令 $\beta=\sum_j\chi_j\beta_j$。其外微分为 $d\sigma+E\,dx\wedge d\varphi$，其中 $E$ 来自 $\sum_j d\chi_j\wedge\beta_j$，故 $\|E\|_\infty=O(R)$。从 $\beta$ 减去
$$
\left(\int_a^x E(u,\varphi)\,du\right)d\varphi
$$
便得到全带上的小一形式 $\beta_0$，满足 $d\beta_0=d\sigma$。闭一形式 $\sigma-\beta_0$ 的角周期 $P$ 与 $x$ 无关。一次绕行比较给出 $|P|\le2\epsilon+O(R)$，因为 $\beta_0$ 的贡献由两条固定长度路线控制。扣除 $(P/2\pi)d\varphi$ 后，展开条带上的势是周期的，因而下降为整条圆柱带上的势。这里 $\epsilon=O(R)$。选任一相容时钟即可得到上界。

局部扰动族可完全放在圆柱带内一个坐标图中。每次全带比较仍只给出一个系数线性读数，故先前的查询预算下界继续成立。一条前向路线即使绕行多次，在扰动支撑内累计的 $x$ 位移也至多为其投影宽度，故共同中点读数仍给出原噪声下界。

若每次比较的绕行差均为零，时钟 $A\,dx$ 与 $A\,dx+p\,d\varphi$ 给出完全相同的差值。取 $A>M|p|+1$ 保持前向时率为正。角圈上的环流差为 $2\pi p$，故允许任意 $p$ 时，全带上扣除端点势的最坏误差无界。若每条前向路线的径向跨度至多为 $\pi/M$，所有合法比较都属于这一情形。

### 所有子午大圆怎样遗漏角向曲率？ {#ou-forward-clock-hemisphere-kernel}

在四维旋转体的三维正则边界上，角向纤维为单位球面 $S^2$。每个固定大圆与子午坐标一起给出上述截面。[实际边界的诱导度规](appendix-a-arc-body-transport.md#ou-body-radial-clock-curvature)

令 $(X,Y,Z)$ 为球面的直角坐标，取

$$
\beta=Z(X\,dY-Y\,dX),\qquad \omega=A(x)\,dx+\kappa\beta .
$$

有 $\beta=Z(1-Z^2)\,d\varphi$ 和 $d\beta=(3Z^2-1)\,d\mathrm{area}$. 这个密度在对跖变换下为偶函数，且全积分为零。因此在任意半球上的积分也为零，每个大圆上的 $\beta$ 周期由斯托克斯公式为零。限制到任意子午大圆截面时，$\omega$ 都是恰当微分。沿 $Z=Z_0$ 的纬圈绕行一周，相对固定角位置的路线，读数差为 $2\pi\kappa Z_0(1-Z_0^2)$。在 $0<|Z_0|<1$ 且 $\kappa\ne0$ 时，这个差非零。用单位球面范数限制角速度 $|dn/dx|\le M$。取横宽至少 $2\pi\sqrt{1-Z_0^2}/M$，便能让纬圈路线满足角速率约束。因 $\|\beta\|=|Z|\sqrt{1-Z^2}\le1/2$，若 $A(x)>|\kappa|M/2$，每个允许方向上的局部钟速都为正。

更一般地，对与 $x$ 无关的光滑角向一形式 $\beta$，令 $d\beta=k\,d\mathrm{area}$。全部大圆周期测得的是 $k$ 的半球积分。按球谐次数 $\ell$，这个变换的乘子是 $2\pi\int_0^1 P_\ell(t)\,dt$，来自绕极轴平均后保留的带谐分量。常数乘子为 $2\pi$。对 $\ell\ge1$，积分勒让德方程给出乘子 $2\pi P_\ell'(0)/[\ell(\ell+1)]$。正偶次数的导数为零。奇次数的 $P_\ell(0)=0$，若导数亦为零，常微分方程的唯一性会迫使整个多项式为零。因此大圆周期准确丢失正偶次数的角曲率分量。这个例子取的是二次分量。

改用固定帽高 $t\in(0,1)$ 的小圆，对每个有向轴 $v$，沿球冠 $n\cdot v\ge t$ 的正向边界作前向绕行，减去固定角位置的前向读数。由斯托克斯公式，所得差是 $k$ 在球冠上的积分。此时常数乘子为 $2\pi(1-t)$，其余乘子为 $2\pi(1-t^2)P_\ell'(t)/[\ell(\ell+1)]$。所有次数的导数零点合起来至多可数。在其余任何帽高，以所有轴向的比较就能唯一恢复 $k$。小圆周长为 $2\pi\sqrt{1-t^2}$，所以给定任意正横宽，只需从充分接近 $1$ 的帽高中选择一个允许值，即可满足角速率上限。

### 多大的角速度上限允许用正交路线测量球面环流？ {#ou-forward-clock-angular-right-join}

`MODEL / ARGUED` 在整个正则带 $I\times S^2$ 上用度量 $f(u(x))^2(dx^2+g_{S^2})$，并限制角速度 $|dn/dx|\le M$。每条测试腿的 $x$ 递增，角向投影以恒定角速度沿大圆行进。设时钟有光滑的局部速率，拐点无额外读数。若每个经向大圆截面上的正交比较及低斜率补测都相等，截面判据给出 $h(x,n,me)=A(x,n)+mB_e(x,n)$，其中 $e$ 是角向单位切向。对零角速度求导得到 $B_e=\alpha_x(e)$，所以各截面的斜率系数来自同一个角向一形式 $\alpha_x$。截面上的零环流给出 $\partial_x\alpha_x=d_{S^2}A$。取固定 $x_*$，令 $F(x,n)=\int_{x_*}^x A(t,n)\,dt$，便有时钟增量 $dF+\beta$，其中 $\beta=\alpha_{x_*}$。同端点比较只留下角向积分。

若 $M>1$，在任意球面点 $P$ 取任意小的等腰球面三角形 $PQR$。顶角固定在 $\pi$ 以下并足够接近 $\pi$，两腰缩短后，底角 $\theta$ 满足 $\cos\theta>M^{-2}$。让 $P\to Q\to R\to P$ 的三条腿都以角速度 $s=(\cos\theta)^{-1/2}$ 行进。在 $Q,R$ 处，两条前进切向的实际内积为 $f^2(1-s^2\cos\theta)=0$。用相同的 $x$ 跨度，沿一条大圆以单位角速度往返，得到同端点、一次正交的路线。往返的角向积分抵消。两次正交路线减去一次正交路线的读数等于 $\int_{\triangle PQR}d\beta$。除以带符号的面积并缩小三角形，就得到 $P$ 处的环流密度。若所有这些比较都相等，则 $d\beta=0$。球面上的闭一形式有全局势，因此整个正则带上的读数只依赖端点。反过来，端点势给出所有比较的相等。

在 $M=1$ 时，直角条件 $1+\langle v_-,v_+\rangle=0$ 迫使相邻的角向速度为反向单位向量。一条路线沿同一大圆交替前进、后退。记共同横宽为 $D$。在大圆上选定正向，把角坐标提升到实轴。各腿宽度均为正，又有两种行进方向，故净角位移 $\Delta$ 满足 $|\Delta|<D$。若 $D\le\pi$，角向两端不能互为对跖点。不同的两端决定唯一大圆，在该大圆上只有一个位于 $(-\pi,\pi)$ 的净位移能连接它们。两端重合时，每条路线的净位移都是零。将 $\beta$ 限制到各自的大圆并拉回实轴后便有原函数，往返经过的弧段积分相消。因此一次与两次正交的同端点读数之差恒为零，即使 $d\beta\ne0$。任意短程比较能恢复角向曲率的严格阈值是 $M>1$。[球面三角形推导和有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348816989)

若 $[x_0,x_0+D]\subset I$ 且 $D>\pi$，并允许单腿超过半圈，就可比较从 $(x_0,P)$ 到 $(x_0+D,-P)$ 的不同路线。为每条路线独立选取从 $P$ 到 $-P$ 的有向半大圆，沿所在大圆以单位角速度往返。一次、两次正交路线的有向腿长依次取为

$$
\left(\frac{D+\pi}{2},-\frac{D-\pi}{2}\right),\qquad
\left(\frac{D+\pi}{4},-\frac{D-\pi}{2},\frac{D+\pi}{4}\right).
$$

两组的绝对值之和都是 $D$，有向和都是 $\pi$。每次换向都给出实际直角，往返相消后各自的角向读数恰为所选半圆上的 $\beta$ 积分。若所有比较都相等，则对每个 $P$，这个积分与出发方向无关。比较相反的出发方向，两积分之差就是完整大圆的周期，故每个周期均为零。令 $d\beta=k\,d\mathrm{area}$。由半球乘子判据，$k$ 是对跖偶函数。[大圆周期与半球乘子](#ou-forward-clock-hemisphere-kernel)

固定 $P$，绕其旋转一条单位速半圆 $\gamma(t)$ 的出发方向。距 $P$ 为 $t$ 处，每转动单位弧度扫过的横向弧长为 $\sin t$。两半圆的积分之差是它们所夹球面月形上的曲率积分，故对转角求导给出 $\int_0^\pi k(\gamma(t))\sin t\,dt=0$。把 $\gamma$ 延伸为完整大圆，将出发点移到 $\gamma(a)$，得到 $G(a)=\int_0^\pi k(\gamma(a+t))\sin t\,dt=0$。两次分部积分，并用对跖偶性，得到

$$
0=G''(a)+G(a)=k(\gamma(a))+k(\gamma(a+\pi))=2k(\gamma(a)).
$$

所以 $d\beta=0$，此时 $\beta$ 在 $S^2$ 上有全局势，所有同端点读数都相等。将这个判据用于两个角向一形式之差，可知只要有一个可用的横宽 $D>\pi$，该横宽上的全体对跖比较就唯一确定角向曲率。

例如取 $P=(1,0,0)$ 和上文的 $\beta=Z(X\,dY-Y\,dX)$。赤道半圆上的积分为零，斜半圆 $\gamma(t)=(\cos t,\sin t/\sqrt2,\sin t/\sqrt2)$ 上有 $\gamma^*\beta=\tfrac12\sin t\,dt$，从 $0$ 到 $\pi$ 的积分为 $1$。取 $D=2\pi$，让一次正交路线沿赤道、两次正交路线沿斜大圆，后者减去前者的读数恰为 $1$。[短程阈值与对跖比较的证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349008077)

### 角速度接近一时，短程环流读数有多敏感？ {#ou-forward-clock-angular-join-noise}

`ARGUED` 回到恒角速度的大圆腿模型。设 $1<M\le2$，令 $\theta_M=\arccos(M^{-2})$、$\alpha=\theta_M/4$。以待测点 $P$ 为北极，取等腰球面三角形的两个底点为 $(\sin r\sin\alpha,\pm\sin r\cos\alpha,\cos r)$，其中 $0<r\le\pi/6$。两底角 $\theta$ 满足 $\tan\theta=\tan\alpha/\cos r$。由 $\cos r>1/2$ 和 $\tan(2\alpha)\ge2\tan\alpha$，得 $\theta<2\alpha<\theta_M$，所以角速 $s=(\cos\theta)^{-1/2}$ 在两个底角给出直角并满足上限。三角路线的横跨度与 $r$ 同阶。沿一条大圆以单位角速往返相同跨度，仍给出一次正交的零环流对照。

从球心投影到北极的切平面，大圆边投影为直线，两腰的投影长度均为 $\tan r$，夹角为 $\pi-2\alpha$。平面面积因而是 $(\tan r)^2\sin(2\alpha)/2$。球面面积相对于平面的密度为 $(1+|z|^2)^{-3/2}$，在这个投影三角形上一致有界且远离零。由于 $\theta_M$ 与 $\sqrt{M-1}$ 同阶，球面三角形面积与 $r^2\sqrt{M-1}$ 同阶，上下界常数独立于 $M$ 和 $r$。

若待测密度 $k=d\beta/d\mathrm{area}$ 的球面 Lipschitz 常数至多为 $L>0$，且读数差的绝对误差至多为 $\delta>0$，以读数差除以有向面积估计 $k(P)$。整个三角形留在 $P$ 的角半径 $r$ 内，所以误差至多为
$$
Lr+\frac{C\delta}{r^2\sqrt{M-1}}.
$$
只要平衡尺度 $r\asymp(\delta/[L\sqrt{M-1}])^{1/3}$ 对正则带足够小，这一次比较就给出量级为 $L^{2/3}(\delta/\sqrt{M-1})^{1/3}$ 的误差上界。[三角形面积与测量误差的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350118952)

### 固定三角形的一次读数能达到什么精度？ {#ou-forward-clock-angular-join-noise-lower}

`ARGUED` 在上面的等腰三角形族中固定半径 $r$，记球面面积为 $A_r$。投影三角形的顶点为 $0,U,V$，其中 $|U|=|V|=\tan r$、$U\cdot V=-(\tan r)^2\cos(2\alpha)$。用三角形重心坐标积分，得到欧氏匀面积下的 $|z|^2$ 平均为 $(\tan r)^2(1/3-\cos(2\alpha)/6)$。球面面积密度的上下界给出球面平均 $a_r\asymp r^2$，常数与 $M$ 无关。

将 $a_r-|z|^2$ 乘以一个在该三角形上为一的光滑截断，截断支撑在距 $P$ 为 $2r$ 的球冠内，梯度大小至多为常数倍 $1/r$。再乘以足够小的常数倍 $L/r$，并用远处固定的光滑凸起把全局球面平均调为零。局部项大小为 $O(Lr)$，支撑面积为 $O(r^2)$，远处校正量因而为 $O(Lr^3)$。所得光滑密度 $k$ 可取 Lipschitz 常数至多为 $L$，在 $P$ 处大小同阶于 $Lr$，而三角形积分为零。零球面均值保证二形式 $k\,d\mathrm{area}$ 是某个角向一形式的外微分。两种符号给出相同的精确读数，因此任何估计器的最坏点值误差至少为常数倍 $Lr$。

另取在 $P$ 和三角形上为一、在远处补偿到零均值的固定光滑密度。乘以足够小的常数倍 $\min(L,\delta/A_r)$ 后，其两种符号在允许误差内均可返回零读数，从而给出同阶的噪声下界。结合 $A_r\asymp r^2\sqrt{M-1}$，当平衡半径可用时，在该三角形族内优化一次读数的最坏点值误差，恰为 $L^{2/3}(\delta/\sqrt{M-1})^{1/3}$ 的量级。[固定三角形的单次读数下界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350699073)

### 如何恢复三维带上的全部时钟曲率？ {#ou-forward-clock-full-band-curvature}

`MODEL / ARGUED`。在正则三维带 $I\times S^2$ 上保留固定角速率上限 $M>1$，允许时钟一形式 $\omega$ 随径向和角位置变化。取有邻域余量的紧子带 $W$。用乘积度量 $dx^2+g_{S^2}$ 测量 $K=d\omega$，并假设其 $\alpha$-Hölder 半范数至多为 $L>0$，其中比较邻近点的二形式时沿最短乘积测地线作平行移动，$0<\alpha\le1$。每次正交路线比较的绝对误差至多为 $\epsilon$。$T$ 充分大且 $\epsilon$ 充分小时，全部三个曲率分量的最优均匀误差为
$$
\Theta\!\left(LT^{-\alpha/3}
 +L^{2/(2+\alpha)}\epsilon^{\alpha/(2+\alpha)}\right).
$$
常数可依赖固定的 $M,L$ 与子带几何。下界允许自适应随机比较，并取最坏期望损失。

在目标点 $z_0=(x_0,n_0)$ 取乘积正规坐标。下列闭路都由同端点的一次、两次正交路线相减得到，距 $z_0$ 至多 $Cr$，长度也至多 $Cr$。将闭路沿正规坐标径向缩到 $z_0$，扫过的面积为 $O(r^2)$。由 Stokes 公式，路线读数差是 $K$ 在该曲面上的积分。把 $K$ 换成从 $z_0$ 沿径向平行移动得到的二形式 $K_*$，积分误差至多为 $CLr^{2+\alpha}$。

沿 $n_0$ 处两条相互正交的球面切向分别取子午大圆。每个子午截面内用斜率 $+1,-1$ 的矩形比较测量一个径向与角向混合的分量。大圆的有向单位切向沿圆平行，故 $K_*$ 的通量恰是该分量乘以已知的有向面积，面积为 $r^2$ 级。

纯角分量用同一等腰球面三角形的两次比较。第一条三角路线从 $n_0$ 出发，按上述等速构造作两次直角折行，返回相同角点。用一条在同径向跨度内沿大圆等速折返的路线作参考。将两条路线同时绕 $n_0$ 转半圈，再比较一次。半周旋转固定径向并反转 $n_0$ 的两个球面切向，因此 $K_*$ 的两个混合分量都变号，纯角面积形式保持。两个有向读数的均值消去混合项。参考路线的角向投影往返抵消，其余纯角通量等于球面三角形面积乘以目标纯角分量。固定 $M>1$ 时该面积与 $r^2$ 同阶。总共四次比较给出三个分量，各自误差为 $O(Lr^\alpha+\epsilon/r^2)$。

用 $O(h^{-3})$ 个固定点覆盖 $W$，各点取 $r$ 与 $h$ 同阶，再把最近网格点的估计平行移动到目标点。新增误差为 $O(Lh^\alpha)$。取 $h$ 与 $\max(T^{-1/3},(\epsilon/L)^{1/(2+\alpha)})$ 同阶，并选取固定系数以满足预算。

预算下界在一个固定小坐标图内放置 $2(T+1)$ 个相离小球，半径 $r$ 与 $T^{-1/3}$ 同阶。在每个球内加幅度为 $cLr^{1+\alpha}$ 的光滑一形式扰动，中心曲率为 $Lr^\alpha$ 级。从中心的曲率估计可读出该球的扰动系数。任意 $T$ 次路线比较都只是对这些系数的线性测量，故[系数下界](#ou-forward-clock-randomized-finite-endpoint)适用。单球扰动在任一前向路线上的积分至多为 $CLr^{2+\alpha}$，因为路线在支撑内累计的 $x$ 位移受支撑宽度限制，角速率也有上限。取 $r$ 为 $(\epsilon/L)^{1/(2+\alpha)}$ 的小常数倍便可共享中点读数，得到噪声下界。用角向坐标一形式乘以有横向导数的扰动轮廓，同一构造也给出仅恢复纯角分量时的两项下界。

### 在一个点上，最少需要几次曲率比较？ {#ou-forward-clock-minimal-curvature-queries}

`ARGUED`。固定目标点和 $M>1$。给定上文的 Hölder 先验，三次比较就能以 $\Theta(L^{2/(2+\alpha)}\epsilon^{\alpha/(2+\alpha)})$ 的最坏误差恢复目标点的全部曲率分量。零误差时，缩小比较尺度可达到任意预先指定的精度。两次比较即使读数完全精确，最坏误差仍至少为 $cL$，包括自适应随机选择下的最坏期望误差。

先用两次子午矩形比较估计混合分量 $m_1,m_2$。只取一次三角路线比较，记纯角面积为 $A_3$。对两个混合单位基二形式分别作上文的径向平行移动，沿这次比较的锥面求积分，得到只依赖路线几何的系数 $B_1,B_2$。该读数等于 $B_1m_1+B_2m_2+A_3 k$，附有 $O(Lr^{2+\alpha}+\epsilon)$ 的误差，其中 $k$ 为目标纯角曲率。扣除两项混合估计后除以 $A_3$。因 $|B_i|\le Cr^2$、$|A_3|\ge c_Mr^2$，三个分量仍有 $O(Lr^\alpha+\epsilon/r^2)$ 的误差。按上文选取 $r$ 即可匹配单球扰动给出的噪声下界。

两次比较的下界使用一个固定小球。以目标为坐标原点，将 $(x-x_0)\,du$、$(x-x_0)\,dv$ 与 $u\,dv$ 乘以在目标附近为一的光滑截断。三者在目标点的外微分给出三个独立分量。把它们以系数 $a\in[-1,1]^3$ 合成，用小比例 $c_0L$ 缩放，再加共同的正前向时钟。目标曲率为 $c_0 L a$，每个精确读数都是系数的一个仿射线性测量。

对随机策略取单位三维球上的均匀先验，并固定随机种子。把适应性测量行逐次正交化，若独立测量不足两次，可补足两次。第一次读数把先验限制在一个圆盘上。圆盘的旋转对称性使适应性选出的第二条单位方向具有与固定方向相同的投影分布。两次读数给定后，剩余分量在半长 $R=\sqrt{1-y_1^2-y_2^2}$ 的线段上均匀分布，任意估计的条件期望误差至少为 $R/2$。对读数平均恰为 $3/8$，即单位三维球一个坐标绝对值的均值。再对种子平均，可知某个固定可行时钟的期望目标误差至少为 $3c_0L/8$。

### 只读临界线相位时，怎样逐轮恢复曲率？ {#ou-forward-clock-wrapped-phase-curvature}

`MODEL / ARGUED`。固定一个目标点，设三个曲率分量组成向量 $k$，已知它离初始估计的距离至多为 $E_0$。每次选择一个正零点纵坐标 $\gamma$，引入的临界线定理 [@thm-ou-ch03-imported-rh] 给出相应零点 $1/2+i\gamma$。模型假定，对所选正交路线的差值 $D$，仪器可读取相位 $\gamma D\bmod 2\pi$，圆周误差至多为 $\delta$。对充分小的 $\delta>0$，若可用纵坐标无上限，每三次比较可将误差半径从 $E$ 缩为 $C\delta E$。若只允许 $\gamma\le\Gamma$，最终可达到且无法越过的误差量级为
$$
F_\Gamma=L^{2/(2+\alpha)}(\delta/\Gamma)^{\alpha/(2+\alpha)} .
$$

在尺度 $r$ 取[三次局部比较](#ou-forward-clock-minimal-curvature-queries)。精确实数差值向量为 $Ak+e$，其中几何矩阵 $A$ 的各行范数至多为 $Cr^2$、$\|A^{-1}\|\le Cr^{-2}$，且 $\|e\|\le CLr^{2+\alpha}$。当前估计为 $\widehat k$ 时，取 $r=c_1(\delta E/L)^{1/\alpha}$，使 $Lr^\alpha$ 至多为 $\delta E$ 的一个小固定倍数。设 $Q=c_2/(Er^2)$，其中 $c_1,c_2$ 是小的固定常数。Riemann–von Mangoldt 零点计数公式给出
$$
N(2Q)-N(Q)=\frac{Q\log Q}{2\pi}+O(Q),
$$
因此 $Q$ 足够大时，区间 $(Q,2Q]$ 内至少有一个纵坐标。取这样的 $\gamma$。从每个相位报告中减去 $\gamma A_i\widehat k$，未取模的真实残差便落在 $[-1,1]$。加上允许的圆周误差后，仍可用主值唯一展开。还原出的实数读数误差至多为 $\delta/\gamma$。求逆后得到 $O(Lr^\alpha+\delta/(\gamma r^2))=O(\delta E)$ 的曲率误差。

若 $2Q>\Gamma$，当前半径已小于某个固定常数乘以 $F_\Gamma/\delta$。这时取 $r_*=c_3(\delta/(\Gamma L))^{1/(2+\alpha)}$ 和 $\gamma\in[\Gamma/2,\Gamma]$。假设 $\Gamma/2$ 已进入上述零点计数范围，并且所用小尺度均在坐标邻域内。充分小的 $c_3$ 使 $\Gamma r_*^2 E$ 小于固定常数，故仍可展开残差。该次求逆的误差是 $O(F_\Gamma)$。因此 $T$ 次比较可将误差压到 $E_0(C\delta)^{\lfloor T/3\rfloor}$ 与 $F_\Gamma$ 中较大者的常数倍。

下界取允许一个半径与 $E_0$ 同阶的三维曲率球的中心先验。敌对报告可把每个相位舍入为圆周上 $N=\lceil\pi/\delta\rceil$ 个等距点之一。固定策略的随机种子后，$T$ 次查询至多有 $N^T$ 种记录。若要在半径 $s$ 内估计均匀先验中的曲率，成功体积比例至多为 $N^T(s/(cE_0))^3$。选 $s$ 与 $E_0N^{-T/3}$ 同阶且令该比例至多为 $1/2$。再对种子平均，得到 $E_0(c'\delta)^{T/3}$ 级的最坏期望误差下界。对纵坐标上限的下界，取半径与 $(\delta/(\Gamma L))^{1/(2+\alpha)}$ 同阶的单球扰动。任一路线的实数比较变化至多为 $CLr^{2+\alpha}$。乘以任一可用 $\gamma$ 后，取小尺度系数便有共同的圆周中点报告，曲率相差仍达 $F_\Gamma$ 的量级。

### 有纵坐标上限时，二元读数需要采样多少次？ {#ou-forward-clock-binary-phase-curvature}

`MODEL / ARGUED`。每次采样选择路线差值 $D$、正纵坐标 $0<\gamma\le\Gamma$ 和参考相位 $\phi$。给定设置，二元读数以概率 $1/2+\kappa\sin(\gamma D-\phi)$ 取一，重复采样相互独立。已知反差参数 $0<\kappa\le\kappa_{\max}<1/2$，并保留曲率的初始半径 $E_0$。设目标误差为 $\eta$，失败概率至多为 $0<\rho\le1/4$。在 $\Gamma E_0(\eta/L)^{2/\alpha}\le c_0$ 且 $\eta$ 足够小时，最优固定采样次数为
$$
\Theta\!\left(\kappa^{-2}\Gamma^{-2}
       L^{4/\alpha}\eta^{-2-4/\alpha}\log(1/\rho)\right).
$$
这里 $c_0$ 是小的固定常数，$\Gamma/2$ 处在前述正纵坐标的计数范围内。固定 $\Gamma$ 时，随着 $\eta$ 减小，这一条件总会成立。下界取容许目标附近光滑扰动的中心先验，并允许自适应选路线、纵坐标与参考相位。

上界取 $r$ 为 $(\eta/L)^{1/\alpha}$ 的小固定倍数，沿用三个局部比较设置和几何矩阵 $A$。取 $\gamma\in[\Gamma/2,\Gamma]$，令第 $i$ 个设置的参考相位为 $\gamma A_i k_0$，其中 $k_0$ 是初始估计。由尺度条件，实数残相位在 $[-1,1]$ 内。每个设置采样 $n$ 次，从平均值减去 $1/2$，除以 $\kappa$，再截断至 $[-\sin 1,\sin 1]$ 并取反正弦。集中不等式给出三个残相位的同时误差 $O(\kappa^{-1}\sqrt{\log(6/\rho)/n})$，概率至少为 $1-\rho$。再除以 $\gamma$ 并乘以 $A^{-1}$，得到采样误差 $O((\kappa\Gamma r^2)^{-1}\sqrt{\log(6/\rho)/n})$。比较的几何余项为 $O(Lr^\alpha)$。令两项各不超过 $\eta/2$，即可得到总预算。

下界在半径与 $(\eta/L)^{1/\alpha}$ 同阶的球内放置光滑扰动，使两种钟的目标曲率相差超过 $2\eta$。任一实数比较至多改变 $CLr^{2+\alpha}$，所以任一允许设置的两个成功概率至多相差 $C\kappa\Gamma Lr^{2+\alpha}$。因成功概率一致远离零和一，单次相对熵至多为这一量的平方乘固定常数。对同一已观察记录，自适应策略在两种钟下选择同一个设置。相对熵链式法则据此把 $N$ 次记录的相对熵界在 $CN\kappa^2\Gamma^2L^2r^{4+2\alpha}$ 内。能在两种钟上达到目标精度的算法会给出两侧错误都至多为 $\rho$ 的检验。数据处理不等式使相对熵至少为 $(1-2\rho)\log((1-\rho)/\rho)$，从而得到匹配的采样下界。

### 怎样在较高纵坐标上限下使用二元读数？ {#ou-forward-clock-binary-phase-all-caps}

`ARGUED`。在同一二元相位模型中，固定足够大的 $\Gamma_0$。对任意 $\Gamma\ge\Gamma_0$ 和充分小的目标误差 $\eta$，最优固定采样次数为
$$
\Theta\!\left(\kappa^{-2}\left[
\log(1+E_0/\eta)
+\max\!\left\{1,\frac{L^{4/\alpha}}{\Gamma^2\eta^{2+4/\alpha}}\right\}
\log(1/\rho)\right]\right).
$$
上界用一批随机设置定位每个实数差值，再用一批重设参考相位的读数精化。下界允许任意自适应设置。

固定三个比较的尺度 $r\asymp(\eta/L)^{1/\alpha}$，其中固定系数足够小，使逆矩阵造成的几何偏差不超过 $\eta/2$。每个实数差值 $D$ 在以其初始预测为中心、半径 $S=Cr^2E_0$ 的区间内。所需实数精度为 $d_*=c r^2\eta$。设 $G=\min(\Gamma,1/d_*)$。Riemann–von Mangoldt 计数式的 $O(\log u)$ 余项意味着，取足够大的固定 $H$，所有足够高的 $[u,u+H]$ 都有正纵坐标。确实，计数主项的增量为 $H\log u/(2\pi)+O_H(1)$，其系数可超过两个端点余项的总系数。

从 $[G/2,3G/4]$ 均匀取 $u$，并选 $[u,u+H]$ 内的一个纵坐标 $\gamma$，使 $\gamma\le G$。对区间内任意两个实数差值之差 $d$，有
$$
\mathbb E_\gamma |e^{i\gamma d}-1|^2\ge c\min\{(Gd)^2,1\}.
$$
当 $|Gd|\le1$，由 $\gamma\in[G/2,G]$ 直接得到。否则，连续均匀 $u$ 的特征函数模为 $|\sin(Gd/8)/(Gd/8)|$，有统一的严格小于一的上界。换成纵坐标后，$L^2$ 范数变化至多 $H|d|\le2HS$，在小尺度下足够小。

同时均匀抽取参考相位。两个候选差值的平均平方概率差为 $\kappa^2\mathbb E_\gamma[1-\cos(\gamma d)]$。在步长为 $a_0/G$ 的有限网格上最小化二元读数的经验平方误差。对距离真值超过 $c_b/G$ 的任何候选，期望损失比最邻近网格点至少大 $c\kappa^2$，其中先固定小的 $c_b$，再取更小的 $a_0$。逐次损失之差的取值范围为 $O(\kappa)$，故 Hoeffding 不等式与网格上的并集界用 $O(\kappa^{-2}[\log(1+GS)+\log(1/\rho)])$ 次读数便把误差压到 $c_b/G$。若初始区间更窄，直接用其中心。再以所得估计重设参考相位，择 $\gamma\in[G/2,G]$，用前述反正弦法精化至 $d_*$。第二批成本为 $O(\kappa^{-2}(Gd_*)^{-2}\log(1/\rho))$。对三个设置同时做这两批，代入 $GS\le S/d_*$ 即得上界。

下界把中心先验中的可行曲率球装入相距超过 $2\eta$ 的目标，数量至少为 $c(E_0/\eta)^3$。Fano 不等式要求记录提供 $\Omega(\log(1+E_0/\eta))$ 的互信息。相对公平硬币的相对熵至多为 $4\kappa^2$，所以无论如何自适应选择，每次读数的条件互信息都不超过该量。另一方面，前述单球扰动给出的每次相对熵至多为 $C\kappa^2\min\{1,\Gamma^2 L^2 r^{4+2\alpha}\}$。用两种钟的检验将总相对熵下界为 $\Omega(\log(1/\rho))$，代入 $r\asymp(\eta/L)^{1/\alpha}$ 即得第二项。

### 临界线二值读数恢复两种时率需要多少次观测？ {#ou-forward-clock-lorentz-critical-line-budget}

`MODEL / ARGUED` 对[子午路线恢复的洛伦兹钟率](appendix-a-lorentz-clock-recovery.md#ou-forward-clock-lorentz-slab-inversion)，采用上文的临界线二值模型，反差为已知的 $\kappa$，纵坐标上限为 $\Gamma$，允许失败概率为 $\rho\le1/4$。由[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点均在临界线上，可按正纵坐标登记相应零点。对共同钟率 $z$ 和相对混合率 $w$ 分别要求精度 $\epsilon_z,\epsilon_w$。令 $\beta=k+\alpha$、$h(e)=(e/L)^{1/\beta}$、$t_z=d^2\epsilon_z h(\epsilon_z)$、$t_w=d\epsilon_w h(\epsilon_w)$。在所需尺度均可放入规则坐标区的小误差范围，最优固定二值观测次数为
$$
\Theta\!\left(\kappa^{-2}\left[
\log\!\left(2+\frac{1}{\min(\epsilon_z,\epsilon_w)}\right)
+\max\!\left\{1,\frac{1}{\Gamma^2\min(t_z,t_w)^2}\right\}\log(1/\rho)
\right]\right).
$$
只要求 $w$ 精度 $\epsilon_w$ 时，同一公式使用 $t_w$ 及 $\epsilon_w$。

长比较取归一化误差 $e_V=\min(\epsilon_z,\epsilon_w/d)$，短比较取 $e_u=\min(e_V,\epsilon_w)$，分别在宽度 $h(e_V)$、$h(e_u)$ 的充分小固定倍数下读相位。两段实值报告的先验半宽分别为 $O(d^2h(e_V))$ 和 $O(dh(e_u))$，所需实值精度分别为 $d^2e_Vh(e_V)$ 和 $de_uh(e_u)$ 的量级。两者均至少是 $\min(t_z,t_w)$ 的固定倍数。例如 $e_V=\epsilon_w/d$ 时，长报告的精度为 $d\epsilon_w h(\epsilon_w/d)$，至少为 $t_w$。上节的标量读数方法将每个实报告定位到所需误差，再由反演式恢复 $z,w$。其中 $w$ 对 $z$ 的灵敏度为 $O(d)$。仅求 $w$ 时，若 $d$ 小到校正项低于目标误差，短比较已足够。其余情形用误差 $O(\epsilon_w/d)$ 的辅助长读数，在短比较的同一宽度计算即可。

为得到纵坐标上限给出的下界，分别在 $z$ 或 $w$ 上放置振幅为目标误差固定倍数的光滑扰动。选择相应宽度，任何同端点实比较改变至多为 $O(t_z)$ 或 $O(t_w)$。两个二值概率的单次相对熵至多为 $C\kappa^2\min\{1,(\Gamma t_i)^2\}$。沿自适应记录用相对熵链式法则求和，得到置信度项的下界。定位项用常数剖面在精度更紧的坐标上作等间距打包。每次观测的条件互信息至多为 $C\kappa^2$，由 Fano 不等式得到所需对数项。

### 未知零点偏置和反差会增加采样量级吗？ {#ou-forward-clock-binary-phase-unknown-contrast}

`ARGUED`。把设置 $i$ 的成功概率改为 $a_i(\gamma)+\kappa_i\sin(\gamma D_i-\phi)$。偏置 $a_i(\gamma)\in[a_-,a_+]$ 可随纵坐标改变，每个设置的反差 $\kappa_i$ 在各纵坐标和参考相位下固定。两者的值均未知，且 $0<\kappa_*\le\kappa_i\le\kappa_{\max}<\min(a_-,1-a_+)$，$1/2\in[a_-,a_+]$。上节的最优采样量级仍成立，其中 $\kappa$ 换成已知下界 $\kappa_*$。

第一批采样仍随机取 $\gamma$ 和参考相位。对候选 $t$，把每次的分数改为 $Y\sin(\gamma t-\phi)$，其中 $Y$ 是二元读数。给定 $\gamma$ 后，对均匀参考相位取平均得到 $(\kappa_i/2)\cos(\gamma(D_i-t))$，偏置项正好为零。用上节的频率分离界和相同网格，误差超过 $c_b/G$ 的候选与最近网格点的期望分数差至少为 $c\kappa_*$，所以 Hoeffding 不等式给出同阶的第一批成本。

第二批固定一枚 $\gamma\in[G/2,G]$，将参考相位设为粗估计对应的 $\phi_0$，再分别加 $0,\pi/2,\pi,3\pi/2$。把相对两设置的样本均值相减并除以二，得到余弦与正弦分量的估计。其真实向量为 $\kappa_i(\cos\theta,\sin\theta)$，其中 $\theta=\gamma D_i-\phi_0$；未知偏置在相减时抵消。将此向量估到欧氏误差 $c\kappa_*Gd_*$，其辐角除以 $\gamma$ 后给出 $d_*$ 级的误差。这需要与上节同阶的读数。取 $a_i=1/2$、$\kappa_i=\kappa_*$ 的子模型给出匹配下界。

### 若反差也随纵坐标变化，怎样避免更密的搜索网格？ {#ou-forward-clock-binary-phase-variable-contrast}

`ARGUED`。在同一模型中，容许反差 $\kappa_i(\gamma)$ 随设置及纵坐标任意变化，但在固定设置和纵坐标下保持不变，且下界仍为已知的 $\kappa_*>0$。在整个实数候选区间 $I$ 上最大化第一批采样的经验相关。其总体得分 $C(t)$ 与真值 $D$ 的得分差为
$$
C(D)-C(t)=\tfrac14\mathbb E_\gamma\!
    \left[\kappa_i(\gamma)\left|e^{i\gamma(D-t)}-1\right|^2\right].
$$
对距离超过 $c_b/G$ 的候选，频率分离界给出至少 $c\kappa_*$ 的差。

将 $I$ 划分为 $O(1+GS)$ 个长度至多 $1/G$ 的区间，再逐层二分。第 $j$ 层节点的单次得分与父节点至多相差 $2^{-j}$。对这一层的 $O((1+GS)2^j)$ 条父子边使用 Hoeffding 不等式，将失败概率按 $2^{-j}$ 分配。以概率至少 $1-q$，从粗节点沿父子链累加的经验与总体之差至多为
$$
C\sqrt{\log((2+GS)/q)/n},
$$
其中 $n$ 为同一批读数的次数，求和使用 $\sum_{j\ge1}2^{-j}\sqrt{A+j}=O(\sqrt A)$。连续性把界延伸到整个 $I$。因此经验最大值的总体得分距 $C(D)$ 至多为上述界的两倍。取 $n$ 与 $\kappa_*^{-2}\log((2+GS)/q)$ 同阶就能定位到 $c_b/G$。第二批在一个固定纵坐标上用相对参考相位相减，仍可同时消去该处偏置和未知反差。先前采样量级及其下界因此适用于这一模型。

### 从双时滞和双增益读数辨认时钟方向 {#ou-lagged-clock-direction-and-erasure}

在上一章的[标定频窗](ch03-s04-s11-composable-smoothing-windows.md)中，抵消中心的单位增益读数具有正方差。以下用同一窗研究零点标签在不同延迟下的相关性。

`ARGUED` 若两次比较之间的零点标签只保留部分记忆，怎样判断这个观察者是否只读到一种衰减速率？假定标签在已选泊松分布 $\mu$ 下平稳，并按一个强连续、可逆的连续时间 Markov 半群 $P_t$ 演化。每次比较仍在给定当次标签后独立制备门字与相位读数。固定增益与谱中心，定义 $f(\gamma)=D(h\gamma)-\Delta_u(h)$、$V=\mathbb E_\mu f^2>0$。间隔 $t$ 的两次比较给出归一化协方差 $R(t)=\langle f,P_tf\rangle_\mu/V$。在上述抵消中心取单位增益时 $V>0.45$。

检验同一延时与两倍延时的差，可以测出单次输运偏离按比例衰减的程度。可逆性给出 $P_t^*=P_t$，由此有

$$
R(2t)-R(t)^2=\frac{\|P_tf-R(t)f\|_{L^2(\mu)}^2}{V}\ge0 .
$$

例如差至多为 $\epsilon^2$，则单次输运后以 $R(t)f$ 预测此观测量，其相对均方根偏差至多为 $\epsilon$。若在一个 $t>0$ 处精确取等，则存在 $\lambda\ge0$，使 $P_sf=e^{-\lambda s}f$ 对所有 $s\ge0$ 成立。理由是可逆半群的谱表示将 $P_s$ 写成非负生成元的函数 $e^{-sL}$；上述平方差就是 $e^{-t\lambda}$ 关于 $f$ 的归一化谱测度的方差。指数在 $[0,\infty)$ 严格单调，零方差迫使测度集中在一个速率上。反之一个速率给出所有延时的等式。该检验确定的是门序差这个观测量的衰减，标签过程中的其他观测量可以有不同速率。

`ARGUED` 保持标签边缘分布平稳而放开输运的可逆性，双延时检验可以给出相反的符号。选前三对零点，按所选泊松权再作接受抽样，使三对等概率。具体地，每对的接受概率可取三对中最小的原权重除以该对权重，其余标签拒绝。在这三对上取 $h=1$；区间求值得到 $D(\gamma_1)>0$、$D(\gamma_2)>1$、$D(\gamma_3)<0$，中心化的观测量 $f$ 因此有正方差。

以速率 $\lambda>0$ 的 Poisson 时刻驱动标签按固定次序循环，$\gamma_1\to\gamma_2\to\gamma_3\to\gamma_1$，配对内的符号可独立公平选择，因为 $D$ 为偶函数。等概率边缘保持平稳。循环移位的两个非常数特征值为 $e^{\pm2\pi i/3}$。若 $P_t$ 是这台时钟的输运算子，则在实零均值平面上，它是一个收缩乘以平面旋转。对任意非零实 $f$ 的归一化相关读数均为

$$
R(t)=e^{-3\lambda t/2}\cos(\sqrt3\lambda t/2),\qquad
R(2t)-R(t)^2=-e^{-3\lambda t}\sin^2(\sqrt3\lambda t/2).
$$

因此负的双延时差可排除前一段的平稳可逆制备。反过来，即使差为零，也要知道标签输运可逆才能推出单速率弛豫。例如 $\sqrt3\lambda t/2=2\pi$ 时这台定向时钟恰好给出等式，在其他延时仍可读出振荡。两种时钟比较的是相同的单次标签边缘与观测量。

`ARGUED` 只看一个增益的自相关，即使测遍全部延时，也分不出顺时针和逆时针的三标签循环。两种相位增益已能定向。在同一等概率三标签制备上，以索引 $i$ 代表第 $i$ 对零点，取 $v_0(i)=1$、$v_1(i)=D(\gamma_i)$、$v_2(i)=D(\gamma_i/2)$，令 $V_{ij}=v_j(i)$，行按正纵标递增排列，列依次为这三个函数。对延时 $\tau$，在同一次试验的两个时刻独立读出增益对应的随机输出，计算所有交叉均值 $M_{ab}=\mathbb E[v_a(I_0)v_b(I_\tau)]$。常数列可直接由单时刻均值补足。若 $P_\tau$ 按初态为行、终态为列，则

$$
M=V^{\mathsf T}P_\tau V/3,\qquad P_\tau=3V^{-\mathsf T}MV^{-1}.
$$

`CERT` 用前三个正纵标求得 $0.5648<\det V<0.5649$，所以该公式恢复每个转移概率。在这个模型里，两种非恒定设置在最坏情形下是必需的。对任一实观测量 $v$，标量 $v^{\mathsf T}P_\tau v$ 在 $P_\tau$ 转置时不变。因此前段的两个反向循环在所有单增益自相关上都相同。

对速率 $\lambda$ 的正向循环，两个不同设置的定向读数差满足

$$
M_{12}-M_{21}
=\frac{2\det V}{3\sqrt3}\,e^{-3\lambda\tau/2}\sin(\sqrt3\lambda\tau/2).
$$

因为单次前移的交叉差是 $\det V/3$，将移位矩阵在零均值平面上指数化便得此式。反向循环使符号翻转，初始斜率的绝对值为 $\lambda\det V/3$。在半周相位的整数倍处，这个特定延时的差为零。这里的设置张成三标签的状态空间，故恢复的 $P_\tau$ 给出该延时的转移概率。若要判定整个连续半群可逆，仍须掌握足够多的延时或短时生成元。若仪器不保留延时，连续相位的读数有时仍能恢复方向信息。

**隐去双门标签和延时的有限算例（`MODEL / CERT`）。** 取[等长腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)中较大的镜像输运夹角 $J=2\arctan(21/220)$，两路恒速相同。由 [@thm-ou-ch03-imported-rh] 得到临界线上的实部 $1/2$。独立的[零点隔离与序号证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265325656) 将前三个正纵标分别限定在 $14.134725142,21.022039639,25.010857580$ 各自的半宽 $3\cdot10^{-9}$ 区间内。把九个有序差 $d=\gamma_j-\gamma_i$ 以 $4/(4+d^2)$ 加权并归一化为 $p$，其中 $C=\gamma_3-\gamma_2$ 的质量大于 $0.05545$。在 $p$ 的自耦合中，从 $(-C,-C),(0,0),(C,C)$ 各移 $1/20$ 的质量到 $(0,-C),(C,0),(-C,C)$，两边缘保持不变。将耦合对映到 $J(d_1-d_2)/100$，得到频率 $f=(0,a,-2a)$，其中 $a=JC/100$，概率为 $\mu=(17,2,1)/20$。

给一次转弯路线分配平稳三态连续时间 Markov 钟 $Q$。各行的非对角流量 $20\mu_iQ_{ij}$ 分别为 $(0,w+1/2,0),(w-1/2,0,1),(1,0,0)$，其中 $w=1067/722$，生成元行和为零。两次转弯路线取时间反演钟 $R=\operatorname{diag}(\mu)^{-1}Q^{\mathsf T}\operatorname{diag}(\mu)$。选钟单位使整个采样区间落在两路共同的行程时间内。令 $t_*=19\pi/(2\sqrt5)$，以概率正比于 $e^{\pm10/19}$ 抽取延时 $t_*\pm1/2$，抽样独立于钟路径和初相位，两路采用同一分布。两端标签的有序联合表在平均后相同。对所有实 $k$，积分相位的标量特征函数 $\mu e^{t(Q+ik\operatorname{diag}f)}\mathbf1$ 在 $Q$ 换成 $R$ 时也相同。

另设两路的标定输运框架使用共同单位记忆轴 $m$ 及互补平面的正交单位向量 $u,v$，指针为 $(m+u\cos\psi+v\sin\psi)/\sqrt2$，故记忆投影同为 $m/\sqrt2$。初相位均匀且独立于钟路径，随后的相位为初相位加频率时间积分。每个时刻在状态 $r$ 下同时读取 $\sin\psi,\sin(\psi+J+4f_r)$，将两值排序为 $L\le U$，保留时刻次序而隐去实际延时。上述耦合、钟分配、框架与门标定均为仪器假设。

令 $M=(U+L)/2,D=(U-L)/2,b_r=J/2+2f_r$。若任一时刻 $|M|>3/4$ 则得分为零，否则选取使 $|D^2-\sin^2 b_r(1-M^2/\cos^2 b_r)|$ 最小的 $r$，并算折叠相位 $x=\arcsin(M/\cos b_r)$。仅在两次标签按序为 $0,2$ 时，读出 $\max(0,\min(1,5-10|x_0|))\cos(20(x_T-x_0))$，其余记录得零。干净门值满足 $M=\cos b_r\sin(\psi+b_r)$、$D=\sin b_r|\cos(\psi+b_r)|$。每次幅值误差至多 $10^{-4}$ 时，接受区内的状态曲线仍可分离。

在得分非零的初相位区内，折叠相位差仅可能改变积分相位移连同端点偏移的符号，余弦保持不变。矩阵指数的有理误差界与折叠相位的误差界给出一次转弯得分的期望比两次大于 $0.001$，即总变差距离大于 $0.0005$。这个界适用于 $[t_*-1/2,t_*+1/2]$ 上任意共同延时分布，以及任意依赖路径、初相位和延时的有界幅值误差。它测的是带两端标签条件的相位谐波。[有限零点差耦合、折叠读数及误差证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7335355653)

### 换序能否消去共同的未知相位偏置？ {#ou-forward-clock-binary-phase-order-reversal}

`MODEL / ARGUED`。若能交换同一对路线的比较顺序，记顺序为 $j=\pm1$，其二元读数概率为 $a_j(\gamma)+\kappa_j(\gamma)\sin(j\gamma D+b(\gamma)-\phi)$。偏置 $b(\gamma)$ 可随路线对和正纵坐标改变，但在这两种顺序下相同。成功率的常数项与反差可因顺序而不同，仍有 $\kappa_j(\gamma)\ge\kappa_*>0$。在这个模型中，先前的最优采样量级保持成立。

对每个顺序使用四个等间隔参考相位。相对参考的均值之差给出复向量，其真值为 $\kappa_j e^{i(j\gamma D+b)}$。将两个向量估计归一为单位复数 $w_j$，在零向量处任选单位值。用 $w_+\overline{w_-}$ 估计 $e^{2i\gamma D}$，共同偏置正好消去。每参考用 $m$ 次采样时，估计的期望弦误差至多为 $C/(\kappa_*\sqrt m)$，失败概率 $q$ 下的高概率界再乘 $\sqrt{\log(16/q)}$。这里用到归一化造成的误差至多是向量误差的 $2/\kappa_*$ 倍。

粗定位仍随机抽取纵坐标。每个纵坐标的两顺序用固定倍数的 $\kappa_*^{-2}$ 次采样，使归一化读数的平均误差小于频率分离间隙的固定比例。对候选 $t$，取 $(w_+\overline{w_-})e^{-2i\gamma t}$ 的实部为分数。其理想均值为 $\mathbb E_\gamma\cos(2\gamma(D-t))$，所以有界间隔的纵坐标仍能分离错误候选。相同网格、Hoeffding 不等式与并集界把 $D$ 定位到 $c_b/G$。精化时固定一个纵坐标，在粗估计的二倍相位附近展开归一化读数。用 $O(\kappa_*^{-2}(Gd_*)^{-2}\log(1/\rho))$ 次采样就能把实数误差降到 $d_*$。这些成本与上节同阶，且校准子模型仍给出下界。

如果两种顺序的偏置可以独立变化，对任意两个钟的实数差值 $D,D'$，把各偏置分别加上 $j\gamma(D-D')$，便能保留每个参考相位下的成功概率。可行时钟即使有不同的曲率，也会给出同一套自适应记录律。

### 两种比较顺序的相位偏置略有差异时，误差能降到多少？ {#ou-forward-clock-binary-phase-differential-bias}

`MODEL / ARGUED`。允许两种顺序各有偏置 $b_+,b_-$，并假设对每个路线对和纵坐标，二者的圆周距离至多为小常数 $B$。设 $0<\gamma\le\Gamma$。此时曲率恢复的误差底线与
$$
F_B=L^{2/(2+\alpha)}(B/\Gamma)^{\alpha/(2+\alpha)}
$$
同阶。目标误差 $\eta$ 至少为 $F_B$ 的充分大固定倍数时，上节的最优采样量级仍成立。

两顺序归一化后的共轭乘积，真值为 $e^{i(2\gamma D+b_+-b_-)}$，与理想相位的弦距离至多为 $B$。粗定位的候选分离是固定量级，小的 $B$ 仍保留分离。精化时取 $r\asymp(\eta/L)^{1/\alpha}$、$d_*\asymp r^2\eta$ 与 $G=\min(\Gamma,1/d_*)$。由 $\eta\ge C F_B$，调大 $C$ 可使 $B$ 至多为 $Gd_*$ 的小固定倍数。在粗相位附近解包后，确定性偏置和采样误差各占所需角误差的一小部分，除以 $2\gamma$ 便得到 $d_*$ 级的实数误差。

下界取半径与 $(B/(\Gamma L))^{1/(2+\alpha)}$ 同阶的局部扰动。取小的半径系数，使任何允许设置的两种实数差值满足 $2\gamma|D-D'|\le B$。在基准钟上取零偏置，在扰动钟上为顺序 $j$ 取偏置 $j\gamma(D-D')$。两顺序之间的偏置差满足约束，两个钟对所有参考相位却给出相同概率。它们的目标曲率相差 $F_B$ 级，故增加采样也无法越过此下界。零偏置子模型继续给出可达精度下的采样下界。

### 比较换序后的残余偏置给两种时率留下多大的误差？ {#ou-forward-clock-lorentz-differential-phase}

`MODEL / ARGUED` 设每个路线对和纵坐标的两种顺序具有未知偏置，两偏置的圆周距离至多为充分小的 $B$。沿用上面的 $t_z,t_w$。若 $B$ 不超过 $\min(1,\Gamma\min(t_z,t_w))$ 的充分小固定倍数，前述最优观测次数仍成立，并把反差换为已知下界 $\kappa_*$。将两种实值报告交给换序后的标量读数，所需精度均至少与 $\min(t_z,t_w)$ 同阶。无偏置的常反差情形已给出同阶观测次数下界。

当下列宽度足够小且路线能放入规则区域时，单独估计 $z,w$ 的偏置误差下界分别达到
$$
L^{1/(\beta+1)}(B/(\Gamma d^2))^{\beta/(\beta+1)},
\qquad
L^{1/(\beta+1)}(B/(\Gamma d))^{\beta/(\beta+1)}.
$$
为得到下界，在目标点加入宽度 $r\asymp (B/(\Gamma d^p L))^{1/(\beta+1)}$ 的局部扰动，其中 $p=2$ 用于 $z$，$p=1$ 用于 $w$。取充分小的常数，使任一路线对的实报告都满足 $2\Gamma|D-D'|\le B$。基准模型用零偏置，另一模型在顺序 $j=\pm1$ 下用 $j\gamma(D-D')$ 作为偏置。两种模型在每个参考相位的二值概率完全相同，自适应选路也得到相同的观测分布。两点值的距离是上述相应量级。取这些误差下界的充分大固定倍数即可满足上界所需的偏置条件。

### 能否在采样前固定全部参考相位？ {#ou-forward-clock-binary-phase-fixed-references}

`ARGUED`。在同一换序模型中，只用三个固定参考相位 $0,\pi/2,\pi$ 就能达到先前的采样量级。粗定位和精化的设置、纵坐标及读数次数都可以在采样之前选定。在每个顺序和纵坐标下，设 $p_\phi=a+\kappa\sin(\theta-\phi)$。三个相位给出
$$
C=\frac{p_0+p_\pi}{2}-p_{\pi/2},\qquad
S=\frac{p_0-p_\pi}{2},\qquad C+iS=\kappa e^{i\theta}.
$$
用样本均值代入，再将两顺序的复数估计各归一到单位圆，零向量固定映为 $1$。两向量的共轭乘积依旧估计双倍相位。每组读 $m$ 次时，其平均弦误差为 $O(1/(\kappa_*\sqrt m))+B$，高概率界只把采样误差乘以 $\sqrt{\log(12/q)}$。

粗定位使用同一随机纵坐标设计和固定网格。每个纵坐标使用两顺序各三个参考。期望得分近似 $\mathbb E_\gamma\cos(2\gamma(D-t))$，取足够多的独立组可把误差压至 $c_b/G$。如果多个网格点得分相同，取最小的点。精化的纵坐标与这六组读数也可预先固定。得到读数后，只在计算中减去粗估计的双倍相位，并用主值恢复小残差。该残差的上界与前节相同，故参数已定的两批读数达到最优量级。

对一个孤立的设置，若偏置与反差各有非空的容许区间，两种不同参考的精确概率一般不能局部确定相位。两个读数是关于 $(a,\kappa\cos\theta,\kappa\sin\theta)$ 的两条独立线性条件。其核方向在相位的两坐标上有非零投影，对一般相位沿核微移便改变辐角。任意三个不同的参考相位给出三条独立条件，因为圆周上三个不同点不共线。

### 固定多少个零点纵坐标就能粗定位相位？ {#ou-forward-clock-fixed-ordinate-library}

`ARGUED`。设实数差值的容许区间半宽为 $S$，获取尺度为 $G$。在上述小区间和零点计数范围内，可预先选 $m=O(\log(2+GS))$ 个纵坐标 $\gamma_j\in[G/2,G]$，允许重复，使
$$
\frac1m\sum_{j=1}^m [1-\cos(2\gamma_j d)]\ge c
\qquad (c_b/G\le |d|\le 2S)
$$
对固定 $c>0$ 成立。固定的常数分离若覆盖整个差值范围，所需纵坐标数在 $GS$ 增大时也至少是对数级。

对正差值取间隔至多 $c_0/(16G)$ 的网格。网格有 $N=O(1+GS)$ 个点，其中 $c_0$ 是有界间隔抽样下的期望分离下界。对每个网格点 $d_\ell$，设 $X_\ell(\gamma)=1-\cos(2\gamma d_\ell)$，取 $a=\lambda=c_0/2$。Hoeffding 引理给出 $e^{\lambda a}\mathbb E e^{-\lambda X_\ell}\le e^{-c_0^2/8}$。取 $m=\lceil8\log(4N)/c_0^2\rceil$。已选 $i$ 个纵坐标时，使用势
$$
P_i=\sum_{\ell=1}^{N}
 e^{\lambda(ma-\sum_{j\le i}X_\ell(\gamma_j))}
 \left(\mathbb E e^{-\lambda X_\ell}\right)^{m-i}.
$$
初值至多为 $1/4$。对下一个纵坐标取平均，$P_{i+1}$ 的均值恰为 $P_i$。所以每步可从候选纵坐标中选择使势不增的一项。若各候选势仅算到绝对误差 $1/(16m)$，取估计最小者也有 $P_m\le3/8$。于是每个网格点的平均分离超过 $a$。由 $X_\ell$ 对位移变量的 Lipschitz 界 $2G$，网格间也有统一正下界。预先缓存指数项和幂之后，给定候选列表及抽样权重，$Z$ 个候选纵坐标需要 $O(mNZ)$ 次标量运算及初等函数求值。

下界取 $[0,S]$ 上间隔为 $c_b/G$ 的等距点，将其 $m$ 个相位放在 $m$ 维环面。每维切成固定的 $Q$ 个弧，使同一弧内的余弦差小于所需分离常数。同一个乘积盒最多容纳一个等距点，因此 $Q^m\ge\lfloor SG/c_b\rfloor+1$。

粗定位时按完整列表循环采样，用两顺序的归一化读数估计余弦差。独立读数可在不同的固定纵坐标上使用 Hoeffding 界。将总组数向上取整到完整周期只多用至多 $m$ 组，故置信项仍是加法。与预先固定的精化读数合用，所有设置可确定性地一次选定，采样量级保持不变。

### 多大的差分相位偏置会使所有时钟都无法区分？ {#ou-forward-clock-order-bias-threshold}

`MODEL / ARGUED`。两个比较顺序的相位偏置可随路线和纵坐标改变，仅将它们的圆周距离限制在 $B$ 以内。区分时钟的临界值恰为 $B=\pi/2$。当 $B\ge\pi/2$ 时，任意两个钟都可借助容许偏置给出相同的完整读数律。当 $B<\pi/2$ 固定时，足够高的纵坐标仍可恢复任意指定的小曲率误差。对固定 $0<B<\pi/2$，纵坐标上限 $\Gamma$ 对应的误差底线与 $L^{2/(2+\alpha)}\Gamma^{-\alpha/(2+\alpha)}$ 同阶，常数可依赖 $B$。

两顺序归一化共轭乘积的相位位于以 $2\gamma D$ 为中心、半径为 $B$ 的圆弧内。对差值 $D,D'$，若两弧相交，则取交点 $w$，令两个顺序共同报告的相位分别为 $w,0$。每个钟所需的偏置差恰为 $w-2\gamma D$ 或 $w-2\gamma D'$，所以两钟的二元概率可完全相同。圆上任意两中心的距离至多为 $\pi$，故 $B=\pi/2$ 时闭弧已必相交。对每个设置独立选择交点，便可匹配自适应记录。

当 $B<\pi/2$ 时，令 $\tau=(\pi-2B)/8$。在尺度 $r\asymp(\eta/L)^{1/\alpha}$ 取三个局部几何比较，所需实数误差为 $d_*\asymp r^2\eta$。令 $G=C_1/d_*$，取大的固定 $C_1$ 并要求 $\Gamma\ge G$。从 $[G/2,3G/4]$ 均匀取 $u$ 并就近向上选容许纵坐标。对任意 $d_*\le|d|\le2S$，角变量 $2ud$ 覆盖一个长度至少为 $C_1/2$ 的区间。一段固定正比例的角距奇数倍 $\pi$ 不超过 $\tau$。选纵坐标产生的角偏移至多 $4HS$，小尺度下不超过 $\tau$。因此两候选相位有固定正概率相隔至少 $\pi-2\tau=2B+6\tau$。

每个纵坐标用两顺序及三个固定参考读出共轭乘积。每参考用 $O_B(\kappa_*^{-2})$ 次采样，使角误差超过 $\tau/2$ 的概率小于上述分离事件概率的一个固定比例。在步长至多 $\tau/(4G)$ 的实数网格上，候选的得分为观测相位落入其 $B+\tau$ 邻域的比例。最邻近真值的候选在小采样误差下总能得分。距离至少 $d_*$ 的候选在分离事件与小采样误差同时发生时失分。因此其期望得分低一个固定常数。Hoeffding 不等式和对网格及三个设置的并集界给出
$$
\Theta_B\!\left(\kappa_*^{-2}
  [\log(1+E_0/\eta)+\log(1/\rho)]\right)
$$
的最优采样量级。此处 $\eta$ 至少为所示底线的充分大固定倍数，因而满足 $\Gamma\ge G$。下界分别来自零偏置子模型的采样界和前述局部扰动的共同偏置记录。

### 接近相位偏置阈值时，置信读数需要增加多少？ {#ou-forward-clock-near-order-bias-threshold}

`ARGUED`。写 $u=\pi-2B$，取 $0<u\le1/4$。沿用三次几何比较，设每个实数差值的精度目标为 $d_*$、先验区间半宽为 $S$，并取 $G=C_1/d_*$。在 $\Gamma\ge G$ 且纵坐标舍入误差满足 $HS\le c u$ 时，预先选定的设置可用
$$
O\!\left(\kappa_*^{-2}u^{-3}
   [\log(2+E_0/(u\eta))+\log(1/\rho)]\right)
$$
次采样得到误差 $\eta$。任意预先选定的设置，包括预先随机抽取的设置，都需要 $\Omega(\kappa_*^{-2}u^{-3}\log(1/\rho))$ 次采样。自适应设置有 $\Omega(\kappa_*^{-2}u^{-2}\log(1/\rho))$ 的下界。

在每个实数区间上取间隔至多为 $cu/G$ 的网格。仅让距离至少 $d_*/2$ 的候选结对。对任一这样的候选对，前述角区间估计给出至少 $cu$ 的概率，其理想双倍相位相隔至少 $\pi-u/4=2B+3u/4$。抽取 $n$ 个纵坐标。乘法 Chernoff 不等式与对候选对的并集界表明，取 $n$ 为 $u^{-1}[\log(2+GS/u)+\log(1/\rho)]$ 的大固定倍数时，有高概率使每对都有至少 $c'un$ 个这样的读数块。

在每块的两个顺序下，三个固定参考各采样 $O(\kappa_*^{-2}u^{-2})$ 次。所得共轭乘积的角误差以至少 $0.9$ 的概率不超过 $u/16$。对结对的候选，仅在将二者分离的读数块上计分。一次观测落入候选相位的 $B+u/8$ 邻域便得一分。在这些读数块上，只要角误差足够小，最邻近真值的候选就得分，对手失分。独立采样使好读数占多数的失败概率按分离块数指数下降。并集界保证最邻近真值的候选赢过所有结对对手，任一未失败的候选距它小于 $d_*/2$。再加网格误差，三个实数读数都达到 $d_*$。

对下界，取固定局部扰动，将其幅度 $a$ 从先验内的固定区间 $[A,2A]$ 选出，使目标曲率与基准值相差超过 $2\eta$。固定某个路线对和纵坐标，两个钟的圆弧中心相差 $za$，其中 $z$ 由设置决定。若两弧相交，令两种钟的相位相同。若不相交，取最邻近的两个端点，差至多为 $u$。取校准的常数项 $1/2$ 和反差 $\kappa_*\le\kappa_{\max}<1/2$。有差异的设置每次产生至多 $C\kappa_*^2u^2$ 的相对熵，其余设置为零。对均匀的 $a$，后一弧分离事件的概率至多为 $Cu$。这是因为在实角轴上每周期只有长 $2u$ 的近对跖区间，而一旦遇到这样的区间，$za$ 的取值区间长度至少为 $(\pi-u)/2$。

因此对任何事先选定的采样策略，存在固定的 $a$，使预选随机性下的分离读数期望数至多为总数的 $Cu$ 倍。相对熵链式法则于是给出任意 $N$ 次读数的相对熵上界 $CN\kappa_*^2u^3$。对自适应策略，每步仍有上界 $C\kappa_*^2u^2$，故总界为 $CN\kappa_*^2u^2$。两种钟上的高置信估计都可构成检验，所需相对熵为 $\Omega(\log(1/\rho))$，给出两项下界。

### 已知的两个时钟，怎样用一次设置把它们区分开？ {#ou-forward-clock-optimal-two-clock-phase-test}

`ARGUED`。两个候选钟在路线对 $R$ 上的实数差分别为 $D_0(R),D_1(R)$。在所有可用路线与正纵坐标中定义最大间隔
$$
A=\sup_{R,\gamma}
  \left(\operatorname{dist}_{\mathbb R/2\pi\mathbb Z}
    (2\gamma(D_0(R)-D_1(R)),0)-2B\right)_+ .
$$
若 $A=0$，两个钟可产生完全相同的读数律。若 $A>0$，在两种钟上的错误概率都不超过 $\rho$ 所需的最优固定采样次数为 $\Theta(\kappa_*^{-2}A^{-2}\log(1/\rho))$。上界只需一组路线和一个纵坐标，下界允许自适应随机设置。

圆弧之间的最小距离等于中心距离减去 $2B$ 的正部。取间隔至少为 $A/2$ 的设置，沿用两种顺序及三个固定参考，将共轭乘积相位估到误差 $A/8$。Hoeffding 不等式给出所示采样量级。在估计误差不超过 $A/8$ 时，观测到真弧的距离不超过 $A/8$，到另一弧的距离至少为 $3A/8$，故选最近弧即可。

对下界，在每个允许的设置中取两弧的最近点，并将它们分别登记为两个钟的正序相位，反序相位都取零。两顺序各自的偏置差满足约束。取校准的常数项和反差 $\kappa_*$，此时每次采样的相对熵至多 $C\kappa_*^2 A^2$。链式法则和二元检验给出匹配下界。若 $A=0$，弧相交允许所有设置使用相同的相位。

对一个已知的非零实数差 $d$，若 $\pi/(2|d|)$ 落在前述计数范围且 $\Gamma$ 覆盖其后宽 $H$ 的区间，则该区间有纵坐标使中心相距至少 $\pi-2H|d|$。当 $2H|d|$ 至多为 $\pi-2B$ 的一小部分时，这一设置便达到 $A\asymp\pi-2B$。

### 能否调整路线尺度，使两个钟达到最大相位间隔？ {#ou-forward-clock-tuned-route-scale}

`ARGUED`。设两个已知钟在目标点的曲率差范数为 $E>0$，各自曲率的 Hölder 半范数至多为 $L$。取 $R$ 为固定允许半径与 $a(E/L)^{1/\alpha}$ 中较小者，其中 $a$ 是充分小的固定常数。若 $\Gamma\ge C/(ER^2)$ 且进入零点计数范围，可通过连续调节路线尺度达到全部相位间隔 $\pi-2B$，对任意 $B<\pi/2$ 均成立。

在尺度 $R$ 作三个几何比较。比较向量是 $A(R)z+e$，其中 $\|z\|=E$、$\|A(R)^{-1}\|\le CR^{-2}$、$\|e\|\le CLR^{2+\alpha}$。小常数 $a$ 使误差至多占主信号的一半，于是至少一个比较有绝对实数差值 $cER^2$ 或更大。沿该形状的同一尺度族把半径缩至零，几何腿段及其积分连续变化，最终差值为零。取 $\gamma\in[\Gamma/2,\Gamma]$，由介值定理可使实数差的绝对值恰为 $\pi/(2\gamma)$。两倍相位的圆弧中心于是恰好对跖，达到最大间隔。若 $R\asymp(E/L)^{1/\alpha}$，所需纵坐标量级为 $L^{2/\alpha}E^{-1-2/\alpha}$。固定 $B$ 的正下界时，局部扰动可使所有实数比较差至多为 $C E^{1+2/\alpha}L^{-2/\alpha}$，故最坏已知钟对也需要同量级的上限。

若半径只能用已登记的网格，选 $\gamma$ 与 $(ER^2)^{-1}$ 同阶。把比较闭路写成随半径光滑变化的有限腿段，在半径 $r$ 处，遍历速度为 $O(r)$，尺度方向的速度有固定上界。连接半径 $r,r'$ 的扫掠条带面积至多为 $CR|r-r'|$。条带上曲率差至多为 $CE$，由 Stokes 公式，实数差值变化至多为 $CER|r-r'|$。因此网格间隔至多为 $cR(\pi-2B)$ 时，取最接近调准半径的可用设置仍保留至少一半间隔。

对一个固定纵坐标及标量原型 $2\gamma D(r)=(16\pi/9)(r/R)^2$，对跖半径是 $3R/4$。若 $[0,R]$ 的等距网格有 $4k+2$ 个小区间，此半径恰在两个节点中间。每个节点与对跖相位至少差 $(2\pi/3)h/R$，其中 $h$ 为网格间距。因此该原型的最佳间隔至多为 $\max\{0,\pi-2B-(2\pi/3)h/R\}$。

### 只知道两种候选钟的点曲率时，怎样选择比较尺度？ {#ou-forward-clock-point-certified-test}

`ARGUED`。两个假设分别指定目标曲率 $k_0,k_1$，其差的范数为 $E>0$。每个假设都允许符合半范数界 $L$ 的曲率场。写 $u=\pi-2B\in(0,1/4]$。当允许半径足够大时，统一的一设置检验所需的充分纵坐标上限为 $C L^{2/\alpha}E^{-1-2/\alpha}u^{-2/\alpha}$，还需超过零点计数的固定阈值。在这一设置上，$O(\kappa_*^{-2}u^{-2}\log(1/\rho))$ 次读数即可将错误概率压到 $\rho$。对于预先固定的一次子午正方形比较和一个纵坐标，上限中的幂次在最坏情形下是必要的。

取 $R$ 为允许半径与 $a(uE/L)^{1/\alpha}$ 的较小值，其中 $a$ 是充分小的固定常数。设 $Q$ 是零点计数阈值与 $c_1/(ER^2)$ 的较大值，并要求 $\Gamma\ge 2Q$。选 $\gamma\in[Q,2Q]$，在 $r_0=(c_1/(\gamma E))^{1/2}\le R$ 处，由几何矩阵逆界选出一个理想实数差值至少为 $cEr_0^2$ 的比较。取足够大的固定 $c_1$，连续缩小这一形状便能使理想差值恰为 $\pi/(2\gamma)$。任一假设允许的实际双倍相位偏离理想中心至多 $C\gamma Lr_0^{2+\alpha}\le u/8$。因此半径为 $B+u/8$ 的两条可行相位弧仍有至少 $3u/4$ 的间隔。用三个固定参考及两种比较顺序估计归一化乘积，再选最近的弧即可。

对单个子午正方形的下界，在局部取相差 $E$ 的常曲率背景，使正方形的理想实数差为 $cEr^2$。在一条边的中点放置局部一形式扰动，使其支撑避开目标和其余三边。振幅取 $c'Lr^{1+\alpha}$，因此扰动不改目标曲率，改变实数差的范围包含 $[-c''Lr^{2+\alpha},c''Lr^{2+\alpha}]$。若 $\gamma Lr^{2+\alpha}$ 达到 $u$ 的足够大固定倍数，每个假设的可行相位弧半径都达到 $\pi/2$，两弧必相交。否则，
$$
\gamma Er^2 \le C E\Gamma^{\alpha/(2+\alpha)}(u/L)^{2/(2+\alpha)} .
$$
当 $\Gamma$ 小于所述上限量级的充分小固定倍数，理想相位中心本身足够接近，原半径 $B$ 的两弧也相交。两种情形都可选择符合先验的钟与偏置，使这一个预选设置在每个参考相位下的二元读数概率完全相同。

### 固定纵坐标时，需要多少个比较半径？ {#ou-forward-clock-point-certified-scale-library}

`ARGUED`。在目标点居中的子午正方形族中，两个假设的点曲率相差 $E$，其常曲率模型的实数比较差为 $c_0Er^2$。固定正纵坐标 $\gamma$，令 $2\gamma c_0ER^2=\pi$，并假设 $4R$ 在正则坐标邻域内、$\lambda=LR^\alpha/E$ 足够小。记 $u=\pi-2B\in(0,1/4]$。在 $[R/2,2R]$ 中，预先选定 $O(1+\lambda/u)$ 个半径足以在整个先验类上区分两个假设。最坏情况下，任何确定性的可辨识列表至少需要同量级的半径数。

任意跨假设钟对的实际双倍相位间距，在展开的实数坐标中为 $\pi(r/R)^2+O(\lambda)$。在 $R(1-C\lambda)$ 与 $R(1+C\lambda)$ 之间，它越过 $\pi$。两个半径之间的正方形环带面积至多为 $CR|r-r'|$，而其上曲率差至多为 $CE$，所以双倍相位关于半径的 Lipschitz 常数至多为 $C/R$。在这个短区间用间隔 $cuR$ 的网格，每个跨假设钟对都有一个网格半径，其相位圆弧间隔至少为 $3u/4$。从两顺序估计各半径的乘积相位，使所有角误差同时不超过 $u/8$，再按最大圆周距离选择更近的可行读数集合。$0<\rho\le1/4$ 时所需采样总量至多为
$$
O\!\left(\kappa_*^{-2}u^{-2}(1+\lambda/u)
          [\log(2+\lambda/u)+\log(1/\rho)]\right).
$$

下界在内正方形放置避开目标的曲率凸起，令其通量为 $cLR^{2+\alpha}$。取子午一形式的原函数，延伸到全坐标图，并把外部截断放在所有比较正方形之外。其曲率半范数至多为 $L$ 的一小部分，且在目标附近为零。乘以系数 $p\in[-1,1]$ 后，所有候选半径的双倍相位差都被统一平移 $c'\lambda p$。对均匀的 $p$，任一固定半径的两条圆弧有间隔的概率至多为 $C\min(1,u/\lambda)$。因此半径数不足时有一个固定 $p$ 使所有弧相交，产生完全相同的读数律。

同样按预先选定的随机设置平均，可取固定 $p$ 使有间隔的读数期望数至多占 $C\min(1,u/\lambda)$。这些读数的相对熵逐次至多为 $C\kappa_*^2u^2$，其余为零。二元检验所需的总相对熵为 $\Omega(\log(1/\rho))$。所以任意预先安排的采样方案都需要 $\Omega(\kappa_*^{-2}u^{-2}(1+\lambda/u)\log(1/\rho))$ 次读数，允许在同一半径反复采样。

### 相位的符号能否指导下一次半径选择？ {#ou-forward-clock-point-certified-adaptive-radius}

`ARGUED`。在同一固定纵坐标的子午正方形模型中，最优自适应采样量为 $\Theta(\kappa_*^{-2}u^{-2}\log(1/\rho))$，其中 $0<\rho\le1/4$。单次实验只需 $O(1+\log(1+\lambda/u))$ 个半径。前几轮相位测量的精度由当前半径区间宽度决定。

用 $\Theta_j(r)$ 表示假设 $j$ 内某个可行时钟的双倍实数相位。对任何跨假设钟对，$\Phi(r)=\Theta_1(r)-\Theta_0(r)$ 在 $[R/2,2R]$ 上的斜率介于 $c/R$ 和 $C/R$。扩大正方形时，有向曲率差在新增环带上被 $E$ 的正倍数上下夹住，故得到这两个界。每个钟对的对跖半径都在公共区间 $[R(1-C_1\lambda),R(1+C_1\lambda)]$。

在宽度为 $W$ 的当前区间中点 $r$ 测量乘积相位，容许角误差为 $e=aW/R$，其中 $a$ 足够小。相对于第零个假设的理想相位，记观测主值为 $w$。对任何相容的跨假设钟对，两个相对中心分别靠近 $0$ 和 $\pi$，公共读数只能靠近 $\pi/2$ 或 $-\pi/2$。若 $w>0$，沿正半周的两距离之和为 $\Phi(r)$，故 $\Phi(r)\le2(B+e)\le\pi+2e$。若 $w<0$，沿另一提升的两距离之和为 $2\pi-\Phi(r)$，故 $\Phi(r)\ge\pi-2e$。由斜率下界，正号时可保留区间 $[r-W/4,r_{\rm right}]$，负号时可保留 $[r_{\rm left},r+W/4]$。两者宽度均为原来的 $3/4$，并保留所有相容钟对的对跖半径。

区间宽度降到 $cuR$ 后，以 $u/32$ 的角精度测量最后中点。任何仍相容的跨假设钟对在此处的中心距离至少为 $\pi-u/4$，故两条扩大后的相位弧仍不相交。按符号完成全部半径选择，再在有限读数向量的两组可行集合闭包中判别。对闭包证据，以实际可行向量逼近并临时把角容差加倍，上述区间与分离界仍成立。

令 $J$ 为读数步骤数，第 $i$ 步分配失败概率 $\rho\,2^{-(J-i+1)}$。其采样量为 $O(\kappa_*^{-2}e_i^{-2}\log(2^{J-i+1}/\rho))$。区间宽度按比例缩小，逆平方容差按几何速率增大。总和为 $O(\kappa_*^{-2}u^{-2}\log(1/\rho))$。下界在每个设置选取两个假设各自最接近的可行有序相位，间隔至多为 $u$。固定反差为 $\kappa_*$ 时，每次条件相对熵至多为 $C\kappa_*^2u^2$，而两侧错误概率均至多为 $\rho$ 的检验需要 $\Omega(\log(1/\rho))$ 的总相对熵。

### 每轮并行测量能节省多少半径？ {#ou-forward-clock-point-certified-batched-radius}

`ARGUED`. 在同一固定纵坐标下，设每轮同时选定若干新半径，整批读完后再决定下一轮的位置。记 $K=2+\lambda/u$。若最多允许 $s\ge1$ 轮，并要求两种假设下的误判概率各不超过 $1/4$，则最少需要的不同半径数为 $\Theta(s(K^{1/s}-1))$，常数与 $s$ 无关。一轮需要 $\Theta(K)$ 个半径，充分反馈时只需 $\Theta(\log K)$ 个。

上界从包含所有对跖交叉点的区间出发，宽度为 $O(\lambda R)$。在宽度 $W$ 的当前区间内部取 $m$ 个等距半径，间距 $d=W/(m+1)$。将相位误差控制在 $ad/R$，其中 $a$ 为充分小的常数。由上节的符号判据，任何仍与读数相容的异类时钟对，其交叉点都在每个正号半径左移 $d/4$ 后的右方，也在每个负号半径右移 $d/4$ 后的左方。原区间的两个端点提供额外的界。最右正号与最左负号至多相隔一个网格间距，因此剩余区间的宽度至多为 $3d/2$。若区间为空，异类读数已经分离。

取 $s'=\min(s,\lceil\log_2K\rceil)$，每轮测量 $m=\lceil A K^{1/s'}\rceil$ 个半径，其中 $A$ 为充分大的常数。末轮的网格距任一仍可能的交叉点至多 $cuR$。将末轮相位误差控制在 $u/32$，按上节方法比较两种假设下可行读数集的闭包。由相位斜率上界，放宽读数误差后，两条相位弧在该网格点仍分离。各相位用有限次二值观测估计，给每个估计分配至多 $1/(4s'm)$ 的失败概率。如半径重复，可在第一次测量时采用所有可能后续轮次要求的最小误差。若区间缩到单点，直接在该点测量。由 $s'm=O(s(K^{1/s}-1))$ 得到上界。

下界采用内方形中的曲率扰动。相对倍相位为 $d_0(r)+\delta p$，其中 $d_0(r)=\pi(r/R)^2$，$\delta=c\lambda$，$p$ 在 $[-1,1]$ 上均匀分布。若基准相位距某个奇数倍 $\pi$ 至多 $\pi/2$，选取靠近 $\pi$ 的提升 $d$。令零假设在 $d\le\pi$ 时报告 $+B$，在 $d>\pi$ 时报告 $-B$。只要 $\lvert d-\pi\rvert\ge u$，另一假设也可给出同一报告。其余半径可在两个假设下共用基准主相位的一半，因为它到两个允许弧中心的距离至多 $\pi/4+\delta<B$。所以每次查询的零假设报告随 $p$ 至多跳变一次，而两种报告可能不同的参数区间概率至多为 $u/\delta$。

固定算法的随机种子，连同用精确相位模拟二值观测的随机数。若某轮在决策树节点选取 $m$ 个半径，该节点至多产生 $m+1$ 个后继，只新增 $m$ 个可能令两种记录分歧的参数区间。给定总预算 $J$，整棵树至多测试 $\max_{\sum_i m_i\le J}\prod_{i=1}^s(m_i+1)-1$ 个这类区间，逐轮归纳即得。算术几何平均不等式将此数界为 $(1+J/s)^s-1$。两个误判率各不超过 $1/4$ 要求耦合记录至少以 $1/2$ 的概率分歧。合并两界得 $J\ge s((1+\delta/(2u))^{1/s}-1)$。当 $\lambda/u$ 有界时，至少一次查询已给出所需下界。

### 固定日程需要多少次二值观测？ {#ou-forward-clock-point-certified-optimal-fixed-shots}

`ARGUED` 在前述固定纵坐标和子午方形模型中，若两种假设下的误判概率都至多为 $\rho\le1/4$，固定日程的最优观测次数是 $\Theta(\kappa_*^{-2}u^{-2}(1+\lambda/u)\log(1/\rho))$。上界仍只使用 $O(1+\lambda/u)$ 个半径。

设原始交叉区间宽度为 $W_0$，令 $W_i=(3/4)^iW_0$，取使 $W_t\le cuR$ 的首个 $t$。在测量开始前，为每一级在原区间布置间距至多 $W_i/8$ 的网格，并在每个网格点独立收集二值观测。同一半径出现在不同层时也使用独立的数据。第 $i<t$ 层将相位误差控制在 $aW_i/R$，第 $t$ 层用 $u/32$。每组估计失败概率至多为 $q_i=\rho\,2^{-(t-i+1)}$。原始区间内任一半径已距所有交叉点至多 $cuR$ 时，只测一次相位估计所需的数据即可。

取得全部数据后，逐层读取当前区间中点附近的一组数据。网格误差至多 $W_i/16$，而符号判据所容许的交叉点位移至多 $W_i/8$。因此正号可保留右端 $3W_i/4$ 的区间，负号可保留左端的同样宽度。末层在剩余区间的中点附近读取相位。每个仍相容的异类时钟对，其交叉点距所读半径至多 $9W_t/16$，故充分小的 $c$ 保证放宽误差后的两条相位弧仍分离。再比较两种假设下可行读数集的闭包。每层选择读取哪组数据只依赖先前层，因此所选估计在该层的失败概率至多 $q_i$，合计至多 $\rho$。

当 $t>0$ 时，$W_t$ 与 $uR$ 同阶。距末层 $j$ 层时，网格点数至多为 $C(1+\lambda/u)(3/4)^j$，每点所需的相位误差倒平方至多为 $Cu^{-2}(3/4)^{2j}$。将全部网格点的观测都计入预算，得到几何权重 $(3/4)^{3j}$ 与置信度因子 $\log(1/\rho)+O(j+1)$。对各层求和给出所述上界，内方形扰动给出同阶下界。

### 几轮反馈能把观测预算降到自适应的量级？ {#ou-forward-clock-point-certified-batched-shots}

`ARGUED` 记 $K=2+\lambda/u$。在至多 $s\ge1$ 轮采集中，下式次数的二值观测足以使两种误判率都至多为 $\rho\le1/4$，其中常数与 $s$ 无关。

$$
O\!\left(\kappa_*^{-2}u^{-2}K^{2/(3^s-1)}\log(1/\rho)\right).
$$

因此 $O(1+\log\log K)$ 轮就达到完全自适应的观测次数量级。中间轮数的式子给出可实现的上界。

一次采集可把宽度 $W$ 的交叉区间缩到预定宽度 $w<W$。在该轮开始前预布上节的几何网格，按照每层区间宽度设定相位精度，在虚拟区间首次达到宽度至多 $w$ 时停止。最细网格含 $O(W/w)$ 组数据，每组需要 $O(\kappa_*^{-2}(R/w)^2\log(1/q))$ 次观测才能把该轮的总误判机会控制在 $q$ 的量级。给较粗各层分配几何递减的失败预算，合计成本仍为 $O(\kappa_*^{-2}R^2Ww^{-3}\log(1/q))$。缩小后的区间可在原区间内扩到精确宽度 $w$，方便预先确定下一轮的预算。最后一轮取 $w=cuR$，在同一批数据中加入末层相位估计并用相位弧分离作判别。

把各轮宽度除以 $cuR$，设初始宽度为 $x_0$，末轮宽度为 $1$。若 $x_0<e$，一次预定采集已足够。否则用 $t\le s$ 轮，其中 $t$ 取满足 $N_t=(3^t-1)/2\le\log x_0$ 的最大值。令 $a_i=x_{i-1}/x_i^3=C3^{i-t}$，从 $x_t=1$ 倒推。等式 $\prod_{i=1}^t a_i^{3^{i-1}}=x_0$ 唯一确定 $C$，且 $\log C=\log x_0/N_t+O(1)$。末轮的宽度比为 $C\ge e$，此前每轮的宽度比等于后一轮宽度比的立方再除以 $3$，所以区间逐轮收缩。取各轮失败概率 $q_i=\rho\,2^{-(t-i+1)}$，观测成本的几何和至多为 $O(\kappa_*^{-2}u^{-2}C\log(1/\rho))$。当 $t=s$ 时用 $x_0=O(K)$，当 $t<s$ 时用 $\log x_0<N_{t+1}\le4N_t$，即得所述上界。

### 哪个固定球冠能稳定保留全部角向次数？ {#ou-forward-clock-stable-cap}

`ARGUED` 沿用前向小圆绕行得到的球冠积分。取帽高 $t=\cos\theta$，其中 $\theta=\pi/3$，或 $\theta=\pi/2^{j+1}$ 且 $j\ge1$。这些高度处每个球谐次数 $\ell$ 的帽积分乘子非零，绝对值与 $(1+\ell)^{-3/2}$ 同阶，常数取决于固定的 $\theta$。第二族可以把绕行所需的横宽降到任意正值以内。

对 $\ell\ge1$，先验证没有低次数漏检。设 $s_2(a)$ 为非负整数 $a$ 的二进制位和。勒让德多项式 $P_\ell'$ 的系数，去掉共同因子 $2^{-\ell}$ 与交替符号后，在 $x^{\ell-2k-1}$ 处是

$$
C_k=\frac{(2\ell-2k)!}{k!(\ell-k)!(\ell-2k-1)!},\qquad
0\le k\le\left\lfloor\frac{\ell-1}{2}\right\rfloor .
$$

由阶乘的二进赋值公式，

$$
v_2(C_k)=1+s_2(k)+s_2(\ell-2k-1)\ge 1+s_2(\ell-1)=v_2(C_0).
$$

不等式来自 $\ell-1=2k+(\ell-2k-1)$ 和加法的进位。如果某个 $2$ 进赋值满足 $v_2(t)<0$，最高项在 $P_\ell'(t)$ 中拥有严格唯一最小的赋值，故和非零。$t=1/2$ 直接满足。对第二族，取 $\zeta=e^{i\pi/2^{j+1}}$，则 $2t=\zeta^{-1}(1+\zeta^2)$。$\mathbb Q(\zeta^2)$ 在 $\mathbb Q(\zeta)$ 中的指数为二，而 $1+\zeta^2$ 在小域中的范数为 $2$，即 $\Phi_{2^{j+1}}(-1)$。所以 $t$ 在大域中的域范数为 $2^{2-2^{j+1}}$，有负的二进赋值。至少一个延拓赋值满足 $v_2(t)<0$。

固定角 $\theta$ 时，Darboux 公式与 $(1-t^2)P_\ell'(t)=\ell(P_{\ell-1}(t)-tP_\ell(t))$ 给出

$$
\lambda_\ell(t)=
2\pi\sqrt{\frac{2\sin\theta}{\pi}}\ \ell^{-3/2}
\sin\left((\ell+\tfrac12)\theta-\tfrac\pi4\right)+O_\theta(\ell^{-5/2}).
$$

两族相位分别为 $\pi(4\ell-1)/12$ 和 $\pi(2\ell+1-2^j)/2^{j+2}$。分子都是奇数，固定 $\theta$ 后正弦绝对值一致有正下界。有限多个低次数已由赋值论证覆盖。[Darboux 渐近公式](https://dlmf.nist.gov/18.15#E4_5)

若角曲率的 $H^s$ 范数不超过 $R$，$s>0$，所有轴向的帽读数带有至多 $\delta$ 的 $L^2$ 误差，则输出保留到次数 $N$ 的除乘子估计，其误差至多为常数乘 $RN^{-s}+\delta N^{3/2}$。以 $N\asymp(R/\delta)^{1/(s+3/2)}$ 平衡，得到最坏 $L^2$ 误差与 $R^{3/(2s+3)}\delta^{2s/(2s+3)}$ 同阶，取 $0<\delta\le R$。在平衡次数取单位球谐函数，赋予振幅与 $RN^{-s}$ 同阶的两种符号，帽读数均可被噪声掩盖为零，给出同阶下界。对 $\delta\ge R$，误差量级为 $R$。

### 有限个轴向怎样恢复带限的角向曲率？ {#ou-forward-clock-finite-axes}

`ARGUED` 固定一个所有乘子非零且 $|\lambda_\ell|\asymp(1+\ell)^{-3/2}$ 的帽高。假设角向曲率为零均值，球谐次数不超过 $L$，其中 $L\ge1$，则其真实自由度为 $d=(L+1)^2-1$。令 $t_i,w_i$ 为 $L+1$ 点 Gauss–Legendre 节点和权重，在每条纬线上取 $2L+1$ 个等间隔方位 $\varphi_j$。球面节点权重为 $2\pi w_i/(2L+1)$。在球谐函数的乘积中，方位求和消去所有非零的阶数差，因为差的绝对值至多为 $2L$。阶数相同 $m$ 时，纬向因子为 $(1-t^2)^{|m|}$ 乘一个次数至多为 $2L-2|m|$ 的多项式，Gauss–Legendre 故可精确积分。因此在次数不超过 $L$ 时，取样保留球面 $L^2$ 内积与范数。

若观测的加权离散 $L^2$ 误差至多为 $\delta$，把观测投影到取样零均值带限空间，再除以各球谐乘子，最坏 $L^2$ 误差等于 $\delta/\min_{1\le\ell\le L}|\lambda_\ell|$，即 $\delta L^{3/2}$ 量级。下界可取使乘子绝对值最小的次数，令相应单位球谐的振幅为 $\delta/|\lambda_\ell|$。正负两个曲率均可给出全零数据。对任意正权和为 $4\pi$ 的固定取样，由球谐加法公式，在任一次数上的取样 Gram 矩阵平均特征值为 $1$，至少一个单位方向的取样范数不超过 $1$。同样的正负构造表明这个噪声下界对所有这类方案仍成立。

精确读数也有点数下界。沿确定性自适应方案的全零轨迹，若在少于 $d$ 个轴上停止，所选的实线性泛函具有非零公共核。该核中的非零曲率会产生相同的选点、读数和停止决定。因此至少需要 $d$ 个读数。上面的 Gauss–Legendre 网格具有满列秩，可以取其中 $d$ 个线性独立的读数行来达到精确点数下界。保留整个网格仍有前述噪声界。

### 随机轴向能把非带限曲率恢复到多准？ {#ou-forward-clock-random-axes}

`ARGUED` 沿用固定帽高的稳定球冠变换 $T$，将球面测度归一为概率测度。设未知零均值角曲率 $k$ 的 $H^s$ 范数至多为 $R$，其中 $s>0$。取 $N$ 个独立均匀轴向，观测 $Tk$。所有读数的误差向量具有经验均方根上界 $\delta$。由于 $T$ 增加 $3/2$ 阶 Sobolev 正则性，$Tk$ 连续，点值有定义。

对次数不超过 $L$ 的实零均值球谐基做最小二乘。其维数 $d=(L+1)^2-1$。球谐加法公式给出每条取样行的平方范数为 $d$，取样 Gram 矩阵 $G$ 的期望为恒等。矩阵 Chernoff 界给出 $\Pr(\lambda_{\min}(G)<1/2)\le d\exp(-N/(8d))$。遇到这一事件时返回零，否则拟合帽读数再逐次除以乘子。在接受事件上，最小二乘从经验范数到球面 $L^2$ 的放大倍数至多为 $\sqrt2$。帽读数的尾部 $r=T(I-\Pi_L)k$ 满足 $\mathbb E\|r\|_N^2=\|r\|_2^2\lesssim R^2L^{-2s-3}$，其中 $\|\cdot\|_N$ 是经验均方根。合并逆乘子的 $L^{3/2}$ 放大与曲率本身的截断误差。只要 $N\ge C_s L^2\log(L+1)$，返回零的概率给出的误差也至多为常数乘 $RL^{-s}$。最终期望 $L^2$ 误差至多是常数乘 $RL^{-s}+\delta L^{3/2}$。矩阵估计使用标准的下尾界。[矩阵 Chernoff 界](https://arxiv.org/abs/1004.4389)

在 $0<\delta\le R$ 时，令 $L$ 取样本所能支持的次数与 Sobolev 平衡次数中的较小值。对充分大的 $N$，期望误差至多是常数乘

$$
R\left(\frac{\log(N+1)}{N}\right)^{s/2}
+R^{3/(2s+3)}\delta^{2s/(2s+3)} .
$$

即使测量精确，任意自适应方案仍有 $RN^{-s/2}$ 量级的下界。确定性方案沿零读数轨迹至多施加 $N$ 个实线性约束，在次数不超过 $K\asymp\sqrt N$、维数 $d'\ge2N$ 的球谐带内必有未测到的方向。随机方案则在这条带的半径 $r\asymp RK^{-s}$ 的欧氏球面上取均匀先验。固定随机种子并给定已有读数，未知余量在当前公共核中的一个球面上均匀分布。每新增一个与既有约束线性无关的读数，所消去的期望平方余量只占当时剩余维数的一份。因此最后的余量半径 $\rho$ 满足 $\mathbb E\rho^2\ge r^2(d'-N)/d'$。由 $\rho\le r$，有 $\mathbb E\rho\ge r/2$。条件分布关于中心反射对称，估计的期望距离至少为 $\mathbb E\rho$。对随机种子再取平均，得到同阶最坏下界。

在独立均匀设计上，经验噪声也具有与连续数据同阶的下界。选择同一球谐的正负两个曲率，振幅接近 Sobolev 平衡点，并使各自的真实帽读数 $L^2$ 范数不超过 $\delta/2$。按 Markov 不等式，至少四分之三的取样网格上，二者的经验读数范数各不超过 $\delta$。两组数据均可由允许的误差掩盖成全零。于是最坏期望误差至少为常数乘 $R^{3/(2s+3)}\delta^{2s/(2s+3)}$，取 $\delta\le R$，并在 $\delta\ge R$ 时改为 $R$。

### 无噪声随机轴向怎样达到最优样本阶？ {#ou-forward-clock-multilevel}

`ARGUED` 设 $g=Tk$ 为稳定帽高的精确读数，$k$ 的 $H^s$ 范数至多为 $R$，$s>0$。球面测度归一为概率测度。对 $j\ge0$，令 $L_j=2^j$，$V_j$ 为次数至多 $L_j$ 的零均值球谐空间，维数为 $d_j=(L_j+1)^2-1$，正交投影为 $\Pi_j$。从 $\widehat g_{-1}=0$ 开始，每层取 $m_j=\lceil c_s d_j\rceil$ 个新的独立均匀轴向。用 $V_j$ 的实正交归一基求剩余函数 $r_j=g-\widehat g_{j-1}$ 的经验系数，把所得的 $V_j$ 内函数加到已知的近似上，得 $\widehat g_j$。

其中 $X_{ji}$ 是第 $j$ 层的取样轴向，$Y_\nu$ 是本层的基函数。更新为

$$
\widehat g_j(y)=\widehat g_{j-1}(y)+\frac{1}{m_j}\sum_{i=1}^{m_j}r_j(X_{ji})\sum_{\nu=1}^{d_j}Y_\nu(X_{ji})Y_\nu(y).
$$

给定前面各层，经验系数向量的均值为 $\Pi_jr_j$。由球谐加法公式，所有基函数在任一点的平方和为 $d_j$。因此经验系数向量的总方差为

$$
\frac{d_j\|r_j\|_2^2-\|\Pi_jr_j\|_2^2}{m_j}.
$$

低次估计误差与未纳入的高次尾部正交。记 $a_j=\mathbb E\|g-\widehat g_j\|_2^2$，则

$$
a_j\le\|(I-\Pi_j)g\|_2^2+\frac{d_j}{m_j}a_{j-1}
\lesssim R^2 L_j^{-2s-3}+\frac{d_j}{m_j}a_{j-1}.
$$

取 $c_s\ge 2^{2s+4}$。按层把误差乘以 $L_j^{2s+3}$ 后，前一层的系数至多为 $1/2$，所以 $a_J\lesssim_s R^2 L_J^{-2s-3}$。初始 $a_{-1}\lesssim R^2$ 足够。

将 $\widehat g_J$ 的系数除以球冠乘子得到曲率估计。有限带内平方误差放大至多为常数乘 $L_J^3$，真实高次曲率尾部的平方范数为 $O(R^2L_J^{-2s})$。选择预算 $N$ 内最后可负担的一层，总取样数与 $L_J^2$ 同阶，相邻层的总预算比有界，故曲率的均方根 $L^2$ 误差为 $O_s(RN^{-s/2})$。预算不足第一层时返回零，统一归入同一常数界。这个无噪声的随机轴向阶与任意精确自适应选轴的下界相同。

## 后续推导

- <a id="ou-forward-clock-native-cap-axes"></a>[原生卦门生成的霍普夫轴能读出多少角曲率？](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)
- <a id="ou-forward-clock-rotated-native-axes"></a>[已知起始旋子改变时](appendix-g-native-hopf-curvature.md#ou-forward-clock-rotated-native-axes)
- <a id="ou-forward-clock-native-guard-orbit"></a>[锐角守卫会缩小原生门的可达端点吗？](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-guard-orbit)
- <a id="ou-forward-clock-native-guard-depth"></a>[到达端点至多需要多少个锐角步骤？](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-guard-depth)
