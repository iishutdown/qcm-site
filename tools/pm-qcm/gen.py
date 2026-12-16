# Generated exercises: the data is given in the question (table or network diagram),
# and the feedback shows the full worked solution. Numbers are computed, never typed by hand.
import random, sys
sys.path.insert(0, '.')
from cpm import cpm

G = []   # generated questions, same shape as the bank + data/sol/kind
C4 = "4. Time management & networks"
C5 = "5. Critical path (PERT/CPM)"
C6 = "6. Total float & free float"
C7 = "7. Cost management"
EVX = "PMI, PMBOK Guide – earned value management (SV = EV − PV, CV = EV − AC, SPI = EV/PV, CPI = EV/AC)"

def add(ch, q, ok, wrong, ex, img, data, sol, ext=None):
    ok = str(ok); wrong = [str(w) for w in wrong]
    assert len(wrong) == 3 and len(set(wrong + [ok])) == 4, (q, ok, wrong)
    G.append(dict(chapter=ch, question=q, ok=ok, wrong=wrong, explanation=ex, img=img, ext=ext, data=data, sol=sol, kind='ex'))

def uniq3(correct, cands, fill):
    out = []
    for c in cands + fill:
        c = str(c)
        if c != str(correct) and c not in out: out.append(c)
        if len(out) == 3: return out
    raise ValueError((correct, cands))

# ---------------- networks ----------------
def make_net(rng):
    n = rng.randint(6, 8)
    names = "ABCDEFGH"[:n]
    d = {a: rng.randint(2, 9) for a in names}
    p = {}
    for i, a in enumerate(names):
        if i < 2: p[a] = []
        else:
            k = rng.choice([1, 1, 2, 2, 3]) if i > 2 else 1
            p[a] = sorted(rng.sample(names[:i], min(k, i)))
    # every activity except the last ones should have a successor
    succ = {a: [b for b in names if a in p[b]] for a in names}
    ends = [a for a in names if not succ[a]]
    if len(ends) > 2: return None
    return d, p

def paths(d, p):
    succ = {a: [b for b in d if a in p[b]] for a in d}
    out = []
    def go(a, acc):
        if not succ[a]: out.append(acc + [a]); return
        for b in succ[a]: go(b, acc + [a])
    for a in d:
        if not p[a]: go(a, [])
    return sorted(out, key=lambda x: -sum(d[y] for y in x))

def plen(d, x): return sum(d[a] for a in x)
def pstr(x): return "–".join(x)

def table_html(d, p):
    rows = "".join(f"<tr><td><b>{a}</b></td><td>{', '.join(p[a]) or '—'}</td><td class='n'>{d[a]}</td></tr>" for a in d)
    return f"<table class='qt'><tr><th>Activity</th><th>Immediate predecessors</th><th class='n'>Duration (days)</th></tr>{rows}</table>"

def levels(d, p):
    lvl = {}
    def L(a):
        if a not in lvl: lvl[a] = 1 + max([L(x) for x in p[a]], default=0)
        return lvl[a]
    for a in d: L(a)
    return lvl

def drawable(d, p):
    lvl = levels(d, p); succ = {a: [b for b in d if a in p[b]] for a in d}
    mx = max(lvl.values())
    return all(lvl[b] - lvl[a] == 1 for b in d for a in p[b]) and all(lvl[a] == mx for a in d if not succ[a]) and max(sum(1 for a in d if lvl[a]==l) for l in set(lvl.values())) <= 3

