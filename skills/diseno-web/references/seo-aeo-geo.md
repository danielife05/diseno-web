# SEO, AEO y GEO: que la página se encuentre, se responda y se cite

Una web inmersiva que nadie encuentra no cumplió su objetivo. Esta referencia dice **qué es cada cosa, qué está respaldado por documentación oficial o por medición, qué es solo práctica y qué es humo**, y qué se hace en una página con escenas fijadas, scroll horizontal y animación.

**Nada de esto garantiza posicionamiento ni citas.** Google dice que cumplir los requisitos no asegura rastreo, indexación ni posición, y ninguna fuente seria promete citas de una IA. La skill mide lo que se puede medir y dice lo que no.

Evidencia: [SÓLIDA] documentación oficial vigente o dos fuentes independientes; [MIXTA] guía de un proveedor, preprint o fuente leída solo en resumen; [PRACTICANTE] criterio de un profesional sin medición; [INFERIDO] deducido por esta skill, sin comprobar. Consultado el 18-12-2026. Las páginas de Google no muestran fecha: las fechas vienen de su registro oficial de cambios, y donde no hay, se dice.

## Las tres siglas en breve

| | Qué busca | Quién decide | Garantía |
|---|---|---|---|
| **SEO** | Aparecer y subir en los resultados de un buscador | Los sistemas de ranking del buscador | Ninguna |
| **AEO** | Que el buscador muestre **una respuesta directa** tomada de tu contenido (fragmentos destacados, «También preguntan», paneles, respuestas de voz y funciones de IA) | El buscador, automáticamente | Ninguna: no hay opt-in ni marcado especial |
| **GEO** | Que los **modelos de IA** (ChatGPT con búsqueda, Perplexity, Claude, Gemini, Copilot) citen o mencionen tu contenido en sus respuestas | El motor generativo | Ninguna; la evidencia es débil |

Google dice que optimizar para sus funciones de IA generativa «sigue siendo SEO» y que conviene evaluar con cuidado los consejos de AEO o GEO de terceros. [SÓLIDA] (guía de Google, 15-05-2026; Google tiene interés propio) Los datos de ChatGPT apuntan en la misma dirección: solo cita páginas que su propia búsqueda recuperó antes, así que el posicionamiento clásico sigue contando. [MIXTA]

## SEO — posicionarse en el buscador

**Respaldado por documentación oficial.** [SÓLIDA]
- **Contenido útil hecho para personas**; la confianza es lo más importante de E-E-A-T. Se deja claro quién lo hizo, cómo y por qué. No hay un número de palabras preferido. Cambiar fechas para aparentar frescura es una señal de alerta.
- **Title** único y descriptivo, sin límite fijo (se trunca por ancho; Google puede reescribirlo). **Meta description** corta y única; Google la usa solo a veces.
- **Enlaces:** solo se rastrean los `<a href>`. Toda página importante necesita al menos un enlace interno. Los `onclick`, los `span` y los `javascript:` no sirven.
- **Canonical** en el `<head>`, con URL absoluta y autorreferente; si se inyecta con JS, debe coincidir con el del HTML original.
- **robots.txt** no oculta páginas del índice (para eso está `noindex`); no se bloquean los recursos que Google necesita para entender la página. El **sitemap** es opcional.
- **Idiomas:** `hreflang` recíproco, con la propia página y `x-default`; **`es-419` no está soportado**: se usa `es`, `es-EC`, `es-MX`… Google no detecta el idioma por `hreflang` ni por `lang`.
- **Imágenes** en `<img>` (Google no indexa fondos de CSS), con `alt`; WebP y AVIF están admitidos, con un `src` de respaldo.
- **Core Web Vitals** (percentil 75): LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (web.dev, 31-10-2024; sin cambios anunciados en 2025-26). Los sistemas de ranking los usan, pero Google dice que no hay una «señal única» de experiencia de página y que un buen puntaje no garantiza posición.
- **Móvil primero:** el móvil debe tener el mismo contenido, los mismos datos estructurados y los mismos title y description. Los acordeones y pestañas valen si el contenido está en el HTML.
- **JavaScript:** Google rastrea, luego renderiza con Chromium sin interfaz y luego indexa; solo renderiza las páginas con respuesta 200; un `noindex` puesto por JS tiene comportamiento no definido (cambio del 15-12-2025); se usa la History API, no `#/ruta`; recomienda renderizado en el servidor o prerenderizado. El *dynamic rendering* es «un parche, no una solución a largo plazo». **Google no hace scroll ni clics en la página.**

