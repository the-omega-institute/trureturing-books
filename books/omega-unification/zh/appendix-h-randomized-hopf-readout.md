# H.2.2 具有正反射型的随机化 Hopf 读数

## 有符号读数的精确条件 {#ou-native-hopf-randomized-positive-orientation}

`ARGUED` 沿用[有符号 Hopf 比较](appendix-h-native-reflection-and-elapsed-time.md#ou-native-hopf-orientation-reflection)中的原生双方向链。固定轴的定向量取 $S\in\{-1,0,1\}$，记 $g=|S|-2/9$。设有限读数标签 $Y$ 的发射概率为 $e_y(S)$，每个观测时刻只抽取一次，给定状态路径后各次抽取独立。每个发射函数唯一地展开为 $e_y=\alpha_y+\beta_yS+\gamma_yg$。

$Y$ 的完整柱集代数具有普通链路反射正性，当且仅当每个标签 $y$ 都满足
$$
e_y(0)=\frac{e_y(1)+e_y(-1)}2.
$$
确实，$\mathbf1_{\{Y_1=y\}}-\mathbf1_{\{Y_0=y\}}$ 在反射正半边首状态上的条件均值为 $(P-I)e_y$。转移 $P$ 消去 $S$，而在双臂上均为奇函数的 $S$ 与偶分量 $g$ 正交。反射型因此等于 $-11\gamma_y^2/288$。若所有 $\gamma_y$ 为零，发射函数均落在 $\operatorname{span}(1,S)$。转移把该空间送到常数，每次转移后乘以发射函数，所得条件似然仍落在同一正子空间内。

例如取 $B\in\{-1,1\}$，令 $\Pr(B=b\mid S)=(1+b\lambda S)/2$，其中 $0\le\lambda\le1$。当 $\lambda=1$ 时，$S=\pm1$ 的方向被准确记录，在 $S=0$ 时使用公平随机位。同一状态下条件独立地取两个这样的位，会产生另一种记录。两位乘积的条件均值为 $\lambda^2 S^2$，其相邻时刻差的反射型等于 $-11\lambda^4/288$。

同一份单比特记录还可保留精确的相对点积 $D=v_-\cdot v_+$。此处 $SD=0$，$P D=P S=0$，且 $P(D^2-1/3)=(D^2-1/3)/4$。各联合发射 $\mathbf1_{\{D=d\}}(1+b\lambda S)/2$ 均在 $\operatorname{span}(1,D,D^2,S)$ 中。转移把该空间送入 $\operatorname{span}(1,D^2)$，而 $D^2$ 在每个发射的支集上等于 $d^2$。因此所有条件似然都留在转移特征值为 $1,1/4,0$ 的正子空间内。

用这个位选择固定素数窗时滞 $s(2b)$，并在已标定的有限截断 $Q\ge4096$ 下独立抽取谱样本。按素数二得分选取临界线频率与接受权重，条件均值为
$$
\frac{R_Q(2)+R_Q(-2)}2
+\lambda S\,\frac{R_Q(2)-R_Q(-2)}2 .
$$
由 $R_Q$ 的正割线下界，两个非零方向符号的均值间隙至少为 $4c\lambda$。谱抽样与报告得分是该单比特观测的独立后处理，所得记录仍保持反射型正性。[有限高度素数二得分](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)
