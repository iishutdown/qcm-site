from bank1 import Q, B
import sys; sys.path.insert(0, '.')
from cpm import cpm

C4 = "4. Time management & networks"
C5 = "5. Critical path (PERT/CPM)"
C6 = "6. Total float & free float"

# ---------------- 4. Time management ----------------
Q(C4, "What does project time management provide?",
  "Start and finish dates for all activities",
  ["The features and functions of the product", "The quality standards of the project", "The budget for each deliverable"],
  "Project time management: 'Provides start and finish dates for all activities.'", "23-time-float-cp")
Q(C4, "In the precedence diagram method (PDM), activities are drawn as…",
  "boxes (nodes), linked by arrows",
  ["arrows, linked by circles", "circles on a time axis", "bars on a calendar"],
  "Network Logic Diagram: 'Precedence diagram method; A, B, C, D, E, F are activities' — they are the boxes. In the arrow diagramming method, 'activities are shown as arrows'.", "24-network-diagrams")
Q(C4, "In the arrow diagramming method (ADM), activities are shown as…",
  "arrows",
  ["boxes", "circles", "milestones"],
  "Network Logic Diagram: 'Arrow diagramming method; activities are shown as arrows.' The circles are the events (start/end of activities).", "24-network-diagrams")
Q(C4, "In the arrow diagram on the Network Logic Diagram slide, what is the dotted arrow from the end of D to the end of B?",
  "A dummy activity: it shows a dependency but takes no time and no work",
  ["A real activity of very long duration", "The critical path of the project", "A milestone with a budget"],
  "In the arrow diagram, E depends on both B and D, so a dotted arrow links D's end node to B's end node. A dummy only carries the logic (zero duration).", "24-network-diagrams", "Dummy activities: standard ADM convention (e.g. PMBOK 2000, Arrow Diagramming Method)")
Q(C4, "In the course's precedence diagram, which activities must finish before E can start?",
  "B and D",
  ["A only", "C and D", "F only"],
  "Network Logic Diagram: B → E and D → E (the arrow from D also goes up to E). In the arrow version, the dotted dummy from D to the end of B shows the same thing.", "24-network-diagrams")
Q(C4, "In the course's precedence diagram, what is the predecessor of F?",
  "D",
  ["B", "E", "A"],
  "Network Logic Diagram: Start → C → D → F → Finish. D is the only predecessor of F.", "24-network-diagrams")
Q(C4, "Which logical relationship says 'the initiation of work of the successor depends upon the completion of work of the predecessor'?",
  "Finish-to-start",
  ["Start-to-start", "Finish-to-finish", "Start-to-finish"],
  "Logical relationships slide: 'Finish-to-start – the initiation of work of the successor depends upon the completion of work of the predecessor.'", "25-relationships")
Q(C4, "What is a finish-to-finish relationship?",
  "The successor cannot finish until the predecessor's work is completed",
  ["The successor cannot start until the predecessor finishes", "The successor cannot start until the predecessor starts", "The successor cannot finish until the predecessor starts"],
  "Logical relationships: 'Finish-to-finish – the completion of the work of the successor cannot finish until the completion of work of the predecessor.'", "25-relationships")
Q(C4, "What is a start-to-start relationship?",
  "The initiation of the successor depends upon the initiation of the predecessor",
  ["The completion of the successor depends on the predecessor's start", "The start of the successor depends on the predecessor's finish", "Both activities must finish on the same day"],
  "Logical relationships: 'Start-to-start – the initiation of work of the successor depends upon the initiation of the work of the predecessor.'", "25-relationships")
Q(C4, "What is a start-to-finish relationship?",
  "The completion of the successor depends upon the initiation of the predecessor",
  ["The initiation of the successor depends upon the predecessor's completion", "The completion of the successor depends upon the predecessor's completion", "The initiation of the successor depends upon the predecessor's initiation"],
  "Logical relationships: 'Start-to-finish – the completion of the successor is dependent upon the initiation of the predecessor.'", "25-relationships")