def svg_net(d, p):
    lvl = {}
    def L(a):
        if a not in lvl: lvl[a] = 1 + max([L(x) for x in p[a]], default=0)
        return lvl[a]
    for a in d: L(a)
    maxl = max(lvl.values())
    cols = {}
    for a in d: cols.setdefault(lvl[a], []).append(a)
    H = max(len(v) for v in cols.values())
    BW, BH, GX, GY = 70, 52, 112, 76
    W = 60 + maxl * GX + 70; Ht = H * GY + 30
    pos = {}
    for l, items in cols.items():
        off = (H - len(items)) * GY / 2
        for i, a in enumerate(items):
            pos[a] = (40 + (l - 1) * GX + 40, 20 + off + i * GY)
    sx, sy = 18, Ht / 2; fx, fy = W - 20, Ht / 2
    succ = {a: [b for b in d if a in p[b]] for a in d}
    e = []
    def line(x1, y1, x2, y2): e.append(f"<line x1='{x1:.0f}' y1='{y1:.0f}' x2='{x2:.0f}' y2='{y2:.0f}' class='ar' marker-end='url(#m)'/>")
    for a in d:
        x, y = pos[a]
        if not p[a]: line(sx + 13, sy, x - 3, y + BH / 2)
        if not succ[a]: line(x + BW, y + BH / 2, fx - 16, fy)
        for b in succ[a]:
            x2, y2 = pos[b]; line(x + BW, y + BH / 2, x2 - 3, y2 + BH / 2)
    boxes = "".join(f"<rect x='{pos[a][0]}' y='{pos[a][1]}' width='{BW}' height='{BH}' rx='8' class='bx'/><text x='{pos[a][0]+BW/2}' y='{pos[a][1]+23}' class='t1'>{a}</text><text x='{pos[a][0]+BW/2}' y='{pos[a][1]+43}' class='t2'>{d[a]} d</text>" for a in d)
    return (f"<svg class='net' viewBox='0 0 {W:.0f} {Ht:.0f}' ><defs><marker id='m' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0,0L10,5L0,10z' fill='#80276C'/></marker></defs>"
            f"{''.join(e)}<circle cx='{sx}' cy='{sy}' r='13' class='se'/><text x='{sx}' y='{sy+32}' class='t3'>Start</text>"
            f"<circle cx='{fx}' cy='{fy}' r='13' class='se'/><text x='{fx}' y='{fy+32}' class='t3'>Finish</text>{boxes}</svg>"
            "<div class='cap'>Activity-on-node diagram. Each box: activity and its duration in days.</div>")

def sol_html(d, p, r, extra=""):
    rows = "".join(
        f"<tr class='{'crit' if r['TF'][a]==0 else ''}'><td><b>{a}</b></td><td class='n'>{d[a]}</td><td class='n'>{r['ES'][a]}</td><td class='n'>{r['EF'][a]}</td><td class='n'>{r['LS'][a]}</td><td class='n'>{r['LF'][a]}</td><td class='n'>{r['TF'][a]}</td><td class='n'>{r['FF'][a]}</td></tr>"
        for a in d)
    return (f"<div class='soltitle'>Worked solution</div>{extra}<table class='qt'><tr><th>Act.</th><th class='n'>t</th><th class='n'>ES</th><th class='n'>EF</th><th class='n'>LS</th><th class='n'>LF</th><th class='n'>TF</th><th class='n'>FF</th></tr>{rows}</table>"
            f"<div class='cap'>TF = total float, FF = free float. Highlighted rows are critical (TF = 0). Project duration = {r['T']} days. ES = max EF of predecessors, EF = ES + t, LF = min LS of successors, LS = LF − t, total float = LS − ES, free float = min ES of successors − EF.</div>")

def given_box(items):
    return "<div class='given'><b>Already computed for you:</b><ul>" + "".join(f"<li>{x}</li>" for x in items) + "</ul></div>"

