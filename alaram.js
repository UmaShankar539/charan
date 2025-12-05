let ampm=document.getElementById("ampm");
const btn=document.querySelector("button");
let option1=document.createElement("option");
let audio=document.querySelector("audio");
option1.innerText="AM"
let option2=document.createElement("option");
option2.innerText="PM"
ampm.append(option1,option2)
let hours=document.getElementById("hours");
let ele=document.querySelector("p")
 let audios = new Audio("charan.mp3");
for(let i=1;i<=12;i++)
{
   let opt=document.createElement("option");
   opt.innerText=`${String(i).padStart(2,"0")}`;
   hours.appendChild(opt);
}
let minutes=document.getElementById("minutes");
for(let i=0;i<=59;i++)
{
   let opt=document.createElement("option");
   opt.innerText=`${String(i).padStart(2,"0")}`;
   minutes.appendChild(opt);
}
let heights=innerHeight;
console.log(heights)
let outer=document.getElementById("outer");
outer.style.cssText=`width:100%;display:flex;justify-content:center;align-items:center`;
 let time=hours.value+":"+minutes.value+":"+ampm.value;
    let arr=[];
btn.addEventListener("click",()=>{
   if(ampm.value=="" || hours.value=="hours" || minutes.value=="minutes")
   {
     ele.innerText="Please enter the all the fields";
   }
   else{
      ele.innerText=""
      time=hours.value+":"+minutes.value+":"+ampm.value;
     let alarmObj = {
    time: time,
    enabled: true
};
arr.push(alarmObj);

        let div=document.createElement("div");
        div.style.cssText="width:100%;text-align:center;font-size:30px;font-weight:bold"
        let enableDisable=document.createElement("button");
        if(alarmObj.enabled)
        {
         enableDisable.innerText="Disable"
        }
         let deletebtn=document.createElement("button");
         deletebtn.innerText="delete";
         div.innerText=time+" ";
        div.append(enableDisable)
        div.append(deletebtn)
        document.body.append(div);
        enableDisable.addEventListener("click", () => {
    alarmObj.enabled = !alarmObj.enabled;  // toggle true/false

    enableDisable.innerText = alarmObj.enabled ? "Disable" : "Enable";
            });

deletebtn.addEventListener("click", () => {
    div.remove();
    arr = arr.filter(a => a !== alarmObj);
});

        setInterval(()=>{
          let now = new Date();
          let currentHour = now.getHours();         // 0–23
          let currentMinute = now.getMinutes();     // 0–59
          let hour12 = currentHour % 12 || 12;      // convert 24h → 12h
          let AMPM = currentHour < 12 ? "AM" : "PM";
          let sysTime =String(hour12).padStart(2, "0") + ":" +String(currentMinute).padStart(2, "0") +":"+AMPM;  
         for(let i=0;i<arr.length;i++)
         {
            if(sysTime==arr[i].time && arr[i].enabled)
            {
               audios.play();
            }
         }

        },1000)


   }      
})


