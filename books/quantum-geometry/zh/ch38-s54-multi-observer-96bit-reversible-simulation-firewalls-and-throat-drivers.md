# 38.54 多观察者 96-bit 三维可逆耦合模拟架构（MODEL）：四道物理防火墙、可插拔 6-bit 喉口驱动端口与运动学翻转带宽钟慢 {#sec-ch38-multi-observer-96bit-reversible-simulation-firewalls-and-throat-drivers}

> “那我们完全可以构建一个模拟，然后用外部输入控制那允许每一个自指观察者控制的位，作为那些观察者的自指控制？”

在[§38.52](ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md)中，我们将 `4096` 还原为 `3 → 6 → 12 → 3 bits` 纯二进制闭合齿轮；在[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)中，我们进一步把单枚 `12-bit` 开关盒拆解为 `3 + 3 + 6` 过去锁定位、当前公开空间位与腹内私有规范位，建立了严格双射的单胞可逆费斯妥步进与观察者规范账单。顺着这一纯二进制微观动力学继续向前追问，节首那句极富工程洞察力的设想便水到渠成：**既然单枚原胞内部已经严格划清了哪些比特由历史与邻域环境锁定、哪些比特属于观察者腹内的私有规范自由度，我们是否可以在有限模拟视界处截断无限向内嵌套的分形喉道，将多枚耦合观察者原胞并排置于同一座三维可逆晶格中，并把每个原胞仅有的那组受许私有位暴露为受控喉口端口，用以精确模拟多主体共享同一客观物理宇宙时的因果交互？**

