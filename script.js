const characters = [
    {
        id: "rama",
        name: "Sri Rama",
        title: "The Maryada Purushottam",
        img: "images/rama.png",
        category: "Leadership",
        framework: "Principled Leadership Model",
        description: "The embodiment of Dharma and ethical sovereignty.",
        values: ["Integrity", "Accountability", "Stoicism", "Duty", "Compassion"],
        modernRole: "CEO / Chief Ethical Officer",
        managementLesson: "Adherence to core organizational values (Culture) over short-term gains. Demonstrates that credibility is the highest currency of leadership.",
        quote: "Raghukul Reet Sada Chali Aayi, Pran Jaye Par Vachan Na Jayi.",
        incidents: "Exile acceptance for father's word; Treating Guha and Shabari with equality; Leading an army of diverse species."
    },
    {
        id: "sita",
        name: "Sita Devi",
        title: "The Epitome of Resilience",
        img: "images/sita.png",
        category: "Resilience",
        framework: "Adaptive Resilience Framework",
        description: "Strength in adversity and unwavering dignified will.",
        values: ["Patience", "Inner Strength", "Dignity", "Loyalty", "Self-Respect"],
        modernRole: "Crisis Management Director",
        managementLesson: "Maintaining mental fortitude and organizational stability during hostile takeovers or market crashes (Ashoka Vatika phase).",
        quote: "As the earth bears all burdens, I bear all trials with grace.",
        incidents: "Following Rama to forest; Withstanding Ravana's psychological warfare; Agni Pariksha."
    },
    {
        id: "hanuman",
        name: "Hanuman",
        title: "The Executor Par Excellence",
        img: "images/hanuman.png",
        category: "Governance",
        framework: "Servant Leadership & Execution Model",
        description: "Limitless potential realized through devotion and service.",
        values: ["Service", "Humility", "Agility", "Loyalty", "Intelligence"],
        modernRole: "COO (Chief Operating Officer)",
        managementLesson: "Absolute ownership of tasks (Mission Orientation). Bridging the gap between strategy (Rama) and execution (Lanka).",
        quote: "Jai Shri Ram!",
        incidents: "Leap across the ocean; Burning of Lanka (Strategic disruption); Fetching Sanjeevani (Creative problem solving)."
    },
    {
        id: "ravana",
        name: "Ravana",
        title: "The Anti-Hero Case Study",
        img: "images/ravana.png",
        category: "Ethics",
        framework: "Leadership Failure Diagnostic Model",
        description: "Unchecked ambition and the ego trap.",
        values: ["Knowledge (Misused)", "Ambition", "Power", "Ego", "Competence"],
        modernRole: "Unethical Corporate Raider",
        managementLesson: "The 'Smartest Guy in the Room' syndrome. extensive knowledge without ethical grounding leads to inevitable collapse.",
        quote: "I am the lord of the three worlds.",
        incidents: "Abduction of Sita; Ignoring Vibhishana's counsel; Overconfidence in battle."
    },
    {
        id: "bharata",
        name: "Bharata",
        title: "The Steward of Trust",
        img: "images/bharata.png",
        category: "Governance",
        framework: "Trusteeship Governance Model",
        description: "Ruling without owning; power as a trust.",
        values: ["Detachment", "Trust", "Sacrifice", "Brotherhood", "Focus"],
        modernRole: "Interim CEO / Trustee",
        managementLesson: "Stewardship theory in management. Managing assets on behalf of stakeholders without claiming ownership.",
        quote: "I hold this kingdom only as a trust for my brother.",
        incidents: "Rejecting the kingdom; Placing Padukas on the throne; Living as an ascetic while ruling."
    },
    {
        id: "lakshmana",
        name: "Lakshmana",
        title: "The Operational Backbone",
        img: "images/lakshmana.png",
        category: "Leadership",
        framework: "Operational Excellence Model",
        description: "Vigilance, protection, and proactive action.",
        values: ["Vigilance", "Dedication", "Action-Oriented", "Sacrifice", "Temper"],
        modernRole: "VP of Operations / Security Chief",
        managementLesson: "The 'Right Hand' efficient executor who protects the visionary from operational hazards. Needs EQ management.",
        quote: "I shall protect my brother while he protects the world.",
        incidents: "Guarding the hut; Drawing the Lakshman Rekha; Defeating Indrajit."
    },
    {
        id: "vibhishana",
        name: "Vibhishana",
        title: "The Ethical Dissenter",
        img: "images/vibhishana.png",
        category: "Ethics",
        framework: "Whistleblower & Alignment Model",
        description: "choosing Dharma over kin/organization.",
        values: ["Righteousness", "Courage", "Foresight", "Moral Clarity", "Advisor"],
        modernRole: "Chief Compliance Officer / Whistleblower",
        managementLesson: "Constructive dissent. Knowing when to leave a toxic organization (Lanka) to align with ethical competitors (Rama).",
        quote: "Dharma is above blood relations.",
        incidents: "Advising Ravana to return Sita; Defecting to Rama's camp; Coronation as King of Lanka."
    },
    {
        id: "kumbhakarna",
        name: "Kumbhakarna",
        title: "The Misaligned Giant",
        img: "images/kumbhakarna.png",
        category: "Leadership",
        framework: "Blind Loyalty Hazard Model",
        description: "Immense capability wasted on the wrong cause.",
        values: ["Loyalty", "Strength", "Honesty", "Fatalism", "Power"],
        modernRole: "Talented Executive in Failing Dept",
        managementLesson: "The tragedy of talent in a corrupt system. Loyalty to a person (Ravana) vs Loyalty to Principle (Dharma).",
        quote: "I know you are wrong, brother, but I will die for you.",
        incidents: "Waking up for war; Warning Ravana but fighting anyway; Battle with Rama."
    },
    {
        id: "jatayu",
        name: "Jatayu",
        title: "The First Responder",
        img: "images/jatayu.png",
        category: "Sustainability",
        framework: "Proactive Intervention Model",
        description: "Fighting for what is right, regardless of the odds.",
        values: ["Bravery", "Selflessness", "Duty", "Protection", "Legacy"],
        modernRole: "Activist / CSR Head",
        managementLesson: "Corporate Social Responsibility (CSR). intervening when ethical boundaries are crossed, even at personal/corporate cost.",
        quote: "You cannot pass while I live.",
        incidents: "Intercepting Ravana's Pushpaka Vimana; Sacrificing life for Sita."
    },
    {
        id: "sugriva",
        name: "Sugriva",
        title: "The Redemption Seeker",
        img: "images/sugriva.png",
        category: "Leadership",
        framework: "Strategic Alliance Model",
        description: "Regaining lost status through partnership.",
        values: ["Friendship", "Pragmatism", "Regret", "Repayment", "Leadership"],
        modernRole: "CEO of Merged Entity",
        managementLesson: "The importance of strategic partnerships. Turning a weak position into strength through the right alliances (Rama).",
        quote: "My army is yours, O Rama.",
        incidents: "Friendship pact with Rama; Forgetfulness (Delay); Mobilizing the Vanara Sena."
    },
    {
        id: "angada",
        name: "Angada",
        title: "The Diplomatic Envoy",
        img: "images/angada.png",
        category: "Governance",
        framework: "Conflict Resolution & Negotiation",
        description: "Confidence and psychological dominance in negotiation.",
        values: ["Diplomacy", "Courage", "Loyalty", "Strength", "Firmness"],
        modernRole: "Chief Negotiator",
        managementLesson: "High-stakes negotiation. Planting one's foot firmly (literally) to assert leverage in hostile territory.",
        quote: "I challenge any warrior here to move my foot.",
        incidents: "Peace mission to Ravana's court; The foot challenge."
    },
    {
        id: "jambrvan",
        name: "Jambavan",
        title: "The Experienced Mentor",
        img: "images/jambavan.png",
        category: "Leadership",
        framework: "Talent Recognition & Mentorship",
        description: "Awakening the dormant potential in others.",
        values: ["Wisdom", "Experience", "Guidance", "Encouragement", "Knowledge"],
        modernRole: "Chairman Emeritus / Head of HR",
        managementLesson: "Identifying high-potentials (Hanuman) and removing their impostor syndrome/self-doubt.",
        quote: "Hanuman, realize your strength!",
        incidents: "Reminding Hanuman of his powers before the leap; Advising during the war."
    },
    {
        id: "mandodari",
        name: "Mandodari",
        title: "The Voice of Reason",
        img: "images/mandodari.png",
        category: "Ethics",
        framework: "Internal Audit & Counsel Model",
        description: "Speaking truth to power from within suitable constraints.",
        values: ["Wisdom", "Pati-Vrata", "Logic", "Counsel", "Grace"],
        modernRole: "Legal Counsel / Board Advisor",
        managementLesson: "Trying to correct a CEO's course from the inside. The limits of influence without decision-making power.",
        quote: "Give Sita back, my Lord. This path leads to ruin.",
        incidents: "Warning Ravana repeatedly; Lamenting Ravana's death."
    },
    {
        id: "shabari",
        name: "Shabari",
        title: "The Devotee of Equality",
        img: "images/shabari.png",
        category: "Sustainability",
        framework: "Inclusive Culture Model",
        description: "Pure devotion transcending social barriers.",
        values: ["Simplicity", "Devotion", "Patience", "Love", "Equality"],
        modernRole: "Diversity & Inclusion Officer",
        managementLesson: "Breaking hierarchies. True value lies in intent and quality (tasted berries) rather than protocol.",
        quote: "I have waited a lifetime offering these berries.",
        incidents: "Waiting for Rama; Offering tasted berries; Liberation."
    },
    {
        id: "guha",
        name: "Guha",
        title: "The Loyal Ally",
        img: "images/guha.png",
        category: "Governance",
        framework: "Grassroots Networking Model",
        description: "The power of local alliances and humility.",
        values: ["Hospitality", "Loyalty", "Grounding", "Humility", "Service"],
        modernRole: "Community Manager",
        managementLesson: "Building strong community relations. A leader is accessible to all strata of society.",
        quote: "My boats and my people are at your service.",
        incidents: "Ferrying Rama across Ganga; Offering hospitality."
    },
    {
        id: "indrajit",
        name: "Indrajit (Meghnada)",
        title: "The Master Specialist",
        img: "images/indrajit.png",
        category: "Leadership",
        framework: "Asymmetric Warfare Strategy",
        description: "Technical mastery and innovative warfare.",
        values: ["Skill", "Innovation", "Focus", "Obedience", "Power"],
        modernRole: "Chief Technology Officer (CTO)",
        managementLesson: "Leveraging niche skills (Maya/illusions) to gain competitive advantage. Innovation in execution.",
        quote: "I shall bind them with the Nagapasha.",
        incidents: "Defeating Rama/Lakshmana twice; Using Maya Sita; Nikumbhila Yagna."
    },
    {
        id: "dasharatha",
        name: "Dasharatha",
        title: "The Bound King",
        img: "images/dasharatha.png",
        category: "Governance",
        framework: "Succession Planning & Commitment",
        description: "The heavy cost of promises and succession struggles.",
        values: ["Honor", "Love", "Truth", "Dilemma", "Sacrifice"],
        modernRole: "Founder / Chairman",
        managementLesson: "The risks of undefined succession plans. The impact of past commitments (Boons) on future stability.",
        quote: "O Rama, do not go!",
        incidents: "Granting boons to Kaikeyi; Putrakameshti Yagna; Death in separation."
    },
    {
        id: "kaikeyi",
        name: "Kaikeyi",
        title: "The Influenced Mind",
        img: "images/kaikeyi.png",
        category: "Ethics",
        framework: "Decision Influence Model",
        description: "How toxic counsel can corrupt good intent.",
        values: ["Ambitious", "Protective", "Influenable", "Stubborn", "Maternal"],
        modernRole: "Stakeholder with Conflicted Interests",
        managementLesson: "Vulnerability to misinformation (Manthara). How external consultants/bad advisors can derail vision.",
        quote: "I want the kingdom for Bharata.",
        incidents: "Reminding Dasharatha of boons; Banishing Rama."
    },
    {
        id: "janaka",
        name: "Janaka",
        title: "The Philosopher King",
        img: "images/janaka.png",
        category: "Governance",
        framework: "Detached Governance (Rajarshi)",
        description: "Being in the world, but not of it.",
        values: ["Wisdom", "Detachment", "Dharma", "Spirituality", "Grace"],
        modernRole: "Visionary Mentor / Thought Leader",
        managementLesson: "Leading with spiritual intelligence (SQ). Maintaining equipoise amidst abundance.",
        quote: "Use knowledge to serve, not to possess.",
        incidents: "Finding Sita; Sita Swayamvar; Philosophical dialogues."
    },
    {
        id: "vali",
        name: "Vali",
        title: "The Impulsive Powerhouse",
        img: "images/vali.png",
        category: "Leadership",
        framework: "Competence vs Character Model",
        description: "Strength without foresight or ethics.",
        values: ["Strength", "Impulse", "Pride", "Dominance", "Regret"],
        modernRole: "Aggressive Competitor",
        managementLesson: "Why might does not make right. Alienating key allies (Sugriva) leads to downfall despite superior strength.",
        quote: "Why did you shoot me from behind, Rama?",
        incidents: "Exiling Sugriva; Battle with Sugriva; Dialogue with Rama."
    },
    {
        id: "vishwamitra",
        name: "Vishwamitra",
        title: "The Aggressive Reformer",
        img: "images/vishwamitra.png",
        category: "Education",
        framework: "Training & Development Model",
        description: "Transforming princes into warriors.",
        values: ["Tapas", "Determination", "Knowledge", "Mentorship", "Vision"],
        modernRole: "Corporate Trainer / Change Maker",
        managementLesson: "Field training. Taking students out of the classroom (Ayodhya) into the real world (Forest) for practical skills.",
        quote: "I ask for Rama to protect my Yagna.",
        incidents: "Taking Rama/Lakshmana; Teaching Bala-Atibala; Sita's wedding."
    },
    {
        id: "shatrughna",
        name: "Shatrughna",
        title: "The Silent Supporter",
        img: "images/shatrughna.png",
        category: "Governance",
        framework: "Administrative Enforcement",
        description: "Ensuring internal order while others fight external wars.",
        values: ["Service", "Silence", "Order", "Support", "Devotion"],
        modernRole: "Internal Affairs / Admin Head",
        managementLesson: "The unsung hero who keeps the home front secure. Handling unglamorous but necessary tasks.",
        quote: "I serve he who serves Rama.",
        incidents: "Punishing Manthara; Ruling Madhupuri; Supporting Bharata."
    },
    {
        id: "ahalya",
        name: "Ahalya",
        title: "The Redeemed Soul",
        img: "images/ahalya.png",
        category: "Ethics",
        framework: "Restorative Justice Model",
        description: "Liberation from past burdens through grace.",
        values: ["Patience", "Penance", "Faith", "Redemption", "Purity"],
        modernRole: "Rehabilitation Specialist",
        managementLesson: "Second chances. How organizations can rehabilitate employees or reputation after a scandal.",
        quote: "Your touch has freed me.",
        incidents: "Curse by Gautama; Liberation by Rama."
    },
    {
        id: "kampana",
        name: "Surpanakha",
        title: "The Catalyst of Chaos",
        img: "images/surpanakha.png",
        category: "Ethics",
        framework: "Harassment & Consequence Model",
        description: "Unsolicited advances and the chain reaction of conflict.",
        values: ["Lust", "Vengeance", "Deceit", "Ego", "Provocation"],
        modernRole: "Disruptive Element",
        managementLesson: "Sexual harassment and workplace boundaries. How personal vendettas can bring down an empire.",
        quote: "I will devour this Sita!",
        incidents: "Approaching Rama/Lakshmana; Losing nose; Inciting Khara and Ravana."
    },
];

