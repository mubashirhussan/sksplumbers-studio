import {postType} from './postType'
import {categoryType} from './categoryType'
import {serviceType} from './serviceType'
import {pageType} from './pageType'
import {siteSettingsType} from './siteSettingsType'
import {siteHeaderType} from './siteHeaderType'
import {siteFooterType} from './siteFooterType'
import {
  homePageType,
  homeServicesType,
  homeCategoriesType,
  homeBlogType,
  homeContactBannerType,
} from './homePageType'
import {navLinkType, navMenuItemType, footerColumnType} from './objects/navLinkType'
import {ctaButtonType} from './objects/ctaButtonType'

export const schemaTypes = [
  siteSettingsType,
  siteHeaderType,
  siteFooterType,
  homePageType,
  ctaButtonType,
  homeServicesType,
  homeCategoriesType,
  homeBlogType,
  homeContactBannerType,
  navLinkType,
  navMenuItemType,
  footerColumnType,
  categoryType,
  serviceType,
  pageType,
  postType,
]
