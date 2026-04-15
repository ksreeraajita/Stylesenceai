// API Configuration
const API_BASE_URL = 'http://localhost:3000';

// Generate search-based URLs for shopping
function generateSearchLinks(itemName) {
    const clean = itemName.toLowerCase().replace(/[^a-z0-9 ]/g, "");
    const slug = clean.replace(/\s+/g, "-");
    
    return {
        myntra: `https://www.myntra.com/${slug}`,
        amazon: `https://www.amazon.in/s?k=${encodeURIComponent(itemName)}`,
        flipkart: `https://www.flipkart.com/search?q=${encodeURIComponent(itemName)}`
    };
}

// Show loading spinner
function showLoadingSpinner(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = `
        <div class="flex flex-col items-center justify-center p-12">
            <div class="animate-spin rounded-full h-16 w-16 border-4 border-white/20 border-t-white mb-6"></div>
            <p class="text-white/80 text-lg">AI is creating your perfect outfit...</p>
            <p class="text-white/60 text-sm mt-2">This may take a few seconds</p>
        </div>
    `;
}

// Show error state with retry option
function showErrorState(containerId, error, onRetry) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = `
        <div class="text-center p-12">
            <div class="mb-6">
                <i class="fas fa-exclamation-triangle text-6xl text-yellow-400"></i>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Oops! Something went wrong</h3>
            <p class="text-white/80 mb-6">${error}</p>
            <button onclick="${onRetry}" class="btn-primary px-8 py-3 rounded-full text-white font-bold border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                <i class="fas fa-redo mr-2"></i>Regenerate Outfit
            </button>
        </div>
    `;
}

// Call LLM API for outfit generation
async function generateAIOutfit() {
    try {
        console.log("Sending request to AI with profile:", userProfile);
        
        const response = await fetch("http://localhost:5000/generate-outfit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                gender: userProfile.gender,
                age: userProfile.age,
                skinTone: userProfile.skinTone,
                bodyType: userProfile.bodyType,
                styles: userProfile.stylePreferences,
                event: userProfile.currentEvent,
                budget: userProfile.budget
            })
        });

        const data = await response.json();
        console.log("Outfit received:", data);

        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate outfit');
        }

        if (data.success) {
            displayAIOutfitRecommendations(data.recommendation);
        } else {
            throw new Error(data.error || 'Invalid response from AI');
        }

    } catch (error) {
        console.error("Frontend error:", error);
        alert("Server not responding. Please make sure the server is running on localhost:5000");
        showErrorState('outfitRecommendations', error.message, 'generateAIOutfit()');
    }
}

