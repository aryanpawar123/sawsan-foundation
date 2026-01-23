import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Check, Heart, Users, Activity, ShieldCheck, Eye, Mic, UserCheck } from 'lucide-react';
import './App.css';

// --- 1. ANIMATION VARIANTS ---
const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.5, ease: "easeOut" }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const hoverCardFilled = {
  rest: { 
    y: 0, 
    backgroundColor: "#FFFFFF", 
    color: "#3F3A38",
    borderColor: "#E0E0E0"
  },
  hover: { 
    y: -10, 
    backgroundColor: "#E8B7C2", 
    color: "#FFFFFF",
    borderColor: "#E8B7C2",
    boxShadow: "0 20px 40px rgba(232, 183, 194, 0.4)",
    transition: { duration: 0.3 }
  }
};

const iconHover = {
  rest: { scale: 1 },
  hover: { scale: 1.2, rotate: 5, transition: { type: "spring", stiffness: 300 } }
};

const navVariant = {
  hidden: { y: -20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash === '#contact') {
      const element = document.getElementById('contact-section');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

// --- 2. COMPONENTS ---

const GetInvolvedForm = () => (
  <motion.section className="form-container-styled" initial="hidden" whileInView="visible" viewport={{once:true}} variants={fadeInUp}>
     <h2 className="pink">Get Involved</h2>
     <form className="clean-form">
        <div className="form-row">
           <div className="input-wrapper">
             <label>Full Name</label>
             <div className="flex-gap">
               <input type="text" placeholder="First name" className="input-field" />
               <input type="text" placeholder="Last name" className="input-field" />
             </div>
           </div>
        </div>
        <div className="form-row">
           <div className="input-wrapper">
             <label>Location</label>
             <select className="input-field"><option>Syria</option><option>Saudi Arabia</option><option>Global</option></select>
           </div>
        </div>
        <div className="form-row">
           <div className="input-wrapper">
              <label>E-mail Address</label>
              <input type="email" placeholder="E-mail Address" className="input-field full-width"/>
           </div>
        </div>
        <div className="form-row">
           <div className="input-wrapper">
              <label>Phone number</label>
              <div className="phone-input-group">
                <span className="country-code">🇸🇾 +963 ⌄</span>
                <input type="tel" placeholder="Phone number" className="input-field-noborder"/>
              </div>
           </div>
        </div>
        <div className="form-checkboxes">
           <p className="checkbox-label">Join as:</p>
           <div className="checkbox-row">
              <label><input type="checkbox"/> Doctor</label>
              <label><input type="checkbox"/> Donor</label>
              <label><input type="checkbox"/> Volunteer</label>
              <label><input type="checkbox"/> Partner</label>
           </div>
        </div>
        <motion.button className="submit-pink" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Submit ↗</motion.button>
     </form>
  </motion.section>
);

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setMobileMenuOpen(false), [location]);

  const handleContactClick = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/#contact');
    } else {
      const element = document.getElementById('contact-section');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav className="navbar" initial="hidden" animate="visible" variants={navVariant}>
        {/* LEFT: LOGO */}
        <div className="navbar-left">
          <Link to="/" className="nav-logo">
            <img src="/images/logo.png" alt="Sawsan Foundation" />
          </Link>
        </div>

        {/* CENTER: LINKS (PINK) */}
        <div className="navbar-center">
          {['About Us', 'Donation', 'Our Model', 'Impact', 'Get Involved'].map((item, i) => (
            <Link key={i} to={`/${item.replace(' Us', '').toLowerCase().replace(' ', '-')}`} className="nav-link-center">
              {item}
            </Link>
          ))}
        </div>

        {/* RIGHT: BUTTON (MAUVE) */}
        <div className="navbar-right">
          <a href="/#contact" onClick={handleContactClick} className="nav-cta-pill">
            Contact us <span style={{marginLeft:'8px'}}>→</span>
          </a>
          <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} color="#333"/> : <Menu size={28} color="#333"/>}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div className="mobile-menu"
            initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{type:'tween', duration:0.4}}>
            <div className="mobile-links">
              {['Home', 'About Us', 'Donation', 'Our Model', 'Impact', 'Get Involved'].map((item) => (
                <Link key={item} to={item === 'Home' ? '/' : `/${item.replace(' Us', '').toLowerCase().replace(' ', '-')}`}>
                  {item}
                </Link>
              ))}
              <a href="/#contact" onClick={(e) => { handleContactClick(e); setMobileMenuOpen(false); }} className="mobile-contact-link">Contact Us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => (
  <footer className="footer-section" id="contact-section">
    <div className="footer-top-row">
       <h2 className="footer-big-title">Get in touch</h2>
       <p className="footer-sub-text">Your voice matters. Contact us to learn more or get involved.</p>
    </div>
    <div className="footer-grid-contact">
       <div className="contact-col">
          <h4>Get in touch</h4>
          <a href="mailto:contact@sawsanalakhrasfoundation.org" className="contact-link-primary">contact@sawsanalakhrasfoundation.org ↗</a>
       </div>
       <div className="contact-col"><h4>Phone</h4><p>+00 000 00 00</p></div>
       <div className="contact-col"><h4>Address</h4><p>The Sawsan Alakhras Foundation<br/>12 Peace Lane, Unit 04</p></div>
       <div className="contact-col social-col"><a href="#">Twitter ↗</a><a href="#">Facebook ↗</a><a href="#">Instagram ↗</a></div>
    </div>
    <div className="footer-divider"></div>
    <div className="footer-bottom-links">
      <div className="bottom-nav">
         <h4>Navigation</h4>
         <Link to="/about">About</Link><Link to="/donation">Causes</Link><Link to="/donation">Donate</Link><Link to="/">Home</Link>
      </div>
      <div className="bottom-nav">
         <h4>Other Links</h4>
         <Link to="/">Blogs</Link><Link to="/">Privacy Policy</Link><Link to="/">Terms and conditions</Link>
      </div>
    </div>
    <div className="footer-logo-center"><img src="/images/logo.png" alt="Footer Logo" style={{width:'60px', opacity:0.6}}/></div>
  </footer>
);

