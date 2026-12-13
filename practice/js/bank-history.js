// Hand-written History of Québec and Canada questions. First choice = correct.
const B = [];
const q = (topic, difficulty, stem, choices, explanation) =>
  B.push({ subject: 'history', topic, streams: ['HQC'], difficulty, type: 'mc', stem, choices, answer: 0, explanation });

// ---------------- Origins to 1608 ----------------
const P1 = 'Origins to 1608';
q(P1, 1, 'Around 1500, which way of life best describes the Iroquoian peoples of the St. Lawrence valley?',
  ['Semi-sedentary farmers who grew corn, beans and squash and lived in longhouse villages', 'Nomadic hunters who moved with the seasons and lived in tents', 'Fishermen who lived only on the Atlantic coast', 'Traders who lived in permanent stone cities'],
  'Iroquoians practised agriculture (the "three sisters") and lived in palisaded villages of longhouses, moving every 10-15 years when the soil was exhausted. Algonquians were mostly nomadic hunter-gatherers.');
q(P1, 1, 'Which description best fits the way of life of most Algonquian peoples around 1500?',
  ['Nomadic hunting, fishing and gathering, travelling by birchbark canoe', 'Intensive agriculture in large permanent villages', 'Raising cattle and sheep', 'Living in fortified cities along the Great Lakes'],
  'The Algonquian peoples followed the seasons and the movement of game, using light birchbark canoes and portable shelters.');
q(P1, 1, 'What was one of the main goals of Jacques Cartier\'s voyages for the King of France (1534-1542)?',
  ['Find a passage to Asia and precious metals', 'Establish a large permanent farming colony', 'Convert the British colonies to Catholicism', 'Build a trading post at Montréal for furs'],
  'François I wanted a route to the riches of Asia and gold. Cartier\'s voyages did not lead to a lasting settlement.');
q(P1, 1, 'In the early fur trade, what did Indigenous peoples receive in exchange for furs?',
  ['European goods such as metal tools, kettles and cloth', 'Land in France', 'Seigneuries in New France', 'Shares in trading companies'],
  'Europeans wanted furs (especially beaver for hats). Indigenous peoples valued manufactured goods like iron axes, knives, copper kettles and fabric.');

// ---------------- 1608–1760 ----------------
const P2 = '1608–1760';
q(P2, 1, 'Under mercantilism, what was the role of a colony like New France?',
  ['Supply raw materials to the mother country and buy its manufactured goods', 'Produce manufactured goods to sell to France', 'Remain economically independent from France', 'Trade freely with all countries'],
  'Mercantilism aims to enrich the mother country: the colony provides resources (furs) and is a market for French products.');
q(P2, 2, 'In exchange for the fur trade monopoly, what was the Company of One Hundred Associates (1627) required to do?',
  ['Bring settlers to New France', 'Build roads between Québec and Montréal', 'Pay all the costs of the French army in Europe', 'Abolish the seigneurial system'],
  'The company was supposed to bring 4,000 settlers in 15 years. It failed, which helped lead to royal government in 1663.');
q(P2, 1, 'In the seigneurial system, what did the censitaires (habitants) owe the seigneur?',
  ['Annual dues (cens et rentes) and days of unpaid labour (corvée)', 'Nothing; the land was free', 'All their harvest', 'Military service in France'],
  'The seigneur granted lots (rotures) to censitaires, who paid the cens et rentes, used the seigneur\'s mill (banalité) and owed corvée days.');
q(P2, 2, 'Under royal government (1663), who was responsible for justice, police and finances in New France?',
  ['The intendant', 'The governor general', 'The bishop', 'The captain of militia'],
  'The governor handled the military and external relations, the bishop religious affairs, and the <b>intendant</b> justice, police (administration) and finances.');
q(P2, 1, 'Which measure did intendant Jean Talon use to increase the population of New France?',
  ['Encouraging the arrival of the Filles du Roi and rewarding large families', 'Deporting the Acadians to New France', 'Closing the colony to new immigrants', 'Banning marriage for soldiers'],
  'Talon promoted population growth: about 800 Filles du Roi came between 1663 and 1673, and families received bonuses for having many children.');
