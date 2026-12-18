# CM 归一化相位余量与磁能商 {#sec-ou-appb-cm-phase-reserves}

[相位网络与支撑奇偶性](appendix-b-cm-phase-cycles.md)区分了哪些支撑普遍保正。本页转向定量问题：一个来源取模后损失多少谱隙？先用单元素平方 Gram 消去得到严格半弦长与平方正弦界，再把全部相位放入同一加权能量。所有新增论证均为完整手工推导（`ARGUED`），未经 Lean 验证。

背景仍是 [76,149 行的 `grh-compact` 及 Brox、Rubinstein 简化](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)与已有的经典 RH、Dirichlet GRH 冻结结论。以下有限矩阵论证不扩展到一般 Dedekind、Hecke、Artin GRH、零点单重性或独立的完整人类 RH 证明。

## 任意维数中的锐相位余量 {#sec-ou-appb-cm-phase-edge-reserves}

不等对角元的系数二并非归一化后仍最优。下面给出完整手工推导（`ARGUED`，未经 Lean 验证）：相同模长使平方 Gram 矩阵的一个对角差消失，得到任意维的半弦长界；若同一规约后只剩一个相位，取模损失还有平方正弦界。四环的最小边模长界及其锐性随之得到。

令 $A=\begin{pmatrix}I_h&B\\B^*&I_k\end{pmatrix}$，$B\in\mathbb C^{h\times k}$，$h,k\ge1$，并令 $M(A)_{ij}=|A_{ij}|$。全部范数仍是欧氏算子范数。奇异值分解给出特征值 $1\pm\sigma_j(B)$，维数不等时只多出特征值 $1$，故

$$
\begin{aligned}
\lambda_{\min}A&=1-\|B\|,&\lambda_{\min}M(A)&=1-\|\,|B|\,\|,\\
\delta:=\lambda_{\min}A-\lambda_{\min}M(A)&=\|\,|B|\,\|-\|B\|\ge0.
\end{aligned}
$$

最后一个不等式由逐坐标 $|Bx|\le|B||x|$ 得到，无需 $A\succeq0$。

**平方 Gram 差只作用于两个正交方向。** 设 $X,Y\in\mathbb C^{h\times k}$ 仅在 $(i,j)$ 处不同，且 $|X_{ij}|=|Y_{ij}|=t$。置 $d=X_{ij}-Y_{ij}$、$q=\|X\|$、$p=\|Y\|$，并令 $r,c\ge0$、$r^2=\sum_{\ell\ne j}|X_{i\ell}|^2,\quad c^2=\sum_{a\ne i}|X_{aj}|^2,\quad \alpha=\min(r,c),\quad\beta=\max(r,c)$。

取坐标单位向量 $e=e_j$，令 $w_j=0$、$w_\ell=\overline{X_{i\ell}}$（$\ell\ne j$），则 $w\perp e$、$\|w\|=r$。逐项展开得到 $H:=X^*X-Y^*Y=dwe^*+\bar d ew^*,\qquad \|H\|=|d|r$。

这里 $(j,j)$ 元因相同模长而消失。对任意向量 $v$，正交性给出 $\|Hv\|^2=|d|^2(r^2|v_j|^2+|w^*v|^2)\le|d|^2r^2\|v\|^2$，其中 Cauchy–Schwarz 只用于 $v$ 的非 $j$ 分量；$v=e$ 时达到等号，$r=0$ 时同样成立。由 $\|X^*X\|=q^2$ 及逆三角不等式得 $|q^2-p^2|\le|d|r$。对伴随矩阵重复即得上界 $|d|c$。两个范数都不小于各自选定行、列的欧氏长度，故 $q,p\ge\sqrt{t^2+\beta^2}$。若 $d\ne0$，则 $t>0$，因而

$$
|q-p|\le\frac{|d|\alpha}{q+p}\le\frac{|d|\alpha}{2\sqrt{t^2+\beta^2}}<\frac{|d|}{2}=t\sin(\vartheta/2),\qquad0<\vartheta\le\pi,
$$

其中 $\vartheta$ 是两相位的主夹角。$d=0$ 时范数相同；$r=0$ 或 $c=0$ 时平方 Gram 计算也给出 $q=p$，包括任一维为一的情况。这个证明无需其他元素非负、来源正定或极大奇异值单重。

**仅剩一个相位时，取模再省一个正弦因子。** 先固定行列单位相位，使 $B$ 除 $(i,j)$ 外均为非负实数，并写 $B_{ij}=te^{i\theta}$、$P=|B|$。按 $B$ 的行列定义 $r,c,\alpha,\beta$，现置 $q=\|P\|$、$p=\|B\|$。存在实非负单位向量 $v$ 使 $\|Pv\|=q$：有限维紧性先给极大向量，逐坐标取绝对值不减其像的范数。于是

$$
q^2-p^2\le\|Pv\|^2-\|Bv\|^2=2t(1-\cos\theta)v_j\sum_{\ell\ne j}P_{i\ell}v_\ell\le t(1-\cos\theta)r.
$$

最后一步用 Cauchy–Schwarz 及 $2v_j\|v_{\ne j}\|\le1$；虚部因 $v$ 为实数而消去。对伴随重复给出 $c$，再用相同正分母，得到

$$
0\le\delta\le\frac{t(1-\cos\theta)\alpha}{q+p}<E:=t\sin^2(\theta/2)=\frac{|B_{ij}-t|^2}{4t}\qquad(E>0).
$$

$t=0$ 时定义 $E=0$；$E=0$ 时 $B=P$、$\delta=0$。因此 $A\succeq\mu I$ 蕴含 $M(A)\succ(\mu-E)I$（$E>0$），$\mu\ge E>0$ 已保证正定，包括阈值等号；零预算保留原余量。角度和模长始终属于这同一个规约。四环四边均非零时，任取一边，沿其余三边的路径选相位，便有 $\delta<t$；若缺边，支撑为森林，全部相位可消去而 $\delta=0$。故损失不超过四条边的最小模长，也涵盖奇异来源。

**多个相位逐次修复。** 固定一组行列相位，使有限集合 $F$ 外元素均非负。逐个把 $F$ 中元素改为其模长，记各步主夹角为 $\vartheta_{ij}$，零元素角度置零。每步只用一般半弦长界，相加得到

$$
T=\sum_{(i,j)\in F}|B_{ij}|\sin(\vartheta_{ij}/2),\qquad0\le\delta<T,\qquad M(A)\succ(\mu-T)I\quad(A\succeq\mu I,\ T>0).
$$

$T=0$ 时损失为零。故 $\mu\ge T>0$ 保证正定，而 $\mu=T=0$ 只保证半正定。$T\le T_0:=\sum_F|B_{ij}|$ 也保留此前的模长预算：$T_0>0$ 时 $\delta<T_0$。删一边后若余图环相位平衡，可用单相位平方正弦界；任意无弦偶环均满足，因为删边后是路径。多步中的目标通常还含别的相位，所以不能直接把 $T$ 换成平方正弦之和。两种预算都是加权模长和，并非尾部算子范数；一般掩码下模长和甚至超过尾范数两倍，不替换任意尾部的系数二。

**同一有理族给出锐性及其两种尺度。** 对整数 $m\ge2$，置 $d=m^2+1$、$u=(m^2-1)/d$、$v=2m/d$，则 $u^2+v^2=1$。令 $B_r=r\begin{pmatrix}u&-v\\v&u\end{pmatrix}$，$0<r<1$，以此构成 $A_r$。由于 $B_r^TB_r=r^2I_2$，来源最小特征值恰为 $\mu_r=1-r$；模的最小特征值为 $1-r(u+v)$，可在向量 $(1,1,-1,-1)$ 上取到。删去 $03$ 边，$t_r=rv$，而

$$
\frac{\mu_r-\lambda_{\min}M(A_r)}{t_r}
=\frac{u+v-1}{v}=1-\frac1m.
$$

任给 $c<1$，取整数 $m>1/(1-c)$，该向量就使 $M(A_r)-(\mu_r-ct_r)I$ 的二次型为负。故系数一是上确界，四条边均正时不会达到等号。两种径向尺度还区分了不同现象。

取 $r=u$，则 $\mu_r=2/d$，且

$$
\lambda_{\min}M(A_u)=-\frac{2m(m^2-2m-1)}{d^2}<0\qquad(m\ge3).
$$

每个真主支撑都是森林，换规后等于自身模，故所有真主取模块仍正定。整数 Gram 证书也可显式写出：置 $D=d^2$，则

$$
C_m=\begin{pmatrix}
D&0&(m^2-1)^2&-2m(m^2-1)\\
0&D&2m(m^2-1)&(m^2-1)^2\\
0&0&2md&0\\0&0&0&2md
\end{pmatrix},\qquad C_m^TC_m=D^2A_u.
$$

事实上 $C_m/D=\begin{pmatrix}I_2&B_u\\0&vI_2\end{pmatrix}$，相乘即得恒等式。此族首个不定模例子 $m=3$ 有来源谱隙 $1/5$、模谱隙 $-3/25$；其中来源是四个整数行 $(25,0,16,-12)$、$(0,25,12,16)$、$(0,0,15,0)$、$(0,0,0,15)$ 所组成矩阵的列 Gram 矩阵除以 $625$。

