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

## 等时正交回返的有理同址读数 {#ou-actual-rational-common-address}

`ARGUED` 取实际圆弧体上等端点、等时长和等回返主角的一次、两次正交路线，用同一条返回路径闭合。沿高斯球的切平面输运给出相同的实际 Levi–Civita 回返。选定端点决定的轴 $k$ 和同一个定向标架，正实部的旋量为 $q_j=w+v_j$。两者的虚部范数均为 $r$，并且 $v_2\cdot k=0$，$|v_3\cdot k|=a$，其中 $a^2=1/95626$。 [实际等时路线与有符号回返](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)

令 $\alpha=i+j+k$。地址 $30030$ 作用为 $Gq=gq\bar g$，其中 $g=(1+\alpha)/2$。它按 $i\to j\to k\to i$ 循环置换虚部坐标，故对整数旋量执行时分母四恰能整除。其重叠为 $1-(3r^2-(\alpha\cdot v)^2)/2$。可对两次制备一起绕 $k$ 转动同一角度，使 $\alpha\cdot v_3=\epsilon\alpha\cdot v_2$，其中 $\epsilon=\pm1$。记两个横向投影为 $u_2,u_3$。选取使 $|u_3-\epsilon u_2|$ 较大的符号，则其平方至少为 $2r^2-a^2>a^2$。绕 $k$ 转动时，$(i+j)\cdot(u_3-\epsilon u_2)$ 的振幅大于 $a$，所以它能抵消 $v_3\cdot k$。两次重叠完全相同，且属于 $[1-3r^2/2,1-r^2/2]\subset(0,1)$。加上该地址的相同对数费用仍保留时长相等。

地址后的轴向读数 $i\cdot H_i(Gq)$ 等于 $k\cdot H_k(q)=w^2-r^2+2(v\cdot k)^2$。用共同阈值 $w^2-r^2+a^2$ 居中，所得两个符号读数为 $-a^2,+a^2$。这也可用两探针能量表达。对单位探针 $e$ 有 $|qe\bar q-e|^2=4(r^2-(v\cdot e)^2)$，故探针 $i,j$ 的总位移能量差为 $4a^2=2/47813$。三正交探针的总能量都是 $8r^2$，与回返轴的朝向无关。

### 保持精确同址成本的有理制备 {#ou-actual-rational-common-address-cayley}

设 $P(v)=\alpha(\alpha\cdot v)/3$，$E=\alpha^\perp$。两虚部在 $E$ 上的投影等长，有一个定向平面旋转 $R$ 把第一个投影送到第二个。对有理 $\tau$，令 $Jv=\alpha\times v$ 并用 $[(1-3\tau^2)I+2\tau J]/(1+3\tau^2)$ 在 $E$ 上逼近 $R$。这个有理 Cayley 族在旋转圆上稠密。先用球极坐标的有理参数把 $q_2$ 逼近为单位旋量 $w'+u$，再取第二个旋量 $w'+R_\tau(I-P)u+\epsilon Pu$。两个制备具有相同实部、相同范数和相同的 $(\alpha\cdot v)^2$，所以同址重叠严格相等。Hopf 读数在单位球上是 $2$-Lipschitz 的。把两个制备的逼近误差都控制在 $a^2/4$ 以内，原阈值两侧仍至少有 $a^2/2$ 的余量。

两个有理制备清除分母后即可执行整数地址。实际路线的回返先确定目标旋量，再由有理制备重现其有符号读数。把该比特用作独立素数窗口的两个滞后选择，有限高度 $Q\ge4096$ 的均值间隔至少为 $4c$，其中 $c$ 是已给出的窗口斜率下界。 [临界线频率的有限高度素数窗口](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)
