let cart = [];
let cartItem = [];

const DisplayProduct = (products) => {
  let show = ``;
  products.forEach((item) => {
    show += ` <!-- Card -->
    <div class="col-md-3">
      <div class="card shadow-sm">
        <img src="${item.image}" class="card-img-top">
        <div class="card-body">
          <h6>${item.name}</h6>
          <p class="small text-muted">${item.discription.substring(0, 35)}....</p>
          <p class="text-success">$${item.price}</p>
          <button onclick="AddtoCart (${item.id})" class="btn btn-warning w-100">Add to cart</button>
        </div>
      </div>
    </div>`;
  });
  document.getElementById("product-show").innerHTML = show;
  Updatecart();
};

fetch("https://laomphannya240-ops.github.io/testapi/")
  .then((res) => res.json())
  .then((data) => {
    cart = data;
    DisplayProduct(cart);
  })
  .catch((err) => console.log(err));

// add to cart
const AddtoCart = (productId) => {

  const product = cart.find((p) => p.id === productId);
  const itemCart = cartItem.find((p) => p.id === productId);
  if (itemCart) {
    itemCart.qty += 1;
  } else {
    cartItem.push({ ...product, qty: 1 });
  }
  Updatecart();
  Swal.fire({
    title: `${product.name} added to cart!`,
    text: "You can view your cart to see the added item.",
    icon: "success",
  });
};

// update  cart

const Updatecart = () => {
  const tocart = document.getElementById("tocart");
  const cart_count = document.getElementById("crat-count");
  const total_iitem = cartItem.reduce((sum, item) => sum + item.qty, 0);
  cart_count.innerHTML = total_iitem;
  let show = ``;
  let show_item = ``;
  if (cartItem.length === 0) {
    tocart.innerHTML = `<h5 class="text-center text-danger-emphasis">No item in cart</h5>`;
    show += `<div class="d-flex justify-content-between">
        <strong>Total Items:</strong>
        <span>0</span>
      </div>
      <div class="d-flex justify-content-between">
        <strong>Total Price:</strong>
        <span>$0.00</span>
      </div>

      <button onclick="Checkout()" class="btn btn-warning w-100 mt-3">
        Checkout
      </button>`;
    document.getElementById("cart-summary").innerHTML = show;
  } else {
    cartItem.forEach((item) => {
      show_item += `<div class="card p-2 mb-3 border-0 shadow-sm">
        <div class="row g-2 align-items-center">

          <div class="col-4">
            <img src="${item.image}" alt="${item.name}"
              class="img-fluid rounded" style="height:80px; object-fit:cover; width:80px;">
          </div>

          <div class="col-5">
            <h6 class="mb-1">${item.name}</h6>
            <small class="text-muted">$${item.price.toFixed(2)}</small>

            <div class="d-flex align-items-center mt-1">

              <button onclick="UpdatqtyCart(${item.id}, -1)" class="btn btn-sm btn-outline-secondary">-</button>
              <span class="mx-2">${item.qty}</span>
              <button onclick="UpdatqtyCart(${item.id}, 1)" class="btn btn-sm btn-outline-secondary">+</button>
            </div>
          </div>

          <div class="col-3 text-end">
            <button onclick="RemoveCart(${item.id})" class="btn btn-sm btn-danger">
              <i class="bi bi-trash"></i>
            </button>
          </div>

        </div>
      </div>`;
    });
    tocart.innerHTML = show_item;
    let subtotal = cartItem.reduce((sum, pro) => sum + pro.price * pro.qty, 0);
    show += `<div class="d-flex justify-content-between">
        <strong>Total Items:</strong>
        <span>${total_iitem}</span>
      </div>
      <div class="d-flex justify-content-between">
        <strong>Total Price:</strong>
        <span>$${subtotal.toFixed(2)}</span>
      </div>

      <button onclick="Checkout()" class="btn btn-warning w-100 mt-3">
        Checkout
      </button>`;
    document.getElementById("cart-summary").innerHTML = show;
  }
};

// remove cart
const RemoveCart = (productId) => {
  console.log(productId);

  cartItem = cartItem.filter((data) => data.id !== productId)
  console.log(cartItem);
  Updatecart();
}

const UpdatqtyCart = (productId, change) => {

  const item = cartItem.find((prd) => prd.id === productId);
  if (item) {

    item.qty += change;
    if (item.qty < 1) {
      RemoveCart(productId);
    }
    console.log(item);
    Updatecart();

  } else {
    Updatecart();
  }
}


const Checkout = () => {
  const totalItems = cartItem.reduce((sum, item) => sum + item.qty, 0);

  if (totalItems === 0) {
    Swal.fire({
      icon: "error",
      title: "No items in cart",
      text: "Please add items before checkout",
    });
    return;
  }

  Swal.fire({
    title: "Are you sure?",
    text: "Do you want to checkout?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, checkout",
  }).then((result) => {

    if (result.isConfirmed) {
      Swal.fire({
        title: "Checkout successful!",
        text: "Thank you for your order 🎉",
        icon: "success",
      });

      cartItem = [];
      Updatecart();

    } else {
      Swal.fire({
        icon: "info",
        title: "Cancelled",
        text: "Your cart is still محفوظ 😊",
      });
    }

  });
};

document.getElementById("search_product").addEventListener("input", function(e){
  const search_value = e.target.value.toLowerCase();
  const is_found = cart.filter((prd)=> prd.name.toLowerCase().includes(search_value));
 if(is_found.length > 0){
   DisplayProduct(is_found);
   document.getElementById("not-prd").innerHTML = "";
 }else{
  document.getElementById("not-prd").innerHTML = "No product found";
  document.getElementById("product-show").innerHTML = "";
 }
})





