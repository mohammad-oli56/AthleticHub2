import React from 'react';

const Terms_Of_Service = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto py-12 px-4">
                <h1 className="text-4xl font-bold text-center text-indigo-700 mb-8">
                    Terms of Service
                </h1>
                
                {/* Introduction */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Introduction</h2>
                    <p className="text-lg text-gray-700">
                        Welcome to <span className="font-bold">AthleticHub</span>. These terms and conditions outline the rules and regulations for the use of our website and services. By accessing or using this website, you agree to comply with these terms. If you do not agree with any part of these terms, please refrain from using our services.
                    </p>
                </section>
                
                {/* Acceptance of Terms */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Acceptance of Terms</h2>
                    <p className="text-lg text-gray-700">
                        By using the services provided by <span className="font-bold">AthleticHub</span>, including but not limited to the website and associated platforms, you agree to comply with and be bound by these Terms of Service. 
                    </p>
                    <p className="text-lg text-gray-700 mt-4">
                        We reserve the right to update these terms at any time, and all changes will be effective immediately upon posting. It is your responsibility to review these terms periodically.
                    </p>
                </section>

                {/* User Responsibilities */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">User Responsibilities</h2>
                    <p className="text-lg text-gray-700">
                        As a user of this website, you agree to the following responsibilities:
                    </p>
                    <ul className="list-inside list-disc text-lg text-gray-700 mt-4">
                        <li>Provide accurate, up-to-date information when creating an account.</li>
                        <li>Keep your account details confidential and notify us immediately if your account is compromised.</li>
                        <li>Use the website in compliance with all applicable local, state, and national laws.</li>
                        <li>Not engage in any unlawful activity, including but not limited to fraud, abuse, or violation of intellectual property rights.</li>
                    </ul>
                </section>

                {/* Prohibited Activities */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Prohibited Activities</h2>
                    <p className="text-lg text-gray-700">
                        When using our website and services, you are prohibited from the following:
                    </p>
                    <ul className="list-inside list-disc text-lg text-gray-700 mt-4">
                        <li>Engaging in any activity that disrupts or interferes with the operation of the website.</li>
                        <li>Attempting to gain unauthorized access to any part of the website or other users’ accounts.</li>
                        <li>Posting or transmitting any harmful or illegal content, including viruses, malware, or defamatory statements.</li>
                        <li>Violating the intellectual property rights of <span className="font-bold">AthleticHub</span> or any third party.</li>
                    </ul>
                </section>

                {/* Intellectual Property */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Intellectual Property</h2>
                    <p className="text-lg text-gray-700">
                        The content on this website, including text, graphics, logos, images, and software, is owned by <span className="font-bold">AthleticHub</span> or its licensors and is protected by intellectual property laws.
                    </p>
                    <p className="text-lg text-gray-700 mt-4">
                        You may not use any content or materials from this website without prior written permission from <span className="font-bold">AthleticHub</span>.
                    </p>
                </section>

                {/* Disclaimers and Limitations of Liability */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Disclaimers and Limitations of Liability</h2>
                    <p className="text-lg text-gray-700">
                        <span className="font-bold">AthleticHub</span> makes no warranties or representations about the accuracy, reliability, or completeness of the website’s content. By using the website, you acknowledge that all content is provided "as is" and that you use the website at your own risk.
                    </p>
                    <p className="text-lg text-gray-700 mt-4">
                        In no event will <span className="font-bold">AthleticHub</span> be liable for any damages, including direct, indirect, incidental, or consequential damages, arising from the use or inability to use the website or services.
                    </p>
                </section>

                {/* Termination */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Termination</h2>
                    <p className="text-lg text-gray-700">
                        We reserve the right to suspend or terminate your access to the website at any time, without notice, for violations of these Terms of Service or any illegal activity.
                    </p>
                </section>

                {/* Governing Law */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Governing Law</h2>
                    <p className="text-lg text-gray-700">
                        These Terms of Service shall be governed by and construed in accordance with the laws of the jurisdiction in which <span className="font-bold">AthleticHub</span> operates. Any legal action or proceeding arising under these terms shall be subject to the exclusive jurisdiction of the courts in that jurisdiction.
                    </p>
                </section>

                {/* Contact Information */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Contact Information</h2>
                    <p className="text-lg text-gray-700">
                        If you have any questions about these Terms of Service, please contact us:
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

export default Terms_Of_Service;
