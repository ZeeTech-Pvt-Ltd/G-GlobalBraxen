import Link from 'next/link'
import FaqList from '../components/FaqList'
import { CTA_URL, FAQS } from '../data/content'

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">FAQ</span>
          <h2>Frequently asked questions</h2>
          <p>Answers to the questions we hear most often.</p>
        </div>

        <FaqList items={FAQS} />

        <div className="faq-more" data-reveal>
          <Link href="/faqs" className="btn btn--outline">
            Visit all FAQs
          </Link>
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--lime"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
