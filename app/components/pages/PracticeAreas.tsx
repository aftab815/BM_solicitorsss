import { Link } from "react-router";
import {
  Briefcase,
  Home,
  Scale,
  Users,
  FileText,
  Landmark,
  Building,
  Calculator,
  TrendingUp,
  Shield,
  ArrowRight,
  Target
} from "lucide-react";
import { motion } from "motion/react";

export function PracticeAreas() {
  const practiceAreas = [
    {
      icon: Briefcase,
      title: "Corporate & Commercial Law",
      description: "Comprehensive corporate legal services including company formations, partnership deeds, business regulations, and commercial contracts for all types of business entities.",
      services: ["Company Formation", "Partnership Deeds", "LLP Formation", "Business Licensing", "Corporate Governance", "Commercial Contracts", "Shareholder Agreements", "Joint Ventures"],
    },
    {
      icon: Home,
      title: "Property Transfer & Conveyancing",
      description: "Complete property legal services covering transfer of immovable property, registry matters, property documentation, and real estate transactions.",
      services: ["Property Transfer Deeds", "Registry Services", "Title Verification", "Mutation of Property", "Sale/Purchase Agreements", "Lease Deeds", "Gift Deeds", "Property Disputes"],
    },
    {
      icon: Scale,
      title: "Civil & Criminal Litigation",
      description: "Expert representation in all civil and criminal matters before courts of law, from case filing to final judgment and appeals.",
      services: ["Civil Litigation", "Criminal Defence", "Suit Filing", "Court Representation", "Appeals & Revisions", "Bail Applications", "Trial Advocacy", "Legal Opinions"],
    },
    {
      icon: Landmark,
      title: "Banking & Finance Law",
      description: "Specialized services in banking regulations, financial transactions, loan documentation, recovery matters, and banking dispute resolution.",
      services: ["Banking Disputes", "Loan Agreements", "Recovery Proceedings", "Financial Regulations", "Mortgage Documentation", "Bank Guarantees", "Letters of Credit", "Debt Recovery"],
    },
    {
      icon: Shield,
      title: "Insurance Law",
      description: "Complete insurance legal services including policy drafting, claims processing, insurance disputes, and representation before insurance authorities.",
      services: ["Insurance Claims", "Policy Review & Drafting", "Claim Settlements", "Insurance Disputes", "Coverage Analysis", "Third Party Claims", "Life Insurance Matters", "General Insurance"],
    },
    {
      icon: Calculator,
      title: "Taxation & Tax Planning",
      description: "Expert tax advisory services, tax planning, compliance assistance, and representation before tax authorities including FBR and provincial tax departments.",
      services: ["Income Tax Advisory", "Sales Tax Matters", "Tax Planning", "FBR Representation", "Tax Compliance", "Tax Assessments", "Tax Appeals", "Tax Refunds"],
    },
    {
      icon: FileText,
      title: "Inheritance, Succession & Wills",
      description: "Professional services for estate planning, will drafting, succession certificates, inheritance disputes, and probate matters under Islamic and civil law.",
      services: ["Will Drafting", "Succession Certificates", "Estate Planning", "Inheritance Disputes", "Probate Matters", "Legal Heirship", "Gift Settlements", "Family Settlements"],
    },
    {
      icon: Users,
      title: "Labour & Employment Laws",
      description: "Complete labour law services covering employment contracts, workplace regulations, labour disputes, and representation before labour courts.",
      services: ["Employment Contracts", "Labour Disputes", "EOBI Matters", "Workers Compensation", "Termination Cases", "Industrial Relations", "Service Tribunals", "Labour Court Representation"],
    },
    {
      icon: Building,
      title: "Administrative Law & Organizations",
      description: "Legal support for administrative bodies, regulatory compliance, governmental procedures, and organizational legal matters.",
      services: ["Administrative Law", "Regulatory Compliance", "Government Liaison", "License Applications", "NOC Procedures", "Permit Processing", "Public Authorities", "Departmental Appeals"],
    },
    {
      icon: Target,
      title: "Court Management Services",
      description: "Complete court management including case filing, documentation preparation, court appearances, case follow-up, and coordination with all levels of judiciary.",
      services: ["Case Filing & Documentation", "Court Appearances", "Case Status Monitoring", "Hearing Attendance", "Document Submission", "Order Procurement", "Case Diary Maintenance", "Judicial Coordination"],
    },
    {
      icon: FileText,
      title: "Trademark & Intellectual Property",
      description: "Protection and registration of intellectual property rights including trademarks, copyrights, patents, and IP litigation.",
      services: ["Trademark Registration", "Copyright Protection", "Patent Applications", "IP Litigation", "Brand Protection", "Licensing Agreements", "Infringement Cases", "IPO Representation"],
    },
    {
      icon: Briefcase,
      title: "Contract Drafting & Review",
      description: "Professional drafting, vetting, and review of all types of legal contracts, agreements, and commercial documents.",
      services: ["Contract Drafting", "Agreement Review", "MOU Preparation", "Service Agreements", "Supply Contracts", "Franchise Agreements", "Distribution Agreements", "Legal Vetting"],
    },
  ];

  return (
    <div>
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary text-white py-20 overflow-hidden" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1518531933037-91b2f8d47cc1?w=800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Practice Areas</h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Comprehensive legal services across multiple specializations, delivered by experienced professionals
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white border-2 border-muted rounded-xl p-8 hover:shadow-2xl hover:border-accent transition-all"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="bg-gradient-to-br from-accent to-destructive w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg"
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3 text-primary">{area.title}</h3>
                  <p className="text-secondary mb-6 leading-relaxed">{area.description}</p>
                  <div className="space-y-2">
                    <div className="text-sm font-bold text-destructive mb-3">Key Services:</div>
                    <ul className="space-y-2">
                      {area.services.map((service, idx) => (
                        <li key={idx} className="text-sm text-secondary flex items-start gap-2">
                          <span className="text-accent mt-1 font-bold">✓</span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary via-primary to-primary rounded-2xl p-10 lg:p-16 text-white text-center relative overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full filter blur-3xl"></div>
            </div>
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Scale className="w-20 h-20 text-accent mx-auto mb-6" />
            </motion.div>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 relative">Can't Find What You're Looking For?</h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto relative">
              We offer a wide range of legal services beyond those listed. Contact us to discuss your specific legal needs.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-accent text-primary px-10 py-5 rounded-lg font-bold hover:bg-amber-500 transition-all shadow-xl text-lg relative"
              >
                Get In Touch
                <ArrowRight className="w-6 h-6" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4">Why Choose Our Legal Services?</h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              Expertise you can trust, service you can rely on
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Registered Firm", description: "Punjab Bar Council Registered" },
              { icon: Users, title: "Expert Team", description: "Experienced Legal Professionals" },
              { icon: TrendingUp, title: "Proven Results", description: "99% Success Rate" },
              { icon: FileText, title: "Transparent Fees", description: "No Hidden Costs" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-lg"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-br from-accent to-destructive w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <item.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="font-bold mb-2 text-primary text-lg">{item.title}</h3>
                <p className="text-sm text-secondary">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
