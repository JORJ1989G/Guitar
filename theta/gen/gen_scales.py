# Fretboard Explorer 3D — scale library generator
# Copyright (c) 2026 Jack Orville Rose Jr. All rights reserved.
import re, json
from itertools import combinations
MAJ=[0,2,4,5,7,9,11]
def tok_pc(t):
    m=re.match(r'^(bb|b|##|#)?(\d+)$',t);acc={'bb':-2,'b':-1,'#':1,'##':2}.get(m.group(1),0);d=int(m.group(2))
    return (MAJ[(d-1)%7]+acc)%12
def pcs_of(f): return tuple(sorted(set(tok_pc(t) for t in f.split())))
def gaps(p): q=list(p)+[12]; return [q[i+1]-q[i] for i in range(len(p))]
def runmax(g):
    best=cur=0
    for x in g+g: cur=cur+1 if x==1 else 0; best=max(best,cur)
    return min(best,len(g))
def qualifies(p): g=gaps(p); return 5<=len(p)<=8 and max(g)<=4 and runmax(g)<=3
def rot(p,k): r=sorted(((x-p[k])%12) for x in p); return tuple(r)
def canon(p): return min(rot(p,k) for k in range(len(p)))
ACC={-2:'bb',-1:'b',0:'',1:'#',2:'##'}
def pref_tok(pc,S):
    if pc==1: return 'b2'
    if pc==3: return '#2' if (4 in S and 2 not in S) else 'b3'
    if pc==6: return '#4' if (4 in S and 5 not in S) else 'b5'
    if pc==8: return '#5' if (4 in S and 7 not in S) else 'b6'
    if pc==10: return '#6' if (9 not in S and 11 in S) else 'b7'
    return None
def spell(p,rep=False):
    """degrees for a pc set: 7 notes -> one letter each; fewer -> increasing letters; 8+ -> minimal repeats"""
    S=set(p);n=len(p);INF=1e9
    # dp[i][d] = (cost, tokens) note i assigned degree d (1..7)
    best={}
    best[(0,1)]=(0,['1'])
    for i in range(1,n):
        for (j,d),(c,toks) in list(best.items()):
            if j!=i-1: continue
            for nd in range(d,8):
                if nd==d and n<=7 and not rep: continue
                acc=p[i]-MAJ[nd-1]
                if acc<-2 or acc>2: continue
                if nd==1: continue
                t=ACC[acc]+str(nd)
                cost=c+abs(acc)+(4 if nd==d else 0)+(0.6 if abs(acc)==2 else 0)+(0.1 if (pref_tok(p[i],S) and pref_tok(p[i],S)!=t and acc!=0) else 0)
                key=(i,nd)
                if key not in best or best[key][0]>cost: best[key]=(cost,toks+[t])
    cands=[v for (i,d),v in best.items() if i==n-1]
    if not cands: return None
    v=min(cands,key=lambda v:v[0]);spell.cost=v[0];return v[1]
def best_spell(p):
    a=spell(p);ca=spell.cost if a else 1e9
    b=spell(p,True);cb=spell.cost if b else 1e9
    return a if ca<=cb else b
