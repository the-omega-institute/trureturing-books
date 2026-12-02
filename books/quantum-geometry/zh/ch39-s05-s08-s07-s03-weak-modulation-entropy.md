# O.2.7.3 弱调制开链的中点熵 {#sec-ch39-s05-s08-s07-s03-weak-modulation-entropy}

::: {.remark #rem-ch39-p2e-weak-modulation-midpoint-edge title="趋近均匀链时的中点熵一致锐下界"}
**手工推导。** 取 $2n$ 个格点的实际半填充开放链，在位项为零，最近邻跃迁幅值位于 $[\rho^2,1]$。对角规范变换可使所有跃迁为正。记前 $n$ 个格点的 Rényi 熵为 $E_\alpha(n)$，以自然对数计，$\alpha=1$ 对应 von Neumann 熵。让 $n\to\infty$、$\rho\uparrow1$，两者的相对速度任意。置 $L=\min(n,(1-\rho)^{-1})$。对全部跃迁词一致有

$$
 \liminf\frac{E_\alpha(n)}{\log L}\ \ge\ \frac{1+1/\alpha}{12}\qquad (0<\alpha\le\infty),
$$

其中 $1/\infty=0$。若 $n(1-\rho)=o(\log n)$，则对每个固定阶数，上式的比值趋于右端的系数，对所有键词一致。例如 $1-\rho=(\log\log n)/n$ 时，本节的每个 Tribonacci 起点都达到该系数。对实际 Tribonacci 链，令 $\eta=-\log\rho$，只要 $\eta\log^2 n\to0$，就有 $E_\alpha(n)/\log n\to(1+1/\alpha)/12$。先取长链极限时，其最低中点熵至少以 $\eta^{-1/2}$ 的量级发散。扣除有界的奇偶项保留这些渐近结论。

**物理切口中的均匀链子块。** 记均匀链为 $H_0$，给定链为 $H$，取 $N=2n+1$、$\epsilon=2(1-\rho^2)$。由行和界 $\|H-H_0\|\le\epsilon$。写 $S=\operatorname{sgn}H$、$S_0=\operatorname{sgn}H_0$。小 $\epsilon>0$ 时每个坐标向量都满足

$$
 \|(S-S_0)e_i\|\le C(N^{-1/2}+\sqrt\epsilon).
$$

均匀链的本征值为 $2\cos(\pi k/N)$，每个坐标上的权重至多为 $2/N$，相应能量绝对值至少为 $4|k-N/2|/N$。故 $R_0(t)=(H_0-it)^{-1}$ 满足

$$
 t^2\|R_0(t)e_i\|^2\le \frac4N\sum_{a=0}^{n-1}
 \frac{t^2}{t^2+[4(a+1/2)/N]^2}\le C(N^{-1}+t).
$$

末项由递减函数的积分比较给出。在 $S=(2/\pi)\int_0^\infty\operatorname{Re}(H-it)^{-1}\,dt$ 中，$\epsilon$ 以下的谱乘子绝对值至多为 $\epsilon/\sqrt{\lambda^2+\epsilon^2}$，因为 $(2/\pi)\arcsin x\le x$。由 $t=\epsilon$ 处的预解式恒等式，扰动链的预解式列范数至多为均匀链的两倍。在 $\epsilon$ 以上，预解式的列差至多为 $(\epsilon/t)\|R_0(t)e_i\|$，共轭预解式同样成立。在 $[\epsilon,1]$ 对上式积分，在 $[1,\infty)$ 用 $\|R_0(t)\|\le1/t$，便得列估计。

在切口两侧各保留 $r=2\lfloor\min(n,\epsilon^{-1})/4\rfloor$ 个格点。因 $r/N+r\epsilon=O(1)$，该矩形内的符号矩阵之差的 Hilbert–Schmidt 范数为 $O(1)$。令 $p,q=0,\ldots,r-1$ 分别为行、列距本侧端点格点的距离，于是 $i=n-p$、$j=n+1+q$。对均匀链的正弦本征向量求和得

$$
 (S_0)_{ij}=\frac1N\left[
 \frac{\sin(\pi(i-j)/2)}{\sin(\pi(i-j)/(2N))}
 -
 \frac{\sin(\pi(i+j)/2)}{\sin(\pi(i+j)/(2N))}\right].
$$

即使取完整 $n$ 行 $n$ 列，它与 $2\sin(\pi(i-j)/2)/(\pi(i-j))$ 的逐项差也为 $O(1/N)$。这是因为 $\csc z-1/z$ 在 $|z|\le\pi/2$ 内有界，且 $|\sin(\pi(i+j)/(2N))|\ge1/2$。用后一核替换实际矩形的 Hilbert–Schmidt 代价因此为 $O(1)$。对角符号变换后，其两个非零奇偶块为

$$
 \left[\frac1{\pi(a+b+\nu)}\right]_{0\le a,b<m},\qquad
 \nu=\tfrac12,\ \tfrac32,\qquad m=r/2 .
$$

**跨切口奇异值的矩。** 在 $[1,m+1]$ 的单位区间上将任一块嵌入成分段常值核。它在格 $(a,b)$ 内与积分核 $1/[\pi(x+y)]$ 的差至多为 $C/(1+a+b)^2$，故两者的 Hilbert–Schmidt 距离有界。置 $x=e^s$ 并对 $L^2$ 范数作酉归一化，此积分算子变为卷积核 $k(t)=1/[2\pi\cosh(t/2)]$ 在 $[0,\ell]$ 上的限制，其中 $\ell=\log(m+1)$。由 $\int k=1$，算子范数至多为一，Hilbert–Schmidt 范数为 $O(\sqrt\ell)$。分段常值核也满足后一个界。实际跨切口矩形的算子范数至多为一。对于上述算子范数一致有界、Hilbert–Schmidt 距离为 $O(1)$ 的两个算子，正整数 $a$ 阶迹 $\operatorname{Tr}(X^*X)^a$ 之差为 $O_a(\sqrt\ell)$。事实上 $\|X^*X-Y^*Y\|_1\le(\|X\|_2+\|Y\|_2)\|X-Y\|_2$，高次幂的差逐项展开即可。

限制卷积算子的 $2a$ 次幂迹除以 $\ell$ 后趋于 $k^{*2a}(0)$。在循环积分中固定 $2a-1$ 个相对位置，再对共同平移量积分，允许的平移区间长度除以 $\ell$ 至多为一且趋于一。因 $k$ 有界且可积，核乘积可积。由 $\int_0^\infty x^{-1/2-it}/(1+x)\,dx=\pi/\cosh(\pi t)$，其傅里叶变换为 $\widehat k(t)=\operatorname{sech}(\pi t)$。于是对于满足 $P(0)=0$ 的任意多项式，两个奇偶块给出

$$
 \lim \frac{\operatorname{Tr}P(Z_r^*Z_r)}{\log L}
 =\frac1\pi\int_{\mathbb R}P(\operatorname{sech}^2(\pi t))\,dt ,
$$

其中 $Z_r$ 为实际跨切口矩形，且 $\ell=\log L+O(1)$。

每个跨切口奇异值 $z$ 的熵贡献为 $\varphi_\alpha(z)=h_\alpha((1-\sqrt{1-z^2})/2)$，其中 $h_\alpha(p)=\log(p^\alpha+(1-p)^\alpha)/(1-\alpha)$，在一阶与无穷阶取连续极限。对角化约化 Slater 关联矩阵即得此式，因为完整跨切口符号块 $Z$ 满足 $C(I-C)=ZZ^*/4$。压缩 $Z$ 使每个奇异值不增，且 $\varphi_\alpha$ 单调递增。将 $\varphi_\alpha(\sqrt x)/x$ 截在高度 $B$ 并连续延拓至零，用多项式从下方一致逼近，再乘以 $x$。应用矩极限，先令逼近误差趋零，再令 $B\to\infty$，所得下界系数为

$$
 \frac1\pi\int_{\mathbb R}\varphi_\alpha(\operatorname{sech}(\pi t))\,dt
 =\frac1{\pi^2}\int_0^\infty h_\alpha\bigl((1+e^v)^{-1}\bigr)\,dv
 =\frac{1+1/\alpha}{12}.
$$

对 $\alpha\ne1,\infty$，末项被积函数为 $[\log(1+e^{-\alpha v})-\alpha\log(1+e^{-v})]/(1-\alpha)$，而交错级数给出 $\int_0^\infty\log(1+e^{-v})\,dv=\pi^2/12$。当 $\alpha=1$ 时，被积函数为 $\log(1+e^{-v})+v/(1+e^v)$，两项各自的积分都是 $\pi^2/12$。当 $\alpha=\infty$ 时只剩第一项。

**何时整个切口具有均匀链的系数。** 设 $n(1-\rho)=o(\log n)$。由逐列估计，完整跨切口块 $Z$ 与均匀链对应块的 Hilbert–Schmidt 距离为 $O(\sqrt{1+n\epsilon})=o(\sqrt{\log n})$。若 $n$ 为奇数，去掉一行一列的代价在此范数下为 $O(1)$，因为原块是压缩算子，范数至多为一。均匀链完整切口的两块奇偶核仍有 $\ell=\log n+O(1)$，Hilbert–Schmidt 范数为 $O(\sqrt{\log n})$。代入上文的迹范数不等式，实际链的完整切口便有同一多项式矩极限，分母取 $\log n$。

低阶 Rényi 熵对小奇异值尤其敏感。对每个 $p>0$，完整切口都满足

$$
 \sum_i s_i(Z)^p\le C_p\bigl(1+\log n+n\log(1/\rho)\bigr).
$$

将站点按奇偶排列。$H$ 的非对角块为双对角矩阵，其逆阵元素是至多 $n-1$ 个副对角跃迁之积除以至多 $n$ 个主对角跃迁之积，故绝对值至多为 $\rho^{-2n}$。取 $g=\rho^{2n}/n$，所有能量的绝对值均在 $[g,2]$ 内。

在符号矩阵的积分中，将标量被积函数 $\lambda/(\lambda^2+t^2)$ 分段逼近。第一段取 $[0,g]$，从 $g$ 起逐次取二倍区间 $[a,2a]$，直至端点 $T\in[4,8)$，最后一段取 $[T,\infty)$。在每个有限区间内，以 $t^2$ 取值区间的中点为 $b$，绕分母 $\lambda^2+b$ 作几何级数展开并保留 $k$ 项。误差除以原函数绝对值至多为 $(3/5)^k$，因为 $|t^2-b|/(\lambda^2+b)\le3/5$，首段也由 $|\lambda|\ge g$ 满足此界。末段按 $\lambda^2/t^2\le1/4$ 展开。标量被积函数始终同号，分段积分后由谱定理得到符号矩阵的算子误差至多为 $(3/5)^k$。

积分后，每个有限区间贡献一个 $H$ 的有理函数，两个极点 $\pm i\sqrt b$ 的阶数均至多为 $k$。对任一极点 $z$，预解式 $R=(H-z)^{-1}$ 的跨切口块秩至多为一，这可沿唯一的连接键作 Schur 求逆得到。记左半链投影为 $Q$。逐次乘开可见，所有 $QR^j(1-Q)$（$1\le j\le k$）的像都包含在 $(QRQ)^h\operatorname{ran}(QR(1-Q))$（$0\le h<k$）张成的空间内。故部分分式展开给出每段至多 $2k$ 的跨切口秩。末段给出关于三对角矩阵 $H$ 的至多 $2k-1$ 次多项式，由带宽可知跨切口秩至多为 $2k$。区间数为 $D=O(1+\log(1/g))$，于是第 $2kD$ 项以后的奇异值至多为 $(3/5)^k$。每 $2D$ 项分一组求和即得上界。

给定的增长条件使该和为 $O_p(\log n)$。取 $0<p<\min(2,2\alpha)$，则零点附近 $\varphi_\alpha(z)=o(z^p)$，一阶熵的对数因子也满足此式。对任意 $\eta>0$，上文截断比值的逼近给出多项式 $P(0)=0$，使 $[0,1]$ 上 $|\varphi_\alpha(z)-P(z^2)|\le\eta z^p$。事实上，增大截断高度可使截断只影响小 $z$，而对截断比值的一致逼近误差还要乘以 $z^2$。迹误差因此为 $O_p(\eta\log n)$，积分一边的 $\operatorname{sech}^p(\pi t)$ 也可积。令 $\eta$ 趋零，所述系数便对这个范围的所有键词成立，包括 Tribonacci 链的每个起点。此时 $\log L/\log n\to1$。[跨切口奇异值与中点熵](ch39-s05-s08-s07-s02-midpoint-clt.md)

**Tribonacci 链在多长的范围内保持均匀链的系数。** 写 $\eta=-\log\rho$。在任意 $m$ 个键的区间内，令首个站点的 $d_1=1$，按跃迁 $t_i$ 递推 $d_{i+1}=t_i/d_i$。每个 $\log d_i$ 都是该区间某个前缀的交错电荷乘以 $\eta$，至多差一个符号。由已经冻结的区间界，在每个起点都有 $|\log d_i|\le C\eta\log^2(m+2)$。[@thm-ch39-p2e-tribonacci-uniform-log-squared]

对完整链取 $D=\operatorname{diag}(d_i)$，即有 $H=D H_0 D$。设 $\delta=C\eta\log^2(2n+2)\to0$，则 $\|D^{\pm1}-I\|=O(\delta)$，而 $H^{-1}=D^{-1}H_0^{-1}D^{-1}$ 给出至少 $c/n$ 的零能隙。对上文的有理逼近取 $g=c/n$，便有 $\sum_i s_i(Z)^p=O_p(\log n)$，对每个 $p>0$ 成立。此时两个完整跨切口块的迹范数距离为 $O(1+\delta\log n)$。事实上，

$$
 (H-it)^{-1}=D^{-1}(H_0-itD^{-2})^{-1}D^{-1}.
$$

在 $1/n\le t\le1$ 上，由虚部得中间逆阵的范数至多为 $\|D\|^2/t$。预解式恒等式连同外侧两个因子，将它所给的实际预解式与均匀链预解式之差控制在 $O(\delta/t)$。两个实部跨块的秩各至多为二。低于 $1/n$ 时，能隙给出 $O(n)$ 的预解式范数界；高于一时，两个实部的范数均至多为 $2/t^2$。积分即得迹范数估计。两个压缩算子的矩之差逐项相消，误差为 $o(\log n)$。再用上文的熵逼近，便知只要 $\eta\log^2 n\to0$，就有 $E_\alpha(n)/\log n\to(1+1/\alpha)/12$，对起点一致。

即使链任意长，只在中点附近使用同一区间界，也能得到绝对常数 $c,C'>0$，使小 $\eta$ 时

$$
 E_\alpha(n)\ \ge\ c\min\{\log n,\eta^{-1/2}\}-C' \qquad(0<\alpha\le\infty).
$$

取奇数间距 $l\ge3$，使 $l\le n/3$ 且 $C\eta\log^2(3l+2)\le1$。对每一对相距 $l$ 且 $x\le n<y$ 的站点，取区间 $[x-l,y+l]$。区间内 $e^{-1}\le d_i\le e$。作上述对角变换后，内部跃迁为一，在 $1/l\le t\le2/l$ 上，对角虚部的大小 $\tau_i=t/d_i^2$ 介于 $e^{-2}/l$ 与 $2e^2/l$ 之间。在区间外将 $D$ 延拓为恒等矩阵。由虚频预解式的正行列式递推，消去任一侧的外部站点会给边界的 $\tau_i$ 加上非负项。

从任一端朝 $x$ 或 $y$ 消去 $l$ 个缓冲站点后，任意非负边界项都落在与 $l$ 无关的有界区间内。对单位键递推为 $v\mapsto1/(\tau_i+v)$，由矩阵 $\left(\begin{smallmatrix}0&1\\1&\tau_i\end{smallmatrix}\right)$ 表示。$l$ 个矩阵的乘积范数至多为 $(1+2e^2/l)^l$。两两相乘后，每个矩阵的对角元至少为一，非对角元至少为 $e^{-2}/l$。因此 $\lfloor l/2\rfloor$ 对的乘积逐项均有正的绝对下界。余下的单个因子将行或列互换，再加上另一行或列的非负倍数，保留此下界。于是对任何非负输入，输出两坐标的比值都有界。

此时区间 $[x,y]$ 两端的附加项有界。它在虚频处的正行列式有一个与 $l$ 无关的上界，因为内部递推矩阵 $\left(\begin{smallmatrix}\tau_i&1\\1&0\end{smallmatrix}\right)$ 的乘积范数至多为 $(1+2e^2/l)^{l+1}$，两个端点因子也有界。两端之间的余子式绝对值为一，这是因为内部各键为一。乘回 $d_x^{-1}d_y^{-1}$，即得所取频段上 $|\operatorname{Re}(H-it)^{-1}_{xy}|\ge c_0>0$。奇数间距使该元为实数，且由物理开链的余子式公式，它在所有正频率处同号。[@rem-ch39-p2e-tribonacci-centered-palindrome-entropy]积分给出 $|S_{xy}|\ge c_1/l$。间距为 $l$ 且跨过中点的站点对恰有 $l$ 个。对所有允许的奇数间距累加平方，便有 $\|Z\|_2^2\ge c_2\min(\log n,\eta^{-1/2})-C_2$。最后每个阶数都满足 $\varphi_\alpha(z)\ge\varphi_\infty(z)\ge z^2/4$。因此先取长链极限时，Tribonacci 链的宏观熵下沿除以 $\log(1/(1-\rho))$ 趋于无穷。它在更大尺度上的确切增长率仍开放。
:::
