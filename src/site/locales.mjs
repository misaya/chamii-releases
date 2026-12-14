export const keys = [
  'releases', 'title', 'subtitle', 'downloads', 'stable', 'beta', 'history', 'all',
  'notes', 'checksums', 'empty', 'unavailable', 'betaHint', 'notice', 'hosting',
  'loading', 'error', 'retry', 'language',
  'productImage', 'noNotes',
  'currentSystem', 'otherSystems', 'chooseSystem', 'noSystemDownload',
];

const translations = {
  'zh-CN': ['简体中文', [
    '版本发布', '每一次更新，都在这里。', '获取 Chamii 安装包，查看版本记录与更新说明。',
    '下载 Chamii', '正式版', '测试版', '历史版本', '全部版本', '更新说明', 'SHA-256 校验文件',
    '此渠道尚无已发布版本。', '当前版本未提供此平台安装包。',
    '这是候选测试版本，可能存在尚未解决的问题，不等同于正式版。',
    '安装包由 GitHub Releases 提供。下载后建议使用 SHA-256 校验文件验证完整性。',
    '由 GitHub Pages 承载', '正在读取版本信息…', '暂时无法读取版本信息，请稍后重试。', '重试', '界面语言',
  ]],
  en: ['English', [
    'Releases', 'Every update. Right here.', 'Download Chamii and explore version history and release notes.',
    'Download Chamii', 'Stable', 'Beta', 'Previous releases', 'All releases', 'Release notes', 'SHA-256 checksums',
    'No releases in this channel yet.', 'No installer for this platform in this release.',
    'This is a release candidate. It may have unresolved issues and is not a stable release.',
    'Installers are hosted on GitHub Releases. Verify downloaded files with the SHA-256 checksums.',
    'Hosted on GitHub Pages', 'Loading releases…', 'Releases could not be loaded. Please try again later.', 'Retry', 'Interface language',
  ]],
  de: ['Deutsch', [
    'Veröffentlichungen', 'Jedes Update. Genau hier.', 'Chamii herunterladen und frühere Versionen sowie Versionshinweise ansehen.',
    'Chamii herunterladen', 'Stabil', 'Beta', 'Frühere Versionen', 'Alle Versionen', 'Versionshinweise', 'SHA-256-Prüfsummen',
    'In diesem Kanal gibt es noch keine Versionen.', 'Für diese Plattform ist in dieser Version kein Installationspaket verfügbar.',
    'Dies ist ein Veröffentlichungskandidat mit möglicherweise ungelösten Problemen, keine stabile Version.',
    'Installationspakete liegen auf GitHub Releases. Prüfen Sie Downloads anhand der SHA-256-Prüfsummen.',
    'Gehostet auf GitHub Pages', 'Versionen werden geladen…', 'Versionen konnten nicht geladen werden. Bitte versuchen Sie es später erneut.', 'Erneut versuchen', 'Anzeigesprache',
  ]],
  fr: ['Français', [
    'Versions', 'Chaque mise à jour, ici.', 'Téléchargez Chamii et consultez les versions précédentes et leurs notes.',
    'Télécharger Chamii', 'Stable', 'Bêta', 'Versions précédentes', 'Toutes les versions', 'Notes de version', 'Sommes de contrôle SHA-256',
    'Aucune version dans ce canal pour le moment.', 'Aucun programme d’installation pour cette plateforme dans cette version.',
    'Cette version candidate peut présenter des problèmes non résolus. Ce n’est pas une version stable.',
    'Les programmes d’installation sont hébergés sur GitHub Releases. Vérifiez les fichiers téléchargés avec les sommes SHA-256.',
    'Hébergé sur GitHub Pages', 'Chargement des versions…', 'Impossible de charger les versions. Veuillez réessayer plus tard.', 'Réessayer', 'Langue de l’interface',
  ]],
  es: ['Español', [
    'Versiones', 'Cada actualización, aquí.', 'Descarga Chamii y consulta el historial y las notas de las versiones.',
    'Descargar Chamii', 'Estable', 'Beta', 'Versiones anteriores', 'Todas las versiones', 'Notas de la versión', 'Sumas de verificación SHA-256',
    'Todavía no hay versiones en este canal.', 'Esta versión no incluye un instalador para esta plataforma.',
    'Esta es una versión candidata. Puede tener problemas pendientes y no es una versión estable.',
    'Los instaladores se alojan en GitHub Releases. Verifica los archivos descargados con las sumas SHA-256.',
    'Alojado en GitHub Pages', 'Cargando versiones…', 'No se pudieron cargar las versiones. Inténtalo más tarde.', 'Reintentar', 'Idioma de la interfaz',
  ]],
  'pt-PT': ['Português (Portugal)', [
    'Versões', 'Cada atualização, aqui.', 'Transfira o Chamii e consulte o histórico e as notas das versões.',
    'Transferir Chamii', 'Estável', 'Beta', 'Versões anteriores', 'Todas as versões', 'Notas da versão', 'Somas de verificação SHA-256',
    'Ainda não existem versões neste canal.', 'Esta versão não inclui um instalador para esta plataforma.',
    'Esta é uma versão candidata. Pode conter problemas por resolver e não é uma versão estável.',
    'Os instaladores estão alojados no GitHub Releases. Verifique os ficheiros transferidos com as somas SHA-256.',
    'Alojado no GitHub Pages', 'A carregar versões…', 'Não foi possível carregar as versões. Tente novamente mais tarde.', 'Tentar novamente', 'Idioma da interface',
  ]],
  'pt-BR': ['Português (Brasil)', [
    'Versões', 'Cada atualização, aqui.', 'Baixe o Chamii e consulte o histórico e as notas das versões.',
    'Baixar Chamii', 'Estável', 'Beta', 'Versões anteriores', 'Todas as versões', 'Notas da versão', 'Somas de verificação SHA-256',
    'Ainda não há versões neste canal.', 'Esta versão não inclui um instalador para esta plataforma.',
    'Esta é uma versão candidata. Pode conter problemas não resolvidos e não é uma versão estável.',
    'Os instaladores estão hospedados no GitHub Releases. Verifique os arquivos baixados com as somas SHA-256.',
    'Hospedado no GitHub Pages', 'Carregando versões…', 'Não foi possível carregar as versões. Tente novamente mais tarde.', 'Tentar novamente', 'Idioma da interface',
  ]],
  it: ['Italiano', [
    'Versioni', 'Ogni aggiornamento, qui.', 'Scarica Chamii e consulta le versioni precedenti e le relative note.',
    'Scarica Chamii', 'Stabile', 'Beta', 'Versioni precedenti', 'Tutte le versioni', 'Note di rilascio', 'Somme di controllo SHA-256',
    'Nessuna versione ancora disponibile in questo canale.', 'Questa versione non include un programma di installazione per questa piattaforma.',
    'Questa è una versione candidata. Potrebbe contenere problemi irrisolti e non è una versione stabile.',
    'I programmi di installazione sono ospitati su GitHub Releases. Verifica i file scaricati con le somme SHA-256.',
    'Ospitato su GitHub Pages', 'Caricamento delle versioni…', 'Impossibile caricare le versioni. Riprova più tardi.', 'Riprova', 'Lingua dell’interfaccia',
  ]],
  nl: ['Nederlands', [
    'Versies', 'Elke update. Hier te vinden.', 'Download Chamii en bekijk eerdere versies en uitgaveopmerkingen.',
    'Chamii downloaden', 'Stabiel', 'Bèta', 'Eerdere versies', 'Alle versies', 'Uitgaveopmerkingen', 'SHA-256-controlesommen',
    'Er zijn nog geen versies in dit kanaal.', 'Deze versie bevat geen installatiebestand voor dit platform.',
    'Dit is een releasekandidaat met mogelijk onopgeloste problemen, geen stabiele versie.',
    'Installatiebestanden staan op GitHub Releases. Controleer downloads met de SHA-256-controlesommen.',
    'Gehost op GitHub Pages', 'Versies laden…', 'Versies kunnen niet worden geladen. Probeer het later opnieuw.', 'Opnieuw proberen', 'Interfacetaal',
  ]],
  pl: ['Polski', [
    'Wydania', 'Każda aktualizacja. Właśnie tutaj.', 'Pobierz Chamii i przejrzyj historię wersji oraz informacje o zmianach.',
    'Pobierz Chamii', 'Stabilne', 'Beta', 'Poprzednie wydania', 'Wszystkie wydania', 'Informacje o wydaniu', 'Sumy kontrolne SHA-256',
    'W tym kanale nie ma jeszcze wydań.', 'To wydanie nie zawiera instalatora dla tej platformy.',
    'To kandydat do wydania. Może zawierać nierozwiązane problemy i nie jest wersją stabilną.',
    'Instalatory są udostępniane przez GitHub Releases. Sprawdź pobrane pliki za pomocą sum SHA-256.',
    'Hosting: GitHub Pages', 'Wczytywanie wydań…', 'Nie można wczytać wydań. Spróbuj ponownie później.', 'Spróbuj ponownie', 'Język interfejsu',
  ]],
  cs: ['Čeština', [
    'Vydání', 'Každá aktualizace. Právě tady.', 'Stáhněte si Chamii a prohlédněte si starší verze a poznámky k vydání.',
    'Stáhnout Chamii', 'Stabilní', 'Beta', 'Předchozí vydání', 'Všechna vydání', 'Poznámky k vydání', 'Kontrolní součty SHA-256',
    'V tomto kanálu zatím nejsou žádná vydání.', 'Toto vydání neobsahuje instalační balíček pro tuto platformu.',
    'Toto je kandidát na vydání. Může obsahovat nevyřešené problémy a nejde o stabilní verzi.',
    'Instalační balíčky jsou na GitHub Releases. Ověřte stažené soubory pomocí kontrolních součtů SHA-256.',
    'Hostováno na GitHub Pages', 'Načítání vydání…', 'Vydání nelze načíst. Zkuste to prosím později.', 'Zkusit znovu', 'Jazyk rozhraní',
  ]],
  sv: ['Svenska', [
    'Utgåvor', 'Varje uppdatering. Precis här.', 'Hämta Chamii och läs versionshistorik och versionsinformation.',
    'Hämta Chamii', 'Stabil', 'Beta', 'Tidigare utgåvor', 'Alla utgåvor', 'Versionsinformation', 'SHA-256-kontrollsummor',
    'Det finns ännu inga utgåvor i den här kanalen.', 'Den här utgåvan saknar installationsfil för den här plattformen.',
    'Detta är en versionskandidat. Den kan ha olösta problem och är inte en stabil utgåva.',
    'Installationsfilerna finns på GitHub Releases. Verifiera hämtade filer med SHA-256-kontrollsummorna.',
    'Drivs med GitHub Pages', 'Läser in utgåvor…', 'Det går inte att läsa in utgåvor. Försök igen senare.', 'Försök igen', 'Gränssnittsspråk',
  ]],
  da: ['Dansk', [
    'Udgivelser', 'Hver opdatering. Lige her.', 'Hent Chamii, og se versionshistorik og udgivelsesnoter.',
    'Hent Chamii', 'Stabil', 'Beta', 'Tidligere udgivelser', 'Alle udgivelser', 'Udgivelsesnoter', 'SHA-256-kontrolsummer',
    'Der er endnu ingen udgivelser i denne kanal.', 'Denne udgivelse indeholder ingen installationsfil til denne platform.',
    'Dette er en udgivelseskandidat. Den kan have uløste problemer og er ikke en stabil udgivelse.',
    'Installationsfilerne ligger på GitHub Releases. Kontrollér hentede filer med SHA-256-kontrolsummerne.',
    'Hostet på GitHub Pages', 'Indlæser udgivelser…', 'Udgivelserne kunne ikke indlæses. Prøv igen senere.', 'Prøv igen', 'Grænsefladesprog',
  ]],
  nb: ['Norsk bokmål', [
    'Utgivelser', 'Hver oppdatering. Akkurat her.', 'Last ned Chamii og se versjonshistorikk og utgivelsesnotater.',
    'Last ned Chamii', 'Stabil', 'Beta', 'Tidligere utgivelser', 'Alle utgivelser', 'Utgivelsesnotater', 'SHA-256-kontrollsummer',
    'Det finnes ingen utgivelser i denne kanalen ennå.', 'Denne utgivelsen har ingen installasjonsfil for denne plattformen.',
    'Dette er en utgivelseskandidat. Den kan ha uløste problemer og er ikke en stabil utgivelse.',
    'Installasjonsfilene ligger på GitHub Releases. Kontroller nedlastede filer med SHA-256-kontrollsummene.',
    'Driftes på GitHub Pages', 'Laster inn utgivelser…', 'Kan ikke laste inn utgivelser. Prøv igjen senere.', 'Prøv igjen', 'Grensesnittspråk',
  ]],
  fi: ['Suomi', [
    'Julkaisut', 'Jokainen päivitys. Täällä.', 'Lataa Chamii ja tutustu versiohistoriaan ja julkaisutietoihin.',
    'Lataa Chamii', 'Vakaa', 'Beeta', 'Aiemmat julkaisut', 'Kaikki julkaisut', 'Julkaisutiedot', 'SHA-256-tarkistussummat',
    'Tässä kanavassa ei ole vielä julkaisuja.', 'Tämä julkaisu ei sisällä asennuspakettia tälle alustalle.',
    'Tämä on julkaisuehdokas. Se voi sisältää ratkaisemattomia ongelmia eikä ole vakaa julkaisu.',
    'Asennuspaketit ovat GitHub Releases -palvelussa. Tarkista ladatut tiedostot SHA-256-tarkistussummilla.',
    'Sivuston alustana GitHub Pages', 'Ladataan julkaisuja…', 'Julkaisuja ei voi ladata. Yritä myöhemmin uudelleen.', 'Yritä uudelleen', 'Käyttöliittymän kieli',
  ]],
  el: ['Ελληνικά', [
    'Εκδόσεις', 'Κάθε ενημέρωση. Εδώ.', 'Κατεβάστε το Chamii και δείτε το ιστορικό και τις σημειώσεις εκδόσεων.',
    'Λήψη Chamii', 'Σταθερή', 'Δοκιμαστική', 'Προηγούμενες εκδόσεις', 'Όλες οι εκδόσεις', 'Σημειώσεις έκδοσης', 'Αθροίσματα ελέγχου SHA-256',
    'Δεν υπάρχουν ακόμη εκδόσεις σε αυτό το κανάλι.', 'Αυτή η έκδοση δεν διαθέτει πρόγραμμα εγκατάστασης για αυτήν την πλατφόρμα.',
    'Αυτή είναι υποψήφια έκδοση. Ενδέχεται να έχει ανεπίλυτα προβλήματα και δεν είναι σταθερή έκδοση.',
    'Τα προγράμματα εγκατάστασης φιλοξενούνται στο GitHub Releases. Επαληθεύστε τα αρχεία με τα αθροίσματα SHA-256.',
    'Φιλοξενία στο GitHub Pages', 'Φόρτωση εκδόσεων…', 'Αδυναμία φόρτωσης εκδόσεων. Δοκιμάστε ξανά αργότερα.', 'Επανάληψη', 'Γλώσσα διεπαφής',
  ]],
  ro: ['Română', [
    'Versiuni', 'Fiecare actualizare. Chiar aici.', 'Descarcă Chamii și consultă istoricul versiunilor și notele de lansare.',
    'Descarcă Chamii', 'Stabilă', 'Beta', 'Versiuni anterioare', 'Toate versiunile', 'Note de lansare', 'Sume de control SHA-256',
    'Nu există încă versiuni pe acest canal.', 'Această versiune nu include un program de instalare pentru această platformă.',
    'Aceasta este o versiune candidată. Poate conține probleme nerezolvate și nu este o versiune stabilă.',
    'Programele de instalare sunt găzduite pe GitHub Releases. Verifică fișierele descărcate folosind sumele SHA-256.',
    'Găzduit pe GitHub Pages', 'Se încarcă versiunile…', 'Versiunile nu pot fi încărcate. Încearcă din nou mai târziu.', 'Reîncearcă', 'Limba interfeței',
  ]],
  hu: ['Magyar', [
    'Kiadások', 'Minden frissítés. Itt.', 'Töltse le a Chamii alkalmazást, és tekintse meg a korábbi verziókat és a kiadási megjegyzéseket.',
    'Chamii letöltése', 'Stabil', 'Béta', 'Korábbi kiadások', 'Összes kiadás', 'Kiadási megjegyzések', 'SHA-256 ellenőrzőösszegek',
    'Ebben a csatornában még nincsenek kiadások.', 'Ez a kiadás nem tartalmaz telepítőt ehhez a platformhoz.',
    'Ez egy kiadásra jelölt verzió. Megoldatlan hibákat tartalmazhat, és nem stabil kiadás.',
    'A telepítők a GitHub Releases szolgáltatásban érhetők el. Ellenőrizze a letöltött fájlokat az SHA-256 ellenőrzőösszegekkel.',
    'A webhelyet a GitHub Pages szolgálja ki', 'Kiadások betöltése…', 'A kiadások nem tölthetők be. Próbálja újra később.', 'Újrapróbálkozás', 'Felület nyelve',
  ]],
  uk: ['Українська', [
    'Випуски', 'Кожне оновлення. Саме тут.', 'Завантажуйте Chamii та переглядайте історію версій і примітки до випусків.',
    'Завантажити Chamii', 'Стабільна', 'Тестова', 'Попередні випуски', 'Усі випуски', 'Примітки до випуску', 'Контрольні суми SHA-256',
    'У цьому каналі ще немає випусків.', 'Цей випуск не містить інсталятора для цієї платформи.',
    'Це кандидат на випуск. Він може містити невирішені проблеми та не є стабільною версією.',
    'Інсталятори розміщено на GitHub Releases. Перевіряйте завантажені файли за контрольними сумами SHA-256.',
    'Сайт розміщено на GitHub Pages', 'Завантаження випусків…', 'Не вдалося завантажити випуски. Спробуйте ще раз пізніше.', 'Спробувати ще раз', 'Мова інтерфейсу',
  ]],
  ru: ['Русский', [
    'Выпуски', 'Каждое обновление. Прямо здесь.', 'Скачивайте Chamii и просматривайте историю версий и примечания к выпускам.',
    'Скачать Chamii', 'Стабильная', 'Тестовая', 'Предыдущие выпуски', 'Все выпуски', 'Примечания к выпуску', 'Контрольные суммы SHA-256',
    'В этом канале пока нет выпусков.', 'В этом выпуске нет установщика для этой платформы.',
    'Это кандидат на выпуск. Он может содержать нерешённые проблемы и не является стабильной версией.',
    'Установщики размещены на GitHub Releases. Проверяйте скачанные файлы по контрольным суммам SHA-256.',
    'Сайт размещён на GitHub Pages', 'Загрузка выпусков…', 'Не удалось загрузить выпуски. Попробуйте ещё раз позже.', 'Повторить', 'Язык интерфейса',
  ]],
  tr: ['Türkçe', [
    'Sürümler', 'Her güncelleme. Tam burada.', 'Chamii’yi indirin, sürüm geçmişini ve sürüm notlarını inceleyin.',
    'Chamii’yi indir', 'Kararlı', 'Beta', 'Önceki sürümler', 'Tüm sürümler', 'Sürüm notları', 'SHA-256 sağlama toplamları',
    'Bu kanalda henüz sürüm yok.', 'Bu sürümde bu platform için yükleyici bulunmuyor.',
    'Bu bir sürüm adayıdır. Çözülmemiş sorunlar içerebilir ve kararlı bir sürüm değildir.',
    'Yükleyiciler GitHub Releases üzerinde barındırılır. İndirilen dosyaları SHA-256 sağlama toplamlarıyla doğrulayın.',
    'GitHub Pages üzerinde barındırılır', 'Sürümler yükleniyor…', 'Sürümler yüklenemedi. Lütfen daha sonra yeniden deneyin.', 'Yeniden dene', 'Arayüz dili',
  ]],
};

