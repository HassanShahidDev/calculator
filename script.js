const display = document.getElementById('display');
const keys = document.querySelectorAll('.keys button');

keys.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const val = btn.textContent;
    if(val === '='){
      try{
        display.value = eval(display.value);
      }catch{ display.value = 'Error'; }
    } else if(val === 'C'){
      display.value = '';
    } else {
      display.value += val;
    }
  });
});
