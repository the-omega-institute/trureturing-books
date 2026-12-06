# 原生端口的记录式投影与有限编译

独立寻址的 Hurwitz 门、局部替换和真正无损的单重态／三重态测量，能否实现[固定环生产者](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary)所需的**带记录**联合投影？在下述张量端口与记忆假设下，对任意正精度和任意有限时域都能构造这样的操作。
构造保留三维分支，适用于与任意旁观系统纠缠的数据，联合归还全部复用私有态，保留失败尝试，并有确定的执行上限。
其基本步骤是 Bell 分析、离线 CNOT 资源制备、精确 Clifford 注入，以及使用一个显式相位态的有上限游走；
通用性定理不充当信道实现引理。

以下推导的证据身份为 `ARGUED / MODEL`：纸面论证负责所述条件结论；
物理原生操作与下列张量信道的对应关系属于 MODEL 前提。
来源中的单重态点击标量公式并未建立无损仪器前提。
这一条件构造不宣称内生物理端口、RH 的证明、内核验证或统一问题完成。

## 1. 结论与模型

<a id="recorded-native-section-1"></a>

取 $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$、$Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$、$Z=\operatorname{diag}(1,-1)$，并记 $\Pi_c=|c\rangle\langle c|$。
算子范数记为 $\|\cdot\|$，迹范数记为 $\|\cdot\|_1$；
迹距离为 $D(\rho,\sigma)=\frac12\|\rho-\sigma\|_1$。
diamond 范数是在张量积上加入任意恒等旁观系统后，诱导迹范数的上确界；
下文对扩展空间上的每个迹类输入算子证明估计。
记

$$
 \tau_\theta=\frac{1}{2}\begin{pmatrix}1&e^{-i\theta}\\e^{i\theta}&1\end{pmatrix},\qquad
 d_{\mathbb T}(x,y)=\min_{k\in\mathbb Z}|x-y-k|,\qquad
 d_{\rm ang}(a,b)=2\pi d_{\mathbb T}(a/(2\pi),b/(2\pi)).
$$

全文的信道距离约定是 diamond 范数的一半。
经典记录指在正交基中退相干的寄存器。
局部操作中省略未触及旁观系统的张量因子，其有效性将在范数证明中展开。

所有量子比特都是复空间 $\mathbb C^2$ 的副本，共用一个已声明的经典泡利标架 $X,Y,Z$。
每个实例在执行前，除外部端口外，还提供至少达到式 (38) 规模的一组有限编号张量端口。
这是逐实例的有限容量条件，不声称一台固定设备具有无限端口。
旁观系统 $F$ 可包含旧记录、其他数据及任意 Hilbert 空间。
原生操作在每个未寻址因子上均为恒等，包括 $F$。

本构造使用的操作性 MODEL 前提完整列于下方。

1. 任意选定端口上均可施加以下门的**左作用**信道：

   $$
   g_1=(1+i+j+k)/2,\qquad g_2=(1+i+j-k)/2,
   $$

   复表示将 $i,j,k$ 分别送到 $-iX,-iY,-iZ$。
   这是独立寻址的单比特酉信道，前提未提供它们的受控版本。
2. 任意两个不同的已分配端口上，均可精确施加并记录下列仪器的结果：

   <a id="recorded-native-equation-1"></a>

   $$
   D\longmapsto |s\rangle\langle s|\otimes S D S+
      |t\rangle\langle t|\otimes T D T,
   \quad S=|\Psi^-\rangle\langle\Psi^-|,
   \quad |\Psi^-\rangle=(|01\rangle-|10\rangle)/\sqrt2,
   \quad T=I-S.                                      \tag{1}
   $$

   三重态结果是单一 Lüders 操作 $D\mapsto TDT$，不额外测量或泄露该子空间内部的向量区别。
   两个量子端口在测量后均存续。
   在已分配有限集合内，选对不受限制；
   若硬件只能选择相邻端口，须另有路由论证，不能在后文略去。
3. 选定局部端口允许替换 $\mathcal R_0(D)=\operatorname{Tr}(D)|0\rangle\langle0|$。
   有限经典寄存器允许普通有限计算、结果锁存、地址选择、复制经典记录及清零工作位。
   这些操作不相干控制未知量子寄存器。
   端口寻址只选择张量因子，不通过未计费的 SWAP 改变量子态。
