# J.5.7 部分读法：三层归结与各自的充要条件 {#sec-klein64-partial-readings}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)「只留一半标签」证明了：只留 $u$、只留 $v$，以及一半标签的每一格都是一组或整个 $S$ 的乘积型读法，都归结为丢掉标签；其余的部分读法没有讨论。这里把任意一种部分读法写成一拍，回答它什么时候归结为丢掉标签。设 $0<\eta<1$，“归结”分三层，各有充要条件。(a) 每一拍都与丢掉标签的一拍相同：当且仅当每一格都是“盲格”，共 $981$ 种读法。(b) 对每个态，第一拍就抹掉叶内的结构：当且仅当每一格的叶内平均为零，且两个转动平均至少有一个为零。(c) 从第二拍起逐拍相同：当且仅当格与格之间的一个代数条件成立。(a) 推出 (b) 与 (c)；(b) 与 (c) 互不包含：两半都按同一条轴配对的读法满足 (c) 而不满足 (b)，“混合读法”满足 (b) 而不满足 (c)。凡每一格的叶内平均为零的读法（(b) 的全部都在其中），归宿作为 $(s_0,x_0)$ 的函数与丢掉标签时相同。

一拍只通过各格的格内平均映射与格的大小依赖于读法：两种读法给出同一拍，当且仅当每个格内平均映射所占的标签数相同。这样的类太多（在标签的对称下不少于 $5.8\times10^{41}$ 类），所以本页不按拍分类，只给上面三层的判据与几个族。没有证明的有两件：叶内平均不为零、又不满足 (c) 的读法的归宿；网格读法里不满足 (c) 的读法，在各自至多两个例外的 $c$ 上是否仍不满足 (c)。