// --- 3. PAGES ---

const Home = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    
    <motion.header className="hero-center" initial="hidden" animate="visible" variants={staggerContainer}>
      <motion.h1 variants={fadeInUp}>Healthcare designed<br/>around</motion.h1>
      <motion.h1 className="hero-big" variants={fadeInUp}><span className="pink">Dignity, Access</span> & <span className="pink">Trust</span></motion.h1>
      <motion.p className="hero-sub" variants={fadeInUp}>We bring trusted, dignified healthcare directly into underserved Syrian communities, one booth, one volunteer, one doctor, one woman at a time.</motion.p>
    </motion.header>

    {/* BENTO GRID (COMPACT NON-SCROLLING GRID) */}
    <motion.section className="bento-grid-exact" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}>
      
      {/* Col 1 */}
      <motion.div className="bento-col" variants={fadeInUp}>
        <motion.div className="card pink-card large-card flex-between" whileHover={{ y: -5 }}>
           <h2>Rooted in<br/>Compassion.<br/>Built for<br/>Women.</h2>
           <div className="glass-pill-container"><span className="text-sm">Join the movement</span><div className="icon-circle-glass"><ArrowUpRight size={12}/></div></div>
        </motion.div>
        <motion.div className="card dark-pink small-card center-content" variants={hoverCardFilled} initial="rest" whileHover="hover"><h3>More<br/>intimate</h3></motion.div>
      </motion.div>
      
      {/* Col 2 */}
      <motion.div className="bento-col" variants={fadeInUp}>
         <motion.div className="card image-card full-height" style={{backgroundImage: 'url(/images/access.png)'}} whileHover={{ scale: 1.01 }}>
            <div className="card-overlay"><h3>Millions of women lack access to female-only health spaces</h3></div>
         </motion.div>
      </motion.div>
      
      {/* Col 3 */}
      <motion.div className="bento-col" variants={fadeInUp}>
         <motion.div className="card pink-card medium-card center-content" whileHover={{ y: -5 }}><h2 style={{textAlign: 'center', fontSize: '28px'}}>Care, With<br/>Dignity at the<br/>Center</h2></motion.div>
         <motion.div className="card image-card medium-card" style={{backgroundImage: 'url(/images/visit.png)'}} whileHover={{ scale: 1.01 }}>
             <div className="card-overlay"><h3>One missed visit can be fatal</h3></div>
         </motion.div>
      </motion.div>
      
      {/* Col 4 */}
      <motion.div className="bento-col" variants={fadeInUp}>
        <motion.div className="card pink-card large-card flex-between" whileHover={{ y: -5 }}>
           <h3 style={{fontSize:'24px', opacity: 0.9}}>Gallery</h3>
           <div className="glass-pill-container"><span className="text-sm">View all</span><div className="icon-circle-glass"><ArrowUpRight size={12}/></div></div>
        </motion.div>
        <motion.div className="card dark-pink small-card center-content" variants={hoverCardFilled} initial="rest" whileHover="hover"><h3>Less<br/>institutional.</h3></motion.div>
      </motion.div>

    </motion.section>

    <motion.section className="stats-container" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
      <motion.h2 variants={fadeInUp}>Why This Matters</motion.h2>
      <div className="stats-wrapper">
         <div className="stats-col-left">
           {[{n:"6M+", t:"Women and girls in need of basic health services"}, {n:"50%+", t:"Healthcare facilities damaged or non-functional"}, {n:"0", t:"Privacy in overcrowded clinics"}].map((s,i)=>(
             <motion.div className="stat-row-item" key={i} variants={hoverCardFilled} initial="rest" whileHover="hover">
                <span className="stat-num" style={{color:'inherit'}}>{s.n}</span><p style={{color:'inherit'}}>{s.t}</p>
             </motion.div>
           ))}
         </div>
         <motion.div className="stats-col-right center-content" variants={fadeInUp}>
            <h3 className="quote-text-large">These numbers reflect daily barriers women face while seeking basic medical care.</h3>
         </motion.div>
      </div>
    </motion.section>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <div className="home-model-layout">
          <motion.div className="home-model-left" variants={fadeInUp}>
             <h2 style={{fontSize:'48px'}}>Our Model</h2>
             <p className="small-text" style={{maxWidth:'300px'}}>Every person deserves respect in every interaction. Care is only credible when humanity comes first.</p>
          </motion.div>
          <motion.div className="home-model-right" variants={staggerContainer}>
             {['The Booth — A Safe Space', 'The Volunteer — The Human Connection', 'The Doctors — Expertise Without Borders'].map((txt, i) => (
               <motion.div className="model-bar-green" key={i} variants={fadeInUp} whileHover={{ x: -10 }}>
                  <span>{txt}</span><div className="circle-white"></div>
               </motion.div>
             ))}
             <motion.div className="model-bar-white" variants={fadeInUp} whileHover={{ x: -10, borderColor: '#A3B18A' }}>
                <div style={{display:'flex', justifyContent:'space-between', width:'100%'}}>
                   <span style={{fontWeight:'bold'}}>The Digital Layer — Simple by Design</span><div className="circle-green"></div>
                </div>
                <p className="model-expanded-text">A lightweight system to schedule visits, record notes, issue prescriptions, and track follow-ups.</p>
                <div className="empty-circle"></div>
             </motion.div>
          </motion.div>
       </div>
    </motion.section>
  </motion.div>
);

