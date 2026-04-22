/* Shared store/cart/auth state for static pages */
(function () {
  'use strict';

  var CART_KEY = 'rl_cart_v1';
  var USER_KEY = 'rl_user_v1';

  var PRODUCTS = [
    {
      id: 'blue',
      name: 'Razzaq Luxe Blue',
      price: 49.99,
      image: 'assets/images/product-blue.webp',
      description: 'A cool aquatic Eau de Parfum with clean, crisp energy.'
    },
    {
      id: 'amber',
      name: 'Razzaq Luxe Amber',
      price: 59.99,
      image: 'assets/images/product-amber.webp',
      description: 'A warm oriental blend with rich amber depth and elegance.'
    },
    {
      id: 'desert',
      name: 'Razzaq Luxe Desert',
      price: 54.99,
      image: 'assets/images/product-desert.webp',
      description: 'An earthy oudh-inspired profile for a bold signature trail.'
    },
    {
      id: 'body-lotion',
      name: 'Oz Body Lotion (Unboxed)',
      price: 29.99,
      image: 'assets/images/offer-bottle.webp',
      description: 'Seasonal offer item sold at a lower price due to damaged packaging.'
    }
  ];

  function readJson(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value));
  }

  function getProducts() {
    return PRODUCTS.slice();
  }

  function getProductById(id) {
    return PRODUCTS.find(function (p) { return p.id === id; }) || null;
  }

  function getCart() {
    var cart = readJson(CART_KEY, []);
    return Array.isArray(cart) ? cart : [];
  }

  function saveCart(cart) {
    writeJson(CART_KEY, cart);
  }

  function addToCart(productId, quantity) {
    var qty = Math.max(1, Number(quantity || 1));
    var product = getProductById(productId);
    if (!product) return false;

    var cart = getCart();
    var existing = cart.find(function (item) { return item.productId === productId; });
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ productId: productId, quantity: qty });
    }
    saveCart(cart);
    return true;
  }

  function removeFromCart(productId) {
    var cart = getCart().filter(function (item) { return item.productId !== productId; });
    saveCart(cart);
  }

  function updateQuantity(productId, quantity) {
    var qty = Number(quantity);
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }

    var cart = getCart();
    var item = cart.find(function (entry) { return entry.productId === productId; });
    if (!item) return;

    item.quantity = qty;
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartItemsDetailed() {
    return getCart()
      .map(function (item) {
        var product = getProductById(item.productId);
        if (!product) return null;
        var lineTotal = product.price * item.quantity;
        return {
          productId: item.productId,
          quantity: item.quantity,
          product: product,
          lineTotal: lineTotal
        };
      })
      .filter(Boolean);
  }

  function getCartTotals() {
    var items = getCartItemsDetailed();
    var subtotal = items.reduce(function (sum, item) { return sum + item.lineTotal; }, 0);
    var shipping = subtotal > 0 ? 5.99 : 0;
    var total = subtotal + shipping;

    return {
      items: items,
      subtotal: subtotal,
      shipping: shipping,
      total: total,
      itemCount: items.reduce(function (sum, item) { return sum + item.quantity; }, 0)
    };
  }

  function formatPrice(value) {
    return '$' + Number(value).toFixed(2);
  }

  function getCurrentUser() {
    return readJson(USER_KEY, null);
  }

  function setCurrentUser(user) {
    writeJson(USER_KEY, user);
  }

  function clearCurrentUser() {
    window.localStorage.removeItem(USER_KEY);
  }

  window.RLStore = {
    getProducts: getProducts,
    getProductById: getProductById,
    getCart: getCart,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    updateQuantity: updateQuantity,
    clearCart: clearCart,
    getCartItemsDetailed: getCartItemsDetailed,
    getCartTotals: getCartTotals,
    formatPrice: formatPrice,
    getCurrentUser: getCurrentUser,
    setCurrentUser: setCurrentUser,
    clearCurrentUser: clearCurrentUser
  };
})();
