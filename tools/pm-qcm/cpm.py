def cpm(d,p):
    order=[];seen=set()
    def visit(a):
        if a in seen: return
        for x in p[a]: visit(x)
        seen.add(a);order.append(a)
    for a in d: visit(a)
    ES={};EF={}
    for a in order: ES[a]=max([EF[x] for x in p[a]],default=0);EF[a]=ES[a]+d[a]
    T=max(EF.values());succ={a:[b for b in d if a in p[b]] for a in d}
    LF={};LS={}
    for a in reversed(order): LF[a]=min([LS[b] for b in succ[a]],default=T);LS[a]=LF[a]-d[a]
    TF={a:LS[a]-ES[a] for a in d}
    FF={a:min([ES[b] for b in succ[a]],default=T)-EF[a] for a in d}
    crit=[a for a in order if TF[a]==0]
    return dict(ES=ES,EF=EF,LS=LS,LF=LF,TF=TF,FF=FF,T=T,crit=crit)
if __name__=='__main__':
    nets={'N1':(dict(A=3,B=5,C=2,D=4,E=3),dict(A=[],B=[],C=['A'],D=['A','B'],E=['C','D'])),
          'N2':(dict(A=4,B=2,C=6,D=3,E=1),dict(A=[],B=['A'],C=['A'],D=['B'],E=['C','D'])),
          'N3':(dict(A=2,B=7,C=4,D=3,E=5),dict(A=[],B=[],C=['A'],D=['B','C'],E=['C']))}
    for k,(d,p) in nets.items(): print(k,cpm(d,p))
