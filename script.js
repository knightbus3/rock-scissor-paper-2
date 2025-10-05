
// script.js
/*
document.getElementById('draw').addEventListener('click', draw);

function draw() {
    const results = [
        '大吉',
        '中吉',
        '小吉',
        '吉',
        '凶',
        '大凶'
    ];
    const randomIndex = Math.floor(Math.random() * results.length);
    const resultText = results[randomIndex];
    document.getElementById('result').querySelector('.h2').textContent = resultText;
}
*/
let my;
let com;

function com_hand(){
    let message=Math.floor(Math.random()*3);
    let message_return=document.getElementById("com_hand");
    if(message==0){
        message_return.innerText="グー"
        com="グー";
    }else if(message==1){
        message_return.innerText="チョキ"
        com="チョキ";
    }else{
        message_return.innerText="パー"
        com="パー";
    }
}

//グーボタン
function rock_hand(){
    document.getElementById("my_hand").innerText="グー"
    my="グー";
}
//チョキ
function scissor_hand(){
    document.getElementById("my_hand").innerText="チョキ"
    my="チョキ";
}
//パー
function paper_hand(){
    document.getElementById("my_hand").innerText="パー"
    my="パー";
}

function judge(my, com){
    let result_message=document.getElementById('result');
    if(my===com){
        result_message.innerText="あいこ"
    }else if(
        (my==="グー")&& (com==="チョキ")||
        (my === "チョキ" && com === "パー") ||
        (my === "パー" && com === "グー")
    ){
        result_message.innerText="あなたの勝ち"
    }else{
        result_message.innerText="あなたの負け"
    }
}