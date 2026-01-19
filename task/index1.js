function handlerClick() {
        alert("You Clicked!");
    }
function handleMouseOver(){
        alert("Mouse over!");
    }
function handleMouseOut(){
        console.log("Mouse out of the button!");
    }
function handlePageLoad(){
        console.log("Page is fully loaded");
    } 
let pageTitle = document.getElementById("pageTitle");
let button=document.getElementById("myButton");
pageTitle.addEventListener("click",handlerClick);
button.addEventListener("mouseover",handleMouseOver);
button.addEventListener("mouseout",handleMouseOut);
//window onload event
window.onload=handlePageLoad;