# G.12.1 尖点的等时折点与联合读数

## 从实际输运恢复尖点径向比 {#ou-body-intrinsic-tip-ratio-inverse}

`ARGUED` 在首阶法向腿长相等的经向中腿尖点族中，将经向位移归一为一，置 $t=a/b$，其中缩放端点纬度满足 $b=a+1$。一次接合取角腿在末端的构造。$0<t<t_0=\sqrt2-1$ 时有严格的切空间长度夹逼。任一 $t$ 与两种折点的首阶法向横向系数都是 $C_0=1/(24\sqrt3)$。用同一端点法向轴读取实际输运，首阶系数为

$$
C_\pm(t)=C_0\pm\frac{H(t)}{12\sqrt3},\qquad
H(t)=\left[\frac{1+t}{2(1-t)}-\frac{t\log(1/t)}{(1-t)^2}\right]
(1+t)\sqrt{2-(1+t)^2}.
$$

符号区分两种折点方位。系数在每支上唯一确定 $t$，且两支的开值域不交。一次接合的两个首阶法向角可随角向长度条件变化。公共端点法向钟和首阶实际经向长度不足以确定 $t$。

等长匹配固定末腿角长为 $v=1+t$。两个正交角分量给出行列式幅度 $v\sqrt{2-v^2}$。变纬度腿的混合面积项由差值 $D=(a+b)/2-\mu(a,b)$ 给出，即括号内因子。写 $u=T-a$，使 $0\le u\le1$。对正比于 $(a+u)^{-2}$ 的概率权，有 $D=1/2-\mathbb E_a[u]$。沿 $a$ 微分，$\mathbb E_a[u]$ 的导数是 $u$ 与 $-2/(a+u)$ 的协方差，严格为正。两者同为 $u$ 的递增函数，协方差等于两次独立取样中各自差值乘积的期望的一半。故 $D$ 严格下降。另一因子也严格下降，因为其平方是 $1-((1+t)^2-1)^2$。因此 $H$ 从 $1/2$ 严格下降至零，在整个分支上导数为负。

在下端与上端分别展开，得到

$$
\begin{aligned}
\tfrac12-H(t)&=t\log(1/t)-t+O(t^2\log(1/t)),\\
H(t)&=2^{5/4}D(t_0)\sqrt{t_0-t}+O((t_0-t)^{3/2}).
\end{aligned}
$$

这两式给出首阶系数的反演尺度。距 $t=0$ 极端系数的差为 $e\downarrow0$ 时，有 $t\asymp e/\log(1/e)$。距 $t=t_0$ 公共系数的差为 $e$ 时，有 $t_0-t\asymp e^2$。系数与 $C_0$ 的差的符号保留折点支。上述反演先固定等时族的 $t$，再使 Cayley 尺度趋零。

## 从行程时长的二阶项恢复尖点径向比 {#ou-body-intrinsic-tip-length-ratio}

`ARGUED` 在精确等法向角构造中，取正极限纬度 $a,b$，其中 $b=a+1$，且 $t=a/b$ 落在 $(0,\sqrt2-1)$。当连续法向角指定为 $\epsilon$ 时，一次与两次接合路线的共同实际弧长满足

$$
\ell(\epsilon,t)=h\epsilon+\frac{a+b}{2\rho_0}\epsilon^2+O_t(\epsilon^3),\qquad
a+b=\frac{1+t}{1-t}.
$$

中腿的缩放径向位移为 $M(\epsilon)=1+O_t(\epsilon^2)$。射击构造光滑依赖尺度，中腿的参考为经向，故其缩放角向位移为 $O_t(\epsilon)$。一条法向腿的球面纬度余弦律给出，其余弦等于纬度差的余弦，加上端点纬度余弦的乘积乘以角向余弦相对一的缺陷。对此中腿，后一缺陷是 $O_t(\epsilon^4)$。因其规定法向角是 $\epsilon$，法向纬度差为 $\epsilon+O_t(\epsilon^3)$。由径向长度展开，中腿实际长度是 $h\epsilon+O_t(\epsilon^3)$。由实际正交，两条外腿的缩放径向位移均为 $O_t(\epsilon^2)$。它们在缩放法向度量中的极限角向长度各为一，因此在实际长度中给出 $a\epsilon^2/(2\rho_0)$ 和 $b\epsilon^2/(2\rho_0)$ 两项。合并即得展开式。

