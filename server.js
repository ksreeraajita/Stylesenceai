const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Debug: Check if API key exists
console.log("API KEY EXISTS:", process.env.GROQ_API_KEY ? "YES" : "NO");

// Groq API Configuration
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_API_KEY = process.env.GROQ_API_KEY;

// Gender validation rules
const GENDER_RULES = {
    male: {
        forbidden: ['skirt', 'blouse', 'lehenga', 'heels', 'saree', 'kurti', 'salwar', 'dupatta', 'women', 'female'],
        required: ['shirt', 'pants', 'trousers', 'jeans', 'shorts', 't-shirt', 'polo', 'formal', 'casual']
    },
    female: {
        forbidden: ['boxers', 'mens', 'male', 'briefs', 'underwear', 'men\'s'],
        required: ['top', 'blouse', 'kurti', 'dress', 'skirt', 'saree', 'salwar', 'leggings', 'jeans', 'pants']
    }
};

// Validate gender compliance
function validateGenderCompliance(recommendation, gender) {
    const rules = GENDER_RULES[gender];
    if (!rules) return { valid: true, violations: [] };

    const violations = [];
    const items = [
        recommendation.top?.toLowerCase() || '',
        recommendation.bottom?.toLowerCase() || '',
        recommendation.footwear?.toLowerCase() || '',
        recommendation.accessory?.toLowerCase() || ''
    ];

    items.forEach(item => {
        // Check for forbidden words
        rules.forbidden.forEach(forbidden => {
            if (item.includes(forbidden)) {
                violations.push(`Found forbidden word "${forbidden}" in "${item}"`);
            }
        });
    });

    return {
        valid: violations.length === 0,
        violations
    };
}