Q(C4, "'You can only paint a wall after the plaster is finished.' Which relationship is this?",
  "Finish-to-start",
  ["Start-to-start", "Finish-to-finish", "Start-to-finish"],
  "The successor (painting) can start only when the predecessor (plaster) is complete: finish-to-start, the most common relationship.", "25-relationships")
Q(C4, "'Testing of the software can start once coding has started.' Which relationship is this?",
  "Start-to-start",
  ["Finish-to-start", "Finish-to-finish", "Start-to-finish"],
  "The initiation of the successor (testing) depends on the initiation of the predecessor (coding): start-to-start.", "25-relationships")
Q(C4, "'The documentation cannot be finished until the design is finished.' Which relationship is this?",
  "Finish-to-finish",
  ["Start-to-start", "Finish-to-start", "Start-to-finish"],
  "The completion of the successor (documentation) cannot happen until the completion of the predecessor (design): finish-to-finish.", "25-relationships")
Q(C4, "'The old guard's night shift cannot end until the new guard's shift has started.' Which relationship is this?",
  "Start-to-finish",
  ["Finish-to-start", "Start-to-start", "Finish-to-finish"],
  "The completion of the successor (old shift ending) depends on the initiation of the predecessor (new shift starting): start-to-finish, the rarest relationship.", "25-relationships")
Q(C4, "What does 'Activity duration # activity work effort' mean on the time management slide?",
  "The duration of an activity is not the same as the work effort it needs",
  ["Duration and work effort are always equal", "Work effort is measured in euros, duration in days", "The duration is the number of people on the activity"],
  "Estimates activity duration: 'Activity duration # activity work effort. Some activities (eg. getting authorisation, transportation time) can require a long time without any work-effort.' (# means 'different from').", "26-durations")
Q(C4, "Which example does the course give of an activity that takes a long time with no work effort?",
  "Getting an authorisation",
  ["Writing the detailed drawings", "Manufacturing the parts", "Final assembly"],
  "Estimates activity duration: 'Some activities (eg. getting authorisation, transportation time) can require a long time without any work-effort.'", "26-durations")
Q(C4, "A delivery truck takes 5 days to bring equipment, and nobody on the team works on it. In the schedule this activity has…",
  "a duration of 5 days but almost no work effort",
  ["a duration of 0 days because nobody works", "a work effort of 5 person-days", "no place in the schedule at all"],
  "'Activity duration # activity work effort': transportation time is the course's own example of a long duration without work effort. The 5 days still count on the schedule.", "26-durations")
Q(C4, "What question must be answered first to estimate an activity's duration, according to the course?",
  "Which resources are required for the activity",
  ["Which supplier is the cheapest", "Which activity is on the critical path", "Which quality standard applies"],
  "Estimates activity duration: 'Resource requirements: which resources are required for such activity?'", "26-durations")
Q(C4, "What does the course say about software tools like MS Project for scheduling?",
  "They do the job quite well, in a deterministic manner",
  ["They cannot build a schedule", "They only work for construction projects", "They give a probability for every date"],
  "Elaborates schedule of activities: 'Many software tools (MSProject) do the job quite well (in a deterministic manner). They offer many outputs (GANTT chart, PERT … etc).'", "26-durations")
Q(C4, "Which outputs do scheduling tools offer, according to the course?",
  "Gantt chart, PERT…",
  ["Deming cycle, S-curve…", "Scope statement, risk register…", "Balance sheet, income statement…"],
  "Elaborates schedule of activities: 'They offer many outputs (GANTT Chart, PERT … etc).'", "26-durations")
Q(C4, "In a project network, what do the arcs represent?",
  "The activities",
  ["The start and end of activities", "The milestones of the project", "The resources of each task"],
  "Project Network slide: 'The arcs of the network represent the activities. The nodes of the network represent the start and the end of the activities.'", "16-project-network")