q(P2, 2, 'What was the main result of the Great Peace of Montréal (1701)?',
  ['Peace between the French and about forty Indigenous nations, including the Haudenosaunee (Iroquois)', 'The transfer of New France to Great Britain', 'The creation of the seigneurial system', 'The end of the fur trade'],
  'Some 1,300 delegates gathered in Montréal; the treaty ended decades of conflict between the French, their allies and the Iroquois Confederacy.');
q(P2, 2, 'Through the Treaty of Utrecht (1713), France ceded which territories to Great Britain?',
  ['Acadia (peninsula), Newfoundland and the Hudson Bay region', 'Louisiana and the Ohio valley', 'Québec and Montréal', 'Île Royale (Cape Breton) and Île Saint-Jean'],
  'France kept the St. Lawrence valley and Île Royale, where it built the fortress of Louisbourg.');
q(P2, 1, 'Which role did the Catholic Church play in New France society?',
  ['It managed education, hospitals and the evangelization of Indigenous peoples', 'It controlled the fur trade', 'It commanded the army', 'It collected taxes for the king of England'],
  'Religious communities (Ursulines, Augustinians, Jesuits...) ran schools and hospitals and sent missionaries. The Church also collected the tithe.');
q(P2, 1, 'Who were the coureurs des bois?',
  ['Traders who travelled into the interior to obtain furs from Indigenous peoples', 'Soldiers who defended the walls of Québec', 'Farmers who cleared new land', 'Priests who founded parishes'],
  'They travelled far into the continent, often without official permission; later, licensed traders (voyageurs) worked under the congé system.');

// ---------------- 1760–1791 ----------------
const P3 = '1760–1791';
q(P3, 2, 'Which measure was part of the Royal Proclamation (1763)?',
  ['The territory was reduced and the Test Oath prevented Catholics from holding public office', 'French civil law was officially restored', 'An elected House of Assembly was created', 'The province was divided into Upper and Lower Canada'],
  'The Proclamation created the Province of Quebec on a reduced territory, introduced British institutions and laws, and reserved western lands for Indigenous peoples. The Test Oath excluded Catholics from administration.');
q(P3, 2, 'Why did Great Britain adopt the Québec Act in 1774?',
  ['To secure the loyalty of the Canadiens while unrest was growing in the Thirteen Colonies', 'To punish the Canadiens for supporting the American rebels', 'To grant independence to the province', 'To abolish the Catholic Church'],
  'Facing the American revolutionary movement, London made concessions: territory enlarged, French civil law restored, Test Oath abolished, seigneurial system and the Church\'s tithe recognized.');
q(P3, 2, 'Which change did the Québec Act (1774) bring?',
  ['French civil law was restored and the Test Oath was replaced by an oath of allegiance', 'An elected assembly was created', 'Freehold tenure replaced the seigneurial system', 'English became the only official language'],
  'Criminal law stayed English, but civil matters (property, inheritance) returned to French law. Catholics could hold office.');
q(P3, 2, 'After the American Revolution, what did many Loyalists who settled in the Province of Quebec demand?',
  ['British institutions: an elected assembly, English law and freehold land tenure', 'The return of New France', 'The annexation of Quebec to the United States', 'The expansion of the seigneurial system'],
  'These demands led to the Constitutional Act (1791), which created Upper Canada for them.');
q(P3, 1, 'What did the Constitutional Act of 1791 introduce?',
  ['A parliamentary system with an elected House of Assembly in Upper and Lower Canada', 'Responsible government', 'Confederation', 'The union of the two Canadas'],
  'For the first time, the population elected representatives. But the governor and his appointed councils kept the real power, which led to conflicts.');

// ---------------- 1791–1840 ----------------
const P4 = '1791–1840';
q(P4, 2, 'What was a main demand of the Parti canadien (later Parti patriote) in Lower Canada?',
  ['Give the elected assembly control over the colony\'s budget and more power', 'Abolish the House of Assembly', 'Unite Lower and Upper Canada', 'Annex the colony to France'],
  'The assembly, dominated by francophone professionals, clashed with the appointed councils (Château Clique) and the governor over control of public spending.');
