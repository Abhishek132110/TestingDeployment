/**
 * Generates varied, mode-specific prompt enhancements
 * Each mode provides contextual guidance tailored to the user's input
 */
export async function enhancePrompt(
  input: string,
  mode: string
): Promise<string> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

  const modeEnhancers = {
    general: enhanceGeneral,
    writing: enhanceWriting,
    coding: enhanceCoding,
    image: enhanceImage,
    marketing: enhanceMarketing,
    study: enhanceStudy,
    business: enhanceBusiness,
    resume: enhanceResume,
    research: enhanceResearch,
    social: enhanceSocial,
  };

  const enhancer = modeEnhancers[mode as keyof typeof modeEnhancers] || enhanceGeneral;
  return enhancer(input);
}

function enhanceGeneral(prompt: string): string {
  const keywords = extractKeywords(prompt);
  
  return `**Objective:**
${prompt}

**Context & Background:**
Provide relevant background information that helps the AI understand:
- Why this task matters
- The broader scope or project context
- Any relevant history or constraints

**Key Requirements:**
- Clarity: What specifically do you need?
- Scope: What should be included/excluded?
- Format: How should the response be structured?

**Constraints & Boundaries:**
- Any limitations (time, budget, technical, etc.)
- Quality standards or specifications
- Preferred style or approach

**Success Criteria:**
How will you know the response is successful? Define:
- Quality metrics
- Specific deliverables
- Expected outcomes

**Expected Output Format:**
${keywords.length > 0 ? `Focused on: ${keywords.join(", ")}` : "Clear, actionable, and directly addressing the objective"}`;
}

function enhanceWriting(prompt: string): string {
  const wordCount = estimateWordCount(prompt);
  
  return `**Writing Objective:**
${prompt}

**Target Audience:**
Who is this for? Define:
- Primary audience demographics
- Their knowledge level
- Their expectations

**Tone & Voice:**
- Formal, casual, conversational, or technical?
- Brand voice or personal style?
- Emotional tone (inspiring, informative, persuasive)?

**Content Structure:**
1. Opening hook: Grab attention immediately
2. Main body: Organize ideas logically with transitions
3. Supporting details: Examples, data, or evidence
4. Conclusion: Summarize and call to action

**Style Guidelines:**
- Use active voice and strong verbs
- Keep paragraphs focused and scannable
- Vary sentence length for rhythm
- Show, don't tell

**Length & Format:**
${wordCount > 500 ? "Comprehensive piece with clear sections and subheadings" : "Concise, punchy content with bullet points where appropriate"}

**Key Elements to Deliver:**
- Compelling headline
- Clear main message
- Supporting arguments or details
- Strong closing or CTA`;
}

function enhanceCoding(prompt: string): string {
  const hasLanguage = /python|javascript|typescript|java|rust|go|c\+\+|ruby|php/i.test(prompt);
  
  return `**Coding Task:**
${prompt}

**Technical Specifications:**
- Language: ${hasLanguage ? "As specified" : "Specify preferred language (Python, JavaScript, TypeScript, etc.)"}
- Framework/Libraries: What dependencies are acceptable?
- Environment: Node.js, Python 3.x, browser, etc.?

**Code Quality Requirements:**
- Style: Follow language conventions and best practices
- Comments: JSDoc/docstrings for functions
- Error handling: Comprehensive try-catch and validation
- Testing: Include unit tests or test cases

**Performance Considerations:**
- Time complexity: O(n), O(n log n), etc.
- Memory efficiency: Optimize for large datasets
- Caching: Where applicable
- Scalability: Handle edge cases

**Edge Cases to Handle:**
- Empty or null inputs
- Invalid data types
- Boundary conditions
- Concurrent access (if applicable)

**Deliverables:**
- Working code with clear structure
- Error messages and logging
- Usage examples
- Any necessary configuration

**Expected Output:**
Production-ready code that is maintainable, tested, and documented`;
}

