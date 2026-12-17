const { test, expect } = require('@playwright/test');

const selectors = {

    // Search result locators
    productList: '.product-productMetaInfo',
    productCard: '.product-base',
    productName: '.product-brand',
    productPrice: '.product-discountedPrice',
    productDiscount: '.product-discountPercentage',
    productRating: '.product-ratingsContainer > span'

};

class SearchPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.products = page.locator(selectors.productList);
        this.productCards = page.locator(selectors.productCard);
        this.productBrands = page.locator(selectors.productName);
        this.productRating = page.locator(selectors.productRating).first();
        
    }

    // Page Actions

    async verifySearchResults() {
        await expect(this.products.first()).toBeVisible();
    }

    async getProductBrands() {
        return await this.productBrands.allTextContents();
    }

    async selectProduct() {

        const pumaProduct = this.productCards.filter({
            hasText: 'Puma'
        });

        //console.log(pumaProduct);
        
        const newPagePromise = this.page.context().waitForEvent('page');

        await pumaProduct.first().click();

        const newPage = await newPagePromise;

        // await newPage.waitForLoadState();

        return newPage;
    }

    async getPumaProduct() {
        return this.productCards.filter({
            hasText: 'Puma'
        }).first();
    }

    async getPumaProductPrice() {
        const pumaProduct = await this.getPumaProduct();
        return await pumaProduct.locator(selectors.productPrice).innerText();
    }

    async getPumaProductDiscount() {
        const pumaProduct = await this.getPumaProduct();
        return await pumaProduct.locator(selectors.productDiscount).innerText();
    }

    async getPumaProductRating(){        
       
        return await this.productRating.innerText();        
    }

}

module.exports = { SearchPage };

// actions or operations in page.