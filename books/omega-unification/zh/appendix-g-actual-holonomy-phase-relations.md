# 三圈联合律相同的等时圆弧体输运

在同一实际极小圆弧体上，取两种等时协议。任选四个圈位的真子集，所观测到的有序路线标签联合律都相同。一个经验证的窗口恰好含八个连续的黎曼 ζ 零点出现项，严格实现这一等式。两种协议的第四圈各向同性读数期望相差 $484/250563$，达到这两条闭路在上述边缘律约束下的最大差。若改为从增长的高度截断内均匀抽样，两者的低阶联合律具有相同极限，第四圈均值差趋于 $484/751689$。

## 两条等时闭路

沿用[已配准的法线三角形构造](https://github.com/the-omega-institute/trureturing-books/blob/5ce349b9e075690037ad824ba13e3bb2174f4b55/books/omega-unification/zh/appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)中的两条实际闭路。取消去共同根号因子的有理法线
$$
n_0=(1,7,0,0)/5,\quad n_1=(-1,7,0,0)/5,\quad
n_2=(1,0,7,0)/5,\quad n_3=(1,0,0,7)/5
$$
沿 $0\to1\to2\to0$ 和 $0\to1\to3\to0$ 取法线球面上的最短弧，再以逆高斯映射拉回实际边界。各弧都位于正则带内。交换最后两个环境坐标的等距变换固定基点并互换两条路径，因此对应弧段采用同一弧速曲线就有相同圈时。令 $T=(7,-1,0,0)/5$、$E=(0,0,1,0)$、$G=(0,0,0,1)$。标架 $(T,E,G)$ 两两正交，长度平方为 $(2,1,1)$。在此标架中，实际切向平行输运如下，矩阵各列为对应基向量的像。
$$
L=\frac1{51}\begin{pmatrix}49&10&0\\-20&49&0\\0&0&51\end{pmatrix},
\qquad
R=\frac1{51}\begin{pmatrix}49&0&10\\0&51&0\\-20&0&49\end{pmatrix}.
$$
两矩阵都对该标架的度量保正交。令 $M_+=L$、$M_-=R$。路线字 $s=(s_1,\ldots,s_m)$ 产生 $W_s=M_{s_m}\cdots M_{s_1}$。各向同性地抽取实际单位切向，在共同基点测量 $\langle V,W_sV\rangle$。给定 $s$ 时的条件期望为 $\operatorname{tr}(W_s)/3$，因为各向同性分布在标准正交标架下的二阶矩是单位矩阵的三分之一，且迹与标架选择无关。同一个初始切向连续经过所有闭路。闭路矩阵由已配准法线弧的精确[双侧边因子](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)依次相乘得到。

[固定门字母表的分母障碍](appendix-a-arc-body-transport.md#ou-body-single-dense-bilateral-gate)给出了将这些精确输运编译成原有六十四个 Ω-FRACTRAN 门字的边界。

## 四阶分离 {#ou-actual-holonomy-fourth-order}

::: {.theorem #thm-ou-actual-holonomy-fourth-order title="等时圆弧体输运的四阶分离" status="written-proof" proof="pf-ou-actual-holonomy-fourth-order" repository="https://github.com/the-omega-institute/trureturing-books" source="The fourth-order arc-body separation theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4670"}
使用上面两条实际闭路 $L,R$。每一试次按解析重数抽取同一个 ζ 零点的正纵坐标。四个圈位都由余弦符号选路，正号选 $L$、负号选 $R$，底数依次为 $7,11,13,1001$。第二种协议翻转第四个符号。初始切向各向同性，并与零点纵坐标独立。两条路线的对应弧段采用相同弧速曲线。

1. 在 $(1571.8,1580.4]$ 内，八个零点出现项在第一协议中恰给出全部八个偶校验字，在第二协议中恰给出全部八个奇校验字。四个带标签圈位的每个真子集上，两者的联合律相同。第四圈内积期望之差为 $484/250563$，达到所有满足此边缘律等式的路线分布对的最大绝对差。
2. 在增长的高度 $H$ 以下按零点出现项均匀抽样，两种协议的各真边缘律都趋于均匀分布，第四圈均值差趋于 $484/751689$。
:::

::: {.proof #pf-ou-actual-holonomy-fourth-order}
### 从相同边缘律到有序输运

对定义在 $m$ 个符号上的任意两个律，假设每组真子集的联合分布相同，记 $C^\pm=\mathbb E_\pm\prod_j s_j$。展开字指标 $\prod_j(1+s_j t_j)/2$ 可见，在字 $t$ 上的概率差为 $2^{-m}(C^+-C^-)\prod_j t_j$。因此，期望切向输运的差和各向同性读数均值差依次为
$$
\frac{C^+-C^-}{2^m}(L-R)^m,\qquad
\frac{C^+-C^-}{3\cdot2^m}\operatorname{tr}\bigl((L-R)^m\bigr).
$$
先按算子次序展开，再取迹。边缘律只记录指定圈位的路线标签。某圈位的累计输运状态还包含此前的整段路线。

令 $D=51(L-R)$。直接相乘得 $\operatorname{tr}D=0$、$\operatorname{tr}D^2=-792$ 和 $D^3=-396D$，所以 $\operatorname{tr}D^4=2\cdot396^2$。这两条路线因此有非零的四阶迹系数。对任意奇数 $m$，奇阶迹系数为零，尽管 $L-R$ 的奇次幂矩阵非零。各向同性读头的选择决定这一差别。四位偶校验和奇校验两类的均匀律满足 $C^+-C^-=2$，对应的均值差为 $484/250563$。

### 由同一个实际零点给出的四圈相位律

从正零点出现项中均匀抽取 $0<\gamma\le H$，把 $x=(\gamma\log7,\gamma\log11,\gamma\log13)$ 按 $2\pi$ 取模，并令 $f(t)=\operatorname{sgn}\cos t$。两种确定性选路协议为
$$
s^\pm=(f(x_1),f(x_2),f(x_3),\ \pm f(x_1+x_2+x_3)).
$$
在零测边界上事先约定平局时的符号。下文的区间证书在整个有限窗口内给出严格符号裕量。

对非零整数向量 $k$，唯一分解给出 $\lambda=k\cdot(\log7,\log11,\log13)\ne0$。在 $e^{|\lambda|}>1$ 处应用[冻结的固定底数 Landau 极限](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86)，对负的 $\lambda$ 取共轭。相位和为 $O_k(H)$。[冻结的经典黎曼猜想](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18)为此极限提供临界线转换。由[黎曼–冯·曼戈尔特计数公式](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L43)，按解析重数计数得 $N(H)\sim H\log H/(2\pi)$，故归一化的每个非平凡特征都趋于零。Weyl 判据给出三维环面上的 Haar 概率律。$x_1,x_2,x_3,x_1+x_2+x_3$ 中任取三个也都有 Haar 律，因相应坐标变换的行列式绝对值为一，缺少的原坐标可用减法恢复。符号测试黎曼可积，边界为零测集。由此，两种协议中的任意三个圈位都趋于三个独立的公平符号。

还需算出四个符号的乘积期望。函数 $f$ 在非零整数 $k$ 处的傅里叶系数为
$$
\widehat f(k)=\frac{2\sin(k\pi/2)}{\pi k},\qquad \widehat f(0)=0.
$$
最后一个相位偏移 $\phi$ 时，四符号的 Haar 矩为
$$
C(\phi)=\sum_{k\in\mathbb Z}\widehat f(k)^4 e^{ik\phi}
       =\frac{32}{\pi^4}\sum_{\substack{k\ge1\\ k\text{ odd}}}\frac{\cos(k\phi)}{k^4}.
$$
对四个符号函数先取有界 Fejér 近似，再逐项积分。在零测边界外逐点收敛，且所得级数绝对收敛，故可通过极限。由 $\sum_{k\ {\rm odd}>0}k^{-4}=\pi^4/96$ 及 $\cos(k\pi)=-1$ 得 $C(0)=1/3$ 和 $C(\pi)=-1/3$。两种确定性协议的极限真边缘律均匀，四符号矩分别为 $+1/3,-1/3$。所以第四圈读数差是纯奇偶校验律之差的三分之一，即 $484/751689$。

### 八个连续零点达到最大间隔

在固定区间 $(1571.8,1580.4]$ 内按出现项均匀抽取。按底数 $7,11,13,1001$ 排列符号，并把第 $j+1$ 个位置的负号记作位 $2^j$，其中 $0\le j\le3$。区间计算得到

| 出现项编号 | 1133 | 1134 | 1135 | 1136 | 1137 | 1138 | 1139 | 1140 |
| ---------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 字编码     | 12   | 15   | 5    | 10   | 6    | 3    | 0    | 9    |

在 FLINT 3.6.0 中以 112 位精度把八个 Hardy-$Z$ 根分别隔离在窗口内互不相交的实区间中，并独立计数得到 $N(1571.8)=1132$、$N(1580.4)=1140$。因此，八个隔离区间按解析重数覆盖全部出现项。球区间验证每个余弦的绝对值大于 $10^{-3}$。余弦函数的 Lipschitz 常数为一，故每个判别相位的加性校准误差大小至多为 $10^{-3}$ 时，所有符号保持。

八个编码恰好对应全部偶校验字。翻转最后一位即得到全部奇校验字，两种协议抽取的是同一组零点，且采用同一采样分布。去掉任意一位，都把相应的奇偶校验类双射到八个三符号字。仅均匀抽取这八个零点，就精确匹配全部真边缘律。四符号矩分别为 $+1,-1$，得精确间隔 $484/250563$。每个四符号矩均在 $[-1,1]$ 内，因此上面的有序乘积恒等式也给出固定闭路在相同真边缘律约束下的最大绝对间隔。对三圈位均匀的有限实验，至少要八个等权输入，因为每个三位边缘律有八个正质量格点。这个有限结论针对指定窗口。增长高度下的四符号矩极限为 $1/3$。

:::

## 哪一种单整数相位关系可被观测？

更一般地，用三个独立 Haar 角的四个整数线性形式定义相位，要求秩为三，本原整数关系为 $a\ne0$。假设四个分量都满足 $a_j\ne0$。任意三位投影均为 Haar 律，因为投影特征拉回后对应至少有一个零系数的关系，只有平凡特征可能如此。在固定相位偏移 $\phi=(\phi_1,\ldots,\phi_4)$ 下，积分仅保留模 $ka$，其中 $k\in\mathbb Z$。

若某个 $a_j$ 为偶数，每个 $k$ 的四个符号系数乘积都为零。所有非空真子集的矩和完整矩都为零，因此符号字严格均匀。若所有 $a_j$ 为奇数，令 $c_j=|a_j|$ 和 $u=a\cdot\phi$。偶数 $k$ 项为零。对奇数 $k$，有 $\sin(kc_j\pi/2)=(-1)^{(c_j-1)/2}\sin(k\pi/2)$。傅里叶系数在取反下对称，所以完整矩为
$$
\frac{(-1)^{\sum_j(c_j-1)/2}}{\prod_j c_j}\,C(u).
$$
由傅里叶系数的正权重得 $|C(u)|\le1/3$。等号恰在 $u=0,\pi$（模 $2\pi$）成立，因为 $k=1$ 项也须取等。故绝对矩最大为 $1/(3\prod_j c_j)$。在所有满支撑本原关系中，四个绝对值全为一时达到最大值。上述协议使用 $a=(1,1,1,-1)$。这一判据针对指定的秩三相位、余弦符号读出与精确边缘律条件。

## 定向读头在第三圈已能区分

互换两条路线的等距变换给出各向同性读头的选择规则。若 $J$ 交换最后两根轴，则 $J(L-R)J^{-1}=-(L-R)$，故 $\operatorname{tr}((L-R)^m)=0$ 对每个奇数 $m$ 都成立。该结论适用于任何真边缘律相同的路线分布。固定方向的读头可以看见奇阶差异。

例如只用两个素数相位 $x_1,x_2$，比较 $(f(x_1),f(x_2),\pm f(x_1+x_2))$。同一 Landau 极限给出 Haar 角，任意两位独立且公平。完整矩为 $\pm1/2$。当 $-\pi\le t\le\pi$，积分 $f(y)f(t+y)$ 的结果是 $1-2|t|/\pi$，其符号为 $f(t)$。乘上 $f(t)$ 后积分得到绝对值三角轮廓的均值 $1/2$。于是三圈期望输运差为 $(L-R)^3/8$。各向同性的迹差为零。沿固定单位切向 $E$ 的标量读数差为 $11/14739$，因为 $D_{EE}=-2$ 且 $D^3=-396D$。

## 在任意有限高度保持低阶匹配

抽取三个独立的公平符号 $\eta_1,\eta_2,\eta_3$，与 $\gamma$ 及切向独立。将四个确定性选择的符号逐位乘以 $(\eta_1,\eta_2,\eta_3,\eta_1\eta_2\eta_3)$，两协议使用同一掩码分布。该分布在乘积为 $+1$ 的八个符号字上均匀，所以其每个真边缘律都均匀。掩码符号乘积为 $+1$。给定每个零点，全部真边缘律因而严格均匀，两协议的完整矩分别为 $\pm \kappa_H$，其中
$$
\kappa_H=\frac1{N(H)}\sum_{0<\gamma\le H}
 f(\gamma\log 7) f(\gamma\log 11) f(\gamma\log 13) f(\gamma\log 1001).
$$
因此有限高度的均值差为 $484\,\kappa_H/250563$，适用条件为 $N(H)>0$。掩码属于观测与制备协议，它保持每个零点的四符号乘积。

在 $H=170$ 时，同一区间计算把前 64 个正零点分别隔离在互不相交的区间内，并独立得到 $N(0)=0$ 与 $N(170)=64$。第一个隔离区间在零以上，最后一个隔离区间的上端点低于 170。对底数 $7,11,13,1001$ 计算的 256 个余弦的绝对值都大于 $10^{-3}$。乘积有 42 个正号和 22 个负号，给出 $\kappa_{170}=5/16$ 及精确读数差 $605/1002252$。由余弦的 Lipschitz 常数为一，若每个判别相位的加性校准误差大小至多为 $10^{-3}$，有限窗内的符号仍保持。解析等分布讨论固定频率下的增长高度。有限结论采用明确计数、隔离的窗口与指定的共同掩码。

<details><summary>两个有限谱窗的球区间计算</summary>

以下程序使用 FLINT 3.6.0 编译并链接 -lflint，检查两个窗口的端点计数、互不相交的零点区间、每个出现项的四个符号及奇偶计数。

```c
#include <flint/acb_dirichlet.h>
#include <flint/arb.h>
#include <flint/fmpz.h>
#include <stdio.h>
#include <stdlib.h>

static void require(int condition, const char *message)
{
    if (!condition) {
        fprintf(stderr, "%s\n", message);
        exit(EXIT_FAILURE);
    }
}

static void check_window(slong first, slong count, const char *from, const char *to,
                         const unsigned *expected_words, slong expected_positive)
{
    enum { precision = 112, phase_count = 4 };
    const ulong bases[phase_count] = {7, 11, 13, 1001};
    arb_ptr ordinates = _arb_vec_init(count);
    arb_t logs[phase_count], boundary, value, absolute, margin;
    fmpz_t first_index;
    fmpz_init_set_ui(first_index, (ulong)first);
    arb_init(boundary);
    arb_init(value);
    arb_init(absolute);
    arb_init(margin);
    require(arb_set_str(margin, "0.001", precision) == 0, "invalid margin");
    acb_dirichlet_hardy_z_zeros(ordinates, first_index, count, precision);

    require(arb_set_str(boundary, from, precision) == 0, "invalid lower endpoint");
    acb_dirichlet_zeta_nzeros(value, boundary, precision);
    require(arb_equal_si(value, first - 1), "wrong lower endpoint count");
    require(arb_lt(boundary, ordinates), "first isolate does not follow lower endpoint");

    require(arb_set_str(boundary, to, precision) == 0, "invalid upper endpoint");
    acb_dirichlet_zeta_nzeros(value, boundary, precision);
    require(arb_equal_si(value, first + count - 1), "wrong upper endpoint count");
    require(arb_lt(ordinates + count - 1, boundary), "last isolate exceeds upper endpoint");

    for (int j = 0; j < phase_count; ++j) {
        arb_init(logs[j]);
        arb_log_ui(logs[j], bases[j], precision);
    }
    slong positive = 0;
    unsigned three_bit_cells = 0;
    for (slong n = 0; n < count; ++n) {
        if (n > 0) {
            require(arb_lt(ordinates + n - 1, ordinates + n), "overlapping isolates");
        }
        int parity = 1;
        unsigned word = 0;
        for (int j = 0; j < phase_count; ++j) {
            arb_mul(value, ordinates + n, logs[j], precision);
            arb_cos(value, value, precision);
            arb_abs(absolute, value);
            require(arb_gt(absolute, margin), "uncertain cosine sign at selected margin");
            if (arb_is_negative(value)) {
                word |= 1u << j;
                parity = -parity;
            }
        }
        positive += parity == 1;
        three_bit_cells |= 1u << (word & 7u);
        if (expected_words != NULL) {
            require(word == expected_words[n], "unexpected certified word");
            printf("%ld:%u ", first + n, word);
        }
    }
    if (expected_words != NULL) {
        putchar('\n');
        require(three_bit_cells == 255, "missing proper-marginal cell");
    }
    require(positive == expected_positive, "unexpected parity count");
    printf("(%s,%s]: %ld zeros, %ld positive parity, %ld negative parity; min |cos| > 0.001\n",
           from, to, count, positive, count - positive);

    for (int j = 0; j < phase_count; ++j) {
        arb_clear(logs[j]);
    }
    fmpz_clear(first_index);
    arb_clear(boundary);
    arb_clear(value);
    arb_clear(absolute);
    arb_clear(margin);
    _arb_vec_clear(ordinates, count);
}

int main(void)
{
    const unsigned equal_weight_words[] = {12, 15, 5, 10, 6, 3, 0, 9};
    check_window(1133, 8, "1571.8", "1580.4", equal_weight_words, 8);
    check_window(1, 64, "0", "170", NULL, 42);
    return EXIT_SUCCESS;
}
```

</details>
