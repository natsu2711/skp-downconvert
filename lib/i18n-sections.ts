import { Locale } from './i18n';

export interface LocalizedMarketingCopy {
  bentoBadge: string;
  bentoHeading: string;
  bentoCards: [
    { title: string; desc: string; pills: string[] },
    { title: string; desc: string; footer: string },
    { title: string; desc: string },
    { title: string; desc: string },
  ];
  presetsBadge: string;
  compareRecommended: string;
  compareRecommendedDesc: string;
  compareCrossApp: string;
  compareCrossAppDesc: string;
  useCasesHeading: string;
  useCases: { title: string; desc: string }[];
  pricingEyebrow: string;
  pricingSub: string;
  tiers: {
    free: { label: string; sub: string; bullets: string[]; cta: string };
    pack5: { label: string; unit: string; sub: string; bullets: string[]; cta: string };
    monthly: { badge: string; label: string; unit: string; sub: string; bullets: string[]; cta: string };
    yearly: { badge: string; label: string; unit: string; sub: string; bullets: string[]; cta: string };
  };
  faqs: { num: string; q: string; a: string }[];
}

const EN_COPY: LocalizedMarketingCopy = {
  bentoBadge: 'Engineering-Grade Pipeline',
  bentoHeading: 'Built for Architectural Precision, Not Lossy Mesh Exports',
  bentoCards: [
    {
      title: '100% Native Scene, Tag & Material Preservation',
      desc: 'Unlike generic OBJ/FBX converters that destroy SketchUp groups and flatten camera scenes, our schema downconverter rewrites the native SKP structure so your components stay fully editable in SketchUp 2020 and 2017 Make.',
      pills: ['UV Textures', 'Nested Components', 'Tags / Layers', 'Camera Scenes'],
    },
    {
      title: '60-Minute Auto-Purge NDA Vault',
      desc: 'Client floorplans and proprietary BIM assemblies are transferred over TLS 1.3 and permanently wiped from ephemeral storage within 60 minutes.',
      footer: 'TLS 1.3 · Zero Training · Auto-TTL Sweep',
    },
    {
      title: '3-Second Cloud Conversion Engine',
      desc: 'Dedicated ARM64 conversion nodes inspect binary headers in milliseconds and repack multi-megabyte studio models up to 200 MB without lagging your laptop.',
    },
    {
      title: 'Zero Desktop License Friction Across Global Teams',
      desc: 'Stop emailing contractors or university labs asking them to upgrade SketchUp. Open any modern 2024–2026 deliverable on legacy Windows, macOS, or lab machines immediately.',
    },
  ],
  presetsBadge: '45 Instant Version Pairs',
  compareRecommended: 'Recommended for SketchUp teams',
  compareRecommendedDesc:
    'Use a native SketchUp version converter when you need an editable SKP in a legacy release. Groups, dynamic components, tags, and camera scenes stay intact.',
  compareCrossApp: 'Cross-app exchange only',
  compareCrossAppDesc:
    'Exporting to generic meshes works for rendering viewers, but flattens SketchUp-specific scenes, layers, and editability.',
  useCasesHeading: 'Trusted Across Architecture, Interiors & Education',
  useCases: [
    {
      title: 'Architects & BIM teams',
      desc: 'Deliver compatible SKP files to structural consultants, contractors, and rendering studios without forcing desktop license upgrades.',
    },
    {
      title: 'Interior designers',
      desc: 'Open 3D Warehouse furniture, millwork, and supplier assets saved in 2025/2026 inside your studio’s SketchUp 2020 or 2017 workflow.',
    },
    {
      title: 'Students & educators',
      desc: 'Prepare editable copies for university lab workstations running older SketchUp builds before critiques and submission deadlines.',
    },
  ],
  pricingEyebrow: '1 Free Conversion Daily · Scale On Demand',
  pricingSub:
    'Sign in free for 1 download every day (up to 20 MB). Unlock 200 MB commercial projects and unlimited workflows with a 5-Pack, Monthly Pro, or Annual Pro pass.',
  tiers: {
    free: {
      label: 'Free Daily',
      sub: 'Free account required · Resets 00:00 UTC',
      bullets: [
        '1 free download per day (signed in)',
        'Up to 20 MB per SKP model',
        'Free header check & material preservation',
      ],
      cta: 'Sign In Free (1/Day)',
    },
    pack5: {
      label: '5-File Credit Pack',
      unit: '$0.98 / file',
      sub: 'Credits never expire',
      bullets: [
        '5 SKP conversions, never expire',
        'Up to 200 MB commercial models',
        'No daily cap · Instant download',
      ],
      cta: 'Get 5-Pack ($4.90)',
    },
    monthly: {
      badge: 'Sprint Favorite',
      label: 'Monthly Pro',
      unit: '/ 30 days',
      sub: 'Built for active project deadlines',
      bullets: [
        'Unlimited conversions for 30 days',
        'Up to 200 MB per SKP model',
        'Priority cloud conversion queue',
        'Zero-risk failed refund guarantee',
      ],
      cta: 'Get Monthly Pro ($9.90)',
    },
    yearly: {
      badge: 'Best Value · Save 79%',
      label: 'Annual Pro',
      unit: '/ year',
      sub: '$2.08/mo billed annually · 365 days',
      bullets: [
        'Unlimited conversions for 365 days (200 MB)',
        'All current & upcoming SKP releases',
        'Dedicated VIP processing queue',
        'Pays for itself in 2.5 months',
      ],
      cta: 'Get Annual Pro ($24.90/yr)',
    },
  },
  faqs: [
    {
      num: '01',
      q: 'Why can’t I open a SketchUp 2026 or 2025 file in SketchUp 2020?',
      a: 'Trimble removed the desktop “Save As older version” option in recent SketchUp releases. Legacy SketchUp 2017–2020 installations cannot parse the modern versionless schema until the file is re-serialized to a legacy version.',
    },
    {
      num: '02',
      q: 'Will my materials, textures, scenes, and tags be preserved?',
      a: 'Yes. Conversion writes directly through our native SketchUp schema pipeline so geometry, UV textures, materials, groups, components, scenes, and tags/layers stay natively editable.',
    },
    {
      num: '03',
      q: 'Does this work on macOS where Eneroth Open Newer Version fails?',
      a: 'Yes. Eneroth Open Newer Version only supports Windows because of its native DLL dependency. Aoidos runs in any browser on macOS (Apple Silicon & Intel), Windows, and Linux.',
    },
    {
      num: '04',
      q: 'How does the daily free quota work?',
      a: 'Every signed-in user gets 1 free download per day (up to 20 MB per file, resets at 00:00 UTC). For commercial models up to 200 MB or multiple files per day, upgrade to a 5-Pack ($4.90), Monthly Pro ($9.90), or Annual Pro ($24.90/yr).',
    },
    {
      num: '05',
      q: 'Are my architectural and client 3D models kept private?',
      a: 'All transfers run over TLS encryption. Uploaded and converted .skp files are stored temporarily for download and automatically purged within 60 minutes.',
    },
    {
      num: '06',
      q: 'What is the difference between versionless (2021+) and legacy SKP?',
      a: 'SketchUp 2021–2026 share a compressed versionless ZIP container, while SketchUp 2020, 2017, and SketchUp 8 require version-locked binary headers. Choose 2020 or 2017 Make for maximum legacy compatibility.',
    },
  ],
};

