// Hand-written Sec 4 Science & Technology (ST / ATS) questions. First choice = correct.
const BOTH = ['ST', 'ATS'];
const B = [];
const q = (topic, difficulty, stem, choices, explanation, streams = BOTH) =>
  B.push({ subject: 'science', topic, streams, difficulty, type: 'mc', stem, choices, answer: 0, explanation });

// ---------------- Material World ----------------
const MW = 'Material World';
q(MW, 1, 'Which subatomic particle has no electric charge?',
  ['Neutron', 'Proton', 'Electron', 'Ion'],
  'Protons are positive, electrons are negative, and <b>neutrons</b> are neutral. Protons and neutrons are in the nucleus.');
q(MW, 2, 'What did Rutherford conclude from his gold foil experiment?',
  ['The atom is mostly empty space with a small, dense, positive nucleus', 'Electrons move on fixed energy levels (shells)', 'The atom is a solid, indivisible sphere', 'The atom is a positive sphere with electrons embedded in it'],
  'Most alpha particles passed straight through (mostly empty space) but a few bounced back (small, dense, positive nucleus). Fixed shells came later with Bohr; the "plum pudding" was Thomson.');
q(MW, 1, 'Which atomic model places electrons on specific shells (energy levels) around a nucleus?',
  ['The Rutherford-Bohr model', "Dalton's model", "Thomson's model", "Rutherford's model"],
  'Bohr added defined electron <b>shells</b> to Rutherford\'s nucleus model. This is the model used to draw atoms in Sec 4.');
q(MW, 1, 'What do elements in the same group (column) of the periodic table have in common?',
  ['The same number of valence electrons', 'The same number of electron shells', 'The same atomic mass', 'The same number of neutrons'],
  'Same group → same number of <b>valence electrons</b> → similar chemical properties. Same <i>period</i> (row) → same number of shells.');
q(MW, 1, 'Why are noble gases (group 18) very unreactive?',
  ['Their outer electron shell is full', 'They have no electrons', 'They are all liquids', 'Their nucleus has no protons'],
  'With a full valence shell, noble gases are stable and do not need to gain, lose or share electrons.');
q(MW, 1, 'How many dots are drawn around the symbol N in the Lewis notation of nitrogen?',
  ['5', '7', '3', '2'],
  'Nitrogen is in group 15, so it has 5 valence electrons. Lewis notation shows only valence electrons: <b>5 dots</b>.');
q(MW, 2, 'Which substance, once dissolved in water, forms a solution that conducts electricity?',
  ['Sodium chloride (NaCl)', 'Sugar (C₁₂H₂₂O₁₁)', 'Ethanol (C₂H₅OH)', 'Pure distilled water'],
  'NaCl is an ionic compound: it <b>dissociates</b> into Na⁺ and Cl⁻ ions that carry the current, so it is an electrolyte. Sugar and ethanol are molecular compounds that do not form ions.');
q(MW, 1, 'Which property is characteristic of an acid?',
  ['It turns blue litmus paper red', 'Its pH is greater than 7', 'It turns red litmus paper blue', 'It releases OH⁻ ions in water'],
  'Acids have pH < 7, release H⁺ ions in water and turn <b>blue litmus red</b>. Bases turn red litmus blue and release OH⁻.');
q(MW, 1, 'What are the products of the neutralization HCl + NaOH → ?',
  ['NaCl + H₂O', 'NaH + HClO', 'Cl₂ + NaOH₂', 'H₂ + NaClO'],
  'Acid + base → <b>salt + water</b>. The H⁺ of the acid and OH⁻ of the base form H₂O; Na⁺ and Cl⁻ form the salt NaCl.');
q(MW, 2, 'Which compound is held together by ionic bonds?',
  ['Magnesium oxide (MgO)', 'Carbon dioxide (CO₂)', 'Water (H₂O)', 'Methane (CH₄)'],
  'An ionic bond forms between a <b>metal</b> (Mg, gives electrons) and a <b>non-metal</b> (O, takes electrons). The others are between non-metals: covalent bonds (shared electrons).');
q(MW, 2, 'Which coefficients balance this equation? __CH₄ + __O₂ → __CO₂ + __H₂O',
  ['1, 2, 1, 2', '1, 1, 1, 2', '2, 3, 2, 4', '1, 3, 1, 2'],
  'C: 1 = 1. H: 4 = 2 × 2. O: 2 × 2 = 4 on the left; 2 + 2 = 4 on the right ✓ → CH₄ + 2O₂ → CO₂ + 2H₂O.');
