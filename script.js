function generate() {

const ram = document.getElementById("ram").value;
const hz = document.getElementById("hz").value;
const style = document.getElementById("style").value;

let general = 90;
let red = 85;
let x2 = 80;
let x4 = 70;
let sniper = 50;
let free = 67;
let score = 80;

// RAM অনুযায়ী
switch(ram){
  case "1GB":
  case "2GB":
    general -= 8;
    red -= 8;
    break;

  case "3GB":
  case "4GB":
    general -= 4;
    red -= 3;
    break;

  case "8GB":
    general += 2;
    red += 2;
    score += 3;
    break;

  case "12GB":
  case "16GB":
  case "18GB":
  case "24GB":
    general += 4;
    red += 4;
    score += 5;
    break;
}

// Refresh Rate অনুযায়ী
if(hz === "90Hz"){
    general += 2;
    x2 += 2;
}

if(hz === "120Hz"){
    general += 4;
    red += 3;
    x2 += 3;
    score += 5;
}

if(hz === "144Hz"){
    general += 5;
    red += 4;
    x2 += 4;
    score += 7;
}

if(hz === "165Hz"){
    general += 6;
    red += 5;
    x2 += 5;
    score += 8;
}

// Play Style অনুযায়ী
switch(style){

case "Headshot":
general = 100;
red = 95;
x2 = 88;
x4 = 78;
sniper = 55;
free = 70;
score = 99;
break;

case "Balanced":
general = 95;
red = 90;
x2 = 84;
x4 = 74;
sniper = 50;
free = 68;
score = 90;
break;

case "Smooth":
general = 88;
red = 84;
x2 = 78;
x4 = 68;
sniper = 45;
free = 65;
score = 82;
break;

case "Sniper":
general = 82;
red = 75;
x2 = 70;
x4 = 60;
sniper = 35;
free = 60;
score = 85;
break;

}

// মান 100-এর বেশি না হয়
general = Math.min(general,100);
red = Math.min(red,100);
x2 = Math.min(x2,100);
x4 = Math.min(x4,100);

document.getElementById("result").style.display="block";

document.getElementById("g").innerText = general;
document.getElementById("r").innerText = red;
document.getElementById("x2").innerText = x2;
document.getElementById("x4").innerText = x4;
document.getElementById("sn").innerText = sniper;
document.getElementById("fl").innerText = free;
document.getElementById("score").innerText = score;

}
