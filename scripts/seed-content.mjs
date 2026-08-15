/**
 * Seeds website content and frontend images into Sanity.
 * Images are uploaded from nextjs-sksplumbers/public/images (the deployed design assets).
 */
import {readFileSync, existsSync, createReadStream} from 'fs'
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
  galleryImages,
  buildCategoryDoc,
  buildServiceDoc,
  buildPageDoc,
  buildPostDoc,
  imageField,
  IMAGES,
} from '../data/seed.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envPathLocal = join(__dirname, '..', '.env.local')
const envPath = join(__dirname, '..', '.env')
const IMAGES_DIR = join(__dirname, '..', '..', 'nextjs-sksplumbers', 'public', 'images')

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

async function uploadLocal(filename) {
  if (!filename) return undefined
  if (imageCache.has(filename)) return imageCache.get(filename)

  const filePath = join(IMAGES_DIR, filename)
  if (!existsSync(filePath)) {
    throw new Error(`Missing frontend image: ${filePath}`)
  }

  const asset = await client.assets.upload('image', createReadStream(filePath), {filename})
  imageCache.set(filename, asset._id)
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

  if (!existsSync(IMAGES_DIR)) {
    console.error(`Error: Frontend images folder not found: ${IMAGES_DIR}`)
    process.exit(1)
  }

  console.log('Uploading frontend images from public/images...')
  const logoId = await uploadLocal(IMAGES.logo)
  const heroId = await uploadLocal(IMAGES.hero)
  console.log(`  ✓ ${IMAGES.logo}`)
  console.log(`  ✓ ${IMAGES.hero}`)

  console.log('Seeding site settings...')
  await client.createOrReplace({
    ...siteSettingsDoc,
    logo: imageField(logoId, 'Handyman Maintenance'),
  })
  console.log('  ✓ siteSettings')

  console.log('Seeding header...')
  await client.createOrReplace(siteHeaderDoc)
  console.log('  ✓ siteHeader')

  console.log('Seeding footer...')
  await client.createOrReplace(siteFooterDoc)
  console.log('  ✓ siteFooter')

  console.log('Seeding categories...')
  const categoryIds = categories.map((c) => `category-${c.slug}`)
  for (const category of categories) {
    const imageId = await uploadLocal(category.imageUrl)
    const doc = buildCategoryDoc(category, imageId)
    await client.createOrReplace(doc)
    console.log(`  ✓ ${category.slug} (${category.imageUrl})`)
  }

  console.log('Seeding services...')
  const serviceIds = services.map((s) => `service-${s.slug}`)
  for (const service of services) {
    const categoryId = `category-${service.category}`
    const imageId = await uploadLocal(service.imageUrl)
    const doc = buildServiceDoc(service, categoryId, imageId)
    await client.createOrReplace(doc)
    console.log(`  ✓ ${service.slug} (${service.imageUrl})`)
  }

  console.log('Seeding pages...')
  for (const page of pages) {
    const imageId = page.imageUrl ? await uploadLocal(page.imageUrl) : undefined
    const doc = buildPageDoc(page, imageId)
    await client.createOrReplace(doc)
    console.log(`  ✓ ${page.slug}${page.imageUrl ? ` (${page.imageUrl})` : ''}`)
  }

  console.log('Seeding blog posts...')
  const postIds = posts.map((p) => `post-${p.slug}`)
  for (const post of posts) {
    const imageId = await uploadLocal(post.imageUrl)
    const doc = buildPostDoc(post, imageId)
    await client.createOrReplace(doc)
    console.log(`  ✓ ${post.slug} (${post.imageUrl})`)
  }

  console.log('Seeding home page...')
  await client.createOrReplace({
    ...homePageDoc,
    heroImage: imageField(heroId, 'Handyman Maintenance technician in Dubai'),
  })
  console.log('  ✓ homePage (hero-section.png)')

  console.log('Seeding gallery page...')
  const galleryImageDocs = []
  for (const [index, item] of galleryImages.entries()) {
    const imageId = await uploadLocal(item.file)
    galleryImageDocs.push({
      _type: 'galleryImage',
      _key: `g${index + 1}`,
      alt: item.alt,
      category: item.category,
      image: imageField(imageId, item.alt),
    })
    console.log(`  ✓ ${item.file}`)
  }
  await client.createOrReplace({
    ...galleryPageDoc,
    images: galleryImageDocs,
  })
  console.log('  ✓ galleryPage')

  await removeOldDocs('category', categoryIds)
  await removeOldDocs('service', serviceIds)
  await removeOldDocs('post', postIds)

  console.log('\nDone! Seeded frontend content and images:')
  console.log(`  - 1 site settings (logo)`)
  console.log(`  - 1 header`)
  console.log(`  - 1 footer`)
  console.log(`  - 1 home page (hero image)`)
  console.log(`  - 1 gallery page (${galleryImageDocs.length} images)`)
  console.log(`  - ${categories.length} categories`)
  console.log(`  - ${services.length} services`)
  console.log(`  - ${pages.length} pages`)
  console.log(`  - ${posts.length} blog posts`)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
