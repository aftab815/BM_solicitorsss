import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary text-white py-20 overflow-hidden" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1516534775068-bb0427c8d12c?w=800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full filter blur-3xl"></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Get in touch with BM SOLICITOR (PVT) LIMITED for expert legal advice and support
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-white border-2 border-muted rounded-xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-green-900 mb-2">Message Sent Successfully!</h3>
                    <p className="text-green-700">
                      Thank you for contacting BM Solicitors. We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none"
                          placeholder="john.smith@example.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none"
                          placeholder="+44 7123 456789"
                        />
                      </div>
                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-primary mb-2">
                          Subject *
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none"
                        >
                          <option value="">Select a subject</option>
                          <option value="Corporate & Commercial">Corporate & Commercial Law</option>
                          <option value="Property">Property & Conveyancing</option>
                          <option value="Family">Family & Divorce Law</option>
                          <option value="Employment">Employment Law</option>
                          <option value="Wills">Wills, Trusts & Probate</option>
                          <option value="Immigration">Immigration Services</option>
                          <option value="Litigation">Litigation & Disputes</option>
                          <option value="Criminal">Criminal Defence</option>
                          <option value="Other">Other Enquiry</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="w-full px-4 py-3 border border-secondary/30 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none resize-none"
                        placeholder="Please provide details about your legal enquiry..."
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full md:w-auto bg-gradient-to-r from-accent to-destructive text-white px-8 py-4 rounded-lg font-bold hover:from-[#E63946] hover:to-[#FFB703] transition-all shadow-lg inline-flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </motion.button>
                    <p className="text-sm text-secondary/70 mt-4">
                      * Required fields. Your information will be kept confidential and used only to respond to your enquiry.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-primary via-primary to-primary rounded-xl p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-accent rounded-full filter blur-3xl opacity-20"></div>
                <h3 className="text-2xl font-bold mb-6 relative">Get In Touch</h3>
                <div className="space-y-6 relative">
                  <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="bg-gradient-to-br from-accent to-destructive w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <Phone className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-bold mb-1">Phone</div>
                      <a href="tel:+92-XXX-XXXXXXX" className="text-white/80 hover:text-accent transition-colors">
                        +92-XXX-XXXXXXX
                      </a>
                    </div>
                  </motion.div>
                  <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="bg-gradient-to-br from-accent to-destructive w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <Mail className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-bold mb-1">Email</div>
                      <a href="mailto:info@bmsolicitor.pk" className="text-white/80 hover:text-accent transition-colors">
                        info@bmsolicitor.pk
                      </a>
                    </div>
                  </motion.div>
                  <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="bg-gradient-to-br from-accent to-destructive w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <MapPin className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-bold mb-1">Registered Office</div>
                      <div className="text-white/80">
                        Punjab<br />
                        Pakistan
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-300 rounded-xl p-8 shadow-lg">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-primary mb-4">Office Hours</h3>
                    <div className="space-y-2 text-sm text-primary">
                      <div className="flex justify-between gap-4">
                        <span className="font-medium">Monday - Friday:</span>
                        <span>9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="font-medium">Saturday:</span>
                        <span>10:00 AM - 2:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="font-medium">Sunday:</span>
                        <span>Closed</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-amber-200 text-sm text-secondary">
                      Emergency appointments available outside regular hours by prior arrangement.
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl p-6 text-center shadow-lg">
                <h4 className="font-bold text-primary mb-2">Prefer to call?</h4>
                <p className="text-sm text-secondary mb-4">
                  Speak directly with one of our experienced lawyers
                </p>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="tel:+92-XXX-XXXXXXX"
                  className="inline-block bg-gradient-to-r from-slate-900 to-slate-800 text-white px-6 py-3 rounded-lg font-bold hover:from-slate-800 hover:to-slate-700 transition-all shadow-lg"
                >
                  Call Now
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-0 bg-slate-100">
        <div className="w-full h-96 bg-gradient-to-br from-slate-200 to-slate-300 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MapPin className="w-20 h-20 text-destructive mx-auto mb-4" />
              </motion.div>
              <p className="text-slate-800 font-bold text-xl">BM SOLICITOR (PVT) LIMITED</p>
              <p className="text-secondary">Registered Office: Punjab, Pakistan</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