改取 $r=3/5$，来源谱隙恒为 $2/5$，最大特征值恒为 $8/5$，条件数恒为 $4$，损失比仍是 $1-1/m$。模保持正定，因为 $u+v\le\sqrt2<5/3$。整数 Gram 因子为四行 $(5d,0,3(m^2-1),-6m)$、$(0,5d,6m,3(m^2-1))$、$(0,0,4d,0)$、$(0,0,0,4d)$，其 Gram 矩阵等于 $(5d)^2A_{3/5}$：相应有理因子的右下块为 $(4/5)I_2$。因此锐性不依赖来源接近奇异；第一种尺度展示不定模，第二种尺度展示固定正谱隙下的最优损失。把 $B_r$ 补零嵌入任意 $h,k\ge2$ 的矩形，两个范数与所改单元素模长不变，Gram 来源只增加单位特征值，所以每个固定矩形维数中的系数一均最优；这不声称每种更长无弦环各自的最优常数。

**固定非零夹角的半弦长锐性。** 在上述 $r=3/5$ 的族中，把负元素 $-rv$ 改为 $-rve^{i\vartheta}$，得到 $Y$；原矩阵记为 $X=B_r$。令 $s=\sin(\vartheta/2)>0$，直接相乘得 $\|X\|=r$、$\|Y\|=r\sqrt{1+2uvs}$，从而 $\frac{\|Y\|-\|X\|}{rv s}=\frac{2u}{\sqrt{1+2uvs}+1}\longrightarrow1\qquad(m\longrightarrow\infty)$。

来源谱隙仍恰为 $2/5$、条件数为 $4$，目标也正定，因为 $\|Y\|\le r\sqrt2<1$。补零保持锐性于每个固定 $h,k\ge2$ 的矩形。但除 $\vartheta=\pi$ 外，此处 $Y$ 并非 $|X|$，不能用这个族声称每个角度的取模锐性。

**固定非零夹角的取模锐性。** 对整数 $m\ge2$，置 $R=m^3$、$X_\theta=\begin{pmatrix}R&e^{i\theta}\\m&R\end{pmatrix}$、$P=|X_\theta|$。令 $s^2=\sin^2(\theta/2)>0$，并置 $D_\theta=4R^2(m^2+1+2m\cos\theta)+(m^2-1)^2,\qquad q_\theta=\sqrt{\frac{2R^2+m^2+1+\sqrt{D_\theta}}2}$。

特征方程给出 $\|X_\theta\|=q_\theta$、$\|P\|=q_0$；由 $D_0-D_\theta=16R^2ms^2$ 连续有理化两次，得到

$$
\frac{q_0-q_\theta}{s^2}=\frac{8R^2m}{(\sqrt{D_0}+\sqrt{D_\theta})(q_0+q_\theta)}\ge\frac{2R^2m}{(2R(m+1)+m^2-1)(R+m)}\longrightarrow1.
$$

此处使用 $D_\theta\le D_0$、$\sqrt{D_0}\le2R(m+1)+m^2-1$ 及 $q_\theta\le q_0\le R+m$；最后一界来自对 $RI$ 与范数为 $m$ 的非对角矩阵使用三角不等式。严格上界已证为一，故每个非零相位的平方正弦系数一都最优。共同缩放 $(3/5)/(R+m)$ 后，两种二分 Gram 矩阵的谱隙至少 $2/5$、条件数至多 $4$；补零给出任意固定 $h,k\ge2$。这不声称谱隙恰为 $2/5$ 或此第二族有已给出的整数 Gram 因子。

**对角归一化保留的是哪个度量？** 对二分来源 $H$，若对角 $d_i>0$，置 $D_0=\operatorname{diag}(d_i)$、$A=D_0^{-1/2}HD_0^{-1/2}$；两侧内部的非对角元均为零。正对角合同与逐项模可交换。删边 $ij$ 后若余图环相位平衡，先固定使余边非负的规约，再令 $t=|H_{ij}|/\sqrt{d_id_j}$、$\theta$ 为这条归一化边的剩余相位。于是 $H\succeq\mu D_0$ 蕴含

$$
M(H)\succ(\mu-t\sin^2(\theta/2))D_0\qquad(t\sin^2(\theta/2)>0).
$$

预算为零时保留原余量；较弱的 $M(H)\succeq(\mu-t)D_0$ 及四环最小归一化边模长界也保留。这是 $D_0$ 度量中的相对界，不能保持未归一化欧氏谱隙或尾范数的原数值，故与前节系数二的锐性相容。一般非二分单位对角来源不适用上述分块奇异值论证。上述有理族不声称原生 CM 实现、任意参数的固定宽度范围验收、十一扇区或四次幂改进。多个相位的共同控制则需要保留同一来源的模长与奇异向量权重。

## 同一规约中的联合相位能量 {#sec-ou-appb-cm-joint-phase-energy}

逐边修复中的中间矩阵可能仍带相位，因此不能直接累加平方正弦界。若保留整个模矩阵的极大奇异向量，则可在一次共同规约中得到二次能量证书；代价是需要额外的来源权重，而且这个新界不再严格。

置 $P=|B|$、$\sigma=\|P\|$。空维数或 $P=0$ 时损失为零；其余情况取非负实单位向量 $u,v$ 使

$$
Pv=\sigma u,\qquad P^Tu=\sigma v,\qquad u^TPv=\sigma.
$$

这样的向量总存在，无需不可约性：单位球紧性给极大右向量，逐坐标取模不减其像的范数，故可取 $v\ge0$；令 $u=Pv/\sigma$。由 $\|P^T\|=\sigma$ 及 $v^TP^Tu=\sigma$，Cauchy–Schwarz 等号给出第二个方程。允许坐标为零。

非零元素处令 $z_{ij}=B_{ij}/P_{ij}$，零元素处令 $z_{ij}=1$，并置 $w_{ij}=P_{ij}u_iv_j$。于是 $|z_{ij}|=1$、$\sum_{ij}w_{ij}=\sigma$。对任意单位行相位 $r_i$、列相位 $c_j$，定义

$$
\begin{aligned}
E(r,c)&=\sum_{ij}w_{ij}|\bar r_i z_{ij}c_j-1|^2
       =\sum_{ij}w_{ij}|r_i-z_{ij}c_j|^2,\\
0\le\delta&=\sigma-\|B\|\le E(r,c)/2.
\end{aligned}
$$

**完整证明与角度界。** 令 $x_i=u_ir_i$、$y_j=v_jc_j$，二者均为单位向量。由 $|q-1|^2=2-2\Re q$（$|q|=1$），直接展开得 $\Re(x^*By)=\sigma-E(r,c)/2\le|x^*By|\le\|B\|$，即得上界；下界仍由逐项模支配给出。有限个单位圆的乘积紧致，故连续函数 $E$ 达到最小值 $E_*$，同一上界也适用于 $E_*/2$。实际使用只需一个通过检验的规约，无需求解极小值。

若这个共同规约的主剩余角为 $\psi_{ij}$，则

$$
\delta\le\sum_{ij}w_{ij}(1-\cos\psi_{ij})
\le\tfrac12\sum_{ij}w_{ij}\psi_{ij}^2.
$$

特别是 $|\psi_{ij}|\le\eta\le\pi$ 时，$\delta\le\sigma(1-\cos\eta)$。森林支撑可沿边传播相位，令 $E=0$；一行或一列同样如此。一般地 $E_*=0$ 恰表示正权重支撑上的相位平衡，因为达到极小值时每项都非负。权重为零的边可能遮去实际来源元素，不能由此推断完整来源平衡。

**锐性及不能接受的阈值等号。** 取 $a>0$、$-\pi\le\theta\le\pi$、$t=\theta/4$，并置

$$
B=a\begin{pmatrix}1&1\\1&e^{i\theta}\end{pmatrix},\quad
u=v=(1,1)/\sqrt2,\quad
r=(1,e^{2it}),\quad c=(e^{it},e^{-it}).
$$

规约后的四个相位为 $\begin{pmatrix}e^{it}&e^{-it}\\e^{-it}&e^{it}\end{pmatrix}$，每边权重为 $a/2$，故 $E=4a(1-\cos t)$。相乘得两个奇异值 $2a\cos t$、$2a|\sin t|$，前者在 $|t|\le\pi/4$ 时较大。因此 $\delta=2a(1-\cos t)=E/2$；结合已证上界，这个规约也达到 $E_*$。任一非零主夹角都证明系数 $1/2$ 最优；余弦展开给小角损失 $a\theta^2/16+O(\theta^4)$。这个秩一模族不加强前面的任意补全单元素常数。

对前述二分 Gram 来源，联合证书给出

$$
A\succeq\mu I\quad\Longrightarrow\quad M(A)\succeq(\mu-E/2)I.
$$

正定性的充分条件是 $\mu>E/2$。等号处确实可能奇异：取 $a=1/2$、$q=(12+5i)/13$、$e^{i\theta}=q^4=(-239+28560i)/28561$。这里 $t=\arg q\in(0,\pi/4)$，故 $\|P\|=1$、$\|B\|=12/13$，来源谱隙 $\mu=1/13=E_*/2$，而 $\lambda_{\min}M(A)=0$。此非严格界不能继承前面单相位严格界接受等号的结论。

## 磁能商何时精确等于损失？ {#sec-ou-appb-cm-magnetic-quotient}

极大奇异向量可能有零坐标，从而遗漏完整来源的一部分。修复方法是任取覆盖全部坐标的正权重，并保留其对角残差势能。下面的标准有限维变换仍是手工论证（`ARGUED`），不增加 Lean 验证。

保留 $P=|B|$ 及相位 $z_{ij}$，另取任意实权重 $p_i,q_j>0$ 和任意实数 $S$。对复向量 $f,g$，定义

