export type BlogPost = {
  slug: string
  title: string
  summary: string
  summaryContinuation?: string
  previewContent?: string
  expandedContent?: string
  quotes?: string[]
  linkText?: string
  linkUrl?: string
  fileName?: string
  imageUrl?: string
  imageAlt?: string
  publishedDate: string
  publishedDateDisplay: string
}

const blogPosts: BlogPost[] = [
  {
    slug: 'growing-the-library-with-community-contributions',
    title: 'Growing the GOV Reuse Library with contributions from across our government community',
    summary:
      'Every day we create brilliant tools, templates and resources that others in government could benefit from. How much more could we achieve if we shared more of what we create?',
    previewContent: `
      <p>With our new <a class="govuk-link" href="/?contentType=Community+resources"><strong>Community contributions</strong></a> section, we’re excited to be growing the library beyond resources formally published by departments and organisations.</p>
      <p>We want our government community to shape and grow the library, so we can learn from each other, reduce duplication and build on existing work. As part of this, we’ve been exploring what individuals across government could share and what people would find useful to reuse.</p>
    `,
    expandedContent: `
      <h3 class="govuk-heading-s">Our first community contributions</h3>
      <p>We’re launching with 5 tools and resources created by people across our government community:</p>
      <ul class="govuk-list govuk-list--bullet">
        <li><a class="govuk-link" href="https://raw.githubusercontent.com/ministryofjustice/prototype-kit-ai-context/main/ai-context.md"><strong>AI context for the GOV.UK Prototype Kit</strong></a>, from Ben Fraser: a resource to help AI tools generate prototype code that follows GOV.UK standards and patterns</li>
        <li><a class="govuk-link" href="https://miro.com/miroverse/strengthsbased-discovery-canvas-ideate/"><strong>Strength-based Discovery Canvas</strong></a>, from Vedika Lall: a Miro canvas to help teams explore the brief, people’s strengths and existing support before starting discovery research</li>
        <li><a class="govuk-link" href="https://liptrot.org/pattern-checker/"><strong>Pattern Checker</strong></a>, from Adam Liptrot: a Chrome extension that highlights potential accessibility issues when implementing GOV.UK, HMRC and DWP design patterns</li>
        <li><a class="govuk-link" href="https://www.uk-x-gov-software-community.org.uk/xgov-opensource-repo-scraper/"><strong>X-Gov Open Source Repo Scraper</strong></a>, from Chris Nesbitt-Smith: a catalogue and leaderboard of public UK government open source repositories, with source code and setup instructions</li>
        <li><a class="govuk-link" href="https://govbuy.run.cns.me/"><strong>Gov Buy</strong></a>, from Chris Nesbitt-Smith: a tool to help people understand how to buy products and services through UK public sector procurement arrangements</li>
      </ul>
      <p>A huge thank you to everyone who has shared their work so far.</p>
      <h3 class="govuk-heading-s">Help us grow the library</h3>
      <p>We’re keen to see what else our government community has been creating.</p>
      <p>It doesn’t need to be formally published or made for reuse to help others. Something you’ve created to solve a problem in your own team could be exactly what someone elsewhere in government needs.</p>
      <p>However big or small, if you’ve created something others could benefit from, we’d love you to <a class="govuk-link" href="/contribute">contribute it to the library</a>.</p>
    `,
    fileName: 'growing-the-library-with-community-contributions.md',
    publishedDate: '2026-12-17',
    publishedDateDisplay: '17 December 2026',
  },
  {
    slug: 'how-we-developed-our-vision-mission-strategy-and-values',
    title: 'How we developed the Reuse Library’s vision, mission, strategy and values',
    summary:
      'Since the GOV Reuse Library launched in September 2025, the working group and the library have grown in size and scope. As a team, we understood the user needs we were meeting, but we needed to agree where we wanted to go next.',
    previewContent: `
      <p>Without a shared direction, a growing team can lack focus. We risked taking on work that did not move us towards our goals and finding it harder to prioritise or explain to others why the library is important.</p>
      <p>We set up an hour-long workshop to help us agree that direction.</p>
    `,
    expandedContent: `
      <h3 class="govuk-heading-m">Why we agreed a vision, mission, strategy and values</h3>
      <p>Agreeing a vision, mission, strategy and values gives us:</p>
      <ul class="govuk-list govuk-list--bullet">
        <li>a clear goal to work towards</li>
        <li>a way to make decisions, by checking if new work fits our vision</li>
        <li>a unifying purpose</li>
        <li>a clear story for stakeholders and senior leaders, so it’s easier to get their support</li>
      </ul>
      <p>On 1 October, the team met online to do this. We used a vision, mission, strategy and values (VMSV) pyramid to structure the session. Working through it as a team meant everyone had a say in where we are heading.</p>
      <p>For each layer, we added ideas to a shared board, grouped them into themes and then agreed a statement together.</p>
      <p>See our <a class="govuk-link" href="/about/vision-and-mission">vision and mission, values, strategy and roadmap</a>.</p>
      <p>Here’s how we got there.</p>

      <h3 class="govuk-heading-m">Our vision</h3>
      <p>We started by asking what change we want to make. Four themes emerged:</p>
      <ul class="govuk-list govuk-list--bullet">
        <li>collaboration across government, so people feel part of one community</li>
        <li>confidence and visibility, so people can see what’s already been made and how others have used it</li>
        <li>designing services more efficiently, by reducing duplication and reusing existing work</li>
        <li>better services for users through wider sharing and more consistency across departments</li>
      </ul>
      <p>We agreed that it’s fine for our vision to overlap with those of other organisations, such as the Government Digital Service (GDS). We’re working towards the same goal of simple, accessible services designed around users’ needs.</p>
      <p><a class="govuk-link" href="/about/vision-and-mission">See our vision and mission</a></p>

      <h3 class="govuk-heading-m">Our mission</h3>
      <p>Next, we looked at what we do regularly to move towards that vision. We grouped the ideas into 4 themes, which became the 4 things we do to achieve our mission.</p>
      <p>We also agreed that the library is for anyone working on UK government services. That includes designers, researchers, policy designers and developers in central and local government. We need to do more research with local government to understand their needs better.</p>

      <h3 class="govuk-heading-m">Our strategy</h3>
      <p>Then we looked at how we could achieve our mission. Ideas included giving demos of the library and getting support from senior leaders.</p>
      <p>We grouped these into 3 strands of work, which became our strategy.</p>
      <p><a class="govuk-link" href="/about/strategy-and-roadmap">See our strategy and roadmap</a></p>

      <h3 class="govuk-heading-m">Our values</h3>
      <p>Finally, we talked about the character of our team and how we want to work. We want to support the people who work with us to grow, and make sure the library is welcoming to people at the start of their careers.</p>
      <p><a class="govuk-link" href="/about/values">See our shared values</a></p>

      <h3 class="govuk-heading-m">What happens next</h3>
      <p>We’re now using our vision, mission, strategy and values (VMSV) to shape our roadmap and decide what to prioritise.</p>
      <p>Our next steps are to:</p>
      <ul class="govuk-list govuk-list--bullet">
        <li>agree how we will measure the library’s impact</li>
        <li>find more ways to share the library, like demos and community calls</li>
        <li>make it easier for people to contribute</li>
        <li>do more research with local government to understand their needs</li>
      </ul>
      <p>We’ll review our VMSV regularly to make sure it still reflects what we’re learning.</p>
      <p>If you work on government services and want to get involved, find out:</p>
      <ul class="govuk-list govuk-list--bullet">
        <li><a class="govuk-link" href="/contribute">how to contribute</a></li>
        <li><a class="govuk-link" href="https://app.slack.com/client/E01066BNN9G/C0CF90RTYN4">contact the team</a></li>
        <li><a class="govuk-link" href="https://app.slack.com/client/E01066BNN9G/C08QV1W374H">join our community</a></li>
      </ul>
    `,
    publishedDate: '2026-12-17',
    publishedDateDisplay: '17 December 2026',
  },
  {
    slug: 'playbook-for-agentic-ai-in-local-government-added',
    title: 'A Playbook for Agentic AI in Local Government added',
    summary:
      'We’ve added A Playbook for Agentic AI in Local Government to the GOV Reuse Library. It gives guidance on assessing risks and adopting agentic AI responsibly in local government.',
    linkText: 'Explore A Playbook for Agentic AI in Local Government',
    linkUrl: 'https://www.local.gov.uk/publications/playbook-agentic-ai-local-government',
    publishedDate: '2026-11-26',
    publishedDateDisplay: '26 November 2026',
  },
  {
    slug: 'defra-ai-digital-toolkit-added',
    title: 'Defra AI Digital Toolkit added',
    summary:
      'We’ve added the Defra AI Digital Toolkit to the GOV Reuse Library. It brings together guidance, tools and reusable AI patterns to help teams use artificial intelligence safely and responsibly.',
    linkText: 'Explore the Defra AI Digital Toolkit',
    linkUrl: 'https://digital.defra.gov.uk/ai-toolkit',
    publishedDate: '2026-11-26',
    publishedDateDisplay: '26 November 2026',
  },
  {
    slug: 'making-the-case-for-digital-added',
    title: 'Making the Case for Digital added',
    summary:
      'We’ve added Making the Case for Digital to the GOV Reuse Library. Use it for guidance, practical prompts and council examples when developing business cases for digital investment.',
    linkText: 'Explore Making the Case for Digital',
    linkUrl: 'https://www.local.gov.uk/publications/making-case-digital-guide-local-authorities',
    publishedDate: '2026-11-26',
    publishedDateDisplay: '26 November 2026',
  },
  {
    slug: 'local-government-reorganisation-digital-and-cyber-playbook-added',
    title: 'Local Government Reorganisation Digital and Cyber Playbook added',
    summary:
      'We’ve added the Local Government Reorganisation Digital and Cyber Playbook to the GOV Reuse Library. It includes guidance, templates and case studies for managing digital, data and cyber activities during local government reorganisation.',
    linkText: 'Explore the Local Government Reorganisation Digital and Cyber Playbook',
    linkUrl: 'https://www.localdigital.gov.uk/playbook/',
    publishedDate: '2026-11-26',
    publishedDateDisplay: '26 November 2026',
  },
  {
    slug: 'future-councils-playbook-added',
    title: 'Future Councils Playbook added',
    summary:
      'We’ve added the Future Councils Playbook to the GOV Reuse Library. It provides downloadable tools to help councils understand problems, identify root causes and assess their impact.',
    linkText: 'Explore the Future Councils Playbook',
    linkUrl: 'https://www.localdigital.gov.uk/future-councils/playbook/',
    publishedDate: '2026-11-26',
    publishedDateDisplay: '26 November 2026',
  },
  {
    slug: 'co-design-toolkit-for-early-years-services-added',
    title: 'Co-design Toolkit for Early Years Services added',
    summary:
      'We’ve added the Co-design Toolkit for Early Years Services to the GOV Reuse Library. It offers activity cards, tools and guidance for co-designing public services with communities.',
    linkText: 'Explore the Co-design Toolkit for Early Years Services',
    linkUrl: 'https://openpolicy.blog.gov.uk/2026/01/06/launching-a-new-co-design-toolkit-for-early-years-services/',
    publishedDate: '2026-11-26',
    publishedDateDisplay: '26 November 2026',
  },
  {
    slug: 'defra-interactive-map-added',
    title: 'Defra Interactive Map added',
    summary:
      'We’ve added the Defra Interactive Map to the GOV Reuse Library. It’s an accessible, open-source interactive map component for government services, with examples and developer guidance.',
    linkText: 'Explore the Defra Interactive Map',
    linkUrl: 'https://defra.github.io/interactive-map/',
    publishedDate: '2026-11-26',
    publishedDateDisplay: '26 November 2026',
  },
  {
    slug: 'govuk-brand-guidelines-added',
    title: 'GOV.UK Brand Guidelines added',
    summary:
      'We’ve added the GOV.UK Brand Guidelines to the GOV Reuse Library. They set out how to use GOV.UK logos, colour, typography and illustrations across different channels.',
    linkText: 'Explore the GOV.UK Brand Guidelines',
    linkUrl: 'https://brand.design-system.service.gov.uk/',
    publishedDate: '2026-11-26',
    publishedDateDisplay: '26 November 2026',
  },
  {
    slug: 'building-a-culture-of-reuse-research',
    title: 'Building a culture of reuse: researching the behaviours, needs and barriers across government',
    summary:
      'When it comes to reusing digital assets, are you a decider, maker, learner or contributor? Find out in our newly published summary of research on reuse. It brings together everything we’ve learned since the Reuse Library launched in October 2025, and we’ll keep updating it as new insights emerge.',
    linkText: 'Read our research on reuse',
    linkUrl: '/research-on-reuse',
    publishedDate: '2026-11-10',
    publishedDateDisplay: '10 November 2026',
  },
  {
    slug: 'gov-reuse-library-turns-one-at-sd-in-gov',
    title: 'GOV Reuse Library turns one at SD in Gov',
    summary:
      'A year after launching the GOV Reuse Library, we took it to SD in Gov in Edinburgh to share what we’ve learned so far about reuse across government.',

    previewContent: `
      <p>Our goal was to bring together useful things that already exist across government and make them easier to find. A year on, thousands of people have come through the library, found something useful, and followed it back to the team or resource it came from.</p>
      <p>Over that year, we’ve learned that finding the resource is often only one part of the job. People also need to understand what something is for, whether it will work in their context, how current it is, and sometimes who they can speak to about it.</p>
    `,
    expandedContent: `
      <p>At SD in Gov, we talked through some of the things we’ve been trying in response to that, including better discovery, connecting design systems, different ways into the library, and how we might support more informal sharing between teams.</p>
      <p>We also set up a <strong>Great Wall of Reuse</strong> at the conference. We asked people two questions: what are you looking to reuse, and what have you made that someone else could reuse?</p>
      <p>Some of the things people shared included a request for “personas and research about accessibility and inclusion”. Others offered resources they already had, including DWP internal style guides for health and disability and Universal Credit, and work on safeguarding and trauma-informed design.</p>
      <p>It gave us a useful glimpse of what could happen if more of this work was visible across government. People are looking for things that already exist, and other teams are often happy to share them.</p>
      <p>As we head into the library’s second year, we want to work with more people across government to find that work, understand what would be useful to share, and keep improving the library based on what people actually need.</p>
      <p>If your team has something that others could reuse, or you’d like to get involved in the work, we’d love to hear from you.</p>
      <p><a class="govuk-link" href="https://forms.cloud.microsoft/e/9qFugLihRa">Contribute to the GOV Reuse Library – Fill in form</a></p>
    `,
    imageUrl: '/assets/images/great-wall-of-reuse.jpg',
    imageAlt: 'Great Wall of Reuse board with sticky notes at the SD in Gov conference in Edinburgh',
    fileName: 'gov-reuse-library-turns-one-at-sd-in-gov.md',
    publishedDate: '2026-10-01',
    publishedDateDisplay: '1 October 2026',
  },
  {
    slug: 'govuk-design-system-community-resources-added',
    title: 'GOV.UK Design System community resources and tools added',
    summary:
      'We’ve added the GOV.UK Design System community resources and tools to the GOV Reuse Library, making community-contributed resources easier to find.',
    linkText: 'Explore GOV.UK Design System community resources and tools',
    linkUrl: 'https://design-system.service.gov.uk/community/resources-and-tools/',
    publishedDate: '2026-10-01',
    publishedDateDisplay: '1 October 2026',
  },
  {
    slug: 'ai-knowledge-hub-added',
    title: 'AI Knowledge Hub added',
    summary:
      'We’ve added the AI Knowledge Hub to the GOV Reuse Library, making guidance and resources about artificial intelligence easier to find.',
    linkText: 'Explore the AI Knowledge Hub',
    linkUrl: 'https://ai.gov.uk/knowledge-hub/',
    publishedDate: '2026-10-01',
    publishedDateDisplay: '1 October 2026',
  },
  {
    slug: 'artificial-intelligence-public-sector-resources-added',
    title: 'Artificial intelligence resources for the public sector added',
    summary:
      'We’ve added the GOV.UK collection of artificial intelligence resources for the public sector to the GOV Reuse Library, making government AI guidance and resources easier to find.',
    linkText: 'Explore artificial intelligence resources for the public sector',
    linkUrl:
      'https://www.gov.uk/government/collections/artificial-intelligence-resources-for-the-public-sector?mc_cid=b97cd2f51b&mc_eid=17ce865235',
    publishedDate: '2026-10-01',
    publishedDateDisplay: '1 October 2026',
  },
  {
    slug: 'reuse-and-share-local-public-services-innovation-summit-2026',
    title: 'GOV Reuse Library joins the #ReuseAndShare conversation',
    summary:
      'The GOV Reuse Library joined local government and technology leaders at techUK’s Local Public Services Innovation Summit to discuss how sharing and reusing existing work can help public sector teams avoid duplication. The #ReuseAndShare session brought together central government, local government and industry to explore how teams can collaborate, build on what already works and make technology easier to reuse across public services.',
    imageUrl: '/assets/images/image1.png',
    imageAlt: 'Panel discussion at the Local Public Services Innovation Summit',
    linkText: 'View the Local Public Services Innovation Summit',
    linkUrl: 'https://www.techuk.org/what-we-deliver/events/local-public-services-innovation-summit-2026.html',
    publishedDate: '2026-09-18',
    publishedDateDisplay: '18 September 2026',
  },
  {
    slug: 'department-for-education-design-system-added',
    title: 'Department for Education Design System added',
    summary:
      'We’ve added the Department for Education Design System to the GOV Reuse Library, making it easier to find and learn from components, patterns and guidance used by Department for Education teams.',
    linkText: 'Explore the Department for Education Design System',
    linkUrl: 'https://design.education.gov.uk/design-system/',
    publishedDate: '2026-09-07',
    publishedDateDisplay: '7 September 2026',
  },
  {
    slug: 'ai-context-file-link-fixed',
    title: 'AI context file link fixed',
    summary: 'We’ve fixed the broken link to the AI context file for the GOV.UK Prototype Kit.',
    linkText: 'View the AI context file',
    linkUrl: '/assets/ai-context.md',
    publishedDate: '2026-09-07',
    publishedDateDisplay: '7 September 2026',
  },
  {
    slug: 'getting-started-with-reuse',
    title: 'Getting started with reuse',
    summary:
      'Our new guide brings together useful resources for people designing, researching, developing or managing government services. It helps you start with work that already exists, find research and evidence, use artificial intelligence responsibly, make services accessible and inclusive, understand how service teams work, and find relevant government standards and guidance.',
    summaryContinuation:
      'This is our first guide of this kind, and we’re researching and testing how useful this approach is. What we learn will help us understand how the GOV Reuse Library can better support people to discover relevant resources and know where to start.',
    linkText: 'Explore the Getting started with reuse guide',
    linkUrl: '/new-starter-guide',
    publishedDate: '2026-09-07',
    publishedDateDisplay: '7 September 2026',
  },
  {
    slug: 'home-office-user-researchers-join-working-group',
    title: 'Home Office user researchers join working group',
    summary:
      'Home Office user researchers have joined the Reuse Library working group to help ensure the website continues to evolve based on the needs of digital teams across the public sector. Find out more about their research plans and the different ways you can get involved.',
    linkText: 'Read the ‘Design once, reuse everywhere’ blog',
    linkUrl: 'https://hodigital.blog.gov.uk/2026/07/20/design-once-reuse-everywhere/',
    publishedDate: '2026-07-20',
    publishedDateDisplay: '20 July 2026',
  },
  {
    slug: 'research-participants-needed',
    title: 'Research participants needed for the GOV Reuse Library',
    summary:
      'You can take part in research to help inform and improve the GOV Reuse Library. We have a cross-government team of user researchers carrying out regular research to ensure the GOV Reuse Library meets the needs of digital teams across the public sector.',
    linkText: 'Sign up to take part in GOV Reuse Library research',
    linkUrl: 'https://passport-office-surveys.homeoffice.gov.uk/s/govreuse/',
    publishedDate: '2026-07-20',
    publishedDateDisplay: '20 July 2026',
  },
  {
    slug: 'keyword-search-now-live',
    title: 'Keyword search now live on the GOV Reuse Library',
    summary:
      'You can now search the GOV Reuse Library’s digital assets much faster using our new search box. While work on our AI-powered search prototype continues, this new feature reduces browsing time. Simply enter a keyword, like ‘autocomplete’, ‘dropdown’ or ‘table’, and select from a list of results that take you straight to the relevant resource. The search feature means you no longer need to scroll down the GOV Reuse Library homepage to search individual government design websites. “This is the first version of our search and we aim to bring further improvements in the coming months to make it more intelligent and useful,” says developer Sandhya Buddharaju. Use the Contribute page to share your feedback, including suggestions for improvements.',
    linkText: 'Try keyword search on the GOV Reuse Library',
    linkUrl: '/',
    publishedDate: '2026-06-29',
    publishedDateDisplay: '29 June 2026',
  },
  {
    slug: 'services-week-2026',
    title: 'GOV Reuse Library showcased during Services Week 2026',
    summary:
      'Watch the GOV Reuse Library team’s workshop on the library and the new AI search prototype. This interactive session begins with an introduction to the GOV Reuse Library, followed by an exploration of user needs.',
    linkText: 'Watch the GOV Reuse Library Services Week 2026 session',
    linkUrl: 'https://www.youtube.com/watch?v=_ak8fYMVhEw',
    publishedDate: '2026-06-29',
    publishedDateDisplay: '29 June 2026',
  },
  {
    slug: 'ai-search-lower-public-sector-costs',
    title: 'AI-powered search could ‘lower costs across the public sector’',
    summary:
      'The GOV Reuse Library’s AI-powered search prototype “aims to address a common public sector challenge where government teams repeatedly build design components, service patterns and guidance from scratch because they cannot locate existing work developed by other departments”, according to UKAuthority, a specialist public sector IT news provider.',
    linkText: 'Read the UKAuthority article about the GOV Reuse Library AI search prototype',
    linkUrl: 'https://www.ukauthority.com/articles/gov-reuse-library-develops-ai-powered-design-search-tool',
    publishedDate: '2026-06-18',
    publishedDateDisplay: '18 June 2026',
  },
  {
    slug: 'ai-search-ux-scotland',
    title: 'AI search prototype takes centre stage at UX Scotland',
    summary:
      'The GOV Reuse Library team, working with the Ministry of Justice and Red Hat, showcased a new AI-powered prototype at this year’s UX Scotland conference. The proof of concept enables users to search across government design systems using natural language and was made available for three days, allowing attendees to test the tool and share their feedback.',
    linkText: 'View the GOV Reuse Library talk on the UX Scotland programme',
    linkUrl:
      'https://uxscotland.net/programme/could-you-find-it-if-it-already-existed-using-ai-search-make-reuse-easier-across',
    publishedDate: '2026-06-11',
    publishedDateDisplay: '11 June 2026',
  },
  {
    slug: 'ai-search-prototype-feedback',
    title: 'What people are saying about the GOV Reuse Library AI search prototype',
    summary:
      'The GOV Reuse Library’s new AI search prototype is creating quite a buzz. The feature was made available temporarily in June for the UX Scotland conference. In just three days, it recorded 621 searches. The prototype is still a work in progress, but comments left in our feedback survey have been encouraging:',
    quotes: [
      '“Please keep going with this, it’s really useful”',
      '“Keep up the great work!”',
      '“Really great start!”',
      '“Overall this is a great concept and would be very useable for our designers. Great work.”',
      '“I love the idea of this but it will rely on the underlying data being organised in a way that will produce meaningful and full results.”',
    ],
    publishedDate: '2026-06-10',
    publishedDateDisplay: '10 June 2026',
  },
  {
    slug: 'finding-components-without-knowing-their-names',
    title: 'Finding reusable components without knowing their names',
    summary:
      'During a four-week exploration with Red Hat, the GOV Reuse Library team tested how people could find components and patterns across government design systems without needing to know what they were called. The proof of concept allowed people to describe the problem they were trying to solve in their own words and returned potentially relevant reusable resources.',
    linkText: 'Read about our exploration of problem-based search',
    linkUrl:
      'https://mojdigital.blog.gov.uk/2026/06/04/could-you-find-it-if-it-already-existed-making-reuse-easier-across-government-using-ai-search/',
    publishedDate: '2026-06-04',
    publishedDateDisplay: '4 June 2026',
  },
  {
    slug: 'contribute-page-launched',
    title: 'New GOV Reuse Library Contribute page launched',
    summary:
      'Spotted a broken link? Seen out-of-date content? Want to suggest a new resource? You can help keep the GOV Reuse Library useful and up to date by suggesting new resources or updates to existing listings using our new Contribute page.',
    linkText: 'Go to the GOV Reuse Library Contribute page',
    linkUrl: '/contribute',
    publishedDate: '2026-06-04',
    publishedDateDisplay: '4 June 2026',
  },
  {
    slug: 'gov-reuse-library-goes-live',
    title: 'GOV Reuse Library goes live!',
    summary:
      'The GOV Reuse Library is a cross-government initiative that helps teams find and reuse existing design systems, service patterns, tools, guidance and other digital assets. Created by the Ministry of Justice with partners across government, it aims to reduce duplication, improve collaboration, speed up delivery and support more consistent services.',
    linkText: 'Read the GOV Reuse Library launch blog',
    linkUrl: 'https://mojdigital.blog.gov.uk/2025/10/02/introducing-the-gov-reuse-library/',
    publishedDate: '2025-10-02',
    publishedDateDisplay: '2 October 2025',
  },
  {
    slug: 'reuse-by-design-sdingov-2025',
    title: 'Making the case for “reuse by design” at SDinGov 2025',
    summary:
      'Watch Ministry of Justice experts explain how government can reduce duplication by adopting a “reuse by design” culture at Service Design in Government 2025. Discover the Ministry of Justice’s share and reuse strategy, covering reusable infrastructure, service patterns, design systems, common components and cross-government collaboration to unlock savings and improve public services.',
    linkText: 'Watch the “reuse by design” talk from SDinGov 2025',
    linkUrl: 'https://vimeo.com/showcase/12030663?video=1133197526',
    publishedDate: '2025-09-18',
    publishedDateDisplay: '18 September 2025',
  },
]

export const getBlogPosts = (): BlogPost[] =>
  [...blogPosts].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => blogPosts.find(post => post.slug === slug)
