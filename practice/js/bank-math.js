// Hand-written Sec 4 math concept questions. The first choice is the correct one;
// the app shuffles choices when it shows them.
const ALL = ['CST', 'TS', 'SN'];
const B = [];
const q = (topic, streams, difficulty, stem, choices, explanation) =>
  B.push({ subject: 'math', topic, streams, difficulty, type: 'mc', stem, choices, answer: 0, explanation });

// Statistics
q('Statistics', ALL, 1,
  'A correlation coefficient of r = −0.92 describes which kind of linear correlation?',
  ['Strong and negative', 'Weak and negative', 'Strong and positive', 'Zero (no correlation)'],
  'The sign gives the direction (negative: y decreases as x increases). |r| close to 1 means the points are close to a line, so the correlation is <b>strong and negative</b>.');
q('Statistics', ALL, 1,
  'Which correlation coefficient indicates the strongest linear relationship?',
  ['−0.89', '0.75', '0.12', '−0.45'],
  'Strength depends on |r|, not on the sign. |−0.89| = 0.89 is the closest to 1.');
q('Statistics', ALL, 2,
  'A regression line was built from data on students who studied between 1 and 6 hours. Why is it risky to use this line to predict the mark of a student who studied 20 hours?',
  ['20 hours is far outside the range of the data (extrapolation)', 'The correlation coefficient would become negative', 'A regression line can only be used for whole numbers', 'The slope of the line would change'],
  'Predictions are only reliable <b>inside</b> the range of the observed data. Predicting far outside it (extrapolation) assumes the trend continues, which often isn\'t true (marks can\'t exceed 100%).');
q('Statistics', ALL, 2,
  'A study finds a strong positive correlation between ice cream sales and the number of sunburns. Which conclusion is most appropriate?',
  ['A third factor (hot, sunny weather) probably influences both', 'Eating ice cream causes sunburns', 'Sunburns cause people to buy ice cream', 'The correlation must be a calculation error'],
  'Correlation does not prove causation. A <b>third variable</b> (sunny weather) explains both increases.');

// Functions
q('Functions', ALL, 1,
  'The cost C (in $) of renting a car for one day is C = 0.15d + 40, where d is the distance driven in km. What does 40 represent?',
  ['The fixed daily fee, in $', 'The cost per kilometre, in $', 'The maximum distance that can be driven', 'The total cost for 40 km'],
  'In y = ax + b, b is the <b>initial value</b> (value when d = 0): the $40 fixed fee. The rate of change 0.15 is the cost per km.');
q('Functions', ALL, 1,
  'In the rule C = 0.15d + 40 (cost in $, distance in km), what does 0.15 represent?',
  ['The cost per kilometre driven ($/km)', 'The fixed fee', 'The total cost', 'The number of kilometres per dollar'],
  'The parameter a is the <b>rate of change</b>: each extra kilometre adds $0.15.');
q('Functions', ['TS', 'SN'], 2,
  'What is the range of f(x) = −2(x − 3)² + 5?',
  [']−∞, 5]', '[5, +∞[', ']−∞, 3]', '[3, +∞['],
  'Vertex (h, k) = (3, 5). Since a = −2 < 0, the parabola opens downward, so 5 is the <b>maximum</b>. Range: <b>]−∞, 5]</b>.');
q('Functions', ['TS', 'SN'], 2,
  'How many zeros does f(x) = 2x² + 3x + 5 have?',
  ['None', 'One', 'Two', 'Three'],
  'Discriminant: b² − 4ac = 9 − 4(2)(5) = 9 − 40 = −31 < 0, so the parabola never crosses the x-axis: <b>no zeros</b>.');
q('Functions', ['SN'], 2,
  'The parabola of f(x) = a(x − h)² + k opens downward and has no zeros. Which statement must be true?',
  ['a < 0 and k < 0', 'a < 0 and k > 0', 'a > 0 and k < 0', 'a > 0 and k > 0'],
  'Opening downward means a < 0, so the vertex is the highest point. With no zeros, that highest point must be below the x-axis: k < 0.');
q('Functions', ['SN'], 2,
  'Which is the vertex (canonical) form of f(x) = x² + 6x + 2?',
  ['f(x) = (x + 3)² − 7', 'f(x) = (x + 3)² + 2', 'f(x) = (x − 3)² − 7', 'f(x) = (x + 6)² − 34'],
  'Complete the square: x² + 6x + 9 − 9 + 2 = (x + 3)² − 7. Vertex: (−3, −7).');
q('Functions', ['CST'], 1,
  'Which situation is modelled by the function f(x) = 500(0.8)ˣ?',
  ['A quantity that loses 20% of its value each period', 'A quantity that grows by 80% each period', 'A quantity that loses $80 each period', 'A quantity that grows by 20% each period'],
  'The base 0.8 = 1 − 0.20: each period the value is multiplied by 0.8, i.e. it <b>decreases by 20%</b>.');
q('Functions', ['CST'], 2,
  'A bacterial population of 1200 doubles every 5 hours. Which rule gives the population P after t hours?',
  ['P = 1200(2)^(t/5)', 'P = 1200(5)^(t/2)', 'P = 1200 + 2(5t)', 'P = 2(1200)^(t/5)'],
  'Doubling → base 2. The number of doublings after t hours is t/5. So P = 1200(2)^(t/5). Check: t = 5 gives 2400 ✓.');
q('Functions', ALL, 1,
  'What is the slope of a horizontal line?',
  ['0', 'Undefined', '1', 'It depends on the line'],
  'A horizontal line has Δy = 0 between any two points, so slope = 0/Δx = <b>0</b>. (A vertical line has an undefined slope.)');

