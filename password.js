let passs=document.querySelector("#Password")
let length=document.querySelector(".length")
let value=document.querySelector("#value")
let check1=document.querySelector("#check1")
let check2=document.querySelector("#check2")
let check3=document.querySelector("#check3")
let check4=document.querySelector("#check4")
let button=document.querySelector("#gen")
let copy=document.querySelector(".copy-btn")
let range
//-------------------------------------------------------------------------------------

value.addEventListener("input",()=>{
  range=value.value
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
  let length=0
if(check1.checked){
Character+=small
Pass+=small[Math.floor(Math.random()*26)]
count++
length+=Character.length
}
if(check2.checked){
Character+=capital
Pass+=capital[Math.floor(Math.random()*26)]
count++
length=Character.length
}
if(check3.checked){
Character+=number
Pass+=number[Math.floor(Math.random()*10)]
count++
length=Character.length
}
if(check4.checked){
Character+=special
Pass+=special[Math.floor(Math.random()*25)]
count++
length=Character.length
}
if(Character===""){
  alert("pls select atleast one field")
}

for(let i=0;i<range-count;i++){
  Pass+=Character[Math.floor(Math.random()*length)]
}

passs.value=Pass
copy.addEventListener("click",()=>{
  navigator.clipboard.writeText(passs.value)
  // alert(`copied:${passs.value}`)
})

})

//-------------------------------------------