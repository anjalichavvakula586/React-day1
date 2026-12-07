import React from "react";
function Student(props){
    return(
    <div>
        <h1>Name:{props.name}</h1>
        <hr />
        <p>Age: {props.age}</p>
        <p>Branch: {props.branch}</p>
        <p>College: {props.college}</p>

    </div>
    ) 
}
export default Student;