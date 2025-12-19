/**
 * Formats a number as a currency string (USD).
 * @param value - The price to format.
 * @returns The formatted price string (e.g., "$10.00").
 */
export const formatPrice = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(value)
}