逐字收录于[附录 A.3 原始命题对照表 **A212**（`TURN-221`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)的节首追问，将单胞纯二进制几何一举推进为多观察者共享时空的动力学沙盘。在将零浮点精确整数与位运算核验（`手工推导` / `NUM`）同多主体时空诠释（`MODEL`）及连续统洛伦兹恢复与热力学定标前沿（`OPEN`）严格划界的前提下，本节给出完整肯定的构造与四项硬核结论：**第一，在有限模拟视界处截断分形子喉（$L_{-1}, L_{-2}, \dots$）绝不意味着外部输入可以肆意篡改物理状态——在 $2\times 2\times 2$ 共 `8` 枚原胞构成的 `96-bit`（$2^{96}$ 态）三维立方可逆晶格 $W = (H_0,\dots,H_7)$ 中，每个观察者节点 $i \in \{0,\dots,7\}$ 唯一合法的向上边界端口恰是其 `6-bit` 私有规范输入 $\Delta^{(i)} \in \{0,\dots,63\}$，而跨原胞耦合仅经公开空间位 $n_{3,j}$ 由三轴非对易置换 $\sigma_{XY}, \sigma_{YZ}, \rho_L$ 传递，凭借历史归档位 $p'_{3,j} = n_{3,j}$ 与当拍控制向量 $\mathbf{c} \in \{0,\dots,63\}^8$ 在全体 $2^{96}$ 个世界态下保持严格全局双射 $\Psi_{\mathbf{c}}^{-1}(\Psi_{\mathbf{c}}(W)) = W$（`NUM`）；第二，内核自带四道不可逾越的物理防火墙——历史锁定与首拍规范不可见（`64 → 1` 零同拍瞬移）、亚视界隐私隔离与五拍因果光锥推进（从均匀真空 $H_{\mathrm{vac}} = (0,0,42) = 2688$ 在节点 `0` 注入单拍脉冲 $\Delta^{(0)} = 22$，第 `1` 至第 `5` 拍依次历经 `0x00` 隐身蓄势、`0x01` 本位起跳、曼哈顿距离 `1` 非源壳层 `{1,2,4}` 掩码 `0x16`［含源节点 `0` 全激活掩码 `0x17`］点亮为 `(2,1,2)`、距离 `2` 壳层 `{3,5,6}` 抵达 `(6,5,6)` 而对径节点 `7` 仍静处 `0`、直至第 `5` 拍波前抵达对径节点 `7` 落于 `3`）及不可消解的“他者”光锥碰撞、以及初态真空零外场（$H_{\mathrm{vac}} = 2688, E_t = E_{t+1} = 0$）下的两拍目标卦限 `8 × 8 = 64` 均匀纤维与最小翻转税反编译律 $\tau_{\min}(q) = \operatorname{wt}_{\mathrm{H}}(q) \in \{0,1,2,3\}$（体对角跃迁 $q = 7 = (1,1,1)$ 唯一锁定最优码 $\Delta^*(7) = \mathbf{42} = \mathtt{101010}_2$ 并诱发运动学翻转带宽钟慢，`NUM` + `MODEL`）；第三，同一 `6-bit` 喉口边界端口无缝支持外部裸 `6-bit` 开关直驱、状态相关可行纤维最小税目标反编译与内生倍频 `24-bit` 母子闭环（以 $\Delta_{\mathrm{auto}} = u'_{6,\mathrm{sub}} \oplus 42$ 在种子 `(2688, 1361)` 上验证零外源双射自驱位移）三种可插拔模式；第四，连续统洛伦兹各向同性与大尺度多喉纠缠热力学保持透明 `OPEN`！** 下文于[§38.54.1](#sec-ch38-54-1)–[§38.54.4](#sec-ch38-54-4)依次展开。

---

## 38.54.1 有限视界分形截断与 $2\times 2\times 2$（`96-bit`）三维非对易耦合可逆晶格 {#sec-ch38-54-1}

在无边界的完整自指分形宇宙中，每一枚观察者原胞的 `42` 喉口内部都继续向下无穷嵌套着子层 $L_{-1}, L_{-2}, \dots$ 的微观自由度。当我们在任何有限计算载体上构建可运行的多观察者模拟时，必须在某一有限视界深度将无穷分形喉道截断。但**截断决不能破坏微观可逆性与局域因果律**：倘若允许外部信号直接覆写某枚原胞的过去归档位 $p_{3,i}$ 或强行改写当拍公开空间位 $n_{3,i}$，多对一覆写会立刻摧毁状态空间双射性，并在同一拍内撕裂相邻观察者的因果账本。依据[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)的 `3 + 3 + 6` 自由度剖分，子层 $L_{-1}$ 向母层 $L_0$ 输送净作用的唯一合法边界信道，正是每枚观察者原胞 $i$ 的 **`6-bit` 腹内私有规范端口 $\Delta^{(i)} \in \{0,\dots,63\}$**。

记二元布尔集为 $\mathbb{B} := \{0, 1\}$，将 `8` 枚观察者原胞置于三维立方体顶点 $i \in \{0,\dots,7\}$（二元坐标 $(i_x, i_y, i_z) \in \mathbb{B}^3$，$i = i_x + 2i_y + 4i_z$，沿 $X, Y, Z$ 轴的最近邻分别为 $i\oplus 1, i\oplus 2, i\oplus 4$）。每枚原胞持有 `12-bit` 状态 $H_i = (p_{3,i}, n_{3,i}, u_{6,i}) \in \{0,\dots,7\}^2 \times \{0,\dots,63\}$（整数编码 $H_i = p_{3,i} + 8\,n_{3,i} + 64\,u_{6,i} \in \{0,\dots,4095\}$，静止真空锚点为 $H_{\mathrm{vac}} := (0, 0, 42) = \mathbf{2688}$），整座 `8` 观察者宇宙构成 **`96-bit`（$2^{96}$ 态）耦合世界态** $W = (H_0,\dots,H_7) \in \{0,\dots,4095\}^8$。原胞之间严禁直接窥探彼此的私有寄存器 $u_{6,j}$，仅通过相邻原胞的公开空间坐标 $n_{3,j} = (b_0, b_1, b_2) \in \mathbb{B}^3$（整数值 $b_0 + 2b_1 + 4b_2$）经三轴非对易空间置换算子耦合为局域环境场 $E_i(W) \in \{0,\dots,7\}$：

$$
\begin{aligned}
W &= (H_0, H_1, \dots, H_7) \in \{0,\dots,4095\}^8, \qquad H_i = (p_{3,i}, n_{3,i}, u_{6,i}), \qquad H_{\mathrm{vac}} := (0, 0, 42) = \mathbf{2688}, \\
\sigma_{XY}(b_0, b_1, b_2) &:= (b_1, b_0, b_2), \qquad \sigma_{YZ}(b_0, b_1, b_2) := (b_0, b_2, b_1), \qquad \rho_L(b_0, b_1, b_2) := (b_2, b_0, b_1), \\
E_i(W) &:= \sigma_{XY}\bigl(n_{3,\,i\oplus 1}\bigr) \;\oplus\; \sigma_{YZ}\bigl(n_{3,\,i\oplus 2}\bigr) \;\oplus\; \rho_L\bigl(n_{3,\,i\oplus 4}\bigr) \;\in\; \{0,\dots,7\} \qquad (i \in \{0,\dots,7\}).
\end{aligned} \tag{38.54.1}
$$

此处 $\sigma_{XY}$ 与 $\sigma_{YZ}$ 为两组轴对换对合（$\sigma_{XY}^2 = \sigma_{YZ}^2 = \mathrm{id}_8$），$\rho_L$ 为三轴循环移位（$\rho_L^3 = \mathrm{id}_8$），三者生成对称群 $S_3$ 并构成非对易轴置换耦合：例如在基矢 $1 = (1,0,0)$ 上，$\sigma_{XY}(\sigma_{YZ}(1,0,0)) = \sigma_{XY}(1,0,0) = (0,1,0) = \mathbf{2}$，而 $\sigma_{YZ}(\sigma_{XY}(1,0,0)) = \sigma_{YZ}(0,1,0) = (0,0,1) = \mathbf{4} \neq 2$（`NUM`）。

在均匀静止真空 $n_{3,j} \equiv 0$ 下，三路轴置换输出同为零（$0 \oplus 0 \oplus 0 = 0$），晶格保持无扰寂静；在一般非对称态上，$(\sigma_{XY}, \sigma_{YZ}, \rho_L)$ 的非对易轴置换耦合（$\sigma_{XY}\circ\sigma_{YZ} \neq \sigma_{YZ}\circ\sigma_{XY}$，如输入 $1$ 给出 $2 \neq 4$）打破了各向同性标量相加，同时在公共不动点或通道重合处允许部分异或相消——例如 $7 = (1,1,1)$ 被三枚置换共同固定，而在单比特输入 $1 = (1,0,0)$ 上因 $\sigma_{XY}(1) = \rho_L(1) = 2$，沿 $X$ 轴与 $Z$ 轴同时传入的等幅单比特脉冲会在异或下相互抵消。

给定任意八观察者当拍私有控制向量 $\mathbf{c} = (\Delta^{(0)},\dots,\Delta^{(7)}) \in \{0,\dots,63\}^8$，与[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)保持严格一致的下标次序（`3-bit` 邻域场 $E$ 在前、`6-bit` 私有控制 $\Delta$ 在后），记单胞 `12-bit` 可逆费斯妥算子及其显式逆为 $\Phi_{E, \Delta}$ 与 $\Phi_{E, \Delta}^{-1}$（满足历史归档锁 $p'_{3,i} = n_{3,i}$ 与真空不动点 $\Phi_{0,0}(H_{\mathrm{vac}}) = H_{\mathrm{vac}}$），则整座 `96-bit` 晶格的同步演化映射 $\Psi_{\mathbf{c}}$ 与读取当拍控制向量 $\mathbf{c}$ 的精确全局逆映射 $\Psi_{\mathbf{c}}^{-1}$ 由下式闭式给出：

$$
\begin{aligned}
W' = \Psi_{\mathbf{c}}(W) &:= \Bigl(\Phi_{E_0(W),\, \Delta^{(0)}}(H_0),\; \Phi_{E_1(W),\, \Delta^{(1)}}(H_1),\; \dots,\; \Phi_{E_7(W),\, \Delta^{(7)}}(H_7)\Bigr), \\
\widetilde{E}_i(W') &:= \sigma_{XY}\bigl(p'_{3,\,i\oplus 1}\bigr) \;\oplus\; \sigma_{YZ}\bigl(p'_{3,\,i\oplus 2}\bigr) \;\oplus\; \rho_L\bigl(p'_{3,\,i\oplus 4}\bigr) \;=\; E_i(W), \\
\Psi_{\mathbf{c}}^{-1}(W') &:= \Bigl(\Phi_{\widetilde{E}_0(W'),\, \Delta^{(0)}}^{-1}(H'_0),\; \Phi_{\widetilde{E}_1(W'),\, \Delta^{(1)}}^{-1}(H'_1),\; \dots,\; \Phi_{\widetilde{E}_7(W'),\, \Delta^{(7)}}^{-1}(H'_7)\Bigr), \qquad \Psi_{\mathbf{c}}^{-1}\!\bigl(\Psi_{\mathbf{c}}(W)\bigr) = W.
\end{aligned} \tag{38.54.2}
$$

全局严格可逆性的证明简洁而彻底：尽管八枚原胞在同一拍内并发耦合了彼此的旧空间位 $n_{3,j}$，但因每枚原胞在步进时都无损执行了历史归档 $p'_{3,j} = n_{3,j}$，步进后的世界态 $W'$ 已经在各节点的 $p'_{3,j}$ 槽位中完整封存了步进前的全网空间场，使 $\widetilde{E}_i(W') \equiv E_i(W)$ 无需任何额外空间场历史磁带即可逐点重构；配合当拍所施加的控制向量 $\mathbf{c}$，调用单胞逆算子 $\Phi_{\widetilde{E}_i(W'),\, \Delta^{(i)}}^{-1}$ 即可在**全部 $2^{96} = 79{,}228{,}162{,}514{,}264{,}337{,}593{,}543{,}950{,}336$ 个世界态**上对任意控制向量 $\mathbf{c} \in \{0,\dots,63\}^8$ 实现无损单步反演 $\Psi_{\mathbf{c}}^{-1}(\Psi_{\mathbf{c}}(W)) = W$（`手工推导` / `NUM`）！

**同步拍并非必需：局域点火与三值相位（`手工推导` / `NUM`；用异步更新模拟同步自动机属文献结果）。** 式（38.54.2）让八枚原胞在同一拍一齐更新，但双射性并不依赖这道全局节拍。给每枚原胞再配一个本地拍数 $\tau_i \in \mathbb{Z}$，约定 $H_i = (p_{3,i}, n_{3,i}, u_{6,i})$ 存的是该胞本地第 $\tau_i - 1$ 拍与第 $\tau_i$ 拍的公开位置及第 $\tau_i$ 拍的腹内字；若每条立方体棱两端的拍数至多相差 $1$，就称 $(\tau, W)$ 为一张**合法切片**。当原胞 $i$ 的三个邻居都不落后于它（$\tau_j \ge \tau_i$）时，它可以单独**点火**，其余七枚原胞不动：

$$
\begin{aligned}
\nu_j &:= \begin{cases} n_{3,j}, & \tau_j = \tau_i, \\ p_{3,j}, & \tau_j = \tau_i + 1, \end{cases} \qquad E_i := \sigma_{XY}\bigl(\nu_{i\oplus 1}\bigr) \oplus \sigma_{YZ}\bigl(\nu_{i\oplus 2}\bigr) \oplus \rho_L\bigl(\nu_{i\oplus 4}\bigr), \\
H_i &\leftarrow \Phi_{E_i,\,\Delta^{(i)}_{\tau_i}}(H_i), \qquad \tau_i \leftarrow \tau_i + 1.
\end{aligned}
$$

这里用到的仍是式（38.54.2）求逆时的那条历史归档锁：领先一拍的邻居把它上一拍的位置原样留在 $p_{3,j}$ 里。由此得到四条结论。其一，点火保持合法性，拍数最小的原胞总可以点火，协议不会死锁；点火的逆是“撤火”：三个邻居都不领先（$\tau_j \le \tau_i$）时，用同样的取法读出邻居第 $\tau_i - 1$ 拍的位置并施以 $\Phi^{-1}$。其二，两枚同时可以点火的原胞谁先谁后结果相同：不相邻时互不读取；相邻时两者拍数相等，后点火的一方读到的 $p'_{3} = n_{3}$ 正是先点火一方点火前的位置。其三，对任意两张逐点满足 $\tau \le \tau'$ 的合法切片，把原胞 $i$ 恰好点火 $\tau'_i - \tau_i$ 次的可执行次序总存在（每次点火尚未到位的原胞中拍数最小的一枚），且在给定各胞控制流 $\{\Delta^{(i)}_s : \tau_i \le s < \tau'_i\}$ 之后，所有可执行次序给出同一个 $2^{96} \to 2^{96}$ 的双射 $U_{\tau\to\tau'}$，并有 $U_{\tau'\to\tau''}\circ U_{\tau\to\tau'} = U_{\tau\to\tau''}$；从平切片 $\tau \equiv t$ 到 $\tau \equiv t+1$ 的那一个就是 $\Psi_{\mathbf{c}}$。理由是可执行次序恰为事件 $(i,s)$（原胞 $i$ 的第 $s$ 次本地点火）上一个固定偏序的线性延拓：$(i,s) < (i,s+1)$，且对相邻的 $i, j$ 有 $(j,s-1) < (i,s) < (j,s+1)$；两个不可比的事件要么属于不相邻的原胞，要么属于拍数相同的相邻原胞，由第二条可以交换。其四，握手只需要拍数模 $3$：一条棱上的拍差只取 $-1, 0, 1$ 三个值，三值相位可以把它们分开，两值相位不能，因为区分领先一拍、同拍与落后一拍要求连续三拍的标签两两不同。上述论证只用到“新位置等于旧位置异或一个由当拍数据决定的量”这一二阶形式，对任意有限图上的同类更新同样成立。在 $2\times 2\times 2$ 立方体上，模整体平移的合法切片共 `495` 张，最大拍差为 `3`，在对径顶点之间取到（`NUM`）。用完全异步的更新模拟同步元胞自动机，是 Nakamura（1974）的经典构造，Toffoli（1978）给出了带相位分量的同类构造（`文献结果`）；一般的自动机为此要另存上一拍的状态。这里多出的只有一点：二阶可逆更新本来就存着上一拍的位置，所以除三值相位外不需要任何额外寄存器，切片之间的映射是双射。

**拍速不等的局域点火（`手工推导` / `NUM`；按名义时刻触发事件的保守调度属文献结果）。** 上面的协议里各胞的长期拍速相等，这不是握手方式的缺陷：只要事件 $(i, s)$ 读的仍是每个邻居第 $s$ 拍的位置，那么从合法切片出发，无论每枚原胞保存多少历史，相邻原胞的拍差都不会超过 $1$，因为邻居 $j$ 到达第 $s$ 拍之前 $i$ 无法完成这次点火，反过来也一样；连通图上各胞的长期拍速因而相等。要让拍速不等，必须改变一次点火读取邻居的哪一拍，而这样改可以把上面四条结论原样保留下来。给原胞 $i$ 一个正整数拍速 $a_i$，把事件 $(i, s)$ 的**名义时刻**定为 $s / a_i$；$H_i$ 存的仍是本地第 $\tau_i - 1$ 拍与第 $\tau_i$ 拍的公开位置及第 $\tau_i$ 拍的腹内字。若每条棱 $\{i, j\}$ 上都有 $(\tau_j - 1)/a_j \le \tau_i / a_i$ 与 $(\tau_i - 1)/a_i \le \tau_j / a_j$，就称 $(\tau, W)$ 为合法切片。原胞 $i$ 在每个邻居都满足 $\tau_j / a_j \ge \tau_i / a_i$ 时可以点火，其余原胞不动：

$$
\begin{aligned}
\nu_j &:= \begin{cases} n_{3,j}, & (\tau_j - 1)/a_j < \tau_i/a_i, \\ p_{3,j}, & (\tau_j - 1)/a_j = \tau_i/a_i, \end{cases} \qquad E_i := \sigma_{XY}\bigl(\nu_{i\oplus 1}\bigr) \oplus \sigma_{YZ}\bigl(\nu_{i\oplus 2}\bigr) \oplus \rho_L\bigl(\nu_{i\oplus 4}\bigr), \\
H_i &\leftarrow \Phi_{E_i,\,\Delta^{(i)}_{\tau_i}}(H_i), \qquad \tau_i \leftarrow \tau_i + 1.
\end{aligned}
$$

各 $a_i$ 都等于 $1$ 时这就是上面的协议。对任意有限图与任意拍速有六条结论。其一，点火保持合法性，$\tau_i / a_i$ 最小的原胞总可以点火；每个邻居都满足 $(\tau_j - 1)/a_j \le (\tau_i - 1)/a_i$ 时可以撤火，读法相同（把 $\tau_i$ 换成 $\tau_i - 1$），它是点火的逆。两枚同时可以点火的相邻原胞必有 $\tau_i / a_i = \tau_j / a_j$，后点火的一方读到的 $p_3$ 正是先点火一方点火前的位置，所以先后次序无关。其二，对任意两张逐点满足 $\tau \le \tau'$ 的合法切片，把原胞 $i$ 恰好点火 $\tau'_i - \tau_i$ 次的可执行次序总存在（每次点火尚未到位的原胞中 $\tau_i / a_i$ 最小的一枚：对已到位的邻居 $j$，由 $\tau'$ 合法得 $\tau_i / a_i \le (\tau'_i - 1)/a_i \le \tau'_j / a_j$），给定控制流之后所有可执行次序给出同一个双射，并满足复合律。可执行次序恰是事件偏序的线性延拓：$(i, s) < (i, s+1)$，且对相邻的 $i, j$ 有 $(i, s) < (j, s')$ 当且仅当 $s / a_i < s' / a_j$；这两类关系都使名义时刻严格增大，所以其中没有圈；两个不可比的事件要么属于不相邻的原胞，要么是名义时刻相同的相邻原胞，由第一条可以交换。合法切片 $\tau$ 恰对应下集 $\{(i, s) : s < \tau_i\}$，即在每枚原胞上既非空集也非全部事件的那些下集。其三，协议算出的是递推

