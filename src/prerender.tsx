import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

const homeDescription = 'Mind2Pixel is an Ahmedabad, Gujarat digital solutions company for website and WordPress development, Android apps, graphic design, and SEO.'
const projectsDescription = 'Explore website, WordPress, Android app, and design projects from Mind2Pixel, an Ahmedabad digital solutions company.'

export function prerender({ url }: { url: string }) {
  const isProjectsPage = url.replace(/\/$/, '') === '/projects'
  const title = isProjectsPage
    ? 'Mind2Pixel Projects | Website & App Portfolio in Ahmedabad'
    : 'Mind2Pixel | Website & App Development in Ahmedabad'
  const description = isProjectsPage ? projectsDescription : homeDescription
  const canonicalUrl = `https://mind2pixel.in${isProjectsPage ? '/projects' : '/'}`
  const html = renderToString(
    createElement(StaticRouter, { location: url }, createElement(App)),
  )

  return {
    html,
    head: {
      lang: 'en',
      title,
      elements: new Set([
        { type: 'meta', props: { name: 'description', content: description } },
        { type: 'link', props: { rel: 'canonical', href: canonicalUrl } },
        { type: 'meta', props: { property: 'og:title', content: title } },
        { type: 'meta', props: { property: 'og:description', content: description } },
        { type: 'meta', props: { property: 'og:url', content: canonicalUrl } },
        { type: 'meta', props: { name: 'twitter:title', content: title } },
        { type: 'meta', props: { name: 'twitter:description', content: description } },
      ]),
    },
  }
}
