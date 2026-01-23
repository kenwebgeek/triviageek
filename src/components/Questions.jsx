import { useEffect, useRef, useState } from "react";
import Question from "./Question.jsx";

const Questions = ({ category, onQuestionsLoaded }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const lastFetchedCategory = useRef(null);
  const isCategorySelected = category !== "";

  useEffect(() => {
    // Prevent duplicate fetches
    if (category === '' || lastFetchedCategory.current === category) return;
    lastFetchedCategory.current = category;

    (async () => {
      const questionsRes = await fetch(
        `https://opentdb.com/api.php?amount=20&category=${ category }&difficulty=medium&type=multiple`
      );
      const questionsJson = await questionsRes.json();
      const triviaQuestions = questionsJson?.results;
      const loadedQuestions = Array.isArray(triviaQuestions) ? triviaQuestions : [];
      setQuestions(loadedQuestions);
      setCurrentQuestionIndex(0); // Reset to the first question when new questions are fetched

      // Notify parent component that questions are loaded
      if (onQuestionsLoaded) {
        onQuestionsLoaded(loadedQuestions.length > 0);
      }
      console.log(triviaQuestions);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, onQuestionsLoaded]);

  const handlePrevious = () => {
    setCurrentQuestionIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1));
  };

  // Get the current question
  const currentQuestion = questions[currentQuestionIndex];

  // Prepare shuffled answers for the current question
  const getShuffledAnswers = (question) => {
    if (!question) return [];
    const allAnswers = [ ...question.incorrect_answers, question.correct_answer ];
    return allAnswers
      .map(value => ({ value, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);
  };

  return (
   <>
     {isCategorySelected && questions.length > 0 &&
       <form className="py-6">
         <span className="py-2">
           Question {currentQuestionIndex + 1} of {questions.length}
         </span>

         <Question
           key={currentQuestionIndex}
           index={currentQuestionIndex}
           question={currentQuestion}
           shuffledAnswers={getShuffledAnswers(currentQuestion)}
         />

         <div className="flex justify-between items-center gap-4">
           <button
             type="button"
             onClick={handlePrevious}
             disabled={currentQuestionIndex === 0}
             className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
           >
             Previous
           </button>
           <button
             type="button"
             onClick={handleNext}
             disabled={currentQuestionIndex === questions.length - 1}
             className="px-4 py-2 bg-green-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
           >
             Next
           </button>
         </div>
       </form>
     }
   </>
  );
}

export default Questions;