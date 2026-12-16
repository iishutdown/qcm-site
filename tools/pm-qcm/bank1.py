# Question bank, part 1. Q(chapter, question, correct, [3 wrong], explanation, slide, ext=None)
B = []
def Q(ch, q, ok, wrong, ex, img, ext=None):
    assert len(wrong) == 3
    B.append(dict(chapter=ch, question=q, ok=ok, wrong=wrong, explanation=ex, img=img, ext=ext))

C1 = "1. What is a project"
C2 = "2. Project lifecycle"
C3 = "3. Scope management"

# ---------------- 1. Definitions / project features ----------------
Q(C1, "According to the course, which two features define a project?",
  "It is temporary and it produces a unique result",
  ["It is repetitive and it produces a standard result", "It is permanent and it follows an existing routine", "It has an unlimited budget and an open end date"],
  "Project features (1): a project is Temporary (definite beginning and definite end) and has a Unique result (something that has not been done before in the same environment).", "02-features-1")
Q(C1, "What does 'temporary' mean for a project?",
  "It has a definite beginning and a definite end",
  ["It is short, always less than one year long", "Its team members are hired only on short contracts", "Its result is used only for a short time"],
  "Project features (1), Temporary: 'A project has a definite beginning and definite end. The duration of a project is finite.' Temporary is about the duration of the project, not about how long the result lasts.", "02-features-1")
Q(C1, "What usually happens to the project team when the project ends?",
  "The team, as a team, seldom outlives the project",
  ["The team becomes a permanent department of the company", "The team automatically starts the next project together", "The team stays to operate the product for its whole life"],
  "Project features (1): 'The project team - as a team - seldom outlives the project. Most projects are performed by a team created for the sole purpose of performing the project.'", "02-features-1")
Q(C1, "Why do most projects have a limited time frame?",
  "Because the opportunity or market window is usually temporary",
  ["Because laws limit every project to a fixed length", "Because teams cannot work together for more than a year", "Because the budget is always spent in the first months"],
  "Project features (1): 'The opportunity or market window is usually temporary, most projects have a limited time frame in which to produce the product or service.'", "02-features-1")
Q(C1, "What makes the result of a project 'unique'?",
  "It has not been done before in the same environment",
  ["It is the only product the company will ever make", "It has never been done anywhere in the world before", "It is protected by a patent so nobody can copy it"],
  "Project features (1), Unique result: 'Projects involve doing something that has not been done before in the same environment.' It can exist elsewhere; what matters is that it is new in this environment.", "02-features-1")
Q(C1, "A company has already built 30 identical warehouses and builds a 31st one with the same plan, team and site type. Against the course definition, what is missing to call it a true project?",
  "A unique result: nothing new is done in this environment",
  ["A definite end: building work never finishes", "A budget: warehouses are built without one", "A team: nobody is needed to build a warehouse"],
  "A project is temporary AND gives a unique result, i.e. something 'that has not been done before in the same environment'. An exact repeat of routine work misses the unique-result feature (it is closer to operations).", "02-features-1")
Q(C1, "According to the course, what may a project require to be completed, because of its unique result?",
  "Some innovation",
  ["A new company created for it", "A permanent team after delivery", "An external audit at every step"],
  "Project features (1): 'The project may require some innovation to be completed.' This follows from doing something that has not been done before in the same environment.", "02-features-1")
Q(C1, "What is 'progressive elaboration'?",
  "The project occurs step by step to define the product or service",
  ["The budget is raised every month as the project goes", "All the details are fixed in the first meeting and frozen", "The team grows by one person at each new phase"],
  "Project features (2): 'A project occurs step by step to define the product or service, in a so called progressive elaboration process.'", "03-features-2")
Q(C1, "In the course example of a chemical processing plant, what is the first step and what is the last step?",
  "Define the chemical characteristics of the process, then final assembly",
  ["Detailed drawings first, then the chemical characteristics", "Manufacturing of the parts first, then the general plant layout", "Final assembly first, then the process engineering"],
  "Project features (2): the development 'begins with the process engineering to define the characteristics of the process, and ends with the final assembly'. Order: chemical characteristics → mechanical characteristics / general layout → detailed drawings → manufacturing → final assembly.", "03-features-2")