$$
\begin{aligned}
W_{ij}&=P_{ij}p_iq_j,\\
d_i&=Sp_i^2-\sum_jW_{ij},\qquad
e_j=Sq_j^2-\sum_iW_{ij},\\
N(f,g)&=\sum_i p_i^2|f_i|^2+\sum_jq_j^2|g_j|^2,\\
F_z(f,g)&=\sum_{ij}W_{ij}|f_i-z_{ij}g_j|^2
 +\sum_i d_i|f_i|^2+\sum_j e_j|g_j|^2,\\
C_B&=\begin{pmatrix}0&B\\B^*&0\end{pmatrix},\qquad
\xi=(p\mathbin{\cdot}f,q\mathbin{\cdot}g),\\
F_z(f,g)&=\xi^*(SI-C_B)\xi,\qquad N(f,g)=\|\xi\|^2.
\end{aligned}
$$

点乘逐坐标进行。展开 $|f-zg|^2=|f|^2+|g|^2-2\Re(\bar fzg)$ 后，行系数因加入 $d_i$ 而成为 $Sp_i^2$，列系数同理；交叉项恰为 $-2\Re\sum_{ij}W_{ij}\bar f_i z_{ij}g_j$。这证明了恒等式，允许零元素、孤立顶点、非连通支撑及任意 $S$。残差可正可负；若 $Pq\le Sp$、$P^Tp\le Sq$，则全部残差非负，$F_z$ 就是磁边能量加非负顶点势能。恒等式总可取 $p=q=\mathbf1$；再取 $S$ 不小于最大绝对行和与列和，即有非负残差。

**直接取到极小值。** 正权重使 $(f,g)\mapsto\xi$ 覆盖整个坐标空间，逆映射逐项除以 $p_i,q_j$。对 $\xi=(x,y)$，

$$
2\Re(x^*By)\le2\|B\|\|x\|\|y\|
\le\|B\|(\|x\|^2+\|y\|^2),
$$

故 $F_z\ge(S-\|B\|)N$。若 $B\ne0$，单位球紧性给出单位 $y$ 使 $\|By\|=\|B\|$；取 $x=By/\|B\|$，则 $x$ 也为单位向量，而且上式两处均取等号。除以权重即得到达到极小值的 $f,g$。$B=0$ 时直接有 $F_z=SN$。令 $F_1$ 把全部相位置一，保留同一组 $P,p,q,S,d,e$，于是

$$
\begin{aligned}
\lambda_z&:=\min_{N(f,g)>0}\frac{F_z(f,g)}{N(f,g)}=S-\|B\|,\\
\lambda_1&:=\min_{N(f,g)>0}\frac{F_1(f,g)}{N(f,g)}=S-\|P\|,\\
\delta&=\lambda_z-\lambda_1\ge0.
\end{aligned}
$$

这不需要 Perron 定理或谱分解。权重改变只重参数化同一个完整二次型；改变 $S$ 同时平移两个极小值，损失不变。非负残差时，两式也直接证明 Schur 上界 $S\ge\|P\|\ge\|B\|$。若仅一侧维数为空，则无边、$F_z=F_1=SN$，两个极小值均为 $S$；两侧都空时损失为零，但 $N>0$ 的集合为空，不能声称有取到的极小值。

单个移位极小值也不是损失：$B=P=[1]$、$p=1,q=2,S=2$ 时，$W=2,d=0,e=6$，$F_z=F_1=2|f-g|^2+6|g|^2$；在 $f=1,g=1/2$ 上两个商均达到 $1$，而损失为零。对本页的 Gram 来源，完整记账为 $\lambda_{\min}A=1-S+\lambda_z$、$\lambda_{\min}M(A)=1-S+\lambda_1$。

减法必须留在两个极小值之外。事实上 $F_z-F_1=\xi^*C_{P-B}\xi$，故

$$
\min_{N>0}\frac{F_z-F_1}{N}=-\|P-B\|.
$$

同一个算子界给下界，取达到范数的向量并反转一侧符号即取到等号。这个数可能为负，而实际损失非负；标量 $B=[-1]$、$P=[1]$ 的损失为零，此极小值却为 $-2$。

**遗漏分量如何恢复。** 若上述极大奇异向量 $u,v$ 全部严格为正，取 $p=u,q=v,S=\sigma$ 即有 $d=e=0$，恢复纯磁能商 $\delta=\min_{N>0}Q/N$，其中 $Q=\sum_{ij}w_{ij}|f_i-z_{ij}g_j|^2$。零坐标时二次型恒等式 $Q=\xi^*(\sigma I-C_B)\xi$ 仍成立，但替换不再满射，极小值公式可能失效。取 $P=\operatorname{diag}(2\mathbf1_{2\times2},3)$、$B=\operatorname{diag}(2\begin{pmatrix}1&1\\1&-1\end{pmatrix},3)$ 及 $u=v=(1,1,0)/\sqrt2$。这时 $\sigma=4$、$\|B\|=3$，完整损失为 $1$；旧商只看首块，极小值为 $4-2\sqrt2>1$，最后一个严格号由 $9>8$ 得到。模矩阵的最大奇异值单重也不能补回遗漏坐标。

改取完整正权重 $p=q=(1,1,1)$、$S=4$，两侧残差均为 $(0,0,1)$。测试 $f=g=(0,0,1)$ 时，边能量为零、势能为 $2$、$N=2$，故 $\lambda_z=1$；又 $\lambda_1=0$，完整损失恰为 $1$。若删去势能，第三个分量会使纯边商极小值为零，错误地给出 $\|B\|=4$。把零权重改成正数却不加入残差，不能修复原商。

**达到模范数只需一个极大分量平衡。** 把 $P_{ij}>0$ 看作二分支撑图的边，按连通分量同时分拆 $P,B$。记 $\tau_c=\|P_c\|$、$\nu_c=\|B_c\|$，孤立顶点两者取零。直和范数是各块范数的最大值，因此在总维数非零时

$$
\sigma=\max_c\tau_c,\qquad
\delta=\min_c\bigl[(\sigma-\tau_c)+(\tau_c-\nu_c)\bigr].
$$

对有边的连通分量，前节构造给非负极大奇异向量 $p,q$，满足 $P_cq=\tau_cp$、$P_c^Tp=\tau_cq$。某坐标为零会迫使所有邻点为零，沿连通图传播后与单位范数矛盾，故它们严格为正。取 $S=\tau_c$，残差消失。若 $\nu_c=\tau_c$，达到极小值的边能量为零，每条边都有 $f_i=z_{ij}g_j$。连通性使所有顶点振幅相同且非零，除以该振幅便得到单位相位 $r_i,c_j$，使 $z_{ij}=r_i\bar c_j$。反向由 $B_c=\operatorname{diag}(r)P_c\operatorname{diag}(\bar c)$ 的酉不变性得到范数相等。这样的相位存在恰等价于每条有向支撑环的相位乘积为一：先沿生成树传播，非树边的一致性正由其环乘积保证。

因上式每项均非负，$P\ne0$ 时 $\|B\|=\|P\|$ 恰等价于**存在**一个 $\tau_c=\sigma$ 的平衡分量，不要求所有极大分量都平衡。例 $P=\operatorname{diag}(\mathbf1_{2\times2},2)$、$B=\operatorname{diag}(\begin{pmatrix}1&1\\1&-1\end{pmatrix},2)$ 的范数均为 $2$：并列极大的标量分量平衡，四环分量却不平衡。反之，上一个范数 $4$ 对 $3$ 的例子表明，仅次大分量平衡并不足够。$P=0$ 时范数相等直接成立。

**纯相位极小化仍只是上界。** 对正的单位极大奇异向量取 $p=u,q=v,S=\sigma$，再限制 $f=r,g=c$ 为单位相位，则 $N=2$，只恢复 $E/2$ 上界；精确商还允许振幅变化。

即使所有权重严格为正，纯相位优化也未必精确。取 $B=\begin{pmatrix}1&1&1\\1&1&-1\end{pmatrix}$，则 $P=\mathbf1_{2\times3}$、$\sigma=\sqrt6$、$\|B\|=2$、$u=(1,1)/\sqrt2$、$v=(1,1,1)/\sqrt3$。固定两行的相对相位 $\alpha$，逐列优化相位后，最大实配对为 $(2|1+e^{i\alpha}|+|1-e^{i\alpha}|)/\sqrt6=(4|\cos(\alpha/2)|+2|\sin(\alpha/2)|)/\sqrt6$。Cauchy–Schwarz 给达到的最大值 $\sqrt{10/3}<2$，故 $E_*/2=\sqrt6-\sqrt{10/3}>\sqrt6-2=\delta$。此例的模逐项正且支撑连通。

**完整来源的有理严格损失证书。** 上面的极小值公式使用真实算子范数。若可获得的是有理上界和磁行列式，则必须扣除谱括区间的宽度。以下仍为手工论证（`ARGUED`）。设 $B$ 为 $m\times n$ 矩阵，$m,n\ge1$，$d=m+n$，$\nu=\|B\|$。无需假设真实模 $P=|B|$ 有理：供给非负实矩阵 $L,U$，逐项满足 $L\le P\le U$。当 $B$ 为高斯有理矩阵时，有理包围可仅用有理平方检查：

$$
0\le L_{ij},U_{ij},\qquad
L_{ij}^2\le(\Re B_{ij})^2+(\Im B_{ij})^2\le U_{ij}^2.
$$

