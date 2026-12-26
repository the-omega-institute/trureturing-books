# S.10 Complete Proof of the Minimum-Round Rule for Three Write-Only Foci {#sec-appendix-s-10}

The end of [§38.50.3](ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md#sec-ch38-50-3) states the complete rule for the least number of rounds when three distinct foci only write, with arbitrary numbers of writes on each unit: it is the largest of the write counts on the pinhole bits and all admissible numbers, rounded up. This page proves the rule by hand for all $1953$ relative positions. S.10.1 and S.10.2 set out the board, the units and the table of intersections; S.10.3 and S.10.4 give three general lemmas on rounds and the split lemma for two columns; S.10.5 proves the $21$ positions with three foci in one column; S.10.6 to S.10.9 prove the $1344$ positions with three distinct columns; S.10.10 to S.10.12 prove the $588$ positions with exactly two columns; S.10.13 collects the result and lists what still rests on `NUM` alone. The conventions for rounds, conflicts and foci (`MODEL`) are those of the main text. The proof uses neither the exhaustive check behind the mask formula $\max(A,\lceil B/2\rceil)$ of the main text nor the case-by-case check of vertices of the linear program.

## S.10.1 Board, Units and Rule {#sec-appendix-s-10-1}

**Rows and columns.** The row number is the number $0$ to $7$ formed by the high bits of the three base-4 digits of the bit index, the high bit of the first digit being the lowest; the column number is formed in the same way by the three values high XOR low. On row numbers $\oplus$ is bitwise XOR. The pinhole of focus $f$ is the cell in row $r_f$ and column $c_f$. Put

$$
\mathcal X=\{1,6,7\},\qquad \mathcal Y=\{2,5\},\qquad \mathcal Z=\{0,3,4\},
$$

which split $0$ to $7$ into three parts. Apart from the pinhole, the units of focus $f$ are:

- the arm $(f,r)$ ($0\le r\le 7$, the collar chair included): row $r$ without its cell in column $c_f$, $7$ cells;
- the centre chair $C_f$: column $c_f$ without the pinhole, $7$ cells;
- the mask $X_f$: the union of the three arms of $f$ in the rows $r_f\oplus\mathcal X$;
- the mask $Y_f$: the union of the centre chair $C_f$ and the two arms of $f$ in the rows $r_f\oplus\mathcal Y$;
- the mask $Z_f$: the union of the three arms of $f$ in the rows $r_f\oplus\mathcal Z$.

It is enough to check this for pinhole `42`; the others follow by XOR shifts, which only permute rows and permute columns. Pinhole `42` lies in row $7$; the outer arm $m$ lies in row $m$ and the collar chair in row $7$; the three masks consist of the arms $1,6,0$, of the centre chair with the arms $2,5$, and of the arms $4,3$ with the collar chair; XOR of these row numbers with $7$ gives exactly $\mathcal X$, $\mathcal Y$, $\mathcal Z$. A mask is said to cover a row if it contains the arm in that row. Every row is covered by exactly one mask of $f$.

**Write counts.** Let $x_f$, $y_f$, $t_f$, $z_f$ be the numbers of writes of $X_f$, $Y_f$, $Z_f$, $C_f$ in this order, $v_f(r)$ the number of writes of the arm $(f,r)$, and $\mu_f(r)$ the number of writes of the mask of $f$ that covers row $r$. Put also

$$
e_f(r)=v_f(r)+\mu_f(r),\qquad L(r)=e_a(r)+e_b(r)+e_c(r),\qquad D_f=z_f+y_f,\qquad D=D_a+D_b+D_c .
$$

The three foci are $a,b,c$; the letters $f,g,h$ always stand for an arbitrary ordering of them. $N$ is a number of rounds, $N^*$ the least number of rounds, and $s^+=\max(s,0)$.

**The rule to be proved.** There are twelve row-crossing units: the centre chair and the three masks of each focus. Take $k\in\{1,2,3,4\}$, give each row-crossing unit $u$ a non-negative integer coefficient $\eta_u$, at most $3$ on a mask and at most $2$ on a centre chair; choose in addition at most $k$ different rows and in each of them a non-empty group of the three arms. Let $S$ be the weighted sum of write counts with the coefficients $\eta_u$ and with coefficient $1$ on every chosen arm. If for every set $s$ of pairwise disjoint row-crossing units (the empty set included) the sum of $\eta_u$ over $s$, plus the number of chosen rows in which some arm of the group is disjoint from everything in $s$, is at most $k$, then $S/k$ is called an admissible number. The rule says that $N^*$ is the largest of the write counts on the pinhole bits and all admissible numbers, rounded up.

**Admissible numbers are lower bounds, and admissibility only needs a test on single rounds (`manual derivation`).** The row-crossing units served in one round form a set $s$ of pairwise disjoint units, the arms served are disjoint from $s$, and there is at most one of them in each row, so one round contributes at most $k$ to $S$, and $N$ rounds give $S\le kN$. Conversely, let $S$ be a weighted sum whose coefficients and rows have the shape above and to which every single round contributes at most $k$. Then $S/k$ is admissible: given $s$, take in each chosen row that has an open arm one arm disjoint from $s$; arms in different rows are disjoint, so together with $s$ they form a round, and its contribution is exactly the sum in the definition. In particular, if the inequality $S\le kN$ holds for all $N$ and all requests that can be served in $N$ rounds, then $N=1$ shows that each round contributes at most $k$. This derivation is not formalized and is not counted as Lean-verified.

So only the upper bound has to be proved: if $N$ is at least every write count on a pinhole bit and every admissible number, then $N$ rounds suffice.

## S.10.2 Table of Intersections and Types of Positions {#sec-appendix-s-10-2}

**Lemma 1 (table of intersections, `manual derivation`).** Let $f\ne g$ and $d=r_f\oplus r_g$. Whether two row-crossing units are disjoint is given by the table.

| Units | Same focus | Two foci in one column | Two foci in different columns |
| :--- | :--- | :--- | :--- |
| $C$ and $C$ | does not occur | meet | disjoint |
| $C$ and $Y$ | meet | meet | meet |
| $Y$ and $Y$ | does not occur | meet | meet |
| $C$ and $X$ or $Z$ | disjoint | disjoint | meet |
| $X$ and $X$ | does not occur | disjoint for $d\in\{2,3,4,5\}$ | same as left |
| $Z$ and $Z$ | does not occur | disjoint for $d\in\{1,2,5,6\}$ | same as left |
| $X$ and $Z$ | disjoint | meet (here $d\ne 0$) | disjoint only for $d=0$ |
| $Y$ and $X$ | disjoint | disjoint for $d\in\{1,6,7\}$ | meet |
| $Y$ and $Z$ | disjoint | disjoint for $d\in\{3,4,7\}$ | meet |

The arm $(f,r)$ meets a mask of $g$ if and only if that mask covers row $r$, or the two foci lie in different columns, the mask is $Y_g$ and $r\ne r_g$; $(f,r)$ meets $C_g$ if and only if the two foci lie in different columns and $r\ne r_g$. Two arms meet if and only if they lie in the same row.

*Proof.* Two arms in the same row share at least $6$ cells, and arms in different rows are disjoint. So two masks that cover a common row meet. The row sets $r_f\oplus A$ and $r_g\oplus B$ of $f$ and $g$ have a common row if and only if $d\in A\oplus B$, where $A\oplus B$ is the set of all pairwise XORs. A direct computation gives

$$
\begin{aligned}
&\mathcal X\oplus\mathcal X=\{0,1,6,7\},\qquad \mathcal Z\oplus\mathcal Z=\{0,3,4,7\},\qquad \mathcal X\oplus\mathcal Z=\{1,2,\dots,7\},\\
&\mathcal X\oplus\mathcal Y=\{2,3,4,5\},\qquad \mathcal Y\oplus\mathcal Z=\{1,2,5,6\}.
\end{aligned}
$$

If the two foci share a column, the parts of any two of $C_f$, $C_g$, $Y_f$, $Y_g$ in column $c_f$ share at least $6$ cells, while all arms avoid that column; so the entries of this column of the table are decided by common rows alone, and $d\ne 0$ here. If the columns differ, $C_f$ and $C_g$ lie in different columns and are disjoint; $C_g$ has one cell in every row except $r_g$, and that cell belongs to the arm $(f,r)$. Every mask of $f$ contains arms in at least two rows, hence meets $C_g$; $Y_g$ contains $C_g$ and so also meets every mask of $f$, and $C_f$ meets $Y_g$ because $C_f$ meets the arms of $g$. Between $X$ and $Z$ only common rows matter. The statements on arms follow in the same way. This derivation is not formalized and is not counted as Lean-verified.

**Types.** Let $t(d)=0,1,2,3$ for $d\in\{0,7\}$, $\{1,6\}$, $\{2,5\}$, $\{3,4\}$ respectively. $t(d)$ is the class of $d$ modulo the subgroup $\{0,7\}$; the four classes form the four-group under $\oplus$, and the sum of two different non-zero classes is the third. So the types of the three pairs of foci can only be $(0,0,0)$, $(0,t,t)$ with $t\ne 0$, or $1,2,3$ once each; the last case is called type $(1,2,3)$.

**Two row transformations.** The linear maps $1\leftrightarrow 6,\ 3\leftrightarrow 4$ (fixing $2,5,7$) and $2\leftrightarrow 5,\ 3\leftrightarrow 4$ (fixing $1,6,7$) both preserve $\mathcal X$, $\mathcal Y$, $\mathcal Z$. Intersection and covering depend only on XOR differences of row numbers, so renumbering the rows by these maps and by shifts does not change the problem.

**The number of positions.** Fix one focus; the other two form one of $\binom{63}{2}=1953$ unordered pairs. All three foci share a column in $\binom{7}{2}=21$ of them, the three columns are distinct in $\binom{7}{2}\cdot 8\cdot 8=1344$, and the remaining $588$ have exactly two columns.

## S.10.3 Classes of Rounds, Pinhole Writes and Packing {#sec-appendix-s-10-3}

The **class** of a round is the set of foci $f$ such that the round contains $C_f$ or $Y_f$. By Lemma 1, if two foci belong to the class, they lie in different columns, the units in question are centre chairs, and the round contains no mask.

**Lemma 2 (pinhole writes, `manual derivation`).** Suppose the $36$ units other than the three pinholes can be served in $N$ rounds, and $N$ is at least the write count on every pinhole bit (the writes of the pinhole plus the writes of the units of the other foci that contain this bit). Then all requests can be served in $N$ rounds.

*Proof.* The units containing the pinhole bit of $f$ pairwise meet, so their writes occupy distinct rounds, as many as the sum of the write counts of these units. The writes of pinhole $f$ conflict only with them and go into the other rounds; the three pinholes are pairwise disjoint and can be treated separately. This derivation is not formalized and is not counted as Lean-verified.

Pinhole writes are left out from now on. Each pinhole bit only adds a lower bound with $k=1$.

**Lemma 3 (exchange, `manual derivation`).** Let focus $f$ be alone in its column. In any schedule of $N$ rounds one can arrange, without changing the class of any round or the number of rounds, that exactly $\min(x_f,\delta)$ of the rounds of class $\{f\}$ contain $X_f$ and exactly $\min(t_f,\delta)$ of them contain $Z_f$, where $\delta$ is the number of rounds of class $\{f\}$.

*Proof.* By Lemma 1, $X_f$ meets the centre chairs and the masks $Y$ of the other foci, so it occurs only in rounds of class $\{f\}$ or $\varnothing$. Let $R$ be a round of class $\{f\}$ without $X_f$ and $R_0$ a round of class $\varnothing$ with $X_f$. Exchange $X_f$ with the arms of $R$ in the three rows of $X_f$. The only row-crossing units in $R$ are $C_f$ or $Y_f$ and possibly $Z_f$; they are disjoint from $X_f$, so $X_f$ fits once the three rows are empty. In $R_0$ these three rows held only $X_f$, and $R_0$ has no centre chair and no $Y$, so any arms fit there. Each exchange gives one more round of class $\{f\}$ containing $X_f$ and leaves the number containing $Z_f$ unchanged. Treat $Z_f$ in the same way. This derivation is not formalized and is not counted as Lean-verified.

**Lemma 4 (packing, `manual derivation`).** Let numbers of copies of the six masks $X_f$, $Z_f$ ($f=a,b,c$) be given. They fit into $n$ rounds of class $\varnothing$ if and only if every set of pairwise meeting masks has at most $n$ copies in total and, in type $(1,2,3)$, the six masks have at most $2n$ copies in total.

*Proof.* Each round holds a set of pairwise disjoint masks; three pairwise disjoint masks would need nine rows, so a round holds at most two. Take the six masks as vertices and join disjoint ones, obtaining a graph $J$; each round holds an edge of $J$, a vertex, or nothing. The conditions are clearly necessary.

In types $(0,0,0)$ and $(0,t,t)$ the graph $J$ is bipartite: for the pair of foci of type $0$ (all foci if all three pairs have type $0$) give $X$ colour $0$ and $Z$ colour $1$, and for the third focus give $X$ colour $1$ and $Z$ colour $0$. By Lemma 1, between two foci of type $0$ there can only be edges joining $X$ and $Z$, and between two foci of type $t\ne 0$ only edges joining $X$ and $X$ or $Z$ and $Z$, so the ends of every edge have different colours. Repeating each vertex as often as it has copies leaves the graph bipartite, and König's theorem says that the least number of edges and single vertices covering all vertices equals the size of a largest independent set; the independent sets of $J$ are the sets of pairwise meeting masks.

In type $(1,2,3)$ choose names so that $t(r_a\oplus r_b)=3$, $t(r_a\oplus r_c)=1$, $t(r_b\oplus r_c)=2$. The edges of $J$ are

$$
X_aZ_a,\quad X_bZ_b,\quad X_cZ_c,\quad X_aX_b,\quad Z_aZ_c,\quad X_bX_c,\quad Z_bZ_c .
$$

$Z_b$ and $X_c$ are not adjacent and have the same neighbours $X_b$ and $Z_c$, so they can be merged into one vertex, adding their copies. $J$ becomes the five-cycle $X_a,\ Z_a,\ Z_c,\ \{Z_b,X_c\},\ X_b$. It remains to show: copies on a five-cycle $v_1,\dots,v_5$ fit into $n$ rounds if and only if every pair of non-adjacent vertices has at most $n$ copies in total and the whole cycle has at most $2n$. If some vertex has $0$ copies, a path on four vertices remains; it is bipartite with independent sets of at most two vertices, and König's theorem applies. If all numbers are positive, the totals of the five non-adjacent pairs add up to twice the number of all copies, at most $4n<5n$, so one of these pairs has a total less than $n$; let it be $v_3$ and $v_5$. Use the edge $v_1v_2$ for one round: each of the other four non-adjacent pairs contains exactly one of $v_1$, $v_2$, and the number of all copies drops by $2$, so all conditions hold for $n-1$, and induction finishes the proof. This derivation is not formalized and is not counted as Lean-verified.

The condition on the total in type $(1,2,3)$ does not follow from the conditions on pairs: with one copy on each vertex of the five-cycle, every non-adjacent pair has two copies, yet $n=2$ is not enough.

## S.10.4 The Split Lemma for Two Columns {#sec-appendix-s-10-4}

Let $a$ and $b$ share a column and let $c$ lie in another one; then $r_a\ne r_b$, while $r_c$ may equal one of them. A round whose class contains $c$ and one of $a$, $b$ holds two centre chairs and no mask.

**Lemma 5 (split, `manual derivation`).** One may assume that exactly $\max(0,D-N)$ rounds hold two centre chairs.

*Proof.* Let $m$ rounds hold two centre chairs. $C_a$, $Y_a$, $C_b$, $Y_b$ pairwise meet, and $C_c$ meets $Y_c$, so the $D$ writes of centre chairs and masks $Y$ occupy exactly $D-m$ rounds, and $N-D+m\ge 0$ rounds have class $\varnothing$. It is enough to show: if $m>0$ and there is a round of class $\varnothing$, the schedule can be rearranged so that both kinds lose one round. Repeating this ends with $m=0$ or $N-D+m=0$, that is, $m=\max(0,D-N)$.

Let $R$ hold $C_a$ and $C_c$ (if it holds $C_b$, replace $a$ by $b$ below), and let $R_0$ have class $\varnothing$. Let $R_1$ consist of $C_c$ and all units of $c$ in $R_0$, and $R_2$ of $C_a$ and all units of $a$ and $b$ in $R_0$. By Lemma 1 a centre chair is disjoint from the masks $X$, $Z$ and the arms of the foci in its own column, so $R_1$ and $R_2$ are valid rounds. The only other units that $R$ can contain are two arms: an arm $u$ of $a$ or $b$ in row $r_c$ and the arm $v$ of $c$ in row $r_a$, at most one in each row.

If $r_a\ne r_c$, the arm $u$ can stand with $C_a$ and also with $C_c$. In row $r_c$ the round $R_0$ has at most one unit; if it belongs to $c$, put $u$ into $R_2$, otherwise into $R_1$. Likewise, if the unit of $R_0$ in row $r_a$ belongs to $a$ or $b$, put $v$ into $R_1$, otherwise into $R_2$. The two arms lie in different rows and do not disturb each other. If $r_a=r_c$, $R$ contains at most one of $u$ and $v$, both centre chairs admit it, and $R_0$ has at most one unit in that row; put the arm into the round in which the row is empty. This derivation is not formalized and is not counted as Lean-verified.

## S.10.5 Three Foci in One Column: 21 Positions {#sec-appendix-s-10-5}

Here $r_a,r_b,r_c$ are distinct, and the arms of different foci in the same row are the same set of cells. Regard each row as a point and the common column as a ninth point $*$. Then $X_f$ and $Z_f$ are sets of three row points, $Y_f$ is a set of two row points and $*$, arms and centre chairs are single points, and to meet is to have a common point.

**Reduction to nine masks.** Let $N$ be at least the write count on each point, that is, $L(r)\le N$ and $D\le N$. Once the nine masks have been placed in $N$ rounds, the writes of single points can be added one by one: while a point still lacks a write, at most $N-1$ rounds are used at that point. So only the nine masks have to be placed.

The three pairs of foci cannot all have type $0$, because a pair of type $0$ now has $r_f\oplus r_g=7$.

**Theorem A (three foci in one column, `manual derivation`).** $N^*$ is the largest of the following numbers, rounded up: the write counts on the pinhole bits; $L(r)$ ($0\le r\le 7$) and $D$; the total of every set of pairwise meeting masks; and one half of each of the following numbers.

- Type $(0,t,t)$, with $a,b$ the pair of type $0$: $\max(x_a,t_a)+\max(x_b,t_b)+y_a+y_b+\pi$, where for $t=1,2,3$ the term $\pi$ is $y_c+t_c$, $x_c+t_c$, $x_c+y_c$ in this order.
- Type $(1,2,3)$, with names such that $t(r_a\oplus r_b)=3$, $t(r_a\oplus r_c)=1$, $t(r_b\oplus r_c)=2$; put $p=x_a+t_b+t_c$ and $q=t_a+x_b+x_c$:

$$
\begin{aligned}
&p+q,\qquad p+(y_a+x_b+y_c),\qquad p+(t_a+x_b+y_c),\qquad p+(y_a+y_b+y_c),\\
&q+(x_a+y_b+t_c),\qquad q+(y_a+y_b+t_c),\qquad q+(y_a+y_b+y_c).
\end{aligned}
$$

*Proof for type $(0,t,t)$.* By Lemma 1 ($d=7$), $X_a$ and $Z_a$ both meet $X_b$ and $Z_b$, $Y_a$ meets $Y_b$, and the masks $Y$ of $a$, $b$ are disjoint from the masks $X$, $Z$ of $a$, $b$. Let $W_X$, $W_Y$, $W_Z$ be the sets of rounds that contain an $X$, a $Y$, a $Z$ of $a$ or $b$; their sizes are $x=x_a+x_b$, $y=y_a+y_b$, $t'=t_a+t_b$. The only restriction among the three is that $h=\lvert W_X\cap W_Z\rvert$ is at most

$$
M=\min(x_a,t_a)+\min(x_b,t_b),\qquad x+t'-M=\max(x_a,t_a)+\max(x_b,t_b),
$$

and every value from $0$ to $M$ occurs. The three masks of $c$ do not disturb one another.

For $t=1$, Lemma 1 says that $X_c$ has to avoid $W_X\cup W_Z$, $Y_c$ has to avoid $W_Y\cup W_Z$, and $Z_c$ has to avoid $W_X\cup W_Y$. So $x+t'-h\le N-x_c$ is required, $W_Y$ and $W_Z$ must share at least $K=(y+t'+y_c-N)^+$ rounds, and $W_Y$ and $W_X$ at least $K'=(x+y+t_c-N)^+$. The sets of pairwise meeting masks give that $t'+y_c$, $y+y_c$, $y+t_c$, $x+t_c$ are at most $N$, so $K\le\min(y,t')$ and $K'\le\min(x,y)$. A set $W_Y$ with both overlaps has at least $\max(K,K',K+K'-h)$ rounds, because rounds in $W_X\cap W_Z$ count for both; its other rounds are free. So $N$ rounds suffice if and only if there is an integer $h$ with

$$
\max\bigl(0,\ x+t'+x_c-N,\ K+K'-y\bigr)\le h\le M .
$$

From $x+t'-M+x_c=\max(x_a,t_a)+\max(x_b,t_b)+x_c\le N$ (sets of pairwise meeting masks) the second term is at most $M$. If one of $K$, $K'$ is $0$, the third term is not positive. If both are positive, the third term is at most $M$ exactly when $\max(x_a,t_a)+\max(x_b,t_b)+y+y_c+t_c\le 2N$. All these numbers are integers, so a real $h$ exists only if an integer $h$ exists.

For $t=3$ exchange $X$ and $Z$ everywhere; the relevant lines of Lemma 1 are exchanged as well, and $y_c+t_c$ in the conclusion becomes $y_c+x_c$.

For $t=2$, $X_c$ has to avoid $W_Y\cup W_Z$, $Z_c$ has to avoid $W_X\cup W_Y$, and $Y_c$ has to avoid the union of all three. Put $K=(y+t'+x_c-N)^+$ and $K'=(x+y+t_c-N)^+$; as before $K\le\min(y,t')$ and $K'\le\min(x,y)$. Put the remaining rounds of $W_Y$ inside $W_X\cup W_Z$ as far as possible; the union of the three then has $\max(x+t'-h,\,y)$ rounds. The conditions become $y+y_c\le N$ and

$$
\max\bigl(0,\ x+t'+y_c-N,\ K+K'-y\bigr)\le h\le M ,
$$

where the first two terms are at most $M$ by sets of pairwise meeting masks and the third gives the listed half with $\pi=x_c+t_c$.

*Proof for type $(1,2,3)$.* By Lemma 1, $X_a$ meets $Y_b,Z_b,X_c,Z_c$, $Y_a$ meets $X_b,Y_b,Y_c,Z_c$, and $Z_a$ meets $X_b,Z_b,X_c,Y_c$; among the masks of $b$ and $c$ only the pairs $X_bX_c$ and $Z_bZ_c$ are disjoint. The three masks of $a$ do not disturb one another, so it is enough to place the masks of $b$ and $c$ so that at most $N-x_a$ rounds contain one of $Y_b,Z_b,X_c,Z_c$, and likewise for $Y_a$ and $Z_a$. Let $i$ rounds contain $X_bX_c$ and $j$ rounds contain $Z_bZ_c$; each other round contains masks of $b$ only or of $c$ only, and in each of these two parts the rounds used by the three masks can be nested, which minimises all the numbers of rounds at once. The conditions are $0\le i\le\min(x_b,x_c)$, $0\le j\le\min(t_b,t_c)$ and

$$
\begin{aligned}
i+j+\max(y_b,\,t_b-j)+\max(x_c-i,\,t_c-j)+x_a&\le N,\\
i+j+\max(x_b-i,\,y_b)+\max(y_c,\,t_c-j)+y_a&\le N,\\
i+j+\max(x_b-i,\,t_b-j)+\max(x_c-i,\,y_c)+t_a&\le N.
\end{aligned}
$$

That the masks of $b$ and $c$ themselves fit into $N$ rounds is contained in these, because all nine combinations of a term of $b$ with a term of $c$ occur. Expanding the maxima gives twelve inequalities. Three of them, that $x_a+t_b+x_c$, $y_a+x_b+t_c$, $t_a+t_b+x_c$ are at most $N$, come from sets of pairwise meeting masks; the others are $i-j\le N-p$, $j-i\le N-q$ and

$$
\begin{aligned}
j&\le N-x_a-y_b-x_c,&\quad j&\le N-y_a-x_b-y_c,&\quad j&\le N-t_a-x_b-y_c,\\
i&\le N-x_a-y_b-t_c,&\quad i&\le N-y_a-y_b-t_c,&\quad i&\le N-t_a-t_b-y_c,\\
i+j&\le N-y_a-y_b-y_c .
\end{aligned}
$$

By sets of pairwise meeting masks none of these seven right-hand sides is negative.

*Necessity.* Adding $i-j\le N-p$ and $j-i\le N-q$ gives $p+q\le 2N$. The first gives $j\ge p-N$, and combining this with the last two upper bounds on $j$ and with the bound on $i+j$ gives the three halves containing $p$; the second gives $i\ge q-N$, and combining this with the first two upper bounds on $i$ and with the bound on $i+j$ gives the three halves containing $q$.

*Sufficiency.* If $p,q\le N$, take $i=j=0$. If $p>N$, take $i=0$ and $j=p-N$. Then $j-i\le N-q$ is $p+q\le 2N$; $j\le t_b$ and $j\le t_c$ are $x_a+t_c\le N$ and $x_a+t_b\le N$; the first upper bound on $j$ follows from $(x_a+t_b+x_c)+(x_a+y_b+t_c)\le 2N$, and the last two and the bound on $i+j$ are listed halves. If $q>N$, take $j=0$ and $i=q-N$. Then $i\le x_b$ and $i\le x_c$ are $t_a+x_c\le N$ and $t_a+x_b\le N$; the third upper bound on $i$ follows from $(t_a+t_b+x_c)+(t_a+x_b+y_c)\le 2N$, and the rest are listed halves. Here $i$ and $j$ are integers.

In both types every listed number was obtained from necessary conditions and is therefore a lower bound; when none exceeds $N$, a schedule of $N$ rounds has been given. This derivation is not formalized and is not counted as Lean-verified.

The numbers of Theorem A have $k\le 2$, all coefficients equal to $1$, and at most one row. By S.10.1 they are all admissible numbers or write counts on pinhole bits.

## S.10.6 Three Distinct Columns: Reduction to Four Integers {#sec-appendix-s-10-6}

Let the three columns be distinct and fix $N$. Let $\alpha_f$ be the number of rounds of class $\{g,h\}$, $m$ the number of rounds of class $\{a,b,c\}$, and

$$
S=\alpha_a+\alpha_b+\alpha_c+m,\qquad s_f=S-\alpha_f=\alpha_g+\alpha_h+m,\qquad D'_f=D_f-s_f .
$$

There are $D'_f$ rounds of class $\{f\}$. A round with two foci saves one round and a round with three saves two, so $n_0=N-D+S+m$ rounds have class $\varnothing$. $Y_f$ can stand only in rounds of class $\{f\}$, hence $D'_f\ge y_f$, that is, $s_f\le z_f$. Every focus is alone in its column, so by Lemma 3 one may assume that the rounds of class $\varnothing$ contain exactly $(x_f-D'_f)^+$ copies of $X_f$ and $(t_f-D'_f)^+$ copies of $Z_f$; these are called the overflowing masks.

By Lemma 1, the arm $(g,r)$ can be placed in a round of class $F$ if and only if $r=r_f$ for every $f$ in $F$ other than $g$ and no mask of the round covers row $r$.

**Notation.** $r_f$ is called unshared if neither $r_g$ nor $r_h$ equals $r_f$; a row without a pinhole is called ordinary. Put $\lambda=D-N$, and

- $E_f$ is the largest of $y_f$ and the numbers $e_f(r)$ with $r\ne r_g,r_h$, and $\ell_f=D_g+D_h+E_f-N$;
- $V_f$ is the largest of the following: $e_g(r)+e_h(r)$ ($r$ ordinary); $e_g(r_g)+\mu_h(r_g)$ ($r_g$ unshared); $e_h(r_h)+\mu_g(r_h)$ ($r_h$ unshared); the total of a mask $X$ or $Z$ of $g$ and a mask $X$ or $Z$ of $h$ that meet. Put $u_f=N-D_f-V_f$;
- $T$ is the largest of the following: $L(r)$ ($r$ ordinary); $e_f(r_f)+\mu_g(r_f)+\mu_h(r_f)$ ($r_f$ unshared, any $f$); the total of three pairwise meeting masks $X$ or $Z$, one of each focus. Put $\sigma=N-T$;
- $p_f=N-L(r_f)$, defined only if $r_f$ is unshared;
- $Q_f$ is the largest $e_g(r)+e_h(r)+\mu_f(r)$ over $r\in\{r_g,r_h\}$ with $r\ne r_f$, undefined if there is no such $r$;
- for type $(1,2,3)$ only, with the names of Lemma 4: $W=x_a+t_a+x_b+t_b+x_c+t_c$, $\tau_c=2N-D_c-(W-x_c)$, $\tau_b=2N-D_b-(W-t_b)$.

Conditions that contain an undefined quantity are always omitted.

**Lemma 6 (reduction, `manual derivation`).** For three distinct columns, $N$ rounds suffice if and only if there are integers $\alpha_a,\alpha_b,\alpha_c,m\ge 0$ with

1. $S+m\ge\lambda$;
2. $\alpha_f+m\ge\ell_f$;
3. $\alpha_f\le u_f$;
4. $\alpha_f+m\le p_f$;
5. $\alpha_g+\alpha_h+m\le z_f$ and $\alpha_g+\alpha_h+m\le N-Q_f$;
6. $S\le\sigma$;
7. in type $(1,2,3)$, $2S\le 2N-W$, $S+\alpha_c\le\tau_c$, $S+\alpha_b\le\tau_b$;
8. $e_g(r)+e_h(r)+D_f\le N$ ($r\in\{r_g,r_h\}$, $r\ne r_f$), and $L(r)\le N$ ($r$ a row with a pinhole).

*Proof.* Once the classes and the masks of all rounds are fixed, the rows can be treated separately. The arms in one row pairwise meet and need distinct rounds. Overflowing masks that cover the same row belong to different foci and pairwise meet, so exactly $n_0-\sum_f(\mu_f(r)-D'_f)^+$ rounds of class $\varnothing$ have row $r$ empty, whichever rounds hold these masks; and $(D'_f-\mu_f(r))^+$ rounds of class $\{f\}$ have row $r$ empty. Let arm $f$ first use the places that only it can use and then the common ones; Hall's condition then becomes a single inequality. The following is used throughout: for $v\ge 0$, $(v-(D'-\mu)^+)^++(\mu-D')^+=(v+\mu-D')^+$.

*Ordinary rows.* Arm $f$ can stand only in rounds of class $\{f\}$ and $\varnothing$. The condition is $\sum_f(e_f(r)-D'_f)^+\le n_0$, that is, $\sum_{f\in F}(e_f(r)-D'_f)\le n_0$ for every subset $F$ of the foci. Insert $D'_f=D_f-S+\alpha_f$ and $n_0$: $F=\varnothing$ gives condition 1; $F=\{f\}$ gives 2; $F=\{g,h\}$ gives 3; all three foci give 6.

*An unshared row $r=r_f$.* All three arms can use the empty places in rounds of class $\{f\}$ and $\varnothing$; arm $g$ can also use rounds of class $\{g\}$ and $\{f,g\}$, the latter $\alpha_h$ in number. The condition is

$$
e_f+\sum_{g\ne f}\max\bigl(e_g-D'_g-\alpha_h,\ \mu_g-D'_g,\ 0\bigr)\le n_0+D'_f=N-D_g-D_h+m+\alpha_f ,
$$

with all quantities taken in row $r_f$ and $h$ the focus other than $f,g$. Choosing one term of the maximum for each of the two foci gives:

| Terms chosen for the two foci | Resulting condition |
| :--- | :--- |
| $0$ and $0$ | condition 2 with $r=r_f$ |
| $e_g-D'_g-\alpha_h$ and $0$ | $e_f+e_g+D_h\le N$, part of condition 8 |
| $\mu_g-D'_g$ and $0$ | $\alpha_h\le N-D_h-e_f-\mu_g$, part of condition 3 |
| $e_g-D'_g-\alpha_h$ and $e_h-D'_h-\alpha_g$ | condition 4 |
| $e_g-D'_g-\alpha_h$ and $\mu_h-D'_h$ | $s_h\le N-e_f-e_g-\mu_h$, part of condition 5 |
| $\mu_g-D'_g$ and $\mu_h-D'_h$ | $S\le N-e_f-\mu_g-\mu_h$, part of condition 6 |

*A row with exactly two pinholes, $r=r_f=r_g\ne r_h$.* All three arms can use the rounds whose class does not contain $h$, and only arm $h$ can use those whose class contains $h$; $s_h$ of the latter have more than one focus in their class. The condition is

$$
e_f+e_g+\max\bigl(e_h-s_h-D'_h,\ \mu_h-D'_h,\ 0\bigr)\le n_0+D'_f+D'_g+\alpha_h=N-D_h ,
$$

and the three terms give $L(r)\le N$, condition 5 and condition 8 in this order.

*A row with all three pinholes.* All three arms can use every round; the condition is $L(r)\le N$.

*Overflowing masks.* By Lemma 4 they fit into the $n_0$ rounds if and only if every pairwise meeting set has a total of at most $n_0$ and, in type $(1,2,3)$, the total of all is at most $2n_0$. The masks $X$ and $Z$ of one focus are disjoint, so a pairwise meeting set has at most one mask of each focus. A mask of $f$ covers three rows, at most two of which are $r_g,r_h$, so its write count is at most $E_f$ and the condition for a single mask is contained in condition 2; the condition for two masks is contained in 3 and that for three in 6. In type $(1,2,3)$ the condition on the total says: for every subset $V$ of the six masks, the write counts of the masks in $V$ minus the corresponding $D'$ add up to at most $2n_0$. If $V$ consists of all six, this is $2S\le 2N-W$; if only $X_c$ is missing, it is $S+\alpha_c\le\tau_c$; if only $Z_b$ is missing, it is $S+\alpha_b\le\tau_b$. Any other $V$ lacks one of $X_a,Z_a,X_b,Z_c$ or lacks both $Z_b$ and $X_c$; it lies on the path that remains when one vertex is removed from the five-cycle, the four vertices of the path split into two pairs of non-adjacent vertices, and so $V$ is the union of two sets of pairwise meeting masks and its condition is already contained in the previous ones.

Finally, the term $y_f$ in $E_f$ adds only $y_f-D'_f\le n_0$, which follows from $y_f\le D'_f$ and $n_0\ge 0$. The first half of condition 5 is $D'_f\ge y_f$; it also ensures that no class has a negative number of rounds and that there are enough centre chairs. Conversely, given integers satisfying the conditions, the steps above produce a schedule of $N$ rounds. This derivation is not formalized and is not counted as Lean-verified.

## S.10.7 Three Distinct Columns: Theorem B {#sec-appendix-s-10-7}

**Theorem B (three distinct columns, `manual derivation`).** $N$ rounds suffice if and only if all the following conditions hold, for all orderings $f,g,h$ of the three foci.

- $k=1$: (A1) $D_f+V_f\le N$; (A2) $E_g+y_f+D_h\le N$; (A3) $T\le N$; (A4) $L(r)\le N$ ($r$ a row with a pinhole); (A5) $e_g(r)+e_h(r)+D_f\le N$ ($r\in\{r_g,r_h\}$, $r\ne r_f$).
- $k=2$: (B1) $\ell_f\le\sigma$; (B2) $\ell_f\le u_f+z_f$; (B3) $\ell_g\le N-Q_f$; (B4) $\ell_f\le p_f$.
- $k=3$: (C1) $\ell_f\le u_f+N-Q_f$; (C2) $\ell_g\le u_g+p_f$; (C3) $\ell_g+\ell_h\le p_f+z_f$.
- $k=4$: (E1) $\ell_g+\ell_h\le p_f+\sigma$; (E2) $\ell_g+\ell_h\le p_f+N-Q_f$; (E3) $\lambda\le p_a+p_b+p_c$ (if the three pinhole rows are distinct).
- For type $(1,2,3)$ only: with $k=2$, (H1) $W\le 2N$ and (H2) $\tau_b\ge 0$ and $\tau_c\ge 0$; with $k=3$, (C4) $\ell_a\le\tau_c$.

Each of them has the form "weighted sum of write counts $\le kN$" with the $k$ shown. For example, (E1) is

$$
L(r_f)+T+E_g+E_h+2D_f+D_g+D_h\le 4N .
$$

So $N^*$ is the largest of the corresponding quotients, rounded up.

*Necessity.* Suppose the integers of Lemma 6 exist. (A1), (A3), (H1), (H2) and (A4) for unshared rows come from inserting $\alpha,m\ge 0$ in conditions 3, 6, 7 and 4; (A5) and the rest of (A4) are condition 8. The others follow from the table, whose left-hand inequalities use condition 2 (condition 1 for (E3)).

| Condition | Inequalities used |
| :--- | :--- |
| (A2) | $\ell_g\le\alpha_g+m\le s_f\le z_f$ |
| (B1) | $\ell_f\le\alpha_f+m\le S\le\sigma$ |
| (B2), (C1) | $\ell_f\le\alpha_f+m\le u_f+s_f$, $s_f\le z_f$, $s_f\le N-Q_f$ |
| (B3) | $\ell_g\le\alpha_g+m\le s_f\le N-Q_f$ |
| (B4) | $\ell_f\le\alpha_f+m\le p_f$ |
| (C2) | $\ell_g\le\alpha_g+m\le u_g+(\alpha_f+m)\le u_g+p_f$ |
| (C3), (E2) | $\ell_g+\ell_h\le\alpha_g+\alpha_h+2m\le(\alpha_f+m)+s_f$ |
| (E1) | $\ell_g+\ell_h\le\alpha_g+\alpha_h+2m\le(\alpha_f+m)+S$ |
| (E3) | $\lambda\le S+m\le(\alpha_a+m)+(\alpha_b+m)+(\alpha_c+m)$ |
| (C4) | $\ell_a\le\alpha_a+m\le S\le S+\alpha_c\le\tau_c$ |

*Sufficiency: some relations.* Suppose the conditions hold. First note that the write count of any mask of $f$ is at most $E_f$: $y_f$ is in the definition of $E_f$, and $X_f$ and $Z_f$ cover three rows each, at least one of which is not $r_g,r_h$.

- (R1) $\lambda-u_f\le\ell_g+\ell_h$. This is $V_f\le E_g+E_h$, which holds for every term of $V_f$.
- (R2) $\lambda-\sigma\le\ell_f$ for every $f$, and $\lambda-\sigma\le\ell_f-u_f$ for at least one $f$. The former is $D_f+T-E_f\le N$. Remove from a largest term of $T$ the part belonging to $f$, which is at most $E_f$; the remaining parts of $g$ and $h$ form a term of $V_f$, and (A1) applies. The exception is a largest term $e_f(r_f)+\mu_g(r_f)+\mu_h(r_f)$ in which one of the masks counted by $\mu_g$, $\mu_h$ is a $Y$; let it be $Y_g$; then the remainder is at most $y_g+E_h$, and (A2) applies. The latter is $T\le E_f+V_f$: if the largest term is $e_x(r_x)+\mu_y(r_x)+\mu_z(r_x)$ ($x,y,z$ the three foci), take $f=y$, because $e_x(r_x)+\mu_z(r_x)$ is a term of $V_y$; in the other cases take any $f$.
- (R3) $\lambda-z_f\le\ell_f$, because $y_f\le E_f$; and $\lambda-(N-Q_f)\le\ell_f$, that is, $D_f+Q_f-E_f\le N$, by $\mu_f\le E_f$ and (A5).

*Choice of $m$.* Let $m$ be the smallest of the following numbers: all $p_f$, $z_f$, $N-Q_f$, and $\sigma$; if the three pinhole rows are distinct, also $p_a+p_b+p_c-\lambda$; in type $(1,2,3)$, also $\lfloor N-W/2\rfloor$, $\tau_b$, $\tau_c$. $m$ is an integer. By (A3), (A4), (E3), (H1), (H2) we have $m\ge 0$; here $Q_f\le N$ because every term of $Q_f$ is at most the corresponding $L(r)$. When the right-hand side of the first part of condition 7 is a half-integer, its left-hand side $S$ is an integer, so nothing is lost by first rounding $N-W/2$ down. Put

$$
\mathrm{lo}_f=(\ell_f-m)^+,\qquad \mathrm{hi}_f=\min(u_f,\ p_f-m),
$$

with $\mathrm{hi}_f=u_f$ if $r_f$ is shared.

*Choice of $\alpha$.* If $\mathrm{lo}_a+\mathrm{lo}_b+\mathrm{lo}_c\ge\lambda-2m$, take $\alpha_f=\mathrm{lo}_f$; this is the first case. Otherwise take integers $\mathrm{lo}_f\le\alpha_f\le\mathrm{hi}_f$ whose sum is exactly $\lambda-2m$; this is the second case. As soon as (F1) and (F2) below hold, such $\alpha$ exist and conditions 1 to 4 hold; condition 8 is (A4) and (A5). Assume for now that the smallest value $m$ is not attained by $\lfloor N-W/2\rfloor$, $\tau_b$ or $\tau_c$; these three cases and condition 7 are left to S.10.8.

(F1) $\mathrm{lo}_f\le\mathrm{hi}_f$, and $\ell_f-u_f\le m$. $0\le u_f$ is (A1), $m\le p_f$ is the choice of $m$, and $\ell_f\le p_f$ is (B4). For $\ell_f-u_f\le m$ go through the numbers that $m$ can equal:

| $m$ equals | Reason for $\ell_f\le u_f+m$ |
| :--- | :--- |
| $p_f$ | (B4), (A1) |
| $p_g$ | (C2) |
| $z_f$ | (B2) |
| $z_g$ | (A2), that is, $\ell_f\le z_g$, and (A1) |
| $N-Q_f$ | (C1) |
| $N-Q_g$ | (B3), (A1) |
| $\sigma$ | (B1), (A1) |
| $p_a+p_b+p_c-\lambda$ | (R1) and (B4): $\ell_f+\lambda-u_f\le\ell_a+\ell_b+\ell_c\le p_a+p_b+p_c$ |

(F2) $\lambda-2m\le\mathrm{hi}_a+\mathrm{hi}_b+\mathrm{hi}_c$. There are four cases according to the term attaining each $\mathrm{hi}$. All three are $p_f-m$: use $m\le p_a+p_b+p_c-\lambda$. They are $p_f-m$, $p_g-m$, $u_h$: by (R1) and (B4), $\lambda-u_h\le\ell_f+\ell_g\le p_f+p_g$. They are $p_f-m$, $u_g$, $u_h$: by (R1), (B4) and (F1), $\lambda-u_g-u_h-p_f\le(\ell_h-u_h)+(\ell_f-p_f)\le m$. All three are $u$: $\lambda-u_a-u_b-u_c\le(\ell_b-u_b)+(\ell_c-u_c)\le 2m$.

*Conditions 5 and 6 in the second case.* Here $S=\lambda-m$, and $s_f=S-\alpha_f\le\lambda-m-(\ell_f-m)=\lambda-\ell_f$ is at most $z_f$ and at most $N-Q_f$ by (R3). By (R2) and (F1), $\lambda-\sigma\le\ell_f-u_f\le m$ for some $f$, that is, $S\le\sigma$.

*Condition 5 in the first case.* Here $S=\mathrm{lo}_a+\mathrm{lo}_b+\mathrm{lo}_c+m$.

(F3) $\mathrm{lo}_g+\mathrm{lo}_h+m\le q$ for $q=z_f$ and $q=N-Q_f$. First, $m\le q$ and $\ell_g,\ell_h\le q$ ((A2), (B3)), so only the case in which $\mathrm{lo}_g$ and $\mathrm{lo}_h$ are both positive remains; then $\ell_g,\ell_h>m$, and $\ell_g+\ell_h-m\le q$ has to be shown. By (A2) and (B3), $m$ is not any $z_x$ or $N-Q_x$, because one of $g$, $h$ differs from $x$; by (B4), $m\ne p_g,p_h$; by (B1), $m\ne\sigma$. If $m=p_f$, use (C3) and (E2). If $m=p_a+p_b+p_c-\lambda$, then (R3) and (B4) give $\lambda-q\le\ell_f\le p_f$; add $\ell_g+\ell_h\le p_g+p_h$.

*Condition 6 in the first case.*

(F4) $\mathrm{lo}_a+\mathrm{lo}_b+\mathrm{lo}_c+m\le\sigma$. If no $\mathrm{lo}$ is positive, this is $m\le\sigma$; if exactly one is, it is (B1). If exactly $\mathrm{lo}_g$ and $\mathrm{lo}_h$ are positive, then as before only $m=p_f$ remains, where (E1) applies, and $m=p_a+p_b+p_c-\lambda$, where $\lambda-\sigma\le\ell_f\le p_f$ and $\ell_g+\ell_h\le p_g+p_h$ apply. If all three are positive, (B4) also excludes $m=p_f$, so only $m=p_a+p_b+p_c-\lambda$ remains, and $\ell_a+\ell_b+\ell_c-2m\le\sigma$ has to be shown. Take the $f$ of the second half of (R2) and add (R1):

$$
2\lambda\le\sigma+(\ell_f-u_f)+(u_f+\ell_g+\ell_h)=\sigma+\ell_a+\ell_b+\ell_c ,
$$

so $2m\ge 2(\ell_a+\ell_b+\ell_c)-2\lambda\ge\ell_a+\ell_b+\ell_c-\sigma$.

If the type is not $(1,2,3)$, the proof is complete. This derivation is not formalized and is not counted as Lean-verified.

## S.10.8 Three Distinct Columns of Type $(1,2,3)$: The Half Conditions {#sec-appendix-s-10-8}

The names are those of Lemma 4. By a shift let $r_c=0$; then $r_a\in\{1,6\}$ and $r_b\in\{2,5\}$. With the two row transformations of S.10.2 we may take $r_a=1$ and $r_b=2$. The masks covering the rows are

| Row | $0=r_c$ | $1=r_a$ | $2=r_b$ | $3,4$ | $5$ | $6$ | $7$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $a$ | $X$ | $Z$ | $Z$ | $Y$ | $Z$ | $X$ | $X$ |
| $b$ | $Y$ | $Z$ | $Z$ | $X$ | $X$ | $Z$ | $Y$ |
| $c$ | $Z$ | $X$ | $Y$ | $Z$ | $Y$ | $X$ | $X$ |

$E_a$ is the largest $e_a(r)$ over $r\in\{1,3,4,5,6,7\}$, the rows of $E_b$ are $2$ to $7$, and those of $E_c$ are $0,3,4,5,6,7$; each $y_f$ is already included. Put $W_c=W-x_c$ and $W_b=W-t_b$. Write $e_f$ for $e_f(r)$ in a row $r$ where the maximum is attained.

By Lemma 1, the meeting pairs of masks $X$, $Z$ of $b$ and $c$ are $X_bZ_c$, $Z_bX_c$; those of $a$ and $c$ are $X_aX_c$, $X_aZ_c$, $Z_aX_c$; those of $a$ and $b$ are $X_aZ_b$, $Z_aX_b$, $Z_aZ_b$. So each of the following is at most one of $V_a$, $V_b$, $V_c$:

$$
\begin{aligned}
&x_b+t_c,\ t_b+x_c\le V_a;\qquad x_a+x_c,\ x_a+t_c,\ t_a+x_c\le V_b;\qquad x_a+t_b,\ t_a+x_b,\ t_a+t_b\le V_c;\\
&e_f(r)+\mu_g(r)\le V_h\qquad(r=r_f\ \text{or}\ r\ \text{ordinary}).
\end{aligned}
$$

**Lemma 7 (pairings, `manual derivation`).** The following inequalities hold:

- (M1) $E_c+W_c\le V_a+V_b+V_c$; (M2) $E_b+W_c\le V_a+2V_c$;
- (M3) $E_b+W_b\le V_a+V_b+V_c$; (M4) $E_c+W_b\le V_a+2V_b$; (M5) $E_a+W_b\le 2V_b+V_c$;
- (M6) $E_c+x_a+x_b+t_c\le V_a+V_b$;
- (M7) $E_a+E_b+W\le V_a+V_b+2V_c$; (M8) $E_b+E_c+W\le 2V_a+V_b+V_c$.

*Proof.* For each row in which the maximum can be attained, split the left-hand side into pairs from the list above; the pairs are written out below.

| Inequality | Rows | Pairs |
| :--- | :--- | :--- |
| (M1) | $0,6,7$ | $e_c+x_a$, $t_a+t_b$, $x_b+t_c$ |
| | $3,4$ | $e_c+x_b$, $x_a+t_c$, $t_a+t_b$ |
| | $5$ | $e_c+t_a$, $x_a+t_b$, $x_b+t_c$ |
| (M2) | $2,5$ | $e_b+t_a$, $x_a+t_b$, $x_b+t_c$ |
| | $3,4$ | $e_b+t_c$, $x_a+t_b$, $t_a+x_b$ |
| | $6,7$ | $e_b+x_a$, $t_a+t_b$, $x_b+t_c$ |
| (M3) | $2,5$ | $e_b+t_a$, $x_a+x_c$, $x_b+t_c$ |
| | $3,4$ | $e_b+t_c$, $x_a+x_c$, $t_a+x_b$ |
| | $6,7$ | $e_b+x_a$, $t_a+x_c$, $x_b+t_c$ |
| (M4) | $0,6,7$ | $e_c+x_a$, $t_a+x_c$, $x_b+t_c$ |
| | $3,4$ | $e_c+x_b$, $x_a+t_c$, $t_a+x_c$ |
| | $5$ | $e_c+t_a$, $x_a+x_c$, $x_b+t_c$ |
| (M5) | $1,6,7$ | $e_a+x_c$, $x_a+t_c$, $t_a+x_b$ |
| | $3,4,5$ | $e_a+x_b$, $x_a+t_c$, $t_a+x_c$ |
| (M6) | $0,6,7$ | $e_c+x_a$, $x_b+t_c$ |
| | $3,4,5$ | $e_c+x_b$, $x_a+t_c$ |

(M7) and (M8) involve two rows each:

| Inequality | Rows of the first focus | Rows of the second focus | Pairs |
| :--- | :--- | :--- | :--- |
| (M7) | $a$: $1,6$ | $b$: $2,5$ | $e_a+t_b$, $e_b+t_a$, $x_a+x_c$, $x_b+t_c$ |
| | $a$: $7$ | $b$: $2,5$ | $e_a+x_c$, $e_b+t_a$, $x_a+t_b$, $x_b+t_c$ |
| | $a$: $3,4,5$ | $b$: $2,5$ | $e_a+x_b$, $e_b+t_a$, $x_a+t_c$, $t_b+x_c$ |
| | $a$: $1,6$ | $b$: $3,4$ | $e_a+t_b$, $e_b+t_c$, $x_a+x_c$, $t_a+x_b$ |
| | $a$: $7$ | $b$: $3,4$ | $e_a+x_c$, $e_b+t_c$, $x_a+t_b$, $t_a+x_b$ |
| | $a$: $3,4,5$ | $b$: $3,4$ | $e_a+x_b$, $e_b+t_c$, $x_a+t_b$, $t_a+x_c$ |
| | $a$: $1,6$ | $b$: $6,7$ | $e_a+t_b$, $e_b+x_a$, $t_a+x_c$, $x_b+t_c$ |
| | $a$: $7$ | $b$: $6,7$ | $e_a+x_c$, $e_b+x_a$, $t_a+t_b$, $x_b+t_c$ |
| | $a$: $3,4,5$ | $b$: $6,7$ | $e_a+x_b$, $e_b+x_c$, $x_a+t_c$, $t_a+t_b$ |
| (M8) | $b$: $2,5$ | $c$: $0,6,7$ | $e_b+t_a$, $e_c+x_a$, $x_b+t_c$, $t_b+x_c$ |
| | $b$: $3,4$ | $c$: $0,6,7$ | $e_b+t_c$, $e_c+x_a$, $t_a+x_b$, $t_b+x_c$ |
| | $b$: $6,7$ | $c$: $0,6,7$ | $e_b+x_c$, $e_c+x_a$, $t_a+t_b$, $x_b+t_c$ |
| | $b$: $2,5$ | $c$: $3,4,5$ | $e_b+t_a$, $e_c+x_b$, $x_a+t_c$, $t_b+x_c$ |
| | $b$: $3,4$ | $c$: $3,4,5$ | $e_b+t_c$, $e_c+x_b$, $x_a+t_b$, $t_a+x_c$ |
| | $b$: $6,7$ | $c$: $3,4,5$ | $e_b+x_c$, $e_c+x_b$, $x_a+t_c$, $t_a+t_b$ |

In every line each mask count is used exactly once, and the numbers of pairs bounded by each $V$ agree with the right-hand side. This derivation is not formalized and is not counted as Lean-verified.

**Completion of the proof of Theorem B (`manual derivation`).** There are four steps.

*Step 1: every $\ell_f\le\tau_c$, and $S+\alpha_c\le\tau_c$ in the first case.* By the definitions, (M1) is $\ell_c+u_a+u_b+u_c\le\tau_c$; (M2) with (A1) ($2V_c+2D_c\le 2N$) gives $\ell_b+u_a\le\tau_c$; $\ell_a\le\tau_c$ is (C4). Every $u_f\ge 0$, so none of the three $\ell_f$ exceeds $\tau_c$. In the first case, if $\mathrm{lo}_c>0$, then $S+\alpha_c=\ell_c+\mathrm{lo}_a+\mathrm{lo}_b+\mathrm{lo}_c\le\ell_c+u_a+u_b+u_c$; if $\mathrm{lo}_c=0<\mathrm{lo}_b$, then $S+\alpha_c=\mathrm{lo}_a+\ell_b\le u_a+\ell_b$; if $\mathrm{lo}_b=\mathrm{lo}_c=0$, it is $\max(\ell_a,m)$. None of these exceeds $\tau_c$.

*Step 2: every $\ell_f\le\tau_b$, and $S+\alpha_b\le\tau_b$ in the first case.* In the same way, (M3) is $\ell_b+u_a+u_b+u_c\le\tau_b$; (M4) with (A1) gives $\ell_c+u_a\le\tau_b$; (M5) with (A1) gives $\ell_a\le\tau_b$. Exchange $b$ and $c$ in the previous step.

*Step 3: every $\ell_f\le N-W/2$, and $2S\le 2N-W$ in the first case.* The former is $2E_f+W+2D_g+2D_h\le 4N$. Both $\{X_a,Z_b,X_c\}$ and $\{Z_a,Z_b,X_c\}$ pairwise meet, so (B1) gives

$$
E_f+D_g+D_h+x_a+t_b+x_c\le 2N,\qquad E_f+D_g+D_h+t_a+t_b+x_c\le 2N .
$$

It is enough that $E_f+D_g+D_h+x_b+t_c$ plus one of $t_a$ and $x_a$ is at most $2N$; adding the matching inequality above finishes the argument. By (A1) one only has to split $E_f$, $x_b$, $t_c$ and one of $x_a$ and $t_a$ into one pair for $V_g$ and one for $V_h$. $f=b$: rows $2,5$ use $e_b+t_a$, $x_b+t_c$; rows $6,7$ use $e_b+x_a$, $x_b+t_c$; rows $3,4$ use $e_b+t_c$, $t_a+x_b$. $f=c$: this is (M6). $f=a$, rows $3,4,5$: $e_a+x_b$, $x_a+t_c$. $f=a$, rows $1,6$: use $e_a+t_b$, $e_a+x_c$, $x_a+t_c$, $t_a+x_b$ directly; two of these pairs belong to $V_b$ and two to $V_c$, and (A1) gives $2E_a+W+2D_b+2D_c\le 4N$. $f=a$, row $7$: (C4) is $E_a+D_b+2D_c+W_c\le 3N$; add $D_b+e_a(7)+x_c\le N$ (the mask of $c$ covering row $7$ is $X_c$; use (A1)).

In the first case, if no $\mathrm{lo}$ or exactly one is positive, $S$ is $m$ or some $\ell_f$. In the remaining cases add two upper bounds on $S$:

| Positive $\mathrm{lo}$ | Two upper bounds on $S$ | Why their sum is at most $2N-W$ |
| :--- | :--- | :--- |
| $a,b$ | $u_a+\ell_b$, $u_b+\ell_a$ | (M7) and $D_c+V_c\le N$ |
| $a,c$ | $u_a+\ell_c$, $N-Q_b$ | (M6) and $D_b+V_b\le N$ |
| $b,c$ | $u_b+\ell_c$, $u_c+\ell_b$ | (M8) and $D_a+V_a\le N$ |
| $a,b,c$ | $\ell_b+u_a+u_c$, $\ell_c+u_a+u_b$ | (M8) |

In the second line, $S\le N-Q_b$ is (F3), and row $1$ gives $Q_b\ge t_a+t_b+x_c$.

*Step 4: the second case, and $m$ equal to one of the three added numbers.* In the second case $S=\lambda-m$, and (F1) gives $m\ge\ell_f-u_f$. We have $E_a\ge(x_a+t_a)/2$ and $V_a\ge(x_b+t_c+t_b+x_c)/2$, so $W/2\le E_a+V_a$, which is $\lambda-(N-W/2)\le\ell_a-u_a$; hence $S\le N-W/2$. Further, $S+\alpha_c\le\lambda-m+u_c\le\lambda-\ell_c+2u_c$, and this is at most $\tau_c$ exactly when $W_c\le E_c+2V_c$, which holds because $t_c\le E_c$ and $x_a+t_b$ and $t_a+x_b$ are at most $V_c$. In the same way, $S+\alpha_b\le\tau_b$ follows from $W_b\le E_b+2V_b$, which holds because $x_b\le E_b$ and $x_a+t_c,\ t_a+x_c\le V_b$.

If $m$ equals $\lfloor N-W/2\rfloor$, $\tau_b$ or $\tau_c$, the first three steps show that none of the three $\ell_f$ exceeds $m$. Then every $\mathrm{lo}_f=0$ and $\ell_f-u_f\le m$, so (F1) and (F2) still hold; (F3) and (F4) become $m\le q$ and $m\le\sigma$; condition 7 in the first case and the second case are as before. All conditions of Lemma 6 hold, and Theorem B is proved. This derivation is not formalized and is not counted as Lean-verified.

All values chosen are integers and no fractional solution was rounded, so the rounding up is proved at the same time.

## S.10.9 Three Distinct Columns: Reduction to Admissible Numbers {#sec-appendix-s-10-9}

**Theorem C (the rule for three distinct columns, `manual derivation`).** For three distinct columns, $N^*$ is the largest of the write counts on the pinhole bits and the admissible numbers, rounded up, with $k\le 4$, coefficients at most $3$ on masks and at most $2$ on centre chairs, and at most $k$ rows. If the three pinholes lie in one row, $k\le 2$ suffices.

*Proof.* After all maxima are expanded, each condition of Theorem B becomes a family of inequalities $S\le kN$ that hold for every request that can be served in $N$ rounds, so each round contributes at most $k$ to $S$. By S.10.1, $S/k$ is admissible as soon as $S$ has the shape required by the rule. For those that lack this shape it is shown below that they follow from conditions with smaller $k$, or from other conditions with the same $k$, and can be omitted.

*Removing $y_f$ from $E_f$.* To take $E_f=y_f$ is to take $\ell_f=\lambda-z_f$. It is kept in (A2) and (B4), and in (C4) $y_a$ is contained in $e_a$ of row $3$. In the other conditions it is superfluous:

- (B1): by (R2) and (A2), $\lambda-\sigma\le\ell_g\le z_f$. (B2): by (R1) and (A2), $\lambda-u_f\le\ell_g+\ell_h\le 2z_f$.
- (B3), $\ell_g=\lambda-z_g$: by (R3) and (A2), $\lambda-(N-Q_f)\le\ell_f\le z_g$.
- (C1): $\lambda-u_f\le\ell_g+\ell_h\le z_f+(N-Q_f)$ by (A2) and (B3). (C2), $\ell_g=\lambda-z_g$: $\lambda-u_g\le\ell_f+\ell_h\le p_f+z_g$ by (B4) and (A2).
- (C3), (E1), (E2), $\ell_g=\lambda-z_g$: let $q$ be the relevant one of $z_f$, $\sigma$, $N-Q_f$; by (R2), (R3) and (B4), $\lambda-q\le\ell_f\le p_f$; add $\ell_h\le z_g$. The same holds for $\ell_h=\lambda-z_h$.

*Removing repeated arms.* If two parts of a condition lie in the same row but involve different foci, they merge into one group of arms in that row, and the shape is kept. The same arm occurs twice only in the following cases, and each of them is the sum of two conditions with smaller $k$, given on the right.

| Condition | Coincidence | Splits into |
| :--- | :--- | :--- |
| (B1) | the row of $T$ and the row of $E_f$ are the same $r$ | (A1) twice, $D_h$ with $e_f,e_g$ and $D_g$ with $e_f,e_h$; for $r=r_f$ replace $e_g,e_h$ by $\mu_g,\mu_h$ |
| (B3) | $E_g$ and $Q_f$ both in row $r_g$ | (A5) $D_f+e_g+e_h$, and (A1) $D_h+e_g+\mu_f$ |
| (B4) | $E_f$ and $L(r_f)$ both in row $r_f$ | (A5) twice |
| (C1) | $V_f$ and $Q_f$ both in row $r_g$ | (A5) $D_f+e_g+e_h$, and (B1) for $\ell_f$ with $e_g+\mu_f+\mu_h$ in $T$ |
| (C2) | $V_g$ and $L(r_f)$ both in row $r_f$ | (A5) $D_g+e_f+e_h$, and $\ell_g\le N-Q_h$ with $Q_h$ in row $r_f$ |
| (E1) | $T$ and $E_g$ both in an ordinary row $r$ | $\ell_h\le u_h+p_f$ with $e_f+e_g$ in $V_h$, and (A1) $D_f+e_g+e_h$ |
| (E1) | $T$ and $E_g$ both in row $r_g$ | $\ell_h\le u_h+p_f$ with $e_g+\mu_f$ in $V_h$, and (A1) $D_f+e_g+\mu_h$ |
| (E1) | $T$ and $L(r_f)$ both in row $r_f$ | $\ell_g\le N-Q_h$ and $\ell_h\le N-Q_g$, with $Q_h$ and $Q_g$ both in row $r_f$ |
| (E2) | $Q_f$ and $E_g$ both in row $r_g$ | $\ell_h\le u_h+p_f$ with $e_g+\mu_f$ in $V_h$, and (A5) $D_f+e_g+e_h$ |

In the table $g$ and $h$ may be exchanged. Other combinations do not coincide, because the rows of $E_f$ exclude $r_g,r_h$ and the three rows of (E3) are distinct. If a condition on the right still has a repeated arm, split it again; $k$ decreases each time, so this stops after finitely many steps.

*Coefficients and rows.* In the conditions that remain every arm has coefficient $1$ and every row one group of arms. The number of rows is at most two for (B1) to (B4), three for (C1) to (C3) and (E3), one for (C4), and four for (E1), (E2), never more than $k$. Centre chairs enter only through $D_f$, with coefficient at most $2$ ((E1), (E2), (C4)). $X_f$ and $Z_f$ occur at most once in each part, and each condition has at most three row or mask terms involving the same focus: in (E1) and (E2) at most two for $f$ and at most three each for $g$ and $h$; in (E3) three each; in the others fewer. Apart from $D_f$, $Y_f$ occurs only through the two rows it covers, and the row terms lie in distinct rows, so its coefficient is at most $3$ if $D_f$ occurs once; the term $y_f=D_f-z_f$ in (A2) and (B2) also counts as one occurrence. $D_f$ occurs twice for $f$ in (E1), (E2) and for $c$ in (C4), and (C3) has $D_f+y_f$; there the mask of $f$ in $L(r_f)$ is $Z_f$, and at most one further term contains $Y_f$ ($T$ in (E1), $\mu_f$ in (E2)), so the coefficient is still at most $3$.

If the three pinholes lie in one row, no row is unshared, neither $p_f$ nor $Q_f$ is defined, and the type is $(0,0,0)$; only (A1) to (A4), (B1) and (B2) remain, and $k\le 2$. This derivation is not formalized and is not counted as Lean-verified.

## S.10.10 Exactly Two Columns: Row Conditions and Placing the Masks {#sec-appendix-s-10-10}

Let $a$ and $b$ share a column and let $c$ lie in another one. Put $G=D_a+D_b$ and $E(r)=e_c(r)$. From this section on, "every set of pairwise meeting units has a total write count of at most $N$" is called the **pairwise conditions**; they are clearly necessary, and each of them is an admissible number with $k=1$ (pairwise meeting arms lie in one row). They are assumed throughout. To say that an inequality is pairwise means that it follows from the pairwise conditions.

**Normalising the type.** By the row transformations of S.10.2 we may take $d=r_a\oplus r_b$ to be one of $7,1,2,3$, called types $0,1,2,3$ in this order. The masks of $a$ and $b$ covering row $r=r_a\oplus i$ are

| Type | Row $r_a$ | Row $r_b$ | Other rows, by $i$ |
| :--- | :--- | :--- | :--- |
| $0$ | $Z_a,X_b$ | $X_a,Z_b$ | $1,6$: $X_a,X_b$; $3,4$: $Z_a,Z_b$; $2,5$: $Y_a,Y_b$ |
| $1$ | $Z_a,X_b$ | $X_a,Z_b$ | $6,7$: $X_a,X_b$; $2,5$: $Y_a,Z_b$; $3,4$: $Z_a,Y_b$ |
| $2$ | $Z_a,Y_b$ | $Y_a,Z_b$ | $1,6$: $X_a,Z_b$; $3,4$: $Z_a,X_b$; $7$: $X_a,Y_b$; $5$: $Y_a,X_b$ |
| $3$ | $Z_a,Z_b$ | $Z_a,Z_b$ | $7$: $X_a,Z_b$; $4$: $Z_a,X_b$; $1,6$: $X_a,Y_b$; $2,5$: $Y_a,X_b$ |

When the foci $a$ and $b$ are exchanged, the table and all conditions below are exchanged with them, because $d$ does not change.

**Four classes of rounds.** A round with a centre chair or a $Y$ of $a$ or $b$ but none of $c$ is of class $1$; one with a centre chair or a $Y$ of $c$ only is of class $2$; one with both is of class $12$; one with neither is of class $0$. If class $12$ has $m$ rounds, classes $0$, $1$, $2$ have $N-D+m$, $G-m$, $D_c-m$ rounds. By Lemma 1 the masks $X$, $Z$ of $a$, $b$ stand only in classes $0$ and $1$, and those of $c$ only in classes $0$ and $2$. Class $1$ again has two parts: $A$, the rounds with the centre chair or the $Y$ of $a$, and $B$, those of $b$; their sizes are $\alpha$ and $\beta$, and $n_1=\alpha+\beta$. By Lemma 5 there are two cases.

- **Case one, $D\le N$.** $m=0$, $\alpha=D_a$, $\beta=D_b$, class $2$ has $D_c$ rounds and class $0$ has $n_0=N-D$ rounds. $c$ is alone in its column, so by Lemma 3 class $0$ contains exactly $\xi=(x_c-D_c)^+$ copies of $X_c$ and $\zeta=(t_c-D_c)^+$ copies of $Z_c$. Let $p,q,p',q'$ be the numbers of copies of $X_a,Z_a,X_b,Z_b$ in class $0$, in this order.
- **Case two, $D>N$.** Class $0$ has no rounds, $m=D-N$, $n_1=N-D_c$, and class $2$ has $N-G$ rounds. Let $m_a$ rounds of class $12$ contain $C_a$ and $m_b$ of them contain $C_b$; then $m_a+m_b=D-N$, $\alpha=D_a-m_a$, $\beta=D_b-m_b$.

Put

$$
h_a=N-D_b-E(r_a),\qquad h_b=N-D_a-E(r_b).
$$

**Lemma 8 (row conditions, `manual derivation`).** Once the masks are placed, the arms can be placed if and only if the pairwise conditions and the following hold.

- Case one: for every row $r\ne r_a,r_b$, at most $N-G-E(r)$ masks of $a$, $b$ in class $0$ cover row $r$; at most $h_a$ masks of $a$, $b$ in $A$ and class $0$ cover row $r_a$; at most $h_b$ in $B$ and class $0$ cover row $r_b$.
- Case two: at most $h_a$ masks of $a$, $b$ in $A$ cover row $r_a$, and at most $h_b$ in $B$ cover row $r_b$; if $r_a\ne r_c$, then $m_b\le N-L(r_a)$; if $r_b\ne r_c$, then $m_a\le N-L(r_b)$.

*Proof.* By Lemma 1 the arms $(a,r)$ and $(b,r)$ can use the same rounds: classes $0$ and $1$, and for $r=r_c$ also classes $2$ and $12$. The arm $(c,r)$ can use classes $0$ and $2$, for $r=r_a$ also $A$ and the rounds of class $12$ with $C_a$, and for $r=r_b$ also $B$ and the rounds of class $12$ with $C_b$. Rounds in which a mask covers the row cannot be used. Masks covering the same row pairwise meet and stand in distinct rounds. Hall's condition only has to be written for the three groups of arms $\{a,b\}$, $\{c\}$, $\{a,b,c\}$.

Case one, a row $r\ne r_c$, the group $\{a,b\}$: classes $0$ and $1$ have $N-D_c$ rounds and contain all masks of $a$, $b$ covering the row and the overflowing masks of $c$, so the condition is $e_a+e_b+(\mu_c-D_c)^+\le N-D_c$, that is, $e_a+e_b+D_c\le N$ and $e_a+e_b+\mu_c\le N$; both are pairwise, because for $r\ne r_c$ the arms of $a$, $b$ in row $r$ meet $C_c$. For $r=r_c$ this group can use all classes, and the only condition is $e_a+e_b+\mu_c\le N$. The group $\{c\}$ with $r\ne r_a,r_b$: classes $0$ and $2$ have $N-G$ rounds; removing those with a mask of $c$ covering the row and those with masks of $a$, $b$ in class $0$ gives the condition listed. For $r=r_a$ there are also the $D_a$ rounds of $A$, $N-D_b$ in total, which gives the condition with $h_a$; $r=r_b$ is similar. The group $\{a,b,c\}$: every class can be used by some arm, and the condition is $L(r)\le N$.

Case two has no class $0$. In a row $r\ne r_a,r_b,r_c$, the group $\{a,b\}$ uses $N-D_c$ rounds and $\{c\}$ uses $N-G$ rounds; the conditions $e_a+e_b+D_c\le N$ and $E(r)+G\le N$ are pairwise, and their sum gives the condition for all three arms. In row $r_c\ne r_a,r_b$, the group $\{a,b\}$ can use all rounds and $\{c\}$ can use $N-G$ rounds, and the conditions are pairwise. In row $r_a\ne r_c$, the arm of $c$ can use the $N-G$ rounds of class $2$, the $D_a-m_a$ rounds of $A$ and the $m_a$ rounds with $C_a$, in total $N-D_b$, which gives the condition with $h_a$; the three arms together can use every round except those of class $12$ with $C_b$, which gives $L(r_a)\le N-m_b$; the condition for $\{a,b\}$ is pairwise. In row $r_a=r_c$, the group $\{a,b\}$ can use every round, and only the condition with $h_a$ and pairwise conditions remain. Row $r_b$ is similar. This derivation is not formalized and is not counted as Lean-verified.

In case two $X_c$ and $Z_c$ stand in class $2$, and $x_c,t_c\le N-G$ is pairwise; $m\le z_c$ is $G+y_c\le N$, also pairwise.

**Placing the masks in class $1$.** Let class $1$ contain $x,t,x',t'$ copies of $X_a,Z_a,X_b,Z_b$, with the $y_a$ copies of $Y_a$ in $A$ and the $y_b$ copies of $Y_b$ in $B$. Let $H_a$ and $H_b$ be $h_a$ and $h_b$ minus the numbers of masks of $a$, $b$ in class $0$ that cover row $r_a$ and row $r_b$. At most $H_a$ masks in $A$ may cover row $r_a$, and at most $H_b$ masks in $B$ may cover row $r_b$. Put $\varphi=x+t'$, $\psi=t+x'$, $w=t+t'$.

**Lemma 9 (placement, `manual derivation`).** Let all the numbers be non-negative integers. Such a placement exists if and only if $y_a\le\alpha$, $y_b\le\beta$, $H_a,H_b\ge 0$ and

- type $0$: $\max(x,t)+\max(x',t')\le n_1$; $\varphi\le\alpha+H_b$; $\psi\le\beta+H_a$.
- type $1$: $x+x'$, $\varphi$, $\psi$, $t'+y_a$, $t+y_b$ are at most $n_1$; $\varphi$ and $t'+y_a$ are at most $\alpha+H_b$; $\psi$ and $t+y_b$ are at most $\beta+H_a$.
- type $2$: $x+t'$, $x'+t$, $x+y_b$, $x'+y_a$, $t'+y_a$, $t+y_b$ are at most $n_1$; $t'+y_a\le\alpha+H_b$; $t+y_b\le\beta+H_a$; $x+y_b+t'-H_b\le n_1$; $x'+y_a+t-H_a\le n_1$.
- type $3$: $\varphi$, $\psi$, $w$, $x+y_b$, $x'+y_a$ are at most $n_1$; $w$ is at most $\alpha+H_b$, $\beta+H_a$ and $H_a+H_b$; $x'+t+y_a-n_1\le H_a$; $x+t'+y_b-n_1\le H_b$.

*Proof for type $0$.* Here $Y_a$ and $Y_b$ are disjoint from the four masks, and the masks $X$, $Z$ of $a$ meet those of $b$. Row $r_b$ is covered by $X_a$ and $Z_b$, $\varphi$ copies in all; row $r_a$ is covered by $Z_a$ and $X_b$, $\psi$ copies in all. Necessity: rounds with masks of $a$ and rounds with masks of $b$ are distinct; the $\varphi$ copies occupy distinct rounds, at most $\alpha$ of them in $A$ and at most $H_b$ in $B$; the same argument applies to $\psi$. Sufficiency: let $\delta$ rounds contain $X_aZ_a$ or $X_bZ_b$; call them double rounds, each covering both rows. Another $\varphi-\delta$ rounds contain only $X_a$ or $Z_b$, $\psi-\delta$ rounds contain only $Z_a$ or $X_b$, and the remaining $n_1-\varphi-\psi+\delta$ rounds are empty. Take an integer $\delta$ with

$$
\max(0,\ \varphi+\psi-n_1)\le\delta\le\min\bigl(\min(x,t)+\min(x',t'),\ H_a+H_b\bigr).
$$

It exists: $\varphi+\psi-n_1$ is at most the first term on the right by the first condition, and at most the second by the sum of the last two. Then take an integer $\kappa$ with

$$
\max(0,\ \delta-H_b,\ \delta-\beta)\le\kappa\le\min(\delta,\ H_a,\ \alpha),
$$

which exists because $\delta\le\varphi\le\alpha+H_b$, $\delta\le\psi\le\beta+H_a$, $\delta\le n_1$ and $\delta\le H_a+H_b$. Put $\kappa$ double rounds into $A$ and the others into $B$; fill the rest of $A$ first with rounds covering only row $r_b$, then with empty rounds, then with rounds covering only row $r_a$; everything left goes into $B$. If all $\varphi-\delta$ rounds covering only row $r_b$ are in $A$, then row $r_a$ is covered $\max(\kappa,\psi-\beta)\le H_a$ times in $A$ and row $r_b$ is covered $\delta-\kappa\le H_b$ times in $B$. Otherwise the two numbers are $\kappa$ and $\varphi-\alpha\le H_b$.

*Common method for types $1,2,3$.* Consider which of $Y_a,X_a,Z_a,X_b,Z_b$ meet in $A$. By Lemma 1 the meeting pairs are as follows; they form a path, and each pair consists of one mask of $a$ and one of $b$:

$$
\begin{aligned}
\text{type }1:&\quad Y_a - Z_b - X_a - X_b - Z_a,\\
\text{type }2:&\quad X_a - Z_b - Y_a - X_b - Z_a,\\
\text{type }3:&\quad Y_a - X_b - Z_a - Z_b - X_a .
\end{aligned}
$$

Number the rounds of $A$, place each kind of mask of $a$ from the first round on and each kind of $b$ from the last round back; so given numbers fit into $A$ if and only if, for every meeting pair, the two numbers add up to at most $\alpha$. In $B$ exchange $a$ and $b$ and replace $\alpha$ by $\beta$. Centre chairs are disjoint from these masks and impose nothing. It remains to choose how many copies of each mask go into $A$.

*Type $1$.* Row $r_a$ is covered by $Z_a$, $X_b$ and row $r_b$ by $X_a$, $Z_b$. Let $A$ contain $i$ copies of $X_a$ and $j$ of $Z_b$, and let $B$ contain $i'$ copies of $X_b$ and $j'$ of $Z_a$. The conditions are $0\le i\le x$, $0\le j\le t'$,

$$
j\le\alpha-y_a,\qquad i+j\le\alpha,\qquad \varphi-i-j\le\min(\beta,H_b),
$$

the same conditions for $i',j'$ (with $a$, $b$ exchanged), and $i+x'-i'\le\alpha$, $i'+x-i\le\beta$. Eliminating $j$ and $j'$ leaves $l\le i\le\min(x,\alpha)$, $l'\le i'\le\min(x',\beta)$, $x'-\alpha\le i'-i\le\beta-x$, where

$$
\begin{aligned}
l&=\max(0,\ \varphi-H_b-\alpha+y_a,\ x-H_b,\ \varphi-n_1+y_a,\ x-\beta),\\
l'&=\max(0,\ \psi-H_a-\beta+y_b,\ x'-H_a,\ \psi-n_1+y_b,\ x'-\alpha),
\end{aligned}
$$

together with the conditions $\varphi\le n_1$, $\varphi\le\alpha+H_b$, $\psi\le n_1$, $\psi\le\beta+H_a$, which do not contain $i,i'$. By the listed conditions no term of $l$ exceeds $x$, for example $\varphi-H_b-\alpha+y_a=x+(t'+y_a-\alpha-H_b)$; none exceeds $\alpha$, for example $\varphi-H_b-\alpha+y_a\le y_a$; and since $x+x'\le n_1$, none exceeds $n_1-x'$. In the same way $l'\le\min(x',\beta,n_1-x)$. Take $i=\max(l,\ l'-\beta+x)$ and $i'=\max(l',\ i+x'-\alpha)$. Check each condition: $i\le x$ by $l'\le\beta$, and $i\le\alpha$ by $l'\le n_1-x$; $i'\le x'$ by $i\le\alpha$, and $i'\le\beta$ by $i\le n_1-x'$, which follows from $l\le n_1-x'$, $l'\le\beta$ and $x+x'\le n_1$; $i'-i\le\beta-x$ by the choice of $i$ and $x+x'\le n_1$. Necessity: each condition says that meeting masks occupy distinct rounds, counted against the room in $A$ and $B$.

*Type $2$.* Row $r_a$ is covered by $Z_a$, $Y_b$, and $Y_b$ is not in $A$; row $r_b$ is covered by $Z_b$, $Y_a$, and $Y_a$ is not in $B$. The meeting pairs fall into two unrelated halves: one consists of $X_a$ and $Z_b$, where $Z_b$ also meets $Y_a$ and $X_a$ also meets $Y_b$; the other arises by exchanging $a$ and $b$. Consider the first half. Let $A$ contain $j$ copies of $Z_b$ and $i$ of $X_a$. The conditions are $0\le j\le t'$, $0\le i\le x$, $i+j\le\alpha$, $j+y_a\le\alpha$, $(x-i)+(t'-j)\le\beta$, $x-i+y_b\le\beta$, $t'-j\le H_b$. Eliminating $i$ leaves $x+t'\le n_1$, $y_b\le\beta$ and

$$
\max(0,\ t'-\beta,\ t'-H_b)\le j\le\min(t',\ \alpha-y_a,\ n_1-x-y_b).
$$

That no term on the left exceeds a term on the right is exactly the part of the type $2$ conditions belonging to this half; here $t'-\beta\le n_1-x-y_b$ follows from $x+t'\le n_1$ and $y_b\le\beta$.

*Type $3$.* Both rows are covered by $Z_a$ and $Z_b$. Let $A$ contain $j$ copies of $Z_a$ and $\kappa$ of $Z_b$. Write the conditions for each pair in $A$ and in $B$ and eliminate the numbers of $X_a$ and $X_b$ in $A$; what remains is $\varphi,\psi\le n_1$ and

$$
\begin{aligned}
\max(0,\ t-\beta,\ x'+t+y_a-n_1)&\le j\le\min(t,\alpha),\\
\max(0,\ t'-\beta)&\le\kappa\le\min(t',\ \alpha,\ n_1-x-y_b),\\
w-\min(\beta,H_b)&\le j+\kappa\le\min(\alpha,H_a).
\end{aligned}
$$

The first two intervals are not empty: $x'+t+y_a-n_1\le t$ by $x'+y_a\le n_1$, and it is at most $\alpha$ by $\psi\le n_1$ and $y_a\le\alpha$; $t'-\beta\le n_1-x-y_b$ by $\varphi\le n_1$ and $y_b\le\beta$. The sum $j+\kappa$ takes every integer value from the sum of the lower ends to the sum of the upper ends, so these only have to meet the third interval. The sum of the lower ends is at most $\min(\alpha,H_a)$: every sum containing $t-\beta$ or $t'-\beta$ is at most $w-\beta$, where $x'+y_a\le n_1$ is used; $w-\beta\le\alpha$ and $w-\beta\le H_a$ are listed; $x'+t+y_a-n_1$ alone is at most $\alpha$ as seen, and at most $H_a$ as listed. The number $w-\min(\beta,H_b)$ is at most the sum of the upper ends: if that sum contains $\alpha$, by $w\le n_1$ and $w\le\alpha+H_b$; if it is $t+t'$, clearly; if it is $t+(n_1-x-y_b)$, by $\varphi\le n_1$ and $y_b\le\beta$ for the term with $\beta$ and by the last listed condition for the term with $H_b$. The third interval is not empty by $w\le n_1$, $w\le\alpha+H_b$, $w\le\beta+H_a$, $w\le H_a+H_b$. Every step is an equivalent elimination, so the conditions are also necessary. This derivation is not formalized and is not counted as Lean-verified.

## S.10.11 Exactly Two Columns: The System and Integer Solutions {#sec-appendix-s-10-11}

**The system in case two.** Insert $\alpha=D_a-m_a$, $\beta=D_b-m_b$, $n_1=N-D_c$, $H_a=h_a$, $H_b=h_b$ in Lemma 9 and add Lemma 8. All conditions with upper bound $n_1$ are pairwise. The conditions that are not pairwise are $m_a,m_b\ge 0$, $m_a+m_b=D-N$, and

- $m_a\le z_a$; $m_a\le N-L(r_b)$ ($r_b\ne r_c$); $m_a\le N-E(r_b)-t_b-\mu_a(r_b)$; in type $1$ also $m_a\le N-E(r_b)-t_b-y_a$; exchanging $a$ and $b$ gives the upper bounds on $m_b$;
- free of $m_a,m_b$: in types $2$ and $3$, $x_a+y_b+t_b+D_a+D_c+E(r_b)\le 2N$ and its exchange $x_b+y_a+t_a+D_b+D_c+E(r_a)\le 2N$; in type $3$, $t_a+t_b+G+E(r_a)+E(r_b)\le 2N$.

No upper bound on $m_a$ is negative (pairwise), so this system has a solution if and only if the conditions free of $m_a,m_b$ hold and $D-N\le\Lambda_a+\Lambda_b$ for every upper bound $\Lambda_a$ on $m_a$ and every upper bound $\Lambda_b$ on $m_b$.

**The system in case one.** Here $\alpha=D_a$, $\beta=D_b$, $n_1=G$, $x=x_a-p$, $t=t_a-q$, $x'=x_b-p'$, $t'=t_b-q'$. The numbers subtracted in $H_a$ and $H_b$ are $q+p'$ and $p+q'$ in types $0$ and $1$, $q$ and $q'$ in type $2$, and $q+q'$ twice in type $3$. When this is inserted in Lemma 9, the variables cancel in many conditions, which are then pairwise; for example $\varphi\le\alpha+H_b$ in type $0$ becomes $x_a+t_b+E(r_b)\le N$. The remaining conditions are these, with $p,q,p',q'\ge 0$:

| Type | Lower bounds | Upper bounds |
| :--- | :--- | :--- |
| all | $p\ge x_a-G$, $q\ge t_a-G$, $p'\ge x_b-G$, $q'\ge t_b-G$; $p+q'\ge x_a+t_b-G$, $q+p'\ge t_a+x_b-G$ | for every row $r\ne r_a,r_b$: the total number of copies of those of $X_a,Z_a,X_b,Z_b$ that cover the row is $\le N-G-E(r)$ |
| $0$ | $p+p'\ge x_a+x_b-G$, $q+q'\ge t_a+t_b-G$ | $q+p'\le h_a$, $p+q'\le h_b$ |
| $1$ | $p+p'\ge x_a+x_b-G$, $q\ge t_a+y_b-G$, $q'\ge t_b+y_a-G$ | $q+p'\le h_a$, $p+q'\le h_b$; $p\le N-t_b-y_a-E(r_b)$, $p'\le N-t_a-y_b-E(r_a)$ |
| $2$ | $p\ge x_a+y_b-G$, $q\ge t_a+y_b-G$, $p'\ge x_b+y_a-G$, $q'\ge t_b+y_a-G$; $p\ge P_a$, $p'\ge P_b$ | $q\le h_a$, $q'\le h_b$ |
| $3$ | $q+q'\ge t_a+t_b-G$, $p\ge x_a+y_b-G$, $p'\ge x_b+y_a-G$; $p-q\ge P_a$, $p'-q'\ge P_b$ | $q+q'\le h_a$, $q+q'\le h_b$, $q+q'\le h_a+h_b-t_a-t_b$ |

where

$$
P_a=x_a+y_b+t_b+E(r_b)-D_b-N,\qquad P_b=x_b+y_a+t_a+E(r_a)-D_a-N .
$$

For example, $x+y_b+t'-H_b\le n_1$ in type $2$ is $(x_a-p)+y_b+(t_b-q')-(h_b-q')\le G$, that is, $p\ge P_a$; in the corresponding condition of type $3$, $H_b=h_b-q-q'$, which gives $p-q\ge P_a$. In type $3$, $w\le H_a+H_b$ is $t_a+t_b-q-q'\le h_a+h_b-2q-2q'$, which gives the last upper bound.

The numbers also have to satisfy $p\le x_a$, $q\le t_a$, $p'\le x_b$, $q'\le t_b$. These need not be written down: given a solution, replace $p$ by $\min(p,x_a)$ and the others likewise; the result is still a solution. Upper bounds are not affected. No lower bound on a single variable exceeds the corresponding write count, because $y_a,y_b\le G$, and $P_a\le x_a$ follows from $t_b+E(r_b)\le N$ (pairwise) and $y_b\le D_b$. For a lower bound on a sum of two, if one of them is replaced by its write count, use the lower bound $x_a-G$ or its analogue for the other. In $p-q\ge P_a$ of type $3$, if $p$ is replaced by $x_a$, use $q\le t_a$, $t_a+t_b+E(r_b)\le N$ (pairwise) and $y_b\le D_b$.

**Packing class $0$.** By Lemma 4, the $p,q,p',q',\xi,\zeta$ copies fit into $n_0$ rounds if and only if every set of pairwise meeting masks has at most $n_0$ copies and, in type $(1,2,3)$, also

$$
p+q+p'+q'+\xi+\zeta\le 2n_0 .\tag{W}
$$

A pairwise meeting set contains at most one of $X_a,Z_a$, one of $X_b,Z_b$ and one of $X_c,Z_c$. Since $n_0=N-G-D_c$ and $\xi=\max(0,x_c-D_c)$, and similarly for $\zeta$, the first family consists of upper bounds on a single variable or on one of $p+p'$, $p+q'$, $q+p'$, $q+q'$, of the form

$$
N-G-\gamma ,\qquad \gamma\in\{D_c,x_c,t_c\};
$$

those without these variables are pairwise. The upper bounds in (W) are $2N-2G-\gamma-\gamma'$ for all combinations of $\gamma\in\{D_c,x_c\}$ and $\gamma'\in\{D_c,t_c\}$.

Type $(1,2,3)$ occurs in $252$ of the $588$ positions: $d\ne 7$ in $588\cdot\frac67=504$ of them, and for fixed $r_a,r_b$ exactly four of the eight rows for $r_c$ make the types of the three pairs distinct with none equal to $0$.

**Theorem D (integrality for two columns, `manual derivation`).** For exactly two columns, $N$ rounds suffice if and only if the pairwise conditions hold and the system above (case one for $D\le N$, case two for $D>N$) has a real solution. So $N^*=\lceil\Phi\rceil$, where $\Phi$ is the fractional optimum: give every possible round made of units other than pinholes a non-negative real weight so that, for each unit, the weights of the rounds containing it add up to at least its write count; $\Phi$ is the least total weight.

*Proof.* By Lemmas 5, 8, 9 and 4, $N$ rounds suffice if and only if the system has an integer solution. In case two all upper bounds are integers, and if there is a real solution, then $m_a=\min(D-N,\Lambda)$ ($\Lambda$ the smallest upper bound on $m_a$) and $m_b=D-N-m_a$ is an integer solution. In case one put $\bar p=-p'$ and $\bar q=-q'$. Apart from (W), every condition bounds a single one of $p,q,\bar p,\bar q$ or the difference of two of them, with an integer right-hand side. The coefficient matrix of such a system is totally unimodular, so a real solution implies an integer one, and the linear function $p+q-\bar p-\bar q=p+q+p'+q'\ge 0$ attains its minimum over the solution set at an integer point. (W) only requires that this minimum is at most the integer $2n_0-\xi-\zeta$. So with (W) added, a real solution still implies an integer one.

Now consider $\Phi$. Clearly $N^*\ge\Phi$. Let $N=\lceil\Phi\rceil$. $\Phi$ is the optimum of a linear program with rational coefficients, so there are rational weights of total $N$ that meet the requirements; multiplying by a common denominator $M$ gives a schedule of $MN$ rounds for the requests in which every write count is multiplied by $M$. So the system multiplied by $M$ has an integer solution. All conditions are homogeneous in $(N,\text{write counts},\text{variables})$; dividing by $M$ gives a real solution of the original system, hence an integer one, and $N$ rounds suffice. This derivation is not formalized and is not counted as Lean-verified.

The same argument shows: for rational $N$ and non-negative rational write counts, the system together with the pairwise conditions has a real solution if and only if $\Phi\le N$. This is used in the next section.

## S.10.12 Exactly Two Columns: Reduction to Admissible Numbers {#sec-appendix-s-10-12}

**Certificates.** Without (W), the conditions of case one are difference constraints. Take $0,p,q,\bar p,\bar q$ as nodes and draw a constraint $v_j-v_i\le\omega$ as an arrow from $i$ to $j$. The upper bounds give the arrows $\bar p\to p$ for $p+p'$, $0\to p$ for $p$ alone, $\bar p\to 0$ for $p'$ alone, and so on; the lower bounds give arrows in the opposite direction, for example $p\to\bar p$ for $p+p'$, $p\to 0$ for $p$, and $0\to\bar p$ for $p'$; the lower bounds on the two differences in type $3$ are $p\to q$ (with $P_a$) and $\bar q\to\bar p$ (with $P_b$). A system of difference constraints has no solution if and only if the sum of $\omega$ is negative on some simple directed cycle; written out, this is some $S>kN$, where $S$ is an integer linear form in the write counts. The arrows contribute to $S$ and $k$ as follows.

| Arrow | Contribution to $S$ | Contribution to $k$ |
| :--- | :--- | :--- |
| lower bound $0$ | $0$ | $0$ |
| lower bound of the form $\cdots-G$ | the bound itself | $0$ |
| lower bounds $P_a$, $P_b$ | $P_a+N$, $P_b+N$ | $1$ |
| upper bound $N-G-\gamma$ ($\gamma$ may also be $E(r)$) | $G+\gamma$ | $1$ |
| upper bounds $h_a$, $h_b$ | $D_b+E(r_a)$, $D_a+E(r_b)$ | $1$ |
| upper bounds on $p$, $p'$ in type $1$ | $t_b+y_a+E(r_b)$, $t_a+y_b+E(r_a)$ | $1$ |
| upper bound $h_a+h_b-t_a-t_b$ in type $3$ | $G+t_a+t_b+E(r_a)+E(r_b)$ | $2$ |

If the other constraints have a solution, then by linear programming duality the minimum of $p+q-\bar p-\bar q$ is given by a flow with one unit leaving each of $p$ and $q$ and one unit entering each of $\bar p$ and $\bar q$. No cycle has a negative sum of $\omega$, so removing directed cycles does not make the result worse, and one may assume that the flow splits into two simple paths that together contain no directed cycle, one starting at $p$ and one at $q$, each ending at one of $\bar p$, $\bar q$. When (W) fails, the resulting $S$ is the sum of the contributions of the two paths plus $2G+\gamma+\gamma'$, and $k$ increases by $2$. The certificates of case two are $D-N\le\Lambda_a+\Lambda_b$ and the conditions free of $m_a,m_b$. The pairwise conditions are certificates with $k=1$. There are finitely many certificates in all, and they do not depend on the write counts.

**Lemma 10 (only admissible certificates matter, `manual derivation`).** For exactly two columns, $\Phi$ is the largest $S/k$ over the certificates with the following property: $S$ has no negative coefficient, and each round contributes at most $k$ to $S$. Moreover, if a certificate $S$ (with $k$) is coefficientwise at most the sum of certificates $S_1,S_2,\dots$, and $k$ is the sum of their $k_1,k_2,\dots$, then it can be left out of the list.

*Proof.* By duality, $\Phi$ is the maximum of finitely many linear functions, namely the vertices of the polyhedron "no negative coefficient, and the coefficients in each round add up to at most $1$". So the cone of non-negative write counts is divided into finitely many full-dimensional closed cones, on each of which $\Phi$ equals one of these functions, $\theta$. Take any such cone. $\theta$ is not equal to $D$, because a round with $C_a$ and $C_c$ contributes $2$ to $D$. Choose a rational point $\omega_0$ in the interior of the cone outside the finitely many hyperplanes $\theta=D$ and $\theta=S/k$ (for every certificate for which $S/k$ is not identically $\theta$). At $\omega_0$ we have $D\ne\Phi$, so the same case applies for all $N\le\Phi$ close enough to $\Phi$. By the end of the previous section, the system has no solution for $N<\Phi$ and has one for $N=\Phi$. There are finitely many certificates, so one of them is violated for a sequence of rational $N<\Phi$ tending to $\Phi$, that is, $S>kN$, while $S\le k\Phi$ for $N=\Phi$. Hence $k>0$ and $S(\omega_0)=k\Phi(\omega_0)$. Since $\omega_0$ avoids the hyperplanes, $S/k$ is identically $\theta$, so it has no negative coefficient and each round contributes at most $1$. This holds for every cone; and $S/k$ is a lower bound for $\Phi$ for every certificate with the property. So $\Phi$ is their maximum.

If $S\le S_1+S_2+\cdots$ and $k=k_1+k_2+\cdots$, then at $\omega_0$ and $N=\Phi$ each $S_i\le k_i\Phi$ while $S=k\Phi$, so every $S_i=k_i\Phi$, and any $S_i$ can replace $S$, because it is likewise identically $k_i\theta$. Each replacement lowers $k$, or keeps $k$ and gives a coefficientwise larger certificate, so this stops after finitely many steps. This derivation is not formalized and is not counted as Lean-verified.

So it only remains to show: apart from those that can be left out, all certificates without negative coefficients have the shape required by the rule. By S.10.1, together with the property that each round contributes at most $k$, they are then admissible numbers.

**Superfluous upper bounds.** In one column $X_a$ always meets $Z_b$ and $Z_a$ always meets $X_b$, so every single-variable upper bound from class $0$ with $\gamma=D_c$ is contained in a two-variable one. More generally, if a mask of $b$ can be added to the set formed by $X_a$ or $Z_a$ and a mask of $c$ that meets it, so that the set still pairwise meets, then the single-variable upper bound is contained in a two-variable one and can be left out. By Lemma 1:

- Type $0$: all single-variable upper bounds are superfluous. If $r_b\ne r_c$, $X_b$ can be added to $X_a$ and $Z_c$, and $Z_b$ to $Z_a$ and $X_c$; if $r_b=r_c$, add $Z_b$ and $X_b$ respectively. Further, $t(r_a\oplus r_c)=t(r_b\oplus r_c)$, so $X_b$ can be added when $X_a$ meets $X_c$, and $Z_b$ when $Z_a$ meets $Z_c$.
- Type $1$: the single-variable upper bounds on $p$ that come from packing class $0$ are superfluous (the bound $p\le N-t_b-y_a-E(r_b)$ in the table of the previous section stays). If $X_a$ meets $X_c$, then $t(r_a\oplus r_c)$ is $0$ or $1$ and $t(r_b\oplus r_c)$ is accordingly $1$ or $0$, so $X_b$ can be added; to $X_a$ and $Z_c$ one can add $X_b$ ($r_b\ne r_c$) or $Z_b$ ($r_b=r_c$). The same holds for $p'$.
- Type $3$: the single-variable upper bounds on $q$ are superfluous. $Z_a$ meets both $X_b$ and $Z_b$; $X_c$ meets $Z_b$ ($r_b\ne r_c$) or $X_b$ ($r_b=r_c$); $Z_c$ meets $X_b$ ($r_b\ne r_c$) or $Z_b$ ($r_b=r_c$). The same holds for $q'$. For the single-variable upper bounds on $p$: if $X_a$ meets $X_c$, then $t(r_a\oplus r_c)$ is $0$ or $1$ and $t(r_b\oplus r_c)$ is $3$ or $2$, so $r_b\ne r_c$ and $Z_b$ can be added; if $X_a$ meets $Z_c$ and $t(r_b\oplus r_c)$ is $0$ or $3$, $Z_b$ can be added as well. So of the bounds from packing only the one with $\gamma=t_c$ in type $(1,2,3)$ may remain. The same holds for $p'$.

Superfluous upper bounds are left out from now on. In type $0$ there are no arrows $0\to p$, $0\to q$, $\bar p\to 0$, $\bar q\to 0$. In type $3$ there are no arrows $0\to q$, $\bar q\to 0$, and for $0\to p$, $\bar p\to 0$ the term $\gamma$ is $E(r)$ of one row ($r$ in $r_a\oplus\{1,6\}$, respectively $r_a\oplus\{2,5\}$; it may equal $r_c$) or, in type $(1,2,3)$, $t_c$.

**Theorem E (the rule for exactly two columns, `manual derivation`).** For exactly two columns, $N^*$ is the largest of the write counts on the pinhole bits and the admissible numbers, rounded up, with $k\le 4$, coefficients at most $3$ on masks and at most $2$ on centre chairs, at most $k$ rows, and coefficient $1$ on every arm. If $d\notin\{3,4\}$ for the two foci sharing a column ($420$ of the $588$ positions), $k\le 3$ suffices.

*Proof.* By Theorem D and Lemma 10 it is enough to check the certificates kind by kind. The pairwise conditions have $k=1$, all coefficients equal to $1$, and their arms lie in one row.

**One: the certificates of case two.** They are sums of $D$, one term of the first line, from the upper bounds on $m_a$, and one of the second line, from the upper bounds on $m_b$; $k$ is $1$ plus the number of chosen terms that are not centre chairs:

$$
\begin{aligned}
&-z_a,\qquad L(r_b)\ (r_b\ne r_c),\qquad E(r_b)+t_b+\mu_a(r_b),\qquad E(r_b)+t_b+y_a\ (\text{type }1);\\
&-z_b,\qquad L(r_a)\ (r_a\ne r_c),\qquad E(r_a)+t_a+\mu_b(r_a),\qquad E(r_a)+t_a+y_b\ (\text{type }1).
\end{aligned}
$$

In addition there are the conditions free of $m_a,m_b$, with $k=2$. So $k\le 3$, the rows $r_a$ and $r_b$ are used at most once each, and centre chairs have coefficient at most $1$. The masks of $a$ occur in $D$ and in the two lines: $X_a$ at most once, $Z_a$ at most twice (once from each line), $Y_a$ at most twice; the same holds for $b$. The masks of $c$ occur in $D$ and in the two lines, at most three times.

**Two: case one, certificates without (W); coefficients.** Give $p,q$ height $1$, $0$ height $0$, and $\bar p,\bar q$ height $-1$. An upper bound raises the height by $2$ (two variables) or $1$ (one variable), a lower bound lowers it by $2$ or $1$, and $p\to q$ and $\bar q\to\bar p$ in type $3$ keep it. Let a simple cycle contain $\nu_2,\nu_1$ upper bounds on two variables and on one variable, and $\rho_2,\rho_1$ such lower bounds, in this order; then $2\nu_2+\nu_1=2\rho_2+\rho_1$. All single-variable arrows pass through $0$, so $\nu_1+\rho_1$ is $0$ or $2$, and

$$
(\nu_2+\nu_1)-(\rho_2+\rho_1)=\frac{\nu_1-\rho_1}{2} .
$$

$D_a$ has coefficient at most $1$ in the contribution of each upper bound, coefficient $-1$ in the lower bounds containing $-G$, and no positive coefficient in $P_a$, $P_b$; all two-variable lower bounds contain $-G$. So the coefficient of $D_a$ in $S$ is at most $(\nu_1-\rho_1)/2+\rho_1=(\nu_1+\rho_1)/2\le 1$. The same holds for $D_b$. These are the coefficients of $z_a$, $z_b$.

Now the masks. $x_a$ occurs only in lower-bound arrows leaving $p$, and a cycle leaves $p$ only once, so its coefficient is at most $1$; for $x_b$ consider the arrows entering $\bar p$. $t_a$ occurs at most once in the lower bounds leaving $q$; otherwise it occurs only in $\bar p\to 0$ of type $1$, in $0\to\bar p$ of type $2$ (with $P_b$), and in $h_a+h_b-t_a-t_b$ and $P_b$ of type $3$; the last two both leave $\bar q$, so only one of them can be used. So its coefficient is at most $2$. The coefficient of $Y_a$ is that of $D_a$ plus the number of times $y_a$ occurs on its own. It does so in $0\to\bar q$ and $0\to p$ of type $1$ and in $0\to\bar p$ and $0\to\bar q$ of type $2$, which all leave $0$, and in $0\to\bar p$ and $\bar q\to\bar p$ of type $3$, which both enter $\bar p$. In each type only one of them can be used, so the coefficient is at most $2$. For $t_b$ and $Y_b$ exchange $a$ and $b$; this reverses the arrows and exchanges $p$ with $\bar p$ and $q$ with $\bar q$.

*Rows.* A row $r\ne r_a,r_b$ occurs in one constraint only. $E(r_a)$ occurs in $\bar p\to q$ of type $0$; in $\bar p\to q$ and $\bar p\to 0$ of type $1$; in $0\to q$ and $0\to\bar p$ of type $2$; in $\bar q\to q$ and $\bar q\to\bar p$ of type $3$. In each type these arrows leave the same node, so only one can be used. The same holds for $E(r_b)$. Each $E(r)$ comes with an $N$ of its own, so every arm has coefficient $1$ and there are at most $k$ rows.

*$k$.* Type $0$ has no single-variable upper bounds, and at most one upper bound enters each of $p$, $q$, so $k\le 2$. In type $1$ there are at most three upper bounds: at most two entering $p$, $q$ and at most one entering $0$, so $k\le 3$. In type $2$ no arrow joins $p,\bar q$ to $q,\bar p$, and a cycle passes through $0$ at most once, so it lies in $\{0,p,\bar q\}$ or in $\{0,q,\bar p\}$. In the former, at most one upper bound enters $p$; only one arrow enters $0$, and it is either an upper bound for $\bar q$ or a lower bound for $p$, which may be $P_a$. So $k\le 2$, and likewise for the latter. In type $3$ there are still at most three upper bounds, one entering each of $p$, $q$, $0$, but $h_a+h_b-t_a-t_b$ adds $2$ to $k$, and $p\to q$ and $\bar q\to\bar p$ add $1$ each. Note that $p\to q$ and $\bar q\to q$ both enter $q$, and $\bar q\to\bar p$ and $\bar q\to q$ both leave $\bar q$. There are four cases.

- $h_a+h_b-t_a-t_b$ is used, as an arrow $\bar q\to q$. Then neither $p\to q$ nor $\bar q\to\bar p$ is used, and $k\le 2+1+1=4$; if $k=4$, the cycle contains $\bar p\to 0\to p$ and can only be $0\to p\to\bar q\to q\to\bar p\to 0$, with

$$
S=x_a+x_b+2t_a+2t_b+G+E(r_a)+E(r_b)+\gamma+\gamma' .
$$

- Both $p\to q$ and $\bar q\to\bar p$ are used. The latter already leaves $\bar q$, so $p$ is entered by $0\to p$; the former already enters $q$, so $\bar p$ is left by $\bar p\to 0$. The cycle is $0\to p\to q\to\bar q\to\bar p\to 0$, with $k=4$ and $S=x_a+x_b+2t_a+2t_b+y_a+y_b+E(r_a)+E(r_b)+\gamma+\gamma'$; coefficientwise this is at most the form above, so it can be left out.
- Exactly one of them is used. With $p\to q$, the arrow entering $q$ is not an upper bound, so there are at most two upper bounds and $k\le 3$; for $\bar q\to\bar p$ exchange $a$ and $b$.
- Neither is used. $k$ is the number of upper bounds, and $k\le 3$.

*Units of $c$.* Each $N$ brings each mask of $c$ at most once, so for $k\le 3$ the coefficients are at most $3$. $z_c$ comes only from $\gamma=D_c$, which occurs only in two-variable upper bounds; a cycle has at most two of these, so the coefficient is at most $2$. In the first form with $k=4$, the part belonging to $c$ is $E(r_a)$, $E(r_b)$, $\gamma$, $\gamma'$, where the last two come from $0\to p$ and $\bar p\to 0$ and do not contain $D_c$. In type $(1,2,3)$, $t(r_a\oplus r_c)$ and $t(r_b\oplus r_c)$ are $1$ and $2$, so the masks in $E(r_a)$, $E(r_b)$ are one $X_c$ and one $Y_c$, and every mask has coefficient at most $3$. Otherwise $\gamma=E(r)$ and $\gamma'=E(r')$ with $r\in r_a\oplus\{1,6\}=r_b\oplus\{2,5\}$ and $r'\in r_a\oplus\{2,5\}=r_b\oplus\{1,6\}$, while $r_c$ belongs to $r_a\oplus\{0,7\}$ or $r_b\oplus\{0,7\}$; so the masks covering $r$, $r'$ are one $X_c$ and one $Y_c$, and the coefficients are again at most $3$.

**Three: case one, certificates with (W).** Here the type is $(1,2,3)$, and $d$ has type $1$, $2$ or $3$. First determine which arrows the two paths can use.

(i) *No two-variable upper bound is used.* Suppose a path uses $\bar\sigma\to\pi$ with $\bar\sigma\in\{\bar p,\bar q\}$ and $\pi\in\{p,q\}$. The path is simple, $\pi$ is not its starting point and $\bar\sigma$ is not its end point, so the other path starts at $\pi$ and ends at $\bar\sigma$ and forms a directed cycle with $\bar\sigma\to\pi$, a contradiction.

(ii) *At most one single-variable upper bound is used, and only in the following ways.* Suppose a path uses $0\to\pi$. Then it starts at another node $\pi'$, and the other path starts at $\pi$. The other path does not pass through $0$, or there would be a cycle. Before reaching $0$ the first path does not pass through $\bar p$ or $\bar q$: if it passed through $\bar\sigma$, the other path from $\pi$ to $\bar\sigma$ would again close a cycle. It does not pass through $\pi$ either, so it begins with $\pi'\to 0\to\pi$ and does not use $\bar p\to 0$ or $\bar q\to 0$. So there must be two paths from $\pi$, avoiding $0$ and all upper bounds, to $\bar p$ and to $\bar q$ respectively. In type $1$, $p$ has $p\to\bar p$ and $p\to\bar q$, while $q$ has only $q\to\bar p$; in type $2$, $p$ leads only to $\bar q$ and $q$ only to $\bar p$; in type $3$ there is no $0\to q$, and $p$ has $p\to\bar q$ and $p\to\bar q\to\bar p$, while $p\to q$ would close a cycle with $q\to 0\to p$. So only $\pi=p$ in types $1$ and $3$ remains, and since $z_a$ and $z_b$ have no negative coefficients, $q\to 0$ can only be the bound $0$:

$$
\begin{aligned}
\text{type }1:&\quad S=2x_a+x_b+2t_b+y_a+E(r_b)+\gamma+\gamma',&\quad k&=3,\\
\text{type }3:&\quad S=2x_a+x_b+t_a+2t_b+y_a+D_b+E(r_a)+\gamma_p+\gamma+\gamma',&\quad k&=4 .
\end{aligned}
$$

Here $\gamma\in\{D_c,x_c\}$, $\gamma'\in\{D_c,t_c\}$, and $\gamma_p$ is the term belonging to $0\to p$. The cases with $\bar p\to 0$ or $\bar q\to 0$ arise by exchanging $a$ and $b$ and give the exchanged forms; the two kinds of single-variable upper bounds do not occur together.

(iii) *No upper bound is used.* Then $k$ is $2$ plus the number of times $P_a$ and $P_b$ are used. $P_a$ occurs only on the path starting at $p$: in type $3$ no arrow enters $p$, and in type $2$ it is $p\to 0$. $P_b$ occurs only on the path ending at $\bar p$. So each is used at most once, and $k\le 4$. Type $1$ has neither $P_a$ nor $P_b$, and $k=2$.

*In type $2$, certificates with both $P_a$ and $P_b$ can be left out.* Here both paths pass through $0$, and the contributions are $P_a$, $P_b$ and one single-variable lower bound each for $q$ and $q'$. If the lower bound for $q'$ is not $0$, its sum with $P_a$ is at most $x_a+t_b-G$ plus $y_a+y_b+t_b+E(r_b)-D_b-N$, and the latter is at most $0$, because row $r_b$ is covered by $Y_a$ and $Z_b$, so that $y_a+t_b+E(r_b)\le N$ is pairwise, and $y_b\le D_b$; so this certificate is contained in the sum of the one using $p\to\bar q$ and a pairwise condition. The same holds if the lower bound for $q$ is not $0$. If both are $0$, (W) becomes $P_a+P_b\le 2n_0-\xi-\zeta$, which is the sum of two certificates without (W): if $t(r_a\oplus r_c)=1$ and $t(r_b\oplus r_c)=3$, then $X_a,Z_b,X_c$ pairwise meet and $X_b,Z_c$ meet, so the conditions of class $0$ contain $p+q'+\xi\le n_0$ and $p'+\zeta\le n_0$; combine these with $p\ge P_a$ and $p'\ge P_b$. If the two types are exchanged, exchange $a$ and $b$. So $k\le 3$ in type $2$.

*Coefficients in (iii).* $2G$ gives $D_a$ the coefficient $2$, and $D_a$ has no positive coefficient in the contributions of lower bounds, so the coefficients of $z_a$, $z_b$ are at most $2$. Every $y_a$ that occurs on its own comes with $-G$ or $-D_a$ in the same lower bound, so the coefficient of $Y_a$ is at most $2$, and likewise for $Y_b$. No arrow enters $p$ and none leaves $\bar p$, so the coefficients of $x_a$, $x_b$ are at most $1$. The sources of $t_a$ are the lower bounds leaving $q$ and $P_b$. In type $1$, $q$ is left only once and there is no $P_b$; in type $2$, $q$ is left once and $P_b$ is used at most once. In type $3$ without $p\to q$, $q$ is left once and $P_b$ is used at most once. If $p\to q$ is used, $S$ contains $P_a$, and since $z_b$ has no negative coefficient, at most one of the other lower bounds contains $-G$; the lower bounds leaving $q$ that contain $t_a$ all contain $-G$, so together they are used at most once, and with $P_b$ this makes at most two. So the coefficient of $t_a$ is at most $2$, and likewise for $t_b$. Arms come only from $E(r_b)$ in $P_a$ and $E(r_a)$ in $P_b$, so there are at most $k$ rows and the coefficients are $1$.

*Units of $c$ in (ii) and (iii).* $z_c$ comes only from $\gamma,\gamma'$, so its coefficient is at most $2$ ($\gamma_p$ is never $D_c$). For $k=3$ each mask occurs at most three times. $k=4$ occurs only in type $3$, where $t(r_a\oplus r_c)$ and $t(r_b\oplus r_c)$ are $1$ and $2$. In (iii) the masks in $E(r_a)$, $E(r_b)$ are one $X_c$ and one $Y_c$, and $\gamma,\gamma'$ contain $Y_c$ at most twice and each of $X_c$, $Z_c$ at most once, so the coefficients are at most $3$. In (ii) there are also $E(r_a)$ and $\gamma_p$, where $\gamma_p$ is $t_c$ or $E(r)$ of a row $r\in r_a\oplus\{1,6\}$. $X_c$ occurs at most three times, and $Z_c$, which does not occur in $E(r_a)$, at most twice. If $E(r_a)$ contains $Y_c$, then $r_a\oplus r_c\in\{2,5\}$ and $r\oplus r_c\in\{3,4\}$, so $\gamma_p$ contains $Z_c$; so $Y_c$ occurs at most three times. In (ii) the coefficients of the units of $a$ and $b$ can be read off the two forms and are at most $2$; row $r_a$ (or $r_b$) and the row of $\gamma_p$ are different. The exchanged cases are the same.

So every certificate that is needed has the shape required by the rule. In types $0,1,2$ we have $k\le 3$, and these are exactly the positions with $d\notin\{3,4\}$; each of the seven non-zero values of $d$ accounts for $588/7=84$ positions, $420$ in all. This derivation is not formalized and is not counted as Lean-verified.

## S.10.13 Summary and What Remains `NUM` {#sec-appendix-s-10-13}

**The rule for all relative positions (`manual derivation`).** For three distinct foci with writes only and any number of writes on each unit, in all $1953$ relative positions, the least number of rounds is the largest of the write counts on the pinhole bits and all admissible numbers, rounded up; here $k\le 4$, coefficients are at most $3$ on masks and at most $2$ on centre chairs, and at most $k$ rows are used. Moreover:

- if the three foci share a column ($21$ positions), or the three columns are distinct and the three pinholes lie in one row, $k\le 2$ suffices;
- if exactly two columns occur and $d\notin\{3,4\}$ for the two foci sharing a column ($420$ positions), $k\le 3$ suffices.

The lower bound is the count round by round in S.10.1; the upper bound combines Lemma 2 with Theorem A ($21$ positions), Theorem C ($1344$) and Theorem E ($588$). The least number of rounds is also the fractional optimum (pinhole writes included) rounded up: no admissible number and no write count on a pinhole bit exceeds the fractional optimum, because each of them gives a set of dual weights. This derivation is not formalized and is not counted as Lean-verified.

**The mask formula in one column (`manual derivation`).** If the three foci share a column, then $N^*=\max(A,\lceil B/2\rceil)$ for all $39$ units, where $A$ is the largest total write count of a set of pairwise meeting units and $B$ is the same for sets that merely contain no three pairwise disjoint units. The units served in one round are pairwise disjoint, so both numbers are lower bounds. The numbers of Theorem A with $k=1$ are totals of sets of pairwise meeting units; in those that are halved all coefficients are $1$ and each round contributes at most $2$, that is, they contain no three pairwise disjoint units. So none of them exceeds the formula. This derivation is not formalized and is not counted as Lean-verified.

**What this page does not prove (`NUM`).** The following still rests on the finite computations described in the main text:

- that $k=4$ is really needed in the other cases, among them the $168$ positions with exactly two columns and $d\in\{3,4\}$ for the two foci sharing a column;
- the numbers of terms when the rule is written out term by term, and that the lists cannot be shortened;
- that for foci not all in one column the least number of rounds for masks and centre chairs (pinholes may be added) is given by $\max(A,\lceil B/2\rceil)$.

**Numerical checks (`NUM`).** The proof does not depend on the following computations. Independently written programs found the exact least number of rounds directly on `64`-bit sets and compared it with the rule, without finding a discrepancy: in one column, all non-zero cases with each of the nine masks written $0$ to $2$ times, `413,322` instances; for three distinct columns, `806,219` random instances covering all $1344$ positions; for exactly two columns, `470,400` random instances covering all $588$ positions. The cycles and pairs of paths of S.10.12 were also listed by a program for the $32$ row patterns that remain after normalisation, and all of them obey the bounds proved; on `96,000` random instances the certificates with the property of Lemma 10 were compared with a direct search for integer solutions of the conditions in Lemmas 4, 8 and 9, and the two always gave the same least number of rounds.
