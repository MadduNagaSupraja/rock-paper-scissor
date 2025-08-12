
let user_score=0
let comp_score=0
function userChoice(user){
    document.getElementById('user-choice').innerHTML="You have selected: "+user

    let val=Math.floor(Math.random()*100)
    let comp=""
    if(val>0 && val<=33){
        comp='rock'
    }
    else if(val>34 && val<=66){
         comp='paper'
    }
    else{
         comp='scissor'
    }
    document.getElementById('computer-choice').innerHTML="Computer has selected: "+comp

    if((user=='rock' && comp=='paper') || (user=='paper' && comp=='scissor') || (user=='scissor' && comp=='rock')){
        document.getElementById('result').innerHTML='Computer has won'
        comp_score++
    }
    else if((user=='rock' && comp=='scissor') || (user=='paper' && comp=='rock') || (user=='scissor' && comp=='paper')){
        document.getElementById('result').innerHTML='You have won'
        user_score++
    }
    else if(user==comp){
        document.getElementById('result').innerHTML="Game drawn"
    }
    document.getElementById('user-score').innerHTML="Your score: "+user_score
    document.getElementById('comp-score').innerHTML="Computer score: "+comp_score
    
    document.getElementById('text').style.border="3px solid black";
    document.getElementById('text').style.padding='10px'
     

}