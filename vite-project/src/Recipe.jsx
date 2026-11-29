import React, { useEffect, useState } from 'react'

function Recipe() {
    let [food, setFood] = useState([])
    useEffect(() => {
        fetch("https://dummyjson.com/recipes")
            .then((data) => {
                return data.json()

            })
            .then((res) => {
                console.log(res.recipes)
                setFood(res.recipes)
            })
            .catch((err) => {
                console.log(err)

            })
    }, [])

    console.log(food)
    return (
        <>
            <h1>Recipe</h1>
            <div className='parent'>
                {
                    food.map((ele, ind, arr) => {
                        return (
                            <>
                                <div className='food_box'>

                                    <h2>{ele.name}</h2>
                                    <img src={ele.image} alt=""></img>
                                    <h2>Rating : {ele.rating}/5</h2><br></br>
                                    <p><b>Ingredients :</b> {ele.ingredients}</p><br></br>
                                    <p><b>Instructions :</b> {ele.instructions}</p><br></br>
                                    <p><b>Preperation Time : </b>{ele.prepTimeMinutes} Minutes</p>

                                </div>
                            </>
                        )
                    })
                }
            </div>
        </>
    )
}
export default Recipe;