/// <reference types="vite/client" />

const imageModules = import.meta.glob<{ default: string }>(
  '../resources/images/*.{jpg,jpeg,png}',
  { eager: true }
)

export const IMAGE_URLS: string[] = Object.values(imageModules).map(
  (m: { default: string }) => m.default
)

export function getImage(index: number): string {
  return IMAGE_URLS[index % IMAGE_URLS.length]
}
