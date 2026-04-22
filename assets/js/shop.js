(function () {
  'use strict';

  var PAGE_EXIT_MS = 240;

  function qs(selector) {
    return document.querySelector(selector);
  }

  function qsa(selector) {
    return document.querySelectorAll(selector);
  }

  function getStore() {
    return window.RLStore;
  }

  function initDemoChatbot() {
    if (qs('#demo-chatbot')) return;

    var chatbot = document.createElement('section');
    chatbot.id = 'demo-chatbot';
    chatbot.className = 'demo-chatbot';
    chatbot.setAttribute('aria-label', 'Demo chat assistant');
    chatbot.innerHTML = [
      '<button id="chatbot-toggle" class="demo-chatbot__toggle" type="button" aria-expanded="false" aria-controls="chatbot-panel">',
      '  <img class="demo-chatbot__icon" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect x=%2712%27 y=%2710%27 width=%2740%27 height=%2734%27 rx=%278%27 fill=%27%23ffffff%27 stroke=%27%231a1a1a%27 stroke-width=%273%27/%3E%3Ccircle cx=%2725%27 cy=%2727%27 r=%274%27 fill=%27%231a1a1a%27/%3E%3Ccircle cx=%2739%27 cy=%2727%27 r=%274%27 fill=%27%231a1a1a%27/%3E%3Crect x=%2724%27 y=%2735%27 width=%2716%27 height=%273%27 rx=%271.5%27 fill=%27%231a1a1a%27/%3E%3Cpath d=%27M24 44l-8 10v-10z%27 fill=%27%23ffffff%27 stroke=%27%231a1a1a%27 stroke-width=%273%27 stroke-linejoin=%27round%27/%3E%3Crect x=%2727%27 y=%274%27 width=%2710%27 height=%276%27 rx=%273%27 fill=%27%231a1a1a%27/%3E%3C/svg%3E" alt="" aria-hidden="true" />',
      '  <span class="sr-only">Open chat</span>',
      '</button>',
      '<div id="chatbot-panel" class="demo-chatbot__panel" hidden>',
      '  <p class="demo-chatbot__title">Razzaq Assistant (Demo)</p>',
      '  <p class="demo-chatbot__body">This is a demo chatbot UI. We will implement real chat logic in the next phase.</p>',
      '  <form id="chatbot-form" class="demo-chatbot__form">',
      '    <label class="sr-only" for="chatbot-input">Type message</label>',
      '    <input id="chatbot-input" type="text" placeholder="Ask about products..." autocomplete="off" />',
      '    <button type="submit">Send</button>',
      '  </form>',
      '  <p class="demo-chatbot__hint">Demo only: message handling is not connected yet.</p>',
      '</div>'
    ].join('');

    document.body.appendChild(chatbot);

    var toggleBtn = qs('#chatbot-toggle');
    var panel = qs('#chatbot-panel');
    var form = qs('#chatbot-form');
    var input = qs('#chatbot-input');

    toggleBtn.addEventListener('click', function () {
      var isHidden = panel.hasAttribute('hidden');
      if (isHidden) {
        panel.removeAttribute('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        input.focus();
      } else {
        panel.setAttribute('hidden', '');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (input.value.trim()) {
        showToast('Demo bot only: logic coming soon');
      } else {
        showToast('Type a message first');
      }
      input.value = '';
    });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function navigateWithTransition(url) {
    if (!url) return;
    if (prefersReducedMotion()) {
      window.location.href = url;
      return;
    }
    document.body.classList.add('page-exit');
    window.setTimeout(function () {
      window.location.href = url;
    }, PAGE_EXIT_MS);
  }

  function initPageTransitions() {
    if (!prefersReducedMotion()) {
      document.body.classList.add('page-enter');
    }

    document.addEventListener('click', function (event) {
      var anchor = event.target.closest('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      var href = anchor.getAttribute('href');
      if (!href || href.indexOf('#') === 0 || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;

      var url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.href === window.location.href) return;

      event.preventDefault();
      navigateWithTransition(url.href);
    });
  }

  function showToast(message) {
    var toast = qs('#shop-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      toast.classList.remove('show');
    }, 1800);
  }

  function updateCartCount() {
    var store = getStore();
    if (!store) return;
    var totals = store.getCartTotals();
    qsa('[data-cart-count]').forEach(function (el) {
      el.textContent = String(totals.itemCount);
    });
  }

  function wireGlobalAuthUi() {
    var store = getStore();
    if (!store) return;
    var user = store.getCurrentUser();
    qsa('[data-user-name]').forEach(function (el) {
      el.textContent = user && user.name ? user.name : 'Guest';
    });
  }

  function initIndexPage() {
    var store = getStore();
    if (!store) return;

    qsa('[data-product-id]').forEach(function (card) {
      var productId = card.getAttribute('data-product-id');

      card.addEventListener('click', function (e) {
        var target = e.target;
        if (target && target.closest('.add-cart-btn')) return;
        navigateWithTransition('product.html?id=' + encodeURIComponent(productId));
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateWithTransition('product.html?id=' + encodeURIComponent(productId));
        }
      });
    });

    qsa('.add-cart-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var id = btn.getAttribute('data-add-product');
        if (store.addToCart(id, 1)) {
          updateCartCount();
          showToast('Added to cart');
        }
      });
    });

    var offerBtn = qs('.offer-buy-btn');
    if (offerBtn) {
      offerBtn.addEventListener('click', function () {
        store.addToCart('body-lotion', 1);
        updateCartCount();
        showToast('Offer item added');
      });
    }

    var bagBtn = qs('.nav-bag-btn');
    if (bagBtn) {
      bagBtn.addEventListener('click', function () {
        navigateWithTransition('cart.html');
      });
    }
  }

  function initProductPage() {
    var store = getStore();
    if (!store) return;
    var root = qs('#product-detail-root');
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get('id');
    var product = id ? store.getProductById(id) : null;

    if (!product) {
      root.innerHTML = '<p>Product not found. <a href="index.html#section-products">Back to products</a></p>';
      return;
    }

    root.innerHTML = [
      '<div class="product-detail-card">',
      '  <img src="' + product.image + '" alt="' + product.name + '" />',
      '  <div class="product-detail-content">',
      '    <p class="page-eyebrow">Product Detail</p>',
      '    <h1>' + product.name + '</h1>',
      '    <p>' + product.description + '</p>',
      '    <p class="product-price">' + store.formatPrice(product.price) + '</p>',
      '    <div class="product-detail-actions">',
      '      <button class="btn-primary" id="detail-add-btn" type="button">Add to Cart</button>',
      '      <button class="btn-secondary" id="detail-buy-btn" type="button">Buy Now</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    qs('#detail-add-btn').addEventListener('click', function () {
      store.addToCart(product.id, 1);
      updateCartCount();
      showToast('Added to cart');
    });

    qs('#detail-buy-btn').addEventListener('click', function () {
      store.addToCart(product.id, 1);
      updateCartCount();
      navigateWithTransition('checkout.html');
    });
  }

  function initCartPage() {
    var store = getStore();
    if (!store) return;
    var root = qs('#cart-root');
    if (!root) return;

    function render() {
      var totals = store.getCartTotals();
      if (!totals.items.length) {
        root.innerHTML = '<p>Your cart is empty. <a href="index.html#section-products">Shop perfumes</a></p>';
        updateCartCount();
        return;
      }

      var itemsHtml = totals.items.map(function (item) {
        return [
          '<div class="cart-item">',
          '  <img src="' + item.product.image + '" alt="' + item.product.name + '" />',
          '  <div class="cart-item-main">',
          '    <h3>' + item.product.name + '</h3>',
          '    <p>' + store.formatPrice(item.product.price) + '</p>',
          '    <div class="qty-row">',
          '      <button type="button" data-qty-minus="' + item.productId + '">-</button>',
          '      <span>' + item.quantity + '</span>',
          '      <button type="button" data-qty-plus="' + item.productId + '">+</button>',
          '      <button type="button" class="link-btn" data-remove-item="' + item.productId + '">Remove</button>',
          '    </div>',
          '  </div>',
          '  <p class="cart-line-total">' + store.formatPrice(item.lineTotal) + '</p>',
          '</div>'
        ].join('');
      }).join('');

      root.innerHTML = [
        '<div class="cart-layout">',
        '  <div class="cart-items">' + itemsHtml + '</div>',
        '  <aside class="summary-card">',
        '    <h3>Order Summary</h3>',
        '    <p>Subtotal: ' + store.formatPrice(totals.subtotal) + '</p>',
        '    <p>Shipping: ' + store.formatPrice(totals.shipping) + '</p>',
        '    <p class="summary-total">Total: ' + store.formatPrice(totals.total) + '</p>',
        '    <button id="go-checkout" class="btn-primary" type="button">Proceed to Checkout</button>',
        '  </aside>',
        '</div>'
      ].join('');

      qsa('[data-qty-minus]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-qty-minus');
          var item = store.getCart().find(function (entry) { return entry.productId === id; });
          if (!item) return;
          store.updateQuantity(id, item.quantity - 1);
          render();
        });
      });

      qsa('[data-qty-plus]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-qty-plus');
          var item = store.getCart().find(function (entry) { return entry.productId === id; });
          if (!item) return;
          store.updateQuantity(id, item.quantity + 1);
          render();
        });
      });

      qsa('[data-remove-item]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          store.removeFromCart(btn.getAttribute('data-remove-item'));
          render();
        });
      });

      qs('#go-checkout').addEventListener('click', function () {
        navigateWithTransition('checkout.html');
      });

      updateCartCount();
    }

    render();
  }

  function initCheckoutPage() {
    var store = getStore();
    if (!store) return;
    var root = qs('#checkout-root');
    if (!root) return;

    root.innerHTML = [
      '<div class="summary-card shimmer-card">',
      '  <div class="shimmer-line w-30"></div>',
      '  <div class="shimmer-line w-70"></div>',
      '  <div class="shimmer-line w-55"></div>',
      '  <div class="shimmer-line w-100"></div>',
      '  <div class="shimmer-line w-90"></div>',
      '  <div class="shimmer-line w-45"></div>',
      '</div>'
    ].join('');

    window.setTimeout(function () {
      var totals = store.getCartTotals();
      if (!totals.items.length) {
        root.innerHTML = '<p>Your cart is empty. <a href="index.html#section-products">Add products first</a>.</p>';
        return;
      }

      var user = store.getCurrentUser();
      if (!user) {
        root.innerHTML = '<p>Please <a href="login.html?next=checkout.html">log in</a> to complete checkout.</p>';
        return;
      }

      var list = totals.items.map(function (item) {
        return '<li>' + item.product.name + ' x ' + item.quantity + ' - ' + store.formatPrice(item.lineTotal) + '</li>';
      }).join('');

      root.innerHTML = [
        '<div class="summary-card">',
        '  <p class="page-eyebrow">Checkout</p>',
        '  <h1>Review & Place Order</h1>',
        '  <p>Logged in as <strong>' + user.name + '</strong></p>',
        '  <ul class="checkout-list">' + list + '</ul>',
        '  <p>Subtotal: ' + store.formatPrice(totals.subtotal) + '</p>',
        '  <p>Shipping: ' + store.formatPrice(totals.shipping) + '</p>',
        '  <p class="summary-total">Total: ' + store.formatPrice(totals.total) + '</p>',
        '  <button id="place-order-btn" class="btn-primary" type="button">Place Order</button>',
        '</div>'
      ].join('');

      qs('#place-order-btn').addEventListener('click', function () {
        store.clearCart();
        updateCartCount();
        root.innerHTML = [
          '<div class="summary-card success-card">',
          '  <p class="success-badge">Order Confirmed</p>',
          '  <h2 class="success-title">Order placed successfully</h2>',
          '  <p class="success-note">Thank you for shopping with Razzaq Luxe.</p>',
          '  <p><a href="welcome.html">Go to welcome page</a></p>',
          '</div>'
        ].join('');
      });
    }, prefersReducedMotion() ? 0 : 460);
  }

  function initLoginPage() {
    var store = getStore();
    if (!store) return;
    var form = qs('#login-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = qs('#login-name');
      var emailInput = qs('#login-email');
      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      if (!name || !email) return;

      store.setCurrentUser({ name: name, email: email });
      var card = qs('.summary-card');
      if (card) {
        card.classList.add('success-card');
        var badge = document.createElement('p');
        badge.className = 'success-badge';
        badge.textContent = 'Signed In';
        card.insertBefore(badge, card.firstChild.nextSibling);
      }
      showToast('Login successful');
      var params = new URLSearchParams(window.location.search);
      var next = params.get('next') || 'welcome.html';
      window.setTimeout(function () {
        navigateWithTransition(next);
      }, prefersReducedMotion() ? 0 : 560);
    });
  }

  function initLogoutPage() {
    var store = getStore();
    if (!store) return;
    store.clearCurrentUser();
    var target = qs('#logout-message');
    if (target) {
      target.textContent = 'You have been logged out successfully.';
      target.classList.add('success-pop');
    }
    var card = qs('.summary-card');
    if (card) card.classList.add('success-card');
  }

  function init() {
    initDemoChatbot();
    initPageTransitions();
    updateCartCount();
    wireGlobalAuthUi();

    var page = document.body.getAttribute('data-page');
    if (page === 'home') initIndexPage();
    if (page === 'product') initProductPage();
    if (page === 'cart') initCartPage();
    if (page === 'checkout') initCheckoutPage();
    if (page === 'login') initLoginPage();
    if (page === 'logout') initLogoutPage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