// Systems
q('Systems of equations', ALL, 1,
  'Which system of equations has no solution?',
  ['y = 2x + 3 and y = 2x − 1', 'y = 2x + 3 and y = −2x + 3', 'y = 2x + 3 and 2y = 4x + 6', 'y = x and y = −x'],
  'Same slope (2) and different initial values (3 and −1): the lines are <b>parallel and distinct</b>, so they never intersect. (2y = 4x + 6 is the same line as y = 2x + 3: infinitely many solutions.)');
q('Systems of equations', ALL, 1,
  'A system of two linear equations has infinitely many solutions when the two lines are…',
  ['coincident (the same line)', 'parallel and distinct', 'perpendicular', 'intersecting at one point'],
  'Every point of one line is also on the other, so every point is a solution.');
q('Systems of equations', ALL, 2,
  'Tickets for a show cost $12 for students and $18 for adults. 250 tickets were sold for a total of $3660. Which system models the situation (s = students, a = adults)?',
  ['s + a = 250 and 12s + 18a = 3660', 's + a = 3660 and 12s + 18a = 250', '12s = 18a and s + a = 250', 's + a = 250 and 18s + 12a = 3660'],
  'One equation counts tickets, the other counts money. (Solution: a = 110 adults, s = 140 students.)');

// Algebra
q('Algebra', ALL, 1,
  'A club needs <b>at least</b> 15 members to receive funding. Which inequality represents the number of members x?',
  ['x ≥ 15', 'x > 15', 'x ≤ 15', 'x < 15'],
  '"At least 15" includes 15: <b>x ≥ 15</b>.');
q('Algebra', ALL, 1,
  'Is the point (2, 5) a solution of the inequality y > 2x + 1?',
  ['No, because 5 > 5 is false', 'Yes, because 5 > 5 is true', 'Yes, because 5 > 2', 'No, because 2 > 5 is false'],
  'Substitute: 2(2) + 1 = 5. Is 5 > 5? No (it is equal). The point is on the dashed boundary line, not in the solution region.');
q('Algebra', ['SN', 'TS'], 2,
  'Factor completely: 3x² − 12',
  ['3(x − 2)(x + 2)', '3(x − 2)²', '(3x − 4)(x + 3)', '3(x² − 4)'],
  'Common factor: 3(x² − 4). Then the difference of squares: 3(x − 2)(x + 2). "3(x² − 4)" is not <i>completely</i> factored.');
q('Algebra', ['SN'], 2,
  'Simplify: (x² − 9) / (x² + 5x + 6), for x ≠ −2 and x ≠ −3',
  ['(x − 3) / (x + 2)', '(x + 3) / (x + 2)', '(x − 3) / (x − 2)', '−9 / (5x + 6)'],
  'x² − 9 = (x − 3)(x + 3) and x² + 5x + 6 = (x + 2)(x + 3). Cancel (x + 3): (x − 3)/(x + 2).');

// Trigonometry & geometry
q('Trigonometry', ALL, 1,
  'In right triangle ABC (right angle at C), sin A = 3/5. What is cos A?',
  ['4/5', '3/4', '5/3', '5/4'],
  'Opposite = 3, hypotenuse = 5, so by Pythagoras the adjacent side = √(25 − 9) = 4. cos A = adjacent/hypotenuse = 4/5.');
q('Trigonometry', ALL, 2,
  'You know two angles of a triangle and one side. Which tool lets you find another side?',
  ['The sine law', 'The cosine law', 'Hero\'s formula', 'The Pythagorean theorem'],
  'Two angles + a side (ASA or AAS): find the third angle (sum = 180°), then use the <b>sine law</b> a/sin A = b/sin B.');
q('Trigonometry', ['TS', 'SN'], 2,
  'You know the three side lengths of a triangle and want to find an angle. Which tool should you use?',
  ['The cosine law', 'The sine law', 'Hero\'s formula', 'tan⁻¹ of two sides'],
  'With three sides (SSS), no angle is known yet, so the sine law can\'t start. Use the <b>cosine law</b>: cos A = (b² + c² − a²)/(2bc).');
q('Geometry', ALL, 2,
  'Which condition is NOT sufficient to prove that two triangles are similar?',
  ['Two pairs of proportional sides and a congruent angle that is not between them', 'Two pairs of congruent corresponding angles (AA)', 'Three pairs of proportional corresponding sides (SSS)', 'Two pairs of proportional sides with the contained angles congruent (SAS)'],
  'The minimum conditions for similarity are AA, SAS and SSS. The angle in SAS must be <b>between</b> the two sides; "SSA" does not guarantee similarity.');
q('Geometry', ALL, 1,
  'Which condition does NOT guarantee that two triangles are congruent?',
  ['Three pairs of congruent corresponding angles (AAA)', 'Three pairs of congruent sides (SSS)', 'Two sides and the contained angle congruent (SAS)', 'Two angles and the contained side congruent (ASA)'],
  'AAA only guarantees <b>similar</b> triangles: they have the same shape but can be different sizes.');
q('Geometry', ALL, 2,
  'Two similar triangles have a ratio of similarity of 3. The area of the smaller triangle is 12 cm². What is the area of the larger one?',
  ['108 cm²', '36 cm²', '48 cm²', '324 cm²'],
  'Areas scale by k² = 3² = 9. 12 × 9 = <b>108 cm²</b>. (Lengths scale by k, volumes by k³.)');

export default B;