**Práctica de profesionales** [PRACTICANTE]: no se verificó con fuente. La longitud de ~60 caracteres para el title es una heurística: Google dice que no hay límite.

**Mitos** [SÓLIDA]: las meta keywords, la densidad de palabras clave (repetir de forma forzada es spam), un conteo de palabras ideal, el orden de los encabezados, las palabras clave en el dominio y la «penalización» por contenido duplicado. E-E-A-T no es un factor de ranking directo, según Google.

**En una web inmersiva.**
1. **Todo el texto real está en el HTML inicial o en el renderizado del servidor**, dentro de `<section>`, `<h1>`/`<h2>` y `<p>`; la animación solo cambia el estilo, no el DOM. [INFERIDO] (a partir de las reglas anteriores)
2. Con ScrollTrigger u otra librería, el contenido existe en el DOM **sin necesitar scroll**: nada de `display: none` ni de montar el nodo solo al entrar en pantalla. [INFERIDO]
3. Carga diferida con `loading="lazy"` o `IntersectionObserver`, nunca con eventos de clic o scroll; **nunca diferir lo que se ve al inicio ni el LCP**. [SÓLIDA]
4. El scroll por secciones o infinito necesita URL únicas, enlazadas entre sí y con la History API. La navegación son `<a href>` a páginas reales: las anclas `#` no son páginas indexables. [SÓLIDA]
5. **Las escenas fijadas y el scroll horizontal no tienen guía oficial.** Regla de esta skill: el contenido se lee en orden lógico en el DOM aunque se vea en horizontal. [INFERIDO]
6. El texto fuera de pantalla con CSS, con opacidad 0 o de tamaño 0 es «texto oculto» si se hace para manipular; las pestañas y acordeones no lo son. La animación de revelado no aparece en los ejemplos de spam, pero tampoco se menciona. [SÓLIDA] / [INFERIDO]
7. Se miden CLS e INP **con las animaciones activas**; solo `transform` y `opacity`, con el espacio reservado. [INFERIDO]
8. Los datos estructurados deben coincidir con el texto visible. [SÓLIDA]

## AEO — que Google muestre tu respuesta

**Qué NO es.** No es `llms.txt`, ni trocear el contenido en fragmentos mínimos, ni reescribirlo «para IA», ni conseguir menciones inauténticas, ni obsesionarse con los datos estructurados: Google lo lista como mitos. [SÓLIDA]

**Respaldado por documentación oficial.** [SÓLIDA]
- **Fragmentos destacados:** los elige Google automáticamente; no hay opt-in ni marcado especial.
- **AI Overviews y AI Mode:** la página debe estar indexada y poder mostrarse con *snippet*. No hace falta ningún dato estructurado ni esquema especial. La página «AI features and your website» se fusionó el 02-12-2026 con la guía de optimización para IA generativa: se cita solo la guía (comprobado el 28-12-2026).
- **Controles:** `nosnippet`, `data-nosnippet`, `max-snippet`, `noindex`, y un control de IA generativa de Search en Search Console. Google-Extended no afecta a Search.
- **FAQPage:** **retirado.** Según el registro de cambios de Google, dejó de mostrarse el 07-05-2026 y su documentación se retiró el 15-06-2026 (lo confirman dos medios independientes; comprobado el 28-12-2026). **HowTo** se quitó el 14-09-2023 (antigua, pero sigue siendo el estado). Ya no se agregan esos tipos «para ganar espacio».
- **Datos estructurados que sí siguen:** Organization, LocalBusiness, Product, Article, BreadcrumbList, WebSite, Review snippet, Video, Image metadata, Event, Job posting, Software app y Q&A (solo foros y educación). En JSON-LD, y describiendo lo que el usuario ve. `WebSite` con `name` y `url` en la home para el nombre del sitio (el Rich Results Test no lo valida: se usa el Schema Markup Validator).
- **Reseñas:** las páginas de LocalBusiness u Organization que se reseñan a sí mismas no son elegibles para estrellas; las reseñas deben ser visibles, genuinas y de usuarios.
- **Speakable:** en beta, solo EE. UU., en inglés y para noticias: no sirve para un negocio en español.
- **Medición:** Search Console tiene un informe de rendimiento de IA generativa (solo impresiones, por página, país, dispositivo y fecha).