Q(C1, "In the chemical plant example, which step comes directly before 'Manufacturing of the parts'?",
  "Detailed drawings",
  ["Final assembly", "Define the chemical characteristics of the process", "Running the plant in production"],
  "Development of a chemical processing plant (Project features 2): define chemical characteristics → mechanical characteristics of process units and general plant layout → detailed drawings → manufacturing of the parts → final assembly.", "03-features-2")
Q(C1, "Which of these is NOT one of the project examples given in the course?",
  "Running the monthly payroll of a company",
  ["Designing a new transportation vehicle", "Running a campaign for political office", "Building a water system for a community in a developing country"],
  "The Examples slide lists new products, organisational change, a new vehicle, a new information system, a building, a water system, a political campaign, a new business process… Monthly payroll is repetitive operations, not temporary and unique.", "04-examples")
Q(C1, "Which real projects are given as examples in the course?",
  "METEOR in Paris, SAP in a multi-site company, the 98 World Cup",
  ["The daily running of the Paris metro and its ticket offices", "Monthly maintenance of an Airbus A380 fleet", "Yearly accounting closure of a multi-site company"],
  "Examples slide: METEOR (automatic underground railway in Paris), implementing SAP in a multi-sites company, the football World Cup in Paris in 98, going from 8 to 10 digits in a phone system, implementing the A380 in a company.", "04-examples")
Q(C1, "What budget range does the course give for projects?",
  "From 10 k€ to many M€",
  ["Always more than 100 M€", "Always under 1 M€", "Exactly the yearly budget of the company"],
  "Examples slide: 'budget from 10k€ to many M€'. Projects exist at every size.", "04-examples")
Q(C1, "'Effecting change in a structure, staffing or style of an organisation' is listed in the course as…",
  "an example of a project",
  ["an example of operations, not a project", "a quality control process", "a risk response strategy"],
  "It is the 2nd item of the Examples slide. A project does not need to produce a physical object: an organisational change is also temporary and unique.", "04-examples")
Q(C1, "Which topics are listed in the content of the Project Management introduction?",
  "Definitions, scope, time-quality-cost, human resources, information, risk",
  ["Accounting, marketing, sales, logistics, law, finance", "Definitions, scope, maintenance, recycling, sales, law", "Only scheduling and the critical path method"],
  "Content slide: Definitions – Project scope management – Time, quality, cost – Human resources management – Information management – Risk management.", "01-content")
Q(C1, "Going 'from 8 to 10 digits numbering in a phone system' is a project because…",
  "it is a one-time change with a start, an end and a new result",
  ["it is a service that phone operators run every day", "it costs less than 10 k€", "phone numbers are changed every year"],
  "It appears in the Examples slide. It is temporary (start and end) and gives a unique result in that environment, the two features of a project.", "04-examples")
Q(C1, "A project has a finite duration. Which statement is then TRUE?",
  "The product it creates can last much longer than the project",
  ["The product must be thrown away when the project ends", "The project must always last less than the market window", "The project ends only when the team decides to stop"],
  "'Temporary' applies to the project (definite beginning and end), not to its result: a building or a railway lasts decades after the project ends. (General PM knowledge, consistent with the Temporary slide.)", "02-features-1", "PMI, PMBOK Guide: 'temporary does not apply to the product created by the project'")
Q(C1, "Why is the plant layout decided only after the chemical characteristics are known?",
  "Because a project is elaborated progressively, each step using the previous one",
  ["Because the layout is the cheapest step and can be done last", "Because the drawings must be finished before the layout", "Because the layout is decided by the client at the end"],
  "Progressive elaboration (Project features 2): the product is defined step by step; the chemical characteristics feed the mechanical characteristics and the general plant layout, which then feed the detailed drawings.", "03-features-2")
