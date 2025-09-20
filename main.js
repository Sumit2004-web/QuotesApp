let button=document.querySelector('button');
let p=document.querySelector('p')
let h1=document.querySelector('h1')
let h4=document.querySelector('h4')

const getQuotes=async()=>{
  button.innerText="loading....";
  button.style.backgroundColor = 'red';
  let response= await fetch('https://dummyjson.com/quotes/random');
  let data=await response.json();
  console.log(data);
  p.innerText=data.id;
  h1.innerText=data.quote;
  h4.innerText=data.author;
  button.innerText="Get more Motivation"
  button.style.backgroundColor = 'black';
}
button.addEventListener('click',getQuotes)
getQuotes();



