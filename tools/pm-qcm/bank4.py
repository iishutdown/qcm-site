# Comprehension-only pass: drop questions that test which example/figure/author the course used,
# and add situation questions instead. Definitions stay.
from bank3 import Q, B

DROP = [
 "In the course example of a chemical processing plant", "In the chemical plant example", "Which of these is NOT one of the project examples",
 "Which real projects are given", "What budget range does the course give", "'Effecting change in a structure",
 "Which topics are listed in the content", "Which pair is listed among the project examples",
 "On the generic project lifecycle curve, what is on the vertical axis", "In the construction project lifecycle (per Morris)",
 "In the construction lifecycle, which event", "In the construction lifecycle, which milestone", "In which construction stage",
 "In the construction lifecycle, 'Final testing'", "What does the curve of the construction lifecycle show", "In the construction lifecycle, where does",
 "In the US DoD", "In the DoD", "In the pharmaceutical", "What do the generic, construction, defense",
 "How are the product scope and the project scope described",
 "In the arrow diagram on the Network Logic Diagram slide", "In the course's precedence diagram", "In the precedence diagram of the course",
 "The arrow and the precedence diagrams on the", "Which example does the course give", "What does the course say about software tools",
 "Which outputs do scheduling tools offer", "In the whiteboard example",
 "Which question can PERT/CPM analysis answer", "Which question is NOT in the course's list", "On the network slide, node 5",
 "What was the Planned Value previously", "What was the Earned Value previously", "Which PERT/CPM question links to cost",
]
for d_ in DROP: assert any(q['question'].startswith(d_) for q in B), d_
before = len(B)
B[:] = [q for q in B if not any(q['question'].startswith(d) for d in DROP)]
REMOVED = before - len(B)

C1 = "1. What is a project"; C2 = "2. Project lifecycle"; C4 = "4. Time management & networks"

Q(C1, "Which of these is a project rather than ongoing operations?",
  "Organising the company's one-off 50th anniversary event",
  ["Answering customer phone calls every working day of the year", "Producing 10,000 identical bottles a day on the same line", "Paying the staff salaries at the end of every month"],
  "A project is temporary (definite beginning and end) and gives a unique result. The anniversary event happens once and is new; the other three are repetitive operations with no end.", "02-features-1")
Q(C1, "Which of these is NOT a project?",
  "The weekly cleaning of the offices",
  ["Moving the company to a new building next spring", "Launching a new online shop for the brand", "Preparing a stand for one trade fair next March"],
  "Weekly cleaning repeats forever with the same result: no definite end and no unique result. The others start, end and deliver something new in that environment.", "02-features-1")
Q(C1, "A toy company develops a new Christmas toy. If it is ready in February, it will not sell. Which project feature does this show best?",
  "The opportunity (market window) is temporary, so the project has a limited time frame",
  ["The project team seldom outlives the project", "The project needs some innovation", "The budget can range from 10 k€ to many M€"],
  "Project features (1): 'The opportunity or market window is usually temporary, most projects have a limited time frame in which to produce the product or service.'", "02-features-1")
Q(C1, "An architect first fixes the number of rooms, then the floor plan, then the detailed drawings, then the building details. Which project feature is this?",
  "Progressive elaboration",
  ["Temporary team", "Finite duration", "Unique result"],
  "Progressive elaboration: the product is defined step by step, each step building on the previous one (like process engineering → layout → drawings → assembly in the chemical plant).", "03-features-2")
Q(C1, "Why can the detailed plan of a project usually not be written completely on day one?",
  "Because the product is defined step by step, and details come from earlier steps",
  ["Because projects never have a definite end, so no plan is possible", "Because the team is only hired after the project is finished", "Because a project's result is always exactly the same as a previous one"],
  "Progressive elaboration: 'A project occurs step by step to define the product or service.' Later details depend on decisions made in earlier steps.", "03-features-2")
Q(C1, "A bakery chain opens its first shop in Japan, using its usual French recipes. Is the result 'unique' in the course's sense?",
  "Yes: it has not been done before in that environment",
  ["No: the recipes already exist, so nothing is unique", "No: a result is unique only if it is new to the whole world", "Yes: but only because the budget is large"],
  "Unique result = 'doing something that has not been done before in the same environment'. A new country, market and site is a new environment, even with known recipes.", "02-features-1")
Q(C1, "Why do projects usually carry more uncertainty than routine work?",
  "They do something not done before in that environment, which may need innovation",
  ["They always use the newest technology available on the market", "They have no budget, so costs cannot be controlled", "Their teams are always larger than in routine work"],
  "Unique result: projects do something that has not been done before in the same environment and 'may require some innovation to be completed'. New work means less experience to rely on, so more uncertainty.", "02-features-1")