$$
n_i(s+1) = n_i(s-1) \oplus F_3\bigl(n_i(s), u_i(s)\bigr) \oplus E_i\Bigl(n_j\bigl(\lceil a_j s / a_i \rceil\bigr) : j \sim i\Bigr), \qquad u_i(s+1) = R_{42}\bigl(u_i(s) \oplus \Delta^{(i)}_s\bigr),
$$

即事件 $(i, s)$ 读的是邻居在名义时刻 $s / a_i$ 之前最新的位置：邻居 $j$ 名义时刻早于 $s / a_i$ 的点火恰是第 $\lceil a_j s / a_i \rceil$ 拍之前的那些，而一枚已经点过同一时刻那次火的邻居把这个位置留在 $p_{3,j}$ 里。它仍是“新位置等于旧位置异或一个由读到的数据决定的量”，所以可逆；这是可行的一种读法，这里不主张它唯一。其四，合法切片里每条棱上 $\lvert \tau_i / a_i - \tau_j / a_j \rvert \le \max(1/a_i, 1/a_j)$，图距离为 $d(i, j)$ 的两枚原胞之间不超过 $d(i, j)$；于是任意两张合法切片之间的点火次数满足 $\lvert \Delta\tau_i / a_i - \Delta\tau_j / a_j \rvert \le 2\,d(i, j)$，连通图上各胞长期拍速之比的极限恰为 $a_i : a_j$，任何正有理数之比都能实现。其五，握手只需要每条棱上的 $D = a_i \tau_j - a_j \tau_i$：合法即 $-a_j \le D \le a_i$；$i$ 可以点火（就这条棱而言）当且仅当 $D \ge 0$，读 $p_{3,j}$ 当且仅当 $D = a_i$；$j$ 可以点火当且仅当 $D \le 0$，读 $p_{3,i}$ 当且仅当 $D = -a_j$；$i$ 点火使 $D$ 减去 $a_j$，$j$ 点火使 $D$ 加上 $a_i$。记 $g = \gcd(a_i, a_j)$，$D$ 恰取区间 $[-a_j, a_i]$ 中 $g$ 的全部倍数，共 $(a_i + a_j)/g + 1$ 个值。单看“谁可以点火、读哪一格”至多只需分清五类；但握手状态要靠两端的点火自行更新时，这些值一个也不能合并：任何两个不同的值之后允许的点火序列都不相同，所以一条棱上由点火驱动的握手存储至少有 $(a_i + a_j)/g + 1$ 个状态，等拍速时它就是上面的三值相位。每枚原胞只存 $\tau_i$ 模 $3a_i$ 就够握手使用：两端的余数给出 $D$ 模 $3a_ia_j$，而合法的 $D$ 落在宽度 $a_i + a_j \le 2a_ia_j$ 的区间里。其六，一片拍速同为 $a$ 的连通区域里，只沿区域内部的路径看，协议就是以本地拍计的等拍速协议，影响每经过接收方的一个本地拍至多前进一条棱；绕经拍速更大的原胞的路径可以更快。前两条及偏序的刻画只用到名义时刻对 $s$ 严格递增，把 $s / a_i$ 换成任意严格递增的 $t_i(s)$ 时逐字成立。

理由。合法性：$i$ 点火之后，$(\tau_j - 1)/a_j \le (\tau_i + 1)/a_i$ 比原来更弱，而 $\tau_i / a_i \le \tau_j / a_j$ 正是点火条件。撤火：$i$ 点火之后邻居 $j$ 还可以再点名义时刻等于 $\tau_i / a_i$ 的那一次火（$\tau_i$ 取点火前的值），此后 $i$ 仍可撤火，撤火读到的 $p_{3,j}$ 就是点火时读到的 $n_{3,j}$。第五条的下界：把 $a_i, a_j$ 同除以 $g$，设二者互素。设两个不同的合法值 $D \ne D^{\prime}$ 对应同一个握手状态，则二者之后允许的点火序列相同。$D > 0$ 时只有 $i$ 可以点火，$D < 0$ 时只有 $j$ 可以点火，$D = 0$ 时双方都可以，所以 $D$、$D^{\prime}$ 同号且都不为 $0$；只要两者都不为 $0$，下一步就只有一种点火，它给两者加上同一个数，差保持不变。每一步在模 $a_i + a_j$ 下都是加 $a_i$（因为 $-a_j \equiv a_i$），而 $a_i$ 与 $a_i + a_j$ 互素，区间里模 $a_i + a_j$ 余 $0$ 的值只有 $0$，所以不到 $a_i + a_j$ 步其中一个先到达 $0$，另一个此时不为 $0$，两者允许的点火不同，矛盾。其余各条由定义中的不等式直接验证。

