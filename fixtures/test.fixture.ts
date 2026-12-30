import {test as base} from '@playwright/test'
import { CartPage } from '../pages/cart.page'
import { ShopPage } from '../pages/shop.page'

type MyFixture = {
    shopPage: ShopPage
    cartPage: CartPage
    shopPageWithItems: ShopPage
}

export const test = base.extend<MyFixture>({
    
    shopPage: async({page}, use) => {
        await use(new ShopPage(page))
    },

    cartPage: async({page}, use) => {
        await use(new CartPage(page))
    },

    shopPageWithItems: async({page}, use)=> {
        const shopPage = new ShopPage(page)
        await shopPage.goto()
        await shopPage.getProductCard('Classic Yellow Duck').addToCart()
        await use(shopPage)
    }
})