q(MW, 2, 'Which coefficients balance this equation? __N₂ + __H₂ → __NH₃',
  ['1, 3, 2', '1, 1, 2', '2, 3, 2', '1, 3, 1'],
  'N: 2 = 2 × 1. H: 3 × 2 = 6 = 2 × 3 ✓ → N₂ + 3H₂ → 2NH₃.');
q(MW, 1, 'Which equation represents photosynthesis?',
  ['6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy', 'CH₄ + 2O₂ → CO₂ + 2H₂O', 'HCl + NaOH → NaCl + H₂O'],
  'Photosynthesis uses CO₂, water and light to make glucose and release O₂. The second equation is the reverse: cellular respiration.');
q(MW, 1, 'What three elements are needed for combustion (the fire triangle)?',
  ['Fuel, oxidizer and ignition temperature', 'Fuel, water and carbon dioxide', 'Oxygen, nitrogen and heat', 'Fuel, light and pressure'],
  'Remove any one of the three (e.g. smother the oxygen, cool below the ignition temperature) and the combustion stops.');
q(MW, 1, 'Which of these is a chemical change?',
  ['A log burning in a fireplace', 'Sugar dissolving in water', 'Ice melting', 'A glass breaking'],
  'Combustion forms new substances (CO₂, H₂O, ash). Dissolving, melting and breaking are physical changes: the substance stays the same.');
q(MW, 2, 'Which statement describes an endothermic reaction?',
  ['It absorbs energy from its surroundings', 'It releases energy to its surroundings', 'It never needs energy to start', 'It always produces a flame'],
  'Endothermic = absorbs energy (e.g. photosynthesis absorbs light). Exothermic = releases energy (e.g. combustion, cellular respiration).');
q(MW, 1, 'In a closed system, what happens to the total mass during a chemical reaction?',
  ['It stays the same', 'It increases', 'It decreases', 'It depends on the colour of the products'],
  'Law of conservation of mass (Lavoisier): atoms are rearranged, not created or destroyed, so mass of reactants = mass of products.');
q(MW, 2, 'Iron rusting slowly when exposed to air and humidity is an example of…',
  ['Oxidation', 'Neutralization', 'Photosynthesis', 'Dissolution'],
  'Oxidation is a reaction with oxygen (or a similar substance). Rust is iron oxide; it is a slow oxidation, while combustion is a fast one.');

// ---------------- Electricity & Magnetism ----------------
const EM = 'Electricity & Magnetism';
q(EM, 1, 'In a series circuit, what is the same at every point?',
  ['The current intensity', 'The potential difference across each component', 'The resistance of each component', 'The power of each component'],
  'In series there is only one path, so the <b>current</b> is the same everywhere. The voltages of the components add up to the source voltage.');
q(EM, 1, 'In a parallel circuit, what is the same for every branch?',
  ['The potential difference (voltage)', 'The current intensity', 'The resistance', 'The number of electrons in each wire'],
  'Each branch is connected directly across the source, so each has the <b>same voltage</b>. The branch currents add up to the total current.');
q(EM, 1, 'How must an ammeter and a voltmeter be connected to measure a light bulb?',
  ['Ammeter in series, voltmeter in parallel', 'Ammeter in parallel, voltmeter in series', 'Both in series', 'Both in parallel'],
  'The ammeter measures the current going <b>through</b> the bulb (series). The voltmeter compares two points <b>across</b> the bulb (parallel).');
q(EM, 1, 'A balloon rubbed on hair becomes negatively charged. Why?',
  ['It gained electrons from the hair', 'It gained protons from the hair', 'It lost electrons to the hair', 'It lost protons to the hair'],
  'Only <b>electrons</b> move during electrification by friction. Gaining electrons makes an object negative; the hair, having lost electrons, becomes positive.');
q(EM, 1, 'Two objects are both positively charged. What happens when they are brought close together?',
  ['They repel each other', 'They attract each other', 'Nothing happens', 'They exchange protons'],
  'Like charges repel; opposite charges attract.');
q(EM, 2, 'Which change would NOT increase the strength of the magnetic field of a solenoid?',
  ['Reversing the direction of the current', 'Increasing the current', 'Adding more turns of wire', 'Putting an iron core inside the coil'],
  'Reversing the current only <b>reverses the poles</b> (north ↔ south); the strength stays the same.');
