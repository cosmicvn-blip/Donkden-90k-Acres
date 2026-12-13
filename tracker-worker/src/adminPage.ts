export function renderLoginHtml(errorMsg = ''): string {
  const safeErr = errorMsg
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Donkden 90k Acres — Private Analytics Access</title>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body {
      margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 16px;
      background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,168,78,.14), transparent), #070A0E;
      color: #E2E8F0; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    .card {
      width: 100%; max-width: 400px; background: #0E141D; border: 1px solid #223044;
      border-radius: 22px; padding: 28px; box-shadow: 0 24px 48px rgba(0,0,0,.6);
    }
    .badge {
      display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: .04em;
      color: #E9CA7A; background: rgba(212,168,78,.14); border: 1px solid rgba(212,168,78,.35);
      padding: 4px 10px; border-radius: 999px; margin-bottom: 12px;
    }
    h1 { margin: 0 0 6px; font-size: 20px; font-weight: 800; color: #fff; }
    p { margin: 0 0 20px; font-size: 13px; color: #94A3B8; line-height: 1.5; }
    label { display: block; font-size: 12px; font-weight: 700; color: #CBD5E1; margin-bottom: 8px; }
    input {
      width: 100%; padding: 12px 14px; border-radius: 12px; border: 1px solid #2B3B52;
      background: #070A0E; color: #fff; font-size: 14px; outline: none; margin-bottom: 14px;
    }
    input:focus { border-color: #D4A84E; }
    button {
      width: 100%; padding: 12px; border: 0; border-radius: 12px; cursor: pointer;
      background: linear-gradient(90deg, #E9CA7A, #B8892F); color: #070A0E;
      font-weight: 800; font-size: 14px;
    }
    button:hover { filter: brightness(1.06); }
    .err {
      background: rgba(244,63,94,.12); border: 1px solid rgba(244,63,94,.35);
      color: #FDA4AF; font-size: 12px; padding: 10px 12px; border-radius: 10px; margin-bottom: 14px;
    }
  </style>
</head>
<body>
  <form class="card" method="POST" action="/admin/login">
    <span class="badge">DONKDEN PRIVATE ACCESS</span>
    <h1>Visitor & IP Analytics</h1>
    <p>Trang thống kê riêng tư chỉ dành cho chủ sở hữu Donkden 90k Acres.</p>
    ${safeErr ? `<div class="err">${safeErr}</div>` : ''}
    <label for="secret">Mật khẩu quản trị (Admin Secret)</label>
    <input id="secret" name="secret" type="password" autocomplete="current-password" placeholder="••••••••••••" required autofocus />
    <button type="submit">Mở khóa trang thống kê</button>
  </form>
</body>
</html>`;
}

export function renderDashboardHtml(): string {
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Donkden 90k Acres — Private IP & Traffic Dashboard</title>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body {
      margin: 0; min-height: 100vh;
      background: radial-gradient(ellipse 80% 45% at 50% -15%, rgba(212,168,78,.09), transparent), #070A0E;
      color: #E2E8F0; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    .wrap { max-width: 1240px; margin: 0 auto; padding: 20px 16px 48px; }
    .topbar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
      background: #0E141D; border: 1px solid #223044; border-radius: 20px; padding: 16px 20px; margin-bottom: 20px;
    }
    .brand { display: flex; flex-direction: column; gap: 3px; }
    .brand-tag { font-size: 11px; font-weight: 800; color: #E9CA7A; letter-spacing: .05em; }
    .brand h1 { margin: 0; font-size: 20px; font-weight: 800; color: #fff; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .btn {
      border: 1px solid #2B3B52; background: #090D13; color: #E2E8F0;
      padding: 8px 13px; border-radius: 10px; font-size: 12px; font-weight: 700; cursor: pointer;
      text-decoration: none; display: inline-flex; align-items: center; gap: 6px;
    }
    .btn:hover { border-color: #D4A84E; color: #fff; }
    .btn-gold { background: #D4A84E; color: #070A0E; border-color: #E9CA7A; }
    .btn-gold:hover { filter: brightness(1.08); color: #070A0E; }
    .btn-danger { border-color: rgba(244,63,94,.4); color: #FDA4AF; }
    .btn-danger:hover { background: rgba(244,63,94,.14); border-color: #F43F5E; }
    .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; margin-bottom: 20px; }
    .kpi {
      background: #0E141D; border: 1px solid #1E293B; border-radius: 18px; padding: 18px;
    }
    .kpi-label { font-size: 11px; font-weight: 700; color: #94A3B8; text-transform: uppercase; letter-spacing: .04em; }
    .kpi-val { font-size: 28px; font-weight: 800; color: #E9CA7A; margin-top: 6px; font-variant-numeric: tabular-nums; }
    .kpi-sub { font-size: 11px; color: #64748B; margin-top: 4px; }
    .grid { display: grid; grid-template-columns: 320px minmax(0, 1fr); gap: 18px; }
    @media (max-width: 960px) { .grid { grid-template-columns: 1fr; } }
    .panel {
      background: #0E141D; border: 1px solid #1E293B; border-radius: 20px; overflow: hidden;
    }
    .panel-head {
      padding: 14px 18px; border-bottom: 1px solid #1E293B; display: flex; flex-wrap: wrap;
      align-items: center; justify-content: space-between; gap: 10px; background: #0B1017;
    }
    .panel-head h2 { margin: 0; font-size: 14px; font-weight: 800; color: #F8FAFC; }
    .search {
      background: #070A0E; border: 1px solid #2B3B52; color: #fff; border-radius: 10px;
      padding: 7px 12px; font-size: 12px; min-width: 220px; outline: none;
    }
    .search:focus { border-color: #D4A84E; }
    .country-list { padding: 14px 18px; display: flex; flex-direction: column; gap: 12px; }
    .country-row { display: flex; flex-direction: column; gap: 5px; }
    .country-meta { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; }
    .bar-bg { height: 6px; background: #070A0E; border-radius: 999px; overflow: hidden; }
    .bar-fill { height: 100%; background: linear-gradient(90deg, #D4A84E, #34D399); border-radius: 999px; }
    .table-wrap { overflow-x: auto; max-height: 620px; overflow-y: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
    th {
      position: sticky; top: 0; background: #090D13; color: #94A3B8; font-weight: 700;
      padding: 11px 14px; border-bottom: 1px solid #1E293B; white-space: nowrap;
    }
    td { padding: 10px 14px; border-bottom: 1px solid #16202F; vertical-align: top; }
    tr:hover td { background: #121B28; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .ip-pill {
      display: inline-block; padding: 3px 8px; border-radius: 8px; font-weight: 700;
      background: rgba(212,168,78,.14); color: #F5E4B8; border: 1px solid rgba(212,168,78,.3);
    }
    .geo { color: #6EE7B7; font-weight: 600; }
    .muted { color: #94A3B8; font-size: 11px; }
    .empty { padding: 36px; text-align: center; color: #64748B; font-size: 13px; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="topbar">
      <div class="brand">
        <span class="brand-tag">DONKDEN 90K ACRES · PRIVATE ANALYTICS</span>
        <h1>Bảng Theo Dõi Truy Cập &amp; IP Người Dùng</h1>
      </div>
      <div class="actions">
        <button class="btn btn-gold" id="refreshBtn">Làm mới</button>
        <a class="btn" href="/admin/api/export.csv">Xuất CSV</a>
        <button class="btn btn-danger" id="clearBtn">Xóa log</button>
        <form method="POST" action="/admin/logout" style="margin:0">
          <button class="btn" type="submit">Đăng xuất</button>
        </form>
      </div>
    </div>

    <div class="kpis">
      <div class="kpi">
        <div class="kpi-label">Tổng lượt truy cập</div>
        <div class="kpi-val" id="kpiTotal">—</div>
        <div class="kpi-sub">Total page visits</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">IP duy nhất</div>
        <div class="kpi-val" id="kpiUnique" style="color:#34D399">—</div>
        <div class="kpi-sub">Unique visitor IPs</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">Hôm nay (VN UTC+7)</div>
        <div class="kpi-val" id="kpiToday" style="color:#38BDF8">—</div>
        <div class="kpi-sub">Visits today</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">Quốc gia / Vùng</div>
        <div class="kpi-val" id="kpiCountries" style="color:#F8FAFC">—</div>
        <div class="kpi-sub">Detected countries</div>
      </div>
    </div>

    <div class="grid">
      <section class="panel">
        <div class="panel-head">
          <h2>Thống kê theo Quốc gia</h2>
        </div>
        <div id="countryList" class="country-list">
          <div class="empty">Đang tải...</div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2>Lịch sử IP &amp; Vị trí (200 lượt gần nhất)</h2>
          <input id="filterInput" class="search" type="search" placeholder="Lọc theo IP, thành phố, quốc gia, ISP..." />
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Thời gian (VN)</th>
                <th>Địa chỉ IP</th>
                <th>Vị trí (Quốc gia / Thành phố)</th>
                <th>Nhà mạng (ISP)</th>
                <th>Thiết bị &amp; Ngôn ngữ</th>
              </tr>
            </thead>
            <tbody id="logsBody">
              <tr><td colspan="5" class="empty">Đang tải dữ liệu...</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>

  <script>
    let allLogs = [];

    function formatVnTime(iso) {
      try {
        return new Intl.DateTimeFormat('vi-VN', {
          timeZone: 'Asia/Ho_Chi_Minh',
          year: 'numeric', month: '2-digit', day: '2-digit',
          hour: '2-digit', minute: '2-digit', second: '2-digit'
        }).format(new Date(iso));
      } catch {
        return iso || '';
      }
    }

    function summarizeUa(ua) {
      if (!ua) return 'Unknown';
      const os = /iPhone|iPad/i.test(ua) ? 'iOS'
        : /Android/i.test(ua) ? 'Android'
        : /Windows/i.test(ua) ? 'Windows'
        : /Mac OS/i.test(ua) ? 'macOS'
        : /Linux/i.test(ua) ? 'Linux' : 'Other';
      const browser = /Edg/i.test(ua) ? 'Edge'
        : /Chrome/i.test(ua) ? 'Chrome'
        : /Safari/i.test(ua) ? 'Safari'
        : /Firefox/i.test(ua) ? 'Firefox' : 'Browser';
      return os + ' · ' + browser;
    }

    function renderCountries(countries, total) {
      const root = document.getElementById('countryList');
      root.textContent = '';
      if (!countries.length) {
        const empty = document.createElement('div');
        empty.className = 'empty';
        empty.textContent = 'Chưa có lượt truy cập nào.';
        root.appendChild(empty);
        return;
      }
      const max = Math.max(1, total || countries[0].visits);
      for (const c of countries) {
        const row = document.createElement('div');
        row.className = 'country-row';

        const meta = document.createElement('div');
        meta.className = 'country-meta';

        const nameSpan = document.createElement('span');
        nameSpan.textContent = c.country || 'Unknown';

        const countSpan = document.createElement('span');
        countSpan.className = 'mono';
        countSpan.style.color = '#E9CA7A';
        countSpan.textContent = c.visits + ' (' + c.unique_ips + ' IP)';

        meta.append(nameSpan, countSpan);

        const barBg = document.createElement('div');
        barBg.className = 'bar-bg';
        const barFill = document.createElement('div');
        barFill.className = 'bar-fill';
        barFill.style.width = Math.max(4, Math.round((c.visits / max) * 100)) + '%';
        barBg.appendChild(barFill);

        row.append(meta, barBg);
        root.appendChild(row);
      }
    }

    function renderLogs(filterText) {
      const tbody = document.getElementById('logsBody');
      tbody.textContent = '';
      const q = (filterText || '').trim().toLowerCase();
      const rows = allLogs.filter(r => {
        if (!q) return true;
        return [r.ip, r.country, r.region, r.city, r.isp, r.user_agent, r.lang_mode]
          .some(v => String(v || '').toLowerCase().includes(q));
      });

      if (!rows.length) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 5;
        td.className = 'empty';
        td.textContent = 'Không có dữ liệu phù hợp.';
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
      }

      for (const r of rows) {
        const tr = document.createElement('tr');

        const tdTime = document.createElement('td');
        tdTime.className = 'mono muted';
        tdTime.style.whiteSpace = 'nowrap';
        tdTime.textContent = formatVnTime(r.visited_at);

        const tdIp = document.createElement('td');
        const ipPill = document.createElement('span');
        ipPill.className = 'mono ip-pill';
        ipPill.textContent = r.ip || '-';
        tdIp.appendChild(ipPill);

        const tdGeo = document.createElement('td');
        const geoMain = document.createElement('div');
        geoMain.className = 'geo';
        const parts = [r.city, r.region, r.country].filter(Boolean);
        geoMain.textContent = parts.length ? parts.join(', ') : 'Unknown';
        const tzSub = document.createElement('div');
        tzSub.className = 'muted';
        tzSub.textContent = r.timezone || '';
        tdGeo.append(geoMain, tzSub);

        const tdIsp = document.createElement('td');
        tdIsp.textContent = r.isp || '-';

        const tdDev = document.createElement('td');
        const devMain = document.createElement('div');
        devMain.textContent = summarizeUa(r.user_agent) + (r.lang_mode ? ' · [' + r.lang_mode.toUpperCase() + ']' : '');
        const refSub = document.createElement('div');
        refSub.className = 'muted';
        refSub.textContent = r.referrer ? ('Ref: ' + r.referrer) : (r.path || '/');
        tdDev.append(devMain, refSub);

        tr.append(tdTime, tdIp, tdGeo, tdIsp, tdDev);
        tbody.appendChild(tr);
      }
    }

    async function loadStats() {
      const res = await fetch('/admin/api/stats');
      if (res.status === 401) {
        location.reload();
        return;
      }
      const data = await res.json();
      document.getElementById('kpiTotal').textContent = data.summary.totalVisits;
      document.getElementById('kpiUnique').textContent = data.summary.uniqueIps;
      document.getElementById('kpiToday').textContent = data.summary.todayVisits;
      document.getElementById('kpiCountries').textContent = data.countries.length;
      renderCountries(data.countries, data.summary.totalVisits);
      allLogs = data.recentLogs || [];
      renderLogs(document.getElementById('filterInput').value);
    }

    document.getElementById('refreshBtn').onclick = loadStats;
    document.getElementById('filterInput').oninput = (e) => renderLogs(e.target.value);
    document.getElementById('clearBtn').onclick = async () => {
      if (!confirm('Xóa toàn bộ lịch sử IP đã lưu?')) return;
      await fetch('/admin/api/logs', { method: 'DELETE' });
      loadStats();
    };

    loadStats();
  </script>
</body>
</html>`;
}
