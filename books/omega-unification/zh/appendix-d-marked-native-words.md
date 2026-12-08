# 原生门词中的带标记素数频率

沿用[深度 $d$ 的原生符号门词](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)。对 $2,3,5,7,11,13$ 中每个 $p$，在 $0\le j<d$ 依次取 $\cos(2^j\gamma\log p)$ 的符号，恰为零时记正。整个门词共用一个正纵坐标 $\gamma$。

## 用原生门词预测带标记的素数频率 {#ou-native-word-gain-outside-frequency}

`ARGUED` 从高度 $T$ 以内按解析重数抽取一个正零点纵坐标，并用六个原生相位构成 $W_d$。固定 $0<\delta<2$。令整数 $m\le T^{2-\delta}$ 至少含有一个 $\{2,3,5,7,11,13\}$ 以外的素因子，记 $Y_m=\cos(\gamma\log m)$。当 $\log T\ge C_\delta 2^d$ 时，对每个词和每个这样的标记有一致估计
$$
\bigl|\mathbb E_T[Y_m\mid W_d=w]\bigr|\le C'_\delta\frac{2^d}{\log T}.
$$
对每个 $d\ge1$，读取整个门词后最优均方损失相对恒零预测的改善至多为 $O_\delta((2^d/\log T)^2)$。两种损失在同一个有限高度样本上比较。

令 $\mu$ 为六个原生相位的经验分布，$\nu$ 为按 $e^{i\gamma\log m}$ 加权所得的复测度，则 $|\nu|\le\mu$。取 $H=\lfloor\delta\log T/(2\log 30030)\rfloor$。在 $\|k\|_\infty\le H$ 的模态盒内，$\nu$ 的每个频率来自 $m\prod_p p^{k_p}$ 或其倒数，约成 $X=A/B>1$。带外素因子的赋值保证比值异于一，且 $AB\le 30030^H m\le T^{2-\delta/2}$。已冻结的经典黎曼猜想 [@thm-ou-ch03-imported-rh] 把 $X^\rho/\sqrt X$ 化为 $X^{i\gamma}$。[尖截断估计](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) 与六素数门词所用的最近素数幂比较给出未归一化的余项 $O(\sqrt{AB}\log^2(3T))$。除以 $N(T)$ 并对模态盒求和后是 $O_\delta(T^{-\delta/4}\log^7 T)$。精确素数幂主项至多出现一次，贡献 $O(1/\log T)$。因此带宽为 $H$ 的平方 Fejér 乘积核 $K$ 使 $\nu*K$ 的密度绝对值为 $O_\delta(1/\log T)$。同一个核对 $\mu$ 给出密度 $1+O_\delta(1/\log T)$，因为原生素数幂模态由六个几何级数控制。

对指定门词，沿用上文边长为 $a=2^{-d-1}$ 的盒子论证。用 $|\nu|\le\mu$ 控制每个盒子的有符号平移误差，得到 $O(H^{-1}(a+H^{-1})^5)$，并计入恰落在切点的记录。卷积项为 $O_\delta(a^6/\log T)$。对至多 $64$ 个盒子求和，再除以该词的质量。当 $C_\delta$ 足够大时，质量至少为 $64^{-d}/2$。所得条件均值是均方损失下的最优预测，其均方恰为损失降低量。若 $\log T/2^d$ 较小，用改善量至多为一即可延拓估计。

绝对损失还取决于标记的二阶矩。直接把尖截断估计用于 $X=m^2$，得到 $2\le m\le T$ 时 $\mathbb E_T Y_m^2=1/2+O(1/\log T+m\log T/T)$。故在 $m\le T/(\log T)^2$ 时，最优损失为 $1/2+O_\delta(1/\log T+(2^d/\log T)^2)$。若互补路径位的条件成功率为 $(1\pm Y_m)/2$，两种完整记录 $(W_d,\text{路径位})$ 的总变差距离等于 $\mathbb E_T|\mathbb E_T[Y_m\mid W_d]|$。上面的条件估计也适用于两种记录通过同一个探测器后的判别距离。

模态盒内的几何级数还能扩展一阶谐波的范围。写 $L=\log T$、$P=30030$。对 $2\le H\le L/(2\log P)$，归一化余项之和为
$$
O\!\left(\frac{\sqrt m\,L}{T}\prod_{p\in\{2,3,5,7,11,13\}}\sum_{|k|\le H}p^{|k|/2}\right)
=O\!\left(\frac{\sqrt m\,P^{H/2}L}{T}\right).
$$
因此单词的条件估计为 $O(\min\{1,2^d/H+1/L+\sqrt m\,P^{H/2}L/T\})$。当 $H<C2^d$ 时用上界一即可。当 $H$ 足够大时沿用有符号盒子的平移与质量估计。令 $R=\log(T^2/(mL^2))$，当 $H\ge2$ 时取 $H=\lfloor\min(L,R)/(2\log P)\rfloor$。最后一项至多为 $e^{-R/4}=O(1/H)$。特别地，对固定 $\eta>0$，在 $m\le T^2/L^{2+\eta}$ 的范围内，条件估计为 $O_\eta(2^d/\log\log T)$。均方损失降低量由该上界的平方控制，所比较的是同一高度上的经验二阶矩。

### 联合读数能够恢复若干缺失标记的奇阶关系 {#ou-shared-mark-odd-relation}

