import {expect} from '@playwright/test'
import {test} from '../fixtures/test.fixture'
import { CheckoutPage } from '../pages/checkout.page'

test('shows order confirmation when checkout is completed', async ({ page, shopPageWithItems, cartPage }) => {

    const checkoutPage = new CheckoutPage(page)
    await shopPageWithItems.cart.click()
    await cartPage.checkoutButton.click()

    await checkoutPage.fillDeliveryDetails({
        fullName: 'bla bla',
        email: 'bla@bla.com',
        address: '123 bla street',
        postcode: 'BL5 3la',
    })
    await checkoutPage.continueToPayment()

    await checkoutPage.fillPaymentDetails({
        cardNumber: '1234123412341234',
        expiry: '0828',
        cvc: '790',
    })
    await checkoutPage.reviewOrder()
    await checkoutPage.pay()

    await expect(checkoutPage.orderConfirmedHeading).toBeVisible()
    await expect(checkoutPage.confirmationMessage).toHaveText(
        /^Your reference is QC-\d+\. Quack — a confirmation email is waddling over to bla@bla\.com\.$/
    )
})