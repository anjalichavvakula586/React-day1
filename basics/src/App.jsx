import React from "react";
import ReactDom from "react-dom";
// import Welcome from "./components/Welcome";
import Product from "./components/Product";
import Student from "./components/Student";
import ProfileCard from "./components/ProfileCard";
// const element="h1"
// const props={children:"Hello React!",className:"text"}
// const ele=React.createElement(element,props);
// function App(){
//   return ele;
// }


//super over league card


// const element=(
//   <div className="container">
//     <h1 className="heading">Super Over League</h1>
//     <div className="img-container">
//       <img src="https://assets.ccbp.in/frontend/react-js/rcb-img.png" />
//       <img src="https://assets.ccbp.in/frontend/react-js/csk-img.png" />
//     </div>
//   </div>

// )
// function App(){
//   return element;
// }
// function App(){
//   return(
//     <div>
//       <Welcome />
//       <Welcome />
//       <Welcome />
    
//     </div>
    
//   )
// }

function App(){
  return(
    <div>
        {/* <Product name="Headphones" price={2000} />
        <Product name="Watch" price={1000} />
        <Product name="bangles" price={500} /> */}

        {/* <Student name="Anjali" age={21} branch="CSE" college="ISTS" />
        <Student name="Prabhavathi" age={20} branch="CSE" college="AU" /> */}


        <ProfileCard 
        name="Anjali"
        role="software developer"
        skills={["python   , ","Javascript ,  ","react"]}
        location="Rajahmundry" />
      
    </div>

  );
  
}
export default App;