import { decodeHtml } from "../utils/utils.js";

const Question = ({ index, question, shuffledAnswers }) => {
  return (
    <div className="mb-6" key={index}>
      <span className="block font-bold mb-2">
        {index + 1}: {decodeHtml(question.question)}
      </span>
      <div className="pl-4">
        {shuffledAnswers.map((answer, answerIndex) => (
          <label key={answerIndex} className="block mb-1">
            <input
              type="radio"
              name={`answer-${index}`}
              value={decodeHtml(answer)}
            />
            {" "}{decodeHtml(answer)}
          </label>
        ))}
      </div>
    </div>
  )
}

export default Question;