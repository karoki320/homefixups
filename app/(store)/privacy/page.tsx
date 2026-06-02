export default function PrivacyPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3">Legal</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-gray-luxury text-sm mb-10">Last updated: June 2025</p>

        <div className="space-y-8 text-gray-luxury leading-relaxed text-sm md:text-base">

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">1. Information We Collect</h2>
            <p>When you use Homefixups Hardware, we collect information you provide directly, including your name, phone number, email address, and delivery address when you place an order or create an account. We also collect your M-Pesa confirmation code to verify payment — we do not store your M-Pesa PIN or any banking credentials.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">2. How We Use Your Information</h2>
            <p className="mb-3">We use the information we collect to:</p>
            <ul className="space-y-2 pl-4">
              {[
                'Process and fulfil your orders',
                'Contact you regarding your order status and delivery',
                'Send promotional offers and product updates (only if you subscribe)',
                'Improve our website and customer experience',
                'Resolve disputes and troubleshoot problems',
              ].map(i => <li key={i} className="flex items-start gap-2"><span className="text-green mt-1.5">•</span>{i}</li>)}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">3. Sharing Your Information</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your delivery details with our courier partners solely for the purpose of delivering your order. We may disclose information when required by law or to protect our rights.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">4. Data Storage & Security</h2>
            <p>Your data is stored securely using Supabase, a cloud database platform with industry-standard security. We use HTTPS encryption for all data transmitted through our website. While we take reasonable measures to protect your data, no method of transmission over the internet is 100% secure.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">5. Cookies</h2>
            <p>Our website uses cookies to maintain your shopping cart and session. We do not use tracking cookies for advertising purposes. You can disable cookies in your browser settings, though this may affect site functionality.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">6. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal data. To make a request, contact us at Homefixupshardware@gmail.com or call 0707 156 062. We will respond within 14 business days.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">7. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated date.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">8. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, contact us at:<br />
            <strong className="text-white">Homefixups Hardware</strong><br />
            Familia Business Center, Nairobi<br />
            Email: Homefixupshardware@gmail.com<br />
            Phone: 0707 156 062</p>
          </section>

        </div>
      </div>
    </div>
  )
}
