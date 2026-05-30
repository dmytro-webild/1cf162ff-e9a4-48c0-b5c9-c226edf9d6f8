"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Coffee, Facebook, Instagram, Twitter, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="subtle-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Offerings",
          id: "#offerings",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Indabo Café Kiyovu"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      imagePosition="right"
      title="Indabo Café Kiyovu: Your Daily Escape to Rwandan Coffee Excellence"
      description="Experience the rich aroma and exquisite taste of locally sourced Rwandan coffee, paired with delectable pastries and a cozy ambiance, right here in Kiyovu."
      buttons={[
        {
          text: "Explore Our Menu",
          href: "#menu",
        },
        {
          text: "Visit Us Today",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-male-barista-preparing-coffee-coffee-shop_1303-31774.jpg"
      imageAlt="Cozy interior of Indabo Café Kiyovu with coffee and pastries"
      mediaAnimation="slide-up"
      fixedMediaHeight={true}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-barista-wearing-face-mask_23-2148892847.jpg",
          alt: "Happy customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-hand-holding-coffee-filter_23-2148349630.jpg",
          alt: "Coffee enthusiast",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-redhead-bearded-male-small-cafe-with-lot-flowers-coffee-machine_613910-8899.jpg",
          alt: "Relaxed cafe visitor",
        },
        {
          src: "http://img.b2bpic.net/free-photo/barista-making-coffee_23-2147795698.jpg",
          alt: "Enjoying the ambiance",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-man-making-coffee_23-2150354563.jpg",
          alt: "A satisfied guest",
        },
      ]}
      avatarText="Join our 20K+ happy customers!"
      marqueeItems={[
        {
          type: "text",
          text: "Freshly Roasted Daily",
        },
        {
          type: "text-icon",
          text: "Artisan Baristas",
          icon: Coffee,
        },
        {
          type: "text",
          text: "Sustainable Sourcing",
        },
        {
          type: "text-icon",
          text: "Community Focused",
          icon: Users,
        },
        {
          type: "text",
          text: "Unforgettable Flavor",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="A Taste of Rwandan Tradition in Every Cup"
      description="Indabo Café Kiyovu is more than just a coffee shop; it's a heartfelt celebration of Rwandan hospitality and premium coffee culture. We pride ourselves on sourcing the finest, ethically grown beans directly from local farms across Rwanda, ensuring every cup tells a story of passion, quality, and community support."
    />
  </div>

  <div id="offerings" data-section="offerings">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Handcrafted Espresso Drinks",
          description: "Our expert baristas craft a full range of classic and signature espresso beverages, from rich Americanos to creamy lattes, all made with precision and care.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-modern-italian-coffee-machine_23-2148349617.jpg",
          imageAlt: "Barista making espresso",
        },
        {
          title: "Freshly Baked Pastries & Treats",
          description: "Complement your coffee with our delectable selection of pastries, cakes, and light bites, baked fresh daily with the finest ingredients.",
          imageSrc: "http://img.b2bpic.net/free-photo/putting-chocolate-syrup-into-sweet-bakery-product_114579-1762.jpg",
          imageAlt: "Assortment of fresh pastries",
        },
        {
          title: "Ethically Sourced Rwandan Beans",
          description: "We are dedicated to supporting local communities by sourcing our premium coffee beans directly from Rwandan farms, ensuring fair trade and exceptional quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-pair-coffee-beans_1112-447.jpg",
          imageAlt: "Roasted Rwandan coffee beans",
        },
      ]}
      title="Our Signature Indulgences"
      description="Discover what makes Indabo Café Kiyovu a cherished spot in the heart of Kiyovu, offering an experience that delights all your senses."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p-espresso",
          name: "Classic Espresso",
          price: "RWF 2,000",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-coffee-cup-indoors_23-2150708038.jpg",
          imageAlt: "Shot of classic espresso",
        },
        {
          id: "p-latte",
          name: "Signature Latte",
          price: "RWF 3,500",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-latte-art_23-2151942573.jpg",
          imageAlt: "Latte with artistic foam",
        },
        {
          id: "p-croissant",
          name: "Fresh Butter Croissant",
          price: "RWF 2,500",
          imageSrc: "http://img.b2bpic.net/free-photo/cup-milky-cappuccino-with-cookie-blue-table_114579-4248.jpg",
          imageAlt: "Golden butter croissant",
        },
        {
          id: "p-muffin",
          name: "Blueberry Muffin",
          price: "RWF 2,200",
          imageSrc: "http://img.b2bpic.net/free-photo/banana-cupcakes-mixed-with-chocolate-chip-white-plate_1150-20933.jpg",
          imageAlt: "Blueberry muffin",
        },
        {
          id: "p-rwandan-roast",
          name: "Rwandan Medium Roast (250g)",
          price: "RWF 15,000",
          imageSrc: "http://img.b2bpic.net/free-photo/roasted-coffee-beans-out-burlap-sack-marble_114579-43548.jpg",
          imageAlt: "Bag of Rwandan coffee beans",
        },
        {
          id: "p-cold-brew",
          name: "Iced Cold Brew",
          price: "RWF 4,000",
          imageSrc: "http://img.b2bpic.net/free-photo/refreshing-iced-coffee-glass-with-blue-smoky-background_84443-83779.jpg",
          imageAlt: "Glass of iced cold brew",
        },
      ]}
      title="Savor the Flavor: Our Exquisite Menu"
      description="From classic espresso and unique house blends to irresistible treats, our menu is thoughtfully crafted to delight every palate."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sophie M.",
          handle: "@SophieCoffeeLover",
          testimonial: "Indabo Café is my daily dose of happiness. The coffee is rich, the pastries are divine, and the staff always greets you with a warm smile. A true gem in Kiyovu!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-blonde-woman-holding-coffee-cup-cafe_1170-692.jpg",
          imageAlt: "Sophie M.",
        },
        {
          id: "t2",
          name: "Jean-Pierre N.",
          handle: "@JP_Innovates",
          testimonial: "As a freelancer, I appreciate a great workspace. Indabo Café offers fast Wi-Fi, comfortable seating, and of course, exceptional Rwandan coffee. Highly recommend for productivity and pleasure.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-cafe-eatingout-concept-portrait-cheerful-young-hispanic-guy-holding-takeaway-cup-cof_1258-112847.jpg",
          imageAlt: "Jean-Pierre N.",
        },
        {
          id: "t3",
          name: "Amina K.",
          handle: "@KigaliFoodie",
          testimonial: "The atmosphere at Indabo Café is simply perfect for catching up with friends. We spent hours chatting over delicious lattes and shared an amazing chocolate croissant. Can't wait to return!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-drinking-coffee-spacious-cafeteria_23-2150424009.jpg",
          imageAlt: "Amina K.",
        },
        {
          id: "t4",
          name: "David R.",
          handle: "@TravelRwanda",
          testimonial: "Visiting Indabo Café was a highlight of my trip to Kiyovu. The genuine local taste of Rwandan coffee, combined with the friendly ambiance, made for an unforgettable experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mid-shot-brown-haired-woman-sitting-ground-looking-sea_23-2148637079.jpg",
          imageAlt: "David R.",
        },
        {
          id: "t5",
          name: "Chantal B.",
          handle: "@ChantalBookworm",
          testimonial: "My favorite spot for a quiet afternoon with a book. The serene environment and the aroma of freshly brewed coffee are incredibly comforting. A perfect escape.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/romantic-couple-outdoors-near-cafe_1268-21198.jpg",
          imageAlt: "Chantal B.",
        },
      ]}
      showRating={true}
      title="What Our Valued Guests Say"
      description="Hear directly from our wonderful customers about their delightful experiences at Indabo Café Kiyovu."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "20K+",
          description: "Cups of coffee brewed with love",
        },
        {
          id: "m2",
          value: "500+",
          description: "Happy local farmers supported",
        },
        {
          id: "m3",
          value: "5 Years",
          description: "Serving the Kiyovu community",
        },
      ]}
      title="Our Impact, Your Joy"
      description="Proudly serving the community with passion and excellence, enriching lives one cup at a time."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "Do you offer vegan or gluten-free options?",
          content: "Yes, we have a selection of delicious vegan pastries and gluten-free treats available daily. Please ask our staff for today's special offerings.",
        },
        {
          id: "faq2",
          title: "Can I purchase whole beans to brew at home?",
          content: "Absolutely! We sell our ethically sourced Rwandan coffee beans in various roasts, perfect for enjoying the Indabo Café experience in your own home. Ask our baristas for recommendations.",
        },
        {
          id: "faq3",
          title: "Do you have free Wi-Fi and power outlets?",
          content: "Yes, we provide complimentary high-speed Wi-Fi and ample power outlets for our guests, making Indabo Café a great spot for work or study.",
        },
        {
          id: "faq4",
          title: "What are your operating hours?",
          content: "We are open Monday to Friday from 7:00 AM to 7:00 PM, and on weekends from 8:00 AM to 6:00 PM. We look forward to welcoming you!",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about Indabo Café Kiyovu, our offerings, and services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Ready for your next exceptional coffee moment? Visit us in Kiyovu or reach out for catering inquiries."
      buttons={[
        {
          text: "Get Directions",
          href: "https://www.google.com/maps/search/Indabo+Caf%C3%A9+Kiyovu",
        },
        {
          text: "Email Us",
          href: "mailto:info@indabocafe.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Indabo Café Kiyovu"
      copyrightText="© 2024 Indabo Café Kiyovu. All rights reserved."
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
