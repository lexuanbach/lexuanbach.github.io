---
layout: default
---

<style>
:root {
    --primary: #1a1a2e;
    --secondary: #16213e;
    --accent: #e94560;
    --accent-soft: #f39c6b;
    --text: #2d2d2d;
    --text-light: #666;
    --border: #e0e0e0;
}

body {
    font-family: 'Crimson Pro', serif;
    line-height: 1.7;
    color: var(--text);
}

/* Import fonts */
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300;400;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

/* Header Section */
.header-section {
    display: grid;
    grid-template-columns: 140px 1fr;
    gap: 40px;
    margin-bottom: 60px;
    align-items: start;
    animation: fadeInDown 0.8s ease-out;
}

@keyframes fadeInDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.profile-picture {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid var(--accent);
    box-shadow: 0 8px 24px rgba(233, 69, 96, 0.15);
    transition: transform 0.3s ease;
}

.profile-picture:hover {
    transform: scale(1.05);
}

.header-content h1 {
    font-size: 2.8em;
    font-weight: 600;
    color: var(--primary);
    margin-bottom: 12px;
    letter-spacing: -0.02em;
}

.title-line {
    font-size: 1.1em;
    color: var(--text-light);
    margin-bottom: 20px;
    font-weight: 400;
}

.header-content p {
    margin-bottom: 16px;
    color: var(--text);
}

.header-content a {
    color: var(--accent);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color 0.2s;
}

.header-content a:hover {
    border-bottom-color: var(--accent);
}

/* Section Styling */
section {
    margin-bottom: 70px;
    animation: fadeIn 0.8s ease-out;
    animation-fill-mode: both;
}

section:nth-child(2) { animation-delay: 0.1s; }
section:nth-child(3) { animation-delay: 0.2s; }

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

h2 {
    font-size: 1.8em;
    font-weight: 600;
    color: var(--primary);
    margin-bottom: 24px;
    padding-bottom: 12px;
    border-bottom: 3px solid var(--accent);
    display: inline-block;
    letter-spacing: -0.01em;
}

/* Research Interests */
.research-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 20px;
}

.tag {
    background: linear-gradient(135deg, var(--accent), var(--accent-soft));
    color: white;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 0.9em;
    font-family: 'IBM Plex Mono', monospace;
    font-weight: 500;
    letter-spacing: 0.02em;
    transition: transform 0.2s, box-shadow 0.2s;
}

.tag:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(233, 69, 96, 0.3);
}

/* Publications */
.publication {
    margin-bottom: 28px;
    padding-left: 36px;
    position: relative;
    transition: transform 0.2s;
}

.publication:hover {
    transform: translateX(4px);
}

.publication::before {
    content: attr(data-number);
    position: absolute;
    left: 0;
    top: 2px;
    font-family: 'IBM Plex Mono', monospace;
    font-weight: 500;
    color: var(--accent);
    font-size: 0.95em;
}

.publication-authors {
    color: var(--text);
    margin-bottom: 4px;
}

.publication-title {
    font-weight: 600;
    color: var(--primary);
    font-style: italic;
    margin-bottom: 4px;
}

.publication-venue {
    color: var(--text-light);
    font-size: 0.95em;
    margin-bottom: 8px;
}

.publication-venue strong {
    color: var(--text);
}

/* Publication Tags */
.publication-tags {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin-bottom: 8px;
}

.pub-award {
    display: inline-block;
    background: rgba(241, 196, 15, 0.12);
    color: #b7950b;
    padding: 3px 10px;
    border-radius: 12px;
    font-size: 0.75em;
    font-family: 'IBM Plex Mono', monospace;
    font-weight: 600;
    letter-spacing: 0.02em;
    border: 1px solid rgba(241, 196, 15, 0.4);
    margin-bottom: 8px;
}

.pub-tag {
    background: rgba(26, 26, 46, 0.06);
    color: var(--primary);
    padding: 3px 10px;
    border-radius: 12px;
    font-size: 0.75em;
    font-family: 'IBM Plex Mono', monospace;
    font-weight: 500;
    letter-spacing: 0.02em;
    border: 1px solid rgba(26, 26, 46, 0.1);
    transition: all 0.2s;
}

.pub-tag:hover {
    background: rgba(233, 69, 96, 0.1);
    border-color: var(--accent);
    color: var(--accent);
}

/* Specific tag colors by category */
.pub-tag.nlp { 
    background: rgba(52, 152, 219, 0.1); 
    border-color: rgba(52, 152, 219, 0.3);
    color: #2980b9;
}

.pub-tag.rag { 
    background: rgba(155, 89, 182, 0.1); 
    border-color: rgba(155, 89, 182, 0.3);
    color: #8e44ad;
}