q(P4, 2, 'How did the British government respond to the 92 Resolutions (1834)?',
  ['With the Russell Resolutions (1837), which rejected the main demands', 'By granting responsible government', 'By creating an elected Legislative Council', 'By dissolving the British Empire in North America'],
  'The Russell Resolutions even allowed the governor to spend funds without the assembly\'s approval, fuelling the 1837 rebellions.');
q(P4, 2, 'Why did the timber trade grow rapidly in the colonies at the beginning of the 19th century?',
  ['Napoleon\'s continental blockade cut Britain off from Baltic timber', 'The fur trade was banned', 'Britain stopped building ships', 'The United States bought all of Canada\'s timber'],
  'Britain needed wood for its navy and gave colonial timber preferential tariffs. Timber replaced fur as the main export.');
q(P4, 2, 'Which recommendation was made in the Durham Report (1839)?',
  ['Unite Upper and Lower Canada and assimilate the French Canadians', 'Create a federation of all British colonies', 'Grant independence to Lower Canada', 'Restore the Québec Act'],
  'Durham also recommended responsible government. The union was applied in 1840; responsible government came in 1848.');
q(P4, 1, 'What was one consequence of the rebellions of 1837-1838?',
  ['The constitution of Lower Canada was suspended and a Special Council governed', 'The Patriotes took control of the government', 'Lower Canada became independent', 'The seigneurial system was immediately abolished'],
  'After the defeat of the Patriotes, the British suspended the constitution, sent Lord Durham to investigate, and some rebels were hanged or deported.');

// ---------------- 1840–1896 ----------------
const P5 = '1840–1896';
q(P5, 2, 'Which provision of the Act of Union (1840) disadvantaged French Canadians?',
  ['Equal representation for both parts of the colony, although Canada East was more populous', 'Representation based on population', 'The creation of two separate parliaments', 'The recognition of French as the only official language'],
  'Canada East (former Lower Canada) had more people but the same number of seats, debts were combined, and English was initially the only official language of Parliament.');
q(P5, 1, 'What does responsible government (1848) mean?',
  ['The executive council must have the support (confidence) of the majority of the elected assembly', 'The governor appoints all members of the government without consultation', 'The colony becomes independent', 'Only the Church can vote on laws'],
  'Achieved under Governor Elgin with LaFontaine and Baldwin. Ministers are responsible to the elected representatives.');
q(P5, 2, 'Which factor contributed to Confederation (1867)?',
  ['Political deadlock in the Province of Canada and the end of the Reciprocity Treaty with the United States', 'The Patriote rebellions', 'The Great Depression', 'The Quiet Revolution'],
  'Other factors: the need for a railway (Intercolonial), the American threat (Fenian raids) and Britain\'s move to free trade.');
q(P5, 1, 'Under the British North America Act (1867), which jurisdiction belongs to the provinces?',
  ['Education', 'National defence', 'Currency', 'Postal services'],
  'Provinces: education, health, civil law, natural resources (Crown lands), municipal institutions. Federal: defence, currency, postal service, criminal law, "Indians and lands reserved for the Indians".');
q(P5, 2, 'What did the Indian Act (1876) do?',
  ['It placed First Nations under federal control, defining "Indian status" and managing reserves, with an aim of assimilation', 'It gave First Nations full independence', 'It recognized Indigenous self-government', 'It created Nunavut'],
  'The Act controlled many aspects of life (status, band councils, reserves). Later amendments banned ceremonies and made residential schools mandatory.');
q(P5, 2, 'Which measure was part of John A. Macdonald\'s National Policy (1879)?',
  ['Protective tariffs on imported manufactured goods', 'Free trade with the United States', 'Nationalization of electricity', 'Creation of the welfare state'],
  'The National Policy had three parts: high tariffs to protect Canadian industry, a transcontinental railway (CPR) and settlement of the West.');
