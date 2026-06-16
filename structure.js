export default (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Global Settings')
        .child(
          S.list()
            .title('Global Settings')
            .items([
              S.listItem()
                .title('Site Settings')
                .id('siteSettings')
                .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
              S.listItem()
                .title('Header')
                .id('siteHeader')
                .child(S.document().schemaType('siteHeader').documentId('siteHeader')),
              S.listItem()
                .title('Footer')
                .id('siteFooter')
                .child(S.document().schemaType('siteFooter').documentId('siteFooter')),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('post').title('Blog Posts'),
      S.documentTypeListItem('page').title('Pages'),
    ])
