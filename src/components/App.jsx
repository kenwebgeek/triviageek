import { useState } from "react";
import Categories from "./Categories.jsx";
import Questions from "./Questions.jsx";

const App = () => {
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
      setShowCategories(false);
    }
  };

  const toggleCategories = () => {
    setShowCategories(!showCategories);
  };

  return (
    <>
      {!showCategories && questionsLoaded && (
        <button
          onClick={toggleCategories}
          className="mb-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Change Category
        </button>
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