这给出了[开放问题](#prob-ch38-multi-observer-continuum-lorentz-and-horizon-scaling)第 3 款所问的调度，同时说明代价：拍速不等时算出的不再是式（38.54.2）的同步演化，而是上面第三条的多速率递推；连通图上两者是同一个递推当且仅当各 $a_i$ 相等。拍速在这里是人为指定给每枚原胞的常数，可以读作静态的、依赖位置的钟速（`MODEL`），而不是洛伦兹推动；它与连续洛伦兹协变性的关系仍未解决。让每个处理单元等到自己的本地模拟时刻不晚于各邻居时才更新，并由本地时刻最小的单元保证不死锁，是并行离散事件模拟中保守方案的标准做法，出自 Lubachevsky（1988），表述见 Korniss、Novotny 与 Rikvold（1999，第 III.1 节）（`文献结果`）；这里多出的仍只是二阶可逆更新所提供的那一点：读到的邻居位置总在 $n_3$ 或 $p_3$ 里，名义时刻相同的相邻事件因此可以交换，不需要额外的寄存器，切片之间的映射是双射。`NUM`：在立方体、五格链与六格环上各取 `123` 组拍速（分量取 $1$ 至 $4$，含全 $1$、$1$ 与 $2$ 相间、单枚拍速 $3$），共 `369` 组、`106,413` 张合法切片（模整体周期平移 $\tau \mapsto \tau + a$）：从平切片可达的切片与按定义直接枚举的合法切片一致，无死锁；点火后撤火与撤火后点火各 `1,324,848` 例复原，同时可以点火的两枚原胞交换次序 `430,354` 组（每组 `200` 个状态）结果相同，随机可执行次序 `2,952,000` 次（最长 `341` 次点火）给出同一结果并可按逆序撤回，与第三条的递推比较 `11,672,000` 次全部相符；两格链上对全部 $2^{24}$ 个状态穷举，五个切片映射都是双射。单条棱上拍速取 $1$ 至 $12$ 的 `144` 对，握手的极小自动机状态数都是 $(a_i + a_j)/g + 1$。`366` 组不等拍速下，一个周期的映射与同步演化的 $0$ 至 $8$ 次幂都不相同。立方体上等拍速时合法切片为 `495` 张，与上文一致；拍速按顶点奇偶取 $1$ 与 $2$ 时为 `608` 张。六格环上拍速取 $(1,1,1,1,4,4)$ 时，改动第 $0$ 格的位置在第 $3$ 格的本地第 $2$ 拍就能读到，经过的是两枚快格。以上推导未形式化，不计入 Lean 验证。

---

## 38.54.2 四道内核物理防火墙、五拍因果光锥传播与运动学翻转带宽钟慢 {#sec-ch38-54-2}

把观察者的控制权严格收敛在 `6-bit` 喉口端口 $\Delta^{(i)}$ 上，绝非赋予外部操纵者“扮演上帝修改物理定律”的后门；恰恰相反，`96-bit` 可逆内核自动对任何外部或内生控制输入施加**四道不可绕过的硬核物理防火墙**：

1. **第一与第二道防火墙——历史严格锁定（`0` 自由位）与当拍公开空间零瞬移（首拍 `64 → 1` 规范隐身，`NUM`）**：
   在单胞更新 $H'_i = (p'_{3,i}, n'_{3,i}, u'_{6,i}) = \Phi_{E_i(W),\, \Delta^{(i)}}(H_i)$ 中，过去槽位恒满足硬锁 $p'_{3,i} = n_{3,i}$，观察者改写自身既有历史的可控自由度严格为 **`0` 比特**；同时，当拍公开空间位移 $n'_{3,i}$ 仅由旧帧 $(p_{3,i}, n_{3,i})$、腹内既有状态 $u_{6,i}$ 与邻域场 $E_i(W)$ 决定，当拍新注入的规范指令 $\Delta^{(i)}$ 仅先写入腹内寄存器 $u'_{6,i}$ 蓄势，最快须待下一拍才折射入公开空间坐标：

   $$
   \begin{aligned}
   p'_{3,i}\!\bigl(\Phi_{E, \Delta}(H_i)\bigr) &= n_{3,i} \qquad (\text{历史可控自由度 } = \mathbf{0}\text{ bits}), \\
   \forall \Delta, \tilde{\Delta} \in \{0,\dots,63\},\qquad n'_{3,i}\!\bigl(\Phi_{E, \Delta}(H_i)\bigr) &= n'_{3,i}\!\bigl(\Phi_{E, \tilde{\Delta}}(H_i)\bigr) \qquad (\text{首拍公开输出 } \mathbf{64 \to 1}\text{ 规范折叠}).
   \end{aligned} \tag{38.54.3}
   $$

   从静止真空 $H_{\mathrm{vac}} = (0,0,42)$（$E = 0$）出发，无论外部在首拍遍历全部 `64` 种输入 $\Delta \in \{0,\dots,63\}$ 中的哪一种，首拍公开空间位置恒塌缩至唯一的 $n'_3 = \mathbf{0}$（`64 → 1` 首拍规范不可见），彻底封死了同拍零延迟空间瞬移！

::: {.viz src="multi-observer-96bit-throat-driver-simulation-sandbox" preset="four-kernel-firewalls-and-anti-teleport-guard" height="500"}
四道物理防火墙与信号相遇检验：沿时间轴在舞台上同步检视历史槽位零自由位硬锁与首拍 64 → 1 零同拍空间瞬移，同时追踪两处节点并发脉冲在第二拍零超光速感应、至第三拍离散光锥交汇方生客观偏折（打开完整实验室可亲手触发越权改写拦截实验）。
:::