端点法向钟经 $\epsilon=\arccos(w^{1/3})$ 确定该角。以大的 RH 正零点纵坐标给出 Cayley 重叠时，行程长度为

$$
\ell(\gamma,t)=\frac{h}{\sqrt{12}\gamma}
+\frac{1+t}{24\rho_0(1-t)}\gamma^{-2}+O_t(\gamma^{-3}).
$$

二阶系数严格递增，其导数为 $1/[12\rho_0(1-t)^2]$。弧长报告的绝对误差若为 $\eta$，推得的二阶系数改变量至多为 $\gamma^2\eta$。在所允许的 $t$ 区间的任一紧子区间，若规定标定与公共速度精确，反演误差为 $O(\gamma^2\eta+\gamma^{-1})$。两种竞争折点符号的弧长精确相同。余下符号可由前式的带符号实际输运读数恢复。

## 行程弧长的三阶修正 {#ou-body-intrinsic-tip-cubic-length}

精确等角族也给出弧长反演的首个有限纵坐标偏差。沿用前节记号，展开至三阶得

$$
\ell=h\epsilon+\frac{a+b}{2\rho_0}\epsilon^2+D(t)\epsilon^3+O_t(\epsilon^4),
\qquad D(t)=-\frac h4-\frac{3(a^2+b^2)}{4\rho_0}.
$$

以中腿首端为缩放角坐标原点，以两条外腿的参考方向 $e_1,e_2$ 为基。中腿末端的角坐标写作 $\epsilon V+O_t(\epsilon^2)$。外端点的法向在接合点单位经向上的切投影为

$$
\sin(\lambda_{\rm out}-\lambda_{\rm join})
+\sin\lambda_{\rm join}\cos\lambda_{\rm out}(1-\cos\theta)
=-\epsilon^2/2+O_t(\epsilon^3).
$$

这里 $\lambda$ 是通常的球面纬度，$\theta$ 是单位二球上的角位移。实际正交给出 $\lambda_{\rm out}-\lambda_{\rm join}=O_t(\epsilon^3)$。乘积 $\sin\lambda_{\rm join}\cos\lambda_{\rm out}$ 的极限为 $-1/2$，且 $\theta=\epsilon/\rho_0+O_t(\epsilon^2)$。在中腿首、末端的法向正交条件中比较经向和角向乘积的三阶项，末端的中腿方向取反，得 $V_1=1/2$ 及 $V_2=1/2$。因此规定中腿法向角为 $\epsilon$ 时，缩放经向位移为 $1-\epsilon^2/4+O_t(\epsilon^3)$。中腿的实际角向速度为 $O_t(\epsilon^3)$，故实际长度到三阶为 $h\epsilon(1-\epsilon^2/4)$。

对任一极限缩放纬度 $T\in\{a,b\}$ 的外腿，规定的法向角给出角位移 $\epsilon/\rho(\epsilon T)+O_t(\epsilon^3)$。实际测地线射击使其纬度与 $\epsilon T$ 的差为 $O_t(\epsilon^3)$。实际径向速度为 $\epsilon^3$ 阶，而实际度量中的角向速度为 $\epsilon^2$ 阶，故径向速度首度在四阶影响弧长。因此外腿长度到三阶为 $\epsilon r(\epsilon T)/\rho(\epsilon T)$。展开该比值得 $T\epsilon^2/(2\rho_0)-3T^2\epsilon^3/(4\rho_0)$。

Cayley 角的展开为 $\epsilon=(\gamma^{-1}-5\gamma^{-3}/72)/\sqrt{12}+O(\gamma^{-5})$。所以规一化行程读数 $R_\gamma=\gamma^2(\ell-h/(\sqrt{12}\gamma))$ 满足

$$
R_\gamma=\frac{1+t}{24\rho_0(1-t)}+
\frac{D(t)-5h/6}{12^{3/2}\gamma}+O_t(\gamma^{-2}).
$$