// App State
let searchQuery = "";
let activeFilter = "All";

// DOM Elements
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    renderCharacters();
    setupEventListeners();
    setupComparisonOptions();
    animateCounters();
}

// -------------------------------------------------------------------------
// RENDER LOGIC
// -------------------------------------------------------------------------
function renderCharacters() {
    const grid = document.getElementById("character-grid");
    if (!grid) return;

    grid.innerHTML = "";

    const filtered = characters.filter(char => {
        const matchesFilter = activeFilter === "All" || char.category === activeFilter;
        const matchesSearch = char.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            char.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center text-muted p-5"><h4>No characters found matching your criteria.</h4></div>`;
        return;
    }

    filtered.forEach((char, index) => {
        const card = document.createElement("div");
        card.className = "col-md-6 col-lg-4 col-xl-3 mb-4";
        card.setAttribute("data-aos", "fade-up");
        card.setAttribute("data-aos-delay", index * 100);

        // Fallback image logic handled in HTML via onerror
        card.innerHTML = `
            <div class="character-card glass-panel h-100">
                <div class="card-img-wrapper">
                    <img src="${char.img}" class="card-img-top" alt="${char.name}" onerror="this.src='https://via.placeholder.com/300x400/0f172a/d4af37?text=${char.name.charAt(0)}'">
                </div>
                <div class="card-body p-4">
                    <span class="badge bg-gold mb-2 text-dark fw-bold">${char.category}</span>
                    <h3 class="card-title cinzel-font text-gold">${char.name}</h3>
                    <h6 class="text-light-50 fst-italic mb-3">${char.title}</h6>
                    <p class="card-text small text-secondary-light line-clamp-3">${char.description}</p>
                </div>
                <div class="card-footer border-0 bg-transparent p-4 pt-0">
                    <button class="btn btn-outline-gold w-100" onclick="openCharacterModal('${char.id}')">
                        Explore Framework
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// -------------------------------------------------------------------------
// EVENT LISTENERS
// -------------------------------------------------------------------------
function setupEventListeners() {
    // Search
    document.getElementById("search-input")?.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderCharacters();
    });

    // Filters
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            // Remove active class from all
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active", "btn-gold"));
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.add("btn-outline-gold"));

            // Add active to clicked
            e.target.classList.remove("btn-outline-gold");
            e.target.classList.add("active", "btn-gold");

            activeFilter = e.target.getAttribute("data-filter");
            renderCharacters();
        });
    });

    // Modal Close
    document.querySelector(".close-modal")?.addEventListener("click", closeCharacterModal);

    // Outside click close
    document.getElementById("character-modal")?.addEventListener("click", (e) => {
        if (e.target.id === "character-modal") closeCharacterModal();
    });

    // Keyboard Shortcuts (F = Fullscreen, Esc = Close Modal/Exit FS)
    document.addEventListener("keydown", (e) => {
        if (e.key.toLowerCase() === 'f') {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
        }

        if (e.key === 'Escape') {
            const modal = document.getElementById("character-modal");
            if (modal.classList.contains("active")) {
                closeCharacterModal();
            }
        }
    });
}

// -------------------------------------------------------------------------
// MODAL LOGIC
// -------------------------------------------------------------------------
function openCharacterModal(charId) {
    const index = characters.findIndex(c => c.id === charId);
    if (index === -1) return;
    const char = characters[index];

    // Next Character Logic
    const nextIndex = (index + 1) % characters.length;
    const nextChar = characters[nextIndex];

    const modal = document.getElementById("character-modal");
    const content = document.getElementById("modal-content-body");

    // Populate Modal
    content.innerHTML = `
        <div class="row">
            <div class="col-md-5 mb-4 mb-md-0">
                <div class="modal-img-container">
                    <img src="${char.img}" class="img-fluid rounded border-gold shadow-lg" alt="${char.name}" onerror="this.src='https://via.placeholder.com/400x500/0f172a/d4af37?text=${char.name}'">
                    <div class="modal-img-overlay"></div>
                </div>
                <div class="mt-4 p-3 glass-panel-dark text-center">
                    <h5 class="text-gold cinzel-font mb-3">Core Values</h5>
                    <ul class="list-unstyled text-start d-inline-block values-list">
                        ${char.values.map(v => `<li class="mb-2"><i class="fas fa-gem text-gold me-2"></i>${v}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div class="col-md-7 d-flex flex-column">
                <div>
                    <h2 class="cinzel-font text-gold display-5 mb-1">${char.name}</h2>
                    <h4 class="text-light-50 mb-4 fst-italic">${char.title}</h4>

                    <div class="mb-4">
                        <h5 class="text-white border-bottom border-secondary pb-2">Framework: <span class="text-gold">${char.framework}</span></h5>
                        <p class="text-secondary-light">${char.description}</p>
                    </div>

                    <div class="mb-4">
                        <h5 class="text-white border-bottom border-secondary pb-2">Key Ramayana Incidents</h5>
                        <p class="text-secondary-light small">${char.incidents}</p>
                    </div>

                    <div class="p-3 bg-gradient-dark rounded mb-4 border-start border-gold border-3 engineering-card">
                        <h5 class="text-gold mb-2"><i class="fas fa-briefcase me-2"></i>Engineering & Modern Management</h5>
                        <p class="mb-1 text-white"><strong>Role:</strong> ${char.modernRole}</p>
                        <p class="mb-0 text-secondary-light small"><em>"${char.managementLesson}"</em></p>
                    </div>

                    <blockquote class="blockquote text-center p-3 glass-panel mt-3">
                        <p class="mb-2 fst-italic text-white">"${char.quote}"</p>
                    </blockquote>
                </div>

                <div class="mt-auto pt-4 d-flex justify-content-between align-items-center">
                    ${index > 0 ? `
                        <button class="btn btn-next-char" onclick="openCharacterModal('${characters[index - 1].id}')">
                            <i class="fas fa-arrow-left me-2"></i> Prev: ${characters[index - 1].name}
                        </button>` : '<div></div>'
        }
                    <button class="btn btn-next-char" onclick="openCharacterModal('${nextChar.id}')">
                        Next: ${nextChar.name} <i class="fas fa-arrow-right ms-2"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeCharacterModal() {
    const modal = document.getElementById("character-modal");
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
}

// -------------------------------------------------------------------------
// COMPARISON LOGIC
// -------------------------------------------------------------------------
function setupComparisonOptions() {
    const select1 = document.getElementById("compare-1");
    const select2 = document.getElementById("compare-2");

    if (!select1 || !select2) return;

    characters.forEach(c => {
        select1.innerHTML += `<option value="${c.id}">${c.name}</option>`;
        select2.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });

    document.getElementById("btn-compare").addEventListener("click", compareCharacters);
}

function compareCharacters() {
    const id1 = document.getElementById("compare-1").value;
    const id2 = document.getElementById("compare-2").value;
    const resDiv = document.getElementById("comparison-result");

    if (id1 === id2) {
        resDiv.innerHTML = `<div class="alert alert-warning">Please select two different characters.</div>`;
        return;
    }

    const c1 = characters.find(c => c.id === id1);
    const c2 = characters.find(c => c.id === id2);

    resDiv.innerHTML = `
        <div class="table-responsive glass-panel p-3">
            <table class="table table-dark table-borderless align-middle mb-0">
                <thead>
                    <tr class="text-center text-gold cinzel-font">
                        <th width="35%">${c1.name}</th>
                        <th width="30%">Attribute</th>
                        <th width="35%">${c2.name}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="text-center"><img src="${c1.img}" class="rounded-circle" width="60" onerror="this.src='https://via.placeholder.com/60'"><br><small>${c1.title}</small></td>
                        <td class="text-center fw-bold text-secondary">PROJECT</td>
                        <td class="text-center"><img src="${c2.img}" class="rounded-circle" width="60" onerror="this.src='https://via.placeholder.com/60'"><br><small>${c2.title}</small></td>
                    </tr>
                    <tr>
                        <td class="text-center small">${c1.framework}</td>
                        <td class="text-center text-gold small">LEADERSHIP MODEL</td>
                        <td class="text-center small">${c2.framework}</td>
                    </tr>
                    <tr>
                        <td class="text-center small">${c1.modernRole}</td>
                        <td class="text-center text-gold small">MODERN ROLE</td>
                        <td class="text-center small">${c2.modernRole}</td>
                    </tr>
                    <tr>
                        <td class="text-center small">${c1.values.slice(0, 3).join(", ")}</td>
                        <td class="text-center text-gold small">TOP VALUES</td>
                        <td class="text-center small">${c2.values.slice(0, 3).join(", ")}</td>
                    </tr>
                     <tr>
                        <td class="text-center small fst-italic">"${c1.quote}"</td>
                        <td class="text-center text-gold small">PHILOSOPHY</td>
                        <td class="text-center small fst-italic">"${c2.quote}"</td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

// -------------------------------------------------------------------------
// UTIL ANIMATIONS
// -------------------------------------------------------------------------
// -------------------------------------------------------------------------
// VISUAL EFFECTS (Tilt & Particles)
// -------------------------------------------------------------------------
function initVisualEffects() {
    setupTiltEffect();
    createParticles();
}

function setupTiltEffect() {
    const cards = document.querySelectorAll('.character-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
            card.style.borderColor = 'var(--gold)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            card.style.borderColor = 'rgba(212, 175, 55, 0.1)';
        });
    });
}

function createParticles() {
    const container = document.querySelector('.hero-bg-anim');
    if (!container) return;

    // Create random floating particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Random positioning
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';

        // Random size
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        // Random animation specific
        const duration = Math.random() * 20 + 10;
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';

        container.appendChild(particle);
    }
}

// Call visual effects after render
const originalRender = renderCharacters;
renderCharacters = function () {
    originalRender();
    setupTiltEffect(); // Re-apply tilt to new cards
};

// Init visual effects on load
document.addEventListener("DOMContentLoaded", () => {
    // ... existing init handled by initApp
    initVisualEffects();
});
