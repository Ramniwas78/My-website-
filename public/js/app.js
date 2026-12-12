document.addEventListener("DOMContentLoaded", () => {
  const servicesGrid = document.getElementById("servicesGrid");
  const stoneGalleryGrid = document.getElementById("stoneGalleryGrid");
  const collectionGrid = document.getElementById("collectionGrid");
  const galleryGrid = document.getElementById("galleryGrid");
  const testimonialsGrid = document.getElementById("testimonialsGrid");
  const serviceSelect = document.getElementById("serviceSelect");
  const footerServices = document.getElementById("footerServices");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const year = document.getElementById("year");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const stoneGalleryFilters = document.querySelectorAll("#stoneGalleryFilters .filter-btn");
  const collectionFilters = document.querySelectorAll("#collectionFilters .filter-btn");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxBadge = document.getElementById("lightboxBadge");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxSub = document.getElementById("lightboxSub");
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

  // 15 Distinct Professional Marble & Granite Stones (1 unique photo per stone)
  const STONE_CATALOG = [
    // Italian Marble (5)
    {
      name: "Statuario White Marble",
      category: "Italian Marble",
      image: "assets/images/marble/statuario-white-marble.jpg",
      alt: "Statuario White Marble polished full slab showing bright white background with bold grey veins",
      description: "Renowned architectural marble favored for grand living halls, feature walls, and statement vanity tops.",
      colorPattern: "Bright crystalline white base with bold diagonal cool-grey and charcoal veining (indicative; natural slab veining varies)."
    },
    {
      name: "Calacatta Gold Marble",
      category: "Italian Marble",
      image: "assets/images/marble/calacatta-gold-marble.jpg",
      alt: "Calacatta Gold Marble polished slab featuring creamy ivory background and warm gold-taupe veins",
      description: "Warm luxury marble suited for reception counters, luxury bathrooms, and focal wall cladding.",
      colorPattern: "Creamy ivory-white ground traversed by broad amber-gold and taupe-grey veins (indicative; natural slab veining varies)."
    },
    {
      name: "Carrara White Marble",
      category: "Italian Marble",
      image: "assets/images/marble/carrara-white-marble.jpg",
      alt: "Carrara White Marble slab with soft white-grey tone and fine feathery silver veins",
      description: "Classic understated marble widely used for flooring, bathroom surfaces, and architectural borders.",
      colorPattern: "Soft cool white-grey tone with delicate, feathery linear silver-grey veining (indicative; natural slab veining varies)."
    },
    {
      name: "Arabescato Marble",
      category: "Italian Marble",
      image: "assets/images/marble/arabescato-marble.jpg",
      alt: "Arabescato Marble polished slab displaying crisp white surface with swirling dark grey reticulated veins",
      description: "Distinctive patterned marble ideal for bookmatched feature walls, islands, and custom medallions.",
      colorPattern: "Crisp white canvas with swirling, brecciated dark grey and smoky taupe web patterns (indicative; natural slab veining varies)."
    },
    {
      name: "Botticino Beige Marble",
      category: "Italian Marble",
      image: "assets/images/marble/botticino-beige-marble.jpg",
      alt: "Botticino Beige Marble slab with warm cream-beige surface and delicate hazelnut-tan veins",
      description: "Warm cream-toned marble suited for spacious villa halls, staircases, and commercial lobbies.",
      colorPattern: "Warm creamy beige and champagne-ivory base with fine hazelnut-tan and calcite lines (indicative; natural slab veining varies)."
    },

    // Indian Marble (4)
    {
      name: "Makrana White Marble",
      category: "Indian Marble",
      image: "assets/images/marble/makrana-white-marble.jpg",
      alt: "Makrana White Marble polished stone slab with milk-white crystalline surface and gentle wisps",
      description: "Timeless white crystalline marble appreciated for serene flooring, prayer rooms, and classic interiors.",
      colorPattern: "Milk-white crystalline surface with subtle, flowing pale-grey and warm ivory wisps (indicative; natural slab veining varies)."
    },
    {
      name: "Rainforest Green Marble",
      category: "Indian Marble",
      image: "assets/images/marble/rainforest-green-marble.jpg",
      alt: "Rainforest Green Marble slab showing deep forest green stone with earthy gold and brown branch veins",
      description: "Expressive decorative stone often selected for feature walls, vanity tops, and artistic inlays.",
      colorPattern: "Deep forest and moss-green background crossed by golden-amber and rust-brown branch veins (indicative; natural slab veining varies)."
    },
    {
      name: "Fantasy Brown Marble",
      category: "Indian Marble",
      image: "assets/images/marble/fantasy-brown-marble.jpg",
      alt: "Fantasy Brown Marble polished slab featuring flowing waves of taupe, pewter grey, and cream",
      description: "Fluid wave-patterned stone popular for modern countertops, island tables, and wall panels.",
      colorPattern: "Undulating bands of soft taupe-brown, pewter grey, creamy ivory, and muted sage (indicative; natural slab veining varies)."
    },
    {
      name: "Indian Green Marble",
      category: "Indian Marble",
      image: "assets/images/marble/indian-green-marble.jpg",
      alt: "Indian Green Marble polished slab with rich serpentine emerald green color and fine jade veins",
      description: "Rich emerald-toned marble widely used for traditional borders, medallions, staircases, and flooring.",
      colorPattern: "Deep serpentine emerald-green base interlaced with dark forest and pale-jade veining (indicative; natural slab veining varies)."
    },

    // Granite (6)
    {
      name: "Black Galaxy Granite",
      category: "Granite",
      image: "assets/images/granite/black-galaxy-granite.jpg",
      alt: "Black Galaxy Granite polished stone showing deep black surface speckled with golden-bronze flecks",
      description: "Iconic dark granite heavily favored for modern kitchen countertops, islands, and commercial surfaces.",
      colorPattern: "Deep jet-black background uniformly speckled with metallic golden-bronze flecks (indicative; natural grain varies)."
    },
    {
      name: "Absolute Black Granite",
      category: "Granite",
      image: "assets/images/granite/absolute-black-granite.jpg",
      alt: "Absolute Black Granite fine-grained uniform deep black natural stone surface",
      description: "Sleek, uniform dark granite well-suited for minimalist kitchens, exterior facades, and stair treads.",
      colorPattern: "Dense, uniform deep black fine-grained crystalline texture with minimal variation (indicative; natural grain varies)."
    },
    {
      name: "Kashmir White Granite",
      category: "Granite",
      image: "assets/images/granite/kashmir-white-granite.jpg",
      alt: "Kashmir White Granite natural stone with pale white-grey mineral matrix and dark burgundy flecks",
      description: "Bright speckled granite suited for light-toned kitchen counters, vanities, and wall cladding.",
      colorPattern: "Pale white and light grey mineral base dotted with charcoal and deep burgundy flecks (indicative; natural grain varies)."
    },
    {
      name: "Steel Grey Granite",
      category: "Granite",
      image: "assets/images/granite/steel-grey-granite.jpg",
      alt: "Steel Grey Granite polished natural stone texture with medium-dark silver grey crystalline grain",
      description: "Balanced neutral grey granite suited for high-traffic flooring, countertops, and outdoor steps.",
      colorPattern: "Medium-dark steel and silver-grey interlocking crystalline mineral grain (indicative; natural grain varies)."
    },
    {
      name: "Tan Brown Granite",
      category: "Granite",
      image: "assets/images/granite/tan-brown-granite.jpg",
      alt: "Tan Brown Granite porphyritic stone showing warm copper-brown feldspar crystals on dark base",
      description: "Durable warm-toned granite frequently chosen for kitchen counters, staircases, and exterior work.",
      colorPattern: "Dark charcoal-black matrix studded with warm copper-brown and chestnut crystal clusters (indicative; natural grain varies)."
    },
    {
      name: "Alaska White Granite",
      category: "Granite",
      image: "assets/images/granite/alaska-white-granite.jpg",
      alt: "Alaska White Granite natural stone displaying frosty white and silver crystals with dark charcoal flecks",
      description: "High-contrast light granite prized for bright kitchen islands, tabletops, and contemporary interiors.",
      colorPattern: "Frosty white and silver-grey quartz blend contrasted by dark charcoal mineral clusters (indicative; natural grain varies)."
    }
  ];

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
    { title: "Granite Countertop Fabrication", image: "assets/img2.jpg" },
    { title: "Waterjet Medallion & Lobby Flooring", image: "assets/img3.jpg" },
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

  // Lightbox State
  let lightboxItems = [];
  let lightboxIndex = 0;

  function renderStoneGallery(filter = "all") {
    if (!stoneGalleryGrid) return;
    stoneGalleryGrid.innerHTML = "";

    const filtered =
      filter === "all"
        ? STONE_CATALOG
        : STONE_CATALOG.filter(s => s.category === filter);

    filtered.forEach((stone, idx) => {
      const card = document.createElement("div");
      card.className = "stone-card reveal";

      let catClass = "";
      if (stone.category === "Indian Marble") catClass = "cat-indian";
      if (stone.category === "Granite") catClass = "cat-granite";

      card.innerHTML = `
        <div class="stone-photo-wrap">
          <img src="${escapeHtml(stone.image)}" alt="${escapeHtml(stone.alt)}" loading="lazy">
          <span class="stone-cat-badge ${catClass}">${escapeHtml(stone.category)}</span>
          <div class="stone-zoom-overlay">
            <span class="stone-zoom-pill">🔍 Click to Zoom</span>
          </div>
        </div>
        <div class="stone-card-footer">
          <h3>${escapeHtml(stone.name)}</h3>
          <span class="stone-card-arrow">→</span>
        </div>
      `;

      card.addEventListener("click", () => {
        openLightboxList(
          filtered.map(s => ({
            image: s.image,
            title: s.name,
            category: s.category,
            subtitle: s.colorPattern,
            service: s.category === "Granite" ? "Granite Cutting" : "Marble Cutting"
          })),
          idx
        );
      });

      stoneGalleryGrid.appendChild(card);
    });

    observeReveals();
  }

  function renderStoneCollection(filter = "all") {
    if (!collectionGrid) return;
    collectionGrid.innerHTML = "";

    const filtered =
      filter === "all"
        ? STONE_CATALOG
        : STONE_CATALOG.filter(s => s.category === filter);

    filtered.forEach((stone, idx) => {
      const card = document.createElement("div");
      card.className = "collection-card reveal";
      const serviceName = stone.category === "Granite" ? "Granite Cutting" : "Marble Cutting";
      const waText = encodeURIComponent(
        `Hello Al Bidoor Marble Company, I would like to enquire about ${stone.name} (${stone.category}).`
      );

      card.innerHTML = `
        <div class="collection-img-box">
          <img src="${escapeHtml(stone.image)}" alt="${escapeHtml(stone.alt)}" loading="lazy">
        </div>
        <div class="collection-body">
          <span class="collection-cat-pill">${escapeHtml(stone.category)}</span>
          <h3>${escapeHtml(stone.name)}</h3>
          <p class="collection-desc">${escapeHtml(stone.description)}</p>
          <div class="collection-appearance">
            <strong>Natural Color &amp; Pattern (Indicative)</strong>
            <span>${escapeHtml(stone.colorPattern)}</span>
          </div>
          <div class="collection-actions">
            <a href="#contact" class="btn-col-enquire">Enquire Now</a>
            <a href="https://wa.me/96896272666?text=${waText}" class="btn-col-wa" target="_blank" rel="noopener">💬 WhatsApp</a>
          </div>
        </div>
      `;

      const imgBox = card.querySelector(".collection-img-box");
      if (imgBox) {
        imgBox.addEventListener("click", () => {
          openLightboxList(
            filtered.map(s => ({
              image: s.image,
              title: s.name,
              category: s.category,
              subtitle: s.colorPattern,
              service: s.category === "Granite" ? "Granite Cutting" : "Marble Cutting"
            })),
            idx
          );
        });
      }

      const enquireBtn = card.querySelector(".btn-col-enquire");
      if (enquireBtn) {
        enquireBtn.addEventListener("click", () => {
          prefillEnquiry(
            serviceName,
            `Enquiry for ${stone.name} (${stone.category}). Please share available options and consultation details.`
          );
        });
      }

      collectionGrid.appendChild(card);
    });

    observeReveals();
  }

  stoneGalleryFilters.forEach(btn => {
    btn.addEventListener("click", () => {
      stoneGalleryFilters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderStoneGallery(btn.getAttribute("data-filter") || "all");
    });
  });

  collectionFilters.forEach(btn => {
    btn.addEventListener("click", () => {
      collectionFilters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderStoneCollection(btn.getAttribute("data-filter") || "all");
    });
  });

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

  function normalizeImagePath(imgPath) {
    if (!imgPath) return "assets/img1.jpg";
    return String(imgPath).replace(/^\//, "");
  }

  function loadGallery(gallery) {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = "";

    const normalized = gallery.map(item => ({
      image: normalizeImagePath(item.image),
      title: item.title || "Al Bidoor Marble Showroom",
      category: "Showroom & Workshop",
      subtitle: "Al Bidoor Marble Company — Sinaw, Ash Sharqiyah, Oman",
      service: ""
    }));

    normalized.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "gallery-card reveal";

      card.innerHTML = `
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.src='assets/img1.jpg'">
        <div class="gallery-caption">
          <strong>${escapeHtml(item.title)}</strong>
          <span>View Preview ↗</span>
        </div>
      `;

      card.addEventListener("click", () => openLightboxList(normalized, idx));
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

  function openLightboxList(items, index) {
    if (!lightboxModal || !items.length) return;
    lightboxItems = items;
    lightboxIndex = index;
    updateLightboxView();
    lightboxModal.classList.remove("hidden");
  }

  function updateLightboxView() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;

    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;

    if (item.category) {
      lightboxBadge.textContent = item.category;
      lightboxBadge.classList.remove("hidden");
    } else {
      lightboxBadge.classList.add("hidden");
    }

    if (lightboxSub) {
      lightboxSub.textContent = item.subtitle || "";
    }

    if (lightboxPrev && lightboxNext) {
      const multi = lightboxItems.length > 1;
      lightboxPrev.classList.toggle("hidden", !multi);
      lightboxNext.classList.toggle("hidden", !multi);
    }

    if (lightboxQuoteBtn) {
      lightboxQuoteBtn.onclick = () => {
        closeLightbox();
        prefillEnquiry(item.service || "", `I would like to enquire about: ${item.title}.`);
      };
    }
  }

  function closeLightbox() {
    if (lightboxModal) lightboxModal.classList.add("hidden");
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      if (!lightboxItems.length) return;
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      updateLightboxView();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      if (!lightboxItems.length) return;
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      updateLightboxView();
    });
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", e => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }
  document.addEventListener("keydown", e => {
    if (!lightboxModal || lightboxModal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lightboxPrev) lightboxPrev.click();
    if (e.key === "ArrowRight" && lightboxNext) lightboxNext.click();
  });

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

  renderStoneGallery("all");
  renderStoneCollection("all");
  loadWebsiteData();
  observeReveals();
});
