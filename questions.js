(function (root) {
  "use strict";
  const questions = [
  {
    "id": "phy-speed-unit",
    "grade": 8,
    "subject": "Physics",
    "topic": "Motion and speed",
    "difficulty": "Easy",
    "objective": "Recall the SI unit used to measure speed.",
    "question": "What is the SI unit of speed?",
    "options": [
      "Metre",
      "Metre per second",
      "Second",
      "Kilogram"
    ],
    "answer": 1,
    "explanation": "Speed is distance travelled per unit time, so its SI unit is metres per second (m/s)."
  },
  {
    "id": "phy-speed-calc",
    "grade": 8,
    "subject": "Physics",
    "topic": "Motion and speed",
    "difficulty": "Medium",
    "objective": "Calculate average speed using distance divided by time.",
    "question": "A cyclist travels 120 metres in 10 seconds. What is the average speed?",
    "options": [
      "12 m/s",
      "10 m/s",
      "1200 m/s",
      "0.12 m/s"
    ],
    "answer": 0,
    "explanation": "Average speed = distance ÷ time = 120 ÷ 10 = 12 m/s."
  },
  {
    "id": "phy-gravity",
    "grade": 8,
    "subject": "Physics",
    "topic": "Forces and gravity",
    "difficulty": "Easy",
    "objective": "Identify gravity as a non-contact force.",
    "question": "Which force pulls objects towards the centre of Earth?",
    "options": [
      "Friction",
      "Magnetism",
      "Gravity",
      "Air resistance"
    ],
    "answer": 2,
    "explanation": "Gravity is an attractive force between objects with mass. Earth's gravity pulls objects towards its centre."
  },
  {
    "id": "phy-balanced",
    "grade": 8,
    "subject": "Physics",
    "topic": "Forces",
    "difficulty": "Medium",
    "objective": "Describe the effect of balanced forces on an object's motion.",
    "question": "Two equal forces act in opposite directions on a stationary box. What is the resultant force?",
    "options": [
      "The larger force",
      "Zero newtons",
      "The sum of both forces",
      "It cannot be determined"
    ],
    "answer": 1,
    "explanation": "Equal forces in opposite directions cancel. The resultant force is zero newtons."
  },
  {
    "id": "phy-friction",
    "grade": 8,
    "subject": "Physics",
    "topic": "Forces",
    "difficulty": "Easy",
    "objective": "Explain how friction acts between surfaces in contact.",
    "question": "A student pushes a book across a table. Which force opposes the book's motion along the table?",
    "options": [
      "Gravity",
      "Friction",
      "Magnetism",
      "Upthrust"
    ],
    "answer": 1,
    "explanation": "Friction acts between surfaces in contact and opposes their relative motion."
  },
  {
    "id": "phy-weight",
    "grade": 8,
    "subject": "Physics",
    "topic": "Weight and mass",
    "difficulty": "Medium",
    "objective": "Use the relationship between mass, gravitational field strength and weight.",
    "question": "An object has a mass of 2 kg. Taking gravitational field strength as 10 N/kg, what is its weight?",
    "options": [
      "2 N",
      "5 N",
      "12 N",
      "20 N"
    ],
    "answer": 3,
    "explanation": "Weight = mass × gravitational field strength = 2 × 10 = 20 N."
  },
  {
    "id": "phy-pressure",
    "grade": 8,
    "subject": "Physics",
    "topic": "Pressure",
    "difficulty": "Medium",
    "objective": "Explain how contact area affects pressure for the same force.",
    "question": "The same force acts on two surfaces. Which surface experiences the greater pressure?",
    "options": [
      "The surface with the larger area",
      "The surface with the smaller area",
      "Both always have zero pressure",
      "Area does not affect pressure"
    ],
    "answer": 1,
    "explanation": "Pressure = force ÷ area. For the same force, a smaller area produces greater pressure."
  },
  {
    "id": "phy-pressure-unit",
    "grade": 8,
    "subject": "Physics",
    "topic": "Pressure",
    "difficulty": "Easy",
    "objective": "Recall the SI unit of pressure.",
    "question": "What is the SI unit of pressure?",
    "options": [
      "Newton",
      "Pascal",
      "Joule",
      "Watt"
    ],
    "answer": 1,
    "explanation": "Pressure is measured in pascals (Pa), equivalent to newtons per square metre."
  },
  {
    "id": "bio-cell-nucleus",
    "grade": 8,
    "subject": "Biology",
    "topic": "Cells",
    "difficulty": "Easy",
    "objective": "Identify the nucleus and its role in a typical animal cell.",
    "question": "Which cell structure contains genetic material and controls many cell activities?",
    "options": [
      "Cell membrane",
      "Nucleus",
      "Cytoplasm",
      "Ribosome"
    ],
    "answer": 1,
    "explanation": "The nucleus contains genetic material and controls many of the cell's activities."
  },
  {
    "id": "bio-photosynthesis",
    "grade": 8,
    "subject": "Biology",
    "topic": "Photosynthesis",
    "difficulty": "Easy",
    "objective": "Identify photosynthesis as the process by which green plants make glucose.",
    "question": "Which process do green plants use to make glucose?",
    "options": [
      "Respiration",
      "Digestion",
      "Photosynthesis",
      "Transpiration"
    ],
    "answer": 2,
    "explanation": "Photosynthesis uses light energy to make glucose from carbon dioxide and water."
  },
  {
    "id": "bio-ecosystem",
    "grade": 8,
    "subject": "Biology",
    "topic": "Ecosystems",
    "difficulty": "Easy",
    "objective": "Describe an ecosystem as interactions between organisms and their environment.",
    "question": "What is an ecosystem?",
    "options": [
      "Only the animals in an area",
      "A place with no living things",
      "Living organisms interacting with each other and their environment",
      "Only the plants in a habitat"
    ],
    "answer": 2,
    "explanation": "An ecosystem includes a community of organisms and the non-living parts of their environment, interacting together."
  },
  {
    "id": "bio-foodchain",
    "grade": 8,
    "subject": "Biology",
    "topic": "Ecosystems",
    "difficulty": "Medium",
    "objective": "Interpret the direction of energy transfer in a simple food chain.",
    "question": "In the food chain grass → rabbit → fox, which organism is the primary consumer?",
    "options": [
      "Grass",
      "Rabbit",
      "Fox",
      "All three"
    ],
    "answer": 1,
    "explanation": "The rabbit eats the producer (grass), so it is the primary consumer."
  },
  {
    "id": "bio-producer",
    "grade": 8,
    "subject": "Biology",
    "topic": "Ecosystems",
    "difficulty": "Easy",
    "objective": "Identify producers by their role in making organic food.",
    "question": "Which organism is a producer in a pond ecosystem?",
    "options": [
      "A small fish",
      "A frog",
      "Algae",
      "A water beetle"
    ],
    "answer": 2,
    "explanation": "Algae photosynthesise and make their own organic food, so they are producers."
  },
  {
    "id": "chem-symbol",
    "grade": 8,
    "subject": "Chemistry",
    "topic": "Elements and symbols",
    "difficulty": "Easy",
    "objective": "Recognise the chemical symbol for oxygen.",
    "question": "What is the chemical symbol for the element oxygen?",
    "options": [
      "Ox",
      "O",
      "Og",
      "O₂ only"
    ],
    "answer": 1,
    "explanation": "The chemical symbol for the element oxygen is O. Oxygen gas commonly exists as O₂ molecules."
  },
  {
    "id": "chem-liquid",
    "grade": 8,
    "subject": "Chemistry",
    "topic": "States of matter",
    "difficulty": "Easy",
    "objective": "Compare the shape and volume of solids, liquids and gases.",
    "question": "Which state of matter has a fixed volume but no fixed shape?",
    "options": [
      "Solid",
      "Liquid",
      "Gas",
      "All states"
    ],
    "answer": 1,
    "explanation": "A liquid has a fixed volume but takes the shape of its container."
  },
  {
    "id": "chem-particles",
    "grade": 8,
    "subject": "Chemistry",
    "topic": "Particle model",
    "difficulty": "Medium",
    "objective": "Describe particle arrangement in a solid.",
    "question": "How are particles arranged in a solid?",
    "options": [
      "Far apart and moving freely",
      "Close together in fixed positions, vibrating",
      "Close together and flowing past one another",
      "They have no movement at all"
    ],
    "answer": 1,
    "explanation": "Particles in a solid are close together in fixed positions. They vibrate about these positions."
  },
  {
    "id": "chem-change",
    "grade": 8,
    "subject": "Chemistry",
    "topic": "Physical changes",
    "difficulty": "Medium",
    "objective": "Recognise melting as a change of state.",
    "question": "What happens when pure ice melts at normal atmospheric pressure?",
    "options": [
      "It changes from solid to liquid",
      "It changes from liquid to gas",
      "It becomes a new element",
      "Its particles disappear"
    ],
    "answer": 0,
    "explanation": "Melting is the change of state from solid to liquid. The substance remains water."
  },
  {
    "id": "chem-mixture",
    "grade": 8,
    "subject": "Chemistry",
    "topic": "Mixtures and separation",
    "difficulty": "Medium",
    "objective": "Choose a suitable method to separate an insoluble solid from a liquid.",
    "question": "Which method is best for separating sand from water?",
    "options": [
      "Filtration",
      "Distillation",
      "Chromatography",
      "Evaporation of the sand"
    ],
    "answer": 0,
    "explanation": "Filtration traps the insoluble sand in the filter paper while water passes through."
  }
];
  if (typeof module !== "undefined" && module.exports) module.exports = questions;
  if (root) root.questionBank = questions;
})(typeof window !== "undefined" ? window : globalThis);
