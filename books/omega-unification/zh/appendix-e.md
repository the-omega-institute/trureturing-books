# 附录 E CKM 质量重线趋于正交时的过渡区

本专题承接[第八章](ch08-flavor-hierarchy-and-ckm.md)的夸克混合与 $C_3$ 三重轮换破缺分析（对应[附录 B.5](appendix-b-known-physics-atlas.md)第四条味物理支柱），刻画顶夸克与底夸克重质量本征线夹角趋近正交端点 $\pi/2$ 时的精确微扰过渡标度律。[第八章的实验与影片](ch08-flavor-hierarchy-and-ckm.md)展示质量标架如何旋转。

**正交端点的过渡区（手工推导）。** 当顶底夹角为 $\pi/2-\mu\varepsilon$（$\mu>0$）时，取端点重线 $e_0,e_1$ 和平面法线 $e_2$ 为正交单位基。下型质量基在重线平面内整体转向上型重线。除去次重谱的共同因子 $\varepsilon$，设两部门秩一轻块的非对角元为 $C,S$，上型的对角元为 $p,p_2$。令 $q=|C|^2$、$L=|(p-p_2)C|$、$k=(q-|S|^2-\mu^2)/\varepsilon^{2/3}$，并记 $x_+=\max(x,0)$。当两轻块耦合均趋于非零极限且上型对角元的极限不等时，对有界 $k$ 有一致渐近式

$$
\begin{aligned}
D_{\mathrm{plane}}-D_*&=\frac{\sqrt6\,\varepsilon^{7/3}}{2\sqrt q}
\left[\frac{(-k)_+^2}{4\mu^2}-m(k)\right]+O(\varepsilon^{8/3}),\\
m(k)&=\min_{s\ge0}\left\{\frac{(s^2-k)_+^2}{4\mu^2}-2Ls\right\}.
\end{aligned}
$$

这里 $D_{\mathrm{plane}}$ 是固定平面法线时的最小破缺，$D_*$ 允许任意复轮换基。法线偏转量在原基中为 $O(\varepsilon^{4/3})$，其上型线性收益与下型引起的四次代价相竞争。括号严格为正，极小点满足 $s>\sqrt{k_+}$ 和 $s(s^2-k)=2\mu^2L$。因此跨越首阶分角截断点时，平面的代价仍为 $7/3$ 阶，系数随偏移连续变化。[一致上下界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/2033#issuecomment-7239259812)
