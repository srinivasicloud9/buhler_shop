import productsData from '~/assets/data/products.json'

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    imageUrl: string;
    description?: string;
}

/**
 * Composable for managing and retrieving product data.
 * @returns {Object} An object containing product data and helper functions.
 */
export const useProducts = () => {
    const categoryMap: Record<string, string> = {
        'machine_roller': 'Roller',
        'machine_sorter': 'Optical Sorters',
        'machine_dryer': 'Dryers',
        'machine_die_casting': 'Die Casting Machines'
    }

    const transformedProducts = productsData.map(product => ({
        ...product,
        category: categoryMap[product.category] || product.category
    }))

    const products = ref<Product[]>(transformedProducts)

    /**
     * Groups products by their category.
     * @returns {Record<string, Product[]>} An object where keys are category names and values are arrays of products.
     */
    const getProductsByCategory = () => {
        const grouped: Record<string, Product[]> = {}
        products.value.forEach(product => {
            if (!grouped[product.category]) {
                grouped[product.category] = []
            }
            grouped[product.category]!.push(product)
        })
        return grouped
    }

    /**
     * Finds a product by its ID.
     * @param {string} id - The ID of the product to find.
     * @returns {Product | undefined} The product object if found, otherwise undefined.
     */
    const getProductById = (id: string) => {
        return products.value.find(p => p.id === id)
    }

    return {
        products,
        getProductsByCategory,
        getProductById
    }
}
