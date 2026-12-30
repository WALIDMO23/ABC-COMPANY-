# ABC Company Website — IIS Lab Deployment

This repository contains a static HTML, CSS, and vanilla JavaScript website for an internal IIS lab. It has no application server, database, required external service dependency, Active Directory integration, or secure authentication. Browser state and demo submissions are stored in `localStorage` on the current device only.

The demo sign-in is `1042` (or `ahmed.m`) / `abc123`. It is not a security boundary and must not be used to protect real company data.

## Package contents

The deployable ZIP mirrors the repository layout:

```text
index.html
web.config
manifest.webmanifest
assets/
css/
js/
```

Keep the directory structure intact when copying the site. `index.html` references local files under `assets/`, `css/`, and `js/`.

## IIS setup

1. Install IIS if it is not already present:

   ```powershell
   Install-WindowsFeature -Name Web-Server -IncludeManagementTools
   ```

2. Extract `abc-company-portal-iis.zip` to:

   ```text
   C:\inetpub\wwwroot\abc-portal
   ```

   Confirm that `index.html` and `web.config` are directly inside this directory, with `assets`, `css`, and `js` beside them.

3. Grant the IIS read/execute access needed for static files:

   ```powershell
   icacls "C:\inetpub\wwwroot\abc-portal" /grant "IIS_IUSRS:(OI)(CI)RX" /T
   ```

4. In IIS Manager, add a website named `ABCPortal` with physical path `C:\inetpub\wwwroot\abc-portal`. Use an application pool set to **No Managed Code**.

5. For the lab binding, use HTTP on port 80 with host name `portal.abc.local`. The corresponding internal DNS A record should resolve `portal.abc.local` to the authorized IIS host address (`192.168.1.4` in the described lab). Do not change DNS without approval.

6. If approved for the lab, allow inbound HTTP:

   ```powershell
   New-NetFirewallRule -DisplayName "ABC Portal HTTP 80" -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow
   ```

7. Open `http://portal.abc.local`.

## Configuration and security notes

- `web.config` sets `index.html` as the default document, disables directory browsing, configures static MIME types and compression, and retains basic response headers.
- Hash-based navigation does not require IIS URL Rewrite.
- This package does **not** configure HTTPS, a certificate, Windows Authentication, Active Directory, or server-side access control. HTTP is for a controlled lab only; do not claim the demo login protects the site.
- The site has no server-side persistence. `localStorage` data is specific to one browser profile and is not shared with other employees.
- Do not place real credentials, customer details, employee records, or operational announcements in the demo.
- WEBSERVER.ABC.LOCAL is also described as a Domain Controller. Hosting a website on a Domain Controller increases risk; keep the site internal and use only least-privilege IIS access. Prefer a separate web server for any production use.
- HTTPS requires an approved certificate and IIS HTTPS binding configured by the administrator. This document does not assert that HTTPS is configured.

## Updating and packaging

Edit the files in `assets/`, `css/`, and `js/`, then rebuild the ZIP from the site root so it retains the paths expected by `index.html`:

```powershell
Compress-Archive -Path index.html,web.config,manifest.webmanifest,assets,css,js -DestinationPath abc-company-portal-iis.zip -Force
```