`ARGUED` 用同一个保留的零点纵坐标形成有限个素数相位 $\theta$。如上文门词估计，经典黎曼猜想 [@thm-ou-ch03-imported-rh] 把尖截断和转为单位相位。对每个固定的非零频率向量，唯一分解保证相应有理比值异于一，归一化 Landau 和趋于零，因此 Weyl 判据给出联合 Haar 极限。令校准的完整相位寄存器为 $Y=B\theta$，其中 $B$ 为整数赋值矩阵，整数行格记为 $L=B^\top\mathbb Z^k$。

对每个目标赋值 $a_j$ 制备一个符号位 $Z_j$，使其条件均值为 $\zeta\cos(2\pi a_j\cdot\theta)$。所有位用同一个制备符号 $\zeta=\pm1$，路径选择在给定共同纵坐标后相互独立。在 Haar 极限中，对 $Y$ 的纤维平均，恰好保留赋值在 $L$ 中的特征标。这可由 $\ker B$ 的零化子或整数矩阵的对角形得到。把每个余弦展开成两个特征标，可知 $(Y,Z_1,\dots,Z_r)$ 的两种完整分布相同，当且仅当没有奇数个指标的子集 $S$ 可取 $\epsilon_j\in\{\pm1\}$ 使 $\sum_{j\in S}\epsilon_j a_j\in L$。子集 $S$ 的 Walsh 系数就是条件乘积均值，翻转 $\zeta$ 只翻转奇阶系数。每个 $S$ 中保留的特征标都带非负重数，因此只要有一项保留，该 Walsh 系数就非零。

取两个不同的带外素数 $q,p$，用 $q,p,qp$ 作三个标记，并只记录六个原生寄存器。三个单独的路径位在 Haar 极限中的条件均值皆为零。三位的乘积则恰好保留 $a_q+a_p-a_{qp}=0$ 及其相反数这两项，条件均值为 $\zeta/4$。于是两种记录的总变差距离为 $1/4$，只读取 $Z_1Z_2Z_3$ 也能达到该值。固定 $p,q$ 并保留深度 $d$ 的原生门词时，有限高度的距离为 $1/4+O_{p,q}((2^d+1)/\log T)$。对有限 Walsh 展开中的每个非常数有理频率使用前面的有符号测度平滑，其分子与分母固定，且带外赋值非零。三位乘积的常数项恰乘经验门词质量，对全部门词格子求和即可控制有符号误差。这个乘积读数依赖各位共用同一纵坐标。

## 哪些零点选标架规则能保持整条余弦曲线？ {#ou-phase-frame-cosine-rigidity}

取有限个非零去迹标架张量 $M_j$。它们都是旋转下的 $\operatorname{diag}(1,-1,0)$，Frobenius 范数相同。把只相差整体符号的张量并为一类，记类的目标质量为 $p_j$。在全谱有符号 Poisson 律下保留零点 $\Gamma$，并用它选取标架类 $J$。用去迹二次形式 $H$ 测量损失 $1-\cos(\tau\Gamma\langle H,M_J\rangle)$。若能扫过全部时滞，一个一般位置的 $H$ 就足以判定每个绝对高度上的标架类概率是否为 $p_j$。更具体地，选取规则与独立制备的余弦曲线相同，当且仅当 $\Pr(J=j\mid|\Gamma|=\gamma)=p_j$ 对每个实际高度 $\gamma$ 和每个类都成立。[同一零点选标架的短时比较](appendix-a-meridian-clock-tomography.md#ou-same-zero-frame-selector)

取互异的正零点高度。对任意 $(\gamma,j)\ne(\gamma',j')$，频率相撞要求 $H$ 落在由 $\gamma M_j\pm\gamma' M_{j'}$ 给出的某个超平面上。各张量的 Frobenius 范数相同且非零，合并符号后这些法向量非零。同样排除各 $\langle H,M_j\rangle=0$ 的超平面。排除集可数，所以几乎每个 $H$ 都使正频率 $\gamma|\langle H,M_j\rangle|$ 全部互异。把余弦均值乘以某个正频率的 $2\cos(\tau\gamma|\langle H,M_j\rangle|)$，在 $0\le\tau\le T$ 上取平均后令 $T\to\infty$。由绝对可求和性和余弦平均的正交性，极限提取该频率的原子质量。除以相应绝对高度的正质量，就恢复类的条件概率。反向结论直接由余弦的偶性得到。

有限扫描也能估计指定频率 $b>0$ 的原子质量。令 $\delta_b$ 为 $b$ 和它到其他频率距离的下确界两者中较小的值。各类残差非零且类数有限，故频率在有界区间内只有有限项，$\delta_b>0$。令 $n=\lfloor T\delta_b/2\rfloor\ge1$，把 $n$ 个独立的 $[-T/n,T/n]$ 均匀变量之和记为 $S$。在 $|S|$ 读取余弦均值并乘 $2\cos(bS)$ 后取平均。此窗口在频率 $\omega$ 处的乘子为 $\operatorname{sinc}(\omega T/n)^n$，故对 $|\omega|\ge\delta_b$，绝对值至多 $2^{-n}$。余弦乘积把目标原子送到频率零，所有余项离零至少 $\delta_b$，因此原子估计的偏差至多 $2^{1-n}$。如果 $[0,T]$ 上的总体读数有一致误差 $\varepsilon$，总误差至多 $2^{1-n}+2\varepsilon$。

