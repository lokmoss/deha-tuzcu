const enter = document.getElementById("enter");
const music = document.getElementById("music");
const musicBtn = document.querySelector(".music-control button");


// ENTER

enter.onclick = () => {


    enter.style.display="none";


    document.querySelector(".content").style.display="block";


    music.play().catch(()=>{});


    typing();

};




// MUSIC AÇ KAPA

let musicOpen = true;


function ses(){


if(musicOpen){


    music.pause();


    musicBtn.innerHTML="🔇 MUSIC OFF";


    musicOpen=false;


}


else{


    music.play();


    musicBtn.innerHTML="🎵 MUSIC ON";


    musicOpen=true;


}


}






// MOUSE MOR IŞIK

const light = document.querySelector(".mouse-light");


document.addEventListener("mousemove",(e)=>{


light.style.left=e.clientX+"px";


light.style.top=e.clientY+"px";


});







// TYPING

function typing(){


let text="L0Km0ss";

let i=0;


let yaz=document.getElementById("typing");


yaz.innerHTML="";


let t=setInterval(()=>{


yaz.innerHTML += text[i];


i++;


if(i>=text.length)

clearInterval(t);



},200);



}