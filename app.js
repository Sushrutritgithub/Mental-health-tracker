// app.js
const views = {
    home: `
        <h1 class="greeting">Good morning, Alex.</h1>
        <p>How are you feeling today?</p>
        <div class="card">
            <div class="mood-selector">
                <button class="mood-btn" onclick="saveMood('😊')">😊</button>
                <button class="mood-btn" onclick="saveMood('😐')">😐</button>
                <button class="mood-btn" onclick="saveMood('😔')">😔</button>
                <button class="mood-btn" onclick="saveMood('😡')">😡</button>
            </div>
        </div>
        <div class="card">
            <h3>Quick Habits</h3>
            <label><input type="checkbox"> Meditated</label><br>
            <label><input type="checkbox"> Drank Water</label>
        </div>
    `,
    journal: `
        <h2>Daily Reflection</h2>
        <div class="card">
            <p style="color: #64748b;">Prompt: What is one thing that went well today?</p>
            <textarea placeholder="Write freely..." style="width:100%; border:none; outline:none; height:200px; font-size:1rem;"></textarea>
        </div>
        <button class="save-btn" style="width:100%; padding:1rem; border-radius:15px; border:none; background:var(--accent-mint);">Save Reflection</button>
    `,
    insights: `
        <h2>Your Journey</h2>
        <div class="card">
            <p>Mood History</p>
            <div style="font-size: 1.5rem;">😊 😊 😐 😊 😔</div>
        </div>
        <div class="card" style="background: var(--accent-lavender);">
            <p>"You tend to feel <strong>happier</strong> on days you complete your meditation habit."</p>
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
    alert(`Mood ${emoji} saved. Take a deep breath.`);
}

// Initial Load
window.onload = () => router('home');