const btn=document.getElementById("myButton");
const message=document.getElementById("message");

//クリック回数を保存する変数
let count=0;

//ボタンがクリックされた時の処理
btn.addEventListener("click", function(){
    count=count+1;
    message.textContent=count+"回数クリックされました。";
});
