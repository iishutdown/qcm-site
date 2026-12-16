from bank2 import Q, B

C7 = "7. Cost management"
C8 = "8. Quality management"
C9 = "9. Risk management"
EVX = "PMI, PMBOK Guide – earned value management (SV = EV − PV, CV = EV − AC, SPI = EV/PV, CPI = EV/AC)"

# ---------------- 7. Cost ----------------
Q(C7, "Which four processes does cost management include, according to the course?",
  "Resource planning, cost estimating, cost budgeting, cost control",
  ["Initiation, scope planning, scope definition, scope verification", "Plan, do, check, act", "Quality planning, quality assurance, quality control, audit"],
  "Project Cost management: 'cost management includes the following processes: Resource planning – Cost estimating – Cost budgeting – Cost control.'", "22-cost-scurve")
Q(C7, "What is the Planned Value (PV)?",
  "The physical work scheduled, plus the authorized budget to accomplish it",
  ["The physical work accomplished, plus the authorized budget for it", "The total costs actually incurred for the work done", "The money left in the budget at the end"],
  "Planned Value (PV): 'The physical work scheduled, plus the authorized budget to accomplish the scheduled work.'", "21-cost-values")
Q(C7, "What is the Earned Value (EV)?",
  "The physical work accomplished, plus the authorized budget for this work",
  ["The physical work scheduled, plus the authorized budget for it", "The total costs incurred during the period", "The profit made by the project"],
  "Earned Value (EV): 'The physical work accomplished plus the authorized budget for this work. The sum of the approved cost estimates … for activities (or portions of activities) completed during a given period.'", "21-cost-values")
Q(C7, "What is the Actual Cost (AC)?",
  "The total costs incurred in accomplishing work during a given period",
  ["The authorized budget of the scheduled work", "The approved estimate of the work completed", "The total budget of the project at the end"],
  "Actual Cost (AC): 'Total costs incurred that must relate to whatever cost was budgeted within the planned value and earned value … in accomplishing work during a given time period.'", "21-cost-values")
Q(C7, "What was the Planned Value previously called?",
  "BCWS – budgeted cost of work scheduled",
  ["BCWP – budgeted cost of work performed", "ACWP – actual cost of work performed", "BAC – budget at completion"],
  "PV: 'Previously, this was called the budgeted costs for work scheduled (BCWS).'", "21-cost-values")
Q(C7, "What was the Earned Value previously called?",
  "BCWP – budgeted cost of work performed",
  ["BCWS – budgeted cost of work scheduled", "ACWP – actual cost of work performed", "EAC – estimate at completion"],
  "EV: 'Previously called the budgeted cost of work performed (BCWP) for an activity or group of activities.'", "21-cost-values")
Q(C7, "Which costs can the Actual Cost include, according to the course?",
  "Direct labor hours alone, direct costs alone, or all costs including indirect costs",
  ["Only direct labor hours, never other costs", "Only indirect costs such as rent", "Only the costs that were not in the budget"],
  "AC: whatever was budgeted in PV and EV, 'which can sometimes be direct labor hours alone, direct costs alone, or all costs including indirect costs'. AC must use the same basis as PV and EV.", "21-cost-values")
Q(C7, "Why must AC 'relate to whatever cost was budgeted within the PV and EV'?",
  "So the three values are measured on the same basis and can be compared",
  ["So the actual cost is always equal to the planned value", "So indirect costs are always left out", "So the client pays only the earned value"],
  "AC must relate to 'whatever cost was budgeted within the planned value and earned value'. If PV counts only labor hours, AC must count only labor hours too, otherwise the comparison is meaningless.", "21-cost-values")
Q(C7, "Can the Earned Value include overhead?",
  "Yes, the approved cost estimates may include overhead allocation",
  ["No, EV only counts direct labor", "Only if the project is late", "Only after the project is finished"],
  "EV: 'The sum of the approved cost estimates (may include overhead allocation) for activities (or portions of activities) completed during a given period.'", "21-cost-values")
Q(C7, "What does the S-curve of the cost baseline show?",
  "The cumulative cost over time, reaching the total budget at the finish",
  ["The cost per month, highest at the start", "The number of risks over time", "The quality level reached at each phase"],
  "The S-Curve of cost baseline: y axis 'Cumulative values M€', up to the 'Total budget of the project' at Finish; x axis Time.", "22-cost-scurve")
Q(C7, "Why is the cost baseline shaped like an S?",
  "Spending is slow in the initial phase, fast in the intermediate phases, slow in the final phase",
  ["Spending is fast at the start and stops in the middle", "Spending is the same every month", "Spending is fast only in the final phase"],
  "Cumulative cost follows the lifecycle: low cost/staffing in the initial phase, a peak in the intermediate phases (steep part of the S), then a drop in the final phase (flat top).", "22-cost-scurve")
