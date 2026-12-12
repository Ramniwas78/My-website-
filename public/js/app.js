document.addEventListener("DOMContentLoaded", () => {
  const servicesGrid = document.getElementById("servicesGrid");
  const productsGrid = document.getElementById("productsGrid");
  const galleryGrid = document.getElementById("galleryGrid");
  const testimonialsGrid = document.getElementById("testimonialsGrid");
  const serviceSelect = document.getElementById("serviceSelect");
  const footerServices = document.getElementById("footerServices");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const year = document.getElementById("year");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const filterButtons = document.querySelectorAll("#productFilters .filter-btn");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxQuoteBtn = document.getElementById("lightboxQuoteBtn");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile Menu Drawer
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Genuine Default Seed Data (mirrors server.js so static GitHub Pages works seamlessly)
  const FALLBACK_SERVICES = [
    {
      title: "Marble Cutting",
      description: "Precise cutting for slabs, surfaces, floors, walls and custom shapes.",
      icon: "🪨",
      tags: "Custom Sizes,Clean Edges"
    },
    {
      title: "Granite Cutting",
      description: "Heavy-duty granite cutting for kitchens, bathrooms and stair steps.",
      icon: "💎",
      tags: "All Thicknesses,Large Orders"
    },
    {
      title: "Surface Finishing",
      description: "High-gloss polishing plus honed, matte and leather finishes.",
      icon: "✨",
      tags: "Glossy,Honed,Leather"
    },
    {
      title: "Edge Profiling",
      description: "Rounded, beveled, curved and waterfall edges for elegant stonework.",
      icon: "🔲",
      tags: "10+ Edge Types"
    },
    {
      title: "Waterjet Cutting",
      description: "Millimeter-accurate mosaics, medallions and custom patterns.",
      icon: "💧",
      tags: "Mosaics,Medallions"
    },
    {
      title: "Restoration & Repair",
      description: "Crack filling, stain removal, repolishing and surface restoration.",
      icon: "🔧",
      tags: "Crack Repair,Repolishing"
    }
  ];

  const FALLBACK_GALLERY = [
    { title: "Indoor Marble Showroom", image: "assets/img1.jpg" },
    { title: "Al Bidoor Marble Exterior & Kitchen Slabs", image: "assets/img2.jpg" },
    { title: "Waterjet Medallion & Luxury Flooring", image: "assets/img3.jpg" },
    { title: "Company Building & Workshop", image: "assets/img4.jpg" }
  ];

  const FALLBACK_TESTIMONIALS = [
    {
      name: "Ahmed Al Harthi",
      role: "Homeowner, Muscat",
      text: "Excellent work on our kitchen surfaces. The cutting was precise and the finishing was excellent.",
      initials: "AH"
    },
    {
      name: "Salim Al Balushi",
      role: "Interior Designer",
      text: "We used them for a hotel lobby flooring project. Quality and accuracy were impressive.",
      initials: "SB"
    },
    {
      name: "Fatima Al Riyami",
      role: "Architect",
      text: "Their waterjet patterns for our showroom floor were beautifully executed.",
      initials: "FR"
    }
  ];

  const MARBLE_PRODUCTS = [
    {
      title: "Italian Statuario & Carrara Slabs",
      category: "Marble",
      specs: "18mm / 20mm • Bookmatched Mirror Polish",
      description: "Refined crystalline white marble with dramatic grey and champagne-gold veining for living halls and feature walls.",
      image: "assets/gallery-1.jpg",
      service: "Marble Cutting"
    },
    {
      title: "Bookmatched Feature Wall Slabs",
      category: "Marble",
      specs: "Custom Architectural Sizing • High Gloss",
      description: "Mirrored vein-matched marble panels ideal for luxury hotel lobbies, majlis interiors, and reception desks.",
      image: "assets/hero-showroom.jpg",
      service: "Surface Finishing"
    },
    {
      title: "Black Galaxy Granite Countertops",
      category: "Granite",
      specs: "20mm Heavy-Duty • Mitered Waterfall Edge",
      description: "Deep obsidian black granite with sparkling golden mineral flecks, heat and scratch resistant for modern kitchens.",
      image: "assets/gallery-2.jpg",
      service: "Granite Cutting"
    },
    {
      title: "Waterjet CNC Floor Medallions",
      category: "Bespoke",
      specs: "Millimeter CNC Precision • Custom Patterns",
      description: "Intricate circular and geometric stone inlays combining beige, emerald, and black marble for grand entrances.",
      image: "assets/gallery-3.jpg",
      service: "Waterjet Cutting"
    },
    {
      title: "Omani & Botticino Beige Marble",
      category: "Marble",
      specs: "Honed / Polished • 10+ Edge Profiles",
      description: "Warm travertine-beige and ivory slabs custom cut for villas, staircases, exterior facades, and commercial flooring.",
      image: "assets/gallery-4.jpg",
      service: "Edge Profiling"
    },
    {
      title: "Custom Staircases, Vanities & Borders",
      category: "Bespoke",
      specs: "Bullnose / Beveled / Ogee Edges",
      description: "Tailored stone fabrication for bathroom vanity counters, non-slip stair treads, and geometric floor borders.",
      image: "assets/img1.jpg",
      service: "Marble Cutting"
    }
  ];

  async function loadWebsiteData() {
    try {
      const response = await fetch("api/public");
      if (!response.ok) throw new Error("Static mode");
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) throw new Error("Static mode");

      const data = await response.json();
      loadServices(data.services && data.services.length ? data.services : FALLBACK_SERVICES);
      loadGallery(data.gallery && data.gallery.length ? data.gallery : FALLBACK_GALLERY);
      loadTestimonials(data.testimonials && data.testimonials.length ? data.testimonials : FALLBACK_TESTIMONIALS);
    } catch {
      loadServices(FALLBACK_SERVICES);
      loadGallery(FALLBACK_GALLERY);
      loadTestimonials(FALLBACK_TESTIMONIALS);
    }
  }

  function loadServices(services) {
    if (!servicesGrid) return;
    servicesGrid.innerHTML = "";

    if (serviceSelect) {
      serviceSelect.innerHTML = '<option value="">Select a service</option>';
    }
    if (footerServices) {
      footerServices.innerHTML = "";
    }

    services.forEach(service => {
      const card = document.createElement("div");
      card.className = "service-card reveal";

      const tagsHtml = (service.tags || "")
        .split(",")
        .map(t => t.trim())
        .filter(Boolean)
        .map(t => `<span class="service-tag">${escapeHtml(t)}</span>`)
        .join("");

      card.innerHTML = `
        <div class="card-icon">${escapeHtml(service.icon || "🪨")}</div>
        <h3>${escapeHtml(service.title)}</h3>
        <p>${escapeHtml(service.description)}</p>
        ${tagsHtml ? `<div class="service-tags">${tagsHtml}</div>` : ""}
      `;
      servicesGrid.appendChild(card);

      if (serviceSelect) {
        const option = document.createElement("option");
        option.value = service.title;
        option.textContent = service.title;
        serviceSelect.appendChild(option);
      }

      if (footerServices) {
        const li = document.createElement("li");
        li.innerHTML = `<a href="#services">${escapeHtml(service.title)}</a>`;
        footerServices.appendChild(li);
      }
    });

    observeReveals();
  }

  function loadProducts(filter = "all") {
    if (!productsGrid) return;
    productsGrid.innerHTML = "";

    const items =
      filter === "all"
        ? MARBLE_PRODUCTS
        : MARBLE_PRODUCTS.filter(p => p.category.toLowerCase() === filter.toLowerCase());

    items.forEach(item => {
      const card = document.createElement("div");
      card.className = "product-card reveal";

      const waText = encodeURIComponent(
        `Hello Al Bidoor Marble Company, I would like a quote for: ${item.title} (${item.specs}).`
      );

      card.innerHTML = `
        <div class="product-img">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy">
          <span class="product-badge">${escapeHtml(item.category)}</span>
        </div>
        <div class="product-body">
          <h3>${escapeHtml(item.title)}</h3>
          <div class="product-specs">${escapeHtml(item.specs)}</div>
          <p>${escapeHtml(item.description)}</p>
          <div class="product-actions">
            <a href="#contact" class="btn-prod-quote">Request Quote</a>
            <a href="https://wa.me/96896272666?text=${waText}" class="btn-prod-wa" target="_blank" rel="noopener">💬 WhatsApp</a>
          </div>
        </div>
      `;

      const quoteBtn = card.querySelector(".btn-prod-quote");
      if (quoteBtn) {
        quoteBtn.addEventListener("click", () => {
          prefillEnquiry(item.service, `Interested in ${item.title} (${item.specs}). Please share pricing and availability.`);
        });
      }

      productsGrid.appendChild(card);
    });

    observeReveals();
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      loadProducts(btn.getAttribute("data-filter") || "all");
    });
  });

  function normalizeImagePath(imgPath) {
    if (!imgPath) return "assets/img1.jpg";
    return String(imgPath).replace(/^\//, "");
  }

  function loadGallery(gallery) {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = "";

    gallery.forEach(item => {
      const card = document.createElement("div");
      card.className = "gallery-card reveal";
      const src = normalizeImagePath(item.image);
      const title = item.title || "Al Bidoor Marble Project";

      card.innerHTML = `
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}" loading="lazy" onerror="this.src='assets/img1.jpg'">
        <div class="gallery-caption">
          <strong>${escapeHtml(title)}</strong>
          <span>View Preview ↗</span>
        </div>
      `;

      card.addEventListener("click", () => openLightbox(src, title));
      galleryGrid.appendChild(card);
    });

    observeReveals();
  }

  function loadTestimonials(testimonials) {
    if (!testimonialsGrid) return;
    testimonialsGrid.innerHTML = "";

    testimonials.forEach(item => {
      const card = document.createElement("div");
      card.className = "testimonial-card reveal";
      const initials =
        item.initials ||
        (item.name || "C")
          .split(" ")
          .map(w => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();

      card.innerHTML = `
        <div>
          <div class="testi-stars">★★★★★</div>
          <p>“${escapeHtml(item.text || "")}”</p>
        </div>
        <div class="testi-author">
          <div class="testi-initials">${escapeHtml(initials)}</div>
          <div>
            <strong>${escapeHtml(item.name || "")}</strong>
            <small>${escapeHtml(item.role || "")}</small>
          </div>
        </div>
      `;
      testimonialsGrid.appendChild(card);
    });

    observeReveals();
  }

  function openLightbox(src, title) {
    if (!lightboxModal) return;
    lightboxImg.src = src;
    lightboxTitle.textContent = title;
    if (lightboxQuoteBtn) {
      lightboxQuoteBtn.onclick = () => {
        closeLightbox();
        prefillEnquiry("", `I am interested in a project similar to: ${title}.`);
      };
    }
    lightboxModal.classList.remove("hidden");
  }

  function closeLightbox() {
    if (lightboxModal) lightboxModal.classList.add("hidden");
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", e => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  function prefillEnquiry(service, message) {
    if (service && serviceSelect) {
      serviceSelect.value = service;
    }
    const msgEl = document.getElementById("contactMessage");
    if (msgEl && message) {
      msgEl.value = message;
    }
  }

  // Contact Form: preserves POST /api/enquiries when Node.js server runs + WhatsApp fallback on GitHub Pages
  if (contactForm) {
    contactForm.addEventListener("submit", async event => {
      event.preventDefault();
      const submitButton = contactForm.querySelector(".form-submit");
      const formData = new FormData(contactForm);

      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const service = String(formData.get("service") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !phone || !message) {
        if (formStatus) {
          formStatus.textContent = "Name, phone, and project details are required.";
          formStatus.style.color = "#c62828";
        }
        return;
      }

      if (formStatus) {
        formStatus.textContent = "Sending enquiry...";
        formStatus.style.color = "#8c6a2e";
      }
      if (submitButton) submitButton.disabled = true;

      try {
        await fetch("api/enquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone, email, service, message })
        });
      } catch {
        // Static GitHub Pages mode continues smoothly to WhatsApp
      }

      const whatsappMessage =
        "Hello Al Bidoor Marble Company\n\n" +
        "New Customer Enquiry\n\n" +
        "Name: " + name + "\n" +
        "Customer Phone: " + phone + "\n" +
        "Email: " + (email || "Not provided") + "\n" +
        "Service: " + (service || "Not selected") + "\n" +
        "Project Details: " + message;

      const whatsappUrl = "https://wa.me/96879159463?text=" + encodeURIComponent(whatsappMessage);

      if (formStatus) {
        formStatus.textContent = "Enquiry ready! Opening WhatsApp...";
        formStatus.style.color = "#16803c";
      }

      contactForm.reset();
      if (submitButton) submitButton.disabled = false;
      window.open(whatsappUrl, "_blank", "noopener");
    });
  }

  function observeReveals() {
    const els = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach(el => io.observe(el));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  loadProducts("all");
  loadWebsiteData();
  observeReveals();
});