下面的结论都是由推广 J.5 第三种接法的读法（`MODEL`）出发的手工推导。其中的计数是用整数精确算术逐个枚举得到的，标“精确枚举”，枚举的对象与规模在各处写明；只有浮点证据的标 `NUM`。另用到一条文献结果（独立同分布变量的强大数律，期望可以是 $-\infty$）。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率；$D_\eta$、$\Theta$；$s=2a-1$、$x=2g$，结论 9 的 $y$（下面推广）；$X$；门 $T_{u,v}=L_uR_{\bar v}$、$G_{u,v}=J\circ T_{u,v}$、$O_{u,v}=X\otimes G_{u,v}$ 与集合 $S$；$L_a$、$R_a$（「九个矩阵的方阵」第 4 条）；丢掉标签的一拍 $\bar{\mathcal T}$ 与保留标签的一拍 $\mathcal T_{u,v}$；结论 2 的 $x_*$ 与 $h_0(x)=2cx/(1+c^2x^2)$（即结论 2 第 2 条的一维映射）。沿用 [J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)：叶内的系数矩阵 $\mathsf K$（行是左指标、列是右指标，即 J.5 结论 9 第 5 条的 $\zeta^{LR}$）、转动 $\operatorname{rot}(u)$ 与 $\chi(y)=2y/(1+y^2)$；$\operatorname{rot}(i)=\operatorname{diag}(1,-1,-1)$ 是绕 $i$ 轴的半周转动。本页的态都是实对称的，这是 J.5 沿用 J.3 的约定；(b) 的充分性只对实对称的态成立，反例见「三层归结」里 (b) 的充分性的证明；(a) 的判据对复厄米的态照样成立，因为盲格的 $\mathfrak A_F$ 与 $\mathfrak A_{S\times S}$ 在 $4\times4$ 复矩阵上也是同一个线性映射。本页另引入、只在本页有效的记号：两组 $S_+$、$S_-$；读法 $\mathcal P$、格 $F$ 与一拍 $\mathcal T_F$；网格读法的两个分划 $\mathcal P_u$、$\mathcal P_v$；三项平均 $\bar r_u(F)$、$\bar r_v(F)$、$\mathsf M_F$；格内平均映射 $\mathfrak A_F$；跨叶块的两个向量 $\vec b_{\mathrm L}$、$\vec b_{\mathrm R}$；一拍里平方之前的 $8\times8$ 矩阵 $Y$ 与其集合 $\mathcal Y_F$。$\mathcal P$ 与正文的 $\mathcal P_n$ 无关；$F$ 与结论 9 第 5 条的格同义，与 J.5「双叶输出平面」一节的 $F=\operatorname{diag}(1,-1)$、结论 4 的证明等处的 $F_a$ 无关；$\mathfrak A_F$、$\mathsf M_F$ 与 [J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk) 的 $\mathfrak A(x,y)$、[J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-slow-diffusion) 的 $\mathsf M$ 无关；$Y$ 不是结论 1 证明里的四阶块；$\mathcal Y_F$ 与 J.5.1 的 $\mathcal Y^{\nu}_n$、[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin) 的 $\mathcal Y^{(l)}_n$ 无关，它定义里的 $Z$ 与 J.5 的 $Z=\operatorname{diag}(1,-1)$ 无关。字母 $a$ 沿用 J.5 的两种用法：$s=2a-1$ 里的叶权重，以及 $L_a$、$\mathsf K_{aa'}$ 的下标；「例子」里的轴 $a,b\in\{i,j,k\}$ 是后一种，那里的 $b$ 也与结论 9 的四元数 $b$ 无关。单项矩阵 $W$ 与 J.5 方阵一节的 $W=XZ$ 无关。证明与例子里临时用的字母只在所在的那一段有效：标签置换 $\pi,\pi_1,\pi_2$，组里取定的元 $u_\sigma$，克莱因四元群的元 $h$、$h'$，计数 $w$ 与函数 $f,\phi_1,\phi_2$，标量 $\alpha,\delta,\gamma$，标量 $t,d,e$，向量 $z,z',\tilde x,\tilde x'$、$\vec w$、$e_a$、$o_u,o_v$，矩阵 $C$、$\Delta$、$Y_1$，集合 $U$，范数 $\mathsf a_n,\mathsf b_n$（与 J.5.2 的 $\mathsf a$、$\mathsf b$ 无关），正数 $\varepsilon,\epsilon_n,\tilde y_n,\xi$，拍数 $m$。

## 读法、格与盲格

**读法（`MODEL`）。** 一种读法 $\mathcal P$ 把六十四个标签 $S\times S$ 分成若干互不相交的格 $F$。每拍门照旧独立均匀地抽取，观察者只知道它落在哪一格，于是在格内平均：抽到格 $F$ 的概率是 $\lvert F\rvert/64$，这一拍是

$$
\mathcal T_F(\rho)=\Theta\Bigl(D_\eta\Bigl(\tfrac1{\lvert F\rvert}\sum_{(u,v)\in F}O_{u,v}\,\rho\,O_{u,v}^{\!\top}\Bigr)\Bigr).
$$

最小的例子是“只留 $u$”：八格 $\{u\}\times S$，每格八个标签。丢掉标签是一格 $S\times S$，$\mathcal T_{S\times S}=\bar{\mathcal T}$；保留标签是六十四个单点，$\mathcal T_{\{(u,v)\}}=\mathcal T_{u,v}$。结论 9 第 5 条的乘积型读法每格是 $F_u\times F_v$；其中两半各取 $S$ 的一个分划 $\mathcal P_u$、$\mathcal P_v$、格取遍 $A\times B$（$A\in\mathcal P_u$，$B\in\mathcal P_v$）的，叫网格读法。八个元的集合有 $4140$ 个分划，所以网格读法有 $4140^2$ 种。

**两组与三项平均（手工推导）。** $S_+$ 是 $(1\pm i\pm j\pm k)/2$ 里 $i,j,k$ 的系数负号个数为偶数的四个，$S_-$ 是另外四个；这就是结论 9 第 5 条的两组。$S_+$ 的元把 $i,j,k$ 带符号地轮换成 $j,k,i$，$S_-$ 的元按相反的方向轮换；同一组里 $\operatorname{rot}(u)$ 彼此相差克莱因四元群的一个元（恒等与 $\operatorname{diag}(1,-1,-1)$、$\operatorname{diag}(-1,1,-1)$、$\operatorname{diag}(-1,-1,1)$），每组之和为零。对一个格 $F$，记

$$
\bar r_u(F)=\frac1{\lvert F\rvert}\sum_{(u,v)\in F}\operatorname{rot}(u),\qquad \bar r_v(F)=\frac1{\lvert F\rvert}\sum_{(u,v)\in F}\operatorname{rot}(v),\qquad \mathsf M_F\mathsf K=\frac1{\lvert F\rvert}\sum_{(u,v)\in F}\operatorname{rot}(u)\,\mathsf K\operatorname{rot}(v)^{\!\top}.
$$

前两个是 $3\times3$ 矩阵，$\mathsf M_F$ 是 $3\times3$ 矩阵上的线性映射，称为叶内平均。乘积型的格 $F_u\times F_v$ 上，$\bar r_u=\bar r(F_u)$、$\bar r_v=\bar r(F_v)$（结论 9 第 5 条的记号），$\mathsf M_F\mathsf K=\bar r(F_u)\,\mathsf K\,\bar r(F_v)^{\!\top}$。$\bar r(A)=0$ 当且仅当 $A$ 是 $S_+$、$S_-$ 或 $S$（下面「盲格」第 2 条的特例）。

**格内平均映射（手工推导）。** 每个 $4\times4$ 实矩阵（对称或不对称）唯一地写成 $y_0I+L_x+R_{x'}+\sum_{a,a'}\mathsf K_{aa'}L_aR_{a'}$，$x,x'$ 是纯虚四元数，看成 $(i,j,k)$ 坐标下的三维向量（J.5 结论 9 的证明）。记 $\mathfrak A_F(Y)=\tfrac1{\lvert F\rvert}\sum_{(u,v)\in F}T_{u,v}\,Y\,T_{u,v}^{\!\top}$，则

$$
\mathfrak A_F\Bigl(y_0I+L_x+R_{x'}+\sum_{a,a'}\mathsf K_{aa'}L_aR_{a'}\Bigr)=y_0I+L_{\bar r_u(F)x}+R_{\bar r_v(F)x'}+\sum_{a,a'}(\mathsf M_F\mathsf K)_{aa'}L_aR_{a'},
$$

而 $\tfrac1{\lvert F\rvert}\sum_FO_{u,v}\rho O_{u,v}^{\!\top}=(X\otimes J)\bigl((\mathrm{id}_2\otimes\mathfrak A_F)\rho\bigr)(X\otimes J)^{\!\top}$，$\mathfrak A_F$ 作用在 $\rho$ 的四个 $4\times4$ 块上。$\mathfrak A_{S\times S}(Y)=\tfrac14\operatorname{Tr}(Y)\,I$。证明：$O_{u,v}=X\otimes(J\,T_{u,v})$，$T_{u,v}=L_uR_{\bar v}$ 的共轭把 $L_a$ 换成 $L_{ua\bar u}$、$R_{a'}$ 换成 $R_{va'\bar v}$、$L_aR_{a'}$ 换成 $L_{ua\bar u}R_{va'\bar v}$，不动 $I$（「九个矩阵的方阵」第 4 条）；每组之和为零，所以对全体平均只剩 $I$ 的分量。

**标签的对称（精确枚举）。** 使门集映到自身（允许差一个符号）的 $8\times8$ 单项矩阵 $W$，即 $WO_{u,v}W^{\!\top}=\pm O_{\pi(u,v)}$ 对每个标签成立的带符号置换矩阵，在把每一叶映回自己的里面共 $768$ 个；再乘上交换两叶的 $X\otimes I_4$ 共 $1536$ 个，但 $X\otimes I_4$ 与每个 $O_{u,v}$ 交换，不带来新的置换。它们在标签上诱导 $192$ 个置换 $\pi$，其中 $96$ 个是乘积型 $(u,v)\mapsto(\pi_1(u),\pi_2(v))$，$96$ 个交换 $u,v$：$(u,v)\mapsto(\pi_1(v),\pi_2(u))$。单项矩阵的共轭与 $D_\eta$、$\Theta$ 可交换，所以 $\mathcal T_{\pi(F)}(W\rho W^{\!\top})=W\,\mathcal T_F(\rho)\,W^{\!\top}$：读法 $\mathcal P$ 与 $\pi(\mathcal P)$ 的动力学相互共轭。本页的“类”都指这 $192$ 个标签置换下的轨道。枚举时先用半整型的门在跨叶块上满支撑说明 $W$ 把每一叶映到一叶，再逐个检验这样的单项矩阵。

**盲格（手工推导与精确枚举）。** 称 $F$ 为盲格，如果 $\mathfrak A_F=\mathfrak A_{S\times S}$：在这一格里平均，与对全部六十四个门平均一样，什么也不剩。例如 $S_+\times S_+$。

1. $\mathsf M_F=0$ 当且仅当在四个组块 $S_\sigma\times S_{\sigma'}$（$\sigma,\sigma'\in\{+,-\}$）的每一个里，$F$ 是若干整行 $\{u\}\times S_{\sigma'}$ 之并，或者若干整列 $S_\sigma\times\{v\}$ 之并（空集与整块两者都算）。每个组块有 $16+16-2=30$ 种取法，所以 $\mathsf M_F=0$ 的格共 $30^4-1=809999$ 个，分 $6406$ 类。
2. $\bar r_u(F)=0$ 当且仅当对每一组 $S_\sigma$，$F$ 里第一个分量为 $u$ 的标签个数对 $u\in S_\sigma$ 是同一个数；$\bar r_v(F)=0$ 同样。
3. 盲格就是三者都为零的格。盲格共 $631$ 个，分 $28$ 类；大小只能是 $16$、$32$、$48$、$64$，个数依次是 $60$、$510$、$60$、$1$。大小为 $16$ 的盲格恰是 $\{(u,v):u\in S_\sigma,\ v\in S_{f(u)}\}$（$f$ 是 $S_\sigma$ 到 $\{+,-\}$ 的任意函数）与它们的转置，$2\cdot16+2\cdot16-4=60$ 个。

枚举：第 1 条的判据对每个组块的 $2^{16}$ 个子集逐个核对，没有例外；第 3 条的计数遍历了全部 $809999$ 个 $\mathsf M_F=0$ 的格。

证明。在 $S_\sigma$ 里取定一个元 $u_\sigma$，组里的元满足 $\operatorname{rot}(u)=\operatorname{rot}(u_\sigma)h$，$h$ 取遍克莱因四元群。记 $w_\sigma(h)$ 为 $F$ 里第一个分量在组 $\sigma$、对应 $h$ 的标签数，$w_{\sigma\sigma'}(h,h')$ 为 $F$ 在组块 $S_\sigma\times S_{\sigma'}$ 里两个分量分别对应 $h,h'$ 的标签数（取值 $0$ 或 $1$）。则

$$
\lvert F\rvert\,\bar r_u(F)=\sum_\sigma\operatorname{rot}(u_\sigma)\sum_hw_\sigma(h)\,h,\qquad \lvert F\rvert\,\mathsf M_F\mathsf K=\sum_{\sigma,\sigma'}\operatorname{rot}(u_\sigma)\Bigl(\sum_{h,h'}w_{\sigma\sigma'}(h,h')\,h\,\mathsf K\,h'\Bigr)\operatorname{rot}(u_{\sigma'})^{\!\top}.
$$

$\operatorname{rot}(u_+)$ 与 $\operatorname{rot}(u_-)$ 是方向相反的两个三轮换，非零元的位置不相交，乘上对角矩阵 $h$ 也不变，所以两组的项、四个组块的项可以分开读。$\sum_hw_\sigma(h)h$ 是对角矩阵，三个对角元是 $w_\sigma$ 在克莱因四元群的三个非平凡特征处的系数；它们全为零当且仅当 $w_\sigma$ 是常数，这就是第 2 条。$h\mathsf Kh'$ 的第 $(a,a')$ 元是 $h_{aa}h'_{a'a'}\mathsf K_{aa'}$，所以 $\mathsf M_F=0$ 当且仅当每个组块上 $w_{\sigma\sigma'}$ 在两个非平凡特征之积处的系数全为零，即 $w_{\sigma\sigma'}(h,h')=\phi_1(h)+\phi_2(h')$。取值 $0$ 或 $1$ 的这种函数，$\phi_1$、$\phi_2$ 至少一个是常数：否则取 $d=\phi_1(h_2)-\phi_1(h_1)\ne0$、$e=\phi_2(h'_2)-\phi_2(h'_1)\ne0$，记 $t=\phi_1(h_1)+\phi_2(h'_1)$；$t$、$t+d$、$t+e$ 都在 $\{0,1\}$ 里，所以 $t+d=t+e=1-t$，$d=e=\pm1$，而 $t+d+e=t+2d$ 是 $2$ 或 $-1$，不在 $\{0,1\}$ 里。$\phi_2$ 是常数就是整行之并，$\phi_1$ 是常数就是整列之并，这就是第 1 条。第 3 条的刻画由第 1、2 条直接核对。

## 一般读法的一拍

**同一拍即同一分布（手工推导与精确枚举）。** 设 $0\le\eta<1$。

1. 两种读法给出同一拍（对每个态，下一拍的态的分布相同），当且仅当对每个线性映射 $\mathfrak A$，满足 $\mathfrak A_F=\mathfrak A$ 的格的标签总数在两种读法里相同。
2. 六十四个共轭映射 $Y\mapsto T_{u,v}YT_{u,v}^{\!\top}$ 张成的空间是 $1+6+6+36=49$ 维的，所以 $\mathfrak A_F$ 落在一个 $48$ 维的仿射空间里，由 $48$ 个除以 $\lvert F\rvert$ 的计数系数决定：两组各 $3$ 个决定 $\bar r_u(F)$，两组各 $3$ 个决定 $\bar r_v(F)$，四个组块各 $9$ 个决定 $\mathsf M_F$（都是上面证明里 $w$ 在非平凡特征处的系数）。$\lvert F\rvert$ 不是 $\mathfrak A_F$ 的参数，只是它的权。
3. 一拍与保留标签的一拍相同，当且仅当每一格都是单点。
4. 例：“知道 $u$ 与 $v$ 所在的组”（十六格 $\{u\}\times S_\pm$，每格四个标签）与“只留 $u$”同拍：$\{u\}\times S_+$、$\{u\}\times S_-$ 与 $\{u\}\times S$ 的格内平均映射相同，都是 $\bar r_u=\operatorname{rot}(u)$、$\bar r_v=0$、$\mathsf M=0$。
5. 两两配对的读法（三十二格，每格两个标签）给出两两不同的拍：$64\cdot63/2=2016$ 个两元格的格内平均映射两两不同（精确枚举），所以格内平均映射的集合就定出配对。配对有 $1\cdot3\cdot5\cdots63$ 种，按拍的类数因此不少于 $1\cdot3\cdot5\cdots63/192\approx5.85\times10^{41}$。

证明。第 1 条：$\Theta$ 在迹为一的半正定矩阵上是单射（半正定的平方根唯一，迹定出比例）；$c>0$ 时 $D_\eta$ 可逆；$X\otimes J$ 的共轭可逆，且 $\mathfrak A_F$ 保持半正定与迹。所以 $\mathcal T_F\rho=\mathcal T_{F'}\rho$ 当且仅当 $(\mathrm{id}_2\otimes\mathfrak A_F)\rho=(\mathrm{id}_2\otimes\mathfrak A_{F'})\rho$。若 $\mathfrak A_F\ne\mathfrak A_{F'}$，两者在某个 $4\times4$ 实矩阵上不同；跨叶块可以是任意的 $4\times4$ 实矩阵，所以 $\mathrm{id}_2\otimes(\mathfrak A_F-\mathfrak A_{F'})$ 在 $8\times8$ 实对称矩阵上的核是真子空间。有限个真子空间盖不住态在迹一超平面里的一个开集，所以在通有的态上，不同的格内平均映射给出两两不同的下一拍，每个映射的权（所占标签数除以 $64$）就从下一拍的分布里读出。反方向是显然的。第 2 条：秩是精确计算的；系数的来历见「盲格」的证明。第 3 条：六十四个共轭映射两两不同（$\bar r_u,\bar r_v$ 部分已经是 $(\operatorname{rot}(u),\operatorname{rot}(v))$），而两个以上不同的正交映射的平均，弗罗贝尼乌斯范数严格小于正交映射的范数，不再是正交映射，也就不是六十四个之一。第 4 条：组内之和为零。第 5 条：由第 1 条，每个两元格的映射以权 $\tfrac2{64}$ 出现；类数的下界除以对称群的阶。