.pub-tag.rl { 
    background: rgba(46, 204, 113, 0.1); 
    border-color: rgba(46, 204, 113, 0.3);
    color: #27ae60;
}

.pub-tag.quantum { 
    background: rgba(230, 126, 34, 0.1); 
    border-color: rgba(230, 126, 34, 0.3);
    color: #d35400;
}

.pub-tag.verification { 
    background: rgba(231, 76, 60, 0.1); 
    border-color: rgba(231, 76, 60, 0.3);
    color: #c0392b;
}

.pub-tag.theory { 
    background: rgba(149, 165, 166, 0.1); 
    border-color: rgba(149, 165, 166, 0.3);
    color: #7f8c8d;
}

.pub-tag.logic { 
    background: rgba(52, 73, 94, 0.1); 
    border-color: rgba(52, 73, 94, 0.3);
    color: #34495e;
}

.publication-links {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
}

.pub-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 12px;
    background: #fafafa;
    border: 1px solid var(--border);
    border-radius: 6px;
    text-decoration: none;
    color: var(--text);
    font-size: 0.85em;
    font-family: 'IBM Plex Mono', monospace;
    transition: all 0.2s;
}

.pub-link:hover {
    background: var(--accent);
    color: white;
    border-color: var(--accent);
    transform: translateY(-1px);
}

/* Invited Talks */
.talk {
    margin-bottom: 22px;
    padding-left: 36px;
    position: relative;
}

.talk::before {
    content: "\25B8";
    position: absolute;
    left: 8px;
    top: 0;
    color: var(--accent);
}

.talk-title {
    font-weight: 600;
    color: var(--primary);
    font-style: italic;
    margin-bottom: 4px;
}

.talk-venue {
    color: var(--text-light);
    font-size: 0.95em;
    margin-bottom: 8px;
}

.talk-venue strong {
    color: var(--text);
}

.talk-links {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
}

/* Abstract & BibTeX Toggle */
.abstract-toggle,
.bibtex-toggle,
.award-toggle {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 12px;
    background: #fafafa;
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--text);
    font-size: 0.85em;
    font-family: 'IBM Plex Mono', monospace;
    cursor: pointer;
    transition: all 0.2s;
    user-select: none;
}

.abstract-toggle:hover {
    background: var(--secondary);
    color: white;
    border-color: var(--secondary);
    transform: translateY(-1px);
}

.bibtex-toggle:hover {
    background: var(--primary);
    color: white;
    border-color: var(--primary);
    transform: translateY(-1px);
}

.award-toggle:hover {
    background: #b7950b;
    color: white;
    border-color: #b7950b;
    transform: translateY(-1px);
}

.abstract-toggle .arrow,
.bibtex-toggle .arrow,
.award-toggle .arrow {
    transition: transform 0.3s ease;
    display: inline-block;
}

.abstract-toggle.active .arrow,
.bibtex-toggle.active .arrow,
.award-toggle.active .arrow {
    transform: rotate(180deg);
}

.abstract-content,
.bibtex-content,
.award-content {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.4s ease, margin-top 0.4s ease, opacity 0.4s ease;
    opacity: 0;
    margin-top: 0;
}

.abstract-content.show,
.bibtex-content.show,
.award-content.show {
    opacity: 1;
    margin-top: 12px;
}

.award-photo img {
    display: block;
    max-width: 100%;
    max-height: 420px;
    width: auto;
    height: auto;
    border-radius: 8px;
    border: 1px solid rgba(241, 196, 15, 0.4);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
    transition: transform 0.2s, box-shadow 0.2s;
}

.award-photo img:hover {
    transform: scale(1.02);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
}

.abstract-text {
    background: rgba(26, 26, 46, 0.03);
    padding: 16px;
    border-radius: 8px;
    border-left: 3px solid var(--accent);
    font-size: 0.95em;
    line-height: 1.6;
    color: var(--text);
}

.bibtex-text {
    background: rgba(26, 26, 46, 0.95);
    color: #f8f8f2;
    padding: 16px;
    border-radius: 8px;
    font-size: 0.85em;
    line-height: 1.5;
    font-family: 'IBM Plex Mono', monospace;
    overflow-x: auto;
    white-space: pre-wrap;
    word-wrap: break-word;
    position: relative;
}

.bibtex-copy {
    position: absolute;
    top: 8px;
    right: 8px;
    padding: 4px 8px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 4px;
    color: white;
    font-size: 0.75em;
    cursor: pointer;
    transition: all 0.2s;
}

.bibtex-copy:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.4);
}

.bibtex-copy.copied {
    background: rgba(46, 204, 113, 0.3);
    border-color: rgba(46, 204, 113, 0.5);
}

