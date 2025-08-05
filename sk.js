let input =document.getElementById('inputbox');
let buttons =document.querySelectorAll('button');

let shushank ="";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) =>{
        if(e.target.innerHTML =='='){
            shushank = eval(shushank);
            input.value =shushank;
        }
        else if(e.target.innerHTML == 'AC'){
            shushank ="";
            input.value =shushank;
        }
        else if(e.target.innerHTML == 'DEL'){
            shushank = shushank.substring(0, shushank.length-1);
            input.value =shushank;
        }
       else{
         shushank += e.target.innerHTML;
        input.value = shushank;
       }
    })
})
