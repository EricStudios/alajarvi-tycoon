# mallit -> silma.bin: {json}\n + binääri. painot int8 kanavittain
import tflite,json,numpy as np,sys,struct,urllib.request,os
N={v:k for k,v in vars(tflite.BuiltinOperator).items() if isinstance(v,int)}
BIN=bytearray();OUT={}
def pane(a,t):
    while len(BIN)%4:BIN.append(0)
    o=len(BIN);BIN.extend(a.astype(t).tobytes());return o
def kvant(w,ax):  # symmetrinen int8 kanavittain
    m=np.abs(w).max(axis=tuple(i for i in range(w.ndim) if i!=ax));m[m==0]=1;s=(m/127).astype(np.float32);sh=[1]*w.ndim;sh[ax]=-1
    q=np.clip(np.round(w/s.reshape(sh)),-127,127);return[pane(q,np.int8),pane(s,np.float32),list(w.shape)]
def lue(p):
    b=open(p,'rb').read();m=tflite.Model.GetRootAsModel(b,0);g=m.Subgraphs(0);V={};T={}
    TY={0:np.float32,1:np.float16,2:np.int32,3:np.uint8,9:np.int8}
    for i in range(g.TensorsLength()):
        t=g.Tensors(i);d=m.Buffers(t.Buffer()).DataAsNumpy();sh=[int(x) for x in (t.ShapeAsNumpy() if t.ShapeLength() else [])];T[i]=sh
        if not isinstance(d,int) and d is not None and len(d):V[i]=np.frombuffer(bytes(d),TY[t.Type()]).reshape(sh).astype(np.float32 if t.Type()<2 else TY[t.Type()])
    ops=[]
    def opt(o,c):
        x=c();x.Init(o.BuiltinOptions().Bytes,o.BuiltinOptions().Pos);return x
    for i in range(g.OperatorsLength()):
        o=g.Operators(i);c=m.OperatorCodes(o.OpcodeIndex());k=N[max(c.BuiltinCode(),c.DeprecatedBuiltinCode())];I=[int(o.Inputs(j)) for j in range(o.InputsLength())];U=int(o.Outputs(0));S=T[U]
        if k=='DEQUANTIZE':V[U]=V[I[0]];continue
        r={'k':k,'i':[x for x in I if x not in V and x>=0],'u':U,'s':S[1:]}
        if k=='CONV_2D':
            q=opt(o,tflite.Conv2DOptions);r.update(w=kvant(V[I[1]],0),b=pane(V[I[2]],np.float32),st=q.StrideW(),p=q.Padding(),a=q.FusedActivationFunction())
        elif k=='DEPTHWISE_CONV_2D':
            q=opt(o,tflite.DepthwiseConv2DOptions);assert q.DepthMultiplier()==1;r.update(w=kvant(V[I[1]],3),b=pane(V[I[2]],np.float32),st=q.StrideW(),p=q.Padding(),a=q.FusedActivationFunction())
        elif k=='PRELU':r['al']=pane(V[I[1]].reshape(-1),np.float32);assert V[I[1]].size==S[-1]
        elif k=='PAD':r['pd']=V[I[1]].tolist()[1:]
        elif k=='ADD' and len(r['i'])==1:c=V[[x for x in I if x in V][0]];r.update(k='LISAA',m=pane(c.reshape(-1),np.float32),n=int(c.size),a=opt(o,tflite.AddOptions).FusedActivationFunction())
        elif k=='ADD':r['a']=opt(o,tflite.AddOptions).FusedActivationFunction()
        elif k=='MAX_POOL_2D':q=opt(o,tflite.Pool2DOptions);r.update(f=q.FilterWidth(),st=q.StrideW());assert q.FilterWidth()==q.StrideW()==2,(q.FilterWidth(),q.StrideW())
        elif k=='RESIZE_BILINEAR':q=opt(o,tflite.ResizeBilinearOptions);r.update(ac=int(q.AlignCorners()),hp=int(q.HalfPixelCenters()))
        elif k=='FULLY_CONNECTED':r.update(w=kvant(V[I[1]],0),b=pane(V[I[2]],np.float32),a=opt(o,tflite.FullyConnectedOptions).FusedActivationFunction())
        elif k=='CONCATENATION':r['ax']=opt(o,tflite.ConcatenationOptions).Axis()
        elif k=='MUL':r['m']=pane(V[[x for x in I if x in V][0]].reshape(-1),np.float32);r['n']=int(V[[x for x in I if x in V][0]].size)
        elif k=='RESIZE_NEAREST_NEIGHBOR':q=opt(o,tflite.ResizeNearestNeighborOptions);r.update(ac=int(q.AlignCorners()),hp=int(q.HalfPixelCenters()))
        elif k not in('RELU','RELU6','RESHAPE','MEAN','LOGISTIC'):raise Exception(k)
        ops.append(r)
    return{'in':int(g.Inputs(0)),'s':T[int(g.Inputs(0))][1:],'out':[int(g.Outputs(j)) for j in range(g.OutputsLength())],'ops':ops}
OUT['kasvo']=lue('blaze_face_short_range.tflite');OUT['kammen']=lue('kasi/hand_detector.tflite');OUT['sormet']=lue('kasi/hand_landmarks_detector.tflite')
OUT['esine']=lue('ssd_mobilenet_v2.tflite')
h=json.dumps(OUT,separators=(',',':')).encode();h+=b' '*(-(len(h)+4)%4);open('silma.bin','wb').write(struct.pack('<I',len(h))+h+bytes(BIN));print('koko',(len(h)+len(BIN))//1000,'kt',{k:len(v['ops']) for k,v in OUT.items()})
for k in OUT:print(k,[(o['k'],o.get('pd'),o.get('hp'),o.get('ax'),o.get('a')) for o in OUT[k]['ops'] if o['k'] in('PAD','RESIZE_BILINEAR','CONCATENATION')][:14],OUT[k]['out'],{o.get('a') for o in OUT[k]['ops']},{o.get('p') for o in OUT[k]['ops']})