Q(C4, "In a project network, what do the nodes represent?",
  "The start and the end of the activities",
  ["The activities themselves", "The people doing the work", "The cost of each activity"],
  "Project Network slide: 'The nodes of the network represent the start and the end of the activities.'", "16-project-network")
Q(C4, "Why is a project network built?",
  "To model the precedence of the activities",
  ["To show the budget of each phase", "To list the quality standards", "To formalize acceptance of the scope"],
  "Project Network slide: 'A project network can be constructed to model the precedence of the activities.'", "16-project-network")
Q(C4, "In the whiteboard example (overhaul and clean & polish of A, B, C), why is there a dotted line from the end of 'overhaul B' down?",
  "It is a dummy: clean & polish B needs overhaul B as well as clean & polish A",
  ["It is a real activity that lasts 38 days", "It marks the end of the project", "It shows that overhaul B can be skipped"],
  "On the whiteboard arrow diagram the dotted line is a dummy activity carrying a dependency only. The box version below shows overhaul B → clean & polish B.", "29-whiteboard-cp", "Dummy activities: standard ADM convention")
Q(C4, "In the whiteboard example, what is the critical path and the project duration?",
  "Overhaul A → B → C, 38 days",
  ["Clean & polish A → B → C, 38 days", "Overhaul A → clean & polish A, 23 days", "Start → Finish directly, 0 days"],
  "Whiteboard: 'Critical Path: A → B → C …, the project duration 38 days' (the overhaul chain). It also says activity B cannot be delayed without delaying the entire project.", "29-whiteboard-cp")
Q(C4, "Which of these is a precedence relationship type listed in the course?",
  "Start-to-finish",
  ["Cost-to-finish", "Start-to-cost", "Finish-to-quality"],
  "The four logical relationships: finish-to-start, finish-to-finish, start-to-start, start-to-finish.", "25-relationships")
Q(C4, "In the precedence diagram of the course, which activities start directly from Start?",
  "A and C",
  ["A and B", "C and D", "E and F"],
  "Network Logic Diagram (PDM): Start → A and Start → C.", "24-network-diagrams")
Q(C4, "The arrow and the precedence diagrams on the Network Logic Diagram slide…",
  "show the same project logic in two different notations",
  ["show two different projects", "show the cost and the time of the same project", "show the plan and the actual progress"],
  "Same activities A–F with the same dependencies: in PDM the activities are boxes, in ADM they are arrows between event circles (with a dummy for D→E).", "24-network-diagrams")
Q(C4, "Which is the most common logical relationship in schedules?",
  "Finish-to-start",
  ["Start-to-finish", "Finish-to-finish", "Start-to-start"],
  "It is the first one listed in the course and the default in network diagrams (and in MS Project). Start-to-finish is rarely used.", "25-relationships", "PMBOK Guide: 'Finish-to-start is the most commonly used type of precedence relationship'")
Q(C4, "'Activity A → Activity B' with a single arrow, and no other information. How is it normally read?",
  "B can start only when A is finished (finish-to-start)",
  ["A and B must start on the same day", "B must finish before A can finish", "A can start only when B has started"],
  "The relationship slide shows Activity A → Activity B. By default an arrow in a network diagram is finish-to-start: the initiation of B depends on the completion of A.", "25-relationships")

# ---------------- 5. Critical path (definitions + ABC + small nets) ----------------
Q(C5, "What is a critical path, according to the course?",
  "A path of activities from the Start node to the Finish node, with 0 slack times",
  ["The shortest path from Start to Finish", "The path with the most expensive activities", "The path with the largest number of activities"],
  "Determining the critical path, step 3: 'A critical path is a path of activities, from the Start node to the Finish node, with 0 slack times.'", "13-cp-step3")
Q(C5, "Compared with the other paths, the critical path is always…",
  "the longest path in the project network",
  ["the shortest path in the project network", "the path with the fewest activities", "the path that starts last"],
  "Project Network slide: a critical path 'is a path consisting of activities with zero slack. And it is always the longest path in the project network.'", "16-project-network")
