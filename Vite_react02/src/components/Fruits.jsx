import Fruit from "./Fruit";

const Fruits = () => {
    // const fruits = ["Apple", "Mango", "Banana", "Grape"];
    const fruits = [
        { name: "Apple",price:10, soldout:true },
        { name: "Mango",price:20, soldout:false  },
        { name: "Cherry",price:40, soldout:true  },
        { name: "Orange",price:80, soldout:false },
    ];

    return (
        <div>
            <ul>
                {fruits.map((fruit) => (
                    <Fruit key={fruit.name} name={fruit.name} price={fruit.price} soldout={fruit.soldout}/>
                ))}
            </ul>
        </div>
    );
}

export default Fruits;