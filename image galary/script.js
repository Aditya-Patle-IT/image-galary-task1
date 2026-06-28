const images = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let current = 0;

// Open Lightbox
images.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        current=index;
        showImage();

        lightbox.style.display="flex";

    });

});

function showImage(){

    lightboxImg.src = images[current].src;

}

// Close

closeBtn.onclick=()=>{

    lightbox.style.display="none";

}

// Next

nextBtn.onclick=()=>{

    current++;

    if(current>=images.length){
        current=0;
    }

    showImage();

}

// Previous

prevBtn.onclick=()=>{

    current--;

    if(current<0){
        current=images.length-1;
    }

    showImage();

}

// Filter Buttons

const filterButtons=document.querySelectorAll(".buttons button");
const galleryItems=document.querySelectorAll(".gallery .image");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

document.querySelector(".active").classList.remove("active");
button.classList.add("active");

const filter=button.getAttribute("data-filter");

galleryItems.forEach(item=>{

if(filter==="all" || item.classList.contains(filter)){

item.style.display="block";

}
else{

item.style.display="none";

}

});

});

});