**Práctica y guía de proveedor.** «Respuesta primero» (una definición de una o dos líneas antes del detalle): Google no la exige (dice que no hay que trocear), Microsoft la recomienda junto a encabezados claros, preguntas y respuestas, listas y tablas (09-12-2026), sin medición. Contradicción abierta: nadie midió quién tiene razón. La skill la adopta porque es compatible con ambas y no daña al lector. [MIXTA] / [INFERIDO]

**En una web inmersiva.**
- Cada pregunta real del cliente tiene su sección con un `<h2>` o `<h3>` y una respuesta breve y directa en HTML visible. [INFERIDO]
- Tablas y listas **reales** en HTML, no en imágenes ni en canvas: Microsoft insiste en no dejar hechos clave solo en imágenes o PDF. [MIXTA]
- `Organization` o `LocalBusiness`, `BreadcrumbList` y `WebSite` en JSON-LD coherentes con el texto visible; `Product` o `Article` solo si hay producto o artículo real; **no se marcan reseñas propias**. Precios, horarios y disponibilidad al día. [SÓLIDA]

## GEO — que los modelos de IA te citen

**Lo respaldado por evidencia es poco y con límites; el resto es práctica de profesionales o especulación.** Se separa abajo en ese orden.

**Evidencia medida, con sus límites.**
- **Aggarwal et al., «GEO» (KDD 2024):** con GPT-3.5, 10 000 consultas y datos de 2023 (motores antiguos), la mejora relativa de visibilidad, leída en la Tabla 1 de la versión v3 de arXiv y calculada sobre la base de 19,3, fue: citas textuales **+41 %**, estadísticas **+31 %**, fluidez **+28 %**, citar fuentes **+27 %** y **relleno de palabras clave (*keyword stuffing*) −8 %**; en Perplexity (200 muestras), ~+22 % con citas textuales. El propio estudio declara que no mide efecto en el ranking y que el benchmark envejece. [MIXTA] (comprobado el 28-12-2026; válidas solo «en ese laboratorio»)
- **No hay consenso causal.** Una revisión de 45 estudios (preprint de un autor, julio de 2026) concluye que ninguna táctica tiene un efecto causal estable entre plataformas. Otro preprint (LIVE-GEO, 31-10-2026) probó 80 marcas ficticias y halló ganancias desiguales; **añadir estadísticas produjo cifras no fieles en las 80 descripciones**. [MIXTA] (preprints, sin revisión por pares)
- **Qué páginas se citan** (Chen y Koudas, preprint, 10-10-2026; 158 099 respuestas y 468 037 citas de ChatGPT): toda página citada fue antes recuperada por su búsqueda; qué recupera la búsqueda explica el 32 % de la variación y las propiedades de la página solo el 2,8 %. Dentro de un mismo sitio, citan más las páginas cuyos títulos y párrafos coinciden en significado con la pregunta. FAQ y datos estructurados solo se asocian a citas entre sitios, no dentro de uno (es observacional). Otros preprints hallan que la IA favorece fuentes de terceros sobre los sitios de marca, y que vídeos y foros se citan menos. [MIXTA]

