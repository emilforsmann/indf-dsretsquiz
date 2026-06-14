import React, { useState, useEffect } from 'react';
import { Play, Trophy, Flame, CheckCircle, XCircle, ArrowRight, Award, RotateCcw } from 'lucide-react';

const QUESTION_BANK = [
  {
    id: 1,
    question: "In what year did Denmark sign its first democratic constitution (Grundloven), ending the absolute monarchy?",
    options: ["1849", "1901", "1915", "1953"],
    correctAnswer: "1849",
    explanation: "The first democratic constitution was signed on June 5, 1849, by King Frederik VII. June 5th is now celebrated as Constitution Day (Grundlovsdag)."
  },
  {
    id: 2,
    question: "What is 'Systemskiftet' (The System Change) that occurred in 1901?",
    options: [
      "Denmark changed from a monarchy to a republic.",
      "The introduction of the parliamentary principle.",
      "The year Denmark joined the European Union.",
      "The implementation of the universal welfare state."
    ],
    correctAnswer: "The introduction of the parliamentary principle.",
    explanation: "Systemskiftet in 1901 established the parliamentary principle (parlamentarisme), meaning a government cannot sit if it has a majority of the parliament (Folketinget) against it."
  },
  {
    id: 3,
    question: "Who is the current head of state in Denmark as of early 2024?",
    options: ["Queen Margrethe II", "King Frederik X", "Prime Minister Mette Frederiksen", "Prince Christian"],
    correctAnswer: "King Frederik X",
    explanation: "King Frederik X ascended to the throne in January 2024 after his mother, Queen Margrethe II, abdicated."
  },
  {
    id: 4,
    question: "What is 'Den Danske Model' (The Danish Model)?",
    options: [
      "A specific type of architectural design famous in Copenhagen.",
      "The way wages and working conditions are agreed upon by trade unions and employer associations, without state interference.",
      "The economic system where the state owns all major industries.",
      "The system used for electing members of parliament."
    ],
    correctAnswer: "The way wages and working conditions are agreed upon by trade unions and employer associations, without state interference.",
    explanation: "The Danish Model is highly tested! It relies on collective agreements between workers' unions and employers' associations, keeping government legislation in the labor market to a minimum."
  },
  {
    id: 5,
    question: "In what year did women gain the right to vote in general parliamentary elections in Denmark?",
    options: ["1849", "1901", "1915", "1945"],
    correctAnswer: "1915",
    explanation: "Women and servants without their own household gained the right to vote and stand for election to the Folketing and Landsting with the constitutional amendment in 1915."
  },
  {
    id: 6,
    question: "When was Denmark occupied by Nazi Germany during World War II?",
    options: ["September 1, 1939", "April 9, 1940", "May 5, 1945", "August 29, 1943"],
    correctAnswer: "April 9, 1940",
    explanation: "Nazi Germany occupied Denmark on April 9, 1940. The occupation ended on May 5, 1945 (Befrielsen), which is a date you also need to know."
  },
  {
    id: 7,
    question: "How many members are there in the Danish Parliament (Folketinget)?",
    options: ["150", "175", "179", "200"],
    correctAnswer: "179",
    explanation: "There are 179 members. 175 are elected in Denmark, 2 in Greenland, and 2 in the Faroe Islands."
  },
  {
    id: 8,
    question: "What is the minimum voting age for general elections in Denmark?",
    options: ["15 years", "18 years", "21 years", "25 years"],
    correctAnswer: "18 years",
    explanation: "The voting age was gradually lowered over the 20th century and has been 18 years since a referendum in 1978."
  },
  {
    id: 9,
    question: "What is the 'Spærregrænse' (electoral threshold) a party must reach to enter the Folketing?",
    options: ["1%", "2%", "4%", "5%"],
    correctAnswer: "2%",
    explanation: "A political party must secure at least 2% of the national vote to gain representation in the Folketing. This is relatively low compared to other countries, leading to many parties in parliament."
  },
  {
    id: 10,
    question: "In what year did Denmark vote to join the European Economic Community (EEC), now the EU?",
    options: ["1949", "1973", "1992", "2000"],
    correctAnswer: "1973",
    explanation: "Denmark joined the EEC on January 1, 1973, following a referendum in 1972. In 1992, Denmark famously voted 'No' to the Maastricht Treaty before securing four opt-outs (forbehold)."
  },
  {
    id: 11,
    question: "Which Danish author wrote the globally famous fairy tales 'The Little Mermaid' and 'The Ugly Duckling'?",
    options: ["Søren Kierkegaard", "Karen Blixen", "Hans Christian Andersen", "N.F.S. Grundtvig"],
    correctAnswer: "Hans Christian Andersen",
    explanation: "H.C. Andersen is Denmark's most famous author. He lived in the 1800s. Kierkegaard was a philosopher, and Grundtvig was influential in the folk high school movement."
  },
  {
    id: 12,
    question: "What happened in 1920 regarding Denmark's borders?",
    options: [
      "Denmark lost Norway.",
      "Greenland became part of the Kingdom.",
      "Southern Jutland (Sønderjylland) was reunited with Denmark after a referendum.",
      "The Øresund bridge to Sweden was opened."
    ],
    correctAnswer: "Southern Jutland (Sønderjylland) was reunited with Denmark after a referendum.",
    explanation: "Following Germany's defeat in WWI, a referendum was held in Schleswig. The northern part voted to return to Denmark, an event known as Genforeningen (The Reunion) in 1920."
  },
  {
    id: 13,
    question: "According to the Jelling Stone, who united Denmark and made the Danes Christian?",
    options: ["Gorm the Old (Gorm den Gamle)", "Harald Bluetooth (Harald Blåtand)", "Sweyn Forkbeard (Svend Tveskæg)", "Canute the Great (Knud den Store)"],
    correctAnswer: "Harald Bluetooth (Harald Blåtand)",
    explanation: "Harald Bluetooth erected the Jelling Stone around year 965. It is often called 'Denmark's birth certificate' because it claims he united Denmark and made the Danes Christian."
  },
  {
    id: 14,
    question: "What major territorial loss did Denmark suffer in 1864?",
    options: ["Loss of Norway to Sweden", "Loss of Scania (Skåne) to Sweden", "Loss of the duchies Schleswig, Holstein, and Lauenburg to Prussia and Austria", "Loss of Iceland"],
    correctAnswer: "Loss of the duchies Schleswig, Holstein, and Lauenburg to Prussia and Austria",
    explanation: "The defeat in 1864 in the Second Schleswig War was a massive trauma for Denmark, losing about one-third of its land area and population. It shaped modern Danish nationalism."
  },
  {
    id: 15,
    question: "When did the Reformation take place in Denmark, officially changing the country from Catholic to Protestant (Lutheran)?",
    options: ["1050", "1536", "1660", "1849"],
    correctAnswer: "1536",
    explanation: "The Reformation took place in 1536 under King Christian III. The Evangelical Lutheran Church became the official state religion, and the King seized the Catholic Church's massive landholdings."
  },
  {
    id: 16,
    question: "What happened in Denmark in 1660?",
    options: ["The Viking Age ended", "The Constitution was signed", "Absolute monarchy (Enevælde) was introduced", "Denmark got its first female monarch"],
    correctAnswer: "Absolute monarchy (Enevælde) was introduced",
    explanation: "In 1660, following wars with Sweden, King Frederik III introduced absolute monarchy (Enevælde), meaning the King had total power. This lasted until 1849."
  },
  {
    id: 17,
    question: "What was the Kalmar Union established in 1397?",
    options: ["A trade union of workers", "A union of Denmark, Norway, and Sweden under one monarch", "A military alliance with Germany", "The precursor to the European Union"],
    correctAnswer: "A union of Denmark, Norway, and Sweden under one monarch",
    explanation: "The Kalmar Union was orchestrated by Queen Margrete I, uniting the three Nordic kingdoms into a massive powerhouse. Sweden eventually broke out in 1523."
  },
  {
    id: 18,
    question: "What significant change was made to the Danish Constitution (Grundloven) in 1953?",
    options: ["Freedom of speech was introduced", "The voting age was lowered to 18", "Female succession to the throne was allowed and the upper house (Landstinget) was abolished", "Denmark joined the EU"],
    correctAnswer: "Female succession to the throne was allowed and the upper house (Landstinget) was abolished",
    explanation: "The 1953 amendment allowed Princess Margrethe to become Queen, abolished the Landstinget (making a one-chamber parliament), and made Greenland an equal part of the Kingdom rather than a colony."
  },
  {
    id: 19,
    question: "In Denmark, education is highly regulated. Is there 'skolepligt' (compulsory schooling)?",
    options: [
      "Yes, children must attend the public school (Folkeskolen).",
      "Yes, children must attend either public or private school.",
      "No, there is only 'undervisningspligt' (compulsory education), meaning homeschooling is allowed if standards are met.",
      "No, education is completely voluntary after the age of 12."
    ],
    correctAnswer: "No, there is only 'undervisningspligt' (compulsory education), meaning homeschooling is allowed if standards are met.",
    explanation: "Denmark has 10 years of compulsory education (undervisningspligt), usually starting in August the year the child turns 6. However, parents have the right to educate their children at home if the teaching matches public school standards."
  },
  {
    id: 20,
    question: "Which public authority is primarily responsible for running hospitals and the healthcare system in Denmark?",
    options: ["The State (Staten)", "The Regions (Regionerne)", "The Municipalities (Kommunerne)", "Private healthcare companies"],
    correctAnswer: "The Regions (Regionerne)",
    explanation: "Denmark is divided into 5 regions, and their primary task is to operate the public healthcare system, including hospitals and psychiatric care."
  },
  {
    id: 21,
    question: "What is a 'Kommune' (Municipality) responsible for?",
    options: ["Hospitals and major highways", "The police and military", "Primary welfare like public schools, elderly care, childcare, and job centers", "Collecting state income taxes"],
    correctAnswer: "Primary welfare like public schools, elderly care, childcare, and job centers",
    explanation: "Denmark has 98 municipalities. They are the citizens' primary point of contact with the welfare state, handling daycares, schools (folkeskoler), eldercare, and local infrastructure."
  },
  {
    id: 22,
    question: "According to the Constitution, how long can the police detain a suspect before they must be brought before a judge (Grundlovsforhør)?",
    options: ["12 hours", "24 hours", "48 hours", "72 hours"],
    correctAnswer: "24 hours",
    explanation: "The Constitution ensures that anyone arrested must be presented to a judge within 24 hours. This is a fundamental safeguard against arbitrary detention."
  },
  {
    id: 23,
    question: "Is there censorship in Denmark?",
    options: ["Yes, on all political texts.", "Yes, but only for movies and video games.", "No, the Constitution explicitly forbids censorship.", "No, but the Queen must approve all newspapers."],
    correctAnswer: "No, the Constitution explicitly forbids censorship.",
    explanation: "Section 77 of Grundloven guarantees freedom of expression and explicitly states that censorship and other preventive measures can never be reintroduced."
  },
  {
    id: 24,
    question: "Who was the first female Prime Minister (Statsminister) in Denmark?",
    options: ["Mette Frederiksen", "Helle Thorning-Schmidt", "Margrethe Vestager", "Pia Kjærsgaard"],
    correctAnswer: "Helle Thorning-Schmidt",
    explanation: "Helle Thorning-Schmidt from the Social Democratic Party became Denmark's first female Prime Minister in 2011."
  },
  {
    id: 25,
    question: "What happened on August 29, 1943 during WWII?",
    options: ["Denmark was invaded.", "Denmark was liberated.", "The Danish government resigned, ending the policy of cooperation (Samarbejdspolitikken) with the German occupiers.", "Denmark signed a peace treaty with Germany."],
    correctAnswer: "The Danish government resigned, ending the policy of cooperation (Samarbejdspolitikken) with the German occupiers.",
    explanation: "Following strikes and sabotage (Augustoprøret), the German occupiers demanded the death penalty for saboteurs. The Danish government refused and resigned, ending the cooperation policy."
  },
  {
    id: 26,
    question: "In the Danish labor market, what does the right to strike and lock-out mean?",
    options: ["It is illegal under all circumstances.", "It can be used as a last resort when negotiating new collective agreements (Overenskomster).", "Only public sector employees can strike.", "Employees can strike at any time without reason."],
    correctAnswer: "It can be used as a last resort when negotiating new collective agreements (Overenskomster).",
    explanation: "Strikes (by workers) and lock-outs (by employers) are legal tools during the negotiation of new collective agreements. However, while an agreement is in effect, there is a 'peace obligation' (fredspligt)."
  },
  {
    id: 27,
    question: "What is the relationship between the Danish State and the Church?",
    options: ["There is a strict separation of church and state.", "The state supports the Evangelical Lutheran Church (Folkekirken) as the national church.", "Islam is the official state religion.", "All religions receive equal financial support from the state."],
    correctAnswer: "The state supports the Evangelical Lutheran Church (Folkekirken) as the national church.",
    explanation: "While there is freedom of religion, Section 4 of the Constitution states that the Evangelical Lutheran Church is the established Church of Denmark and is supported as such by the State."
  },
  {
    id: 28,
    question: "Who was Niels Bohr?",
    options: ["A famous Danish painter.", "A Nobel Prize-winning physicist known for his work on atomic structure.", "A famous Danish king from the Middle Ages.", "The architect behind the Sydney Opera House."],
    correctAnswer: "A Nobel Prize-winning physicist known for his work on atomic structure.",
    explanation: "Niels Bohr is one of Denmark's most famous scientists. He won the Nobel Prize in Physics in 1922 and founded the Institute of Theoretical Physics in Copenhagen."
  },
  {
    id: 29,
    question: "Who was Søren Kierkegaard?",
    options: ["A world-famous Danish philosopher considered the first existentialist.", "A famous Danish footballer.", "The author of 'Out of Africa'.", "The inventor of Lego."],
    correctAnswer: "A world-famous Danish philosopher considered the first existentialist.",
    explanation: "Søren Kierkegaard (1813-1855) was a theologian, poet, and philosopher. He is widely considered the father of existentialism."
  },
  {
    id: 30,
    question: "What does the Danish term 'Flexicurity' refer to?",
    options: ["A type of Danish military armor.", "The combination of easy hiring/firing for employers (flexibility) and a strong social safety net for workers (security).", "A financial system for flexible mortgages.", "The flexibility to work from home."],
    correctAnswer: "The combination of easy hiring/firing for employers (flexibility) and a strong social safety net for workers (security).",
    explanation: "Flexicurity is a cornerstone of the Danish labor market. Employers can easily adjust their workforce, but workers are protected by high unemployment benefits (dagpenge) and active labor market policies."
  },
  {
    id: 31,
    question: "How many weeks of paid holiday are employees legally entitled to in Denmark per year (according to Ferieloven)?",
    options: ["3 weeks", "4 weeks", "5 weeks", "6 weeks"],
    correctAnswer: "5 weeks",
    explanation: "The Danish Holiday Act (Ferieloven) guarantees all wage earners the right to 5 weeks of paid vacation per year. Many collective agreements add an extra 6th week (feriefridage)."
  },
  {
    id: 32,
    question: "What is the political status of Greenland and the Faroe Islands?",
    options: ["They are fully independent nations.", "They are colonies of Denmark.", "They are parts of the Kingdom of Denmark but have extensive self-government (Hjemmestyre/Selvstyre).", "They are provinces of Norway managed by Denmark."],
    correctAnswer: "They are parts of the Kingdom of Denmark but have extensive self-government (Hjemmestyre/Selvstyre).",
    explanation: "Both countries are part of the 'Rigsfællesskabet' (The Realm). They handle most of their domestic affairs, while Denmark handles foreign policy and defense."
  },
  {
    id: 33,
    question: "How often must a general parliamentary election (Folketingsvalg) be held?",
    options: ["Every 2 years", "Every 3 years", "At least every 4 years", "Every 5 years"],
    correctAnswer: "At least every 4 years",
    explanation: "The Constitution states that an election must be held no later than 4 years after the previous one. However, the Prime Minister can call an election at any time before that."
  },
  {
    id: 34,
    question: "For a bill passed by the Folketing to become law, who must sign it?",
    options: ["Only the Prime Minister.", "The Monarch and a Minister.", "The Mayor of Copenhagen.", "The Supreme Court."],
    correctAnswer: "The Monarch and a Minister.",
    explanation: "The Monarch's signature gives the bill the force of law, but the Monarch has no real political power. The counter-signature of a Minister is required to take political responsibility."
  },
  {
    id: 35,
    question: "What is the emergency telephone number for police, ambulance, and fire services in Denmark?",
    options: ["911", "112", "114", "1813"],
    correctAnswer: "112",
    explanation: "112 is the nationwide emergency number. 114 is for the police in non-emergency situations, and 1813 is the medical helpline in the Capital Region."
  },
  {
    id: 36,
    question: "What is a 'Borgerlig vielse'?",
    options: ["A church wedding.", "A civil marriage performed at the town hall (Rådhus).", "A traditional Danish folk dance.", "A legal document for buying a house."],
    correctAnswer: "A civil marriage performed at the town hall (Rådhus).",
    explanation: "If you do not want a religious wedding in a church, you can have a civil wedding (borgerlig vielse) conducted by a mayor or another official at the local municipality."
  },
  {
    id: 37,
    question: "When did Denmark introduce the law on equal pay for equal work between men and women (Ligestillingsloven/Ligelønsloven)?",
    options: ["1915", "1976", "1990", "2005"],
    correctAnswer: "1976",
    explanation: "The Equal Pay Act was passed in 1976, making it illegal to pay men and women differently for the same work. Despite the law, debate about the actual wage gap continues."
  },
  {
    id: 38,
    question: "What was 'Påskekrisen' (The Easter Crisis) in 1920?",
    options: ["A massive shortage of eggs during WWI.", "A constitutional crisis where the King dismissed the elected government, threatening the monarchy.", "A worker's strike in the major cities.", "A religious revival movement."],
    correctAnswer: "A constitutional crisis where the King dismissed the elected government, threatening the monarchy.",
    explanation: "King Christian X dismissed the government over disagreements regarding the border with Germany. This sparked massive protests and a threat of declaring a republic, forcing the King to back down and respect parliamentarism."
  },
  {
    id: 39,
    question: "Denmark is a founding member of which major international military alliance created in 1949?",
    options: ["The Warsaw Pact", "NATO", "The European Union", "The League of Nations"],
    correctAnswer: "NATO",
    explanation: "Denmark abandoned its long history of neutrality after WWII and became a founding member of the North Atlantic Treaty Organization (NATO) in 1949 to ensure its security against the Soviet threat."
  },
  {
    id: 40,
    question: "What is 'Kanslergadeforliget' from 1933?",
    options: ["A peace treaty with Sweden.", "A famous compromise that laid the early foundations for the modern Danish welfare state.", "The agreement to build the Little Belt Bridge.", "The treaty where Denmark sold the Danish West Indies."],
    correctAnswer: "A famous compromise that laid the early foundations for the modern Danish welfare state.",
    explanation: "During the Great Depression, politicians met in the Prime Minister's apartment in Kanslergade. They agreed on major economic reforms and the first comprehensive social reform laws, a precursor to the modern welfare state."
  },
  {
    id: 41,
    question: "How is the Danish income tax system generally structured?",
    options: ["Everyone pays the exact same amount in DKK.", "It is a progressive tax, meaning those who earn more pay a higher percentage.", "There is no income tax; the state is funded by oil revenue.", "Only companies pay taxes, not individuals."],
    correctAnswer: "It is a progressive tax, meaning those who earn more pay a higher percentage.",
    explanation: "The system is built on the principle of 'broad shoulders carry the heaviest loads' (progressive taxation). A large part of income tax goes to the local municipality, while higher earners also pay 'topskat' to the state."
  },
  {
    id: 42,
    question: "What is the role of 'Folketingets Ombudsmand' (The Parliamentary Ombudsman)?",
    options: ["To lead the military.", "To audit the national bank.", "To investigate citizen complaints regarding decisions and actions by the public administration.", "To write new laws."],
    correctAnswer: "To investigate citizen complaints regarding decisions and actions by the public administration.",
    explanation: "The Ombudsman is an independent authority elected by the Folketing. If a citizen feels unfairly treated by a public authority (like a municipality or ministry), they can complain to the Ombudsman."
  },
  {
    id: 43,
    question: "Who was Karen Blixen?",
    options: ["A famous Danish painter.", "A renowned Danish author who wrote 'Out of Africa'.", "The first female minister in Denmark.", "A famous resistance fighter during WWII."],
    correctAnswer: "A renowned Danish author who wrote 'Out of Africa'.",
    explanation: "Karen Blixen (also known by her pen name Isak Dinesen) is internationally famous for her memoir 'Out of Africa', detailing her life on a coffee farm in Kenya."
  },
  {
    id: 44,
    question: "What was 'Jyske Lov' from 1241?",
    options: ["A law banning the Viking raids.", "A regional law book famously beginning with the phrase 'With law must the land be built' (Med lov skal land bygges).", "A tax law on farming.", "The first democratic constitution."],
    correctAnswer: "A regional law book famously beginning with the phrase 'With law must the land be built' (Med lov skal land bygges).",
    explanation: "Passed under King Valdemar the Victorious, it is a key piece of Danish legal history. The preamble emphasizes that a society must be governed by justice and law, not force."
  },
  {
    id: 45,
    question: "Which of the following describes 'Folkeskolen'?",
    options: ["A university for senior citizens.", "A private boarding school.", "The Danish municipal primary and lower secondary school (grades 0 to 9/10).", "A school specifically for immigrants."],
    correctAnswer: "The Danish municipal primary and lower secondary school (grades 0 to 9/10).",
    explanation: "Folkeskolen is the free, public school system in Denmark covering 10 years of compulsory education. The vast majority of Danish children attend Folkeskolen."
  },
  {
    id: 46,
    question: "How is a Mayor (Borgmester) chosen in a Danish municipality?",
    options: ["Appointed directly by the Prime Minister.", "Elected by the members of the newly formed municipal council (Kommunalbestyrelse) after a local election.", "The person with the most personal votes automatically becomes mayor.", "Selected by the local police chief."],
    correctAnswer: "Elected by the members of the newly formed municipal council (Kommunalbestyrelse) after a local election.",
    explanation: "After the municipal elections, the elected politicians negotiate to form a majority (konstituering). The majority then elects one of their own to be the Mayor."
  },
  {
    id: 47,
    question: "What is 'SU' (Statens Uddannelsesstøtte)?",
    options: ["A tax on education.", "A state educational grant and loan scheme given to students over 18 to help cover living costs.", "A fee paid by parents for private schools.", "A specific curriculum used in universities."],
    correctAnswer: "A state educational grant and loan scheme given to students over 18 to help cover living costs.",
    explanation: "SU is a vital part of the Danish welfare model, ensuring that education is accessible to everyone regardless of their parents' financial situation. It is paid out monthly to students."
  },
  {
    id: 48,
    question: "Who was Carl Nielsen?",
    options: ["A famous Danish architect.", "Denmark's most famous classical composer.", "The inventor of the windmill.", "A famous modern pop singer."],
    correctAnswer: "Denmark's most famous classical composer.",
    explanation: "Carl Nielsen (1865-1931) is widely recognized as Denmark's greatest composer, famous for his six symphonies and many popular Danish songs."
  },
  {
    id: 49,
    question: "What is 'Andelsbevægelsen' (The Cooperative Movement) from the late 1800s?",
    options: ["A movement to colonize new lands.", "A movement where farmers grouped together to own dairies and slaughterhouses collectively, sharing profits based on input.", "A religious movement in Copenhagen.", "A political party for factory workers."],
    correctAnswer: "A movement where farmers grouped together to own dairies and slaughterhouses collectively, sharing profits based on input.",
    explanation: "The cooperative movement transformed Danish agriculture. Farmers owned the production facilities jointly, ensuring high quality and fair prices. It taught democratic participation at a grassroots level."
  },
  {
    id: 50,
    question: "According to the Danish Constitution, what is the rule regarding property rights (Ejendomsretten)?",
    options: ["All property belongs to the state.", "Property rights are inviolable. If the state forces you to give up property (expropriation), they must pay full compensation.", "The Queen can seize property at any time.", "Property can only be owned by Danish citizens born in Denmark."],
    correctAnswer: "Property rights are inviolable. If the state forces you to give up property (expropriation), they must pay full compensation.",
    explanation: "Section 73 of the Constitution protects private property. Expropriation can only happen for the 'common good' (like building a highway), must be required by statute, and requires full compensation."
  }
];

