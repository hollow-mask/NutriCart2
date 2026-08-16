import { useState } from "react";
import { Recipe } from "./Recipe";
import '../styles/RecipeForm.css'

// helper that builds a fresh blank recipe object
const blankRecipe = () => ({
  id:          crypto.randomUUID(),
  name:        "",
  ingredients: [
    { id: crypto.randomUUID(), name: "", quantity: "", unit: "" }
  ]
});

export function RecipeForm() {
  // recipes is an array of recipe objects — one per Recipe card
  const [recipes, setRecipes] = useState([blankRecipe()]);

  // ─── Recipe list operations ─────────────────────────────

  const addRecipe = () => {
    setRecipes(prev => [...prev, blankRecipe()]);
  };

  const removeRecipe = (id) => {
    setRecipes(prev => prev.filter(r => r.id !== id));
  };

  // called by each Recipe card whenever anything inside it changes.
  // updatedRecipe is the full recipe object with the change already applied.
  const handleRecipeChange = (updatedRecipe) => {
    setRecipes(prev =>
      prev.map(r => r.id === updatedRecipe.id ? updatedRecipe : r)
    );
  };

  // ─── Submit ─────────────────────────────────────────────
  //submit to backend API when logic is ready
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      recipes: recipes.map(({ name, ingredients }) => ({
        name,
        ingredients: ingredients.map(({ name, quantity, unit }) => ({
          name,
          quantity,
          unit
        }))
      }))
    };

    console.log(payload);
    // fetch("your-api-url", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload)
    // });
  };

  // ─── Render ─────────────────────────────────────────────

  return (
    <form id="recipe-form" onSubmit={handleSubmit}>

      <p className="page-title">Kroger Shopping Assistant 🫐</p>
      <p className="page-subtitle">Add one or more recipes and their ingredients. This shopping Assistant will Give you the cheapest and most optimized shopping list and prices.</p>

      {/* Render one Recipe card per recipe in state */}
      {recipes.map((recipe, index) => (
        <Recipe
          key={recipe.id}
          recipeNumber={index + 1}
          data={recipe}
          onChange={handleRecipeChange}
          onRemove={() => removeRecipe(recipe.id)}
          isRemovable={recipes.length > 1}
        />
      ))}

      <button
        type="button"
        className="add-recipe-btn"
        onClick={addRecipe}
      >
        Add Another Recipe
      </button>

      <button type="submit" className="submit-btn">
        Save All Recipes
      </button>

    </form>
  );
}
