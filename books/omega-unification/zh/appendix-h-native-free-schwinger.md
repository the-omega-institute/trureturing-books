# 原生自由投影场的共同度量 Schwinger 极限 {#sec-ou-apph-native-free-schwinger}

在恒等链、质量 $139/40$ 下，不改动的有序五步理论在全部十六个内部槽中都有三个相互独立的无质量 Weyl 场的标度极限，沿用原始单纯形度量和同一个时间反射。本节证明所有固定次数联合涂抹 Schwinger 函数收敛，并证明整个极限多项式代数上的反射正性，包括两类场、奇数扇区和内部收缩。连续统断言限于无限体积 Fourier 端点。下文完整保留原始有限体积源律、行列式线定向和零模约定；不声称任意短周期商都有趋向 $\mathbb R^4$ 的极限。

原生中心及其导数来自既有的[第 7.2 节](ch07-s02-lattice-weyl-and-taste-matching.md)及原生族指标工作。源约定沿用 [H.4](appendix-h-h16-common-sources.md#sec-ou-apph-h16-null)。Gaussian 外幂正性是已有数学。第 7 节具体说明各来源的贡献，不主张这些组成部分具有新颖性。

[有限源定理](appendix-h-native-finite-source-schwinger.md#sec-ou-apph-native-finite-source-schwinger)另行证明从原始有限源律到同一个完整 Gaussian 端点的蕴含，适用于十五种非平凡共同符号特征标中的任一种，即使特征标随边长变化也成立。它恰要求 $a\to0$ 及 $aN\to\infty$，没有整除或额外速率条件。本页保留该蕴含所用的完整端点收敛与正性证明。

## 1. 数据与精确的定理

令 $J=\mathbf1\mathbf1^t$ 作用于 $\mathbb R^4$，并置
$$
 A=I-\frac{1-1/\sqrt5}{4}J,\quad B=A^{-1}=A(I+J),\quad
 d=\det A=1/\sqrt5.
 \tag{1}
$$
于是 $A^2=g=I-J/5$，$B^2=g^{-1}=I+J$。严格使用如下印定的矩阵：
$$
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 =(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\quad
 \chi=\gamma_1\gamma_2\gamma_3\gamma_4=\operatorname{diag}(-1,1,1,-1),
 \quad Q=(1+\chi)/2,\quad S=1-Q.
 \tag{2}
$$
这里 $X,Y,Z$ 为 Pauli 矩阵。这些 Hermitian 矩阵满足
$\{\gamma_i,\gamma_j\}=2\delta_{ij}$；记 $\gamma(w)=\sum_i\gamma_iw_i$。
置 $v_j=\gamma(Ae_j)$，$j\le4$，及 $v_5=-\sum_{j\le4}v_j$。
保留完整内部空间及原来的行列式顺序：
$$
 E=D_5^*\oplus\Lambda^2D_5\oplus\mathbf1,\qquad
 D_5=\mathbb C^3\oplus\mathbb C^2,\qquad \dim E=16.
 \tag{3}
$$
在恒等链下，核在此内部空间上为恒等算子。
式 (3) 的直和写法指定表示，并不引入新的物种次序。外代数坐标与行列式沿用 H.4 的顺序
$(Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c)$，维数为
$(6,3,3,2,1,1)$，使用有序坐标基及其诱导的楔基，并按字典序排列格点。
从所展示的直和写法换到此次序时，两个标架楔积和系数提取都按实际置换符号变换，见 (14)–(15)；相对行列式线不变。

在每个有限 $\Gamma=\mathbb Z^4/\Lambda$ 及固定的共同特征标
$\eta:\Lambda\to U(1)$ 上，保留原来的四个坐标平移和
$T_5=(T_1T_2T_3T_4)^*$，包括所有特征标接缝。Hermitian 核、overlap 映射及实际轻场空间为
$$
 H=\frac{61}{40}\chi+\sum_{j=1}^5
 \left(\frac{\chi(v_j-I)}2T_j+\mathrm{h.c.}\right),\quad
 \varepsilon=\operatorname{sign}H,\quad P=(1+\varepsilon)/2,\quad
 D=1+\chi\varepsilon,\quad D_L=q^*Dp=2q^*p.
 \tag{4}
$$
$p,q$ 分别为 $P,Q$ 的正交归一标架；实际场为
$\psi=pc,\ \bar\psi=\bar c q^*$。因此它们不是相互独立的四自旋 Dirac 场。
行列式指最高外幂，约定 $\det0=\mathbb C$，原始线为
$L=\det Q\otimes(\det P)^*$。

三个中心及常数为
$$
 t_0=0,\quad t_\pm=\pm2\pi/5,\quad \theta_r=t_r\mathbf1,\quad
 c_r=\cos t_r,\quad \mu_r=5c_r-61/40,\quad R_r=\mu_r/c_r>0.
 \tag{5}
$$
特别地，
$$
 c_0=1,\quad\mu_0=139/40,\quad
 c_\pm=(\sqrt5-1)/4,\quad \mu_\pm=(50\sqrt5-111)/40>0.
$$
所有味使用同一物理位置：
$$
 x_a(n)=aAn,\quad v_a=da^4,\quad \lambda_r=(dR_r)^{-1/2}.
 \tag{6}
$$
对 Schwartz 行剖面 $f$ 与列剖面 $h$，省略自旋和内部指标，定义原始格点源插入
$$
 \begin{split}
 \Psi_{r,a}(f)&=\lambda_ra^{-3/2}v_a
   \sum_{n\in\mathbb Z^4}e^{-i\theta_r\cdot n}f(aAn)\psi(n),\\
 \overline\Psi_{r,a}(h)&=\lambda_ra^{-3/2}v_a
   \sum_{n\in\mathbb Z^4}e^{i\theta_r\cdot n}\bar\psi(n)h(aAn).
 \end{split}
 \tag{7}
$$
第 4 节证明其 Gaussian 矩收敛，因而这些和有确定含义。光滑紧支撑剖面也包括在内。

::: {.theorem #thm-ou-apph-native-free-schwinger title="原始自由投影场的共同度量 Schwinger 极限" status="written-proof" proof="pf-ou-apph-native-free-schwinger" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4645"}
在原始自由无限体积 Fourier 端点，(7) 的所有固定次数联合 Schwinger 函数在 $a\downarrow0$ 时收敛。
极限归一化 Gaussian 泛函 $\omega_0$ 满足
$$
 \omega_0(\Psi_r(x)\overline\Psi_s(y))
 =\delta_{rs}\left[
 S\int\frac{d^4p}{(2\pi)^4}e^{ip\cdot(x-y)}
      \frac{-i\gamma(p)}{|p|^2}Q\right]\otimes I_E,
 \tag{8}
$$
同类场收缩为零，反序收缩带有费米子负号，并遵循 Wick 规则。
这对联合 Schwartz 剖面成立，不限于分解型涂抹。列的每个 $Q$ 分量的全部极限联合矩为零；$Q^*$ 之外的行恒为零。保留所有内部方向，包括惰性方向。

令
$$
 \nu=(e_1-e_2)/\sqrt2,\quad t=\nu\cdot x,\quad
 \vartheta x=x-2\nu(\nu\cdot x),\quad\gamma_\nu=\gamma(\nu).
$$
在共轭系数并反转乘积次序的约定下，定义
$$
 \Theta\Psi_r(x)=-[\overline\Psi_r(\vartheta x)\gamma_\nu]^t,\qquad
 \Theta\overline\Psi_r(x)=-[\gamma_\nu\Psi_r(\vartheta x)]^t.
 \tag{9}
$$
则
$$
 \omega_0((\Theta F)F)\ge0
 \tag{10}
$$
在所有味和内部槽的两类场所生成的完整多项式代数上成立，其中 Schwartz 剖面支撑于 $t\ge0$；任意有限次数的完备 Schwartz 张量测试空间也包括在内。
式 (9) 可通过全部零场下降到商。这是极限代数的断言，不是有限格距反射正性。没有引入新质量、新核或依味而变的时钟。
:::

::: {.proof #pf-ou-apph-native-free-schwinger}

## 2. 精确有限源律、符号与轻场逆

在恒等链下，有限动量集合恰为
$$
 \mathcal K_{\Lambda,\eta}
 =\{\theta\bmod2\pi\mathbb Z^4:
        e^{i\theta\cdot\lambda}=\eta(\lambda)\ (\lambda\in\Lambda)\}.
 \tag{11}
$$
它有 $|\Gamma|$ 个标号，酉 Fourier 归一化为 $|\Gamma|^{-1/2}$。
这包括任意短周期和斜周期，不改变坐标方向。记
$$
 \theta_5=-\sum_{j\le4}\theta_j\bmod2\pi,\quad
 b=61/40-\sum_{j=1}^5\cos\theta_j,\quad
 F=A((\sin\theta_j)_{j\le4}-\sin\theta_5\mathbf1),\quad f=\gamma(F),
 \quad \rho=\sqrt{b^2+|F|^2}.
$$
展开 (4) 中的伴随项，得到
$$
 H(\theta)=\chi(b+if),\qquad H(\theta)^2=\rho^2I,\qquad
 \operatorname{Tr}H(\theta)=0.
 \tag{12}
$$

下面完整枚举零点，同时确定间隙及例外情形。因 $A$ 可逆，$F=0$ 等价于五个正弦全部相等。
为此正弦选取 $w\in[-\pi/2,\pi/2]$，设 $k$ 个角等于 $\pi-w$，其余等于 $w$，均模 $2\pi$。则
$$
 (5-2k)w+k\pi=0\bmod2\pi,\qquad
 \sum_j\cos\theta_j=(5-2k)\cos w.
$$
当 $k\ge2$ 时此和至多为一。当 $k=1$ 时，约束给出 $w=\pm\pi/3$，和为 $3/2$。
故这些情形都有 $b>0$，后一情形为 $b=1/40$。当 $k=0$ 时，恰有 $w=0,\pm2\pi/5$，
其和分别为 $5$ 和 $5(\sqrt5-1)/4$，都大于 $61/40$。第二个不等式由 $12500>12321$ 得到。
端点 $w=\pm\pi/2$ 违反乘积约束，因此端点的写法歧义不增加任何情形。
所以 $b,F$ 不会同时为零。由紧致性，$\min_{\mathbb T^4}\rho>0$。
无迹性及 (12) 表明每个动量处恰有两个正特征值与两个负特征值。
因而在恒等链下，对每个集合 (11) 都有 $\dim P=\dim Q=32|\Gamma|$。

令 $n=32|\Gamma|$，令 $s_{\Gamma,\eta}$ 为实际线 $L$ 中的预定单位元，并令
$e_F=(\bigwedge q)\otimes(\bigwedge p)^\vee$。精确的未归一化源泛函仍为
$$
 I(T)=\frac{e_F}{s_{\Gamma,\eta}}
 [c_1\cdots c_n\bar c_1\cdots\bar c_n]\,
 e^{-\bar cD_Lc}T(pc,\bar c q^*).
 \tag{13}
$$
不更换相位。令 $\xi=(c_1,\ldots,c_n,\bar c_1,\ldots,\bar c_n)$，将独立奇源 $s_i$ 放在左侧，则 $s_I^\uparrow$ 的系数为
$$
 \frac{e_F}{s_{\Gamma,\eta}}
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\xi_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{14}
$$
展开 $\prod_i(1+s_i\xi_i)$ 即得此式：把源移到左侧产生三角指数，将补集与选中的场列表拼接则产生置换符号。
因此所有独立源，包括零方向，都已指定。

当 $D_L$ 可逆时，以 $I(1)$ 归一化给出
$$
 I(1)=\frac{e_F}{s_{\Gamma,\eta}}(-1)^{n(n-1)/2}\det D_L,\qquad
 \frac{I(e^{uc+\bar c v})}{I(1)}=e^{uD_L^{-1}v}.
 \tag{15}
$$
提取符号为 $+1$，此处使用上述 $n$。单对变量提取出的多项式为 $D+uv$；逐对展开即得 (15)。
若把行源移到左侧，$\bar c v=-v\bar c$，与 (14) 一致。对环境空间源，代入 $u\mapsto up,\ v\mapsto q^*v$。
在 $p\mapsto pU,\ q\mapsto qV$ 下，坐标变为
$c_{\rm old}=Uc_{\rm new},\ \bar c_{\rm old}=\bar c_{\rm new}V^*$。
最高系数提取乘上 $\det U/\det V$，而 $e_F$ 乘上其逆。
所以精确源律与标架无关，采用相对对偶定向而非其倒数。
不假设 $e_F/s_{\Gamma,\eta}$ 为正；它在归一化函数中约去。

Overlap 符号为 $D=1+(b+if)/\rho$。对 Hermitian 矩阵 $f$ 对角化可见，其零点恰为 $F=0,b<0$，即三个中心 (5)。
离开这些中心，$DP=QD=2QP$，所以 $D^{-1}Q$ 取值于 $P$，是在环境坐标下的实际轻场逆。直接求逆得到
$$
 C(\theta)=pD_L^{-1}q^*=D^{-1}Q
   =\left(\frac12-\frac{if}{2(\rho+b)}\right)Q.
 \tag{16}
$$
在重动能零点 $F=0,b>0$，有 $\rho+b=2b>0$，故 (16) 分式的完整分母为 $2(\rho+b)=4b>0$，且 $C=Q/2$，没有额外极点。只有在 $F\ne0$ 时才可写为
$$
 C=\frac12Q-\frac{i\gamma(F)(\rho-b)}{2|F|^2}Q.
 \tag{17}
$$
在重零点应使用 (16)，不用约分后的表达式 (17)。特别地，
$$
 QC=Q/2,\qquad SC=-\frac{if}{2(\rho+b)}Q.
 \tag{18}
$$
接触项被保留。协方差并不是直接宣称的未投影 Dirac 传播子。
同类收缩为零，且 $\omega(\bar\psi_j(y)\psi_i(x))=-C_{ij}(x-y)$。

当有限动量集合采到轻中心时，$P=S$，每个槽的轻块有两个零列和两个零行。其他动量处为双射。
对任何奇异有限矩阵，(13)–(14) 仍然适用。在奇异标架中，密度为
$\prod_{j=1}^\ell(1-\sigma_j\bar c_jc_j)$，其中 $\sigma_j>0$ 是非零奇异值。
必须插入每个零列和零行。对每个正奇异值配对，要么两个变量都插入，要么都不插入而由所示密度项提供。
提取保留原始排序符号。真空恰在存在零模时为零，最高源始终存活；只插入零变量所得的复系数等于原始提取符号、
$\prod_j\sigma_j$ 与模为一的单位线坐标的乘积；该复系数的模为上述奇异值乘积，空乘积取一。不在这样的零点指定逆或归一化真空。
对一般复特征标，轻中心是否出现恰由 (11) 判定，不使用特殊的实自旋判据。

在无限格上使用 Fourier 协方差为 (16)、带原始 Wick 符号的归一化 Gaussian 泛函。
第 3 节证明其极点局部可积，从而无需无限行列式、删除零模或增添质量即可定义此端点。
它是原 Brillouin 环面上的原轻场逆。此端点不必等同于任意有限商序列的极限。

## 3. 留数与同一个原始单纯形几何

在每个 $\theta_r$ 处求导得到
$$
 dF=c_rA(I+J)d\theta=c_rB\,d\theta,\qquad
 db=\sum_{j\le4}(\sin\theta_j-\sin\theta_5)d\theta_j=0.
 \tag{19}
$$
导数行列式为 $\sqrt5\,c_r^4>0$，所以全部味具有相同手征性。在固定小邻域内，Taylor 公式给出
$$
 F(\theta_r+k)=c_rBk+O(|k|^2),\qquad
 b(\theta_r+k)=-\mu_r+O(|k|^2).
$$
将这些邻域选得互不相交且足够小，使 $|F(\theta_r+k)|\ge c|k|$。
由于各函数光滑且 $\rho$ 有正下界，余项一致。式 (17) 给出
$$
 C(\theta_r+k)
   =R_r\frac{-i\gamma(Bk)}{|Bk|^2}Q+O(1).
 \tag{20}
$$
具体而言，分子误差为 $O(|k|^2)$，分母为 $|k|^2$ 阶，与 $c_r^2|Bk|^2$ 之差为 $O(|k|^3)$，
并且 $\rho-b=2\mu_r+O(|k|^2)$。这些估计给出有界余项，不只是沿方向的展开。
在紧致补集上，$D$ 可逆且 $C$ 光滑。因此
$$
 \|C(\theta)\|\le K\left(1+\sum_r
       \operatorname{dist}(\theta,\theta_r)^{-1}\right).
 \tag{21}
$$
它在 $\mathbb T^4$ 上可积，控制每个重零点和整个紫外区域；在三个孤立极点处任意赋值不改变 Fourier 分布。

五个向量 $Ae_j$（$j\le4$）及 $-A\mathbf1$ 的 Gram 矩阵为 $\delta_{ij}-1/5$，包括第五个向量。
故原坐标度量恰为 $g=A^2$。对共同物理位置 $x=aAn$，Fourier 对偶给出 $k=aAp$，从而
$$
 \frac a{R_r}C(\theta_r+aAp)\longrightarrow
       \frac{-i\gamma(p)}{|p|^2}Q\quad(p\ne0).
 \tag{22}
$$
测度变为 $d^4k=da^4d^4p$。因而原生两点场的振幅为 $da^3R_r$；(7) 中两个正因子
$\lambda_r$ 和 $a^{-3/2}$ 将其消去。这是由留数确定的场归一化，不是物理单位或耦合的预言。

定理中的法向在几何上为
$$
 \nu=\frac{Ae_1-Ae_2}{|Ae_1-Ae_2|}=(e_1-e_2)/\sqrt2,\qquad
 t(aAn)=a(n_1-n_2)/\sqrt2.
 \tag{23}
$$
反射交换坐标 1 和 2，与 $A$ 对易，是 $g$ 的等距变换，并固定每个 $\theta_r$。
所以在共轭线性反射下，(7) 的载波恰变为同一味的对偶行载波。
一个共同度量、物理坐标映射和时间就已足够，没有依赖 $r$ 的时间重标度。

## 4. 完整涂抹收敛与舍弃分量的控制

采用 $\widehat f(p)=\int e^{-ipx}f(x)\,d^4x$，逆变换测度为 $d^4p/(2\pi)^4$。
在这些精确坐标下，Poisson 求和为
$$
 v_a\sum_n f(aAn)e^{-ikn}
   =\sum_{\ell\in\mathbb Z^4}
       \widehat f\bigl(B(k+2\pi\ell)/a\bigr).
 \tag{24}
$$
可在倒格上周期化 Schwartz 函数来证明：其第 $n$ 个 Fourier 系数为 $v_af(aAn)$，这由 $k=aAp$ 得到。
由 Schwartz 衰减，所有 Fourier 和及其导数和均绝对收敛，因此不引入条件求和或混叠约定。

选取光滑实截断 $\zeta_r$，支撑于固定的互不相交小中心邻域，并在各中心附近等于一。
反复分部积分表明其 Fourier 核快于任意幂衰减。
它们是原场的固定光滑局部动量读出；源按同一乘子拉回，不改变作用量或场内容。
先在同味配对的两个场上都加读出。换元 $\theta=\theta_r+aAp$ 后，精确被积式为
$$
 \begin{aligned}
 &\frac{d^4p}{(2\pi)^4}\,\zeta_r(\theta_r+aAp)^2\\
 &\quad\times\left(\sum_{\ell\in\mathbb Z^4}
 \widehat f(-p+2\pi B\ell/a)\right)
 \frac a{R_r}C(\theta_r+aAp)
 \left(\sum_{\ell'\in\mathbb Z^4}
 \widehat h(p+2\pi B\ell'/a)\right).
 \end{aligned}
 \tag{25}
$$
因子 $a/R_r$ 来自 $\lambda_r^2a^{-3}da^4=a/R_r$，包含晶胞行列式。
相反的变换自变量来自有序核 $e^{i\theta\cdot(n-m)}$：在计入混叠前，列载波给出 $\widehat f(-p)$，行载波给出 $\widehat h(p)$。

列采样变换等于连续变换 $\widehat f(-p)$ 加上位于 $-p+2\pi B\ell/a$ 的非零混叠项；行采样变换则为 $\widehat h(p)$ 加上位于 $p+2\pi B\ell'/a$ 的非零混叠项。下面的范数界适用于两种符号，改号时只需重新编号倒格提升。
在截断支撑的足够小中心提升上，存在 $c>0$ 使
$$
 |p+2\pi B\ell/a|\ge c(|p|+|\ell|/a),\qquad \ell\ne0.
$$
这是由 $B$ 可逆以及该提升上的 $|k+2\pi\ell|\ge c'(|k|+|\ell|)$ 得到的。
以大于 $N+4$ 的指数对 Schwartz 界求和，得到每个完整采样变换的界
$C_N(1+|p|)^{-N}$，对 $0<a\le1$ 一致。在每个固定 $p$ 处，非零混叠项趋于零。
由 (20)–(21)，在此支撑上有
$$
 \|(a/R_r)C(\theta_r+aAp)\|\le K/|p|.
 \tag{26}
$$
乘以 $a$ 的有界项可被吸收，因为 $|p|\le K'/a$。在支撑外将被积式延拓为零，它受控于
$$
 K(1+|p|)^{-N}|p|^{-1},\qquad N>4.
 \tag{27}
$$
该函数在零点附近可积，因为径向积分为 $r^2dr$，在无穷远也可积。
结合 (22)–(24) 使用控制收敛，便证明了加读出的同味配对满足 (8)。

移去读出不会丢失原始光滑源。正位移采样变换
$$
 F_{r,a}(\theta)=\sum_\ell
       \widehat f(B(\theta-\theta_r+2\pi\ell)/a)
$$
在环面上一致有界，且为 $O(a^N)$（对每个 $N$），只要所在集合与 $\theta_r$ 分离。
同一求和估计证明这两点。对于 (25) 中列变换所需的负位移，也有相同界；改号后可重新编号倒格提升。
Brillouin 积分前，两点配对的因子为 $\lambda_r\lambda_sa^{-3}$，其协方差由 (21) 可积。
同味时，在 $\zeta_r=1$ 的区域外，两个变换都为 $O(a^N)$，故移去截断引起的变化至多为 $K_Na^{2N-3}$。
异味时，每个位置至少有一个变换为 $O(a^N)$：分别考虑互不相交的中心邻域及其紧致补集即可。
混合配对受 $K_Na^{N-3}\to0$ 控制，其中 $N>3$。
这些界包括其他极点、接触项及重叠的时空测试支撑。若读出互不相交，混合配对恰为零。
与全部轻中心分离的载波，或在它们附近为零的固定光滑读出，由相同估计具有为零的标度极限矩。
因此原调制源等于其读出加上已证为零的余项，而不是在新理论中的插入。

式 (18) 还直接控制接触项。$Q$ 列的原生协方差为 $Q\delta_{nm}/2$，其同味涂抹配对为
$$
 \frac{\lambda_r^2a^{-3}v_a^2}{2}
       \sum_n f(aAn)Qh(aAn)
 =\frac a{2R_r}\left(v_a\sum_n f(aAn)Qh(aAn)\right)\longrightarrow0.
 \tag{28}
$$
括号内有界，并由零动量处的 (24) 或 Schwartz Riemann 和趋于连续积分。
混合载波的绝对值也受同一个 $O(a)$ 界控制。$Q^*$ 之外的行严格为零。
因而环境空间的每个自旋分量都已处理。

对次数 $2m$，Gaussian 规则是带符号配对的有限和。
(7) 的每个收缩都由上述估计有界且收敛，故每个有限乘积都收敛，并严格保留原有符号。奇数次矩为零。
在含零分量的矩中，每个配对都含一个趋零因子，其他因子有界，故整个矩趋零。
内部收缩是这些矩的有限线性和。在恒等链下，十六个槽都有相同的协方差 $C\otimes I_E$；跨槽收缩为零。
惰性分量与所有其他槽具有完全相同的极限，不假设任何手征或内部截断。

还需说明这确实给出联合 Schwartz 分布收敛。
在一个固定配对中，对列端点置 $\epsilon_i=+1$，对行端点置 $\epsilon_i=-1$，并令 $j(i)$ 指明其配对。
连续联合变换的自变量为 $-\epsilon_i p_{j(i)}$，每对有一个独立的 $p_j$：列为 $-p_j$，行为 $+p_j$。
将原始衰减指数取得足够大，联合 Schwartz 变换限制到这些变量后有界于
$C_N\prod_j(1+|p_j|)^{-N}$。对全部 $2m$ 个变量做 Poisson 求和，得到与 (24) 一样绝对收敛的倒格和，此时维数为 $8m$，自变量为 $(-\epsilon_i p_{j(i)}+2\pi B\ell_i/a)_i$。
同一个中心提升论证控制其混叠项。各中心片的控制函数为
$$
 C_N\prod_{j=1}^m (1+|p_j|)^{-N}|p_j|^{-1},
$$
在乘积空间上可积。非中心片具有任意高的 $a$ 幂，可选得大于固定总归一化幂次；由 (21)，$\|C\|^{\otimes m}$ 可积。
每个配对都可用控制收敛。每个固定次数下的估计只涉及有限多个 Schwartz 半范数，因此在完备 Schwartz 张量积上也连续。
紧支撑 $C^\infty$ 剖面包含在内。未涂抹点乘积及 delta 型时间平面插入不属于这一正则类。

## 5. 符号正确的单生成元反射型

用 $\mathcal C$ 表示 (8) 的自旋协方差。离开零点，
$$
 \mathcal C(z)=S\gamma(z)Q/(2\pi^2|z|^4).
 \tag{29}
$$
例如，对标量 Fourier 核 $1/(4\pi^2|z|^2)$ 求导即可得到。
在零点使用 (8) 的 Fourier 分布，而不是未指定的接触延拓。下面的部分 Fourier 计算也直接确定所有所需配对。

对于密度 $e^{-\bar cD_Lc}$ 及协方差 $\omega(\psi\bar\psi)=C$，(9) 中两个负号都不可少。
部分 overlap 正性文献使用正号作用量，其基本反射符号不同；下面通过单场型检验此处的符号，不直接借用。
因 $\gamma_\nu$ 为 Hermitian 且平方为一，(9) 满足 $\Theta^2=1$。
它交换 $S$ 列和 $Q^*$ 行，因为 $\gamma_\nu S=Q\gamma_\nu$。核满足
$$
 \gamma_\nu\mathcal C(-\vartheta z)\gamma_\nu=\mathcal C(z)^*,
 \tag{30}
$$
星号表示逐点矩阵伴随。这来自 $\gamma_\nu\gamma(w)\gamma_\nu=-\gamma(\vartheta w)$ 及 (29)，也同样是 Fourier 分布恒等式。
把 (9) 作用到有序列—行对，得到 (30)；同类收缩为零。
因此 Wick 展开给出每个多项式的 $\omega_0(\Theta F)=\overline{\omega_0(F)}$。
味及内部空间的 Kronecker 因子都是实数，所以这包括槽与味的所有线性组合。

分解 $x=t\nu+z$，$z\perp\nu$，取 $k\in\nu^\perp$，$E_k=|k|$。
当 $T\ne0,\ E_k>0$ 时，初等围道积分给出
$$
 \int\frac{dp_t}{2\pi}e^{ip_tT}
  \frac{-i(\gamma_\nu p_t+\gamma(k))}{p_t^2+E_k^2}
 =\frac{e^{-E_k|T|}}2
       \left(\operatorname{sgn}(T)\gamma_\nu
                    -i\gamma(k)/E_k\right).
 \tag{31}
$$
确实，标量积分由两个极点得到 $e^{-E_k|T|}/(2E_k)$，对 $T$ 求导给出分子中的 $p_t$ 项。
集合 $k=0$ 为零测集。无质量四维乘子的局部可积性给出这些 Schwartz 涂抹下的分布恒等式。
跨半空间时间满足 $|T|=t+s>0$，仅零测边界除外。

令
$$
 U(k)=i\gamma_\nu\gamma(k)/E_k,\qquad M(k)=(1+U(k))/2.
$$
则 $U^*=U,\ U^2=1,\ [U,\chi]=0$。所以 $M$、$SMS$ 及 $QMQ$ 在各自子空间上半正定，且算子范数至多一。
在 (2) 固定的实对角手征基中，定义标量插入
$\Psi(f)=\int f_a\Psi_a$、$\bar\Psi(h)=\int\bar\Psi_a h_a$，以及 Laplace–Fourier 剖面
$$
 L_f(k)=\int_{t\ge0}e^{-E_kt}e^{ikz}f(t,z)\,dt\,d^3z,\qquad
 L_h(k)=\int_{t\ge0}e^{-E_kt}e^{-ikz}h(t,z)\,dt\,d^3z.
$$
两个单生成元型为
$$
 \begin{split}
 \omega_0((\Theta\Psi(f))\Psi(f))
 &=\int\frac{d^3k}{(2\pi)^3}L_f(k)^*[SM(k)S]^tL_f(k)\ge0,\\
 \omega_0((\Theta\bar\Psi(h))\bar\Psi(h))
 &=\int\frac{d^3k}{(2\pi)^3}L_h(k)^*QM(k)QL_h(k)\ge0.
 \end{split}
 \tag{32}
$$
核对排序符号和转置：第一个分量核为
$\omega_0((\Theta\Psi_a(x))\Psi_b(y))=[\mathcal C(y-\vartheta x)\gamma_\nu]_{ba}$，
反射的负号与反序行—列收缩的负号相消。
式 (31) 给出 $e^{-E_k(t_x+t_y)}[SMS]_{ba}$ 及相位 $e^{ik(z_y-z_x)}$。
第二个核为 $[-\gamma_\nu\mathcal C(\vartheta x-y)]_{ab}$，给出
$e^{-E_k(t_x+t_y)}[QMQ]_{ab}$ 及相位 $e^{ik(z_x-z_y)}$。这些恰为 (32)。
Hermitian 正矩阵的转置仍为正，因为 $w^*M^tw=\overline{\bar w^*M\bar w}\ge0$。
剖面在 $k=0$ 附近有界，并在空间动量上快速衰减，所以 (32) 没有无质量红外发散。

列与行生成元之间的交叉型为零，因为反射后成为行—行或列—列收缩。不同味及不同槽也正交。因此
$$
 K(u,v)=\omega_0((\Theta u)v)
 \tag{33}
$$
在含两类场、全部味和全部内部槽的完整线性生成元空间上，是 Hermitian 半正定型。

## 6. 包括内部收缩的完整多项式正性

仅限于一类场的粒子数论证不足以证明混合多项式的结论，因为任一因子内部都可能发生收缩。
下面给出完整的有限 Wick 排序论证。

令 $b(u,v)=\omega_0(uv)$ 为反对称双线性收缩。在有序外单项式上定义
$$
 \mathcal D(u_1\cdots u_n)=
 \sum_{i<j}(-1)^{j-i-1}b(u_i,u_j)
      u_1\cdots\widehat u_i\cdots\widehat u_j\cdots u_n,\qquad
 W=e^{-\mathcal D}.
 \tag{34}
$$
该符号把 $u_j$ 移到 $u_i$ 旁。反对称性保证其在外代数上良定义。
它将次数降低二，故固定次数下全部指数级数终止，且 $W^{-1}=e^{\mathcal D}$。
收缩只删除生成元，所以它保持正时间多项式。Wick 规则为
$\omega_0=\varepsilon_0e^{\mathcal D}$，其中 $\varepsilon_0$ 提取零次项。
每个完全配对在指数中恰出现一次：其配对收缩的各种先后次序抵消阶乘，保留通常的 Wick 置换符号。

由反射不变性 (30)，
$$
 W(\Theta F)=\Theta(WF).
 \tag{35}
$$
逐项看，反射共轭收缩系数并反转剩余词；删除反射后的一对所带的符号，在反序中恰为 $(-1)^{j-i-1}$。
特别是 (35) 没有省略任何奇偶符号。

在 $\omega_0(WF\,WG)$ 中，所有同半空间内部收缩相消。
对一组固定且互不相交的此类配对，每对既可来自 Gaussian 收缩，也可来自带负号的 Wick 减项。
将这些选择相加得到 $(1-1)^j$，除非该组为空，否则为零。
展开是有限的，因此只剩跨半空间配对，并有
$$
 \omega_0\!\left(\Theta W(u_1\cdots u_n)\,W(v_1\cdots v_m)\right)
 =\begin{cases}
   \det[K(u_i,v_j)]_{i,j=1}^n,&n=m,\\
   0,&n\ne m.
  \end{cases}
 \tag{36}
$$
行列式的整体符号确为正：反射词是 $(\Theta u_n)\cdots(\Theta u_1)$。
将其反转回未反序的排列产生 $(-1)^{n(n-1)/2}$，恰与该排列下全交叉 Wick 公式的符号相同，两者抵消。
此核对也包括奇数 $n$。

每个半正定 $K$ 都在其外幂上诱导正型。
将其零空间商去并完备化为 Hilbert 空间，两个可分解楔向量的内积就是其 $K$ 配对的行列式。
对有限族，也可将正 Gram 矩阵分解为 $V^*V$ 来看这一点；(36) 的行列式正是 $V$ 的列楔积之间的 Gram 内积。
所以，以同一有限楔单项式族作为行、列指标，由 (36) 给出的 Gram 矩阵半正定。

对任意正时间多项式 $F$，写成 $F=WG$，其中 $G=W^{-1}F$，并将 $G$ 展开为有限多个齐次单项式。
式 (36) 把 $\omega_0((\Theta F)F)$ 写成非负外幂范数之和，包括零次项。
这便证明混合场、不同次数与奇偶项之和，以及任意内部收缩都满足 (10)；它们都是同一空间 (33) 中单项式的有限线性组合。
原混合多项式无需具有粒子数对角形式；其内部收缩已经由 $W^{-1}$ 纳入。

由 (28) 和第 4 节的配对论证，$Q$ 中的列具有全部联合矩为零的性质；$Q^*$ 之外的行严格消失。
它们生成一个矩零理想。式 (9) 将它映到自身，因为 $\gamma_\nu$ 交换常手征子空间，且载波由 (23) 固定。
所以反射下降到实际极限场商，而不是人为独立四自旋扩张上的正性。

对闭半空间支撑的 Schwartz 剖面，可以直接使用 (32)，也可乘一个光滑截断，使之在 $t\le\epsilon$ 为零、在 $t\ge2\epsilon$ 为一。
一个在 $t<0$ 为零的光滑函数在零点是平坦的；任意高阶 Taylor 估计表明，包括截断导数在内，它在每个 Schwartz 半范数中收敛。
第 4 节的连续性估计将正性传到此极限。
可分解联合剖面的有限和在完备 Schwartz 张量空间中稠密；同样的连续性估计将 (36) 及正性传到每个有限次数的这些空间。
不加入尖锐边界 Grassmann 变量或奇异时间平面测试。

:::

## 7. 来源贡献、适用条件与范围

下面列出所用的确切来源及其作用。上面的证明包含实际收敛及 Gaussian 混合代数所需的依赖，不要求文献提供未陈述的原生收敛定理。

1. Auric 与 Lexa，《Omega Unification》，[修订版中的第 7.2 节](https://github.com/the-omega-institute/trureturing-books/blob/2778dd839d35ba5756f5aec8d969f47bf1c080d4/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md)，§7.2.2 及其自由 jet／味讨论：给出既有三物种窗口，并区分原生自由数据与经过修改的有限程匹配构造。这里不使用任何修改后的构造。

2. 同书[该修订版的 H.4.1–2 与 H.4.5](https://github.com/the-omega-institute/trureturing-books/blob/2778dd839d35ba5756f5aec8d969f47bf1c080d4/books/omega-unification/en/appendix-h-h16-common-sources.md)：给出全源符号、实际 $P,Q$、零模饱和、完整 $R_{16}$ 及线 $\det Q\otimes(\det P)^*$。式 (13)–(18) 保留并核对其精确自由特化。

3. 同书 [*Integral family index of the ordered native five-step kernel*](https://github.com/the-omega-institute/trureturing-books/blob/320e9ccdcc988cb0fa902d11c300797adb115457/books/omega-unification/en/appendix-h-native-integral-family-index.md)，§§1–3，尤其 (18)–(20)：给出既有中心与导数计算，本节第 2–3 节重新给出。其积分族指标定理限于紧参数维数至多二及最终充分细的光滑族，不能将此范围扩张为源收敛。

4. 同书 [*A uniform admissible domain for the native relative determinant line*](https://github.com/the-omega-institute/trureturing-books/blob/30d272801930f9e7000b88faa6754cfc3cf6acfd/books/omega-unification/en/appendix-h-native-uniform-admissible-line.md)，§§1、3、6–8：给出原始有限商、任意共同特征标、实际线、分支、稳定子、格点／Borel 丛与挠元。恒等链处于同一个普适严格可容许域内；这里没有依体积、分支或特征标而变的阈值。不将截面存在性定理作为逆界使用；实际自由逆界由 (16)–(21) 给出。

5. 同书、同一修订版的 [*An absolute determinant current on original coordinate quotients*](https://github.com/the-omega-institute/trureturing-books/blob/30d272801930f9e7000b88faa6754cfc3cf6acfd/books/omega-unification/en/appendix-h-native-absolute-current.md)，§§1、8–9：给出流与预定单位元的背景，不证明 Schwinger 收敛或正性。其相位在 (13) 中未被替换；只有有限归一化泛函存在时才约去。

6. Arthur Jaffe 与 Gordon Ritter，[*Reflection Positivity and Monotonicity*，arXiv:0705.0712v2](https://arxiv.org/pdf/0705.0712v2)，§4、定理 5 及 §4.3：给出静态几何上连续 Dirac／Clifford 单粒子正性及其 Fourier 机制。这里的平直几何为平凡联络、常 Clifford 矩阵、有限自旋／内部／味重数及等距反射 (23) 下的 Euclidean $\mathbb R^4$。不把其预解式定理直接当作有界无质量 $L^2$ 逆使用；局部可积性及 (31)–(32) 直接证明所需的无质量断言。

7. Carl Handrack 与 Manfred Salmhofer，[*Reflection positivity in free fermionic theories*，DOI 10.1007/s11005-026-02191-4](https://doi.org/10.1007/s11005-026-02191-4)，§§2、5 及附录 A：给出从协方差到 Gaussian 外幂的已有论证，以及对内部收缩的 Wick 排序处理。其有理分类假定 $i\mathbb R$ 上无极点，§2 的基本协方差有正质量，故不把无质量极点 $1/z$ 说成该分类的直接实例。这里沿用 §5 的机制，(34)–(36) 按其附录 A 的有限 Wick 排序思路，显式证明两类场和内部收缩所需的版本；连续性条件在第 4 节证明。

8. Yoshio Kikukawa 与 Kouta Usui，[*Reflection Positivity of Free Overlap Fermions*，arXiv:1005.3751v3](https://arxiv.org/html/1005.3751v3)，§§II–IV：使用标准四方向 Wilson 核、$0<m\le1$、归一化 $D=(1+X/\sqrt{X^*X})/2$、时间反周期的偶数矩形格及所规定的反射和 Weyl 读出。这些条件不同于这里的原生质量、几何、归一化及完整投影代数，不为 (4) 援用该定理。其作用量符号差异通过 (32) 直接匹配。

9. Zhiyao Lu 与 Shu-Heng Shao，[*On reflection positivity of lattice chiral fermions*，arXiv:2611.20084v1](https://arxiv.org/html/2611.20084v1)，引言及 §3.2：给出标准有限格距 overlap-Weyl 障碍，包括无限 Brillouin 表述及限制可观测量的注意事项。其引言明确未排除连续极限中涌现正性。原生[有限反射障碍来源](https://github.com/the-omega-institute/trureturing-books/blob/2778dd839d35ba5756f5aec8d969f47bf1c080d4/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md)，§§1–2、5–6，保留有限盒／共享层及连续全场的假设。两者都不被当作连续统反例；这里不要求也不声称有有限格距的正性提升。

这是 Fourier 端点上的自由恒等链定理。它不提供相互作用连续统测度、镜像解耦或物理世代选择。
Q1 仍需共同作用量、规范／重阈值、绝对单位及 Higgs 层级；Q2 仍需恰好三个相互作用手征代，以及具有镜像解耦、正性、局域、规范不变且无倍增子的连续统测度。
Q3 仍需同一真空中的味、中微子、质子及六维算子结论；Q4 仍需 Lorentzian 螺旋度二传播、Newton 归一化及暗能量。
本证明不使用 RH。账目仍为 4/4 MODEL、0/4 第一性原理。
不假设一般的线性误差或投影等价原则，也不由检索未命中推断新颖性。
