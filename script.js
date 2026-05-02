let myBasketDishes = [];



function renderAllDishes() {
    renderCategory('Burger', 'burgerDishes');
    renderCategory('Pizza', 'pizzaDishes');
    renderCategory('Salad', 'saladDishes');
    updateBasketView();
}

function renderCategory(category, containerID){
    let containerRef = document.getElementById(containerID);
    containerRef.innerHTML = "";
    for (let index = 0; index < myDishes[category].length; index++) {
        containerRef.innerHTML += getDishesTemplate(index, category);
    }
}


function pushToBasket(index, categoryName) {
    let dishes = myDishes[categoryName][index];

    let basketIndex = myBasketDishes.findIndex(item => item.name === dishes.name);

    if (basketIndex !== -1) {
        myBasketDishes[basketIndex].amount++;
    }
    else {
        myBasketDishes.push({ ...dishes, category: categoryName });
    }
    renderBasket();
}

function renderBasket() {
    let basketRef = document.getElementById('basket');
    basketRef.innerHTML = "";

    for (let i = 0; i < myBasketDishes.length; i++) {

        if (myBasketDishes[i].amount > 1) {
            basketRef.innerHTML += getBasketDishesAmount(i);
        }
        else {
            basketRef.innerHTML += getBasketDishes(i);
        }
    }

    updateBasketView();
    renderPrices();
    updateDishButtons(); 
}

function updateDishButtons() {
    for (let category in myDishes) {
        for (let index = 0; index < myDishes[category].length; index++) {
            let buttonSpan = document.getElementById(`dishButton-${category}-${index}`);
            if (buttonSpan) {
                buttonSpan.innerHTML = renderDishButton(index, category);
            }
        }
    }
}

function increaseAmount(index) {
    myBasketDishes[index].amount++;
    renderBasket();
}

function decreaseAmount(index) {
    if (myBasketDishes[index].amount > 1) {
        myBasketDishes[index].amount--;
    }
    else{
        myBasketDishes.splice(index, 1);
    }
    renderBasket();
}

function removeFromBasket(index) {
    myBasketDishes[index].amount = 1;
    myBasketDishes.splice(index, 1);
    renderBasket();
}

function renderPrices() {
    let subtotal = 0
    let deliveryFee = myBasketDishes.length > 0 ? 4.99 : 0;
    for (let dish of myBasketDishes) {
        subtotal += dish.price * dish.amount;
    }
    let total = subtotal + deliveryFee;
    document.getElementById('subtotal').innerHTML = `${subtotal.toFixed(2)}€`;
    document.getElementById('deliveryFee').innerHTML = `${deliveryFee.toFixed(2)}€`;
    document.getElementById('total').innerHTML = `${total.toFixed(2)}€`;
    document.getElementById('buyNow').innerHTML = `Buy Now (${total.toFixed(2)}€)`;
    document.getElementById('all-items').innerHTML = ` (${total.toFixed(2)}€)`;   
}

function updateBasketView() {
    let basketEmpty = document.getElementById('basketEmpty');
    let basketFilled = document.getElementById('basketFilled');

    if (myBasketDishes.length === 0) {
        basketEmpty.style.display = 'block';
        basketFilled.style.display = 'none';
    } else {
        basketEmpty.style.display = 'none';
        basketFilled.style.display = 'block';
    }
}

function renderDishButton(index, category) {
    let basketIndex = myBasketDishes.findIndex(item => item.name === myDishes[category][index].name);

    if (basketIndex !== -1) {
        return getDishButtonAmount(basketIndex);
    } else {
        return getDishButton(index, category);
    }
}

