# 六次重逢读数的有限钟速分辨率

<a id="ou-c7-mirror-clock-einstein-hessian"></a>

**把两段正交弧的顺序对换，两份读数的和还能测出什么？** `MODEL` 考虑更广的定常时空 $g=\Omega(\mathbf x)^2\eta$，其中 $\eta$ 为闵可夫斯基度量，$\Omega>0$ 有三阶连续导数。保持同一套标记的光学直角坐标，在出发点 $p$ 用该点静止钟标定，令 $f(\mathbf x)=\Omega(\mathbf x)/\Omega(p)$。沿用[直角钟实验](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-einstein-right-turn-clock-slice)的时间表，$R$ 在固定光学坐标中计量。将各路固有时除以 $\Omega(p)T\sqrt{1-v^2/c^2}$，读数为沿路平均 $M=\int_0^1 f(\mathbf x(u))du$。这里 $u=t/T$。取正交单位向量 $e,j$，直达路为 $\mathbf x_D=p+Ru(e+j)$。两条折行路分别先走 $e$、先走 $j$。置 $w=e-j$ 和 $m(u)=\min(u,1-u)$，两路坐标便是 $\mathbf x_\pm=\mathbf x_D\pm R m(u)w$。

`ARGUED` 用三只相遇的钟构成半差 $O=(M_+-M_-)/2$ 和平均折行相对直行的差 $E=(M_++M_-)/2-M_D$。沿 $w$ 在直达路两侧作泰勒展开，$\int_0^1m\,du=1/4$，$\int_0^1m^2\,du=1/12$，故

$$
O=\tfrac R4\,df_p(w)+O(R^2),\qquad E=\tfrac{R^2}{24}\,\nabla^2 f_p(w,w)+O(R^3).
$$

在固定标架下 $\nabla^2$ 表示普通空间二阶导数。由于 $f(p)=1$，测量组合

$$
Q(w)=\lim_{R\to0}\frac{24}{R^2}\left(E-\tfrac43 O^2\right)
=-\nabla^2(1/f)_p(w,w)
$$

直接检验倒钟速的二阶变化。取 $w=e_i+e_j$ 与 $e_i-e_j$（$i<j$），正号通过反转第二条轴实现。六个 $Q$ 确定整个对称矩阵。两符号读数之差给出四倍的相应非对角元，半和给出两个对角元之和，三对这样的和确定三个对角元。

单点通过全部六项检验只确定该点的二阶导数。例如在原点附近取 $\Omega=1+\lambda x_1^3>0$，$\lambda\ne0$，六项在原点都为零。在连通开区域内逐点测量，因 $1/f=\Omega(p)/\Omega$，所有读数为零恰当且仅当 $1/\Omega$ 在固定坐标中为仿射函数。这就恢复了[定常共形真空族](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-optical-einstein-clock)的形式。若宇宙常数已预先指定，还须用一阶钟速读数核对仿射斜率的模。实际有限弧段只给出上述极限的近似。

<a id="ou-c7-mirror-clock-resolution"></a>