/* Featured publication */
.publication.featured {
    background: linear-gradient(to right, rgba(233, 69, 96, 0.05), transparent);
    padding: 20px;
    padding-left: 56px;
    margin-left: -20px;
    margin-right: -20px;
    border-left: 4px solid var(--accent);
    border-radius: 0 8px 8px 0;
}

/* Thesis styling */
.thesis-publication {
    margin-top: 40px;
    border-top: 2px solid var(--border);
    padding-top: 30px;
}

/* Responsive Design */
@media (max-width: 768px) {
    .header-section {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 20px;
    }

    .profile-picture {
        margin: 0 auto;
    }

    .header-content h1 {
        font-size: 2.2em;
    }

    h2 {
        font-size: 1.5em;
    }

    .publication {
        padding-left: 28px;
    }

    .publication.featured {
        padding-left: 48px;
    }

    .pillars {
        grid-template-columns: 1fr;
    }

    .vision-statement {
        font-size: 1.15em;
    }
}

/* Header honours */
.header-honor {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
    padding: 6px 14px;
    background: rgba(241, 196, 15, 0.10);
    border: 1px solid rgba(241, 196, 15, 0.45);
    border-radius: 20px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.78em;
    line-height: 1.5;
    color: #9a7d0a;
}

/* ===== Research Vision & Pillars ===== */
.vision-brand {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.78em;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 14px;
}

.vision-statement {
    font-size: 1.32em;
    line-height: 1.55;
    color: var(--primary);
    max-width: 44em;
    margin-bottom: 16px;
}

.vision-statement strong {
    font-weight: 600;
    color: var(--accent);
}

.vision-note {
    color: var(--text-light);
    max-width: 46em;
}

.pillars {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
    margin-top: 32px;
}

.pillar {
    display: block;
    text-align: left;
    font-family: inherit;
    color: inherit;
    text-decoration: none;
    background: #fff;
    padding: 20px 20px 16px;
    border: 1px solid var(--border);
    border-top: 3px solid var(--p-color);
    border-radius: 10px;
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}

.pillar:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
    border-color: var(--p-color);
    border-top-color: var(--p-color);
}

.pillar-index {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.75em;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--p-color);
}

.pillar h3 {
    font-size: 1.15em;
    font-weight: 600;
    color: var(--primary);
    margin: 6px 0 10px;
    letter-spacing: -0.01em;
}

.pillar-sub {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.74em;
    line-height: 1.6;
    color: var(--p-color);
    margin-bottom: 10px;
}

.pillar-desc {
    font-size: 0.92em;
    line-height: 1.55;
    color: var(--text-light);
    margin-bottom: 14px;
}

.pillar-count {
    display: block;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.74em;
    color: var(--text-light);
    border-top: 1px solid var(--border);
    padding-top: 10px;
}

