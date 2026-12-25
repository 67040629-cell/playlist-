export function generateStandaloneHtml(): string {
  return `<!doctype html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>เพลย์ลิสต์บอกนิสัย: ลึกๆ แล้วคุณเป็นคนแบบไหน?</title>
  <meta name="description" content="เกมมินิทายใจจากสไตล์การฟังเพลงและศิลปินที่ชอบ ตอบคำถาม 5 ข้อเพื่อค้นพบตัวตนในเสียงเพลงของคุณ" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600;700&family=Prompt:wght@300;400;500;600&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js" defer></script>
  <style>
    :root {
      --bg: #0b0d12;
      --surface: #141722;
      --surface-hover: #1b2030;
      --border: rgba(255, 255, 255, 0.09);
      --text: #f3f4f6;
      --muted: #9ca3af;
      --accent: #1ed760;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      min-height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: 'Prompt', 'Kanit', system-ui, -apple-system, sans-serif;
      -webkit-tap-highlight-color: transparent;
      line-height: 1.6;
    }

    body {
      background-image:
        radial-gradient(circle at 18% 12%, rgba(30, 215, 96, 0.12), transparent 46%),
        radial-gradient(circle at 82% 88%, rgba(45, 212, 191, 0.08), transparent 48%);
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      transition: background-image 0.5s ease;
    }

    header {
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
      padding: 18px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .brand {
      font-family: 'Kanit', sans-serif;
      font-size: 1.15rem;
      font-weight: 600;
      color: #fff;
      background: none;
      border: none;
      cursor: pointer;
    }

    .icon-btn {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
      width: 42px;
      height: 42px;
      border-radius: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.18s ease;
      font-size: 1rem;
    }
    .icon-btn:hover { color: #fff; border-color: rgba(255,255,255,0.24); }

    main {
      flex: 1;
      width: 100%;
      max-width: 680px;
      margin: 0 auto;
      padding: 10px 20px 44px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .card {
      width: 100%;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 26px;
      padding: 28px 22px;
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.48);
      animation: fadeUp 0.36s cubic-bezier(0.16, 1, 0.3, 1) both;
      overflow: hidden;
    }

    @media (min-width: 640px) {
      .card { padding: 38px 34px; }
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideNext {
      from { opacity: 0; transform: translateX(26px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slidePrev {
      from { opacity: 0; transform: translateX(-26px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes viz {
      0%, 100% { transform: scaleY(0.24); opacity: 0.6; }
      40% { transform: scaleY(1); opacity: 1; }
      70% { transform: scaleY(0.45); opacity: 0.85; }
    }

    .vinyl-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 22px;
    }

    .album-pair {
      position: relative;
      width: 168px;
      height: 168px;
      display: flex;
      align-items: center;
    }

    .album-cover {
      position: relative;
      z-index: 2;
      width: 152px;
      height: 152px;
      border-radius: 18px;
      background: linear-gradient(145deg, #163a2a 0%, #0f1722 55%, #090b10 100%);
      border: 1px solid rgba(255,255,255,0.14);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 20px 44px rgba(0,0,0,0.65);
      font-size: 3rem;
    }

    .vinyl-disc {
      position: absolute;
      right: -28px;
      width: 136px;
      height: 136px;
      border-radius: 50%;
      background:
        radial-gradient(circle at center, #0b0d12 0 11%, #1ed760 11.5% 18%, #151822 19% 35%, #0d1017 36% 100%),
        repeating-radial-gradient(circle at center, rgba(255,255,255,0.06) 0 1px, transparent 1px 6px);
      border: 1px solid rgba(255,255,255,0.14);
      animation: spin 16s linear infinite;
    }

    .viz {
      margin-top: 18px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: 5px;
      height: 30px;
    }
    .viz span {
      width: 4px;
      border-radius: 99px;
      background: linear-gradient(to top, rgba(30,215,96,0.4), #1ed760, #86efac);
      transform-origin: bottom;
      animation: viz 1.15s ease-in-out infinite;
    }
    .viz.muted span {
      animation: none;
      transform: scaleY(0.24);
      opacity: 0.35;
    }

    .title {
      font-family: 'Kanit', sans-serif;
      font-size: clamp(1.9rem, 5vw, 2.55rem);
      font-weight: 700;
      line-height: 1.2;
      text-align: center;
      margin-bottom: 8px;
      color: #fff;
    }

    .subtitle {
      text-align: center;
      color: #d1d5db;
      font-size: 1rem;
      margin-bottom: 6px;
    }

    .meta {
      text-align: center;
      color: #6b7280;
      font-size: 0.85rem;
      margin-bottom: 24px;
    }

    label.field-label {
      display: block;
      font-size: 0.88rem;
      color: #d1d5db;
      margin-bottom: 8px;
      font-weight: 500;
    }

    .input-text {
      width: 100%;
      padding: 14px 16px;
      background: #0d1017;
      border: 1px solid var(--border);
      border-radius: 14px;
      color: #fff;
      font-size: 0.98rem;
      font-family: inherit;
      outline: none;
      transition: border-color 0.18s ease, box-shadow 0.18s ease;
      margin-bottom: 18px;
    }
    .input-text::placeholder { color: #6b7280; }
    .input-text:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(30,215,96,0.16);
    }

    .btn-primary {
      width: 100%;
      min-height: 52px;
      padding: 14px 20px;
      border: none;
      border-radius: 14px;
      background: var(--accent);
      color: #06210f;
      font-family: 'Kanit', sans-serif;
      font-weight: 600;
      font-size: 1.02rem;
      cursor: pointer;
      transition: transform 0.15s ease, filter 0.15s ease;
    }
    .btn-primary:hover { filter: brightness(1.06); }
    .btn-primary:active { transform: scale(0.985); }

    .btn-secondary {
      width: 100%;
      min-height: 48px;
      padding: 12px 18px;
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 14px;
      background: rgba(0,0,0,0.28);
      color: #f3f4f6;
      font-family: 'Kanit', sans-serif;
      font-weight: 500;
      font-size: 0.96rem;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    .btn-secondary:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.25); }

    .sound-inline {
      margin-top: 12px;
      width: 100%;
      background: none;
      border: none;
      color: var(--muted);
      font-family: inherit;
      font-size: 0.88rem;
      cursor: pointer;
      padding: 6px;
    }
    .sound-inline:hover { color: #fff; }

    .progress-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
      font-size: 0.88rem;
      color: var(--muted);
    }
    .back-btn {
      background: none;
      border: none;
      color: var(--muted);
      cursor: pointer;
      font-size: 0.88rem;
      font-family: inherit;
      padding: 4px 0;
    }
    .back-btn:hover { color: #fff; }
    .back-btn:disabled { opacity: 0.3; pointer-events: none; }

    .progress-track {
      width: 100%;
      height: 6px;
      background: rgba(255,255,255,0.08);
      border-radius: 99px;
      overflow: hidden;
      margin-bottom: 26px;
    }
    .progress-fill {
      height: 100%;
      background: var(--accent);
      border-radius: 99px;
      transition: width 0.32s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .question-text {
      font-family: 'Kanit', sans-serif;
      font-size: clamp(1.3rem, 3.8vw, 1.65rem);
      font-weight: 600;
      line-height: 1.38;
      margin-bottom: 22px;
      color: #fff;
    }

    .options {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .option-btn {
      width: 100%;
      min-height: 60px;
      text-align: left;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 16px;
      background: #0e1119;
      border: 1px solid var(--border);
      border-radius: 16px;
      color: #e5e7eb;
      font-size: 0.96rem;
      cursor: pointer;
      transition: transform 0.14s ease, background 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .option-btn:hover { background: var(--surface-hover); border-color: rgba(255,255,255,0.22); }
    .option-btn.selected {
      background: rgba(30, 215, 96, 0.16);
      border-color: var(--accent);
      color: #fff;
      box-shadow: 0 0 22px rgba(30,215,96,0.18);
      transform: scale(0.99);
    }

    .opt-key {
      flex-shrink: 0;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: rgba(255,255,255,0.06);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: 'Kanit', sans-serif;
      font-weight: 600;
      font-size: 0.92rem;
      color: #d1d5db;
    }
    .option-btn.selected .opt-key {
      background: var(--accent);
      color: #06210f;
    }

    /* Wrapped Result Card */
    .result-emoji {
      font-size: 3.8rem;
      line-height: 1;
      text-align: center;
      margin-bottom: 12px;
    }
    .result-kicker {
      text-align: center;
      font-size: 0.9rem;
      font-weight: 500;
      margin-bottom: 6px;
    }
    .result-title {
      font-family: 'Kanit', sans-serif;
      font-size: clamp(1.7rem, 4.6vw, 2.3rem);
      font-weight: 700;
      text-align: center;
      color: #fff;
      margin-bottom: 8px;
      line-height: 1.24;
    }
    .result-owner {
      text-align: center;
      font-size: 0.95rem;
      color: #e5e7eb;
      margin-bottom: 8px;
    }
    .result-tags {
      text-align: center;
      font-size: 0.85rem;
      font-weight: 500;
      margin-bottom: 16px;
      word-spacing: 6px;
    }
    .result-desc {
      text-align: center;
      font-size: 1rem;
      color: #f3f4f6;
      background: rgba(0,0,0,0.26);
      border: 1px solid rgba(255,255,255,0.10);
      border-radius: 16px;
      padding: 16px;
      margin-bottom: 14px;
    }
    .result-compat {
      text-align: center;
      font-size: 0.92rem;
      color: #d1d5db;
      margin-bottom: 18px;
    }

    .mini-player {
      background: rgba(0,0,0,0.34);
      border: 1px solid rgba(255,255,255,0.10);
      border-radius: 16px;
      padding: 14px 16px;
      margin-bottom: 20px;
    }
    .player-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      gap: 10px;
    }
    .player-title {
      font-family: 'Kanit', sans-serif;
      font-weight: 600;
      font-size: 0.95rem;
      color: #fff;
    }
    .player-sub { font-size: 0.78rem; color: #9ca3af; }
    .player-times {
      display: flex;
      justify-content: space-between;
      font-size: 0.72rem;
      color: #9ca3af;
      margin-top: 5px;
      font-variant-numeric: tabular-nums;
    }
    .player-btn {
      margin-top: 10px;
      width: 100%;
      min-height: 40px;
      border-radius: 10px;
      border: none;
      font-family: 'Kanit', sans-serif;
      font-weight: 600;
      font-size: 0.9rem;
      color: #061812;
      cursor: pointer;
    }

    .bars {
      border-top: 1px solid rgba(255,255,255,0.12);
      padding-top: 16px;
      margin-bottom: 22px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .bar-row {
      display: grid;
      grid-template-columns: 104px 1fr 34px;
      align-items: center;
      gap: 10px;
      font-size: 0.82rem;
      color: #9ca3af;
      font-variant-numeric: tabular-nums;
    }
    .bar-row.winner { color: #fff; font-weight: 600; }
    .bar-track {
      height: 8px;
      border-radius: 99px;
      background: rgba(255,255,255,0.10);
      overflow: hidden;
    }
    .bar-fill {
      height: 100%;
      border-radius: 99px;
      transition: width 0.55s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .actions { display: flex; flex-direction: column; gap: 10px; }
    .tie-note { text-align: center; font-size: 0.78rem; color: #cbd5e1; margin-bottom: 12px; }

    .toast {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      background: #1ed760;
      color: #06210f;
      padding: 12px 20px;
      border-radius: 99px;
      font-family: 'Kanit', sans-serif;
      font-weight: 600;
      font-size: 0.92rem;
      box-shadow: 0 12px 32px rgba(0,0,0,0.45);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      z-index: 50;
      white-space: nowrap;
    }
    .toast.show { opacity: 1; transform: translate(-50%, -4px); }

    footer {
      text-align: center;
      font-size: 0.78rem;
      color: #6b7280;
      padding: 14px 20px 24px;
    }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <header>
    <button id="brandHome" class="brand" type="button">เพลย์ลิสต์บอกนิสัย</button>
    <button id="soundToggle" class="icon-btn" type="button" aria-label="เปิดหรือปิดเสียงคลิก">🔊</button>
  </header>

  <main>
    <!-- Start Screen -->
    <section id="startScreen" class="card">
      <div class="vinyl-stage">
        <div class="album-pair">
          <div class="vinyl-disc" aria-hidden="true"></div>
          <div class="album-cover" aria-hidden="true">🎧</div>
        </div>
        <div id="visualizer" class="viz" aria-hidden="true">
          <span style="height:50%;animation-delay:0ms"></span>
          <span style="height:85%;animation-delay:140ms"></span>
          <span style="height:65%;animation-delay:280ms"></span>
          <span style="height:98%;animation-delay:90ms"></span>
          <span style="height:70%;animation-delay:220ms"></span>
          <span style="height:90%;animation-delay:330ms"></span>
          <span style="height:58%;animation-delay:170ms"></span>
          <span style="height:94%;animation-delay:40ms"></span>
          <span style="height:66%;animation-delay:260ms"></span>
          <span style="height:78%;animation-delay:190ms"></span>
        </div>
      </div>
      <h1 class="title">เพลย์ลิสต์บอกนิสัย</h1>
      <p class="subtitle">ลึกๆ แล้วคุณเป็นคนแบบไหน?</p>
      <p class="meta">5 คำถาม · 4 บุคลิก · เล่นจบใน 1 นาที</p>

      <form id="startForm">
        <label class="field-label" for="playerNameInput">ชื่อเล่น หรือศิลปิน/วงดนตรีที่ชอบ (ไม่บังคับ)</label>
        <input id="playerNameInput" class="input-text" type="text" maxlength="40" placeholder="เช่น มายด์, Ink Waruntorn, BTS..." autocomplete="off" />
        <button class="btn-primary" type="submit">เริ่มเล่นเลย</button>
        <button id="soundInline" class="sound-inline" type="button">🔊 เสียงคลิก: เปิดอยู่</button>
      </form>
    </section>

    <!-- Quiz Screen -->
    <section id="quizScreen" class="card hidden" aria-live="polite">
      <div class="progress-header">
        <button id="backBtn" class="back-btn" type="button">← ย้อนกลับ</button>
        <span id="progressText" style="font-variant-numeric: tabular-nums;">ข้อที่ 1 / 5</span>
      </div>
      <div class="progress-track">
        <div id="progressFill" class="progress-fill" style="width: 20%;"></div>
      </div>
      <div id="questionSlide">
        <h2 id="questionText" class="question-text"></h2>
        <div id="optionsContainer" class="options"></div>
      </div>
    </section>

    <!-- Wrapped Result Screen -->
    <section id="resultScreen" class="card hidden" aria-live="polite">
      <div id="wrappedCapture">
        <div id="resultEmoji" class="result-emoji"></div>
        <div id="resultKicker" class="result-kicker"></div>
        <h2 id="resultTitle" class="result-title"></h2>
        <p id="resultOwner" class="result-owner hidden"></p>
        <p id="resultTags" class="result-tags"></p>
        <p id="resultDesc" class="result-desc"></p>
        <p id="resultCompat" class="result-compat"></p>
        <p id="tieNote" class="tie-note hidden">คะแนนเท่ากัน — ตัดสินด้วยคำตอบข้อที่ 5</p>

        <div class="mini-player">
          <div class="player-top">
            <div>
              <div id="trackTitle" class="player-title"></div>
              <div id="trackArtist" class="player-sub"></div>
            </div>
          </div>
          <div style="height:5px;background:rgba(255,255,255,0.14);border-radius:99px;overflow:hidden;">
            <div id="trackProgress" style="height:100%;width:0%;border-radius:99px;transition:width 0.3s ease;"></div>
          </div>
          <div class="player-times">
            <span id="trackNow">0:42</span>
            <span id="trackTotal">3:42</span>
          </div>
          <button id="playPauseBtn" class="player-btn" type="button">พักเพลงชั่วคราว</button>
        </div>

        <div id="scoreBars" class="bars"></div>
      </div>

      <div class="actions">
        <button id="copyBtn" class="btn-primary" type="button">คัดลอกข้อความไปแชร์</button>
        <button id="savePngBtn" class="btn-secondary" type="button">บันทึกรูปการ์ด (PNG)</button>
        <button id="restartBtn" class="btn-secondary" type="button">เล่นอีกครั้ง</button>
      </div>
    </section>
  </main>

  <footer>เล่นฟรี ทำงานบนเบราว์เซอร์ทั้งหมด · ไม่เก็บข้อมูลส่วนตัว</footer>
  <div id="toast" class="toast" role="status">คัดลอกข้อความแล้ว</div>

  <script>
    const QUESTIONS = [
      { q: 'เวลาเปิดแอปฟังเพลง สิ่งแรกที่กดเข้าไปคือ?', opts: [['A','เพลงนอกกระแสที่เพิ่งค้นพบ'],['B','ชาร์ตเพลงฮิตติดเทรนด์ หรือเพลงเมน'],['C','เพลงบีตหนักๆ ปลุกพลัง'],['D','เพลงเก่าคุ้นหู หรือเพลงคลอเบาๆ']] },
      { q: 'ถ้าได้ไปคอนเสิร์ตศิลปินที่ชอบ คุณจะเป็นคนแบบไหน?', opts: [['A','ยืนโยกเบาๆ มุมสงบๆ อินกับดนตรี'],['B','จัดเต็มพร็อพ ร้องตามได้ทุกท่อน'],['C','กระโดดสุดตัวอยู่แถวหน้า ปลดปล่อยพลัง'],['D','นั่งฟังสบายๆ ซึมซับเสียงร้องสด']] },
      { q: 'ท่อนไหนของเพลงที่ทำให้คุณตกหลุมรักได้ง่ายที่สุด?', opts: [['A','เนื้อเพลงความหมายลึกซึ้ง ตีความได้'],['B','ท่อนฮุคติดหู ร้องตามได้เลย'],['C','จังหวะดนตรีเดือดๆ หรือท่อนแร็ปโฟลว์ลื่นๆ'],['D','เสียงร้องนุ่มๆ ใสๆ กับเมโลดี้อบอุ่น']] },
      { q: 'เวลาเจอเรื่องนอยด์ๆ คุณจะเลือกเปิดเพลงแบบไหน?', opts: [['A','เพลงเศร้าดิ่งๆ เอาให้สุด'],['B','เพลงจังหวะสนุกๆ ให้ลืมเรื่องเครียด'],['C','เพลงจังหวะหนักๆ ระบายอารมณ์'],['D','เพลงความหมายดีๆ เหมือนมีเพื่อนปลอบ']] },
      { q: 'ถ้าต้องแชร์เพลงลงสตอรี่ คุณมักจะเลือกเพลงแบบไหน?', opts: [['A','เพลงที่คนไม่ค่อยรู้จัก แต่รู้สึกว่านี่แหละตัวเรา'],['B','เพลงไวรัล หรือเพลงคัฟเวอร์เพราะๆ'],['C','เพลงเท่ๆ เข้ากับมู้ดรูปถ่าย'],['D','เพลงบรรยากาศดีๆ บอกความในใจเนียนๆ']] }
    ];

    const RESULTS = {
      A: { emoji:'🎧', title:'นักเดินทางในโลกส่วนตัว', genre:'สายอินดี้', short:'อินดี้', desc:'ช่างสังเกต โลกส่วนตัวสูง มีรสนิยมชัดเจน ไม่ตามกระแส แต่จริงใจสุดๆ', compat:'สายชิลล์ R&B', color:'#2dd4bf', grad:'linear-gradient(155deg,#0d2f32 0%,#101926 50%,#0b0d12 100%)', glow:'radial-gradient(circle at 20% 10%, rgba(45,212,191,0.28), transparent 55%)', tags:['#เพลย์ลิสต์บอกนิสัย','#สายอินดี้','#นักเดินทางในโลกส่วนตัว'], track:'Midnight Train & Earphones', artist:'Indie Mood', dur:222 },
      B: { emoji:'✨', title:'ตัวตึงสายเอนเตอร์เทน', genre:'สายป็อป/ไอดอล', short:'ป็อป/ไอดอล', desc:'สดใส มีพลังบวก ใส่ใจคนรอบข้าง รักใครทุ่มเทเต็มร้อย', compat:'สายร็อก/ฮิปฮอป', color:'#fb7185', grad:'linear-gradient(155deg,#3a1525 0%,#231426 50%,#0b0d12 100%)', glow:'radial-gradient(circle at 20% 10%, rgba(251,113,133,0.28), transparent 55%)', tags:['#เพลย์ลิสต์บอกนิสัย','#สายป็อปไอดอล','#ตัวตึงสายเอนเตอร์เทน'], track:'Encore Lights & Confetti', artist:'Pop Anthem', dur:196 },
      C: { emoji:'🔥', title:'นักสู้ผู้ตรงไปตรงมา', genre:'สายร็อก/ฮิปฮอป', short:'ร็อก/ฮิปฮอป', desc:'ชัดเจน รักอิสระ กล้าแสดงออก ลุยสุดทางและรักเพื่อนมาก', compat:'สายป็อป/ไอดอล', color:'#f97316', grad:'linear-gradient(155deg,#3b1b0d 0%,#241214 50%,#0b0d12 100%)', glow:'radial-gradient(circle at 20% 10%, rgba(249,115,22,0.30), transparent 55%)', tags:['#เพลย์ลิสต์บอกนิสัย','#สายร็อกฮิปฮอป','#นักสู้ผู้ตรงไปตรงมา'], track:'Front Row Overdrive', artist:'Heavy Beat', dur:178 },
      D: { emoji:'☕', title:'ที่พักใจของทุกคน', genre:'สาย R&B/โซล', short:'R&B/โซล', desc:'อบอุ่น ใจเย็น เป็นผู้ฟังที่ดี อยู่ใกล้แล้วสบายใจ', compat:'สายอินดี้', color:'#eab308', grad:'linear-gradient(155deg,#32240c 0%,#1f1812 50%,#0b0d12 100%)', glow:'radial-gradient(circle at 20% 10%, rgba(234,179,8,0.26), transparent 55%)', tags:['#เพลย์ลิสต์บอกนิสัย','#สายRNBโซล','#ที่พักใจของทุกคน'], track:'Warm Latte After Rain', artist:'Soul Comfort', dur:245 }
    };

    let currentIdx = 0, answers = [], playerName = '', soundOn = true, isAdvancing = false, audioCtx = null;
    let isPlaying = true, elapsedSec = 42, playerTimer = null, activeDur = 222, lastShareText = '';

    const $ = id => document.getElementById(id);
    const fmt = s => Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2,'0');

    function tone(freq, dur, delay, vol) {
      if (!soundOn) return;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const t = audioCtx.currentTime + (delay || 0);
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol || 0.05, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t); o.stop(t + dur + 0.02);
      } catch (e) {}
    }

    function showToast(msg) {
      $('toast').textContent = msg;
      $('toast').classList.add('show');
      clearTimeout(window.__t);
      window.__t = setTimeout(() => $('toast').classList.remove('show'), 2200);
    }

    function showScreen(el) {
      ['startScreen','quizScreen','resultScreen'].forEach(id => $(id).classList.add('hidden'));
      el.classList.remove('hidden');
      if (el !== $('resultScreen')) {
        clearInterval(playerTimer);
        document.body.style.backgroundImage = '';
      }
    }

    function renderQuestion(dir) {
      const q = QUESTIONS[currentIdx];
      $('progressText').textContent = 'ข้อที่ ' + (currentIdx + 1) + ' / ' + QUESTIONS.length;
      $('progressFill').style.width = (((currentIdx + 1) / QUESTIONS.length) * 100) + '%';
      $('backBtn').disabled = currentIdx === 0;
      const slide = $('questionSlide');
      slide.style.animation = 'none';
      void slide.offsetWidth;
      slide.style.animation = (dir === 'back' ? 'slidePrev' : 'slideNext') + ' 0.34s cubic-bezier(0.16,1,0.3,1) both';
      $('questionText').textContent = q.q;
      const box = $('optionsContainer');
      box.innerHTML = '';
      q.opts.forEach(([k, label], i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'option-btn' + (answers[currentIdx] === k ? ' selected' : '');
        const ks = document.createElement('span'); ks.className = 'opt-key'; ks.textContent = k;
        const ts = document.createElement('span'); ts.textContent = label;
        b.appendChild(ks); b.appendChild(ts);
        b.addEventListener('click', () => selectOption(k, b, i));
        box.appendChild(b);
      });
    }

    function selectOption(key, btn, idx) {
      if (isAdvancing) return;
      isAdvancing = true;
      answers[currentIdx] = key;
      document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      tone([440, 494, 523, 587][idx], 0.14, 0, 0.05);
      setTimeout(() => {
        if (currentIdx < QUESTIONS.length - 1) {
          currentIdx++;
          renderQuestion('next');
        } else {
          renderResult();
        }
        isAdvancing = false;
      }, 300);
    }

    function startPlayerTimer() {
      clearInterval(playerTimer);
      playerTimer = setInterval(() => {
        if (!isPlaying) return;
        elapsedSec = (elapsedSec + 1 >= activeDur) ? 0 : elapsedSec + 1;
        $('trackNow').textContent = fmt(elapsedSec);
        $('trackProgress').style.width = ((elapsedSec / activeDur) * 100) + '%';
      }, 1000);
    }

    function renderResult() {
      const counts = { A:0, B:0, C:0, D:0 };
      answers.forEach(a => counts[a]++);
      const maxVal = Math.max(counts.A, counts.B, counts.C, counts.D);
      const leaders = ['A','B','C','D'].filter(k => counts[k] === maxVal);
      const isTie = leaders.length > 1;
      const winKey = isTie ? answers[4] : leaders[0];
      const r = RESULTS[winKey];

      $('resultScreen').style.background = r.grad;
      $('resultScreen').style.borderColor = r.color + '66';
      document.body.style.backgroundImage = r.glow;

      $('resultEmoji').textContent = r.emoji;
      $('resultKicker').textContent = 'ผลลัพธ์ของคุณ · ' + r.genre;
      $('resultKicker').style.color = r.color;
      $('resultTitle').textContent = r.title;
      const ownerEl = $('resultOwner');
      if (playerName) { ownerEl.textContent = 'เพลย์ลิสต์ของ ' + playerName; ownerEl.classList.remove('hidden'); }
      else { ownerEl.classList.add('hidden'); }
      $('resultTags').textContent = r.tags.join('  ');
      $('resultTags').style.color = r.color;
      $('resultDesc').textContent = r.desc;
      $('resultCompat').innerHTML = 'คู่หูที่เข้ากันได้ดี: <strong style="color:#fff;">' + r.compat + '</strong>';
      $('tieNote').classList.toggle('hidden', !isTie);

      activeDur = r.dur; elapsedSec = 42; isPlaying = true;
      $('trackTitle').textContent = r.track;
      $('trackArtist').textContent = playerName ? 'เพลย์ลิสต์ของ ' + playerName : r.artist;
      $('trackTotal').textContent = fmt(r.dur);
      $('trackNow').textContent = fmt(elapsedSec);
      $('trackProgress').style.width = ((elapsedSec / activeDur) * 100) + '%';
      $('trackProgress').style.background = r.color;
      $('playPauseBtn').style.background = r.color;
      $('playPauseBtn').textContent = 'พักเพลงชั่วคราว';
      startPlayerTimer();

      const bars = $('scoreBars'); bars.innerHTML = '';
      ['A','B','C','D'].forEach(k => {
        const info = RESULTS[k];
        const row = document.createElement('div');
        row.className = 'bar-row' + (k === winKey ? ' winner' : '');
        row.innerHTML = '<span>' + k + ' · ' + info.short + '</span><div class="bar-track"><div class="bar-fill" style="width:' + ((counts[k]/5)*100) + '%;background:' + (k===winKey ? info.color : 'rgba(255,255,255,0.28)') + ';"></div></div><span style="text-align:right;">' + counts[k] + '/5</span>';
        bars.appendChild(row);
      });

      const intro = playerName ? 'ผลทายนิสัยจากเพลย์ลิสต์ของ "' + playerName + '"' : 'ผลทายนิสัยจากเพลย์ลิสต์ของฉัน';
      lastShareText = [intro + ' 🎵', 'ได้ฉายา: ' + r.emoji + ' ' + r.title + ' (' + r.genre + ')', '"' + r.desc + '"', 'คู่หูที่เข้ากันได้ดี: ' + r.compat, r.tags.join(' '), '', 'ลองเล่นกันดูนะ: เพลย์ลิสต์บอกนิสัย — ลึกๆ แล้วคุณเป็นคนแบบไหน?'].join('\\n');

      showScreen($('resultScreen'));
      tone(262, 0.45, 0, 0.04); tone(330, 0.45, 0.07, 0.04); tone(392, 0.55, 0.14, 0.04); tone(494, 0.6, 0.21, 0.04);
    }

    function syncSoundUi() {
      $('soundToggle').textContent = soundOn ? '🔊' : '🔇';
      $('soundInline').textContent = soundOn ? '🔊 เสียงคลิก: เปิดอยู่' : '🔇 เสียงคลิก: ปิดอยู่';
      $('visualizer').classList.toggle('muted', !soundOn);
    }

    $('soundToggle').addEventListener('click', () => { soundOn = !soundOn; syncSoundUi(); });
    $('soundInline').addEventListener('click', () => { soundOn = !soundOn; syncSoundUi(); });
    $('brandHome').addEventListener('click', () => showScreen($('startScreen')));

    $('startForm').addEventListener('submit', e => {
      e.preventDefault();
      playerName = $('playerNameInput').value.trim();
      currentIdx = 0; answers = [];
      tone(392, 0.14, 0, 0.05); tone(523, 0.2, 0.06, 0.05);
      renderQuestion('next');
      showScreen($('quizScreen'));
    });

    $('backBtn').addEventListener('click', () => {
      if (currentIdx > 0 && !isAdvancing) {
        currentIdx--; tone(330, 0.1, 0, 0.04); renderQuestion('back');
      }
    });

    $('playPauseBtn').addEventListener('click', () => {
      isPlaying = !isPlaying;
      $('playPauseBtn').textContent = isPlaying ? 'พักเพลงชั่วคราว' : 'เล่นเพลย์ลิสต์';
      tone(isPlaying ? 587 : 392, 0.1, 0, 0.04);
    });

    $('copyBtn').addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(lastShareText); }
        else { const ta = document.createElement('textarea'); ta.value = lastShareText; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); }
        tone(587, 0.1, 0, 0.04); tone(784, 0.16, 0.06, 0.04);
        showToast('คัดลอกข้อความแล้ว นำไปแชร์ได้เลย');
      } catch (e) { showToast('ไม่สามารถคัดลอกได้ กรุณาลองอีกครั้ง'); }
    });

    $('savePngBtn').addEventListener('click', async () => {
      if (typeof window.html2canvas !== 'function') {
        showToast('กำลังโหลดตัวสร้างรูป กรุณาลองอีกครั้ง');
        return;
      }
      try {
        const canvas = await window.html2canvas($('resultScreen'), { scale: 2, backgroundColor: '#0b0d12', useCORS: true });
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = 'playlist-wrapped.png';
        document.body.appendChild(link); link.click(); document.body.removeChild(link);
        tone(587, 0.1, 0, 0.04);
        showToast('บันทึกรูปการ์ด (PNG) เรียบร้อยแล้ว');
      } catch (e) { showToast('ไม่สามารถบันทึกรูปได้ กรุณาลองอีกครั้ง'); }
    });

    $('restartBtn').addEventListener('click', () => showScreen($('startScreen')));
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtmlFile() {
  const html = generateStandaloneHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'playlist-personality-quiz.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
