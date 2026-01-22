import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Check, Heart, Users, Activity, ShieldCheck } from 'lucide-react';
import './App.css';

// --- 1. RICH ANIMATION VARIANTS ---

// Smooth Page Transition
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

// Container for Staggering Children (The "Flow" effect)
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay between each child
      delayChildren: 0.1
    }
  }
};

// The Child Element Animation (Float Up)
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

// Scale Up for Images
const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

// Navbar Slide Down
const navVariant = {
  hidden: { y: -20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// --- 2. COMPONENTS ---

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setMobileMenuOpen(false), [location]);

  return (
    <>
      <motion.nav className="navbar" initial="hidden" animate="visible" variants={navVariant}>
        <Link to="/" className="nav-logo">
           {/* Ensure logo.png is in public/images/ */}
          <img src="/images/logo.png" alt="Sawsan Foundation" />
        </Link>

        <div className="nav-links-desktop">
          {['About', 'Donation', 'Our Model', 'Impact', 'Get Involved'].map((item, i) => (
            <Link key={i} to={`/${item.toLowerCase().replace(' ', '-')}`}>{item}</Link>
          ))}
        </div>

        <Link to="/donation" className="nav-cta-desktop">Contact us ↗</Link>

        <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div className="mobile-menu"
            initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{type:'tween', duration:0.4}}>
            <div className="mobile-links">
              {['Home', 'About', 'Donation', 'Our Model', 'Impact', 'Get Involved'].map((item) => (
                <Link key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}>
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => (
  <footer className="footer-section">
    <div className="footer-grid">
      <div className="footer-col">
        <h3>Navigation</h3>
        <Link to="/about">About</Link>
        <Link to="/donation">Causes</Link>
        <Link to="/donation">Donate</Link>
        <Link to="/">Home</Link>
      </div>
      <div className="footer-col">
        <h3>Other Links</h3>
        <Link to="/">Blogs</Link>
        <Link to="/">Privacy Policy</Link>
        <Link to="/">Terms and conditions</Link>
      </div>
      <div className="footer-col">
        <h3>Social Connect</h3>
        <a href="#insta">Instagram ↗</a>
        <a href="#x">X/Twitter ↗</a>
        <a href="#li">LinkedIn ↗</a>
      </div>
      <div className="footer-col contact-col">
        <h3>Contact us</h3>
        <p>+91 0000000000</p>
        <a href="mailto:contact@sawsan.org">contact@sawsanalakhrasfoundation.org ↗</a>
        <p>The Sawsan Alakhras Foundation<br/>12 Peace Lane, Unit 04</p>
      </div>
    </div>
    <div style={{textAlign:'center', marginTop:'60px'}}>
       <img src="/images/logo.png" alt="Footer Logo" style={{width:'50px', opacity:0.5}}/>
    </div>
  </footer>
);

// --- 3. PAGES ---

const Home = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    
    {/* Staggered Text Reveal for Hero */}
    <motion.header className="hero-center" initial="hidden" animate="visible" variants={staggerContainer}>
      <motion.h1 variants={fadeInUp}>Healthcare designed<br/>around</motion.h1>
      <motion.h1 className="hero-big" variants={fadeInUp}><span className="pink">Dignity, Access</span> & <span className="pink">Trust</span></motion.h1>
      <motion.p className="hero-sub" variants={fadeInUp}>We bring trusted, dignified healthcare directly into underserved Syrian communities.</motion.p>
    </motion.header>

    {/* Staggered Grid + Hover Effects */}
    <motion.section className="bento-grid-exact" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}>
      
      {/* Col 1 */}
      <motion.div className="bento-col" variants={fadeInUp}>
        <motion.div className="card pink-card large-card flex-between" whileHover={{ y: -5, transition: { duration: 0.3 } }}>
           <h2>Rooted in<br/>Compassion.<br/>Built for<br/>Women.</h2>
           <div className="glass-pill-container"><span className="text-sm">Join the movement</span><div className="icon-circle-glass"><ArrowUpRight size={16}/></div></div>
        </motion.div>
        <motion.div className="card dark-pink small-card center-content" whileHover={{ scale: 1.02 }}><h3>More<br/>intimate</h3></motion.div>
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
         <motion.div className="card image-card medium-card" style={{backgroundImage: 'url(/images/visit.png)'}} whileHover={{ scale: 1.02 }}>
             <div className="card-overlay"><h3>One missed visit can be fatal</h3></div>
         </motion.div>
      </motion.div>
      
      {/* Col 4 */}
      <motion.div className="bento-col" variants={fadeInUp}>
        <motion.div className="card pink-card large-card flex-between" whileHover={{ y: -5 }}>
           <h3 style={{fontSize:'24px', opacity: 0.9}}>Gallery</h3>
           <div className="glass-pill-container"><span className="text-sm">View all</span><div className="icon-circle-glass"><ArrowUpRight size={16}/></div></div>
        </motion.div>
        <motion.div className="card dark-pink small-card center-content" whileHover={{ scale: 1.02 }}><h3>Less<br/>institutional.</h3></motion.div>
      </motion.div>

    </motion.section>

    {/* Staggered Stats */}
    <motion.section className="stats-container" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
      <motion.h2 variants={fadeInUp}>Why This Matters</motion.h2>
      <div className="stats-wrapper">
         <div className="stats-col-left">
           {[{n:"6M+",t:"Women in need"}, {n:"50%+",t:"Facilities damaged"}, {n:"0",t:"Privacy in clinics"}].map((s,i)=>(
             <motion.div className="stat-row-item" key={i} variants={fadeInUp} whileHover={{ x: 10, transition: { duration: 0.2 } }}>
                <span className="stat-num">{s.n}</span><p>{s.t}</p>
             </motion.div>
           ))}
         </div>
         <motion.div className="stats-col-right center-content" variants={scaleIn}>
            <h3 className="quote-text-large">These numbers reflect daily barriers women face while seeking basic medical care.</h3>
         </motion.div>
      </div>
    </motion.section>
  </motion.div>
);

const About = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="text-block-left">
      <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.1}}>A Foundation<br/>Built on Dignity</motion.h1>
      <motion.p className="body-large" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>The Sawsan Alakhras Foundation exists to make one thing possible: <span className="pink">safe, dignified healthcare.</span></motion.p>
    </div>

    {/* 3 Col Grid Stagger */}
    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
      <motion.h2 variants={fadeInUp}>What We Do</motion.h2>
      <motion.p className="sub-header" variants={fadeInUp}>We bring healthcare directly to women.</motion.p>
      <div className="grid-3-col">
         {[ {i:Heart, t:"A private, women-only health booth"}, {i:Users, t:"Trained Syrian volunteers"}, {i:Activity, t:"Licensed physicians telemedicine"} ]
         .map((item, idx) => (
           <motion.div className="border-card" key={idx} variants={fadeInUp} whileHover={{ y: -10 }}>
              <div className="icon-circle-pink"><item.i color="white" size={24}/></div>
              <p>{item.t}</p>
           </motion.div>
         ))}
      </div>
    </motion.section>

    {/* 4 Col Grid Stagger */}
    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
      <motion.h2 variants={fadeInUp}>How We Work</motion.h2>
      <div className="grid-4-col">
         {[
           {id:"01", ti:"The Booth", de:"A discreet, welcoming micro-clinic."},
           {id:"02", ti:"The Volunteer", de:"Trained Syrian medical students."},
           {id:"03", ti:"The Doctors", de:"Licensed physicians remote guidance."},
           {id:"04", ti:"The Digital Layer", de:"Streamlined digital system."}
         ].map((step) => (
           <motion.div className="border-card card-hover" key={step.id} variants={fadeInUp} whileHover={{ y: -10 }}>
              <span className="big-num-black">{step.id}</span>
              <h4 className="card-title-pink">{step.ti}</h4>
              <p className="small-text">{step.de}</p>
              <div className="arrow-bottom-right">↗</div>
           </motion.div>
         ))}
      </div>
    </motion.section>

    {/* Values Slide In */}
    <motion.section className="section-padding values-section" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.div className="values-left" variants={fadeInUp}>
          <h1>Care,<br/>Grounded in<br/><span className="pink-light">Values</span></h1>
          <p>Everything we do is rooted in respect.</p>
       </motion.div>
       <div className="values-right">
          {["Dignity first", "Listening matters", "Human before system", "Responsible growth"].map((val, i) => (
            <motion.div className="value-item" key={i} variants={fadeInUp}>
                <Check className="check-icon"/> <span>{val}</span>
            </motion.div>
          ))}
       </div>
    </motion.section>
  </motion.div>
);

