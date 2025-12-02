import { useEffect, useState } from "react";

function Categories({ selectedCategory, onCategoryChange }) {
  const [categories, setCategories] = useState([]);

  async function fetchCategories() {
    const categoriesRes = await fetch('https://opentdb.com/api_category.php');
    const categoriesJson = await categoriesRes.json();
    const triviaCategories = categoriesJson?.trivia_categories;
    setCategories(triviaCategories);
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      {categories && <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col"
      >
        <label htmlFor="" className="mb-1">Category</label>
        <select
          onChange={(e) => onCategoryChange(e.target.value)}
          value={selectedCategory}
          name="category-type"
          className="rounded-md"
        >
          <option value="" disabled>Select a trivia category</option>
          {categories.map((triviaCategory) => (
            <option key={triviaCategory.id} value={triviaCategory.id}>
              {triviaCategory.name}
            </option>
          ))}
        </select>
      </form>}
    </>
  );
}

export default Categories;