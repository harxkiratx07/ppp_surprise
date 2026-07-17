// -----------------------------
// Love Letter
// -----------------------------

const message = `Hey Pyare Chidhkule... 😝 💙

Kabhi nahi socha tha ki mai aur tu ese saath honge fr phele socha tha ki sahi kara ki nahi esa nahi ki trust nahi tha but haan voh ek thodha sa hota hai na👉👈 aur yaar meri toh thinking hi esi thi ki online relationship toh chalte hi nahi aur kon hi apni adateen ese chordhta hai voh  bhi online kisi ke kehne pe  fr mereko sahi lagta hai aur humesha mereko comfortable rakha aur safe feel karvya ❤️

just a special.

Thank you for loving me,
understanding me,
and always being there.

I hope whenever you open this website,
you smile a little more.

I Love You 😘❤️`;

let i = 0;

function openLetter() {

document.getElementById("home").style.display = "none";

document.getElementById("letter").style.display = "flex";

document.getElementById("music").play();

typeWriter();

}

function typeWriter(){

if(i < message.length){

document.getElementById("typing").innerHTML += message.charAt(i);

i++;

setTimeout(typeWriter,45);

}

}

function nextPage(){

document.getElementById("letter").style.display="none";

document.getElementById("gallery").style.display="flex";

}

// -----------------------------
// Gallery
// -----------------------------

const photos=[

"images/photo2.png",
"images/photo4.png",
"images/photo3.png",
"images/photo5.png",
"images/photo1.png"

];

const captions=[

"My comfortzone😘",

"pyara chidhkula 😝💙",

"chuchundar sa ✨",

"My safest place❤️",

"chirkut sa👀 hehehe"

];

let current=0;

function showPhoto(){

document.getElementById("photo").src=photos[current];

document.getElementById("caption").innerHTML=captions[current];

}

function nextPhoto(){

current++;

if(current>=photos.length){

current=0;

}

showPhoto();

}

function previousPhoto(){

current--;

if(current<0){

current=photos.length-1;

}

showPhoto();

}

setInterval(nextPhoto,4000);

// -----------------------------
// Final Page
// -----------------------------

function finalPage(){

document.getElementById("gallery").style.display="none";

document.getElementById("final").style.display="flex";

heartRain();

}

// -----------------------------
// Heart Animation
// -----------------------------

function heartRain(){

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-20px";

heart.style.fontSize=Math.random()*25+20+"px";

heart.style.animation="fall 5s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},5000);

},250);

}

// -----------------------------
// Falling Animation
// -----------------------------

const style=document.createElement("style");

style.innerHTML=`

@keyframes fall{

0%{

transform:translateY(-50px);

opacity:1;

}

100%{

transform:translateY(110vh);

opacity:0;

}

}

`;

document.head.appendChild(style);