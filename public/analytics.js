// Vercel Web Analytics, Google Tag Manager + Microsoft Clarity
;(function () {
  // Paste your Clarity project ID between the quotes
  var CLARITY_ID = ''

  // Skip pages shown inside an iframe, so visits are not counted twice
  if (window.self !== window.top) return

  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments) }
  var v = document.createElement('script')
  v.defer = true
  v.src = '/_vercel/insights/script.js'
  document.head.appendChild(v)

  // Google Tag Manager
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
  var g = document.createElement('script')
  g.async = true
  g.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P66JGB7V'
  document.head.appendChild(g)

  if (!CLARITY_ID) return
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments) }
  var c = document.createElement('script')
  c.async = true
  c.src = 'https://www.clarity.ms/tag/' + CLARITY_ID
  document.head.appendChild(c)
})()
