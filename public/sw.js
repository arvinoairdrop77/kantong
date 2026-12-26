'use strict'

const CACHE_NAME = 'duitpad-static-v1'
const APP_ICON = '/duitpad-icon.svg'

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.add(APP_ICON))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((cacheName) =>
            (cacheName.startsWith('dompetku-static-') || cacheName.startsWith('duitpad-static-')) &&
            cacheName !== CACHE_NAME,
          )
          .map((cacheName) => caches.delete(cacheName)),
      ))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const requestUrl = new URL(request.url)
  const isStaticAsset = requestUrl.pathname.startsWith('/_next/static/') || requestUrl.pathname === APP_ICON

  if (request.method !== 'GET' || requestUrl.origin !== self.location.origin || !isStaticAsset) return

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cachedResponse = await cache.match(request)
      if (cachedResponse) return cachedResponse

      const response = await fetch(request)
      if (response.ok) await cache.put(request, response.clone())
      return response
    }),
  )
})
