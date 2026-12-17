import { useEffect, useRef, useState } from "react";
import { getCountries, getCountryCallingCode, isValidPhoneNumber } from "libphonenumber-js";
import { Moon, Sun } from "lucide-react";

function BrandSelect({ id, name, value, options, onChange, ariaLabel, variant = "", searchable = false, invalid = false }) {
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
        aria-invalid={invalid || undefined}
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
const WEB3FORMS_ACCESS_KEY = "721747d4-51d4-4c4b-ad81-cb035406b209";
const DEFAULT_COUNTRY = "LT";
const DEFAULT_COUNTRY_CODE = "+370";

function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${nextTheme} theme`}
      aria-pressed={theme === "light"}
      onClick={onToggle}
    >
      {theme === "dark"
        ? <Moon className="theme-toggle-icon" aria-hidden="true" />
        : <Sun className="theme-toggle-icon" aria-hidden="true" />}
    </button>
  );
}

function HomePage({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: DEFAULT_COUNTRY,
    countryCode: DEFAULT_COUNTRY_CODE,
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
    setFieldErrors((previous) => ({ ...previous, [event.target.name]: "" }));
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
    setFieldErrors((previous) => ({ ...previous, country: "", contactNumber: "" }));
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
    const errors = {};
    if (!formData.name.trim()) errors.name = "Please enter your name.";
    if (!formData.email.trim()) errors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) errors.email = "Please enter a valid email address.";
    if (!formData.country) errors.country = "Please choose your country.";
    if (!formData.contactNumber.trim()) errors.contactNumber = "Please enter your WhatsApp number.";
    else if (formData.country && !isValidPhoneNumber(formData.contactNumber, formData.country)) {
      errors.contactNumber = `Enter a valid ${countryOptions.find((item) => item.value === formData.country)?.name || "country"} phone number.`;
    }
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      const firstInvalid = Object.keys(errors)[0];
      document.getElementById(firstInvalid === "country" ? "country-select" : `${firstInvalid}-input`)?.focus();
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
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          ...formData,
          country: countryOptions.find((item) => item.value === formData.country)?.name || formData.country,
          whatsappNumber: `${formData.countryCode} ${formData.contactNumber}`,
          subject: `New enquiry from ${formData.name}`,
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
      if (!response.ok || result.success !== true) {
        const submissionError = new Error(result.message || result.body?.message || "Form submission failed");
        submissionError.status = response.status;
        throw submissionError;
      }

      setSubmitState({
        status: "success",
        message: "We have received your enquiry. The Level Bridge team will be in touch soon.",
      });
      setFormData({ name: "", email: "", country: DEFAULT_COUNTRY, countryCode: DEFAULT_COUNTRY_CODE, contactNumber: "", company: "", service: "", message: "" });
      setFieldErrors({});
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

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a className="nav-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Let&apos;s talk</a>
        </div>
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

              <span className="service-enquire">Explore service</span>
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

        <form id="enquiry-form" className="enquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading">
            <span>SEND AN ENQUIRY</span>
            <p>Your enquiry will be sent directly to our team.</p>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Your name <i>*</i></span>
              <input
                type="text"
                id="name-input"
                name="name"
                autoComplete="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                required
              />
              {fieldErrors.name && <small id="name-error" className="form-error">{fieldErrors.name}</small>}
            </label>

            <label className="form-field">
              <span>Email address <i>*</i></span>
              <input
                type="email"
                id="email-input"
                name="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                required
              />
              {fieldErrors.email && <small id="email-error" className="form-error">{fieldErrors.email}</small>}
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
                invalid={Boolean(fieldErrors.country)}
              />
              {fieldErrors.country && <small className="form-error">{fieldErrors.country}</small>}
            </label>

            <label className="form-field">
              <span>WhatsApp number <i>*</i></span>
              <div className="whatsapp-input">
                <span className="phone-dial-code" aria-label={`Calling code ${formData.countryCode}`}>{formData.countryCode}</span>
                <input
                  type="tel"
                  id="contactNumber-input"
                  name="contactNumber"
                  autoComplete="tel-national"
                  inputMode="tel"
                  maxLength={25}
                  placeholder="Enter WhatsApp number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.contactNumber)}
                  aria-describedby={fieldErrors.contactNumber ? "contactNumber-error" : "phone-number-hint"}
                  required
                />
              </div>
              {fieldErrors.contactNumber
                ? <small id="contactNumber-error" className="form-error">{fieldErrors.contactNumber}</small>
                : <small id="phone-number-hint">Enter a valid number for the selected country (up to 15 digits).</small>}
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
    eyebrow: "RESEARCH  |  ANALYSIS  |  BETTER DECISIONS",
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
    title: "Consultation & Advisory", eyebrow: "CLARITY  |  DIRECTION  |  STRATEGY",
    headline: "Understand where you are. Decide where to go next.",
    intro: "We help businesses and organisations understand their challenges, identify opportunities and make better strategic and technology decisions.",
    areas: [
      { number: "01", title: "Business Assessment", description: "Build a shared understanding of your current situation and what matters most.", capabilities: ["Current business situation", "Challenges, goals and priorities", "Potential opportunities"], deliverable: "A clearer view of your starting point and the questions to address." },
      { number: "02", title: "Strategic Planning", description: "Turn ambitions into practical priorities and a considered direction for growth.", capabilities: ["Priority setting", "Growth direction", "Practical strategic options"], deliverable: "A more focused direction for your next business decisions." },
      { number: "03", title: "Digital Strategy", description: "Explore how digital tools and processes can support your business objectives.", capabilities: ["Digital opportunities", "Platforms and processes", "Technology aligned to business objectives"], deliverable: "A grounded view of where digital change could support your goals." },
      { number: "04", title: "Technology Advisory", description: "Make informed technology decisions with a clearer understanding of suitable options.", capabilities: ["Technology needs", "Solution options", "Decision considerations"], deliverable: "A better informed next step when evaluating technology solutions." },
    ],
  },
  "/services/digital-solutions-implementation": {
    title: "Digital Solutions & Implementation", eyebrow: "DESIGN  |  BUILD  |  IMPLEMENT",
    headline: "Turn your business goals into practical digital solutions.",
    intro: "We partner with businesses to understand their goals and challenges, then select and implement digital solutions around their actual needs.",
    areas: [
      { number: "01", title: "Software & Platform Development", description: "Build or improve the software and platforms your business relies on.", capabilities: ["Custom software solutions", "Business platforms and applications", "Websites and web applications", "Existing platform improvement and optimisation"], deliverable: "Digital products and platforms shaped around the work they need to support." },
      { number: "02", title: "Data Solutions", description: "Make business information easier to organise, understand and use in decisions.", capabilities: ["Data collection and organisation", "Analysis and reporting solutions", "Business intelligence and data-driven decision support", "Data management solutions"], deliverable: "More useful data flows, reporting and decision support for your team." },
      { number: "03", title: "Automation & AI Integration", description: "Apply automation and AI thoughtfully to processes where they can make work more effective.", capabilities: ["Business process automation", "Workflow automation", "AI integration into existing business processes", "Intelligent systems for efficiency and productivity"], deliverable: "Practical automation aligned to your processes, people and objectives." },
      { number: "04", title: "Digital Experiences", description: "Improve the quality and usability of digital products and customer-facing journeys.", capabilities: ["User-friendly digital products", "Customer-facing digital experiences", "Digital process improvement", "Interface and experience optimisation"], deliverable: "Clearer, more useful experiences for customers and the people delivering the work." },
    ],
  },
  "/services/talent-staff-sourcing": {
    title: "Talent & Staff Sourcing", eyebrow: "EXPERTISE  |  PEOPLE  |  PROJECT TEAMS",
    headline: "Find the expertise your work needs.",
    intro: "We work with businesses to understand the skills, experience, responsibilities and project requirements before recommending suitable professionals or teams.",
    areas: [
      { number: "01", title: "Technical Talent", description: "Source qualified technical professionals for specific roles and requirements.", capabilities: ["Role and skills requirements", "Relevant experience and responsibilities", "Technical professionals for defined needs"], deliverable: "A considered shortlist aligned with the role and the work ahead." },
      { number: "02", title: "Specialist Professionals", description: "Identify professionals with specialist knowledge and experience relevant to your organisation.", capabilities: ["Specialist knowledge", "Relevant industry or project experience", "Skills aligned with your requirements"], deliverable: "Access to specialist capability matched to the needs you describe." },
      { number: "03", title: "Project Teams", description: "Build the right combination of professionals to support a project or business objective.", capabilities: ["Project-specific teams", "Development initiatives", "Business objectives and delivery needs"], deliverable: "A team profile shaped around project scope, responsibilities and timing." },
    ],
  },
};

function ServicePage({ page, theme, onToggleTheme }) {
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
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a className="nav-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Let&apos;s talk</a>
        </div>
      </header>
      <main id="main-content" tabIndex="-1">
        <section className="service-page-hero">
          <a className="service-back-link" href="/#solutions">All services</a>
          <div className="contact-kicker">{page.eyebrow}</div>
          <h1>{page.headline}</h1>
          <p>{page.intro}</p>
          {page.title === "Business & Market Intelligence" ? <a href="/checkout/business-market-intelligence" className="button-primary">Get Started — €29.99</a> : page.title === "Consultation & Advisory" ? <a href="/checkout/consultation-advisory" className="button-primary">Book a Consultation — €29.99</a> : page.title === "Digital Solutions & Implementation" ? <a href="#digital-project-enquiry" className="button-primary">Discuss Your Project</a> : page.title === "Talent & Staff Sourcing" ? <a href="#talent-request-enquiry" className="button-primary">Find the Right Talent</a> : <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="button-primary">Discuss your needs</a>}
        </section>
        <section className="service-page-content">
          {page.title === "Consultation & Advisory" && <section className="package-panel consultation-package" aria-labelledby="consultation-package-title">
            <div><span className="contact-kicker">INTRODUCTORY CONSULTATION</span><h2 id="consultation-package-title">A focused professional session.</h2><p>Use an initial conversation to share your context, discuss the challenge in front of you and consider practical next steps.</p></div>
            <div className="package-price"><strong>€29.99</strong><span>EUR · Introductory Consultation</span><a href="/checkout/consultation-advisory" className="button-primary">Book a Consultation — €29.99</a></div>
            <p className="consultation-scope-note">This is an initial professional session, not unlimited consulting, implementation or ongoing advisory. Further advisory engagements, strategic projects and implementation services are quoted separately based on your requirements.</p>
          </section>}
          {page.title === "Business & Market Intelligence" && <section className="package-panel" aria-labelledby="package-title">
            <div><span className="contact-kicker">INTRODUCTORY RESEARCH PACKAGE</span><h2 id="package-title">A clear first look at your market.</h2><p>This focused starting point helps you understand the landscape around your business or idea. It is not a full-scale research or analytics project.</p></div>
            <div className="package-price"><strong>€29.99</strong><span>EUR · one-time package</span><a href="/checkout/business-market-intelligence" className="button-primary">Get Started — €29.99</a></div>
            <ul>{["Initial understanding of your business or idea", "Preliminary market research", "Basic competitor and industry insights", "Identification of potential opportunities", "Initial findings and recommendations"].map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="package-note">More comprehensive research, competitor analysis and business performance analytics are quoted separately based on scope.</p>
          </section>}
          <div className="service-page-section-heading">
            <span className="contact-kicker">HOW WE CAN HELP</span>
            <h2>{page.title === "Business & Market Intelligence" ? "Two ways to find a clearer picture." : page.title === "Consultation & Advisory" ? "Four perspectives to help you move forward." : page.title === "Digital Solutions & Implementation" ? "The right solution depends on what your business needs." : page.title === "Talent & Staff Sourcing" ? "Talent shaped around the work." : "Focused support for your next step."}</h2>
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
          {page.title === "Consultation & Advisory" ? <a href="/checkout/consultation-advisory" className="button-primary">Book a Consultation — €29.99</a> : page.title === "Digital Solutions & Implementation" ? <a href="#digital-project-enquiry" className="button-primary">Discuss Your Project</a> : page.title === "Talent & Staff Sourcing" ? <a href="#talent-request-enquiry" className="button-primary">Find the Right Talent</a> : <a href="/#enquiry-form" className="button-primary">Start an enquiry</a>}
        </section>
        {page.title === "Digital Solutions & Implementation" && <><section className="service-quote-panel"><span className="contact-kicker">PRICING</span><h2>Custom Solutions. Tailored Pricing.</h2><p>Pricing depends on the project scope, complexity, required resources and implementation timeline. We’ll review your needs and prepare a quotation suited to the work.</p></section><ServiceEnquiryForm kind="digital"/></>}
        {page.title === "Talent & Staff Sourcing" && <><section className="service-quote-panel"><span className="contact-kicker">CUSTOM QUOTATIONS</span><h2>Talent Solutions. Tailored to Your Needs.</h2><p>Pricing depends on the type of role, number of professionals required, seniority, engagement arrangement and scope of sourcing. We’ll first understand the requirements before discussing suitable options.</p><p className="quote-availability-note">Sourcing is tailored to each request. We do not guarantee placements or imply immediate candidate availability.</p></section><ServiceEnquiryForm kind="talent"/></>}
      </main>
      <footer className="footer"><a href="/" className="brand">LEVEL<span>BRIDGE</span></a><span>Copyright {new Date().getFullYear()} LEVEL BRIDGE</span></footer>
    </div>
  );
}

const DIGITAL_SOLUTION_OPTIONS = [
  "Software or platform development", "Website or web application", "Data solutions and analytics", "Business automation",
  "AI integration", "Digital experience improvement", "Existing system improvement", "Other / Not sure yet",
];
const TALENT_OPTIONS = [
  "Software developers", "Frontend developers", "Backend developers", "Software testers / QA professionals",
  "Product designers", "Product managers", "Data professionals", "AI and automation specialists", "Other specialist professionals",
];

function ServiceEnquiryForm({ kind }) {
  const isDigital = kind === "digital";
  const serviceName = isDigital ? "Digital Solutions & Implementation" : "Talent & Staff Sourcing";
  const formId = isDigital ? "digital-project-enquiry" : "talent-request-enquiry";
  const options = isDigital ? DIGITAL_SOLUTION_OPTIONS : TALENT_OPTIONS;
  const [form, setForm] = useState({ name: "", email: "", company: "", country: "", website: "", selections: [], description: "", requirements: "", goals: "", timeline: "", budget: "", quantity: "", experience: "", engagement: "", startDate: "", additional: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ status: "idle", message: "" });
  const successRef = useRef(null);
  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };
  const toggleSelection = (option) => setForm((previous) => ({ ...previous, selections: previous.selections.includes(option) ? previous.selections.filter((item) => item !== option) : [...previous.selections, option] }));
  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your full name.";
    if (!form.email.trim()) nextErrors.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (isDigital && form.website.trim() && !/^https?:\/\//i.test(form.website.trim())) nextErrors.website = "Use a complete link beginning with https:// or http://.";
    const requiredDescription = isDigital ? "description" : "requirements";
    if (!form[requiredDescription].trim()) nextErrors[requiredDescription] = isDigital ? "Briefly describe your project or business challenge." : "Describe the role, skills or project requirements.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      document.getElementById(`${kind}-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }

    setState({ status: "sending", message: `Sending your ${isDigital ? "project enquiry" : "talent request"}…` });
    try {
      const brief = isDigital
        ? { website: form.website, solution_types: form.selections.join(", "), project_challenge: form.description, desired_outcome: form.goals, expected_timeline: form.timeline, estimated_budget: form.budget }
        : { talent_types: form.selections.join(", "), number_of_professionals: form.quantity, experience_level: form.experience, engagement_type: form.engagement, expected_start: form.startDate, role_requirements: form.requirements, additional_information: form.additional };
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `${isDigital ? "Project enquiry" : "Talent request"} — ${form.name}`,
          from_name: `Level Bridge ${serviceName}`,
          service: serviceName,
          contact_name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          country: form.country.trim(),
          ...brief,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.message || "Submission failed.");
      setState({ status: "success", message: "" });
      window.requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setState({ status: "error", message: "We could not send your enquiry. Your entries are still here; please try again or email us directly." });
    }
  };

  if (state.status === "success") {
    return <section id={formId} ref={successRef} className="service-form-confirmation" tabIndex="-1" role="status" aria-live="polite">
      <div className="confirmation-mark" aria-hidden="true">✓</div><span className="contact-kicker">ENQUIRY RECEIVED</span>
      <h2>{isDigital ? "Thank you for considering Level Bridge." : "Thank you for reaching out to Level Bridge."}</h2>
      <p>{isDigital ? "Your project enquiry has been received. Our team will review your requirements and get in touch to discuss how we can help bring your ideas to life." : "Your talent request has been received. Our team will review your requirements and contact you to discuss the next steps."}</p>
      <a href="/" className="button-primary">Return to the website</a>
    </section>;
  }

  return <section id={formId} className="service-enquiry-section" aria-labelledby={`${formId}-title`}>
    <div className="service-enquiry-heading"><span className="contact-kicker">{isDigital ? "PROJECT ENQUIRY" : "TALENT REQUEST"}</span><h2 id={`${formId}-title`}>{isDigital ? "Tell us what you’re working towards." : "Tell us who your work needs."}</h2><p>{isDigital ? "Share the challenge or opportunity. We’ll discuss the right solution and scope with you." : "Tell us about the people, skills and experience your organisation is looking for."}</p></div>
    <form className="brief-form service-enquiry-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <label className="form-field"><span>Full name <i>*</i></span><input id={`${kind}-name`} name="name" autoComplete="name" placeholder="Your full name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)}/>{errors.name && <small className="form-error">{errors.name}</small>}</label>
        <label className="form-field"><span>Email address <i>*</i></span><input id={`${kind}-email`} name="email" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={updateField} aria-invalid={Boolean(errors.email)}/>{errors.email && <small className="form-error">{errors.email}</small>}</label>
        <label className="form-field"><span>{isDigital ? "Business or organisation name" : "Company or organisation name"}</span><input name="company" autoComplete="organization" placeholder="Your organisation" value={form.company} onChange={updateField}/></label>
        <label className="form-field"><span>Country</span><input name="country" autoComplete="country-name" placeholder="Where are you based?" value={form.country} onChange={updateField}/></label>
        {isDigital && <label className="form-field form-field-full"><span>Website <small>Optional</small></span><input id="digital-website" name="website" type="url" placeholder="https://yourwebsite.com" value={form.website} onChange={updateField} aria-invalid={Boolean(errors.website)}/>{errors.website && <small className="form-error">{errors.website}</small>}</label>}
        <fieldset className="brief-research form-field-full"><legend>{isDigital ? "Type of solution needed" : "Type of talent required"} <small>Choose any that apply</small></legend><div>{options.map((option) => <label key={option}><input type="checkbox" checked={form.selections.includes(option)} onChange={() => toggleSelection(option)}/><span>{option}</span></label>)}</div></fieldset>
        {isDigital ? <>
          <label className="form-field form-field-full"><span>Briefly describe your project or business challenge <i>*</i></span><textarea id="digital-description" name="description" rows="4" placeholder="What are you trying to improve, build or solve?" value={form.description} onChange={updateField} aria-invalid={Boolean(errors.description)}/>{errors.description && <small className="form-error">{errors.description}</small>}</label>
          <label className="form-field form-field-full"><span>What would you like Level Bridge to help you achieve?</span><textarea name="goals" rows="3" placeholder="Describe the outcome you have in mind" value={form.goals} onChange={updateField}/></label>
          <label className="form-field"><span>Expected project timeline</span><select name="timeline" value={form.timeline} onChange={updateField}><option value="">Choose a timeline</option>{["As soon as possible", "Within 1 month", "Within 3 months", "Within 6 months", "Flexible / Not yet decided"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="form-field"><span>Estimated project budget <small>Optional</small></span><select name="budget" value={form.budget} onChange={updateField}><option value="">Choose a range</option>{["Under €1,000", "€1,000–€5,000", "€5,000–€10,000", "€10,000–€25,000", "Above €25,000", "Not yet determined"].map((item) => <option key={item}>{item}</option>)}</select></label>
        </> : <>
          <label className="form-field"><span>Number of professionals required</span><select name="quantity" value={form.quantity} onChange={updateField}><option value="">Choose a number</option>{["1", "2–5", "6–10", "More than 10", "Not yet determined"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="form-field"><span>Experience level</span><select name="experience" value={form.experience} onChange={updateField}><option value="">Choose an experience level</option>{["Entry level", "Junior", "Mid-level", "Senior", "Leadership / Specialist", "Flexible"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="form-field"><span>Engagement type</span><select name="engagement" value={form.engagement} onChange={updateField}><option value="">Choose an engagement type</option>{["Full-time", "Part-time", "Contract", "Project-based", "Flexible / Need advice"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="form-field"><span>Expected start date or timeline</span><input name="startDate" placeholder="e.g. September, within 2 months" value={form.startDate} onChange={updateField}/></label>
          <label className="form-field form-field-full"><span>Describe the role, skills or project requirements <i>*</i></span><textarea id="talent-requirements" name="requirements" rows="4" placeholder="What will the professional or team be responsible for? Include key skills or experience." value={form.requirements} onChange={updateField} aria-invalid={Boolean(errors.requirements)}/>{errors.requirements && <small className="form-error">{errors.requirements}</small>}</label>
          <label className="form-field form-field-full"><span>Additional information <small>Optional</small></span><textarea name="additional" rows="3" placeholder="Anything else that would help us understand your request?" value={form.additional} onChange={updateField}/></label>
        </>}
      </div>
      <div className="form-submit-row"><p><i>*</i> Required field</p><button type="submit" className="button-primary" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending…" : state.status === "error" ? "Try again" : isDigital ? "Send project enquiry" : "Send talent request"}</button></div>
      <p className={`form-status ${state.status}`} role="status" aria-live="polite">{state.message}{state.status === "error" && <> <a href={`mailto:${CONTACT_EMAIL}`}>Email us directly</a></>}</p>
    </form>
  </section>;
}

const CHECKOUT_PATH = "/checkout/business-market-intelligence";
const BRIEF_PATH = "/research-brief/business-market-intelligence";
const CONFIRMATION_PATH = "/research-brief/confirmation";
const DEV_PAYMENT_KEY = "lb-bmi-dev-payment";
const BRIEF_SUBMITTED_KEY = "lb-bmi-brief-submitted";
const CONSULTATION_CHECKOUT_PATH = "/checkout/consultation-advisory";
const CONSULTATION_BOOKING_PATH = "/appointment/consultation-advisory";
const CONSULTATION_CONFIRMATION_PATH = "/appointment/confirmation";
const CONSULTATION_PAYMENT_KEY = "lb-consultation-dev-payment";
const CONSULTATION_BOOKED_KEY = "lb-consultation-booked";
const CONSULTATION_CALENDLY_URL = import.meta.env.VITE_CONSULTATION_CALENDLY_URL || CALENDLY_URL;
const BUSINESS_STAGES = ["Idea or planning stage", "Newly established business", "Existing/operating business", "Planning to enter a new market"];
const RESEARCH_TYPES = ["Market research", "Competitor analysis", "Market opportunities", "Target audience research", "Business performance and data insights", "I’m not sure yet; I need guidance"];
const PACKAGE_NAME = "Business & Market Intelligence — Introductory Package";

function JourneyLayout({ theme, onToggleTheme, children, title }) {
  useEffect(() => { document.title = `${title} | Level Bridge`; window.scrollTo(0, 0); }, [title]);
  return <div className="service-page"><header className="navigation service-navigation"><a href="/" className="brand">LEVEL<span>BRIDGE</span></a><nav aria-label="Primary navigation" className="nav-menu service-nav-links"><a href="/#about">About</a><a href="/#solutions">What We Do</a><a href="/#approach">Our Approach</a></nav><div className="nav-actions"><ThemeToggle theme={theme} onToggle={onToggleTheme}/><a className="nav-button" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Let&apos;s talk</a></div></header><main id="main-content" className="journey-main" tabIndex="-1">{children}</main><footer className="footer"><a href="/" className="brand">LEVEL<span>BRIDGE</span></a><span>Copyright {new Date().getFullYear()} LEVEL BRIDGE</span></footer></div>;
}

function JourneyProgress({ step }) {
  return <nav className="journey-progress" aria-label="Purchase progress">{["Package", "Payment", "Research brief"].map((label, index) => <span key={label} className={index + 1 <= step ? "current" : ""}><i>{index + 1}</i>{label}</span>)}</nav>;
}

function ConsultationProgress({ step }) {
  return <nav className="journey-progress" aria-label="Consultation booking progress">{["Consultation", "Payment", "Appointment"].map((label, index) => <span key={label} className={index + 1 <= step ? "current" : ""}><i>{index + 1}</i>{label}</span>)}</nav>;
}

function ConsultationCheckoutPage({ theme, onToggleTheme }) {
  const isDev = import.meta.env.DEV;
  const [error, setError] = useState("");
  const simulatePayment = () => {
    if (!isDev) { setError("Checkout is not available yet. Please contact our team to arrange an introductory consultation."); return; }
    try { window.sessionStorage.setItem(CONSULTATION_PAYMENT_KEY, "simulated"); } catch { setError("Development session storage is unavailable. Please enable it and retry."); return; }
    window.location.assign(CONSULTATION_BOOKING_PATH);
  };
  return <JourneyLayout theme={theme} onToggleTheme={onToggleTheme} title="Consultation checkout"><section className="journey-panel"><ConsultationProgress step={2}/><a className="service-back-link" href="/services/consultation-advisory">← Back to Consultation &amp; Advisory</a><span className="contact-kicker">CHECKOUT</span><h1>Make space for a clearer next step.</h1><article className="checkout-summary"><div><span>SERVICE</span><h2>Consultation &amp; Advisory — Introductory Consultation</h2><p>An initial professional session to understand your business context, discuss challenges and goals, and explore practical strategic or technology next steps.</p></div><strong>€29.99 <small>EUR</small></strong></article><div className="secure-placeholder"><span aria-hidden="true">◇</span><div><strong>Secure payment</strong><p>Payment processing will be available once checkout is configured.</p></div></div>{isDev ? <div className="dev-notice"><strong>DEVELOPMENT MODE</strong><p>This local-only simulation uses no card details and does not charge or confirm a real payment.</p><button type="button" className="button-primary" onClick={simulatePayment}>Simulate development payment</button></div> : <div className="dev-notice"><strong>CHECKOUT NOT CONFIGURED</strong><p>Payment is not available yet. No payment details are collected. Please contact us to arrange an introductory consultation.</p><a href={`mailto:${CONTACT_EMAIL}`} className="button-primary">Contact Level Bridge</a></div>}{error && <p className="journey-error" role="alert">{error}</p>}</section></JourneyLayout>;
}

function ConsultationConfirmation({ theme, onToggleTheme }) {
  return <JourneyLayout theme={theme} onToggleTheme={onToggleTheme} title="Consultation scheduled"><section className="journey-panel confirmation-panel"><div className="confirmation-mark" aria-hidden="true">✓</div><span className="contact-kicker">APPOINTMENT CONFIRMED</span><h1>Your consultation has been scheduled!</h1><p>Thank you for choosing Level Bridge. We look forward to understanding your goals, discussing your challenges and exploring practical ways to move your business forward.</p><p>You will receive your appointment details through Calendly.</p><a href="/" className="button-primary">Return to the website</a></section></JourneyLayout>;
}

function ConsultationAppointmentPage({ theme, onToggleTheme }) {
  const iframeRef = useRef(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [prep, setPrep] = useState({ name: "", email: "", company: "", country: "", topics: "", challenge: "", outcome: "" });
  const [prepState, setPrepState] = useState({ status: "idle", message: "" });
  const calendlyEmbedUrl = (() => {
    try {
      const url = new URL(CONSULTATION_CALENDLY_URL);
      if (url.protocol !== "https:" || !url.hostname.endsWith("calendly.com")) return "";
      url.searchParams.set("embed_domain", window.location.hostname);
      url.searchParams.set("embed_type", "Inline");
      return url.toString();
    } catch { return ""; }
  })();

  useEffect(() => {
    const confirmCalendlyBooking = (event) => {
      if (!event.origin.endsWith(".calendly.com") && event.origin !== "https://calendly.com") return;
      if (event.source !== iframeRef.current?.contentWindow || event.data?.event !== "calendly.event_scheduled") return;
      try {
        window.sessionStorage.setItem(CONSULTATION_BOOKED_KEY, "confirmed");
        window.location.assign(CONSULTATION_CONFIRMATION_PATH);
      } catch { setBookingConfirmed(true); }
    };
    window.addEventListener("message", confirmCalendlyBooking);
    return () => window.removeEventListener("message", confirmCalendlyBooking);
  }, []);

  const updatePrep = (event) => {
    const { name, value } = event.target;
    setPrep((previous) => ({ ...previous, [name]: value }));
  };
  const submitPrep = async (event) => {
    event.preventDefault();
    if (!Object.values(prep).some((value) => value.trim())) { setPrepState({ status: "error", message: "Add at least one detail before sending, or leave this optional form blank and continue to booking." }); return; }
    if (prep.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(prep.email.trim())) { setPrepState({ status: "error", message: "Enter a valid email address, or leave the email field blank." }); return; }
    setPrepState({ status: "sending", message: "Sending your preparation notes…" });
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, subject: `Consultation preparation — ${prep.name || prep.company || "New client"}`, from_name: "Level Bridge Consultation Preparation", service: "Consultation & Advisory — Introductory Consultation", package_price: "€29.99 EUR", ...prep }) });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.message || "Submission failed.");
      setPrepState({ status: "success", message: "Your preparation notes have been sent to our team." });
    } catch { setPrepState({ status: "error", message: "We could not send your notes. Your entries are still here; you can retry or email us directly." }); }
  };

  if (bookingConfirmed) return <ConsultationConfirmation theme={theme} onToggleTheme={onToggleTheme}/>;
  return <JourneyLayout theme={theme} onToggleTheme={onToggleTheme} title="Book your consultation"><section className="journey-panel appointment-panel"><ConsultationProgress step={3}/><a className="service-back-link" href={CONSULTATION_CHECKOUT_PATH}>← Back to checkout</a><span className="contact-kicker">APPOINTMENT BOOKING</span><h1>Choose a time to talk.</h1><p className="journey-intro">Select a suitable time in the Calendly schedule below. Your consultation is only confirmed once Calendly completes the booking.</p>{calendlyEmbedUrl ? <div className="calendly-frame-wrap"><iframe ref={iframeRef} title="Choose a Consultation & Advisory appointment time" src={calendlyEmbedUrl} loading="lazy" /></div> : <div className="calendly-placeholder" role="status"><strong>Scheduling will be available shortly.</strong><p>The Level Bridge Calendly link has not been configured. Please email our team and we will help arrange a time.</p><a href={`mailto:${CONTACT_EMAIL}`}>Contact Level Bridge</a></div>}<details className="consultation-prep"><summary>Share a little context before we meet <span>Optional</span></summary><p>These notes help our team prepare for your session. You can also skip this and book your time above.</p><form className="brief-form" onSubmit={submitPrep} noValidate><div className="form-grid"><label className="form-field"><span>Full name</span><input name="name" autoComplete="name" placeholder="Your full name" value={prep.name} onChange={updatePrep}/></label><label className="form-field"><span>Email address</span><input type="email" name="email" autoComplete="email" placeholder="you@company.com" value={prep.email} onChange={updatePrep}/></label><label className="form-field"><span>Business or organisation</span><input name="company" autoComplete="organization" placeholder="Your organisation" value={prep.company} onChange={updatePrep}/></label><label className="form-field"><span>Country</span><input name="country" autoComplete="country-name" placeholder="Your country" value={prep.country} onChange={updatePrep}/></label><label className="form-field form-field-full"><span>What would you like to discuss?</span><textarea name="topics" rows="3" placeholder="Topics or questions for the session" value={prep.topics} onChange={updatePrep}/></label><label className="form-field form-field-full"><span>What is your biggest current business or digital challenge?</span><textarea name="challenge" rows="3" placeholder="A little context about the challenge" value={prep.challenge} onChange={updatePrep}/></label><label className="form-field form-field-full"><span>What would you like to achieve from the consultation?</span><textarea name="outcome" rows="3" placeholder="What would make this session useful for you?" value={prep.outcome} onChange={updatePrep}/></label></div><div className="form-submit-row"><p>Optional preparation notes</p><button type="submit" className="button-primary" disabled={prepState.status === "sending"}>{prepState.status === "sending" ? "Sending…" : "Send preparation notes"}</button></div><p className={`form-status ${prepState.status}`} role="status" aria-live="polite">{prepState.message}{prepState.status === "error" && <> <a href={`mailto:${CONTACT_EMAIL}`}>Email us directly</a></>}</p></form></details></section></JourneyLayout>;
}

function CheckoutPage({ theme, onToggleTheme }) {
  const isDev = import.meta.env.DEV;
  const [error, setError] = useState("");
  const simulatePayment = () => {
    if (!isDev) { setError("Checkout is not available yet. Please contact our team to arrange this package."); return; }
    try { window.sessionStorage.setItem(DEV_PAYMENT_KEY, "simulated"); } catch { setError("Development session storage is unavailable. Please enable it and retry."); return; }
    window.location.assign(BRIEF_PATH);
  };
  return <JourneyLayout theme={theme} onToggleTheme={onToggleTheme} title="Secure checkout"><section className="journey-panel"><JourneyProgress step={2}/><a className="service-back-link" href="/services/business-market-intelligence">← Back to service</a><span className="contact-kicker">CHECKOUT</span><h1>One focused first step.</h1><article className="checkout-summary"><div><span>SERVICE</span><h2>{PACKAGE_NAME}</h2><p>Preliminary market research, basic competitor and industry insights, opportunity identification, and initial findings and recommendations.</p></div><strong>€29.99 <small>EUR</small></strong></article><div className="secure-placeholder"><span aria-hidden="true">◇</span><div><strong>Secure payment</strong><p>Payment processing will be available once checkout is configured.</p></div></div>{isDev ? <div className="dev-notice"><strong>DEVELOPMENT MODE</strong><p>This local-only simulation uses no card details and does not charge or confirm a real payment.</p><button type="button" className="button-primary" onClick={simulatePayment}>Simulate development payment</button></div> : <div className="dev-notice"><strong>CHECKOUT NOT CONFIGURED</strong><p>Payment is not available yet. No payment details are collected. Please contact us to discuss the introductory package.</p><a href={`mailto:${CONTACT_EMAIL}`} className="button-primary">Contact Level Bridge</a></div>}{error && <p className="journey-error" role="alert">{error}</p>}</section></JourneyLayout>;
}

function ResearchBriefPage({ theme, onToggleTheme }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", country: "", stage: "", description: "", research: [], website: "", additional: "" });
  const [state, setState] = useState({ status: "idle", message: "" });
  const [errors, setErrors] = useState({});
  const setField = (event) => { const { name, value } = event.target; setForm((previous) => ({ ...previous, [name]: value })); setErrors((previous) => ({ ...previous, [name]: "" })); };
  const toggleResearch = (item) => setForm((previous) => ({ ...previous, research: previous.research.includes(item) ? previous.research.filter((value) => value !== item) : [...previous.research, item] }));
  const submit = async (event) => {
    event.preventDefault();
    if (!import.meta.env.DEV) { setState({ status: "error", message: "A verified payment is required before submitting a research brief." }); return; }
    try { if (window.sessionStorage.getItem(DEV_PAYMENT_KEY) !== "simulated") { window.location.replace(CHECKOUT_PATH); return; } } catch { window.location.replace(CHECKOUT_PATH); return; }
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!form.stage) nextErrors.stage = "Choose a business stage.";
    if (!form.description.trim()) nextErrors.description = "Tell us what your business sells or offers.";
    if (!form.research.length) nextErrors.research = "Select at least one research area.";
    if (form.website.trim() && !/^https?:\/\//i.test(form.website.trim())) nextErrors.website = "Use a complete link beginning with https:// or http://.";
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); document.getElementById(`${Object.keys(nextErrors)[0]}-brief`)?.focus(); return; }
    setState({ status: "sending", message: "Sending your research brief…" });
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, subject: `Research brief — ${form.name}`, from_name: "Level Bridge Research Brief", service: PACKAGE_NAME, package_price: "€29.99 EUR", ...form, research: form.research.join(", ") }) });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.message || "Submission failed.");
      try { window.sessionStorage.removeItem(DEV_PAYMENT_KEY); } catch { /* Journey still completes for this session. */ }
      try { window.sessionStorage.setItem(BRIEF_SUBMITTED_KEY, "true"); } catch { /* Confirmation still follows the successful response. */ }
      window.location.assign(CONFIRMATION_PATH);
    } catch { setState({ status: "error", message: "We could not send your brief. Your answers are still here; please try again or email us directly." }); }
  };
  return <JourneyLayout theme={theme} onToggleTheme={onToggleTheme} title="Research brief"><section className="journey-panel brief-panel"><JourneyProgress step={3}/><a className="service-back-link" href={CHECKOUT_PATH}>← Back to checkout</a><span className="contact-kicker">YOUR RESEARCH BRIEF</span><h1>Tell us where to look.</h1><p className="journey-intro">Share a little context so our team can understand your business and the questions you want answered.</p><form className="brief-form" onSubmit={submit} noValidate><div className="form-grid">
    <label className="form-field"><span>Full name <i>*</i></span><input id="name-brief" name="name" autoComplete="name" placeholder="Your full name" value={form.name} onChange={setField} aria-invalid={!!errors.name}/>{errors.name && <small className="form-error">{errors.name}</small>}</label>
    <label className="form-field"><span>Email address <i>*</i></span><input id="email-brief" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={setField} aria-invalid={!!errors.email}/>{errors.email && <small className="form-error">{errors.email}</small>}</label>
    <label className="form-field"><span>Business or brand name</span><input name="company" autoComplete="organization" placeholder="Your business name" value={form.company} onChange={setField}/></label>
    <label className="form-field"><span>Country</span><input name="country" autoComplete="country-name" placeholder="Where is your business based?" value={form.country} onChange={setField}/></label>
    <label className="form-field"><span>Business stage <i>*</i></span><select id="stage-brief" name="stage" value={form.stage} onChange={setField}><option value="">Choose a stage</option>{BUSINESS_STAGES.map((item) => <option key={item}>{item}</option>)}</select>{errors.stage && <small className="form-error">{errors.stage}</small>}</label>
    <label className="form-field"><span>Website or social link <small>Optional</small></span><input id="website-brief" name="website" type="url" placeholder="https://" value={form.website} onChange={setField}/>{errors.website && <small className="form-error">{errors.website}</small>}</label>
    <label className="form-field form-field-full"><span>What does your business sell or offer? <i>*</i></span><textarea id="description-brief" name="description" rows="4" placeholder="Describe your products, services, or idea" value={form.description} onChange={setField}/>{errors.description && <small className="form-error">{errors.description}</small>}</label>
    <fieldset className="brief-research form-field-full"><legend>What kind of research do you need? <i>*</i></legend><div>{RESEARCH_TYPES.map((item) => <label key={item}><input type="checkbox" checked={form.research.includes(item)} onChange={() => toggleResearch(item)}/><span>{item}</span></label>)}</div>{errors.research && <small className="form-error">{errors.research}</small>}</fieldset>
    <label className="form-field form-field-full"><span>Additional information or questions <small>Optional</small></span><textarea name="additional" rows="4" placeholder="Anything else we should know?" value={form.additional} onChange={setField}/></label>
    </div><div className="form-submit-row"><p><i>*</i> Required field</p><button type="submit" className="button-primary" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending…" : "Submit research brief"}</button></div><p className={`form-status ${state.status}`} role="status" aria-live="polite">{state.message}{state.status === "error" && <> <a href={`mailto:${CONTACT_EMAIL}`}>Email us directly</a></>}</p></form></section></JourneyLayout>;
}

