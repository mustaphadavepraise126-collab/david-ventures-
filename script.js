const menu=document.querySelector(".menu-btn");
const nav=document.querySelector("nav");

menu.onclick=()=>{

if(nav.style.display==="flex"){
nav.style.display="none";
}
else{
nav.style.display="flex";
nav.style.flexDirection="column";
nav.style.position="absolute";
nav.style.top="80px";
nav.style.right="20px";
nav.style.background="#fff";
nav.style.padding="20px";
nav.style.borderRadius="10px";
nav.style.boxShadow="0 5px 20px rgba(0,0,0,.2)";
}

};