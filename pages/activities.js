import Layout from '../components/Layout'
import Link from 'next/link'
import { useState } from 'react'
import { BookOpen, Users, Shield, Lightbulb, ArrowRight, Calendar, MapPin } from 'lucide-react'

const categories = ['All', 'Workshop', 'Community Outreach', 'Family Health', 'Intervention']

const activities = [
  {
    title: 'Maternal Health Seminar',
    category: 'Workshop',
    date: 'March 2024',
    location: 'Auchi Community Hall',
    desc: 'A comprehensive seminar on maternal health, prenatal care, and safe delivery practices for expectant mothers.',
    tag: 'Workshop',
    color: 'from-violet-500 to-indigo-600',
  },
  {
    title: 'Youth Leadership Training',
    category: 'Workshop',
    date: 'February 2024',
    location: 'APFFHECOD Office, Auchi',
    desc: 'Empowering the next generation with leadership skills, civic responsibility, and community development knowledge.',
    tag: 'Workshop',
    color: 'from-blue-500 to-primary-600',
  },
  {
    title: 'Rural Supply Distribution',
    category: 'Community Outreach',
    date: 'January 2024',
    location: 'Etsako West Villages',
    desc: 'Distributing essential health supplies and educational materials to underserved rural communities.',
    tag: 'Community Outreach',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    title: 'Clean Water Initiative',
    category: 'Community Outreach',
    date: 'December 2023',
    location: 'Multiple Communities',
    desc: 'Providing clean, safe drinking water infrastructure and hygiene education to five communities.',
    tag: 'Community Outreach',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'Mobile Pediatric Clinic',
    category: 'Family Health',
    date: 'November 2023',
    location: 'Etsako East, Edo State',
    desc: 'Free health screenings, immunizations, and medical consultations for children under 12 years.',
    tag: 'Family Health',
    color: 'from-rose-500 to-pink-600',
  },
  {
    title: 'Nutrition Education Program',
    category: 'Family Health',
    date: 'October 2023',
    location: 'Auchi Schools',
    desc: 'Teaching families about balanced nutrition, food security, and healthy eating habits for children.',
    tag: 'Family Health',
    color: 'from-amber-500 to-orange-600',
  },
  {
    title: 'Substance Abuse Intervention',
    category: 'Intervention',
    date: 'September 2023',
    location: 'Auchi Youth Centre',
    desc: 'Targeted counseling and support group sessions for young people struggling with substance abuse.',
    tag: 'Intervention',
    color: 'from-primary-500 to-indigo-600',
  },
  {
    title: 'Environmental Cleanup Drive',
    category: 'Community Outreach',
    date: 'August 2023',
    location: 'Auchi Town Centre',
    desc: 'Community-wide environmental cleanup and sensitization on waste management and environmental health.',
    tag: 'Community Outreach',
    color: 'from-green-500 to-emerald-600',
  },
  {
    title: 'Family Counseling Sessions',
    category: 'Intervention',
    date: 'July 2023',
    location: 'APFFHECOD Office',
    desc: 'Professional family counseling to help households navigate conflicts, grief, and mental health challenges.',
    tag: 'Intervention',
    color: 'from-purple-500 to-violet-600',
  },
]

const programs = [
  {
    icon: BookOpen,
    title: 'Sensitization',
    desc: 'Educational workshops and classes for families and communities on health education, nutrition, physical activity, mental health, and substance abuse.',
    bg: 'bg-violet-50',
    iconColor: 'text-violet-600',
    border: 'border-violet-100',
  },
  {
    icon: Users,
    title: 'Mobilization',
    desc: 'Building and supporting community groups and networks that connect families with shared experiences and needs.',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    border: 'border-blue-100',
  },
  {
    icon: Shield,
    title: 'Counseling',
    desc: 'Providing emotional, psychological, and practical counseling to families facing challenges such as poverty, violence, and chronic illness.',
    bg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    border: 'border-indigo-100',
  },
  {
    icon: Lightbulb,
    title: 'Intervention',
    desc: 'Direct action and targeted programs to address urgent community health needs and improve long-term outcomes.',
    bg: 'bg-primary-50',
    iconColor: 'text-primary-600',
    border: 'border-primary-100',
  },
]

export default function Activities() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? activities : activities.filter(a => a.category === active)

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-28 bg-gradient-to-br from-primary-950 via-primary-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 text-center">
          <p className="text-primary-300 font-bold tracking-widest text-xs uppercase mb-5">What We Do</p>
          <h1 className="font-display text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Our <span className="text-primary-300">Activities</span>
          </h1>
          <p className="text-primary-200 text-xl max-w-3xl mx-auto leading-relaxed">
            Browse through 85+ projects and community programs we've carried out over 12+ years of impactful work across Edo State.
          </p>
        </div>
      </section>

      {/* Core Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-primary-600 font-bold tracking-widest text-xs uppercase mb-4">Core Programs</p>
            <h2 className="font-display text-4xl font-bold text-slate-900">
              Four Ways We <span className="gradient-text">Make Impact</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((prog, i) => (
              <div key={i} className={`${prog.bg} rounded-3xl p-7 border ${prog.border} group hover:-translate-y-1 transition-all duration-300`}>
                <div className={`w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 transition-transform`}>
                  <prog.icon className={`w-6 h-6 ${prog.iconColor}`} />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 mb-3">{prog.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{prog.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-gradient-to-b from-primary-50/50 to-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <p className="text-primary-600 font-bold tracking-widest text-xs uppercase mb-2">Recent Work</p>
              <h2 className="font-display text-4xl font-bold text-slate-900">Activity Gallery</h2>
            </div>
            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    active === cat
                      ? 'bg-gradient-to-r from-primary-600 to-indigo-600 text-white shadow-md shadow-primary-200'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((activity, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm card-glow group hover:-translate-y-1 transition-all duration-300">
                {/* Card top color band */}
                <div className={`h-3 bg-gradient-to-r ${activity.color}`} />
                <div className="p-7">
                  <div className="flex items-start justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${activity.color} text-white`}>
                      {activity.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-3">{activity.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">{activity.desc}</p>
                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {activity.date}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {activity.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-slate-400">
              <p className="font-display text-xl">No activities in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Involvement */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary-600 font-bold tracking-widest text-xs uppercase mb-4">Get Involved</p>
            <h2 className="font-display text-4xl font-bold text-slate-900 mb-4">
              Ways to <span className="gradient-text">Participate</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Volunteer', desc: 'Share your time and skills at our workshops, outreach events, and training programs.', cta: 'Apply to Volunteer' },
              { title: 'Donate', desc: 'Your financial support enables us to reach more families and communities across Edo State.', cta: 'Support Us', featured: true },
              { title: 'Advocate', desc: 'Help spread the word about family health and community development in your networks.', cta: 'Become an Advocate' },
            ].map((item, i) => (
              <div key={i} className={`rounded-3xl p-8 text-center ${item.featured ? 'bg-gradient-to-br from-primary-600 to-indigo-700 text-white shadow-2xl shadow-primary-200' : 'bg-primary-50 border border-primary-100'}`}>
                <h3 className={`font-display text-2xl font-bold mb-4 ${item.featured ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                <p className={`text-sm leading-relaxed mb-8 ${item.featured ? 'text-primary-200' : 'text-slate-600'}`}>{item.desc}</p>
                <Link
                  href="/contact"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 ${
                    item.featured ? 'bg-white text-primary-700 shadow-md' : 'bg-primary-600 text-white shadow-md shadow-primary-200'
                  }`}
                >
                  {item.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
