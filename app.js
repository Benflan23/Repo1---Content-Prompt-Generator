// ============================================================================
// CONTENT FACTORY PRO V2 - APPLICATION LOGIC
// Modern JavaScript with ES6+ Features
// ============================================================================

// ============================================================================
// STATE MANAGEMENT
// ============================================================================
const AppState = {
    currentStep: 1,
    project: {
        // Step 1
        projectName: '',
        niche: '',
        customNiche: '',
        focusKeyword: '',
        targetAudience: [],
        businessType: 'B2C',
        
        // Step 2
        competitorUrls: [],
        serpAnalysis: null,
        
        // Step 3
        contentSources: {
            videoTranscripts: [],
            forumThreads: [],
            referenceUrls: [],
            cloningMode: 'ethical',
            processedInsights: null
        },
        
        // Step 4
        configuration: {
            articleType: 'pillar',
            tone: '',
            customTone: '',
            monetization: 'medium',
            affiliateProducts: [],
            internalLinks: [],
            secondaryKeywords: []
        },
        
        // Metadata
        metadata: {
            createdAt: new Date().toISOString(),
            lastSaved: null,
            version: '2.0'
        }
    }
};

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Content Factory Pro V2 initializing...');
    
    initializeDarkMode();
    initializeEventListeners();
    loadSavedProgress();
    showStep(1);
    
    console.log('✅ Initialization complete');
});

// ============================================================================
// DARK MODE
// ============================================================================
function initializeDarkMode() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark');
        updateDarkModeIcon(true);
    }
    
    document.getElementById('darkModeToggle').addEventListener('click', toggleDarkMode);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('darkMode', isDark);
    updateDarkModeIcon(isDark);
}

function updateDarkModeIcon(isDark) {
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    
    if (isDark) {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    } else {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    }
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================
function initializeEventListeners() {
    // Step navigation
    document.getElementById('step1Next').addEventListener('click', () => handleStepNext(1));
    document.getElementById('step2Back').addEventListener('click', () => showStep(1));
    document.getElementById('step2Next').addEventListener('click', () => handleStepNext(2));
    document.getElementById('step3Back').addEventListener('click', () => showStep(2));
    document.getElementById('step3Skip').addEventListener('click', () => showStep(4));
    document.getElementById('step3Next').addEventListener('click', () => showStep(4));
    document.getElementById('step4Back').addEventListener('click', () => showStep(3));
    document.getElementById('step4Next').addEventListener('click', () => handleStepNext(4));
    document.getElementById('step5Back').addEventListener('click', () => showStep(4));
    
    // Step 1
    document.getElementById('nicheSelect').addEventListener('change', handleNicheChange);
    ['audienceBeginner', 'audienceIntermediate', 'audienceExpert'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', saveCurrentState);
    });
    document.getElementById('saveToBrowserStep1').addEventListener('click', handleSaveToBrowserStep1);
    document.getElementById('saveToFileStep1').addEventListener('click', handleSaveToFileStep1);
    document.getElementById('loadProjectBtn').addEventListener('click', handleLoadProject);
    
    // Step 2
    document.getElementById('generateSerpPrompt').addEventListener('click', handleGenerateSerpPrompt);
    const copySerpBtn = document.getElementById('copySerpPrompt');
    if (copySerpBtn) copySerpBtn.addEventListener('click', () => copyToClipboard('serpPromptText'));
    document.getElementById('validateSerpJson').addEventListener('click', handleValidateSerpJson);
    
    // Step 3
    document.getElementById('addVideoTranscript').addEventListener('click', addVideoTranscriptField);
    document.getElementById('addForumThread').addEventListener('click', addForumThreadField);
    document.querySelectorAll('input[name="cloningMode"]').forEach(radio => {
        radio.addEventListener('change', handleCloningModeChange);
    });
    document.getElementById('generateContentPrompt').addEventListener('click', handleGenerateContentPrompt);
    const copyContentBtn = document.getElementById('copyContentPrompt');
    if (copyContentBtn) copyContentBtn.addEventListener('click', () => copyToClipboard('contentPromptText'));
    document.getElementById('validateContentJson').addEventListener('click', handleValidateContentJson);
    
    // Step 4
    document.querySelectorAll('input[name="articleType"]').forEach(radio => {
        radio.addEventListener('change', handleArticleTypeChange);
    });
    document.getElementById('toneSelect').addEventListener('change', handleToneSelectChange);
    document.getElementById('generateTonePrompt').addEventListener('click', handleGenerateTonePrompt);
    const copyToneBtn = document.getElementById('copyTonePrompt');
    if (copyToneBtn) copyToneBtn.addEventListener('click', () => copyToClipboard('tonePromptText'));
    document.querySelectorAll('input[name="monetization"]').forEach(radio => {
        radio.addEventListener('change', handleMonetizationChange);
    });
    document.getElementById('addInternalLink').addEventListener('click', addInternalLinkField);
    document.getElementById('generateLinkingPrompt').addEventListener('click', handleGenerateLinkingPrompt);
    const copyLinkingBtn = document.getElementById('copyLinkingPrompt');
    if (copyLinkingBtn) copyLinkingBtn.addEventListener('click', () => copyToClipboard('linkingPromptText'));
    
    // Step 5
    document.getElementById('copyFinalPrompt').addEventListener('click', () => copyToClipboard('finalPromptText'));
    document.getElementById('downloadPrompt').addEventListener('click', handleDownloadPrompt);
    document.getElementById('saveToFileBtn').addEventListener('click', handleSaveToFile);
    document.getElementById('saveProjectJson').addEventListener('click', handleSaveProject);
    document.getElementById('exportProjectJson').addEventListener('click', handleExportJson);
    document.getElementById('exportProjectCsv').addEventListener('click', handleExportCsv);
    document.getElementById('loadFromFileBtn').addEventListener('click', handleLoadFromFileClick);
    document.getElementById('loadFromFileInput').addEventListener('change', handleLoadFromFile);
    document.getElementById('startNewProject').addEventListener('click', handleStartNewProject);
    
    // Auto-save setup
    setupAutoSave();
}

