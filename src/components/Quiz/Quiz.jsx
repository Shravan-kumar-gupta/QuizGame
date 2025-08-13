import React, { use, useState, useRef } from "react";
import "./Quiz.css";
import data from "../../assets/data";
const Quiz = () => {
  let [index, setIndex] = useState(0);
  let [question, setQuestion] = useState(data[index]);
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);
  let [result, setResult] = useState(false);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);

  let optionArray = [option1, option2, option3, option4];

  const checkAnswer = (el, answer) => {
    if (lock == false) {
      if (question.ans === answer) {
        el.target.classList.add("correct");
        setLock(true);
        setScore((prev) => prev + 1);
        el.target.children[0].innerHTML ="<i class='fa-solid fa-circle-check'></i>";
      } else {
        el.target.classList.add("wrong");
        el.target.children[0].innerHTML ="<i class='fa-solid fa-circle-xmark'></i>";
        setLock(true);
        optionArray[question.ans - 1].current.classList.add("correct");
        optionArray[question.ans - 1].current.children[0].innerHTML ="<i class='fa-solid fa-circle-check'></i>";
      }
    }
  };

  const next = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true);
        return 0;
      }
      setIndex(++index);
      setQuestion(data[index]);
      setLock(false);
      optionArray.map((option) => {
        option.current.classList.remove("wrong");
        option.current.children[0].innerHTML = "";
        option.current.classList.remove("correct");
        option.current.children[0].innerHTML = "";
        return null;
      });
    }
  };

  const resetQuiz = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);
  };
  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />
      {result ? (
        <>
          <h2 className="result-anime">
            You Scored {score} out of {data.length}
          </h2>
          <button onClick={resetQuiz}>Reset</button>
        </>
      ) : (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>
          <ul>
            
            <li ref={option1} onClick={(element) => checkAnswer(element, 1)}>
              {question.option1} <span className="circle "></span>
            </li>
            <li ref={option2} onClick={(element) => checkAnswer(element, 2)}>
              {question.option2} <span className="circle "></span>
            </li>
            <li ref={option3} onClick={(element) => checkAnswer(element, 3)}>
              {question.option3}<span className="circle "></span>
            </li>
            <li ref={option4} onClick={(element) => checkAnswer(element, 4)}>
              {question.option4}<span className="circle "></span>
            </li>
          </ul>
          <button onClick={() => next()}>Next</button>
          <div className="index">
            {index + 1} of {data.length} question
          </div>
        </>
      )}
    </div>
  );
};

export default Quiz;
