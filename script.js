// script.js - Complete with all pages functionality

// Properties Data (12 properties)
const propertiesData = [
  { id: 1, title: "Modern Apartment in Fifth Settlement", location: "new cairo", type: "apartment", price: 6800000, priceFormatted: "6,800,000", bedrooms: 3, bathrooms: 2, area: 150, image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Sale", badgeType: "sale" },
  { id: 2, title: "Luxury Villa with Private Garden", location: "sheikh zayed", type: "villa", price: 18500000, priceFormatted: "18,500,000", bedrooms: 5, bathrooms: 4, area: 380, image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1475&q=80", badge: "Sale", badgeType: "sale" },
  { id: 3, title: "Beachfront Chalet - North Coast", location: "north coast", type: "apartment", price: 12500000, priceFormatted: "12,500,000", bedrooms: 2, bathrooms: 2, area: 110, image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Rent", badgeType: "rent" },
  { id: 4, title: "Twin House in Hyde Park", location: "new cairo", type: "twin house", price: 22500000, priceFormatted: "22,500,000", bedrooms: 4, bathrooms: 3, area: 270, image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Sale", badgeType: "sale" },
  { id: 5, title: "Elegant Penthouse with Panoramic View", location: "sheikh zayed", type: "apartment", price: 9400000, priceFormatted: "9,400,000", bedrooms: 3, bathrooms: 3, area: 210, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Sale", badgeType: "sale" },
  { id: 6, title: "Luxury Villa for Rent - Marassi", location: "north coast", type: "villa", price: 3200000, priceFormatted: "3,200,000", bedrooms: 4, bathrooms: 3, area: 250, image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80", badge: "Rent", badgeType: "rent" },
  { id: 7, title: "Modern Apartment - Downtown Cairo", location: "new cairo", type: "apartment", price: 4500000, priceFormatted: "4,500,000", bedrooms: 2, bathrooms: 2, area: 120, image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Sale", badgeType: "sale" },
  { id: 8, title: "Royal Villa - Beverly Hills", location: "sheikh zayed", type: "villa", price: 35000000, priceFormatted: "35,000,000", bedrooms: 6, bathrooms: 5, area: 550, image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Sale", badgeType: "sale" },
  { id: 9, title: "Sea View Chalet - Hacienda Bay", location: "north coast", type: "chalet", price: 8500000, priceFormatted: "8,500,000", bedrooms: 3, bathrooms: 2, area: 140, image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Sale", badgeType: "sale" },
  { id: 10, title: "Penthouse - The Strip", location: "new cairo", type: "penthouse", price: 28000000, priceFormatted: "28,000,000", bedrooms: 4, bathrooms: 4, area: 320, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Sale", badgeType: "sale" },
  { id: 11, title: "Luxury Apartment - Mountain View", location: "sheikh zayed", type: "apartment", price: 7200000, priceFormatted: "7,200,000", bedrooms: 3, bathrooms: 2, area: 165, image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Rent", badgeType: "rent" },
  { id: 12, title: "Beach Villa - Sidi Abdel Rahman", location: "north coast", type: "villa", price: 45000000, priceFormatted: "45,000,000", bedrooms: 5, bathrooms: 5, area: 420, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80", badge: "Sale", badgeType: "sale" }
];

// Agents Data
const agentsData = [
  { id: 1, name: "Sarah Ahmed", role: "Senior Property Consultant", experience: "12 years", image: "https://randomuser.me/api/portraits/women/68.jpg", phone: "+20 123 456 001", email: "sarah@luxuryestates.eg", propertiesSold: 156 },
  { id: 2, name: "Mohamed Kamel", role: "Luxury Villa Specialist", experience: "15 years", image: "https://randomuser.me/api/portraits/men/32.jpg", phone: "+20 123 456 002", email: "mohamed@luxuryestates.eg", propertiesSold: 203 },
  { id: 3, name: "Nour El Din", role: "Investment Advisor", experience: "8 years", image: "https://randomuser.me/api/portraits/women/45.jpg", phone: "+20 123 456 003", email: "nour@luxuryestates.eg", propertiesSold: 89 },
  { id: 4, name: "Ahmed Hassan", role: "North Coast Expert", experience: "10 years", image: "https://randomuser.me/api/portraits/men/52.jpg", phone: "+20 123 456 004", email: "ahmed@luxuryestates.eg", propertiesSold: 124 },
  { id: 5, name: "Mona Youssef", role: "Property Manager", experience: "7 years", image: "https://randomuser.me/api/portraits/women/22.jpg", phone: "+20 123 456 005", email: "mona@luxuryestates.eg", propertiesSold: 67 },
  { id: 6, name: "Karim Reda", role: "Legal Consultant", experience: "9 years", image: "https://randomuser.me/api/portraits/men/41.jpg", phone: "+20 123 456 006", email: "karim@luxuryestates.eg", propertiesSold: 45 }
];

// Blog Posts Data
const blogPosts = [
  { id: 1, title: "Top 5 Luxury Compounds in New Cairo", date: "March 15, 2025", category: "Guides", image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69c07b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", excerpt: "Discover the most prestigious residential communities in New Cairo...", author: "Sarah Ahmed" },
  { id: 2, title: "North Coast Real Estate Market 2025", date: "March 10, 2025", category: "Market Trends", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", excerpt: "Investment opportunities and price trends along Egypt's Mediterranean coast...", author: "Mohamed Kamel" },
  { id: 3, title: "Tips for First-Time Home Buyers", date: "March 5, 2025", category: "Advice", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", excerpt: "Essential guidance for navigating the Egyptian real estate market...", author: "Nour El Din" },
  { id: 4, title: "Sustainable Luxury Living in Sheikh Zayed", date: "February 28, 2025", category: "Lifestyle", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", excerpt: "Eco-friendly luxury homes and green communities...", author: "Ahmed Hassan" },
  { id: 5, title: "Real Estate Investment ROI Calculator", date: "February 20, 2025", category: "Investment", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", excerpt: "Calculate potential returns on your property investment...", author: "Karim Reda" },
  { id: 6, title: "The Future of Smart Homes in Egypt", date: "February 15, 2025", category: "Technology", image: "https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", excerpt: "How technology is transforming luxury living...", author: "Mona Youssef" }
];

// Helper Functions
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast-message';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// Render Featured Properties on Homepage
function renderFeaturedProperties() {
  const container = document.getElementById('propertiesContainer');
  if (!container) return;
  const featured = propertiesData.slice(0, 6);
  container.innerHTML = featured.map(prop => `
    <div class="col-lg-4 col-md-6" data-aos="fade-up">
      <div class="property-card">
        <div class="card-img-wrapper"><img src="${prop.image}" loading="lazy"><span class="property-badge ${prop.badgeType === 'sale' ? 'badge-sale' : 'badge-rent'}">${prop.badge}</span></div>
        <div class="card-body">
          <h5 class="property-title">${prop.title}</h5>
          <div class="property-price">${prop.priceFormatted} EGP</div>
          <div class="property-details"><span><i class="fas fa-bed"></i> ${prop.bedrooms} Beds</span><span><i class="fas fa-bath"></i> ${prop.bathrooms} Baths</span><span><i class="fas fa-ruler-combined"></i> ${prop.area} m²</span></div>
          <a href="property-details.html?id=${prop.id}" class="btn-outline-gold w-100 text-center d-block">View Details <i class="fas fa-arrow-right ms-1"></i></a>
        </div>
      </div>
    </div>
  `).join('');
}

// All Properties Page Functions
let currentPage = 1;
let itemsPerPage = 6;
let currentView = 'grid';
let currentFilters = { location: 'all', type: 'all', price: 'any', search: '' };

function filterPropertiesData() {
  let filtered = [...propertiesData];
  if (currentFilters.location !== 'all') filtered = filtered.filter(p => p.location === currentFilters.location);
  if (currentFilters.type !== 'all') filtered = filtered.filter(p => p.type === currentFilters.type);
  if (currentFilters.price !== 'any') filtered = filtered.filter(p => p.price <= parseInt(currentFilters.price));
  if (currentFilters.search) filtered = filtered.filter(p => p.title.toLowerCase().includes(currentFilters.search.toLowerCase()));
  return filtered;
}

function renderAllProperties() {
  const container = document.getElementById('allPropertiesContainer');
  const resultsSpan = document.getElementById('resultsCount');
  if (!container) return;
  
  const filtered = filterPropertiesData();
  if (resultsSpan) resultsSpan.innerText = filtered.length;
  
  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);
  
  if (paginated.length === 0) {
    container.innerHTML = '<div class="col-12"><div class="no-results text-center py-5"><i class="fas fa-home fa-3x mb-3"></i><h4>No properties found</h4></div></div>';
    return;
  }
  
  const gridClass = currentView === 'grid' ? 'col-lg-4 col-md-6' : 'col-12';
  container.className = currentView === 'grid' ? 'row g-4' : 'row g-4 list-view';
  
  container.innerHTML = paginated.map(prop => `
    <div class="${gridClass}">
      <div class="property-card ${currentView === 'list' ? 'd-flex flex-row' : ''}" style="${currentView === 'list' ? 'display: flex; flex-direction: row;' : ''}">
        <div class="card-img-wrapper" style="${currentView === 'list' ? 'width: 280px;' : ''}"><img src="${prop.image}" style="height: 100%; object-fit: cover;"><span class="property-badge ${prop.badgeType === 'sale' ? 'badge-sale' : 'badge-rent'}">${prop.badge}</span></div>
        <div class="card-body flex-grow-1">
          <h5 class="property-title">${prop.title}</h5>
          <div class="property-price">${prop.priceFormatted} EGP</div>
          <div class="property-details"><span><i class="fas fa-bed"></i> ${prop.bedrooms}</span><span><i class="fas fa-bath"></i> ${prop.bathrooms}</span><span><i class="fas fa-ruler-combined"></i> ${prop.area}m²</span></div>
          <div class="d-flex gap-2 mt-3"><a href="property-details.html?id=${prop.id}" class="btn-outline-gold flex-grow-1 text-center">View Details</a><button class="btn-outline-gold add-to-compare" data-id="${prop.id}"><i class="fas fa-chart-simple"></i></button></div>
        </div>
      </div>
    </div>
  `).join('');
  
  // Add compare buttons event
  document.querySelectorAll('.add-to-compare').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(btn.dataset.id);
      let compareList = JSON.parse(localStorage.getItem('compareList') || '[]');
      if (!compareList.includes(id) && compareList.length < 3) {
        compareList.push(id);
        localStorage.setItem('compareList', JSON.stringify(compareList));
        showToast('Property added to compare');
      } else if (compareList.includes(id)) {
        showToast('Property already in compare list');
      } else {
        showToast('You can compare up to 3 properties');
      }
    });
  });
  
  renderPagination(filtered.length);
}

function renderPagination(totalItems) {
  const container = document.getElementById('pagination');
  if (!container) return;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) { container.innerHTML = ''; return; }
  
  let html = '<ul class="pagination">';
  for (let i = 1; i <= totalPages; i++) {
    html += `<li class="page-item ${i === currentPage ? 'active' : ''}"><button class="page-link" data-page="${i}">${i}</button></li>`;
  }
  html += '</ul>';
  container.innerHTML = html;
  document.querySelectorAll('.page-link').forEach(btn => {
    btn.addEventListener('click', () => { currentPage = parseInt(btn.dataset.page); renderAllProperties(); window.scrollTo({ top: 400 }); });
  });
}

// Agents Page
function renderAgents() {
  const container = document.getElementById('agentsContainer');
  if (!container) return;
  container.innerHTML = agentsData.map(agent => `
    <div class="col-lg-4 col-md-6" data-aos="fade-up">
      <div class="property-card text-center p-4">
        <img src="${agent.image}" class="rounded-circle mb-3" width="120" height="120" style="object-fit: cover;">
        <h4>${agent.name}</h4>
        <p class="text-gold fw-bold">${agent.role}</p>
        <p class="text-muted small"><i class="fas fa-star text-gold"></i> ${agent.experience} experience</p>
        <p class="text-muted small"><i class="fas fa-home"></i> ${agent.propertiesSold}+ properties sold</p>
        <hr>
        <div class="d-flex justify-content-center gap-2"><a href="tel:${agent.phone}" class="btn btn-gold btn-sm"><i class="fas fa-phone-alt"></i> Call</a><a href="mailto:${agent.email}" class="btn btn-outline-gold btn-sm"><i class="fas fa-envelope"></i> Email</a></div>
      </div>
    </div>
  `).join('');
}

// Blog Page
function renderBlog() {
  const container = document.getElementById('blogContainer');
  if (!container) return;
  container.innerHTML = blogPosts.map(post => `
    <div class="col-lg-4 col-md-6" data-aos="fade-up">
      <div class="property-card">
        <div class="card-img-wrapper"><img src="${post.image}" style="height: 200px; width: 100%; object-fit: cover;"></div>
        <div class="card-body">
          <div class="d-flex justify-content-between mb-2"><span class="badge bg-gold">${post.category}</span><small class="text-muted"><i class="far fa-calendar-alt"></i> ${post.date}</small></div>
          <h5 class="property-title">${post.title}</h5>
          <p class="text-muted small">${post.excerpt}</p>
          <hr><div class="d-flex justify-content-between align-items-center"><small><i class="fas fa-user"></i> ${post.author}</small><a href="#" class="text-gold">Read More <i class="fas fa-arrow-right"></i></a></div>
        </div>
      </div>
    </div>
  `).join('');
}

// Compare Page
let compareProperties = [];

function loadComparePage() {
  const compareList = JSON.parse(localStorage.getItem('compareList') || '[]');
  compareProperties = propertiesData.filter(p => compareList.includes(p.id));
  updateCompareTable();
  populateSelect();
}

function populateSelect() {
  const select = document.getElementById('addPropertySelect');
  if (!select) return;
  const comparedIds = compareProperties.map(p => p.id);
  const available = propertiesData.filter(p => !comparedIds.includes(p.id));
  select.innerHTML = '<option value="">-- Select property to compare --</option>' + available.map(p => `<option value="${p.id}">${p.title}</option>`).join('');
  select.onchange = function() {
    if (this.value && compareProperties.length < 3) {
      const prop = propertiesData.find(p => p.id == this.value);
      if (prop && !compareProperties.find(c => c.id === prop.id)) {
        compareProperties.push(prop);
        localStorage.setItem('compareList', JSON.stringify(compareProperties.map(p => p.id)));
        updateCompareTable();
        populateSelect();
        showToast(`${prop.title} added to compare`);
      }
    }
    this.value = '';
  };
}

function updateCompareTable() {
  const tbody = document.getElementById('compareBody');
  const prop1Header = document.getElementById('prop1Header');
  const prop2Header = document.getElementById('prop2Header');
  const prop3Header = document.getElementById('prop3Header');
  if (!tbody) return;
  
  while (compareProperties.length < 3) compareProperties.push(null);
  
  if (prop1Header) prop1Header.innerHTML = compareProperties[0] ? `${compareProperties[0].title} <i class="fas fa-times remove-compare ms-2" data-id="${compareProperties[0]?.id}"></i>` : 'Empty';
  if (prop2Header) prop2Header.innerHTML = compareProperties[1] ? `${compareProperties[1].title} <i class="fas fa-times remove-compare ms-2" data-id="${compareProperties[1]?.id}"></i>` : 'Empty';
  if (prop3Header) prop3Header.innerHTML = compareProperties[2] ? `${compareProperties[2].title} <i class="fas fa-times remove-compare ms-2" data-id="${compareProperties[2]?.id}"></i>` : 'Empty';
  
  const features = ['Price', 'Bedrooms', 'Bathrooms', 'Area (m²)', 'Location', 'Type', 'Status'];
  tbody.innerHTML = features.map(feature => `
    <tr>
      <td class="fw-bold">${feature}</td>
      ${[0,1,2].map(i => `<td>${compareProperties[i] ? (feature === 'Price' ? `${compareProperties[i].priceFormatted} EGP` : feature === 'Location' ? compareProperties[i].location.toUpperCase() : feature === 'Type' ? compareProperties[i].type : feature === 'Status' ? compareProperties[i].badge : compareProperties[i][feature.toLowerCase().replace(' ', '')] || 'N/A') : '—'}</td>`).join('')}
    </tr>
  `).join('');
  
  document.querySelectorAll('.remove-compare').forEach(el => {
    el.addEventListener('click', () => {
      const id = parseInt(el.dataset.id);
      compareProperties = compareProperties.filter(p => p && p.id !== id);
      while (compareProperties.length < 3) compareProperties.push(null);
      localStorage.setItem('compareList', JSON.stringify(compareProperties.filter(p => p).map(p => p.id)));
      updateCompareTable();
      populateSelect();
      showToast('Property removed from compare');
    });
  });
}

// Initialize based on current page
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ duration: 800, once: true });
  
  // Homepage featured properties
  renderFeaturedProperties();
  
  // Properties page
  if (document.getElementById('allPropertiesContainer')) {
    const filterLocation = document.getElementById('filterLocation');
    const filterType = document.getElementById('filterType');
    const filterPrice = document.getElementById('filterPrice');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtnProp');
    const gridView = document.getElementById('gridView');
    const listView = document.getElementById('listView');
    
    if (filterLocation) filterLocation.onchange = () => { currentFilters.location = filterLocation.value; currentPage = 1; renderAllProperties(); };
    if (filterType) filterType.onchange = () => { currentFilters.type = filterType.value; currentPage = 1; renderAllProperties(); };
    if (filterPrice) filterPrice.onchange = () => { currentFilters.price = filterPrice.value; currentPage = 1; renderAllProperties(); };
    if (searchBtn) searchBtn.onclick = () => { currentFilters.search = searchInput.value; currentPage = 1; renderAllProperties(); };
    if (gridView) gridView.onclick = () => { currentView = 'grid'; gridView.classList.add('active'); listView.classList.remove('active'); renderAllProperties(); };
    if (listView) listView.onclick = () => { currentView = 'list'; listView.classList.add('active'); gridView.classList.remove('active'); renderAllProperties(); };
    
    renderAllProperties();
  }
  
  // Agents page
  if (document.getElementById('agentsContainer')) renderAgents();
  
  // Blog page
  if (document.getElementById('blogContainer')) renderBlog();
  
  // Compare page
  if (document.getElementById('compareTable')) loadComparePage();
  
  // Back to top button
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    window.addEventListener('scroll', () => backBtn.style.display = window.scrollY > 300 ? 'flex' : 'none');
    backBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.onsubmit = (e) => { e.preventDefault(); showToast('Message sent successfully!'); contactForm.reset(); };
  
  // Preloader
  const preloader = document.querySelector('.preloader');
  if (preloader) setTimeout(() => { preloader.style.opacity = '0'; setTimeout(() => preloader.style.display = 'none', 500); }, 800);
});