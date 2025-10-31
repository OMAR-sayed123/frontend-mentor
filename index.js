document.addEventListener('DOMContentLoaded', () => {
  const qtyEl = document.querySelector('.buttons > p');
  const minusBtn = document.querySelector('.minus');
  const plusBtn = document.querySelector('.plus');
  const cartBtn = document.querySelector('.cart');
  const priceEl = document.querySelector('.price');
  const mainImg = document.querySelector('.product-image');
  const thumbs = document.querySelectorAll('.small-image');
  const headerCartIcon = document.querySelector('.icon-cart-header');
  const productTitleEl = document.querySelector('.product-title');

  let qty = parseInt((qtyEl?.textContent || '0').trim(), 10) || 0;
  const cartItems = [];

  const cartDropdown = document.createElement('div');
  cartDropdown.style.position = 'fixed';
  cartDropdown.style.top = '80px';
  cartDropdown.style.right = '10%';
  cartDropdown.style.width = '320px';
  cartDropdown.style.background = '#fff';
  cartDropdown.style.border = '1px solid rgba(0,0,0,0.1)';
  cartDropdown.style.borderRadius = '10px';
  cartDropdown.style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)';
  cartDropdown.style.padding = '16px';
  cartDropdown.style.zIndex = '1000';
  cartDropdown.style.display = 'none';
  cartDropdown.style.maxHeight = '50vh';
  cartDropdown.style.overflowY = 'auto';
  document.body.appendChild(cartDropdown);

  function updateCartDropdownResponsive() {
    const w = window.innerWidth || document.documentElement.clientWidth;
    if (w < 768) {
      cartDropdown.style.left = '12px';
      cartDropdown.style.right = '12px';
      cartDropdown.style.width = 'calc(100% - 24px)';
      cartDropdown.style.top = '72px';
    } else if (w < 1024) {
      cartDropdown.style.left = '';
      cartDropdown.style.right = '5%';
      cartDropdown.style.width = '320px';
      cartDropdown.style.top = '80px';
    } else {
      cartDropdown.style.left = '';
      cartDropdown.style.right = '10%';
      cartDropdown.style.width = '320px';
      cartDropdown.style.top = '80px';
    }
  }
  updateCartDropdownResponsive();
  window.addEventListener('resize', updateCartDropdownResponsive);

  function renderCart() {
    if (!cartItems.length) {
      cartDropdown.innerHTML = '<p style="text-align:center;color:#555;">Your cart is empty</p>';
      return;
    }
    const itemsHtml = cartItems
      .map((it, idx) => {
        const total = (it.price * it.qty).toFixed(2);
        return `
          <div data-index="${idx}" style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <img src="${it.thumb}" alt="thumb" style="width:48px;height:48px;border-radius:8px;object-fit:cover;" />
            <div style="flex:1;">
              <div style="font-size:14px;color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${it.title}</div>
              <div style="font-size:14px;color:#777;">$${it.price.toFixed(2)} x ${it.qty} <strong style="color:#000;">$${total}</strong></div>
            </div>
            <button data-action="remove" style="border:none;background:transparent;color:#c00;cursor:pointer;font-size:12px;">Remove</button>
          </div>
        `;
      })
      .join('');
    cartDropdown.innerHTML = `
      <h3 style="margin:0 0 12px 0;font-size:16px;">Cart</h3>
      <div style="border-top:1px solid rgba(0,0,0,0.1);margin:-8px 0 12px 0;"></div>
      ${itemsHtml}
      <button id="checkoutBtn" style="width:100%;height:44px;border:none;border-radius:8px;background:hsl(26, 100%, 55%);color:#fff;font-weight:600;cursor:pointer;">Checkout</button>
    `;
  }

  function toggleCart(open) {
    if (open === true) {
      renderCart();
      cartDropdown.style.display = 'block';
      return;
    }
    if (open === false) {
      cartDropdown.style.display = 'none';
      return;
    }
    if (cartDropdown.style.display === 'none') {
      renderCart();
      cartDropdown.style.display = 'block';
    } else {
      cartDropdown.style.display = 'none';
    }
  }

  if (plusBtn && qtyEl) {
    plusBtn.addEventListener('click', () => {
      qty += 1;
      qtyEl.textContent = String(qty);
    });
  }

  if (minusBtn && qtyEl) {
    minusBtn.addEventListener('click', () => {
      if (qty > 0) {
        qty -= 1;
        qtyEl.textContent = String(qty);
      }
    });
  }

  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      const priceText = priceEl?.textContent || '';
      const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
      if (!qty) {
        alert('Please select a quantity before adding to cart.');
        return;
      }
      const title = (productTitleEl?.textContent || '').trim() || 'Product';
      const thumb = mainImg?.getAttribute('src') || '';

      const existingIdx = cartItems.findIndex((it) => it.title === title);
      if (existingIdx >= 0) {
        cartItems[existingIdx].qty += qty;
        cartItems[existingIdx].price = price;
        cartItems[existingIdx].thumb = thumb || cartItems[existingIdx].thumb;
      } else {
        cartItems.push({ title, price, qty, thumb });
      }
      qty = 0;
      if (qtyEl) qtyEl.textContent = '0';
      toggleCart(true);
    });
  }

  if (thumbs && mainImg) {
    thumbs.forEach((img) => {
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => {
        if (img.src) {
          mainImg.src = img.src;
        }
        // Visual indicator for active thumbnail without editing CSS file
        thumbs.forEach((t) => (t.style.outline = ''));
        img.style.outline = '2px solid hsl(26, 100%, 55%)';
        img.style.outlineOffset = '2px';
      });
    });
  }

  if (headerCartIcon) {
    headerCartIcon.style.cursor = 'pointer';
    headerCartIcon.addEventListener('click', () => toggleCart());
  }

  cartDropdown.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.getAttribute && target.getAttribute('data-action') === 'remove') {
      const wrapper = target.closest('[data-index]');
      const idx = wrapper ? parseInt(wrapper.getAttribute('data-index') || '-1', 10) : -1;
      if (idx >= 0) {
        cartItems.splice(idx, 1);
        renderCart();
      }
    }
    if (target && target.id === 'checkoutBtn') {
      alert('Checkout is not implemented in this demo.');
    }
  });

  // ================= Lightbox =================
  function getImageList() {
    const list = [];
    thumbs.forEach((t) => list.push(t.getAttribute('src')));
    // Fallback in case thumbs are missing
    if (!list.length && mainImg?.getAttribute('src')) list.push(mainImg.getAttribute('src'));
    return list;
  }

  function createLightbox(initialIndex = 0) {
    const sources = getImageList();
    let index = Math.max(0, Math.min(initialIndex, sources.length - 1));

    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.background = 'rgba(0,0,0,0.75)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '2000';

    const modal = document.createElement('div');
    modal.style.position = 'relative';
    modal.style.background = '#fff0';
    modal.style.padding = '0';
    modal.style.borderRadius = '14px';
    modal.style.maxWidth = '720px';
    modal.style.width = '90%';

    const imgWrap = document.createElement('div');
    imgWrap.style.background = '#fff';
    imgWrap.style.padding = '0';
    imgWrap.style.borderRadius = '14px';
    imgWrap.style.overflow = 'hidden';

    const big = document.createElement('img');
    big.style.display = 'block';
    big.style.width = '100%';
    big.style.height = 'auto';
    big.src = sources[index] || '';
    imgWrap.appendChild(big);

    const btnPrev = document.createElement('button');
    btnPrev.textContent = '‹';
    btnPrev.setAttribute('aria-label', 'Previous image');
    Object.assign(btnPrev.style, {
      position: 'absolute', left: '-18px', top: '40%', transform: 'translateY(-50%)',
      width: '40px', height: '40px', borderRadius: '50%', border: 'none', cursor: 'pointer',
      background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', fontSize: '22px', lineHeight: '40px'
    });

    const btnNext = document.createElement('button');
    btnNext.textContent = '›';
    btnNext.setAttribute('aria-label', 'Next image');
    Object.assign(btnNext.style, {
      position: 'absolute', right: '-18px', top: '40%', transform: 'translateY(-50%)',
      width: '40px', height: '40px', borderRadius: '50%', border: 'none', cursor: 'pointer',
      background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', fontSize: '22px', lineHeight: '40px'
    });

    const btnClose = document.createElement('button');
    btnClose.textContent = '✕';
    btnClose.setAttribute('aria-label', 'Close');
    Object.assign(btnClose.style, {
      position: 'absolute', right: '-10px', top: '-10px',
      width: '34px', height: '34px', borderRadius: '50%', border: 'none', cursor: 'pointer',
      background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', fontSize: '16px'
    });

    const thumbRow = document.createElement('div');
    Object.assign(thumbRow.style, {
      display: 'flex', gap: '14px', justifyContent: 'center', alignItems: 'center',
      padding: '18px 0 0',
    });

    function renderThumbs() {
      thumbRow.innerHTML = '';
      sources.forEach((src, i) => {
        const t = document.createElement('img');
        t.src = src;
        Object.assign(t.style, {
          width: '72px', height: '72px', borderRadius: '10px', objectFit: 'cover', cursor: 'pointer',
          border: i === index ? '2px solid hsl(26, 100%, 55%)' : '2px solid transparent',
          opacity: i === index ? '1' : '0.8'
        });
        t.addEventListener('click', () => {
          index = i; updateImage();
        });
        thumbRow.appendChild(t);
      });
    }

    function updateImage() {
      big.src = sources[index] || '';
      renderThumbs();
    }

    btnPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      index = (index - 1 + sources.length) % sources.length;
      updateImage();
    });
    btnNext.addEventListener('click', (e) => {
      e.stopPropagation();
      index = (index + 1) % sources.length;
      updateImage();
    });
    btnClose.addEventListener('click', () => close());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });

    function keyHandler(ev) {
      if (ev.key === 'Escape') { close(); }
      if (ev.key === 'ArrowLeft') { index = (index - 1 + sources.length) % sources.length; updateImage(); }
      if (ev.key === 'ArrowRight') { index = (index + 1) % sources.length; updateImage(); }
    }

    function close() {
      document.removeEventListener('keydown', keyHandler);
      overlay.remove();
    }

    modal.appendChild(imgWrap);
    modal.appendChild(btnPrev);
    modal.appendChild(btnNext);
    modal.appendChild(btnClose);
    modal.appendChild(thumbRow);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    document.addEventListener('keydown', keyHandler);
    renderThumbs();
  }

  if (mainImg) {
    mainImg.style.cursor = 'zoom-in';
    mainImg.addEventListener('click', () => {
      const imgs = getImageList();
      const currentSrc = mainImg.getAttribute('src');
      const idx = Math.max(0, imgs.indexOf(currentSrc));
      createLightbox(idx);
    });
  }
});
