# D.5.17 时钟重逢与依赖路径的读数

## D.5.17.1 推力受限时固有时的锐界 {#reunion-bounded-thrust-time}

**若每次转弯都有推力上限，完成这次等钟重逢至少要多少固有时？** `MODEL` 在[有限加速度重逢实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-smooth-reunion-velocity-triangle)中，两只钟须以相反次序依次访问 $U,V$，始末均静止。在 $U,V$ 上规定的匀速固有时分别为 $3h/5,4h/5$，$h>0$。给定固有加速度上限 $A>0$，允许重逢事件的位置和实验室时刻随所选方案而定。此时两只钟共同读数的锐下界为

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

`ARGUED` 固有加速度的大小是四速度在单位未来双曲面上的运动速率。每段切换时长至少为两端双曲距离除以 $A$。对 $T,U,V,T$ 依次得到距离 $\operatorname{arcosh}(5/3),\operatorname{arcosh}(25/12),\operatorname{arcosh}(5/4)$；其和为上式中的对数。允许加速度分段连续时，在三条最短测地线上以恒定双曲速率 $A$ 行进，即可同时达到三个下界。给另一只钟取逆序的四速度历程，它就以同一固有时重逢并保留上述方向差。

若要求整个速度历程光滑，在每段正时长匀速运动的边界，加速度须连续降到零，故无法处处以 $A$ 完成最短切换。把恒定加速的首尾各换成越来越短的光滑过渡并保持速率不超过 $A$，再调整历时使积分恰好等于该段双曲距离，总历时就能任意逼近上式。因此同一个数对分段连续的加速度是最小值，对光滑历程是下确界。

返回[两条速度路线](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-reunion-steering-time-infimum)。
