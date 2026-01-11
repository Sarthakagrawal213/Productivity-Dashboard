let arr1=document.querySelectorAll("#elems");
let arr2=document.querySelectorAll(".allpages");
let arr3=document.querySelectorAll(".Back");
let arr4=[]
let sum="";
for(let i=0;i<arr1.length;i++){
    arr1[i].addEventListener("click",function(){
        arr2[i].style.display="block";
    }
)
}
for(let i=0;i<arr3.length;i++){
    arr3[i].addEventListener("click",function(){
        arr2[i].style.display="none";
    }
)
}
let savedData = localStorage.getItem("tasks");

if (savedData) {
    arr4 = JSON.parse(savedData);
}
sum="";
for (let i = 0; i < arr4.length; i++) {
    sum += `
    <div id="tasklist" class=${arr4[i].imp}>
        <h1 id="taskhead">${arr4[i].title}</h1>
        <button class="imp">Imp</button>
        <button class="taskb">${arr4[i].comp}</button>
    </div>`;
}

document.querySelector("#right").innerHTML = sum;

let form=document.querySelector("form");
let button=document.querySelector("#addTaskButton");
let details = document.querySelector("#details");
let input= document.querySelector("#taskInput");
let checkbox = document.querySelector("#check");




button.addEventListener("click",function(event){
    
    event.preventDefault();
    
    arr4.push({title:input.value,imp:checkbox.checked?"true":"false",comp:"Mark as Completed"});
    localStorage.setItem("tasks", JSON.stringify(arr4));

    
       sum = "";   

for (let i = 0; i < arr4.length; i++) {
    sum += `
    <div id="tasklist" class=${arr4[i].imp}>
        <h1 id="taskhead">${arr4[i].title}</h1>
        <button class="imp">Imp</button>
        <button class="taskb">${arr4[i].comp}</button>
    </div>`;
}



    
    document.querySelector("#right").innerHTML=sum;
    details.value="";
    input.value="";
    checkbox.checked=false;
})
document.querySelector("#right").addEventListener("click", function(e){

    
    if(e.target.classList.contains("taskb")){

      
        let task = e.target.parentElement;

        
        let allTasks = document.querySelectorAll("#tasklist");
        let index = Array.from(allTasks).indexOf(task);

       
        arr4.splice(index, 1);

      
        localStorage.setItem("tasks", JSON.stringify(arr4));

       
        task.remove();
    }
});
let dailysum="";
let centerdiv=document.querySelector("#centerdiv");
for (let i = 6; i <=23; i++) {
      dailysum += `<div id="time">
                <h2>${i}:00-${i+1}:00</h2>
                <input type="text" id="write" placeholder="Enter Task">
            </div>`
    centerdiv.innerHTML=dailysum;

}
let writeInputs=document.querySelectorAll("#write");
for(let i=0;i<writeInputs.length;i++){
    writeInputs[i].value=localStorage.getItem("dailyTasks"+i)||"";
}

for(let i=0;i<writeInputs.length;i++){
    writeInputs[i].addEventListener("input",function(){
        localStorage.setItem("dailyTasks"+i,writeInputs[i].value);
    })
}
let quoteText = document.querySelector("#quote");

async function fetchQuote() {
    try {
        const res = await fetch("https://dummyjson.com/quotes/random");
        const data = await res.json();

        quoteText.innerText = `"${data.quote}" — ${data.author}`;
    } catch (err) {
        quoteText.innerText = "Stay motivated. Keep pushing forward 💪";
        console.error(err);
    }
}


fetchQuote();

