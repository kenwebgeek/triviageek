import { useState } from "react";
import Categories from "./Categories.jsx";
import Questions from "./Questions.jsx";

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const isCategorySelected = selectedCategory !== "";

  const handleCategoryChange = category => {
    setSelectedCategory(category);
    console.log(category);
  };

  return (
    <>
      <Categories
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />
      {isCategorySelected ? (
        <Questions category={selectedCategory} />
      ) : (
        <h2 className="mt-6">Please select a category to begin playing.</h2>
      )}
    </>
  );
};

export default App;