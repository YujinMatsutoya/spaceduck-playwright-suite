import {Page, Locator, expect} from '@playwright/test'
import { HeaderComponent } from './components/header.component'

export class ProductCardComponent {
    readonly root: Locator
    readonly titleLink: Locator
    // readonly image: Locator
    // readonly price: Locator
    readonly addToCartButton: Locator

    constructor(cardLocator: Locator){
        this.root = cardLocator
        this.titleLink = this.root.locator('a[href*="/product/"]').filter({ hasNot: this.root.page().locator('img')})
        this.addToCartButton = this.root.getByRole('button', { name: 'Add to cart' })
    }

    async addToCart(){
        await this.addToCartButton.click()
    }

    async selectProduct(){
        await this.titleLink.click()
    }

}

export class ShopPage{
    readonly page: Page
    readonly productCards: Locator
    readonly searchField: Locator
    readonly spaceFilter: Locator
    readonly allFilter: Locator
    readonly header: HeaderComponent

    readonly cart: Locator

    constructor(page: Page){
        this.page = page
        this.productCards = page.locator('div.rounded-xl').filter({has: this.page.getByRole('button', {name: 'Add to cart'})})
        this.searchField = page.getByRole('textbox', { name: 'Search products' })
        this.spaceFilter = page.getByText('space', { exact: true })
        this.allFilter = page.getByText('all', { exact: true })
        this.header = new HeaderComponent(page)
        this.cart = page.getByRole('link', { name: /^Cart/ })
    }

    getProductCard(name: string): ProductCardComponent {
        return new ProductCardComponent(this.productCards.filter({hasText: name}))
    }

    async goto(){
        await this.page.goto('')
        // wait for React to attach its event handlers (hydration)
        await expect.poll(() => this.searchField.evaluate(
            el => Object.keys(el).some(key => key.startsWith('__reactProps'))
        ), {timeout: 15000}).toBe(true)
    }

}
