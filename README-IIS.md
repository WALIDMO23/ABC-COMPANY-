# ABC Company Portal — IIS Deployment Guide (Windows Server / MCSA Project)

A complete, self-contained, **100% offline-ready** internal web portal branded for **ABC Company**, ready to extract and host on **Microsoft IIS (Windows Server 2016 / 2019 / 2022)**.

## Demo Login Credentials
- **Employee Code / Username:** `1042` (or `ahmed.m`)
- **Password:** `abc123`
- **Customize Data:** Edit [`js/data.js`](js/data.js) to change the employee profile, requests, notifications, and branch directory.

## What's Inside
```
abc-company-portal-iis/
├── index.html             # Main SPA shell (RTL Arabic / LTR English)
├── web.config             # IIS configuration (MIME types, default doc, security headers, caching)
├── manifest.webmanifest   # Web app manifest
├── favicon.svg            # ABC Company icon
├── assets/
│   ├── abc-logo.jpg       # ABC Company full logo (Login page)
│   ├── abc-mark.svg       # ABC Company circular monogram (Sidebar / Boot)
│   └── brand-logo.svg     # ABC Company print header logo
├── css/
│   ├── themes.css         # 8 themes (ABC Navy Light/Dark, Citron, Matcha, Cream Teal, Azure, Slate Night, NeoFlow)
│   └── app.css            # Responsive desktop & mobile styles + print layout
├── js/
│   ├── data.js            # All demo data (customize here)
│   ├── icons.js           # Inline SVG icon library
│   ├── theme.js           # Light/Dark & theme persistence
│   ├── store.js           # LocalStorage state manager
│   ├── pages.js           # Login, My Requests, Request Detail, Account, Notifications, Branches, Overview, CS, HR
│   └── app.js             # Shell, multi-tab bar, sidebar, hash router, modals, popovers
└── README-IIS.md          # This deployment guide
```

---

## Step-by-Step IIS Setup (English)

1. **Install IIS Role (PowerShell as Administrator):**
   ```powershell
   Install-WindowsFeature -Name Web-Server -IncludeManagementTools
   ```

2. **Copy & Extract Files:**
   Extract `abc-company-portal-iis.zip` to:
   ```
   C:\inetpub\wwwroot\abc-portal
   ```
   Confirm `index.html` and `web.config` are directly inside `C:\inetpub\wwwroot\abc-portal`.

3. **Grant Read Permissions to IIS:**
   ```powershell
   icacls "C:\inetpub\wwwroot\abc-portal" /grant "IIS_IUSRS:(OI)(CI)RX" /T
   ```

4. **Create the Website in IIS Manager (`inetmgr`):**
   - Right-click **Sites** → **Add Website…**
   - **Site name:** `ABCPortal`
   - **Physical path:** `C:\inetpub\wwwroot\abc-portal`
   - **Binding:**
     - Option A (Host header with DNS): Type `http`, IP `All Unassigned`, Port `80`, Host name `portal.abc-company.local`
     - Option B (Dedicated port for quick lab test): Type `http`, Port `8080`, Host name empty
   - Click **Application Pools** → double-click `ABCPortal` → set **.NET CLR version** to **No Managed Code**.

5. **Add DNS Record (for MCSA Domain Controller):**
   On your DNS Server (Active Directory), create an **A Record**:
   - Name: `portal`
   - Domain: `abc-company.local`
   - IP Address: Your IIS Server's static IP

6. **Allow HTTP Through Windows Firewall:**
   ```powershell
   New-NetFirewallRule -DisplayName "ABC Portal HTTP 80" -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow
   ```

7. **Open in Browser:**
   Visit `http://portal.abc-company.local` (or `http://<Server-IP>:8080`).

> **Note:** No IIS URL Rewrite module is required because the portal uses hash routing (`#/requests`, `#/branches`, `#/account`, etc.).

---

## خطوات الرفع على خادم IIS (بالعربية)

1. ثبّت دور خادم الويب **IIS** على Windows Server من `Server Manager` أو بأمر PowerShell أعلاه.
2. فك ضغط ملف `abc-company-portal-iis.zip` داخل المسار:
   `C:\inetpub\wwwroot\abc-portal`
3. افتح **IIS Manager** (`inetmgr`) ← كليك يمين على **Sites** ← **Add Website**.
4. اكتب اسم الموقع `ABCPortal`، واختر المسار الفعلي `C:\inetpub\wwwroot\abc-portal`.
5. اضبط الـ **Binding** على بورت `80` (مع اسم نطاق مثل `portal.abc-company.local` مضاف في الـ **DNS**)، أو استخدم بورت `8080` للتجربة المباشرة.
6. من **Application Pools** ← اختر `ABCPortal` ← غيّر `.NET CLR version` إلى **No Managed Code**.
7. تأكد من إعطاء صلاحية القراءة لمستخدم `IIS_IUSRS` وفتح البورت في جدار الحماية (Firewall).
8. افتح المتصفح على الرابط وسجّل الدخول بكود `1042` وكلمة المرور `abc123`.