在允许的 $t$ 范围的任一紧子区间，用前两项反演径向比。当弧长误差至多为 $\eta$ 时，径向比误差为 $O(\gamma^2\eta+\gamma^{-2})$。首项导数有正下界，有限纵坐标修正项的导数为 $\gamma^{-1}$ 阶。也可取比值远离一与无穷的两个纵坐标 $\gamma_1,\gamma_2$，以 $(\gamma_2 R_{\gamma_2}-\gamma_1 R_{\gamma_1})/(\gamma_2-\gamma_1)$ 消除该偏差，保留同阶的模型误差与噪声放大。

只读弧长时，噪声项的阶不能改善。由测地线射击方程和外腿的正极限角速度，扣去首阶项并提取主幂后的精确长度对两个参数光滑。它对 $t$ 的导数在任一固定紧子区间有正的上下界。取两个径向比，使它们的间隔为充分小的常数乘 $\min\{1,\gamma^2\eta\}$，它们可给出相同的带噪弧长报告。任一估计器的最坏误差至少为该间隔的一半。

## 一次接合两支在有限法向角下合并 {#ou-body-intrinsic-tip-finite-fold}

法向角非零时，角向腿后置的一次接合折点在移位的径向比处合并。记 $t_0=\sqrt2-1$。在原切触折点的邻域内，$t<t_{\rm c}(\epsilon)$ 时有两个等长方案，等号时有一个，$t>t_{\rm c}(\epsilon)$ 时没有，其中

$$
t_{\rm c}(\epsilon)=t_0+\left(\frac32-2\sqrt2\right)\epsilon+O(\epsilon^2).
$$

记 $S$ 为 $A$ 到 $D$ 的缩放角向弦，以短路线的末腿角向弦 $Q$ 相对于 $S$ 的方向角 $\phi$ 为参数。尺度为零时，法向条件为 $|Q|=|S|\cos\phi=\sqrt2\cos\phi$。实际接合方程解出靠近 $D$ 的折点纬度，规一化的法向方程在 $\phi=0$ 附近解出正角向长度。两式关于各自求解量的导数非零，所以扣除公共径向长度并除以 $\epsilon^2$ 后，竞争路线的长度光滑，首项为 $b\sqrt2\cos\phi/(2\rho_0)$。它在零点的二阶导数严格为负，故最大点位于 $\phi=O(\epsilon)$。在 $\phi=0$ 求值即可取得最大值系数到 $\epsilon$ 阶。

由端点重叠 $\cos^3\epsilon$ 和纬度差 $\epsilon+O(\epsilon^3)$，球面余弦律给出 $|S|=\sqrt2[1-(a+b)\epsilon/2]+O(\epsilon^2)$。当 $\phi=0$ 时首腿趋于经向，末腿法向切投影的经向分量为 $-\epsilon^2|Q|^2/2+O(\epsilon^3)$。首腿从折点出发的经向分量为 $-\epsilon+O(\epsilon^3)$。所以除以尺度平方的法向接合条件为 $|Q|^2-S\cdot Q+\epsilon |Q|^2/2=O(\epsilon^2)$，得到 $|Q|=\sqrt2(1-b\epsilon)+O(\epsilon^2)$。

$A$ 的缩放径向坐标比 $B$ 大 $a\epsilon^2/(8h^2\rho_0^2)+O(\epsilon^3)$，$D$ 的对应坐标比 $C$ 大 $b\epsilon^2/(8h^2\rho_0^2)+O(\epsilon^3)$。两处接合端的实际缩放径向速度均为 $O(\epsilon^3)$，因为中腿的缩放角向速度为 $O(\epsilon)$。在极限纬度 $T$ 积分外腿径向加速度 $\epsilon^2 T|Q|^2/(4h^2\rho_0^2)+O(\epsilon^3)$，即得上述端点位移。同理，竞争折点末腿的缩放径向位移为 $b\epsilon^2/(4h^2\rho_0^2)+O(\epsilon^3)$，这里 $|Q|^2\to2$，首腿的缩放角向速度为 $O(\epsilon)$。用 $h^2=\rho_0^2=1/2$ 和中腿展开式，短路线首腿的缩放径向位移为 $1+(1/4-b)\epsilon^2+O(\epsilon^3)$。因此竞争路线最大弧长的三阶系数为 $h(1/4-b)-3\sqrt2 b^2/(4\rho_0)$。

