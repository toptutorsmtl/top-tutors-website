// Subjects, programs (streams) and topics for Secondary 4 ministry exams in Québec.

export const SUBJECTS = {
  math: {
    name: 'Mathematics',
    fr: 'Mathématique',
    icon: '∑',
    blurb: 'CST, TS and SN. Analytic geometry, trigonometry, systems, functions and statistics.',
    streams: {
      CST: 'CST · Cultural, Social & Technical',
      TS: 'TS · Technical & Scientific',
      SN: 'SN · Science (Sciences naturelles)',
    },
    topics: [
      { id: 'Algebra', fr: 'Algèbre' },
      { id: 'Systems of equations', fr: "Systèmes d'équations" },
      { id: 'Functions', fr: 'Fonctions' },
      { id: 'Analytic geometry', fr: 'Géométrie analytique' },
      { id: 'Trigonometry', fr: 'Trigonométrie' },
      { id: 'Geometry', fr: 'Géométrie' },
      { id: 'Statistics', fr: 'Statistique' },
    ],
    secondsPerQuestion: 150,
  },
  science: {
    name: 'Science & Technology',
    fr: 'Science et technologie',
    icon: '⚛',
    blurb: 'ST and ATS. Material, Living, Earth & Space and Technological worlds.',
    streams: {
      ST: 'ST · Science and Technology',
      ATS: 'ATS · Applied Science and Technology',
    },
    topics: [
      { id: 'Material World', fr: 'Univers matériel' },
      { id: 'Electricity & Magnetism', fr: 'Électricité et magnétisme' },
      { id: 'Energy & Forces', fr: 'Énergie et forces' },
      { id: 'Living World', fr: 'Univers vivant' },
      { id: 'Earth & Space', fr: 'Terre et espace' },
      { id: 'Technological World', fr: 'Univers technologique' },
    ],
    secondsPerQuestion: 90,
  },
  history: {
    name: 'History of Québec & Canada',
    fr: 'Histoire du Québec et du Canada',
    icon: '⚜',
    blurb: 'All nine periods, chronology, causes & consequences, continuity & change.',
    streams: { HQC: 'History of Québec and Canada' },
    topics: [
      { id: 'Chronology', fr: 'Ordre chronologique' },
      { id: 'Origins to 1608', fr: 'Des origines à 1608', sec3: true },
      { id: '1608–1760', fr: 'Régime français', sec3: true },
      { id: '1760–1791', fr: 'La Conquête', sec3: true },
      { id: '1791–1840', fr: 'Luttes nationales', sec3: true },
      { id: '1840–1896', fr: 'Le fédéralisme canadien' },
      { id: '1896–1945', fr: 'Nationalismes et autonomie' },
      { id: '1945–1960', fr: "L'ère Duplessis" },
      { id: '1960–1980', fr: 'La Révolution tranquille' },
      { id: '1980–today', fr: 'Choix de société contemporains' },
    ],
    secondsPerQuestion: 90,
  },
};

// Program periods for History of Québec and Canada (used by the timeline generator).
export const HISTORY_PERIODS = [
  { topic: 'Origins to 1608', name: 'The experience of Indigenous peoples and the French colonial project (origins to 1608)', from: -Infinity, to: 1608 },
  { topic: '1608–1760', name: 'The evolution of colonial society under French rule (1608–1760)', from: 1608, to: 1760 },
  { topic: '1760–1791', name: 'The Conquest and the change of empire (1760–1791)', from: 1760, to: 1791 },
  { topic: '1791–1840', name: 'The demands and struggles of nationhood (1791–1840)', from: 1791, to: 1840 },
  { topic: '1840–1896', name: 'The formation of the Canadian federal system (1840–1896)', from: 1840, to: 1896 },
  { topic: '1896–1945', name: 'Nationalisms and the autonomy of Canada (1896–1945)', from: 1896, to: 1945 },
  { topic: '1945–1960', name: 'The Duplessis era (1945–1960)', from: 1945, to: 1960 },
  { topic: '1960–1980', name: 'The modernization of Québec and the Quiet Revolution (1960–1980)', from: 1960, to: 1980 },
  { topic: '1980–today', name: 'Contemporary choices and issues (1980 to our times)', from: 1980, to: Infinity },
];

export const PASS_MARK = 60; // Québec pass mark, in percent.
