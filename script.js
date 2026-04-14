var container=document.querySelector("#container")
var btn=document.querySelector("#btn")
var count=1


btn.addEventListener("click",()=>{
    let btnEle=document.createElement("button")
    btnEle.innerHTML="Button- "+count
    count+=1
    container.appendChild(btnEle)
    btnEle.addEventListener("click",()=>
    {
        btnEle.remove()
    })
   
})