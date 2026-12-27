
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
    Sprout, Search, Tractor, MapPin, ClipboardList,
    FileText, Users, CheckCircle, Settings, Package,
    Calendar, Mic, BarChart3, ShieldCheck, Clock
} from 'lucide-react';
import './style.css';

function App() {
    const [role, setRole] = useState('Farmer');
    const [page, setPage] = useState('Dashboard');
    const [query, setQuery] = useState('');
    const [chosen, setChosen] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [msg, setMsg] = useState('');

    const machines = [
        {
            name: 'Mahindra 575 DI Tractor',
            type: 'Tractor',
            rate: 800,
            unit: 'hour',
            loc: 'Madurai',
            emoji: '🚜',
            owner: 'Ravi Kumar'
        },
        {
            name: 'John Deere Harvester',
            type: 'Harvester',
            rate: 2000,
            unit: 'acre',
            loc: 'Melur, Madurai',
            emoji: '🌾',
            owner: 'Selvam Agro'
        },
        {
            name: 'Tata Tipper',
            type: 'Tipper',
            rate: 1500,
            unit: 'load',
            loc: 'Thirumangalam',
            emoji: '🚛',
            owner: 'Muthu'
        },
        {
            name: 'Power Tiller',
            type: 'Tiller',
            rate: 800,
            unit: 'hour',
            loc: 'Usilampatti',
            emoji: '⚙️',
            owner: 'Kannan'
        }
    ];

    const roleNav = {
        Farmer: [
            'Dashboard',
            'Find Machines',
            'My Bookings',
            'Voice Assistant',
            'Invoices'
        ],
        Owner: [
            'Dashboard',
            'My Machines',
            'List a Machine',
            'Rental Requests',
            'Invoices'
        ],
        Admin: [
            'Dashboard',
            'Manage Users',
            'Manage Machines',
            'All Bookings',
            'Invoices'
        ]
    };

    const nav = roleNav[role];

    const toast = (text) => {
        setMsg(text);
        setTimeout(() => setMsg(''), 2500);
    };

    const changeRole = (newRole) => {
        setRole(newRole);
        setPage('Dashboard');
        setChosen(null);
        setQuery('');
    };

    const goTo = (newPage) => {
        setPage(newPage);
        setChosen(null);
    };

    const filteredMachines = machines.filter((m) =>
        (m.name + m.type + m.loc)
            .toLowerCase()
            .includes(query.toLowerCase())
    );

    const createBooking = () => {
        const newBooking = {
            id: 'AR' + (1020 + bookings.length),
            machine: chosen.name,
            date: '29 Dec 2026',
            status: 'Pending owner approval',
            rate: chosen.rate
        };

        setBookings([newBooking, ...bookings]);
        setChosen(null);
        setPage('My Bookings');
        toast('Demo booking request submitted!');
    };

    return (
        <div className="app">

            {/* SIDEBAR */}
            <aside>
                <div className="brand">
                    <Sprout />
                    <b>UzhavuLink</b>
                </div>

                <label>DEMO ROLE</label>

                <select
                    value={role}
                    onChange={(e) => changeRole(e.target.value)}
                >
                    <option value="Farmer">Farmer</option>
                    <option value="Owner">Owner</option>
                    <option value="Admin">Admin</option>
                </select>

                <small>WORKSPACE</small>

                {nav.map((item) => (
                    <button
                        key={item}
                        className={page === item ? 'active' : ''}
                        onClick={() => goTo(item)}
                    >
                        {item}
                    </button>
                ))}

                <div className="sidefoot">
                    ● Prototype preview
                    <br />
                    Sample data only
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main>

                <header>
                    <span>Workspace / {page}</span>
                    <b>{role} Demo</b>
                </header>

                <section className="wrap">

                    <div className="intro">
                        <div>
                            <small>SMART AGRICULTURAL MACHINERY RENTAL</small>
                            <h1>
                                {page === 'Dashboard'
                                    ? `${role} Dashboard`
                                    : page}
                            </h1>
                            <p>
                                {role === 'Farmer'
                                    ? 'Find the right machine for your field.'
                                    : role === 'Owner'
                                        ? 'Manage your agricultural machinery rentals.'
                                        : 'Monitor and manage the UzhavuLink platform.'}
                            </p>
                        </div>

                        <span className="pill">● DEMO MODE</span>
                    </div>

                    {/* FARMER DASHBOARD */}
                    {page === 'Dashboard' && role === 'Farmer' && (
                        <>
                            <div className="hero">
                                <small>WELCOME TO UzhavuLink</small>
                                <h2>
                                    The right machine.
                                    <br />
                                    <i>Right when you need it.</i>
                                </h2>
                                <p>
                                    Discover nearby agricultural equipment,
                                    compare rental rates and request a booking.
                                </p>
                                <button
                                    className="light"
                                    onClick={() => goTo('Find Machines')}
                                >
                                    Explore Machines →
                                </button>
                                <div className="tractor">🚜</div>
                            </div>

                            <div className="stats">
                                <div>
                                    <Tractor />
                                    <small>Available machines</small>
                                    <b>24</b>
                                </div>
                                <div>
                                    <ClipboardList />
                                    <small>My bookings</small>
                                    <b>{bookings.length}</b>
                                </div>
                                <div>
                                    <Users />
                                    <small>Verified owners</small>
                                    <b>18</b>
                                </div>
                            </div>

                            <h3>Popular machines near you</h3>

                            <div className="grid">
                                {machines.slice(0, 3).map((m) => (
                                    <Card
                                        key={m.name}
                                        m={m}
                                        click={() => {
                                            setChosen(m);
                                            goTo('Find Machines');
                                        }}
                                    />
                                ))}
                            </div>
                        </>
                    )}

                    {/* OWNER DASHBOARD */}
                    {page === 'Dashboard' && role === 'Owner' && (
                        <>
                            <div className="hero">
                                <small>OWNER WORKSPACE</small>
                                <h2>
                                    Grow your rental
                                    <br />
                                    <i>business with UzhavuLink.</i>
                                </h2>
                                <p>
                                    List your machines, manage rental requests
                                    and track your earnings.
                                </p>
                                <button
                                    className="light"
                                    onClick={() => goTo('List a Machine')}
                                >
                                    + List a Machine
                                </button>
                                <div className="tractor">🚜</div>
                            </div>

                            <div className="stats">
                                <div>
                                    <Tractor />
                                    <small>My Machines</small>
                                    <b>4</b>
                                </div>
                                <div>
                                    <ClipboardList />
                                    <small>Rental Requests</small>
                                    <b>8</b>
                                </div>
                                <div>
                                    <BarChart3 />
                                    <small>Total Earnings</small>
                                    <b>₹24,500</b>
                                </div>
                            </div>

                            <h3>Recent Rental Requests</h3>

                            <div className="panel">
                                <div className="booking">
                                    <b>AR1021 · Tractor Rental</b>
                                    <span>Madurai · 29 Dec 2026</span>
                                    <em>Pending approval</em>
                                    <button onClick={() => goTo('Rental Requests')}>
                                        View Request →
                                    </button>
                                </div>
                                <div className="booking">
                                    <b>AR1022 · Harvester Rental</b>
                                    <span>Melur · 30 Dec 2026</span>
                                    <em>Pending approval</em>
                                    <button onClick={() => goTo('Rental Requests')}>
                                        View Request →
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {/* ADMIN DASHBOARD */}
                    {page === 'Dashboard' && role === 'Admin' && (
                        <>
                            <div className="hero">
                                <small>ADMIN CONTROL PANEL</small>
                                <h2>
                                    Manage UzhavuLink.
                                    <br />
                                    <i>Monitor everything.</i>
                                </h2>
                                <p>
                                    Manage users, machinery listings and
                                    platform booking activities.
                                </p>
                                <button
                                    className="light"
                                    onClick={() => goTo('Manage Users')}
                                >
                                    Manage Platform →
                                </button>
                                <div className="tractor">🛡️</div>
                            </div>

                            <div className="stats">
                                <div>
                                    <Users />
                                    <small>Total Farmers</small>
                                    <b>120</b>
                                </div>
                                <div>
                                    <ShieldCheck />
                                    <small>Total Owners</small>
                                    <b>45</b>
                                </div>
                                <div>
                                    <Tractor />
                                    <small>Total Machines</small>
                                    <b>86</b>
                                </div>
                            </div>

                            <h3>Platform Overview</h3>

                            <div className="grid">
                                <div className="panel">
                                    <Users />
                                    <h3>User Management</h3>
                                    <p>View farmer and owner records.</p>
                                    <button
                                        className="primary"
                                        onClick={() => goTo('Manage Users')}
                                    >
                                        Manage Users →
                                    </button>
                                </div>

                                <div className="panel">
                                    <Settings />
                                    <h3>Machine Management</h3>
                                    <p>Monitor all machine listings.</p>
                                    <button
                                        className="primary"
                                        onClick={() => goTo('Manage Machines')}
                                    >
                                        Manage Machines →
                                    </button>
                                </div>

                                <div className="panel">
                                    <ClipboardList />
                                    <h3>Booking Management</h3>
                                    <p>View all platform bookings.</p>
                                    <button
                                        className="primary"
                                        onClick={() => goTo('All Bookings')}
                                    >
                                        All Bookings →
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {/* FIND MACHINES */}
                    {page === 'Find Machines' && role === 'Farmer' && (
                        <>
                            {!chosen ? (
                                <>
                                    <div className="search">
                                        <Search />
                                        <input
                                            placeholder="Search tractor, harvester, location..."
                                            value={query}
                                            onChange={(e) => setQuery(e.target.value)}
                                        />
                                    </div>

                                    <div className="grid">
                                        {filteredMachines.map((m) => (
                                            <Card
                                                key={m.name}
                                                m={m}
                                                click={() => setChosen(m)}
                                            />
                                        ))}
                                    </div>

                                    {filteredMachines.length === 0 && (
                                        <div className="panel">
                                            No machines found. Try another search.
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="panel">
                                    <button
                                        className="back"
                                        onClick={() => setChosen(null)}
                                    >
                                        ← Back to machines
                                    </button>

                                    <div className="bigemoji">{chosen.emoji}</div>
                                    <h2>{chosen.name}</h2>
                                    <p>
                                        <MapPin size={14} />
                                        {chosen.loc} · Owner: {chosen.owner}
                                    </p>

                                    <h3>Request a Booking</h3>

                                    <div className="form">
                                        <label>
                                            Date
                                            <input type="date" defaultValue="2026-12-29" />
                                        </label>

                                        <label>
                                            Start Time
                                            <input type="time" defaultValue="09:00" />
                                        </label>

                                        <label>
                                            Work Type
                                            <select>
                                                <option>Ploughing</option>
                                                <option>Harvesting</option>
                                                <option>Transport</option>
                                            </select>
                                        </label>

                                        <label>
                                            Estimated Quantity
                                            <input defaultValue="2" />
                                        </label>
                                    </div>

                                    <p className="price">
                                        ₹{chosen.rate} / {chosen.unit}
                                    </p>

                                    <button
                                        className="primary"
                                        onClick={createBooking}
                                    >
                                        Send Booking Request →
                                    </button>
                                </div>
                            )}
                        </>
                    )}

                    {/* FARMER BOOKINGS */}
                    {page === 'My Bookings' && role === 'Farmer' && (
                        <div className="panel">
                            <h3>My Booking Requests & History</h3>

                            {bookings.length === 0 ? (
                                <p>
                                    No bookings yet. Find a machine to create
                                    a demo booking.
                                </p>
                            ) : (
                                bookings.map((b) => (
                                    <div className="booking" key={b.id}>
                                        <b>{b.id} · {b.machine}</b>
                                        <span>{b.date} · ₹{b.rate}</span>
                                        <em>{b.status}</em>
                                        <button
                                            onClick={() =>
                                                toast('Sample OTP: 4821 · End OTP: 7392')
                                            }
                                        >
                                            View Demo OTP
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {/* VOICE ASSISTANT */}
                    {page === 'Voice Assistant' && role === 'Farmer' && (
                        <div className="panel center">
                            <div className="mic">🎙️</div>
                            <h2>How can we help with your farm?</h2>
                            <p>
                                “Naalaikku oru tractor venum,
                                Madurai pakkathula.”
                            </p>
                            <button
                                className="primary"
                                onClick={() =>
                                    toast('Voice assistant is a visual demo.')
                                }
                            >
                                Try Voice Assistant
                            </button>
                            <p>Tamil · Hindi · English</p>
                        </div>
                    )}

                    {/* OWNER MY MACHINES */}
                    {page === 'My Machines' && role === 'Owner' && (
                        <div className="panel">
                            <h2>My Machines</h2>
                            <div className="grid">
                                {machines.map((m) => (
                                    <Card
                                        key={m.name}
                                        m={m}
                                        click={() => toast(m.name + ' · Demo machine details')}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* OWNER LIST MACHINE */}
                    {page === 'List a Machine' && role === 'Owner' && (
                        <div className="panel">
                            <h2>List Your Machine</h2>
                            <p>Add your agricultural equipment for rental.</p>

                            <div className="form">
                                <label>
                                    Machine Name
                                    <input placeholder="e.g. Mahindra Tractor" />
                                </label>

                                <label>
                                    Machine Type
                                    <select>
                                        <option>Tractor</option>
                                        <option>Harvester</option>
                                        <option>Tiller</option>
                                        <option>Tipper</option>
                                    </select>
                                </label>

                                <label>
                                    Rental Rate (₹)
                                    <input type="number" placeholder="e.g. 800" />
                                </label>

                                <label>
                                    Location
                                    <input placeholder="Village / Town" />
                                </label>
                            </div>

                            <button
                                className="primary"
                                onClick={() =>
                                    toast('Demo machine listing submitted!')
                                }
                            >
                                Submit Listing →
                            </button>
                        </div>
                    )}

                    {/* OWNER RENTAL REQUESTS */}
                    {page === 'Rental Requests' && role === 'Owner' && (
                        <div className="panel">
                            <h2>Rental Requests</h2>

                            {['AR1021 · Tractor · Madurai', 'AR1022 · Harvester · Melur'].map((item) => (
                                <div className="booking" key={item}>
                                    <b>{item}</b>
                                    <em>Pending approval</em>
                                    <button onClick={() => toast('Demo request approved!')}>
                                        Approve
                                    </button>
                                    <button onClick={() => toast('Demo request rejected!')}>
                                        Reject
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* ADMIN USERS */}
                    {page === 'Manage Users' && role === 'Admin' && (
                        <div className="panel">
                            <h2>Manage Users</h2>
                            <div className="booking">
                                <b>Ravi Kumar</b>
                                <span>Farmer · Madurai</span>
                                <em>Active</em>
                            </div>
                            <div className="booking">
                                <b>Selvam Agro</b>
                                <span>Owner · Melur</span>
                                <em>Active</em>
                            </div>
                            <div className="booking">
                                <b>Kannan</b>
                                <span>Owner · Usilampatti</span>
                                <em>Active</em>
                            </div>
                        </div>
                    )}

                    {/* ADMIN MACHINES */}
                    {page === 'Manage Machines' && role === 'Admin' && (
                        <div className="panel">
                            <h2>Manage Machines</h2>
                            {machines.map((m) => (
                                <div className="booking" key={m.name}>
                                    <b>{m.emoji} {m.name}</b>
                                    <span>{m.loc} · ₹{m.rate}/{m.unit}</span>
                                    <em>Listed</em>
                                    <button onClick={() => toast('Demo listing verified!')}>
                                        Verify
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* ADMIN ALL BOOKINGS */}
                    {page === 'All Bookings' && role === 'Admin' && (
                        <div className="panel">
                            <h2>All Platform Bookings</h2>
                            <p>Total demo bookings: {bookings.length}</p>
                            {bookings.map((b) => (
                                <div className="booking" key={b.id}>
                                    <b>{b.id} · {b.machine}</b>
                                    <span>{b.date}</span>
                                    <em>{b.status}</em>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* INVOICES */}
                    {page === 'Invoices' && (
                        <div className="panel invoice">
                            <FileText />
                            <h2>UzhavuLink · Sample Invoice</h2>
                            <p>Invoice No: AGR-2026-001</p>
                            <p>Farmer: Demo Farmer</p>
                            <hr />
                            <p>
                                Tractor Rental · 2 Hours
                                <b>₹1,600</b>
                            </p>
                            <h2>Total: ₹1,600</h2>
                            <small>
                                This is sample data, not a payment request.
                            </small>
                            <br />
                            <button
                                className="primary"
                                onClick={() => window.print()}
                            >
                                Print / Save PDF
                            </button>
                        </div>
                    )}

                    <footer>
                        © 2026 UzhavuLink · Right Machine. Right Time. Better Farming.
                        <b>UI Prototype · No Live Transactions</b>
                    </footer>

                </section>
            </main>

            {msg && (
                <div className="toast">
                    <CheckCircle />
                    {msg}
                </div>
            )}

        </div>
    );
}

function Card({ m, click }) {
    return (
        <article className="card">
            <div className="visual">
                {m.emoji}
                <span>Available</span>
            </div>

            <div className="cardbody">
                <small>{m.type.toUpperCase()} · ★ 4.8</small>
                <h3>{m.name}</h3>
                <p>
                    <MapPin size={13} /> {m.loc}
                </p>

                <div className="bottom">
                    <b>₹{m.rate} / {m.unit}</b>
                    <button onClick={click}>View →</button>
                </div>
            </div>
        </article>
    );
}

createRoot(document.getElementById('root')).render(<App />);
