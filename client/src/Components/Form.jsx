import { useState, useEffect } from "react";
import { useFetch } from "../Hooks/useFetch.js";
import { Mealplan } from "./Mealpman.jsx";
export const Form = () => {

    const [mpForm, setMpForm] = useState({
        "budget": '',
        "diet": []
    }
    );

    const [getMealPlan, setGetMealPlan] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [mealPlan, setMealPlan] = useState(null);
    const [mealPlanUrl, setMealPlanUrl] = useState(null);
    const [clicked, setClick] = useState("");
    const [lowfatclick, setlowFatClick] = useState(0);
    const [lowcarbclick, setlowCarbClick] = useState(0);
    const [highproteinClick, sethighProteinClick] = useState(0);
    const [vegetarianClick, setvegetarianClick] = useState(0);

    const handleClickLf = (e) => {

        {
            if (!lowfatclick) {
                setMpForm(prevForm => ({
                    ...prevForm,                         // keep everything else in the object
                    diet: [...prevForm.diet, e.target.textContent]   // append "vegan" to the diet array
                }));
                setlowFatClick(1);
                let dietButton = document.querySelector("#low-fat");
                dietButton.style.backgroundColor = "darkgreen";
            }
            else {
                const newArray = mpForm.diet.filter(item => item !== e.target.textContent);
                setMpForm(prevForm => ({
                    ...prevForm,                         // keep everything else in the object
                    diet: newArray   // assign to ne warray with out filtered diet preference
                }));
                setlowFatClick(0);
                let dietButton = document.querySelector("#low-fat");
                dietButton.style.backgroundColor = "green";
            }
        }
    } 

    const handleClickLc = (e) => {

        {
            if (!lowcarbclick) {
                setMpForm(prevForm => ({
                    ...prevForm,                         // keep everything else in the object
                    diet: [...prevForm.diet, e.target.textContent]   // append "vegan" to the diet array
                }));
                setlowCarbClick(1);
                let dietButton = document.querySelector("#low-carb");
                dietButton.style.backgroundColor = "darkgreen";
            }
            else {
                const newArray = mpForm.diet.filter(item => item !== e.target.textContent);
                setMpForm(prevForm => ({
                    ...prevForm,                         // keep everything else in the object
                    diet: newArray   // assign to ne warray with out filtered diet preference
                }));
                setlowCarbClick(0);
                let dietButton = document.querySelector("#low-carb");
                dietButton.style.backgroundColor = "green";
            }
        }
    }
    

    const handleClickHp = (e) => {

        {
            if (!highproteinClick) {
                setMpForm(prevForm => ({
                    ...prevForm,                         // keep everything else in the object
                    diet: [...prevForm.diet, e.target.textContent]   // append "vegan" to the diet array
                }));
                sethighProteinClick(1);
                let dietButton = document.querySelector("#high-protein");
                dietButton.style.backgroundColor = "darkgreen";
            }
            else {
                const newArray = mpForm.diet.filter(item => item !== e.target.textContent);
                setMpForm(prevForm => ({
                    ...prevForm,                         // keep everything else in the object
                    diet: newArray   // assign to ne warray with out filtered diet preference
                }));
                sethighProteinClick(0);
                let dietButton = document.querySelector("#high-protein");
                dietButton.style.backgroundColor = "green";
            }
        }
    }
    
    const handleClickV = (e) => {

        {
            if (!vegetarianClick) {
                setMpForm(prevForm => ({
                    ...prevForm,                         // keep everything else in the object
                    diet: [...prevForm.diet, e.target.textContent]   // append "vegan" to the diet array
                }));
                setvegetarianClick(1);
                let dietButton = document.querySelector("#vegetarian");
                dietButton.style.backgroundColor = "darkgreen";
            }
            else {
                const newArray = mpForm.diet.filter(item => item !== e.target.textContent);
                setMpForm(prevForm => ({
                    ...prevForm,                         // keep everything else in the object
                    diet: newArray   // assign to new array with out filtered diet preference
                }));
                setvegetarianClick(0);
                let dietButton = document.querySelector("#vegetarian");
                dietButton.style.backgroundColor = "green";
            }
        }
    }

    const handleChange = (e) => {
        setMpForm({ ...mpForm, [e.target.id]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = new URL('http://127.0.0.1:5000/mealplan');
        const params = url.searchParams;
        params.append("lowfat", 0);
        params.append("lowcarb", 0);
        params.append("highprotein", 0);
        params.append("vegetarian", 0);
        params.append("budget", mpForm.budget)
        if (!mpForm.diet) {
            
        }
        else {
            for (const dp of mpForm.diet) {
                if (dp === "low fat") {
                    params.set("lowfat", 1);
                }
                else if (dp === "low carb") {
                    params.set("lowcarb", 1);
                }
                else if (dp === "high protein") {
                    params.set("highprotein", 1);
                }
                else if (dp === "vegetarian"){
                    params.set("vegetarian", 1);
                }
            }
        }

        const getUrl = url.toString();
        setMealPlanUrl(getUrl);
        setGetMealPlan(true);

        
    }


    useEffect(() => { 
        const fetchData = async () => {
            if (!mealPlanUrl) return;

            setLoading(true);
            setError(false);

            try {
                const resp = await fetch(mealPlanUrl);
                if (!resp.ok) throw new Error("Response not ok");
                const data = await resp.json();
                setMealPlan(data);
            } catch (err) {
                console.error("Fetch error:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    },[mealPlanUrl])

    

    return <>
        
    { getMealPlan ||
        <form onSubmit={handleSubmit}>
            <div className="form-div">
                <p className="title">Nutricart</p>
                <h3>smart meal planner</h3>
                <input required onChange={handleChange} id ="budget" placeholder="Enter Meal plan Budget" className="budget-input"></input>
                <div className="diet-choice-div">
                    <div name="diet" id="low-fat" className="diet-btn" onClick={handleClickLf}>low fat</div>
                    <div name="diet" id="low-carb" className="diet-btn" onClick={handleClickLc}>low carb</div>
                    <div name="diet" id="high-protein" className="diet-btn" onClick={handleClickHp}>high protein</div>
                    <div name="diet" id="vegetarian" className="diet-btn" onClick={handleClickV}>vegetarian</div>
                </div>
                <button className="submit-btn" type="submit">Get Meal Plan</button>
            </div>
        </form>
        }
        {loading || console.log(mealPlan)}
        {loading && <h1>Getting Your meal plan</h1>}
        {getMealPlan && mealPlan && <><h1 className="mealplan-title">Generated {mealPlan.meals.length} Meals</h1> <div className="mealplan-content"><Mealplan getMealPlan={getMealPlan} mealPlan={mealPlan}></Mealplan></div></>}
    </>
}


