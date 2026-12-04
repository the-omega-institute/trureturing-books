# 从原生门读数恢复相对旋转

`MODEL / ARGUED` 先看末端旋子的虚部半径能否从六次曝光中分辨。固定 Hopf 分析轴 $i$，对送入分析器的单位旋子 $q$ 读出 $(1+\langle qi\bar q,i\rangle)/2$。两种路线拟合各自选择一个虚部轴向。按 $(-1,-1,-1)$ 起算的字典序给三元号组编号，门址为 $8\ell+r$，$\ell,r$ 分别为左、右号组。每次曝光各用一个双门词，按写出的顺序施门，正负门词依序配对。正曝光的门词为 $(1,1),(0,16),(8,10)$，负曝光的门词为 $(1,25),(0,8),(8,18)$。对单位旋子 $w+xi+yj+zk$，其中 $w>0$，依次取三对正负读数的半差，得到 $F=(wx+yz,wy+xz,wz+xy)$。同一对曝光共用的加性偏置在半差中抵消。仪器先算半差，再只存排序后的三个绝对值和半差乘积是否为负这一位。[冻结的 Hopf 读数公式](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)

取前文素数壳标定所用的两个等时旋子的虚部半径 $r=144/\sqrt{575761}$、$s=65/\sqrt{575761}$。设 $d(t)=t\sqrt{1-t^2}/\sqrt3-t^2/3$，$\Delta=d(r)-d(s)$。保留乘积符号后，共报意味着两组受扰半差可以重排，并可同时翻转偶数个坐标的符号。无误差时，这些对齐方式下的欧氏距离至少为 $\sqrt3\,\Delta$。沿两输入之间的弦积分可得此界。导数的最小特征值在同半径的负体对角线上达到，沿该方向积分恰给出 $\sqrt3\,\Delta$。

若各次曝光的独立加性误差都限于 $[-\epsilon,\epsilon]$ 且读数不截断，三对半差总共可把两组预测拉近 $2\sqrt3\,\epsilon$。负体对角线上可取共同中点，故首次共报在 $\epsilon=\Delta/2\approx0.02437077$。若每份报告只允许一对曝光受扰，这一对的两个加性误差可在 $[-\epsilon,\epsilon]$ 内分别选取，共同偏置保持固定，拉近距离至多为 $2\epsilon$，所以 $\epsilon<\sqrt3\,\Delta/2\approx0.04221141$ 时仍能分辨。取两轴同沿 $i$ 且仅首对有误差，两组半差为 $(107280/575761,0,0)$ 和 $(49140/575761,0,0)$。在 $\epsilon=29070/575761\approx0.05048970$ 时取共同中点即可共报。这个区间约束的是末端读数的首次共报误差。[门词复算与逐对误差界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386380974)

## 从原生门计数到单次终端点击 {#ou-waist-native-gate-sample-bounds}

`MODEL` 若每次只读一个点击位，就要把总体概率的间隔换成有限样本的判别精度。每卷固定 $500<\gamma\le2000$ 内 1248 个正零点纵标之一。每次独立抽取两枚有序原生门。每枚门的六只素数钟 $p=2,3,5,7,11,13$ 独立给出符号，正号概率为 $\cos^2(4\gamma\log p)$。设双门复合为 $q\mapsto Lq\bar R$，用 $L^{-1},R^{-1}$ 分别把分析轴 $i$ 转回得到两根带符号的坐标轴。按左、右的顺序，轴对 $(k,j),(i,k),(j,i)$ 分别读出 $F$ 的三个坐标，轴符号之积给出正负极性，剩余轴对统记为「其他」。

`ARGUED / NUM` 在未刷新钟位的门对中，只记录六种带极性通道与「其他」的七类计数。若要对每一个固定高度至少以 $99.9\%$ 的概率认对，至少需 $934\,457$ 次试验。这个下界来自最难区分的一对七类分布的 Hellinger 亲和系数。若每只钟在两枚门中的正号另行累计，六个计数已保留全部原生符号用于辨认高度的似然信息，$477$ 次足以达到同一逐高度目标。上界逐高度求和，控制任一其他高度赢过真实高度的似然概率。设两高度的单次概率向量为 $p,q$，亲和系数 $A=\sum_i\sqrt{p_iq_i}$。七类计数在目录序号 565、1087 处给出 $1-A\approx2.95490146\times10^{-6}$。必要次数由 $A^{2N}\le4\alpha(1-\alpha)$ 得到，其中 $\alpha=10^{-3}$。充分次数取各高度的竞争项之和 $\sum_{k\ne j}A_{jk}^N$ 的最大值不超过 $\alpha$ 的首个整数。[七类分布与六钟似然](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386301927)

