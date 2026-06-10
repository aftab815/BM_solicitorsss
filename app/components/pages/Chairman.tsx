import { Mail, Phone, Linkedin, Twitter, Globe, Award, Scale, Users, Star } from "lucide-react";
import chairmanImg from '../../../imports/chairman.png';

export function Chairman() {
  const name = "Syed Shabi ul Hassan Bukhari";

  const achievements = [
    { icon: <Award className="w-6 h-6 text-amber-400" />, stat: '30+ Years', label: 'Experience' },
    { icon: <Scale className="w-6 h-6 text-amber-400" />, stat: '1000+', label: 'Cases Advised' },
    { icon: <Users className="w-6 h-6 text-amber-400" />, stat: '5000+', label: 'Clients Served' },
    { icon: <Star className="w-6 h-6 text-amber-400" />, stat: 'Recognitions', label: 'Industry Awards' },
  ];

  const timeline = [
    { year: '1996', title: 'Associate Solicitor', org: 'Local Law Firm', desc: 'Built foundational litigation and advisory experience.' },
    { year: '2005', title: 'Senior Partner', org: 'Regional Practice', desc: 'Led corporate advisory teams and major dispute resolution.' },
    { year: '2014', title: 'Founder', org: 'BM Solicitor (Pvt) Limited', desc: 'Established focused consultancy and advisory services.' },
    { year: '2020', title: 'Chairman', org: 'BM Solicitor', desc: 'Steering institutional strategy and client partnerships.' },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <header className="bg-[linear-gradient(135deg,#071026_0%,#0A1628_60%)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="text-sm text-amber-300 font-semibold">BM Solicitor (Pvt) Limited</div>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">{name}</h1>
              <p className="mt-2 text-base sm:text-lg text-white/90">Chairman, BM Solicitor (Pvt) Limited</p>

              <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl">Seasoned legal professional focused on corporate governance, high-value dispute resolution, and institutional capacity building. Trusted advisor to boards, institutions, and high-profile clients.</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="mailto:chairman@bmsolicitors.example" className="inline-flex items-center gap-2 bg-amber-300 text-[#071026] px-4 py-2 rounded-md font-semibold shadow">Contact</a>
                <a href="#about" className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 rounded-md">About</a>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden ring-6 ring-amber-300/80 bg-white/5 shadow-2xl">
                <img src={chairmanImg} alt={`${name} portrait`} className="w-full h-full object-cover" style={{ objectPosition: 'center 72%' }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-primary">About the Chairman</h2>
              <p className="mt-4 text-secondary leading-relaxed">{name} brings decades of legal experience in corporate and project advisory. His approach blends strategic foresight with practical solutions, guiding clients through complex transactions and disputes with a focus on long-term outcomes.</p>
              <p className="mt-3 text-secondary leading-relaxed">Under his leadership, BM Solicitor has grown its institutional capabilities while maintaining a client-first ethos. He regularly advises on governance, compliance, and large-scale projects.</p>
            </div>

            <aside className="md:col-span-1 bg-gray-50 p-6 rounded-lg">
              <div className="flex flex-col items-center text-center">
                <div className="text-2xl font-extrabold text-primary">Contact</div>
                <div className="mt-4 w-full space-y-3">
                  <a href="mailto:chairman@bmsolicitors.example" className="block w-full text-center py-3 rounded-md bg-amber-200 text-primary font-semibold"> <Mail className="inline-block mr-2" /> Email</a>
                  <a href="tel:+923247800007" className="block w-full text-center py-3 rounded-md border border-muted"> <Phone className="inline-block mr-2" /> Call</a>
                  <button onClick={() => downloadVCard(name)} className="block w-full text-center py-3 rounded-md border border-muted">Download vCard</button>
                </div>
                <div className="mt-4 text-sm text-secondary">Based in Punjab, Pakistan</div>
                <div className="mt-4 flex items-center gap-3">
                  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/5 text-primary hover:bg-primary/10">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="https://twitter.com/" target="_blank" rel="noreferrer noopener" aria-label="Twitter" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/5 text-primary hover:bg-primary/10">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="https://bmsolicitors.example" target="_blank" rel="noreferrer noopener" aria-label="Website" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/5 text-primary hover:bg-primary/10">
                    <Globe className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* Achievements */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-primary">Key Achievements</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((a, i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow-sm border hover:shadow-md transition">
                  <div className="text-2xl">{a.icon}</div>
                  <div className="mt-2 font-bold text-lg text-primary">{a.stat}</div>
                  <div className="text-sm text-secondary">{a.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-gradient-to-r from-gray-50 to-white p-10 rounded-2xl shadow-inner">
          <blockquote className="text-center">
            <p className="text-xl lg:text-2xl font-serif italic text-primary">“My vision is to build a legal practice rooted in integrity, strategic insight, and demonstrable results — empowering clients to achieve sustainable outcomes.”</p>
            <div className="mt-6 font-semibold">— {name}</div>
          </blockquote>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-12">
        <h3 className="text-2xl font-bold text-primary mb-6">Career Timeline</h3>
        <div className="space-y-6">
          {timeline.map((t, i) => (
            <div key={i} className={`flex flex-col md:flex-row md:items-start gap-4 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-48 text-amber-400 font-semibold md:text-right">{t.year}</div>
              <div className="flex-1 bg-white p-6 rounded-lg shadow-sm border">
                <div className="font-bold text-lg text-primary">{t.title}</div>
                <div className="text-sm text-secondary">{t.org}</div>
                <p className="mt-2 text-secondary">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );

  function downloadVCard(fullName: string) {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${fullName.split(' ').slice(-1).join('')};${fullName}`,
      `FN:${fullName}`,
      'TITLE:Chairman',
      'ORG:BM Solicitor (Private) Limited',
      'TEL;TYPE=WORK,VOICE:+92 324 7800007',
      'EMAIL:chairman@bmsolicitors.example',
      'END:VCARD'
    ].join('\r\n');
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `${fullName.replace(/\s+/g,'_')}.vcf`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }

  function downloadCV(){
    alert('Please add a CV PDF to the site (e.g., /assets/cv.pdf) and update the downloadCV() function to link to it.');
  }
}
