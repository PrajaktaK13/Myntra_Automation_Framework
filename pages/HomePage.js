
// Locators
const selectors = {
    searchBox: 'input[placeholder="Search for products, brands and more"]'
};

class HomePage {

    constructor(page) {
        this.page = page;
    }

    async navigateToHomePage() {
        await this.page.goto('/');
    }

    async searchProduct(productName) {
        const searchBox = this.page.locator(selectors.searchBox);
        await searchBox.fill(productName);
        await searchBox.press('Enter');
    }
}

module.exports = { HomePage };

//git ignore first
// 