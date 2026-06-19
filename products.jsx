
import React, { useEffect, useState } from 'react'

const App = () => {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error('Error fetching products:', error))
  }, [])

  const categories = ['all', ...new Set(products.map((item) => item.category))]

  const filteredProducts = products.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center' }}>Product Store</h2>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          margin: '20px auto',
          maxWidth: '900px',
          flexWrap: 'wrap'
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: '1',
            minWidth: '250px',
            padding: '10px',
            fontSize: '16px'
          }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: '10px', fontSize: '16px' }}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px'
        }}
      >
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '15px',
              textAlign: 'center'
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{ width: '150px', height: '180px', objectFit: 'contain' }}
            />
            <h3 style={{ fontSize: '16px', minHeight: '48px' }}>{item.title}</h3>
            <p style={{ color: '#555' }}>{item.category}</p>
            <p style={{ fontWeight: 'bold' }}>${item.price}</p>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          No products found for your search.
        </p>
      )}
    </div>
  )
}

export default App

