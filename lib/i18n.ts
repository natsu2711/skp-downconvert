export type Locale = 'en' | 'zh' | 'es' | 'pt' | 'id' | 'tr' | 'ja' | 'de' | 'ko' | 'fr';

export const NON_DEFAULT_LOCALES: Exclude<Locale, 'en'>[] = [
  'zh',
  'es',
  'pt',
  'id',
  'tr',
  'ja',
  'de',
  'ko',
  'fr',
];

export const ALL_LOCALES: Locale[] = ['en', ...NON_DEFAULT_LOCALES];

export const LOCALE_META: Record<
  Locale,
  { nativeName: string; shortLabel: string; hrefLang: string }
> = {
  en: { nativeName: 'English', shortLabel: 'EN', hrefLang: 'en' },
  zh: { nativeName: '简体中文', shortLabel: '中文', hrefLang: 'zh' },
  es: { nativeName: 'Español', shortLabel: 'ES', hrefLang: 'es' },
  pt: { nativeName: 'Português', shortLabel: 'PT', hrefLang: 'pt' },
  id: { nativeName: 'Bahasa Indonesia', shortLabel: 'ID', hrefLang: 'id' },
  tr: { nativeName: 'Türkçe', shortLabel: 'TR', hrefLang: 'tr' },
  ja: { nativeName: '日本語', shortLabel: '日本語', hrefLang: 'ja' },
  de: { nativeName: 'Deutsch', shortLabel: 'DE', hrefLang: 'de' },
  ko: { nativeName: '한국어', shortLabel: '한국어', hrefLang: 'ko' },
  fr: { nativeName: 'Français', shortLabel: 'FR', hrefLang: 'fr' },
};

export interface LocaleCopy {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  navConverter: string;
  navVersions: string;
  navHowItWorks: string;
  navPricing: string;
  navFaq: string;
  signIn: string;
  signOut: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  heroDesc: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trust1: string;
  trust2: string;
  trust3: string;
  workspaceTitle: string;
  workspaceDesc: string;
  sourceFile: string;
  freeVersionCheck: string;
  dropTitle: string;
  dropHint: string;
  fileDetailsTitle: string;
  fileNameLabel: string;
  fileSizeLabel: string;
  detectedSourceLabel: string;
  detectPlaceholder: string;
  settingsTitle: string;
  pricingNotice: string;
  targetVersionLabel: string;
  targetHint: string;
  convertBtnPrefix: string;
  convertingPrefix: string;
  resultEmptyTitle: string;
  resultEmptyDesc: string;
  versionsHeading: string;
  versionsDesc: string;
  timelineHeading1: string;
  timelineHeading2: string;
  timelineDesc: string;
  whyHeading: string;
  whyBody: string;
  whyLink: string;
  stepsHeading: string;
  stepsDesc: string;
  steps: { step: string; title: string; desc: string }[];
  pricingHeading: string;
  pricingDesc: string;
  faqHeading: string;
}