q(P5, 1, 'Why did many French Canadians emigrate to New England between 1840 and 1930?',
  ['To find jobs in textile factories because of a lack of farmland and work in Québec', 'To escape the conscription crisis', 'Because of the Act of Union\'s language rules', 'To take part in the gold rush in California only'],
  'Overpopulated seigneuries and low wages pushed hundreds of thousands of French Canadians toward mill towns in the United States.');
q(P5, 2, 'Why did the clergy, including Curé Labelle, promote the colonization movement?',
  ['To slow emigration by settling new regions such as the Laurentians and Saguenay', 'To increase the number of factory workers in Montréal', 'To prepare an invasion of the United States', 'To end the influence of the Church'],
  'Colonization of new agricultural regions was seen as a way to keep French Canadians in Québec and preserve their faith and language.');
q(P5, 2, 'Which ideology defended the supremacy of the Church over the State in 19th-century Québec?',
  ['Ultramontanism', 'Liberalism', 'Socialism', 'Neoliberalism'],
  'Ultramontanes (e.g. Bishop Ignace Bourget) opposed the liberals of the Institut canadien and the Rouges, who wanted separation of Church and State.');
q(P5, 1, 'During the first phase of industrialization (c. 1850-1896), which industries developed most in Montréal?',
  ['Light industries such as textiles, shoes and food processing', 'Aluminum and hydroelectricity', 'Aeronautics and pharmaceuticals', 'Video games and software'],
  'Using steam power and cheap labour (including women and children), factories grew along waterways like the Lachine Canal. Heavy industries came in the second phase.');

// ---------------- 1896–1945 ----------------
const P6 = '1896–1945';
q(P6, 2, 'Which resources drove the second phase of industrialization in Québec (c. 1896-1929)?',
  ['Hydroelectricity, pulp and paper, mining and aluminum', 'Fur and fish', 'Textiles and shoes only', 'Oil and natural gas'],
  'This phase relied on natural resources, often financed by American capital, and created company towns in the regions (e.g. Shawinigan, Arvida).');
q(P6, 1, 'How did most French Canadians react to the Military Service Act (1917)?',
  ['They strongly opposed conscription; riots broke out in Québec City in 1918', 'They demanded even more soldiers be sent', 'They had no opinion', 'They asked to join the American army instead'],
  'Many French Canadians felt little attachment to the British Empire\'s war. The conscription crisis deepened divisions between francophones and anglophones.');
q(P6, 1, 'When did women obtain the right to vote in Québec provincial elections?',
  ['1940', '1918', '1867', '1960'],
  'Most women could vote federally from 1918, but Québec granted the provincial vote only in 1940 under Adélard Godbout\'s Liberal government, after decades of campaigning (e.g. Thérèse Casgrain).');
q(P6, 2, 'Which measures did governments adopt to fight the Great Depression of the 1930s?',
  ['Public works, direct relief and back-to-the-land colonization plans', 'Lowering all taxes to zero', 'Abolishing unemployment insurance', 'Nationalizing all banks'],
  'Governments financed public works to create jobs, gave direct relief to the unemployed, and encouraged families to settle new regions (e.g. Abitibi).');
q(P6, 2, 'What did the Statute of Westminster (1931) recognize?',
  ['The legislative autonomy of Canada and the other dominions from Great Britain', 'The independence of Québec', 'The creation of Confederation', 'The right of women to vote'],
  'Canada could now pass its own laws without British approval. However, amending the constitution still required London until 1982.');
q(P6, 2, 'Which position did Henri Bourassa defend at the beginning of the 20th century?',
  ['Canadian nationalism: Canada should not take part in Britain\'s imperial wars', 'Imperialism: Canada should always support Britain militarily', 'Québec independence', 'Annexation to the United States'],
  'Bourassa opposed participation in the Boer War and later conscription. He founded Le Devoir in 1910.');
