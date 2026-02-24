

function Hello({person}) {
    return(
        <div>
            <h1>Hello , Myself {person.name} from {person.addr} {person.seatNumbers} </h1>
        </div>
    );
}

// function Hello(props) {
//     console.log(props);
//     const {name,addr}= props;
//     return(
//         <div>
//             <h1>Hello , Myself {name} from {addr}</h1>
//         </div>
//     );
// }

export default Hello;