const ZH_COPY: LocalizedMarketingCopy = {
  bentoBadge: '建筑工程级原生管线',
  bentoHeading: '专为建筑精度打造，告别有损网格导出',
  bentoCards: [
    {
      title: '100% 保留原生场景、标签与材质贴图',
      desc: '不同于普通 OBJ/FBX 转换会打散 SketchUp 群组与相机场景，我们的原生 Schema 降级引擎直接重写 SKP 结构，让构件在 SketchUp 2020 和 2017 Make 中保持完全可编辑。',
      pills: ['UV 贴图材质', '嵌套组件群组', '标签 / 图层', '相机场景'],
    },
    {
      title: '60 分钟自动销毁 · 商业图纸隐私保险箱',
      desc: '客户施工图与商业 BIM 资产全程 TLS 1.3 加密传输，临时文件在 60 分钟内自动从服务器永久清除，绝不留存或用于训练。',
      footer: 'TLS 1.3 加密 · 零留存 · 定时自动清理',
    },
    {
      title: '3 秒云端极速降级引擎',
      desc: '独立云端转换节点毫秒级识别 SKP 文件头，轻松处理高达 200 MB 的商业级建筑大模型，不卡顿本机显卡与内存。',
    },
    {
      title: '打破 Windows / macOS 跨团队版本墙',
      desc: '无需再催甲方或施工队重装高版本草图大师，也不用受限于仅支持 Windows 的插件，Mac 和 Windows 浏览器打开即转。',
    },
  ],
  presetsBadge: '45 组高频版本配对',
  compareRecommended: 'SketchUp 团队协作首选',
  compareRecommendedDesc:
    '需要在旧版草图大师中继续编辑图纸时，必须使用原生 SKP 版本降级器，确保组件、材质、图层和场景 100% 完整保留。',
  compareCrossApp: '仅适合跨软件渲染导入',
  compareCrossAppDesc:
    '导出 OBJ / FBX / DAE 网格虽然能让渲染器查看，但会彻底丢失 SketchUp 专属的相机场景、图层结构与参数化编辑能力。',
  useCasesHeading: '建筑院、室内设计与高校师生的共同选择',
  useCases: [
    {
      title: '建筑师与 BIM 团队',
      desc: '向结构顾问、施工深化方与效果图工作室交付完美兼容的低版本 SKP 图纸，无需强迫合作方升级软件。',
    },
    {
      title: '室内与软装设计师',
      desc: '直接将 3D Warehouse 下载的 2025/2026 家具模型降级为 2020 或 2017，无缝接入 V-Ray / Enscape 工作流。',
    },
    {
      title: '建筑院校师生',
      desc: '交图答辩前一键将新版作业转为机房旧版 SketchUp 可打开的格式，彻底避免现场打不开文件的事故。',
    },
  ],
  pricingEyebrow: '每日免费 1 次 · 灵活升级大文件与无限转换',
  pricingSub:
    '免费登录即可每天下载 1 次 20 MB 内模型；200 MB 商业大模型与高频改图按需选择次卡、月卡或年卡。',
  tiers: {
    free: {
      label: '免费版 · Daily Free',
      sub: '需免费登录 · UTC 0点重置',
      bullets: ['登录后每天免费下载 1 次', '单文件上限 20 MB（构件/小方案）', '免费在线识别版本与材质保留'],
      cta: '免费登录领每日额度',
    },
    pack5: {
      label: '按量次卡 · 5-Pack',
      unit: '$0.98 / 次',
      sub: '永不过期 · 适合偶尔超额/大文件',
      bullets: ['5 次转换额度，永久有效不过期', '突破 20 MB 限制，单文件最高 200 MB', '突破每日 1 次上限，随时连续转换'],
      cta: '购买 5 次包 ($4.90)',
    },
    monthly: {
      badge: '赶图期首选',
      label: 'Pro 月卡 · Monthly',
      unit: '/ 30 天',
      sub: '适合密集改图与方案交付期',
      bullets: ['30 天内无限次转换下载', '单文件支持最高 200 MB', '优先引擎处理队列', '转换失败零风险保障'],
      cta: '开通 Pro 月卡 ($9.90)',
    },
    yearly: {
      badge: '仅 $2.08/月 · 省 79%',
      label: 'Pro 年卡 · Annual',
      unit: '/ 年',
      sub: '全年 365 天无限次 · 仅 2.5 个月价',
      bullets: ['全年 365 天无限次转换（最高 200 MB）', '全面支持全年所有 SketchUp 新版本', '专属 VIP 极速处理通道', '设计工作室与高频团队年度最省钱'],
      cta: '开通 Pro 年卡 ($24.90/年)',
    },
  },
  faqs: [
    {
      num: '01',
      q: '为什么 SketchUp 2020 或 2017 打不开 2025/2026 的图纸？',
      a: 'Trimble 在 SketchUp 2021 起启用了全新无版本 ZIP 封装格式，并在 2024–2026 桌面端移除了“另存为旧版本”选项，旧版草图大师无法识别新版二进制文件头，必须先做原生降级重封装。',
    },
    {
      num: '02',
      q: '降级后材质贴图、组件、图层和相机场景会丢吗？',
      a: '不会。本站采用原生 SKP Schema 降级管线，完整保留几何结构、UV 贴图、群组嵌套组件、相机场景以及标签/图层映射。',
    },
    {
      num: '03',
      q: 'Mac 电脑（M1/M2/M3/M4）可以使用吗？',
      a: '完全支持！Eneroth Open Newer Version 插件仅支持 Windows，而 Aoidos 纯浏览器云端运行，macOS、Windows、Linux 均可 3 秒完成转换。',
    },
    {
      num: '04',
      q: '每天免费 1 次的规则是什么？',
      a: '免费登录后每天可免费下载 1 次 20 MB 以内模型（UTC 0:00 自动重置）。超过 20 MB 或需要连续转换多个图纸时，可按需选择 $4.90 次卡、$9.90 月卡或 $24.90 年卡。',
    },
    {
      num: '05',
      q: '上传的商业建筑图纸安全吗？',
      a: '全程 HTTPS/TLS 加密传输，转换完成的临时文件 60 分钟后自动从服务器永久清理，绝不公开展示或用于模型训练。',
    },
    {
      num: '06',
      q: '应该降级为 SketchUp 2020 还是 2017？',
      a: '如果对方使用永久授权版或 V-Ray 5 / Enscape 3，优先选 SketchUp 2020；如果对方使用免费版 SketchUp Make 2017 或老机房电脑，直接选 SketchUp 2017 兼容性最高。',
    },
  ],
};