function enhanceImage(prompt: string): string {
  const hasStyle = /photorealistic|illustration|abstract|cartoon|oil painting|watercolor|3d|render/i.test(prompt);
  
  return `**Image Generation Prompt:**
${prompt}

**Visual Composition:**
- Subject: What's the main focus?
- Framing: Wide shot, close-up, or medium?
- Depth: Foreground, middle ground, background layers
- Rule of thirds or centered composition?

**Lighting & Atmosphere:**
- Time of day: Golden hour, midday, night, or studio?
- Light direction: Front, side, back, or diffused?
- Mood: Dramatic, serene, energetic, moody?
- Color temperature: Warm, cool, or neutral?

**Artistic Style:**
${hasStyle ? "As specified in prompt" : "Photorealistic, illustration, abstract, digital art, or oil painting?"}
- Reference artists or art movements
- Level of detail: Highly detailed or minimalist?

**Color Palette:**
- Dominant colors
- Accent colors
- Saturation level: Vibrant or muted?

**Technical Specifications:**
- Resolution: 4K, 8K, or standard?
- Aspect ratio: 16:9, 1:1, 9:16?
- Camera: Wide-angle, standard, or telephoto lens?

**Expected Output:**
High-quality, visually cohesive image that matches all specifications and evokes the intended mood`;
}

function enhanceMarketing(prompt: string): string {
  const hasProduct = /product|service|brand|company|business|campaign/i.test(prompt);
  
  return `**Marketing Objective:**
${prompt}

**Target Audience:**
- Who are they? (Demographics, psychographics)
- What are their pain points?
- What motivates them to take action?

**Key Message & Value Prop:**
- What's the main benefit?
- Why should they care?
- What makes this unique?

**Tone & Messaging:**
- Professional, playful, urgent, or inspiring?
- Benefit-focused or feature-focused?
- Emotional or rational appeal?

**Content Structure:**
1. Attention-grabbing headline
2. Problem statement (their pain point)
3. Solution/benefit (your answer)
4. Proof (testimonial, data, or credibility)
5. Strong call-to-action

**Call-to-Action:**
- Specific action: "Buy now," "Learn more," "Sign up"?
- Create urgency: Limited time, exclusive offer?
- Make it easy: One click, no friction

**Success Metrics:**
- Target engagement rate
- Conversion rate goal
- Desired outcome

**Expected Output:**
Persuasive, compelling content that drives action and resonates with your target audience`;
}

function enhanceStudy(prompt: string): string {
  const hasLevel = /beginner|intermediate|advanced|expert|basics|fundamentals/i.test(prompt);
  
  return `**Learning Objective:**
${prompt}

**Difficulty Level:**
${hasLevel ? "As specified" : "Intermediate (adjust based on learner background)"}

**Learning Outcomes:**
After completing this, learners should be able to:
1. Understand the core concepts
2. Apply knowledge to real scenarios
3. Solve problems independently

**Content Structure:**
- Introduction: Why this matters
- Core concepts: Build foundational knowledge
- Examples: Real-world applications
- Practice: Hands-on exercises
- Assessment: Check understanding

**Teaching Methods:**
- Explanation: Clear, concise definitions
- Examples: Multiple scenarios
- Analogies: Relate to familiar concepts
- Practice problems: Reinforce learning

**Resources to Include:**
- Reading materials or articles
- Video explanations or tutorials
- Interactive exercises
- Quizzes or self-assessment

**Engagement Strategies:**
- Break content into digestible chunks
- Use visuals and diagrams
- Provide immediate feedback
- Offer challenges and extensions

**Expected Output:**
Comprehensive, engaging study material that builds knowledge progressively and enables mastery`;
}

function enhanceBusiness(prompt: string): string {
  const hasMetrics = /kpi|roi|revenue|growth|profit|metric|target/i.test(prompt);
  
  return `**Business Objective:**
${prompt}

**Current Situation:**
- What's the starting point?
- What's the problem or opportunity?
- Why is this important now?

**Key Stakeholders:**
- Who makes decisions?
- Who's affected?
- Who implements?

**Success Metrics:**
${hasMetrics ? "Ensure metrics are SMART (Specific, Measurable, Achievable, Relevant, Time-bound)" : "Define KPIs and success criteria"}
- Quantifiable targets
- Timeline for achievement
- How success will be measured

**Constraints & Resources:**
- Budget available
- Timeline/deadline
- Team capacity
- Technical or regulatory constraints

**Action Plan:**
- Phase 1: [What happens first?]
- Phase 2: [Next steps]
- Phase 3: [Final implementation]
- Responsible parties and deadlines

**Risk Management:**
- Potential obstacles
- Mitigation strategies
- Contingency plans

**Expected Output:**
Clear business proposal with actionable steps, realistic timelines, and measurable success criteria`;
}

