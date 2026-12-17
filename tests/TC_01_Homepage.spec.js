

const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test('Verify Myntra homepage', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();

    await expect(page).toHaveTitle(/Myntra/i);    

    await homePage.searchProduct('Shoes');

    await expect(page).toHaveURL(/shoes/i);

    const gender = await homePage.filterGender('Boys');

    await expect(gender).toBeChecked();

    const category = await homePage.categoryCheck('Casual Shoes');

    await expect(category.locator).toBeChecked(); 

    const brand = await homePage.categoryCheck('Lil Lollipop');     
    
    await expect(brand.locator).toBeChecked();

    const colour = await homePage.categoryCheck('Green');     
    
    await expect(colour.locator).toBeChecked();

    const appliedFilters= await homePage.getAppliedFilters();

    await expect(appliedFilters).toContain(category.name);
    await expect(appliedFilters).toContain(brand.name);
    await expect(appliedFilters).toContain(colour.name);

});

