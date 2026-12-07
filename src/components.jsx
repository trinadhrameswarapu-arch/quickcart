import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Clock3, MapPin, Menu, Search, ShoppingBasket, UserRound, X } from 'lucide-react';
import { categories, products } from './data.js';
import { useShop } from './store.jsx';

export function Header() {
  const { count, user, setUser } = useShop();
  const [query, setQuery] = useState('');
  const [focus, setFocus] = useState(false);
  const [menu, setMenu] = useState(false);
  const [profile, setProfile] = useState(false);
  const navigate = useNavigate();
  const matches = query.trim() ? products.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())).slice(0, 5) : [];
  const submit = (event) => {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query)}`);
    setFocus(false);
  };
  return <>
    <header className="site-header">
      <div className="header-main">
        <button className="icon-btn mobile-menu" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        <Link className="brand" to="/" aria-label="QuickCart home"><span className="brand-mark"><ShoppingBasket size={23} strokeWidth={2.6} /></span><span>quick<span>cart</span><small>Groceries, in a dash</small></span></Link>
        <button className="location" onClick={() => alert('Delivery to: Indiranagar, Bengaluru')}><span className="location-pin"><MapPin size={18} /></span><span><b>Delivering to</b><strong>Indiranagar, Bengaluru</strong></span><ChevronDown size={15} /></button>
        <div className="delivery-time"><Clock3 size={17} /><span><b>10–15 mins</b><small>Delivery time</small></span></div>
        <form className="search-wrap" onSubmit={submit}>
          <Search size={19} /><input value={query} onFocus={() => setFocus(true)} onChange={(e) => setQuery(e.target.value)} placeholder="Search for atta, dal, coke and more..." aria-label="Search products" />
          {query && <button className="search-clear" type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
          {focus && matches.length > 0 && <div className="suggestions">{matches.map((item) => <button type="button" key={item.id} onMouseDown={(e) => e.preventDefault()} onClick={() => { navigate(`/product/${item.id}`); setFocus(false); setQuery(''); }}><img src={item.image} alt="" /><span>{item.name}<small>{item.weight} · ₹{item.price}</small></span><ArrowRight size={15} /></button>)}<button type="submit" className="all-results">See all results for “{query}”</button></div>}
        </form>
        <div className="profile-wrap">
          {user ? <button className="login-btn" onClick={() => setProfile(!profile)}><span className="avatar">{user.name?.[0] || 'Q'}</span><span>{user.name || 'Account'}</span><ChevronDown size={15} /></button> : <button className="login-btn" onClick={() => navigate('/login')}><UserRound size={19} /><span>Login</span></button>}
          {profile && <div className="profile-menu"><Link to="/profile" onClick={() => setProfile(false)}>My profile</Link><Link to="/orders" onClick={() => setProfile(false)}>My orders</Link>{user.role === 'admin' && <Link to="/admin">Admin dashboard</Link>}<button onClick={() => { localStorage.removeItem('qc-token'); setUser(null); setProfile(false); }}>Sign out</button></div>}
        </div>
        <Link className={`cart-link ${count ? 'has-items' : ''}`} to="/cart"><ShoppingBasket size={19} /><span>My Cart</span>{count > 0 && <b>{count}</b>}</Link>
      </div>
      <nav className={`category-nav ${menu ? 'nav-open' : ''}`}>
        <div className="nav-inner"><Link to="/products">Shop all</Link>{categories.slice(0, 7).map((category) => <Link key={category.name} to={`/category/${encodeURIComponent(category.name)}`}>{category.name}</Link>)}<Link className="nav-offer" to="/products">Offers <span>NEW</span></Link></div>
      </nav>
    </header>
    {focus && <button className="search-scrim" aria-label="Close suggestions" onClick={() => setFocus(false)} />}
  </>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-main">
    <div className="footer-brand"><Link className="brand" to="/"><span className="brand-mark"><ShoppingBasket size={23} /></span><span>quick<span>cart</span><small>Groceries, in a dash</small></span></Link><p>Your neighbourhood store, just a tap away. Fresh finds, fair prices, fast delivery.</p><div className="store-badges"><span>● App Store</span><span>▶ Google Play</span></div></div>
    <div><h4>Quick links</h4><Link to="/products">Shop all</Link><Link to="/orders">Track your order</Link><Link to="/profile">My account</Link><Link to="/admin/login">Partner with us</Link></div>
    <div><h4>Categories</h4>{categories.slice(0, 4).map((c) => <Link key={c.name} to={`/category/${encodeURIComponent(c.name)}`}>{c.name}</Link>)}</div>
    <div><h4>Get in touch</h4><a href="mailto:hello@quickcart.store">hello@quickcart.store</a><a href="tel:+911800123456">1800-123-456</a><p className="footer-note">We’re here every day, 7am–11pm</p></div>
  </div><div className="footer-bottom"><span>© 2025 QuickCart Technologies. Made for your neighbourhood.</span><span>Privacy · Terms · Sitemap</span></div></footer>;
}

export function ProductCard({ item }) {
  const { cart, add, change } = useShop();
  const quantity = cart[item.id] || 0;
  const off = item.oldPrice > item.price ? Math.round((1 - item.price / item.oldPrice) * 100) : 0;
  return <article className="product-card">
    <Link className="product-photo" to={`/product/${item.id}`}><img src={item.image} alt={item.name} loading="lazy" />{(item.badge || off > 0) && <span className="product-badge">{item.badge || `${off}% OFF`}</span>}<span className="quick-time"><Clock3 size={11} /> 10 min</span></Link>
    <div className="product-body"><div className="product-weight">{item.weight}</div><Link className="product-name" to={`/product/${item.id}`}>{item.name}</Link><div className="product-rating"><span>★</span> {item.rating} <span className="rating-count">(120+)</span></div>
      <div className="product-buy"><div className="product-price"><b>₹{item.price}</b>{item.oldPrice > item.price && <del>₹{item.oldPrice}</del>}</div>
        {item.stock <= 0 ? <button className="add-btn disabled" disabled>Sold out</button> : quantity ? <div className="quantity-control"><button aria-label={`Decrease ${item.name}`} onClick={() => change(item.id, -1)}>−</button><b>{quantity}</b><button aria-label={`Increase ${item.name}`} onClick={() => add(item.id)}>+</button></div> : <button className="add-btn" onClick={() => add(item.id)}>ADD</button>}
      </div>
    </div>
  </article>;
}

export function ProductRail({ title, subtitle, items = products.slice(0, 8), action = 'View all', to = '/products' }) {
  return <section className="section product-section"><div className="section-heading"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><Link to={to}>{action}<ArrowRight size={16} /></Link></div><div className="product-grid">{items.map((item) => <ProductCard key={item.id} item={item} />)}</div></section>;
}