const About = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="text-block-left">
      <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}}>A Foundation<br/>Built on Dignity</motion.h1>
      <motion.p className="body-large" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}}>The Sawsan Alakhras Foundation exists to make one thing possible: <span className="pink">safe, dignified healthcare for women who are too often unheard.</span></motion.p>
      <p className="body-text" style={{marginTop:'20px'}}>We work inside underserved Syrian communities, where accessing basic medical care can mean long travel, high cost, exposure, or silence.</p>
    </div>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
      <motion.h2 variants={fadeInUp}>What We Do</motion.h2>
      <p className="sub-header">We bring healthcare directly to women.</p>
      <div className="grid-3-col">
         {[ {i:Heart, t:"A private, women-only health booth embedded within trusted local NGOs"}, {i:Users, t:"Trained Syrian volunteers who understand the culture"}, {i:Activity, t:"Licensed physicians based in Saudi Arabia"} ]
         .map((item, idx) => (
           <motion.div className="border-card vertical-card" key={idx} variants={hoverCardFilled} initial="rest" whileHover="hover">
              <div className="icon-circle-pink"><motion.div variants={iconHover}><item.i color="white" size={24}/></motion.div></div>
              <p style={{color:'inherit'}}>{item.t}</p>
           </motion.div>
         ))}
      </div>
    </motion.section>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
      <motion.h2 variants={fadeInUp}>How We Work</motion.h2>
      <div className="grid-4-col">
         {[
           {id:"01", ti:"The Booth", de:"A discreet, welcoming micro-clinic designed to protect dignity.", l:"See the Care Space"},
           {id:"02", ti:"The Volunteer", de:"Trained Syrian medical students provide care and clarity.", l:"Meet Our Volunteers"},
           {id:"03", ti:"The Doctors", de:"Licensed Saudi physicians deliver remote clinical guidance.", l:"Learn About Our Doctors"},
           {id:"04", ti:"The Digital Layer", de:"Streamlined digital system enables scheduling and records.", l:"How the System Works"}
         ].map((step) => (
           <motion.div className="border-card vertical-card" key={step.id} variants={hoverCardFilled} initial="rest" whileHover="hover">
              <span className="big-num-black" style={{color:'inherit'}}>{step.id}</span>
              <h4 className="card-title-pink" style={{color:'inherit'}}>{step.ti}</h4>
              <p className="small-text" style={{color:'inherit'}}>{step.de}</p>
              <div className="pink-link-text-small" style={{color:'inherit'}}>{step.l} ↗</div>
           </motion.div>
         ))}
      </div>
    </motion.section>

    <motion.section className="section-padding values-section" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.div className="values-left" variants={fadeInUp}>
          <h1>Care,<br/>Grounded in<br/><span className="pink-light">Values</span></h1>
       </motion.div>
       <div className="values-right">
          {[{b:"Dignity first", t:"in every interaction"}, {b:"Listening matters", t:"care begins by being heard"}, {b:"Human before system", t:"trust before efficiency"}, {b:"Responsible growth", t:"expand only when quality can be protected"}]
          .map((val, i) => (
            <motion.div className="value-item" key={i} variants={fadeInUp}>
                <Check className="check-icon" size={20}/> <span><span className="pink-bold">{val.b}</span> {val.t}</span>
            </motion.div>
          ))}
       </div>
    </motion.section>
    
    <div style={{textAlign:'center', padding:'60px 0', fontFamily:'serif', fontSize:'24px', color:'#333'}}>Quiet. Reliable. Respectful.</div>
  </motion.div>
);