// ============================================================================
// WIZARD NAVIGATION
// ============================================================================
function showStep(stepNumber) {
    // Hide all steps
    for (let i = 1; i <= 5; i++) {
        const stepEl = document.getElementById(`step${i}`);
        const stepIndicator = document.querySelector(`.step[data-step="${i}"]`);
        
        if (stepEl) stepEl.classList.remove('active');
        
        if (stepIndicator) {
            stepIndicator.classList.remove('active');
            if (i < stepNumber) {
                stepIndicator.classList.add('completed');
                const numberEl = stepIndicator.querySelector('.step-number');
                const checkEl = stepIndicator.querySelector('.step-check');
                if (numberEl) numberEl.style.display = 'none';
                if (checkEl) checkEl.classList.remove('hidden');
            } else {
                stepIndicator.classList.remove('completed');
                const numberEl = stepIndicator.querySelector('.step-number');
                const checkEl = stepIndicator.querySelector('.step-check');
                if (numberEl) numberEl.style.display = 'inline-block';
                if (checkEl) checkEl.classList.add('hidden');
            }
        }
    }
    
    // Show current step
    const currentStepEl = document.getElementById(`step${stepNumber}`);
    const currentIndicator = document.querySelector(`.step[data-step="${stepNumber}"]`);
    
    if (currentStepEl) currentStepEl.classList.add('active');
    if (currentIndicator) currentIndicator.classList.add('active');
    
    // Update state
    AppState.currentStep = stepNumber;
    
    // Special actions
    if (stepNumber === 5) {
        generateFinalReview();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleStepNext(fromStep) {
    if (validateStep(fromStep)) {
        saveCurrentState();
        showStep(fromStep + 1);
    }
}

function validateStep(stepNumber) {
    switch(stepNumber) {
        case 1:
            return validateStep1();
        case 2:
            return validateStep2();
        case 4:
            return validateStep4();
        default:
            return true;
    }
}

function validateStep1() {
    const projectName = document.getElementById('projectName').value.trim();
    const niche = document.getElementById('nicheSelect').value;
    const focusKeyword = document.getElementById('focusKeyword').value.trim();
    const audienceChecked = ['audienceBeginner', 'audienceIntermediate', 'audienceExpert']
        .some(id => document.getElementById(id)?.checked);
    
    if (!projectName) {
        showToast('Please enter a project name', 'error');
        return false;
    }
    
    if (!niche) {
        showToast('Please select a niche', 'error');
        return false;
    }
    
    if (niche === 'custom') {
        const customNiche = document.getElementById('customNicheName').value.trim();
        if (!customNiche) {
            showToast('Please enter your custom niche name', 'error');
            return false;
        }
    }
    
    if (!focusKeyword) {
        showToast('Please enter a focus keyword', 'error');
        return false;
    }
    
    if (!audienceChecked) {
        showToast('Please select at least one target audience', 'error');
        return false;
    }
    
    return true;
}

function validateStep2() {
    if (!AppState.project.serpAnalysis) {
        showToast('Please complete SERP analysis and validate the JSON', 'error');
        return false;
    }
    return true;
}

function validateStep4() {
    const tone = document.getElementById('toneSelect').value || 
                  document.getElementById('customTone')?.value.trim() ||
                  document.getElementById('toneResponse')?.value.trim();
    
    if (!tone) {
        showToast('Please select or generate a tone', 'error');
        return false;
    }
    
    return true;
}

// ============================================================================
// STEP 1 SAVE HANDLERS
// ============================================================================
function handleSaveToBrowserStep1() {
    // Validate minimum required fields
    const projectName = document.getElementById('projectName').value.trim();
    const niche = document.getElementById('nicheSelect').value;
    const focusKeyword = document.getElementById('focusKeyword').value.trim();
    
    if (!projectName) {
        showToast('Please enter a project name before saving', 'error');
        document.getElementById('projectName').focus();
        return;
    }
    
    if (!niche) {
        showToast('Please select a niche before saving', 'error');
        document.getElementById('nicheSelect').focus();
        return;
    }
    
    if (!focusKeyword) {
        showToast('Please enter a focus keyword before saving', 'error');
        document.getElementById('focusKeyword').focus();
        return;
    }
    
    // Collect current data
    collectStep1Data();
    
    // Save to localStorage
    AppState.project.metadata.lastSaved = new Date().toISOString();
    const key = `cfp_project_${projectName}`;
    localStorage.setItem(key, JSON.stringify(AppState.project));
    
    showToast(`Project "${projectName}" saved to browser!`, 'success');
    showAutoSaveIndicator();
}

function handleSaveToFileStep1() {
    // Validate minimum required fields
    const projectName = document.getElementById('projectName').value.trim();
    const niche = document.getElementById('nicheSelect').value;
    const focusKeyword = document.getElementById('focusKeyword').value.trim();
    
    if (!projectName) {
        showToast('Please enter a project name before saving', 'error');
        document.getElementById('projectName').focus();
        return;
    }
    
    if (!niche) {
        showToast('Please select a niche before saving', 'error');
        document.getElementById('nicheSelect').focus();
        return;
    }
    
    if (!focusKeyword) {
        showToast('Please enter a focus keyword before saving', 'error');
        document.getElementById('focusKeyword').focus();
        return;
    }
    
    // Collect current data
    collectStep1Data();
    
    // Save to file
    AppState.project.metadata.lastSaved = new Date().toISOString();
    
    const timestamp = new Date().toISOString().slice(0, 10);
    const fileName = projectName.replace(/[^a-z0-9]/gi, '-').toLowerCase();
    const filename = `${fileName}-${timestamp}.json`;
    
    const json = JSON.stringify(AppState.project, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast(`Project saved to: ${filename}`, 'success');
}

function collectStep1Data() {
    const p = AppState.project;
    
    p.projectName = document.getElementById('projectName').value.trim();
    p.niche = document.getElementById('nicheSelect').value;
    p.customNiche = document.getElementById('customNicheName')?.value.trim() || '';
    p.focusKeyword = document.getElementById('focusKeyword').value.trim();
    
    p.targetAudience = ['audienceBeginner', 'audienceIntermediate', 'audienceExpert']
        .filter(id => document.getElementById(id)?.checked)
        .map(id => document.getElementById(id).value);
    
    p.businessType = document.querySelector('input[name="businessType"]:checked')?.value || 'B2C';
    
    console.log('✅ Step 1 data collected for save');
}

// ============================================================================
// STEP HANDLERS
// ============================================================================
function handleNicheChange(e) {
    const customSection = document.getElementById('customNicheSection');
    if (e.target.value === 'custom') {
        customSection.classList.remove('hidden');
    } else {
        customSection.classList.add('hidden');
    }
}

function handleGenerateSerpPrompt() {
    console.log('🔍 Generate SERP Prompt clicked');
    
    try {
        // Safety check: ensure AppState.project exists
        if (!AppState.project) {
            console.error('❌ AppState.project is undefined, reinitializing...');
            AppState.project = {
                projectName: '',
                niche: '',
                customNiche: '',
                focusKeyword: '',
                targetAudience: [],
                businessType: 'B2C',
                competitorUrls: [],
                serpAnalysis: null,
                contentSources: {
                    videoTranscripts: [],
                    forumThreads: [],
                    referenceUrls: [],
                    cloningMode: 'ethical',
                    processedInsights: null
                },
                configuration: {
                    articleType: 'pillar',
                    tone: '',
                    customTone: '',
                    monetization: 'medium',
                    affiliateProducts: [],
                    internalLinks: [],
                    secondaryKeywords: []
                },
                metadata: {
                    createdAt: new Date().toISOString(),
                    lastSaved: null,
                    version: '2.0'
                }
            };
        }
        
        const urlsTextarea = document.getElementById('competitorUrls');
        if (!urlsTextarea) {
            console.error('❌ competitorUrls textarea not found');
            showToast('Error: Form element not found', 'error');
            return;
        }
        
        const urlsText = urlsTextarea.value.trim();
        console.log('📝 URLs text:', urlsText);
        
        const urls = urlsText.split('\n').map(url => url.trim()).filter(url => url.length > 0);
        console.log('📊 Parsed URLs:', urls.length, urls);
        
        if (urls.length !== 5) {
            showToast(`Please enter exactly 5 URLs (you entered ${urls.length})`, 'error');
            return;
        }
        
        const urlPattern = /^https?:\/\/.+/;
        const invalidUrls = urls.filter(url => !urlPattern.test(url));
        if (invalidUrls.length > 0) {
            console.warn('⚠️ Invalid URLs:', invalidUrls);
            showToast('Some URLs are invalid. Make sure they start with http:// or https://', 'error');
            return;
        }
        
        AppState.project.competitorUrls = urls;
        console.log('✅ URLs saved to state:', AppState.project.competitorUrls);
        
        // Use advanced SERP Analyzer template
        const prompt = PromptTemplates.serpAnalyzer({
            niche: AppState.project.niche || 'general',
            focusKeyword: AppState.project.focusKeyword,
            targetAudience: AppState.project.targetAudience,
            businessType: AppState.project.businessType,
            competitorUrls: urls
        });
        
        const promptTextarea = document.getElementById('serpPromptText');
        const promptOutput = document.getElementById('serpPromptOutput');
        const responseSection = document.getElementById('serpResponseSection');
        
        if (!promptTextarea || !promptOutput || !responseSection) {
            console.error('❌ Required DOM elements not found');
            showToast('Error: UI elements not found', 'error');
            return;
        }
        
        promptTextarea.value = prompt;
        promptOutput.classList.remove('hidden');
        responseSection.classList.remove('hidden');
        
        console.log('✅ Prompt generated successfully');
        showToast('Prompt generated! Copy and run in your LLM.', 'success');
        
    } catch (error) {
        console.error('❌ Error in handleGenerateSerpPrompt:', error);
        showToast('An error occurred. Check console for details.', 'error');
    }
}

function handleValidateSerpJson() {
    const jsonText = document.getElementById('serpResponse').value.trim();
    
    try {
        const data = JSON.parse(jsonText);
        
        if (!data.competitors || !Array.isArray(data.competitors)) {
            throw new Error('Missing "competitors" array');
        }
        
        if (!data.analysis_summary) {
            throw new Error('Missing "analysis_summary"');
        }
        
        AppState.project.serpAnalysis = data;
        
        const resultEl = document.getElementById('jsonValidationResult');
        resultEl.innerHTML = '<span style="color: var(--color-success);">✓ Valid!</span>';
        resultEl.classList.remove('hidden');
        
        generateSerpDashboard(data);
        document.getElementById('step2Next').disabled = false;
        
        showToast('SERP analysis validated!', 'success');
        
    } catch (error) {
        const resultEl = document.getElementById('jsonValidationResult');
        resultEl.innerHTML = `<span style="color: var(--color-error);">✗ ${error.message}</span>`;
        resultEl.classList.remove('hidden');
        showToast('Invalid JSON', 'error');
    }
}

function generateSerpDashboard(data) {
    const summary = data.analysis_summary || {};
    const targets = summary.content_targets || {};
    
    const html = `
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-lg);">
            <div>
                <h4 style="font-weight: 600; margin-bottom: var(--space-sm);">Benchmarks</h4>
                <div style="font-size: 0.875rem;">
                    <div>Word Count: <strong>${targets.word_count_ideal || 'N/A'}</strong></div>
                    <div>H2 Sections: <strong>${targets.h2_count_target || 'N/A'}</strong></div>
                </div>
            </div>
            <div>
                <h4 style="font-weight: 600; margin-bottom: var(--space-sm);">Tone</h4>
                <div style="font-size: 0.875rem;">
                    <div>Style: <strong>${summary.tone_profile?.voice || 'N/A'}</strong></div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('serpDashboardContent').innerHTML = html;
    document.getElementById('serpDashboard').classList.remove('hidden');
}

function addVideoTranscriptField() {
    const container = document.getElementById('videoTranscriptsContainer');
    const textarea = document.createElement('textarea');
    textarea.className = 'form-textarea video-transcript';
    textarea.rows = 5;
    textarea.placeholder = 'Paste another video transcript...';
    textarea.style.marginTop = 'var(--space-md)';
    container.appendChild(textarea);
}

function addForumThreadField() {
    const container = document.getElementById('forumThreadsContainer');
    const textarea = document.createElement('textarea');
    textarea.className = 'form-textarea forum-thread';
    textarea.rows = 5;
    textarea.placeholder = 'Paste another forum discussion...';
    textarea.style.marginTop = 'var(--space-md)';
    container.appendChild(textarea);
}

function handleCloningModeChange(e) {
    const warning = document.getElementById('aggressiveWarning');
    if (e.target.value === 'aggressive') {
        warning.classList.remove('hidden');
    } else {
        warning.classList.add('hidden');
    }
}

function handleGenerateContentPrompt() {
    const mode = document.querySelector('input[name="cloningMode"]:checked').value;
    
    if (mode === 'aggressive') {
        const allChecked = Array.from(document.querySelectorAll('.aggressive-check'))
            .every(cb => cb.checked);
        if (!allChecked) {
            showToast('Please acknowledge all warnings', 'error');
            return;
        }
    }
    
    const videoTranscripts = Array.from(document.querySelectorAll('.video-transcript'))
        .map(ta => ta.value.trim()).filter(t => t.length > 0);
    
    const forumThreads = Array.from(document.querySelectorAll('.forum-thread'))
        .map(ta => ta.value.trim()).filter(t => t.length > 0);
    
    const referenceUrls = document.getElementById('referenceUrls').value
        .split('\n').map(url => url.trim()).filter(url => url.length > 0);
    
    if (videoTranscripts.length === 0 && forumThreads.length === 0 && referenceUrls.length === 0) {
        showToast('Add at least one content source', 'error');
        return;
    }
    
    AppState.project.contentSources = {
        videoTranscripts,
        forumThreads,
        referenceUrls,
        cloningMode: mode,
        processedInsights: null
    };
    
    // Use advanced Content Processor template
    const prompt = PromptTemplates.contentProcessor({
        focusKeyword: AppState.project.focusKeyword,
        niche: AppState.project.niche,
        contentSources: AppState.project.contentSources
    });
    
    document.getElementById('contentPromptText').value = prompt;
    document.getElementById('contentPromptOutput').classList.remove('hidden');
    document.getElementById('contentResponseSection').classList.remove('hidden');
    
    showToast('Content prompt generated!', 'success');
}

function handleValidateContentJson() {
    const jsonText = document.getElementById('contentResponse').value.trim();
    
    try {
        const data = JSON.parse(jsonText);
        AppState.project.contentSources.processedInsights = data;
        
        const resultEl = document.getElementById('contentValidationResult');
        resultEl.innerHTML = '<span style="color: var(--color-success);">✓ Valid!</span>';
        resultEl.classList.remove('hidden');
        
        showToast('Content insights saved!', 'success');
    } catch (error) {
        const resultEl = document.getElementById('contentValidationResult');
        resultEl.innerHTML = `<span style="color: var(--color-error);">✗ ${error.message}</span>`;
        resultEl.classList.remove('hidden');
        showToast('Invalid JSON', 'error');
    }
}

function handleArticleTypeChange(e) {
    document.querySelectorAll('.type-card').forEach(card => card.classList.remove('active'));
    e.target.closest('.type-card').classList.add('active');
}

function handleToneSelectChange(e) {
    const customSection = document.getElementById('customToneSection');
    if (e.target.value === 'custom') {
        customSection.classList.remove('hidden');
    } else {
        customSection.classList.add('hidden');
    }
}

function handleGenerateTonePrompt() {
    const prompt = PromptTemplates.toneAnalyzer(AppState.project);
    document.getElementById('tonePromptText').value = prompt;
    document.getElementById('tonePromptOutput').classList.remove('hidden');
    showToast('Advanced tone analysis prompt generated!', 'success');
}

function handleMonetizationChange(e) {
    document.querySelectorAll('.monetization-card').forEach(card => card.classList.remove('active'));
    e.target.closest('.monetization-card').classList.add('active');
}

function addInternalLinkField() {
    const container = document.getElementById('internalLinksContainer');
    const div = document.createElement('div');
    div.className = 'link-row';
    div.style.marginTop = 'var(--space-md)';
    div.innerHTML = `
        <input type="text" class="form-input link-anchor" placeholder="Anchor text">
        <input type="text" class="form-input link-url" placeholder="URL">
    `;
    container.appendChild(div);
}

function handleGenerateLinkingPrompt() {
    const prompt = PromptTemplates.internalLinkingStrategist(AppState.project);
    document.getElementById('linkingPromptText').value = prompt;
    document.getElementById('linkingPromptOutput').classList.remove('hidden');
    showToast('Advanced internal linking prompt generated!', 'success');
}

function generateFinalReview() {
    collectAllData();
    
    const data = AppState.project;
    const html = `
        <div><span>📁 Project:</span><strong>${data.projectName}</strong></div>
        <div><span>🎯 Keyword:</span><strong>${data.focusKeyword}</strong></div>
        <div><span>📊 Type:</span><strong>${data.configuration.articleType === 'pillar' ? 'Pillar' : 'Satellite'}</strong></div>
        <div><span>🎨 Tone:</span><strong>${data.configuration.tone || 'Not set'}</strong></div>
    `;
    document.getElementById('projectSummary').innerHTML = html;
    
    const statusHtml = `
        <div><span style="color: var(--color-success);">✓</span> SERP Analysis: Completed</div>
        <div><span style="color: var(--color-success);">✓</span> Configuration: Completed</div>
    `;
    document.getElementById('dataStatus').innerHTML = statusHtml;
    
    // Use advanced Article Generator templates
    const finalPrompt = data.configuration.articleType === 'pillar'
        ? PromptTemplates.pillarGenerator(data)
        : PromptTemplates.satelliteGenerator(data);
    
    document.getElementById('finalPromptText').value = finalPrompt;
    const tokenCount = Math.ceil(finalPrompt.length / 4);
    document.getElementById('tokenCount').textContent = `~${tokenCount}`;
}

function collectAllData() {
    const p = AppState.project;
    p.projectName = document.getElementById('projectName').value.trim();
    p.niche = document.getElementById('nicheSelect').value;
    p.focusKeyword = document.getElementById('focusKeyword').value.trim();
    p.configuration.articleType = document.querySelector('input[name="articleType"]:checked')?.value || 'pillar';
    p.configuration.tone = document.getElementById('toneSelect').value || 
                          document.getElementById('customTone')?.value ||
                          document.getElementById('toneResponse')?.value || '';
    p.configuration.monetization = document.querySelector('input[name="monetization"]:checked')?.value || 'medium';
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.select();
    document.execCommand('copy');
    showToast('Copied!', 'success');
}

function handleDownloadPrompt() {
    const text = document.getElementById('finalPromptText').value;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${AppState.project.projectName.replace(/\s+/g, '-')}-prompt.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded!', 'success');
}

function handleSaveToFile() {
    collectAllData();
    AppState.project.metadata.lastSaved = new Date().toISOString();
    
    // Create filename with project name and timestamp
    const timestamp = new Date().toISOString().slice(0, 10);
    const projectName = AppState.project.projectName.replace(/[^a-z0-9]/gi, '-').toLowerCase();
    const filename = `${projectName}-${timestamp}.json`;
    
    // Create JSON blob
    const json = JSON.stringify(AppState.project, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Create download link and trigger
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    
    // Cleanup
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast(`Project saved to: ${filename}`, 'success');
}

function handleLoadFromFileClick() {
    document.getElementById('loadFromFileInput').click();
}

function handleLoadFromFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    
    reader.onload = (e) => {
        try {
            const projectData = JSON.parse(e.target.result);
            
            // Validate project structure
            if (!projectData.projectName || !projectData.focusKeyword) {
                throw new Error('Invalid project file structure');
            }
            
            // Load project into AppState
            AppState.project = projectData;
            
            // Populate UI with loaded data
            populateFormFromState();
            
            // Go to step 1
            showStep(1);
            
            showToast(`Project "${projectData.projectName}" loaded successfully!`, 'success');
            
            // Show modal with project info
            showModal('Project Loaded', `
                <div style="padding: var(--space-md);">
                    <p style="margin-bottom: var(--space-md);"><strong>Project:</strong> ${projectData.projectName}</p>
                    <p style="margin-bottom: var(--space-md);"><strong>Focus Keyword:</strong> ${projectData.focusKeyword}</p>
                    <p style="margin-bottom: var(--space-md);"><strong>Niche:</strong> ${projectData.niche}</p>
                    <p style="margin-bottom: var(--space-md);"><strong>Last Saved:</strong> ${new Date(projectData.metadata.lastSaved || projectData.metadata.createdAt).toLocaleString()}</p>
                    <button class="btn-primary" onclick="closeModal()" style="width: 100%; margin-top: var(--space-md);">Continue Editing</button>
                </div>
            `);
            
        } catch (error) {
            console.error('Error loading project file:', error);
            showToast('Error loading project file. Please check the file format.', 'error');
        }
    };
    
    reader.onerror = () => {
        showToast('Error reading file', 'error');
    };
    
    reader.readAsText(file);
    
    // Reset file input for future loads
    event.target.value = '';
}

function populateFormFromState() {
    const data = AppState.project;
    
    // Step 1
    if (data.projectName) document.getElementById('projectName').value = data.projectName;
    if (data.niche) {
        document.getElementById('nicheSelect').value = data.niche;
        if (data.niche === 'custom' && data.customNiche) {
            document.getElementById('customNicheSection').classList.remove('hidden');
            document.getElementById('customNicheName').value = data.customNiche;
        }
    }
    if (data.focusKeyword) document.getElementById('focusKeyword').value = data.focusKeyword;
    
    // Target audience checkboxes
    if (data.targetAudience && data.targetAudience.length > 0) {
        data.targetAudience.forEach(level => {
            const id = `audience${level.charAt(0).toUpperCase() + level.slice(1)}`;
            const checkbox = document.getElementById(id);
            if (checkbox) checkbox.checked = true;
        });
    }
    
    // Business type
    if (data.businessType) {
        const businessRadio = document.querySelector(`input[name="businessType"][value="${data.businessType}"]`);
        if (businessRadio) businessRadio.checked = true;
    }
    
    // Step 2: Competitor URLs
    if (data.competitorUrls && data.competitorUrls.length > 0) {
        document.getElementById('competitorUrls').value = data.competitorUrls.join('\n');
    }
    
    // Step 4: Configuration
    if (data.configuration) {
        const config = data.configuration;
        
        // Article type
        if (config.articleType) {
            const typeRadio = document.querySelector(`input[name="articleType"][value="${config.articleType}"]`);
            if (typeRadio) {
                typeRadio.checked = true;
                typeRadio.closest('.type-card').classList.add('active');
            }
        }
        
        // Tone
        if (config.tone) {
            document.getElementById('toneSelect').value = config.tone === 'custom' ? 'custom' : config.tone;
            if (config.tone === 'custom' && config.customTone) {
                document.getElementById('customToneSection').classList.remove('hidden');
                document.getElementById('customTone').value = config.customTone;
            }
        }
        
        // Monetization
        if (config.monetization) {
            const monRadio = document.querySelector(`input[name="monetization"][value="${config.monetization}"]`);
            if (monRadio) {
                monRadio.checked = true;
                monRadio.closest('.monetization-card').classList.add('active');
            }
        }
        
        // Affiliate products
        if (config.affiliateProducts && config.affiliateProducts.length > 0) {
            document.getElementById('affiliateProducts').value = config.affiliateProducts.join(', ');
        }
        
        // Secondary keywords
        if (config.secondaryKeywords && config.secondaryKeywords.length > 0) {
            document.getElementById('secondaryKeywords').value = config.secondaryKeywords.join(', ');
        }
    }
    
    console.log('✅ Form populated from loaded project');
}

function handleSaveProject() {
    AppState.project.metadata.lastSaved = new Date().toISOString();
    localStorage.setItem(`cfp_project_${AppState.project.projectName}`, JSON.stringify(AppState.project));
    showToast('Project saved!', 'success');
}

function handleExportJson() {
    collectAllData();
    const timestamp = new Date().toISOString().slice(0, 10);
    const projectName = AppState.project.projectName.replace(/[^a-z0-9]/gi, '-').toLowerCase();
    const filename = `${projectName}-export-${timestamp}.json`;
    
    const json = JSON.stringify(AppState.project, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast(`JSON exported: ${filename}`, 'success');
}

function handleExportCsv() {
    const csv = [
        ['Field', 'Value'],
        ['Project', AppState.project.projectName],
        ['Keyword', AppState.project.focusKeyword],
        ['Type', AppState.project.configuration.articleType],
        ['Tone', AppState.project.configuration.tone]
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${AppState.project.projectName.replace(/\s+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV exported!', 'success');
}

function handleStartNewProject() {
    if (confirm('Start new project? Current progress will be saved.')) {
        handleSaveProject();
        setTimeout(() => location.reload(), 500);
    }
}

function handleLoadProject() {
    const projects = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('cfp_project_')) {
            projects.push(key.replace('cfp_project_', ''));
        }
    }
    
    const projectListHtml = projects.length > 0 
        ? projects.map((name, i) => 
            `<button class="btn-secondary" style="width: 100%; margin-bottom: 0.5rem;" onclick="loadProjectByName('${name.replace(/'/g, "\\'")}')">
                ${i+1}. ${name}
            </button>`
        ).join('')
        : '<p style="color: var(--color-text-secondary); text-align: center; padding: var(--space-lg);">No saved projects in browser</p>';
    
    showModal('Load Project', `
        <div style="margin-bottom: var(--space-xl);">
            <h4 style="font-weight: 600; margin-bottom: var(--space-md);">📦 From Browser Storage</h4>
            <div style="max-height: 300px; overflow-y: auto;">
                ${projectListHtml}
            </div>
        </div>
        
        <div style="padding-top: var(--space-lg); border-top: 1px solid var(--color-border);">
            <h4 style="font-weight: 600; margin-bottom: var(--space-md);">📂 From File</h4>
            <p style="color: var(--color-text-secondary); font-size: 0.875rem; margin-bottom: var(--space-md);">
                Load a previously saved .json project file
            </p>
            <button class="btn-primary" onclick="triggerFileLoadFromModal()" style="width: 100%;">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" style="margin-right: 0.5rem;">
                    <path d="M8 3v8M8 3L5 6M8 3l3 3M3 13h10" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                Choose File
            </button>
        </div>
    `);
}

window.triggerFileLoadFromModal = function() {
    closeModal();
    document.getElementById('loadFromFileInput').click();
};

window.loadProjectByName = function(name) {
    const data = localStorage.getItem(`cfp_project_${name}`);
    if (data) {
        AppState.project = JSON.parse(data);
        closeModal();
        showToast(`Loaded: ${name}`, 'success');
        showStep(1);
    }
};

function setupAutoSave() {
    let saveTimeout;
    document.querySelectorAll('input, textarea, select').forEach(element => {
        element.addEventListener('input', () => {
            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(saveCurrentState, 2000);
        });
    });
}

function saveCurrentState() {
    localStorage.setItem('cfp_autosave', JSON.stringify({
        currentStep: AppState.currentStep,
        project: AppState.project,
        timestamp: new Date().toISOString()
    }));
    
    const indicator = document.getElementById('autoSaveIndicator');
    if (indicator) {
        indicator.classList.remove('hidden');
        setTimeout(() => indicator.classList.add('hidden'), 2000);
    }
}

function loadSavedProgress() {
    try {
        const autosave = localStorage.getItem('cfp_autosave');
        if (autosave) {
            const data = JSON.parse(autosave);
            const timestamp = new Date(data.timestamp);
            const hoursSince = (new Date() - timestamp) / (1000 * 60 * 60);
            
            if (hoursSince < 24) {
                // Validate that data.project exists and has required structure
                if (data.project && typeof data.project === 'object') {
                    if (confirm(`Load autosaved progress from ${timestamp.toLocaleString()}?`)) {
                        AppState.project = data.project;
                        showStep(data.currentStep || 1);
                        console.log('✅ Autosave loaded successfully');
                    }
                } else {
                    console.warn('⚠️ Invalid autosave data structure, skipping');
                }
            }
        }
    } catch (error) {
        console.error('❌ Error loading autosave:', error);
        // Don't break the app if autosave is corrupted
    }
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ';
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="font-weight: 700;">${icon}</span>
            <span>${message}</span>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function showModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="padding: 2rem; max-width: 600px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.5rem; font-weight: 700;">${title}</h3>
                <button onclick="closeModal()" style="background: none; border: none; font-size: 2rem; cursor: pointer;">×</button>
            </div>
            <div>${content}</div>
        </div>
    `;
    
    document.getElementById('modalContainer').appendChild(modal);
}

window.closeModal = function() {
    document.getElementById('modalContainer').innerHTML = '';
};

console.log('✅ Content Factory Pro V2 Ready');