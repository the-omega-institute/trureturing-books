# A.14 十九站高斯壳的键流与通量反演

## 十九站高斯壳的键流与通量反演 {#shell-sec-ou-appa-shell-flux-current}

沿用第 $11431$ 个正零点的荷五空间核 $H$，并在 $135$ 条定向边上分别增加实角 $\xi_e$。角度以荷五核中的相位弧度计，边的非对角元模长为一。时间采用连续复高斯作用，写 $F_\beta=-\beta^{-1}\log Z$，在零温用基态能量。实键流 $j_\beta=\nabla F_\beta$ 由自由能定义。令 $B$ 是边乘站点的有向关联矩阵。站点重相位对应 $\xi\mapsto\xi+B\theta$，自由能不变，于是 $B^Tj_\beta=0$。用 $S=\ker B^T$ 中的角向量表示局部规范类。

**缺边读数的精确界。** 令 $D$ 为 $B$ 删去一个站点列后的矩阵。$Q=D(D^TD)^{-1}D^T$ 是割空间的正交投影，$I-Q$ 投影到 $S$。若 $F$ 为缺失边集、$M$ 为保留坐标的限制，则在本壳的单边和双边缺失情形有
$$
\min_{j\in S,\ \|j\|_2=1}\|Mj\|_2^2=\lambda_{\min}(Q_{FF}).
$$
确实，缺失坐标限制在 $S$ 上的算子范数平方是 $\lambda_{\max}((I-Q)_{FF})$，其余坐标承载余下的范数。由完全图的拉普拉斯上界 $B^TB\preceq19I$，在常数的正交补上取逆给出 $Q_{FF}\succeq B_F B_F^T/19$。单边的关联向量平方范数是 $2$，两条相邻边的 Gram 特征值为 $1,3$，不相邻时为 $2,2$。因此单边、双边的最小可见范数平方分别至少为 $2/19,1/19$。有理计算在单边 $(6,7)$、双边集合 $\{(0,6),(0,7)\}$ 取得等号，沿用零起算站点编号。最小二乘恢复的最坏误差放大分别恰为 $\sqrt{19/2}$ 和 $\sqrt{19}$。缺边集为森林时反复剥叶会消去其中的守恒流，有环时沿环流动则能隐去整个非零电流。三条缺边导致失效的集合恰为本壳的 $529$ 个三角形。[固定边集与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7258913108) · [《OMEGA 数学》的 Gram 与舒尔消元](https://github.com/the-omega-institute/trureturing-books/blob/caec051cd203c35c509501348c144ebdd8411b47/books/omega-math/zh/ch12-algebraic-extensions-and-schur-positivity.md#sec-ch12-lagrange-schur-positivity)

**缺三条与四条键（CERT）。** 在三条缺失键组成的森林中，由与其余各站均相邻的四个站点 $6,7,8,14$ 支撑的十二条四顶点路径满足 $\lambda_{\min}(Q_{FF})=(2-\sqrt2)/19$。其余三键森林的最小特征值均严格大于该值。路径的关联 Gram 矩阵本身的最小特征值为 $2-\sqrt2$。投影界取等时，对应顶点向量沿补图的每条边取相同值。路径上的四个分量互异且非零，因此这四个站点必须与其余各站均相邻。$400{,}995$ 个三键集合中有 $400{,}466$ 个森林。四键失效集合包括 $69{,}828$ 个三角形加一键的集合与 $5{,}025$ 个四边形，共 $74{,}853$ 个。

**有限角度的反演。** 取 $x,y\in S$，$\|x\|_2,\|y\|_2\le10^{-5}$，且 $x\ne y$。对同一 $\beta>0$ 或同在零温，解析估计和区间复算给出
$$
\|M(j_\beta(y)-j_\beta(x))\|_2
 > 5.118\times10^{-6}\|y-x\|_2
$$
其中 $M$ 可以略去任意两条已知位置的边。在原点，把 $18$ 条辐边角固定为零，得到 $117$ 阶树规范 Hessian $K_T$。将全角送入树规范的矩阵 $C$ 含有单位列块，所以 $CC^T\succeq I$。全角 Hessian 为 $C^T K_T C$，其在 $S$ 上的逆范数至多为 $\|K_T^{-1}\|_{\mathrm{op}}$。这一步依靠逆范数，兼容正负曲率。

在角球内，$\|H(\xi)-H(0)\|_{\mathrm{op}}\le\sqrt{2}\|\xi\|_2$，故空间特征值统一大于 $m=1.9$。对单位角方向，空间核的一阶和混合二阶插入的 Frobenius 范数都至多为 $\sqrt{2}$，三阶插入的迹范数至多为 $2$。对每一 Matsubara 频率写 $r=m+(2\pi n/\beta)^2$。对数行列式的三次角导数由一项三阶插入、三项一阶与二阶乘积和两项三重乘积组成，范数合计至多 $2/r+6/r^2+4\sqrt{2}/r^3$。将这个界按 $\beta^{-1}$ 求和得到 Hessian 的 Lipschitz 常数
$$
L(\beta)=\left(2+\frac6m+\frac{4\sqrt2}{m^2}\right)
\frac{\coth(\beta\sqrt m/2)}{2\sqrt m}.
$$
零温由频率积分给出同式极限。在线段上积分 Hessian，键流差与原点 Hessian 作用在 $y-x$ 上的差距至多为 $10^{-5}L(\beta)\|y-x\|_2$。中温的 $32$ 个区间逐片扣除该余量，高温对 $\beta K_T$ 扣除相应缩放后的余量，低温用基态间隙扣除热误差和角度余量。三段合计得到完整键流割线下界 $2.2312\times10^{-5}\|y-x\|_2$。键流差也属 $S$，双缺边估计再乘 $1/\sqrt{19}$ 即给所示下界。该反演以给定温度和指定高斯核为条件。相互作用下的曲率控制仍待建立。[全温区原点间隙](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7258767240) · [有限角导数界和区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7258925234)

**温度与相互作用也未知时。** 沿用第 $11431$ 枚正零点的连续时间空间核，取动能算子 $-\Delta/4$，加入共同的逐站势 $\lambda\sum_j|\phi_j|^4$，其中 $\lambda\ge0$。记 $A=\sum_j\langle|\phi_j|^2\rangle$，$E=\partial_\beta(\beta F_\beta)$。在 $117$ 条独立树规范键流之外，只补测 $A$ 时，即使已知 $\lambda=0$，也会在逆温 $3.29736434284<\beta<3.29736434296$ 附近失去局部唯一性。当地的高斯等流曲线中，$A$ 有严格极小值。改测 $E$ 后，高斯模型在原角背景的每个有限 $\beta>0$ 都局部可辨。令 $a_i$ 为 $H$ 的特征值，$g_i=\coth(\beta\sqrt{a_i}/2)/(2\sqrt{a_i})$，$b_i=\partial_\beta g_i<0$，$U_{ei}=(\partial_{\xi_e}H)_{ii}$ 在 $H$ 的本征基中取值。消去角速度后，等流能量导数为
$$
E_{\beta|j}=\sum_i b_i\big[2a_i-(U^T K_T^{-1}U(g+\beta b))_i\big].
$$
括号内每个模态系数在整个有限温区均大于 $1.54625$，因此等流能量严格下降。[振幅极小值](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7259004413) · [全温区等流能量证书](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7259068525)

若 $\lambda$ 也未知，则同时读 $A$ 和 $E$。在 $\lambda=0$，自由能的耦合右导数由复高斯四阶矩给出，$W_4=2\sum_i[g_\beta(H)_{ii}]^2$，其中对角元取在站点基下，$g_\beta(a)=\coth(\beta\sqrt a/2)/(2\sqrt a)$。耦合列的三块分别是 $\nabla_\xi W_4$、$\partial_h W_4$、$W_4+\beta\partial_\beta W_4$，其中 $h$ 是加到空间核上的统一对角源。把完整雅可比的角块 $K_T$ 消去，记剩余两行 $A,E$ 与两列 $\beta,\lambda$ 组成的舒尔补为 $J_2$。在第 $11431$ 枚背景，$\det J_2<0$ 对每个有限 $\beta>0$ 成立。区间证书在高温侧缩放行列后用 Matsubara 级数包围，在中温以 $126$ 个闭区间和 Taylor 余项验证预条件矩阵可逆，在低温从 $\beta=12$ 起用谱频率的指数尾界。因 $E_{\beta|j}<0$，固定键流与能量时剩余导数 $A_{\lambda|j,E}=-\det J_2/E_{\beta|j}$ 严格为负。有限逆温下，正定高斯环路的有限矩控制这些读数的导数，使它们连续延伸到 $\lambda=0$。在每个边界点附近，将读数差沿参数线段积分，可把非线性余量控制在该点雅可比最小奇异值以下。因此原角高斯边界的每一点都有一个相对邻域，联合读数在其中唯一确定通量、逆温和非负耦合。[全雅可比的书面推导与区间程序](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7259329150)

第 $45$ 枚正零点在同一图、动能和逐站势下出现秩降。原角高斯边界在 $2.82237672<\beta_c<2.82237697$ 内有唯一的临界点，联合雅可比的秩为 $118$，而 $K_T$ 仍可逆且等流能量斜率非零。故在当地可用 $(j,E,\lambda)$ 作坐标。记 $y_c=(j_c,E_c)$ 为临界读数。在固定 $y_c$ 后，$A$ 的耦合一阶右导数为零，二阶右导数在 $(12.84490,12.84491)$ 内。因此临界读数组本身在物理半邻域内只有高斯边界解。若取原角高斯背景上略小于 $\beta_c$ 的逆温来设定 $(j,E)$，则 $A_{\lambda|j,E}$ 在零耦合处为负，且在一个小的正耦合处穿过零。极小值上方的相近振幅读数有两个严格正的耦合解。这样，任意靠近临界背景都存在两组参数给出相同的全部 $119$ 个读数。第 $11431$ 枚背景的单射邻域随逆温而定。原生重子流与接触项仍需从主配分函数确定。[秩降证书](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7259329150) · [固定键流与能量的二阶耦合响应](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7259420207)

### 逐站四次耦合的连通四阶读数 {#shell-sec-ou-appa-shell-site-cumulants}

在同一连续时间模型中把共同势换成 $\sum_j\lambda_j|z_j|^4$，各 $\lambda_j\ge0$ 独立。等时连通四阶矩 $C_i=\langle |z_i|^4\rangle-2\langle|z_i|^2\rangle^2$ 在高斯边界对所有通量和逆温都为零。令 $G(u)=g_u(\sqrt H)$ 为双时间传播子，其中 $g_u(s)=(e^{-su}+e^{-s(\beta-u)})/[2s(1-e^{-s\beta})]$，$0\le u\le\beta$。在 $\lambda_j=0$ 从稳定侧对第 $j$ 个站势求导，等于插入一次时间积分的四次项并取负协方差。连通减项消去只用两条传播线连接两时刻的配对，余下四条线全部跨越两时刻，共有 $2!2!$ 种配对。因此

$$
-\left.\partial_{\lambda_j} C_i\right|_{\lambda=0^+}=Q_{ij}
=4\int_0^\beta |G_{ij}(u)|^4\,du .
$$

将站点基 $e_i$ 等距嵌入为 $e_i^{\otimes4}$。矩阵 $[|G_{ij}(u)|^4]$ 是 $G(u)\otimes\overline{G(u)}\otimes G(u)\otimes\overline{G(u)}$ 在该子空间上的压缩，最小特征值至少为 $g_u(S)^4$，其中 $S=\sqrt{\lambda_{\max}(H)}$。这里 $g_u(s)$ 随 $s>0$ 递减。仅保留 $(e^{-Su}+e^{-S(\beta-u)})^4$ 中两个纯四次项并积分，得到

$$
Q\succeq \frac{1-e^{-4S\beta}}{8S^5(1-e^{-S\beta})^4}I
\succ \frac{1}{8S^5}I .
$$

十九站无权磁拉普拉斯的最大度为 $18$，故 $S\le6$。对该图上任意正定的无权磁拉普拉斯与有限正逆温，$Q$ 的最小特征值均大于 $1/62208$。连通矩的角度与温度导数在高斯边界为零，所以联合雅可比呈分块上三角，对角块是上文的键流与能量块和 $-Q$。第 $11431$ 枚的原角背景在每个有限正逆温，以及第 $45$ 枚的临界背景，前一块均可逆。稳定侧的热导数连续到高斯边界，在足够小的凸相对邻域内沿线段积分即可得联合读数的局部单射。温度一致的下界只用于四次响应块，完整反演的条件随背景和逆温而变。[书面推导、固定几何与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7259579162)

若每站的裸势为 $a_j|z_j|^4+b_j|z_j|^6$，仅测四阶矩会混淆两种耦合。再测同站的六阶连通矩即可区分它们。记 $m_k=\langle |z_i|^{2k}\rangle$，由圆对称性，$C_{6,i}=m_3-9m_1m_2+12m_1^3$。固定 $H\succ0$ 与有限 $\beta>0$，令 $D=\operatorname{diag}(G_{jj}(0))$。在高斯边界从非负耦合一侧求导，得到

$$
\begin{aligned}
\delta C_4&=-Q(\delta a+9D\,\delta b),\\
\delta C_6&=-R\,\delta b,\qquad R_{ij}=36\int_0^\beta |G_{ij}(u)|^6\,du .
\end{aligned}
$$

六次插入对四条外线有贡献时，余下的一对场在插入站收缩为 $D_{jj}$，这对场有 $3^2$ 种选法。六条外线全部连接插入时则有 $(3!)^2$ 种配对，四次插入无法提供六条线。与四次情形一样，把三个 $G\otimes\overline G$ 的张量积压缩到同站坐标，得到 $R\succeq36I\int_0^\beta g_u(S)^6\,du$。保留两个纯指数项并积分即得 $\lambda_{\min}(R)>3/(16S^7)$。取 $H=S^2I_{19}$ 并令 $\beta\to\infty$，两个端点各贡献此常数的一半，故这个温度一致的下界在全体正定核上是锐的。先由六阶读数解出 $\delta b$，再由四阶读数解出 $\delta a$，就能辨识全部 $38$ 个耦合的一阶变化。[逐站六次响应推导](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7260261434)

要从有限次测量区分这两种耦合，还须知道连通矩的抽样误差。取 $M\ge3$ 张独立同分布的十九站等时快照。在每站令 $X=|z|^2$，用 $U(p_1,\ldots,p_k)$ 表示在互异快照编号的所有有序组上对 $X_{n_1}^{p_1}\cdots X_{n_k}^{p_k}$ 取平均。由快照独立性，$A=U(2)-2U(1,1)$ 和 $B=U(3)-9U(2,1)+12U(1,1,1)$ 分别无偏估计四阶与六阶连通矩。在中心化、联合圆对称的复高斯边界，手工推导给出

$$
\begin{aligned}
\operatorname{Cov}(A_i,A_j)&=\frac{4(M+1)}{M(M-1)}\,|G_{ij}(0)|^4,\\
\operatorname{Cov}(A_i,B_j)&=0,\\
\operatorname{Cov}(B_i,B_j)&=\frac{36(M+2)(M+4)}{M(M-1)(M-2)}\,|G_{ij}(0)|^6 .
\end{aligned}
$$

按各快照上的 Wick 次数展开时，只有快照集合相同且逐个次数匹配的两项才有非零内积。六阶估计量分别含有次数分拆 $3$、$2+1$ 和 $1+1+1$，对协方差系数的贡献依次为 $36/M$、$162/\binom{M}{2}$ 和 $144/\binom{M}{3}$。四阶估计量的总次数为二，故交叉块为零。反演裸耦合时，两种误差又通过 $9D$ 混合。固定 $H,\beta$，令 $V_6=R^{-1}\operatorname{Cov}(B)R^{-1}$，则无约束线性估计满足 $\operatorname{Cov}(\widehat a,\widehat b)=-9DV_6$。时间相关的快照或有限耦合下的采样需要相应的联合矩。[有限样本推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7260654098)

**高阶连通响应（ARGUED）。** 按连通阶数排列时，高斯耦合雅可比的相反数在对角块下方为零。在有限的 $\beta>0$ 下，对角块为 $Q^{(2k)}_{ij}=(k!)^2\int_0^\beta |G_{ij}(u)|^{2k}\,du$，首个上对角块为 $(k+1)^2Q^{(2k)}D$。本段用 $D=\mathrm{diag}(G_{jj}(0))$ 表示等时协方差的对角矩阵，前面的图论计算则用同一字母表示接地关联矩阵。取 $S=\sqrt{\lambda_{\max}(H)}$，张量压缩给出温度一致的锐界 $Q^{(2k)}\succ k!(k-1)!I/(2^{2k}S^{2k+1})$。取独立同分布的正规复高斯快照，对所考虑的每个阶数 $k\ge2$ 都要求 $M\ge k$。用互异快照下标构造的无偏连通估计量在不同阶之间的协方差为零。同阶协方差为 $\gamma_k(M)|G_{ij}(0)|^{2k}$。当 $k=4$ 时，系数为 $\gamma_4(M)=576(M^3+28M^2+129M+198)/(M)_4$，其中 $(M)_4$ 是下降阶乘。

快照之间的相关性本身就能产生连通矩信号。仍取中心正规复高斯场，假设第 $t,s$ 张快照在同一站的协方差为 $\mu r^{|t-s|}$，其中 $\mu=G_{ii}(0)>0$，$-1<r<1$。总体四阶与六阶连通矩均为零。令 $q=r^2$，则连续 $M$ 张快照给出的估计偏差为

$$
\begin{aligned}
\mathbb E[A]&=-\frac{2\mu^2}{\binom{M}{2}}\sum_{h=1}^{M-1}(M-h)q^h,\\
\mathbb E[B]&=\frac{24\mu^3}{\binom{M}{3}}\sum_{h=2}^{M-1}(M-h)(h-1)q^h .
\end{aligned}
$$

间隔 $h$ 的一对快照有 $M-h$ 种选法。对按时间排序的三张快照，两端相距 $h$ 时还有 $h-1$ 个位置可放中间一张。高斯配对展开中，每对快照在三元组内出现的次数相同，故 $B$ 中的二元相关项相消，只留下两种方向的三循环，各贡献 $\mu^3q^h$。例如 $\mu=1$、$r=1/2$、$M=3$ 时，两项偏差分别为 $-3/8$ 和 $3/2$。固定 $0<|r|<1$ 时，两项偏差分别按 $M^{-1}$ 和 $M^{-2}$ 衰减。[条件期望推导与精确算例](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7261575357)

扣除这项偏差后，重复采样还会有多大波动？对 $M\ge2$，写 $X_i=|z_i|^2$，按有序对展开 $A=\sum_{i,j}w_{ij}X_iX_j$，其中 $w_{ii}=1/M$，而 $i\ne j$ 时 $w_{ij}=-2/[M(M-1)]$。对 $d$ 个时间标签 $t=(t_1,\ldots,t_d)$，令 $P(t)=\sum_{\pi\in S_d}\prod_{a=1}^d r^{|t_a-t_{\pi(a)}|}$，零次幂取一。正规复高斯配对给出 $\mathbb E[\prod_a X_{t_a}]=\mu^d P(t)$，于是

$$
\operatorname{Var}(A)=\mu^4\sum_{i,j,k,l=1}^{M}w_{ij}w_{kl}
\bigl[P(i,j,k,l)-P(i,j)P(k,l)\bigr].
$$

减去的乘积恰好消去四种局限在各自一对内部的配对。即使时间标签重合，配对仍按因子的位置计数。上例中 $\mathbb E[A^2]=107/32$，减去偏差平方 $9/64$ 得方差 $205/64$。取 $r=0$ 恢复独立快照的方差 $4\mu^4(M+1)/[M(M-1)]$。固定 $M$ 令 $|r|\to1$，所有强度趋于同一个均值为 $\mu$ 的指数变量 $X$，此时 $A$ 趋于 $-X^2$，方差趋于 $20\mu^4$。[有限样本推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7261995131)

若只在同一观测窗内加密采样，快照增多后还会留下多少涨落？取 $\mu=1$，在单位时间窗上令 $r=e^{-\lambda/M}$，固定 $\lambda\ge0$。记连续场的强度为 $X(t)$。用全体有序对取代互异有序对，两种估计量之差为 $2(\overline{X^2}-\bar X^2)/(M-1)$，其中横线表示样本平均。指数分布的四阶矩有限，故此差在均方意义下趋于零。高斯矩核连续，余下的黎曼和在均方意义下趋于 $C=\int_0^1 X(t)^2\,dt-2(\int_0^1 X(t)\,dt)^2$。

在 $\lambda>0$ 时，把上式中的二十种配对按时间先后积分，得到 $V(\lambda)=\operatorname{Var}(C)$。例如 $V(1)=232e^{-2}+\tfrac{15}{2}e^{-4}-\tfrac{51}{2}\approx6.035153$。在完全相关的一端，整个窗口只有一个指数强度，故 $V(0)=20$。先取连续极限再增大 $\lambda$，方差以 $2/\lambda$ 为首项衰减。这些读数依赖联合高斯假设；仅测得场的两点协方差仍不足以确定强度的高阶矩。[全参数公式与独立矩计算](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7262406123)

**连续窗涨落（ARGUED / CERT）。** 四阶方差严格递减，在 $\lambda>0$ 有 $V'(\lambda)<0$。将负导数乘以 $2\lambda^5 e^{4\lambda}$ 后得到整函数，其 Taylor 系数均非负，五次系数为正。偏差为 $-2/\lambda+(1-e^{-2\lambda})/\lambda^2$。相应的六阶连通量均值为 $36[(\lambda-1)+(\lambda+1)e^{-2\lambda}]/\lambda^3$，完全相关时的方差为 $10{,}944$。按时序积分 Wick 配对，可得到所有正 $\lambda$ 的精确有理指数方差式。

在第 $45$ 枚的临界背景和第 $11431$ 枚的 $\beta=5/2$ 背景，可以保留原来的 $117$ 个独立键流和总能量，改用三站 $(1,5,29)$、$(13,23,13)$、$(23,7,17)$ 的全部等时相干四阶矩。用无序可重复站点对 $a=(i,k)$、$b=(l,m)$ 给平衡连通矩 $\operatorname{cum}(z_i,z_k,\bar z_l,\bar z_m)$ 编号。第 $h$ 个耦合的负响应是 $4\int_0^\beta v_{a,h}(u)\overline{v_{b,h}(u)}\,du$，其中 $v_{a,h}=G_{ih}G_{kh}$。三站给出一个 $6\times6$ 厄米矩阵。测量相干项需要稳定的站间相位参考。以 Frobenius 范数度量读数，区间计算给出两例的最小奇异值分别约为 $5.42\times10^{-10}$ 与 $8.59\times10^{-10}$。两站只有三个无序对，至多提供九个额外实读数，因而无法在十九耦合的满维内部实现这种连续局部反演。[三站响应与维数下界](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7259658948)

若改读 $(1,5,29)$ 一站的整条虚时间复路径，同一两背景可用归一化 Fourier 模态 $0,1,2,3,4$。时间平移使相干连通矩只出现在总频率相同的两对之间。写 $r_{n,h}=[(H+(2\pi n/\beta)^2I)^{-1}]_{ih}$，其中 $i$ 是观测站，则对应的负响应为 $4r_{a,h}r_{b,h}\overline{r_{c,h}r_{d,h}}/\beta^3$，其中 $a+b=c+d$。仅取相同频率对的功率读数时，两个循环像站的响应列相等。保留同一总频率块中不同配对间的相干矩后，$29$ 个实读数的耦合块满列秩，最小奇异值在两例仅约为 $6.36\times10^{-19}$ 和 $1.80\times10^{-19}$。任选四个互异频率只有十个配对对角元。等和关系只能来自两个内频之一作为中点，或最外一对与中间一对等和，所以至多有三个复交叉元，合计至多十六个额外实读数。这些站数与频率数下界限定在相应的平衡连通四阶观测方案，矩由热系综给出。[单站频域响应与完整秩证书](https://github.com/the-omega-institute/trureturing-books/issues/3716#issuecomment-7259730158)
