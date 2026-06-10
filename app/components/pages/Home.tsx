import { Link } from "react-router";
import chairmanImg from '../../../imports/chairman.png';
import { Scale, Award, Users, FileText, ArrowRight, CheckCircle, Briefcase, Shield, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1643149005402-ecac920f1d5e?w=800&q=80",
      title: "BM SOLICITOR (PVT) LIMITED",
      subtitle: "Premier Legal Services in Pakistan",
      description: "Registered Office: Punjab - Providing Expert Legal Solutions Since Inception"
    },
    {
      image: "https://images.unsplash.com/photo-1758518730178-6e237bc8b87d?w=800&q=80",
      title: "Corporate & Commercial Expertise",
      subtitle: "Business Law Specialists",
      description: "Company Formation • Contract Management • Corporate Governance"
    },
    {
      image: "https://images.unsplash.com/photo-1630265927428-a62b061a5270?w=800&q=80",
      title: "Comprehensive Legal Services",
      subtitle: "Your Trusted Legal Partner",
      description: "Civil & Criminal Litigation • Property Transfer • Banking & Finance"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentSlide === index ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
            style={{ pointerEvents: currentSlide === index ? "auto" : "none" }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60"></div>
            </div>
            <div className="relative h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: currentSlide === index ? 0 : -100, opacity: currentSlide === index ? 1 : 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="max-w-3xl text-white"
                >
                  <div className="inline-block bg-accent text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
                    {slide.subtitle}
                  </div>
                  <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl text-white/90 mb-8 leading-relaxed">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to="/contact"
                      className="bg-accent text-primary px-8 py-4 rounded-lg font-semibold hover:bg-destructive transition-all hover:scale-105 inline-flex items-center gap-2"
                    >
                      Schedule Consultation
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                      to="/practice-areas"
                      className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all hover:scale-105"
                    >
                      Our Services
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index ? "bg-accent w-8" : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Chairman preview just below hero - plain section (no card) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-16 md:flex items-center gap-10 rounded-xl bg-gradient-to-r from-primary/5 via-amber-50 to-white border border-slate-100"
          >
            <div className="flex-shrink-0">
              <div className="w-60 h-60 overflow-hidden rounded-full ring-4 ring-amber-200/60">
                <img src={chairmanImg} alt="Syed Shabi ul Hassan Bukhari" className="w-full h-full object-cover" style={{ objectPosition: 'center 72%' }} />
              </div>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-primary">Syed Shabi ul Hassan Bukhari</h3>
              <div className="mt-3 h-1 w-28 rounded bg-amber-300/90" aria-hidden="true" />
              <div className="text-secondary font-semibold mt-3 text-lg">Chairman</div>
              <p className="text-secondary mt-5 max-w-3xl text-lg leading-relaxed">
                Chairman of BM Solicitor (Private) Limited. Experienced leader in legal consultancy, project management, and institutional development — guiding the firm's strategic vision and client services with professionalism and integrity.
              </p>
              <div className="mt-6">
                <Link to="/chairman" className="inline-flex items-center gap-2 text-accent font-semibold hover:underline text-lg">
                  See more
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "Registered Firm", subtitle: "Punjab Bar Council", delay: 0 },
              { icon: Users, title: "5000+", subtitle: "Satisfied Clients", delay: 0.2 },
              { icon: FileText, title: "99%", subtitle: "Success Rate", delay: 0.4 }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: stat.delay, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-br from-accent to-destructive w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                >
                  <stat.icon className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-3xl font-bold mb-2 text-primary">{stat.title}</h3>
                <p className="text-secondary font-medium">{stat.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Why Choose BM Solicitor?</h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              Comprehensive Legal Services Tailored to Your Needs
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Briefcase,
                title: "Corporate & Commercial",
                description: "Expert services in company formation, corporate governance, and business transactions",
              },
              {
                icon: Scale,
                title: "Civil & Criminal Litigation",
                description: "Comprehensive representation in all types of civil and criminal court proceedings",
              },
              {
                icon: FileText,
                title: "Property & Banking",
                description: "Property transfers, conveyancing, banking disputes, and finance law expertise",
              },
              {
                icon: Shield,
                title: "Insurance & Claims",
                description: "Professional handling of insurance matters, claims, and dispute resolution",
              },
              {
                icon: TrendingUp,
                title: "Taxation & Finance",
                description: "Tax planning, compliance, and representation before tax authorities",
              },
              {
                icon: Users,
                title: "Labour & Administrative",
                description: "Employment law, labour disputes, and administrative organization services",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all border border-slate-100"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-br from-accent to-destructive w-14 h-14 rounded-lg flex items-center justify-center mb-6"
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-primary">{feature.title}</h3>
                <p className="text-secondary leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block bg-gradient-to-r from-accent to-destructive text-white px-5 py-2 rounded-full text-sm font-bold mb-4">
                BM SOLICITOR (PVT) LIMITED
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Complete Legal Solutions Under One Roof
              </h2>
              <p className="text-lg text-secondary mb-6 leading-relaxed">
                Registered with Punjab Bar Council, we provide comprehensive legal services ranging from corporate matters to court management. Our team of expert lawyers is dedicated to protecting your interests.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Court Management Services",
                  "Inheritance & Succession Planning",
                  "Contract Drafting & Review",
                  "Dispute Resolution & Mediation",
                  "Legal Consultancy Services",
                  "Administrative Organizations",
                ].map((service, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-slate-700 font-medium">{service}</span>
                  </motion.li>
                ))}
              </ul>
              <Link
                to="/practice-areas"
                className="inline-flex items-center gap-2 bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary transition-all hover:gap-3"
              >
                View All Practice Areas
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary via-primary to-primary p-10 rounded-2xl text-white shadow-2xl">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Scale className="w-16 h-16 text-accent mb-6" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">Schedule Your Free Consultation</h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  Get expert legal advice from qualified professionals. We offer free initial consultations to understand your case and provide the best legal strategy.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-sm">Confidential Discussion</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-sm">Expert Legal Assessment</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-sm">Clear Action Plan</span>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="inline-block bg-accent text-primary px-8 py-4 rounded-lg font-bold hover:bg-destructive transition-all hover:scale-105 shadow-lg"
                >
                  Book Appointment Now
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-primary via-primary to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Contact BM Solicitor (Pvt) Limited today for expert legal advice and representation you can trust
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-accent text-primary px-10 py-5 rounded-lg font-bold hover:bg-destructive transition-all shadow-xl text-lg"
              >
                Get In Touch
                <ArrowRight className="w-6 h-6" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
