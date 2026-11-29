# 原胞喉道的截面测量与贝里相位（续 2）

## 继承截面与闭合弧

<a id="mirror-arc-qomega-octarcon-native-return-group"></a>

**MODEL · 两次正交回到同一网点，切标架共有几种终态？** 采用[原生正交网点实验](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-native-mesh-orthogonal-return)的端点规则。每步用一个 §38.18 双侧门，将当前射线送到与它正交的八分球网点，允许一步跨越整条母胞边。从 $[i]$ 出发，基点只会经过 $[i],[j],[k]$。在 $[i]$ 重合时，统一取代表元 $i$，在环境射影三空间的切空间 $i^\perp=\operatorname{span}(1,j,k)$ 比较标架。任意长度的闭路在此恰有 **12 种切向作用**，全部在两步内出现。

具体地，把闭路的整体符号选成 $H(i)=i$。若 $H(q)=aq\bar b$，就有 $ai=ib$，从而对每个纯虚四元数 $v$ 有 $H(iv)=ibv\bar b$。右因子 $b$ 属于 $24$ 个 Hurwitz 单位，对径两个单位给出同一共轭旋转，故切向作用包含在正四面体的 $12$ 元旋转群内。精确枚举 $64^2$ 个两门词，得到 $128$ 个合法正交返回，其中四种切向作用各出现 $16$ 次，余下八种各出现 $8$ 次。给定带方向的切标记 $j+k$，终点能读出全部 $12$ 种。若只在纯虚球面的切平面 $\operatorname{span}(j,k)$ 内制备标记，允许在整个环境切空间中读取输出无向直线，则再多标记也至多辨认六种：原生返回 $\operatorname{diag}(1,1,-1,-1)$ 同时反转此平面的每个向量。单个 $[j+k]$ 就达到六种，输出为 $[j\pm k],[1\pm j],[1\pm k]$。若可在环境切空间中准备 $[1+j+2k]$，一条无向直线又能辨全 $12$ 种。此项计数比较双侧门的微分；弧上平行输运与经过时间各有自己的观测规则。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424257353)
