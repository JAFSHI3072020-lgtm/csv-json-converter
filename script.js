function csvToJson(){

let csv = document.getElementById("csvInput").value.trim();

if(csv === ""){
showMessage("CSV box is empty");
return;
}

let lines = csv.split("\n");

let headers = lines[0].split(",");

let result = [];

for(let i=1;i<lines.length;i++){

let obj = {};
let current = lines[i].split(",");

for(let j=0;j<headers.length;j++){

obj[headers[j].trim()] = current[j].trim();

}

result.push(obj);

}

document.getElementById("jsonInput").value =
JSON.stringify(result,null,2);

showMessage("");

}

function jsonToCsv(){

let jsonText = document.getElementById("jsonInput").value.trim();

if(jsonText === ""){
showMessage("JSON box is empty");
return;
}

try{

let data = JSON.parse(jsonText);

let headers = Object.keys(data[0]);

let csv = headers.join(",") + "\n";

data.forEach(obj=>{

let row = headers.map(h=>obj[h]).join(",");

csv += row + "\n";

});

document.getElementById("csvInput").value = csv;

showMessage("");

}catch{

showMessage("Invalid JSON");

}

}

function clearText(){

document.getElementById("csvInput").value="";
document.getElementById("jsonInput").value="";
showMessage("");

}

function showMessage(msg){

document.getElementById("message").innerText = msg;

}