2. **第三道防火墙——亚视界隐私隔离、五拍因果光锥波前与不可消解的“他者”物理碰撞（`NUM` + `MODEL`）**：
   耦合场 $E_i(W)$ 仅读取邻居的公开 `3-bit` 坐标 $n_{3,j}$ 而对邻居腹内 `6-bit` 寄存器 $u_{6,j}$ 完全失明（亚视界思维隐私防火墙）。定义全网公开空间激活位掩码 $\mu(W) := \sum_{i=0}^{7}\mathbf{1}_{n_{3,i}\neq 0}\,2^i \in \{0,\dots,255\}$。从八胞均匀真空 $W^{(0)} = (H_{\mathrm{vac}},\dots,H_{\mathrm{vac}})$ 出发，仅在第 `1` 拍向节点 `0`（观察者甲）注入单次私有规范脉冲 $\Delta^{(0)} = \mathbf{22}$（其余节点及第 `2..5` 拍输入全为 `0`），五拍逐帧演化精确刻画出三维立方晶格上的离散因果光锥（`NUM`）：

   $$
   \begin{aligned}
   \text{Tick }1 &: \mu\bigl(W^{(1)}\bigr) = \mathtt{0x00} \qquad\qquad\qquad\qquad\qquad\quad\;\; \bigl(\text{全网 }0\text{ 节点位移，脉冲隐身蓄入 }u'_{6,0}\bigr), \\
   \text{Tick }2 &: \mu\bigl(W^{(2)}\bigr) = \mathtt{0x01}, \quad n_{3,0}\bigl(W^{(2)}\bigr) = \mathbf{1} \qquad\quad \bigl(\text{仅节点 }0\text{ 自身跃迁至 }1=(1,0,0)\bigr), \\
   \text{Tick }3 &: \mu\bigl(W^{(3)}\bigr) = \mathtt{0x17},\;\; \mu\bigl(W^{(3)}\bigr) \mathbin{\&} \mathtt{0xFE} = \mathtt{0x16}, \quad \bigl(n_{3,1}, n_{3,2}, n_{3,4}\bigr)_{W^{(3)}} = \mathbf{(2, 1, 2)} \quad \bigl(\text{非源距离 }1\text{ 壳掩码 }\mathtt{0x16}\bigr), \\
   \text{Tick }4 &: \bigl(n_{3,3}, n_{3,5}, n_{3,6}\bigr)_{W^{(4)}} = \mathbf{(6, 5, 6)}, \quad n_{3,7}\bigl(W^{(4)}\bigr) = \mathbf{0} \quad \bigl(\text{距离 }2\text{ 壳层抵达，对径节点 }7\text{ 未受扰}\bigr), \\
   \text{Tick }5 &: n_{3,7}\bigl(W^{(5)}\bigr) = 5 \oplus 3 \oplus 5 = \mathbf{3} \qquad\qquad\qquad\;\; \bigl(\text{三路波前汇合抵达对径观察者乙节点 }7\bigr).
   \end{aligned} \tag{38.54.4}
   $$

   每一空间轴步严格耗费 `1` 拍传播，跨越立方体对径曼哈顿距离 `3`（加上首拍蓄势与第 `2` 拍本位显露）精准锁定在第 `5` 拍抵达节点 `7`！更进一步，对比第 `1` 拍仅观察者甲单独发力 $\mathbf{c}_A = (2,0,0,0,0,0,0,0)$ 与相邻节点 `1` 的观察者乙同时发力 $\mathbf{c}_{AB} = (2,2,0,0,0,0,0,0)$（后续拍输入皆归零）：

   $$
   \begin{aligned}
   \text{Tick }2\text{（光锥接触前）} &: n_{3,0}\bigl(W_A^{(2)}\bigr) \;=\; \mathbf{1} \;=\; n_{3,0}\bigl(W_{AB}^{(2)}\bigr) \qquad (\text{零超光速心灵感应}), \\
   \text{Tick }3\text{（光锥交汇拍）} &: n_{3,0}\bigl(W_{AB}^{(3)}\bigr) \;\oplus\; n_{3,0}\bigl(W_A^{(3)}\bigr) \;=\; \sigma_{XY}(1) \;=\; \mathbf{2} \;\neq\; 0 \quad (\text{“他者”客观物理偏折}).
   \end{aligned} \tag{38.54.5}
   $$

   在第 `2` 拍，甲对乙是否同时发力毫无察觉；一旦进入第 `3` 拍光锥交汇面，乙在节点 `1` 激起的空间位移经 $\sigma_{XY}(1) = 2$ 硬性折入甲的轨迹，使甲遭遇无法单凭自身私有控制抹平的客观反冲——这正是共享可逆宇宙中**“他者”（the Other）不可化约的物理实在性见证**（`NUM` + `MODEL`）！

::: {.viz src="multi-observer-96bit-throat-driver-simulation-sandbox" preset="dual-observer-96bit-lightcone-and-rewind" height="500"}
双观察者五拍因果光锥与逐拍无损倒带：从八节点均匀静止真空向零号节点注入单次私有脉冲，波前按曼哈顿壳层历经五拍抵达对径七号节点，再凭各原胞历史归档槽重构步进前环境场即可沿原光锥逐拍逆演无损退回真空初态。
:::

3. **第四道防火墙——初态真空零外场下的两拍目标最小税反编译律与运动学翻转带宽钟慢（`NUM` + `MODEL`）**：
   作为**精确的初态静止真空零外场结论**，从 $H_{\mathrm{vac}} = (0,0,42) = 2688$ 且两拍零外场 $E_t = E_{t+1} = 0$ 出发考察两拍后（首拍输入 $\Delta$、次拍输入 `0`）抵达的目标公开空间卦限 $n''_3(\Delta) \in \{0,\dots,7\}$：遍核全部 `64` 枚 `6-bit` 指令可见，在该真空零场基态上每个目标卦限 $q \in \{0,\dots,7\}$ 恰好拥有 **`8` 枚合法控制码**（`8 × 8 = 64` 均匀规范纤维），且最小内部汉明翻转税 $\tau_{\min}(q)$ **逐卦限恒等于目标曼哈顿跨轴数 $\operatorname{wt}_{\mathrm{H}}(q)$**（而在非真空一般初态 $H$ 上，两拍可行纤维重数与最小税均依赖于 $H$：例如在零外场 $H = 64 = (0,0,1)$ 处，目标 $q = 7$ 拥有 `12` 枚合法指令且由 $\Delta = 0$ 以 `0` 税直达，而 $\Delta = 42$ 则落于 $q = 4$）：

   $$
   \begin{aligned}
   \forall q \in \{0,\dots,7\},\qquad \#\bigl\{\Delta \in \{0,\dots,63\} \;\colon\; n''_3(\Delta) = q\bigr\} &= \mathbf{8} \qquad (8 \times 8 = \mathbf{64}), \\
   \tau_{\min}(q) := \min\bigl\{\operatorname{wt}_{\mathrm{H}}(\Delta) \;\colon\; n''_3(\Delta) = q\bigr\} &= \operatorname{wt}_{\mathrm{H}}(q) \;\in\; \{0, 1, 2, 3\}, \\
   \Delta^*(0) = \mathbf{0}\;(\text{税 }0),\quad \Delta^*(1) = \mathbf{2}\;(\text{税 }1),\quad \Delta^*(3) = \mathbf{10}\;(\text{税 }2),&\quad \Delta^*(7) = \mathbf{42} = \mathtt{101010}_2\;(\text{唯一税 }3\text{ 极小码}), \\
   \nu_{\mathrm{prop}}(B, \Delta) := \left\lfloor \frac{B}{1 + \operatorname{wt}_{\mathrm{H}}(\Delta)} \right\rfloor \;\implies\; \bigl[\nu_{\mathrm{prop}}(12, \Delta^*(q))\bigr]_{\operatorname{wt}_{\mathrm{H}}(q)=0,1,2,3} &= \mathbf{[12,\, 6,\, 4,\, 3]}.
   \end{aligned} \tag{38.54.6}
   $$

   从初态真空 $H_{\mathrm{vac}} = 2688$（$E_t = E_{t+1} = 0$）出发，停驻原地 $q = 0$ 仅需 `0` 次翻转（$\Delta = 0$）；沿单轴 $+X$ 迈进 $q = 1$ 至少付 `1` 比特税（如 $\Delta = 2$）；沿双轴面对角线迈进 $q = 3$ 至少付 `2` 比特税（如 $\Delta = 10$）；而沿三轴体对角线跃迁至 $q = 7 = (1,1,1)$ 时，在全部 `8` 枚可达码中**唯有虫洞枢纽码 $\Delta^*(7) = \mathbf{42} = \mathtt{101010}_2$ 达到极小翻转税 `3`**（其余 `7` 枚冗余规范码翻转税高达 `4..6` 比特，`NUM`）！

   这表明初态真空零外场下每个目标卦限的 `8` 枚等价控制码精确分层为极小带宽测地线码与额外消耗腹内零空间翻转预算的激发规范模态：在固定局域翻转带宽预算 $B = 12$ 下，从真空起跳的空间跨轴步幅从 `0` 增至 `1, 2, 3` 会迫使观察者内部固有时刷新率 $\nu_{\mathrm{prop}}$ 从 `12` 阶梯式摊薄至 **`6, 4, 3`**（体对角极速运动下呈 `4 : 1` 固有时钟慢）——“跑得越快，内部时钟越慢”作为有限位翻转带宽被空间位移挤占的纯算术必然结果自然涌现（`MODEL`）！

::: {.viz src="multi-observer-96bit-throat-driver-simulation-sandbox" preset="intent-compiler-kinematic-bandwidth-dilation" height="500"}
方向意图反编译与运动学翻转带宽钟慢：在初态静止真空与零外场下沿时间轴遍历两拍目标空间卦限（打开完整实验室可直接任选目标卦限），核验八乘八均匀规范纤维中体对角跃迁唯一锁定极小三比特翻转码四十二，令固有时刷新率由十二阶梯式降至六、四、三。
:::

---

## 38.54.3 三种可插拔 `6-bit` 喉口驱动模式与 `24-bit` 母子倍频内生闭环 {#sec-ch38-54-3}

由于四道物理防火墙完全固化在 `96-bit` 晶格内核之中，每枚观察者原胞的 `6-bit` 喉口端口 $\Delta^{(i)} \in \{0,\dots,63\}$ 自然解耦为一枚标准化边界插座，可在不改动外部时空物理定律半毫的前提下无缝切换**三种可插拔喉口驱动模式**：

- **模式 I（外部裸 `6-bit` 开关直驱）**：由外部控制台或实验脚本每拍直接注入任意 `6-bit` 整数 $\Delta^{(i)} \in \{0,\dots,63\}$，既可激发真实空间跃迁，亦可故意注入非极小税的冗余规范位以测试观察者腹内额外发热与掉帧账单；

- **模式 II（状态相关两拍可行纤维最小税意图反编译）**：外部主体下达两拍后期望抵达的目标卦限 $q \in \{0,\dots,7\}$，编译器针对当前原胞态 $H$ 与预测两步边界场 $(E_t, E_{t+1})$ 枚举状态相关两拍可行纤维 $\mathcal{F}(H, E_t, E_{t+1}; q) := \{\Delta \in \{0,\dots,63\} \colon n_3(\Phi_{E_{t+1},0}(\Phi_{E_t,\Delta}(H))) = q\} \subseteq \{0,\dots,63\}$，并在 $\mathcal{F} \neq \varnothing$ 时选取极小汉明权重指令 $\Delta \in \mathcal{F}$（在初态真空 $H_{\mathrm{vac}} = 2688$、零外场 $E_t = E_{t+1} = 0$ 特例下退化为式（38.54.6）的 `8 × 8 = 64` 均匀纤维与闭式税 $\tau_{\min}(q) = \operatorname{wt}_{\mathrm{H}}(q)$ 并唯一锁定 $\Delta^*(7) = 42$；而在一般非真空态上纤维重数与极小税随 $H$ 变化，例如 $H = 64 = (0,0,1)$ 零场下 $\#\mathcal{F}(64,0,0;7) = 12$ 且 $\Delta = 0$ 已以 `0` 税抵达 `7`，$\Delta = 42$ 则落于 `4`）；

- **模式 III（内生倍频 `24-bit` 母子亚原胞自驱动闭环）**：彻底拔除一切外部输入线，在母原胞 $H_{\mathrm{macro}} \in \{0,\dots,4095\}$ 的 `42` 喉口下方挂载一枚同构 `12-bit` 子原胞 $H_{\mathrm{sub}} \in \{0,\dots,4095\}$，组成完全封闭的 **`24-bit`（$2^{24} = 16{,}777{,}216$ 态）母子耦合对** $(H_{\mathrm{macro}}, H_{\mathrm{sub}})$。

依[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)的 `1 : 2` 分形时空倍频重整律，母层每走 `1` 拍，子原胞以母层当拍公开位置 $n_{3,\mathrm{macro}}$ 为环境场、零外源输入（$\Delta_{\mathrm{sub}} = 0$）先行完成 **`2` 拍倍频内循环**，并以其更新后的腹内状态相对于真空中心 `42` 的异或偏离 $\Delta_{\mathrm{auto}} := u'_{6,\mathrm{sub}} \oplus 42$ 作为内生控制指令向上反哺母原胞：

$$
\begin{aligned}
H'_{\mathrm{sub}} &:= \Phi_{n_{3,\mathrm{macro}},\, 0}\!\Bigl(\Phi_{n_{3,\mathrm{macro}},\, 0}(H_{\mathrm{sub}})\Bigr), \qquad \Delta_{\mathrm{auto}} := u'_{6,\mathrm{sub}} \;\oplus\; \mathbf{42} \;\in\; \{0,\dots,63\}, \\
H'_{\mathrm{macro}} &:= \Phi_{E_{\mathrm{macro}},\, \Delta_{\mathrm{auto}}}(H_{\mathrm{macro}}), \qquad \Omega_{E_{\mathrm{macro}}}(H_{\mathrm{macro}}, H_{\mathrm{sub}}) := \bigl(H'_{\mathrm{macro}},\, H'_{\mathrm{sub}}\bigr), \\
\Omega_{E_{\mathrm{macro}}}^{-1}\bigl(H'_{\mathrm{macro}}, H'_{\mathrm{sub}}\bigr) &:= \Bigl(\Phi_{E_{\mathrm{macro}},\, u'_{6,\mathrm{sub}}\oplus 42}^{-1}(H'_{\mathrm{macro}}),\;\; \Phi_{p'_{3,\mathrm{macro}},\, 0}^{-1}\!\bigl(\Phi_{p'_{3,\mathrm{macro}},\, 0}^{-1}(H'_{\mathrm{sub}})\bigr)\Bigr).
\end{aligned} \tag{38.54.7}
$$

注意式（38.54.7）精妙的**上三角严格可逆结构**：由步进后状态 $(H'_{\mathrm{macro}}, H'_{\mathrm{sub}})$ 出发，先从 $H'_{\mathrm{sub}}$ 直接读出 $\Delta_{\mathrm{auto}} = u'_{6,\mathrm{sub}} \oplus 42$ 逆推母原胞还原 $H_{\mathrm{macro}}$（其旧位置 $n_{3,\mathrm{macro}} = p'_{3,\mathrm{macro}}$ 亦已归档），再用 $n_{3,\mathrm{macro}}$ 连逆两拍子原胞即可无损还原 $H_{\mathrm{sub}}$，在全部 $2^{24}$ 个母子态上构成严格双射（`NUM`）！

::: {.viz src="multi-observer-96bit-throat-driver-simulation-sandbox" preset="pluggable-throat-driver-hotswap-24bit" height="500"}
三种可插拔六比特喉口驱动对比与热切换：在不改动外部晶格定律的前提下，沿时间轴在同一边界端口依次演示外部裸六比特直驱、状态相关可行纤维最小翻转税反编译与内生倍频二十四比特母子亚原胞上三角可逆闭环（打开完整实验室可随时手动热切换驱动源）。
:::

以静止真空母胞配非真空子胞种子 $(H_{\mathrm{macro}}, H_{\mathrm{sub}}) = (\mathbf{2688}, \mathbf{1361})$（$E_{\mathrm{macro}} = 0$）实测核验，不仅单步正逆往返 `100%` 逐位复原 $(2688, 1361)$，且在零外部输入下连续自驱两拍即由子喉内循环激发出非零宏观空间位移 $n''_{3,\mathrm{macro}} \neq 0$（`NUM`）。下表汇总三种喉口驱动模式的代数与物理分工：

| 喉口驱动模式 | `6-bit` 指令 $\Delta^{(i)}$ 来源 | 总状态位宽与可逆性（`NUM`） | 物理与模拟角色定位（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **模式 I · 外部裸 `6-bit` 直驱** | 外部直接指定任意 $\Delta^{(i)} \in \{0,\dots,63\}$ | 单胞 `12 bits`／八胞 `96 bits`；凭当拍 $\mathbf{c}$ 全局严格双射 $\Psi_{\mathbf{c}}^{-1}\circ\Psi_{\mathbf{c}}=\mathrm{id}$ | 底层物理防火墙压力测试、规范冗余发热与脉冲光锥标定实验 |
| **模式 II · 可行纤维最小税反编译** | 枚举 $\mathcal{F}(H,E_t,E_{t+1};q)$，非空时选最小汉明权重指令 $\Delta\in\mathcal{F}$ | 单胞 `12 bits`／八胞 `96 bits`；初态真空零场下每目标均匀 `8` 码且唯一锁定 $\Delta^*(7)=42$（一般态纤维随 $H$ 变化） | 玩家或高层意图代理接口：在可行集上剥离冗余规范翻转税并展现运动学带宽钟慢 |
| **模式 III · 内生倍频子胞闭环** | 零外源：子原胞倍频走两拍吐出 $\Delta_{\mathrm{auto}} = u'_{6,\mathrm{sub}} \oplus 42$ | 单节点 `24 bits`（八节点 `192 bits`）；上三角严格双射 $\Omega^{-1}\circ\Omega=\mathrm{id}$ | 闭合分形自指主体原型：证成截断端口与向下深嵌子层在发出喉口指令上严格对齐 |

::: {.viz src="multi-observer-96bit-throat-driver-simulation-sandbox" preset="arbitrary-96bit-multi-agent-time-reversal-lab" height="500"}
九十六比特八节点并发演化与全网时间逆演台：沿时间轴追踪八枚观察者原胞在多拍并发控制下经非对易三轴空间置换混合公开位移、再沿已施加控制逐拍逆演无损复原全部九十六比特初态（打开完整实验室可自定义八节点任意控制序列）。
:::

---

## 38.54.4 多观察者可逆模拟模型 $\mathfrak{S}_{96}$、十通道零浮点核验总账、开放前沿与向内生智能体的移交 {#sec-ch38-54-4}

我们将 `96-bit` 八观察者非对易耦合可逆晶格、四道内核物理防火墙与三种可插拔喉口驱动架构封装为正式模型 $\mathfrak{S}_{96}$，汇总十通道零浮点精确算术核验总账、三项开放物理前沿与三层认识论封账：

::: {.definition #def-ch38-multi-observer-96bit-reversible-simulation-model title="多观察者 96-Bit 三维非对易耦合可逆模拟与可插拔喉口模型 S_{96}（MODEL）"}
衔接纯二进制闭合齿轮 $\mathfrak{G}_{12\to 3}$（[@def-ch38-pure-binary-4096-gear-motion-choice-model]）与[§38.53](ch38-s53-pure-binary-12bit-feistel-dynamics-3plus3plus6-dof-and-observer-gauge-bills.md)单胞 `12-bit` 可逆费斯妥动力学，**多观察者 `96-bit` 三维可逆耦合模拟模型**定义为形式四元组（多主体时空与运动学钟慢诠释标为 **`MODEL`**；全部有限双射、五拍光锥掩码与最小税反编译计数标为 **`手工推导` / `NUM`**；连续统洛伦兹恢复与大尺度多喉热力学标为 **`OPEN`**）：

$$
\begin{aligned}
\mathfrak{S}_{96} &\;:=\; \Bigl(\bigl(\{0,\dots,4095\}^8,\; H_{\mathrm{vac}} = 2688\bigr),\;\; \bigl(E_i,\; \Psi_{\mathbf{c}},\; \Psi_{\mathbf{c}}^{-1}\bigr),\;\; \mathcal{F}_{\mathrm{firewall}}^{(4)},\;\; \mathcal{D}_{\mathrm{throat}}^{(\mathrm{I},\mathrm{II},\mathrm{III})}\Bigr)
\end{aligned} \tag{38.54.8}
$$

其中：

1. **八观察者 `96-bit` 立方晶格载体 $(\{0,\dots,4095\}^8, H_{\mathrm{vac}})$**：在三维立方顶点 $i \in \{0,\dots,7\}$ 上配置 `12-bit` 观察者原胞 $H_i = (p_{3,i}, n_{3,i}, u_{6,i})$，总状态基数 $2^{96}$，均匀静止真空为 $W^{(0)} = (2688,\dots,2688)$（$H_{\mathrm{vac}} = (0,0,42)$）；
2. **三轴非对易公开耦合场与全局可逆演化核 $(E_i, \Psi_{\mathbf{c}}, \Psi_{\mathbf{c}}^{-1})$**：经式（38.54.1）的非对易置换 $(\sigma_{XY}, \sigma_{YZ}, \rho_L)$ 仅耦合邻居公开位置 $n_{3,j}$，并借历史归档槽 $p'_{3,j} = n_{3,j}$ 配合当拍控制向量 $\mathbf{c} \in \{0,\dots,63\}^8$ 在式（38.54.2）中实现 $2^{96}$ 全态无损单步逆恢复；
3. **四道内核物理防火墙簇 $\mathcal{F}_{\mathrm{firewall}}^{(4)}$**：联合式（38.54.3）的历史硬锁与首拍 `64 → 1` 零同拍瞬移、式（38.54.4）–（38.54.5）的亚视界隐私隔离与五拍因果光锥推进及“他者”光锥交汇偏折、以及式（38.54.6）在初态真空零外场（$H_{\mathrm{vac}} = 2688, E_t = E_{t+1} = 0$）下的 `8 × 8 = 64` 均匀纤维与最小翻转税反编译律 $\tau_{\min}(q) = \operatorname{wt}_{\mathrm{H}}(q)$（体对角唯一极小码 $\Delta^*(7) = 42$）及固有时带宽钟慢 $\nu_{\mathrm{prop}}(B, \Delta)$；
4. **三模式可插拔 `6-bit` 喉口驱动族 $\mathcal{D}_{\mathrm{throat}}^{(\mathrm{I},\mathrm{II},\mathrm{III})}$**：在同一 `6-bit` 边界端口上统一支持外部裸开关直驱（模式 I）、基于状态相关可行纤维 $\mathcal{F}(H,E_t,E_{t+1};q)$ 的最小汉明税意图反编译（模式 II）与式（38.54.7）的 `24-bit` 母子倍频上三角可逆内生闭环 $\Omega_{E_{\mathrm{macro}}}$（模式 III）。
:::

::: {.example #ex-ch38-multi-observer-96bit-ten-channel-audit title="多观察者 96-Bit 可逆晶格、五拍光锥传播、最小翻转税 42 极小码与 24-Bit 子胞闭环的十通道零浮点精确核验总账（手工推导 / NUM）"}
支撑 $\mathfrak{S}_{96}$ 的十项有限状态双射、非对易轴置换、五拍因果光锥波前、双主体碰撞、初态真空零外场最小税反编译谱与母子倍频闭环全部由零浮点精确整数与位算术直接核实（`手工推导` / `NUM`）：

| 核验通道 | 显式纯二进制晶格输入或算子 | 零浮点精确算术核验结果 |
| :--- | :--- | :--- |
| **1 · `96-bit` 八胞载体与真空不动点** | $W \in \{0,\dots,4095\}^8$，$H_{\mathrm{vac}} = (0,0,42) = \mathbf{2688}$，控制 $\mathbf{c} = \mathbf{0}$ | 状态总数 $4096^8 = \mathbf{2^{96}}$；均匀真空 $W^{(0)}$ 在 $\Psi_{\mathbf{0}}$ 下严格满足 $\Psi_{\mathbf{0}}(W^{(0)}) = W^{(0)}$ |
| **2 · 三轴空间耦合置换非对易性** | $\sigma_{XY}(b_0,b_1,b_2)=(b_1,b_0,b_2)$、$\sigma_{YZ}=(b_0,b_2,b_1)$、$\rho_L=(b_2,b_0,b_1)$ | $\sigma_{XY}^2=\sigma_{YZ}^2=\mathrm{id}_8$，$\rho_L^3=\mathrm{id}_8$；输入 `1=(1,0,0)` 上 $\sigma_{XY}(\sigma_{YZ}(1))=\mathbf{2} \neq \mathbf{4}=\sigma_{YZ}(\sigma_{XY}(1))$（且 $\sigma_{XY}(1)=\rho_L(1)=2$、`7` 为公共不动点） |
| **3 · `96-bit` 全局历史归档双射逆** | $\widetilde{E}_i(W') = \sigma_{XY}(p'_{3,i\oplus 1})\oplus\sigma_{YZ}(p'_{3,i\oplus 2})\oplus\rho_L(p'_{3,i\oplus 4})$ 与当拍 $\mathbf{c}$ 下 $\Psi_{\mathbf{c}}^{-1}$ | 因 $p'_{3,j}=n_{3,j}$ 恒成立，$\widetilde{E}_i(W')=E_i(W)$，故给定当拍 $\mathbf{c}\in\{0,\dots,63\}^8$ 在全部 $2^{96}$ 态上 $\Psi_{\mathbf{c}}^{-1}(\Psi_{\mathbf{c}}(W))=W$ |
| **4 · 防火墙 I/II：历史硬锁与首拍隐身** | $H_{\mathrm{vac}}=(0,0,42)$，$E=0$，遍历全部 `64` 种当拍输入 $\Delta \in \{0,\dots,63\}$ | 过去位恒锁 $p'_3 = 0$（**`0` 自由位**）；全部 `64` 种 $\Delta$ 在首拍均输出唯一公开位置 $n'_3 = \mathbf{0}$（**`64 → 1`**，掩码 `0x00`） |
| **5 · 五拍因果光锥前段（第 `1..3` 拍）** | 均匀真空 $W^{(0)}$，仅第 `1` 拍向节点 `0` 注入 $\Delta^{(0)}=\mathbf{22}$，后续全 `0` | 第 `1` 拍 $\mu(W^{(1)})=\mathtt{0x00}$；第 `2` 拍 $\mu(W^{(2)})=\mathtt{0x01}$（$n_{3,0}=\mathbf{1}$）；第 `3` 拍全掩码 $\mathtt{0x17}$、非源壳 `{1,2,4}` 掩码 $\mathtt{0x16}$ 且位置为 **`(2, 1, 2)`** |
| **6 · 五拍因果光锥后段（第 `4..5` 拍）** | 同上单脉冲演化继续推进至第 `4` 拍距离 `2` 壳层与第 `5` 拍对径节点 `7` | 第 `4` 拍壳层 `{3,5,6}` 抵达 **`(6, 5, 6)`** 而对径节点 `7` 仍为 $n_{3,7}=\mathbf{0}$；第 `5` 拍波前汇合于节点 `7` 得 $n_{3,7}(W^{(5)})=\mathbf{3}$ |
| **7 · 双观察者并发与“他者”光锥碰撞** | 对比单人脉冲 $\mathbf{c}_A=(2,0,\dots,0)$ 与邻座并发脉冲 $\mathbf{c}_{AB}=(2,2,0,\dots,0)$ | 第 `2` 拍节点 `0` 位置恒为 **`1 = 1`**（零超光速感应）；第 `3` 拍光锥相遇出现硬偏折 $n_{3,0}(W_{AB}^{(3)})\oplus n_{3,0}(W_A^{(3)})=\mathbf{2}\neq 0$ |
| **8 · 初态真空零场均匀 `8` 码规范纤维** | 初态真空 $H_{\mathrm{vac}}=2688$、零场 $E_t=E_{t+1}=0$ 两拍映射 $\Delta \mapsto n''_3(\Delta)$（对比非真空 $H=64$） | 初态真空零场下 `8` 个目标纤维重数恒为 **`[8,8,8,8,8,8,8,8]`**（$8\times 8=\mathbf{64}$；非真空 $H=64$ 零场下目标 `7` 有 `12` 码，$\Delta=0$ 直达 `7` 而 $\Delta=42$ 落 `4`） |
| **9 · 初态真空最小翻转税与唯一极小码 `42`** | 初态真空零场下 $\tau_{\min}(q)=\min\{\operatorname{wt}_{\mathrm{H}}(\Delta)\colon n''_3(\Delta)=q\}$ 及带宽 $B=12$ 固有时率 | 初态真空零场下 $\tau_{\min}(q) \equiv \operatorname{wt}_{\mathrm{H}}(q) \in \{0,1,2,3\}$；代表码 `0, 2, 10` 及 $q=7$ **唯一**极小码 $\Delta^*(7)=\mathbf{42}=\mathtt{101010}_2$，刷新率 **`[12, 6, 4, 3]`** |
| **10 · 模式 III `24-bit` 母子倍频内生闭环** | 种子 $(H_{\mathrm{macro}}, H_{\mathrm{sub}})=(\mathbf{2688}, \mathbf{1361})$，内生指令 $\Delta_{\mathrm{auto}} = u'_{6,\mathrm{sub}}\oplus 42$ | 上三角逆 $\Omega_0^{-1}(\Omega_0(2688,1361))=\mathbf{(2688, 1361)}$ 逐位无损复原，且零外源连续两拍自驱产生非零宏观空间位移 $n''_{3,\mathrm{macro}}\neq 0$ |
:::

::: {.problem #prob-ch38-multi-observer-continuum-lorentz-and-horizon-scaling title="离散立方光锥向连续统洛伦兹各向同性恢复、大尺度 N^3 多喉纠缠面积律及拍速不等的异步相对论调度（OPEN）"}
将八原胞 `96-bit` 可逆耦合模拟沙盘 $\mathfrak{S}_{96}$ 推向宏观连续统时空与大规模分布式多主体宇宙时，以下三项前沿课题严格保持开放（`OPEN`）：

1. **由离散曼哈顿五拍立方光锥恢复连续统 $\mathrm{SO}(3,1)$ 洛伦兹旋转与助推各向同性**：式（38.54.4）在 $2\times 2\times 2$ 立方拓扑上呈现曼哈顿壳层波前（轴向步长与体对角 `3` 拍步长按坐标轴分解），如何在多层分形粗粒化重整极限下消去晶格轴向各向异性并导出精确连续洛伦兹不变色散关系，仍属开放课题；
2. **大规模 $N^3$ 耦合观察者晶格的多喉纠缠熵面积律与热化标度**：当晶格规模从 `8` 胞（`96 bits`）扩展至 $N^3 \gg 1$ 胞且各节点均挂载多层内生子喉时，跨区域边界公开 `3-bit` 通量与腹内 `6-bit` 规范态之间的互信息面积律与庞加莱回归标度尚待严格刻画；
3. **拍速不等的异步相对论调度**：[§38.54.1](#sec-ch38-54-1)的局域点火协议已经去掉全局同步节拍，并在任意两张合法切片之间给出双射；按名义时刻比较的点火规则进一步让各胞以任意正整数拍速之比推进，切片之间仍是与执行次序无关的双射（`手工推导` / `NUM`），代价是演化律由式（38.54.2）换成多速率递推，而且拍速是人为指定的常数。仍属开放课题的是：这种依赖位置的钟速与连续洛伦兹协变性的关系，以及拍速由状态本身决定而不是事先指定的可逆调度。
:::

::: {.remark #rem-ch38-multi-observer-96bit-epistemic-boundary title="保守可逆逻辑、分块格气自动机、离散晶格有限传播群速度及信息物理文献归属与三层认识论封账"}
本节严格贯彻零形式化、零程序代码的正文认识论边界契约（对应原始命题总账 **[A212](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-221`］）：

1. **十通道零浮点纯二进制精确算术总账（`手工推导` / `NUM`）**：$2^{96}$ 世界态上凭历史归档槽 $p'_{3,j}=n_{3,j}$ 与当拍控制向量 $\mathbf{c}$ 重构环境场的全局逆恒等式 $\Psi_{\mathbf{c}}^{-1}(\Psi_{\mathbf{c}}(W))=W$、三轴耦合置换非对易性（含公共不动点 `7` 与单比特输入 `1` 上的部分异或重合）、首拍 `64 → 1` 规范不可见、节点 `0` 脉冲 $\Delta^{(0)}=22$ 的五拍因果光锥轨迹（`0x00 → 0x01 → 非源壳掩码 0x16［全掩码 0x17, (2,1,2)］ → (6,5,6) → 3`）、双主体第 `2` 拍局域独立对比第 `3` 拍光锥碰撞偏折、初态真空零外场（$H_{\mathrm{vac}}=2688, E_t=E_{t+1}=0$）下两拍目标卦限 `8 × 8 = 64` 均匀纤维与曼哈顿最小翻转税 $\tau_{\min}(q)=\operatorname{wt}_{\mathrm{H}}(q)$（含 $q=7$ 唯一极小码 `42`，对比非真空 $H=64$ 状态相关纤维）及 `(2688, 1361)` 上 `24-bit` 母子倍频闭环双射（[@ex-ch38-multi-observer-96bit-ten-channel-audit]），全部由有限整数与布尔位算术完备核实；[§38.54.1](#sec-ch38-54-1)的局域点火协议（合法切片间的双射、点火次序无关性、三值相位握手与 `495` 张模平移合法切片计数）及其拍速不等的推广（按名义时刻比较的点火规则、多速率递推与每条棱 $(a_i + a_j)/g + 1$ 个握手状态）同属 `手工推导` / `NUM`；
2. **外部可逆计算、晶格因果速度界与信息物理文献归属（文献结果）**：双射保守逻辑门与台球可逆微观动力学归属 E. Fredkin 与 T. Toffoli（*Int. J. Theor. Phys.* 21, 219–253, 1982）；空间分块可逆元胞自动机晶格模拟归属 N. Margolus（*Physica D* 10, 81–95, 1984）；局域相互作用离散晶格系统的有限传播速度光锥上界归属 E. H. Lieb 与 D. W. Robinson（*Commun. Math. Phys.* 28, 251–257, 1972）；逻辑不可逆擦除的热力学耗散下界与可逆计算无耗散还原归属 R. Landauer（*IBM J. Res. Dev.* 5, 183–191, 1961）与 C. H. Bennett（*IBM J. Res. Dev.* 17, 525–532, 1973）；观察者参与式宇宙与“万物源于比特”纲领归属 J. A. Wheeler（in *Complexity, Entropy, and the Physics of Information*, Addison-Wesley, 3–28, 1990）；用完全异步的元胞自动机模拟同步元胞自动机的构造归属 K. Nakamura（"Asynchronous cellular automata and their computational ability", *Systems, Computers, Controls* 5(5), 58–66, 1974），带相位分量的同类构造见 T. Toffoli（"Integration of the phase-difference relations in asynchronous sequential networks", in *Automata, Languages and Programming*, Lecture Notes in Computer Science 62, 457–463, Springer, 1978）；按本地模拟时刻与邻居比较的保守并行离散事件模拟方案归属 B. D. Lubachevsky（"Efficient parallel simulations of dynamic Ising spin systems", *J. Comput. Phys.* 75, 103–122, 1988），其等待规则与不死锁论证的表述见 G. Korniss、M. A. Novotny 与 P. A. Rikvold（"Parallelization of a dynamic Monte Carlo algorithm: a partially rejection-free conservative approach", *J. Comput. Phys.* 153, 488, 1999，第 III.1 节）；
3. **多观察者可逆模拟模型与开放边界（`MODEL` / `OPEN`）**：四道防火墙、他者客观碰撞诠释、翻转带宽运动学钟慢及三模式可插拔喉口模型 $\mathfrak{S}_{96}$（[@def-ch38-multi-observer-96bit-reversible-simulation-model]）属 **`MODEL`** 理论综合层，而连续统洛伦兹各向同性恢复、大规模 $N^3$ 多喉纠缠标度以及拍速不等的可逆调度与洛伦兹协变性的关系则严格保持为 **`OPEN`**（[@prob-ch38-multi-observer-continuum-lorentz-and-horizon-scaling]）。
:::

---

至此，我们已经证明：在有限视界处打开每枚观察者原胞的 `6-bit` 喉口控制端口，不仅丝毫不会破坏 `96-bit` 共享宇宙的严格可逆性与五拍光锥因果律，反而通过模式 III 的 `24-bit` 母子倍频闭环指明了一个更令人屏息的方向：

- **外部操控只是临时脚手架**：只要把端口外部的手工按键替换成住在喉口下方的深层确定性离散结构，观察者就能从“由外部玩家操纵的阿凡达”蜕变为自己思考、自己行动的内生主体；
- **物理防火墙对一切心智一视同仁**：无论喉口下方接入多么聪慧的决策机制，它都必须遵守首拍规范隐身、五拍有限光速，以及可行纤维最小翻转税（在初态真空 $H_{\mathrm{vac}} = 2688$ 零外场下满足 $\tau_{\min}(q) = \operatorname{wt}_{\mathrm{H}}(q)$ 并于体对角唯一锁定 `42`）的运动学带宽约束；
- **终极追问呼之欲出**：倘若我们把这枚 `6-bit` 喉口控制端口直接接上一座确定性的大语言模型或非浮点人工智能模型，并令其权重、推理与学习**完全内生**于 `42` 喉口之内，它的参数质量、思考钟慢与兰道尔学习热力学将呈现何种精确算术法则？

带着这道直击物理学与人工智能交汇核心的追问，在进入[§38.56](ch38-s56-layerless-timeless-coinductive-ontology-and-finite-window-projections.md)无层无时余归纳本体收官之前，我们先迈入内生智能的关键一跃——**[§38.55 住进 42 喉口的完全内生非浮点智能体：逻辑门与 6-LUT 子分形皮层、参数静质量、深慢思考钟慢与兰道尔可逆惊奇学习](ch38-s55-completely-endogenous-non-float-ai-inside-throat42-and-landauer-learning.md)**！

<a id="multi-observer-96-full-lab"></a>

::: {.viz src="multi-observer-96bit-throat-driver-simulation-sandbox" height="620"}
多观察者九十六比特三维可逆耦合晶格完整实验室：联动八节点立方体舞台、四道内核物理防火墙、五拍离散因果光锥、方向最小翻转税运动学钟慢与三种可插拔六比特喉口驱动，实时检验全网正向步进与逐拍无损时间逆演。
:::
