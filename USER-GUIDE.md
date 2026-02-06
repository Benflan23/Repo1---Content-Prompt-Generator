# CONTENT FACTORY PRO - USER GUIDE
## Complete Workflow for Expert SEO Article Generation

Version: 1.0
Last Updated: February 6, 2025

---

## 📚 TABLE OF CONTENTS

1. [Quick Start](#quick-start)
2. [Complete Workflow](#complete-workflow)
3. [Prompt Usage Guide](#prompt-usage-guide)
4. [Tips & Best Practices](#tips-best-practices)
5. [Troubleshooting](#troubleshooting)
6. [FAQ](#faq)

---

## 🚀 QUICK START

### What You Need
- Access to an LLM (Claude, ChatGPT, etc.)
- Your focus keyword
- Top 5 competitor URLs for that keyword
- (Optional) Video transcripts or forum discussions

### 5-Minute Setup
1. Choose your niche from templates (or create custom)
2. Identify your focus keyword
3. Find top 5 ranking URLs (Google search)
4. Start with PROMPT 1 (SERP Analyzer)

---

## 🔄 COMPLETE WORKFLOW

### PHASE 1: SERP RESEARCH (30-45 minutes)

#### Step 1.1: Find Competitors
```
1. Google your focus keyword (private/incognito mode)
2. Copy URLs of positions #1-5
3. Verify they're actual articles (not just ads)
4. Save URLs in a document
```

#### Step 1.2: Run SERP Analysis
```
1. Open PROMPT-1-SERP-ANALYZER.md
2. Replace variables:
   - {FOCUS_KEYWORD} = your keyword
   - {NICHE} = your niche (e.g., "gaming")
   - {AUDIENCE_LEVEL} = beginner/intermediate/expert
   - {BUSINESS_TYPE} = B2C or B2B
   - {COMPETITOR_URL_1} through {COMPETITOR_URL_5} = your URLs

3. Copy entire prompt
4. Paste into Claude/ChatGPT
5. Wait for analysis (may take 2-3 minutes)
6. Save the JSON output to a file (serp-analysis-{keyword}.json)
```

**Expected Output:**
- Detailed JSON with metrics for all 5 competitors
- Pattern analysis (must-haves, should-haves, gaps)
- Content targets and recommendations
- 300-500 word executive summary

**What to Do With Output:**
- Review must-have elements (you NEED these)
- Note content targets (word count, H2 count)
- Identify differentiation opportunities
- Save JSON for next steps

---

### PHASE 2: TONE OPTIMIZATION (15-20 minutes)

#### Step 2.1: Extract SERP Tone Data
```
From your SERP analysis JSON, copy the "tone_analysis" section
This includes formality scores, personality traits, etc.
```

#### Step 2.2: Run Tone Analysis
```
1. Open PROMPT-2-TONE-ANALYZER.md
2. Replace variables:
   - {PASTE_SERP_ANALYSIS_TONE_SECTION_HERE} = tone data from SERP
   - {NICHE} = your niche
   - {FOCUS_KEYWORD} = your keyword
   - {AUDIENCE_LEVEL} = your audience
   - {BUSINESS_TYPE} = B2C/B2B
   - {PILLAR or SATELLITE} = article type

3. Copy and paste into LLM
4. Save the tone profile JSON (tone-profile-{keyword}.json)
```

**Expected Output:**
- Multi-dimensional tone scores
- Language pattern guidelines (dos and don'ts)
- 15-20 example sentences to use
- 10-15 counter-examples to avoid
- Quick reference card

**What to Do With Output:**
- Save the "encouraged phrases" list
- Review the example sentences
- Keep quick ref card handy while writing

---

### PHASE 3: CONTENT SOURCES (OPTIONAL - 20-30 minutes)

**Skip this if:** You're creating content from your own expertise

**Use this if:** You want to clone expert knowledge ethically

#### Step 3.1: Gather Sources
```
VIDEO TRANSCRIPTS:
- Find relevant YouTube videos from experts
- Use YouTube's transcript feature or tools like DownSub
- Copy entire transcripts (multiple OK)

FORUM DISCUSSIONS:
- Reddit threads about your topic
- Discord conversations (with permission)
- Niche forums (Quora, specialized forums)
- Copy full threads including comments

REFERENCE ARTICLES:
- List URLs of helpful articles you've read
```

#### Step 3.2: Process Sources
```
1. Open PROMPT-3-CONTENT-SOURCES-PROCESSOR.md
   (in PROMPTS-3-4-5-6-COMPLETE.md file)
   
2. Paste your gathered content in appropriate sections:
   - {PASTE_VIDEO_TRANSCRIPTS_HERE}
   - {PASTE_FORUM_THREADS_HERE}
   - {PASTE_REFERENCE_URLS_HERE}

3. Run the prompt
4. Save output (content-sources-{keyword}.json)
```

**Expected Output:**
- Expertise nuggets (specific insights extracted)
- Voice profile (how experts communicate)
- Insight clusters (organized by theme)
- Integration guidelines for ethical/aggressive modes

**What to Do With Output:**
- Review expertise nuggets for article ideas
- Note unique metaphors/explanations to borrow
- Save integration templates

---

### PHASE 4: INTERNAL LINKING (15-20 minutes)

**Skip this if:** This is your first article (no internal links yet)

**Use this if:** You have existing content to link to

#### Step 4.1: Map Your Site Structure
```
List your existing articles:
- /blog/article-1/ (PILLAR: Main Topic Guide)
- /blog/article-2/ (SATELLITE: Specific Subtopic)
- /blog/article-3/ (SATELLITE: Another Angle)
etc.

Mark which are PILLARS and which are SATELLITES
```

#### Step 4.2: Run Internal Linking Analysis
```
1. Open PROMPT-4-INTERNAL-LINKING-STRATEGIST.md
   (in PROMPTS-3-4-5-6-COMPLETE.md file)

2. Fill in:
   - {PILLAR or SATELLITE} = your new article type
   - {TOPIC} = article topic
   - {FOCUS_KEYWORD} = keyword
   - {LIST_H2_SECTIONS} = planned H2 headings
   - {PASTE_SITE_STRUCTURE_OR_SITEMAP} = your site map

3. Run the prompt
4. Save recommendations (internal-links-{keyword}.json)
```

**Expected Output:**
- Specific link recommendations with:
  - Target URLs
  - Anchor text options (3 per link)
  - Placement suggestions (which section)
  - Rationale (why this link works)

**What to Do With Output:**
- Note which links are "must-have" priority
- Save anchor text variations
- Remember placement suggestions for writing phase

---

### PHASE 5: ARTICLE GENERATION (1-2 hours for LLM)

#### Step 5.1: Choose Article Type

**PILLAR (2500-3500 words):**
- Comprehensive topic coverage
- Hub for content cluster
- Receives links from satellites
- Lower monetization density (10-15%)

**SATELLITE (1500-2000 words):**
- Specific angle or question
- Links TO pillar (2-3 times)
- Higher monetization (20-30%)
- Faster value delivery

#### Step 5.2: Configure Settings

```
Decide on:
- Word Count Target: (based on SERP analysis)
- Cloning Mode: ETHICAL (85%) / HYBRID (10%) / AGGRESSIVE (5%)
- Monetization Density: LOW / MEDIUM / HIGH
- Products to Mention: [list specific products]
- Internal Links: (from Phase 4)
```

#### Step 5.3: Run Article Generator

**For PILLAR Article:**
```
1. Open PROMPT-5-ARTICLE-PILLAR-GENERATOR.md
   (in PROMPTS-3-4-5-6-COMPLETE.md file)

2. Replace ALL variables:
   - {PASTE_SERP_ANALYSIS_JSON} = from Phase 1
   - {PASTE_TONE_PROFILE_JSON} = from Phase 2
   - {PASTE_CONTENT_SOURCES_JSON} = from Phase 3 (if used)
   - {PASTE_INTERNAL_LINKS_JSON} = from Phase 4 (if used)
   - {KEYWORD} = focus keyword
   - {2500-3500} = word count target
   - {ETHICAL|HYBRID|AGGRESSIVE} = cloning mode
   - {FROM TONE PROFILE} = tone setting
   - {LOW/MEDIUM/HIGH} = monetization
   - {LIST} = products to mention

3. Copy ENTIRE prompt (it's long - 2500-3500 tokens)
4. Paste into LLM with good context window (Claude Sonnet 4)
5. Wait for generation (3-5 minutes)
6. Review output
```

**For SATELLITE Article:**
```
1. Use PROMPT-6-ARTICLE-SATELLITE-GENERATOR.md instead
2. Same variable replacement process
3. Shorter prompt, faster generation
```

**Expected Output:**
- Pre-Content Brief (title, meta, schema)
- Complete article in Markdown
- Post-Content Assets (internal links used, images needed, schema code)

#### Step 5.4: Quality Check

Run through this checklist:

```
✅ No emoji anywhere
✅ No em-dashes (—)
✅ No AI-tell phrases (delve, landscape, etc.)
✅ Keyword in first 100 words
✅ Word count in target range
✅ All SERP must-haves present
✅ Tone feels natural
✅ Internal links placed naturally
✅ Affiliate mentions aren't pushy
✅ Reads like human wrote it
```

---

### PHASE 6: FINALIZATION (30-45 minutes)

#### Step 6.1: Human Edit Pass

```
Even the best LLM content needs human touch:

1. Read through entirely
2. Fix any awkward transitions
3. Add personal touches if needed
4. Verify factual accuracy
5. Check all links work
6. Add images (AI can't do this)
7. Format for your CMS
```

#### Step 6.2: SEO Optimization

```
1. Title Tag: 60 chars max, keyword present
2. Meta Description: 155-160 chars, compelling
3. URL Slug: Short, keyword-focused
4. H1: Keyword present, engaging
5. Image Alt Text: Descriptive, keyword where natural
6. Schema Markup: Add JSON-LD code provided
7. Internal Links: Implement as suggested
8. External Links: Add 2-3 authority sources
```

#### Step 6.3: Publish & Monitor

```
1. Publish to your site
2. Submit to Google Search Console
3. Share on social media
4. Monitor rankings (use rank tracker)
5. Update as needed (evergreen maintenance)
```

---

## 💡 TIPS & BEST PRACTICES

### Workflow Optimization

**Batch Processing:**
- Run SERP analysis for 5-10 keywords at once
- Process all tone analyses in one session
- Generate multiple articles in one day

**Save Templates:**
- Create saved prompt templates with your common variables pre-filled
- Store SERP analyses for reuse (satellite articles use same data)
- Build a library of processed content sources

**Quality Over Speed:**
- Don't skip the editing phase
- Invest time in SERP analysis (garbage in = garbage out)
- Test different tones to find what converts

### Cloning Mode Strategy

**85% ETHICAL:**
- All brand content
- Client work
- High-authority niches (finance, health, legal)
- Long-term sites

**10% HYBRID:**
- Informational content
- Tech tutorials
- How-to guides
- Low-competition topics

**5% AGGRESSIVE:**
- Micro-niche tests
- Anonymous sites
- Learning experiments
- Low search volume keywords (<500/month)

### Niche-Specific Tips

**Gaming:**
- Update frequently (gaming meta changes)
- Heavy on comparisons and specs
- Video embeds boost engagement
- Community voice matters

**Finance:**
- Accuracy is CRITICAL
- Always include disclaimers
- Cite every stat/claim
- Update quarterly minimum

**Health:**
- Medical disclaimers mandatory
- Evidence-based only
- Empathetic tone essential
- E-E-A-T extremely important

**Tech:**
- Screenshots/visuals crucial
- Version numbers matter
- Update when software changes
- Feature comparisons perform well

**Travel:**
- Seasonal updates needed
- Personal stories boost engagement
- Practical tips essential
- Budget breakdowns popular

---

## 🔧 TROUBLESHOOTING

### Common Issues

**Issue: LLM output is too generic**
```
Solution:
- Provide more specific SERP data
- Add content sources (Phase 3)
- Use more examples in prompts
- Try a different LLM (Claude > GPT for following instructions)
```

**Issue: Tone doesn't match niche**
```
Solution:
- Review Tone Analysis output
- Check niche template settings
- Provide 3-5 example articles you like
- Adjust tone scores manually
```

**Issue: Content feels AI-generated**
```
Solution:
- Do a human editing pass
- Add personal anecdotes
- Vary sentence structure more
- Remove any AI-tell phrases
- Check for repetitive patterns
```

**Issue: Word count is off target**
```
Solution:
- Specify exact word count in prompt
- Ask LLM to expand specific sections
- Or trim down bloated sections
- Use "approximately X words" instruction
```

**Issue: Missing required elements from SERP**
```
Solution:
- Explicitly list must-haves in article prompt
- Reference SERP analysis directly
- Ask LLM to add missing element
- Manual addition if needed
```

**Issue: Internal links feel forced**
```
Solution:
- Review linking strategy from Phase 4
- Place links where contextually relevant
- Don't force links that don't fit
- Use varied anchor text
```

**Issue: Monetization is too pushy**
```
Solution:
- Lower density percentage
- Use softer CTAs
- Focus on value-first, recommend second
- Review top competitor approach
```

---

## ❓ FAQ

**Q: Can I skip phases?**
A: Yes, but carefully:
- NEVER skip Phase 1 (SERP) - it's foundational
- Phase 2 (Tone) can use niche template defaults
- Phase 3 (Sources) is always optional
- Phase 4 (Links) skip for first articles
- NEVER skip Phase 5 (Generation)

**Q: How long does the full process take?**
A: Typical timeline:
- Phase 1 (SERP): 30-45 mins
- Phase 2 (Tone): 15-20 mins
- Phase 3 (Sources): 20-30 mins (optional)
- Phase 4 (Links): 15-20 mins (if applicable)
- Phase 5 (Generation): 5-10 mins (LLM time)
- Phase 6 (Editing): 30-60 mins
- **TOTAL: 2-3 hours for complete pillar article**

**Q: Which LLM should I use?**
A: Recommendations:
1. **Claude Sonnet 4** (best for following complex prompts)
2. **ChatGPT 4** (good alternative)
3. **Claude Opus** (highest quality but slower/pricier)
4. Avoid: GPT-3.5, older models (lower quality)

**Q: Can I use this for languages other than English?**
A: Currently optimized for English only. Would need:
- Niche template adjustments per language
- Tone patterns for that culture
- Different AI-detection avoidance (varies by language)

**Q: Is this legal?**
A: Yes, if used properly:
- ETHICAL mode: 100% legal, follows copyright
- HYBRID mode: Legal (paraphrasing is legal)
- AGGRESSIVE mode: Use at your own risk, education/testing only

**Q: How often should I update content?**
A: Depends on niche:
- Gaming: Every 3-6 months
- Finance: Quarterly
- Health: 6-12 months
- Tech: When software updates
- Travel: Seasonally

**Q: Can I automate this?**
A: Partial automation possible:
- SERP data collection: Can be automated
- LLM API calls: Can be automated
- Human review: Can't be automated (shouldn't be)
- Publishing: Can be automated

**Q: What if competitors change their content?**
A: Re-run SERP analysis if:
- Rankings shift significantly
- #1 ranker changes
- You notice new patterns emerging
- Every 6-12 months minimum

**Q: How do I measure success?**
A: Track these metrics:
- Rankings (position in Google)
- Organic traffic (Google Analytics)
- Time on page (engagement)
- Conversion rate (if e-commerce)
- Backlinks (authority building)

---

## 📊 SUCCESS METRICS

### What Good Looks Like

**After 30 Days:**
- Article indexed by Google
- Ranking for long-tail variations
- Some organic traffic (even if small)

**After 90 Days:**
- Ranking in top 20 for focus keyword
- Building backlinks (if linkbait worked)
- Steady traffic growth

**After 6 Months:**
- Top 10 ranking (goal)
- Consistent traffic
- Internal linking network established

### Iteration Strategy

```
1. Publish first version
2. Monitor for 30 days
3. Analyze what's working/not working
4. Update content based on data
5. Repeat every quarter
```

---

## 🎯 FINAL CHECKLIST

Before considering content "done":

### Pre-Publish
- [ ] All prompts run in sequence
- [ ] SERP must-haves included
- [ ] Tone matches target
- [ ] Word count in range
- [ ] Internal links added
- [ ] Affiliate disclosures present
- [ ] Images added and optimized
- [ ] Schema markup added
- [ ] Human editing pass complete

### Post-Publish
- [ ] Submitted to Google Search Console
- [ ] Shared on social media
- [ ] Added to content calendar for updates
- [ ] Performance tracking set up
- [ ] Internal links FROM other articles added

---

## 🚀 YOU'RE READY!

You now have everything you need to create expert-level SEO content.

Remember:
- Quality > Quantity
- Data drives decisions (SERP analysis is key)
- Human touch matters (edit everything)
- Iteration improves results (update regularly)

Good luck with your content creation! 🎯

---

## 📞 SUPPORT & RESOURCES

### Additional Documentation
- PROMPT-1-SERP-ANALYZER.md
- PROMPT-2-TONE-ANALYZER.md
- PROMPTS-3-4-5-6-COMPLETE.md
- NICHE-TEMPLATES.md

### Recommended Tools
- Google Search Console (rankings)
- Ahrefs/SEMrush (keyword research)
- Grammarly (editing)
- Hemingway (readability)
- Originality.ai (AI detection check)

### Learning Resources
- Ahrefs Blog (SEO education)
- Backlinko (Brian Dean's guides)
- Search Engine Journal (industry news)
- Google Search Central (official guidelines)

---

**Document Version:** 1.0
**Last Updated:** February 6, 2025
**Maintained By:** Content Factory Pro Team
