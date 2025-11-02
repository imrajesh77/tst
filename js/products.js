const PRODUCTS = [
    {
        id: "bio-finger-x1",
        name: "BioScan Pro Fingerprint Reader",
        category: "Biometrics",
        shortDescription: "High-accuracy optical fingerprint scanner for secure access control.",
        detailedDescription: `
            <p>The BioScan Pro Fingerprint Reader X1 offers unparalleled security and convenience. Designed for robust performance in various environments, it utilizes advanced optical sensing technology to provide fast and accurate identification. Its compact and sleek design integrates seamlessly into any modern security infrastructure.</p>
            <p>Featuring a durable casing and an intuitive interface, the BioScan Pro is ideal for corporate offices, data centers, and high-security zones. It supports multiple verification modes and can be easily managed through our centralized software platform.</p>
            <ul>
                <li><strong>Advanced Optical Sensor:</strong> Ensures rapid and precise fingerprint recognition.</li>
                <li><strong>Multi-factor Authentication:</strong> Supports PIN and card alongside biometrics.</li>
                <li><strong>Robust Connectivity:</strong> TCP/IP, USB, and Wi-Fi options for flexible deployment.</li>
                <li><strong>Tamper Detection:</strong> Integrated alerts for enhanced security.</li>
                <li><strong>Large Capacity:</strong> Stores up to 10,000 fingerprints and 100,000 transaction logs.</li>
            </ul>
        `,
        images: [
            "https://via.placeholder.com/800x600/0096a6/ffffff?text=BioScan+Pro+Main",
            "https://via.placeholder.com/400x300/0096a6/ffffff?text=BioScan+Pro+Detail1",
            "https://via.placeholder.com/400x300/0096a6/ffffff?text=BioScan+Pro+Detail2"
        ],
        specifications: {
            Sensor: "High-resolution Optical",
            "Identification Speed": "< 0.5s",
            Interface: "TCP/IP, RS485, USB, Wi-Fi",
            "Fingerprint Capacity": "10,000",
            "Log Capacity": "100,000",
            Power: "DC 12V",
            Dimensions: "180 x 130 x 40 mm"
        },
        price: "Contact for quote"
    },
    {
        id: "turn-swing-t3",
        name: "AeroSwing Speed Gate",
        category: "Turnstile",
        shortDescription: "Elegant and rapid pedestrian access control turnstile for high-traffic areas.",
        detailedDescription: `
            <p>The AeroSwing Speed Gate T3 offers a sophisticated and efficient solution for managing pedestrian flow in lobbies, corporate entrances, and transit hubs. Its sleek design, combined with fast-acting swing barriers, provides both security and a welcoming aesthetic.</p>
            <p>Equipped with multiple sensor arrays, the AeroSwing prevents tailgating and ensures only authorized individuals can pass. Customizable LED lighting and integration with various access control systems make it a versatile choice for modern environments.</p>
            <ul>
                <li><strong>High Throughput:</strong> Processes up to 30 people per minute.</li>
                <li><strong>Anti-Tailgating:</strong> Advanced IR sensors prevent unauthorized entry.</li>
                <li><strong>Emergency Mode:</strong> Automatic barrier opening during power failure or alarm.</li>
                <li><strong>Durable Construction:</strong> Stainless steel casing for long-term reliability.</li>
                <li><strong>LED Indicators:</strong> Intuitive directional indicators for user guidance.</li>
            </ul>
        `,
        images: [
            "https://via.placeholder.com/800x600/222222/ffffff?text=AeroSwing+Speed+Gate",
            "https://via.placeholder.com/400x300/222222/ffffff?text=Speed+Gate+Detail1",
            "https://via.placeholder.com/400x300/222222/ffffff?text=Speed+Gate+Detail2"
        ],
        specifications: {
            Type: "Swing Barrier Turnstile",
            "Lane Width": "550-900 mm",
            Throughput: "25-30 people/minute",
            Material: "304 Stainless Steel",
            Power: "AC 220V/110V",
            Dimensions: "1400 x 280 x 1000 mm"
        },
        price: "Contact for quote"
    },
    {
        id: "access-card-c5",
        name: "Sentinel Smart Card Reader",
        category: "Access Control",
        shortDescription: "Robust and versatile smart card reader for comprehensive access management.",
        detailedDescription: `
            <p>The Sentinel Smart Card Reader C5 is designed to be the backbone of your access control system. Supporting a wide range of card technologies (Mifare, HID, etc.), it offers flexible and secure entry solutions for any facility. Its weatherproof design makes it suitable for both indoor and outdoor installations.</p>
            <p>With easy integration capabilities, the Sentinel reader can be connected to existing security panels and software, providing real-time monitoring and event logging. Enhance your security with a reliable and future-proof card reader.</p>
            <ul>
                <li><strong>Multi-Card Support:</strong> Compatible with various RFID card formats.</li>
                <li><strong>Weatherproof (IP65):</strong> Suitable for harsh outdoor conditions.</li>
                <li><strong>Tamper Switch:</strong> Alerts security personnel of any unauthorized removal.</li>
                <li><strong>LED & Buzzer Feedback:</strong> Clear indications for access granted/denied.</li>
                <li><strong>Wiegand Interface:</strong> Standard communication for seamless integration.</li>
            </ul>
        `,
        images: [
            "https://via.placeholder.com/800x600/0096a6/ffffff?text=Sentinel+Card+Reader",
            "https://via.placeholder.com/400x300/0096a6/ffffff?text=Card+Reader+Detail1"
        ],
        specifications: {
            "Card Type": "Mifare, EM, HID Prox (configurable)",
            "Read Range": "Up to 8 cm",
            Interface: "Wiegand 26/34",
            Protection: "IP65",
            Power: "DC 9-16V",
            Dimensions: "120 x 80 x 25 mm"
        },
        price: "Contact for quote"
    },
    {
        id: "inspect-xray-s8",
        name: "Guardian X-Ray Baggage Scanner",
        category: "Inspection",
        shortDescription: "High-performance X-ray screening system for efficient baggage and parcel inspection.",
        detailedDescription: `
            <p>The Guardian X-Ray Baggage Scanner S8 provides advanced threat detection capabilities for airports, customs, and critical infrastructure. It offers clear, high-resolution images, allowing operators to quickly and accurately identify prohibited items, weapons, and contraband.</p>
            <p>Designed for continuous operation, it features a robust conveyor system and intuitive software with advanced image processing tools, making it an essential component for any comprehensive security strategy.</p>
            <ul>
                <li><strong>Dual-Energy Imaging:</strong> Differentiates organic and inorganic materials.</li>
                <li><strong>Threat Detection:</strong> Automatic detection of explosives and narcotics.</li>
                <li><strong>High Penetration:</strong> Effective screening of dense objects.</li>
                <li><strong>Operator Friendly:</strong> Intuitive interface and ergonomic controls.</li>
                <li><strong>Network Capable:</strong> Remote monitoring and data sharing.</li>
            </ul>
        `,
        images: [
            "https://via.placeholder.com/800x600/222222/ffffff?text=X-Ray+Scanner+Main",
            "https://via.placeholder.com/400x300/222222/ffffff?text=X-Ray+Scanner+Detail1",
            "https://via.placeholder.com/400x300/222222/ffffff?text=X-Ray+Scanner+Detail2"
        ],
        specifications: {
            "Tunnel Size": "650 x 500 mm",
            "Generator Voltage": "160 kV",
            Penetration: "Up to 34mm steel",
            "Wire Resolution": "AWG 40",
            "Conveyor Speed": "0.22 m/s",
            Dimensions: "2100 x 850 x 1400 mm"
        },
        price: "Contact for quote"
    },
    {
        id: "bio-face-v2",
        name: "VisionGuard Facial Recognition Terminal",
        category: "Biometrics",
        shortDescription: "Fast and reliable facial recognition terminal with temperature screening.",
        detailedDescription: `
            <p>The VisionGuard Facial Recognition Terminal V2 offers advanced, touchless access control combined with integrated temperature screening. Ideal for entrances requiring high throughput and health compliance, it provides rapid verification even with masks.</p>
            <p>Its powerful AI algorithm ensures accuracy and prevents spoofing attempts, making it a state-of-the-art solution for modern security demands.</p>
            <ul>
                <li><strong>Dual Camera Anti-Spoofing:</strong> Enhanced security against fake faces.</li>
                <li><strong>Fast Recognition:</strong> Identifies in less than 0.3 seconds.</li>
                <li><strong>Mask Detection:</strong> Accurately recognizes individuals wearing face masks.</li>
                <li><strong>Built-in Thermal Camera:</strong> Non-contact temperature measurement.</li>
                <li><strong>Multiple Communication:</strong> TCP/IP, Wi-Fi, RS485.</li>
            </ul>
        `,
        images: [
            "https://via.placeholder.com/800x600/0096a6/ffffff?text=Face+Recognition+Main",
            "https://via.placeholder.com/400x300/0096a6/ffffff?text=Face+Recognition+Detail"
        ],
        specifications: {
            "Recognition Distance": "0.3 - 2 meters",
            "Face Capacity": "50,000",
            "Temperature Range": "30-45°C",
            "Accuracy": "±0.3°C",
            "Operating System": "Linux",
            Dimensions: "270 x 140 x 30 mm"
        },
        price: "Contact for quote"
    },
    {
        id: "turn-tripod-m1",
        name: "Guardian Tripod Turnstile M1",
        category: "Turnstile",
        shortDescription: "Robust and economical tripod turnstile for controlled entry and exit.",
        detailedDescription: `
            <p>The Guardian Tripod Turnstile M1 is a robust and cost-effective solution for managing pedestrian traffic in various settings, including office buildings, factories, and amusement parks. Its simple yet effective design ensures controlled access, preventing unauthorized entry.</p>
            <p>Constructed from durable stainless steel, it offers long-lasting performance with minimal maintenance. It can be integrated with card readers, biometric devices, or push-buttons for seamless operation.</p>
            <ul>
                <li><strong>Bi-directional Operation:</strong> Controlled entry and exit.</li>
                <li><strong>Fail-Safe/Fail-Lock Option:</strong> Configurable for emergency situations.</li>
                <li><strong>High Reliability:</strong> Designed for continuous heavy usage.</li>
                <li><strong>Easy Integration:</strong> Compatible with most access control systems.</li>
                <li><strong>Space-Efficient:</strong> Compact footprint for versatile installation.</li>
            </ul>
        `,
        images: [
            "https://via.placeholder.com/800x600/222222/ffffff?text=Tripod+Turnstile+Main",
            "https://via.placeholder.com/400x300/222222/ffffff?text=Tripod+Turnstile+Detail"
        ],
        specifications: {
            Type: "Tripod Turnstile",
            Throughput: "20-25 people/minute",
            Material: "304 Stainless Steel",
            Power: "AC 220V/110V",
            "Arm Length": "500 mm",
            Dimensions: "1200 x 280 x 980 mm"
        },
        price: "Contact for quote"
    },
    {
        id: "access-bio-fob",
        name: "BioLock Fingerprint Door Lock",
        category: "Access Control",
        shortDescription: "Standalone fingerprint door lock with multiple unlocking methods for enhanced security.",
        detailedDescription: `
            <p>The BioLock Fingerprint Door Lock offers a comprehensive security upgrade for residential and commercial doors. This advanced smart lock features multiple unlocking options including fingerprint, PIN code, RFID card, and traditional key, providing flexibility and convenience without compromising security.</p>
            <p>Easy to install and manage, it's perfect for offices, apartments, and private rooms, giving you complete control over who enters your space.</p>
            <ul>
                <li><strong>4-in-1 Unlocking:</strong> Fingerprint, Password, Card, Mechanical Key.</li>
                <li><strong>User Capacity:</strong> Up to 100 fingerprints and 100 codes/cards.</li>
                <li><strong>Low Battery Alarm:</strong> Notifies you when battery replacement is needed.</li>
                <li><strong>Anti-Peep Password:</strong> Enter dummy digits before/after real password.</li>
                <li><strong>Durable Construction:</strong> Zinc alloy body for enhanced security.</li>
            </ul>
        `,
        images: [
            "https://via.placeholder.com/800x600/0096a6/ffffff?text=Smart+Door+Lock+Main",
            "https://via.placeholder.com/400x300/0096a6/ffffff?text=Smart+Door+Lock+Detail"
        ],
        specifications: {
            "Unlocking Methods": "Fingerprint, PIN, Card, Key",
            "Fingerprint Capacity": "100",
            "Card Type": "Mifare 13.56MHz",
            Power: "4 x AA Batteries",
            "Door Thickness": "35-55 mm",
            Material: "Zinc Alloy"
        },
        price: "Contact for quote"
    },
    {
        id: "inspect-metal-g3",
        name: "Sentinel Walk-Through Metal Detector",
        category: "Inspection",
        shortDescription: "Multi-zone walk-through metal detector for high-security screening.",
        detailedDescription: `
            <p>The Sentinel Walk-Through Metal Detector G3 provides superior threat detection for airports, government buildings, and event venues. With multiple detection zones, it can pinpoint the exact location of metallic objects on a person, improving screening efficiency and accuracy.</p>
            <p>Its user-friendly interface allows for easy calibration and adjustment of sensitivity settings, ensuring optimal performance in diverse security environments.</p>
            <ul>
                <li><strong>Multi-Zone Detection:</strong> 6, 12, or 18 independent detection zones.</li>
                <li><strong>High Sensitivity:</strong> Detects a wide range of metallic items.</li>
                <li><strong>Harmless to Humans:</strong> Safe for pregnant women and pace-makers.</li>
                <li><strong>Traffic Counter:</strong> Records number of passers-by and alarms.</li>
                <li><strong>Password Protection:</strong> Prevents unauthorized tampering with settings.</li>
            </ul>
        `,
        images: [
            "https://via.placeholder.com/800x600/222222/ffffff?text=Metal+Detector+Main",
            "https://via.placeholder.com/400x300/222222/ffffff?text=Metal+Detector+Detail"
        ],
        specifications: {
            "Detection Zones": "6 / 12 / 18 (configurable)",
            Alarm: "Audible alarm and LED indicator",
            Sensitivity: "255 levels adjustable",
            "Operating Temperature": "-20°C to +50°C",
            Power: "AC 100V-240V",
            Dimensions: "2200 x 800 x 600 mm"
        },
        price: "Contact for quote"
    }
];

