import { useState } from 'react'
import { categories, dishes } from '../data/menu'
import './MenuPage.css'

const money = (cents) => `$${(cents / 100).toFixed(2)}`

function MenuPage() {
  // The table's QR code will link to e.g. /?table=12
  const table = new URLSearchParams(window.location.search).get('table') || '12'
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState({}) // { dishId: quantity }

  const term = search.trim().toLowerCase()
  const visible = dishes.filter(
    (dish) =>
      (category === 'All' || dish.category === category) &&
      `${dish.name} ${dish.description}`.toLowerCase().includes(term),
  )

  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const total = dishes.reduce((sum, dish) => sum + dish.price * (cart[dish.id] || 0), 0)

  const addToCart = (id) => setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }))

  return (
    <div className="menu-page">
      <header className="menu-header">
        <div className="menu-bar">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">R</span>
            <div>
              <strong>Restro</strong>
              <span className="table-number">Table {table}</span>
            </div>
          </div>
          {/* Disabled until the tracking and service pages are built */}
          <nav className="header-actions">
            <button type="button" disabled>Track</button>
            <button type="button" disabled>Service</button>
          </nav>
        </div>
      </header>

      <main className="menu-content">
        <div className="menu-title">
          <h1>Seasonal Kitchen Menu</h1>
          <span>{visible.length} {visible.length === 1 ? 'dish' : 'dishes'}</span>
        </div>

        <input
          className="search"
          type="search"
          aria-label="Search dishes or ingredients"
          placeholder="Search dishes or ingredients"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="categories">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              className={name === category ? 'chip active' : 'chip'}
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>

        {visible.length === 0 && <p className="empty">No dishes match your search.</p>}

        <ul className="dish-list">
          {visible.map((dish) => (
            <li key={dish.id} className={dish.featured ? 'dish featured' : 'dish'}>
              {dish.image && <img src={dish.image} alt={dish.name} />}
              <div className="dish-body">
                <div className="dish-heading">
                  <h2>{dish.name}</h2>
                  <span className="price">{money(dish.price)}</span>
                </div>
                <p>{dish.description}</p>
                <div className="dish-footer">
                  <span>{dish.tag}</span>
                  <button type="button" className="add" onClick={() => addToCart(dish.id)}>
                    + Add to cart{cart[dish.id] ? ` (${cart[dish.id]})` : ''}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>

      {count > 0 && (
        <footer className="cart-dock">
          {/* Will open the cart page once it is built */}
          <div className="cart-summary" role="status">
            <span>Cart ({count} {count === 1 ? 'item' : 'items'})</span>
            <span className="price">{money(total)}</span>
          </div>
        </footer>
      )}
    </div>
  )
}

export default MenuPage
