# PP304 COMMAND — Design system V1.3

## Design direction
Professional internal administrative SaaS dashboard for Thai police staff. Light surfaces, calm blue–violet brand accents, legible Thai labels, consistent spacing. Prioritize speed, readability and safe handling of staff information over decorative graphics. The uploaded reference guides visual language, not a literal reproduction of its poster layout.

## Colors
| Token | Value | Usage |
|---|---|---|
| Background | `#F4F6FC` | Application canvas |
| Surface | `#FFFFFF` | Cards, sidebar and forms |
| Ink | `#1B2645` | Primary text |
| Muted | `#687795` | Supporting labels |
| Border | `#E4E8F3` | Dividers, cards |
| Primary | `#315BE8` | Primary actions and links |
| Purple | `#7048E8` | Gradient accent |
| Selected | `#E9EDFF` | Active navigation |
| Success | `#158E79` | Positive status with text |
| Warning | `#875615` on `#FFF7E7` | Warning |
| Error | `#A52E49` on `#FFF0F2` | Error / blocking issue |

## Typography
- UI: Noto Sans Thai, Leelawadee UI, Tahoma, Arial, sans-serif (local fonts, no remote asset dependency).
- Body 14px, labels 12px, section titles 19px, hero 25px, metrics 23px; line height 1.65.
- Use weight 600–750 for hierarchy. Avoid excessive capitals in Thai UI.
- Word documents use independent existing export settings, not website CSS.

## Layout and spacing
- Sidebar desktop: 248px; 210px on medium screens. Mobile: sticky horizontally scrollable navigation at widths <=760px.
- Content padding 30px desktop, 20px medium, 13px mobile. Cards: 24px desktop / 15px mobile.
- Grid gap 14–15px; small component gap 7–12px. Use 4px spacing increments where practical.
- Hero radius 20px, panels 16px, controls 9–10px. Subtle shadows on major surfaces only.
- Tables scroll horizontally rather than overflow; maintain print-specific layout.

## Components
- Sidebar: brand mark, navigation icons, active state, version and access notice.
- Header: current page name, connection status with text.
- Hero: one principal action. Metric cards display actual state values, not fabricated KPIs.
- Forms: visible labels, native controls, consistent focus indicators, meaningful error messages.
- Buttons: blue–violet gradient for primary; soft neutral for secondary; pink-red for dangerous actions. Disabled controls visibly disabled.
- Tables: muted headers, subtle row dividers, editable actions, status text, preserved filters.
- Dialogs: centered white surface and dim backdrop; use native dialog close and keyboard behavior.
- Mobile: single-column form grids; no fixed desktop widths on inputs.

## Implementation rules
1. Preserve roster rotation, period anchors, overrides, validation, backend contracts and DOCX export. Styling changes must not modify these rules silently.
2. Reuse CSS variables and component classes. Avoid introducing competing color palettes, external icon/CDN dependencies or unrelated decorative illustrations.
3. Never include real staff data, historical rosters, private spreadsheet IDs, passwords, or signatures in public source code. Use authorized Apps Script access and restricted Sheets sharing.
4. Status indicators must contain readable text, not color alone. Preserve keyboard focus and responsive form layouts.
5. Run `node tests/roster.test.js` and `node tests/word.test.js` after changes. Verify desktop/mobile in an authorized browser and test the actual Google Apps Script deployment before use.