Q(C1, "Which pair is listed among the project examples in the course?",
  "Constructing a building and developing a new information system",
  ["Cleaning a building and running an information system daily", "Renting a building and paying the IT licences", "Selling a building and archiving the old system"],
  "Examples slide: 'constructing a building or facility' and 'developing or acquiring a new or modified information system'.", "04-examples")
Q(C1, "Which statement about the project team is TRUE according to the course?",
  "Most projects are performed by a team created for the sole purpose of the project",
  ["The project team is always the same as the company's permanent department", "A project team must have more than 10 members", "The team members must stay after the project to run the product"],
  "Project features (1): 'Most projects are performed by a team created for the sole purpose of performing the project.'", "02-features-1")

# ---------------- 2. Lifecycle ----------------
Q(C2, "On the generic project lifecycle curve, what is on the vertical axis?",
  "Cost and staffing level",
  ["Percent of risk remaining", "Quality of the deliverables", "Number of milestones reached"],
  "Project Lifecycle slide: the y axis is 'Cost and Staffing level', the x axis is Time, from Start to Finish.", "05-lifecycle")
Q(C2, "How does the cost and staffing level change over a typical project lifecycle?",
  "Low at the start, peak in the intermediate phases, then drop in the final phase",
  ["High at the start, then decreasing steadily to the end", "Constant from start to finish", "Low all along, with a peak in the final phase"],
  "Project Lifecycle curve: low in the Initial Phase, rising to a peak in the Intermediate Phases (one or more), then falling quickly in the Final Phase.", "05-lifecycle")
Q(C2, "What is a milestone, according to the course?",
  "A defined state of the project and a decision point",
  ["A task that takes a lot of work-effort", "The total budget of a phase", "A person in charge of one phase"],
  "Project Lifecycle slide: 'Milestones: defined state of the project; decision point'. They sit between phases (blue triangles).", "05-lifecycle")
Q(C2, "Where are milestones placed on the lifecycle diagram?",
  "At the boundaries between phases",
  ["In the middle of each phase", "Only at the very start of the project", "Only after the project has finished"],
  "On the Project Lifecycle slide the triangles are on the dashed lines between Initial / Intermediate / Final phases: a milestone ends one phase and is a decision point for the next.", "05-lifecycle")
Q(C2, "How many intermediate phases can a project lifecycle have?",
  "One or more",
  ["Exactly one", "Exactly three", "None: only an initial and a final phase"],
  "Project Lifecycle slide: 'Intermediate Phases (one or more)'.", "05-lifecycle")
Q(C2, "In the construction project lifecycle (per Morris), what are the four stages in order?",
  "Feasibility, Planning & Design, Construction, Turnover & Startup",
  ["Planning & Design, Feasibility, Turnover, Construction", "Feasibility, Construction, Planning & Design, Turnover", "Design, Testing, Feasibility, Construction"],
  "Construction Project Lifecycle: Stage I Feasibility, Stage II Planning and Design, Stage III Construction, Stage IV Turnover and Startup.", "06-construction")
Q(C2, "In the construction lifecycle, which event ends Stage I (Feasibility)?",
  "The project 'GO' decision",
  ["Major contracts let", "Installation substantially complete", "Full operations"],
  "Construction Project Lifecycle: the Project 'GO' Decision closes Stage I; Major Contracts Let closes Stage II; Installation Substantially Complete closes Stage III; Full Operations ends Stage IV.", "06-construction")
Q(C2, "In the construction lifecycle, which milestone separates Planning & Design from Construction?",
  "Major contracts let",
  ["Project 'GO' decision", "Full operations", "Installation substantially complete"],
  "Construction Project Lifecycle (Morris): 'Major Contracts Let' is at the end of Stage II, before Stage III Construction.", "06-construction")