**有读数噪声时，怎样选极小弧，才能测到钟速的二阶变化？** 对[三路重逢实验](#ou-c7-mirror-clock-einstein-hessian)，再把两根导路的方向同时反转，得到同一起点两侧的六份归一化钟读数。沿原方向测得的半差、平均折行减直行之差记为 $O_R,E_R$，反转后记为 $O_{-R},E_{-R}$。取 $v=(O_R-O_{-R})/2$、$u=(E_R+E_{-R})/2$。在包含六条路线的球内，设 $|\nabla f|\le G$，三阶、四阶导数的算子范数分别至多为 $D_3,D_4$。

`ARGUED` 将 $f(p+\mathbf x)$ 与 $f(p-\mathbf x)$ 取半差和半和。半差的一阶泰勒余项至多为 $D_3|\mathbf x|^3/6$，半和的二阶泰勒余项至多为 $D_4|\mathbf x|^4/24$。用 $|\mathbf x|\le\sqrt2 R$ 和 $w=e-j$ 得

$$
\left|v-\tfrac R4 df_p(w)\right|\le \tfrac{\sqrt2}{3}D_3R^3,\qquad
\left|u-\tfrac{R^2}{24}\nabla^2 f_p(w,w)\right|\le \tfrac13 D_4 R^4 .
$$

同时 $|v|$ 和 $|Rdf_p(w)/4|$ 都至多为 $\sqrt2 GR/4$。若每份归一化读数的绝对误差至多为 $\sigma$，则 $u,v$ 的误差至多分别为 $2\sigma,\sigma$。用实测值形成 $\widehat Q=24(u_{\rm obs}-4v_{\rm obs}^2/3)/R^2$。由平方差公式，对上文的 $Q(w)$ 有

$$
|\widehat Q-Q(w)|\le BR^2+\frac{48\sigma+32\sigma^2}{R^2}+
\frac{16\sqrt2 G\sigma}{R},\qquad B=8D_4+\tfrac{32}{3}G D_3 .
$$

若 $B>0$，可选 $R=((48\sigma+32\sigma^2)/B)^{1/4}$，前提是导路空间允许。在导数界固定时，所得误差为 $O(\sqrt\sigma)$。这里的 $\sigma$ 是每份时长经运动因子与时长标尺归一化后的误差。

这个误差阶有对应的不可分辨实验。取 $a=w/\sqrt2$，$D_4>0$、$0<\sigma<1$、$\ell=(\sigma/(2D_4))^{1/4}$，并令

$$
f_\pm(p+\mathbf x)=1\pm\tfrac{\sigma}{2}
\bigl(1-\cos(\mathbf x\cdot a/\ell)\bigr).
$$

两钟速为正，在 $p$ 处均等于一，一阶导数都为零。四阶导数范数至多为 $D_4$，对任意给定正界 $G,D_3$，只要 $\sigma$ 充分小也满足这两项界。任意导路上的归一化平均与一相差至多 $\sigma$，故整份常数观测记录与两模型都相容。它们的 $Q(w)$ 却分别为 $\pm\sqrt{2D_4\sigma}$。容许读数误差相关时，再增加同类路线也无法改善最坏误差的阶。

<a id="ou-c7-signed-zero-mirror-clock"></a>

**如果钟只保存黎曼零点相位，还能检验倒钟速的二阶变化吗？** 对[镜像直角的三份校正读数](#ou-c7-mirror-clock-einstein-hessian) $M_+,M_-,M_D$，由[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，$\zeta$ 的每个非平凡零点的实部都是 $1/2$。从零点谱取一对纵坐标 $\pm\gamma$，$\gamma>0$。先保留正高度的标记，设标定增益给出非零的 $\kappa=g\gamma$。三路保存 $U_j=\exp(i\phi+i\kappa M_j)$，同一趟实验的参考相位 $\phi$ 可以未知。取两个相位乘积的虚部

$$
o=\frac{\Im(U_+\bar U_-)}{2\kappa},\qquad
e=\frac{\Im(U_+U_-\bar U_D^{\,2})}{2\kappa}.
$$

`ARGUED` 共同参考相位逐项消去。令 $O=(M_+-M_-)/2$、$E=(M_++M_-)/2-M_D$。两份读数恰为 $\sin(2\kappa O)/(2\kappa)$ 和 $\sin(2\kappa E)/(2\kappa)$。在固定增益下 $O=O(R)$、$E=O(R^2)$，故由 $|\sin x-x|\le |x|^3/6$ 得 $o-O=O(R^3)$、$e-E=O(R^6)$。用 $24(e-4o^2/3)/R^2$ 取极限，即可恢复上文的 $Q(w)$，整个过程直接使用相位乘积。

若两种高度等权且其符号不保存在记录中，情况取决于仪器还保存什么。取 $f_1=(1+\mathbf b\cdot\mathbf x)^{-1}$、$f_2=2-f_1$，在使两者为正的小球内实验，以原点标定。每条校正路线都有 $M_j^{(2)}=2-M_j^{(1)}$。若每次共同抽取一个等权符号 $S=\pm1$，只读各路之间的相位 $e^{iS\kappa(M_j-M_l)}$，两模型给出完全相同的联合分布；对换 $S$ 就逐条配对这一趟的记录。重复实验时，若整组符号的分布在同时取反下保持不变，这个配对也适用于全套记录。例如每趟独立等概率抽取符号即满足条件。第一模型在原点有 $Q_1(w)=0$，第二个却给 $Q_2(w)=-4[df_1(w)]^2$。在 $\mathbf b\cdot w\ne0$ 的方向，这些观测无法辨别两种二阶钟律。

相位参考提供一个可实施的额外读数。对要比较的相位差 $\kappa d$，在正负高度配对之前加入同样随 $S$ 变号的已知偏置 $\pi/2$，配对读数为 $\cos(\kappa d+\pi/2)=-\sin(\kappa d)$。在上述反射例中，取 $d=M_+-M_-$，只要 $\mathbf b\cdot w\ne0$ 且 $R$ 充分小，这份正弦读数就非零，能分辨两模型。若只对已配对的读数乘以 $i$，所得是 $i\cos(\kappa d)$。这里用到了零点的有符号纵坐标、共同抽样规则和参考相位的施加位置。