function ConfirmationPage({ theme, onToggleTheme }) {
  return <JourneyLayout theme={theme} onToggleTheme={onToggleTheme} title="Request received"><section className="journey-panel confirmation-panel"><div className="confirmation-mark" aria-hidden="true">✓</div><span className="contact-kicker">REQUEST RECEIVED</span><h1>Thank you for choosing Level Bridge.</h1><p>Your Business &amp; Market Intelligence request has been successfully submitted.</p><p>Our team will review your information and get in touch with you regarding the next steps.</p><a href="/" className="button-primary">Return to the website</a></section></JourneyLayout>;
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem("levelbridge-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const page = servicePages[path];
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("levelbridge-theme", theme);
    } catch {
      // Theme still applies for this visit if storage is unavailable.
    }
  }, [theme]);
  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
  if (path === CONSULTATION_CHECKOUT_PATH) return <ConsultationCheckoutPage theme={theme} onToggleTheme={toggleTheme}/>;
  if (path === CONSULTATION_BOOKING_PATH) {
    const authorized = (() => {
      try { return import.meta.env.DEV && window.sessionStorage.getItem(CONSULTATION_PAYMENT_KEY) === "simulated"; } catch { return false; }
    })();
    if (!authorized) { window.location.replace(CONSULTATION_CHECKOUT_PATH); return null; }
    return <ConsultationAppointmentPage theme={theme} onToggleTheme={toggleTheme}/>;
  }
  if (path === CONSULTATION_CONFIRMATION_PATH) {
    const booked = (() => {
      try { return import.meta.env.DEV && window.sessionStorage.getItem(CONSULTATION_PAYMENT_KEY) === "simulated" && window.sessionStorage.getItem(CONSULTATION_BOOKED_KEY) === "confirmed"; } catch { return false; }
    })();
    if (!booked) { window.location.replace(CONSULTATION_BOOKING_PATH); return null; }
    return <ConsultationConfirmation theme={theme} onToggleTheme={toggleTheme}/>;
  }
  if (path === CHECKOUT_PATH) return <CheckoutPage theme={theme} onToggleTheme={toggleTheme}/>;
  if (path === BRIEF_PATH) {
    const authorized = (() => {
      try { return import.meta.env.DEV && window.sessionStorage.getItem(DEV_PAYMENT_KEY) === "simulated"; } catch { return false; }
    })();
    if (!authorized) { window.location.replace(CHECKOUT_PATH); return null; }
    return <ResearchBriefPage theme={theme} onToggleTheme={toggleTheme}/>;
  }
  if (path === CONFIRMATION_PATH) {
    const submitted = (() => {
      try { return window.sessionStorage.getItem(BRIEF_SUBMITTED_KEY) === "true"; } catch { return false; }
    })();
    if (!submitted) { window.location.replace("/services/business-market-intelligence"); return null; }
    return <ConfirmationPage theme={theme} onToggleTheme={toggleTheme}/>;
  }
  return page
    ? <ServicePage page={page} theme={theme} onToggleTheme={toggleTheme} />
    : <HomePage theme={theme} onToggleTheme={toggleTheme} />;
}

export default App;
