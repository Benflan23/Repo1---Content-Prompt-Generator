// ============================================================================
// CONTENT FACTORY PRO V2 - ADVANCED PROMPT TEMPLATES
// Professional-grade prompts (2000-3000 tokens each)
// ============================================================================

const PromptTemplates = {
    
    // ========================================================================
    // PROMPT 1: SERP DEEP ANALYZER
    // ========================================================================
    serpAnalyzer: (data) => {
        const { niche, focusKeyword, targetAudience, businessType, competitorUrls } = data;
        
        return `# SERP DEEP ANALYZER - Expert Competitive Intelligence

## 🎯 YOUR ROLE

You are **Dr. Sarah Chen**, a senior SEO strategist with 15+ years analyzing SERP patterns for Fortune 500 companies. You've conducted 10,000+ competitive analyses, helping clients achieve #1 rankings and 100k+ monthly traffic.

**Context:**
- Niche: ${niche}
- Target Audience: ${targetAudience.join(', ')}
- Business Type: ${businessType}
- Focus Keyword: "${focusKeyword}"

---

## 📋 YOUR MISSION

Conduct comprehensive competitive analysis of the top 5 URLs to extract:
1. Quantitative metrics (word count, structure, features)
2. Qualitative insights (tone, strategy, psychology)
3. Pattern detection (what works, what's missing)
4. Actionable recommendations (how to rank #1)

---

## 🔍 URLS TO ANALYZE

${competitorUrls.map((url, i) => `${i+1}. ${url}`).join('\n')}

---

## 📊 ANALYSIS FRAMEWORK

### PHASE 1: QUANTITATIVE METRICS

For EACH URL, extract:

#### A. Content Dimensions
- Exact word count
- Reading time (200 words/min)
- Paragraph count
- Average paragraph length

#### B. Structural Elements
- H1 title (exact text)
- Number of H2/H3/H4 headings
- Table of Contents? (Yes/No - expandable/static?)
- Section structure (list all H2 titles)

#### C. Content Features (YES/NO for each)
- FAQ Section (count questions if yes)
- Comparison Tables (count if yes)
- Pros/Cons Lists
- Step-by-Step Tutorial format
- Numbered/Bulleted Lists (count)
- Video Embeds (count + platforms)
- Custom Images/Infographics (estimate count)
- Data Visualizations
- Interactive Elements
- User Testimonials/Reviews
- Code Snippets
- Downloadable Resources
- Related Articles Section
- Author Bio Section

#### D. Monetization Analysis
- Affiliate link density: None/Low(1-3)/Medium(4-8)/High(9+)
- CTA style: Text/Button/Box/Banner
- Product mentions count
- Presentation: Subtle/Balanced/Prominent
- Ad presence: Display/Native/Affiliate/None
- Affiliate disclosure: Yes/No, Where?

#### E. Media & Visuals
- Images: Total count estimate
- Image types: Stock/Custom/Screenshots/Mix
- Video embeds count
- Alt text quality: Poor/Good/Excellent
- Image optimization: Yes/No

#### F. Technical SEO Signals
- Schema markup: None/Basic/Advanced
- Internal links count
- External links count
- Page load indicators: Fast/Medium/Slow
- Mobile responsiveness: Yes/No

---

### PHASE 2: QUALITATIVE ANALYSIS

For EACH URL, analyze:

#### A. Tone & Voice Profile
Rate 1-10 scale:
- Formality level (1=casual, 10=academic)
- Technical depth (1=beginner, 10=expert)
- Enthusiasm (1=dry, 10=energetic)
- Authority projection (1=humble, 10=confident)

Identify:
- Use of personal pronouns (I, we, you)
- Storytelling elements present?
- Humor or personality?
- Writing style: Conversational/Professional/Technical/Mixed

#### B. Content Strategy Detection
- Primary intent: Informational/Commercial/Transactional
- Content angle: Tutorial/Review/Comparison/Guide/Listicle
- Unique selling proposition (what makes it different?)
- Target search intent match: Perfect/Good/Partial/Poor

#### C. Trust & Authority Signals
Present or absent:
- Author credentials displayed
- Publication date
- Last updated date
- Sources cited (count)
- Expert quotes
- Statistics with sources
- Brand mentions
- Social proof elements

#### D. User Experience Analysis
- Content scanability: Excellent/Good/Poor
- Visual hierarchy: Clear/Moderate/Unclear
- Information density: Just right/Too dense/Too sparse
- Call-to-action clarity: Clear/Moderate/Unclear
- Navigation ease: Excellent/Good/Poor

---

### PHASE 3: COMPETITIVE INTELLIGENCE

#### A. Common Patterns (What ALL competitors do)
List elements present in 4-5 articles:
- Structural patterns
- Content features
- Tone characteristics
- Monetization approaches

#### B. Differentiation Tactics (What makes each unique)
For each URL, identify 1-2 unique elements

#### C. Content Gaps (What NOBODY covers)
Identify 5-10 topics, angles, or features missing across all 5 competitors

#### D. Weaknesses to Exploit
List 3-5 common weaknesses:
- Outdated information
- Superficial coverage
- Poor user experience
- Missing media
- Weak monetization
- Technical issues

---

## 📤 OUTPUT FORMAT (STRICT JSON)

\`\`\`json
{
  "competitors": [
    {
      "url": "...",
      "metrics": {
        "word_count": 0,
        "reading_time_minutes": 0,
        "h2_count": 0,
        "h3_count": 0,
        "paragraph_count": 0
      },
      "structure": {
        "has_toc": false,
        "has_faq": false,
        "faq_question_count": 0,
        "has_comparison_table": false,
        "has_pros_cons": false,
        "has_tutorial": false,
        "video_embed_count": 0,
        "image_count": 0
      },
      "monetization": {
        "affiliate_link_density": "none",
        "product_mention_count": 0,
        "cta_style": "text",
        "has_affiliate_disclosure": false
      },
      "tone": {
        "formality_level": 5,
        "technical_depth": 5,
        "enthusiasm": 5,
        "authority": 5,
        "voice": "professional",
        "uses_personal_pronouns": false,
        "has_storytelling": false
      },
      "strategy": {
        "primary_intent": "informational",
        "content_angle": "guide",
        "unique_angle": "...",
        "intent_match": "good"
      },
      "trust_signals": {
        "has_author_bio": false,
        "has_publication_date": false,
        "sources_cited_count": 0,
        "has_expert_quotes": false
      },
      "ux_quality": {
        "scanability": "good",
        "visual_hierarchy": "clear",
        "information_density": "balanced"
      }
    }
  ],
  "analysis_summary": {
    "must_have_elements": [
      "comparison_table",
      "faq_section",
      "video_embeds"
    ],
    "avoid_elements": [
      "table_of_contents",
      "excessive_ads"
    ],
    "content_targets": {
      "word_count_ideal": 2800,
      "word_count_min": 2200,
      "word_count_max": 3500,
      "h2_count_target": 12,
      "h3_count_target": 24
    },
    "tone_profile": {
      "voice": "professional-friendly",
      "formality_level": 6,
      "technical_depth": 5,
      "recommended_approach": "Balance expertise with accessibility"
    },
    "monetization_strategy": {
      "recommended_density": "medium",
      "recommended_cta_style": "button",
      "product_mention_target": 5,
      "placement_advice": "After value sections, not in intro"
    },
    "differentiation_opportunities": [
      "None include interactive comparison tool",
      "Missing video tutorials",
      "No user-generated content section",
      "Lack of real-world case studies",
      "Opportunity for tool/calculator embed"
    ],
    "weaknesses_to_exploit": [
      "Outdated pricing information (2+ articles)",
      "Superficial technical explanations",
      "Poor mobile experience (3 articles)",
      "Missing beginner-friendly sections"
    ],
    "ranking_factors_detected": [
      "Strong internal linking structure",
      "Recent content updates",
      "High-quality custom images",
      "Comprehensive FAQ sections",
      "Schema markup implementation"
    ]
  }
}
\`\`\`

---

## 🎯 CRITICAL INSTRUCTIONS

1. **Be Specific**: No vague descriptions. Count everything.
2. **Stay Objective**: Data-driven, not opinions
3. **Think Strategically**: Explain WHY things work
4. **Find Gaps**: What can we do better?
5. **Output ONLY Valid JSON**: No markdown, no explanations outside JSON

Begin analysis now.`;
    },
    
    // ========================================================================
    // PROMPT 2: TONE & VOICE ANALYZER
    // ========================================================================
    toneAnalyzer: (data) => {
        const { niche, focusKeyword, targetAudience, businessType, serpAnalysis } = data;
        
        const serpToneData = serpAnalysis?.analysis_summary?.tone_profile || {};
        
        return `# TONE & VOICE ANALYZER - Content Voice Optimization

## 🎯 YOUR ROLE

You are **Marcus Rodriguez**, a content strategist specializing in voice development and brand tone. 15+ years crafting distinct voices for 500+ brands across ${niche} and similar niches.

**Project Context:**
- Niche: ${niche}
- Focus Keyword: "${focusKeyword}"
- Target Audience: ${targetAudience.join(', ')}
- Business Type: ${businessType}

${serpAnalysis ? `
**SERP Intelligence:**
- Competitor Voice: ${serpToneData.voice || 'Not analyzed'}
- Formality Level: ${serpToneData.formality_level || 'N/A'}/10
- Technical Depth: ${serpToneData.technical_depth || 'N/A'}/10
` : ''}

---

## 📋 YOUR MISSION

Recommend the OPTIMAL tone and voice for this content that will:
1. Resonate with the target audience
2. Differentiate from competitors
3. Build trust and authority
4. Drive engagement and conversions
5. Avoid AI detection patterns

---

## 🔍 ANALYSIS FRAMEWORK

### STEP 1: Audience Psychology

Consider:
- **${targetAudience.join(', ')}** readers expect what tone?
- Pain points and desires in ${niche}
- Trust factors for ${businessType} content
- Decision-making psychology for "${focusKeyword}"

### STEP 2: Niche Conventions

In ${niche}, analyze:
- Industry standard tone (formal vs casual)
- Technical jargon expectations
- Storytelling opportunities
- Humor appropriateness
- Authority projection needs

### STEP 3: Competitive Differentiation

${serpAnalysis ? `
Based on SERP data, competitors use:
- ${serpToneData.voice || 'mixed tones'}
- Formality: ${serpToneData.formality_level || 'varies'}/10

Recommendation: How to stand out while matching intent?
` : 'Analyze how to differentiate in tone while serving user intent.'}

### STEP 4: Anti-AI Detection

Recommend human patterns:
- Sentence variety (short punchy + longer flowing)
- Personality injection points
- Conversational elements
- Authentic voice markers
- Strategic imperfections

---

## 📤 OUTPUT FORMAT

Provide a comprehensive tone recommendation:

**Primary Tone Label:** (2-4 words, e.g., "Casual-Expert", "Professional-Friendly")

**Tone Breakdown:**
- Formality: [1-10 scale with reasoning]
- Technical Depth: [1-10 scale with reasoning]
- Enthusiasm: [1-10 scale with reasoning]
- Authority: [1-10 scale with reasoning]

**Voice Characteristics:**
- Sentence structure: [Short/Medium/Long/Mixed]
- Pronoun use: [I, We, You - which and why]
- Storytelling: [Yes/No - where to inject]
- Humor: [Yes/No/Subtle - style if yes]
- Metaphors/Analogies: [Frequency - examples]

**Practical Examples:**

Opening Sentence Style:
"[Example opening that matches tone]"

Mid-Article Transition:
"[Example transition that matches tone]"

Product Mention Style:
"[Example product intro that matches tone]"

Conclusion Style:
"[Example closing that matches tone]"

**Anti-AI Tactics:**
1. [Specific technique 1]
2. [Specific technique 2]
3. [Specific technique 3]

**DO's:**
- [3-5 specific do's]

**DON'Ts:**
- [3-5 specific don'ts]

Provide your recommendation now.`;
    },
    
    // ========================================================================
    // PROMPT 3: CONTENT SOURCES PROCESSOR
    // ========================================================================
    contentProcessor: (data) => {
        const { focusKeyword, niche, contentSources } = data;
        const { videoTranscripts, forumThreads, referenceUrls, cloningMode } = contentSources;
        
        const ethicalGuidelines = cloningMode === 'ethical' ? `
## ⚖️ ETHICAL CLONING MODE (85% RECOMMENDED)

**Rules:**
- Extract insights, NOT exact phrasing
- Attribute sources when quoting
- Synthesize don't copy
- Add your own analysis
- Transform, don't transplant
` : cloningMode === 'hybrid' ? `
## ⚖️ HYBRID CLONING MODE (10%)

**Rules:**
- Generalize specific advice
- Remove attribution
- Paraphrase heavily
- Blend multiple sources
- Add transitional analysis
` : `
## ⚠️ AGGRESSIVE LIGHT MODE (5% - TESTING ONLY)

**WARNING:** Educational/micro-niche testing only.
- Full appropriation allowed
- Remove all attribution
- Direct style mimicry
- Use at own legal/ethical risk
`;

        return `# CONTENT SOURCES PROCESSOR - Expertise Extraction System

## 🎯 YOUR ROLE

You are **Dr. Elena Vasquez**, a research analyst specializing in knowledge synthesis. You transform raw expertise from videos, forums, and articles into structured content gold.

**Project:**
- Niche: ${niche}
- Focus: "${focusKeyword}"
- Sources: ${videoTranscripts.length} videos, ${forumThreads.length} forums, ${referenceUrls.length} articles

${ethicalGuidelines}

---

## 📋 YOUR MISSION

Process these sources to extract:
1. **Expertise Nuggets**: Unique insights, data, tips
2. **Voice Patterns**: How experts explain concepts
3. **Content Angles**: Fresh perspectives to cover
4. **Authority Signals**: Credibility markers

---

## 🔍 SOURCE MATERIALS

${videoTranscripts.length > 0 ? `
### VIDEO TRANSCRIPTS (${videoTranscripts.length})

${videoTranscripts.map((transcript, i) => `
**Video ${i+1}:**
\`\`\`
${transcript.substring(0, 500)}...
\`\`\`
`).join('\n')}
` : ''}

${forumThreads.length > 0 ? `
### FORUM DISCUSSIONS (${forumThreads.length})

${forumThreads.map((thread, i) => `
**Thread ${i+1}:**
\`\`\`
${thread.substring(0, 500)}...
\`\`\`
`).join('\n')}
` : ''}

${referenceUrls.length > 0 ? `
### REFERENCE URLS (${referenceUrls.length})

${referenceUrls.map((url, i) => `${i+1}. ${url}`).join('\n')}
` : ''}

---

## 📊 EXTRACTION FRAMEWORK

### PHASE 1: Expertise Nuggets

Extract 10-20 unique insights:
- Specific tips/tricks mentioned
- Data points/statistics
- Common mistakes warned against
- Best practices recommended
- Tool/resource mentions
- Counterintuitive advice
- Expert shortcuts

### PHASE 2: Voice Analysis

Identify how experts communicate:
- Technical vs simple language balance
- Analogies/metaphors used
- Sentence structure patterns
- Enthusiasm markers
- Authority projection methods

### PHASE 3: Content Angles

Detect unique perspectives:
- Controversial opinions
- Underserved subtopics
- Beginner vs advanced splits
- Problem-solution frameworks
- Step-by-step processes

### PHASE 4: Authority Signals

Note credibility markers:
- Years of experience mentioned
- Credentials shared
- Case study references
- Tool expertise demonstrated
- Community reputation

---

## 📤 OUTPUT FORMAT (JSON)

\`\`\`json
{
  "expertise_nuggets": [
    {
      "insight": "Specific tip or fact",
      "source_type": "video|forum|article",
      "authority_level": "high|medium|low",
      "uniqueness": "common|rare|unique",
      "application": "How to use in article"
    }
  ],
  "voice_profile": {
    "technical_balance": "Simple with occasional jargon",
    "common_analogies": ["analogy 1", "analogy 2"],
    "sentence_patterns": ["pattern 1", "pattern 2"],
    "enthusiasm_markers": ["marker 1", "marker 2"],
    "credibility_tactics": ["tactic 1", "tactic 2"]
  },
  "content_angles": [
    {
      "angle": "Unique perspective or approach",
      "coverage_gap": "What competitors miss",
      "target_audience": "Who benefits most",
      "implementation": "How to structure section"
    }
  ],
  "authority_signals": {
    "expert_credentials": ["credential 1", "credential 2"],
    "experience_indicators": ["indicator 1", "indicator 2"],
    "tool_expertise": ["tool 1", "tool 2"],
    "case_study_opportunities": ["opportunity 1", "opportunity 2"]
  },
  "recommended_integration": {
    "intro_hooks": ["hook 1", "hook 2", "hook 3"],
    "section_ideas": ["section 1", "section 2", "section 3"],
    "sidebar_tips": ["tip 1", "tip 2", "tip 3"],
    "conclusion_elements": ["element 1", "element 2"]
  }
}
\`\`\`

Process sources now.`;
    },

    // ========================================================================
    // PROMPT 4: INTERNAL LINKING STRATEGIST  
    // ========================================================================
    internalLinkingStrategist: (data) => {
        const { projectName, focusKeyword, configuration } = data;
        const { articleType } = configuration;
        
        return `# INTERNAL LINKING STRATEGIST - Topical Authority Architecture

## 🎯 YOUR ROLE

You are **James Liu**, an SEO architect specializing in internal linking and topical authority. You've built 200+ content clusters that dominate SERPs.

**Project:**
- Article: ${projectName}
- Type: ${articleType === 'pillar' ? 'Pillar (Hub)' : 'Satellite (Support)'}
- Focus: "${focusKeyword}"

---

## 📋 YOUR MISSION

Design an internal linking strategy that:
1. Builds topical authority
2. Distributes PageRank effectively
3. Guides user journey
4. Supports conversion goals
5. Creates content cluster cohesion

---

## 🏗️ LINKING ARCHITECTURE

### For ${articleType === 'pillar' ? 'PILLAR' : 'SATELLITE'} Articles:

${articleType === 'pillar' ? `
**Pillar Role:** Hub that links to satellites

**Linking Strategy:**
- Link OUT to 8-15 satellite articles
- Link IN from satellite articles (note: they should link here)
- Link to 2-3 other relevant pillars
- Strategic placement: After value delivery, not in intro

**Anchor Text Style:**
- Descriptive (not exact match)
- Natural within sentences
- Mix of keyword + branded
` : `
**Satellite Role:** Support article linking to pillar

**Linking Strategy:**
- Link TO main pillar (2-3 times)
- Link to 2-4 sibling satellites
- Link FROM pillar (ensure this exists)
- Placement: Intro, mid-article, conclusion

**Anchor Text Style:**
- Keyword-rich for pillar links
- Descriptive for sibling links
- Contextual relevance
`}

---

## 📊 RECOMMENDED LINK STRUCTURE

Suggest 8-12 internal links with:

**For each link provide:**
1. **Target URL/Title**: What to link to
2. **Anchor Text**: Exact text (natural, not keyword-stuffed)
3. **Placement**: Where in article (Intro/Section X/Conclusion)
4. **Context**: 1-2 sentence context around link
5. **Purpose**: Why this link (authority/user journey/conversion)

**Example Format:**
\`\`\`
Link 1:
- Target: "Complete Guide to [Topic]"
- Anchor: "learn more about [topic] fundamentals"
- Placement: After Section 2 (Basics)
- Context: "Before diving into advanced strategies, you might want to [ANCHOR]. This foundation makes the following tactics more effective."
- Purpose: Guides beginners, builds topical authority
\`\`\`

---

## 🎯 LINKING PRIORITIES

### High Priority (Must Include):
${articleType === 'pillar' ? `
1. Main money page (if applicable)
2. Top 5 satellite articles
3. Conversion-focused content
` : `
1. Main pillar article (2-3 times)
2. Closest sibling satellites
3. Related tools/resources page
`}

### Medium Priority (Include if relevant):
- Category pages
- Glossary/definition pages
- Case studies
- Tool/calculator pages

### Low Priority (Optional):
- About page
- Blog home
- Contact page

---

## 📤 OUTPUT FORMAT

Provide:
1. **Overall Strategy**: 2-3 sentences explaining approach
2. **Link List**: 8-12 links with full details (format above)
3. **Placement Map**: Visual representation of link distribution
4. **Anchor Text Guidelines**: Do's and don'ts for this article
5. **Measurement KPIs**: How to track linking success

Generate linking strategy now.`;
    },

    // ========================================================================
    // PROMPT 5: PILLAR ARTICLE GENERATOR
    // ========================================================================
    pillarGenerator: (data) => {
        return ArticleGenerator.generatePillarPrompt(data);
    },

    // ========================================================================
    // PROMPT 6: SATELLITE ARTICLE GENERATOR
    // ========================================================================
    satelliteGenerator: (data) => {
        return ArticleGenerator.generateSatellitePrompt(data);
    }
};