减去三腿路线长度并除以 $\epsilon^2$，在 $\epsilon=0$ 得 $b(t_0-t)/(2\rho_0)$，在 $t=t_0$ 的 $t$ 导数为 $-b/(2\rho_0)$。该点的 $\epsilon$ 导数为 $h(1/2-b)-3[(\sqrt2-1)b^2-a^2]/(4\rho_0)$。在 $t=t_0$，方括号等于 $1/\sqrt2$，且 $b=1+1/\sqrt2$。由隐函数定理得到所述移位。长度关于 $\phi$ 严格凹，过最大值时局部解数依次为二、一、零。该式适用于角向腿后置。

## 移位阈值下方的实际输运可区分两支折点 {#ou-body-intrinsic-tip-fold-branch}

记 $\Delta=t_{\rm c}(\epsilon)-t>0$，用同一个端点法向轴读取两条竞争路线。设 $\gamma$ 为固定 Cayley 尺度的正纵坐标，$D_0=(a+b)/2-ab\log(b/a)$ 在 $t=t_0$ 处取值。两支的实际输运读数差满足

$$
\gamma^2|\chi_+-\chi_-|
=\frac{2^{1/4}D_0}{3\sqrt3}\sqrt{\Delta}\,[1+O(\epsilon+\Delta)].
$$

在折叠邻域中，当 $\epsilon,\Delta\downarrow0$ 时该式一致成立。两支实际行程弧长精确相同，一次接合的法向球面横向读数均为零。

记 $F(t,\epsilon,\phi)$ 为短路线弧长减长路线弧长后除以 $\epsilon^2$，记其最大值为 $m(t,\epsilon)$。记 $b_0=b$ 在 $t=t_0$ 处的值，则 $m=[b_0/(2\rho_0)+O(\epsilon+\Delta)]\Delta$。在最大点 $\phi_m$ 附近，带积分余项的 Taylor 展开给出 $F=m-A(\phi-\phi_m)^2$，其中 $A$ 光滑且为正，极限值为 $b_0\sqrt2/(4\rho_0)$。取光滑坐标 $v=\sqrt A(\phi-\phi_m)$，两根便为 $v=\pm\sqrt m$。

规一化实际读数 $\gamma^2\chi$ 在这些坐标下光滑。局部输运方程对射击参数光滑，闭环线性项消去，故可提取尺度平方。在极限折点，读数的 $\phi$ 导数绝对值为 $D_0/(6\sqrt3)$。确实，在零尺度的等长曲线上，角向面积因子为 $2\cos\phi\sin\phi$，且折叠点的 $dt/d\phi=0$。沿该曲线带符号的实际输运系数给出所求导数。两根的读数相减消去偶数项，留下关于 $\sqrt m$ 的线性项，余项 $O(m^{3/2})$。于是得到所述展开。

在上述邻域内固定已标定的 $t$，每个报告可有至多 $\eta$ 的加性误差时，保证报告不同恰要求 $2\eta<|\chi_+-\chi_-|$。因此给定精度下，径向比需与移位阈值保持 $\gamma^4\eta^2$ 量级的间隔。

## 共同总时长与三条腿的换钟 {#ou-body-intrinsic-tip-clock-retiming}

平面太极 S 弧律在同一个欧氏速率下相加两段精确的半长。尖点等角实验的三条法向腿各占相同的法向时长份额，采用规定的法向短弧钟或可加的对数重叠钟都如此。在固定实际速度下，三腿实际时长正比于

$$
\frac{a\epsilon^2}{2\rho_0}+O_t(\epsilon^3),\qquad
h\epsilon+O_t(\epsilon^3),\qquad
\frac{b\epsilon^2}{2\rho_0}+O_t(\epsilon^3).
$$

考虑在单位区间上递增、绝对连续且导数本质下确界为正的换钟，要求两种规一化钟的腿边界对应。把导数的本质上确界除以下确界，定义为速率比。分区间积分可知，速率比至少为各区间平均斜率的最大比。分段仿射换钟取得等号。因此固定 $t$ 时，最小速率比为

$$
\frac{2h\rho_0}{a\epsilon}+O_t(1)
=\frac{\sqrt{12}}{a}\gamma+O_t(1).
$$

