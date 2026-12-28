export const projectPanelGalleries = {
  "kantin-website": {
    "description": "Şube bazlı menü, fiyat ve ürün yönetimi; web site içeriği, kariyer başvuruları ve yönetici erişimi.",
    "items": [
      [
        "133853",
        "Yönetim ana ekranı"
      ],
      [
        "133909",
        "Şubeye göre menü ve fiyatlar"
      ],
      [
        "133942",
        "Kategori filtreleri"
      ],
      [
        "134002",
        "Ürün düzenleme ve şube fiyatları"
      ],
      [
        "134048",
        "Kariyer başvuruları · anonimleştirilmiş"
      ],
      [
        "134101",
        "Başvuru değerlendirmesi · anonimleştirilmiş"
      ],
      [
        "134115",
        "Site içerik yönetimi"
      ],
      [
        "134122",
        "Ana sayfa içerik düzenleyicisi"
      ],
      [
        "134137",
        "Yönetim menüsü"
      ],
      [
        "133814",
        "Yetkili giriş ekranı"
      ]
    ]
  },
  "koprualti-tattoo-piercing": {
    "description": "Sanatçı profilleri, canlı taslak önizlemesi, tema seçenekleri ve ekip yönetimi.",
    "items": [
      [
        "134949",
        "Sanatçı profili ve taslak önizleme"
      ],
      [
        "135014",
        "Darkroom görünüm teması"
      ],
      [
        "135021",
        "Chaos görünüm teması"
      ],
      [
        "135045",
        "Sanatçı ve şube yönetimi"
      ],
      [
        "135051",
        "Sanatçı davet formu"
      ]
    ]
  },
  "istikbal-aerospace": {
    "description": "Kurumsal CMS: içerik kataloğu, sayfa ve SEO alanları, görsel taslak önizlemesi ve yayın öncesi içerik hazırlığı.",
    "items": [
      [
        "135719",
        "CMS genel bakış"
      ],
      [
        "135727",
        "Kurumsal sayfalar"
      ],
      [
        "135801",
        "Görsel düzenleyici ve SEO"
      ],
      [
        "135822",
        "Yeni içerik oluşturma"
      ],
      [
        "135836",
        "Kabiliyetler sayfası önizlemesi"
      ]
    ]
  }
} satisfies Record<string, { description: string; items: [string, string][] }>;
export function getPanelGallery(slug: string) {
  if (!Object.prototype.hasOwnProperty.call(projectPanelGalleries, slug)) return undefined;
  return projectPanelGalleries[slug as keyof typeof projectPanelGalleries];
}
export function panelImagePath(slug: string, id: string) {
  return `/images/project-panels/${slug}/${id}.webp`;
}
