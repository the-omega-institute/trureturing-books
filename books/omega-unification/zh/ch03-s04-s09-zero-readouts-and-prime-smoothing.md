# C.9 零点谱读数与素数平滑

[有理直角三角形的标架输运](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias)给出一对可以比较的路径。若将它们的输运差转换为时延，配对零点便可探测该差值。素数一侧的问题是，观测窗口的宽度如何影响可恢复的读数。有关素数幂的局部恢复与扫描速度的标定，见[素数幂跳跃的时钟标定](ch03-s04-s09-s01-prime-jump-calibration.md)。

## C.9.1 配对零点探针能读出这个三角形的输运差吗？ {#readout-ou-native-right-frame-rh-clock}

`MODEL` 比较同一个有理三角形上的平坦输运与圆球 Levi-Civita 输运。仪器若能把完整相对标架的主旋转角 $\Phi\geq0$ 转换为时钟滞后 $g\Phi$，$g>0$ 为固定增益，则可用成对的黎曼零点探测其幅度。平坦情形 $\Phi=0$。在 $\lambda=1/2$ 的圆球情形，三角形所在大二球的[球面超额](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)给出 $\tan(\Phi/2)=\tan^2(a/2)=1/n^2$，因此

$$
\Phi=2\arctan(n^{-2}),\qquad E=3-\operatorname{tr}H=\frac4{n^4+1}.
$$

由 [@thm-ou-ch03-imported-rh]，以本章中心泊松谱给出独立读数，单次点击概率为 $u=(1-F_\eta(g\Phi))/2$。平坦时永不点击，圆球情形在每个固定 $n$ 的点击概率都为正。令 $0<\alpha<1$ 为允许的漏检概率。由全谱尖点 $1-F_\eta(t)\sim c_\eta|t|\log(1/|t|)$，所需独立读出数满足

$$
M_{\rm full}\sim\frac{\log(1/\alpha)}{2g c_\eta}\frac{n^2}{\log n}.
$$

若在有正质量的固定带宽内重新归一化，记该谱二阶矩为 $V_B>0$，则 $u\sim V_Bg^2/n^4$，所需次数渐近于 $n^4\log(1/\alpha)/(V_Bg^2)$。这些公式均由无点击概率 $(1-u)^M$ 得到。

