import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0)
    const [incrementBy, setincrementBy] = useState(1)

    function increment() {
        setCount(count + incrementBy);
    }
    function decrement() {
        setCount(count - incrementBy);
    }
    function increaseIncrementBy() {
        setincrementBy(incrementBy + 1);
    }
    function decreaseIncrementBy() {
        setincrementBy(incrementBy - 1);

    }
    return (
        <div>
            <h1>Count is : {count}</h1>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>

            <h1>Incrementing By : {incrementBy}</h1>
            <button onClick={increaseIncrementBy}>Increase Increment</button>
            <button onClick={decreaseIncrementBy}>Decrease Increment</button>

        </div>
    );
}
export default Counter;