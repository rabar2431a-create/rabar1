const questions = [
  {topic:"Physics",question:"What is the SI unit of speed?",options:["Metre","Metre per second","Second","Kilogram"],answer:1,explanation:"Speed is distance travelled per unit time, so its SI unit is metres per second (m/s)."},
  {topic:"Physics",question:"A cyclist travels 120 metres in 10 seconds. What is the average speed?",options:["12 m/s","10 m/s","1200 m/s","0.12 m/s"],answer:0,explanation:"Average speed = distance ÷ time = 120 ÷ 10 = 12 m/s."},
  {topic:"Physics",question:"Which force pulls objects towards the centre of Earth?",options:["Friction","Magnetism","Gravity","Air resistance"],answer:2,explanation:"Gravity is the attractive force between objects with mass. Earth's gravity pulls objects towards its centre."},
  {topic:"Biology",question:"Which cell structure controls most cell activities?",options:["Cell membrane","Nucleus","Cytoplasm","Cell wall"],answer:1,explanation:"The nucleus contains genetic material and controls many of the cell's activities."},
  {topic:"Biology",question:"Which process do green plants use to make glucose?",options:["Respiration","Digestion","Photosynthesis","Transpiration"],answer:2,explanation:"Photosynthesis uses light energy to make glucose from carbon dioxide and water."},
  {topic:"Biology",question:"What is an ecosystem?",options:["Only the animals in an area","A place with no living things","Living organisms interacting with each other and their environment","Only the plants in a habitat"],answer:2,explanation:"An ecosystem includes a community of organisms and the non-living parts of their environment, interacting together."},
  {topic:"Chemistry",question:"What is the chemical symbol for oxygen?",options:["Ox","O","Og","O₂ only"],answer:1,explanation:"The chemical symbol for the element oxygen is O. Oxygen gas commonly exists as O₂ molecules."},
  {topic:"Chemistry",question:"Which state of matter has a fixed volume but no fixed shape?",options:["Solid","Liquid","Gas","All states"],answer:1,explanation:"A liquid has a fixed volume but takes the shape of its container."}
];

const topicSelect=document.querySelector("#topic-select");
const questionCount=document.querySelector("#question-count");
const questionText=document.querySelector("#question-text");
const questionTopic=document.querySelector("#question-topic");
const answerOptions=document.querySelector("#answer-options");
const feedback=document.querySelector("#feedback");
const nextButton=document.querySelector("#next-button");
const progressLabel=document.querySelector("#progress-label");
const progressPercent=document.querySelector("#progress-percent");
const progressBar=document.querySelector("#progress-bar");
const quizContent=document.querySelector("#quiz-content");
const results=document.querySelector("#results");
const finalScore=document.querySelector("#final-score");
const resultMessage=document.querySelector("#result-message");
const restartButton=document.querySelector("#restart-button");

let quizQuestions=[];
let currentIndex=0;
let score=0;
let answered=false;

function startQuiz(){
  const selected=topicSelect.value;
  quizQuestions=questions.filter(q=>selected==="all"||q.topic===selected);
  currentIndex=0;score=0;answered=false;
  questionCount.textContent=quizQuestions.length;
  quizContent.classList.remove("hidden");
  results.classList.add("hidden");
  renderQuestion();
}

function renderQuestion(){
  const q=quizQuestions[currentIndex];
  answered=false;
  questionTopic.textContent=q.topic.toUpperCase();
  questionText.textContent=q.question;
  answerOptions.innerHTML="";
  feedback.textContent="";
  feedback.className="feedback";
  nextButton.disabled=true;
  nextButton.textContent=currentIndex===quizQuestions.length-1?"See my result →":"Next question →";
  progressLabel.textContent=`Question ${currentIndex+1} of ${quizQuestions.length}`;
  const percent=Math.round((currentIndex/quizQuestions.length)*100);
  progressPercent.textContent=`${percent}%`;
  progressBar.style.width=`${percent}%`;

  q.options.forEach((option,index)=>{
    const button=document.createElement("button");
    button.className="answer-button";
    button.type="button";
    button.textContent=`${String.fromCharCode(65+index)}. ${option}`;
    button.addEventListener("click",()=>chooseAnswer(index));
    answerOptions.appendChild(button);
  });
}

function chooseAnswer(selectedIndex){
  if(answered)return;
  answered=true;
  const q=quizQuestions[currentIndex];
  const buttons=[...answerOptions.querySelectorAll("button")];
  buttons.forEach((button,index)=>{
    button.disabled=true;
    if(index===q.answer)button.classList.add("correct");
    else if(index===selectedIndex)button.classList.add("incorrect");
  });
  if(selectedIndex===q.answer){
    score++;
    feedback.textContent=`Correct! ${q.explanation}`;
    feedback.classList.add("good");
  }else{
    feedback.textContent=`Not quite. ${q.explanation}`;
    feedback.classList.add("bad");
  }
  nextButton.disabled=false;
}

function showResults(){
  quizContent.classList.add("hidden");
  results.classList.remove("hidden");
  finalScore.textContent=`${score} / ${quizQuestions.length}`;
  const percentage=Math.round((score/quizQuestions.length)*100);
  resultMessage.textContent=percentage===100?"Excellent work! You answered every question correctly.":percentage>=70?"Great effort! Review the explanations and keep practising.":percentage>=40?"Good start. Revisit the topics and try again.":"Keep learning. Every attempt helps you improve.";
  progressLabel.textContent="Quiz completed";
  progressPercent.textContent="100%";
  progressBar.style.width="100%";
}

nextButton.addEventListener("click",()=>{
  if(!answered)return;
  if(currentIndex<quizQuestions.length-1){currentIndex++;renderQuestion();}
  else showResults();
});
topicSelect.addEventListener("change",startQuiz);
restartButton.addEventListener("click",startQuiz);
startQuiz();