Q(C2, "In which construction stage are 'Cost and Schedule', 'Contract Terms and Conditions' and 'Detailed Planning' done?",
  "Stage II – Planning and Design",
  ["Stage I – Feasibility", "Stage III – Construction", "Stage IV – Turnover and Startup"],
  "Stage II Planning and Design: Base Design, Cost and Schedule, Contract Terms and Conditions, Detailed Planning.", "06-construction")
Q(C2, "In the construction lifecycle, 'Final testing' and 'Maintenance' belong to…",
  "Stage IV – Turnover and Startup",
  ["Stage I – Feasibility", "Stage II – Planning and Design", "Stage III – Construction"],
  "Stage IV Turnover and Startup: Final Testing, Maintenance. It ends with Full Operations.", "06-construction")
Q(C2, "What does the curve of the construction lifecycle show?",
  "Percent complete against life-cycle stage, in an S shape",
  ["Risk level against cost, as a straight line", "Number of workers against quality", "Budget left against number of contracts"],
  "Construction Project Lifecycle: the y axis is 'Percent Complete', the x axis is 'Life-Cycle Stage'; progress is slow in feasibility, fast in construction, slow again at turnover.", "06-construction")
Q(C2, "In the construction lifecycle, where does the curve rise fastest?",
  "During Stage III – Construction",
  ["During Stage I – Feasibility", "During Stage IV – Turnover", "It rises at the same speed in all stages"],
  "On the Morris S-curve, percent complete climbs steeply during Construction (manufacturing, delivery, civil works, installation) and flattens at the start and the end.", "06-construction")
Q(C2, "In the US DoD 5000.2 lifecycle, what are the four phases in order?",
  "Concept & Technology Development, System Development & Demonstration, Production & Deployment, Support",
  ["System Development, Concept Development, Support, Production", "Support, Production & Deployment, Concept Development, Demonstration", "Feasibility, Planning & Design, Construction, Turnover"],
  "Project Lifecycle: example US DOD 5000.2 (Figure 2-2): Concept and Technology Development → System Development and Demonstration → Production and Deployment → Support.", "07-dod")
Q(C2, "In the DoD 5000.2 lifecycle, where can a program enter the process?",
  "At Milestones A, B or C (or within phases)",
  ["Only at Milestone A", "Only after the Support phase", "Only at the IOC point"],
  "DOD 5000.2 slide: 'Process entry at Milestones A, B, or C (or within phases)'. Technology opportunities and user needs point to the three milestones.", "07-dod")
Q(C2, "In the DoD 5000.2 lifecycle, by which milestone at the latest must outyear funding be programmed?",
  "Milestone B",
  ["Milestone A", "Milestone C", "Full operational capacity"],
  "DOD 5000.2 slide: 'Program outyear funding when it makes sense, but no later than Milestone B'.", "07-dod")
Q(C2, "In the DoD lifecycle, 'Concept and Technology Development' belongs to which group?",
  "Pre-Systems Acquisition",
  ["Systems Acquisition", "Sustainment and Maintenance", "Production and Deployment"],
  "DOD 5000.2: Pre-Systems Acquisition = Concept & Technology Development; Systems Acquisition = System Development & Demonstration + Production & Deployment; Sustainment and Maintenance = Support.", "07-dod")
Q(C2, "In the pharmaceutical project lifecycle (per Murphy), how long does the whole lifecycle take?",
  "Ten plus years",
  ["About six months", "Two to three years", "Exactly five years"],
  "Pharmaceuticals Project Lifecycle (Figure 2-4): the arrow under the phases says 'Ten Plus Years'.", "08-pharma")
Q(C2, "In the pharmaceutical lifecycle, what is filed just before the clinical tests start?",
  "The IND (after the preclinical IND workup)",
  ["The NDA", "The patent for postregistration", "The approval request"],
  "Pharma lifecycle: Drug sourcing → Screening, lead identified → Preclinical IND workup → File IND → Phase I, II, III clinical tests → File NDA → Postregistration activity → Approval.", "08-pharma")
