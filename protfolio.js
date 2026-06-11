const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0px)";

}

});

});

document.querySelectorAll("section").forEach(sec => {

sec.style.opacity = "0";
sec.style.transform = "translateY(80px)";
sec.style.transition = "1s";

observer.observe(sec);

});