// DOM Elements
const sidebar = document.getElementById('sidebar');
const mobileToggle = document.getElementById('mobile-toggle');
const themeToggle = document.getElementById('theme-toggle');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.module-section');
const exportPdfBtn = document.getElementById('export-pdf');

// State
let globalData = {
    readinessScore: 0,
    matchedSkills: [],
    missingSkills: [],
    targetRole: ""
};

// 1. Navigation & Theme
mobileToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

themeToggle.addEventListener('click', () => {
    const isLight = document.body.getAttribute('data-theme') === 'light';
    if (isLight) {
        document.body.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        document.body.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
});

function navigateTo(targetId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-target') === targetId) link.classList.add('active');
    });
    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(targetId).classList.add('active');

    if (window.innerWidth <= 768) {
        sidebar.classList.remove('open');
    }

    if (targetId === 'dashboard') initCharts();
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(e.target.closest('a').getAttribute('data-target'));
    });
});

// 2. Initialization
function initApp() {
    populateSelects();
    loadPlanner();
    loadNotes();
    initCharts(); // Initial dummy render
}

function populateSelects() {
    const roleSelect = document.getElementById('target-role');
    const mockRoleSelect = document.getElementById('mock-role');

    mockData.roles.forEach(role => {
        roleSelect.appendChild(new Option(role, role));
        mockRoleSelect.appendChild(new Option(role, role));
    });
}

// 3. Resume Analyzer & Skill Gap
document.getElementById('analyze-btn').addEventListener('click', () => {
    const text = document.getElementById('resume-text').value.toLowerCase();
    const role = document.getElementById('target-role').value;
    globalData.targetRole = role;

    const requiredSkills = mockData.roleSkills[role] || [];
    let matched = [];
    let missing = [];

    requiredSkills.forEach(skill => {
        if (text.includes(skill.toLowerCase())) {
            matched.push(skill);
        } else {
            missing.push(skill);
        }
    });

    globalData.matchedSkills = matched;
    globalData.missingSkills = missing;

    let score = requiredSkills.length ? Math.round((matched.length / requiredSkills.length) * 100) : 0;
    globalData.readinessScore = score;

    document.getElementById('ats-score').innerText = score;
    document.getElementById('matched-skills').innerHTML = matched.map(s => `<span class="tag">${s}</span>`).join('');
    document.getElementById('missing-skills').innerHTML = missing.map(s => `<span class="tag">${s}</span>`).join('');
    document.getElementById('generate-roadmap-btn').style.display = 'inline-block';

    const gauge = document.getElementById('readiness-score');
    gauge.style.setProperty('--value', score);
    gauge.querySelector('.progress-value').innerText = score + '%';

    generateWeaknessCenter(missing);
    generateRoleInterviewPrep(role);
});

