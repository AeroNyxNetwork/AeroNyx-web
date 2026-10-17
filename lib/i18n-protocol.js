/**
 * ============================================
 * File: lib/i18n-protocol.js
 * ============================================
 * [GEO 2026-10-10 by Claude] Copy for /protocol, the page that says in one place
 * what the AeroNyx protocol is, what is built, who can see what today, and where
 * the limits are. It exists so that people and answer engines have ONE accurate,
 * citable description instead of reconstructing it from marketing pages.
 *
 * Every claim here was checked against the node source (github.com/AeroNyxNetwork/
 * AeroNyx) or the owner-approved docs article "AeroNyx: Encrypted Chat, VPN, AI and
 * Open-Source Nodes" (2026-10-09). Rules that must survive edits:
 *   - AeroNyx operates every production node today; say so.
 *   - Nyxi conversations are not end-to-end encrypted; never call them E2E. The owner does
 *     not want the words "stored in plaintext" on the site (10-10), so say "not E2E" instead.
 *   - The VPN is a single-node tunnel; that node sees destinations.
 *   - Onion routing is two hops and opt-in for messages; never "default".
 *   - TEE verification inside the app is in development; never "you can verify".
 *   - The node software and protocol design are AGPL-3.0; the app is closed source.
 *   - Say TEE / confidential compute, not a vendor name.
 *
 * Strings avoid straight apostrophes on purpose (they are single-quoted).
 * Merge: mergeLocaleCopy deep-merges each locale over English.
 *
 * Last Modified: v1.0 - [GEO 2026-10-10 by Claude] Initial seven-locale copy.
 * ============================================
 */

import { mergeLocaleCopy } from './i18n-nightglass';

export const PROTOCOL_LAST_REVIEWED = '2026-10-17';