const releaseDetails = {
  'zh-CN': ['Chamii 三键一旋钮键盘外观示意图', '本页暂未收录此版本的简明更新说明。'],
  en: ['Illustration of the Chamii keyboard with three keys and a dial', 'A plain-language summary for this version has not been added to this page yet.'],
  de: ['Produktdarstellung der Chamii-Tastatur mit drei Tasten und einem Drehregler', 'Eine verständliche Zusammenfassung dieser Version wurde dieser Seite noch nicht hinzugefügt.'],
  fr: ['Illustration du clavier Chamii avec trois touches et une molette', 'Le résumé simplifié de cette version n’a pas encore été ajouté à cette page.'],
  es: ['Ilustración del teclado Chamii con tres teclas y un mando giratorio', 'El resumen sencillo de esta versión todavía no se ha añadido a esta página.'],
  'pt-PT': ['Ilustração do teclado Chamii com três teclas e um botão rotativo', 'O resumo simplificado desta versão ainda não foi adicionado a esta página.'],
  'pt-BR': ['Ilustração do teclado Chamii com três teclas e um botão giratório', 'O resumo simplificado desta versão ainda não foi adicionado a esta página.'],
  it: ['Illustrazione della tastiera Chamii con tre tasti e una manopola', 'Il riepilogo semplificato di questa versione non è ancora stato aggiunto a questa pagina.'],
  nl: ['Illustratie van het Chamii-toetsenbord met drie toetsen en een draaiknop', 'Een begrijpelijke samenvatting van deze versie is nog niet aan deze pagina toegevoegd.'],
  pl: ['Ilustracja klawiatury Chamii z trzema klawiszami i pokrętłem', 'Przystępne podsumowanie tej wersji nie zostało jeszcze dodane do tej strony.'],
  cs: ['Vyobrazení klávesnice Chamii se třemi klávesami a otočným ovladačem', 'Srozumitelné shrnutí této verze zatím nebylo na tuto stránku přidáno.'],
  sv: ['Illustration av Chamii-tangentbordet med tre tangenter och ett vred', 'En lättläst sammanfattning av den här versionen har inte lagts till på sidan ännu.'],
  da: ['Illustration af Chamii-tastaturet med tre taster og en drejeknap', 'En letforståelig oversigt over denne version er endnu ikke tilføjet til siden.'],
  nb: ['Illustrasjon av Chamii-tastaturet med tre taster og en dreieknapp', 'En lettfattelig oppsummering av denne versjonen er ennå ikke lagt til på siden.'],
  fi: ['Kuva Chamii-näppäimistöstä, jossa on kolme näppäintä ja kiertosäädin', 'Tämän version selkokielistä yhteenvetoa ei ole vielä lisätty tälle sivulle.'],
  el: ['Απεικόνιση του πληκτρολογίου Chamii με τρία πλήκτρα και περιστροφικό διακόπτη', 'Δεν έχει προστεθεί ακόμη σε αυτήν τη σελίδα μια απλή περίληψη αυτής της έκδοσης.'],
  ro: ['Ilustrație a tastaturii Chamii cu trei taste și un buton rotativ', 'Rezumatul pe înțelesul tuturor pentru această versiune nu a fost încă adăugat pe pagină.'],
  hu: ['A három billentyűvel és forgatógombbal ellátott Chamii billentyűzet illusztrációja', 'A verzió közérthető összefoglalója még nem került fel erre az oldalra.'],
  uk: ['Зображення клавіатури Chamii з трьома клавішами та поворотним регулятором', 'Зрозумілий опис цієї версії ще не додано на цю сторінку.'],
  ru: ['Изображение клавиатуры Chamii с тремя клавишами и поворотным регулятором', 'Понятное описание этой версии ещё не добавлено на эту страницу.'],
  tr: ['Üç tuşlu ve döner düğmeli Chamii klavyesinin görseli', 'Bu sürümün sade bir özeti henüz bu sayfaya eklenmedi.'],
};

