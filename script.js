let input = document.querySelector('input');
let setBtn = document.getElementById('set');

let heading = document.getElementById('heading');

let incBtn = document.getElementById('inc');
let decBtn = document.getElementById('dec');
let resetBtn = document.getElementById('reset');

let count = 0;

heading.textContent = `Counter:  ${count}`;

setBtn.addEventListener("click", ()=>{
    count = Number(input.value);
    heading.textContent = `Counter:  ${count}`;
});

incBtn.addEventListener("click", ()=>{
    count++;
    heading.textContent = `Counter:  ${count}`;
});

decBtn.addEventListener("click", ()=>{
    if(count===0)
    {
        count = 0;
    }
    else{
        count--;
        heading.textContent = `Counter:  ${count}`;
    }
});

resetBtn.addEventListener("click", ()=>{
    count = Number(input.value);
    heading.textContent = `Counter:  ${count}`;
})