def net_questions(rng, d, p, show, types):
    """One rule per question: the intermediate values are given, the student applies a single step."""
    r = cpm(d, p); T = r['T']; P = paths(d, p)
    net = svg_net(d, p) if show == 'svg' else ''  # tables dropped: the given values are enough
    S = lambda extra="": sol_html(d, p, r, extra)
    succ = {a: [b for b in d if a in p[b]] for a in d}
    crit = pstr(P[0]); days = lambda n: "1 day" if n == 1 else f"{n} days"
    for t in types:
        if t == 'T':
            ends = [a for a in d if not succ[a]]
            g = given_box([f"EF of {a} (ends at Finish) = {r['EF'][a]}" for a in ends] + [f"EF of {a} = {r['EF'][a]}" for a in d if succ[a] and r['EF'][a] > 0][:2])
            add(C5, "Given the earliest finish (EF) values below, what is the project completion time?", days(T),
                uniq3(days(T), [days(sum(r['EF'][a] for a in ends)), days(min(r['EF'][a] for a in ends)), days(sum(d.values()))], [days(T + k) for k in (1, 2, 3, 4)]),
                f"Rule: the project completion time is the MAXIMUM of the earliest finish times at the Finish node. Only {', '.join(ends)} end at the Finish: max = {T} days. Other EF values do not matter, and you never add them up.",
                "15-cp-step1", net + g, S())
        elif t == 'CP':
            lst = [f"{pstr(x)} : {plen(d, x)} days" for x in P[:4]]; rng.shuffle(lst)
            add(C5, "The path lengths are given below. Which path is the critical path?", crit,
                uniq3(crit, [pstr(P[-1])] + [pstr(x) for x in P[1:4]], [pstr(x[::-1]) for x in P]),
                f"Rule: the critical path is always the LONGEST path in the project network ({crit} = {T} days). Its activities have zero slack. The shortest path is the most flexible one, not the critical one.",
                "16-project-network", net + given_box(lst), S())
        elif t == 'ES':
            c = [a for a in d if len(p[a]) >= 2 and len({r['EF'][x] for x in p[a]}) > 1]
            if not c: continue
            a = rng.choice(c); efs = {x: r['EF'][x] for x in p[a]}
            add(C5, f"Activity {a} needs {', '.join(p[a])}. Their earliest finish times are given. What is the earliest start (ES) of {a}?", r['ES'][a],
                uniq3(r['ES'][a], [min(efs.values()), sum(efs.values()), r['ES'][a] + d[a]], [r['ES'][a] + k for k in (1, 2, -1, 3)]),
                f"Rule (forward pass): ES = the MAXIMUM of the EF of all immediate predecessors, because {a} must wait for all of them: max({', '.join(map(str, efs.values()))}) = {r['ES'][a]}.",
                "15-cp-step1", net + given_box([f"EF of {x} = {v}" for x, v in efs.items()]), S())
        elif t == 'LS':
            c = [a for a in d if len(succ[a]) >= 2 and len({r['LS'][x] for x in succ[a]}) > 1]
            if not c: continue
            a = rng.choice(c); lss = {x: r['LS'][x] for x in succ[a]}
            add(C5, f"Activity {a} ({d[a]} days) is followed by {', '.join(succ[a])}, whose latest starts are given. What is the latest start (LS) of {a}?", r['LS'][a],
                uniq3(r['LS'][a], [max(lss.values()) - d[a], r['LF'][a], min(lss.values()) + d[a]], [r['LS'][a] + k for k in (1, 2, -1, -2)]),
                f"Rule (backward pass): LF = the MINIMUM of the successors' LS = {r['LF'][a]}, then LS = LF − t = {r['LF'][a]} − {d[a]} = {r['LS'][a]}.",
                "14-cp-step2", net + given_box([f"LS of {x} = {v}" for x, v in lss.items()]), S())
        elif t == 'SL':
            c = [a for a in d if r['TF'][a] > 0]
            if not c: continue
            a = rng.choice(c)
            add(C6, f"For activity {a}, ES, EF, LS and LF are given. What is its total float (slack)?", days(r['TF'][a]),
                uniq3(days(r['TF'][a]), [days(r['LF'][a] - r['ES'][a]), "0 days", days(d[a])], [days(r['TF'][a] + k) for k in (1, 2, 3, 4)]),
                f"Rule: total float = LS − ES = {r['LS'][a]} − {r['ES'][a]} = {r['TF'][a]} (or LF − EF = {r['LF'][a]} − {r['EF'][a]}, same result). LF − ES would mix a finish with a start.",
                "09-floats", net + given_box([f"{a}: ES = {r['ES'][a]}, EF = {r['EF'][a]}, LS = {r['LS'][a]}, LF = {r['LF'][a]}"]), S())
        elif t == 'FF':
            c = [a for a in d if succ[a] and r['FF'][a] < r['TF'][a]] or [a for a in d if succ[a] and r['TF'][a] > 0]
            if not c: continue
            a = rng.choice(c); s_ = succ[a]; nxt = min(r['ES'][x] for x in s_)
            add(C6, f"Activity {a} finishes at the earliest at {r['EF'][a]} (EF). The earliest starts of its successors are given. What is the free float of {a}?", days(r['FF'][a]),
                uniq3(days(r['FF'][a]), [days(max(r['ES'][x] for x in s_) - r['EF'][a]), days(r['TF'][a]), "0 days"], [days(r['FF'][a] + k) for k in (1, 2, 3, 4)]),
                f"Rule: free float = ES of the successor − EF of the current activity. With several successors, take the earliest one: {nxt} − {r['EF'][a]} = {r['FF'][a]}. (Its total float is {r['TF'][a]}: free float is never more than total float.)",
                "09-floats", net + given_box([f"ES of {x} = {r['ES'][x]}" for x in s_] + [f"EF of {a} = {r['EF'][a]}"]), S())
        elif t == 'DL':
            c = [a for a in d if r['TF'][a] > 0]
            if not c: continue
            a = rng.choice(c); k = r['TF'][a] + rng.randint(1, 3) if rng.random() < .6 else max(1, r['TF'][a] - 1)
            T2 = T + max(0, k - r['TF'][a])
            add(C6, f"The project lasts {T} days and activity {a} has a total float of {r['TF'][a]} days. {a} is delayed by {k} days. What is the new project completion time?", days(T2),
                uniq3(days(T2), [days(T), days(T + k), days(T + r['TF'][a])], [days(T2 + x) for x in (1, 2, 3)]),
                f"Rule: total float is the delay allowed without moving the project end. {'The delay (' + str(k) + ') is within the float (' + str(r['TF'][a]) + '): the end does not move.' if k <= r['TF'][a] else 'Only the part above the float moves the end: ' + str(k) + ' − ' + str(r['TF'][a]) + ' = ' + str(k - r['TF'][a]) + ' days.'} New duration: {T2} days.",
                "09-floats", net + given_box([f"Project duration = {T} days", f"Total float of {a} = {r['TF'][a]} days"]), S())
        elif t == 'CD':
            a = rng.choice([x for x in d if r['TF'][x] == 0]); k = rng.randint(1, 4)
            add(C5, f"The critical path is {crit} ({T} days). Activity {a} takes {k} more days than planned. What is the new project completion time?", days(T + k),
                uniq3(days(T + k), [days(T), days(T + k - 1), days(T + 2 * k)], [days(T + k + x) for x in (1, 2, 3)]),
                f"Rule: an activity on the critical path has zero slack, so every day of delay moves the project end by one day: {T} + {k} = {T + k} days.",
                "13-cp-step3", net, S())
        elif t == 'PR':
            c = [a for a in d if len(p[a]) >= 2]
            if not c: continue
            a = rng.choice(c); okp = ", ".join(p[a])
            others = [x for x in d if x != a and x not in p[a]]
            w1 = ", ".join(sorted(p[a][:-1] + [rng.choice(others)])) if others else "None"
            w2 = ", ".join(succ[a]) if succ[a] else "None, it can start at once"
            add(C4, f"Use the network diagram. Which activities must be finished before {a} can start?", okp,
                uniq3(okp, [w1, w2, p[a][0] + " only"], ["All the other activities", "None, it can start at once"]),
                f"In an activity-on-node diagram every arrow is a finish-to-start link. The arrows that point into {a} come from {okp}: all of them must be finished before {a} starts.",
                "24-network-diagrams", svg_net(d, p), S())

