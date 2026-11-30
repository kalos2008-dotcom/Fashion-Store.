/* =====================================================
   FASHION STORE - MAIN JAVASCRIPT
   GSAP + ScrollTrigger
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================================
       1. DỮ LIỆU SẢN PHẨM
    ===================================================== */

    const products = [
        {
            id: 1,
            name: "Áo thun Essential",
            category: "clothes",
            categoryName: "Quần áo",
            price: 250000,
            oldPrice: 320000,
            image: "images/aoessentinal.webp",
            tag: "BÁN CHẠY"
        },
        {
            id: 2,
            name: "Áo sơ mi Minimal",
            category: "clothes",
            categoryName: "Quần áo",
            price: 390000,
            oldPrice: 450000,
            image: "images/aosomi.webp",
            tag: "MỚI"
        },
        {
            id: 3,
            name: "Áo khoác Urban",
            category: "clothes",
            categoryName: "Quần áo",
            price: 590000,
            oldPrice: 0,
            image: "images/aokhoac.webp",
            tag: ""
        },
        {
            id: 4,
            name: "Sneaker Classic",
            category: "shoes",
            categoryName: "Giày dép",
            price: 650000,
            oldPrice: 750000,
            image: "images/giay1.webp",
            tag: "BÁN CHẠY"
        },
        {
            id: 5,
            name: "Giày Minimal White",
            category: "shoes",
            categoryName: "Giày dép",
            price: 720000,
            oldPrice: 0,
            image: "images/giay2.webp",
            tag: "MỚI"
        },
        {
            id: 6,
            name: "Giày Streetwear",
            category: "shoes",
            categoryName: "Giày dép",
            price: 850000,
            oldPrice: 950000,
            image: "images/giay3.jpg",
            tag: ""
        },
        {
            id: 7,
            name: "Đồng hồ Classic",
            category: "accessories",
            categoryName: "Phụ kiện",
            price: 890000,
            oldPrice: 990000,
            image: "images/dongho1.webp",
            tag: "NỔI BẬT"
        },
        {
            id: 8,
            name: "Phụ kiện Everyday",
            category: "accessories",
            categoryName: "Phụ kiện",
            price: 190000,
            oldPrice: 0,
            image: "images/pk1.webp",
            tag: ""
        }
    ];

    /* =====================================================
       2. KHAI BÁO ELEMENT
    ===================================================== */

    const $ = selector => document.querySelector(selector);
    const $$ = selector => document.querySelectorAll(selector);

    const productGrid = $("#productGrid");
    const resultCount = $("#resultCount");
    const noResults = $("#noResults");

    const searchForm = $("#searchForm");
    const searchInput = $("#searchInput");

    const cartCount = $("#cartCount");
    const cartList = $("#cartList");
    const cartTotal = $("#cartTotal");

    const cartModal = $("#cartModal");
    const checkoutModal = $("#checkoutModal");
    const receiptModal = $("#receiptModal");

    let currentFilter = "all";
    let currentSearch = "";

    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem("fashionStoreCart")) || [];

        if (!Array.isArray(cart)) {
            cart = [];
        }
    } catch (error) {
        cart = [];
    }

    /* =====================================================
       3. HÀM TIỆN ÍCH
    ===================================================== */

    function formatPrice(price) {
        return Number(price).toLocaleString("vi-VN") + "đ";
    }

    function saveCart() {
        localStorage.setItem("fashionStoreCart", JSON.stringify(cart));
    }

    function showToast(message) {
        const toast = $("#toast");

        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(showToast.timer);

        showToast.timer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }

    /* =====================================================
       4. HIỂN THỊ SẢN PHẨM
    ===================================================== */

    function renderProducts() {
        if (!productGrid) return;

        const filteredProducts = products.filter(product => {
            const matchCategory =
                currentFilter === "all" ||
                product.category === currentFilter;

            const keyword = currentSearch.toLowerCase();

            const matchSearch =
                product.name.toLowerCase().includes(keyword) ||
                product.categoryName.toLowerCase().includes(keyword);

            return matchCategory && matchSearch;
        });

        productGrid.innerHTML = "";

        filteredProducts.forEach(product => {
            const card = document.createElement("article");

            card.className = "product-card";

            card.innerHTML = `
                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    ${product.tag
                    ? `<span class="product-tag">${product.tag}</span>`
                    : ""
                }
                </div>

                <div class="product-info">
                    <p class="product-category">
                        ${product.categoryName}
                    </p>

                    <h3 class="product-name">
                        ${product.name}
                    </h3>

                    <div class="product-prices">
                        <span class="product-price">
                            ${formatPrice(product.price)}
                        </span>

                        ${product.oldPrice
                    ? `<del class="product-old">${formatPrice(product.oldPrice)}</del>`
                    : ""
                }
                    </div>

                    <button
                        class="add-line"
                        type="button"
                        data-action="add"
                        data-id="${product.id}"
                    >
                        Thêm vào giỏ hàng +
                    </button>
                </div>
            `;

            productGrid.appendChild(card);
        });

        if (resultCount) {
            resultCount.textContent =
                `${filteredProducts.length.toString().padStart(2, "0")} sản phẩm`;
        }

        if (noResults) {
            noResults.hidden = filteredProducts.length !== 0;
        }
    }

    /* =====================================================
       5. LỌC SẢN PHẨM
    ===================================================== */

    function setFilter(filter) {
        currentFilter = filter;
        currentSearch = "";

        if (searchInput) {
            searchInput.value = "";
        }

        $$(".filter-btn").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === filter
            );
        });

        renderProducts();
    }

    $$(".filter-btn").forEach(button => {
        button.addEventListener("click", () => {
            setFilter(button.dataset.filter);
        });
    });

    $$("[data-footer-filter]").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            setFilter(link.dataset.footerFilter);

            $("#products")?.scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    /* =====================================================
       6. TÌM KIẾM SẢN PHẨM
    ===================================================== */

    if (searchForm) {
        searchForm.addEventListener("submit", event => {
            event.preventDefault();

            currentSearch = searchInput?.value.trim() || "";

            renderProducts();

            $("#products")?.scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            currentSearch = searchInput.value.trim();
            renderProducts();
        });
    }

    /* =====================================================
       7. ĐÓNG / MỞ MODAL
    ===================================================== */

    function openModal(modal) {
        if (!modal) return;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        const focusable = modal.querySelector(
            "button, input, select, textarea"
        );

        focusable?.focus();
    }

    function closeModal(modal) {
        if (!modal) return;

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");

        if (!$(".modal-backdrop.active")) {
            document.body.classList.remove("modal-open");
        }
    }

    $$("[data-close]").forEach(button => {
        button.addEventListener("click", () => {
            const modal = document.getElementById(button.dataset.close);
            closeModal(modal);
        });
    });

    $$(".modal-backdrop").forEach(modal => {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                closeModal(modal);
            }
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            $$(".modal-backdrop.active").forEach(modal => {
                closeModal(modal);
            });
        }
    });

    /* =====================================================
       8. GIỎ HÀNG
    ===================================================== */

    function addToCart(id, size = "M") {
        const product = products.find(item => item.id === Number(id));

        if (!product) return;

        const existingItem = cart.find(item =>
            item.id === product.id && item.size === size
        );

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size: size,
                quantity: 1
            });
        }

        saveCart();
        renderCart();

        showToast("Đã thêm sản phẩm vào giỏ hàng.");
    }

    function renderCart() {
        if (!cartList) return;

        cartList.innerHTML = "";

        let totalQuantity = 0;
        let totalPrice = 0;

        cart.forEach(item => {
            totalQuantity += item.quantity;
            totalPrice += item.price * item.quantity;

            const row = document.createElement("div");

            row.className = "cart-row";

            row.innerHTML = `
                <img src="${item.image}" alt="${item.name}">

                <div>
                    <p class="cart-item-name">${item.name}</p>

                    <p class="cart-item-price">
                        ${formatPrice(item.price)} · Size ${item.size}
                    </p>

                    <div class="qty-controls">
                        <button
                            type="button"
                            data-cart-action="decrease"
                            data-id="${item.id}"
                            data-size="${item.size}"
                            aria-label="Giảm số lượng"
                        >−</button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            data-cart-action="increase"
                            data-id="${item.id}"
                            data-size="${item.size}"
                            aria-label="Tăng số lượng"
                        >+</button>
                    </div>
                </div>

                <button
                    class="remove-item"
                    type="button"
                    data-cart-action="remove"
                    data-id="${item.id}"
                    data-size="${item.size}"
                    aria-label="Xóa sản phẩm"
                >×</button>
            `;

            cartList.appendChild(row);
        });

        if (cart.length === 0) {
            cartList.innerHTML = `
                <div class="cart-empty">
                    Giỏ hàng của bạn đang trống.
                </div>
            `;
        }

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

        if (cartTotal) {
            cartTotal.textContent = formatPrice(totalPrice);
        }

        if ($("#checkoutTotal")) {
            $("#checkoutTotal").textContent = formatPrice(totalPrice);
        }

        const checkoutButton = $("#checkoutOpenBtn");

        if (checkoutButton) {
            checkoutButton.disabled = cart.length === 0;
        }

        saveCart();
    }

    function updateCart(id, size, action) {
        const item = cart.find(item =>
            item.id === Number(id) && item.size === size
        );

        if (!item) return;

        if (action === "increase") {
            item.quantity++;
        }

        if (action === "decrease") {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(cartItem =>
                    !(cartItem.id === Number(id) && cartItem.size === size)
                );
            }
        }

        if (action === "remove") {
            cart = cart.filter(cartItem =>
                !(cartItem.id === Number(id) && cartItem.size === size)
            );
        }

        renderCart();
    }

    $("#openCartBtn")?.addEventListener("click", () => {
        renderCart();
        openModal(cartModal);
    });

    cartList?.addEventListener("click", event => {
        const button = event.target.closest("[data-cart-action]");

        if (!button) return;

        updateCart(
            button.dataset.id,
            button.dataset.size,
            button.dataset.cartAction
        );
    });

    /* =====================================================
       9. THÊM SẢN PHẨM VÀO GIỎ
    ===================================================== */

    productGrid?.addEventListener("click", event => {
        const button = event.target.closest('[data-action="add"]');

        if (!button) return;

        addToCart(button.dataset.id);
    });

    /* =====================================================
       10. THANH TOÁN COD
    ===================================================== */

    // Kiểm tra trạng thái đăng nhập
    function isUserLoggedIn() {
        try {
            const session = JSON.parse(
                localStorage.getItem("fashionStoreSession")
            );

            return Boolean(session && session.id);
        } catch (error) {
            return false;
        }
    }

    // Mở bảng nhập thông tin giao hàng
    function openCheckoutAfterLogin() {
        renderCart();
        openModal(checkoutModal);
    }

    // Khi nhấn nút thanh toán
    $("#checkoutOpenBtn")?.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Giỏ hàng đang trống.");
            return;
        }

        // Chưa đăng nhập: yêu cầu đăng nhập
        if (!isUserLoggedIn()) {
            closeModal(cartModal);

            // Mở bảng đăng nhập có sẵn
            document.querySelector("[data-auth-open]")?.click();

            return;
        }

        // Đã đăng nhập: mở bảng nhập địa chỉ
        closeModal(cartModal);
        openCheckoutAfterLogin();
    });

    // Sau khi đăng nhập thành công, tự động mở bảng nhập địa chỉ
    window.addEventListener("fashionstore:login-success", () => {
        if (cart.length > 0) {
            openCheckoutAfterLogin();
        }
    });

    $("#checkoutForm")?.addEventListener("submit", event => {
        event.preventDefault();

        if (cart.length === 0) {
            showToast("Không có sản phẩm để đặt hàng.");
            return;
        }

        const name = $("#customerName").value.trim();
        const phone = $("#customerPhone").value.trim();
        const city = $("#customerCity").value.trim();
        const address = $("#customerAddress").value.trim();

        if (!name || !phone || !city || !address) {
            showToast("Vui lòng điền đầy đủ thông tin.");
            return;
        }

        const total = cart.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);

        const orderCode = "FS" + Date.now().toString().slice(-8);

        const orderItems = cart.map(item => `
            <div>
                ${escapeHTML(item.name)} (Size ${escapeHTML(item.size)})
                × ${item.quantity}
                — ${formatPrice(item.price * item.quantity)}
            </div>
        `).join("");

        $("#receiptContent").innerHTML = `
            <p><strong>Mã đơn hàng:</strong> ${orderCode}</p>
            <p><strong>Người nhận:</strong> ${escapeHTML(name)}</p>
            <p><strong>Số điện thoại:</strong> ${escapeHTML(phone)}</p>
            <p><strong>Địa chỉ:</strong> ${escapeHTML(address)}, ${escapeHTML(city)}</p>

            <hr>

            <strong>Sản phẩm:</strong>
            ${orderItems}

            <hr>

            <p><strong>Tổng thanh toán:</strong> ${formatPrice(total)}</p>
            <p><strong>Thanh toán:</strong> COD</p>
        `;

        closeModal(checkoutModal);

        cart = [];
        saveCart();
        renderCart();

        $("#checkoutForm").reset();

        openModal(receiptModal);
    });

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    /* =====================================================
       11. MENU DI ĐỘNG
    ===================================================== */

    const menuToggle = $("#menuToggle");
    const mainNav = $("#mainNav");

    menuToggle?.addEventListener("click", () => {
        if (!mainNav) return;

        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"
        );
    });

    $$(".main-nav a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav?.classList.remove("open");
            menuToggle?.setAttribute("aria-expanded", "false");
        });
    });

    /* =====================================================
       12. HIỆU ỨNG GSAP
    ===================================================== */

    function initAnimations() {
        if (typeof gsap === "undefined") return;

        if (typeof ScrollTrigger !== "undefined") {
            gsap.registerPlugin(ScrollTrigger);
        }

        gsap.from(".hero-eyebrow", {
            y: 25,
            opacity: 0,
            duration: 0.8,
            delay: 0.2,
            ease: "power3.out"
        });

        gsap.from(".hero-title", {
            y: 55,
            opacity: 0,
            duration: 1,
            delay: 0.35,
            ease: "power3.out"
        });

        gsap.from(".hero-copy", {
            y: 25,
            opacity: 0,
            duration: 0.8,
            delay: 0.65
        });

        gsap.from(".hero-cta", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            delay: 0.8
        });

        if (typeof ScrollTrigger !== "undefined") {
            gsap.utils.toArray(".reveal").forEach(element => {
                gsap.from(element, {
                    y: 35,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        once: true
                    }
                });
            });
        }
    }

    /* =====================================================
       13. KHỞI TẠO
    ===================================================== */

    renderProducts();
    renderCart();
    initAnimations();

});
