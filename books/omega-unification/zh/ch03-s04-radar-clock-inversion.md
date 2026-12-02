# 从雷达时间与往返固有时恢复静止钟速

这里的观测量是一只钟沿导路往返记录的固有时。

**在光路上添一只可带回来的钟，能恢复沿途的钟速吗？** `MODEL` 从 $p$ 沿一条固定的无自交导路布置一族可即时反光的终点。每次比较同一条路线从 $p$ 到 $q$ 的一段。一次反光事件的去程发射和回程接收都由起点钟记时，读数为 $\tau_e,\tau_r$。定义雷达距离 $r=c(\tau_r-\tau_e)/2$ 和雷达时间 $s=(\tau_r+\tau_e)/2$。沿路积分未来光段公式，并统一起点钟的零时刻，得到
$$
r=N(p)\int_p^q\frac{ds_h}{N},\qquad
s=N(p)\left(t-\int_p^q\beta\right).
$$
反向时 $\beta$ 变号，因此在这条导路张成的二维时空上，度量化为 $f(r)^2(-c^2ds^2+dr^2)$，其中 $f(r)=N(q)/N(p)$。

`ARGUED` 把一只理想随行钟以固定雷达速度 $|dr/ds|=v$ 送到距离 $r$ 后原路送回，$0<v<c$。假定转向所用的时间可忽略。设它从出发到返回的读数增量为 $C(r)$。由固有时沿世界线积分，
$$
C(r)=A\int_0^r f(x)\,dx,\qquad A=\frac{2}{v}\sqrt{1-v^2/c^2},\qquad f(r)=C'(r)/A .
$$
例如 $v=3c/5$ 且 $f(r)=1+kr>0$ 时，$C(r)=8(r+kr^2/2)/(3c)$。各趟雷达回波都给出相同的往返光时 $2r/c$，随行钟读数中的二次项则测出 $k$。

当每趟 $C$ 的绝对读数误差至多为 $\epsilon$，且 $f$ 对雷达距离的利普希茨常数至多为 $H$，在能取到 $r\pm h$ 的内点，用两趟读数作差可得
$$
\left|\frac{C_{\rm obs}(r+h)-C_{\rm obs}(r-h)}{2hA}-f(r)\right|
\le \frac{\epsilon}{Ah}+\frac{Hh}{2}.
$$
后一项是区间内 $H|x-r|$ 的平均值。若 $H,\epsilon>0$ 且可达到所需间距，取 $h=\sqrt{2\epsilon/(AH)}$ 给出误差上界 $\sqrt{2\epsilon H/A}$。恢复的是这条导路上相对于起点钟的静止钟速。所需额外观测为随行钟在不同折返点的实际累计读数。

返回[实验设置](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-radar-moving-clock-inverse)。
