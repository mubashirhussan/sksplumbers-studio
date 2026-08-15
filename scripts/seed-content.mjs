/**
 * Seeds all sitemap pages into Sanity.
 * Usage:
 *   Git Bash:  SANITY_API_TOKEN=sk... npm run seed
 *   Or create .env.local with: SANITY_API_TOKEN=sk...
 */
import {readFileSync, existsSync} from 'fs'
import {join, dirname} from 'path'
import {fileURLToPath} from 'url'
import {createClient} from '@sanity/client'
import {
  categories,
  services,
  pages,
  posts,
  siteSettingsDoc,
  siteHeaderDoc,
  siteFooterDoc,
  homePageDoc,
  galleryPageDoc,
  buildCategoryDoc,
  buildServiceDoc,
  buildPageDoc,
  buildPostDoc,
} from '../data/seed.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envPathLocal = join(__dirname, '..', '.env.local')
const envPath = join(__dirname, '..', '.env')
for (const filePath of [envPathLocal, envPath]) {
  if (process.env.SANITY_API_TOKEN || !existsSync(filePath)) continue
  const env = readFileSync(filePath, 'utf8')
  for (const line of env.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const [key, ...rest] = trimmed.split('=')
    if (key === 'SANITY_API_TOKEN') {
      process.env.SANITY_API_TOKEN = rest.join('=').trim().replace(/^["']|["']$/g, '')
    }
  }
}

const client = createClient({
  projectId: 'yk2toi4y',
  dataset: 'production',
  apiVersion: '2026-05-15',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

const imageCache = new Map()

async function uploadImage(url, filename) {
  if (imageCache.has(url)) return imageCache.get(url)

  const response = await fetch(url)
  if (!response.ok) throw new Error(`Failed to fetch image: ${url}`)

  const buffer = Buffer.from(await response.arrayBuffer())
  const asset = await client.assets.upload('image', buffer, {filename})
  imageCache.set(url, asset._id)
  return asset._id
}

async function removeOldDocs(type, keepIds) {
  const docs = await client.fetch(`*[_type == $type]._id`, {type})
  const toDelete = docs.filter((id) => !keepIds.includes(id))
  if (!toDelete.length) return

  for (const id of toDelete) {
    await client.delete(id)
    console.log(`  ✗ removed old ${type}: ${id}`)
  }
}

async function seed() {
  if (!process.env.SANITY_API_TOKEN) {
    console.error('Error: Set SANITY_API_TOKEN environment variable with write access.')
    process.exit(1)
  }

  console.log('Seeding site settings...')
  await client.createOrReplace(siteSettingsDoc)

  console.log('Seeding header...')
  await client.createOrReplace(siteHeaderDoc)
  console.log('  ✓ siteHeader')

  console.log('Seeding footer...')
  await client.createOrReplace(siteFooterDoc)
  console.log('  ✓ siteFooter')

  console.log('Uploading images...')
  for (const url of new Set([
    ...categories.map((c) => c.imageUrl),
    ...services.map((s) => s.imageUrl),
    ...posts.map((p) => p.imageUrl),
  ])) {
    await uploadImage(url, url.split('/').pop())
    console.log(`  ✓ ${url.split('photo-')[1]?.slice(0, 12) || 'image'}`)
  }

  console.log('Seeding categories...')
  const categoryIds = categories.map((c) => `category-${c.slug}`)
  for (const category of categories) {
    const imageId = await uploadImage(category.imageUrl, `${category.slug}.jpg`)
    const doc = buildCategoryDoc(category, imageId)
    await client.createOrReplace(doc)
    console.log(`  ✓ ${category.slug}`)
  }

  console.log('Seeding services...')
  const serviceIds = services.map((s) => `service-${s.slug}`)
  for (const service of services) {
    const categoryId = `category-${service.category}`
    const imageId = await uploadImage(service.imageUrl, `${service.slug}.jpg`)
    const doc = buildServiceDoc(service, categoryId, imageId)
    await client.createOrReplace(doc)
    console.log(`  ✓ ${service.slug}`)
  }

  console.log('Seeding pages...')
  for (const page of pages) {
    const doc = buildPageDoc(page)
    await client.createOrReplace(doc)
    console.log(`  ✓ ${page.slug}`)
  }

  console.log('Seeding blog posts...')
  const postIds = posts.map((p) => `post-${p.slug}`)
  for (const post of posts) {
    const imageId = await uploadImage(post.imageUrl, `${post.slug}.jpg`)
    const doc = buildPostDoc(post, imageId)
    await client.createOrReplace(doc)
    console.log(`  ✓ ${post.slug}`)
  }

  console.log('Seeding home page...')
  await client.createOrReplace(homePageDoc)
  console.log('  ✓ homePage')

  console.log('Seeding gallery page...')
  await client.createOrReplace(galleryPageDoc)
  console.log('  ✓ galleryPage')

  await removeOldDocs('category', categoryIds)
  await removeOldDocs('service', serviceIds)
  await removeOldDocs('post', postIds)

  console.log('\nDone! Seeded:')
  console.log(`  - 1 site settings`)
  console.log(`  - 1 header`)
  console.log(`  - 1 footer`)
  console.log(`  - 1 home page`)
  console.log(`  - 1 gallery page`)
  console.log(`  - ${categories.length} categories`)
  console.log(`  - ${services.length} services`)
  console.log(`  - ${pages.length} pages`)
  console.log(`  - ${posts.length} blog posts`)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
