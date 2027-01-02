/**
 * Project catalogue behind /projects.
 *
 * Kept as data (rather than markup) so the page can group, count, filter and
 * search without any of that logic being duplicated per card. Each project
 * carries a short `tagline` for scanning and `highlights` for the detail that
 * used to live in one unreadable wall-of-text paragraph.
 */

export interface Project {
	/** Display name */
	name: string;
	/** `org/repo` - shown in the card's mono eyebrow and used to build the GitHub link */
	repo: string;
	/** One sentence, ~20 words. What it is and who it's for. */
	tagline: string;
	/** Short feature phrases. Rendered as chips - keep each under ~6 words. */
	highlights?: string[];
	/** Filter facets. Keep to the shared vocabulary in `TAGS` below. */
	tags: string[];
	/** Documentation site, when one exists. Verified links only. */
	docs?: string;
	/** More places to go: a product website, a live playground. Verified links only. */
	links?: { label: string; url: string }[];
	/**
	 * Hero artwork filename in `src/assets`. Cards with art get the large
	 * media treatment; cards without get the compact treatment.
	 */
	hero?: string;
}

export interface ProjectGroup {
	id: string;
	title: string;
	blurb: string;
	/** Large media cards (a hero is required) vs. compact text cards */
	layout: 'media' | 'compact';
	projects: Project[];
}

/** Facets offered in the filter bar, in display order. */
export const TAGS = [
	'MAUI',
	'Blazor',
	'ASP.NET',
	'AI',
	'Data',
	'UI',
	'Hardware',
	'Tooling',
	'AOT',
] as const;

