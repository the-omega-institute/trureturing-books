# 原生 Hopf 读数的有限凸比较

固定一组 RH 算术滞后读数，换一对观测轴，要用多大的整数状态才能让两条 Hopf 读数逼近同一个带符号读数？一般门表的最优误差可由一个有限凸包从两侧估计。下界只需检查第一滞后，上界用一张固定的 2,841 行门表同时实现全部 23 个滞后。两侧各有明确的高度换算。

## 模型与误差

把整数四元数 $V\ne0$ 归一化为 $x=V/\|V\|$。原生 $\Omega$-FRACTRAN 门表按行优先级选择第一个使下一状态所有坐标为整数的行。每一行施加正有理倍率及恒等变换，或施加正有理倍率及 $G(V)=\ell V\bar r$，其中 $\ell,r$ 的实部为 $1/2$，其余三坐标各为 $\pm1/2$。完整状态高度是支撑轨道上整数四元数的范数上界，包含守卫标签。

取标记周期至多 41 的周期轨道混合，每条轨道以均匀相位进入同一条定常律。对滞后 $s$，记该律下的带符号缺差为 $\mathbb E[1-\langle x_t,x_{t+s}\rangle]$，沿单位虚轴 $u$ 的 Hopf 缺差为 $d_s^u=\mathbb E[1-\langle x_tu\bar x_t,x_{t+s}u\bar x_{t+s}\rangle]$。逐对最短提升要求 $\langle x_t,x_{t+s}\rangle\ge0$，包含等号的半转情形。