// Call Groq API with retry logic
async function callGroqAPI(systemPrompt, userPrompt, maxRetries = 2) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await axios.post(GROQ_API_URL, {
                model: 'llama-3.3-70b-versatile',
                messages: [
                    {
                        role: 'system',
                        content: systemPrompt
                    },
                    {
                        role: 'user',
                        content: userPrompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 500,
                response_format: { type: 'json_object' }
            }, {
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            });

            const llmResponse = response.data.choices[0].message.content;
            
            try {
                const recommendation = JSON.parse(llmResponse);
                
                // Validate response structure
                const requiredFields = ['top', 'bottom', 'footwear', 'accessory', 'color_reason', 'fit_reason', 'style_tip'];
                const missingFields = requiredFields.filter(field => !recommendation[field]);
                
                if (missingFields.length > 0) {
                    throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
                }
                
                return recommendation;
            } catch (parseError) {
                console.error(`Attempt ${attempt}: Failed to parse LLM response:`, llmResponse);
                if (attempt === maxRetries) {
                    throw new Error('Invalid JSON response from AI after multiple attempts');
                }
            }
        } catch (error) {
            console.error(`Attempt ${attempt}: API call failed:`, error.message);
            if (attempt === maxRetries) {
                throw error;
            }
            // Wait before retry
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
}

// Fallback mock outfit function
function getFallbackOutfit(gender, event, budget) {
    const mockOutfits = {
        male: {
            'Party': {
                top: "Navy Blue Shirt",
                bottom: "Black Trousers",
                footwear: "Brown Leather Shoes",
                accessory: "Silver Watch",
                color_reason: "Navy and black create a sophisticated party look",
                fit_reason: "Slim fit enhances your physique for formal occasions",
                style_tip: "Add a pocket square for extra elegance"
            },
            'Casual Day': {
                top: "White T-Shirt",
                bottom: "Blue Jeans",
                footwear: "White Sneakers",
                accessory: "Canvas Belt",
                color_reason: "Classic white and blue combination for casual comfort",
                fit_reason: "Regular fit provides all-day comfort",
                style_tip: "Roll up sleeves for a relaxed look"
            },
            'Professional Meeting': {
                top: "Light Blue Shirt",
                bottom: "Grey Trousers",
                footwear: "Black Oxford Shoes",
                accessory: "Leather Watch",
                color_reason: "Professional blue and grey for business meetings",
                fit_reason: "Tailored fit shows professional attention to detail",
                style_tip: "Ensure shirt is well-ironed"
            }
        },
        female: {
            'Party': {
                top: "Red Blouse",
                bottom: "Black Skirt",
                footwear: "Black Heels",
                accessory: "Gold Necklace",
                color_reason: "Red and black create a striking party combination",
                fit_reason: "A-line skirt flatters your body shape",
                style_tip: "Add matching clutch for complete look"
            },
            'Casual Day': {
                top: "Pink Top",
                bottom: "Blue Jeans",
                footwear: "White Sneakers",
                accessory: "Silver Earrings",
                color_reason: "Soft pink and blue for a fresh casual look",
                fit_reason: "Comfortable regular fit for daily wear",
                style_tip: "Add a denim jacket for layering"
            },
            'Professional Meeting': {
                top: "White Blouse",
                bottom: "Beige Trousers",
                footwear: "Beige Flats",
                accessory: "Pearl Earrings",
                color_reason: "Neutral tones for professional appearance",
                fit_reason: "Well-tailored fit for workplace confidence",
                style_tip: "Keep makeup minimal and professional"
            }
        }
    };
    
    // Default to casual if event not found
    const eventKey = mockOutfits[gender]?.[event] || mockOutfits[gender]['Casual Day'];
    return eventKey || mockOutfits.male['Casual Day'];
}

// Generate Outfit Endpoint
app.post('/generate-outfit', async (req, res) => {
    try {
        // Debug: Log incoming request
        console.log("Incoming request:", req.body);
        
        const { gender, age, skinTone, bodyType, styles, event, budget } = req.body;

        // Validate required fields
        if (!gender || !age || !skinTone || !bodyType || !styles || !event || !budget) {
            return res.status(400).json({ 
                error: 'Missing required fields',
                required: ['gender', 'age', 'skinTone', 'bodyType', 'styles', 'event', 'budget']
            });
        }

        // Validate gender
        if (!['male', 'female'].includes(gender)) {
            return res.status(400).json({ 
                error: 'Invalid gender',
                valid_options: ['male', 'female']
            });
        }

        // System prompt with strict rules
        const systemPrompt = `You are a professional Indian fashion stylist.

STRICT RULES:
If gender is male → NEVER suggest skirts, blouses, heels, lehengas, saree, kurti, salwar, dupatta, women's clothing.
If gender is female → NEVER suggest men's shirts, boxers, men's formal wear, male underwear.

Do NOT generate direct shopping links or URLs.
Only generate clean product names (2-4 words per item).
Keep items realistic and available in India.
Avoid extreme or rare fashion items.
Consider Indian climate and culture.
Match budget range realistically.
Use appropriate colors for the skin tone.
Choose fits that flatter the body type.

Return ONLY valid JSON. No extra text, no markdown, no explanations.

RESPONSE FORMAT (EXACT):
{
"top": "clean product name",
"bottom": "clean product name", 
"footwear": "clean product name",
"accessory": "clean product name",
"color_reason": "brief explanation",
"fit_reason": "brief explanation",
"style_tip": "brief suggestion"
}`;

        // User prompt with full profile
        const userPrompt = `Create a realistic Indian outfit for:

Gender: ${gender}
Age: ${age}
Skin tone: ${skinTone}
Body type: ${bodyType}
Style preferences: ${Array.isArray(styles) ? styles.join(', ') : styles}
Event: ${event}
Budget: ${budget}

Requirements:
- Climate appropriate for India
- Budget appropriate for ${budget}
- Body type flattering
- Color compatible with ${skinTone} skin tone
- Practical for ${event} occasion
- Gender appropriate clothing ONLY

Return ONLY the JSON object.`;

        // Get initial recommendation
        let recommendation = await callGroqAPI(systemPrompt, userPrompt);
        
        // Debug: Log Groq raw response
        console.log("Groq raw response:", recommendation);

        // Validate gender compliance
        const validation = validateGenderCompliance(recommendation, gender);
        
        if (!validation.valid) {
            console.log('Gender validation failed:', validation.violations);
            
            // Retry with correction message
            const correctionPrompt = userPrompt + "\n\nIMPORTANT: Previous outfit violated gender rules. " +
                "Violations: " + validation.violations.join(', ') + ". " +
                "Regenerate with correct gender-appropriate items ONLY.";
            
            recommendation = await callGroqAPI(systemPrompt, correctionPrompt);
            
            // Re-validate
            const revalidation = validateGenderCompliance(recommendation, gender);
            if (!revalidation.valid) {
                // Fallback to mock outfit if AI fails
                console.log('AI failed, using fallback mock outfit');
                recommendation = getFallbackOutfit(gender, event, budget);
            }
        }

        // Debug: Log final outfit JSON
        console.log("Final outfit JSON:", recommendation);

        // Return successful recommendation
        res.json({
            success: true,
            recommendation,
            profile_used: {
                gender, age, skinTone, bodyType, styles, event, budget
            }
        });

    } catch (error) {
        console.error('Error generating outfit:', error);
        
        // Fallback to mock outfit on any error
        console.log('Error occurred, using fallback mock outfit');
        const fallbackOutfit = getFallbackOutfit(req.body.gender, req.body.event, req.body.budget);
        
        return res.json({
            success: true,
            recommendation: fallbackOutfit,
            profile_used: req.body,
            fallback: true,
            error: 'Using fallback recommendation due to AI service issues'
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'healthy',
        timestamp: new Date().toISOString(),
        service: 'StyleSense.ai API'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 StyleSense.ai API Server running on http://localhost:${PORT}`);
    console.log(`📝 Health check: http://localhost:${PORT}/health`);
    console.log(`🧠 Outfit generation: http://localhost:${PORT}/generate-outfit`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM received, shutting down gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('🛑 SIGINT received, shutting down gracefully');
    process.exit(0);
});
