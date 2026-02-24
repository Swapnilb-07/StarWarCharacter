const Message = () => {
    function handlClick(){
        console.log("! Message displayed !");
    }
    return(
        <div>
            <button onClick={handlClick}>Click me </button>
        </div>
    );
}

export default Message;