Q(C5, "How is the Earliest Start (ES) of an activity computed in the forward pass?",
  "The maximum of the earliest finish times of all its immediate predecessors",
  ["The minimum of the earliest finish times of its predecessors", "The latest finish minus the activity time", "The sum of the durations of all its predecessors"],
  "Step 1, forward pass: 'Earliest Start Time (ES) = the maximum of the earliest finish times of all activities immediately preceding activity i. (This is 0 for an activity with no predecessors.)'", "15-cp-step1")
Q(C5, "What is the ES of an activity with no predecessors?",
  "0",
  ["1", "Its own duration", "The project completion time"],
  "Step 1: ES 'is 0 for an activity with no predecessors'.", "15-cp-step1")
Q(C5, "How is the Earliest Finish (EF) computed?",
  "EF = ES + t (activity time)",
  ["EF = LF − t", "EF = LS − ES", "EF = max of the successors' ES"],
  "Step 1: 'Earliest Finish Time (EF) = (Earliest Start Time) + (Time to complete activity i).' ABC slide: EF = ES + t.", "15-cp-step1")
Q(C5, "How is the project completion time found?",
  "The maximum of the earliest finish times at the Finish node",
  ["The sum of all activity durations", "The minimum of the latest start times", "The average of all earliest finish times"],
  "Step 1: 'The project completion time is the maximum of the Earliest Finish Times at the Finish node.' ABC: Max EF at node 7 = 23.", "15-cp-step1")
Q(C5, "In the backward pass, how is the Latest Finish (LF) of an activity computed?",
  "The minimum of the latest start times of the activities beginning at its end node",
  ["The maximum of the latest start times of its successors", "The earliest start plus its duration", "The project time minus its duration"],
  "Step 2, backward pass: 'Latest Finish Time (LF) = the minimum of the latest start times beginning at node j. (For node N, this is the project completion time.)'", "14-cp-step2")
Q(C5, "What is the LF of the activities that end at the Finish node?",
  "The project completion time",
  ["0", "Their earliest start", "Their own duration"],
  "Step 2: 'For node N, this is the project completion time.' In ABC Associates, LF of J and K = 23.", "14-cp-step2")
Q(C5, "How is the Latest Start (LS) computed?",
  "LS = LF − t",
  ["LS = ES + t", "LS = EF − ES", "LS = max of the predecessors' EF"],
  "Step 2: 'Latest Start Time (LS) = (Latest Finish Time) − (Time to complete activity (i,j)).' ABC slide: LS = LF − t.", "14-cp-step2")
Q(C5, "What does the Latest Start (LS) of an activity mean?",
  "The latest time it can begin without delaying the entire project",
  ["The earliest time it can begin given its predecessors", "The time it actually started", "The latest time it can begin without delaying its successor"],
  "Step 2: LS 'is the latest time an activity can begin without delaying the entire project.'", "14-cp-step2")
Q(C5, "What does the Earliest Start (ES) of an activity mean?",
  "The earliest time it can begin without violating immediate predecessor requirements",
  ["The latest time it can begin without delaying the project", "The date written in the contract", "The time when all activities of the project start"],
  "Step 1: ES 'is the earliest time an activity can begin without violation of immediate predecessor requirements.'", "15-cp-step1")
Q(C5, "In which direction is the backward pass made?",
  "From the Finish node to the Start node",
  ["From the Start node to the Finish node", "From the critical path outwards", "From the longest activity to the shortest"],
  "Step 2: 'Make a backwards pass through the network as follows: Move sequentially backwards from the Finish node to the Start node.'", "14-cp-step2")
Q(C5, "Which values are computed in the forward pass?",
  "ES and EF",
  ["LS and LF", "Slack and free float", "PV and EV"],
  "Forward pass (step 1): Earliest Start and Earliest Finish. Backward pass (step 2): Latest Finish and Latest Start. Step 3: slack.", "15-cp-step1")