Q(C7, "At the Finish point of the cost baseline S-curve, the cumulative value equals…",
  "the total budget of the project",
  ["zero", "the planned value of the first phase", "the cost of the critical path only"],
  "On the S-curve slide, the dashed line at the top is labelled 'Total budget of the project' and the curve reaches it at Finish.", "22-cost-scurve")
Q(C7, "On a given date: PV = 100 k€, EV = 80 k€. What does this tell you?",
  "Less work was done than scheduled: the project is behind schedule",
  ["The project is ahead of schedule", "The project is over budget", "The project is under budget"],
  "EV (work accomplished) < PV (work scheduled): you have done less work than planned → behind schedule. Schedule variance SV = EV − PV = −20 k€. Budget questions need AC.", "21-cost-values", EVX)
Q(C7, "On a given date: EV = 80 k€, AC = 95 k€. What does this tell you?",
  "The work done cost more than its budget: the project is over budget",
  ["The project is under budget", "The project is ahead of schedule", "The project is exactly on budget"],
  "AC (what you spent) > EV (budget of the work done): over budget. Cost variance CV = EV − AC = −15 k€.", "21-cost-values", EVX)
Q(C7, "PV = 50 k€, EV = 60 k€, AC = 55 k€. Which statement is TRUE?",
  "Ahead of schedule and under budget",
  ["Behind schedule and over budget", "Ahead of schedule and over budget", "Behind schedule and under budget"],
  "SV = EV − PV = +10 k€ (more work done than planned → ahead). CV = EV − AC = +5 k€ (work done cost less than its budget → under budget).", "21-cost-values", EVX)
Q(C7, "EV = 120 k€ and AC = 100 k€. What is the cost performance index CPI?",
  "1.2",
  ["0.83", "20 k€", "2.2"],
  "CPI = EV / AC = 120 / 100 = 1.2 (> 1 means under budget). 0.83 is AC/EV, the wrong way round; 20 k€ is the cost variance.", "21-cost-values", EVX)
Q(C7, "EV = 45 k€ and PV = 60 k€. What is the schedule performance index SPI?",
  "0.75",
  ["1.33", "−15 k€", "105 k€"],
  "SPI = EV / PV = 45 / 60 = 0.75 (< 1 means behind schedule). −15 k€ is the schedule variance EV − PV.", "21-cost-values", EVX)
Q(C7, "Which comparison tells you if the project is on budget for the work done?",
  "EV compared with AC",
  ["PV compared with EV", "PV compared with the total budget", "AC compared with the planned value only"],
  "To judge cost, compare what the done work should have cost (EV) with what it actually cost (AC). PV vs EV is about schedule.", "21-cost-values", EVX)
Q(C7, "Which PERT/CPM question links to cost management?",
  "On any given date, is the money spent equal to, less than, or greater than the budgeted amount?",
  ["When will the entire project be completed?", "Which are the noncritical activities?", "Are there enough resources to finish on time?"],
  "Importance of PERT/CPM, question 6: 'On any given date, is the money spent equal to, less than, or greater than the budgeted amount?' This is what PV, EV and AC measure.", "17-pert-cpm")
Q(C7, "Which value measures the budget of the work actually completed, whatever it really cost?",
  "Earned Value (EV)",
  ["Actual Cost (AC)", "Planned Value (PV)", "Total budget of the project"],
  "EV = physical work accomplished plus the authorized budget for this work. It values the done work at its budgeted cost, not at what it actually cost (that is AC).", "21-cost-values")

# ---------------- 8. Quality ----------------
Q(C8, "What is quality planning?",
  "Identifying which quality standards are relevant to the project, and how to satisfy them",
  ["Monitoring specific results to see if they comply with standards", "Evaluating overall performance regularly to give confidence", "Deciding on changes needed to improve the process"],
  "Quality Planning: 'Identifying which quality standards are relevant to the project, and determining how to satisfy them.'", "19-quality")
Q(C8, "What is quality assurance (QA)?",
  "Evaluating overall project performance regularly, to provide confidence the project will satisfy the standards",
  ["Monitoring specific project results to see if they comply with the standards", "Identifying which quality standards are relevant to the project", "Formalizing acceptance of the project scope"],
  "Quality Assurance: '1) The process of evaluating overall project performance on a regular basis to provide confidence that the project will satisfy the relevant quality standards. 2) The organizational unit that is assigned responsibility for quality assurance.'", "19-quality")
