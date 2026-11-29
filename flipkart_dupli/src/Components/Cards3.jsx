function Cards3(props) {
    return (
        <>
            <div id="box3">
                <img src={props.image}></img>
                <h3 class="offer3">Min. {props.offer}% Off</h3>
                <h3 class>{props.name}</h3>
                
            </div>
        </>
    )
}

export default Cards3;