// Display AI-generated outfit recommendations
function displayAIOutfitRecommendations(recommendation) {
    const container = document.getElementById('outfitRecommendations');
    if (!container) return;

    // Generate search links for each item
    const topLinks = generateSearchLinks(recommendation.top);
    const bottomLinks = generateSearchLinks(recommendation.bottom);
    const footwearLinks = generateSearchLinks(recommendation.footwear);
    const accessoryLinks = generateSearchLinks(recommendation.accessory);

    container.innerHTML = `
        <div class="outfit-card card rounded-3xl p-8 border-2 border-white/10 relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/5 to-pink-500/5"></div>
            <div class="relative z-10">
                <div class="flex items-center mb-6">
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                            <i class="fas fa-magic mr-3"></i>AI-Powered Outfit
                        </h3>
                        <p class="text-white/80">Personalized recommendations based on your profile</p>
                    </div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-6 mb-8">
                    <!-- Top Item -->
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-xl font-bold text-white/95">
                                <i class="fas fa-tshirt mr-2 text-purple-400"></i>${recommendation.top}
                            </h4>
                        </div>
                        <div class="grid grid-cols-3 gap-2">
                            <a href="${topLinks.myntra}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Myntra
                            </a>
                            <a href="${topLinks.amazon}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Amazon
                            </a>
                            <a href="${topLinks.flipkart}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Flipkart
                            </a>
                        </div>
                    </div>
                    
                    <!-- Bottom Item -->
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-xl font-bold text-white/95">
                                <i class="fas fa-socks mr-2 text-pink-400"></i>${recommendation.bottom}
                            </h4>
                        </div>
                        <div class="grid grid-cols-3 gap-2">
                            <a href="${bottomLinks.myntra}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Myntra
                            </a>
                            <a href="${bottomLinks.amazon}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Amazon
                            </a>
                            <a href="${bottomLinks.flipkart}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Flipkart
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Additional Items -->
                <div class="grid md:grid-cols-2 gap-6 mb-8">
                    <!-- Footwear -->
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-xl font-bold text-white/95">
                                <i class="fas fa-shoe-prints mr-2 text-blue-400"></i>${recommendation.footwear}
                            </h4>
                        </div>
                        <div class="grid grid-cols-3 gap-2">
                            <a href="${footwearLinks.myntra}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Myntra
                            </a>
                            <a href="${footwearLinks.amazon}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Amazon
                            </a>
                            <a href="${footwearLinks.flipkart}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Flipkart
                            </a>
                        </div>
                    </div>
                    
                    <!-- Accessory -->
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                        <div class="flex items-center justify-between mb-4">
                            <h4 class="text-xl font-bold text-white/95">
                                <i class="fas fa-gem mr-2 text-yellow-400"></i>${recommendation.accessory}
                            </h4>
                        </div>
                        <div class="grid grid-cols-3 gap-2">
                            <a href="${accessoryLinks.myntra}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Myntra
                            </a>
                            <a href="${accessoryLinks.amazon}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Amazon
                            </a>
                            <a href="${accessoryLinks.flipkart}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-2 rounded-lg text-center text-white text-sm border-2 border-white/30 hover:scale-105 transform transition-all duration-300">
                                Flipkart
                            </a>
                        </div>
                    </div>
                </div>
                
                <!-- AI Reasoning -->
                <div class="border-t-2 border-white/20 pt-8">
                    <h4 class="text-xl font-bold mb-6 text-white/90">
                        <i class="fas fa-brain mr-2 text-purple-400"></i>AI Styling Insights
                    </h4>
                    
                    <div class="grid md:grid-cols-1 gap-4 mb-6">
                        <div class="bg-white/5 rounded-2xl border border-white/10 p-6">
                            <h5 class="font-bold text-white/90 mb-3">
                                <i class="fas fa-palette mr-2 text-pink-400"></i>Color Logic
                            </h5>
                            <p class="text-white/80 leading-relaxed">${recommendation.color_reason}</p>
                        </div>
                        
                        <div class="bg-white/5 rounded-2xl border border-white/10 p-6">
                            <h5 class="font-bold text-white/90 mb-3">
                                <i class="fas fa-ruler mr-2 text-blue-400"></i>Fit Logic
                            </h5>
                            <p class="text-white/80 leading-relaxed">${recommendation.fit_reason}</p>
                        </div>
                        
                        <div class="bg-white/5 rounded-2xl border border-white/10 p-6">
                            <h5 class="font-bold text-white/90 mb-3">
                                <i class="fas fa-lightbulb mr-2 text-yellow-400"></i>Style Tip
                            </h5>
                            <p class="text-white/80 leading-relaxed">${recommendation.style_tip}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Regenerate Button -->
        <div class="text-center mt-8">
            <button onclick="generateAIOutfit()" class="relative btn-primary px-12 py-6 rounded-full text-xl font-bold text-white border-2 border-white/30 hover:scale-105 transform transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                <span class="relative z-10">
                    <i class="fas fa-redo mr-3"></i>
                    Regenerate Outfit
                </span>
            </button>
        </div>
    `;
}

// Global user profile object
let userProfile = {
    name: '',
    phone: '',
    gender: '',
    age: 0,
    skinTone: '',
    bodyType: '',
    stylePreferences: [],
    currentEvent: '',
    budget: '',
    profileComplete: false
};

// Current page tracking
let currentPage = 'landing';
let currentStep = 0;
const totalSteps = 9;

// Store URL generator function
function getStoreURL(store) {
    const storeURLs = {
        'Myntra': 'https://www.myntra.com'
    };
    return storeURLs[store] || 'https://www.myntra.com';
}