Q(C8, "What is quality control (QC)?",
  "Monitoring specific project results to see if they comply, and finding ways to eliminate causes of bad performance",
  ["Evaluating overall project performance on a regular basis", "Identifying which quality standards are relevant", "Planning the budget for quality activities"],
  "Quality Control: '1) The process of monitoring specific project results to determine if they comply with relevant quality standards and identifying ways to eliminate causes of unsatisfactory performance. 2) The organizational unit…'", "19-quality")
Q(C8, "QA and QC each have two meanings in the course. What is the second meaning?",
  "The organizational unit that is assigned responsibility for it",
  ["The document that lists the standards", "The client who accepts the deliverables", "The cost of the quality activities"],
  "Both definitions end with '2) The organizational unit that is assigned responsibility for quality assurance / quality control.'", "19-quality")
Q(C8, "An inspector measures 50 welded parts and rejects 3 that are out of tolerance. Which process is this?",
  "Quality control",
  ["Quality planning", "Quality assurance", "Scope verification"],
  "Monitoring specific project results to determine if they comply with the standards = quality control.", "19-quality")
Q(C8, "Every month, a team audits how the whole project is run, to give confidence it will meet the standards. Which process is this?",
  "Quality assurance",
  ["Quality control", "Quality planning", "Cost control"],
  "Evaluating overall project performance on a regular basis to provide confidence = quality assurance. QC looks at specific results; QA looks at overall performance.", "19-quality")
Q(C8, "At the start, the team decides that the bridge must meet Eurocode standards and how they will check it. Which process is this?",
  "Quality planning",
  ["Quality control", "Quality assurance", "Scope definition"],
  "Identifying which quality standards are relevant to the project, and determining how to satisfy them = quality planning.", "19-quality")
Q(C8, "Quality management applies to…",
  "project activities and project results (deliverables, components)",
  ["only the final product delivered to the client", "only the people working on the project", "only the documents of the project"],
  "Project quality management: 'Quality management applies to: project activities, and project results (deliverables, components) to fulfil quality objectives.'", "20-deming")
Q(C8, "What are the four steps of the Deming cycle, in order?",
  "Plan, Do, Check, Act",
  ["Plan, Check, Do, Act", "Do, Plan, Act, Check", "Act, Plan, Check, Do"],
  "The Deming Cycle: PLAN → DO → CHECK → ACT, then back to PLAN.", "20-deming")
Q(C8, "In the Deming cycle, what happens in the PLAN step?",
  "Design or revise business process components to improve results",
  ["Implement the plan and measure its performance", "Assess the measurements and report to decision makers", "Decide on changes needed to improve the process"],
  "PLAN: 'Design or revise business process components to improve results.'", "20-deming")
Q(C8, "In the Deming cycle, what happens in the DO step?",
  "Implement the plan and measure its performance",
  ["Design or revise the business process", "Assess the measurements and report the results", "Decide on changes needed to improve the process"],
  "DO: 'Implement the plan and measure its performance.'", "20-deming")
Q(C8, "In the Deming cycle, what happens in the CHECK step?",
  "Assess the measurements and report the results to decision makers",
  ["Implement the plan and measure its performance", "Design or revise business process components", "Decide on changes needed to improve the process"],
  "CHECK: 'Assess the measurements and report the results to decision makers.'", "20-deming")
Q(C8, "In the Deming cycle, what happens in the ACT step?",
  "Decide on changes needed to improve the process",
  ["Implement the plan and measure it", "Assess the measurements", "Design the business process for the first time"],
  "ACT: 'Decide on changes needed to improve the process.' Then the cycle starts again with PLAN.", "20-deming")
Q(C8, "Which Deming step comes right after CHECK?",
  "ACT",
  ["PLAN", "DO", "CHECK again"],
  "The cycle is PLAN → DO → CHECK → ACT → PLAN…", "20-deming")
Q(C8, "A team measured the new process last month and now reports to management that defects went down 20%. Which Deming step is this?",
  "CHECK",
  ["PLAN", "DO", "ACT"],
  "Assessing the measurements and reporting the results to decision makers = CHECK.", "20-deming")
Q(C8, "Why is the Deming cycle drawn as a circle?",
  "Because it repeats: after ACT comes a new PLAN, for continuous improvement",
  ["Because all four steps happen at the same time", "Because it is used only once, at the end of the project", "Because the four steps can be done in any order"],
  "The arrows go PLAN → DO → CHECK → ACT and back to PLAN: each turn improves the process again.", "20-deming")
Q(C8, "What is the main difference between QA and QC?",
  "QA evaluates overall performance to give confidence; QC monitors specific results against standards",
  ["QA monitors specific results; QC evaluates overall performance", "QA is done by the client; QC by the supplier", "QA happens only at the end; QC only at the start"],
  "QA: 'evaluating overall project performance on a regular basis to provide confidence'. QC: 'monitoring specific project results to determine if they comply with relevant quality standards'.", "19-quality")
