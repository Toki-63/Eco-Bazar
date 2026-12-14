import struct, zlib, json, sys

class R:
    def __init__(s,b): s.b=b; s.p=0
    def byte(s): v=s.b[s.p]; s.p+=1; return v
    def varuint(s):
        r=0; sh=0
        while True:
            c=s.byte(); r|=(c&127)<<sh; sh+=7
            if not c&128: break
        return r
    def varint(s):
        v=s.varuint()
        return -((v+1)>>1) if v&1 else v>>1
    def cstr(s):
        e=s.b.index(0,s.p); v=s.b[s.p:e].decode('utf8','replace'); s.p=e+1; return v
    def float(s):
        c=s.byte()
        if c==0: return 0.0
        bits=c|(s.byte()<<8)|(s.byte()<<16)|(s.byte()<<24)
        bits=((bits<<23)|(bits>>9))&0xffffffff
        return struct.unpack('<f',struct.pack('<I',bits))[0]

def parse_schema(b):
    r=R(b); n=r.varuint(); defs=[]
    for _ in range(n):
        name=r.cstr(); kind=r.byte(); fc=r.varuint(); fields=[]
        for _ in range(fc):
            fn=r.cstr(); t=r.varint(); arr=r.byte(); val=r.varuint()
            fields.append((fn,t,arr,val))
        defs.append(dict(name=name,kind=kind,fields=fields))
    return defs

BUILTIN={-1:'bool',-2:'byte',-3:'int',-4:'uint',-5:'float',-6:'string',-7:'int64',-8:'uint64'}

def read_val(r,t,defs):
    if t<0:
        k=BUILTIN[t]
        if k=='bool': return bool(r.byte())
        if k=='byte': return r.byte()
        if k=='int': return r.varint()
        if k=='uint': return r.varuint()
        if k=='float': return r.float()
        if k=='string': return r.cstr()
        if k in('int64','uint64'): return r.varuint() if k=='uint64' else r.varint()
    d=defs[t]
    if d['kind']==0:
        v=r.varuint()
        for f in d['fields']:
            if f[3]==v: return f[0]
        return v
    if d['kind']==1:
        o={}
        for fn,ft,arr,_ in d['fields']:
            o[fn]=read_arr(r,ft,defs) if arr else read_val(r,ft,defs)
        return o
    o={}
    while True:
        fid=r.varuint()
        if fid==0: break
        f=next(f for f in d['fields'] if f[3]==fid)
        o[f[0]]=read_arr(r,f[1],defs) if f[2] else read_val(r,f[1],defs)
    return o

def read_arr(r,t,defs):
    n=r.varuint()
    if t==-2 : # byte array
        v=r.b[r.p:r.p+n]; r.p+=n; return bytes(v)
    return [read_val(r,t,defs) for _ in range(n)]

def load(path):
    d=open(path,'rb').read()
    assert d[:8]==b'fig-kiwi'
    p=12; chunks=[]
    while p<len(d):
        l=struct.unpack('<I',d[p:p+4])[0]; p+=4; chunks.append(d[p:p+l]); p+=l
    out=[open(path.rsplit('/',1)[0]+'/schema.bin','rb').read(), open(path.rsplit('/',1)[0]+'/data.bin','rb').read()]
    defs=parse_schema(out[0])
    root=next(i for i,x in enumerate(defs) if x['name']=='Message')
    return read_val(R(out[1]),root,defs)

if __name__=='__main__':
    m=load(sys.argv[1])
    json.dump(m,open(sys.argv[2],'w'),default=lambda o:o.hex() if isinstance(o,bytes) else str(o))
    print(m.keys(), len(m.get('nodeChanges',[])))
