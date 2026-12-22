import caLogo from './ca-logo.png';
import React, { useEffect, useState } from 'react';

const HERO_SLIDES = [
  {
    badge: 'ICAI Compliant Practice',
    title: 'Taxation & Compliance',
    desc: 'Direct Tax Advisory & Compliance, Indirect Tax (GST) Returns, Assessments, Audits and Appeals structured for clarity.',
  },
  {
    badge: 'Assurance & Risk',
    title: 'Audit & Assurance',
    desc: 'Statutory Audits, Internal Audits, Tax Audits, Forensic Audits, and System & Process Reviews across industries.',
  },
  {
    badge: 'Corporate Advisory',
    title: 'Business & ROC Law',
    desc: 'Company Incorporation, ROC Compliances, Startup Advisory, Valuation Services & Virtual CFO support.',
  },
];

const SERVICES = [
  {
    icon: '📊',
    title: 'Audit & Assurance',
    desc: 'Statutory Audits, Internal Audits, Tax Audits, Forensic Audits, System and Process Reviews.',
  },
  {
    icon: '🧾',
    title: 'Taxation',
    desc: 'Direct Tax Advisory and Compliance, Indirect Tax (GST) Advisory, Audits and Litigation.',
  },
  {
    icon: '🏢',
    title: 'Business Incorporation',
    desc: 'Company Registration, LLP Setup, Start-Up Advisory, and Secretarial Compliance.',
  },
  {
    icon: '💼',
    title: 'Financial & Business Advisory',
    desc: 'Valuation Services, Project Financing, Business Restructuring, and Virtual CFO.',
  },
  {
    icon: '⚖️',
    title: 'Legal & Regulatory Services',
    desc: 'FEMA (Foreign Exchange Management Act) Compliance, PMLA, and Regulatory Filings.',
  },
  {
    icon: '©️',
    title: 'Intellectual Property Rights',
    desc: 'Trademark Registration and Management, Copyright Advisory and Protection.',
  },
];

const INDUSTRIES = [
  { icon: '🏗️', name: 'Real Estate & Constructions' },
  { icon: '🌾', name: 'Agricultural Sector' },
  { icon: '🏦', name: 'Financial Sector' },
  { icon: '🤝', name: 'Charitable Trust' },
  { icon: '⚡', name: 'Power & Equipment' },
  { icon: '🏨', name: 'Hospitality' },
  { icon: '🔩', name: 'Steels & Metals' },
  { icon: '🚚', name: 'Logistics Infrastructure' },
  { icon: '🏛️', name: 'PSUs' },
  { icon: '🏭', name: 'Foundry & Refractories' },
  { icon: '🧵', name: 'Textiles' },
  { icon: '🏥', name: 'Healthcare Industry' },
  { icon: '🍃', name: 'Tobacco' },
  { icon: '🛒', name: 'FMCG' },
  { icon: '📺', name: 'Consumer Durables' },
  { icon: '🎓', name: 'Education' },
  { icon: '🚗', name: 'Automobiles' },
  { icon: '🐔', name: 'Poultry Farming' },
];

const TEAM = [
  { initials: 'PJ', name: 'CA Pawan Jangir', role: 'Founder & Managing Partner' },
  { initials: 'HS', name: 'CA Harshit Sharma', role: 'Partner - Direct Tax' },
  { initials: 'UA', name: 'CA Udit Agarwal', role: 'Partner - Audit & GST' },
];

const INITIAL_DUE_DATES = [
  { id: 1, category: 'GST', title: 'GSTR-1 (Monthly Filing)', due: '11 Jan 2027', status: 'Priority' },
  { id: 2, category: 'GST', title: 'GSTR-3B (Monthly Return)', due: '20 Jan 2027', status: 'Crucial' },
  { id: 3, category: 'TDS', title: 'TDS/TCS Payment (Dec)', due: '07 Jan 2027', status: 'Priority' },
  { id: 4, category: 'TDS', title: 'Quarterly TDS Return (Q3)', due: '31 Jan 2027', status: 'Regular' },
  { id: 5, category: 'ROC', title: 'DIR-3 KYC / Event Based', due: 'As Applicable', status: 'Regular' },
];

