import { useEffect, useRef, useState } from "react";

function BrandSelect({ id, name, value, options, onChange, ariaLabel, variant = "" }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, options.findIndex((option) => option.value === value)));
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const selectedOption = options.find((option) => option.value === value) || options[0];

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
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
      const currentIndex = open ? activeIndex : selectedIndex;
      setOpen(true);
      setActiveIndex((currentIndex + direction + options.length) % options.length);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      chooseOption(options[activeIndex]);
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
          {options.map((option, index) => (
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
    title: "Consultation & Advisory",
    description:
      "A clearer understanding of your business creates a stronger path forward. We help assess your current position, uncover opportunities and determine what needs to change.",
    tags: ["Business Assessment", "Digital Strategy", "Technology Advisory"],
  },
  {
    number: "02",
    title: "Digital Solutions & Implementation",
    description:
      "From digital platforms and software to data solutions and automation, we help turn business needs into practical, well-executed solutions.",
    tags: ["Software & Platforms", "Data Solutions", "Automation", "Digital Experiences"],
  },
  {
    number: "03",
    title: "Talent & Staff Sourcing",
    description:
      "The right expertise can make all the difference. We help businesses find skilled professionals and project teams to bring their plans to life.",
    tags: ["Technical Talent", "Project Teams", "Specialist Professionals"],
  },
];

const stages = [
  {
    number: "01",
    title: "Understand",
    description: "We learn about your business, your operations and your ambitions.",
  },
  {
    number: "02",
    title: "Identify",
    description: "We uncover the challenges, gaps and opportunities that matter.",
  },
  {
    number: "03",
    title: "Strategize",
    description: "We define the right solutions, expertise and resources.",
  },
  {
    number: "04",
    title: "Transform",
    description: "We help turn the plan into meaningful progress.",
  },
];

const countries = [
  { name: "Nigeria", code: "+234" }, { name: "Ghana", code: "+233" },
  { name: "South Africa", code: "+27" }, { name: "Kenya", code: "+254" },
  { name: "Uganda", code: "+256" }, { name: "Tanzania", code: "+255" },
  { name: "Rwanda", code: "+250" }, { name: "Ethiopia", code: "+251" },
  { name: "Egypt", code: "+20" }, { name: "Morocco", code: "+212" },
  { name: "Algeria", code: "+213" }, { name: "Senegal", code: "+221" },
  { name: "Cameroon", code: "+237" }, { name: "Ivory Coast", code: "+225" },
  { name: "Botswana", code: "+267" }, { name: "Zambia", code: "+260" },
  { name: "Zimbabwe", code: "+263" }, { name: "United Kingdom", code: "+44" },
  { name: "Ireland", code: "+353" }, { name: "United States", code: "+1" },
  { name: "Canada", code: "+1" }, { name: "Germany", code: "+49" },
  { name: "France", code: "+33" }, { name: "Italy", code: "+39" },
  { name: "Spain", code: "+34" }, { name: "Netherlands", code: "+31" },
  { name: "Switzerland", code: "+41" }, { name: "Sweden", code: "+46" },
  { name: "Norway", code: "+47" }, { name: "Denmark", code: "+45" },
  { name: "Poland", code: "+48" }, { name: "Portugal", code: "+351" },
  { name: "India", code: "+91" }, { name: "Pakistan", code: "+92" },
  { name: "Bangladesh", code: "+880" }, { name: "China", code: "+86" },
  { name: "Hong Kong", code: "+852" }, { name: "Japan", code: "+81" },
  { name: "South Korea", code: "+82" }, { name: "Singapore", code: "+65" },
  { name: "Malaysia", code: "+60" }, { name: "Indonesia", code: "+62" },
  { name: "Philippines", code: "+63" }, { name: "Thailand", code: "+66" },
  { name: "Vietnam", code: "+84" }, { name: "Australia", code: "+61" },
  { name: "New Zealand", code: "+64" }, { name: "United Arab Emirates", code: "+971" },
  { name: "Saudi Arabia", code: "+966" }, { name: "Qatar", code: "+974" },
  { name: "Israel", code: "+972" }, { name: "Turkey", code: "+90" },
  { name: "Brazil", code: "+55" }, { name: "Mexico", code: "+52" },
  { name: "Argentina", code: "+54" }, { name: "Chile", code: "+56" },
  { name: "Colombia", code: "+57" }, { name: "Jamaica", code: "+1" },
  { name: "Puerto Rico", code: "+1" }, { name: "Ukraine", code: "+380" },
  { name: "Romania", code: "+40" }, { name: "Greece", code: "+30" },
  { name: "Austria", code: "+43" }, { name: "Belgium", code: "+32" },
  { name: "Finland", code: "+358" }, { name: "Iceland", code: "+354" },
];
const countryCodes = [...new Set(countries.map(({ code }) => code))];
const countryOptions = countries.map(({ name }) => ({ value: name, label: name }));
const countryCodeOptions = countryCodes.map((code) => ({ value: code, label: code }));
const serviceOptions = [
  "Consultation & Advisory",
  "Digital Solutions",
  "Talent & Staff Sourcing",
  "Something else",
  "I'm not sure yet",
].map((service) => ({ value: service, label: service }));

const CONTACT_EMAIL = "levelbridgedigitalsolutions@gmail.com";
const CALENDLY_URL = "https://calendly.com/levelbridgedigitalsolutions/30min";
const FORMSUBMIT_TOKEN = "374524b3141be903ad8ce3316338f97a";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "Nigeria",
    countryCode: "+234",
    contactNumber: "",
    company: "",
    service: "",
    message: "",
  });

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
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleCountryChange = (countryName) => {
    const selectedCountry = countries.find((country) => country.name === countryName);
    setFormData((previous) => ({
      ...previous,
      country: countryName,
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
      setFormData({ name: "", email: "", country: "Nigeria", countryCode: "+234", contactNumber: "", company: "", service: "", message: "" });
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
            <article className="service-item" key={service.number}>
              <div className="service-main">
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <a href="#contact" className="service-enquire">Enquire</a>
            </article>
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
          We connect the strategy, technology and talent your business needs
          to move from where it is to where it wants to be.
        </p>

        <div className="value-points">
          <div>
            <strong>We listen first</strong>
            <p>Your situation, goals and challenges come first.</p>
          </div>
          <div>
            <strong>We think beyond the obvious</strong>
            <p>We look at the bigger picture, not just individual tools.</p>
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
              />
            </label>

            <label className="form-field">
              <span>WhatsApp number <i>*</i></span>
              <div className="whatsapp-input">
                <BrandSelect
                  id="country-code-select"
                  name="countryCode"
                  value={formData.countryCode}
                  options={countryCodeOptions}
                  onChange={(countryCode) => setFormData((previous) => ({ ...previous, countryCode }))}
                  ariaLabel="Country calling code"
                  variant="compact"
                />
                <input
                  type="tel"
                  name="contactNumber"
                  autoComplete="tel-national"
                  inputMode="tel"
                  placeholder="Enter WhatsApp number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                />
              </div>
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

export default App;
