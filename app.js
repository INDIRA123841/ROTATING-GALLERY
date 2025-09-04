const imageContainer=document.querySelector(".image-container");
const backBtn=document.querySelector("#back");
const nextBtn=document.querySelector("#next");


let x=0;

function rotate(){
    imageContainer.style.transform=`perspective(1000px) rotateY(${x}deg)`;
    
}

backBtn.addEventListener("click",()=>{
    x=x+45;
    rotate();
})
     
nextBtn.addEventListener("click",()=>{
    x=x-45;
    rotate();
})