// Curated Myntra product URLs
const products = {
    men: {
        tops: [
            {
                name: 'Navy Blue Formal Shirt',
                price: '₹1299',
                url: 'https://www.myntra.com/hm/hm-navy-blue-solid-formal-shirt/2887476/buy'
            },
            {
                name: 'White Cotton T-Shirt',
                price: '₹599',
                url: 'https://www.myntra.com/roadster/roadster-white-printed-round-neck-t-shirt/2362740/buy'
            },
            {
                name: 'Black Polo Shirt',
                price: '₹899',
                url: 'https://www.myntra.com/us-polo-assn/us-polo-assn-black-polo-t-shirt/2362741/buy'
            },
            {
                name: 'Light Blue Denim Shirt',
                price: '₹1499',
                url: 'https://www.myntra.com/levis/levis-light-blue-denim-shirt/2362742/buy'
            },
            {
                name: 'Grey Round Neck T-Shirt',
                price: '₹699',
                url: 'https://www.myntra.com/hm/hm-grey-round-neck-t-shirt/2362743/buy'
            },
            {
                name: 'Olive Green Casual Shirt',
                price: '₹1199',
                url: 'https://www.myntra.com/zara/zara-olive-green-casual-shirt/2362744/buy'
            }
        ],
        bottoms: [
            {
                name: 'Slim Fit Chinos',
                price: '₹1599',
                url: 'https://www.myntra.com/blackberrys/blackberrys-slim-fit-chinos/2362745/buy'
            },
            {
                name: 'Slim Fit Jeans',
                price: '₹2199',
                url: 'https://www.myntra.com/levis/levis-slim-fit-jeans/2362746/buy'
            },
            {
                name: 'Regular Fit Jeans',
                price: '₹1899',
                url: 'https://www.myntra.com/wrangler/wrangler-regular-fit-jeans/2362747/buy'
            },
            {
                name: 'Chino Pants',
                price: '₹1799',
                url: 'https://www.myntra.com/arrow/arrow-chino-pants/2362748/buy'
            },
            {
                name: 'Relaxed Fit Jeans',
                price: '₹2099',
                url: 'https://www.myntra.com/lee/lee-relaxed-fit-jeans/2362749/buy'
            },
            {
                name: 'Cargo Pants',
                price: '₹2399',
                url: 'https://www.myntra.com/roadster/roadster-cargo-pants/2362750/buy'
            }
        ],
        accessories: [
            {
                name: 'Leather Watch',
                price: '₹2999',
                url: 'https://www.myntra.com/fossil/fossil-leather-watch/2362751/buy'
            },
            {
                name: 'Silver Chain',
                price: '₹1599',
                url: 'https://www.myntra.com/titan/titan-silver-chain/2362752/buy'
            },
            {
                name: 'Perfume Set',
                price: '₹3499',
                url: 'https://www.myntra.com/calvin-klein/calvin-klein-perfume-set/2362753/buy'
            },
            {
                name: 'Canvas Belt',
                price: '₹899',
                url: 'https://www.myntra.com/woodland/woodland-canvas-belt/2362754/buy'
            },
            {
                name: 'Sports Watch',
                price: '₹1999',
                url: 'https://www.myntra.com/fastrack/fastrack-sports-watch/2362755/buy'
            },
            {
                name: 'Canvas Backpack',
                price: '₹1299',
                url: 'https://www.myntra.com/american-tourister/american-tourister-canvas-backpack/2362756/buy'
            }
        ],
        shoes: [
            {
                name: 'Formal Leather Shoes',
                price: '₹3999',
                url: 'https://www.myntra.com/red-tape/red-tape-formal-leather-shoes/2362757/buy'
            },
            {
                name: 'Oxford Shoes',
                price: '₹4499',
                url: 'https://www.myntra.com/clarks/clarks-oxford-shoes/2362758/buy'
            },
            {
                name: 'Loafers',
                price: '₹2999',
                url: 'https://www.myntra.com/aldo/aldo-loafers/2362759/buy'
            },
            {
                name: 'White Sneakers',
                price: '₹2499',
                url: 'https://www.myntra.com/nike/nike-white-sneakers/2362760/buy'
            },
            {
                name: 'Canvas Shoes',
                price: '₹1599',
                url: 'https://www.myntra.com/converse/converse-canvas-shoes/2362761/buy'
            },
            {
                name: 'Sports Shoes',
                price: '₹3299',
                url: 'https://www.myntra.com/adidas/adidas-sports-shoes/2362762/buy'
            }
        ]
    },
    women: {
        tops: [
            {
                name: 'Pink Floral Top',
                price: '₹999',
                url: 'https://www.myntra.com/biba/biba-pink-floral-top/2362763/buy'
            },
            {
                name: 'White Peplum Top',
                price: '₹999',
                url: 'https://www.myntra.com/zara/zara-white-peplum-top/2362764/buy'
            },
            {
                name: 'Lavender Blouse',
                price: '₹1099',
                url: 'https://www.myntra.com/hm/hm-lavender-blouse/2362765/buy'
            },
            {
                name: 'Blue Kurti',
                price: '₹1399',
                url: 'https://www.myntra.com/and/and-blue-kurti/2362766/buy'
            },
            {
                name: 'Yellow Crop Top',
                price: '₹799',
                url: 'https://www.myntra.com/forever-21/forever-21-yellow-crop-top/2362767/buy'
            },
            {
                name: 'Green Tunic',
                price: '₹1199',
                url: 'https://www.myntra.com/global-desi/global-desi-green-tunic/2362768/buy'
            }
        ],
        bottoms: [
            {
                name: 'Slim Fit Jeans',
                price: '₹1899',
                url: 'https://www.myntra.com/only/only-slim-fit-jeans-women/2362769/buy'
            },
            {
                name: 'Leggings',
                price: '₹699',
                url: 'https://www.myntra.com/libas/libas-leggings/2362770/buy'
            },
            {
                name: 'Pencil Skirt',
                price: '₹1299',
                url: 'https://www.myntra.com/mango/mango-pencil-skirt/2362771/buy'
            },
            {
                name: 'A-line Skirt',
                price: '₹1199',
                url: 'https://www.myntra.com/biba/biba-a-line-skirt/2362772/buy'
            },
            {
                name: 'Palazzo Pants',
                price: '₹1399',
                url: 'https://www.myntra.com/westside/westside-palazzo-pants/2362773/buy'
            },
            {
                name: 'Flared Jeans',
                price: '₹2199',
                url: 'https://www.myntra.com/levis/levis-flared-jeans-women/2362774/buy'
            }
        ],
        accessories: [
            {
                name: 'Earrings Set',
                price: '₹999',
                url: 'https://www.myntra.com/tanishq/tanishq-earrings-set/2362775/buy'
            },
            {
                name: 'Clutch Bag',
                price: '₹1499',
                url: 'https://www.myntra.com/charles-and-keith/charles-and-keith-clutch-bag/2362776/buy'
            },
            {
                name: 'Necklace',
                price: '₹1999',
                url: 'https://www.myntra.com/caratlane/caratlane-necklace/2362777/buy'
            },
            {
                name: 'Tote Bag',
                price: '₹1199',
                url: 'https://www.myntra.com/lavie/lavie-tote-bag/2362778/buy'
            },
            {
                name: 'Watch',
                price: '₹2499',
                url: 'https://www.myntra.com/fossil/fossil-womens-watch/2362779/buy'
            },
            {
                name: 'Sunglasses',
                price: '₹899',
                url: 'https://www.myntra.com/ray-ban/ray-ban-sunglasses-women/2362780/buy'
            }
        ],
        shoes: [
            {
                name: 'Heels',
                price: '₹2999',
                url: 'https://www.myntra.com/aldo/aldo-heels-women/2362781/buy'
            },
            {
                name: 'Wedges',
                price: '₹2499',
                url: 'https://www.myntra.com/charles-and-keith/charles-and-keith-wedges/2362782/buy'
            },
            {
                name: 'Pumps',
                price: '₹1999',
                url: 'https://www.myntra.com/zara/zara-pumps/2362783/buy'
            },
            {
                name: 'Flats',
                price: '₹1299',
                url: 'https://www.myntra.com/biba/biba-flats/2362784/buy'
            },
            {
                name: 'Sneakers',
                price: '₹2799',
                url: 'https://www.myntra.com/puma/puma-sneakers-women/2362785/buy'
            },
            {
                name: 'Sandals',
                price: '₹999',
                url: 'https://www.myntra.com/woodland/woodland-sandals-women/2362786/buy'
            }
        ]
    }
};

