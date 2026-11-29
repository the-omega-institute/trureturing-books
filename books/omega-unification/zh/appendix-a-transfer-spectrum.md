# 有限温转移谱的辨识与误差 {#sec-ou-appa-transfer-spectrum}

这里从[共同重质量证书的六极点合成中心](appendix-a-core-replay-certificates.md#sec-ou-appa-common-heavy-masses)出发，说明固定时间转移矩阵及两局域源时，可以从哪些读数恢复谱线、跃迁端点与相对能级。

**从时间转移到可辨识的谱线（手工推导）。** 若已给定正定厄米转移矩阵 $T$、周期 $N$ 个时间层、格距 $a>0$ 及两局域源算符 $J_i$，记 $Z=\operatorname{tr}T^N$、$C_{ij}(n)=Z^{-1}\operatorname{tr}(T^{N-n}J_iT^nJ_j^\dagger)$。反射偶部取 $R(k)=\sum_{n=0}^{N-1}\cos(2\pi kn/N)C(n)$，对应 $x_k=2[1-\cos(2\pi k/N)]/a^2$。在转移本征基中，设 $p_l=\lambda_l^N/Z$，$v_{lm}=((J_1)_{lm},(J_2)_{lm})^{\mathsf T}$。每对 $\lambda_l>\lambda_m$ 给出 $z=\lambda_m/\lambda_l$ 及

$$
\begin{aligned}
t_{lm}&=\frac{(1-z)^2}{a^2z},\\
W_{lm}&=\frac{(p_l-p_m)(z^{-1}-z)}{2a^2}
       (v_{lm}v_{lm}^*+v_{ml}v_{ml}^*)\succeq0.
\end{aligned}
$$

同一极点的矩阵权相加。对有序跃迁作有限几何求和，再平均正负频率，利用 $(1-z\cos\omega)/(1-2z\cos\omega+z^2)=1/2+(1-z^2)/[2(1-2z\cos\omega+z^2)]$，得到非零频率上的 $R(k)=[C(0)-C(N)]/2+\sum W_{lm}/(t_{lm}+x_k)$。等时两种次序的平均消去这个常数，原作用中的额外局域源 Hessian 还须单独确定。零频额外含等能级块的 $N\sum_{\lambda_l=\lambda_m}p_l v_{lm}v_{lm}^*$，取连通响应时再减去热均值的外积乘 $N$。在已有微观转移矩阵时，还能直接计算有限裸权

$$
\sum_{\lambda_l>\lambda_m}W_{lm}
=\frac{C(-1)-C(1)+C(N+1)-C(N-1)}{2a^2}.
$$

两侧对每对有序跃迁展开即相等，简并块自动抵消。式中的负时间和超周期时间须用实际逆幂计算。该普通周期热迹推导覆盖复源及简并能级。[离散热迹恒等式与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255612132)

在这一合成中心，两个轻极点与四个重极点的平方共为 $t_i=2,3,8,9,21/2,14$。若连轻留数也未知，可对正半线上的整个有限半正定矩阵谱测度 $d\mu$ 作动量差商，用 $d\nu=d\mu/\prod_{j=1}^m(t+x_j)$ 提取零至 $m-3$ 阶矩。将中心每条实秩一留数写成 $b_i g_i^*g_i$，其中 $b_i>0$，源行 $g_i$ 的首个非零分量归一为一。令 $G$ 收集六行，$T_0=\operatorname{diag}(t_i)$。求值矩阵 $V=[G,T_0G,T_0^2G]$ 的行列式为 $41852695981515930425/9183216112116451794$。故有唯一首一三次矩阵多项式 $P(t)$ 满足 $g_iP(t_i)=0$，且 $\det P(t)=\prod_i(t-t_i)$。九档不同的正动量确定直至六阶矩，因而确定 $\int P^*d\nu P=0$。正性把谱支撑限制于六个根，前六个矩的 Vandermonde 方程确定全部权，任两档再确定仿射接触。

八档已能固定六维空间中由两源及其一、二次乘法生成的内积和乘法压缩。对第九档 $c>0$，取二次列多项式 $f$，在中心满足 $g_i(t_i+c)f(t_i)=g_i u$。第九档归一 Stieltjes 函数之差在源 $u$ 上恰等于

$$
\int\frac{[u-(t+c)f(t)]^*d\nu(t)[u-(t+c)f(t)]}{t+c}\ge0.
$$

展开后除原 Stieltjes 项外仅含前六个矩，这正是《OMEGA 数学》§12.3 有理 Gram 配方在矩空间中的用法。乘回已知因子 $\prod_{j=1}^8(c-x_j)$，便得到重拟合接触后的第九档原始响应差。故第九档只测迹也足以迫使整个差为零。八档本身仍容许正自伴扩张。在八档中心归一权的对角度量 $W$ 中，取 $v$ 垂直于 $[G,T_0G]$ 的列，向乘法矩阵增添一维，取交叉块 $v,v^*W$ 和末对角 $1+v^*WT_0^{-1}v$。舒尔补给出正定性，观测方向走到新增维并返回至少需六步，故零至五阶矩保持。第九档的归一 Stieltjes 差为正倍数的 $zz^*$，$z=G^*W(T_0+c)^{-1}v$。由 $V$ 可逆，二维许用 $v$ 空间到 $z$ 为同构，可以让任一指定纯源看不到差异。周期 $N=18$、$a=1/4$ 已提供九个不同的正动量 $x_k=32[1-\cos(\pi k/9)]$。在只用非零时间动量的这个中心实验中，前八档测矩阵、第九档测迹便可识别六组权及接触，而 $N\le17$ 仍存在不同正谱的精确完成。[六条谱线、矩空间与扩张的有理核验](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255692793) · [《OMEGA 数学》的舒尔配方](https://github.com/the-omega-institute/trureturing-books/blob/caec051cd203c35c509501348c144ebdd8411b47/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#ex-ch12-schur-worked)

这个谱的转移能级数也有独立约束。格距 $a=1/4$ 时，六个比值 $z_t=(32+t-\sqrt{t(t+64)})/32$ 乘法独立。比如 $z_8=1/2$，其余五个判别式的平方类各有独有奇赋值素因子 $11,67,73,149,13$。合成二次域中可逐个改变根号符号，将对应比值送到其倒数。对任意整数幂积等于一的关系施加这一共轭，便逐个迫使指数为零。为每条已分辨谱线选出一对产生它的能级，以能级为顶点、跃迁为边。任何回路都给出比值乘积关系，六条边因此构成森林，至少要七个不同的转移本征值。取本征值 $1,z_{t_1},\ldots,z_{t_6}$，两源只连接公共本征态与其余六态，按正热因子缩放即可实现本例六个秩一留数，达到七级下界。

若六个平方极点只能独立确定在 $[t_i-e,t_i+e]$，令 $g_a(t)=2\operatorname{arsinh}(a\sqrt t/2)$。至多六个能级的图必须出现一个有向简单回路，故存在符号 $r_i\in\{-1,0,1\}$、至少三个非零，使 $\sum_i r_i g_a(u_i)=0$。整体反向归一后，长度三至六的候选数为 $60,105,90,31$。函数单调，带符号和在箱上的最小、最大值由各端点取得。固定 $a=1/4$，对全部 $286$ 种候选作有向区间检验，首次可闭合的回路是 $r=(-1,1,-1,1,1,-1)$。其阈值由

$$
\sum_i r_i g_a(t_i-r_i e_*)=0
$$

唯一确定，且 $0.0112101683337203903358608631<e_*<0.0112101683337203903358608632$。在等号处沿前五步作带符号能隙的累加，连同初点零得到六个互异的顶点，第六步精确回到零。平移后取指数可实现六个正转移本征值，缩放选定边的源元又可实现六个给定秩一权。下阈值内原七级星形仍可取。若共同格距在 $[0.2475,0.2525]$ 变化，首次闭合阈值由格距下端达到，介于 $0.01084850956540$ 与 $0.01084850956545$。这些阈值约束的是已分辨的极点平方误差。应用于原生圆弧场，还需由主配分函数给出正定转移矩阵、实际源响应、谱权和接触约定，并解释热能级差与物理粒子质量的关系。[回路阈值及格距标定的两套证书](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7255779774)

**周期加倍后的跃迁端点（手工推导）。** 若这个六谱线模型恰有七个不同的转移本征值，保持同一 $T$、格距和源，把周期从 $N=18$ 加倍到 $36$，就能从留数重建每条谱线的两个端点。六条选定的边在七个顶点上组成一棵树。假如另一对能级也给出 $z_t$，沿树上连接它们的唯一路径相乘便得一个带符号的比值乘积。乘法独立性迫使这条路径只含原来标为 $t$ 的边。能级内部的简并仍可使同一条边有多个源矩阵元。

令 $Z_n=\operatorname{tr}T^n$，$w_t(n)=\operatorname{tr}W_t(n)>0$。对于端点 $\lambda_u>\lambda_v=z_t\lambda_u$，热迹公式给出 $w_t(n)=b_t(\lambda_u^n-\lambda_v^n)/Z_n$，其中 $b_t>0$ 由格距、比值和固定源在这两个本征空间之间的矩阵元给定。平方差分解给出

$$
U_t=\frac{w_t(2N)}{(1+z_t^N)w_t(N)}
    =\frac{Z_N}{Z_{2N}}\lambda_u^N,\qquad
L_t=z_t^N U_t=\frac{Z_N}{Z_{2N}}\lambda_v^N .
$$

所有端点共用同一个正因子。将相等的端点读数并在一起，即恢复带谱线标签的树。每个读数除以最大值再取 $N$ 次方根，即得相对转移本征值。第二个周期的六个极点已由第一段数据给定。任选八档不同的正动量测迹即可确定六个留数迹和两项仿射接触，因为两个拟合的差乘以 $\prod_t(x+t)$ 后至多七次，在八点为零。

例如，以 $1$ 为公共上端点的星形和从 $1$ 起依次乘入 $z_8,z_2$ 及其余四个比值的链形，都能通过逐边缩放各自的源矩阵元匹配 $18$ 层的留数。每个模型内部固定其源再测 $36$ 层，星形给出 $U_2/U_8=1$，链形给出 $2^{-18}$。七级假设限定了这项重建的范围。将 $T$ 换成 $T\otimes S$、源换成 $J_i\otimes I$ 时，每个周期的正规化热迹中 $\operatorname{tr}S^n$ 都约掉，附加的正定转移因子 $S$ 可以增加系统的能级数。

固定上述精确极点，若两个周期的留数迹各有至多 $\varepsilon<1$ 的相对误差，则 $\widehat U_t/U_t$ 和 $\widehat L_t/L_t$ 都在 $[(1-\varepsilon)/(1+\varepsilon),(1+\varepsilon)/(1-\varepsilon)]$ 内。对端点读数取对数后除以 $N$，误差上界为

$$
E=\frac{1}{N}\log\frac{1+\varepsilon}{1-\varepsilon}.
$$

同一能级的任意两次读数相差至多 $2E$。将十二个读数排序，在每个大于 $2E$ 的相邻间隔处切开。每个能级的全部读数必落在同一组。若恰切成七组，七级假设保证每组只对应一个能级，谱线标签随各端点归组而恢复。若真实最小对数谱隙大于 $4E$，不同能级的任意两次读数至少相隔真实谱隙减去 $2E$，所以此程序必给出七组。

第二周期的原始迹读数也有直接的误差预算。令 $D(x)=\prod_t(x+t)$，用八个不同节点 $x_j$ 的 Lagrange 基 $\ell_j(x)$ 插值分子 $D(x)R_{\mathrm{tr}}(x)$，其中 $R_{\mathrm{tr}}$ 为响应的迹。因 $w_t(2N)$ 等于该分子在 $-t$ 的值除以 $D'(-t)$，节点读数的绝对误差界 $\eta_j$ 导致

$$
|\widehat w_t(2N)-w_t(2N)|
 \le \frac{\sum_j |D(x_j)\ell_j(-t)|\eta_j}{|D'(-t)|}.
$$

这个界让动量采样位置对端点重建精度的影响可直接核算。第一周期的留数误差需另行界定，同一相对误差预算须覆盖两个周期。

**六条谱线共用的八档采样（手工推导与区间证书）。** 在 $36$ 层和 $a=1/4$ 时，候选动量变量为 $x_k=32[1-\cos(k\pi/18)]$，$1\le k\le18$。若每档迹读数可独立出现绝对值不超过 $\eta$ 的误差，则在固定六极点、接触项可为任意仿射函数的插值模型中，八档 $k=1,2,3,4,6,8,13,18$ 同时达到每条谱线留数迹的最小最坏误差。即使读取全部十八档，该误差下界仍成立。

按升序记这八档为 $y_r$，用它们的 Lagrange 基构造七次以下的多项式

$$
q_*(x)=\sum_{r=1}^8(-1)^{r-1}D(y_r)\ell_r(x).
$$

在所选节点上，$q_*(y_r)/D(y_r)=(-1)^{r-1}$。其余十档上 $|q_*(x_k)/D(x_k)|<997/1000$。复算可用 Machin 公式、各反正切级数的前 $34$ 项与首个省略项夹住 $\pi$，用余弦级数前 $30$ 项、首个省略项和余弦的 $1$-Lipschitz 界夹住 $x_k$，并对 Lagrange 式逐次作分母为 $10^{34}$ 的有理外舍入。未选档中最大的上界出现在 $k=12$。

设分子为 $p(x)=D(x)R_{\mathrm{tr}}(x)$。两个候选分子 $p_0\pm\eta q_*$ 可以在全部十八档给出同一组带误差读数 $p_0(x_k)/D(x_k)$。任意估计在极点 $-t$ 处的留数迹最坏误差因此至少为 $\eta |q_*(-t)|/|D'(-t)|$。取正留数足够大的基准 $p_0$ 时，两候选仍有正留数。由于 $-t$ 位于所有采样点左侧，$\ell_r(-t)$ 的符号恰好交替，八档插值的误差上界等于这个下界，且同一组节点对六个极点同时取等。

若已测全部十八档，但已知其中一档 $h$ 的记录丢失，哪一档最值得补测？记上述八档为 $A$。当 $h$ 在 $A$ 之外时，原估计仍可用，两组候选在余下各档也仍可给出相同读数，故六条线的锐误差均保持原值。当 $h$ 在 $A$ 内时，从 $A$ 去掉缺档后按下表调整，得到八档集合 $S$。

| 缺档 $h$ | 另行去掉 | 补入 |
|---|---|---|
| 1、2、3 或 4 | 8 | 5、9 |
| 6 | 无 | 5 |
| 8 | 无 | 9 |
| 13 | 无 | 12 |
| 18 | 13 | 12、17 |

把交错插值多项式改在 $S$ 上构造，记为 $q_S$。区间计算给出每种情形余下九个非插值档均满足 $|q_S(x_k)/D(x_k)|<0.99$。因此同一对候选给出锐误差 $\eta |q_S(-t)/D'(-t)|$。当 $\eta>0$ 时，缺第 1 档对六条线都最不利，第 2 档均居其次。按 $t=2,3,8,9,21/2,14$ 排列，缺第 1 档时相对完整网格的误差倍数依次约为 $12.437603,9.619112,5.330594,5.000937,4.614497,4.012235$。[逐档区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3102#issuecomment-7257415003)

## 十九站四次作用的静态源标定 {#sec-ou-appa-quartic-static-exchange}

在第 $11431$ 个正零点处取电荷为五的十九站磁拉普拉斯 $H$。用复标量场 $\phi_n\in\mathbb C^{19}$，取固定时间步长 $h=1/4$ 和周期 $\phi_N=\phi_0$。给每站加入相同强度的四次势，作用为
$$
S=h\sum_{n=0}^{N-1}\left[\left\|\frac{\phi_{n+1}-\phi_n}{h}\right\|^2
+\phi_n^*H\phi_n+\lambda\sum_j|\phi_{nj}|^4\right],\qquad \lambda\ge0.
$$
令 $\Phi_N=\sqrt{h/N}\sum_n\phi_n$，极点源为 $p=e_{14}$，均匀参考源为 $u=e_0+e_3+e_4$。记 $C_{N,\lambda}=\mathbb E[(p^*\Phi_N)\overline{u^*\Phi_N}]$。共同相位对称使两源均值为零，因此这是连通交换。

指定路径源为 $J(w)=we_0+(1-w)(qe_3+\bar q e_4)/2$，其中 $w$ 为实数，$q=((-83+13i\sqrt3)/86)^5$。将它在三重轮换下取平均，得到 $(1-\operatorname{Re}q)(w-w_0)u/3$，其中 $w_0=-\operatorname{Re}q/(1-\operatorname{Re}q)=71672243/365689129$。极点源和作用均保持轮换，所以扣除直接接触后的静态交换是该实系数乘 $C_{N,\lambda}$。[固定空间核与路径源](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7256686057)

手工推导和区间计算给出对所有整数 $N\ge64$ 成立的严格界
$$
\operatorname{Re}C_{N,\lambda}>
\begin{cases}
0.0026030,&0\le\lambda\le10,\\
0.02822\,h/\lambda,&10\le\lambda\le20,\\
0.01896\,h/\lambda,&\lambda\ge20.
\end{cases}
$$
在弱耦合段，令 $v_j^0$ 为 $64$ 层自由场的单层方差。凸四次势与 Brascamp–Lieb 界把有相互作用的协方差压在自由协方差之下。反向估计来自分部积分。全场实坐标 $X$ 和作用梯度的协方差是单位阵，梯度自身的协方差是平均 Hessian。对联合 Gram 作 Schur 补，再投影时间零模，得到
$$
L=\big(H+40\operatorname{diag}(v^0)\big)^{-1}
\preceq\mathbb E[\Phi_N\Phi_N^*]\preceq H^{-1}=G .
$$
对 $0\preceq E\preceq G-L$，写 $E=(G-L)^{1/2}T(G-L)^{1/2}$，其中 $0\preceq T\preceq I$。最小的 $\operatorname{Re}(p^*Eu)$ 由相应厄米外积的负特征空间取得。这样便能从矩阵序中提取交叉实部的下界。[《OMEGA 数学》的 Gram 与舒尔正性](https://github.com/the-omega-institute/trureturing-books/blob/caec051cd203c35c509501348c144ebdd8411b47/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#sec-ch12-lagrange-schur-positivity) · [弱耦合复算](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7257162463)

对中、强耦合，复场分部积分把交换展开为带磁相位的路径和。同一时空站被访问多次时，按访问次数迭代单站尾积分。保留一组实部为正的路径，另给所有负贡献统一上界。用于控制单站方差的时间平均可按空间谱分解成标量项。若 $a>b>0$，令 $\rho=b/(a+\sqrt{a^2-b^2})$，则
$$
\frac1N\sum_{k=0}^{N-1}\frac{1}{a-b\cos(2\pi k/N)}
=\frac{1+\rho^N}{(1-\rho^N)\sqrt{a^2-b^2}}.
$$
右端随 $N$ 递减，故 $64$ 层的自由方差上界和绝对路径对角上界都可沿用。保留的有限时间路径在所有 $N\ge64$ 上有相同的访问计数。负贡献的界使用时间零模，因此也与 $N$ 无关。[中耦合路径计数](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7257162463) · [强耦合界](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7257111806) · [任意长周期的复算](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7257214427)

固定 $\lambda$ 时，一步时间转移是高斯热核两侧乘以半层势的权重。它是严格保正的非负迹类算子，最大本征值单重且隔离。将热迹中的归一转移幂分成基态投影与其余部分。含一个基态投影的项按几何级数收敛，两端均激发的总贡献随 $N$ 消失，故静态交换有零温极限。上式各数值界都有严格余量，并传到该极限。在固定 $h=1/4$ 下，三条极点直连边给出 $\lambda C_{N,\lambda}\to3h/\pi$，对所有 $N\ge64$ 一致，因而也适用于零温。在连续时间的零温极限中，强耦合缩放另给出 $\lambda^{-4/3}$ 首项，整个耦合轴的连续时间正性仍开放。将这里单独指定的插入和直接接触从物理配分函数导出也是第三问的一项条件。[零温极限与一致首项](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7257214427) · [连续时间缩放](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7257275933)
