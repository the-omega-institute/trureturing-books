# 原胞喉道的截面测量与贝里相位（续 2）

## 继承截面与闭合弧

<a id="mirror-arc-qomega-native-mesh-orthogonal-return"></a>

从三个坐标轴出发，作三轮球面三角形四分。每条边的新顶点取两端本原向量之和并约去公因子，将所得正射影网点 $(x,y,z)$ 嵌作纯四元数射线 $[xi+yj+zk]$。两个条件同时成立时画一条有向边：端点垂直，且存在原生门 $q\mapsto u q\bar v$ 将起始射线送到目标射线。$u,v$ 独立取自八个 $(1\pm i\pm j\pm k)/2$。这可以与[有理半脉冲六边形](appendix-g-prototile-throat-readouts.md#mirror-arc-qomega-rational-octant-hexagon)的指定路径比较。[§39.11](https://github.com/the-omega-institute/trureturing-books/blob/2313e95b0b9f2d624b55fc82c8d84cb0d11d2248/books/quantum-geometry/zh/ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md?plain=1#L120-L127) · [§38.18](https://github.com/the-omega-institute/trureturing-books/blob/2313e95b0b9f2d624b55fc82c8d84cb0d11d2248/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L245-L258)`ARGUED` 两个非负三元组垂直时支撑不交，故至少一个在坐标轴上。原生门及其逆都置换 $24$ 个 Hurwitz 单位，其中纯虚单位只有 $\pm i,\pm j,\pm k$。因此即使允许任意长的原生门字，正交端点也只能是两个母轴。单门已能实现三个母轴之间的全部六个有向连接，其余 $42$ 个顶点均孤立。若每次还须沿第三级的一条网格边移动，全部 $108$ 条边的两端内积严格为正，原生正交步数为零。

取 $A,B$ 分别为 $(1-i-j-k)/2$、$(1-i+j-k)/2$ 的共轭作用，两者都是左右卦相同的原生门。两种次序给出 $i\to k\to i$ 与 $i\to-j\to-i$，各两步正交，末态是同一射影点 $[i]$。在 $i$ 点取切向量 $V=j+k$，其方向也是网格已有的边中点。按门的微分推动，第一种次序在 $i$ 得 $-j-k$，第二种在 $-i$ 得 $-j+k$。对径投影 $\pi$ 满足 $d\pi_{-i}(v)=d\pi_i(-v)$。统一在 $i$ 代表元比较，两个切向量为 $-j-k$ 和 $j-k$，恰好正交。

另一种终点读法可预先制备独立的探针态 $[j+k]$，对它执行同一门字。固定有向坐标轴，测 $h_j(u)=uju^{-1}$，两个探针输出分别为 $+k,-k$。若仪器只记无向轴，这两个 Hopf 输出重合。只测基本态的 $h_j(\pm i)$，两路均得 $-j$。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7424182730)
