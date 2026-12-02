# G.8.1 S 弧与外半圆的同耗时原生读数

## 同一个锐角地址区分同钟 S 弧与外半圆 {#ou-native-address-fifteen-s-arc}

`ARGUED` 取零–π S 弧和直径为一的上外半圆，从左向右以相同的正平面常速行进。S 弧由两个半直径的半圆组成，总长度和所用时间与外半圆相同。在 Hopf 图 $z=2u-1+2iw$ 中，取截面 $(1+jz)/\sqrt{1+|z|^2}$，相位在右侧作用，共同起点为 $(1-j)/\sqrt2$。对联络 $\operatorname{Im}(\bar z\,dz)/(1+|z|^2)$，中心反演保持该一形式，并在反转走向后互换 S 的两段，所以两积分相消。外半圆上 $z=e^{i\theta}$ 的 $\theta$ 从 $\pi$ 降至零，积分为 $-\pi/2$。故水平提升的终点为
$$
q_{\rm S}=(1+j)/\sqrt2,\qquad
q_{\rm O}=q_{\rm S}i=(i-k)/\sqrt2.
$$

对终点的新副本应用地址 $15$，左、右因子分别为 $a=(1-i+j+k)/2$ 与 $b=(1-i-j-k)/2$。Hamilton 乘法给出 $a q_{\rm S}\bar b=(j-k)/\sqrt2$ 和 $a q_{\rm O}\bar b=(1+i)/\sqrt2$。两步有符号重合量均为 $1/2$，且范数平方为二的整数代表直接通过该地址的分母四整除。施门前，固定有向读数 $H_i$ 在两个输入上同为 $-k$。施门后分别得到 $-i,+i$。同一个严格锐角地址由此产生长度为二的有向读数差。两次测量臂的对数重合耗时均为 $K\log2$，在到达之后把该耗时计入两路仍保持等时。原几何观测的时间区间截止于平面轨迹到达。

取参考方向 $j$ 与分析轴 $k$，有符号读数 $k\cdot(j\times H_i(aq\bar b))$ 在 S 弧上为 $+1$，在外半圆上为 $-1$。在另行标定的素数窗观测中，以该符号选择固定时滞 $s(2)$ 或 $s(-2)$。采用实际临界线频率且有限截断 $Q\ge4096$ 时，两路得分的均值间隙为 $R_Q(2)-R_Q(-2)\ge4c$。[有限高度素数二得分](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

### 共同相位下的同耗时双步 {#ou-native-s-arc-two-step-clock}

允许制备带有共同右相位 $h=e^{i\theta}$，比较 $q=q_{\rm S}h$ 与 $qi$，记 $\phi=2\theta$。任一原生地址的左右符号为 $\alpha,\beta$，其重合量为 $(1+\alpha\cdot X)/4$，其中 $X=q(\beta_i i+\beta_j j+\beta_k k)\bar q$。在 S 弧终点，其坐标为
$$
X=(\beta_j\sin\phi+\beta_k\cos\phi,\ \beta_j\cos\phi-\beta_k\sin\phi,\ -\beta_i).
$$
在外半圆终点，前两个坐标反号。故两重合量相等需要
$$
(\alpha_i\beta_j-\alpha_j\beta_k)\sin\phi
+(\alpha_i\beta_k+\alpha_j\beta_j)\cos\phi=0.
$$
两系数中恰有一个为零，另一个为 $\pm2$。当 $\sin\phi$ 和 $\cos\phi$ 都非零时，同一个原生地址无法使两条严格锐角步的耗时相等。

固定坤外卦，若 $|\sin\phi|\le|\cos\phi|$，依次执行 $(15,6)$，否则依次执行 $(5,3)$。首门记为 $G(q)=a q\bar b$。取 $G'(q)=a'q\bar b$，其中 $a'$ 把 $i,j$ 的符号反转，保留正 $k$ 符号，对应地址分别是 $10,30$。第二门 $G G' G^{-1}$ 的左因子为 $a a'\bar a$，故地址分别是 $6,3$，右因子仍是 $b$。由 $G$ 的正交性，第二步在 $G(q)$ 处的重合量等于 $G'$ 在 $q$ 处的重合量。两步重合量为 $(1+t)/2,(1-t)/2$，其中 $t$ 是可能带相反符号的 $\sin\phi$ 或 $\cos\phi$。另一终点的重合量次序相反。标定后的选择满足 $|t|\le1/\sqrt{2}$，故两步均严格锐角。两终点的总对数耗时相同，等于
$$
K\log\frac{4}{1-t^2}\in[2K\log 2,3K\log 2].
$$

双步输出为 $q\mapsto a a' q\overline{b^2}$，且 $\overline{b^2} i b^2=k$。两个输入相差右乘 $i$，这使 $H_k$ 反号，故固定 Hopf 读数互为反向。共同相位用于标定读数方向。有理射线可取整数代表 $X_0$，以 $16X_0$ 执行所选双步，使两次分母四除法均为整数。对一般相位，共用同一卦门字、耗时相等且产生有向横向分离，最少恰需两条地址。在 $\theta=0$ 时，上述单地址已经满足两项要求。
