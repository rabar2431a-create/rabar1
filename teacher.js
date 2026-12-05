"use strict";
const MAX_QUESTION_BANK_SIZE = 500;
const MAX_IMPORT_BYTES = 1_000_000;
let bank = Array.isArray(window.questionBank) ? [...window.questionBank] : [];
const form = document.querySelector("#question-form");
const status = document.querySelector("#editor-status");
const count = document.querySelector("#bank-count");
const downloadButton = document.querySelector("#download-bank");
const importInput = document.querySelector("#import-bank");
const bankList = document.querySelector("#bank-list");

function showStatus(message, kind="") {
  status.textContent = message;
  status.className = "feedback" + (kind ? " " + kind : "");
}
function updateCount() {
  count.textContent = bank.length + (bank.length === 1 ? " question loaded" : " questions loaded");
  bankList.replaceChildren();
  bank.forEach((question, index) => {
    const item = document.createElement("li");
    const details = document.createElement("span");
    details.textContent = question.id + " — " + question.subject + ": " + question.topic + " — " + question.question;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-question";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove question " + question.id);
    remove.addEventListener("click", () => {
      bank.splice(index, 1);
      updateCount();
      showStatus("Question removed from this browser's bank. Download JSON to save the change.", "good");
    });
    item.append(details, remove);
    bankList.appendChild(item);
  });
  if (!bank.length) {
    const empty = document.createElement("li");
    empty.textContent = "No questions in the bank. Add a question or import a JSON file.";
    bankList.appendChild(empty);
  }
}
function validQuestion(q) {
  return q && typeof q.id === "string" && q.id.trim() &&
    Number.isInteger(Number(q.grade)) && Number(q.grade) >= 1 && Number(q.grade) <= 13 &&
    ["Physics","Biology","Chemistry"].includes(q.subject) &&
    typeof q.topic === "string" && q.topic.trim() &&
    ["Easy","Medium","Hard"].includes(q.difficulty) &&
    typeof q.objective === "string" && q.objective.trim() &&
    typeof q.question === "string" && q.question.trim() &&
    Array.isArray(q.options) && q.options.length === 4 &&
    q.options.every(option => typeof option === "string" && option.trim()) &&
    new Set(q.options).size === 4 &&
    Number.isInteger(Number(q.answer)) && Number(q.answer) >= 0 && Number(q.answer) <= 3 &&
    typeof q.explanation === "string" && q.explanation.trim().length >= 10;
}
function normalized(q) {
  return {...q, grade:Number(q.grade), answer:Number(q.answer)};
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const q = normalized({
    id:String(data.get("id")).trim(), grade:data.get("grade"), subject:data.get("subject"),
    topic:String(data.get("topic")).trim(), difficulty:data.get("difficulty"),
    objective:String(data.get("objective")).trim(), question:String(data.get("question")).trim(),
    options:[0,1,2,3].map(i=>String(data.get("option"+i)).trim()),
    answer:data.get("answer"), explanation:String(data.get("explanation")).trim()
  });
  if (!validQuestion(q)) return showStatus("Please complete every field. Options must be different and the explanation must contain at least 10 characters.","bad");
  if (bank.length >= MAX_QUESTION_BANK_SIZE) return showStatus("The question bank limit is 500 questions. Export your bank and create a separate bank for more questions.","bad");
  if (bank.some(existing=>existing.id===q.id)) return showStatus("That question ID already exists. Choose a unique ID.","bad");
  bank.push(q);
  updateCount();
  form.reset();
  form.elements.grade.value="8";
  showStatus("Question added to this browser's question bank. Download JSON to save your work.","good");
});
downloadButton.addEventListener("click",()=>{
  const blob = new Blob([JSON.stringify(bank,null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href=url;link.download="science-quiz-questions.json";
  document.body.appendChild(link);link.click();link.remove();
  URL.revokeObjectURL(url);
  showStatus("Question bank download started.","good");
});
importInput.addEventListener("change",async()=>{
  const file=importInput.files && importInput.files[0];
  if(!file)return;
  try{
    if(file.size > MAX_IMPORT_BYTES) throw new Error("The JSON file is larger than the 1 MB import limit.");
    const parsed=JSON.parse(await file.text());
    if(!Array.isArray(parsed)||parsed.length>MAX_QUESTION_BANK_SIZE||!parsed.every(validQuestion)){
      throw new Error("The file must contain no more than 500 valid questions.");
    }
    const ids=parsed.map(q=>q.id.trim());
    if(new Set(ids).size!==ids.length)throw new Error("The imported bank contains duplicate question IDs.");
    bank=parsed.map(q=>normalized({...q,id:q.id.trim()}));
    updateCount();
    showStatus("Imported "+bank.length+" questions. Download a backup before leaving this page. To publish them in the student quiz, update questions.js with the reviewed bank.","good");
  }catch(error){showStatus("Import failed: "+error.message,"bad");}
  importInput.value="";
});
updateCount();
