let clickNumberHold = [];
let holdNumber = [];

const display = document.querySelector(".display")

const one = parseInt(document.getElementById("btn-1").innerText);
const two = parseInt(document.getElementById("btn-2").innerText);
const three = parseInt(document.getElementById("btn-3").innerText);
const four = parseInt(document.getElementById("btn-4").innerText);
const five = parseInt(document.getElementById("btn-5").innerText);
const six = parseInt(document.getElementById("btn-6").innerText);
const seveen = parseInt(document.getElementById("btn-7").innerText);
const eight = parseInt(document.getElementById("btn-8").innerText);
const nine = parseInt(document.getElementById("btn-9").innerText);
const doubleZero = document.getElementById("btn-00").innerText;
const zero = document.getElementById("btn-0").innerText;
const dot = document.getElementById("btn-dot").innerText;
const division = document.getElementById("btn-division").innerText;
const multiply = document.getElementById("btn-multiply").innerText;
const subtraction = document.getElementById("btn-subtraction").innerText;
const addition = document.getElementById("btn-addition").innerText;
const modulus = document.getElementById("btn-modulus").innerText;

document.querySelector(".all-button").addEventListener('click', function (btnClick){
    if (btnClick.target.classList.contains('btn-1')){
        clickNumberHold.push(one);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-2')){
        clickNumberHold.push(two);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-3')){
        clickNumberHold.push(three);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-4')){
        clickNumberHold.push(four);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-5')){
        clickNumberHold.push(five);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-6')){
        clickNumberHold.push(six);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-7')){
        clickNumberHold.push(seveen);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-8')){
        clickNumberHold.push(eight);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-9')){
        clickNumberHold.push(nine);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-dz')){
        clickNumberHold.push(doubleZero);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-z')){
        clickNumberHold.push(zero);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-dot')){
        clickNumberHold.push(dot);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-m')){
        clickNumberHold.push(modulus);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-d')){
        clickNumberHold.push(division);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-mlp')){
        clickNumberHold.push(multiply);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-sub')){
        clickNumberHold.push(subtraction);
        display.classList.add('text-white')
    }
    else if (btnClick.target.classList.contains('btn-add')){
        clickNumberHold.push(addition);
        display.classList.add('text-white')
    }

    display.innerText = clickNumberHold.join('');

    if (btnClick.target.classList.contains('btn-ac')){
        clickNumberHold = [];
        holdNumber = [];
        display.innerText = '0';
        display.classList.remove('text-white')
    }

    else if (btnClick.target.classList.contains('btn-del')){
        clickNumberHold.pop();
        display.innerText = clickNumberHold.join('');
        if (clickNumberHold.length === 0){
            display.innerText = '0';
            display.classList.remove('text-white');
        }
        if (holdNumber.length === 1 || holdNumber.some(nm => Number.isNaN(nm))){
            holdNumber = [];
        }
    }

    else if (btnClick.target.classList.contains('btn-equal')){
        let num = [];

        for (let item of clickNumberHold){
            if (typeof item === 'number' || item === '.'){
                num.push(item)
            }
            else if (typeof item === 'string'){
                holdNumber.push(parseFloat(num.join('')));
                holdNumber.push(item);
                num = [];
            }
        }
        holdNumber.push(parseFloat(num.join('')));
        num = [];
        
        console.log(holdNumber)

        if (holdNumber.some(nu => Number.isNaN(nu))){
            display.innerText = 'error!';
        }
        else{
            for (let i = 0; i < holdNumber.length; i++){
                if (holdNumber[i] === '/'){
                    const result = holdNumber[i-1] / holdNumber[i+1];
                    holdNumber.splice(i-1,3,result);
                }
            }
            for (let j = 0; j < holdNumber.length; j++){
                if (holdNumber[j] === '*'){
                    const result = holdNumber[j-1] * holdNumber[j+1];
                    holdNumber.splice(j-1,3,result);
                }
            }

            for (let k = 0; k < holdNumber.length; k++){
                if (holdNumber[k] === '+'){
                    const result1 = holdNumber[k-1] + holdNumber[k+1];
                    holdNumber.splice(k-1,3,result1);
                }
                else if (holdNumber[k] === '-'){
                        const result2 = holdNumber[k-1] - holdNumber[k+1];
                        holdNumber.splice(k-1,3,result2);
                    }
            }

            for (let s = 0; s < holdNumber.length; s++){
                if (holdNumber[s] === '+'){
                    const result1 = holdNumber[s-1] + holdNumber[s+1];
                    holdNumber.splice(s-1,3,result1);
                }
                else if (holdNumber[s] === '-'){
                        const result2 = holdNumber[s-1] - holdNumber[s+1];
                        holdNumber.splice(s-1,3,result2);
                    }
            }

            for (let n = 0; n < holdNumber.length; n++){
                if (holdNumber[n] === '%'){
                    const result = holdNumber[n-1]% holdNumber[n+1];
                    holdNumber.splice(n-1,3,result);
                }
            }
            
            display.innerText = holdNumber;
        }
    }

})