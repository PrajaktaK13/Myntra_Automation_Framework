
// Locators
const selectors = {
    searchBox: 'input[placeholder="Search for products, brands and more"]',
    genderRadioButton: '.common-customRadio.gender-label',
    categoryCheckbox: (page,category) =>
        page.locator('.common-customCheckbox')
            .filter({ hasText: category }),
     filters: '.filter-summary-filter'

};

class HomePage {

    constructor(page) {
        this.page = page;
        this.appliedFilters = page.locator(selectors.filters);
    }

    async navigateToHomePage() {
        await this.page.goto('/');
    }

    async searchProduct(productName) {
        const searchBox = this.page.locator(selectors.searchBox);
        await searchBox.fill(productName);
        await searchBox.press('Enter');
    }

    async filterGender(gender) {
        let genderButton;
        switch (gender) {
            case 'Men':
                genderButton = this.page.locator(selectors.genderRadioButton).nth(0);
                break;

            case 'Women':
                genderButton = this.page.locator(selectors.genderRadioButton).nth(1);
                break;

            case 'Boys':
                genderButton = this.page.locator(selectors.genderRadioButton).nth(2);
                break;

            case 'Girls':
                genderButton = this.page.locator(selectors.genderRadioButton).nth(3);
        }

        await genderButton.click();
        return genderButton;
    }

   async categoryCheck(category) {
    const checkCategory = selectors.categoryCheckbox(this.page, category);

    await checkCategory.click();    

    return {
        locator: checkCategory,
        name: category
    };
}
     async getAppliedFilters(){
        return await this.appliedFilters.allTextContents();
    }
}

module.exports = { HomePage };

