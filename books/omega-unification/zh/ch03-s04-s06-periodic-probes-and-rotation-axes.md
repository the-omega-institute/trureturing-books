# G.4 周期探针与旋转轴

[重复 S 弧的读数](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-s-arc-repeated-observations)记录按周期取模的相位。哪些算术观测在取模后仍有确定值？从绕单轴的旋转出发，以下比较独立选轴与关联选轴的读数。

## G.4.1 投影相位上的算术探针 {#periodic-ou-projective-periodic-harmonics}

`ARGUED` 哪些算术探针能在投影输运相位上给出单值读数？记 $F(t)=\mathbb E e^{it\Gamma}$，其中 $\Gamma$ 服从带符号零点纵标的全谱中心泊松分布，每个纵标的权重均为正。对每个固定 $t\ne0$，有 $|F(t)|<1$。为证明这一点，取 $x=e^{|t|}>1$。在固定 $x$ 的 Landau 显式公式中代入经典 RH 定理（[@thm-ou-ch03-imported-rh]）给出的 $\rho=1/2+i\gamma$，得

$$
\sum_{0<\gamma\leq T}e^{i|t|\gamma}
=-\frac{\Lambda(x)T}{2\pi\sqrt x}+O_x(\log T).
$$

这里 $\Lambda(x)$ 只在整数素数幂处可能非零。除以正纵标计数 $N(T)\sim T\log T/(2\pi)$ 后，均值趋于零，所以各相位无法全部相同。由于泊松权重严格为正，复三角不等式取等恰好要求各相位全部相同。固定频率的公式见 [Gonek 原文式 (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)。

`MODEL` 若仪器只保留 $e^{2i\Phi}$，则 $\Phi$ 和 $\Phi+\pi$ 给出同一输入。取 $\kappa>0$，增益读数 $F(2\kappa\Phi)$ 在 $\Phi=0$ 处已将二者区分，因为 $F(0)=1$ 而 $|F(2\pi\kappa)|<1$。这种耦合需要展开的相位或选定的分支约定。如果改用实测弦距耦合，可取损失 $1-\Re F(2\kappa|\sin\Phi|)$。它在投影观测上单值，且恰在 $\Phi\in\pi\mathbb Z$ 时为零。对 $\Phi=n\pi+h$、$h\to0$，由配对零点尖点得到首项损失 $A_{\rm P}\kappa|h|\log(1/|h|)$。因此弦距耦合的探针检验与投影输运相同的等价关系，并给出可计算的短角响应。

`MODEL` 另一种耦合可以直接用实测相位圆上的整数谐波实现算术相位。令 $\theta=2\Phi$、$Y=\kappa\Gamma$，写 $Y=n+r$，其中 $n=\lfloor Y\rfloor$、$0\leq r<1$。给定抽到的纵标，以概率 $1-r$ 读出谐波 $N=n$，以概率 $r$ 读出 $N=n+1$，只需使用 $(e^{i\theta})^N$。所得响应 $H(\theta)=\mathbb E e^{iN\theta}$ 具有 $2\pi$ 周期，且傅里叶权重非负，满足 $\Pr(N=j)=\mathbb E(1-|Y-j|)_+$，其中 $u_+=\max(u,0)$。

`ARGUED` 在均值为 $Y$ 的所有条件整数分布中，该分布唯一达到最小均方误差。固定纵标后，$(N-n)(N-n-1)$ 的期望非负，故 $\mathbb E[(N-Y)^2\mid Y]\geq r(1-r)$。取等要求支撑位于这两个相邻整数上，其概率由均值确定。使用指数函数的泰勒余项，条件线性项相消，得到不依赖额外分布条件的界

$$
|H(\theta)-F(\kappa\theta)|
\leq \tfrac12\theta^2\,\mathbb E[r(1-r)]
\leq\theta^2/8 .
$$

这一条件论证只需舍入误差有界。因此新的圆周响应保留了全谱的短角损失，$|\theta|\log(1/|\theta|)$ 项的系数仍为 $A_{\rm P}\kappa/2$。

至少有一个正权重纵标的 $Y$ 非整数，否则 $F(2\pi\kappa)$ 将等于一。因此它相邻的两个整数模式都有正权重。由三角不等式的取等条件，$|H(\theta)|=1$ 恰当且仅当 $\theta\in2\pi\mathbb Z$。在这种特定的无偏校准下，周期算术探测器对恒等的精确检验与投影输运一致。条件方差最小性在已指定的整数读出类别中给出该插值的唯一性。

相邻谐波还能为实测相位圆上的分辨率给出定量保证。记 $p_j=\Pr(N=j)$、$B_1=\sum_j p_jp_{j+1}>0$。将可见度平方按模式对展开，有

$$
1-|H(\theta)|^2
=\sum_{j,k}p_jp_k[1-\cos((j-k)\theta)]
\geq B_1|e^{i\theta}-1|^2 .
$$

各项均非负，仅保留距离为一的有序对即得下界。系数可直接从读数提取，$B_1=(2\pi)^{-1}\int_0^{2\pi}|H(\theta)|^2\cos\theta\,d\theta$。因此，若可见度平方的损失至多为 $\varepsilon$，则投影相位与恒等的弦距至多为 $\sqrt{\varepsilon/B_1}$。有限谱带制备只要保留一对相邻正权模式，也有同类型的下界，其中采用它自己的归一化 $B_1$。

插值引入的首个修正也能从谱读数求得。由条件舍入误差有界，有

$$
\lim_{\theta\to0}\frac{H(\theta)-F(\kappa\theta)}{\theta^2}
=-\tfrac12\,\mathbb E[r(1-r)],\qquad
\mathbb E[r(1-r)]=\tfrac16-\frac1{\pi^2}\sum_{j\geq1}\frac{\Re F(2\pi j\kappa)}{j^2}.
$$

求极限时，在每个条件期望内提出单位相位 $e^{iY\theta}$，再用上述二次界与控制收敛。第二式来自将 $r(1-r)$ 从 $[0,1]$ 周期延拓后所得的绝对收敛傅里叶级数。截断到第 $J$ 项时，方差的绝对误差至多为 $1/(\pi^2J)$。这些关系直接使用正的泊松分布，无需其纵标具有有限二阶矩。

`MODEL` 若路径在接缝处分成两段，周期算术探针如何拼接？保持同一个已抽取的 $Y=n+r$，记 $h_Y(x)=e^{inx}(1-r+re^{ix})$。两腿若共用同一个舍入整数，条件传递为 $h_Y(x+y)$。若两腿独立舍入，则传递为 $h_Y(x)h_Y(y)$。两者的精确差为

$$
h_Y(x+y)-h_Y(x)h_Y(y)
=r(1-r)e^{in(x+y)}(1-e^{ix})(1-e^{iy}).
$$

故可用相位增量为 $x,-x$ 的闭合往返路径检验此差异。若保留同一整数直到返回，其可见度为一。若保持纵标但逐腿独立舍入，条件可见度为 $1-4r(1-r)\sin^2(x/2)$。

`ARGUED` 将该路径重复 $m$ 次。若整个实验保持纵标，只在每条腿上重新舍入，则当 $x\to0$ 且 $mx^2\to\lambda>0$ 时，由有界收敛可知平均可见度趋于 $\mathbb E e^{-\lambda r(1-r)}$。若每条腿上都独立重抽纵标与舍入随机数，则可见度为 $|H(x)|^{2m}$。在全谱中心泊松制备中，每对往返的损失渐近为 $A_{\rm P}\kappa |x|\log(1/|x|)$，因此这种可见度在上述二次尺度上趋于零。在更细的尺度 $m|x|\log(1/|x|)\to\lambda$ 下，后者趋于 $e^{-A_{\rm P}\kappa\lambda}$，而只重抽舍入的协议趋于一。每种情形中几何路径都精确闭合。这些不同读数检验接缝两侧实际保留了哪一种随机选择。

`ARGUED` 固定观察截面的法向量 $m=(0,1,2)$，在单位球的大圆 $C=\{v:\|v\|=1,\ m\cdot v=0\}$ 上从 $e_1=(1,0,0)$ 出发。给定有理数 $t,h$，满足 $t^4+5h^2=1$ 和 $0<|t|<1$，令每拍端点更新为 $w=R(v)=t^2v+h(m\times v)$。截面上的转角 $\theta$ 满足 $\cos\theta=t^2$、$\sin\theta=\sqrt5h$。实际步进是绕有理单位轴 $a=[t(v+w)+v\times w]/(1+t^2)$ 的正向 $90^\circ$ 转动。由 $v\cdot w=t^2$ 得 $\|a\|=1$、$a\cdot v=t$，代入四分之一转公式得 $a\times v+ta=w$。每拍按当前端点重算轴，拍间轨迹可以离开截面。[单步构造](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298342225)

先固定这个转角，再让观测窗增长。若 $e^{i\theta}$ 是单位根，则 $2t^2$ 是介于 $0$ 与 $2$ 之间的有理代数整数，只能等于 $1$，与 $t$ 有理矛盾。故 $\theta/(2\pi)$ 无理，Vinogradov 的素数等分布定理给出 $p\theta/(2\pi)$ 模 $1$ 等分布。因此，对任意连续函数 $f$，素数拍 $R^p(e_1)$ 上的等权平均趋于 $f$ 对 $C$ 上归一化弧长的积分。这一步是无条件的。[I. M. Vinogradov，*The Method of Trigonometrical Sums in the Theory of Numbers*（Dover，2004 年重印 1954 年版），第 XI 章](https://books.google.com/books?id=VT0sA-gE6f4C) · [定量区间计数，R. C. Vaughan，*On the distribution of αp modulo 1*（1977），推论 2.2，第 136 页](https://personal.science.psu.edu/rcv4/personal/Publications/on_the_distribution_of_p_modulo_1.pdf#page=2)

若先定整数 $N\ge2$，再从同一截面的上述可达角中选一个角用于整窗，则首谐波满足

$$
\sup_{\theta}\left|\frac{1}{\pi(N)}\sum_{p\le N}e^{ip\theta}\right|=1 ,
$$

其中 $p$ 遍历素数，$\pi(N)$ 计数。三角不等式给出上界。为逼近上界，取椭圆曲线 $y^2=x^3-25x$ 上的 $P=(25/4,75/8)$。对横坐标二进赋值 $k=v_2(x)<0$ 的点，曲线方程给出 $2v_2(y)=3k$。倍点式 $(x^2+25)^2/(4y^2)$ 的赋值为 $k-2$。因此 $P$ 反复倍点的横坐标赋值一直下降，$P$ 有无限阶。在紧的实射影曲线上，从 $P$ 的互异整数倍中取收敛子列。相邻项之差趋于无穷远单位元，仿射横坐标 $x$ 趋于 $+\infty$。令 $A=x^2+10x-25$、$B=x^2-10x-25$，则 $A^4-B^4=80y^2(x^2+25)^2$，故 $t=B/A$、$h=4y(x^2+25)/A^2$ 给出 $0<t<1$ 且 $t\to1$ 的一列可达角。此时 $|e^{ip\theta}-1|\le N|e^{i\theta}-1|$ 对窗内每个素数拍成立，首谐波均值可任意接近 $1$。当 $N\ge3$ 时，素数拍 $2$ 和 $3$ 的相位不同，模长达不到 $1$。[书面证明与精确算例](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299385731)

例如取 $(t,h)=(1/3,4/9)$。截面以 $e_1$ 和 $(m\times e_1)/\sqrt5$ 作正交标架，每拍的复乘子是 $(1+4\sqrt{-5})/9$。将第 $n$ 拍写成 $(a_n+b_n\sqrt{-5})/9^n$，从 $(1,0)$ 按 $(a,b)\mapsto(a-20b,4a+b)$ 更新，第 $2$、$3$ 拍的实部依次为 $-79/81$、$-239/729$。所以 $N=3$ 的首谐波实部为 $-475/729$。

`ARGUED` 仍在同一截面，记 $z=t^2+i\sqrt5\,h$，以 $D$ 表示 $t^2,h$ 的最小正公分母。固定 $A>0$。对每个 $N$，考虑所有满足 $D\le N^A$ 的可达转角，所选转角在整窗内保持固定。半开弧中素数拍所占的比例与归一化弧长之差，在所有这些转角和所有半开弧上一致趋于零。这一结论是无条件的。前面的慢转角构造保证每个有限窗都能使首谐波的模超过任意固定阈值 $0<\varepsilon<1$。使模至少为该阈值的最小分母 $D_{\min}(N,\varepsilon)$ 满足 $D_{\min}(N,\varepsilon)/N^A\to\infty$，对每个固定的 $A>0$ 都成立。[全弧极限与最小分母的推导](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300890938)

若某个固定谐波 $k$ 的均值模沿一列增长的窗保持正下界，素数指数和估计先把 $z^k$ 以整圈为单位的相位限制在小分母有理数附近。Siegel–Walfisz 主项中的 Ramanujan 因子再把这些分母限制在有限集合内，迫使 $z$ 落在有限个单位根之一的 $O((\log N)^{20}/N)$ 邻域内。取 $t>0$，把 $z$ 送到同一椭圆曲线上的点 $(-5t^2,25th)$。每个相关单位根对应一个代数点，两个曲线点的距离至多为圆上弦距的平方根乘以常数。与此同时，横坐标的对数高度至多为 $\log(5D)$。沿子列固定单位根后，Siegel 的椭圆曲线逼近定理给出对数逆距离 $o(\log N)$，而上述逼近要求它至少为 $(\tfrac12-o(1))\log N$。这项推导给出渐近极限。对指定偏差容限或分母预算，可计算的统一起始窗长仍待求出，即使用下文的 GRH 计数估计也是如此。于是每个固定谐波一致趋零，Erdős–Turán 不等式把这一结论转为全弧偏差界。[Montgomery 与 Vaughan，*Multiplicative Number Theory II: Primes and Sieves*，宾州州立大学 MATH 571 课程所用版，引理 18.2 与式 (18.7)](https://personal.science.psu.edu/rcv4/571s25/montgomery-vaughanII.pdf#page=120) · [Silverman，*The Arithmetic of Elliptic Curves*，第 2 版（2009），定理 IX.3.1](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf#page=290) · [Erdős–Turán 不等式，定理 F.3](https://personal.science.psu.edu/rcv4/571s25/montgomery-vaughanII.pdf#page=386)

主弧的逐类计数也可用经典狄利克雷 GRH 的平方根误差。声明 `LFunction_eq_zero_re` 给出狄利克雷 $L$ 函数在开临界带内的每个零点的实部为 $1/2$。以此为输入，Ernvall-Hytönen 和 Palojärvi 的推论 2 对充分大的 $N$，在 $3\le q\le(\log N)^{20}$、$\sqrt N\le u\le N$ 的范围内，给出截至 $u$ 的模 $q$ 互素剩余类素数计数误差 $O(\sqrt u\log N)$。逐类误差界来自论文的书面证明，分部求和、曲线转接与全弧一致性也都是书面推导。[§3.1 的狄利克雷 GRH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Ernvall-Hytönen 与 Palojärvi，*Explicit bound for the number of primes in arithmetic progressions assuming the Generalized Riemann Hypothesis*，arXiv 第四版（2022），推论 2](https://arxiv.org/pdf/2003.01925v4#page=2)

这里按整数素数拍给截面端点等权。固定原生双侧门的模 $3$ 特征读数采用素数幂与 $\Lambda(p^k)=\log p$ 权重，并由经典 RH 与狄利克雷 GRH [@thm-ou-ch03-imported-rh] 控制显式公式中相应的零点项。[素数频率与时钟筛选](ch03-s04-s04-prime-frequency-clock-filters.md)给出该读数的推导。[原始算例](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298667721)

### 怎样用两个实测胞标签选出一个狄利克雷特征？ {#ou-chair-two-label-gram-characters}

`MODEL` 在嵌套的 Chair44 正角超砖上保留根的有向原点和赤道标架。壳位 $n$ 取下角坐标为 $(1,1,n)$ 的单位胞。从 $n=0$ 起编号，只收奇数壳。在标签 $21,78,83$ 上分别设置非负有理增益 $u,t,v$，记为 $f(n)$，偶数处取零。在原整数壳上读取标签，将尺度 $n$ 和 $1/n$ 分别送入同一 Gram 枢轴 $[1:1:r]$。把两个读数 $w(r)=2/(r^2+2)$ 相加并扣除极限背景 $1$。[单位胞配准](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md#one-chair44-label-reads-the-identity-class-for-four-dirichlet-functions) · [增益设定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373188271) · [喉道配对设定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372960360)

`CERT` 对这条配准列，替代表的四个粗状态在读入较高位后仍落在这四个状态内。逐一读入最低三位，四种起态都给出同一个八周期词 $(27,21,22,83,27,78,77,83)$。[四态表的输入](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md#period-from-the-original-substitution) · [最低三位的精确复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.py#L17-L31)

`ARGUED` 通分得配对权 $h(n)=w(n)+w(1/n)-1=3n^2/((n^2+2)(2n^2+1))=3/(2n^2)+O(n^{-4})$。[配对权恒等式](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7372960360)

`ARGUED` 按余类 $1,3,5,7$ 排列，增益为 $(u,v,t,v)$。以模八主特征 $\chi_0$ 及 $\chi_{-4},\chi_8,\chi_{-8}$ 在奇数上的符号行作正交投影，系数依次为 $(u+2v+t,u-2v+t,u-t,u-t)/4$。各特征在偶数处取零。记首项为 $c_0$，令

$$
E_f(x)=\sum_{n>x}\Lambda(n)f(n)h(n)-\frac{3c_0}{2x}.
$$

对满足 $u\ge t$、$u+t\ge2v$ 的固定非零增益设置，两条界 $E_f(x)\ge-Cx^{-3/2}\log^2(2x)$ 与 $E_f(x)\le Cx^{-3/2}\log^2(2x)$ 各自等价于所有正系数所对应的本原 $L$ 函数的临界线条件。每条界要求存在 $C>0$，使不等式对所有充分大的实数 $x$ 成立。两条增益不等式都严格时，四个系数都为正。将 $(u,t,v)=(3,1,2)$ 代入系数公式，导子四的系数为零。将 $(1,1,0)$ 代入，两个导子八的系数都为零。[增益范围与边界推导](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373188271)

`ARGUED` 正向由固定模的显式公式估计素数幂和，再作分部求和。逆向提取配对权首项给出的对数导数，共同零点处的留数同号相加。令 $y=s+2$。实轴上，三种非主特征的 $L$ 函数由正的分块和得出无零点。模八主特征的 $L$ 函数是 $(1-2^{-y})\zeta(y)$，在 $y>1$ 由欧拉乘积得出无零点，在 $0<y<1$ 由交错 $\eta$ 级数得出无零点。在 $y=1$ 的主极点由中心化消去。对任一补偿后的单侧误差用 Landau 正性论证，再由本原函数的函数方程得到临界线条件。[单侧界证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373188271) · [冻结 Dirichlet 临界线定理](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)

`MODEL` 若要分别选择两个导子八特征，可让筛选器依次读取奇数壳位 $n$ 和 $n+2$ 的胞标签。两个筛选器分别只接受 $\{(21,83),(83,21)\}$ 和 $\{(21,83),(83,78)\}$。接受时增益为一，其余为零。冯·曼戈尔特权 $\Lambda(n)$ 与配对权 $h(n)$ 均取原壳位 $n$。[双胞筛选的观测设定](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373342734)

`CERT` 以此处固定的八周期词 $(27,21,22,83,27,78,77,83)$ 为输入，对 $1,3,5,7\bmod8$ 枚举有序对。偏移两格时依次为 $(21,83),(83,78),(78,83),(83,21)$。偏移零格或一格时，余类 $3,7$ 的有序对各自碰撞。周期性将枚举结论延伸到这条配准列的全部奇数壳。[固定周期词及证书](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [精确复算，评论末尾的 Python 块](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373342734)

`ARGUED` 因而在第一个标签固定取自 $n$ 时，两格是辨认全部奇余类的最短前向偏移。在同一周期词上，两个筛选器分别保留余类 $\{1,7\}$ 和 $\{1,3\}$，指示函数分别为 $g=(\chi_0+\chi_8)/2$ 和 $g=(\chi_0+\chi_{-8})/2$。两者的主系数均为 $1/2$，因此在尾和 $\sum_{n>x}\Lambda(n)g(n)h(n)$ 中扣除 $3/(4x)$。两个展开的系数均非负，故前面的显式公式与 Landau 论证适用。任一单侧界都等价于经典 RH 和所选导子八本原 $L$ 函数的临界线条件同时成立。代入冻结的经典 RH 后，每条界分别刻画所选本原函数的临界线条件。[筛选和掩码](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7373342734) · [主特征的实轴核验与 Landau 论证](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md#a-positive-arc-dirichlet-criterion-from-the-observed-label) · [冻结经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

### 有限素数菜单能给出统一分离度吗？ {#periodic-ou-finite-prime-margin}

`MODEL` 先固定有限个不同素数 $P=\{p_0,\ldots,p_d\}$，只记录同一正纵标 $\gamma$ 的相位比 $F_j(\gamma)=e^{4i\gamma\log(p_j/p_0)}$。用全部配对相位比的最大弦距比较两个纵标：

$$
D_P(\gamma,\gamma')=\max_{p,q\in P}\left|e^{4i(\gamma-\gamma')\log(p/q)}-1\right|.
$$

`ARGUED` 令 $\Omega_+$ 为实际非平凡零点的不同正纵标集合。有限高度的零点计数有限，而本节开头的 $N(T)\sim T\log T/(2\pi)$ 无界，故 $\Omega_+$ 无界。对任意 $\varepsilon,L>0$ 和 $H\geq0$，都存在 $H<\gamma<\gamma'$ 属于 $\Omega_+$，满足 $\gamma'-\gamma>L$ 且 $D_P(\gamma,\gamma')<\varepsilon$。这里不需要单零性；这一紧致性步骤也不需要 RH，尽管上文的谱时钟仍使用经典 RH 输入。

取整数 $Q>4\pi/\varepsilon$，将每个基准相位 $F_j$ 的辐角按半开区间分成 $Q$ 份，共 $Q^d$ 个箱。至少一箱的纵标原像无界，否则有限个有界原像的并也有界。在此箱先取 $\gamma>H$，再取 $\gamma'>\gamma+L$。每个基准相位的弦距严格小于 $2\pi/Q$；任一配对相位比是两个基准相位的商，其差的弦距至多为两项基准弦距之和，因而严格小于 $4\pi/Q<\varepsilon$。此证明没有给出配对的有效高度上界。[实际零点上的有限相位分箱论证](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357742199)

`ARGUED` 精确可辨性仍可成立。三个不同素数的两个基准复相位已在实纵标上单射：若两个纵标给出相同读数，它们的差同时使 $4\log(p_1/p_0)$ 与 $4\log(p_2/p_0)$ 成为整圈；非零差会使这两个对数之比为有理数，与不同素数的唯一分解矛盾。因此有限个不同正纵标的目录可以有正的最小分离度，但在所有实际纵标上，即使只比较任意高度尾部且相隔超过 $L$ 的对，下确界仍为零。这限制的是指定有限菜单的全域抗噪能力，不是下文使用全谱平均来比较有限时间记录的识别结论，也没有给出原始喉部概率的误差界。

### 一个 Chair44 装饰胞标签能读出哪些 Dirichlet 函数？ {#ou-chair-column-dirichlet-criterion}

`MODEL` 在嵌套原生 Chair44 超砖的正角柱上，把八分球整数壳 $v_n=(1,1,n)$ 配准到以它为下角的单位格。跨砖时同时运输根原点和赤道面的两根有向基向量。有向行列式因而读出 $n$，从 $v_n$ 到 $v_{n+1}$ 的短弧乘以 $\sqrt2$ 等于 $A_n=\int_n^{n+1}2/(t^2+2)\,dt$。实际接触姿态保持这些读数。原生第 16 号面允许两种邻砖，界面上的八个浮雕特征都互补，但根法向在两块候选邻砖的本地坐标中相反。这里的观察须登记根及邻砖姿态。[实际接触与严格整数恒等式](https://github.com/the-omega-institute/trureturing-experiments/blob/afd4dc75fc86b54d9e177b9765ab32eb5d2a997b/experiments/ch39-omega-research/replay/native-axis-order/chair-contact-shells.md) · [八分球整数壳构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370393542)

`CERT` 在最低位之上的各层，这根柱的两个水平数字都是零。按钉版替换数据，可达的四个父标签为 $21,22,77,78$。竖直数字取零或一时，它们的子标签对分别是 $(21,22),(78,77),(78,77),(21,22)$。最低位的两个水平数字都是一，对应标签对为 $(27,21),(22,83),(77,83),(27,78)$。末三层替换把所有更高层的可达状态映到以下八周期柱字

$$
(27,21,22,83,27,78,77,83).
$$

自 $n=0$ 计，标签 $21$ 恰好读出 $n\equiv1\pmod8$。在严格后端 Lean 4.35.0 的新建内核中，以有限自动机的 `Omega.ChairColumn.period_eight` 和 `Omega.ChairColumn.label_identity` 为根共重放 $49$ 个声明，公理数为零。导入模块为 `OmegaInit.Prelude`、`OmegaInit.Core` 和 `OmegaChairColumn`。自动机的表由原始几何证书计算。[证书、替换表与重放](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [证明根](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairColumn.lean) · [重放入口](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairColumn.lean) · [严格证明源码 `strict/OmegaInit`](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8/strict/OmegaInit) · [从源码构建与 Column 完整重放](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993) · [状态转换表](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.py)

`ARGUED` 以 $\Lambda(n)$ 加权观测到的正弧长，并只保留标签 $21$，令

$$
E(x)=\sum_{n>x,\,n\equiv1\bmod8}\Lambda(n)A_n-\frac1{2x}.
$$

对某个 $C>0$ 及所有充分大的 $x$，下界 $E(x)\ge-Cx^{-3/2}\log^2(2x)$ 和上界 $E(x)\le Cx^{-3/2}\log^2(2x)$ 各自等价于模八四个特征所对应的本原 Dirichlet 函数的全部非平凡零点都在 $\Re u=1/2$ 上。[@thm-ou-ch03-imported-rh] 所引冻结 Dirichlet 结果提供正向估计的解析输入。对固定模的等差数列估计作分部求和得到该误差，将 $2/(n^2+2)$ 替换为观测弧长只给尾和带来 $O(x^{-2})$ 的偏差。

逆向将四个特征在偶数上延拓为零。它们在奇数上的和等于该标签指示函数的四倍。由于 $A_n=2n^{-2}+O(n^{-3})$，弧长加权 Dirichlet 变换的奇异项为 $-\tfrac12\sum_{\chi\bmod8}L'(s+2,\chi)/L(s+2,\chi)$，共同零点的重数相加。对实数 $u>0$，在 $1,3,5,7$ 上三种非主特征的符号行对 $t^{-u}$ 的每一块求和都严格为正。符号行 $(1,-1,1,-1),(1,1,-1,-1)$ 用单调性，$(1,-1,-1,1)$ 用严格凸性。主特征满足 $L(u,\chi_0)=(1-2^{-u})\zeta(u)$。实数 $u>0$ 时因子 $1-2^{-u}$ 为正。在 $0<u<1$ 上由交错 eta 级数得 $\zeta(u)<0$，在 $u>1$ 上由欧拉乘积得 $\zeta(u)>0$。减去 $1/(2x)$ 恰好消去主特征在 $s=-1$ 处的极点，Mellin 变换在实区间 $s>-3/2$ 上正则。在任一单侧误差界下，对补偿后的误差应用 Landau 正性论证，得到整个 $\Re s>-3/2$ 半平面的全纯性。临界线右侧的零点将留下极点，再由函数方程对称性即得临界线结论。这一等价性以配准壳、实际标签、冯·曼戈尔特权和正向弧长为输入。[完整变换与实轴核验](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [单侧尾和论证](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7369913243) · [研究与复算](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

配对 Gram 读数沿用同一八周期柱字与单侧 Landau 逆向论证。标签 $21,78,83$ 上的增益为 $(u,t,v)=(1,0,0)$，因此只有 $n\equiv1\pmod8$ 这一类有贡献。取配对权 $h(n)=3n^2/((n^2+2)(2n^2+1))$，将其中心化尾和定义为 $E_f(x)=\sum_{n>x,\,n\equiv1\bmod8}\Lambda(n)h(n)-3/(8x)$。由于 $h(n)-\tfrac34 A_n=O(n^{-3})$，切比雪夫界给出该增益下 $E_f(x)=\tfrac34 E(x)+O(x^{-2})$。因此两种读数的下界彼此等价，上界也彼此等价。 [PR #5582 的配对 Gram 增益与导子选择](https://github.com/the-omega-institute/trureturing-books/blob/bbb39451f9d2221b799bc948923919650fb8e4fd/books/omega-unification/zh/ch03-s04-s06-periodic-probes-and-rotation-axes.md?plain=1#L85-L107)

### 谱时钟能从中途的时间标记恢复什么？ {#periodic-ou-finite-timed-markers}

`MODEL` 让两条路线共用时间原点和钟速。在经过时刻 $t_j$ 时，仪器把已知复振幅 $c_j$ 计入记录。先合并同一时刻的振幅，得到有限测度 $\mu=\sum_j c_j\delta_{t_j}$。一次比较中，两条路线共用从中心泊松配备抽取的同一个有符号零点纵坐标 $\Gamma$，每个纵坐标都有正概率。具有稳定相位参考的仪器读出 $A_\mu(\Gamma)=\sum_j c_j e^{i\Gamma t_j}$，强度仪器读出 $|A_\mu(\Gamma)|^2$。两种仪器都先在共用的纵坐标上比较两条路线的读数，再对差的模平方取均值。下面所用的直达与折线路径见[直角接缝的相位输运](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-right-phase-transport)。

`ARGUED` 相干通道中，读数的均方差为零当且仅当两个有限测度相同。任取不同实数时刻 $s_j$ 和复数 $b_j$。由冻结的经典 RH 输入和本节开头的朗道固定频率估计，
$$
\frac1{N(T)}\sum_{0<\gamma\le T}\left|\sum_j b_j e^{i\gamma s_j}\right|^2
\longrightarrow\sum_j |b_j|^2 .
$$
当 $s_j\ne s_k$ 时，交叉项的相位和为 $O_{s_j-s_k}(T)$，而按重数计的正零点数 $N(T)\sim T\log T/(2\pi)$。泊松权下均方差为零要求每个零点上的两次读数都相同。将上式用于 $\mu-\nu$ 的各个原子即得结论。[谱相位的朗道估计](#periodic-ou-projective-periodic-harmonics) · [冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)

在强度通道里，置 $\widetilde\mu(E)=\overline{\mu(-E)}$。强度等于 $\mu*\widetilde\mu$ 的振幅读数，它在时间差 $t_j-t_k$ 上累加系数 $c_j\overline{c_k}$。用同一证明可知，强度的均方差为零当且仅当两个自相关测度相同。若直达弧与两段正交弧有相同的端点和总时间 $T$，只在时刻 $0,T$ 添加相同标记，两通道都给出相同结果。若端点标记为正，再在两段弧的接缝 $0<s<T$ 添加正标记，它的自相关就出现正时间差 $s$。直达路线只有时间差 $0,\pm T$，故强度通道也能辨出这个已标记的接缝。对于等间隔时间网格，振幅模平方的逐对展开也有冻结的 Lean 证明。[有限信号的自相关恒等式](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq)

`CERT` 更长的时间表可能具有完全相同的时间差。取 Bloom 的两组时刻，各标记振幅均为一，并将时间同时乘以任意 $\varepsilon>0$，
$$
\varepsilon(0,1,4,10,12,17),\qquad
\varepsilon(0,1,8,11,13,17).
$$
两者的正时间差都是 $\varepsilon\{1,2,\ldots,13,16,17\}$，各出现一次。两表端点相同，绕时间中点反射也不能使两表重合。它们的强度在每个频率上一致。

`ARGUED` 因为差测度恰有六个系数的模为一，对每个固定 $\varepsilon>0$，在正零点上不加权平均的振幅差模平方都趋于 $6$。

`CERT` 取 $\varepsilon=1/7$，用 $192$ 位区间在第一个正零点处计算，两振幅的距离落在 $(2.25904,2.25906)$。

`ARGUED` 对中心泊松分布，设 $t\to0$ 时 $1-\Re F(t)\sim c|t|\log(1/|t|)$。以 $d_i$ 记原表时刻 $x_i$ 上的有符号差系数，则 $\sum_i d_i=0$ 且 $-\sum_{i,j}d_i d_j|x_i-x_j|=12$。按有限个时间差展开，$\varepsilon\downarrow0$ 时的泊松加权均方差为 $12c\varepsilon\log(1/\varepsilon)(1+o(1))$。这里两张时间表展示了读数的歧义，计算只需指定六个标记时刻。[Bloom 的六点例](https://www.sciencedirect.com/science/article/pii/0097316577900139) · [泊松时钟的短时延展开](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

### 整条记录共用一个旋量符号，原点至少要占多少次曝光？ {#ou-common-lift-origin-attention}

`MODEL` 比较一步直达与两段正交路线时，保留起点、接点和终点的读数。设每次比较共用一枚带号零点 $\gamma$，标定后的相对相位依次为 $0,y,2y$，其中 $y=s\gamma$，$s$ 是相邻读数的相对钟差。三次曝光的权重为 $a,b,c$，非负且和为一。观察者可为整条记录选一次正负号。令 $A(y)=a+b\cos y+c\cos(2y)$，固定正号的加权平方弦距为 $2(1-A)$，选较好符号后的弦距平方为 $2(1-|A|)$。因此要让固定正号始终最优，恰需每个相位上都有 $A(y)\ge0$。在 $y=2\pi/3$，两次非零相位的余弦都是 $-1/2$，所以 $a\ge1/3$。取 $(a,b,c)=(1/3,4/9,2/9)$，得 $A(y)=(1+2\cos y)^2/9$，这个下界可以达到。

::: {.proposition #prop-ou-common-lift-origin title="等距记录的最小原点权重" lean="D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.common_lift_origin_floor D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.common_lift_origin_equality"}
令 $n\ge1$，令 $a_0,\ldots,a_n\ge0$ 的和为一。如果 $A(y)=\sum_{k=0}^n a_k\cos(ky)$ 在实轴上非负，则 $a_0\ge 1/(n+1)$。等号成立当且仅当 $a_k=2(n+1-k)/(n+1)^2$ 对 $1\le k\le n$ 成立，且 $a_0=1/(n+1)$。
:::

在 $n+1$ 个等分相位 $2\pi j/(n+1)$ 上取平均。所有非常数谐波的平均值为零，故平均值为 $a_0$。零相位处的值是一，其余值非负，即得下界。若取等，其余 $n$ 点都是极小值，函数值与导数都为零。把 $A$ 写作 $z=e^{iy}$ 的洛朗多项式并乘以 $z^n$，得到次数至多 $2n$ 的多项式，在每个非平凡的 $(n+1)$ 次单位根处至少有二重根。它在 $z=1$ 的值为一，这就唯一确定了它。展开 $\left|(1+e^{iy}+\cdots+e^{iny})/(n+1)\right|^2$ 得到所列权重，并验证非负性。

如何用 §38.18 的 64 个门地址安排八次曝光？把每侧三位地址按同一位序读成 $i,j\in\{0,\ldots,7\}$。令每个有序门地址各用一次，规定它读取第 $|i-j|$ 个时刻。八个时刻分别收到 $(8,14,12,10,8,6,4,2)$ 个地址，恰好达到 $a_0=8/64$。把地址差转换成曝光时刻是这里选用的时钟标定。同一个费耶尔核也出现在第三章的芒戈尔特正性判据中。[费耶尔间隙判据](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [每次曝光的地址数由 Lean 验证](lean:D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.eight_exposure_address_counts) · [归一化排程及最优原点权重的 Lean 证明](lean:D5/S3/Geometry/UnitQuaternions/Holonomy/PositiveLagFrameDesign.eight_exposure_schedule_attains)

完整的居中泊松零点钟还能检验符号是否真的有用。如果 $A$ 在某个开区间为负，则固定正号产生的额外平均损失为 $4\mathbb E\max(0,-A(s\gamma))$。对每个固定 $s\ne0$，本节的兰道估计使各非零整数次谐波 $e^{ims\gamma}$ 的零点计数平均趋于零。由外尔判据，相位 $s\gamma$ 模 $2\pi$ 等分布；必有正权零点落入该区间，所以额外损失严格为正。有限零点表则可在一整段短钟差上只读到原点附近的正值。[兰道估计](#periodic-ou-projective-periodic-harmonics)

### 零点编号与符号都被抹去后，总强度还能分辨哪个方向？ {#ou-broadband-current-readout}

`MODEL` 在八个三位地址中，把少量概率沿 $0\to1\to2\to0$ 移动，同时在逆向各边减去同量。起点、终点的边际概率都没变，每对地址的余弦读数也一样。具体地，令联合概率 $P_{ij}$ 的左右边际都均匀，并取 $P_{ii}=1/64$、$P_{ij}+P_{ji}=1/32$（$i\ne j$）。边的方向差 $D_{ij}=P_{ij}-P_{ji}$ 在各顶点流入流出平衡。独立坐标为 $d=(D_{ij})_{1\le i<j\le7}$，共 21 个。每一坐标对应一个 $0\to i\to j\to0$ 的环，其余七条边由平衡条件确定；均匀分布附近允许这些坐标独立作小变动。

把时刻标定为 $t_i=2^i-1$，$0\le i\le7$。在每个带号零点 $\gamma$ 上，观察者相干相加地址振幅 $A=\sum_{ij}P_{ij}e^{i(t_j-t_i)\gamma}=C+iB$。实部 $C$ 由上述对称权重确定。虚部为 $B=\sum_e d_e f_e$，其中环 $e=(i,j)$ 的响应为 $f_e(\gamma)=\sin(t_i\gamma)+\sin((t_j-t_i)\gamma)-\sin(t_j\gamma)$。转置 $P$ 使 $B$ 反号，逐点强度 $C^2+B^2$ 因而相同。现在允许仪器在同一次抽样上加入已标定的参考振幅，再对完整的居中、宽度 $1/2$ 的有符号泊松零点钟取平均强度。

::: {.proposition #prop-ou-broadband-intensity title="恢复方向差所需的总强度读数" status="written-proof" proof="pf-ou-broadband-intensity" source="Omega Unification G.4, coherent reference intensities" repository="https://github.com/the-omega-institute/trureturing-books" request="https://github.com/the-omega-institute/trureturing-requests/issues/1560"}
在上述模型中，采用预先固定的相干参考振幅，每次只读一个总强度。对全部可行 $d$ 作唯一恢复，所需读数的最小值为 21。
:::

::: {.proof #pf-ou-broadband-intensity}
令 $G_{eh}=\mathbb E[f_e f_h]$。各正时差 $t_j-t_i=2^i(2^{j-i}-1)$ 互异，所以每个环有一项不出现在其他环中的非起点边频率。各 $f_e$ 线性无关。对任一非零实系数组合，所得三角多项式在某个开区间内非零。本节的兰道估计和外尔判据给出正零点模 $2\pi$ 等分布，且各正零点的泊松权重严格为正，故 $G$ 正定。[兰道估计](#periodic-ou-projective-periodic-harmonics)

以 $-i\sum_e r_e f_e$ 为参考时，测得 $I_r=\mathbb EC^2+(d-r)^TG(d-r)$。每个 $i\sin(k\gamma)$ 都能由两个相反延时的振幅之差除以二实现。给信号与参考加同一时间偏移即可使所有延时非负。用标准基向量取 $r_1=e_1$，$r_j=e_1+e_j$（$2\le j\le21$）。若两组可行坐标 $d,d'$ 的读数相同，置 $\bar d=(d+d')/2$，$q=G(d-d')$。各读数之差给出 $(\bar d-r_j)^Tq=0$。减去第一式得 $q_j=0$（$j>1$）；又因 $|\bar d_1|\le1/32$，第一式给出 $q_1=0$，从而 $d=d'$。反过来，任何固定相干参考所得的强度都有同一二次项 $d^TGd$。少于 21 个读数时，在可行域内点取一个使各读数的一阶变化同时为零的非零方向。沿它作两个大小相等、方向相反的充分小位移，一次项都为零，二次项相同，于是无法区分两点。
:::

`CERT` 用前 2,469 个正零点及其在完整谱中的配对权重构造部分格拉姆矩阵，区间乔列斯基分解给出其最小特征值大于 $427801/4194304$。余项是半正定矩阵之和，故完整矩阵有 $\|G^{-1}\|_2<9.805$。此数约束从线性读数 $Gd$ 到方向差的误差放大。对上述原始强度，若两组可行模型的每个读数相差至多 $\epsilon$，同一差分方程给出 $\|d-d'\|_2\le45.31\epsilon$。[误差界推导](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7432415218) · [区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7432440446)

## G.4.2 从单一相位轴到任意标架旋转 {#periodic-ou-periodic-so3-extension}

只比较一次与两次的读者可从[原生门字与恒速钟](#periodic-ou-native-orthogonal-turn-clock)入手，再用[旋量球上的直角判据](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)检验具体输入。若两条腿由不同观察者选轴，可查[轴分布的输运成本](#periodic-ou-axis-law-transport)。

`ARGUED` 设轴向探针的响应为 $H(\theta)=\sum_{j\in\mathbb Z}p_j e^{ij\theta}$，其中权重非负且和为一。何时能用 $SO(3)$ 上的连续、共轭不变正定函数 $K$ 描述绕每条轴的旋转，并保留这些轴向读数？正定性要求对任意有限组标架旋转，矩阵 $[K(A_i^{-1}A_j)]$ 均半正定。这样的延拓存在，恰当且仅当

$$
p_{-j}=p_j,\qquad p_j\geq p_{j+1}\quad(j\geq0).
$$

只要存在就唯一，因为每个旋转都与校准轴上的某个旋转共轭。

事实上，紧群上归一化的中心正定函数可表示为归一化不可约特征标的概率混合。把 $SO(3)$ 的整数自旋 $\ell$ 特征标限制在一条轴上，所得为 $\chi_\ell(\theta)=\sum_{j=-\ell}^{\ell}e^{ij\theta}$。两步分别用到紧群特征标展开与旋转特征标公式。[紧群展开，命题 4.1](https://www.jstage.jst.go.jp/article/jmath/60/4/60_4_1187/_pdf) · [旋转特征标，式 (1.2.1)](https://math.berkeley.edu/~fengt/249C_2017.pdf)

若 $\chi_\ell/(2\ell+1)$ 的混合权重为 $w_\ell$，则轴向权重为 $p_j=\sum_{\ell\geq|j|}w_\ell/(2\ell+1)$。反过来取 $w_\ell=(2\ell+1)(p_\ell-p_{\ell+1})$。在上列条件下，各项非负，对轴向模式求和逐项相消便恢复每个 $p_j$，再对 $j$ 求和即得总混合权重为一。对前述配对零点的舍入分布，记 $\gamma_1$ 为最小正纵标。若 $\kappa\gamma_1\geq1$，则所抽整数满足 $p_0=0$，且某个非零模式有正权重。因此在该增益下，这种轴向校准无法延拓为中心正定函数。保留定向参照轴的仪器仍可实现其圆周响应。

`MODEL` 仪器也可用舍入谐波选择整个角动量多重态，以获得各向同性的制备。抽取带符号纵标，按前述无偏法将 $Y=\kappa\Gamma$ 舍入成 $N$，再取 $L=|N|$。对 $2L+1$ 个磁量子数模式等概率取样。此时主转角为 $\theta$ 的标架旋转给出响应

$$
K(\theta)=\mathbb E\!\left[\frac{1}{2L+1}\sum_{j=-L}^{L}\cos(j\theta)\right].
$$

由特征标混合可知该函数中心且正定。记 $c=\mathbb E[\mathbf1_{\{L\geq1\}}/(2L+1)]>0$，仅保留 $j=\pm1$ 两项即得 $1-K(\theta)\geq2c(1-\cos\theta)$。因此，对任意两种标架输运的相对旋转取回返读数，响应等于一恰好对应两种输运所得旋转一致。

`ARGUED` 各向同性耦合改变了配对零点投影的短角系数。令 $\operatorname{sinc}(x)=\sin(x)/x$，在零处取一。归一化特征标为 $\operatorname{sinc}((L+1/2)\theta)/\operatorname{sinc}(\theta/2)$。由于 $|L+1/2-|Y||\leq3/2$，且 $\operatorname{sinc}(x)=\int_0^1\cos(ux)\,du$ 满足 Lipschitz 条件，分子求均值后与 $\int_0^1\Re F(\kappa u\theta)\,du$ 相差 $O(|\theta|)$。分母为 $1+O(\theta^2)$。对配对零点尖点积分，得

$$
1-K(\theta)\sim \frac{A_{\rm P}\kappa}{4}\,|\theta|\log(1/|\theta|).
$$

这里 $\int_0^1u\,du=1/2$，且 $u\log(1/u)$ 可积。在同一增益下，等权多重态给出的系数为轴向系数的一半。将该多重态制备中的 $\kappa$ 加倍，就能匹配轴向的首项系数。完整的旋转响应仍依赖所采用的制备方式。

`MODEL / ARGUED` 这台使用配对零点的仪器能读出两种标定角点输运的次序吗？设未知既约词 $W$ 长度至多为 $d\ge1$。对每个候选 $V$，在同一标架中接上其逆输运作为参考，测量 $K(V^{-1}W)$。正确候选给出 $1$。对另一个词，由整数四元数的间距估计，相对旋转的主角至少为 $a_d=2\arcsin(17^{-d})$。分别测量两臂可能丢失次序，下文的 $AB$ 与 $BA$ 就是一例。[从标架恢复两种角点回路的既约词](ch02-quaternion-clocks-and-haar-zeros.md#ou-norm17-corner-decoding)

令 $m_d=\min_{a_d\le\theta\le\pi}(1-K(\theta))$。仅用 $j=\pm1$ 两个模式即有显式下界 $m_d\ge4c\,17^{-2d}$。固定正增益，保留全部配对零点的多重态还能确定这个下界的渐近量级。沿用上文 $C=A_{\rm P}\kappa/4$，有
$$
m_d\sim 2C\,d\log(17)\,17^{-d}.
$$
离开零点，损失为正。靠近零点，损失与 $C\theta\log(1/\theta)$ 渐近等价，且该首项在这一区域递增。在 $a_d$ 处取上界，在 $[a_d,\pi]$ 上取下界，得到此式。这里取极小值的范围包括区间内的所有角，因此为实际词表给出保守下界。固定有限高度截断时保留整组多重态，并要求至少一个 $L\ge1$ 的多重态有正权重。这样 $j=\pm1$ 各有正权重，损失在 $(0,\pi]$ 处处为正，且 $\mathbb E j^2>0$。由泰勒展开，相应的极小值满足 $m_d\sim 2\mathbb E j^2\,17^{-2d}$。

词长至多为一时，空词和四个字母的相对非零主角恰有三个，即 $\phi=2\arctan(1/4)$、$2\phi$ 和 $2\arccos(16/17)$。最后一项来自两个异轴提升的内积 $16/17$。此时只需标定这三个角的损失，即可取到词表的精确最小值。

设探测器的点击概率为 $(1-K)/2$，对每个参考独立重复测量。正确参考的点击率为零。每个候选测试 $r$ 次，保留全程零点击的候选。计入空词，共有 $M=2\cdot3^d-1$ 个既约词。由并集上界，留下任一错误候选的概率至多为 $(M-1)\exp(-r m_d/2)$。固定误认概率上限时，完整制备对**每个参考**做 $O(17^d)$ 次测量即已足够，固定有限截断时 $O(d\,17^{2d})$ 次足够。这些界采用无背景点击的上述探测模型，隐含常数依赖于增益与制备。

### 将真实零点纵标按主转角折返，能保留正定性吗？ {#periodic-ou-finite-zero-angle-fold}

`MODEL` 按有限高度截取正零点纵标，并将重复纵标合为权重 $w_j>0$。[冻结的临界线定理](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1)给出零点的实部。其纵标 $\gamma_j$ 与选定的正增益 $g$ 给出互异频率 $\lambda_j=g\gamma_j$。对绕同一轴的旋转，取主转角 $\theta(t)=\arccos(\cos t)$，将它输入未经取整的谱和。读数 $K(t)=c+\sum_jw_j\cos(\lambda_j\theta(t))$ 为周期函数，在整个 $|t|\le\pi$ 上与含常数 $c$ 的原余弦和相同。

`ARGUED` 对任意整数 $n>\max_j\lambda_j$，复傅里叶系数为
$$
 \widehat K(n)=\frac1\pi\int_0^\pi K(t)\cos(nt)\,dt
 =\frac{(-1)^n}{\pi}\sum_j\frac{w_j\lambda_j\sin(\pi\lambda_j)}{\lambda_j^2-n^2}.
$$
对两个余弦的乘积积分即得此式。除去因子 $(-1)^n/\pi$ 后，右侧是 $n^2$ 的有理函数，每个非整数 $\lambda_j$ 都给出不同的极点且留数非零。若存在这样的频率，则该有理函数在充分大的 $n$ 上取固定的非零符号，傅里叶系数便交替变号。圆周上的正定性要求每个傅里叶系数都非负。加常数只改变零频。用任意非零实数统一缩放对比度，仍有负系数。论证针对给定增益下的各个频率，无需对零点纵标之比附加算术假设。

若所有 $\lambda_j$ 都是整数且 $c\ge0$，轴上的响应正定。对这些整数频率，零频系数也给出必要条件 $c\ge0$。其傅里叶质量为 $p_0=c$，每个保留整数 $m=\lambda_j$ 对应 $p_{\pm m}=w_j/2$，缺失频率的质量为零。用 $K(0)$ 归一化。由[单轴上的特征标判据](#periodic-ou-periodic-so3-extension)，存在 $SO(3)$ 上共轭不变的正定延拓，当且仅当 $p_0\ge p_1\ge p_2\ge\cdots$。对单对零点的归一化响应 $1-v+v\cos(m\theta)$、$0\le v\le1$，当 $m=1$ 时可见度可达 $v=2/3$。当 $m\ge2$ 时，中间缺失的谐波迫使 $v=0$。

`CERT` 取单位增益，仅保留第一对零点，设 $c=0$、$w_1=1$。在标定轴上取五个转角 $t_j=2\pi j/5$，其中 $0\le j<5$。矩阵 $K(t_j-t_k)/5$ 有特征向量 $(e^{4\pi i j/5})_j$，其特征值为
$$
 \frac{1+2\cos(4\pi/5)\cos(2\pi\gamma_1/5)
        +2\cos(8\pi/5)\cos(4\pi\gamma_1/5)}5 .
$$
用区间 $\gamma_1\in14.134725142\pm0.000000003$ 计算，特征值介于 $-0.020616$ 与 $-0.020615$。由于该向量各分量之和为零，在正可见度下即使加上常数，同样五个转角仍可检出负特征值。[第一正零点纵标](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

`ARGUED` 哪一种观测能分辨两个标架输运的相反执行次序？设 $A,B$ 的主转角为 $a,b$，两轴夹角为 $\beta$。两个乘积 $AB$ 与 $BA$ 共轭，因此在各臂上分别读数时，任何中心谱探针都给出 $K(AB)=K(BA)$。若先在同一标架中比较两臂，探测的则是 $K((BA)^{-1}AB)$。记

$$
h=\sin(a/2)\sin(b/2)|\sin\beta|,\qquad
\Theta=2\arccos|1-2h^2|.
$$

则 $\Theta$ 是相对旋转的主转角。事实上，单位四元数提升的交换子实部为 $1-2|\operatorname{Im}q_A\times\operatorname{Im}q_B|^2$。$q_Aq_B-q_Bq_A$ 的实部为零，虚部为上述叉积的二倍。其范数平方等于两个单位输出的内积从一扣除后再乘二。转为投影旋转时需对该内积取绝对值。

各向同性多重态的 $K(\Theta)=1$ 恰当且仅当 $h=0$ 或 $h=1$。前者对应一腿平凡或两轴平行，后者要求绕正交轴各转半周。这两个投影输运可以交换，而相反次序的带符号提升相差一个负号，例如 $ij=k$、$ji=-k$。在固定不平行轴夹角、两腿转角均收缩时，$\Theta\sim ab|\sin\beta|$。此时实测损失渐近为 $(A_{\rm P}\kappa/4)\,ab|\sin\beta|\log[1/(ab|\sin\beta|)]$。这里先比较两臂再取中心读数，并采用上述配对零点的各向同性制备。

`MODEL` 对一次旋转及其逆操作，比较两种改变标架的方式。若共用同一个共轭标架，两次作用精确抵消。现把这两次指定旋转分别用独立的均匀空间旋转作共轭，保留同一个抽取的整数自旋 $L$。此时实际施加的两个旋转各自具有独立随机化的轴。记 $u_\ell=\chi_\ell/(2\ell+1)$。在自旋 $\ell$ 层内，对共轭后的首个作用矩阵求平均，所得与所有旋转对易，且迹与原作用相同，因此等于 $u_\ell(\theta)I$。由独立性，对逆操作作同一计算，得平均回返 $B(\theta)=\mathbb E[u_L(\theta)^2]$。第三种协议将自旋层独立抽取的两个单腿标量读数相乘，均值为 $K(\theta)^2$。

`ARGUED` 两种随机化协议的尖点系数不同。在共用自旋层时，归一化特征标的平方与 $\operatorname{sinc}(|Y|\theta)^2$ 相差 $O(|\theta|)$，此界对纵标与舍入选择一致。设 $U,V$ 为 $[-1,1]$ 上的独立均匀变量，则 $\operatorname{sinc}(x)^2=\mathbb E\cos((U+V)x)$。它们之和在 $[-2,2]$ 上的密度为 $(2-|w|)/4$，且 $\mathbb E|U+V|=2/3$。对轴向尖点积分可得

$$
1-B(\theta)\sim \frac{A_{\rm P}\kappa}{3}|\theta|\log(1/|\theta|),\qquad
1-K(\theta)^2\sim \frac{A_{\rm P}\kappa}{2}|\theta|\log(1/|\theta|).
$$

原先共标架抵消的该项系数为零。因此在这一全谱零点模型内，三个系数能分辨上述三种协议。独立的标架共轭通常改变实际施加的旋转乘积，独立抽取自旋层则改变观测的平均方式。

`MODEL` 用原生双侧 Hurwitz 门字实现四面体标架变换，从中均匀选取，替代对全部空间旋转的均匀共轭。从沿 $i$ 的轴出发，对正、逆旋转分别独立共轭，则每根有向轴均匀分布在六个带符号的坐标轴上。保持同一抽取自旋层时，平均回返为

$$
B_{\rm T}(\theta)=\tfrac16+\tfrac16K(2\theta)+\tfrac23K(\psi),\qquad
\psi=2\arccos(\cos^2(\theta/2)).
$$

其中 $K(2\theta)$ 表示旋转角为该值时的读数，按周期延拓理解。两轴同向、精确抵消的概率为 $1/6$，反向的概率为 $1/6$，正交的概率为 $2/3$。在正交情形，四元数乘积的实部为 $\cos^2(\theta/2)$。由于 $\psi\sim\sqrt2|\theta|$，$1-B_{\rm T}$ 的尖点系数为 $A_{\rm P}\kappa(1+2\sqrt2)/12$。它与均匀空间共轭的系数 $A_{\rm P}\kappa/3$ 不同，尽管两种轴分布的二阶矩同为 $I/3$。

另有精确的有限角检验。在 $\theta=\pi$ 时，沿三条无向坐标轴的半周旋转等概率。在固定自旋 $\ell$ 层内，记 $v=(-1)^\ell/(2\ell+1)=u_\ell(\pi)$。原生平均为 $1/3+2v/3$，均匀空间平均为 $v^2$，二者之差为 $(1-v)(1+3v)/3$。在 $\ell=0,1$ 时此差为零，在每个 $\ell\geq2$ 上均为正。特别地，自旋二的两个读数为 $7/15$ 与 $1/25$。对完整的舍入零点分布，自旋至少为二的层具有正概率，因此这个半周旋转检验能区分两种随机标架程序。

`ARGUED` 在另一种细化实验中，原生标架与连续标架分布给出相同极限。整次运行只抽一次自旋 $\ell$，施加 $m$ 对正、逆旋转，每条腿都独立重新选择共轭标架，到终点才读取归一化迹。对六个原生带符号坐标轴，此层内单次作用的平均为

$$
T_\ell(\theta)=\tfrac13\sum_{j=1}^3\cos(\theta J_j)
=I-\tfrac16\ell(\ell+1)\theta^2 I+O_\ell(\theta^4),
$$

其中厄米自旋生成元满足 $\sum_j J_j^2=\ell(\ell+1)I$。逆操作有同一平均。由独立性，平均乘积为 $T_\ell(\theta)^{2m}$。均匀空间共轭给出标量算子 $u_\ell(\theta)^{2m}I$，每条腿的二阶系数相同。当 $\theta\to0$ 且 $m\theta^2\to\lambda>0$ 时，两种程序得到相同的极限平均回返

$$
\mathbb E\exp[-\lambda L(L+1)/3].
$$

逐层的误差常数可以随 $\ell$ 增长。平均后的酉矩阵均为压缩算子，因此先取每个固定层的极限，再依有界收敛对自旋求平均即可。

若每对操作都重新抽取自旋，并将独立的标量双腿回返读数相乘，则两种可见度分别为 $B_{\rm T}(\theta)^m$ 和 $B(\theta)^m$。在 $m|\theta|\log(1/|\theta|)\to\lambda$ 的尺度上，它们分别趋于 $\exp[-\lambda A_{\rm P}\kappa(1+2\sqrt2)/12]$ 和 $\exp[-\lambda A_{\rm P}\kappa/3]$。若整次运行共用一个自旋，在该更细尺度上有 $m\theta^2\to0$，故极限为一。比较中既指定了标架取向的分布，也指定了算术自旋层的重抽位置。

### 变换后的相邻弧读数能确定它们在柱中的位置吗？ {#ou-projective-arc-column-coordinate}

`MODEL` 取沿轴每步前进一个节距的直柱。记 $d>0$ 为柱到根点的横向距离与节距之比。在无量纲高度 $u\ge0$，相邻射线在所张平面内可用 $(d,u),(d,u+1)$ 表示。夹角 $\theta^d(u)$ 的余切为 $C_d(u)=(u(u+1)+d^2)/d$。实际八分区角柱 $(1,1,n)$ 对应 $d=\sqrt2$。设同一个未知的 $\mathrm{PGL}_2(\mathbb R)$ 元素作用于每次余切观测，仪器记录所得射影点。该模型允许出现无穷远读数，也允许两种射影走向。[八分区登记几何](https://github.com/the-omega-institute/trureturing-experiments/blob/afd4dc75fc86b54d9e177b9765ab32eb5d2a997b/experiments/ch39-omega-research/replay/native-axis-order/chair-contact-shells.md)

`ARGUED` 对四个连续读数取交比 $R(a,b,c,d)=[c,a][d,b]/([c,b][d,a])$，其中方括号表示齐次行列式。其值为

$$
r(u)=\frac43-\frac1{3(u+2)^2}.
$$

它严格递增，可以确定最低起点 $u$。四个读数逆序时交比相同，利用射影群在三个有序异点上的传递性，两个走向都能产生同一条记录。三个读数容许任一可行起点。若有五个连续读数，分别取前四个和后四个的交比。交比对 $(r(u),r(u+1))$ 与 $(r(u+1),r(u))$ 的顺序区分了走向。对于整数起点 $0\le n\le N$，设算出的两个交比各自的绝对误差都不超过同一半径，并允许误差任意组合。在最大范数下，统一解码的锐阈值为最近码对间距的一半，

$$
\frac{2N+5}{6(N+2)^2(N+3)^2}.
$$

误差半径须严格小于该阈值。取等号时，起点 $N$ 的两种走向所给码对的中点与二者都相容。取正壳编号时，向前首弧的权重为 $\Lambda(n)$，逆向首弧为 $\Lambda(n+4)$。两个严格 OmegaMath 根经过 166 条声明、以零公理核验了清除分母的交比公式及恒定的叉积模平方。严格库使用 Lean 4.35.0，整数根为 `Omega.ChairProjective.arc_cross_ratio`, `Omega.ChairProjective.constant_ground_separation`，针对参考柱。证明模块 `OmegaChairProjective` 和 `OmegaChairRadius` 都直接导入 `OmegaInit.Data.Int.Basic` 和 `OmegaMath.Algebra.Quaternion.Polynomial`。两份宿主重放程序各自导入 `OmegaChecks.InitPort.StrictReplay`，在运行时加载对应的证明模块。[位置登记、歧义与误差模型](https://github.com/the-omega-institute/trureturing-experiments/blob/cfa27d6fce02506ababb20e0449323d2ea1089c9/experiments/ch39-omega-research/replay/native-axis-order/chair-projective-arcs.md) · [根声明](https://github.com/the-omega-institute/trureturing-experiments/blob/cfa27d6fce02506ababb20e0449323d2ea1089c9/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairProjective.lean) · [重放入口](https://github.com/the-omega-institute/trureturing-experiments/blob/cfa27d6fce02506ababb20e0449323d2ea1089c9/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairProjective.lean) · [从源码构建与 Projective 导入闭包](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993) · [严格库版本](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8)

`ARGUED` 对任意两个半径 $d,e>0$，整个射影读数都可以相同，因为 $C_e=(d/e)C_d+(e^2-d^2)/e$。在已知正高度 $u$ 增测一个经过度量校准的余切，可行半径为 $d$ 与 $u(u+1)/d$。在 $u=2$ 时，半径二和三都给出余切五。在 $u=3$ 时，它们分别给出八和七。一般地，置 $a(u)=u(u+1)$，半径由 $d=(a(v)-a(u))/(C_d(v)-C_d(u))$ 给出，其中 $u,v$ 是两个不同的非负登记高度。两个整数严格根经过 192 条声明、以零公理核验了单读数的两种可能及两个不同乘积下的唯一性。严格库使用 Lean 4.35.0，整数根为 `Omega.ChairRadius.one_reading_fibers`, `Omega.ChairRadius.two_calibrations_recover_radius`，核对清除分母后的等式。[度量纤维与严格重放](https://github.com/the-omega-institute/trureturing-experiments/blob/90770dd66631fdb1f2a475ff0897f97b96dc7208/experiments/ch39-omega-research/replay/native-axis-order/chair-transverse-radius.md) · [根声明](https://github.com/the-omega-institute/trureturing-experiments/blob/90770dd66631fdb1f2a475ff0897f97b96dc7208/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairRadius.lean) · [重放入口](https://github.com/the-omega-institute/trureturing-experiments/blob/90770dd66631fdb1f2a475ff0897f97b96dc7208/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairRadius.lean) · [从源码构建与 Radius 导入闭包](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993)

`ARGUED` 为在素数钟上比较相应的几何变化，对每条正半径柱赋同样的 $n\equiv1\bmod8$ 标记，对标记壳的质量 $\Lambda(n)\theta^d(n)/d$ 在 $n>x$ 上求和，记为 $P_d(x)$。参考半径的标记由 Chair44 原生标签 21 给出。[配准柱及其单侧判据](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md)对积分 $\theta^d(n)/d=\int_n^{n+1}(t^2+d^2)^{-1}\,dt$，减去半径为 $e$ 的版本得到 $(e^2-d^2)n^{-4}+O_{d,e}(n^{-5})$。由固定等差数列的素数定理，

$$
P_d(x)-P_e(x)=\frac{e^2-d^2}{12x^3}+o_{d,e}(x^{-3}).
$$

固定 $d>0$，置 $E_d(x)=P_d(x)-1/(4x)$。单独取下界 $E_d(x)\ge-Cx^{-3/2}\log^2(2x)$ 或上界 $E_d(x)\le Cx^{-3/2}\log^2(2x)$，每个界对某个 $C>0$ 及所有充分大的实数 $x$ 成立，都等价于模八四个特征对应的本原 Dirichlet 函数的全部非平凡零点落在临界线上。参考柱上标签 21 的尾和等于 $2P_{\sqrt2}(x)$，而 $P_d(x)-P_{\sqrt2}(x)=O_d(x^{-3})$ 将每个界传递至半径 $d$。正向推导使用 [@thm-ou-ch03-imported-rh] 所引的冻结 Dirichlet 输入及固定模等差数列估计。三阶差可以测量射影读数留作自由变量的几何参数。[算术比较](https://github.com/the-omega-institute/trureturing-experiments/blob/90770dd66631fdb1f2a475ff0897f97b96dc7208/experiments/ch39-omega-research/replay/native-axis-order/chair-transverse-radius.md) · [原生标签与 Dirichlet 判据](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [研究协作](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

### 五个固定的观测方向能恢复哪些旋转？ {#periodic-ou-five-fixed-angular-probes}

`MODEL` 仪器在同一标架中制备有标号的单位方向 $t$，比较两条路线，只保存每个方向两个末态之间的球面夹角 $\alpha_t$。取相对旋转的主角 $\delta\in[0,\pi]$ 与单位轴 $n$，写 $p=\sin(\delta/2)n$。旋转固定沿轴的分量，垂直分量在转过 $\delta$ 后走过的弦长是 $2\sin(\delta/2)$ 乘以该分量的长度。因此 $h_t=\sin^2(\alpha_t/2)=\|p\|^2-(p\cdot t)^2$。旋转与逆旋转给出相同的读数，$p$ 的整体符号随之不可辨。对取定的方向，问题就是通过正交投影的长度恢复一个三维实向量的无向代表。[Edidin 关于投影相位恢复的原文，§5](https://arxiv.org/pdf/1506.00674#page=9)

`ARGUED` 主角未知且方向须事先固定时，要对所有输入恢复 $p$ 到整体符号，五个方向是最少的。先取符号积为正的四个体对角线 $(\pm1,\pm1,\pm1)/\sqrt3$。把两个可能输入写为 $p,q$，令 $D=pp^\mathsf T-qq^\mathsf T$。四个读数相同给出 $\operatorname{tr}D-t^\mathsf TDt=0$。四式求和得到 $\operatorname{tr}D=0$，分别乘以两个坐标的符号之积再相加，得到三个非对角项全为零。第五个方向 $a$ 的三个坐标平方记为 $w_i$。它的读数再给出 $\sum_iw_iD_{ii}=0$。若三个权重两两不同，剩余对角元只能正比于 $(w_2-w_3,w_3-w_1,w_1-w_2)$。这个向量的三项都非零，而两个秩一矩阵之差的秩至多为二，因此 $D=0$。反之若 $w_i=w_j$，同一角度绕第 $i$ 与第 $j$ 根坐标轴旋转仍给出五个相同读数。固定同一非零主角时，第五方向对两根坐标轴的读数差为 $\sin^2(\delta/2)|w_i-w_j|$。要把这些轴对的最小读数差做大，把权重排序为 $w_1\le w_2\le w_3$。若相邻间距都至少为 $b$，则 $1=\sum_iw_i\ge3b$。取 $(0,1/3,2/3)$ 恰能达到 $b=1/3$。

任选四个方向也有不可辨的一对。实对称三阶矩阵构成六维空间，四个线性读数的公共核至少二维。在核内取一个二维平面的单位圆，行列式在对径点异号或为零，故圆上存在非零奇异矩阵 $D$。只要有两个方向互不平行，$\sum_t(I-tt^\mathsf T)$ 即正定，核内非零矩阵不能半正定或半负定。因而这个 $D$ 有一正一负两个非零特征值，可写成 $pp^\mathsf T-qq^\mathsf T$。同时缩小 $p,q$ 可使二者范数都不超过一，便得到两种可实现且相互并非逆转的旋转。若所有方向平行，一开始沿该方向的任意转动即与恒等给出同一组读数。

`MODEL` 若观测仪用配对黎曼零点的相位来记录这五个方向，能保留哪些几何量？对有标号的方向 $t_i$，两条路线的终态弦长是 $q_i=2\sin(\alpha_i/2)=2\|p\|\sqrt{1-(n\cdot t_i)^2}$。取共同的仪器增益 $g>0$，控制偏移量 $\lambda>0$。假定仪器把第 $i$ 个方向的弦长换为延迟 $g\lambda q_i$，并记录全体带符号零点的居中 Poisson 制备所给的损失 $Y_i(\lambda)=1-\Re F(g\lambda q_i)$。由[第三章的冻结临界线定理](ch03-riemann-zeros-fejer-and-landau.md)，黎曼 ζ 函数的所有非平凡零点均在临界线上。制备的谱权重、弦长到延迟的耦合和共同增益都是读数模型的输入。[冻结声明](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [带符号零点的短延迟公式](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

短延迟公式给出 $1-\Re F(x)=C|x|[\log(1/|x|)+B]+O(x^2\log^2(1/|x|))$，其中 $C=A_{\rm P}/2>0$，$B=1-\gamma_{\rm E}-\log(2\pi)$。取同一增益下已知弦长 $q_0>0$ 的参考读数 $Y_0$。对 $q_i>0$，置 $L=\log(1/\lambda)$，当 $\lambda\downarrow0$ 时
$$
\frac{Y_i}{Y_0}=\frac{q_i}{q_0}
\left[1+\frac{\log(q_0/q_i)}{L+B-\log(gq_0)}+O(\lambda L)\right].
$$
直接把尖点展开代入分子和分母即可得到此式，分母首项为 $Cg\lambda q_0L$。$q_i=0$ 时第 $i$ 个损失恒为零。有参考时，一个小延迟扫描的比值极限逐项恢复五个弦长。无参考时，任取非零转角，将四个四面体方向的 $Y_i^2$ 除以它们的和并取极限，得到 $3[1-(n\cdot t_i)^2]/8$，从而可恢复四个方向所容许的无向轴线集合。取上文三个坐标平方两两不同的第五个方向，沿用同一分母即可筛出唯一轴线。若整体增益未知，则把 $p$ 乘以 $k>0$、把 $g$ 除以 $k$ 会使全部扫描曲线逐点相同，只须 $k\|p\|\le1$。绝对转角的这种歧义在任何延迟上都存在。在[直弧与正交折路的原生算例](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-small-native-latitude-trace)中，$(+++)$ 与 $(-+-)$ 两个谱损失之比趋于 $\sqrt{117/37}$。

`ARGUED` 这五个读数有误差时，可给出整个单位球上的反演界。固定 $a=(0,1,\sqrt2)/\sqrt3$。令 $\mathcal A(D)_t=\langle I-tt^\mathsf T,D\rangle_{\!F}$，其中 $\langle\,,\,\rangle_{\!F}$ 是矩阵逐项内积。用欧氏范数衡量五个 $h_t$ 的误差。该算子的核由单位矩阵方向 $K=\operatorname{diag}(-1,2,-1)/\sqrt6$ 张成。行格拉姆矩阵的元素为 $1+(t_i\cdot t_j)^2$。四面体四行的对角元为 $2$，非对角元为 $10/9$。将这四个读数组合为归一化总和及三个正交的符号对比，只剩 $yz$ 对比与第五行耦合。在总和、$yz$ 对比、第五行上得到
$$
\begin{pmatrix}16/3&0&8/3\\0&8/9&4\sqrt2/9\\8/3&4\sqrt2/9&2\end{pmatrix}.
$$
另外两个特征值为 $8/9$。从此矩阵减去 $I/9$ 后，顺序主子式为 $47/9,329/81,19/243$，均为正。因此 $\mathcal A$ 在其核的正交补上至少保留输入范数的 $1/3$。

两个真实旋转给出的 $D=pp^\mathsf T-qq^\mathsf T$ 至多秩二。取单位向量 $v$ 满足 $Dv=0$，令 $P=I-vv^\mathsf T$。则 $|\langle D,K\rangle_{\!F}|=|\langle D,KP\rangle_{\!F}|\le\|D\|_F\sqrt{1-\|Kv\|^2}\le\sqrt{5/6}\|D\|_F$。这给出可直接用于观测值的界
$$
\|pp^\mathsf T-qq^\mathsf T\|_F\le3\sqrt6\,\|h(p)-h(q)\|_2 .
$$
设 $e=\min(\|p-q\|,\|p+q\|)$。写 $a_0=\|p\|,b_0=\|q\|,c=|p\cdot q|$，展开得 $2\|D\|_F^2-e^4=(a_0^2-b_0^2)^2+4c\,e^2\ge0$。若 $a_0,b_0\ge\rho>0$，则 $\|D\|_F^2=(a_0-b_0)^2(a_0+b_0)^2+2(a_0b_0-c)(a_0b_0+c)\ge\rho^2e^2$。所以远离恒等旋转时，无向向量误差有线性界。在恒等附近取 $q=0$、$p$ 沿固定射线趋于零，五个读数均按 $\|p\|^2$ 的比例变化，故整个球上平方根的误差指数已最优。这些误差以仪器报告的半角正弦平方为单位。

`ARGUED` 若仪器只保留有限高度 $|\gamma|\le T$ 的零点并将权重重新归一化，同一对路径会给出另一种短延迟比值。要求截取的谱扇区有正质量且 $\mu_2=\mathbb E_T\gamma^2>0$，记 $\mu_4=\mathbb E_T\gamma^4$，$x_i=g\lambda q_i$，$U_i=\mu_2x_i^2/2$。对 $Y_i^{(T)}=\mathbb E_T(1-\cos(x_i\gamma))$，余弦的二阶及四阶界给出
$$
U_i-\mu_4x_i^4/24\ \le\ Y_i^{(T)}\ \le\ U_i .
$$
当 $q_i,q_0>0$ 时，置 $b_j=x_j^2\mu_4/(12\mu_2)\le (Tx_j)^2/12$。若 $b_0<1$，就有
$$
1-b_i\le \frac{Y_i^{(T)}/Y_0^{(T)}}{(q_i/q_0)^2}\le \frac{1}{1-b_0}.
$$
例如两个通道都满足 $Tg\lambda q_j\le1/2$ 时，该比值在 $[47/48,48/47]$ 内。这项保证只用带宽和相同增益。沿 $\lambda T\to0$ 的扫描，比值 $Y_i^{(T)}/Y_0^{(T)}$ 趋于弦长比的平方。此时四个四面体方向的原始损失除以它们的和便可恢复上面的归一化方向读数。

先把 $T$ 增至无穷，在每个固定延迟上，有界余弦的条件平均收敛到全谱读数。再缩短延迟，所得比值趋于 $q_i/q_0$。若先在固定有限带宽下缩短延迟，再增大带宽，极限为 $(q_i/q_0)^2$。在原生直角算例中，这两个有序极限分别为 $\sqrt{117/37}$ 与 $117/37$。两条路线及其固定输运都相同，差异来自仪器缩短延迟时保留了多少零点谱。

`ARGUED` 当带宽与延迟满足 $\lambda T\to\tau\in(0,\infty)$，设 $b=gq_0\tau$、$r=q_i/q_0>0$。居中 Poisson 制备在这个过渡尺度给出
$$
\lim\frac{Y_i^{(T)}}{Y_0^{(T)}}=r\,\frac{J(rb)}{J(b)},\qquad
J(b)=\frac2\pi\int_0^b\frac{1-\cos u}{u^2}\,du.
$$
按重数配对后，每个正纵坐标 $\gamma$ 的权重正比于 $1/(a^2+\gamma^2)$，其中 $a>0$ 固定。取 $s=g\lambda q_j$，在未归一化的亏量中以 $1/\gamma^2$ 替代该权重因子，误差是 $O(s^2)$，因为 $1-\cos(s\gamma)\le s^2\gamma^2/2$ 且 $\sum_{\gamma>0}1/\gamma^2<\infty$。对剩余和使用零点计数公式的光滑密度 $\log(t/(2\pi))/(2\pi)$。在 $sT$ 趋向正的有限量时，分部积分中的计数余项 $O(\log(2+t))$ 对加权和的贡献为 $O(s^2\log(1/s))$：核可写为 $s^2 f(st)$，$f(u)=(1-\cos u)/u^2$ 在相应紧区间上一阶导数有界。将光滑积分换元 $u=st$，主项为 $s\log(1/s)J(sT)/4$，其余为 $O(s)$。相除时谱权重和制备的共同归一化常数抵消。由 $J(b)\sim b/\pi$ 和 $J(\infty)=1$ 可回到前述两端的比值。[带宽转移积分的推导](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-shrinking-arc-counts)

这个比值即使对给定路线也未必随带宽单调。取 $r=\sqrt{117/37}>1$，则 $J'(2\pi)=0$，而 $J'(2\pi r)>0$，所以比值在 $b=2\pi$ 的导数为正。另有 $b\downarrow0$ 与 $b\to\infty$ 两端的极限 $r^2>r$。在两个方向上都观察到正信号时，仅一个比值也能对应不同的有效带宽。

`CERT` 用 $J(b)=(2/\pi)[\operatorname{Si}(b)-(1-\cos b)/b]$ 作区间运算，在 $2\pi-0.1,2\pi,2\pi+0.1,4\pi$ 四处得到的比值分别位于 $(1.86553,1.86555)$、$(1.86718,1.86720)$、$(1.86847,1.86849)$、$(1.81924,1.81927)$。因此仅对读数比 $1.866$，就可在 $(2\pi-0.1,2\pi)$ 与 $(2\pi+0.1,4\pi)$ 各定位一个可行带宽参数。

`MODEL` 确定无向转轴后，还能用另一次有标定的旋转读出转动方向。设两条路线的输运为 $R_1,R_2$，在共同的输入标架中写 $Q=R_1^{-1}R_2$。在第二路出发前，对仪器的标号方向施加已知旋转 $U$，其有向轴是 $u$，角度为 $\theta$。两路的相对旋转现在是 $QU$。若把同一旋转施加在两路共同的末端，则相对旋转仍为 $Q$。这里需要额外的单路操作。

`ARGUED` 对两个候选 $Q,Q^{-1}$，分别比较旋转 $QU,Q^{-1}U$。四面体四个读数的和给出 $B=1-3\sum_i h_i/8$，即对应旋转主半角的余弦平方。两个候选的单位旋子可取 $(\cos(\delta/2),\pm\sin(\delta/2)n)$。乘入 $U$ 后取实部平方，得到
$$
B_+-B_-=-\sin\theta\,\sin\delta\,(n\cdot u).
$$
若 $0<\delta<\pi$ 且 $\sin\theta\ne0$，可在三根坐标轴中挑选与恢复的无向轴内积绝对值最大的那根，只做一次参考操作即有 $|B_+-B_-|\ge|\sin\theta\sin\delta|/\sqrt3$。取 $\theta=\pi/2$ 可使该差最大。若所有参考轴都须预先确定，绕三条线性无关的轴各做四分之一转足以覆盖所有非自逆旋转。若每次参考操作只保留标量分数 $B$，任意两条固定参考轴都无法区分绕其共同垂线的两种转动方向。对本书的直角折路，取 $\delta=2\arctan(1/5)$、$n=(-1,8,-4)/9$、$u=(0,1,0)$，令 $\theta=\pi/2$，两个分数分别为 $1369/4212$ 与 $2809/4212$，绝对差为 $40/117$。

`ARGUED` 若只用 §38.18 中的三条坐标轴和四条四面体方向，七种观测方向中哪些五元组足够？以单位向量 $t$ 表示一条观测方向。反转 $t$ 不改变读数，七条无向线已包含全部符号选择。以此前引入的 $h_t=\|p\|^2-(p\cdot t)^2$ 比较两次标架输运。共有 $\binom75=21$ 种选法，恰有 $12$ 种对所有旋转均可恢复 $p$ 到整体符号，正好是两条坐标轴配三条四面体方向。

可直接按坐标轴数分类。选一条坐标轴加四条体对角线时，绕另外两条坐标轴转同一角度仍然不可区分。选三条坐标轴加两条体对角线时，三个坐标读数使两个候选外积之差 $D$ 的对角元都为零。令 $(u,v,w)=(D_{12},D_{13},D_{23})$，每个体对角线再给出一条带符号的方程，系数为 $(s_xs_y,s_xs_z,s_ys_z)$。两个不同符号行有一个位置相同，两个位置相反，所以其公共零空间有一项为零，另两项可取相反或相等的非零数。取这样的 $D$，则 $\det D=2uvw=0$，且 $D$ 无迹而非零。用其正负特征值分解便得到两个不同输入，整体缩小可将它们放入单位球。

余下取法经坐标置换与坐标变号均可化为选择 $x,y$ 两根轴，并略去 $(+++)$。变号乘积可取正一，保持四面体方向集合。令 $T=\operatorname{tr}D$，则前两个读数给出对角元 $(T,T,-T)$。三条保留的体对角线把三个非对角元都固定为 $-T$。这样 $D$ 只能是
$$
T\begin{pmatrix}1&-1&-1\\-1&1&-1\\-1&-1&-1\end{pmatrix}.
$$
该常数矩阵的行列式为 $-4$。外积之差的秩至多为二，故 $T=0$，从而恢复唯一的无向输入。这个计数使用同一标架制备和记录方向，约束的是读数装置可选的七条线。

### Chair44 探测器误读时，有限壳区间还能检验什么？ {#ou-chair-shell-detector-windows}

`MODEL` 使用配准后的 Chair44 正角柱，测量起点 $v_n=(1,1,n)$ 的归一化正向弧 $A_n=\int_n^{n+1}2/(t^2+2)\,dt=\sqrt2\,\angle(v_n,v_{n+1})$。从 $n=0$ 开始，标签以 $(27,21,22,83,27,78,77,83)$ 为周期。沿任一走向读三个相邻格的标签，三个格都须位于 $n\ge0$ 的柱上。即使标签逆向读取，所测的弧也从 $n$ 到 $n+1$。`ARGUED` 沿两个走向取连续一、二、三个标签，有序记录数分别为 $6,14,16$。三个准确标签就能确定走向和起点余类。若 $1\le N\le8$，仅由这些标签即可确定 $[1,N]$ 中的起点。设待定起点在 $[1,N]$ 内，三个准确标签给出的绝对壳编号统一误差阈值为 $(A_{N-8}-A_N)/2$，适用于 $N\ge9$，测量误差须严格小于该阈值。这个阈值取所有可出现记录的最小间隔的一半，向前观测的标签窗口可超过最后一个候选起点。其渐近值为 $16/N^3$。若配准固定、标签准确并使用已知的逐壳计数器，$O(n^{-5/2}\log^2(2n))$ 的确定性弧长误差使标签 21 的冯·曼戈尔特加权尾和至多改变 $O(x^{-3/2}\log^2(2x))$，因而在减去 $1/(2x)$ 后保留任一方向最终成立的同阶单侧界。同号误差 $\pm n^{-p}$ 在 $2<p<5/2$ 时让标签 21 的尾和改变，变化量渐近于 $\pm x^{1-p}/(4(p-1))$。[校准、范围与锐界](https://github.com/the-omega-institute/trureturing-experiments/blob/b7cb0c2405d1635b38246836ef05e993e6334eb4/experiments/ch39-omega-research/replay/native-axis-order/chair-column-calibration.md)

`ARGUED` 取准确壳编号和弧长，以 $B_n$ 表示探测器是否接受。奇数壳的原生标签 21、78、83 的固定接受概率依次为 $a,b,c$，偶数壳的概率任意，各壳的读数相互独立。若 $1-a,b,c\le\delta<1/3$，奇数壳接受概率的四个特征系数全为正，分子分别是 $a+b+2c,a+b-2c,a-b,a-b$，分母均为四。到 $(a,b,c)=(2/3,0,1/3)$ 时导子四的系数消失。系数严格为正时，共同零点在各对数导数中的留数同号。每个倍频壳块内，中心化和的方差为 $O(2^{-3j}(j+1))$。由极大不等式与 Borel–Cantelli 引理，几乎必然地，所有充分大截点的尾波动都为 $O(x^{-3/2}\log^{1+\epsilon}(2x))$，其中 $0<\epsilon<1$ 固定。三个严格 OmegaMath 根经过 171 条声明、以零公理核验了系数余量与端点的整数恒等式。在 Lean 4.35.0 下，该模块导入 `OmegaInit.Data.Int.Basic` 和 `OmegaMath.Algebra.Quaternion.Polynomial`，根为 `Omega.ChairSensor.four_margin`, `Omega.ChairSensor.eight_margin`, `Omega.ChairSensor.one_third_witness`。[误读率假设、概率论证与重放](https://github.com/the-omega-institute/trureturing-experiments/blob/97cd1c0b0011df75de32a329509db64b84d50336/experiments/ch39-omega-research/replay/native-axis-order/chair-stochastic-labels.md) · [根声明](https://github.com/the-omega-institute/trureturing-experiments/blob/97cd1c0b0011df75de32a329509db64b84d50336/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairSensor.lean) · [重放入口](https://github.com/the-omega-institute/trureturing-experiments/blob/97cd1c0b0011df75de32a329509db64b84d50336/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairSensor.lean) · [严格库版本](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8) · [Sensor 导入闭包与源码重放](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993)

在同一条观测历史上置 $u_n=\Lambda(n)A_nB_n$。在采样尺度 $x$ 取两个连续有限区间质量的带符号差，

$$
F(x)=\sum_{x<n\le2x}u_n-2\sum_{2x<n\le4x}u_n.
$$

只在 $\mathcal G=\{m^2,2m^2:m\ge1,\ m\in\mathbb N\}$ 取样。尺度上最终成立的下界 $F(x)\ge-Cx^{-3/2}\log^2(2x)$ 和上界 $F(x)\le Cx^{-3/2}\log^2(2x)$ 各自几乎必然等价于诱导模八四个特征的本原特征所对应的 Dirichlet $L$ 函数（导子为 $1,4,8,8$）的全部非平凡零点都在 $\Re s=1/2$ 上。每个单侧界都要求存在有限的 $C>0$ 和一个阈值，对阈值以上的每个采样尺度成立；常数和阈值均可依赖观测历史。准确识别标签 21 的探测器给出确定性情形。计算每个读数只需这两个区间内的壳质量。到尺度 $X$ 为止，共有 $\lfloor\sqrt X\rfloor+\lfloor\sqrt{X/2}\rfloor$ 个不同的采样起点。对这里的素数加权弧，单壳质量界还允许只取其中一个平方族。将截点移动 $O(\sqrt x)$ 时，三个端点跨过的单壳质量均为 $O(x^{-2}\log(2x))$。

令 $T(x)=\sum_{n>x}u_n$。固定等差数列的素数定理与波动界给出 $xT(x)\to L=(a+b+2c)/2$。于是 $F(x)=T(x)-3T(2x)+2T(4x)$ 恰好消除未知项 $L/x$。置 $t_j=T(2^jx)$，有限恒等式

$$
\sum_{j=0}^{N-1}(2^{j+1}-1)F(2^jx)=t_0-(2^{N+1}-1)t_N+(2^{N+1}-2)t_{N+1}
$$

的极限为 $T(x)-L/x$。左侧系数全正，误差尺度的加权和为 $O(x^{-3/2}\log^2(2x))$。采样集在加倍下封闭，于是得到每个充分大平方数处的相应单侧尾界。单调性将介于两平方数之间的尾和夹在端点值之间，期间 $L/x$ 的变动为 $O(x^{-3/2})$，可应用已有的单侧 Dirichlet 逆推。顺向则以 [@thm-ou-ch03-imported-rh] 中冻结的 Dirichlet 零点定位为输入，结合 GRH 下固定模的素数定理与分部求和，得到控制带符号差所需的双侧尾界。两个严格根经过 175 条声明、以零公理核验了所有有限截断的整数反演及背景项相消。在 Lean 4.35.0 下，该模块导入 `OmegaInit.Data.Int.Basic` 和 `OmegaMath.Algebra.Quaternion.Polynomial`，根为 `Omega.ChairDyadic.finite_inversion`, `Omega.ChairDyadic.cancel_background`。[双区间论证与严格重放](https://github.com/the-omega-institute/trureturing-experiments/blob/c84fb82f8f997b347a848a2ab3a6ac0d2efcfb47/experiments/ch39-omega-research/replay/native-axis-order/chair-dyadic-contrast.md) · [根声明](https://github.com/the-omega-institute/trureturing-experiments/blob/c84fb82f8f997b347a848a2ab3a6ac0d2efcfb47/experiments/ch39-omega-research/replay/native-axis-order/OmegaChairDyadic.lean) · [重放入口](https://github.com/the-omega-institute/trureturing-experiments/blob/c84fb82f8f997b347a848a2ab3a6ac0d2efcfb47/experiments/ch39-omega-research/replay/native-axis-order/ReplayChairDyadic.lean) · [Dirichlet 单侧逆推](https://github.com/the-omega-institute/trureturing-experiments/blob/b1927cf4950bb3652204d45cecdfdd9ddb225e4e/experiments/ch39-omega-research/replay/native-axis-order/chair-column-characters.md) · [严格库版本](https://github.com/the-omega-institute/trureturing/tree/3c2b40898227cb21e1bb59aaa3060dec83c488d8) · [Dyadic 导入闭包与源码重放](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7377348993) · [研究协作](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362754846)

### 角度记录有缺失或误报时，需要测多少次？ {#ou-native-frame-angular-record-errors}

比较[一条直达弧和两条正交边](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias)。设实验能反复制备同一相对标架旋转。每次选择一个单位向量，测量它经两路输运后的夹角。探针可选[三个坐标轴向和四条体对角线](#periodic-ou-five-fixed-angular-probes)，各方向的测量次数事先确定。目标是从读数恢复任意相对旋转，允许整体取逆。设所有保留且正确的夹角都能精确读出。

七条线中，一个子集能够区分所有这样的旋转，当且仅当它含至少两条坐标轴和三条体对角线。上文的五方向构造给出充分性。以同一个非零角分别绕坐标轴 $i,j$ 旋转，在全部体对角线和第三坐标轴上的读数相同。对于两条指定的体对角线，可取坐标使它们方向为 $(1,1,1)$ 和 $(1,1,-1)$。比较绕正比于 $(1,-1,1)$ 和 $(1,-1,-1)$ 的单位向量所做的等角旋转。在三条坐标轴和这两条体对角线上，两个转轴的投影平方逐项相等，在其余两条对角线上逐项不同。通过带符号的坐标置换，任意一对指定对角线都有这样的例子。

将三种坐标轴的采集次数排序为 $c_1\le c_2\le c_3$，将四种体对角线的采集次数排序为 $b_1\le b_2\le b_3\le b_4$，允许次数为零。两个既不相同也不互逆的旋转，其读数列表至少有如下数量的位置不同，且下界可达。
$$
d_{\min}=\min(c_1+c_2,\ b_1+b_2).
$$
因为读数相同的方向集合必然漏掉至少两条坐标轴或至少两条对角线。上述例子可把不同读数安排在各类中采集次数最少的两条线上。它也包括探针不足时的 $d_{\min}=0$。

设至多 $e$ 条记录被标记为缺失，其余记录中至多 $r$ 条误报任意角度。对所有旋转都能恢复的充要条件是 $d_{\min}\ge L=2r+e+1$。在此条件下，删去缺失项后，两组候选列表仍有超过 $2r$ 个位置不同。若达不到门槛，在一对差异最少的列表中删去至多 $e$ 个有差异的位置，再把剩余差异分为各含至多 $r$ 项的两组，即可构造出同时符合两个候选的观测记录。

若 $L=2k$，最少共需 $7k$ 次采集。若 $L=2k+1$，最少共需 $7k+5$ 次。对含 $m$ 条线的每一类，记最少采集次数为 $a$。当 $a\le\lfloor L/2\rfloor$ 时，其余 $m-1$ 条各需至少 $L-a$ 次，总数下界 $a+(m-1)(L-a)$ 在此范围右端最小。若增大 $a$ 超出该范围，则每条线至少有 $\lceil L/2\rceil$ 次。故偶数情形每条线取 $k$ 次，奇数情形每类选一条线取 $k$ 次，其余各取 $k+1$ 次。一次已标明的缺失需要七次采集。一次位置未知的误报需要十二次。这里要求旋转可反复制备，误报按单条记录计数。若同一方向的全部读数共用一个标定偏差，误差模型随之改变。

若正确记录也带有测量误差，转轴和转角还可分辨到多细？仍取 $d_{\min}>2r+e$ 的采集次数。对测得的夹角 $\beta_v$ 报告 $h_v=\sin^2(\beta_v/2)$，每条正确记录在 $h_v$ 上的绝对误差至多为 $\varepsilon$。取与同一组记录相容的两个旋转，按[五方向构造](#periodic-ou-five-fixed-angular-probes)分别以 $x,y$ 表示。删去缺失记录和任一拟合判为误报的记录，共删至多 $e+2r$ 条，余下方向仍含两条坐标轴和三条体对角线。在这五个方向上，两种预测的亏损逐项相差至多 $2\varepsilon$。

置 $D=xx^\mathsf{T}-yy^\mathsf{T}$、$P_v=I-vv^\mathsf{T}$，在一组保留下来的五个方向上定义 $\mathcal A(D)_v=\operatorname{tr}(P_v D)$。五个投影矩阵的格拉姆矩阵元素为 $1+(v\cdot w)^2$。坐标轴组与对角线组中，垂直于各自组均值的方向对应特征值 $1$ 和 $8/9$，后者为二重。在两组归一化的均值方向上，矩阵块为
$$
\begin{pmatrix}3&4\sqrt6/3\\4\sqrt6/3&38/9\end{pmatrix}.
$$
其行列式为 $2$，较小的特征值为 $\ell=(65-\sqrt{3577})/18$。带符号的坐标置换保持这些特征值，每一组能够反演的五个原生方向都有同样的谱。

在上文的代表方向组中，核矩阵的特征值是 $2,1,-2$。将它归一化至弗罗贝尼乌斯范数为一，记为 $K$，则对所有单位向量 $w$ 有 $\|Kw\|\ge1/3$。由于 $D$ 的秩至多为二，可从其核中取单位向量 $w$。置 $P=I-ww^\mathsf{T}$，由 $DP=D$ 得 $|\langle D,K\rangle_F|\le\|D\|_F\|KP\|_F\le\sqrt{8/9}\|D\|_F$。因此 $D$ 垂直于 $K$ 的分量范数至少为 $\|D\|_F/3$。结合格拉姆矩阵与五个正确读数的界，得
$$
\|xx^\mathsf{T}-yy^\mathsf{T}\|_F\le\frac3{\sqrt\ell}\|\mathcal A(D)\|_2
\le6\sqrt{5/\ell}\,\varepsilon.
$$
由矩阵界求半角向量误差时，选择 $y$ 的符号使 $x\cdot y\ge0$。记 $r=\|x\|$、$s=\|y\|$、$b=x+y$、$d=\|x-y\|$。展开 $2D=b(x-y)^\mathsf T+(x-y)b^\mathsf T$ 得 $2\|D\|_F^2=\|b\|^2d^2+[b\cdot(x-y)]^2$。由 $\|b\|\ge d$，得到 $d\le2^{1/4}\sqrt{\|D\|_F}$。若 $r,s\ge m>0$，则 $\|b\|^2\ge2m^2$，故 $d\le\|D\|_F/m$。当 $r,s$ 都非零时，设 $\gamma\in[0,\pi/2]$ 为两条无向转轴的夹角，则 $\|D\|_F^2=(r^2-s^2)^2+2r^2s^2\sin^2\gamma$，从而 $\sin\gamma\le\|D\|_F/(\sqrt2\,rs)$。单位旋转没有唯一的转轴。

对于主旋角 $\theta=2\arcsin r$ 和 $\phi=2\arcsin s$，由最大特征值的扰动界得 $|r^2-s^2|\le\|D\|_{\rm op}$。又因 $\theta,\phi\in[0,\pi]$，有 $|r^2-s^2|=\sin((\theta+\phi)/2)\sin(|\theta-\phi|/2)\ge\sin^2(|\theta-\phi|/2)$。因此 $|\theta-\phi|\le2\arcsin\sqrt{\min(1,\|D\|_{\rm op})}$。固定单位转轴 $n$，取 $x=n$、$y=\sqrt{1-\xi}\,n$，其中 $0<\xi<1$。各方向的亏损相差至多 $\xi$，主旋角却恰好相差 $2\arcsin\sqrt\xi$。在单位旋转处，取 $x=0$、$y=\sqrt{\xi}\,n$ 同样达到平方根量级。确定性误差界允许每次重复都出现同样的误差。若 $m\le r,s\le M<1$ 且 $m>0$，对 $2\arcsin\sqrt z$ 求导即可得到内部区间的线性角差界 $|\theta-\phi|\le\|D\|_{\rm op}/[m\sqrt{1-M^2}]$。

### 谱时钟怎样记录直角拼接？ {#periodic-ou-spectral-clock-corners}

`MODEL` 同一谱读数也能直接检验一次直走与两段正交行进的加性。取单位球面上长度为 $a,b$ 的两条短弧在公共顶点正交，直弧长为 $c$，各边均取锐角范围。球面勾股式给出 $\cos c=\cos a\cos b$，所以几何时钟 $-K\log\cos c$ 精确等于两段时钟之和。现令一次观测把某一段的端点弦长 $2\sin(a/2)$ 乘以固定增益 $g>0$ 作为零点谱延迟，两段观测分别取损失再求和。设 $u=4\sin^2(a/2)$、$v=4\sin^2(b/2)$。直弧的弦长平方精确等于 $u+v-uv/2$。

在固定有限带宽 $T$ 内令 $f(x)=\mathbb E_T[1-\cos(g\gamma\sqrt x)]$，并保留正的二阶矩 $\mu_2$。当 $gT\sqrt{u+v}\le\pi/2$，$f$ 在 $[0,u+v]$ 上凹且 $f'(x)\ge\mu_2g^2/\pi$。这可由 $f'(x)=(g^2/2)\mathbb E_T[\gamma^2\operatorname{sinc}(g\gamma\sqrt x)]$ 得出，$\operatorname{sinc}$ 在所用的非负区间上从一递减且至少为 $2/\pi$。由 $f(0)=0$ 和凹性，$f(u)+f(v)\ge f(u+v)$，再使用导数下界即得
$$
f(u)+f(v)-f(u+v-uv/2)\ \ge\ \mu_2g^2uv/(2\pi).
$$
更精确地，左侧为 $(\mu_2g^2/4+\mu_4g^4/12)uv+O_{T,g}(uv(u+v))$。将 $f(x)=\mu_2g^2x/2-\mu_4g^4x^2/24+O(x^3)$ 代入可得首项。固定带宽使 $f$ 在零处解析，差式在任一变量为零时恒为零，故三次及以上的余项含因子 $uv$。对于非零短弧，谱损失之和已能分辨两种读法。

令 $a=b$ 同时趋于零。在固定有限带宽下，直弧的谱损失与两个等长弧损失之和的比值趋于一。在全体配对零点的居中 Poisson 制备下，损失的首项正比于弦长乘以其倒数的对数，同一比值趋于 $1/\sqrt2$。两种极限使用同样的端点与对数用时，也都以冻结的经典 RH 为谱输入。观测带宽及每条弧单独计损失的选取，决定此处检验的加性。

`ARGUED` 有限带宽的原始损失可以标定成一个精确相加的时钟。假定带内谱权重和增益 $g$ 已由仪器确定，取 $0<X<2$ 且 $gT\sqrt X\le\pi/2$。允许的弦长平方为 $0\le x\le X$。由上面的 sinc 导数式，$\mu_2g^2/\pi\le f'(x)\le\mu_2g^2/2$，从而一次损失 $z=f(x)$ 便唯一决定 $x$。记 $x\oplus y=x+y-xy/2$。若要求连续刻度 $H$ 在所有容许的正交拼接上满足 $H(f(x\oplus y))=H(f(x))+H(f(y))$，则它在整个读数区间必为
$$
H(z)=-K\log\!\left(1-\frac{f^{-1}(z)}2\right).
$$
事实上 $1-(x\oplus y)/2=(1-x/2)(1-y/2)$。改用 $t=-\log(1-x/2)$，上式的加性要求成为有限区间上的连续加法方程。在区间端点与零之间作整数等分，再用有理数的稠密性，解只能是 $Kt$。给任一非零参考弧指定一个正时间，就确定 $K>0$。

导数还给出标定过程的误差界。在 $z=f(x)$ 处，$H'(z)=K/[(2-x)f'(x)]$，故其值介于 $K/(\mu_2g^2)$ 与 $L_H=\pi K/[\mu_2g^2(2-X)]$ 之间。若直弧与两个弯折弧段的三次原始读数各有绝对误差至多 $\epsilon$，先将每个读数截到 $[0,f(X)]$，再变换刻度，则三次计时的加性偏差至多 $3L_H\epsilon$，前提是 $x,y,x\oplus y$ 都在标定区间内。由此在同一测量模型中，原始损失的正差、精确相加的校准时钟以及噪声容许的差值可分别复算。

`ARGUED` 校准后的时间差还能测量拼接处偏离直角多少。设两段角长 $a,b>0$ 已独立测定，各边均在上述锐角标定区间。令 $\theta$ 为拼接顶点处指向起点与终点的两个切向量的内角。球面余弦律给出 $\cos c=\cos a\cos b+\sin a\sin b\cos\theta$。故三次校准计时的差 $\Delta=T(a)+T(b)-T(c)$ 满足
$$
\Delta=K\log(1+\tan a\tan b\cos\theta),\qquad
\cos\theta=\frac{e^{\Delta/K}-1}{\tan a\tan b}.
$$
在无噪声模型中，计时可加与这个内角为直角等价。若三个原始谱损失各有绝对误差至多 $\epsilon$，且测得的校准时间差为零，前述界给出 $|\Delta|\le E=3L_H\epsilon$。于是 $\cos\theta$ 落在 $[(e^{-E/K}-1)/P,(e^{E/K}-1)/P]\cap[-1,1]$，其中 $P=\tan a\tan b$。

保持增益、带宽和刻度固定，让相等的两段长度 $a=b=h$ 趋于零。此时 $\epsilon=o(h^2)$ 足以从相容的计时读数确定 $\theta\to\pi/2$。该误差阶也有一个不可辨的边界。比较同样两个已知边长、内角余弦分别为零和固定小正数 $d$ 的两种制备。两个分段的理想读数完全一致，由余弦律，直弧的弦长平方相差 $2d\sin^2h$。因此直弧的原始损失之差至多为 $\mu_2g^2d\sin^2h$。若沿某一子列 $\epsilon\ge ch^2$，其中 $c>0$，取 $0<d<\min(1,2c/(\mu_2g^2))$ 即可使两种直弧损失的误差区间相交。给这一个通道取两中心的中点便能使全部三个带误差读数完全相同。该辨识界使用每次读数允许独立取值的绝对误差模型。

`ARGUED` 若读出全体配对零点，在相等短弧上还能从未经绝对增益标定的谱读数比估计内角。令 $a=b=h$，$d=\cos\theta\in[-1,1]$。余弦律给出直弧的弦长 $q_c=\sin h\sqrt{2(1-d)}$，单段的弦长为 $q_a=2\sin(h/2)$。两通道使用同一固定正增益 $g$，置 $s=g\sin h$、$L=\log(1/s)$。由居中 Poisson 全谱的短延迟式，$0\le v\le2$ 时有一致估计 $[1-\Re F(sv)]/(CsL)=v+O(1/L)$。这包括 $v=0$，因为 $v\log v$ 连续延拓到零且在该区间有界。两通道的 $v$ 分别是 $\sqrt{2(1-d)}$ 和 $1/\cos(h/2)$，故它们的损失比满足
$$
Y_c/Y_a=\sqrt{2(1-d)}+O(1/L+h^2)
$$
且误差对所有内角一致。若两通道的原始绝对误差至多为 $\epsilon=o(h\log(1/h))$，测得的分母最终为正。将测量比值截到 $[0,2]$ 得到 $r$，则估计 $1-r^2/2$ 与真实内角余弦的差为 $O(1/L+h^2+\epsilon/(hL))$。这项估计使用相同但数值可未知的增益。

对所有内角的一致判别要求上述误差阶。固定谱制备与增益，比较直角及固定的小正余弦 $d$。分段读数相同，直弧损失之差除以 $h\log(1/h)$ 后，其极限为 $Cg[\sqrt{2(1-d)}-\sqrt2]$。若沿某个子列 $\epsilon\ge c h\log(1/h)$ 且 $c>0$，可将 $d>0$ 取得足够小，使该常数的绝对值小于 $2c$。沿此子列，两种内角就能给出相同的带误差读数。故允许两通道各自带有有界误差时，全谱的直角分辨尺度为 $h\log(1/h)$，固定有限带宽下为 $h^2$。

`ARGUED` 全谱在原点有尖点，仍可在第一处素数幂以前标定出精确相加的时钟。取居中的 Poisson 宽度 $\eta>0$，归一化常数为 $Z$，记 $D(s)=1-F_\eta(s)$、$C=\eta/(2Z)$。在 $0<s<\log2$ 上没有素数幂原子。将[正延迟上的显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)限制到这个开区间，得到经典微分方程
$$
D''(s)=-\eta^2F_\eta(s)+\frac{\eta}{Z}\left[2\cosh(s/2)-\frac{e^{-s/2}}{1-e^{-2s}}\right]=-\frac{C}{s}+O(1).
$$
末步用了 $|F_\eta|\le1$ 和背景项 $e^{s/2}/(2\sinh s)=1/(2s)+O(1)$。因此 $D'(s)-C\log(1/s)$ 在右端趋近零点时有有限极限，其与该极限的差为 $O(s)$。积分并利用 $D(0)=0$，与前面的零点计数尖点系数比较，得到 $D'(s)=C[\log(1/s)+B-1]+O(s)$。由此存在 $0<s_*<\log2$，使 $D$ 在 $[0,s_*]$ 严格递增。该结论只用正延迟上的方程，导数在零点有对数发散。

固定已知增益 $g>0$，在 $x<2$ 且 $g\sqrt x\le s_*$ 的范围内，由全谱损失 $z=D(g\sqrt x)$ 读出弦长平方。让正交拼接时间精确相加的连续刻度仍由一个正的时间单位 $K$ 确定，具体为
$$
H(z)=-K\log\!\left(1-\frac{(D^{-1}(z))^2}{2g^2}\right),\qquad
H(z)\sim\frac{Kz^2}{2g^2 C^2\log^2(1/z)}\quad(z\downarrow0).
$$
事实上 $z\sim Cs\log(1/s)$ 给出 $\log(1/z)/\log(1/s)\to1$，进而 $D^{-1}(z)\sim z/[C\log(1/z)]$。在正的损失处求导，还得到 $H'(z)\sim Kz/[g^2C^2\log^2(1/z)]$。因此同一校准时间对极小原始损失的局部斜率趋于零，其速率由该谱制备确定。

`CERT` 取 $\eta=1/2$，还可给出一个无需选择隐含阈值的标定区间。此时 $2Z=2+\gamma_{\rm E}-\log(4\pi)$。对 $0<s\le1/8<\log2$，由 $\sinh s\ge s$ 和指数函数的平均值定理，
$$
\frac{e^{s/2}}{2\sinh s}-\frac{1}{2s}
\le \frac{e^{s/2}-1}{2s}\le \frac{e^{1/16}}4 .
$$
代入正延迟微分方程，用 $|F|\le1$ 得 $D''(s)+C/s\ge M=(2-e^{1/16}/4)/(2Z)-1/4$。从零处的已知导数常数积分，
$$
D'(s)\ge C[\log(1/s)-\gamma_{\rm E}-\log(2\pi)]+Ms .
$$
这里 $M<8C$，故右侧在整个区间递减。用 $200$ 位区间运算在 $s=1/8$ 代入，得下界 $m$ 满足 $1.02758<m<1.02759$。在 $g=K=1$ 的单位下，这一标定区间的右端时间为 $\log(128/127)$。由 $H'(D(s))=s/[(1-s^2/2)D'(s)]$ 可得 $0\le H'<16/(127\times1.02758)<0.12261$，零点处取单侧导数。因此在实际读数范围 $[0,D(1/8)]$ 内，原始损失上 $0.001$ 的绝对误差引入的校准时间误差至多为 $0.00012261$，包括先把越界读数截到标定区间的情形。

`CERT` 宽度 $\eta=1/2$ 时，从零出发能由一次全谱损失唯一反推延迟，这个区间究竟有多长？令 $x=e^s$，记 $\gamma_{\rm E}$ 为欧拉常数。在 $0<s<\log 2$ 上有 $ZF(s)=E(x)/(4\sqrt x)$，其中
$$
E(x)=(x-1)\log(x-1)-(x+1)\log(x+1)-2(x-1)\log x+2x(1+\gamma_{\rm E})+2-2\log(2\pi).
$$
可以直接验算。令 $G=E(e^s)/(4e^{s/2})$，则 $G''-G/4=-\cosh(s/2)+e^{s/2}/(4\sinh s)$，且 $G(0+)=Z$、$G'(s)=(\log s+\gamma_{\rm E}+\log(2\pi))/4+o(1)$。同一方程的两解之差是 $e^{s/2}$ 与 $e^{-s/2}$ 的线性组合，它在零处的值与斜率均为零，故处处为零。

为数清所有转折，将 $y=D'$ 的方程写成 $y''-\eta^2y=(\eta/Z)B'(s)$，其中 $B=2\cosh(s/2)-e^{s/2}/(2\sinh s)$。在相邻素数幂的对数之间 $B'>0$，因为 $\coth s>1/2$。取 $h=e^{-\eta s}y$，则 $(e^{2\eta s}h')'>0$，由罗尔定理知 $y$ 在每个这样的区间至多有两个不同的零点；同一论证适用于第一个素数幂之前。用上式在十进制有理端点作 $200$ 位区间运算，$D'$ 在 $(0.15256548578,0.15256548581)$ 的两端依次为正、负，在 $(0.46403133169,0.46403133172)$ 的两端依次为负、正。因此这两个区间分别包含唯一的极大点 $s_1$ 和极小点 $s_2$，整段再无其他转折。代回公式得到 $1.20888<D(s_1)<1.20889$ 和 $0.85845<D(s_2)<0.85846$。

从零开始的最大严格递增区间是 $[0,s_1]$。放宽到整个 $[0,\log 2]$，同一次读数 $D=1$ 恰好对应三个延迟，分别位于 $(0.06377,0.06378)$、$(0.31518,0.31519)$ 与 $(0.58885,0.58886)$。这三组区间的端点可直接代入 $E$ 检查异号。在给定增益 $g$ 且三者都落入弧长量程时，这也给出三种不同的弧长。一次原始损失读数能提供的计时信息因所选观测区间而异。

`ARGUED` 单次全谱损失读数可以对应三个延迟，那么直达与两段正交的原始读数会不会恰好相等？仍取半宽 $\eta=1/2$ 的全谱，两条锐球面弧使用同一增益 $g$，对应的弦延迟为 $u\ge v>0$。记直达弦延迟为 $w$，令 $L=\log2$。只要 $w\le L$，逐段记录的损失就满足一致下界
$$
D(u)+D(v)-D(w)>0.49\,v.
$$
事实上 $w^2=u^2+v^2-u^2v^2/(2g^2)$，锐弧条件给出 $u\le w\le\sqrt{u^2+v^2}$，从而 $w-u\le(\sqrt2-1)v$。

若 $u\le1/8$，三个延迟均小于 $0.18$。在这个范围内，由 $|F|\le1$ 和 $B(s)\le B(0.18)<-Z/2$ 得 $D''=-F/4+B/(2Z)<0$。利用凹性及 $D(0)=0$ 得 $D(u)+D(v)\ge(u+v)D(w)/w$、$D(w)/w\ge D(0.18)/0.18$，代入端点值可知差额大于 $3.89v$。若 $v\le1/8\le u$，则 $y=D'$ 在 $[1/8,L)$ 上小于 $5$。两个端点的斜率均小于 $5$（$L$ 处取左导数），而内部的正极大值将与 $y''-y/4=B'/(2Z)>0$ 矛盾。因此差额至少为 $[8D(1/8)-5(\sqrt2-1)]v>7.48v$。最后若 $v\ge1/8$，由两个转折及端点的界知整个 $[1/8,L]$ 上 $0.85845<D(t)<1.37523$。差额大于 $2(0.85845)-1.37523>0.49L\ge0.49v$。

在同一几何中，对数时间精确可加。这里的下界适用于逐段记录并将两个原始损失相加的探测方式。若三次损失读数各有至多 $\epsilon$ 的绝对误差，则 $3\epsilon\le0.49v$ 时实测差额仍为正。一段延迟为零时恰好取等号。

`ARGUED` 一族原生门可以将三种观测放在同一个不断缩小的直角三角形上。使用[旋子球上的双侧半转门字](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)，从 $q_t=(1+ti+tj+t^2k)/(1+t^2)$ 出发，取 $0<t<1$。单段弧长 $\ell=2\arctan t$，直达弧长 $d=\arccos(\cos^2\ell)$。两条路径的端点与对数时间相同。在原节指定的定向与霍普夫参考联络下，回路积分为 $J=-\ell\cos\ell+d/\sqrt{1+\cos^2\ell}=(2/3)\ell^3+O(\ell^5)$。对固定公共增益 $g>0$，设单段弦延迟 $u=2g\sin(\ell/2)$、直达弦延迟 $w=\sqrt2g\sin\ell$，逐段记录的谱损失差额为 $\Delta=2D(u)-D(w)$。由全谱尖点展开，$\Delta\sim Cg(2-\sqrt2)\ell\log(1/\ell)$。消去弧长即得
$$
\lim_{t\downarrow0}\frac{\Delta}{|J|^{1/3}\log(1/|J|)}
=\frac{Cg(2-\sqrt2)}{3}\left(\frac32\right)^{1/3}.
$$
这是在指定制备与定向下比较联络积分和谱损失的结果。因 $\log(1/|J|)\sim3\log(1/\ell)$，极限系数中出现了 $1/3$。

`CERT` 取 $t=g=1/2$，两个延迟为 $u=1/\sqrt5$、$w=\sqrt8/5$，均小于 $\log2$。用 $200$ 位区间运算代入半宽度的初等解，得到 $0.77091<\Delta<0.77092$、$-0.26170<D'(u)<-0.26169$、$1.89257<D'(w)<1.89258$。此时 $0.47478<J<0.47479$，共同的对数时间为 $K\log(25/9)$。固定增益并在该点附近增大 $t$，弧长 $\ell$ 在锐弧范围内递增，两个延迟也都递增。于是单段损失读数分别下降，直达损失读数却上升。同一个指定运动在该探测模型下呈现这两种相反的斜率。

`ARGUED` 有限延迟处的素数贡献也能用一个有限算术和读出。仍取 $\eta=1/2$、$x=e^s>1$。将上面的初等表达式 $G_0(s)=E(e^s)/(4e^{s/2})$ 延拓到所有 $s>0$，它在整个正半轴上满足方程的光滑部分。[正延迟显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) 给出 $ZF$ 在 $s=\log n$ 处的斜率跳跃 $\Lambda(n)/(2\sqrt n)$。每次跳跃对应的响应在该位置之前为零，之后满足齐次方程。因此
$$
ZF(s)-G_0(s)=\sum_{2\le n\le x}\frac{\Lambda(n)}{\sqrt n}\sinh\!\left(\frac{s-\log n}{2}\right)
=\frac{1}{2\sqrt x}\sum_{2\le n\le x}\Lambda(n)(x/n-1).
$$
在每个素数幂处，新加入的求和项从零起步。紧延迟区间上求和项只有有限个。扣除这些项便消去所有斜率跳跃。记 $c_0=1-\gamma_{\rm E}-\log(2\pi)$，在零处 $ZF(s)$ 与 $G_0(s)$ 都有展开 $Z+(s/4)\log s-c_0s/4+o(s)$。所以余下的齐次解在零处为 $o(s)$，其两个系数均为零。逐段反演也有上界。若同一对数素数幂间隙有四个延迟给出相同水平，则罗尔定理迫使 $D'$ 至少有三个不同零点，与上面的两零点上界矛盾。

令 $\psi(x)=\sum_{n\le x}\Lambda(n)$，在跳跃处取右侧值。经缩放的差 $R(x)=2[ZF(\log x)-G_0(\log x)]/\sqrt x$ 等于 $\int_1^x\psi(t)t^{-2}\,dt$，因为每一项都从 $n$ 开始积分。故 $R$ 连续且单调不减，对每个 $x>1$ 都有 $x^2R'_+(x)=\psi(x)$，包括素数幂处。素数阶梯经什么平均而变得平滑，以及哪一种单侧导数能恢复其跳跃，在这里都有精确表达式。

`MODEL` 素数幂计数器可以直接使用几何时钟。长度为 $a$ 的锐角短弧用 $t=-\log\cos a$ 计时。计数坐标从实数 $A\ge5000$ 前进到 $B=Ae^t$，读数为 $P_A(t)=\sum_{A<n\le B}\Lambda(n)/n$。两段弧正交相接时，几何时间精确相加。若第二段沿用第一段的终止坐标，则两次读数满足 $P_A(t)+P_{Ae^t}(u)=P_A(t+u)$。半开区间使落在接缝处的素数幂恰好计入一次。是否在接缝处传递计数坐标取决于仪器的设计。

`ARGUED` 窗口多宽时，单位时间的平均读数趋于一？记 $E(x)=\psi(x)-x$。对实数 $x\ge5000$，冻结的切比雪夫估计给出 $|E(x)|\le(7/8)\sqrt{x}\log^2 x$，其中的 RH 前提由冻结的经典定理提供。分部求和给出 $P_A(t)-t=E(B)/B-E(A)/A+\int_A^B E(x)x^{-2}\,dx$。对误差的上界积分可得
$$
|P_A(t)-t|\le\frac78\left(\frac{3\log^2 A+8\log A+16}{\sqrt A}
-\frac{\log^2 B+8\log B+16}{\sqrt B}\right).
$$
这里 $x^{-3/2}\log^2x$ 的一个原函数是 $-2(\log^2x+4\log x+8)/\sqrt x$。因此当 $A\to\infty$ 时，绝对误差对所有 $t\ge0$ 一致趋于零。对于随 $A$ 变化的正窗口，$t\sqrt A/\log^2 A\to\infty$ 是平均读数 $P_A(t)/t$ 趋于一的充分条件。[冻结的切比雪夫估计](https://github.com/the-omega-institute/trureturing/blob/c6e33789b62838156275034ddf2ce5a2fd8edc47/D5/S3/Weil/Mertens/Cryptids/Schoenfeld.lean#L45) · [冻结的经典 RH](https://github.com/the-omega-institute/trureturing/blob/c6e33789b62838156275034ddf2ce5a2fd8edc47/D5/S3/Zeros/GRH.lean#L18)

在二的幂处拼接可以检验更窄的窗口。取 $q=2^k$、$k\ge13$、$A=q-1/2$ 及 $t=\log(q/A)$。两条长为 $\arccos(e^{-t})$ 的等长弧可在接缝处正交。首个窗口只包含 $q$，又因 $q<q^2/A<q+1$，沿用坐标的第二个窗口不含整数。直达弧的读数是 $(\log2)/q$。若每段都重置到 $A$，同一次跳跃便被记录两次。再固定总时间尺度 $S>0$，进行 $N=\lfloor S/t\rfloor$ 次等长曝光。当 $k\to\infty$ 时，$Nt\to S$ 且 $qt\to1/2$。沿用坐标的读数 $P_A(Nt)$ 趋于 $S$，逐次重置的总读数 $N(\log2)/q$ 趋于 $2(\log2)S$。即使把时间切得任意细，接缝处保留的记录仍能改变总读数。

`MODEL` 单次曝光的平均读数能否检出坐标重置？在同一素数幂 $q=2^k$ 附近，取 $t=(\log2)/(2q)$、$0<d_q<t$。两种重置坐标是 $A_\pm=q\exp(-t\pm d_q)$。它们都在 $(q-1,q)$ 内，因为 $q e^{-2t}>q-\log2>q-1$。正号窗口越过 $q$，又因 $q e^{d_q}<q+1$ 而没有触及下一个整数。负号窗口在 $q$ 之前结束。两次不同制备所得的读数分别为 $2t$ 和零，即使 $d_q$ 趋于零的速度任意快，结论仍成立。

设首次以相等概率选择正负号。此后每次均以概率 $\rho_N$ 独立重抽一个等概率符号，否则保留上一符号，各次是否重抽的决定也彼此独立。取 $N=\lfloor S/t\rfloor$、$S>0$ 固定，记总读数为 $Y_N$。每次的边际平均都是 $t$。相隔 $h$ 次曝光的两个符号仅在中间从未重抽时保留相关性，故 $\mathbb EY_N=Nt$ 且
$$
\operatorname{Var}(Y_N)=t^2\left[N+2\sum_{h=1}^{N-1}(N-h)(1-\rho_N)^h\right].
$$

若 $N\rho_N\to\lambda<\infty$，将和式除以 $N^2$ 后取黎曼和极限，得到 $\operatorname{Var}(Y_N)/S^2\to2\int_0^1(1-x)e^{-\lambda x}\,dx$。$\lambda>0$ 时此值为 $2(\lambda-1+e^{-\lambda})/\lambda^2$，$\lambda=0$ 时为一。若 $N\rho_N\to\infty$，几何级数给出 $\operatorname{Var}(Y_N)\le t^2N(1+2/\rho_N)\to0$。反之，若 $N\rho_N$ 有有界子列，其中有收敛子列，以上积分严格为正。因此 $Y_N$ 依均方趋于 $S$ 的充要条件是 $N\rho_N\to\infty$。若只在出发时选一次坐标、随后连续向前计数，上文一致误差界在两个初值上都给出极限 $S$。这里比较的是等时曝光的重复读数，所需物理假设是重置坐标与重抽符号的方式。

`ARGUED` 同一制备还可以用极端读数测量记忆。取 $N\ge1$，统计 $Y_N=0$ 或 $Y_N=2Nt$ 的记录。重抽等概率符号时，它以概率 $1/2$ 改变。等价地，从一个等概率符号出发，在每个接缝处独立地以概率 $\rho_N/2$ 翻转，可得相同的转移概率。因此实际翻转次数 $K$ 服从参数为 $N-1,\rho_N/2$ 的二项分布，与起始符号独立。两端读数的总概率恰为 $(1-\rho_N/2)^{N-1}$，各占一半。若 $N\rho_N\to\lambda<\infty$，总概率趋于 $e^{-\lambda/2}$。

要计算中间的读数，可固定 $K=m\ge1$。翻转位置等概率地取遍 $N-1$ 个接缝的所有 $m$ 元子集。固定 $m$ 并让 $N$ 增大，各段连续同号的长度除以 $N$ 后，分布趋于 $m$ 个均匀抽样点排序后切出的间隔，前 $m$ 个间隔在单位单纯形上的联合密度为 $m!$。令 $i=\lceil(m+1)/2\rceil$、$j=\lfloor(m+1)/2\rfloor$。从正号出发时，比例 $Y_N/(2Nt)$ 是 $i$ 个正号段所占的总长度。在比例 $x$ 固定时对上述常密度积分，得到正比于 $x^{i-1}(1-x)^{j-1}$ 的贝塔密度。从负号出发时交换 $i,j$。将两种分布等概率混合，再按均值 $\lambda/2$ 的极限泊松翻转次数混合，便得到完整的极限分布，其中 $m=0$ 对应两端读数。恰好翻转一次或两次时，平均掉起始符号后，极限比例都服从均匀分布。即使每次曝光的平均读数都已校准，重复实验的直方图仍可测量记忆。

`MODEL` 配对零点的相位探针怎样读出素数幂计数器的涨落？沿用同一组二进窗口与 $N=\lfloor S/t\rfloor$，每次曝光都独立重抽正负号。将计数器与报告几何时间 $Nt$ 的参考钟比较，时间差为 $\delta=t\sum_{j=1}^N X_j$，其中 $X_j$ 是独立等概率符号。两路共用同一个带符号的零点纵坐标 $\gamma$，其抽取与符号独立，在固定增益 $\omega\ne0$ 下读出相对相位 $e^{i\omega\gamma\delta}$。对半宽为 $1/2$ 的中心泊松制备，记 $D(s)=1-\mathbb E_\gamma\cos(s\gamma)$，以 $C>0$ 表示短延迟尖点的系数。平均实部损失 $L_N=\mathbb E D(\omega\delta)$ 满足
$$
L_N=1-\mathbb E_\gamma\cos(\omega t\gamma)^N,\qquad
L_N\sim\frac{C|\omega|S}{\sqrt{2\pi N}}\log N .
$$

`ARGUED` 给定纵坐标后，独立性直接给出上式的精确表达。为求渐近式，令 $Z_N=\sum_j X_j/\sqrt N$、$h=|\omega|t\sqrt N$，则 $h\sim|\omega|S/\sqrt N$。由中心极限定理和 $\mathbb E Z_N^2=1$ 得 $\mathbb E|Z_N|\to\sqrt{2/\pi}$。取 $0\log0=0$，由于 $x|\log x|$ 在 $[0,1]$ 有界且在 $x>1$ 时不超过 $x^2$，$\mathbb E[|Z_N|\,|\log|Z_N||]$ 也一致有界。固定任意小的 $b>0$，事件 $h|Z_N|>b$ 的概率至多为 $h^2/b^2$。损失本身至多为二，因此该事件对平均损失的贡献为 $O(h^2)$，对 $\mathbb E|Z_N|$ 的贡献至多为 $h/b$。在其余区间使用 $D(s)\sim C|s|\log(1/|s|)$，可通过缩小 $b$ 达到任意给定的相对精度。由此得 $L_N\sim Ch\log(1/h)\sqrt{2/\pi}$。

若带宽固定且有限、二阶矩 $\mu_2>0$，二次展开给出 $L_N\sim\mu_2\omega^2 S^2/(2N)$。事实上 $\mathbb E Z_N^4=3-2/N$，在固定截断下四阶余项为 $O(h^4)$。若始终保留一个符号，全谱损失则趋于 $D(\omega S)$，对于每个 $|\omega|S>0$ 都严格为正。事实上，在固定非零延迟处，Landau 相位和除以正零点总数趋于零，因此所有正质量相位不能同时重合。[使用全体带符号纵坐标的相位检验](ch03-s04-poisson-preparations-and-clock-readouts.md)这三种读数使用相同的几何时间，检验探测器保留哪些记录。

`ARGUED` 在这个重置实验中，要测得全谱损失的一半，零点带宽需要多大？按重数保留 $0<\gamma\le T$ 的纵坐标，将权重 $a_\gamma=(1/4+\gamma^2)^{-1}$ 在窗口内归一化。记所得损失为 $L_{N,T}$，仍取 $h=|\omega|t\sqrt N$。若 $hT\to b\in(0,\infty)$，则
$$
\lim\frac{L_{N,T}}{L_N}
=\sqrt{\frac2\pi}\int_0^b\frac{1-e^{-v^2/2}}{v^2}\,dv
=\operatorname{erf}(b/\sqrt2)-\sqrt{\frac2\pi}\,\frac{1-e^{-b^2/2}}{b}.
$$
被积函数在零处连续延拓为 $1/2$，在每个有限的 $v$ 处均为正。因此极限读数占比唯一确定 $b$。由于 $h\sim|\omega|S/\sqrt N$，相应的截断高度随 $\sqrt N$ 增长。

`CERT` 用区间运算代入最右式，占比为一半的唯一解落在 $(1.47040228435,1.47040228437)$。

以 $N_0(y)$ 表示至高度 $y$ 的正纵坐标数，按重数计。对固定 $x>0$ 有 $N_0(x/h)\sim x\log(1/h)/(2\pi h)$，故在每个 $h\gamma$ 处放置质量 $2\pi h/\log(1/h)$ 所得测度在紧区间上收敛到长度测度。取 $v=h\gamma$，截断和的分子为 $1-\cos(v/\sqrt N)^N$。由 $\log\cos(v/\sqrt N)$ 的展开，分子除以 $v^2$ 后在每个紧区间上一致趋于 $(1-e^{-v^2/2})/v^2$，包括零点。先将 $a_\gamma$ 换为 $\gamma^{-2}$ 所引入的求和误差是 $O(h^2)$，这里用到 $1-\cos(h\gamma/\sqrt N)^N\le h^2\gamma^2/2$ 和 $\sum_{\gamma>0}\gamma^{-2}<\infty$。因此未归一化的和渐近等于 $h\log(1/h)/(2\pi)$ 乘以上式中未带前因子的积分。归一化因子趋于 $Z=\sum_{\gamma>0}a_\gamma$。在上文的全谱损失中代入 $C=1/(4Z)$ 即得所述比值。分部积分给出误差函数表达式及两端的极限零与一。对于 $T\to\infty$ 而 $hT\to0$ 或 $hT\to\infty$ 的截断，用固定 $hT$ 的未归一化正项和作界，亦可得到相应的端点极限。

`MODEL` 同一素数幂接缝可以用有理旋子和[第 38.18 节的双侧半转门字](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)制备。取 $q=4^m$、$m\ge7$，令 $r=2^{-m-1}$、$x=r^2=1/(4q)$，制备旋子 $(1+ri+rj+r^2k)/(1+r^2)$。依次执行 $C_i,C_j$ 与直接执行 $C_k$ 到达同一旋子。用大圆短弧连接各个状态，折路恰有一个直角，两段长度同为 $\ell=2\arctan r$。在 $K=1$ 的单位下，单段的对数用时为 $\tau=-\log\cos\ell=2\operatorname{artanh}x$，直达弧用时为 $2\tau$。

将计数器的起点设为有理数 $A=qe^{-\tau}=q(4q-1)/(4q+1)$。此时 $q-1<A<q$ 且 $q<qe^\tau<q+1$，第一段恰好抵达 $q$，沿用坐标的第二个窗口为空。固定 $0<S<2\pi$，进行 $M=\lfloor S/(2\tau)\rfloor$ 次相同的路径比较，每次重新制备同一旋子。若两路各自的计数器在整个采集期间都沿用坐标，则两路读数都严格等于 $P_A(2M\tau)$，上文的切比雪夫一致误差界给出极限 $S$。若每记录一条弧就重置到 $A$，则每次直达记录到一次 $(\log2)/q$ 的跳跃，每次折路记录到两次。由于 $q\tau\to1/2$，两路的重置计数总量分别趋于 $(\log2)S$ 和 $2(\log2)S$。

`ARGUED` 在相同制备上，还可从共同基点反复沿折路前进、沿直达弧返回，比较这个定向闭路的输运。对于每个固定的制备，各次重放绕同一切标架轴旋转。在圆度量的列维–奇维塔联络下，每圈转角是等腰直角球面三角形的球面角超 $\alpha=2\arctan x$。由 $\alpha/\tau\to1$ 得累计转角 $M\alpha\to S/2$，所选 $S$ 的范围使此极限位于主转角区间内部。在上述原生门计算所用的参考霍普夫联络与定向下，每圈积分为 $J=(2/3)\ell^3+O(\ell^5)$。由于 $\tau\sim\ell^2/2$，累计积分 $MJ$ 趋于零。每一路的实际采集用时为 $2M\tau$。由 $M=\lfloor S/(2\tau)\rfloor$ 可知 $0\le S-2M\tau<2\tau$，故两路用时都趋于目标值 $S$。额外的返回弧用于单独的闭路输运测量。对于同一列不断缩小的原生直角，这便给出了端点、计时、两种计数约定以及两种输运的读数。

`ARGUED` 若仪器只计素数，读数会怎样改变？令 $B=Ae^t$、$Q_A(t)=\sum_{A<p\le B}(\log p)/p$。当 $A\to\infty$ 时，高次素数幂的贡献对所有 $B\ge A$ 有一致展开
$$
P_A(t)-Q_A(t)=A^{-1/2}-B^{-1/2}
+\tfrac12(A^{-2/3}-B^{-2/3})+O(A^{-3/4}\log^2 A).
$$
特别地，固定 $t>0$ 时，$\sqrt A(P_A(t)-Q_A(t))\to1-e^{-t/2}$。两种沿用坐标的计数器给出同一个平滑时间极限，二者之差的首项测量素数平方的贡献。

事实上，$\theta(y)=\sum_{p\le y}\log p=y+O(\sqrt y\log^2y)$。这来自上文对 $\psi$ 的冻结估计，因为在 $\psi(y)-\theta(y)$ 中，每个 $p\le\sqrt y$ 的素数贡献至多为 $\log y$。对 $k=2,3$ 分部求和得
$$
\sum_{p>y}\frac{\log p}{p^k}
=-\frac{\theta(y)}{y^k}+k\int_y^\infty\frac{\theta(v)}{v^{k+1}}\,dv
=\frac{y^{1-k}}{k-1}+O(y^{1/2-k}\log^2 y).
$$
取 $y=A^{1/k}$。对于 $k\ge4$，先将所有指数求和。对每个 $p\le A^{1/4}$，超过 $A$ 的各幂次贡献之和至多为 $2\log p/A$。对每个 $p>A^{1/4}$，贡献之和至多为 $2\log p/p^4$。将这两界放宽至整数求和，得 $O(A^{-3/4}\log A)$。在 $A$ 处的尾和中减去 $B$ 处的尾和，便得到上述窗口展开，误差对 $B\ge A$ 一致。

在上文 $q=4^m$ 的原生接缝上，只计素数的仪器每段重置后读数均为零，窗口中唯一可能记录的整数是合数。若把窗口放在真正的素数处，逐段重置可把总读数放大。让 $p$ 沿素数趋于无穷，取 $A=p-1/2$，每次曝光时间为 $t=\log(p/A)$。该窗口只包含 $p$。固定 $S>0$ 并令 $N=\lfloor S/t\rfloor$，重置总读数 $N\log p/p\sim2S\log p$，连续沿用坐标的总读数则趋于 $S$。后一种构造可自由选择曝光时间，给出了沿同一窗口连续计数与反复读取一枚素数之间的定量差异。

`ARGUED` 对于真正的素数，也可以用有理原生旋子在一整段起始坐标上实现上述发散。任给素数 $p\ge5003$，取 $n=\lceil\sqrt p\rceil$、$r=1/(2n)$，制备上文的原生直角。每段的计数坐标放大因子为 $v=e^\tau=(4n^2+1)/(4n^2-1)$。要使整个窗口只包含整数 $p$ 且在第一段便计到它，起始坐标的精确范围为
$$
\max(p-1,p/v)\le A<\min(p,(p+1)/v^2).
$$
第一个下界使半开窗口排除 $p-1$，第二个下界使首段末端至少抵达 $p$。两个上界分别排除从 $p$ 本身出发以及在整个窗口中计入下一个整数。

特别地，整个区间 $p-3/8\le A\le p-1/8$ 都可用。由 $n<\sqrt p+1$ 和 $p>6\sqrt p+15/4$ 得 $(p-3/8)(v-1)>3/8$。又因 $p(v^2-1)=16pn^2/(4n^2-1)^2\le(1-1/(4n^2))^{-2}<9/8$，故第一段末端即使取最小值也超过 $p$，而最后一段末端即使取最大值也小于 $p+1$。随 $p$ 增大，$p(v-1)\to1/2$、$p(v^2-1)\to1$，所以精确可用区间的宽度趋于 $1/2$。

与四的幂处的实验一样，将两路比较重复 $M=\lfloor S/(2\tau)\rfloor$ 次。由 $p\tau\to1/2$，每段重置的直达与折路总读数分别渐近于 $S\log p$ 和 $2S\log p$。沿用坐标的计数器在两路上都趋于 $S$，且收敛对于这些起始坐标一致。对每个 $p$，所需旋子均为有理旋子。由此可在起点 $p-1/4$ 周围容许 $1/8$ 的绝对坐标误差，同时保留重置读数的发散。

`MODEL` 对于同一个有理原生直角，观测者还可以选取不同的单位纤维方向 $n=(n_i,n_j,n_k)$。将有号霍普夫积分的相位标定为 $e^{iMJ_n}$，将圆度量标架旋转按闭路的正定向读成 $e^{iM\alpha}$。所比较的是两种给定输运的标量读数。取 $0<S<\pi$。由[闭路的三分量计算](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)，$J_n=n\cdot V$。令 $f=d/\sqrt{1+\cos^2\ell}$，则
$$
V=(f-\ell\cos\ell,\ f\cos\ell-\ell,\ \ell\sin\ell).
$$
在重复实验中，以下极限对观测方向一致成立，
$$
MJ_n\longrightarrow S n_k,\qquad M\alpha\longrightarrow S/2 .
$$
这是因为 $M=S/\ell^2+O_S(1)$ 且 $V=\ell^2 k+O(\ell^3)$。可能的角差范围内没有非零的 $2\pi$ 整数倍，因此极限有号相位恰在纬圆 $n_k=1/2$ 上相等。若只报告主转角的绝对值，取等方向则满足 $|n_k|=1/2$。

`ARGUED` 在任一充分小的固定 $\ell>0$ 上，使单圈提升到实数的读数精确相等的方向满足 $n\cdot V=\alpha$。由于 $\alpha/|V|=1/2+O(\ell^2)$，这些方向组成一个圆。随着弧长缩短，某个固定方向能否持续位于这些圆上？当 $n_k=1/2$ 时，三个分量的展开给出
$$
M(J_n-\alpha)=\frac S3(2n_i-n_j)\ell+O_S(\ell^2).
$$
一阶差异只在 $(n_i,n_j)=\pm\sqrt{3/20}(1,2)$ 时消失。此时 $n_i V_i+n_j V_j=O(\ell^5)$。又有 $V_k/2=\ell^2/2-\ell^4/12+O(\ell^6)$ 及 $\alpha=2\arctan(\tan^2(\ell/2))=\ell^2/2+\ell^4/12+O(\ell^6)$，故重复实验的差值为 $-S\ell^2/6+O_S(\ell^3)$。因此对每个固定方向，在充分小的正弧长上都能区分两个有号读数，即使其极限相等。门字终点以及沿用坐标的两类计数器（素数幂计数 $P_A$ 和素数计数 $Q_A$）均与此处的纤维标定无关。

`MODEL` 混合原生观测方向能否重现圆度量标架的相位？取第 38.18 节的三条坐标轴和四条四面体直线，每条均允许正反两个方向。在整组 $M$ 次重放中固定选定的方向，其竖直分量属于 $\{-1,-1/\sqrt3,0,1/\sqrt3,1\}$。固定 $0<S<\pi$，则极限平均复相位的所有可能值组成五个点 $e^{iS n_k}$ 的凸包。目标相位 $z=e^{iS/2}$ 到该凸包的距离为
$$
d(S)=2\sin(S/4)\sin\!\left[\tfrac S2(1/\sqrt3-1/2)\right]>0 .
$$
事实上，目标在 $1$ 与 $e^{i\beta}$ 之间不含其他读数的圆弧上，其中 $\beta=S/\sqrt3$。整体转过 $-\beta/2$ 后，两端的连弦位于实部为 $\cos(\beta/2)$ 的直线上，目标的实部为 $\cos(S/2-\beta/2)$。其虚部介于连弦两端之间，所以正交投影取得该距离。其余原生相位均位于连弦内侧。两实部相减便给出所列数值。有限尺度的凸包也收敛到此凸包，因为若每个顶点的移动距离至多为 $\epsilon$，每种混合的移动距离也至多为 $\epsilon$。在极限实验中，若两方预测各容许半径 $\epsilon$ 的复平面误差圆盘，两者可能重合的最小半径为 $d(S)/2$。

在单个有向轴中，最小的圆周角误差为 $(1/\sqrt3-1/2)S$，由 $n_k=1/\sqrt3$ 取得。不取模时最大的绝对角误差为 $3S/2$，故相差非零整圈后的误差至少为 $2\pi-3S/2>\pi/2$。允许混合时，在 $e^{i\beta}$ 上放置 $[1+\sin((S-\beta)/2)/\sin(\beta/2)]/2$ 的概率，余量放在 $1$，即可得到连弦上的垂足，因为这恰好匹配旋转后的虚部。

单看**提升到实数的角度均值**，以概率 $\sqrt3/2$ 选 $n_k=1/\sqrt3$，其余时候选 $n_k=0$，便可匹配目标。此时平均复相位到目标的距离仍以刚算得的正数为下界。若仪器在**每次重放**时独立重抽这个方向，平均复相位的极限则会改变。此时 $\mathbb E\exp(i\sum_{j=1}^M J_{n_j})=(\mathbb E e^{iJ_n})^M$。每圈积分一致为 $O(\ell^2)$，且 $M\mathbb EJ_n\to S/2$。在零点作展开得 $M\log\mathbb E e^{iJ_n}=iM\mathbb EJ_n+O(M\ell^4)\to iS/2$。因此逐圈重抽能够在极限中重现圆度量标架相位。两种方向抽取方式下，两类计数器和对数时钟沿同样的路径取得读数。

`MODEL` 只用两个原生方向也能在采集全程跟踪提升到实数的标架转角。每次重放时沿 $i$ 或 $w=(i+j+k)/\sqrt3$ 记录霍普夫标量，始终采用同一组参考轴，将选出的实读数相加。记 $a=J_i$、$b=J_w$ 及 $H=b-a=\ell^2/\sqrt3+O(\ell^3)$。由 $\alpha=\ell^2/2+O(\ell^4)$ 和 $a=O(\ell^3)$，在充分小的正弧长上有 $a<\alpha<b$。取 $p=(\alpha-a)/H$。前 $j$ 圈中沿 $w$ 记录的累计次数取为 $k_j=\lfloor jp+1/2\rfloor$。相邻累计次数之差为零或一，故可逐圈实现。任一前缀的实数差值为 $H(k_j-jp)$，其绝对值至多为 $H/2$。固定 $j$ 时，此法取得可达的最小绝对差值 $H\,\operatorname{dist}(jp,\mathbb Z)$。

用同一个配对零点纵坐标、以增益 $g>0$ 读出终点差值。在这个取整方案下，全谱中心泊松制备给出 $D(gH(k_M-Mp))=O(\ell^2\log(1/\ell))$，固定有限带宽给出 $O(\ell^4)$。若每圈独立地以同一概率 $p$ 选 $w$，次数 $K$ 服从参数为 $M,p$ 的二项分布，差值为 $\delta=H(K-Mp)$。其均值为零，标准差满足
$$
\sigma_\ell\sim c_S\ell,\qquad c_S=\sqrt{S p_0(1-p_0)/3},\qquad p_0=\sqrt3/2 .
$$
这是因为 $M\sim S/\ell^2$ 且 $p\to p_0$。由于 $p_0$ 落在 $(0,1)$ 内部，标准化后的二项变量依分布收敛到标准正态变量，四阶矩一致有界。对其绝对值一阶矩使用前文等概率符号的短延迟估计，便得全谱探测器的 $\mathbb E D(g\delta)\sim Cg c_S\sqrt{2/\pi}\,\ell\log(1/\ell)$。若带宽固定且有限，二阶矩 $\mu_2>0$，则由二次展开得 $\mathbb E D(g\delta)\sim\mu_2g^2 c_S^2\ell^2/2$。此处切换方向是在每次重放时选择一个标量记录，两种采样方法使用相同的探测器增益与几何输运。

原始损失 $D$ 在首个素数位置 $s=\log2$ 处取得带尖角的局部极大值。光滑解给出 $4.87136<D'(\log2-)<4.87137$，减去 $\log2/(2Z\sqrt2)$ 后得到 $-5.73947<D'(\log2+)<-5.73945$。两个单侧斜率的界均用 $200$ 位区间运算核验。扫描延迟时，可以用斜率区分 $\log2$ 之前的光滑极大点与这个素数幂极大点。

`CERT` 首个素数之前为正的谱损失差额，在增大增益后可以反号。沿用同一对原生半转门字，固定有理输入 $t=5/6$。此时 $\cos\ell=11/61$，单段延迟为 $u=10g/\sqrt{61}$，直达延迟为 $ku$，其中 $k=\sqrt{72/61}$。调节探测器增益 $g$ 时，路径、对数时间及参考霍普夫输运均固定。特别地，上述定向积分始终满足 $1.26329<J<1.26330$。

记 $A(u)=2D(u)-D(ku)$。将宽度 $1/2$ 的有限素数和代入，以 $200$ 位区间运算得到
$$
0.07530<A(1.78)<0.07532,\quad
-0.01437<A(1.79)<-0.01435,\quad
0.05358<A(1.80)<0.05360.
$$
单段求和始终涉及 $n=2,3,4,5$。当 $u$ 经过 $(\log7)/k\in(1.79110,1.79111)$ 时，直达求和增加 $n=7$ 一项。两和在此处均连续，$A$ 的右导数减去左导数为 $k\log7/(2Z\sqrt7)>0$。再在两个更窄的增益区间端点计算，分别得到异号值。故在 $(1.39676,1.39677)$ 内存在一个增益，在 $(1.40107,1.40109)$ 内还存在一个增益，使直达谱损失恰好等于逐段记录的损失之和。两次相等分别发生在直达延迟经过素数位置的两侧。同一原生三角形因而可以同时具有精确相等的标量读数与非零的回路霍普夫积分。

`ARGUED` 在 $t=5/6$ 的同一三角形上，产生精确相等读数的正增益还会反复出现，而且相邻出现之间有统一的有限间隔上界。全谱 $F(u)$ 是余弦级数，各项正权重之和为一。给定误差，先取有限多个带权纵标，使尾质量任意小。对 $F(u)$ 与 $F(ku)$ 一并保留频率 $\gamma,k\gamma$。这些有限频率同时接近初始相位的平移 $\tau$ 相对稠密。连续相位轨道在有限维环面上的闭包是紧群，单位元邻域的轨道平移覆盖该群。取有限子覆盖，设其中所用时刻的最小、最大值为 $a,b$。对每个时刻 $x$，至少有一个时刻 $t_j\in[a,b]$ 使 $x-t_j$ 的相位落在单位元邻域。因此每个长度 $b-a$ 的区间都有一次这样的回返。

取足够小的尾质量与相位邻域，可使这些平移在所有 $u$ 上满足 $|A(u+\tau)-A(u)|<0.007$。这是因为每个余弦尾项前后最多相差两倍权重，而有限项的相位误差可同时控制。上面三个采样点处的符号依次为正、负、正，平移后仍然如此。由连续性，每个相应的平移窗口都含有两个不同的精确零点。用 $g=u\sqrt{61}/10$ 换算即得增益的结论。论证沿实际零点的相位轨道进行，允许纵标之间有有理关系。所得间隔上界取决于有限覆盖，这里没有给出其数值。

`ARGUED` 如果可以针对每个三角形选择增益，任意小的有理原生直角三角形也能出现精确相等的标量读数。令 $k=\sqrt{1+\cos\ell}=\sqrt{2/(1+t^2)}$、$A_k(u)=2D(u)-D(ku)$，其中 $1<k<\sqrt2$。设 $V$ 为有符号零点纵标的有理线性张成，$E=\{v/w:v,w\in V,\ w\ne0\}$，两者均可数。固定 $k\notin E$，令 $L=\log2$。对任一有限纵标表 $\gamma_j$，整数关系 $\sum m_j\gamma_j+k\sum n_j\gamma_j=0$ 迫使两项各自为零。因此，给频率 $\gamma_j$ 指定相位 $1$、给频率 $k\gamma_j$ 指定相位 $e^{i\gamma_jL}$，得到的目标相位满足联合轨道的每个整数特征关系。由连续克罗内克定理，该相位位于轨道闭包，在任意大的正时刻仍可任意逼近。[Devin，§4.1](https://arxiv.org/pdf/1706.06394#page=17)

选取有限表使尾质量任意小，便得到一列单段延迟 $u$，使全谱读数同时满足 $D(u)\to0$ 和 $D(ku)\to D(L)>1.37522$。故 $A_k$ 在某处为负，而零点附近 $A_k(u)\sim C(2-k)u\log(1/u)>0$，连续性给出某个正增益处的精确相等。

使 $A_k$ 取过负值的 $k$ 组成开集，因为可固定取得负值的 $u$ 再连续改变 $k$。其补集包含于可数集 $E$。映射 $t\mapsto k$ 连续、双射且有连续逆，所以上述开集在 $(0,1)$ 内的原像开且稠密。原生输入参数的每个开子区间中因而都有有理数 $t$ 可实现精确相等。这个有理旋子存在性结论容许个别指定输入是否落在例外集中仍待判定。对任何 $\ell\downarrow0$ 的这种相等序列，首个素数之前的正差额迫使 $w=\sqrt2 g\sin\ell>\log2$，于是增益至少按 $(\log2)/(\sqrt2\sin\ell)$ 的下界发散。增益有界时，小弧上的分离仍然成立。

### G.4.2.3 原始谱损失最早在哪个延迟相等？ {#periodic-ou-first-agreement}

`CERT` 对两条等长锐弧构成的直角折路，原始谱损失最早能在哪个直达延迟处精确可加？允许增益及原生族的实输入 $0<t<1$ 一同变化。给定直达延迟 $w$ 后，可选单段延迟满足 $w/\sqrt2<u<w$。首次相等发生在
$$
1.94259358<w_*<1.94259361,\qquad 1.78075836935<u_*<1.78075836937.
$$
此时直达通道已越过 $\log2,\log3,\log4,\log5$ 四个原子，尚未到达 $\log7$。因 $k=w_*/u_*$ 严格介于 $1$ 与 $\sqrt2$ 之间，该阈值可以取到。对应 $t=\sqrt{2/k^2-1}$ 落在 $(0.82501,0.82502)$，$g=u_*\sqrt{1+t^2}/(2t)$ 落在 $(1.39911,1.39912)$。

下面给出可复算的极小化界。$w\le\log2$ 已由首个素数前的差额不等式覆盖。其余区间取网格 $I_i=[i,i+1]/2048$ 并使用上述有限素数和。用中点的 $D$ 值加减 $\sup_{I_i}|D'|/4096$ 包围每格的读数。跨原子的网格同时容纳相应求和项生效前后的取值与单侧斜率，对分段导数积分仍给出同一中点误差界。以 $200$ 位精度计算，每当 $1419\le i\le3891$、$\lfloor7071i/10000\rfloor\le j\le i$ 时，$D(I_j)$ 下界的两倍比 $D(I_i)$ 的上界至少大 $0.01$。由于 $0.7071<1/\sqrt2$，$\log2\le w\le1.90$ 的全部可行单段延迟均已覆盖。

当 $1.90\le w\le1.945$ 时，全部可行 $u$ 落在第 $2751$ 至 $3983$ 格内。除中央的第 $3604$ 至 $3685$ 格外，损失均大于 $0.710$。在第 $3603$ 至 $3686$ 格上有限公式给出 $D''>40$，且 $D'$ 在上述 $u_*$ 区间的两个端点异号。因此扩大后的整个搜索区间的最小读数为 $D(u_*)<0.707$，并且最终延迟范围内每个 $w$ 都可配这个 $u_*$。在该范围内 $D'(w)>6$。上述 $w_*$ 区间两端的 $D$ 值跨过 $2D(u_*)$，故阈值取得且更早的相等均已排除。这个阈值针对指定谱探测器下的等长折路。

`CERT` 允许两段锐弧取任意正长度并使用同一增益，首次精确相等的直达延迟依然是 $w_*$，且在该处取等号迫使两段延迟相同。将其排序为 $u\ge v>0$。若 $\log2\le w\le1.945$ 且 $v<1/8$，则 $u\ge w/\sqrt2>0.48$。在第 $980$ 至 $3983$ 格上用前述有限公式可得一切单侧斜率均小于 $12$。从 $u$ 积分至 $w$，用 $w-u\le(\sqrt2-1)v$ 得 $D(w)-D(u)<5v$。而由零点附近的凹性，$D(v)\ge8D(1/8)v>9.55v$，故差额严格为正。

若 $v\ge1/8$，则将同一中点计算向下扩至第 $256$ 格。对每个直达网格 $1419\le i\le3891$，此时**全部** $256\le j\le i$ 都满足 $2\inf D(I_j)-\sup D(I_i)>0.01$。故 $\log2\le w\le1.90$ 时两段损失各自都超过直达损失的一半。最后在 $1.90\le w\le1.945$ 上，将极小值搜索下限扩到 $1/8$ 时新增网格的损失都大于 $0.710$。整个 $[1/8,1.945]$ 上 $D$ 仅在 $u_*$ 处取得最小值。直至 $w_*$ 的这一段内均有 $D(w)\le2D(u_*)$，适用于任意两段。$w=w_*$ 时，两个单段延迟都须等于 $u_*$ 才能取等号，上面的构造实现了这一对。首次相等时的唯一性针对弧的延迟，三角形的整体转动仍然自由。

`CERT` 对 $t=5/6$ 的原生折路，只保留有限个零点对时，三个指定延迟还能判出两次相等吗？按正纵标的顺序取前 $N$ 对，按重数计。令 $m_j=(1/4+\gamma_j^2)^{-1}$，$B_N=\sum_{j=1}^N m_j$。在这个重新归一化的有限制备上，
$$
A_N(u)=B_N^{-1}\sum_{j=1}^N m_j[1-2\cos(\gamma_j u)+\cos(k\gamma_j u)],\qquad k=\sqrt{72/61}.
$$
分别在 $u=1.78,1.79,1.80$ 取样。全谱的符号依次为正、负、正。逐一检查前缀后发现，这组三点符号首次出现于 $N=452$，随后在 $453\le N\le456$ 消失，自 $N=457$ 起始终成立。每个满足该符号条件的有限谱，都由连续性在两个相邻采样区间内分别给出至少一次精确相等。这个计数回答的是上述三个指定采样能从多大带宽开始检测两次相等。[FLINT 的零点区间方法](https://flintlib.org/doc/acb_dirichlet/index.html#zeros-of-the-riemann-zeta-function)

对 $1\le N\le7680$，用 $120$ 位区间运算包围连续零点和三个加权和。例如 $N=512$ 的三个差额分别位于 $(0.02779,0.02780)$、$(-0.06706,-0.06705)$、$(0.00414,0.00415)$。余下的无穷多个截断可由尾质量覆盖。令 $\tau_N=1-B_N/Z$，其中 $Z=1+(\gamma_{\rm E}-\log(4\pi))/2$。把剩余零点归一化后的差额记为 $T_N$，则 $A=(1-\tau_N)A_N+\tau_N T_N$，且 $-2\le T_N\le4$。在 $N=7680$ 时 $\tau_N<0.00713$，此后单调下降。因此全谱两处正值的下界 $0.07530,0.05358$ 均超过 $4\tau_N$，中间的负值上界 $-0.01435$ 小于 $-2\tau_N$，三个截断差额的符号由此确定。有限余弦和本身处处解析。全谱在 $\log7$ 的斜率跳跃与有限谱具有相同三点符号，是两种可分别检验的性质。

`ARGUED` 在首次相等的直达延迟 $w_*$ 附近，测得相等的精度能怎样限制两条弧的长度？允许共同增益随制备改变。记 $a=D''(u_*)$、$b=D'(w_*)$。两处延迟都在相邻素数幂之间，$D$ 在此解析且 $a,b>0$。对靠近 $u_*$ 的单段延迟 $q$ 作换元
$$
X(q)=\operatorname{sgn}(q-u_*)\sqrt{2\{D(q)-D(u_*)\}/a},\qquad X(u_*)=0.
$$
泰勒展开给出 $X'(u_*)=1$，故局部可逆。固定略大于 $w_*$ 的 $w$，原始损失相等在新坐标中恰好是圆 $X(u)^2+X(v)^2=2[D(w)-D(w_*)]/a$。在这个邻域内 $\max(u,v)<w<\sqrt{u^2+v^2}$，取 $g^2=u^2v^2/[2(u^2+v^2-w^2)]$ 就可实现相应锐直角折路。沿着这些相等制备令 $w\downarrow w_*$，即得
$$
\frac{(u-u_*)^2+(v-u_*)^2}{w-w_*}\longrightarrow \frac{2b}{a}.
$$
用前述延迟区间代入有限素数和得 $0.33786<2b/a<0.33787$。因此，容许偏离等长制备的延迟尺度与 $\sqrt{w-w_*}$ 成正比。

若直达延迟已知恰为 $w_*$，且两条单段延迟都位于上述 $D''>40$ 的中央区间，则每项超出最小读数的量至少为 $20(q-u_*)^2$。三次损失读数各自有至多 $\epsilon$ 的绝对误差并显示精确可加时，有 $(u-u_*)^2+(v-u_*)^2\le3\epsilon/20$。此处误差施加于谱损失，直达延迟的设定与三次读数分别给出。

`ARGUED` 在首次相等处附近固定增益，前述相等制备落在一条曲线上。令 $U=u_*$、$W=w_*$，$G$ 为该处的增益，$a=D''(U)$、$b=D'(W)$。把单段延迟写为 $u=U+m+h$、$v=U+m-h$。直达延迟 $w_g$ 是 $u^2+v^2-u^2v^2/(2g^2)$ 的正平方根。记
$$
p=\frac{2U(1-U^2/(2G^2))}{W},\qquad q=\frac{2+U^2/G^2}{2W},\qquad r=\frac{U^4}{2WG^3}.
$$
它们分别是 $w_g-W$ 在首次相等处关于 $m,h^2,g-G$ 的展开系数。损失差 $D(u)+D(v)-D(w_g)$ 对 $m$ 的偏导为 $-bp<0$，其零点因而在该处附近将 $m$ 确定为 $g,h$ 的解析函数。交换两段表明此解关于 $h$ 为偶函数。

固定 $g=G$，沿这条解曲线展开，单段损失之和为 $2D(U)+ah^2+O(h^4)$。与直达损失相等给出
$$
m=\frac{a/b-q}{p}h^2+O(h^4),\qquad w_G=W+(a/b)h^2+O(h^4).
$$
因此，对略大于 $W$ 的每个 $w$，在这个增益下只有互换单段延迟的两个有序解。两段延迟的绝对差渐近为 $2\sqrt{b/a}\sqrt{w-W}$，其中 $0.82202<2\sqrt{b/a}<0.82203$。

邻近增益的首次相等仍然发生在等长分支上。沿解曲线的直达延迟关于 $h$ 为偶函数，且在首次相等处附近对 $h$ 的二阶偏导持续为正。全局首次相等界还排除了远处的更早分支。若 $g\to G$ 时存在可与该分支竞争的制备序列，则 $w\to W$。将两段排序后，短边界排除 $v<1/8$，再由紧性与 $W$ 处的唯一性得到两个延迟都趋于 $U$。等长分支上 $m=-(r/p)(g-G)+O((g-G)^2)$，且 $D(w_g)=2D(U+m)$。故首次相等的直达延迟满足
$$
w_{\min}(g)=W+\frac{a}{b}\left(\frac rp\right)^2(g-G)^2+O(|g-G|^3),\qquad
43.5601<\frac{a}{b}\left(\frac rp\right)^2<43.5603.
$$
系数的界来自同一组 $200$ 位延迟包围区间。两组展开都允许改变制备，每次比较的三次读数使用同一指定增益。

`ARGUED` 在标量读数首次相等时，输运标架还能读出什么？取圆度量的单位旋子球及其列维–奇维塔联络。此时两段弧长均为 $\ell$，$\cos\ell=c=(W/U)^2-1$。三个顶点的线性张成截出一个大二球，两段弧及其直达短弧均位于其中。这个张成空间的正交补内的常单位法向量属于旋子球的切空间，沿三条弧均平行。在大二球的切平面上，沿测地三角形一周的平行输运转过其球面角超。对等腰直角球面三角形，由立体角公式得主转角
$$
\alpha=2\arctan\frac{\sin^2\ell}{1+2\cos\ell+\cos^2\ell}
=2\arctan\frac{1-c}{1+c},\qquad 1.19523<\alpha<1.19524 .
$$
立体角公式的分子是张成空间中三个单位顶点的行列式绝对值，分母是一加它们两两内积之和。圆几何中，首次读数相等的三角形取任何定向都有这个转角。

`MODEL` 从同一标架出发，沿每条路径分别输运四个有标号的正四面体单位方向，在公共端点比较。记相对旋转的轴为 $n$，对单位测试方向 $e$，两结果的夹角 $\beta_e$ 满足 $\sin(\beta_e/2)=\sin(\alpha/2)\sqrt{1-(n\cdot e)^2}$。由四面体的二阶矩，$\sum_e(n\cdot e)^2=4/3$，故至少一个方向的分离角不小于 $2\arcsin(\sqrt{2/3}\sin(\alpha/2))$。将 $n$ 取为四面体标准坐标中的一根坐标轴时，四个方向同时取等号。若三角形定向任意，各个方向读数的角误差可在给定上界内独立变化，则每次方向读数的锐误差阈值为
$$
\epsilon_*=\arcsin(\sqrt{2/3}\sin(\alpha/2)),\qquad 0.47734<\epsilon_*<0.47735\ \text{弧度}.
$$
误差小于该值时，至少一对误差球冠不相交。在最不利定向并恰取阈值时，两条路径可对各个有标号方向均报告共同的中点。数值区间取自 $U,W$ 的全谱界，指向采用这一联络与读出方式的切标架实验。

### G.4.2.4 有限零点谱怎样改变首次相等的位置？ {#periodic-ou-truncated-first-agreement}

`ARGUED` 有限零点谱能以怎样的精度找到首次相等？要求两条单段延迟均至少为 $1/8$，令 $\tau$ 为遗漏的泊松概率，保留谱重新归一化，并设 $0<\tau\le10^{-4}$。在此范围内有限谱的首次相等直达延迟 $W_N$ 可以取到，且每个极小化单段延迟对都满足
$$
|W_N-W|\le\tau,\qquad (u-U)^2+(v-U)^2\le0.9\tau .
$$
这组保证只需遗漏概率与上面已给出的全谱估计。

事实上，单个纵标的损失差额为 $1-\cos(\gamma u)-\cos(\gamma v)+\cos(\gamma w)\in[-2,4]$。将全谱分为保留与遗漏两部分，得每组三延迟的有限谱与全谱差额相差至多 $6\tau$。在 $w\le\log2$ 上，全谱差额大于 $0.49/8$。此后直至 $1.90$，网格界给出大于 $0.01$ 的差额。这两个下界都超过 $6\tau$。最后一段内若 $w<W-\tau$，由 $U$ 处的极小性及 $D'>6$ 得全谱差额至少为 $D(W)-D(w)>6\tau$。反之固定 $u=v=U$，一同调整增益与弧长使 $w$ 经过 $W\pm\tau$。两端制备都对应可行的锐角弧，且全谱差额异号、绝对值大于 $6\tau$。由连续性，两者之间存在有限谱读数的精确相等。

最后这个窗口内的每个有限谱相等点，均有全谱差额绝对值至多 $6\tau$ 且 $|D(w)-D(W)|\le12\tau$。因此 $[D(u)-D(U)]+[D(v)-D(U)]\le18\tau$。中央网格之外损失大于 $0.710$，而 $D(U)<0.7061$。给定的 $\tau$ 上界迫使两段均落入中央网格，再用 $D''>40$ 即得平方距离界。特别地，两段距 $U$ 都小于 $0.01$。在所得闭区间盒中恒有 $\max(u,v)<w<\sqrt{u^2+v^2}$，所以由三条延迟恢复出的正增益总能实现锐直角折路。有限谱相等点组成此紧区间盒中的闭集，故能取得最小直达延迟。单段下限 $1/8$ 给出了这项带宽保证的适用量程。

`ARGUED` 若按零点高度截断，即使允许短边趋于零，也能在延伸至近零延迟的扫描中证明上述定位。记允许的正纵标上限为 $T$，重新归一化前的保留质量为 $B_T$，按重数计的数量为 $N(T)$，$\tau_T=1-B_T/Z$。对 $N(T)\sim T\log T/(2\pi)$ 作分部求和，得到 $\tau_T=O(\log T/T)$ 及
$$
\sup_s |D_T'(s)|\le B_T^{-1}\sum_{0<\gamma\le T}\frac{\gamma}{1/4+\gamma^2}=O(\log^2T).
$$
将直达延迟的扫描下限取为 $\delta_T=(\log T)^2/\sqrt T$。当 $T$ 充分大时，$w\ge\delta_T$ 内首次相等的直达延迟距 $W$ 至多 $\tau_T$，每个使其取到的单段延迟对都满足 $(u-U)^2+(v-U)^2\le0.9\tau_T$。

将单段延迟排为 $u\ge v$，考察 $v<1/8$ 且 $\delta_T\le w\le1.945$。若 $v\ge13\tau_T$，首个素数之前的全谱差额大于 $0.49v$，其余范围由短边界得差额大于 $4.55v$，减去 $6\tau_T$ 后仍为正。若 $v<13\tau_T$，则充分大 $T$ 时，直至 $\sqrt T$ 的所有纵标都满足 $\gamma v\le1$。在该频带使用 $1-\cos x\ge x^2/4$，再用 $\gamma^2/(1/4+\gamma^2)$ 在这些纵标上有固定正下界，得 $D_T(v)\ge c v^2 N(\sqrt T)$，其中 $c>0$。另一方面 $w-u\le v^2/(2u)$ 且 $u\ge\delta_T/\sqrt2$，故 $D_T(w)-D_T(u)\le C_1v^2\sqrt T$。计数 $N(\sqrt T)$ 按 $\sqrt T\log T$ 量级增长，于是差额对这些短边一致为正。首次相等位置及其定量定位由前面对 $v\ge1/8$ 的估计给出。

`ARGUED` 还需排除 $0<w<\delta_T$ 处的相等。以下对充分大的高度截断 $T$，按重数计入每一个正纵坐标 $\gamma$，每次出现的泊松权为 $a_\gamma=(1/4+\gamma^2)^{-1}$。记 $\operatorname{Si}(y)=\int_0^y\sin z\,dz/z$。对每列 $T\to\infty$，将两条正长度弧的延迟排序为 $u\ge v$。取子列后可分为三种范围。

若 $wT$ 有界，令 $V_T=\sum_{0<\gamma\le T}\gamma^2a_\gamma$，对正纵标求和。以 $\gamma^2a_\gamma/V_T$ 为权重的 $z=\gamma/T$ 分布弱收敛于 $[0,1]$ 上的均匀分布，因为 $\gamma^2a_\gamma\to1$，且对 $0<c\le1$ 有 $N(cT)/N(T)\to c$。函数 $B_TT^2 D_T(\sqrt x/T)/V_T$ 是 $(1-\cos(z\sqrt x))/z^2$ 的加权平均。核及其关于 $x$ 的前两阶导数在 $z=0$ 和 $x=0$ 处都可连续延拓。故这些平均及其前两阶导数在每个紧 $x$ 区间上一致收敛到下式及其对应导数。
$$
H(x)=\sqrt x\,\operatorname{Si}(\sqrt x)-(1-\cos\sqrt x).
$$
取 $y=\sqrt x>0$，有 $H'(x)=\operatorname{Si}(y)/(2y)>0$、$H''(x)=(\sin y-\operatorname{Si}(y))/(4y^3)<0$。在 $(0,\pi]$ 上，$\sin y-y\cos y$ 从零出发，在内部导数 $y\sin y>0$，故 $\operatorname{Si}(y)-\sin y$ 的导数为正。在 $y\ge\pi$ 上，把每个正半波与后一个负半波配对，由权重 $1/z$ 递减可知 $\operatorname{Si}$ 在偶数倍 $\pi$ 处的极小值递增。首个极小值大于一，因为分部积分给出 $|\int_{2\pi}^\infty\sin z\,dz/z|\le1/\pi$，而狄利克雷积分为 $\pi/2$。在 $x=0$ 时两阶导数的极限分别为 $1/2$ 和 $-1/36$。故充分大 $T$ 时，有限谱函数在给定紧区间上严格递增且严格凹。又有 $(wT)^2\le(uT)^2+(vT)^2$，由从零出发的严格凹性得损失差额为正，容许 $v/u\to0$。

若 $uT\to\infty$，在 $u\le s\le w<\delta_T$ 上有一致导数估计
$$
D_T'(s)=\frac{\log(1/s)\operatorname{Si}(sT)}{2\pi B_T}+O(1+s\log^2 T).
$$
将 $\gamma a_\gamma\sin(s\gamma)$ 对零点计数积分。在固定高度以上，用 $1/\gamma$ 替换 $\gamma a_\gamma$ 的误差因差值绝对可和而为 $O(1)$。再以 $[\log(t/2\pi)/(2\pi)]dt$ 替换 $dN(t)$，对 $O(\log t)$ 的计数余项作分部积分，含端点的误差为 $O(1+s\log^2 T)$。密度积分中置 $z=st$。$(\log z)\sin z/z$ 在零点附近可积，在无穷远由狄利克雷判别法知积分收敛，因此各截断积分一致有界，即得上式。因 $\delta_T\log^2T\to0$，且在此区间上一致有 $\operatorname{Si}(sT)\to\pi/2$，故 $D_T'(s)=(C+o(1))\log(1/s)$，其中 $C=1/(4Z)$。

若 $vT$ 由 $M$ 界住而 $uT\to\infty$，则 $T/(2+M)$ 以下的纵标由同一正二次下界给出 $D_T(v)\ge c_M v^2 T\log T$。由导数估计及 $w-u\le v^2/(2u)$，$D_T(w)-D_T(u)=O(v^2\log T/u)=o(D_T(v))$。最后若 $vT\to\infty$，截断与重新归一化给出 $|D_T(v)-D(v)|\le2\tau_T$。因 $\log(1/v)\ge\log(1/\delta_T)\sim\frac12\log T$，这一误差为 $o(v\log(1/v))$。全谱尖点展开遂给出 $D_T(v)\sim Cv\log(1/v)$，而 $w-u\le(\sqrt2-1)v$ 给出直达读数增量至多为 $(\sqrt2-1+o(1))Cv\log(1/v)$。三种范围均排除了趋向零延迟的相等序列。因此，充分大高度截断下，在所有正长度锐弧中首次相等的直达延迟与单段延迟都满足 $|W_T-W|\le\tau_T$、$(u-U)^2+(v-U)^2\le0.9\tau_T$。这是关于带宽的渐近保证。

### G.4.2.5 反复替换路径后，哪些标架读数仍然不变？ {#periodic-ou-frame-substitutions}

`ARGUED` 若把首次谱读数相等的两条路径视作在拼接中可互换，单凭最终输运标架的标量还能保留哪些信息？将相对输运都写在同一已标定切标架中，先允许三角形取任意空间定向。它的列维–奇维塔相对旋转遍及所有单位轴 $n$ 上同一转角 $1.19523<\alpha<1.19524$ 的 $R_n(\alpha)$，反向取轴即可给出逆旋转。这些旋转生成整个旋转群，最坏情况下恰需三个因子。

将绕 $n$ 的一次旋转与绕 $m$ 的一次逆旋转复合。所得单位四元数的标量部为 $\cos^2(\alpha/2)+\sin^2(\alpha/2)\,n\cdot m$，取值遍及 $[\cos\alpha,1]$。由于 $2\alpha<\pi$，可达主转角遍及 $[0,2\alpha]$。同时转动两根轴即可将任何已得到的非零转角放到指定轴上。若目标角 $\theta>2\alpha$，先绕目标轴取一个 $\alpha$ 因子，再用两个因子在同一轴上实现 $\theta-\alpha$。因 $3\alpha>\pi$，此构造覆盖至 $\theta=\pi$。要实现半转至少需要三个因子。

在要求**任意**先行旋转 $Q$ 之后仍可互换这两条路径的模型中，读数 $f$ 必须对所有 $Q,n$ 满足 $f(QR_n(\alpha))=f(Q)$。由上述分解，$f$ 在 $SO(3)$ 上只能取常数。若每一次替换在任意拼接位置上使实值读数改变至多 $\epsilon$，则任意两个最终标架的读数相差至多 $3\epsilon$。在任意标架输运后也实施同一等价关系，对应于比单次制备的标量损失比较更强的实验要求。

`ARGUED` 若只允许原生四面体换架，对**连续**输运读数仍可得到确定结论。在单位旋子的参考标架中表示起点切空间，用 Hurwitz 共轭给出的正四面体旋转群 $\mathcal T$ 将整个比较相对观测者转动。设原转轴为 $n$，此时相对旋转的轴为 $gn$，$g\in\mathcal T$，而转角仍为上述 $\alpha$。轴的轨道至少包含两条不平行直线。事实上 $(gn)(gn)^{\mathsf T}$ 在群上的平均为 $I/3$，因为坐标半转消去非对角元，坐标循环置换使对角元相等。

记这些旋转生成的子群在 $SO(3)$ 中的闭包为 $H$。因 $\pi/3<\alpha<2\pi/5$，每个生成元的阶至少为六或为无穷。有限旋转群包括循环群、二面体群以及正四面体、正八面体、正二十面体旋转群。循环群和二面体群中阶大于二的旋转共轴，其余三群的最高阶分别为三、四、五，故 $H$ 为无限群。它作为紧闭李子群具有正维李代数。$\mathfrak{so}(3)$ 的李括号可写成叉积，因而没有二维子代数。若维数为一，$H$ 中每个元素都须由共轭保持其轴直线。转角严格介于零与 $\pi$ 间的旋转仅保持自身的实轴直线，与存在两条不平行轴矛盾。故 $H=SO(3)$。

若 $f(QR_{gn}(\alpha))=f(Q)$ 对所有标架 $Q$ 和以上原生定向成立，同一关系也对逆旋转和群乘积成立。连续性因而迫使 $f$ 为常数。在这个离散替换集合上，连续性有实质作用。有限门字组成可数子群，其示性函数就是不连续的不变量。这里的制备前提是，整条比较路线可通过原生换架重新定向，并可接在任意先行标架输运之后。

在有理原生角点 $t=1/2$，两条路线有相同的终点与对数钟时。接上直达回程后，输运为 $I$ 或绕 $k$ 轴的旋转 $H_k$，后者的有向转角绝对值为 $\theta=2\arctan(1/4)$。单位相位 $e^{i\theta}=(15+8i)/17$ 具有无穷阶，因为 $\mathbb Q(i)$ 中的单位根只有 $1,-1,i,-i$。若只允许在词的末端绕 $k$ 轴替换，连续读数对每个初始标架 $R$ 都满足 $F(R)=F(RH_k)$。$H_k$ 的幂在固定 $k$ 的旋转圆群 $C_k$ 中稠密，各条轨道 $RC_k$ 恰好由给出同一向量 $Rk$ 的标架组成，因而这样的读数都只是该方向的函数。[原生直达与正交折线路线](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-direct-broken-biased-trace)

若在较长的词内作替换，后续操作也参与决定所保留的信息。若允许的后缀为 $B$，把 $AIB$ 换成 $AH_kB$，相当于在 $R=AB$ 的末端施加 $B^{-1}H_kB$。用原生旋子 $(1+i+j+k)/2$ 作共轭可循环置换三条坐标轴。若可在共同的标架空间中将该换轴作为后缀，同一条替换规则就要求读数对另一个正交轴的旋转圆群也不变。由欧拉角分解，该读数在 $SO(3)$ 上为常数。这里允许任意多次重复，因而能精确区分同一个替换动作放在不同位置时所保留的标架信息。

`ARGUED` 观测者的角利普希茨常数为 $L$ 时，近似的拼接不变性能把读数限制到什么程度？在 $SO(3)$ 上取主转角距离，并像上述三因子计算那样允许任意定向。设一次规定的替换使实读数变化至多 $\epsilon$，则所有这类 $L$-利普希茨观测中的最大振幅恰为
$$
\min\{\pi L,\;2\epsilon+L(\pi-2\alpha),\;3\epsilon\}.
$$
为证明锐性，允许两种移动。一次来自转角 $\alpha$ 的共轭类 $K$ 的旋转记代价 $\epsilon$，任意角位移也可按角距离的 $L$ 倍记代价。两个标架之间的最小总代价给出读数差的上界。从一个固定原点到各标架的最小代价本身就是可行的实读数，这是三角不等式的结果。

若目标主转角为 $\theta$，代价恰为 $L\theta$、$\epsilon+L|\theta-\alpha|$、$2\epsilon+L(\theta-2\alpha)_+$ 和 $3\epsilon$ 的最小值，其中 $x_+=\max(x,0)$。共轭保持规定的转角类与角距离，故可将任意角移动移到共轭类移动之后并合并，总代价不会增加。依次用零、一、二、三个共轭类因子可达的转角集合分别是 $\{0\},\{\alpha\},[0,2\alpha],[0,\pi]$。取目标轴的方向即可达到至这些集合的距离。对 $\theta\le2\alpha$，代价同时不超过 $L\pi$ 与 $2\epsilon$。超过 $2\alpha$ 后代价单调不减，至 $\pi$ 时，若 $\epsilon\ge L\alpha$ 则零因子代价不超过一因子代价，否则二因子代价不超过一因子代价。半转因此实现上式的最大振幅。这给出了角灵敏度与一次折路替换误差之间的锐比较。

`MODEL` 要用原生标架作定量检验，可将初始转轴对准一根坐标轴，每次替换时独立均匀抽取一次四面体共轭。所得相对旋转的转角均为 $\alpha$，转轴在六个带符号坐标方向上均匀分布。记 $P$ 为这些旋转作用在单位切向量函数上的平均，$c_1=\cos\alpha$。线性方向读数的本征值为 $\lambda_1=(1+2c_1)/3$。由坐标半转及循环置换，平均旋转矩阵为标量矩阵，它的迹为 $1+2c_1$。

对二次读数 $e^{\mathsf T}Xe$，取 $X$ 为无迹对称矩阵以去掉常数项。在无迹对角矩阵上，$P$ 的本征值为 $\lambda_d=c_1^2$。例如平均后的第一个对角元为 $[(1+2c_1^2)X_{11}+(1-c_1^2)(X_{22}+X_{33})]/3=c_1^2X_{11}$。在非对角对称矩阵子空间上，本征值为 $\lambda_o=(2c_1+2c_1^2-1)/3$。对 $xy$ 项，绕 $x$ 或 $y$ 轴旋转给出系数 $c_1$，绕 $z$ 轴旋转对正负方向平均后给出 $\cos(2\alpha)$。由转角的区间界，$\lambda_1\in(0.57786,0.57787)$、$\lambda_d\in(0.13453,0.13455)$、$\lambda_o\in(0.00088,0.00090)$。独立重复若干次，相应读数取各自本征值的同次幂作为系数。

对次数至多为二的实值读数 $f$，在单位二球上均匀制备 $e$，再独立抽取上述原生旋转 $R$。三个非常数子空间在球面平均下相互正交，展开平方得到
$$
\mathbb E\,|f(Re)-f(e)|^2\ \ge\ 2(1-\lambda_1)\operatorname{Var}(f(e)),\qquad
0.84427<2(1-\lambda_1)<0.84428 .
$$
线性读数恰取等号。因此，在指定制备集合中测得较小的平均平方变化，就能对这些低次标架读数随方向的变动给出上界。

`CERT` 在邻近的原生制备上，一次平均就能使非对角二次读数**精确**为零，同时两条路径给出完全相等的原始谱损失。取 $c_0=(\sqrt3-1)/2$，令 $\cos\alpha=c_0$，则 $2c_0+2c_0^2-1=0$。等长族的几何转角为 $\alpha=2\arctan(t^2)$，故取 $t^2=\sqrt{(1-c_0)/(1+c_0)}$、$k=\sqrt{2/(1+t^2)}$。这是采用同一对原生门字的实参数制备。另两个本征值为 $\lambda_1=1/\sqrt3$ 和 $\lambda_d=c_0^2>0$。

固定这个 $t$，改变公共增益，在 $u=1.78107925046$ 与 $1.78107925048$ 两端计算 $2D(u)-D(ku)$。用 $200$ 位区间运算代入有限素数和，在前一端得到正值，在后一端得到负值。中间存在一次精确相等，由上面 $W$ 的包围区间知，届时直达延迟 $w=ku$ 满足 $5.8\times10^{-7}<w-W<6.3\times10^{-7}$。所以在该模型中，略调制备与增益，可以同时获得精确的谱读数相等和所有非对角二次标架通道的零均值。实际的转角仍为正，线性及对角二次通道在各自子空间的输入上仍有响应。

## G.4.3 两条腿各自选轴时，什么分布给出最大损失？ {#periodic-ou-axis-cusp-maximum}

`MODEL` 把两根有向单位轴的起点放在一起。两根轴越接近，各自执行等角正转和逆转后的合成越接近恒等。设 $X,Y$ 在球面上按同一分布 $\mu$ 独立抽取，整对操作共用一次抽取的算术自旋，$B_\mu$ 是终点的平均迹读数。小角处，相对旋转角精确为 $\Theta=4\arcsin(|X-Y||\sin(\theta/2)|/2)$。代入[各向同性多重态的尖点展开](#periodic-ou-periodic-so3-extension)可得

$$
D(\mu)=\mathbb E|X-Y|,\qquad
\lim_{\theta\to0}\frac{1-B_\mu(\theta)}{|\theta|\log(1/|\theta|)}
=\frac{A_{\rm P}\kappa}{4}D(\mu).
$$

当 $X=Y$ 时该对贡献为零。对其余弦长，$\Theta/|\theta|$ 一致趋近于 $|X-Y|$，而 $r|\log r|$ 在 $0<r\leq2$ 有界，故可在期望下取极限。

`ARGUED` 在所有独立同分布的选轴方案中，球面均匀分布 $\sigma$ 唯一达到 $D=4/3$。令 $F_{\mu,u}(t)=\Pr(u\cdot X\leq t)$。Stolarsky 球冠恒等式在这里成为

$$
\frac43-D(\mu)=4\int_{S^2}\int_{-1}^1
  \left[F_{\mu,u}(t)-\frac{t+1}{2}\right]^2\,dt\,d\sigma(u).
$$

确实，$\int|u\cdot v|\,d\sigma(u)=|v|/2$。把投影距离写成两点落在阈值不同侧的指标积分，对质量为零的有符号测度 $\mu-\sigma$ 展开平方，即得上式。在均匀分布下，任一投影均匀分布于 $[-1,1]$，从任一定点到随机点的平均弦长均为 $4/3$。取等迫使几乎所有方向的投影分布与均匀球投影一致。特征函数对方向连续，故所有方向均一致，从而 $\mu=\sigma$。这个唯一性描述两次独立选轴的误差读数。[Bilyk, Dai & Matzke](https://arxiv.org/abs/1611.04420)

## G.4.4 哪种原生标架给出最小损失？ {#periodic-ou-native-axis-cusp-minimum}

`ARGUED` 假设轴分布无平均方向且二阶矩各向同性，即 $\mathbb EX=0$ 且 $\mathbb E[XX^\top]=I/3$。从单位坐标立方体的八个顶角中交替取四个方向就得到一个参照分布，它在正四面体的四个顶点各占相同概率。对任意满足上述矩条件的独立轴 $X,Y$，令 $t=X\cdot Y$。于是 $\mathbb Et=0$ 且 $\mathbb Et^2=1/3$，后者来自 $\mathrm{tr}[(I/3)^2]$。利用以下非负余项，

$$
\sqrt{2-2t}-\sqrt{\tfrac83}\,(3v^2-v^4)/2
=\sqrt{\tfrac83}\,v(v-1)^2(v+2)/2,\qquad
v=\sqrt{3(1-t)/4}.
$$

我们有 $\mathbb Ev^2=\mathbb Ev^4=3/4$，故 $D(\mu)\geq\sqrt{3/2}$。取等要求支撑内任意两根轴相同或点积为 $-1/3$。这里可从几乎处处推到整个支撑，因为余项连续且非负。对每个支撑点 $x$，由 $\int x\cdot y\,d\mu(y)=0$ 得 $\mu(\{x\})=1/4$。因此恰有四个等权顶点，正四面体是唯一的取等形状，允许整体旋转。

如果还要求每根轴与其反向等可能，则 $t$ 与 $-t$ 同分布。下式右侧是函数 $s\mapsto\sqrt{1+\sqrt{1-s}}$ 在区间 $[0,1]$ 两端之间的弦，严格凹性给出

$$
\frac{\sqrt{2-2t}+\sqrt{2+2t}}2
=\sqrt{1+\sqrt{1-t^2}}\ \geq\ (1-t^2)\sqrt2+t^2 .
$$

取期望得到 $D(\mu)\geq(1+2\sqrt2)/3$。等号要求 $t^2\in\{0,1\}$，故支撑由彼此正交的无向直线组成。各向同性要求恰好三条，每条总质量 $1/3$，反向对称再将每个方向的质量定为 $1/6$。这正是原生四面体旋转分别作用在体对角线和坐标轴上所给出的两个轨道。它们有相同二阶矩，各自在所指定的分布类中使两腿回返的一阶损失最小。

## G.4.5 两个观察者能通过共用随机标架恢复回返吗？ {#periodic-ou-axis-law-transport}

`MODEL` 允许两条腿共用随机信息，分别按轴分布 $\mu,\nu$ 选轴。设 $\pi$ 是两次选轴的联合分布，$\Pi(\mu,\nu)$ 表示所有保留指定边缘分布的耦合。沿用一对操作共用一个自旋和终点读数的约定。相对转角逐对成立，此时的小角损失满足

$$
\lim_{\theta\to0}\frac{1-B_\pi(\theta)}{|\theta|\log(1/|\theta|)}
=\frac{A_{\rm P}\kappa}{4}\int |x-y|\,d\pi(x,y),\qquad
\min_{\pi\in\Pi(\mu,\nu)}\int |x-y|\,d\pi(x,y)=W_1(\mu,\nu).
$$

这里 $W_1$ 使用球面端点间的欧氏弦长作为输运成本。球面紧且成本连续，最小值可达。它等于零恰在 $\mu=\nu$ 时，此时可逐次取 $Y=X$。在一个指定耦合中，损失系数为零恰在 $Y=X$ 几乎必然时。因而要实现抵消，两个观察者除了使用相同的频率表，还须协调每一次选轴。

`ARGUED` 对 §38.18 的两种原生轨道可直接算出这个代价。让正转腿取四条等权正四面体方向 $(\pm1,\pm1,\pm1)/\sqrt3$（符号积为正），逆转腿取六个等权带符号的坐标轴，二者坐标标架对齐。任一对轴的点积为 $\pm1/\sqrt3$，所以只有两种弦长

$$
d_-=\sqrt{2-2/\sqrt3},\qquad d_+=\sqrt{2+2/\sqrt3}.
$$

给定四面体顶点，均匀选择三个同号坐标方向，就始终得到 $d_-$。每个坐标方向恰与两个顶点同号，故逆转腿仍有要求的均匀边缘分布。总选反号则始终得到 $d_+$。最优、独立与最大损失的几何因子依次为 $d_-$、$(d_-+d_+)/2$ 与 $d_+$。即使任意协调两腿，两种不同轨道仍留下严格为正的一阶系数。

## 一次转动与两次正交转动的钟时标定 {#periodic-ou-direct-orthogonal-calibration}

### 给两段正交轴旋转同一只钟 {#periodic-ou-native-orthogonal-turn-clock}

`MODEL` 用可直接校准的三维标架给“一次与两次”规定一个实验。单段在时间 $T$ 内以恒定角速率转过 $0<\theta\leq\pi$，旋转轴可任选。另一路径保持同样的角速率与总时间，沿垂直坐标轴 $i,j$ 各用一半时间。两条路径都从同一个标架出发，比较终点的相对旋转。这里的正交指两段有向转轴垂直，§38.18 的离散门提供参照轴，段内角度可连续调节。

`ARGUED` 两段合成的四元数实部是 $\cos^2(\theta/4)$，故合成有主角 $\beta$。单段沿合成轴旋转时得到最小相对角 $\delta_{\min}$，任何其他轴由旋转距离的反三角不等式给出同一下界。具体为

$$
\beta(\theta)=2\arccos(\cos^2(\theta/4)),\qquad
\delta_{\min}=\theta-\beta(\theta)
\sim (1-1/\sqrt2)\theta .
$$

因为 $\cos^2(\theta/4)=(1+\cos(\theta/2))/2>\cos(\theta/2)$，每个正角都留下差值。采用全谱泊松制备、无偏谐波舍入及角动量多重态内的等权取样，令 $K$ 为[各向同性多重态读数](#periodic-ou-periodic-so3-extension)。此时 $[1-K(\delta_{\min})]/[\theta\log(1/\theta)]$ 趋于 $(A_{\rm P}\kappa/4)(1-1/\sqrt2)$。几何角差先于任何黎曼零点的选取就已确定。

如果只要求终点一致，给正交两段各分配角 $\alpha$ 并让单段沿合成轴旋转，有

$$
\alpha=2\arccos\sqrt{\cos(\theta/2)},\qquad
q_j(\alpha)q_i(\alpha)=c^2+sc(i+j)-s^2 k,\quad
c=\cos(\alpha/2),\ s=\sin(\alpha/2).
$$

这时 $2\alpha/\theta\to\sqrt2$。固定角速率时，两段共需的时长与单段时长之比也趋于 $\sqrt2$。在 $0<\alpha<\pi$ 内，合成轴为体对角线当且仅当 $\alpha=\pi/2$，此时 $\theta=2\pi/3$。在 $\alpha=\pi$ 时合成轴为坐标轴 $-k$。这些轴重合检验与某个中间角能否由一枚原生离散门施加，分别需要几何和门字的证据。

`ARGUED` 在上述 $\alpha=\pi$ 的端点，等价性可以直接用 §38.18 的地址检验。写 $C_u(q)=u q u^{-1}$，选取左右旋子相同的原生门。下列各条地址从左到右执行，

$$
W_i=(1,33),\qquad W_j=(1,65),\qquad W_k=(1,14).
$$

它们在左右因子中同时给出 $-i,-j,-k$。因此先执行 $W_i$ 后执行 $W_j$，两边的因子都是 $(-j)(-i)=-k$，与 $W_k$ 完全相同。次序颠倒时因子为 $(-i)(-j)=k$。两种次序对每个输入四元数都给出同一个 $C_k(q)$，而能独立追踪单侧旋子符号的观察者可辨别两种次序。枚举八个左右相同的地址，两两组合后，每个坐标轴的半周共轭恰有八组这样的两指令实现。一枚原生门的作用为三阶，因而坐标半周的二阶作用至少需要两枚。

`MODEL` 若每个地址占用同一时长 $\tau>0$，直接执行 $W_k$ 的计数时钟为 $2\tau$，走两段的计数时钟为 $4\tau$。这里给出一次与两次正交轴操作在终点门作用上等价的具体见证。测量单侧提升、指令时长或中间顶点，各自增加了终点作用没有记录的观察量。

`ARGUED` 同一套门还可检验能否同时配平终点与指令钟。在六条线中逐位翻转正负号，使每个左右因子都取逆。对地址 $n$，其逆门地址为 $30030/n$。于是可以比较下列两个四指令程序，

$$
(1,33,1,65),\qquad(1,14,30030,1).
$$

前者先做 $i$ 轴半周再做 $j$ 轴半周，后者先做 $k$ 轴半周再执行一门及其逆门。两者的左右提升均为 $(-k,-k)$，若每指令占时 $\tau$，终点时刻均为 $4\tau$。在后一路径上，最后两个指令可选任一地址和它的逆地址，给出 $64$ 种终点和指令时长相同的有序填充。

采用有理输入 $q=(3+4i)/5$，在 $2\tau$ 时第一条路线的状态仍为 $q$，第二条路线达到 $(3-4i)/5$。二者的实内积为 $-7/25$，即使忽略整体符号，中点的射影距离仍为 $\arccos(7/25)>0$。只记录终态与指令总时长时，两条程序给出相同的读数。记录中点状态即可区分它们。填充给路径加入一次可观测的往返，因此上述计数本身并未给未填充的单条恒速圆弧增加时长。

### 十九点壳能否实现最短提升的同钟比较？ {#periodic-ou-fixed-shell-log-clock-gap}

取[第一章的十九点壳](ch01-behrend-shell-and-frequencies.md#def-ou-ch01-behrend-shell)，半径平方为 $R=867$，保留平方弦长不超过 $804$ 的边。在每条边上选取生成该球面转动的最短旋子，令旋子角 $\alpha$ 等于球心角的一半，并采用时钟 $T(\alpha)=-K\log\cos\alpha$，$K>0$。对保留三角形的直路 $AC$ 和折路 $ABC$，记平方弦长 $AB,BC,AC$ 依次为 $x,y,z$。在这个具体处方下，没有一组三点给出相同时钟。

`ARGUED` 由半角公式 $\cos^2\alpha=1-x/(4R)$，有

$$
\frac{T_{AB}+T_{BC}-T_{AC}}{K}=-\frac12\log r,\qquad
r=\frac{(4R-x)(4R-y)}{4R(4R-z)}.
$$

若 $r=1$，必有 $4R(x+y-z)=xy$，所以 $3\cdot17^2$ 整除 $xy$。在保留的平方弦长中，$17$ 的倍数只有 $68,136,544$，三者都只有一个因子 $17$ 且均不被 $3$ 整除。因此两个弦长必须各贡献一个因子 $17$，其积却缺少因子 $3$。同一整除障碍也排除了壳面球面三角形在 $B$ 处的直角，其条件为 $2R(x+y-z)=xy$。

`CERT` 精确比较给出可测尺度。枚举壳上所有三点，保留三条边均满足弦长界的 $529$ 组，每组依次取各顶点作中点，共 $1587$ 个比较。把上述有理数的 $\max(r,1/r)$ 取最小，得 $868/867$，共 $6$ 组取到，故最小绝对钟差为 $(K/2)\log(868/867)$。一组坐标是 $A=(1,5,29), B=(13,13,23), C=(17,7,23)$，对应 $(x,y,z)=(244,52,296)$。这个偏差量化了在固定离散壳、最短提升与给定计时律下寻找同钟路线的限制。
