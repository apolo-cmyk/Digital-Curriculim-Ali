import './sections.css'

const contacts = [
  {
    icon: '\u2709',
    label: 'Personal Email',
    value: 'alioth.stat@gmail.com',
    href: 'mailto:alioth.stat@gmail.com',
  },
  {
    icon: '\u2709',
    label: 'Work Email',
    value: 'apolo@detahub.com',
    href: 'mailto:apolo@detahub.com',
  },
  {
    icon: '\u2709',
    label: 'School Email',
    value: 'alejandro.polo8155@itse.ac.pa',
    href: 'mailto:alejandro.polo8155@itse.ac.pa',
  },
  {
    icon: '\u2706',
    label: 'Phone',
    value: '+507 6460-8610',
    href: 'tel:+50764608610',
  },
  {
    icon: '\u2302',
    label: 'GitHub',
    value: '@alioth-stat',
    href: 'https://github.com/alioth-stat',
  },
  {
    icon: '\u2263',
    label: 'LeetCode',
    value: '@alstat',
    href: 'https://leetcode.com/u/alstat',
  },
  {
    icon: '\u2689',
    label: 'Discord',
    value: '@apolo4deta',
    href: null,
  },
]

const workingOn = [
  {
    name: 'Sickleave Model',
    desc: 'AI model for the Techprendedores competition',
  },
  {
    name: 'VETTA',
    desc: 'Smart AI-integrated vet app @ DETA',
  },
  {
    name: 'IMEJI',
    desc: 'SaaS platform @ DETA',
  },
]

export default function ContactSection() {
  return (
    <div>
      <div className="contact-grid">
        {contacts.map((c, i) => {
          const Tag = c.href ? 'a' : 'div'
          const linkProps = c.href
            ? { href: c.href, target: '_blank', rel: 'noopener noreferrer' }
            : {}
          return (
            <Tag
              key={c.label}
              className="contact-card"
              style={{ animationDelay: `${i * 0.07}s` }}
              {...linkProps}
            >
              <span className="contact-icon">{c.icon}</span>
              <div className="contact-info">
                <span className="contact-label">{c.label}</span>
                <span className="contact-value">{c.value}</span>
              </div>
            </Tag>
          )
        })}
      </div>

      {/* Currently working on */}
      <div className="working-on">
        <div className="working-on-header">
          <span className="working-on-dot" />
          <h4 className="working-on-title">Currently Working On</h4>
        </div>
        <div className="working-on-grid">
          {workingOn.map((w, i) => (
            <div
              key={w.name}
              className="working-on-card"
              style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
              <p className="working-on-card-name">{w.name}</p>
              <p className="working-on-card-desc">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