换钟与逆换钟的最小对称双 Lipschitz 界，首项为上述首项的三分之一。最大平均斜率趋于三，最小平均斜率为 $3a\epsilon/(2h\rho_0)+O_t(\epsilon^2)$。因此两条路线的端点实际时长和法向时长可以分别精确共报，而对应行程内的钟需要越来越大的速率差。[平面 S 弧等长律](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-2)

## 靠近折叠阈值时的有理门分辨尺度 {#ou-body-intrinsic-tip-fold-gates}

将两个闭环实际输运算子搬入同一组腰部切向登记坐标。使用共同取向，便可读取上一比较中的规一化坐标差。对充分小的正 $\Delta=t_{\rm c}(\epsilon)-t$，它的量级为 $\gamma^{-2}\sqrt\Delta$。

使用原生门和一个有理连接门的腰部稳定子构造，把两种旋转编译到该精度的字长为 $O(\log\gamma+\log(1/\Delta))$。沿用四阶输运比较的谱隙逼近，把算子目标误差设为充分小的常数乘 $\gamma^{-2}\sqrt\Delta$。每个反对称读数的改变量至多为该算子误差，故编译后的读数差保留符号。

反过来，记 $n,m$ 分别为两个字的原生字母数最大值与连接字母数最大值。在精确腰部登记中，每个矩阵元的分母整除 $4^n25^m$。反对称读数差若不为零，绝对值便至少为 $1/(2\cdot4^n25^m)$。要使非零信号的相对误差至多为一半，必须有

$$
n\log4+m\log25\ \ge\ 2\log\gamma+\tfrac12\log(1/\Delta)+O(1).
$$

若两个坐标探针以共同整数幅度 $H$ 表示，整值输出使同一读数差落在 $(2H)^{-1}\mathbb Z$。所以整数模方至少为 $\Omega(\gamma^4/\Delta)$。固定原生门字母表的规一化读数差只有有限多种，离折叠点任意近时，仅用这些坐标读数无法维持相对精度。[双侧有理旋子门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4)

## 公共速度未知时由两种时长恢复径向比 {#ou-body-intrinsic-tip-unknown-speed}

在实际静态乘积时空中，记 $\mathcal T$ 和 $\tau$ 分别为以同一恒定实际速度 $v$ 行进的坐标时长和固有时长，光速记为 $c$。同时测量两种钟可恢复实际路径长度

$$
\ell=c\sqrt{\mathcal T^2-\tau^2}.
$$

把径向比限制在允许区间中具有非空内部的紧子区间。速度 $v\in[v_*,2v_*]$ 未知，其中 $0<v_*\le c/4$。两只钟的读数均可有至多 $\eta$ 的加性误差。给定充分大的 Cayley 纵坐标 $\gamma$，从两钟估计径向比的确定性极小极大误差量级为

$$
\min\{1,\gamma^2 c^2\eta/v_*\}.
$$

常数对上述速度范围一致。为得上界，取估计长度平方的非负部分再开方，用区间上精确单调的弧长图反演。两时长的平方差乘 $c^2$ 后，误差至多为 $c^2[2(\mathcal T+\tau)\eta+2\eta^2]$。除以真长度，当 $\gamma^2 c^2\eta/v_*$ 较小时得到 $O(c^2\eta/v_*)$ 的误差。精确弧长对径向比的导数有正的上下界倍数乘 $\gamma^{-2}$，故得所述误差阶。超过此误差范围时，用径向比区间直径作界。

为得下界，取两个径向比，使间隔为充分小的常数乘 $\min\{1,\gamma^2 c^2\eta/v_*\}$。先为第一条选择内部速度，再按两长度的比值定第二条的速度，保持同一 $\mathcal T$。因两长度仅在二阶相异，$\gamma$ 充分大时两个速度均留在给定范围。两固有时长之差等于两长度平方之差除以 $c^2$ 和固有时长之和的乘积。相同的坐标时长和 $2v_*\le c/2$ 使此差至多为弧长差的 $O(v_*/c^2)$ 倍，所以两者的带噪固有时报告可以相同。任一估计器在其中一例中至少产生所选径向比间隔一半的误差。速度精确已知时，坐标钟单独给出 $\ell=v\mathcal T$。上述损失来自低速时联合推断速度与长度。

## 法向重叠标定带噪时的弧长反演 {#ou-body-intrinsic-tip-noisy-overlap}