ndbl=lambda toks:sum(1 for t in toks if t.startswith('bb') or t.startswith('##'))
P=lambda t:t.replace('bb','♭♭').replace('##','♯♯').replace('b','♭').replace('#','♯')
# ---------- existing scales already in the app ----------
html=open('../index.html').read()
sc_block=html[html.index('const SC=['):html.index('const SCALES=[]')]
EXIST=re.findall(r"\['(\w+)','([^']+)','([0-9b# ]+)'",sc_block)
exist_pcs={pcs_of(f) for _,_,f in EXIST}
# ---------- curated families: (type, mode-1 formula, [mode names]) ----------
FAM=[
('Modes of the major scale','1 2 3 4 5 6 7',['Ionian (major)','Dorian','Phrygian','Lydian','Mixolydian','Aeolian (natural minor)','Locrian']),
('Melodic minor modes','1 2 b3 4 5 6 7',['Melodic minor','Dorian ♭2','Lydian augmented','Lydian dominant','Mixolydian ♭6','Locrian ♮2','Altered (super Locrian)']),
('Harmonic minor modes','1 2 b3 4 5 b6 7',['Harmonic minor','Locrian ♮6','Ionian ♯5','Dorian ♯4 (Ukrainian Dorian)','Phrygian dominant','Lydian ♯2','Ultralocrian']),
('Harmonic major modes','1 2 3 4 5 b6 7',['Harmonic major','Dorian ♭5','Phrygian ♭4','Lydian ♭3','Mixolydian ♭2','Lydian augmented ♯2','Locrian ♭♭7']),
('Double harmonic modes','1 b2 3 4 5 b6 7',['Double harmonic major (Byzantine)','Lydian ♯2 ♯6','Ultraphrygian','Hungarian minor','Oriental','Ionian ♯2 ♯5','Locrian ♭♭3 ♭♭7']),
('Neapolitan major modes','1 b2 b3 4 5 6 7',['Neapolitan major','Leading whole tone','Lydian augmented dominant','Lydian dominant ♭6','Major Locrian (Arabian)','Half-diminished ♭4','Altered ♭♭3']),
('Neapolitan minor modes','1 b2 b3 4 5 b6 7',['Neapolitan minor','Lydian ♯6','Mixolydian augmented','Aeolian ♯4 (Romani minor)','Locrian dominant','Ionian ♯2','Ultralocrian ♭♭3']),
('Hungarian major modes','1 #2 3 #4 5 6 b7',['Hungarian major','Ultralocrian ♭♭6','Harmonic minor ♭5','Altered dominant ♮6','Melodic minor ♯5','Dorian ♭2 ♯4','Lydian augmented ♯3']),
('Exotic heptatonic','1 b2 3 4 b5 b6 7',['Persian']+[None]*6),
('Exotic heptatonic','1 b2 3 #4 #5 #6 7',['Enigmatic']+[None]*6),
('Pentatonic classics','1 2 3 5 6',['Major pentatonic','Suspended pentatonic (Egyptian)','Blues minor pentatonic (Man Gong)','Blues major pentatonic (Ritusen)','Minor pentatonic']),
('Pentatonic classics','1 2 b3 5 b6',['Hirajoshi','Iwato','Mode 3 of Hirajoshi','In (Miyako-bushi)','Mode 5 of Hirajoshi']),
('Pentatonic classics','1 2 b3 5 6',['Kumoi','Mode 2 of Kumoi','Mode 3 of Kumoi','Mode 4 of Kumoi','Mode 5 of Kumoi']),
('Pentatonic classics','1 2 3 5 b7',['Dominant pentatonic','Mode 2 of dominant pentatonic','Mode 3 of dominant pentatonic','Minor 6 pentatonic','Mode 5 of dominant pentatonic']),
('Pentatonic classics','1 3 4 5 7',['Ryukyu (Okinawan)','Mode 2 of Ryukyu','Mode 3 of Ryukyu','Mode 4 of Ryukyu','Mode 5 of Ryukyu']),
('Pentatonic classics','1 b2 b3 5 b6',['Pelog (Balinese)','Mode 2 of Pelog','Mode 3 of Pelog','Mode 4 of Pelog','Mode 5 of Pelog']),
('Hexatonic classics','1 b3 4 b5 5 b7',['Blues','Major blues','Mode 3 of the blues scale','Mode 4 of the blues scale','Mode 5 of the blues scale','Mode 6 of the blues scale']),
('Hexatonic classics','1 b3 3 5 #5 7',['Augmented','Augmented inverse']),
('Hexatonic classics','1 2 3 #4 6 b7',['Prometheus','Mode 2 of Prometheus','Mode 3 of Prometheus','Mode 4 of Prometheus','Mode 5 of Prometheus','Mode 6 of Prometheus']),
('Hexatonic classics','1 b2 3 b5 5 b7',['Tritone scale','Tritone scale, mode 2']),
('Hexatonic classics','1 2 3 4 5 6',['Major hexatonic','Minor hexatonic (Dorian, no 6)','Phrygian hexatonic','Lydian hexatonic','Mixolydian hexatonic','Aeolian hexatonic']),
('Hexatonic classics','1 2 3 #4 #5 b7',['Whole tone']),
('Octatonic and bebop','1 2 3 4 5 6 b7 7',['Bebop dominant']+[None]*7),
('Octatonic and bebop','1 2 3 4 5 #5 6 7',['Bebop major']+[None]*7),
('Octatonic and bebop','1 2 b3 3 4 5 6 b7',['Bebop Dorian']+[None]*7),
('Octatonic and bebop','1 2 b3 4 5 #5 6 7',['Bebop melodic minor']+[None]*7),
('Octatonic and bebop','1 b2 #2 3 4 b5 b6 b7',['Spanish eight-tone']+[None]*7),
('Octatonic and bebop','1 2 b3 4 b5 b6 6 7',['Diminished (whole–half)','Diminished (half–whole)']),
('Messiaen modes of limited transposition','1 b2 2 4 b5 5 b6 7',['Messiaen mode 4']+[None]*7),
('Messiaen modes of limited transposition','1 b2 4 b5 5 7',['Messiaen mode 5']+[None]*5),
('Messiaen modes of limited transposition','1 2 3 4 b5 #5 b7 7',['Messiaen mode 6']+[None]*7),
]
EXTRA=[('Messiaen modes of limited transposition','Messiaen mode 3','1 2 b3 3 #4 5 #5 6 7'),('Messiaen modes of limited transposition','Messiaen mode 7','1 b2 2 b3 4 b5 5 b6 6 7')]
ORD=['1st','2nd','3rd','4th','5th','6th','7th','8th']
named={}   # pcs -> (name,type,tokens,prio)
FAMNAME={}
prio_of={'Modes of the major scale':0,'Melodic minor modes':1,'Harmonic minor modes':2,'Harmonic major modes':3,'Double harmonic modes':4}
for ty,f,names in FAM:
    base=pcs_of(f);fam_first=None
    rots=[];seen=set()
    for k in range(len(base)):
        r=rot(base,k)
        if r in seen: continue
        seen.add(r);rots.append((k,r))
    fname=names[0] if names and names[0] else None
    for idx,(k,r) in enumerate(rots):
        nm=names[k] if names and k<len(names) and names[k] else None
        if nm is None:
            nm=f"{fname or ty} · mode {k+1}"
        if r in named: continue
        toks=f.split() if k==0 else spell(r)
        named[r]=(nm,ty,toks,prio_of.get(ty,5))
    ck=''.join('%x'%x for x in canon(base))
    if ck not in FAMNAME: FAMNAME[ck]={'Ionian (major)':'Major scale'}.get(fname,fname or ty)+' family'
