// Baker's House - Interactive Website Script

document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            menuToggle.textContent = navLinks.classList.contains("open") ? "Close" : "Menu";
        });
    }

    // 2. Interactive Cake Stand (Home Page)
    const activeImg = document.getElementById("active-cake-img");
    const activeTitle = document.getElementById("active-design-title");
    const activeTag = document.getElementById("active-design-tag");
    const prevBtn = document.getElementById("prev-design");
    const nextBtn = document.getElementById("next-design");
    const thumbButtons = document.querySelectorAll("#thumb-strip .thumb-btn");
    const flavourChips = document.querySelectorAll("#flavour-grid .choice-chip");
    const sizeChips = document.querySelectorAll("#size-grid .choice-chip");
    const qtyMinus = document.getElementById("qty-minus");
    const qtyPlus = document.getElementById("qty-plus");
    const qtyValue = document.getElementById("qty-value");
    const cakeMessageInput = document.getElementById("cake-message");
    const estimatedPriceEl = document.getElementById("estimated-price");
    const summaryBtn = document.getElementById("summary-btn");
    const orderReceipt = document.getElementById("order-receipt");
    const receiptText = document.getElementById("receipt-text");

    if (activeImg && estimatedPriceEl) {
        const designs = [
            {
                title: "Blush Rose Swirl Cake",
                tag: "Signature Buttercream",
                img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80"
            },
            {
                title: "Belgian Dark Truffle Drip",
                tag: "Bestseller Chocolate",
                img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
            },
            {
                title: "Berry & Cream Velvet",
                tag: "Festive Favourite",
                img: "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=900&q=80"
            },
            {
                title: "Pastel Birthday Theme Cake",
                tag: "Custom Toppers",
                img: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=80"
            },
            {
                title: "Garden Floral Celebration",
                tag: "Anniversary Special",
                img: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=900&q=80"
            },
            {
                title: "Swirled Cupcake Gift Box",
                tag: "Party Favours",
                img: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=80"
            }
        ];

        let currentDesignIndex = 0;
        let selectedFlavour = "Vanilla / Pineapple";
        let basePrice = 450;
        let selectedSize = "1/2 kg (Serves 5-6)";
        let sizeMultiplier = 1;
        let fixedPrice = 0;
        let quantity = 1;

        function renderDesign(index) {
            currentDesignIndex = (index + designs.length) % designs.length;
            const design = designs[currentDesignIndex];
            activeImg.src = design.img;
            activeImg.alt = design.title;
            activeTitle.textContent = design.title;
            activeTag.textContent = design.tag;

            thumbButtons.forEach(function (btn, idx) {
                btn.classList.toggle("active", idx === currentDesignIndex);
            });
        }

        function calculateTotal() {
            const unitPrice = fixedPrice > 0 ? fixedPrice : Math.round(basePrice * sizeMultiplier);
            return unitPrice * quantity;
        }

        function updatePriceDisplay() {
            const total = calculateTotal();
            estimatedPriceEl.textContent = "Rs. " + total.toLocaleString("en-IN");
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                renderDesign(currentDesignIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                renderDesign(currentDesignIndex + 1);
            });
        }

        thumbButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const idx = parseInt(btn.getAttribute("data-index"), 10);
                renderDesign(idx);
            });
        });

        flavourChips.forEach(function (chip) {
            chip.addEventListener("click", function () {
                flavourChips.forEach(function (c) { c.classList.remove("active"); });
                chip.classList.add("active");
                selectedFlavour = chip.getAttribute("data-flavour");
                basePrice = parseFloat(chip.getAttribute("data-base")) || 450;
                updatePriceDisplay();
            });
        });

        sizeChips.forEach(function (chip) {
            chip.addEventListener("click", function () {
                sizeChips.forEach(function (c) { c.classList.remove("active"); });
                chip.classList.add("active");
                selectedSize = chip.getAttribute("data-size");
                sizeMultiplier = parseFloat(chip.getAttribute("data-mult")) || 0;
                fixedPrice = parseFloat(chip.getAttribute("data-fixed")) || 0;
                updatePriceDisplay();
            });
        });

        if (qtyMinus && qtyPlus && qtyValue) {
            qtyMinus.addEventListener("click", function () {
                if (quantity > 1) {
                    quantity -= 1;
                    qtyValue.textContent = quantity;
                    updatePriceDisplay();
                }
            });

            qtyPlus.addEventListener("click", function () {
                if (quantity < 20) {
                    quantity += 1;
                    qtyValue.textContent = quantity;
                    updatePriceDisplay();
                }
            });
        }

        if (summaryBtn && orderReceipt && receiptText) {
            summaryBtn.addEventListener("click", function () {
                const designName = designs[currentDesignIndex].title;
                const msg = cakeMessageInput && cakeMessageInput.value.trim()
                    ? cakeMessageInput.value.trim()
                    : "None";
                const total = calculateTotal().toLocaleString("en-IN");

                receiptText.textContent =
                    "Design: " + designName +
                    " | Flavour: " + selectedFlavour +
                    " | Size: " + selectedSize +
                    " | Quantity: " + quantity +
                    " | Message: " + msg +
                    " | Estimated Total: Rs. " + total;

                orderReceipt.classList.remove("hidden");
            });
        }

        updatePriceDisplay();
    }

    // 3. Contact Inquiry Form (Contact Page)
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("cust-name").value.trim();
            const weight = document.getElementById("cake-weight").value.trim();
            const orderTypeEl = contactForm.querySelector('input[name="Order Type"]:checked');
            const orderType = orderTypeEl ? orderTypeEl.value : "Pickup";

            formFeedback.textContent =
                "Thank you, " + name + "! Your " + orderType.toLowerCase() +
                " inquiry for a " + weight + " kg eggless cake has been received. " +
                "We will confirm availability shortly—or call/WhatsApp +91 87070 15286.";

            contactForm.reset();
        });
    }
});
