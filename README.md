[English](#english) · [Türkçe](#turkce)

<a id="english"></a>

# Editor tools

[Download](https://github.com/osmantugraseker35-lab/editor-tools/releases/latest) · [Try in the browser](https://osmantugraseker35-lab.github.io/)

Node.js 24+ is required. Python Rewind and Pure Python SQL also need Python 3.12+. All tools run locally.

## VS Code

Download the VSIX file. Choose **Install from VSIX** in the Extensions menu. Open a file in a folder you trust, right-click the code or press Ctrl+Shift+P and search for the tool name. The command saves the open file. Python Rewind can use the .venv environment in the project root. You can pick the interpreter with ots.python in the settings. The VS Code commands are still listed under the earlier Turkish names: GeriSar (Python Rewind), Defter (Pure Python SQL), Kilit (PG Lock Check), Sapma (API Diff).

## Visual Studio 2022 and 2026 (Windows)

Extract VisualStudio.zip to a permanent folder. The examples below use C:\Araclar. Add each command you will use with **Tools → External Tools → Add**. Put the full path of node.exe in the command field (usually C:\Program Files\nodejs\node.exe). Enter $(ItemDir) as the initial directory. Save the open file before running.

| Title | Arguments |
|---|---|
| Python Rewind | `"C:\Araclar\run.mjs" gerisar "$(ItemPath)"` |
| Pure Python SQL | `"C:\Araclar\run.mjs" defter "$(ItemPath)"` |
| PG Lock Check | `"C:\Araclar\run.mjs" kilit "$(ItemPath)"` |
| API Diff | `"C:\Araclar\run.mjs" sapma "$(ItemPath)"` |

Use the Output window for Pure Python SQL, PG Lock Check and API Diff. For Python Rewind keep the console open so input() works. Python is started with py -3 by default. The full path of python.exe can be given with the OTS_PYTHON environment variable.

## Commands

- **Python Rewind** runs the open .py file and opens the HTML recording in the browser. Run only code you trust. The recording in the temporary folder may contain source code and secret values. The file path is shown in the terminal.
- **Pure Python SQL** runs the open .sql file on a temporary, empty database. Every run is independent.
- **PG Lock Check** checks the open .sql file on an empty embedded PostgreSQL. If it depends on existing tables, add the needed schema to the file too.
- **API Diff** takes the open .json file as the new version. Pick the old file in the dialog that opens. The exit code is 1 on a lost field or a type change.

## Building

With an empty source folder, run `npm ci`, `python build.py .sources`, `node --test test.mjs` and `npx @vscode/vsce package` in that order. The builder fetches the pinned versions with Git. The Visual Studio ZIP package contains run.mjs, start.py, tools, node_modules, README.md and LICENSE.

## License

The editor code, Python Rewind, Pure Python SQL, PG Lock Check and API Diff are MIT licensed. PGlite carries its own Apache 2.0 license. Third-party notices are kept in the respective packages.

## Disclaimer

Software, models and documents may contain errors. Verify results before important operations and back up your data. To the extent permitted by applicable law, I accept no liability for wrong calculations, missing or incorrect results, data loss, misuse or other damage that may arise from using this content.

---

<a id="turkce"></a>

# Editör araçları

[İndir](https://github.com/osmantugraseker35-lab/editor-tools/releases/latest) · [Tarayıcıda dene](https://osmantugraseker35-lab.github.io/)

Node.js 24+ gerekir. Python Rewind (GeriSar) ve Pure Python SQL (Defter) için ayrıca Python 3.12+ gerekir. Tüm araçlar yerelde çalışır.

## VS Code

VSIX dosyasını indir. Eklentiler menüsünden **Install from VSIX** seç. Güvendiğin bir klasörde dosyayı aç, kodun üzerine sağ tıkla veya Ctrl+Shift+P ile aracın adını ara (VS Code komutları eski adlarıyla listeler). Komut açık dosyayı kaydeder. Python Rewind, proje kökündeki .venv ortamını kullanabilir. Ayarlardaki ots.python ile yorumlayıcı seçebilirsin.

## Visual Studio 2022 ve 2026 (Windows)

VisualStudio.zip dosyasını sabit bir klasöre çıkar. Aşağıdaki örneklerde C:\Araclar kullanıldı. **Araçlar → Harici Araçlar → Ekle** ile kullanacağın her komutu ekle. Komut alanına node.exe tam yolunu yaz (genellikle C:\Program Files\nodejs\node.exe). Başlangıç dizini için $(ItemDir) gir. Çalıştırmadan önce açık dosyayı kaydet.

| Başlık | Bağımsız değişkenler |
|---|---|
| Python Rewind (GeriSar) | `"C:\Araclar\run.mjs" gerisar "$(ItemPath)"` |
| Pure Python SQL (Defter) | `"C:\Araclar\run.mjs" defter "$(ItemPath)"` |
| PG Lock Check (Kilit) | `"C:\Araclar\run.mjs" kilit "$(ItemPath)"` |
| API Diff (Sapma) | `"C:\Araclar\run.mjs" sapma "$(ItemPath)"` |

Pure Python SQL, PG Lock Check ve API Diff için Çıkış penceresini kullan. Python Rewind için konsolu açık bırak ki input() çalışsın. Python varsayılan olarak py -3 ile açılır. OTS_PYTHON ortam değişkeniyle python.exe tam yolu verilebilir.

## Komutlar

- **Python Rewind** (GeriSar) açık .py dosyasını çalıştırıp HTML kaydını tarayıcıda açar. Yalnızca güvendiğin kodu çalıştır. Geçici klasördeki kayıt kaynak kod ve gizli değerler içerebilir. Dosya yolu terminalde görünür.
- **Pure Python SQL** (Defter) açık .sql dosyasını geçici ve boş bir veritabanında çalıştırır. Her çalıştırma bağımsızdır.
- **PG Lock Check** (Kilit) açık .sql dosyasını boş bir gömülü PostgreSQL üzerinde denetler. Önceden oluşturulmuş tablolara bağımlıysa gerekli şemayı da dosyaya ekle.
- **API Diff** (Sapma) açık .json dosyasını yeni sürüm olarak alır. Açılan pencerede eski dosyayı seç. Alan kaybı veya tür değişiminde çıkış kodu 1 olur.

## Derleme

Boş bir kaynak klasörü ile sırasıyla `npm ci`, `python build.py .sources`, `node --test test.mjs` ve `npx @vscode/vsce package` çalıştır. Derleyici Git ile belirtilen sürümleri getirir. Visual Studio ZIP paketi run.mjs, start.py, tools, node_modules, README.md ve LICENSE içerir.

## Lisans

Editör kodu, Python Rewind (GeriSar), Pure Python SQL (Defter), PG Lock Check (Kilit) ve API Diff (Sapma) MIT lisanslıdır. PGlite kendi Apache 2.0 lisansını taşır. Üçüncü taraf bildirimleri ilgili paketlerde korunur.

## Sorumluluk reddi

Yazılımlar, maketler ve belgeler hata içerebilir. Önemli işlemlerden önce sonuçları doğrulayın ve verilerinizi yedekleyin. Hatalı hesaplama, eksik veya yanlış sonuç, veri kaybı, kullanım hatası ya da bu içeriklerin kullanımından doğabilecek diğer zararlar için yürürlükteki hukukun izin verdiği ölçüde hiçbir sorumluluk kabul etmiyorum.