const ES_COPY: LocalizedMarketingCopy = {
  bentoBadge: 'Motor Nativo de Ingeniería CAD',
  bentoHeading: 'Precisión Arquitectónica Real, Sin Exportaciones OBJ con Pérdidas',
  bentoCards: [
    {
      title: '100% Preservación de Escenas, Etiquetas y Materiales',
      desc: 'A diferencia de conversores OBJ/FBX que destruyen grupos y escenas, nuestro motor reescribe el esquema nativo SKP para mantener tus componentes editables en SketchUp 2020 y 2017 Make.',
      pills: ['Texturas UV', 'Componentes Anidados', 'Etiquetas / Capas', 'Escenas de Cámara'],
    },
    {
      title: 'Borrado Automático en 60 Minutos (Confidencial)',
      desc: 'Planos de clientes y modelos BIM viajan cifrados con TLS 1.3 y se eliminan permanentemente del servidor en 60 minutos.',
      footer: 'TLS 1.3 · Sin Entrenamiento · Limpieza Automática',
    },
    {
      title: 'Conversión en la Nube en 3 Segundos',
      desc: 'Nodos dedicados analizan encabezados binarios al instante y procesan modelos de hasta 200 MB sin ralentizar tu equipo.',
    },
    {
      title: 'Funciona en macOS y Windows Sin Plugins',
      desc: 'Olvídate de plugins solo para Windows o licencias Pro costosas. Convierte entregables 2024–2026 desde cualquier navegador.',
    },
  ],
  presetsBadge: '45 Pares de Versión',
  compareRecommended: 'Recomendado para equipos SketchUp',
  compareRecommendedDesc:
    'Usa un conversor nativo de versión SKP para conservar grupos, componentes dinámicos, etiquetas y escenas editables.',
  compareCrossApp: 'Solo intercambio entre programas',
  compareCrossAppDesc:
    'Exportar a OBJ/FBX/DAE sirve para visores, pero aplana capas, escenas y capacidad de edición en SketchUp.',
  useCasesHeading: 'Usado por Arquitectos, Diseñadores e Universidades',
  useCases: [
    { title: 'Arquitectos y equipos BIM', desc: 'Entrega archivos SKP compatibles a contratistas y estudios de render sin obligarles a actualizar SketchUp.' },
    { title: 'Diseñadores de interiores', desc: 'Abre muebles de 3D Warehouse guardados en 2025/2026 dentro de tu SketchUp 2020 o 2017.' },
    { title: 'Estudiantes y docentes', desc: 'Prepara copias compatibles para laboratorios universitarios con versiones anteriores antes de entregas.' },
  ],
  pricingEyebrow: '1 Conversión Gratis al Día · Escala Bajo Demanda',
  pricingSub: 'Inicia sesión gratis para 1 descarga diaria (hasta 20 MB) o desbloquea modelos de 200 MB con Pack 5, Pro Mensual o Pro Anual.',
  tiers: {
    free: { label: 'Gratis Diario', sub: 'Requiere cuenta gratis · Reinicio 00:00 UTC', bullets: ['1 descarga gratis al día', 'Hasta 20 MB por archivo SKP', 'Detección de versión y materiales'], cta: 'Entrar Gratis (1/Día)' },
    pack5: { label: 'Pack 5 Archivos', unit: '$0.98 / archivo', sub: 'Los créditos nunca caducan', bullets: ['5 conversiones SKP sin vencimiento', 'Modelos comerciales hasta 200 MB', 'Sin límite diario · Descarga inmediata'], cta: 'Obtener Pack 5 ($4.90)' },
    monthly: { badge: 'Favorito en Entregas', label: 'Pro Mensual', unit: '/ 30 días', sub: 'Ideal para plazos activos', bullets: ['Conversiones ilimitadas por 30 días', 'Hasta 200 MB por archivo SKP', 'Cola prioritaria en la nube', 'Garantía sin riesgo'], cta: 'Pro Mensual ($9.90)' },
    yearly: { badge: 'Ahorra 79%', label: 'Pro Anual', unit: '/ año', sub: '$2.08/mes facturado anualmente', bullets: ['Conversiones ilimitadas 365 días (200 MB)', 'Todas las versiones futuras de SKP', 'Cola VIP prioritaria', 'Se amortiza en 2.5 meses'], cta: 'Pro Anual ($24.90/año)' },
  },
  faqs: [
    { num: '01', q: '¿Por qué no puedo abrir un archivo SketchUp 2026 o 2025 en SketchUp 2020?', a: 'Trimble eliminó "Guardar como versión anterior" en versiones recientes y adoptó el formato sin versión desde 2021. Las versiones 2017–2020 requieren reescribir el esquema antiguo.' },
    { num: '02', q: '¿Se conservan materiales, texturas, escenas y capas?', a: 'Sí. Convertimos el esquema nativo SKP preservando geometría, texturas UV, grupos, componentes, escenas y etiquetas/capas.' },
    { num: '03', q: '¿Funciona en Mac donde falla Eneroth Open Newer Version?', a: 'Sí. Eneroth solo funciona en Windows; Aoidos corre 100% en navegador en macOS, Windows y Linux.' },
    { num: '04', q: '¿Cómo funciona la cuota gratuita diaria?', a: 'Con cuenta gratuita obtienes 1 descarga al día de hasta 20 MB (reinicio 00:00 UTC). Para modelos de 200 MB o múltiples archivos elige Pack 5, Mensual o Anual.' },
  ],
};