const OurModel = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="center-header">
       <motion.h1 initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{duration:0.8}}>Quiet <span className="pink">care.</span> Real <span className="pink">change.</span></motion.h1>
       <motion.p className="hero-sub center" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>We exist to make healthcare feel safe, respectful, and accessible.</motion.p>
    </div>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>What We <span className="pink-light">Change</span></motion.h2>
       <div className="grid-2x2-wide">
          {[
            {icon:Heart, txt:"Private, women-only health booths"},
            {icon:Users, txt:"Trained local volunteers"},
            {icon:Activity, txt:"Remote consultations with qualified doctors"},
            {icon:ShieldCheck, txt:"Care designed around dignity, privacy, and follow-up"}
          ].map((item, i) => (
             <motion.div className="border-card flex-row-card" key={i} variants={fadeInUp} whileHover={{ x: 10 }}>
                <div className="icon-circle-pink small"><item.icon size={16} color="white"/></div>
                <h4 style={{margin:0}}>{item.txt}</h4>
             </motion.div>
          ))}
       </div>
    </motion.section>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>Our 12-Month Impact Vision</motion.h2>
       <div className="grid-3-col" style={{marginBottom:'20px'}}>
         {[{id:"01", t:"5 fully functioning health booths"}, {id:"02", t:"5,000+ women supported"}, {id:"03", t:"20-30 volunteer doctors"}].map((c)=>(
           <motion.div className="border-card" key={c.id} variants={fadeInUp} whileHover={{ y: -10 }}>
             <span className="big-num-pink">{c.id}</span>
             <p className="vision-text">{c.t}</p>
           </motion.div>
         ))}
       </div>
       <div className="grid-2-col">
         {[{id:"04", t:"Cross-border partnerships"}, {id:"05", t:"Clear, measurable outcomes"}].map((c)=>(
           <motion.div className="border-card" key={c.id} variants={fadeInUp} whileHover={{ y: -10 }}>
             <span className="big-num-pink">{c.id}</span>
             <p className="vision-text">{c.t}</p>
           </motion.div>
         ))}
       </div>
    </motion.section>
  </motion.div>
);