# ---------- heptatonic naming by nearest major mode ----------
MODES=[('Ionian','1 2 3 4 5 6 7'),('Dorian','1 2 b3 4 5 6 b7'),('Phrygian','1 b2 b3 4 5 b6 b7'),('Lydian','1 2 3 #4 5 6 7'),('Mixolydian','1 2 3 4 5 6 b7'),('Aeolian','1 2 b3 4 5 b6 b7'),('Locrian','1 b2 b3 4 b5 b6 b7')]
def accs(toks): return [ {'bb':-2,'b':-1,'#':1,'##':2,'':0}[re.match(r'^(bb|b|##|#)?',t).group(0)] for t in toks]
def hepta_name(p):
    toks=spell(p)
    if not toks or len(toks)!=7 or sum(1 for t in toks if t.startswith('bb') or t.startswith('##'))>=2:
        toks=spell(p,True);return 'Chromatic heptatonic '+' '.join(P(t) for t in toks),toks
    a=accs(toks);best=None
    for mn,mf in MODES:
        ma=accs(mf.split());diff=[(i,a[i]-ma[i]) for i in range(7) if a[i]!=ma[i]]
        if best is None or len(diff)<len(best[1]): best=(mn,diff)
    mn,diff=best
    alt=' '.join(('♮'+str(i+1)) if a[i]==0 else P(toks[i]) for i,d in diff)
    return (mn+(' '+alt if alt else '')),toks
