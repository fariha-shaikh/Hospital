import React from 'react';
import s from './Home.module.css';
import DrSoham from '../Dr.Soham.jpg';

export default function Home() {
  return (
    <div className={s.wrap}>

      {/* ---------- NAV ---------- */}
      <header className={s.nav}>
        <div className={s.logo}>Soham Mindpower</div>
        <ul className={s.links}>
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="/login">Login</a></li>
          <li><a href="/admin" className={s.admin}>Admin Login</a></li>
        </ul>
      </header>

      {/* ---------- HERO ---------- */}
      <section id="home" className={s.hero}>
        <div className={s.textBox}>
          <h1>Dr. Sachin Potdar</h1>
          <p>Mind Trainer | Life Coach | Hypnotherapy Expert | Author</p>
          <p className={s.tag}>“Empowering Minds, Transforming Lives”</p>
          <div className={s.cta}>
            <a href="#book" className={s.btn}>Book Session</a>
            <a href="#contact" className={s.btnOutline}>Contact Me</a>
          </div>
         {/* ---------- Add img here --------*/} 
         <img src={DrSoham} alt="Dr Soham" className={s.docImage} />
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className={s.about}>
        <div className={s.container}>
          <div className={s.left}>
            <h2>Dr. Sachin Potdar</h2>
            <h3>Mind Transformation Specialist</h3>
            <p>
              With over two decades of experience, Dr. Potdar has empowered
              thousands to break mental barriers, overcome anxiety and achieve
              personal excellence through scientific mind-training tools.
            </p>
            <a href="#services" className={s.btn}>Learn more about</a>
          </div>
          <div className={s.right}>
            <div className={s.box}>2004</div>
            <p>Since</p>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className={s.services}>
        <div className={s.container}>
          <h2>Our Expertise</h2>
          <div className={s.grid}>
            {[
              { title: 'Life Coaching', desc: 'Partnership where a coach helps clients achieve personal and professional growth by clarifying goals, overcoming obstacles, and creating strategies for success.' },
              { title: 'Hypnotherapy', desc: 'To treat a wide range of issues, including anxiety, phobias, and depression, as well as behavioral problems like smoking cessation and weight loss.' },
              { title: 'Mind Training', desc: 'Strengthens mental skills like memory, focus, and problem-solving through focused exercises.' },
              { title: 'Acupressure', desc: 'Ancient Chinese therapy, similar to acupuncture but without needles.' }
            ].map(item => (
              <div className={s.card} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className={s.see}>See More</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- UPCOMING BOOK ---------- */}
      <section id="book" className={s.book}>
        <div className={s.container}>
          <h2>Upcoming Book – “Hicls”</h2>
          <p>
            Dr. Potdar's upcoming book is on the way, bringing wisdom, clarity,
            and practical mind-training tools. Launch announcement coming soon!
          </p>
          <button className={s.btn}>Notify Me</button>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className={s.testimonials}>
        <div className={s.container}>
          <h2>Healing Stories from the Hearts We've Served</h2>
          <div className={s.card}>
            <div className={s.stars}>★★★★★</div>
            <p>
              “Dr. Potdar helped me overcome years of performance anxiety. His
              mind-training sessions gave me clarity, focus, and the confidence
              I had lost. Today, I handle stressful situations with ease and
              perform better at work.”
            </p>
            <strong>– Rohit Kulkarni, Software Engineer</strong>
            <a href="#!" className={s.see}>View All</a>
          </div>
        </div>
      </section>

      {/* ---------- GALLERY ---------- */}
     <section id="gallery" className={s.gallery}>
  <div className={s.container}>
    <h2>Memories That Tell Our Story</h2>
    <div className={s.grid}>
      {[1, 2, 3, 4, 5, 6].map(i => (
        <img
          key={i}
          src={`/gallery/jpg${i}.webp`}   // ← .webp & correct name
          alt={`Gallery ${i}`}
          className={s.item}
        />
      ))}
    </div>
  </div>
</section>
      {/* ---------- FINAL CTA ---------- */}
      <section className={s.ctaSection}>
        <div className={s.container}>
          <h2>Ready to Begin Your Transformation?</h2>
          <div className={s.flex}>
            <a href="#book" className={s.btn}>Book a session now</a>
            <a
              href="https://wa.me/917083666699"
              target="_blank"
              rel="noreferrer"
              className={s.btnOutline}
            >
              Contact via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer id="contact" className={s.footer}>
        <div className={s.container}>
          <div className={s.col}>
            <h3>Soham Mindpower</h3>
            <p>Training Center</p>
            <p>+91 7083666699</p>
            <p>contact@sohammind.com</p>
            <p>FQ6P+39V Moll, Nanded City, Pune 411068</p>
          </div>
          <div className={s.col}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div className={s.col}>
            <h4>Follow Us</h4>
            <div className={s.social}>
              <a href="#!">Facebook</a>
              <a href="#!">Instagram</a>
              <a href="#!">Twitter</a>
              <a href="#!">LinkedIn</a>
              <a href="#!">YouTube</a>
            </div>
          </div>
        </div>
        <div className={s.copy}>© 2024 Soham Mindpower. All rights reserved.</div>
      </footer>
    </div>
  );
}