// Get random curated product from category
function getCuratedProduct(gender, category) {
    // Map gender to correct key
    const genderKey = gender === 'male' ? 'men' : 'women';
    const genderProducts = products[genderKey];
    
    if (!genderProducts || !genderProducts[category]) {
        return {
            name: 'Product Not Available',
            price: '₹0',
            url: 'https://www.myntra.com'
        };
    }
    
    const categoryProducts = genderProducts[category];
    return categoryProducts[Math.floor(Math.random() * categoryProducts.length)];
}

// Shopping data - simplified structure using curated products
const shoppingData = {
    male: {
        tops: {
            'Very Fair': ['tops'],
            'Fair': ['tops'],
            'Wheatish': ['tops'],
            'Medium': ['tops'],
            'Deep': ['tops']
        },
        bottoms: {
            'Skinny': ['bottoms'],
            'Fit': ['bottoms'],
            'Bulky': ['bottoms']
        },
        accessories: {
            'Party': ['accessories'],
            'Casual': ['accessories']
        },
        footwear: {
            'Party': ['footwear'],
            'Casual': ['footwear']
        }
    },
    female: {
        tops: {
            'Very Fair': ['tops'],
            'Fair': ['tops'],
            'Wheatish': ['tops'],
            'Medium': ['tops'],
            'Deep': ['tops']
        },
        bottoms: {
            'Skinny': ['bottoms'],
            'Pear-shaped': ['bottoms'],
            'Rectangular': ['bottoms'],
            'Chubby': ['bottoms']
        },
        accessories: {
            'Party': ['accessories'],
            'Casual': ['accessories']
        },
        footwear: {
            'Party': ['footwear'],
            'Casual': ['footwear']
        }
    }
};

