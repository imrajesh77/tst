// js/main.js

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation Toggle ---
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.getElementById('navbarNav');

    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', () => {
            // Bootstrap 5 handles the 'show' class and aria-expanded internally
            // We only need to trigger the Bootstrap collapse component
        });

        // Optional: Close nav menu when a link is clicked on small screens
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            });
        });
    }

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            smoothScrollTo(this.getAttribute('href'));
        });
    });

    // --- Scroll-to-Top Button Visibility (Example for a fictional button) ---
    // If you add a button like <button id="scrollToTopBtn" class="btn btn-primary rounded-circle" style="display:none; position:fixed; bottom:20px; right:20px;">^</button>
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { // Show button after scrolling 300px
                scrollToTopBtn.style.display = 'block';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Simple Carousel Logic for Testimonials (Homepage) ---
    // This assumes the testimonials are just a grid with hover, but if you want
    // a true JS-driven carousel (not Bootstrap's), here's a basic concept.
    // For the homepage, we used Bootstrap's carousel for client logos.
    // If you meant a custom one for testimonials, you'd need a specific structure.
    // For now, let's assume Bootstrap's client carousel is the primary one,
    // and the testimonials are static cards as per the HTML.

    // --- Contact Form Validation and Alert Message (for contact.html or modal forms) ---
    const contactForm = document.getElementById('contactForm'); // Assuming a form with this ID on contact.html
    const quoteForm = document.querySelector('#requestQuoteModal form'); // For the product detail page modal

    function setupFormValidation(formElement) {
        if (formElement) {
            formElement.addEventListener('submit', function(event) {
                event.preventDefault(); // Prevent default form submission

                let isValid = true;
                const formInputs = formElement.querySelectorAll('input, textarea');
                formInputs.forEach(input => {
                    if (input.hasAttribute('required') && !input.value.trim()) {
                        isValid = false;
                        input.classList.add('is-invalid'); // Bootstrap validation class
                    } else {
                        input.classList.remove('is-invalid');
                    }
                });

                if (isValid) {
                    // Simulate form submission
                    alert('Thank you for your message! We will get back to you shortly.');
                    formElement.reset(); // Clear the form
                    // Optionally close modal if this was a modal form
                    const modalElement = formElement.closest('.modal');
                    if (modalElement) {
                        const bsModal = bootstrap.Modal.getInstance(modalElement);
                        if (bsModal) bsModal.hide();
                    }
                    console.log("Form submitted successfully (simulated).");
                } else {
                    alert('Please fill in all required fields.');
                }
            });
        }
    }

    setupFormValidation(contactForm);
    setupFormValidation(quoteForm);


    // --- Product Details Page Specific Logic ---
    // Check if we are on the product details page by looking for its unique body ID
    if (document.body.id === 'product-details-page') {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');

        if (!productId) {
            displayProductNotFound("No product ID found in URL.");
            return;
        }

        const product = PRODUCTS.find(p => p.id === productId);

        if (!product) {
            displayProductNotFound(`Product with ID "${productId}" not found.`);
            return;
        }

        // Use the template functions to populate the page
        const productContent = createProductDetailContent(product);

        document.getElementById('productPageTitle').textContent = `${product.name} - TST Technologies`;
        document.querySelector('meta[name="description"]').setAttribute('content', product.shortDescription);
        document.getElementById('breadcrumbProductName').textContent = product.name;
        document.getElementById('productTitle').textContent = productContent.productTitle;
        document.getElementById('productShortDescription').textContent = productContent.productShortDescription;
        document.getElementById('productDetailedDescription').innerHTML = productContent.productDetailedDescription;

        const productMainImage = document.getElementById('productMainImage');
        productMainImage.src = productContent.mainImageSrc;
        productMainImage.alt = product.name;

        const productThumbnails = document.getElementById('productThumbnails');
        productThumbnails.innerHTML = productContent.productThumbnailsHtml;

        document.getElementById('productSpecifications').innerHTML = productContent.productSpecificationsHtml;
        document.getElementById('productPrice').textContent = productContent.productPrice;
        document.getElementById('modalProductName').textContent = productContent.modalProductName;


        // Highlight active thumbnail
        productThumbnails.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG') {
                productThumbnails.querySelectorAll('img').forEach(img => img.classList.remove('active'));
                e.target.classList.add('active');
            }
        });
        // Set initial active thumbnail
        if(productThumbnails.firstElementChild) {
            productThumbnails.firstElementChild.classList.add('active');
        }


        // Related Products
        const relatedProductGrid = document.getElementById('relatedProductGrid');
        const noRelatedProductsMessage = document.getElementById('noRelatedProductsMessage');
        const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3); // Get up to 3 related

        if (relatedProducts.length > 0) {
            relatedProducts.forEach(relatedP => {
                relatedProductGrid.innerHTML += createProductCardHtml(relatedP); // Use the template function
            });
            noRelatedProductsMessage.classList.add('d-none');
        } else {
            relatedProductGrid.innerHTML = '';
            noRelatedProductsMessage.classList.remove('d-none');
        }

        // Helper function for product not found
        function displayProductNotFound(message) {
            document.getElementById('productPageTitle').textContent = "Product Not Found - TST Technologies";
            document.getElementById('productTitle').textContent = "Product Not Found";
            document.getElementById('breadcrumbProductName').textContent = "Not Found";
            document.getElementById('productShortDescription').textContent = message;
            document.getElementById('productMainImage').src = "https://via.placeholder.com/800x600/cccccc/ffffff?text=Product+Not+Found";
            document.getElementById('productMainImage').alt = "Product Not Found";
            document.getElementById('productDetailedDescription').innerHTML = "<p>Please check the URL or browse our <a href='products.html'>products page</a>.</p>";
            document.getElementById('productSpecifications').innerHTML = "";
            document.getElementById('productPrice').textContent = "";
            const relatedSection = document.querySelector('.related-products');
            if (relatedSection) relatedSection.remove();
            console.error(message);
        }
    }
});