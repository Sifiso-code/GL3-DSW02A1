document.getElementById("Execute").addEventListener("click",function () {

 let sentence = document.getElementById("sentence").ariaValueMax;
 
 sentence = sentence.replace(/[^\w\s]/g, "");

 let words = sentence.trim().split("");

 let wordsDiv = document.getElementById("words");

 wordsDiv.innerHTML = "";

 let count = 0;

 for (let i = 0; i < words.length; i++ ) {

if (words [i] !== "") {

let word = document.createElement("span");

word.innerHTML = "<u>" + word[i] + "</u> ";

wordsDiv.appendChild(word);

count++;

}

}

document.getElementById("sent-count").value = count;


});


let removedCount = 0;

document.getElementById("add").addEventListener("click",function (){

let input = document.getElementById("item");

let words = input.value.trim().split(" ");

let list = document.getElementById("list");

words.forEach(function(word){

if (word !== ""){

let li = document.createElement("li");

li.textContent = word;

list.appendChild(li);

}    

});

updatecolors();

input.value = "";

});


document.getElementById("remove").addEventListener("click",function(){

let input = document.getElementById("item").value.tolowerCase();

let list = document.getElementById("list");

let items = list.getElementsByTagName("li");

for (let i = 0; i < items.length; i++){

if(items[i].textContent.toLowerCase()=== input){

let removedText = items [i].textContent;

items[i].remove();

removedCount++;

document.getElementById("removeItems").innerHTML +=

"<p style='color:red;font-weight:bold'>" + removedText + "</p>";

document.getElementById("removedCount").innerHTML =
"<p style='color:green'>(" + removedCount + ") items removed</p>";

break;

}

}

updatecolors();
document.getElementById("item").value = "";


});

function updateColors(){
let items = document.querySelectorAll("#list li");

for(let i = 0; i < items.length; i++ ){

if (i % 2 === 0 ){

items[i].style.backgroundColor = "white"

}else {

 items[i].style.backgroundColor = "yellow";   

}    

}

}