# Pieni kielimalli Kalevalasta: merkkitason GRU. python opeta.py <teksti> <ulos.npz> [epookit]
import sys,re,time,numpy as np,jax,jax.numpy as jnp,optax
t=open(sys.argv[1],encoding='latin-1').read();a=t.index('  Ensimmäinen runo');b=t.index('End of the Project Gutenberg');t=t[a:b]
R=[]
for l in t.split('\n'):
    l=l.strip().lower()
    if re.fullmatch(r'[a-zäöå]+ runo',l) or not l:
        if R and R[-1]!='':R.append('')
        continue
    l=re.sub(r'[»"”“«_\(\)\[\]0-9]','',l).replace('--','-').replace(' -','').strip();R.append(l)
t='\n'.join(R);t=re.sub(r'[^a-zäö \',.!?;:\-\n]','',t);V=sorted(set(t));print(len(t),len(R),''.join(V).encode());ix={c:i for i,c in enumerate(V)}
d=np.array([ix[c] for c in t],np.int32);n=len(d);nv=len(V);val=d[-16000:];tr=d[:-16000]
H=256;E=28;B=48;T=128;EP=int(sys.argv[3]) if len(sys.argv)>3 else 30
k=jax.random.PRNGKey(0);ks=jax.random.split(k,8);gl=lambda k,s:jax.random.normal(k,s)/np.sqrt(s[0])
p={'e':jax.random.normal(ks[0],(nv,E))*.3,'W':gl(ks[1],(E,3*H)),'U':jnp.concatenate([jnp.linalg.qr(jax.random.normal(q,(H,H)))[0] for q in jax.random.split(ks[2],3)],1),'b':jnp.zeros(3*H),'o':gl(ks[3],(H,nv)),'c':jnp.zeros(nv)}
def step(p,h,x):
    # r,z,n: laskettu niin, että JS:ssä riittää yksi matriisitulo syötteestä ja yksi tilasta
    a=x@p['W']+p['b'];u=h@p['U'];r=jax.nn.sigmoid(a[...,:H]+u[...,:H]);z=jax.nn.sigmoid(a[...,H:2*H]+u[...,H:2*H]);n=jnp.tanh(a[...,2*H:]+r*u[...,2*H:]);return (1-z)*n+z*h
def f(p,h,x,key,dr):
    e=p['e'][x]
    if dr:
        k1,k2=jax.random.split(key);e=e*jax.random.bernoulli(k1,.9,(e.shape[0],1,E))/.9
    def s(h,x):h=step(p,h,x);return h,h
    h,y=jax.lax.scan(s,h,e.swapaxes(0,1));y=y.swapaxes(0,1)
    if dr:y=y*jax.random.bernoulli(k2,.65,(y.shape[0],1,H))/.65
    return h,y@p['o']+p['c']
def loss(p,h,x,y,key,dr=True):
    h,l=f(p,h,x,key,dr);return optax.softmax_cross_entropy_with_integer_labels(l,y).mean(),h
S=(len(tr)-1)//(B*T);N=S*EP;lr=optax.warmup_cosine_decay_schedule(3e-4,3e-3,200,N,1e-4);op=optax.chain(optax.clip_by_global_norm(1.),optax.adamw(lr,weight_decay=.02));st=op.init(p)
@jax.jit
def up(p,st,h,x,y,key):
    (l,h),g=jax.value_and_grad(loss,has_aux=True)(p,h,x,y,key);u,st=op.update(g,st,p);return optax.apply_updates(p,u),st,h,l
ev=jax.jit(lambda p,x,y:loss(p,jnp.zeros((x.shape[0],H)),x,y,None,False)[0])
vx=jnp.array(val[:-1][:15872].reshape(31,512));vy=jnp.array(val[1:][:15872].reshape(31,512));t0=time.time();best=9;key=jax.random.PRNGKey(1)
for ep in range(EP):
    off=np.random.RandomState(ep).randint(0,T);q=tr[off:];L=(len(q)-1)//B;x=q[:L*B].reshape(B,L);y=q[1:L*B+1].reshape(B,L);h=jnp.zeros((B,H));s=0;m=0
    for i in range(0,L-T,T):
        key,k2=jax.random.split(key);p,st,h,l=up(p,st,h,jnp.array(x[:,i:i+T]),jnp.array(y[:,i:i+T]),k2);s+=float(l);m+=1
    v=float(ev(p,vx,vy));print(ep,round(s/m,3),round(v,3),round(time.time()-t0),flush=True)
    if v<best:best=v;np.savez(sys.argv[2],V=''.join(V),**{k:np.array(z) for k,z in p.items()})
