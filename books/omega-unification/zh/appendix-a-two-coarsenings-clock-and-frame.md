# 两种单直角粗化与标架输运

`MODEL / ARGUED / CERT` 令四个带符号单位 spinor 航点 $P_0,P_1,P_2,P_3$ 给出三条正锐角圆弧 $a,b,c$，且在 $P_1,P_2$ 两处为直角。把路线粗化为过 $P_1$ 或过 $P_2$ 的两段路。两个合并腿的余弦分别为 $\cos b\cos c$ 与 $\cos a\cos b$，故两条粗路的加法对数钟均等于三腿路线。其保留转角在 $E=P_0\cdot P_3-\cos a\cos b\cos c$ 为零时是直角。若 $a=c$，两条粗路的有序腿长互为反序。在静态乘积时钟模型中，可把沿弧长的速率表及航点静止时长反序赋给另一条粗路，两路到达和固有时就相同。等长匀速情形采用 S 弧比较的物理时钟校准。 [§38.18.2](https://github.com/the-omega-institute/trureturing-books/blob/50d9f2f10e6a1effe67cbeadb4eefbd73886e818/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L75) · [静态乘积时钟模型](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)

在公共端点比较圆球 Levi-Civita 输运。令 $h_1=\tan(a/2)\tan(b/2)$、$h_2=\tan(b/2)\tan(c/2)$。从各粗路标架到细路标架的相对旋转，是相应两个被替换直角三角形的回转，射影 spinor 角为 $\arctan h_1,\arctan h_2$。事实上，两条垂直测地增量的半角正切为 $x,y$ 时，乘起单位四元数平方根，得到分腿与直达短提升的重叠 $1/\sqrt{1+x^2y^2}$。

取定向正交基，使 $P_0=e_0$、$P_1=\cos a\,P_0+\sin a\,e_1$、$P_2=\cos b\,P_1+\sin b\,e_2$。由第二个直角，末腿在 $P_2$ 的出射切向位于 $n=-\sin a\,e_0+\cos a\,e_1$ 和 $e_3$ 所张平面。写为 $f=\sin\vartheta\,n+\cos\vartheta\,e_3$。后段法向是 $\cos\vartheta\,n-\sin\vartheta\,e_3$。前段法向 $e_3$ 沿末腿输运后，在后段法向上的分量为 $-\sin\vartheta$。两个法向与各自循环定向三角形同向，且 $E=-\sin a\sin c\sin\vartheta$。故两旋转轴内积为 $\mu=E/(\sin a\sin c)$。用一个相对 spinor 的逆乘另一个，得到两粗路标架的射影角 $\beta$ 满足

$$
\cos\beta=\frac{1+\mu h_1h_2}{\sqrt{(1+h_1^2)(1+h_2^2)}}.
$$

$E=0$ 时，对所有正锐角 $a,b,c$ 两轴都正交。在 $b/a\to\sqrt2$ 的等外腿缩弧分支上，$\beta\sim a^2/2$。以冻结 RH 为输入，取实际临界线高度处的 $a=2\arctan(1/(2\gamma))$，则具备该长度比的同钟预备有 $\beta\sim1/(2\gamma^2)$。 [@thm-ou-ch03-imported-rh]

双侧旋子模型也允许两个固定外角 $a=c=\pi/3$。记 $t=\cos b$、$r=P_0\cdot P_3$。该域中 $E=r-t/4$、$\mu=4r/3-t/3$。两种粗化在反序速率表下具有相同的坐标到达和固有时。以回指与前行切向测量，保留转角的余弦为 $E/[\sin(\pi/3)\sqrt{1-t^2/4}]$，而 $\cos\beta=1-(1-\mu)(1-t)/(4+2t)$。在 $r=t/4+3/4$ 时，两粗路输运标架相同，而二者相对细路标架仍有旋转。 [§38.18.3–4](https://github.com/the-omega-institute/trureturing-books/blob/50d9f2f10e6a1effe67cbeadb4eefbd73886e818/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L211) · [280 位旋转复算](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/two-coarsenings-clock-and-frame.py)