const OurModel = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="center-header">
       <motion.h1 initial={{opacity:0}} animate={{opacity:1}}>Quiet <span className="pink">care.</span> Real <span className="pink">change.</span></motion.h1>
    </div>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>What We <span className="pink-light">Change</span></motion.h2>
       <div className="grid-2x2-wide">
          {[{i:Heart, t:"Private, women-only health booths"}, {i:Users, t:"Trained local volunteers"}, {i:Activity, t:"Remote consultations with qualified doctors"}, {i:ShieldCheck, t:"Care designed around dignity, privacy, and follow-up"}]
          .map((item, i) => (
             <motion.div className="border-card vertical-card" key={i} variants={hoverCardFilled} initial="rest" whileHover="hover">
                <div className="icon-circle-pink small"><motion.div variants={iconHover}><item.i size={18} color="white"/></motion.div></div>
                <h4 style={{marginTop:'15px', color:'inherit'}}>{item.t}</h4>
             </motion.div>
          ))}
       </div>
    </motion.section>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>Our 12-Month Impact Vision</motion.h2>
       <div className="grid-3-col" style={{marginBottom:'20px'}}>
         {[{id:"01", t:"5 fully functioning health booths"}, {id:"02", t:"5,000+ women supported"}, {id:"03", t:"20-30 volunteer doctors"}].map((c)=>(
           <motion.div className="border-card vertical-card" key={c.id} variants={hoverCardFilled} initial="rest" whileHover="hover">
             <span className="big-num-pink" style={{color:'inherit'}}>{c.id}</span>
             <p className="vision-text" style={{color:'inherit'}}>{c.t}</p>
           </motion.div>
         ))}
       </div>
       <div className="grid-2-col">
         {[{id:"04", t:"Cross-border partnerships"}, {id:"05", t:"Clear, measurable outcomes"}].map((c)=>(
           <motion.div className="border-card vertical-card" key={c.id} variants={hoverCardFilled} initial="rest" whileHover="hover">
             <span className="big-num-pink" style={{color:'inherit'}}>{c.id}</span>
             <p className="vision-text" style={{color:'inherit'}}>{c.t}</p>
           </motion.div>
         ))}
       </div>
    </motion.section>
    
    <GetInvolvedForm />
  </motion.div>
);