若还要收齐六个带极性的通道，每次将第一枚门的 $2,13$ 位与第二枚门的 $3,5,7$ 位分别换成独立公平位，其余原生位照常抽取并计数。给定任一原生门对，32 种等概率刷新结果在六个通道中的计数为 $1,1,2,2,2,2$，余下 22 种落在「其他」。通道类别因此与原生位独立。用余下原生位的六钟计数识别高度，用容斥计算漏收通道的概率。在同一卷的 $618$ 次试验内，两项同时成功的概率对每个高度都至少为 $99.9\%$。[五位刷新与同卷联合成功率](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386461180)

`ARGUED / NUM` 判别终端路线时，将路线及其未知轴在全卷固定，用同样的五位刷新独立重复制备。每次保留通道标签，落在三个循环轴对之一时只读一个 Bernoulli 点击位。每轴两种极性等概率，到达率合计依次为 $1/16,1/8,1/8$。把负极性的点击翻位再按轴合并，所得均值为 $1/2+F_j$。这要求两极性的原始概率共享该轴的加性零点，且加偏置后仍在 $[0,1]$ 内。对于任一路线及任一固定轴，达到 $99.9\%$ 的判对率至少需 $7\,282$ 次试验，$77\,637$ 次足够，次数都包含落入「其他」的试验。两条路线都沿负体对角轴时，三通道的翻位后概率分别同为 $1/2-d(r)$ 或 $1/2-d(s)$。这对具体制备给出二点检验下界。上界在每个通道实际到达次数下用 Hoeffding 界估计 $F_j$，按到达次数取平均，再分配三个坐标的容差，使联合误差球的半径小于两组预测间距的一半。前面的逐次加性扰动半宽约束总体概率，这里的误差来自有限次点击的抽样。若轴 $i$ 的到达率为 $\rho_i$，分得坐标容差 $a_i$，则总失败概率至多为 $2\sum_i(1-\rho_i+\rho_i e^{-2a_i^2})^N$。稀有轴与两个常见轴的容差分别约为 $0.02924557$ 与 $0.02152324$。所引区间计算用未舍入的值，在 $N=77\,637$ 时把上界压到 $10^{-3}$ 以下。[终端单比特检验与样本上下界](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7386550469)

## 共同输入的配对弦距

若用共同输入来恢复相对旋转，固定门地址 $g$。在每条路线上，把该路的输入送入两种操作次序，测量两个输出之间的平方弦距。两路的输入分别为 $x$ 与 $sx$，带符号的配对差为 $D=C_g(sx)-C_g(x)$。记相对旋子为 $s=s_0+u$，门方向为 $\alpha=\operatorname{Im}(\bar k h)$，转动后的指针为 $p$，并记 $R=\operatorname{Ad}_{\bar s}$。配对差为 $D=-2p^\mathsf{T}(R-I)\alpha$，可达半宽为 $b_g=4|u\times\alpha|$。取 $h_0=(1+i+j+k)/2$，共同输入 $1,h_0,\bar h_0$ 将地址指针转至一组正交单位基。因此三次配对差的平方和等于 $b_g^2$。[三种标定制备](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327355737)

要估计轴张量 $uu^\mathsf{T}$，按门方向的实际长度使用平方半宽 $q_g=b_g^2/16$。三个坐标轴各测一次，四个体对角方向各测两次。设另一个旋子的虚部为 $v$，置 $H=uu^\mathsf{T}-vv^\mathsf{T}$。将 $q_g(u)-q_g(v)=|\alpha|^2\operatorname{tr}H-\alpha^\mathsf{T}H\alpha$ 按这十一次观测展开，得
$$
\mathbb E(\Delta q_g)^2=\frac{\|H\|_F^2+3(\operatorname{tr}H)^2}{11}.
$$
对每单位 $\|H\|_F^2$，最小平方分离度为 $1/11$，转角相同而轴向不同的非平凡旋子可达到此值。任取分配，若轴向与对角的总权重为 $a,d$，分别用三种无迹对角差及三种坐标剪切矩阵取平均，即得这一最小值至多为 $\min(a/3,d/8)\le1/11$。等号要求 $a=3/11,d=8/11$，故十一次是达到最优值的最小等权预算；逐项读取三种输入时共需三十三个配对差。[平方半宽的最优测量分配](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327535687)

