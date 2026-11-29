function Cards2(props) {
    return (
        <>
            <div id="box2">
                <img src={props.image}></img>
                <h3 class="offer2">Min. {props.offer}% Off</h3>
                <h3 class>{props.name}</h3>
                
            </div>
        </>
    )
}

export default Cards2;