q(P6, 2, 'How did Québec vote in the federal plebiscite of 1942 on conscription?',
  ['A large majority (about 71%) voted against releasing the government from its promise', 'A large majority voted in favour', 'The results were exactly the same as in the rest of Canada', 'Québec did not take part'],
  'Most of English Canada voted "yes"; Québec mostly voted "no", showing the same division as in 1917.');

// ---------------- 1945–1960 ----------------
const P7 = '1945–1960';
q(P7, 1, 'Which position did Maurice Duplessis defend in federal-provincial relations?',
  ['Provincial autonomy against federal centralization', 'Giving more powers to Ottawa', 'Québec independence', 'Abolishing the provinces'],
  'Duplessis opposed federal intrusion in provincial jurisdictions (e.g. refusing federal grants to universities) and created a provincial income tax in 1954.');
q(P7, 2, 'What was the Refus global (1948)?',
  ['A manifesto by artists (led by Paul-Émile Borduas) denouncing conservatism and the influence of the clergy', 'A law refusing federal grants', 'A strike in the asbestos mines', 'A treaty with the First Nations'],
  'It called for freedom of expression and openness to the world, foreshadowing the Quiet Revolution. Borduas lost his teaching job.');
q(P7, 1, 'Why is the Asbestos Strike (1949) considered a significant event?',
  ['It became a symbol of the opposition to Duplessis\' anti-union policies', 'It created Hydro-Québec', 'It started the October Crisis', 'It led to Confederation'],
  'Miners struck for better wages and health conditions. Duplessis sided with the American companies; the strike united unions, intellectuals and part of the clergy.');
q(P7, 1, 'Which phenomenon marked Québec society after the Second World War?',
  ['The baby boom and the rise of a consumer society', 'A decrease in population', 'The return of the seigneurial system', 'The end of urbanization'],
  'High birth rates, suburban growth, cars, television (1952) and mass consumption changed daily life.');
q(P7, 2, 'After 1945, the federal government developed the welfare state. Which measure is an example?',
  ['Family allowances', 'The National Policy', 'The Indian Act', 'The Québec Act'],
  'Family allowances (from 1945) and unemployment insurance (1940) are examples of federal social programs, which Duplessis saw as intrusions.');

// ---------------- 1960–1980 ----------------
const P8 = '1960–1980';
q(P8, 1, 'Which of these was NOT a reform of the Quiet Revolution?',
  ['The adoption of Québec\'s fleurdelisé flag', 'The creation of the Ministère de l\'Éducation', 'The nationalization of private electricity companies', 'The creation of the Caisse de dépôt et placement du Québec'],
  'The fleurdelisé was adopted in 1948 under Duplessis. The other three were Lesage-era reforms (1963-1965).');
q(P8, 2, 'The Liberal slogan "Maîtres chez nous" (1962) was mainly associated with…',
  ['the nationalization of electricity', 'the creation of the Ministère de l\'Éducation', 'the October Crisis', 'Bill 101'],
  'René Lévesque, minister of Natural Resources, led the campaign; private electricity companies were bought by Hydro-Québec in 1963.');
q(P8, 2, 'What major change happened in education following the Parent Commission?',
  ['The State took over education from the Church, creating the Ministère de l\'Éducation (1964) and the cégeps', 'Schools were closed during the Depression', 'Education became a federal jurisdiction', 'Only private schools were allowed'],
  'The reforms democratized access to education: free secondary school, polyvalentes, cégeps (1967) and the Université du Québec (1968).');
q(P8, 2, 'How did the federal government respond to the October Crisis (1970)?',
  ['It invoked the War Measures Act, suspending civil liberties', 'It held a referendum', 'It recognized the FLQ as a political party', 'It patriated the Constitution'],
  'After the FLQ kidnapped James Cross and Pierre Laporte (who was killed), Ottawa sent the army; hundreds were arrested without charge.');
q(P8, 1, 'What did the Charter of the French Language (Bill 101, 1977) establish?',
  ['French as the language of work, commerce and public administration, and French schooling for most children', 'Bilingualism in all federal institutions', 'English as an official language of Québec', 'The independence of Québec'],
  'Bill 101 made French the normal language of public life. Most children of immigrants must attend French schools.');
