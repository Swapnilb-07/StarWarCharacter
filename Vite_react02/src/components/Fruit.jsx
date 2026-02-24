

const Fruit = ({ name, price,soldout }) => {
    return (
        <>  
        <li>{name} {soldout ? "soldout" : `Rs. ${price} per kg` } </li>
        {/* {price > 20 ? <li>{name} {price}</li> : ""} */}
        </>
    );
}
export default Fruit;
