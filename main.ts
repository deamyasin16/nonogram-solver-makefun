// Nonogram solver: divide and concur on two replicas of every cell (a row copy and a column copy).
// Each line is projected onto its best arrangement by a slack DP (the shift of each block), the replicas are
// then moved toward the projection of the crossing line. Work is bounded by an iteration count, never the clock.
f=require("fs");I=0
for(d of f.readdirSync("/input")){
L=f.readFileSync(`/input/${d}/puzzle.txt`,"utf8").split`\n`.map(l=>l.split` `.map(Number));[W,H]=L[0];M=H+W
// X[l][p]: line l's copy of the cell it shares with line p (rows are lines 0..H-1, columns H..M-1); P: projections
X=L.map(_=>Array(M).fill(0));P=X.map(r=>[...r])
for(D=T=2000;D&&T--;){I++
for(l=0;l<M;l++){C=L[l+1];[o,n]=l<H?[H,W]:[0,H]
a=n+1;for(c of C)a-=c+1
S=[e=0];for(;e<n;)S[e+1]=S[e]+X[o+e][l]-1,P[l][o+e++]=0
F=[Array(a+1).fill(b=0)]
for(j=0;c=C[j];b+=c+1){G=F[++j]=[];m=-1/0;for(s=0;s<=a;s++)G[s]=m=Math.max(m,F[j-1][s]+S[b+s+c]-S[b+s])}
for(s=a;j;)if(F[j][s]==F[j][s-1])s--;else for(b-=(c=C[--j])+1,e=c;e--;)P[l][o+b+s+e]=1}
D=0;X=X.map((r,a)=>r.map((v,b)=>(D|=P[a][b]^P[b][a],(3*v-X[b][a])/4+P[a][b])))}
f.mkdirSync(`/output/${d}`)
f.writeFileSync(`/output/${d}/solution.txt`,P.slice(0,H).map(r=>r.slice(H).map(v=>".#"[v]).join``).join`\n`)}
