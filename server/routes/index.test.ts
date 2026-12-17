import type { Express } from 'express'
import request from 'supertest'
import { appWithAllRoutes, user } from './testutils/appSetup'
import { getBlogPosts } from '../data/blogPosts'
import InfoService from '../services/infoService'
import SearchService from '../services/searchService'
import {
  DesignManualInfo,
  DesignSystemInfo,
  ProductInfo,
  ServicePatternInfo,
  StandardInfo,
  StyleGuideInfo,
} from '../@types/records'

jest.mock('../services/infoService')
jest.mock('../services/searchService')

const infoService = {
  getDesignSystems: jest.fn(),
  getManuals: jest.fn(),
  getDesignHistories: jest.fn(),
  getAiResources: jest.fn(),
  getCommunityResources: jest.fn(),
  getProducts: jest.fn(),
  getServicePatterns: jest.fn(),
  getStandards: jest.fn(),
  getStyleGuides: jest.fn(),
  getDepartmentFilters: jest.fn(),
  getContentTypesFilters: jest.fn(),
  getProfessionsFilters: jest.fn(),
} as unknown as jest.Mocked<InfoService>

const searchService = new SearchService(null) as jest.Mocked<SearchService>

let app: Express

beforeEach(() => {
  app = appWithAllRoutes({
    services: {
      infoService,
      searchService,
    },
    userSupplier: () => user,
  })
})

afterEach(() => {
  jest.resetAllMocks()
})

describe('GET /', () => {
  const info = {
    title: 'Test title',
    description: 'Test description',
    url: 'http://localhost:8080',
    department: 'Test department',
    contentType: 'Test content type',
    profession: 'Test profession',
  }

  const designSystems: DesignSystemInfo = info
  const manuals: DesignManualInfo = { ...info, tags: ['New'] }
  const designHistories = [{ ...info, title: 'DfE design histories', contentType: 'Design histories' }]
  const aiResource: DesignManualInfo = { ...info, title: 'AI Knowledge Hub', contentType: 'AI' }
  const products: ProductInfo = info
  const servicePatterns: ServicePatternInfo = info
  const standards: StandardInfo = info
  const styleGuides: StyleGuideInfo = info

  beforeEach(() => {
    infoService.getDesignSystems.mockResolvedValue([designSystems])
    infoService.getManuals.mockResolvedValue([manuals])
    infoService.getDesignHistories.mockResolvedValue(designHistories)
    infoService.getAiResources.mockResolvedValue([aiResource])
    infoService.getCommunityResources.mockResolvedValue([])
    infoService.getProducts.mockResolvedValue([products])
    infoService.getServicePatterns.mockResolvedValue([servicePatterns])
    infoService.getStandards.mockResolvedValue([standards])
    infoService.getStyleGuides.mockResolvedValue([styleGuides])
  })

  it('should render index page', () => {
    return request(app)
      .get('/')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('GOV Reuse Library')
        expect(res.text).toContain('Artificial intelligence')
        expect(res.text).toContain('AI Knowledge Hub')
        expect(res.text).toContain('Design histories')
        expect(res.text).toContain('DfE design histories')
        expect(res.text).not.toContain('Community resources')
        expect(res.text).toContain('New')
      })
  })

  it('should render community contributions with the contributor name', () => {
    infoService.getCommunityResources.mockResolvedValue([
      { ...info, title: 'Community prototype kit', author: 'Alex Example', contentType: 'Community resources' },
    ])

    return request(app)
      .get('/')
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('Community contributions')
        expect(res.text).toContain('Community prototype kit')
        expect(res.text).toContain('Contributor: <span>Alex Example</span>')
        expect(res.text.indexOf('Community contributions')).toBeGreaterThan(res.text.indexOf('Style guides'))
      })
  })
})