供给 $S>0$、覆盖全部坐标的正权重 $p,q$，满足 $Uq\le Sp$、$U^Tp\le Sq$；再供给非零实向量 $b$ 及完整来源行列式的下界 $Q_0$：

$$
\begin{aligned}
\Lambda&=\frac{\|Lb\|^2}{\|b\|^2},\qquad
Q_S=\det(SI-C_B),\qquad 0\le Q_0\le Q_S,\\
\eta&=\frac{Q_0}{S^{d-2}}-(S^2-\Lambda),\qquad
\delta\ge\frac{\max(\eta,0)}{2S}.
\end{aligned}
$$

因此 $Q_0>S^{d-2}(S^2-\Lambda)$ 证明严格损失；对指定 $h\ge0$，条件 $Q_0\ge S^{d-2}(S^2-\Lambda+2Sh)$ 证明 $\delta\ge h$。取 $L=U=P$ 恢复精确模的证书。对高斯有理 $B$ 和有理输入，$SI-C_B$ 的行列式既是高斯有理数又为实数，故 $Q_S\in\mathbb Q$，即使 $P$ 无理也可完全有理地计算比较。

**证明及较强的代数界。** 对任意实或复向量 $x$，逐坐标有 $|Lx|\le L|x|\le P|x|$，故 $\|Lx\|\le\sigma\|x\|$。同理 $\|P\|\le\|U\|$，对 $U$ 的加权 Schur 界遂给 $\nu\le\sigma\le S$ 和 $0\le\Lambda\le\sigma^2$。这允许 $b$ 有负坐标，却不声称同一向量满足 $\|Lb\|\le\|Pb\|$：$L=(1,0)$、$P=(1,1)$、$b=(1,-1)^T$ 的两个像范数分别是 $1$ 与 $0$。

若 $m\ge n$，在块 $SI_m$ 上消元得 $Q_S=S^{m-n}\det(S^2I_n-B^*B)$；另一种尺寸改用 $BB^*$。令 $k=\min(m,n)$，较小 Gram 矩阵的特征值为 $\lambda_1=\nu^2\ge\cdots\ge\lambda_k\ge0$，均不超过 $S^2$。故

$$
\begin{aligned}
0\le Q_S&=S^{|m-n|}\prod_{\ell=1}^k(S^2-\lambda_\ell)
 \le(S^2-\nu^2)S^{d-2}\le S^d,\\
\eta&\le\Lambda-\nu^2\le\sigma^2-\nu^2
 =(\sigma-\nu)(\sigma+\nu)\le2S\delta.
\end{aligned}
$$

这证明所述界，包括奇异边界。保留平方根还得较强界

$$
\delta\ge\max\left(0,\sqrt\Lambda-
 \sqrt{S^2-Q_0/S^{d-2}}\right).
$$

两个根号内均非负。若根号之差为正，将其有理化，分母至多 $2S$，即推出前面的有理界。二分块的正负谱配对是保留指数 $d-2$ 的原因。

**如何由根树与单圈供给 $Q_0$。** 此展开仍使用真实 $P$ 的 $W,d,e$；$Uq\le Sp$、$U^Tp\le Sq$ 保证实际残差非负，但不把它们换成包围矩阵的残差。保留每个行、列顶点，令 $w=(p,q)$、$D=\operatorname{diag}(w)$、$r=(d_i,e_j)$。对支撑边 $e=(i,m+j)$，取列 $a_e=\mathbf e_i-\bar z_{ij}\mathbf e_{m+j}$，将这些列组成 $J$。前面的二次型恒等式给出

$$
L_S=J\operatorname{diag}(W)J^*+\operatorname{diag}(r)
 =D(SI-C_B)D.
$$

对生成子图的边集 $F$ 与根集 $R$，要求每个连通分量是恰有一个根的树，或没有根的单圈图（可附树枝）。孤立顶点也必须有根。沿圈行至列使用 $\bar z_{ij}$，反向使用 $z_{ij}$，令乘积为 $H_C$。则

$$
\begin{aligned}
T(F,R)&=\prod_{e\in F}W_e\prod_{v\in R}r_v
 \prod_C|1-H_C|^2,\\
Q_S&=\frac{\sum_{(F,R)}T(F,R)}{\prod_i p_i^2\prod_jq_j^2}.
\end{aligned}
$$

为证明展开式，对 $[J,I]\operatorname{diag}(W,r)[J,I]^*$ 应用 Cauchy–Binet：每个选择 $d$ 列的项是相应权重积乘子式行列式的模平方。非零子式在每个连通分量中必须使所选列数等于顶点数；连通图至少有“顶点数减一”条边，故恰好只有上述两类。根树逐叶展开后模平方为 $1$；单圈图先删树枝，剩余圈只有两个排列项，其差在单位相位因子外为 $1-H_C$。这给出完整展开，不另乘圈方向数。所有残差非负时，任一个完整生成项除以上述归一化积即可作为 $Q_0$；残差有负值时恒等式仍成立，但不可删项取下界。

**严格损失的有理证书是完备的。** 对每个有限高斯有理 $B$，不要求其真实模有理，$\nu<\sigma$ 当且仅当存在上述有理输入以 $Q_0=Q_S$ 通过严格阈值。为构造证书，取逐项趋于 $P$ 的非负有理包围 $L_t\le P\le U_t$，例如各模的二进制向下、向上取整，零项保持为零。平方比较可检查包围；有限维中 Frobenius 范数收敛保证算子范数收敛，故 $\|U_t\|\to\sigma$。选有理 $S_t$，使 $\|U_t\|<S_t<\|U_t\|+1/t$。将 $B$ 换为 $U_t$ 定义非负对称块矩阵 $C_{U_t}$，其算子范数为 $\|U_t\|$，所以

$$
w_t=(S_tI-C_{U_t})^{-1}\mathbf1
 =\sum_{j\ge0}S_t^{-j-1}C_{U_t}^j\mathbf1>0.
$$

有理可逆矩阵的逆仍有理，级数的首项严格为正；拆成 $p_t,q_t$ 后满足 $S_tp_t-U_tq_t=S_tq_t-U_t^Tp_t=\mathbf1$，包括不连通支撑与孤立顶点。有理非零 $b_t$ 可趋于 $P$ 的实单位极大右奇异向量；因 $L_t\to P$，得到 $\Lambda_t\to\sigma^2$。严格损失给 $\sigma>0$，全部 Gram 因子在 $S=\sigma$ 时为正，故 $Q_\sigma>0$。行列式为 $S$ 的固定多项式，于是 $Q_{S_t}\to Q_\sigma>0$，而 $S_t^{d-2}(S_t^2-\Lambda_t)\to0$，最终严格通过。反向已由可靠性证明。这仅证明证书存在，不提供精度界、枚举效率、相等情形的终止保证或原生数据采集方法。

若真实 $P$ 也有理，取 $L=U=P$，只允许一个完整生成项仍然完备：支撑图决定有限项数 $K\ge1$，总有某归一化项至少为 $Q_S/K$，仍胜过趋零阈值。无理模情形不能直接作此有理断言。例如 $B=\begin{pmatrix}1&1\\1&1+i\end{pmatrix}$ 的完整四圈项为无理数 $2\sqrt2-2$，而 $Q_S=S^4-5S^2+1$ 有理。仅用单项时还须另供认证的有理下包围；一般完备性使用完整行列式。

**有理算例与不可省略的输入。** 取 $B=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$、$P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$、$S=8/3$、$p=q=(15,24)$、$b=(3,5)$。直接相乘给 $Sp-Pq=Sq-P^Tp=(1,1)$、$Pb=(8,13)$，故

$$
\Lambda=233/34,\qquad Q_S=S^4-7S^2+9=793/81,\qquad
\eta=1217/1088,\qquad \delta\ge3651/17408>0.
$$

完整四圈项单独给 $Q_0=8$，仍证明 $\delta\ge1061/6528>0$。对含无理模的输入，取

$$
\begin{aligned}
B&=\begin{pmatrix}1&1+i\\1-i&-2\end{pmatrix},&
L&=\begin{pmatrix}1&7/5\\7/5&2\end{pmatrix},&
U&=\begin{pmatrix}1&3/2\\3/2&2\end{pmatrix},\\
S&=31/10,&p=q&=(5,7),&b&=(1,1).
\end{aligned}
$$

平方比较为 $49/25\le2\le9/4$；直接相乘给 $Sp-Uq=Sq-U^Tp=(0,1/5)$、$Lb=(12/5,17/5)$，于是

$$
\Lambda=433/50,\qquad Q_S=S^4-9S^2+16=218621/10000,\qquad
\eta=63663/48050,\qquad \delta\ge63663/297910>1/5.
$$

还可独立检查此例：$\Lambda>(29/10)^2$，而 $(64/9)I-B^*B$ 的两个顺序主子式为 $37/9$ 与 $208/81$，故 $\nu<8/3$、$\sigma>29/10$，给出 $\delta>7/30>63663/297910$。

正移位行列式本身却不够：$B=P=[1]$、$S=2$ 时 $Q_S=3$、$\Lambda=1$，扣减恰使 $\eta=0$。若偷用模上包络 $[2]$ 计算下读数，会得到假的 $\Lambda=4$ 和正损失。完整来源也不能换成主块：在前述四圈与并列标量 $2$ 的直和中取 $S=5/2$、$b$ 支撑于标量列，则 $\Lambda=4$、真实损失为零；完整 $Q_S=(S^2-2)^2(S^2-4)$ 给 $\eta=-756/625$，仅用四圈及其尺寸却给假的 $\eta=16/25$。