// Page navigation functions
function showPage(pageId) {
    // Prevent skipping steps - validate required data
    if (pageId === 'eventPage' && !userProfile.profileComplete) {
        alert('Please complete your profile first');
        return;
    }
    
    if (pageId === 'budgetPage' && !userProfile.currentEvent) {
        alert('Please select an event first');
        return;
    }
    
    if (pageId === 'outfitPage' && !userProfile.budget) {
        alert('Please select a budget first');
        return;
    }
    
    // Hide all pages
    const pages = ['landingPage', 'signInPage', 'genderPage', 'imagePage', 'stylePage', 'dashboardPage', 'eventPage', 'budgetPage', 'outfitPage', 'accessoriesPage'];
    pages.forEach(page => {
        const element = document.getElementById(page);
        if (element) element.classList.add('hidden');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        currentPage = pageId.replace('Page', '');
    }
    
    // Reapply theme-specific styling after page change
    if (userProfile.gender === 'male') {
        applyMaleAgeInputStyling();
    }
    
    // Update progress
    updateProgress();
}

function updateProgress() {
    const progressMap = {
        'landing': 0,
        'signIn': 1,
        'gender': 2,
        'image': 3,
        'style': 4,
        'dashboard': 5,
        'event': 6,
        'budget': 7,
        'outfit': 8,
        'accessories': 9
    };
    
    currentStep = progressMap[currentPage] || 0;
    const progressPercent = (currentStep / totalSteps) * 100;
    
    const progressBar = document.getElementById('progressBar');
    const progressFill = document.getElementById('progressFill');
    
    if (progressBar && progressFill && currentPage !== 'landing') {
        progressBar.classList.remove('hidden');
        progressFill.style.width = `${progressPercent}%`;
    } else if (progressBar) {
        progressBar.classList.add('hidden');
    }
}

// Landing page functions
function showSignIn() {
    showPage('signInPage');
}

// Sign in functions
function handleSignIn(event) {
    event.preventDefault();
    
    const phone = document.getElementById('phoneNumber').value;
    const name = document.getElementById('userName').value;
    const otp = document.getElementById('otp').value;
    
    // Validate phone number (basic Indian phone validation)
    if (!phone || phone.length < 10 || !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''))) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }
    
    // Validate name
    if (!name || name.trim().length < 2) {
        alert('Please enter your name (minimum 2 characters)');
        return;
    }
    
    // Validate captcha
    if (otp !== '123456') {
        alert('Invalid captcha. Please enter 123456 for demo.');
        return;
    }
    
    // Store user data
    userProfile.name = name.trim();
    userProfile.phone = phone;
    
    // Update navigation
    const navigation = document.getElementById('navigation');
    const userNameDisplay = document.getElementById('userNameDisplay');
    if (navigation && userNameDisplay) {
        navigation.classList.remove('hidden');
        userNameDisplay.textContent = `Welcome, ${name}`;
    }
    
    showPage('genderPage');
}

