// Generated question bank: 10 versions. Edit the bank scripts, not this file.
window.QCM_VERSIONS = [
 {
  "name": "Version 1",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "You need a material for an electrical wire. Using the materials-class table, which family fits and why?",
    "choices": [
     "A glass, because it is transparent",
     "A ceramic, because it is corrosion resistant",
     "A metal, because metals are good electrical conductors (free electrons) and ductile enough to draw into wire",
     "A polymer, because it has a low density"
    ],
    "answer": 2,
    "explanation": "Materials-class table: metals are strong, dense, ductile, good electrical and heat conductors (applications: electrical wiring). Chapter 2 explains conductivity by the electron sea of metallic bonding.",
    "image": "pages/L1-9.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 9",
    "ext": null
   },
   {
    "chapter": "1. Introduction & properties",
    "question": "Two materials have the same strength, but one has twice the density. For a hanging cable that must carry its own weight over a long span, which is better and why?",
    "choices": [
     "The denser one: denser materials are always more ductile",
     "Both are the same: only strength matters",
     "The lighter one: the cable's own weight adds to the load, so strength/density matters, not strength alone",
     "The denser one: weight helps keep the cable straight"
    ],
    "answer": 2,
    "explanation": "The 'Quest for newer materials' graph plots strength/density over time: aramid and carbon fibres win because they give strength with little weight. When self-weight loads the part, strength per density is the right comparison.",
    "image": "pages/L1-6.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 6",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Order these from weakest to strongest bond energy: H₂O hydrogen bond, Ar van der Waals, Fe metallic, MgO ionic.",
    "choices": [
     "Ar < H₂O < Fe < MgO",
     "Fe < Ar < MgO < H₂O",
     "MgO < Fe < H₂O < Ar",
     "H₂O < Ar < MgO < Fe"
    ],
    "answer": 0,
    "explanation": "Table 2.3: Ar 7.7, H₂O 51, Fe 406, MgO 1000 kJ/mol. Secondary bonds are one to two orders of magnitude weaker than primary bonds.",
    "image": "pages/L23-16.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 16",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Carbon has 4 valence electrons. What does the 8 − N′ rule predict, and which material confirms it?",
    "choices": [
     "8 bonds per atom, as in BCC",
     "12 bonds per atom, as in FCC metals",
     "4 bonds per atom, as in diamond where each C is bonded to 4 neighbours",
     "1 bond per atom, as in Cl₂"
    ],
    "answer": 2,
    "explanation": "Covalent bonding slide: 8 − N′ = 8 − 4 = 4 (e.g. CH₄). Chapter 5 covalent slide: in diamond each carbon bonds to four others at the corners of a tetrahedron.",
    "image": "pages/L23-11.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 11",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Iron changes from BCC (α) to FCC (γ) at 912 °C on heating. What happens to its volume at that moment, ignoring thermal expansion?",
    "choices": [
     "It expands, because FCC has more atoms per cell",
     "Nothing: the volume per atom is the same",
     "It doubles, because FCC has twice as many atoms per cell",
     "It shrinks slightly, because FCC packs atoms more densely (0.74 vs 0.68)"
    ],
    "answer": 3,
    "explanation": "APF slide: FCC 0.74 > BCC 0.68, so the same atoms take less space in FCC. More atoms per cell (4 vs 2) does not matter; what counts is the fraction of space filled. The Fe–C diagram (Ch. 4) shows α → γ at 912 °C.",
    "image": "pages/L23-25.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 25",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 3 (metallic crystal structures, density computations)"
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Glass and quartz are both SiO₂. What is the structural difference?",
    "choices": [
     "Glass is a metal",
     "Quartz is amorphous and glass is crystalline",
     "Glass contains no oxygen",
     "Quartz is crystalline (long-range order); glass has the same local Si–O links but no long-range order"
    ],
    "answer": 3,
    "explanation": "'Atoms packing in glasses' slide: (a) crystalline silica, (b) glassy or amorphous silica: same Si–O units, but in (b) the rings are irregular, with no repeating pattern.",
    "image": "pages/L23-29.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 29",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Copper: FCC, a = 0.3615 nm, M = 63.5 g/mol, N_A = 6.022×10²³. What density do you calculate?",
    "choices": [
     "≈ 4.5 g/cm³",
     "≈ 17.8 g/cm³",
     "≈ 2.2 g/cm³",
     "≈ 8.9 g/cm³"
    ],
    "answer": 3,
    "explanation": "ρ = n·M / (a³·N_A) with n = 4 atoms per FCC cell (APF slide). a³ = (0.3615×10⁻⁷ cm)³ = 4.72×10⁻²³ cm³ → ρ = 4 × 63.5 / (4.72×10⁻²³ × 6.022×10²³) ≈ 8.9 g/cm³, matching the appendix value for copper (8.9 Mg/m³).",
    "image": "pages/L23-25.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 25",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 3 (metallic crystal structures, density computations)"
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why do grain boundaries in a well-annealed metal meet in 'three-somes' at about 120°?",
    "choices": [
     "Because crystals are hexagonal",
     "Because the eutectic is lamellar",
     "This balances the grain-boundary tensions and minimises the total boundary energy",
     "Because dislocations meet at 120°"
    ],
    "answer": 2,
    "explanation": "Fig 2.6: like soap films, boundaries flatten and meet in 120° three-somes to balance surface tensions; grains become tetrakaidecahedra when boundary energy dominates.",
    "image": "pages/C4-31.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 31",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why is Ti–6Al–4V used for surgical implants and airframes, from the appendix?",
    "choices": [
     "It is the cheapest metal",
     "It is very soft and ductile like pure lead",
     "It is the best electrical conductor",
     "It is light, very strong, very corrosion resistant, with a high melting point"
    ],
    "answer": 3,
    "explanation": "Appendix 'Generic titanium-based metals': Ti–6Al4V: light, very strong, excellent corrosion resistance, high melting point, good creep resistance: turbofans, airframes, chemical plant, surgical implants. Density 4.4, yield 800–900 MPa.",
    "image": "pages/C4-38.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 38",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "The same Pb–40 wt% Sn alloy is just ABOVE 183 °C (α = 19.2 wt% Sn, liquid = 61.9 wt% Sn). What fraction is liquid?",
    "choices": [
     "≈ 0.27",
     "≈ 0.51",
     "≈ 0.49",
     "≈ 0.73"
    ],
    "answer": 2,
    "explanation": "W_L = (C₀ − C_α)/(C_L − C_α) = (40 − 19.2)/(61.9 − 19.2) = 20.8/42.7 ≈ 0.49. This liquid becomes eutectic at 183 °C, so ≈ 49% of the final microstructure is eutectic and ≈ 51% primary α.",
    "image": "pages/C4-23.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 23",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "In the α + L region, a tie line at temperature T gives C_α and C_L. What happens to these compositions as the alloy cools?",
    "choices": [
     "They follow the solidus and the liquidus lines respectively",
     "They both move to the eutectic composition immediately",
     "They stay fixed at C₀",
     "They swap"
    ],
    "answer": 0,
    "explanation": "Slide 20 (first case): liquid and solid compositions are different and follow along the liquidus and solidus boundaries during solidification.",
    "image": "pages/C4-20.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 20",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "You need a ceramic for a part that must resist cracking as much as possible. From the table, zirconia or alumina?",
    "choices": [
     "Alumina: it has the higher fracture toughness",
     "Cement: 0.2 MPa·m½",
     "Soda glass: 0.7 MPa·m½",
     "Zirconia: K_IC 4–12 MPa·m½ vs 3–5 for alumina"
    ],
    "answer": 3,
    "explanation": "Properties of ceramics (slide 11): fracture toughness alumina 3–5, zirconia 4–12, Si₃N₄ 4, glass 0.7, cement 0.2 MPa·m½. Zirconia is 'an engineering ceramic of growing importance'.",
    "image": "pages/C5-11.jpg",
    "where": "Chapter 5 – Ceramics, page 11",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Most ionic oxides are 'a dense packing of oxygen with metal ions in the holes'. Why is oxygen the one that packs?",
    "choices": [
     "Oxygen forms metallic bonds",
     "Metal ions are larger than O²⁻",
     "O²⁻ ions are much larger than the metal ions, so the big ions form the framework and the small ones fill the holes",
     "Oxygen is a metal"
    ],
    "answer": 2,
    "explanation": "Ionic bondings slide: most oxides = FCC or HCP packing of oxygen with metal ions in octahedral or tetrahedral holes. Same logic as NaCl, where the smaller Na⁺ sits in the octahedral voids of the Cl⁻ FCC lattice.",
    "image": "pages/C5-12.jpg",
    "where": "Chapter 5 – Ceramics, page 12",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 12 (ceramic structures)"
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why do ceramics like alumina have a lower density (3.9) than steels (7.8)?",
    "choices": [
     "Their atoms are heavier",
     "They are made of lighter atoms (O, Al, Si, C) and are often less densely packed",
     "They contain no atoms in their holes",
     "They are amorphous"
    ],
    "answer": 1,
    "explanation": "Ch. 1 table: ceramics have lower density than metals. Ceramics combine light elements (O, Si, C, Al...); covalent ones have open structures (diamond: 4 neighbours, slide 13).",
    "image": "pages/C5-13.jpg",
    "where": "Chapter 5 – Ceramics, page 13",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "A steel has E = 210 GPa. Its ideal strength would be ≈ E/10 = 21 GPa, yet mild steel yields at ≈ 220 MPa. What explains the factor ≈ 100?",
    "choices": [
     "Steel is amorphous",
     "Dislocations let the crystal shear by breaking bonds one line at a time, at a much lower stress",
     "The bonds in steel are 100× weaker than expected",
     "The tensile test is done too fast"
    ],
    "answer": 1,
    "explanation": "Slide 5: ideal strength σ/E ≈ 1/10. Slide 8: it is far easier to move a dislocation, breaking bonds only along its line, than to break the whole plane at once (carpet analogy). Appendix: mild steel σ_y = 220 MPa.",
    "image": "pages/C6-8.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 8",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Turbine blades are sometimes made as single crystals (Ch. 4 photo) even though polycrystals are stronger at room temperature. Why?",
    "choices": [
     "At high temperature grain boundaries become weak spots for creep (sliding and diffusion), so removing them helps",
     "Single crystals are cheaper",
     "Single crystals have more dislocations",
     "Grain boundaries increase the density"
    ],
    "answer": 0,
    "explanation": "Ch. 6 slides 9–10 explain room-T strengthening by grain boundaries. At high T, boundaries help diffusion and sliding (vacancies drive creep, slide 6), so for creep resistance designers remove them: single-crystal nickel superalloy blades (Ch. 4 appendix photo).",
    "image": "pages/C4-36.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 36",
    "ext": "Ashby & Jones, Engineering Materials 1 (ch. 3–6: bonding and moduli; ch. 9–10: dislocations and yield) and Engineering Materials 2 (ch. 17–18: ceramics, Weibull)"
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Above Tg, why is a semi-crystalline polymer elastic-plastic rather than rubbery?",
    "choices": [
     "Because it becomes a ceramic",
     "Its crystalline regions act as a stiff reinforcing phase",
     "Because it has no chains",
     "Because it melts at Tg"
    ],
    "answer": 1,
    "explanation": "Slide 13: at T > Tg semi-crystalline polymers are elastic-plastic and cannot be elastomeric because of the crystalline phase, which acts as a reinforcing phase.",
    "image": "pages/C6-13.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 13",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "In the PA66 problem, the bar is 20 mm long. Does the length change the answer?",
    "choices": [
     "No: stress depends on force and section, not length",
     "Yes: a shorter bar always breaks",
     "Yes: a longer bar sees a higher stress",
     "Only if the bar is longer than 1 m"
    ],
    "answer": 0,
    "explanation": "Tutorial 2 Ex. 1 q3: 'Length (20 mm) is irrelevant: stress depends on the section'. Length only changes the elongation, not the stress.",
    "image": "pages/T2-2.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 2",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A bar is stretched from 50 to 60 mm, then from 60 to 72 mm. Why is true strain more convenient than nominal strain here?",
    "choices": [
     "Nominal strains add up but true strains do not",
     "Both add up exactly",
     "Neither can be used for two steps",
     "True strains add up: ln1.2 + ln1.2 = ln(72/50); nominal strains do not (0.2 + 0.2 ≠ 0.44)"
    ],
    "answer": 3,
    "explanation": "εt = ∫dℓ/ℓ uses the current length at each moment (Tutorial 2 page 1), so successive steps add: 0.182 + 0.182 = 0.365 = ln(1.44). Nominal: step 2 is 12/60 = 0.2 but total is 22/50 = 0.44.",
    "image": "pages/T2-1.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 1",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 6 (true stress and strain)"
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A part sees 425 MPa with σ_y = 400 MPa and Rm = 500 MPa, then is unloaded. What do you find?",
    "choices": [
     "A neck and fracture",
     "A shorter part than before",
     "A small permanent elongation, but no neck",
     "No change at all"
    ],
    "answer": 2,
    "explanation": "Tutorial 2 Ex. 4 q3: 400 < 425 < 500 MPa → it yields (permanent deformation remains after unloading) but stays below Rm, where necking starts.",
    "image": "pages/T2-6.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 6",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 2",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "Why can't a 'property' of a material be measured just by looking at it?",
    "choices": [
     "A property is the response to a stimulus (force, field, heat, light...), so you must apply the stimulus to measure it",
     "Because all properties are chemical",
     "Because properties are only defined at high temperature",
     "Because properties only exist in engineering materials"
    ],
    "answer": 0,
    "explanation": "'Materials vs Engineering Materials' slide: properties are quantitative indices of the behaviour of a material subjected to external stimuli; without the stimulus, the property cannot be evaluated (e.g. you need a load to measure E).",
    "image": "pages/L1-3.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 3",
    "ext": null
   },
   {
    "chapter": "1. Introduction & properties",
    "question": "A coffee mug and an oven's thermal insulation are often ceramic. Which combination of ceramic properties explains this?",
    "choices": [
     "High ductility and high electrical conductivity",
     "High thermal expansion and toughness",
     "Low thermal conductivity, high temperature resistance and corrosion resistance",
     "Low density and low melting point"
    ],
    "answer": 2,
    "explanation": "Materials-class table: ceramics are corrosion resistant, have low thermal conductivity and are used for dinnerware and thermal insulation. Their weak point is low ductility (brittle).",
    "image": "pages/L1-9.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 9",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "When an electric field is applied, which bonding type lets electrons flow and carry current?",
    "choices": [
     "Van der Waals bonding, because of dipoles",
     "Covalent bonding, because electrons are shared in pairs",
     "Metallic bonding, because valence electrons are free in the electron sea",
     "Ionic bonding, because electrons are transferred"
    ],
    "answer": 2,
    "explanation": "Metallic bonding slide: when voltage is applied, the sea of electrons can move freely to produce a current. In ionic and covalent solids electrons are tied to ions or bonds.",
    "image": "pages/L23-12.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 12",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Why does the Bohr model fail to describe where an electron really is?",
    "choices": [
     "Electrons are not on fixed orbits; quantum mechanics only gives a probability of presence around the nucleus",
     "Electrons are inside the nucleus",
     "Electrons do not have a charge",
     "The Bohr model has no nucleus"
    ],
    "answer": 0,
    "explanation": "Atomic structure slide: Bohr atom = electrons on definite orbits at radius r. Quantum atom = 3D cloud; electrons can be in any of these spots, with the probability greatest at r.",
    "image": "pages/L23-6.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 6",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "In a cubic crystal, which plane is perpendicular to the direction [110]?",
    "choices": [
     "(111)",
     "(110)",
     "(1̄10) only in hexagonal crystals",
     "(001)"
    ],
    "answer": 1,
    "explanation": "Direction indices slide note: in cubic systems only, [hkl] is the normal to (hkl): [111] ⊥ (111), [100] ⊥ (100), so [110] ⊥ (110).",
    "image": "pages/L23-28.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 28",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "A plane cuts x at 1, y at −1, and is parallel to z. What are its Miller indices?",
    "choices": [
     "(110)",
     "(1 1̄ 0)",
     "(1̄ 1̄ 0)",
     "(0 1 1̄)"
    ],
    "answer": 1,
    "explanation": "Tutorial 2 Ex. 3 method: intercepts 1, −1, ∞ → inverses 1, −1, 0 → (11̄0), the bar marks the negative index.",
    "image": "pages/T2-6.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 6",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "FCC and HCP have the same packing factor (0.74). Why?",
    "choices": [
     "Both are stacks of the same close-packed layers; only the stacking order differs (ABCABC vs ABAB)",
     "Both are cubic",
     "Both have one atom per unit cell",
     "Both have 8 nearest neighbours"
    ],
    "answer": 0,
    "explanation": "Chapter 3 packing slide: close-packed layer A, then B nested on A. Repeating ABAB gives CPH, adding C gives ABCABC = FCC. Same layers, same density → APF 0.74 for both, coordination 12 for both.",
    "image": "pages/L23-17.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 17",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why does the lever rule NOT give the phase fractions at exactly 183 °C for a eutectic Pb–Sn alloy?",
    "choices": [
     "Because there is no liquid at 183 °C",
     "Three phases (L + α + β) coexist; two equations cannot fix three unknown fractions",
     "Because the tie line is vertical",
     "Because the alloy is single-phase"
    ],
    "answer": 1,
    "explanation": "'Incompletely defined constitutions' (Fig 3.5): at 183 °C we have a three-phase mixture whose relative weights can't be found. The lever rule comes from 2 equations (W sum = 1 and mass balance, slide 15), enough for two phases only.",
    "image": "pages/C4-18.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 18",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Which carbon content separates 'steels' from 'cast irons' on the Fe–C diagram, and why?",
    "choices": [
     "0.77 wt% C, the eutectoid",
     "≈ 2.11 wt% C, the maximum solubility of C in austenite; above it the eutectic forms during solidification",
     "0.022 wt% C, the ferrite limit",
     "6.70 wt% C, cementite"
    ],
    "answer": 1,
    "explanation": "Fe–C diagram: γ dissolves up to 2.11 wt% C at 1148 °C. Below that, an alloy can be fully austenitic (steel). Above it, liquid reaches the eutectic (4.30 wt% C) → cast iron. Appendix: cast iron 1.8–4 C.",
    "image": "pages/C4-24.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 24",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 9 (phase diagrams)"
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why do superalloys (Ni-based) go into the hottest part of a jet engine?",
    "choices": [
     "They are the cheapest metals",
     "They are the lightest metals",
     "They are highly creep and oxidation resistant at high temperature",
     "They have the lowest melting point"
    ],
    "answer": 2,
    "explanation": "Appendix 'Generic nickel-based metals': superalloys (Ni + 10 Co 10 W 9 Cr 5 Al 2 Ti) are highly creep resistant: turbine blades and discs.",
    "image": "pages/C4-36.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 36",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Two alloys have exactly the same phases in the same proportions, yet different properties. How is that possible?",
    "choices": [
     "They must have different chemical elements",
     "Only density defines properties",
     "Their phases are arranged differently (grain size, shape, lamellae vs particles)",
     "It is impossible"
    ],
    "answer": 2,
    "explanation": "Microstructure slide: the properties of an alloy depend not only on proportions but also on how they are arranged at the microscopic level: number, proportions AND arrangement of the phases.",
    "image": "pages/C4-5.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 5",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why is MgO a good refractory (furnace lining) material?",
    "choices": [
     "It is a good electrical conductor",
     "Its strong ionic bonds give a very high melting point (≈ 2800 °C)",
     "It is very ductile",
     "It has van der Waals bonds"
    ],
    "answer": 1,
    "explanation": "Ionic bondings slide: MgO, magnesia, used as a refractory in furnaces. Table 2.3: MgO bond energy 1000 kJ/mol, melting temperature 2800 °C.",
    "image": "pages/C5-12.jpg",
    "where": "Chapter 5 – Ceramics, page 12",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "For a light and stiff part, alumina has E/ρ ≈ 100 vs steel 27. Why do engineers not use alumina everywhere?",
    "choices": [
     "Alumina melts at room temperature",
     "Alumina has a lower modulus than steel",
     "Alumina is heavier than steel",
     "Alumina is brittle (low K_IC), so it fails suddenly from small flaws, especially in tension"
    ],
    "answer": 3,
    "explanation": "Ch. 6 specific moduli table: alumina 100 vs steel 27. But Ch. 5 properties: alumina K_IC = 3–5 MPa·m½ vs steel ≈ 140; its tensile (rupture) strength is much lower than its compressive strength.",
    "image": "pages/C6-2.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 2",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Hot borosilicate glass can be plunged into cold water, but soda-lime glass cracks. What explains it?",
    "choices": [
     "Borosilicate has a higher thermal expansion",
     "Soda-lime is more ductile",
     "Borosilicate's lower thermal expansion (4 vs 8.5 ×10⁻⁶/K) creates smaller thermal stresses",
     "Borosilicate is a metal"
    ],
    "answer": 2,
    "explanation": "Properties of ceramics (slide 11): soda glass α = 8.5, thermal shock ΔT = 84 K; borosilicate α = 4.0, ΔT = 280 K. A sudden ΔT creates stress ≈ E·α·ΔT, so a smaller α tolerates a bigger ΔT.",
    "image": "pages/C5-11.jpg",
    "where": "Chapter 5 – Ceramics, page 11",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Adding more cross-links to a rubber makes it...",
    "choices": [
     "a metal",
     "a liquid",
     "softer, because cross-links are weak",
     "stiffer, because chains can slide less between cross-links"
    ],
    "answer": 3,
    "explanation": "Slide 4: without cross-links the material would have no stiffness (viscous liquid). Slide 14: increasing cross-linking inhibits chain motion → stronger, more brittle. In the limit you get epoxy (L23 polymer slide).",
    "image": "pages/C6-14.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 14",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "A Vickers test gives H ≈ 600 MPa on a metal. Estimate its yield strength.",
    "choices": [
     "≈ 200 MPa",
     "≈ 1800 MPa",
     "≈ 60 MPa",
     "≈ 600 MPa"
    ],
    "answer": 0,
    "explanation": "Slide 19: H ≈ 3σ_y → σ_y ≈ 600/3 = 200 MPa. Hardness and yield both measure how hard it is to move dislocations.",
    "image": "pages/C6-19.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 19",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why do the hardness test and the tensile test both reflect the same thing?",
    "choices": [
     "Both measure density",
     "Both measure the fracture toughness",
     "Both measure the elastic modulus",
     "Both create permanent (plastic) deformation, so both measure how hard it is to move dislocations"
    ],
    "answer": 3,
    "explanation": "Slide 19: when the material yields in a tensile test, or when an indenter is pressed in, dislocations move. Each test, in its own way, measures the difficulty of moving dislocations.",
    "image": "pages/C6-19.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 19",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "For the PA66, the true yield stress is ≈ 47 MPa and the nominal ≈ 43 MPa. Which one would you put in a material model, and which is safer for a quick design check?",
    "choices": [
     "Neither: only Rm matters",
     "Both are identical",
     "True value for the model (intrinsic); nominal is lower, hence conservative for a check with F/S₀",
     "Nominal for the model, true for the check"
    ],
    "answer": 2,
    "explanation": "Tutorial 2 Ex. 1 q2: the true value is the real stress in the material, used in models. The nominal one is ≈ 10% lower, hence conservative, and consistent with a nominal applied stress F/S₀.",
    "image": "pages/T2-2.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 2",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "From two true-curve points (ε = 0.05, σ = 265 MPa) and n = 0.25, find K.",
    "choices": [
     "≈ 265 MPa",
     "≈ 66 MPa",
     "≈ 1060 MPa",
     "≈ 560 MPa"
    ],
    "answer": 3,
    "explanation": "K = σ/εⁿ = 265 / 0.05^0.25 = 265 / 0.473 ≈ 560 MPa (homework page 4 hand check; the regression gives 569 MPa).",
    "image": "pages/HW-4.jpg",
    "where": "Homework – mild steel tensile test explained, page 4",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Machine and grip deformation are included in the crosshead displacement. What does this do to the apparent Young's modulus in principle?",
    "choices": [
     "It makes the apparent E too high",
     "It has no effect on E",
     "It makes the measured strain too large, so the apparent E is too low",
     "It only affects the yield stress"
    ],
    "answer": 2,
    "explanation": "Homework page 3: δ from the crosshead also includes the machine and grips, so E from a tensile curve is unreliable; use an extensometer. Extra displacement for the same stress → lower slope. (The homework's 220 GPa is high anyway because the few elastic points carry big errors.)",
    "image": "pages/HW-3.jpg",
    "where": "Homework – mild steel tensile test explained, page 3",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 3",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "In a DSC test, why is an empty 'reference pan' heated next to the sample pan?",
    "choices": [
     "So that only the difference in heat flow, caused by the sample (e.g. melting, glass transition), is measured",
     "To apply a mechanical load",
     "To measure the mass of the sample",
     "To double the heating power"
    ],
    "answer": 0,
    "explanation": "DSC slide: sample pan and reference pan on separate heaters; the computer regulates heat flow. Differential = it compares the two, so events inside the sample (Tg, melting, crystallisation) appear as extra heat absorbed or released.",
    "image": "pages/L1-13.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 13",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Why did physicists say the name 'atom' is 'not appropriate anymore'?",
    "choices": [
     "Because atoms do not exist",
     "Because atoms are too big to be indivisible",
     "Because atoms can be divided into smaller particles (electrons, protons, neutrons)",
     "Because Democritus' model was mathematically wrong"
    ],
    "answer": 2,
    "explanation": "'What is an Atom?' slide: atomos means cannot be divided, but in the 19th–20th centuries physicists discovered sub-atomic particles inside atoms.",
    "image": "pages/L23-2.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 2",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Tungsten is used for lamp filaments. Which fact from Table 2.3 justifies this?",
    "choices": [
     "Its low bond energy makes it glow easily",
     "Its very high metallic bond energy (849 kJ/mol) gives the highest metal melting point, 3410 °C",
     "It is held by van der Waals bonds",
     "It melts at −39 °C"
    ],
    "answer": 1,
    "explanation": "Table 2.3: W 849 kJ/mol, 8.8 eV, 3410 °C. A filament glows at very high temperature, so it needs strong bonds that do not break (melt) there.",
    "image": "pages/L23-16.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 16",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Argon is a gas at room temperature even though its atoms attract each other. Why?",
    "choices": [
     "Argon atoms repel each other at all distances",
     "Argon is held by metallic bonds",
     "Argon atoms form strong covalent bonds",
     "Only weak van der Waals forces (≈ 0.08 eV) act between Ar atoms, too weak to hold a solid above −189 °C"
    ],
    "answer": 3,
    "explanation": "Table 2.3: Ar, van der Waals, 7.7 kJ/mol (0.08 eV), melting at −189 °C. Secondary bonding slide: inert gases have stable electron structures and only fluctuating dipole bonds.",
    "image": "pages/L23-16.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 16",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "What changes in a polymer when it becomes 'partly crystalline'?",
    "choices": [
     "Some chain segments line up in regular, ordered patches, while the rest stays tangled (amorphous)",
     "The covalent backbones break",
     "It turns into a metal",
     "All the chains become cross-linked"
    ],
    "answer": 0,
    "explanation": "Polymer slide (b): some polymers form regions where the chains line up and register, giving crystalline patches inside the amorphous tangle.",
    "image": "pages/L23-32.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 32",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Why is BCC less densely packed than FCC?",
    "choices": [
     "BCC atoms are not in contact",
     "BCC is built from non-close-packed (square) layers, so there is more empty space (APF 0.68 vs 0.74)",
     "BCC has more atoms per unit cell",
     "BCC has larger atoms"
    ],
    "answer": 1,
    "explanation": "Chapter 3 slide 22: BCC comes from stacking non-close-packed layers ABAB. APF slide: BCC 0.68, FCC 0.74; BCC has 8 neighbours vs 12 in FCC.",
    "image": "pages/L23-22.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 22",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Show where the BCC packing factor 0.68 comes from. Which expression is correct?",
    "choices": [
     "APF = 2 × (4/3)πR³ / (2R)³",
     "APF = (4/3)πR³ / (2R)³",
     "APF = 4 × (4/3)πR³ / (2√2R)³",
     "APF = 2 × (4/3)πR³ / (4R/√3)³"
    ],
    "answer": 3,
    "explanation": "APF slide: BCC has 2 atoms per cell and a = 4R/√3. APF = 2·(4/3)πR³ / (4R/√3)³ = 0.68. The 4-atom expression with a = 2√2R is FCC (0.74); the 1-atom one is simple cubic (0.52).",
    "image": "pages/L23-25.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 25",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why do β precipitates in a Pb–10 wt% Sn alloy keep growing as the alloy cools further below the solvus?",
    "choices": [
     "The solubility of Sn in α keeps decreasing with temperature, so more Sn must leave α as β",
     "Because the eutectic reaction continues",
     "Because α becomes liquid",
     "Because β melts as it cools"
    ],
    "answer": 0,
    "explanation": "Solvus slide: the solvus is the locus of solubility limits. Slide 21: with continued cooling these particles grow because the mass fraction of β increases as T decreases (the solvus curves toward pure Pb).",
    "image": "pages/C4-21.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 21",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why is Pb–Sn solder often chosen near the eutectic composition?",
    "choices": [
     "Because it is a single-phase solid solution",
     "Because it does not contain tin",
     "It melts completely at a single, lowest temperature (183 °C), so it solidifies fast without a mushy range",
     "Because it has the highest melting point"
    ],
    "answer": 2,
    "explanation": "Pb–Sn slides: 183 °C is the lowest temperature at which liquid exists, and at the eutectic composition melting happens at one temperature (L ↔ α + β), unlike other compositions that melt over a range (slide 11). The photo shows Sn–40Pb weld.",
    "image": "pages/C4-8.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 8",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A micrograph of a slowly cooled plain carbon steel shows about 50% pearlite and 50% ferrite. Estimate its carbon content.",
    "choices": [
     "≈ 0.4 wt% C",
     "≈ 0.77 wt% C",
     "≈ 2.1 wt% C",
     "≈ 0.02 wt% C"
    ],
    "answer": 0,
    "explanation": "Lever rule backwards: W_pearlite = (C₀ − 0.022)/(0.77 − 0.022) = 0.5 → C₀ ≈ 0.022 + 0.5 × 0.748 ≈ 0.40 wt% C (like the 0.38 wt% C steel of Fig 9.25).",
    "image": "pages/C4-27.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 27",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A rolled sheet shows grains stretched in the rolling direction. What effect would you expect?",
    "choices": [
     "No change at all",
     "Properties that depend on direction (texture), e.g. different behaviour along and across the rolling direction",
     "The sheet becomes isomorphous",
     "The sheet becomes amorphous"
    ],
    "answer": 1,
    "explanation": "'Shapes of grains and phases' slide: rolling or forging can give stretched-out or textured grains; the grain shape is set by processing, and properties follow the microstructure.",
    "image": "pages/C4-30.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 30",
    "ext": "Ashby & Jones, Engineering Materials 2, ch. 2 (grain shape) and ch. 20–21 (processing)"
   },
   {
    "chapter": "5. Ceramics",
    "question": "Where do many of the microcracks in a ceramic come from?",
    "choices": [
     "Dislocation motion during service",
     "Corrosion by air only",
     "Processing, or differences in thermal expansion or modulus between grains or phases",
     "Electrons leaving the crystal"
    ],
    "answer": 2,
    "explanation": "'Microstructure of ceramics' slide: cracks are present in most ceramics, left by processing, or nucleated by differences in thermal expansion or modulus between grains or phases.",
    "image": "pages/C5-15.jpg",
    "where": "Chapter 5 – Ceramics, page 15",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why is porcelain used as an electrical insulator?",
    "choices": [
     "It is a polymer",
     "It has an electron sea like metals",
     "Its electrons are locked in ionic/covalent bonds, so there are no free electrons to carry current",
     "It is mostly made of copper"
    ],
    "answer": 2,
    "explanation": "'Generic vitreous ceramics' table: porcelain used for electrical insulators. Ch. 2: only metallic bonding gives free electrons; in ionic and covalent bonds electrons are bound.",
    "image": "pages/C5-6.jpg",
    "where": "Chapter 5 – Ceramics, page 6",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why are ceramics brittle while metals are ductile?",
    "choices": [
     "Ceramics have weaker bonds than metals",
     "Ceramics have a higher thermal expansion",
     "Ceramics contain more dislocations",
     "In ceramics dislocations can barely move, so the energy goes into cracks instead of plastic flow"
    ],
    "answer": 3,
    "explanation": "Ch. 6 slide 11 / 18: ionic and covalent bonds present an enormous lattice resistance to dislocation motion. With no plastic deformation to blunt cracks, toughness is low (soda glass 0.7 vs mild steel 140 MPa·m½).",
    "image": "pages/C6-22.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 22",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why do foams have a modulus thousands of times lower than the solid they are made of?",
    "choices": [
     "Foams have no bonds",
     "Under load their cell edges bend, which is much easier than stretching the solid",
     "Foams are liquid inside",
     "Foams are made of weaker atoms"
    ],
    "answer": 1,
    "explanation": "Slide 4 (elastic moduli): the foam sketch shows cell edges of length L bending under force F. Bending thin struts is very compliant, so E of foams falls to 10⁻³–10⁻² GPa on the chart.",
    "image": "pages/C6-4.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 4",
    "ext": "Ashby & Jones, Engineering Materials 1 (ch. 3–6: bonding and moduli; ch. 9–10: dislocations and yield) and Engineering Materials 2 (ch. 17–18: ceramics, Weibull)"
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "A tensile bar is pulled. On which planes is the shear stress largest, so slip starts there?",
    "choices": [
     "All planes have the same shear",
     "Planes parallel to the load (0 shear)",
     "Planes at 45° to the load, where the resolved shear stress is σ/2",
     "Planes perpendicular to the load (0 shear)"
    ],
    "answer": 2,
    "explanation": "Slide 9: slip occurs on planes close to 45° from the tensile axis, since the shear is maximum there. At 45° the resolved shear stress τ = σ·cos45·sin45 = σ/2.",
    "image": "pages/C6-9.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 9",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 7 (resolved shear stress)"
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "PMMA is tested at 4 °C and at 60 °C. What change in behaviour do you expect?",
    "choices": [
     "No difference",
     "Ductile at 4 °C and brittle at 60 °C",
     "It melts at both temperatures",
     "Brittle with high stress at 4 °C; ductile with lower stress at 60 °C (across its glass transition)"
    ],
    "answer": 3,
    "explanation": "Slide 12: at 4 °C PMMA is very hard, high stress, no plastic deformation (brittle like a ceramic); between 40 and 50 °C the behaviour changes strongly and it becomes ductile with lower stress.",
    "image": "pages/C6-12.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 12",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Why are points after Fmax excluded from the Hollomon fit?",
    "choices": [
     "Because the material stops hardening at Fmax",
     "Because they are elastic points",
     "Because they are too accurate",
     "After necking the strain is no longer uniform, so σt = σc(1 + εc) underestimates the real stress"
    ],
    "answer": 3,
    "explanation": "Homework page 2 ④ and page 4: after Fmax all strain concentrates in the neck; the computed 'true' curve bends down, which is an artefact. Including these points would bend the fitted line.",
    "image": "pages/HW-4.jpg",
    "where": "Homework – mild steel tensile test explained, page 4",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "In compression, εc is negative. Using σt = σc(1 + εc), how does |σt| compare with |σc|?",
    "choices": [
     "|σt| > |σc|, as in tension",
     "σt is always zero in compression",
     "They are always equal",
     "|σt| < |σc|, because the section grows in compression"
    ],
    "answer": 3,
    "explanation": "With εc < 0, 1 + εc < 1, so the true stress magnitude is smaller: the specimen gets fatter, spreading the force over a larger area. In tension it is the opposite (Tutorial 2 page 1: 'σt > σc in tension').",
    "image": "pages/T2-1.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 1",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "At a point of the test, σc = 200 MPa and εc = 0.20 (uniform deformation). What is the true stress?",
    "choices": [
     "200 MPa",
     "240 MPa",
     "36 MPa",
     "167 MPa"
    ],
    "answer": 1,
    "explanation": "σt = σc(1 + εc) = 200 × 1.2 = 240 MPa. The section has shrunk by the factor 1/(1 + εc), so the real stress is higher (Tutorial 2 page 1).",
    "image": "pages/T2-1.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 1",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 4",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "Railway rails buckle on a hot day. Which change in material property would most reduce the risk?",
    "choices": [
     "A lower density",
     "A lower thermal expansion coefficient α",
     "A higher electrical conductivity",
     "A higher thermal conductivity λ"
    ],
    "answer": 1,
    "explanation": "Thermal properties slide: the buckled-rail photo illustrates expansion. A rail that cannot move develops compressive stress ≈ E·α·ΔT, so a smaller α means less stress and less buckling.",
    "image": "pages/L1-12.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 12",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Covalent bonding energies range from 68 to 713 kJ/mol. What does this range tell you?",
    "choices": [
     "All covalent bonds are weaker than van der Waals",
     "All covalent bonds are equal",
     "Covalent bonds can be very strong (diamond) or quite weak, so the bond type alone does not fix the strength",
     "Covalent bonds only exist in gases"
    ],
    "answer": 2,
    "explanation": "Covalent bonding slide: bonding energy strong (713 kJ/mol = 7.4 eV/atom for diamond) or weak (68 kJ/mol = 0.7 eV). Similar spreads exist for metallic bonds.",
    "image": "pages/L23-11.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 11",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Why does NaCl form an ionic bond rather than a covalent one?",
    "choices": [
     "Na easily gives its single valence electron and Cl wants one more: a big electronegativity difference favours electron transfer",
     "Because Na and Cl are both non-metals",
     "Both atoms want to gain electrons",
     "Na and Cl have the same electronegativity"
    ],
    "answer": 0,
    "explanation": "Ionic bonding slide: metals on the left are ready to give up valence electrons to non-metals on the right that want to complete their shell. Chapter 5 adds: ionic bonding needs a large electronegativity difference.",
    "image": "pages/L23-10.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 10",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Why do bonding energies matter for an engineer and not only for a chemist?",
    "choices": [
     "They control macroscopic properties such as melting temperature and stiffness",
     "They only control colour",
     "They only matter in gases",
     "They have no effect on solid materials"
    ],
    "answer": 0,
    "explanation": "Table 2.3 links bond energy to melting temperature; Chapter 6 links cohesive energy to Young's modulus ('bonds are little springs').",
    "image": "pages/L23-16.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 16",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Copper is FCC with atomic radius R = 0.128 nm. What is the cube edge a?",
    "choices": [
     "≈ 0.256 nm",
     "≈ 0.362 nm",
     "≈ 0.512 nm",
     "≈ 0.296 nm"
    ],
    "answer": 1,
    "explanation": "FCC: atoms touch along the face diagonal: 4R = a√2 → a = 4R/√2 = 2√2·R = 2.828 × 0.128 ≈ 0.362 nm (APF slide).",
    "image": "pages/L23-25.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 25",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Why must you shift the origin before indexing a plane that passes through O?",
    "choices": [
     "Because planes through O have no atoms",
     "Because Miller indices must be negative",
     "Its intercepts at O would be 0, and 1/0 is undefined",
     "Because the plane would be parallel to every axis"
    ],
    "answer": 2,
    "explanation": "Tutorial 2 Ex. 3: choose an origin not in the plane (O′); otherwise an intercept is 0 and its inverse is infinite. 1/∞ = 0 is fine, 1/0 is not.",
    "image": "pages/T2-6.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 6",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "A metal's unit cell has 4 atoms and coordination number 12. Which structure is it, and how would you expect it to deform?",
    "choices": [
     "Diamond cubic: directional bonds",
     "Simple cubic: very hard",
     "BCC: always brittle",
     "FCC: close-packed planes and directions make slip easy, so it is usually ductile (e.g. Cu, Al)"
    ],
    "answer": 3,
    "explanation": "APF slide: 4 atoms, coordination 12 = FCC. Chapter 6 'Dislocations & materials classes': metals deform easily thanks to non-directional bonding and close-packed directions for slip.",
    "image": "pages/C6-18.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 18",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Copper's yield strength is 75 MPa while brass reaches 200 MPa (appendix). Which mechanism explains most of the difference?",
    "choices": [
     "Solid-solution strengthening by zinc atoms in the copper lattice",
     "Brass is a ceramic",
     "Copper has no dislocations",
     "Brass has a higher melting point"
    ],
    "answer": 0,
    "explanation": "Appendix properties: copper σ_y 75 MPa, brass 200 MPa. Brass = substitutional Cu–Zn solid solution (slide 2); solute atoms distort the lattice and pin dislocations (Ch. 6 slide 6).",
    "image": "pages/C4-39.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 39",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why is the fraction of 'eutectic structure' in a Pb–40 wt% Sn alloy equal to the liquid fraction just above 183 °C?",
    "choices": [
     "Because the eutectic forms only from α",
     "All the liquid left at 183 °C (61.9 wt% Sn) transforms by the eutectic reaction, while primary α stays as it is",
     "Because primary α melts again at 183 °C",
     "It is a coincidence"
    ],
    "answer": 1,
    "explanation": "Slide 23: just above T_E we have primary α + L (61.9 wt% Sn); at T_E, L → α + β (eutectic). So eutectic fraction = W_L just above T_E, primary α fraction = W_α just above T_E.",
    "image": "pages/C4-23.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 23",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A designer needs an alloy for drink cans that must be shaped a lot and resist corrosion. Which aluminium series fits, using the appendix?",
    "choices": [
     "7000 series: aircraft forgings",
     "5000 series (Al–Mg): strong, work-hardening, weldable, used for drinks cans",
     "1000 series: power lines",
     "Casting alloys Al + 11 Si"
    ],
    "answer": 1,
    "explanation": "Appendix 'Generic aluminium-based metals': 5000 series (Al + 3 Mg 0.5 Mn), strong work-hardening weldable plate: pressure vessels, ship superstructures, drinks cans.",
    "image": "pages/C4-37.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 37",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A Pb–30 wt% Sn alloy is at 220 °C. Which phases are present?",
    "choices": [
     "α + β",
     "Only α",
     "Only liquid",
     "α + liquid"
    ],
    "answer": 3,
    "explanation": "At 220 °C the α + L field spans about 14 to 46 wt% Sn (between solidus and liquidus). 30 wt% Sn lies inside it, so α and liquid coexist; read their compositions with a tie line (slide 11).",
    "image": "pages/C4-20.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 20",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "In glass-fibre reinforced plastic, why does the composite not break when one fibre fails?",
    "choices": [
     "Because the polymer is harder than the fibre",
     "Because the glass fibres are ductile",
     "The crack leaves the fibre and is blunted in the ductile polymer, so it does not cross the section",
     "Because all fibres break at the same time"
    ],
    "answer": 2,
    "explanation": "'Ceramic composites' slide: the stiff fibres stiffen the floppy polymer; if a fibre fails, the crack runs out of the fibre and blunts in the ductile polymer without propagating through the whole section.",
    "image": "pages/C5-9.jpg",
    "where": "Chapter 5 – Ceramics, page 9",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Two identical-looking ceramic bars break at very different loads. Why is this normal, and how do designers handle it?",
    "choices": [
     "One bar must be a metal",
     "The heavier bar is always stronger",
     "Ceramics have no fixed strength at all, so they cannot be designed",
     "Each bar has a different largest flaw, so strength scatters; designers use a statistical (Weibull) approach"
    ],
    "answer": 3,
    "explanation": "Slide 7: strength depends on the size distribution of microcracks. The properties table gives a Weibull exponent m (≈ 10 'assumed in design' for glasses): a low m means a large scatter in strength.",
    "image": "pages/C5-10.jpg",
    "where": "Chapter 5 – Ceramics, page 10",
    "ext": "Ashby & Jones, Engineering Materials 1 (ch. 3–6: bonding and moduli; ch. 9–10: dislocations and yield) and Engineering Materials 2 (ch. 17–18: ceramics, Weibull)"
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why do ceramics generally have a lower thermal expansion than metals and polymers?",
    "choices": [
     "Their strong ionic/covalent bonds sit in deep energy wells, so atoms move apart less when heated",
     "Ceramics have no atoms vibrating",
     "Ceramics are always amorphous",
     "Ceramics have more free electrons"
    ],
    "answer": 0,
    "explanation": "'Ceramics vs Metal vs Polymer' table: ceramics tend to low thermal expansion. Ch. 2: strong bonds (deep wells) → high melting point; the same strong bonds expand less with temperature.",
    "image": "pages/C5-5.jpg",
    "where": "Chapter 5 – Ceramics, page 5",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 19 (thermal expansion and bond energy)"
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "On the E–density chart, which material class would you pick for a very stiff and light bicycle frame?",
    "choices": [
     "Lead alloys",
     "Foams",
     "Elastomers",
     "Composites such as CFRP (high E at low density)"
    ],
    "answer": 3,
    "explanation": "Young's modulus–density chart (slide 3): CFRP sits high (≈ 100 GPa) at a density of ≈ 1.5 Mg/m³, giving a high E/ρ. Foams and elastomers are far too compliant; lead is very dense.",
    "image": "pages/C6-3.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 3",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why do vacancies matter for creep and sintering but not much for room-temperature yielding?",
    "choices": [
     "Vacancies are dislocations",
     "They enable diffusion (atoms jump into vacancies), which is fast only at high temperature",
     "Vacancies make bonds stiffer",
     "Vacancies only exist at room temperature"
    ],
    "answer": 1,
    "explanation": "Slide 6: vacancies play a key role in diffusion, creep and sintering, all thermally activated processes. Room-T yielding is controlled by dislocation glide.",
    "image": "pages/C6-6.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 6",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 5 (diffusion)"
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Silly putty bounces when thrown but flows slowly when left alone. How does the course describe this?",
    "choices": [
     "It is a ceramic",
     "It is a perfectly elastic solid",
     "It changes chemical composition",
     "Viscoelastic: entanglements can't realign at high loading rates (elastic), but they slide over long times (flow)"
    ],
    "answer": 3,
    "explanation": "'Polymer Classifications II' box (slide 20): there can be an elastic response if entanglements cannot align at the rate a force is applied (as in silly putty); the material is then described as visco-elastic.",
    "image": "pages/C6-20.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 20",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "If the test were run much faster, how would the heating and the measured curve change?",
    "choices": [
     "The steel would melt",
     "Colder specimen and higher curve",
     "No effect on temperature",
     "Less time to lose heat → hotter specimen → thermal softening, so a slightly lower curve and earlier localisation"
    ],
    "answer": 3,
    "explanation": "Homework page 6: the result depends on test speed: faster → less time to cool → hotter → lower curve; thermal softening promotes localisation (earlier neck, adiabatic shear bands). Tests use a fixed strain rate for this reason.",
    "image": "pages/HW-6.jpg",
    "where": "Homework – mild steel tensile test explained, page 6",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Mild steel: σ_y ≈ 148 MPa, E ≈ 210 GPa. What is its resilience?",
    "choices": [
     "≈ 148 MPa",
     "≈ 52 kJ/m³",
     "≈ 52 MJ/m³",
     "≈ 0.7 kJ/m³"
    ],
    "answer": 1,
    "explanation": "U_r = σ_y²/2E = 148² / (2 × 210 000) ≈ 0.052 MPa = 52 kJ/m³ (same method as Tutorial 2 Ex. 4 q4). Compare with the plastic work to necking ≈ 81 MJ/m³: plastic energy is ~1000× larger.",
    "image": "pages/T2-6.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 6",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Why are true and conventional curves practically identical in the elastic range?",
    "choices": [
     "Because the force is zero",
     "Strains are tiny (≈ 0.001), so 1 + εc ≈ 1 and ln(1 + εc) ≈ εc: the section has barely changed",
     "Because E is infinite",
     "Because the formulas are wrong in the elastic range"
    ],
    "answer": 1,
    "explanation": "Homework page 2 ①: if εc = 0.001, 1 + εc ≈ 1 and ln(1 + εc) ≈ εc. Up to 0.2% strain true and conventional differ by < 0.3% (page 3).",
    "image": "pages/HW-2.jpg",
    "where": "Homework – mild steel tensile test explained, page 2",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 5",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "Why are composites (e.g. fibreglass) developed instead of using one material?",
    "choices": [
     "Composites are always cheaper than pure materials",
     "Combining materials gives a set of properties that neither material has alone",
     "Composites do not need any manufacturing",
     "Composites are always isotropic"
    ],
    "answer": 1,
    "explanation": "Materials-class table: composites are two or more distinct substances combined to produce a new material with properties not present in either individual material (golf clubs, rackets, aerospace).",
    "image": "pages/L1-9.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 9",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Two materials A and B have energy–distance curves. A's well is much deeper than B's. What do you expect?",
    "choices": [
     "B is stiffer because its well is shallower",
     "A has a lower melting point than B",
     "A and B have the same properties",
     "A has a higher melting point and a higher modulus than B"
    ],
    "answer": 3,
    "explanation": "The depth of the well is the bond energy. Table 2.3 shows higher bond energy → higher melting T; Chapter 6 shows higher cohesive energy → stiffer bonds → higher E.",
    "image": "pages/L23-8.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 8",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Why is a covalent solid like diamond much more difficult to deform plastically than a metal?",
    "choices": [
     "Diamond has no bonds between its atoms",
     "Diamond is amorphous",
     "Metals have stronger bonds than diamond",
     "Covalent bonds are directional: moving atoms means breaking bonds at fixed angles, while metallic bonds are non-directional"
    ],
    "answer": 3,
    "explanation": "Covalent bonding slide: covalent bonds are HIGHLY directional. Metallic bonding is a non-directional electron sea. Chapter 6 ('Dislocations & material classes') uses this to explain why metals slip easily and covalent ceramics do not.",
    "image": "pages/L23-11.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 11",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "A fluctuating dipole in atom A creates a dipole in neighbour B. Why does this lead to attraction rather than repulsion?",
    "choices": [
     "B's electrons shift toward A's positive side, so facing ends have opposite charges",
     "The nuclei of A and B attract directly",
     "Electrons are transferred from A to B",
     "B's electrons shift toward A's negative side"
    ],
    "answer": 0,
    "explanation": "'Fluctuating induced dipole bonds' slide: atom B polarises so that its outer electrons are on the side closest to the + side of the dipole in A. Opposite charges face each other → attraction.",
    "image": "pages/L23-14.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 14",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "α-iron is BCC with R = 0.124 nm. What is the cube edge a?",
    "choices": [
     "≈ 0.286 nm",
     "≈ 0.248 nm",
     "≈ 0.351 nm",
     "≈ 0.496 nm"
    ],
    "answer": 0,
    "explanation": "BCC: atoms touch along the body diagonal: 4R = a√3 → a = 4 × 0.124 / 1.732 ≈ 0.286 nm (APF slide).",
    "image": "pages/L23-25.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 25",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Why do the six atoms on the faces of an FCC cell count for only 3 atoms?",
    "choices": [
     "Each face atom is shared between 8 cells",
     "Only three faces have atoms",
     "Face atoms are only half the size",
     "Each face atom is shared between 2 cells, so it counts 1/2"
    ],
    "answer": 3,
    "explanation": "APF slide: FCC contains 6 × 1/2 + 8 × 1/8 = 3 + 1 = 4 atoms per cell. Corner atoms are shared by 8 cells, face atoms by 2.",
    "image": "pages/L23-25.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 25",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "What is the purpose of describing a crystal by a 'unit cell'?",
    "choices": [
     "It is the small repeating block: knowing it and stacking it in 3D describes the whole crystal",
     "It is the region around a dislocation",
     "It is the largest grain in the material",
     "It only exists in amorphous solids"
    ],
    "answer": 0,
    "explanation": "'Atoms packing in metals and the unit cell' slide: CPH, FCC and BCC unit cells stacked side by side (bottom sketch) fill the whole crystal.",
    "image": "pages/L23-24.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 24",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "As a coherent precipitate grows, its boundary becomes semi-coherent. Why?",
    "choices": [
     "The small lattice mismatch builds up strain with size, until dislocations are injected to relieve it",
     "The precipitate melts",
     "The lattice spacings become identical",
     "The precipitate becomes amorphous"
    ],
    "answer": 0,
    "explanation": "Interphase boundaries slide (Fig 2.5): slightly different lattice spacings cause coherency strain; as the particle grows the strain builds up until relieved by dislocations → semi-coherent boundary.",
    "image": "pages/C4-7.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 7",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A 0.77 wt% C steel is held at 800 °C. What is its structure?",
    "choices": [
     "Liquid + γ",
     "Pearlite",
     "Ferrite + cementite",
     "100% austenite (γ)"
    ],
    "answer": 3,
    "explanation": "Fe–C diagram (slide 26): above 727 °C, the 0.77 wt% C alloy is in the single γ field. Only on cooling through 727 °C does γ → pearlite.",
    "image": "pages/C4-26.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 26",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "An alloy sits exactly ON the liquidus line during cooling. What does the lever rule give?",
    "choices": [
     "The lever rule cannot be used anywhere on a diagram",
     "100% liquid: the first crystal of solid is just about to form",
     "50% solid, 50% liquid",
     "100% solid"
    ],
    "answer": 1,
    "explanation": "On the liquidus, C₀ = C_L, so W_L = (C_α − C₀)/(C_α − C_L) = 1. Slide 20: 'the alloy remains totally liquid until we cross the liquidus line'. On the solidus, C₀ = C_α and W_α = 1.",
    "image": "pages/C4-15.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 15",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A Pb–10 wt% Sn alloy is held at 200 °C. Using the diagram, what do you find?",
    "choices": [
     "α + β",
     "α + L",
     "Only liquid",
     "A single α phase of composition 10 wt% Sn"
    ],
    "answer": 3,
    "explanation": "At 200 °C the α field extends up to ≈ 17 wt% Sn (between the Pb side and the solidus), so 10 wt% Sn is inside α. In a single-phase field the phase composition equals the alloy composition (slides 20–21).",
    "image": "pages/C4-20.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 20",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Dense alumina has a compressive strength ≈ 3000 MPa but a modulus of rupture ≈ 300–400 MPa. Why such a gap?",
    "choices": [
     "In tension the small cracks and pores open and grow; in compression they are squeezed shut",
     "Alumina is ductile in compression",
     "The test machines are different",
     "Alumina has more dislocations in tension"
    ],
    "answer": 0,
    "explanation": "Properties of ceramics table (slide 10). Slide 7: ceramic strength is set by toughness K_IC and the size of microcracks; slide 15: cracks and pores are present in most ceramics. Tension opens them, compression does not.",
    "image": "pages/C5-10.jpg",
    "where": "Chapter 5 – Ceramics, page 10",
    "ext": "Ashby & Jones, Engineering Materials 1 (ch. 3–6: bonding and moduli; ch. 9–10: dislocations and yield) and Engineering Materials 2 (ch. 17–18: ceramics, Weibull)"
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why is SiC almost as hard as diamond?",
    "choices": [
     "It has an electron sea",
     "It is a polymer",
     "It has the diamond-type structure with strong directional covalent bonds (every second C replaced by Si)",
     "It is an ionic crystal like NaCl"
    ],
    "answer": 2,
    "explanation": "Covalent bondings slide: replacing every second atom of diamond cubic by Si gives the sphalerite structure of SiC, one of the hardest known substances, 'as the structural resemblance would suggest'.",
    "image": "pages/C5-13.jpg",
    "where": "Chapter 5 – Ceramics, page 13",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Slide 19 gives I.F. = exp(−0.25·ΔE²). Test it with pure silicon (ΔE = 0). What does this reveal?",
    "choices": [
     "It gives 0, which proves silicon is ionic",
     "It gives 1, i.e. '100% ionic' for a purely covalent solid, so this expression is actually the covalent fraction",
     "It cannot be computed",
     "It gives 0.25"
    ],
    "answer": 1,
    "explanation": "With ΔE = 0, exp(0) = 1. But Si–Si bonds are 100% covalent. So exp(−0.25ΔE²) is the covalent fraction; the ionic fraction is 1 − exp(−0.25ΔE²) (Callister). Slide 18: ionic bonding needs a LARGE electronegativity difference.",
    "image": "pages/C5-19.jpg",
    "where": "Chapter 5 – Ceramics, page 19",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 2, Eq. 2.16"
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "On the E–density chart, wood parallel to grain is ≈ 10 GPa but perpendicular to grain ≈ 1 GPa. What does this show?",
    "choices": [
     "Wood is anisotropic: its fibres (cellulose chains) carry load well only along their direction",
     "Density changes with direction",
     "Wood is a ceramic",
     "The chart is wrong"
    ],
    "answer": 0,
    "explanation": "E–density chart (slides 3–4): 'Wood // grain' and 'Wood ⊥ grain' are separate bubbles. Natural materials and composites are often anisotropic because their fibres are aligned.",
    "image": "pages/C6-3.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 3",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Pure metals have H/E ≈ 10⁻³, alloys ≈ 10⁻², ceramics ≈ 8×10⁻². What does this table teach?",
    "choices": [
     "Alloying lowers hardness",
     "All materials have the same H/E",
     "Alloying raises hardness about 10×, but even pure ceramics are harder than the best alloys because of lattice resistance",
     "Pure metals are harder than ceramics"
    ],
    "answer": 2,
    "explanation": "Table 17.2 (slide 19): mean metals 10⁻³, alloys 10⁻², ceramics 8×10⁻². Alloying adds obstacles (solutes, precipitates); ceramics have intrinsic lattice resistance from localised bonds.",
    "image": "pages/C6-19.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 19",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "In NaCl, a shear on the 45° plane is easy, but a horizontal shear is hard. Why?",
    "choices": [
     "Both are equally hard",
     "The 45° shear keeps like ions apart, but the horizontal shear pushes Na⁺ over Na⁺, causing strong repulsion",
     "The 45° plane is covalent",
     "The horizontal plane has no atoms"
    ],
    "answer": 1,
    "explanation": "Slide 11 (c): sheared on the 45° plane, ions remain separated; this is easy. The horizontal shear carries Na⁺ over Na⁺ and electrostatic repulsion opposes it strongly, so the lattice resistance is high.",
    "image": "pages/C6-11.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 11",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A steel has Rp0.2 = 150 MPa and Rm = 300 MPa; another has Rp0.2 = 500 MPa and Rm = 550 MPa. Which hardens more, and which is likely easier to form?",
    "choices": [
     "Both are identical",
     "The first (Rm/Rp ≈ 2): strong hardening, so it spreads deformation well and forms more easily",
     "The second, because its yield stress is higher",
     "Neither hardens"
    ],
    "answer": 1,
    "explanation": "Homework pages 2–3: Rm/Rp0.2 ≈ 2 means big capacity to harden (soft annealed ductile steel, 41% elongation). A ratio close to 1 means little hardening → early necking, low n, poor formability.",
    "image": "pages/HW-3.jpg",
    "where": "Homework – mild steel tensile test explained, page 3",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "The PA66 results are valid at 26 °C and 10⁻² s⁻¹ only. Why can't you use them at 80 °C?",
    "choices": [
     "Because metals behave differently",
     "Because PA66 melts at 30 °C",
     "Because Young's modulus does not depend on temperature",
     "PA66 is viscoelastic: its behaviour depends strongly on temperature and strain rate"
    ],
    "answer": 3,
    "explanation": "Tutorial 2 Ex. 1: PA66 is viscoelastic → valid at 26 °C, 10⁻² s⁻¹ only. Ch. 6 slide 12: polymer behaviour changes strongly around Tg.",
    "image": "pages/T2-2.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 2",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A specimen with S₀ = 20 mm² is stretched uniformly to εc = 0.25. What is its current section?",
    "choices": [
     "15 mm²",
     "25 mm²",
     "20 mm²",
     "16 mm²"
    ],
    "answer": 3,
    "explanation": "Constant volume: S₀ℓ₀ = Sℓ → S = S₀/(1 + εc) = 20/1.25 = 16 mm² (Tutorial 2 page 1).",
    "image": "pages/T2-1.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 1",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 6",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "On a tensile curve, the stress keeps rising after yielding even though the material is already plastic. What does this tell you?",
    "choices": [
     "The material became elastic again",
     "The machine is compressing the specimen",
     "The material strain-hardens: plastic deformation makes it harder to deform further",
     "The section of the bar is increasing"
    ],
    "answer": 2,
    "explanation": "Lecture 1 tensile curve: after the plastic region comes 'strain hardening' up to the UTS, then 'necking'. Chapter 6 explains why: dislocations multiply and block each other.",
    "image": "pages/L1-11.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 11",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "An atom loses one electron. What changes?",
    "choices": [
     "It becomes a different element",
     "It becomes a negative ion",
     "It becomes a positive ion; its atomic number Z does not change",
     "Its mass number A decreases by 1"
    ],
    "answer": 2,
    "explanation": "Atomic structure slides: Z = number of protons defines the element. Removing an electron leaves more protons than electrons → positive ion (cation), as Na⁺ in NaCl (ionic bonding slide).",
    "image": "pages/L23-6.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 6",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "In a real ceramic such as SiO₂, the bond is described as 'mixed'. What does this mean?",
    "choices": [
     "Half the atoms are metallic and half are ionic",
     "The bond is partly ionic and partly covalent, depending on the electronegativity difference",
     "It changes from ionic to metallic with temperature",
     "It has no primary bonds"
    ],
    "answer": 1,
    "explanation": "Ionic bonding slide: in real solids ionic bonding usually exists with covalent bonding. Chapter 5 slide 19: mixed ionic-covalent bonding with various ratios occurs in most ceramics.",
    "image": "pages/L23-10.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 10",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Two atoms of different elements both have A = 40 (e.g. ⁴⁰Ar and ⁴⁰Ca). What can you conclude?",
    "choices": [
     "They have the same number of neutrons",
     "They are isotopes of the same element",
     "They have the same chemistry",
     "They are isobars: same mass number but different numbers of protons (and so of neutrons)"
    ],
    "answer": 3,
    "explanation": "'Nomenclature for elements' slide: isobars are atoms of different elements with the same mass number. Different Z → different element → different number of neutrons too (N = A − Z).",
    "image": "pages/L23-5.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 5",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Why does a glass soften progressively instead of melting at one sharp temperature like a crystal?",
    "choices": [
     "Because glass has no bonds",
     "Because glass contains water",
     "With no long-range order, its bonds are not all identical, so they give way over a range of temperatures",
     "Because glass is a metal"
    ],
    "answer": 2,
    "explanation": "Amorphous structure slide and glass slide: no repeating array. Chapter 6 (amorphous polymers) states the same idea: random structure → no definable Tm, only a glass transition/softening range. Chapter 5's table lists glass 'softening' temperatures in brackets.",
    "image": "pages/L23-29.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 29",
    "ext": "Ashby & Jones, Engineering Materials 2, ch. 15–16 (structure of glasses)"
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "A plane cuts the axes at x = 1, y = 1, z = 1. Give its Miller indices and its role in FCC.",
    "choices": [
     "(100), the close-packed plane of FCC",
     "(111), the close-packed plane of FCC",
     "(110), the close-packed plane of BCC only",
     "(111), a plane with no atoms"
    ],
    "answer": 1,
    "explanation": "Miller method (plane indices slide): inverses of 1, 1, 1 → (111). In the FCC unit cell (slide 24) the close-packed ABC layers are the {111} diagonal planes, perpendicular to the body diagonal.",
    "image": "pages/L23-24.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 24",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 3 (metallic crystal structures, density computations)"
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Why is it 'far easier' to have 12 neighbours in a metal than in diamond?",
    "choices": [
     "Diamond is amorphous",
     "Metal atoms are smaller than carbon atoms",
     "Metals have ionic bonds",
     "Metallic bonds are non-directional, so atoms pack as densely as spheres; diamond's directional bonds force 4 neighbours"
    ],
    "answer": 3,
    "explanation": "Packing slides: metal atoms behave like hard spheres and pack FCC/HCP (12 neighbours). Chapter 5 covalent slide: diamond has 4 bonds at tetrahedral angles, not close-packed, so its density is low.",
    "image": "pages/C5-13.jpg",
    "where": "Chapter 5 – Ceramics, page 13",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A Pb–40 wt% Sn alloy is just BELOW 183 °C. What is the weight fraction of the α phase? (α = 19.2, β = 97.5 wt% Sn)",
    "choices": [
     "≈ 0.27",
     "0.40",
     "≈ 0.51",
     "≈ 0.73"
    ],
    "answer": 3,
    "explanation": "Lever rule: W_α = (C_β − C₀)/(C_β − C_α) = (97.5 − 40)/(97.5 − 19.2) = 57.5/78.3 ≈ 0.73. The fraction of a phase uses the tie-line segment on the OTHER side. Data from the Pb–Sn diagram in class: eutectic 183 °C at 61.9 wt% Sn; α max 19.2 wt% Sn; β min 97.5 wt% Sn.",
    "image": "pages/C4-14.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 14",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Which steel do you expect to be harder: 0.2 wt% C or 0.77 wt% C (both slowly cooled)? Why?",
    "choices": [
     "0.2 wt% C, because ferrite is harder than pearlite",
     "0.2 wt% C, because it has more carbon in solution",
     "0.77 wt% C, because it is 100% pearlite with hard cementite, while 0.2 wt% C is mostly soft ferrite",
     "They are the same"
    ],
    "answer": 2,
    "explanation": "Fe–C slides: more carbon → more pearlite (ferrite + hard Fe₃C). Appendix: low-carbon steel for low-stress/weldable uses; high-carbon 0.7–1.7 C for springs, cutting tools (high-stress).",
    "image": "pages/C4-34.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 34",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A metal is at constant T and pressure. Thermodynamics says any spontaneous change goes toward...",
    "choices": [
     "higher free energy",
     "higher temperature",
     "lower free energy",
     "more dislocations"
    ],
    "answer": 2,
    "explanation": "'Equilibrium and metastable states' slide: under constant T, P and composition, the direction of any spontaneous change is toward a lower free energy; stable equilibrium = minimum free energy.",
    "image": "pages/C4-6.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 6",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why is the iron–carbon diagram usually drawn only up to 6.70 wt% C?",
    "choices": [
     "At 6.70 wt% C we reach the compound cementite Fe₃C, which acts as the second 'component'",
     "Because it is the eutectic",
     "Because graphite melts there",
     "Because iron cannot contain more carbon in any form"
    ],
    "answer": 0,
    "explanation": "Fe–C slide: the right axis ends at 6.70 wt% C = cementite (Fe₃C). The diagram is really Fe–Fe₃C; slide 25 shows θ (Fe₃C) as a vertical line.",
    "image": "pages/C4-24.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 24",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 9 (phase diagrams)"
   },
   {
    "chapter": "5. Ceramics",
    "question": "Stone buildings like the pyramids (5000 years) survive so long. Which ceramic properties explain this?",
    "choices": [
     "Stone conducts heat well",
     "Stone is ductile and very tough",
     "Stone has very low density",
     "Excellent durability and corrosion resistance, and stone is loaded mainly in compression"
    ],
    "answer": 3,
    "explanation": "'Five classes' slide: stone is the oldest and most durable construction material; it is used load-bearing like any ceramic, with the same design criteria. Ceramics resist corrosion and are strong in compression.",
    "image": "pages/C5-8.jpg",
    "where": "Chapter 5 – Ceramics, page 8",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why is ice a serious engineering material in the arctic?",
    "choices": [
     "Ice is the strongest ceramic",
     "Offshore rigs and ice breakers must resist or break huge volumes of ice, so its mechanical properties matter",
     "Ice is used as an electrical conductor",
     "Ice is used to build bridges"
    ],
    "answer": 1,
    "explanation": "'Five classes' slide: ice is a natural ceramic in enormous volumes; its mechanical properties are of primary importance in ice breaking and the construction of offshore oil rigs in the arctic.",
    "image": "pages/C5-8.jpg",
    "where": "Chapter 5 – Ceramics, page 8",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Diamond is the hardest material, so why isn't every cutting tool made of diamond?",
    "choices": [
     "It is very expensive",
     "It conducts electricity too well",
     "It cannot be shaped at all",
     "It is too soft"
    ],
    "answer": 0,
    "explanation": "'Five classes' slide: diamond is the ultimate engineering ceramic (cutting tools, dies, rock drills, abrasives), but it is expensive. Alumina, SiC, Si₃N₄ are cheaper alternatives.",
    "image": "pages/C5-7.jpg",
    "where": "Chapter 5 – Ceramics, page 7",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why do rubbers (elastomers) have such a low modulus (below 0.1 GPa)?",
    "choices": [
     "Deforming them only uncoils and slides chain segments; the strong covalent bonds are hardly stretched",
     "Their covalent bonds are extremely weak",
     "They have an electron sea",
     "They contain no carbon"
    ],
    "answer": 0,
    "explanation": "Slide 4: an elastomer is a tangle of long chains with occasional cross-links; weak inter-chain bonds let segments slide. The stiffness comes from the capacity of segments to slide, not from stretching atomic springs.",
    "image": "pages/C6-4.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 4",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Polymer fibres (e.g. for ropes) are stretched during manufacture. What is the purpose?",
    "choices": [
     "To orient the chains along the fibre axis, which strongly increases strength and stiffness",
     "To make them amorphous",
     "To lower their density",
     "To remove all covalent bonds"
    ],
    "answer": 0,
    "explanation": "Slide 14: one of the most important commercial techniques to improve mechanical strength is predeforming the polymer so that it becomes oriented; load is then carried by strong covalent backbones.",
    "image": "pages/C6-14.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 14",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why do metals strain-harden as they are deformed plastically?",
    "choices": [
     "The elastic modulus doubles",
     "The bonds become stronger with strain",
     "The grains melt",
     "Dislocations multiply and get in each other's way, so more stress is needed to keep them moving"
    ],
    "answer": 3,
    "explanation": "Slide 11: obstacles to dislocation motion cause the yield stress. During plastic flow new dislocations are created and tangle, adding obstacles (Lecture 1 curve: strain-hardening region).",
    "image": "pages/C6-11.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 11",
    "ext": "Ashby & Jones, Engineering Materials 1 (ch. 3–6: bonding and moduli; ch. 9–10: dislocations and yield) and Engineering Materials 2 (ch. 17–18: ceramics, Weibull)"
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "The plastic work to necking is 81 MJ/m³ and the gauge volume is 1.27×10⁻⁶ m³. How much energy is that?",
    "choices": [
     "≈ 100 kJ",
     "≈ 81 J/m³",
     "≈ 0.1 J",
     "≈ 100 J"
    ],
    "answer": 3,
    "explanation": "W = w·V₀ = 81×10⁶ × 1.27×10⁻⁶ ≈ 103 J (homework page 6; Tutorial 2 page 5 gives ≈ 100 J).",
    "image": "pages/HW-6.jpg",
    "where": "Homework – mild steel tensile test explained, page 6",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A force of 150 N on a 1.5 mm² section starts yielding (σ_y = 100 MPa), and E = 10⁵ MPa. What is the yield strain?",
    "choices": [
     "10%",
     "1%",
     "0.1%",
     "0.01%"
    ],
    "answer": 2,
    "explanation": "Tutorial 2 Ex. 4 q4: ε_y = σ_y/E = 100/10⁵ = 10⁻³ = 0.1%. Elastic strains of metals are always small (a few 0.1%).",
    "image": "pages/T2-6.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 6",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A steel (E = 200 GPa) is loaded to σ = 300 MPa where the total strain is 0.010, then unloaded. What permanent strain remains?",
    "choices": [
     "0.0015",
     "0",
     "≈ 0.0085",
     "0.010"
    ],
    "answer": 2,
    "explanation": "Unloading follows the elastic slope E (Tutorial 2 page 1, homework page 3). The elastic part recovered is σ/E = 300/200000 = 0.0015, so the permanent strain is 0.010 − 0.0015 = 0.0085.",
    "image": "pages/HW-3.jpg",
    "where": "Homework – mild steel tensile test explained, page 3",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 7",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "Which statement best explains why civilisations were named 'Stone Age', 'Bronze Age', 'Iron Age'?",
    "choices": [
     "They were named after the first metal discovered in nature",
     "They were named after the colour of their buildings",
     "The names come from the density of each material",
     "Each new material that could be produced changed what tools and structures a society could make"
    ],
    "answer": 3,
    "explanation": "'Materials and Human Civilization' slide: the development of human societies is closely related to materials, and civilisations have been named after their level of materials development.",
    "image": "pages/L1-5.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 5",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Copper has Z = 29. Copper-63 and copper-65 exist. What differs between them?",
    "choices": [
     "The number of electrons in the neutral atom",
     "The number of neutrons (34 vs 36); the number of protons is the same",
     "The number of protons (29 vs 31)",
     "Nothing: they are isobars"
    ],
    "answer": 1,
    "explanation": "'Nomenclature for elements' slide: isotopes = same Z, different mass number A. N = A − Z: 63 − 29 = 34 and 65 − 29 = 36. Electrons = protons = 29 in both neutral atoms.",
    "image": "pages/L23-5.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 5",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Why can the HCl molecule bond to its neighbours more strongly than argon atoms bond to each other?",
    "choices": [
     "Ar has a permanent dipole that repels",
     "HCl forms metallic bonds",
     "HCl forms ionic bonds with its neighbours",
     "HCl has a permanent dipole (H end +, Cl end −), whereas Ar only has fluctuating, temporary dipoles"
    ],
    "answer": 3,
    "explanation": "'Polar molecule-induced dipole bonds' slide: the permanent dipole moment of HCl leads to bonding whose magnitude is greater than for fluctuating induced dipoles.",
    "image": "pages/L23-15.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 15",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "In an ionic crystal like NaCl, why does each Na⁺ want to be surrounded by Cl⁻ only?",
    "choices": [
     "Because the bond is directional like in diamond",
     "Because Cl⁻ ions are metallic",
     "To maximise attraction between opposite charges and avoid repulsion between like charges",
     "Because Na⁺ and Na⁺ form covalent bonds"
    ],
    "answer": 2,
    "explanation": "Figure 2.9 on the ionic bonding slide shows alternating Na⁺/Cl⁻. Chapter 5: ions pack densely, but ions of the same charge must not touch; each Na⁺ has 6 Cl⁻ and no Na⁺ neighbours.",
    "image": "pages/L23-10.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 10",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "A plane cuts the x axis at 2 and is parallel to y and z. Which simpler plane belongs to the same family of parallel planes?",
    "choices": [
     "(122)",
     "(011)",
     "(100): the intercepts 2, ∞, ∞ give (1/2, 0, 0), cleared to (100)",
     "(200) only, never (100)"
    ],
    "answer": 2,
    "explanation": "Plane indices slide: take inverses (1/2, 0, 0) then reduce to the lowest integers with the same ratio → (100). Parallel planes share the same Miller indices.",
    "image": "pages/L23-27.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 27",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Polyethylene (–CH₂–)ₙ and PTFE (–CF₂–)ₙ have the same backbone. What makes them different?",
    "choices": [
     "The side atoms: H in PE, F in PTFE",
     "PTFE is a ceramic",
     "PE has ionic bonds",
     "PTFE has no carbon backbone"
    ],
    "answer": 0,
    "explanation": "'Atoms packing in polymers' slide: five common polymers share the C–C backbone (strong carbon–carbon bonds in red); PE has H side atoms, PP a CH₃, PS a C₆H₅, PVC a Cl, PTFE F atoms.",
    "image": "pages/L23-30.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 30",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "What is the difference between a eutectic and a eutectoid reaction?",
    "choices": [
     "Eutectic: liquid → two solids; eutectoid: one solid → two solids",
     "Eutectic: solid → liquid; eutectoid: liquid → gas",
     "They are the same reaction",
     "Eutectoid only happens in Pb–Sn"
    ],
    "answer": 0,
    "explanation": "Eutectic (Pb–Sn, slide 17): L → α + β at 183 °C. Eutectoid (Fe–C, slides 24–26): γ (solid austenite) → α + Fe₃C at 727 °C.",
    "image": "pages/C4-26.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 26",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why is a solid-solution alloy (e.g. brass) stronger than the pure metal (copper)?",
    "choices": [
     "Solute atoms of a different size distort the lattice and make dislocations harder to move",
     "Brass has larger grains",
     "Zinc makes copper amorphous",
     "Solute atoms remove all dislocations"
    ],
    "answer": 0,
    "explanation": "Ch. 4 slide 2: alloys give better mechanical properties. Ch. 6 slide 6: dissolved atoms rarely have the host's size, so they distort the lattice; this is one of the reasons alloys are stronger. Appendix: Cu yield 75 MPa, brass 200 MPa.",
    "image": "pages/C6-6.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 6",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "The same Pb–10 wt% Sn alloy cools from 200 °C to room temperature. What happens and why?",
    "choices": [
     "It crosses the solvus: the α solubility of Sn drops, so small β particles precipitate",
     "It melts",
     "Nothing, α is stable down to 0 °C",
     "Eutectic lamellae appear"
    ],
    "answer": 0,
    "explanation": "Slide 21 (second case, alloy C₂): above the solvus the micro is α of composition C₂; crossing the solvus exceeds the α solubility → β particles form and grow as T decreases.",
    "image": "pages/C4-21.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 21",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why are Cu and Ni completely soluble, but carbon has very limited solubility in iron?",
    "choices": [
     "Cu and Ni are similar in size and structure (substitutional); C is much smaller and must squeeze into interstitial holes",
     "Fe and C have the same crystal structure",
     "Cu–Ni forms interstitial solutions",
     "Carbon is a gas"
    ],
    "answer": 0,
    "explanation": "Slide 10: Cu–Ni is complete because of same FCC structure, similar radii, electronegativity, valence. Slide 2: small atoms like C fit between larger metal atoms (interstitial), and there is little room → limited solubility.",
    "image": "pages/C4-10.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 10",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Brass with 30 wt% Zn and pure copper both have one phase. Which description applies?",
    "choices": [
     "Brass is heterogeneous because it has two elements",
     "Both are mixtures",
     "Both are homogeneous systems; brass has two components, copper one",
     "Copper has two phases"
    ],
    "answer": 2,
    "explanation": "Definitions slide: a phase may contain one or more components; a single-phase system is homogeneous. A binary alloy has two components but can still be one phase (solid solution).",
    "image": "pages/C4-3.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 3",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Concrete has a modulus of rupture of only ≈ 7 MPa but a compressive strength of ≈ 50 MPa. What does this imply for its use?",
    "choices": [
     "Concrete is best used in tension",
     "Concrete is ductile, so the numbers do not matter",
     "Concrete must never carry any load",
     "Use concrete in compression, and add steel bars where tension appears (reinforced concrete)"
    ],
    "answer": 3,
    "explanation": "Properties of ceramics table: concrete compressive strength 50 MPa, modulus of rupture 7 MPa. Like all ceramics it is weak in tension, so it is loaded in compression or reinforced.",
    "image": "pages/C5-10.jpg",
    "where": "Chapter 5 – Ceramics, page 10",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 16 (reinforced concrete)"
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why are Na₂O and CaO added to silica to make soda-lime glass?",
    "choices": [
     "To make it conduct electricity",
     "To lower the melting/softening point so the glass is easier to form",
     "To raise its melting point above 3000 °C",
     "To make it crystalline"
    ],
    "answer": 1,
    "explanation": "'Five classes' slide: all glasses are based on silica SiO₂ with additions to reduce the melting point or give other special properties. Soda-lime = 70 SiO₂, 10 CaO, 15 Na₂O: windows and bottles, easily formed.",
    "image": "pages/C5-6.jpg",
    "where": "Chapter 5 – Ceramics, page 6",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "A spring-like bond of stiffness S is stretched by δ. Which expression gives the stored energy?",
    "choices": [
     "U = S·δ²/2",
     "U = S·δ",
     "U = 2Sδ²",
     "U = S/δ"
    ],
    "answer": 0,
    "explanation": "Slide 2: U = Fδ/2 (area under the linear force–displacement line) with F = Sδ → U = Sδ²/2. This is why the energy curve around r₀ is a parabola.",
    "image": "pages/C6-2.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 2",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why does a covalent ceramic usually break before it can yield?",
    "choices": [
     "Moving a dislocation needs breaking and remaking localised covalent bonds, which costs more than growing a crack",
     "Dislocations move too easily",
     "Covalent bonds are weaker than metallic ones",
     "Ceramics have no flaws"
    ],
    "answer": 0,
    "explanation": "Slide 22: in covalently bonded materials (Si, diamond) it is very difficult for the dislocation to move because of the energy needed to break and make bonds. So the stress reaches the fracture stress of a flaw first.",
    "image": "pages/C6-22.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 22",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "An edge dislocation and a screw dislocation both carry slip. How do they differ in geometry?",
    "choices": [
     "Edge: Burgers vector ⊥ line (extra half-plane); screw: Burgers vector ∥ line (spiral ramp)",
     "Screw dislocations are point defects",
     "Edge: b ∥ line; screw: b ⊥ line",
     "They have no Burgers vector"
    ],
    "answer": 0,
    "explanation": "'Imperfections in solids' slide: edge dislocation = extra half-plane inserted, b ⊥ line; screw = spiral planar ramp from shear, b ∥ line. b measures the lattice distortion.",
    "image": "pages/C6-17.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 17",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "With K = 570 MPa and n = 0.25, predict Rm. (εu = n, S = S₀e^(−εu), Rm = σt(εu)·S/S₀)",
    "choices": [
     "≈ 570 MPa",
     "≈ 314 MPa",
     "≈ 143 MPa",
     "≈ 403 MPa"
    ],
    "answer": 1,
    "explanation": "σt(0.25) = 570 × 0.25^0.25 ≈ 403 MPa (Tutorial 2 page 5). Rm = Fmax/S₀ = 403 × e^(−0.25) = 403 × 0.779 ≈ 314 MPa, close to the measured 307 MPa.",
    "image": "pages/T2-5.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 5",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Why does thermal softening make necking worse once a zone becomes slightly hotter?",
    "choices": [
     "The hot zone becomes stronger and stops deforming",
     "The hot zone is weaker, so it deforms more, which heats it more: a runaway localisation",
     "Heating increases the section",
     "Heat spreads evenly and nothing happens"
    ],
    "answer": 1,
    "explanation": "Homework page 6: hot steel is weaker → the hot zone deforms more → it gets hotter → localisation (earlier neck; at high speed, adiabatic shear bands).",
    "image": "pages/HW-6.jpg",
    "where": "Homework – mild steel tensile test explained, page 6",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "On the homework graph, the curves σ = Kεⁿ and dσ/dε = nσ/ε cross at one point. What does that point mean?",
    "choices": [
     "The end of the elastic range",
     "The yield point",
     "The fracture point",
     "The onset of necking, at ε = n"
    ],
    "answer": 3,
    "explanation": "Homework page 5: Considère dσ/dε = σ is reached where the two curves cross, exactly at ε = n (εu = 0.25 for the mild steel): start of necking.",
    "image": "pages/HW-5.jpg",
    "where": "Homework – mild steel tensile test explained, page 5",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Considère's criterion dσ/dε = σ says necking starts at maximum load. What is the physical idea?",
    "choices": [
     "The elastic modulus becomes zero",
     "Hardening can no longer compensate the loss of section; a slightly thinner zone then keeps thinning",
     "The material suddenly softens",
     "The specimen starts to compress"
    ],
    "answer": 1,
    "explanation": "Tutorial 2 page 5: dF = S dσ + σ dS = 0. Physically, hardening (dσ) can no longer compensate the loss of section (dS); any local thinning then grows into a neck.",
    "image": "pages/T2-5.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 5",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 8",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "A transformer core must magnetise and demagnetise easily many times per second. Which magnetic behaviour is needed?",
    "choices": [
     "Hard magnetic behaviour (high remanence), like a permanent magnet",
     "High optical absorption",
     "High dielectric constant",
     "Soft magnetic behaviour (low remanence)"
    ],
    "answer": 3,
    "explanation": "Electrical, magnetic and optical properties slide: 'hard' magnetic behaviour (permanent magnet, keeps its magnetisation = high remanence) vs 'soft' (transformer core). A transformer needs soft behaviour so little energy is lost each cycle.",
    "image": "pages/L1-14.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 14",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Mercury and tungsten are both metallic. Why does Hg melt at −39 °C and W at 3410 °C?",
    "choices": [
     "Hg is not really metallic",
     "W has ionic bonds",
     "Metallic bond strength varies a lot: Hg ≈ 68 kJ/mol vs W ≈ 849 kJ/mol",
     "Melting point does not depend on bonding"
    ],
    "answer": 2,
    "explanation": "Table 2.3 (metallic row): Hg 68 kJ/mol → −39 °C, W 849 kJ/mol → 3410 °C. The metallic bonding slide gives the range 68–850 kJ/mol.",
    "image": "pages/L23-16.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 16",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Water (H₂O) melts at 0 °C but Cl₂ at −101 °C, although both are made of molecules. Why the difference?",
    "choices": [
     "Water molecules are linked by hydrogen bonds (51 kJ/mol), stronger than Cl₂'s van der Waals bonds (31 kJ/mol)",
     "Cl₂ has ionic bonds",
     "Water molecules are heavier",
     "Water has covalent bonds between molecules"
    ],
    "answer": 0,
    "explanation": "Table 2.3: Cl₂ van der Waals 31 kJ/mol, −101 °C; H₂O hydrogen bond 51 kJ/mol, 0 °C. Permanent dipoles (hydrogen bonds) attract more than fluctuating induced dipoles.",
    "image": "pages/L23-16.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 16",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Why are metals ductile while ionic crystals are brittle, based on the bonding pictures?",
    "choices": [
     "In metals ion cores can slide in the electron sea and stay bonded; in ionic crystals sliding brings like charges face to face",
     "Ionic bonds are weaker than metallic bonds",
     "Metals have no electrons",
     "Ionic crystals have an electron sea"
    ],
    "answer": 0,
    "explanation": "Metallic bonding slide: positive cores held by a sea of electrons (non-directional). Ionic bonding: + and − ions alternate. Chapter 6 slide 11: shearing an ionic crystal can carry Na⁺ over Na⁺ → strong repulsion.",
    "image": "pages/L23-12.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 12",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "What are the indices of the direction going from point (1, 0, 0) to point (0, 1, 1)?",
    "choices": [
     "[111]",
     "[011]",
     "(1̄11)",
     "[1̄11]"
    ],
    "answer": 3,
    "explanation": "Direction indices slide: direction = end − start = (0−1, 1−0, 1−0) = (−1, 1, 1) → [1̄11]. Square brackets for directions, round ones for planes.",
    "image": "pages/L23-28.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 28",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "NaCl has Cl⁻ on an FCC lattice and Na⁺ in every octahedral hole. What does that imply about the formula?",
    "choices": [
     "There are twice as many holes, giving NaCl₂",
     "There are as many octahedral holes as Cl⁻ ions in FCC, giving a 1:1 ratio, i.e. NaCl",
     "The ratio depends on temperature",
     "There is one hole per cell, giving Na₄Cl"
    ],
    "answer": 1,
    "explanation": "Chapter 5 ionic slide: Cl⁻ on the corners and face centres (4 per cell), Na⁺ in the octahedral voids (also 4 per cell: one at the centre + 12 edges × 1/4) → 4 Na : 4 Cl = 1:1.",
    "image": "pages/C5-12.jpg",
    "where": "Chapter 5 – Ceramics, page 12",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 3 (metallic crystal structures, density computations)"
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A Pb–70 wt% Sn alloy (between 61.9 and 97.5 wt% Sn) is slowly cooled. What microstructure do you predict?",
    "choices": [
     "Primary α grains + eutectic",
     "Only β grains",
     "100% eutectic",
     "Primary β grains surrounded by eutectic (α + β lamellae)"
    ],
    "answer": 3,
    "explanation": "By symmetry with slide 23 (40 wt% Sn → primary α + eutectic): on the Sn-rich side of the eutectic, the first solid to form in the β + L field is β, then the remaining liquid becomes eutectic at 183 °C.",
    "image": "pages/C4-23.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 23",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 9 (phase diagrams)"
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Cu–35 wt% Ni at 1250 °C: tie line gives C_L = 31.5 and C_α = 42.5 wt% Ni. What fraction is liquid?",
    "choices": [
     "≈ 0.68",
     "≈ 0.74",
     "≈ 0.32",
     "0.35"
    ],
    "answer": 0,
    "explanation": "Lever rule (slide 15): W_L = (C_α − C₀)/(C_α − C_L) = (42.5 − 35)/(42.5 − 31.5) = 7.5/11 ≈ 0.68; W_α ≈ 0.32.",
    "image": "pages/C4-15.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 15",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 9 (phase diagrams)"
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "The two phases of an alloy have fixed compositions in a two-phase field. What changes if you increase the overall alloy composition C₀ at constant temperature?",
    "choices": [
     "A third phase appears",
     "Only the relative amounts of the two phases change; their compositions stay the same",
     "Nothing changes at all",
     "The compositions of both phases change"
    ],
    "answer": 1,
    "explanation": "Lever rule slides: at fixed T the tie line ends (C_α, C_L) are fixed by the boundaries. Moving C₀ along the tie line only moves the fulcrum, changing the fractions.",
    "image": "pages/C4-14.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 14",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why does the eutectic structure form as thin alternating lamellae of α and β?",
    "choices": [
     "α and β have very different compositions, and thin layers keep the diffusion distances of Pb and Sn atoms short",
     "Because α and β have the same composition",
     "Because the liquid is already layered",
     "Because dislocations line up"
    ],
    "answer": 0,
    "explanation": "Slide 17 (IV): the eutectic reaction needs redistribution of Pb and Sn by atomic diffusion. The simultaneous formation of α and β in layers (Pb moving one way, Sn the other) keeps diffusion paths short.",
    "image": "pages/C4-17.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 17",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why does a single-phase metal still have internal boundaries?",
    "choices": [
     "It is polycrystalline: millions of grains with different orientations meet at grain boundaries",
     "Because it is amorphous",
     "Because it is a eutectic",
     "Because it contains a second phase"
    ],
    "answer": 0,
    "explanation": "Grain and phase boundaries slide: a single-phase metal is polycrystalline, made up of millions of small grains stuck together by grain boundaries. Interphase boundaries appear only when there are two phases.",
    "image": "pages/C4-7.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 7",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Classify these ceramics: Al₂O₃ and SiC. Which is mainly ionic and which mainly covalent?",
    "choices": [
     "Both metallic",
     "Both mainly ionic",
     "Al₂O₃ mainly ionic (metal + non-metal); SiC mainly covalent (two non-metals)",
     "Al₂O₃ covalent, SiC ionic"
    ],
    "answer": 2,
    "explanation": "Ionic ceramics are metal + non-metal compounds (NaCl, MgO, Al₂O₃, ZrO₂, slide 12); covalent ceramics are two non-metals or pure elements (SiO₂, SiC, diamond, slide 13).",
    "image": "pages/C5-13.jpg",
    "where": "Chapter 5 – Ceramics, page 13",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Na has electronegativity 0.9 and Cl 3.0. Using %IC = [1 − exp(−0.25·ΔE²)] × 100, what is the ionic character of NaCl?",
    "choices": [
     "≈ 67%",
     "100%",
     "≈ 2%",
     "≈ 33%"
    ],
    "answer": 0,
    "explanation": "ΔE = 2.1, ΔE² = 4.41, exp(−1.10) = 0.33 → %IC ≈ 67%. NaCl is mostly ionic but still has some covalent character, as said on the ionic bonding slides (mixed bonding).",
    "image": "pages/C5-19.jpg",
    "where": "Chapter 5 – Ceramics, page 19",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 2, Eq. 2.16"
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "A rubber band at room temperature is stretchy, but dipped in liquid nitrogen it shatters like glass. Why?",
    "choices": [
     "It becomes metallic",
     "The nitrogen dissolves the cross-links",
     "It is cooled below its glass transition Tg, where segments are frozen and the polymer is glassy and brittle",
     "It melts"
    ],
    "answer": 2,
    "explanation": "Slide 12: at T < Tg the polymer is glassy and brittle; at T > Tg it is rubbery (elastomeric). Rubbers have a Tg far below room temperature.",
    "image": "pages/C6-12.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 12",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why is a polycrystal stronger than a single crystal of the same metal at room temperature?",
    "choices": [
     "Polycrystals have stiffer bonds",
     "Single crystals have more vacancies",
     "Single crystals are amorphous",
     "Grain boundaries are barriers: dislocations cannot cross them easily because the slip planes change orientation"
    ],
    "answer": 3,
    "explanation": "Slide 9: dislocations cannot cross the grain boundaries (barrier to slip); polycrystalline materials are stronger than single crystals.",
    "image": "pages/C6-9.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 9",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "When a semi-crystalline polymer is cold-drawn, the neck travels along the whole bar. Why doesn't it localise like in steel?",
    "choices": [
     "The polymer has no amorphous phase",
     "The neck melts",
     "Chains in the neck align and strengthen it, so the next, weaker section deforms instead",
     "The polymer is perfectly elastic"
    ],
    "answer": 2,
    "explanation": "Slide 14: within the neck the chains become oriented → localised strengthening → resistance to further deformation there, so elongation proceeds by propagating the neck. In ductile metals all further deformation stays in the neck.",
    "image": "pages/C6-14.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 14",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Why is toughness much larger than resilience for a ductile metal?",
    "choices": [
     "Resilience includes fracture energy",
     "Toughness only counts elastic energy",
     "They are always equal",
     "Toughness includes the large plastic work up to fracture, while resilience counts only the small elastic energy"
    ],
    "answer": 3,
    "explanation": "Tutorial 2 Ex. 4 q5: toughness = energy up to fracture (elastic + plastic); resilience = elastic energy. For mild steel the plastic work to necking is ≈ 81 MJ/m³ vs ≈ 0.05 MJ/m³ elastic.",
    "image": "pages/T2-6.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 6",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "The PA66 bar carries 70 MPa nominal stress while its maximum nominal stress is ≈ 56 MPa. What happens?",
    "choices": [
     "It yields a little and stops",
     "It gets stronger and holds the load",
     "It cannot carry the load: it necks, draws and finally breaks",
     "It stays elastic"
    ],
    "answer": 2,
    "explanation": "Tutorial 2 Ex. 1 q3: 70 MPa > σ_y (43–47 MPa) and > max nominal ≈ 56 MPa. The bar can carry at most Fmax ≈ 450 N < 560 N, so it necks, draws and breaks.",
    "image": "pages/T2-2.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 2",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Theory predicts necking at εt = 0.25 but the experiment shows 0.20. Which reason does the homework give?",
    "choices": [
     "The measurement of force is wrong",
     "Hollomon's law is perfect, the steel was wrong",
     "The specimen was compressed",
     "At large strain the real hardening rate falls faster than the power law, and small specimen defects trigger the neck earlier"
    ],
    "answer": 3,
    "explanation": "Homework page 6: Hollomon isn't perfect at large strain (n is not constant); the criterion depends on the slope, so a small misfit shifts εu a lot. Defects (thickness variations, edges) also trigger necking earlier.",
    "image": "pages/HW-6.jpg",
    "where": "Homework – mild steel tensile test explained, page 6",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Where does the ≈ 10% of plastic work that is NOT turned into heat go, and what does it do?",
    "choices": [
     "It is lost as light",
     "It melts the grain boundaries",
     "It is stored in the new dislocations, which is what makes the metal harder (strain hardening)",
     "It is stored as elastic energy in the grips"
    ],
    "answer": 2,
    "explanation": "Homework page 6: ≈ 90% becomes heat, ≈ 10% stays stored as dislocations; that stored part is the hardening.",
    "image": "pages/HW-6.jpg",
    "where": "Homework – mild steel tensile test explained, page 6",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 9",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "A part is designed with σ_fail = 600 MPa and a safety factor of 3. What is the maximum stress you may apply?",
    "choices": [
     "1800 MPa",
     "600 MPa",
     "597 MPa",
     "200 MPa"
    ],
    "answer": 3,
    "explanation": "Lecture 1 tensile slide: σ_applied ≤ σ_allow = σ_fail / S.F. = 600/3 = 200 MPa. A safety factor always divides the failure stress.",
    "image": "pages/L1-11.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 11",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Which bond type would you expect in silicon (Si), a pure non-metal element, and why?",
    "choices": [
     "Van der Waals only",
     "Ionic, because Si transfers electrons to Si",
     "Covalent, because identical non-metal atoms have no electronegativity difference and share electrons",
     "Metallic, because all elements are metallic"
    ],
    "answer": 2,
    "explanation": "Table 2.3 lists Si under covalent (450 kJ/mol, 1410 °C). Covalent bonding happens between atoms with small electronegativity difference, usually non-metals (Chapter 5, slide 19).",
    "image": "pages/L23-16.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 16",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "On the energy–distance curve of two atoms, what would happen if you pushed them closer than r₀?",
    "choices": [
     "Nothing changes: the energy is flat",
     "The energy rises steeply because the repulsive term dominates, so they push apart",
     "The attractive term dominates and the bond gets stronger",
     "The energy keeps decreasing so they fuse"
    ],
    "answer": 1,
    "explanation": "'Atomic bondings' slide: total energy = repulsive + attractive. Below r₀ the repulsive curve rises sharply (too close → repulsion), above r₀ attraction weakens (too far → no attraction). r₀ is the minimum.",
    "image": "pages/L23-8.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 8",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "A plane cuts x at 1/2, y at 1 and is parallel to z. What are its Miller indices?",
    "choices": [
     "(120)",
     "(1/2 1 0)",
     "(21∞)",
     "(210)"
    ],
    "answer": 3,
    "explanation": "Plane indices slide method: intercepts 1/2, 1, ∞ → inverses 2, 1, 0 → already integers → (210). Never write ∞ or fractions in Miller indices.",
    "image": "pages/L23-27.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 27",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "How many distinct planes belong to the {100} family in a cube, and what are they?",
    "choices": [
     "8: one per corner",
     "3: (100), (010), (001), the cube faces",
     "6: all the diagonal planes",
     "1: only (100)"
    ],
    "answer": 1,
    "explanation": "Plane indices slide (Fig 5.5): (100), (010), (001) form the collective description {100}. The six diagonal planes form {110}.",
    "image": "pages/L23-27.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 27",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "A heavily cross-linked polymer (epoxy) is heated. Unlike polyethylene, it does not melt into a liquid. Why?",
    "choices": [
     "The covalent cross-links tie all chains into one network, so chains cannot slide apart",
     "Epoxy is crystalline",
     "Epoxy has no covalent bonds",
     "Epoxy has a lower bond energy"
    ],
    "answer": 0,
    "explanation": "Polymer slide (d): heavily cross-linked polymers like epoxy inhibit chain sliding; slide 31 (b): cross-links bond the chains tightly with strong covalent bonds. Without them, only weak secondary bonds hold chains (PE).",
    "image": "pages/L23-32.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 32",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why does proeutectoid ferrite in a hypoeutectoid steel form first at the austenite grain boundaries?",
    "choices": [
     "Grain boundaries are disordered, higher-energy sites where a new phase nucleates more easily",
     "Because the boundaries are richer in carbon",
     "Because grain boundaries are perfect crystals",
     "Because ferrite is liquid"
    ],
    "answer": 0,
    "explanation": "Slide 27 sketches show α forming along γ grain boundaries. Ch. 4 slide 7: atoms in grain boundaries are packed in a less ordered way (density as low as 50%), so nucleation is easier there.",
    "image": "pages/C4-27.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 27",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 9 (phase diagrams)"
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A 0.38 wt% C steel is slowly cooled. What fraction is proeutectoid ferrite? (α = 0.022, eutectoid = 0.77 wt% C)",
    "choices": [
     "≈ 0.48",
     "≈ 0.52",
     "≈ 0.38",
     "≈ 0.94"
    ],
    "answer": 1,
    "explanation": "Just above 727 °C: W_α = (0.77 − 0.38)/(0.77 − 0.022) = 0.39/0.748 ≈ 0.52. The remaining γ (≈ 0.48, at 0.77 wt% C) becomes pearlite. Compare the Fig 9.25 micrograph (0.38 wt% C), about half white ferrite.",
    "image": "pages/C4-27.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 27",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "For the eutectic alloy (61.9 wt% Sn) just below 183 °C, what is the fraction of β? (α = 19.2, β = 97.5 wt% Sn)",
    "choices": [
     "1.00",
     "≈ 0.45",
     "≈ 0.62",
     "≈ 0.55"
    ],
    "answer": 3,
    "explanation": "W_β = (C₀ − C_α)/(C_β − C_α) = (61.9 − 19.2)/(97.5 − 19.2) = 42.7/78.3 ≈ 0.55. So the eutectic lamellae are ≈ 45% α and 55% β by weight.",
    "image": "pages/C4-17.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 17",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Why do grains in a cast ingot grow long and columnar from the mould walls (zone basaltique)?",
    "choices": [
     "Because the mould is rolled",
     "They grow fastest in the direction of heat loss, perpendicular to the cold wall",
     "Because the liquid is amorphous",
     "Because of a eutectoid reaction"
    ],
    "answer": 1,
    "explanation": "'Shapes of grains and phases' slide: in casting the solidifying grains are often elongated in the direction of the easiest heat loss: skin zone, columnar (basaltic) zone, equiaxed core.",
    "image": "pages/C4-30.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 30",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A 1.0 wt% C steel is slowly cooled. What fraction is proeutectoid cementite? (eutectoid 0.77, Fe₃C 6.70 wt% C)",
    "choices": [
     "≈ 0.96",
     "≈ 0.15",
     "≈ 0.23",
     "≈ 0.04"
    ],
    "answer": 3,
    "explanation": "Just above 727 °C: W_Fe₃C = (1.0 − 0.77)/(6.70 − 0.77) = 0.23/5.93 ≈ 0.04. So the steel is ≈ 96% pearlite plus a thin Fe₃C network at old γ grain boundaries (slide 28).",
    "image": "pages/C4-28.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 28",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Recent ceramic processing aims to reduce the size and number of pores and cracks. What is the expected gain?",
    "choices": [
     "Lower melting point",
     "Much higher tensile strength, approaching high-strength steel",
     "Higher electrical conductivity",
     "Higher ductility like a metal"
    ],
    "answer": 1,
    "explanation": "'Microstructure of ceramics' slide: recent processing reduces the size and number of cracks and pores, giving ceramic bodies with tensile strengths as high as high-strength steel. Strength depends on K_IC and the largest flaw.",
    "image": "pages/C5-15.jpg",
    "where": "Chapter 5 – Ceramics, page 15",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "In a cermet cutting tool (WC–Co), what is the job of each phase?",
    "choices": [
     "WC particles give hardness and wear resistance; the cobalt metal binder gives toughness",
     "Both give electrical conductivity",
     "WC gives toughness, Co gives hardness",
     "Co is a ceramic and WC a polymer"
    ],
    "answer": 0,
    "explanation": "'Ceramic composites' slide: cermets are hard tungsten carbide particles bonded by metallic cobalt (like gravel bonded with tar). The great hardness of ceramics is combined with the toughness of a metal.",
    "image": "pages/C5-9.jpg",
    "where": "Chapter 5 – Ceramics, page 9",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why are metals ductile while covalent ceramics are not, according to 'Dislocations & materials classes'?",
    "choices": [
     "Metals contain no dislocations",
     "Ceramics have no crystal structure",
     "Metals have non-directional bonding and close-packed slip directions; covalent ceramics have directional bonds",
     "Metals have more directional bonds"
    ],
    "answer": 2,
    "explanation": "Slide 18: metals: dislocation motion easier (non-directional bonding, close-packed directions for slip). Covalent ceramics (Si, diamond): motion hard (directional bonding). Ionic (NaCl): motion hard (must avoid ++ and −− neighbours).",
    "image": "pages/C6-18.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 18",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Why does a higher cohesive energy give a higher Young's modulus?",
    "choices": [
     "Modulus depends only on grain size",
     "Stronger bonds are stiffer springs, so a larger force is needed for the same atomic displacement",
     "Cohesive energy lowers bond stiffness",
     "Cohesive energy only affects density"
    ],
    "answer": 1,
    "explanation": "Slide 2: the greater the cohesive energy, the stronger the bonds and the higher the modulus; bonds behave like little springs (bond table: covalent stiffest, van der Waals softest).",
    "image": "pages/C6-2.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 2",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Two springs: S = 100 N/m between atoms 0.2 nm apart. Using E ≈ S/r₀, estimate Young's modulus.",
    "choices": [
     "≈ 5000 GPa",
     "≈ 20 GPa",
     "≈ 500 GPa",
     "≈ 50 GPa"
    ],
    "answer": 2,
    "explanation": "Slide 2 treats bonds as springs. E ≈ S/r₀ = 100 / (0.2×10⁻⁹) = 5×10¹¹ Pa = 500 GPa, in the covalent range of the bond table (S 50–180 N/m → E 200–1000 GPa).",
    "image": "pages/C6-2.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 2",
    "ext": "Ashby & Jones, Engineering Materials 1 (ch. 3–6: bonding and moduli; ch. 9–10: dislocations and yield) and Engineering Materials 2 (ch. 17–18: ceramics, Weibull)"
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A bar goes from ℓ₀ = 50 mm to ℓ = 60 mm. Give the conventional and the true strain.",
    "choices": [
     "εc = 0.20 and εt ≈ 0.18",
     "εc = εt = 0.20",
     "εc = 0.18 and εt = 0.20",
     "εc = 0.17 and εt = 0.20"
    ],
    "answer": 0,
    "explanation": "εc = (60 − 50)/50 = 0.20; εt = ln(60/50) = ln 1.2 ≈ 0.182. The true strain is always a bit smaller in tension (Tutorial 2 page 1).",
    "image": "pages/T2-1.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 1",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A flat specimen 10 mm × 2 mm carries F = 3000 N. What is the conventional stress?",
    "choices": [
     "15 MPa",
     "1500 MPa",
     "300 MPa",
     "150 MPa"
    ],
    "answer": 3,
    "explanation": "σc = F/S₀ = 3000 N / 20 mm² = 150 N/mm² = 150 MPa (Tutorial 2 page 1; homework trick N/mm² = MPa).",
    "image": "pages/T2-1.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 1",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Why does unloading from Rp0.2 leave exactly 0.2% permanent strain?",
    "choices": [
     "Because the material is perfectly plastic",
     "It is a coincidence",
     "Because 0.2% is the elastic strain",
     "Unloading is elastic, so it follows a line parallel to the elastic slope, which is exactly the offset line"
    ],
    "answer": 3,
    "explanation": "Homework page 3: if you unload from Rp0.2, the bar keeps exactly 0.2% permanent strain, because unloading is elastic and parallel to E, the same line used to build the offset.",
    "image": "pages/HW-3.jpg",
    "where": "Homework – mild steel tensile test explained, page 3",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "The PA66 neck showed a local strain of 94% while the extensometer gave 43%. What does this tell you about strain after necking?",
    "choices": [
     "The extensometer measured compression",
     "The polymer did not neck",
     "The strain is uniform",
     "It is concentrated in the neck, so an average over the gauge length underestimates the local strain"
    ],
    "answer": 3,
    "explanation": "Tutorial 2 page 2 (limits): after necking the true curve must be measured locally (video extensometer). Same idea as the homework: after Fmax all strain goes into the neck.",
    "image": "pages/T2-2.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 2",
    "ext": null
   }
  ]
 },
 {
  "name": "Version 10",
  "questions": [
   {
    "chapter": "1. Introduction & properties",
    "question": "A designer needs a light aircraft part that is stiff. Which ratio should she compare between candidate materials, and why?",
    "choices": [
     "E/ρ (specific modulus), because a lower density lets a lighter part give the same stiffness",
     "σ_fail × ρ, because heavy parts are safer",
     "E alone, because density never matters for stiffness",
     "ρ alone, because the lightest material is always the stiffest"
    ],
    "answer": 0,
    "explanation": "Lecture 1 shows that density is a selection property (a structure can fail just from being 'too dense') and that progress came from higher strength/density. For stiffness per weight you compare E/ρ; Chapter 6 shows alumina at E/ρ ≈ 100 vs steel 27.",
    "image": "pages/L1-10.jpg",
    "where": "Lecture 1 – Chapters 1-3 (Introduction), page 10",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "A polymer is made of chains with strong covalent backbones. Why can it still melt or soften at low temperature?",
    "choices": [
     "The chains are held to each other only by weak secondary bonds, which break easily",
     "Its covalent backbone breaks at low temperature",
     "Polymers have no bonds between chains, so they are gases",
     "Polymers have metallic bonds between chains"
    ],
    "answer": 0,
    "explanation": "Polymer slide: chains have strong covalent backbones but bond to each other only with weak hydrogen/van der Waals bonds unless cross-linked. Secondary bonds (0.1–0.5 eV) give way at low temperature.",
    "image": "pages/L23-31.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 31",
    "ext": null
   },
   {
    "chapter": "2. Atomic structure & bonding",
    "question": "Sulfur has 6 valence electrons. Using the 8 − N′ rule, how many covalent bonds can a sulfur atom form?",
    "choices": [
     "6",
     "2",
     "8",
     "14"
    ],
    "answer": 1,
    "explanation": "Covalent bonding slide: an atom can form at most 8 − N′ covalent bonds. For S, N′ = 6 → 8 − 6 = 2 (like O in H₂O). For Cl, 8 − 7 = 1; for C, 8 − 4 = 4.",
    "image": "pages/L23-11.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 11",
    "ext": null
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "The simple cubic structure is very rare in metals. Which fact from the APF slide explains it?",
    "choices": [
     "Its APF is only 0.52, so it wastes a lot of space and is energetically unfavourable",
     "Its APF is 1.00, too dense",
     "It cannot be drawn with spheres",
     "It has 12 neighbours"
    ],
    "answer": 0,
    "explanation": "APF slide: simple cubic 0.52, BCC 0.68, FCC 0.74. Metallic bonds are non-directional, so metals prefer dense packings with many neighbours.",
    "image": "pages/L23-25.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 25",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 3 (metallic crystal structures, density computations)"
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "Why does FCC austenite dissolve much more carbon (2.11 wt%) than BCC ferrite (0.022 wt%), even though FCC is denser?",
    "choices": [
     "FCC has fewer but larger interstitial holes (octahedral), big enough for carbon atoms",
     "FCC has more vacancies",
     "Carbon dissolves substitutionally in FCC",
     "BCC atoms are bigger"
    ],
    "answer": 0,
    "explanation": "Carbon sits interstitially (Ch. 4 slide 2). BCC has more empty space in total, but it is split into many small holes; FCC's octahedral holes are larger. Fe–C diagram: 2.11 wt% in γ vs 0.022 wt% in α.",
    "image": "pages/C4-24.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 24",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 3 (metallic crystal structures, density computations)"
   },
   {
    "chapter": "3. Packing of atoms & crystallography",
    "question": "In the tungsten carbide unit cell, carbon atoms sit between tungsten atoms. Why can carbon fit there?",
    "choices": [
     "Carbon and tungsten have the same size",
     "Carbon replaces tungsten atoms",
     "Tungsten is amorphous",
     "Carbon atoms are much smaller than tungsten atoms, so they fit into the holes of the W lattice"
    ],
    "answer": 3,
    "explanation": "'Atoms packing in ceramics' slide: unit cells of compounds (WC, SiC). The same idea as interstitial solid solutions in Ch. 4: small atoms (C, B, gases) fit between large metal atoms.",
    "image": "pages/L23-26.jpg",
    "where": "Lecture 2-3 (Atomic structure, bonding & packing), page 26",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "In a Cu–Ni alloy, the first solid that forms during cooling is richer in which element, and why?",
    "choices": [
     "Same composition as the liquid",
     "Pure copper",
     "Richer in Ni, the higher-melting element: the solidus lies on the Ni-rich side of the tie line",
     "Richer in Cu, because Cu melts first"
    ],
    "answer": 2,
    "explanation": "Isomorphous slides: on any tie line in α + L, C_α (solidus) > C₀ > C_L (liquidus) in % of the high-melting component. Ni melts at 1453 °C, Cu at 1085 °C.",
    "image": "pages/C4-10.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 10",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Adding Ni to steel lowers its eutectoid temperature (Fig 9.29). What practical consequence follows?",
    "choices": [
     "Austenite stays stable down to lower temperatures",
     "The steel becomes a cast iron",
     "Steel can no longer contain carbon",
     "Pearlite forms above 900 °C"
    ],
    "answer": 0,
    "explanation": "Fig 9.29: Ni and Mn lower the eutectoid temperature, so the γ field extends to lower T. Stainless steel (18 Cr 8 Ni, appendix) uses this: it is austenitic at room temperature.",
    "image": "pages/C4-29.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 29",
    "ext": "Callister & Rethwisch, Materials Science and Engineering: An Introduction, ch. 9 (phase diagrams)"
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A phase diagram predicts the microstructure only under which condition?",
    "choices": [
     "Only during plastic deformation",
     "Any cooling rate",
     "Slow cooling, close to equilibrium",
     "Very fast quenching"
    ],
    "answer": 2,
    "explanation": "Slide 6: equilibrium is reached given sufficient time; if kinetics are slow, a metastable state may persist. Phase diagrams show equilibrium phases (slide 8), so they apply to slow cooling.",
    "image": "pages/C4-6.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 6",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "Where on a binary phase diagram does a pure metal melt?",
    "choices": [
     "Over a range between liquidus and solidus",
     "At a single temperature, on the pure-metal axis where the liquidus and solidus meet",
     "It never appears on the diagram",
     "At the eutectic temperature"
    ],
    "answer": 1,
    "explanation": "Isomorphous slides: at each end (pure A or pure B) the liquidus and solidus meet at the melting point of the pure metal. Multi-component alloys melt over a range (slide 11).",
    "image": "pages/C4-11.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 11",
    "ext": null
   },
   {
    "chapter": "4. Metals, alloys & phase diagrams",
    "question": "A eutectoid steel (0.77 wt% C) is just below 727 °C. What is the fraction of ferrite in its pearlite? (α = 0.022, Fe₃C = 6.70 wt% C)",
    "choices": [
     "≈ 0.89",
     "≈ 0.50",
     "0.77",
     "≈ 0.11"
    ],
    "answer": 0,
    "explanation": "W_α = (6.70 − 0.77)/(6.70 − 0.022) = 5.93/6.68 ≈ 0.89; W_Fe₃C ≈ 0.11. Pearlite is mostly ferrite with thin cementite lamellae.",
    "image": "pages/C4-26.jpg",
    "where": "Chapter 4 – Metals and Alloys, page 26",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Why do pores weaken a ceramic less when they are well rounded?",
    "choices": [
     "Rounded pores increase the modulus",
     "Rounded pores close up when heated",
     "A rounded pore creates a small stress concentration, unlike a sharp crack",
     "Rounded pores are full of metal"
    ],
    "answer": 2,
    "explanation": "'Microstructure of ceramics' slide: the pores weaken the material, though if they are well rounded, the stress concentration they induce is small.",
    "image": "pages/C5-15.jpg",
    "where": "Chapter 5 – Ceramics, page 15",
    "ext": null
   },
   {
    "chapter": "5. Ceramics",
    "question": "Bone combines hydroxyapatite and collagen. What does this combination achieve?",
    "choices": [
     "A material that never cracks",
     "The lowest possible density",
     "Electrical conductivity",
     "The stiffness and hardness of a ceramic with the toughness of a polymer"
    ],
    "answer": 3,
    "explanation": "'Ceramic composites' slide: the stiffness and hardness of ceramics can be combined with the toughness of polymers or metals. Bone = hydroxyapatite (ceramic) particles bonded by collagen (polymer).",
    "image": "pages/C5-9.jpg",
    "where": "Chapter 5 – Ceramics, page 9",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "Refining the grain size of a steel makes it both stronger AND tougher. Why?",
    "choices": [
     "More grain boundaries block dislocations (stronger), and cracks must change direction at each grain (tougher)",
     "Smaller grains remove all dislocations",
     "Smaller grains make the bonds stiffer",
     "Smaller grains reduce the density"
    ],
    "answer": 0,
    "explanation": "Slide 10: a material with smaller grains is harder and stronger, and usually tougher, than one with larger grains, because there are more obstacles (grain boundaries with crystallographic mismatch) in the path of dislocations.",
    "image": "pages/C6-10.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 10",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "An edge dislocation crosses a whole crystal and leaves on the other side. What is the result?",
    "choices": [
     "The crystal returns to its original shape",
     "The upper half is shifted by one Burgers vector b, leaving a small step on the surface",
     "A vacancy is created at every atom",
     "The crystal breaks in two"
    ],
    "answer": 1,
    "explanation": "Slide 8: a dislocation enters from the left, sweeps through and exits on the right; at the end the upper part has slipped by b relative to the part below, producing a shear strain.",
    "image": "pages/C6-8.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 8",
    "ext": null
   },
   {
    "chapter": "6. Elasticity, strength & dislocations",
    "question": "A diamond anvil press can reach ultra-high pressures without the anvils deforming. Which property is being exploited?",
    "choices": [
     "Diamond's low modulus",
     "Diamond's extreme hardness (H/E ≈ 0.15): dislocations practically cannot move",
     "Diamond's ductility",
     "Diamond's high thermal expansion"
    ],
    "answer": 1,
    "explanation": "Ch. 5 covalent slide: diamond is used where very great strength is needed (diamond anvils of an ultra-high pressure press). Table 17.2: diamond H/E = 1.5×10⁻¹, the highest.",
    "image": "pages/C6-19.jpg",
    "where": "Chapter 6 – Mechanical properties part 1, page 19",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Using Hollomon's law with K = 570 MPa and n = 0.25, predict the true stress at εt = 0.10.",
    "choices": [
     "≈ 570 MPa",
     "≈ 143 MPa",
     "≈ 57 MPa",
     "≈ 320 MPa"
    ],
    "answer": 3,
    "explanation": "σ = Kεⁿ = 570 × 0.10^0.25 = 570 × 0.562 ≈ 320 MPa, between 265 MPa (ε = 0.05) and 374 MPa (ε = 0.20) read on the homework curve.",
    "image": "pages/HW-4.jpg",
    "where": "Homework – mild steel tensile test explained, page 4",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Why must Hollomon's law be fitted on TRUE stress and strain, not nominal?",
    "choices": [
     "Because nominal values do not exist in the plastic range",
     "Because true values are easier to measure",
     "Because nominal values are always negative",
     "The law describes the material's hardening, and only true values describe the material rather than the specimen shape"
    ],
    "answer": 3,
    "explanation": "Homework page 4, method step 1: use true values; the law describes the material, not the specimen. Nominal stress falls after Fmax because of geometry (necking), not material softening.",
    "image": "pages/HW-4.jpg",
    "where": "Homework – mild steel tensile test explained, page 4",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "A spring must store a lot of elastic energy without yielding. Using U_r = σ_y²/2E, what should you look for?",
    "choices": [
     "A high Young's modulus only",
     "A high yield strength (it counts squared), e.g. high-carbon spring steel",
     "A high ductility only",
     "A low yield strength"
    ],
    "answer": 1,
    "explanation": "Tutorial 2 Ex. 4: resilience U_r = σ_y²/2E (elastic energy). σ_y is squared, so raising it pays off. Ch. 4 appendix: high-carbon steel (0.7–1.7 C) for springs; yield up to 1600 MPa.",
    "image": "pages/T2-6.jpg",
    "where": "Tutorial 2 – handwritten notes & solutions, page 6",
    "ext": null
   },
   {
    "chapter": "7. Tensile test (Tutorial 2 & homework)",
    "question": "Stainless steel has n ≈ 0.45 and aluminium n ≈ 0.2. Which one can be stretched more uniformly before necking, and by how much (true strain)?",
    "choices": [
     "Stainless steel, up to εu ≈ 0.45 vs ≈ 0.2 for aluminium",
     "Aluminium, up to 0.45",
     "Neither: n has no link with necking",
     "Both neck at the same strain"
    ],
    "answer": 0,
    "explanation": "Considère + Hollomon: εu = n (homework page 5). Homework page 4 gives n ≈ 0.2 for aluminium and ≈ 0.45 for stainless. Higher n = later necking = better for deep stamping.",
    "image": "pages/HW-4.jpg",
    "where": "Homework – mild steel tensile test explained, page 4",
    "ext": null
   }
  ]
 }
];
