# ABC Company Fictional Lab Portal — IIS Deployment

This is a fictional, static HTML/CSS/vanilla JavaScript company portal for a Windows Server 2022 and IIS infrastructure lab. It has no application server, database, external service dependency, Active Directory connection, or secure authentication. The company content, locations, announcements, requests, metrics, and workflows are illustrative demo data.

## Demo employee portal

The sign-in screen lists the lab names supplied for this project: Walid Mohamed, Mohamed Zohdy, Hana Mohamed, Ahmed Salem, John Jack, Michel Jackson, Jana Mohamed, and Salma. It does not claim that these names are verified AD accounts. The user chooses a demo department separately on each sign-in; no department is inferred from a name and no group membership is checked.

The demo department names mirror the lab groups:

| Department | Intended AD group reference |
| --- | --- |
| HR | `HR-Group` |
| Sales | `Sales-Group` |
| Finance | `Finance-Group` |
| DEV | `Dev-Group` |
| IT | `IT-Support` |
| Management | No group supplied; selectable demo view only |

This selector is only a browser-side presentation simulation. `localStorage` is not shared across browsers and is not an authorization boundary. Do not enter real employee, customer, credential, or operational data. Real Active Directory sign-in and group-based department access require a server-side authentication and authorization implementation; this static site does not provide either.

## Package contents

The deployable `abc-company-portal-iis.zip` mirrors the repository layout:

```text
index.html
web.config
manifest.webmanifest
assets/
css/
js/
```

Keep the directory structure intact when copying the site. All required page assets are local.

## IIS setup

1. Install IIS if it is not already present:

   ```powershell
   Install-WindowsFeature -Name Web-Server -IncludeManagementTools
   ```

2. Extract `abc-company-portal-iis.zip` to a site directory such as:

   ```text
   C:\inetpub\wwwroot\abc-portal
   ```

   Confirm `index.html` and `web.config` are directly inside the directory, with `assets`, `css`, and `js` beside them.

3. Grant IIS read/execute access to the static files:

   ```powershell
   icacls "C:\inetpub\wwwroot\abc-portal" /grant "IIS_IUSRS:(OI)(CI)RX" /T
   ```

4. In IIS Manager, add a website named `ABCPortal` with physical path `C:\inetpub\wwwroot\abc-portal`. Use an application pool set to **No Managed Code**.

5. Configure an internal HTTP binding on port 80 with host name `portal.abc.local` and have the lab administrator create the matching internal DNS record if approved. This repository does not change DNS, firewall, AD DS, or server networking settings.

6. If approved for the lab, allow inbound HTTP:

   ```powershell
   New-NetFirewallRule -DisplayName "ABC Portal HTTP 80" -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow
   ```

7. Browse to `http://portal.abc.local` after the binding and DNS record are configured.

## Configuration and security notes

- `web.config` sets `index.html` as the default document and disables directory browsing. Hash-based routes do not need IIS URL Rewrite.
- The package does not configure HTTPS, certificates, Windows Authentication, Active Directory, or server-side access control. HTTP is for a controlled lab demonstration only.
- Local demo state is stored in browser `localStorage`; changing a department in the selector does not grant or enforce real access.
- The site does not store or validate domain passwords. Never add AD credentials to JavaScript, the website files, or browser storage.
- WEBSERVER.ABC.LOCAL has been described as a Domain Controller in the lab. Hosting a website on a Domain Controller increases risk; keep the site isolated and use least-privilege IIS access. Prefer a separate web server for production use.
- HTTPS requires an approved certificate and an administrator-configured IIS HTTPS binding. This document does not assert HTTPS is active.

## Updating and packaging

Edit files under `assets/`, `css/`, and `js/`, then rebuild the ZIP from the site root:

```powershell
Compress-Archive -Path index.html,web.config,manifest.webmanifest,assets,css,js -DestinationPath abc-company-portal-iis.zip -Force
```