**Rastreadores y robots.txt** (documentación de cada empresa; consultada 18-12-2026, comprobado el 28-12-2026: ChatGPT-User y Perplexity-User pueden no respetar `robots.txt`, Claude-User sí; PerplexityBot es de búsqueda, no de entrenamiento). [SÓLIDA]

| Agente | Función | Qué hace robots.txt |
|---|---|---|
| OAI-SearchBot (OpenAI) | Búsqueda de ChatGPT | Bloquearlo te saca de las respuestas |
| GPTBot (OpenAI) | Entrenamiento | `Disallow` = «no usar para entrenar» |
| ChatGPT-User (OpenAI) | Acción de un usuario | Puede no respetarlo |
| ClaudeBot / Claude-SearchBot / Claude-User (Anthropic) | Entrenamiento / indexación para búsqueda / petición del usuario | Los respeta (según Anthropic) |
| PerplexityBot / Perplexity-User | Búsqueda (no entrena) / petición del usuario | El primero lo respeta; el segundo «generalmente ignora» |
| Applebot / Applebot-Extended | Siri y Spotlight / solo opt-out de entrenamiento | `Disallow` a Applebot-Extended = fuera del entrenamiento |
| Google-Extended | Token de robots.txt | **No verificado** qué controla en el texto de Google; fuentes secundarias dicen que cubre Gemini y no AI Overviews. Pendiente: no se vio escrito que Google-Extended no afecte a la búsqueda |

- **Bloquear el entrenamiento sin bloquear la búsqueda:** `Disallow` a GPTBot, ClaudeBot y Applebot-Extended, y permitir OAI-SearchBot, Claude-SearchBot, PerplexityBot y Applebot. La **decide la persona**, no un valor por defecto de la skill.
- **Lo que robots.txt NO controla:** las peticiones iniciadas por el usuario; el cumplimiento, que es voluntario (Cloudflare acusó a Perplexity de rastreo encubierto en 04-08-2025 y Perplexity lo disputó; solo resultado de búsqueda); y bloquear por IP, que Anthropic desaconseja.
- No se leyó la documentación de Bingbot ni de Meta-ExternalAgent, Bytespider o CCBot (solo la lista de Vercel): **no verificado**.

**¿Ejecutan JavaScript los rastreadores de IA?** Vercel midió en su red (17-12-2024, sin tamaño de muestra declarado) que **no renderizan** OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot, PerplexityBot, Meta-ExternalAgent, Bytespider ni CCBot: descargan los `.js` pero no los ejecutan; Gemini (vía Googlebot) y Applebot sí renderizan. Una prueba manual de Glenn Gabe (19-10-2026, pocas páginas) coincide: ChatGPT, Claude y Perplexity fallaron las tres pruebas, Gemini acertó las tres, y Copilot falló en una web con parallax y WebGL, donde solo vio el error. Un contraejemplo (searchVIU, oct-2025): Perplexity dio un precio insertado por JS, en una sola página. [MIXTA]
**Implicación directa para esta skill: una escena animada que inserta su texto con JavaScript puede quedar vacía para esos agentes.** El texto va en HTML estático o del servidor, y se prueba con JavaScript desactivado y con `curl`.

**`llms.txt`.** Lo propuso Jeremy Howard el 03-09-2024; su página no nombra ningún motor que lo consuma. Google (Mueller, 17-06-2025: «ningún sistema de IA lo usa»; guía de 15-05-2026: no hace falta y Google Search lo ignora). SE Ranking (~300 000 dominios): 10 % lo tiene y no hay correlación con citas. Ahrefs (137 210 dominios): el 97 % de esos archivos no recibió ninguna petición en mayo de 2026. **Veredicto: no hay evidencia de que mejore las citas; es opcional, barato y no se promete nada.** [SÓLIDA] (Google) / [MIXTA] (estudios de proveedores)