q(EM, 2, 'Moving a magnet in and out of a coil of wire produces a current in the coil. What is this phenomenon called?',
  ['Electromagnetic induction', 'Static electricity', 'Electrolysis', 'Conduction by contact'],
  'A changing magnetic field through a coil induces a current: <b>electromagnetic induction</b>. It is how generators (e.g. in hydroelectric dams) produce electricity.');
q(EM, 1, 'Which material is the best electrical conductor?',
  ['Copper', 'Rubber', 'Glass', 'Dry wood'],
  'Metals like copper have electrons that move freely. Rubber, glass and dry wood are insulators.');

// ---------------- Living World ----------------
const LW = 'Living World';
q(LW, 1, 'What is a population?',
  ['All individuals of the same species living in the same area at the same time', 'All the species living in the same area', 'All living and non-living things in an area', 'All the animals in a food chain'],
  'Population = one species. Community = all the populations of different species in an area. Ecosystem = community + its physical environment.');
q(LW, 1, 'Which of these is a biotic factor in a lake ecosystem?',
  ['The algae', 'The water temperature', 'The amount of sunlight', 'The pH of the water'],
  'Biotic = living (or once-living). Temperature, light and pH are abiotic factors.');
q(LW, 1, 'In the food chain grass → hare → fox, what is the fox?',
  ['A secondary consumer', 'A primary consumer', 'A producer', 'A decomposer'],
  'Grass = producer, hare (herbivore) = primary consumer, fox (eats the hare) = <b>secondary consumer</b>.');
q(LW, 1, 'What is the role of decomposers in an ecosystem?',
  ['They break down dead matter and return minerals to the soil', 'They produce oxygen through photosynthesis', 'They are the top predators of the food chain', 'They capture solar energy'],
  'Decomposers (bacteria, fungi) recycle matter: they transform dead organisms and waste into mineral elements that producers reuse.');
q(LW, 2, 'What is primary productivity?',
  ['The amount of organic matter (biomass) produced by producers in an area over a given time', 'The number of predators in an ecosystem', 'The energy lost at each level of a food chain', 'The total mass of decomposers'],
  'Primary productivity measures how much new biomass the producers make (e.g. in g/m²/year). It depends on light, water, temperature and nutrients.');
q(LW, 2, 'A mercury contaminant is found in much higher concentration in loons than in the small fish they eat. What is this phenomenon?',
  ['Bioaccumulation along the food chain', 'Primary productivity', 'Ecological succession', 'Photosynthesis'],
  'Some contaminants are not eliminated by organisms, so they build up and become more concentrated at each higher trophic level. Top predators are the most affected.');
q(LW, 1, 'After a forest fire, plants gradually recolonize the area over many years. What is this process called?',
  ['Ecological succession', 'Bioaccumulation', 'Eutrophication', 'Natural selection'],
  'Ecological succession is the gradual change of the community after a disturbance: herbs, then shrubs, then trees.');
q(LW, 2, 'Which is an example of a disturbance caused by humans?',
  ['Clear-cutting a forest', 'A forest fire caused by lightning', 'An insect epidemic (e.g. spruce budworm)', 'A flood after heavy rain'],
  'Disturbances can be natural (fire, epidemic, flood) or human (clear-cutting, urbanization, pollution).');
q(LW, 1, 'What does the ecological footprint measure?',
  ['The area of land and water needed to supply a population\'s resources and absorb its waste', 'The number of species in an ecosystem', 'The amount of CO₂ absorbed by forests', 'The size of a species\' territory'],
  'It estimates the productive area required to sustain a way of life. Comparing it to the available area shows whether consumption is sustainable.');

// ---------------- Earth & Space ----------------
const ES = 'Earth & Space';
q(ES, 1, 'What causes the natural greenhouse effect?',
  ['Gases in the atmosphere absorb part of the infrared radiation emitted by Earth', 'The ozone layer reflects sunlight back to space', 'The Sun becomes hotter each year', 'Clouds block all of the Sun\'s rays'],
  'Earth\'s surface emits infrared (heat); greenhouse gases absorb and re-emit part of it, warming the atmosphere. Without it, Earth would average about −18 °C.');
q(ES, 1, 'Which gas is NOT a greenhouse gas?',
  ['Nitrogen (N₂)', 'Carbon dioxide (CO₂)', 'Methane (CH₄)', 'Water vapour (H₂O)'],
  'N₂ makes up about 78% of air but does not absorb infrared radiation. CO₂, CH₄, H₂O and N₂O are greenhouse gases.');
