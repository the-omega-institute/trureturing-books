# 等时路线三次 Bell 读数的误差界

在腰面的一次与两次直角接合路线间，三个带噪 Bell 概率何时足以区分路线？采用[按顺序使用的三个正交设置与相邻漂移上界](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-three-setting-drift)。每条路线在同一设置下重复时固定安装方位。第一个和第三个方位之间没有直接的漂移约束，两条路线可独立选择安装方位。以 $h=1$ 或 $h=k\in(0,1)$ 表示归一的主转角系数。设第 $i$ 个设置为 $e_i$，此时的轴线为 $[n_i]$，记
$$
 x_i=h^2(1-(n_i\cdot e_i)^2),\qquad p_i=B(x_i),\qquad
 B(x)=\sin^2(z\sqrt x),\qquad 0<z\le\pi/2.
$$
相邻轴线的射影距离 $d([a],[b])=\arccos|a\cdot b|$ 至多为 $\delta\in[0,\pi/2]$。

## 检验概率区间盒 {#ou-waist-bell-box}

`模型 / 手工推导` 将每个报告概率区间与 $[0,B(h^2)]$ 取交。任一交集为空即排除该路线。对每个剩余区间的两个端点施加 $B^{-1}(p)=(\arcsin\sqrt p/z)^2$，得到 $[\ell_i,u_i]$。定义
$$
 G(t)=\cos^2\!\min(\pi/2,\arcsin\sqrt t+\delta),\qquad
 F(t)=\cos^2((\arcsin\sqrt t-\delta)_+).
$$
幅度为 $h$ 的路线能产生盒内读数，当且仅当
$$
 \max\!\left(\ell_2,h^2\sum_{i=1,3}G(u_i/h^2)\right)
 \ \le\
 \min\!\left(u_2,h^2\sum_{i=1,3}F(\ell_i/h^2)\right).
$$

对中间方位 $n$，记 $\lambda_i=\arccos|n\cdot e_i|$，其中 $i=1,3$。端点轴线到 $e_i$ 的允许距离区间为 $[\arcsin(\sqrt{\ell_i}/h),\arcsin(\sqrt{u_i}/h)]$。射影三角不等式要求 $\lambda_i$ 距该区间至多为 $\delta$。这也是充分条件。取朝向 $e_i$ 的轴线代表，沿它与 $e_i$ 所在的大圆移动到最近的允许距离。若允许距离更大，则沿大圆延伸。距离为零时可选任一经过 $e_i$ 的大圆。于是 $(n\cdot e_i)^2\in[G(u_i/h^2),F(\ell_i/h^2)]$。两个平方坐标可独立选取，只需 $(n\cdot e_1)^2+(n\cdot e_3)^2=x_2/h^2$。和的取值恰为两区间之和。因为 $x_2\in[0,h^2]$，余下的平方坐标为 $1-x_2/h^2$，开平方即可构造中间方位，两次大圆移动再给出两个端点方位。闭区间包含全部等号情形。

## 尖锐的一致误差容限 {#ou-waist-bell-gap}

记 $D$ 为两条路线的紧致概率记录集在最大范数下的距离，即从两集合各取一组读数时 $\max_i|p_i-q_i|$ 的最小值。给定候选间隔 $s\ge0$，取长路线的端点概率 $p_1,p_3\in[0,\min(B(1),B(k^2)+s)]$。令 $A=\sum_{i=1,3}G(B^{-1}(p_i))$，舍去 $A>1$ 的情形。对保留的每一对端点求
$$
 V_s=B\!\left(k^2\min\left(1,\sum_{i=1,3} F\!\left(B^{-1}((p_i-s)_+)/k^2\right)\right)\right).
$$
$D\le s$ 当且仅当这个紧致区域里有一对端点满足 $B(A)-V_s\le s$。

固定这对端点后，长路线的中间概率最小为 $B(A)$。短路线的端点区间为 $[p_i-s,p_i+s]\cap[0,B(k^2)]$，其中间概率最大为 $V_s$。要验证短路线的中间区间非空且下端至多为 $B(A)$，令 $b_i=\min(p_i+s,B(k^2))$。若 $p_i\le B(k^2)$，则 $B^{-1}(b_i)/k^2\ge B^{-1}(p_i)$，由单调性得 $G(B^{-1}(b_i)/k^2)\le G(B^{-1}(p_i))$。否则 $b_i=B(k^2)$ 且 $G(1)=0$。因此短路线在乘 $k^2$ 前的下界和至多为 $A\le1$，可以应用区间盒判据。两段中间区间的距离由 $B(A),\min(B(A),V_s)$ 这对读数达到。整个计算保留了 Bell 非线性。