## 三层归结

三层分别是：

- (a) 对每个态、每条格序列，每一拍都等于 $\bar{\mathcal T}$；
- (b) 对每个态、每个格，第一拍之后两个对角块都是标量块，即叶内的九个系数全为零；
- (c) 对每个态、每条格序列，$\rho_{n+1}=\bar{\mathcal T}(\rho_n)$ 对一切 $n\ge1$ 成立。

**判据（手工推导与精确枚举）。** 设 $0<\eta<1$。对格 $F$，记 $\mathcal Y_F$ 为 $D_\eta\bigl((X\otimes J)((\mathrm{id}_2\otimes\mathfrak A_F)Z)(X\otimes J)^{\!\top}\bigr)$ 的全体，$Z$ 取遍 $8\times8$ 实对称矩阵；一拍就是 $\Theta$ 作用在 $\mathcal Y_F$ 里的一个矩阵 $Y$ 上。

1. (a) 当且仅当每一格都是盲格。这样的读法共 $981$ 种，分 $44$ 类；格的大小组合为 $16+16+16+16$（$127$ 种）、$16+16+32$（$538$ 种）、$32+32$（$255$ 种）、$16+48$（$60$ 种）、$64$（$1$ 种）。枚举：用 $631$ 个盲格对六十四个标签作精确覆盖。例：只读两半各在哪一组（四格，各十六个标签），这也就是只读门在方阵上诱导的置换（「门在方阵上的作用」的四种置换恰好对应四个组块）；只读门是带符号置换型还是半整型（两格，各三十二个标签，即两半同组或不同组）。
2. (b) 当且仅当每一格 $\mathsf M_F=0$，且 $\bar r_u(F)=0$ 或 $\bar r_v(F)=0$。对乘积型的读法，这就是每一格 $F_u\times F_v$ 至少有一半是 $S_+$、$S_-$ 或 $S$；哪一半可以逐格不同。对网格读法，这就是 $\mathcal P_u$ 或 $\mathcal P_v$ 是 $\{S\}$ 或 $\{S_+,S_-\}$：共 $2\cdot4140\cdot2-4=16556$ 种，分 $235$ 类。所以结论 9 第 5 条的充分条件，在网格读法里对 (b) 也是必要的。
3. (c) 当且仅当对一切格 $F_1,F_2$（可以相同）与一切 $Y,Y'\in\mathcal Y_{F_1}$，

   $$
   \bigl(\mathrm{id}_2\otimes(\mathfrak A_{F_2}-\mathfrak A_{S\times S})\bigr)(YY'+Y'Y)=0.
   $$

   每一格 $\mathsf M_F=0$ 时，这等价于：对一切格 $F_1,F_2$，$\bar r_u(F_2)\,\bar r_v(F_1)=0$ 且 $\bar r_v(F_2)\operatorname{rot}(i)\,\bar r_u(F_1)=0$。
