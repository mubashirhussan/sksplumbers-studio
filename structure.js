export default (S) =>
  S.list()
    .title('Website')
    .items([
      S.listItem()
        .title('Home Page')
        .child(S.document().schemaType('homePage').documentId('homePage')),
      S.listItem()
        .title('Header & Menu')
        .child(S.document().schemaType('siteHeader').documentId('siteHeader')),
      S.listItem()
        .title('Footer')
        .child(S.document().schemaType('siteFooter').documentId('siteFooter')),
      S.listItem()
        .title('Contact & Site Info')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem()
        .title('Gallery Page')
        .child(S.document().schemaType('galleryPage').documentId('galleryPage')),
      S.divider(),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('post').title('Blog Posts'),
      S.divider(),
      S.listItem()
        .title('About Page')
        .child(S.document().schemaType('page').documentId('page-about')),
      S.listItem()
        .title('Contact Page')
        .child(S.document().schemaType('page').documentId('page-contact')),
      S.listItem()
        .title('Why Choose Us')
        .child(S.document().schemaType('page').documentId('page-why-choose-us')),
      S.listItem()
        .title('Service Areas')
        .child(S.document().schemaType('page').documentId('page-service-areas')),
      S.listItem()
        .title('Services Listing')
        .child(S.document().schemaType('page').documentId('page-services')),
      S.listItem()
        .title('Categories Listing')
        .child(S.document().schemaType('page').documentId('page-categories')),
      S.listItem()
        .title('Blog Listing')
        .child(S.document().schemaType('page').documentId('page-blog')),
    ])