// 4. Weakness Learning Center Generation
function generateWeaknessCenter(missing) {
    const container = document.getElementById('learning-center-container');
    if (missing.length === 0) {
        container.innerHTML = '<div class="glass-card"><p class="text-success">You have all the required skills! Focus on interview prep.</p></div>';
        return;
    }

    const completedSkills = JSON.parse(localStorage.getItem('hsp_completed_skills')) || {};

    let html = '';
    missing.forEach(skill => {
        const data = mockData.skillData[skill] || mockData.skillData["default"];
        const isCompleted = completedSkills[skill];
        const safeId = skill.replace(/[^a-zA-Z0-9]/g, '');

        html += `
            <div class="accordion">
                <div class="accordion-header" onclick="toggleAccordion(this)">
                    <div class="accordion-title">
                        <i class="fa-solid fa-book"></i> ${skill}
                    </div>
                    <div style="display:flex; align-items:center; gap: 1rem;">
                        <label class="check-item ${isCompleted ? 'done' : ''}" style="font-size: 0.9rem; font-weight: normal; margin:0;" onclick="event.stopPropagation()">
                            <input type="checkbox" ${isCompleted ? 'checked' : ''} onchange="toggleSkillComplete(this, '${skill}')"> 
                            Completed
                        </label>
                        <i class="fa-solid fa-chevron-down accordion-toggle-icon"></i>
                    </div>
                </div>
                <div class="accordion-content">
                    <div class="tabs" style="margin-bottom:1rem;">
                        <button class="tab-btn active" data-target-tab="${safeId}-overview" onclick="switchSkillTab(this)">Overview & Roadmap</button>
                        <button class="tab-btn" data-target-tab="${safeId}-notes" onclick="switchSkillTab(this)">Detailed Notes</button>
                        <button class="tab-btn" data-target-tab="${safeId}-qa" onclick="switchSkillTab(this)">Interview Q&A</button>
                    </div>
                    
                    <div id="${safeId}-overview" class="skill-tab-content" style="display:block;">
                        <div class="learning-meta mt-1">
                            <span><i class="fa-solid fa-clock"></i> ${data.overview.time}</span>
                            <span><i class="fa-solid fa-layer-group"></i> ${data.overview.difficulty}</span>
                        </div>
                        <p><strong>Why learn it:</strong> ${data.overview.importance}</p>
                        <p><strong>What it is:</strong> ${data.overview.explanation}</p>
                        
                        <div class="learning-section">
                            <h4><i class="fa-solid fa-list-check"></i> Step-by-step Roadmap</h4>
                            <ul class="learning-list">
                                ${data.roadmap.map(r => `<li>${r}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div class="learning-section">
                            <h4><i class="fa-solid fa-laptop-code"></i> Mini Projects</h4>
                            <ul class="learning-list">
                                ${data.projects.map(p => `<li>${p}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div class="learning-section">
                            <h4><i class="fa-solid fa-link"></i> Resources</h4>
                            <ul class="learning-list">
                                ${data.resources.map(r => `<li><a href="${r.link}" target="_blank" style="color:var(--text-primary);">${r.title} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.8rem; color:var(--secondary-color);"></i></a></li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <div id="${safeId}-notes" class="skill-tab-content" style="display:none;">
                        <input type="text" class="search-bar mb-2" placeholder="Search ${skill} notes..." onkeyup="filterNotes(this, '${safeId}-notes-list')">
                        <div id="${safeId}-notes-list">
                            ${data.notes.map(n => `
                                <div class="note-card note-item">
                                    <h4><i class="fa-solid fa-thumbtack"></i> <span class="note-title">${n.title}</span></h4>
                                    <p style="margin-bottom:0;" class="note-text">${n.content}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div id="${safeId}-qa" class="skill-tab-content" style="display:none;">
                        ${data.interviewQA.map(q => `
                            <div class="qa-item">
                                <div class="qa-q">${q.q}</div>
                                <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 8px; border-left: 3px solid var(--secondary-color); font-size: 0.95rem;">
                                    <strong><i class="fa-solid fa-comment-dots"></i> Answer:</strong><br>
                                    ${q.answer}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

window.toggleAccordion = function (header) {
    const accordion = header.parentElement;
    accordion.classList.toggle('active');
};

window.switchSkillTab = function (btn) {
    const parent = btn.closest('.accordion-content');
    parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    parent.querySelectorAll('.skill-tab-content').forEach(c => c.style.display = 'none');

    btn.classList.add('active');
    parent.querySelector(`#${btn.getAttribute('data-target-tab')}`).style.display = 'block';
};

window.filterNotes = function (input, listId) {
    const filter = input.value.toLowerCase();
    const list = document.getElementById(listId);
    const notes = list.querySelectorAll('.note-item');

    notes.forEach(note => {
        const title = note.querySelector('.note-title').innerText.toLowerCase();
        const text = note.querySelector('.note-text').innerText.toLowerCase();
        if (title.includes(filter) || text.includes(filter)) {
            note.style.display = "";
        } else {
            note.style.display = "none";
        }
    });
};

window.toggleSkillComplete = function (checkbox, skill) {
    const completedSkills = JSON.parse(localStorage.getItem('hsp_completed_skills')) || {};
    if (checkbox.checked) {
        completedSkills[skill] = true;
    } else {
        delete completedSkills[skill];
    }
    localStorage.setItem('hsp_completed_skills', JSON.stringify(completedSkills));

    const label = checkbox.closest('.check-item');
    if (checkbox.checked) label.classList.add('done');
    else label.classList.remove('done');
};

// 5. Role-Specific Interview Prep
function generateRoleInterviewPrep(role) {
    const container = document.getElementById('interview-content');
    const questions = mockData.interviewQuestions[role] || [];

    if (questions.length === 0) {
        container.innerHTML = `<div class="text-center text-muted" style="padding:2rem;">No specific interview questions found for ${role}. Ensure you cover your missing skills.</div>`;
        return;
    }

    container.innerHTML = questions.map(q => `
        <div class="qa-item">
            <div class="qa-q">${q.q}</div>
            <div class="qa-tip" style="margin-bottom: 0.5rem;"><i class="fa-solid fa-lightbulb"></i> Tip: ${q.tip}</div>
            <div style="background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 8px; border-left: 3px solid var(--secondary-color); font-size: 0.95rem;">
                <strong><i class="fa-solid fa-comment-dots"></i> Model Answer:</strong><br>
                ${q.answer}
            </div>
        </div>
    `).join('');
}

// 6. Mock Interview Generator
document.getElementById('generate-mock-btn').addEventListener('click', () => {
    const role = document.getElementById('mock-role').value;
    const container = document.getElementById('mock-questions');
    const skills = mockData.roleSkills[role] || [];

    const shuffled = skills.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);

    let html = '<h4 style="margin-top:2rem;">Your Custom Mock Interview:</h4><ol>';
    if (selected.length === 0) {
        html += '<li>Please select a valid role.</li>';
    } else {
        selected.forEach(skill => {
            html += `<li class="qa-item">
                <div class="qa-q">Explain your experience with ${skill}.</div>
                <div class="qa-tip"><i class="fa-solid fa-lightbulb"></i> Tip: Use the STAR method to describe a project where you used this.</div>
            </li>`;
        });
    }
    html += '</ol>';
    container.innerHTML = html;
});

// 8. Study Planner
function loadPlanner() {
    const tasks = JSON.parse(localStorage.getItem('hsp_tasks')) || [];
    renderPlanner(tasks);
}
function renderPlanner(tasks) {
    const list = document.getElementById('task-list');
    list.innerHTML = tasks.map((t, i) => `
        <li>
            <div class="check-item ${t.done ? 'done' : ''}">
                <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask(${i})">
                <span ${t.done ? 'style="text-decoration: line-through; color: var(--text-secondary);"' : ''}>${t.text}</span>
            </div>
            <button class="del-btn" onclick="deleteTask(${i})"><i class="fa-solid fa-trash"></i></button>
        </li>
    `).join('');
}
document.getElementById('add-task-btn').addEventListener('click', () => {
    const input = document.getElementById('task-input');
    if (!input.value.trim()) return;
    const tasks = JSON.parse(localStorage.getItem('hsp_tasks')) || [];
    tasks.push({ text: input.value, done: false });
    localStorage.setItem('hsp_tasks', JSON.stringify(tasks));
    input.value = '';
    renderPlanner(tasks);
});
window.toggleTask = function (index) {
    const tasks = JSON.parse(localStorage.getItem('hsp_tasks'));
    tasks[index].done = !tasks[index].done;
    localStorage.setItem('hsp_tasks', JSON.stringify(tasks));
    renderPlanner(tasks);
}
window.deleteTask = function (index) {
    const tasks = JSON.parse(localStorage.getItem('hsp_tasks'));
    tasks.splice(index, 1);
    localStorage.setItem('hsp_tasks', JSON.stringify(tasks));
    renderPlanner(tasks);
}
window.generateStudyPlan = function (type) {
    const plan = mockData.studyPlans[type];
    if (!plan) return;

    let tasks = JSON.parse(localStorage.getItem('hsp_tasks')) || [];
    plan.forEach(item => {
        tasks.push({ text: item, done: false });
    });
    localStorage.setItem('hsp_tasks', JSON.stringify(tasks));
    renderPlanner(tasks);
    alert(`${type} plan generated! Check your task list.`);
}

// 9. Notes
const notesArea = document.getElementById('notes-area');
function loadNotes() {
    notesArea.value = localStorage.getItem('hsp_notes') || '';
}
notesArea.addEventListener('input', (e) => {
    localStorage.setItem('hsp_notes', e.target.value);
});

// 10. Charts Initialization
let charts = {};
function initCharts() {
    const chartOptions = {
        responsive: true,
        plugins: { legend: { labels: { color: getComputedStyle(document.body).getPropertyValue('--text-primary') } } },
        scales: {
            r: { angleLines: { color: 'rgba(255,255,255,0.1)' }, grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { display: false } },
            x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } }
        }
    };
    const chartNoScaleOptions = {
        responsive: true,
        plugins: { legend: { labels: { color: getComputedStyle(document.body).getPropertyValue('--text-primary') } } },
        scales: {
            r: { angleLines: { color: 'rgba(255,255,255,0.1)' }, grid: { color: 'rgba(255,255,255,0.1)' }, pointLabels: { color: '#e2e8f0' }, ticks: { display: false } }
        }
    };

    if (charts.radar) charts.radar.destroy();
    if (charts.bar) charts.bar.destroy();
    if (charts.line) charts.line.destroy();

    const ctxRadar = document.getElementById('radarChart').getContext('2d');
    charts.radar = new Chart(ctxRadar, {
        type: 'radar',
        data: {
            labels: ['Problem Solving', 'Frontend', 'Backend', 'Database', 'System Design', 'Communication'],
            datasets: [{
                label: 'Current Skill Level',
                data: [65, 80, 50, 60, 40, 85],
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: '#6366f1',
                pointBackgroundColor: '#6366f1'
            }]
        },
        options: chartNoScaleOptions
    });

    const ctxBar = document.getElementById('barChart').getContext('2d');
    charts.bar = new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Hours Studied',
                data: [2, 3, 1, 4, 2, 5, 3],
                backgroundColor: '#ec4899',
                borderRadius: 4
            }]
        },
        options: chartOptions
    });

    const ctxLine = document.getElementById('lineChart').getContext('2d');
    charts.line = new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Readiness Score Growth',
                data: [30, 45, 60, Math.max(75, globalData.readinessScore)],
                borderColor: '#10b981',
                tension: 0.4,
                fill: true,
                backgroundColor: 'rgba(16, 185, 129, 0.1)'
            }]
        },
        options: chartOptions
    });
}