const PT_COPY: LocalizedMarketingCopy = {
  bentoBadge: 'Pipeline Nativo de Engenharia CAD',
  bentoHeading: 'Feito para Precisão Arquitetônica, Não Exportações com Perda',
  bentoCards: [
    {
      title: '100% Preservação de Cenas, Tags e Materiais',
      desc: 'Ao contrário de conversores OBJ/FBX que quebram grupos e cenas, reescrevemos o esquema nativo SKP mantendo tudo editável no SketchUp 2020 e 2017 Make.',
      pills: ['Texturas UV', 'Componentes', 'Tags / Camadas', 'Cenas de Câmera'],
    },
    {
      title: 'Exclusão Automática em 60 Minutos',
      desc: 'Projetos confidenciais viajam criptografados em TLS 1.3 e são apagados permanentemente do servidor em até 60 minutos.',
      footer: 'TLS 1.3 · Privacidade Total · Auto-Limpeza',
    },
    {
      title: 'Conversão na Nuvem em 3 Segundos',
      desc: 'Servidores dedicados processam modelos comerciais de até 200 MB em segundos sem travar seu computador.',
    },
    {
      title: 'Funciona no Mac e Windows Sem Plugins',
      desc: 'Sem precisar de SketchUp Pro ou plugins exclusivos do Windows. Converta arquivos 2024–2026 direto no navegador.',
    },
  ],
  presetsBadge: '45 Pares de Versões',
  compareRecommended: 'Recomendado para equipes SketchUp',
  compareRecommendedDesc: 'Use conversão nativa SKP → SKP antigo para preservar blocos, componentes, materiais e cenas editáveis.',
  compareCrossApp: 'Apenas troca entre softwares',
  compareCrossAppDesc: 'Exportar OBJ/FBX/DAE achata cenas e camadas e prejudica a edição dentro do SketchUp.',
  useCasesHeading: 'Usado por Arquitetos, Marceneiros e Estudantes',
  useCases: [
    { title: 'Arquitetos e equipes BIM', desc: 'Envie projetos SKP compatíveis para engenheiros, obras e renderizadores sem exigir upgrade de licença.' },
    { title: 'Designers de interiores', desc: 'Abra blocos do 3D Warehouse salvos em 2025/2026 diretamente no seu SketchUp 2020 ou 2017.' },
    { title: 'Estudantes e universidades', desc: 'Converta trabalhos antes da entrega para abrir sem erro nos computadores antigos da faculdade.' },
  ],
  pricingEyebrow: '1 Conversão Grátis por Dia · Planos Flexíveis',
  pricingSub: 'Entre grátis para 1 download diário (até 20 MB) ou desbloqueie modelos até 200 MB com Pacote 5, Mensal ou Anual.',
  tiers: {
    free: { label: 'Grátis Diário', sub: 'Conta gratuita · Reinicia 00:00 UTC', bullets: ['1 download grátis por dia', 'Até 20 MB por modelo SKP', 'Verificação gratuita e materiais intactos'], cta: 'Entrar Grátis (1/Dia)' },
    pack5: { label: 'Pacote 5 Arquivos', unit: '$0.98 / arquivo', sub: 'Créditos nunca expiram', bullets: ['5 conversões SKP vitalícias', 'Modelos comerciais até 200 MB', 'Sem limite diário · Download imediato'], cta: 'Comprar Pacote 5 ($4.90)' },
    monthly: { badge: 'Mais Popular em Prazos', label: 'Pro Mensal', unit: '/ 30 dias', sub: 'Ideal para semanas de entrega', bullets: ['Conversões ilimitadas por 30 dias', 'Até 200 MB por modelo SKP', 'Fila prioritária na nuvem', 'Garantia sem risco'], cta: 'Assinar Mensal ($9.90)' },
    yearly: { badge: 'Economize 79%', label: 'Pro Anual', unit: '/ ano', sub: '$2.08/mês cobrado anualmente', bullets: ['Conversões ilimitadas por 365 dias (200 MB)', 'Suporte a todas as novas versões', 'Fila VIP dedicada', 'Se paga em 2,5 meses'], cta: 'Assinar Anual ($24.90/ano)' },
  },
  faqs: [
    { num: '01', q: 'Por que o SketchUp 2020 ou 2017 não abre arquivos 2025/2026?', a: 'A Trimble adotou o formato sem versão em 2021 e removeu "Salvar como versão anterior" no SketchUp 2024–2026. Versões antigas precisam do arquivo regravado no formato legado.' },
    { num: '02', q: 'Materiais, texturas, cenas e camadas são mantidos?', a: 'Sim. Nossa conversão nativa preserva geometria, UV, materiais, grupos, componentes, cenas e camadas/tags.' },
    { num: '03', q: 'Funciona no Mac (M1/M2/M3/M4)?', a: 'Sim! Ao contrário do plugin Eneroth (apenas Windows), o Aoidos funciona 100% no navegador no macOS e Windows.' },
    { num: '04', q: 'Como funciona a cota gratuita diária?', a: 'Usuários logados ganham 1 download gratuito por dia (até 20 MB). Para arquivos maiores (até 200 MB) ou vários projetos, escolha Pacote 5, Mensal ou Anual.' },
  ],
};

