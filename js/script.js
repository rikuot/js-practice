const radios = document.querySelectorAll('input[name="shape"]');
const sizeWrappers = document.querySelectorAll('.size-wrapper');
function updateShape(radio){
    const selectedWrapper = document.querySelector(`.${radio.value}`);
    sizeWrappers.forEach(function(sizeWrapper){
        const inputs = sizeWrapper.querySelectorAll('input');
        sizeWrapper.classList.add('hidden');
        inputs.forEach(function(input){
            input.disabled = true;
        });
    }); 
    if(radio.checked===true){
        selectedWrapper.classList.remove('hidden');
        const selectedInputs = selectedWrapper.querySelectorAll('input');
        selectedInputs.forEach(function(input){
        input.disabled = false;
        });
    }
}
radios.forEach(function(radio){
    radio.addEventListener('change',function(){
        updateShape(radio);
    });
});
const checked = document.querySelector('input[name="shape"]:checked');
updateShape(checked);



            
