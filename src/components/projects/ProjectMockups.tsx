import {
  Bell,
  CalendarDays,
  ChartColumn,
  Compass,
  CreditCard,
  DoorOpen,
  HelpCircle,
  House,
  LayoutGrid,
  MessageCircle,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Users,
} from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Project } from '../../data/portfolio'

function BrowserBar({ title, tag }: { title: string; tag: string }) {
  return (
    <div className="mock__bar">
      <span className="mock__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="mock__url">{title}</span>
      <span className="mock__tag">{tag}</span>
    </div>
  )
}

const posProducts = [
  { name: 'Espresso', price: '$3.50', tone: '#8C5A3C', initial: 'E' },
  { name: 'Croissant', price: '$4.50', tone: '#B98A4B', initial: 'C' },
  { name: 'Orange Juice', price: '$4.20', tone: '#D57A2C', initial: 'O' },
  { name: 'Cold Brew', price: '$4.80', tone: '#6B4A35', initial: 'B' },
  { name: 'Sandwich', price: '$6.50', tone: '#7A8B55', initial: 'S' },
  { name: 'Cheesecake', price: '$5.90', tone: '#C7A06A', initial: 'C' },
]

function MetroMartMock() {
  return (
    <div className="mock mock--pos" aria-hidden="true">
      <BrowserBar title="metro mart / point of sale" tag="POS" />

      <div className="pos">
        <aside className="pos__side">
          <span className="pos__logo">M</span>
          <span className="pos__side-rule" />
          <div className="pos__nav">
            <span className="is-active">
              <LayoutGrid size={11} />
            </span>
            <span>
              <ShoppingCart size={11} />
            </span>
            <span>
              <Package size={11} />
            </span>
            <span>
              <ChartColumn size={11} />
            </span>
          </div>
          <span className="pos__side-avatar">MM</span>
        </aside>

        <main className="pos__main">
          <div className="pos__head">
            <div>
              <span className="pos__kicker">Checkout</span>
              <h4>Point of Sale</h4>
            </div>
            <span className="pos__store">Store 01</span>
          </div>

          <div className="pos__search">
            <Search size={10} />
            <span>Search products</span>
            <kbd>⌘ K</kbd>
          </div>

          <div className="pos__cats">
            <span className="is-active">All</span>
            <span>Drinks</span>
            <span>Bakery</span>
            <span>Snacks</span>
          </div>

          <div className="pos__products">
            {posProducts.map((product) => (
              <div className="pos-product" key={product.name}>
                <span
                  className="pos-product__thumb"
                  style={{ '--tone': product.tone } as CSSProperties}
                >
                  {product.initial}
                </span>
                <span className="pos-product__name">{product.name}</span>
                <span className="pos-product__price">{product.price}</span>
              </div>
            ))}
          </div>
        </main>

        <aside className="pos__cart">
          <div className="pos__cart-head">
            <span>Current order</span>
            <kbd>#1042</kbd>
          </div>

          <div className="pos__cart-items">
            <div>
              <span>Espresso × 2</span>
              <span>$7.00</span>
            </div>
            <div>
              <span>Butter Croissant</span>
              <span>$4.50</span>
            </div>
            <div>
              <span>Orange Juice</span>
              <span>$4.20</span>
            </div>
          </div>

          <div className="pos__totals">
            <div>
              <span>Subtotal</span>
              <span>$15.70</span>
            </div>
            <div>
              <span>Tax</span>
              <span>$1.26</span>
            </div>
            <div className="pos__total">
              <span>Total</span>
              <strong>$16.96</strong>
            </div>
          </div>

          <button className="pos__pay" type="button" tabIndex={-1}>
            <CreditCard size={10} />
            Charge $16.96
          </button>
        </aside>
      </div>
    </div>
  )
}

