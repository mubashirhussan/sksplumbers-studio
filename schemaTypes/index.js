import {postType} from './postType'
import {categoryType} from './categoryType'
import {serviceType} from './serviceType'
import {pageType} from './pageType'
import {siteSettingsType} from './siteSettingsType'
import {siteHeaderType} from './siteHeaderType'
import {siteFooterType} from './siteFooterType'
import {
  homePageType,
  homeTopBannerType,
  homeServicesType,
  homeCategoriesType,
  homeBlogType,
  homeContactBannerType,
} from './homePageType'
import {navLinkType, navMenuItemType, footerColumnType} from './objects/navLinkType'

export const schemaTypes = [
  siteSettingsType,
  siteHeaderType,
  siteFooterType,
  homePageType,
  homeTopBannerType,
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
