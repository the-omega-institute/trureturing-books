# 同一个零点制备种子和门址

沿用[六素数门址与同向圆弧](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-3)。从 $0<\gamma\le T$ 的正零点纵坐标中，按解析重数等权抽取一枚。各键 $k$ 的相位是 $\{\gamma\log k/(2\pi)\}$。 保留原来的六个门址相位，再取复合键 $17\cdot29$、$19\cdot31$、$23\cdot37$ 的三个相位。用其小数部分给出 Hopf 种子的平方平面半径和两个角坐标。左乘固定旋子 $A$，取 $Ai\bar A=(i+j+k)/\sqrt3$，让两个坐标极纤维避开续接圆。九个坐标都来自同一次纵标抽样。应用[经典 RH 的冻结定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，一致 Landau 公式与 Erdős–Turán–Koksma 不等式给盒偏差 $D_T=O(1/\log T)$。各键的素因子支撑彼此不交，只有六条单素数坐标轴可产生素数幂主项。每个门址是有限个盒的并，概率为 $1/64+O(D_T)$。因此给定任一门址后，种子相对于 Haar 坐标仍有 $O(D_T)$ 的盒偏差。

当转角容差为 $\theta=2r$ 时，合格种子落在续接圆的半径 $r$ 圆管内。置 $h=D_T^{1/3}$，将两个相位坐标划成边长 $h$ 的方格。以方格中心半径 $r-Ch$ 与 $r+Ch$ 的径向截面夹住实际圆管。至多有 $O((r+h)/h^2)$ 个方格具有非空截面，每个截面只含有界个数的径向区间。两侧夹逼的 Haar 概率差为 $O((r+h)h)$，盒误差同阶。故“至少一门合格”和“选中的门合格”的误差都为 $O((r+h)h)$。后者在每个门址的 Haar 概率为 $\sin^2 r$。在前一事件中，若 $r\to0$ 且 $r^6\log T\to\infty$，这一制备仍保留 Haar 概率的交叠三次项。 [条件盒偏差与圆管概率迁移](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300244489)
