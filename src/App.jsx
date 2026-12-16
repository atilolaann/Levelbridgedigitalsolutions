import { useEffect, useRef, useState } from "react";
import { getCountries, getCountryCallingCode, isValidPhoneNumber } from "libphonenumber-js";

function BrandSelect({ id, name, value, options, onChange, ariaLabel, variant = "", searchable = false }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, options.findIndex((option) => option.value === value)));
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const selectedOption = options.find((option) => option.value === value) || options[0];
  const visibleOptions = searchable
    ? options.filter((option) => option.label.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
    : options;

  useEffect(() => {
    if (!open) return undefined;
    const closeOnOutsidePress = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector(`[data-option-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const chooseOption = (option) => {
    onChange(option.value);
    setActiveIndex(options.findIndex((item) => item.value === option.value));
    setOpen(false);
    setQuery("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const selectedIndex = Math.max(0, visibleOptions.findIndex((option) => option.value === value));
      const currentIndex = open ? activeIndex : selectedIndex;
      setOpen(true);
      setActiveIndex((currentIndex + direction + visibleOptions.length) % visibleOptions.length);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex(event.key === "Home" ? 0 : visibleOptions.length - 1);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      if (visibleOptions[activeIndex]) chooseOption(visibleOptions[activeIndex]);
    } else if ((event.key === "Enter" || event.key === " ") && !open) {
      event.preventDefault();
      setActiveIndex(Math.max(0, options.findIndex((option) => option.value === value)));
      setOpen(true);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`brand-select ${variant}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        name={name}
        value={value}
        className="brand-select-trigger"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-options`}
        aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
        aria-required="true"
        onClick={() => {
          if (!open) setActiveIndex(Math.max(0, options.findIndex((option) => option.value === value)));
          setOpen((previous) => !previous);
        }}
        onKeyDown={handleKeyDown}
      >
        <span>{selectedOption?.label}</span>
        <span className="brand-select-caret" aria-hidden="true" />
      </button>
        <div id={`${id}-options`} className="brand-select-menu" role="listbox" aria-label={ariaLabel} hidden={!open}>
          {searchable && open && <input className="brand-select-search" type="search" aria-label={`Search ${ariaLabel}`} placeholder="Search countries" value={query} onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }} />}
          {visibleOptions.map((option, index) => (
            <button
              key={option.value}
              id={`${id}-option-${index}`}
              type="button"
              role="option"
              aria-selected={option.value === value}
              aria-current={index === activeIndex ? "true" : undefined}
              data-option-index={index}
              className={`brand-select-option${index === activeIndex ? " active" : ""}`}
              tabIndex={-1}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => chooseOption(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
    </div>
  );
}

const services = [
  {
    number: "01",
    href: "/services/business-market-intelligence",
    icon: "◈",
    title: "Business & Market Intelligence",
    description: "Turn market research and business data into meaningful insights that reveal opportunities and support smarter decisions.",
    tags: ["Market Research", "Competitive Intelligence", "Business Analytics"],
  },
  {
    number: "02",
    href: "/services/consultation-advisory",
    icon: "⌁",
    title: "Consultation & Advisory",
    description:
      "A clearer understanding of your business creates a stronger path forward. We help assess your current position, uncover opportunities and determine what needs to change.",
    tags: ["Business Assessment", "Digital Strategy", "Technology Advisory"],
  },
  {
    number: "03",
    href: "/services/digital-solutions-implementation",
    icon: "⌘",
    title: "Digital Solutions & Implementation",
    description:
      "From digital platforms and software to data solutions and automation, we help turn business needs into practical, well-executed solutions.",
    tags: ["Software & Platforms", "Data Solutions", "Automation", "Digital Experiences"],
  },
  {
    number: "04",
    href: "/services/talent-staff-sourcing",
    icon: "＋",
    title: "Talent & Staff Sourcing",
    description:
      "The right expertise can make all the difference. We help businesses find skilled professionals and project teams to bring their plans to life.",
    tags: ["Technical Talent", "Project Teams", "Specialist Professionals"],
  },
];

const stages = [
  {
    number: "01",
    title: "Research",
    description: "We use market research, competitive intelligence and business data to establish context and surface opportunities.",
  },
  {
    number: "02",
    title: "Understand",
    description: "We learn about your business, your operations and your ambitions.",
  },
  {
    number: "03",
    title: "Identify",
    description: "We uncover the challenges, gaps and opportunities that matter.",
  },
  {
    number: "04",
    title: "Strategize",
    description: "We define the right solutions, expertise and resources.",
  },
  {
    number: "05",
    title: "Transform",
    description: "We help turn the plan into meaningful progress.",
  },
];

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const flagFor = (region) => String.fromCodePoint(...region.toUpperCase().split("").map((letter) => 127397 + letter.charCodeAt(0)));
const countryOptions = getCountries().map((iso) => {
  const name = regionNames.of(iso);
  return { value: iso, name, code: `+${getCountryCallingCode(iso)}`, label: `${flagFor(iso)} ${name} (+${getCountryCallingCode(iso)})` };
}).sort((a, b) => a.name.localeCompare(b.name));
const serviceOptions = [
  "Business & Market Intelligence",
  "Consultation & Advisory",
  "Digital Solutions",
  "Talent & Staff Sourcing",
  "Something else",
  "I'm not sure yet",
].map((service) => ({ value: service, label: service }));

const CONTACT_EMAIL = "levelbridgedigitalsolutions@gmail.com";
const CALENDLY_URL = "https://calendly.com/levelbridgedigitalsolutions/30min";
const FORMSUBMIT_TOKEN = "374524b3141be903ad8ce3316338f97a";

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "NG",
    countryCode: "+234",
    contactNumber: "",
    company: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    if (!window.location.hash) return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const bridgeVisual = document.querySelector(".level-bridge-visual");
    let frame = 0;

    const updateScrollEffects = () => {
      frame = 0;
      if (bridgeVisual) bridgeVisual.style.setProperty("--parallax-y", `${Math.min(window.scrollY, 420) * -0.075}px`);
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollEffects);
    };

    updateScrollEffects();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    document.body.classList.add("motion-ready");
    const revealTargets = document.querySelectorAll(
      ".intro h2, .intro-description, .solutions-heading, .service-item, " +
      ".approach-heading, .process-step, .value-section h2, .value-section > p, " +
      ".value-points > div, .contact-heading, .enquiry-form, .footer"
    );

    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
      return () => document.body.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });

    revealTargets.forEach((element, index) => {
      element.dataset.reveal = "true";
      element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      document.body.classList.remove("motion-ready");
    };
  }, []);

  const handleChange = (event) => {
    if (event.target.name === "contactNumber" && (event.target.value.match(/\d/g) || []).length > 15) return;
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleCountryChange = (countryIso) => {
    const selectedCountry = countryOptions.find((country) => country.value === countryIso);
    setFormData((previous) => ({
      ...previous,
      country: countryIso,
      countryCode: selectedCountry?.code || previous.countryCode,
    }));
  };

  useEffect(() => {
    if (submitState.status !== "success") return undefined;
    const timeout = window.setTimeout(() => {
      setSubmitState({ status: "idle", message: "" });
    }, 8000);
    return () => window.clearTimeout(timeout);
  }, [submitState.status]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isValidPhoneNumber(formData.contactNumber, formData.country)) {
      setSubmitState({ status: "error", message: `Enter a valid ${countryOptions.find((item) => item.value === formData.country)?.name || "country"} phone number.` });
      return;
    }
    setSubmitState({ status: "sending", message: "Sending your enquiry" });
    const controller = new AbortController();
    const requestTimeout = window.setTimeout(() => controller.abort(), 20000);
    const slowRequestMessage = window.setTimeout(() => {
      setSubmitState((current) => current.status === "sending"
        ? { ...current, message: "Still sending. Please keep this page open." }
        : current);
    }, 6000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_TOKEN}`, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          country: countryOptions.find((item) => item.value === formData.country)?.name || formData.country,
          whatsappNumber: `${formData.countryCode} ${formData.contactNumber}`,
          _subject: `New enquiry from ${formData.name}`,
          _template: "table",
        }),
      });
      let result;
      try {
        result = await response.json();
      } catch {
        const responseError = new Error("Unable to read the form service response");
        responseError.status = response.status;
        throw responseError;
      }
      if (!response.ok || String(result.success).toLowerCase() !== "true") {
        const submissionError = new Error(result.message || "Form submission failed");
        submissionError.status = response.status;
        throw submissionError;
      }

      setSubmitState({
        status: "success",
        message: "We have received your enquiry. The Level Bridge team will be in touch soon.",
      });
      setFormData({ name: "", email: "", country: "NG", countryCode: "+234", contactNumber: "", company: "", service: "", message: "" });
    } catch (error) {
      const message = controller.signal.aborted
        ? "This is taking too long. Please check your connection and try again."
        : error.status >= 500
          ? "The form service is temporarily unavailable. Please try again shortly or email us directly."
          : error.message?.toLowerCase().includes("activation")
            ? "The form is waiting for email activation. Please try again after confirming the latest activation email."
            : "We could not send your enquiry. Please try again or email levelbridgedigitalsolutions@gmail.com.";
      setSubmitState({
        status: "error",
        message,
      });
    } finally {
      window.clearTimeout(requestTimeout);
      window.clearTimeout(slowRequestMessage);
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="navigation">
        <a href="#home" className="brand">
          LEVEL<span>BRIDGE</span>
        </a>

        <button
          className={`menu-toggle${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
        </button>

        <nav id="primary-navigation" aria-label="Primary navigation" className={menuOpen ? "nav-menu open" : "nav-menu"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#solutions" onClick={() => setMenuOpen(false)}>What We Do</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Our Approach</a>
        </nav>

        <a className="nav-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          Let's talk 
        </a>
      </header>

      <main id="main-content" tabIndex="-1">

      {/* HERO */}

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="eyebrow">
            BUSINESS TRANSFORMATION & DIGITAL SOLUTIONS
          </div>

          <h1>
            Move beyond
            <br />
            <span>what is.</span>
            <br />
            Build what&apos;s next.
          </h1>

          <p className="hero-copy">
            We help businesses navigate change, solve complex
            challenges and move forward with the right strategy,
            technology and expertise.
          </p>

          <div className="hero-buttons">
            <a href="#enquiry-form" className="button-primary">Book an enquiry</a>
          </div>
        </div>

        {/* ARCHITECTURAL BRIDGE VISUAL */}

        <div
          className="hero-visual level-bridge-visual"
          aria-hidden="true"
        >
          <div className="bridge-caption caption-start">
            <span>YOUR STARTING POINT</span>
            <strong>Where you are</strong>
          </div>

          <div className="bridge-caption caption-end">
            <span>YOUR NEXT LEVEL</span>
            <strong>Where you could be</strong>
          </div>

          <div className="level-platform level-platform-left">
            <span className="level-platform-top" />
            <span className="level-platform-front" />
          </div>

          <div className="level-platform level-platform-right">
            <span className="level-platform-top" />
            <span className="level-platform-front" />
          </div>

          <div className="ascending-bridge">
            <span className="bridge-step step-one" />
            <span className="bridge-step step-two" />
            <span className="bridge-step step-three" />
            <span className="bridge-step step-four" />
            <span className="bridge-step step-five" />
            <span className="bridge-step step-six" />
            <span className="bridge-rail rail-one" />
            <span className="bridge-rail rail-two" />
          </div>

          <div className="bridge-visual-base" />
        </div>
      </section>

      {/* ABOUT */}

      <section className="intro" id="about">

        <div className="intro-layout">
          <h2>
            Every business
            <br />
            has challenges.
            <br />
            <span>We help solve them.</span>
          </h2>

          <div className="intro-description">
            <span className="red-marker" />

            <p>
              Growth brings new demands. Processes that once worked
              may become limitations. New opportunities may require
              skills, systems or capabilities a business doesn't
              currently have.
            </p>

            <p>
              But knowing what to change, and knowing how to change
              it, are two different things.
            </p>

            <p>
              Level Bridge helps businesses make that connection:
              understanding the challenge, finding the right
              direction and bringing the right solutions together.
            </p>

            <a href="#solutions" className="inline-link">
              Discover what we do 
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section className="solutions" id="solutions">

        <div className="solutions-heading">
          <h2>
            Your needs define
            <br />
            <span>the solution.</span>
          </h2>

          <p>
            No assumptions. No predetermined answers.
            We focus on understanding what will make a real
            difference to your business.
          </p>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <a className="service-item" href={service.href} key={service.number} aria-label={`Explore ${service.title}`}>
              <div className="service-main">
                <span className="service-number">{service.number} <span className="service-symbol" aria-hidden="true">{service.icon}</span></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <span className="service-enquire">Explore service <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </section>

      {/* APPROACH */}

      <section className="approach" id="approach">

        <div className="approach-heading">
          <h2>
            A clear path
            <br />
            <span>from here to there.</span>
          </h2>

          <p>
            Every business is different. Our approach gives us
            the flexibility to understand your situation and
            build a path that makes sense for you.
          </p>
        </div>

        <div className="process-line">
          {stages.map((stage) => (
            <div className="process-step" key={stage.number}>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VALUE */}

      <section className="value-section">

          <h2>
            Build the bridge
            <br />
            <span>to meaningful progress.</span>
          </h2>

        <p>
          We start with market and business intelligence, then connect the strategy,
          technology and talent your business needs to move forward.
        </p>

        <div className="value-points">
          <div>
            <strong>We start with insight</strong>
            <p>Market research and business data help reveal context, patterns and opportunity.</p>
          </div>
          <div>
            <strong>We understand your business</strong>
            <p>We bring the evidence together with your goals, challenges and ambitions.</p>
          </div>
          <div>
            <strong>We connect the pieces</strong>
            <p>Strategy, technology and talent come together around your needs.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section className="closing" id="contact">
        <div className="closing-glow" />

        <div className="contact-heading">
          <div>
            <span className="contact-kicker">HAVE SOMETHING IN MIND?</span>
            <h2>
              Let's make
              <br />
              <span>your next move.</span>
            </h2>
            <p>
              Have a challenge, an idea or a business goal
              you're working towards? Tell us a little about it.
              Let's start a conversation.
            </p>
          </div>

          <div className="contact-alternative">
            <span>PREFER A CONVERSATION?</span>
            <h3>Let's talk.</h3>
            <p>Choose a time that works for you to talk about what comes next.</p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary calendly-button"
            >
              Find a time to talk 
            </a>
          </div>
        </div>

        <form id="enquiry-form" className="enquiry-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>SEND AN ENQUIRY</span>
            <p>Your enquiry will be sent directly to our team.</p>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Your name <i>*</i></span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>

            <label className="form-field">
              <span>Email address <i>*</i></span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="form-field">
              <span>Country <i>*</i></span>
              <BrandSelect
                id="country-select"
                name="country"
                value={formData.country}
                options={countryOptions}
                onChange={handleCountryChange}
                ariaLabel="Country"
                searchable
              />
            </label>

            <label className="form-field">
              <span>WhatsApp number <i>*</i></span>
              <div className="whatsapp-input">
                <span className="phone-dial-code" aria-label={`Calling code ${formData.countryCode}`}>{formData.countryCode}</span>
                <input
                  type="tel"
                  name="contactNumber"
                  autoComplete="tel-national"
                  inputMode="tel"
                  maxLength={25}
                  placeholder="Enter WhatsApp number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  aria-describedby="phone-number-hint"
                  required
                />
              </div>
              <small id="phone-number-hint">Enter a valid number for the selected country (up to 15 digits).</small>
            </label>

            <label className="form-field">
              <span>Company / Business <small>Optional</small></span>
              <input
                type="text"
                name="company"
                autoComplete="organization"
                placeholder="Your business name"
                value={formData.company}
                onChange={handleChange}
              />
            </label>

            <label className="form-field">
              <span>What can we help with? <small>Optional</small></span>
              <BrandSelect
                id="service-select"
                name="service"
                value={formData.service}
                options={[{ value: "", label: "Choose an area" }, ...serviceOptions]}
                onChange={(service) => setFormData((previous) => ({ ...previous, service }))}
                ariaLabel="Area of interest"
              />
            </label>

            <label className="form-field form-field-full">
              <span>Anything you'd like us to know? <small>Optional</small></span>
              <textarea
                name="message"
                placeholder="Tell us what you have in mind"
                rows="4"
                value={formData.message}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="form-submit-row">
            <p><i>*</i> Required field</p>
            <button type="submit" className="button-primary" disabled={submitState.status === "sending"}>
              {submitState.status === "sending" ? "Sending" : "Send enquiry"}
            </button>
          </div>
          <p className={`form-status ${submitState.status}`} role="status" aria-live="polite">
            {submitState.status !== "success" && submitState.message}
            {submitState.status === "error" && <> <a href={`mailto:${CONTACT_EMAIL}`}>Email us directly</a></>}
          </p>
        </form>

        {submitState.status === "success" && (
          <div key="success" className="submit-toast" role="status" aria-live="polite" aria-atomic="true">
            <span className="submit-toast-mark" aria-hidden="true">✓</span>
            <div className="submit-toast-copy">
              <strong>Thank you for reaching out.</strong>
              <p>{submitState.message}</p>
            </div>
            <button
              type="button"
              className="submit-toast-close"
              aria-label="Dismiss confirmation"
              onClick={() => setSubmitState({ status: "idle", message: "" })}
            >
              ×
            </button>
          </div>
        )}

        <div className="closing-orbit" aria-hidden="true" />
      </section>

      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          LEVEL<span>BRIDGE</span>
        </a>
        <span>Copyright {new Date().getFullYear()} LEVEL BRIDGE</span>
      </footer>
    </>
  );
}

const servicePages = {
  "/services/business-market-intelligence": {
    title: "Business & Market Intelligence",
    eyebrow: "RESEARCH · ANALYSIS · BETTER DECISIONS",
    headline: "Understand the market. Discover the opportunity. Make smarter decisions.",
    intro: "Whether you’re exploring a new market, evaluating competitors or looking to understand business performance, we provide the research, analysis and intelligence to support informed strategic decisions.",
    areas: [
      {
        number: "01",
        title: "Market Research & Competitive Intelligence",
        description: "Explore a market independently with clear evidence about its shape, customers, competitors and opportunities.",
        capabilities: ["Market research and industry analysis", "Competitor identification and benchmarking", "Target audience and customer behaviour research", "Market demand and opportunity assessment", "Industry trends and market positioning", "Competitive strengths, weaknesses and differentiation", "Market-entry research and strategic recommendations"],
        deliverable: "A clear view of the market, its key players and the opportunities worth pursuing.",
      },
      {
        number: "02",
        title: "Business Performance & Data Analytics",
        description: "Make better use of existing business data to understand performance, identify patterns and decide what to improve.",
        capabilities: ["Financial and revenue data analysis", "Sales performance analysis", "Customer purchasing behaviour and insights", "Product and service performance analysis", "Business performance indicators and KPIs", "Identification of trends, gaps and operational inefficiencies", "Data-driven business insights and growth recommendations"],
        deliverable: "Meaningful findings and practical recommendations grounded in your business data.",
      },
    ],
  },
  "/services/consultation-advisory": {
    title: "Consultation & Advisory", eyebrow: "CLARITY · DIRECTION · STRATEGY",
    headline: "Understand where you are. Decide where to go next.",
    intro: "We help businesses assess their current position, identify challenges and opportunities, and determine a practical direction for improvement.",
    areas: [{ number: "01", title: "Business Assessment & Advisory", description: "Get an informed view of your needs, priorities and options before committing to change.", capabilities: ["Business assessment and advisory", "Digital strategy and technology advisory", "Digital transformation consulting", "Technology needs assessment", "Strategic planning and recommendations"], deliverable: "A grounded direction and a set of recommendations aligned with your goals." }],
  },
  "/services/digital-solutions-implementation": {
    title: "Digital Solutions & Implementation", eyebrow: "DESIGN · BUILD · IMPLEMENT",
    headline: "Turn business needs into useful digital solutions.",
    intro: "We bring strategy into practice through thoughtful technology, tailored to the people and processes it needs to serve.",
    areas: [{ number: "01", title: "Digital Solutions & Implementation", description: "From a focused digital experience to a connected business platform, we help make the right solution real.", capabilities: ["Website design and development", "Custom software and digital platform development", "AI integration and automation", "Data solutions and processing", "Digital experiences", "Technology implementation"], deliverable: "A practical, well-executed solution designed around your business needs." }],
  },
  "/services/talent-staff-sourcing": {
    title: "Talent & Staff Sourcing", eyebrow: "EXPERTISE · PEOPLE · PROJECT TEAMS",
    headline: "Bring the right expertise into your work.",
    intro: "We help businesses access the technical professionals and project teams needed to deliver their plans and keep important work moving.",
    areas: [{ number: "01", title: "Technical Talent & Staffing Support", description: "Find the specialist skills your team needs, whether for a defined project or ongoing support.", capabilities: ["Technical talent sourcing", "Specialist professionals", "Project teams", "Technical staffing support"], deliverable: "Access to capable people aligned with your skills needs and project goals." }],
  },
};

function ServicePage({ page }) {
  useEffect(() => {
    document.title = `${page.title} | Level Bridge`;
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="service-page">
      <header className="navigation service-navigation">
        <a href="/" className="brand">LEVEL<span>BRIDGE</span></a>
        <nav aria-label="Primary navigation" className="nav-menu service-nav-links">
          <a href="/#about">About</a><a href="/#solutions">What We Do</a><a href="/#approach">Our Approach</a>
        </nav>
        <a className="nav-button" href="/#contact">Let&apos;s talk</a>
      </header>
      <main id="main-content" tabIndex="-1">
        <section className="service-page-hero">
          <div className="service-page-orbit" aria-hidden="true"><span /><span /><span /></div>
          <a className="service-back-link" href="/#solutions">← All services</a>
          <div className="contact-kicker">{page.eyebrow}</div>
          <h1>{page.headline}</h1>
          <p>{page.intro}</p>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="button-primary">Discuss your needs <span aria-hidden="true">↗</span></a>
        </section>
        <section className="service-page-content">
          <div className="service-page-section-heading">
            <span className="contact-kicker">HOW WE CAN HELP</span>
            <h2>{page.title === "Business & Market Intelligence" ? "Two ways to find a clearer picture." : "Focused support for your next step."}</h2>
            {page.title === "Business & Market Intelligence" && <p>Engage us for market research, analysis of your existing business data, or both as your needs evolve.</p>}
          </div>
          <div className="service-offering-list">
            {page.areas.map((area) => <article className="service-offering" key={area.number}>
              <span className="service-number">{area.number}</span>
              <div><h3>{area.title}</h3><p>{area.description}</p>
                <h4>Capabilities</h4><ul>{area.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
                <div className="service-deliverable"><span>WHAT YOU GAIN</span><p>{area.deliverable}</p></div>
              </div>
            </article>)}
          </div>
        </section>
        <section className="service-page-cta">
          <span className="contact-kicker">READY TO EXPLORE WHAT&apos;S POSSIBLE?</span>
          <h2>Let&apos;s start with the question you need answered.</h2>
          <p>Tell us what you’re working through and we’ll help you identify a useful next step.</p>
          <a href="/#enquiry-form" className="button-primary">Start an enquiry <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer className="footer"><a href="/" className="brand">LEVEL<span>BRIDGE</span></a><span>Copyright {new Date().getFullYear()} LEVEL BRIDGE</span></footer>
    </div>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const page = servicePages[path];
  return page ? <ServicePage page={page} /> : <HomePage />;
}

export default App;