**Humo o especulación** [SÓLIDA] / [MIXTA]: garantizar citas o prometer un porcentaje de mejora; `llms.txt` como palanca; keyword stuffing (medido como negativo); trocear el texto «para IA»; reseñas o menciones fabricadas; **inventar estadísticas** (LIVE-GEO las marcó como no fieles); servir contenido distinto a bots y a personas (Microsoft lo desaconseja); y «la posición dentro de una respuesta de IA» como métrica.

**Cómo medir (confianza baja a media).**
- **Search Console**, informe de IA generativa (anunciado el 03-06-2026): solo impresiones; no está claro si separa AI Overviews de AI Mode. [SÓLIDA]
- **Analítica:** referencias de `chatgpt.com` y `utm_source=chatgpt.com`. En oct-2026 el UTM y el referrer desaparecieron unos días y ese tráfico cayó en «directo» (reportado como bug y corregido, sin declaración de OpenAI): es un subconteo. [MIXTA]
- **Registros del servidor:** muestran quién descargó una página, no si la citó.
- **Pruebas manuales:** SparkToro (28-01-2026; ~600 voluntarios, 2 961 ejecuciones; no revisado por pares y con conflicto de interés del coautor) halló que repetir la misma lista es muy improbable (menos de 1 en 100) y repetir el orden, menos de 1 en 1 000: se mide el **porcentaje de aparición en muchas ejecuciones, no la posición**. [MIXTA]

## Qué hacer en una web (por esfuerzo y evidencia)

1. **Texto real en HTML del servidor o estático**, legible sin JavaScript, **incluido el texto de las escenas animadas**. (Lo que más pesa: SEO, AEO y GEO coinciden.)
2. Páginas indexables: sin `noindex` ni `nosnippet` no deseados, con respuesta 200 y, aunque es opcional, un sitemap; **no bloquear los bots de búsqueda**; decidir aparte los de entrenamiento; no bloquear los recursos de renderizado.
3. Definir la entidad (quién o qué es el negocio) en 1 o 2 frases autónomas al inicio; títulos y párrafos que respondan preguntas reales de clientes, con la ciudad o el país y las palabras clave **de forma natural**, sin repetirlas a la fuerza.
4. Encabezados descriptivos; listas o tablas solo donde el contenido las pida.
5. **Solo hechos verificables, con su fuente, autor y fecha visibles. Nunca cifras, reseñas ni citas inventadas.**
6. JSON-LD coherente con el texto visible (Organization o LocalBusiness, BreadcrumbList, WebSite; Article o Person si existen). Barato y sin promesa.
7. Presencia en terceros (prensa, directorios, reseñas reales) fuera de la web. [MIXTA]
8. `llms.txt`: último y opcional.
9. **Negocio pequeño en español:** un solo perfil de negocio de Google verificado, nombre igual al rótulo real, dirección real (sin apartado postal ni oficina virtual), reseñas pedidas sin pagos ni filtro de clientes contentos, y los mismos nombre, dirección y teléfono que el sitio. Que la consistencia de esos datos sea un factor de ranking: **no verificado en fuente oficial**. `lang="es"`, y `hreflang` `es`/`en` con `x-default` si hay versión en inglés. [MIXTA] (ayuda de Google Business Profile, leída solo en resultado de búsqueda)

**Comprobación** (se anota el resultado, no la impresión): `curl -s URL` o `view-source:` muestran el texto clave en el HTML crudo · Search Console, Inspección de URL, «Ver página rastreada» muestra todo el contenido · Lighthouse o PageSpeed Insights (LCP, INP y CLS en móvil) · Rich Results Test y Schema Markup Validator para el JSON-LD · `document.querySelectorAll('a[href]')` en la consola para los enlaces · la página abierta con JavaScript desactivado.

## Lo que no está probado ni verificado

