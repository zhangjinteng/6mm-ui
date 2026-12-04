import x from './icons/x.png'
import telegram from './icons/telegram.png'
import youtube from './icons/youtube.png'
import tiktok from './icons/tiktok.png'
import facebook from './icons/facebook.png'
import discord from './icons/discord.png'
import instagram from './icons/instagram.png'
import medium from './icons/medium.png'
import reddit from './icons/reddit.png'
import linkedin from './icons/linkedin.png'
import whatsapp from './icons/whatsapp.png'
import github from './icons/github.png'
import type { tenantSocialChannels } from './model'

type SocialChannelKey = (typeof tenantSocialChannels)[number]['key']

// Static imports keep the official assets in the library bundle.
export const socialChannelIcons = {
  x,
  telegram,
  youtube,
  tiktok,
  facebook,
  discord,
  instagram,
  medium,
  reddit,
  linkedin,
  whatsapp,
  github,
} satisfies Record<SocialChannelKey, string>
