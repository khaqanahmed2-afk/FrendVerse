export interface Feature {
  icon: string
  title: string
  description: string
  color: string
}

export interface Template {
  id: string
  title: string
  category: string
  gradient: string
  emoji: string
  description: string
  popular?: boolean
}

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  review: string
  avatar: string
  cardType: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
  icon: string
}

export interface NavLink {
  href: string
  label: string
}
