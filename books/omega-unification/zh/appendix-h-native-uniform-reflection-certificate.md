# 固定原生轨道的统一负反射证书

[普通用时反射的短时仿射证明](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-holding-reflection-detail)已经说明：每个指定的平稳分量混合都有两时刻负配对。[实际注册体的证明](appendix-h-native-reflection-and-elapsed-time.md#ou-native-registered-body-reflection-detail)又将存在性推进到体坐标多项式，但时间、系数与次数可以依赖准备。本节在一条已知完整有限轨道上，将同一个有限检验固定在增益和权重选定之前。选择一个可辨认状态，按轨道最短时长安排四次读取，再用最长时长校准系数，就得到严格正的、可由几何计算的负裕量。

以下是既有 `MODEL` 内的 `ARGUED` 书面数学。经典 RH 由 [@thm-ou-ch03-imported-rh] 的已证冻结声明提供实际零点的临界线身份。本节复用上述仿射证明、任意混合存在性与 Hurwitz 见证；新增内容是同一固定轨道上的统一常数、精确有限插值及其误差、统计与对应映射后果。最后构造保留完整原地址事件律的正伴随过程，并精确恢复指定原时间律，说明这种记录对应为何仍不满足完整未来代数的交织要求。物理准备、仪器标定、数据和独立重复实验并未给出。

## 已知轨道与指定的平稳准备 {#ou-native-uniform-preparation}

固定一条完整原生射影轨道 $O$，令 $d=|O|$；它是完整有符号双侧 Hurwitz 轨道的射线像，识别 $q$ 与 $-q$，不合并其他射线。已知轨道意指知道其全部状态、原地址像及合法重叠，不是只观察到一段轨迹。对单位代表 $q$，原字面地址为

$$
g_bq=L_\alpha q\overline{R_\beta},\qquad
L_\alpha=\frac{1+\alpha_1i+\alpha_2j+\alpha_3k}{2},\qquad
R_\beta=\frac{1+\beta_1i+\beta_2j+\beta_3k}{2},
\quad \alpha_j,\beta_j\in\{-1,1\}.
$$

全部 64 个地址及其重数保留。合法性仍是带符号条件
$0<u_b(q)=q\cdot g_bq<1$，每条指令的实际保持时长仍为
$\tau_b(q)=-\log u_b(q)$。将输入与其像同时换号不改变 $u_b$；不能把负重叠取绝对值后接纳为新边。合法地址必改变完整射线，否则重叠只能为 $1$ 或 $-1$。

逆地址保持重叠与重数；群共轭置换全部字面地址。因此擦去地址后的历元核对称，完整合法时长直方图在轨道上恒定。令 $T_O$ 为非空有限合法时长集，$n_O(v)$ 为每个源点时长 $v$ 的地址重数，置

$$
\delta=\min T_O>0,\qquad L=\max T_O<\infty.
$$

这两个数来自实际带符号守卫下的有限几何。参数族包括每个有限增益 $\kappa>0$，以及原重叠权函数在每个已达合法重叠处任意有限、严格正的值 $w(u)$。相同重叠仍共享同一个权值；这里没有改成任意逐地址权值。给定有效标记 $z=\kappa\lambda$，原条件核及其时长律为

$$
\begin{aligned}
D_O(z)&=\sum_{v\in T_O}n_O(v)w(e^{-v})e^{-zv},\\
K_z(q,b)&=\frac{w(u_b(q))e^{-z\tau_b(q)}}{D_O(z)}
\quad(b\text{ 合法}),\\
f_z(v)&=\frac{n_O(v)w(e^{-v})e^{-zv}}{D_O(z)},\qquad
m_z=\sum_{v\in T_O}v f_z(v).
\end{aligned}
$$

分母严格正且有限，各行分子之和为 $D_O(z)$，故每行归一，且 $\delta\le m_z\le L$。每步使用这个给定标记的条件核，按原条件复合律生成路径。时长下界 $\delta$ 使每个有界时间区间只含有限条指令，所以双侧原始钟与源保持路径在全部实时间上有定义。

完整[带符号 Poisson 先验](ch03-s04-poisson-preparations-and-clock-readouts.md)保持原中心 $u_0\in\mathbb R$、宽度 $a_0>0$ 及所有零点出现与重数。仅为记号方便，将正、负纵坐标按绝对值汇总：若 $\lambda>0$ 的重数为 $m_\lambda$，则

$$
p_\lambda=\frac{a_0m_\lambda}{Z_{a_0}(u_0)}
\left(\frac1{a_0^2+(u_0-\lambda)^2}
+\frac1{a_0^2+(u_0+\lambda)^2}\right),\qquad
\sum_\lambda p_\lambda=1.
$$

$Z_{a_0}(u_0)$ 是该完整先验的归一量。每条记录开始时按原带符号、计重数先验抽取一次标记，整条记录保持它；$z$ 只使用其绝对纵坐标。没有截断、刷新或将平均核逐步相乘。

指定[已有的逐分量归一准备](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)在此轨道上的成员

$$
P_O^{\mathrm{comp}}=\sum_\lambda p_\lambda P_{O,\lambda},\qquad
P_{O,\lambda}(G)=\frac1{m_{\kappa\lambda}}
\mathbb E_{Q_{O,\lambda}}\int_0^{\tau_0}G(\Phi_r\omega)\,dr.
$$

这里 $Q_{O,\lambda}$ 是源射线均匀、按原核运行的双侧平稳历元律，$\Phi_r$ 平移原始钟相位。代入常数一，积分的期望为 $\mathbb E_Q\tau_0=m_{\kappa\lambda}$，故 $P_{O,\lambda}$ 及其完整概率混合均归一。在每条半开保持区间读取其源射线 $X(t)$；到达历元立即换源。等价的切口准备是：给定标记，将当前出边按实际时长作长度偏置，再在该区间内均匀取相位。每个源点的平均时长都是同一个 $m_{\kappa\lambda}$，所以时间切口的源律仍为 $1/d$。切口标记律恰为 $p_\lambda$。

相位积分确实平稳：平移 $h\ge0$ 后，相比原积分，差为越过右端的长度 $h$ 的积分减去左端长度 $h$ 的积分；越过当前边后作一次历元移位，$Q_{O,\lambda}$ 的平稳性使二者期望相等。再用可逆的相位流得到任意实平移。这不是年龄恒为零的历元起始实验，也不是将指定历元 Palm 律全局长度偏置得到的另一种准备。选择这个已知轨道成员是实验定义的一部分；它不声称从未知总体事后条件化取得一条轨道，更不把 Haar 零测轨道当作普通条件事件。

## 四次读取与统一负裕量 {#ou-native-uniform-certificate}

给定任何未来窗口 $(0,T)$，预先固定一个射线 $x_*\in O$，令 $h(x)=\mathbf1_{\{x_*\}}(x)$，并设

$$
\begin{aligned}
a&=\min(\delta/8,T/4),& s&=a,&t&=2a,\\
c&=\frac{L-3a}{L-4a},&
v&=c-1=\frac{a}{L-4a},&
\Gamma&=\frac{a^2}{dL(L-4a)}>0.
\end{aligned}
$$

于是 $0<s<t<T$，所有反射滞后 $2a,3a,4a$ 都小于 $\delta$，且 $1<c\le5/4$。普通时间反射为 $\Theta X(t)=X((-t)-)$；确定时刻是历元的概率为零，故柱读数也可写作 $X(-t)$。这里不插入几何过去—未来映射 $F$ 或空间扭转。对未来观测

$$
\mathcal F(X)=h(X_a)-c h(X_{2a})
$$

有同一个统一证书

$$
Q(\mathcal F):=\mathbb E_{P_O^{\mathrm{comp}}}
[\mathcal F(\Theta X)\mathcal F(X)]\le-\Gamma<0.
$$

时间、系数与裕量只依赖已知轨道几何及所要求的窗口 $T$，不依赖增益、已达正权值或谱矩。四次读取在 $-2a,-a,a,2a$；平稳性也允许整条记录平移到 $0,a,3a,4a$，得分写成

$$
Z=[h(X_a)-c h(X_0)]\,[h(X_{3a})-c h(X_{4a})],\qquad
\mathbb E Z=Q(\mathcal F).
$$

**证明。** 先固定标记。历元两端边际均为均匀律，且合法边没有完整射线自环。因此

$$
\mathbb E_{Q_{O,\lambda}}(h(x_1)-h(x_0))^2
=\Pr(x_1=x_*)+\Pr(x_0=x_*)=\frac2d.
$$

对 $0\le r<\delta$，长度 $r$ 的区间至多跨过一次原始跳跃。在平稳相位积分中，每条当前边末端长 $r$ 的相位区间恰会跨过该边，故

$$
\mathbb E_{P_{O,\lambda}}(h(X_r)-h(X_0))^2
=\frac{2r}{d m_{\kappa\lambda}}.
$$

平稳性使两个平方项的期望同为 $1/d$。展开平方即得原有短时仿射公式的这个特例：

$$
R_\lambda(r)=\mathbb E[h(X_0)h(X_r)]
=\frac1d\left(1-\frac r{m_{\kappa\lambda}}\right).
$$

现在在完整先验上求和，置

$$
\beta=\sum_\lambda\frac{p_\lambda}{m_{\kappa\lambda}},\qquad
\frac1L\le\beta\le\frac1\delta,\qquad
R(r)=\frac{1-\beta r}{d}\quad(0\le r<\delta).
$$

求和由 $1/m_{\kappa\lambda}\le1/\delta$ 控制，不要求任何谱矩。$\beta$ 也是该准备的原始历元强度：每个分量的每单位时间历元数的期望为 $1/m_{\kappa\lambda}$，由相位积分或每边一次的计数归一化得到；故长度 $r$ 的任意确定区间的期望历元数为 $\beta r$。

仅用平稳性，反射乘积展开为

$$
\begin{aligned}
Q(\mathcal F)&=R(2a)-2cR(3a)+c^2R(4a)\\
&=\frac{v^2-2\beta av(1+2v)}d.
\end{aligned}
$$

由于 $av(1+2v)>0$，用 $\beta\ge1/L$ 并记 $\epsilon=a/L\le1/8$，得到

$$
Q(\mathcal F)\le\frac{(1-4\epsilon)v^2-2\epsilon v}{d}
=-\frac{\epsilon^2}{d(1-4\epsilon)}=-\Gamma.
$$

这完成了从已有仿射论证到预定统一见证的推导；没有要求源保持过程可逆或在隐藏标记后为 Markov 过程。

**等号与锐性。** 此界取等当且仅当 $\beta=1/L$。完整先验的每个正质量标记及每个时长层都有正权，所以这等价于全部合法时长都等于 $L$，即 $\delta=L$。否则每个有限参数成员都严格小于 $-\Gamma$。固定 $a$、固定第一系数为一，在仅知 $\beta\ge1/L$ 的这族两时刻二次式中，上式的正二次项配方说明 $v=a/(L-4a)$ 唯一最小化最坏上界；这不主张在全部观测或全部采样设计中最优。

最长时长层权值趋于无穷、其他层权值固定为正时，对每个有限标记 $m_{\kappa\lambda}\to L$。由 $1/m\le1/\delta$ 及完整概率先验的控制收敛，$\beta\to1/L$。每个近似成员仍使用有限正权及全部地址，所以 $-\Gamma$ 是此固定见证在该参数族上的精确上确界，虽在非恒时长轨道不取到。这个用于证明锐性的极限没有成为新过程定义。

在 Hurwitz 射线轨道 $d=12$ 上，$\delta=L=\ell=\log2$。若 $T\ge\ell/2$，则 $a=\ell/8$、$c=5/4$、$\Gamma=1/384$，从而
$Q(4\mathcal F)=16Q(\mathcal F)=-1/24$，正好恢复已有 $4,-5$ 见证。这个例外的路径可逆，却仍有负 OS 配对；反演不变性与 OS 正性是不同条件。

**边界。** 固定有限轨道和 $T>0$ 保证裕量严格正。沿变化轨道令 $\delta\downarrow0$、$L\uparrow\infty$，或令 $T\downarrow0$，裕量可以趋零；本节没有跨轨道或任意轨道混合的统一分辨率。$s=t$ 时原仿射反射行列式为零；轨道常值读数的边能量也为零，其不变量代数有 $Q=\mathbb E|\mathcal F|^2$。这里的单标签在连通的非平凡完整轨道上有能量 $2/d>0$。有限增益趋近零时公式仍成立，且可延至 $\kappa=0$；删边的零权值、无穷参数或改变守卫的极限须单独给出过程，不能由有限参数结论自动认同。所有时间使用原始 $-\log u$ 单位；任意更换物理钟尺度也须同时重标采样时间及误差预算。

## 合法注册体上的有限坐标多项式 {#ou-native-uniform-body-polynomial}

完整射线标签与实际体读数是不同的观测合同。这里使用[已经定义的整个虚部空间注册](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection)
$\rho:\mathbb{RP}^3\to K\subset\mathbb R^4$，环境坐标为 $(U,W_1,W_2,W_3)$。对普通射线取单位代表 $q=q_0+b$、$q_0>0$、$r=\|b\|>0$，则

$$
U=\frac{1+r-q_0}{2},\qquad
W=\frac{q_0+r-1}{2}\frac b r.
$$

标量射线为过去尖端；纯虚射影平面全部注册到未来尖端 $C$。除 $C$ 外每个纤维为单点。这个点态读数在全部原生状态上有定义，不要求原生地址下降为体上的确定性门，也不要求 $Y=\rho(X)$ 为 Markov 过程。

为使前面的同一个单标签在体上实现，预先从 $O$ 选一个非纯虚 $x_*$，例如使单位代表的 $q_0^2$ 最大，有限并列时固定选一个。这样的射线总存在：完整轨道允许左乘坐标单位，任一非零坐标都能移至标量位置；已有严格急性可达性保证该端点属于完整合法轨道。于是 $y_*=\rho(x_*)\ne C$，且其纤维为单点。对其他注册方式，精确条件是 $\rho$ 在全部 $O$ 上有定义且
$\rho^{-1}(y_*)\cap O=\{x_*\}$；若纤维合并了两个轨道状态，该单标签就不能由体坐标恢复。

已知有限体支撑为 $B=\rho(O)$，只列互不相同的点，令 $M=|B|$、$n=M-1\ge1$。每个射线源质量是 $1/d$，所以体点 $y$ 的时间切口质量恰为 $|\rho^{-1}(y)\cap O|/d$；尖端合并数没有被忽略。定义环境坐标的实多项式

$$
p(y)=\prod_{b\in B\setminus\{y_*\}}
\frac{(y_*-b)\cdot(y-b)}{\|y_*-b\|^2}.
$$

所有分母都是已知正几何数。每个因子在 $y_*$ 等于一，在相应 $b$ 等于零。因此 $p(y_*)=1$，其余支撑点的值为零，且

$$
p(\rho(x))=h(x)\quad(x\in O),\qquad \deg p\le M-1.
$$

每个线性因子非恒定，其最高次部分的乘积非零，所以此乘积本身次数恰为 $M-1$；不主张这是插值所需的最小次数。用 $p(Y_a)-c p(Y_{2a})$ 替代 $\mathcal F$，逐记录得分完全相等，保留同一个 $\Gamma$。多项式可在支撑外取其他值；这里没有声称它在整个 $K$ 上都是指示函数。这是明确有限乘积，而非在参数空间取一个未求值的正最小值，也不依赖未知次数的稠密逼近。

**坐标精度的有效代价。** 令 $d_b=\|y_*-b\|$、$D=\operatorname{diam}B$。若欧氏坐标误差满足 $\|\widetilde y-y\|_2\le\zeta$，在真实支撑点至读数的线段上，每个仿射因子绝对值至多 $(D+\zeta)/d_b$，梯度范数为 $1/d_b$。乘积法则给出

$$
L_p(\zeta)=\frac{n(D+\zeta)^{n-1}}{\prod_{b\ne y_*}d_b},\qquad
|p(\widetilde y)-p(y)|\le L_p(\zeta)\zeta.
$$

若还计入数值求值误差 $e_{\rm num}$，将标量读数裁剪至 $[0,1]$ 后，其相对理想 $h$ 的误差至多
$e=\min\{1,L_p(\zeta)\zeta+e_{\rm num}\}$。裁剪仅为估计器的有界处理，不改变理想多项式、概率或动力学。几何上相近的支撑点会使这个明确条件很昂贵；有限次数不等于已经提供可行的仪器精度。

若采用离散标签，完整射线可用投影矩阵 $P_x=q_xq_x^{\mathsf T}$ 测量。当 Frobenius 误差严格小于
$\tfrac12\min_{x\ne x'}\|P_x-P_{x'}\|_{\rm F}$ 时，最近标签解码必正确，因为真实标签比任何其他标签更近。体标签则使用 $B$ 中不同点的欧氏最小间距，作同一半间距判断；全部尖端原像只能得到同一个 $C$ 标签。单个不分离射线的 Hopf 读数不能供给完整射线合同。标签正确性或坐标误差界均是额外测量前提。

**原选定纺锤体及尖端损失。** 原来的二维横向盲平面 $V=\operatorname{span}(i,j)$ 只允许 $E=\operatorname{span}(1,i,j)$ 内的射线。完整原生轨道不闭合于此域：任一非零坐标可由原生词的坐标单位左乘移至缺失的 $k$ 坐标。更直接地，合法地址
$A=(1+i+j+k)/2$、$B=(1+i+j-k)/2$ 将 $i$ 送到 $(1+i+j-k)/2$，带符号重叠为 $1/2$，已离开 $E$。已有分类还说明 64 个单字母中没有一个在该选定纺锤体上全局适用。限制地址、投影回 $E$ 或舍弃离域记录都会改变本节合同；整个虚部空间的注册必须以其本来身份使用。

即使在合法的较大体上，$C$ 仍丢失纯虚方向，也可能把多条原始指令合成一个体保持区间。本多项式只选择非塌缩纤维，并在所有尖端原像取零；它不恢复被丢失的方向、隐藏指令、时长分解或预测状态。误差分析中的历元计数始终是原始指令计数。

## 读数误差、时间抖动与整条记录 {#ou-native-uniform-acquisition}

预先固定轨道、准备、标签或多项式、$a,c$、误差容差和置信水平，再采集确认记录。四个名义原始时刻为 $-2a,-a,a,2a$。理想标量为 $h\in\{0,1\}$；在实际读取时刻，裁剪后的标量读数须以绝对值误差至多 $e$ 逼近该理想值。所有界都相对于实际读取时刻，时间误差另计。

令每个时间偏移的绝对值至多 $\eta<a/2$。即使偏移依赖该记录的路径，这也保持四时刻的顺序，且总跨度至多为 $4a+2\eta<5a\le5\delta/8<\delta$。所以干净、正确标签的实际四次读取至多跨过一次原始跳跃，二值序列只能恒定、从零变一或从一变零。令 $V$ 为在这些实际时刻用精确 $h$ 得到的得分。逐个将跳跃位置代入两因子，得到

$$
V\in\{-v,0,v^2\},\qquad R_0=v+v^2.
$$

例如跳跃位于前两个时刻之间的 $0\to1$ 记录给 $1\cdot(1-c)=-v$；恒一记录给 $(1-c)^2=v^2$，中央跳跃使一个因子为零；反向变化给同样的三个可能值。这一较窄范围依赖正确的单标签、时序与短跨度，不能用于任意二值四元组。

令 $Z$ 为名义时刻的理想得分。若四个名义时刻各自半径 $\eta$ 的区间内没有原始历元，则 $V=Z$。平稳强度 $\beta\le1/\delta$ 及并集界给出

$$
\Pr(V\ne Z)\le\min(1,8\eta/\delta),\qquad
|\mathbb E V-Q(\mathcal F)|\le B_t,
\quad B_t=R_0\min(1,8\eta/\delta).
$$

此界允许记录内自适应偏移。若每个偏移是固定的或与路径独立，则条件于偏移只需检查名义时刻至实际时刻的一侧区间，总长度至多 $4\eta$，可将 $8$ 改为 $4$。对跳跃读数，小时间偏移不提供逐路径 Lipschitz 界；这里提供的是平稳准备下的概率及期望界。不能删除靠近跳跃的记录后仍声称原准备不变。

系数若精确使用 $c$，每个读数误差至多 $e$ 使各线性因子误差至多 $(1+c)e$。裁剪后的读数和理想读数的因子都在 $[-c,1]$，故乘积恒等式给出观测得分 $\widehat Z$ 的逐路径界

$$
|\widehat Z-V|\le E_r=2c(1+c)e.
$$

若实现系数 $\widehat c$ 还有 $|\widehat c-c|\le e_c$，先在同一裁剪读数上改系数，增加误差至多 $2ce_c+e_c^2$，将其加入 $E_r$ 即可。由此总期望偏差满足

$$
|\mathbb E\widehat Z-Q(\mathcal F)|\le B_{\rm err}:=E_r+B_t.
$$

这些标量误差可以在记录内外任意相关，只要上述逐路径界成立。严格负观测均值的保证要求 $B_{\rm err}<\Gamma$；本文没有提供使该不等式成立的实测标定。

## 独立完整准备下的置信与比较 {#ou-native-uniform-confidence}

设有 $N$ 次独立的完整准备，每条记录各自按 $P_O^{\mathrm{comp}}$ 取平稳相位、原条件路径及一次完整先验标记，标记在该记录内持久。时间偏移规则必须是各记录自己的确定规则，或使用独立的记录内随机性。这样干净实际得分 $V_j$ 独立；四次读取本身可以完全相关。相邻窗口、单条长路径、共享隐藏标记或给定标记后的独立同分布时长，都不证明完整记录独立。标量仪器误差只使用逐路径界，无需另假定其独立。

对 $0<\alpha<1$，记 $\overline Z=N^{-1}\sum_j\widehat Z_j$，置

$$
r_N(\alpha)=R_0\sqrt{\frac{\log(1/\alpha)}{2N}}.
$$

则分别以至少 $1-\alpha$ 的覆盖概率，有

$$
Q(\mathcal F)\le\overline Z+B_{\rm err}+r_N(\alpha),\qquad
Q(\mathcal F)\ge\overline Z-B_{\rm err}-r_N(\alpha).
$$

需要同时覆盖时，两端使用 $\alpha/2$。证明只需独立有界整记录的 Hoeffding 界：对长度 $R_0$ 区间中的变量，中心化对数矩母函数的二阶导数是倾斜分布方差，至多 $R_0^2/4$；由零点积分两次得对数矩母函数至多 $\theta^2R_0^2/8$。独立相乘并优化 Chernoff 参数，任一方向的均值偏差 $r$ 的概率至多 $\exp(-2Nr^2/R_0^2)$。再用
$|N^{-1}\sum_j\mathbb E V_j-Q|\le B_t$ 及 $|\overline Z-N^{-1}\sum_jV_j|\le E_r$ 即得两端。允许各记录的时间误差分布不同。

必须区分三个用途。

- **符号检测。** 在本模型下，若 $B_{\rm err}<\Gamma$，则
  $\Pr(\overline Z\ge0)\le\exp[-2N(\Gamma-B_{\rm err})^2/R_0^2]$。这预测负均值的可检测性；仅观察到负样本均值不等于以给定置信水平排除非负理想配对。
- **置信排除非负配对。** 若上端 $\overline Z+B_{\rm err}+r_N(\alpha)<0$，在用于计算该上端的完整合同下，可在水平 $\alpha$ 排除 $Q\ge0$。若还要求在本负模型下漏检概率至多 $\xi$，一个充分条件是 $\Gamma>2B_{\rm err}$ 且

  $$
  N>\frac{R_0^2}{2(\Gamma-2B_{\rm err})^2}
  \left(\sqrt{\log(1/\alpha)}+\sqrt{\log(1/\xi)}\right)^2.
  $$

  这是将上下尾误差预算相加得到的充分样本界，不是已采集的样本数。
- **模型反驳。** 若下端 $\overline Z-B_{\rm err}-r_N(\alpha)>-\Gamma$，则在水平 $\alpha$ 与所声称的 $Q\le-\Gamma$ 不相容。被检验的是此 `MODEL`、指定平稳准备和观察合同的合取；它不单独定位哪个物理前提失败。单个正得分不能反驳均值定理。

**比较更广的 OS 正模型。** 上面的锐范围来自本原生单跳跃记录，不能原样赋给没有这个支撑合同的比较模型。对任意四个二值或裁剪至 $[0,1]$ 的读数，使用系数 $c$ 时每个因子在 $[-c,1]$，所以乘积在 $[-c,c^2]$，通用范围长度为

$$
R_g=c+c^2.
$$

要对更广的比较模型检验 $Q\ge0$，须为它另行确认独立完整记录、普通反射配对与该记录得分的对应，以及读数和时间偏差界 $B_g$。只有在补充下列事件窗合同后，才能使用事件窗捷径：理想比较读数在所有被计数的原始事件之间保持常值；从名义时刻到实际时刻的任何理想读数变化，都必须由相应时间窗内的一个被计数事件覆盖；并且，用于该论证的每个时间窗内被计数事件的期望数至多为 $J_g$ 乘以窗长（若偏移依赖路径，则这个界必须明确适用于由此产生的时间窗）。在此合同下，同样的四窗证明给出安全时间偏差
$R_g\min(1,8J_g\eta)$；固定或与路径独立的偏移时用系数 $4$。连续读数变化，或任何未被计数事件覆盖的其他变化，都不属于这一捷径，必须另行证明 $B_g$，并计入连续变化的贡献。没有此类强度合同，就不能从本模型的 $\delta$ 借出它的时间误差界。改用
$R_g\sqrt{\log(1/\alpha)/(2N)}$ 与 $B_g$ 后，负上端才是在这个更广比较合同下的置信拒绝。

若标签还可能错，须另给每次读取的校准错误概率 $\varepsilon_j$。二值错误标签的完整得分用通用范围；并集界给出额外期望偏差至多
$R_g\min(1,\sum_{j=1}^4\varepsilon_j)$，且浓缩须针对包含标签错误机制的独立完整记录。记录内无需标签错误独立。错误标签、时序颠倒或跨度不受控时不能继续使用三值范围。所有这些概率结论都是条件定理，没有供应实际数据、准确率或独立性证据。

## 对目标对应的定量限制 {#ou-native-uniform-correspondence}

[已有体路径交织障碍](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)可在这个见证上定量化。设目标概率为 $P'$，目标要求普通 OS 正性；若一个对应保持所选 $P_O^{\mathrm{comp}}$ 概率，将实际原始钟读数对应为目标时间读数，交织普通时间反射，并存在目标未来观测 $G$，其拉回恰为上面的 $\mathcal F$，则

$$
Q_{P'}(G)=Q_{P_O^{\mathrm{comp}}}(\mathcal F)\le-\Gamma<0,
$$

与目标正性矛盾。证明就是按保持的概率换元，再用反射交织将目标反射因子拉回；所需覆盖只到这个预先指定的见证，无需假定拉回覆盖全部射线或体多项式代数。体版本必须满足上述定义域、单点纤维与坐标多项式合同。

近似对应若能证明这个配对的总误差严格小于 $\Gamma$，也被排除。例如保持概率、钟与反射后，若目标观测及其反射伙伴的拉回分别在源 $L^2$ 范数中距 $\mathcal F$、$\mathcal F\circ\Theta$ 至多 $\varepsilon$，则两个理想因子的绝对值至多 $c$，Cauchy–Schwarz 与乘积展开给出

$$
|Q_{P'}(G)-Q(\mathcal F)|\le2c\varepsilon+\varepsilon^2.
$$

所以 $2c\varepsilon+\varepsilon^2<\Gamma$ 已足够；若概率、原始钟或反射也近似，须另证它们对同一配对的误差并加入总预算。不能只给坐标接近而忽略这些合同。

不含该见证的更粗观测代数、其他准备、零年龄起始、其他钟、几何 $F$ 或空间扭转反射，以及不要求 OS 正性的目标，提出的是不同对应问题。AXIOM-$\Omega$ 的等时 Gram 正性也不是这个用时反射条件。这里定量排除一个明确的统一路线；尚需构造并检验保留哪些可观测结构的可行目标对应。[随机化 Hopf 的正反射读数](appendix-h-randomized-hopf-readout.md)与[内在体上的正转移](appendix-h-actual-guarded-intrinsic-epoch.md)提供不同准备和动力学的比较；它们不替换本节未改动的原始过程。完整物理统一仍未由这个有限证书实现。

## 保留原事件律的正伴随过程与精确恢复 {#ou-native-marked-companion}

事件记录能否完整保留，而辅助连续时间过程具有普通反射正性？在上述已知有限轨道上，答案是肯定的：使用同一个原地址核，以指数等待时间取代实际保持时长，可匹配原事件强度和完整归一 Palm 字律；再改变时间切口的准备，并使用一个随机钟，可恢复整个 $P_O^{\mathrm{comp}}$。下面给出概率、反射、解码器和钟的具体定义。恢复原记录与同时保持概率、原始钟、普通反射及完整未来代数，是两个不同的合同。

仍保留上述有限正权重与有限增益。为避免绝对纵坐标记号隐藏符号或重数，将原先验展开为全部带符号零点出现的可数集合 $\Xi$。每个重数副本分别编号，纵坐标为 $\gamma_\xi$，原概率为

$$
\rho_\xi=\frac{a_0}{Z_{a_0}(u_0)}
\frac1{a_0^2+(u_0-\gamma_\xi)^2},\qquad
\sum_{\xi\in\Xi}\rho_\xi=1.
$$

汇总 $|\gamma_\xi|=\lambda$ 恰得前面的 $p_\lambda$。每条路径只抽一次 $\xi$ 并一直保留它。下文将 $P_O^{\mathrm{comp}}$ 扩充为保留这个静态出现记录的律；对不读 $\xi$ 的函数，汇总恒等式使它恰为前述原律。简记 $K_\xi=K_{\kappa|\gamma_\xi|}$、$Q_\xi=Q_{O,|\gamma_\xi|}$、$m_\xi=m_{\kappa|\gamma_\xi|}$，不改原核。经典 RH 的[冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出这些实际零点的临界线身份；先验归一沿用第 3 章的零点计数论证。以下伴随概率和切口选择是另行声明的 `MODEL`，全部新推导为 `ARGUED`，没有新增 Lean 结论。

### 无损事件坐标与实际概率 {#ou-native-marked-companion-law}

对原字面地址 $b=(\alpha,\beta)$，令 $b^\dagger=(-\alpha,-\beta)$，则 $g_{b^\dagger}=g_b^{-1}$。合法定向事件及其逆事件为

$$
e=(x,b,y,\tau_b(x)),\qquad
e^\dagger=(y,b^\dagger,x,\tau_b(x)),\qquad y=g_bx.
$$

逆边有相同的带符号正重叠，故时长与权重相同。将无序对 $c(e)=\{e,e^\dagger\}$ 作为事件标记，同时保留完整射线状态路径。由于每条合法边满足 $x\ne y$，跳跃两端的有序状态唯一选择该对中的一个成员。因此能逐次恢复原字面地址、实际时长及全部平行地址重数；没有对地址求平均。这里用的是完整边对，不要求把多个同端点地址合并成一种标记。

条件于 $\xi$，取双侧平稳地址骨架 $Q_\xi$，以及独立的双侧平稳 Poisson 事件集，速率为

$$
r_\xi=\frac1{m_\xi},\qquad \frac1L\le r_\xi\le\frac1\delta.
$$

按顺序把骨架与事件集配对，令 $T_0<0<T_1$，在 $[T_n,T_{n+1})$ 保持 $Z(s)=x_n$，在 $T_{n+1}$ 报告 $c(e_n)$。状态路径右连续且有左极限，是跳跃路径。这给出平稳概率 $\widetilde P_\xi$；再置 $\widetilde P=\sum_\xi\rho_\xi\widetilde P_\xi$。切口的源／标记律为 $\pi(x)\rho_\xi$，其中 $\pi(x)=1/d$。指数间隔是辅助等待时间，事件中的 $\tau_b(x)$ 始终是原 $-\log u_b$ 数据，两者分别保留。

令 $\mathsf P_\xi(x,y)=\sum_{b:g_bx=y}K_\xi(x,b)$。状态生成元为 $r_\xi(\mathsf P_\xi-I)$，正 Hamilton 算子和转移为

$$
\mathcal H_\xi=\frac{I-\mathsf P_\xi}{m_\xi},\qquad
0\le\mathcal H_\xi\le\frac2\delta I,\qquad
\widetilde T_\xi(s)=e^{-s\mathcal H_\xi}.
$$

自伴性来自逆地址平衡，Markov 压缩性给出谱界。速率一致有界保证非爆炸及按完整先验直和后的范数连续性，无需纵坐标矩。原锐角可达性使图连通；对非恒定 $f$，

$$
\langle f,\mathcal H_\xi f\rangle_\pi
=\frac1{2dm_\xi}\sum_{x,b\ {\rm legal}}
K_\xi(x,b)|f(g_bx)-f(x)|^2>0.
$$

故伴随过程确有非平凡状态动力学。指数钟与生成元的构造采用 Kyle Siegrist 的 [*Chains Subordinate to the Poisson Process*，构造及生成元部分](https://www.randomservices.org/random/markov/Poisson.html#int3)；它本身是标准 Poisson 化。这里还须证明完整标记正性及指定原律恢复，不能从状态生成元公式直接推出它们。

### 完整标记未来代数的普通反射正性 {#ou-native-marked-companion-rp}

定义普通反射 $\widetilde\Theta$：$Z(s)\mapsto Z((-s)-)$，每个事件时刻 $s\mapsto-s$，固定 $c(e)$、$\xi$ 及其符号和出现编号。不插入空间 $F$，也不将 $\xi$ 换成共轭零点；中心 $u_0\ne0$ 时后一置换可能改变原先验。在解码后的定向坐标中，这个反射恰为

$$
(s,x,b,y,\tau,\xi)\longmapsto
(-s,y,b^\dagger,x,\tau,\xi).
$$

字序反转且每个地址取逆。固定数值定向地址的反射是另一合同：由 $L_\alpha^3=R_\beta^3=-1$ 得 $g_b^3=I$，若它也将 $y$ 送回 $x$，则其射影作用固定 $x$，与合法边改变射线矛盾。因此固定 $b$ 不能替代上述逆地址反射。

令 $\widetilde{\mathscr F}_+$ 为静态 $\xi$、$s\ge0$ 的状态读数，以及事件标记测度在 $(0,\infty)$ 内各有界窗口上的限制生成的 $\sigma$-代数。所准入的未来代数为 $\mathscr A_+=L^\infty(\widetilde{\mathscr F}_+)$，包括联合地址／时长事件函数和任意事件计数的有界函数。切口处没有事件，概率为一。跨切口的完整指数间隔、过去年龄、作为保持寄存器的上一地址或待执行边，都没有额外加入 $\mathscr A_+$。

逐地址平衡给出

$$
\pi(x)r_\xi K_\xi(x,b)
=\pi(y)r_\xi K_\xi(y,b^\dagger).
$$

长度为 $t$ 的有限窗口内，一条含 $k$ 个事件的标记路线，其密度为起点质量乘以 $e^{-r_\xi t}r_\xi^k$ 和各 $K_\xi$ 的乘积。逆行时指数因子不变，上式逐边望远镜相消，得到完整标记路线的反演不变性。这是状态详细平衡的标记版本；状态可逆判据亦见 Siegrist 的 [*Time Reversal in Continuous-Time Chains*，可逆链部分](https://www.randomservices.org/random/markov/TimeReversal2.html#rev1)。

更关键的是，给定边界 $B=(\xi,Z(0))$，两侧 Poisson 半线独立，地址 Markov 骨架的过去与未来也条件独立；逆地址平衡使反射后的负半边条件律等于正半边条件律。因而对 $F,G\in\mathscr A_+$，记 $M_F(\xi,x)=\mathbb E_{\widetilde P}[F\mid B=(\xi,x)]$，就有

$$
\mathbb E_{\widetilde P}[\overline{F\circ\widetilde\Theta}\,G]
=\sum_\xi\rho_\xi\sum_x\pi(x)
\overline{M_F(\xi,x)}M_G(\xi,x).
$$

取 $G=F$ 即为完整标记未来的普通 OS 正性。条件独立论证包括所有有限标记柱函数；对增加的窗口和有限读数取条件期望，$L^2$ 收敛及条件期望的压缩性将恒等式延伸至整个未来 $L^2$ 空间。反射零空间精确为 $M_F=0$ 几乎处处。隐藏 $\xi$ 或在同一半边内作可测后处理只限制代数，仍保持正性；这不授权加入跨切口寄存器。

### 原事件强度与完整 Palm 字律的精确匹配 {#ou-native-marked-companion-palm}

沿用[已有的分量／Palm 占据公式](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)。原律 $P_O^{\mathrm{comp}}$ 条件于 $\xi$ 的事件强度为 $1/m_\xi$，伴随过程则为 $r_\xi=1/m_\xi$。所以两者都有

$$
J=\sum_\xi\frac{\rho_\xi}{m_\xi}=\beta\in[1/L,1/\delta],\qquad
\widehat\rho_\xi=\frac{\rho_\xi}{m_\xi J}.
$$

在事件处归一的 Palm 出现律是 $\widehat\rho$，时间切口出现律才是 $\rho$。条件于出现 $\xi$，两者的全部双侧地址骨架均为 $Q_\xi$。因此原状态、字面地址、重数和原时长标注的完整归一事件 Palm 字律相等，而非只匹配一条边的边际。辅助事件之间的指数时间差没有被说成原事件的时间差。

在“给定 $\xi$ 后速率恒定且等待独立于地址”的指数伴随族内，若用一般速率 $r_\xi>0$，其 Palm 出现权重正比于 $\rho_\xi r_\xi$。匹配上述归一 Palm 律迫使 $r_\xi=c/m_\xi$，再匹配总强度 $J$ 迫使 $c=1$。这是所选记录校准合同内的唯一速率，不是物理时间推导。若改为指定历元 Palm 先验恰为 $\rho$，原悬挂的时间权重则须正比于 $\rho_\xi m_\xi$；它是前述 $P^{\mathrm{Palm}}$ 的另一准备。

### 有界切口变换恢复整个原律 {#ou-native-marked-companion-recovery}

在 $\widetilde P_\xi$ 的平稳切口，令

$$
A=-T_0,\qquad R=T_1,\qquad D_0=A+R,\qquad U=A/D_0.
$$

$A,R$ 独立且均服从 $\operatorname{Exp}(r_\xi)$，并独立于以 $x_0=Z(0)$ 为根的双侧地址骨架。由 $(A,R)=(uD,(1-u)D)$ 的 Jacobian $D$，联合密度变为

$$
r_\xi^2D e^{-r_\xi D}\,dD\,du,
\qquad D>0,\quad 0<u<1.
$$

故 $U$ 均匀且独立于骨架、$D_0$ 及 $\xi$；$D_0$ 条件于 $\xi$ 是形状参数二的 Gamma 律。令当前原出边为 $e_0$，改变准备为

$$
d\nu=W\,d\widetilde P,\qquad
W=\frac{\tau_0}{m_\xi},\qquad
\frac\delta L\le W\le\frac L\delta,\qquad
\mathbb E_{\widetilde P}[W\mid\xi]=1.
$$

这是实际归一的概率变换，逐个保留原出现权重 $\rho_\xi$，没有重抽标记。每个源点的条件平均时长相同，故 $\nu$ 的切口源／标记边际也仍为 $\pi\rho$，但当前出边作了长度偏置。

定义原历元 $S_0=-U\tau_0$，并对所有整数 $n$ 递推 $S_{n+1}-S_n=\tau_n$。解码器 $\mathcal R$ 在 $[S_n,S_{n+1})$ 保持 $x_n$，在 $S_{n+1}$ 报告原 $b_n,\tau_n$，同时保留 $\xi$。由 $\tau_n\ge\delta$，两方向的历元和都发散，故这是全实轴上的记录。对任意有界可测完整原记录函数 $G$，均匀相位给出

$$
\begin{aligned}
\mathbb E_\nu[G\circ\mathcal R]
&=\sum_\xi\frac{\rho_\xi}{m_\xi}
\mathbb E_{Q_\xi}\left[\tau_0\int_0^1
G(\Phi_{u\tau_0}\omega)\,du\right]\\
&=\sum_\xi\frac{\rho_\xi}{m_\xi}
\mathbb E_{Q_\xi}\int_0^{\tau_0}G(\Phi_a\omega)\,da
=P_O^{\mathrm{comp}}(G).
\end{aligned}
$$

因此 $\mathcal R_*\nu=P_O^{\mathrm{comp}}$ 是全记录律恒等式。它使用已有悬挂的长度偏置和均匀相位，同时精确保留出现身份及全部地址；既不是零年龄起始，也没有换成指定全局 Palm 先验的准备。$W=1$ 几乎处处当且仅当 $T_O$ 只有一个时长，因为每条合法地址在每个有限标记下都有正概率。一般情形下，正性证明针对 $\widetilde P$，不针对改变后的 $\nu$。

### 同一起点的随机时钟与未来信息 {#ou-native-marked-companion-clock}

记 $D_n=T_{n+1}-T_n$。在每个辅助区间上定义

$$
C_\omega(s)=S_n+\frac{\tau_n}{D_n}(s-T_n),
\qquad T_n\le s\le T_{n+1}.
$$

它在接点连续、斜率严格正且有限，并满足 $C_\omega(0)=0$。Poisson 历元与原历元都双向发散，所以 $C_\omega:\mathbb R\to\mathbb R$ 是递增同胚，且 $\mathcal R\omega(C_\omega(s))=Z(s)$，事件也逐个对应。以 $\sigma_s\omega(t)=\omega(s+t)$ 表示时间平移、记录随之重新编号，则

$$
C_{\sigma_s\omega}(t)=C_\omega(s+t)-C_\omega(s),\qquad
\mathcal R(\sigma_s\omega)
=\sigma_{C_\omega(s)}\mathcal R(\omega).
$$

重新定根后的切口相位恰为 $(s-T_n)/D_n$，代入定义即证明这两个路径恒等式。这是同一起点的随机钟余循环；斜率要读取完整辅助间隔和相应出边，并非适应于辅助过去的物理钟，也不是恒定比例的时间交织。

切口钟速 $V=C_\omega'(0)=\tau_0/D_0$ 有时无界，但可积。上述 Gamma 密度给出 $\mathbb E[D_0^{-1}\mid\xi]=r_\xi$，因而 $\mathbb E[V\mid\xi]=r_\xi m_\xi=1$。$\mathcal R$ 只用骨架和 $U$，不使用 $D_0$，所以

$$
\mathbb E_{\widetilde P}[V\,G\circ\mathcal R]
=\mathbb E_{\widetilde P}[W\,G\circ\mathcal R].
$$

有界密度 $W$ 正是将无关辅助间隔积分后的准备；不需要把无界钟速当作额外寄存器。

这个特定解码器连完整辅助未来的可测性也不保持。固定 $0<2h<\delta$，取实际原未来柱函数

$$
F(X)=\mathbf1_{\{X(h)\ne X(2h)\}},\qquad
F\circ\mathcal R=\mathbf1_{\{h<R_{\rm raw}\le2h\}},\qquad
R_{\rm raw}=\frac{\tau_0R}{A+R}.
$$

因为 $2h<\delta$，该原窗口至多跨一条改变射线的指令。给定整个辅助未来及 $\xi$，$R,\tau_0$ 已知，$A$ 仍独立服从 $\operatorname{Exp}(r_\xi)$；在 $\nu$ 下也如此，因为 $W$ 仅依赖该未来出边和 $\xi$。于是

$$
\Pr_\nu(F\circ\mathcal R=1\mid\widetilde{\mathscr F}_+)
=e^{-r_\xi R(\tau_0/(2h)-1)}
-e^{-r_\xi R(\tau_0/h-1)}\in(0,1).
$$

两阈值有限且严格有序，故条件概率既非零也非一，证明此原两时刻柱函数的拉回不是辅助未来可测函数。恒时长时这个失败仍成立。

### 反射、恒时长边界与另一相位准备 {#ou-native-marked-companion-contracts}

普通辅助反射交换 $A,R$，所以 $U\mapsto1-U$；当前状态的下一原出边则变为上一边的逆边。因此 $\mathcal R\widetilde\Theta$ 的首个原残余时长是 $U\tau_{-1}$，而 $\Theta\mathcal R$ 的是 $U\tau_0$，且

$$
W\circ\widetilde\Theta=\frac{\tau_{-1}}{m_\xi}.
$$

若 $T_O$ 含两个时长，给定 $\xi$ 时的时长是原来的非退化独立同分布律：每步条件时长直方图都相同，逐步条件化即可得乘积律。因此相邻时长不同有正概率，$\nu$ 与 $\widetilde P$ 等价，反射交织和密度的反射不变性都失败。若 $T_O=\{\ell\}$，则 $m_\xi=\ell$、$r_\xi=1/\ell$、$W=1$，上述解码器确与普通反射交换，包括逆地址事件；其未来可测性失败及随机钟差异仍保留。

即使已匹配事件强度，也能直接辨认原始钟不同。对 $0<t<\delta$，原过程无完成事件的概率和伴随概率分别为

$$
\Pr_{P_O^{\mathrm{comp}}}(N(0,t]=0)=1-Jt,\qquad
\Pr_{\widetilde P}(\widetilde N(0,t]=0)
=\sum_\xi\rho_\xi e^{-t/m_\xi}>1-Jt.
$$

原公式来自占据积分中每条边的剩余长度 $\tau_0-t$；后式由 $e^{-v}>1-v$ 得到严格性。$\nu$ 下的辅助无事件概率仍为后式，因为给定持久出现 $\xi$ 时，$W$ 与辅助等待独立，且条件均值归一化 $\mathbb E_{\widetilde P}[W\mid\xi]=1$ 保持混合权重 $\rho_\xi$。有限原时长与指数等待不能识别成同一个钟，恒时长也不例外。

**独立可见相位是有效的另一解码器。** 在 $\widetilde P$ 上另加独立、沿路径静止的 $U_*\sim\operatorname{Unif}(0,1)$，反射固定它。边界改为 $(\xi,Z(0),U_*)$，上述条件平方范数证明照样成立。仍用 $W$ 改变准备，只将 $S_0$ 改为 $-U_*\tau_0$，得到 $\mathcal R^{\rm seed}$；同一相位积分证明 $(\mathcal R^{\rm seed})_*(W\widetilde P\,du)=P_O^{\mathrm{comp}}$。

此时原未来拉回包含在完整辅助未来 $\sigma$-代数中：$U_*$、$x_0$ 和正向事件序列足以解码。原有限窗口至多需 $\lfloor t/\delta\rfloor+2$ 个未来事件，但相应辅助等待窗口随机且无界。限制到辅助窗口 $[0,H]$ 后令 $H\to\infty$，Poisson 等待尾概率趋零，且 $W$ 有界，给出有限窗口函数的 $L^2$ 逼近。因此这是完整未来代数的包含，不是固定窗口间的对应；不能将前一个解码器的未来失败推广给所有解码器。

这个替代的反射和钟合同不同。$\Theta\mathcal R^{\rm seed}$ 的首个残余是 $U_*\tau_0$，$\mathcal R^{\rm seed}\widetilde\Theta$ 的是 $(1-U_*)\tau_{-1}$；给定边后仅一个 $U_*$ 值使它们相等，故以概率一不相等，恒时长也如此。若在反射中改用 $U_*\mapsto1-U_*$，静态未来函数 $f(U_*)=U_*-1/2$ 的配对变为 $-1/12$，失去完整可见相位代数的正性。可将 $T_n$ 映到替代的 $S_n$，在穿过零的区间分别于 $[T_0,0]$ 和 $[0,T_1]$ 仿射插值，保持零到零，得到路径同胚；静态 $U_*$ 在平移后不更新为当前间隔分数，所以它不是上述同一起点钟余循环。

### 全先验、现有正模型与统一问题的边界 {#ou-native-marked-companion-boundaries}

所有求和都保留完整带符号出现先验。非负量用 Tonelli 定理；有界记录函数由 $\sum\rho_\xi=1$、$\delta\le m_\xi\le L$ 和有界 $W$ 控制，有限出现截断的极限用支配收敛。因此没有纵坐标截断、谱矩假设、逐步重抽标记或统一正谱隙。隐藏出现寄存器仍有正的子代数及正确恢复的边际，但仅依赖 $|\gamma_\xi|$ 的状态核不能辨认被隐藏的符号和等纵坐标重数副本。

OS 零空间已由边界条件均值精确给出。给定 $\xi$ 时，状态能量为零恰为连通轨道上的常数；在完整直和中，这些常数可以依赖静态 $\xi$。单标记、$\kappa=0$ 和正权重下的有限增益极限沿用同一构造。零权重删边、无限倾斜或改变守卫必须重新指定过程。$U=0,1$、$U_*=0,1$ 和确定时刻恰遇事件都是零概率边界，半开区间及左极限反射解决其约定。

更广的原轨道混合只可按[既有可测轨道分解与归一条件](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations)逐分量使用这些公式。须有可测核、可测 $m_i$ 及 $0<m_i<\infty$；比较归一的全局 Palm 律还须 $0<J_\alpha=\int m_i^{-1}\alpha(di)<\infty$。不能从单轨道的 $\delta,L$ 推出跨轨道速率界、全局有界密度或有限强度，也不将 Haar 零测的选定轨道事后作为普通条件事件。

本构造复用分量／Palm 悬挂和标准 Poisson 理论，增加的是原 64 地址的无损标记正性、强度与完整字律匹配、指定原律的精确切口恢复，以及具体映射失败。[正谱与两步分块](appendix-h-native-reflection-and-elapsed-time.md)、[内在 Friedrichs 与正 θ 钟](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-guarded-friedrichs-limit)、[等钟四顶点有符号比较](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-theta-minimal-spin-carrier)、[正 RH 共振钟](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-positive-rh-resonance)和[法线标架刷新／路径 Gram](appendix-a-actual-normal-frame-dynamics.md#ou-marked-normal-frame-rh)各保留其图、动力学、准备和钟合同。[端点钟刻画](appendix-a-actual-body-transport.md#ou-conformal-right-join-clock)讨论所有局部正交折行的可加标量读数，也没有选择这里的辅助指数等待。

前述统一负证书仍排除同时保持指定概率、原始钟、普通反射并覆盖其未来见证的正目标对应。这里的双侧解码器用有界切口变换和随机钟恢复原律，但不保持未来包含；独立相位解码器保持完整未来包含，却不交织普通反射。事件／Palm 记录保留与精确原律恢复已在这个 `MODEL` 内实现；物理钟、权重和增益的选择，以及与实际圆弧体联络动力学的完整对应，仍需独立论证。
