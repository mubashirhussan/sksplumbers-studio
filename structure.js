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
    ])
