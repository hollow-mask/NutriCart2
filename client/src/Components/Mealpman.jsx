import { Meal } from "./Meal"

export const Mealplan = (props) => {
    const { plan_price, meals } = props.mealPlan;
    meals.sort((a, b) => b.score - a.score ); 
    console.log(plan_price);
    console.log(props.getMealPlan);
    return <>
        {props.getMealPlan &&
            <>
            <div className="mealplan-container">
               
                <div className="meal-list">
                    
                    {
                        
                        
                        meals.map(meal => {
                        //console.log(meal);
                        return <Meal {...meal}></Meal>
                    })
                    }
                    
                </div>
            </div></>}

        
        </>

}