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
    slug: 'new-contribution-guide-for-blogs',
    title: 'New contribution guide for blogs on Reuse Library',
    summary:
      'The Reuse Library has launched a new guide for contributors on how to add a blog.',
    expandedContent: `
      <h3>How to add a blog</h3>
      <p>The reuse team has developed an easier method for non-technical contributors, including content designers, to add blogs to the Reuse Library. The method uses free online tools, including AI.</p>

      <h4>Use these steps to add a blog to Reuse Library</h4>
      <ol>
        <li>Write your article with a writing tool such as Microsoft Word.</li>
        <li>Open the <a href="https://govspeak-preview.publishing.service.gov.uk/">Govspeak converter</a>.</li>
        <li>Paste your article into the converter.</li>
        <li>Preview the converted article.</li>
        <li>Copy the converted Markdown.</li>
        <li>Open your preferred AI tool, such as Microsoft Copilot.</li>
        <li>Paste the recommended prompt.</li>
        <li>Paste your article in Govspeak format.</li>
        <li>Ask the AI tool to create a code snippet.</li>
        <li>Open the <a href="https://github.com/ministryofjustice/gov-reuse/blob/main/server/data/blogPosts.ts">blogPosts.ts file</a> on GitHub.</li>
        <li>Select Edit this file or the pencil icon.</li>
        <li>Sign in if GitHub asks you to sign in.</li>
        <li>Copy the code snippet.</li>
        <li>Paste the snippet below <code>const blogPosts: BlogPost[] = [</code>.</li>
        <li>Select Commit changes….</li>
        <li>Enter a commit message, such as “Add new blog”.</li>
        <li>Enter an extended commit message if needed.</li>
        <li>Change the branch name if needed.</li>
        <li>Select Propose changes.</li>
        <li>Edit the pull request title and description. Explain the change and add useful information for the reviewer.</li>
        <li>Select Create pull request.</li>
        <li>Copy the pull request URL.</li>
        <li>Share the URL in the #reuse-library-pr or #reuse-library Slack channels so maintainers can review and publish your blog.</li>
      </ol>

      <h4>AI prompt for generating your code snippet</h4>
      <blockquote>
        <p>Please create a code snippet for me to add a new blog to the reuse library which I can copy and paste into the file. The file I need to add the entry to is: https://github.com/ministryofjustice/gov-reuse/blob/main/server/data/blogPosts.ts. Here is the blog content:</p>
      </blockquote>
      <p>Remember to paste your blog in Govspeak after this prompt.</p>
    `,
    publishedDate: '2026-12-14',
    publishedDateDisplay: '14 December 2026',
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