const ID_COPY: LocalizedMarketingCopy = {
  bentoBadge: 'Pipeline Native Arsitektur CAD',
  bentoHeading: 'Presisi Arsitektur Asli, Bukan Export Mesh yang Rusak',
  bentoCards: [
    {
      title: '100% Material, Scene & Komponen Tetap Utuh',
      desc: 'Tidak seperti konverter OBJ/FBX yang merusak grup dan kamera, mesin kami menulis ulang skema native SKP agar tetap bisa diedit di SketchUp 2020 dan 2017 Make.',
      pills: ['Tekstur UV', 'Nested Components', 'Tags / Layers', 'Camera Scenes'],
    },
    {
      title: 'Hapus Otomatis 60 Menit · Privasi Proyek Aman',
      desc: 'Denah klien dan model BIM ditransfer terenkripsi TLS 1.3 dan dihapus permanen dari server dalam 60 menit.',
      footer: 'TLS 1.3 · Privasi Penuh · Auto-Purge 60 Menit',
    },
    {
      title: 'Konversi Cloud Kilat 3 Detik',
      desc: 'Node konversi khusus menangani file studio besar hingga 200 MB dalam hitungan detik tanpa membebani laptop Anda.',
    },
    {
      title: 'Jalan di Mac & Windows Tanpa Plugin',
      desc: 'Tidak perlu instal SketchUp Pro atau plugin khusus Windows. Buka file 2024–2026 langsung di versi lama Anda.',
    },
  ],
  presetsBadge: '45 Pasangan Versi SKP',
  compareRecommended: 'Direkomendasikan untuk tim SketchUp',
  compareRecommendedDesc: 'Gunakan konverter versi native SKP agar grup, komponen, layer/tag, dan scene kamera tetap utuh.',
  compareCrossApp: 'Hanya untuk transfer antar software',
  compareCrossAppDesc: 'Export ke OBJ/FBX/DAE merusak hierarki komponen dan menghapus scene SketchUp.',
  useCasesHeading: 'Dipercaya Arsitek, Desainer Interior & Mahasiswa',
  useCases: [
    { title: 'Arsitek & Tim BIM', desc: 'Kirim file SKP kompatibel ke kontraktor dan studio render tanpa memaksa mereka upgrade SketchUp.' },
    { title: 'Desainer Interior', desc: 'Buka aset furnitur 3D Warehouse versi 2025/2026 di dalam SketchUp 2020 atau 2017 Anda.' },
    { title: 'Mahasiswa Arsitektur', desc: 'Siapkan file siap buka untuk komputer lab kampus sebelum deadline asistensi dan sidang.' },
  ],
  pricingEyebrow: 'Gratis 1 Konversi/Hari · Upgrade Sesuai Kebutuhan',
  pricingSub: 'Masuk gratis untuk 1 unduhan tiap hari (maks 20 MB), atau buka kapasitas 200 MB dengan Paket 5, Bulanan, atau Tahunan.',
  tiers: {
    free: { label: 'Gratis Harian', sub: 'Perlu login gratis · Reset 00:00 UTC', bullets: ['1 unduhan gratis setiap hari', 'Maksimal 20 MB per file SKP', 'Cek versi gratis & material utuh'], cta: 'Masuk Gratis (1/Hari)' },
    pack5: { label: 'Paket 5 File', unit: '$0.98 / file', sub: 'Kredit tidak pernah hangus', bullets: ['5 kali konversi SKP selamanya', 'File komersial hingga 200 MB', 'Tanpa batas harian · Langsung unduh'], cta: 'Ambil Paket 5 ($4.90)' },
    monthly: { badge: 'Favorit Deadline', label: 'Pro Bulanan', unit: '/ 30 hari', sub: 'Cocok untuk proyek padat', bullets: ['Konversi tanpa batas 30 hari', 'File besar hingga 200 MB', 'Antrean prioritas cloud', 'Garansi aman gagal konversi'], cta: 'Pro Bulanan ($9.90)' },
    yearly: { badge: 'Hemat 79%', label: 'Pro Tahunan', unit: '/ tahun', sub: '$2.08/bln ditagih tahunan', bullets: ['Konversi tanpa batas 365 hari (200 MB)', 'Dukung semua rilis SKP baru', 'Jalur proses VIP khusus', 'Balik modal dalam 2,5 bulan'], cta: 'Pro Tahunan ($24.90/thn)' },
  },
  faqs: [
    { num: '01', q: 'Mengapa file SketchUp 2026/2025 tidak bisa dibuka di SketchUp 2020 atau 2017?', a: 'Trimble memakai format versionless sejak 2021 dan menghapus menu Save As versi lama di 2024–2026. Versi lama membutuhkan konversi skema terlebih dahulu.' },
    { num: '02', q: 'Apakah tekstur, material, komponen, dan scene tetap aman?', a: 'Ya. Konversi native SKP menjaga geometri, UV tekstur, komponen, scene kamera, dan layer/tag tetap dapat diedit.' },
    { num: '03', q: 'Apakah bisa digunakan di MacBook / macOS?', a: 'Bisa! Berbeda dengan plugin Eneroth yang hanya jalan di Windows, Aoidos bekerja langsung di browser macOS dan Windows.' },
    { num: '04', q: 'Bagaimana cara kerja kuota gratis harian?', a: 'Setiap pengguna yang login gratis mendapat 1 kali unduhan per hari (maks 20 MB). Untuk file hingga 200 MB gunakan Paket 5, Bulanan, atau Tahunan.' },
  ],
};