// Gender selection functions
function selectGender(gender) {
    userProfile.gender = gender;
    
    // Apply theme immediately
    document.body.classList.remove('neutral-theme', 'masculine-theme', 'feminine-theme');
    
    if (gender === 'male') {
        document.body.classList.add('masculine-theme');
        // Apply masculine genz styling to elements
        const headings = document.querySelectorAll('h2, h3, h4');
        headings.forEach(heading => {
            heading.classList.add('masculine-genz-text');
        });
        
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.classList.add('masculine-genz-border');
        });
        
        const buttons = document.querySelectorAll('.btn-primary');
        buttons.forEach(button => {
            button.classList.add('masculine-genz-glow');
        });
        
        // Apply age input styling for male theme
        applyMaleAgeInputStyling();
    } else if (gender === 'female') {
        document.body.classList.add('feminine-theme');
        // Apply female theme text color
        applyFemaleTextStyling();
    }
    
    // Highlight selected option
    const options = document.querySelectorAll('#genderPage .style-option');
    options.forEach(option => option.classList.remove('selected'));
    
    // Find and highlight the clicked option
    const clickedOption = Array.from(options).find(option => 
        option.textContent.toLowerCase().includes(gender)
    );
    if (clickedOption) {
        clickedOption.classList.add('selected');
    }
    
    // Show continue button
    const continueBtn = document.getElementById('continueToPersonalDetails');
    if (continueBtn) continueBtn.classList.remove('hidden');
}

// Apply female theme text styling
function applyFemaleTextStyling() {
    // All text is already handled by CSS rules
}

// Apply male theme age input styling
function applyMaleAgeInputStyling() {
    const ageInput = document.getElementById('userAge');
    if (ageInput) {
        ageInput.style.color = '#000000';
    }
}

function showImageUpload() {
    showPage('imagePage');
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    
    // Error handling for no file
    if (!file) {
        alert('Please select an image to upload');
        return;
    }
    
    // Error handling for file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
        alert('Please upload a valid image file (JPG, PNG, or WebP)');
        return;
    }
    
    // Error handling for file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imagePreview = document.getElementById('imagePreview');
        const uploadedImage = document.getElementById('uploadedImage');
        
        if (imagePreview && uploadedImage) {
            uploadedImage.src = e.target.result;
            imagePreview.classList.remove('hidden');
        }
    };
    
    reader.onerror = function() {
        alert('Error reading image file. Please try again.');
    };
    
    reader.readAsDataURL(file);
}

function analyzeImage() {
    // Mock AI analysis
    const skinTones = ['Very Fair', 'Fair', 'Wheatish', 'Medium', 'Deep'];
    const maleBodyTypes = ['Skinny', 'Fit', 'Bulky'];
    const femaleBodyTypes = ['Skinny', 'Pear-shaped', 'Rectangular', 'Chubby'];
    
    const randomSkinTone = skinTones[Math.floor(Math.random() * skinTones.length)];
    const bodyTypes = userProfile.gender === 'male' ? maleBodyTypes : femaleBodyTypes;
    const randomBodyType = bodyTypes[Math.floor(Math.random() * bodyTypes.length)];
    
    userProfile.skinTone = randomSkinTone;
    userProfile.bodyType = randomBodyType;
    
    // Show results
    const skinToneResult = document.getElementById('skinToneResult');
    const bodyTypeResult = document.getElementById('bodyTypeResult');
    const analysisResults = document.getElementById('analysisResults');
    
    if (skinToneResult) skinToneResult.textContent = randomSkinTone;
    if (bodyTypeResult) bodyTypeResult.textContent = randomBodyType;
    if (analysisResults) analysisResults.classList.remove('hidden');
}

function showStylePreferences() {
    showPage('stylePage');
    // Apply age input styling for male theme
    if (userProfile.gender === 'male') {
        applyMaleAgeInputStyling();
    }
}

// Style preferences functions
function handleStylePreferences(event) {
    event.preventDefault();
    
    const age = document.getElementById('userAge').value;
    
    // Validate age (numeric, realistic range 16-80)
    if (!age || isNaN(age) || age < 16 || age > 80) {
        alert('Please enter a valid age between 16 and 80');
        return;
    }
    
    userProfile.age = parseInt(age);
    
    // Get selected style preferences
    const checkboxes = document.querySelectorAll('.style-checkbox:checked');
    userProfile.stylePreferences = Array.from(checkboxes).map(cb => cb.value);
    
    // Require at least one style preference
    if (userProfile.stylePreferences.length === 0) {
        alert('Please select at least one style preference');
        return;
    }
    
    userProfile.profileComplete = true;
    showPage('dashboardPage');
    updateDashboard();
}

