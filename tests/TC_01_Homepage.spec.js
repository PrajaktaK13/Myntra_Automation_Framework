

const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test('Verify Myntra homepage', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();

    await expect(page).toHaveTitle(/Myntra/i);

    await homePage.searchProduct('Shoes');

    await expect(page).toHaveURL(/shoes/i);

});