允许真实法向角在由 Cayley 标定给出的小尺度附近的连续带 $[\epsilon_0,2\epsilon_0]$ 内变化。正端点重叠 $w=\cos^3\epsilon$ 和实际弧长的报告误差分别至多为 $\eta_w$ 和 $\eta_\ell$。径向比限制在允许开区间内有非空内部的固定紧子区间时，联合观测的确定性极小极大误差量级为

$$
\min\{1,\epsilon_0^{-2}\eta_\ell+\epsilon_0^{-3}\eta_w\}.
$$

在该带内，光滑精确弧长满足 $\partial_t\ell\asymp\epsilon_0^2$ 和 $\partial_\epsilon\ell\asymp1$。重叠的导数满足 $-\partial_\epsilon w\asymp\epsilon_0$。把报告重叠截到带内并反演法向角，再用相应的精确单调弧长图。角误差为 $O(\eta_w/\epsilon_0)$，引起的弧长误差也为 $O(\eta_w/\epsilon_0)$。反演弧长得上界，误差大时以区间直径作界。

为得弧长噪声下界，固定重叠，使径向比变化充分小的常数乘 $\min\{1,\epsilon_0^{-2}\eta_\ell\}$。为得重叠噪声下界，在带的中部用隐函数定理保持弧长固定。此时角对径向比的导数为 $\epsilon_0^2$ 阶，故重叠差至多为常数乘 $\epsilon_0^3$ 与径向比差的乘积。让径向比变化充分小的常数乘 $\min\{1,\epsilon_0^{-3}\eta_w\}$，可得相同的联合报告。两下界的较大者与其和同阶。

尺度 $\epsilon_0\asymp\gamma^{-1}$ 时，读重叠引起的噪声放大为 $\gamma^3$ 阶，直接读角则为 $\gamma^2$ 阶。这里比较两种标定仪器在连续邻域的误差。若提供精确纵坐标编号，前面的固定标定反演仍适用。

## 固定法向大圆上的有理标定 {#ou-body-intrinsic-tip-rational-overlap}

沿用上一实验的连续标定带，要求末端法向是在固定登记坐标平面的大圆上的精确有理单位向量。令报告重叠为它与该轴的内积。对充分小的 $\delta>0$，若要在整条带上把重叠误差控制在 $\epsilon_0^3\delta$ 以内，最小的最坏情况本原公分母量级为

$$
\epsilon_0^{-2}\delta^{-2}.
$$

记真实的端点法向夹角为 $\theta$，其中 $\cos\theta=w$，设 $\beta=\cot(\theta/2)$。该半角倒参数取值区间的宽度与端点均为 $\epsilon_0^{-1}$ 阶。重叠是 $(\beta^2-1)/(\beta^2+1)$，对 $\beta$ 的导数为 $\epsilon_0^3$ 阶。因此所需重叠精度等价于在常数倍 $\delta$ 内逼近 $\beta$。为得上界，取 $p$ 为 $\delta^{-1}$ 阶，将 $p\beta$ 取最近整数得到有理数 $q/p$。对应有理单位向量的坐标为 $(q^2-p^2,2pq)/(q^2+p^2)$。约分只会减小公分母，所以它至多为 $\epsilon_0^{-2}\delta^{-2}$ 阶。

为得下界，在半角参数区间内部取一个整数，选比该整数大充分大常数乘 $\delta$ 的目标。精度合格的近似值严格高于整数，且距整数在常数倍 $\delta$ 内。既约分数 $q/p$ 严格高于整数时差至少为 $1/p$，所以 $p$ 至少为 $\delta^{-1}$ 的常数倍，分子为 $p/\epsilon_0$ 阶。对既约参数，三个整数 $q^2-p^2,2pq,q^2+p^2$ 的公因数至多为二，故本原公分母有上述下界。在这个单平面编码中，本原整数模方等于公分母的平方。该界对标定误差的连续带一致，单个已知纵坐标可有更小的分母。

## 使用全部三个角向坐标的有理标定 {#ou-body-intrinsic-tip-rational-sphere}

允许末端法向取在整个有理单位三球面上，只读取它与登记轴的重叠。在同一条带和同一重叠误差上限 $\epsilon_0^3\delta$ 下，最小的最坏情况本原分母量级为

