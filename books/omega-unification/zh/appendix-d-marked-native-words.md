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