4. 三者的关系。(a) 推出 (b) 与 (c)。网格读法里 (b) 推出 (c)：满足 (b) 的网格读法每一格都有 $\bar r_v=0$（或每一格都有 $\bar r_u=0$），第 3 条的两个乘积为零。网格读法里，对一切 $0<\eta<1$ 满足 (c) 的恰是 $17156$ 种，其中不满足 (b) 的 $600$ 种分 $24$ 类，同轴对读法在其中；其余的网格读法除至多两个 $c$ 外都不满足 (c)（精确枚举：对全部 $255^2$ 个乘积格，用整数精确算术检验 $F_1=F_2$ 时判据的三个 $c$ 幂系数，每格都通过的网格读法恰有 $17156$ 种；其中 $16556$ 种满足 (b)，由上一句满足 (c)，另 $600$ 种逐个检验全部格对，三个系数全为零；其余读法有一格的某个矩阵元是 $c$ 的不恒为零、至多二次的多项式，理由见下文「例子」里同轴对读法的证明）。一般 (b) 与 (c) 互不包含，例子见「例子」。

证明。(a)：由「一般读法的一拍」第 1 条的证明，$\mathcal T_F\rho=\bar{\mathcal T}\rho$ 对一切态成立，当且仅当 $\mathfrak A_F=\mathfrak A_{S\times S}$。

(b) 与 (c) 的特化都用到 $\mathcal Y_F$ 的形状。设 $\mathsf M_F=0$。$Z$ 的两个对角块对称，没有 $L$、$R$ 分量，经 $\mathfrak A_F$ 成为标量块；跨叶块 $\gamma I+L_z+R_{z'}+\cdots$ 成为 $\gamma I+L_{\bar r_u(F)z}+R_{\bar r_v(F)z'}$。换叶后右上的块是原来左下的块（跨叶块的转置）经 $J$ 共轭；转置改变 $L$、$R$ 部分的符号，而 $JL_xJ^{\!\top}=R_{\bar i\bar xi}=-R_{\operatorname{rot}(i)x}$、$JR_xJ^{\!\top}=L_{\bar x}=-L_x$（「九个矩阵的方阵」第 4 条）。$D_\eta$ 不动标量块，把跨叶块乘以 $c$。所以