4. 每次原生调用都具有声明的信道，独立于已丢弃装置。
   新鲜环境从乘积态开始；
   丢弃环境永久退出后续反馈。
   所有复用量子或经典设备记忆必须处于下述私有态，或满足第 8 节的联合误差证书。
   这里的参考是理想**经典标架**，并非仅凭边缘态正确而默默复用的量子参考。
   固定程序及编译表为只读经典常量，其余控制器记忆在末尾全部清零。

主结论以精确原生信道为数学模型。
时间、费用与存储的条件上界是第 8 节另加的数值假设，不由式 (1) 推出。
任意转动、泡利分析器、Clifford、CNOT、受控投影、目标联合 READ 和任意联合酉均非原语。

固定生产者族如下：

$$
 v=(i+j+k)/\sqrt3,\quad q(s)=e^{sv},\quad 0\le s\le2\pi,
 \quad J=2\pi/\sqrt3,
$$

<a id="recorded-native-equation-2"></a>

$$
 G=(X+Y+Z)/\sqrt3,\quad R(s)=e^{-isG},\quad
 P_0=(I+X)/2,\quad P(s)=R(s)P_0R(s)^\dagger,\quad Q(s)=I-P(s).
                                                               \tag{2}
$$

曲线 (2) 全程固定，包含投影后的两次遍历。
对整数 $M\ge1,m\ge0$，精确序列为

<a id="recorded-native-equation-3"></a>

$$
 h=2\pi/M,\quad N=mM,\quad s_a=h[1+((a-1)\bmod M)],\quad P_a=P(s_a),\quad 1\le a\le N.                 \tag{3}
$$

更一般地，结论允许同一对端口上有限拼接多个 (3) 型序列，以 $H$ 记投影操作总数。
在不同端口对上有限重复调用，则由第 6 节的联合混合估计及乘积结论处理。
调度在接触外部量子数据之前已由经典方式固定；
也允许有限个调度的经典选择，只须保留原选择，并逐经典块应用结论。

对信号投影 $P$ 及 $Q=I-P$，在控制端 $C$ 和信号端 $S_0$ 上定义下式。
$S_0$ 表示端口，式 (1) 的 $S$ 则表示单重态投影。

$$
 B_P=|1\rangle\langle1|_C\otimes Q,\qquad A_P=I-B_P,
$$

<a id="recorded-native-equation-4"></a>

$$
 \mathcal J_P(D)=|0\rangle\langle0|_b\otimes A_P D A_P+
                  |1\rangle\langle1|_b\otimes B_P D B_P.           \tag{4}
$$

以 $\mathcal J_{\boldsymbol P}$ 记这些仪器按时间先后复合、保留完整粗记录字 $b$ 的结果。
数据输出使用事先声明的固定物理地址，与输入占用的地址相同；
私有传态地址不改变此接口。

**条件记录式信道结论。** 给定有理数 $e>0$ 和有限调度 (3)，存在终止的确定性预处理算法及有界自适应原生协议 $\widehat{\mathcal J}$，具有以下性质。
令 $e_0=\min(e,1)$。
全部测量结果，包括制备失败，均保存在有限经典辅助历史 $a$ 中；
每个目标操作预期的单重态／三重态测试单独构成粗记录 $b$，不并入 $a$。
存在显式定义、与输入无关且包含中止历史的概率分布 $\pi(a)$，以及理想扩张

<a id="recorded-native-equation-5"></a>

$$
 \mathcal E(D)=\sum_a\pi(a)|a\rangle\langle a|\otimes
                    \mathcal J_{\boldsymbol P}(D)\otimes\eta_{\rm priv}.       \tag{5}
$$

私有就绪态 $\eta_{\rm priv}$ 是全部私有零态端口、全部零工作位与不变程序／表常量的联合乘积。
实际输出具有完全相同的因子及地址，且

<a id="recorded-native-equation-6"></a>

$$
 \tfrac12\|\widehat{\mathcal J}\circ\mathcal I_{\rm priv}-
                  \mathcal E\|_\diamond\le e_0/2\le e,
 \qquad \mathcal I_{\rm priv}(D)=D\otimes\eta_{\rm priv}.             \tag{6}
