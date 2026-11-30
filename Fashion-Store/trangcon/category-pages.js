
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // 1. DANH SÁCH SẢN PHẨM
    // =========================================

    const catalogProducts = {
        clothes: [
            ["cl-01","Áo thun Essential","Áo thun",250000,320000,"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85","BÁN CHẠY"],
            ["cl-02","Sơ mi Oxford Minimal","Áo sơ mi",390000,450000,"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",""],
            ["cl-03","Áo khoác Denim","Áo khoác",590000,690000,"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85","MỚI"],
            ["cl-04","Áo polo Classic","Áo polo",320000,390000,"https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=900&q=85",""],
            ["cl-05","Áo len Knitwear","Áo len",480000,550000,"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",""],
            ["cl-06","Quần âu Straight Fit","Quần dài",520000,620000,"https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=85",""],
            ["cl-07","Quần Jeans Everyday","Quần jeans",490000,590000,"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85","BÁN CHẠY"],
            ["cl-08","Áo khoác Blazer","Áo khoác",790000,890000,"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",""],
            ["cl-09","Áo thun Oversize","Áo thun",290000,350000,"https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85",""],
            ["cl-10","Quần short Casual","Quần short",350000,420000,"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=85","MỚI"]
        ],

        shoes: [
            ["sh-01","Sneaker Classic Red","Sneaker",650000,750000,"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85","BÁN CHẠY"],
            ["sh-02","Sneaker Minimal White","Sneaker",720000,820000,"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",""],
            ["sh-03","Giày chạy bộ Active","Thể thao",890000,990000,"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85","MỚI"],
            ["sh-04","Giày da Oxford","Giày da",1050000,1190000,"https://images.unsplash.com/photo-1614252369475-531eccf9c2c5?auto=format&fit=crop&w=900&q=85",""],
            ["sh-05","Loafer Everyday","Giày lười",790000,890000,"https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=900&q=85",""],
            ["sh-06","Sandal Urban","Sandal",420000,490000,"https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=85",""],
            ["sh-07","High-top Street","Sneaker",850000,950000,"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",""],
            ["sh-08","Giày Slip-on","Giày lười",560000,650000,"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",""],
            ["sh-09","Sandal Minimal","Sandal",460000,530000,"https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=900&q=85",""],
            ["sh-10","Sneaker Retro","Sneaker",920000,1050000,"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85","ĐƯỢC YÊU THÍCH"]
        ],

        accessories: [
            ["ac-01","Đồng hồ Classic","Đồng hồ",890000,990000,"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85","BÁN CHẠY"],
            ["ac-02","Kính mát Minimal","Kính mắt",390000,450000,"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",""],
            ["ac-03","Túi đeo chéo Daily","Túi xách",590000,690000,"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85","MỚI"],
            ["ac-04","Vòng cổ Silver","Trang sức",320000,390000,"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",""],
            ["ac-05","Thắt lưng Leather","Thắt lưng",450000,520000,"https://images.unsplash.com/photo-1624222247344-550fb8b2c5a3?auto=format&fit=crop&w=900&q=85",""],
            ["ac-06","Ví da Compact","Ví",420000,490000,"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",""],
            ["ac-07","Mũ lưỡi trai Basic","Mũ",250000,300000,"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85",""],
            ["ac-08","Túi Tote Canvas","Túi xách",290000,350000,"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",""],
            ["ac-09","Nhẫn Minimal","Trang sức",280000,330000,"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",""],
            ["ac-10","Khăn choàng Soft","Khăn",350000,420000,"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85",""]
        ]
    };


    // =========================================
    // 2. KHAI BÁO VÀ KẾT NỐI HTML
    // =========================================

    const CART_KEY = "fashionStoreCart";
    const OLD_CART_KEY = "fashionStoreCategoryCart";

    const category = document.body.dataset.category;

    const productGrid = document.getElementById("productGrid");
    const searchInput = document.getElementById("productSearch");
    const sortSelect = document.getElementById("sortProducts");
    const emptyState = document.getElementById("emptyState");
    const visibleCount = document.getElementById("visibleCount");

    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    const menuBtn = document.getElementById("mobileMenuBtn");
    const navigation = document.getElementById("mainNavigation");


    // =========================================
    // 3. HÀM HỖ TRỢ
    // =========================================

    function money(value) {
        return new Intl.NumberFormat("vi-VN").format(value) + "đ";
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[char];
        });
    }

    function readCart() {
        try {
            const data = JSON.parse(localStorage.getItem(CART_KEY));
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error("Lỗi đọc giỏ hàng:", error);
            return [];
        }
    }

    // Tìm ảnh sản phẩm trong danh sách sản phẩm
    function findCatalogImage(productId) {
        for (const products of Object.values(catalogProducts)) {
            const product = products.find(function (entry) {
                return String(entry[0]) === String(productId);
            });

            if (product && product[5]) {
                return product[5];
            }
        }

        return "";
    }

    // Chuẩn hóa dữ liệu giỏ hàng
    function normalizeCartItem(item) {
        item = item || {};

        const image =
            item.image ||
            item.imageUrl ||
            item.img ||
            item.thumbnail ||
            item.productImage ||
            findCatalogImage(item.id);

        return {
            id: item.id,
            name: item.name || item.title || "Sản phẩm",
            price: Number(item.price) || 0,
            image: image || "",
            size: item.size || "M",
            quantity: Math.max(1, Number(item.quantity ?? item.qty) || 1)
        };
    }


    // =========================================
    // 4. CHUYỂN GIỎ HÀNG CŨ SANG GIỎ HÀNG CHUNG
    // =========================================

    function migrateOldCart() {
        try {
            const oldData = JSON.parse(localStorage.getItem(OLD_CART_KEY));

            if (!Array.isArray(oldData) || oldData.length === 0) {
                return;
            }

            const cart = readCart().map(normalizeCartItem);

            oldData.forEach(function (oldItem) {
                const item = normalizeCartItem(oldItem);

                const found = cart.find(function (product) {
                    return String(product.id) === String(item.id) &&
                        product.size === item.size;
                });

                if (found) {
                    found.quantity += item.quantity;
                } else {
                    cart.push(item);
                }
            });

            localStorage.setItem(CART_KEY, JSON.stringify(cart));
            localStorage.removeItem(OLD_CART_KEY);

        } catch (error) {
            console.error("Lỗi chuyển giỏ hàng cũ:", error);
        }
    }


    // =========================================
    // 5. LƯU GIỎ HÀNG
    // =========================================

    function saveCart(cart) {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
            updateCartUI();
        } catch (error) {
            console.error("Không thể lưu giỏ hàng:", error);
            alert("Không thể lưu giỏ hàng. Vui lòng kiểm tra trình duyệt.");
        }
    }


    // =========================================
    // 6. HIỂN THỊ DANH SÁCH SẢN PHẨM
    // =========================================

    function renderProducts() {
        if (!productGrid) return;

        let items = [...(catalogProducts[category] || [])];

        const keyword = searchInput
            ? searchInput.value.trim().toLocaleLowerCase("vi")
            : "";

        items = items.filter(function (product) {
            return product[1].toLocaleLowerCase("vi").includes(keyword) ||
                product[2].toLocaleLowerCase("vi").includes(keyword);
        });

        const sortValue = sortSelect ? sortSelect.value : "";

        if (sortValue === "price-asc") {
            items.sort(function (a, b) {
                return a[3] - b[3];
            });
        }

        if (sortValue === "price-desc") {
            items.sort(function (a, b) {
                return b[3] - a[3];
            });
        }

        if (sortValue === "name") {
            items.sort(function (a, b) {
                return a[1].localeCompare(b[1], "vi");
            });
        }

        if (visibleCount) {
            visibleCount.textContent = items.length;
        }

        if (emptyState) {
            emptyState.hidden = items.length !== 0;
        }

        productGrid.innerHTML = items.map(function (product) {
            return `
                <div class="col-6 col-md-4 col-lg-3">
                    <article class="product-card">

                        <div class="product-photo-wrap">
                            <img
                                class="product-photo"
                                src="${product[5]}"
                                alt="${escapeHTML(product[1])}"
                                loading="lazy"
                                onerror="this.onerror=null;this.src='https://placehold.co/700x900/f0eee8/777?text=FASHION+STORE';"
                            >

                            ${product[6]
                                ? `<span class="product-badge">${escapeHTML(product[6])}</span>`
                                : ""
                            }
                        </div>

                        <div class="product-info">

                            <p class="product-category">
                                ${escapeHTML(product[2])}
                            </p>

                            <h3 class="product-name">
                                ${escapeHTML(product[1])}
                            </h3>

                            <div class="product-price-row">
                                <span class="product-price">
                                    ${money(product[3])}
                                </span>

                                <del class="product-old-price">
                                    ${money(product[4])}
                                </del>
                            </div>

                            <button
                                class="add-to-cart"
                                type="button"
                                data-add="${product[0]}"
                            >
                                THÊM VÀO GIỎ +
                            </button>

                        </div>
                    </article>
                </div>
            `;
        }).join("");
    }


    // =========================================
    // 7. HIỂN THỊ GIỎ HÀNG
    // =========================================

    function updateCartUI() {
        const cart = readCart().map(normalizeCartItem);

        const count = cart.reduce(function (sum, item) {
            return sum + item.quantity;
        }, 0);

        const total = cart.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        if (cartCount) {
            cartCount.textContent = count;
        }

        if (cartTotal) {
            cartTotal.textContent = money(total);
        }

        if (!cartItems) return;

        if (cart.length === 0) {
            cartItems.innerHTML = `
                <p class="text-secondary small">
                    Giỏ hàng hiện chưa có sản phẩm.
                </p>
            `;
            return;
        }

        cartItems.innerHTML = cart.map(function (item) {
            return `
                <div class="cart-item">

                    <img
                        src="${escapeHTML(item.image || "https://placehold.co/300x360/f0eee8/777?text=FASHION")}"
                        alt="${escapeHTML(item.name)}"
                        loading="lazy"
                        decoding="async"
                        onerror="this.onerror=null;this.src='https://placehold.co/300x360/f0eee8/777?text=FASHION';"
                    >

                    <div class="cart-item-info">

                        <h3>${escapeHTML(item.name)}</h3>

                        <p>${money(item.price)}</p>

                        <small>
                            Phân loại: ${escapeHTML(item.size)}
                        </small>

                        <div class="cart-quantity">

                            <button
                                type="button"
                                data-cart-action="decrease"
                                data-id="${escapeHTML(item.id)}"
                                data-size="${escapeHTML(item.size)}"
                            >−</button>

                            <span>${item.quantity}</span>

                            <button
                                type="button"
                                data-cart-action="increase"
                                data-id="${escapeHTML(item.id)}"
                                data-size="${escapeHTML(item.size)}"
                            >+</button>

                        </div>
                    </div>

                    <button
                        class="cart-remove"
                        type="button"
                        data-cart-action="remove"
                        data-id="${escapeHTML(item.id)}"
                        data-size="${escapeHTML(item.size)}"
                        aria-label="Xóa ${escapeHTML(item.name)}"
                    >×</button>

                </div>
            `;
        }).join("");
    }


    // =========================================
    // 8. THÔNG BÁO THÊM SẢN PHẨM
    // =========================================

    function showToast(message) {
        const toastMessage = document.getElementById("toastMessage");
        const toastElement = document.getElementById("addedToast");

        if (toastMessage && toastElement && window.bootstrap) {
            toastMessage.textContent = message;

            bootstrap.Toast.getOrCreateInstance(toastElement, {
                delay: 2200
            }).show();
        } else {
            console.log(message);
        }
    }


    // =========================================
    // 9. THÊM SẢN PHẨM VÀO GIỎ
    // =========================================

    if (productGrid) {
        productGrid.addEventListener("click", function (event) {
            const button = event.target.closest("[data-add]");

            if (!button) return;

            const product = (catalogProducts[category] || []).find(
                function (item) {
                    return item[0] === button.dataset.add;
                }
            );

            if (!product) return;

            const cart = readCart().map(normalizeCartItem);

            // Mặc định size M để tương thích với trang chủ
            const size = "M";

            const found = cart.find(function (item) {
                return String(item.id) === String(product[0]) &&
                    item.size === size;
            });

            if (found) {
                found.quantity += 1;

                // Bổ sung ảnh nếu sản phẩm cũ trong localStorage chưa có trường image.
                if (!found.image) {
                    found.image = product[5];
                }

                if (!found.name) {
                    found.name = product[1];
                }

                if (!found.price) {
                    found.price = product[3];
                }
            } else {
                cart.push({
                    id: product[0],
                    name: product[1],
                    price: product[3],
                    image: product[5],
                    size: size,
                    quantity: 1
                });
            }

            saveCart(cart);

            showToast('Đã thêm "' + product[1] + '" vào giỏ hàng.');
        });
    }


    // =========================================
    // 10. TĂNG, GIẢM VÀ XÓA SẢN PHẨM
    // =========================================

    if (cartItems) {
        cartItems.addEventListener("click", function (event) {
            const button = event.target.closest("[data-cart-action]");

            if (!button) return;

            const action = button.dataset.cartAction;
            const id = button.dataset.id;
            const size = button.dataset.size || "M";

            const cart = readCart().map(normalizeCartItem);

            const index = cart.findIndex(function (item) {
                return String(item.id) === String(id) &&
                    item.size === size;
            });

            if (index === -1) return;

            if (action === "increase") {
                cart[index].quantity += 1;
            }

            if (action === "decrease") {
                cart[index].quantity -= 1;

                if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
            }

            if (action === "remove") {
                cart.splice(index, 1);
            }

            saveCart(cart);
        });
    }


    // =========================================
    // 11. TÌM KIẾM VÀ SẮP XẾP
    // =========================================

    if (searchInput) {
        searchInput.addEventListener("input", renderProducts);
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", renderProducts);
    }


    // =========================================
    // 12. ĐỒNG BỘ GIỎ HÀNG GIỮA CÁC TAB
    // =========================================

    window.addEventListener("storage", function (event) {
        if (event.key === CART_KEY || event.key === null) {
            updateCartUI();
        }
    });


    // =========================================
    // 13. MENU ĐIỆN THOẠI
    // =========================================

    if (menuBtn && navigation) {
        menuBtn.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("open");

            menuBtn.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("open");
                menuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }


    // =========================================
    // 14. KHỞI CHẠY
    // =========================================

    migrateOldCart();
    renderProducts();
    updateCartUI();

});
