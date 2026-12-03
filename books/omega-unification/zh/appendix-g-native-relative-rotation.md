# 从原生门读数恢复相对旋转

`MODEL / ARGUED` 先看末端旋子的虚部半径能否从六次曝光中分辨。固定 Hopf 分析轴 $i$，对送入分析器的单位旋子 $q$ 读出 $(1+\langle qi\bar q,i\rangle)/2$。两种路线拟合各自选择一个虚部轴向。按 $(-1,-1,-1)$ 起算的字典序给三元号组编号，门址为 $8\ell+r$，$\ell,r$ 分别为左、右号组。每次曝光各用一个双门词，按写出的顺序施门，正负门词依序配对。正曝光的门词为 $(1,1),(0,16),(8,10)$，负曝光的门词为 $(1,25),(0,8),(8,18)$。对单位旋子 $w+xi+yj+zk$，其中 $w>0$，依次取三对正负读数的半差，得到 $F=(wx+yz,wy+xz,wz+xy)$。同一对曝光共用的加性偏置在半差中抵消。仪器先算半差，再只存排序后的三个绝对值和半差乘积是否为负这一位。[冻结的 Hopf 读数公式](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)

取前文素数壳标定所用的两个等时旋子的虚部半径 $r=144/\sqrt{575761}$、$s=65/\sqrt{575761}$。设 $d(t)=t\sqrt{1-t^2}/\sqrt3-t^2/3$，$\Delta=d(r)-d(s)$。保留乘积符号后，共报意味着两组受扰半差可以重排，并可同时翻转偶数个坐标的符号。无误差时，这些对齐方式下的欧氏距离至少为 $\sqrt3\,\Delta$。沿两输入之间的弦积分可得此界。导数的最小特征值在同半径的负体对角线上达到，沿该方向积分恰给出 $\sqrt3\,\Delta$。

若各次曝光的独立加性误差都限于 $[-\epsilon,\epsilon]$ 且读数不截断，三对半差总共可把两组预测拉近 $2\sqrt3\,\epsilon$。负体对角线上可取共同中点，故首次共报在 $\epsilon=\Delta/2\approx0.02437077$。若每份报告只允许一对曝光受扰，这一对的两个加性误差可在 $[-\epsilon,\epsilon]$ 内分别选取，共同偏置保持固定，拉近距离至多为 $2\epsilon$，所以 $\epsilon<\sqrt3\,\Delta/2\approx0.04221141$ 时仍能分辨。取两轴同沿 $i$ 且仅首对有误差，两组半差为 $(107280/575761,0,0)$ 和 $(49140/575761,0,0)$。在 $\epsilon=29070/575761\approx0.05048970$ 时取共同中点即可共报。这个区间约束的是末端读数的首次共报误差。[门词复算与逐对误差界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386380974)

若用共同输入来恢复相对旋转，固定门地址 $g$。在每条路线上，把该路的输入送入两种操作次序，测量两个输出之间的平方弦距。两路的输入分别为 $x$ 与 $sx$，带符号的配对差为 $D=C_g(sx)-C_g(x)$。记相对旋子为 $s=s_0+u$，门方向为 $\alpha=\operatorname{Im}(\bar k h)$，转动后的指针为 $p$，并记 $R=\operatorname{Ad}_{\bar s}$。配对差为 $D=-2p^\mathsf{T}(R-I)\alpha$，可达半宽为 $b_g=4|u\times\alpha|$。取 $h_0=(1+i+j+k)/2$，共同输入 $1,h_0,\bar h_0$ 将地址指针转至一组正交单位基。因此三次配对差的平方和等于 $b_g^2$。[三种标定制备](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327355737)

要估计轴张量 $uu^\mathsf{T}$，按门方向的实际长度使用平方半宽 $q_g=b_g^2/16$。三个坐标轴各测一次，四个体对角方向各测两次。设另一个旋子的虚部为 $v$，置 $H=uu^\mathsf{T}-vv^\mathsf{T}$。将 $q_g(u)-q_g(v)=|\alpha|^2\operatorname{tr}H-\alpha^\mathsf{T}H\alpha$ 按这十一次观测展开，得
$$
\mathbb E(\Delta q_g)^2=\frac{\|H\|_F^2+3(\operatorname{tr}H)^2}{11}.
$$
对每单位 $\|H\|_F^2$，最小平方分离度为 $1/11$，转角相同而轴向不同的非平凡旋子可达到此值。任取分配，若轴向与对角的总权重为 $a,d$，分别用三种无迹对角差及三种坐标剪切矩阵取平均，即得这一最小值至多为 $\min(a/3,d/8)\le1/11$。等号要求 $a=3/11,d=8/11$，故十一次是达到最优值的最小等权预算；逐项读取三种输入时共需三十三个配对差。[平方半宽的最优测量分配](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327535687)

