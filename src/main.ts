import axios from 'axios'
import type { Product, ProductsResponse } from './types'
import './style.css'

let allProducts: Product[] = []

async function fetchProducts(): Promise<Product[]> {
  const response = await axios.get<ProductsResponse>('https://dummyjson.com/products?limit=100')
  return response.data.products
}

function renderProducts(products: Product[]): void {
  const app = document.getElementById('app')!
  app.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${product.thumbnail}" alt="${product.title}" />
      <h2>${product.title}</h2>
      <p>Pris: $${product.price}</p>
      <p>Rating: ${product.rating}</p>
      <p>Status: ${product.availabilityStatus}</p>
    </div>
  `).join('')
}

function populateCategories(products: Product[]): void {
  const select = document.getElementById('category-select')!
  const categories = [...new Set(products.map(p => p.category))]
  categories.forEach(category => {
    const option = document.createElement('option')
    option.value = category
    option.textContent = category
    select.appendChild(option)
  })
}

function filterAndRender(): void {
  const selectedCategory = (document.getElementById('category-select') as HTMLSelectElement).value
  const searchText = (document.getElementById('search-input') as HTMLInputElement).value.toLowerCase()

  const filtered = allProducts.filter(product => {
    const matchesCategory = selectedCategory === '' || product.category === selectedCategory
    const matchesSearch = product.title.toLowerCase().includes(searchText)
    return matchesCategory && matchesSearch
  })

  renderProducts(filtered)
}

async function init() {
  allProducts = await fetchProducts()
  populateCategories(allProducts)
  renderProducts(allProducts)

  document.getElementById('category-select')!.addEventListener('change', filterAndRender)
  document.getElementById('search-input')!.addEventListener('input', filterAndRender)
}

init()