const TR_COPY: LocalizedMarketingCopy = {
  ...EN_COPY,
  bentoBadge: 'CAD Mühendislik Altyapısı',
  bentoHeading: 'Kayıplı Mesh Değil, Gerçek Mimari Hassasiyet İçin Tasarlandı',
  presetsBadge: '45 Sürüm Çifti',
  useCasesHeading: 'Mimarlar, İç Mimarlar ve Öğrenciler İçin Güvenilir Çözüm',
  pricingEyebrow: 'Günde 1 Ücretsiz Dönüştürme · Esnek Planlar',
  pricingSub: 'Ücretsiz girişle günde 1 dosya (20 MB’a kadar) indirin; 200 MB ticari projeler için 5’li Paket, Aylık veya Yıllık Pro seçin.',
  tiers: {
    free: { label: 'Günlük Ücretsiz', sub: 'Ücretsiz hesap · 00:00 UTC yenilenir', bullets: ['Günde 1 ücretsiz indirme', '20 MB’a kadar SKP dosyası', 'Ücretsiz sürüm kontrolü ve malzeme koruması'], cta: 'Ücretsiz Giriş (1/Gün)' },
    pack5: { label: '5 Dosyalık Paket', unit: '$0.98 / dosya', sub: 'Krediler süresizdir', bullets: ['Süresiz 5 SKP dönüştürme', '200 MB’a kadar ticari modeller', 'Günlük sınır yok · Anında indirme'], cta: '5’li Paket Al ($4.90)' },
    monthly: { badge: 'Teslim Dönemi Favorisi', label: 'Aylık Pro', unit: '/ 30 gün', sub: 'Yoğun proje teslimleri için', bullets: ['30 gün sınırsız dönüştürme', '200 MB’a kadar SKP dosyaları', 'Öncelikli bulut kuyruğu', 'Risksiz iade garantisi'], cta: 'Aylık Pro ($9.90)' },
    yearly: { badge: '%79 Tasarruf', label: 'Yıllık Pro', unit: '/ yıl', sub: 'Aylık $2.08 · 365 gün', bullets: ['365 gün sınırsız dönüştürme (200 MB)', 'Tüm yeni SKP sürümleri dahil', 'VIP hızlı işlem hattı', '2,5 ayda kendini amorti eder'], cta: 'Yıllık Pro ($24.90/yıl)' },
  },
  faqs: [
    { num: '01', q: 'SketchUp 2026 veya 2025 dosyası neden SketchUp 2020/2017’de açılmıyor?', a: 'Trimble son sürümlerde "Eski sürüm olarak kaydet" seçeneğini kaldırdı. 2017–2020 sürümleri modern sürüm-bağımsız formatı okuyamaz.' },
    { num: '02', q: 'Malzemeler, dokular, sahneler ve katmanlar korunur mu?', a: 'Evet. Yerel SKP şeması doğrudan dönüştürüldüğü için tüm gruplar, bileşenler, UV dokular ve sahneler düzenlenebilir kalır.' },
    { num: '03', q: 'Mac bilgisayarlarda çalışır mı?', a: 'Evet. Yalnızca Windows’ta çalışan Eneroth eklentisinin aksine Aoidos macOS ve Windows tarayıcılarında sorunsuz çalışır.' },
  ],
};

