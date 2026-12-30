import { Locator, Page } from "@playwright/test"

export class CartProductComponent {
    readonly root: Locator
    readonly title: Locator
    readonly deleteButton: Locator

    constructor(cartProductCards: Locator){
        this.root = cartProductCards
        this.title = this.root.getByRole('link')
        this.deleteButton = this.root.getByRole('button')
    }

    async clickDelete(){
        await this.deleteButton.click()
    }


}


// 
export class CartPage {
    readonly cartProductCards: Locator
    readonly page: Page
    readonly cartPageHeading: Locator
    readonly emptyCartText: Locator
    readonly checkoutButton: Locator

    constructor(page: Page){
        this.page = page
        this.cartPageHeading = page.getByRole('heading', { name: 'Your cart' })
        this.checkoutButton = page.getByRole('link', {name: 'Checkout'}) 
        this.cartProductCards = page.locator('div.rounded-xl')
        .filter({has: this.page.getByRole('spinbutton')})
        this.emptyCartText = page.getByText('Nothing in here yet — not')
    }

    getProductByTitle(name: string){
        return new CartProductComponent(this.cartProductCards.filter({hasText: name}))
    }
}