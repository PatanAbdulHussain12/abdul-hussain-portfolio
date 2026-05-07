/* PAGE SWITCHING */

function showPage(pageId){

    const pages =
    document.querySelectorAll(".page");

    pages.forEach(page => {

        page.classList.remove("active");

    });

    document
    .getElementById(pageId)
    .classList.add("active");
}

/* TYPING EFFECT */

const typing =
document.querySelector(".typing");

const texts = [

    "Full Stack Developer",
    "Machine Learning Enthusiast",
    "AI & ML Student",
    "Frontend Developer"

];

let textIndex = 0;
let charIndex = 0;

function type(){

    if(charIndex < texts[textIndex].length){

        typing.textContent +=
        texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(type,100);
    }

    else{

        setTimeout(erase,1500);
    }
}

function erase(){

    if(charIndex > 0){

        typing.textContent =
        texts[textIndex].substring(
            0,
            charIndex - 1
        );

        charIndex--;

        setTimeout(erase,50);
    }

    else{

        textIndex++;

        if(textIndex >= texts.length){

            textIndex = 0;
        }

        setTimeout(type,300);
    }
}

type();