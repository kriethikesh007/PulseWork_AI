function Cards1(props) {
    return (
        <>
            <div id="box1">
                <img src={props.image}></img>
                <h3>{props.name}</h3>
                <h3 class="price_1">From ${props.price}</h3>
            </div>
        </>
    )
}

export default Cards1;