q(P8, 2, 'What was the James Bay and Northern Québec Agreement (1975)?',
  ['A treaty with the Cree and Inuit, signed to allow hydroelectric development in exchange for compensation and rights', 'An agreement to create the province of Nunavut', 'A free trade agreement', 'The first referendum on sovereignty'],
  'Considered the first modern treaty in Canada, it followed Cree and Inuit opposition to the James Bay hydroelectric project.');
q(P8, 2, 'During the Quiet Revolution, which idea characterized neo-nationalism?',
  ['Using the Québec State as a tool for the development of the French-speaking majority', 'Returning power to the Church', 'Assimilating francophones into English Canada', 'Abolishing provincial governments'],
  'The identity shifted from "French Canadian" (based on religion and tradition) to "Québécois", tied to the territory and the State of Québec.');
q(P8, 2, 'What did Bill 16 (1964) change for women in Québec?',
  ['It ended the legal incapacity of married women', 'It gave women the right to vote', 'It created the Ministère de l\'Éducation', 'It made divorce illegal'],
  'Married women could now sign contracts and manage property without their husband\'s permission. It was introduced by Claire Kirkland-Casgrain, the first woman elected to the National Assembly (1961).');

// ---------------- 1980–today ----------------
const P9 = '1980–today';
q(P9, 1, 'What was the result of the 1980 referendum on sovereignty-association?',
  ['About 60% voted "No"', 'About 60% voted "Yes"', 'A near tie, with "No" winning by about 1%', 'The referendum was cancelled'],
  'The "No" won with about 59.6%. The very close result (50.6% "No") was in 1995.');
q(P9, 2, 'Why is the patriation of the Constitution (1982) controversial in Québec?',
  ['It was done without the consent of the Québec government', 'It abolished the province of Québec', 'It made English the only official language', 'It gave Québec a veto that other provinces did not want'],
  'The other provinces and Ottawa reached an agreement without Québec ("night of the long knives"). Québec has never signed the Constitution Act, 1982.');
q(P9, 2, 'What was the main goal of the Meech Lake Accord (1987)?',
  ['Bring Québec into the Constitution by recognizing it as a distinct society', 'Create a free trade zone with the United States', 'Settle land claims at Oka', 'Hold a referendum on sovereignty'],
  'The accord failed in 1990 when Manitoba and Newfoundland did not ratify it, relaunching the sovereignty movement.');
q(P9, 1, 'What was the result of the 1995 referendum?',
  ['The "No" side won by a very narrow margin (about 50.6%)', 'The "Yes" side won', 'The "No" side won with 60%', 'Québec became independent'],
  'With a turnout above 93%, the "No" won by about 54,000 votes.');
q(P9, 2, 'What triggered the Oka Crisis (1990)?',
  ['A plan to extend a golf course onto land claimed by the Mohawks of Kanesatake', 'The failure of the Charlottetown Accord', 'The adoption of Bill 101', 'The construction of the James Bay dams'],
  'The 78-day standoff involved the Sûreté du Québec and the army, and brought Indigenous land claims to national attention.');
q(P9, 2, 'What was the Paix des Braves (2002)?',
  ['An agreement between Québec and the Cree on the development of northern resources and the sharing of revenues', 'A peace treaty ending the conscription crisis', 'An agreement on the patriation of the Constitution', 'The treaty that ended the October Crisis'],
  'It is a nation-to-nation agreement covering hydroelectricity, forestry and mining in Eeyou Istchee, with economic benefits for the Cree.');
q(P9, 2, 'Which trend characterized the economy of Québec and Canada from the 1980s on?',
  ['Neoliberalism: free trade agreements, privatization and deficit reduction', 'A return to mercantilism', 'The nationalization of most industries', 'The end of international trade'],
  'Examples: the Canada-U.S. Free Trade Agreement (1989), NAFTA (1994) and budget cuts to reach a "zero deficit" in the 1990s.');

export default B;