function enhanceResume(prompt: string): string {
  const hasRole = /manager|engineer|designer|analyst|developer|director|specialist/i.test(prompt);
  
  return `**Resume Enhancement for:**
${prompt}

**Key Achievements to Highlight:**
- Quantifiable results: Revenue, growth %, efficiency gains
- Leadership impact: Team size, scope, outcomes
- Technical expertise: Skills, tools, certifications
- Industry recognition: Awards, publications, speaking

**Experience Level & Positioning:**
- Years of experience
- Career progression
- Unique value proposition
- Industry standing

**Strengths to Emphasize:**
- Technical skills that match job market
- Leadership or team impact
- Problem-solving abilities
- Domain expertise

**Format & Organization:**
1. Professional summary: 2-3 lines highlighting value
2. Core competencies: 6-8 key skills
3. Experience: Reverse chronological, action-oriented bullets
4. Education & certifications
5. Awards or recognition

**Language & Tone:**
- Use strong action verbs
- Quantify achievements
- Show impact, not just duties
- Tailor to target role

**Expected Output:**
Compelling resume that showcases value, passes ATS screening, and gets interviews`;
}

function enhanceResearch(prompt: string): string {
  const hasMethod = /qualitative|quantitative|mixed|survey|interview|experiment|case study/i.test(prompt);
  
  return `**Research Question:**
${prompt}

**Research Approach:**
${hasMethod ? "As specified" : "Qualitative, quantitative, or mixed methods?"}
- Data collection: Surveys, interviews, experiments, observation?
- Sample size and selection criteria
- Timeline and resources needed

**Scope & Boundaries:**
- Geographic or demographic scope
- Time period covered
- What's included/excluded

**Key Variables:**
- What are you measuring?
- Independent variables (what you change)
- Dependent variables (what you measure)
- Control factors

**Literature Review:**
- What's already known?
- What gaps exist?
- Theoretical frameworks to use

**Hypothesis & Expected Findings:**
- What do you expect to find?
- Why would this matter?
- Potential significance

**Deliverables:**
- Research paper or report
- Data analysis and visualizations
- Conclusions and recommendations
- Limitations and future research

**Expected Output:**
Rigorous research plan with clear methodology, realistic scope, and potential for meaningful insights`;
}

function enhanceSocial(prompt: string): string {
  const hasPlatform = /instagram|twitter|tiktok|linkedin|facebook|youtube|threads|bluesky/i.test(prompt);
  
  return `**Social Media Content:**
${prompt}

**Platform & Context:**
${hasPlatform ? "Optimized for specified platform" : "Which platform? (Instagram, Twitter, LinkedIn, TikTok, etc.)"}
- Platform-specific best practices
- Audience expectations
- Optimal content format

**Target Audience:**
- Who follows you?
- What do they care about?
- What problems do they have?
- What engages them?

**Tone & Voice:**
- Authentic and relatable
- Brand-aligned
- Conversational or professional?

**Content Strategy:**
- Main message: What's the point?
- Hook: First line to grab attention
- Body: Deliver value or entertainment
- CTA: What action do you want?

**Engagement Tactics:**
- Hashtag strategy: Relevant, trending, branded
- Emoji use: Enhance readability and mood
- Call-to-action: "Like," "Comment," "Share," "Link in bio"
- Questions: Encourage comments

**Posting Optimization:**
- Best times to post on this platform
- Frequency: Daily, 3x/week, etc.
- Series or standalone content?

**Expected Output:**
Engaging, platform-optimized content that drives interaction, builds community, and aligns with your brand`;
}

// Helper functions
function extractKeywords(text: string): string[] {
  const words = text.toLowerCase().split(/\s+/);
  const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'is', 'are', 'be', 'i', 'you', 'he', 'she', 'it']);
  return words
    .filter(w => w.length > 4 && !stopWords.has(w))
    .slice(0, 3);
}

function estimateWordCount(text: string): number {
  return text.split(/\s+/).length;
}