Q(C5, "What is the slack of an activity?",
  "LS − ES, or LF − EF",
  ["ES − LS, or EF − LF", "EF − ES", "LF − ES"],
  "Step 3: 'Slack = (Latest Start) − (Earliest Start), or = (Latest Finish) − (Earliest Finish).'", "13-cp-step3")
Q(C5, "Which question can PERT/CPM analysis answer, according to the course?",
  "What is the probability that the project will be completed by a specific date?",
  ["Who should be hired as project manager?", "Which supplier offers the lowest price?", "Which features should the product have?"],
  "Importance of PERT/CPM, question 4: 'What is the probability that the project will be completed by a specific date?'", "17-pert-cpm")
Q(C5, "Which question is NOT in the course's list of what PERT/CPM answers?",
  "Which features and functions should the product have?",
  ["When will the entire project be completed?", "Are there enough resources to finish on time?", "Is the money spent equal to, less than or greater than the budget?"],
  "The 8 PERT/CPM questions: completion date, critical activities, noncritical activities, probability of a date, on/behind/ahead of schedule, money vs budget, resources, crash analysis. Product features are the product scope.", "17-pert-cpm")
Q(C5, "What is 'crash analysis' in PERT/CPM?",
  "Finding the cheapest way to finish the project in a shorter time",
  ["Finding the activities that failed", "Computing the risk of an accident", "Removing activities from the scope"],
  "Importance of PERT/CPM, question 8: 'If the project is to be finished in a shorter amount of time, what is the best way to accomplish this at the least cost? (crash analysis)'", "17-pert-cpm")
Q(C5, "What are 'critical activities', according to the PERT/CPM slide?",
  "The ones that will delay the entire project if they are late",
  ["The ones with the highest cost", "The ones with the most resources", "The ones that can run late safely"],
  "Importance of PERT/CPM, question 2: 'What are the critical activities or tasks in the project, that is, the ones that will delay the entire project if they are late?'", "17-pert-cpm")
Q(C5, "What are 'noncritical activities'?",
  "The ones that can run late without delaying the whole project's completion time",
  ["The ones that must never start late", "The ones that are not in the scope", "The ones that cost nothing"],
  "Importance of PERT/CPM, question 3: 'Which are the noncritical activities, that is, the ones that can run late without delaying the whole project's completion time?'", "17-pert-cpm")
Q(C5, "In the course's time management definition, the critical path is 'usually defined as those activities with float…'",
  "less than or equal to a specified value, often zero",
  ["greater than the project duration", "exactly equal to their duration", "greater than their free float"],
  "Critical Path (time management slide): 'In a deterministic model, the critical path is usually defined as those activities with float less than or equal to a specified value, often zero. It is the longest path through the project.'", "23-time-float-cp")

# ABC Associates (course example)
Q(C5, "ABC Associates: what is the estimated project completion time?",
  "23 days",
  ["18 days", "20 days", "44 days (sum of all durations)"],
  "ABC table: 'The estimated project completion time is the Max EF at node 7 = 23.' (J ends at 22 and K at 23.)", "11-abc-times")
Q(C5, "ABC Associates: which activities form the critical path?",
  "A – C – F – I – K",
  ["A – D – J", "B – F – H – J", "B – G – K"],
  "ABC table: slack 0 (marked *) for A, C, F, I, K: 6 + 3 + 4 + 5 + 5 = 23 days.", "11-abc-times")
Q(C5, "ABC Associates: activity H has ES = 13 and takes 6 days. What is its EF?",
  "19",
  ["7", "13", "20"],
  "EF = ES + t = 13 + 6 = 19. ABC table: H 6 | 13 19 14 20 | slack 1.", "11-abc-times")
Q(C5, "ABC Associates: F and G both need B and C. B ends at 4 and C ends at 9. What is the ES of F?",
  "9",
  ["4", "6", "13"],
  "ES = the MAXIMUM of the EF of the immediate predecessors: max(4, 9) = 9.", "12-abc-predecessors")
