const inp=document.getElementById("input");
const btn=document.getElementById("InputButton");
const temp=document.getElementById("temp");
const wind=document.getElementById("wind");
const f_list=document.getElementById("forecast_list");
const c=document.getElementById("city")

window.addEventListener('keydown',(e)=>{
    if(e.key==="Enter"){
        btn.click();
    }
});

btn.addEventListener('click',async()=>{
    if(inp.value===""){
        alert("please enter something");
        return;
    }
    while (f_list.firstChild) {
  f_list.removeChild(f_list.firstChild);
}
let city=inp.value;
console.log("please wait 5 seconds to get the Data")

try{
let a=await fetch(`http://goweather.xyz/weather/${city}`);
let data=await a.json();
temp.innerText=data.temperature;
wind.innerText=data.wind;
c.innerText=city;
console.log(data);
data.forecast.forEach(e => {
    let inf=document.createElement('li');
    inf.innerHTML=`Day : ${e.day}  Temperature :${e.temperature} , Wind :${e.wind} `;
    f_list.appendChild(inf);
});
}
catch(error){
    alert(error,"please enter the city name right");
}

});

