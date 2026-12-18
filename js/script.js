
    const height = document.querySelector('.height');
    const width = document.querySelector('.width');
    const quantity = document.querySelector('.quantity');
const paperPrices = {
    art:0.01,
    cast:0.015
}
function calculatePrice(){
    const radio = document.querySelector('input[name="paper"]:checked');
    const heightNum = Number(height.value);
    const widthNum = Number(width.value);
    const quantityNum = Number(quantity.value);
    const unitPrice = paperPrices[radio.value];
    const totalValue = heightNum*widthNum*quantityNum*unitPrice
    const priceView = document.querySelector('.price');
    priceView.textContent=totalValue;
};
calculatePrice();