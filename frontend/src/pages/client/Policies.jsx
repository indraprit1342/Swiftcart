import React from 'react';

const PolicyLayout = ({ title, children }) => (
 <div className="max-w-4xl mx-auto px-4 py-16">
 <h1 className="text-4xl font-bold mb-12 text-center">{title}</h1>
 <div className="card p-8 md:p-12 prose max-w-none space-y-8 text-secondary leading-relaxed">
 {children}
 </div>
 </div>
);

export const PrivacyPolicy = () => (
 <PolicyLayout title="Privacy Policy">
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">1. Information We Collect</h2>
 <p>We collect information that you provide directly to us, such as when you create an account, make a purchase, or contact our support team. This may include your name, email address, shipping address, and payment information.</p>
 </section>
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
 <p>We use the information we collect to process your orders, communicate with you about your account, and improve our services. We may also use your information to send you marketing communications, but you can opt out at any time.</p>
 </section>
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">3. Data Security</h2>
 <p>We take reasonable measures to protect your personal information from loss, theft, and unauthorized access. However, no method of transmission over the internet is 100% secure.</p>
 </section>
 </PolicyLayout>
);

export const TermsOfService = () => (
 <PolicyLayout title="Terms of Service">
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
 <p>By accessing or using SwiftCart, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
 </section>
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">2. Use of the Site</h2>
 <p>You may use our site only for lawful purposes. You are prohibited from violating or attempting to violate the security of the site.</p>
 </section>
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">3. Intellectual Property</h2>
 <p>All content on this site, including text, graphics, logos, and images, is the property of SwiftCart and is protected by copyright laws.</p>
 </section>
 </PolicyLayout>
);

export const ShippingPolicy = () => (
 <PolicyLayout title="Shipping Policy">
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">1. Shipping Times</h2>
 <p>Orders are typically processed within 1-2 business days. Standard shipping takes 3-5 business days, while express shipping takes 1-2 business days.</p>
 </section>
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">2. Shipping Costs</h2>
 <p>We offer free standard shipping on orders over $100. For orders under $100, shipping costs are calculated at checkout based on your location.</p>
 </section>
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">3. International Shipping</h2>
 <p>We ship to over 50 countries. International customers are responsible for any customs duties or taxes imposed by their country.</p>
 </section>
 </PolicyLayout>
);

export const ReturnPolicy = () => (
 <PolicyLayout title="Return Policy">
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">1. 30-Day Returns</h2>
 <p>If you are not completely satisfied with your purchase, you can return it within 30 days of delivery for a full refund or exchange.</p>
 </section>
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">2. Condition of Items</h2>
 <p>Items must be returned in their original condition, unused, and in the original packaging with all tags attached.</p>
 </section>
 <section>
 <h2 className="text-xl font-bold text-slate-900 mb-4">3. Refund Process</h2>
 <p>Once we receive and inspect your return, we will process your refund within 5-7 business days. The refund will be credited to your original payment method.</p>
 </section>
 </PolicyLayout>
);
