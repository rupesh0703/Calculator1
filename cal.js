let num1=document.getElementById("num1")
let num2=document.getElementById("num2")
let sum1=document.getElementById("sum1");
let out=document.getElementById("out")

function ad(){
   sum1.textContent="+"
}
function sub(){
   sum1.textContent="-"
}
function mul(){
   sum1.textContent="×"
}
function div(){
   sum1.textContent="÷"
}
function calu(){
   const n1= Number(num1.value) 
   const n2= Number(num2.value)
    sum1
    if(sum1.textContent==="+"){
        out.textContent=n1+n2
    }
    else if(sum1.textContent==="-"){
        out.textContent=n1-n2
    }
    else if(sum1.textContent==="×"){
        out.textContent=n1*n2
    }
    else if(sum1.textContent==="÷"){
        out.textContent=n1/n2
    }
}
