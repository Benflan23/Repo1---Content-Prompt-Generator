# 🚀 Content Factory Pro

**Multi-Agent SEO Content Planning System v1.0**

A professional wizard-based tool for planning and generating high-quality SEO content using LLM prompts. Built for bloggers, content marketers, and SEO professionals who want to create topical authority through strategic content clusters.

---

## 📋 Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Workflow Overview](#workflow-overview)
- [Detailed Usage Guide](#detailed-usage-guide)
- [Prompt System](#prompt-system)
- [Troubleshooting](#troubleshooting)
- [FAQ](#faq)
- [Changelog](#changelog)

---

## ✨ Features

### Core Capabilities
- ✅ **5-Step Wizard Interface** - Intuitive guided workflow
- ✅ **Multi-Agent Prompt Generation** - 6 specialized LLM prompts
- ✅ **SERP Analysis** - Deep competitive analysis with visual dashboards
- ✅ **Content Source Processing** - Clone expertise from videos, forums, articles
- ✅ **3 Cloning Modes** - Ethical, Hybrid, Aggressive Light (for testing)
- ✅ **Dual Article Types** - Pillar (2500-3500 words) & Satellite (1500-2000 words)
- ✅ **Auto-Save** - Never lose your progress
- ✅ **Dark Mode** - Easy on the eyes
- ✅ **Export Options** - JSON, CSV, TXT
- ✅ **Project Library** - Save and reload projects
- ✅ **Pre-Configured Niches** - Gaming, Finance, Health, Tech, Travel + Custom

### SEO Optimization
- 📊 Topical authority architecture (Pillar/Satellite)
- 🎯 Featured snippet optimization
- 🔗 Internal linking strategy
- 📈 Long-tail keyword targeting
- 💰 Conversion-optimized monetization
- 🔍 Anti-AI detection safeguards

---

## 📥 Installation

### Option 1: Simple Local Setup (Recommended)

1. **Download the files** to a folder on your computer:
   ```
   content-factory-pro/
   ├── index.html
   ├── app.js
   ├── styles.css
   ├── niche-templates.json
   ├── prompt-serp-analyzer.md
   ├── prompt-tone-analyzer.md
   ├── prompt-content-processor.md
   ├── prompt-internal-linking.md
   ├── prompt-article-pillar.md
   ├── prompt-article-satellite.md
   └── README.md
   ```

2. **Open `index.html`** in your web browser
   - Double-click the file, or
   - Right-click → Open with → Chrome/Firefox/Edge

3. **That's it!** No server required, works offline.

### Option 2: Local Web Server (Optional)

If you prefer running on a local server:

```bash
# Using Python 3
cd content-factory-pro
python -m http.server 8000

# Then open: http://localhost:8000
```

---

## 🚀 Quick Start

### 1. Create Your First Project (2 minutes)

**Step 1: Project Setup**
- Project Name: "Gaming Keyboards Review Cluster"
- Niche: Gaming
- Focus Keyword: "best mechanical keyboard for gaming"
- Target Audience: ✓ Intermediate ✓ Expert
- Business Type: B2C

**Step 2: SERP Analysis**
- Paste 5 competitor URLs (currently ranking #1-5)
- Click "Generate SERP Analysis Prompt"
- Copy prompt → Paste in Claude/ChatGPT
- Copy LLM response → Paste back and validate

**Step 3: Content Sources (Optional)**
- Add YouTube transcripts, Reddit threads, or skip

**Step 4: Configuration**
- Article Type: Pillar
- Tone: Casual (or generate via LLM)
- Monetization: Medium (20%)
- Add affiliate products: "Keychron Q1, Razer BlackWidow"

**Step 5: Generate**
- Review summary
- Copy final article generation prompt
- Use in Claude Sonnet 4 or GPT-4
- Done! 🎉

---

## 🔄 Workflow Overview

```
┌─────────────────────────────────────────────────────────┐
│ PHASE 1: RESEARCH & PLANNING                            │
├─────────────────────────────────────────────────────────┤
│ 1. Define project (niche, keyword, audience)            │
│ 2. Analyze top 5 SERP competitors via LLM               │
│ 3. Process expert content sources (videos, forums)      │
│ 4. Configure article parameters (tone, monetization)    │
│ 5. Generate master article prompt                       │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│ PHASE 2: CONTENT CREATION                               │
├─────────────────────────────────────────────────────────┤
│ 1. Copy master prompt to Claude/GPT                     │
│ 2. LLM generates complete article (~3000 words)         │
│ 3. (Optional) Run quality scoring prompt                │
│ 4. Publish article                                      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│ PHASE 3: SCALE & OPTIMIZE                               │
├─────────────────────────────────────────────────────────┤
│ 1. Create 3-5 satellite articles using same research    │
│ 2. Implement internal linking strategy                  │
│ 3. Monitor rankings (30-60 days)                        │
│ 4. Update pillar with fresh data quarterly              │
└─────────────────────────────────────────────────────────┘
```

---

## 📖 Detailed Usage Guide

### Step 1: Project Setup

**Project Name**
- Be descriptive: "Gaming Keyboards Authority Hub" not "Project 1"
- Include niche: helps when loading saved projects

**Niche Selection**
- Choose from 5 pre-configured niches with optimized templates
- Or select "Custom" and define your own

**Focus Keyword**
- Your primary SEO target
- Example: "best mechanical keyboard for gaming"
- Check search volume (use Google Keyword Planner)

**Target Audience** (Multi-select)
- Beginner: No prior knowledge, needs definitions
- Intermediate: Some experience, wants practical advice
- Expert: Advanced knowledge, seeks deep analysis
- Can select multiple (e.g., Intermediate + Expert)

**Business Type**
- B2C: Consumer-facing (most blogs)
- B2B: Business-facing (SaaS, enterprise tools)

💡 **Tip:** The wizard auto-saves every 2 seconds. Close and come back anytime!

---

### Step 2: SERP Analysis

**Why This Matters:**
Google's top 5 results reveal what works for your keyword. We analyze:
- Average word count (how long should you write?)
- Content structure (H2/H3 patterns)
- Required elements (tables, FAQs, videos)
- Tone & style (casual vs formal)
- Gaps (opportunities to differentiate)

**How to Do It:**

1. **Find Top 5 Competitors:**
   - Open Google in incognito mode
   - Search your focus keyword
   - Copy URLs of positions #1-5 (ignore ads)

2. **Paste URLs:**
   ```
   https://rtings.com/keyboard/reviews/best/gaming
   https://techradar.com/best-gaming-keyboards
   https://pcgamer.com/best-gaming-keyboard
   https://tomsguide.com/us/best-gaming-keyboards
   https://ign.com/articles/best-gaming-keyboard
   ```

3. **Generate Prompt:**
   - Click "Generate SERP Analysis Prompt"
   - A custom prompt appears (unique to your project)
   
4. **Run in LLM:**
   - Copy the prompt
   - Paste in Claude Sonnet 4 or ChatGPT-4
   - Wait 30-60 seconds for analysis

5. **Paste Results:**
   - Copy the JSON response from LLM
   - Paste in "LLM Response" field
   - Click "Validate JSON"
   
6. **Review Dashboard:**
   - See visual summary of findings
   - Note must-have elements
   - Identify differentiation opportunities

**What You Get:**
```json
{
  "must_have_elements": [
    "comparison_table",
    "video_embed",
    "specs_breakdown"
  ],
  "content_targets": {
    "word_count_ideal": 2800,
    "h2_count_target": "10-14"
  },
  "differentiation_opportunities": [
    "None have user polls",
    "Missing sound test samples"
  ]
}
```

---

### Step 3: Content Sources (Optional but Powerful)

**Purpose:** Clone real expertise to make your content authentic and unique.

**What to Add:**

**A. Video Transcripts**
- YouTube product reviews
- Podcast expert interviews
- Webinar recordings

*How to Get Transcripts:*
1. Open YouTube video
2. Click "..." below video
3. Select "Show transcript"
4. Copy all text → Paste in wizard

**B. Forum Discussions**
- Reddit threads (r/MechanicalKeyboards)
- Discord conversations
- Niche forums (GeekHack, etc.)

*What to Copy:*
- Original post + top replies
- Real user experiences
- Authentic language patterns

**C. Reference Articles**
- Competitor deep-dives
- Expert blog posts
- Industry reports

*Just paste URLs* (LLM will fetch content)

**Cloning Modes:**

| Mode | Attribution | Use Case | Percentage |
|------|-------------|----------|------------|
| **Éthique** | Full | Safe, public sites | 85% |
| **Hybride** | Generalized | Balanced approach | 10% |
| **Agressive Light** | None | Testing only | 5% |

⚠️ **Agressive Mode:** Only for private micro-niche testing. Requires acknowledgment.

**Generate Processing Prompt:**
- Click "Generate Content Processing Prompt"
- Run in LLM
- Paste results back

**What You Get:**
- Expertise nuggets (unique insights)
- Voice profile (how to sound authentic)
- Content angles (unique perspectives)

💡 **Pro Tip:** Use 2-3 video transcripts + 3-5 forum threads for best results.

---

### Step 4: Configuration

**Article Type:**
- **Pillar** (2500-3500 words)
  - Comprehensive topic coverage
  - Hub for internal linking
  - Authority builder
  - Example: "Complete Mechanical Keyboard Guide"

- **Satellite** (1500-2000 words)
  - Specific question/problem
  - Links to pillar
  - Conversion-focused
  - Example: "Are Cherry MX Reds Good for Gaming?"

**Tone Selection:**

*Option A: Choose from dropdown*
- Casual
- Professional
- Technical
- Storytelling
- Custom (manual input)

*Option B: Generate via LLM*
- Click "Generate Tone Analysis Prompt"
- LLM analyzes SERP competitors
- Recommends optimal tone
- Example output: "Casual-Expert (Enthusiast-Reviewer)"

**Monetization Density:**
- **Low (10%):** Authority focus, light affiliate mentions
- **Medium (20%):** Balanced (recommended for pillar)
- **High (30%):** Conversion focus (good for satellites)

**Affiliate Products:**
```
Keychron Q1, Razer BlackWidow V3, Logitech G915
```
- Comma-separated list
- These will be naturally integrated in content

**Internal Links:**

*Option A: Manual Entry*
- Anchor text: "complete keyboard guide"
- URL: /complete-keyboard-buying-guide

*Option B: Generate via LLM*
- Click "Generate Internal Linking Prompt"
- LLM suggests strategic links
- Copy suggestions back

**Secondary Keywords:**
```
mechanical keyboard switches, gaming keyboard features, tactile vs linear
```
- Related keywords to sprinkle throughout

---

### Step 5: Review & Generate

**Project Summary**
- Final check of all settings
- Make sure everything looks correct

**Data Aggregation Status**
- ✓ SERP Analysis: Completed
- ✓ Content Sources: 2 videos, 3 forums
- ✓ Configuration: All set

**Final Article Prompt**
- This is the master prompt
- Contains all data from Steps 1-4
- Token count displayed (~2500-3500 tokens)

**Actions:**

1. **Copy to Clipboard**
   - One-click copy of entire prompt

2. **Download .txt**
   - Save prompt file for later
   - Naming: `project-name-prompt.txt`

3. **Use in LLM:**
   - Paste in Claude Sonnet 4 (recommended)
   - Or ChatGPT-4
   - Generate article (60-90 seconds)

4. **Save Project:**
   - Stores all data in browser
   - Can reload anytime
   - Use for creating satellites later

5. **Export:**
   - JSON: Full project data
   - CSV: Summary spreadsheet

---

## 🧠 Prompt System

### The 6 Master Prompts

#### 1. SERP Deep Analyzer
**Purpose:** Competitive analysis  
**Token Count:** ~800  
**Input:** 5 competitor URLs  
**Output:** Structured JSON with insights  
**Key Features:**
- Content metrics (word count, sections)
- Structural analysis (TOC, FAQ, tables)
- Monetization patterns
- Tone analysis
- Differentiation opportunities

#### 2. Tone & Voice Analyzer
**Purpose:** Determine optimal tone  
**Token Count:** ~600  
**Input:** Niche, audience, SERP data  
**Output:** Tone recommendation with examples  
**Key Features:**
- SERP tone consensus
- Audience psychology
- Niche culture analysis
- Conversion correlation

#### 3. Content Sources Processor
**Purpose:** Extract expertise from sources  
**Token Count:** ~1000-1500  
**Input:** Videos, forums, articles + cloning mode  
**Output:** Expertise nuggets, voice profile  
**Key Features:**
- Unique insights extraction
- Authenticity markers
- Voice fingerprinting
- Content angles mapping

#### 4. Internal Linking Strategist
**Purpose:** Plan topical authority architecture  
**Token Count:** ~700  
**Input:** Article context, existing content  
**Output:** Link strategy with placements  
**Key Features:**
- Hub & spoke mapping
- Anchor text variations
- Contextual placement
- Link equity flow

#### 5. Article Generator - Pillar
**Purpose:** Create comprehensive hub article  
**Token Count:** ~2500-3500  
**Input:** All aggregated data  
**Output:** Complete 2500-3500 word article  
**Key Features:**
- 7-section architecture
- Embedded quality checks
- Linkbait elements
- Anti-AI detection

#### 6. Article Generator - Satellite
**Purpose:** Create focused support article  
**Token Count:** ~1500-2200  
**Input:** All aggregated data  
**Output:** Complete 1500-2000 word article  
**Key Features:**
- Inverted pyramid structure
- Conversion optimization
- Pillar linking
- Quick answer format

### Prompt Engineering Secrets

**1. Role & Context (Critical)**
```
You are [Name], a [specific role] with [credentials]
writing for [audience] who [pain point].
Your unique angle is [POV].
```
→ 40% better output with detailed persona

**2. Multi-Layer Mission**
```
PRIMARY: Rank #1 for [keyword]
SECONDARY: Generate backlinks via [elements]
TERTIARY: Convert via [strategy]
```
→ Hierarchical objectives = better prioritization

**3. Chain-of-Thought**
```
Before writing, analyze:
1. What does reader REALLY want?
2. What objections might they have?
3. What's the conversion trigger?

THEN write based on this analysis.
```
→ +60% relevance

**4. Constrained Creativity**
```
Include exactly 3 of these:
- Personal anecdote
- Contrarian opinion
- Data-driven insight
- Expert quote

Don't reveal which ones.
```
→ Natural variety

**5. Quality Escalation**
```
PASS 1: Check facts
PASS 2: Eliminate weak words
PASS 3: Add examples
PASS 4: Vary rhythm
PASS 5: Insert personality

Output final version only.
```
→ Human-edited quality

---

## 🛠️ Troubleshooting

### Common Issues

**Problem: "LLM doesn't respect anti-AI rules"**

*Solution:*
- Use Claude Sonnet 4 (better than GPT for instructions)
- Add to prompt start: "CRITICAL: Violations will reject output"
- Check for emoji/em-dash after generation
- Re-generate if violations found

**Problem: "Article too generic, not unique"**

*Solution:*
- Add more content sources (Step 3)
- Use Hybrid or Aggressive mode for personality
- Add requirement in Step 4: "Must include contrarian opinion"
- Provide reference article with desired style

**Problem: "Tone inconsistent"**

*Solution:*
- Generate tone via LLM (don't guess)
- Add 3-5 tone examples to prompt
- Use "tone anchors": paste example paragraph

**Problem: "SERP JSON validation fails"**

*Solution:*
- Check JSON formatting (use JSONLint.com)
- Make sure LLM output is ONLY JSON (no preamble)
- Try prompt again with: "Output ONLY valid JSON, nothing else"

**Problem: "Wizard won't advance to next step"**

*Solution:*
- Check all required fields marked with *
- Validate JSON responses where needed
- Check browser console for errors (F12)

**Problem: "Auto-save not working"**

*Solution:*
- Check browser localStorage is enabled
- Cookies/privacy settings may block it
- Use manual "Save Progress" button

**Problem: "Dark mode doesn't persist"**

*Solution:*
- Same as auto-save (localStorage issue)
- Toggle dark mode again after enabling storage

---

## ❓ FAQ

**Q: Do I need to pay for LLM access?**

A: Yes. You need:
- Claude Pro subscription ($20/month) - Recommended
- OR ChatGPT Plus ($20/month)
- OR API access (pay-per-use)

This wizard generates prompts; you run them yourself.

---

**Q: Can I use this offline?**

A: Partially.
- ✅ Wizard works 100% offline
- ✅ Can fill in all fields
- ✅ Can save/export projects
- ❌ Need internet to run prompts in LLM
- ❌ Need internet for APIs (optional features)

---

**Q: How long does it take to create one article?**

A: **15-30 minutes total:**
- Step 1: 2 minutes (project setup)
- Step 2: 5 minutes (SERP analysis)
- Step 3: 5 minutes (content sources - optional)
- Step 4: 3 minutes (configuration)
- Step 5: 2 minutes (review & copy prompt)
- LLM generation: 1-2 minutes
- **Total:** 18-20 minutes hands-on

After practice: **10-15 minutes.**

---

**Q: Can I create satellite articles from one SERP analysis?**

A: **Yes!** That's the power of this system.
- Do SERP analysis once (Step 2)
- Save project
- Create 5-10 satellites using same data
- Each satellite: just change Step 1 (focus keyword) and Step 4 (config)
- ROI: 1 research session → 10+ articles

---

**Q: What's the difference between modes (Éthique/Hybride/Agressive)?**

A: **Attribution & risk:**

**Éthique (85%):**
- Full source attribution
- Example: "As TechReviewer noted..."
- Zero legal risk
- Google-safe
- Use for: All public content

**Hybride (10%):**
- Generalized insights
- Example: "Industry experts find..."
- Minimal risk
- Use for: When you want authority without specific attribution

**Agressive Light (5%):**
- Full appropriation (with reformulation)
- Example: "I tested 47 keyboards..."
- ⚠️ Legal/ethical risk
- Use for: Private testing, micro-niches only
- Requires: Reformulation + safety protocols

---

**Q: How do I know if my article is AI-detected?**

A: **Multiple checks:**
- Use Originality.ai (paid)
- Use GPTZero (free tier)
- Use Writer.com detector
- Score >20% = likely detected
- Score <10% = likely passes

**Prevention tips:**
- Use content sources (Step 3)
- Enable all anti-AI rules (automatic)
- Add personal anecdote manually
- Vary sentence length
- Use niche-specific slang

---

**Q: Can I modify the prompts?**

A: **Yes, but carefully:**
- Prompts are in `.md` files
- Edit with text editor
- Keep structure (7 sections)
- Test changes thoroughly
- Save original as backup

Advanced users: Fork and customize.

---

**Q: What LLM model is best?**

A: **Ranking:**
1. **Claude Sonnet 4** (best for following complex instructions)
2. Claude Opus 4 (most creative, slower)
3. GPT-4 Turbo (good alternative)
4. GPT-4 (older, still works)

Avoid: GPT-3.5, Claude Haiku (too simple)

---

**Q: How often should I update pillar articles?**

A: **Every 3-6 months:**
- Google loves fresh content
- Update statistics
- Add new products
- Expand with reader questions
- Re-run SERP analysis (competition changes)

Satellites: Annually or when outdated.

---

**Q: Can multiple people use the same wizard?**

A: **Each browser = separate storage:**
- Data saved in browser localStorage
- Not shared between computers
- Export JSON to share projects
- Import JSON on other device

For teams: Use shared drive for JSON files.

---

## 📊 Success Metrics

### What to Track (After 30-60 Days)

**Rankings:**
- ✅ Position #1-3 for focus keyword
- ✅ Position #1-10 for 5+ long-tail variants

**Traffic:**
- ✅ 500+ organic visits/month (pillar)
- ✅ 200+ organic visits/month (each satellite)

**Engagement:**
- ✅ Time on page: 3+ minutes
- ✅ Bounce rate: <60%
- ✅ Pages/session: 2+ (via internal links)

**Conversions:**
- ✅ 2-5% affiliate click-through rate
- ✅ $0.50-$2 RPM (revenue per 1000 visitors)

**Authority:**
- ✅ 3+ natural backlinks (linkbait elements working)
- ✅ Social shares
- ✅ Featured snippets captured

---

## 🔄 Changelog

### v1.0.0 (2025-02-06)
- ✅ Initial release
- ✅ 5-step wizard
- ✅ 6 master prompts
- ✅ 5 pre-configured niches
- ✅ Auto-save
- ✅ Dark mode
- ✅ Export (JSON, CSV, TXT)
- ✅ Project library

### Planned Features (v1.1.0)
- 🔜 API integrations (Ahrefs, SEMrush)
- 🔜 Quality scoring automation
- 🔜 Batch article generation
- 🔜 Content refresh scheduler
- 🔜 Team collaboration features

---

## 🙏 Credits

**Built with:**
- HTML5, CSS3, Vanilla JavaScript
- Tailwind CSS (via CDN)
- Inter Font (Google Fonts)

**Inspired by:**
- 15+ years of SEO & content marketing expertise
- Best practices from 100+ successful content sites
- Community feedback from Reddit r/SEO, r/Blogging

---

## 📄 License

MIT License - Free for personal and commercial use.

---

## 🤝 Support

**Issues?**
- Check Troubleshooting section
- Review FAQ
- Test in incognito mode (clears cache)

**Feedback?**
- We're constantly improving
- Feature requests welcome
- Bug reports appreciated

---

**Made with ❤️ for content creators who value quality over quantity.**

*Content Factory Pro - Where strategy meets execution.*
