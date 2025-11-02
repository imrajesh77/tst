// js/templates.js

/**
 * Generates the HTML string for a single product card to be displayed in grids.
 * Used on products.html and related products sections.
 *
 * @param {Object} product - The product object containing id, name, shortDescription, images, price, and category.
 * @returns {string} - An HTML string representing a Bootstrap card for the product.
 */
function createProductCardHtml(product) {
    // Ensure product has at least one image, use a placeholder if not
    const imageUrl = product.images && product.images.length > 0
        ? product.images[0]
        : "https://via.placeholder.com/400x300/cccccc/ffffff?text=No+Image";

    // Show price if available, otherwise nothing or "Contact for quote" for brevity in card
    const priceHtml = product.price
        ? `<p class="fw-bold text-primary mb-0">${product.price}</p>`
        : ''; // No price for product cards, encourage clicking for detail page

    return `
        <div class="col-md-6 col-lg-4 col-xl-3">
            <a href="product-details.html?id=${product.id}" class="card h-100 border-0 shadow-sm text-decoration-none product-card">
                <img src="${imageUrl}" class="card-img-top rounded-top" alt="${product.name}">
                <div class="card-body">
                    <h3 class="card-title h5 fw-bold text-dark">${product.name}</h3>
                    <p class="card-text text-secondary">${product.shortDescription}</p>
                    ${priceHtml}
                </div>
                <div class="card-footer bg-white border-0 pt-0">
                    <span class="badge bg-primary rounded-pill">${product.category}</span>
                </div>
            </a>
        </div>
    `;
}

/**
 * Generates the main HTML content for a single product's detail page.
 * This function is designed to be injected into a pre-existing structure on product-details.html.
 * Note: For this specific request, the product-details.html structure is quite fixed.
 * So, this function will focus on the dynamic parts within the main content area,
 * rather than creating the entire page from scratch.
 *
 * @param {Object} product - The product object with all its details.
 * @returns {Object} - An object containing HTML snippets for different parts of the product detail page.
 */
function createProductDetailContent(product) {
    const defaultImage = "https://via.placeholder.com/800x600/cccccc/ffffff?text=No+Image";
    const mainImageUrl = product.images && product.images.length > 0 ? product.images[0] : defaultImage;

    // Generate thumbnails HTML
    const thumbnailsHtml = product.images.map(imgSrc => `
        <img src="${imgSrc}" class="img-thumbnail rounded-sm shadow-sm cursor-pointer"
             alt="${product.name} thumbnail" style="width:80px;height:60px;object-fit:cover;"
             onclick="document.getElementById('productMainImage').src = this.src;">
    `).join('');

    // Generate specifications table rows
    const specsHtml = Object.entries(product.specifications).map(([key, value]) => `
        <tr>
            <th scope="row" class="fw-normal text-start">${key}</th>
            <td>${value}</td>
        </tr>
    `).join('');

    return {
        mainImageSrc: mainImageUrl,
        productTitle: product.name,
        productShortDescription: product.shortDescription,
        productDetailedDescription: product.detailedDescription,
        productThumbnailsHtml: thumbnailsHtml,
        productSpecificationsHtml: specsHtml,
        productPrice: product.price ? `Price: ${product.price}` : "Price: Contact for Quote",
        modalProductName: product.name // For the quote request modal
    };
}

// Global helper for smooth scrolling (can be used on any page)
function smoothScrollTo(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80, // Adjust for fixed header height
            behavior: 'smooth'
        });
    }
}