// 11. Custom PDF Export
exportPdfBtn.addEventListener('click', () => {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        let yPos = 20;

        doc.setFontSize(22);
        doc.setTextColor(99, 102, 241);
        doc.text("HireSmart AI Pro - Readiness Report", 15, yPos);
        yPos += 15;

        doc.setFontSize(14);
        doc.setTextColor(30, 41, 59);
        doc.text(`Target Role: ${globalData.targetRole || 'Not Selected'}`, 15, yPos);
        yPos += 10;
        doc.text(`Readiness Score: ${globalData.readinessScore}%`, 15, yPos);
        yPos += 15;

        if (globalData.missingSkills.length > 0) {
            doc.setFontSize(16);
            doc.setTextColor(236, 72, 153);
            doc.text("Missing Skills Required:", 15, yPos);
            yPos += 10;

            doc.setFontSize(12);
            doc.setTextColor(100, 116, 139);
            globalData.missingSkills.forEach(skill => {
                doc.text(`- ${skill}`, 20, yPos);
                yPos += 8;
            });
            yPos += 10;
        }

        doc.setFontSize(16);
        doc.setTextColor(99, 102, 241);
        doc.text("Role-Specific Interview Questions:", 15, yPos);
        yPos += 10;

        const roleQs = mockData.interviewQuestions[globalData.targetRole] || [];
        if (roleQs.length > 0) {
            doc.setFontSize(12);
            doc.setTextColor(30, 41, 59);
            roleQs.slice(0, 3).forEach((q, i) => {
                const textLines = doc.splitTextToSize(`Q${i + 1}: ${q.q}`, 180);
                doc.text(textLines, 15, yPos);
                yPos += (textLines.length * 7);
            });
        } else {
            doc.setFontSize(12);
            doc.setTextColor(100, 116, 139);
            doc.text("No specific questions generated. Please analyze resume first.", 15, yPos);
        }

        doc.save('Personalized-Readiness-Report.pdf');
    } catch (err) {
        console.error("PDF generation failed:", err);
        alert("Failed to generate PDF. Make sure you have analyzed your resume.");
    }
});

// Run Init
window.addEventListener('DOMContentLoaded', initApp);