$$

diamond 范数涵盖全部记录、归还的私有态及任意旁观系统。
中止时，在固定地址上将数据归一化替换为 $|00\rangle\langle00|$，并张量上相应的旁观边缘和已测记录；
不删除或重新归一化任何外部运行。
保留已取得的前缀记录，缺失粗记录补零。
第 5—7 节给出整个中止仪器和显式有限原生／控制器／存储函数；
原生实现的额外误差和为 $u$ 时，总界为 $e_0/2+u$。

当 $H=0$ 时，协议在数据上恒等，只有唯一空历史与空粗记录，不使用资源端口或原生操作，并归还已有私有就绪态；
未用私有分配可以省略。
若需解析并清除已提供的有限经典调度来判断此情形，其费用由第 7.1 节的空情形函数支付。
一般有限编译结论要求正误差。

证明按依赖推进：本页第 2—3 节推导精确仪器与副产物，第 4 节证明有效有限编译和有上限游走；
[完整协议与资源账本](appendix-g-recorded-native-protocol.md#recorded-native-section-5)第 5—8 节定义有界协议及记录扩张，证明式 (6)，并给出资源界；
[生产者与消费者接口](appendix-g-recorded-native-producer.md#recorded-native-section-9)第 9—10 节匹配既有相位、评分、极限和来源。
三页共用式 (1)—(75) 的编号。

## 2. 从原生模型推导精确操作

<a id="recorded-native-section-2"></a>

本节的向量恒等式都对数据向量线性成立；
将标量振幅换成旁观向量，就得到纠缠输入的同一恒等式。
整个分支的整体标量相位在其 CP 映射中消去，但不丢弃单独一条控制臂的相位。
Bell、奇偶、离线资源和注入机制承接 Freedman–Hastings–Shokrian Zini 的 *Symmetry Protected Quantum Computation*，[arXiv:2105.04649v3](https://arxiv.org/abs/2105.04649v3)，第 1 节 Lemmas 1—6、Remarks 1—5；
本构造所需完整恒等式与有限上限在下文逐步推导。
[第 10 节](appendix-g-recorded-native-producer.md#recorded-native-section-10)匹配该文及 Rudolph–Virmani 的假设。

### 2.1 泡利门字、标准态与破坏性分析器

<a id="recorded-native-section-2-1"></a>

四元数乘法给出

<a id="recorded-native-equation-7"></a>

$$
 g_2g_1=i,\qquad g_1g_2=j,\qquad (g_2g_1)(g_1g_2)=k,\qquad g_r^3=-1.
                                                               \tag{7}
$$

因此，作为信道的 $X,Y,Z$ 至多分别需要 2、2、4 个原生左字母；
$XZ$ 至多需要 6 个。
字面逆 $g_r^{-1}=g_r^5$ 使用五个正向字母。
乘积先执行最右操作。
$g_1$ 是绕 $(1,1,1)$ 转过 $2\pi/3$，其伴随作用将布洛赫坐标 $(x,y,z)$ 送到 $(z,x,y)$。
重置后施加 $g_1$ 制得 $|+\rangle$；
重置后施加 $g_1^2$ 制得 $|Y+\rangle=(|0\rangle+i|1\rangle)/\sqrt2$。
这两种制备都有原生推导。

先构造破坏性 $Z$ 测量，不预授无损分析器。
在比特 $d$ 及重置标准态 $r=|0\rangle$ 上执行 (1)。
若首次为三重态，则施加 $Z_d$ 并再执行 (1)。
任一次出现单重态意味着 $Z_dZ_r$ 为奇；
两次三重态意味着偶。
之后重置两个测量端口。
对输入 $|0\rangle_d|0\rangle_r$，只有两次三重态历史；
对 $|1\rangle_d|0\rangle_r$，首次单重态与三重态后单重态各有概率 $1/2$，剩余对态为固定 Bell 态。
故对向量 $|0\rangle u_F+|1\rangle v_F$，旁观系统的约化操作为

<a id="recorded-native-equation-8"></a>

$$
 u_Fu_F^\dagger\quad\hbox{for even},\qquad
 \tfrac12v_Fv_F^\dagger,\ \tfrac12v_Fv_F^\dagger\quad\hbox{for the two odd refinements}.              \tag{8}
$$

不同结果之间无交叉项。
这证明对任意旁观系统都得到精确破坏性 $Z$ 仪器。
给定奇粗结果，其细分是额外公平位，必须记录。
零概率结果贡献零映射。

破坏性 $X$ 测量先施加 $g_1^{-1}$；
破坏性 $Y$ 测量先施加 $g_1^{-2}$。
相应拉回的 $Z$ 效应分别为 $X,Y$；
最长附加门字为五个字母。
因此一次破坏性泡利测量至多使用 9 个原生字母、2 次单重态／三重态测试、3 次局部替换，后者包括标准态初始化及两个测量端口的最终重置。
破坏性 $Z$ 只需 4 个字母。
标准态只有重置后才复用。

### 2.2 Bell 分析与干净奇偶分支

<a id="recorded-native-section-2-2"></a>

将四个 Bell 态写为

$$
 \Psi^-=(01-10)/\sqrt2,\quad \Psi^+=(01+10)/\sqrt2,
 \quad \Phi^+=(00+11)/\sqrt2,\quad \Phi^-=(00-11)/\sqrt2.
$$

先执行 (1)；
若为三重态，在第一端口施加 $Z$ 后再测；
若仍为三重态，再在该端口施加 $X$ 后测。
首次单重态依次辨认原态 $\Psi^-,\Psi^+,\Phi^+$；
三次三重态辨认 $\Phi^-$。
因为 $Z$ 交换 $\Psi^-,\Psi^+$，$XZ$ 将 $\Phi^+$ 送到 $\Psi^-$ 的标量倍；
前两个消去的一维投影正交，最后补空间也是一维。
因此每个历史的 Kraus 算子为

<a id="recorded-native-equation-9"></a>

$$
 U_j|\beta_j\rangle\langle\beta_j|                 \tag{9}
$$

其中 $U_j$ 是测量对上已知的局部泡利操作。
虽然存续的测量对已转动，这仍是对原输入的完整 Bell 测量。
使用结果后总将该对重置。
分析器至多用 6 个原生字母、3 次测试、2 次最终替换。

后续校正所需的完整标签是：原生历史 $s,ts,tts,ttt$ 分别识别 $\beta_{11}=\Psi^-,\beta_{10}=\Psi^+,\beta_{00}=\Phi^+,\beta_{01}=\Phi^-$，向量代表至多差标量符号。
这固定了 (14)、(15) 中全部 $(u,v)$，包括最终三重态分支。

另一种使用前两次测试的方法给出**干净**奇偶分支。
先测；
若为三重态，施加 $Z_d$ 后再测；
第二次仍为三重态时撤销 $Z_d$。
其成功 Kraus 算子为

<a id="recorded-native-equation-10"></a>

$$
 Z_d T Z_d T=(I-|\Psi^+\rangle\langle\Psi^+|)(I-|\Psi^-\rangle\langle\Psi^-|)
           =(I+Z_dZ_r)/2.                         \tag{10}
$$

至多需 8 个字母及 2 次测试。
其他每个历史都标明失败。
将两次 $Z_d$ 换成 $X_d$ 得

<a id="recorded-native-equation-11"></a>

$$
 X_d T X_d T=(I+X_dX_r)/2,                         \tag{11}
$$

因为 $X_d\Psi^-$ 至多差符号等于 $\Phi^-$，消去的两个 Bell 态均满足 $XX=-1$。
这至多用 4 个字母及 2 次测试。
干净分支**仅用于离线制备**；
并未声称负奇偶分支保留未知数据子空间。

### 2.3 离线 CNOT 资源及全部校正

<a id="recorded-native-section-2-3"></a>

对任意双比特数据 $d,t$，引入 $a=|+\rangle$，先在 $d,a$ 上取 (10) 的干净分支，再在 $a,t$ 上取 (11)，最后破坏性测量 $a$ 的 $Z$，结果为 $u$。
对 $d$ 的计算基向量直接相乘得

<a id="recorded-native-equation-12"></a>

$$
 (\langle u|_a P^{at}_{XX,+}P^{da}_{ZZ,+})
          (|c\rangle_d|+\rangle_a|\psi\rangle_t)
  =\frac{1}{2\sqrt2}|c\rangle_d X_t^{c\mathbin\oplus u}|\psi\rangle_t.
                                                               \tag{12}
$$

施加 $X_t^u$ 后，右侧成为 $(2\sqrt2)^{-1}{\rm CNOT}_{d\to t}|c,\psi\rangle$。
两个 $u$ 分支的概率各为 $1/8$，独立于任意联合数据，总概率为 $1/4$。
式 (8) 还给出最终破坏性读出的每个细分，其标量振幅乘在 (12) 上。
这一推导没有预设 CNOT。

将两对端口分别重置为 $|01\rangle$，保留单重态结果，制备两个单重态，每对成功率为 $1/2$。
在其中一半施加 $Y$，将单重态化为至多差相位的 $\Phi^+$。
两对记为 $c,e$ 及 $d,f$，在 $e,f$ 上施加 (12)。
成功时保留的四端口态恰为

<a id="recorded-native-equation-13"></a>

$$
 |\Gamma\rangle_{cdef}=(I_{cd}\otimes {\rm CNOT}_{e\to f})
                  |\Phi^+\rangle_{ce}|\Phi^+\rangle_{df}.        \tag{13}
$$

一次完整资源尝试的成功概率是 $(1/2)^2(1/4)=1/16$。
所有失败只涉及可消耗端口；
下次尝试前重置全部相关端口。
未知外部数据不进入这一拒绝过程。

在线使用的传态恒等式完整写为

<a id="recorded-native-equation-14"></a>

$$
 (\langle\beta_{uv}|_{ab}\otimes I_c)
       (|\psi\rangle_a|\Phi^+\rangle_{bc})
       =\frac{1}{2}X^uZ^v|\psi\rangle_c                 \tag{14}
$$

至多差一个已知标量符号，其中 $\beta_{uv}=(I\otimes X^uZ^v)\Phi^+$。
这些实泡利算子的转置仅改变无关符号。
将 $|\psi\rangle=|0\rangle u+|1\rangle v$ 展开，就对任意旁观向量证明了 (14)。
因而将两个数据输入与 (13) 的输入半对 $c,d$ 分别测 Bell 基，得到 $(1/4){\rm CNOT}(X^{u_1}Z^{v_1}\otimes X^{u_2}Z^{v_2})|\psi\rangle$。
全部 16 对 Bell 结果概率均为 $1/16$，与数据无关。
CNOT 共轭满足

$$
 X_c\mapsto X_eX_f,\quad Z_c\mapsto Z_e,
 \quad X_t\mapsto X_f,\quad Z_t\mapsto Z_eZ_f.
$$

故取以下指数的校正

<a id="recorded-native-equation-15"></a>

$$
 (u_e,v_e,u_f,v_f)=(u_1,\ v_1\oplus v_2,\ u_1\oplus u_2,\ v_2)    \tag{15}
$$

即可消去副产物，伴随或次序的差别至多是标量符号。
用局部门字 (7) 执行 (15)。
输出位于**资源端口 $e,f$**；
控制器相应更新两个逻辑线地址。
全部四个测过的端口均重置。
两个 Bell 分析器及校正至多需 24 个字母、6 次测试、4 次替换；
资源制备另计。
当 (13) 可用时，这在任意输入及旁观系统上精确实现 CNOT。

## 3. 精确 Clifford 与相位注入

<a id="recorded-native-section-3"></a>

由 (13)—(15)，CNOT 已成为推导出的操作。
令数据为控制，新鲜制备的 $|Y+\rangle$ 为目标，再对目标作破坏性 $Z$ 读出，数据 Kraus 算子为

$$
 2^{-1/2}\operatorname{diag}(1,i),\qquad
 2^{-1/2}\operatorname{diag}(i,1).
$$

第二个结果之后施加 $Z$。
校正后的两映射均为 $S_c=\operatorname{diag}(1,i)$ 的标量倍，标量模方各为 $1/2$。
式 (8) 的细分仅添入其已给出的标量因子。
这里 $S_c$ 是推导出的 Clifford，与单重态投影 $S$ 不同。

反向控制电路以 $|Y+\rangle$ 为 CNOT 控制、未知数据为目标，对控制作破坏性 $X$ 测量，得到

$$
 (I+iX)/2,
 \qquad (I-iX)/2.
$$

后一分支施加 $X$。
两个校正分支均为 $E_x=(I+iX)/\sqrt2$ 的标量倍，各有概率 $1/2$。
于是

<a id="recorded-native-equation-16"></a>

$$
 H_c=Z S_c E_x S_c Z
       =\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}       \tag{16}
$$

至多差整个分支的标量相位，精确成立。
它使用三个已推导的 CNOT 和三个 $|Y+\rangle$ 标准态，仍先执行最右操作。
由此证明下文全部 Hadamard 与相位 Clifford，而非将它们预授。

非 Clifford 态无需 CNOT 即可得到。
从 $|0\rangle|+\rangle$ 开始，先取三重态投影，再在第二端口测得 $X=+1$，第一端口留下未归一化向量

$$
 (3|0\rangle+|1\rangle)/4.
$$

联合概率为 $5/8$；
失败尝试重置。
成功的归一化态布洛赫向量为 $(3/5,0,4/5)$。
施加 $g_1$ 得

<a id="recorded-native-equation-17"></a>

$$
 |A\rangle=\frac{|0\rangle+z|1\rangle}{\sqrt2},\qquad
 z=(4+3i)/5=e^{i\alpha}.                            \tag{17}
$$

其中没有连续角操作，最后变换只用一个原生字母。

从未知数据到 (17) 作 CNOT，再对辅助比特作破坏性 $Z$ 测量，数据 Kraus 算子为

<a id="recorded-native-equation-18"></a>

$$
 2^{-1/2}D(z),\qquad 2^{-1/2}zD(z)^{-1},
 \quad D(z)=\operatorname{diag}(1,z).                \tag{18}
$$

对任意数据／旁观输入，两结果概率均为 $1/2$，分别施加指数步 $+1,-1$。
其 CNOT 内的 Bell 结果和破坏性读出细分遵循已证明的独立／条件标量律。
物理输出为当前 CNOT 数据输出端口，测过的辅助输出重置。

全部 Clifford 注入历史与输入无关，校正后实现同一个 Clifford。
全部相位注入历史以与输入无关的步概率精确实现所示带符号幂。
这些断言针对**联合仪器**，并非边缘概率计算。

## 4. 有限认证局部编译与有上限相位游走

<a id="recorded-native-section-4"></a>

### 4.1 只用于预处理的定量覆盖界

<a id="recorded-native-section-4-1"></a>

式 (17) 的 $\alpha/(2\pi)$ 为无理数。
若某正整数 $q$ 满足 $z^q=1$，置 $x=z+z^{-1}=8/5$。
递推多项式 $F_0(x)=2,F_1(x)=x,F_{r+1}(x)=xF_r(x)-F_{r-1}(x)$ 具有整数系数，且 $q\ge1$ 时 $F_q(x)-2$ 首一。
最简有理数 $8/5$ 不可能是其根：将次数 $q$ 的首一方程乘 $5^q$ 会迫使 $5$ 整除 $8^q$。
矛盾证明无理性。

对 $0<d\le1/8$，定义整数

<a id="recorded-native-equation-19"></a>

$$
 q_d=\lceil100/d\rceil,\qquad
 K_d=q_d(7\,5^{q_d}+1).                             \tag{19}
$$

前 $K_d+1$ 个 $z$ 的幂构成角半径小于 $d/12$ 的圆周网。
证明如下：将单位区间划成 $q_d$ 个半开区间，把 $0\le r\le q_d$ 的 $q_d+1$ 个余数 $r\alpha/(2\pi)$ 放入其中。
取同区间两项之差，得到整数 $1\le q\le q_d$，其非零带符号最短角 $\beta$ 满足 $|\beta|<2\pi/q_d$。
$z^q$ 的坐标分母为 $5^q$，且 $z^q\ne1$，故

$$
 |\beta|\ge |z^q-1|\ge5^{-q}\ge5^{-q_d}.
$$

点 $e^{ik\beta}$，$0\le k\le\lfloor2\pi/|\beta|\rfloor$，按相应方向绕一周，包括末隙在内的每个间隙均至多 $|\beta|$。
原指数 $kq<7q_d5^{q_d}<K_d$；
又因 $2\pi<7$，间隙小于 $7d/100<d/12$。
于是得到非负指数的所需网，无须判断实数等号。

射影单比特酉群由下式覆盖：

<a id="recorded-native-equation-20"></a>

$$
 D(e^{ia})H_cD(e^{ib})H_cD(e^{ic}).                  \tag{20}
$$

其矩阵为

$$
 \frac{1}{2}\begin{pmatrix}
 1+e^{ib}&(1-e^{ib})e^{ic}\\
 e^{ia}(1-e^{ib})&e^{i(a+c)}(1+e^{ib})
 \end{pmatrix}.
$$

除去标量 $e^{ib/2}$ 后，对角项模为 $|\cos(b/2)|$，非对角项模为 $|\sin(b/2)|$。
任意酉矩阵先以左上项的模选择 $b\in[0,\pi]$。
两种模均非零时，左上相位确定整体标量，两个非对角相位确定 $a,c$；
列正交迫使右下项也匹配。
正弦为零时，只需和 $a+c$ 设置对角相位；
余弦为零时，可分别设置两个非对角相位。
这覆盖 (20) 的边界情形。

以 (19) 的网角替换 (20) 的每个角，每个对角酉的算子范数变化小于 $d/12$。
对三个因子作伸缩，(20) 在忽略整体标量相位后变化小于 $d/4$；
其对 $P_0$ 的共轭投影变化遂小于 $d/2$。
因此每个 $P(s)$ 都有 $0\le n,k,l\le K_d$ 满足

<a id="recorded-native-equation-21"></a>

$$
 U_s=D(z)^n H_c D(z)^k H_c D(z)^l,
 \quad \|U_sP_0U_s^\dagger-P(s)\|<d/2.              \tag{21}
$$

覆盖证明没有假定连续控制。

### 4.2 严格有理认证及其终止

<a id="recorded-native-section-4-2"></a>

当 $H\ge1$ 时，置

<a id="recorded-native-equation-22"></a>

$$
 d=e_0/(8H),\quad K=K_d,\quad
 p_0=\min\{p\in\mathbb N:2^{-p}\le d/128\}.          \tag{22}
$$

对每个所需的不同采样点，在阶段 $t=0,1,\ldots,K$ 按字典序枚举 $0\le n,k,l\le t$。
在高斯有理数域上**精确**计算 (21) 的候选投影：两个 Hadamard 的 $\sqrt2$ 分母抵消，且 $z$ 为高斯有理数。
对目标 $P(s)$ 每个实、虚矩阵项计算半径至多 $2^{-(p_0+t+10)}$ 的区间包络。
八个实数项差的平方上界之有理数和严格小于 $d^2$ 时，接受首个三元组。
这认证 Frobenius 范数、进而算子范数小于 $d$。

这些包络可用有限有理算法取得，以下闭式使误差账明确。
写 $u=\cos(2s)$、$w=\sin(2s)$，(2) 的 Rodrigues 公式给布洛赫向量

$$
 n_x=(1+2u)/3,\qquad n_y=(1-u)/3+w/\sqrt3,\qquad
 n_z=(1-u)/3-w/\sqrt3,\qquad P(s)=(I+n_xX+n_yY+n_zZ)/2.
$$

这里 $2s=4\pi r/M$ 的绝对值小于 13。
要求矩阵项半径 $2^{-p}$ 时，用交错级数 $4\sum_{r=0}^{N_p}(-1)^r/(2r+1)$ 的 $N_p=2^{p+110}$ 阶截断计算 $\pi$，在 $[1,2]$ 上二分 $p+110$ 次计算 $\sqrt3$，用次数 $N_p$ 的 Taylor 多项式计算正弦、余弦，全部采用有理区间端点。
前两项误差小于 $2^{-(p+100)}$。
Taylor 尾中，次数 26 之后连续绝对项比至多 $1/2$；
又由 $n!\ge\lfloor n/2\rfloor^{\lceil n/2\rceil}$，这些次数满足 $13^n/n!\le2^{-n}$，故首个漏项的两倍小于 $2^{-(p+100)}$。
$2s$ 的输入区间半径至多 $4\,2^{-(p+100)}$，且仍在 $[-13,13]$ 内。
任一 Taylor 多项式的绝对导数和在此至多 $e^{13}<3^{13}<2^{21}$，因而用区间算术求幂，从输入半径增加的误差至多 $2^{23}2^{-(p+100)}$；
逐项相加区间宽度也给同界。
平方根区间位于 $[1,2]$，取逆的导数模至多一。
所示布洛赫公式将上述误差放大不到 16 倍，故每个复矩阵项的半径小于 $2^{28}2^{-(p+100)}<2^{-p}$。
这同时推导了包络及有限上限，不使用未经认证的数值根或三角函数谕示。

到阶段 $K$，(21) 的见证 Frobenius 误差小于 $d/\sqrt2$：二维秩一投影之差为自伴无迹矩阵，本征值为 $\lambda,-\lambda$，所以 Frobenius 范数等于算子范数的 $\sqrt2$ 倍。
包络额外增加至多 $2\sqrt8\,2^{-(p_0+K+10)}<d/32$，这里用到直径为矩阵项半径两倍。
因此它必严格通过验收。
搜索在显式阶段上限 $K$ 内终止，包括全部失败测试；
不判断真实相位与网格边界的等号。
返回接受的 $(n_s,k_s,l_s)$，各项均不超过 $K$。
其逆为精确反序门字

<a id="recorded-native-equation-23"></a>

$$
 U_s^\dagger=D(z)^{-l_s}H_cD(z)^{-k_s}H_cD(z)^{-n_s}.             \tag{23}
$$

目标序列仍是 (3)；
编译投影 $\widetilde P_s=U_sP_0U_s^\dagger$ 是获认证的近似，不重新定义理想序列。

### 4.3 指定带符号幂的全分支上限

<a id="recorded-native-section-4-3"></a>

实现整数幂 $D(z)^n$ 时执行 (18)，以初值零的计数器累加实际带符号指数步，首次到达 $n$ 即停。
负 $n$ 时，仍用这个计数器停在负目标；
概率证明则反射计数器，使用正目标 $|n|$。
若实际存储反射后的计数器，其停止目标必须为 $|n|$。
所以实际累积指数总为 $n$，也覆盖 (23)。
$n=0$ 使用恒等操作，无需 (17) 态、测量或计数游走。
非零幂耗尽上限时标为失败，保留每个结果；
外部实验不后选择。

显式尾界如下。
初值零的公平简单游走 $S_r$ 对 $n\ge1,T=2m$ 满足

<a id="recorded-native-equation-24"></a>

$$
 \Pr(\tau_n>T)=\Pr(-n\le S_T<n)
       \le \frac{2n+1}{\sqrt{m+1}}.                 \tag{24}
$$

在首次命中 $n$ 处反射，将“曾命中且终点低于 $n$”的路径与终点高于 $n$ 的路径一一对应。
因此命中概率为 $\Pr(S_T\ge n)+\Pr(S_T>n)$，由对称性得到 (24) 的等号。
$S_{2m}$ 的最大原子质量为

$$
 \frac{\binom{2m}{m}}{2^{2m}}=\prod_{r=1}^m\frac{2r-1}{2r}
                 \le(m+1)^{-1/2},
$$

因为 $((2r-1)/(2r))^2\le r/(r+1)$ 等价于 $-3r+1\le0$。
(24) 的区间至多有 $2n+1$ 个整数位置。
这证明不等式，也包括 $m=0$。

定义

<a id="recorded-native-equation-25"></a>

$$
 q=\frac{e_0}{8(6H+1)},\quad
 T=2\left\lceil\left(\frac{2K+1}{q}\right)^2\right\rceil.         \tag{25}
$$

(21)、(23) 中每个非零带符号幂的绝对指数至多 $K$，失败概率严格小于 $q$。
任一成功历史上，包括全部已校正传态及读出细分的完整 Kraus 算子都是精确 $D(z)^n$ 的标量倍。
由 (18)，该标量分布独立于任意数据及旁观系统。
这同时证明执行上限和辅助历史断言，后者不能由期望时间结论替代。

这些精确分支和有限上限现在用于[完整协议、联合误差与资源账本](appendix-g-recorded-native-protocol.md#recorded-native-section-5)。
