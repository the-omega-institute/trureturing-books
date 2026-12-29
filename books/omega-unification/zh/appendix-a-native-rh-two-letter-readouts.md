# 原生两段词读数与轴向边界

## 钟与固有时有符号残差下的两段原始词边界 {#ou-rh-thin-native-primitive-two-letter-residual-boundary}

沿用[有符号残差约定](appendix-a-native-rh-primitive-shared-roll.md#ou-rh-thin-native-primitive-clock-time-response)，置 $s=x_0^2$。两段词关于归一目标长度残差的边界为
$$
\lambda_2(\kappa)=-\mu k-\frac{\mu^2}{K_b}\kappa,\qquad
K_b=\sqrt{m^2+\mu^2},\quad m=\frac1{\sqrt2},\quad \mu=m-\frac12 .
$$
零钟残差的截距及钟斜率分别为 $-0.61289899610391146\ldots$、$-0.05821453455810326\ldots$。固定 $\kappa$ 且 $\lambda>\lambda_2(\kappa)$ 时，充分短的正跨度下，两段路径不能同时满足两个残差。固定 $\lambda<\lambda_2(\kappa)$ 时有精确匹配，且最优完整原始读数半径为 $x_0^4$ 阶。

### 三次长度界与精确原始词实现

对直达重叠 $c=1-2s$ 的两段路径，把两段正重叠写为
$$
p=\sqrt c\,e^{\kappa s^2/2-sa},\qquad
q=\sqrt c\,e^{\kappa s^2/2+sa}.
$$
这精确给出有符号对数钟残差。由[两段长度比较](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-spin-gap)的严格凹性，匹配首项长度要求 $a\to0$。在平衡处，钟残差使每段归一平方弦长改变 $-\kappa s/4$，给两段三次长度带来 $-\mu^2\kappa/K_b$。平衡两段与目标两条外弧原有的三次长度相同，而目标中央弧另贡献 $\mu k x_0^3$。

物理高度轴倾斜对两段纵向增量产生相反的改变量，它们在平衡处的一阶长度贡献相消，且在 $a\to0$ 时一致成立。长度除以 $x_0$ 的首项展开为
$$
2\left[f\!\left(\frac{1+a}{2}\right)+f\!\left(\frac{1-a}{2}\right)\right]
=2K_b-Qa^2+O(a^4),\qquad
f(t)=\sqrt{\mu^2t+(m^2-\mu^2)t^2},\quad Q=\frac{\mu^4}{K_b^3}.
$$
所以在归一残差有界时，精确长度方程要求 $a=O(x_0)$。令 $a=\alpha x_0$，则 $\lambda=\lambda_2(\kappa)-Q\alpha^2+o(1)$。这排除边界以上的匹配，并在边界以下给出正根附近的严格长度夹逼。

夹逼内的两条弦可由与平衡种子相同的原始门实现。写空间种子为 $x_0(X,Y,Z)$，其中 $Y^2+Z^2=1$，两次原始旋转依次将其送到 $(Y,Z,X)$、$(X,-Y,-Z)$。对归一平方弦长 $t=(1-p)/(2s)$、$d=(1-q)/(2s)$，方程为
$$
X^2-XY=t+d-1,\qquad Z(X+Y)=d-t .
$$
取 $Y=\sqrt{1-Z^2}$，方程在 $X=Z=0$ 的雅可比可逆。公共标量坐标使顶点为单位点并固定直达重叠。保持端点与定向的挂载可使三角形的横向 Spin 与目标径向平面对齐。由严格夹逼和连续性，对每个充分短的正跨度可同时达到精确长度与精确钟。

### 边界两侧的读数半径

在边界以下，置 $\alpha^2=(\lambda_2(\kappa)-\lambda)/Q$。把两段重叠代入精确三重叠 Gram 公式，得到原始带权横向 Spin 的归一半径 $1/2+(1/2-\kappa/4-\alpha^2/4)s+o(s)$。目标的同单位横向半径为 $1/2+s/2+o(s)$，轴向 Spin 为 $(k/4+o(1))s^2$。共用探测器滚转时置 $g=|\kappa+\alpha^2|/4$、$z=k/4$。倍轴与有符号角点给出极限系数
$$
\lim_{x_0\to0}\frac{E_{\rm p}(x_0)}{x_0^4}
=
\begin{cases}
2z,&g\le z,\\
z+\sqrt{2g^2-z^2},&g\ge z .
\end{cases}
$$
把两个横向方向对齐即可达到该系数。两个带权 Spin 在 $x_0^4$ 阶才出现差异，故偶差为更高阶。先前对三段以上词的首项 Spin 障碍仍成立，因为 $O(x_0^4)$ 对数钟残差保持极限钟方程和低门耗退化约化。故更长词在 $x_0^4$ 阶不能竞争。

在边界以上，两段词排除后沿用[四段词首项包络](appendix-a-native-rh-clock-lifts.md#ou-rh-thin-native-primitive-seven-leg-global)。这些残差尺度保持更长词的首项钟与长度约束，四段见证由其单根钟与长度方程延拓到精确残差。于是 $x_0^2$ 单位下的首项系数是 $0.635578860959065\ldots$。复算核对平衡两段的边界偏移，并在可行侧解出精确原始种子和长度方程，覆盖 $g=z$ 的两侧。