q(ES, 1, 'What is a watershed (drainage basin)?',
  ['The territory drained by a river and all its tributaries', 'A dam that stores water', 'The bottom of an ocean', 'A layer of underground water only'],
  'All the water falling on a watershed flows to the same outlet. Its boundaries follow the high points (ridges) of the land.');
q(ES, 2, 'What drives the thermohaline circulation of the oceans?',
  ['Differences in water temperature and salinity (density)', 'The rotation of the Moon only', 'Underwater volcanoes', 'Wind on lakes and rivers'],
  'Cold, salty water is denser and sinks (e.g. in the North Atlantic), starting a global "conveyor belt" of ocean currents. Thermo = temperature, haline = salt.');
q(ES, 2, 'Why is thawing permafrost a concern for climate change?',
  ['It releases greenhouse gases (CO₂, CH₄) trapped in the frozen soil', 'It makes the oceans saltier', 'It increases the thickness of the ozone layer', 'It reduces the amount of sunlight reaching Earth'],
  'Permafrost is ground frozen for at least two consecutive years. Thawing lets microorganisms decompose stored organic matter, releasing greenhouse gases: a feedback loop.');
q(ES, 2, 'In a soil profile, which horizon is made mostly of fragmented parent rock?',
  ['Horizon C', 'Horizon O', 'Horizon A', 'Horizon B'],
  'O = organic litter, A = topsoil rich in humus, B = accumulation (subsoil), C = weathered fragments of the parent rock (bedrock is below).');
q(ES, 1, 'Which process REMOVES carbon dioxide from the atmosphere?',
  ['Photosynthesis', 'Cellular respiration', 'Burning fossil fuels', 'Volcanic eruptions'],
  'Plants and algae capture CO₂ to make glucose. Respiration, combustion and volcanoes release CO₂.');
q(ES, 2, 'In the nitrogen cycle, what is nitrogen fixation?',
  ['Bacteria transform atmospheric nitrogen (N₂) into compounds plants can use', 'Plants release nitrogen during photosynthesis', 'Nitrogen is stored in rocks for millions of years', 'Animals breathe in nitrogen to make proteins'],
  'Plants cannot use N₂ directly. Nitrogen-fixing bacteria (e.g. in legume roots) convert it into ammonium/nitrates.');
q(ES, 1, 'Which energy resource supplies most of Québec\'s electricity?',
  ['Hydroelectricity', 'Coal', 'Nuclear energy', 'Natural gas'],
  'Québec produces the vast majority of its electricity from hydroelectric dams, a renewable resource.');
q(ES, 2, 'A low-pressure system (cyclone) is usually associated with…',
  ['Clouds and precipitation', 'Clear skies and dry weather', 'No wind at all', 'Very cold, sunny days only'],
  'In a cyclone, air rises, cools and condenses, forming clouds and precipitation. An anticyclone (high pressure) has sinking air and clear skies.');

// ---------------- Technological World ----------------
const TW = 'Technological World';
q(TW, 1, 'A rope holding a heavy load is mainly subjected to which constraint?',
  ['Tension', 'Compression', 'Torsion', 'Shearing'],
  'Tension: forces pull the material apart (stretching). Compression: crushed. Torsion: twisted. Shearing: cut by opposite forces.');
q(TW, 1, 'A shelf bending under the weight of books is subjected to which constraint?',
  ['Deflection', 'Torsion', 'Tension only', 'Shearing'],
  'Deflection (flexion) is bending caused by a force perpendicular to the length of the material.');
q(TW, 1, 'Turning a screwdriver subjects its shaft to which constraint?',
  ['Torsion', 'Compression', 'Deflection', 'Tension'],
  'Torsion is a twisting constraint.');
q(TW, 2, 'Which mechanical property describes a material\'s ability to be drawn into a wire without breaking?',
  ['Ductility', 'Malleability', 'Hardness', 'Elasticity'],
  'Ductility = stretched into wire. Malleability = flattened into sheets. Hardness = resists scratching/penetration. Elasticity = returns to its shape.');
q(TW, 2, 'What distinguishes a thermoplastic from a thermosetting plastic?',
  ['A thermoplastic softens when heated and can be reshaped', 'A thermoplastic stays rigid when heated', 'A thermosetting plastic can be melted and recycled many times', 'Thermoplastics are always made from metal'],
  'Thermoplastics (e.g. PET, polyethylene) soften with heat and can be remoulded. Thermosetting plastics harden permanently.');