$$
\max\{\epsilon_0^{-2},\epsilon_0^{-1}\delta^{-1}\}.
$$

将报告重叠写为 $1-k/D$。取奇数 $k$ 为 $\max\{1,\epsilon_0/\delta\}$ 阶，并在距 $k/(1-w)$ 的固定常数范围内选择整数 $D$。当 $D$ 遍历四个相邻整数时，对应余数遍历四种奇数类，故可取 $k(2D-k)\not\equiv7\pmod8$。正整数 $k(2D-k)$ 为奇数，Legendre 三平方定理将其写成整数坐标的 $x^2+y^2+z^2$。单位四元数 $(D-k,x,y,z)/D$ 给出所需有理重叠。舍入误差为 $O(\epsilon_0^4/k)$，调整 $k$ 的量级常数即达到要求。这里用到克利福德—霍普夫构造的同一单位四元数载体及其全部三个虚坐标。[克利福德—霍普夫载体](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1)

反过来，带内的 $1-w$ 为 $\epsilon_0^2$ 阶，故精度合格且不同于一的有理重叠，其本原分母 $D$ 至少为 $\epsilon_0^{-2}$ 阶。为得第二个下界，取 $\epsilon_0^{-2}$ 阶的整数 $D_0$，使 $w_0=1-1/D_0$ 在带的内部，并取比 $w_0$ 高 $2\epsilon_0^3\delta$ 的目标 $w$。任一合格的有理重叠与 $w_0$ 相异且距离不超过 $3\epsilon_0^3\delta$。分母为 $D,D_0$ 的不同分数距离至少为 $1/(DD_0)$，因此 $D$ 至少为 $\epsilon_0^{-1}\delta^{-1}$ 阶。两项下界均约束已登记的标量重叠，允许其余三个坐标自由取值。

## 两个纵坐标的坐标钟消去未知共同速度 {#ou-body-intrinsic-tip-two-ordinate-speed}

在 $[\epsilon_0,2\epsilon_0]$ 内两个已知的不同角 $\epsilon_1,\epsilon_2$ 上，重复实际等角实验，使用相同的未知恒速 $v\in[v_*,2v_*]$。只用两个坐标时长 $\mathcal T_i=\ell(\epsilon_i,t)/v$，每个报告误差至多为 $\eta$。当径向比限制在有非空内部的固定紧区间时，确定性极小极大误差量级为

$$
\min\left\{1,\frac{v_*\eta}{\epsilon_0|\epsilon_2-\epsilon_1|}\right\}.
$$

记 $F(\epsilon,t)=\ell(\epsilon,t)/\epsilon$，$A(t)=(a+b)/(2\rho_0)$。精确的规一化时长比为 $R=\epsilon_1\mathcal T_2/(\epsilon_2\mathcal T_1)=F(\epsilon_2,t)/F(\epsilon_1,t)$。其对数关于 $t$ 的导数等于两个 $\partial_t\log F$ 的差。混合导数 $\partial_\epsilon\partial_t\log F$ 为 $A'(t)/h+O(\epsilon_0)$，有正的常数上下界。故 $|\partial_t R|\asymp|\epsilon_2-\epsilon_1|$，两角任意接近时仍一致。小报告误差使 $R$ 改变 $O(v_*\eta/\epsilon_0)$。用精确单调逆并截到允许区间即得上界。

为得下界，选两个径向比并调速度使 $\mathcal T_1$ 相同。可以从内部速度开始，因为第一个角的长度比为 $1+O(\epsilon_0)$。两例的 $\mathcal T_2$ 之差至多为常数乘 $\epsilon_0|\epsilon_2-\epsilon_1|/v_*$ 再乘径向比差。因此在径向比相差充分小的常数乘上述误差阶时，两时长报告可以相同。

对量级为 $\gamma$ 且彼此可比的两个正 Cayley 纵坐标 $\gamma_1,\gamma_2$，分母尺度为 $\epsilon_0|\epsilon_2-\epsilon_1|\asymp|\gamma_2-\gamma_1|/\gamma^3$。这由精确 Cayley 角的导数得到。取相隔 $\gamma$ 的常数比例的两个纵坐标，无需测固有时即可给出 $\min\{1,v_*\eta\gamma^2\}$ 阶误差。
