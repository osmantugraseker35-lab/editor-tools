# Editör araçları

[İndir](https://github.com/osmantugraseker35-lab/editor-araclari/releases/latest) · [Tarayıcıda dene](https://osmantugraseker35-lab.github.io/)

Node.js 24+ gerekir. GeriSar ve Defter için ayrıca Python 3.12+ gerekir. Tüm araçlar yerelde çalışır.

## VS Code

VSIX dosyasını indir. Eklentiler menüsünden **Install from VSIX** seç. Güvendiğin bir klasörde dosyayı aç, kodun üzerine sağ tıkla veya Ctrl+Shift+P ile aracın adını ara. Komut açık dosyayı kaydeder. GeriSar, proje kökündeki .venv ortamını kullanabilir. Ayarlardaki ots.python ile yorumlayıcı seçebilirsin.

## Visual Studio 2022 ve 2026 (Windows)

VisualStudio.zip dosyasını sabit bir klasöre çıkar. Aşağıdaki örneklerde C:\Araclar kullanıldı. **Araçlar → Harici Araçlar → Ekle** ile kullanacağın her komutu ekle. Komut alanına node.exe tam yolunu yaz (genellikle C:\Program Files\nodejs\node.exe). Başlangıç dizini için $(ItemDir) gir. Çalıştırmadan önce açık dosyayı kaydet.

| Başlık | Bağımsız değişkenler |
|---|---|
| GeriSar | `"C:\Araclar\run.mjs" gerisar "$(ItemPath)"` |
| Defter | `"C:\Araclar\run.mjs" defter "$(ItemPath)"` |
| Kilit | `"C:\Araclar\run.mjs" kilit "$(ItemPath)"` |
| Sapma | `"C:\Araclar\run.mjs" sapma "$(ItemPath)"` |

Defter, Kilit ve Sapma için Çıkış penceresini kullan. GeriSar için konsolu açık bırak ki input() çalışsın. Python varsayılan olarak py -3 ile açılır. OTS_PYTHON ortam değişkeniyle python.exe tam yolu verilebilir.

## Komutlar

- **GeriSar** açık .py dosyasını çalıştırıp HTML kaydını tarayıcıda açar. Yalnızca güvendiğin kodu çalıştır. Geçici klasördeki kayıt kaynak kod ve gizli değerler içerebilir. Dosya yolu terminalde görünür.
- **Defter** açık .sql dosyasını geçici ve boş bir veritabanında çalıştırır. Her çalıştırma bağımsızdır.
- **Kilit** açık .sql dosyasını boş bir gömülü PostgreSQL üzerinde denetler. Önceden oluşturulmuş tablolara bağımlıysa gerekli şemayı da dosyaya ekle.
- **Sapma** açık .json dosyasını yeni sürüm olarak alır. Açılan pencerede eski dosyayı seç. Alan kaybı veya tür değişiminde çıkış kodu 1 olur.

## Derleme

Boş bir kaynak klasörü ile sırasıyla `npm ci`, `python build.py .sources`, `node --test test.mjs` ve `npx @vscode/vsce package` çalıştır. Derleyici Git ile belirtilen sürümleri getirir. Visual Studio ZIP paketi run.mjs, start.py, tools, node_modules, README.md ve LICENSE içerir.

## Lisans

Editör kodu, GeriSar, Defter, Kilit ve Sapma MIT lisanslıdır. PGlite kendi Apache 2.0 lisansını taşır. Üçüncü taraf bildirimleri ilgili paketlerde korunur.

## Sorumluluk reddi

Yazılımlar, maketler ve belgeler hata içerebilir. Önemli işlemlerden önce sonuçları doğrulayın ve verilerinizi yedekleyin. Hatalı hesaplama, eksik veya yanlış sonuç, veri kaybı, kullanım hatası ya da bu içeriklerin kullanımından doğabilecek diğer zararlar için yürürlükteki hukukun izin verdiği ölçüde hiçbir sorumluluk kabul etmiyorum.