const JA_COPY: LocalizedMarketingCopy = {
  ...EN_COPY,
  bentoBadge: '建築エンジニアリング品質',
  bentoHeading: '劣化メッシュ変換ではなく、ネイティブ SKP 構造を完全維持',
  presetsBadge: '45通りのバージョン変換',
  useCasesHeading: '建築設計・インテリア・教育現場で選ばれる理由',
  pricingEyebrow: '毎日1回無料 · 必要に応じて拡張',
  pricingSub: '無料ログインで毎日1回（20MBまで）ダウンロード可能。200MBの商用モデルは5回パック・月額・年額プランで即時解放。',
  tiers: {
    free: { label: '毎日無料プラン', sub: '無料ログイン必須 · UTC 0時リセット', bullets: ['毎日1回無料ダウンロード', '1ファイル最大 20 MB', '無料バージョン判定・マテリアル保持'], cta: '無料でログイン (1日1回)' },
    pack5: { label: '5回パック', unit: '$0.98 / 回', sub: '有効期限なし', bullets: ['期限なしの5回変換クレジット', '最大 200 MB の大規模モデル対応', '1日上限なし・即時ダウンロード'], cta: '5回パック購入 ($4.90)' },
    monthly: { badge: '納品期に人気', label: '月額 Pro', unit: '/ 30日', sub: '集中制作・修正期間に最適', bullets: ['30日間 無制限変換', '最大 200 MB 対応', '優先クラウド処理キュー', '失敗時リスクゼロ保証'], cta: '月額 Pro ($9.90)' },
    yearly: { badge: '79% オフ', label: '年額 Pro', unit: '/ 年', sub: '月あたり $2.08 · 365日間', bullets: ['365日間 無制限変換（200 MB）', '今後の最新 SketchUp に対応', '専用 VIP 高速キュー', '2.5ヶ月分で1年使える'], cta: '年額 Pro ($24.90/年)' },
  },
  faqs: [
    { num: '01', q: 'SketchUp 2026/2025 のファイルを 2020 や 2017 で開けないのはなぜですか？', a: 'SketchUp 2021以降の新形式（バージョンレス形式）および2024以降の下位保存機能廃止により、旧バージョンでは直接開けません。' },
    { num: '02', q: 'マテリアル、テクスチャ、シーン、タグは維持されますか？', a: 'はい。ネイティブ SKP スキーマを直接再構築するため、グループ・コンポーネント・UV・シーンを編集可能なまま保持します。' },
    { num: '03', q: 'Mac (Apple Silicon / Intel) でも利用できますか？', a: 'はい。Windows限定の Eneroth プラグインと異なり、Mac の Safari や Chrome からそのまま変換できます。' },
  ],
};

const DE_COPY: LocalizedMarketingCopy = {
  ...EN_COPY,
  bentoBadge: 'CAD-Engineering-Pipeline',
  bentoHeading: 'Für architektonische Präzision – keine verlustbehafteten Mesh-Exporte',
  presetsBadge: '45 Versionspaare',
  useCasesHeading: 'Bewährt in Architektur, Innenarchitektur & Universitäten',
  pricingEyebrow: '1 kostenlose Konvertierung pro Tag · Flexibel skalierbar',
  pricingSub: 'Kostenlos anmelden für 1 Download täglich (bis 20 MB) oder 200 MB kommerzielle Modelle mit 5er-Paket, Monats- oder Jahres-Pro freischalten.',
  tiers: {
    free: { label: 'Täglich Gratis', sub: 'Kostenloses Konto · Reset 00:00 UTC', bullets: ['1 kostenloser Download pro Tag', 'Bis zu 20 MB pro SKP-Modell', 'Gratis-Versionsprüfung & Materialerhalt'], cta: 'Gratis anmelden (1/Tag)' },
    pack5: { label: '5er-Kreditpaket', unit: '$0.98 / Datei', sub: 'Credits verfallen nie', bullets: ['5 SKP-Konvertierungen ohne Ablauf', 'Kommerzielle Modelle bis 200 MB', 'Kein Tageslimit · Sofort-Download'], cta: '5er-Paket ($4.90)' },
    monthly: { badge: 'Projekt-Favorit', label: 'Monats-Pro', unit: '/ 30 Tage', sub: 'Für intensive Abgabephasen', bullets: ['Unbegrenzte Konvertierungen (30 Tage)', 'Bis zu 200 MB pro Modell', 'Priorisierte Cloud-Warteschlange', 'Kein Risiko bei Fehlern'], cta: 'Monats-Pro ($9.90)' },
    yearly: { badge: '79% sparen', label: 'Jahres-Pro', unit: '/ Jahr', sub: '$2.08/Monat bei jährlicher Zahlung', bullets: ['365 Tage unbegrenzt (bis 200 MB)', 'Alle aktuellen & neuen SKP-Releases', 'VIP-Prioritätsverarbeitung', 'Lohnt sich ab 2,5 Monaten'], cta: 'Jahres-Pro ($24.90/Jahr)' },
  },
  faqs: [
    { num: '01', q: 'Warum lässt sich eine SketchUp 2026/2025 Datei nicht in SketchUp 2020 öffnen?', a: 'Trimble hat „Speichern unter älterer Version“ ab SketchUp 2024 entfernt. Ältere Versionen (2017–2020) können das neue Container-Format ohne Rückkonvertierung nicht lesen.' },
    { num: '02', q: 'Bleiben Materialien, Texturen, Szenen und Tags erhalten?', a: 'Ja. Durch native SKP-Schemakonvertierung bleiben Gruppen, Komponenten, UV-Texturen, Szenen und Tags/Ebenen editierbar.' },
    { num: '03', q: 'Funktioniert dies auch auf macOS?', a: 'Ja. Im Gegensatz zum Windows-Plugin Eneroth Open Newer Version läuft Aoidos direkt im Browser auf macOS und Windows.' },
  ],
};