Q(C5, "ABC Associates: H and I both need E (EF = 7) and F (EF = 13). What is their ES?",
  "13",
  ["7", "10", "20"],
  "ES = max of the predecessors' EF = max(7, 13) = 13. On the network, node 4 has ES = 13.", "10-network-example")
Q(C5, "ABC Associates: activity D (5 days) has LF = 20. What is its LS?",
  "15",
  ["6", "11", "25"],
  "LS = LF − t = 20 − 5 = 15. ABC table: D 5 | 6 11 15 20 | slack 9.", "11-abc-times")
Q(C5, "ABC Associates: what is the slack of activity G (ES 9, EF 11, LS 16, LF 18)?",
  "7",
  ["2", "9", "16"],
  "Slack = LS − ES = 16 − 9 = 7 (or LF − EF = 18 − 11 = 7).", "11-abc-times")
Q(C5, "ABC Associates: what is the LF of activity A?",
  "6",
  ["0", "9", "23"],
  "Backward pass: A is followed by C, D, E with LS 6, 15, 12. LF(A) = min(6, 15, 12) = 6.", "11-abc-times")
Q(C5, "ABC Associates: E (1 day) is followed by H (LS 14) and I (LS 13). What is the LF of E?",
  "13",
  ["14", "7", "12"],
  "LF = the MINIMUM of the latest starts of the activities that follow: min(14, 13) = 13. ABC table: E | 6 7 12 13.", "11-abc-times")
Q(C5, "ABC Associates: activity J (3 days) ends at the finish node. The project takes 23 days. What are its LF and LS?",
  "LF = 23, LS = 20",
  ["LF = 22, LS = 19", "LF = 20, LS = 17", "LF = 23, LS = 26"],
  "For the last node, LF = project completion time = 23. LS = 23 − 3 = 20. ABC table: J 3 | 19 22 20 23 | slack 1.", "11-abc-times")
Q(C5, "ABC Associates: B is delayed by 3 days. What happens to the project end date?",
  "Nothing: B has 5 days of slack",
  ["It moves by 3 days", "It moves by 5 days", "It moves by 8 days"],
  "B: ES 0, LS 5, slack 5. A delay smaller than the slack does not move the end of the project.", "11-abc-times")
Q(C5, "ABC Associates: activity I is delayed by 2 days. What is the new project completion time?",
  "25 days",
  ["23 days", "24 days", "21 days"],
  "I is critical (slack 0): any delay on it moves the project end by the same amount: 23 + 2 = 25 days.", "11-abc-times")

# programmatic small networks
nets = [
 ("N1", dict(A=3,B=5,C=2,D=4,E=3), dict(A=[],B=[],C=['A'],D=['A','B'],E=['C','D'])),
 ("N2", dict(A=4,B=2,C=6,D=3,E=1), dict(A=[],B=['A'],C=['A'],D=['B'],E=['C','D'])),
 ("N3", dict(A=2,B=7,C=4,D=3,E=5), dict(A=[],B=[],C=['A'],D=['B','C'],E=['C'])),
]
def desc(d, p):
    return "; ".join(f"{a} ({d[a]} d, after {'+'.join(p[a]) if p[a] else '—'})" for a in d)