加一个孤立顶点会使 $Q_S$ 乘 $S$、$d$ 增一，故归一化证书不变，但其根不可删除。零矩阵给 $\Lambda=0$、$Q_S=S^d$、$\eta=0$；空侧另作零损失分支。完整行列式在只有生成项数据时仍有用；若可直接供给完整 Gram 上界，则可省去模上包围与谱括号扣减，并认证任意指定的严格损失裕度。

**用完整有理 Gram 因子认证严格裕度。** 保持完整 $B\in\mathbb Q(i)^{m\times n}$，$m,n\ge1$，以及 $P=|B|$、$\sigma=\|P\|$、$\nu=\|B\|$。给定有理目标 $h\ge0$，供给非负有理矩阵 $L$、非零实有理向量 $x$、正有理数 $c$、高斯有理矩阵 $Z$ 和有理数 $a_j\ge0$，逐项及整体检查

$$
\begin{aligned}
L_{ij}^2&\le(\Re B_{ij})^2+(\Im B_{ij})^2,\\
H_c:=c^2I_n-B^*B&=Z\operatorname{diag}(a)Z^*,\\
\|Lx\|^2&>(c+h)^2\|x\|^2.
\end{aligned}
$$

这些检查只涉及有理等式与不等式，且推出 $\delta=\sigma-\nu>h$。证明如下：逐项比较给 $0\le L\le P$，前面的算子范数论证给 $\|Lx\|\le\sigma\|x\|$，包括有负坐标的 $x$。完整因子恒等式给 $y^*H_cy=\sum_j a_j|(Z^*y)_j|^2\ge0$，故 $\|By\|\le c\|y\|$，即 $\nu\le c$。严格下读数遂给 $\sigma>c+h$，相减即得结论。可靠性不要求 $Z$ 可逆、$B$ 非奇异、支撑连通或顶奇异值单重。允许 $a_j=0$ 时仍须保留严格比较：$B=L=[1]$、$c=1$、$h=0$、$a=0$ 会通过弱比较，却只有零损失。

**因子的有理供给。** 若 $c>\nu$，则 $H_c$ 正定，可完全在 $\mathbb Q(i)$ 中作无主元 $LDL^*$ 消元。为证明此点，按维数归纳。写

$$
H_c=\begin{pmatrix}\alpha&r^*\\r&K\end{pmatrix},\qquad
S_0=K-rr^*/\alpha.
$$

正定性给正有理数 $\alpha$；在向量 $(-r^*z/\alpha,z)$ 上测试二次型，得 $S_0$ 正定，且其条目仍为高斯有理数。若归纳给 $S_0=Z_1\operatorname{diag}(a_1)Z_1^*$，则取

$$
Z=\begin{pmatrix}1&0\\r/\alpha&Z_1\end{pmatrix},\qquad
\operatorname{diag}(a)=\operatorname{diag}(\alpha,a_1).
$$

直接块乘法证明所需恒等式；一维情形取 $Z=[1]$ 即可。这样 $Z$ 为单位下三角矩阵，各主元严格为正有理数，无须开平方。供给算法遇到非正主元时可以拒绝；最终证书仍检查完整恒等式及每个主元的符号。仅正行列式不能替代此检查：$B=2I_2$、$c=1$ 时 $H_c=-3I_2$ 的行列式为 $9>0$，但并非半正定。

**无需极大向量预言机地构造证书。** 严格目标的逆命题可以构造实现：精确对称消元供给非负整数 $x$，无须最大奇异值单重或内部谱隙。先证明寻找它所用的代数二择一。对任意对称有理矩阵 $Q$，用正公分母 $D$ 化成整数矩阵 $N=DQ$，置 $M=\max(1,\max_{ij}|N_{ij}|)$。算法返回有理恒等式 $N=T\operatorname{diag}(d)T^T$、$d_j\ge0$，或者返回非零整数向量，满足

$$
x^TNx<0,\qquad \max_i|x_i|\le2n!M^n.
$$

证明时查看当前对称 Schur 残阵 $S$。若有负对角项，取对应坐标向量即得负方向。否则选任意正对角项 $a$，置换到首位，并使用

$$
S=\begin{pmatrix}a&r^T\\r&K\end{pmatrix},\qquad
S_1=K-rr^T/a,\qquad
(t,y)^TS(t,y)=a(t+r^Ty/a)^2+y^TS_1y.
$$

此恒等式把负向量提升为 $(-r^Ty/a,y)$，并以列 $(1,r/a)^T$ 扩展非负因子。若对角项既无正也无负，则全部为零；此时任一非零 $S_{ij}$ 给出 $z=e_i-\operatorname{sign}(S_{ij})e_j$，满足 $z^TSz=-2|S_{ij}|<0$。若也无此条目，则 $S=0$，返回零因子。每个主元消去一个坐标，因此至多 $n$ 次主元操作即终止。置换计入 $T$；零矩阵及奇异半正定矩阵返回因子分支。

整数界直接从原矩阵得到，不必累积提升过程的分母。令 $F$ 为正主元所选的正定主块，大小为 $p$，写成

$$
N=\begin{pmatrix}F&C\\C^T&E\end{pmatrix},\qquad
S=E-C^TF^{-1}C,\qquad \Delta=\det F>0.
$$

上述末端负向量 $z$ 至多有两个非零坐标，且各在 $\{-1,1\}$ 中。取

$$
x_F=-\operatorname{adj}(F)Cz,\qquad x_{\mathrm{rest}}=\Delta z,
\qquad x^TNx=\Delta^2z^TSz<0.
$$

由克拉默法则，$\operatorname{adj}(F)C$ 的每个条目都是把 $F$ 一列换成 $C$ 一列所得的行列式，其中所有条目均取自 $N$。Leibniz 公式把这些行列式及 $\Delta$ 的绝对值界为 $p!M^p\le n!M^n$；$x_F$ 每个坐标至多含两项，故得所述界。若 $F$ 为空，取 $\Delta=1$、$x=z$。因子分支可独立用乘法核对；另一分支只需检查严格二次型比较。

将此过程用于 $Q=(c+h)^2I-L^TL$，负整数向量即给 $\|Lx\|^2>(c+h)^2\|x\|^2$。因 $L\ge0$，将 $x$ 换成 $|x|$ 保持此不等式及坐标界：$|Lx|\le L|x|$、$\||x|\|=\|x\|$。因此可取非负见证。这依赖特殊的 Gram 比较；一般不定有理二次型未必有非负负方向，例如 $\begin{pmatrix}0&1\\1&0\end{pmatrix}$。反之，若 $\|L\|>c+h$，则有实负方向，算法不可能返回非负因子。

**严格上界与改进的精度界。** 取有理 $R\ge\|B\|_F$，例如 $R=1+\sum_{ij}(|\Re B_{ij}|+|\Im B_{ij}|)$，再取二次幂 $2^\ell>R$，其中整数 $\ell\ge0$。对 $t\ge0$，完整 $H_t=t^2I-B^*B$ 正定当且仅当 $t>\nu$。前述有理 $LDL^*$ 过程要求所有顺序主元均正，遇零或负主元立即拒绝，因而精确判定此条件。二分从端点 $0,2^\ell$ 出发，保持 $\mathrm{lower}\le\nu<\mathrm{upper}$：仅当中点对应的 $H_t$ 正定时，才将该中点接受为上端点。经过 $\ell+k$ 次二分，置 $\varepsilon=2^{-k}$、$c=\mathrm{upper}$，则

$$
\nu<c\le\nu+\varepsilon.
$$

即使 $\nu$ 恰在网格上也保持严格；接受的上界供给完整正有理因子。逐项写 $|B_{ij}|^2=u/v$，其中整数 $u\ge0$、$v>0$，并计算

$$
a_{ij}=\left\lfloor\sqrt{\left\lfloor2^{2k}u/v\right\rfloor}\right\rfloor,
\qquad L_{ij}=2^{-k}a_{ij},\qquad
 a_{ij}^2v\le2^{2k}u<(a_{ij}+1)^2v.
$$

整数平方根由此认证 $0\le P_{ij}-L_{ij}<\varepsilon$，无须无理平方根预言机。若 $g=\delta-h>0$，则

$$
\begin{aligned}
\varepsilon&\le\frac{g}{2(mn+1)},\\
\|L\|-(c+h)&\ge g-(\sqrt{mn}+1)\varepsilon
 \ge g-(mn+1)\varepsilon\ge g/2>0.
\end{aligned}
$$

这里范数估计使用 $\|P-L\|\le\|P-L\|_F\le\sqrt{mn}\varepsilon$。对称消元现可产生所需整数 $x$。依次尝试 $k=0,1,2,\ldots$ 并复用上界区间，得到确定性半判定过程：每个严格目标至迟在

$$
k_* =\max\left(0,\left\lceil\log_2\frac{2(mn+1)}{g}\right\rceil\right)
$$

时取得证书。算法不以 $g$ 为输入。若 $\delta\le h$，则每阶段都有 $\|L\|\le\sigma\le\nu+h<c+h$，故绝不误认证；不声称在相等或低于目标时终止。奇异矩阵、不连通支撑及并列极大分量，除完整因子检查外均无须额外分支。