cands=[(0,)+c for k in range(5,9) for c in combinations(range(1,12),k-1) if qualifies((0,)+c)]
cands=[tuple(c) for c in cands]
print('candidates',len(cands),'existing',len(EXIST),'overlap',sum(1 for c in cands if c in exist_pcs))
# heptatonic names first (they are parents for the others)
hep={}
for c in cands:
    if len(c)!=7: continue
    if c in named: hep[c]=(named[c][0],named[c][2],named[c][3])
    else:
        nm,toks=hepta_name(c);hep[c]=(nm,toks,6+len(nm.split())-1)
def parent_for(c,superset=True):
    best=None
    for h,(nm,toks,pr) in hep.items():
        if superset and not set(c)<=set(h): continue
        if not superset and not set(h)<=set(c): continue
        key=(pr,nm)
        if best is None or key<best[0]: best=(key,h,nm,toks)
    return best
out=[];outpcs=[]
for c in cands:
    if c in exist_pcs: continue
    n=len(c)
    if c in named:
        nm,ty,toks,_=named[c];out.append((nm,' '.join(toks),ty));continue
    if n==7:
        nm,toks,_=hep[c];out.append((nm,' '.join(toks),'Heptatonic: altered modes'));continue
    if n in (5,6):
        toks=best_spell(c);best=None
        for h,(pn,ptoks,pr) in hep.items():
            if not set(c)<=set(h): continue
            rm=[t for t,pc in zip(ptoks,h) if pc not in c];keep=[t for t,pc in zip(ptoks,h) if pc in c]
            score=pr+3*ndbl(keep)+2*ndbl(ptoks)+(5 if pn.startswith('Chromatic') else 0)
            if best is None or (score,pn)<best[0]: best=((score,pn),pn,rm,keep)
        (score,_),pn,rm,keep=best
        ty='Hexatonic: 6-note scales' if n==6 else 'Pentatonic: 5-note scales'
        if ndbl(keep)==0 and score<12:
            out.append((f"{re.sub(r' \(.*\)$','',pn)} (no {', no '.join(P(t) for t in rm)})",' '.join(keep),ty))
        else:
            out.append((('Hexatonic ' if n==6 else 'Pentatonic ')+' '.join(P(t) for t in toks),' '.join(toks),ty))
        continue
    if n==8:
        toks=best_spell(c);best=None
        for h,(pn,ptoks,pr) in hep.items():
            if not set(h)<=set(c): continue
            score=pr+3*ndbl(ptoks)+(5 if pn.startswith('Chromatic') else 0)
            if best is None or (score,pn)<best[0]: best=((score,pn),h,pn)
        (score,_),h,pn=best
        add=[pc for pc in c if pc not in h][0];at=[t for t in toks if tok_pc(t)==add][0]
        nm=f"{re.sub(r' \(.*\)$','',pn)} + {P(at)}" if score<12 else 'Octatonic '+' '.join(P(t) for t in toks)
        out.append((nm,' '.join(toks),'Octatonic: 8-note scales'))
for ty,nm,f in EXTRA: out.append((nm,f,ty))
allp=[pcs_of(o[1]) for o in out]
assert len(set(allp))==len(allp),'duplicate pitch sets'
assert not (set(allp)&exist_pcs),'overlap with existing'
assert all(p in set(cands) for p in allp if 5<=len(p)<=8)
# sanity: every formula reproduces its pitch set and starts on 1
for nm,f,ty in out:
    t=f.split();assert t[0]=='1',(nm,f)
    assert len(set(tok_pc(x) for x in t))==len(t),(nm,f)
names=[o[0] for o in out]
from collections import Counter
dup=[k for k,v in Counter(names).items() if v>1]
print('new scales',len(out),'total with existing',len(out)+len(EXIST),'duplicate names',len(dup),dup[:8])
print(Counter(o[2] for o in out))
json.dump({'lib':out,'fam':FAMNAME},open('lib.json','w'),ensure_ascii=False)
for o in out[:12]: print(o)
import random;random.seed(1)
for o in random.sample(out,14): print(o)
