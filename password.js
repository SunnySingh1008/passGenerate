let passs=document.querySelector("#Password")
let length=document.querySelector(".length")
let value=document.querySelector("#value")
let check1=document.querySelector("#check1")
let check2=document.querySelector("#check2")
let check3=document.querySelector("#check3")
let check4=document.querySelector("#check4")
let button=document.querySelector("#gen")
let copy=document.querySelector(".copy-btn")
let range=Number(value.value)
length.innerText=`Character Length---${range}`
//-------------------------------------------------------------------------------------

value.addEventListener("input",()=>{
  range=Number(value.value)
  length.innerText=`Character Length---${range}`
})
//-------------------------------------------------------------------------------------
let small = "abcdefghijklmnopqrstuvwxyz";

let capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let number = "0123456789";

let special = "!@#$%^&*()_+-=[]{}|;:,.<>?";

button.addEventListener("click",()=>{
  let  Character=""
  let Pass=""
  let count=0
if(check1.checked){
Character+=small
Pass+=small[Math.floor(Math.random()*small.length)]
count++
}
if(check2.checked){
Character+=capital
Pass+=capital[Math.floor(Math.random()*capital.length)]
count++
}
if(check3.checked){
Character+=number
Pass+=number[Math.floor(Math.random()*number.length)]
count++
}
if(check4.checked){
Character+=special
Pass+=special[Math.floor(Math.random()*special.length)]
count++
}
if(Character===""){
  alert("pls select atleast one field")
  return
}

for(let i=0;i<range-count;i++){
  Pass+=Character[Math.floor(Math.random()*Character.length)]
}

// shuffle so the guaranteed characters are not always at the start
Pass=Pass.split("").sort(()=>Math.random()-0.5).join("")

passs.value=Pass
})

copy.addEventListener("click",()=>{
  if(passs.value){
    navigator.clipboard.writeText(passs.value)
  }
})