describe('GET /research-on-reuse', () => {
  it('should render research about reuse in government', () => {
    return request(app)
      .get('/research-on-reuse')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('Understanding reuse across government')
        expect(res.text).toContain('Deciders')
        expect(res.text).toContain('Connecting with others')
        expect(res.text).toContain('alt="Illustrations of four reuse behaviour types')
        expect(res.text).toContain('src="/assets/images/research-reuse-behaviour-types.png"')
        expect(res.text).toContain('alt="Colleagues considering where to find help')
        expect(res.text).toContain('src="/assets/images/research-reuse-where-to-find-help.png"')
        expect(res.text).toContain('How we’re using our research')
        expect(res.text).toContain('https://forms.cloud.microsoft/e/W4UFgnqgPi')
        expect(res.text).toContain('Research on reuse')
        const navigationStart = res.text.indexOf('class="govuk-service-navigation"')
        const navigationEnd = res.text.indexOf('</section>', navigationStart)
        const navigation = res.text.slice(navigationStart, navigationEnd)
        const navigationPaths = ['/new-starter-guide', '/research-on-reuse', '/contribute', '/news', '/about']
        const navPositions = navigationPaths.map(path => navigation.indexOf(`href="${path}"`))
        expect(navPositions.every(position => position >= 0)).toBe(true)
        expect(navPositions).toEqual([...navPositions].sort((a, b) => a - b))
      })
  })
})

describe('GET /news', () => {
  it('should render the news page', () => {
    return request(app)
      .get('/news')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('What&rsquo;s new')
        const renderedPostSlugs = Array.from(
          res.text.matchAll(/<li class="news-list__item" id="([^"]+)"/g),
          match => match[1],
        )
        const expectedPostSlugs = getBlogPosts()
          .slice(0, 8)
          .map(post => post.slug)

        expect(renderedPostSlugs).toEqual(expectedPostSlugs)
      })
  })

  it('should show older news updates on the next page', () => {
    return request(app)
      .get('/news?page=2')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain(
          'Building a culture of reuse: researching the behaviours, needs and barriers across government',
        )
        expect(res.text).toContain('GOV Reuse Library turns one at SD in Gov')
        expect(res.text).toContain('GOV.UK Design System community resources and tools added')
        expect(res.text).toContain('AI Knowledge Hub added')
        expect(res.text).toContain('Artificial intelligence resources for the public sector added')
        expect(res.text.indexOf('GOV Reuse Library turns one at SD in Gov')).toBeLessThan(
          res.text.indexOf('GOV.UK Design System community resources and tools added'),
        )
        expect(res.text).toContain('Read more')
        expect(res.text.match(/js-copy-news-link/g) ?? []).toHaveLength(8)
      })
  })

  it('should show the oldest news updates on the third page', () => {
    return request(app)
      .get('/news?page=3')
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('Home Office user researchers join working group')
        expect(res.text).toContain('https://hodigital.blog.gov.uk/2026/07/20/design-once-reuse-everywhere/')
        expect(res.text).toContain('Getting started with reuse')
        const firstParagraphEnd = res.text.indexOf('relevant government standards and guidance.')
        const secondParagraphStart = res.text.indexOf('This is our first guide')
        const secondParagraphTag = res.text.lastIndexOf(
          '<p class="govuk-body govuk-!-margin-top-4">',
          secondParagraphStart,
        )

        expect(firstParagraphEnd).toBeGreaterThan(-1)
        expect(secondParagraphTag).toBeGreaterThan(firstParagraphEnd)
      })
  })
})

describe('About pages', () => {
  it.each([
    ['/about', 'About the GOV Reuse Library'],
    ['/about/vision-and-mission', 'Our vision is that people who design government services'],
    ['/about/strategy-and-roadmap', 'https://github.com/orgs/ministryofjustice/projects/204'],
    ['/about/values', 'transparent and open to feedback and ideas'],
  ])('should render %s with the about side navigation', (path, expectedContent) => {
    return request(app)
      .get(path)
      .expect('Content-Type', /html/)
      .expect(200)
      .expect(res => {
        expect(res.text).toContain(expectedContent)
        expect(res.text).toContain('moj-side-navigation')
        expect(res.text).toContain(`<a href="${path}" aria-current="location">`)
      })
  })
})

