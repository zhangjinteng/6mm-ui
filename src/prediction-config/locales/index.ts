import { predictionConfigGrid } from './prediction-config-grid'
import { predictionConfigOwner } from './prediction-config-owner'
import { predictionConfigSite } from './prediction-config-site'

/** Register these messages under predictionPages in the host's existing composer. */
export const predictionConfigMessages = {
  'zh-CN': {
    operatorIdentityUnavailable: '无法确认当前操作人身份',
    ownerConfig: predictionConfigOwner['zh-CN'],
    siteConfig: predictionConfigSite['zh-CN'],
    gridConfig: predictionConfigGrid['zh-CN'],
  },
  'en-US': {
    operatorIdentityUnavailable: 'Unable to verify the current operator.',
    ownerConfig: predictionConfigOwner['en-US'],
    siteConfig: predictionConfigSite['en-US'],
    gridConfig: predictionConfigGrid['en-US'],
  },
}