def gen_networks(seed, count):
    rng = random.Random(seed); nets = []
    while len(nets) < count:
        x = make_net(rng)
        if not x: continue
        d, p = x; P = paths(d, p)
        if len(P) < 4 or plen(d, P[0]) == plen(d, P[1]): continue
        if not any(cpm(d, p)['FF'][a] < cpm(d, p)['TF'][a] for a in d): continue
        nets.append((d, p))
    return nets

rng = random.Random(11)
nets = gen_networks(5, 30)
draw = []
_r = random.Random(21)
while len(draw) < 15:
    x = make_net(_r)
    if not x: continue
    d, p = x; P = paths(d, p)
    if len(P) < 4 or plen(d, P[0]) == plen(d, P[1]) or not drawable(d, p): continue
    if not any(cpm(d, p)['FF'][a] < cpm(d, p)['TF'][a] for a in d): continue
    draw.append((d, p))
nets = [n for pair in zip([n for n in nets if not drawable(*n)][:15], draw) for n in pair]
cp_types = ['T', 'CP', 'ES', 'LS', 'CD']; fl_types = ['SL', 'FF', 'DL']
for i, (d, p) in enumerate(nets):
    types = [cp_types[(2*i) % 5], cp_types[(2*i+1) % 5], fl_types[i % 3]]
    if i % 2: types.append('PR')
    net_questions(rng, d, p, 'svg' if drawable(d, p) else 'table', types)

