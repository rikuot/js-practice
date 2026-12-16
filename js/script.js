const button = document.querySelector('.check');
const size = document.querySelector('.size');
const sizeArea = document.querySelector('.size-area');
const paperArea = document.querySelector('.paper-area');
const optionArea = document.querySelector('.option-area');
button.addEventListener('click',function(){
    const params = new URLSearchParams();
    let hasError = false;
    const errors = document.querySelectorAll('.oldError');
    errors.forEach(function(error){
        error.remove();
    });
    if(size.value===""){
        showError(sizeArea,"サイズを入力せよ");
        hasError=true;
    }else{
        params.set('size',size.value);
    }

    const radio = document.querySelector('input[name="paper"]:checked');
    if(radio===null){
        showError(paperArea,"用紙入力せよ");
        hasError=true;
    }else{
        params.set('paper',radio.value);
    }

    const options = document.querySelectorAll('input[name="option"]:checked');
    if(options.length===0){
        showError(optionArea,"加工入力せよ");
        hasError=true;
    }else{
        options.forEach(function(option){
            params.append('option',option.value);
        });
    }

    if(hasError===true){
        return;
    }
    window.location.href=`next.html?${params.toString()}`;
});
function showError(target,message){
    const pTag = document.createElement('p');
    pTag.textContent=message;
    pTag.style.padding='16px';
    pTag.style.color='red';
    target.append(pTag);
    pTag.classList.add('oldError');
}