export const GROUPS: ProjectGroup[] = [
	{
		id: 'frameworks',
		title: 'Frameworks',
		blurb:
			'The big ones. Long-lived libraries that entire apps get built on top of, maintained across every platform .NET runs on.',
		layout: 'media',
		projects: [
			{
				name: 'Shiny Client',
				repo: 'shinyorg/shiny',
				docs: 'https://shinylib.net',
				hero: 'projects/shiny-client-hero.svg',
				tagline:
					'Device services and background processing for .NET 11 — one API across iOS, Android, tvOS, Mac Catalyst, macOS, Windows, Linux, and Blazor WebAssembly, hosted in .NET MAUI 11, Avalonia or Uno 7.',
				highlights: [
					'Bluetooth LE client, GATT hosting & L2CAP',
					'Classic Bluetooth & accessory pairing sheet',
					'MCUmgr firmware updates over BLE',
					'NFC: NDEF, PC/SC & Web NFC',
					'Biometric authentication',
					'IKEv2 VPN management',
					'iBeacon & Eddystone ranging and monitoring',
					'GPS, geofencing, visits & batching',
					'Local, push & communication notifications',
					'iOS Live Activities & Android Live Updates',
					'Siri & Gemini App Functions',
					'Background jobs',
					'Resumable HTTP transfers & data sync',
					'Contacts and calendar',
					'Wi-Fi scan, join & hotspot hosting',
					'mDNS, SSDP/UPnP & WS-Discovery',
					'Gamepads, wearables & screen recording',
					'AirPlay audio: send & receive',
					'User-initiated jobs & transfers',
					'Thermal & native printing',
					'In-app purchases, Game Center & App Store',
					'Call blocking & identification',
					'Age Signals & foldable screen posture',
					'Thermal state & metered networks',
					'Hosting for MAUI, Avalonia & Uno',
					'Native AOT & trim clean',
				],
				tags: ['MAUI', 'Blazor', 'Hardware', 'AOT'],
			},
			{
				name: 'DocumentDB',
				repo: 'shinyorg/documentdb',
				docs: 'https://shinylib.net/documentdb/',
				hero: 'projects/documentdb-hero.svg',
				tagline:
					'A database-agnostic document store for .NET — keep object graphs as schema-free JSON on whichever engine you already run, fully AOT and trim clean.',
				highlights: [
					'Completely AOT & trim clean — verified by a real ILC publish in CI',
					'SQLite, Postgres, Mongo, Cosmos, SQL Server & 13 more',
					'LINQ fluent query builder, joins & unique constraints',
					'JSON indexes, up to 30× faster queries',
					'Compiled filters & a filter analyzer',
					'Vector/ANN and full-text search',
					'Spatial geo-queries and geofencing',
					'Change feeds & temporal history',
					'Field-level encryption & multi-tenancy',
					'Offline-first sync, OData & REST/SSE',
					'Aspire, Orleans, MCP and admin UIs',
				],
				tags: ['Data', 'Blazor', 'ASP.NET', 'AOT'],
			},
			{
				name: 'Shiny Controls',
				repo: 'shinyorg/controls',
				docs: 'https://shinylib.net/controls/',
				links: [{ label: 'Blazor playground', url: 'https://shinyorg.github.io/controls/' }],
				hero: 'projects/shiny-controls-hero.svg',
				tagline:
					'A native, MVVM-friendly control library for Blazor and every .NET MAUI platform — iOS, Android, macOS, Windows and Linux — the screens every app needs, without building them twice.',
				highlights: [
					'Blazor plus all MAUI targets: iOS, Android, macOS, Windows & Linux',
					'TableView, DataGrid, TreeView & virtualized grids',
					'Scheduling, calendar, Gantt & Kanban views',
					'Diagrams, flowcharts & floor plans',
					'Office editors: .xlsx, .docx & .pptx',
					'CameraView: photo, video & live effects',
					'Frame analyzers: barcode, face, OCR & documents',
					'ImageViewer, ImageEditor & media picking',
					'MediaElement: RTSP, AirPlay & casting',
					'Audio filters & equalizer',
					'AgentView & A2UI agent surfaces',
					'FloatingPanel, Fab menus and overlays',
					'Long-range barcode scanning with auto zoom',
					'Gauges, Snackbar & ScratchCard',
					'Animated tab bars & page transitions',
					'ChatView, Wizard flows & Walkthroughs',
					'111 motion icons and keyframe animation',
					'On-screen gamepad layouts',
					'Markdown, Mermaid & barcode rendering',
					'Desktop tray, docking and global hotkeys',
					'Every control translatable',
				],
				tags: ['MAUI', 'Blazor', 'UI', 'AOT'],
			},
			{
				name: 'Shiny Mediator',
				repo: 'shinyorg/mediator',
				docs: 'https://shinylib.net/mediator/',
				hero: 'projects/shinymediator-hero.svg',
				tagline:
					'The mediator pattern rebuilt for app developers — source-generated contracts and a middleware pipeline that spans MAUI, Blazor, Avalonia, Uno and ASP.NET.',
				highlights: [
					'Source-generated, reflection-free contracts',
					'Request/response, streaming & events',
					'Middleware: caching, offline, resilience',
					'One pipeline across client and server',
					'MAUI, Blazor, Avalonia & Uno integrations',
					'OpenTelemetry tracing middleware',
					'Fully AOT and trim clean',
				],
				tags: ['MAUI', 'Blazor', 'ASP.NET', 'AOT'],
			},
			{
				name: 'HTTP Server',
				repo: 'shinyorg/httpserver',
				docs: 'https://shinylib.net/httpserver/',
				hero: 'shiny-httpserver-hero.svg',
				tagline:
					'HTTP/1.1, HTTP/2 and HTTP/3 that runs anywhere .NET runs — including inside a .NET MAUI app, where ASP.NET Core cannot.',
				highlights: [
					'Routing with ASP.NET-shaped middleware',
					'Reverse proxy',
					'Source-generated typed endpoints',
					'WebSockets and Server-Sent Events',
					'Static files & Blazor WebAssembly hosting',
					'Basic, API key, cookie and JWT auth',
					'TLS with managed self-signed certs',
					'Tunnelling over SSH, quick tunnels or Azure Relay',
					'MCP, gRPC, WebDAV add-ons',
					'Metrics for proxy, tunnels, gRPC & MCP',
				],
				tags: ['MAUI', 'ASP.NET', 'AOT'],
			},
			{
				name: 'AppDeviceBridge',
				repo: 'shinyorg/appdevicebridge',
				docs: 'https://shinylib.net/appdevicebridge/',
				hero: 'projects/appdevicebridge-hero.svg',
				tagline:
					'Ship a web app — Blazor WebAssembly, React, Vue, anything static — inside a .NET MAUI app, served from the device, updated from your own server, and wired to native services.',
				highlights: [
					'Served offline from the device over loopback',
					'Over-the-air updates from your own server',
					'ECDSA-signed, SHA-256 verified releases',
					'Native services as same-origin /_bridge endpoints',
					'Server-Sent Events for native callbacks',
					'Typed Blazor & TypeScript clients',
					'AI, audio, barcode & Universal Hubs bridges',
					'Background updates & desktop tray windows',
					'Android, iOS, Mac Catalyst, Windows, macOS & Linux',
				],
				tags: ['MAUI', 'Blazor', 'ASP.NET', 'Hardware'],
			},
			{
				name: 'SwiftDotNet',
				repo: 'shinyorg/SwiftDotNet',
				hero: 'swiftdotnet-hero.svg',
				tagline:
					'SwiftUI for .NET, everywhere — write declarative UI once in C# and render it as real native controls on six platforms.',
				highlights: [
					'SwiftUI on iOS, macOS and tvOS',
					'Jetpack Compose on Android',
					'GTK4 on Linux, WinUI 3 on Windows',
					'HTML/DOM on the web',
					'SkiaSharp backend for a pixel-identical look',
					'State, bindings, gestures & animation',
					'Foldable posture & adaptive TwoPaneView',
					'Hot reload and a Rider plugin',
				],
				tags: ['UI', 'MAUI'],
			},
			{
				name: 'Speech, Audio & AI Conversation',
				repo: 'shinyorg/speech',
				docs: 'https://shinylib.net/speech/',
				hero: 'projects/speech-ai-hero.svg',
				tagline:
					'The whole voice stack for .NET — microphone capture, speech-to-text, text-to-speech and a full AI conversation loop, on the native OS engines or any cloud provider you plug in.',
				highlights: [
					'STT & TTS on iOS, Android, Windows & browser',
					'Azure AI Speech, ElevenLabs, Typecast & OpenAI',
					'Offline Whisper on every desktop & mobile OS',
					'NVIDIA Parakeet push-to-talk dictation',
					'Preferred mics & speakers, in order',
					'Portable emotion & tone across engines',
					'Capture, playback, VU meters & WAV recording',
					'Live mic effects, monitoring & route selection',
					'Echo-cancelled full-duplex call audio',
					'Wake word, push-to-talk & barge-in',
					'Streaming, interruptible AI replies',
					'Persisted sessions with search & compaction',
					'Long-term memory and image input',
					'Sessions over AG-UI into AgentView',
				],
				tags: ['AI', 'MAUI', 'Blazor', 'ASP.NET', 'Hardware'],
			},
			{
				name: 'App Functions',
				repo: 'shinyorg/shiny',
				hero: 'shiny-appfunctions-hero.svg',
				docs: 'https://shinylib.net/client/appfunctions/',
				tagline:
					'Declare what your app can do once in C# — Siri gets App Intents on iOS, Gemini gets AppFunctions on Android, and your own LLM gets tools.',
				highlights: [
					'Siri, Spotlight, Shortcuts & Apple Intelligence',
					'Gemini via Android 16 AppFunctions',
					'No Swift, Kotlin, plist or manifest',
					'Entities with pickers & generated search',
					'Siri phrases with zero user setup',
					'Delegates gate every call',
					'Same functions as in-app AI tools',
					'Testable in-process, on Android & iOS',
				],
				tags: ['MAUI', 'AI', 'AOT'],
			},
			{
				name: 'BLE & Universal Hubs',
				repo: 'shinyorg/hubs',
				hero: 'projects/universalhubs-hero.svg',
				docs: 'https://shinylib.net/universalhubs/',
				tagline:
					'SignalR-style hubs between nearby devices — write the hub once and clients reach it over Bluetooth LE, Wi-Fi, Apple Multipeer or Google Nearby, with no server in sight.',
				highlights: [
					'Typed hub methods, events & streams',
					'Source-generated client proxies',
					'Groups and targeted pushes',
					'Served over GATT and HTTP at once',
					'Discovery merges BLE scans and mDNS',
					'Prefers Wi-Fi, falls back to BLE',
					'Multipeer & Nearby — no shared network',
					'Live audio & video media channels',
					'Pairing, sign-in & encrypted links',
					'Multi-hop mesh between devices',
					'Games: matches, ticks & join codes',
					'MessagePack, compression & telemetry',
					'Files over L2CAP or plain HTTP',
					'Runtime-defined hubs & contract-free clients',
					'Reflection-free, AOT & trim safe',
				],
				tags: ['MAUI', 'Hardware', 'ASP.NET', 'AOT'],
			},
		],
	},
	{
		id: 'libraries',
		title: 'Libraries & integrations',
		blurb:
			'Focused packages that solve one problem properly — usually a platform API that should have been cross-platform in the first place.',
		layout: 'compact',
		projects: [
			{
				name: 'MAUI Shell Extensions',
				repo: 'shinyorg/mauishell',
				hero: 'shiny-maui-shell-hero.svg',
				docs: 'https://shinylib.net/mauishell/',
				tagline:
					'Prism-inspired navigation for .NET MAUI Shell — ViewModel-based routing, dialogs, and source generation that deletes the route boilerplate.',
				highlights: [
					'INavigator & XAML Navigate.* properties',
					'Injectable IDialogs service',
					'Full ViewModel lifecycle wiring',
					'Cross-platform tab badges',
					'Strongly-typed generated routes',
					'Navigation, route & dialog observers',
					'Navigate for a result',
					'Privacy screen & navigation analyzers',
				],
				tags: ['MAUI', 'UI'],
			},
			{
				name: 'App Extensions',
				repo: 'shinyorg/extensions',
				hero: 'projects/extensions-hero.svg',
				docs: 'https://shinylib.net/di/',
				tagline:
					'Source generators and utilities that cut boilerplate and keep your app reflection-free.',
				highlights: [
					'Attribute-driven DI registration',
					'Preferences & secure storage',
					'Reflector: AOT-safe property access',
					'JSON, CBOR, MessagePack & BSON serializers',
				],
				tags: ['Tooling', 'AOT', 'MAUI', 'Blazor'],
			},
			{
				name: 'Face Intelligence',
				repo: 'shinyorg/recogintelligence',
				hero: 'projects/faceintelligence-hero.svg',
				docs: 'https://shinylib.net/faceintelligence/',
				tagline:
					'On-device face enrollment and recognition for .NET — ArcFace embeddings, vector search, and live MAUI camera controls.',
				highlights: [
					'ArcFace ONNX embeddings, entirely on-device',
					'sqlite-vec nearest-neighbour matching',
					'Enrollment & recognition camera views',
					'No cloud API, no per-face billing',
				],
				tags: ['AI', 'MAUI', 'Data'],
			},
			{
				name: 'Voice Intelligence',
				repo: 'shinyorg/recogintelligence',
				hero: 'projects/voiceintelligence-hero.svg',
				docs: 'https://shinylib.net/voiceintelligence/',
				tagline:
					'Speaker recognition on-device — ECAPA voiceprints, vector search, and a guided enrollment wizard.',
				highlights: [
					'ECAPA voiceprints from any PCM buffer',
					'Text-independent speaker matching',
					'Guided enrollment sessions',
					'SQLite or DocumentDb vector stores',
				],
				tags: ['AI', 'MAUI', 'Data'],
			},
			{
				name: 'Document Intelligence',
				repo: 'shinyorg/recogintelligence',
				hero: 'projects/documentintelligence-hero.svg',
				docs: 'https://shinylib.net/documentintelligence/',
				tagline:
					'Native document scanning plus on-device extraction of receipts, invoices, licenses, passports and payment cards.',
				highlights: [
					'VisionKit & ML Kit document cameras',
					'Typed receipt and invoice extraction',
					'AAMVA licenses, MRZ passports & cards',
					'On-device OCR and barcode reading',
				],
				tags: ['AI', 'MAUI'],
			},
			{
				name: 'Push Extensions',
				repo: 'shinyorg/pushextensions',
				hero: 'projects/pushextensions-hero.svg',
				docs: 'https://shinylib.net/extensions-push/',
				tagline:
					'Server-side push dispatch for .NET — one provider-agnostic API over APNs, FCM, Web Push and WNS, verified under native AOT.',
				highlights: [
					'APNs, FCM, Web Push & WNS built in',
					'Structured targeting and topics',
					'Rich notification images',
					'APNs broadcast channels',
					'Location-based targeting',
					'ASP.NET Core endpoints',
					'Dead-token pruning & multi-tenant config',
					'DocumentDB persistence, metrics & tracing',
				],
				tags: ['ASP.NET', 'AOT'],
			},
			{
				name: 'ASP.NET Extensions',
				repo: 'shinyorg/aspnet',
				hero: 'projects/aspnet-hero.svg',
				docs: 'https://shinylib.net/aspnet/',
				tagline:
					'Independent single-package add-ons for ASP.NET Core, registered the ASP.NET way and all trim and Native AOT clean.',
				highlights: [
					'Modular startup with IWebModule',
					'WebDAV, CalDAV & CardDAV servers',
					'tus resumable uploads & file sync',
					'Private NuGet and npm feeds',
					'Automatic ACME / Let\'s Encrypt TLS',
					'Webhook verification & idempotency keys',
					'SSH, cloudflared, ngrok & Tailscale tunnels',
				],
				tags: ['ASP.NET', 'AOT'],
			},
			{
				name: 'EF Core Extensions',
				repo: 'shinyorg/efcore',
				hero: 'projects/efcore-hero.svg',
				docs: 'https://shinylib.net/efcore/',
				tagline:
					'Feature packages for EF Core 10 that fill the gaps EF leaves — plugged in through EF\'s own extension points, never a base DbContext.',
				highlights: [
					'Spatial, vector & FTS5 on mobile SQLite',
					'Transactional outbox with retries',
					'Temporal history on every provider',
					'Scoped AI tools & MCP server',
					'Versioned seeding & Aspire seed gate',
				],
				tags: ['Data', 'AI', 'ASP.NET', 'MAUI'],
			},
			{
				name: 'Firebase',
				repo: 'shinyorg/firebase',
				hero: 'projects/firebase-hero.svg',
				docs: 'https://shinylib.net/client/push/firebase-ios/',
				tagline:
					'Firebase for .NET MAUI on first-party Shiny bindings — Cloud Messaging push and an offline-first Firestore document store.',
				highlights: [
					'FCM push for iOS and Android',
					'Firestore provider for DocumentDB',
					'Single slim binding for Firebase iOS 12.x',
				],
				tags: ['MAUI', 'Data'],
			},
			{
				name: 'Actors',
				repo: 'shinyorg/actors',
				hero: 'projects/actors-hero.svg',
				docs: 'https://shinylib.net/actors/',
				tagline:
					'Orleans-style virtual actors without the ceremony — in one process anywhere .NET runs, including .NET MAUI and Blazor WebAssembly, and callable from other devices over HTTP.',
				highlights: [
					'One call at a time — no locks',
					'Deadlock detection',
					'ETag-checked state & auto-save',
					'Event sourcing with snapshots',
					'Durable streams, timers & reminders',
					'Reminders as OS notifications',
					'Remoting over HTTP & mDNS discovery',
					'Mesh: actors between nearby devices',
					'Source-generated, AOT & trim clean',
				],
				tags: ['MAUI', 'Blazor', 'Data', 'AOT'],
			},
			{
				name: 'Health',
				repo: 'shinyorg/health',
				hero: 'projects/shiny-health-hero.svg',
				docs: 'https://shinylib.net/health/',
				tagline:
					'Apple HealthKit and Android Health Connect behind one cross-platform .NET API.',
				highlights: [
					'Steps, heart rate & calories',
					'Sleep and blood pressure',
					'Write data & observe changes',
					'Records in their own time zone',
					'AI tools over your health data',
					'Unified permission model',
				],
				tags: ['MAUI', 'Hardware'],
			},
			{
				name: 'Music',
				repo: 'shinyorg/music',
				hero: 'shiny-music-hero.svg',
				docs: 'https://shinylib.net/music/',
				tagline:
					'One .NET API for the device music library on iOS and Android — browse it, query it, play it, export it.',
				highlights: ['Artists, albums & tracks', 'Metadata querying', 'Playback control & file export'],
				tags: ['MAUI', 'Hardware'],
			},
			{
				name: 'OBD',
				repo: 'shinyorg/obd',
				hero: 'projects/obd-hero.svg',
				docs: 'https://shinylib.net/obd/',
				tagline:
					'Vehicle diagnostics over OBD-II adapters, with a command-object pattern and pluggable transports.',
				highlights: ['Adapter auto-detection', 'Bluetooth LE & classic Bluetooth', 'Wi-Fi and serial transports', 'Command-object pattern'],
				tags: ['Hardware', 'MAUI'],
			},
			{
				name: 'MAUI Platforms',
				repo: 'shinyorg/mauiplatforms',
				hero: 'projects/mauiplatforms-hero.svg',
				docs: 'https://shinylib.net/mauiplatforms/',
				links: [
					{ label: 'MAUI web playground', url: 'https://shinyorg.github.io/mauiplatforms/' },
					{ label: 'MAUI Web Runner', url: 'https://shinyorg.github.io/mauiplatforms/runner/' },
				],
				tagline:
					'Community .NET MAUI backends for where MAUI does not officially go — the web as real DOM, Apple TV, and MAUI drawn by Skia, Impeller or Microsoft.Maui.Graphics. Our macOS backend is now official in dotnet/maui-labs.',
				highlights: [
					'MAUI for Web: WebAssembly, real DOM, no Blazor',
					'Skia: same pixels on six platforms',
					'Impeller: Flutter\'s renderer, no SkiaSharp',
					'Microsoft.Maui.Graphics on native 2D APIs',
					'MAUI Web Runner: your APK or IPA in a browser',
					'Shiny Controls on every backend',
					'Apple TV (tvOS) with remote focus',
					'macOS (AppKit) now in dotnet/maui-labs',
				],
				tags: ['MAUI', 'UI'],
			},
			{
				name: 'Shiny Aspire',
				repo: 'shinyorg/aspire',
				docs: 'https://shinylib.net/aspire/orleans/',
				hero: 'documentdb-aspire-hero.svg',
				tagline:
					'Zero-friction .NET Aspire integrations that provision the infrastructure you would otherwise hand-roll.',
				highlights: [
					'Orleans ADO.NET schemas, auto-provisioned',
					'PostgreSQL, SQL Server & MySQL',
					'Gluetun VPN container routing',
					'Tunnels: SSH, ngrok, Cloudflare & Azure Relay',
				],
				tags: ['ASP.NET', 'Data', 'Tooling'],
			},
		],
	},
	{
		id: 'tooling',
		title: 'Developer tooling',
		blurb: 'Build-time helpers that take a repetitive job off your desk entirely.',
		layout: 'compact',
		projects: [
			{
				name: 'Shiny AI Skills',
				repo: 'shinyorg/skills',
				hero: 'projects/skills-hero.svg',
				tagline:
					'One plugin for Claude Code and GitHub Copilot CLI that teaches your coding agent every Shiny library — loaded only when the task needs it.',
				highlights: ['Claude Code & Copilot CLI plugin', 'A skill per Shiny library', 'Code generation rules & API reference'],
				tags: ['AI', 'Tooling'],
			},
			{
				name: 'Localization Generator',
				repo: 'shinyorg/localizegen',
				docs: 'https://shinylib.net/localizegen/',
				hero: 'projects/localizegen-hero.svg',
				tagline:
					'Turns your .resx files into compile-time safe wrappers around IStringLocalizer.',
				highlights: ['Strongly typed keys', 'Generated localizer registry', 'Name-collision diagnostics', 'No runtime reflection'],
				tags: ['Tooling', 'AOT'],
			},
			{
				name: 'MSBuild Permissions',
				repo: 'shinyorg/msbuildpermissions',
				docs: 'https://shinylib.net/permissions/',
				hero: 'projects/msbuildpermissions-hero.svg',
				tagline:
					'Declare .NET MAUI permissions once in your csproj — MSBuild writes the Android manifest and iOS Info.plist entries for you.',
				highlights: ['One declaration per permission', 'Generated at build time'],
				tags: ['Tooling', 'MAUI'],
			},
			{
				name: 'App Templates',
				repo: 'shinyorg/templates',
				hero: 'projects/templates-hero.svg',
				tagline:
					'dotnet CLI and Visual Studio templates for scaffolding Shiny-powered mobile and server apps.',
				highlights: ['dotnet new templates', 'Visual Studio integration'],
				tags: ['Tooling', 'MAUI'],
			},
		],
	},
	{
		id: 'samples',
		title: "Public Apps I've Built",
		blurb:
			'Real apps, built in the open, that show the libraries doing actual work — usually because I wanted the app myself.',
		layout: 'compact',
		projects: [
			{
				name: 'Notcho',
				repo: 'ShinySoftware/Notcho',
				hero: 'projects/notcho-hero.svg',
				links: [
					{ label: 'Website', url: 'https://shinysoftware.github.io/Notcho/' },
					{ label: 'User guide', url: 'https://shinysoftware.github.io/Notcho/docs/' },
				],
				tagline:
					'Notcho Notcho Man! Turns the MacBook camera notch into a live panel — and your phone into a deck of keys — with now playing, tasks, a file tray, presentation mode and more, built on .NET MAUI for AppKit, with Windows and Linux builds too.',
				highlights: [
					'Try the notch live on its website',
					'NotchoDeck: keys & dials on your phone',
					'Presentation mode & a deck presenter',
					'Audience view, polls & live captions',
					'AirPlay mirroring & dictation',
					'One keyboard & mouse across computers',
					'Colours, gradients & frosted glass',
					'Shiny Controls NotchView & notch window',
					'Calendar & meeting peek via Shiny.Calendar',
					'Camera mirror on CameraView',
					'Voice notes with Shiny.Audio',
					'Voice-following teleprompter',
					'Clipboard history tab',
					'Open at login through Shiny.Core',
				],
				tags: ['MAUI', 'UI', 'Hardware'],
			},
			{
				name: 'FileServe',
				repo: 'ShinySoftware/ShinyFileServe',
				hero: 'projects/shinyfileserve-hero.svg',
				links: [{ label: 'Website', url: 'https://shinysoftware.github.io/ShinyFileServe/' }],
				tagline:
					'A self-hosted file server for a team that lives in the tray on macOS, Windows and Linux and serves a Blazor portal — shares, quotas, audit log, plus a private NuGet feed and npm registry.',
				highlights: [
					'Shiny.Net.HttpServer with NuGet & npm feeds',
					'Shiny.DocumentDb over one SQLite file',
					'Portal on Shiny Blazor Controls',
					'Public tunnel via AppDeviceBridge',
					'HTTPS & headless Docker deployment',
					'Tray icon & desktop notifications',
					'Auto updates on every desktop',
				],
				tags: ['MAUI', 'Blazor', 'Data'],
			},
			{
				name: 'ShinyCommander',
				repo: 'ShinySoftware/Commander',
				links: [
					{ label: 'Website', url: 'https://shinysoftware.github.io/Commander/' },
					{ label: 'Docs', url: 'https://shinysoftware.github.io/Commander/docs/' },
				],
				hero: 'projects/shinycommander-hero.svg',
				tagline:
					'A keyboard-first, dual-pane file manager in the spirit of Total Commander — one .NET MAUI UI on native WinUI, AppKit and GTK4, dressed in Shiny Controls.',
				highlights: [
					'Full Total Commander keymap',
					'Folder tabs, breadcrumbs & folder setups',
					'Zip, 7z & tar browsed as folders',
					'Preview panel incl. Office, PDF & media',
					'Custom columns read from files',
					'SQLite database editor & EXIF editing',
					'SFTP, FTP, S3 & Azure Blob',
					'Git history & branches in a panel',
					'GitHub, GitLab, Gitea & Azure DevOps',
					'Background jobs & multi-rename',
					'Windows, macOS & Linux',
				],
				tags: ['MAUI', 'UI', 'Data'],
			},
			{
				name: "Canada's Wonderland Ride Times",
				repo: 'shinyorg/wonderland',
				hero: 'projects/wonderland-hero.svg',
				links: [{ label: 'Website', url: 'https://shinyorg.github.io/wonderland/' }],
				tagline:
					"Live ride wait times for Canada's Wonderland — an illustrated park map, GPS parking, meal times and smart notifications, on Shiny Mediator and background jobs.",
				highlights: [
					'Live wait times, sorted by distance',
					'Illustrated park map with zoom levels',
					'GPS parking & left-park alerts',
					'Siri & Gemini integration',
				],
				tags: ['MAUI', 'Hardware'],
			},
			{
				name: 'Where Are You',
				repo: 'GoneDotNet/whereareyou',
				hero: 'projects/whereareyou-hero.svg',
				tagline:
					'Background GPS tracking done right — continuous position updates streamed to a .NET Orleans backend.',
				tags: ['MAUI', 'Hardware', 'ASP.NET'],
			},
			{
				name: 'GitHub Mon',
				repo: 'aritchie/githubmon',
				hero: 'projects/githubmon-hero.svg',
				tagline:
					'A cross-platform desktop dashboard for your GitHub repos — live stars, forks, issues and PRs in the system tray.',
				tags: ['MAUI', 'Blazor', 'UI'],
			},
			{
				name: 'Bluetooth Digital Scoreboard',
				repo: 'aritchie/digitalscoreboard',
				hero: 'projects/digitalscoreboard-hero.svg',
				tagline:
					'A BLE client and peripheral hosting sample that syncs scores between devices in real time.',
				tags: ['MAUI', 'Hardware'],
			},
			{
				name: 'Disney Droids',
				repo: 'GoneDotNet/disneybots',
				hero: 'projects/disneybots-hero.svg',
				tagline:
					'Drive Droid Depot droids over Bluetooth LE from your phone — or chat with one on macOS while an AI drives, plays sounds and looks through your webcam.',
				tags: ['MAUI', 'Hardware', 'AI'],
			},
			{
				name: 'KML Recorder',
				repo: 'shinyorg/kmlrecorder',
				hero: 'maui-carplay-hero.svg',
				links: [{ label: 'Website', url: 'https://shinyorg.github.io/kmlrecorder/' }],
				tagline:
					'Record GPS tracks and OBD-II engine data, and export them as KML, GeoJSON or CSV — with the engine readings pinned to the track — plus CarPlay and Android Auto dashboards.',
				highlights: [
					'GPS tracks to KML & GeoJSON',
					'OBD-II recording via Shiny.Obd',
					'BLE, classic Bluetooth & WiFi adapters',
					'37 PIDs: speed, RPM, odometer & more',
					'Engine data as CSV or KML on the track',
					'CarPlay & Android Auto dashboards',
				],
				tags: ['MAUI', 'Hardware'],
			},
			{
				name: 'Beat The Bank',
				repo: 'aritchie/beatthebank',
				hero: 'projects/beatthebank-hero.svg',
				tagline:
					'A voice-powered trivia game built on speech-to-text, text-to-speech and Shiny Mediator.',
				tags: ['MAUI', 'AI'],
			},
			{
				name: 'TUNE Games',
				repo: 'aritchie/tunegames',
				hero: 'projects/tunegames-hero.svg',
				tagline:
					'A music guessing game that plays clips from your own library and challenges you to name the tune.',
				tags: ['MAUI'],
			},
			{
				name: 'Heads Up Clone',
				repo: 'gonedotnet/headsup',
				hero: 'projects/headsup-hero.svg',
				tagline:
					'The party game rebuilt in .NET MAUI, with accelerometer-driven gestures and category card decks.',
				tags: ['MAUI', 'Hardware'],
			},
			{
				name: 'Mediator Sample',
				repo: 'shinyorg/mediatorsample',
				hero: 'projects/mediatorsample-hero.svg',
				tagline:
					'End-to-end Shiny Mediator sample — request/response handlers, event publishing and middleware pipelines.',
				tags: ['MAUI', 'Blazor'],
			},
		],
	},
];

export const githubUrl = (repo: string) => `https://github.com/${repo}`;

export const TOTAL_PROJECTS = GROUPS.reduce((n, g) => n + g.projects.length, 0);