从原子质量恢复条件概率时，误差还要除以高度的总质量 $W_\gamma=\Pr(|\Gamma|=\gamma)$。这一放大倍数即使允许所有时滞和探针也无法消除。取两个正权类，在高处 $\gamma$ 把条件概率在两类间移动 $\eta$，再于固定低处 $\gamma_0$ 反向移动 $\eta W_\gamma/W_{\gamma_0}$。当 $W_\gamma\le W_{\gamma_0}$ 且 $\eta$ 不超过这两类目标概率的较小值时，改动保持两种边际。每条余弦曲线的变动至多 $4\eta W_\gamma$，故取 $\eta\le\varepsilon/(2W_\gamma)$ 时，两种制备可给出完全相同的带误差读数。至少一种制备上的条件概率估计误差不小于 $\eta/2$。在小误差区间，放大阶因此为 $W_\gamma^{-1}\asymp\gamma^2/m_\gamma$，其中 $m_\gamma$ 为该高度的解析重数。

现在只许选取概率 $K_j(\theta)$ 依赖一组固定素数的有符号相位 $\theta=\Gamma(\log p)_{p}\bmod 2\pi$，并假设 $K_j$ 连续。记 $w_\pm(\gamma)$ 为每个零点出现项的正、负 Poisson 权重。由上面的判据，在每个正高度要求

$$
w_+(\gamma)[K_j(\theta_\gamma)-p_j]
+w_-(\gamma)[K_j(-\theta_\gamma)-p_j]=0.
$$