const en = {
  nav: { label: 'How the protocol works', detail: 'What is built, who sees what, the limits' },
  seo: {
    title: 'AeroNyx Protocol — how it works, and who can see what',
    description:
      'How AeroNyx works: sealed envelopes, blind relays, optional two-hop onion routing and signed node discovery, plus a plain account of what AeroNyx and its nodes can and cannot see today. Node software is open source (AGPL-3.0).',
  },
  hero: {
    eyebrow: 'The protocol',
    title: 'Blind relays, stated plainly.',
    lead:
      'AeroNyx is a privacy network whose relays are blind by design: nodes carry sealed data and cannot read it. This page says what that means, what is built, who can see what today, and where the limits are.',
    facts: [
      { label: 'Status', value: 'v0.1, early network' },
      { label: 'Node software and protocol design', value: 'Open source, AGPL-3.0' },
      { label: 'The app', value: 'Closed source' },
      { label: 'Last reviewed', value: '2026-10-17' },
    ],
  },
  built: {
    eyebrow: 'What is built',
    title: 'Nine mechanisms, and where each one stands.',
    description: 'Every one carries a status. "In the app" means people can use it in the app today. The rest is said as it is.',
    statusLabels: { inapp: 'In the app', optin: 'Opt-in', node: 'In the node software', dev: 'In development' },
    sourceLabel: 'Source',
    items: [
      { name: 'Sealed envelopes', status: 'inapp', body: 'Messages, groups and attachments are encrypted on your device before they are sent. A relay handles an envelope and its size, not what is inside.' },
      { name: 'Blind relay', status: 'inapp', body: 'A relay node forwards sealed envelopes and holds no user keys, so it cannot read what it carries. The node side of this can be read in the open-source repository.' },
      { name: 'Layered onion routing', status: 'optin', body: 'A message can be wrapped in one encryption layer per hop (X25519, HKDF-SHA256, XChaCha20-Poly1305) over two hops. The first node sees your network address but not who the message is for. The last node sees the sender and recipient keys but not your network address, so no single node links the two, and it hands the message to the inbox of the receiver. Relay keys rotate every 24 hours and live in memory only. In the app this is a setting for messages, and it is off by default.' },
      { name: 'Signed node discovery', status: 'node', body: 'Nodes publish Ed25519-signed descriptors that peers verify before treating a node as live. Today the production node directory is run by AeroNyx.' },
      { name: 'Identity-bound TLS', status: 'node', body: 'A node proves its own HTTPS endpoint with its node identity key, without a domain name or a certificate authority: its TLS certificate carries a signature by the node identity over the certificate key. Nodes use it between each other, and production nodes serve it today. Support in the app is in development.' },
      { name: 'Blind admission', status: 'node', body: 'Admission tokens use RFC 9474 blind signatures from a separate, isolated issuer process, so the issuer cannot link a token to the person it was issued to. Implemented in the reference node.' },
      { name: 'VPN tunnel', status: 'inapp', body: 'An encrypted UDP tunnel to one AeroNyx node. As with any VPN, that node sees where your traffic is going, though not what is inside encrypted connections.' },
      { name: 'Confidential-compute AI (Nyxi)', status: 'inapp', body: 'Nyxi answers are produced on confidential-compute (TEE) hardware. Letting the app verify that hardware attestation itself is in development, so for now this is not something you can check on your own.' },
      { name: 'Node-blind memory (MemChain)', status: 'node', body: 'Nodes store device-encrypted records and keyed blind indexes, and search happens on your device. Implemented in the node software; not enabled in the app by default.' },
    ],
  },
  see: {
    eyebrow: 'Who sees what',
    title: 'What each part can see, today.',
    description: 'This matches our documentation. Where a part sees more than you might hope, it says so.',
    canSee: 'Can see',
    cannotSee: 'Cannot see',
    rows: [
      { surface: 'Your device', canSee: 'Your messages in the clear, and your keys, which never leave it', cannotSee: 'Nothing: it is the one place the keys live' },
      { surface: 'A relay node', canSee: 'A sealed envelope, its size, and where to pass it next', cannotSee: 'Message or attachment contents' },
      { surface: 'The AeroNyx backend', canSee: 'Chat metadata (sender and recipient keys, timestamps, IP addresses), contacts and groups, and your Nyxi conversations (not end-to-end encrypted)', cannotSee: 'Message and attachment contents, call audio and video, wallet private keys' },
      { surface: 'A VPN node', canSee: 'Where your traffic is going, which key connected, when and how much', cannotSee: 'The contents of encrypted connections' },
    ],
  },
  central: {
    eyebrow: 'Honest status',
    title: 'Run centrally today. Built to be run by anyone.',
    body:
      'AeroNyx operates every production node today, and runs the chat relay, attachment storage, push notifications, calls, AI backend, accounts and node directory. No independent operators run production nodes yet. The node software is open source so that can change, and the decentralized paths are being built beside the central ones, not instead of them.',
  },
  limits: {
    eyebrow: 'The limits',
    title: 'What this does not claim.',
    description: 'A privacy network is not magic. Nothing here makes unlawful activity lawful; you remain responsible for the law where you are.',
    items: [
      { title: 'A small network', body: 'Onion routing is two hops, not three, it is opt-in, and the network is small, so the anonymity set is small. It reduces who can see what; it is not strong anonymity.' },
      { title: 'Not built for a global observer', body: 'The relay layer is designed against honest-but-curious operators, not against someone watching the whole network at once. Constant-length packets and mixing are future work.' },
      { title: 'No formal proof', body: 'The protocol has no formal security proof, and it does not hide metadata a network must see, such as that a connection happens, and its size and timing.' },
    ],
  },
  open: {
    eyebrow: 'Open source',
    title: 'Read it, run it.',
    body:
      'The node software, the cryptography and the protocol design documents are published under AGPL-3.0. The app (iOS, Android, macOS, Windows) is closed source, so what the app does on your device is something you have to trust; the node-side guarantees can be checked without it.',
    links: [
      { label: 'Node software and protocol on GitHub' },
      { label: 'Protocol design documents' },
      { label: 'Documentation' },
      { label: 'Report a vulnerability: hi@aeronyx.network' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Straight answers.',
    items: [
      { q: 'What is the AeroNyx protocol?', a: 'It is the set of rules AeroNyx apps and nodes use to move sealed messages, carry VPN traffic and discover nodes: sealed envelopes, blind relays, optional two-hop onion routing and signed node descriptors. The node implementation is open source under AGPL-3.0.' },
      { q: 'Can AeroNyx read my messages?', a: 'No. Message and attachment contents and call audio are encrypted on your device. AeroNyx can see metadata such as sender and recipient keys, timestamps and IP addresses, and it stores your contacts and groups.' },
      { q: 'Are my Nyxi AI conversations end-to-end encrypted?', a: 'No. Nyxi conversations are not end-to-end encrypted. Answers are produced on confidential-compute hardware, and verifying that hardware from inside the app is in development.' },
      { q: 'Does the VPN hide where I go from AeroNyx?', a: 'No. The VPN is an encrypted tunnel to one AeroNyx node, which sees the destinations of your traffic, as any VPN node does. Websites see the address of the node instead of yours.' },
      { q: 'Who runs the nodes?', a: 'AeroNyx operates every production node today. Anyone can run one with the open-source node software, but no independent operators run production nodes yet.' },
      { q: 'How is AeroNyx different from Tor, Nym or Signal?', a: 'AeroNyx puts messaging, a VPN, an AI assistant and a wallet in one app. Tor and Nym are mature, independently run anonymity networks with far larger anonymity sets, and Signal is a mature end-to-end encrypted messenger. AeroNyx is an early network (v0.1) and does not claim stronger anonymity than them.' },
      { q: 'Is AeroNyx the same as Nyx VPN, NymVPN or Aeonix Network?', a: 'No. AeroNyx (aeronyx.network) is a different product from Nyx VPN, NymVPN, Aeonix Network and the drone-delivery company AERONYX.' },
    ],
  },
  reviewedLabel: 'Last reviewed',
};

const ru = {
  nav: { label: 'Как устроен протокол', detail: 'Что построено, кто что видит, границы' },
  seo: {
    title: 'Протокол AeroNyx — как он работает и кто что видит',
    description:
      'Как устроен AeroNyx: запечатанные конверты, слепые ретрансляторы, необязательная луковая маршрутизация в два хопа и подписанное обнаружение узлов, а также прямой ответ, что AeroNyx и его узлы видят и не видят сегодня. ПО узлов — с открытым кодом (AGPL-3.0).',
  },
  hero: {
    eyebrow: 'Протокол',
    title: 'Слепые ретрансляторы — без прикрас.',
    lead:
      'AeroNyx — сеть приватности, в которой ретрансляторы слепы по замыслу: узлы передают запечатанные данные и не могут их прочитать. Здесь сказано, что это значит, что уже построено, кто что видит сегодня и где границы.',
    facts: [
      { label: 'Статус', value: 'v0.1, ранняя сеть' },
      { label: 'ПО узлов и дизайн протокола', value: 'Открытый код, AGPL-3.0' },
      { label: 'Приложение', value: 'Закрытый код' },
      { label: 'Проверено', value: '2026-10-17' },
    ],
  },
  built: {
    eyebrow: 'Что построено',
    title: 'Девять механизмов и состояние каждого.',
    description: 'У каждого есть статус. «В приложении» — значит, им можно пользоваться в приложении уже сегодня. Остальное названо как есть.',
    statusLabels: { inapp: 'В приложении', optin: 'По желанию', node: 'В ПО узла', dev: 'В разработке' },
    sourceLabel: 'Исходный код',
    items: [
      { name: 'Запечатанные конверты', status: 'inapp', body: 'Сообщения, группы и вложения шифруются на вашем устройстве до отправки. Ретранслятор работает с конвертом и его размером, а не с содержимым.' },
      { name: 'Слепой ретранслятор', status: 'inapp', body: 'Узел-ретранслятор пересылает запечатанные конверты и не хранит ключей пользователей, поэтому не может прочитать то, что передаёт. Сторону узла можно прочитать в открытом репозитории.' },
      { name: 'Слоистая луковая маршрутизация', status: 'optin', body: 'Сообщение можно обернуть в один слой шифрования на каждый хоп (X25519, HKDF-SHA256, XChaCha20-Poly1305) на двух хопах. Первый узел видит ваш сетевой адрес, но не знает, кому адресовано сообщение. Последний узел видит ключи отправителя и получателя, но не ваш сетевой адрес, поэтому ни один узел не связывает одно с другим; он передаёт сообщение во входящие получателя. Ключи ретрансляторов меняются каждые 24 часа и хранятся только в памяти. В приложении это настройка для сообщений, по умолчанию выключена.' },
      { name: 'Подписанное обнаружение узлов', status: 'node', body: 'Узлы публикуют дескрипторы, подписанные Ed25519, и другие участники проверяют их, прежде чем считать узел живым. Сегодня рабочий каталог узлов ведёт AeroNyx.' },
      { name: 'TLS, привязанный к идентичности узла', status: 'node', body: 'Узел подтверждает свой HTTPS-эндпоинт собственным ключом идентичности, без доменного имени и удостоверяющего центра: его TLS-сертификат несёт подпись идентичности узла над ключом сертификата. Узлы используют это друг с другом, а рабочие узлы поддерживают его уже сегодня. Поддержка в приложении в разработке.' },
      { name: 'Слепой допуск', status: 'node', body: 'Токены допуска используют слепые подписи RFC 9474 от отдельного изолированного процесса-эмитента, поэтому он не может связать токен с тем, кому его выдал. Реализовано в эталонном узле.' },
      { name: 'VPN-туннель', status: 'inapp', body: 'Зашифрованный UDP-туннель до одного узла AeroNyx. Как и в любом VPN, этот узел видит, куда идёт ваш трафик, но не содержимое зашифрованных соединений.' },
      { name: 'ИИ в конфиденциальных вычислениях (Nyxi)', status: 'inapp', body: 'Ответы Nyxi создаются на оборудовании конфиденциальных вычислений (TEE). Проверка аттестации этого оборудования самим приложением ещё в разработке, поэтому пока вы не можете проверить это сами.' },
      { name: 'Память, слепая для узлов (MemChain)', status: 'node', body: 'Узлы хранят зашифрованные на устройстве записи и ключевые слепые индексы, а поиск идёт на вашем устройстве. Реализовано в ПО узла; в приложении по умолчанию не включено.' },
    ],
  },
  see: {
    eyebrow: 'Кто что видит',
    title: 'Что видит каждая часть сегодня.',
    description: 'Это совпадает с нашей документацией. Где часть видит больше, чем хотелось бы, так и сказано.',
    canSee: 'Видит',
    cannotSee: 'Не видит',
    rows: [
      { surface: 'Ваше устройство', canSee: 'Ваши сообщения открытым текстом и ваши ключи, которые его никогда не покидают', cannotSee: 'Ничего: это единственное место, где живут ключи' },
      { surface: 'Узел-ретранслятор', canSee: 'Запечатанный конверт, его размер и следующую остановку', cannotSee: 'Содержимое сообщений и вложений' },
      { surface: 'Бэкенд AeroNyx', canSee: 'Метаданные чата (ключи отправителя и получателя, время, IP-адреса), контакты и группы, а также ваши разговоры с Nyxi (они не защищены сквозным шифрованием)', cannotSee: 'Содержимое сообщений и вложений, аудио и видео звонков, приватные ключи кошелька' },
      { surface: 'VPN-узел', canSee: 'Куда идёт ваш трафик, какой ключ подключился, когда и сколько', cannotSee: 'Содержимое зашифрованных соединений' },
    ],
  },
  central: {
    eyebrow: 'Честный статус',
    title: 'Сегодня управляется централизованно. Построено, чтобы его мог держать любой.',
    body:
      'AeroNyx сегодня держит все рабочие узлы, а также ретранслятор чата, хранилище вложений, push-уведомления, звонки, ИИ-бэкенд, аккаунты и каталог узлов. Независимые операторы рабочих узлов пока не работают. ПО узла открыто, чтобы это могло измениться, а децентрализованные пути строятся рядом с центральными, а не вместо них.',
  },
  limits: {
    eyebrow: 'Границы',
    title: 'Чего это не обещает.',
    description: 'Сеть приватности — не волшебство. Ничто здесь не делает законным то, что им не было; вы отвечаете за закон там, где находитесь.',
    items: [
      { title: 'Небольшая сеть', body: 'Луковая маршрутизация — два хопа, а не три, она включается по желанию, а сеть невелика, поэтому анонимное множество мало. Она сокращает круг тех, кто что-то видит, но это не сильная анонимность.' },
      { title: 'Не рассчитано на глобального наблюдателя', body: 'Слой ретрансляции рассчитан на добросовестно-любопытных операторов, а не на того, кто видит всю сеть сразу. Пакеты постоянной длины и перемешивание — задача на будущее.' },
      { title: 'Нет формального доказательства', body: 'У протокола нет формального доказательства безопасности, и он не скрывает метаданные, которые сеть обязана видеть: сам факт соединения, его размер и время.' },
    ],
  },
  open: {
    eyebrow: 'Открытый код',
    title: 'Читайте и запускайте.',
    body:
      'ПО узла, криптография и документы по дизайну протокола опубликованы под AGPL-3.0. Приложение (iOS, Android, macOS, Windows) имеет закрытый код, поэтому то, что оно делает на вашем устройстве, приходится принимать на доверие; гарантии на стороне узла можно проверить и без него.',
    links: [
      { label: 'ПО узла и протокол на GitHub' },
      { label: 'Документы по дизайну протокола' },
      { label: 'Документация' },
      { label: 'Сообщить об уязвимости: hi@aeronyx.network' },
    ],
  },
  faq: {
    eyebrow: 'Вопросы',
    title: 'Прямые ответы.',
    items: [
      { q: 'Что такое протокол AeroNyx?', a: 'Это набор правил, по которым приложения и узлы AeroNyx передают запечатанные сообщения, несут VPN-трафик и находят узлы: запечатанные конверты, слепые ретрансляторы, необязательная луковая маршрутизация в два хопа и подписанные дескрипторы узлов. Реализация узла открыта под AGPL-3.0.' },
      { q: 'Может ли AeroNyx читать мои сообщения?', a: 'Нет. Содержимое сообщений и вложений и звук звонков шифруются на вашем устройстве. AeroNyx видит метаданные — ключи отправителя и получателя, время, IP-адреса — и хранит ваши контакты и группы.' },
      { q: 'Разговоры с ИИ Nyxi защищены сквозным шифрованием?', a: 'Нет. Разговоры с Nyxi не защищены сквозным шифрованием. Ответы создаются на оборудовании конфиденциальных вычислений, а проверка этого оборудования изнутри приложения в разработке.' },
      { q: 'Скрывает ли VPN от AeroNyx, куда я хожу?', a: 'Нет. VPN — это зашифрованный туннель до одного узла AeroNyx, и он видит назначения вашего трафика, как любой VPN-узел. Сайты видят адрес узла вместо вашего.' },
      { q: 'Кто держит узлы?', a: 'Сегодня AeroNyx держит все рабочие узлы. Любой может запустить свой с открытым ПО узла, но независимых операторов рабочих узлов пока нет.' },
      { q: 'Чем AeroNyx отличается от Tor, Nym и Signal?', a: 'AeroNyx объединяет мессенджер, VPN, ИИ-ассистента и кошелёк в одном приложении. Tor и Nym — зрелые сети анонимности с независимыми операторами и гораздо большим анонимным множеством, а Signal — зрелый мессенджер со сквозным шифрованием. AeroNyx — ранняя сеть (v0.1) и не утверждает, что анонимнее их.' },
      { q: 'AeroNyx — это то же, что Nyx VPN, NymVPN или Aeonix Network?', a: 'Нет. AeroNyx (aeronyx.network) — другой продукт, чем Nyx VPN, NymVPN, Aeonix Network и компания по доставке дронами AERONYX.' },
    ],
  },
  reviewedLabel: 'Проверено',
};

const zhHant = {
  nav: { label: '協議如何運作', detail: '已做出的、誰看得到什麼、邊界' },
  seo: {
    title: 'AeroNyx 協議 — 它如何運作，以及誰看得到什麼',
    description:
      'AeroNyx 如何運作：密封信封、盲中繼、可選的兩跳洋蔥路由與簽名的節點發現，並如實說明 AeroNyx 與節點目前看得到、看不到什麼。節點軟體以 AGPL-3.0 開源。',
  },
  hero: {
    eyebrow: '協議',
    title: '盲中繼，直白地說。',
    lead:
      'AeroNyx 是一個中繼設計上就是「盲」的隱私網路：節點只負責傳遞密封的資料，讀不到內容。這一頁說明這是什麼意思、已經做出了什麼、目前誰看得到什麼，以及邊界在哪裡。',
    facts: [
      { label: '狀態', value: 'v0.1，早期網路' },
      { label: '節點軟體與協議設計', value: '開源，AGPL-3.0' },
      { label: 'App 本身', value: '不開源' },
      { label: '最後審閱', value: '2026-10-17' },
    ],
  },
  built: {
    eyebrow: '已經做出的',
    title: '九個機制，以及各自的進度。',
    description: '每一項都標了狀態。「App 內」代表今天就能在 App 裡用到，其餘照實說。',
    statusLabels: { inapp: 'App 內', optin: '需自行開啟', node: '節點軟體內', dev: '開發中' },
    sourceLabel: '原始碼',
    items: [
      { name: '密封信封', status: 'inapp', body: '訊息、群組與附件在送出前就在你的裝置上加密。中繼處理的是信封和它的大小，不是裡面的內容。' },
      { name: '盲中繼', status: 'inapp', body: '中繼節點轉送密封的信封，不持有任何使用者金鑰，所以讀不到它傳的東西。節點端的部分可以在開源倉庫裡讀到。' },
      { name: '分層洋蔥路由', status: 'optin', body: '訊息可以每一跳包一層加密（X25519、HKDF-SHA256、XChaCha20-Poly1305），走兩跳。第一個節點看得到你的網路位址，但不知道訊息寄給誰；最後一個節點看得到寄件與收件金鑰，但看不到你的網路位址，所以沒有任何單一節點能把兩者連起來，並把訊息交給收件人的收件匣。中繼金鑰每 24 小時輪換，只存在記憶體中。在 App 裡，這是訊息的一個設定，預設是關閉的。' },
      { name: '簽名的節點發現', status: 'node', body: '節點發布以 Ed25519 簽名的描述，對等方驗證後才把該節點視為在線。目前正式環境的節點目錄由 AeroNyx 營運。' },
      { name: '綁定節點身份的 TLS', status: 'node', body: '節點用自己的身份金鑰證明自己的 HTTPS 端點，不需要網域名稱，也不需要憑證機構：它的 TLS 憑證帶有節點身份對憑證金鑰的簽名。節點之間用它互相連線，正式環境的節點今天就已提供。App 端的支援還在開發中。' },
      { name: '盲准入', status: 'node', body: '准入憑證使用 RFC 9474 盲簽章，由獨立隔離的簽發程序產生，簽發者無法把憑證和領取的人連起來。已在參考節點中實作。' },
      { name: 'VPN 通道', status: 'inapp', body: '通往單一 AeroNyx 節點的加密 UDP 通道。和任何 VPN 一樣，該節點看得到你的流量要去哪，但看不到加密連線裡的內容。' },
      { name: '機密運算 AI（Nyxi）', status: 'inapp', body: 'Nyxi 的回答在機密運算（TEE）硬體上產生。讓 App 自己驗證該硬體的證明還在開發中，所以目前這點你無法自己檢查。' },
      { name: '節點盲的記憶（MemChain）', status: 'node', body: '節點儲存在裝置上加密的紀錄與帶金鑰的盲索引，搜尋在你的裝置上進行。已在節點軟體中實作；App 預設未啟用。' },
    ],
  },
  see: {
    eyebrow: '誰看得到什麼',
    title: '目前每個環節看得到什麼。',
    description: '這與我們的文件一致。某個環節看到的比你希望的多，就會直接寫出來。',
    canSee: '看得到',
    cannotSee: '看不到',
    rows: [
      { surface: '你的裝置', canSee: '明文的訊息，以及從不離開裝置的金鑰', cannotSee: '沒有：金鑰只存在這裡' },
      { surface: '中繼節點', canSee: '一個密封的信封、它的大小、下一站在哪', cannotSee: '訊息或附件的內容' },
      { surface: 'AeroNyx 後端', canSee: '聊天的中繼資料（寄件與收件金鑰、時間、IP 位址）、聯絡人與群組，以及你和 Nyxi 的對話（沒有端對端加密）', cannotSee: '訊息與附件的內容、通話的音訊與視訊、錢包私鑰' },
      { surface: 'VPN 節點', canSee: '你的流量要去哪、哪把金鑰連線、何時、多少', cannotSee: '加密連線裡的內容' },
    ],
  },
  central: {
    eyebrow: '誠實的現況',
    title: '今天是集中營運。為任何人都能運行而設計。',
    body:
      'AeroNyx 目前營運所有正式環境的節點，也營運聊天中繼、附件儲存、推播通知、通話、AI 後端、帳號與節點目錄。目前還沒有獨立營運者在跑正式節點。節點軟體開源，就是為了讓這件事能改變；去中心化的路徑是在中心化路徑旁邊並行建設，不是取代它。',
  },
  limits: {
    eyebrow: '邊界',
    title: '這裡不宣稱的事。',
    description: '隱私網路不是魔法。這裡沒有任何東西會讓原本不合法的事變合法；你仍要為所在地的法律負責。',
    items: [
      { title: '網路還很小', body: '洋蔥路由是兩跳而不是三跳、需自行開啟，而且網路很小，所以匿名集很小。它縮小了誰能看到什麼，但不是強匿名。' },
      { title: '不是為全球觀察者設計', body: '中繼層是針對「誠實但好奇」的營運者設計的，不是針對能同時看到整個網路的人。固定長度封包與混合是未來的工作。' },
      { title: '沒有形式化證明', body: '這個協議沒有形式化的安全證明，也不會隱藏網路必然看得到的中繼資料，例如連線發生了、以及它的大小與時間。' },
    ],
  },
  open: {
    eyebrow: '開源',
    title: '去讀，去跑。',
    body:
      '節點軟體、密碼學與協議設計文件以 AGPL-3.0 發布。App（iOS、Android、macOS、Windows）不開源，所以 App 在你裝置上做的事需要你信任；節點端的保證則不靠 App 就能檢查。',
    links: [
      { label: 'GitHub 上的節點軟體與協議' },
      { label: '協議設計文件' },
      { label: '文件中心' },
      { label: '回報漏洞：hi@aeronyx.network' },
    ],
  },
  faq: {
    eyebrow: '常見問題',
    title: '直接的回答。',
    items: [
      { q: 'AeroNyx 協議是什麼？', a: '它是 AeroNyx 的 App 與節點用來傳遞密封訊息、承載 VPN 流量、發現節點的一套規則：密封信封、盲中繼、可選的兩跳洋蔥路由，以及簽名的節點描述。節點實作以 AGPL-3.0 開源。' },
      { q: 'AeroNyx 讀得到我的訊息嗎？', a: '讀不到。訊息與附件的內容、通話音訊都在你的裝置上加密。AeroNyx 看得到寄件與收件金鑰、時間、IP 位址這類中繼資料，也儲存你的聯絡人與群組。' },
      { q: '我跟 Nyxi AI 的對話是端對端加密的嗎？', a: '不是。Nyxi 的對話沒有端對端加密。回答在機密運算硬體上產生，而從 App 內驗證該硬體還在開發中。' },
      { q: 'VPN 會對 AeroNyx 隱藏我去了哪裡嗎？', a: '不會。VPN 是通往單一 AeroNyx 節點的加密通道，該節點看得到你流量的目的地，和任何 VPN 節點一樣。網站看到的是節點的位址，而不是你的。' },
      { q: '節點是誰在運行？', a: '目前所有正式節點都由 AeroNyx 營運。任何人都可以用開源的節點軟體運行一個，但目前還沒有獨立營運者在跑正式節點。' },
      { q: 'AeroNyx 和 Tor、Nym、Signal 有什麼不同？', a: 'AeroNyx 把通訊、VPN、AI 助手和錢包放進同一個 App。Tor 與 Nym 是成熟、由獨立營運者運行、匿名集遠大於我們的匿名網路，Signal 是成熟的端對端加密通訊軟體。AeroNyx 是早期網路（v0.1），並不宣稱比它們更匿名。' },
      { q: 'AeroNyx 和 Nyx VPN、NymVPN、Aeonix Network 是同一個嗎？', a: '不是。AeroNyx（aeronyx.network）和 Nyx VPN、NymVPN、Aeonix Network 以及無人機配送公司 AERONYX 都是不同的產品。' },
    ],
  },
  reviewedLabel: '最後審閱',
};

const zhHans = {
  nav: { label: '协议如何运作', detail: '已做出的、谁看得到什么、边界' },
  seo: {
    title: 'AeroNyx 协议 — 它如何运作，以及谁看得到什么',
    description:
      'AeroNyx 如何运作：密封信封、盲中继、可选的两跳洋葱路由与签名的节点发现，并如实说明 AeroNyx 与节点目前看得到、看不到什么。节点软件以 AGPL-3.0 开源。',
  },
  hero: {
    eyebrow: '协议',
    title: '盲中继，直白地说。',
    lead:
      'AeroNyx 是一个中继设计上就是「盲」的隐私网络：节点只负责传递密封的数据，读不到内容。这一页说明这是什么意思、已经做出了什么、目前谁看得到什么，以及边界在哪里。',
    facts: [
      { label: '状态', value: 'v0.1，早期网络' },
      { label: '节点软件与协议设计', value: '开源，AGPL-3.0' },
      { label: 'App 本身', value: '不开源' },
      { label: '最后审阅', value: '2026-10-17' },
    ],
  },
  built: {
    eyebrow: '已经做出的',
    title: '九个机制，以及各自的进度。',
    description: '每一项都标了状态。「App 内」代表今天就能在 App 里用到，其余照实说。',
    statusLabels: { inapp: 'App 内', optin: '需自行开启', node: '节点软件内', dev: '开发中' },
    sourceLabel: '源代码',
    items: [
      { name: '密封信封', status: 'inapp', body: '消息、群组与附件在发出前就在你的设备上加密。中继处理的是信封和它的大小，不是里面的内容。' },
      { name: '盲中继', status: 'inapp', body: '中继节点转发密封的信封，不持有任何用户密钥，所以读不到它传的东西。节点端的部分可以在开源仓库里读到。' },
      { name: '分层洋葱路由', status: 'optin', body: '消息可以每一跳包一层加密（X25519、HKDF-SHA256、XChaCha20-Poly1305），走两跳。第一个节点看得到你的网络地址，但不知道消息发给谁；最后一个节点看得到发件与收件密钥，但看不到你的网络地址，所以没有任何单一节点能把两者联系起来，并把消息交给收件人的收件箱。中继密钥每 24 小时轮换，只存在内存中。在 App 里，这是消息的一个设置，默认是关闭的。' },
      { name: '签名的节点发现', status: 'node', body: '节点发布以 Ed25519 签名的描述，对等方验证后才把该节点视为在线。目前正式环境的节点目录由 AeroNyx 运营。' },
      { name: '绑定节点身份的 TLS', status: 'node', body: '节点用自己的身份密钥证明自己的 HTTPS 端点，不需要域名，也不需要证书机构：它的 TLS 证书带有节点身份对证书密钥的签名。节点之间用它互相连接，正式环境的节点今天就已提供。App 端的支持还在开发中。' },
      { name: '盲准入', status: 'node', body: '准入凭证使用 RFC 9474 盲签名，由独立隔离的签发进程产生，签发者无法把凭证和领取的人联系起来。已在参考节点中实现。' },
      { name: 'VPN 隧道', status: 'inapp', body: '通往单一 AeroNyx 节点的加密 UDP 隧道。和任何 VPN 一样，该节点看得到你的流量要去哪，但看不到加密连接里的内容。' },
      { name: '机密计算 AI（Nyxi）', status: 'inapp', body: 'Nyxi 的回答在机密计算（TEE）硬件上生成。让 App 自己验证该硬件的证明还在开发中，所以目前这一点你无法自己检查。' },
      { name: '节点盲的记忆（MemChain）', status: 'node', body: '节点存储在设备上加密的记录与带密钥的盲索引，搜索在你的设备上进行。已在节点软件中实现；App 默认未启用。' },
    ],
  },
  see: {
    eyebrow: '谁看得到什么',
    title: '目前每个环节看得到什么。',
    description: '这与我们的文档一致。某个环节看到的比你希望的多，就会直接写出来。',
    canSee: '看得到',
    cannotSee: '看不到',
    rows: [
      { surface: '你的设备', canSee: '明文的消息，以及从不离开设备的密钥', cannotSee: '没有：密钥只存在这里' },
      { surface: '中继节点', canSee: '一个密封的信封、它的大小、下一站在哪', cannotSee: '消息或附件的内容' },
      { surface: 'AeroNyx 后端', canSee: '聊天的元数据（发件与收件密钥、时间、IP 地址）、联系人与群组，以及你和 Nyxi 的对话（没有端到端加密）', cannotSee: '消息与附件的内容、通话的音频与视频、钱包私钥' },
      { surface: 'VPN 节点', canSee: '你的流量要去哪、哪把密钥连接、何时、多少', cannotSee: '加密连接里的内容' },
    ],
  },
  central: {
    eyebrow: '诚实的现状',
    title: '今天是集中运营。为任何人都能运行而设计。',
    body:
      'AeroNyx 目前运营所有正式环境的节点，也运营聊天中继、附件存储、推送通知、通话、AI 后端、账号与节点目录。目前还没有独立运营者在跑正式节点。节点软件开源，就是为了让这件事能改变；去中心化的路径是在中心化路径旁边并行建设，不是取代它。',
  },
  limits: {
    eyebrow: '边界',
    title: '这里不宣称的事。',
    description: '隐私网络不是魔法。这里没有任何东西会让原本不合法的事变合法；你仍要为所在地的法律负责。',
    items: [
      { title: '网络还很小', body: '洋葱路由是两跳而不是三跳、需自行开启，而且网络很小，所以匿名集很小。它缩小了谁能看到什么，但不是强匿名。' },
      { title: '不是为全球观察者设计', body: '中继层是针对「诚实但好奇」的运营者设计的，不是针对能同时看到整个网络的人。固定长度数据包与混合是未来的工作。' },
      { title: '没有形式化证明', body: '这个协议没有形式化的安全证明，也不会隐藏网络必然看得到的元数据，例如连接发生了、以及它的大小与时间。' },
    ],
  },
  open: {
    eyebrow: '开源',
    title: '去读，去跑。',
    body:
      '节点软件、密码学与协议设计文档以 AGPL-3.0 发布。App（iOS、Android、macOS、Windows）不开源，所以 App 在你设备上做的事需要你信任；节点端的保证则不靠 App 就能检查。',
    links: [
      { label: 'GitHub 上的节点软件与协议' },
      { label: '协议设计文档' },
      { label: '文档中心' },
      { label: '报告漏洞：hi@aeronyx.network' },
    ],
  },
  faq: {
    eyebrow: '常见问题',
    title: '直接的回答。',
    items: [
      { q: 'AeroNyx 协议是什么？', a: '它是 AeroNyx 的 App 与节点用来传递密封消息、承载 VPN 流量、发现节点的一套规则：密封信封、盲中继、可选的两跳洋葱路由，以及签名的节点描述。节点实现以 AGPL-3.0 开源。' },
      { q: 'AeroNyx 读得到我的消息吗？', a: '读不到。消息与附件的内容、通话音频都在你的设备上加密。AeroNyx 看得到发件与收件密钥、时间、IP 地址这类元数据，也存储你的联系人与群组。' },
      { q: '我跟 Nyxi AI 的对话是端到端加密的吗？', a: '不是。Nyxi 的对话没有端到端加密。回答在机密计算硬件上生成，而从 App 内验证该硬件还在开发中。' },
      { q: 'VPN 会对 AeroNyx 隐藏我去了哪里吗？', a: '不会。VPN 是通往单一 AeroNyx 节点的加密隧道，该节点看得到你流量的目的地，和任何 VPN 节点一样。网站看到的是节点的地址，而不是你的。' },
      { q: '节点是谁在运行？', a: '目前所有正式节点都由 AeroNyx 运营。任何人都可以用开源的节点软件运行一个，但目前还没有独立运营者在跑正式节点。' },
      { q: 'AeroNyx 和 Tor、Nym、Signal 有什么不同？', a: 'AeroNyx 把通讯、VPN、AI 助手和钱包放进同一个 App。Tor 与 Nym 是成熟、由独立运营者运行、匿名集远大于我们的匿名网络，Signal 是成熟的端到端加密通讯软件。AeroNyx 是早期网络（v0.1），并不宣称比它们更匿名。' },
      { q: 'AeroNyx 和 Nyx VPN、NymVPN、Aeonix Network 是同一个吗？', a: '不是。AeroNyx（aeronyx.network）和 Nyx VPN、NymVPN、Aeonix Network 以及无人机配送公司 AERONYX 都是不同的产品。' },
    ],
  },
  reviewedLabel: '最后审阅',
};

const ja = {
  nav: { label: 'プロトコルの仕組み', detail: '作られているもの、誰が何を見るか、限界' },
  seo: {
    title: 'AeroNyx プロトコル — 仕組みと、誰が何を見られるか',
    description:
      'AeroNyx の仕組み：封印された封筒、盲目の中継、任意の 2 ホップ オニオン経路、署名付きノード発見。そして AeroNyx とノードが現在見られるもの・見られないものを率直に説明します。ノードのソフトウェアは AGPL-3.0 のオープンソース。',
  },
  hero: {
    eyebrow: 'プロトコル',
    title: '盲目の中継を、率直に。',
    lead:
      'AeroNyx は、中継が設計上「盲目」なプライバシーネットワークです。ノードは封印されたデータを運ぶだけで、中身は読めません。このページでは、それが何を意味するか、何が作られているか、今は誰が何を見られるか、そして限界はどこかを説明します。',
    facts: [
      { label: '状態', value: 'v0.1、初期ネットワーク' },
      { label: 'ノードのソフトウェアとプロトコル設計', value: 'オープンソース、AGPL-3.0' },
      { label: 'アプリ本体', value: 'クローズドソース' },
      { label: '最終確認', value: '2026-10-17' },
    ],
  },
  built: {
    eyebrow: '作られているもの',
    title: '9 つの仕組みと、それぞれの現状。',
    description: 'すべてに状態を付けています。「アプリ内」は、今日アプリで使えるという意味です。残りはあるがままに書いています。',
    statusLabels: { inapp: 'アプリ内', optin: '任意で有効化', node: 'ノードのソフトウェア内', dev: '開発中' },
    sourceLabel: 'ソース',
    items: [
      { name: '封印された封筒', status: 'inapp', body: 'メッセージ、グループ、添付ファイルは、送信前に端末で暗号化されます。中継が扱うのは封筒とその大きさで、中身ではありません。' },
      { name: '盲目の中継', status: 'inapp', body: '中継ノードは封印された封筒を転送するだけで、ユーザーの鍵を持たないため、運んでいるものを読めません。ノード側の部分はオープンソースのリポジトリで確認できます。' },
      { name: '層状のオニオン経路', status: 'optin', body: 'メッセージはホップごとに 1 層の暗号化（X25519、HKDF-SHA256、XChaCha20-Poly1305）で包まれ、2 ホップを通ります。1 つ目のノードはあなたのネットワークアドレスを見ますが、誰宛てかは知りません。最後のノードは送信者と受信者の鍵を見ますが、あなたのネットワークアドレスは見えないため、両者を結び付けられるノードはなく、メッセージは受取人の受信箱へ渡されます。中継の鍵は 24 時間ごとに更新され、メモリ上にのみ存在します。アプリではメッセージ向けの設定で、初期状態はオフです。' },
      { name: '署名付きノード発見', status: 'node', body: 'ノードは Ed25519 で署名した記述を公開し、他のノードは検証してからそのノードを稼働中とみなします。現在、本番のノード一覧は AeroNyx が運用しています。' },
      { name: 'ノード身元に結び付いた TLS', status: 'node', body: 'ノードは、ドメイン名も認証局も使わず、自分の身元鍵で自分の HTTPS エンドポイントを証明します。TLS 証明書には、ノードの身元による証明書鍵への署名が入っています。ノード同士はこれを使い、本番のノードは今日すでに提供しています。アプリ側の対応は開発中です。' },
      { name: '盲目の入場', status: 'node', body: '入場トークンは、分離された別プロセスの発行者による RFC 9474 の盲署名を使うため、発行者はトークンを受け取った人と結び付けられません。参照ノードに実装されています。' },
      { name: 'VPN トンネル', status: 'inapp', body: 'AeroNyx のノード 1 つへの暗号化 UDP トンネルです。他の VPN と同じく、そのノードは通信の行き先を見られますが、暗号化された接続の中身は見えません。' },
      { name: '機密コンピューティングの AI（Nyxi）', status: 'inapp', body: 'Nyxi の回答は機密コンピューティング（TEE）のハードウェア上で生成されます。アプリ自身がそのハードウェアの証明を検証する機能は開発中のため、現時点では自分で確かめることはできません。' },
      { name: 'ノードに見えない記憶（MemChain）', status: 'node', body: 'ノードは端末で暗号化された記録と鍵付きの盲目インデックスを保存し、検索は端末で行われます。ノードのソフトウェアには実装済みで、アプリでは初期状態で有効ではありません。' },
    ],
  },
  see: {
    eyebrow: '誰が何を見られるか',
    title: '今、各部分が見られるもの。',
    description: 'ドキュメントの内容と一致しています。ある部分が思った以上に見えてしまう場合は、そのまま書いています。',
    canSee: '見える',
    cannotSee: '見えない',
    rows: [
      { surface: 'あなたの端末', canSee: '平文のメッセージと、端末の外へ出ない鍵', cannotSee: 'なし：鍵があるのはここだけ' },
      { surface: '中継ノード', canSee: '封印された封筒、その大きさ、次の渡し先', cannotSee: 'メッセージや添付ファイルの中身' },
      { surface: 'AeroNyx のバックエンド', canSee: 'チャットのメタデータ（送信者と受信者の鍵、時刻、IP アドレス）、連絡先とグループ、そして Nyxi との会話（エンドツーエンド暗号化ではありません）', cannotSee: 'メッセージと添付ファイルの中身、通話の音声と映像、ウォレットの秘密鍵' },
      { surface: 'VPN ノード', canSee: '通信の行き先、どの鍵が接続したか、いつ、どれだけ', cannotSee: '暗号化された接続の中身' },
    ],
  },
  central: {
    eyebrow: '正直な現状',
    title: '今は集中運用。誰でも運用できるように作られています。',
    body:
      'AeroNyx は現在、本番のノードをすべて運用しており、チャット中継、添付ファイルの保管、プッシュ通知、通話、AI バックエンド、アカウント、ノード一覧も運用しています。本番ノードを動かしている独立した運用者はまだいません。ノードのソフトウェアがオープンソースなのは、それを変えられるようにするためで、分散型の経路は中央集権の経路の代わりではなく、並行して作られています。',
  },
  limits: {
    eyebrow: '限界',
    title: 'ここで主張しないこと。',
    description: 'プライバシーネットワークは魔法ではありません。ここにあるものは、違法だったことを合法にはしません。お住まいの地域の法律への責任は変わりません。',
    items: [
      { title: '小さなネットワーク', body: 'オニオン経路は 3 ホップではなく 2 ホップで、任意で有効化する設定であり、ネットワークも小さいため、匿名性の母集団は小さいです。誰が何を見られるかを減らしますが、強い匿名性ではありません。' },
      { title: 'ネットワーク全体の観察者向けではない', body: '中継層は「誠実だが好奇心のある」運用者を想定しており、ネットワーク全体を同時に見られる相手は想定していません。固定長パケットやミキシングは今後の課題です。' },
      { title: '形式的な証明はない', body: 'このプロトコルに形式的な安全性の証明はなく、ネットワークが必然的に見えるメタデータ（接続が起きたこと、その大きさと時間など）も隠しません。' },
    ],
  },
  open: {
    eyebrow: 'オープンソース',
    title: '読んで、動かす。',
    body:
      'ノードのソフトウェア、暗号、プロトコル設計文書は AGPL-3.0 で公開されています。アプリ（iOS、Android、macOS、Windows）はクローズドソースのため、アプリが端末上で行うことは信頼に頼るしかありません。ノード側の保証は、アプリなしで確認できます。',
    links: [
      { label: 'GitHub のノードソフトウェアとプロトコル' },
      { label: 'プロトコル設計文書' },
      { label: 'ドキュメント' },
      { label: '脆弱性の報告：hi@aeronyx.network' },
    ],
  },
  faq: {
    eyebrow: 'よくある質問',
    title: 'まっすぐな答え。',
    items: [
      { q: 'AeroNyx プロトコルとは何ですか？', a: 'AeroNyx のアプリとノードが、封印されたメッセージの受け渡し、VPN 通信の運搬、ノードの発見に使う決まりです。封印された封筒、盲目の中継、任意の 2 ホップ オニオン経路、署名付きのノード記述からなります。ノードの実装は AGPL-3.0 のオープンソースです。' },
      { q: 'AeroNyx は私のメッセージを読めますか？', a: 'いいえ。メッセージと添付ファイルの中身、通話の音声は端末で暗号化されます。AeroNyx には送信者と受信者の鍵、時刻、IP アドレスといったメタデータが見え、連絡先とグループも保存されます。' },
      { q: 'Nyxi AI との会話はエンドツーエンド暗号化ですか？', a: 'いいえ。Nyxi との会話はエンドツーエンド暗号化されていません。回答は機密コンピューティングのハードウェア上で生成され、アプリ内からそのハードウェアを検証する機能は開発中です。' },
      { q: 'VPN は行き先を AeroNyx から隠しますか？', a: 'いいえ。VPN は AeroNyx のノード 1 つへの暗号化トンネルで、他の VPN ノードと同じく通信の行き先が見えます。サイトにはあなたの代わりにノードのアドレスが見えます。' },
      { q: 'ノードは誰が運用していますか？', a: '現在、本番のノードはすべて AeroNyx が運用しています。オープンソースのノードソフトウェアで誰でも運用できますが、独立した運用者による本番ノードはまだありません。' },
      { q: 'AeroNyx は Tor、Nym、Signal とどう違いますか？', a: 'AeroNyx はメッセージ、VPN、AI アシスタント、ウォレットを 1 つのアプリにまとめています。Tor と Nym は、独立した運用者がいてはるかに大きな匿名性の母集団を持つ成熟したネットワークで、Signal は成熟したエンドツーエンド暗号化メッセンジャーです。AeroNyx は初期のネットワーク（v0.1）で、それらより強い匿名性を主張しません。' },
      { q: 'AeroNyx は Nyx VPN、NymVPN、Aeonix Network と同じものですか？', a: 'いいえ。AeroNyx（aeronyx.network）は、Nyx VPN、NymVPN、Aeonix Network、およびドローン配送会社 AERONYX とは別の製品です。' },
    ],
  },
  reviewedLabel: '最終確認',
};

const ko = {
  nav: { label: '프로토콜 작동 방식', detail: '만들어진 것, 누가 무엇을 보는가, 한계' },
  seo: {
    title: 'AeroNyx 프로토콜 — 작동 방식과 누가 무엇을 볼 수 있는가',
    description:
      'AeroNyx의 작동 방식: 봉인된 봉투, 눈먼 중계, 선택형 2홉 어니언 경로, 서명된 노드 탐색. 그리고 AeroNyx와 노드가 현재 볼 수 있는 것과 볼 수 없는 것을 솔직하게 설명합니다. 노드 소프트웨어는 AGPL-3.0 오픈소스입니다.',
  },
  hero: {
    eyebrow: '프로토콜',
    title: '눈먼 중계를, 있는 그대로.',
    lead:
      'AeroNyx는 중계가 설계상 "눈먼" 프라이버시 네트워크입니다. 노드는 봉인된 데이터를 전달할 뿐 내용을 읽을 수 없습니다. 이 페이지는 그것이 무슨 뜻인지, 무엇이 만들어져 있는지, 지금 누가 무엇을 볼 수 있는지, 한계가 어디인지 설명합니다.',
    facts: [
      { label: '상태', value: 'v0.1, 초기 네트워크' },
      { label: '노드 소프트웨어와 프로토콜 설계', value: '오픈소스, AGPL-3.0' },
      { label: '앱 자체', value: '비공개 소스' },
      { label: '마지막 검토', value: '2026-10-17' },
    ],
  },
  built: {
    eyebrow: '만들어진 것',
    title: '아홉 가지 메커니즘과 각각의 현황.',
    description: '모두 상태를 표시했습니다. "앱 내"는 오늘 앱에서 쓸 수 있다는 뜻입니다. 나머지는 있는 그대로 적었습니다.',
    statusLabels: { inapp: '앱 내', optin: '직접 켜야 함', node: '노드 소프트웨어 내', dev: '개발 중' },
    sourceLabel: '소스',
    items: [
      { name: '봉인된 봉투', status: 'inapp', body: '메시지, 그룹, 첨부 파일은 보내기 전에 기기에서 암호화됩니다. 중계가 다루는 것은 봉투와 그 크기이지 내용이 아닙니다.' },
      { name: '눈먼 중계', status: 'inapp', body: '중계 노드는 봉인된 봉투를 전달할 뿐 사용자 키를 갖고 있지 않아, 나르는 것을 읽을 수 없습니다. 노드 쪽 부분은 오픈소스 저장소에서 읽어볼 수 있습니다.' },
      { name: '계층형 어니언 경로', status: 'optin', body: '메시지는 홉마다 한 겹의 암호화(X25519, HKDF-SHA256, XChaCha20-Poly1305)로 감싸 2홉을 지납니다. 첫 번째 노드는 당신의 네트워크 주소는 보지만 누구에게 가는지는 모릅니다. 마지막 노드는 보낸 사람과 받는 사람의 키는 보지만 당신의 네트워크 주소는 보지 못하므로, 어떤 단일 노드도 둘을 연결하지 못하며, 메시지는 수신자의 수신함으로 넘겨집니다. 중계 키는 24시간마다 교체되며 메모리에만 존재합니다. 앱에서는 메시지용 설정이고, 기본값은 꺼짐입니다.' },
      { name: '서명된 노드 탐색', status: 'node', body: '노드는 Ed25519로 서명한 기술서를 공개하고, 다른 노드는 이를 검증한 뒤에야 해당 노드를 살아 있다고 봅니다. 현재 운영 환경의 노드 디렉터리는 AeroNyx가 운영합니다.' },
      { name: '노드 신원에 묶인 TLS', status: 'node', body: '노드는 도메인 이름이나 인증 기관 없이, 자신의 신원 키로 자신의 HTTPS 엔드포인트를 증명합니다. TLS 인증서에는 노드 신원이 인증서 키에 대해 한 서명이 들어 있습니다. 노드끼리 이를 사용하며, 운영 노드는 오늘 이미 제공합니다. 앱 쪽 지원은 개발 중입니다.' },
      { name: '눈먼 입장 허가', status: 'node', body: '입장 토큰은 분리된 별도 프로세스인 발급자의 RFC 9474 블라인드 서명을 사용하므로, 발급자는 토큰을 받은 사람과 연결할 수 없습니다. 참조 노드에 구현되어 있습니다.' },
      { name: 'VPN 터널', status: 'inapp', body: 'AeroNyx 노드 한 곳으로 이어지는 암호화 UDP 터널입니다. 다른 VPN과 마찬가지로 그 노드는 트래픽이 어디로 가는지 볼 수 있지만, 암호화된 연결의 내용은 볼 수 없습니다.' },
      { name: '기밀 컴퓨팅 AI(Nyxi)', status: 'inapp', body: 'Nyxi의 답변은 기밀 컴퓨팅(TEE) 하드웨어에서 만들어집니다. 앱이 그 하드웨어의 증명을 직접 검증하는 기능은 개발 중이므로, 지금은 스스로 확인할 수 있는 것이 아닙니다.' },
      { name: '노드가 볼 수 없는 기억(MemChain)', status: 'node', body: '노드는 기기에서 암호화된 기록과 키가 있는 블라인드 인덱스를 저장하고, 검색은 기기에서 이루어집니다. 노드 소프트웨어에는 구현되어 있으며, 앱에서는 기본으로 켜져 있지 않습니다.' },
    ],
  },
  see: {
    eyebrow: '누가 무엇을 보는가',
    title: '지금 각 부분이 볼 수 있는 것.',
    description: '문서 내용과 일치합니다. 어떤 부분이 기대보다 더 많이 보면, 그대로 적었습니다.',
    canSee: '볼 수 있음',
    cannotSee: '볼 수 없음',
    rows: [
      { surface: '당신의 기기', canSee: '평문 메시지와, 기기를 떠나지 않는 키', cannotSee: '없음: 키가 있는 유일한 곳' },
      { surface: '중계 노드', canSee: '봉인된 봉투, 그 크기, 다음 목적지', cannotSee: '메시지나 첨부 파일의 내용' },
      { surface: 'AeroNyx 백엔드', canSee: '채팅 메타데이터(보낸 사람과 받는 사람의 키, 시각, IP 주소), 연락처와 그룹, 그리고 Nyxi 대화(종단간 암호화되지 않음)', cannotSee: '메시지와 첨부 파일의 내용, 통화 음성과 영상, 지갑 개인 키' },
      { surface: 'VPN 노드', canSee: '트래픽의 목적지, 어떤 키가 접속했는지, 언제, 얼마나', cannotSee: '암호화된 연결의 내용' },
    ],
  },
  central: {
    eyebrow: '솔직한 현황',
    title: '오늘은 중앙에서 운영합니다. 누구나 운영할 수 있게 만들어졌습니다.',
    body:
      'AeroNyx는 현재 모든 운영 노드를 운영하며, 채팅 중계, 첨부 파일 저장, 푸시 알림, 통화, AI 백엔드, 계정, 노드 디렉터리도 운영합니다. 독립 운영자가 운영 노드를 돌리는 곳은 아직 없습니다. 노드 소프트웨어가 오픈소스인 것은 이를 바꿀 수 있게 하기 위해서이며, 분산형 경로는 중앙 경로를 대체하는 것이 아니라 나란히 만들어지고 있습니다.',
  },
  limits: {
    eyebrow: '한계',
    title: '여기서 주장하지 않는 것.',
    description: '프라이버시 네트워크는 마법이 아닙니다. 여기 있는 어떤 것도 불법이던 일을 합법으로 만들지 않으며, 사는 곳의 법에 대한 책임은 그대로입니다.',
    items: [
      { title: '작은 네트워크', body: '어니언 경로는 3홉이 아니라 2홉이고, 직접 켜야 하며, 네트워크도 작아서 익명 집합이 작습니다. 누가 무엇을 볼 수 있는지를 줄여 주지만, 강력한 익명성은 아닙니다.' },
      { title: '전 세계를 보는 관찰자를 위한 설계가 아님', body: '중계 계층은 "정직하지만 호기심 많은" 운영자를 상정하며, 네트워크 전체를 동시에 보는 상대는 상정하지 않습니다. 고정 길이 패킷과 믹싱은 앞으로의 과제입니다.' },
      { title: '형식 증명 없음', body: '이 프로토콜에는 형식적인 보안 증명이 없으며, 네트워크가 필연적으로 보는 메타데이터(연결이 일어났다는 사실, 그 크기와 시간 등)를 숨기지 않습니다.' },
    ],
  },
  open: {
    eyebrow: '오픈소스',
    title: '읽고, 실행해 보세요.',
    body:
      '노드 소프트웨어, 암호 구현, 프로토콜 설계 문서는 AGPL-3.0으로 공개되어 있습니다. 앱(iOS, Android, macOS, Windows)은 비공개 소스이므로 앱이 기기에서 하는 일은 신뢰에 맡길 수밖에 없고, 노드 쪽 보장은 앱 없이도 확인할 수 있습니다.',
    links: [
      { label: 'GitHub의 노드 소프트웨어와 프로토콜' },
      { label: '프로토콜 설계 문서' },
      { label: '문서' },
      { label: '취약점 신고: hi@aeronyx.network' },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: '솔직한 답변.',
    items: [
      { q: 'AeroNyx 프로토콜이란 무엇인가요?', a: 'AeroNyx 앱과 노드가 봉인된 메시지를 옮기고, VPN 트래픽을 나르고, 노드를 찾는 데 쓰는 규칙입니다. 봉인된 봉투, 눈먼 중계, 선택형 2홉 어니언 경로, 서명된 노드 기술서로 이루어집니다. 노드 구현은 AGPL-3.0 오픈소스입니다.' },
      { q: 'AeroNyx는 제 메시지를 읽을 수 있나요?', a: '아니요. 메시지와 첨부 파일의 내용, 통화 음성은 기기에서 암호화됩니다. AeroNyx는 보낸 사람과 받는 사람의 키, 시각, IP 주소 같은 메타데이터를 볼 수 있고 연락처와 그룹을 저장합니다.' },
      { q: 'Nyxi AI와의 대화는 종단간 암호화되나요?', a: '아니요. Nyxi 대화는 종단간 암호화되어 있지 않습니다. 답변은 기밀 컴퓨팅 하드웨어에서 만들어지며, 앱 안에서 그 하드웨어를 검증하는 기능은 개발 중입니다.' },
      { q: 'VPN은 제가 어디에 가는지 AeroNyx에게 숨기나요?', a: '아니요. VPN은 AeroNyx 노드 한 곳으로 이어지는 암호화 터널이며, 다른 VPN 노드처럼 트래픽의 목적지를 볼 수 있습니다. 사이트에는 당신의 주소 대신 노드의 주소가 보입니다.' },
      { q: '노드는 누가 운영하나요?', a: '현재 모든 운영 노드는 AeroNyx가 운영합니다. 누구나 오픈소스 노드 소프트웨어로 노드를 운영할 수 있지만, 독립 운영자가 운영하는 운영 노드는 아직 없습니다.' },
      { q: 'AeroNyx는 Tor, Nym, Signal과 어떻게 다른가요?', a: 'AeroNyx는 메신저, VPN, AI 어시스턴트, 지갑을 한 앱에 담았습니다. Tor와 Nym은 독립 운영자가 있고 익명 집합이 훨씬 큰 성숙한 네트워크이며, Signal은 성숙한 종단간 암호화 메신저입니다. AeroNyx는 초기 네트워크(v0.1)이며 그들보다 더 익명이라고 주장하지 않습니다.' },
      { q: 'AeroNyx는 Nyx VPN, NymVPN, Aeonix Network와 같은 건가요?', a: '아니요. AeroNyx(aeronyx.network)는 Nyx VPN, NymVPN, Aeonix Network, 드론 배송 회사 AERONYX와 다른 제품입니다.' },
    ],
  },
  reviewedLabel: '마지막 검토',
};

const es = {
  nav: { label: 'Cómo funciona el protocolo', detail: 'Lo construido, quién ve qué, los límites' },
  seo: {
    title: 'Protocolo AeroNyx — cómo funciona y quién ve qué',
    description:
      'Cómo funciona AeroNyx: sobres sellados, relés ciegos, enrutamiento cebolla opcional de dos saltos y descubrimiento de nodos firmado, junto con lo que AeroNyx y sus nodos pueden y no pueden ver hoy. El software del nodo es de código abierto (AGPL-3.0).',
  },
  hero: {
    eyebrow: 'El protocolo',
    title: 'Relés ciegos, dicho claro.',
    lead:
      'AeroNyx es una red de privacidad cuyos relés son ciegos por diseño: los nodos llevan datos sellados y no pueden leerlos. Esta página explica qué significa eso, qué está construido, quién ve qué hoy y dónde están los límites.',
    facts: [
      { label: 'Estado', value: 'v0.1, red temprana' },
      { label: 'Software del nodo y diseño del protocolo', value: 'Código abierto, AGPL-3.0' },
      { label: 'La app', value: 'Código cerrado' },
      { label: 'Última revisión', value: '2026-10-17' },
    ],
  },
  built: {
    eyebrow: 'Lo que está construido',
    title: 'Nueve mecanismos y en qué punto está cada uno.',
    description: 'Cada uno lleva un estado. "En la app" significa que ya se puede usar hoy en la app. Lo demás se dice tal como es.',
    statusLabels: { inapp: 'En la app', optin: 'Opcional', node: 'En el software del nodo', dev: 'En desarrollo' },
    sourceLabel: 'Código',
    items: [
      { name: 'Sobres sellados', status: 'inapp', body: 'Los mensajes, grupos y archivos adjuntos se cifran en tu dispositivo antes de enviarse. Un relé maneja un sobre y su tamaño, no lo que hay dentro.' },
      { name: 'Relé ciego', status: 'inapp', body: 'Un nodo relé reenvía sobres sellados y no guarda claves de usuarios, así que no puede leer lo que lleva. La parte del nodo se puede leer en el repositorio de código abierto.' },
      { name: 'Enrutamiento cebolla por capas', status: 'optin', body: 'Un mensaje se puede envolver en una capa de cifrado por salto (X25519, HKDF-SHA256, XChaCha20-Poly1305) a lo largo de dos saltos. El primer nodo ve tu dirección de red, pero no para quién es el mensaje. El último nodo ve las claves del remitente y del destinatario, pero no tu dirección de red, así que ningún nodo vincula ambas cosas, y entrega el mensaje en el buzón del destinatario. Las claves de los relés rotan cada 24 horas y solo viven en memoria. En la app es un ajuste para mensajes y viene desactivado.' },
      { name: 'Descubrimiento de nodos firmado', status: 'node', body: 'Los nodos publican descriptores firmados con Ed25519 que los demás verifican antes de considerar activo a un nodo. Hoy el directorio de nodos de producción lo opera AeroNyx.' },
      { name: 'TLS ligado a la identidad del nodo', status: 'node', body: 'Un nodo prueba su propio punto HTTPS con la clave de identidad del nodo, sin nombre de dominio ni autoridad certificadora: su certificado TLS lleva una firma de la identidad del nodo sobre la clave del certificado. Los nodos lo usan entre sí y los nodos de producción ya lo sirven hoy. El soporte en la app está en desarrollo.' },
      { name: 'Admisión ciega', status: 'node', body: 'Los tokens de admisión usan firmas ciegas RFC 9474 de un proceso emisor aislado, así que el emisor no puede vincular un token con la persona a la que se lo dio. Implementado en el nodo de referencia.' },
      { name: 'Túnel VPN', status: 'inapp', body: 'Un túnel UDP cifrado hacia un nodo de AeroNyx. Como en cualquier VPN, ese nodo ve adónde va tu tráfico, aunque no lo que hay dentro de las conexiones cifradas.' },
      { name: 'IA en computación confidencial (Nyxi)', status: 'inapp', body: 'Las respuestas de Nyxi se generan en hardware de computación confidencial (TEE). Que la app verifique por sí misma la atestación de ese hardware está en desarrollo, así que por ahora no es algo que puedas comprobar tú.' },
      { name: 'Memoria ciega para los nodos (MemChain)', status: 'node', body: 'Los nodos guardan registros cifrados en el dispositivo e índices ciegos con clave, y la búsqueda ocurre en tu dispositivo. Implementado en el software del nodo; no está activado por defecto en la app.' },
    ],
  },
  see: {
    eyebrow: 'Quién ve qué',
    title: 'Lo que ve cada parte, hoy.',
    description: 'Coincide con nuestra documentación. Donde una parte ve más de lo que querrías, lo dice.',
    canSee: 'Puede ver',
    cannotSee: 'No puede ver',
    rows: [
      { surface: 'Tu dispositivo', canSee: 'Tus mensajes en claro y tus claves, que nunca salen de él', cannotSee: 'Nada: es el único lugar donde viven las claves' },
      { surface: 'Un nodo relé', canSee: 'Un sobre sellado, su tamaño y la siguiente parada', cannotSee: 'El contenido de mensajes o adjuntos' },
      { surface: 'El backend de AeroNyx', canSee: 'Metadatos del chat (claves de remitente y destinatario, horas, direcciones IP), contactos y grupos, y tus conversaciones con Nyxi (sin cifrado de extremo a extremo)', cannotSee: 'El contenido de mensajes y adjuntos, el audio y vídeo de las llamadas, las claves privadas de la cartera' },
      { surface: 'Un nodo VPN', canSee: 'Adónde va tu tráfico, qué clave se conectó, cuándo y cuánto', cannotSee: 'El contenido de las conexiones cifradas' },
    ],
  },
  central: {
    eyebrow: 'Estado real',
    title: 'Hoy se opera de forma central. Construido para que lo opere cualquiera.',
    body:
      'AeroNyx opera hoy todos los nodos de producción, y también el relé del chat, el almacenamiento de adjuntos, las notificaciones push, las llamadas, el backend de IA, las cuentas y el directorio de nodos. Todavía ningún operador independiente ejecuta nodos de producción. El software del nodo es de código abierto para que eso pueda cambiar, y las rutas descentralizadas se construyen junto a las centrales, no en su lugar.',
  },
  limits: {
    eyebrow: 'Los límites',
    title: 'Lo que esto no afirma.',
    description: 'Una red de privacidad no es magia. Nada de esto vuelve legal lo que no lo era; sigues siendo responsable de la ley del lugar donde estás.',
    items: [
      { title: 'Una red pequeña', body: 'El enrutamiento cebolla es de dos saltos, no tres, es opcional, y la red es pequeña, así que el conjunto de anonimato es pequeño. Reduce quién puede ver qué; no es anonimato fuerte.' },
      { title: 'No está pensado para un observador global', body: 'La capa de relés está diseñada contra operadores honestos pero curiosos, no contra quien observa toda la red a la vez. Los paquetes de longitud constante y la mezcla son trabajo futuro.' },
      { title: 'Sin prueba formal', body: 'El protocolo no tiene una prueba formal de seguridad y no oculta los metadatos que una red necesariamente ve, como que ocurre una conexión, y su tamaño y momento.' },
    ],
  },
  open: {
    eyebrow: 'Código abierto',
    title: 'Léelo, ejecútalo.',
    body:
      'El software del nodo, la criptografía y los documentos de diseño del protocolo se publican bajo AGPL-3.0. La app (iOS, Android, macOS, Windows) es de código cerrado, así que lo que hace en tu dispositivo es algo en lo que tienes que confiar; las garantías del lado del nodo se pueden comprobar sin ella.',
    links: [
      { label: 'Software del nodo y protocolo en GitHub' },
      { label: 'Documentos de diseño del protocolo' },
      { label: 'Documentación' },
      { label: 'Informar de una vulnerabilidad: hi@aeronyx.network' },
    ],
  },
  faq: {
    eyebrow: 'Preguntas',
    title: 'Respuestas directas.',
    items: [
      { q: '¿Qué es el protocolo de AeroNyx?', a: 'Es el conjunto de reglas que usan las apps y los nodos de AeroNyx para mover mensajes sellados, llevar tráfico VPN y descubrir nodos: sobres sellados, relés ciegos, enrutamiento cebolla opcional de dos saltos y descriptores de nodo firmados. La implementación del nodo es de código abierto bajo AGPL-3.0.' },
      { q: '¿Puede AeroNyx leer mis mensajes?', a: 'No. El contenido de mensajes y adjuntos y el audio de las llamadas se cifran en tu dispositivo. AeroNyx sí ve metadatos como las claves de remitente y destinatario, las horas y las direcciones IP, y guarda tus contactos y grupos.' },
      { q: '¿Mis conversaciones con la IA Nyxi tienen cifrado de extremo a extremo?', a: 'No. Las conversaciones con Nyxi no tienen cifrado de extremo a extremo. Las respuestas se generan en hardware de computación confidencial, y verificar ese hardware desde la app está en desarrollo.' },
      { q: '¿La VPN oculta a AeroNyx adónde voy?', a: 'No. La VPN es un túnel cifrado hacia un nodo de AeroNyx, que ve los destinos de tu tráfico, como cualquier nodo VPN. Los sitios ven la dirección del nodo en lugar de la tuya.' },
      { q: '¿Quién opera los nodos?', a: 'Hoy AeroNyx opera todos los nodos de producción. Cualquiera puede operar uno con el software de nodo de código abierto, pero todavía no hay operadores independientes con nodos de producción.' },
      { q: '¿En qué se diferencia AeroNyx de Tor, Nym o Signal?', a: 'AeroNyx reúne mensajería, VPN, asistente de IA y cartera en una sola app. Tor y Nym son redes de anonimato maduras, con operadores independientes y conjuntos de anonimato mucho mayores, y Signal es un mensajero maduro con cifrado de extremo a extremo. AeroNyx es una red temprana (v0.1) y no afirma ser más anónima que ellas.' },
      { q: '¿AeroNyx es lo mismo que Nyx VPN, NymVPN o Aeonix Network?', a: 'No. AeroNyx (aeronyx.network) es un producto distinto de Nyx VPN, NymVPN, Aeonix Network y de la empresa de reparto con drones AERONYX.' },
    ],
  },
  reviewedLabel: 'Última revisión',
};

const locales = { en, ru, 'zh-Hant': zhHant, 'zh-Hans': zhHans, ja, ko, es };

export function getProtocolCopy(locale) {
  return mergeLocaleCopy(en, locales[locale] || null);
}

export default getProtocolCopy;
