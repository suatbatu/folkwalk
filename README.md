# Folk Walk

Modüler, kişiselleştirilebilir baston markası Folk Walk'ın web sitesi.
Tasarım: Batuhan Atabay. İstanbul Bilgi Üniversitesi Endüstriyel Tasarım, ID 402 bitirme projesi, 2024 Bahar.

Statik site, build adımı yok: `index.html`, `style.css`, `app.js`, `img/`.

- TR metinler HTML'de. EN karşılıkları `app.js` içindeki `EN` sözlüğünde, aynı `data-i18n` anahtarlarıyla.
- Konfigüratör verileri ve fiyatlar (`COLORS`, `HANDLES`, `ACCS`, `TIPS`, `SHAFTS`, `PRESETS`, `PRICE`) `app.js` dosyasının başında. Parça çizimleri `draw()` fonksiyonunda.
- Ön-sipariş formu Netlify Forms ile çalışır (`data-netlify="true"`). Başvurular Netlify panelindeki **Forms** sekmesine düşer.
- Paylaşılabilir tasarım bağlantısı örneği: `/#cfg=p,petrol,clip,terra,quad,bord,natural,172`

## Yayın
Netlify bu repoya bağlı; `main` dalına her push'ta site otomatik olarak yeniden yayınlanır.