let i=24;
let j=59;
let start=document.querySelector("#startStopbutton");
let pause=document.querySelector("#pausebutton");
let reset=document.querySelector("#resetbutton");
let timer=document.querySelector("#timer");
let work=document.querySelector("#work");
let interval=null;
start.addEventListener("click",function(){
    
    let interval=setInterval(function(){
        if(i==0 && j==0){
            if(work.innerText=="Work Session"){
                work.innerText="Break Session";
                work.style.backgroundColor="blue";
                timer.innerText="05:00";
                i=4;
                j=59;
                clearInterval(interval);
            }else{
                work.innerText="Work Session";
                timer.innerText="25:00";
                work.style.backgroundColor="green";
                i=24;
                j=59;
                clearInterval(interval);
            }
            
            
        }
        else if(i<10){
            if(j<10){
                if(j==0){
              timer.innerText=`0${i}:0${j}`;
                i--;
                j=59;
                }else{
                timer.innerText=`0${i}:0${j}`;
                j--;
            }
            }else{
                timer.innerText=`0${i}:${j}`;
                j--;
            }
        }
        else{
        if(j==0){
            timer.innerText=`${i}:0${j}`;
            i--;
            j=59;
        }
        else if(j<10){
            timer.innerText=`${i}:0${j}`;
            j--;
        }else{

         
         timer.innerText=`${i}:${j}`;
         j--;
        }
    }
    },1000)
    pause.addEventListener("click",function(){
    clearInterval(interval);
})
reset.addEventListener("click",function(){
    if(work.innerText=="Break Session"){
        clearInterval(interval);
         i=4;
         j=59;
         timer.innerText=`05:00`;
    }else{
    clearInterval(interval);
    i=24;
    j=59;
    timer.innerText=`25:00`;
    }
})

})

async function fetchWeather(city){
    try{
        const res=await fetch("https://wttr.in/${city}?format=j1")

        const data=await res.json();
        console.log(data.current_condition[0]);
        let temp=document.querySelector(".temp");
        let wea=document.querySelector(".wea");
        let prec=document.querySelector(".prec");
        let humid=document.querySelector(".humid");
        let wind=document.querySelector(".wind");
        prec.innerText=`Precipitation: ${data.current_condition[0].FeelsLikeF}%`;
        humid.innerText=`Humidity: ${data.current_condition[0].humidity}%`;
        wind.innerText=`Wind: ${data.current_condition[0].windspeedKmph} km/h`;
        temp.innerText=`${data.current_condition[0].temp_C}°C`;
        wea.innerText=`${data.current_condition[0].weatherDesc[0].value}`;
    }catch(err){
        console.error(err);
    }
}

fetchWeather("Delhi");

let now = new Date();
let head=document.querySelector(".head");
let city=document.querySelector(".city");
let date=document.querySelector(".date");
date.innerText=`${now.getDate()} ${now.toLocaleString('default',{month:'long'})} ${now.getFullYear()}`;
const weeks=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
if(now.getMinutes()<10 && now.getSeconds()<10){
        head.innerText=`${weeks[ now.getDay()]}, ${now.getHours()}:0${now.getMinutes()}:0${now.getSeconds()}`;
     }else if(now.getMinutes()<10){
        head.innerText=`${weeks[ now.getDay()]}, ${now.getHours()}:0${now.getMinutes()}:${now.getSeconds()}`;
     }else if(now.getSeconds()<10){
        head.innerText=`${weeks[ now.getDay()]}, ${now.getHours()}:${now.getMinutes()}:0${now.getSeconds()}`;
     }else{
    head.innerText=`${weeks[ now.getDay()]}, ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
     }

setInterval(function(){
     now = new Date();
     if(now.getMinutes()<10 && now.getSeconds()<10){
        head.innerText=`${weeks[ now.getDay()]}, ${now.getHours()}:0${now.getMinutes()}:0${now.getSeconds()}`;
     }else if(now.getMinutes()<10){
        head.innerText=`${weeks[ now.getDay()]}, ${now.getHours()}:0${now.getMinutes()}:${now.getSeconds()}`;
     }else if(now.getSeconds()<10){
        head.innerText=`${weeks[ now.getDay()]}, ${now.getHours()}:${now.getMinutes()}:0${now.getSeconds()}`;
     }else{
    head.innerText=`${weeks[ now.getDay()]}, ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
}
},1000);  
let theme=document.querySelector(".theme"); 
var root=document.documentElement
var con=true;
theme.addEventListener("click",function(){
    if(con){
    root.style.setProperty('--pri', 'gray');
    root.style.setProperty('--sec', 'black');
    root.style.setProperty('--tri', 'dimgray');
    root.style.setProperty('--for', 'whitesmoke');
    con=false;
    }else{
    root.style.setProperty('--pri', '#7D5A50');
    root.style.setProperty('--sec', '#B4846C');
    root.style.setProperty('--tri', '#E5B299');
    root.style.setProperty('--for', '#FCDEC0');
    con=true;
    }
})
