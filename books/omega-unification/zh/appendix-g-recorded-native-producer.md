# 原生投影的相位生产与完整原律接口

[原生操作与有限编译](appendix-g-recorded-native-primitives.md#recorded-native-section-1)及[完整协议与账本](appendix-g-recorded-native-protocol.md#recorded-native-section-5)已给出带记录、固定输出且归还联合私有态的条件信道。
本页以 `ARGUED / MODEL` 身份，将其接入[固定环生产者](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-controlled-projector-copy)的不变曲线、条目和消费者，展开坐标／半径域、评分与极限；
式号承接前两页。

## 9. 接回固定环相位生产者

<a id="recorded-native-section-9"></a>

### 9.1 精确保留信道、时间次序与两次遍历

<a id="recorded-native-section-9-1"></a>

将 (4) 的粗记录迹掉，并将任意输入写成控制块，得

<a id="recorded-native-equation-46"></a>

$$
 \Phi_P\begin{pmatrix}D_{00}&D_{01}\\D_{10}&D_{11}\end{pmatrix}
 =\begin{pmatrix}
 D_{00}&D_{01}P\\PD_{10}&PD_{11}P+QD_{11}Q
 \end{pmatrix}.                                    \tag{46}
$$

因为 $A_P=\Pi_0\otimes I+\Pi_1\otimes P$、$B_P=\Pi_1\otimes Q$，直接块乘法证明每一项，无须限制输入。
特别是 $D_{01}P,PD_{10}$ 保有所指相位，没有额外测量 $C$。

对 $N$ 个采样，置 $A_{a,0}=P_a,A_{a,1}=Q_a$，并记

<a id="recorded-native-equation-47"></a>

$$
 K_e=A_{N,e_N}\cdots A_{1,e_1},\quad
 K=K_{0^N},\quad \Lambda(D)=\sum_e K_eDK_e^\dagger.             \tag{47}
$$

最早动作在右。
先对最后二元指标求和，使用 $P_a^2+Q_a^2=I$，再归纳得 $\sum_eK_e^\dagger K_e=I$。
带记录 $CS_0$ 仪器中，粗记录字 $e$ 的 Kraus 算子为相应 $A_{P_a},B_{P_a}$ 的乘积；
闲置控制部分仅在 $e=0^N$ 时存续，活动部分为 $K_e$。
迹掉粗记录字得到

<a id="recorded-native-equation-48"></a>

$$
 \begin{pmatrix}
 D_{00}&D_{01}K^\dagger\\KD_{10}&\Lambda(D_{11})
 \end{pmatrix}.                                    \tag{48}
$$

这与生产者新鲜旗标构造的保留信道完全相同。
当前记录式仪器不以未测的相干旗标扩张为输出；
其退相干旗标记录是合适的理想粗扩张。
旧旗标可在后续动作前丢弃／退相干，恰因后续操作从不作用于它们。
(48) 和第 6 节旁观论证保证任意完整有限字均可采用这一约化信道替换。

原骨架每环仍分别执行三个地址 $30$，其 $L=g_1$、$H_{30}(q)=LqL$、顶点 $1,L^2,L^4,1$，三条有向最短弧各长 $2\pi/3$。
它们拼成 $q(s)=e^{sv}$，不是端点间的常值弧。
连接 $\langle q^{-1}dq,i\rangle=1/\sqrt3$ 积分为 $J$；
原始字恒等，而保留的水平载体会是 $e^{-imJi}$。
本构造不将原始端点改作水平载体，而沿不变采样序列 (3) 实现 (46)。
$P(s)$ 的布洛赫向量转过 $2s$，所以 $[0,2\pi]$ 包含投影圆的**两次**遍历，且 $R(2\pi)=I$。

将 $C$ 初始化为 $|+\rangle$、$S_0$ 初始化为 $P_0$；
各自重置后施加 $g_1$ 即导出这两种制备。
令 $|\psi(s)\rangle=R(s)|+\rangle$。
因为 $G^2=I$、$\langle+|G|+\rangle=1/\sqrt3$，

<a id="recorded-native-equation-49"></a>

$$
 f=\langle\psi(s+h)|\psi(s)\rangle
           =\cos h+i\sin h/\sqrt3,
 \quad KP_0=f^{mM}P_0,
 \quad z_{m,M}=f^{mM}.                              \tag{49}
$$

这是逐次相乘相邻秩一投影所得，每个整环末端提升均为 $|\psi(2\pi)\rangle=|+\rangle$。
理想探针为

<a id="recorded-native-equation-50"></a>

$$
 \rho_C(m,M)=\tfrac12\begin{pmatrix}1&\bar z_{m,M}\\z_{m,M}&1\end{pmatrix},
 \quad \operatorname{Tr}(\rho_CX)+i\operatorname{Tr}(\rho_CY)=z_{m,M}.       \tag{50}
$$

活动臂未读捏合将布洛赫向量投到新轴上，相邻轴内积为 $k_M=1-(4/3)\sin^2h$。
故 $\Lambda(P_0)=(I+k_M^{mM}X)/2$；
联合四个控制块精确为 $P_0/2,\bar zP_0/2,zP_0/2,\Lambda(P_0)/2$。
因此本结果在来源可达的混合联合态上也匹配，不止匹配探针边缘。

对 $m>0,M\ge3$，

<a id="recorded-native-equation-51"></a>

$$
 |z_{m,M}|^2=[1-(2/3)\sin^2h]^{mM}<1.               \tag{51}
$$

造成模长损失的全部历史均保留。
$m=0$ 取空乘积，$z=1$，不调用目标操作。
$M=1,2$ 只采到 $P_0$，同样给 $z=1$；
这些混叠不是精细采样近似。
反转时间方向将 $z$ 共轭。
本方向沿用原定义，趋于 $e^{imJ}$；
没有完整姿态转换器 $K(q)=H_{30}H_1(q)$，探针相位也不加倍。
旧转换器作用于已有完整载体会给 $2mJ$，属于另一来源合同。

取均值 $a=1/\sqrt3$、方差 $2/3$ 的符号变量，由中心化估计 $|e^{ix}-1-ix|\le x^2/2$ 得 $|f-e^{iah}|\le h^2/3$。
它只是标量 $f$ 的代数表示，不是装置随机性。
对模至多一的因子作伸缩得

<a id="recorded-native-equation-52"></a>

$$
 |z_{m,M}-e^{imJ}|\le\min(2,4\pi^2m/(3M)),
 \quad D(\rho_C(m,M),\tau_{mJ})=\tfrac12|z_{m,M}-e^{imJ}|.       \tag{52}
$$

最后的迹距离等号由赤道二阶矩阵差的对角化得到。

### 9.2 有限选择器、坐标误差与半径裕量

<a id="recorded-native-section-9-2"></a>

条目仍为原来带符号的解析标签，连同其重数标记，不重新抽取。
目标解码为

<a id="recorded-native-equation-53"></a>

$$
 z(\gamma)=\frac{\gamma^2-1/4+i\gamma}{\gamma^2+1/4}=e^{i\theta_o},
 \quad |z'(\gamma)|=\frac{1}{\gamma^2+1/4}\le4.                   \tag{53}
$$

负 $\gamma$ 将目标共轭；
零处连续值为 $-1$，两个无穷高方向的极限都为 $1$。
这些是圆周值，没有主辐角跳跃。

选择器容差为 $0<\varepsilon\le1$ 时，假设有限输入给出有理转数 $\widehat y$，满足 $d_{\mathbb T}(\widehat y,\theta_o/(2\pi))\le\varepsilon/32$。
从 $(D,F)=(1,0)$ 开始迭代

$$
 (D,F)\leftarrow(2D+3F,D+2F)
$$

到首次 $D\ge8/\varepsilon$。
不变量 $D^2-3F^2=1$ 给 $\gcd(D,F)=1$；
第一步后 $1/2\le F/D<1/\sqrt3$，相邻 $D$ 比小于四。
因此

<a id="recorded-native-equation-54"></a>

$$
 8/\varepsilon\le D<32/\varepsilon,\qquad
 0<1/\sqrt3-F/D
 =\frac{1}{\sqrt3 D(D+\sqrt3 F)}<\frac{1}{3D^2}.                    \tag{54}
$$

将有理 $D\widehat y$ 舍入至最近整数 $k$，每次半整数平局均取较小整数，模 $D$ 化，再以欧几里得算法解 $mF\equiv k\pmod D$，取 $0\le m<D$。
舍入误差至多 $1/(2D)$ 转，近似项小于 $1/(3D)$ 转，故

<a id="recorded-native-equation-55"></a>

$$
 d_{\rm ang}(mJ,\theta_o)<5\pi/(3D)+\pi\varepsilon/16
                \le13\pi\varepsilon/48<\varepsilon.            \tag{55}
$$

此规则只作用于有理代理，不判断精确目标相位的不可判定边界等号。
将 $\widehat y$ 加一个整数，舍入整数就加其 $D$ 倍，即使负半整数平局也如此，故余数不变。
允许 $m=0$，可精确给零角目标；
正 $m/\sqrt3$ 不可能为整数。
不由此断言零容差或其他目标的有限精确命中。

坐标设计 $0<E\le1$ 保留来源的参数

<a id="recorded-native-equation-56"></a>

$$
 \varepsilon=E/3,\quad B_E=\lceil96/E\rceil,\quad
 M_E=\left\lceil4(22/7)^2B_E/E\right\rceil.                    \tag{56}
$$

选择器给 $m<B_E$；
(52) 与 $\pi<22/7$ 给网格误差小于 $E/3$，(55) 给选择误差小于 $E/3$。
一般地，实际输出到精确字的距离 $d_{\rm out}$ 使横向坐标至多改变 $2d_{\rm out}$：沿横向差方向测试范数一可观测量 $\cos u\,X+\sin u\,Y$，再用迹对偶性。
因此

<a id="recorded-native-equation-57"></a>

$$
 |\widehat z-e^{i\theta_o}|
 \le\min(2,\varepsilon+4\pi^2m/(3M_E)+2d_{\rm out}).            \tag{57}
$$

原生协议给出的 $d_{\rm out}$ 包括中止及联合返回态。
若要求总坐标误差至多 $E$，一个简单分配是将 (56) 的参数改用 $E/2$，并要求原生／初始化／对齐合计 $d_{\rm out}\le E/4$。
这保留来源坐标定义域，只显式预留精度裕量。

与来源逐步误差账比较，联合初始化误差 $d_0$、最终对齐误差 $d_f$ 和联合原生步误差 $e_a$ 给 $d_{\rm out}\le d_0+\sum_ae_a+d_f$。
来源对重置、相位固定酉和采样扰动采用的 $r+\nu+2d_P$ 是另一种充分逐步分解。
这里以已证明的带记录联合信道替换该分解，没有再加入不受控制的活动臂相位。
初始重置／制备和对齐误差均纳入，不能从平均边缘校准推得。

模长／辐角分离结论也保持原定义域。
对 $M\ge8$，令 $h=2\pi/M$、$a=1/\sqrt3$。
连续辐角 $\alpha(u)=\arctan(a\tan u)$，$0\le u\le h\le\pi/4$，满足

$$
 0\le\alpha'(u)-a
 =\frac{(2a/3)\sin^2u}{1-(2/3)\sin^2u}
 \le a\sin^2u\le au^2.
$$

分母至少 $2/3$。
积分并用 (49)，得到实提升 $\Phi=mM\alpha(h)$，以及

<a id="recorded-native-equation-58"></a>

$$
 r=|z|=[1-(2/3)\sin^2h]^{mM/2}>0,
 \quad 0\le1-r\le\frac{4\pi^2m}{3M},
 \quad 0\le\Phi-mJ\le \frac{8\pi^3m}{3\sqrt3 M^2}.              \tag{58}
$$

模长界在 $m>0$ 时取 $s=mM/2\ge1$、$x=(2/3)\sin^2h$，用 $(1-x)^s-(1-sx)=s\int_0^x[1-(1-u)^{s-1}]du\ge0$。
$m=0$ 时各误差为零，$r=1$。
这同时证明内部及边界公式；
圆周距离处理辐角切口。

具体保留来源常数与共同网格。
对有理 $0<\delta_\phi\le1$、$0<r_*<1$、$0<\eta\le1-r_*$，置

<a id="recorded-native-equation-59"></a>

$$
\begin{aligned}
 p_c&=22/7,\quad R_c=4p_c^2/3,\quad C_c=8p_c^3/3,\\
 \sigma&=\delta_\phi/2,\quad B_\phi=\lceil64/\delta_\phi\rceil,\\
 M_\phi&=\lceil R_cB_\phi/\eta\rceil,\quad Q_\phi=B_\phi M_\phi.
\end{aligned} \tag{59}
$$

误差至多 $\delta_\phi/64=\sigma/32$ 的转数证书与 (54)、(55) 给 $m<B_\phi$，选择误差严格小于 $\sigma$。
由于 $M_\phi>8$，(58) 给

$$
 1-r<R_cB_\phi/M_\phi\le\eta,
$$

<a id="recorded-native-equation-60"></a>

$$
 0\le\Phi-mJ<C_cB_\phi/M_\phi^2
 \le \frac{C_c\eta^2}{R_c^2B_\phi}
 =\frac{3\eta^2}{2p_c B_\phi}
 \le\frac{3\delta_\phi}{128p_c}<\delta_\phi/2.                   \tag{60}
$$

所以 $r>r_*$、角误差严格小于 $\delta_\phi$，并且

<a id="recorded-native-equation-61"></a>

$$
 mM_\phi<Q_\phi\le(4225R_c/\eta+65)\delta_\phi^{-2}.           \tag{61}
$$

这里 $B_\phi\le65/\delta_\phi$、$M_\phi<R_cB_\phi/\eta+1$ 直接证明 (61)。
这些界对依赖精度而选取的整数 $m$ 一致成立，没有错误地固定它再取极限。

对**实际**有限原生输出，若要求下界 $0<r_*<1$、角容差 $0<\delta\le1$，须预留裕量。
将 (59) 的来源角容差取为 $\delta/2$，设计下界取 $r_d=(1+r_*)/2$，$\eta=(1-r_*)/2$，并要求

<a id="recorded-native-equation-62"></a>

$$
 d_{\rm out}\le\min((1-r_*)/16,\ r_d\delta/16).                \tag{62}
$$

则 $|\widehat z-z|\le2d_{\rm out}$、$|\widehat z|>r_*$，且 $z$ 至 $\widehat z$ 的直线段模至少 $r_d/2$。
沿段积分辐角导数，附加角误差至多 $2|\widehat z-z|/r_d\le4d_{\rm out}/r_d\le\delta/4$，与来源严格 $\delta/2$ 合计严格小于 $\delta$。
实数下界／容差可先以严格位于允许域内的有理设计界替代。
本论证不覆盖下界 0 或 1、零角容差及混叠 $M=1,2$。
$3\le M<8$ 仍满足 (49)—(52)，不具有 (58) 的辐角提升证书。

固定小于一的下界时，(61) 是充分的二次**目标调用**界，不是二次原生字母界；
(39) 和编译器可能大得多。
若 $1-r_*$ 随 $\delta$ 缩小，常数就不固定。
近纯坐标访问仍使用来源 (56) 的三次充分目标调用调度。
这里不推出最优性比较或有限精确纯相位制备。

### 9.3 有限经典输入、名称程序执行与实际标架对齐

<a id="recorded-native-section-9-3"></a>

原生结论的输入是**有限**采样调度。
采样表依赖 $M$ 而不依赖条目；
条目只选择 $m$。
精确目标高度不是不计费的经典谕示。
使用既有条目读取器有以下两种精确方式，不增加无界高度上的一致结论。

- 输入提供有限带符号高度证书：有理 $\widehat\gamma$ 及与保留原条目绑定的数学前提 $|\widehat\gamma-\gamma_o|\le u$。
  其有限编码由 $\ell_{\rm in}$ 读取并计费。
  该来源证书的有效性是假设，不由标签或 RH 推出。
- 若调用名称程序生成证书，须指定程序、请求精度 $r$，以及控制全部位执行、输出和证书检查的可计算整数上界 $B_{\rm name}(o,r)$，另给存储界。
  名称合同保证在这些界内返回正确带符号证书。
  至多执行所给步数并计费，包含解码／验证器和最终清理。
  任意实数表达式字符串或可能不终止的程序不具有此合同。
  本论证不提供无界高度上的统一 $B_{\rm name}$，原生端口结论也不依赖这种统一界。

有限名称调用列表的上限相加。
只用第一种方式时不执行名称程序。
原始无界条目分布上，量子原生计数可由 $m<B_E$ 或 $m<B_\phi$ 一致控制；
但包含输入获取的统一**实际时钟**只有在提供一致名称／读取／选择上界后才能断言。
否则 (43)、(44) 是声明名称合同下逐名称有限上界函数。
这保持了来源的条目读取边界，同时支付实际执行和清理；
不声称形式零点纵标或 RH 自动提供可操作高度读取器。

有限转数计算及算术界如下。
有理代理 $\widehat\gamma\ne0$ 时，置 $x=1/(2\widehat\gamma)$，以

$$
 S_B(x)=\sum_{a=0}^B(-1)^a\frac{x^{2a+1}}{2a+1},\quad
 B=\lceil128/\varepsilon\rceil.
$$

逼近 $\arctan x$。
$|x|>1$ 时用 $\arctan x=\operatorname{sgn}(x)\pi/2-\arctan(1/x)$，$|x|\le1$ 时直接用所示和。
令 $\widehat\pi=4S_B(1)>3$，在恒等式中代入，角度加倍，返回 $\widehat y=\widehat\theta/(2\widehat\pi)$；
代理为零时返回 $\widehat y=1/2$。
所有比较都是有理比较。
交错余项至多 $1/(2B+3)$；
(53) 的带符号高度误差使圆周角误差至多为高度误差四倍。
由此代理角误差至多 $3\varepsilon/128$、$|\widehat\pi-\pi|\le\varepsilon/64$，有理转数的角误差至多 $\varepsilon/32+\varepsilon/48=5\varepsilon/96<\varepsilon/8$。
这里用 $|\theta|\le\pi<4$、$\widehat\pi>3$；
后一下界对奇数部分和由 $S_7(1)>3/4$ 得到，偶数部分和更大。
零代理直接在圆周上处理。
这完整保留来源有限算法及符号约定。

以算法容差 $\varepsilon/2$、带符号高度误差至多 $\varepsilon/64$ 执行，总角误差至多 $\varepsilon/8$，转数误差因此小于 (54) 所需 $\varepsilon/32$。
对 (59)，改用容差 $\delta_\phi/4$、高度误差至多 $\delta_\phi/128$；
高度与算术贡献各至多 $\delta_\phi/32$ 弧度，总转数误差至多 $\delta_\phi/64$。
这里的 $2\pi$ 换算只用 $\pi>3$，不作未经证明的精确有理相位比较。

显式算术计费如下：若代理编码长度为 $b$，置

<a id="recorded-native-equation-63"></a>

$$
 B_t=100(B+2)^3[b+\ell(B+2)+1],\qquad
 C_t=1000(B+2)(B_t+1)^3.                            \tag{63}
$$

两个交错和的幂递推及分母乘积至多用 $20(B+2)$ 次有理运算。
幂和奇分母的位长之和小于 $10(B+2)^2[b+\ell(B+2)+1]$；
最终除法和固定数目的乘积落在 $B_t$ 内。
(40) 使用的长算术界给出 (63)，富余因子覆盖输入解码、$|x|>1$ 分支、比较、输出及清理。
Pell 选择取 (54) 的首次越阈 $D$，置

<a id="recorded-native-equation-64"></a>

$$
 b_s=10(D+1)[B_t+\ell(D+1)+1],\qquad
 C_s=1000(D+1)(b_s+1)^3.                            \tag{64}
$$

递推步及欧几里得除法各少于 $D+1$ 次，因为正整数余数严格下降。
无需尖锐扩展欧几里得界，其系数递推每步至多乘 $D+1$，给系数位长至多 $(D+1)\ell(D+1)$。
因此有理舍入、模化和回代落在 $b_s$ 位及少于 $100(D+1)$ 次有理／整数运算内。
(63)、(64) 支付严格搜索、取较小整数的平局及最终控制器清除。
若这些操作实际执行而非作为有限输入提供，须将 (43)、(44) 的 $C_{\rm cl}$ 换成 $C_{\rm cl}+B_{\rm name}+C_t+C_s$，并加其有界存储／保持。
有限列表用和；
确定表可复用，但不抹去初始费用。

若生产者用四元数 $(i,j,k)$ 轴，原消费者用 $X_{\rm con}=k,Y_{\rm con}=j,Z_{\rm con}=-i$，还可给出显式原生对齐。
对探针施加

<a id="recorded-native-equation-65"></a>

$$
 E_y=S_cE_xS_c^\dagger=e^{i\pi Y/4}.                \tag{65}
$$

它把布洛赫 $X$ 送到 $Z$，保持 $Y$，把 $Z$ 送到 $-X$；
故消费者标架内的横向坐标正是 (50) 的两个数。
(65) 使用第 3 节已证明的三次 Clifford 注入；
$S_c^\dagger=ZS_c$，另加一个原生 $Z$ 门字。
这是固定对齐，不是连续转动原语。

对齐容差 $0<a\le1$ 时，分配三个 CNOT 资源、三个 $Y+$ 标准态、31 个私有端口及一个传回固定探针地址的最终 Bell 对。
每个资源／对槽至多尝试 $R_a=\lceil64/a\rceil$ 次。
由 (27)，四槽任一耗尽的概率小于 $a$。
成功时精确实现 (65)，辅助历史与输入无关；
中止时重置固定探针，保留日志并归还全部私有态。
信号和所有旧记录为旁观系统。
与 (31)—(37) 相同的证明在没有投影扰动或游走时给半 diamond 误差至多 $a$。
直接求和第 7.1 节表得

<a id="recorded-native-equation-66"></a>

$$
 N_g^{\rm al}=104R_a+133,\qquad
 N_s^{\rm al}=26R_a+27,\qquad
 N_r^{\rm al}=56R_a+89.                             \tag{66}
$$

离线字母为 $3\cdot32+8=104$，在线为 $3\cdot24+3\cdot15+4+12=133$；
离线测试为 $3\cdot8+2=26$，在线为 $3\cdot6+3\cdot2+3=27$；
离线替换为 $3\cdot16+8=56$，在线为 $3\cdot4+3\cdot4+2$ 再加私有初始化／清理及中止的 $2\cdot31+1$，合计 89。
经典控制用 (41)、(42)，代入这些计数、$G_0=Y_0=3,A=H=K=M_{\rm tab}=0$、$R_0=R_a$，并省略编译器；
公式多留的第二对计数器只是超额分配。
这一单独支付的对齐及两次初始重置、两个 $g_1$ 字母，使生产者标架／初始化明确。
若端口已声明绑定消费者标架，可省略对齐。

### 9.4 重复副本、完整原律评分与极限

<a id="recorded-native-section-9-4"></a>

每次制备在已知初始化后执行 (3) 的原生字，按需对齐，保留全部粗记录和辅助记录，在消费者隐藏旋子之前交付固定探针输出。
信号输出随后可重置，另计一次替换；
或永久丢弃，不再反馈。
每份副本须分配新的保留探针输出，或先消费前一输出再复用其物理端口。
保留 $j$ 个探针需要 $j$ 个输出端口及保持费用，位于私有计数之外；
不能免费复用一个未知输出。

原始条目律上的一致性可以安排为不留下与条目相关的私有表。
固定设计容差，取 $H_{\max}=B_EM_E$ 或 $H_{\max}=Q_\phi$，以 $d=e_0/(8H_{\max})$ 编译共同采样表，按此上时域分配上限／存储。
只执行实际前 $mM$ 个目标步，未用资源重置，未用记录位填跳过标记。
$m=0$ 可完全绕过原生字及其工厂，同一上分配仍有效。
(32)、(36) 使用 $H\le H_{\max}$，故给相同一致误差。
ROM／表及私有分配此时对每个条目都是相同常量；
解码的 $m$、高度代理及全部工作副本在复制保留经典输出后清除，避免保留与条目相关的私有参考。
若对有限列表分别编译，则将全部常量表列入初始及返回就绪态，并支付有限预处理／存储。

对保留的经典条目寄存器，即使与其他旁观系统相关，完整理想辅助扩张仍是其原条目块上 (5) 的直和，历史律为条件 $\pi_o(a)$，原寄存器不变。
输入独立性条件于该经典设计选择：它针对各块内任意量子 $CS_0F$ 输入，不声称日志长度独立于已知所选 $m$。
因为经典块迹范数相加，逐块一致半 diamond 界以同常数控制相应 cq 信道；
可数标签由有限部分和及迹范数极限处理。
没有预授名称程序选择的相干叠加控制。
独立的固定调度结论仍允许任意未触及旁观系统，包括相干旁观系统。

在乘积初始系统和独立新鲜环境上重复上述制备，使用同一原条目与只读编译表。
调用间共享控制器就绪态无妨，因为第 5.4 节将其联合精确归还，且测得制备状态不允许重抽条目或拒绝整批。
每次运行都是固定局部 CPTP 制备映射；
因此条件于条目和声明固定经典校准变量，实际输出连同记录恰为各映射输出的张量积。
设计相同时，实际探针态特别为 $\widehat\rho_o^{\otimes j}$。
这是重复制备已知过程，不是克隆。
若只有到理想乘积的联合误差证书，则改用下面的联合范数估计；
正确边缘不足以证明乘积断言。

共享经典校准值 $v$ 若随机，得到的是条件乘积 $\bigotimes_\ell\widehat\rho_{o,j,\ell,v}$。
定义 $h_j(o,v)=\operatorname{Re}\prod_\ell z_{o,j,\ell,v}$，再在 (70)、(75) 中取 $h_j(o)=\mathbb E_vh_j(o,v)$。
每个声明校准分支上的一致坐标证书在平均后仍证明 (71)、(72)。
一般而言，$h_j(o)$ 不等于平均坐标的乘积。
未重置的共享量子参考应由联合证书约束，不适用这个经典条件化论证。

这些参数具体沿用[有限 Fejér 估计器](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fejer-estimator)：宽度 $b>0$，$A_{\rm law}=b/Z_b(0)$，其中 $Z_b(0)=\sum_o b/(b^2+\gamma_o^2)$；
令 $\Delta_b=b^2-1/4$，则 $a_0=n+2\Delta_b$、$a_j=2(n-j)$（$1\le j<n$）、$a_n=-2\Delta_b$，$I_n=\{j\in\{1,\ldots,n\}:a_j\ne0\}$，$c=g_ta_0/(2A_{\rm law})$。
这里 $\Delta_b$ 只是该来源中 $\delta$ 的改名，用来区别本页角容差。
同一节的固定探测器计算给 $g_1=0$，每个有限 $t\ge2$ 均满足 $0<g_t<1/4$；
其显式 $g_t$、标签、效应与公平平局的推导仍由所引同一合同提供。

结论应用于以下精确来源／消费者接口。
其有限参数 $n,b,t,A_{\rm law}$、系数 $a_0,a_j$、中心 $c$、路线因子 $g_t$ 与有限活跃集 $I_n$ 均沿用既有定义。
特别地，$n,t$ 为正整数，$A_{\rm law}>0$；
$b$ 保持原来源及归一化律 (68) 的定义域，原生编译不扩大算术域。
$A_{\rm law}$ 表示来源的 $A$，以区别 (26) 的资源态预算 $A$。
当 $t\ge2$ 且活跃集非空时，保留

<a id="recorded-native-equation-67"></a>

$$
 v_j=2^{1-j},\quad T_n=\sum_{j\in I_n}|a_j|/v_j,\quad
 w_j=|a_j|/(v_jT_n),\quad L_n=\sum_{j\in I_n}j|a_j|.           \tag{67}
$$

原条目质量精确为

<a id="recorded-native-equation-68"></a>

$$
 p_o=A_{\rm law}/(b^2+\gamma_o^2),\qquad \sum_op_o=1,           \tag{68}
$$

带符号条目及重数标签分别保留。
归一化和算术解释为来源假设，不由原生门综合推出。
批内持续条目标记保留。
偶子集选择器保持原符号并选一个切向；
整批共享一个独立八分区旋子。
$H_{\rm fin}$ 探测器、完整原标签、公平核平局、等路线先验，以及猜测**之后**才与路线真值比较，全部保持。
任何原生辅助记录或中止状态都不改变这些规则。

对横向坐标为 $z_{o,j,\ell}$ 的乘积输入，来源消费者响应为

<a id="recorded-native-equation-69"></a>

$$
 h_j(o)=\operatorname{Re}\prod_{\ell=1}^jz_{o,j,\ell},\quad
 X_{\rm p}=c+\frac{T_n\operatorname{sgn}(a_J)}{2A_{\rm law}}(U-1/2)
       \in\{c-T_n/(4A_{\rm law}),c+T_n/(4A_{\rm law})\},       \tag{69}
$$

<a id="recorded-native-equation-70"></a>

$$
 \mathbb E[X_{\rm p}\mid o]
 =\frac{g_t}{2A_{\rm law}}\left(a_0+\sum_{j\in I_n}a_jh_j(o)\right).        \tag{70}
$$

(67)—(70) 正是[固定环生产者](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-controlled-projector-copy)与[有限李系数消费者](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-preparation-precision)的既有合同；
原生结果供应其制备前提，不从 STP 通用性推断新探测器或评分算法。
以后实现同一消费者也可直接使用此合同：它在返回输出及原记录上是 CPTP 后续过程，故 (37) 控制其**整个**结果律，无需检查内部实现。
原有物理制备、抽样、读出、算术、路由及评分费用仍须分别支付，不被原生账本替代。

合同的乘积／选择器部分有直接的全输入计算。
对每个偶子集 $E\subseteq\{1,\ldots,j\}$，在成员上测 $Y$、补集上测 $X$，相乘 $j$ 个符号及校正 $(-1)^{|E|/2}$，以所得符号作原切向选择。
用 $j-1$ 个公平位并以其奇偶为末成员位，均匀生成偶子集；
$j=1$ 时只有唯一空选择。
恰有 $2^{j-1}$ 个子集。
在乘积输入上，平均符号为

$$
 \frac{1}{2^{j-1}}\sum_{|E|\ {\rm even}}(-1)^{|E|/2}
       \prod_{\ell\notin E}x_\ell\prod_{\ell\in E}y_\ell
 =2^{1-j}\operatorname{Re}\prod_{\ell=1}^j(x_\ell+i y_\ell)
 =v_jh_j.
$$

这推导 (67) 的可见度、$j$ 次局部读出及 $j-1$ 个选择位，无须预设输入纯或精确位于赤道。
共享旋子与路线探测器将原响应用于该符号，其既定增益／基线恰为 (70)，平局公平性和比较次序相同。
相关输入下，相应偶子集算子是范数一泡利乘积的平均，范数至多一；
这也直接说明应保留联合迹距离误差，而非相乘边缘期望。
来源关于两个收益端点均发生的断言使用其不变路线／探测器合同；
仅有制备接近不能证明任意其他探测器的非退化性。

这一接口的数学后果无需再引来源定理。
令 $C_j(o)=\cos(j\theta_o)$。
若每份制备均有一致坐标证书 $|z_{o,j,\ell}-e^{i\theta_o}|\le E$，且 $|z_{o,j,\ell}|\le1$，伸缩 $j$ 个因子给

<a id="recorded-native-equation-71"></a>

$$
 |h_j(o)-C_j(o)|\le\min(2,jE).                     \tag{71}
$$

严格按 (68) 积分 (70)，并以原相位恒等式定义不变理想来源值

$$
 \lambda_n=\frac{1}{2A_{\rm law}}\left(a_0+
       \sum_{j\in I_n}a_j\sum_op_oC_j(o)\right),
$$

得到

<a id="recorded-native-equation-72"></a>

$$
 \left|\mathbb EX_{\rm p}/g_t-\lambda_n\right|
            \le \frac{L_nE}{2A_{\rm law}}.            \tag{72}
$$

这里除法要求来源域 $g_t\ne0$，具体为 $t\ge2$。
由 (69) 精确得到

<a id="recorded-native-equation-73"></a>

$$
 \operatorname{Var}X_{\rm p}=\frac{T_n^2}{16A_{\rm law}^2}
                              -(\mathbb EX_{\rm p}-c)^2.        \tag{73}
$$

因为每个端点的 $(X_{\rm p}-c)^2$ 都为同一常数，展开期望即可。
方差上界取等当且仅当 $\mathbb EX_{\rm p}=c$；
反向代入亦即给等号。
在来源的乘积／坐标假设下，其非退化端点概率保持；
即使一个端点退化，(73) 本身仍真。
中止运行照样通过不变消费者取得两个字面收益之一，实际制备坐标将其计入 (70)，不删除它们或改给零评分。

对 $k$ 个相互独立的完整批次，(72)、(73) 给样本均值除以 $g_t$ 后的有限 RMS 上界

<a id="recorded-native-equation-74"></a>

$$
 \left[\frac{T_n^2}{16A_{\rm law}^2g_t^2 k}
               +\left(\frac{L_nE}{2A_{\rm law}}\right)^2\right]^{1/2}.       \tag{74}
$$

$1/k$ 方差缩减要求整批独立，不能只用单份边缘正确。

若一批制备到目标乘积只有联合迹距离误差 $\Gamma_j$，就保留整个误差。
对自伴统计量 $F$、$\|F\|\le1$，迹对偶性给期望差至多 $2\Gamma_j$；
更精确地，值在 $[x_-,x_+]$ 内的经典收益先减中点，均值差至多 $(x_+-x_-)\Gamma_j$。
故谐波 $j$ 的不变消费者均值收益差至多 $T_n\Gamma_j/(2A_{\rm law})$，选择谐波时再乘 $w_j$。
若有包含记录／私有返回的统一全批半 diamond 证书 $\Gamma$，同一界用 $\Gamma$，二阶矩变化至多 $2B_X^2\Gamma$，其中 $B_X=\max(|c-T_n/(4A_{\rm law})|,|c+T_n/(4A_{\rm law})|)$。
这是有效的联合证书替代，绝不凭边缘精度将相关输入换成乘积。
后续操作即使读取辅助日志，该界仍有效，因为证书包含日志；
乘积坐标公式 (70) 本身则要求不增加这类反馈的原消费者规则。

对有限原集合 $\mathcal O_R$，置 $m_R=\sum_{o\in\mathcal O_R}p_o$、$\epsilon_R=1-m_R$。
实际不删除任何标签。
解析截断矩而非操作性截尾是

<a id="recorded-native-equation-75"></a>

$$
 \mathbb E[X_{\rm p}{\bf1}_{O\in\mathcal O_R}]
 =\frac{g_t}{2A_{\rm law}}\left(a_0m_R+
       \sum_{j\in I_n}a_j\sum_{o\in\mathcal O_R}p_oh_j(o)\right).         \tag{75}
$$

遗漏的一阶、二阶绝对矩分别至多 $B_X\epsilon_R$、$B_X^2\epsilon_R$。
来源域 $c\ge0$ 时，这就是其 $B_{\rm score}=c+T_n/(4A_{\rm law})$；
上面的最大值明确给出绝对值依据。
先固定有限制备设计令 $R\to\infty$，再在固定 $n,b,t,A_{\rm law}$ 下令 $E\to0$。
(71) 对条目一致，全部收益由同一 $B_X$ 控制，(72) 趋零。
由有界收敛或直接用所示一致界，得到理想一阶矩。
两个固定端点满足 $\mathbb EX^2=2c\mathbb EX-c^2+T_n^2/(16A_{\rm law}^2)$，故二阶矩也趋于理想值。
这没有交换为一致无限物理运行时间。
提高网格、编译、游走或重启上限只是有限协议序列，不执行无限零误差协议。

固定半径设计 (59) 给其所述模长／辐角合同，原生裕量由 (62) 给出。
若用其单独的[固定半径消费者](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score)，须精确保留已有半径／可见度校准和评分合同；
仅有半径精度不能推出相对纯相位的 (71)。
(37) 作为 CPTP 后续过程适用于该消费者及其全部原费用和记录，从而传递该精确消费者的任意有限保证，不默默归一化 $z$ 或改变 $v_j,w_j$。
坐标路线 (56)、(57) 则在已述乘积／坐标接口下证明 (69)—(75)。
这区分两种来源用途，不将近纯公式套到固定非单位半径。

$n=1,b=1/2$ 时保持来源常数评分 $g_t/(2A_{\rm law})$，省略生产者；
$t=1$ 用零评分，绝不除以 $g_1=0$。
空活跃集、零系数、零份数及零环数省略对应资源需求；
$T_n=0$ 时不求 $w_j$。
零测量分支是零 CP 映射。
(52)、(57)、(71) 中二的上界也覆盖最大分离。
这些情形都不授权零容差编译器。

### 9.5 生产者与消费者的完整费用相加

<a id="recorded-native-section-9-5"></a>

原生替换之前，每份坐标路线至多有 $B_EM_E$ 次目标调用，每份半径路线少于 $Q_\phi$ 次。
将实际有限时域或其确定上界代入 (19)—(42)。
原来另行执行的原始骨架仍为**每份 $3m$ 个地址**，另加原指令／证书／参考／读出费用。
声明原始地址时钟 $\tau$ 时加 $3m\tau$；
另行声明原始弧角速率 $w>0$ 时，环段为 $2\pi m/w$。
这些时钟不支付原生测试、CNOT 资源制备、预处理、重置或记录存储。
原来 $2\pi/3$ 弧段的重叠为 $-1/2$，正重叠对数时钟不能计价；
骨架计数没有端点捷径。

每份制备另加两次初始替换、两个原生 $g_1$ 字母、单独所需对齐 (66)、完整原生账本 (39)—(44)，实际执行的名称／转数／选择工作 (63)、(64)，以及使用时的最终信号清理。
保留探针及每条局部日志，直到消费者结束，其存储须计费。
谐波 $j$ 重复这些新鲜制备费用 $j$ 次。
另加不变消费者的 $j$ 次局部测量、$j-1$ 个选择位、$t$ 个路线探针、探测器／旋子／条目抽样、经典比较和评分算术，以及各自控制器／存储／保持费用。
若跨运行只计算一次已知共同表，就支付一次预处理及全程只读存储；
重算 $j$ 次是有效的更大上界。

若有限局部泡利读出和公平位也由此端口模型实现，有显式原生方案。
由第 2.1 节，$j$ 次读出向字母／测试／替换向量至多增加 $(9j,2j,3j)$。
一个公平位由重置、一次 $g_1$ 制备 $+$ 及破坏性 $Z$ 读出得到，至多 $(5,2,4)$；
由 (8) 粗结果严格公平，全部细分保留。
$j-1$ 个偶子集位、三个共享八分区位、一个等路线先验位及每个实际请求的公平平局位都可如此支付，联合重置后至多复用两个分析器端口。
按 (41)—(44) 同样计其原生日志、控制器及保持费用。
这不授予或改变非均匀 $w_j$ 或无界律 (68) 的有界精确抽样器；
它们仍是原来源抽样接口，断言实际总时钟时须有自己的上费用假设。
不以权重舍入、删尾或重抽替代。

来源的抽象受控调用和新鲜旗标计数索引目标时域；
它们的原生替换已执行时，不另假定那些抽象门／旗标还在物理上并行执行。
实际执行的骨架、原生动作、保留记录、重置、转移及消费者动作，均在相应账本计费。
这将逻辑替换与未计价额外装置区分开。

全部理想资源失败与在线游走耗尽已由 (39) 支付。
每次完整制备，包括中止，都返回同一声明探针接口及原条目，消费者照常运行。
只有再对**这些**原动作给上比较并相加，(43)、(44) 才成为条件实际总上界。
来源不提供条目获取、校准、标架保持或原消费者的设备费用界，本论证不制造这些界；
它给出新原生实现的显式有限函数，以及将其加入实际已计价原过程的精确条件。
逻辑目标调用阶数、原生字母数、实际时间上界及热力学下界是不同陈述。

## 10. 来源、主文献假设匹配与适用范围

<a id="recorded-native-section-10"></a>

本论证使用[固定指令环的相位制备](appendix-g-fixed-loop-phase-production.md)，其[固定版本原文](https://github.com/the-omega-institute/trureturing-books/blob/e9538c35f9cf2365ba8023b5c4bc820452627357/books/omega-unification/en/appendix-g-fixed-loop-phase-production.md)给出受控投影制备、模长／辐角证书及相干来源边界。
第 9.1—9.5 节完整重述这里使用的精确数学接口，论证不依赖未公开工作笔记。
[读写合同 §34.9.1—34.9.2](https://github.com/the-omega-institute/trureturing-books/blob/e9538c35f9cf2365ba8023b5c4bc820452627357/books/quantum-geometry/en/ch34-s21-perception-action-holonomy.md#L1-L72)的所用范围为原文件第 1—72 行；
[Hurwitz 门与标量单重态读出 §38.18.4](https://github.com/the-omega-institute/trureturing-books/blob/e9538c35f9cf2365ba8023b5c4bc820452627357/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L643-L669)的所用范围为原文件第 643—669 行，标量点击计算还见[原公开数学说明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271344591)。
这些链接保留来源身份；
仓库命名空间不表示机构隶属。

来源读写合同给局部替换，区分未读捏合、选择 READ、经典选择 WRITE 和被动标架变化，但不决定未知控制的非对角相干扩张。
标量单重态结果 $(1-F)/2$ 是已制备对上的概率，不是仪器 (1)。
双侧四元数操作本身也未识别独立复张量端口。
这正是明确写出前提 1—4 的原因。
论证没有使用全局“操作仅局部”的不可能性前提，也不从一个数值概率推断联合端口。

Freedman、Hastings 与 Shokrian Zini 的 *Symmetry Protected Quantum Computation*，[arXiv:2105.04649v3](https://arxiv.org/abs/2105.04649v3)，[Quantum 5, 554 (2021)，10.22331/q-2021-09-28-554](https://doi.org/10.22331/q-2021-09-28-554)，第 1 节提供相关既有机制：Lemma 1 的 Bell 分析，Lemma 2／Corollary 1 的奇偶测量，Lemma 3 的离线 CNOT 制备与传态，以及 Lemmas 4—6 的单比特构造。
其 Theorem 1 是另加 $X,Z$ 门后的**期望开销**通用性结果。
[第 2—3 节](appendix-g-recorded-native-primitives.md#recorded-native-section-2)从 (7) 推导这些门，用重置标准态及完整旁观仪器推导所需分析器，并展开干净分支／CNOT／Bell 恒等式；
有限上限不借用其期望开销或标准态随机游走。
这里的 $|0\rangle$ 重置和共同标架比其旋转不变初态更强，因而无需调用 Lemma 6 的标准态生长过程。
所用主文献范围仅为印刷第 1—2 页的初始模型和第 3—7 页第 1 节，后面的排列计算、后选择与附录证明不提供本论证前提。

Rudolph 与 Virmani 的 *The two-qubit singlet/triplet measurement is universal for quantum computing given only maximally-mixed initial states*，[arXiv:2107.03239v3](https://arxiv.org/abs/2107.03239v3)，完整九页含 Methods 和参考文献，处理不同的旋转不变初始资源。
其 MMSS 游走、相对定位、统计估计及重启条件不声称式 (6) 的任意外部数据、完整记录和设备返回结论。
本构造不从其 BQP 结论引入常数、有限上限证书、参考返回或物理时间估计，而使用显式带标架制备 (17)、覆盖估计 (19) 和反射上限 (24)，从而准确区分两篇主文献的假设。

所证结论是有限条件仪器界 (6)、重复使用及生产者替换，以及显式逻辑／条件实际资源账本。
得到 (29) 所用的每个新门都由前提 1—4 推导。
原生产者的几何环、两次投影遍历、时间有序乘积、混合度、带符号／重数标签、评分／选择器、半径／坐标定义域及先有限后极限的次序均保留。
MODEL 原语和原来源过程的物理可用性与费用仍是所述假设；
计算运行或内核检查不是这一纸面论证的前提。
