import PromptSync from "prompt-sync";
const prompt = PromptSync()

// //compoundInterest

// const p = Number(prompt("enter p "));
// const r = Number(prompt("enter r "));
// const t = Number(prompt("enter t"));
// const n = Number(prompt("enter n "));



// const Amount =p*( Math.pow((1+r/n),(n*t)))

// const compoundInterest = Amount-p



// console.log(p,r,t,n)
// console.log("Amount = "+ Amount);
// console.log("compoundInterest =  "+ compoundInterest)




// //swap integer without using 3 variable

// let a = Number(prompt("enter a = "));
// let b = Number(prompt("enter b ="))

// a += b;
// b = a-b
// a = a-b

// console.log("a="+a,"b ="+b)




//heron`s formula

// let a = Number(prompt("enter a = "));
// let b = Number(prompt("enter b ="))
// let c = Number(prompt("enter c ="))

// const s = (a+b+c)/2

// const area = Math.sqrt(s*(s-a)*(s-b)*(s-c))

// console.log("area of triangle = " +area)




// circumfrence & area of a circle

 let r = Number(prompt("enter r = "));
 const area = Math.PI*Math.pow(r,2)
 const circumfrence = 2*Math.PI*r

 console.log("area " + area.toFixed(2))
  console.log("circumfrence " + circumfrence.toFixed(2))