先计算一次 $B^*B$，随后每阶段形成 $L^TL$ 并完成两种消元。最初 $\ell$ 次二分后，每个新阶段只需再二分一次上界。至 $k_*$ 的稠密算术次数为 $O((k_*+\ell+1)(mn^2+n^3))$，另加 $O(mn(k_*+1))$ 次整数平方根调用。这是运算次数，不是实测时间。约分有理算术或无分数消元的比特成本也在输入编码与 $k_*+\ell$ 上为多项式：清除至多 $n^2$ 个分母，增加的位数至多为其总位数；各 Schur 条目均为加边子式除以主行列式，同一 Leibniz 界控制两者整数及输出见证。Hermitian 消元使用对应的高斯整数子式，整数最大公因子及平方根均有多项式比特成本。这不约束未约分表达式树，不把余量精度界为仅依赖来源长度，也不提供原生数据采集法。整数高度界替代了对未知极大向量的搜索，并未消除下述上界格式障碍。

**相等情形也能有限判定：由输入给出分离精度。** 上述逐次加密的严格证书本身不判定等号。对完整高斯有理来源，可以另用代数整数的共轭界给出足够精度，再用两个有理范数区间判定 $\delta<h$、$\delta=h$ 或 $\delta>h$。以下仍是完整手工推导（`ARGUED`），未经 Lean 验证。

取正整数 $d$，同时清除 $B$ 的全部实虚部及目标 $h$ 的分母。定义

$$
\begin{aligned}
C&=dB,&H&=dh\in\mathbb Z_{\ge0},&A&=|C|,\\
s&=\min(m,n),&N&=mn,&
R&=\max\left(1,\sum_{ij}(|\Re C_{ij}|+|\Im C_{ij}|)\right),\\
T&=2R+H,&D&=4s^2\,2^{b_0},&\mathrm{sep}&=T^{-(D-1)}.
\end{aligned}
$$

这里 $q_{ij}=|C_{ij}|^2$，$r$ 是其中互异非零非完全平方数的个数。把行、列作为两类不同顶点，以非零条目为边，得到二分支撑图 $G$，保留孤立顶点。任选一片生成森林，每条非森林边给出一个基本圈 $Z_j$；基本圈数为 $\beta=|E(G)|-m-n+c(G)$，其中 $c(G)$ 是连通分量数。对非零边置 $q_e=|C_e|^2>0$，定义

$$
Q_j=\prod_{e\in Z_j}q_e,\qquad
t=\#\{Q_j:Q_j\text{ nonsquare}\},\qquad b_0=\min(r,t)\le\beta.
$$

集合计数对相同的整数去重。整数平方根、去重和森林路径即可计算这些数，不需素因数分解，也不假定平方类独立；任何生成森林都给出有效界，无须先寻找最优森林。于是

$$
\delta\ne h\quad\Longrightarrow\quad
 |\delta-h|\ge\mathrm{sep}/d.
$$

**为何只需圈根式。** 令 $K=\mathbb Q(\sqrt{q_e}:e\in E(G))$、$F=\mathbb Q(\sqrt{Q_j}:1\le j\le\beta)$，根式取原实嵌入下的正值。去掉完全平方数及重复整数，得到 $[K:\mathbb Q]\le2^r$、$[F:\mathbb Q]\le2^t$。因 $\sqrt{Q_j}=\prod_{e\in Z_j}\sqrt{q_e}$，有 $F\subseteq K$，从而 $[F:\mathbb Q]\le2^{b_0}$。

若边集 $S$ 在每个顶点的度数均偶，则它是若干基本圈的对称差。具体地，选取非森林边属于 $S$ 的那些基本圈；它们与 $S$ 的对称差仅剩森林边，且各顶点度数仍偶。非空有限森林必有叶子，矛盾，故此差为空。若 $k_e$ 记录所选圈中边 $e$ 出现的次数，则

$$
\prod_{j\text{ selected}}\sqrt{Q_j}
 =\left(\prod_{e\in S}\sqrt{q_e}\right)
   \prod_e q_e^{\lfloor k_e/2\rfloor}.
$$

右端最后的整数非零，故 $\prod_{e\in S}\sqrt{q_e}\in F$。此处只证明域成员关系，不从除法推断整性。

必要时转置 $A$，使列数为 $s$。较小 Gram 的特征多项式 $\chi_A(X)=\det(XI-A^TA)$ 中，$X^{s-k}$ 的系数是各 $k$ 阶主子式之和乘以 $(-1)^k$。对列集 $J$ 的主子式，先按置换 $\pi$ 展开，再展开每个 Gram 元素；除置换符号外，所得单项式为

$$
\prod_{j\in J}A_{f(j),j}A_{f(j),\pi(j)},
\qquad f:J\longrightarrow\{\text{rows}\}.
$$

每列恰出现两次，每行 $i$ 出现 $2|f^{-1}(i)|$ 次，不要求行选择互异。含零条目的单项式为零；其余项把偶次边根式收入整数幂后，奇次边组成的集合在每个顶点均有偶度，因此上式属于 $F$。空主子式为 $1$。故全部特征系数属于 $F$，不需依赖不同单项式之间的抵消。另一方面，$A$ 的每个元素满足首一整系数方程 $X^2-q_{ij}=0$，零元素对应 $q_{ij}=0$；行列式与有限和保持整性，故这些系数属于 $F$ 的整数环。

代入 $X^2$ 后，$\chi_A(X^2)$ 是以 $\sigma_C:=\|A\|$ 为根的首一 $2s$ 次多项式，系数在 $F$ 的整数环中。故 $\sigma_C$ 是代数整数，且 $[F(\sigma_C):F]\le2s$。$C$ 的较小 Hermitian Gram 的特征多项式系数是高斯整数；共轭把该矩阵变为其转置，保持特征多项式，所以系数也为实数，因而属于 $\mathbb Z$。同样代入 $X^2$，得到以 $\nu_C:=\|C\|$ 为根的首一整系数 $2s$ 次多项式。由整性的传递性及域次数塔公式，

$$
E=F(\sigma_C,\nu_C),\qquad [E:\mathbb Q]\le D,
\qquad \alpha=\sigma_C-\nu_C-H=d(\delta-h)
$$

中的 $\alpha$ 是代数整数。$E$ 未必含有 $A$ 的全部元素。对任意嵌入 $\tau:E\to\mathbb C$，先把它在 $F$ 上的限制扩展为 $\widetilde\tau:K\to\mathbb C$；有限代数扩域在特征零下允许这种扩展。每个边根式被送到其实正负值，故 $\widetilde\tau(A)$ 是实带符号矩阵，其 Gram 半正定。因为特征系数在 $F$ 中，$\tau(\sigma_C)^2$ 是这个 Gram 的特征值；$\|\widetilde\tau(A)\|_F=\|A\|_F\le R$，故 $|\tau(\sigma_C)|\le R$。这里不要求嵌入保持逐项非负性，也不要求它把最大奇异值送到最大奇异值。$\nu_C$ 所用整系数多项式的全部根为 $C$ 的奇异值及其负值，因此 $|\tau(\nu_C)|\le R$。于是 $|\tau(\alpha)|\le T$。若 $\alpha\ne0$，其域范数是非零有理整数；在原实嵌入处分离一个因子便有

$$
1\le|\operatorname{Norm}_{E/\mathbb Q}(\alpha)|
 \le|\alpha|T^{[E:\mathbb Q]-1}
 \le|\alpha|T^{D-1}.
$$

这证明分离界，包括零矩阵、重奇异值与奇异 Gram；嵌入按实际重数计入，无须假定扩域正规。

现在完全以有理运算取得决定区间。取

$$
k=\left\lceil\log_2(2(N+2))\right\rceil
 +(D-1)\left\lceil\log_2T\right\rceil,
\qquad \varepsilon=2^{-k}\le\frac{\mathrm{sep}}{2(N+2)}.
$$

对整数 $u\ge2$，$\lceil\log_2u\rceil$ 就是 $u-1$ 的二进制位数，因此这不是浮点停止规则。取完整非负有理下界 $L_{ij}=\varepsilon\lfloor|C_{ij}|/\varepsilon\rfloor$，用整数平方根检查其逐项界；此处 $L$ 用于缩放后的来源 $C$。若 $\lambda=\|L\|$，则逐项范数控制与 Frobenius 界给出

$$
\lambda\le\sigma_C\le\lambda+N\varepsilon.
$$

分别对 $C$、$L$ 运行前述严格正定 Gram 二分，从 $0$ 与大于 $R$ 的二次幂开始，直到区间宽度为 $\varepsilon$。遇到零或负主元时，拒绝把该中点取作上端点；于是两个有理上界满足

$$
\nu_C<c_C\le\nu_C+\varepsilon,\qquad
\lambda<c_L\le\lambda+\varepsilon.
$$

所以

$$
\begin{aligned}
a&=c_L-c_C-H-\varepsilon\le\alpha,\\
\alpha&\le b=c_L-c_C-H+(N+1)\varepsilon,\\
b-a&=(N+2)\varepsilon\le\mathrm{sep}/2.
\end{aligned}
$$

若 $a>0$，返回 $\delta>h$；若 $b<0$，返回 $\delta<h$；否则 $a\le0\le b$，故 $|\alpha|\le\mathrm{sep}/2<\mathrm{sep}$，分离界迫使 $\alpha=0$，返回 $\delta=h$。等号来自已证明的分离精度，不能仅由区间含零推断。