function calculateNewRegimeTax(income) {
  let taxable = Math.max(0, income - 75000);
  if (taxable <= 1200000) return 0;
  let tax = 0;
  const slabs = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.10],
    [1600000, 0.15],
    [2000000, 0.20],
    [2400000, 0.25],
    [Infinity, 0.30],
  ];
  let prev = 0;
  for (const [limit, rate] of slabs) {
    if (taxable > prev) {
      tax += (Math.min(taxable, limit) - prev) * rate;
      prev = limit;
    }
  }
  return Math.round(tax * 1.04);
}

function calculateOldRegimeTax(income, deductions) {
  let taxable = Math.max(0, income - 50000 - deductions);
  if (taxable <= 500000) return 0;
  let tax = 0;
  if (taxable > 250000) tax += (Math.min(taxable, 500000) - 250000) * 0.05;
  if (taxable > 500000) tax += (Math.min(taxable, 1000000) - 500000) * 0.20;
  if (taxable > 1000000) tax += (taxable - 1000000) * 0.30;
  return Math.round(tax * 1.04);
}

// Reusable 3D Mouse-Tilt + Glare Card Component
function TiltCard({ className = '', maxTilt = 7, children, ...rest }) {
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -2 * maxTilt;
    const ry = ((x / rect.width) - 0.5) * 2 * maxTilt;
    setStyle({
      transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`,
      '--glare-x': `${((x / rect.width) * 100).toFixed(1)}%`,
      '--glare-y': `${((y / rect.height) * 100).toFixed(1)}%`,
    });
  };

  const handleLeave = () => {
    setStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)' });
  };

  return (
    <div
      className={`tilt-card ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [heroTilt, setHeroTilt] = useState({ rx: 4, ry: -6 });
  const [dueFilter, setDueFilter] = useState('ALL');
  const [dueDates, setDueDates] = useState(INITIAL_DUE_DATES);

  // Calculators
  const [calcTab, setCalcTab] = useState('TAX');
  const [annualIncome, setAnnualIncome] = useState(1400000);
  const [deductions, setDeductions] = useState(150000);
  const [gstAmount, setGstAmount] = useState(10000);
  const [gstRate, setGstRate] = useState(18);
  const [gstMode, setGstMode] = useState('exclusive');

  // Firm Settings
  const [firmInfo, setFirmInfo] = useState({
    name: 'Pawan Jangir & Co.',
    city: 'Gurugram',
    email: 'info@pawanjangirco.com',
    phone: '+91-9876543210',
    address: 'Sector 26, MG Road, Gurugram, Haryana - 122004',
  });

  // Contact / Queries
  const [queries, setQueries] = useState([
    {
      id: 101,
      name: 'Rohit Mehta',
      city: 'Delhi',
      email: 'rohit@example.com',
      mobile: '9811002233',
      message: 'Need consultation for Private Limited GST registration.',
      status: 'New',
    },
  ]);
  const [formData, setFormData] = useState({ name: '', city: '', email: '', mobile: '', message: '' });

  // Admin Drawer
  const [adminOpen, setAdminOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [adminTab, setAdminTab] = useState('queries');
  const [newDue, setNewDue] = useState({ category: 'GST', title: '', due: '', status: 'Priority' });

  // Toast
  const [toast, setToast] = useState('');
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  // Sticky glass navbar shrink + Scroll Reveal Observer
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  // Auto-advance hero carousel softly
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handleHeroMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({ rx: Number((-y * 10).toFixed(2)), ry: Number((x * 12).toFixed(2)) });
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      showToast('Please enter at least Name and E-Mail.');
      return;
    }
    setQueries([{ id: Date.now(), ...formData, status: 'New' }, ...queries]);
    setFormData({ name: '', city: '', email: '', mobile: '', message: '' });
    showToast('Query submitted successfully! Our team will contact you shortly.');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginUser === 'admin' && loginPass === 'admin123') {
      setIsLoggedIn(true);
      showToast('Welcome to Pawan Jangir & Co. Admin Dashboard');
    } else {
      showToast('Invalid credentials. Use admin / admin123');
    }
  };

  const exportQueriesCSV = () => {
    const headers = ['ID,Name,City,Email,Mobile,Message,Status'];
    const rows = queries.map((q) =>
      [q.id, q.name, q.city, q.email, q.mobile, q.message, q.status]
        .map((v) => '"' + String(v || '').replace(/"/g, '""') + '"')
        .join(',')
    );
    const blob = new Blob([[...headers, ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pawan-jangir-queries.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const addDueDate = (e) => {
    e.preventDefault();
    if (!newDue.title || !newDue.due) return;
    setDueDates([{ id: Date.now(), ...newDue }, ...dueDates]);
    setNewDue({ category: 'GST', title: '', due: '', status: 'Priority' });
    showToast('Compliance due date added.');
  };

  const deleteDueDate = (id) => {
    setDueDates(dueDates.filter((d) => d.id !== id));
    showToast('Due date removed.');
  };

  const filteredDueDates = dueFilter === 'ALL' ? dueDates : dueDates.filter((d) => d.category === dueFilter);
  const newTax = calculateNewRegimeTax(Number(annualIncome) || 0);
  const oldTax = calculateOldRegimeTax(Number(annualIncome) || 0, Number(deductions) || 0);
  const maxTax = Math.max(newTax, oldTax, 1);

  const gstAmtNum = Number(gstAmount) || 0;
  const gstRateNum = Number(gstRate) || 0;
  const baseAmt = gstMode === 'exclusive' ? gstAmtNum : gstAmtNum / (1 + gstRateNum / 100);
  const totalGst = gstMode === 'exclusive' ? (gstAmtNum * gstRateNum) / 100 : gstAmtNum - baseAmt;
  const netPayable = baseAmt + totalGst;

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <div>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <span className="top-bar-item">📍 {firmInfo.city}</span>
          <span className="top-bar-item">✉️ {firmInfo.email}</span>
          <span className="top-bar-item">📞 {firmInfo.phone}</span>
        </div>
      </div>

      {/* Floating Glass Navbar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="brand">
            <div className="ca-badge">
              <img src={caLogo} alt="CA India" className="ca-logo-img" />
            </div>
            <div className="brand-text">
              <h1>{firmInfo.name.toUpperCase()}</h1>
              <p>CHARTERED ACCOUNTANTS</p>
            </div>
          </a>

          <ul className="nav-links">
            <li><a href="#home">HOME</a></li>
            <li><a href="#about">ABOUT</a></li>
            <li><a href="#team">TEAM</a></li>
            <li><a href="#services">SERVICES</a></li>
            <li><a href="#industries">INDUSTRIES</a></li>
            <li><a href="#tools">KNOWLEDGE BANK</a></li>
            <li>
              <button className="nav-btn-link" onClick={() => setAdminOpen(true)}>
                ADMIN ▾
              </button>
            </li>
            <li><a href="#contact" className="nav-pill-btn">CONTACT US</a></li>
          </ul>
        </div>
      </header>

      {/* Hero Section with 3D Floating Dashboard */}
      <section
        id="home"
        className="hero"
        onMouseMove={handleHeroMove}
        onMouseLeave={() => setHeroTilt({ rx: 4, ry: -6 })}
      >
        <div className="geo-ring r1" />
        <div className="geo-ring r2" />
        <div className="geo-cube" />

        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">✦ {currentSlide.badge}</span>
            <h2>{currentSlide.title}</h2>
            <p>{currentSlide.desc}</p>
            <div className="hero-actions">
              <a href="#services" className="btn-gold">Explore Services ↗</a>
              <a href="#tools" className="btn-pill-light">Tax Calculators ↗</a>
            </div>
            <div className="hero-controls">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  className={`hero-dot ${idx === slideIdx ? 'active' : ''}`}
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="hero-3d-stage">
            <div
              className="hero-3d-board"
              style={{
                transform: `rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
              }}
            >
              <div className="board-header">
                <div className="board-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="board-title">Compliance Desk • Live</span>
              </div>

              <div className="board-grid">
                <div className="stat-tile">
                  <small>Direct Tax</small>
                  <strong>ITR &amp; TDS</strong>
                  <span className="mini-pill">Old vs New</span>
                </div>
                <div className="stat-tile">
                  <small>Indirect Tax</small>
                  <strong>GST Filings</strong>
                  <span className="mini-pill">GSTR-1 / 3B</span>
                </div>
                <div className="stat-tile">
                  <small>Assurance</small>
                  <strong>Audit Suite</strong>
                  <span className="mini-pill">Statutory</span>
                </div>
                <div className="stat-tile">
                  <small>Corporate</small>
                  <strong>ROC &amp; MCA</strong>
                  <span className="mini-pill">Compliance</span>
                </div>
              </div>

              <div className="board-footer">
                <span>Active Deadlines Tracked</span>
                <strong style={{ color: '#f4d87c' }}>{dueDates.length} Items</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick 3-Card Grid with 3D Tilt */}
      <section className="quick-grid-section reveal">
        <div className="container quick-grid">
          <TiltCard className="quick-card">
            <div>
              <h3>Query Sheet</h3>
              <p>If you have any query regarding taxation, GST, or audits, fill in our form and we will get in touch shortly.</p>
            </div>
            <div>
              <a href="#contact" className="btn-pill-dark">View More ↗</a>
            </div>
          </TiltCard>

          <TiltCard className="quick-card dark-feature">
            <div>
              <div className="big-stat">8+</div>
              <h3>Our Services</h3>
              <p>{firmInfo.name} offers a comprehensive spectrum of accounting, tax, and compliance services tailored to businesses.</p>
            </div>
            <div>
              <a href="#services" className="btn-pill-light">Some Services ↗</a>
            </div>
          </TiltCard>

          <TiltCard className="quick-card">
            <div>
              <h3>Admin Login</h3>
              <p>Manage client queries, update compliance due dates, and control firm contact settings from one slide-over dashboard.</p>
            </div>
            <div>
              <button className="btn-pill-dark" onClick={() => setAdminOpen(true)}>Login ↗</button>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="reveal">
        <div className="section-banner">
          <div className="container">
            <h2>About Us</h2>
          </div>
        </div>
        <div className="container about-content">
          <div className="about-glass">
            <p>
              <strong>{firmInfo.name}</strong> is a Chartered Accountancy firm focused on delivering reliable financial,
              taxation, audit, and corporate advisory solutions. Operating with a commitment to professional ethics and
              regulatory accuracy, we support startups, MSMEs, corporates, and individuals across India.
            </p>
            <h3>Why Choose {firmInfo.name}?</h3>
            <ul className="about-list">
              <li><strong>Comprehensive Solutions:</strong> Integrated support spanning accounting, GST, Income Tax, audits, and ROC filings.</li>
              <li><strong>Experienced Professionals:</strong> Dedicated team bringing domain knowledge across statutory and business needs.</li>
              <li><strong>Client-Centric Approach:</strong> Structured communication and practical guidance tailored to your business model.</li>
              <li><strong>Technology-Driven:</strong> Efficient digital workflows for documentation, reconciliations, and timely compliance.</li>
            </ul>
            <h3>Our Vision</h3>
            <p>
              To serve as a trusted professional partner fostering sustainable growth through transparent compliance,
              sound financial advisory, and consistent quality.
            </p>
          </div>
        </div>
      </section>

      {/* Services Dark Section with 3D Tilt Cards */}
      <section id="services" className="services-section reveal">
        <div className="container">
          <h2>Services</h2>
          <div className="services-grid">
            {SERVICES.map((svc) => (
              <TiltCard key={svc.title} className="service-card" maxTilt={8}>
                <div className="service-card-visual">{svc.icon}</div>
                <div className="service-card-body">
                  <div>
                    <h3>{svc.title}</h3>
                    <p>{svc.desc}</p>
                  </div>
                  <div>
                    <a href="#contact" className="btn-pill-light" style={{ padding: '6px 16px', fontSize: '0.8rem' }}>
                      Read More ↗
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Industries 18-Card Grid */}
      <section id="industries" className="reveal">
        <div className="section-banner">
          <div className="container">
            <h2>Industries</h2>
          </div>
        </div>
        <div className="container industries-section">
          <div className="industries-grid">
            {INDUSTRIES.map((ind) => (
              <div key={ind.name} className="industry-card">
                <div className="industry-icon">{ind.icon}</div>
                <h4>{ind.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Bank: Due Dates & Calculators with Animated Comparison Bars */}
      <section id="tools" className="tools-section reveal">
        <div className="container tools-grid">
          <div className="tool-card">
            <h3>Compliance &amp; Due Date Tracker</h3>
            <div className="tab-row">
              {['ALL', 'GST', 'TDS', 'ROC'].map((cat) => (
                <button
                  key={cat}
                  className={`tab-btn ${dueFilter === cat ? 'active' : ''}`}
                  onClick={() => setDueFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <table className="due-table">
              <thead>
                <tr>
                  <th>Compliance</th>
                  <th>Category</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredDueDates.map((d) => (
                  <tr key={d.id}>
                    <td>{d.title}</td>
                    <td>{d.category}</td>
                    <td>{d.due}</td>
                    <td>
                      <span
                        className={`badge ${
                          d.status === 'Crucial' ? 'badge-high' : d.status === 'Priority' ? 'badge-med' : 'badge-ok'
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="tool-card">
            <h3>Tax &amp; GST Calculators</h3>
            <div className="tab-row">
              <button className={`tab-btn ${calcTab === 'TAX' ? 'active' : ''}`} onClick={() => setCalcTab('TAX')}>
                Income Tax (Old vs New)
              </button>
              <button className={`tab-btn ${calcTab === 'GST' ? 'active' : ''}`} onClick={() => setCalcTab('GST')}>
                GST Calculator
              </button>
            </div>

            {calcTab === 'TAX' ? (
              <div>
                <div className="calc-field">
                  <label>Annual Gross Income (₹)</label>
                  <input
                    type="number"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(e.target.value)}
                  />
                </div>
                <div className="calc-field">
                  <label>Old Regime Deductions (80C/80D/HRA ₹)</label>
                  <input
                    type="number"
                    value={deductions}
                    onChange={(e) => setDeductions(e.target.value)}
                  />
                </div>
                <div className="calc-result">
                  <div className="meter-group">
                    <div className="meter-label">
                      <span>New Regime Tax</span>
                      <strong>₹ {newTax.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="meter-track">
                      <div className="meter-fill new-bar" style={{ width: `${(newTax / maxTax) * 100}%` }} />
                    </div>
                  </div>
                  <div className="meter-group">
                    <div className="meter-label">
                      <span>Old Regime Tax</span>
                      <strong>₹ {oldTax.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="meter-track">
                      <div className="meter-fill old-bar" style={{ width: `${(oldTax / maxTax) * 100}%` }} />
                    </div>
                  </div>
                  <div className="calc-row highlight">
                    <span>Beneficial Option</span>
                    <span>{newTax <= oldTax ? 'New Regime' : 'Old Regime'}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="calc-field">
                  <label>Amount (₹)</label>
                  <input
                    type="number"
                    value={gstAmount}
                    onChange={(e) => setGstAmount(e.target.value)}
                  />
                </div>
                <div className="calc-field">
                  <label>GST Rate (%)</label>
                  <select value={gstRate} onChange={(e) => setGstRate(e.target.value)}>
                    <option value={5}>5%</option>
                    <option value={12}>12%</option>
                    <option value={18}>18%</option>
                    <option value={28}>28%</option>
                  </select>
                </div>
                <div className="calc-field">
                  <label>Calculation Mode</label>
                  <select value={gstMode} onChange={(e) => setGstMode(e.target.value)}>
                    <option value="exclusive">Exclusive (Add GST)</option>
                    <option value="inclusive">Inclusive (Remove GST)</option>
                  </select>
                </div>
                <div className="calc-result">
                  <div className="calc-row">
                    <span>Base Value</span>
                    <strong>₹ {baseAmt.toFixed(2)}</strong>
                  </div>
                  <div className="calc-row">
                    <span>Total GST ({gstRate}%) / CGST+SGST</span>
                    <strong>₹ {totalGst.toFixed(2)} ({(totalGst / 2).toFixed(2)} each)</strong>
                  </div>
                  <div className="calc-row highlight">
                    <span>Final Invoice Amount</span>
                    <span>₹ {netPayable.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="team-section reveal">
        <div className="container team-layout">
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '14px', color: 'var(--slate-dark)' }}>Our Team</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              {firmInfo.name} brings together qualified Chartered Accountants and dedicated professionals committed to
              accuracy, statutory compliance, and practical business advisory.
            </p>
            <a href="#contact" className="btn-pill-dark">Get In Touch ↗</a>
          </div>
          <div className="team-cards">
            {TEAM.map((m) => (
              <TiltCard key={m.name} className="team-card" maxTilt={6}>
                <div className="avatar-ring">
                  <div className="team-avatar">{m.initials}</div>
                </div>
                <h4>{m.name}</h4>
                <p>{m.role}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section reveal">
        <div className="container contact-grid">
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '16px', color: 'var(--slate-dark)' }}>
              Get in touch or visit us
            </h2>
            <p style={{ marginBottom: '10px' }}>📍 {firmInfo.address}</p>
            <p style={{ marginBottom: '10px' }}>✉️ {firmInfo.email}</p>
            <p style={{ marginBottom: '10px' }}>📞 {firmInfo.phone}</p>
          </div>

          <form className="contact-form-box" onSubmit={handleInquirySubmit}>
            <div className="form-row">
              <input
                type="text"
                placeholder="Name *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div className="form-row">
              <input
                type="email"
                placeholder="E-Mail *"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                type="text"
                placeholder="Mobile"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
            </div>
            <div style={{ marginBottom: '18px' }}>
              <textarea
                rows="3"
                placeholder="Type Your Message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
            <button type="submit" className="btn-primary">Send Query ↗</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <div className="footer-top">
        <div className="container footer-top-inner">
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <a href="#about">About Us</a>
            <a href="#team">Our Team</a>
            <a href="#contact">Contact</a>
            <a href="#disclaimer">Disclaimer</a>
          </div>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <span>📞 {firmInfo.phone}</span>
            <span>✉️ {firmInfo.email}</span>
          </div>
        </div>
      </div>

      <footer className="footer-main" id="disclaimer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{ marginBottom: '12px' }}>
                <div className="ca-badge"><img src={caLogo} alt="CA India" className="ca-logo-img" /></div>
                <div className="brand-text">
                  <h1 style={{ fontSize: '1.05rem' }}>{firmInfo.name.toUpperCase()}</h1>
                  <p>CHARTERED ACCOUNTANTS</p>
                </div>
              </div>
              <p>Professional Chartered Accountancy services in taxation, audit, assurance, and corporate compliance.</p>
            </div>
            <div>
              <h4>Contact Us</h4>
              <p>{firmInfo.email}</p>
              <p>{firmInfo.phone}</p>
            </div>
            <div>
              <h4>Our Address</h4>
              <p>{firmInfo.address}</p>
            </div>
            <div>
              <h4>Our Presence</h4>
              <p>Delhi</p>
              <p>Haryana</p>
              <p>Rajasthan</p>
              <p>Uttar Pradesh</p>
            </div>
          </div>

          <div className="footer-disclaimer">
            <span>
              ICAI Disclaimer: As per the guidelines of the Institute of Chartered Accountants of India (ICAI), this website
              is strictly informational and does not constitute solicitation or advertisement.
            </span>
            <span>© 2026 {firmInfo.name} | All Rights Reserved</span>
          </div>
        </div>
      </footer>

      {/* Slide-Over Glass Admin Dashboard Drawer */}
      {adminOpen && (
        <div className="admin-backdrop" onClick={() => setAdminOpen(false)}>
          <div className="admin-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="admin-drawer-header">
              <h3>Admin Dashboard — {firmInfo.name}</h3>
              <button className="close-btn" onClick={() => setAdminOpen(false)}>✕</button>
            </div>

            <div className="admin-drawer-body">
              {!isLoggedIn ? (
                <form onSubmit={handleLogin} style={{ maxWidth: '420px', margin: '30px auto' }}>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                    Demo Login: Username <strong>admin</strong> / Password <strong>admin123</strong>
                  </p>
                  <div className="calc-field">
                    <label>Username</label>
                    <input value={loginUser} onChange={(e) => setLoginUser(e.target.value)} placeholder="admin" />
                  </div>
                  <div className="calc-field">
                    <label>Password</label>
                    <input type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="admin123" />
                  </div>
                  <button type="submit" className="btn-primary">Sign In ↗</button>
                </form>
              ) : (
                <div>
                  <div className="admin-kpi-row">
                    <div className="admin-kpi">
                      <small>Total Queries</small>
                      <strong>{queries.length}</strong>
                    </div>
                    <div className="admin-kpi">
                      <small>Active Deadlines</small>
                      <strong>{dueDates.length}</strong>
                    </div>
                    <div className="admin-kpi">
                      <small>Office City</small>
                      <strong>{firmInfo.city}</strong>
                    </div>
                  </div>

                  <div className="tab-row">
                    <button className={`tab-btn ${adminTab === 'queries' ? 'active' : ''}`} onClick={() => setAdminTab('queries')}>
                      Queries ({queries.length})
                    </button>
                    <button className={`tab-btn ${adminTab === 'dues' ? 'active' : ''}`} onClick={() => setAdminTab('dues')}>
                      Due Dates
                    </button>
                    <button className={`tab-btn ${adminTab === 'settings' ? 'active' : ''}`} onClick={() => setAdminTab('settings')}>
                      Firm Settings
                    </button>
                    <button className="tab-btn" onClick={() => setIsLoggedIn(false)}>Logout</button>
                  </div>

                  {adminTab === 'queries' && (
                    <div>
                      <div style={{ marginBottom: '10px', textAlign: 'right' }}>
                        <button className="btn-pill-dark" onClick={exportQueriesCSV}>Export CSV ↗</button>
                      </div>
                      <table className="due-table">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>City</th>
                            <th>Contact</th>
                            <th>Message</th>
                          </tr>
                        </thead>
                        <tbody>
                          {queries.map((q) => (
                            <tr key={q.id}>
                              <td>{q.name}</td>
                              <td>{q.city}</td>
                              <td>{q.email}<br />{q.mobile}</td>
                              <td>{q.message}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {adminTab === 'dues' && (
                    <div>
                      <form onSubmit={addDueDate} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr 1fr auto', gap: '8px', marginBottom: '14px' }}>
                        <select value={newDue.category} onChange={(e) => setNewDue({ ...newDue, category: e.target.value })}>
                          <option>GST</option>
                          <option>TDS</option>
                          <option>ROC</option>
                        </select>
                        <input
                          placeholder="Compliance Title"
                          value={newDue.title}
                          onChange={(e) => setNewDue({ ...newDue, title: e.target.value })}
                        />
                        <input
                          placeholder="Due Date"
                          value={newDue.due}
                          onChange={(e) => setNewDue({ ...newDue, due: e.target.value })}
                        />
                        <select value={newDue.status} onChange={(e) => setNewDue({ ...newDue, status: e.target.value })}>
                          <option>Priority</option>
                          <option>Crucial</option>
                          <option>Regular</option>
                        </select>
                        <button type="submit" className="btn-primary" style={{ padding: '6px 14px' }}>Add</button>
                      </form>
                      <table className="due-table">
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Due</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {dueDates.map((d) => (
                            <tr key={d.id}>
                              <td>{d.title}</td>
                              <td>{d.category}</td>
                              <td>{d.due}</td>
                              <td>
                                <button className="tab-btn" onClick={() => deleteDueDate(d.id)}>Delete</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {adminTab === 'settings' && (
                    <div>
                      <div className="calc-field">
                        <label>Firm Name</label>
                        <input value={firmInfo.name} onChange={(e) => setFirmInfo({ ...firmInfo, name: e.target.value })} />
                      </div>
                      <div className="calc-field">
                        <label>City</label>
                        <input value={firmInfo.city} onChange={(e) => setFirmInfo({ ...firmInfo, city: e.target.value })} />
                      </div>
                      <div className="calc-field">
                        <label>Email</label>
                        <input value={firmInfo.email} onChange={(e) => setFirmInfo({ ...firmInfo, email: e.target.value })} />
                      </div>
                      <div className="calc-field">
                        <label>Phone</label>
                        <input value={firmInfo.phone} onChange={(e) => setFirmInfo({ ...firmInfo, phone: e.target.value })} />
                      </div>
                      <div className="calc-field">
                        <label>Office Address</label>
                        <input value={firmInfo.address} onChange={(e) => setFirmInfo({ ...firmInfo, address: e.target.value })} />
                      </div>
                      <button className="btn-primary" onClick={() => showToast('Firm settings updated live!')}>
                        Save Changes
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