Q(C1, "A company merges two departments and changes who reports to whom, over 6 months. Is this a project?",
  "Yes: a temporary effort with a unique result, even though nothing physical is built",
  ["No: a project must always produce a physical object", "No: changes in staffing are always routine operations", "Only if it costs more than 1 M€"],
  "Changing the structure, staffing or style of an organisation is a project: it has a start and an end and a result that is new for that organisation.", "04-examples")
Q(C2, "In which part of the lifecycle are cost and staffing levels the highest?",
  "In the intermediate phases",
  ["In the initial phase", "In the final phase", "They are the same in every phase"],
  "Project Lifecycle curve: low in the initial phase, peak in the intermediate phases (one or more), then a quick drop in the final phase.", "05-lifecycle")
Q(C2, "At the end of the initial phase, the study shows the project will not be profitable. What does a milestone at that point allow?",
  "Stopping or redirecting the project before the costly phases start",
  ["Nothing: milestones only record dates", "Doubling the staff to finish faster", "Skipping straight to the final phase"],
  "A milestone is a 'defined state of the project' AND a 'decision point'. Deciding at the end of the cheap initial phase avoids spending the large budget of the intermediate phases.", "05-lifecycle")
Q(C2, "Looking at the lifecycle curve, why is it cheaper to change the project early than late?",
  "Little cost and few people are committed in the initial phase",
  ["The final phase has the most people working", "Costs are the same in all phases", "Changes are free once the project has started"],
  "The cost and staffing curve is low in the initial phase and peaks later. A change made early touches little work; a change made in the intermediate phases may undo a lot of costly work.", "05-lifecycle")
Q(C2, "What does a milestone mark, according to the course?",
  "A defined state of the project, used as a decision point between phases",
  ["The moment when the most people are working", "A task that needs the most work effort", "The end of every single activity"],
  "Project Lifecycle: 'Milestones: defined state of the project; decision point.' They sit at the boundaries between phases.", "05-lifecycle")
Q(C2, "Cumulative progress (or cost) of a project over time usually looks like an S. Where is it steepest?",
  "In the intermediate phases, when most of the work is done",
  ["At the very start, during the initial phase", "At the very end, during the final phase", "It is a straight line, the same slope all along"],
  "The slope of the S is the cost/work per month. It follows the lifecycle: slow in the initial phase, fast in the intermediate phases, slow again in the final phase.", "22-cost-scurve")
Q(C4, "Building permits take 3 months to be granted, but the team spends only 2 days on the paperwork. How should this activity appear in the schedule?",
  "With a 3-month duration, even though its work effort is only 2 days",
  ["With a 2-day duration, since that is the real work", "It should not appear: nobody works on it", "With a duration of 3 months plus 2 days"],
  "'Activity duration # activity work effort. Some activities (eg. getting authorisation, transportation time) can require a long time without any work-effort.' The schedule uses the duration.", "26-durations")
Q(C4, "In an activity-on-arrow diagram, activity E needs B and D, but B and D end at different nodes. How is this drawn?",
  "With a dummy activity (dotted arrow) linking D's end node to B's end node",
  ["By drawing E twice, once after B and once after D", "By merging B and D into a single activity", "It cannot be drawn in an arrow diagram"],
  "In the arrow diagramming method activities are arrows between event nodes. A dummy (dotted arrow, zero duration) carries an extra dependency without adding work.", "24-network-diagrams", "Dummy activities: standard ADM convention")
Q(C2, "A project is in its final phase. What do you expect for cost and staffing?",
  "They drop quickly as the work is completed and people leave the project",
  ["They reach their highest level of the whole project", "They stay exactly as in the intermediate phases", "They rise slowly, as in the initial phase"],
  "Project Lifecycle curve: after the peak of the intermediate phases, the cost and staffing level falls quickly in the final phase down to the finish.", "05-lifecycle")
C3 = "3. Scope management"
Q(C3, "Halfway through, the client asks for an extra feature. The change is approved. What should happen to the scope statement?",
  "It is revised to reflect the approved change",
  ["Nothing: the scope statement can never change", "It is thrown away and the project restarts", "The team adds the feature without writing it down"],
  "Scope Statement: 'As the project progresses, the scope statement may need to be revised or refined to reflect approved changes to the scope of the project.'", "27-scope-pmi")
Q(C3, "Two engineers disagree on whether a test bench is part of the delivery. Which document should settle it?",
  "The scope statement, the documented basis for project decisions",
  ["The Gantt chart of the project", "The cost baseline S-curve", "The quality control report"],
  "Scope Statement: 'provides a documented basis for making future project decisions and for confirming or developing common understanding of project scope among the stakeholders.'", "27-scope-pmi")