// This part of the script will handle rendering the products on the products.html page.
document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('productGrid');
    const categoryFilter = document.getElementById('categoryFilter');
    const productSearch = document.getElementById('productSearch');
    const searchButton = document.getElementById('searchButton');
    const noResultsMessage = document.getElementById('noResultsMessage');

    function renderProducts(productsToRender) {
        productGrid.innerHTML = ''; // Clear existing products
        if (productsToRender.length === 0) {
            noResultsMessage.classList.remove('d-none');
            return;
        } else {
            noResultsMessage.classList.add('d-none');
        }

        productsToRender.forEach(product => {
            const productCardHtml = `
                <div class="col-md-6 col-lg-4 col-xl-3">
                    <a href="product-details.html?id=${product.id}" class="card h-100 border-0 shadow-sm text-decoration-none product-card">
                        <img src="${product.images[0]}" class="card-img-top rounded-top" alt="${product.name}">
                        <div class="card-body">
                            <h3 class="card-title h5 fw-bold text-dark">${product.name}</h3>
                            <p class="card-text text-secondary">${product.shortDescription}</p>
                            ${product.price ? `<p class="fw-bold text-primary mb-0">${product.price}</p>` : ''}
                        </div>
                        <div class="card-footer bg-white border-0 pt-0">
                            <span class="badge bg-primary rounded-pill">${product.category}</span>
                        </div>
                    </a>
                </div>
            `;
            productGrid.innerHTML += productCardHtml;
        });
    }

    function filterAndSearchProducts() {
        const selectedCategory = categoryFilter.value;
        const searchTerm = productSearch.value.toLowerCase();

        let filteredProducts = PRODUCTS.filter(product => {
            const matchesCategory = selectedCategory === 'all' || product.category.toLowerCase() === selectedCategory.toLowerCase();
            const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                                  product.shortDescription.toLowerCase().includes(searchTerm) ||
                                  product.detailedDescription.toLowerCase().includes(searchTerm) ||
                                  product.category.toLowerCase().includes(searchTerm);
            return matchesCategory && matchesSearch;
        });

        renderProducts(filteredProducts);
    }

    // Initial render
    renderProducts(PRODUCTS);

    // Event Listeners for filtering and searching
    categoryFilter.addEventListener('change', filterAndSearchProducts);
    searchButton.addEventListener('click', filterAndSearchProducts);
    productSearch.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            filterAndSearchProducts();
        }
    });
});