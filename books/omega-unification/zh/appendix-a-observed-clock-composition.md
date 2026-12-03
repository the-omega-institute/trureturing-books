# 由正交路径复合读数标定时间

## 能否从带噪的复合读数标定可加时间？ {#ou-observed-clock-composition-inverse}

`MODEL / ARGUED`。把原始报告和有限时间范围均归一化到 $[0,1]$。未知递增标定 $H$ 满足 $H(0)=0,H(1)=1$，双 Lipschitz 斜率界为 $0<m<1<M$。正交合成的原始报告为
$$
\Phi_H(y,z)=H^{-1}\!\bigl(\min\{H(y)+H(z),1\}\bigr).
$$
时间达到上界时报告饱和。若所有 $(y,z)$ 的原始报告误差至多为 $\epsilon$，则标定的最坏一致误差为 $\Theta(\epsilon)$。

对两个相容标定令 $G=H_2\circ H_1^{-1}$，取 $d=1-3M\epsilon$。在 $H_1$ 的时间坐标中，若 $x+y\le d$，第一个理想报告距离饱和端点至少为 $3\epsilon$，故两个候选均未饱和。将第二标定施于原始报告得到 $|G(x+y)-G(x)-G(y)|\le2M\epsilon$。母页的[有限区间可加稳定性界](appendix-a-two-shape-tangent-clocks.md#ou-clock-free-finite-calibration)给出 $|G(x)-xG(d)/d|\le4M\epsilon$。再由 $G(1)=1$ 与 Lipschitz 上界，把误差延伸到整个区间。下界取 $H_1(y)=y$ 与 $H_2(y)=y+a y(1-y)$。两者的标定差为 $a/4$，而截断与逆函数的 Lipschitz 界使复合报告差至多为 $O(a)$。令 $a$ 为 $\epsilon$ 的小常数倍，两者可给出相同中点报告。

若只读等长两段，得到 $D_2(y)=\Phi_H(y,y)$。再假设 $[H']_\alpha\le\Lambda$，其中 $\Lambda>0$、$0<\alpha\le1$。相容候选在 $2x\le d$ 内满足 $|G(2x)-2G(x)|\le2M\epsilon$。令 $A=G'(0)$，倒推 $k$ 次并用 $G(x)=Ax+O(x^{1+\alpha})$，得到一致误差
$$
|G(x)-Ax|\le C(2^k\epsilon+2^{-k\alpha})\qquad(0\le x\le d).
$$
令 $2^k$ 与 $\epsilon^{-1/(1+\alpha)}$ 同阶，再利用端点归一化，可得最坏误差 $O(\epsilon^{\alpha/(1+\alpha)})$。

为见其锐利，取 $H_2(y)=y+a y\chi(y/\tau)\sin(2\pi\log_2 y)$，在零点连续延拓。光滑截断 $\chi$ 在 $[0,1]$ 为零、在 $[2,\infty)$ 为一，$a$ 取 $\tau^\alpha$ 的小常数倍。扰动导数幅度为 $O(a)$，其 $\alpha$-Hölder 常数为 $O(a\tau^{-\alpha})$，故标定满足先验。当 $y\ge2\tau$ 且未饱和时，倍增不改变正弦因子。其余倍增差至多为 $O(a\tau)$，且 $H_2(1/2)=1/2$ 保证两倍增读数同时饱和。相对于 $H_1(y)=y$，标定差在某个固定点至少为 $ca$。令 $a\tau$ 与 $\epsilon$ 同阶就得到匹配下界。若只保留双 Lipschitz 先验，去掉截断并取固定小幅度，就得到同一个精确倍增报告的两个不同标定。

## 再读取等长三段会怎样？ {#ou-observed-clock-two-three-multiplicity}

`ARGUED`。现在只用 $D_q(y)=H^{-1}(\min\{qH(y),1\})$ 的 $q=2,3$ 两条观测函数，沿用双 Lipschitz 界 $0<m<1<M$。令 $\omega=\log_2 3-1$，$q_j$ 是其连分数收敛分母。精确报告唯一确定标定。对足够小的正噪声，取 $q_j\le\epsilon^{-1/2}<q_{j+1}$，最坏一致误差的量级为
$$
\min\{q_j^{-1},\,\epsilon q_{j+1}\}.
$$

沿用 $G,d$。因 $t\le d$ 保证两个报告都未饱和，$|G(t)-qG(t/q)|\le2M\epsilon$。令 $f(u)=G(d2^{-u})/(d2^{-u})$，在固定的有界 $u$ 区间中，平移 $1$ 或 $\log_2 3$ 使 $f$ 改变量至多为 $O(\epsilon)$。在 $[0,1]$ 减去 $u(f(1)-f(0))$ 后，周期延拓为 Lipschitz 函数 $F$。一次三倍平移与最多两次倍增平移给出 $|F(u+\omega)-F(u)|=O(\epsilon)$。对任一收敛分母 $q_i$，头 $q_i$ 个转点和均匀网格对应，偏移至多为 $1/q_{i+1}$。于是 $F$ 的振幅至多为 $C(q_i\epsilon+q_i^{-1})$。由 $G(1)=1$，$F(0)=1+O(\epsilon)$。用倍增关系向小尺度伸延，几何级数只增加 $O(\epsilon)$。对正噪声，在所夹的两个分母 $q_j,q_{j+1}$ 中取较优界。精确情形让分母趋于无穷，因为 $2$ 与 $3$ 的正整数幂无法相等。

下界取 $H_2(y)=y[1+a\sin(2\pi q_j\log_2 y)]$，其中 $a$ 为上述量级的小常数倍。扰动的导数有界且 $aq_j$ 足够小，所以保持原双 Lipschitz 界。倍增报告与恒等标定完全相同。未饱和的三倍比较中，标定差的缺陷至多为 $C a\|q_j\omega\|_{\mathbb R/\mathbb Z}$。在饱和处用单调性，把可能的差控制在 $y=1/3$ 的同阶缺陷。经逆函数转换，三倍原始报告差至多为 $C a/q_{j+1}$，故可用同一含噪报告。取 $y=2^{-1/(4q_j)}$，标定差仍与 $a$ 同阶。
