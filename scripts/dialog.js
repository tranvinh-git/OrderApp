const dialogRef = document.getElementById("dialogOrderConfirmed");
const sidebarRef = document.getElementById("sidebarId");

function openDialog() {

    dialogRef.showModal();
    sidebarRef.classList.add("invisible")
    myBasketDishes = [];
    renderBasket();
}

function closeDialog() {

    dialogRef.close();
}