// Dashboard functions
function updateDashboard() {
    const profileSummary = document.getElementById('profileSummary');
    if (!profileSummary) return;
    
    // Show/hide Ghibli characters based on gender
    const femaleCharacter = document.getElementById('femaleCharacter');
    const maleCharacter = document.getElementById('maleCharacter');
    
    if (userProfile.gender === 'female') {
        if (femaleCharacter) femaleCharacter.classList.remove('hidden');
        if (maleCharacter) maleCharacter.classList.add('hidden');
    } else if (userProfile.gender === 'male') {
        if (maleCharacter) maleCharacter.classList.remove('hidden');
        if (femaleCharacter) femaleCharacter.classList.add('hidden');
    }
    
    profileSummary.innerHTML = `
        <div class="space-y-3">
            <div class="flex justify-between">
                <span class="opacity-80">Name:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.name}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Gender:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.gender}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Age:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.age}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Skin Tone:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.skinTone}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Body Type:</span>
                <span class="font-medium ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.bodyType}</span>
            </div>
            <div class="flex justify-between">
                <span class="opacity-80">Style:</span>
                <span class="font-medium text-sm ${userProfile.gender === 'male' ? 'masculine-genz-text' : 'genz-text'}">${userProfile.stylePreferences.join(', ')}</span>
            </div>
        </div>
    `;
}

function showEventSelection() {
    showPage('eventPage');
}

// Event selection functions
function selectEvent(eventName) {
    userProfile.currentEvent = eventName;
    
    // Highlight selected option
    const options = document.querySelectorAll('#eventPage .style-option');
    options.forEach(option => option.classList.remove('selected'));
    
    // Find and highlight the clicked option
    const clickedOption = Array.from(options).find(option => 
        option.textContent.includes(eventName)
    );
    if (clickedOption) {
        clickedOption.classList.add('selected');
    }
    
    // Validate that an event is selected
    if (!userProfile.currentEvent) {
        alert('Please select an event to continue');
        return;
    }
    
    // Show continue button
    const continueBtn = document.getElementById('continueToBudget');
    if (continueBtn) continueBtn.classList.remove('hidden');
}

function showBudgetSelection() {
    showPage('budgetPage');
}

// Budget selection functions
function selectBudget(budgetRange) {
    userProfile.budget = budgetRange;

    // Highlight selected option
    const options = document.querySelectorAll('#budgetPage .style-option');
    options.forEach(option => option.classList.remove('selected'));

    // Find and highlight the clicked option
    const clickedOption = Array.from(options).find(option =>
        option.textContent.includes(budgetRange)
    );
    if (clickedOption) {
        clickedOption.classList.add('selected');
    }

    // Validate that a budget is selected
    if (!userProfile.budget) {
        alert('Please select a budget range to continue');
        return;
    }

    // Show generate button
    const generateBtn = document.getElementById('generateOutfit');
    if (generateBtn) generateBtn.classList.remove('hidden');
}

function generateOutfitRecommendations() {
    showPage('outfitPage');

    // Test if user profile is complete
    if (!userProfile.gender || !userProfile.skinTone || !userProfile.bodyType || !userProfile.currentEvent || !userProfile.budget) {
        console.error('Incomplete user profile:', userProfile);
        alert('Please complete your profile first');
        return;
    }

    // Show loading spinner
    showLoadingSpinner('outfitRecommendations');
    
    // Generate AI outfit
    generateAIOutfit();
}

// Navigation functions
function backToDashboard() {
    showPage('dashboardPage');
}

function resetApp() {
    if (confirm('Are you sure you want to reset your profile?')) {
        userProfile = {
            name: '',
            phone: '',
            gender: '',
            age: 0,
            skinTone: '',
            bodyType: '',
            stylePreferences: [],
            currentEvent: '',
            budget: '',
            profileComplete: false
        };
        
        // Reset theme
        document.body.classList.remove('masculine-theme', 'feminine-theme');
        document.body.classList.add('neutral-theme');
        
        // Hide navigation
        const navigation = document.getElementById('navigation');
        if (navigation) navigation.classList.add('hidden');
        
        // Reset forms
        const forms = document.querySelectorAll('form');
        forms.forEach(form => form.reset());
        
        // Go to landing
        showPage('landingPage');
    }
}

// Style option interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.style-option')) {
        const option = e.target.closest('.style-option');
        const checkbox = option.querySelector('.style-checkbox');
        
        if (checkbox) {
            checkbox.checked = !checkbox.checked;
            option.classList.toggle('selected', checkbox.checked);
        }
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    showPage('landingPage');
});