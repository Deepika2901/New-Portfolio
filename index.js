function doc(id){
    return document.getElementById(id)
}

let dots=doc("dots");
let dots2=doc("dots2")
// console.log(dots)
let dot=" ";
for(let i=1;i<=6;i++){
    for(let j=1;j<=6;j++){
        // console.log(j)
        dot+=" . "
         
    }
    dot+= ' \n '
}

dots.innerText=dot;
dots2.innerText=dot;


// let url=window.location.href;
function projectOne(url){
    window.location.href=`https://deepika2901.github.io/${url}`;
}

function view(){
    window.location.href="./project.html"
}


let words = [
    "Frontend Developer",
    "Web Designer",
    "React Developer",
    "MERN Stack Developer"
];
let text = document.getElementById("text");

let wordIndex = 0;
let charIndex = 0;

function typing(){
    if(charIndex < words[wordIndex].length){
        text.innerHTML += words[wordIndex][charIndex];
        charIndex++;
        setTimeout(typing,100);
    }
    else{
        setTimeout(remove,1500);
    }
}

function remove(){
    if(charIndex > 0){
        text.innerHTML = words[wordIndex].substring(0,charIndex-1);
        charIndex--;
        setTimeout(remove,50);
    }
    else{
        wordIndex++;
        if(wordIndex == words.length){
            wordIndex = 0;
        }
        setTimeout(typing,300);
    }
}
typing();


// ==============menu bar==========================
let menu=doc("menu");
function menubar(){
        menu.classList.toggle("menu-list");
        
}

// ====================form submission==============
const form = document.getElementById("contactForm");
const result = document.getElementById("result");

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = new FormData(form);

    result.innerText = "Sending...";

    const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    if (data.success) {
        result.innerText = "Message sent successfully!";
        form.reset();

        setTimeout(()=>{
            result.innerText="";
        },3000)
    } else {
        result.innerText = "Something went wrong. Please try again.";
    }
});