保留符号时，两个整行就决定 $R$。在前两行各读三个坐标轴，第三行由前两行的有向叉积给出。在指针限于三个坐标方向的固定实验中，五种标量设置无法分辨全部旋转。按固定指针 $p=e_j$ 给五个设置分组。已知非零门方向 $\alpha$ 时，由 $D=-2p^\mathsf T(R-I)\alpha$ 标定得到 $p\cdot\alpha-D/2=p^\mathsf T R\alpha$，所以门方向探测的是 $R$ 的第 $j$ 行。按组大小递减排列并记住原有行号，第二组至多有两个方向，第三组至多一个。让第二组对应的行垂直于本组方向，第三组对应的行垂直于第二组所选的行和本组已有的方向。两行均取单位长度，再按原有行序补成正定向标架。同时翻转所选的两行即得另一旋转，五个读数全都相同。若 $P$ 为两行的投影，两个不同旋转 $R,S$ 满足 $\|P(R-S)\|_F^2/\|R-S\|_F^2\in[1/2,1]$，因为 $(R-S)(R-S)^\mathsf T$ 是相对转轴正交补上投影的标量倍数。两端均可取到，故按 Frobenius 距离衡量，已标定两行读数的最坏反演因子为 $\sqrt2$。相应旋子仍有整体符号歧义。[有符号原生门的测量设计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7327640147)

## 用一条保存的边界核射线辨认两条路线 {#ou-waist-stored-boundary-ray}

`MODEL / ARGUED` 取[同端点、同长度的两枚腰面自旋](appendix-g-waist-spin-calibration.md)，其斜率 $t$ 分别为 $144/745,65/756$。把终端单位自旋 $A+Bi$ 标定为失谐幅值 $x=A^2(1-A^2)=t^2/(1+t^2)^2$。两路在静态乘积时空中用相同恒定亚光速行进，坐标时和固有时分别相同。沿腰面平行输运初始指针时，子午线及其正交补上的平方份额 $16/25,9/25$ 也分别相同。

沿用 [§3.1 的边界核](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1)。由 [@thm-ou-ch03-imported-rh]，取完整的带符号极点 $r=\pm\gamma_j/\gamma_1$，以首枚正纵坐标 $\gamma_1$ 为失谐单位，记 $m_r$ 为解析重数。约去核的分离因子后，归一化射线由 $f(u)=(\sqrt{m_r}/(r-u))_r$ 给出。设仪器能相干制备这些射线，并精确保留零失谐时的起点射线 $[f(0)]$。在末端比较射影角 $\Theta(u)=\arccos(|\langle f(0),f(u)\rangle|/(\|f(0)\|\|f(u)\|))$。反射 $r\mapsto-r$ 保持参考射线，因此 $\Theta$ 为偶函数。

令 $s=u^2<1$、$F(s)=\sum_{r>0}m_r/(r^2-s)$、$R=F'/F$、$J=F(0)/F(s)$。三个核值 $K(0,0),K(0,u),K(u,u)$ 在同一归一化约定下分别为 $2F(0),2F(s),2(F(s)+2sF'(s))$。于是 $\tan^2\Theta=J(1+2sR)-1$。由 $J'=-JR$，对 $s$ 的导数为 $J[R+2s(R'-R^2)]$。按权 $m_r/(r^2-s)$ 归一化后，$R$ 是 $(r^2-s)^{-1}$ 的均值，$R'-R^2$ 是它的方差的两倍。因此首个极点前 $\Theta$ 随非负失谐严格递增。

设每个标称末端 $\pm x$ 独立漂移至多 $d$，其中 $x+d<1$。装架可独立将每条射线在射影角距内移动至多 $\alpha$，报告角再各自偏离至多 $\eta$。记 $v_+=\max(v,0)$，$\delta=\alpha+\eta$。洁净角的区间为 $[\Theta((x-d)_+),\Theta(x+d)]$，报告区间将其两端各向外扩 $\delta$ 并截在 $[0,\pi/2]$ 内。射影三角不等式给出此界，沿参考与探针所在的射影直线移动可达到区间各值。两路 $x_1>x_2$ 首次共报的阈值为 $[\Theta((x_1-d)_+)-\Theta(x_2+d)]_+/2$。在两相向角的中点可同时使两道报告重合，因此擦去末端标签后阈值相同，保留一道起点比较便足够。若只比两个末端且安装完全自由，两路的两枚末端射线都可装到同一条线上。

取 $d=0.001$。以首两枚正纵坐标及其计数为输入，用 $\xi'(1)/\xi(1)=\sum_{\gamma>0}m_\gamma/(\gamma^2+1/4)$ 约束完整谱尾，区间复算给出阈值 $(0.00647,0.00964)$ 弧度。故 $\alpha+\eta\le0.004$ 弧度时一道比较仍可辨路。此界适用于保留端点的重计时。由有限次点击估角还需规定观测与抽样律。[首两枚正纵坐标及计数](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [角度推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347585609)

### 四个带标签的亏量压成一个比值时 {#ou-four-port-deficit-ratio-collision}

