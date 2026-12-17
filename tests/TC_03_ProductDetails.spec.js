const { test, expect } = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');
const { SearchPage } = require('../pages/SearchPage');
const { ProductPage } = require('../pages/ProductPage');

test('Verify Puma product details', async ({ page }) => {

    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    // Navigate to Myntra
    await homePage.navigateToHomePage();

    // Search for Shoes
    await homePage.searchProduct('Shoes');

    // Get price from search results
    const searchPrice = await searchPage.getPumaProductPrice();
    const finalPrice = searchPrice
        .replace('Rs.', '₹')
        .replace(/\s/g, '');

    // Get discount from search results
    const searchDiscount = await searchPage.getPumaProductDiscount();

    // Open first Puma product in new tab
    const newTab = await searchPage.selectProduct();

    const productPage = new ProductPage(newTab);

    // Get price from product details
    const productTital= await productPage.getProductTitle();
    const detailsPrice = await productPage.getProductPrice();
    const detailsDiscount = await productPage.getProductDiscount();

    // check product title
    await expect(productTital).toBe('Puma');

    // Compare both prices   
    expect(finalPrice).toBe(detailsPrice);

    // compare discounts
    expect(detailsDiscount).toBe(searchDiscount);

    // compare ratings
    const productPageRating= await productPage.getProductRating();
    const searchPageRating= await searchPage.getPumaProductRating();

    expect(productPageRating).toStrictEqual(searchPageRating);
});