算术目标为 $d_s(T)=1-K(sT/41)/K(0)$，其中 $K$ 是[本附录的 RH 谱核](appendix-a-native-rh-spectral-realization.md)。跨度 $T$ 取 $[0.059999999,0.060000001]$，滞后 $s$ 取 $1,\ldots,23$。证明使用固定的算术证书：有 23 个周期二元掩码及一个常量掩码，它们的循环失配率向量以正概率混合后恰得 $d_s(T)$，其中 $d_1(T)>0$。23 个非常量掩码的标记周期之和为 710。RH 提供算术目标，下面从相邻对到固定门表的比较只需这一有限证书。[二元掩码、权重及区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/dd82ec41617ad6b96e6eed440be823e0e381c245/experiments/omega-native-shortest-lift-hopf/shortest-lifts.md#an-exact-two-axis-witness)

用四个坐标积为 $+1$ 的虚四元数符号三元组 $\sigma=(\sigma_1,\sigma_2,\sigma_3)$。对每族令 $w_0=-\sigma_1 i$，$z=A+B\sigma$。$D_m$ 表示四族中所有本原整数对 $(A,B)$ 满足 $\max(|A|,|B|)\le m$ 时得到的方向 $w=\bar z w_0 z/\|z\|^2$ 的有限集。令 $Q$ 为下述固定门表使用的最大标签。

给定正交单位轴 $a,b$，$P_m(a,b)$ 是 $(1,1)$ 到以下读数对凸包的最大范数距离：
$$
 \big(2(1-(a\cdot w)^2),\,2(1-(b\cdot w)^2)\big),\qquad w\in D_m.
$$
$E(H,T)$ 是完整状态高度至多 $H$ 的原生表和定常律中，两轴最大相对误差 $|d_s^u/d_s(T)-1|$ 的下确界。这里遍历两轴和所有正缺差滞后，要求每个采样对最短且带符号缺差恰为 $d_s(T)$。空集的下确界为 $+\infty$。若考察平面 $P$ 上所有单位轴，则用 $E_P(H,T)$ 表示相应下确界，用 $P_m(P)$ 表示 $\|I_P-2M|_P\|_{\rm op}$ 的最小值，$M$ 遍历 $ww^{\mathsf T}$（$w\in D_m$）的凸包，$M|_P$ 是正交压缩。

::: {.theorem #thm-ou-native-hopf-profile title="原生 Hopf 误差的有限凸比较" status="written-proof" proof="pf-ou-native-hopf-profile" repository="https://github.com/the-omega-institute/trureturing-experiments" source="The finite optimization for any observation plane" request="https://github.com/the-omega-institute/trureturing-requests/issues/4592"}
对上述跨度 $T$、任意 $H\ge1$ 和整数 $m\ge1$，
$$
 \frac{P_{\lfloor7H\rfloor}(a,b)}{10}\le E(H,T),
 \qquad E(2Qm,T)\le P_m(a,b).
$$
同一组不等式对 $E_P(H,T)$ 与 $P_m(P)$ 成立。在整平面情形，上界的所有轴共用一条定常律。
:::

::: {.proof #pf-ou-native-hopf-profile}
**固定门表。** 对每个 $\sigma$ 取 $r=(1+\sigma)/2$、$X_0=j$、$Y_0=\sigma_1 k$ 和 $\ell=X_0(w_0r)\bar X_0$。$w_0=\bar X_0Y_0$ 且 $w_0\cdot \sigma=-1$，故 $w_0r$ 的实部为 $1/2$，其余坐标为 $\pm1/2$。以 $X_0$ 共轭保持这些条件。$G$ 把 $X_0$ 送到 $Y_0$，其逆门使用两个共轭因子。因 $z$ 与 $r$ 可交换，同样两门在 $X=X_0z$ 与 $Y=Y_0z$ 之间往返。两端点正交，且范数同为 $\sqrt{A^2+3B^2}$。相对方向为 $\bar z w_0z/\|z\|^2$。实参数时，单位 $z/\|z\|$ 绕 $\sigma$ 的共轭旋转遍历圆 $w\cdot\sigma=-1$；同时翻转 $\sigma,w$ 的符号保持二阶矩。

将 23 个掩码在四族各复制一次，给每个相位一个不同的奇素数标签 $q\equiv2\bmod3$。此类素数有无限多个：若已有有限全集且乘积为 $L$（包含 2），则 $3L-1$ 是模 3 余 2 的奇数，必有一枚不在表中的模 3 余 2 的素因子。对本原对，$q$ 不整除 $N=A^2+3B^2$。若 $B\not\equiv0\bmod q$ 且 $q\mid N$，则 $-3$ 有平方根，进而 $x^2+x+1$ 在模 $q$ 下有根，得到阶为 3 的非零元素，与 $3\nmid q-1$ 矛盾；若 $B\equiv0\bmod q$ 则 $A$ 也被 $q$ 整除，与本原性矛盾。

每行依相邻位选择 $G$、$G^{-1}$ 或恒等门，倍率取下一标签除以本行标签。正确行把带标签状态送到下一相位。异行分母标签不同于当前标签和该行的分子标签。由于任一原生字母的矩阵乘以 2 后是整数矩阵，其对载荷作用的双倍向量平方范数为 $4N$，分母标签无法整除其全部坐标。故异行不通过，标记周期保持原长；不同标签的相位不能有相同整数态，也由 $q\nmid N$ 得出。把恒等保持行放在末尾，未标记单位态只通过这一行。总行数 $4\cdot710+1=2841$。参数上限为 $m$ 时，高度至多 $2Qm$。每个相位的行号对本原启动通用，同一掩码可混合多个启动。将同一个方向混合用于每个非常量掩码，记其二阶矩为 $M$。两相位的掩码位相同时缺差为零，掩码位不同时带符号缺差为一，相对旋转是半转，因而每条轴、每个滞后都满足
$$
 d_s^u=d_s(T)\,2(1-u^{\mathsf T}Mu).
$$
这也覆盖零缺差滞后。[固定字母、标签与二元掩码的构造](https://github.com/the-omega-institute/trureturing-experiments/blob/018c3a3f94522ddf7c887bf5eca07c1d6069e92e/experiments/omega-native-hopf-height/README.md#keeping-the-letters-fixed)

**从一般门表转移第一滞后。** 任取正首滞后带符号缺差、相邻提升最短的源律。记相邻对 $\bar xy=c+w$，其中 $c\ge0$。以 $1-c$ 对源律加权，再除以其正期望，记新概率下的平均标量为 $\kappa$。$c=1$ 的对在新概率下无质量。令 $p=w/\sqrt{1-c^2}$。由四元数共轭，沿 $u$ 的 Hopf 缺差为 $2(1-c^2-(w\cdot u)^2)$，因此归一化首滞后 Hopf 缺差是以下函数在新概率下的期望：
$$
 f_u(c,p)=2(1+c)(1-(u\cdot p)^2).
$$
将为每个有权相邻对选择 $D_{\lfloor7H\rfloor}$ 上的混合，使方向二阶矩给出的各轴读数与 $f_u(c,p)$ 相差至多 $9c$。

若 $c=0$，取实际右因子 $r=(1+\sigma)/2$。关系 $wr=\bar x\ell x$ 的实部给出 $w\cdot\sigma=-1$。先取实参数 $z=A+B\sigma$ 表示 $w$，令 $L(U)=\ell U-Uw_0r$。$\ell V=Vwr$ 且 $z$ 与 $r$ 可交换，故 $L(V\bar z)=0$，即 $A L(V)=B L(V\sigma)$。两向量不能同为零：若 $L(V)=0$，则 $L(V\sigma)=V(w_0\sigma-\sigma w_0)r\ne0$。两个双倍余量 $2L(V),2L(V\sigma)$ 都是整数向量。取它们不同时为零的一坐标，记两整数为 $u_0,v_0$。参数比由 $(v_0,u_0)$ 给出，约去公因子后，大小至多 $4\sqrt3\,H\le7H$，因为 $\ell,w_0r$ 是单位四元数。若 $\sigma$ 坐标积为负，以 $(-\sigma,-w,-B)$ 代替 $(\sigma,w,B)$，所得二阶矩相同。于是半转的每条轴读数均精确转移。

若 $0<c<1$，从 $(c+w)r=\bar x\ell x$ 的实部得 $w\cdot\sigma=c-1$。记 $e=\sigma/\sqrt3$ 和 $h=p\cdot e=-\sqrt{(1-c)/(3(1+c))}$。写 $p=he+\sqrt{1-h^2}\,v$，其中 $v$ 是垂直于 $e$ 的单位向量。以 $h_0=-1/\sqrt3$ 替换 $h$ 得圆上的 $p_0$。映射 $t\mapsto te+\sqrt{1-t^2}\,v$ 在 $[h_0,0]$ 的导数范数不超过 $\sqrt{3/2}$，且 $0\le h-h_0\le2c/\sqrt3$，故 $\|p-p_0\|\le\sqrt2\,c$。平方投影的差至多是方向距离的两倍，因此
$$
 \big|f_u(c,p)-2(1-(u\cdot p_0)^2)\big|\le(2+4\sqrt2)c.
$$

若符号三元组的坐标积为负，则插值前同时翻转 $\sigma$ 与 $p_0$ 的符号。平方投影保持不变。对 $p_0$ 在两个参数图 $z(t)=1+t\sigma$ 与 $z(t)=t+\sigma$ 中选一个，使 $|t|\le1$。将 $p_0p_0^{\mathsf T}$ 用分母为 $m$ 的相邻网格点的两个二阶矩插值。这里 $w(t)=\overline{z(t)}w_0z(t)/\|z(t)\|^2$，$M(t)=w(t)w(t)^{\mathsf T}$。写 $U=z/\|z\|$，有 $\|U'\|\le\sqrt3$ 和 $\|U''\|\le9$，后一个界来自 $U''=-(2U'r_0'+Ur_0'')/r_0$，其中 $r_0=\|z\|\ge1$、$|r_0'|\le\sqrt3$、$0\le r_0''\le3$。乘积法则给出 $\|w'\|\le2\sqrt3$、$\|w''\|\le24$ 和 $\|M''\|_{\rm op}\le72$。以网格两端的线性权重做泰勒展开，一次项抵消，加权平方步长至多 $1/(4m^2)$，所以矩阵误差至多 $9/m^2$。网格点本原化后的参数高度至多 $m$，正好已有网格点时矩阵误差为零。[插值估计](https://github.com/the-omega-institute/trureturing-experiments/blob/d2c26144d453dacab4d6eb28f6ab888717c26963/experiments/omega-native-hopf-uniform-height/README.md#second-order-interpolation-with-the-rows-fixed)

取 $m=\lceil6H\rceil\le\lfloor7H\rfloor$。由 $2G$ 整系数和 $c=\langle V,GV\rangle/\|V\|^2>0$，有 $c\ge1/(2H^2)$；插值增加的读数误差至多 $18/m^2\le c$。总误差小于 $9c$。在加权源律下混合这些方向，得到同一二阶矩，固定表高度至多 $14QH$，每条轴的归一化误差至多 $9\kappa$。$\kappa=0$ 时转移精确。源律在任意正交三轴上归一化读数的和为 $4(1+\kappa)$，半转混合的和为 4，所以两者至少在一条轴上相差 $4\kappa/3$。

**取最优值。** 若源律实现 $d_s(T)$，且两轴最大相对误差至多 $\varepsilon$，第一滞后上两轴相对读数的平均值减一，正是加权概率下 $c+(1+c)(n\cdot p)^2$ 的期望，其中 $n$ 是观测平面的单位法向量。因此 $\kappa\le\varepsilon$，转移的读数对至 $(1,1)$ 的距离至多 $10\varepsilon$。对源律取下确界得下界，空可行集也满足。反之，有限凸包紧，最小距离取到，其方向混合以同一组概率用于全部掩码，给出上界。二维凸包中的一点至多用三个方向，故两轴上界至多用固定表的 2,131 行。对平面所有轴，取其任意一组正交基仍得 $\kappa\le\varepsilon$，而对称压缩的算子范数等于单位轴上二次型绝对值的上确界，因此两个方向的论证逐项成立。[转移与凸比较的固定源文](https://github.com/the-omega-institute/trureturing-experiments/blob/67526964e0396985173a68cb6504c06acf882888/experiments/omega-native-hopf-profile/README.md)
:::

## 同一对轴的两个参数上限

取 $a=i$、$b=(3j+4k)/5$。当 $m=6$ 时，对四族和全部 384 个带符号本原参数组合做有理运算，所得读数 $(X,Y)$ 满足 $1849X+1850Y\ge3700$。所以到 $(1,1)$ 的最大范数距离至少为 $1/3699$。取 $(\sigma,A,B)=((1,-1,-1),1,0)$ 与 $((1,-1,-1),1,6)$，读数点分别为 $(0,2)$ 与 $(21312/11881,61538/297025)$。两点连线在 $(3700/3699,3700/3699)$ 与对角线相交，达到下界。

当 $m=7$，同族参数 $(1,7)$ 得 $w=(12i+21j+28k)/37$，落在观测平面上，且 $(i\cdot w)^2=144/1369<1/2$。把这个方向与 $i$ 的二阶矩混合，并使 $i$ 方向的平方投影平均为 $1/2$。两方向均在该平面上，故 $b$ 的平方投影平均也为 $1/2$，读数对恰为 $(1,1)$。于是 $P_6=1/3699$ 而 $P_7=0$。这里的 6、7 是本原参数上限。换成完整带标签状态的高度预算时，使用定理中的 $\lfloor7H\rfloor$ 和 $2Qm$。[有限有理证书与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/67526964e0396985173a68cb6504c06acf882888/experiments/omega-native-hopf-profile/verify.py)