这对路线也能读出零点间距。 `MODEL / ARGUED` 在固定的原生四面体坐标 $i,j,k$ 中，对每个正纵标 $\gamma$ 取 $a=2\arctan(1/(2\gamma))$，比较 $1\to e^{ai}\to e^{ai}e^{aj}$ 与同端点的直接短弧。在每对纵标各自的两次实验中，三根有向正交指针共用同一副初始装架，每根指针按原生四面体旋转配准。把各高度的三根角差除以本高度的完整输运角，取所有报告中的最大值，再对这副共用装架取最小，记为 $M$。引入的临界线定理 [@thm-ou-ch03-imported-rh] 给出非平凡零点 $1/2+i\gamma$。该定理也满足 Carneiro、Chandee 与 Milinovich 的文献估计 $S(t)=O(\log t/\log\log t)$ 所需的 RH 条件，其中 $\pi S(t)$ 是 ζ 在临界线上的辐角。将这个文献估计代入黎曼–冯·曼戈尔特计数公式，得纵标窗 $[T,2T]$ 中相邻零点的最大间距为 $O(1/\log\log T)$。[辐角界](https://doi.org/10.1007/s00208-012-0876-z)直接路线的两根水平指针在短窗内的轴漂移正好读出两倍间距，归一误差为 $O(T^{-1})$。相邻差求和时内点相消，故按重数排列的相邻零点对上，$M$ 的均值渐近于 $4\pi/\log T$。在第 6709 和 6710 个正零点上，区间计算给出 $0.0753969964<M<0.0753971993$，两倍纵标差约为 $0.07539699545$。[球冠下界、中点装架与局部两点统计](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7365217101)

另一种仪器先把标架比较写成一个经典比特。在三个正交单位切向量 $v$ 中等概率选一个，以 $(1-v\cdot Hv)/2$ 为点击概率，平均恰为 $E/6$。再将这个比特送入[固定增益的算术通道](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-rh-binary-transport)，其条件传输概率为 $r(g)=(1-F_\eta(g))/2$。每次使用新制备的独立试次时，圆球相对平坦的最终点击概率为 $2r(g)/[3(n^4+1)]$，漏检预算要求的次数渐近于 $3n^4\log(1/\alpha)/(2r(g))$。直接读取输运角与只能读取已测比特，对应不同的物理接口。

若要用算术读出恢复门序 $91\to5005$ 的两段钟量差，可沿用该模型的两条固定单位投影轴，并检验标定相位的覆盖。令 $E_D(r)$ 为[全相位圆上的双标量钟量误差](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-hopf-clock-equivalence)，每条标量的误差限为 $r$。设圆上每个相位与某个经标定的源相位相距至多 $\delta\in[0,\pi]$，实际读出与对应的理想读出逐坐标相差至多 $\epsilon$，实际钟值与标定钟 $G$ 相差至多 $\beta$，其中 $\epsilon,\beta\ge0$。记 $j_\delta=2\sin(\delta/2)$、$KL=\max|G'|$。每条读数的实际有界噪声限为 $\eta\ge\epsilon+j_\delta$ 时，同一绝对钟量损失的极小极大误差 $Q$ 满足

$$
\max\{0,E_D(\eta-\epsilon-j_\delta)-\beta-KL\delta\}
\ \le Q\le E_D(\eta+\epsilon)+\beta.
$$

上界取扩张后的理想兼容钟量范围的中点。下界把理想同报告的两端移到可用相位。把覆盖弦距与读出偏差计入误差预算后，实际两端仍可共享报告。由临界线定理，正高度 $\gamma$ 的零点为 $1/2+i\gamma$，其原始凯莱相位为 $2\arctan(1/(2\gamma))$。高度窗 $[A,A+W]$（$A>0$）内的相位落在长度 $\ell\le W/(A^2+1/4)$ 且 $\ell<\pi$ 的弧内。加上统一的相位偏移后，覆盖半径仍至少为 $\pi-\ell/2>\pi/2$。因此用该相位恢复全圆钟量，仍须另行建立覆盖与标定。 [零窗相位覆盖与钟量误差](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7281519807)

怎样让这一极小标架角在显式公式中选中一个确定的素数？改用[四中心的素数频率过滤](ch03-s04-s04-prime-frequency-clock-filters.md)，沿用其频率 $\omega$、半宽 $h=\omega/2$ 与有标签的接受规则。`MODEL` 设接受后的相位读出使用已知载频与标架角的和 $t=\omega+g_n\Phi$。给每个三角形取

$$
g_n=\frac{\omega}{2\arctan(n^{-2})}\sim\frac{\omega n^2}{2}.
$$

平坦时读出位于 $t=\omega$，其傅里叶窗口没有素数幂。圆球时读出位于 $t=2\omega$，窗口只含 $\log2$。两种制备共用同一个接受规则，故既有全谱归一化和光滑背景的界可同时使用。反过来，要使上端点越过 $\log2$ 而使素数二获得非零权重，必须满足 $g_n\Phi>\log2-h-\omega>0$。因此把这个固定的素数项引入窗口，本身就需要至少与 $n^2$ 同阶的增益。

取接受记录的实统计量 $T=(\cos(t\Gamma)-\sqrt3\sin(t\Gamma))/2$，其绝对值至多为一。既有证书给出平坦时 $|\mathbb E T|<1.09\cdot10^{-8}$，圆球时 $\mathbb E T\geq(0.01069+\sqrt3\cdot0.01853)/2$。两者相差大于 $0.02139$。把阈值放在两个保守界限的中点，按 Hoeffding 不等式，$\lceil8\log(1/\alpha)/0.02139^2\rceil$ 次独立接受读出足以使任一候选的误判概率至多为 $\alpha$。获得这些已接受样本所需的原始制备次数是随机量，期望等于接受读出数除以约 $3.853\cdot10^{-11}$ 的接受率。所得采样界与弧长无关，代价体现在增益和接受率上。 在总弧长固定的另一组制备中，前两档零点均方同读，第三档之差大于 $0.01134$。移到 $\log2$ 的归一素数窗则已有大于 $0.0120$ 的差。见[固定总弧长的推导](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-fixed-arc-prime-background).

若两路到达同一点、钟时也已校准为相等，固定增益的素数探针还能分辨输运吗？取《量子几何》§29.5 的球面直角弧面体，令步长为 $\epsilon=2\arctan(1/(2h))$，$h\ge1/2$。两路 $AC$ 与 $ABC$ 采用同一起始旋子的水平霍普夫提升。 `MODEL` 假定可重复制备终态，用同一有向标架登记霍普夫方向，并把带符号的内积 $x$ 编为时延 $s(x)$。谱试次独立于弧面体的尺度 $h$，且保留正负零点纵标。[球面直角弧面体](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/zh/ch34-s04-infinitesimal-trihedron.md?plain=1#L23)

`ARGUED` 写 $H_v(q)=qv\bar q$。原生地址 $30030,1$ 分别以 $u=(1+i+j+k)/2$ 与 $\bar u=-u^2$ 共轭。$u$ 循环置换 $i\mapsto j\mapsto k\mapsto i$，所以撤销已知的输出旋转后，同一个 $H_i$ 读出在这两个设置下分别给出 $H_k,H_j$。设 $q_D,q_B$ 为直达和折行的终态。由 $q_B=q_De^{i\theta}$，相对于直达终态的两项对比 $(H_j(q_D)\cdot H_j(q_B),H_k(q_D)\cdot H_j(q_B))$ 为 $(\cos 2\theta,\sin 2\theta)$。这是因为 $e^{i\theta}je^{-i\theta}=j\cos 2\theta+k\sin 2\theta$，而两个参照方向正交。直达参照为 $(1,0)$。[64 卦门目录](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L263) · [已校准的霍普夫方向](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-four-native-hopf-gain)

要定出 $\theta$ 的符号，取弧面体的有向基为 $(k,i,j)$，记 $p=\cos(\epsilon/2)$、$r=\sin(\epsilon/2)$、$z=p-rj$、$w=p+rk$。$H_i$ 将 $z,1,w$ 依次送到 $A,B,C$，且这两段短弧水平，因此可取 $q_B=w$。从 $X$ 到 $Y$ 的短弧用左乘旋子 $(1-YX)/\sqrt{2(1+X\cdot Y)}$ 提升。旋转轴垂直于沿途基方向，故提升速度的体坐标 $i$ 分量为零。代入 $q_D=(1-CA)z/\sqrt{2(1+A\cdot C)}$，用 $\bar w(1-CA)z=2(p^2-ir^2)$ 得

$$
\bar q_Dq_B=\frac{p^2+ir^2}{\sqrt{p^4+r^4}},\qquad
\theta=\arctan\frac{1}{4h^2}.
$$

共同起始旋子换相只将两终态同右乘一个 $i$ 轴相位，对比值保持不变。折行与直达对比向量的距离为 $2\sin\theta=2/\sqrt{16h^4+1}$。

现在让固定的窗始终覆盖 $\log 2$。令 $L=\log 2$、$g=\log(3/2)/16$、$d=6g$、$Y=16\pi/L$、$A_2=L/\sqrt2$，取 $s(x)=L+d/2+gx$。记 $T_a(v)=(1-|v|/a)_+/a$，其角频率傅里叶变换为 $w_a(v)=(\sin(av/2)/(av/2))^2$，在零处取 $1$。用全谱中心泊松律，每枚带重数的正负零点纵标 $\gamma$ 的概率为 $1/[S(\gamma^2+1/4)]$，其中 $S=\sum_\gamma(\gamma^2+1/4)^{-1}$。取 $M=1/4+2Y^2+8/d^2$。在 $|\gamma|\le Q$ 时给相位余弦乘以权重 $(\gamma^2+1/4)w_d(\gamma-Y)w_g(\gamma-Y)/M$，超出截止时记零。权重在 $[0,1]$ 内，因为 $\gamma^2\le 2Y^2+2(\gamma-Y)^2$ 且 $v^2 w_d(v)\le4/d^2$。记所得期望为

$$
R_Q(x)=\frac{1}{MS}\sum_{|\gamma|\le Q}
w_d(\gamma-Y)w_g(\gamma-Y)\cos\bigl(s(x)(\gamma-Y)\bigr).
$$

`ARGUED` 对每个 $Q\ge4096$，包括 $Q=\infty$，$R_Q$ 在 $[-2,2]$ 的割线斜率均属于 $[c,3c]$，其中 $c=gA_2/(2d^2MS)>0$。经典 RH 把实际零点写成 $1/2+i\gamma$。将正时延显式公式乘去泊松归一化后，以 $(T_d*T_g)(u-s)e^{-iYu}$ 作检验并取实部，得到 $MS R_\infty$。三角窗的公式可先用光滑逼近，再用 $w_d(v)=O(|v|^{-2})$ 与零点计数控制谱和。对 $|x|\le2$，平滑内层的窗心 $s(x)-v$（$|v|\le g$）位于 $[L,L+d]$，支撑并集 $[L-d,L+2d]$ 在 $(\log(3/2),\log3)$ 内。唯一的素数幂项是 $-A_2 T_d(L-(s-v))$，因 $\cos(YL)=1$，其时延斜率为 $A_2/d^2$。再对 $T_g(v)$ 取平均保留此斜率。背景为 $B(u)=e^{u/2}-e^{-u/2}/(e^{2u}-1)$。在此支撑上 $|B|<2, |B'|<4$，故在三角窗两半分别分部积分，得到背景时延斜率的绝对值至多 $(8+8d)/(Yd^2)<A_2/(3d^2)$。[正时延显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [经典 RH 的冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [冻结的积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)

截尾也保留斜率。令 $\rho_Q=1-Y/Q$，则在省略的纵标上 $|\gamma-Y|\ge\rho_Q|\gamma|$，两个平方 sinc 窗给时延导数的每项上界 $16/(d^2g^2|\gamma-Y|^3)$。对正零点使用 $N_+(u)\le u\log u$（$u\ge4096$）分部求和，再计入负零点，归一化前省略的导数至多为

$$
\frac{32}{d^2g^2\rho_Q^3 Q^2}\left(\frac32\log Q+\frac34\right)
<\frac{A_2}{8d^2}.
$$

该界随 $Q\ge4096$ 递减，在 $4096$ 处可用 $Y<73$、$g>0.025$、$A_2>0.48$、$\log4096<8.4$ 验证。相同的可和上界也允许逐项求导。背景与截尾误差合计不到素数项斜率的一半，乘 $g/(MS)$ 即得所述割线界。[零点计数，推论 1.2](https://arxiv.org/abs/2107.06506) 对原生 $q=i$ 的受控重置，恒等与共轭循环的输入为 $+1,-1$，故均值间隔 $\Delta_Q=R_Q(1)-R_Q(-1)\ge2c$；[有限制备的损失、锐方差常数与误差预算](appendix-a-native-gate-calibration-and-clocks.md#ou-native-cycle-rh-loss)给出完整推导及 $1/100000<c$ 的保守有理界。

把 $R_Q$ 分别用于两项对比，任意几何高度 $h\le H$ 的两路期望向量相距至少 $2c/\sqrt{16H^4+1}$。若 $h$ 取实际零点高度，经典 RH 给出上述步长所用的凯莱角。整个高度带可共用同一算术截止和同一时延增益。实际仪器还需给出从带符号内积到时延的校准，以及足以分辨该间隔的读数精度。

沿用同一对标定方向。零 $\pi$ S 弧与外半圆按给定恒速走完的时间相等。取 $R=1$，水平搬运后的两旋子相差右乘 $-i$，所以对比值为 $(-1,0)$，两组期望读数至少相差 $2c$。单独读取正弦坐标时，两路都给零。在用实际非平凡零点的凯莱模 $R=|(\rho-1)/\rho|$ 标定位置图时，经典 RH 给出 $R=1$。若改用 S 弧的切向和带符号位置来估计弧长，把位置编码成 $R_Q$ 的时延输入，则弱标尺读数的首项灵敏度由实际镜像位置之间的割线决定。[等钟 S 弧与水平相位](https://github.com/the-omega-institute/trureturing-books/blob/946a4eb9a37cd97acc89b14d0ee911121d817e27/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L105) · [弱标尺读数与素数窗尾项](appendix-c.md#ou-prime-sarc-weak-ruler)

**右角折线的两种取向。** `MODEL` 在等对数时钟的球面模型上，固定有序单位端点方向 $A,C$，使 $w=A\cdot C\in(0,1)$。最短直达弧和两种等腿右角折线的终点、对数时钟都相同。短等腿右角折线的弯点 $B$ 满足 $A\cdot B=B\cdot C=\sqrt w$，因为在 $B$ 点两切向的内积为零。仅有两个可能的弯点

$$
B_\pm=\frac{\sqrt w(A+C)\pm A\times C}{1+w}.
$$

在 $\operatorname{span}(A,C)$ 中的投影固定两个内积，单位模长条件确定方向相反的两个法向分量。直达角 $c$ 和腿角 $a$ 满足球面直角三角形恒等式 $\cos c=\cos^2 a=w$，故时钟 $T(a)=-K\log\cos a$（$K>0$）的读数相等。

容许不等腿时，余弦对比仍能恢复固定总钟时的无序分配，其反演误差在等分附近按读数误差的平方根增长。[不等腿的相位与反演误差](appendix-c.md#ou-unequal-fold-clock-minimax) [共同总时长下的弦距推导](appendix-a-arc-body-taiji-subarc-clocks.md#ou-fold-common-duration-chord)

`ARGUED` 按登记标架中的相位符号标记两个弯点。从共同起点水平提升，相对于直达路线的两个折线旋子端点相位为 $\pm\theta$，有向球面超角公式给出

$$
\tan\theta=\frac{1-w}{1+2\sqrt w+w}=\frac{1-\sqrt w}{1+\sqrt w}.
$$

因此上文已构造的原生对比平面含有 $(1,0)$ 与 $(\cos2\theta,\pm\sin2\theta)$。只用登记后的正弦读数即可区分三者。其最小间隔为 $B_0=\sin2\theta=(1-w)/(1+w)$，确定性的标量误差阈值为严格小于 $B_0/2$。三点的相邻正弦读数相隔 $B_0$，在阈值等号处的中点造成歧义。

在两项对比的所有单位线性组合中，该阈值最优。由反射及输出变号的对称性，可取投影系数 $(\cos\phi,\sin\phi)$，其中 $0\le\phi\le\pi/2$。三项得分减去公共项 $\cos2\theta\cos\phi$ 后为 $u,v,-v$，其中 $u=(1-\cos2\theta)\cos\phi$、$v=B_0\sin\phi$。若 $v\ge u$，最小间隔为 $v-u\le B_0$。若 $v\le u$，最小间隔为 $\min(u-v,2v)\le2(1-\cos2\theta)/3<B_0$。正弦达到 $B_0$。把这些得分输入上文固定的费耶尔读数，在 $Q\ge4096$ 时，各相邻间隔至少保留因子 $c$，故经过通道后严格小于 $c B_0/2$ 的得分误差仍可判定路线。用共同的时钟时间 $T$ 表示，原标量误差半径就是 $\tfrac12\tanh(T/(2K))$。这里沿用前一实验的登记参考向量和标定后的时滞控制。

**一对固定算术时滞。** 沿用共同起点的水平提升端点，并设可以制备直达旋子参考 $q_D$。《Omega 数学》第四章射影比较取归一内积的平方。按时间顺序执行地址 $1,1001,1$ 的原生门字，其作用为 $q\mapsto-q u$，其中 $u=(1+i+j+k)/2$，因为左乘积为 $\bar u^3=-1$，右乘积为 $\bar u u\bar u=\bar u$。因此 $q_D$ 原生轨道上的一个参考射线为 $q_D u$。

在圆单位旋子模型上，把该射线与 $q_D e^{i\beta}$ 比较，所得保真度为

$$
p(\beta)=\left(\frac{\cos\beta+\sin\beta}{2}\right)^2=\frac{1+\sin2\beta}{4}.
$$

所以登记后的直达及反射折线三种相位 $0,\pm\theta$ 给出等间隔的概率，间隔为 $\sin2\theta/4$。对有理相位代理，可用同一个准确的齐次有理保真度公式。八个卦体对角参考射线都给出带符号的正弦项，且间隔相同，四个坐标轴参考则给出偶保真度或恒为零的读数。

`MODEL` 令比较器产生点击概率为 $p$ 的一位比特。点击时用上文已给出的时滞 $s(2)$，未点击时用 $s(-2)$。独立于比较比特抽取谱样本，保持同一个接受权重及截止 $Q\ge4096$。所得数值得分的期望为

$$
\mathcal{R}(p)=R_Q(-2)+[R_Q(2)-R_Q(-2)]p.
$$

`ARGUED` 记 $D_Q=R_Q(2)-R_Q(-2)\ge4c$。三条等钟路线的得分期望间隔恰为 $D_Q\sin2\theta/4$。相同半径的绝对报告误差闭区间彼此不交，当且仅当该半径严格小于 $D_Q\sin2\theta/8$。由 $R_Q$ 的单调性，这对固定时滞在可用区间 $[-2,2]$ 的所有两设置选择中取得最大期望间隔。若有理射影保真度可由旋子坐标计算，还可对其约分后的分母作均匀整数抽样，精确生成此比特。物理实验需要可重复制备的直达参考，以及所指定的比较比特规律。若时滞选择的输入只有共有的底空间终点与对数时钟，则任何这样的随机选择规则都使三条路线的输出分布相同。

在共同直达标架内，困在同一条 Hopf 直线上的两个极点方向可借两次原生参考读数区分。给定折叠角带后，最坏分辨率取决于允许的带是否接触、重叠以及读数角域是否受到裁剪。 <a id="ou-fold-two-native-orientation"></a>[两次参考定向](appendix-g-native-phase-readouts.md#ou-fold-two-native-orientation) · <a id="ou-fold-clipped-native-margin"></a>[已知角带的混合权重](appendix-g-native-phase-readouts.md#ou-fold-clipped-native-margin) · <a id="ou-fold-clipped-margin-equality"></a>[何时达到整圆界](appendix-g-native-phase-readouts.md#ou-fold-clipped-margin-equality) · <a id="ou-fold-touching-bands-margin"></a>[相接或分离的角带](appendix-g-native-phase-readouts.md#ou-fold-touching-bands-margin) · <a id="ou-fold-overlap-vertical-margin"></a>[重叠角带的纵向阈值](appendix-g-native-phase-readouts.md#ou-fold-overlap-vertical-margin)

**保留完整记录时的分辨率。** `ARGUED` 在这对固定时滞中，令 $C$ 表示比较器比特。已知 $C=i$ 后，完整记录 $X$ 的条件律记为 $K_i$，可以保留原始分数和独立抽到的零点标签。只要各路线共用比较器标定、谱样本律与接受方式，路线就只通过点击概率 $p$ 进入记录，给出 $P_p=(1-p)K_0+pK_1$。

以点击概率 $q\in(0,1)$ 为参考，记 $w(X)=\Pr_q(C=1\mid X)$。贝叶斯公式给出似然比 $dP_p/dP_q=1+(p-q)(w-q)/(q(1-q))$。卡方散度 $\chi^2(P_p\Vert P_q)=\mathbb E_q[(dP_p/dP_q-1)^2]$ 等于 $(p-q)^2\operatorname{Var}_q(w)/[q^2(1-q)^2]$。 根据全方差公式，卡方散度至多为 $(p-q)^2/[q(1-q)]$。对于 $p\ne q$，当且仅当完整记录几乎处处确定原来的比较器比特时取等。若记录保留原得分 $S\in[-1,1]$，其两个条件均值之差为 $D_Q$。将得分中心化后与似然比差作柯西–施瓦茨估计，再用 $\operatorname{Var}_q(S)\le1$，所以 $D_Q^2(p-q)^2\le\chi^2(P_p\Vert P_q)$。

在理想标定下，直达与正向折线的点击差为 $\sin(2\theta)/4$。实际零点高度为 $h$ 时，$\tan\theta=1/(4h^2)$，点击差与 $h^{-2}$ 同阶。固定 $Q$，对独立重复的有界得分作中点检验，可用与该差的平方倒数同阶的记录数达到固定误判率。反向估计使用相同记录空间上的卡方上界。两种误判率的较大值至少为 $\exp(-nD_{\mathrm{KL}}(P_p\Vert P_q))/4$，由 Hellinger 亲和度的詹森下界与总变差的柯西–施瓦茨上界得出。相对熵不超过卡方散度，所以固定误判率低于 $1/4$ 要求至少同阶的记录数。于是即使保留完整记录，只要它仍经同一个比较器生成，分辨这两条路线也需要四次方阶的记录数。独立重复、固定标定与共同条件律是这一采样模型的前提。

若已知路线为正向折线，可以用同一读数估计未知高度。令 $z=h^{-2}$，则点击概率为 $p(z)=1/4+z/[8(1+z^2/16)]$。在 $h\ge1$ 时，其对 $z$ 的导数介于 $30/289$ 与 $1/8$ 之间。反射折线用 $z=-h^{-2}$，直达路线用 $z=0$。不同的 $z$ 给出不同的完整记录律，所有直达高度则共享同一个记录律。从正向折线的点击概率反演高度时，绝对误差的局部放大系数渐近为 $4h^3$。

在连续标定带 $[U/2,U]$ 上取 $U\ge2$ 与 $0<\delta\le U/8$。先用独立平均得分估计点击概率，将估计截到标定带的概率范围后反演。概率差至少是 $(60/289)U^{-3}$ 乘以高度差，故固定截止和误判率下，绝对精度 $\delta$ 所需的样本数至多为 $U^6/\delta^2$ 阶。取候选高度 $U-3\delta$ 与 $U$，其概率差至多为 $6\delta/U^3$。上面的完整记录检验下界给出同一阶的必要样本数，此时固定误判率低于 $1/4$。如果已知高度来自带内至少两个不同的实际零点高度，用最小间隔 $\Delta$ 代替 $\delta$ 可得精确识别的样本阶。上界取最近的候选概率，下界用最接近的一对高度。此处的连续标定带容许内部的任意实高度，离散候选带则使用给定的零点表。 [用原生门标定共用偏置和增益](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-affine-references)

**两种弧模型共用的读数方向。** 在另行标定的等速 S 弧实验中，凯莱半径为一时，S 弧相对于外半圆参考的对比为 $(-1,0)$。因此可以在同一个经典标量接收器中优化四个相对对比点 $(\pm1,0),(C,\pm S)$，其中 $C=\cos2\theta$、$S=\sin2\theta$。这是两种实验的相对相位类别的共同标定。各自参考路线均报告 $(1,0)$。

已知 $\theta\in(0,\pi/4]$ 时，所有单位投影能达到的最大最小间隔为

$$
\Delta_* = \max\left\{\frac{CS}{\sqrt{1+S^2}},\frac{2S}{\sqrt{10+6C}}\right\}.
$$

证明利用对称性取系数 $(a,b)$ 满足 $a^2+b^2=1$、$a,b\ge0$。取 $a=0$ 即有碰撞，其余情形令 $r=Sb/a$、$d_0=1-C$、$e_0=1+C$。四项得分为 $-a,a,Ca+Sb,Ca-Sb$，所以最小间隔为

$$
\frac{S}{\sqrt{S^2+r^2}}\min\{2,2r,|r-d_0|,|r-e_0|\}.
$$

在 $[0,d_0]$、$[d_0,e_0]$ 及 $[e_0,\infty)$ 三个区间内，大括号中的最小值分别为 $\min(2r,d_0-r)$、$\min(r-d_0,e_0-r)$ 及 $\min(2,r-e_0)$。乘以前因子后各上升支仍递增，各下降支仍递减。极大值分别在 $r=d_0/3$、$r=1$ 及 $r=3+C$ 取得，其间隔为 $2d_0S/\sqrt{9S^2+d_0^2}$ 和所求极大值中的两项。由于 $(1-C)/(10+8C)\le1/(10+6C)$，第一项不超过第三项。利用分解式 $6C^3+14C^2-8=2(C+1)(3C-2)(C+2)$ 可知第二项严格大于第三项当且仅当 $C>2/3$。确定性标量误差阈值为严格小于 $\Delta_*/2$。沿用同一个登记后的时滞转换，固定 Fejér 读数保留至少 $c\Delta_*$ 的间隔。混合接收器使用待测原生方向与 $aH_j(q_D)+bH_k(q_D)$ 的点积，后者为两个已标定参考向量的经典线性组合。

一个固定设置也可以覆盖上文右角单元标定中已知的有限高度带。当 $h\le H$ 时，取 $b/a=12H^2$，其中 $a=(1+144H^4)^{-1/2}$。因 $S/(1+C)=\tan\theta=1/(4h^2)$，有 $r\ge3(1+C)$。两个折线类别的报告分别至少为 $3a$、至多为 $-3a$，而参考类别和 S 弧类别给出 $a$、$-a$。即使折线候选对应不同高度，各类别间的最坏间隔仍恰为 $2a$。随 $H$ 增大，这是 $H^{-2}$ 量级，根据高度 $H$ 处的最优值，这也是可能达到的最优量级。若高度无上界，折线对比趋向 $(1,0)$，任何单位投影的间隔下确界都为零。

**用两个固定时滞区分四类。** `MODEL` 四类共用同一个已知的 $\theta$。两种实验各自提供可重复制备的参考 $q_0$，并采用相同的右 $i$ 轴定向，使各自的待测旋子写成 $q_0e^{i\beta}$。每次以与待测类别无关的概率选择一个原生纯右参考设置，只保留一个比较比特，其点击概率为该设置下的平方保真度。沿用上文，由这一比特选择 $s(-2)$ 或 $s(2)$，独立抽取谱样本并保持同一截止 $Q\ge4096$。

`ARGUED` 纯右目录门字的左因子在中心，右因子是赫尔维茨单位，故参考射线为 $[q_0 v]$，其中 $v$ 属于十二个赫尔维茨射影类。若 $v=v_0+v_i i+v_j j+v_k k$ 为单位旋子，实平方保真度即 $(v_0\cos\beta+v_i\sin\beta)^2$。轴向设置给出 $(1\pm X)/2$ 或零，八分体设置给出 $(1\pm Y)/4$，其中 $(X,Y)=(\cos2\beta,\sin2\beta)$。单用任一设置都存在碰撞。恒等设置和门字 $(1,1001,1)$ 分别给出正的 $X$ 和 $Y$ 系数。该门字重复两次得到 $[q_0u^2]=[q_0\bar u]$，给出负的 $Y$ 系数。地址 $(1001,2310)$ 的乘积对为 $(u\bar u,gu)=(1,i)$，其中 $g=(1+i+j-k)/2$，故射线 $[q_0i]$ 给出负的 $X$ 系数。因此，$p=p_0+aX+bY$ 的系数恰好遍历凸包 $2|a|+4|b|\le1$。[十二个代表元的冻结归一化结论](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)

利用符号对称性并将系数放大到边界，只需在 $a,b\ge0$、$2a+4b=1$ 上最大化间隔。两条坐标轴上的间隔为零。当 $a,b>0$ 时，令 $r=Sb/a$，沿用单位投影证明中的三个 $r$ 区间。最小概率间隔仍是四项的最小值乘以 $S/(2S+4r)$。上升支的分子均可写成 $mr-k$，其中 $m>0$、$k\ge0$，除以 $2S+4r$ 后仍递增。下降支和正常数支除以后仍递减。因此三个区间的极大值仍在 $r=d_0/3,1,3+C$ 取得。最优的最小间隔为

$$
G=\max\left\{\frac{(1-C)S}{3S+2(1-C)},\frac{CS}{2S+4},\frac{S}{S+6+2C}\right\}.
$$

取达到最优的比例，以概率 $2a$ 选 $[q_0]$，以概率 $4b$ 选 $[q_0u]$。比特的均值为 $a+b+aX+bY$。四个 Fejér 得分均值的最小间隔为 $D_QG$，其中上文的校准给出 $D_Q\ge4c$。四类可唯一判别的充要条件是均值报告的共同绝对误差上界严格小于 $D_QG/2$。达到等号时，间距最近的两类允许报告同一个中点。

沿用[泊松制备一节的横向凯莱标定](ch03-s04-poisson-preparations-and-clock-readouts.md)。令仪器输入为 $z=1/2+u+ih$，其中 $h>0$ 已知，$u$ 表示实部的读数偏移。记 $A=h^2+1/4$、$a=\sqrt A$、$m=a/2$。把该节已算出的角偏差代入两项霍普夫对比，可写成复数

$$
X_h(u)=-e^{i\beta(u)},\qquad \beta(u)=\frac{\pi u}{A+u^2}.
$$

实际非平凡零点位于临界线上，故 $u=0$。下文的非零 $u$ 用来刻画读数误差。由于 $\beta$ 的值域长为 $\pi/a<2\pi$，两份理想对比相等当且仅当 $\beta(u)=\beta(v)$。交叉相乘得到 $(u-v)(A-uv)=0$。因此在 $[-a,a]$ 内可唯一恢复 $u$。越过这一分支后，$u$ 与 $A/u$ 给出相同的两项对比。

`ARGUED` 在区间 $[-m,m]$ 内，$\beta'(u)=\pi(A-u^2)/(A+u^2)^2$ 介于 $12\pi/(25A)$ 与 $\pi/A$。令 $\operatorname{sinc}(t)=\sin t/t$，在 $t=0$ 取值 $1$。两读数之间未折回的最大相位半差为 $2\pi/(5a)<\pi$。该范围中 $\operatorname{sinc}$ 递减，所以

$$
\frac{12\pi}{25A}\operatorname{sinc}\!\left(\frac{2\pi}{5a}\right)|u-v|
\le |X_h(u)-X_h(v)|
\le \frac{\pi}{A}|u-v|.
$$

在 $u=0$ 取导数可知上界系数最佳，局部反演增益为 $A/\pi$。将上一段的 $R_Q$ 分别施加于实部和虚部，读数差的下界乘 $c$，上界乘 $3c$。在临界线读数处，局部反演增益随高度按 $h^2$ 增长。

还可精确求出原始两项霍普夫读数的最坏反演误差。固定输入间距 $\ell\in[0,2m]$。$\beta'$ 为偶函数，并随 $|u|$ 增大而递减。因此长度为 $\ell$ 的区间上，它的积分在区间贴住 $[-m,m]$ 的任一端时最小，居中时最大。相应的最小弦距为

$$
D(\ell)=2\min\!\left\{
 \sin\frac{\beta(m)-\beta(m-\ell)}2,\;
 \sin\beta(\ell/2)
\right\}.
$$

未折回的相位半差落在 $[0,\pi)$，其正弦在 $\pi/2$ 处达到最大值。因此只须比较半差取值区间的两端。若两坐标合用欧氏误差界 $e$，两种输入能产生同一报告当且仅当它们的弦距至多为 $2e$。用报告所容许输入的最小覆盖区间中点估计，精确最坏误差为 $\frac12\max\{\ell\in[0,2m]:D(\ell)\le2e\}$。当 $a\ge4/5$ 时，未折回的相位半差至多为 $\pi/2$，$D$ 只需保留第一项。最坏误差至多为 $m=a/2$，并在 $e\ge\sin\beta(m)$ 时达到该上界。由于 $\beta(m)=2\pi/(5a)$，任意固定的正噪声界 $e$ 都会在高度充分大时达到这一饱和区间。

**用第二个标定同时恢复偏移和高度。** `MODEL` 现在高度未知。假设观测者能对同一个复代理输入 $z=1/2+u+ih$ 做两次可复现的制备，凯莱半径分别为 $|(z-1)/z|$ 和 $|(z-\tau-1)/(z-\tau)|$，其中实平移量 $\tau\ne0$ 已登记。每个设置内，两条弧仍从同一初始旋子出发。

`ARGUED` 按 $X=-\exp(i\pi x)$ 展开前一对对比值，并按同样方式展开第二对，得到

$$
x=\frac{u}{A+u^2},\qquad y=\frac{u-\tau}{A+(u-\tau)^2}, \qquad A=h^2+\frac14.
$$

由于 $h>0$，两相位偏移都严格落在 $(-\pi,\pi)$。若 $T=A+u^2$，由 $xT=u$ 和 $y(T-2\tau u+\tau^2)=u-\tau$ 得

$$
D=y-x-2\tau xy,\qquad DT=-\tau(1+\tau y).
$$

在 $D\ne0$ 时先求 $T=-\tau(1+\tau y)/D$，再取 $u=xT$ 和 $h=\sqrt{T-u^2-1/4}$。在 $D=0$ 时，两读数必为 $(1/\tau,-1/\tau)$，其全部原像满足 $h^2=\tau u-u^2-1/4>0$。全域唯一反演的条件恰为 $0<|\tau|\le1$。若 $|\tau|>1$，上式在 $u=\tau/2$ 附近给出一整段不同输入。若仪器每步只从未平移半径及已有读数选择操作，在 $u=0$ 时所有高度都从同一个 $R=1$ 出发，因而整个读数序列同分布。第二个设置的读数 $y=-\tau/(h^2+1/4+\tau^2)$ 则随高度严格单调。制备它需要对同一代理输入施加已知平移，再把所得半径交给两条弧的比较。

若先验只知道 $|u|\le H$、$H\le h\le2H$，其中 $H\ge1$，取 $\tau=H$。记另一输入为 $(v,k)$，$B=k^2+1/4$，并以 $(x',y')$ 表示它的读数。令

$$
p_0=(x-x')(A+u^2)(B+v^2),\qquad
p_1=(y-y')[A+(u-\tau)^2][B+(v-\tau)^2].
$$

清除分母后，这两量是关于 $u-v$ 与 $A-B$ 的二元线性方程。行列式 $\Delta=\tau(B+v^2-\tau v)\ge3H^3/4$。解得

$$
\begin{aligned}
\Delta(u-v)&=(\tau-v)p_0+vp_1,\\
\Delta(A-B)&=(B-uv)p_1-[B-(u-\tau)(v-\tau)]p_0.
\end{aligned}
$$

未平移和已平移分母分别至多为 $21H^2/4$ 和 $33H^2/4$，并且 $h+k\ge2H$。取 $\delta=\max(|x-x'|,|y-y'|)$ 与 $s=\max(|u-v|,|h-k|)$，两式给出 $s\le390H^2\delta$。另一方面，每个标量读数的两个偏导的绝对值都至多为 $1/H^2$，所以 $\delta\le2s/H^2$。两个不等式把逆误差放大率确定为 $H^2$ 量级。每组相位的弦距介于相应标量差绝对值的 $2$ 倍和 $\pi$ 倍之间，沿用前述固定窗宽的 $R_Q$，在 $Q\ge4096$ 下用独立制备的带符号零点谱，逐坐标作用于两组霍普夫读数。同一斜率界把这一量级传给四项期望读数。

**临界平移的反演阶。** 在同一个高度盒中令 $a=u/H$、$e=1/(4H^2)$、$A=(h/H)^2+e$、$s=|\tau|/H$。同时反射输入和移位可取平移为正。记归一化标量差为原始标量差的 $H$ 倍。归一化读数是 $X=a/(A+a^2)$ 与 $Y=(a-s)/(A+(a-s)^2)$。原先的退化纤维化为 $A=a(s-a)$。它在 $s<2+e$ 时与盒不交，在 $s=2+e$ 时仅含角点 $(1,1+e)$，在 $s>2+e$ 时含一段曲线。故盒上全局单射的条件恰为 $0<s\le2+e$。

令 $\alpha=2+e-s\ge0$、$d=\max(|\Delta a|,|\Delta A|)$、$\delta=\max(|\Delta X|,|\Delta Y|)$。对所有 $0<s\le2+e$，割线行列式为 $sM_s$，其中 $M_s=A+a^2-sa$ 取在一个端点。临界余量为 $M_{2+e}=(A-1-e)+e(1-a)+(1-a)^2$。两端较大的 $M_s$ 至少为 $(\alpha+d(e+d))/40$，分母和伴随矩阵在归一化盒内有统一上界，故 $\delta\ge s d[\alpha+d(e+d)]/80000$。锐阶可用等首读数试验复算。取 $(a,A)=(1-t,1+e)$ 与 $(1,(1+e)/(1-t)-t)$，$0<t\le1/4$，得到 $d=t$ 且 $\delta\asymp st[\alpha+t(e+t)]$。在临界平移 $|\tau|=2H+1/(4H)$，小读数误差的逆模量为 $\min\{(\delta/e)^{1/2},\delta^{1/3}\}$ 的量级，常数对 $H\ge1$ 一致。 [统一割线界与等首读数见证](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7282277800)

任意两个不同归一化移位的情形也可用同一消元。记它们的中点为 $m$、半间距为 $q>0$。唯一可能的非单点纤维在 $A=q^2-(a-m)^2$ 上。令 $L=\operatorname{dist}(m,[-1,1])^2$、$U=(1+|m|)^2$。当 $q^2$ 严格介于 $1+e+L$ 和 $4+e+U$ 时存在非单点纤维。上端在 $m=0$ 时也有两个同读角点，其余边界保持单射。加入第三个不同移位会细化这个纤维。沿旧纤维写出第三读数后，其导数具有固定的非零符号。因而两道同读的代理输入可由下一次共同标定区分。 [双移位分类和三次标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7282342399)

若仪器可制备完整的复凯莱射影态，[霍普夫向量的三项读数](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-signed-hopf-cayley-preparation) 还给出精确弦距和联合反演。

**临界线的分辨阈值。** `ARGUED` 在高度盒 $|u|\le H,\ H\le h\le2H$ 内比较 $u=0$ 和 $|u|\ge\delta$，其中 $0<\delta\le H$。经典 RH 把实际非平凡零点置于第一类。第二类使用复坐标代理。设仪器使用已知尺度 $\lambda>0$，记 $A=4H^2+\lambda^2/4$。完整霍普夫报告的最短跨类弦由顶边的 $(0,2H)$ 与 $(\pm\delta,2H)$ 达到。理由是两态弦距的分子至少为 $\lambda|u|$，固定 $u$ 时两分母因子在共同顶高处最大。报告误差的欧氏范数小于半弦长时，两类可确定区分。等号处两态可共用中点报告。

只保留第三坐标和前两坐标沿 $(\lambda/2,-2H)/\sqrt A$ 的单位轴，仍达到完整报告的阈值 $\lambda\delta/[2\sqrt{A(A+\delta^2)}]$。优化尺度得到 $\lambda=2[4H^2(4H^2+\delta^2)]^{1/4}$，阈值为 $\delta/(2H+\sqrt{4H^2+\delta^2})$。单轴时最优方向是第三坐标，优化尺度后阈值为 $\delta/(2\sqrt{4H^2+\delta^2})$。单轴最优性来自顶边上符号相反的两枚离线见证。若仅使用有限组实测高度，锐阈值由该组的最近跨类点对给出。 [两轴保距、单轴极值和最近临界线高度的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284699543)

**临界线上的单轴高度估计。** 已知 $u=0$，把 $h\in[H,2H]$ 视为连续先验。对于相距 $Hd$ 的高度，$0<d\le1$，任意尺度和一根单位轴所能保证的最小报告差至多为 $2d/(4-d)$。顶端高度对 $H(2-d),2H$ 的最大球面弦长给出上界。在 $\lambda=2H\sqrt{4-2d}$ 下，这一对的 $j$ 坐标相同。沿 $k$ 读出时，整带上固定距离的最小差也在该对取到。可行高度的极值中点因此给出精确最坏误差 $\min\{H/2,2H\epsilon/(1+\epsilon)\}$，其中 $\epsilon$ 是每次报告的绝对误差上限。可按事先给定的 $\epsilon\le1/3$ 取 $d=4\epsilon/(1+\epsilon)$ 选择尺度。若优化固定设计的最小割线增益，沿 $k$ 取 $\lambda=4H$ 可达到最佳值 $1/(2H)$。限制到实际 ζ 零点时，给定仪器的最坏高度误差是能够共享报告的零点对相距最远的一半。 [尺度极值与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285122865)

`ARGUED` 对固定 $\lambda$ 的有限零点字典，由 [@thm-ou-ch03-imported-rh] 将实际零点写在临界线上。令 $s=\lambda/2$，临界线上的霍普夫坐标对为 $W(h)=((h^2-s^2)/(h^2+s^2),2sh/(h^2+s^2))$。取所有满足 $y-x\ge\Delta>0$ 的有向弦 $d=W(y)-W(x)$，组成非空集合 $D$。最佳单轴的最小报告差为

$$
\max_{\sigma\in\{-1,1\}^{D}}\operatorname{dist}\bigl(0,\operatorname{conv}\{\sigma_d d:d\in D\}\bigr).
$$

给定单位读数轴，按各弦投影的符号选择 $\sigma_d$，所得凸包到原点的距离至少为最小绝对投影。反过来，若带号凸包的最近点 $q\ne0$，则最近点的支撑不等式给出 $(q/|q|)\cdot\sigma_d d\ge|q|$。有限条非零弦总有一条轴避开所有垂直方向，故最佳间距为正，两边相等。

若弦方向角宽不超过 $\pi/2$，任意两弦的内积皆非负。将全正凸包的最近点写成 $q=\sum_d a_d d$，其中 $a_d\ge0$、$\sum_d a_d=1$。展开平方模可得 $|\sum_d a_d\sigma_d d|^2\le|q|^2$，而左侧的向量属于对应的带号凸包。因此全正号已达到最大值。最近点的方向即为最佳读数轴，至多两条弦即可确定最近点。

在一般高度带 $[H,KH]$（$K>1$）上，令 $\theta(h)=2\arctan(s/h)$。弦方向为两端角度的平均减 $\pi/2$，故方向角宽至多 $w=\theta(H)-\theta(KH)$。由于

$$
\tan(w/2)=\frac{(K-1)Hs}{KH^2+s^2}\le\frac{K-1}{2\sqrt K},
$$

当 $K\le(1+\sqrt2)^2$ 时，每个制备尺度的全正凸包判据均成立。上述 $K=2$ 的高度带满足此条件，且方向角宽小于 $\pi/4$。

该高度比阈值对于任意有限高度字典是锐的。规范为 $H=1$，取 $s=\sqrt K$ 及高度 $1,1+e,K-Ke,K$，其中 $e>0$ 充分小，且 $\Delta=e$。记 $A=W'(1)$、$B=KW'(K)$。两条短弦分别为 $eA+O(e^2)$ 和 $eB+O(e^2)$。由 $|W'(h)|=2s/(h^2+s^2)$ 可知 $A,B$ 等长，记共同长度为 $r$。此时它们的夹角恰为 $w>\pi/2$。记角平分单位轴为 $v$，取垂直单位轴 $t$ 使 $t\cdot A=-t\cdot B=b=r\sin(w/2)>0$。长弦的共同极限 $L=W(K)-W(1)$ 与 $v$ 同向。将 $t+3be\,v/|L|$ 归一化作为读数轴，两条短弦在该轴上的绝对投影均为 $be+O(e^2)$，四条长弦的投影分别为 $3be,2be,4be,3be$ 加上 $O(e^2)$。全正凸包却包含两条短弦的中点，其模为 $r\cos(w/2)e+O(e^2)$。因 $\sin(w/2)>\cos(w/2)$，充分小的 $e$ 使实际最佳单轴间距严格超过全正凸包距离。这个反例使用几何高度字典。[固定尺度的带号凸包推导与锐阈值](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286807162)

取 $H=26$、$\lambda=104$ 和 $\Delta=26/5$，带内有七个正 ζ 零点。由 $\gamma_6$ 到 $\gamma_8$ 和 $\gamma_8$ 到 $\gamma_{10}$ 的两条弦确定最佳单轴报告差，约为 $0.1372184$。完整报告的最短弦长约为 $0.1374820$。报告差不超过误差上限的两倍时，两点可共享报告。因此当绝对误差至多为 $0.0687$ 时，任取单轴都存在相距至少 $5.2$ 的一对零点可共享报告。完整霍普夫报告在欧氏误差至多为 $0.0687$ 时能够区分每一对这样的零点。 [凸包推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285878669)

若制备尺度可调，这组零点在两种读数下达到相同的最佳间距。取 $\lambda=2\sqrt{\gamma_8\gamma_{10}}$，沿 $k$ 读出即达到 $(\gamma_8,\gamma_{10})$ 在所有尺度下最大的完整弦长。其余合格点对在该尺度下的单轴报告差均更大，两种读数的最佳间距因而均约为 $0.1384897$。 [最优尺度的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286004183)

换一段高度带，即使两种读数都可调节制备尺度，最佳间距仍严格有别。取 $H=31$、$\Delta=48/5$，从 $\gamma_5$ 到 $\gamma_{14}$ 的十个正 ζ 零点给出 24 对合格点。完整报告在最佳尺度 $\lambda\approx103.92184$ 时，$(\gamma_{10},\gamma_{14})$ 与 $(\gamma_8,\gamma_{11})$ 的弦并列最短，长度约为 $0.1996281$。离开交点向任一侧调节，分别会缩短其中一条弦。对单轴报告，同样两条弦在包含最优尺度的区间内给出凸包距离的上界。区间外，其中一条弦长即可给出更小的上界。凸包距离在 $\lambda\approx103.30499$ 达到最大值，约为 $0.1991618$。当报告误差为 $399/4000$ 时，采用最佳尺度的完整报告能区分所有合格点对。任一单轴设置都允许某一对共用报告。 [严格分辨差距](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286158566) · [完整报告的最优尺度](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286234373) · [单轴的最优尺度](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286346919)

对至少有一对合格点的任意有限字典，完整报告的最佳尺度唯一。令 $p=(\lambda/2)^2$，最小弦长的平方倒数等于所有合格点对的 $(p+x^2+y^2+x^2y^2/p)/(4(y-x)^2)$ 的最大值。这个最大值函数严格凸，且在 $p>0$ 的两端发散。取其最小点时，若存在一条最短弦 $d_*$ 满足每一条合格弦 $d$ 都有 $d_*\cdot d\ge\|d_*\|^2$，沿 $d_*$ 读出就能保留完整间距。这也是等值的必要条件。两条不同的弦并列最短就会产生损失，因为弦长与方向一起确定其端点对。

在高度带 $[H,KH]$ 内，$K>1$，优化制备尺度后的单轴间距至少是完整报告最佳间距的 $2\sqrt K/(K+1)$。在完整报告最佳尺度上，沿弦方向角区间的中线读出即可保证这一比例。这个界在有限高度字典中是锐的。取 $K=2$、高度 $1,1+e,2-2e,2$ 和阈值 $\Delta=e$，完整报告的最佳间距为 $(2\sqrt2/3)e+O(e^2)$，单轴最佳间距为 $(8/9)e+O(e^2)$。对一般 $K$，把短高度对密集分布在带内，确保两端投影异号时带内某处的报告差很小。 [等值判据](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286488954) · [四高度算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286554760) · [任意高度比的锐界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286767544) 固定尺度时，两张实际高零点表共用一根轴也能保住合并目录的最小弦长。若要使两张表各自保留率中的较小值最大，共用轴应沿两条最短弦的内角平分线。 [两张高零点表的复算](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-high-zero-tables-one-axis)

`ARGUED` **未知共同右相位下的四次高度读数。** 校准已知符号后，地址 $1,30,1001,30030$ 的读数形成矩阵 $uW(h)^{\mathsf T}$，其中 $u$ 是共享的单位相位向量。比较实际零点时，冻结定理 [@thm-ou-ch03-imported-rh] 给出 $\rho=1/2+ih$。代入已标定的霍普夫读数即得 $W(h)$。对两个正高度，设 $D=W(y)-W(x)$、$S=W(y)+W(x)$。取遍候选相位，最小盒距离为 $\min\{\|D\|_\infty,\|S\|_\infty,\|D\|_2\|S\|_2/2\}/\sqrt2$。两倍误差上界达到此距离时，两份闭误差盒可共享中点。互反高度 $xy=(\lambda/2)^2$ 的向量是 $(-k,j)$ 和 $(k,j)$，其中 $k,j>0$，故确定区分的条件为 $\epsilon<kj/\sqrt2$。 [四曝光阈值的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7288512255)

在 $[H,2H]$ 中，若要求分开相距至少 $Hd$ 的高度，$0<d\le1$，最佳尺度为 $(\lambda/2)^2=H^2(4-2d)$。顶端高度对决定最小盒距离。当每项报告误差至多为 $\epsilon\le2/9$，令 $t_\epsilon=\sqrt{(1-\sqrt{1-8\epsilon^2})/2}$，精确最坏高度误差为 $2Ht_\epsilon/(1+t_\epsilon)$。当 $\epsilon\ge2/9$ 时，误差为 $H/2$。 [相位几何与最佳高度估计](appendix-a-hopf-fiber-clocks.md#ou-four-exposure-box-height)

<a id="readout-ou-three-prime-jump-calibration"></a>[三个无标号的素数幂跳跃能否给标架转角定标？](ch03-s04-s09-s01-prime-jump-calibration.md#jump-three-label-calibration)

<a id="readout-ou-prime-jump-clock-curvature"></a>[非线性时钟的曲率能否由两个素数幂读出？](ch03-s04-s09-s01-prime-jump-calibration.md#jump-nonlinear-clock-curvature)

<a id="readout-ou-prime-jump-value-noise"></a>[三个有误差的函数值怎样恢复一个跳跃高度？](ch03-s04-s09-s01-prime-jump-calibration.md#jump-noisy-function-values)

## C.9.2 缩短弧时，零点相位比较还剩多少分辨率？ {#readout-ou-native-frame-phase-gram}

`ARGUED` 取这个有理直角三角形的输运角，使用固定增益 $g>0$ 和中心对称的带符号零点谱。记录同一纵标 $\Gamma$ 的 $m\geq2$ 个相位 $e^{ijt\Gamma}$，其中 $0\leq j<m$，$t=g\Phi$。相位的 Gram 矩阵为 $G_{jk}=F_\eta((j-k)t)$。平坦输运给出全一矩阵。若 $t>0$，全带宽谱的每个零点都有正质量，且其纵标相位在圆周稠密。因此任一非零的有限相位多项式均有正的平均模方，$G$ 严格正定。

固定 $m$，当 $t\downarrow0$ 时最小特征值满足

$$
\lambda_{\min}(G)\sim
\frac{c_\eta\,t\log(1/t)}{1+\cos(\pi/m)} .
$$

为得到常数，将全一矩阵减去 $c_\eta t\log(1/t)$ 乘以距离矩阵 $D_{jk}=|j-k|$，剩余项是 $o(t\log(1/t))$。常数向量的特征值为 $m$，有正间隔，因此其余特征值的首阶项由 $-D$ 在零和子空间上的压缩给出。对这个子空间中的 $z$，写前缀和 $u_r=\sum_{j<r}z_j$，$u_0=u_m=0$。逐个切开相邻指标可得 $-z^*Dz=2\sum_r|u_r|^2$，同时 $\|z\|^2=\sum_{r=1}^m|u_r-u_{r-1}|^2$。后一二次型对应的离散 Dirichlet 算子的最大特征值是 $2+2\cos(\pi/m)$，给出所示系数。

带宽限制会改变最弱相位组合的量级。只取 $m=3$，设固定对称有限带宽谱的偶矩为 $\mu_2,\mu_4$。奇向量 $(1,0,-1)$ 的特征值是 $1-F_B(2t)\sim2\mu_2t^2$。偶子空间上两特征值的乘积为 $1+F_B(2t)-2F_B(t)^2=2\operatorname{Var}(\cos(t\Gamma))$，其中较大者趋于三。若至少两个不同的绝对纵标有正质量，则

$$
\lambda_{\min}(G_B)\sim \frac{\mu_4-\mu_2^2}{6}\,t^4 .
$$

若只有一个绝对纵标，三个相位的 Gram 矩阵在每个滞后都奇异。回到圆球输运，$t=2g\arctan(n^{-2})$；三通道的最小特征值在全谱中为 $\Theta(n^{-2}\log n)$，在上述非退化固定带宽中为 $\Theta(n^{-8})$。这是已指定相位读数的差别，增益及相位的相干记录都是仪器假设。

固定带宽时，通道数怎样改变最弱相位组合？仍令 $G_B$ 具有 $m$ 个等间隔通道，$d=m-1$。假设归一化谱在至少 $m$ 个不同的带符号纵标上有正质量。令 $H_d$ 是所有首一 $d$ 次实多项式 $P$ 中 $\mathbb E[P(\Gamma)^2]$ 的最小值。这个值为正，且

$$
\lambda_{\min}(G_B)\sim\frac{H_d}{\binom{2d}{d}}\,t^{2d}\qquad(t\downarrow0).
$$

可从主子式看出这个常数。取 $k$ 个通道的指标集 $I$。把 $e^{ijt\Gamma}$ 展开，$k$ 个函数的外积中，首项选用次数 $0,\dots,k-1$ 各一次。两次选到同一次数的项因交替性而消失。取外积范数的平方，所得主子式首项为

$$
t^{k(k-1)}
\left(\frac{\prod_{i<j\in I}(j-i)}{\prod_{\ell=0}^{k-1}\ell!}\right)^2
\prod_{\ell=0}^{k-1}H_\ell .
$$

有界带宽保证展开在均方下成立。最后一个乘积是幂函数的 Gram 行列式，可由逐次减去低次多项式的正交投影得到。所有 $k$ 阶主子式之和与最大的 $k$ 个特征值的乘积同阶，因此按递减次序排列的第 $k$ 个特征值具有 $t^{2(k-1)}$ 阶。各阶互异，故最小特征值渐近等于完整行列式除以所有 $d$ 阶主子式之和。从连续指标 $0,\dots,d$ 删去指标 $r$，上式的 Vandermonde 比变成 $\binom{d}{r}$，再用平方和 $\sum_r\binom dr^2=\binom{2d}d$ 即得常数。如果只有 $s<m$ 个带符号纵标，所有滞后的秩都至多为 $s$。七个相位探针可以线性无关，投影后的功率却仍会抹去第四滞后的符号。附录的[五个记忆探针算例](appendix-a-transfer-spectrum.md#ou-app-seven-probe-memory)给出两种具有相同投影功率的制备，直接读取记忆分块可以区分它们。有限清单还有另一种分辨极限。在同一原生门和同一总时长下，两种短弧分割可在高度 128 以下的 42 枚正零点上逐项同读，折路增量律之间仍有正的搬运距离。[附录 I.3 给出这对制备及分辨率界](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-parity-split-finite-ordinates)。 `ARGUED` 若改用全谱 $\operatorname{sinc}^4$ 权，取 $0<t<1/512$，则在这个区间内除至多可数个 $t$ 外，同时精确保留五相位 Gram 的四个余弦滞后与二阶矩恰需六对实际零点。六对来自五维矩凸包，五对的障碍来自全谱的三次对数项。[实际零点对的精确压缩](appendix-a-prime-weights-at-critical-bandwidth.md#ou-five-phase-exact-zero-pair-compression)

若随弧缩短而扩大带宽，需要扩多快？令 $B\to\infty$，把中心泊松谱限制到 $|\Gamma|\leq B$ 后重新归一化，沿用[截断谱的归一化](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-spectrum-cutoff-refinement) $A_{\rm P}$。记三通道矩阵的最小特征值为 $\sigma(B,t)$。

若 $tB\to0$，计重数的零点计数律经分部求和给出 $\mu_2\sim A_{\rm P}B\log B/\pi$ 和 $\mu_4\sim A_{\rm P}B^3\log B/(3\pi)$。因 $\mu_2^2=o(\mu_4)$，且在整个带宽内余弦二次项的相对误差为 $O((tB)^2)$，偶子空间乘积公式给出

$$
\sigma(B,t)\sim\frac{A_{\rm P}}{18\pi}t^4 B^3\log B .
$$

若 $tB\to b$ 且 $0<b\leq\infty$，则两个零和方向的首阶系数由不同的积分决定。奇方向取 $(1,0,-1)/\sqrt2$，偶方向取 $(1,-2,1)/\sqrt6$，由镜射对称性两者的交叉项为零。设

$$
I_o(b)=\int_0^b\frac{1-\cos(2u)}{u^2}\,du,\qquad
I_e(b)=\frac23\int_0^b\frac{(1-\cos u)^2}{u^2}\,du .
$$

则 $\sigma(B,t)\sim(A_{\rm P}/\pi)t\log(1/t)\min(I_o(b),I_e(b))$。这是两个归一化相位多项式的模方在 $u=t|\Gamma|$ 变量下的积分。零点计数律在远离零的紧区间给出极限密度；原点附近被积函数有界，高频尾由 $O(u^{-2})$ 控制。常数方向有固定特征值间隔，其与偶方向的耦合只改动高阶项。对每个 $b>0$ 两积分均为正。$b\downarrow0$ 时 $I_e(b)\sim b^3/18$；在无穷端 $I_o(\infty)=\pi$、$I_e(\infty)=\pi/3$。对于 $t=2g\arctan(n^{-2})$ 的三角形，这给出明确的仪器要求：带宽达到 $n^2$ 的量级时，最弱通道已恢复到全谱的衰减量级。 若改用保二阶矩的正权配重，[三相位的整段滞后误差](appendix-a-prime-weights-at-critical-bandwidth.md#ou-three-phase-positive-bandwidth)可以由带边曲线的峰值刻画，峰值可能出现在窗内。

提高频率能把相距很近的两点分成一亮一暗。若采样位置在区间里漂移，整段保持亮暗需要多少分辨力？把两个相邻读窗的中心放在 $0,h$，两边各容许位置误差 $Eh$，其中 $0<E<1/2$。用一枚正零点纵标 $\gamma$ 驱动相干探针，调节相位 $\phi$，亮端口的概率为 $(1+\cos(\gamma t+\phi))/2$。最近的两端相距 $d=(1-2E)h$。调节中点相位便能给出一对关于 $1/2$ 对称的概率，两者最大差为 $|\sin(\gamma d/2)|$。例如 $h=2\log(1025/1024)$、$E=7/16$，前 9184 枚正零点均无法将一端推到 $95\%$ 且将另一端压至 $5\%$。第 9185 枚可以，两端分别约为 $0.9500133$ 和 $0.0499867$。

让读点均匀扫过各自的整段，再比较平均亮度。写 $x=\gamma h$，单一探针调相后可达到的最大平均差为 $|\sin(Ex)\sin(x/2)/(Ex)|$。在上述宽度下，它对一切实频率的上确界约为 $0.770839$。因此任意正权概率混合在两段上的一致亮暗误差至少为 $(1-0.770839\ldots)/2$，约为 $11.46\%$。若以带符号系数合成读数，想让两段平均差至少为 $0.9$，系数绝对值之和至少为 $1.167558\ldots$。各输入若能分别向误差盒的任一端偏移，这个绝对值之和便是其最坏线性误差增益。[相邻零点、两个整段的积分与误差核验](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7280331256)

若允许在同一位置独立重复测量，整段上的误差还能降到多少？固定一枚零点和一个相位，每次得到一张亮票或暗票，最后以奇数票的多数决定结果。将中点相位调为 $\pi/2$ 后，在两段上最差的单票成功概率于 $x=\pi$ 达到连续频率最优值 $(1+\cos(7\pi/16))/2$。与 $\pi/h$ 相邻的两枚实际纵标中，第 1165 枚较好，单票最坏成功率约为 $0.597519$。71 张条件独立的票能把最坏成功率提高至 $0.952068$。69 张即使用最佳连续频率也只到 $0.949731$，故 71 是这套多数读法达到 $95\%$ 所需的最少奇数票。若把同一张票重复登记 71 次，得到的仍是原先那一次测量。[最优单频、独立性与二项尾复算](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7280467576)

### C.9.2.1 如何借用 RH 证明的双侧比较来检验同一组读数？ {#readout-ou-index-covolume-route-comparison}

经典 RH 的外部证明在主不等式中，从两侧估计同一个经过指数修正的格余体积；消去共同主项后，得到加权素数余项的一侧界。直达和正交折路也可以比较同一个量。下面使用有限维探针的二次型；这里的格、指数与算术余项均不作为几何假设。[原证明的主不等式](https://github.com/leanprover-community/riemann-hypothesis/blob/56213504fa5f5b758a85fd6d8aa19df1db58ce1b/src/New/Reduction/MainInequality.lean)

对相同的 $d\ge2$ 维制备空间，设两条路径的总读数强度分别为 $v^*Gv$、$v^*Hv$，其中 $G,H$ 正定。令 $X=G^{-1/2}HG^{-1/2}$，记 $L=\max_j|\log\lambda_j(X)|$。那么任何非零制备的折路与直达强度比均在 $[e^{-L},e^L]$ 内，且 $L$ 是最小的统一对数误差界。将两个方向的迹比较相加，共同的对数行列式项抵消，得到

$$
J=\operatorname{tr}(X+X^{-1})-2d
=2\sum_j(\cosh(\log\lambda_j)-1).
$$

`ARGUED` 单方向用 $\operatorname{tr}X-d-\log\det X\ge0$，理由是每个特征值满足 $r-1-\log r\ge0$。交换两条路径后，相对特征值取倒数。相加得到 $J$，它在且仅在所有制备的强度一致时为零。若两条路径还满足 $\det G=\det H$，则有更强的最优下界

$$
J\ge 2(\cosh L-1)+2(d-1)\big(\cosh(L/(d-1))-1\big).
$$

此时各对数特征值之和为零。取绝对值达到 $L$ 的一项，其余项的平均值必是该项的相反数除以 $d-1$；对这组余项用凸性即得下界。余项全部相等时取到。取 $G=I$ 以及具有该极值谱的对角 $H$ 可实现任意 $L\ge0$。等余体积本身因此允许任意大的单方向强度偏差，双向迹给出缺少的控制。相同读数可以共用一个输出端的正交变换，故这个检验只确定所选探针族的强度几何。

## C.9.3 分开读取各段时钟，能否判定它们共用了同一个零点？ {#readout-ou-native-paired-harmonic-memory}

设每次实验记录 $Z_1=e^{it\Gamma_1}$ 和 $Z_2=e^{2it\Gamma_2}$。两次抽取都服从同一个对称谱，其特征函数 $F$ 为实值。以概率 $r$ 将第一次的纵标保留到第二次，以概率 $1-r$ 独立重抽。分开做两种设置的单通道实验，得到的所有边缘分布都与 $r$ 无关。若对同一次实验保留两条记录，联合读数则为

$$
C=\mathbb E\Re(\overline Z_1Z_2)=r F(t)+(1-r)F(t)F(2t),\qquad
r=\frac{C-F(t)F(2t)}{F(t)[1-F(2t)]}.
$$

分母非零时，配对谐波可反演出 $r$，而分开读取的两个边缘分布对每个 $r$ 都相同。若换一种耦合，$C$ 仍给出联合律的一个矩。另取热谱的三符号制备，令 $I$ 为复制指示量。若保留符号乘积 $U=X_1X_2X_3$ 与无序箱号，可用[五箱比较器](appendix-d-agreement-counts-and-height-reuse.md#ou-unordered-heat-bin-copy-moment)恢复复制对乘积矩的贡献 $\mathbb E[IU]$。若已知复制概率且其为正，除以该概率即得条件矩。

`MODEL` 配对也可能遮住两条路径的差别。取直达四分之一圆弧 $i\to k$ 与两段四分之一圆弧 $i\to j\to k$。提升 $q_0=(1-j)/\sqrt2$ 与 $q_1=q_0e^{i\pi/4}$ 的 Hopf 端点都是 $k$，在 $\operatorname{span}_{\mathbb R}(1,i)$ 中的平方范数份额也都是一半。以 $q_0$ 为相干参考，将两末端相位标定为载频之和 $p$ 与 $p+\delta$，其中 $\varepsilon=1/64$、$\delta=\varepsilon/4$、$p=\log4-\varepsilon/2$。[八分球面圆弧的输运](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)

由[本书引用的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点均可写作 $1/2+i\gamma$。每次试验抽取一个绝对纵标 $w=|\gamma|$。每个零点按重数计入，正负号均计，取权重 $H(\gamma)=(3\varepsilon/4)\operatorname{sinc}^4(\varepsilon\gamma/4)$，其中 $\operatorname{sinc}(u)=\sin(u)/u$ 在零取一，再以总质量 $Z$ 归一化。对路径 $x=0,1$，取 $a=\sin(w/2)$、$b_x=\sin((p+\delta x-1/2)w)$。给定 $w$，以概率 $r(w)\in[1/4,1]$ 令 $\sigma,\tau$ 共用一个等概率正负号，其余情形独立抽取两个等概率正负号。另以独立开关按已知概率 $0<\lambda\le1$ 令 $\xi=\tau$，其余情形为 $\xi$ 独立抽取一个等概率正负号。给定 $w$ 及所配符号，独立抽取 $U,V,W\in\{-1,1\}$，条件均值分别为 $\sigma a,\tau b_x,\xi a$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

`ARGUED` 原来的两位给出 $\mathbb E(UV)=\mathbb E[r(w)ab_x]$，两路可以取得相同的值。第三个探测器沿用第一个的载频，却可共用第二个的符号。对每个允许的 $r(w)$ 都有 $\mathbb E(VW\mid w)=\lambda ab_x$。按同样方式对零点求和，记 $D=\sum_\gamma H(\gamma)a(b_1-b_0)$。积化和差后，$D$ 的素数幂项只来自 $4$。计入平滑项得到 $0.081<D<0.082$ 与 $2.87<Z<2.96$。

以两路 $VW$ 均值的中点为阈值，总变差误差严格小于 $\lambda D/(4Z)$ 时仍可区分。这个半径在 $0.0068\lambda$ 与 $0.0072\lambda$ 之间，对 $(U,V,W)$ 的完整联合律也是锐的。存在同一个合规的共用率使两路的 $UV$ 与 $UW$ 均值相同，只有 $VW$ 均值不同。两联合律的中点到各自的距离恰等于上述半径。若开关复制 $\sigma$，同一共用率使三组两位乘积的均值全部相同，由同时反号对称性知联合律也相同。[推导与精确界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7287420675) 另取四符号热谱制备，让标签通过误报通道。重新配重会改变两路之间的可分距离。[热谱的四符号算例](appendix-d-agreement-counts-and-height-reuse.md#ou-noisy-tag-refitted-height-reuse)给出精确的缩减比例。

`ARGUED` 在保留或重抽模型中，可用一个比特读取原来的谐波，条件点击概率取 $(1-\Re(\overline Z_1Z_2))/2$。在全带宽中心泊松谱下令 $s=c_\eta t\log(1/t)$。当 $t\downarrow0$，共用与独立两端的点击概率分别渐近于 $s/2$、$3s/2$。在固定对称带宽下令 $s=\mu_2t^2$，其二阶矩 $\mu_2>0$，此时两种概率分别渐近于 $s/4$、$5s/4$。这是由共用时两相位相减后只剩 $t\Gamma$，独立时两个谐波的期望相乘得到的。

对这两种频带，在等先验下达到 $(1/2,1)$ 内任一固定的目标成功率，需要 $\Theta(1/s)$ 次独立的二值读数。中点判决利用的是与 $s$ 同阶的均值差和 $O(s/M)$ 的样本均值方差。成功率超过 $1/2$ 的部分至多是两候选至少点击一次的概率之和的一半，而在 $Ms\to0$ 时两概率都趋于零。

`MODEL / ARGUED` 在两条等时腰面路线的模型中，只记录两批点击计数之差的绝对值，就能在探测时钟偏移至多为全程的 $1/12$、每张直方图的总变差误差至多为 $4.45\times10^{-8}$ 时区分两路。若允许时钟偏移达到全程的 $1/6$，并把第一批固定在起点，两路的五格直方图随探测时刻的变化可以完全相同。 [探测器标定与推导](appendix-d-agreement-counts-and-height-reuse.md#ou-waist-paired-count-difference)

<a id="readout-native-real-echo-blind-order"></a>

**一条固定尺度的原生弧往返时，只读余弦会在哪些时刻漏掉零点重抽？** `MODEL` 取原生直角构造 $t=1/2$ 的一条腿，再沿原路返回。两腿的端点重叠都为 $3/5$，在 $K=1$ 的单位中各耗钟时 $\tau=\log(5/3)$。每腿在同一局部时刻、以同一相位方向读取标记 $f_j(s)=\cos(\gamma_j s)$，在回转处重置读数时钟，$s$ 是标定增益乘局部钟时。从有限目录中选取至少两个互异的正纵坐标，各有正权重 $p_j$。以两次实读数之差的平方的一半为损失。若两腿保留同一高度，理想损失逐次为零。若回转处独立重抽，平均损失为 $G(s)=\operatorname{Var}_p f_j(s)$。[原生腿与对数钟时](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) · [冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

`ARGUED` $G(s_0)=0$ 当且仅当所有余弦取同一值 $c$。若 $|c|<1$，各导数的绝对值 $\gamma_j\sqrt{1-c^2}$ 不同，故 $G(s_0+x)$ 的最低项为 $\operatorname{Var}_p(f'_j(s_0))x^2$，系数严格为正。若 $|c|=1$，所有一阶导数为零，而二阶导数为 $-c\gamma_j^2$，最低项为 $\operatorname{Var}_p(\gamma_j^2)x^4/4$。因此以标定延迟为变量，每个盲点的阶数恰为二或四。若改用另一解析控制量 $u$，且 $s(u)-s_0$ 在该点恰为 $k$ 阶零，所见阶数就分别是 $2k$ 或 $4k$。

`CERT` 以前两个正纵坐标 $\gamma_1,\gamma_2$ 等概率制备，写 $A=(\gamma_1+\gamma_2)/2$、$B=(\gamma_2-\gamma_1)/2$。余弦与正弦分量的独立重抽损失分别为
$$
 G_{\cos}(s)=\sin^2(As)\sin^2(Bs),\qquad
 G_{\sin}(s)=\cos^2(As)\sin^2(Bs).
$$
取固定增益 $g=s_*/\tau$，$s_*=\pi/A$，在每腿终点读出。两余弦相同，两正弦异号。给目录值 $14.134725142,\,21.022039639$ 各加减 $3\cdot10^{-9}$，可得 $0.1787190984<s_*<0.1787190986$。在共同延迟偏差 $|x|\le0.001$ 内，
$$
 101x^2\le G_{\cos}(s_*+x)\le105x^2,\qquad G_{\sin}(s_*+x)>0.3299 .
$$
代入上述两式，并用 $1-(Ax)^2/6\le\operatorname{sinc}(Ax)\le1$ 即可核验。[Odlyzko 零点表与精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

若两腿各自的延迟误差均不超过 $0.001$，每次正弦测量另有不超过 $0.1$ 的绝对误差，每个读数相对 $s_*$ 的准确值至多偏移 $0.1+0.001\gamma_2<0.122$。准确的两高度正弦差为 $2\sqrt{G_{\sin}(s_*)}>1.154$。于是一对观测的绝对差大于 $0.5$ 当且仅当两个高度不同。独立试做五次，沿用高度时不会误报，独立重抽时五次均未检出不同高度的概率为 $1/32$。此数值用的是标定正弦值的逐次读数与上述确定误差界。

如果去掉“保留或独立重抽”的假设，扫描所有等增益回声能否恢复两段的先后关系？取完整中心泊松律的三个不同正纵标 $a<b<c$ 及其负纵标，令 $p_x$ 表示纵标 $x$ 的质量。在独立基准 $p_xp_y$ 上作一个有限调整。令 $A_{xy}=1$ 沿 $a\to b\to c\to a$ 以及反号后的同向循环，在两圈的反向边取 $-1$，其余取零。设

$$
P_\pm(x,y)=p_xp_y\pm\epsilon A_{xy},\qquad
0<\epsilon<\min_{A_{xy}\ne0}p_xp_y .
$$

这两个联合律都严格保正，具有相同的完整零点边缘，且在同时反号下不变。每行、每列的调整和为零。由于 $A$ 反对称，任意对称的两点读数在两律下期望相同，特别是对每个实数 $t$，$\mathbb E\cos(t(y-x))$ 都相同。

`ARGUED` 改用带顺序的 $C_\pm(t)=\mathbb E_\pm\cos(t(2y-x))$。两个期望之差只有有限项，即使全谱没有有限四阶矩，也能直接展开这项差。常数和二次项因行列和为零及反对称性而消失。对正圈，$\sum A_{xy}xy^3=(b-a)(c-a)(c-b)(a+b+c)$，负圈给出相同值。于是

$$
C_+(t)-C_-(t)=-4\epsilon(b-a)(c-a)(c-b)(a+b+c)t^4+O(t^6).
$$

因此这些正谱路径在所有单段读数和所有等增益回声上完全一致，但在充分小的非零滞后上，二倍增益就能辨出顺序。该构造保留了零点配对；新增的可观测量来自两段的不同权重。[无标签的四门相位配对算例](appendix-d-agreement-counts-and-height-reuse.md#ou-waist-paired-jitter-report)若只擦去两次抽取的共同阶段方向，[同环奇偶](ch03-s04-s09-two-leg-clock-sharing.md#ou-paired-cycle-parity-rank)仍可分辨单次无序律相同的秩 $9$ 与秩 $8$ 制备。

`ARGUED` 完整的联合律在什么观测条件下可辨？设两段的可能纵标都是已知可数集 $\mathcal Z$ 中的元素，联合律在 $(x,y)\mapsto(-x,-y)$ 下不变。选择增益 $g>0$，记 $\omega_{xy}=gy-x$。任意两个不同的有序纵标对至多在一个 $g$ 处有相同频率，故除去一个可数的例外集，其余每个增益都把所有有序对单射到实频率。对这样的 $g$，记录一个实函数 $C_g(t)=\mathbb E\cos(t\omega_{xy})$ 即可。反号对称使它等于复特征函数，因而

$$
P(x,y)=\lim_{T\to\infty}\frac1T\int_0^T C_g(t)e^{-it\omega_{xy}}\,dt .
$$

每个非目标原子的平均因子趋于零，且模长至多为一，故可在总质量有限的原子和中取极限。对有限时间也有可核查的误差界。在 $|x|,|y|\leq B$ 的有限表内选一个目标，其频率距其余表内频率至少为 $\delta_B>0$。若两段的边缘尾质量各至多为 $\tau_B$，用截至 $T$ 的积分估计该质量时，误差至多为 $2/(T\delta_B)+2\tau_B$。表内每个非目标频率的平均因子模长至多为 $2/(T\delta_B)$，表外所有点的总质量至多为 $2\tau_B$。

另一方面，任意有限个给定的余弦读数，即使另加所有等增益回声，也不能唯一确定全谱上的联合律。选 $N$ 个不同的正纵标。其上的反对称实矩阵有零行和时，空间维数为 $(N-1)(N-2)/2$，因为前 $N-1$ 个指标间的矩阵可以自由选，最后一列由行和确定。将其复制到反号的纵标上，并给独立基准加减足够小的倍数，两个候选仍有原来的边缘和反号对称性。每个附加余弦读数至多给一个线性条件。只要上述维数大于读数个数，就有非零调整对全部这些读数不可见。

`ARGUED` 已知有限纵标表时，增益和读数可以预先选定。设 $\mathcal S$ 为所有候选有序对，允许增益落在长度为 $L>0$ 的区间。对于 $y\ne y'$ 的每一对不同候选 $(x,y),(x',y')$，使频率差小于 $\delta$ 的增益区间长度至多为 $2\delta/|y-y'|$。对每对候选只计一次。只要 $\delta$ 小于所有相同 $y$ 情形下的非零 $|x-x'|$，且 $2\delta\sum_{y\ne y'}1/|y-y'|<L$，便可在这些区间的并集以外选一个增益。此时全表的不同频率至少相隔 $\delta$。

若制备支撑完全位于表内且联合律同时反号对称，将频率按绝对值合并为 $K$ 个不同的 $\nu_\ell\geq0$，质量记为 $w_\ell$。在 $\max_\ell\nu_\ell>0$ 时取 $0<\Delta<\pi/\max_\ell\nu_\ell$，令 $x_\ell=\cos(\Delta\nu_\ell)$。节点互异，第一类 Chebyshev 读数为 $C_g(j\Delta)=\sum_\ell w_\ell T_j(x_\ell)$，其中 $0\le j<K$。把基数多项式 $\prod_{\ell\ne i}(x-x_\ell)/(x_i-x_\ell)$ 展开为 $\sum_j a_{ij}T_j(x)$，即得 $w_i=\sum_j a_{ij}C_g(j\Delta)$。归一化给出零时刻读数。若质量可以在单纯形内部自由变化，由维数知至少需要 $K-1$ 个固定线性读数。已知边缘质量时，所需读数可以更少。若各读数误差可独立取号且绝对值至多为 $\epsilon$，该反演的精确最坏误差为 $\epsilon\sum_{j=1}^{K-1}|a_{ij}|$。[有序零点对的标定算例](appendix-d-agreement-counts-and-height-reuse.md#ou-ordered-ordinate-pair-calibration) 误差放大倍数取决于增益和采样间隔，它们共同决定插值节点。

下面几个实验共用同一个折叠读数。对每个端口，分析器在 $0,\pi/8$ 两个设置下将角度为 $\phi_j$ 的输运线的无序平方份额转成 $e^{4i\phi_j}=z_j^2$，其中 $z_j=e^{2i\phi_j}$。假定两端口共用安装相位及输运线因子，平方比 $X=(z_i\overline{z_j})^2$ 消去这两项。在制备和分析器设置匹配时，反射腰球的一转与两转路径的正交到达线给出相同的折叠读数。[腰球路径与端口角色](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)

**看过两次读数再选第三个增益。** `MODEL / ARGUED / CERT` 由经典 RH，非平凡零点在临界线上。取首三个正纵标 $\gamma_i$，两段的边缘权重均为 $(1/4,1/3,5/12)$，耦合 $P$ 在各次读取中固定。令 $g_k=k\pi/[64(\gamma_2-\gamma_1)]$，准确标定这个纵标差。记录 $r_k=-\mathbb E\cos(2Y_k)$，其中 $Y_k$ 是 $4g_k(\Gamma_2-\Gamma_1)+\pi/2+e_k$ 到 $2\pi\mathbb Z$ 的距离。角误差 $e_k$ 独立于纵标对，关于零对称且绝对值至多为 $0.009$。同一制备在各增益共用未知衰减 $\lambda=\mathbb E\cos(2e_k)$。记 $c_{k,ij}=\cos(8g_k(\gamma_j-\gamma_i))$，则 $r_k=q_0+\sum_{i<j}c_{k,ij}q_{ij}$，其中 $q_0=\lambda\sum_iP_{ii}$，$q_{ij}=\lambda(P_{ij}+P_{ji})$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [纵标区间](appendix-a-cayley-label-information.md#ou-cayley-full-spectrum-gain)

取 $u_i=e^{4ig_3\gamma_i}$。在两段上各保留相位与其共轭，加上一个共用常数，所得带标签格拉姆矩阵在至少两条边 $ij$ 的质量为正时秩为五。先读 $k=3,19$，记 $D=r_{19}-r_3$。这两个设置在边 $12$ 的系数相等，在边 $13,23$ 的系数之差符号相反。若 $D=0$，读 $k=35$，秩五恰对应 $r_{35}\ne r_3$。若 $D\ne0$，读 $k=1$。秩至多四时唯一可占据的边 $ij$ 由 $D$ 的符号决定，正号选 $13$，负号选 $23$。比较 $(c_{1,ij}-c_{3,ij})D$ 与 $(c_{19,ij}-c_{3,ij})(r_1-r_3)$，两者不等恰对应秩五。

例如，按 $(q_0,q_{12},q_{13},q_{23})$ 排列，以 $((1+\cos(0.018))/2-1/8,0,1/8,0)$ 为起点，再加 $10^{-6}(-c_{3,12},1,0,0)$。两组质量归一化后都可将边质量平均分给两个方向，再由边缘权重补齐对角项。带标签的秩从四变为五，而 $k=3,19,35$ 的读数都相同。两次初读之差为正，自适应选择 $k=1$，此处报告差约为 $5.412\times10^{-7}$。[分支判据、最少读数与误差界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7377662276)

**用格拉姆矩阵与一个功率和估计两段延迟。** `MODEL / ARGUED / CERT` 取 $\zeta$ 的首三个正零点纵标 $\gamma_i$。引入的临界线定理给出相应的零点 $1/2+i\gamma_i$。制备中两段均使用这三个纵标，已知权重为 $(1/4,1/3,5/12)$，允许任意耦合。每段在受控延迟前后使用同一纵标和校准。将两段各自的 $X_{\mathrm{after}}\overline{X_{\mathrm{before}}}$ 建模为 $A=u e^{4ih_1\Gamma_1}$ 与 $B=v e^{4ih_2\Gamma_2}$，其中 $u,v$ 为固定但未知的单位相位，可随制备而变。取 $h_1,h_2\in[0.0822,0.0978]$，并限制 $|h_1-h_2|\le0.004$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [纵标区间](appendix-a-cayley-label-information.md#ou-cayley-full-spectrum-gain)

保留 $f=(1,A,B,AB)^\top$ 的精确带标签复格拉姆矩阵 $G=\mathbb E[ff^*]$。矩阵中与常数探针对应的条目分别给出两段的一次谐波功率。再用同一组权重 $w_i$ 取得一个实数读数，即二次谐波的功率和。

$$
R_k(h)=\left|\sum_i w_i e^{4ikh\gamma_i}\right|^2,\qquad T=R_2(h_1)+R_2(h_2).
$$

在这个延迟区间内，$R_1$ 严格凸，$R_2$ 严格递减。同一个一次谐波功率若对应两个不同的延迟，两者就夹住 $R_1$ 的最小点。这些小区间随功率提高而逐一套在外面，故 $R_2$ 在较大区间上的降幅严格更大。若两组不同的延迟都符合相同的 $G,T$，两段延迟必向相反方向改变，且各自跨过的区间有相同降幅。因此两区间重合，两种拟合只交换了延迟。逐坐标取中点，可把每段的误差控制在 $0.002$ 以内。

在 $0.09045844$ 与 $0.09045847$ 之间有一个延迟 $a$，使 $R_1(a)=R_1(a+0.004)$。令两段独立抽取，并选相位使各段的复均值为正实数。这样 $(a,a+0.004)$ 与 $(a+0.004,a)$ 的整个格拉姆矩阵及功率和都相同，且共同格拉姆矩阵的最小特征值大于 $0.4595$。因此 $0.002$ 是精确的误差界。只保留格拉姆矩阵时，即使每种拟合的两段延迟在其内部相等，两种拟合也能相差超过 $0.01045563$。[延迟界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370951773)

**擦去一个素数后的共用读数。** `MODEL / ARGUED` 谱窗随高度移动时，即使增加读数，也可能难以辨认哪些槽位共用抽取。从 $\{2,3,5,7\}$ 擦去一个已知素数，记余下三者为 $p<q<r$。每轮独立抽取两个正零点纵标 $\Gamma_0,\Gamma_1$，抽样权重是解析重数乘以 $W_T(\gamma)=(1-2|\gamma/T-3/2|)_+$。保留七个有向槽 $pq,pq,pq,qr,qr,qr,rp$ 的顺序。掩码由低位到高位为各槽指定一次抽取，末位固定为零，掩码与纵标独立。取素数 $j$ 处的校准因子为 $e^{2i\Gamma\log j}$，则槽 $ij$ 给出平方比 $e^{4i\Gamma\log(i/j)}$。

掩码 $7$ 的两个三槽组各用一次不同的抽取，掩码 $63$ 的两组共用一次抽取。末槽在两种掩码下都用 $\Gamma_0$。取前两组各自的首槽之积，记 $\varphi_T(t)=\mathbb E e^{it\Gamma_0}$。掩码 $7$ 给出 $\varphi_T(4\log(p/q))\varphi_T(4\log(q/r))$，掩码 $63$ 给出 $\varphi_T(4\log(p/r))$。当单次抽取的两条边相位在二维环面上取 Haar 均匀分布时，二者的整条记录同分布。

由经典 RH 给出的临界线和尖截断兰道估计，对任一种擦除，若报告总次数至多为 $\lfloor\log T/(4\log 35)\rfloor$ 的全部 Laurent 矩，两种掩码的逐项矩差均为 $O(T^{-1/2}\log T)$，常数对该次数范围内的所有矩一致。两个掩码的点质量在最大范数下相差 $1$，而两份矩报告的中点到各自报告的距离至多为上述上界的一半。 [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [尖截断兰道估计](appendix-c.md#尖截断的陆道和) · [次数界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365674776) 以实际带符号纵坐标准备四次点击时，[三份滞后分布可完全相同](appendix-d-agreement-counts-and-height-reuse.md#ou-actual-zeros-three-lag-match)，即便两路的末端投影份额不同。第四个正滞后可区分所给总体分布。

## C.9.4 每条较短子路径都已标定，整段拼接还有自由度吗？ {#readout-ou-native-proper-route-marginals}

设一条路径含 $m\geq3$ 段。即使每个真子集上的纵标联合律都相同，两种制备仍可在整段相位上分开。取两个不同的正零点纵标 $a<b$，令 $u$ 在 $a,-a$ 处分别取 $1,-1$，令 $v$ 在 $\pm b$ 处取 $1$、在 $\pm a$ 处取 $-1$，其他点均取零。记 $k=2\lfloor m/2\rfloor$。由完整独立联合律 $\prod_j p_{x_j}$ 出发，加减如下有限扰动：

$$
\epsilon\prod_{j=1}^{k}u(x_j)\prod_{j=k+1}^{m}v(x_j).
$$

取充分小的 $\epsilon>0$，两联合律在原支撑上都严格为正。它们同时反号时不变，且对任意遗漏的坐标求和都使扰动消失。每个真子路径即使能记录完整的带符号纵标，也得到同样的联合律。对等正滞后 $t$，全程相位 $e^{it\sum_jx_j}$ 的两个期望之差却为实数

$$
2\epsilon(2i\sin(at))^k[2(\cos(bt)-\cos(at))]^{m-k}.
$$

`ARGUED` 此差在 $t\downarrow0$ 时的首个非零阶为 $2\lceil m/2\rceil$，这是有限支撑扰动、所有真边缘相同及全体反号对称时能出现的最低阶。遗漏某个坐标的单项式由真边缘决定，因而相消。其余单项式总次数至少为 $m$，反号对称又使奇总次数消失。上式达到下界。若预先知道纵标沿路径构成一阶 Markov 链，则起点分布和相邻两段的联合律已足以恢复全程，因为转移概率是相邻联合质量除以其正的起始状态质量。

一个四格算例保留全部三格边缘；均匀抽取两个读数作参考后，合格的四阶符号却有条件均值 $u$。 [测量设置与推导](appendix-d-agreement-counts-and-height-reuse.md#ou-unlabeled-quartet-reference-pairs)

共用振荡钟的符号若按两态 Markov 链切换，固定偏移和线性漂移会在多次曝光中留下三个干扰项。在留态概率为 $5/16$ 的算例中，四个曝光序号的带符号权重足以同时消去三项，保留超过理想均值差的 $99.4\%$。 [转移递推与读数权重](appendix-a-transfer-spectrum.md#ou-transfer-anti-persistent-clock-drift)

**参考点漂移下的折叠时钟。** `MODEL / ARGUED / CERT` 对[腰球面上的等长路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)，假设理想测地接合、静态乘积度量、相同的恒定亚光速及共同初始指针的平行输运。以两条不同终端指针的角平分线注册切平面，两路指针的平方分量相同。另设带符号探测器，将相反的横向分量标定为制备 $Re^{\pm ia}$。由引入的临界线定理 [@thm-ou-ch03-imported-rh]，非平凡零点为 $1/2+i\gamma$。取 [@ex-ou-first-two-ordinates-prime-certificate] 中的首两枚正纵标，设 $a=\gamma_1/24$、$b=\gamma_2/22$。用对称 theta 尾部积分 $M(z)=\int_1^\infty\sum_{n\ge1}e^{-\pi n^2t}(t^{z/2}+t^{(1-z)/2})\,dt/t$，记 $Q(t)=M(1/2+it)/M(1/2)$、$R=Q(a)$、$u=R\cos(2a)$、$v=R\sin(2a)$、$k=Q(b)\sin b$。$M$ 的反射对称性由 [Mellin 重构](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction) 给出。

先固定参考点，再等概率抽取两路共用的振子相位 $\pm a$，将两种制备乘以同一个单位复相位因子。第一种制备位于 $(R,0)$ 或 $(u,v)$，第二种位于 $(R,0)$ 或 $(u,-v)$，两路在相反的时钟符号处达到实轴点。三个同时读取的参考通道为 $A=(r,s)$、$B=(j,k+h)$、$C=(l,-k+w)$，每个漂移坐标的绝对值至多为 $\eta=1/20$。每份报告将四点的全部六条平方弦长排序。两路各自的精确报告律相同，当且仅当 $s=0$、$h+w=0$ 且 $j=l$。共同的参考点间弦长在排序表的 $\ell^1$ 距离中相消。

保留共用时钟符号，求两种相位下表距的平均值，并允许每份报告独立地在非负排序表内移动，$\ell^1$ 误差半径为 $\epsilon$。此标定下最坏情形的平均距离为 $2(E-\epsilon)_+$。保持镜像的漂移给出 $E=2v(k-\eta)-(R-u)\eta$，任意共同漂移给出 $E=2v(k-\eta)-(3R-u)\eta$。由纵标区间和 $1-4t^2/121\le Q(t)\le1$，分别得 $1.32<E<1.40$ 和 $1.22<E<1.302$。达到锐阈值时两种相位下的配对报告均可取中点重合。非镜像漂移可能使单个相位更早失去分辨力。

有理算例取 $(R,u,v,k)=(1,5/13,12/13,4/5)$，$A=0$、$B=(1/20,k)$、$C=(-1/20,-k)$。参考点的质心为零，三张表的弦长平方和均为 $407/50$，但以排序表的 $\ell^1$ 距离为代价，两路各自的精确报告律之间的 Wasserstein-1 距离为 $1/13$。估计报告律需要独立试验。探测器、振子和 Mellin 传递均为该几何实验的额外仪器假设。[推导与有理数精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336413437) 若只保存无标号四格记录的六个特征函数读数，两路即使使用相同的逐格输入标签边缘分布，各按本路线的确定性读数函数校准并加噪后，六项报告也可完全相同。测得的单格边缘允许有差别。附录给出两套制备与误差分布，在同一解上逐项核算。 [测量设置与推导](appendix-d-agreement-counts-and-height-reuse.md#ou-four-slot-character-compression)

## C.9.5 已验证的 RH 对平滑后的素数余项给出什么？ {#readout-ou-rh-prime-smoothing-window}

冻结定理 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 证明了 Mathlib 命题 $\mathrm{RiemannHypothesis}$，[第 3 章的 Fejér 间隙定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap)给出可直接使用的冻结等价式。记 $U$ 为该定理的积分 Mangoldt 余项，$M$ 为其第一 Li 质量。对每个 $0<c<1/48$，存在阈值，使 $U(x)\leq M\sqrt{x}-c(\log x)^2$ 对此后所有 $x$ 成立。[Lean 与 Mathlib 的核验说明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

能否直接用有限个素数幂测量一个取遍零点的几何量？在乘积腰部固定第二个观察者，让第一个沿子午线移动。写 $f(s)=\cos(\sqrt2 s)/\sqrt2-1/2$、$q(s)=2+1/f(s)$、$r_0=f(0)$、$q_0=q(0)$。在前述共同规范动能系数的模型中，移动前后的系数比为 $e^{-(q(s)-q_0)/2}q_0/q(s)$。以 [@thm-ou-ch03-imported-rh] 为输入，对每个正零点纵标 $\gamma$ 取 $s_\gamma=r_0\arctan(1/(2\gamma))$。将系数比从一减去，再按零点重数加总，记所得读数为 $D$。每项随 $\gamma$ 的增大量级为 $\gamma^{-2}$，所以总和收敛。

令 $v_\gamma=(1+\gamma^2)^{-1}$。单个亏量是 $v_\gamma$ 的解析函数，因为 $\sin^2(s_\gamma/r_0)=v_\gamma/(4-3v_\gamma)$，而腰部剖面对 $s$ 为偶函数。把完成函数 $\xi$ 的零点按正负纵标配对，$-\partial_z\log\xi(1/2+\sqrt{1-z})$ 的第 $j-1$ 个幂次的系数就是 $\sum_{\gamma>0}v_\gamma^j$，其中 $j\ge1$。在 $z=0$，素数幂通过 $\zeta'/\zeta$ 在 $3/2$ 的绝对收敛级数给出这些矩，还须计入完成函数中的极点消去因子和伽马因子。

同一生成函数的展开中心可以右移，以便实际截断素数。取 $a=\sqrt{400-401t}$，在 $s=1/2+a$ 将每个素数幂的贡献展开到 $t^{134}$。使用 $n\le4096$ 的全部 $604$ 个素数幂及显式无穷位与极点项，连同第一正纵标大于 $14$ 的已知界，得到 $0.0026395476766742848848<D<0.0026395476766742848878$。其中高阶几何项的总误差小于 $3.58\times10^{-22}$，删去其余素数幂的误差小于 $1.07\times10^{-21}$。这也给出误差放大的具体尺度。在所用归一化下，若每个保留的 $\Lambda(n)$ 都有至多 $\epsilon$ 的独立绝对扰动，有限读数的最大附加绝对误差约为 $0.01075058\,\epsilon$。这个系数是该线性读数从输入最大范数到输出绝对值的算子范数。[配对零点、有限素数幂与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7355539516)

同一套零点标尺还能检验自由落体短尺的方向差。在双腰部初始片上取零外曲率与零规范电场，以两侧的标架联络提供磁场，并让其他物质的初始空间应力各向相同。设 $q=q(s_\gamma)$。角向单位短尺相对于经向单位短尺的初始长度加速度为 $T_c(q)=ca(q)-b(q)$，其中 $a(q)=q^4/4-q^2$、$b(q)=q^2/2-q$。所有短尺共用一个带引力归一化的规范系数 $c>0$。高零点处 $q-q_0\sim\sqrt2/(8\gamma^2)$。要使全部正零点上的绝对读数之和有限，单项须趋零，因而唯一的选择是 $c_0=b(q_0)/a(q_0)$。余下单项按 $\gamma^{-2}$ 衰减，由零点计数律可和。

若把腰点当作仪器零位，读数变为 $S_c(\gamma)=T_c(q)-T_c(q_0)$。所有系数都给出有限的绝对和。再给每枚零点以权重 $\gamma$，就必须消去关于 $q-q_0$ 的一次项，因为正零点上的倒纵标之和发散。这唯一选出 $c_f=b'(q_0)/a'(q_0)$。以 $\gamma^p$ 加权时，同一选择适用于 $1\le p<3$。在此标定下，$q-q_0$ 的二次项系数为正，去背景读数按 $\gamma^{-4}$ 衰减。因此 $p\ge3$ 时，没有常数系数能使加权绝对和有限。以上两种标定下，未加权的原始总量约为 $0.01748586650878248$，未加权的去背景总量约为 $9.50033606253056\times10^{-7}$。同一算术谱容许两种系数，区分它们的是仪器零位和权重。若常数背景未知、单次绝对误差至多为 $\epsilon$，在窗口内取 $a(q)$ 的最大与最小值之差 $R$，由两端点反演系数的最坏绝对误差恰为 $2\epsilon/R$。在高处的窗口 $[T,2T]$，这个误差增益按 $T^2$ 增长。[初始潮汐、有限素数幂与完成函数的独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356630248)

`ARGUED` 令 $L=\log x$，在观测窗口中取均值为零、方差为 $v$ 的实位移 $S$，且 $|S|\leq h$。只要 $L-h$ 超过上述阈值的对数，便有

$$
\mathbb E\,U(e^{L+S})\ \leq\
M e^{L/2}\mathbb E e^{S/2}-c(L^2+v).
$$

这是逐点不等式对正概率核取平均的结果。平滑主项保留指数矩，二次间隙得到方差修正。若使用两个独立的有界中心化位移，复合窗口的指数矩是两项之积，方差是两项之和。若两段复用同一个等概率正负号，分别移动 $\pm a,\pm b$，复合窗口的指数矩为 $\cosh((a+b)/2)$，方差为 $(a+b)^2$。独立时这两项分别为 $\cosh(a/2)\cosh(b/2)$ 与 $a^2+b^2$。将路径时钟的偏移识别为这里的 $S$ 是另加的仪器假设。 对四面体对称制备的三次指针，指定正权实验的跨高度平均使反演的最坏误差增益升至约 $14.01458$ 倍。[指针标定与素数幂复算](appendix-a-native-haar-moment-denominators.md#ou-native-cubic-prime-averaging)

**有纵坐标误差时的两次标定读数（手工推导，`ARGUED`）。** 由[经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，共轭零点 $1/2\pm i\gamma$ 的配对权重为 $2/(\gamma^2+1/4)$。每个正纵坐标按重数计入。把它移到正实数 $f(\gamma)$，保留原权重 $2/(\gamma^2+1/4)$，并要求 $|f(\gamma)-\gamma|\leq\pi/[3\log\max(2,\gamma)]$。在归一化差额 $M-e^{-t/2}U(e^t)$ 的显式零点和中，以 $\cos(tf(\gamma))$ 代替 $\cos(t\gamma)$。取固定 $h>0$，在 $t=y\pm hye^{-y/2}$ 各读一次并取平均，两次使用同一组重建高度。

在中心时刻 $y$，高度不超过 $e^{y/3}$ 的相位都可以移到 $2\pi$ 的整数倍。在 $\gamma=e^{y/3+u}$、$u>0$ 处，容许的最大相位位移距半圈还差 $\delta=\pi u/(y/3+u)$。残余代价的角平均为 $(\delta-\sin\delta)/\pi$，在 $\delta$ 趋零时按三次方衰减。加权零点计数给出首项系数 $\frac{3\pi}{2}\int_0^\infty u^3e^{-u}\,du=9\pi$。在每个充分靠后的单位窗 $[Y,Y+1]$ 内，除去由原零点谱决定、总长度为 $O(Y^8e^{-Y/3})$ 的例外集，平均差额的下确界渐近于 $9\pi e^{-y/3}/y^2$。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365494068)

<a id="ou-composable-prime-windows"></a>[可拼接的平滑窗口](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)

<a id="ou-local-prime-power-recovery"></a>[从局部二阶差分恢复素数幂](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery)

<a id="ou-prime-power-jump-clock"></a>[素数幂跳跃钟](ch03-s04-s09-s01-prime-jump-calibration.md#jump-prime-power-clock)

### C.9.5.4 临界线上的零能否成为可独立细分时钟的消光点？ {#ou-rh-null-independent-clock}

`ARGUED` 取实际的非平凡零点 $1/2+i\gamma$，$\gamma>0$。已核验的 RH 把全部非平凡零点放在这条线上。若把该零点进一步解释为几何钟在频率 $\gamma$ 上的完全消光，独立拼接给出一个直接检验。令 $\phi(\xi)=\mathbb E e^{i\xi X}$ 为全路实位移的特征函数，方差为 $V<\infty$。假定全路可按任意正整数 $n$ 等分成独立同分布、有限方差的增量。则对所有实频率都有

$$
|\phi(\xi)|\ge \exp(-V\xi^2/2).
$$

每一段的方差为 $V/n$。将每段位移中心化只改变其特征函数的相位。由 $\cos u\ge1-u^2/2$，段特征函数的模至少为 $1-V\xi^2/(2n)$。在该下界为正时取 $n$ 次幂，再令 $n$ 趋于无穷，即得结论。高斯钟在每个频率取等。若实际幅度上界为 $0<\eta<1$，该模型要求 $V\ge2\log(1/\eta)/\gamma^2$；完全消光排除了这种具有有限方差的任意独立细分。

`ARGUED` 只要求一次给定的 $n$ 等分时，完全消光有更精确的代价。若 $\phi(\gamma)=0$，则每一段在该频率的特征函数也为零。对实数 $u$ 有 $\cos u\ge\pi/4-u^2/\pi$。两边之差为偶函数，在 $[0,\pi/2]$ 上由 $\sin u\ge2u/\pi$ 知其递减，在 $[\pi/2,\infty)$ 上递增，最小值为零。应用于中心化的每段，取期望得到

$$
n\le\frac{4V\gamma^2}{\pi^2}.
$$

每段独立等概率地取 $\pm\pi/(2\gamma)$ 时恰取等号。因此用一个 ζ 零点校准频率，与要求探测器在这个频率出现零幅度，有不同的实验后果。

`ARGUED` 如果同一增量在两个不同的预定频率都消光，还能提高方差下限。取 $0<\gamma<\lambda$，令 $r=\lambda/\gamma$、$a=\pi/2$、$c=4/\pi-1$。若具有方差 $V$ 的全路是 $n$ 个独立同分布增量之和，且全路特征函数在 $\gamma,\lambda$ 均为零，则

$$
\frac{V}{n}\ \ge\ \frac{a^2}{\gamma^2}
+\frac{c}{\lambda^2}\cos^2(ar).
$$

为证此式，取中心化的一个增量乘以 $\gamma$ 得 $U$，于是 $\mathbb E\cos U=\mathbb E\cos(rU)=0$。置 $h(u)=u^2-a^2+2a\cos u$。上一段的二次下界有如下稳定性形式：$h(u)\ge c(|u|-a)^2$。由偶性取 $u\ge0$。当 $u\ge a$ 时，$h'(u)\ge2(u-a)$，从 $a$ 积分即得。若 $0\le u<a$，令 $y=a-u$，则 $h(u)/y^2=1-2a(y-\sin y)/y^2$。函数 $(y-\sin y)/y^2$ 在 $(0,a]$ 递增，因为其导数的符号由 $2\tan(y/2)-y\ge0$ 决定。在 $y=a$ 处取到的比值为 $c$，故此径向二次界中的常数最优。

利用余弦的 Lipschitz 性质，$|\cos(ar)|\le r\,\mathbb E||U|-a|\le r\sqrt{\mathbb E(|U|-a)^2}$。将这条不等式代入 $\gamma^2 V/n-a^2=\mathbb E h(U)$ 即得结论。

`CERT` 对前两个正零点纵标，从零点序号作区间计算给出单频下界约 $0.01234994$，上述双频下界超过 $0.01264672$，提高逾 $2.40\%$。这里计算的是必要方差下界。

`ARGUED` 双频下界中额外一项为零恰对应 $r$ 为奇整数，此时单频取等的对称二点分布也在第二频率消光。

### C.9.5.5 前两个正零点同时消光时，最优增量是什么？ {#ou-two-ordinate-null-optimum}

`ARGUED` 对前两个正零点纵标 $\gamma,\lambda$，实际可以求出最小方差。令 $r=\lambda/\gamma$，$s=2\pi/(1+r)$，$C=s^2/(1-\cos s)$。在上述独立同分布细分模型中，同时消光的最小单段方差为

$$
\min\frac Vn=\frac{C}{\gamma^2}=0.0175834007574\ldots .
$$

这比只在 $\gamma$ 消光的最小值高约 $42.37635\%$。在减去平移之后，唯一达到最小值的增量只有三个可能位移。其非零总概率为 $w=1/(1-\cos s)$，两个位移 $\pm s/\gamma$ 各占 $w/2$，其余概率集中在零。由于 $rs=2\pi-s$，两个频率的余弦在支撑点上相等，并且加权平均为零。

`ARGUED` 对中心化的缩放位移 $u$ 构造同一个代价函数，令

$$
B=\frac{C-2s/\sin s}{1+r},\qquad A=C-B,\qquad
D(u)=u^2-A(1-\cos u)-B(1-\cos(ru)).
$$

有 $D(0)=D'(0)=D(s)=D'(s)=0$。只要 $D$ 在全轴非负，双频消光就给出 $\mathbb E u^2\ge A+B=C$。下面的区间核验还确定了取等支撑集。

`CERT` 用前两个零点的区间值计算得 $5<A<6$、$B<0$、$9/4<s<11/4$。由偶性只需检查非负半轴。对 $u\ge4$，有 $D(u)\ge u^2-2A>0$。将 $[0,4]$ 等分为 $4096$ 个宽 $1/1024$ 的闭区间，在每个区间上用向外舍入的区间算术代入公式。在 $[0,1/2]$ 和 $[9/4,11/4]$ 中，对 $D''(u)=2-A\cos u-Br^2\cos(ru)$ 得统一下界 $0.49$；其余区间上对 $D(u)$ 得统一下界 $0.077$。两个含接触点的区间上严格凸，故 $D$ 仅在 $0,\pm s$ 取零。达到下界要求概率全在这三点上；均值与消光条件随即确定上述三个概率。[零点数据](https://www.lmfdb.org/zeros/zeta/)

`ARGUED` 有限精度下，可用同一个 $D$ 检查观测结果。仍取前两个正零点纵标，并假设全路实际特征函数的模在 $\gamma,\lambda$ 处分别至多为 $\eta_1,\eta_2$。读数带误差时，可将测得的模加上误差半径作为上界。令

$$
E=\gamma^2 V/n-C+A\eta_1^{1/n}+|B|\eta_2^{1/n}.
$$

则必须 $E\ge0$。对任意 $h>0$，一个中心化后乘以 $\gamma$ 的增量 $U$ 还满足

$$
\Pr\{\operatorname{dist}(U,\{0,-s,s\})\ge h\}
\le \frac{E}{\min(0.077,\,0.245h^2)}.
$$

独立同分布拼接使段特征函数的模等于全路模的 $n$ 次方根。将两处实部的绝对值以上述根界住，得到 $0\le\mathbb E D(U)\le E$。前述区间证据在两个接触邻域给出 $D''\ge0.49$，从最近的接触点积分两次便得 $D(u)\ge0.245\,\operatorname{dist}(u,\{0,-s,s\})^2$。其他位置的下界为 $0.077$，包括解析控制的外尾。对支撑邻域外的事件取期望得概率界。例如在 $n=2$ 时，若两个全路幅度上界均至多 $0.01831$，含噪双频检验给出的单段方差下界仍严格高于在第一频率精确消光所需的最小值；代入 $(C-(\pi/2)^2)/(A+|B|)>0.13535$ 即可核实。

### C.9.5.6 两条正交腿可否分担不同频率的消光？ {#ou-orthogonal-leg-null-allocation}

`ARGUED` 对球面直角三角形，令 $t(a)=-\log\cos a$，则直弧的 $t$ 是两腿的 $t$ 之和。假定各腿的位移方差按 $t$ 分配，两腿独立，且允许它们使用不同的位移分布。记较长腿所占的方差份额为 $p\in[1/2,1)$。沿用前两个零点频率，令 $v_1=(\pi/(2\gamma))^2$、$v_2=(\pi/(2\lambda))^2$，$v_{12}=C/\gamma^2$。就这个给定三角形而言，折路在两个频率均消光的最小总方差为

$$
V_{\min}(p)=\min\left\{\frac{v_{12}}{p},\
\max\left(\frac{v_1}{p},\frac{v_2}{1-p}\right)\right\}.
$$

每个消光频率至少使一个段特征函数为零。若同一腿负责两频率，把两个消光都放在较大份额上最省方差。若两腿各负责一个，因为 $v_1>v_2$，将较大方差需求分给较大份额使总要求最小。单频的对称二点分布与双频的三点分布分别达到这些需求。任一腿如有剩余方差，可再加一个独立中心高斯位移，原消光仍然成立。于是两个分配界都可达。

`ARGUED` 较大份额小于 $v_{12}/(v_{12}+v_2)\simeq0.758995$ 时，两腿各负责一个频率最省；超过此值时，两个消光放在同一腿最省。等份时 $V_{\min}(1/2)=2v_1\simeq0.02469989$，若进一步要求两腿同分布，则最小值增至 $2v_{12}\simeq0.03516680$。直接观察一条弧的增量也可选为两腿分布的卷积，故这个三角形的直折读数可完全相同。跨所有三角形使用共同的、只依赖弧长的观测规则，还需要额外的一致性条件。

### C.9.5.7 共用同一随机位移的时钟如何从分段读数中辨认？ {#ou-coherent-null-clock-rigidity}

`ARGUED` 以可加的几何时间 $t=-\log\cos a$ 参数化，固定终点时刻 $T>0$。令 $X_0=0$，并设实过程 $X_t$ 已中心化，具有平稳增量和有限二阶矩。写 $v(t)=\mathbb E X_t^2$。对 $0<p<1$，分段后相对线性插值的均方差恰为

$$
\mathbb E(X_{pT}-pX_T)^2=(1-p)v(pT)+p\,v((1-p)T)-p(1-p)v(T).
$$

由平稳增量，$\mathbb E(X_T-X_{pT})^2=v((1-p)T)$，展开这一个平方就确定了所需协方差。若对 $[0,T]$ 中每个时刻都有 $v(t)=(t/T)^2v(T)$，右边恒为零。因此每个固定的 $p$ 均满足 $X_{pT}=pX_T$ 几乎必然成立；在任意指定的有限划分中，所有增量都共用同一个随机量。反过来，这种共用位移给出二次方差。若在两个内部时长处，实测方差偏离这条以 $v(T)$ 为端值的二次律分别至多 $\epsilon_1,\epsilon_2$，上式直接给出均方差至多 $(1-p)\epsilon_1+p\epsilon_2$。取线性方差 $v(t)=(t/T)v(T)$ 时，同一均方差则为 $p(1-p)v(T)$。

`ARGUED` 在 $T$ 处为 $X_T$ 选用前述同时消光的三点最优律。共用位移给出特征函数 $\phi_t(\xi)=\phi_T((t/T)\xi)$，所以时长 $t>0$ 处有两个可追踪的消光频率 $T\gamma/t$、$T\lambda/t$。每个给定划分都有相同的全路位移，且分段读数之间有可检验的完全相关。将黎曼零点的纵标选作终点时刻的标定频率是此处的观测假设。

<a id="ou-prime-readout-clock-identification"></a>[一次完整的素数读数何时能标定整只钟？](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-identification)

<a id="ou-mangoldt-probe-stability"></a>[从素数幂读数恢复路径时，反演在哪个权重下稳定？](ch03-s04-s09-s01-prime-jump-calibration.md#jump-mangoldt-probe-stability)

### C.9.5.10 带误差的正交拼接能否确定一条精确的极限律？ {#ou-prime-observed-refinement}

`ARGUED` 仍令几何时间为 $t=-\log\cos a$。在固定有限时段上，取中心化的位移律 $K_t$，设 $K_0=\delta_0$，且 $\operatorname{Var}(K_t)\le Dt$。选定正方差的高斯分辨率核 $G$。用[标定所得的两个素数探针](ch03-s04-s09-s01-prime-jump-calibration.md#jump-mangoldt-probe-stability)比较同一三角形的直弧和两条独立正交腿。记平滑后的差为 $f_{s,t}=G*(K_{s+t}-K_s*K_t)$。假设对该时段内所有三角形和某个 $q>1$，观测误差满足

$$
\left(\|\mu_a*f_{s,t}\|_2^2+\|\mu_b*f_{s,t}\|_2^2\right)^{1/2}
\le L(s+t)^q,\qquad H=\frac{\sqrt5\,L}{0.02629}.
$$

于是有唯一一族精确符合独立拼接的概率律 $\bar K_t$，其在这个分辨率下与 $K_t$ 相差 $O(t^q)$。具体地，

$$
\|G*(K_t-\bar K_t)\|_2\le \frac{Ht^q}{1-2^{1-q}}.
$$

`ARGUED` 上节的双探针界给出 $\|f_{s,t}\|_2\le H(s+t)^q$。令 $Q_j(t)=K_{t/2^j}^{*2^j}$，上标表示独立卷积次数。从第 $j$ 层到下一层有 $2^j$ 次可逐一替换的二等分。在其他段上与概率律卷积是 $L^2$ 收缩，故相邻两层的平滑差至多为 $Ht^q2^{-j(q-1)}$。求和得柯西列和所示误差界。所有 $Q_j(t)$ 的均值为零、方差至多为 $Dt$，故其概率律紧。任何弱收敛子列与 $G$ 卷积后的分布都对应同一个 $L^2$ 极限，可用紧支撑光滑函数检验。高斯乘子处处非零，故各弱极限相同，记作 $\bar K_t$。

把时长 $(s+t)/2^j$ 的一段与时长 $s/2^j,t/2^j$ 的两段比较，再将这种替换独立重复 $2^j$ 次，总平滑差至多为 $H(s+t)^q2^{-j(q-1)}$。取弱极限便得 $\bar K_{s+t}=\bar K_s*\bar K_t$。若另一精确族在同一分辨率下有 $O(t^q)$ 误差，以其短段逐个替换 $Q_j(t)$ 的所有因子，同样的上界趋于零，故得到同一族。该结论给出了在指定观测误差、方差界和独立拼接假设下的唯一性判据。

`ARGUED` 线性阶的误差预算可以在每一层都达标，同时留下两个不同的极限。固定 $0<c<D$ 与时长 $T>0$，对 $0<t\le T$ 取零均值高斯律，其方差为

$$
v(t)=t\big[D+c\cos(\pi\log_2(t/T))\big],\qquad K_0=\delta_0 .
$$

该规则只读取弧长给出的几何时间。它在原点随机连续，且总时长为 $t$ 的任意独立细分，其总方差都不超过 $(D+c)t$。对 $s+t\le T$ 有 $|v(s+t)-v(s)-v(t)|\le2c(s+t)$。记 $G_w$ 为方差 $w$ 的高斯核。由 $\partial_w(G*G_w)=G''*G_w/2$ 和卷积收缩，两条路线的平滑差至多为 $c\|G''\|_2(s+t)$。每个素数探针再将该界乘以自身的有限总质量，所以全部双探针观测均满足 $q=1$ 的缺陷界。

然而 $T/2^j$ 的独立短腿重复 $2^j$ 次后，总方差为 $T[D+c(-1)^j]$。奇偶两列给出不同的高斯律，在固定的高斯分辨率下仍可区分。同一个误差阶也允许多种精确的近似：对任意 $E\ge0$，方差为 $Et$ 的高斯半群与给定 $K_t$ 的平滑差都是 $O(t)$。因此单凭线性阶的局部拼接精度，无法保证反复正交细分收敛，也无法选定唯一的精确时钟。

`ARGUED` 有些比任意固定超线性幂次更慢的精度仍足以恢复精确时钟。设双探针观测的局部缺陷至多为 $Lh\omega(h)$，其中 $h=s+t$，$\omega$ 非负且随 $h$ 单调不减。保留相同的中心化和方差条件。若对端点时长 $T$ 有

$$
\sum_{j\ge0}\omega(T/2^j)<\infty ,
$$

上面的逐层替换给出 $\|G*(K_t-\bar K_t)\|_2\le Ht\sum_{j\ge0}\omega(t/2^j)$。级数尾部控制表明这个界在 $t\downarrow0$ 时是 $o(t)$。在固定的 $s+t$ 处证明精确拼接，只需 $\omega((s+t)/2^j)\to0$。若另一精确族也有 $o(t)$ 的平滑误差，用它替换 $2^j$ 个短段的总误差同样趋于零。这就给出了在 $o(t)$ 近似族中的唯一性。例如 $\omega(h)=[1+\log(T/h)]^{-\alpha}$ 在 $\alpha>1$ 时满足此级数条件。

`ARGUED` 在 $\alpha=1$ 处，单凭所有三角形的 $o(h)$ 局部误差也可能得不到极限。取 $0<c<D$，置 $u(t)=1+\log(T/t)$，并令 $K_t$ 为方差 $v(t)=t[D+c\sin(\log u(t))]$ 的中心高斯律，$K_0=\delta_0$。由 $|\sin(\log u(t))|\le1$ 得 $v(t)\le(D+c)t$。对于 $h=s+t$、$x=s/h$，正弦的 Lipschitz 性质与 $\log(1+y)\le y$ 给出

$$
|v(h)-v(s)-v(t)|\le \frac{ch}{u(h)}
\big[-x\log x-(1-x)\log(1-x)\big]
\le\frac{ch\log 2}{u(h)} .
$$

高斯平滑与素数观测将同一阶数的界传给读数。以 $T/2^j$ 作等分，全路方差却为 $T[D+c\sin(\log(1+j\log2))]$。其正弦相位无界递增，步长趋于零，故对每个相位模 $2\pi$ 都存在逼近子列。极限方差遍及 $[T(D-c),T(D+c)]$。这个例子区分了单个微小三角形上趋于零的相对误差与跨全部细分层可求和的误差。

`ARGUED` 在上文的可求和条件 $\sum_{j\ge0}\omega(T/2^j)<\infty$ 下，长短不一的正交细分与二分细分收敛到同一个概率律。把总几何时间 $T$ 分成任意有限个 $h_i>0$，写 $\delta=\max_i h_i$。相应腿的角长为 $\arccos(e^{-h_i})$，用球面直角余弦律逐次拼接。记 $W(x)=\sum_{j\ge0}\omega(x/2^j)$。在同样的独立位移模型下，

$$
\left\|G*\left(K_{h_1}*\cdots*K_{h_m}-\bar K_T\right)\right\|_2
\le HTW(\delta).
$$

只需把每条腿替换为 $\bar K_{h_i}$。其他增量的卷积保持收缩，第 $i$ 次替换至多贡献 $Hh_iW(h_i)$。单调性使和至多为 $HTW(\delta)$，而精确增量的卷积就是 $\bar K_T$。因此即便每层采用不同的不等分，只要最大腿的几何时间趋于零，就得到相同的平滑读数。

`ARGUED` 在局部缺陷为 $O(h^q)$、$q>1$ 时，这个最坏网格误差的幂次为 $\delta^{q-1}$，一般不能提高。取中心高斯位移，方差为 $v(t)=Dt+ct^q$，其中 $D,c>0$。在 $0<t\le T$ 上有 $v(t)\le(D+cT^{q-1})t$。独立拼接一组腿比精确极限多出的总方差恰为 $c\sum_i h_i^q\le cT\delta^{q-1}$，等长细分取等。若观测高斯 $G$ 的方差是 $g>0$，等长网格的平滑误差除以 $cT\delta^{q-1}$，在细分极限中趋于

$$
\left\|\left.\partial_v G_v\right|_{v=g+DT}\right\|_2
=\sqrt{\frac{3}{32\sqrt\pi\,(g+DT)^{5/2}}}>0 .
$$

这里 $G_v$ 表示方差 $v$ 的正态密度；对 $e^{-v\xi^2/2}$ 求导后用 Plancherel 等式即得。这项网格界控制的是实位移的观测分布。

#### C.9.5.10.1 有限带宽下的高斯尾界 {#ou-prime-band-gaussian-tail}

`ARGUED` 若仪器只读取频带 $|\xi|\le B$，可将未测频带的误差单独估计。记 $\Pi_B$ 为该带的傅里叶投影，$G$ 的方差为 $g>0$。保留中心化、独立腿以及方差上界 $Dt$。总时长 $h=s+t$ 的三角形有两个候选位移律，二者方差各至多为 $Dh$。记其特征函数之差为 $R_h(\xi)$，并令 $f=G*(K_h-K_s*K_t)$。由 $|e^{iy}-1-iy|\le y^2/2$ 可得 $|R_h(\xi)|\le Dh\xi^2$。设 $N_B^2=\|\Pi_B(\mu_a*f)\|_2^2+\|\Pi_B(\mu_b*f)\|_2^2$，其中 $a,b$ 为已标定的两个稳定联合探针权重。则

$$
\|f\|_2^2
\le\frac{5N_B^2}{0.02629^2}
+\frac{D^2h^2}{\pi}\int_B^\infty \xi^4 e^{-g\xi^2}\,d\xi .
$$

第一项来自双探针逐频下界，第二项对带外使用上述二阶矩估计及 Plancherel 等式。两部分频带正交。对于固定的 $g$ 和充分大的 $B$，分部积分给出尾积分为 $O_g(B^3e^{-gB^2})$。因此若已测部分满足 $N_B=O(h^q)$，其中 $q>1$，任取 $\delta>0$，在充分小的 $h$ 处选择

$$
B(h)=\sqrt{\frac{2(q-1+\delta)}g\log(T/h)}
$$

就足以推出全频平滑误差 $\|f\|_2=O(h^q)$。这里 $T>0$ 是固定参考时长，多出的 $h^\delta$ 吸收对数因子。每个时长只需测有限带宽；所需带宽随几何时间缩小而增长。

#### C.9.5.10.2 有限频率网格的插值与混叠 {#ou-prime-frequency-grid}

`ARGUED` 实验只在有限个频率测得复振幅时，如何核查带内误差？取覆盖 $[-B,B]$ 两端点的网格，最大间距为 $\Delta$。沿用上述两种观测权重，令 $m(\xi)=e^{-g\xi^2/2}$。在每个节点 $x$，仪器给出的复数对 $(y_a,y_b)$ 与 $(P_a(x),P_b(x))m(x)R_h(x)$ 的欧氏距离至多为 $\varepsilon$。各节点的两个读数均按同一傅里叶相位约定标定。由它们计算

$$
r(x)=\frac{2y_b-y_a}{m(x)[2P_b(x)-P_a(x)]}.
$$

对这些 $r(x)$ 作分段线性插值 $I r$，用带内的 $m I r$、带外的零作为重建量 $f_{\rm rec}$ 的傅里叶变换。两条路都中心化且二阶矩至多为 $Dh$，故在各自特征函数中对频率求两次导数后取差，得 $|R_h''|\le2Dh$。在相邻节点 $u,v$ 间，按线性插值的权重合并从 $\xi$ 到两个端点的泰勒余项，一阶项抵消，误差至多为 $Dh(\xi-u)(v-\xi)\le Dh\Delta^2/4$。此式也适用于复值函数。对同一网格段内的节点 $x$ 和频率 $\xi$ 有 $m(\xi)/m(x)\le e^{gB\Delta}$。两通道响应下界、插值权重非负及 Plancherel 等式遂给出

$$
\|\Pi_B f-f_{\rm rec}\|_2
\le \frac{Dh\Delta^2}{4}\|G\|_2
+\frac{\sqrt5}{0.02629}\,\varepsilon e^{gB\Delta}\sqrt{B/\pi}.
$$

若在施加高斯窗前测量 $P_aR_h,P_bR_h$，同样的节点噪声界给出的末项为 $\sqrt5\,\varepsilon\|G\|_2/0.02629$。使用窗后读数时，取上文的 $B(h)$ 和均匀网格 $\Delta\asymp h^{(q-1)/2}$。每个探针需要 $O(Bh^{-(q-1)/2})$ 个频率。若 $\varepsilon=O(h^q/\sqrt B)$，则 $B\Delta\to0$，重建误差为 $O(h^q)$。若算得的 $\|f_{\rm rec}\|_2$ 也为 $O(h^q)$，则连同高斯尾界可认证全频段误差为 $O(h^q)$。

`ARGUED` 对单个三角形，仅凭二阶矩约束，均匀频率网格上的这个间距阶数已经必要。取含原点的网格 $j\Delta$，两短腿位移恒为零。直达位移在 $\pm 2\pi/\Delta$ 各放概率 $w/2$，其余在零，其中 $w=Dh\Delta^2/(4\pi^2)\le1$。其方差恰为 $Dh$，与直达位移也恒为零的模型给出相同的全部节点读数。两模型的特征函数差的模为 $w[1-\cos(2\pi\xi/\Delta)]$。任取固定 $0<L\le B$ 和 $\Delta\le L/2$，在 $[-L,L]$ 内保留原点两侧全部完整周期。周期内方括号的平方均值为 $3/2$，且 $m^2\ge e^{-gL^2}$，故两模型平滑缺陷的带内 $L^2$ 距离至少为 $w\sqrt{3L e^{-gL^2}/(4\pi)}$。相同数据对应的任一估计至少在一个模型上承受该距离的一半。

若 $\Delta>L/2$，取 $k=\lceil 2\Delta/L\rceil$，改用跳距 $2\pi k/\Delta$。此时特征函数以 $\delta=\Delta/k$ 为周期，每个采样频率都是 $\delta$ 的整数倍，两模型在所有节点上仍给出相同读数。由 $2\Delta/L\le k<2\Delta/L+1<4\Delta/L$ 得 $L/4<\delta\le L/2$。取总跳跃概率 $w=Dh\delta^2/(4\pi^2)$，方差仍为 $Dh$，且对充分小的 $h$ 有 $w\le1$。用周期 $\delta$ 代入前述带内距离下界，得到与粗网格间距无关的 $\Omega(h)$ 缺陷。因而在 $D,g,L$ 固定且 $D>0$ 时，即使读数精确，要一致保证 $O(h^q)$ 精度，也须 $\Delta=O(h^{(q-1)/2})$。

#### C.9.5.10.3 配对采样的精度与试验数 {#ou-prime-paired-trials}

`ARGUED` 网格上的复振幅误差还可用一项具体的采样协议控制。设 $X,Y$ 为同一三角形的直路和折路位移，均已中心化且方差至多为 $Dh$。对每个权重 $\beta\in\{a,b\}$，令 $M_\beta=\mu_\beta(\mathbb R)$，从 $\mu_\beta/M_\beta$ 抽取独立于这对路径的对数素数幂位移 $U$，并让两路共用这次抽样。一次实验在每个网格点 $\xi$ 记录

$$
Z_\beta(\xi)=M_\beta e^{-g\xi^2/2}e^{i\xi U}(e^{i\xi X}-e^{i\xi Y}).
$$

其期望是所需的复振幅。每个权重作 $n$ 次独立重复；不同频率可以复用相同的实验。设网格有 $m$ 个点，$0<\alpha<1$，令 $l=\log(8m/\alpha)$。则以至少 $1-\alpha$ 的概率，每个网格点的二通道样本均值与真振幅向量的欧氏误差同时至多为

$$
\sqrt{2(M_a^2+M_b^2)}
\left[\sqrt{\frac{8Dh\,l}{e g n}}+\frac{8l}{3n}\right].
$$

这是因为 $|e^{i\xi X}-e^{i\xi Y}|\le|\xi||X-Y|$，而 $\mathbb E|X-Y|^2\le4Dh$，允许同一次实验的两个路径位移相关。又有 $\xi^2e^{-g\xi^2}\le1/(eg)$，所以每个实或虚分量的方差至多为 $4M_\beta^2Dh/(eg)$，中心化分量绝对值至多为 $4M_\beta$。对独立重复使用标量 Bernstein 不等式，再对所有分量和网格点取并集界即得结论。若两路重抽独立的 $U$，即使 $X=Y=0$，单次复差的方差也为 $2e^{-g\xi^2}(M_\beta^2-|P_\beta(\xi)|^2)$。因此共用探针如何配对是获得上述随弧长减小的方差项所需的实验条件。

`ARGUED` 在固定频率和固定置信度下，上面的试验数有相应的必要阶。取包含 $\pi$ 的固定网格，给定 $q>1$。若目标是以固定的小常数乘以 $h^q$ 为误差半径，上式给出每个权重 $O(h^{1-2q})$ 次重复的充分预算。第二项所需的 $O(h^{-q})$ 被该预算覆盖。考虑两种允许的单三角形实验。一条短腿恒为零，另一条短腿以总概率 $p=\rho h$ 等概率跳到 $\pm1$，否则取零。直路在第一种实验中有相同的律，在第二种实验中跳跃概率增加到 $p'=p+\eta h^q$，其中 $\rho,\eta>0$ 固定。可取两腿时长各异且与 $h$ 成正比，并选小的 $\rho$ 以满足各时长的方差预算。每次试验独立抽取两路位移和与之独立的共用素数位移。

在 $\xi=\pi$，直路的特征函数改变 $-2\eta h^q$，所以稳定的双探针读数有一个非零常数乘以 $h^q$ 的改变量。即使逐次公开抽到的全部位移，两个试验律之间，单次以第一种律为分母的卡方散度也恰为

$$
d_h=\frac{(p'-p)^2}{p(1-p)}=O(h^{2q-1}).
$$

这是直接对零位移及两个非零位移的概率求和的结果；其他抽样的条件律相同。对 $n$ 次独立重复，总散度为 $(1+d_h)^n-1$。若 $n=o(h^{1-2q})$，它趋于零，总变差也由 Cauchy–Schwarz 趋于零。于是任何基于这些试验的检验，在等先验下的平均误判概率都趋于 $1/2$。因此对这里允许的独立路径抽样，固定节点上辨认这种缺陷的最坏试验数幂次已由共用探针协议达到。

#### C.9.5.10.4 固定带宽与次临界带宽下的不可见偏差 {#ou-prime-band-invisibility}

`ARGUED` 若带宽固定为任意 $B>0$，即使该带内每个频率、每个三角形的两条路线都精确相等，完整的细分极限仍可能有歧义。取偶概率密度 $p(x)$ 正比于 $(\sin x/x)^4$，在原点按连续值定义。它有有限方差 $v$；因 $\sin x/x$ 是均匀区间 $[-1,1]$ 的特征函数，其四次方的傅里叶变换支撑在 $[-4,4]$。选 $\ell>B+4$、$0<\eta<1$ 及参考时长 $T>0$。对 $0<t\le T$ 定义跳跃密度

$$
p_t(x)=p(x)\left[1+\eta\cos(\pi\log_2(t/T))\cos(\ell x)\right].
$$

这些非负密度的特征函数在 $[-B,B]$ 上均等于 $\widehat p$，因为余弦调制给出的两个频移副本落在带外。因此它们均已归一化、中心化且有相同方差。令 $K_t$ 是跳数服从均值 $t$ 的泊松分布、每跳密度为 $p_t$ 的复合泊松位移律，$K_0=\delta_0$。其方差为 $tv$；带内乘子为 $\exp[t(\widehat p(\xi)-1)]$，故带内对所有独立正交拼接都严格相乘。换用其他素数权重也保留这个带内等式。

然而在带外频率 $\ell$ 上有 $\widehat p_t(\ell)=\eta\cos(\pi\log_2(t/T))/2$。独立重复 $2^j$ 个时长为 $T/2^j$ 的短段，奇偶两列各自给出固定的复合泊松律。两列在 $\ell$ 的幅度相差 $2e^{-T}\sinh(T\eta/2)$。高斯分辨率将此差乘以严格为正的 $e^{-g\ell^2/2}$；由频率连续性，邻近频带上也有差异。这里未测频率的变化与每条腿的线性方差界相容。

`ARGUED` 带宽增长的首项系数也受到约束。令 $q>1$，仪器在时长 $h$ 观察到 $B(h)=\kappa\sqrt{\log(T/h)}$，其中 $0<\kappa<\sqrt{2(q-1)/g}$。仍可构造中心化、方差随时间线性增长的时钟，使每个允许频带内的三角形读数都精确拼接，但全频平滑局部误差达不到 $O(h^q)$。

把上一构造中的载频换成 $\ell(t)=B(t)+5$，保留系数 $\eta\cos(\pi\log_2(t/T))$。若 $h=s+t$，因为 $B(s),B(t)\ge B(h)$，直路与两腿的调制部分均在 $[-B(h),B(h)]$ 之外，故两素数探针在整个可见带上给出相同的路线读数。现在取 $h=T/2^j$ 并比较它与两条时长 $h/2$ 的腿。相邻载频之差趋于零，而调制符号相反。由于 $\widehat p(0)=1$ 且连续，可选固定 $\rho>0$，使得在 $|\xi-\ell(h)|\le\rho$ 上，对充分大的 $j$，两层的正载频副本 $\widehat p(\xi-\ell(h))$ 和 $\widehat p(\xi-\ell(h/2))$ 都至少为 $1/2$。负载频副本在此为零。两个实的复合泊松指数在此至少相差 $\eta h/2$，且均在 $[-2h,0]$ 内，故两个未平滑乘子的绝对差至少为 $e^{-2h}\eta h/2$。

在这段固定宽度的频带应用 Plancherel 等式，得到平滑误差至少为常数乘以 $h\exp[-g(B(h)+5+\rho)^2/2]$。随 $h\downarrow0$ 沿上述二等分序列，这个下界相对于 $h^q$ 发散，因为 $1+g\kappa^2/2<q$。结合充分带宽的结果，大于 $\sqrt{2(q-1)/g}$ 的首项系数足以传递误差阶，小于它的系数无法作统一保证。等号处可能需要单独控制更低阶项。

#### C.9.5.10.5 临界带宽与带缘误差的最优阶 {#ou-prime-critical-band-edge}

`ARGUED` 对纯粹的平方根对数带宽，临界系数本身也足够。利用带边内侧已测得的读数和二阶矩，对 $B\ge1$ 可将前面的误差估计加强为

$$
\|f\|_2\le C_g\left(\frac{\sqrt5}{0.02629}N_B
+Dh\,B^{-5/2}e^{-gB^2/2}\right).
$$

这里 $C_g$ 仅依赖固定分辨率。每个候选律的二阶矩至多为 $Dh$，故 $|R_h''|\le2Dh$。在正带边换元 $y=B(\xi-B)$，令 $F(y)=R_h(B+y/B)$。写 $F(y)=P(y)+E(y)$，其中 $P$ 是 $y=0$ 处的一次 Taylor 多项式，$|E(y)|\le Dh\,y^2/B^2$。在 $[-1,0]$ 上利用已测数据，得到

$$
\|P\|_{L^2[-1,0]}\le
\left(Be^{gB^2}\int_{B-1/B}^{B}e^{-g\xi^2}|R_h(\xi)|^2\,d\xi\right)^{1/2}
+Dh/B^2.
$$

一次多项式的两个系数由这个范数控制，因为基 $1,y$ 在 $[-1,0]$ 上的 Gram 行列式为 $1/12$。因此在 $y\ge0$ 上有 $|P(y)|\le C(1+y)\|P\|_{L^2[-1,0]}$。带外高斯平方权不超过 $e^{-gB^2-2gy}$，积分时再乘换元因子 $1/B$。将多项式和二次余项分别积分，对负带边沿用相同估计，由 Plancherel 即得所示界。

特别地，令 $H=\log(T/h)$。当 $N_B=O(h^q)$ 时，选择 $gB^2/2=(q-1)H$ 已足以保证全频 $O(h^q)$。甚至在充分大的 $H$ 处将右边减去 $(5/4)\log H$，仍可用 $B^{-5/2}=O(H^{-5/4})$ 吸收该修正。这一加强使用了带缘附近一段频率上的观测，而此前的简单尾积分只使用了未测部分的方差界。

`ARGUED` 在单个三角形实验上，上一误差界的带外项具有最优量级。固定 $g,D>0$，令 $B\ge1$、$w=1/B$，取前述方差为 $v$ 的密度 $p$，记 $p_w(x)=w p(wx)$。令 $\ell=B+5w$、$0<\eta<1$。两种候选跳跃密度为 $p_w(x)[1\pm\eta\cos(\ell x)]$，其傅里叶调制副本支撑于以 $\pm\ell$ 为中心、半宽 $4w$ 的频带。因此两种密度的特征函数在 $[-B,B]$ 上相同，两种分布都有均值零和方差 $v/w^2$。将跳跃速率取作 $\nu=Dw^2/v$。直路用正号密度运行时长 $h$，两条独立的折路腿各用负号密度运行时长 $h/2$。两路总方差均为 $Dh$，可见带上的完整读数相同。

取常数 $0<\rho<1$ 使得 $|\xi-\ell|\le\rho w$ 时 $\widehat p((\xi-\ell)/w)\ge1/2$。在这段宽度为 $2\rho w$ 的频带，两个实泊松指数之差至少为 $\eta h\nu/2$。若 $h\nu\le1$，乘子幅度差至少为 $e^{-2}\eta h\nu/2$。这里 $\xi\le B+(5+\rho)/B$，带内的高斯因子因而至少是常数乘以 $e^{-gB^2/2}$，常数与 $B,h$ 无关。由 Plancherel 积分取平方根，便得这两个带内不可分的候选在全频平滑读数上至少相差

$$
c_g Dh\,B^{-5/2}e^{-gB^2/2}.
$$

常数也依赖已选定的跳跃形状和 $\eta$。构造中的跳跃率和载频随实验带宽设定。这说明在只给出二阶矩约束的单个直接与折线实验上，带边估计中的 $B$ 次幂和高斯衰减因子同时可达。

#### C.9.5.10.6 一次正交与两次正交要测多少个折点？ {#ou-split-fraction-resolution}

`ARGUED` 固定一条直接路径的钟时 $h$。以 $x$ 表示第一段所占的比例，则两段的钟时为 $hx$ 与 $h(1-x)$。高斯平滑后的读数距离记为 $d_g(P,Q)=\|G_g*(P-Q)\|_2$，其中 $G_g$ 的方差为 $g>0$。设已独立校准时钟族的连续性，即对 $u,v\in[0,T]$ 有 $d_g(K_u,K_v)\le C|u-v|^\alpha$，$0<\alpha\le1$。在包含两端点、最大间距为 $\delta$ 的比例网格上，若每个已测折路与直接路径的距离至多为 $E_h$（含测量误差），则

$$
\sup_{0\le x\le1}d_g(K_h,K_{hx}*K_{h(1-x)})
\le E_h+2C(h\delta/2)^\alpha .
$$

取最近的网格点 $y$。依次把两个卷积因子从 $x$ 对应的钟时改到 $y$ 对应的钟时。每一步同一个概率律的卷积都收缩 $L^2$ 距离，每段钟时的改变量至多为 $h\delta/2$。所以在这个总钟时下，要把 $O(h^q)$ 的节点误差推广到每个折点，$\delta=O(h^{q/\alpha-1})$ 已足够，其中 $q>1$。

在均匀网格上，这个指数可由一个方差扰动检验。取 $N\ge4$、$\delta=1/N$，在 $[h/4,3h/4]$ 内选一格，令 $t_0$ 为其钟时中点，$r=h\delta/2$。以独立的中心高斯增量作为各段候选读数，方差函数取

$$
v(t)=Dt/2+A(1-|t-t_0|/r)_+,\qquad
A=c\min(h,r^\alpha),\qquad 0<c\le D/8 .
$$

这里 $D>0$。扰动支撑内 $t\ge h/4$，故始终有 $v(t)\le Dt$。帽形函数的改变量至多为 $A\min(1,|u-v|/r)$。平滑后的高斯密度对方差的 $L^2$ 导数在方差至少为 $g$ 时一致有界，因此上述时钟满足与 $h,N$ 无关的同一个 Hölder 上界。每个网格折点的两段及直接路径都避开方差扰动，读数完全相同。在折点 $t_0/h$，折路总方差却比直接路径至少大 $A$。在频段 $[1,2]$ 上对高斯特征函数按方差应用中值定理，平滑后的振幅差至少为 $A e^{-2(g+DT)}/2$。由 Plancherel 公式，读数距离至少为仅依赖 $g,D,T$ 的正常数乘以 $A$。因此逐个总钟时要求对这类时钟一致达到 $O(h^q)$，均匀比例网格就必须满足上述间距阶。这个构造按总钟时选取候选时钟，把结论推广到其他总钟时还需要相应的测量或校准。

`ARGUED` 若能在每个总钟时检验，折点的选择可以进一步减少。[半圆计时的两种比例](ch03-s04-poisson-preparations-and-clock-readouts.md)也适用于整条位移分布。设 $t\mapsto K_t$ 在 $[0,T]$ 弱连续，仍取中心位移、独立分段及方差界 $Dt$。在每个 $h\le T$ 只检验均分与 $1:2$ 分割。若这两种折路各与直接路径相距至多 $Hh^q$（距离为 $d_g$，$q>1$），就存在唯一的精确卷积时钟 $\bar K_t$ 满足

$$
d_g(K_t,\bar K_t)\le Ht^q/(1-2^{1-q}).
$$

均分已给出上文的二分极限 $Q_j(t)=K_{t/2^j}^{*2^j}\Rightarrow\bar K_t$。其平滑密度在整个钟时区间一致收敛，因为第 $j$ 层之后的误差至多为 $HT^q 2^{-j(q-1)}/(1-2^{1-q})$。每个近似族弱连续，平滑密度也在 $L^2$ 中连续（对特征函数用高斯权重作控制收敛）。一致极限保留此连续性。方差界给出一致紧性，高斯卷积又可唯一确定原律，故 $\bar K_t$ 弱连续。立刻有 $\bar K_{2u}=\bar K_u^{*2}$。比较钟时 $3u$ 与三个钟时 $u$，先按 $1:2$ 分割，再均分较长一段，误差至多为 $H[(3u)^q+(2u)^q]$。把这个比较用于 $u/2^j$ 并重复 $2^j$ 次，总误差趋于零，故 $\bar K_{3u}=\bar K_u^{*3}$。各式只在所用钟时不超过 $T$ 时取值。

固定频率 $\xi$。二分恒等式与原点连续性保证 $\widehat{\bar K_t}(\xi)$ 处处非零，否则反复对半会把零点带到任意靠近钟时零的位置。取其从零值起始的连续对数 $L(t)$。二倍与三倍的恒等式给出 $L(nt)=nL(t)$（$n=2,3$），因为连续的对数差取值于 $2\pi i\mathbb Z$ 且在原点为零。于是 $L(t)/t$ 作为 $\log t$ 的连续函数有周期 $\log2,\log3$。可先用前一周期从半直线延拓到实轴，后一周期仍成立。两周期之比无理，故此函数为常数。每个频率都满足指数律，由此得到所有折点的 $\bar K_{s+t}=\bar K_s*\bar K_t$。前述二分替换也给出 $O(t^q)$ 逼近的唯一性。

为什么要校准正钟时的连续性？取中心高斯族，令 $v(t)=t$ 当 $t/T\in\{2^m3^n:m,n\in\mathbb Z\}$，其他正钟时令 $v(t)=2t$，且 $v(0)=0$。它在原点弱连续，每个钟时都精确通过两种比例。可是 $T/8$ 与 $T/2$ 都在第一类，其和 $5T/8$ 在第二类。相拼后方差为 $5T/8$，直接路径的方差为 $5T/4$。两种比例的检验跨越所有尺度时，正钟时的连续性正是上述推广使用的额外信息。

`ARGUED` 如果仪器只在总钟时 $h_j=T/2^j$ 上检验，任意多次对半缩小仍会遗漏某些路径。令 $\lambda=\log_2 3$，取 $0<\varepsilon<1$，并在 $t>0$ 时定义中心高斯钟的方差

$$
b(z)=\sin^2(\pi z)\sin^2(\pi(z+\lambda)),\qquad
v(t)=t[1+\varepsilon b(\log_2(t/T))],\qquad v(0)=0.
$$

这个钟在正钟时解析，在整个区间上 Lipschitz，因为 $b,b'$ 有界，且 $v(t)\le(1+\varepsilon)t$。在每个 $h_j$ 上，直接路径、均分的两腿以及 $1:2$ 分割的两腿都取到 $b=0$ 的相位。故它们的整条位移律与方差等于钟时的高斯钟完全一致，任何频率的素数探针都给出相同读数。改在总钟时 $h_j/3$ 作 $1:2$ 分割，直接路径仍取到 $b=0$，两腿却都取到 $b(-2\lambda)>0$，因为 $\lambda$ 无理。折路多出的方差恰为 $\varepsilon (h_j/3)b(-2\lambda)$。

这一差别在同一条总路径上也可读出。把 $T$ 等分为 $2^j$ 段时，独立位移之和的方差恒为 $T$。等分为 $9\cdot2^j$ 段时，其方差恒为 $T[1+\varepsilon b(-2\lambda)]$。两种细分的最大段长都趋于零，加上同一个高斯仪器方差后依然给出两个不同的极限分布。这给跨尺度检验划出了精确的适用范围：只沿一列二分总钟时取样，甚至能漏掉方差函数在正钟时解析的反例。

`ARGUED` 总钟时实际要取多密？仍用前述可独立校准的 $d_g$ Hölder 界，固定指数 $0<\alpha\le1$。只比较折点比例 $x=1/2,1/3$，记其平滑缺陷函数为 $F_x(h)=G_g*(K_h-K_{xh}*K_{(1-x)h})$。把直接路径及两条腿的钟时依次替换，卷积收缩给出

$$
\|F_x(h)-F_x(u)\|_2\le C[1+x^\alpha+(1-x)^\alpha]|h-u|^\alpha .
$$

在每个区间 $[a,2a]\subseteq[0,T]$，取含两端点、最大间距 $O(a^{q/\alpha})$ 的总钟时网格；区间按二分尺度覆盖 $(0,T]$。若各节点的两种缺陷均为 $O(a^q)$，且常数跨区间一致，取最近节点即把这个误差阶推广到整个区间。前面的两比例论证随后给出唯一的精确极限时钟。这一设计在每个区间只需 $O(a^{1-q/\alpha})$ 个总钟时。实际测到的最小钟时决定已覆盖的范围。

这个节点数对预先固定的实验安排有相应下界。取 $6a\le T$，设 $[a,6a]$ 中有 $M$ 个受测总钟时。一次总钟时检查至多用到四个不同的时长，即全程、一半、三分之一及三分之二。区间外的总钟时不可能在 $(a,2a)$ 内读取任何时长。因此在 $[a,2a]$ 内必有宽度至少 $a/(4M+1)$ 的开区间未被读取。取其中央一段，半宽 $r=a/[4(4M+1)]$，中点记作 $t_0$。把上述帽形方差扰动放在此处，取振幅 $A=c\min(a,r^\alpha)$ 并固定充分小的 $c>0$。保持统一方差与 Hölder 预算的论证相同。每个受测节点得到的完整路径分布仍与无扰动的高斯钟一致。但 $r\le a/4$，故 $t_0/2$ 在扰动支撑外，总钟时为 $t_0$ 的均分漏掉了方差 $A$。同一个固定频段给出至少为常数乘以 $A$ 的平滑缺陷。若要求对所有合预算的时钟都能保证 $O(a^q)$，$q>1$ 就迫使 $M=\Omega(a^{1-q/\alpha})$。下界计入了从相邻区间通过短腿得到的信息。

`ARGUED` 怎样在同一条直达弧上实现这两种钟时比例？在[标定用的球面直角三角形](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-identification)中，令直达弧长为 $c$，两腿弧长为 $a,b$，则 $\cos c=\cos a\cos b=e^{-h}$。均分时两腿余弦均取 $e^{-h/2}$，按 $1:2$ 分时取 $e^{-h/3},e^{-2h/3}$。两组端点的球面距离都为 $c$，可用旋转将端点逐一对齐。由 $\arccos(e^{-u})\sim\sqrt{2u}$，后一组的弧长比 $a:b$ 在 $h\downarrow0$ 时趋于 $1:\sqrt2$。有限钟时 $h=\log64$ 给出两组有理余弦。均分取 $(1/8,1/8)$，另一分割取 $(1/4,1/16)$，两积均为 $1/64$。半圆计时用镜像均分检验两种弯向，在这里，方向无关的单一位移律 $K_t$ 已将它们归为同一读数。§38.18 的离散门例 $1\to k\to-j$ 使用弧长 $\pi/2$。在本钟时中，弧长趋于此值对应 $t=-\log\cos a\to\infty$。

- <a id="ou-order-erased-spinor-gap"></a>[同一个只读时钟的旋子能同时拟合两种次序吗？](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-order-erased-spinor-gap)
- <a id="ou-native-random-clock-moments"></a>[随机端点与位移的联合律怎样由同次读数恢复？](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-native-random-clock-moments)
- <a id="ou-bilateral-gate-shared-inputs"></a>[哪些原生输入或有理输入能识别随机双侧门？](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-bilateral-gate-shared-inputs)

## C.9.6 旋转标架下的带符号零点读数 {#readout-calibration-ou-right-spectral-orientations}

`MODEL` 控制取向分布，可以恢复在均匀直角扫描中被消去的带符号算术信息。对有序直角比较使用参考联络及其实数闭路积分 $J$，保留旋转标签 $U=J/L$。在均匀取向下，$U$ 在 $[-1,1]$ 上均匀分布。独立于标架从完整泊松谱中抽取零点纵标，记 $z=\lambda L>0$。调节标定系数 $\lambda$，记录 $e^{izU\Gamma}$ 的复均值。第二次扫描用 $1+\eta U$ 对标架重加权，固定 $0<|\eta|\leq1$，此权重非负且在均匀标架下均值为一。分别记均匀和倾斜均值为 $G_0(z)$ 与 $G_\eta(z)$。令 $F(t)=\mathbb E e^{it\Gamma}$，则

$$
G_0(z)=\frac1z\int_0^z\Re F(t)\,dt,\qquad \Im G_\eta(z)=\frac{\eta}{z^2}\int_0^z t\,\Im F(t)\,dt.
$$

因此将 $zG_0(z)$ 求导即可由均匀标架测出 $\Re F$。谱律与其符号反射在该扫描下给出相同读数。取向偏置则给出 $\Im F(z)=(z^2\Im G_\eta(z))'/(\eta z)$。如果扫描覆盖每个正的 $z$，即可恢复完整特征函数。对于上述积分反演，连续性已经足够。若仪器直接读取绝对距离，取支撑中点 $0$ 和第二原点 $a>0$也能恢复支撑在 $[-S,S]$ 的有符号时钟律。两路距离律各有总变差误差 $\eta$ 时，最坏误差增益为 $2\lceil S/a\rceil-1$。[双原点的反射推导与输运界](appendix-c.md#ou-appc-folded-clock-origins)

在零附近，[泊松制备的全谱尖点](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)给出 $1-G_0(z)=(A/4)z[\log(1/z)+B+1/2]+O(z^2\log^2(1/z))$。配对纵标的导数 $\mu$ 给出 $\Im G_\eta(z)=\eta\mu z/3+o(z)$。这些结论比较同一几何弧角和同一带符号谱律。观测依靠经过标定的标架标签和几何相位的实数提升，由取向偏置提供符号信息。附录的[素数二双击实验](appendix-g-native-phase-readouts.md#ou-prime-two-coincidence-slip)在随机化共同相位后也能分辨一对反射谱制备。

`MODEL / ARGUED` 如果仪器只保留每对曝光的无序喉道读数，怎样找回零点的符号并辨认路线？在单位三球的圆腰面上，从 $(e_1+e_3)/\sqrt2$ 到 $\cos C\,e_2-\sin C\,e_3$，取 $0<C<\pi/4$。两条大圆弧路线分别经 $e_3$ 和经 $e_1,e_2$，等长且同速。沿各路平行输运各自的初始切向量，所得终端方向 $u_1,u_2$ 正交。给两根指针配上共同的单位法向 $n$，使终端指针为 $(n+u_j)/\sqrt2$。第一档直接读数，第二档在终点施加同一个保向旋转。在有序横向标架 $(u_1,u_2)$ 中，把第二档方向定在 $(\pi/2-a)/4$ 与 $\pi/2+(\pi/2+a)/4$，其中 $a=2\arcsin(1/19)$。两根指针在 $n$ 上的平方投影都从 $1/2$ 升到 $21/40$。这一制备保持两根指针的内积，因而可用同一个保向旋转实现。

取 [@thm-ou-ch03-imported-rh] 为临界线输入，从 $\pm\gamma_1,\pm\gamma_2$ 中选一个纵坐标，整组读数固定使用它。在每个素数 $p$ 上，将横向角度增加 $\alpha+\gamma\log p$，所得角度记为 $\theta$，并记 $x_p=4(\alpha+\gamma\log p)$。安装角 $\alpha$ 未知且整组共用。在角度 $\theta\pm\lambda$ 曝光，取 $\cos(4\lambda)=4/5$。把每个喉道读数 $F(\theta')=1/2+|\cos\theta'\sin\theta'|$ 变换为 $1-8(F-1/2)^2$，取两次的均值再除以 $4/5$。两档读数便是 $\cos x_p$ 与 $\cos(x_p+\pi/2\mp a)$。保留素数 $2,71,73,157$ 及档位的标签。一个素数上的两档读数可以任意失真，其余各个解码余弦的绝对误差至多为 $0.02595$ 时，即使两个候选可以各选安装角，仍可同时判定路线和带符号的纵坐标。首个歧义所需误差介于 $0.02595$ 与 $0.02597$，两个候选使用同一个绝对值为 $\gamma_2$ 的纵坐标，共同可信的素数为 $2$ 和 $157$。若只用三个素数，两个候选可只共用一个可信素数，并在该处调到两档读数完全相等。[四素数算例、误差界与歧义构造](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7363961150) 若改用三个经定向标定的档位，即使去掉素数标签，仍可由五份无序报告辨认首两对零点的带符号纵标，容许其中一份被任意替换。[三相位不变量与原始重叠误差界](appendix-g-native-phase-readouts.md#ou-prime-anonymous-signed-ordinate)

`MODEL / ARGUED` 同一组档位也可用于梅林相位的差分读数。将探针 $\mathbf 1_{(0,1)}$ 按尺度 $A$ 膨胀并乘以 $A^{-1/2}$，在 $\rho=1/2+i\gamma$ 处除以原梅林响应，所得比值为 $A^{i\gamma}$。设仪器将其辐角相干地加到横向角度上。取 $k=1,3,5,7$，正向臂用 $A=2^k$ 并固定在第一档，互反臂用 $A=2^{-k}$ 并在两档分别读取。用正向臂的四倍相位减去每档互反臂的四倍相位，得到 $2\pi k(h+\delta)+q$ 及这个值减去 $\pi/2\mp a$，其中 $h=4\gamma\log 2/\pi$，$q$ 为常数截距，$\delta$ 以每指数的圈数计。每个指数上三臂共用的任意相位都在差分中消去。记录这八个差相之间的 $28$ 个带标签圆周距离。[前两个正纵坐标的区间证书](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

每个候选容许一个指数处的三臂任意失真，其余每臂解码的四倍相位误差至多为 $E$ 弧度。两个候选至少共用两个可信指数。档位偏移区分两条路线，且只辨认路线的尖锐条件是 $E<a/2$。共用漂移时，指数间距 $2,4,6$ 上的最小谱残差为 $g=2(h_1+h_2)-62$ 圈，首个谱歧义出现在 $E=\pi g/4\approx0.04294$ 弧度。若各自拟合绝对值至多为 $0.013$ 圈每指数的漂移，反向漂移能弥合间距为 $2$ 时的 $0.052$ 圈，将阈值降到约 $0.002098$ 弧度。因此在 $E=0.003$ 弧度时，共用漂移可辨认路线和带符号的纵坐标，各自拟合时同一路线上的 $\gamma_1$ 与 $-\gamma_2$ 可以给出同样的距离。[相位距离的误差界与歧义构造](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368839186)

**五块读数中的二次漂移。** 沿用这两档标定，固定一个带符号的纵坐标。在带标签的时刻 $t=-2,-1,0,1,2$ 依次取指数 $1,7,4,7,1$。以圈为单位记正向臂及两档互反臂的四倍相位为 $P,R,S$，取 $b=S-R$ 在 $[-1/2,1/2)$ 内的代表元，报告 $\operatorname{sgn}(b)(P-R)$ 模一及 $|b|$。当 $0<|b|<1/2$ 时，共同转动与反射都保持这两个读数。令 $\alpha=a/(2\pi)$，则理想的第二坐标为 $1/4\mp\alpha$，第一坐标为 $kh+q_0+\omega t+ct^2$ 模一。每个候选可自由选截距 $q_0$ 并容许一个任意失真块。其余各块的每臂圆周误差至多为 $e$，取商后每个传输坐标的误差至多为 $\varepsilon$。当 $T=e+\varepsilon/2\le\alpha/2$ 时，每个坐标的总误差至多为 $2T$。

在同一路线上，比对 $+\gamma_1$ 与 $-\gamma_2$。令两次拟合的斜率相同，前者的二次项系数比后者大每块平方 $0.004$ 圈。在共同可信的时刻 $-2,0,2$，设 $\beta=h_1+h_2-31$，两个外块的相对相位都比中心低 $3\beta-0.016$ 圈。调截距使这段覆盖弧以零为中心，再取两次拟合的相位中点作报告。两个候选各自把不同的一个剩余块列为失真块，便能给出同一份完整报告。这里所用的 $T=(3\beta-0.016)/8\approx0.00825085$ 圈低于路线标签的判别阈值 $\alpha/2\approx0.00838045$ 圈。[二次漂移的界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7374928922)

`MODEL / ARGUED` **用两个跨度读出带符号零点的混合律。** 在共同超静态度量下以相同恒定亚光速行进，两条路线的坐标时和固有时相同。只记录端点、时间和两档平方投影份额的观察者无法判别路线。为读取谱混合律，沿用梅林相位与四次谐波的相干耦合。每个读数块从 $\{\pm\gamma_1,\pm\gamma_2\}$ 上的同一概率律抽取一次 $\Gamma$，两对探测器共用这次抽取。跨度 $L_*$ 与 $2L_*$ 使用同一个概率律，其中 $L_*=\pi/(3\gamma_2-\gamma_1)$。临界线输入见 [@thm-ou-ch03-imported-rh]。[前两个正纵坐标的区间](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

在跨度 $jL_*$ 下，两对探测器的相位分别为 $(R_+,R_++b+Q+jL_*\Gamma+\Phi)$ 与 $(R_-,R_-+b+Q-jL_*\Gamma)$。其中 $b$ 是可随读数块变化的共同偏移，$\Phi$ 是带标签的导频相位。每块重新从四个四分之一转相位中独立均匀地抽取 $R_+,R_-,Q$，且这些抽取独立于谱制备和偏移 $b$。给定相位后，四个符号相互独立，各自均值是相应相位余弦的 $3/5$ 倍。对四分之一转求平均后，每个符号序列的概率只取决于其乘积 $W$。给定导频，$W$ 的均值为 $\Re(e^{i\Phi}K_j)$，其中 $K_j=w\,\mathbb E e^{2ijL_*\Gamma}$，$w=(3/5)^4/8$。

记 $G=L_*(\gamma_2-\gamma_1)$、$A=\sin 3G$、$B=\sin G$、$C=\sin 6G$、$D=\sin 2G$。给 $+\gamma_1$ 质量 $B/(A+B)\approx0.30604175$，其余质量放在 $-\gamma_2$。它与符号反射后的谱律支撑不交。两者的 $K_1$ 都是同一个实数，因此在跨度 $L_*$ 下，任意导频都给出相同的四符号读数律。对一般混合律，令 $u$ 为 $\pm\gamma_1$ 两处的总质量，$d_i$ 为 $+\gamma_i$ 的质量减去 $-\gamma_i$ 的质量。第一跨度用 $\Phi=0$ 读取实部，两个跨度各用 $\Phi=\pi/2$ 读取虚部的相反数。由此得到

$$
\begin{aligned}
\Re(K_1/w)&=-\cos G+u(\cos G-\cos 3G),\\
\Im(K_1/w)&=A d_1+B d_2,\\
-\Im(K_2/w)&=C d_1+D d_2.
\end{aligned}
$$

实部读数确定 $u$。两次虚部读数确定 $d_1,d_2$，因为 $AD-BC=2AB(\cos G-\cos 3G)>0$。由每个高度的总质量和质量差便能求出两种符号各自的概率。对于支撑不交的一对符号反射谱律，在两个跨度都固定使用有符号导频 $\Phi=\pi/2$。按每档读数律的总变差计，其尖锐的最坏情形误差半径为 $w(AD-BC)/(2(A+B+C+D))$，介于 $0.00168615$ 与 $0.00168616$ 之间。要辨认路线，还需另取一个对定向敏感的读数。[四符号计算与达到误差界的构造](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7381588576)

`ARGUED` 黎曼零点能否给连续两步提供一个天然的直角？取本章冻结判据中的凯莱相位 $z_\gamma=(\rho-1)/\rho$，其中 $\rho=1/2+i\gamma$。由 $\Re\rho=1/2$，每个 $z_\gamma$ 都在单位圆上。每个正纵坐标按重数取一份，记录向量 $V_n=(1-z_\gamma^n)_{\gamma>0}$，复坐标采用实内积。将共轭零点配对，经典李系数便是 $\lambda_n=\|V_n\|^2$。单位圆上有 $|1-z^n|\le n|1-z|$，且 $\lambda_1=\sum_{\gamma>0}|\rho|^{-2}=M/2$，这里 $M$ 是本章 Fejér 界中的质量，因而这些向量的平方范数有限。李系数也可由 Guinand–Weil 显式公式从算术一侧表示。[Bombieri 与 Lagarias](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

第一步为 $V_1$，第二步的增量逐坐标为 $z_\gamma(1-z_\gamma)$，两者等长。它们的夹角 $\psi$ 满足

$$
2\cos\psi=\frac{\lambda_2}{\lambda_1}-2,\qquad
4\lambda_1-\lambda_2=\sum_{\gamma>0}|\rho|^{-4}.
$$

逐项展开 $|1+z_\gamma|^2=4-|\rho|^{-2}$ 即得第二式。由于首个正纵坐标 $\gamma_1>14$，比值 $\lambda_2/\lambda_1$ 严格介于 $4-(1/4+\gamma_1^2)^{-1}$ 与 $4$ 之间。从完成的 $\xi$ 函数计算得该比值约为 $3.9984$，两步夹角介于 $2^\circ$ 与 $3^\circ$ 之间。在这个谱读数中，按同一凯莱相位推进两次给出锐角。若将两步解读为物理上的正交操作，仍需指定如何把几何标架映到这些谱增量。[首批零点数据](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

`ARGUED` 如何由从共同起点量得的平方位移 $\lambda_n=\|V_n-V_0\|^2$ 恢复每个零点？相邻两步之间的平方位移恒为 $\|V_{n+1}-V_n\|^2=\lambda_1$，因为 $V_{n+1}-V_n$ 的每个坐标都等于 $V_1$ 的相应坐标乘以单位相位 $z_\gamma^n$。令 $\theta_\gamma=\arg z_\gamma\in(0,\pi)$。在 $\pm\theta_\gamma$ 两处各放质量 $m_\gamma/(2\lambda_1|\rho|^2)$，其中 $m_\gamma$ 为该零点的重数，每个不同的正纵坐标只列一次。总质量为一，所得对称测度记作 $\mu$。取 $\lambda_0=0,\ t_0=1$。对 $n\ge1$，用余弦加法公式得到

$$
t_n=\frac{\lambda_{n+1}-2\lambda_n+\lambda_{n-1}}{2\lambda_1}
=\int\cos(n\phi)\,d\mu(\phi).
$$

固定一个测试角 $\theta\in(0,\pi)$，用前 $N$ 个李系数 $\lambda_1,\ldots,\lambda_N$ 构造以下读数。

$$
A_N(\theta)=\frac{1+2\sum_{n=1}^{N-1}(1-n/N)t_n\cos(n\theta)}{N}.
$$

这是几何级数 $N^{-1}\sum_{j=0}^{N-1}e^{ij(\phi-\theta)}$ 的模平方对 $\mu$ 的积分。被积函数在 $\phi=\theta$ 时为一，在其他点趋于零，且处处不超过一。因此 $A_N(\theta)\to\mu(\{\theta\})$。在正质量角处，纵坐标为 $\gamma=\tfrac12\cot(\theta/2)$，重数为 $2\lambda_1(1/4+\gamma^2)\mu(\{\theta\})$。同一组李系数既能给出前面的两步夹角，也能在全序列可得时辨识每个零点及重数。

<a id="ou-li-five-readings-first-moment"></a>**五个李读数与第一矩的损失（合成算例，`ARGUED`）。** 每个正高度副本计一份共轭对的贡献。令 $x=1601/(1+4\gamma^2)$。单位凯莱相位的实部为 $1-2x/1601$，第 $n$ 个成对李核为 $2[1-T_n(1-2x/1601)]$，其中 $T_n$ 是切比雪夫多项式。这个核无常数项、次数恰为 $n$，故前五个精确读数等价于前五个幂和。对经典零点，临界线定理给出完成函数 $\xi$ 在 $\Re s>1/2$ 无零点，故成对和等于经典李系数。算例另取四个坐标 $z=(1/4,1/2,3/4,2)$，指定 $p_1=4$ 及 $p_k=\sum_j z_j^k$（$2\le k\le5$）。[临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [经典李系数的成对和](lean:D5/S3/Weil/Probability/ActualCanonicalLiForwardPairedResolvent.canonicalLiCoefficient_eq_actual_pairSum)

添入 $N$ 个坐标 $h/N$，微调四个原坐标和 $h$。以 $1/N$ 为参数，在零参数处，第二至第五矩关于四个正坐标的雅可比是带非零因子的范德蒙德矩阵。第一矩方程另定出 $h=1/2$，故隐函数在充分大的 $N$ 下保持五个矩精确。取 $F(0)=0$、$F'(x)=x(x-1/4)(x-1/2)(x-3/4)$，则 $F$ 的总和也保持不变。新增副本的贡献以 $-3/(256N)$ 为首项，三个较小的原坐标处 $F'=0$，而 $F'(2)=105/16$。所以最大坐标为 $2+1/(560N)+O(N^{-2})$，最低高度从下方趋向 $\tfrac12\sqrt{1601/2-1}$。逐坐标取极限时，新增副本都趋于零，它们的第一矩之和却趋于 $1/2$。这给出合成读数下可达到的极限行为。经典零点数据的端点需要另行论证。[经典端点分析与合成算例的有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263233670)

有限窗口也有可检验的误差。若其余支撑点与测试角的圆周距离至少为 $\delta>0$，则 $0\le A_N(\theta)-\mu(\{\theta\})\le(1-\mu(\{\theta\}))/(N^2\sin^2(\delta/2))$，由几何级数的正弦商即得。若每个非零阶归一化矩另有至多 $\epsilon$ 的绝对读数误差，窗口读数的附加误差小于 $\epsilon$（$\epsilon>0$）。高处零点的凯莱角向零聚集，所需的角分辨率随目标而变。

`ARGUED` 若直达的一次谱读数服从上述凯莱角分布 $\mu$，能否让它等于两次独立、同分布且方向对称的半步相位之和？在圆周上相位按模 $2\pi$ 相加，此要求即 $\mu=\nu*\nu$，其中 $\nu$ 在反号下不变。$\mu$ 的全部质量都在可数个非零角上，零角只是聚点，$\mu(\{0\})=0$。若 $\nu$ 的原子总质量为 $a$，其自卷积的原子总质量恰为 $a^2$。这是因为任何无原子分量与任意概率测度卷积后仍无原子。故所需的 $\nu$ 必须是纯原子测度。取其任一正质量原子 $x$，对称性便给 $\nu(\{-x\})=\nu(\{x\})>0$，从而 $(\nu*\nu)(\{0\})>0$，矛盾。

这个零角检验也适用于两个同分布的半步配以相反符号，只要它们独立，两个相同原子就能抵消。若保留同一个谱标签，先抽 $\Theta\sim\mu$，再走两次 $\Theta/2$，两次边际读数仍然对称，且总角恰为 $\Theta$。因此精确再现这一整圆周分布的两步装置可以利用记忆。相同的个别计时或某个谐波的均值还不足以检验这一分布等式。

<a id="ou-cayley-independent-factor-obstruction"></a>

`ARGUED` 若两个半步可以采用不同的非对称分布，能否独立地重现一次凯莱读数？仍取上面按李系数归一化的圆周分布。它的支撑包含所有 $\pm\theta_\gamma$ 及其极限点 $0$，唯一聚点是 $0$。这是因为任意有界高度只含有限多个非平凡零点，而 $\theta_\gamma\to0$ 随 $\gamma\to\infty$ 成立。这个支撑性质已经足以约束独立分解。

设两个独立增量在圆周上的闭支撑为 $A,B$。和的支撑恰为 $A+B$：任取 $a\in A,b\in B$，对于 $a+b$ 的每个邻域，可取 $a,b$ 的小邻域，其和包含于该邻域。独立性使这对小邻域同时发生的概率为正。反方向由 $A+B$ 紧且和几乎必然落在其中得到。若 $A+B$ 是上述无限支撑，则至少一个因子支撑无限。不妨令 $A$ 无限，取其聚点 $a_*$。每个 $b\in B$ 都给出 $A+B$ 的一个聚点 $a_*+b$。唯一聚点迫使所有 $b$ 相同。因此任何精确的独立两步模型必有一步是确定角，另一步的分布只差一次固定旋转。这一结论也容许零点有重数，因为论证只用支撑。若两段都要保留真实的相位涨落，实验就需要产生段间依赖。

边际未知时，这个障碍需要完整分布。[有限因子分析](appendix-d.md#ou-cayley-finite-unknown-factors) 证明，每个有限复谐波前缀都容许两个对称、非单点的独立因子。若另有标定保证两个实际因子的旋转不变展宽 $1-|\mathbb E e^{iX}|\ge\kappa>0$，某个有限阶数就给出正噪声间隔；只测余弦时也成立。精确有限可行性由两个半正定 Toeplitz 约束与逐坐标矩乘积表达。在 $\kappa=1/500$ 时，首谐波的间隔已大于 $56843/39250000$，故每种假说各有至多 $0.0007$ 误差，报告仍不相交。对任意更小的标定，证明区分了紧性存在结论，以及在有证零点计数、有限纵坐标和矩区间支持下的有效搜索。下文的主值半角实验指定了两个边际，因此回答的是标定更充分的问题。

`ARGUED` 若两个半步各自都按主值半角 $\Theta/2$ 标定，可以估算清除谱标签后会有多少读数恰好归零。把正负一对角的总概率记为 $p_\gamma=m_\gamma/(\lambda_1|\rho|^2)$。独立抽两次，两个半角的和为零当且仅当它们来自同一纵坐标且符号相反。主值半角都在 $(-\pi/2,\pi/2)$，所以没有绕圈所致的额外抵消。归零概率是

$$
P_0=\tfrac12\sum_{\gamma>0}p_\gamma^2
\ \ge\ \frac{1}{2\lambda_1^2(1/4+\gamma_1^2)^2}>\frac1{50}.
$$

最后一步只用 $\lambda_1<0.024$ 与 $\gamma_1<14.2$，给首对零点的总概率 $p_{\gamma_1}>1/5$。保留同一标签与同一符号的两步总角为 $\Theta$，其归零概率为零。因此两种总角分布的全变差距离至少为 $P_0$。对有有限角分辨率的仪器，可比较区间 $[-h,h]$ 内的频率。随 $h\downarrow0$，两种理想分布在此区间的概率差趋于 $P_0$。要给某个固定宽度报出同样的差值，还需控制其中高纵坐标零点的权重。

`CERT` 可以在固定分辨率下检验两次半步是否保留同一标签。观察总相位是否落入以零为中心、半宽 $0.0005$ 弧度的窗口，允许最终相位读数的圆周距离误差至多为 $0.000002$ 弧度。在本节规定的两种制备下，独立重抽的命中概率比共用标签的命中概率高出至少一个百分点。

令 $\widehat\gamma_j$ 为 Odlyzko 表中的第 $j$ 个正纵坐标，表列精度为 $3\times10^{-9}$。取 $w_j=[0.023096(1/4+(\widehat\gamma_j+3\times10^{-9})^2)]^{-1}$，这是第 $j$ 项正负符号合计质量的下界，因为 $\lambda_1<0.023096$。前 $1500$ 个纵坐标互异且小于 $1981$，每个凯莱角都大于 $0.000502$。共用标签时，这些读数即使偏移到最靠近零的位置也在窗口外。独立重抽时，前八项中同项异号的两次抽取必定命中。将各 $w_j$ 向下舍入到 $10^{-12}$ 的整数倍后，两种命中概率分别满足

$$
P_{\rm shared}\le 1-\sum_{j=1}^{1500}w_j<0.023501,\qquad
P_{\rm independent}\ge \tfrac12\sum_{j=1}^{8}w_j^2>0.033570 .
$$

第一个界已将全部剩余零点算作可能命中，第二个界只使用已知的抵消事件。两个不等式对满足误差界的系统性偏移同样有效。[Odlyzko 零点表与精度说明](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

`CERT` 在这个窗口实验中，两种模型的预测差异需要多少次独立制备才能分辨？每次重新抽取本次实验所需的零点标签，保留上面的角误差上界，令 $M$ 为命中窗口的次数。做 $3000$ 次，若 $M\ge85$ 就判为两段各自重抽，否则判为两段保留同一标签。两种模型下的误判概率分别低于 $0.0490$（保留却判为重抽）与 $0.0473$（重抽却判为保留）。若做 $5898$ 次，并以 $M\ge167$ 判为重抽，这两个上界分别降为 $0.00970$ 与 $0.00997$。

这里需要的是各次零点制备独立。只要每次的角误差都在上述界内，同一仪器产生的误差可以跨次相关。保留模型下，每次命中必来自前 $1500$ 项之外的标签；重抽模型下，两段抽到前 $8$ 项中同一项的相反符号必命中。这两种由标签决定的事件分别给出命中次数的逐次上界与下界。设 $B(n,p)$ 为二项随机变量，对判别门槛 $k$，两种误判风险分别至多为 $\Pr[B(n,0.023501)\ge k]$ 与 $\Pr[B(n,0.033570)< k]$。按二项式展开直接求尾和得到上面的数值。这些是两种指定制备的实验设计误差界。

`ARGUED` 总相位余弦的期望值也能区分这两种半步制备。令 $\Theta$ 服从按李系数归一化的对称凯莱分布，$Y=\cos(\Theta/2)$，$c_*=\cos(\theta_1/2)>0$。共用标签、共用符号时，余弦均值为 $S=\mathbb E\cos\Theta=\lambda_2/(2\lambda_1)-1$。独立重抽时，由对称性与余弦加法公式，均值为 $I=(\mathbb EY)^2$。令 $v=1-S$，$u=1-\mathbb EY$，则

$$
v=2\mathbb E[(1-Y)(1+Y)],\qquad
\frac v4\le u\le\frac{v}{2(1+c_*)},\qquad I-S=v-2u+u^2 .
$$

因为 $c_*\le Y\le1$，有 $I-S\ge vc_* /(1+c_*)>0$。这项判别只需方向对称、两段采用相同主值半角分布及已校准的余弦读数。代入前述 $\lambda_2/\lambda_1$ 的数值，并用 $\gamma_1>14$ 给出的 $c_*>28/\sqrt{785}$，得到的均值差约为 $0.000402$。这个谐波测量无需选定近零角窗口，所需均值分辨率则由这个差值给出。

`ARGUED` 若每一段的边际读数都已校准为同一个主值半角分布，对任意满足该标定的联合分布，总相位余弦的精确均值都能判定两段是否几乎必然保留同一个带符号标签。可用独立重复制备估计该均值。令 $X,Y$ 为两段有符号主值半角，$|X|,|Y|\le\theta_1/2$。记 $\Delta=\mathbb E\cos(X+Y)-S$，其中 $S=\mathbb E\cos(2X)=\mathbb E\cos(2Y)$ 是共用标签与符号的读数。由两个余弦的和差恒等式，

$$
\Delta=\mathbb E[\cos(X+Y)(1-\cos(X-Y))]
\ \ge\ \cos(\theta_1)\,\mathbb E[1-\cos(X-Y)] .
$$

整个支撑上 $\cos(\theta_1)>0$。因此 $\Delta=0$ 当且仅当 $X=Y$ 几乎必然成立。这里的可识别标签是带符号的纵坐标，同一纵坐标处有重数的零点仍给同一个读数。对任何 $0<d\le\theta_1$，还得到

$$
\Pr(|X-Y|\ge d)\le\frac{\Delta}{\cos(\theta_1)(1-\cos d)} .
$$

在各个标签相隔至少 $d$ 的有限制备中，此式控制标签不同的概率。对全谱，高处半角会彼此靠近，此式控制的是角失配达到 $d$ 的概率。将这一结论用于装置需要分别核验两段的边际分布和总相位的读数标定。

将主值半角限定在前两个共轭零点对，并使总角读数的绝对误差严格小于匹配与错配两组总角之间最小间隙的一半，则一位读数就能识别标签错配。给定李权后，每个允许错配率都对应可达到的最小互信息。[有限标签的推导](appendix-a-cayley-label-information.md#ou-cayley-four-label-information)

`ARGUED` 可以给第二个凯莱增量加一个公共相位，让它在每个零点上都与第一个增量成直角吗？对正纵坐标写 $\theta_\gamma=2\arctan(1/(2\gamma))$。在偏置 $\beta$ 下，第 $\gamma$ 个标签看到的归一化实内积为 $\cos(\theta_\gamma+\beta)$。令 $\theta_1$ 为首个正纵坐标的凯莱角。所有正角都在 $(0,\theta_1]$ 且向零聚集，因此

$$
\inf_\beta\sup_{\gamma>0}|\cos(\theta_\gamma+\beta)|
=\sin(\theta_1/2)=\frac{1}{\sqrt{1+4\gamma_1^2}}.
$$

在模 $\pi$ 的角圆上，绝对余弦不超过 $b$ 的区间全宽为 $2\arcsin b$。容纳相距 $\theta_1<\pi/2$ 的首角与极限角就给出下界。将区间居中，取 $\beta=\pi/2-\theta_1/2$ 即取等。残差约为 $0.03535$。首个零点在四分之一转角的两种取向下都给零内积。选正向转角，取 $\beta=\pi/2-\theta_1$，第二个零点的得分为 $(1+\cos(\theta_2+\beta))/2\approx0.51158$。选负向转角，取 $\beta=-\pi/2-\theta_1$，则得互补分数 $0.48842$。单个标签在这两种直角取向下的得分都是 $1/2$。

`CERT` 原生门能给出一组带符号的实验参照。依次执行地址 $(1,330)$ 实现 $q\mapsto qi$，执行 $(91,30030)$ 实现 $q\mapsto-qi$。在 $q=j$ 两条路线到达 $-k$ 与 $k$，标准霍普夫方向相同，保留旋子符号的比较能区分两者。若要求每个零点的谱增量都重现同一个有向四分之一转角，则偏置 $\pi/2-\theta_\gamma$ 随标签而变。将谱标签和原生旋子实验放在同一相位参照下，是这里另需校准的物理条件。