严格大于目标时仍可取得原来的正向证书：此时 $\alpha\ge\mathrm{sep}$，所以 $\lambda-(c_C+H)\ge\alpha-(N+1)\varepsilon>\mathrm{sep}/2$。对 $(c_C+H)^2I-L^TL$ 的对称消元给出非负整数方向；将 $c_C,L$ 分别除以 $d$，并把完整上界因子的对角元除以 $d^2$，即得 $B,h$ 的证书。缩放后未必仍在原二进制网格上，故不改变下文关于指定网格格式的锐界。相等与低于目标的分支使用分离界和完整区间，不能把原来的严格正向检查器改名为等号检查器。

例如 $B=\begin{pmatrix}3&4\\4&-3\end{pmatrix}$ 满足 $B^*B=25I$，而 $|B|$ 的特征值为 $7,-1$，所以 $\delta=2$。在 $h=2$ 时，上式给出 $d=1$、$R=14$、$T=30$、$r=0$、$D=16$、$k=79$，决定区间据分离界证明相等。粗精度下的半正定比较并不足够：同一来源取 $h=3/2$、$L=|B|$、有效上界 $c=6$，则 $(c+h)^2I-L^TL=\begin{pmatrix}125/4&-24\\-24&125/4\end{pmatrix}\succ0$，但实际仍有 $\delta>h$。分母因子也不可省略：把该来源除以 $d$，并取 $h=0$、$d=4\cdot28^{15}$，缩放后的整矩阵仍给出 $R=14$、$T=28$、$D=16$，但 $\delta=2/d<28^{-15}$。

**圈数控制精度，系数域不等于奇异值域。** 森林支撑有更直接的分支：从各分量的一个顶点出发，沿树边递归选择顶点单位相位，使 $C=D_{\mathrm{row}}AD_{\mathrm{column}}$，两侧均为对角酉矩阵。无圈便无相位一致性障碍，所以 $\delta=0$；$h=0$ 时返回相等，$h>0$ 时返回低于目标。但这不意味着奇异值有理。例如

$$
C=\begin{pmatrix}1+i&2+i\\0&3+2i\end{pmatrix},\qquad
A^TA=\begin{pmatrix}2&\sqrt{10}\\\sqrt{10}&18\end{pmatrix},\qquad
\chi_A(X)=X^2-20X+26.
$$

这里 $F=\mathbb Q$，但 $\sigma_C^2=10+\sqrt{74}$，且 $\sigma_C$ 满足 $X^4-20X^2+26=0$。因此不能仅因特征系数在 $F$ 中而删去两个 $2s$ 次扩域因子。

一个严格损失的单圈算例是

$$
C=\begin{pmatrix}1+i&1+2i\\2+3i&1+4i\end{pmatrix},\qquad h=0,
\qquad(q_e)=(2,5,13,17),\qquad Q_1=2210.
$$

两个 Gram 的迹均为 $37$，行列式分别为 $\det(C^*C)=5$、$\det(A^TA)=99-2\sqrt{2210}<5$，最后一界来自 $2210>47^2$。同迹二阶 Gram 中较小行列式给出较大顶特征值，故 $\delta(C)>0$。这里 $R=15$、$T=30$、$r=4$、$t=\beta=b_0=1$、$D=32$、$k=159$；若逐边根式估计次数，则 $D=256$、$k=1279$。这是已证明的保守精度界比较，不是最小所需精度或原生运行时间实测。

圈系数域确实可能有指数次数。对任意 $\beta\ge1$，取互异素数 $p_j\equiv1\pmod4$，以高斯整数 $z_j$ 满足 $|z_j|^2=p_j$，将块 $\begin{pmatrix}1&1\\1&z_j\end{pmatrix}$ 作直和。每块贡献一个支撑圈及多项式 $X^2-(p_j+3)X+p_j+1-2\sqrt{p_j}$。乘积多项式的 $X^{2\beta-2}$ 系数为某整数减去 $2\sum_j\sqrt{p_j}$。互异素数的平方类由素数赋值知其独立，故有全部 $2^\beta$ 个独立变号自同构；对任一平方根作变号差分也证明这些平方根线性独立。因此该系数的 $2^\beta$ 个共轭互异，完整系数域次数恰为 $2^\beta$。这只证明系数域次数可达此界，不是顶奇异值次数或判定复杂度的指数下界；直和的顶范数可仅来自一块。

所有区间计算均为有理数，无须构造证明中的数域。清分母、森林及循环乘积的位长和构造成本均为输入多项式；每个乘积的位长至多为输入边位长之和。约分或无分数精确算术下，前述子式界使 Gram、正定性检验及整数平方根的比特成本在完整输入 $(B,h)$ 与 $k$ 上为多项式。因此 $k=O(2^{b_0}s^2\log T+\log(N+2))$ 已给出固定全局循环秩时的多项式界。不连通支撑还能把这个条件加强为固定最大局部循环秩。

**不连通来源只需一个局部循环域。** 若支撑无边，直接以 $\delta=0$ 比较 $h$，包括空维数。否则按非平凡连通分量分块为 $C_j$，孤立行列仍保留为完整来源的零坐标。行列置换是等距映射，跨块条目精确为零。令

$$
\begin{aligned}
s_j&=\min(m_j,n_j),&N_j&=m_jn_j,&
R_j&=\max\left(1,\sum_{ab\in C_j}(|\Re C_{ab}|+|\Im C_{ab}|)\right),\\
b_j&=\min(r_j,t_j),&s_*&=\max_j s_j,&N_*&=\max_jN_j,\\
R_*&=\max_jR_j,&D_*&=4s_*\max_j(s_j2^{b_j}),&
T_*&=2R_*+H,\qquad \mathrm{sep}_*=T_*^{-(D_*-1)}.
\end{aligned}
$$

这里 $r_j,t_j$ 按前述平方检验与基本循环乘积，在各分量内分别计算。置 $\sigma_j=\||C_j|\|$、$\nu_j=\|C_j\|$。对按列分块的任意 $x$，有 $\|Cx\|^2=\sum_j\|C_jx_j\|^2\le(\max_j\nu_j)^2\|x\|^2$。在极大分量的单位极大向量中补零即达上界；取模矩阵同理。因此

$$
\sigma_C=\max_j\sigma_j,\qquad \nu_C=\max_j\nu_j,
\qquad \sigma_C=\sigma_{j_+},\quad \nu_C=\nu_{j_-}
$$

可选到两个赢家，但它们不必相同。这里只在证明中选择，算法无须精确辨认无理范数的赢家。

仅对取模赢家应用上面的循环域展开，其系数域 $F_{j_+}$ 满足 $[F_{j_+}:\mathbb Q]\le2^{b_{j_+}}$，且 $\sigma_{j_+}$ 在其整数环上满足次数 $2s_{j_+}$ 的首一多项式。有符号赢家的 Gram 则为高斯整数 Hermitian 矩阵，其实特征系数为整数，所以 $\nu_{j_-}$ 满足次数 $2s_{j_-}$ 的首一整数多项式，不需要另一分量的循环域。因此

$$
M=F_{j_+}(\sigma_{j_+},\nu_{j_-}),\qquad
[M:\mathbb Q]\le4s_{j_+}s_{j_-}2^{b_{j_+}}\le D_*.
$$

二者及 $\alpha=\sigma_{j_+}-\nu_{j_-}-H$ 都是代数整数。将任一 $M$ 的嵌入在 $F_{j_+}$ 上的限制延拓至该分量的完整边根式域，逐边变号仍给实矩阵的正半定 Gram，故 $|\tau(\sigma_{j_+})|\le R_{j_+}$。有符号整数多项式的所有根为带正负号的奇异值，故 $|\tau(\nu_{j_-})|\le R_{j_-}$。不要求嵌入保持极大范数或正序。每个 $\alpha$ 的共轭遂不超过 $T_*$；非零整数范数给出

$$
1\le|\operatorname{Norm}_{M/\mathbb Q}(\alpha)|
\le|\alpha|T_*^{D_*-1},\qquad
\delta\ne h\Longrightarrow |\delta-h|\ge\mathrm{sep}_*/d.
$$

这不构造所有分量循环域的合成域，也未删掉任一奇异值扩张因子。

有理算法同时处理每个分量。取

$$
k=\left\lceil\log_2(2(N_*+2))\right\rceil
 +(D_*-1)\left\lceil\log_2T_*\right\rceil,
\qquad \varepsilon=2^{-k}\le\frac{\mathrm{sep}_*}{2(N_*+2)}.
$$

对全部 $C_j$ 逐项按整数平方根构造同网格的 $L_j$，跨块及孤立坐标仍为精确零。每块误差范数至多 $\sqrt{N_j}\varepsilon\le N_*\varepsilon$，正交分块使完整误差范数取块误差的最大值。令 $\lambda=\|L\|=\max_j\|L_j\|$，则 $\lambda\le\sigma_C\le\lambda+N_*\varepsilon$。从零及严格大于 $R_*$ 的二次幂开始，对每个 $C_j,L_j$ 二分得严格有理上界 $\nu_j<c_j\le\nu_j+\varepsilon$、$\|L_j\|<\ell_j\le\|L_j\|+\varepsilon$。取有理数的最大值即可：

$$
\begin{aligned}
c_C&=\max_jc_j,&\nu_C&<c_C\le\nu_C+\varepsilon,\\
c_L&=\max_j\ell_j,&\lambda&<c_L\le\lambda+\varepsilon,\\
a&=c_L-c_C-H-\varepsilon\le\alpha,&
\alpha&\le b=c_L-c_C-H+(N_*+1)\varepsilon,\\
b-a&=(N_*+2)\varepsilon\le\mathrm{sep}_*/2.
\end{aligned}
$$

