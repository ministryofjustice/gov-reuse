import fs from 'node:fs'
import path from 'node:path'

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { parseCatalogueItems } = require('../../scripts/build-external-search-index')

describe('parseCatalogueItems', () => {
  it('keeps author-only items separate from the items around them', () => {
    const source = `
      items: [
        {
          title: 'Author only',
          description: 'First',
          url: 'https://example.com/author-only',
          author: 'Alex Example',
          contentType: 'Community resources',
          profession: 'Developer',
        },
        {
          title: 'With department',
          description:
            'Second',
          url: 'https://example.com/with-department',
          department: "His Majesty's Revenue and Customs",
          contentType: 'Manuals',
          profession: 'All professions',
        },
      ]
    `

    expect(parseCatalogueItems(source)).toEqual([
      {
        title: 'Author only',
        description: 'First',
        url: 'https://example.com/author-only',
        department: '',
        author: 'Alex Example',
        contentType: 'Community resources',
        profession: 'Developer',
      },
      {
        title: 'With department',
        description: 'Second',
        url: 'https://example.com/with-department',
        department: "His Majesty's Revenue and Customs",
        author: '',
        contentType: 'Manuals',
        profession: 'All professions',
      },
    ])
  })

  it('parses every community resource in the content data as its own entry', () => {
    const source = fs.readFileSync(path.resolve(__dirname, 'contentData.ts'), 'utf8')
    const community = parseCatalogueItems(source).filter(
      (item: { contentType: string }) => item.contentType === 'Community resources',
    )

    expect(community.map((item: { title: string }) => item.title)).toEqual(
      expect.arrayContaining(['Pattern Checker', 'X-Gov Open Source Repo Scraper', 'Gov Buy']),
    )
    expect(community.find((item: { title: string }) => item.title === 'Pattern Checker')).toEqual(
      expect.objectContaining({ author: 'Adam Liptrot', department: '', url: 'https://liptrot.org/pattern-checker/' }),
    )
  })
})