q(TW, 1, 'Steel is an alloy mainly made of…',
  ['Iron and carbon', 'Copper and zinc', 'Aluminum and tin', 'Iron and plastic'],
  'Steel = iron + a small amount of carbon. (Copper + zinc = brass.)');
q(TW, 2, 'Which of these is a composite material?',
  ['Fibreglass (glass fibres in a plastic resin)', 'Pure copper', 'Polyethylene', 'Porcelain'],
  'A composite combines materials of different types (here glass fibres + plastic matrix) to get better properties.');
q(TW, 2, 'Which mechanism transforms a rotational motion into a translational motion?',
  ['Rack and pinion', 'Gear train', 'Belt and pulleys', 'Chain and sprockets'],
  'The others <b>transmit</b> rotation (rotation → rotation). The rack and pinion <b>transforms</b> rotation into straight-line translation.');
q(TW, 2, 'Two plates are held together by a bolt and nut so they cannot move. What are the characteristics of this link?',
  ['Indirect, rigid, removable, complete', 'Direct, flexible, non-removable, partial', 'Direct, rigid, non-removable, complete', 'Indirect, flexible, removable, partial'],
  'Indirect: a linking component (bolt) is needed. Rigid: the bolt does not deform. Removable: can be unscrewed without damage. Complete: no movement allowed.');
q(TW, 1, 'What is the function of a fuse or circuit breaker in an electrical circuit?',
  ['Protection', 'Control', 'Power supply', 'Insulation'],
  'It opens the circuit when the current is too high, <b>protecting</b> the circuit. A switch performs control; a battery is the power supply.');
q(TW, 2, 'Which electronic component allows current to flow in only one direction?',
  ['Diode', 'Capacitor', 'Resistor', 'Relay'],
  'A diode conducts in one direction only. A capacitor stores electric charge; a resistor limits current; a relay is a switch controlled by an electromagnet.');
q(TW, 1, 'Which type of view on a technical drawing shows the inside of an object as if it were cut?',
  ['Section view', 'Isometric projection', 'Oblique projection', 'Exploded view'],
  'A section view shows the internal features along a cutting plane, with hatching where material is cut.');
q(TW, 2, 'Which method protects a steel part from corrosion?',
  ['Galvanizing (coating it with zinc)', 'Soaking it in salt water', 'Leaving it in a humid place', 'Heating it in open air'],
  'A protective coating (zinc, paint, varnish) prevents oxygen and water from reaching the metal.');
q(TW, 1, 'A drawer that slides in and out is guided by which type of guiding control?',
  ['Translational guiding', 'Rotational guiding', 'Helical guiding', 'No guiding'],
  'Slides guide a straight-line (translational) motion. Hinges and axles provide rotational guiding.');

// ---------------- Energy & Forces ----------------
const EF = 'Energy & Forces';
q(EF, 1, 'What does the law of conservation of energy state?',
  ['Energy cannot be created or destroyed, only transformed or transferred', 'Energy is always lost when it is transformed', 'Energy is created by machines', 'Energy can only exist as heat'],
  'Total energy stays constant. "Lost" energy is usually transformed into heat that isn\'t useful, which is why efficiency is under 100%.');
q(EF, 2, 'In which situation is no work done on the object (W = 0)?',
  ['Holding a heavy box still at shoulder height', 'Lifting a box from the floor to a table', 'Pushing a cart across a room', 'Pulling a sled up a hill'],
  'Work requires a displacement in the direction of the force. Holding a box still: no displacement → W = 0 J, even if you get tired.',
  ['ATS']);
q(EF, 2, 'A ball is dropped from a height. Ignoring friction, what happens as it falls?',
  ['Its potential energy is transformed into kinetic energy', 'Its kinetic energy is transformed into potential energy', 'Its total mechanical energy increases', 'Its mass decreases'],
  'Height decreases (E<sub>p</sub> ↓) and speed increases (E<sub>k</sub> ↑). Without friction, E<sub>p</sub> + E<sub>k</sub> stays constant.',
  ['ATS']);
q(EF, 1, 'What is the difference between mass and weight?',
  ['Mass is the amount of matter (kg); weight is the gravitational force on it (N)', 'They are the same thing', 'Weight is measured in kg and mass in newtons', 'Mass changes on the Moon but weight does not'],
  'Mass stays the same everywhere. Weight (F<sub>g</sub> = mg) depends on gravity: you weigh less on the Moon.',
  ['ATS']);

export default B;
