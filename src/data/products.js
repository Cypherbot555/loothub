export const products = Array.from({ length: 12 }).map((_, i) => ({
  id: String(i + 1),
  title: `Streetwear ${i + 1}`,
  price: 29 + i * 10,
  description: 'Curated street style — vintage, reworked, and deadstock pieces chosen for their character.',
  img: `https://picsum.photos/seed/loothub-${i + 1}/900/900`
}))
