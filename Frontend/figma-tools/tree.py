import json, collections
m=json.load(open('figsrc/canvas.json'))
nodes=m['nodeChanges']
def gid(g): return f"{g['sessionID']}:{g['localID']}" if g else None
N={}
for n in nodes:
    N[gid(n['guid'])]=n
kids=collections.defaultdict(list)
for k,n in N.items():
    pi=n.get('parentIndex')
    if pi: kids[gid(pi['guid'])].append((pi.get('position',''),k))
for k in kids: kids[k].sort()
def children(k): return [c for _,c in kids[k]]
