import React from 'react';

const Privacy = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto py-12 px-4">
                <h1 className="text-4xl font-bold text-center text-indigo-700 mb-8">
                    Privacy Policy
                </h1>
                
                {/* Introduction */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Introduction</h2>
                    <p className="text-lg text-gray-700">
                        At <span className="font-bold">AthleticHub</span>, we value your privacy and are committed to protecting your personal data.
                        This privacy policy explains how we collect, use, and protect your information when you visit our website or use our services.
                    </p>
                </section>
                
                {/* Data Collection */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Data Collection</h2>
                    <p className="text-lg text-gray-700">
                        We collect the following types of information:
                    </p>
                    <ul className="list-inside list-disc text-lg text-gray-700 mt-4">
                        <li><strong>Personal Information:</strong> This includes your name, email address, and contact details when you create an account or sign up for our services.</li>
                        <li><strong>Payment Information:</strong> If you make purchases, we collect payment details like credit card number or billing address (stored securely via third-party payment processors).</li>
                        <li><strong>Usage Data:</strong> We collect information about how you interact with our website, such as your IP address, browser type, pages visited, and time spent on each page.</li>
                    </ul>
                </section>

                {/* How We Use Your Data */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">How We Use Your Data</h2>
                    <p className="text-lg text-gray-700">
                        Your information is used for the following purposes:
                    </p>
                    <ul className="list-inside list-disc text-lg text-gray-700 mt-4">
                        <li><strong>To provide and improve our services:</strong> We use your data to deliver personalized event recommendations, process transactions, and enhance your user experience.</li>
                        <li><strong>To communicate with you:</strong> We may send you updates on new events, promotions, or important information related to your account.</li>
                        <li><strong>For legal compliance:</strong> We may use your data to comply with legal obligations, resolve disputes, and enforce agreements.</li>
                    </ul>
                </section>

                {/* Data Protection */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Data Protection</h2>
                    <p className="text-lg text-gray-700">
                        We take the security of your personal data seriously. We employ a range of security measures, including:
                    </p>
                    <ul className="list-inside list-disc text-lg text-gray-700 mt-4">
                        <li><strong>Encryption:</strong> All sensitive data is transmitted over a secure connection and stored using encryption technologies.</li>
                        <li><strong>Access Controls:</strong> Only authorized personnel have access to your personal information. We also use authentication methods to prevent unauthorized access.</li>
                        <li><strong>Regular Audits:</strong> Our data protection policies are regularly reviewed and updated to ensure compliance with privacy regulations.</li>
                    </ul>
                </section>

                {/* Sharing of Data */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Sharing of Data</h2>
                    <p className="text-lg text-gray-700">
                        We do not sell, rent, or trade your personal data to third parties. However, we may share your information with trusted service providers for specific purposes:
                    </p>
                    <ul className="list-inside list-disc text-lg text-gray-700 mt-4">
                        <li><strong>Service Providers:</strong> We may share your information with third-party vendors that help us deliver our services (e.g., payment processors, email service providers).</li>
                        <li><strong>Legal Compliance:</strong> If required by law or legal process, we may disclose your information to government authorities or other third parties.</li>
                    </ul>
                </section>

                {/* User Rights */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Your Rights</h2>
                    <p className="text-lg text-gray-700">
                        You have the following rights regarding your personal data:
                    </p>
                    <ul className="list-inside list-disc text-lg text-gray-700 mt-4">
                        <li><strong>Access:</strong> You can request access to the personal data we hold about you.</li>
                        <li><strong>Correction:</strong> You can request correction of any inaccurate or incomplete information.</li>
                        <li><strong>Deletion:</strong> You can request that we delete your personal data, subject to certain legal exceptions.</li>
                        <li><strong>Opt-Out:</strong> You can opt-out of receiving marketing communications at any time.</li>
                    </ul>
                </section>

                {/* Cookies */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Cookies</h2>
                    <p className="text-lg text-gray-700">
                        Our website uses cookies to improve your browsing experience. Cookies are small files stored on your device that allow us to:
                    </p>
                    <ul className="list-inside list-disc text-lg text-gray-700 mt-4">
                        <li>Remember your preferences and settings</li>
                        <li>Analyze site traffic</li>
                        <li>Provide personalized content and advertisements</li>
                    </ul>
                    <p className="text-lg text-gray-700 mt-4">
                        You can control cookie settings in your browser, but disabling cookies may impact your experience on our website.
                    </p>
                </section>

                {/* Contact Us */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Contact Us</h2>
                    <p className="text-lg text-gray-700">
                        If you have any questions about this privacy policy or how we handle your personal data, please feel free to contact us:
                    </p>
                    <p className="text-lg text-gray-700 mt-4">
                        Email: <span className="font-bold">support@athletichub.com</span><br />
                        Phone: <span className="font-bold">(123) 456-7890</span><br />
                        Address: <span className="font-bold">123 Event St, City, Country</span>
                    </p>
                </section>

            </div>
        </div>
    );
};

export default Privacy;