const Impact = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="center-header">
      <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}><span className="pink">Impact</span>, Measured in Dignity</motion.h1>
      <p className="hero-sub center">What change looks like when women are finally heard.</p>
    </div>

    <motion.section className="impact-stats-vertical section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>Why This Matters</motion.h2>
       {[{n:"6M+", t:"Women in need"}, {n:"50%+", t:"Facilities damaged"}, {n:"1", t:"missed visit can become a preventable emergency"}].map((s, i) => (
         <motion.div className="stat-line-item" key={i} variants={fadeInUp}>
            <div className="big-num-outline">{s.n}</div>
            <p>{s.t}</p>
         </motion.div>
       ))}
    </motion.section>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
      <motion.h2 variants={fadeInUp}>Our <span className="pink-light">12-Month Projected Impact</span></motion.h2>
      <div className="grid-3-col">
         {[1, 2, 3, 4, 5, 6].map((num) => (
             <motion.div className="border-card" key={num} variants={fadeInUp} whileHover={{ scale: 1.05 }}>
                <span className="big-num-pink">0{num}</span>
                <p>Strategic impact goal achievement</p>
             </motion.div>
         ))}
      </div>
    </motion.section>
  </motion.div>
);

const GetInvolved = () => (
  <motion.div className="page-container" variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <div className="text-block-left">
      <motion.h1 initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}}>Stand With Women.<br/>Restore Care With Dignity.</motion.h1>
    </div>

    <motion.div className="brown-box" initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{duration:0.8}}>
       <h2>Why Get Involved</h2>
       <p style={{color:'white', opacity:0.9}}>It's a risk. Women face long travel and overcrowded clinics.</p>
       <br/>
       <Link to="/our-model" className="link-white">Learn How Our Model Works ↗</Link>
    </motion.div>

    <motion.section className="section-padding" initial="hidden" whileInView="visible" viewport={{once:true}} variants={staggerContainer}>
       <motion.h2 variants={fadeInUp}>How You Can Get Involved</motion.h2>
       <div className="grid-3-col">
          {[
            {id:"01", ti:"For Doctors"},
            {id:"02", ti:"For Donors"},
            {id:"03", ti:"For Partners"}
          ].map((c)=>(
             <motion.div className="border-card tall-card-white" key={c.id} variants={fadeInUp} whileHover={{ y: -10 }}>
                <span className="big-num-black">{c.id}</span>
                <h4>{c.ti}</h4>
                <div className="pink-link-text">Join Us ↗</div>
             </motion.div>
          ))}
       </div>
    </motion.section>

    <motion.section className="form-container-styled" initial="hidden" whileInView="visible" viewport={{once:true}} variants={fadeInUp}>
       <h2 className="pink">Get Involved</h2>
       <form className="clean-form">
          <div className="form-row">
             <input type="text" placeholder="First Name" />
             <input type="text" placeholder="Last Name" />
          </div>
          <div className="form-row">
             <select><option>Syria</option><option>Global</option></select>
          </div>
          <div className="form-row"><input type="email" placeholder="E-mail Address" style={{width: '100%'}}/></div>
          <button className="submit-pink">Submit ↗</button>
       </form>
    </motion.section>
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
          <Route path="/donation" element={<GetInvolved />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  </Router>
);

export default App;