严格性来自真实极大块的上界严格超过其范数；每块上界又都不超过完整极大范数加 $\varepsilon$。并列赢家不影响此论证。仍按 $a>0$、$b<0$、其余区间含零三种情形判定，最后一支由分离界推出精确相等。

正分支还满足 $\lambda-(c_C+H)\ge\alpha-(N_*+1)\varepsilon>\mathrm{sep}_*/2$。逐块对 $(c_C+H)^2I-L_j^TL_j$ 消元，至少一块给出非负整数严格见证，补零即可用于完整 $L$。上界因子须对每个有符号块在同一全局上界 $c_C$ 处取得，因为 $c_C>\nu_j$；将各 $c_C^2I-C_j^*C_j$ 的正因子及孤立列的 $c_C^2$ 对角因子拼回完整 Gram。最后按前述 $d,d^2$ 缩放。下见证只占一块，不意味着上证书可以省略其他块。

为何不能直接对各块损失取极值？取 $U=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$、$B=U\oplus[3/2]$。取模范数为 $2$，有符号范数为 $3/2$，所以 $\delta=1/2$；块损失为 $2-\sqrt2$ 与零，其最大值和最小值均不等于整源损失。把标量改为 $2$，整源损失降为零，虽仍有严格损失块。准确关系是

$$
\delta(C)=\min_j\bigl[(\sigma_C-\sigma_j)+(\sigma_j-\nu_j)\bigr].
$$

两项均非负，零损失恰要求某个零损失块达到完整取模范数；这与前述平衡分量判据一致。

上述独立素数块族的每块有 $s_j=2$、$N_j=4$、$b_j=1$，故无论块数多少，均有 $D_*=32$。写 $z_j=a_j+iv_j$，则 $R_j=3+|a_j|+|v_j|$。由于 $v_j\ne0$，每块有符号行列式 $p_j+1-2a_j$ 严格大于取模行列式 $p_j+1-2\sqrt{p_j}$，而迹相同，故每块 $\sigma_j>\nu_j$。在有符号赢家处即得完整 $\sigma_C>\nu_C$。这是一族严格损失来源，并非仅以零损失森林绕开分离问题。

具体取

$$
(z_j)=(1+2i,2+3i,1+4i,2+5i,1+6i,4+5i),\qquad
(p_j)=(5,13,17,29,37,41),\qquad H=0.
$$

有 $R_*=12$、$T_*=24$、$N_*=4$，故局部界为 $k=4+31\cdot5=159$。全局界使用 $s=12$、$b_0=6$、$R=54$、$N=144$，给 $D=36864$、$k=9+36863\cdot7=258050$。这比较的是已证明的充分精度界，不是最低精度或实测速度。

一般地，$k=O(s_*\max_j(s_j2^{b_j})\log T_*+\log(N_*+2))$。分块、平方检验及循环乘积仍为输入多项式；各块各需 $O(\log R_*+k)$ 次精确正定性检验，前述整数子式界控制中间位长。因此固定最大局部 $b_j$，特别是固定最大局部支撑循环秩，即有完整输入上的多项式总比特成本，即使分量数及总循环秩无界。分量数仍计入读写及算术成本，目标分母仍是输入的一部分；算法无须素因子分解或赢家预言机。一般情形仍不声称多项式复杂度或指数下界。此加强要求精确断开的支撑，弱但非零的跨块条目可能合并所有分量；近似分块须另证误差扣除，不能删除原生弱条目。全部来源坐标与所有共轭界均保留，也不因此取得原生条目、连续尾部或正定性所需的损失上界储备。

**二进制上界格式的精度锐界。** 对整数 $q\ge0$，令 $t=2^{-q}$、$z=(1-t^2+2it)/(1+t^2)$，取 $B=\begin{pmatrix}1&1\\1&z\end{pmatrix}$。此时 $P$ 为全一矩阵，$\sigma=2$。令 $r=\sqrt{1+t^2}$，Gram 特征值为 $2\pm2/r$，故

$$
\nu=\sqrt{2+2/r},\qquad
\frac{\delta}{t^2}=\frac{2}{r(r+1)(2+\nu)},\qquad
\frac{t^2}{8}<\delta<\frac{t^2}{4}.
$$

最后两界也可直接复核：$1<r\le\sqrt2<3/2$、$\nu\le2$ 使分母小于 $15$，故比值大于 $2/15>1/8$；而 $\nu\ge2/r$，因为 $2+2/r\ge4/r^2$，所以分母至少 $2(r+1)^2>8$。对 $h=0$，任一通过证书若 $c$ 是 $2^{-k}$ 的整数倍，则 $\nu\le c<2$，因此

$$
2^{-k}\le2-c\le\delta<2^{-2q-2},\qquad k\ge2q+3.
$$

此界恰可达到：取 $k=2q+3$、$c=2-t^2/8$、$L=P$、$x=(1,1)^T$，有 $\nu<c<2$，严格下比较成立，消元供给正主元。这只是二进制范数上界格式的锐界，不是所有有理表示或原生数据采集的复杂度下界。

**同一无理模算例的更强读数。** 对前面的 $B=\begin{pmatrix}1&1+i\\1-i&-2\end{pmatrix}$ 和 $L=\begin{pmatrix}1&7/5\\7/5&2\end{pmatrix}$，改取 $x=(5,7)^T$、$c=18/7$、$h=2/5$。直接相乘得

$$
\begin{aligned}
Lx&=(74/5,21)^T,&\|x\|^2&=74,&
\frac{\|Lx\|^2}{\|x\|^2}&=\frac{16501}{1850}>\left(\frac{104}{35}\right)^2=(c+h)^2,\\
H_c&=\begin{pmatrix}177/49&1+i\\1-i&30/49\end{pmatrix},&
Z&=\begin{pmatrix}1&0\\49(1-i)/177&1\end{pmatrix},&
a&=(177/49,508/8673).
\end{aligned}
$$

因 $49/25<2$、两个主元均正，且 $H_c=Z\operatorname{diag}(a)Z^*$，完整有理证书给 $\delta>2/5$，加强同例的 $7/30$ 下界。

同例还可在 $k=4$、$h=2/5$ 时完全按上述算法取得见证：

$$
\begin{aligned}
L&=\begin{pmatrix}1&11/8\\11/8&2\end{pmatrix},&c&=41/16,&x&=(26400,37669)^T,\\
\frac{\|Lx\|^2}{\|x\|^2}&=\frac{1188958817297}{135418467904}
 >\left(\frac{237}{80}\right)^2=(c+h)^2.
\end{aligned}
$$

这里完整 $H_c$ 的两个顺序主元为 $913/256$、$1313/233728$，均正；$121/64<2$ 认证模下包络。较大的整数坐标换取较粗的二进制网格，无须手选向量或更紧的 $7/5$ 下界；不声称见证高度最优。

完整来源仍不可省略：对 $B=\operatorname{diag}(\begin{pmatrix}1&1\\1&-1\end{pmatrix},2)$，四圈块单独允许 $c=3/2$，但完整 $H_c$ 的末主元为 $-7/4$，整源的真实损失为零。加零行不改变 $B^*B$；加零列时须把因子扩展以包含新的 $c^2$ 对角项，并在 $x$ 中补零。空侧或零矩阵没有 $h\ge0$ 的严格证书。两种路线都认证损失下界，不能替代正定性储备所需的损失上界；它们仍要求真实完整来源，不供给缺失原生条目、连续尾部或额外 Lean 验证。

**只供给近似权重时的证书。** 现在改取任意非负实向量 $u,v$，不要求单位或极大，重新置 $w_{ij}=P_{ij}u_iv_j$，并按同一公式计算 $E$。若另有已认证上界 $S\ge\|P\|$，令 $N=\|u\|^2+\|v\|^2>0$、$K=\sum_{ij}w_{ij}$。测试向量 $h=(u\mathbin{\cdot}r,v\mathbin{\cdot}c)$ 满足 $h^*C_Bh=2K-E$、$\|h\|^2=N$，故

$$
0\le\delta\le S-\frac{2K}{N}+\frac{E}{N}.
$$

右端非负，因为 $2K\le\|P\|N\le SN$。一整个向量为零时，这只给平凡上界 $S$。近似权重本身不认证 $S$；一个充分供给是正权重 Schur 检验：若 $u_i,v_j>0$、$S\ge0$，且逐坐标 $Pv\le Su$、$P^Tu\le Sv$，则对任意 $x,y$，加权 $2ab\le a^2+b^2$ 给出

$$
2\sum_{ij}P_{ij}|x_i||y_j|
\le\sum_i|x_i|^2\frac{(Pv)_i}{u_i}
 +\sum_j|y_j|^2\frac{(P^Tu)_j}{v_j}
\le S(\|x\|^2+\|y\|^2).
$$

取单位 $x,y$ 即有 $\|P\|\le S$。模长容许时，可用有理权重和有理相位坐标逐项检验这些有限条件；这不声称实际原生来源已提供它们。

对正对角的二分来源 $H$，先归一化再应用联合界，就有 $M(H)\succeq(\mu-E/2)D_0$（$H\succeq\mu D_0$）；能量在这个归一化度量中计算。原欧氏谱隙及尾范数不原值转移。一般非二分支撑、原生舍入四次幂的缺失元素、完整 $5632$ 维算子与连续 $17/2$ 目标均保留其原有义务。有限来源的相位可控，并不能消除[全局环障碍](appendix-b-cm-phase-cycles.md#sec-ou-appb-cm-global-cycle-obstruction)。
