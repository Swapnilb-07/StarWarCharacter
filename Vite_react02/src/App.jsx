import Hello from "./components/Hello";
import Fruits from "./components/Fruits";
import CondtComp from "./components/CondtComp";
import Message from "./components/Message";
import Counter from "./components/Counter";

function App() {

  return (
    <div className="App">
      <Counter />
    </div>
  );
}

// function App() {
//   const person ={
//     name:"Yash",
//     addr:"HGT",
//     seatNumbers:[1,4,7]
//   }
//   return (
//     <div className="App">
//       <Hello person={person}/>
//     </div>
//   );
// }

// function App() {

//   return (
//     <div className="App">
//       <Hello name="Yash" addr="HGT" emoji="👋"/>
//     </div>
//   );
// }

export default App;
