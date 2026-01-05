// analyzer.js - Food analysis engine
// This module contains the rule-based analysis logic for different foods

function generateAnalysis(input) {
    const lowerInput = input.toLowerCase();
    
    let analysis = {
        whatMatters: [],
        whyItMatters: '',
        isItOkay: [],
        decisionHelp: '',
        confidence: 'Medium',
        product: input,
        hasImage: false
    };

    // MAGGI / INSTANT NOODLES
    if (lowerInput.includes('maggi') || lowerInput.includes('instant noodle') || lowerInput.includes('ramen')) {
        analysis.whatMatters = [
            'Sodium (salt) — very high, can be 50-70% of daily limit in one packet',
            'Refined carbs — quick energy but no fiber or lasting nutrition'
        ];
        analysis.whyItMatters = 'High salt can raise blood pressure over time if eaten regularly. Instant noodles are mostly simple carbs with little protein or fiber, so they fill you up quickly but leave you hungry soon after.';
        analysis.isItOkay = ['⚠️ Not ideal daily', '✅ Okay as occasional snack'];
        analysis.decisionHelp = 'Good for busy moments or when you have nothing else. If you eat this more than 2-3 times a week, try adding vegetables or an egg to make it more balanced.';
        analysis.confidence = 'High';
    }
    
    // COKE / SODA / SOFT DRINKS
    else if (lowerInput.includes('coke') || lowerInput.includes('pepsi') || lowerInput.includes('fanta') || lowerInput.includes('soft drink') || lowerInput.includes('soda')) {
        analysis.whatMatters = [
            'Added sugar — one can has 35-40g, which is more than a full day\'s recommended amount',
            'Caffeine — can keep you awake or cause crashes'
        ];
        analysis.whyItMatters = 'Sugar gives a quick energy spike but leads to energy crash. Too much sugar, especially from drinks, increases risk of weight gain and dental problems.';
        analysis.isItOkay = ['⚠️ Not ideal daily', '✅ Okay once in a while'];
        analysis.decisionHelp = 'Occasional treat is fine. If you drink soda regularly, switch to water, tea, or unsweetened drinks most days.';
        analysis.confidence = 'High';
    }

    // CHIPS / DORITOS / CHEETOS
    else if (lowerInput.includes('chips') || lowerInput.includes('doritos') || lowerInput.includes('cheetos') || lowerInput.includes('potato chip')) {
        analysis.whatMatters = [
            'Sodium — very high per serving, contributes to daily limit quickly',
            'Trans fats or seed oils — provide calories but little nutrition'
        ];
        analysis.whyItMatters = 'Salty snacks are tasty but high in salt and low in nutrients. They\'re calorie-dense, so it\'s easy to eat more than you planned.';
        analysis.isItOkay = ['⚠️ Not ideal daily', '✅ Okay for occasional snacking'];
        analysis.decisionHelp = 'Good for a party or weekend treat. For everyday snacking, nuts, fruit, or yogurt are better choices.';
        analysis.confidence = 'High';
    }

    // CHOCOLATE / CANDY
    else if (lowerInput.includes('chocolate') || lowerInput.includes('candy') || lowerInput.includes('sweets') || lowerInput.includes('dessert')) {
        analysis.whatMatters = [
            'Added sugar — typically 15-25g per serving, spikes blood sugar quickly',
            'Saturated fat — provides energy but too much can raise cholesterol'
        ];
        analysis.whyItMatters = 'Sugar gives quick pleasure but leads to energy crashes and tooth decay over time. Chocolate can also have caffeine.';
        analysis.isItOkay = ['⚠️ Not ideal daily', '✅ Okay as occasional treat'];
        analysis.decisionHelp = 'Perfect for celebrating or as a small daily treat (like one square of dark chocolate). If you crave sweets often, fruit or dark chocolate (70%+ cocoa) are better options.';
        analysis.confidence = 'High';
    }

    // BREAD / REFINED CARBS
    else if (lowerInput.includes('bread') || lowerInput.includes('white bread') || lowerInput.includes('refined')) {
        analysis.whatMatters = [
            'Refined carbs — breaks down quickly into sugar, no lasting energy',
            'Low fiber — doesn\'t help digestion or keep you full'
        ];
        analysis.whyItMatters = 'White bread is processed, so your body digests it fast. You get energy quickly but feel hungry again soon. Whole grain bread is much better.';
        analysis.isItOkay = ['⚠️ Not ideal as main choice', '✅ Okay sometimes'];
        analysis.decisionHelp = 'If you like bread, switch to whole wheat or multigrain when possible. They keep you full longer and have more nutrition.';
        analysis.confidence = 'Medium';
    }

    // YOGURT
    else if (lowerInput.includes('yogurt') || lowerInput.includes('curd')) {
        analysis.whatMatters = [
            'Protein — good for muscles and keeping full',
            'Probiotics — helpful bacteria for digestion (if live cultures present)'
        ];
        analysis.whyItMatters = 'Yogurt is one of the better snack choices. Protein helps build muscle, and natural bacteria in yogurt support gut health.';
        analysis.isItOkay = ['✅ Okay daily', '✅ Good regular choice'];
        analysis.decisionHelp = 'Great choice. Pick plain yogurt and add fruit if you want sweetness. Flavored yogurts often have as much sugar as dessert.';
        analysis.confidence = 'High';
    }

    // HONEY
    else if (lowerInput.includes('honey')) {
        analysis.whatMatters = [
            'Natural sugar — still sugar, raises blood glucose like any sweetener',
            'Trace minerals — small amounts of antioxidants'
        ];
        analysis.whyItMatters = 'Honey is natural, but it\'s still mostly sugar. Your body processes it similarly to regular sugar. The health benefits are very small.';
        analysis.isItOkay = ['⚠️ Not ideal daily', '✅ Okay in small amounts'];
        analysis.decisionHelp = 'Use sparingly as a sweetener. A teaspoon in tea is fine, but don\'t assume honey is healthier than sugar—your body treats them similarly.';
        analysis.confidence = 'High';
    }

    // ORANGE JUICE
    else if (lowerInput.includes('juice') || lowerInput.includes('orange juice')) {
        analysis.whatMatters = [
            'Natural sugar — fruit juice has as much sugar as soda without the fiber of whole fruit',
            'No fiber — juice removed the pulp, so you lose satiety and digestion benefits'
        ];
        analysis.whyItMatters = 'Even fresh juice is concentrated sugar without fiber. Your body absorbs it fast, spiking blood sugar just like soda. Whole fruit is always better.';
        analysis.isItOkay = ['⚠️ Not ideal daily', '✅ Okay occasionally'];
        analysis.decisionHelp = 'Eat whole fruit instead—orange slices, apple, banana. Same nutrients, but fiber keeps you full and slows sugar absorption.';
        analysis.confidence = 'High';
    }

    // BUTTER / GHEE
    else if (lowerInput.includes('butter') || lowerInput.includes('ghee')) {
        analysis.whatMatters = [
            'Saturated fat — high amount, adds calories quickly',
            'No harmful ingredients — butter is just cream, so it\'s relatively simple'
        ];
        analysis.whyItMatters = 'Butter and ghee are pure fat, so a little goes a long way. They taste great but are calorie-dense. Saturated fat is okay in small amounts, not ideal as main fat source.';
        analysis.isItOkay = ['⚠️ Limit quantity', '✅ Okay in moderation'];
        analysis.decisionHelp = 'Use sparingly—a teaspoon for cooking or toast is fine. For daily cooking, try using less butter or mix with oil.';
        analysis.confidence = 'Medium';
    }

    // FROZEN FOOD / PACKAGED MEALS
    else if (lowerInput.includes('frozen') || lowerInput.includes('ready-made') || lowerInput.includes('packaged meal')) {
        analysis.whatMatters = [
            'Sodium — preserved with salt to stay shelf-stable, often very high',
            'Added preservatives — keep food fresh but add chemicals your body doesn\'t recognize'
        ];
        analysis.whyItMatters = 'Frozen meals are convenient but high in salt and low in fresh nutrients. Preservatives help them last, but whole foods are more nutritious.';
        analysis.isItOkay = ['⚠️ Not ideal daily', '✅ Okay for convenience occasionally'];
        analysis.decisionHelp = 'Fine for busy days, but aim for fresh home cooking most days. If you use frozen meals, check sodium and pair with fresh vegetables.';
        analysis.confidence = 'Medium';
    }

    // ENERGY DRINK
    else if (lowerInput.includes('energy drink') || lowerInput.includes('red bull') || lowerInput.includes('monster')) {
        analysis.whatMatters = [
            'High caffeine — multiple times more than coffee, can cause jitteriness or sleep issues',
            'High sugar — 50-80g per can, very high'
        ];
        analysis.whyItMatters = 'Energy drinks combine high caffeine with high sugar. They give intense energy spikes followed by crashes. Too much caffeine can cause anxiety and sleep problems.';
        analysis.isItOkay = ['🔴 Limit or avoid', '⚠️ Not ideal if used regularly'];
        analysis.decisionHelp = 'Occasional use is okay if you need an energy boost. But don\'t make it a habit—water and sleep are better energy sources. If tired often, that\'s worth looking into.';
        analysis.confidence = 'High';
    }

    // PROTEIN SHAKE / SUPPLEMENT
    else if (lowerInput.includes('protein') || lowerInput.includes('shake') || lowerInput.includes('supplement')) {
        analysis.whatMatters = [
            'Protein content — helps muscles if you\'re exercising',
            'Added sugars and additives — check ingredient list, some are high in sugar'
        ];
        analysis.whyItMatters = 'Protein shakes are helpful after workouts to help muscles recover. But many have added sugar, so they\'re more like dessert. Whole food protein is usually better.';
        analysis.isItOkay = ['✅ Okay post-workout', '⚠️ Not a daily meal replacement'];
        analysis.decisionHelp = 'Use as a post-workout drink if you exercise. For daily nutrition, whole foods (eggs, yogurt, chicken) are more filling and nutritious.';
        analysis.confidence = 'Medium';
    }

    // ARTIFICIAL SWEETENER
    else if (lowerInput.includes('aspartame') || lowerInput.includes('sucralose') || lowerInput.includes('stevia') || lowerInput.includes('zero sugar') || lowerInput.includes('diet')) {
        analysis.whatMatters = [
            'Artificial sweetener — doesn\'t spike blood sugar, but long-term effects are debated',
            'No calories — true, but doesn\'t teach your body to like less sweet foods'
        ];
        analysis.whyItMatters = 'Diet drinks are safe in small amounts. Your body doesn\'t metabolize artificial sweeteners into calories. But they don\'t help you reduce sugar cravings over time.';
        analysis.isItOkay = ['✅ Okay occasionally', '⚠️ Not ideal as daily drink'];
        analysis.decisionHelp = 'Diet soda is better than regular soda. But plain water, tea, or coffee are your best choices. They help your taste buds adjust to less sweetness.';
        analysis.confidence = 'Medium';
    }

    // DEFAULT GENERIC RESPONSE
    else {
        analysis.whatMatters = [
            'Without seeing a full ingredient list, I can\'t pinpoint exactly what matters',
            'Tell me more: Is it processed, fresh, or packaged? Does it have a lot of additives?'
        ];
        analysis.whyItMatters = 'I work best with specific product names or ingredient lists. The more details you give, the better I can explain what actually matters for your decision.';
        analysis.isItOkay = ['⚠️ Can\'t say without more info', '✅ Ask again with full details'];
        analysis.decisionHelp = 'Try sharing the exact product name, brand, or paste the ingredient list from the back of the package. Then I can give you a clear answer.';
        analysis.confidence = 'Low';
    }

    return analysis;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateAnalysis };
}