
// 1-========================================
/* var num = +window.prompt('enter num');
function print(){
    console.log(num)
}
print() */
// 2-========================================
/* var num = +window.prompt('enter your num');
function hamada(){
    if(num % 3===0 &&num %4===0){
    console.log('yes');
    } else{
        console.log('no')
}
}
hamada() */

// 3-========================================
/* var num1 = +window.prompt('enter first num ')
var num2 = +window.prompt('enter second num ')
function hamada(){
    if(num1> num2){
    console.log(num1)
    }else{
        console.log(num2)
}
} 
hamada() */
// 4-========================================
/* var num = +window.prompt('enter your num');
(
    function(){
    if(num<0){
    console.log('negative')
    }
    else{
        console.log('positive')
}
})(); */
// 5-========================================
/* var n1= +window.prompt('enter num1')
var n2=+window.prompt('enter num2')
var n3= +window.prompt('enter num3')
var max;
var min;
(function maxMinNum(){
    if(n1>n2&&n1>n3){
    max=n1;
    }else if(n2>n1&& n2>n3){
        max=n2;
        }else{
            max=n3;
    };
    if(n1<n2&&n1<n3){
        min=n1;
        }else if(n2<n1&& n2<n3){
            min=n2;
            }else{
                min=n3;
        }
        console.log('max element ='+max)
        console.log('min element ='+min)
})(); */
 // 6-========================================
 /* var num= +window.prompt('enter your num')
 function evenNum(){
    if(num%2===0){
        console.log('even')
        }else{
            console.log('odd');
        
    }
    }
    evenNum() */
// 7-========================================
/* var char = window.prompt('enter you char')
function charVowel(){
    if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
        console.log('vowel');
        }
        else{
            console.log('consonant')
    }
    }
    charVowel() */
// 8-========================================
/* var num =+window.prompt('enter your num')
function hamada(){
    for(i=1;i<=num;i++){
        console.log(i)
        }
        }
        hamada() */
// 9-========================================
/* var num =+window.prompt('enter your num')
function hamada(){
    for(var i=1;i<=12;i++){
        console.log(i*num)
        }
        }
        hamada() */
// 10-========================================
/*  var num =+window.prompt('enter your num')
function hamada(){
    for(var i=2;i<=num;i+=2){
        console.log(i)
        }
        }
        hamada() */
// 11-========================================
/* var num1=+window.prompt('enter first num')      
var num2=+window.prompt('enter second num')  
var result=num1;
function power(){
    for(i=1;i<num2;i++){
        result*=num1;
        
        
        };
        console.log(result);
        
        }    
        power() */
// 12-========================================
/* window.alert('Enter Marks of five subjects:')
var n1 = +window.prompt('enter your mark1')
var n2 = +window.prompt('enter your mark2')
var n3 = +window.prompt('enter your mark3')
var n4 = +window.prompt('enter your mark4')
var n5 = +window.prompt('enter your mark5')
function marks(num1,num2,num3,num4,num5){
    var total=num1+num2+num3+num4+num5;
    var avrage= total/5;
    var percentage=(total/500)*100
    console.log('total='+total)
    console.log('avrage='+avrage)
    console.log('percentage='+percentage)
    }
    marks(n1,n2,n3,n4,n5) */
// 13-========================================

/* var num= +window.prompt('Month Number:')
function monthDays(){
    if(num===1||num===3||num===5||num===7||num===8||num===10||num===12){
        console.log('Days in Month: 31');
    }else if(num===4||num===6||num===9||num===11){
        console.log('Days in Month: 30');
    }else if(num===2){
        console.log('Days in Month: 28');
    }else{
       console.log(' not a month'); 
    }
}
monthDays() */
// 14-========================================
/* 
var sub1 = +window.prompt('mark of physics ')
var sub2 = +window.prompt('mark of Chemistry')
var sub3 = +window.prompt('mark of Biology')
var sub4 = +window.prompt('mark of Mathematics ')
var sub5 = +window.prompt('mark of Computer ')
function percentageGrade(n1,n2,n3,n4,n5){
    var percentage=((n1+n2+n3+n4+n5)/500)*100;
    if(percentage>=90&&percentage<=100){
        console.log(`Percentage >= ${percentage}%: Grad A`)
    }else if(percentage>=80&&percentage<90){
        console.log(`Percentage >= ${percentage}%: Grad B`)
    }else if(percentage>=70&&percentage<80){
        console.log(`Percentage >= ${percentage}%: Grad C`)
    }else if(percentage>=60&&percentage<70){
        console.log(`Percentage >= ${percentage}%: Grad D`)
    }
    else if(percentage>=50&&percentage<60){
        console.log(`Percentage >= ${percentage}%: Grad E`)
    }else if(percentage<50){
        console.log(`Percentage >= ${percentage}%: Grad F`)
    }else{
        console.log("not num");
        
    }
    

}
percentageGrade(sub1,sub2,sub3,sub4,sub5)
 */ 
// 15-========================================
/* var num= +window.prompt('enter your month num') 
function monthDays(){
    switch (true) {
        case num===1||num===3||num===5||num===7||num===8||num===10||num===12:
             console.log('Days in Month: 31');
            break;
        case num===4||num===6||num===9||num===11:
             console.log('Days in Month: 30');
            break;

        case num===2:
             console.log('Days in Month: 28');
            break;
    
        default:
             console.log('not a Month');
            break;
    }
}
monthDays() */
// 16-========================================
/* var char = window.prompt('enter your char')
function charVowel(){
    switch (true) {
        case char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u':
            console.log('vowel');
            break;
        default:
            console.log('consonant');
            break;
    }
}
charVowel() */
// 17-========================================
/* var num1 = +window.prompt('enter frist num')
var num2 = +window.prompt('enter second num')
function maxNum(){
    switch (true) {
        case num1>num2:
            console.log(num1);
            
            break;
    
        default:
             console.log(num2);
            break;
    }
}
maxNum() */
// 18-========================================
/* var num = +window.prompt('enter your num')
function evenNum(){
    switch (true) {
        case num%2==0:
            console.log("even");
            
            break;
    
        default:
             console.log('odd');
            break;
    }
}
evenNum()  */
// 19-========================================
/* var num = +window.prompt('enter your num')
function checkNum(){
    switch (true) {
        case num>0:
            console.log("positive");
            
            break;
    
        case num<0:
            console.log("negative");
            
            break;
    
        default:
             console.log('0');
            break;
    }
}
checkNum() */
// 20-========================================
/* var op = window.prompt('enter the operator (+, -, *, /)')
var num1 =+window.prompt('enter first num ')
var num2 =+window.prompt('enter second num ')
function simpleCalc(){
    switch (op) {
        case '+':
            console.log(num1+num2);
            break;
        case '-':
            console.log(num1-num2);
            break;
        case '*':
            console.log(num1*num2);
            break;
        case '/':
            switch (true) {
                case num2===0:
                    console.log('not a num');
                    
                    break;
            
                default:
                    console.log(num1/num2)
                    break;
            }
            break;
    
        default:
            console.log('erro: try agin')
            break;
    }
}
simpleCalc() */