const Impact = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="center-header">
      <motion.h1 initial={{opacity:0}} animate={{opacity:1}}><span className="pink">Impact</span>, Measured in Dignity</motion.h1>
      <p className="hero-sub center">What change looks like when women are finally heard.</p>
    </div>

    <motion.div className="impact-intro" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>
       <h2 className="pink">Our Approach to Impact</h2>
       <p style={{fontSize:'22px'}}>Starting <span className="pink">Small</span>. Building <span className="pink">Trust</span>. Scaling <span className="pink">Responsibly</span>.</p>
    </motion.div>

    <motion.section className="impact-stats-vertical section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>Why This Matters</motion.h2>
       {[{n:"6M+", t:"Women and girls in need of basic health services"}, {n:"50%+", t:"Healthcare facilities damaged or non-functional"}, {n:"1", t:"missed visit can become a preventable emergency"}].map((s, i) => (
         <motion.div className="stat-line-item" key={i} variants={fadeInUp}>
            <div className="big-num-outline">{s.n}</div><p>{s.t}</p>
         </motion.div>
       ))}
    </motion.section>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
      <motion.h2 variants={fadeInUp}>Our 12-Month Projected Impact</motion.h2>
      <div className="grid-3-col">
         {[{id:"01", t:"5 fully functioning booths"}, {id:"02", t:"5,000+ women supported"}, {id:"03", t:"20-30 volunteer doctors"}, {id:"04", t:"Local volunteers trained"}, {id:"05", t:"Cross-border partnerships"}, {id:"06", t:"Reliable data collection"}].map((c)=>(
             <motion.div className="border-card vertical-card" key={c.id} variants={hoverCardFilled} initial="rest" whileHover="hover">
                <span className="big-num-pink" style={{color:'inherit'}}>{c.id}</span>
                <p style={{color:'inherit'}}>{c.t}</p>
             </motion.div>
         ))}
      </div>
    </motion.section>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
      <motion.h2 className="center-header-text" variants={fadeInUp}>What Impact <span className="pink">Looks Like on the Ground</span></motion.h2>
      <div className="ground-impact-container">
         <div className="ground-row-3">
            {[{i:Mic, t:"Speaking Openly Without Fear"}, {i:UserCheck, t:"Being Examined In Private"}, {i:Activity, t:"Being Guided By A Doctor She Trusts"}].map((it, i)=>(
               <motion.div className="impact-icon-item" key={i} variants={fadeInUp} whileHover={{scale:1.1}}>
                  <div className="icon-box-large"><motion.div variants={iconHover}><it.i size={30} color="white"/></motion.div></div><p>{it.t}</p>
               </motion.div>
            ))}
         </div>
         <div className="ground-row-2">
            {[{i:Eye, t:"Understanding Her Next Steps"}, {i:Heart, t:"Not Feeling Alone"}].map((it, i)=>(
               <motion.div className="impact-icon-item" key={i} variants={fadeInUp} whileHover={{scale:1.1}}>
                  <div className="icon-box-large"><motion.div variants={iconHover}><it.i size={30} color="white"/></motion.div></div><p>{it.t}</p>
               </motion.div>
            ))}
         </div>
      </div>
    </motion.section>
  </motion.div>
);