function CampusBuzzMock() {
  return (
    <div className="mock mock--campus" aria-hidden="true">
      <BrowserBar title="campusbuzz / student community" tag="Community" />

      <div className="campus">
        <aside className="campus__side">
          <div className="campus__brand">
            <span>C</span>
            CampusBuzz
          </div>

          <nav className="campus__nav">
            <span className="is-active">
              <House size={11} /> Feed
            </span>
            <span>
              <Compass size={11} /> Explore
            </span>
            <span>
              <CalendarDays size={11} /> Events
            </span>
            <span>
              <MessageCircle size={11} /> Messages
            </span>
            <span>
              <Bell size={11} /> Notifications
            </span>
            <span>
              <HelpCircle size={11} /> Q&amp;A
            </span>
          </nav>

          <div className="campus__me">
            <span className="campus__avatar">MM</span>
            <span>
              Muhammad M.
              <small>Full Stack Developer</small>
            </span>
          </div>
        </aside>

        <main className="campus__feed">
          <div className="campus__feed-head">
            <h4>Community feed</h4>
            <span className="campus__compose">Share something…</span>
          </div>

          <div className="campus__tabs">
            <span className="is-active">For you</span>
            <span>Events</span>
            <span>Q&amp;A</span>
          </div>

          <article className="campus__post">
            <div className="campus__post-head">
              <span className="campus__avatar campus__avatar--alt">CB</span>
              <div>
                <strong>CampusBuzz Community</strong>
                <small>Events · Just now</small>
              </div>
              <span className="campus__more">···</span>
            </div>
            <p>Something is happening on campus this week. Come meet your people.</p>
            <div className="campus__event">
              <span>UPCOMING EVENT</span>
              <strong>Campus Meetup</strong>
              <small>Main Auditorium · 4:00 PM</small>
            </div>
            <div className="campus__actions">
              <span>♡ 24</span>
              <span>
                <MessageCircle size={9} /> 8
              </span>
              <span>Share</span>
            </div>
          </article>

          <article className="campus__qa-mini">
            <span className="campus__qa-badge">Q&amp;A</span>
            <div>
              <strong>How do I join the coding society?</strong>
              <small>5 answers · Student discussions</small>
            </div>
          </article>
        </main>

        <aside className="campus__rail">
          <div className="campus__panel">
            <span className="campus__panel-title">Notifications</span>
            <div className="campus__notice">
              <span className="campus__notice-dot" />
              <span>
                New event near campus
                <small>2m ago</small>
              </span>
            </div>
            <div className="campus__notice">
              <span className="campus__notice-dot campus__notice-dot--blue" />
              <span>
                Your question received an answer
                <small>12m ago</small>
              </span>
            </div>
          </div>

          <div className="campus__panel campus__panel--map">
            <span className="campus__panel-title">Explore campus</span>
            <div className="campus__map">
              <span className="campus__map-pin">C</span>
            </div>
            <span className="campus__map-copy">Find events, societies and places around you.</span>
          </div>
        </aside>
      </div>

      <div className="campus__toast">
        <Bell size={10} />
        New notification
      </div>
    </div>
  )
}

const erpRows = [
  { name: 'Room A-102', person: 'Student record', status: 'Occupied' },
  { name: 'Room B-204', person: 'Student record', status: 'Occupied' },
  { name: 'Room C-011', person: 'Student record', status: 'Available' },
]

function HostelErpMock() {
  return (
    <div className="mock mock--erp" aria-hidden="true">
      <BrowserBar title="hostelerp / admin dashboard" tag="ERP" />

      <div className="erp">
        <aside className="erp__side">
          <span className="erp__logo">H</span>
          <div className="erp__nav">
            <span className="is-active">
              <LayoutGrid size={11} />
            </span>
            <span>
              <Users size={11} />
            </span>
            <span>
              <DoorOpen size={11} />
            </span>
            <span>
              <ChartColumn size={11} />
            </span>
            <span>
              <Settings size={11} />
            </span>
          </div>
          <span className="erp__side-avatar">A</span>
        </aside>

        <main className="erp__main">
          <div className="erp__head">
            <div>
              <span className="erp__kicker">Overview</span>
              <h4>Hostel Dashboard</h4>
            </div>
            <span className="erp__admin">Admin</span>
          </div>

          <div className="erp__stats">
            <div className="erp-stat">
              <span>Occupancy</span>
              <strong>86%</strong>
              <span className="erp-stat__bar">
                <i />
              </span>
            </div>
            <div className="erp-stat">
              <span>Rooms</span>
              <strong>24</strong>
              <small>Managed</small>
            </div>
            <div className="erp-stat">
              <span>Students</span>
              <strong>312</strong>
              <small>On record</small>
            </div>
          </div>

          <div className="erp__charts">
            <div className="erp__chart">
              <span className="erp__chart-title">Room occupancy</span>
              <div className="erp__chart-row">
                <div className="erp__donut">
                  <span>86%</span>
                </div>
                <div className="erp__legend">
                  <span>
                    <i /> Occupied
                  </span>
                  <span>
                    <i /> Available
                  </span>
                </div>
              </div>
            </div>

            <div className="erp__chart">
              <span className="erp__chart-title">Weekly check-ins</span>
              <div className="erp__bars">
                {[36, 62, 48, 78, 56, 90, 70].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>

          <div className="erp__table">
            <div className="erp__table-head">
              <span>Room</span>
              <span>Assignment</span>
              <span>Status</span>
            </div>
            {erpRows.map((row) => (
              <div className="erp__table-row" key={row.name}>
                <span>{row.name}</span>
                <span>{row.person}</span>
                <span className={row.status === 'Available' ? 'is-available' : ''}>{row.status}</span>
              </div>
            ))}
          </div>
        </main>
      </div>

      <div className="erp__float">
        <DoorOpen size={10} />
        Student &amp; admin management
      </div>
    </div>
  )
}

export function ProjectVisual({ id }: { id: Project['id'] }) {
  if (id === 'metro-mart') return <MetroMartMock />
  if (id === 'campusbuzz') return <CampusBuzzMock />
  return <HostelErpMock />
}