export const DICTIONARY: Record<Locale, LocaleCopy> = {
  en: {
    metaTitle: 'SketchUp Version Converter Online | Downconvert .SKP Files (2026 to 2017)',
    metaDescription:
      'Convert SketchUp files (.skp) to older versions online. Upload SKP 2026, 2025, or 2024 and downconvert to SketchUp 2020 or 2017 in seconds without SketchUp Pro.',
    keywords: [
      'convert sketchup to older version',
      'sketchup version converter',
      'downconvert skp online',
      'open sketchup 2026 in 2020',
      'convert skp to 2017',
    ],
    navConverter: 'Converter',
    navVersions: 'Version Matrix',
    navHowItWorks: 'How it works',
    navPricing: 'Pricing',
    navFaq: 'FAQ',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    eyebrow: 'ONLINE SKP VERSION CONVERTER',
    h1: 'SketchUp Version Converter',
    subtitle: 'Convert newer SKP files to the exact SketchUp version your team uses.',
    heroDesc:
      'Upload your SketchUp 2026, 2025, or 2024 model, inspect its schema header for free, and downconvert to SketchUp 2020 or 2017 directly in your browser with materials, layers, and components intact.',
    ctaPrimary: 'Convert my SKP file',
    ctaSecondary: 'Browse version pairs',
    trust1: 'Online SKP version conversion',
    trust2: 'Supports SketchUp 8 through 2026',
    trust3: 'No SketchUp Pro or plugin required',
    workspaceTitle: 'SketchUp conversion workspace',
    workspaceDesc: "Check your model's version header, pick a target release, and download.",
    sourceFile: 'Source file',
    freeVersionCheck: 'Free version check',
    dropTitle: 'Drop your SKP file here',
    dropHint: 'or click to browse · .skp up to 200 MB',
    fileDetailsTitle: 'File and version details',
    fileNameLabel: 'File name',
    fileSizeLabel: 'File size',
    detectedSourceLabel: 'Detected source',
    detectPlaceholder: 'Version is detected after upload',
    settingsTitle: 'Conversion settings and result',
    pricingNotice:
      'Version check is 100% free. Sign in free for 1 daily download (up to 20 MB), or unlock 200 MB models from $4.90 (5-pack).',
    targetVersionLabel: 'Target SketchUp version',
    targetHint:
      'Save in the selected SKP release. Keep your original file as a backup and verify materials in your target SketchUp desktop version.',
    convertBtnPrefix: 'Convert to SketchUp',
    convertingPrefix: 'Converting to SketchUp',
    resultEmptyTitle: 'Your converted file details will appear here',
    resultEmptyDesc:
      'Once conversion finishes, unlock your instant direct download right from this panel.',
    versionsHeading: 'Browse SketchUp version conversions',
    versionsDesc:
      'Open a preset workspace tailored to the exact source and target SketchUp release your project requires.',
    timelineHeading1: 'Every SketchUp Version.',
    timelineHeading2: 'Connected.',
    timelineDesc:
      'From SketchUp 2017 Make to SketchUp 2026 — bridge version gaps across design studios, contractors, and legacy machines in seconds.',
    whyHeading: "Why won't my SketchUp file open?",
    whyBody:
      'SketchUp introduced a unified versionless format starting in 2021 and removed the legacy "Save As older version" menu in newer releases. When a model created in SketchUp 2024, 2025, or 2026 is sent to a computer running SketchUp 2020, 2019, or 2017 Make, the older software rejects the file header. Re-saving the model into the exact target schema resolves the error immediately.',
    whyLink: "Read SketchUp's official compatibility policy",
    stepsHeading: 'Convert your SketchUp file in 3 steps',
    stepsDesc: 'Upload your model, choose a legacy release, and download in seconds.',
    steps: [
      {
        step: '1',
        title: 'Upload your SKP file',
        desc: 'Drag your .skp file into the workspace or browse from disk. We inspect the binary header and confirm the source version for free.',
      },
      {
        step: '2',
        title: 'Choose your target version',
        desc: 'Select the SketchUp release your client, contractor, or lab computer runs — from SketchUp 8 and 2017 Make up to 2023.',
      },
      {
        step: '3',
        title: 'Convert and download',
        desc: 'Click Convert to re-serialize your model with materials, components, and layers intact, then download directly from your browser.',
      },
    ],
    pricingHeading: 'Simple, transparent pricing',
    pricingDesc: 'Pay only when you need a conversion. No forced recurring subscriptions.',
    faqHeading: 'SketchUp version converter FAQ',
  },
  zh: {
    metaTitle: 'SketchUp 草图大师在线版本转换器 | SKP 高版本转低版本 (2026 转 2020/2017)',
    metaDescription:
      '无需安装 SketchUp Pro，在线把 SketchUp 2026/2025/2024 高版本 .skp 模型无损降级为 2020/2017/2018 等低版本，保留完整材质、图层与组件。',
    keywords: [
      'sketchup版本转换在线',
      'skp高版本转低版本',
      '草图大师转低版本',
      'sketchup 2026转2020',
      'skp转2017在线',
    ],
    navConverter: '在线转换',
    navVersions: '版本矩阵',
    navHowItWorks: '操作步骤',
    navPricing: '价格方案',
    navFaq: '常见问题',
    signIn: '登录',
    signOut: '退出',
    eyebrow: '在线 SKP 版本降级工具',
    h1: 'SketchUp 在线版本转换器',
    subtitle: '把新版 SKP 模型一键转为团队与施工方可用的低版本草图大师文件。',
    heroDesc:
      '直接上传 SketchUp 2026、2025 或 2024 模型，免费自动识别文件版本，3 秒在线无损降级为 SketchUp 2020、2017 或更早版本，完整保留材质、贴图、场景与图层。',
    ctaPrimary: '立即转换 SKP 文件',
    ctaSecondary: '查看常用版本转换',
    trust1: '浏览器直接在线降级',
    trust2: '支持 SketchUp 8 至 2026 全版本',
    trust3: '无需安装 SketchUp Pro 或插件',
    workspaceTitle: 'SketchUp 版本转换工作台',
    workspaceDesc: '上传自动检测版本头信息，选择目标低版本即可下载。',
    sourceFile: '源文件',
    freeVersionCheck: '免费版本检测',
    dropTitle: '拖拽 .skp 文件到此处',
    dropHint: '或点击选择文件 · 支持最大 200 MB',
    fileDetailsTitle: '文件与版本检测信息',
    fileNameLabel: '文件名',
    fileSizeLabel: '文件大小',
    detectedSourceLabel: '识别到的源版本',
    detectPlaceholder: '上传后自动识别版本号',
    settingsTitle: '转换设置与结果',
    pricingNotice:
      '版本检测完全免费。免费登录即可每天下载 1 次（≤20 MB），商业大模型最高 200 MB 仅 $4.90/5次包起。',
    targetVersionLabel: '选择目标 SketchUp 版本',
    targetHint: '将按所选低版本格式重新保存，建议保留原文件并在目标桌面端核对材质。',
    convertBtnPrefix: '转换为 SketchUp',
    convertingPrefix: '正在转换为 SketchUp',
    resultEmptyTitle: '转换完成后将在此显示文件详情',
    resultEmptyDesc: '点击上方转换按钮，几秒后即可在此面板一键解锁下载。',
    versionsHeading: '常用 SketchUp 版本降级入口',
    versionsDesc: '点击下方预设组合，直达对应高版本转低版本的专用工作台。',
    timelineHeading1: '全系列 SketchUp 版本，',
    timelineHeading2: '无缝互通。',
    timelineDesc:
      '打通从 SketchUp 2017 Make 到 SketchUp 2026 的版本断层，解决设计院、施工队与老旧电脑打不开图纸的燃眉之急。',
    whyHeading: '为什么旧版草图大师打不开新收到的 SKP 文件？',
    whyBody:
      'Trimble 自 SketchUp 2021 起启用了无版本化格式，并在 2024–2026 桌面端移除了“另存为低版本”选项。旧版 SketchUp（2017–2020）无法解析新版文件头，会报错提示由更高版本创建。通过原生 SDK 重新序列化为目标旧版格式，即可立即可编辑打开。',
    whyLink: '查看 SketchUp 官方版本兼容性政策',
    stepsHeading: '3 步完成 SketchUp 模型降级',
    stepsDesc: '无需装软件，打开网页 10 秒搞定。',
    steps: [
      {
        step: '1',
        title: '上传 SKP 模型',
        desc: '拖入或选取 .skp 文件，系统免费解析二进制文件头并展示源版本与大小。',
      },
      {
        step: '2',
        title: '选择目标低版本',
        desc: '按甲方、施工方或机房电脑的版本选择 SketchUp 2020、2017 或 SketchUp 8。',
      },
      {
        step: '3',
        title: '一键转换并下载',
        desc: '点击转换后 3 秒输出无损低版本模型，材质、组件与图层完整保留。',
      },
    ],
    pricingHeading: '简单透明，按需付费',
    pricingDesc: '拒绝捆绑自动续费，用几次买几次。',
    faqHeading: 'SketchUp 版本转换常见问题',
  },
  ja: {
    metaTitle: 'SketchUp バージョン変換オンライン | SKP 下位バージョン変換 (2026 → 2017/2020)',
    metaDescription:
      'SketchUp Pro 不要で .skp ファイル（2026/2025/2024）を SketchUp 2020 や 2017 などの旧バージョンへオンライン変換。マテリアル・レイヤーをそのまま保持。',
    keywords: [
      'sketchup バージョン 変換',
      'skp ダウングレード オンライン',
      'sketchup 2026 2020 変換',
      'skp 旧バージョン 変換',
    ],
    navConverter: '変換ツール',
    navVersions: 'バージョン一覧',
    navHowItWorks: '使い方',
    navPricing: '料金',
    navFaq: 'FAQ',
    signIn: 'ログイン',
    signOut: 'ログアウト',
    eyebrow: 'オンライン SKP バージョン変換',
    h1: 'SketchUp バージョン変換ツール',
    subtitle: '最新の SKP ファイルを、チームや取引先が開ける旧バージョンへ瞬時に変換。',
    heroDesc:
      'SketchUp 2026・2025・2024 の .skp モデルをブラウザからアップロードし、バージョンを無料判定。マテリアルやタグを保持したまま SketchUp 2020・2017 形式へ変換できます。',
    ctaPrimary: 'SKP ファイルを変換する',
    ctaSecondary: 'バージョン別ページを見る',
    trust1: 'ブラウザ完結のオンライン変換',
    trust2: 'SketchUp 8 〜 2026 に対応',
    trust3: 'SketchUp Pro・プラグイン不要',
    workspaceTitle: 'SketchUp 変換ワークスペース',
    workspaceDesc: 'モデルのバージョン確認から下位バージョン変換・ダウンロードまで一元化。',
    sourceFile: '変換元ファイル',
    freeVersionCheck: '無料バージョン判定',
    dropTitle: 'SKP ファイルをここにドロップ',
    dropHint: 'またはクリックして選択 · 最大 200 MB',
    fileDetailsTitle: 'ファイル・バージョン詳細',
    fileNameLabel: 'ファイル名',
    fileSizeLabel: 'サイズ',
    detectedSourceLabel: '検出バージョン',
    detectPlaceholder: 'アップロード後に自動検出されます',
    settingsTitle: '変換設定と結果',
    pricingNotice:
      'バージョン判定は完全無料。無料ログインで毎日1回（20MBまで）ダウンロード可能、200MB対応は5回パック $4.90〜。',
    targetVersionLabel: '出力先の SketchUp バージョン',
    targetHint: '指定した旧バージョンの SKP 形式で保存します。元ファイルは必ずバックアップしてください。',
    convertBtnPrefix: 'SketchUp に変換:',
    convertingPrefix: '変換中 SketchUp',
    resultEmptyTitle: '変換後のファイル情報がここに表示されます',
    resultEmptyDesc: '変換が完了すると、このパネルからすぐにダウンロードできます。',
    versionsHeading: 'よく使われる SketchUp バージョン変換',
    versionsDesc: 'プロジェクトで必要なバージョン組み合わせを選んで専用画面を開けます。',
    timelineHeading1: 'すべての SketchUp バージョンを',
    timelineHeading2: 'シームレスに接続。',
    timelineDesc:
      'SketchUp 2017 Make から SketchUp 2026 まで、設計事務所・施工会社間のバージョン差異を数秒で解消。',
    whyHeading: 'なぜ SketchUp ファイルが開けないのか？',
    whyBody:
      'SketchUp 2021 以降でバージョンレス形式が導入され、最近のリリースでは旧バージョン保存メニューが廃止されました。SketchUp 2020 や 2017 Make で 2024〜2026 のファイルを開くには、旧形式への再シリアライズが必要です。',
    whyLink: 'SketchUp 公式の互換性ポリシーを読む',
    stepsHeading: '3 ステップで SketchUp ファイルを変換',
    stepsDesc: 'ソフトのインストール不要で数秒で完了します。',
    steps: [
      {
        step: '1',
        title: 'SKP をアップロード',
        desc: '.skp ファイルをドラッグ＆ドロップすると、ヘッダーからバージョンを無料で自動判定します。',
      },
      {
        step: '2',
        title: '変換先バージョンを選択',
        desc: '取引先や古い PC で使用している SketchUp 2020、2017、または SketchUp 8 を選びます。',
      },
      {
        step: '3',
        title: '変換してダウンロード',
        desc: '変換ボタンを押すと、マテリアル・レイヤーを保った下位バージョンファイルを即座に取得できます。',
      },
    ],
    pricingHeading: 'シンプルで明確な買い切り料金',
    pricingDesc: '月額課金なし。必要なときに必要な分だけ利用できます。',
    faqHeading: 'SketchUp バージョン変換 FAQ',
  },
  de: {
    metaTitle: 'SketchUp Version Konverter Online | SKP in ältere Version umwandeln (2026 zu 2017)',
    metaDescription:
      'SketchUp-Dateien (.skp) online in ältere Versionen (2020, 2017, 2018) konvertieren – ohne SketchUp Pro. Materialien, Ebenen und Komponenten bleiben erhalten.',
    keywords: [
      'sketchup version konverter',
      'skp in ältere version umwandeln',
      'sketchup 2026 zu 2020',
      'skp konverter online',
    ],
    navConverter: 'Konverter',
    navVersions: 'Versionen',
    navHowItWorks: 'So funktioniert es',
    navPricing: 'Preise',
    navFaq: 'FAQ',
    signIn: 'Anmelden',
    signOut: 'Abmelden',
    eyebrow: 'ONLINE SKP VERSIONSKONVERTER',
    h1: 'SketchUp Versionskonverter',
    subtitle: 'Wandeln Sie neue SKP-Dateien direkt in die benötigte ältere SketchUp-Version um.',
    heroDesc:
      'Laden Sie Ihr SketchUp 2026-, 2025- oder 2024-Modell hoch, prüfen Sie die Version kostenlos und speichern Sie es als SketchUp 2020 oder 2017 direkt im Browser.',
    ctaPrimary: 'SKP-Datei konvertieren',
    ctaSecondary: 'Versionspaare ansehen',
    trust1: 'Online-Konvertierung im Browser',
    trust2: 'Unterstützt SketchUp 8 bis 2026',
    trust3: 'Kein SketchUp Pro oder Plugin nötig',
    workspaceTitle: 'SketchUp Konvertierungs-Arbeitsbereich',
    workspaceDesc: 'Dateiversion prüfen, Zielversion wählen und sofort herunterladen.',
    sourceFile: 'Quelldatei',
    freeVersionCheck: 'Kostenloser Versionscheck',
    dropTitle: 'SKP-Datei hier ablegen',
    dropHint: 'oder klicken zum Auswählen · bis zu 200 MB',
    fileDetailsTitle: 'Datei- und Versionsdetails',
    fileNameLabel: 'Dateiname',
    fileSizeLabel: 'Dateigröße',
    detectedSourceLabel: 'Erkannte Version',
    detectPlaceholder: 'Wird nach dem Upload erkannt',
    settingsTitle: 'Einstellungen & Ergebnis',
    pricingNotice:
      'Versionsprüfung kostenlos. Nach kostenlosem Login 1 Download/Tag (bis 20 MB) gratis; 200 MB ab $4.90 (5er-Paket).',
    targetVersionLabel: 'Ziel-SketchUp-Version',
    targetHint:
      'Speichert im gewählten SKP-Format. Behalten Sie die Originaldatei als Backup.',
    convertBtnPrefix: 'Konvertieren zu SketchUp',
    convertingPrefix: 'Konvertiere zu SketchUp',
    resultEmptyTitle: 'Hier erscheinen Ihre konvertierten Dateidetails',
    resultEmptyDesc: 'Nach der Konvertierung können Sie die Datei direkt hier herunterladen.',
    versionsHeading: 'Beliebte SketchUp-Versionskonvertierungen',
    versionsDesc: 'Wählen Sie direkt eine vorkonfigurierte Versionskombination aus.',
    timelineHeading1: 'Jede SketchUp-Version.',
    timelineHeading2: 'Verbunden.',
    timelineDesc:
      'Von SketchUp 2017 Make bis SketchUp 2026 — überbrücken Sie Versionsunterschiede zwischen Architekten und Partnern in Sekunden.',
    whyHeading: 'Warum lässt sich meine SketchUp-Datei nicht öffnen?',
    whyBody:
      'Trimble hat in neueren SketchUp-Releases die Option „Als ältere Version speichern“ entfernt. Ältere Installationen (2017–2020) lehnen das neue Dateiformat ab, bis es wieder in das ältere SKP-Schema umgewandelt wird.',
    whyLink: 'Offizielle SketchUp-Kompatibilitätsrichtlinie lesen',
    stepsHeading: 'SKP-Datei in 3 Schritten konvertieren',
    stepsDesc: 'Hochladen, Zielversion wählen und in Sekunden herunterladen.',
    steps: [
      {
        step: '1',
        title: 'SKP-Datei hochladen',
        desc: 'Ziehen Sie Ihre .skp-Datei in das Feld. Wir prüfen den Datei-Header kostenlos.',
      },
      {
        step: '2',
        title: 'Zielversion wählen',
        desc: 'Wählen Sie die passende Zielversion wie SketchUp 2020, 2017 Make oder SketchUp 8.',
      },
      {
        step: '3',
        title: 'Konvertieren & laden',
        desc: 'Starten Sie die Konvertierung und laden Sie Ihr Modell mit allen Materialien herunter.',
      },
    ],
    pricingHeading: 'Einfache, transparente Preise',
    pricingDesc: 'Zahlen Sie nur bei Bedarf — kein Abo-Zwang.',
    faqHeading: 'Häufige Fragen zum SKP-Konverter',
  },
  es: {
    metaTitle: 'Convertidor de Versión SketchUp Online | Pasar SKP a Versión Anterior (2026 a 2017)',
    metaDescription:
      'Convierte archivos SketchUp (.skp) 2026, 2025 o 2024 a versiones anteriores como SketchUp 2020 o 2017 online sin instalar SketchUp Pro.',
    keywords: [
      'convertir sketchup a version anterior',
      'bajar version sketchup online',
      'convertidor skp online',
      'sketchup 2026 a 2020',
      'pasar skp a 2017',
    ],
    navConverter: 'Convertidor',
    navVersions: 'Versiones',
    navHowItWorks: 'Cómo funciona',
    navPricing: 'Precios',
    navFaq: 'Preguntas',
    signIn: 'Iniciar sesión',
    signOut: 'Salir',
    eyebrow: 'CONVERTIDOR ONLINE DE VERSIONES SKP',
    h1: 'Convertidor de Versión SketchUp',
    subtitle: 'Convierte archivos SKP nuevos a la versión exacta de SketchUp que usa tu equipo.',
    heroDesc:
      'Sube tu modelo de SketchUp 2026, 2025 o 2024, detecta su versión gratis y conviértelo a SketchUp 2020 o 2017 directamente en tu navegador conservando materiales y capas.',
    ctaPrimary: 'Convertir mi archivo SKP',
    ctaSecondary: 'Ver pares de versiones',
    trust1: 'Conversión online de versiones SKP',
    trust2: 'Compatible desde SketchUp 8 hasta 2026',
    trust3: 'Sin instalar SketchUp Pro ni plugins',
    workspaceTitle: 'Espacio de conversión SketchUp',
    workspaceDesc: 'Verifica la versión de tu modelo, elige la versión destino y descarga.',
    sourceFile: 'Archivo original',
    freeVersionCheck: 'Detección gratuita',
    dropTitle: 'Arrastra tu archivo SKP aquí',
    dropHint: 'o haz clic para buscar · .skp hasta 200 MB',
    fileDetailsTitle: 'Detalles del archivo y versión',
    fileNameLabel: 'Nombre',
    fileSizeLabel: 'Tamaño',
    detectedSourceLabel: 'Versión detectada',
    detectPlaceholder: 'Se detecta al subir el archivo',
    settingsTitle: 'Ajustes de conversión y resultado',
    pricingNotice:
      'Detección de versión gratis. Inicia sesión gratis para 1 descarga diaria (hasta 20 MB); modelos de 200 MB desde $4.90 (pack 5).',
    targetVersionLabel: 'Versión destino de SketchUp',
    targetHint: 'Guarda en la versión SKP elegida. Conserva tu archivo original como respaldo.',
    convertBtnPrefix: 'Convertir a SketchUp',
    convertingPrefix: 'Convirtiendo a SketchUp',
    resultEmptyTitle: 'Los detalles del archivo convertido aparecerán aquí',
    resultEmptyDesc: 'Cuando termine la conversión podrás desbloquear la descarga directa aquí.',
    versionsHeading: 'Conversiones de SketchUp más usadas',
    versionsDesc: 'Abre un espacio preconfigurado para la combinación de versiones que necesitas.',
    timelineHeading1: 'Todas las versiones de SketchUp.',
    timelineHeading2: 'Conectadas.',
    timelineDesc:
      'Desde SketchUp 2017 Make hasta SketchUp 2026: elimina incompatibilidades entre arquitectos, clientes y equipos en segundos.',
    whyHeading: '¿Por qué no puedo abrir mi archivo de SketchUp?',
    whyBody:
      'Trimble eliminó la opción nativa de guardar en versiones anteriores en los lanzamientos recientes. Las versiones antiguas (2017–2020) muestran error de incompatibilidad hasta que el archivo SKP se vuelve a guardar en el esquema anterior.',
    whyLink: 'Leer política oficial de compatibilidad de SketchUp',
    stepsHeading: 'Convierte tu archivo SketchUp en 3 pasos',
    stepsDesc: 'Sube tu modelo, elige la versión anterior y descarga al instante.',
    steps: [
      {
        step: '1',
        title: 'Sube tu archivo SKP',
        desc: 'Arrastra tu archivo .skp. Analizamos el encabezado binario y detectamos la versión gratis.',
      },
      {
        step: '2',
        title: 'Elige la versión destino',
        desc: 'Selecciona SketchUp 2020, 2017 Make o SketchUp 8 según el equipo donde lo abrirás.',
      },
      {
        step: '3',
        title: 'Convierte y descarga',
        desc: 'Haz clic en Convertir y obtén un archivo SKP editable con texturas y capas intactas.',
      },
    ],
    pricingHeading: 'Precios simples y transparentes',
    pricingDesc: 'Paga solo cuando lo necesites, sin suscripciones ocultas.',
    faqHeading: 'Preguntas frecuentes del convertidor SKP',
  },
  tr: {
    metaTitle: 'SketchUp Sürüm Dönüştürücü Online | SKP Eski Sürüme Çevirme (2026 → 2017/2020)',
    metaDescription:
      'SketchUp Pro kurmadan SKP dosyalarını (2026, 2025, 2024) çevrimiçi olarak SketchUp 2020 veya 2017 eski sürümlerine dönüştürün.',
    keywords: [
      'sketchup sürüm düşürme',
      'skp eski sürüme çevirme',
      'sketchup 2026 2020 çevirme',
      'online skp dönüştürücü',
    ],
    navConverter: 'Dönüştürücü',
    navVersions: 'Sürümler',
    navHowItWorks: 'Nasıl çalışır',
    navPricing: 'Fiyatlar',
    navFaq: 'SSS',
    signIn: 'Giriş Yap',
    signOut: 'Çıkış',
    eyebrow: 'ÇEVRİMİÇİ SKP SÜRÜM DÖNÜŞTÜRÜCÜ',
    h1: 'SketchUp Sürüm Dönüştürücü',
    subtitle: 'Yeni SKP dosyalarını ekibinizin kullandığı eski SketchUp sürümüne anında çevirin.',
    heroDesc:
      'SketchUp 2026, 2025 veya 2024 modelinizi yükleyin, sürümünü ücretsiz kontrol edin ve malzeme ile katmanları koruyarak SketchUp 2020 veya 2017 formatına indirin.',
    ctaPrimary: 'SKP Dosyamı Dönüştür',
    ctaSecondary: 'Sürüm kombinasyonları',
    trust1: 'Tarayıcıdan anında SKP sürüm düşürme',
    trust2: 'SketchUp 8 ile 2026 arası tüm sürümler',
    trust3: 'SketchUp Pro veya eklenti gerekmez',
    workspaceTitle: 'SketchUp dönüştürme çalışma alanı',
    workspaceDesc: 'Model sürümünü kontrol edin, hedef sürümü seçin ve indirin.',
    sourceFile: 'Kaynak dosya',
    freeVersionCheck: 'Ücretsiz sürüm kontrolü',
    dropTitle: 'SKP dosyanızı buraya bırakın',
    dropHint: 'veya seçmek için tıklayın · 200 MB’a kadar',
    fileDetailsTitle: 'Dosya ve sürüm bilgileri',
    fileNameLabel: 'Dosya adı',
    fileSizeLabel: 'Boyut',
    detectedSourceLabel: 'Algılanan sürüm',
    detectPlaceholder: 'Yükleme sonrası otomatik algılanır',
    settingsTitle: 'Dönüştürme ayarları ve sonuç',
    pricingNotice:
      'Sürüm tespiti ücretsizdir. Ücretsiz girişle günde 1 indirme (20 MB’a kadar) bedava; 200 MB modeller $4.90 (5’li paket).',
    targetVersionLabel: 'Hedef SketchUp sürümü',
    targetHint: 'Seçilen SKP sürümünde kaydeder. Orijinal dosyanızı yedek olarak saklayın.',
    convertBtnPrefix: 'Dönüştür: SketchUp',
    convertingPrefix: 'Dönüştürülüyor: SketchUp',
    resultEmptyTitle: 'Dönüştürülen dosya detayları burada görünecek',
    resultEmptyDesc: 'İşlem tamamlandığında indirme bağlantısı doğrudan bu panelde açılır.',
    versionsHeading: 'Popüler SketchUp sürüm dönüşümleri',
    versionsDesc: 'İhtiyacınız olan kaynak ve hedef sürüm çiftini doğrudan seçin.',
    timelineHeading1: 'Her SketchUp Sürümü.',
    timelineHeading2: 'Birbiriyle Uyumlu.',
    timelineDesc:
      'SketchUp 2017 Make’den SketchUp 2026’ya kadar ofisler ve müşteriler arasındaki sürüm uyumsuzluğunu saniyeler içinde çözün.',
    whyHeading: 'SketchUp dosyam neden açılmıyor?',
    whyBody:
      'Trimble yeni sürümlerde “Eski sürüm olarak kaydet” seçeneğini kaldırdı. SketchUp 2020 veya 2017, yeni şemadaki SKP dosyalarını açamaz; dosyanın hedef eski şemaya dönüştürülmesi gerekir.',
    whyLink: 'Resmi SketchUp uyumluluk politikasını okuyun',
    stepsHeading: '3 adımda SketchUp sürüm düşürme',
    stepsDesc: 'Program kurmadan saniyeler içinde tamamlayın.',
    steps: [
      {
        step: '1',
        title: 'SKP dosyasını yükle',
        desc: '.skp dosyanızı sürükleyin; dosya başlığından sürüm bilgisini ücretsiz okuyalım.',
      },
      {
        step: '2',
        title: 'Hedef sürümü seç',
        desc: 'SketchUp 2020, 2017 Make veya SketchUp 8 seçeneklerinden uygun olanı belirleyin.',
      },
      {
        step: '3',
        title: 'Dönüştür ve indir',
        desc: 'Malzeme, doku ve katmanlar korunarak saniyeler içinde indirin.',
      },
    ],
    pricingHeading: 'Şeffaf, aboneliksiz fiyatlandırma',
    pricingDesc: 'Yalnızca ihtiyaç duyduğunuzda ödeme yapın.',
    faqHeading: 'SketchUp Sürüm Dönüştürücü SSS',
  },
  ko: {
    metaTitle: '스케치업 버전 변환 온라인 | SKP 하위 버전 변환 (2026 → 2020/2017)',
    metaDescription:
      'SketchUp Pro 없이 SKP 2026, 2025, 2024 파일을 스케치업 2020 또는 2017 하위 버전으로 온라인 변환하세요. 재질과 레이어가 그대로 유지됩니다.',
    keywords: [
      '스케치업 버전 변환',
      'skp 하위버전 변환',
      '스케치업 2026 2020 변환',
      'skp 버전 낮추기',
    ],
    navConverter: '변환기',
    navVersions: '버전 목록',
    navHowItWorks: '사용 방법',
    navPricing: '요금',
    navFaq: 'FAQ',
    signIn: '로그인',
    signOut: '로그아웃',
    eyebrow: '온라인 SKP 버전 변환기',
    h1: '스케치업 버전 변환기',
    subtitle: '최신 SKP 모델을 팀과 거래처가 사용하는 구버전 스케치업 파일로 즉시 변환하세요.',
    heroDesc:
      'SketchUp 2026, 2025, 2024 파일을 업로드해 무료로 버전을 확인하고, 브라우저에서 바로 SketchUp 2020 또는 2017 버전으로 재질 손실 없이 변환하세요.',
    ctaPrimary: 'SKP 파일 변환하기',
    ctaSecondary: '버전별 조합 보기',
    trust1: '웹 브라우저 즉시 변환',
    trust2: 'SketchUp 8 ~ 2026 전 버전 지원',
    trust3: 'SketchUp Pro·플러그인 설치 불필요',
    workspaceTitle: 'SketchUp 변환 워크스페이스',
    workspaceDesc: '파일 버전 확인부터 하위 버전 변환 및 다운로드까지 한 번에 처리하세요.',
    sourceFile: '원본 파일',
    freeVersionCheck: '무료 버전 확인',
    dropTitle: 'SKP 파일을 여기에 끌어다 놓으세요',
    dropHint: '또는 클릭하여 선택 · 최대 200 MB',
    fileDetailsTitle: '파일 및 버전 정보',
    fileNameLabel: '파일명',
    fileSizeLabel: '파일 크기',
    detectedSourceLabel: '감지된 버전',
    detectPlaceholder: '업로드 후 자동 감지됩니다',
    settingsTitle: '변환 설정 및 결과',
    pricingNotice:
      '버전 확인 무료. 무료 로그인 시 매일 1회(최대 20MB) 무료 다운로드, 200MB 대용량 모델은 5회 팩 $4.90부터.',
    targetVersionLabel: '변환할 SketchUp 버전',
    targetHint: '선택한 하위 SKP 형식으로 저장됩니다. 원본 파일은 별도로 보관하세요.',
    convertBtnPrefix: '변환하기: SketchUp',
    convertingPrefix: '변환 중: SketchUp',
    resultEmptyTitle: '변환된 파일 정보가 여기에 표시됩니다',
    resultEmptyDesc: '변환이 완료되면 이 패널에서 바로 다운로드할 수 있습니다.',
    versionsHeading: '자주 찾는 스케치업 버전 변환',
    versionsDesc: '원하는 원본·대상 버전 조합을 클릭해 바로 변환을 시작하세요.',
    timelineHeading1: '모든 SketchUp 버전을',
    timelineHeading2: '하나로 연결.',
    timelineDesc:
      'SketchUp 2017 Make부터 2026까지 건축 사무소·시공사 간 버전 호환 문제를 몇 초 만에 해결합니다.',
    whyHeading: '왜 구버전 스케치업에서 SKP 파일이 열리지 않나요?',
    whyBody:
      'Trimble이 최신 SketchUp에서 하위 버전으로 저장 메뉴를 제거하면서, 구버전(2017~2020)에서는 최신 SKP 헤더를 읽지 못합니다. 파일을 대상 구버전 스키마로 다시 저장하면 즉시 열 수 있습니다.',
    whyLink: 'SketchUp 공식 호환성 정책 보기',
    stepsHeading: '3단계로 끝내는 SKP 버전 낮추기',
    stepsDesc: '프로그램 설치 없이 몇 초 만에 완료됩니다.',
    steps: [
      {
        step: '1',
        title: 'SKP 파일 업로드',
        desc: '.skp 파일을 올리면 바이너리 헤더를 분석해 무료로 원본 버전을 표시합니다.',
      },
      {
        step: '2',
        title: '대상 버전 선택',
        desc: 'SketchUp 2020, 2017 Make 또는 SketchUp 8 등 필요한 하위 버전을 선택하세요.',
      },
      {
        step: '3',
        title: '변환 및 다운로드',
        desc: '변환 버튼을 누르면 재질과 컴포넌트가 보존된 SKP 파일을 바로 내려받을 수 있습니다.',
      },
    ],
    pricingHeading: '간단하고 투명한 요금제',
    pricingDesc: '정기 결제 없이 필요할 때만 결제하세요.',
    faqHeading: '스케치업 버전 변환 FAQ',
  },
  fr: {
    metaTitle: 'Convertisseur de Version SketchUp en Ligne | SKP vers Ancienne Version (2026 à 2017)',
    metaDescription:
      'Convertissez vos fichiers SketchUp (.skp) 2026, 2025 ou 2024 vers une ancienne version (2020, 2017) en ligne sans SketchUp Pro.',
    keywords: [
      'convertir sketchup version anterieure',
      'convertisseur version sketchup',
      'skp 2026 vers 2020',
      'convertir skp en ligne',
    ],
    navConverter: 'Convertisseur',
    navVersions: 'Versions',
    navHowItWorks: 'Fonctionnement',
    navPricing: 'Tarifs',
    navFaq: 'FAQ',
    signIn: 'Connexion',
    signOut: 'Déconnexion',
    eyebrow: 'CONVERTISSEUR DE VERSION SKP EN LIGNE',
    h1: 'Convertisseur de Version SketchUp',
    subtitle: 'Convertissez vos fichiers SKP récents vers la version SketchUp exacte de votre équipe.',
    heroDesc:
      'Importez votre modèle SketchUp 2026, 2025 ou 2024, vérifiez sa version gratuitement et convertissez-le en SketchUp 2020 ou 2017 directement dans votre navigateur.',
    ctaPrimary: 'Convertir mon fichier SKP',
    ctaSecondary: 'Voir les paires de versions',
    trust1: 'Conversion de version SKP en ligne',
    trust2: 'De SketchUp 8 à SketchUp 2026',
    trust3: 'Sans SketchUp Pro ni extension',
    workspaceTitle: 'Espace de conversion SketchUp',
    workspaceDesc: 'Vérifiez la version du modèle, choisissez la cible et téléchargez.',
    sourceFile: 'Fichier source',
    freeVersionCheck: 'Vérification gratuite',
    dropTitle: 'Déposez votre fichier SKP ici',
    dropHint: 'ou cliquez pour parcourir · jusqu’à 200 Mo',
    fileDetailsTitle: 'Détails du fichier et version',
    fileNameLabel: 'Nom du fichier',
    fileSizeLabel: 'Taille',
    detectedSourceLabel: 'Version détectée',
    detectPlaceholder: 'Détectée après import',
    settingsTitle: 'Paramètres et résultat',
    pricingNotice:
      'Détection gratuite. Connexion gratuite pour 1 téléchargement/jour (20 Mo max) ; modèles 200 Mo dès $4.90 (pack 5).',
    targetVersionLabel: 'Version SketchUp cible',
    targetHint: 'Enregistre dans la version choisie. Conservez toujours une copie de l’original.',
    convertBtnPrefix: 'Convertir vers SketchUp',
    convertingPrefix: 'Conversion vers SketchUp',
    resultEmptyTitle: 'Les détails du fichier converti apparaîtront ici',
    resultEmptyDesc: 'Une fois la conversion terminée, téléchargez votre modèle depuis ce panneau.',
    versionsHeading: 'Conversions SketchUp les plus demandées',
    versionsDesc: 'Ouvrez directement un espace préconfiguré pour votre paire de versions.',
    timelineHeading1: 'Chaque version SketchUp.',
    timelineHeading2: 'Connectée.',
    timelineDesc:
      'De SketchUp 2017 Make à SketchUp 2026 — éliminez les blocages de version entre architectes et prestataires en quelques secondes.',
    whyHeading: 'Pourquoi mon fichier SketchUp ne s’ouvre-t-il pas ?',
    whyBody:
      'Trimble a supprimé l’option « Enregistrer sous une version antérieure » dans les éditions récentes. Les anciennes versions (2017–2020) rejettent le nouveau format tant que le modèle n’est pas ré-enregistré dans l’ancien schéma.',
    whyLink: 'Lire la politique officielle de compatibilité SketchUp',
    stepsHeading: 'Convertissez votre fichier SKP en 3 étapes',
    stepsDesc: 'Importez, choisissez la version cible et téléchargez en quelques secondes.',
    steps: [
      {
        step: '1',
        title: 'Importez votre fichier SKP',
        desc: 'Glissez votre .skp pour analyser gratuitement son en-tête et sa version d’origine.',
      },
      {
        step: '2',
        title: 'Choisissez la version cible',
        desc: 'Sélectionnez SketchUp 2020, 2017 Make ou SketchUp 8 selon le poste destinataire.',
      },
      {
        step: '3',
        title: 'Convertissez et téléchargez',
        desc: 'Obtenez un fichier SKP éditable en quelques secondes avec matériaux et calques intacts.',
      },
    ],
    pricingHeading: 'Tarifs simples et transparents',
    pricingDesc: 'Payez uniquement au besoin, sans abonnement imposé.',
    faqHeading: 'FAQ du convertisseur de version SketchUp',
  },
  pt: {
    metaTitle: 'Conversor de Versão SketchUp Online | Converter SKP para Versão Anterior (2026 para 2017)',
    metaDescription:
      'Converta arquivos SketchUp (.skp) 2026, 2025 ou 2024 para SketchUp 2020 ou 2017 Make online em segundos, sem SketchUp Pro. Mantém materiais, cenas e componentes.',
    keywords: [
      'converter sketchup para versao anterior online',
      'conversor de skp online',
      'abrir sketchup 2026 no 2017',
      'salvar sketchup versao antiga',
      'baixar versao arquivo skp',
    ],
    navConverter: 'Conversor',
    navVersions: 'Versões',
    navHowItWorks: 'Como funciona',
    navPricing: 'Preços',
    navFaq: 'FAQ',
    signIn: 'Entrar',
    signOut: 'Sair',
    eyebrow: 'CONVERSOR DE VERSÃO SKP ONLINE',
    h1: 'Conversor de Versão SketchUp Online',
    subtitle: 'Converta arquivos .skp novos (2024–2026) para a versão exata do SketchUp que você usa.',
    heroDesc:
      'Envie seu modelo SketchUp 2026, 2025 ou 2024, verifique o cabeçalho gratuitamente e salve para SketchUp 2020 ou 2017 Make direto no navegador com texturas e cenas preservadas.',
    ctaPrimary: 'Converter meu arquivo SKP',
    ctaSecondary: 'Ver pares de versões',
    trust1: 'Conversão SKP nativa online',
    trust2: 'Compatível do SketchUp 8 ao 2026',
    trust3: 'Sem SketchUp Pro ou plugins',
    workspaceTitle: 'Área de conversão SketchUp',
    workspaceDesc: 'Verifique a versão do arquivo, escolha a versão destino e faça download.',
    sourceFile: 'Arquivo de origem',
    freeVersionCheck: 'Verificação gratuita',
    dropTitle: 'Arraste seu arquivo SKP aqui',
    dropHint: 'ou clique para selecionar · .skp até 200 MB',
    fileDetailsTitle: 'Detalhes do arquivo e versão',
    fileNameLabel: 'Nome do arquivo',
    fileSizeLabel: 'Tamanho',
    detectedSourceLabel: 'Versão detectada',
    detectPlaceholder: 'Envie um arquivo para detectar',
    settingsTitle: 'Configurações e saída',
    pricingNotice:
      'Verificação de versão grátis. Entre grátis para 1 download diário (até 20 MB); arquivos até 200 MB a partir de $4.90 (pacote 5).',
    targetVersionLabel: 'Versão SketchUp de destino',
    targetHint: 'Salva no formato escolhido mantendo componentes, texturas e cenas.',
    convertBtnPrefix: 'Converter para SketchUp',
    convertingPrefix: 'Convertendo para SketchUp',
    resultEmptyTitle: 'Os detalhes do arquivo convertido aparecerão aqui',
    resultEmptyDesc: 'Após concluir a conversão, baixe seu modelo compatível neste painel.',
    versionsHeading: 'Conversões SketchUp mais populares',
    versionsDesc: 'Abra diretamente uma página pré-configurada para o seu par de versões.',
    timelineHeading1: 'Todas as versões do SketchUp.',
    timelineHeading2: 'Conectadas.',
    timelineDesc:
      'Do SketchUp 2017 Make ao SketchUp 2026 — elimine erros de incompatibilidade entre arquitetos, marceneiros e renderizadores.',
    whyHeading: 'Por que meu arquivo SketchUp não abre na versão antiga?',
    whyBody:
      'A Trimble removeu a opção "Salvar como versão anterior" no SketchUp 2024–2026 e adotou o formato sem versão em 2021. Versões antigas (2017–2020) exigem a regravação do esquema binário nativo.',
    whyLink: 'Ver política oficial de versões da Trimble',
    stepsHeading: 'Converta seu SKP em 3 passos simples',
    stepsDesc: 'Envie, escolha a versão destino e baixe em segundos no Mac ou Windows.',
    steps: [
      {
        step: '1',
        title: 'Envie seu arquivo SKP',
        desc: 'Arraste seu modelo .skp para ler gratuitamente o cabeçalho e a versão de origem.',
      },
      {
        step: '2',
        title: 'Escolha a versão destino',
        desc: 'Selecione SketchUp 2020, 2017 Make ou SketchUp 8 conforme o computador destino.',
      },
      {
        step: '3',
        title: 'Converta e baixe',
        desc: 'Baixe em segundos seu arquivo .skp editável com materiais, tags/camadas e cenas intactos.',
      },
    ],
    pricingHeading: 'Preços simples e transparentes',
    pricingDesc: '1 conversão grátis por dia ou planos acessíveis para arquivos de até 200 MB.',
    faqHeading: 'Perguntas Frequentes (SketchUp)',
  },
  id: {
    metaTitle: 'Konverter Versi SketchUp Online | Ubah File SKP ke Versi Lama (2026 ke 2017)',
    metaDescription:
      'Ubah file SketchUp (.skp) 2026, 2025, atau 2024 ke SketchUp 2020 atau 2017 Make secara online dalam hitungan detik tanpa SketchUp Pro. Material, scene, dan komponen tetap utuh.',
    keywords: [
      'convert sketchup ke versi lama online',
      'ubah skp 2026 ke 2017',
      'buka file sketchup versi baru di versi lama',
      'downgrade sketchup online gratis',
      'konverter versi skp',
    ],
    navConverter: 'Konverter',
    navVersions: 'Daftar Versi',
    navHowItWorks: 'Cara Kerja',
    navPricing: 'Harga',
    navFaq: 'FAQ',
    signIn: 'Masuk',
    signOut: 'Keluar',
    eyebrow: 'KONVERTER VERSI SKP ONLINE',
    h1: 'Konverter Versi SketchUp Online',
    subtitle: 'Downgrade file .skp terbaru (2024–2026) ke versi SketchUp lama yang Anda gunakan.',
    heroDesc:
      'Unggah model SketchUp 2026, 2025, atau 2024, cek header versi gratis, lalu ubah ke SketchUp 2020 atau 2017 Make langsung di browser dengan material dan scene tetap utuh.',
    ctaPrimary: 'Konversi file SKP saya',
    ctaSecondary: 'Lihat pasangan versi',
    trust1: 'Konversi SKP native online',
    trust2: 'Dukung SketchUp 8 hingga 2026',
    trust3: 'Tanpa SketchUp Pro atau plugin',
    workspaceTitle: 'Ruang Konversi SketchUp',
    workspaceDesc: 'Cek versi file, pilih target rilis SketchUp, lalu unduh hasilnya.',
    sourceFile: 'File sumber',
    freeVersionCheck: 'Cek versi gratis',
    dropTitle: 'Tarik file SKP Anda ke sini',
    dropHint: 'atau klik untuk memilih · .skp hingga 200 MB',
    fileDetailsTitle: 'Detail file & versi',
    fileNameLabel: 'Nama file',
    fileSizeLabel: 'Ukuran',
    detectedSourceLabel: 'Versi terdeteksi',
    detectPlaceholder: 'Unggah file untuk mendeteksi',
    settingsTitle: 'Pengaturan & hasil',
    pricingNotice:
      'Cek versi 100% gratis. Masuk gratis untuk 1 unduhan harian (maks 20 MB); file hingga 200 MB mulai $4.90 (paket 5 file).',
    targetVersionLabel: 'Target versi SketchUp',
    targetHint: 'Menyimpan ke format versi pilihan dengan komponen dan tekstur tetap utuh.',
    convertBtnPrefix: 'Konversi ke SketchUp',
    convertingPrefix: 'Mengonversi ke SketchUp',
    resultEmptyTitle: 'Detail hasil konversi akan muncul di sini',
    resultEmptyDesc: 'Setelah selesai, unduh file .skp versi lama Anda langsung dari panel ini.',
    versionsHeading: 'Konversi SketchUp paling populer',
    versionsDesc: 'Buka halaman prasetel untuk pasangan versi SketchUp yang Anda butuhkan.',
    timelineHeading1: 'Semua Versi SketchUp.',
    timelineHeading2: 'Terhubung.',
    timelineDesc:
      'Dari SketchUp Make 2017 hingga SketchUp 2026 — atasi error file versi baru antara arsitek, kontraktor, dan mahasiswa.',
    whyHeading: 'Mengapa file SketchUp tidak bisa dibuka di versi lama?',
    whyBody:
      'Trimble menghapus opsi "Save As older version" di SketchUp 2024–2026 dan memakai format versionless sejak 2021. Versi 2017–2020 membutuhkan penulisan ulang header biner agar bisa dibuka.',
    whyLink: 'Baca kebijakan kompatibilitas resmi SketchUp',
    stepsHeading: 'Ubah file SKP dalam 3 langkah mudah',
    stepsDesc: 'Unggah, pilih target versi, dan unduh dalam hitungan detik di Windows atau Mac.',
    steps: [
      {
        step: '1',
        title: 'Unggah file SKP',
        desc: 'Tarik file .skp untuk memeriksa versi asli dan ukuran file secara gratis.',
      },
      {
        step: '2',
        title: 'Pilih target versi',
        desc: 'Pilih SketchUp 2020, 2017 Make, atau SketchUp 8 sesuai komputer penerima.',
      },
      {
        step: '3',
        title: 'Konversi & unduh',
        desc: 'Dapatkan file .skp yang bisa langsung diedit lengkap dengan material, layer, dan scene.',
      },
    ],
    pricingHeading: 'Harga transparan & fleksibel',
    pricingDesc: 'Gratis 1 kali sehari atau upgrade untuk proyek komersial hingga 200 MB.',
    faqHeading: 'Pertanyaan Umum Konverter SketchUp',
  },
};

export function getLocalePath(locale: Locale): string {
  return locale === 'en' ? '/skp-converter' : `/${locale}`;
}

export function buildHrefLangAlternates(baseUrl: string) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const languages: Record<string, string> = {};
  for (const locale of ALL_LOCALES) {
    languages[LOCALE_META[locale].hrefLang] =
      locale === 'en' ? `${cleanBase}/skp-converter` : `${cleanBase}/${locale}`;
  }
  languages['x-default'] = `${cleanBase}/skp-converter`;
  return languages;
}
