import Quiz from "./quiz.js";
import Question from "./questions.js";

const categoryMenu = document.querySelector("#categoryMenu");
const difficultyOptions = document.querySelector("#difficultyOptions");
const questionsNumber = document.querySelector("#questionsNumber");
const startQuiz = document.querySelector("#startQuiz");
const form = document.querySelector("#quizOptions");
const myRow = document.querySelector("#myRow");

// console.log(categoryMenu);
// console.log(difficultyOptions);
// console.log(questionsNumber);
// console.log(startQuiz);

export let allQuestion = [];
export let myQuiz;

startQuiz.addEventListener("click", async function () {
  //   console.log(categoryMenu.value);
  //   console.log(difficultyOptions.value);
  //   console.log(questionsNumber.value);

  myQuiz = new Quiz(
    categoryMenu.value,
    difficultyOptions.value,
    questionsNumber.value
  );
  //   console.log(myQuiz.getUrl());
  //   console.log(myQuiz.getData());

  allQuestion = await myQuiz.getData();

  console.log(allQuestion);

  form.classList.replace("d-flex", "d-none");

  let firstQuetion = new Question(0);

  firstQuetion.display();
});