# ---------------- earned value ----------------
def money(x): return f"{x:g} k€"
def ev_questions(seed, count):
    rng = random.Random(seed); made = 0
    kinds = ['EV', 'PV', 'CV', 'SV', 'CPI', 'SPI', 'ST', 'ST2']
    while made < count:
        n = 4; tasks = []
        for i in range(n):
            b = rng.choice([10, 20, 30, 40, 50, 60, 80])
            pl = rng.choice([0, 25, 50, 75, 100, 100]); ac_p = max(0, min(100, pl + rng.choice([-50, -25, 0, 0, 25])))
            cost = round(b * ac_p / 100 * rng.choice([0.8, 0.9, 1.0, 1.1, 1.2, 1.25]))
            tasks.append((f"T{i+1}", b, pl, ac_p, cost))
        PV = sum(b * pl / 100 for _, b, pl, _, _ in tasks); EV = sum(b * a / 100 for _, b, _, a, _ in tasks); AC = sum(c for *_, c in tasks)
        if not (PV and EV and AC) or PV == EV or EV == AC: continue
        rows = "".join(f"<tr><td><b>{t}</b></td><td class='n'>{b}</td><td class='n'>{pl} %</td><td class='n'>{a} %</td><td class='n'>{c}</td></tr>" for t, b, pl, a, c in tasks)
        data = (f"<table class='qt'><tr><th>Task</th><th class='n'>Budget (k€)</th><th class='n'>Planned % done today</th><th class='n'>Actual % done today</th><th class='n'>Actual cost so far (k€)</th></tr>{rows}</table>"
                "<div class='cap'>Status report at today's date.</div>")
        sol = ("<div class='soltitle'>Worked solution</div><table class='qt'><tr><th>Task</th><th class='n'>PV = budget × planned %</th><th class='n'>EV = budget × actual %</th><th class='n'>AC</th></tr>"
               + "".join(f"<tr><td>{t}</td><td class='n'>{b*pl/100:g}</td><td class='n'>{b*a/100:g}</td><td class='n'>{c}</td></tr>" for t, b, pl, a, c in tasks)
               + f"<tr class='crit'><td><b>Total</b></td><td class='n'><b>{PV:g}</b></td><td class='n'><b>{EV:g}</b></td><td class='n'><b>{AC:g}</b></td></tr></table>"
               f"<div class='cap'>SV = EV − PV = {EV-PV:+g} k€, CV = EV − AC = {EV-AC:+g} k€, SPI = EV/PV = {EV/PV:.2f}, CPI = EV/AC = {EV/AC:.2f}.</div>")
        k = kinds[made % len(kinds)]
        if k not in ('EV', 'PV'):
            data = (f"<table class='qt'><tr><th>Today</th><th class='n'>Value</th></tr><tr><td>Planned value (PV)</td><td class='n'>{PV:g} k€</td></tr>"
                    f"<tr><td>Earned value (EV)</td><td class='n'>{EV:g} k€</td></tr><tr><td>Actual cost (AC)</td><td class='n'>{AC:g} k€</td></tr></table>")
        sched = "ahead of schedule" if EV > PV else "behind schedule"; cost_s = "under budget" if EV > AC else "over budget"
        if k == 'EV':
            add(C7, "What is the earned value (EV) of the project today?", money(EV), uniq3(money(EV), [money(PV), money(AC), money(sum(b for _, b, *_ in tasks))], [money(EV + x) for x in (5, 10, 15)]),
                "EV = the budget of the work actually accomplished = Σ budget × actual % complete. It does not use the money spent (that is AC) nor the plan (PV).", "21-cost-values", data, sol)
        elif k == 'PV':
            add(C7, "What is the planned value (PV) of the project today?", money(PV), uniq3(money(PV), [money(EV), money(AC), money(sum(b for _, b, *_ in tasks))], [money(PV + x) for x in (5, 10, 15)]),
                "PV = the authorized budget of the work SCHEDULED to be done by today = Σ budget × planned %.", "21-cost-values", data, sol)
        elif k == 'CV':
            add(C7, "Using the values below, what is the cost variance (CV)?", f"{EV-AC:+g} k€", uniq3(f"{EV-AC:+g} k€", [f"{AC-EV:+g} k€", f"{EV-PV:+g} k€", f"{PV-AC:+g} k€"], [f"{EV-AC+x:+g} k€" for x in (5, 10, -5)]),
                f"EV = {EV:g}, AC = {AC:g}. CV = {EV:g} − {AC:g} = {EV-AC:+g} k€: the project is {cost_s}.", "21-cost-values", data, sol, EVX)
        elif k == 'SV':
            add(C7, "Using the values below, what is the schedule variance (SV)?", f"{EV-PV:+g} k€", uniq3(f"{EV-PV:+g} k€", [f"{PV-EV:+g} k€", f"{EV-AC:+g} k€", f"{AC-PV:+g} k€"], [f"{EV-PV+x:+g} k€" for x in (5, 10, -5)]),
                f"EV = {EV:g}, PV = {PV:g}. SV = {EV:g} − {PV:g} = {EV-PV:+g} k€: the project is {sched}.", "21-cost-values", data, sol, EVX)
        elif k == 'CPI':
            add(C7, "Using the values below, what is the cost performance index (CPI)?", f"{EV/AC:.2f}", uniq3(f"{EV/AC:.2f}", [f"{AC/EV:.2f}", f"{EV/PV:.2f}", f"{PV/AC:.2f}"], [f"{EV/AC+x:.2f}" for x in (0.1, 0.2, -0.1)]),
                f"CPI = {EV:g} / {AC:g} = {EV/AC:.2f}. {'Above' if EV>AC else 'Below'} 1 means {cost_s}.", "21-cost-values", data, sol, EVX)
        elif k == 'SPI':
            add(C7, "Using the values below, what is the schedule performance index (SPI)?", f"{EV/PV:.2f}", uniq3(f"{EV/PV:.2f}", [f"{PV/EV:.2f}", f"{EV/AC:.2f}", f"{AC/PV:.2f}"], [f"{EV/PV+x:.2f}" for x in (0.1, 0.2, -0.1)]),
                f"SPI = {EV:g} / {PV:g} = {EV/PV:.2f}. {'Above' if EV>PV else 'Below'} 1 means {sched}.", "21-cost-values", data, sol, EVX)
        else:
            okk = f"{sched.capitalize()} and {cost_s}"
            opts = [f"{a.capitalize()} and {b}" for a in ("ahead of schedule", "behind schedule") for b in ("under budget", "over budget")]
            add(C7, "Compare PV, EV and AC. What is the status of the project today?", okk, [o for o in opts if o != okk],
                f"PV = {PV:g}, EV = {EV:g}, AC = {AC:g}. Schedule: EV {'>' if EV>PV else '<'} PV → {sched}. Cost: EV {'>' if EV>AC else '<'} AC → {cost_s}. (Comparing AC with PV says nothing on its own.)", "21-cost-values", data, sol, EVX)
        made += 1