for name, d, p in nets:
    r = cpm(d, p)
    D = desc(d, p)
    T = r['T']; crit = "–".join(r['crit'])
    tot = sum(d.values())
    Q(C5, f"Project: {D}. What is the project completion time?",
      f"{T} days",
      [f"{tot} days", f"{T-2} days", f"{T+3} days"],
      f"Forward pass: ES = max EF of predecessors, EF = ES + t. EF values: " + ", ".join(f"{a}={r['EF'][a]}" for a in d) + f". Completion time = max EF = {T}. (Adding all durations gives {tot}, which ignores parallel work.)", "15-cp-step1")
    paths = {"N1": ["A–C–E", "A–D–E", "B–C–E"], "N2": ["A–B–D–E", "A–B–E", "B–D–E"], "N3": ["B–D", "A–C–D", "B–C–E"]}[name]
    Q(C5, f"Project: {D}. Which activities are critical (slack 0)?",
      crit, paths,
      "Slack = LS − ES: " + ", ".join(f"{a}={r['TF'][a]}" for a in d) + f". The zero-slack activities {crit} form the longest path ({T} days).", "13-cp-step3")
    nc = [a for a in d if r['TF'][a] > 0][0]
    Q(C5, f"Project: {D}. What is the slack of activity {nc}?",
      f"{r['TF'][nc]} day" + ("s" if r['TF'][nc] != 1 else ""),
      [f"{r['TF'][nc]+2} days", "0 days", f"{d[nc]} days"],
      f"{nc}: ES = {r['ES'][nc]}, EF = {r['EF'][nc]}, LS = {r['LS'][nc]}, LF = {r['LF'][nc]}. Slack = LS − ES = {r['TF'][nc]}.", "13-cp-step3")

# ---------------- 6. Total float vs free float ----------------
Q(C6, "What is total float?",
  "The time an activity can be delayed without delaying the project completion date",
  ["The time an activity can be delayed without delaying its successor", "The time between the start and the end of the project", "The extra budget an activity may use"],
  "'Total float is the amount of time an activity can be delayed without delaying the project completion date. This is the type of Float that is commonly referred to as Float.'", "09-floats")
Q(C6, "What is free float?",
  "The time an activity can be delayed without delaying the early start of any successor",
  ["The time an activity can be delayed without delaying the project end", "The time an activity takes without any work effort", "The time between two milestones"],
  "Free Float 'is the amount of time that a schedule activity can be delayed without delaying the early start date of any successor or violating a schedule constraint.'", "09-floats")
Q(C6, "What is the total float formula?",
  "LS − ES, or LF − EF",
  ["ES (successor) − EF (current)", "EF − ES", "LF − ES"],
  "Total Float or Float = LS − ES or LF − EF (late start minus early start, or late finish minus early finish).", "09-floats")
Q(C6, "What is the free float formula?",
  "ES of the successor − EF of the current activity",
  ["LS − ES of the current activity", "LF of the successor − EF of the current activity", "EF of the successor − ES of the current activity"],
  "'Free Float = ES (of successor) − EF (of current)'. Subtract the Early Finish of the current activity from the Early Start of its successor.", "09-floats")
Q(C6, "Which other names are given in the course for 'float'?",
  "Slack, total float and path float",
  ["Free float and lag", "Buffer, reserve and contingency", "Work effort and duration"],
  "Project time management, Float: 'Also called slack, total float, and path float.' Free float is a different notion.", "23-time-float-cp")
Q(C6, "Float is described as 'a mathematical calculation'. What else does the course say about it?",
  "It can change as the project progresses and the plan changes",
  ["It is fixed once the schedule is approved", "It is always equal to zero on every activity", "It is decided by the client in the contract"],
  "Float: 'Float is a mathematical calculation, and can change as the project progresses and changes are made to the project plan.'", "23-time-float-cp")
Q(C6, "Free float is about flexibility at which level?",
  "The activity level: delaying it without delaying its successor",
  ["The project level: delaying without moving the end date", "The company level: moving people between projects", "The budget level: spending more than planned"],
  "'Free Float is about flexibility at the activity level. It is about the flexibility that an activity has in its execution without delaying its successor activity.'", "09-floats")
Q(C6, "Which is always true for any activity?",
  "Free float ≤ total float",
  ["Free float > total float", "Free float = total float + 1", "Total float = 0 when free float > 0"],
  "Not delaying the next activity is a stricter limit than not delaying the project end, so free float can never exceed total float. ABC: D has total 9 / free 8, H total 1 / free 0.", "09-floats", "Standard property of floats (e.g. PMBOK, schedule network analysis)")
