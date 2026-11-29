import { useEffect, useState } from "react";

function Gallery() {
    let [imgs, setImages] = useState([])
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/photos?_limit=100")
            .then((data) => {
                return data.json();
            })
            .then((res) => {
                setImages(res);
                console.log(res);
            })
            .catch((error) => {
                console.log(error);
            })
    }, [])
    return (
        <>
            <h1>Gallery</h1>
            <div className="parent">
                {
                    imgs.map((ele, idx, arr) => {
                        return (
                            <>
                                <div className='gallery_parent'>

                                    <h2>{ele.title}</h2>
                                    <img src={ele.url} alt=""></img>
                                </div>
                            </>
                        )
                    })
                }
            </div>
        </>
    )
}
export default Gallery;