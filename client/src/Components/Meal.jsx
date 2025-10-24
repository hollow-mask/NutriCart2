import { useState } from "react"

export const Meal = ({calories, name, score, ingredients, price, diet, ingredient_scores, id}) => {
    const [showIngs, setShowIngs] = useState(false); 
    //console.log(calories)
    const showIngList = () => {
        setShowIngs(!showIngs);
    }
    return <>
        <div className="meal-div">
            <h2 className="meal-title">{name}</h2>
            <p class="meal-info">Calories: {calories}</p>
            <p class="meal-info">Nutrients per dollar: {score}</p>
            <p className="meal-info">Price:{price}$</p>
            <div class="ingredient-list">
                <button onClick={showIngList} className="ingredient-btn">Ingredients🥕</button>
                <div className="ingredients">
                    <ul className="ingredients-ul">
                    {showIngs && 
                        
                            ingredients.map((ingredient) => {
                                console.log(ingredient);
                            return <li className="li-item" key={id}>{ingredient} : {ingredient_scores[ingredient]}</li>
                        })
                        
                    }
                    </ul>
                </div>
            </div>
        </div>
    </>
}