def ev_chart_questions(seed, count):
    rng = random.Random(seed); made = 0
    while made < count:
        N = 8; tot = rng.choice([200, 240, 300, 400])
        s = [0, .04, .12, .27, .48, .68, .84, .95, 1][:N+1]
        PV = [round(tot * x) for x in s]
        m = rng.randint(3, 6)
        fe = rng.choice([.75, .85, 1.12, 1.2]); fc = rng.choice([.8, .9, 1.15, 1.25])
        EV = [round(PV[i] * fe) for i in range(m+1)]; AC = [round(EV[i] * fc) for i in range(m+1)]
        if EV[m] == PV[m] or AC[m] == EV[m]: continue
        W, H, X0, Y0 = 520, 300, 56, 262
        NX = m + 2; PVs = PV[:NX+1]
        top = max(PVs + EV + AC) * 1.12
        sx = lambda i: X0 + i * (W - 110) / NX; sy = lambda v: Y0 - v / top * 235
        pl = lambda arr, cls: f"<polyline class='{cls}' points='{' '.join(f'{sx(i):.0f},{sy(v):.0f}' for i, v in enumerate(arr))}'/>"
        grid = "".join(f"<text x='{sx(i):.0f}' y='{Y0+18}' class='ax'>{i}</text>" for i in range(NX+1))
        step = 50 if top > 250 else 25
        ylab = "".join(f"<text x='{X0-6}' y='{sy(v)+4:.0f}' class='ax' text-anchor='end'>{v}</text><line x1='{X0}' y1='{sy(v):.0f}' x2='{W-50}' y2='{sy(v):.0f}' class='bud'/>" for v in range(step, int(top), step))
        pts = sorted([("PV", PV[m], 'pv'), ("EV", EV[m], 'ev'), ("AC", AC[m], 'ac')], key=lambda t: -t[1])
        ys = []; 
        for _, v, _ in pts:
            y = sy(v) + 5
            if ys and y < ys[-1] + 19: y = ys[-1] + 19
            ys.append(y)
        lab = "".join(f"<circle cx='{sx(m):.0f}' cy='{sy(v):.0f}' r='5' class='{c}d'/><text x='{sx(m)+12:.0f}' y='{y:.0f}' class='lv {c}t'>{n} = {v}</text>" for (n, v, c), y in zip(pts, ys))
        data = (f"<svg class='net' viewBox='0 0 {W} {H+10}'><line x1='{X0}' y1='{Y0}' x2='{W-40}' y2='{Y0}' class='axl'/><line x1='{X0}' y1='{Y0}' x2='{X0}' y2='15' class='axl'/>{ylab}"
                f"<line x1='{sx(m):.0f}' y1='{Y0}' x2='{sx(m):.0f}' y2='22' class='today'/><text x='{sx(m):.0f}' y='16' class='ax'>today</text>{grid}<text x='{W-30}' y='{Y0+18}' class='ax'>month</text>"
                f"{pl(PVs,'pv')}{pl(EV,'ev')}{pl(AC,'ac')}{lab}</svg>"
                f"<div class='cap'>Cumulative values in k€ (first {NX} months of a {N}-month project, total budget {tot} k€). Purple = PV (planned cost baseline), green = EV, orange = AC. Status date: end of month {m}.</div>")
        e, pv, ac = EV[m], PV[m], AC[m]
        sched = "ahead of schedule" if e > pv else "behind schedule"; cost_s = "under budget" if e > ac else "over budget"
        sol = f"<div class='soltitle'>Worked solution</div><div class='cap'>At month {m}: PV = {pv}, EV = {e}, AC = {ac}. SV = EV − PV = {e-pv:+d}, CV = EV − AC = {e-ac:+d}, SPI = {e/pv:.2f}, CPI = {e/ac:.2f}.</div>"
        if made % 2 == 0:
            okk = f"{sched.capitalize()} and {cost_s}"
            opts = [f"{a.capitalize()} and {b}" for a in ("ahead of schedule", "behind schedule") for b in ("under budget", "over budget")]
            add(C7, "Read the earned value chart. What is the status of the project today?", okk, [o for o in opts if o != okk],
                f"Schedule: compare EV ({e}) with PV ({pv}) → {sched}. Cost: compare EV ({e}) with AC ({ac}) → {cost_s}.", "22-cost-scurve", data, sol, EVX)
        else:
            add(C7, "Read the earned value chart. What is the cost variance today?", f"{e-ac:+d} k€", uniq3(f"{e-ac:+d} k€", [f"{ac-e:+d} k€", f"{e-pv:+d} k€", f"{pv-ac:+d} k€"], [f"{e-ac+x:+d} k€" for x in (5, 10, -5)]),
                f"CV = EV − AC = {e} − {ac} = {e-ac:+d} k€ → {cost_s}.", "22-cost-scurve", data, sol, EVX)
        made += 1

ev_questions(3, 16)
ev_chart_questions(9, 6)

if __name__ == '__main__':
    from collections import Counter
    print(len(G), Counter(q['chapter'] for q in G))