.pillar-verified { --p-color: #c0392b; }
.pillar-agents   { --p-color: #8e44ad; }
.pillar-autonomy { --p-color: #27ae60; }
.pillar-quantum  { --p-color: #2980b9; }
.pillar-applied  { --p-color: #7f8c8d; }

/* Publication filter bar */
.pub-filter {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin: -8px 0 32px;
}

.filter-btn {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.8em;
    padding: 6px 14px;
    border: 1px solid var(--border);
    border-radius: 20px;
    background: #fafafa;
    color: var(--text);
    cursor: pointer;
    transition: all 0.2s;
}

.filter-btn:hover {
    border-color: var(--p-color, var(--accent));
    color: var(--p-color, var(--accent));
}

.filter-btn.active {
    background: var(--p-color, var(--primary));
    border-color: var(--p-color, var(--primary));
    color: #fff;
}

.filter-count {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.78em;
    color: var(--text-light);
    margin-left: 4px;
}

/* Per-publication pillar label */
.pub-pillar {
    display: inline-block;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.7em;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--p-color);
    margin-bottom: 6px;
    padding-left: 10px;
    border-left: 3px solid var(--p-color);
}

.pub-metadata {
    margin-top: 6px;
    font-size: 0.88em;
    color: var(--text-light);
    overflow-wrap: anywhere;
}

.pub-status {
    display: inline-block;
    background: rgba(52, 152, 219, 0.10);
    color: #2471a3;
    border: 1px solid rgba(52, 152, 219, 0.35);
    padding: 1px 8px;
    border-radius: 10px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.78em;
    letter-spacing: 0.02em;
    margin-left: 6px;
}

/* Recruiting callout */
.recruiting {
    margin-top: 28px;
    padding: 18px 22px;
    background: rgba(233, 69, 96, 0.05);
    border-left: 3px solid var(--accent);
    border-radius: 0 8px 8px 0;
}

.recruiting p {
    margin: 0;
}

.recruiting p + p {
    margin-top: 8px;
}

.recruiting-title {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.8em;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 8px !important;
}

.recruiting a {
    color: var(--accent);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color 0.2s;
}

.recruiting a:hover {
    border-bottom-color: var(--accent);
}
</style>

<script>
function toggleContent(toggle, content) {
    toggle.classList.toggle('active');
    const isOpen = content.classList.toggle('show');
    content.style.maxHeight = isOpen ? content.scrollHeight + 'px' : '0';
}

function toggleAbstract(id) {
    const toggle = document.getElementById('toggle-' + id);
    const content = document.getElementById('abstract-' + id);
    toggleContent(toggle, content);
}

function toggleBibtex(id) {
    const toggle = document.getElementById('bibtex-toggle-' + id);
    const content = document.getElementById('bibtex-' + id);
    toggleContent(toggle, content);
}

function toggleAward(id) {
    const toggle = document.getElementById('award-toggle-' + id);
    const content = document.getElementById('award-' + id);
    toggleContent(toggle, content);
    const img = content.querySelector('img');
    if (img && !img.complete) {
        img.addEventListener('load', function() {
            if (content.classList.contains('show')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        }, { once: true });
    }
}

function filterPillar(pillar, scroll) {
    var shown = 0;
    document.querySelectorAll('.publication').forEach(function (p) {
        var match = (pillar === 'all' || p.dataset.pillar === pillar);
        p.style.display = match ? '' : 'none';
        if (match) { shown++; }
    });
    document.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.toggle('active', b.dataset.pillar === pillar);
    });
    var counter = document.getElementById('filter-count');
    if (counter) {
        counter.querySelector('.t-en').textContent = shown + (shown === 1 ? ' paper' : ' papers');
        counter.querySelector('.t-vi').textContent = shown + ' bài báo';
    }
    if (scroll) {
        document.getElementById('publications').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function copyBibtex(id) {
    const bibtexText = document.getElementById('bibtex-text-' + id).textContent;
    const button = document.getElementById('bibtex-copy-' + id);
    
    navigator.clipboard.writeText(bibtexText).then(() => {
        const originalHtml = button.innerHTML;
        button.textContent = document.documentElement.dataset.lang === 'vi' ? '✓ Đã sao chép!' : '✓ Copied!';
        button.classList.add('copied');
        
        setTimeout(() => {
            button.innerHTML = originalHtml;
            button.classList.remove('copied');
        }, 2000);
    });
}
</script>

<div class="header-section">
    <img class="profile-picture" src="me.jpg" alt="Xuan-Bach Le">
    <div class="header-content">
        <h1>Xuan-Bach Le</h1>
        <p class="title-line"><span class="t-en">Lecturer, Ho Chi Minh City University of Technology, Vietnam &middot; Head of the RAISE Lab</span><span class="t-vi">Giảng viên, Trường Đại học Bách khoa – ĐHQG-HCM (HCMUT), Việt Nam &middot; Trưởng nhóm RAISE Lab</span></p>
        <p class="header-honor">🎖 <span class="t-en">VNU350 Programme 2025 &mdash; Outstanding Young Scientist, VNU-HCM</span><span class="t-vi">Chương trình VNU350 năm 2025 &mdash; Nhà khoa học trẻ xuất sắc, ĐHQG-HCM</span></p>
        <p class="t-en">I am a Lecturer at Ho Chi Minh City University of Technology, Vietnam, where I head the <a href="https://raise-website.vercel.app/" target="_blank">RAISE lab</a> &mdash; Reasoning in Artificial Intelligence and Software Engineering. I joined HCMUT through the <strong>VNU350 Programme</strong> in 2025, Vietnam National University Ho Chi Minh City&rsquo;s scheme for recruiting outstanding young scientists. Previously, I was a postdoctoral researcher at NTU Singapore under Professor <a href="https://www3.ntu.edu.sg/home/luke.ong/" target="_blank">Luke Ong</a>. Additional information about my background can be found in my <a href="cv.pdf" target="_blank">CV</a>.</p>
        <p class="t-vi">Tôi là giảng viên tại Trường Đại học Bách khoa – ĐHQG-HCM, Việt Nam, nơi tôi phụ trách <a href="https://raise-website.vercel.app/" target="_blank">phòng thí nghiệm RAISE</a> &mdash; Reasoning in Artificial Intelligence and Software Engineering (Suy luận trong Trí tuệ nhân tạo và Kỹ thuật phần mềm). Tôi về HCMUT năm 2025 theo <strong>Chương trình VNU350</strong>, chương trình thu hút các nhà khoa học trẻ xuất sắc của Đại học Quốc gia TP. Hồ Chí Minh. Trước đó, tôi là nghiên cứu viên sau tiến sĩ tại NTU Singapore dưới sự hướng dẫn của Giáo sư <a href="https://www3.ntu.edu.sg/home/luke.ong/" target="_blank">Luke Ong</a>. Thông tin thêm về quá trình của tôi có trong <a href="cv.pdf" target="_blank">CV</a>.</p>
        <p class="t-en">I studied a Double-Degree Program in Computer Science and Pure Mathematics (<a href="courses.html" target="_blank">courses taken</a>) at NUS (2007-2012), then obtained my PhD in Computer Science from NUS (2013-2017) under <a href="https://www.comp.nus.edu.sg/~hobor/" target="_blank">Aquinas Hobor</a> with mentorship from <a href="https://anthonywlin.github.io/" target="_blank">Anthony W. Lin</a>.</p>
        <p class="t-vi">Tôi học chương trình song bằng Khoa học Máy tính và Toán thuần túy (<a href="courses.html" target="_blank">các môn đã học</a>) tại NUS (2007–2012), sau đó lấy bằng Tiến sĩ Khoa học Máy tính tại NUS (2013–2017) dưới sự hướng dẫn của <a href="https://www.comp.nus.edu.sg/~hobor/" target="_blank">Aquinas Hobor</a>, với sự cố vấn của <a href="https://anthonywlin.github.io/" target="_blank">Anthony W. Lin</a>.</p>
    </div>
</div>

<h2><span class="t-en">Research Vision</span><span class="t-vi">Tầm nhìn nghiên cứu</span></h2>

<p class="vision-brand"><span class="t-en">Formal &amp; Reliable AI &middot; Verified AI Agents</span><span class="t-vi">AI hình thức &amp; tin cậy &middot; Tác tử AI được kiểm chứng</span></p>

<p class="vision-statement"><span class="t-en">I develop methods for building AI systems that can <strong>reason</strong>, <strong>verify</strong> what they produce, and <strong>know when they are uncertain</strong>.</span><span class="t-vi">Tôi phát triển các phương pháp xây dựng hệ thống AI có thể <strong>suy luận</strong>, <strong>kiểm chứng</strong> những gì chúng tạo ra, và <strong>biết khi nào mình không chắc chắn</strong>.</span></p>

<p class="vision-note"><span class="t-en">My work sits at the intersection of formal methods, large language models, and software reliability: I use logic and verification to give evidence for what learned systems claim, and I use learned systems to reach problems that classical verification cannot. Four pillars carry that agenda, and every paper below is labelled with the one it belongs to &mdash; click a pillar to see only its papers.</span><span class="t-vi">Công trình của tôi nằm ở giao điểm của phương pháp hình thức, mô hình ngôn ngữ lớn và độ tin cậy phần mềm: tôi dùng logic và kiểm chứng để đưa ra bằng chứng cho những gì các hệ thống học máy khẳng định, và dùng các hệ thống học máy để giải quyết những bài toán mà kiểm chứng cổ điển không với tới. Bốn trụ cột dẫn dắt hướng nghiên cứu này, và mỗi bài báo bên dưới đều được gắn nhãn trụ cột tương ứng &mdash; nhấp vào một trụ cột để chỉ xem các bài báo của nó.</span></p>

<div class="pillars">
    <a class="pillar pillar-verified" href="#publications" onclick="filterPillar('verified', true); return false;">
        <span class="pillar-index">01</span>
        <h3><span class="t-en">Verified AI</span><span class="t-vi">AI được kiểm chứng</span></h3>
        <p class="pillar-sub"><span class="t-en">Formal reasoning &middot; program synthesis &middot; verification</span><span class="t-vi">Suy luận hình thức &middot; tổng hợp chương trình &middot; kiểm chứng</span></p>
        <p class="pillar-desc"><span class="t-en">Logics, decision procedures and proof techniques that certify what a program &mdash; or a model &mdash; is claimed to do, from separation logic and fractional permissions to LLM-driven program analysis.</span><span class="t-vi">Các logic, thủ tục quyết định và kỹ thuật chứng minh nhằm chứng nhận một chương trình &mdash; hoặc một mô hình &mdash; làm đúng những gì được tuyên bố, từ logic phân tách và quyền phân số đến phân tích chương trình do LLM dẫn dắt.</span></p>
        <span class="pillar-count"><span class="t-en">{{ site.data.publications | where: "pillar", "verified" | size }} papers &rarr;</span><span class="t-vi">{{ site.data.publications | where: "pillar", "verified" | size }} bài báo &rarr;</span></span>
    </a>
    <a class="pillar pillar-agents" href="#publications" onclick="filterPillar('agents', true); return false;">
        <span class="pillar-index">02</span>
        <h3><span class="t-en">Auditable AI Agents</span><span class="t-vi">Tác tử AI có thể kiểm toán</span></h3>
        <p class="pillar-sub"><span class="t-en">LLM agents &middot; RAG &middot; reliability &middot; security</span><span class="t-vi">Tác tử LLM &middot; RAG &middot; độ tin cậy &middot; an ninh</span></p>
        <p class="pillar-desc"><span class="t-en">Making LLM agents and retrieval pipelines accountable: auditing their traces, defending their memories and retrieval corpora, and deciding which of their outputs have earned the right to be trusted.</span><span class="t-vi">Làm cho các tác tử LLM và pipeline truy hồi có trách nhiệm giải trình: kiểm toán vết thực thi, bảo vệ bộ nhớ và kho tri thức truy hồi, và quyết định đầu ra nào xứng đáng được tin cậy.</span></p>
        <span class="pillar-count"><span class="t-en">{{ site.data.publications | where: "pillar", "agents" | size }} papers &rarr;</span><span class="t-vi">{{ site.data.publications | where: "pillar", "agents" | size }} bài báo &rarr;</span></span>
    </a>
    <a class="pillar pillar-autonomy" href="#publications" onclick="filterPillar('autonomy', true); return false;">
        <span class="pillar-index">03</span>
        <h3><span class="t-en">Safe Autonomous Systems</span><span class="t-vi">Hệ thống tự hành an toàn</span></h3>
        <p class="pillar-sub"><span class="t-en">RL &middot; robotics &middot; anomaly detection &middot; risk-aware control</span><span class="t-vi">RL &middot; robot &middot; phát hiện bất thường &middot; điều khiển nhận biết rủi ro</span></p>
        <p class="pillar-desc"><span class="t-en">Autonomy that respects a specification: reinforcement learning under temporal-logic objectives, and detecting and recovering from anomalies before an autonomous system acts on them.</span><span class="t-vi">Tự chủ nhưng tuân thủ đặc tả: học tăng cường với mục tiêu logic thời gian, cùng việc phát hiện và phục hồi từ các bất thường trước khi một hệ thống tự hành hành động.</span></p>
        <span class="pillar-count"><span class="t-en">{{ site.data.publications | where: "pillar", "autonomy" | size }} papers &rarr;</span><span class="t-vi">{{ site.data.publications | where: "pillar", "autonomy" | size }} bài báo &rarr;</span></span>
    </a>
    <a class="pillar pillar-quantum" href="#publications" onclick="filterPillar('quantum', true); return false;">
        <span class="pillar-index">04</span>
        <h3><span class="t-en">Quantum Reasoning</span><span class="t-vi">Suy luận lượng tử</span></h3>
        <p class="pillar-sub"><span class="t-en">Quantum programs &middot; quantum logic &middot; post-quantum security</span><span class="t-vi">Chương trình lượng tử &middot; logic lượng tử &middot; an ninh hậu lượng tử</span></p>
        <p class="pillar-desc"><span class="t-en">Reasoning about quantum software when running it is not enough: separation logic for quantum state, retrieval-grounded repair of quantum programs, and the control-plane decisions that make services quantum-safe.</span><span class="t-vi">Suy luận về phần mềm lượng tử khi việc chạy thử là chưa đủ: logic phân tách cho trạng thái lượng tử, sửa chương trình lượng tử dựa trên truy hồi, và các quyết định ở mặt phẳng điều khiển giúp dịch vụ an toàn trước máy tính lượng tử.</span></p>
        <span class="pillar-count"><span class="t-en">{{ site.data.publications | where: "pillar", "quantum" | size }} papers &rarr;</span><span class="t-vi">{{ site.data.publications | where: "pillar", "quantum" | size }} bài báo &rarr;</span></span>
    </a>
</div>

<div class="recruiting">
    <p class="recruiting-title"><span class="t-en">Looking for motivated students</span><span class="t-vi">Tìm kiếm sinh viên có động lực</span></p>
    <p class="t-en">The <a href="https://raise-website.vercel.app/" target="_blank">RAISE lab</a> works on LLMs for software engineering, formal reasoning and verification, secure and trustworthy AI systems, and multilingual and responsible AI. I am looking for motivated students who want to do good research in these areas &mdash; work that is careful, honest about its limits, and worth publishing.</p>
    <p class="t-en">If that sounds like you, please <a href="contact">get in touch</a>. You can see what my <a href="students">current and former students</a> work on.</p>
    <p class="t-vi">Nhóm <a href="https://raise-website.vercel.app/" target="_blank">RAISE</a> nghiên cứu về LLM cho kỹ thuật phần mềm, suy luận hình thức và kiểm chứng, hệ thống AI an toàn và đáng tin cậy, và AI đa ngôn ngữ có trách nhiệm. Tôi đang tìm những sinh viên có động lực muốn làm nghiên cứu tốt trong các lĩnh vực này &mdash; công trình cẩn trọng, trung thực về giới hạn của mình và xứng đáng được công bố.</p>
    <p class="t-vi">Nếu bạn quan tâm, hãy <a href="contact">liên hệ với tôi</a>. Bạn có thể xem <a href="students">các sinh viên hiện tại và cựu sinh viên</a> của tôi đang làm gì.</p>
</div>


<h2 id="talks"><span class="t-en">Invited Talks</span><span class="t-vi">Bài giảng mời</span></h2>

{% for talk in site.data.talks %}
<div class="talk">
    {% assign title_vi = talk.title_vi | default: talk.title %}
    <div class="talk-title">{% include t.html en=talk.title vi=title_vi %}</div>
    <div class="talk-venue">
        <span class="t-en"><strong>{{ talk.venue.name }}</strong>, {{ talk.venue.full_name }}, {{ talk.venue.location }} ({{ talk.venue.date }}){% if talk.note %} &middot; {{ talk.note }}{% endif %}</span>
        <span class="t-vi"><strong>{{ talk.venue.name_vi | default: talk.venue.name }}</strong>, {{ talk.venue.full_name_vi | default: talk.venue.full_name }}, {{ talk.venue.location_vi | default: talk.venue.location }} ({% include vi-date.html d=talk.venue.date %}){% if talk.note %} &middot; {{ talk.note_vi | default: talk.note }}{% endif %}</span>
    </div>
    <div class="talk-links">
        {% for link in talk.links %}
        {% assign lt = link.type | capitalize %}
        {% if link.type == "doi" %}{% assign lt = "DOI" %}{% endif %}
        {% if link.type == "archive DOI" %}{% assign lt = "Archive DOI" %}{% endif %}
        <a href="{{ link.url }}" class="pub-link" target="_blank">{{ link.icon }} {% include term.html v=lt %}</a>
        {% endfor %}
    </div>
</div>
{% endfor %}

<h2 id="publications"><span class="t-en">Publications</span><span class="t-vi">Công bố khoa học</span></h2>

<div class="pub-filter">
    <button class="filter-btn active" data-pillar="all" onclick="filterPillar('all', false)"><span class="t-en">All</span><span class="t-vi">Tất cả</span></button>
    <button class="filter-btn pillar-verified" data-pillar="verified" onclick="filterPillar('verified', false)"><span class="t-en">Verified AI</span><span class="t-vi">AI được kiểm chứng</span></button>
    <button class="filter-btn pillar-agents" data-pillar="agents" onclick="filterPillar('agents', false)"><span class="t-en">Auditable AI Agents</span><span class="t-vi">Tác tử AI có thể kiểm toán</span></button>
    <button class="filter-btn pillar-autonomy" data-pillar="autonomy" onclick="filterPillar('autonomy', false)"><span class="t-en">Safe Autonomous Systems</span><span class="t-vi">Hệ thống tự hành an toàn</span></button>
    <button class="filter-btn pillar-quantum" data-pillar="quantum" onclick="filterPillar('quantum', false)"><span class="t-en">Quantum Reasoning</span><span class="t-vi">Suy luận lượng tử</span></button>
    <button class="filter-btn pillar-applied" data-pillar="applied" onclick="filterPillar('applied', false)"><span class="t-en">Applied &amp; Collaborative</span><span class="t-vi">Ứng dụng &amp; Hợp tác</span></button>
    <span class="filter-count" id="filter-count"><span class="t-en">{{ site.data.publications | size }} papers</span><span class="t-vi">{{ site.data.publications | size }} bài báo</span></span>
</div>

{% for pub in site.data.publications %}
{% case pub.pillar %}{% when 'verified' %}{% assign pillar_name = 'Verified AI' %}{% assign pillar_name_vi = 'AI được kiểm chứng' %}{% when 'agents' %}{% assign pillar_name = 'Auditable AI Agents' %}{% assign pillar_name_vi = 'Tác tử AI có thể kiểm toán' %}{% when 'autonomy' %}{% assign pillar_name = 'Safe Autonomous Systems' %}{% assign pillar_name_vi = 'Hệ thống tự hành an toàn' %}{% when 'quantum' %}{% assign pillar_name = 'Quantum Reasoning' %}{% assign pillar_name_vi = 'Suy luận lượng tử' %}{% else %}{% assign pillar_name = 'Applied &amp; Collaborative' %}{% assign pillar_name_vi = 'Ứng dụng &amp; Hợp tác' %}{% endcase %}
<div class="publication pillar-{{ pub.pillar }}{% if pub.is_thesis %} thesis-publication{% endif %}" data-number="{{ pub.number }}" data-pillar="{{ pub.pillar }}">
    <div><span class="pub-pillar">{% include t.html en=pillar_name vi=pillar_name_vi %}</span></div>
    {% if pub.authors != "" %}
    <div class="publication-authors"><span class="t-en">{{ pub.authors }}</span><span class="t-vi">{{ pub.authors | replace: "Sole author", "Tác giả duy nhất" | replace: "With ", "Cùng với " | replace: " & ", " và " | replace: "(alphabetical)", "(theo thứ tự bảng chữ cái)" }}</span></div>
    {% endif %}
    <div class="publication-title">{{ pub.title }}</div>
    <div class="publication-venue">
        {% if pub.venue.url != "" %}
        <strong>
            <a href="{{ pub.venue.url }}" target="_blank">{{ pub.venue.name }}</a>
        </strong>
        {% else %}
        <strong>{{ pub.venue.name }}</strong>
        {% endif %}
        {% if pub.venue.location != "" %}
        , {{ pub.venue.location }}
        {% endif %}
        {% if pub.venue.date != "" %}
        (<span class="t-en">{{ pub.venue.date }}</span><span class="t-vi">{% include vi-date.html d=pub.venue.date %}</span>)
        {% endif %}
        {% if pub.status != "" and pub.status %}
        <span class="pub-status">{% include term.html v=pub.status %}</span>
        {% endif %}
    </div>
    {% if pub.publication_details %}
    <div class="pub-metadata">{{ pub.publication_details | escape }}</div>
    {% endif %}
    {% if pub.award != "" and pub.award %}
    <div><span class="pub-award">🏆 {% include term.html v=pub.award %}</span></div>
    {% endif %}
    <div class="publication-tags">
        {% for tag in pub.tags %}
        <span class="pub-tag {{ tag.class }}">{{ tag.text }}</span>
        {% endfor %}
    </div>
    <div class="publication-links">
        {% for link in pub.links %}
        {% assign lt = link.type | capitalize %}
        {% if link.type == "doi" %}{% assign lt = "DOI" %}{% endif %}
        {% if link.type == "archive DOI" %}{% assign lt = "Archive DOI" %}{% endif %}
        <a href="{{ link.url }}" class="pub-link" target="_blank">{{ link.icon }} {% include term.html v=lt %}</a>
        {% endfor %}
        <span class="abstract-toggle" id="toggle-{{ pub.id }}" onclick="toggleAbstract('{{ pub.id }}')">
            📖 <span class="t-en">{{ pub.abstract_label | default: "Abstract" }}</span><span class="t-vi">{{ pub.abstract_label_vi | default: "Tóm tắt" }}</span> <span class="arrow">▼</span>
        </span>
        <span class="bibtex-toggle" id="bibtex-toggle-{{ pub.id }}" onclick="toggleBibtex('{{ pub.id }}')">
            📋 BibTeX <span class="arrow">▼</span>
        </span>
        {% if pub.award_image != "" and pub.award_image %}
        <span class="award-toggle" id="award-toggle-{{ pub.id }}" onclick="toggleAward('{{ pub.id }}')">
            🏆 <span class="t-en">Award Photo</span><span class="t-vi">Ảnh giải thưởng</span> <span class="arrow">▼</span>
        </span>
        {% endif %}
    </div>
    {% if pub.award_image != "" and pub.award_image %}
    <div class="award-content" id="award-{{ pub.id }}">
        <div class="award-photo">
            <a href="{{ pub.award_image }}" target="_blank">
                <img src="{{ pub.award_image }}" alt="{{ pub.award }} — {{ pub.title }}" loading="lazy">
            </a>
        </div>
    </div>
    {% endif %}
    <div class="abstract-content" id="abstract-{{ pub.id }}">
        <div class="abstract-text">
            <strong><span class="t-en">{{ pub.abstract_label | default: "Abstract" }}:</span><span class="t-vi">{{ pub.abstract_label_vi | default: "Tóm tắt (bản gốc tiếng Anh)" }}:</span></strong><br><br>
            {{ pub.abstract }}
        </div>
    </div>
    <div class="bibtex-content" id="bibtex-{{ pub.id }}">
        <div class="bibtex-text">
            <button class="bibtex-copy" id="bibtex-copy-{{ pub.id }}" onclick="copyBibtex('{{ pub.id }}')">📋 <span class="t-en">Copy</span><span class="t-vi">Sao chép</span></button>
            <pre id="bibtex-text-{{ pub.id }}">{{ pub.bibtex }}</pre>
        </div>
    </div>
</div>
{% endfor %}
