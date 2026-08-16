import { useState, useRef } from "react";
import { Dropdown } from "./Dropdown";

const UNIT_OPTIONS = ["g", "kg", "oz", "lbs", "cups", "tbsp", "tsp", "ml", "l", "whole"];

export function Recipe({ recipeNumber, data, onChange, onRemove, isRemovable }) {
  // openId tracks which ingredient's unit dropdown is open
  const [openId, setOpenId]           = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });

  // Map of ingredient id → unit button DOM node
  const inputRefs = useRef(new Map());

  // ref callback — stores or cleans up each button by ingredient id
  const setRef = (id) => (el) => {
    if (el) {
      inputRefs.current.set(id, el);
    } else {
      inputRefs.current.delete(id);
    }
  };

  // ─── Dropdown positioning ───────────────────────────────
  const handleUnitClick = (id) => {
    const el = inputRefs.current.get(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setDropdownPos({
      top:   rect.bottom + window.scrollY,
      left:  rect.left   + window.scrollX,
      width: rect.width,
    });
    // toggle: clicking the open one closes it
    setOpenId(prev => prev === id ? null : id);
  };

  const handleSelect = (unit) => {
    // write the selected unit into the correct ingredient then
    // bubble the whole updated recipe up to RecipeForm via onChange
    onChange({
      ...data,
      ingredients: data.ingredients.map(ing =>
        ing.id === openId ? { ...ing, unit } : ing
      )
    });
    setOpenId(null);
  };

  // ─── Field updates ──────────────────────────────────────
  const updateName = (value) => {
    onChange({ ...data, name: value });
  };

  // field is "name" or "quantity" — one handler covers both inputs
  const updateIngredient = (id, field, value) => {
    onChange({
      ...data,
      ingredients: data.ingredients.map(ing =>
        ing.id === id ? { ...ing, [field]: value } : ing
      )
    });
  };

  // ─── Add / remove ingredients ───────────────────────────
  const addIngredient = () => {
    onChange({
      ...data,
      ingredients: [
        ...data.ingredients,
        { id: crypto.randomUUID(), name: "", quantity: "", unit: "" }
      ]
    });
  };

  const removeIngredient = (id) => {
    onChange({
      ...data,
      ingredients: data.ingredients.filter(ing => ing.id !== id)
    });
    if (openId === id) setOpenId(null);
  };

  // ─── Render ─────────────────────────────────────────────
  return (
    <div className="recipe-card">

      {/* Card header: recipe number + optional remove button */}
      <div className="recipe-card-header">
        <span className="recipe-number-badge">Recipe {recipeNumber}</span>
        {isRemovable && (
          <button
            type="button"
            className="remove-recipe-btn"
            onClick={onRemove}
          >
            Remove recipe
          </button>
        )}
      </div>

      {/* Recipe name */}
      <label>Recipe Name</label>
      <input
        className="recipe-name-input"
        placeholder="e.g. Green Goddess Bowl"
        value={data.name}
        onChange={(e) => updateName(e.target.value)}
      />

      {/* Ingredients section */}
      <div className="ingredients-label">
        <label style={{ margin: 0 }}>Ingredients</label>
      </div>

      <div className="ingredient-col-headers">
        <span>Ingredient</span>
        <span>Qty</span>
        <span>Unit</span>
        <span></span>
      </div>

      {data.ingredients.map((ing) => (
        <div key={ing.id} className="ingredient-row">

          <input
            className="ingredient-name-input"
            placeholder="Ingredient"
            value={ing.name}
            onChange={(e) => updateIngredient(ing.id, "name", e.target.value)}
          />

          <input
            className="ingredient-quantity-input"
            placeholder="0"
            type="number"
            min="0"
            value={ing.quantity}
            onChange={(e) => updateIngredient(ing.id, "quantity", e.target.value)}
          />

          <button
            type="button"
            className={`unit-trigger ${ing.unit ? "has-value" : ""}`}
            ref={setRef(ing.id)}
            onClick={() => handleUnitClick(ing.id)}
          >
            {ing.unit || "Unit ▾"}
          </button>

          {data.ingredients.length > 1 && (
            <button
              type="button"
              className="remove-btn"
              onClick={() => removeIngredient(ing.id)}
            >
              ✕
            </button>
          )}

        </div>
      ))}

      <button
        type="button"
        className="add-ingredient-btn"
        onClick={addIngredient}
      >
        Add Ingredient
      </button>

      {/* One dropdown per Recipe — repositions to whichever unit button is open */}
      <Dropdown
        options={UNIT_OPTIONS}
        position={dropdownPos}
        isOpen={openId !== null}
        onSelect={handleSelect}
        onClose={() => setOpenId(null)}
      />

    </div>
  );
}