const KO_COPY: LocalizedMarketingCopy = {
  ...EN_COPY,
  bentoBadge: '건축 CAD 네이티브 파이프라인',
  bentoHeading: '손실 메쉬 변환이 아닌, 완벽한 스케치업 네이티브 정밀도',
  presetsBadge: '45개 버전 조합',
  useCasesHeading: '건축 설계, 인테리어 및 대학에서 신뢰받는 변환기',
  pricingEyebrow: '매일 1회 무료 다운로드 · 필요할 때만 업그레이드',
  pricingSub: '무료 로그인 시 매일 1회(최대 20MB) 무료 다운로드. 200MB 대형 모델은 5회 팩, 월간 또는 연간 Pro로 즉시 해제하세요.',
  tiers: {
    free: { label: '매일 무료', sub: '무료 계정 필요 · UTC 0시 초기화', bullets: ['로그인 시 매일 1회 무료 다운로드', 'SKP 모델당 최대 20 MB', '무료 버전 확인 및 재질 보존'], cta: '무료 로그인 (1일 1회)' },
    pack5: { label: '5회 크레딧 팩', unit: '$0.98 / 파일', sub: '유효기간 없음', bullets: ['만료 없는 5회 SKP 변환', '최대 200 MB 상업용 대형 모델', '일일 제한 없음 · 즉시 다운로드'], cta: '5회 팩 구매 ($4.90)' },
    monthly: { badge: '마감 시즌 추천', label: '월간 Pro', unit: '/ 30일', sub: '집중 설계 및 마감 기간에 최적', bullets: ['30일 무제한 변환 다운로드', '파일당 최대 200 MB 지원', '우선 클라우드 변환 큐', '실패 시 무위험 보장'], cta: '월간 Pro ($9.90)' },
    yearly: { badge: '79% 절약', label: '연간 Pro', unit: '/ 년', sub: '월 $2.08 · 365일 무제한', bullets: ['365일 무제한 변환 (200 MB)', '모든 최신 스케치업 버전 지원', 'VIP 전용 고속 처리', '2.5개월 가격으로 1년 사용'], cta: '연간 Pro ($24.90/년)' },
  },
  faqs: [
    { num: '01', q: '스케치업 2026/2025 파일이 2020이나 2017에서 열리지 않는 이유는?', a: 'Trimble이 최신 버전에서 하위 버전 저장 기능을 제거했고 2021부터 버전리스 포맷을 도입했기 때문입니다.' },
    { num: '02', q: '재질, 텍스처, 장면(Scene)과 태그가 유지되나요?', a: '네. 네이티브 SKP 스키마를 직접 재기록하므로 그룹, 컴포넌트, UV 텍스처, 장면 및 레이어/태그가 그대로 유지됩니다.' },
    { num: '03', q: 'Mac(맥북)에서도 사용할 수 있나요?', a: '네. Windows 전용인 Eneroth 플러그인과 달리 macOS와 Windows 브라우저 모두에서 즉시 작동합니다.' },
  ],
};

const FR_COPY: LocalizedMarketingCopy = {
  ...EN_COPY,
  bentoBadge: 'Pipeline Natif d’Ingénierie CAD',
  bentoHeading: 'Conçu pour la Précision Architecturale, Pas pour des Maillages Dégradés',
  presetsBadge: '45 Paires de Versions',
  useCasesHeading: 'Adopté par les Architectes, Décorateurs et Universités',
  pricingEyebrow: '1 Conversion Gratuite par Jour · Évolutif à la Demande',
  pricingSub: 'Connectez-vous gratuitement pour 1 téléchargement quotidien (jusqu’à 20 Mo) ou débloquez 200 Mo avec le Pack 5, Mensuel ou Annuel.',
  tiers: {
    free: { label: 'Gratuit Quotidien', sub: 'Compte gratuit · Reset 00:00 UTC', bullets: ['1 téléchargement gratuit par jour', 'Jusqu’à 20 Mo par modèle SKP', 'Vérification gratuite et textures préservées'], cta: 'Connexion Gratuite (1/Jour)' },
    pack5: { label: 'Pack 5 Fichiers', unit: '$0.98 / fichier', sub: 'Crédits sans expiration', bullets: ['5 conversions SKP à vie', 'Modèles pros jusqu’à 200 Mo', 'Aucune limite quotidienne'], cta: 'Pack 5 ($4.90)' },
    monthly: { badge: 'Idéal Rendus', label: 'Pro Mensuel', unit: '/ 30 jours', sub: 'Pour vos périodes de charrette', bullets: ['Conversions illimitées 30 jours', 'Jusqu’à 200 Mo par fichier', 'File prioritaire cloud', 'Garantie zéro risque'], cta: 'Pro Mensuel ($9.90)' },
    yearly: { badge: 'Économisez 79%', label: 'Pro Annuel', unit: '/ an', sub: '$2.08/mois facturé annuellement', bullets: ['Illimité 365 jours (200 Mo)', 'Toutes les futures versions SKP', 'Traitement VIP dédié', 'Rentabilisé en 2,5 mois'], cta: 'Pro Annuel ($24.90/an)' },
  },
  faqs: [
    { num: '01', q: 'Pourquoi SketchUp 2020 ou 2017 refuse-t-il un fichier 2025/2026 ?', a: 'Trimble a retiré l’option « Enregistrer sous une version antérieure » dès 2024 et utilise un conteneur sans version depuis 2021.' },
    { num: '02', q: 'Les matériaux, textures, scènes et calques sont-ils conservés ?', a: 'Oui. La conversion native SKP préserve géométrie, UV, groupes, composants, scènes et calques/balises.' },
    { num: '03', q: 'Cela fonctionne-t-il sur macOS ?', a: 'Oui. Contrairement au plugin Eneroth limité à Windows, Aoidos fonctionne directement dans votre navigateur sur Mac et Windows.' },
  ],
};

export const LOCALIZED_MARKETING: Record<Locale, LocalizedMarketingCopy> = {
  en: EN_COPY,
  zh: ZH_COPY,
  es: ES_COPY,
  pt: PT_COPY,
  id: ID_COPY,
  tr: TR_COPY,
  ja: JA_COPY,
  de: DE_COPY,
  ko: KO_COPY,
  fr: FR_COPY,
};