const Donation = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="center-header">
       <motion.h1 initial={{opacity:0}} animate={{opacity:1}}>Your Support Creates <span className="pink">Safe Access</span></motion.h1>
       <p className="hero-sub center">Every contribution helps restore dignity, privacy and care.</p>
    </div>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>Why Your <span className="pink-light">Support Matters</span></motion.h2>
       <div className="grid-4-col">
          {[
            {id:"01", t:"Create private, women-only health spaces"},
            {id:"02", t:"Connect underserved communities to licensed doctors"},
            {id:"03", t:"Train local volunteers who understand the culture"},
            {id:"04", t:"Operate responsibly in low-resource settings"}
          ].map((c) => (
             <motion.div className="border-card vertical-card tall-card-pink-border" key={c.id} variants={hoverCardFilled} initial="rest" whileHover="hover">
                <span className="big-num-pink" style={{color:'inherit'}}>{c.id}</span>
                <p style={{color:'inherit', fontWeight:'600', fontSize:'18px'}}>{c.t}</p>
             </motion.div>
          ))}
       </div>
    </motion.section>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>Where the <span className="pink-light">Funds Are Used</span></motion.h2>
       <p style={{marginBottom:'40px'}}>Transparent Use of Funds</p>
       
       <div className="funds-circle-layout">
          <div className="funds-row-top">
             {[{id:"01", title:"Health Booth Setup", desc:"Basic exam beds, diagnostic tools"}, {id:"02", title:"Telemedicine Equipment", desc:"Tablets, secure systems, connectivity"}, {id:"03", title:"Volunteer Training", desc:"Medical protocols, patient care"}].map((item) => (
                <motion.div className="fund-circle" key={item.id} variants={hoverCardFilled} initial="rest" whileHover="hover">
                   <span className="fund-num" style={{color:'inherit'}}>{item.id}</span>
                   <h4 className="fund-title" style={{color:'inherit'}}>{item.title}</h4>
                   <p className="fund-desc" style={{color:'inherit'}}>{item.desc}</p>
                </motion.div>
             ))}
          </div>
          <div className="funds-row-bottom">
             {[{id:"04", title:"Operational Costs", desc:"Local coordination, logistics"}, {id:"05", title:"Medical Governance", desc:"Oversight, documentation, QA"}].map((item) => (
                <motion.div className="fund-circle" key={item.id} variants={hoverCardFilled} initial="rest" whileHover="hover">
                   <span className="fund-num" style={{color:'inherit'}}>{item.id}</span>
                   <h4 className="fund-title" style={{color:'inherit'}}>{item.title}</h4>
                   <p className="fund-desc" style={{color:'inherit'}}>{item.desc}</p>
                </motion.div>
             ))}
          </div>
       </div>
    </motion.section>

    <GetInvolvedForm />
  </motion.div>
);

const GetInvolved = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="text-block-left">
      <motion.h1 initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}}>Stand With Women.<br/>Restore Care With Dignity.</motion.h1>
    </div>
    <motion.div className="brown-box" initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{duration:0.8}}>
       <h2>Why Get Involved</h2>
       <p className="white-text-block">In many parts of Syria, accessing healthcare is not routine. <strong>It’s a risk.</strong> Women face long travel, overcrowded clinics, and difficult choices.</p>
       <br/>
       <Link to="/our-model" className="link-white">Learn How Our Model Works ↗</Link>
    </motion.div>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>How You Can Get Involved</motion.h2>
       <div className="grid-3-col">
          {[{id:"01", ti:"For Doctors", txt:"Your expertise can reach women who would otherwise go unseen.", l:"Volunteer as a Doctor"}, {id:"02", ti:"For Donors", txt:"Your support turns care into reality.", l:"Support Women's Healthcare"}, {id:"03", ti:"For Partners", txt:"Strong care systems are built together.", l:"Partner With Us"}].map((c)=>(
             <motion.div className="border-card tall-card-white vertical-card" key={c.id} variants={hoverCardFilled} initial="rest" whileHover="hover">
                <span className="big-num-black" style={{color:'inherit'}}>{c.id}</span>
                <h4 style={{color:'inherit'}}>{c.ti}</h4>
                <p className="small-text-card" style={{color:'inherit'}}>{c.txt}</p>
                <div className="pink-link-text" style={{color:'inherit'}}>{c.l} ↗</div>
             </motion.div>
          ))}
       </div>
    </motion.section>
    
    <GetInvolvedForm />
  </motion.div>
);

const App = () => (
  <Router>
    <ScrollToTop />
    <div className="app-wrapper">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-model" element={<OurModel />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/donation" element={<Donation />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  </Router>
);

export default App;