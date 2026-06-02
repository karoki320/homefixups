export default function TermsPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3">Legal</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-gray-luxury text-sm mb-10">Last updated: June 2025</p>

        <div className="space-y-8 text-gray-luxury leading-relaxed text-sm md:text-base">

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using the Homefixups Hardware website (homefixups.co.ke), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">2. Products & Pricing</h2>
            <p className="mb-3">All prices are displayed in Kenyan Shillings (KSh) and are inclusive of VAT where applicable. We reserve the right to change prices at any time without prior notice. In the event of a pricing error, we will contact you before processing your order.</p>
            <p>Product images are for illustration purposes only. Actual products may vary slightly in colour or finish due to screen display differences.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">3. Orders & Payment</h2>
            <p className="mb-3">Orders are confirmed once we verify your M-Pesa payment. Submitting an order does not guarantee availability. If an item is out of stock after your order, we will contact you to arrange a refund or alternative.</p>
            <p>Payment is via M-Pesa Paybill 600100, Account 0100007120596. We do not accept fraudulent or disputed payments. Any attempt to place a fraudulent order will be reported to the relevant authorities.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">4. Delivery</h2>
            <p>Delivery timelines are estimates and not guaranteed. Homefixups Hardware is not liable for delays caused by courier partners, traffic, weather, or events beyond our control. Risk of loss passes to you upon delivery.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">5. Returns & Refunds</h2>
            <p>Returns are accepted within 7 days of delivery for unused items in original packaging. Please refer to our <a href="/returns" className="text-green hover:underline">Returns Policy</a> for full details. Refunds are processed within 3–5 business days via M-Pesa.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">6. Intellectual Property</h2>
            <p>All content on this website — including text, images, logos, and design — is the property of Homefixups Hardware and may not be reproduced, distributed, or used without our written permission.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">7. Limitation of Liability</h2>
            <p>Homefixups Hardware is not liable for any indirect, incidental, or consequential damages arising from the use of our products or website. Our total liability shall not exceed the amount paid for the specific order in question.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">8. Governing Law</h2>
            <p>These Terms are governed by the laws of Kenya. Any disputes shall be resolved in the courts of Nairobi, Kenya.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white mb-3">9. Contact</h2>
            <p>For questions about these Terms, contact us at:<br />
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