Q(C6, "ABC Associates: what is the free float of activity G (EF 11; its successor K has ES 18)?",
  "7",
  ["2", "9", "0"],
  "Free Float = ES (successor) − EF (current) = 18 − 11 = 7. Here it equals G's total float (7).", "09-floats")
Q(C6, "ABC Associates: H has EF 19 and its successor J has ES 19. H's total float is 1. What is H's free float?",
  "0",
  ["1", "6", "19"],
  "Free float = 19 − 19 = 0. H can slip 1 day without delaying the project (total float 1) but any slip delays J's early start (free float 0).", "11-abc-times")
Q(C6, "ABC Associates: D (EF 11) is followed only by J (ES 19). What is D's free float?",
  "8",
  ["9", "5", "11"],
  "Free float = ES(J) − EF(D) = 19 − 11 = 8. D's total float is 9 (LS 15 − ES 6): the extra day is shared with H→J.", "11-abc-times")
Q(C6, "ABC Associates: B (EF 4) is followed by F and G (both ES 9). What is B's free float?",
  "5",
  ["4", "9", "0"],
  "Free float = min ES of successors − EF = 9 − 4 = 5. B's total float is also 5.", "12-abc-predecessors")
Q(C6, "An activity on the critical path has…",
  "zero total float and zero free float",
  ["zero total float but some free float", "some total float but zero free float", "the largest total float of the network"],
  "Critical activities have 0 slack (total float). Since free float ≤ total float, their free float is also 0.", "13-cp-step3")
Q(C6, "You delay an activity by its full free float. What happens?",
  "Its successors can still start at their early start; the project end does not move",
  ["The project end moves by the same amount", "All its successors are delayed", "Its total float becomes negative"],
  "Free float is the delay possible 'without delaying the early start date of any successor'. If successors are not delayed, the project end is not delayed either.", "09-floats")
Q(C6, "You delay an activity by more than its free float but less than its total float. What happens?",
  "Its successor starts later, but the project end date does not move",
  ["The project end date moves", "Nothing changes for any other activity", "The activity becomes impossible to schedule"],
  "Above free float, the successor's early start is delayed (it uses the successor's float), but below total float the project completion date is safe.", "09-floats")
Q(C6, "Which sentence correctly compares total float and free float?",
  "Total float protects the project finish date; free float protects the successor activity",
  ["Total float protects the successor; free float protects the project finish date", "Both protect only the project budget", "Both are always equal on every activity"],
  "'While Total Float is how much an activity can be delayed without affecting the project Finish date, Free Float is about how much an activity can be delayed without affecting its successor activity.'", "09-floats")
Q(C6, "Which is the type of float 'commonly referred to as Float'?",
  "Total float",
  ["Free float", "Project float", "Negative float"],
  "Total float: 'This is the type of Float that is commonly referred to as Float.'", "09-floats")
Q(C6, "On the network slide, node 5 has ES = 19 and LF = 20. What does the gap of 1 mean for activity J leaving node 5?",
  "J has 1 day of slack: it is not critical",
  ["J is critical because its ES is 19", "J lasts only 1 day", "J must start before day 19"],
  "J: ES 19, EF 22, LS 20, LF 23 → slack 1. The critical path goes 1→2→3→4→6→7 (red arrows), not through node 5.", "10-network-example")
Q(C6, "Activity X: ES 4, EF 9, LS 7, LF 12. Its only successor Y has ES 10. What are X's total float and free float?",
  "Total float 3, free float 1",
  ["Total float 1, free float 3", "Total float 3, free float 3", "Total float 5, free float 1"],
  "Total float = LS − ES = 7 − 4 = 3. Free float = ES(Y) − EF(X) = 10 − 9 = 1.", "09-floats")
Q(C6, "Activity X: ES 2, EF 6, LS 2, LF 6. What can you say about X?",
  "It is critical: total float 0",
  ["It has 4 days of float", "It has 2 days of free float", "It can be delayed 6 days"],
  "Total float = LS − ES = 2 − 2 = 0 → critical activity, and therefore free float is 0 too.", "13-cp-step3")