Q(C2, "In the pharmaceutical lifecycle, which activities run in parallel with Phase I–III clinical tests?",
  "Process development, formulation stability, metabolism and toxicology",
  ["Drug sourcing and screening", "Filing the IND and the patent process", "Postregistration activity and approval"],
  "In Figure 2-4, the Registration(s) Workup block shows Process Development, Formulation Stability, Metabolism and Toxicology in parallel with the Phase I, II and III clinical tests.", "08-pharma")
Q(C2, "What do the generic, construction, defense and pharmaceutical lifecycles in the course show?",
  "Each industry splits its projects into its own phases separated by milestones",
  ["All industries use exactly the same four phases", "Lifecycles are only used for construction projects", "A lifecycle has no milestones outside defense projects"],
  "The course shows a generic lifecycle (initial, intermediate, final phases with milestones) then three industry examples (Morris construction, DoD 5000.2, Murphy pharmaceuticals), each with its own phases and decision points.", "05-lifecycle")

# ---------------- 3. Scope ----------------
Q(C3, "What is the product scope?",
  "The features and functions that characterise a product or service",
  ["The work that must be done to deliver the product", "The list of people who work on the project", "The budget that the client approved"],
  "Project scope management: 'Product Scope: the features and functions that characterise a product or service.'", "28-product-project-scope")
Q(C3, "What is the project scope?",
  "The work that must be done to deliver a product with the specified features and functions",
  ["The features and functions that characterise the product", "The market in which the product will be sold", "The time window of the market opportunity"],
  "Project scope management: 'Project Scope: the work that must be done to deliver a product with the specified features and functions.'", "28-product-project-scope")
Q(C3, "For a new phone, 'a 6.1-inch screen and 20 h of battery life' describes…",
  "the product scope",
  ["the project scope", "the scope verification", "the quality assurance"],
  "These are features and functions that characterise the product, so product scope. The work to design, test and build it is the project scope.", "28-product-project-scope")
Q(C3, "For a new phone, 'design the case, test the battery, build 3 prototypes' describes…",
  "the project scope",
  ["the product scope", "the scope statement's justification", "the free float"],
  "Project scope = 'the work that must be done to deliver a product with the specified features and functions'. These are pieces of work, not features of the phone.", "28-product-project-scope")
Q(C3, "Project scope management ensures that the project includes…",
  "all the work required, and only the work required",
  ["as much work as the budget allows", "all the work the stakeholders ask for, even extra", "only the work of the critical path"],
  "PMI chap 5 definition: 'the processes required to ensure that the project includes all of the work required, and only the work required, to complete the project successfully.'", "27-scope-pmi")
Q(C3, "The team adds a feature nobody asked for, 'because it is cool'. Which part of the scope management definition does this break?",
  "'Only the work required'",
  ["'All of the work required'", "'Defined state of the project'", "'Formalizing acceptance of the scope'"],
  "Scope management means all the work required AND ONLY the work required. Extra unrequested work goes against the 'only' part.", "27-scope-pmi")
Q(C3, "According to PMI chap 5 (as in the course), project scope management consists of…",
  "initiation, scope planning, scope definition, scope verification and scope change control",
  ["planning, doing, checking and acting", "resource planning, cost estimating, cost budgeting and cost control", "quality planning, quality assurance and quality control"],
  "Project scope management (PMI chap 5): 'It consists of initiation, scope planning, scope definition, scope verification, and scope change control.' Plan-Do-Check-Act is the Deming cycle; the cost list is cost management.", "27-scope-pmi")
Q(C3, "What is scope definition?",
  "Subdividing the major deliverables into smaller, more manageable components",
  ["Formalizing acceptance of the project scope", "Writing the justification of the project", "Approving changes to the budget"],
  "Scope Definition: 'Subdividing the major deliverables into smaller, more manageable components to provide better control.'", "27-scope-pmi")
Q(C3, "Why are major deliverables subdivided into smaller components during scope definition?",
  "To provide better control",
  ["To make the project last longer", "To increase the number of milestones", "To avoid writing a scope statement"],
  "Scope Definition: subdividing deliverables 'into smaller, more manageable components to provide better control.'", "27-scope-pmi")
