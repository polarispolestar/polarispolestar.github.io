"""Train the tiny denoising network for the blog post, on simple drawn clothes. Writes net.js."""
import numpy as np, base64, sys, time
r=np.random.default_rng(3); S=28; Y,X=np.mgrid[0:S,0:S]+.5
def poly(pts):
    m=np.zeros((S,S),bool); p=np.array(pts,float); q=np.roll(p,1,0)
    for (a,b),(c,d) in zip(p,q):
        with np.errstate(divide="ignore",invalid="ignore"): h=((b>Y)!=(d>Y))&(X<(c-a)*(Y-b)/(d-b)+a)
        m^=h
    return m
def item(k,j=1.):
    u=lambda s:r.uniform(-s,s)*j; c=14+u(1); v=.8+u(.18); im=np.zeros((S,S))
    if k==0: # shirt
        w=6+u(1.2);t=5+u(1);b=23+u(1.5);l=9+u(3);im[poly([(c-3,t),(c+3,t),(c+w,t+1),(c+w+5,t+l),(c+w+1.5,t+l+1.5),(c+w,t+6),(c+w,b),(c-w,b),(c-w,t+6),(c-w-1.5,t+l+1.5),(c-w-5,t+l),(c-w,t+1)])]=v; im[poly([(c-2,t-1),(c+2,t-1),(c,t+3)])]*=.25
    if k==1: # trousers
        w=5+u(1);t=4+u(1);b=25+u(1);im[poly([(c-w,t),(c+w,t),(c+w+1,b),(c+1.7,b),(c,t+8),(c-1.7,b),(c-w-1,b)])]=v
    if k==2: # shoe
        t=11+u(1.5);b=20+u(1);im[poly([(4+u(1),t),(10,t-1),(13,t+3),(20,t+5),(25+u(1),b-2),(25,b),(4,b)])]=v; im[poly([(3.5,b-1.2),(25.5,b-1.2),(25.5,b+1),(3.5,b+1)])]=v*.5
    if k==3: # bag
        w=8.5+u(1.5);t=12+u(1);b=23+u(1.5);m=poly([(c-w,t),(c+w,t),(c+w+1,b),(c-w-1,b)]);im[m]=v;d=np.hypot((X-c)/(w*.62),(Y-t)/(7+u(1)));im[(d<1)&(d>.74)&(Y<t)]=v*.8
    if k==4: # dress
        w=3.6+u(.6);t=4+u(1);b=25+u(1);im[poly([(c-w,t),(c-1.5,t+2),(c+1.5,t+2),(c+w,t),(c+w-.3,t+8),(c+w+4+u(1),b),(c-w-4,b),(c-w+.3,t+8)])]=v
    p=np.pad(im,1,mode="edge"); return .6*im+.1*(p[:-2,1:-1]+p[2:,1:-1]+p[1:-1,:-2]+p[1:-1,2:])
D=np.stack([item(i%5) for i in range(5000)]).reshape(-1,784).astype("f")
n=[784,48,16,48,784]; W=[r.normal(0,(2/(a+b))**.5,(a,b)).astype("f") for a,b in zip(n,n[1:])]; B=[np.zeros(b,"f") for b in n[1:]]; B[3]-=1.5
f=[lambda x:np.maximum(x,0),np.tanh,lambda x:np.maximum(x,0),lambda x:1/(1+np.exp(-x))]
g=[lambda a:(a>0),lambda a:1-a*a,lambda a:(a>0),lambda a:a*(1-a)]
P=W+B; M=[np.zeros_like(p) for p in P]; V=[np.zeros_like(p) for p in P]; T0=time.time(); step=0
def run(x):
    a=[x]
    for w,b,h in zip(W,B,f): a.append(h(a[-1]@w+b))
    return a
while time.time()-T0<45:
    i=r.integers(0,4800,128); y=D[i]; s=r.uniform(0,.8,(128,1)); x=np.clip(y+s*r.normal(0,1,y.shape),0,1).astype("f")
    a=run(x); d=(a[4]-y)/128*2; G=[0]*8
    for l in (3,2,1,0):
        if l<3: d=d@W[l+1].T*g[l](a[l+1])  # sigmoid + squared error, without the vanishing factor
        G[l]=a[l].T@d; G[l+4]=d.sum(0)
    step+=1; lr=.002*(1-.8*min(1,(time.time()-T0)/45))
    for p,q,m,v in zip(P,G,M,V): m+=.1*(q-m); v+=.001*(q*q-v); p-=(lr*(m/(1-.9**step))/(np.sqrt(v/(1-.999**step))+1e-7)).astype("f")
t=D[4800:]; x=np.clip(t+.5*r.normal(0,1,t.shape),0,1).astype("f")
Q=[np.abs(w).max()/127 for w in W]; q8=[np.round(w/s).astype("i1") for w,s in zip(W,Q)]
for w,q,s in zip(W,q8,Q): w[:]=q*s
o=run(x)[4]; print(step,"steps; error noisy",((x-t)**2).mean().round(4),"-> cleaned",((o-t)**2).mean().round(4))
e=lambda a:base64.b64encode(a.tobytes()).decode()
show=[item(k,0) for k in (0,1,2,3,4)]
open(sys.argv[1],"w",newline="\n").write("// A tiny network trained by train.py on simple drawn clothes, and the five drawings.\nconst NET = "+repr({"size":n,"scale":[float(q) for q in Q],"w":[e(q) for q in q8],"b":[e(b.astype("<f4")) for b in B]}).replace("'",'"')+";\nconst CLOTHES = "+repr([e(np.round(s*255).astype("u1")) for s in show]).replace("'",'"')+";\n")
