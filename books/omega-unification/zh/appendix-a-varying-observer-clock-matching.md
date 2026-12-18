# 变化观测者、精确时钟配准与素数分辨

## 允许观测旋转变化时的精确标量前缀等价 {#ou-induced-free-observer-scalar}

`MODEL / ARGUED` 设充分短的实际双段测地线路径具有真实转向，其两单位切向的夹角一致远离零及 $\pi$。闭合前缀返回在首弧的主旋转角为零，在第二弧严格递增。事实上，用 $Q=\exp_p(au)$ 及 $Q(s)=\exp_Q(sP_{p\to Q}v)$ 参数化双段路径，其中 $P_{p\to Q}$ 为径向平行移动。当曲率算子可逆时，闭合返回的光滑反对称主对数可分解为
$$
 \log H(a,s)=asK(a,s),\qquad K(0,0)=\pm\tfrac12R_p(u,v),
$$
因为它在两个坐标轴上恒为零，径向联络积分的首项即小三角的曲率项。在测量主旋转角的反对称矩阵范数中，$\|K\|$ 一致远离零。充分短的弧长满足 $\partial_s(as\|K\|)=a(\|K\|+s\partial_s\|K\|)>0$。

若两个连续的小角前缀轮廓均具有正长度的初始零区间，随后严格递增，且末端角相同，则通过遍历时刻的递增同胚可以将全程角度精确配准。先单调映射两个零区间，此后用严格递增角函数的逆。若非零区间的单位旋转轴连续且在首次转折具有右极限，则可构造将配准后的一个轴映至另一个轴的连续保向观测旋转族。将两条轴曲线连续提升到正交标架，以标架间旋转作观测映射，并在零区间常值延拓。末时刻可以指定任意将末端轴相互映射的旋转，只需再加入绕目标轴的连续滚转。这实现完整返回的逐点共轭，允许公共切空间内的一般动态观测旋转，因而放宽了固定观测及每个中间事件均保持端点方向的条件。

正交标架三段的圆球模型具有精确严格递增的标量轮廓。沿用前节法向记号，设末段部分法向角为 $x$。两个扇形三角的旋转轴相互垂直，前者沿 $W$，后者沿中间顶点在起点处的投影与 $W$ 的叉积。[直角三角扇形公式](appendix-a-arc-body-transport.md) 给出旋转半角正切 $\tan(a/2)\tan(b/2)$ 及
$$
 \frac{\sqrt{1-H^2}}{1+H}\tan(x/2),\qquad H=\cos a\cos b.
$$
其 Spin 乘积的标量部等于两个正标量部的乘积，因此在 $x>0$ 严格下降。首个扇形的角在中段亦严格递增。因此当末端旋转角相等的圆球双段路径存在时，可以建立所述标量前缀等价。

### 匹配内禀奇异分支的单调性及精确动态观测等价

回到具有法向角 $a=\epsilon^2 A_*(\epsilon)$、$b=\epsilon^3 B_*(\epsilon)$、$c=\epsilon$ 的实际内禀分支。其公共末端旋转角已严格相等。由局部双段论证，双段标量轮廓严格递增。现证明实际三段轮廓也严格递增，包括领先圆球标量导数为零的第二转折附近。

沿用原法向标架 $N_1,V,E_2,E_3$，即 $N_0=\cos a N_1-\sin a V$、$N_2=\cos b N_1+\sin b E_2$、$N_3=\cos c N_2+\sin c E_3$。经向轴为 $K=uV+vE_3$，而 $J=-vV+uE_3$，其中 $u=\cos\alpha,v=\sin\alpha$。常数 $c_1=1/(2D)$ 与 $c_2=1/(2f(0))$ 来自腰部 Christoffel 差。以与末段实际测地线的仿射参数成比例的 $s\in[0,c]$ 参数化进程。在中间顶点，初始法向速度在 $V,E_3$ 张成的平面内，因为内禀经向截面由 $K,N_2,E_3$ 张成。用 $s$ 作参数的初始法向速度为 $(1+O(c^2))E_3+\kappa V$，其中
$$
 \kappa=-\frac{uv(c_1u^2-2c_2v^2)}6 c^2+O(c^3)=-4g_0c^2+o(c^2),
 \qquad g_0=\frac{u_0v_0(c_1u_0^2-2c_2v_0^2)}{24}>0.
$$
为求此系数，将纬度和角向坐标中心置于中间腰部顶点。领先标度圆球弧位移为 $vK+uJ$。标度化的物理减圆球位置满足前述内禀比较中的 Dirichlet 方程，其驱动为 $z''(t)=tv(c_1u^2K+2c_2vuJ)$。因此初始导数为 $-v(c_1u^2K+2c_2vuJ)/6$。对 $s$ 速度乘以 $c^2$ 并投影到 $V$，即得上式。极限分支满足 $\alpha\to\alpha_0$ 及 $B_0=2g_0$。

记 $h(s)$ 为前两段实际弧及部分末段组成的闭合前缀正标量 Spin 返回的虚向量。为作比较，将其换为经过同样四个法向顶点的圆球扇形，其中包含实际当前端点。在 $s=0$，首个三角提升的虚轴在定向起点标架 $\widetilde V=\sin a N_1+\cos a V,E_2,E_3$ 中为 $E_3$。中间顶点在该处的投影为 $\cos b\sin a\,\widetilde V+\sin b E_2$。第二扇形的虚向量在 $s=0$ 的导数沿 $E_3$ 的分量为
$$
 -\frac{\kappa\sin b\cos a}{2(1+\cos a\cos b)}.
$$
将中间投影与投影后的初始速度叉乘，再除以三角在重合端点处的分母即可得到。组合两个扇形提升时，叉积项垂直于首个轴，所以圆球虚向量模的导数为此分量乘以第一个三角的正标量部，等于 $g_0bc^2+o(bc^2)$。

实际减圆球闭合前缀的 Spin 差是标记法向顶点的光滑函数。由前述内禀匹配中的联络积分估计，它在这些顶点的公共腰部点附近消去四阶以下的项。因此对当前端点的微分为三阶。在中段完成处所有顶点与该腰点的距离为 $O(a+b)=O(\epsilon^2)$，且 $s$ 速度有界，故两个虚向量导数之差为 $O(a^3)=O(\epsilon^6)$。在此完成处虚向量之差也在 $b=0$ 恒消失，因为两个返回均为正反重走。对 $b$ 光滑除法，将四阶界改进至 $O(b(a+b)^3)$。首个圆球虚向量的模渐近等于 $ab/4$，故其单位轴与实际单位轴相差 $O(a^2)$。圆球虚向量导数为 $O(a+b)$，投影到实际轴产生的额外误差为 $O(a^3)$。因此
$$
 \left.\frac{d}{ds}|h(s)|\right|_{s=0+}=g_0 B_0\epsilon^5+o(\epsilon^5)>0.
$$
这个符号还覆盖固定正进程采样不能判断单调性的转折紧邻处。

对末段的其余区间，$s$ 参数下的测地线流在 $(a,b,c,s,\alpha)$ 零点附近联合光滑，因为整段初始速度除以 $c$ 后能光滑延拓到 $c=0$。经过这样定义的部分端点的前缀传输也光滑。在 $a=b=0$，前缀与径向返回正反重走，故 $h_s,h_{ss}$ 关于 $(c,s,\alpha)$ 恒为零。光滑除法得到在 $0\le s\le c$ 一致的 $h_s,h_{ss}=O(a+b)$。在重合基点，虚向量关于 $a,s$ 的混合导数为定向标架中的圆球三角面积系数 $V\times E_3/4$。这是由四阶实际与圆球差及球面扇形分子得到。由于 $b/a\to0$，一致有 $h_s/a\to V\times E_3/4$。此外 $h(0)=O(ab)$，所以 $h=O(ab+(a+b)c)$。因此对于充分小正 $\epsilon$，末段全程有
$$
 \frac{d^2}{ds^2}|h|^2=2|h_s|^2+2h\cdot h_{ss}>0.
$$
结合 $|h|$ 的严格正初始导数，即证末段严格递增。三段路径的前两段也由同一局部双段论证使其在中段严格递增。所有旋转角充分小，故 $2\arcsin|h|$ 即递增的主旋转角。由光滑双段分解，旋转轴在首个转折存在右极限。

因此实际奇异匹配双段与三段，在允许保向观测旋转于整个切空间旋转群中连续变化并按标量角度配准时，具有精确全前缀共轭等价。末端事件可选择以前求出的固定端点匹配旋转。原路线的公共物理长度、共同速度下的固有时、带符号端点及末端法向复位均保持。新的配准由角度确定，中间复位及固有时读数不要求相等。固定观测障碍与前述逐点固定端点方向的障碍指出了区分这些路径所需的标记信息。实际内禀测地线打靶重放在 $\epsilon=0.08,0.03$ 时，从 $s/c=10^{-6}$ 至 $1$ 的每个采样进程均观察到返回反对称向量模递增，与解析符号及凸性论证一致。

### 动态观测旋转不可避免的尖锐倾角 {#ou-induced-free-observer-tilt}

记公共定向端点弦在起点法向切空间的单位方向为 $n$，两条按角度精确配准的非零前缀旋转的定向单位轴为 $k_2(t),k_3(t)$。其非零区间的标量角配准唯一。指定固定端点的末时刻滚转后，所有连续精确观测共轭的最大 $n$ 倾角下确界为
$$
 D_* = \sup_t\big|\angle(n,k_2(t))-\angle(n,k_3(t))\big|=\frac\pi2+O(\epsilon).
