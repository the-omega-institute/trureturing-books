# 霍普夫纤维的光学回返

读出的相位取决于水平回返与所选绕数。

**沿霍普夫底球面绕一圈回到起点后，旋子也回到了初态吗？** §38.18 把旋子投到球面方向。这次把上例的三角形画在霍普夫底球面。写 $z=(z_1,z_2)\in S^3\subset\mathbb C^2$，取投影 $\pi(z)=(2\Re(\bar z_1z_2),2\Im(\bar z_1z_2),|z_1|^2-|z_2|^2)$，纤维作用为 $z\mapsto e^{i\chi}z$。定义一形式 $\eta=\Im(\bar z_1dz_1+\bar z_2dz_2)$。在北极邻域写 $z=e^{i\chi}(\cos(\theta/2),e^{i\varphi}\sin(\theta/2))$，便有

$$
\eta=d\chi+\tfrac12(1-\cos\theta)d\varphi,\qquad
d\eta=\tfrac12\pi^*\omega ,
$$

其中 $\omega$ 是单位球面上向外定向的面积形式。球面总面积为 $4\pi$。若 $\xi\ne0$，全局光滑的一形式 $\beta$ 无法在整个底球面满足 $d\beta=\xi R^2\omega$，因为闭曲面上恰当二形式的积分为零。旋子三球面上则有全局光滑的 $2\xi R^2\eta$。

`MODEL` 在旋子空间为导引光另选空间度量 $h=R^2\pi^*g_{S^2}+L^2\eta^2$ 和偏移形式 $\beta=2\xi R^2\eta$，其中 $g_{S^2}$ 为单位底球度量，$L>2c|\xi|R^2$。探针的时空度量为 $-c^2(dt-\beta)^2+h$。沿正向三角圈 $B,A,C,B$ 作水平提升，即要求 $\eta=0$。由上式积分及斯托克斯公式，终态比初态多一个相位 $-E/2$（模 $2\pi$），其中 $E$ 为上例的球面角超。补一段沿纤维单调走过 $\Phi_m=E/2+2\pi m$ 的路线，就回到同一个带符号旋子，$m\in\mathbb Z$。在同一起点同时发出两束光，沿这条完整导路相向传播。出发钟只登记两束光分别完成指定路线后的到达时刻，包括预定的全部纤维圈数。即使光束提前经过接收器，也让它继续走完。所测正向减反向的时差及两者平均时长为

$$
\Delta\tau_m=4\xi R^2\Phi_m,\qquad
\bar T_m=\frac{R(2a+d)+L|\Phi_m|}{c}.
$$

纤维绕数 $m$ 每增加一，投影导路相同，正向减反向的完成时差变化量为 $8\pi\xi R^2$。平均时长公式采用了指定的水平段和纤维段。

`ARGUED` 用书中经典 RH 输入的一对零点纵坐标 $\pm\gamma$（$\gamma>0$）标记同一时差。设增益 $g$ 把时差换算为谱变量。正高度的复相位 $e^{ig\gamma\Delta\tau_m}$ 对所有绕数相同，当且仅当 $4g\gamma\xi R^2\in\mathbb Z$。例如 $\xi\ne0$ 时取 $g=(4\gamma|\xi|R^2)^{-1}$，相位为 $e^{i\,\operatorname{sgn}(\xi)E/2}$。对正、负纵坐标对应的复相位取等权平均，得到 $\cos(E/2)$。取 $\tan(a/2)=1/2$，同一仪表对每个 $m$ 都读到 $4/\sqrt{17}$，而出发钟仍能分辨绕数。这个数值依赖探针的耦合和增益标定。

返回[实验设置](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-hopf-optical-fiber-return)。
