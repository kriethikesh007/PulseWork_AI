import { useEffect, useState } from "react";

function Products() {
    let [prod, setProduct] = useState([])
    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((data) => {
                return data.json();
            })
            .then((res) => {
                setProduct(res.products);
                console.log(res);
            })
            .catch((error) => {
                console.log(error);
            })
    }, [])

    return (
        <>
            <h1>Products</h1>
            <div className="parent">
                {
                    prod.map((ele, idx, arr) => {
                        return (
                            <>
                                <div className='pro_parent'>

                                    <h2>{ele.title}</h2>
                                    <img src={ele.images[0]} alt=""></img>
                                    <h2>Rating : {ele.rating}/5</h2><br></br>
                                    <p><b>Description :</b> {ele.description}</p><br></br>
                                    <p><b>Category :</b> {ele.category}</p><br></br>
                                    <p><b>price : </b>{ele.price}$</p>

                                </div>
                            </>
                        )
                    })
                }
            </div>
        </>

    )
}

export default Products;