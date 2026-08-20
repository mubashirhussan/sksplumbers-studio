import {postType} from './postType'
import {categoryType} from './categoryType'
import {serviceType} from './serviceType'
import {pageType} from './pageType'
import {siteSettingsType} from './siteSettingsType'
import {siteHeaderType} from './siteHeaderType'
import {siteFooterType} from './siteFooterType'
import {galleryPageType} from './galleryPageType'
import {
  homePageType,
  homeServicesType,
  homeFeatureType,
  homeMissionType,
  homeServiceAreasType,
  homeContactType,
  homeWhyChooseType,
  homeFaqType,
  homeCategoriesType,
  homeBlogType,
  homeContactBannerType,
  homeTrustType,
} from './homePageType'
import {navLinkType, navMenuItemType, footerColumnType} from './objects/navLinkType'
import {ctaButtonType} from './objects/ctaButtonType'
import {
  faqItemType,
  trustItemType,
  howItWorksStepType,
  statItemType,
  galleryImageType,
  galleryFilterType,
} from './objects/sharedObjects'

export const schemaTypes = [
  siteSettingsType,
  siteHeaderType,
  siteFooterType,
  homePageType,
  galleryPageType,
  ctaButtonType,
  homeServicesType,
  homeFeatureType,
  homeMissionType,
  homeServiceAreasType,
  homeContactType,
  homeWhyChooseType,
  homeFaqType,
  homeTrustType,
  homeCategoriesType,
  homeBlogType,
  homeContactBannerType,
  navLinkType,
  navMenuItemType,
  footerColumnType,
  faqItemType,
  trustItemType,
  howItWorksStepType,
  statItemType,
  galleryImageType,
  galleryFilterType,
  categoryType,
  serviceType,
  pageType,
  postType,
]
