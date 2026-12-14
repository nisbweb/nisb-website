# Automatic Team Updates

The site now reads the `Team` tab in the same public Google Spreadsheet used by the event feed. The bundled team list remains only as an offline fallback.

Create a tab named exactly `Team`, keep the spreadsheet readable by anyone with the link, and use this header row:

| Name | Role | Category | Society | Image | LinkedIn | Instagram | Active |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ada Example | Chairperson | core | Executive Board | Google Drive sharing link | optional profile URL | optional profile URL | TRUE |

`Name` and `Image` are required. `Category` accepts `core`, `chapter`, or `tech`; blank values default to `core`. Set `Active` to `FALSE` to hide a row without deleting it. The optional `Fallback` column can supply a second image URL.

Use a Google Drive sharing link or a Drive file ID in the `Image` column. The site refreshes the team data when the page opens, when it regains focus, and every minute. Replacing the image inside the same Drive file is also picked up within about a minute; no Git edit, cache-tag change, or deployment is required.