在[实际边界的等时折行](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)中选取深度使 $\sin J=1/10000$，两路共用端点、到达时刻和总固有时。在共同端点标架中输运 $v=(3e_1+4e_3)/5$，两路均保留轴向分量 $4/5$ 与横向模长 $3/5$。把末态 $v_i$ 的第二分量标定为第四个中心 $5/2+(100000/3)\langle e_2,v_i\rangle$，一转得到 $1/2$，两转得到 $5/2$。前三个标称中心为 $(-5/2,-3/2,-1/2)$。每路可共同平移四个中心，再独立扰动各中心。

`MODEL / ARGUED` 由 [@thm-ou-ch03-imported-rh] 使用实际带符号的零点纵坐标 $x$，各路独立选取有限支撑，至少在两枚互异纵坐标上赋予正权 $w_x$。四道使用同一柯西宽度 $h>0$，在实际中心 $s$ 制备 $f_s=(\sqrt{w_x}/(x-s-ih))_x$。记 $K(u,v)=\sum_x f_u(x)\overline{f_v(x)}$，$M_{uv}=K(u,u)K(v,v)-|K(u,v)|^2$，$D(u,v)=M_{uv}/[K(u,u)K(v,v)]$。每道的非零复增益都在亏量 $D$ 中消去。令 $a<b<c<t$ 为实际中心，保存单一比值 $R=\sqrt{D(a,b)D(c,t)/(D(a,c)D(b,t))}$ 后，归一化因子也消去。取 $H(z)=\sum_x w_x/(x-z)$、$A(z)=\prod_x(z-x)$，则 $E=A(1-iH)$。由 $\operatorname{Im}H>0$ 得上半平面的 Hermite–Biehler 不等式，核的额外因子 $A(u+ih)\overline{A(v+ih)}/\pi$ 在归一化时消去。

展开二列子式，$M_{uv}/(v-u)^2=\sum_{x<y}w_xw_y(x-y)^2/[q_x(u)q_y(u)q_x(v)q_y(v)]$，其中 $q_x(s)=(x-s)^2+h^2$。每路只有两个互异纵坐标时，和式仅有一项，$R$ 化为 $(b-a)(t-c)/[(c-a)(t-b)]$。此式对四个有序中心的单调方向分别为 $(-,+,-,+)$。各中心可独立漂移至多 $j<1/2$ 时，一转的最大值为 $(1+2j)^2/4$，两转的最小值为 $(1-2j)(3-2j)/8$。两界第一次相遇于 $j=(\sqrt{17}-4)/2$。