$$
证明有限尺度的等式时，记 $\theta_i=\angle(n,k_i)$。任一将 $k_2$ 映至 $k_3$ 的观测旋转 $R$ 满足 $\angle(Rn,k_3)=\theta_2$。球面三角不等式给出 $\angle(n,Rn)\ge|\theta_2-\theta_3|$。为求满足连续性的反向界，利用下文证明的奇异双段轴与 $n$ 一致横交。对任意角容差 $\eta>0$，选取距 $n$ 不超过 $\eta$ 且避开三段轴像及其相反像的附近单位方向 $n'$，其中包含初次转折右极限。这是可行的，因为三段轴作为原测地线进程的函数分段解析，首次转折处除去其简单消失因子也有解析延拓，而此种曲线的像在球面面积为零。末端附近三段轴与 $n$ 横交，故可在容差范围内将 $n'$ 连续插值为 $n$。由 $k_2$ 与 $n$ 在 $k_2^\perp$ 的归一化投影构造定向正交标架，并将其映至由 $k_3$ 与变化的 $n'$ 在 $k_3^\perp$ 的投影构造的标架。所得连续 $R$ 满足 $\angle(n',Rn)=|\theta_2-\angle(n',k_3)|$，因而 $\angle(n,Rn)\le|\theta_2-\theta_3|+2\eta$。末时刻 $n'=n$，由精确相同的末端带符号轴向分量及旋转角可知 $\theta_2=\theta_3$。标架映射即固定端点的末端滚转，由轴与 $n$ 的横交性它唯一。在初次转折前的零区间作常值延拓。令 $\eta\to0$ 即证精确下确界公式，也涵盖可能的孤立极点交会。

渐近值的证明使用双段虚向量除以首段法向角及第二段仿射进程后的光滑延拓。它的领先系数是极限短弧方向与 $E_3$ 的非零圆球面积叉积除以四。分支参数解析且 $n=E_3+O(\epsilon)$，所以双段轴在整个非零轮廓上一致垂直于 $n$ 至 $O(\epsilon)$。三段中段完成事件处，其首个三角 Spin 轴由短前缀比较趋于 $E_3$，误差为 $O(\epsilon)$。故在此配准事件，两轴相对 $n$ 的角度差绝对值至少为 $\pi/2-O(\epsilon)$。任一时刻双段角度为 $\pi/2+O(\epsilon)$，三段角度介于零与 $\pi$，给出相应上界。因此即使物理路径收缩到腰部点，全标量前缀精确配准仍要求趋于直角的观测倾斜。

### 精确角度配准的尖锐复位时钟代价 {#ou-induced-free-observer-reset}

在同一实际奇异分支上，记三段法向角为 $a=\epsilon^2A_*(\epsilon)$、$b=\epsilon^3B_*(\epsilon)$、$c=\epsilon$。设 $x$ 为末段起点至实际当前法向的法向角，$\lambda=x/\epsilon$。记此事件三段累计法向复位为 $C$，双段唯一相同旋转角前缀的累计复位为 $C_{\rm match}$。则在 $0\le\lambda\le1$ 上一致有
$$
 C_{\rm match}-C=\frac{B_0^2}{2A_0^2}\lambda^2(1-\lambda^2)\epsilon^4+o(\epsilon^4).
$$
前述证明给出动态观测下的精确标量等价，而严格递增使非零旋转角配准唯一。因此所有这类精确共轭中的绝对复位滞后上确界的最小值为
$$
 \boxed{\displaystyle \frac{B_0^2}{8A_0^2}\epsilon^4+o(\epsilon^4)=\frac{\delta_0}{2}\epsilon^4+o(\epsilon^4).}
$$
领先最大值在 $\lambda=1/\sqrt2$。其阶数为 $\epsilon^4$，而整个中段的复位为 $\epsilon^6$ 阶。

证明先比较相同复位 $C$ 下两个真实闭合前缀旋转反对称向量的模 $S_2,S_3$。因双段首法向角等于 $a$，其末段部分角 $y$ 满足 $\cos y=\cos b\cos x$。在理想球面直角模型中，记对应角的双段与三段反对称模平方差为 $G_R(a,b,x)$。圆球三角的模平方与三段正交扇形乘积对 $b,x$ 分别是光滑偶函数。在 $b=0$ 及 $x=0$，比较路线均化为腿长一致的圆球直角三角形，差为零。因此 $G_R$ 是 $b^2x^2$ 乘以光滑函数。在 $a=b=x=0$ 的系数为 $-1/4$，可取 $a=0$ 并使用直角三角的领先反对称模 $bx/2$ 验证。因此 $G_R/\epsilon^8\to-B_0^2\lambda^2/4$ 一致成立。

实际当前端点可能偏离对应整条圆球测地线。边值和一阶导数估计给出其起点法向弧方向误差为一致的 $O(\epsilon^2)$，而部分法向角 $x,y$ 精确。对于两邻边为 $L,t$、夹角偏离直角 $O(\epsilon^2)$ 的球面扇形三角，半角正切分子的 $\sin L\sin t$ 乘上 $1+O(\epsilon^4)$，分母相对于 $(1+\cos L)(1+\cos t)$ 的误差为 $O(Lt\epsilon^2)$。双段取 $L=a,t=y$，三段第二扇形取 $L=\arccos(\cos a\cos b),t=x$。所以宏观进程中实际端点偏移导致球面反对称模平方的变化为 $O(\epsilon^{10})$。三段第一个扇形保持，第二个扇形轴与首轴的点积为 $O(\epsilon^2)$，在 Spin 乘积标量部中的额外交叉贡献为 $O(ab(a+b)x\epsilon^2)=O(\epsilon^{10})$。因此经过实际当前端点的圆球扇形模平方差仍有相同的八阶系数。

再比较实际与圆球反对称向量。实际减圆球差 $E$ 是标记法向顶点的光滑函数，在公共极限腰点中心坐标中四阶以下 Taylor 项消失。三角返回有 $E(P,P,R)=0$，三段在两个中间顶点均与 $P$ 重合时也为零。用微积分基本定理除去短顶点相对 $P$ 的位移。例如双段得到短位移与从 $P$ 插值到 $Q$ 的 $E$ 导数积分相收缩，该积分系数三阶以下项消失。在每个固定 $\lambda>0$ 并于紧正 $\lambda$ 区间一致地，将坐标按 $\epsilon$ 缩放。短顶点趋于原点，末端趋于 $\lambda E_3$。首段短位移除以 $a$ 后，双段趋于水平短弧方向，三段趋于 $V$，额外中段位移满足 $b=o(a)$。由保留的三次齐次 Taylor 项，两个实际减圆球反对称向量分别除以 $a\epsilon^3$，趋于各自末端极限向量乘以 $\lambda^3$。该论证包含双段与三段部分末点不同的影响，因为缩放位置具有相同极限长位移，且在取极限前已除去首段短位移。同样，由二次面积项，圆球反对称向量除以 $a\epsilon$ 后，趋于各自领先末端向量乘以 $\lambda$。因此模平方差的真实修正，即各圆球向量与修正点积的两倍及修正模平方之差，为其八阶末端系数乘以 $\lambda^4$。因为精确末端模平方差为零，该系数是 $B_0^2/4$，由原匹配构造也等于 $A_0^2\delta_0$。所以
$$
 \frac{S_2^2-S_3^2}{\epsilon^8}\longrightarrow\frac{B_0^2}{4}(\lambda^4-\lambda^2).
$$
为一致涵盖 $\lambda=0$，应用前述固定末端滚转、相同复位的前缀算子误差界 $O(\epsilon^5)$。取反对称部给出配准后反对称向量之差的同阶上界，而二者模为 $O(a x+b x+ab)=O(\epsilon^3\lambda+\epsilon^5)$。因此其模平方差除以 $\epsilon^8$ 为 $O(\lambda+\epsilon^2)$。与紧正 $\lambda$ 区间论证结合，即证明整个末段区间的一致收敛。

最后双段反对称模平方作为连接后的复位 $r=-\log\cos y$ 的函数，其导数为
$$
 \frac{dS_2^2}{dr}=\frac{a^2}{2}(1+o(1))
$$
并由连续延拓一致涵盖起点。在光滑带符号部分法向角 $y$ 下，其向量为 $a y$ 乘以光滑函数，极限向量模为 $1/2$。此由两段塌缩处的光滑除法和领先圆球面积式得到。仿射进程至带符号角的映射在零点具有非零导数并光滑延拓，所以求 $dS_2^2/dy$ 再除以 $\tan y$ 即得导数式。充分小旋转的主角度相等当且仅当反对称模平方相等。由中值定理和 $a^2\sim A_0^2\epsilon^4$，把模平方差转化为上述一致复位滞后。在三段中段区间，两模为 $O(ab)$，故滞后为 $O(b^2)=o(\epsilon^4)$，而初始零区间可由复位精确配准。$\lambda^2(1-\lambda^2)$ 的唯一最大值即给出上确界。

实际内禀测地线重放对于每个采样三段进程，通过双段复位求解相等角度方程。当 $\lambda=1/\sqrt2$ 时，$\epsilon=0.08,0.04,0.02$ 的滞后除以 $\epsilon^4$ 分别约为 $0.02454696,0.02429182,0.02416912$，趋向 $\delta_0/2\approx0.0240496374$。其余六个采样进程也趋向同一预测轮廓。这些数值检查使用真实路径及其内禀返回传输。

### 尖锐固有时配准误差和观测角速度 {#ou-induced-free-observer-proper-rate}

沿用奇异匹配双段、三段的共同正恒定物理速度 $v_{\rm phys}<c_{\rm light}$ 及超静态固有时律 $d\tau=\nu\,d\ell/v_{\rm phys}$，其中 $\nu=\sqrt{1-v_{\rm phys}^2/c_{\rm light}^2}$，$\ell$ 为物理弧长。沿用腰部半径 $r$ 及度量因子 $A_1,B_1$。精确标量角配准也有尖锐物理时钟代价。所有允许精确动态观测前缀共轭的递增配准中，最大绝对固有时差的下确界为
$$
 \frac{\nu}{v_{\rm phys}}r A_0(A_1-1)\epsilon^2+O(\epsilon^3).
$$
共轭必将最大初始单位返回区间的终点相互映射，即首个物理连接处，其弧长差为 $r A_0(A_1-1)\epsilon^2+O(\epsilon^3)$。这给出下界，并排除充分小正尺度在相同固有时读数下的共轭。为求上界，在零区间取精确复位配准，此后采用精确标量角配准。将之与前述物理时钟定理中具有相同领先最大弧长差的精确复位配准比较。

在三段末弧角度 $x=\lambda\epsilon$ 处，记双段复位相等和标量角相等时的部分末弧角分别为 $y,y_*$。前述一致边界估计及双段逆函数导数给出单位法向复位差 $|\Delta C|\le C(\epsilon^4\lambda+\epsilon^6)$。由于小正角满足 $\tan t\ge t$，有 $|y_*-y|(y_*+y)\le2|\Delta C|$。又由 $\cos y=\cos b\cos x$ 得 $y\ge\max(x,b)$，且 $b\asymp\epsilon^3$。这些界给出一致的 $|y_*-y|=O(\epsilon^3)$。在三段中段，由双段模平方与标量递增估计，双段两种配准角均为 $O(b)$。物理弧长对部分法向角的导数一致有界，故两种配准的弧长比较差处处为 $O(\epsilon^3)$，即证尖锐性。公共末端固有时保持，中间读数则具有上述不可避免的差量。

还可量化自由动态观测者的惯性代价。用三段原恒速时程的物理参数 $\tau$ 作共同比较变量，将双段轮廓与唯一非零等角配准复合。设 $R(\tau)$ 为分段可微连续保向观测旋转，$[\omega]_\times=R'R^{-1}$ 为公共切标架中的角速度。指定固定端点的末端滚转，则最优峰值角速度服从尖锐定律
$$
 \boxed{\displaystyle \inf_R\operatorname*{ess\,sup}_\tau |\omega(\tau)|
 \sim\frac{v_{\rm phys}}{\nu r B_1 B_0}\epsilon^{-3}.}
$$
这里时间轴为三段实际固有时读数，双段配准后的中间固有时由前述时钟差描述。

证明记非零轮廓的定向轴为 $k_i$，三段末弧正标量 Spin 虚向量为 $h_3(x)$。前述导数与光滑分解估计用带符号的部分法向角 $x$ 等价替代仿射进程，得到在 $0\le x\le c$ 一致的
$$
 h_3(0)=\tfrac{ab}{4}(E_3+o(1)),\qquad \partial_x h_3=\tfrac a4(-E_2+o(1)).
$$
积分得 $h_3(x)=(a/4)[b(E_3+o(1))-x(E_2+o(1))]$，括号内向量误差为 $o(1)(b+x)$。两个极限向量正交，所以其模为 $(a/4)\sqrt{b^2+x^2}(1+o(1))$。微分单位方向即得
$$
 \big|\partial_x k_3\big|\le\frac{1+o(1)}{\sqrt{b^2+x^2}},\qquad
 \big|\partial_x k_3(0+)\big|=\frac{1+o(1)}b.
$$
在先前中段区间，方向由虚向量除以两个短法向角乘积后的光滑非零因子归一化得到，所以其对部分角的导数有界。类似地，由首个转折处的光滑分解，双段轴相对于自身第二部分角 $y_*$ 的导数有界。其 Spin 虚模对 $y_*$ 的导数为 $(a/4)(1+o(1))$，而三段在任一部分角参数下的虚模导数为 $O(a)$。故两区间配准角 $y_*$ 对三段部分角的导数一致有界，特别是配准后双段轴的固有时导数也一致有界。末弧上，由腰部度量中的法向速度趋于 $E_3$，有 $d\ell/dx=rB_1(1+o(1))$ 一致成立。这些估计给出上述 $|dk_3/d\tau|$ 的领先峰值，在中段完成的右极限已达到。

微分 $Rk_2=k_3$ 得 $k_3'=\omega\times k_3+Rk_2'$，故任一可微点 $|\omega|\ge|k_3'|-|k_2'|$。为求上界，用生成元 $k_i\times k_i'$ 的水平旋转方程传输两个轴标架。标架间旋转的角速度为 $k_3\times k_3'-R(k_2\times k_2')$，其模至多为 $|k_3'|+|k_2'|$。该配准在初始零区间可常值延拓。在三段末弧宏观后半段，可沿 $k_3$ 加入光滑旋转以达到指定末端滚转。该区间固有时长为 $\epsilon$ 阶，轴导数为 $O(\epsilon^{-1})$，且可以选择总变化有界、导数为 $O(\epsilon^{-1})$ 的插值滚转角。故额外角速度，包括滚转轴变化的贡献，在该处为 $O(\epsilon^{-1})$，领先峰值保持。这就证明连续分段可微观测旋转的尖锐定律。

对边界层 $x=bz$，固定 $z\ge0$，极限三段轴为 $(E_3-zE_2)/\sqrt{1+z^2}$，与中段完成轴的夹角为 $\arctan z$。实际内禀打靶重放在 $z=1$、$\epsilon=0.08,0.04,0.02$ 时得到 $0.78541784$、$0.78540434$、$0.78540032$，趋于 $\pi/4$。领先物理弧长配准差的系数 $r A_0(A_1-1)\approx0.00336060676$，每单位弧长的角速度系数 $1/(rB_1B_0)\approx1045.59536$。

更一般地，动态观测旋转产生精确的联络项。对任意分段可微、满足 $H_3=RH_2R^{-1}$ 的基点旋转，在同一参数下记 $H_i'H_i^{-1}=[\omega_i]_\times$。微分得到
$$
 \omega_3-R\omega_2=(I-H_3)\omega.
$$
$I-H_3$ 在 $k_3$ 的垂直平面上的奇异值为 $2|\operatorname{Im}q_3|$，在 $k_3$ 上为零。故该联络修正的模精确等于 $2|\operatorname{Im}q_3|$ 乘以观测者的横向角速度。观测旋转率构成额外联络观测量。上述固有时配准差来自两条给定世界线及其配准，角速度代价由其前缀传输确定。

### 精确标量配准上的实际零点谱分辨 {#ou-induced-free-observer-zero-resolution}

使用奇异匹配定理的相同公共带符号制备，首段符号为 $U$，其余全部为共享符号 $V$，时钟尺度为 $\kappa>0$。初始零区间选精确复位配准。此后首段完成复位在两条路线上相同，故每个精确标量配准事件的带符号差为 $\kappa V(C_{\rm match}-C)$。最大绝对差为
$$
 M_\epsilon=\frac{\kappa\delta_0}{2}\epsilon^4+o(\epsilon^4).
$$
由连续性其绝对值域为 $[0,M_\epsilon]$，因为末端差为零。任何精确观测共轭均强制同一非零角配准，所以所选零区间比较使最大差最小。

采用冻结临界线定理作零点高度制备。对经验余弦核 $K_T(u)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma u)$，精确标量配准的最大平均差相位亏损恰为 $1-\min_{0\le u\le M_\epsilon}K_T(u)$。当 $T\to\infty$、$T\epsilon^4\to\tau_0\in[0,\infty)$ 时，前述 Riemann–von Mangoldt 计数核估计 $K_T(u)=\operatorname{sinc}(Tu)+O(1/\log T+|u|+1/T)$ 给出
$$
 \lim\max D_T=1-\min_{0\le z\le \kappa\delta_0\tau_0/2}\operatorname{sinc}z.
$$
当 $T\epsilon^4\to0$ 时，由余弦 Taylor 展开及高度二阶矩 $\sim T^2/3$，尖锐相对式为 $(T\kappa\delta_0\epsilon^4/2)^2/6$。对固定有限非空高度表，最大亏损渐近等于 $M_\epsilon^2$ 乘以该表高度平方均值再除以二。当 $T\epsilon^4\to\infty$ 时，完整连续差量值域包含达到 sinc 全局最小值所需的参数，归一化核估计给出反向界。极限为 $1-\min_{z\ge0}\operatorname{sinc}z$。因此临界线相位仪器以四次尺度分辨这些精确角等价真实路径的中间时钟信息。

### 变速时程下的精确公共固有时历史 {#ou-induced-free-observer-clock-schedule}

`MODEL / ARGUED` 保持实际几何并采用奇异双段与三段的强制标量角配准。在同一超静态度量 $-c_{\rm light}^2dt^2+g$ 中，允许两条路线各有变动的正亚光速。对任意两条等长标记空间路线，若具有递增分段光滑的弧长配准 $\ell_2=f(u)$、$u=\ell_3\in[0,L]$，且在各开弧段上 $q=f'(u)$ 为正并有界，则存在使各配准事件固有时历史相同、总坐标历时相同的构造。对于奇异分支，由严格导数正性和光滑分解估计，在每个固定充分小正尺度，强制非零角配准满足这些性质。初始单位返回区间选线性配准。固定正尺度下各连接处的单侧导数有限且为正。

固定 $0<\zeta<1$ 并定义
$$
 B(q)=\frac{(q+1)/\zeta-\zeta(q-1)}2,\qquad
 A(q)=\frac{(q+1)/\zeta+\zeta(q-1)}2,\qquad
 Z(q)=\sqrt{B(q)^2-1}.
$$
对 $q\ge0$，有 $B(q)>1$、$A(q)>q$、$A^2-B^2=q^2-1$，所以 $Z=\sqrt{A^2-q^2}>0$。定义公共固有时坐标及两条坐标时历史
$$
 \frac{d\tau}{du}=\frac{Z(q)}{c_{\rm light}},\qquad
 \frac{dt_3}{du}=\frac{B(q)}{c_{\rm light}},\qquad
 \frac{dt_2}{du}=\frac{A(q)}{c_{\rm light}},
$$
初值均为零。由于两条物理弧长导数分别为 $1,q$，且均满足 $c_{\rm light}^2d\tau^2=c_{\rm light}^2dt_i^2-d\ell_i^2$，故这些是精确正类时时程。其速度分别为 $c_{\rm light}/B$ 和 $c_{\rm light}q/A$，在各开区间内严格介于零与光速之间。因 $\int_0^Lq\,du=L$，两个总坐标历时皆为 $T=L/(c_{\rm light}\zeta)$。其逐点坐标时差精确等于
$$
 t_2(u)-t_3(u)=\frac\zeta{c_{\rm light}}[f(u)-u].
$$
此构造使两个配准端点事件对应相同到达时刻。完整坐标时历史相等当且仅当空间弧长配准为恒等。

公共固有时长 $S(\zeta)=c_{\rm light}^{-1}\int_0^L Z(f'(u))\,du$ 在 $\zeta$ 从零增加到一时连续严格下降，端点极限分别为无穷及零。事实上对每个 $q\ge0$，$B$ 随 $\zeta$ 严格下降且为正。由于 $q$ 有界，显式仿射式给出积分极限。所以可通过唯一 $\zeta$ 指定任意正公共固有时长。固定 $\zeta$ 时，坐标总历时已如上确定。由 $B\mapsto\sqrt{B^2-1}$ 严格凹性可得
$$
 S(\zeta)\le \frac L{c_{\rm light}}\sqrt{\zeta^{-2}-1},
$$
等号恰在 $q=1$ 几乎处处成立时达到。一般地，对固定长度及总坐标历时的路线，由 $v\mapsto\sqrt{1-v^2/c_{\rm light}^2}$ 的凹性，恒速达到相同固有时上界。对于等长双路线，若完整固有时历史相同且达到上界，则两条均为恒速、弧长配准为恒等。显式变速时程对任何给定空间配准均可实现公共固有时历史及共同到达时刻，非恒等空间配准对应严格上界。

对奇异分支选择线性零区间配准，连接两个实际首个转折。其初始三段弧长为 $r A_0 A_1\epsilon^2+O(\epsilon^3)$，斜率为 $q_0=A_1^{-1}+O(\epsilon)$。因此固定 $\zeta$ 的精确时程相对恒速固有时最大值具有量化亏损。令
$$
 Z_1=\sqrt{\zeta^{-2}-1},\quad
 J_\zeta(q)=Z_1\frac{q+1-\sqrt{(q+1)^2-\zeta^2(q-1)^2}}2.
$$
其为非负切线差 $Z(1)+Z'(1)(q-1)-Z(q)$，其中 $Z'(1)=Z_1/2$。因此相对恒速最大值之差为 $c_{\rm light}^{-1}\int J_\zeta(q)du$。中段物理长度为 $\epsilon^3$ 阶且 $q$ 有界，贡献 $O(\epsilon^3)$。末段上利用解析轴及模的估计、$a\asymp\epsilon^2$、$b/a=O(\epsilon)$ 及各点在腰点 $\epsilon$ 阶邻域，将先前一致 $o(1)$ 余项改进至 $O(\epsilon)$，尤其
$$
 h_3=\tfrac a4[bE_3-xE_2+O(\epsilon)(b+x)],\qquad
 \partial_x h_3=\tfrac a4[-E_2+O(\epsilon)].
$$
双段有 $\partial_y|h_2|=(a/4)(1+O(\epsilon))$。对等角配准微分，并利用两个物理度量因子 $rB_1(1+O(\epsilon))$，得到末弧一致的 $q=x/\sqrt{b^2+x^2}+O(\epsilon)$。在 $x=b$ 分开积分并估计 $(1-x/\sqrt{b^2+x^2})^2$ 的尾部，得该段 $(q-1)^2$ 的积分为 $O(b+\epsilon^3)=O(\epsilon^3)$。有界非负 $q$ 时 $J_\zeta(q)=O((q-1)^2)$，故末段贡献亦为 $O(\epsilon^3)$。因此对构造时程有
$$
 \frac L{c_{\rm light}}\sqrt{\zeta^{-2}-1}-S(\zeta)=\frac{r A_0 A_1}{c_{\rm light}}J_\zeta(A_1^{-1})\epsilon^2+O(\epsilon^3)>0.
$$
同一空间配准及坐标时差恒等式给出该时程的尖锐最大坐标时差 $\zeta r A_0(A_1-1)\epsilon^2/c_{\rm light}+O(\epsilon^3)$。因此实际双段和三段可同时具有精确带符号末端几何、连续动态观测下标量前缀共轭、公共总法向复位以及适当正变速时程后的公共固有时历史。总坐标时亦相等，中间坐标时历史具有上式明确定量差。这里的固有时亏损公式针对构造的一参数时程。

### 固定共同到达时刻的全局最优固有时长 {#ou-induced-free-observer-optimal-clock}

`ARGUED` 考察前述等长调度问题，给定弧长映射 $f$ 及导数 $q=f'>0$，对每个固定路径其导数有正下界及有限上界。固定公共总坐标历时 $T>L/c_{\rm light}$。记 $z=c_{\rm light}d\tau/du$、$B=\sqrt{z^2+1}$、$A=\sqrt{z^2+q^2}$。在约束 $\int A\,du=\int B\,du=c_{\rm light}T$ 下，最优公共固有时长为 $c_{\rm light}^{-1}\int_0^Lz\,du$ 的最大值。若 $q=1$ 几乎处处成立，常数 $z$ 达到通常恒速界。否则存在唯一正乘子 $\lambda,\mu$，满足 $\lambda+\mu>1$，且唯一最优正 $z(u)$ 逐点由
$$
 1=\frac{\lambda z}{\sqrt{z^2+1}}+\frac{\mu z}{\sqrt{z^2+q(u)^2}}
$$
确定，乘子由两个坐标历时积分设定。

证明定义对偶标量
$$
 H(\lambda,\mu;q)=\sup_{z\ge0}[z-\lambda\sqrt{z^2+1}-\mu\sqrt{z^2+q^2}],
 \qquad D=(\lambda+\mu)c_{\rm light}T+\int_0^L H(\lambda,\mu;q(u))du.
$$
对和大于一的非负乘子，由严格凹性可得唯一正最大化点，因为零点导数为一，而无穷远极限为 $1-\lambda-\mu<0$。其导数方程为上式，最大化点随 $q>0$ 以及乘子在和大于一的范围内光滑变化。对所有可行时程，$D$ 为 $\int z$ 的上界。在乘子和为一时，连续延拓为 $H=0$，因为令 $z\to\infty$ 可趋近上确界。对有界 $q$，取 $z=(\lambda+\mu-1)^{-1/2}$ 便得负的 $\sqrt{\lambda+\mu-1}$ 阶下界，而上界为零，因此此处一致连续。取 $z=0$ 得 $D\ge(\lambda+\mu)(c_{\rm light}T-L)$，趋于无穷。单路线恒速对偶选取 $\mu=0$ 时可令 $D=\sqrt{(c_{\rm light}T)^2-L^2}<c_{\rm light}T$，故最小值在乘子和严格大于一时达到。

该最小点的包络导数为 $\partial_\lambda D=c_{\rm light}T-\int B$、$\partial_\mu D=c_{\rm light}T-\int A$。若在 $\mu=0$ 处取得最小值，则 $z$ 为常数且 $\int B=c_{\rm light}T$。对均值为一的非恒定 $q$，严格 Jensen 不等式给出 $\int A>c_{\rm light}T$，使 $\mu$ 的右导数为负，与最小性矛盾。若 $\lambda=0$，最大化点正比于 $q$，对称论证给出 $\int B>c_{\rm light}T$。故两乘子均为正，两个约束严格达成等式。逐点达到 $H$ 证明对偶上界与可行目标相等，其对 $z$ 的严格凹性证明最优时程几乎处处唯一。若两组乘子给出同一最优解，则除非两组相同，导数方程相减会给出恒定比 $A/B$。相等积分使该比为一，进而 $q=1$ 几乎处处成立。故非恒定情形的乘子唯一。分段光滑正 $q$ 对应的最优固有时时程亦为正且分段光滑。

若配准仅在初始零角区间之后强制，则该区间上的线性弧长配准本身最优。固定乘子时，$H$ 由 $(z,q)$ 联合凹函数的部分最大化得到，故关于 $q$ 为凹函数。在线性配准的端点保持下，对区间导数 $q$ 平均，由 Jensen 增大 $D$ 中对应贡献。直接用线性零区间配准的最优乘子为任一替代配准求对偶上界，替代配准的对偶目标不超过线性者，且线性者达到等式。由于两个乘子为正，当两个最大化 $z$ 不同时可用对 $z$ 的严格凹性，当它们相同时可用 $-\mu\sqrt{z^2+q^2}$ 在正 $z$ 下关于 $q$ 的严格凹性，从而证明 $H$ 在 $q>0$ 上严格凹。故若达到相同最优值，零区间导数必须几乎处处恒定。若全程线性且 $q=1$，取其最优乘子和的任意正拆分，同样得到此严格性。

先前的显式时程在一个情形下精确最优。若 $q$ 仅有两个正值 $q_-<1<q_+$，则最优 $z$ 在各值的集合上为常数。两个总坐标时相等且 $\int(q-1)=0$，强制 $(A-B)/(q-1)$ 在这两个集合上取得同一值 $\zeta$。由于 $z>0$，其在 $(0,1)$ 内。由 $A^2-B^2=q^2-1$ 得 $A+B=(q+1)/\zeta$，积分给出 $\zeta=L/(c_{\rm light}T)$。这些恰为前述显式时程公式。

对于奇异内禀分支，即使强制非零配准导数连续变化，显式时程仍达到二阶最优。固定 $0<\zeta<1$、$T=L/(c_{\rm light}\zeta)$，并采用最优线性零区间配准。令 $q_*=1/A_1$、$\nu_0=\sqrt{1-\zeta^2}$。选取和为 $1/\nu_0$ 的固定测试乘子，使其逐点导数方程在 $q_*$ 和 $q=1$ 时均由显式时程达到。$q=1$ 时显式 $z$ 满足 $z/B=z/A=\nu_0$。在 $q_*<1$ 时，$B$ 小于 $1/\zeta$，而 $A/q_*$ 大于 $1/\zeta$，所以 $z/B<\nu_0<z/A$，存在唯一具有指定和的正乘子。记为 $\lambda_0,\mu_0$，比较逐点对偶最优值与显式时程
$$
 G(q)=H(\lambda_0,\mu_0;q)-[Z(q)-\lambda_0B(q)-\mu_0A(q)]\ge0,
$$
其中括号内 $A,B,Z$ 是 $q$ 的显式时程函数。该光滑非负差在 $q=q_*$ 及 $q=1$ 为零，故各根附近由到根的距离平方控制。由定义的上确界对有界非负 $q$ 保持有界且连续延拓至零，故整个有界区间上 $G(q)=O((q-1)^2)$。零区间 $q=q_*+O(\epsilon)$ 且长度为 $O(\epsilon^2)$，差积分为 $O(\epsilon^4)$。中段长度为 $O(\epsilon^3)$，末弧则应用已证 $\int(q-1)^2du=O(\epsilon^3)$。所以 $\int G\,du=O(\epsilon^3)$。显式时程两个精确历时积分已为 $c_{\rm light}T$，故其目标值与该固定对偶上界的差恰为 $\int G\,du$。全局最优值与显式固有时长之差至多为 $O(\epsilon^3)$。

从而即使允许自由初始零区间配准，在全部正时程中固定共同到达时刻的全局最大公共固有时长 $S_{\max}$ 具有尖锐亏损
$$
 \boxed{\displaystyle \frac L{c_{\rm light}}\sqrt{\zeta^{-2}-1}-S_{\max}
 =\frac{r A_0 A_1}{c_{\rm light}}J_\zeta(A_1^{-1})\epsilon^2+O(\epsilon^3).}
$$
领先系数严格为正。因此显式构造得到的二阶时钟亏损就是内禀标量角配准自身强制的最优领先亏损。

### 自由固有时长下的全局最优观测角速度尺度 {#ou-induced-free-observer-minimax-rate}

`MODEL / ARGUED` 对实际奇异双段、三段固定公共坐标到达时刻 $T=L/(c_{\rm light}\zeta)$，其中 $0<\zeta<1$。允许正类时变速时程并保持配准固有时历史相同，其公共总固有时长可变化。要求精确全部标量角共轭，并指定固定端点的末端观测旋转。此时按公共固有时计的尖锐最优峰值角速度为
$$
 \boxed{\displaystyle \inf\operatorname*{ess\,sup}_\tau|\omega|
 \sim\frac{\pi}{2(T-L/c_{\rm light})}
 \sim\frac{\pi c_{\rm light}}{2r B_1(\zeta^{-1}-1)}\epsilon^{-1}.}
$$
下确界遍及自由初始零区间配准、观测旋转及所有满足条件的正时程。

下界使用三段中段完成后边界层 $0\le x\le Kb$，其中 $K>0$ 固定。该区间首尾前缀轴夹角趋于 $\arctan K$，而配准双段轴的弧长导数有界，在该区间只变化 $o(1)$。微分 $Rk_2=k_3$ 并积分角速度不等式，得所需观测角变化至少 $\arctan K-o(1)$。三段该区间物理长为 $O(Kb)$。区间外的坐标遍历至少需要 $(L-O(Kb))/c_{\rm light}$，区间内固有时至多为坐标时。故峰值至少为 $(\arctan K-o(1))/(T-L/c_{\rm light}+O(Kb)/c_{\rm light})$。先固定 $K$ 令 $\epsilon\to0$，再令 $K\to\infty$。

为求上界，初始零区间用线性弧长配准，此后用强制标量角映射，记 $u=\ell_3$。从指定末端姿态出发向后解两个轴标架的水平方程，构造连续观测配准，并在初始零区间常值延拓。其每单位弧长角速度记为 $m(u)$，至多为 $|dk_3/du|+|dk_2/du|$。解析边界层估计给出
$$
 h_3(x)=\tfrac a4[bE_3-xE_2+O(\epsilon)(b+x)],\qquad
 h_3'(x)=\tfrac a4[-E_2+O(\epsilon)].
$$
由 $|k_3'|=|h_3\times h_3'|/|h_3|^2$ 得其法向角导数一致上界 $(1+O(\epsilon))b/(b^2+x^2)+O(\epsilon)/(b+x)$。余项积分为 $O(\epsilon\log(1/\epsilon))$。其他区间的轴导数及配准双段导数在弧长中有界。上述角变化下界与此可积上界证明 $\int_0^L m\,du\to\pi/2$，变化量集中于缩小的末弧边界层。

固定 $\eta>0$，设 $W=(1+\eta)\pi/[2(T-L/c_{\rm light})]$。在固有时变量 $z=c_{\rm light}d\tau/du$ 中先取暂定时程
$$
 z_s(u)=\frac{s c_{\rm light}m(u)}{W}+\epsilon,\qquad 1\le s\le1+2\eta.
$$
此后对 $z_s$ 的任一非负增加均保持 $|\omega|\le W$。沿用 $q=f'(u)$、$A=\sqrt{z^2+q^2}$、$B=\sqrt{z^2+1}$。该暂定族的总坐标时差量 $D(s)=\int(A-B)du$ 一致为 $O(\epsilon^3)$。验证时写成 $A-B=(q-1)\rho$，其中 $\rho=(q+1)/(A+B)$ 及 $\int(q-1)=0$。首个零区间中 $q=A_1^{-1}+O(\epsilon)$、$m=0$，减去 $q-1$ 后对 $D$ 的贡献为 $O(\epsilon^4)$。中段长 $O(\epsilon^3)$ 且 $q$ 有界。末段前述导数估计给出 $|q-1|\le C[b^2/(b^2+x^2)+\epsilon]$，角速度估计则给出
$$
 z_s\le C\left[\frac{\epsilon b}{b^2+x^2}+\frac{\epsilon^2}{b+x}+\epsilon\right].
$$
在 $x\le\epsilon^2$，用 $0<\rho\le1$ 积分上述 $|q-1|$ 界，得到 $O(b+\epsilon^3)$。在 $x\ge\epsilon^2$，$q$ 一致远离零、$|q-1|=O(\epsilon)$，且 $1-\rho\le C z_s^2$。对尾部积分该 $z_s$ 平方上界为 $O(\epsilon^2)$，同样得到 $O(\epsilon^3)$。末弧物理弧长与法向角积分之间的换算因子一致具有正上下界。

精确修正小量 $D(s)$，且只对 $z_s$ 积分增加 $o(\epsilon)$。若 $D(s)<0$，在初始零区间增添非负常幅。该处 $q<1$，故严格连续地增大 $D$。该区间 $q-1$ 的负质量为 $\epsilon^2$ 阶。其基准 $z_s=\epsilon$，由 $\rho$ 的显式分母可知，充分大固定 $M$ 的振幅 $M\sqrt\epsilon$ 使 $D$ 增量至少为任意指定固定倍数的 $\epsilon^3$。若 $D(s)>0$，则在末段 $x\ge\epsilon^{3/2}$ 且 $q>1$ 的子集增加 $z_s$。其正 $q-1$ 质量至少为常数倍 $\epsilon^2$，因为总正负质量相等，初始零区间已提供该阶负质量，而舍去的早期正质量至多为 $O(b+\epsilon^{5/2})=o(\epsilon^2)$。该后段集合中基准 $z_s=O(\sqrt\epsilon)$，增加 $M\sqrt\epsilon$ 使每个正的 $A-B$ 至少减少 $cM^2\epsilon(q-1)$，其中 $c>0$ 固定且尺度充分小。可令减量超出原 $D(s)$。两种符号的修正对振幅均严格单调。由介值定理选择使差为零的唯一振幅，所得幅度随 $s$ 连续，在符号变化处趋于零。新增 $z$ 积分为 $O(\sqrt\epsilon L)=o(\epsilon)$。由强制配准在标记转折之外的解析性，固定尺度的后段修正集合为有限区间之并，所得时程为正且分段光滑。

最后令公共到达时刻具有精确所需数值。对这些平衡时程，其三段坐标历时一致满足
$$
 T_3(s)=\frac L{c_{\rm light}}+\frac{s}{W}\int_0^L m(u)du+o(\epsilon).
$$
事实上 $\sqrt{1+z^2}-1$ 与 $z$ 的差绝对值至多为 $\min(1,z)$。在末法向角 $\epsilon^{3/2}$ 处分开，此前相关物理长度为 $o(\epsilon)$，此后上述界连同修正给出 $z=O(\sqrt\epsilon)$。其他区间对此差也仅贡献 $o(\epsilon)$。修正后时程的历时积分随 $s$ 连续。因 $\int m\to\pi/2$，充分小正尺度时 $s=1$ 历时小于 $T$，$s=1+2\eta$ 时大于 $T$。由连续性，在保持 $D(s)=0$ 时可达到精确共同到达时刻 $T$。公共固有时参数 $d\tau=z du/c_{\rm light}$ 给出两条路径正亚光速时程，并实现观测角速度界 $W$。任取足够小 $\eta$ 即证尖锐上界。这些时程的公共固有时长相对趋于 $T-L/c_{\rm light}$，其大部分固有时预算分配给观测轴快速变化的边界层。

### 固定坐标及时固有时长的联合尖锐界 {#ou-induced-free-observer-joint-clock-rate}

`MODEL / ARGUED` 在同一实际内禀测地线奇异分支上，现同时指定公共坐标到达时刻 $T=tL/c_{\rm light}$ 与公共固有时长 $S=\sigma L/c_{\rm light}$。固定常数
$$
 t>1,\qquad t-1<\sigma<\sqrt{t^2-1},\qquad
 \alpha_* = \frac{t^2-\sigma^2-1}{2(t-\sigma)}\in(0,t-1).
$$
在初始零区间之后使用强制标量角配准，允许正变动亚光速，并指定固定端点的末端观测旋转。充分小正 $\epsilon$ 时可实现精确公共固有时历史及两个指定的总历时。此外按公共固有时计的最优峰值观测角速度为
$$
 \boxed{\displaystyle \inf\operatorname*{ess\,sup}_\tau|\omega|
 \sim\frac{\pi c_{\rm light}}{2\alpha_*L}
 \sim\frac{\pi c_{\rm light}}{2\alpha_*rB_1}\epsilon^{-1}.}
$$
此式给出固定内区间历时范围上的领先权衡。当 $\sigma\downarrow t-1$，$\alpha_*\uparrow t-1$，系数回到前述自由固有时长界。当 $\sigma\uparrow\sqrt{t^2-1}$，$\alpha_*$ 趋于零。

下界使用相同的末段轴变化层 $0\le x\le Kb$，固定 $K$。记其三段物理长度为 $\ell_I=O(Kb)$、分配的固有时为 $a_I$。观测者在该区间内须有至少 $\arctan K-o(1)$ 的累计角变化。区间外坐标时至多为 $T-a_I$。固定历时和长度的类时固有时被积函数的凹性给出
$$
 S\le a_I+\sqrt{(T-a_I)^2-((L-\ell_I)/c_{\rm light})^2}.
$$
根号内非负，因为区间外坐标时至少为 $(L-\ell_I)/c_{\rm light}$。归一化后，$a_I c_{\rm light}/L$ 的任意子列极限 $\alpha$ 属于 $[0,t-1]$，且满足 $\sigma\le\alpha+\sqrt{(t-\alpha)^2-1}$。后者右侧在此区间严格递减，令之等于 $\sigma$ 可得恰为 $\alpha_*$ 的解。故 $a_I\le(\alpha_*+o(1))L/c_{\rm light}$。以所需轴变化除以分配时间，再令 $K\to\infty$ 即得下界。

构造使用从指定末端姿态向后积分的水平观测配准及线性零区间配准，其三段弧长角变化密度为 $m(u)$ 且 $M=\int m\,du\to\pi/2$。记弧长导数 $p=f'(u)$，故 $\int p\,du=L$。引入 $(t-\alpha_*,\alpha_*)$ 的紧邻域内两个正参数 $\bar t>1,\alpha>0$。基准取前述显式等时时程 $Z(p;1/\bar t)$，具有公共坐标历时 $\bar t L/c_{\rm light}$、一致的固有时长 $\sqrt{\bar t^2-1}L/c_{\rm light}+O(\epsilon^2)$。增加集中密度
$$
 w(u)=\alpha L\,m(u)/M,\qquad z=Z(p;1/\bar t)+w.
$$
则 $\int w\,du=\alpha L$，此后对 $z$ 的任一非负增加均保持角速度界 $c_{\rm light}M/(\alpha L)$。当 $p\ne1$ 时基准比率 $(A-B)/(p-1)$ 恒为 $1/\bar t$，在 $p=1$ 具有连续解释，这里 $A=\sqrt{z^2+p^2},B=\sqrt{z^2+1}$。增加 $w$ 使总坐标差量 $D=\int(A-B)du$ 一致改变 $O(\epsilon^3\log(1/\epsilon))$。因为在有界非负 $p$ 和参数邻域中 $Z$ 有正上下界，比率 $\rho=(p+1)/(A+B)$ 的变化至多为 $C\min(1,w)$。在末弧早期 $x\le\epsilon^2$，由前述边界导数估计 $\int|p-1|du=O(\epsilon^3)$。在 $x\ge\epsilon^2$，$|p-1|=O(\epsilon)$，且已证 $m$ 界给出此尾部 $\int w du=O(\epsilon^2\log(1/\epsilon))$。中段长度为 $O(\epsilon^3)$，初始零区间 $w=0$。

若 $D<0$ 在原零区间增加一个正振幅，若 $D>0$ 在后段 $x\ge\epsilon^{3/2}$ 且 $p>1$ 的子集增加，以修正 $D$ 为零。如已证明，相应负或正 $p-1$ 质量为 $\epsilon^2$ 阶。在这些支撑上已有 $z$ 一致有正上下界，所以 $-\partial_z\rho$ 有正下界，振幅 $O(\sqrt\epsilon)$ 足以超过 $O(\epsilon^3\log(1/\epsilon))$ 的差量。由严格单调性，令差为零的唯一振幅随两参数连续，在差量为零处亦如此。新增积分为 $o(L)$。所有速度保持正亚光速。

对这些平衡时程，其归一化历时向量 $F_\epsilon=(c_{\rm light}T_3/L,c_{\rm light}S/L)$ 在参数邻域一致收敛至
$$
 F_0(\bar t,\alpha)=(\bar t+\alpha,\sqrt{\bar t^2-1}+\alpha).
$$
固有时由积分 $z$ 得到。对坐标时，增加 $w$ 造成 $\sqrt{z^2+1}$ 的增量与 $w$ 之差至多 $C\min(1,w)$，由 $m$ 的集中性积分为 $o(L)$，小平衡幅度亦仅贡献 $o(L)$。映射 $F_0$ 将 $(t-\alpha_*,\alpha_*)$ 映至 $(t,\sigma)$，且 $\bar t>1$ 时 Jacobian 非零所以局部可逆。为精确达到两历时，取以 $(t,\sigma)$ 为中心且 $F_0^{-1}$ 在其上定义的充分小闭圆盘。由一致收敛，连续映射
$$
 y\longmapsto (t,\sigma)+y-F_\epsilon(F_0^{-1}(y))
$$
在小尺度将圆盘映入自身。Brouwer 不动点定理给出恰好达到指定输出的参数对。缩小圆盘可使 $\alpha$ 任意接近 $\alpha_*$，而所构造观测已满足角速度界 $c_{\rm light}M/(\alpha L)$。这证明上界及尖锐内部权衡。

## 四次标量配准时钟差的实际素数高斯分辨 {#ou-induced-scalar-prime-gaussian}

`MODEL / ARGUED` 使用完整双侧素数幂测度 $\sigma_p=\sum_{n\ge2}\Lambda(n)n^{-1/2}(\delta_{\log n}+\delta_{-\log n})$，高斯 $g_v(t)=(2\pi v)^{-1/2}e^{-t^2/(2v)}$，以及 $P_v=\sigma_p*g_v$。带符号时钟律的关联均值为 $F_{\mu,v}(t)=\int P_v(t-s)d\mu(s)$。方差为 $v=h^2$，$h$ 是标准差。下文范数均限于固定紧中心区间或有限标量探针向量。

在内禀奇异分支采用精确标量角配准，三段法向角为 $a=\epsilon^2 A_*$、$b=\epsilon^3 B_*$、末段 $x=\lambda\epsilon$。令 $R(x)=-\log\cos x$ 并固定时钟增益 $\kappa>0$。配准事件的短时钟和剩余带符号时钟系数为
$$
 p=\kappa R(a),\quad q=\kappa[R(b)+R(x)],\quad d=\kappa(C_{\rm match}-C),\qquad S_3=Up+Vq,\quad S_2=Up+V(q+d).
$$
两路线采用相同联合符号律 $U,V\in\{\pm1\}$，先假设 $\mathbb EV=0$，与 $U$ 的相关性任意。由一致复位差轮廓有
$$
 p=P_0\epsilon^4+o(\epsilon^4),\quad q=Q_\lambda\epsilon^2+O(\epsilon^4),\quad d=D_\lambda\epsilon^4+o(\epsilon^4),
$$
其中 $P_0=\kappa A_0^2/2$、$Q_\lambda=\kappa\lambda^2/2$、$D_\lambda=2\kappa\delta_0\lambda^2(1-\lambda^2)$，$A_0^2\delta_0=B_0^2/4$。两路线的均值以 $\Delta_{v,t}=\mathbb E[P_v(t-S_2)-P_v(t-S_3)]$ 比较。

对任意固定有限正方差及中心面板，置 $b_j=P_{v_j}''(t_j)$。则在末段一致有
$$
 \Delta_j=\kappa^2\delta_0\lambda^4(1-\lambda^2)b_j\epsilon^6+o(\epsilon^6),\qquad \max_{\rm prefix}\|\Delta\|=\frac{4\kappa^2\delta_0}{27}\|b\|\epsilon^6+o(\epsilon^6).
$$
若 $b\ne0$，系数为正，领先最优前缀满足 $\lambda=\sqrt{2/3}$。证明中，完整素数幂级数的每个固定阶高斯导数在局部一致收敛，由 $\log n$ 多项式乘 $e^{-(\log n)^2/(2v)+O(\log n)}$ 作比较。依次对 $d$ 及 $S=Up+Vq$ 作 Taylor 展开得
$$
 \Delta=d(q+p\mathbb E[UV])P_v''(t)+O(|d|(p+q)^2+d^2).
$$
$p$ 项及余项为 $O(\epsilon^8)$，$qd$ 给出所示系数。中段贡献 $o(\epsilon^6)$，初始零区间可用精确复位配准。多项式 $\lambda^4(1-\lambda^2)$ 最大值为 $4/27$。一个固定非零曲率探针为 $t=0,v=1/4$，因为 $P_v''(0)=2\sum_n \Lambda(n)n^{-1/2}g_v(\log n)((\log n)^2-v)/v^2$ 的每个非零项均为正。对于两个候选均值各自每坐标独立半径 $e$ 的加性误差，当且仅当 $e\ge\|\Delta\|_\infty/2$ 时误差盒相交，中点达到首次相交。因此最佳前缀的尖锐半径为 $(2\kappa^2\delta_0/27)\|b\|_\infty\epsilon^6+o(\epsilon^6)$。若 $\mathbb EV\ne0$，一阶差为 $-\mathbb EV\,D_\lambda P_v'(t)\epsilon^4+o(\epsilon^4)$。保留 $V$ 标签亦可在一阶导数非零处给出四阶差。

### 峰值归一化四阶及原始二阶带宽 {#ou-induced-scalar-prime-gaussian-bands}

令 $L_2=\log2$、$w_2=\log2/\sqrt2$、$g=\log(3/2)$、$I=[L_2-g/4,L_2+g/4]$。峰值归一化比较定义 $N_h(t)=\sqrt{2\pi}h\Delta_{h^2,t}/w_2$。在此固定扫描上，对小 $h,\epsilon$，除 $+L_2$ 之外所有带符号素数幂原子均与相关移位中心保持正距离。对每个固定导数阶，其他原子的总归一化贡献由 $O(h^{-K}e^{-c/h^2})$ 控制，其中 $K,c>0$。将高斯指数对半分，一半给出正间隙因子，另一半由 $\Lambda(n)\le\log n$ 和 $\log n$ 中的高斯衰减一致可加。此涵盖完整真实素数幂尾部。

固定 $0<\lambda<1$ 与 $r>0$。若 $h=r\epsilon^4$，记固定联合权重 $w_{uv}=\Pr(U=u,V=v)$，则中心 $L_2+vq+hy$ 给出局部一致的极限
$$
 N_h(L_2+vq+hy)\longrightarrow H_v(y)=\sum_{u=\pm1}w_{uv}\left[e^{-(y-uP_0/r-vD_\lambda/r)^2/2}-e^{-(y-uP_0/r)^2/2}\right].
$$
由于 $q/h\to\infty$，两个 $V$ 簇分离。高斯尾给出 $\sup_{t\in I}|N_h(t)|\to\max(\|H_+\|_\infty,\|H_-\|_\infty)>0$。每个极限是质量 $1/2$ 的可积正高斯混合与其非零平移之差。若二者相等，则混合周期性与可积性矛盾。固定或收敛联合权重足以得到上述轮廓极限。若 $h/\epsilon^4\to\infty$ 且 $h$ 有上界，则由小 $h$ 的一阶导数界 $\|N_h\|_\infty\le C|d|/h$ 及其他固定宽度的紧域导数估计，归一化差在局部扫描及完整配准前缀上一致趋零。

更窄的归一化窗口也有一致下界。固定内部 $\lambda$，若 $h=o(\epsilon^4)$，则 $d/h\to\infty$、$q\gg p,d$。在正 $V$ 簇中若 $w_{++}\ge1/4$，在其平移后最右中心 $L_2+q+p+d$ 读数，原簇贡献可忽略。否则 $w_{-+}>1/4$，在原最左中心 $L_2+q-p$ 读数，平移簇贡献可忽略。另一符号簇和其余素数幂在这些中心消失。故即使无偏联合权重变化，归一化上确界也至少为 $1/4-o(1)$。由联合权重单纯形及 $h/\epsilon^4$ 在任意紧正区间的紧性，再结合极限混合的非周期性，可知任意固定 $R>0$、$h\le R\epsilon^4$ 的族具有正下界。由此得到标准差 $\epsilon^4$ 阶的尖锐归一化分辨阈值。

对原始绝对均值误差，转折标准差为 $\epsilon^2$ 阶。若 $h=r\epsilon^2$、$r>0$，固定内部 $\lambda$ 并置 $s=Q_\lambda/r$，在 $t=L_2+hy$ 的原始极限为
$$
 \Delta_{h^2,L_2+hy}\longrightarrow \frac{w_2}{\sqrt{2\pi}}\frac{D_\lambda}{r^2}J_s(y),\qquad J_s(y)=\tfrac12[(y-s)e^{-(y-s)^2/2}-(y+s)e^{-(y+s)^2/2}].
$$
因两个 $V$ 符号具有相等质量，归一化双峰均值对位移参数 $q/h$ 的导数为 $J_s$。$p/h,d/h$ 项趋零，以原始峰因子 $w_2/(\sqrt{2\pi}h)$ 乘此一阶变化即得极限。在 $y=0$ 为严格负值，模为 $w_2D_\lambda Q_\lambda e^{-Q_\lambda^2/(2r^2)}/(\sqrt{2\pi}r^3)$。高斯尾衰减给出 $I$ 上相应上确界极限。

若 $\epsilon^2=o(h)$ 且 $h\to0$，固定宽度中的相同 Taylor 消去适用于归一化素数峰及全部尾部。原始素数二高斯的领先二阶导数最大绝对值为中心处的 $w_2/(\sqrt{2\pi}h^3)$。包括零差端点在内的全部前缀上，缩放余项为一致 $o(\epsilon^6/h^3)$，其他素数幂仅贡献乘以时钟差的指数小导数因子。因此
$$
 \max_{\rm prefix}\sup_{t\in I}|\Delta_{h^2,t}|\sim\frac{w_2}{\sqrt{2\pi}}\frac{4\kappa^2\delta_0}{27}\frac{\epsilon^6}{h^3}.
$$
当 $h/\epsilon^2\to\infty$ 时趋零。反过来若 $\epsilon^4\ll h\ll\epsilon^2$，两个 $V$ 簇分离且 $p/h,d/h\to0$。在 $t=L_2+q+h$，由中值公式及远负簇可忽略的导数贡献，正簇的归一化差为 $(d/(2h))e^{-1/2}(1+o(1))$。所以原始响应渐近于 $w_2d/(2\sqrt{2\pi e}h^2)$，趋于无穷。若 $h=O(\epsilon^4)$，一致归一化下界也给出原始发散。这些是针对所约定完整高斯均值与各自精确误差定义的双候选分辨结论。在公共终端，带符号时钟系数对每个符号均相等，故所有带宽下的素数高斯均值全部相同。

### 原始零点记录一致噪声下的最优带宽

对完整带符号 RH Poisson 记录 $H(s)=\sum_\gamma m_\gamma e^{i\gamma s}/(\eta^2+\gamma^2)$，在正半轴使用显式公式 $(\eta^2-D^2)H=B-\sigma_+$，其中 $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$、$\sigma_+=\sum_{n\ge2}\Lambda(n)n^{-1/2}\delta_{\log n}$。在 $L=\log 2$ 周围固定光滑窗 $0\le\chi\le1$，在扫描区间的闭邻域等于一，并在时钟足够小时排除相邻移位素数原子。记 $w=\log 2/\sqrt2$、$g_h(v)=\phi(v/h)/h$、$\phi(v)=e^{-v^2/2}/\sqrt{2\pi}$。精确配准的两个时钟为 $S_3=Up+Vq$、$S_2=Up+V(q+d)$，符号 $U,V$ 的联合律任意但满足 $\mathbb EV=0$，且 $p,d=o(q)$，$q,d>0$ 趋于零。允许窗口上一致范数不超过 $\delta_H$ 的对抗性原始记录误差。

单次标量提取对两个假设使用同一背景 $B$：
$$
 Y_i(h,t)=\int\chi(s)g_h(t-s)B(s)\,ds
 -\langle(\eta^2-D^2)\mathbb EH(s-S_i),\chi(s)g_h(t-s)\rangle.
$$
其准确标量噪声增益为
$$
 n(h,t)=\int\left|\eta^2\chi(s)g_h(t-s)-D_s^2[\chi(s)g_h(t-s)]\right|\,ds.
$$
把误差与该核积分，得到整个区间 $[-\delta_H n,\delta_H n]$，核的符号取得端点。因此在有界带宽和扫描区间上对 $|Y_2-Y_3|/(2n)$ 取上确界，就是此类提取的尖锐可区分噪声半径。

当 $h\to0$ 时，在扫描区间一致有 $h^2 n=J(\eta h)+O(e^{-c/h^2})$，其中 $c>0$，
$$
 J(a)=\int|1+a^2-z^2|\phi(z)\,dz
 =a^2(4\Phi(\sqrt{1+a^2})-3)+4\sqrt{1+a^2}\,\phi(\sqrt{1+a^2}).
$$
在 $\pm\sqrt{1+a^2}$ 分割 Gaussian 积分并估计窗口导数的 Gaussian 尾项即得。特别是 $h^2n\to4\phi(1)$。带宽远离零时，增益连续且严格为正，因为非零紧支撑测试函数无法满足 $f''=\eta^2 f$。

两记录的差等于 $w\mathbb E[g_h(t-L-S_2)-g_h(t-L-S_3)]$ 加上 $O(d(p+q+d))$ 的光滑背景差。后一界来自对 $d$ 的 Taylor 展开以及 $\mathbb EV=0$ 的抵消。由 $\sup|\phi'|=\phi(1)$，素数对比的绝对值至多 $wdh^{-2}\phi(1)$。带宽远离零时，它为 $O(d(p+q+d))$。在 $h=q,t=L$，Taylor 展开得到对比 $-wdq^{-2}\phi(1)(1+o(1))$，故尖锐原始抗噪半径为
$$
 \delta_H^*=\frac{w}{8}d(1+o(1)).
$$
若 $h/q$ 有正的有限极限，记 $y=(t-L)/h$、$s=q/h$，则乘以 $h^2$ 并除以 $wd$ 的对比渐近为 $[(y-s)\phi(y-s)-(y+s)\phi(y+s)]/2$。其绝对最大值 $\phi(1)$ 要求两个导数项取得相反极值，即 $(y,s)=(0,1)$。若 $h/q\to0$，分离的两个符号簇各有质量 $1/2$，每个中心至少有一簇以 $h$ 为单位一致远离，半径的上极限至多 $wd/16$。若 $h/q\to\infty$，无偏抵消给出 $o(d)$ 半径。Gaussian 密度界 $|\mathbb Eg_h(t-L-S_2)-\mathbb Eg_h(t-L-S_3)|\le\phi(0)/h$ 还表明 $h=o(d)$ 时半径为 $o(d)$。所以每个渐近最优单次提取均有 $h/q\to1$、$(t-L)/h\to0$。

完整双侧素数 Gaussian 尾项为 $O(h^{-1}e^{-c'/h^2})$，两时钟的尾项对比为 $O(dh^{-3}e^{-c'/h^2})$。证明将 Gaussian 指数分为其他原子的固定间隙与可求和权重 $(1+\log n)^2 n^{-1/2}e^{-(\log n-O(1))^2/4}$。实际配准前缀有 $q\sim\kappa\lambda^2\epsilon^2/2$、$d\sim2\kappa\delta_0\lambda^2(1-\lambda^2)\epsilon^4$，故一致滞后界 $M\sim\kappa\delta_0\epsilon^4/2$ 给出最大原始抗噪半径 $w\kappa\delta_0\epsilon^4/16+o(\epsilon^4)$，在 $\lambda=1/\sqrt2$、$h\asymp\epsilon^2$ 取得。输出的峰值归一化同时按同一因子缩放噪声增益。归一化记录 $F_\eta=(\eta/Z)H$ 则使原始半径乘以 $\eta/Z$。

对保留原权重的有限高度目录，一致零点遗漏误差等于 $E_T=\sum_{|\gamma|>T}m_\gamma/(\eta^2+\gamma^2)$，时钟平均前在零处取等。使用经典零点计数估计进行 Stieltjes 积分得
$$
 E_T=\frac{\log(T/(2\pi))+1}{\pi T}+O_\eta(\log T/T^2).
$$
在最优带宽下严格充分条件为 $\delta_H+E_T<(w/8-o(1))d$，例如沿该分支留固定原始误差余量时 $T\epsilon^4/\log T\to\infty$。此尾项代价使用一致误差界，确定性有限目录可能具有更精细的抵消。冻结 RH 输入提供显式公式的实际实带符号零点解释。极小极大结论的域是对抗性一致原始误差下的单次标量 Gaussian 提取，联合扫描等其他估计器需要各自的噪声分析。

### 素数尖点的尖锐原始记录判别

在排除其他所有素数幂原子的 $L=\log2$ 固定正邻域，同一显式公式给出
$$
 H(s)=\tfrac w2|s-L|+R(s),\qquad R''(s)=\eta^2H(s)-B(s),\qquad w=\frac{\log2}{\sqrt2}.
$$
事实上，定义 $H$ 的带符号零点级数由经典零点计数一致收敛并连续，其分布二阶导数为 $\eta^2H-B+w\delta_L$。减去 $w|s-L|/2$ 抵消原子。具有给定连续二阶导数的分布与其二次原函数仅相差仿射函数，故余项有连续二阶导数。在更小的闭窗口及其所有足够小的平移上，$R'$ 均为 Lipschitz 函数。

仍取 $S_3=Up+Vq$、$S_2=Up+V(q+d)$，$\mathbb EV=0$、$q,d>0$、$p,d=o(q)$，记 $H_i(s)=\mathbb EH(s-S_i)$。光滑余项对比在窗口上一致为 $O(d(p+q+d))$。证明对从 $q$ 到 $q+d$ 的位移参数求导，减去为零的 $-\mathbb EV\,R'(s)$，再用 $R'$ 的 Lipschitz 界积分。尖点对比由反三角不等式知绝对值至多 $wd/2$。当 $p<q$，在 $s=L$ 每个符号对均满足 $|Up+V(q+d)|-|Up+Vq|=d$。实际上整个 $|s-L|\le q-p$ 区域都取得同样差值。因此
$$
 \|H_2-H_3\|_{L^\infty(\text{窗口})}
   =\tfrac w2 d+O(d(p+q+d)).
$$
两个完整记录的一致误差球（半径 $\delta_H$）相交当且仅当 $2\delta_H\ge\|H_2-H_3\|_\infty$。必要性由三角不等式给出，充分性取两者逐点中值。故尖锐原始记录可区分半径为
$$
 \delta_{H,\mathrm{raw}}^*=\tfrac w4 d(1+o(1)).
$$
在 $L$ 作一次原始取值即可渐近达到该半径，对联合符号律一致成立。它是显式公式微分信号单次 Gaussian 提取最优值 $wd/8$ 的两倍。微分提取的导数噪声增益造成此常数差异，而原始零点记录直接保留了尖点。

使用实际配准前缀的一致滞后 $M\sim\kappa\delta_0\epsilon^4/2$ 以及所有前缀相同的无偏平移余项估计，对前缀优化的尖锐窗口原始记录抗噪半径为 $w\kappa\delta_0\epsilon^4/8+o(\epsilon^4)$，在 $\lambda=1/\sqrt2$ 渐近取得。这里假设共同绝对谱坐标 $L$ 已标定。原权重有限目录与测量误差在此中心给出充分条件 $\delta_H+E_T<(w/4-o(1))d$，其中 $E_T$ 是前述零点遗漏界。该原始判别可直接在中心取值，无需显式公式微分和 Gaussian 带宽选择。冻结 RH 输入仍提供指定的实际实带符号零点解释。乘以 $\eta/Z$ 归一化时半径也乘以 $\eta/Z$。

## 有限高度四次相位分辨与补偿素数共振 {#ou-induced-scalar-prime-resonance}

`ARGUED` 设精确标量配准的完整带符号复位差绝对值域为 $[0,M]$，其中 $M=(\kappa\delta_0/2)\epsilon^4+o(\epsilon^4)$。对非空有限高度截止，按重数计数正零点高度，定义 $K_T(u)=N(T)^{-1}\sum_{0<\gamma\le T}\cos(\gamma u)$、$\mu_j=N(T)^{-1}\sum\gamma^j$、$D_T(M)=\max_{0\le u\le M}(1-K_T(u))$ 及 $Z=TM$。当 $Z\le\pi$ 时最大值在 $u=M$，因为每一余弦项在该区间递减。精确有限高度界为
$$
 \frac{\mu_2M^2}{2}-\frac{\mu_4M^4}{24}\le D_T(M)\le\frac{\mu_2M^2}{2},\qquad
 \left|D_T(M)-\frac{\mu_2M^2}{2}+\frac{\mu_4M^4}{24}\right|\le\frac{\mu_6M^6}{720}.
$$
由精确余弦半角恒等式，当 $Z\le\pi$ 还有 $D_T(M)\ge(\mu_2M^2/2)\operatorname{sinc}^2(Z/2)$。对任意 $M$，令 $b_T=\sup_{0\le x\le1}|N(Tx)/N(T)-x|$ 与 $H(Z)=1-\min_{0\le z\le Z}\operatorname{sinc}z$。Stieltjes 分部积分给出
$$
 K_T(z/T)-\operatorname{sinc}z=z\int_0^1\sin(zx)[N(Tx)/N(T)-x]dx.
$$
因此 $|D_T(M)-H(Z)|\le b_T\int_0^Z|\sin z|dz\le b_T\min(Z^2/2,Z)$。特别是 $Z\le\pi$ 时，$|D_T(M)-Z^2/6|\le b_T Z^2/2+Z^4/120$。更精确地，由 Riemann–von Mangoldt 估计，在 $[0,1]$ 上一致有 $N(Tx)/N(T)-x=(T/(2\pi N(T)))x\log x+O(T^{-1})$，故 $b_T=T/(2\pi eN(T))+O(T^{-1})$。代入 Stieltjes 积分给出小 $Z$ 的第一相对计数修正 $D_T(M)=(1-\operatorname{sinc}Z)+(T/(2\pi N(T)))Z^2/9+O(Z^4/\log T+Z^2/T)$，系数由 $\int_0^1x^2\log x\,dx=-1/9$ 得到。固定高度的领先系数 $\mu_2/2$ 精确。一经认证的有限 $M$ 范围可直接代入这些不等式。分支渐近确定相应四次尺度。

### 素数二载波与有限算术比较 {#ou-induced-scalar-prime-carrier}

记 $\ell=\log2$、$u_0=\log(9/8)$、$j(z)=\int_0^1e^{izt}dt$，并对 $|u|\le u_0$、$T\ge2$ 置 $x=2e^u$。最接近 $x$ 的素数幂唯一为二。使用冻结临界线定理 [@thm-ou-ch03-imported-rh] 及 [附录 C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) 的一致移动底数 Landau 不等式。定义补偿零点载波
$$
 R_T(u)=-\frac{2\pi\sqrt{x}}{\ell T}\sum_{0<\gamma\le T}e^{i\gamma\log x}.
$$
将所述 Landau 不等式乘以 $-2\pi/(\ell T)$，在该区间一致得到
$$
 |R_T(u)-j(Tu)|\le E_T,\qquad E_T=\frac{2\pi10^6}{\ell T}\left[\frac94\log^2(27T/4)+2\log(2T)\right].
$$
这里 $16/9\le x\le9/4$ 且 $1/\log x<2$。带符号的增益不可缺少。对任一固定符号 $V$，当 $M\le u_0$，实载波亏损 $\Re R_T(0)-\min_{0\le s\le M}\Re R_T(Vs)$ 与 $H(TM)$ 的差至多为 $2E_T$。因此它在同一 $T\epsilon^4$ 极限尺度分辨四次时钟差。

算术素数侧读数使用绝对收敛的 Dirichlet 级数
$$
 P_T(u)=\frac4\ell\sum_{n\ge2}\frac{\Lambda(n)}{n^2}j(T\log(x/n))
 =\frac4{\ell T}\int_0^T e^{it\log x}\left[-\frac{\zeta'}{\zeta}(2+it)\right]dt.
$$
等式来自绝对收敛。$n=2$ 项即 $j(Tu)$，对 $n\ge3$ 有 $|\log(x/n)|\ge\log(4/3)>1/4$。由 $|j(Tv)|\le2/(T|v|)$、$|\Re j(Tv)|\le1/(T|v|)$ 及 $\sum_{n\ge3}\Lambda(n)/n^2\le(\log2+1)/2$，得 $|P_T(u)-j(Tu)|<40/T$、$|\Re P_T(u)-\operatorname{sinc}(Tu)|<20/T$。对整数 $Y\ge3$，以 $\log t/t^2$ 积分可得 $Y$ 以上的复范数尾部至多为 $32(\log Y+1)/(\ell T Y)$。这些算术界无条件成立。前述临界线比较给出 $|R_T-P_T|\le E_T+40/T$。

对称实素数读数保持相对二次信号。对 $|z|\le T/8$ 置
$$
 L_P(z)=\Re P_T(0)-\tfrac12[\Re P_T(z/T)+\Re P_T(-z/T)].
$$
对 $n\ge3$、$|w|\le T/8$，$|T\log(2/n)+w|\ge T/8$。在 $\operatorname{sinc}''(s)=-\int_0^1t^2\cos(st)dt$ 中分部积分得 $|\operatorname{sinc}''(s)|\le2/|s|$。非共振权重之和小于五，所以对称二阶差给出 $|L_P(z)-(1-\operatorname{sinc}z)|<40z^2/T$。该差在 $Y$ 以上截断至多产生 $32z^2(\log Y+1)/(\ell TY)$ 的误差。奇虚部读数 $I_P(z)=[\Im P_T(z/T)-\Im P_T(-z/T)]/2$ 有类似线性误差界 $|I_P(z)-(1-\cos z)/z|<80|z|/T$，尾部界为 $64|z|(\log Y+1)/(\ell TY)$，因为 $|(\Im j)'(s)|=|\int_0^1t\cos(st)dt|\le2/|s|$。两极限函数均连续延拓至零，奇函数保留带符号时钟差。

### 实际零点载波的相对小信号界 {#ou-induced-scalar-prime-carrier-relative}

仅利用所述一致 Landau 估计及有限频率支撑，也能得到零点侧的相对界。固定正 $Z_0$ 并令 $F(z)=R_T(z/T)-j(z)$。当 $|z|\le Z_0+1$ 时直接微分得
$$
 |F^{(k)}(z)|\le C_{k,T}=\frac{2\pi\sqrt2N(T)}{\ell T}e^{(Z_0+1)/(2T)}(1+1/(2T))^k+\frac1{k+1},
$$
其中使用 $R_T(z/T)=-(2\pi\sqrt2/(\ell T))e^{z/(2T)}\sum e^{i\gamma\ell}e^{i\gamma z/T}$ 及 $j$ 的积分式。因此固定阶 $C_{k,T}=O(\log T)$。充分大 $T$ 时 $Z_0+1\le T u_0$，在此区间 $|F|\le E_T$。采用 $0<h\le1$ 的中心差分及 Taylor 积分余项，得在 $|z|\le Z_0$
$$
 |F''(z)|\le4E_T/h^2+C_{4,T}h^2/12,
 \qquad |F'(z)|\le E_T/h+C_{3,T}h^2/6.
$$
分别取 $h=(48E_T/C_{4,T})^{1/4}$、$h=(3E_T/C_{3,T})^{1/3}$，充分大 $T$ 时均不超过一。对对称实部及反对称虚部补偿零点读数
$$
 L_R(z)=\Re R_T(0)-\tfrac12[\Re R_T(z/T)+\Re R_T(-z/T)],\qquad
 I_R(z)=\tfrac12[\Im R_T(z/T)-\Im R_T(-z/T)],
$$
得到相对误差界
$$
 \left|L_R(z)-(1-\operatorname{sinc}z)\right|\le z^2\sqrt{E_TC_{4,T}/3},\qquad
 \left|I_R(z)-\frac{1-\cos z}{z}\right|\le\frac{3^{2/3}}2|z|E_T^{2/3}C_{3,T}^{1/3}.
$$
右侧 $z^2$ 及 $|z|$ 的系数分别以 $O(T^{-1/2}\log^{3/2}T)$ 和 $O(T^{-2/3}\log^{5/3}T)$ 趋零。故即使 $TM\to0$，偶载波亏损也有尖锐相对律 $L_R(TM)\sim (TM)^2/6$，且奇载波 $I_R(\pm TM)\sim\pm TM/2$。符号信息由相干虚部正交分量提供。

对操作误差，未放大的零点载波 $m_T(u)=N(T)^{-1}\sum e^{i\gamma\log x}$ 满足 $R_T(u)=-m_T(u)/G_T(u)$，其中 $G_T(u)=\ell T/(2\pi\sqrt{x}N(T))\sim\ell/(\sqrt2\log T)$ 当 $u\to0$。原始复读数误差 $\eta$ 对补偿值的贡献至多为 $\eta/G_T(u)$。当 $TM$ 趋零，对称实部相对信号需要原始精度 $o((TM)^2/\log T)$，奇信号需要 $o(TM/\log T)$。固定正 $TM$ 时，其原始精度尺度为 $1/\log T$。这些模型使用从带符号复位至载波位移的校准映射，奇读数还使用相位敏感接收器。全零点表按重数计数，移动底数估计明确使用冻结 RH 输入。
