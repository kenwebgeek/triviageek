import { useState } from "react";
import Categories from "./Categories.jsx";
import Question from "./Questions.jsx";

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [questionsLoaded, setQuestionsLoaded] = useState(false);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    console.log(category);
  }

  const handleQuestionsLoaded= (questions) => {
    setQuestionsLoaded(questions);
  }

  return (
    <>
      <Categories
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />
      <Question
        category={selectedCategory}
        hasQuestions={handleQuestionsLoaded}
      />
    </>
  );
}

export default App;