Q(C8, "QC finds the cause of a defect and proposes a way to remove it. Is this part of QC according to the course?",
  "Yes: QC includes identifying ways to eliminate causes of unsatisfactory performance",
  ["No: QC only measures, it never looks for causes", "No: this belongs to scope verification", "No: this belongs to risk management only"],
  "QC = monitoring specific results 'and identifying ways to eliminate causes of unsatisfactory performance'.", "19-quality")
Q(C8, "Quality management aims to…",
  "fulfil quality objectives",
  ["reduce the project budget", "shorten the critical path", "formalize acceptance of the scope"],
  "Project quality management: quality management applies to project activities and project results 'to fulfil quality objectives'.", "20-deming")
Q(C8, "Which list contains the three quality processes of the course?",
  "Quality planning, quality assurance, quality control",
  ["Plan, do, check", "Resource planning, cost estimating, cost control", "Scope planning, scope definition, scope verification"],
  "Project quality management slide: Quality Planning, Quality Assurance (QA), Quality Control (QC).", "19-quality")

# ---------------- 9. Risk ----------------
Q(C9, "What is a project risk, according to the course?",
  "An uncertain event or condition that, if it occurs, has a positive or negative effect on a project objective",
  ["An event that is certain to happen and always harms the project", "Any problem that has already happened in the project", "A negative event that affects only the budget"],
  "What is risk?: 'Project risk is an uncertain event or condition, that, if it occurs, has a positive or a negative effect on a project objective (cost, time, quality).'", "18-risk")
Q(C9, "Can a risk have a positive effect?",
  "Yes, a risk can have a positive or a negative effect on an objective",
  ["No, a risk is always negative", "Only if it never occurs", "Only for the cost objective"],
  "The course definition says 'has a positive or a negative effect on a project objective'. Positive risks are opportunities.", "18-risk")
Q(C9, "Which project objectives can a risk affect, according to the course?",
  "Cost, time, quality",
  ["Only cost", "Scope, staff, salary", "Only time"],
  "Risk definition: '…a positive or a negative effect on a project objective (cost, time, quality).'", "18-risk")
Q(C9, "According to the course, a risk has…",
  "a cause and, if it occurs, a consequence",
  ["a consequence but no cause", "a cause but never a consequence", "a fixed date when it will happen"],
  "What is risk?: 'A risk has a cause and, if it occurs, a consequence.'", "18-risk")
Q(C9, "Which two aspects of a risk are considered in risk management?",
  "Probability and impact (severity)",
  ["Cause and owner", "Cost and duration", "Product scope and project scope"],
  "What is risk?: 'In risk management, probability and impact (severity) of the risks are considered.'", "18-risk")
Q(C9, "'The supplier may deliver the steel late, which would delay the building by 3 weeks.' What is the consequence here?",
  "The building delayed by 3 weeks",
  ["The supplier", "The steel", "The possibility of late delivery"],
  "A risk has a cause (the supplier may deliver late) and, if it occurs, a consequence (3 weeks' delay on the time objective).", "18-risk")
Q(C9, "Which of these is a risk, by the course definition?",
  "Heavy rain might stop the civil works next month",
  ["The crane broke down yesterday", "The project budget is 2 M€", "The critical path is A–C–F–I–K"],
  "A risk is an UNCERTAIN event that may happen. The broken crane has already happened (it is an issue, not a risk); the budget and the critical path are facts.", "18-risk")
Q(C9, "A new cheaper material may become available during the project and cut costs by 10%. In the course's terms, this is…",
  "a risk with a positive effect on the cost objective",
  ["not a risk, because risks are always negative", "a quality control result", "a scope verification"],
  "Risk = uncertain event or condition that, if it occurs, has a positive or a negative effect on an objective (here, cost).", "18-risk")
Q(C9, "Two risks: R1 has high probability and low impact, R2 low probability and very high impact. What does the course say risk management looks at?",
  "Both probability and impact (severity) of each risk",
  ["Only probability, so R1 matters most", "Only impact, so R2 matters most", "Neither: only the cause"],
  "'In risk management, probability and impact (severity) of the risks are considered.' Both dimensions are needed to rank R1 and R2.", "18-risk")
Q(C9, "Which statement about risk is FALSE according to the course?",
  "A risk is an event that has already occurred",
  ["A risk is uncertain", "A risk can affect cost, time or quality", "A risk has a cause and possibly a consequence"],
  "A risk is an UNCERTAIN event or condition that may occur. Once it has occurred it is no longer uncertain.", "18-risk")