describe('GET /news?post=:slug', () => {
  it('should redirect to the page containing an update that has moved off page 1', () => {
    return request(app)
      .get('/news?post=getting-started-with-reuse')
      .expect(302)
      .expect('Location', '/news?page=3#getting-started-with-reuse')
  })

  it('should redirect to page 2 for an update that has moved off page 1', () => {
    return request(app)
      .get('/news?post=building-a-culture-of-reuse-research')
      .expect(302)
      .expect('Location', '/news?page=2#building-a-culture-of-reuse-research')
  })

  it('should redirect to the page containing an update', () => {
    return request(app)
      .get('/news?post=govuk-brand-guidelines-added')
      .expect(302)
      .expect('Location', /^\/news(?:\?page=\d+)?#govuk-brand-guidelines-added$/)
      .then(response =>
        request(app)
          .get(response.headers.location.split('#')[0])
          .expect(200)
          .expect(res => {
            expect(res.text).toContain('id="govuk-brand-guidelines-added"')
          }),
      )
  })

  it('should render page 1 for an unknown slug', () => {
    return request(app).get('/news?post=does-not-exist').expect(200)
  })
})

describe('GET /news/:slug', () => {
  it('should render the community contributions post with links to the library sections', () => {
    return request(app)
      .get('/news/growing-the-library-with-community-contributions')
      .expect(200)
      .expect(res => {
        expect(res.text).toContain('Our first community contributions')
        expect(res.text).toContain('href="/?contentType=Community+resources"')
        expect(res.text).toContain('href="/contribute"')
        expect(res.text).toContain('href="https://govbuy.run.cns.me/"')
      })
  })

  it('should return 404 for unknown post slugs', () => {
    return request(app).get('/news/does-not-exist').expect(404)
  })
})

describe('GET /search-suggest', () => {
  it('should include community resources that have a contributor but no department', () => {
    const emptyCatalogueMethods = [
      infoService.getDesignSystems,
      infoService.getManuals,
      infoService.getDesignHistories,
      infoService.getProducts,
      infoService.getServicePatterns,
      infoService.getStandards,
      infoService.getStyleGuides,
    ]
    emptyCatalogueMethods.forEach(method => method.mockResolvedValue([]))
    infoService.getCommunityResources.mockResolvedValue([
      {
        title: 'Community prototype kit',
        description: 'A kit for building prototypes',
        url: 'https://example.com/prototype-kit',
        author: 'Alex Example',
        contentType: 'Community resources',
        profession: 'All professions',
      },
    ])

    return request(app)
      .get('/search-suggest?searchQuery=prototype')
      .expect(200)
      .expect(res => {
        expect(res.body.results).toEqual([
          expect.objectContaining({
            title: 'Community prototype kit',
            url: 'https://example.com/prototype-kit',
            parent: 'Alex Example',
          }),
        ])
      })
  })
})

describe('GET /news/rss.xml', () => {
  it('should include the new resource updates with working news-page links', () => {
    return request(app)
      .get('/news/rss.xml')
      .expect('Content-Type', /application\/rss\+xml/)
      .expect(200)
      .expect(res => {
        expect(res.text).not.toContain('<title>New learning resources and design histories added</title>')
        expect(res.text).toContain('<title>GOV.UK Design System community resources and tools added</title>')
        expect(res.text).toContain('<title>AI Knowledge Hub added</title>')
        expect(res.text).toContain('<title>Defra Interactive Map added</title>')
        expect(res.text).toContain(
          '<title>Growing the GOV Reuse Library with contributions from across our government community</title>',
        )
        expect(res.text).toContain(
          '<link>https://reuselibrary.service.justice.gov.uk/news/growing-the-library-with-community-contributions</link>',
        )
        expect(res.text).toContain(
          '<title>How we developed the Reuse Library’s vision, mission, strategy and values</title>',
        )
        expect(res.text).toContain(
          '<link>https://reuselibrary.service.justice.gov.uk/news?post=how-we-developed-our-vision-mission-strategy-and-values</link>',
        )
        expect(res.text).toContain(
          '<link>https://reuselibrary.service.justice.gov.uk/news?post=govuk-brand-guidelines-added</link>',
        )
        expect(res.text).toContain('<title>Artificial intelligence resources for the public sector added</title>')
        expect(res.text).toContain(
          '<link>https://reuselibrary.service.justice.gov.uk/news?post=govuk-design-system-community-resources-added</link>',
        )
        expect(res.text).toContain(
          '<link>https://reuselibrary.service.justice.gov.uk/news?post=ai-knowledge-hub-added</link>',
        )
        expect(res.text).toContain(
          '<link>https://reuselibrary.service.justice.gov.uk/news?post=artificial-intelligence-public-sector-resources-added</link>',
        )
        expect(res.text).toContain(
          '<guid isPermaLink="true">https://reuselibrary.service.justice.gov.uk/news#govuk-brand-guidelines-added</guid>',
        )
        expect(res.text).toContain(
          '<guid isPermaLink="true">https://reuselibrary.service.justice.gov.uk/news#ai-knowledge-hub-added</guid>',
        )
        expect(res.text.indexOf('<title>GOV Reuse Library turns one at SD in Gov</title>')).toBeLessThan(
          res.text.indexOf('<title>GOV.UK Design System community resources and tools added</title>'),
        )
      })
  })
})