若每个概率的绝对误差至多为 $\varepsilon$，全部记录均可辨识当且仅当 $2\varepsilon<D$。充分性来自三角不等式。取到最小距离的两组记录，其逐坐标中点在等号处造成歧义。若两条路线分别允许误差 $a_1,a_2\ge0$，条件为 $a_1+a_2<D$。在误差之和为正时，沿最近记录间的线段按 $a_1:a_2$ 分点即可验证边界。

### 实际腰面路线在三十度漂移下的容限

当 $0\le\delta\le\pi/4$ 时，归一平方响应的最大坐标能达到的最小值，以及最小坐标能达到的最大值，分别为
$$
 L=\frac{\cos^2\delta}{3/2+\sqrt2\sin\delta},\qquad
 U=\frac{\cos^2\delta}{3/2-\sqrt2\sin\delta}.
$$
对第一个值，将三个上界都取为同一候选值，再应用盒判据。最小值满足 $L=2G(L)$，而三个坐标均取 $L$ 即可达到。对第二个值，同样处理三个下界。最大值满足 $U=2F(U)$，且三个坐标可同取 $U$。对两方程取非负平方根并展开余弦，即得所示表达式。到 $\delta=\pi/4$ 时第二个根为 $1$。由此得到
$$
 [B(L)-B(k^2)]_+\le D\le |B(L)-B(k^2U)|.
$$
下界比较长路线的最大读数与短路线读数的上限，上界取上述两组常值记录。

