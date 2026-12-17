const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchPage } = require('../pages/SearchPage');

test('Verify Myntra Search', async ({ page }) => {

    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    // Step 1: Navigate to Myntra
    await homePage.navigateToHomePage();

    // Step 2: Search for Shoes
    await homePage.searchProduct('Shoes');

    // Step 3: Verify search results
    await searchPage.verifySearchResults();

    // Step 4: Get all product brands
    const productBrands = await searchPage.getProductBrands();

    //console.log('Product Brands:', productBrands);

    // Step 5: Verify Puma brand is available
    const productPage = await searchPage.selectProduct();


    // Verify product details page is opened   

    await expect(productPage).toHaveURL(/\/buy$/i);
    console.log(productPage.url());

});

// assertions