$$
Y=\begin{pmatrix}\alpha I&C\\C^{\!\top}&\delta I\end{pmatrix},\qquad C=c\bigl(\gamma I+L_{\tilde x}+R_{\tilde x'}\bigr),\qquad \tilde x=\bar r_v(F)z',\quad \tilde x'=\operatorname{rot}(i)\,\bar r_u(F)z,
$$

$\alpha,\delta,\gamma,z,z'$ 各自任取。$L$ 与 $R$ 交换、都反对称，$L_x^2=-\lvert x\rvert^2I$，所以

$$
CC^{\!\top}=C^{\!\top}C=c^2\bigl((\gamma^2+\lvert\tilde x\rvert^2+\lvert\tilde x'\rvert^2)I-2L_{\tilde x}R_{\tilde x'}\bigr).
$$

(b) 的充分性：$Y^2$ 的对角块是 $\alpha^2I+CC^{\!\top}$ 与 $\delta^2I+C^{\!\top}C$，$\bar r_u(F)=0$ 或 $\bar r_v(F)=0$ 时 $L_{\tilde x}R_{\tilde x'}=0$，对角块是标量块。这里用到态是实对称的：(b) 的充分性只对实对称的态成立。反例（手工推导）：$\rho=\tfrac18\bigl((I_4+t\sqrt{-1}\,L_i)\oplus I_4\bigr)$，$0<t\le1$（$\sqrt{-1}\,L_i$ 厄米、平方为 $I_4$，所以 $\rho$ 半正定）；只留 $u$ 时 $G_{u,v}L_iG_{u,v}^{\!\top}=JL_{\operatorname{rot}(u)i}J^{\!\top}=-R_{\vec w}$，$\vec w=\operatorname{rot}(i)\operatorname{rot}(u)i$ 是单位向量、与 $v$ 无关，$R_{\vec w}$ 的对角元为零，$D_\eta$ 把它乘以 $c$，平方归一后第二个对角块是 $\tfrac{1+c^2t^2}{4(2+c^2t^2)}I_4-\tfrac{ct}{2(2+c^2t^2)}\sqrt{-1}\,R_{\vec w}$，不是标量块（随机态上的偏离见「数值」第 1 条）。必要性：取 $\rho=I/8+\varepsilon\Delta$，$\Delta$ 实对称、迹为零，$Y=I/8+\varepsilon Y_1$，$Y^2=I/64+\tfrac\varepsilon4Y_1+\varepsilon^2Y_1^2$；对一切小的 $\varepsilon$ 对角块是标量块，各阶系数就都是标量块。一阶：$Y_1$ 的对角块里叶内的部分是 $\mathsf M_F$ 作用在 $\Delta$ 的对角块的系数矩阵上，再经 $J$ 的共轭（在九个 $L_aR_{a'}$ 上是带符号的置换）与 $D_\eta$（在一个块里是 $c\,\mathrm{id}+(1-c)\operatorname{diag}$，把这九个矩阵张成的空间映到自身，$c>0$ 时可逆），所以必须 $\mathsf M_F=0$。二阶：此时 $Y_1$ 就是上面的形状，对角块里的 $-2c^2L_{\tilde x}R_{\tilde x'}$ 必须为零；$\tilde x$ 取遍 $\bar r_v(F)$ 的像，$\tilde x'$ 独立地取遍 $\operatorname{rot}(i)\bar r_u(F)$ 的像，所以两个像至少一个为零。乘积型的格上 $\mathsf M_F\mathsf K=\bar r(F_u)\mathsf K\bar r(F_v)^{\!\top}$ 为零当且仅当 $\bar r(F_u)=0$ 或 $\bar r(F_v)=0$；网格读法里，只要 $\mathcal P_u$ 有一块 $A$ 不是 $S_\pm$、$S$，$\mathcal P_v$ 的每一块都必须是。计数：$\{S\}$、$\{S_+,S_-\}$ 两个分划，两半，减去两半都在其中的 $4$ 种重复。

(c)：充分性。$\rho_1=\Theta(Y)$，$Y\in\mathcal Y_{F_1}$；条件给出 $(\mathrm{id}_2\otimes\mathfrak A_{F_2})\rho_1=(\mathrm{id}_2\otimes\mathfrak A_{S\times S})\rho_1$，所以 $\mathcal T_{F_2}\rho_1=\bar{\mathcal T}\rho_1$；$\rho_2$ 在 $M\otimes I_4/4$ 这一族里，此后每个格都与丢掉标签相同（J.5「从第二拍起门标签不起作用」）。必要性。$c>0$ 时 $D_\eta$ 可逆，由 $\Theta$ 的单射性，条件对 $\rho_1=\Theta(Y)$ 成立等价于 $\bigl(\mathrm{id}_2\otimes(\mathfrak A_{F_2}-\mathfrak A_{S\times S})\bigr)(Y^2)=0$。正定矩阵组成 $8\times8$ 实对称矩阵里的开锥，它在线性映射下的像是 $\mathcal Y_{F_1}$ 里的开集；在开集上为零的二次多项式处处为零，再把 $Y$ 换成 $Y+Y'$ 即得。特化：每一格 $\mathsf M_F=0$ 时，$YY'+Y'Y$ 的对角块里的叶内部分被 $\mathsf M_{F_2}=0$ 消去；跨叶块是 $(\alpha+\delta)C'+(\alpha'+\delta')C$，它的 $L$ 部分取遍 $\bar r_v(F_1)$ 的像，$R$ 部分独立地取遍 $\operatorname{rot}(i)\bar r_u(F_1)$ 的像，而 $\mathfrak A_{F_2}-\mathfrak A_{S\times S}$ 把它们分别乘以 $\bar r_u(F_2)$、$\bar r_v(F_2)$。

## 每格叶内平均为零的读法的归宿

**一拍的约化（手工推导）。** 设读法的每一格 $\mathsf M_F=0$。把跨叶块写成 $\tfrac g4I+L_{\vec b_{\mathrm L}}+R_{\vec b_{\mathrm R}}+\sum\mathsf K'_{aa'}L_aR_{a'}$，$\vec b_{\mathrm L}$ 就是结论 9 的 $\operatorname{Im}b$；记 $y^2=64\bigl(\lvert\vec b_{\mathrm L}\rvert^2+\lvert\vec b_{\mathrm R}\rvert^2\bigr)$，$\vec b_{\mathrm R}=0$ 时就是结论 9 的 $y$。对每个态、每个格 $F$，一拍是

$$
\bigl(s',\ x',\ \vec b_{\mathrm L}',\ \vec b_{\mathrm R}'\bigr)=\frac{\bigl(-2s,\ 2cx,\ 2c\,\bar r_v(F)\vec b_{\mathrm R},\ 2c\operatorname{rot}(i)\,\bar r_u(F)\vec b_{\mathrm L}\bigr)}{1+s^2+c^2x^2+64c^2\bigl(\lvert\bar r_v(F)\vec b_{\mathrm R}\rvert^2+\lvert\bar r_u(F)\vec b_{\mathrm L}\rvert^2\bigr)},
$$

新的跨叶块没有 $L_aR_{a'}$ 部分；两个对角块是标量块减去同一个 $16c^2L_{\bar r_v(F)\vec b_{\mathrm R}}R_{\operatorname{rot}(i)\bar r_u(F)\vec b_{\mathrm L}}$ 除以分母，下一拍就被 $\mathsf M=0$ 消去。所以一拍与叶内的结构、跨叶块的 $L_aR_{a'}$ 部分都无关。

证明。沿用「三层归结」证明里的 $Y$，$z=\vec b_{\mathrm L}$，$z'=\vec b_{\mathrm R}$，$\gamma=g/4$，$\alpha=(1-a)/4$，$\delta=a/4$。$Y^2$ 的跨叶块是 $(\alpha+\delta)C=C/4$，对角块的迹之差是 $4(\alpha^2-\delta^2)=-s/4$，$\operatorname{Tr}Y^2=4\alpha^2+4\delta^2+8c^2(\gamma^2+\lvert\tilde x\rvert^2+\lvert\tilde x'\rvert^2)$，即分母的八分之一；归一即得。

**归宿（手工推导）。** 设 $0<\eta<1$，读法的每一格 $\mathsf M_F=0$。

1. 每一格 $\lVert\bar r_u(F)\rVert+\lVert\bar r_v(F)\rVert\le1$（算子范数）。
2. 对每个态，分母不超过 $1+s^2+c^2(1-s^2)\le2$，其中 $s$ 是这一拍之前的值。
3. 对每个初态，几乎必然 $\limsup_n\tfrac1n\ln y_n\le\ln c$。
4. $s_0\ne0$：对每一条格序列，$\lvert s_n\rvert$ 递增到 $1$（$\lvert s_0\rvert<1$ 时严格递增），$s_n$ 逐拍变号，$x_n\to0$，$y_n\to0$；$x_0\ne0$ 时 $s_n/x_n=(-1/c)^n\,s_0/x_0$。态趋于结论 2 第 1 条的二周期。
5. $s_0=0$：$s_n=0$。几乎必然：$\eta<\tfrac12$、$x_0\ne0$ 时 $x_n\to\pm x_*$（符号同 $x_0$），态趋于结论 2 第 2 条带跨叶相干的闭合帧；否则（$\eta\ge\tfrac12$，或 $x_0=0$，包括 $x_0=0$ 而 $y_0\ne0$）态趋于视界 $I_8/8$。
6. 所以归宿作为 $(s_0,x_0)$ 的函数与丢掉标签时相同（$s_0\ne0$ 时对每一条格序列，$s_0=0$ 时几乎必然）。$\vec b_{\mathrm L}$、$\vec b_{\mathrm R}$ 与叶内的结构都不影响归宿。

证明。第 1 条：由「盲格」第 1 条，$F$ 在每个组块里是整行之并或整列之并。整行之并 $U\times S_{\sigma'}$ 对 $\sum\operatorname{rot}(u)$ 贡献 $4\sum_{u\in U}\operatorname{rot}(u)$，范数不超过它的标签数 $4\lvert U\rvert$，对 $\sum\operatorname{rot}(v)$ 贡献 $\lvert U\rvert$ 乘以组内之和，即零；整列之并相反；整块对两者都是零。由三角不等式，$\lvert F\rvert\bigl(\lVert\bar r_u\rVert+\lVert\bar r_v\rVert\bigr)$ 不超过各块标签数之和 $\lvert F\rvert$。

第 2 条：在 $D_\eta$ 之前，矩阵是 $(X\otimes J)\bigl((\mathrm{id}_2\otimes\mathfrak A_F)\rho\bigr)(X\otimes J)^{\!\top}$，是一个态，对角块是 $\alpha I$、$\delta I$，跨叶块是 $C/c$。半正定给出 $\alpha\delta I-CC^{\!\top}/c^2\succeq0$（$\alpha=0$ 或 $\delta=0$ 时 $C=0$），取迹得 $4(\gamma^2+\lvert\tilde x\rvert^2+\lvert\tilde x'\rvert^2)\le4\alpha\delta$，即

$$
x^2+64\bigl(\lvert\tilde x\rvert^2+\lvert\tilde x'\rvert^2\bigr)\le1-s^2,
$$

于是分母 $1+s^2+c^2\bigl(x^2+64(\lvert\tilde x\rvert^2+\lvert\tilde x'\rvert^2)\bigr)\le1+s^2+c^2(1-s^2)\le2$。这等价于 $\operatorname{Tr}Y^2\le\tfrac14$，对一切态成立。

第 3 条：分母不小于一，所以 $\lvert\vec b_{\mathrm L,n}\rvert\le2c\,\lVert\bar r_v(F_n)\rVert\,\lvert\vec b_{\mathrm R,n-1}\rvert$，$\lvert\vec b_{\mathrm R,n}\rvert\le2c\,\lVert\bar r_u(F_n)\rVert\,\lvert\vec b_{\mathrm L,n-1}\rvert$，$F_n$ 是第 $n$ 拍的格。两个向量交替传递，组成两条链：一条在奇数拍乘 $\lVert\bar r_v\rVert$、偶数拍乘 $\lVert\bar r_u\rVert$，另一条相反。记 $\mathsf a_n=\lVert\bar r_u(F_n)\rVert$，$\mathsf b_n=\lVert\bar r_v(F_n)\rVert$；奇数拍与偶数拍各是独立同分布的序列，$\ln\mathsf a_n$、$\ln\mathsf b_n$ 有上界零（可以是 $-\infty$），由强大数律（文献结果，未在本书形式化），一条链走 $2m$ 拍的对数除以 $2m$ 趋于 $\tfrac12(\mathbb E\ln\mathsf a+\mathbb E\ln\mathsf b)$。由琴生不等式与第 1 条，$\mathbb E\ln\mathsf a+\mathbb E\ln\mathsf b\le\ln(\mathbb E\mathsf a\,\mathbb E\mathsf b)\le\ln\tfrac14$，因为 $\mathbb E\mathsf a+\mathbb E\mathsf b\le1$。所以 $\limsup\tfrac1n\ln y_n\le\ln(2c)+\tfrac12\ln\tfrac14=\ln c$。

第 4 条：$\lvert s'\rvert/\lvert s\rvert$ 是二除以分母，不小于 $2/\bigl(1+s^2+c^2(1-s^2)\bigr)\ge1$，$c<1$ 时等号只在 $\lvert s\rvert=1$ 取到。$\lvert s_n\rvert$ 单调有界，相邻之比趋于一，分母趋于二，由第 2 条 $(1-c^2)(1-s_n^2)\to0$，即 $\lvert s_n\rvert\to1$。第 2 条的不等式给出 $x_n^2\le1-s_n^2\to0$ 与 $y_{n+1}^2\le4c^2(1-s_n^2)\to0$；叶内的部分不超过 $y_{n+1}^2$ 的常数倍，也趋于零。比值由约化式直接读出。

第 5 条：$x_{n+1}=h_0(x_n)\,\dfrac{1+c^2x_n^2}{1+c^2x_n^2+c^2\tilde y_n^2}$，$\tilde y_n^2=64\bigl(\lvert\bar r_v(F_{n+1})\vec b_{\mathrm R,n}\rvert^2+\lvert\bar r_u(F_{n+1})\vec b_{\mathrm L,n}\rvert^2\bigr)\le y_n^2$，$x_n$ 不变号。上界：$\lvert x_{n+1}\rvert\le h_0(\lvert x_n\rvert)$，$h_0$ 在 $[0,1]$ 上递增，所以 $\lvert x_n\rvert$ 不超过 $h_0$ 从 $\lvert x_0\rvert$ 出发的轨道，$\eta\ge\tfrac12$ 时趋于零，$\eta<\tfrac12$ 时趋于 $x_*$（结论 2 第 2 条的证明）。下界（$\eta<\tfrac12$、$x_0\ne0$）：由第 3 条，几乎必然 $\tilde y_n$ 按指数衰减，$\sum_n\tilde y_n^2<\infty$，记 $\epsilon_n=c^2\tilde y_n^2$，则 $\lvert x_{n+1}\rvert\ge h_0(\lvert x_n\rvert)/(1+\epsilon_n)$。$h_0(x)\ge x$ 在 $[0,x_*]$ 上成立，$h_0(x)\ge x_*$ 在 $[x_*,1]$ 上成立，所以 $\min(\lvert x_n\rvert,x_*)$ 每拍至多除以 $1+\epsilon_n$，有正的下界 $\min(\lvert x_0\rvert,x_*)\prod_n(1+\epsilon_n)^{-1}$：乘积因子不会把 $x$ 压到零。再任取 $0<\xi<x_*$，$h_0(x)/x$ 在这个下界与 $\xi$ 之间有大于一的下界，而 $\epsilon_n\to0$，所以 $\lvert x_n\rvert$ 有限拍内超过 $\xi$；$h_0(\xi)>\xi$，$\epsilon_n$ 足够小之后它不再低于 $\xi$。所以 $\liminf\lvert x_n\rvert\ge x_*$，与上界合起来 $\lvert x_n\rvert\to x_*$。$y_n\to0$ 由第 3 条，叶内的部分随之趋于零。第 6 条比较结论 2。

## 例子

**同轴配对的读法（手工推导与精确枚举）。** 取 $a\in\{i,j,k\}$。把 $u\in S$ 与 $S$ 里的 $\pm ua$（恰有一个符号使实部为 $\tfrac12$）配成一对，叫按 $a$ 轴配对：两个元在同一组，每组分成两对；一组的三种二加二分法恰是按三条轴的配对。例如按 $i$ 轴，$S_+$ 分成 $\{(1+i+j+k)/2,\ (1-i-j+k)/2\}$ 与 $\{(1+i-j-k)/2,\ (1-i+j-k)/2\}$。一对的转动平均是 $\operatorname{rot}(u)e_ae_a^{\!\top}$（$e_a$ 是 $a$ 轴方向的单位列向量），秩为一。两半、两组都按同一条轴配对的网格读法有十六格，每格四个标签，叫同轴对读法。

1. 它不满足 (b)：$\mathsf M_F=\bar r(F_u)\otimes\bar r(F_v)\ne0$。从单叶的态出发（权重全在一叶），落在格 $F$ 里的一拍把叶内的系数矩阵变成只有一个元的矩阵，即 J.5.3 表里“单独一个元”的平面族：记 $o_u=\operatorname{rot}(u)e_a$、$o_v=\operatorname{rot}(v)e_a$（各是一条坐标轴的正负方向），新的叶内系数矩阵是 $-\chi(d\,\mathsf K_{aa})\,o_vo_u^{\!\top}\operatorname{diag}(-1,1,1)$，只在第 $o_v$ 行、第 $o_u$ 列不为零；$o_u$ 与 $o_v$ 在同一条坐标轴上时 $d=1$，否则 $d=c$。
2. 它满足 (c)：对每个 $0\le\eta\le1$、每个态、每条格序列，从第二拍起与丢掉标签逐拍相同。所以归宿由第一拍之后的 $(s_1,x_1)$ 按结论 2 定出；$(s_1,x_1)$ 一般不只依赖 $(s_0,x_0)$：两叶等权、没有跨叶相干、一叶是纯态而另一叶平谱的态有 $s_0=x_0=0$，在 $c=\tfrac35$ 时对几个随机取的这类态，每一格给出的 $s_1$ 都不为零（`NUM`）。
3. 把其中一组（例如 $v$ 所在的 $S_-$）改按 $k$ 轴配对，第 2 条就不再成立：(c) 的判据在下面六个 $c$ 上都不满足。

第 1 条：$\mathsf M_F\mathsf K=\mathsf K_{aa}\,o_uo_v^{\!\top}$，经 $J$ 的共轭成为 $\mathsf K\mapsto-\mathsf K^{\!\top}\operatorname{diag}(-1,1,1)$（J.5.3「同一个方阵的另一种排法」第 3 条）后是 $-\mathsf K_{aa}\,o_vo_u^{\!\top}\operatorname{diag}(-1,1,1)$，只剩第 $(o_v,o_u)$ 格，$D_\eta$ 不动对角元、把非对角元乘以 $c$，平方归一由同一处第 2 条的余子式公式把那个元换成它在 $\chi$ 下的像（只有一个元时余子式矩阵为零），$\chi$ 是奇函数，即得所写的符号。第 2、3 条（精确枚举）：判据 (c) 里的每个矩阵元都是 $c$ 的至多二次的多项式（$D_\eta$ 对 $c$ 是仿射的，乘积是二次的，$\mathfrak A_{F_2}$ 与 $c$ 无关），所以在三个不同的 $c$ 上为零就恒为零。用整数精确算术，对 $\mathcal Y_{F_1}$ 由 $36$ 个基矩阵给出的全部 $666$ 个对称乘积、全部 $16\times16$ 对格检验：同轴对读法在 $c=\tfrac13,\tfrac12,\tfrac35,\tfrac57,\tfrac9{10},\tfrac17$ 都满足，按 $c$ 的幂分开的三个系数也各为零；改按 $k$ 轴的那一种在这六点都不满足。充分性不用 $D_\eta$ 可逆，所以 $\eta=0$ 与 $\eta=1$ 也在内。

**混合读法（手工推导与精确枚举）。** 观察者知道 $v$ 在哪一组；在 $S_+$ 时另外知道 $u$，在 $S_-$ 时另外知道 $v$。格是八个 $\{u\}\times S_+$（每格四个标签）与四个 $S\times\{v\}$（$v\in S_-$，每格八个标签）。每格 $\mathsf M_F=0$，前者 $\bar r_v=0$，后者 $\bar r_u=0$，所以满足 (b)，归宿与丢掉标签相同（上一节）。它不满足 (c)：$F_1=S\times\{v\}$、$F_2=\{u\}\times S_+$ 时 $\bar r_u(F_2)\bar r_v(F_1)=\operatorname{rot}(u)\operatorname{rot}(v)\ne0$。沿两种格交替出现的格序列，横向的向量每拍被转动、乘以 $2c$ 除以分母，在任何有限拍内都不消失：前一种格把 $\vec b_{\mathrm L}$ 送到 $\vec b_{\mathrm R}$，后一种送回来。整数精确算术的检验与此一致。

**J.5 点名的三种情形。**

1. 两半都只读到组内的部分信息（每格含在一组里、不是单点，且每一半至少有一组被分开）。单点不出现，每组只能整组或二加二分开，二加二分开就是按某条轴配对；每一半有 $4\cdot4-1=15$ 种（两组都整组的那一种除外），两半合起来 $225$ 种网格读法，分 $26$ 类（精确枚举）。对配对乘对配对的格，单叶的态一拍后落到平面族：两半分别按 $a$ 轴、$b$ 轴配对时，同轴对读法第 1 条的式子把 $\mathsf K_{aa}$ 换成 $\mathsf K_{ab}$、$o_v$ 换成 $\operatorname{rot}(v)e_b$。按从第几拍起与丢掉标签逐拍相同的粗分类只有浮点证据，见「数值」第 3 条。
2. 一些格只在 $u$ 上取整组、另一些格只在 $v$ 上取整组：每格 $\mathsf M_F=0$ 且总有一个转动平均为零，所以满足 (b)，归宿与丢掉标签相同；是否满足 (c) 由「三层归结」第 3 条的两个乘积判定，一般不满足，混合读法就是一例。
3. 不是乘积型的分组：盲格读法里不是乘积型的（例如只读门的类型）恰与丢掉标签相同；只读 $u\bar v$（二十三格，大小为 $1$、$3$、$4$、$8$，其中八个单点）不满足 (b)，并且对一切 $0<\eta<1$ 不满足 (c)（精确枚举：判据里不为零的矩阵元化成 $14$ 个两两不成比例的、$c$ 的至多二次的多项式，其中一个是 $c^2$，它在 $0<c<1$ 上不为零）。

## 数值（`NUM`）

1. 实态的约定：二百个随机的复厄米 $8\times8$ 态，只留 $u$、$c$ 在 $(0.05,0.95)$ 里随机，第一拍后对角块减去它的标量部分，最大元的绝对值在样本里可达 $0.1$ 的量级；同样的实对称态是 $10^{-16}$ 的量级。偏离全在虚部：虚部是反对称矩阵，由 $L_a$、$R_{a'}$ 张成，对 $v$ 平均只消去 $R_{a'}$ 的部分。所以 (b) 的充分性用到态是实的。
2. 网格读法里的 (c)：在 $c=0.6137$ 一点、用两个随机态的浮点检验，也恰好筛出 $17156$ 种满足 (c) 的读法与其中不满足 (b) 的 $600$ 种，与「三层归结」第 4 条的精确枚举一致。
3. 情形 1 的 $225$ 种读法，$c=0.6137$，在随机态上对一切格序列浮点检验前三拍：$48$ 种（$7$ 类）满足 (c)；$90$ 种（$9$ 类）从第三拍起与丢掉标签逐拍相同而第二拍不然；其余 $87$ 种（$10$ 类）第三拍仍不然。这 $87$ 种各有一条周期的格序列，就是同一格反复：沿它走的前十二拍里，每一拍这一格的结果与 $\bar{\mathcal T}$ 作用在同一个态上的结果之差（最大元的绝对值）都不小于 $0.0063$（这个数取决于所用的随机态）。

## 尚未证明的部分

- 叶内平均不为零（某一格 $\mathsf M_F\ne0$）、又不满足 (c) 的读法：归宿没有证明，叶内平谱的稳定阈值（J.5 分界 $2^{-3/2}$ 的推广）没有求出。情形 1 里第三拍仍不相同的 $87$ 种读法，随机抽格时横向的部分是否几乎必然在有限拍后消失，只有蒙特卡罗证据；是否存在从第四拍或更晚才开始与丢掉标签逐拍相同的读法，情形 1 里没有找到，一般情形不知道。
- 网格读法里不满足 (c) 的读法：在各自至多两个例外的 $c$ 上是否仍不满足 (c)，没有检验。
- 按拍的完全分类没有给出（类数的下界见「一般读法的一拍」第 5 条）。复厄米的态上 (c) 的判据没有讨论。
