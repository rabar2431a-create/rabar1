const questions = window.questionBank;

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
let responses=[];

function startQuiz(){
  const selected=topicSelect.value;
  quizQuestions=questions.filter(q=>selected==="all"||q.subject===selected);
  currentIndex=0;score=0;answered=false;responses=[];
  questionCount.textContent=quizQuestions.length;
  quizContent.classList.remove("hidden");
  results.classList.add("hidden");
  renderQuestion();
}

function renderQuestion(){
  const q=quizQuestions[currentIndex];
  answered=false;
  questionTopic.textContent=`GRADE ${q.grade} · ${q.subject.toUpperCase()} · ${q.topic} · ${q.difficulty}`;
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
  responses.push({question:q,selectedIndex});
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
  const reviewList=document.querySelector("#review-list");
  reviewList.replaceChildren();
  const incorrect=responses.filter(response=>response.selectedIndex!==response.question.answer);
  const reviewHeading=document.querySelector("#review-heading");
  reviewHeading.textContent=incorrect.length?"Review your incorrect answers":"Perfect score — nothing to review!";
  incorrect.forEach(({question,selectedIndex})=>{
    const item=document.createElement("li");
    const prompt=document.createElement("strong");
    prompt.textContent=question.question;
    const chosen=document.createElement("p");
    chosen.textContent="Your answer: "+question.options[selectedIndex];
    const correct=document.createElement("p");
    correct.textContent="Correct answer: "+question.options[question.answer];
    const explanation=document.createElement("p");
    explanation.textContent=question.explanation;
    item.append(prompt,chosen,correct,explanation);
    reviewList.appendChild(item);
  });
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