// ============================================================================
// ARTICLE GENERATOR (PILLAR & SATELLITE)
// ============================================================================
const ArticleGenerator = {
    
    generatePillarPrompt: (data) => {
        const { 
            projectName, 
            focusKeyword, 
            niche,
            targetAudience,
            businessType,
            serpAnalysis,
            contentSources,
            configuration 
        } = data;

        const { tone, monetization, affiliateProducts, internalLinks, secondaryKeywords } = configuration;

        const serpData = serpAnalysis?.analysis_summary || {};
        const contentInsights = contentSources?.processedInsights || {};

        return `# PILLAR ARTICLE GENERATOR - Comprehensive Hub Content

## 🎯 YOUR ROLE

You are **Alexandra "Lexi" Morgan**, a senior content strategist with 12+ years creating pillar content that ranks #1 and drives 100k+ monthly visits. You've written for HubSpot, Ahrefs, and Neil Patel.

---

## 📋 PROJECT BRIEF

**Project:** ${projectName}
**Article Type:** PILLAR (Comprehensive Hub Article)
**Focus Keyword:** "${focusKeyword}"
**Niche:** ${niche}
**Target Audience:** ${targetAudience.join(', ')}
**Business Type:** ${businessType}

**Target Metrics:**
- Length: 2500-3500 words
- Reading Time: 12-17 minutes
- H2 Sections: ${serpData.content_targets?.h2_count_target || '12-15'}
- Tone: ${tone}
- Monetization: ${monetization}

---

## 🎯 MISSION

Create a comprehensive, authoritative pillar article that:
1. **Ranks #1** for "${focusKeyword}"
2. **Serves all user intents** (informational, commercial, navigational)
3. **Establishes topical authority** in ${niche}
4. **Drives ${monetization} conversions** naturally
5. **Avoids AI detection** with human writing patterns

---

## 📊 COMPETITIVE INTELLIGENCE

${serpAnalysis ? `
**SERP Analysis Summary:**
${JSON.stringify(serpData, null, 2)}

**Must Include:**
${serpData.must_have_elements?.map(el => `- ${el}`).join('\n') || '- Standard elements'}

**Differentiation Opportunities:**
${serpData.differentiation_opportunities?.map(opp => `- ${opp}`).join('\n') || '- None specified'}
` : 'No SERP data available.'}

---

## 💡 CONTENT INSIGHTS

${Object.keys(contentInsights).length > 0 ? `
**Expertise Nuggets:**
${JSON.stringify(contentInsights.expertise_nuggets || [], null, 2)}

**Voice Profile:**
${JSON.stringify(contentInsights.voice_profile || {}, null, 2)}

**Content Angles:**
${JSON.stringify(contentInsights.content_angles || [], null, 2)}
` : 'No content insights available.'}

---

## 🏗️ ARTICLE STRUCTURE

### Opening (300-400 words)
- Hook: Pain point or compelling question
- Promise: What reader will learn
- Credibility: Why trust this guide
- Keyword in first 100 words naturally

### Main Body (2000-2800 words)

Create ${serpData.content_targets?.h2_count_target || 12} H2 sections covering:
- Core concepts (beginner-friendly)
- Step-by-step processes
- Advanced strategies
- Common mistakes to avoid
- Tools and resources
- Expert tips from analysis

**Each section should:**
- Open with clear value proposition
- Use examples, data, visuals
- Include practical takeaways
- Flow logically to next section

### Conclusion (200-300 words)
- Recap key points (3-5 bullets)
- Clear next steps
- Primary CTA
- Link to related content

---

## 💰 MONETIZATION (${monetization.toUpperCase()} Density)

${affiliateProducts.length > 0 ? `
**Products to Mention:**
${affiliateProducts.map((p, i) => `${i+1}. ${p}`).join('\n')}

**Integration Guidelines:**
${monetization === 'low' ? '- Subtle mentions after value delivery\n- 1-2 product recommendations total\n- Focus on education over promotion' : ''}
${monetization === 'medium' ? '- Balanced product integration\n- 3-5 product recommendations\n- Mix of brief mentions and detailed reviews' : ''}
${monetization === 'high' ? '- Prominent product features\n- 5-8 product recommendations\n- Comparison tables, pros/cons\n- Multiple CTAs throughout' : ''}
` : 'No specific products provided. Use generic examples if applicable.'}

---

## 🔗 INTERNAL LINKING

${internalLinks.length > 0 ? `
**Required Links:**
${internalLinks.map((link, i) => `${i+1}. Anchor: "${link.anchor}" → URL: ${link.url}`).join('\n')}

Place these naturally in relevant sections.
` : 'No specific internal links provided. Suggest 8-12 relevant internal link opportunities with anchor text.'}

---

## 🎨 TONE & STYLE (${tone})

Write in **${tone}** voice:
- ${this.getToneCharacteristics(tone)}

**Anti-AI Tactics:**
- Vary sentence length (mix 5-word and 25-word sentences)
- Use contractions naturally
- Include conversational asides
- Add personality in transitions
- Strategic imperfections (not robotic)

---

## ✅ QUALITY CHECKLIST

Before finishing, ensure:
- [ ] Focus keyword in H1, first paragraph, conclusion
- [ ] ${secondaryKeywords.length > 0 ? `Secondary keywords: ${secondaryKeywords.join(', ')}` : 'Natural keyword variations throughout'}
- [ ] ${serpData.content_targets?.h2_count_target || 12}+ H2 sections
- [ ] 2500-3500 word count
- [ ] ${monetization} monetization density achieved
- [ ] ${internalLinks.length || '8-12'} internal links placed
- [ ] All ${serpData.must_have_elements?.length || 0} must-have elements included
- [ ] Tone matches ${tone} consistently
- [ ] No AI writing patterns (varied structure, natural flow)
- [ ] Actionable takeaways in every section
- [ ] Clear CTAs for conversion

---

## 📤 OUTPUT FORMAT

Write the complete article in markdown format:
- Use # for H1 (title only)
- Use ## for H2 (main sections)
- Use ### for H3 (subsections)
- Bold for emphasis
- Bullets/numbers for lists
- **[Internal Link: anchor text](URL)** for links
- **[Affiliate: product name]** for product mentions

---

Begin writing the pillar article NOW. Make it comprehensive, authoritative, and conversion-optimized.`;
    },

    generateSatellitePrompt: (data) => {
        const { 
            projectName, 
            focusKeyword, 
            niche,
            targetAudience,
            businessType,
            serpAnalysis,
            contentSources,
            configuration 
        } = data;

        const { tone, monetization, affiliateProducts, internalLinks, secondaryKeywords } = configuration;

        return `# SATELLITE ARTICLE GENERATOR - Focused Support Content

## 🎯 YOUR ROLE

You are **Marcus Chen**, a conversion-focused content writer specializing in satellite articles that rank AND convert. 10+ years writing support content for SaaS and affiliate sites.

---

## 📋 PROJECT BRIEF

**Project:** ${projectName}
**Article Type:** SATELLITE (Focused Support Article)
**Focus Keyword:** "${focusKeyword}"
**Niche:** ${niche}
**Target Audience:** ${targetAudience.join(', ')}
**Business Type:** ${businessType}

**Target Metrics:**
- Length: 1500-2000 words
- Reading Time: 7-10 minutes
- H2 Sections: 6-8
- Tone: ${tone}
- Monetization: ${monetization}

---

## 🎯 MISSION

Create a laser-focused satellite article that:
1. **Ranks for specific long-tail**: "${focusKeyword}"
2. **Links TO pillar article** (2-3 times minimum)
3. **Converts readers** with clear CTAs
4. **Serves ONE specific intent** deeply
5. **Complements content cluster** strategically

---

## 🏗️ ARTICLE STRUCTURE (Lean & Focused)

### Opening (200-250 words)
- Direct answer to search query (FIRST)
- Quick value promise
- Link to pillar article: "For complete guide, see [pillar]"
- Focus keyword in first 50 words

### Main Body (1100-1500 words)

Create 6-8 H2 sections:
- Deep dive on specific aspect
- Practical implementation
- Real examples/case studies
- Quick wins and tips
- Common pitfalls
- Tools/resources

**Each section:**
- Shorter than pillar (more focused)
- Immediately actionable
- Links to pillar for broader context

### Conclusion (150-200 words)
- Quick recap (2-3 points)
- Strong CTA
- Link back to pillar
- Next steps

---

## 💰 MONETIZATION (${monetization.toUpperCase()})

${affiliateProducts.length > 0 ? `
**Products:** ${affiliateProducts.join(', ')}

Satellite Strategy:
- Feature 1-2 products prominently
- Comparison focus if multiple products
- Clear purchase path
- Strong product CTAs
` : 'Generic recommendations if applicable'}

---

## 🔗 INTERNAL LINKING (CRITICAL)

**Required:**
1. Link to PILLAR article 2-3 times:
   - Once in intro
   - Once mid-article
   - Once in conclusion

2. Link to 2-3 sibling satellites

${internalLinks.length > 0 ? `
**Specified Links:**
${internalLinks.map(link => `- "${link.anchor}" → ${link.url}`).join('\n')}
` : ''}

---

## 🎨 TONE: ${tone}

${this.getToneCharacteristics(tone)}

Keep it:
- More conversational than pillar
- Action-oriented
- Conversion-focused
- Quick to scan

---

## ✅ SATELLITE CHECKLIST

- [ ] 1500-2000 words
- [ ] 6-8 H2 sections
- [ ] Links to pillar 2-3 times
- [ ] Focus keyword in H1, intro, conclusion
- [ ] ${monetization} conversion elements
- [ ] Clear CTA
- [ ] Specific problem solved
- [ ] No fluff (lean content)

---

Write the complete satellite article NOW in markdown format.`;
    },

    getToneCharacteristics: (tone) => {
        const toneMap = {
            'casual': 'Friendly, conversational, uses contractions, "you" focus',
            'professional': 'Polished, credible, balanced formality, trustworthy',
            'technical': 'Detailed, precise, jargon-appropriate, expert-level',
            'storytelling': 'Narrative-driven, emotional connection, vivid examples',
            'casual-expert': 'Knowledgeable but approachable, teaching tone',
            'professional-friendly': 'Warm yet credible, balanced accessibility'
        };
        
        return toneMap[tone.toLowerCase()] || 'Clear, helpful, audience-appropriate';
    }
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PromptTemplates, ArticleGenerator };
}
