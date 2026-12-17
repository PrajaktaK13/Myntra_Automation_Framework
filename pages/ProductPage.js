const selectors = {
    product: {
        title: '.pdp-title',
        price: '.pdp-price',
        discount: '.pdp-discount',
        rating: '.index-overallRating > div'
    }
};

class ProductPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.productTitle = page.locator(selectors.product.title);
        this.productPrice = page.locator(selectors.product.price);
        this.productDiscount = page.locator(selectors.product.discount);
        this.productRating = page.locator(selectors.product.rating).first();
    }

    // Page Actions
    async getProductTitle() {
        return await this.productTitle.innerText();
    }

    async getProductPrice() {
        return await this.productPrice.innerText();
    }

    async getProductDiscount() {
        return await this.productDiscount.innerText();
    }

    async getProductRating() {
        return await this.productRating.innerText();
    }



}

module.exports = { ProductPage };