高处 $w_+/w_-\to1$。由 Landau 和 Weyl 判据，任意相位点都能用趋于无穷的正零点高度逼近。因此 $K_j(\theta)+K_j(-\theta)=2p_j$ 在整个环面成立。若 Poisson 律对称，这一条件已充分。例如在两个正权类之间按 $\epsilon\sin(\Gamma\log2)$ 转移概率，能保留整条余弦曲线。若 Poisson 律不对称，$w_+-w_-$ 是非零有理函数，至多在有限多个实际高度为零。代回上式可得 $K_j(\theta_\gamma)=p_j$ 在所有充分高的零点成立，再用相位稠密性得 $K_j$ 恒为 $p_j$。[固定素数相位的联合 Haar 极限](#ou-shared-mark-odd-relation)

只读取有限深度余弦符号门词时，正负零点得到相同的词，包括余弦取零的约定。这种读数可不连续。上述原子质量判据仍直接要求每个实际出现的词给出同一个标架类分布。因而余弦曲线确实会抹去张量的整体符号，但一般位置的完整时滞扫描仍能看见类与绝对高度的相关。

若每类固定一个有向代表，并且同一探针还能读取正弦正交分量，则可扫出复均值 $\mathbb E e^{i\tau\Gamma\langle H,M_J\rangle}$。将余弦平均换成复指数平均，就能分别提取正负频率的原子。因此一般位置的完整复扫描能恢复有符号零点上的类条件律。若标架的两个方向也都允许且未另行标记，复扫描仍会识别同时换号的 $(\Gamma,M)$ 和 $(-\Gamma,-M)$。余弦扫描则允许两种符号独立翻转。

### 哪些尾部条件保持独立制备的尖点系数？ {#ou-phase-frame-cosine-tail}

取原生有限标架中绝对残差 $1,2$ 分别占 $2/3,1/3$ 的例子。对任意 $\varepsilon>0$，选固定 $T_0$ 使全谱 Poisson 的高度尾质量 $q$ 小于 $\min(1/3,\varepsilon/2)$。在尾部始终选残差一。将两类余下的概率配额按比例放进低段，再按原有类条件律抽取标架。这使标架和带符号零点的边际都保持精确。相对于独立制备，两个高度区段各贡献至多 $q$ 的联合总变差，故总变差小于 $\varepsilon$。然而新制备的尖点首项系数为 $A_{\rm P}/2$，独立制备的为 $2A_{\rm P}/3$。固定低段只产生 $O(\tau^2)$ 的损失。由此，任意接近的两种制备可具有固定的尖点系数差 $A_{\rm P}/6$。[有限标架与原生两残差例](appendix-a-meridian-clock-tomography.md#ou-finite-frame-poisson-coefficients)

一个充分条件是各类条件质量 $q_j(\gamma)=\Pr(J=j\mid|\Gamma|=\gamma)$ 满足计数平均

$$
\frac1{N(T)}\sum_{0<\gamma\le T}m_\gamma q_j(\gamma)\ \longrightarrow\ p_j .
$$

它允许 $q_j(\gamma)$ 在各个高度持续波动。对每个固定 $u>0$，累计零点计数与该条件给出缩放的类计数测度在 $(0,u]$ 的极限 $p_ju/(2\pi)$，缩放是在 $\tau\gamma$ 处放质量 $m_\gamma q_j(\gamma)\tau/\log(1/\tau)$。换掉每个零点出现项上的 $O(\gamma^{-4})$ 权重余项只花费 $O(\tau^2)$。将成对主权重 $2A_{\rm P}/\gamma^2$ 与损失相乘后，极限积分的核是 $(1-\cos(ud_j))/u^2$，其中 $d_j=\langle H,M_j\rangle$。它在零附近有界，在无穷远为 $O(u^{-2})$。由计数界，$u<\eta$ 的归一化损失至多为 $O(\eta)$，$u>R$ 的至多为 $O(1/R)$。因此系数恰为 $(A_{\rm P}/2)\sum_jp_j|d_j|$，并在去迹单位球上保持一致。逐点尾部条件律趋于 $p_j$ 蕴含该计数平均，而相位分段也能直接满足此平均。[累积零点计数](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error)

若实际 Gauss 制备以同一标架律初始化各个零点条件纤维，且其按零点条件化的转移核均保持此律，则积分转移核便给出任一固定时刻的相同条件律。要把这一计算用于实际读出，还需制备端提供该条件初始化和观测契约。重复读出时，若选择依赖先前记录，也须核验相应的条件制备。

### 用三个正弦设置匹配到二次项 {#ou-phase-frame-cosine-quadratic-match}

在相同模型下，允许从三个经校准的正弦设置中随机选择一个。至少有两个正权类时，存在非常数的选标架规则，保持精确边际并使余弦损失与独立制备相差 $O(\tau^3\log^2(1/\tau))$，在去迹形式的单位 Frobenius 球内一致。取 $F(x)=\sum_{k=1}^3 c_k\sin(kx\log2)$。令 $\Delta w=w_+-w_-$，要求

$$
\mathbb E F(\Gamma)=0,\qquad
\lim_{X\to\infty}\sum_{0<\gamma\le X}\gamma^2\Delta w(\gamma)F(\gamma)=0.
$$

和式按解析重数计。第二个极限存在，因为 $\gamma^2\Delta w(\gamma)=B/\gamma+O(\gamma^{-3})$，而对 $2,4,8$ 的 Landau 和取虚部给出 $\sum_{0<\gamma\le X}F(\gamma)=O(\log^2 X)$。对 $1/\gamma$ 分部求和即可。两个条件都是齐次线性的，故能选非零系数并归一到 $\sum_k|c_k|=1$。按概率 $|c_k|$ 选正弦设置并按 $c_k$ 的符号翻转结果，再从两组概率 $(p_j\pm a_j)$ 中按结果抽取，其中 $\sum_j a_j=0$ 且 $|a_j|\le p_j$。有至少两个正权类便可取非零 $(a_j)$。相位稠密性保证 $F$ 在实际零点上非常数。[尖锐截断 Landau 和](appendix-c.md#尖截断的陆道和)

第一个条件保持边际。第二个条件允许在每个类的成对损失修正中把余弦损失换成 $R(\tau\gamma d_j)$，其中 $d_j=\langle H,M_j\rangle$、$R(y)=1-\cos y-y^2/2$。以 $B/x^3$ 为权重时，$x^{-3}R(\tau x d_j)$ 的导数在 $x\le1/\tau$ 为 $O(\tau^4)$，在更高处为 $O(\tau/x^3+x^{-4}+\tau^2/x^2)$。累积正弦和为 $O(\log^2 x)$，所以分部求和的两段合计为 $O(\tau^3\log^2(1/\tau))$。权重的余项 $O(x^{-5})$ 可直接用 $R(y)=O(\min(y^4,y^2))$ 和零点计数求和，得到 $O(\tau^4\log^2(1/\tau))$。这样两个线性校准同时消去标架边际差和成对损失的二次修正。

若实际校准留下两个残差 $e_0,e_2$，类 $j$ 的边际偏差就是 $a_je_0$，损失差的二次项为 $\tfrac12\tau^2 e_2\sum_j a_jd_j^2$，余项界仍成立。按高度 $X$ 截断两个校准和式时，第一项的尾部为 $O(\log X/X^2)$，第二项的尾部为 $O(\log^2 X/X)$。前者用奇权重差和计数界，后者用正弦累计和对 $1/\gamma$ 分部求和。

前两个谐波在某些允许的 Poisson 制备中确实不足。取两个不同的实际正高度 $u,v$，使向量 $s(x)=(\sin(x\log2),\sin(2x\log2))$ 在 $u,v$ 处不共线。相位稠密性和 $\sin(2t)=2\sin t\cos t$ 保证这种选择。以 $u,v$ 为中心取等权双峰全谱 Poisson 律，令公共宽度趋于零。对前两个谐波，两个线性校准的行向量趋于 $(s(u)+s(v))/2$ 和 $(u^2s(u)+v^2s(v))/2$，因为每个窄峰在自身中心的质量趋于一。对第二行，固定高端以外的奇权重差具有 $B/\gamma^3+O(\gamma^{-5})$ 展开，其中主系数和余项常数均随宽度的平方趋零。上述正弦尾部估计因此也一致趋零。

两行的极限行列式是 $(v^2-u^2)\det(s(u),s(v))/4\ne0$，所以充分窄的正宽度仍给出秩二。若只有两个不同的标架类，必有某个 $H$ 使两类的 $d_j^2$ 不同。对这种制备，任何仅用前两个正弦谐波线性改变两类概率的规则，要同时精确保留边际和所有方向的二次项，两个系数都必须为零。

## 什么时候两种带标记的秩读数含有相同信息？ {#native-two-tag-decision}

`MODEL / ARGUED` 在[带标记射线实验](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-marked-ray-noisy-parity)中独立抽样两次，取高度极限。深度二的 64 个等概率符号词依次分成大小为 $32,26,6$ 的三个秩组。每组内连续高度与符号词独立。深度一把次序反转。标签在三组中各标记 $a,b,c$ 个词。对每个标记位独立地以已知概率 $\eta$ 翻转，其中 $0\le\eta\le1/2$。一个标签能够模拟另一个，是指同一个随机规则在两种深度下都能完成观测转换。

令 $\lambda=1-2\eta$、$L=|-32a+26b+58c|$、$H=(32-a-b-c)^2$。不论深度，混合读数 $01,10$ 的总概率均为 $m=(1-\lambda^2 H/1024)/2$，二者概率差的绝对值为 $d=\lambda L/2048$。翻转后的标记总数服从二次抽样的二项分布。给定同组的两个词，两次抽样的高度独立且服从同一连续分布，因此各以概率 $1/2$ 排在前面。同组词对在 $01$ 和 $10$ 上的贡献相等。带符号的原始差值来自不同组的词对，经过噪声后乘以 $\lambda$。记正序、倒序的观测律为 $P,Q$。在等权混合 $(P+Q)/2$ 的支撑上，定义带符号的后验偏差 $Z=(P-Q)/(P+Q)$。当 $m>0$ 时，混合读数上的 $|Z|$ 等于 $d/m$。在支撑中的同位读数上，$|Z|$ 为零。

当 $0\le\eta<1/2$ 时，两种含深度信息的标签给出等价实验，当且仅当它们的 $(L,H)$ 相同。在这个噪声区间内，$S$ 能精确模拟 $T$，当且仅当 $L_S\ge L_T$ 且
$$
1024(L_S-L_T)\ge\lambda^2(L_S H_T-L_T H_S).
$$
在等权混合下，令 $C(t)=\mathbb E[(|Z|-t)_+]$，其中 $0\le t\le1$。此处 $C(t)=(d-mt)_+$。记 $|Z|$ 的支撑上端点为 $r$。若 $m>0$，则 $r=d/m$。若 $m=0$，则 $r=0$。一条曲线在整个 $[0,1]$ 上不低于另一条，等价于它的 $d$ 和 $r$ 均不小于对方。在有限的反转对称二态实验中，所有模拟器能取得的最小最坏深度总变差误差为 $\tfrac12\max_{0\le t\le1}(C_T(t)-C_S(t))$。对称截断目标后验偏差，使曲线恰好消去所需的超额。在使差值最大的切点取最优二元深度检验，即得相等的下界。[模拟误差公式及证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7366033491)

`CERT` 对每个 $0\le\eta<1/2$，6,237 种组内计数三元组给出 2,878 个等价类，其中九个 $L=0$ 的三元组同属一个不含深度信息的等价类。4,140,003 对不同类的无序组合中，有 371,865 对在某个内部噪声阈值以下无法互相模拟，从阈值起至 $\eta<1/2$ 时可以单向模拟。到 $\eta=1/2$ 时，所有标签都给出均匀的读数对，彼此都能精确模拟。取 $A=(0,1,0)$、$B=(1,0,1)$，两者的等先验最优误判率在每个噪声率都相等。当 $\eta<1/2$ 时，$A$ 可模拟 $B$，反向的最小最坏深度误差为 $793\lambda^3/[8192(256-225\lambda^2)]$。[全分类与独立枚举](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7366781839)

`MODEL / ARGUED` 在零翻转模型中，将下文的秩读数计数除以 $64^2=4{,}096$，即得各读数的概率。正序与倒序的先验权为 $49:75$ 时，将加权损失之差除以 $(49+75)64^2$，即得贝叶斯误判概率差 $793/253952$。

`EXT-LEAN` 重放核验由此得到的整数计数模型。按 $00,01,10,11$ 排列，$A$ 和 $B$ 在正序下的计数分别为 $(3969,89,37,1)$ 与 $(3844,150,98,4)$。在 $1:1$ 权重下，两者的整数损失相等。在 $49:75$ 权重下，$B$ 的损失比 $A$ 多 $1586$。对 $B$ 的任意一组自然数事件权，正序事件计数乘以 $49$ 后不大于倒序事件计数乘以 $75$。$A$ 在 $01$ 上满足严格反向不等式，因此任何带正公共分母的这类事件权都无法同时复现该读数在两种深度下的计数。

重放使用 Lean 4.35.0 和 trureturing 提交 `3c2b40898227cb21e1bb59aaa3060dec83c488d8` 的严格版 `OmegaInit` 库（`.lake/build/omega-strict/lib/lean`）。重放驱动载入 `OmegaTwoTagDecision` 及其传递导入 `OmegaInit.Prelude`、`OmegaInit.Core` 和 `OmegaInit.Data.Nat.Basic`。选定的根在 `Omega.TwoTagDecision` 命名空间下，分别是 `middleCounts`、`outerCounts`、`equalPrior`、`priorGap`、`outerEventBound` 和 `noRationalEvent`。重放记录报告，这六个根在空内核中可达 128 个声明，公理数为零。全噪声区间的公式由上述书面推导给出。[Lean 声明](https://github.com/the-omega-institute/trureturing-experiments/blob/340a28136f7c9c89f593f89ebbfc42ad5168c82e/experiments/ch39-omega-research/replay/native-axis-order/OmegaTwoTagDecision.lean#L57-L87) · [重放驱动](https://github.com/the-omega-institute/trureturing-experiments/blob/340a28136f7c9c89f593f89ebbfc42ad5168c82e/experiments/ch39-omega-research/replay/native-axis-order/ReplayTwoTagDecision.lean#L5-L15) · [重放记录](https://github.com/the-omega-institute/trureturing-experiments/blob/340a28136f7c9c89f593f89ebbfc42ad5168c82e/experiments/ch39-omega-research/replay/native-axis-order/two-tags-equal-error-unequal-information.md)

## 逼近高度平方范围的有限带限制备 {#ou-bandlimited-native-marked-words}

`ARGUED` 使用已冻结的经典黎曼猜想 [@thm-ou-ch03-imported-rh] 给出的实零点纵坐标。在带符号零点谱上选高度尺度 $T$ 与非负权
$$
w_T(t)=\frac{t^2+1/4}{T^2}\operatorname{sinc}^{8}\!\left(\frac{t}{8T}\right).
$$
六个余弦符号寄存器在整个门词上共用同一个纵坐标。带标记界取整数 $2\le m\le T^2(\log T)^2$，并要求至少有一个带外素因子。该权为偶函数，角频率 Fourier 支撑为 $[-1/T,1/T]$，在显式公式的两个极点 $t=\pm i/2$ 处为零。零频率的伽马积分代入 $t=T u$，给出零点总权 $Z_T$ 的量级为 $T\log T$。权的 Fourier 变换上界为 $O(T)$。[Guinand–Weil 归一化](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)

对非平凡有理频率 $X=A/B>1$，取偶测试函数 $w_T(t)\cos(t\log X)$。极点项消失。对伽马积分分部积分，加权密度的导数 $L^1$ 范数为 $O(\log T)$，故归一化积分为 $O(1/(T\log X))$。在原生模态盒 $\|k\|_\infty\le H\le\log T/(2\log 30030)$ 中，取倒数以前的分母至多为 $30030^H$。若 $X<2$，则 $A\le2\cdot30030^H$ 且 $\log X\ge1/A$。所以全部伽马项之和为 $O(H^6 30030^H/T)$。

素数和只取满足 $|\log(n/X)|\le1/T$ 的整数 $n$。非精确项有 $|\log(n/X)|\ge1/(2A)$，在本带宽内仅当 $X\ge\sqrt T/2$ 才会出现。直到 $X=T^{3/2}$，数整数即可给出每模态 $O(T^{-1/4})$ 的归一化权重。精确素数幂项沿用赋值论证，合计 $O(1/\log T)$。当 $X\ge T^{3/2}$ 时，区间长度与 $X/T$ 同阶。Brun–Titchmarsh 将其中的素数个数限制为 $O(X/(T\log T))$，而高次素数幂的间距给出总 von Mangoldt 权重 $o(X/T)$。因此每模态归一化素数权至多 $O(\sqrt X/(T\log T))$。对带标记模态盒作几何求和，这些高频项之和为 $O(\sqrt m\,30030^{H/2}/(T\log T))$。[模数为一的短区间素数估计](https://doi.org/10.1112/S0025579300004708)

在此高度尺度把上文单词盒子的论证用于未标记和带标记分布。记 $L=\log T$，条件余弦的绝对值为 $O(\min\{1,2^d/H+1/L+\sqrt m\,30030^{H/2}/(TL)\})$。对每个固定 $\eta>0$，当 $m\le T^2L^{2-\eta}$ 时，取 $H$ 为 $\log\log T$ 乘以依赖 $\eta$ 的充分小常数，上界化为 $O_\eta(\min\{1,2^d/\log\log T\})$。

截断也有逐词估计。当 $2^d\le c\log T$ 时，每个门词在所有尺度 $S\ge T$ 的质量都与 $64^{-d}$ 同阶。在 $S<|t|\le2S$ 上，$w_S$ 下有正常数界，$w_T$ 则为 $O((S/T)^{-6})$。对二进高度壳求和，并用 $Z_S/Z_T\asymp S\log S/(T\log T)$，可知截去 $|t|>UT$ 后每个门词的条件尾量为 $O(U^{-5}(1+\log U/\log T))$。保留部分重新归一化，条件均值的变化至多是该尾量的两倍。在最大保留高度 $Q$ 下，取 $U=(\log\log Q)^{1/5}$ 和 $T=Q/U$。于是对 $m\le Q^2(\log Q)^{2-\eta}$，有限加权样本上保持一致界 $O_\eta(\min\{1,2^d/\log\log Q\})$。相对恒零预测的均方损失改善至多是该上界的平方。

## 等先验下最优的标签能否处理全部先验？ {#ou-marked-ray-tag-priors}

`MODEL / ARGUED` 从截高以内的正零点纵坐标中独立、有放回地均匀抽取 $k$ 次，零点按解析重数计入。固定 $k$，令截高趋于无穷。极限中，每次抽样得到 64 个等概率六位符号词之一。两种共同深度将含 32、26、6 个词的三个散布组按相反次序排列。每次抽样取自身符号词的确定性二元标签，以已知概率 $0\le\eta\le1/2$ 翻转，翻转彼此独立且与抽样和深度独立。观测包括按精确散布排序的带噪标签位，以及抽样编号的排列。在任一深度下，编号排列均匀且与排序后的位串独立。给定排好序的组别序列，各秩上的词相互独立，且在各自组内均匀分布，因此每组标为一的词数决定带噪位串的分布。如果能用同一条随机规则从一个标签的输出模拟另一个标签在两种深度下的观测，就称前者在 Blackwell 意义下支配后者。这条规则可用于每种先验和决策损失。[标记射线的带噪秩模型](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-marked-ray-noisy-parity) · [有限实验的随机后处理与贝叶斯风险](lean:D5/S3/Estimation/DecisionRisk/FiniteBayesRiskDominanceCriterion.finite_bayes_risk_dominance_iff_postprocessing)

`ARGUED` 抽样两次时，奇偶标签在整个噪声区间内支配每种确定性标签。两位带噪奇偶标签不同时，位序给出偏差为 $1-2\eta$ 的深度信号。按一定概率舍弃这种信号或另行随机翻转，即可模拟任一备选标签。[两次抽样的模拟规则](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365128654)

`CERT` 抽样四次或六次时，奇偶标签也在整个噪声区间内支配每种确定性标签。令 $P,Q$ 为某标签在两个深度下的词分布，在奇偶标签的每个似然比节点上比较函数 $\sum_y(P(y)-tQ(y))_+$。后验概率的凸序给出有限二元实验的 Blackwell 判据。整数 Bernstein 证书覆盖 3,118 类补码备选，四次抽样给出 31,180 次节点比较，六次抽样给出 109,130 次。一般偶数抽样次数的情形仍待确定。[四次与六次抽样的整数证书](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365605003)

`CERT` 抽样三次时，奇偶标签能模拟全部确定性标签，当且仅当 $\eta=0$ 或 $9/850\le\eta\le1/2$。在 $0<\eta<9/850$ 内，按补码归类后，唯一不能模拟的是只标记末组六个词的标签。在这个区间内，等先验下奇偶标签的误判率仍严格更低。[精确噪声阈值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365563828)

`ARGUED` 抽样三次，取 $\eta=1/100$，正向深度的先验概率为 $1/301$，反向深度为 $300/301$。对这两个标签，干净位串中一的个数服从二项分布，并决定正向的阈值位串。反向深度将位串倒序。施加独立翻转后，对八种带噪位串逐一取两项先验加权似然中的较小者，再求和。奇偶标签和末组标签的贝叶斯误判率分别为 $1/301$ 和 $2047541261/616448000000$，相差 $458739/616448000000$。[模型与归一化](https://github.com/the-omega-institute/trureturing-experiments/blob/12f3609361fbfd8e20b0b3f0c757255638e7b4ec/experiments/ch39-omega-research/replay/native-axis-order/noisy-rank-prior.md)

`EXT-LEAN` 对这个三次抽样实例，`Omega.NoisyRankPrior` 中的 `parityMass` 和 `rareMass` 核验两个整数似然总量，均为 32,768,000,000。`parityLoss` 和 `rareLoss` 核验两项损失的分子 32,768,000,000 和 32,760,660,176，`priorGap` 核验两者之差 7,339,824。两项损失及其差都按每单位 $1/9{,}863{,}168{,}000{,}000$ 的误判概率计数。重放使用 Lean 4.35.0 和 trureturing 提交 `3c2b40898227cb21e1bb59aaa3060dec83c488d8` 的严格 `OmegaInit` 库，载入 `OmegaNoisyRankPrior` 与 `OmegaInit.Prelude`。五个根在空内核中可达 54 个声明，公理数为零。[五个严格 Lean 根声明](https://github.com/the-omega-institute/trureturing-experiments/blob/12f3609361fbfd8e20b0b3f0c757255638e7b4ec/experiments/ch39-omega-research/replay/native-axis-order/OmegaNoisyRankPrior.lean) · [重放程序](https://github.com/the-omega-institute/trureturing-experiments/blob/12f3609361fbfd8e20b0b3f0c757255638e7b4ec/experiments/ch39-omega-research/replay/native-axis-order/ReplayNoisyRankPrior.lean) · [严格重放记录](https://github.com/the-omega-institute/trureturing-experiments/blob/12f3609361fbfd8e20b0b3f0c757255638e7b4ec/experiments/ch39-omega-research/replay/native-axis-order/noisy-rank-prior.md#strict-replay)

`ARGUED` 对每个固定奇数 $k\ge3$，当正翻转率 $\eta$ 充分小时，也可选取依赖于 $\eta$ 的先验，使末组标签严格优于奇偶。证明比较两个中央正序阈值词到反序词的最近距离，并按先验给这些词的似然加权。[奇数抽样次数的比较](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365219882)

## 对两个翻转位重新做一次校准，能恢复什么？ {#native-two-rank-calibration-budget}

`MODEL / ARGUED` 在带标记射线实验中，按高度作尖截断，再从保留的正零点纵坐标中独立、有放回地均匀抽取两次，每个零点按解析重数计入。固定抽样次数，令截高趋于无穷。极限中有 64 个等概率的六位符号词。深度二按带标记散布从小到大排序，三组依次含 $32,26,6$ 个词。给定词组，符号词与连续的归一化高度独立。深度一反转组序。两种深度下，奇偶标签都标记汉明重量为奇数的 32 个词，恰好是含 26 个词和 6 个词的两组。这两组在深度二排在最后，在深度一排在最前。一个独立于信号的两位掩码翻转秩上的标签位。两位的边缘翻转率都等于已知的 $\eta\in[0,1/2]$，耦合未知。观察者收到带噪声的奇偶标签对，可再查询一次来自同一掩码律的独立校准。它在看见校准结果之前决定是否查询，每种深度下的查询概率至多为 $u\in[0,1]$。同一个随机规则要在全部深度与耦合下模拟另一种标签的完整带噪秩对，误差取这些情形下总变差距离的最大值。[带标记射线实验的极限模型](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-marked-ray-noisy-parity)

令 $n$ 为目标标签标记的词数，记 $t=2\eta$、$g=(n-32)/32$、$\alpha=g^2$、$M=(1-\alpha)/2$、$h=(1-t)g$，并令 $x_+=\max(x,0)$。校准可以读出两个掩码位时，最小误差是 $E_{\rm full}=t(\alpha-u)_+/2$。校准只报告两位是否相异时，最小误差是
$$
E_{\rm xor}=\max\left\{E_{\rm full},\frac{t(|h|-M)_+}{2(2-t)}\right\}.
$$
目标标签恰好标记半数词时，两种仪器在零预算下都能精确模拟。取常量标签及 $\eta=1/3$，这时 $E_{\rm xor}=\max\{(1-u)/3,1/12\}$，而完整掩码仪器可在 $u=1$ 时实现零误差。[完整掩码的构造与下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7367569927) · [相异位校准的构造与下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7367845626)

令 $\theta$ 表示掩码两位相异的概率。在任一固定深度下，来源奇偶标签的分布与 $\theta$ 无关。目标的混合读数 $01,10$ 总质量是 $M+\alpha\theta$，而同位读数的概率差 $P(11)-P(00)=h$ 保持不变。从 $\theta=0$ 到 $t$，目标分布的总变差为 $t\alpha$。在预算约束下，一次校准能让模拟分布改变的总变差至多为 $tu$。若校准只报告是否相异，分别把校准位固定为相同或相异会得到两个概率律，输出对 $\theta$ 是两者的仿射组合。在 $\theta=1$ 处，目标的仿射延拓给予较稀少同位读数的质量是 $(M-|h|)/2$，而模拟器在该处的概率仍须非负。若在 $[0,t]$ 上误差至多为 $E$ 且 $t>0$，延拓后的误差至多为 $(2-t)E/t$。所引构造用同一个适用于两种深度的随机核，达到两个下界中的较大者。

`EXT-LEAN` 对常零标签取翻转率 $1/3$，按 $00,01,10,11$ 排列，两个端点的目标计数分别为 $(48,0,0,24)$ 与 $(24,24,24,0)$，分母均为 72。以 $3/4$ 的概率查询两位是否相异，可产生计数 $(48,3,3,18)$ 与 $(24,21,21,6)$。两端点各有 66 份票可逐项配对。六个受检声明核验分支票数、输出端点票数及其与目标的偏差，以及任意自然数混合权重下共同票数的总数和逐项界。核验还包括一个自然数二择式，用于条件概率采用同一正分母时的 $11$ 事件下界。

重放使用 Lean 4.35.0 和 trureturing 提交 `3c2b40898227cb21e1bb59aaa3060dec83c488d8` 的严格库。选定的根为 `branchMasses`、`endpointMasses`、`endpointDeviation`、`commonInBoth`、`commonTicketCount`、`rationalEventObstruction`。重放载入 `OmegaDisagreementCalibration` 及其传递导入 `OmegaInit.Prelude`、`OmegaInit.Core` 和 `OmegaInit.Data.Nat.Basic`。这六个根在空内核中可达 136 个声明，公理数为零。[Lean 声明](https://github.com/the-omega-institute/trureturing-experiments/blob/a99eb0c6051dcb93f6694a027b17afc6b0eab025/experiments/ch39-omega-research/replay/native-axis-order/OmegaDisagreementCalibration.lean#L51-L112) · [重放根](https://github.com/the-omega-institute/trureturing-experiments/blob/a99eb0c6051dcb93f6694a027b17afc6b0eab025/experiments/ch39-omega-research/replay/native-axis-order/ReplayDisagreementCalibration.lean#L9-L12) · [重放记录](https://github.com/the-omega-institute/trureturing-experiments/blob/a99eb0c6051dcb93f6694a027b17afc6b0eab025/experiments/ch39-omega-research/replay/native-axis-order/constant-tag-disagreement-calibration.md)

`ARGUED` 目标律与该构造的输出律都随实参数 $\theta\in[0,2/3]$ 仿射变化。以相同的实权重混合两端点的耦合，整个区间内都能配对至少 $66/72$ 的质量。为证下界，在固定深度下令 $x,y$ 分别为新校准掩码两位相同和相异时模拟器输出 $11$ 的条件概率。未查询时也可独立预抽该校准位。模拟器输出 $11$ 的两端点概率为 $x$ 和 $(x+2y)/3$，目标概率则为 $1/3$ 和 $0$。若 $x\le1/4$，第一端点给出至少 $1/12$ 的误差。若 $x>1/4$，则 $y\ge0$ 保证第二端点给出同一下界。
