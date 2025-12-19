import type { Product } from './useProducts'

/**
 * Composable for managing the shopping cart state.
 * Uses persistent state to track items across the application.
 * @returns {Object} Cart state and methods.
 */
export const useCart = () => {
    const cartItems = useState<Product[]>('cart', () => [])

    /**
     * Adds a product to the cart.
     * @param {Product} product - The product to add.
     */
    const addToCart = (product: Product) => {
        cartItems.value.push(product)
    }

    /**
     * Removes a product from the cart at the specified index.
     * @param {number} index - The index of the item to remove.
     */
    const removeFromCart = (index: number) => {
        cartItems.value.splice(index, 1)
    }

    /**
     * Computed property returning the number of items in the cart.
     * @type {ComputedRef<number>}
     */
    const cartCount = computed(() => cartItems.value.length)

    return {
        cartItems,
        addToCart,
        removeFromCart,
        cartCount
    }
}
