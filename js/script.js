// const radios = document.querySelectorAll('input[name="shape"]');
// const sizeWrappers = document.querySelectorAll('.size-wrapper');


// radios.forEach(function(radio){
//     radio.addEventListener('change',function(){
//         updateShape(radio);
//     });
// });


// function updateShape(receivedRadio){
//     const selectedWrapper = document.querySelector(`.${receivedRadio.value}`);

//     sizeWrappers.forEach(function(sizeWrapper){
//         const inputs = sizeWrapper.querySelectorAll('input');
//         sizeWrapper.classList.add('hidden');

//         inputs.forEach(function(input){
//             input.disabled = true;
//         });
//     });

//     if(receivedRadio.checked === true){
//         selectedWrapper.classList.remove('hidden');
//         const selectedInputs = selectedWrapper.querySelectorAll('input');

//         selectedInputs.forEach(function(input){
//             input.disabled = false;
//         });
//     }
// }



// const checked = document.querySelector('input[name="shape"]:checked');
// updateShape(checked);

const radios = document.querySelectorAll('input[name="shape"]');
const sizeWrappers = document.querySelectorAll('.size-wrapper');
radios.forEach(function(radio){
    radio.addEventListener('change',function(){
        sizeWrappers.forEach(function(sizeWrapper){
            const inputs = sizeWrapper.querySelectorAll('input');
            if(radio.value===){
                radio.classList.add('hidden');
                
            }
        });
    });
});