Q(C3, "What is scope verification?",
  "Formalizing acceptance of the project scope",
  ["Subdividing deliverables into smaller components", "Checking that tasks finish on time", "Measuring the actual cost of the work"],
  "Scope Verification: 'Formalizing acceptance of the project scope.'", "27-scope-pmi")
Q(C3, "What is scope planning?",
  "Progressively elaborating the work, including writing a scope statement",
  ["Formalizing acceptance of the project scope", "Monitoring results against quality standards", "Choosing the critical path of the network"],
  "Scope Planning: 'The process of progressively elaborating the work of the project, which includes developing a written scope statement that includes the project justification, the major deliverables, and the project objectives.'", "27-scope-pmi")
Q(C3, "Which three items does the written scope statement include, according to the course?",
  "The project justification, the major deliverables and the project objectives",
  ["The team names, the salaries and the office locations", "The critical path, the float and the milestones", "The PV, the EV and the AC"],
  "Scope Planning: the written scope statement 'includes the project justification, the major deliverables, and the project objectives.'", "27-scope-pmi")
Q(C3, "What does the scope statement provide?",
  "A documented basis for future project decisions and a common understanding among stakeholders",
  ["A fixed list that can never be changed once signed", "The detailed cost of every single activity", "The schedule with start and finish dates"],
  "Scope Statement: 'provides a documented basis for making future project decisions and for confirming or developing common understanding of project scope among the stakeholders.'", "27-scope-pmi")
Q(C3, "Can the scope statement change during the project?",
  "Yes, it may be revised to reflect approved changes to the scope",
  ["No, it is frozen once it is written", "Yes, any team member can change it at any time", "Only if the project is cancelled"],
  "Scope Statement: 'As the project progresses, the scope statement may need to be revised or refined to reflect approved changes to the scope of the project.' Note: approved changes, not any change.", "27-scope-pmi")
Q(C3, "The client signs a document saying the delivered scope is accepted. Which process is this?",
  "Scope verification",
  ["Scope definition", "Scope planning", "Quality planning"],
  "Scope Verification = 'Formalizing acceptance of the project scope'. A formal sign-off is exactly that.", "27-scope-pmi")
Q(C3, "The team splits 'build the plant' into 'civil works', 'piping', 'electrical'… Which scope process is this?",
  "Scope definition",
  ["Scope verification", "Scope change control", "Initiation"],
  "Scope Definition = subdividing the major deliverables into smaller, more manageable components to provide better control.", "27-scope-pmi")
Q(C3, "How are the product scope and the project scope described, according to the course?",
  "Both are described and detailed with specific tools",
  ["Only the product scope is written down", "Only the project scope is written down", "Neither: they stay informal"],
  "Project scope management slide: 'Both scopes are described and detailed with specific tools.'", "28-product-project-scope")
Q(C3, "Project scope management is defined by PMI as…",
  "a subset of project management",
  ["a subset of quality management", "the whole of project management", "a part of cost control only"],
  "PMI chap 5: 'Project Scope Management. A subset of project management that includes the processes required to ensure that the project includes all of the work required, and only the work required…'", "27-scope-pmi")
Q(C3, "Scope planning is described as a process of…",
  "progressive elaboration of the work of the project",
  ["formal acceptance of the deliverables", "monitoring specific project results", "subtracting early start from late start"],
  "Scope Planning: 'The process of progressively elaborating the work of the project…' It links to the progressive elaboration feature of projects.", "27-scope-pmi")
Q(C3, "Which statement mixes up product scope and project scope?",
  "'The product scope is the work needed to build the product'",
  ["'The product scope is the features and functions of the product'", "'The project scope is the work to deliver the specified product'", "'Both scopes are detailed with specific tools'"],
  "The work needed to build the product is the PROJECT scope. The product scope is the features and functions that characterise the product.", "28-product-project-scope")