取 $h=1$，两路共同偏移均为 $+1$，四道另加 $(-j,j,-j,j)$ 和 $(j,-j,j,-j)$，其中 $j=29/500=0.058$。两转在 $\pm\gamma_1$ 等权，恰得 $R=159341/500000$。一转在 $(-\gamma_1,+\gamma_1,+\gamma_2)$ 赋权 $(1,32,\lambda)$，四个行列式均为 $\lambda$ 的仿射式。令 $R^2=(159341/500000)^2$ 并清除分母，二次式的常数项为负、二次项系数为正。有理区间复算将唯一正根夹在 $139<\lambda<144$。所以这对制备在两点支撑的接触阈值之前就有相同的 $R$。两路的 $D(a,b)$ 分别在 $(0.00036,0.00040)$ 与 $(0.003,0.004)$。只留这一个带标签读数，即使每路另有至多 $0.001$ 的绝对报告误差，仍能分开这对制备。[首两枚正纵坐标的区间](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [二次式与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324281050)

## 擦去地址符号后的最优二值读头 {#ou-waist-sign-erased-boundary-projector}

`MODEL / ARGUED` 用上面两枚终端旋子及同一边界核空间。先从恒等旋子与终端旋子各取一次哈密顿曝光。每路在两次曝光间固定本路原生双侧门概率表，并保留测线标签。门作用为 $q\mapsto lq\bar r$，$l,r=(1,\pm1,\pm1,\pm1)/2$。各测线按平方重叠 $X$ 读 $8(1+3X-4X^2)/15$。令 $S$ 为起点四个坐标轴的均值，$C$ 为终点四条归一化对角线 $e_0\pm e_1,e_2\pm e_3$ 的均值减去终点四轴均值。若六个门符号的乘积为正的概率是 $p_+$，逐地址展开四次响应给出 $S=4/5-2p_+/5$ 和 $C=2p_+/5-2/15-8x/15$，其中 $x=t^2/(1+t^2)^2$。因此将 $(15/8)(2/3-S-C)$ 截到 $[0,1/4]$ 后可作为地址幅值 $|u|$。十二项原始读数的系数绝对值均为 $15/32$，所以逐项绝对误差 $\epsilon$ 使截断前的地址幅值误差恰可达 $45\epsilon/8$。若门表改变并使正乘积概率从 $p_{\rm start}$ 变到 $p_{\rm end}$，还会引入 $3(p_{\rm start}-p_{\rm end})/4$ 的偏差。

令 $s=u^2$，将 $f(\sqrt s)$、$f(-\sqrt s)$ 各归一化为单位态，记它们的等权混合为 $\sigma(s)$。若两路允许的幅值区间不交，将相向端点平方得 $a>b$。取共同二值读头 $E_*$ 为 $\sigma(a)-\sigma(b)$ 的正谱投影，读其成功概率。反射交换两条有符号射线，并与 $E_*$ 对易，故两个符号给出同一概率。每个候选的符号混合比例也可任意。

在反射的两个子空间中，$\sigma(s)$ 的两个块分别沿 $g_j=\sqrt{m_jz_j}/(1-sz_j)$ 与 $h_j=\sqrt{m_j}z_j/(1-sz_j)$ 的射线，其中 $z_j=(\gamma_1/\gamma_j)^2$。第二块的迹为 $p(s)=sL/(1+sL)$，$L=\|h\|^2/\|g\|^2$。写 $D=\tfrac12\|\sigma(a)-\sigma(b)\|_1$。单测第二块已使 $D/(a-b)$ 至少为 $p'$ 的下界。记 $p'$ 的统一下界为 $p_*$，$\|\sigma''\|_1/2$ 的统一上界为 $K$。固定读头的割线斜率为 $D/(a-b)$，而全带任一点的导数与这条割线斜率至多相差 $K/16$。由首八枚纵坐标和谱尾矩界复算，$p_*-K/16>0.056110125$，所以固定读头在 $[0,1/16]$ 上严格递增。因而最坏洁净概率差在相向端点取得，恰为 $D$。反过来，两端点都可以采用等权符号，迹范数的变分式给出任一共同二值读头在这对状态上的概率差至多为 $D$。

在 $\epsilon=0.001$ 时，保留前八枚正纵坐标的区间、其计数与完整谱的尾界，得到 $D>0.000367768653$。另给两路各自的最终概率报告绝对误差 $\eta$，首次共报恰在 $\eta=D/2$，由相向端点概率的中点取得。若校准区间重叠，可直接采用相同地址。例取 $\eta=0.00009$，任意保留端点的重计时都保留分离。这里 $\epsilon$ 扰动的是哈密顿曝光，$\eta$ 扰动的是最终概率报告。由点击频数估计概率还须给出抽样律和同时误差界。[正谱投影的推导及全谱区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352370102)

## 共用高度误差下的腰面谐波 {#ou-waist-shared-height-harmonics}

`MODEL` 将 G.12.1 的两条等长腰面路线的单位自旋 $s_a$ 编码为 $q_a=(1+j)s_a/\sqrt2$。两旋量的普通 Hopf 读数相同。经喉道 $J(q)=\bar q i$ 后，在腰面的 Hopf 复坐标约定下得到 $v_a=-s_a^2$。若用双读小节的坐标 $V$，这里在赤道上取 $v=-i\bar V$。取共同赤道相位 $\mu=-s_1s_2$ 为参考，得到 $v_1/\mu=e^{i\beta}$、$v_2/\mu=e^{-i\beta}$，其中 $e^{i\beta}=s_1/s_2=(180+19i)/181$。右乘 $e^{it_\gamma/2}$ 在两路的该复坐标上都加相位 $t_\gamma=(\log 2)(\gamma+e_\gamma)$。[腰面自旋的标定](appendix-g-waist-spin-calibration.md) · [喉道双读](appendix-g-klein-octant-loop-calibration.md#ou-klein-hopf-octant-lift)

由 [@thm-ou-ch03-imported-rh] 取临界线上的全部 $0<\gamma\le T$，按解析重数计，以 $1-\gamma/T$ 归一化为三角权重。扰动高度时权重固定。每个不同纵坐标的误差 $e_\gamma$ 由两路和所有阶数共用，设 $|e_\gamma|\le4/(3n)$，$n=\log(T/(2\pi))-3/2$。先取有标签的 $k$ 次幂，再取总体均值。记 $M_k=\mathbb E e^{ikt_\gamma}$、$a_k=2\sin(k\beta)$，两路复均值之差为 $ia_kM_k$，虚部读数之差为 $D_k=a_k\Re M_k$。各 $a_k$ 均非零，因为单位根若有有理的迹 $2\cos\beta$，该迹必为整数，而此处为 $360/181$。

`ARGUED` 尖截断陆道和与零点计数按截断高度积分，分别给出三角加权的频率和与总量。无扰动时 $nM_k\to-(\log 2)2^{-k/2}$，而 $\theta=\gamma\log 2$ 的加权模一圈分布趋于均匀。置 $U=n(\log 2)e_\gamma$。一阶展开给出 $n\Re M_k=-(\log 2)2^{-k/2}-k\mathbb E[U\sin(k\theta)]+o(1)$，虚部为 $n\Im M_k=k\mathbb E[U\cos(k\theta)]+o(1)$，余项对允许的误差一致。[尖截断的陆道和](appendix-c.md#尖截断的陆道和)

前两阶可同时精确归零。令 $r=2^{-1/2}$，取 $(1-z^2)/z=r/2$ 的解 $z\in(0,1)$。函数 $\operatorname{sgn}[\sin\theta(z+\cos\theta)]$ 的前两阶正弦矩为 $2z/\pi,\,2(1-z^2)/\pi$，余弦矩为零。用 $-(\log 2)\pi r/(2z)$ 缩放即可抵消所需首项。以 $\sin\theta(z+\cos\theta)$ 作对偶检验给出相同的范数下界。把符号函数平滑后补回所需的矩，再微调前两阶正弦、余弦系数。有限高度下缩放后的矩映射导数趋于对角阵，沿这两类系数的对角元分别为 $-k/2$ 和 $k/2$，因此微调可使有限高度的复矩严格为零。所得最小碰撞半径乘以 $n$ 趋于 $\pi(1+\sqrt{33})/16<4/3$，所以给定预算内充分大的 $T$ 均可碰撞。

读取至第八阶时，将两路带标签的虚部均值作差，再取

$$
B=-2\sum_{k=1}^{8}(1-k/9)\frac{\sin(k\pi/4)}{k a_k}\,D_k .
$$

这组六个非零系数对应第 $1,2,3,5,6,7$ 阶。高度误差的一阶贡献是 $\mathbb E[U g(\theta)]$，其中 $g$ 是均值为一的非负费耶尔核的两次平移之半差，平移量为 $\pm\pi/4$。在均匀相位律下，$|g|$ 的均值至多为一，故这一项的绝对值至多为 $(4/3)\log 2+o(1)$。`NUM` 有理复算给出未扰动的 $nB$ 极限为 $(1133/840)\log 2$，并将每路各项误差对 $B$ 的合计增益界在 $28$ 以内。因此 $nB\ge(13/840)\log 2+o(1)$，即使每路每项再有至多 $1/(10000n)$ 的绝对读数误差，间隔仍为正。以上是充分大高度的总体均值结论。单次读数的判决概率另需抽样与噪声律。[矩抵消、费耶尔对照与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357919336)

## 同标签零互协方差与相位偏差椭圆 {#ou-waist-zero-diagonal-bias-ellipse}

`MODEL` 在共同的有向横向标架中标定等时两路的复单位读数 $z_A,z_B$，以 $z_B\overline{z_A}=e^{i\theta}$ 表示二倍相对自旋。与[独立高斯误差下的三次去偏](appendix-g-waist-spin-calibration.md#ou-waist-correlated-exposures)相比，这里的相位已知，读数取自两路拟合系数的总体乘积。按重数保留同一有限窗内的正零点高度 $\gamma_i$ 作为配对标签。临界线定理 [@thm-ou-ch03-imported-rh] 给出 $\rho_i=1/2+i\gamma_i$。令 $\psi_i=\gamma_i\log\sqrt2$，两路使用同一个满列秩设计矩阵 $X$，行向量为 $(1,\cos\psi_i,-\sin\psi_i,\cos2\psi_i,-\sin2\psi_i)$。各路分别拟合常数和二次谐波。以最小二乘算子的两条基频行为 $L$，将每路的两个基频系数合成复数 $\widehat z_A,\widehat z_B$。假定无噪声时这两个系数对恰好给出 $z_A,z_B$。

每路原始误差 $\varepsilon_A,\varepsilon_B$ 均为零均值，边际协方差各为 $uI$，其中 $u>0$。设 $H=\operatorname{Cov}(\varepsilon_B,\varepsilon_A)/u$，同标签零互协方差就是 $\operatorname{diag}H=0$。不同标签间的互协方差可以变化。联合协方差半正定恰好要求 $\|H\|_2\le1$，且每个这样的 $H$ 都可由联合高斯误差实现。总体乘积只用到这些二阶矩。对任一共用的实秩二滤波器 $L$，写 $G=LL^{\mathsf T}$、$a=\operatorname{tr}G$、$b=2\sqrt{\det G}$，以及 $V=G^{-1/2}L$、$P=V^{\mathsf T}V$、$Q=I-P$。记 $h_i=P_{ii}$，即第 $i$ 个标签在滤波行空间上的投影长度平方。

`ARGUED` 展开总体读数 $\mathbb E[\widehat z_B\overline{\widehat z_A}]$。若 $F=LHL^{\mathsf T}$，偏差为 $u(\operatorname{tr}F+i(F_{21}-F_{12}))$。将实、虚偏差分别除以 $ua,ub$，得到归一化坐标 $(r,t)$。记 $J$ 为平面上使 $(1,0)$ 转向 $(0,1)$ 的四分之一转动。在单位方向 $(c,s)$ 上求最大投影，由 $G^{1/2}JG^{1/2}=\sqrt{\det G}J$，这等价于将 $K=VHV^{\mathsf T}$ 与 $cG/a+sJ/2$ 作 Frobenius 配对。后一个矩阵的行列式为 $c^2\det G/a^2+s^2/4>0$。其 Frobenius 范数平方加两倍行列式为 $c^2+s^2=1$，故两个奇异值均为正且和为一。由极分解得唯一达界压缩 $K=cI+sJ$。所以允许任意互协方差时，偏差填满半轴为 $ua,ub$ 的椭圆。

达界的 $K$ 保持行空间中向量的长度。由 $H$ 和 $H^{\mathsf T}$ 都是压缩算子，行空间与其正交补之间的两个交叉块都必须为零。因此单位圆上的 $(c,s)$ 能在零对角约束下实现，当且仅当存在对称压缩算子 $W=QWQ$，满足 $W_{ii}=-ch_i$。正交补上的块可取其对称部分，既保留对角线，也不增大范数。这里 $sV^{\mathsf T}JV$ 是反对称的，对角线为零。虚轴两端 $c=0$ 总可取 $W=0$。若正实轴端点有补偿 $W_0$，沿圆周取 $W=cW_0$，再用凸性填满整个圆盘。反过来，保留整个椭圆就必须能补偿正实轴端点。 [偏差椭圆与边界补偿](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331522634) · [零对角约束的充要条件](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341010145)

`ARGUED / CERT` 对正实轴端点，可令 $W_0=-Q\operatorname{diag}(d)Q$，解方程 $\sum_jQ_{ij}^2d_j=h_i$。因为 $Q^2=Q$，该方程组第 $i$ 行的对角占优余量为 $(1-h_i)(1-2h_i)$。设 $m=\max_i h_i$。当 $m\le1-1/\sqrt2$ 时，方程有唯一解，且绝对值最大的分量满足 $\|d\|_\infty\le m/[(1-m)(1-2m)]\le1$。一个可用的标定窗取影片所列的 128 个标称高度。该表对应的标称设计满足 $\lambda_{\min}(X^{\mathsf T}X)>36$，由有理区间计算给出。若前 128 行的实际高度与该表逐项相差至多 $1/4$，由于行对高度的导数范数为 $\sqrt5\log2/2$，设计扰动的 Frobenius 范数小于 $9/4$，因而最小奇异值大于 $15/4$。追加行只增加半正定的 Gram 项。因 $L$ 的行空间包含于 $X$ 的列空间且 $X$ 各行的平方范数为 $3$，有 $h_i<3/(15/4)^2=16/75$，足以保留完整椭圆。放入指定区间是对高度的标定假设。 [标称高度表](https://github.com/the-omega-institute/trureturing-books/blob/c57e643bfa3e3389a7ceacfaca50d57a56963f24/books/omega-unification/films/two-quaternion-clocks/data/zeros.json) · [有理区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341010145)

`ARGUED` 三个标签就能给出被截去实轴端点的精确算例。取 $L$ 的两行为 $(\sqrt3,-\sqrt3,0)$ 与 $(1,1,-2)$，则 $G=6I$，$Q=\mathbf 1\mathbf 1^{\mathsf T}/3$，其中 $\mathbf 1=(1,1,1)^{\mathsf T}$。由 $\operatorname{tr}H=0$ 得 $r=\operatorname{tr}(PH)/2=-\operatorname{tr}(QH)/2$，故 $|r|\le1/2$。反之，取 $H=r(P-2Q)+tV^{\mathsf T}JV$，对角线为零，两个对角块的范数分别为 $\sqrt{r^2+t^2}$ 和 $2|r|$。归一化偏差恰填满 $r^2+t^2\le1$、$|r|\le1/2$ 的截盘。这样比较实轴上相反的两相位时，首次同报方差是无对角限制时的两倍。 [三标签截盘的精确构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341010145)

当两种候选各自拟合允许的 $H$ 时，由偏差集合的凸性与中心对称性，两总体读数集合相交恰在无噪声均值差落入两倍偏差集合时。镜像相位 $e^{\pm i\theta}$ 的差沿虚轴，所以即使椭圆被截去一部分，首次相交仍在 $u=|\sin\theta|/b$。在完整椭圆下，若比较 $e^{i\theta}$ 与 $1$，门槛为 $\tfrac12\sqrt{((1-\cos\theta)/a)^2+(\sin\theta/b)^2}$。取 $B$ 为一次转弯、$A$ 为两次转弯，有 $e^{i\theta}=(32039+6840i)/32761$。若两个候选共用同一个固定的 $H$，它们的共同偏差在求差时消去。这些相交门槛只描述总体乘积读数。 [相对自旋与总体相交门槛](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7341010145)

## 共用隐藏安装角时的六次奇偶读出 {#ou-waist-six-calibrated-route}

`MODEL` 取腰球上两条同速、等长且有共同到达切向 $T$ 的大圆弧路线。各自平行移动出发切线后，一条输运线垂直于 $T$，另一条沿 $T$。把终点切平面等距标定到同一横向旋子平面。校准块制备 $\mathbb RT$，信号块制备该路线的输运线。角度按 $\pi$ 取模，所以正交路线给信号块的二倍角加上 $\pi$。 [《量子计算的几何直觉》§30.8.3 的两条等时路线](https://github.com/the-omega-institute/trureturing-books/blob/69228236d71a19c60f699941b2be222b7149412f/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L489)

沿用[三曝光读出](appendix-g-waist-spin-calibration.md#ou-waist-shared-phase-triple)的门 $U,V$。每条记录抽一次均匀且隐藏的安装角 $\theta\in\mathbb R/\pi\mathbb Z$，校准与信号两块共用它。两块各自独立地按同一规律抽取高度 $\gamma$ 和单位根延迟 $D$，两者彼此独立，也独立于安装角。各自在块内保留这次抽样。以 $Z=e^{2i(\theta+\gamma\log p)}D$ 为每块在平行输入时的相位，正交输入使信号块的 $Z$ 取反。给定两块保留的相位及所选门，每次重新抽取一个伯努利位，点击率为 $U=(1+\Re Z)/2$ 或 $V=(1+\Im Z)/4$。令 $M_j=\mathbb E D^j\,\mathbb E p^{2ij\gamma}$，假设 $M_1=0$、$M_3\ne0$。

`ARGUED` 固定一条反馈记录，每次选用的区块及门已由该记录的前缀确定。一个区块的曝光次数限制了它在二倍安装角上的傅里叶阶数。块内取期望后，一阶项由 $M_1=0$ 消去。路线切换只改变信号块的奇阶项，而共同均匀安装角只保留两块阶数互为相反数的乘积。首个可能贡献的奇阶是三，要求两块各至少曝光三次。因此至多五次曝光时，所有反馈记录逐格同分布。此结论也适用于提前停止，或用独立于安装和相位的随机种子选门。

六次曝光中，只有两块各读三次的叶子可能有概率差。设两块的 $V$ 门数分别为 $k,l$，令 $v_0=(1,0)$、$v_1=(0,1/2)$、$v_2=(-1/4,0)$、$v_3=(0,-1/8)$。三次点击率相乘时，系数 $1/32$ 来自门 $U$ 的斜率 $1/2$ 的三次方与 $\cos^3 x$ 的三阶系数 $1/4$。每个 $V$ 为此项引入四分之一转动和因子 $1/2$，每个未点击反转符号。三阶相位向量随安装角均匀转动，其二阶矩矩阵为 $|M_3|^2I/2$。翻转信号块的奇阶项给出叶概率差 $\pm |M_3|^2(v_k\cdot v_l)/1024$，故每叶绝对差至多 $|M_3|^2/1024$。满深叶至多有 $64$ 个，混合协议也服从同一总变差上界。两块各测三次 $U$ 时每个叶子都达界，且概率差的符号只依赖两块点击数的奇偶是否相同。只保留这一位，便取得精确最优总变差 $|M_3|^2/32$。 [五次同分布与六次达界的推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353734086)

`NUM` 在 $500<\gamma\le1000$ 的 380 个高度上等权取样。延迟律取二次与三次单位根均匀律的等权混合，于是 $M_1=0$、$M_3(p)=\sum_\gamma p^{6i\gamma}/760$。在 $p=2647$ 时，六次最优总变差约为 $0.00013819046$，衡量的是单条记录的两个概率律的距离。 [有限零点窗复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353692840)

若两块各自重抽独立的均匀安装角，则任意有限曝光深度都同分布，因为每块各自只保留零阶。若改用共用安装角及未知的相邻高度耦合，配对谐波的系数由该耦合决定，低阶项可被消去。 [相邻高度耦合的 162 次门槛](appendix-g-waist-spin-calibration.md#ou-waist-adjacent-clock-depth)