在 $\delta=\pi/6,\ z=\pi/3$ 时，$L=3/(6+2\sqrt2)$，$U=3/(6-2\sqrt2)$。对[实际腰面转角系数](appendix-a-holonomy-fresh-calls.md#ou-body-holonomy-principal-angle)，得到 $0.0398<D/2<0.0461$。复算时由极限长度方程 $x+\sqrt{51/50-x^2}=6/5$ 得 $x=(6/5-\sqrt{3/5})/2$。将两条路线的转角系数平方同除以角向曲率的平方，记 $q=2((\sqrt2-1)/2)^2$，则
$$
 k^2=\frac{1/100+101q/10000}{x^2(101/100-x^2+q/100)}.
$$
通过平方比较，将 $\sqrt2$ 夹在 $1.41421356237,1.41421356238$ 之间，将 $\sqrt{3/5}$ 夹在 $0.77459666924,0.77459666925$ 之间，得 $0.4987<k<0.4988$。Machin 恒等式与反正切的交错级数给出 $3.14159265358<\pi<3.14159265360$。将 $B(x)$ 写成 $(1-\cos(2\pi\sqrt x/3))/2$，余弦展开分别截到 $16$ 次与 $18$ 次项，给出 $B$ 的下界与上界。其自变量至多为 $2\pi/3$，余项交错且项的绝对值递减。对正的距离下界用 $k=0.4988$，对正的距离上界用 $k=0.4987$。用有理数比较端点即得所示区间。

## 将判据转用于有限调用包 {#ou-waist-bell-finite}

采用[原生素数符号标定](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-mount-drift)，每次调用独立重抽，实际共同增益为 $m>0$，每包固定调用 $N$ 次。在选定的有限腰面尺度，用实际角度 $0<\theta_2<\theta_1$ 取 $k=\theta_2/\theta_1$，$z=Nm\theta_1/4$，要求 $0<z\le\pi/2$。这样参考概率使用有限尺度的角度与整数调用次数。

设 $v$ 为经随机共轭后得到的路线单位转轴，$\mu=\mathbb Ev=(m/2)e_i\times n_i$。生成元 $L_v(X)=-i[\sigma(v)/2,X]$ 中 $\sigma(v)$ 为 $v$ 方向的 Pauli 矩阵，有 $\|L_v-L_\mu\|_\diamond\le|v-\mu|$。对 $e^{\theta_j L_v}-e^{\theta_j L_\mu}$ 应用 Duhamel 公式。由于 $\mathbb E(L_v-L_\mu)=0$，取期望后可将被积式里的 $e^{(\theta_j-t)L_v}$ 换成它与 $e^{(\theta_j-t)L_\mu}$ 的差。再用一次该公式及幺正通道的范数为一，得到该差的范数至多为 $(\theta_j-t)|v-\mu|$。积分给出单次调用的钻石范数误差至多为 $\theta_j^2(1-|\mu|^2)/2$。对 $N$ 次调用逐次替换，再以两输出态之差的迹范数的一半约束 Bell 概率之差，得到统一概率容限
$$
 b_j=\min(1,N\theta_j^2/4).
$$

对路线 $j$，先把每个报告的概率区间向两端各扩 $b_j$，再用盒判据。判据拒绝即可排除该有限包路线。如果报告区间确实包含真实包概率，且只有一条路线通过，则可辨识该次制备。相同的允许方位分别给出参考记录与有限包记录，因此两条有限包记录集的距离介于 $[D-b_1-b_2]_+$ 和 $D+b_1+b_2$ 之间。中点等号论证适用于相干参考记录集及其对抗误差。

在与 RH 匹配的腰面尺度 $\eta=\Theta(\gamma_\ast^{-1})$，几何转角给出 $\theta_j=O(\eta^2)$。若新鲜零点的截断高度为 $T=\gamma_\ast^\alpha$，其中 $\alpha>0$，则[临界线与 Landau 标定](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-three-setting-drift)给出 $m=\Theta(1/\log T)$。取 $N$ 为最接近 $4(\pi/3)/(m\theta_1)$ 的整数，得到 $b_j=O(\gamma_\ast^{-2}\log\gamma_\ast)$。取 $0<\beta<1$。若每个设置独立重复 $M$ 包，Hoeffding 不等式给出概率至少 $1-\beta$ 的联合事件。在此事件上三个设置的经验频率都与真实包概率相差至多 $\sqrt{\log(6/\beta)/(2M)}$。将此误差及已标定的测量误差计入报告区间。

## 有限调用包的精确概率与可行性 {#ou-waist-bell-exact-packets}

`模型 / 手工推导` 有限包无需先转移到相干参考模型：原生旋转平均直接给出 Bell 损失的多项式，以及三个概率区间的充要可行性条件。沿用实际角度 $\theta_j$、已知共同增益 $0<m\le1$ 和整数包长 $N\ge1$。每条路线在同一设置下，**整包的全部调用以及各次重复都保持同一安装方位**；方位只可在设置之间改变，相邻轴线的射影距离至多为 $\delta$。两条路线各自独立选择三个方位。下文的坐标符号消去依赖这一整包恒定条件。

### 从原生旋转到 Bell 损失

先取设置 $e_1$，以正定向原生坐标写单位轴 $n=(x,y,w)$。私有随机翻转完成后，保留符号 $s_1$ 的均值为 $m$，另两个符号独立且公平，并独立于 $s_1$。每次调用重抽，因此
$$
 \Pr(s)=\frac{1+ms_1}{8},\qquad s=(s_1,s_2,s_3)\in\{-1,1\}^3.
$$
这个乘积律是私有随机化的结果；它不要求原始物理符号独立。单位四元数 $(1+s_1i+s_2j+s_3k)/2$ 的旋转矩阵为
$$
 R_s=\frac{ss^{\mathsf T}-I+[s]_\times}{2},\qquad
 [s]_\times a=s\times a,\qquad v=R_s n.
$$
对八个符号求和，利用 $s_\ell^2=1$、含奇次公平符号的单项式均值为零，得到
$$
 \mu=\mathbb Ev=\frac m2(0,-w,y),\qquad
 Q=\mathbb E[vv^{\mathsf T}]=\frac12
 \begin{pmatrix}
 1-x^2&mxw&-mxy\\
 mxw&1-y^2&0\\
 -mxy&0&1-w^2
 \end{pmatrix}.
$$
单次调用为 $U_v(\theta)=\exp(-i\theta\sigma(v)/2)$。记 $c=\cos\theta$，$s_\theta=\sin\theta$。Rodrigues 公式给出平均通道在 Bloch 向量上的矩阵 $M=cI+(1-c)Q+s_\theta[\mu]_\times$，即
$$
 M=\begin{pmatrix}
 d_1&\frac m2((1-c)xw-s_\theta y)&\frac m2(-(1-c)xy-s_\theta w)\\
 \frac m2((1-c)xw+s_\theta y)&d_2&0\\
 \frac m2(-(1-c)xy+s_\theta w)&0&d_3
 \end{pmatrix},\qquad
 d_\ell=\frac{1+c}{2}-\frac{1-c}{2}n_\ell^2.
$$
在恒定方位下，各次重抽独立，所以平均复合通道的 Bloch 矩阵恰为 $M^N$。令 $\Phi=(|00\rangle+|11\rangle)/\sqrt2$，只对其中一半施加通道。由
$|\Phi\rangle\langle\Phi|=(I\otimes I+\sum_{\ell=1}^3\sigma_\ell\otimes\sigma_\ell^{\mathsf T})/4$
及 Pauli 矩阵的迹正交性，返回 $\Phi$ 的概率为 $(1+\operatorname{tr}M^N)/4$。故精确 Bell 损失为
$$
 P_{N,\theta,m}(n)=\frac{3-\operatorname{tr}M^N}{4}.
$$

这一概率只依赖 $r=(r_1,r_2,r_3)=(x^2,y^2,w^2)$，但一般依赖全部三个平方坐标。为直接计算，记
$$
 \begin{aligned}
 b_2&=M_{12}M_{21}=\frac{m^2}{4}\bigl((1-c)^2r_1r_3-(1-c^2)r_2\bigr),\\
 b_3&=M_{13}M_{31}=\frac{m^2}{4}\bigl((1-c)^2r_1r_2-(1-c^2)r_3\bigr),\\
 a_1&=d_1+d_2+d_3,\\
 a_2&=d_1d_2+d_1d_3+d_2d_3-b_2-b_3,\\
 a_3&=d_1d_2d_3-d_3b_2-d_2b_3.
 \end{aligned}
$$
箭头形矩阵的行列式展开为 $\det(\lambda I-M)=\lambda^3-a_1\lambda^2+a_2\lambda-a_3$。设
$$
 \begin{aligned}
 S_0&=3,\qquad S_1=a_1,\qquad S_2=a_1^2-2a_2,\\
 S_n&=a_1S_{n-1}-a_2S_{n-2}+a_3S_{n-3}\quad(n\ge3),\\
 P_{N,\theta,m}(r)&=(3-S_N)/4.
 \end{aligned}
$$
Cayley–Hamilton 恒等式乘以 $M^{n-3}$ 后取迹，证明 $S_n=\operatorname{tr}M^n$，也证明 $P_{N,\theta,m}$ 是 $r$ 的多项式。这个推导不除以特征值之差，因此重根、零坐标与 $m=0$ 的边界均适用。若方位在包内变化，平均通道改为不同矩阵的有序乘积；这里对同一矩阵幂的论证不提供该模型的符号消去。

### 两次调用已不能只保留纵向坐标

固定 $r_1$ 并把横向质量集中到一个坐标，比较得到
$$
 P_{2,\theta,m}(r_1,r_2,r_3)
 -P_{2,\theta,m}(r_1,r_2+r_3,0)
 =\frac{(1-c)^2r_2r_3}{8}.
$$
事实上 $S_2=d_1^2+d_2^2+d_3^2+2b_2+2b_3$，其中 $b_2+b_3$ 只依赖 $r_1$ 与 $r_2+r_3$，而对角平方和的差为 $-(1-c)^2r_2r_3/2$。在 $\theta=\pi/2$ 时，轴 $(0,1/\sqrt2,1/\sqrt2)$ 与 $(0,1,0)$ 的纵向坐标相同，损失分别为 $21/32+m^2/8$ 与 $5/8+m^2/8$，相差 $1/32$。因此“有限包损失只依赖 $(n\cdot e_i)^2$”这一归约已在 $N=2$ 失效。

### 三个独立方位与相邻漂移的多项式判据

对第 $i$ 个设置，令 $r_{i\ell}=(n_i\cdot e_\ell)^2$，并按循环顺序把设置轴放在第一个坐标：
$$
 P_{N,\theta,m}^{(i)}(r_{i1},r_{i2},r_{i3})
 =P_{N,\theta,m}(r_{ii},r_{i,i+1},r_{i,i+2}),
$$
下标按模 $3$ 取值。给定原始概率区间 $[\alpha_i,\beta_i]\subseteq[0,1]$，路线 $j$ 精确可行，当且仅当存在 $r_{i\ell},t_{i\ell}$ 满足下列有限组多项式等式与不等式：
$$
 \begin{aligned}
 &t_{i\ell}\ge0,\qquad r_{i\ell}=t_{i\ell}^2,\qquad
   \sum_{\ell=1}^3t_{i\ell}^2=1 &&(i=1,2,3),\\
 &\sum_{\ell=1}^3t_{i\ell}t_{i+1,\ell}\ge\cos\delta &&(i=1,2),\\
 &\alpha_i\le P_{N,\theta_j,m}^{(i)}(r_{i1},r_{i2},r_{i3})\le\beta_i &&(i=1,2,3).
 \end{aligned}
$$
这里 $\theta_j,m,\delta$ 为固定已知参数，故余弦值是系数。不对第一与第三方位另加约束，也不把两条路线的未知方位相等。

必要性来自
$|n_i\cdot n_{i+1}|\le\sum_\ell|n_{i\ell}||n_{i+1,\ell}|$：取 $t_{i\ell}=|n_{i\ell}|$，平方坐标保持精确概率，漂移约束给出第二行。反之，对可行解取 $n_i=\sum_\ell t_{i\ell}e_\ell$。这些向量为单位向量，且相邻点积至少为 $\cos\delta$，所以射影漂移不超过 $\delta$，并实现全部概率。两次相邻约束可同时实现，因为所有坐标都可取非负。特别地，$\delta=0$ 由 Cauchy–Schwarz 等号强制三个 $t_i$ 相同；$\delta=\pi/2$ 则容许三个方位独立。

### 紧致记录集的精确距离与尖锐噪声阈值

记 $\mathcal T_\delta$ 为上述 $t$ 的归一化、非负与相邻漂移约束定义的集合，$t_i^2$ 表示逐坐标平方。两条路线的有限包记录集为
$$
 \mathcal K_{j,N}=\left\{\bigl(P_{N,\theta_j,m}^{(i)}(t_i^2)\bigr)_{i=1}^3:
 t\in\mathcal T_\delta\right\},\qquad
 D_N=\min_{p\in\mathcal K_{1,N},\,q\in\mathcal K_{2,N}}\max_i|p_i-q_i|.
$$
$\mathcal T_\delta$ 是非空有界闭集，概率是多项式连续像，所以两记录集紧致，最小距离取到。对任意 $s\ge0$，$D_N\le s$ 当且仅当两份独立变量 $t,u\in\mathcal T_\delta$ 满足
$$
 -s\le P_{N,\theta_1,m}^{(i)}(t_i^2)
       -P_{N,\theta_2,m}^{(i)}(u_i^2)\le s\qquad(i=1,2,3).
$$
这给出精确距离的多项式可行性表述。若每个概率的对抗绝对误差至多为 $\varepsilon$，全部允许记录均可辨识，当且仅当 $2\varepsilon<D_N$；两路线分别有容限 $a_1,a_2\ge0$ 时，充要条件为 $a_1+a_2<D_N$。三角不等式证明充分性。反之，取最小距离对 $p,q$；若 $a_1+a_2>0$ 且不小于 $D_N$，则 $(a_2p+a_1q)/(a_1+a_2)$ 同时是两路线的允许报告，包含等号情形。若误差之和与 $D_N$ 都为零，两个紧集已有共同记录。

公式也给出基本检验：$N=1$ 时 $P_{1,\theta,m}=(1-c)/2=\sin^2(\theta/2)$，与方位和增益无关；$\theta=0$ 时 $M=I$ 且损失为零；$m=0$ 时 $M$ 为对角矩阵，损失为 $(3-\sum_\ell d_\ell^N)/4$。与前节的参考集合使用同一允许方位时，其一致概率界仍给出
$$
 [D-b_1-b_2]_+\le D_N\le D+b_1+b_2.
$$
因此若参数沿一列变化，使 $Nm\theta_1/4\to z\in(0,\pi/2]$、$\theta_2/\theta_1\to k\in(0,1)$ 且 $N\theta_1^2\to0$，则有限包记录集一致趋于相干记录集，$D_N\to D$。这是上述一致界与参考概率对 $z,k$ 的一致连续性的结果。这里冻结的经典 RH 仅作为前节高零点增益估计的输入；精确有限包计算以实际已知的有限增益 $m$ 为条件。这一数学判据没有为实际标定给出数值 $D_N$。

## 临界漂移处的有限包分离 {#ou-waist-bell-critical}

相干临界上限处，两条路线的理想记录重合。有限包记录却在一阶分开。取 $\theta_1\to0$、正增益 $m\to0$、$k=\theta_2/\theta_1\to k_0\in(1/\sqrt5,1/2)$、$z=Nm\theta_1/4\to\pi/3$，并令 $\epsilon=N\theta_1^2\to0$。每个尺度将漂移上限取为[当期相干临界值](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-waist-high-zero-three-setting-drift) $\delta=\delta_3(k)$。记 $D_N$ 为有限包记录集的最大范数间距。下面求 $D_N/\epsilon$ 的正极限。

对于设置 $e_i$，记 $u=1-n_i^2$、$\mu=(m/2)e_i\times n$、$\phi=N\theta|\mu|$。其余两个坐标记为 $a,b$，令 $\chi=n_a^2n_b^2/u$，在 $u=0$ 时置 $\chi=0$。设 $A=[\mu]_\times$，对原生门随机化后的路线轴 $v$ 取 $C=\mathbb E(vv^{\mathsf T})-I$。Rodrigues 公式和矩阵对数级数给出 $\log M=\theta A+\theta^2(C-A^2)/2+O(\theta^3)$，余项在安装和增益上一致。从 $M^N$ 的指数中取出反对称部分 $N\theta A$，其指数的算子范数为一。沿该演化展开剩余指数，Duhamel 二阶余项为 $O((N\theta^2)^2)$，因为共轭后的生成元范数由剩余指数的范数控制，二阶以上各项由指数级数控制。用迹的循环性，一阶迹修正为 $N\theta^2\operatorname{tr}(e^{N\theta A}(C-A^2))/2$。又有 $\operatorname{tr}(C-A^2)=-2+2|\mu|^2$，原生二阶矩给出其沿轴 $\mu/|\mu|$ 的二次型为 $-1/2-\chi$。再次应用 Rodrigues 公式，反对称项与该对称矩阵相乘的迹为零。因此有限包 Bell 损失与相干损失之差为
$$
 \frac{N\theta^2}{8}\left[2(1-|\mu|^2)\cos\phi
          +(1-\cos\phi)(1/2+\chi)\right]
 +O\!\left(N\theta^3+(N\theta^2)^2\right).
$$
盲轴处 $\phi=0$，直接取迹仍成立。由于 $0\le\chi\le u/4$，也可连续地得到此式。

在当期 $k$ 对应的相干碰撞处，置 $\beta=\arccos(k/\sqrt2)$、$s=\sin(\beta-\delta)=k\sin(\pi/4+\delta)$。公共平方响应为 $(s^2,k^2,s^2)$。记 $g=G'(s^2)$、$f=F'(s^2/k^2)$。有 $f=-1/\cos(2\delta)$、$g=-\sin(2\beta)/\sin(2(\beta-\delta))$，而 $\sin(2(\beta-\delta))-\sin(2\beta)\cos(2\delta)=-\cos(2\beta)\sin(2\delta)>0$，所以 $f<g<0$。分别记高、低路线两端点响应之和减 $2s^2$ 为 $S_H,S_L$。盒判据的凸下界和凹上界给出 $x_{H,2}-k^2\ge gS_H$ 和 $x_{L,2}-k^2\le\min(0,fS_L)\le gS_L$。相干记录相等时两个端点和相同，由 $gS_H\le0$ 得 $S_H\ge0$，由 $gS_H\le fS_H$ 得 $S_H\le0$。因 $G$ 在 $s^2$ 附近严格凸，两端点各自取值 $s^2$。

临界处的记录也确定安装轴的平方坐标。两端约束取等使高路线的中间安装平方坐标为 $(k^2/2,1-k^2,k^2/2)$，低路线为 $(1/2,0,1/2)$。每个端点安装与中间安装达到漂移界。将两代表都朝向该设置轴，其轴向投影严格为正，绝对内积取最大值要求两横向分量同向平行。因此 $\chi$ 在端点分别为 $s^2(1-k^2)(k^2/2)/(1-k^2/2)^2$、$0$，在中点分别为 $k^2/4$、$1/4$，各组先高路线再低路线。

下式的 $k,s,z,g$ 均取极限值。记 $a_e=B'(s^2)$、$a_m=B'(k^2)$，令
$$
 P(x,\chi)=\left[2\cos(2z\sqrt{x})+(1-\cos(2z\sqrt{x}))(1/2+\chi)\right]/8 .
$$
取 $d=(P(x,\chi_H)-k^2 P(x,\chi_L))/B'(x)$，在端点 $x=s^2$ 得 $d_e$，在中点 $x=k^2$ 得 $d_m$。两者为正，因为 $\cos(2z\sqrt{x})>0$ 且 $1/2+\chi\in[1/2,3/4]$。

取相干碰撞的安装得到间距上界 $O(\epsilon)$。考察任一列达到有限间距的记录对。由紧性、漂移上限关于 $k$ 的连续性以及统一展开，其相干记录趋于唯一公共记录，安装平方坐标趋于上面算出的值。展开式使每个安装的有限概率与其相干概率相差 $O(\epsilon)$。达到最小间距的两条有限记录相差 $O(\epsilon)$，相应的两条相干概率记录也相差 $O(\epsilon)$。由于 $B$ 的差商趋于正的极限导数，两条相干记录的响应坐标差为 $O(\epsilon)$。按当期 $s,k$ 定义 $q=(S_L-S_H)/\epsilon$ 和 $v=(x_{L,2}-x_{H,2})/\epsilon$，相干响应坐标差的估计给出 $q,v$ 有界。支撑线在每个尺度给出 $v\le g(k)q$。沿归一化差值的任一收敛子列，对两端点作差再取平均，并对中点作差，得到归一化最大绝对误差的两个极限下界 $a_e(d_e-q/2)$ 和 $a_m(d_m-gq)$。消去 $q$ 得下界 $a_ea_m(d_m-2gd_e)/(a_e-2a_mg)$。

为取到下界，设 $q_*=(a_e d_e-a_m d_m)/(a_e/2-a_mg)$。低路线保持当期相干碰撞的安装。高路线的两个端点相干读数均取 $s(k)^2-\epsilon q_*/2$，中间读数取当期 $2G(s(k)^2-\epsilon q_*/2)$。设 $\rho=\arcsin\sqrt{s(k)^2-\epsilon q_*/2}$。令中间安装在两个端点设置轴上的分量均为 $\cos(\rho+\delta)$。当 $\epsilon$ 充分小时，余下分量的平方为 $1-2G(s(k)^2-\epsilon q_*/2)>0$。在中间安装与相应设置轴张成的平面内，朝该轴将角度从 $\rho+\delta$ 减至 $\rho$，即得端点安装。两个相邻内积都等于 $\cos\delta$，端点响应取所需值。在当期公共记录处作 Taylor 展开，再用有限包损失公式，三个归一化读数差趋于同一个正值。因此
$$
 \lim\frac{D_N}{N\theta_1^2}
 =\frac{a_ea_m(d_m-2gd_e)}{a_e-2a_mg}.
$$
对实际腰面极限角度比，[有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7391388314)将此极限严格夹在 $0.11917151$ 与 $0.11917152$ 之间。在高零点尺度，上述增益与角度估计给出 $D_N=\Theta(\gamma_\ast^{-2}\log\gamma_\ast)$，漂移上限按有限角度比重新调到临界值。

## 有限调用的碰撞上限 {#ou-waist-bell-finite-cap}

沿用上一节的极限，记当期角度比对应的相干临界值为 $\delta_c=\delta_3(k)$。令 $\delta_N$ 为两类有限包记录首次相交的相邻漂移上限。下列临界系数均在极限处取值
$$
 c_H=-2\sin(2\beta),\qquad c_L=2k_0^2,\qquad
 h=g c_L/f-c_H>0,\qquad
 \lambda_*=\frac{d_m-2gd_e}{h}.
$$
那么 $\delta_N=\delta_c+\lambda_*\epsilon+o(\epsilon)$，其中 $\epsilon=N\theta_1^2$。固定任意 $\lambda$，取上限 $\delta=\delta_c+\lambda\epsilon$ 时，尖锐间距极限为
$$
 \lim\frac{D_N}{\epsilon}=
 \frac{a_ea_m}{a_e-2a_mg}\bigl(d_m-2gd_e-\lambda h\bigr)_+.
$$
对实际腰面极限角度比，按弧度计的系数 $\lambda_*\simeq0.23853535$。[腰面推导](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7391388314)

为求下界，以当期相干公共记录 $(s(k)^2,k^2,s(k)^2)$ 为支撑线中心，使用扰动后上限对应的函数。高路线中间下界与低路线中间上界的截距分别移动 $c_H\lambda\epsilon+o(\epsilon)$ 和 $c_L\lambda\epsilon+o(\epsilon)$。这是在自变量固定时对 $2G(s^2)$ 和 $2k^2F(s^2/k^2)$ 关于 $\delta$ 求导所得。下文构造间距 $O(\epsilon)$ 的可行对，所以任一极小记录对都趋于唯一相干公共记录。斜率变化为 $O(\epsilon)$，乘以趋零的端点和偏差只给出 $o(\epsilon)$。于是
$$
 v\le g(k)q+h\lambda+o(1),\qquad
 q=(S_L-S_H)/\epsilon,\qquad v=(x_{L,2}-x_{H,2})/\epsilon .
$$
这里用 $\min(0,fS_L+c_L\lambda\epsilon)\le
g(S_L+c_L\lambda\epsilon/f)$，斜率用当期值，截距项取极限。有限概率差与统一展开仍给出归一化响应差有界。两条仿射下界为 $a_e(d_e-q/2)$ 和 $a_m(d_m-gq-h\lambda)$。消去 $q$ 并用间距非负得到所示下界。

令低路线中间安装平方坐标为 $(1/2,0,1/2)$，两端安装在各自设置轴与中间安装张成的平面上，与相应设置轴夹角为 $\pi/4+\delta$。它们达到漂移上限，两个端点响应同为 $x_L=k^2\sin^2(\pi/4+\delta)=s(k)^2-c_L\lambda\epsilon/(2f)+o(\epsilon)$。高路线两端取共同响应 $x_L-\epsilon q_\lambda/2$，用上一节的大圆构造在扰动后的上限下实现最小中读数。取
$$
 q_\lambda=\frac{a_e d_e-a_m(d_m-\lambda h)}{a_e/2-a_mg},
$$
三处归一化概率差趋于两条仿射下界的交点。这给出 $\lambda\le\lambda_*$ 时匹配的上界，并为任意固定 $\lambda$ 给出一对间距 $O(\epsilon)$ 的记录。

当 $\lambda>\lambda_*$ 时，刚才的低路线安装可精确匹配。用端点共同响应 $x$ 和中间响应 $y$ 参数化高路线的对称安装。取中间轴平方坐标 $(y/2,1-y,y/2)$，在各端平面上把与设置轴的夹角取为 $\arcsin\sqrt{x}$。在临界高路线安装附近，此参数化光滑。它的两个不同有限概率给出映射 $(B(x),B(y))+R(x,y)$，且该邻域内 $\|R\|_{C^1}=O(\epsilon)$。矩阵对数展开中的反对称项 $N\theta_1 A$ 及其一阶导数由有界的标定量 $Nm\theta_1$ 控制，余下对数项乘以 $N$ 后在 $C^1$ 意义下为 $O(\epsilon)$，由矩阵指数的光滑性即得该估计。迹公式关于两个横向平方坐标对称，所以两个端点概率一致。

固定低路线读数对 $p_L$，用 $(B^{-1},B^{-1})$ 作用于 $p_L-R(x,y)$ 来解匹配。由于该邻域内 $B$ 的导数一致大于零，所得映射在以 $(x_L,k^2)$ 为中心、充分大的 $O(\epsilon)$ 球内是压缩映射。其不动点满足 $x=x_L-\epsilon d_e+o(\epsilon)$、$y=k^2-\epsilon d_m+o(\epsilon)$。在此邻域，中间安装与各端点设置轴的角度大于对应的端点夹角，故漂移上限恰等价于扰动后 $y\ge2G(x)$。不动点的松弛量为
$$
 y-2G(x)=h(\lambda-\lambda_*)\epsilon+o(\epsilon)>0 .
$$
两种允许安装的三个读数因此精确匹配。紧性保证首次碰撞上限取到，安装集合关于漂移上限的单调性允许用 $\lambda_*$ 两边任意固定偏移夹逼。在名义偏移 $\lambda=\lambda_*$，归一化间距趋于零。
