import React from "react";
function ProfileCard(props){
    return(
        <div>
            <h1>Name: {props.name}</h1>
            <hr />
            <h2>Role: {props.role}</h2>
            <h3>Skills:{props.skills}</h3>
            <h3>Location: {props.location}</h3>
        </div>
    )
}
export default ProfileCard;