保留符号时，两个整行就决定 $R$。在前两行各读三个坐标轴，第三行由前两行的有向叉积给出。在指针限于三个坐标方向的固定实验中，五种标量设置无法分辨全部旋转。按固定指针 $p=e_j$ 给五个设置分组。已知非零门方向 $\alpha$ 时，由 $D=-2p^\mathsf T(R-I)\alpha$ 标定得到 $p\cdot\alpha-D/2=p^\mathsf T R\alpha$，所以门方向探测的是 $R$ 的第 $j$ 行。按组大小递减排列并记住原有行号，第二组至多有两个方向，第三组至多一个。让第二组对应的行垂直于本组方向，第三组对应的行垂直于第二组所选的行和本组已有的方向。两行均取单位长度，再按原有行序补成正定向标架。同时翻转所选的两行即得另一旋转，五个读数全都相同。若 $P$ 为两行的投影，两个不同旋转 $R,S$ 满足 $\|P(R-S)\|_F^2/\|R-S\|_F^2\in[1/2,1]$，因为 $(R-S)(R-S)^\mathsf T$ 是相对转轴正交补上投影的标量倍数。两端均可取到，故按 Frobenius 距离衡量，已标定两行读数的最坏反演因子为 $\sqrt2$。相应旋子仍有整体符号歧义。[有符号原生门的测量设计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327640147)

## 共用高度误差下的腰面谐波 {#ou-waist-shared-height-harmonics}

`MODEL` 将 G.12.1 的两条等长腰面路线的单位自旋 $s_a$ 编码为 $q_a=(1+j)s_a/\sqrt2$。两旋量的普通 Hopf 读数相同。经喉道 $J(q)=\bar q i$ 后，在腰面的 Hopf 复坐标约定下得到 $v_a=-s_a^2$。若用双读小节的坐标 $V$，这里在赤道上取 $v=-i\bar V$。取共同赤道相位 $\mu=-s_1s_2$ 为参考，得到 $v_1/\mu=e^{i\beta}$、$v_2/\mu=e^{-i\beta}$，其中 $e^{i\beta}=s_1/s_2=(180+19i)/181$。右乘 $e^{it_\gamma/2}$ 在两路的该复坐标上都加相位 $t_\gamma=(\log 2)(\gamma+e_\gamma)$。[腰面自旋的标定](appendix-g-waist-spin-calibration.md) · [喉道双读](appendix-g-klein-octant-loop-calibration.md#ou-klein-hopf-octant-lift)

由 [@thm-ou-ch03-imported-rh] 取临界线上的全部 $0<\gamma\le T$，按解析重数计，以 $1-\gamma/T$ 归一化为三角权重。扰动高度时权重固定。每个不同纵坐标的误差 $e_\gamma$ 由两路和所有阶数共用，设 $|e_\gamma|\le4/(3n)$，$n=\log(T/(2\pi))-3/2$。先取有标签的 $k$ 次幂，再取总体均值。记 $M_k=\mathbb E e^{ikt_\gamma}$、$a_k=2\sin(k\beta)$，两路复均值之差为 $ia_kM_k$，虚部读数之差为 $D_k=a_k\Re M_k$。各 $a_k$ 均非零，因为单位根若有有理的迹 $2\cos\beta$，该迹必为整数，而此处为 $360/181$。

`ARGUED` 尖截断陆道和与零点计数按截断高度积分，分别给出三角加权的频率和与总量。无扰动时 $nM_k\to-(\log 2)2^{-k/2}$，而 $\theta=\gamma\log 2$ 的加权模一圈分布趋于均匀。置 $U=n(\log 2)e_\gamma$。一阶展开给出 $n\Re M_k=-(\log 2)2^{-k/2}-k\mathbb E[U\sin(k\theta)]+o(1)$，虚部为 $n\Im M_k=k\mathbb E[U\cos(k\theta)]+o(1)$，余项对允许的误差一致。[尖截断的陆道和](appendix-c.md#尖截断的陆道和)

前两阶可同时精确归零。令 $r=2^{-1/2}$，取 $(1-z^2)/z=r/2$ 的解 $z\in(0,1)$。函数 $\operatorname{sgn}[\sin\theta(z+\cos\theta)]$ 的前两阶正弦矩为 $2z/\pi,\,2(1-z^2)/\pi$，余弦矩为零。用 $-(\log 2)\pi r/(2z)$ 缩放即可抵消所需首项。以 $\sin\theta(z+\cos\theta)$ 作对偶检验给出相同的范数下界。把符号函数平滑后补回所需的矩，再微调前两阶正弦、余弦系数。有限高度下缩放后的矩映射导数趋于对角阵，沿这两类系数的对角元分别为 $-k/2$ 和 $k/2$，因此微调可使有限高度的复矩严格为零。所得最小碰撞半径乘以 $n$ 趋于 $\pi(1+\sqrt{33})/16<4/3$，所以给定预算内充分大的 $T$ 均可碰撞。

读取至第八阶时，将两路带标签的虚部均值作差，再取

$$
B=-2\sum_{k=1}^{8}(1-k/9)\frac{\sin(k\pi/4)}{k a_k}\,D_k .
$$

这组六个非零系数对应第 $1,2,3,5,6,7$ 阶。高度误差的一阶贡献是 $\mathbb E[U g(\theta)]$，其中 $g$ 是均值为一的非负费耶尔核的两次平移之半差，平移量为 $\pm\pi/4$。在均匀相位律下，$|g|$ 的均值至多为一，故这一项的绝对值至多为 $(4/3)\log 2+o(1)$。`NUM` 有理复算给出未扰动的 $nB$ 极限为 $(1133/840)\log 2$，并将每路各项误差对 $B$ 的合计增益界在 $28$ 以内。因此 $nB\ge(13/840)\log 2+o(1)$，即使每路每项再有至多 $1/(10000n)$ 的绝对读数误差，间隔仍为正。以上是充分大高度的总体均值结论。单次读数的判决概率另需抽样与噪声律。[矩抵消、费耶尔对照与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357919336)
