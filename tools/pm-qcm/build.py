import sys, json, random
sys.path.insert(0, '.')
from bank3 import B
from overrides import apply; apply(B)
from gen import G
B = [q for q in B if 'ABC Associates' not in q['question'] and not q['question'].startswith('Project: ')]
for q in B:
    q.setdefault('kind', 'ex' if (q['question'].startswith('Activity X') or 'PV =' in q['question'] or 'EV =' in q['question'] or 'EV = ' in q['question']) else 'def')
B = B + G
WHERE = {
 '01-content':'Introduction – Content', '02-features-1':'Definitions – Project features (1): Temporary, Unique result',
 '03-features-2':'Definitions – Project features (2): Progressive elaboration', '04-examples':'Definitions – Examples',
 '05-lifecycle':'Project Lifecycle (phases and milestones)', '06-construction':'Construction Project Lifecycle (Morris)',
 '07-dod':'Project Lifecycle: example US DOD 5000.2', '08-pharma':'Pharmaceuticals Project Lifecycle (Murphy)',
 '09-floats':'Total float vs Free float', '10-network-example':'Network example: forward / backward pass (ABC)',
 '11-abc-times':'Example: ABC Associates – Earliest/Latest times', '12-abc-predecessors':'Example: ABC Associates – activities and predecessors',
 '13-cp-step3':'Determining the Critical Path – Step 3 (slack)', '14-cp-step2':'Determining the Critical Path – Step 2 (backward pass)',
 '15-cp-step1':'Determining the Critical Path – Step 1 (forward pass)', '16-project-network':'Project Network',
 '17-pert-cpm':'Importance of PERT/CPM', '18-risk':'What is risk?', '19-quality':'Project quality management – QP, QA, QC',
 '20-deming':'Project quality management – The Deming Cycle', '21-cost-values':'Project Cost management – PV, EV, AC',
 '22-cost-scurve':'Project Cost management – processes and S-curve', '23-time-float-cp':'Project time management – Float, Free Float, Critical Path',
 '24-network-diagrams':'Project time management – Network Logic Diagram', '25-relationships':'Project time management – Logical relationships',
 '26-durations':'Project time management – activity duration and schedule', '27-scope-pmi':'Project scope management (PMI chap 5)',
 '28-product-project-scope':'Project scope management – Product vs Project scope', '29-whiteboard-cp':'Whiteboard – critical path example (in class)',
}
PER = {("1","def"):2,("2","def"):1,("3","def"):2,("4","def"):1,("4","ex"):1,("5","def"):1,("5","ex"):4,("6","def"):1,("6","ex"):2,("7","def"):1,("7","ex"):2,("8","def"):1,("9","def"):1}
rng = random.Random(7)
by = {}
for q in B: by.setdefault((q['chapter'][0], q['kind']), []).append(q)
for k in by: rng.shuffle(by[k])
for k,n in PER.items(): assert len(by[k]) >= 10*n, (k, len(by[k]))
longest = 0; pos = [0]*4; versions = []
slot = 0
for v in range(10):
    qs = []
    for k, n in PER.items():
        for q in by[k][v*n:(v+1)*n]:
            a = (slot * 3 + v) % 4; slot += 1   # spread answer letters
            ch = q['wrong'][:]; rng.shuffle(ch); ch.insert(a, q['ok'])
            if len(q['ok']) > max(len(w) for w in q['wrong']): longest += 1
            pos[a] += 1
            assert q['img'] in WHERE, q['img']
            qs.append(dict(chapter=q['chapter'], question=q['question'], choices=ch, answer=a,
                           explanation=q['explanation'], image=f"pages/{q['img']}.jpg",
                           where=WHERE[q['img']], ext=q['ext'], data=q.get('data'), sol=q.get('sol')))
    qs.sort(key=lambda x: x['chapter'])
    versions.append(dict(name=f"Version {v+1}", questions=qs))
tot = sum(len(v['questions']) for v in versions)
from collections import Counter
print({k: len(v) for k, v in by.items()})
print('questions', tot, 'with data', sum(1 for v in versions for q in v['questions'] if q['data']), 'correct strictly longest', longest, f'{longest/tot:.0%}', 'positions', pos)
if '--write' in sys.argv:
    open('../../pm-qcm/qcm-data.js','w').write("// Generated question bank: 10 versions. Edit the bank scripts, not this file.\nwindow.QCM_VERSIONS = " + json.dumps(versions, ensure_ascii=False, indent=1) + ";\n")
if '--list' in sys.argv:
    for q in B:
        if len(q['ok']) > max(len(w) for w in q['wrong']): print(q['chapter'][0], '|', q['ok'], '||', max(q['wrong'], key=len))
