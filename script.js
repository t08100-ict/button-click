const btn=document.getElementById("myButton");
const message=document.getElementById("message");

btn.addEventListener("click", function(){
    message.textContent="クリックが押されました。";
});
