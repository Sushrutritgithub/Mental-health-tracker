// app.js
const views = {
    home: `
        <header style="margin-bottom: 30px;">
            <h1 style="font-weight: 300; margin-bottom: 5px;">Hello, Soul.</h1>
            <p style="opacity: 0.7;">Take a breath. How are you?</p>
        </header>
        
        <div class="card">
            <div style="display: flex; justify-content: space-between; gap: 10px;">
                <button class="mood-btn" onclick="saveMood('😊')">😊</button>
                <button class="mood-btn" onclick="saveMood('😐')">😐</button>
                <button class="mood-btn" onclick="saveMood('😔')">😔</button>
                <button class="mood-btn" onclick="saveMood('😡')">😡</button>
            </div>
        </div>

        <div class="card">
            <h3 style="margin-top: 0;">Today's Intentions</h3>
            <div class="habit-row" style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                <input type="checkbox" id="h1" style="width: 20px; height: 20px; border-radius: 50%;">
                <label for="h1">5 Minutes Meditation</label>
            </div>
            <div class="habit-row" style="display: flex; align-items: center; gap: 10px;">
                <input type="checkbox" id="h2" style="width: 20px; height: 20px;">
                <label for="h2">Write one thing I'm grateful for</label>
            </div>
        </div>
    `,
    journal: `
        <h2>Deep Reflection</h2>
        <div class="card">
            <p style="font-style: italic; color: #718096; margin-bottom: 20px;">
                "What is a small detail from today that made you smile?"
            </p>
            <textarea placeholder="Start typing..." 
                style="width: 100%; border: none; background: transparent; font-size: 1.1rem; line-height: 1.6; outline: none; height: 250px; resize: none;"></textarea>
        </div>
        <button class="primary-btn" style="background: #a3bded; color: white; border: none; padding: 15px 30px; border-radius: 20px; width: 100%; font-size: 1rem; cursor: pointer;">
            Save to my heart
        </button>
    `,
    insights: `
        <h2>Your Pattern</h2>
        <div class="card" style="text-align: center;">
            <p style="font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px;">Past 5 Days</p>
            <div style="font-size: 2rem; display: flex; justify-content: space-around; margin: 20px 0;">
                <span>😊</span><span>😊</span><span>😐</span><span>😊</span><span>✨</span>
            </div>
        </div>
        <div class="card" style="background: linear-gradient(to right, #e0e7ff, #f3e8ff); border: none;">
            <p><strong>Insight:</strong> You seem more <strong>centered</strong> on days you track your meditation.</p>
        </div>
    `
};

function router(view) {
    const container = document.getElementById('view-content');
    container.innerHTML = views[view] || views.home;
    
    // Simple feedback logic
    window.scrollTo(0,0);
}

function saveMood(emoji) {
    // Create the toast element
    const toast = document.createElement('div');
    toast.innerHTML = `Noted. You're doing great. 🌿`;
    toast.style = `
        position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
        background: white; padding: 12px 24px; border-radius: 30px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1); z-index: 1000;
        animation: slideDown 0.5s ease forwards;
    `;
    document.body.appendChild(toast);

    // Remove it after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideUp 0.5s ease forwards';
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

// Initial Load
window.onload = () => router('home');