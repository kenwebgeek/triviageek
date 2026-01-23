import { useState } from "react";
import Categories from "./Categories.jsx";
import Questions from "./Questions.jsx";

const App = ({ onQuestionsLoaded }) => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [questionsLoaded, setQuestionsLoaded] = useState(false);
  const [showCategories, setShowCategories] = useState(true);
  const isCategorySelected = selectedCategory !== "";

  const handleCategoryChange = category => {
    setSelectedCategory(category);
    console.log(category);
  };

  const handleQuestionsLoaded = (loaded) => {
    setQuestionsLoaded(loaded);
    if (loaded) {
      onQuestionsLoaded(loaded);
      setShowCategories(false);
    }
  };

  const toggleCategories = () => {
    setShowCategories(!showCategories);
  };

  return (
    <>
      {!showCategories && questionsLoaded && (
        <div className="flex justify-end mb-3">
          <button
            onClick={toggleCategories}
            className="mb-4 pl-4 text-sm text-blue-500 hover:underline hover:cursor-pointer"
          >
            Change Category
          </button>
        </div>
      )}

      {showCategories && (
        <Categories
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
      )}

      {isCategorySelected ? (
        <Questions
          category={selectedCategory}
          onQuestionsLoaded={handleQuestionsLoaded}
        />
      ) : (
        <h2 className="mt-6">Please select a category to begin playing.</h2>
      )}
    </>
  );
};

export default App;