export default function App() {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'result'
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  // Shuffle questions on start
  const startGame = () => {
    const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 10)); // Pick 10 random questions for a session
    setCurrentIndex(0);
    setXp(0);
    setStreak(0);
    setScore({ correct: 0, total: 10 });
    setGameState('playing');
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const handleAnswer = (option) => {
    if (isAnswered) return;
    
    setSelectedAnswer(option);
    setIsAnswered(true);
    
    const currentQ = questions[currentIndex];
    const isCorrect = option === currentQ.correctAnswer;
    
    if (isCorrect) {
      const streakBonus = streak >= 3 ? 50 : 0;
      setXp(prev => prev + 100 + streakBonus);
      setStreak(prev => prev + 1);
      setScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setGameState('result');
    }
  };

  if (gameState === 'start') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-800">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-red-600 p-8 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg')] opacity-10 bg-cover bg-center"></div>
            <Award className="w-20 h-20 mx-auto mb-4 relative z-10" />
            <h1 className="text-3xl font-extrabold mb-2 relative z-10 tracking-tight">Indfødsretsprøven</h1>
            <p className="text-red-100 relative z-10 font-medium">Citizenship Practice Game</p>
          </div>
          
          <div className="p-8">
            <p className="text-slate-600 text-center mb-8 leading-relaxed">
              Master the history, society, and politics of Denmark. Answer questions correctly to earn XP and build your streak. Immediate feedback helps you learn faster.
            </p>
            
            <button 
              onClick={startGame}
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-900/20"
            >
              <Play className="w-5 h-5" fill="currentColor" />
              Start Practice Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'result') {
    const percentage = (score.correct / score.total) * 100;
    let message = "";
    if (percentage >= 80) message = "Fantastisk! You are ready to be Danish.";
    else if (percentage >= 60) message = "Godt gået! Getting closer, keep practicing.";
    else message = "Keep studying! The history can be tricky.";

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-800">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-slate-100">
          <Trophy className={`w-24 h-24 mx-auto mb-6 ${percentage >= 80 ? 'text-yellow-400' : 'text-slate-400'}`} />
          <h2 className="text-3xl font-extrabold mb-2 text-slate-900">Session Complete!</h2>
          <p className="text-lg text-slate-600 mb-6">{message}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-sm text-slate-500 font-medium mb-1">Total XP</p>
              <p className="text-2xl font-black text-blue-600">{xp}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-sm text-slate-500 font-medium mb-1">Score</p>
              <p className="text-2xl font-black text-green-600">{score.correct} / {score.total}</p>
            </div>
          </div>
          
          <button 
            onClick={startGame}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-95"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-6 px-4 font-sans text-slate-800">
      <div className="max-w-md w-full flex-1 flex flex-col">
        
        {/* Header / Stats Bar */}
        <div className="flex items-center justify-between bg-white px-5 py-4 rounded-2xl shadow-sm border border-slate-100 mb-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-100 text-blue-700 p-2 rounded-xl">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">XP Score</p>
              <p className="font-black text-lg leading-none">{xp}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Streak</p>
              <p className="font-black text-lg leading-none">{streak}</p>
            </div>
            <div className={`p-2 rounded-xl transition-colors duration-300 ${streak >= 3 ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-400'}`}>
              <Flame className="w-5 h-5" fill={streak >= 3 ? "currentColor" : "none"} />
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-bold text-slate-500 mb-2">
            <span>Question {currentIndex + 1} of {questions.length}</span>
          </div>
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-red-600 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Area */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6">
          <h2 className="text-xl font-bold text-slate-900 leading-snug">
            {currentQ.question}
          </h2>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-3 flex-1">
          {currentQ.options.map((option, idx) => {
            let buttonStyle = "bg-white border-2 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50";
            let icon = null;

            if (isAnswered) {
              if (option === currentQ.correctAnswer) {
                buttonStyle = "bg-green-50 border-2 border-green-500 text-green-800 z-10";
                icon = <CheckCircle className="w-5 h-5 text-green-600" />;
              } else if (option === selectedAnswer) {
                buttonStyle = "bg-red-50 border-2 border-red-500 text-red-800";
                icon = <XCircle className="w-5 h-5 text-red-600" />;
              } else {
                buttonStyle = "bg-slate-50 border-2 border-slate-200 text-slate-400 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                disabled={isAnswered}
                className={`w-full text-left p-4 rounded-2xl font-medium transition-all duration-200 flex items-center justify-between gap-4 ${buttonStyle} ${!isAnswered ? 'active:scale-[0.98]' : ''}`}
              >
                <span>{option}</span>
                {icon && <span>{icon}</span>}
              </button>
            );
          })}
        </div>

        {/* Feedback & Next Button */}
        {isAnswered && (
          <div className="mt-6 animate-in slide-in-from-bottom-4 fade-in duration-300">
            <div className={`p-5 rounded-2xl mb-4 ${selectedAnswer === currentQ.correctAnswer ? 'bg-green-100 border border-green-200' : 'bg-red-100 border border-red-200'}`}>
              <h3 className={`font-bold flex items-center gap-2 mb-2 ${selectedAnswer === currentQ.correctAnswer ? 'text-green-800' : 'text-red-800'}`}>
                {selectedAnswer === currentQ.correctAnswer ? "Rigtigt! (Correct!)" : "Forkert. (Incorrect)"}
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
            
            <button 
              onClick={nextQuestion}
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-900/20"
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'View Results'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}