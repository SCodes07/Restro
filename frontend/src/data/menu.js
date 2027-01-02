// Sample menu copied from the Figma design.
// Later this will come from the backend (MySQL) instead of this file.
// Prices are in cents so that adding them up never gives rounding errors.
import tartine from '../assets/menu/tartine.png'
import salmon from '../assets/menu/salmon.png'
import squashSoup from '../assets/menu/squash-soup.png'
import matcha from '../assets/menu/matcha.png'

export const categories = ['All', 'Tartines', 'Mains', 'Soups', 'Desserts', 'Drinks']

export const dishes = [
  { id: 1, name: 'Heirloom Tomato Tartine', category: 'Tartines', tag: 'Tartines · Vegetarian', price: 1650, image: tartine, featured: true,
    description: 'Whipped ricotta, basil oil, and flaky sea salt on grilled country sourdough.' },
  { id: 2, name: 'Herb-Crusted Salmon', category: 'Mains', tag: "Chef's Pick · Mains", price: 2400, image: salmon, featured: true,
    description: 'Pan-roasted Atlantic salmon, charred broccolini, lemon-caper butter, and toasted farro.' },
  { id: 3, name: 'Roasted Squash Soup', category: 'Soups', tag: 'Soups', price: 1400, image: squashSoup,
    description: 'Heirloom butternut squash, toasted pepitas, chili oil, and sourdough crouton.' },
  { id: 4, name: 'Meyer Lemon Tart', category: 'Desserts', tag: 'Desserts', price: 1100, image: null,
    description: 'Crisp shortcrust pastry filled with bright lemon curd and torched meringue.' },
  { id: 5, name: 'Iced Matcha Latte', category: 'Drinks', tag: 'Drinks', price: 650, image: matcha,
    description: 'First-harvest Uji matcha whisked to order over cold-pressed oat milk.' },
]
