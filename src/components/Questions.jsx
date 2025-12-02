import { useEffect, useState } from "react";
import Question from "./Question.jsx";

const Questions = ({ category }) => {
  const [questions, setQuestions] = useState([]);
  const isCategorySelected = category !== "";

  useEffect(() => {
    (async () => {
      if (!isCategorySelected) return;

      const questionsRes = await fetch(
        `https://opentdb.com/api.php?amount=20&category=${ category }&difficulty=medium&type=multiple`
      );
      const questionsJson = await questionsRes.json();
      const triviaQuestions = questionsJson?.results;
      setQuestions(Array.isArray(triviaQuestions) ? triviaQuestions : []);
      console.log(triviaQuestions);
    })();
  }, [category, isCategorySelected]);

  return (
   <>
     {isCategorySelected &&
       <div className="py-4">
         <div className="py-2">
           <form>
             {questions.map((question, index) => {
               // Combine and shuffle answers
               const allAnswers = [ ...question.incorrect_answers, question.correct_answer ];
               // Shuffle answers
               const shuffledAnswers = allAnswers
                 .map(value => ({ value, sort: Math.random() }))
                 .sort((a, b) => a.sort - b.sort)
                 .map(({ value }) => value);

               return (
                 <Question
                   key={index}
                   index={index}
                   question={question}
                   shuffledAnswers={shuffledAnswers}
                 />
               );
             })}
           </form>
         </div>
       </div>
     }
   </>
  );
}

export default Questions;