const downloadLabels = {
  'zh-CN': ['当前系统', '其他系统下载', '请选择你要安装的电脑系统。', '当前版本没有此系统的安装包。'],
  en: ['Your system', 'Downloads for other systems', 'Choose the operating system of the computer you want to install on.', 'This version has no installer for your operating system.'],
  de: ['Ihr System', 'Downloads für andere Systeme', 'Wählen Sie das Betriebssystem des Computers, auf dem Sie installieren möchten.', 'Für Ihr Betriebssystem gibt es in dieser Version kein Installationspaket.'],
  fr: ['Votre système', 'Télécharger pour un autre système', 'Choisissez le système de l’ordinateur sur lequel vous souhaitez installer Chamii.', 'Cette version ne propose pas de programme d’installation pour votre système.'],
  es: ['Tu sistema', 'Descargas para otros sistemas', 'Elige el sistema operativo del ordenador en el que quieres instalar Chamii.', 'Esta versión no tiene un instalador para tu sistema operativo.'],
  'pt-PT': ['O seu sistema', 'Transferências para outros sistemas', 'Escolha o sistema operativo do computador onde pretende instalar o Chamii.', 'Esta versão não tem um instalador para o seu sistema operativo.'],
  'pt-BR': ['Seu sistema', 'Downloads para outros sistemas', 'Escolha o sistema operacional do computador em que deseja instalar o Chamii.', 'Esta versão não tem um instalador para seu sistema operacional.'],
  it: ['Il tuo sistema', 'Download per altri sistemi', 'Scegli il sistema operativo del computer su cui vuoi installare Chamii.', 'Questa versione non offre un programma di installazione per il tuo sistema operativo.'],
  nl: ['Uw systeem', 'Downloads voor andere systemen', 'Kies het besturingssysteem van de computer waarop u Chamii wilt installeren.', 'Deze versie heeft geen installatiebestand voor uw besturingssysteem.'],
  pl: ['Twój system', 'Pliki dla innych systemów', 'Wybierz system operacyjny komputera, na którym chcesz zainstalować Chamii.', 'Ta wersja nie ma instalatora dla Twojego systemu operacyjnego.'],
  cs: ['Váš systém', 'Stažení pro jiné systémy', 'Vyberte operační systém počítače, na který chcete Chamii nainstalovat.', 'Tato verze nemá instalační balíček pro váš operační systém.'],
  sv: ['Ditt system', 'Hämtningar för andra system', 'Välj operativsystemet på datorn där du vill installera Chamii.', 'Den här versionen har ingen installationsfil för ditt operativsystem.'],
  da: ['Dit system', 'Hent til andre systemer', 'Vælg operativsystemet på den computer, hvor du vil installere Chamii.', 'Denne version har ingen installationsfil til dit operativsystem.'],
  nb: ['Ditt system', 'Nedlastinger for andre systemer', 'Velg operativsystemet på datamaskinen du vil installere Chamii på.', 'Denne versjonen har ingen installasjonsfil for operativsystemet ditt.'],
  fi: ['Järjestelmäsi', 'Lataukset muille järjestelmille', 'Valitse sen tietokoneen käyttöjärjestelmä, johon haluat asentaa Chamii-sovelluksen.', 'Tälle käyttöjärjestelmälle ei ole asennuspakettia tässä versiossa.'],
  el: ['Το σύστημά σας', 'Λήψεις για άλλα συστήματα', 'Επιλέξτε το λειτουργικό σύστημα του υπολογιστή στον οποίο θέλετε να εγκαταστήσετε το Chamii.', 'Αυτή η έκδοση δεν διαθέτει πρόγραμμα εγκατάστασης για το λειτουργικό σας σύστημα.'],
  ro: ['Sistemul tău', 'Descărcări pentru alte sisteme', 'Alege sistemul de operare al calculatorului pe care vrei să instalezi Chamii.', 'Această versiune nu are un program de instalare pentru sistemul tău de operare.'],
  hu: ['Az Ön rendszere', 'Letöltés más rendszerekre', 'Válassza ki annak a számítógépnek az operációs rendszerét, amelyre a Chamii alkalmazást telepíti.', 'Ez a verzió nem tartalmaz telepítőt az Ön operációs rendszeréhez.'],
  uk: ['Ваша система', 'Завантаження для інших систем', 'Виберіть операційну систему комп’ютера, на який хочете встановити Chamii.', 'Ця версія не має інсталятора для вашої операційної системи.'],
  ru: ['Ваша система', 'Загрузка для других систем', 'Выберите операционную систему компьютера, на который хотите установить Chamii.', 'В этой версии нет установщика для вашей операционной системы.'],
  tr: ['Sisteminiz', 'Diğer sistemler için indirmeler', 'Chamii’yi yüklemek istediğiniz bilgisayarın işletim sistemini seçin.', 'Bu sürümde işletim sisteminiz için yükleyici bulunmuyor.'],
};

export const locales = Object.fromEntries(Object.entries(translations).map(([code, [name, baseValues]]) => {
  const values = [...baseValues, ...releaseDetails[code], ...downloadLabels[code]];
  if (values.length !== keys.length || values.some((value) => typeof value !== 'string' || !value.trim())) {
    throw new Error(`Incomplete locale: ${code}`);
  }
  return [code, { name, messages: Object.fromEntries(keys.map((key, index) => [key, values[index]])) }];
}));

export function resolveLocale(tags) {
  for (const tag of tags) {
    const normalized = tag.replaceAll('_', '-').toLowerCase();
    const exact = Object.keys(locales).find((code) => code.toLowerCase() === normalized);
    if (exact) return exact;
    const language = normalized.split('-')[0];
    if (language === 'zh') return 'zh-CN';
    if (language === 'pt') return normalized.split('-').includes('br') ? 'pt-BR' : 'pt-PT';
    if (language === 'no') return 'nb';
    if (locales[language]) return language;
  }
  return 'en';
}
