import Code from "./Code";
import Welcome from "./Welcome";

const CondtComp = () => {
    let msg;                 // Element Variable
    const display = false;
    if(display){
        msg =<h1>This is msg1</h1>
    }
    else {
        msg =  <h1>This is msg2</h1>
    }
    return msg;
}
// const CondtComp = () => {
//     const display = true;
//     return (
//         display ? <Code /> : <Welcome />);
// }
export default CondtComp;