- Una guía oficial para escenas fijadas, scroll horizontal o contenido revelado por animación: no existe; todo lo de esas escenas es [INFERIDO]. Lo recomendado es un test propio con la Inspección de URL sobre una página de prueba.
- Respuestas de voz más allá de Speakable; la consistencia de nombre, dirección y teléfono como factor de ranking.
- Un estudio revisado por pares posterior al de Aggarwal que mida GEO en motores reales; la documentación de Bingbot; qué controla Google-Extended en el texto de Google.
- Las guías de Bing y de Microsoft se leyeron en resumen, no en su texto íntegro.
- Las fuentes de 2026 las leyó un agente con una herramienta que devuelve extractos: antes de apoyar una decisión importante en una cifra, se abre la fuente.

## Fuentes
- Google Search Central — registro de cambios (FAQ, HowTo, JavaScript): https://developers.google.com/search/updates
- Google — guía de IA generativa y de optimización (15-05-2026): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google — informes de rendimiento de IA generativa (03-06-2026): https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports
- Google — galería de datos estructurados y JSON-LD: https://developers.google.com/search/docs/appearance/structured-data/search-gallery · https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Google — SEO de JavaScript, lazy-loading, enlaces rastreables y dynamic rendering: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics · https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading · https://developers.google.com/search/docs/crawling-indexing/links-crawlable · https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering
- Google — guía de inicio SEO, contenido útil, políticas de spam, hreflang, canonical y robots.txt: https://developers.google.com/search/docs/fundamentals/seo-starter-guide · https://developers.google.com/search/docs/fundamentals/creating-helpful-content · https://developers.google.com/search/docs/essentials/spam-policies · https://developers.google.com/search/docs/specialty/international/localized-versions · https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls · https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Google — indexación móvil primero y rastreadores comunes: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing · https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers
- web.dev — Core Web Vitals (31-10-2024): https://web.dev/articles/vitals
- Microsoft Advertising — optimizar para respuestas de IA (08-10-2025) y GEO en 2026 (09-12-2026): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers · https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works
- Bing — informe de rendimiento de IA (10-02-2026): https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- Aggarwal et al. — «GEO: Generative Engine Optimization» (2023; KDD 2024): https://arxiv.org/abs/2311.09735
- Documentación de rastreadores: https://developers.openai.com/api/docs/bots · https://support.claude.com/en/articles/8896518-robots-txt-controls · https://docs.perplexity.ai/guides/bots · https://support.apple.com/en-us/119829
- Vercel — «The rise of the AI crawler» (17-12-2024): https://vercel.com/blog/the-rise-of-the-ai-crawler
- Glenn Gabe — ¿pueden renderizar JavaScript las plataformas de búsqueda con IA? (19-10-2026): https://www.gsqi.com/marketing-blog/can-ai-search-platforms-render-javascript/
- llms.txt — propuesta (03-09-2024), estudio de Ahrefs (15-06-2026) y dichos de Google (17-06-2025): https://llmstxt.org/ · https://ahrefs.com/blog/llmstxt-study/ · https://www.seroundtable.com/google-llms-txt-39607.html
- SparkToro — consistencia de las IA al recomendar marcas (28-01-2026): https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/
- Confirmaciones de la retirada de FAQ: https://www.seroundtable.com/google-drops-faq-rich-results-41298.html · https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957 (este responde 403 a consultas automáticas)
- Preprints citados (sin revisión por pares): https://arxiv.org/abs/2509.08919 · https://arxiv.org/abs/2610.15033 · https://arxiv.org/abs/2611.01126 · https://arxiv.org/abs/2607.14035
- Cloudflare — rastreo encubierto atribuido a Perplexity (04-08-2025): https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/
- searchVIU y SE Ranking — rastreadores de IA y `llms.txt`; SERoundtable — falla de UTM de ChatGPT (14-10-2026): https://www.searchviu.com/en/ai-crawlers-javascript-rendering/ · https://seranking.com/blog/llms-txt/ · https://www.seroundtable.com/utm-parameters-missing-chatgpt-42299.html
- Google Business Profile — ayuda (leída solo en resultado de búsqueda): https://support.google.com/business/answer/3038177
