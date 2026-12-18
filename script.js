/* =====================================================================
   NutriStudio — script.js
   Aplicativo 100% front-end: dados salvos no navegador (localStorage).
   Ícones Lucide (ISC). Gráficos em SVG próprio, sem bibliotecas.
   ===================================================================== */
(function(){
"use strict";
/* Ícones Lucide (ISC License) embutidos para funcionar offline */
const ICONS={"layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" />","utensils":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />","scale":"<path d=\"M12 3v18\" /> <path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\" /> <path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\" /> <path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\" /> <path d=\"M7 21h10\" />","dumbbell":"<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\" /> <path d=\"m2.5 21.5 1.4-1.4\" /> <path d=\"m20.1 3.9 1.4-1.4\" /> <path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\" /> <path d=\"m9.6 14.4 4.8-4.8\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />","settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />","search":"<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />","chevron-down":"<path d=\"m6 9 6 6 6-6\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","chevron-left":"<path d=\"m15 18-6-6 6-6\" />","plus":"<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />","trash-2":"<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />","eye-off":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" /> <path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /> <path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /> <path d=\"m2 2 20 20\" />","log-out":"<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />","user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />","calendar":"<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" />","activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />","trending-up":"<path d=\"M16 7h6v6\" /> <path d=\"m22 7-8.5 8.5-5-5L2 17\" />","trending-down":"<path d=\"M16 17h6v-6\" /> <path d=\"m22 17-8.5-8.5-5 5L2 7\" />","minus":"<path d=\"M5 12h14\" />","arrow-right":"<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />","arrow-left":"<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />","download":"<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />","upload":"<path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />","archive":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" /> <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" /> <path d=\"M10 12h4\" />","archive-restore":"<path d=\"M12 13v8\" /> <path d=\"M20 8v11a2 2 0 0 1-2 2h-2\" /> <path d=\"M4 8v11a2 2 0 0 0 2 2h2\" /> <path d=\"m9 16 3-3 3 3\" /> <rect x=\"2\" y=\"3\" width=\"20\" height=\"5\" rx=\"1\" />","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />","camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />","flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />","droplet":"<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\" />","target":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"6\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />","clipboard-list":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />","repeat":"<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />","timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />","heart-pulse":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" /> <path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />","apple":"<path d=\"M12 6.528V3a1 1 0 0 1 1-1\" /> <path d=\"M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21\" />","salad":"<path d=\"M19.496 12a2.5 2.5 0 0 0 .399-2.214A2 2 0 0 0 20.32 6.5 2 2 0 0 0 19 3a2 2 0 0 0-1.5.68 2 2 0 0 0-3.287.424 2.5 2.5 0 0 0-3.189 2.06A3 3 0 0 0 12 12l4-4\" /> <path d=\"M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z\" /> <path d=\"M7 21h10\" /> <path d=\"M9.85 6.907A3.5 3.5 0 0 0 5.05 12\" />","coffee":"<path d=\"M10 2v2\" /> <path d=\"M14 2v2\" /> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" /> <path d=\"M6 2v2\" />","cookie":"<path d=\"M11 17h.01\" /> <path d=\"M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2\" /> <path d=\"M12 12h.01\" /> <path d=\"M16 16h.01\" /> <path d=\"M16 3h.01\" /> <path d=\"M21 4h.01\" /> <path d=\"M21 8h.01\" /> <path d=\"M7 14h.01\" /> <path d=\"M9 8h.01\" />","file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />","menu":"<path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" />","funnel":"<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\" />","ellipsis-vertical":"<circle cx=\"12\" cy=\"12\" r=\"1\" /> <circle cx=\"12\" cy=\"5\" r=\"1\" /> <circle cx=\"12\" cy=\"19\" r=\"1\" />","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 9-5.5 5.5L8 12\" />","circle-alert":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /> <line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />","key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /> <circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /> <path d=\"m14.5 12.5 2-2\" /> <path d=\"m11.5 9.5 2-2\" /> <path d=\"m8.5 6.5 2-2\" /> <path d=\"m17.5 15.5 2-2\" />","bell-ring":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M22 8c0-2.3-.8-4.3-2-6\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" /> <path d=\"M4 2C2.8 3.7 2 5.7 2 8\" />","sliders-horizontal":"<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /> <path d=\"M3 5v14a9 3 0 0 0 18 0V5\" /> <path d=\"M3 12a9 3 0 0 0 18 0\" />","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />","list":"<path d=\"M3 5h.01\" /> <path d=\"M3 12h.01\" /> <path d=\"M3 19h.01\" /> <path d=\"M8 5h13\" /> <path d=\"M8 12h13\" /> <path d=\"M8 19h13\" />","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />","user-plus":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /> <line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" />","phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" />","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />","sunrise":"<path d=\"M12 3v6\" /> <path d=\"M16 17a4 4 0 0 0-8 0\" /> <path d=\"m19.07 9.93-1.41 1.41\" /> <path d=\"M2 17h2\" /> <path d=\"M20 17h2\" /> <path d=\"M22 21H2\" /> <path d=\"m4.93 9.93 1.41 1.41\" /> <path d=\"m9 6 3-3 3 3\" />","sun-medium":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 3v1\" /> <path d=\"M12 20v1\" /> <path d=\"M3 12h1\" /> <path d=\"M20 12h1\" /> <path d=\"m18.364 5.636-.707.707\" /> <path d=\"m6.343 17.657-.707.707\" /> <path d=\"m5.636 5.636.707.707\" /> <path d=\"m17.657 17.657.707.707\" />","moon-star":"<path d=\"M18 5h4\" /> <path d=\"M20 3v4\" /> <path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />","soup":"<path d=\"M11.248 3c.273.1.808.53.747 1.36-.05.83-.938 1.2-.989 2.02-.06.78.333 1.24.727 1.62\" /> <path d=\"M16.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.725 1.62\" /> <path d=\"M19.5 12 22 6\" /> <path d=\"M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z\" /> <path d=\"M6.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.735 1.62\" /> <path d=\"M7 21h10\" />","sandwich":"<path d=\"m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777\" /> <path d=\"M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25\" /> <path d=\"M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9\" /> <path d=\"m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2\" /> <rect width=\"20\" height=\"4\" x=\"2\" y=\"11\" rx=\"1\" />","beef":"<path d=\"M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3\" /> <path d=\"m18.5 6 1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5\" /> <circle cx=\"12.5\" cy=\"8.5\" r=\"2.5\" />","leaf":"<path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\" /> <path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\" />","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\" /> <path d=\"m16 9-5.5 5.5L8 12\" />","id-card":"<path d=\"M13 19a4 4 0 0 0-8 0\" /> <path d=\"M16 10h2\" /> <path d=\"M16 14h2\" /> <circle cx=\"9\" cy=\"12\" r=\"3\" /> <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\" />","weight":"<circle cx=\"12\" cy=\"5\" r=\"3\" /> <path d=\"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z\" />","trophy":"<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /> <path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /> <path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /> <path d=\"M4 22h16\" /> <path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /> <path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />","scan-line":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <path d=\"M7 12h10\" />","smartphone":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />","monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /> <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />","arrow-up-right":"<path d=\"M7 7h10v10\" /> <path d=\"M7 17 17 7\" />","arrow-down-right":"<path d=\"m7 7 10 10\" /> <path d=\"M17 7v10H7\" />","save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /> <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /> <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" />","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />","book-open":"<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />","chart-line":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"m19 9-5 5-4-4-3 3\" />","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />","circle-user":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" /> <path d=\"M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662\" />","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />","eraser":"<path d=\"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21\" /> <path d=\"m5.082 11.09 8.828 8.828\" />","file-down":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M12 18v-6\" /> <path d=\"m9 15 3 3 3-3\" />","file-up":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M12 12v6\" /> <path d=\"m15 15-3-3-3 3\" />","hand-heart":"<path d=\"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\" /> <path d=\"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95\" /> <path d=\"m2 15 6 6\" /> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91\" />","boxes":"<path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z\" /> <path d=\"m7 16.5-4.74-2.85\" /> <path d=\"m7 16.5 5-3\" /> <path d=\"M7 16.5v5.17\" /> <path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z\" /> <path d=\"m17 16.5-5-3\" /> <path d=\"m17 16.5 4.74-2.85\" /> <path d=\"M17 16.5v5.17\" /> <path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z\" /> <path d=\"M12 8 7.26 5.15\" /> <path d=\"m12 8 4.74-2.85\" /> <path d=\"M12 13.5V8\" />","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />"};
// Alimentos por 100 g: [id, nome, categoria, emoji, kcal, ptn, cho, lip, fibra, [[medida, gramas], ...]]
// Valores médios aproximados (base TACO e rótulos usuais). Confira rótulo/tabela oficial antes de prescrever.
const FOODS_RAW=[
['arr','Arroz branco cozido','Cereais e tubérculos','🍚',128,2.5,28.1,0.2,1.6,[['colher de servir',45],['escumadeira',90]]],
['arri','Arroz integral cozido','Cereais e tubérculos','🍚',124,2.6,25.8,1,2.7,[['colher de servir',45],['escumadeira',90]]],
['mac','Macarrão cozido','Cereais e tubérculos','🍝',102,3.4,19.9,0.5,1.4,[['pegador',110],['colher de servir',50]]],
['bat','Batata inglesa cozida','Cereais e tubérculos','🥔',52,1.2,11.9,0,1.3,[['unidade média',90]]],
['bdo','Batata-doce cozida','Cereais e tubérculos','🍠',77,0.6,18.4,0.1,2.2,[['fatia média',50],['unidade média',130]]],
['man','Mandioca cozida','Cereais e tubérculos','🥔',125,0.6,30.1,0.3,1.6,[['pedaço médio',60]]],
['cus','Cuscuz de milho cozido','Cereais e tubérculos','🌽',113,2.2,25.3,0.7,2.1,[['fatia',100]]],
['tap','Tapioca (goma hidratada)','Cereais e tubérculos','🫓',240,0.1,59.5,0,0,[['unidade média',40]]],
['paf','Pão francês','Cereais e tubérculos','🥖',300,8,58.6,3.1,2.3,[['unidade',50]]],
['pai','Pão de forma integral','Cereais e tubérculos','🍞',253,9.4,49.9,3.7,6.9,[['fatia',25]]],
['ave','Aveia em flocos','Cereais e tubérculos','🌾',394,13.9,66.6,8.5,9.1,[['colher de sopa',15]]],
['gra','Granola','Cereais e tubérculos','🥣',410,9,65,12,7,[['colher de sopa',12]]],
['fec','Feijão carioca cozido','Leguminosas','🫘',76,4.8,13.6,0.5,8.5,[['concha rasa',86],['colher de sopa',20]]],
['fep','Feijão preto cozido','Leguminosas','🫘',77,4.5,14,0.5,8.4,[['concha rasa',86],['colher de sopa',20]]],
['len','Lentilha cozida','Leguminosas','🫘',93,6.3,16.3,0.5,7.9,[['concha',80]]],
['gdb','Grão-de-bico cozido','Leguminosas','🫘',164,8.9,27.4,2.6,7.6,[['colher de sopa',20]]],
['fra','Frango, peito grelhado','Carnes e ovos','🍗',159,32,0,2.5,0,[['filé médio',100]]],
['frc','Frango, coxa cozida sem pele','Carnes e ovos','🍗',165,26,0,6.5,0,[['unidade',80]]],
['pat','Carne bovina, patinho grelhado','Carnes e ovos','🥩',219,35.9,0,7.3,0,[['bife médio',100]]],
['alc','Carne bovina, alcatra grelhada','Carnes e ovos','🥩',241,31.9,0,11.6,0,[['bife médio',100]]],
['mor','Carne moída refogada','Carnes e ovos','🥩',212,26.7,0,10.9,0,[['colher de servir',50]]],
['lom','Lombo suíno assado','Carnes e ovos','🥩',210,35,0,7,0,[['fatia média',80]]],
['til','Tilápia grelhada','Carnes e ovos','🐟',128,26,0,2.7,0,[['filé médio',120]]],
['sal','Salmão grelhado','Carnes e ovos','🐟',229,24,0,14,0,[['posta média',120]]],
['atu','Atum em conserva (ao natural)','Carnes e ovos','🐟',118,26,0,1,0,[['colher de sopa',20],['lata drenada',120]]],
['ovo','Ovo de galinha cozido','Carnes e ovos','🥚',146,13.3,0.6,9.5,0,[['unidade',50]]],
['pru','Peito de peru fatiado','Carnes e ovos','🥓',105,17,2,2.5,0,[['fatia',15]]],
['whe','Whey protein (concentrado)','Carnes e ovos','🥤',400,80,8,6,0,[['scoop',30]]],
['lei','Leite integral','Laticínios','🥛',61,2.9,4.3,3.2,0,[['copo americano',200],['xícara de chá',180]]],
['led','Leite desnatado','Laticínios','🥛',35,3.4,4.9,0.1,0,[['copo americano',200],['xícara de chá',180]]],
['yon','Iogurte natural integral','Laticínios','🥣',51,4.1,1.9,3,0,[['pote',170],['colher de sopa',20]]],
['yod','Iogurte natural desnatado','Laticínios','🥣',41,3.8,5.8,0.3,0,[['pote',170]]],
['qmf','Queijo minas frescal','Laticínios','🧀',264,17.4,3.2,20.2,0,[['fatia',30]]],
['qmu','Queijo muçarela','Laticínios','🧀',330,22.6,3,25.2,0,[['fatia',20]]],
['ric','Ricota','Laticínios','🧀',140,12.6,3.8,8.1,0,[['fatia',40]]],
['cot','Queijo cottage','Laticínios','🧀',98,11,3.4,4.3,0,[['colher de sopa',25]]],
['ban','Banana prata','Frutas','🍌',98,1.3,26,0.1,2,[['unidade média',70]]],
['mac2','Maçã com casca','Frutas','🍎',56,0.3,15.2,0,1.3,[['unidade média',130]]],
['lar','Laranja pera','Frutas','🍊',37,1,8.9,0.1,0.8,[['unidade média',180]]],
['mam','Mamão papaia','Frutas','🍈',40,0.5,10.4,0.1,1,[['fatia média',150]]],
['mor2','Morango','Frutas','🍓',30,0.9,6.8,0.3,1.7,[['unidade',12]]],
['uva','Uva','Frutas','🍇',53,0.7,13.6,0.2,0.9,[['cacho pequeno',100]]],
['aba','Abacate','Frutas','🥑',96,1.2,6,8.4,6.3,[['colher de sopa',30]]],
['mang','Manga','Frutas','🥭',64,0.4,16.7,0.3,1.6,[['fatia média',100]]],
['mel','Melancia','Frutas','🍉',33,0.9,8.1,0,0.1,[['fatia média',200]]],
['abx','Abacaxi','Frutas','🍍',48,0.9,12.3,0.1,1,[['fatia média',75]]],
['kiw','Kiwi','Frutas','🥝',51,1.3,11.5,0.6,2.7,[['unidade',70]]],
['alf','Alface crespa','Verduras e legumes','🥬',11,1.3,1.7,0.2,1.8,[['prato de sobremesa',40]]],
['tom','Tomate','Verduras e legumes','🍅',15,1.1,3.1,0.2,1.2,[['fatia',20],['unidade média',100]]],
['cen','Cenoura cozida','Verduras e legumes','🥕',30,0.8,6.7,0.2,2.6,[['colher de servir',30]]],
['bro','Brócolis cozido','Verduras e legumes','🥦',25,2.1,4.4,0.5,3.4,[['ramo',40],['colher de servir',40]]],
['cou','Couve refogada','Verduras e legumes','🥬',90,1.7,8.7,6.6,5.7,[['colher de servir',30]]],
['abo','Abobrinha cozida','Verduras e legumes','🥒',15,0.6,3,0.2,1,[['colher de servir',40]]],
['pep','Pepino','Verduras e legumes','🥒',10,0.9,2,0,1.1,[['fatia',10]]],
['bet','Beterraba cozida','Verduras e legumes','🥗',32,1.3,7.2,0.1,1.9,[['fatia',15]]],
['chu','Chuchu cozido','Verduras e legumes','🥗',19,0.4,4.8,0,1,[['colher de servir',40]]],
['azu','Azeite de oliva','Gorduras e oleaginosas','🫒',884,0,0,100,0,[['colher de sopa',13],['colher de chá',4]]],
['man2','Manteiga','Gorduras e oleaginosas','🧈',726,0.4,0,82,0,[['colher de chá',5],['ponta de faca',3]]],
['pas','Pasta de amendoim','Gorduras e oleaginosas','🥜',588,25,20,50,6,[['colher de sopa',15],['colher de chá',5]]],
['cpa','Castanha-do-pará','Gorduras e oleaginosas','🌰',643,14.5,15.1,63.5,7.9,[['unidade',4]]],
['cca','Castanha de caju','Gorduras e oleaginosas','🌰',570,18,29,46,3.7,[['unidade',3]]],
['ame','Amêndoas','Gorduras e oleaginosas','🌰',579,21,22,50,12.5,[['unidade',1.2]]],
['chi','Chia','Gorduras e oleaginosas','🌱',486,17,42,31,34,[['colher de sopa',12]]],
['mel2','Mel','Outros','🍯',309,0.4,84,0,0,[['colher de sopa',21],['colher de chá',7]]],
['acu','Açúcar refinado','Outros','🧂',387,0.3,99.5,0,0,[['colher de chá',5]]],
['cho','Chocolate 70% cacau','Outros','🍫',560,8,35,40,11,[['quadrado',10]]],
['caf','Café coado sem açúcar','Outros','☕',3,0.2,0.5,0,0,[['xícara de café',50],['xícara de chá',150]]]
];
const CATS=['Cereais e tubérculos','Leguminosas','Carnes e ovos','Laticínios','Frutas','Verduras e legumes','Gorduras e oleaginosas','Outros'];

// Fatores de cocção (peso cozido ÷ peso cru) — médias de referência
const COCCAO=[
['Arroz branco','arr',2.5],['Arroz integral','arri',2.6],['Macarrão','mac',2.2],['Feijão carioca','fec',2.4],['Lentilha','len',2.3],
['Batata inglesa','bat',0.95],['Batata-doce','bdo',0.9],['Frango (peito)','fra',0.72],['Carne bovina (patinho)','pat',0.7],['Tilápia','til',0.8],['Aveia (mingau com água)','ave',3.0]
];

// Exercícios: [nome, grupo]
const EXS=[
['Supino reto com barra','peito'],['Supino inclinado com halteres','peito'],['Crucifixo','peito'],['Flexão de braços','peito'],
['Puxada frontal','costas'],['Remada curvada','costas'],['Remada baixa','costas'],['Barra fixa','costas'],
['Desenvolvimento com halteres','ombros'],['Elevação lateral','ombros'],['Elevação frontal','ombros'],
['Rosca direta','biceps'],['Rosca martelo','biceps'],['Tríceps testa','triceps'],['Tríceps corda','triceps'],['Mergulho no banco','triceps'],
['Abdominal supra','abdomen'],['Prancha','abdomen'],['Abdominal infra','abdomen'],
['Agachamento livre','quadriceps'],['Leg press 45°','quadriceps'],['Cadeira extensora','quadriceps'],['Afundo','quadriceps'],
['Stiff','posterior'],['Mesa flexora','posterior'],['Cadeira flexora','posterior'],
['Elevação pélvica','gluteos'],['Glúteo no cabo','gluteos'],['Abdução de quadril','gluteos'],
['Panturrilha em pé','panturrilha'],['Panturrilha sentado','panturrilha'],
['Caminhada','cardio'],['Corrida leve','cardio'],['Bicicleta ergométrica','cardio'],['Elíptico','cardio']
];
const GRUPOS={peito:'Peito',costas:'Costas',ombros:'Ombros',biceps:'Bíceps',triceps:'Tríceps',abdomen:'Abdômen',quadriceps:'Quadríceps',posterior:'Posterior de coxa',gluteos:'Glúteos',panturrilha:'Panturrilha',cardio:'Aeróbico'};

const ATIV=[['1.2','Sedentário'],['1.375','Pouco ativo (1–3x/sem)'],['1.55','Moderadamente ativo (3–5x/sem)'],['1.725','Muito ativo (6–7x/sem)'],['1.9','Atleta / trabalho braçal']];
const OBJ=['Emagrecimento','Manutenção','Ganho de massa','Reeducação alimentar','Saúde / clínica','Performance esportiva'];

/* ======================= 1. UTILIDADES ======================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>iso(new Date());
const dAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
const parseD=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const dBR=s=>s?String(s).split('-').reverse().join('/'):'';
const dShort=s=>s?dBR(s).slice(0,5):'';
const diffDays=(a,b)=>Math.round((parseD(b)-parseD(a))/864e5);
const agoTxt=s=>{if(!s)return 'nunca';const n=diffDays(s,today());if(n<=0)return 'hoje';if(n===1)return 'ontem';if(n<30)return 'há '+n+' dias';if(n<365){const m=Math.floor(n/30);return 'há '+m+(m===1?' mês':' meses')}const a=Math.floor(n/365);return 'há '+a+(a===1?' ano':' anos')};
const n1=(v,d=0)=>(isFinite(v)?Number(v):0).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
const num=v=>{if(typeof v==='number')return isFinite(v)?v:0;const x=parseFloat(String(v==null?'':v).replace(',','.'));return isFinite(x)?x:0};
const hasNum=v=>v!==''&&v!=null&&isFinite(parseFloat(String(v).replace(',','.')));
const clone=o=>JSON.parse(JSON.stringify(o));
const norm=s=>String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const round=(v,d=2)=>{const k=Math.pow(10,d);return Math.round(v*k)/k};
const debounce=(f,ms)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>f(...a),ms)}};
const firstName=n=>{const w=String(n||'').trim().split(/\s+/).filter(x=>!/^(dr|dra|prof|profa|sr|sra)\.?$/i.test(x));return w[0]||String(n||'').trim().split(/\s+/)[0]||''};
const initials=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?';

/* ======================= 2. ÍCONES E IMAGENS ======================= */
const I=(n,extra)=>'<svg class="ic'+(extra?' '+extra:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||ICONS['info'])+'</svg>';
function hydrateIcons(root=document){$$('[data-icon]',root).forEach(el=>{if(!el.firstChild)el.innerHTML=I(el.dataset.icon)})}

// Fotos do Unsplash (licença de uso livre). Se não carregarem, aparece uma ilustração alternativa.
const U_=id=>'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=%W%&q=70';
const IMGS={
  login:{u:U_('photo-1490645935967-10de6ba17061'),ic:'leaf',alt:'Mesa com alimentos saudáveis'},
  cafe:{u:U_('photo-1484723091739-30a097e8f929'),ic:'coffee',alt:'Café da manhã com torradas'},
  almoco:{u:U_('photo-1546069901-ba9599a7e63c'),ic:'utensils',alt:'Prato de almoço com salada'},
  jantar:{u:U_('photo-1467003909585-2f8a72700288'),ic:'soup',alt:'Jantar com peixe e legumes'},
  lanche:{u:U_('photo-1490474418585-ba9bad8fd0ea'),ic:'apple',alt:'Frutas e legumes frescos'},
  ceia:{u:U_('photo-1512621776951-a57141f2eefd'),ic:'moon-star',alt:'Tigela de alimentos leves'},
  foodEmpty:{u:U_('photo-1498837167922-ddd27525d352'),ic:'salad',alt:'Alimentos saudáveis'},
  gymEmpty:{u:U_('photo-1534438327276-14e5300c3a48'),ic:'dumbbell',alt:'Equipamentos de academia'},
  peopleEmpty:{u:U_('photo-1571019613454-1cb2f99b2d8b'),ic:'users',alt:'Pessoa treinando'},
  scaleEmpty:{u:U_('photo-1517836357463-d25dfeac3438'),ic:'scale',alt:'Treino na academia'}
};
const MEAL_IMG={cafe:'cafe',lanche_m:'lanche',almoco:'almoco',lanche_t:'lanche',jantar:'jantar',ceia:'ceia',outro:'lanche'};
function imgSlot(key,cls='',w=480){
  const m=IMGS[key];if(!m)return '<span class="img-slot '+cls+'"></span>';
  return '<span class="img-slot '+cls+'" data-ik="'+key+'" data-w="'+w+'"></span>';
}
function fillSlot(el){
  if(el.dataset.done)return;el.dataset.done='1';
  const m=IMGS[el.dataset.ik];if(!m)return;
  const fb=()=>{el.innerHTML='<span class="img-fb">'+I(m.ic)+'</span>'};
  if(D.prefs.imgs===false){fb();return}
  el.innerHTML='<span class="img-fb">'+I(m.ic)+'</span>';
  const im=new Image();im.alt=m.alt;im.decoding='async';im.loading='lazy';
  im.onload=()=>{im.classList.add('ready')};
  im.onerror=()=>{im.remove()};
  im.referrerPolicy='no-referrer';
  im.src=m.u.replace('%W%',el.dataset.w||480);
  el.appendChild(im);
}
function hydrateImgs(root=document){
  $$('[data-img]',root).forEach(el=>{if(!el.classList.contains('img-slot')){el.classList.add('img-slot');el.dataset.ik=el.dataset.img;el.dataset.w=900}});
  $$('.img-slot[data-ik]',root).forEach(fillSlot);
}
function hydrate(root=document){hydrateIcons(root);hydrateImgs(root)}

/* ======================= 3. DADOS DE REFERÊNCIA ======================= */
const MEAL_TYPES={
  cafe:{n:'Café da manhã',ic:'coffee',h:'07:00'},lanche_m:{n:'Lanche da manhã',ic:'apple',h:'10:00'},
  almoco:{n:'Almoço',ic:'utensils',h:'12:30'},lanche_t:{n:'Lanche da tarde',ic:'cookie',h:'16:00'},
  jantar:{n:'Jantar',ic:'soup',h:'19:30'},ceia:{n:'Ceia',ic:'moon-star',h:'22:00'},outro:{n:'Outra refeição',ic:'salad',h:'15:00'}
};
const DEFAULT_MEALS=['cafe','lanche_m','almoco','lanche_t','jantar','ceia'];
const STATUS={ativo:'Ativo',pausa:'Em pausa',arquivado:'Arquivado'};
const DIAS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'], DIAS_ORD=[1,2,3,4,5,6,0];
const DIAS_FULL=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const MEDIDAS=[['cintura','Cintura'],['quadril','Quadril'],['torax','Tórax'],['braco','Braço'],['coxa','Coxa']];

let FOODS=[],FMAP={};
function buildFoods(){
  FOODS=FOODS_RAW.map(r=>({id:r[0],nome:r[1],cat:r[2],ic:r[3],kcal:r[4],p:r[5],c:r[6],l:r[7],fib:r[8],med:r[9].map(m=>({n:m[0],g:m[1]}))}))
    .concat((D.foods||[]).map(f=>({...f,custom:true})));
  FMAP=Object.fromEntries(FOODS.map(f=>[f.id,f]));
}
const PLUR_ADJ=new Set(['médio','média','pequeno','pequena','rasa','drenada','americano']);
const plur=w=>/r$|z$/.test(w)?w+'es':/l$/.test(w)?w.slice(0,-1)+'is':w+'s';
function medidaNome(nome,q){if(q<=1)return nome;return nome.split(' ').map((w,i)=>(i===0||PLUR_ADJ.has(w))?plur(w):w).join(' ')}
function qtyTxt(q){const r=Math.round(q*4)/4;return n1(r,r%1?2:0).replace(/,?0+$/,x=>x.includes(',')?'':x)}
function medidaTxt(f,g){
  if(!f||!f.med||!f.med.length||!g)return '';const m=f.med[0],q=Math.round(g/m.g*4)/4;
  if(q<=0)return '';return qtyTxt(q)+' '+medidaNome(m.n,q);
}

/* ======================= 4. ESTADO E ARMAZENAMENTO ======================= */
const NS='nutristudio.v2', KEYS={acc:NS+'.account',data:NS+'.data',sess:NS+'.session'};
const MEM={};
const store={
  get(k,sess){try{const s=(sess?sessionStorage:localStorage).getItem(k);return s==null?(MEM[k]??null):s}catch(e){return MEM[k]??null}},
  set(k,v,sess){try{(sess?sessionStorage:localStorage).setItem(k,v);delete MEM[k];return true}catch(e){MEM[k]=v;return e&&e.name==='QuotaExceededError'?'quota':false}},
  del(k){try{localStorage.removeItem(k);sessionStorage.removeItem(k)}catch(e){}delete MEM[k]}
};
const defaultPrefs=()=>({tema:'auto',uw:'kg',ul:'cm',appName:'NutriStudio',imgs:true,pesagemDias:30,nPesagem:true,nPlano:true,nTreino:true,notifRead:[]});
let D={v:2,prefs:defaultPrefs(),sel:null,patients:[],foods:[],demoSeeded:false};
let ACC=null; // conta do profissional
const U={route:'painel',sub:'',id:null,tab:{},q:'',filter:'todos',setTab:'perfil'}; // estado de interface
const ACT={}, FORM={}, ONIN={}, ONCH={}; // manipuladores por data-attributes

function loadData(){
  try{const raw=store.get(KEYS.data);if(raw){const d=JSON.parse(raw);D=Object.assign({v:2,prefs:defaultPrefs(),sel:null,patients:[],foods:[],demoSeeded:false},d);D.prefs=Object.assign(defaultPrefs(),d.prefs||{})}}catch(e){}
}
let saveWarned=false;
const saveNow=()=>{const r=store.set(KEYS.data,JSON.stringify(D));if(r==='quota'&&!saveWarned){saveWarned=true;toast('Armazenamento cheio. Exporte um backup e remova fotos grandes.','err')}else if(r===true)saveWarned=false};
const save=debounce(saveNow,250);
window.addEventListener('pagehide',saveNow);
function loadAcc(){try{const r=store.get(KEYS.acc);ACC=r?JSON.parse(r):null}catch(e){ACC=null}}
const saveAcc=()=>store.set(KEYS.acc,JSON.stringify(ACC));

/* ======================= 5. UNIDADES ======================= */
const KG2LB=2.2046226218, CM2IN=0.3937007874;
const wU=()=>D.prefs.uw, lU=()=>D.prefs.ul;
const wOut=kg=>wU()==='lb'?kg*KG2LB:kg, wIn=v=>wU()==='lb'?v/KG2LB:v;
const lOut=cm=>lU()==='in'?cm*CM2IN:cm, lIn=v=>lU()==='in'?v/CM2IN:v;
const fW=(kg,d=1)=>hasNum(kg)&&num(kg)>0?n1(wOut(num(kg)),d)+' '+wU():'—';
const fL=(cm,d=1)=>hasNum(cm)&&num(cm)>0?n1(lOut(num(cm)),d)+' '+lU():'—';
const inpW=kg=>hasNum(kg)&&num(kg)>0?String(round(wOut(num(kg)),1)):'';
const inpL=cm=>hasNum(cm)&&num(cm)>0?String(round(lOut(num(cm)),1)):'';

/* ======================= 6. PACIENTES: MODELO E CÁLCULOS ======================= */
function newPatient(){
  return{id:uid(),nome:'',sexo:'F',nasc:'',altura:'',tel:'',email:'',objetivo:OBJ[0],atividade:'1.375',status:'ativo',foto:'',criado:today(),
    consent:{ok:false,data:''},obs:[],metas:{pesoAlvo:'',ajuste:0,cho:50,ptn:25,lip:25,treinosSemana:3},
    medidas:[],refeicoes:DEFAULT_MEALS.map(t=>({id:uid(),tipo:t,nome:MEAL_TYPES[t].n,hora:MEAL_TYPES[t].h,itens:[],obs:''})),
    versoes:[],treinos:[],execucoes:[],orient:''};
}
const getP=id=>D.patients.find(p=>p.id===id)||null;
const curP=()=>getP(D.sel);
const idade=p=>{if(!p.nasc)return 0;const d=parseD(p.nasc),t=new Date();let a=t.getFullYear()-d.getFullYear();if(t<new Date(t.getFullYear(),d.getMonth(),d.getDate()))a--;return a>=0&&a<130?a:0};
const meds=p=>[...(p.medidas||[])].sort((a,b)=>a.data<b.data?-1:a.data>b.data?1:0);
const withPeso=p=>meds(p).filter(m=>num(m.peso)>0);
const lastM=p=>meds(p).slice(-1)[0]||null;
const pesoAtual=p=>{const m=withPeso(p).slice(-1)[0];return m?num(m.peso):0};
const pesoInicial=p=>{const m=withPeso(p)[0];return m?num(m.peso):0};
const imc=p=>{const w=pesoAtual(p),h=num(p.altura)/100;return w&&h>0.5?w/(h*h):0};
const imcClasse=v=>!v?'—':v<18.5?'Baixo peso':v<25?'Eutrofia':v<30?'Sobrepeso':v<35?'Obesidade I':v<40?'Obesidade II':'Obesidade III';
function tmb(p){const w=pesoAtual(p),h=num(p.altura),a=idade(p);if(!w||!h||!a)return 0;return 10*w+6.25*h-5*a+(p.sexo==='M'?5:-161)}
const getTot=p=>tmb(p)*num(p.atividade||1.2);
const metaKcal=p=>{const g=getTot(p);return g?Math.max(0,Math.round(g+num((p.metas||{}).ajuste))):0};
function macroMeta(p){
  const m=p.metas||{},k=metaKcal(p),w=pesoAtual(p);
  const r={kcal:k,c:k*num(m.cho)/400,p:k*num(m.ptn)/400,l:k*num(m.lip)/900};
  r.pkg=w?r.p/w:0;r.lkg=w?r.l/w:0;r.ckg=w?r.c/w:0;return r;
}
function nut(it){const f=FMAP[it.fid];if(!f)return{kcal:0,p:0,c:0,l:0,fib:0};const k=num(it.g)/100;return{kcal:f.kcal*k,p:f.p*k,c:f.c*k,l:f.l*k,fib:f.fib*k}}
const sumN=a=>a.reduce((s,x)=>({kcal:s.kcal+x.kcal,p:s.p+x.p,c:s.c+x.c,l:s.l+x.l,fib:s.fib+x.fib}),{kcal:0,p:0,c:0,l:0,fib:0});
const mealTot=m=>sumN((m.itens||[]).map(nut));
const dayTot=p=>sumN((p.refeicoes||[]).map(mealTot));
const sortedMeals=p=>[...(p.refeicoes||[])].sort((a,b)=>String(a.hora).localeCompare(String(b.hora)));
const trAge=p=>idade(p)?idade(p)+' anos':'';
function lastActivity(p){
  const ds=[p.criado,...(p.medidas||[]).map(m=>m.data),...(p.versoes||[]).map(v=>v.data),...(p.execucoes||[]).map(e=>e.data),...(p.obs||[]).map(o=>o.data)].filter(Boolean);
  return ds.sort().slice(-1)[0]||null;
}
const ativos=()=>D.patients.filter(p=>p.status==='ativo');
function execSemana(p,ref=today(),dias=7){return(p.execucoes||[]).filter(e=>{const n=diffDays(e.data,ref);return n>=0&&n<dias}).length}

/* ======================= 7. DADOS DE DEMONSTRAÇÃO ======================= */
function seedDemo(){
  const mk=(o)=>Object.assign(newPatient(),o,{demo:true});
  const it=(fid,g)=>({fid,g:String(g)});
  const meal=(t,itens,obs)=>({id:uid(),tipo:t,nome:MEAL_TYPES[t].n,hora:MEAL_TYPES[t].h,itens,obs:obs||''});
  const ex=(nome,grupo,s,r,c,d,obs)=>({id:uid(),nome,grupo,series:s,reps:r,carga:c,desc:d,obs:obs||'',img:''});
  const m1=mk({nome:'Mariana Souza',sexo:'F',nasc:'1992-04-18',altura:'165',objetivo:'Emagrecimento',atividade:'1.375',status:'ativo',criado:dAgo(150),
    consent:{ok:true,data:dAgo(150)},metas:{pesoAlvo:'68',ajuste:-400,cho:50,ptn:25,lip:25,treinosSemana:3},
    obs:[{id:uid(),data:dAgo(20),texto:'Boa adesão ao plano. Relatou mais disposição no treino da manhã.'}],
    medidas:[[150,80.4,34,null,92,110],[120,79.1,null,null,91,109],[90,77.8,33,null,89,108],[60,76.9,32,null,87,106],[30,75.6,31,28.1,85,105],[7,74.8,30.5,28.4,84,104]].map(a=>({id:uid(),data:dAgo(a[0]),peso:String(a[1]),gc:a[2]?String(a[2]):'',massa:a[3]?String(a[3]):'',cintura:String(a[4]),quadril:String(a[5]),torax:'',braco:'',coxa:''})),
    refeicoes:[meal('cafe',[it('pai',50),it('ovo',100),it('mam',150),it('caf',100)]),meal('lanche_m',[it('yon',170),it('ave',15),it('mor2',100)]),
      meal('almoco',[it('arr',135),it('fec',86),it('fra',120),it('alf',40),it('tom',60),it('azu',6)],'Temperar a salada com limão.'),meal('lanche_t',[it('ban',70),it('pas',15)]),
      meal('jantar',[it('bdo',130),it('til',120),it('bro',80),it('azu',5)]),meal('ceia',[it('led',200)])],
    treinos:[{id:uid(),nome:'Treino A — Inferiores',dias:[1,4],obs:'Aquecer 5 min antes.',exs:[ex('Agachamento livre','quadriceps','3','12','Moderada','60'),ex('Elevação pélvica','gluteos','3','15','Moderada','60'),ex('Mesa flexora','posterior','3','12','Moderada','60'),ex('Panturrilha em pé','panturrilha','4','15','Leve','45')]},
      {id:uid(),nome:'Treino B — Superiores',dias:[2,5],obs:'',exs:[ex('Puxada frontal','costas','3','12','Moderada','60'),ex('Supino inclinado com halteres','peito','3','12','Moderada','60'),ex('Elevação lateral','ombros','3','15','Leve','45'),ex('Prancha','abdomen','3','30 s','Peso corporal','45')]}],
    orient:'Beber ao menos 2 litros de água por dia.\nEvitar pular refeições; levar os lanches quando sair.'});
  m1.versoes=[{id:uid(),data:dAgo(60),nome:'Plano inicial',kcal:1620,c:190,p:98,l:52,fib:24},{id:uid(),data:dAgo(30),nome:'Ajuste do mês 2',kcal:1580,c:182,p:102,l:50,fib:26}];
  m1.execucoes=[3,5,6,8,10,12,13,15,17,19,20,22,24,26,27,31,33,35,38,41,45,48,52].map((n,i)=>({id:uid(),tid:m1.treinos[i%2].id,nome:m1.treinos[i%2].nome,data:dAgo(n),nota:''}));
  const m2=mk({nome:'Rafael Lima',sexo:'M',nasc:'1998-09-03',altura:'178',objetivo:'Ganho de massa',atividade:'1.55',status:'ativo',criado:dAgo(100),
    consent:{ok:true,data:dAgo(100)},metas:{pesoAlvo:'80',ajuste:350,cho:55,ptn:25,lip:20,treinosSemana:4},
    medidas:[[100,68.2,14,31.5,80,94],[70,69.4,14,32.1,81,95],[40,70.8,13.5,32.9,81,96],[12,71.9,13,33.6,82,97]].map(a=>({id:uid(),data:dAgo(a[0]),peso:String(a[1]),gc:String(a[2]),massa:String(a[3]),cintura:String(a[4]),quadril:String(a[5]),torax:'',braco:'',coxa:''})),
    refeicoes:[meal('cafe',[it('paf',100),it('ovo',150),it('ban',140),it('lei',200)]),meal('almoco',[it('arr',270),it('fep',172),it('alc',150),it('bro',80)]),meal('lanche_t',[it('whe',30),it('ave',30),it('ban',70)]),meal('jantar',[it('mac',220),it('mor',100),it('tom',60)])],
    treinos:[{id:uid(),nome:'Treino Push',dias:[1,4],obs:'',exs:[ex('Supino reto com barra','peito','4','8','Pesada','90'),ex('Desenvolvimento com halteres','ombros','3','10','Moderada','75'),ex('Tríceps corda','triceps','3','12','Moderada','60')]},
      {id:uid(),nome:'Treino Pull',dias:[2,5],obs:'',exs:[ex('Remada curvada','costas','4','8','Pesada','90'),ex('Puxada frontal','costas','3','10','Moderada','75'),ex('Rosca direta','biceps','3','12','Moderada','60')]}]});
  m2.execucoes=[2,4,6,9,11,13,16,18,20,23,25,27].map((n,i)=>({id:uid(),tid:m2.treinos[i%2].id,nome:m2.treinos[i%2].nome,data:dAgo(n),nota:''}));
  const m3=mk({nome:'Camila Torres',sexo:'F',nasc:'1985-12-01',altura:'160',objetivo:'Reeducação alimentar',atividade:'1.2',status:'pausa',criado:dAgo(80),
    consent:{ok:true,data:dAgo(80)},metas:{pesoAlvo:'',ajuste:0,cho:50,ptn:20,lip:30,treinosSemana:2},
    medidas:[[80,66.5,'',''],[50,66.1,'','']].map(a=>({id:uid(),data:dAgo(a[0]),peso:String(a[1]),gc:'',massa:'',cintura:'',quadril:'',torax:'',braco:'',coxa:''})),
    obs:[{id:uid(),data:dAgo(45),texto:'Pausa solicitada por viagem. Retorna no próximo mês.'}]});
  D.patients.push(m1,m2,m3);D.sel=m1.id;D.demoSeeded=true;
}
const hasDemo=()=>D.patients.some(p=>p.demo);

/* ======================= 8. MODAIS, AVISOS, VALIDAÇÃO ======================= */
function toast(msg,kind){
  const el=document.createElement('div');el.className='toast'+(kind==='err'?' err':'');
  el.innerHTML=I(kind==='err'?'circle-alert':'circle-check')+'<span>'+esc(msg)+'</span>';
  $('#toasts').appendChild(el);setTimeout(()=>{el.style.transition='opacity .3s';el.style.opacity='0';setTimeout(()=>el.remove(),300)},3200);
}
let MODAL_OK=null,MODAL_FOCUS=null;
function openModal(html,size){
  MODAL_FOCUS=document.activeElement;
  const ov=$('#overlay');ov.innerHTML='<div class="modal '+(size||'')+'" role="dialog" aria-modal="true">'+html+'</div>';
  ov.hidden=false;document.body.style.overflow='hidden';hydrate(ov);
  const f=$('input:not([type=hidden]):not([type=file]),select,textarea',ov);if(f&&window.innerWidth>700)f.focus();
}
function closeModal(){const ov=$('#overlay');ov.hidden=true;ov.innerHTML='';document.body.style.overflow='';MODAL_OK=null;if(MODAL_FOCUS&&MODAL_FOCUS.focus&&document.contains(MODAL_FOCUS))MODAL_FOCUS.focus()}
function formModal({title,form,body,submit='Salvar',size,extra=''}){
  openModal('<div class="modal-h"><h2>'+esc(title)+'</h2><button class="icon-btn sm" data-act="closeModal" aria-label="Fechar">'+I('x')+'</button></div>'
   +'<form data-form="'+form+'" novalidate><div class="modal-b">'+body+'</div><div class="modal-f">'+extra+'<button type="button" class="btn btn-ghost" data-act="closeModal">Cancelar</button><button type="submit" class="btn btn-primary">'+esc(submit)+'</button></div></form>',size);
}
function confirmBox({title,text,ok='Confirmar',danger=true,onOk}){
  MODAL_OK=onOk;
  openModal('<div class="modal-h"><h2>'+esc(title)+'</h2></div><div class="modal-b"><p>'+text+'</p></div><div class="modal-f"><button class="btn btn-ghost" data-act="closeModal">Cancelar</button><button class="btn '+(danger?'btn-danger solid':'btn-primary')+'" data-act="confirmOk">'+esc(ok)+'</button></div>','sm');
}
ACT.closeModal=()=>closeModal();
ACT.confirmOk=()=>{const f=MODAL_OK;closeModal();if(f)f()};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!$('#overlay').hidden)closeModal();else closePops()}
});
$('#overlay').addEventListener('mousedown',e=>{if(e.target.id==='overlay')closeModal()});

function clearErrs(form){$$('.field-err',form).forEach(x=>x.remove());$$('[aria-invalid]',form).forEach(x=>x.removeAttribute('aria-invalid'))}
function fail(form,name,msg){
  const el=form.elements[name];if(!el)return false;el.setAttribute('aria-invalid','true');
  const sp=document.createElement('span');sp.className='field-err';sp.textContent=msg;
  const host=el.closest('.field')||el.parentNode;host.appendChild(sp);
  if(!form.__focused){el.focus();form.__focused=1}return false;
}
function formVals(form){clearErrs(form);form.__focused=0;const o={};[...new FormData(form).entries()].forEach(([k,v])=>{o[k]=typeof v==='string'?v.trim():v});return o}
function fieldHTML(label,name,val,opts={}){
  const {type='text',attrs='',cls='',hint=''}=opts;
  return '<label class="field '+cls+'"><span>'+label+'</span><input name="'+name+'" type="'+type+'" value="'+esc(val==null?'':val)+'" '+attrs+'>'+(hint?'<span class="small" style="font-weight:400">'+hint+'</span>':'')+'</label>';
}
function selectHTML(label,name,options,val,cls=''){
  return '<label class="field '+cls+'"><span>'+label+'</span><select name="'+name+'">'+options.map(o=>{const v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return '<option value="'+esc(v)+'"'+(String(val)===String(v)?' selected':'')+'>'+esc(l)+'</option>'}).join('')+'</select></label>';
}
function readImage(file,max=256){
  return new Promise((res,rej)=>{
    if(!file||!/^image\//.test(file.type))return rej(new Error('Escolha um arquivo de imagem.'));
    const fr=new FileReader();fr.onerror=()=>rej(new Error('Não foi possível ler o arquivo.'));
    fr.onload=()=>{const im=new Image();im.onerror=()=>rej(new Error('Imagem inválida.'));
      im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));
        c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};im.src=fr.result};
    fr.readAsDataURL(file);
  });
}
const avatarHTML=(o,cls='')=>'<span class="avatar '+cls+'">'+(o&&o.foto?'<img alt="" src="'+esc(o.foto)+'">':esc(initials(o&&o.nome)))+'</span>';

/* ======================= 9. AUTENTICAÇÃO (local) ======================= */
const rnd=n=>{const a=new Uint8Array(n);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<n;i++)a[i]=Math.floor(Math.random()*256)}return a};
const hex=a=>[...a].map(b=>b.toString(16).padStart(2,'0')).join('');
async function kdf(pw,salt){
  try{
    const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:150000,hash:'SHA-256'},key,256);
    return hex(new Uint8Array(bits));
  }catch(e){let h=5381;const s=salt+pw;for(let r=0;r<3000;r++)for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'f'+(h>>>0).toString(16)}
}
function genCode(){const al='ABCDEFGHJKMNPQRSTUVWXYZ23456789',b=rnd(12);let s='';for(let i=0;i<12;i++){s+=al[b[i]%al.length];if(i%4===3&&i<11)s+='-'}return s}
const okMail=s=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
let FAILS=0,LOCK=0;
function showAuth(which){
  ['formLogin','formRegister','panelCode','formRecover'].forEach(id=>{$('#'+id).hidden=true});
  $('#'+which).hidden=false;$$('.auth-error').forEach(e=>e.hidden=true);
  $('#switchToRegister').hidden=!!ACC;
}
const showErr=(id,msg)=>{const e=$('#'+id);e.textContent=msg;e.hidden=false};
function enterApp(email,keep){
  store.set(KEYS.sess,JSON.stringify({email,t:Date.now()}),!keep);
  $('#auth').hidden=true;$('#app').hidden=false;startApp();
}
$('#formLogin').addEventListener('submit',async e=>{
  e.preventDefault();$('#errLogin').hidden=true;
  const email=$('#loginEmail').value.trim().toLowerCase(),pw=$('#loginPass').value;
  if(!email||!pw)return showErr('errLogin','Informe e-mail e senha.');
  if(!okMail(email))return showErr('errLogin','Digite um e-mail válido.');
  if(!ACC)return showErr('errLogin','Nenhuma conta encontrada neste navegador. Toque em “Criar conta”.');
  if(Date.now()<LOCK)return showErr('errLogin','Muitas tentativas. Aguarde '+Math.ceil((LOCK-Date.now())/1000)+' segundos.');
  const h=await kdf(pw,ACC.salt);
  if(email!==ACC.email||h!==ACC.hash){FAILS++;if(FAILS>=5){LOCK=Date.now()+30000;FAILS=0}return showErr('errLogin','E-mail ou senha incorretos.')}
  FAILS=0;enterApp(email,$('#loginKeep').checked);
});
$('#formRegister').addEventListener('submit',async e=>{
  e.preventDefault();$('#errRegister').hidden=true;
  const nome=$('#regNome').value.trim(),email=$('#regEmail').value.trim().toLowerCase(),pw=$('#regPass').value,pw2=$('#regPass2').value;
  if(ACC)return showErr('errRegister','Já existe uma conta neste navegador. Use “Entrar” ou recupere a senha.');
  if(nome.length<2)return showErr('errRegister','Informe seu nome.');
  if(!okMail(email))return showErr('errRegister','Digite um e-mail válido.');
  if(pw.length<8)return showErr('errRegister','A senha precisa ter no mínimo 8 caracteres.');
  if(pw!==pw2)return showErr('errRegister','As senhas não conferem.');
  const salt=hex(rnd(16)),rs=hex(rnd(16)),code=genCode();
  ACC={nome,email,crn:$('#regCrn').value.trim(),foto:'',salt,hash:await kdf(pw,salt),rsalt:rs,rhash:await kdf(code.replace(/-/g,''),rs)};
  if(saveAcc()===false)return showErr('errRegister','Não foi possível salvar a conta neste navegador.');
  $('#recoveryCode').textContent=code;showAuth('panelCode');$('#loginEmail').value=email;
});
$('#btnCodeOk').addEventListener('click',()=>{$('#recoveryCode').textContent='';showAuth('formLogin');$('#loginPass').focus()});
$('#formRecover').addEventListener('submit',async e=>{
  e.preventDefault();$('#errRecover').hidden=true;
  const email=$('#recEmail').value.trim().toLowerCase(),code=$('#recCode').value.toUpperCase().replace(/[^A-Z0-9]/g,''),pw=$('#recPass').value;
  if(!ACC)return showErr('errRecover','Nenhuma conta encontrada neste navegador.');
  if(pw.length<8)return showErr('errRecover','A nova senha precisa ter no mínimo 8 caracteres.');
  if(Date.now()<LOCK)return showErr('errRecover','Muitas tentativas. Aguarde alguns segundos.');
  const h=await kdf(code,ACC.rsalt);
  if(email!==ACC.email||h!==ACC.rhash){FAILS++;if(FAILS>=5){LOCK=Date.now()+30000;FAILS=0}return showErr('errRecover','E-mail ou código de recuperação incorretos.')}
  ACC.salt=hex(rnd(16));ACC.hash=await kdf(pw,ACC.salt);saveAcc();
  showAuth('formLogin');$('#loginEmail').value=email;$('#loginPass').value='';toast('Senha redefinida. Entre com a nova senha.');
});
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-auth]');if(a){showAuth({login:'formLogin',register:'formRegister',recover:'formRecover'}[a.dataset.auth]);return}
  const ey=e.target.closest('[data-eye]');if(ey){const i=$('#'+ey.dataset.eye);const show=i.type==='password';i.type=show?'text':'password';ey.innerHTML=I(show?'eye-off':'eye');ey.setAttribute('aria-label',show?'Ocultar senha':'Mostrar senha')}
});
ACT.logout=()=>{store.del(KEYS.sess);closePops();location.hash='';$('#app').hidden=true;$('#auth').hidden=false;$('#loginPass').value='';showAuth('formLogin')};

/* ======================= 10. TEMA, MARCA, ROTAS ======================= */
function applyPrefs(){
  document.documentElement.dataset.theme=D.prefs.tema||'auto';
  $$('[data-appname]').forEach(e=>e.textContent=D.prefs.appName||'NutriStudio');
  document.title=D.prefs.appName||'NutriStudio';
}
const ROUTES=[['painel','Painel','layout-dashboard'],['alimentacao','Alimentação','utensils'],['balanca','Balança','scale'],['treinos','Treinos','dumbbell'],['pacientes','Pacientes','users'],['ajustes','Ajustes','settings']];
function parseHash(){
  const h=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean).map(decodeURIComponent);
  const r=ROUTES.some(x=>x[0]===h[0])?h[0]:'painel';
  U.route=r;U.sub=h[1]||'';U.id=null;
  if(r==='pacientes'&&h[1]){U.id=h[1];U.sub=h[2]||'resumo'}
}
function go(path){const h='#/'+path;if(location.hash===h)render();else location.hash=h}
ACT.go=el=>go(el.dataset.to);
function navHTML(kind){
  return ROUTES.map(r=>kind==='side'
    ?'<a href="#/'+r[0]+'" class="nav-item'+(U.route===r[0]?' on':'')+'">'+I(r[2])+'<span>'+r[1]+'</span></a>'
    :'<a href="#/'+r[0]+'" class="tab-item'+(U.route===r[0]?' on':'')+'" aria-label="'+r[1]+'">'+I(r[2])+'<span>'+r[1]+'</span></a>').join('');
}

/* ======================= 11. CABEÇALHO: PACIENTE, BUSCA, NOTIFICAÇÕES ======================= */
const POPS=['searchResults','notifPanel','userMenu','patientPanel'];
function closePops(except){
  POPS.forEach(id=>{if(id!==except){const el=$('#'+id);if(el)el.hidden=true}});
  ['btnNotif','btnUser','btnPatient'].forEach(id=>{const b=$('#'+id);if(b)b.setAttribute('aria-expanded','false')});
  if(except!=='searchResults')$('#searchWrap').classList.remove('open');
}
function togglePop(id,btn,fill){
  const el=$('#'+id),open=el.hidden;closePops(open?id:null);
  if(open){fill();el.hidden=false;if(btn)btn.setAttribute('aria-expanded','true');hydrate(el)}
}
document.addEventListener('click',e=>{if(!e.target.closest('.pop-wrap')&&!e.target.closest('.search'))closePops()});

function renderPatientBtn(){
  const p=curP(),b=$('#btnPatient');
  b.innerHTML=p?avatarHTML(p,'sm')+'<span class="pb-txt"><span class="pb-lab">Paciente</span><span class="pb-name">'+esc(p.nome||'Sem nome')+'</span></span>'+I('chevron-down')
    :'<span class="pb-txt" style="padding-left:8px"><span class="pb-lab">Paciente</span><span class="pb-name">Selecionar</span></span>'+I('chevron-down');
}
function patientPanelHTML(q=''){
  const nq=norm(q),L=D.patients.filter(p=>p.status!=='arquivado'&&(!nq||norm(p.nome).includes(nq)));
  return '<div class="pp-search"><input type="search" id="ppQ" placeholder="Buscar paciente" value="'+esc(q)+'" aria-label="Buscar paciente" autocomplete="off"></div><div class="pp-list" id="ppList">'
   +(L.length?L.map(p=>'<button class="pop-item'+(p.id===D.sel?' on':'')+'" data-act="selectPatient" data-id="'+p.id+'">'+avatarHTML(p,'sm')+'<span class="grow"><b>'+esc(p.nome||'Sem nome')+'</b><small>'+esc(p.objetivo||'')+(p.demo?' · demonstração':'')+'</small></span><i class="status-dot '+p.status+'"></i></button>').join(''):'<p class="muted small" style="padding:12px">Nenhum paciente encontrado.</p>')
   +'</div><div class="pop-sep"></div><button class="pop-item" data-act="newPatient">'+I('user-plus')+'<span class="grow"><b>Novo paciente</b></span></button>';
}
ACT.selectPatient=el=>{
  D.sel=el.dataset.id;save();closePops();renderPatientBtn();
  if(U.route==='pacientes'&&U.id)go('pacientes/'+D.sel+'/'+U.sub);else render();
  toast('Paciente selecionado: '+(curP()||{}).nome);
};
$('#btnPatient').addEventListener('click',e=>{togglePop('patientPanel',e.currentTarget,()=>{$('#patientPanel').innerHTML=patientPanelHTML()});const q=$('#ppQ');if(q)q.focus()});
document.addEventListener('input',e=>{
  if(e.target.id==='ppQ'){const nq=e.target.value;$('#patientPanel').innerHTML=patientPanelHTML(nq);const q=$('#ppQ');q.focus();q.setSelectionRange(nq.length,nq.length);hydrate($('#patientPanel'))}
});

/* Busca global */
const searchHTML=q=>{
  const nq=norm(q);if(nq.length<2)return '';
  const ps=D.patients.filter(p=>norm(p.nome).includes(nq)).slice(0,5),fs=FOODS.filter(f=>norm(f.nome).includes(nq)).slice(0,6);
  let h='';
  if(ps.length)h+='<h4>Pacientes</h4>'+ps.map(p=>'<button class="pop-item" data-act="openPatient" data-id="'+p.id+'">'+avatarHTML(p,'sm')+'<span class="grow"><b>'+esc(p.nome)+'</b><small>'+esc(p.objetivo||'')+'</small></span></button>').join('');
  if(fs.length)h+='<h4>Alimentos</h4>'+fs.map(f=>'<button class="pop-item" data-act="openFood" data-q="'+esc(f.nome)+'"><span style="font-size:20px;width:30px;text-align:center">'+esc(f.ic)+'</span><span class="grow"><b>'+esc(f.nome)+'</b><small>'+n1(f.kcal)+' kcal / 100 g</small></span></button>').join('');
  return h||'<p class="muted small" style="padding:12px">Nada encontrado para “'+esc(q)+'”.</p>';
};
$('#searchInput').addEventListener('input',e=>{
  const h=searchHTML(e.target.value),box=$('#searchResults');
  if(!h){box.hidden=true;return}
  closePops('searchResults');box.innerHTML=h;box.hidden=false;hydrate(box);
});
$('#searchInput').addEventListener('focus',e=>{if(e.target.value.length>1)e.target.dispatchEvent(new Event('input'))});
$('#btnSearchM').addEventListener('click',()=>{const w=$('#searchWrap');closePops();w.classList.toggle('open');if(w.classList.contains('open'))$('#searchInput').focus()});
ACT.openPatient=el=>{closePops();$('#searchInput').value='';D.sel=el.dataset.id;save();renderPatientBtn();go('pacientes/'+el.dataset.id+'/resumo')};
ACT.openFood=el=>{closePops();$('#searchInput').value='';U.foodQ=el.dataset.q;go('alimentacao/base')};

/* Menu do usuário */
function userMenuHTML(){
  const t=D.prefs.tema;
  return '<button class="pop-item" data-act="go" data-to="ajustes/perfil">'+I('user')+'<span class="grow"><b>Meu perfil</b></span></button>'
   +'<button class="pop-item" data-act="go" data-to="ajustes/interface">'+I('palette')+'<span class="grow"><b>Preferências</b></span></button>'
   +'<button class="pop-item" data-act="quickTheme">'+I(t==='dark'?'sun':'moon')+'<span class="grow"><b>'+(t==='dark'?'Modo claro':'Modo escuro')+'</b></span></button>'
   +'<div class="pop-sep"></div><button class="pop-item" data-act="logout">'+I('log-out')+'<span class="grow"><b>Sair</b></span></button>';
}
$('#btnUser').addEventListener('click',e=>togglePop('userMenu',e.currentTarget,()=>{$('#userMenu').innerHTML=userMenuHTML()}));
ACT.quickTheme=()=>{const dark=document.documentElement.dataset.theme==='dark'||(D.prefs.tema==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches);D.prefs.tema=dark?'light':'dark';save();applyPrefs();closePops();if(U.route==='ajustes')render()};
function renderUser(){
  const nm=(ACC&&ACC.nome)||'Profissional';
  $('#userAvatar').outerHTML='<span class="avatar" id="userAvatar">'+(ACC&&ACC.foto?'<img alt="" src="'+esc(ACC.foto)+'">':esc(initials(nm)))+'</span>';
  $('#userName').textContent=nm;
  $('#sideUser').innerHTML=avatarHTML(ACC)+'<div><b>'+esc(nm)+'</b><small>'+esc((ACC&&ACC.crn)||ACC&&ACC.email||'')+'</small></div>';
}

/* Notificações (calculadas a partir dos dados reais) */
function buildNotifs(){
  const L=[],P=D.prefs;
  ativos().forEach(p=>{
    const lm=withPeso(p).slice(-1)[0];
    if(P.nPesagem){
      if(!lm)L.push({id:'pes0:'+p.id,ic:'scale',tone:'am',t:p.nome+' ainda não tem pesagem',s:'Registre a primeira avaliação.',p:p.id,to:'balanca'});
      else if(diffDays(lm.data,today())>=P.pesagemDias)L.push({id:'pes:'+p.id+':'+lm.data,ic:'scale',tone:'am',t:p.nome+' sem pesagem '+agoTxt(lm.data).replace('há ','há mais de ').replace('mais de mais de','mais de'),s:'Última em '+dBR(lm.data)+'. Hora de reavaliar.',p:p.id,to:'balanca'});
    }
    if(P.nPlano&&!(p.refeicoes||[]).some(m=>m.itens.length))L.push({id:'plano:'+p.id,ic:'utensils',tone:'',t:p.nome+' está sem plano alimentar',s:'Monte as refeições na aba Alimentação.',p:p.id,to:'alimentacao/plano'});
    if(P.nTreino&&(p.treinos||[]).length){
      const ult=(p.execucoes||[]).map(e=>e.data).sort().slice(-1)[0];
      if(!ult||diffDays(ult,today())>=14)L.push({id:'trn:'+p.id+':'+(ult||'x'),ic:'dumbbell',tone:'',t:p.nome+' sem treino registrado há 14 dias',s:ult?'Último: '+dBR(ult):'Nenhuma execução registrada.',p:p.id,to:'treinos'});
    }
  });
  return L;
}
const unreadNotifs=()=>buildNotifs().filter(n=>!D.prefs.notifRead.includes(n.id));
function renderBadge(){const n=unreadNotifs().length,b=$('#notifBadge');b.hidden=!n;b.textContent=n>9?'9+':n}
$('#btnNotif').addEventListener('click',e=>togglePop('notifPanel',e.currentTarget,()=>{
  const L=buildNotifs();
  $('#notifPanel').innerHTML='<div class="row" style="padding:6px 10px"><h3 class="grow">Notificações</h3>'+(L.length?'<button class="link small" data-act="readAll">Marcar como lidas</button>':'')+'</div>'
   +(L.length?L.map(n=>'<button class="pop-item" data-act="openNotif" data-id="'+esc(n.id)+'" data-p="'+n.p+'" data-to="'+n.to+'"><span class="feed"><span class="fi '+n.tone+'">'+I(n.ic)+'</span></span><span class="grow"><b style="white-space:normal">'+esc(n.t)+'</b><small style="white-space:normal">'+esc(n.s)+'</small></span>'+(D.prefs.notifRead.includes(n.id)?'':'<i class="status-dot ativo"></i>')+'</button>').join('')
     :'<p class="muted" style="padding:16px;text-align:center">Tudo em dia por aqui.</p>');
}));
ACT.readAll=()=>{D.prefs.notifRead=[...new Set([...D.prefs.notifRead,...buildNotifs().map(n=>n.id)])];save();renderBadge();$('#notifPanel').hidden=true};
ACT.openNotif=el=>{if(!D.prefs.notifRead.includes(el.dataset.id))D.prefs.notifRead.push(el.dataset.id);D.sel=el.dataset.p;save();closePops();renderPatientBtn();renderBadge();go(el.dataset.to)};

/* ======================= 12. GRÁFICOS (SVG) ======================= */
let GID=0;
const chartW=()=>window.innerWidth<700?360:640;
const MEAL_SHORT={cafe:'Café',lanche_m:'Lanche M.',almoco:'Almoço',lanche_t:'Lanche T.',jantar:'Jantar',ceia:'Ceia'};
const chartEmpty=msg=>'<div class="chart-empty">'+esc(msg)+'</div>';
function niceStep(range,n){const raw=range/n||1,mag=Math.pow(10,Math.floor(Math.log10(raw))),r=raw/mag;return(r<=1?1:r<=2?2:r<=5?5:10)*mag}
function yTicks(lo,hi){
  if(hi===lo){lo-=1;hi+=1}
  const pad=(hi-lo)*.08;lo-=pad;hi+=pad;
  const st=niceStep(hi-lo,4),t0=Math.floor(lo/st)*st,t1=Math.ceil(hi/st)*st,t=[];
  for(let v=t0;v<=t1+st/2&&t.length<9;v+=st)t.push(round(v,6));
  return t;
}
function lineChart({series,ref,yFmt=v=>n1(v,1),h=220,w=chartW(),aria='Gráfico de linha'}){
  series=series.filter(s=>s.pts&&s.pts.length);
  if(!series.length)return chartEmpty('Sem dados suficientes para o gráfico.');
  const L=46,R=18,T=18,B=30,all=series.flatMap(s=>s.pts);
  const ts=all.map(p=>parseD(p.d).getTime());let x0=Math.min(...ts),x1=Math.max(...ts);
  const single=x0===x1;if(single){x0-=432e5*2;x1+=432e5*2}
  const vals=all.map(p=>p.v);if(ref)vals.push(ref.v);
  const tk=yTicks(Math.min(...vals),Math.max(...vals)),y0=tk[0],y1=tk[tk.length-1];
  const X=t=>L+(w-L-R)*(t-x0)/(x1-x0),Y=v=>T+(h-T-B)*(1-(v-y0)/(y1-y0));
  const gid='g'+(++GID);
  let s='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(aria)+'">';
  s+='<defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+series[0].color+'" stop-opacity=".22"/><stop offset="1" stop-color="'+series[0].color+'" stop-opacity="0"/></linearGradient></defs>';
  tk.forEach(v=>{s+='<line class="grid-l" x1="'+L+'" x2="'+(w-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="'+(L-8)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+esc(yFmt(v))+'</text>'});
  const dates=[...new Set(all.map(p=>p.d))].sort(),nl=Math.min(dates.length,w<500?3:5),picks=new Set();
  for(let i=0;i<nl;i++)picks.add(dates[nl===1?0:Math.round(i*(dates.length-1)/(nl-1))]);
  [...picks].forEach(d=>{const x=X(parseD(d).getTime());s+='<text x="'+x+'" y="'+(h-8)+'" text-anchor="middle">'+dShort(d)+'</text>'});
  if(ref){const y=Y(ref.v);s+='<line x1="'+L+'" x2="'+(w-R)+'" y1="'+y+'" y2="'+y+'" stroke="'+(ref.color||'#10B981')+'" stroke-dasharray="5 5" stroke-width="1.6"/><text x="'+(w-R)+'" y="'+(y-6)+'" text-anchor="end" style="fill:'+(ref.color||'#10B981')+';font-weight:700">'+esc(ref.label)+'</text>'}
  series.forEach((se,si)=>{
    const pts=[...se.pts].sort((a,b)=>a.d<b.d?-1:1),xy=pts.map(p=>[X(parseD(p.d).getTime()),Y(p.v)]);
    if(si===0&&pts.length>1)s+='<path d="M'+xy[0][0]+','+(h-B)+' L'+xy.map(a=>a.join(',')).join(' L')+' L'+xy[xy.length-1][0]+','+(h-B)+'Z" fill="url(#'+gid+')"/>';
    if(pts.length>1)s+='<polyline class="ln" points="'+xy.map(a=>a.join(',')).join(' ')+'" stroke="'+se.color+'"/>';
    pts.forEach((p,i)=>{const last=i===pts.length-1;
      s+='<circle class="pt" cx="'+xy[i][0]+'" cy="'+xy[i][1]+'" r="'+(last?5.5:3.5)+'" fill="'+(last?se.color:'var(--surface)')+'" stroke="'+se.color+'" stroke-width="2"><title>'+esc((se.name?se.name+' · ':'')+dBR(p.d)+': '+yFmt(p.v))+'</title></circle>';
      if(last)s+='<text x="'+Math.min(xy[i][0],w-R-12)+'" y="'+(xy[i][1]-12)+'" text-anchor="middle" style="fill:'+se.color+';font-weight:800;font-size:12px">'+esc(yFmt(p.v))+'</text>'});
  });
  return '<div class="chart">'+s+'</svg></div>';
}
function barChart({items,ref,yFmt=v=>n1(v),h=220,w=chartW(),aria='Gráfico de barras',color='var(--primary)'}){
  if(!items.length||items.every(i=>!i.v&&!ref))return chartEmpty('Sem dados para exibir.');
  const L=44,R=14,T=20,B=34,mx=Math.max(...items.map(i=>i.v),ref?ref.v:0,1),tk=yTicks(0,mx*1.05),y1=tk[tk.length-1];
  const Y=v=>T+(h-T-B)*(1-v/y1),bw=(w-L-R)/items.length,bwI=Math.min(46,bw*.62);
  let s='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(aria)+'">';
  tk.filter(v=>v>=0).forEach(v=>{s+='<line class="grid-l" x1="'+L+'" x2="'+(w-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="'+(L-8)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+esc(yFmt(v))+'</text>'});
  items.forEach((it,i)=>{const cx=L+bw*i+bw/2,top=Y(it.v);
    s+='<rect class="barr" style="animation-delay:'+i*60+'ms" x="'+(cx-bwI/2)+'" y="'+top+'" width="'+bwI+'" height="'+Math.max(0,h-B-top)+'" rx="6" fill="'+(it.color||color)+'"><title>'+esc(it.label+': '+yFmt(it.v))+'</title></rect>';
    if(it.v)s+='<text x="'+cx+'" y="'+(top-6)+'" text-anchor="middle" style="font-weight:700;fill:var(--text)">'+esc(yFmt(it.v))+'</text>';
    s+='<text x="'+cx+'" y="'+(h-12)+'" text-anchor="middle">'+esc(it.label)+'</text>'});
  if(ref){const y=Y(ref.v);s+='<line x1="'+L+'" x2="'+(w-R)+'" y1="'+y+'" y2="'+y+'" stroke="#10B981" stroke-dasharray="5 5" stroke-width="1.6"/><text x="'+(w-R)+'" y="'+(y-6)+'" text-anchor="end" style="fill:#10B981;font-weight:700">'+esc(ref.label)+'</text>'}
  return '<div class="chart">'+s+'</svg></div>';
}
function donut({parts,center,sub,size=168}){
  const tot=parts.reduce((a,p)=>a+p.v,0),r=60,C=2*Math.PI*r;let off=0;
  let s='<svg viewBox="0 0 168 168" role="img" aria-label="Distribuição de macronutrientes"><circle cx="84" cy="84" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="20"/>';
  if(tot>0)parts.forEach(p=>{if(!p.v)return;const len=p.v/tot*C;
    s+='<circle class="donut-c" cx="84" cy="84" r="'+r+'" fill="none" stroke="'+p.color+'" stroke-width="20" stroke-dasharray="'+Math.max(0,len-2)+' '+(C-Math.max(0,len-2))+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 84 84)"><title>'+esc(p.label+': '+n1(p.v/tot*100)+'%')+'</title></circle>';off+=len});
  s+='<text class="donut-center" x="84" y="86" text-anchor="middle">'+esc(center||'—')+'</text><text class="donut-sub" x="84" y="102" text-anchor="middle">'+esc(sub||'')+'</text></svg>';
  return '<div class="chart" style="width:'+size+'px">'+s+'</div>';
}
const macroColors={cho:'var(--cho)',ptn:'var(--ptn)',lip:'var(--lip)',fib:'var(--fib)'};
function macroDonutBlock(tot){
  const kc={c:tot.c*4,p:tot.p*4,l:tot.l*9},sum=kc.c+kc.p+kc.l;
  const pc=v=>sum?n1(v/sum*100)+'%':'—';
  return '<div class="donut-wrap">'+donut({parts:[{v:kc.c,color:macroColors.cho,label:'Carboidratos'},{v:kc.p,color:macroColors.ptn,label:'Proteínas'},{v:kc.l,color:macroColors.lip,label:'Lipídios'}],center:n1(tot.kcal),sub:'kcal'})
   +'<div class="stack" style="gap:10px;min-width:150px;flex:1">'
   +[['Carboidratos',tot.c,kc.c,'cho'],['Proteínas',tot.p,kc.p,'ptn'],['Lipídios',tot.l,kc.l,'lip']].map(x=>'<div class="row" style="gap:8px;flex-wrap:nowrap"><i class="dot" style="background:'+macroColors[x[3]]+'"></i><span class="grow"><b>'+x[0]+'</b><br><span class="muted small">'+pc(x[2])+' das calorias</span></span><b class="num">'+n1(x[1])+' g</b></div>').join('')
   +'<div class="row muted small" style="gap:8px;flex-wrap:nowrap"><i class="dot" style="background:var(--fib)"></i><span class="grow">Fibras</span><b class="num" style="color:var(--text)">'+n1(tot.fib)+' g</b></div></div></div>';
}

/* ======================= 13. ATIVIDADES E PAINEL ======================= */
function activityFeed(list){
  const ev=[];
  list.forEach(p=>{
    (p.medidas||[]).forEach(m=>{if(num(m.peso)>0)ev.push({d:m.data,p,ic:'scale',tone:'',t:'Pesagem registrada: '+fW(num(m.peso))})});
    (p.versoes||[]).forEach(v=>ev.push({d:v.data,p,ic:'utensils',tone:'em',t:'Plano alimentar salvo: '+n1(v.kcal)+' kcal'}));
    (p.execucoes||[]).forEach(x=>ev.push({d:x.data,p,ic:'dumbbell',tone:'em',t:'Treino concluído: '+(x.nome||'Treino')}));
    (p.obs||[]).forEach(o=>ev.push({d:o.data,p,ic:'clipboard-list',tone:'am',t:'Observação profissional adicionada'}));
    if(p.criado)ev.push({d:p.criado,p,ic:'user-plus',tone:'',t:'Paciente cadastrado'});
  });
  return ev.sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0);
}
function situacaoAlim(p){
  const tot=dayTot(p),mm=macroMeta(p);
  if(!tot.kcal)return{t:'Sem plano',c:'warn'};
  if(!mm.kcal)return{t:'Plano sem meta',c:''};
  const d=(tot.kcal-mm.kcal)/mm.kcal;
  return Math.abs(d)<=.05?{t:'Dentro da meta',c:'ok'}:d<0?{t:'Abaixo da meta',c:'warn'}:{t:'Acima da meta',c:'warn'};
}
function situacaoTreino(p){
  if(!(p.treinos||[]).length)return{t:'Sem treino',c:'warn'};
  const n=execSemana(p),m=num((p.metas||{}).treinosSemana)||0;
  if(m&&n>=m)return{t:'Meta da semana atingida',c:'ok'};
  return{t:n+(m?' de '+m:'')+' nesta semana',c:n?'':'warn'};
}
function weekCounts(p,weeks=8){
  const out=[];for(let i=weeks-1;i>=0;i--){const end=i*7,start=end+6;
    const n=(p.execucoes||[]).filter(e=>{const k=diffDays(e.data,today());return k>=end&&k<=start}).length;
    out.push({label:dShort(dAgo(start)),v:n})}
  return out;
}
function proximas(sp){
  const L=[],t=today(),wd=new Date().getDay();
  if(sp){
    (sp.treinos||[]).filter(x=>(x.dias||[]).includes(wd)).forEach(x=>L.push({ic:'dumbbell',tone:'em',t:'Hoje: '+x.nome,s:sp.nome,to:'treinos'}));
    const lm=withPeso(sp).slice(-1)[0];
    if(lm){const due=iso(new Date(parseD(lm.data).getTime()+D.prefs.pesagemDias*864e5)),late=diffDays(due,t);
      L.push({ic:'calendar',tone:late>0?'am':'',t:late>0?'Reavaliação atrasada ('+late+' d)':'Próxima reavaliação: '+dBR(due),s:sp.nome,to:'balanca'})}
    else L.push({ic:'calendar',tone:'am',t:'Registrar a primeira pesagem',s:sp.nome,to:'balanca'});
  }
  const atras=ativos().filter(p=>{const lm=withPeso(p).slice(-1)[0];return !lm||diffDays(lm.data,t)>=D.prefs.pesagemDias});
  if(atras.length)L.push({ic:'scale',tone:'am',t:atras.length+(atras.length===1?' paciente com reavaliação pendente':' pacientes com reavaliação pendente'),s:atras.slice(0,3).map(p=>p.nome.split(' ')[0]).join(', '),to:'pacientes'});
  const sem=D.patients.filter(p=>p.status!=='arquivado'&&!(p.consent&&p.consent.ok));
  if(sem.length)L.push({ic:'shield-check',tone:'am',t:sem.length+(sem.length===1?' paciente sem consentimento LGPD':' pacientes sem consentimento LGPD'),s:'Registre o consentimento na ficha',to:'pacientes'});
  return L;
}
const ISSUE=(c)=>c==='ok'?'ok':c==='warn'?'warn':'';
function vPainel(){
  const P=D.patients,ps=P.filter(p=>p.status!=='arquivado'),sp=curP();
  const dels=P.map(p=>{const w=withPeso(p);return w.length>1?num(w[w.length-1].peso)-num(w[0].peso):null}).filter(v=>v!==null);
  const avg=dels.length?dels.reduce((a,b)=>a+b,0)/dels.length:null;
  const t=today();
  const rec=P.reduce((a,p)=>a+(p.medidas||[]).filter(m=>diffDays(m.data,t)<=30&&diffDays(m.data,t)>=0).length+(p.execucoes||[]).filter(e=>diffDays(e.data,t)<=30&&diffDays(e.data,t)>=0).length,0);
  const hr=new Date().getHours(),greet=hr<12?'Bom dia':hr<18?'Boa tarde':'Boa noite';
  let h='<div class="page-head"><div class="grow"><h1>'+greet+(ACC&&ACC.nome?', '+esc(firstName(ACC.nome)):'')+'</h1><p>'+DIAS_FULL[new Date().getDay()]+', '+dBR(t)+'</p></div><div class="page-actions"><button class="btn btn-primary" data-act="newPatient">'+I('user-plus')+'Novo paciente</button></div></div>';
  if(hasDemo())h+='<div class="banner warn">'+I('info')+'<span class="grow"><b>Dados de demonstração.</b> Os pacientes marcados como demonstração são fictícios. Remova-os em Ajustes → Dados e privacidade.</span><a class="btn btn-sm btn-ghost" href="#/ajustes/dados">Abrir ajustes</a></div>';
  if(!P.length)return h+'<div class="card empty">'+imgSlot('peopleEmpty','',360)+'<h3>Nenhum paciente cadastrado</h3><p>Cadastre o primeiro paciente para montar plano alimentar, treino e acompanhar a evolução.</p><button class="btn btn-primary" data-act="newPatient">'+I('user-plus')+'Cadastrar paciente</button></div>';
  h+='<div class="g4 keep2" style="margin-bottom:16px">'
   +kpi('users','','Pacientes cadastrados',n1(P.length),P.filter(p=>p.status==='arquivado').length+' arquivados')
   +kpi('heart-pulse','em','Pacientes ativos',n1(ativos().length),P.filter(p=>p.status==='pausa').length+' em pausa')
   +kpi('trending-down','li','Variação média de peso',avg===null?'—':(avg>0?'+':avg<0?'−':'')+n1(Math.abs(wOut(avg)),1)+'<small>'+wU()+'</small>',dels.length?'entre '+dels.length+(dels.length===1?' paciente':' pacientes')+' com 2+ pesagens':'precisa de 2+ pesagens')
   +kpi('history','am','Registros em 30 dias',n1(rec),'pesagens e treinos')
   +'</div>';
  if(sp){
    const lm=withPeso(sp).slice(-1)[0],sa=situacaoAlim(sp),st=situacaoTreino(sp),ini=pesoInicial(sp),atual=pesoAtual(sp),alvo=num((sp.metas||{}).pesoAlvo);
    h+='<div class="card" style="margin-bottom:16px"><div class="hero-card">'+avatarHTML(sp,'lg')+'<div class="info"><div class="row" style="gap:8px"><h2>'+esc(sp.nome)+'</h2>'+(sp.demo?'<span class="demo-tag">Demonstração</span>':'')+'<span class="pill '+(sp.status==='ativo'?'ok':'mute')+'">'+STATUS[sp.status]+'</span></div><div class="meta-line"><span>'+esc(sp.objetivo||'')+'</span>'+(idade(sp)?'<span>'+trAge(sp)+'</span>':'')+'<span>Último registro '+agoTxt(lastActivity(sp))+'</span></div></div>'
     +'<a class="btn btn-ghost btn-sm" href="#/pacientes/'+sp.id+'/resumo">Ficha completa '+I('arrow-right')+'</a></div>'
     +'<div class="g4 keep2" style="margin-top:16px"><div class="stat-b"><span class="muted small">Último peso</span><div class="kpi-val" style="font-size:20px">'+fW(atual)+'</div><span class="muted small">'+(lm?dBR(lm.data):'sem pesagem')+'</span></div>'
     +'<div class="stat-b"><span class="muted small">Situação alimentar</span><div style="margin:6px 0"><span class="pill '+ISSUE(sa.c)+'">'+sa.t+'</span></div><span class="muted small">'+(metaKcal(sp)?'Meta '+n1(metaKcal(sp))+' kcal':'Sem meta calculada')+'</span></div>'
     +'<div class="stat-b"><span class="muted small">Situação dos treinos</span><div style="margin:6px 0"><span class="pill '+ISSUE(st.c)+'">'+st.t+'</span></div><span class="muted small">'+(sp.treinos||[]).length+' treino(s) cadastrado(s)</span></div>'
     +'<div class="stat-b"><span class="muted small">Resumo do acompanhamento</span><div style="margin-top:6px;font-size:13px;line-height:1.5">'
     +(ini&&atual&&ini!==atual?'Variação: <b>'+(atual-ini>0?'+':'−')+fW(Math.abs(atual-ini))+'</b><br>':'')+(alvo&&atual?'Falta até a meta: <b>'+fW(Math.abs(atual-alvo))+'</b><br>':'')+(imc(sp)?'IMC <b>'+n1(imc(sp),1)+'</b> · '+imcClasse(imc(sp)):'Complete altura e peso para o IMC')
     +'</div></div></div></div>';
    h+='<div class="g-wide" style="margin-bottom:16px"><div class="card"><div class="card-h"><h2>Evolução do peso</h2><span class="sub">'+esc(sp.nome.split(' ')[0])+'</span></div>'+pesoChart(sp)+'</div>'
     +'<div class="card"><div class="card-h"><h2>Macronutrientes do plano</h2></div>'+(dayTot(sp).kcal?macroDonutBlock(dayTot(sp)):chartEmpty('Monte o plano alimentar para ver a distribuição.'))+'</div></div>';
    h+='<div class="g2" style="margin-bottom:16px"><div class="card"><div class="card-h"><h2>Evolução corporal</h2><div class="seg" role="group" aria-label="Medida">'+[['gc','% gordura'],['massa','Massa musc.'],['cintura','Cintura']].map(x=>'<button class="'+((U.bodyM||'gc')===x[0]?'on':'')+'" data-act="bodyM" data-m="'+x[0]+'">'+x[1]+'</button>').join('')+'</div></div>'+corpoChart(sp,U.bodyM||'gc')+'</div>'
     +'<div class="card"><div class="card-h"><h2>Calorias do plano por refeição</h2><span class="sub">Total '+n1(dayTot(sp).kcal)+(metaKcal(sp)?' de '+n1(metaKcal(sp))+' kcal':' kcal')+'</span></div>'
     +barChart({items:sortedMeals(sp).filter(m=>m.itens.length).map(m=>({label:MEAL_SHORT[m.tipo]||String(m.nome).slice(0,9),v:Math.round(mealTot(m).kcal)})),yFmt:v=>n1(v),aria:'Calorias por refeição'})+'</div></div>';
    h+='<div class="g2" style="margin-bottom:16px"><div class="card"><div class="card-h"><h2>Frequência de treinos</h2><span class="sub">Últimas 8 semanas</span></div>'
     +((sp.execucoes||[]).length?barChart({items:weekCounts(sp),ref:num(sp.metas.treinosSemana)?{v:num(sp.metas.treinosSemana),label:'Meta '+sp.metas.treinosSemana+'/sem'}:null,color:'var(--emerald)',aria:'Treinos por semana'}):chartEmpty('Registre treinos realizados para ver a frequência.'))+'</div>'
     +'<div class="card"><div class="card-h"><h2>Próximas atividades</h2></div>'+proxHTML(proximas(sp))+'</div></div>';
  }else{
    h+='<div class="card" style="margin-bottom:16px"><div class="card-h"><h2>Próximas atividades</h2></div>'+proxHTML(proximas(null))+'</div>';
  }
  const feed=activityFeed(sp?P.filter(p=>true):P).slice(0,8);
  h+='<div class="card"><div class="card-h"><h2>Atividades recentes</h2><span class="sub">Todos os pacientes</span></div><ul class="feed">'
   +feed.map(a=>'<li><span class="fi '+a.tone+'">'+I(a.ic)+'</span><span class="ft"><b>'+esc(a.p.nome)+'</b><small>'+esc(a.t)+'</small></span><time>'+agoTxt(a.d)+'</time></li>').join('')+'</ul></div>';
  return h;
}
const proxHTML=L=>L.length?'<ul class="feed">'+L.slice(0,6).map(a=>'<li><span class="fi '+a.tone+'">'+I(a.ic)+'</span><span class="ft"><b>'+esc(a.t)+'</b><small>'+esc(a.s)+'</small></span><button class="icon-btn sm" data-act="go" data-to="'+a.to+'" aria-label="Abrir">'+I('arrow-right')+'</button></li>').join('')+'</ul>':'<p class="muted" style="padding:12px 0">Nenhuma pendência por enquanto.</p>';
const kpi=(ic,tone,lab,val,sub)=>'<div class="card kpi"><span class="kpi-ico '+tone+'">'+I(ic)+'</span><div><div class="kpi-val">'+val+'</div><div class="kpi-lab">'+lab+'</div><div class="kpi-sub">'+sub+'</div></div></div>';
function pesoChart(p){
  const pts=withPeso(p).map(m=>({d:m.data,v:num(m.peso)})),alvo=num((p.metas||{}).pesoAlvo);
  if(pts.length<1)return chartEmpty('Registre pesagens na aba Balança para ver a evolução.');
  return lineChart({series:[{name:'Peso',color:'var(--primary)',pts}],ref:alvo?{v:alvo,label:'Meta '+fW(alvo,1)}:null,yFmt:v=>n1(wOut(v),1),aria:'Evolução do peso'});
}
function corpoChart(p,key){
  const meta={gc:['% gordura','var(--cho)',v=>n1(v,1)+'%'],massa:['Massa muscular','var(--emerald)',v=>fW(v)],cintura:['Cintura','var(--ptn)',v=>fL(v)]}[key];
  const pts=meds(p).filter(m=>num(m[key])>0).map(m=>({d:m.data,v:num(m[key])}));
  if(!pts.length)return chartEmpty('Nenhum registro de '+meta[0].toLowerCase()+' ainda.');
  return lineChart({series:[{name:meta[0],color:meta[1],pts}],yFmt:v=>key==='massa'?n1(wOut(v),1):key==='cintura'?n1(lOut(v),1):n1(v,1),aria:'Evolução de '+meta[0]});
}
ACT.bodyM=el=>{U.bodyM=el.dataset.m;render(true)};

/* ======================= 14. RENDER GERAL ======================= */
function render(keep){
  parseHash();closePops();
  const y=window.scrollY;
  $('#sideNav').innerHTML=navHTML('side');$('#tabBar').innerHTML=navHTML('tab');
  renderPatientBtn();renderBadge();
  const V={painel:vPainel,alimentacao:vAlim,balanca:vBalanca,treinos:vTreinos,pacientes:vPacientes,ajustes:vAjustes}[U.route];
  const v=$('#view');
  try{v.innerHTML=V()}catch(err){console.error(err);v.innerHTML='<div class="card empty"><h3>Algo deu errado ao abrir esta tela</h3><p>Tente voltar ao Painel. Se continuar, exporte um backup em Ajustes.</p><a class="btn btn-primary" href="#/painel">Ir para o Painel</a></div>'}
  hydrate(v);
  if(keep){window.scrollTo(0,y)}else{v.style.animation='none';void v.offsetHeight;v.style.animation='';window.scrollTo(0,0)}
}
window.addEventListener('hashchange',()=>render(false));

/* ======================= 15. PACIENTES ======================= */
function downloadFile(name,content,mime='application/octet-stream'){
  const b=new Blob([content],{type:mime}),a=document.createElement('a');
  a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}
const slug=s=>norm(s||'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'arquivo';
function noPatient(title,icon='users'){
  return '<div class="page-head"><div class="grow"><h1>'+title+'</h1></div></div><div class="card empty">'+imgSlot('peopleEmpty','',360)+'<h3>Selecione um paciente</h3><p>Escolha um paciente no seletor, no canto superior direito, ou cadastre um novo.</p><button class="btn btn-primary" data-act="newPatient">'+I('user-plus')+'Novo paciente</button></div>';
}
function patientRows(){
  const nq=norm(U.q||''),f=U.filter;
  const L=D.patients.filter(p=>(f==='todos'?true:p.status===f)&&(!nq||norm(p.nome).includes(nq))).sort((a,b)=>norm(a.nome).localeCompare(norm(b.nome)));
  if(!L.length)return '<div class="card empty">'+imgSlot('peopleEmpty','',360)+'<h3>'+(D.patients.length?'Nenhum paciente encontrado':'Nenhum paciente cadastrado')+'</h3><p>'+(D.patients.length?'Ajuste a busca ou o filtro de situação.':'Cadastre o primeiro paciente para começar.')+'</p>'+(D.patients.length?'':'<button class="btn btn-primary" data-act="newPatient">'+I('user-plus')+'Novo paciente</button>')+'</div>';
  return '<div class="p-list">'+L.map(p=>{const la=lastActivity(p),w=pesoAtual(p);
    return '<button class="p-row" data-act="openPatient" data-id="'+p.id+'"><span class="who">'+avatarHTML(p)+'<span style="min-width:0"><b>'+esc(p.nome||'Sem nome')+(p.demo?' <span class="demo-tag" style="padding:1px 8px">demo</span>':'')+'</b><small>'+(idade(p)?trAge(p)+' · ':'')+(p.sexo==='M'?'Masculino':'Feminino')+'</small></span></span>'
     +'<span class="col"><small>Objetivo</small><b>'+esc(p.objetivo||'—')+'</b></span><span class="col stat"><small>Último registro</small><b>'+agoTxt(la)+'</b></span>'
     +'<span class="col last"><small>Peso · IMC</small><b class="num">'+(w?fW(w)+' · '+n1(imc(p),1):'—')+'</b></span><span class="pill '+(p.status==='ativo'?'ok':p.status==='pausa'?'warn':'mute')+'">'+STATUS[p.status]+'</span></button>'}).join('')+'</div>';
}
function vPacientes(){
  if(U.id){const p=getP(U.id);if(p)return vPacienteDetail(p);return '<div class="card empty"><h3>Paciente não encontrado</h3><a class="btn btn-primary" href="#/pacientes">Voltar à lista</a></div>'}
  const cnt=s=>s==='todos'?D.patients.length:D.patients.filter(p=>p.status===s).length;
  return '<div class="page-head"><div class="grow"><h1>Pacientes</h1><p>'+D.patients.length+' cadastrado'+(D.patients.length===1?'':'s')+'</p></div><div class="page-actions"><button class="btn btn-primary" data-act="newPatient">'+I('user-plus')+'Novo paciente</button></div></div>'
   +'<div class="toolbar"><div class="search-f">'+I('search')+'<input type="search" id="pq" data-in="pq" value="'+esc(U.q)+'" placeholder="Buscar por nome" aria-label="Buscar paciente" autocomplete="off"></div>'
   +'<div class="chips" role="group" aria-label="Filtrar por situação">'+[['todos','Todos'],['ativo','Ativos'],['pausa','Em pausa'],['arquivado','Arquivados']].map(x=>'<button class="chip'+(U.filter===x[0]?' on':'')+'" data-act="pfilter" data-f="'+x[0]+'">'+x[1]+' <b>'+cnt(x[0])+'</b></button>').join('')+'</div></div>'
   +'<div id="pRows">'+patientRows()+'</div>';
}
ONIN.pq=el=>{U.q=el.value;$('#pRows').innerHTML=patientRows();hydrate($('#pRows'))};
ACT.pfilter=el=>{U.filter=el.dataset.f;render(true)};

function vPacienteDetail(p){
  const tab=U.sub||'resumo',tabs=[['resumo','Resumo'],['historico','Históricos'],['metas','Metas'],['notas','Observações'],['lgpd','Privacidade (LGPD)']];
  let h='<div class="row" style="margin-bottom:12px"><a class="btn btn-ghost btn-sm" href="#/pacientes">'+I('arrow-left')+'Pacientes</a></div>'
   +'<div class="card" style="margin-bottom:16px"><div class="hero-card">'+avatarHTML(p,'xl')+'<div class="info"><div class="row" style="gap:8px;margin-bottom:6px"><h1>'+esc(p.nome||'Sem nome')+'</h1><span class="pill '+(p.status==='ativo'?'ok':p.status==='pausa'?'warn':'mute')+'">'+STATUS[p.status]+'</span>'+(p.demo?'<span class="demo-tag">Demonstração</span>':'')+'</div>'
   +'<div class="meta-line"><span>'+esc(p.objetivo||'')+'</span>'+(idade(p)?'<span>'+trAge(p)+'</span>':'')+'<span>'+(p.sexo==='M'?'Masculino':'Feminino')+'</span>'+(num(p.altura)?'<span>'+fL(p.altura,0)+'</span>':'')+(p.tel?'<span>'+esc(p.tel)+'</span>':'')+(p.email?'<span>'+esc(p.email)+'</span>':'')+'</div></div>'
   +'<div class="page-actions"><button class="btn btn-ghost" data-act="editPatient" data-id="'+p.id+'">'+I('pencil')+'Editar</button>'
   +(p.status==='arquivado'?'<button class="btn btn-ghost" data-act="setStatus" data-id="'+p.id+'" data-s="ativo">'+I('archive-restore')+'Reativar</button>':'<button class="btn btn-ghost" data-act="setStatus" data-id="'+p.id+'" data-s="arquivado">'+I('archive')+'Arquivar</button>')+'</div></div></div>'
   +'<div class="tabs" role="tablist">'+tabs.map(t=>'<a class="tab'+(tab===t[0]?' on':'')+'" role="tab" href="#/pacientes/'+p.id+'/'+t[0]+'">'+t[1]+'</a>').join('')+'</div>';
  return h+({resumo:tResumo,historico:tHistorico,metas:tMetas,notas:tNotas,lgpd:tLgpd}[tab]||tResumo)(p);
}
function tResumo(p){
  const ini=pesoInicial(p),at=pesoAtual(p),mm=macroMeta(p),sa=situacaoAlim(p),st=situacaoTreino(p),lm=lastM(p);
  const dv=ini&&at?at-ini:0;
  return '<div class="g2" style="margin-bottom:16px"><div class="card"><div class="card-h"><h2>Indicadores</h2></div><dl class="kv">'
   +'<dt>Peso inicial</dt><dd>'+fW(ini)+'</dd><dt>Peso atual</dt><dd>'+fW(at)+'</dd><dt>Variação</dt><dd>'+(ini&&at&&ini!==at?(dv>0?'+':'−')+fW(Math.abs(dv)):'—')+'</dd>'
   +'<dt>IMC</dt><dd>'+(imc(p)?n1(imc(p),1)+' · '+imcClasse(imc(p)):'—')+'</dd><dt>% de gordura</dt><dd>'+(lm&&num(lm.gc)?n1(num(lm.gc),1)+'%':'—')+'</dd>'
   +'<dt>Taxa metabólica basal</dt><dd>'+(tmb(p)?n1(tmb(p))+' kcal':'—')+'</dd><dt>Gasto energético total</dt><dd>'+(getTot(p)?n1(getTot(p))+' kcal':'—')+'</dd><dt>Meta diária</dt><dd>'+(mm.kcal?n1(mm.kcal)+' kcal':'—')+'</dd></dl></div>'
   +'<div class="card"><div class="card-h"><h2>Evolução do peso</h2></div>'+pesoChart(p)+'</div></div>'
   +'<div class="g3" style="margin-bottom:16px"><div class="card"><div class="card-h"><h3>Alimentação</h3></div><p style="margin-bottom:10px"><span class="pill '+ISSUE(sa.c)+'">'+sa.t+'</span></p><p class="muted small">'+n1(dayTot(p).kcal)+' kcal no plano'+(mm.kcal?' · meta '+n1(mm.kcal):'')+'</p><button class="btn btn-ghost btn-sm" style="margin-top:12px" data-act="goPatient" data-id="'+p.id+'" data-to="alimentacao/plano">Abrir plano '+I('arrow-right')+'</button></div>'
   +'<div class="card"><div class="card-h"><h3>Treinos</h3></div><p style="margin-bottom:10px"><span class="pill '+ISSUE(st.c)+'">'+st.t+'</span></p><p class="muted small">'+(p.treinos||[]).length+' treino(s) · '+(p.execucoes||[]).length+' execução(ões)</p><button class="btn btn-ghost btn-sm" style="margin-top:12px" data-act="goPatient" data-id="'+p.id+'" data-to="treinos">Abrir treinos '+I('arrow-right')+'</button></div>'
   +'<div class="card"><div class="card-h"><h3>Balança</h3></div><p style="margin-bottom:10px"><span class="pill">'+(p.medidas||[]).length+' avaliação(ões)</span></p><p class="muted small">Última: '+(lm?dBR(lm.data):'nenhuma')+'</p><button class="btn btn-ghost btn-sm" style="margin-top:12px" data-act="goPatient" data-id="'+p.id+'" data-to="balanca">Abrir balança '+I('arrow-right')+'</button></div></div>'
   +'<div class="card"><div class="card-h"><h2>Últimas observações</h2><button class="btn btn-sm btn-ghost" data-act="go" data-to="pacientes/'+p.id+'/notas">Ver todas</button></div>'
   +((p.obs||[]).length?[...p.obs].sort((a,b)=>a.data<b.data?1:-1).slice(0,2).map(o=>'<div class="note" style="margin-bottom:8px"><div class="grow"><small class="muted">'+dBR(o.data)+'</small><p>'+esc(o.texto)+'</p></div></div>').join(''):'<p class="muted">Nenhuma observação registrada.</p>')+'</div>';
}
ACT.goPatient=el=>{D.sel=el.dataset.id;save();go(el.dataset.to)};
function tHistorico(p){
  const m=[...meds(p)].reverse(),v=[...(p.versoes||[])].sort((a,b)=>a.data<b.data?1:-1),x=[...(p.execucoes||[])].sort((a,b)=>a.data<b.data?1:-1);
  return '<div class="stack"><div class="card"><div class="card-h"><h2>Histórico de pesagens</h2></div>'+(m.length?'<div class="table-wrap"><table class="tbl"><thead><tr><th>Data</th><th class="r">Peso</th><th class="r">% gord.</th><th class="r">Massa musc.</th><th class="r">Cintura</th></tr></thead><tbody>'+m.map(r=>'<tr><td class="num">'+dBR(r.data)+'</td><td class="r num">'+fW(r.peso)+'</td><td class="r num">'+(num(r.gc)?n1(num(r.gc),1)+'%':'—')+'</td><td class="r num">'+fW(r.massa)+'</td><td class="r num">'+fL(r.cintura)+'</td></tr>').join('')+'</tbody></table></div>':'<p class="muted">Sem pesagens registradas.</p>')+'</div>'
   +'<div class="card"><div class="card-h"><h2>Histórico de alimentação</h2><span class="sub">Versões do plano salvas</span></div>'+(v.length?'<ul class="feed">'+v.map(r=>'<li><span class="fi em">'+I('utensils')+'</span><span class="ft"><b>'+esc(r.nome||'Plano alimentar')+'</b><small>'+n1(r.kcal)+' kcal · C '+n1(r.c)+' g · P '+n1(r.p)+' g · L '+n1(r.l)+' g</small></span><time>'+dBR(r.data)+'</time></li>').join('')+'</ul>':'<p class="muted">Nenhuma versão salva. Use “Salvar versão” na aba Alimentação.</p>')+'</div>'
   +'<div class="card"><div class="card-h"><h2>Histórico de treinos</h2></div>'+(x.length?'<ul class="feed">'+x.slice(0,30).map(r=>'<li><span class="fi em">'+I('dumbbell')+'</span><span class="ft"><b>'+esc(r.nome||'Treino')+'</b><small>'+esc(r.nota||'Sem anotações')+'</small></span><time>'+dBR(r.data)+'</time></li>').join('')+'</ul>':'<p class="muted">Nenhum treino registrado como realizado.</p>')+'</div></div>';
}
function tMetas(p){
  const m=p.metas||{},mm=macroMeta(p),soma=num(m.cho)+num(m.ptn)+num(m.lip);
  return '<form class="card" data-form="metas" novalidate><div class="card-h"><h2>Metas individuais</h2></div><div class="form-grid">'
   +fieldHTML('Peso desejado ('+wU()+')','pesoAlvo',inpW(m.pesoAlvo),{type:'number',attrs:'inputmode="decimal" step="0.1" min="0"'})
   +fieldHTML('Treinos por semana','treinosSemana',m.treinosSemana,{type:'number',attrs:'inputmode="numeric" min="0" max="14"'})
   +selectHTML('Nível de atividade','atividade',ATIV,p.atividade)
   +fieldHTML('Ajuste calórico (kcal)','ajuste',m.ajuste,{type:'number',attrs:'inputmode="numeric" step="50"',hint:'Negativo para déficit, positivo para superávit.'})
   +fieldHTML('Carboidratos (%)','cho',m.cho,{type:'number',attrs:'inputmode="numeric" min="0" max="100"'})
   +fieldHTML('Proteínas (%)','ptn',m.ptn,{type:'number',attrs:'inputmode="numeric" min="0" max="100"'})
   +fieldHTML('Lipídios (%)','lip',m.lip,{type:'number',attrs:'inputmode="numeric" min="0" max="100"'})
   +'</div>'+(soma!==100?'<p class="small" style="color:var(--warn);margin-top:10px">As porcentagens somam '+n1(soma)+'%. O ideal é 100%.</p>':'')
   +'<div class="row" style="margin-top:16px"><button class="btn btn-primary" type="submit">'+I('save')+'Salvar metas</button></div></form>'
   +'<div class="card" style="margin-top:16px"><div class="card-h"><h2>Cálculo atual</h2><span class="sub">Mifflin-St Jeor × fator de atividade</span></div>'
   +(tmb(p)?'<div class="g4 keep2"><div class="stat-b"><span class="muted small">TMB</span><div class="kpi-val" style="font-size:20px">'+n1(tmb(p))+'<small>kcal</small></div></div><div class="stat-b"><span class="muted small">Gasto total</span><div class="kpi-val" style="font-size:20px">'+n1(getTot(p))+'<small>kcal</small></div></div><div class="stat-b"><span class="muted small">Meta diária</span><div class="kpi-val" style="font-size:20px">'+n1(mm.kcal)+'<small>kcal</small></div></div><div class="stat-b"><span class="muted small">Macros (g)</span><div style="font-weight:700;margin-top:4px;font-size:13px">C '+n1(mm.c)+' · P '+n1(mm.p)+' · L '+n1(mm.l)+'</div></div></div>':'<p class="muted">Informe nascimento, altura e ao menos uma pesagem para calcular.</p>')+'</div>';
}
FORM.metas=(f)=>{
  const p=curEdit();if(!p)return;const v=formVals(f);let ok=true;
  const pa=v.pesoAlvo?wIn(num(v.pesoAlvo)):0;
  if(v.pesoAlvo&&(pa<20||pa>400))ok=fail(f,'pesoAlvo','Informe um peso entre 20 e 400 kg.');
  const ts=v.treinosSemana===''?0:num(v.treinosSemana);if(ts<0||ts>14)ok=fail(f,'treinosSemana','Use um valor entre 0 e 14.');
  ['cho','ptn','lip'].forEach(k=>{const n=num(v[k]);if(v[k]===''||n<0||n>100)ok=fail(f,k,'Use um valor entre 0 e 100.')});
  if(Math.abs(num(v.ajuste))>3000)ok=fail(f,'ajuste','Use um ajuste entre −3000 e 3000.');
  if(!ok)return;
  p.metas={pesoAlvo:v.pesoAlvo?String(round(pa,2)):'',ajuste:num(v.ajuste),cho:num(v.cho),ptn:num(v.ptn),lip:num(v.lip),treinosSemana:ts};
  p.atividade=v.atividade;save();toast('Metas salvas');render(true);
};
function curEdit(){return U.id?getP(U.id):curP()}
function tNotas(p){
  const L=[...(p.obs||[])].sort((a,b)=>a.data<b.data?1:a.data>b.data?-1:0);
  return '<form class="card" data-form="nota" novalidate style="margin-bottom:16px"><div class="card-h"><h2>Nova observação</h2></div><div class="form-grid">'+fieldHTML('Data','data',today(),{type:'date',attrs:'max="'+today()+'"'})
   +'<label class="field full"><span>Observação profissional</span><textarea name="texto" placeholder="Evolução, queixas, conduta, combinados..."></textarea></label></div><div class="row" style="margin-top:14px"><button class="btn btn-primary" type="submit">'+I('plus')+'Adicionar</button></div></form>'
   +'<div class="card"><div class="card-h"><h2>Registro de observações</h2></div>'+(L.length?'<div class="stack" style="gap:10px">'+L.map(o=>'<div class="note"><div class="grow"><small class="muted">'+dBR(o.data)+'</small><p>'+esc(o.texto)+'</p></div><button class="icon-btn sm" data-act="delNota" data-id="'+o.id+'" aria-label="Excluir observação">'+I('trash-2')+'</button></div>').join('')+'</div>':'<p class="muted">Nenhuma observação registrada.</p>')+'</div>';
}
FORM.nota=(f)=>{
  const p=curEdit();if(!p)return;const v=formVals(f);let ok=true;
  if(!v.data||v.data>today())ok=fail(f,'data','Informe uma data válida (não futura).');
  if(v.texto.length<2)ok=fail(f,'texto','Escreva a observação.');
  if(!ok)return;(p.obs=p.obs||[]).push({id:uid(),data:v.data,texto:v.texto});save();toast('Observação adicionada');render(true);
};
ACT.delNota=el=>{const p=curEdit();confirmBox({title:'Excluir observação?',text:'Esta observação será removida do prontuário.',ok:'Excluir',onOk:()=>{p.obs=p.obs.filter(o=>o.id!==el.dataset.id);save();render(true);toast('Observação excluída')}})};
function tLgpd(p){
  const c=p.consent||{};
  return '<div class="g2"><div class="card"><div class="card-h"><h2>Consentimento</h2></div>'
   +(c.ok?'<p style="margin-bottom:12px"><span class="pill ok">'+I('badge-check')+'Consentimento registrado em '+dBR(c.data)+'</span></p>':'<p style="margin-bottom:12px"><span class="pill warn">Consentimento pendente</span></p>')
   +'<p class="muted small" style="margin-bottom:14px">Registre que o paciente foi informado sobre quais dados de saúde são tratados, para qual finalidade (acompanhamento nutricional) e autorizou o tratamento.</p>'
   +(c.ok?'<button class="btn btn-ghost" data-act="consent" data-v="0">Revogar consentimento</button>':'<button class="btn btn-primary" data-act="consent" data-v="1">'+I('shield-check')+'Registrar consentimento</button>')+'</div>'
   +'<div class="card"><div class="card-h"><h2>Direitos do titular</h2></div><p class="muted small" style="margin-bottom:14px">O paciente pode pedir acesso, correção ou eliminação dos próprios dados. Antes de excluir, confira os prazos de guarda de prontuário exigidos pelo seu conselho profissional. Arquivar preserva o histórico sem manter o paciente ativo.</p>'
   +'<div class="stack" style="gap:10px"><button class="btn btn-ghost" data-act="exportPatient" data-id="'+p.id+'">'+I('file-down')+'Exportar dados do paciente (.json)</button>'
   +'<button class="btn btn-danger" data-act="delPatient" data-id="'+p.id+'">'+I('trash-2')+'Excluir paciente definitivamente</button></div></div></div>';
}
ACT.consent=el=>{const p=curEdit();p.consent={ok:el.dataset.v==='1',data:today()};save();toast(p.consent.ok?'Consentimento registrado':'Consentimento revogado');render(true)};
ACT.exportPatient=el=>{const p=getP(el.dataset.id);if(!p)return;downloadFile('paciente-'+slug(p.nome)+'.json',JSON.stringify(p,null,2),'application/json');toast('Arquivo exportado')};
ACT.setStatus=el=>{const p=getP(el.dataset.id);p.status=el.dataset.s;save();toast(p.status==='arquivado'?'Paciente arquivado':'Paciente reativado');renderPatientBtn();render(true)};
ACT.delPatient=el=>{
  const p=getP(el.dataset.id);
  confirmBox({title:'Excluir paciente?',text:'Isto apaga <b>'+esc(p.nome)+'</b> e todo o histórico (pesagens, planos, treinos e observações) deste navegador. Não dá para desfazer. Considere exportar os dados ou arquivar.',ok:'Excluir definitivamente',onOk:()=>{
    D.patients=D.patients.filter(x=>x.id!==p.id);if(D.sel===p.id)D.sel=(D.patients.find(x=>x.status!=='arquivado')||{}).id||null;
    save();toast('Paciente excluído');go('pacientes')}});
};

/* ---- Formulário de cadastro/edição ---- */
ACT.newPatient=()=>{closePops();openPatientForm(null)};
ACT.editPatient=el=>openPatientForm(getP(el.dataset.id));
function openPatientForm(p){
  const n=!p;p=p||newPatient();
  formModal({title:n?'Novo paciente':'Editar paciente',form:'patient',submit:n?'Cadastrar':'Salvar',size:'',body:
   '<input type="hidden" name="id" value="'+(n?'':p.id)+'"><input type="hidden" name="foto" value="'+esc(p.foto||'')+'">'
   +'<div class="row"><span id="pfPrev">'+avatarHTML(p,'lg')+'</span><label class="btn btn-ghost btn-sm" style="cursor:pointer">'+I('camera')+'Foto<input type="file" accept="image/*" hidden data-ch="pfoto"></label><button type="button" class="btn btn-ghost btn-sm" data-act="pfRemoveFoto">Remover</button></div>'
   +'<div class="form-grid">'+fieldHTML('Nome completo *','nome',p.nome,{cls:'full',attrs:'autocomplete="off" maxlength="120"'})
   +selectHTML('Sexo biológico','sexo',[['F','Feminino'],['M','Masculino']],p.sexo)+fieldHTML('Data de nascimento','nasc',p.nasc,{type:'date',attrs:'max="'+today()+'"'})
   +fieldHTML('Altura ('+lU()+')','altura',inpL(p.altura),{type:'number',attrs:'inputmode="decimal" step="0.1"'})+fieldHTML('Telefone','tel',p.tel,{type:'tel',attrs:'maxlength="30"'})
   +fieldHTML('E-mail','email',p.email,{type:'email',cls:'full',attrs:'maxlength="120"'})
   +selectHTML('Objetivo','objetivo',OBJ,p.objetivo)+selectHTML('Situação','status',Object.entries(STATUS),p.status)
   +'<label class="check full"><input type="checkbox" name="consent" '+(p.consent&&p.consent.ok?'checked':'')+'><span>O paciente foi informado e consentiu o tratamento dos dados para acompanhamento nutricional (LGPD)</span></label></div>'});
}
ACT.pfRemoveFoto=()=>{const f=$('[data-form=patient]');f.elements.foto.value='';$('#pfPrev').innerHTML=avatarHTML({nome:f.elements.nome.value},'lg')};
ONCH.pfoto=async el=>{
  const f=$('[data-form=patient]');
  try{const url=await readImage(el.files[0],256);f.elements.foto.value=url;$('#pfPrev').innerHTML=avatarHTML({foto:url},'lg')}catch(e){toast(e.message,'err')}
};
FORM.patient=(f)=>{
  const v=formVals(f);let ok=true;
  if(v.nome.length<2)ok=fail(f,'nome','Informe o nome do paciente.');
  if(v.nasc){const d=parseD(v.nasc);if(isNaN(d)||v.nasc>today())ok=fail(f,'nasc','Data de nascimento inválida.');else if(new Date().getFullYear()-d.getFullYear()>120)ok=fail(f,'nasc','Confira o ano de nascimento.')}
  let alt='';if(v.altura!==''){const cm=lIn(num(v.altura));if(!(cm>=50&&cm<=250))ok=fail(f,'altura','Altura fora do esperado (50 a 250 cm).');else alt=String(round(cm,1))}
  if(v.email&&!okMail(v.email))ok=fail(f,'email','Digite um e-mail válido.');
  if(!ok)return;
  let p=v.id?getP(v.id):null;const isNew=!p;if(isNew){p=newPatient();D.patients.push(p)}
  Object.assign(p,{nome:v.nome,sexo:v.sexo,nasc:v.nasc,altura:alt,tel:v.tel,email:v.email,objetivo:v.objetivo,status:v.status,foto:v.foto});
  const was=p.consent&&p.consent.ok,now=f.elements.consent.checked;
  if(now!==!!was)p.consent={ok:now,data:today()};
  if(isNew||!D.sel)D.sel=p.id;
  save();closeModal();toast(isNew?'Paciente cadastrado':'Alterações salvas');
  if(isNew)go('pacientes/'+p.id+'/resumo');else render(true);
};

/* ======================= 16. ALIMENTAÇÃO ======================= */
const findMeal=(p,id)=>(p.refeicoes||[]).find(m=>m.id===id);
function barRow(label,color,val,meta,unit,dec=0){
  const pct=meta>0?Math.min(100,val/meta*100):0;
  return '<div class="macro-row"><span class="lab"><i class="dot" style="background:'+color+'"></i>'+label+'</span><div class="bar"><i style="width:'+pct+'%;background:'+color+'"></i></div><span class="val num">'+n1(val,dec)+(meta>0?' / '+n1(meta,dec):'')+' '+unit+'</span></div>';
}
function vAlim(){
  const p=curP();if(!p)return noPatient('Alimentação');
  const tab=['plano','pesagem','base','entrega'].includes(U.sub)?U.sub:'plano';
  let h='<div class="page-head"><div class="grow"><h1>Alimentação</h1><p>'+esc(p.nome)+(p.demo?' · demonstração':'')+'</p></div><div class="page-actions">'
   +(tab==='plano'?'<button class="btn btn-ghost" data-act="saveVersion">'+I('history')+'Salvar versão</button><button class="btn btn-primary" data-act="addMeal">'+I('plus')+'Refeição</button>':'')
   +(tab==='base'?'<button class="btn btn-primary" data-act="newFood">'+I('plus')+'Cadastrar alimento</button>':'')+'</div></div>'
   +'<div class="tabs" role="tablist">'+[['plano','Plano alimentar'],['pesagem','Pesagem de alimentos'],['base','Base de alimentos'],['entrega','Plano do paciente']].map(t=>'<a class="tab'+(tab===t[0]?' on':'')+'" role="tab" href="#/alimentacao/'+t[0]+'">'+t[1]+'</a>').join('')+'</div>';
  return h+({plano:tPlano,pesagem:tPesagem,base:tBase,entrega:tEntrega}[tab])(p);
}
function tPlano(p){
  const tot=dayTot(p),mm=macroMeta(p),diff=tot.kcal-mm.kcal,okK=mm.kcal&&Math.abs(diff)/mm.kcal<=.05;
  let h='<div class="card"><div class="summary-grid"><div>'+macroDonutBlock(tot)+'</div><div class="stack" style="gap:14px">'
   +'<div><div class="row-between" style="margin-bottom:6px"><b>Calorias do dia</b><b class="num">'+n1(tot.kcal)+(mm.kcal?' / '+n1(mm.kcal):'')+' kcal</b></div><div class="bar"><i style="width:'+(mm.kcal?Math.min(100,tot.kcal/mm.kcal*100):0)+'%;background:'+(okK?'var(--emerald)':'var(--cho)')+'"></i></div>'
   +'<p class="small muted" style="margin-top:6px">'+(mm.kcal?(okK?'Dentro da meta (±5%).':(diff>0?'Acima da meta em ':'Abaixo da meta em ')+n1(Math.abs(diff))+' kcal.'):'Defina a meta em Pacientes → Metas (precisa de altura, nascimento e peso).')+'</p></div>'
   +barRow('Carboidratos','var(--cho)',tot.c,mm.c,'g')+barRow('Proteínas','var(--ptn)',tot.p,mm.p,'g')+barRow('Lipídios','var(--lip)',tot.l,mm.l,'g')+barRow('Fibras','var(--fib)',tot.fib,0,'g')
   +'</div></div></div><div class="meals">';
  const L=sortedMeals(p);
  if(!L.length)h+='<div class="card empty">'+imgSlot('foodEmpty','',360)+'<h3>Nenhuma refeição no plano</h3><p>Adicione café da manhã, almoço, jantar e lanches.</p><button class="btn btn-primary" data-act="addMeal">'+I('plus')+'Adicionar refeição</button></div>';
  L.forEach(m=>{
    const t=mealTot(m),tp=MEAL_TYPES[m.tipo]||MEAL_TYPES.outro,kc={c:t.c*4,p:t.p*4,l:t.l*9},sum=(kc.c+kc.p+kc.l)||1;
    h+='<article class="meal"><div class="meal-top">'+imgSlot(MEAL_IMG[m.tipo]||'lanche','',160)+'<div class="grow"><h3>'+esc(m.nome)+'</h3><small><span>'+I('clock')+' '+esc(m.hora)+'</span><span class="pill mute">'+esc(tp.n)+'</span></small></div>'
     +'<div class="meal-kcal num">'+n1(t.kcal)+'<small>kcal · P '+n1(t.p)+' · C '+n1(t.c)+' · L '+n1(t.l)+'</small></div>'
     +'<div class="row" style="gap:6px"><button class="btn btn-sm btn-primary" data-act="addFood" data-m="'+m.id+'">'+I('plus')+'Alimento</button><button class="icon-btn sm" data-act="editMeal" data-m="'+m.id+'" aria-label="Editar refeição">'+I('pencil')+'</button><button class="icon-btn sm" data-act="delMeal" data-m="'+m.id+'" aria-label="Excluir refeição">'+I('trash-2')+'</button></div></div>'
     +(t.kcal?'<div class="meal-macros" aria-hidden="true"><i style="width:'+kc.c/sum*100+'%;background:var(--cho)"></i><i style="width:'+kc.p/sum*100+'%;background:var(--ptn)"></i><i style="width:'+kc.l/sum*100+'%;background:var(--lip)"></i></div>':'');
    if(!m.itens.length)h+='<div class="food-row muted">Nenhum alimento nesta refeição.</div>';
    m.itens.forEach((it,k)=>{const f=FMAP[it.fid];if(!f)return;const n=nut(it),md=medidaTxt(f,num(it.g));
      h+='<div class="food-row"><span class="fe" aria-hidden="true">'+esc(f.ic)+'</span><div class="fn"><b>'+esc(f.nome)+'</b><small class="num">'+n1(num(it.g))+' g'+(md?' · ≈ '+esc(md):'')+' · P '+n1(n.p,1)+' · C '+n1(n.c,1)+' · L '+n1(n.l,1)+(n.fib?' · Fibra '+n1(n.fib,1):'')+'</small></div><span class="fk num">'+n1(n.kcal)+' kcal</span>'
       +'<div class="row" style="gap:4px"><button class="btn btn-ghost btn-sm" data-act="equiv" data-m="'+m.id+'" data-k="'+k+'">'+I('repeat')+'Trocar</button><button class="icon-btn sm" data-act="editItem" data-m="'+m.id+'" data-k="'+k+'" aria-label="Editar quantidade">'+I('pencil')+'</button><button class="icon-btn sm" data-act="delItem" data-m="'+m.id+'" data-k="'+k+'" aria-label="Remover alimento">'+I('x')+'</button></div></div>'});
    if(m.obs)h+='<div class="meal-obs">'+I('info')+' '+esc(m.obs)+'</div>';
    h+='</article>';
  });
  return h+'</div>';
}
/* --- refeições --- */
ACT.addMeal=()=>mealForm(null);
ACT.editMeal=el=>mealForm(findMeal(curP(),el.dataset.m));
function mealForm(m){
  const n=!m;m=m||{id:'',tipo:'lanche_t',nome:'',hora:'15:00',obs:''};
  formModal({title:n?'Nova refeição':'Editar refeição',form:'meal',submit:n?'Adicionar':'Salvar',size:'sm',body:
   '<input type="hidden" name="id" value="'+m.id+'">'+selectHTML('Tipo','tipo',Object.entries(MEAL_TYPES).map(([k,v])=>[k,v.n]),m.tipo)
   +fieldHTML('Nome da refeição','nome',m.nome,{attrs:'maxlength="60" placeholder="Igual ao tipo, se vazio"'})+fieldHTML('Horário','hora',m.hora,{type:'time'})
   +'<label class="field"><span>Observações</span><textarea name="obs" placeholder="Ex.: preparar na noite anterior">'+esc(m.obs||'')+'</textarea></label>'});
}
FORM.meal=f=>{
  const p=curP(),v=formVals(f);let ok=true;if(!v.hora)ok=fail(f,'hora','Informe o horário.');if(!ok)return;
  let m=v.id?findMeal(p,v.id):null;if(!m){m={id:uid(),itens:[]};p.refeicoes.push(m)}
  Object.assign(m,{tipo:v.tipo,nome:v.nome||MEAL_TYPES[v.tipo].n,hora:v.hora,obs:v.obs});
  save();closeModal();toast('Refeição salva');render(true);
};
ACT.delMeal=el=>{const p=curP(),m=findMeal(p,el.dataset.m);
  const run=()=>{p.refeicoes=p.refeicoes.filter(x=>x.id!==m.id);save();render(true);toast('Refeição excluída')};
  if(!m.itens.length)run();else confirmBox({title:'Excluir refeição?',text:'“'+esc(m.nome)+'” e seus '+m.itens.length+' alimento(s) serão removidos do plano.',ok:'Excluir',onOk:run})};
ACT.delItem=el=>{const m=findMeal(curP(),el.dataset.m);m.itens.splice(+el.dataset.k,1);save();render(true)};
/* --- adicionar alimento --- */
function foodResults(q,cat){
  const nq=norm(q||''),L=FOODS.filter(f=>(!cat||f.cat===cat)&&(!nq||norm(f.nome).includes(nq))).slice(0,60);
  return L.length?L.map(f=>'<button type="button" class="res-item" data-act="pickFood" data-id="'+esc(f.id)+'"><span class="fe">'+esc(f.ic)+'</span><span class="grow"><b>'+esc(f.nome)+'</b><small class="num">100 g: '+n1(f.kcal)+' kcal · P '+n1(f.p,1)+' · C '+n1(f.c,1)+' · L '+n1(f.l,1)+'</small></span>'+I('plus')+'</button>').join('')
   :'<p class="muted" style="padding:14px">Nenhum alimento encontrado. Cadastre na aba Base de alimentos.</p>';
}
ACT.addFood=el=>{
  U.addMeal=el.dataset.m;
  openModal('<div class="modal-h"><h2>Adicionar alimento</h2><button class="icon-btn sm" data-act="closeModal" aria-label="Fechar">'+I('x')+'</button></div><div class="modal-b"><div class="form-grid"><input type="search" id="fq" data-in="fq" placeholder="Buscar alimento" aria-label="Buscar alimento" autocomplete="off"><select id="fcat" data-ch="fcat" aria-label="Categoria"><option value="">Todas as categorias</option>'+CATS.map(c=>'<option>'+esc(c)+'</option>').join('')+'</select></div><div class="res-list" id="fres">'+foodResults('','')+'</div></div><div class="modal-f"><button class="btn btn-ghost" data-act="closeModal">Fechar</button></div>');
};
ONIN.fq=()=>{$('#fres').innerHTML=foodResults($('#fq').value,$('#fcat').value);hydrate($('#fres'))};
ONCH.fcat=ONIN.fq;
ACT.pickFood=el=>openQty(U.addMeal,el.dataset.id,null);
ACT.editItem=el=>{const m=findMeal(curP(),el.dataset.m),it=m.itens[+el.dataset.k];openQty(m.id,it.fid,+el.dataset.k)};
function qPreview(f){
  const fd=FMAP[f.elements.fid.value],g=num(f.elements.g.value),n=nut({fid:fd.id,g}),md=medidaTxt(fd,g);
  $('#qPrev').innerHTML='<div class="preview-macros"><div><b class="num">'+n1(n.kcal)+'</b><span>kcal</span></div><div><b class="num">'+n1(n.p,1)+' g</b><span>Proteínas</span></div><div><b class="num">'+n1(n.c,1)+' g</b><span>Carboidratos</span></div><div><b class="num">'+n1(n.l,1)+' g</b><span>Lipídios</span></div></div>'+(md?'<p class="small muted" style="margin-top:8px">Equivale a ≈ '+esc(md)+'</p>':'');
}
function openQty(mid,fid,idx){
  const p=curP(),f=FMAP[fid],m=findMeal(p,mid),it=idx!=null?m.itens[idx]:null,g=it?num(it.g):(f.med[0]?f.med[0].g:100),md=f.med[0];
  formModal({title:(it?'Editar ':'Adicionar ')+f.nome,form:'qty',submit:it?'Salvar':'Adicionar',size:'sm',body:
   '<input type="hidden" name="mid" value="'+mid+'"><input type="hidden" name="fid" value="'+f.id+'"><input type="hidden" name="idx" value="'+(idx==null?'':idx)+'">'
   +'<div class="row"><span style="font-size:32px">'+esc(f.ic)+'</span><div class="grow"><b>'+esc(f.nome)+'</b><div class="muted small num">100 g: '+n1(f.kcal)+' kcal · P '+n1(f.p,1)+' · C '+n1(f.c,1)+' · L '+n1(f.l,1)+'</div></div></div>'
   +'<div class="qty-box">'+fieldHTML('Quantidade (g)','g',g,{type:'number',attrs:'inputmode="decimal" step="1" min="1" data-in="qg"'})
   +(md?'<label class="field"><span>Em medidas caseiras</span><div class="row" style="gap:6px;flex-wrap:nowrap"><input name="mq" type="number" inputmode="decimal" step="0.25" min="0" value="'+round(g/md.g*4)/4+'" data-in="qm" aria-label="Quantidade de medidas" style="width:80px"><select name="mn" data-ch="qm" aria-label="Medida">'+f.med.map((x,i)=>'<option value="'+i+'">'+esc(x.n)+' ('+x.g+' g)</option>').join('')+'</select></div></label>':'<div></div>')+'</div><div id="qPrev"></div>'});
  qPreview($('[data-form=qty]'));
}
ONIN.qg=el=>{const f=el.form,fd=FMAP[f.elements.fid.value];if(f.elements.mq){const md=fd.med[+f.elements.mn.value];f.elements.mq.value=round(num(el.value)/md.g*4)/4}qPreview(f)};
ONIN.qm=el=>{const f=el.form,fd=FMAP[f.elements.fid.value],md=fd.med[+f.elements.mn.value];f.elements.g.value=round(num(f.elements.mq.value)*md.g,1);qPreview(f)};
ONCH.qm=ONIN.qm;
FORM.qty=f=>{
  const v=formVals(f),g=num(v.g);let ok=true;if(!(g>0&&g<=5000))ok=fail(f,'g','Informe uma quantidade entre 1 g e 5000 g.');if(!ok)return;
  const m=findMeal(curP(),v.mid);if(v.idx!=='')m.itens[+v.idx].g=String(round(g,1));else m.itens.push({fid:v.fid,g:String(round(g,1))});
  save();closeModal();toast(v.idx!==''?'Quantidade atualizada':'Alimento adicionado');render(true);
};
ACT.equiv=el=>{
  const p=curP(),m=findMeal(p,el.dataset.m),it=m.itens[+el.dataset.k],f=FMAP[it.fid],k=nut(it).kcal;
  const L=FOODS.filter(x=>x.cat===f.cat&&x.id!==f.id&&x.kcal>20);
  openModal('<div class="modal-h"><h2>Trocar '+esc(f.nome)+'</h2><button class="icon-btn sm" data-act="closeModal" aria-label="Fechar">'+I('x')+'</button></div><div class="modal-b"><p class="muted small">Quantidades com as mesmas calorias da porção atual ('+n1(k)+' kcal). Confira os macronutrientes ao trocar.</p><div class="res-list">'
   +(L.map(x=>{const g=Math.max(5,Math.round(k/x.kcal*100/5)*5),md=medidaTxt(x,g),n=nut({fid:x.id,g});return '<button class="res-item" data-act="swap" data-m="'+m.id+'" data-k="'+el.dataset.k+'" data-id="'+esc(x.id)+'" data-g="'+g+'"><span class="fe">'+esc(x.ic)+'</span><span class="grow"><b>'+esc(x.nome)+'</b><small class="num">'+g+' g'+(md?' · ≈ '+esc(md):'')+' · P '+n1(n.p,1)+' · C '+n1(n.c,1)+' · L '+n1(n.l,1)+'</small></span></button>'}).join('')||'<p class="muted">Sem equivalentes na categoria.</p>')+'</div></div><div class="modal-f"><button class="btn btn-ghost" data-act="closeModal">Fechar</button></div>');
};
ACT.swap=el=>{const m=findMeal(curP(),el.dataset.m);m.itens[+el.dataset.k]={fid:el.dataset.id,g:el.dataset.g};save();closeModal();toast('Alimento trocado');render(true)};
ACT.saveVersion=()=>{
  const tot=dayTot(curP());if(!tot.kcal){toast('Adicione alimentos antes de salvar uma versão','err');return}
  formModal({title:'Salvar versão do plano',form:'version',submit:'Salvar',size:'sm',body:'<p class="muted small">Guarda uma cópia dos totais atuais ('+n1(tot.kcal)+' kcal) no histórico de alimentação.</p>'+fieldHTML('Nome da versão','nome','Plano de '+dShort(today()),{attrs:'maxlength="60"'})});
};
FORM.version=f=>{const p=curP(),v=formVals(f),t=dayTot(p);
  (p.versoes=p.versoes||[]).push({id:uid(),data:today(),nome:v.nome||'Plano alimentar',kcal:Math.round(t.kcal),c:round(t.c,1),p:round(t.p,1),l:round(t.l,1),fib:round(t.fib,1)});
  save();closeModal();toast('Versão salva no histórico');render(true)};

/* --- Pesagem de alimentos --- */
const BAL={fid:'arr',bruto:'',tara:'',cc:'arr',dir:'cru',cg:''};
function tPesagem(){
  const opts=CATS.map(c=>'<optgroup label="'+esc(c)+'">'+FOODS.filter(f=>f.cat===c).map(f=>'<option value="'+esc(f.id)+'"'+(BAL.fid===f.id?' selected':'')+'>'+esc(f.nome)+'</option>').join('')+'</optgroup>').join('');
  return '<div class="g2"><div class="card"><div class="card-h"><h2>Pesagem do alimento</h2></div><div class="stack" style="gap:12px"><label class="field"><span>Alimento</span><select id="b_fid" data-in="bal">'+opts+'</select></label>'
   +'<div class="form-grid"><label class="field"><span>Peso lido na balança (g)</span><input id="b_bruto" type="number" inputmode="decimal" data-in="bal" value="'+esc(BAL.bruto)+'" placeholder="0"></label><label class="field"><span>Tara do prato (g)</span><input id="b_tara" type="number" inputmode="decimal" data-in="bal" value="'+esc(BAL.tara)+'" placeholder="0"></label></div><div id="b_out">'+balOut()+'</div></div></div>'
   +'<div class="card"><div class="card-h"><h2>Cru ↔ cozido</h2></div><div class="stack" style="gap:12px"><label class="field"><span>Preparação</span><select id="cc_f" data-in="bal2">'+COCCAO.map(c=>'<option value="'+c[1]+'"'+(BAL.cc===c[1]?' selected':'')+'>'+esc(c[0])+' · fator '+n1(c[2],2)+'</option>').join('')+'</select></label>'
   +'<div class="form-grid"><label class="field"><span>Eu tenho o peso</span><select id="cc_d" data-in="bal2"><option value="cru"'+(BAL.dir==='cru'?' selected':'')+'>cru</option><option value="cozido"'+(BAL.dir==='cozido'?' selected':'')+'>cozido</option></select></label><label class="field"><span>Peso (g)</span><input id="cc_g" type="number" inputmode="decimal" data-in="bal2" value="'+esc(BAL.cg)+'" placeholder="0"></label></div><div id="cc_out">'+ccOut()+'</div></div></div></div>'
   +'<div class="card" style="margin-top:16px"><div class="card-h"><h2>Método de pesagem, passo a passo</h2></div><ol class="steps">'
   +['Coloque o prato ou pote vazio na balança e ligue.','Aperte “tara” (ou “zero”) para descontar o peso do recipiente.','Adicione o primeiro alimento até chegar à quantidade do plano, em gramas.','Aperte “tara” de novo antes de colocar o próximo alimento no mesmo prato.','Siga o estado indicado no plano: cru ou cozido. Não misture os dois no mesmo cálculo.','Se pesar cru e depois cozinhar, use o fator de cocção para saber quanto fica cozido.','Líquidos como leite e iogurte: 1 ml pesa cerca de 1 g. Para azeite e óleo, prefira a colher medida.','Sem balança, use as medidas caseiras do plano e nivele colheres e conchas.'].map(s=>'<li><span>'+s+'</span></li>').join('')+'</ol></div>'
   +'<div class="card" style="margin-top:16px"><div class="card-h"><h2>Fatores de cocção de referência</h2></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Alimento</th><th class="r">Fator</th><th>Leitura</th></tr></thead><tbody>'+COCCAO.map(c=>'<tr><td>'+esc(c[0])+'</td><td class="r num">'+n1(c[2],2)+'</td><td class="muted">100 g cru → '+n1(100*c[2])+' g cozido</td></tr>').join('')+'</tbody></table></div><p class="small muted" style="margin-top:10px">Fator = peso cozido ÷ peso cru. Varia com o tempo de cozimento e a marca; use como média.</p></div>';
}
function balOut(){
  const f=FMAP[BAL.fid],g=Math.max(0,num(BAL.bruto)-num(BAL.tara));if(!f)return '';const n=nut({fid:BAL.fid,g});
  return '<div class="g2 keep2" style="gap:10px"><div class="stat-b"><span class="muted small">Peso líquido</span><div class="kpi-val" style="font-size:22px">'+n1(g,1)+'<small>g</small></div></div><div class="stat-b"><span class="muted small">Calorias</span><div class="kpi-val" style="font-size:22px">'+n1(n.kcal)+'<small>kcal</small></div></div></div>'
   +'<p class="small num" style="margin-top:10px"><i class="dot" style="background:var(--ptn)"></i> P '+n1(n.p,1)+' g &nbsp; <i class="dot" style="background:var(--cho)"></i> C '+n1(n.c,1)+' g &nbsp; <i class="dot" style="background:var(--lip)"></i> L '+n1(n.l,1)+' g &nbsp; <i class="dot" style="background:var(--fib)"></i> Fibra '+n1(n.fib,1)+' g</p>'
   +(g&&f.med.length?'<p class="small muted" style="margin-top:6px">'+f.med.map(m=>'≈ '+qtyTxt(g/m.g)+' '+medidaNome(m.n,g/m.g)).join(' · ')+'</p>':'');
}
function ccOut(){
  const c=COCCAO.find(x=>x[1]===BAL.cc);if(!c)return '';const g=num(BAL.cg);
  const coz=BAL.dir==='cru'?g*c[2]:g,cru=BAL.dir==='cru'?g:g/c[2],n=nut({fid:c[1],g:coz});
  return '<div class="g3 keep2" style="gap:10px"><div class="stat-b"><span class="muted small">Cru</span><div class="kpi-val" style="font-size:20px">'+n1(cru,1)+'<small>g</small></div></div><div class="stat-b"><span class="muted small">Cozido</span><div class="kpi-val" style="font-size:20px">'+n1(coz,1)+'<small>g</small></div></div><div class="stat-b"><span class="muted small">kcal (cozido)</span><div class="kpi-val" style="font-size:20px">'+n1(n.kcal)+'</div></div></div>';
}
ONIN.bal=()=>{BAL.fid=$('#b_fid').value;BAL.bruto=$('#b_bruto').value;BAL.tara=$('#b_tara').value;$('#b_out').innerHTML=balOut()};
ONIN.bal2=()=>{BAL.cc=$('#cc_f').value;BAL.dir=$('#cc_d').value;BAL.cg=$('#cc_g').value;$('#cc_out').innerHTML=ccOut()};

/* --- Base de alimentos --- */
function foodTable(){
  const nq=norm(U.foodQ||''),L=FOODS.filter(f=>(!U.foodCat||f.cat===U.foodCat)&&(!nq||norm(f.nome).includes(nq)));
  return '<table class="tbl"><thead><tr><th>Alimento</th><th class="r">kcal</th><th class="r">P</th><th class="r">C</th><th class="r">L</th><th class="r">Fibra</th><th>Medida</th><th></th></tr></thead><tbody>'
   +(L.map(f=>'<tr><td>'+esc(f.ic)+' '+esc(f.nome)+(f.custom?' <span class="pill">seu</span>':'')+'</td><td class="r num">'+n1(f.kcal)+'</td><td class="r num">'+n1(f.p,1)+'</td><td class="r num">'+n1(f.c,1)+'</td><td class="r num">'+n1(f.l,1)+'</td><td class="r num">'+n1(f.fib,1)+'</td><td class="small muted">'+(f.med[0]?esc(f.med[0].n)+' · '+f.med[0].g+' g':'—')+'</td><td class="act">'+(f.custom?'<button class="icon-btn sm" data-act="editFood" data-id="'+esc(f.id)+'" aria-label="Editar">'+I('pencil')+'</button> <button class="icon-btn sm" data-act="delFood" data-id="'+esc(f.id)+'" aria-label="Excluir">'+I('trash-2')+'</button>':'')+'</td></tr>').join('')||'<tr><td colspan="8" class="muted">Nenhum alimento encontrado.</td></tr>')+'</tbody></table>';
}
function tBase(){
  return '<div class="card"><p class="muted small" style="margin-bottom:12px">Valores por 100 g (médias aproximadas, base TACO e rótulos). Confira a tabela oficial antes de prescrever. '+FOODS.length+' alimentos.</p><div class="toolbar"><div class="search-f">'+I('search')+'<input type="search" id="fb_q" data-in="fbq" value="'+esc(U.foodQ||'')+'" placeholder="Buscar alimento" aria-label="Buscar alimento"></div>'
   +'<select id="fb_c" data-ch="fbc" style="max-width:240px" aria-label="Categoria"><option value="">Todas as categorias</option>'+CATS.map(c=>'<option'+(U.foodCat===c?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select></div><div class="table-wrap" id="fbTable">'+foodTable()+'</div></div>';
}
ONIN.fbq=el=>{U.foodQ=el.value;$('#fbTable').innerHTML=foodTable()};
ONCH.fbc=el=>{U.foodCat=el.value;$('#fbTable').innerHTML=foodTable()};
ACT.newFood=()=>foodForm(null);
ACT.editFood=el=>foodForm((D.foods||[]).find(f=>f.id===el.dataset.id));
function foodForm(f){
  const n=!f;f=f||{id:'',nome:'',cat:CATS[0],ic:'🍽️',kcal:'',p:'',c:'',l:'',fib:'',med:[]};const md=f.med[0]||{n:'',g:''};
  const nf=(l,k)=>fieldHTML(l,k,f[k],{type:'number',attrs:'inputmode="decimal" step="0.1" min="0"'});
  formModal({title:n?'Cadastrar alimento':'Editar alimento',form:'food',submit:'Salvar',body:'<input type="hidden" name="id" value="'+esc(f.id)+'"><div class="form-grid">'
   +fieldHTML('Nome *','nome',f.nome,{cls:'full',attrs:'maxlength="80"'})+selectHTML('Categoria','cat',CATS,f.cat)+fieldHTML('Emoji','ic',f.ic,{attrs:'maxlength="4"'})
   +nf('Calorias (kcal/100 g) *','kcal')+nf('Proteínas (g/100 g)','p')+nf('Carboidratos (g/100 g)','c')+nf('Lipídios (g/100 g)','l')+nf('Fibras (g/100 g)','fib')
   +fieldHTML('Medida caseira (opcional)','mn',md.n,{attrs:'placeholder="ex.: colher de sopa" maxlength="40"'})+fieldHTML('Gramas da medida','mg',md.g,{type:'number',attrs:'inputmode="decimal" min="0"'})+'</div>'});
}
FORM.food=f=>{
  const v=formVals(f);let ok=true;
  if(v.nome.length<2)ok=fail(f,'nome','Informe o nome do alimento.');
  if(!hasNum(v.kcal)||num(v.kcal)<0||num(v.kcal)>900)ok=fail(f,'kcal','Informe as calorias (0 a 900 por 100 g).');
  ['p','c','l','fib'].forEach(k=>{if(v[k]!==''&&(num(v[k])<0||num(v[k])>100))ok=fail(f,k,'Use um valor entre 0 e 100 g.')});
  if(v.mn&&!(num(v.mg)>0))ok=fail(f,'mg','Informe as gramas da medida.');
  if(!ok)return;
  const o={id:v.id||'u'+uid(),nome:v.nome,cat:v.cat,ic:v.ic||'🍽️',kcal:num(v.kcal),p:num(v.p),c:num(v.c),l:num(v.l),fib:num(v.fib),med:v.mn?[{n:v.mn,g:num(v.mg)}]:[]};
  D.foods=D.foods||[];const i=D.foods.findIndex(x=>x.id===o.id);if(i>=0)D.foods[i]=o;else D.foods.push(o);
  buildFoods();save();closeModal();toast('Alimento salvo');render(true);
};
ACT.delFood=el=>{const id=el.dataset.id,f=FMAP[id],used=D.patients.some(p=>(p.refeicoes||[]).some(m=>m.itens.some(i=>i.fid===id)));
  confirmBox({title:'Excluir alimento?',text:used?'“'+esc(f.nome)+'” está em planos de pacientes. Ele será removido desses planos também.':'“'+esc(f.nome)+'” será removido da base.',ok:'Excluir',onOk:()=>{
    D.foods=D.foods.filter(x=>x.id!==id);D.patients.forEach(p=>(p.refeicoes||[]).forEach(m=>{m.itens=m.itens.filter(i=>i.fid!==id)}));buildFoods();save();render(true);toast('Alimento excluído')}})};

/* --- Plano do paciente (exportação) --- */
const PLANCSS='.plan{font-family:Inter,system-ui,sans-serif;color:#14262B;line-height:1.5;font-size:14px}.plan h2{font:800 22px Manrope,Inter,sans-serif;margin:0}.plan h3{font:700 15px Manrope,Inter,sans-serif;margin:20px 0 6px;color:#2563EB;border-bottom:1px solid #DAE5E3;padding-bottom:4px}.plan table{border-collapse:collapse;width:100%}.plan td,.plan th{padding:5px 6px;border-bottom:1px solid #DAE5E3;text-align:left;font-size:13px}.plan th{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#5A6E72}.plan .k{float:right;color:#5A6E72;font-weight:500}.plan .sub{color:#5A6E72;margin:2px 0 8px}.plan .meta{display:flex;gap:18px;flex-wrap:wrap;margin:12px 0}.plan .meta b{display:block;font:800 17px Manrope,Inter,sans-serif}.plan .meta span{font-size:12px;color:#5A6E72}.plan p{white-space:pre-line;margin:4px 0}.plan .foot{margin-top:22px;font-size:11px;color:#5A6E72}';
function planBody(p){
  const tot=dayTot(p),pr=ACC||{};
  const refs=sortedMeals(p).filter(m=>m.itens.length).map(m=>{const t=mealTot(m);
    return '<h3>'+esc(m.hora)+' · '+esc(m.nome)+'<span class="k">'+n1(t.kcal)+' kcal</span></h3><table><tbody>'+m.itens.map(it=>{const f=FMAP[it.fid];if(!f)return '';const md=medidaTxt(f,num(it.g));
      return '<tr><td>'+esc(f.ic)+' '+esc(f.nome)+'</td><td style="text-align:right;white-space:nowrap">'+n1(num(it.g))+' g'+(md?' <span style="color:#5A6E72">('+esc(md)+')</span>':'')+'</td></tr>'}).join('')+'</tbody></table>'+(m.obs?'<p class="sub">'+esc(m.obs)+'</p>':'')}).join('');
  const tr=(p.treinos||[]).filter(d=>d.exs.length).map(d=>'<h3>'+esc(d.nome)+'<span class="k">'+((d.dias||[]).length?[...d.dias].sort((a,b)=>DIAS_ORD.indexOf(a)-DIAS_ORD.indexOf(b)).map(x=>DIAS[x]).join(', '):'')+'</span></h3><table><thead><tr><th>Exercício</th><th>Séries × reps</th><th>Carga</th><th>Descanso</th></tr></thead><tbody>'+d.exs.map(e=>'<tr><td>'+esc(e.nome)+'</td><td>'+esc(e.series)+' × '+esc(e.reps)+'</td><td>'+esc(e.carga)+'</td><td>'+(e.desc?esc(e.desc)+' s':'')+'</td></tr>').join('')+'</tbody></table>'+(d.obs?'<p class="sub">'+esc(d.obs)+'</p>':'')).join('');
  return '<div class="plan"><h2>Plano alimentar</h2><div class="sub">'+esc(p.nome)+' · '+dBR(today())+(pr.nome?' · '+esc(pr.nome)+(pr.crn?' · '+esc(pr.crn):''):'')+'</div>'
   +'<div class="meta"><div><b>'+n1(tot.kcal)+'</b><span>kcal/dia</span></div><div><b>'+n1(tot.c)+' g</b><span>Carboidratos</span></div><div><b>'+n1(tot.p)+' g</b><span>Proteínas</span></div><div><b>'+n1(tot.l)+' g</b><span>Lipídios</span></div><div><b>'+n1(tot.fib)+' g</b><span>Fibras</span></div></div>'
   +(refs||'<p class="sub">Nenhuma refeição com alimentos ainda.</p>')+(tr?'<h2 style="margin-top:26px">Treino</h2>'+tr:'')+(p.orient?'<h3>Orientações</h3><p>'+esc(p.orient)+'</p>':'')+'<p class="foot">Pese os alimentos conforme descrito no plano. Em caso de dúvida, fale com seu nutricionista.</p></div>';
}
function tEntrega(p){
  return '<div class="card" style="margin-bottom:16px"><label class="field"><span>Orientações gerais para o paciente</span><textarea data-ch="orient" style="min-height:110px" placeholder="Hidratação, horários, substituições, recomendações...">'+esc(p.orient||'')+'</textarea></label>'
   +'<div class="row" style="margin-top:14px"><button class="btn btn-primary" data-act="downloadPlan">'+I('download')+'Baixar plano (.html)</button><button class="btn btn-ghost" data-act="printPlan">'+I('file-text')+'Imprimir / salvar em PDF</button></div></div>'
   +'<div class="plan-preview"><style>'+PLANCSS+'</style>'+planBody(p)+'</div>';
}
ONCH.orient=el=>{const p=curP();p.orient=el.value;save();toast('Orientações salvas')};
ACT.downloadPlan=()=>{const p=curP();
  const html='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Plano alimentar — '+esc(p.nome)+'</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Manrope:wght@700;800&display=swap"><style>body{max-width:760px;margin:24px auto;padding:0 16px;background:#fff}'+PLANCSS+'</style></head><body>'+planBody(p)+'</body></html>';
  downloadFile('Plano-'+slug(p.nome)+'.html',html,'text/html');toast('Plano baixado')};
ACT.printPlan=()=>{const p=curP(),w=window.open('','_blank');if(!w){toast('O navegador bloqueou a janela de impressão','err');return}
  w.document.write('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Plano — '+esc(p.nome)+'</title><style>body{max-width:760px;margin:24px auto;padding:0 16px}'+PLANCSS+'</style></head><body>'+planBody(p)+'</body></html>');w.document.close();w.focus();setTimeout(()=>w.print(),400)};

/* ======================= 17. BALANÇA E EVOLUÇÃO CORPORAL ======================= */
const FIELDS_M=[['peso','Peso','w'],['gc','% de gordura','pct'],['massa','Massa muscular','w'],['cintura','Cintura','l'],['quadril','Quadril','l'],['torax','Tórax','l'],['braco','Braço','l'],['coxa','Coxa','l']];
const fmtM=(t,v)=>!hasNum(v)||num(v)<=0?'—':t==='w'?fW(v):t==='l'?fL(v):n1(num(v),1)+'%';
function deltaHTML(t,a,b){
  if(!(num(a)>0&&num(b)>0))return '<span class="muted">—</span>';
  const d=num(b)-num(a);if(Math.abs(d)<1e-9)return '<span class="delta flat">'+I('minus')+'sem variação</span>';
  const txt=t==='w'?fW(Math.abs(d)):t==='l'?fL(Math.abs(d)):n1(Math.abs(d),1)+' p.p.';
  return '<span class="delta '+(d>0?'up':'down')+'">'+I(d>0?'trending-up':'trending-down')+(d>0?'+':'−')+txt+'</span>';
}
function vBalanca(){
  const p=curP();if(!p)return noPatient('Balança');
  const W=withPeso(p),M=meds(p),ini=pesoInicial(p),at=pesoAtual(p),lm=lastM(p);
  let h='<div class="page-head"><div class="grow"><h1>Balança e evolução</h1><p>'+esc(p.nome)+(p.demo?' · demonstração':'')+'</p></div><div class="page-actions"><button class="btn btn-primary" data-act="newMed">'+I('plus')+'Registrar pesagem</button></div></div>';
  if(!M.length)return h+'<div class="card empty">'+imgSlot('scaleEmpty','',360)+'<h3>Nenhuma avaliação registrada</h3><p>Registre peso, gordura, massa muscular e medidas para acompanhar a evolução.</p><button class="btn btn-primary" data-act="newMed">'+I('plus')+'Primeira pesagem</button></div>';
  const dv=ini&&at?at-ini:0;
  h+='<div class="g4 keep2" style="margin-bottom:16px">'
   +kpi('calendar','','Peso inicial',ini?fW(ini):'—',W.length?dBR(W[0].data):'')
   +kpi('scale','em','Peso atual',at?fW(at):'—',W.length?dBR(W[W.length-1].data):'')
   +kpi(dv>0?'trending-up':'trending-down','am','Diferença',ini&&at&&W.length>1?(dv>0?'+':dv<0?'−':'')+n1(Math.abs(wOut(dv)),1)+'<small>'+wU()+'</small>':'—',W.length>1?(ini?n1(Math.abs(dv)/ini*100,1)+'% do peso inicial':''):'precisa de 2+ pesagens')
   +kpi('heart-pulse','li','IMC',imc(p)?n1(imc(p),1):'—',imc(p)?imcClasse(imc(p)):(num(p.altura)?'sem peso':'informe a altura'))
   +'</div>';
  h+='<div class="g-wide" style="margin-bottom:16px"><div class="card"><div class="card-h"><h2>Evolução do peso</h2>'+(num(p.metas.pesoAlvo)?'<span class="sub">Meta: '+fW(p.metas.pesoAlvo)+'</span>':'')+'</div>'+pesoChart(p)+'</div>'
   +'<div class="card"><div class="card-h"><h2>Composição atual</h2></div><dl class="kv"><dt>Peso</dt><dd>'+fmtM('w',lm&&lm.peso)+'</dd><dt>% de gordura</dt><dd>'+fmtM('pct',lm&&lm.gc)+'</dd><dt>Massa muscular</dt><dd>'+fmtM('w',lm&&lm.massa)+'</dd>'
   +(num(lm&&lm.gc)&&num(lm.peso)?'<dt>Massa de gordura</dt><dd>'+fW(num(lm.peso)*num(lm.gc)/100)+'</dd>':'')+'<dt>Cintura</dt><dd>'+fmtM('l',lm&&lm.cintura)+'</dd><dt>Quadril</dt><dd>'+fmtM('l',lm&&lm.quadril)+'</dd>'+(rcq(p)?'<dt>Relação cintura/quadril</dt><dd>'+n1(rcq(p),2)+'</dd>':'')+'</dl><p class="small muted" style="margin-top:10px">Última avaliação em '+dBR(lm.data)+'.</p></div></div>';
  h+='<div class="g2" style="margin-bottom:16px"><div class="card"><div class="card-h"><h2>% de gordura</h2></div>'+corpoChart(p,'gc')+'</div><div class="card"><div class="card-h"><h2>Massa muscular</h2></div>'+corpoChart(p,'massa')+'</div></div>';
  const mk=U.medK||'cintura',mlab=(MEDIDAS.find(x=>x[0]===mk)||MEDIDAS[0])[1];
  const mpts=M.filter(m=>num(m[mk])>0).map(m=>({d:m.data,v:num(m[mk])}));
  h+='<div class="card" style="margin-bottom:16px"><div class="card-h"><h2>Medidas corporais</h2><div class="seg" role="group" aria-label="Medida">'+MEDIDAS.map(x=>'<button class="'+(mk===x[0]?'on':'')+'" data-act="medK" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</div></div>'
   +(mpts.length?lineChart({series:[{name:mlab,color:'var(--emerald)',pts:mpts}],yFmt:v=>n1(lOut(v),1),aria:'Evolução de '+mlab}):chartEmpty('Nenhum registro de '+mlab.toLowerCase()+' ainda.'))+'</div>';
  /* comparação */
  if(M.length>=2){
    const A=M.find(m=>m.id===U.cmpA)||M[0],B=M.find(m=>m.id===U.cmpB)||M[M.length-1],opt=(sel)=>M.map(m=>'<option value="'+m.id+'"'+(m.id===sel.id?' selected':'')+'>'+dBR(m.data)+'</option>').join('');
    h+='<div class="card" style="margin-bottom:16px"><div class="card-h"><h2>Comparar avaliações</h2><div class="row" style="gap:8px"><select data-ch="cmpA" aria-label="Avaliação inicial" style="width:auto">'+opt(A)+'</select>'+I('arrow-right')+'<select data-ch="cmpB" aria-label="Avaliação final" style="width:auto">'+opt(B)+'</select></div></div>'
     +'<div class="table-wrap"><table class="tbl"><thead><tr><th>Medida</th><th class="r">'+dBR(A.data)+'</th><th class="r">'+dBR(B.data)+'</th><th class="r">Diferença</th></tr></thead><tbody>'
     +FIELDS_M.filter(f=>num(A[f[0]])>0||num(B[f[0]])>0).map(f=>'<tr><td>'+f[1]+'</td><td class="r num">'+fmtM(f[2],A[f[0]])+'</td><td class="r num">'+fmtM(f[2],B[f[0]])+'</td><td class="r">'+deltaHTML(f[2],A[f[0]],B[f[0]])+'</td></tr>').join('')+'</tbody></table></div></div>';
  }
  /* histórico */
  h+='<div class="card"><div class="card-h"><h2>Histórico de pesagens</h2><span class="sub">'+M.length+' registro(s)</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Data</th><th class="r">Peso</th><th class="r">IMC</th><th class="r">% gord.</th><th class="r">Massa musc.</th><th class="r">Cintura</th><th class="r">Quadril</th><th></th></tr></thead><tbody>'
   +[...M].reverse().map(m=>{const hh=num(p.altura)/100,iv=num(m.peso)>0&&hh>.5?num(m.peso)/(hh*hh):0;
     return '<tr><td class="num">'+dBR(m.data)+'</td><td class="r num">'+fmtM('w',m.peso)+'</td><td class="r num">'+(iv?n1(iv,1):'—')+'</td><td class="r num">'+fmtM('pct',m.gc)+'</td><td class="r num">'+fmtM('w',m.massa)+'</td><td class="r num">'+fmtM('l',m.cintura)+'</td><td class="r num">'+fmtM('l',m.quadril)+'</td><td class="act"><button class="icon-btn sm" data-act="editMed" data-id="'+m.id+'" aria-label="Editar">'+I('pencil')+'</button> <button class="icon-btn sm" data-act="delMed" data-id="'+m.id+'" aria-label="Excluir">'+I('trash-2')+'</button></td></tr>'}).join('')+'</tbody></table></div></div>';
  return h;
}
const rcq=p=>{const m=lastM(p);return m&&num(m.cintura)>0&&num(m.quadril)>0?num(m.cintura)/num(m.quadril):0};
ACT.medK=el=>{U.medK=el.dataset.k;render(true)};
ONCH.cmpA=el=>{U.cmpA=el.value;render(true)};ONCH.cmpB=el=>{U.cmpB=el.value;render(true)};
ACT.newMed=()=>medForm(null);
ACT.editMed=el=>medForm((curP().medidas||[]).find(m=>m.id===el.dataset.id));
function medForm(m){
  const p=curP(),n=!m;m=m||{id:'',data:today(),peso:'',gc:'',massa:'',cintura:'',quadril:'',torax:'',braco:'',coxa:''};
  const wf=(l,k,req)=>fieldHTML(l+' ('+wU()+')'+(req?' *':''),k,inpW(m[k]),{type:'number',attrs:'inputmode="decimal" step="0.1" min="0"'});
  const lf=(l,k)=>fieldHTML(l+' ('+lU()+')',k,inpL(m[k]),{type:'number',attrs:'inputmode="decimal" step="0.1" min="0"'});
  formModal({title:n?'Registrar pesagem':'Editar pesagem',form:'med',submit:n?'Registrar':'Salvar',body:'<input type="hidden" name="id" value="'+m.id+'"><div class="form-grid">'
   +fieldHTML('Data *','data',m.data,{type:'date',attrs:'max="'+today()+'"'})+wf('Peso','peso',true)
   +(num(p.altura)>0?'':lf('Altura','altura'))+fieldHTML('% de gordura','gc',m.gc,{type:'number',attrs:'inputmode="decimal" step="0.1" min="0" max="70"'})+wf('Massa muscular','massa')
   +'</div><h3 style="margin-top:6px">Medidas corporais</h3><div class="form-grid">'+lf('Cintura','cintura')+lf('Quadril','quadril')+lf('Tórax','torax')+lf('Braço','braco')+lf('Coxa','coxa')+'</div>'});
}
FORM.med=f=>{
  const p=curP(),v=formVals(f);let ok=true;
  if(!v.data||v.data>today())ok=fail(f,'data','Informe uma data válida (não futura).');
  const peso=wIn(num(v.peso));if(!hasNum(v.peso)||peso<20||peso>400)ok=fail(f,'peso','Informe um peso entre 20 e 400 kg.');
  if(v.gc!==''&&(num(v.gc)<2||num(v.gc)>70))ok=fail(f,'gc','Use um valor entre 2% e 70%.');
  if(v.massa!==''){const mk=wIn(num(v.massa));if(mk<5||mk>200||mk>peso)ok=fail(f,'massa','Massa muscular inválida (5 kg até o peso total).')}
  MEDIDAS.forEach(([k,l])=>{if(v[k]!==''){const cm=lIn(num(v[k]));if(cm<10||cm>300)ok=fail(f,k,l+' fora do esperado (10 a 300 cm).')}});
  if(v.altura){const a=lIn(num(v.altura));if(a<50||a>250)ok=fail(f,'altura','Altura fora do esperado (50 a 250 cm).')}
  if(ok&&(p.medidas||[]).some(m=>m.data===v.data&&m.id!==v.id))ok=fail(f,'data','Já existe uma avaliação nesta data. Edite o registro existente.');
  if(!ok)return;
  const cm=k=>v[k]!==''?String(round(lIn(num(v[k])),1)):'';
  const o={id:v.id||uid(),data:v.data,peso:String(round(peso,2)),gc:v.gc!==''?String(round(num(v.gc),1)):'',massa:v.massa!==''?String(round(wIn(num(v.massa)),2)):'',cintura:cm('cintura'),quadril:cm('quadril'),torax:cm('torax'),braco:cm('braco'),coxa:cm('coxa')};
  if(v.altura)p.altura=String(round(lIn(num(v.altura)),1));
  p.medidas=p.medidas||[];const i=p.medidas.findIndex(m=>m.id===o.id);if(i>=0)p.medidas[i]=o;else p.medidas.push(o);
  save();closeModal();toast(i>=0?'Pesagem atualizada':'Pesagem registrada');render(true);
};
ACT.delMed=el=>{const p=curP(),m=p.medidas.find(x=>x.id===el.dataset.id);
  confirmBox({title:'Excluir pesagem?',text:'A avaliação de <b>'+dBR(m.data)+'</b> será removida do histórico e dos gráficos.',ok:'Excluir',onOk:()=>{p.medidas=p.medidas.filter(x=>x.id!==m.id);save();render(true);toast('Pesagem excluída')}})};

/* ======================= 18. TREINOS ======================= */
function bodyMap(gs){
  const h=g=>gs.has(g)?' hot':'',r=(g,x,y,w,hh,rx)=>'<rect class="m'+(g?h(g):'')+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" rx="'+rx+'"/>';
  const head='<circle class="m" cx="50" cy="14" r="9"/>',arms=r('',16,70,8,26,4)+r('',76,70,8,26,4);
  const front='<svg viewBox="0 0 100 200" role="img" aria-label="Vista frontal">'+head+'<ellipse class="m'+h('ombros')+'" cx="30" cy="40" rx="10" ry="8"/><ellipse class="m'+h('ombros')+'" cx="70" cy="40" rx="10" ry="8"/>'
   +'<path class="m'+h('peito')+'" d="M38 36H62V58Q50 64 38 58Z"/>'+r('biceps',18,46,9,22,4)+r('biceps',73,46,9,22,4)+arms+r('abdomen',40,60,20,26,5)
   +r('quadriceps',34,100,14,42,6)+r('quadriceps',52,100,14,42,6)+r('',35,146,11,40,5)+r('',54,146,11,40,5)+'</svg>';
  const back='<svg viewBox="0 0 100 200" role="img" aria-label="Vista posterior">'+head+'<ellipse class="m'+h('ombros')+'" cx="30" cy="40" rx="10" ry="8"/><ellipse class="m'+h('ombros')+'" cx="70" cy="40" rx="10" ry="8"/>'
   +r('costas',36,36,28,40,7)+r('triceps',18,46,9,22,4)+r('triceps',73,46,9,22,4)+arms+r('gluteos',36,84,13,18,7)+r('gluteos',51,84,13,18,7)
   +r('posterior',34,104,14,40,6)+r('posterior',52,104,14,40,6)+r('panturrilha',35,148,11,38,5)+r('panturrilha',54,148,11,38,5)+'</svg>';
  return '<div class="bodymap">'+front+back+'</div>';
}
const safeImg=u=>/^(data:image\/|https:\/\/)/i.test(u||'')?u:'';
const diasTxt=d=>(d&&d.length)?[...d].sort((a,b)=>DIAS_ORD.indexOf(a)-DIAS_ORD.indexOf(b)).map(x=>DIAS[x]).join(' · '):'Sem dia fixo';
function vTreinos(){
  const p=curP();if(!p)return noPatient('Treinos');
  const wd=new Date().getDay(),T=p.treinos||[];
  let h='<div class="page-head"><div class="grow"><h1>Treinos</h1><p>'+esc(p.nome)+(p.demo?' · demonstração':'')+'</p></div><div class="page-actions"><button class="btn btn-primary" data-act="newTreino">'+I('plus')+'Novo treino</button></div></div>';
  h+='<div class="week" role="group" aria-label="Filtrar por dia da semana">'+DIAS_ORD.map(d=>{const n=T.filter(t=>(t.dias||[]).includes(d)).length;
    return '<button class="wd'+(d===wd?' today':'')+(U.tDia===d?' on':'')+'" data-act="tDia" data-d="'+d+'" aria-pressed="'+(U.tDia===d)+'"><b>'+DIAS[d]+'</b><span>'+n+'</span><small>'+(n===1?'treino':'treinos')+'</small></button>'}).join('')+'</div>';
  h+='<div class="toolbar"><div class="chips"><button class="chip'+(U.tDia==null?' on':'')+'" data-act="tDia" data-d="">Todos os dias</button></div><select data-ch="tGrupo" style="max-width:240px" aria-label="Filtrar por grupo muscular"><option value="">Todos os grupos musculares</option>'+Object.entries(GRUPOS).map(([k,v])=>'<option value="'+k+'"'+(U.tGrupo===k?' selected':'')+'>'+v+'</option>').join('')+'</select></div>';
  if(!T.length)return h+'<div class="card empty">'+imgSlot('gymEmpty','',360)+'<h3>Nenhum treino cadastrado</h3><p>Monte o primeiro treino, escolha os dias da semana e adicione exercícios.</p><button class="btn btn-primary" data-act="newTreino">'+I('plus')+'Criar treino</button></div>';
  const L=T.filter(t=>(U.tDia==null||(t.dias||[]).includes(U.tDia))&&(!U.tGrupo||t.exs.some(e=>e.grupo===U.tGrupo)));
  if(!L.length)h+='<div class="card empty"><h3>Nenhum treino com esse filtro</h3><p>Escolha outro dia ou grupo muscular.</p></div>';
  h+='<div class="stack">'+L.map(t=>{
    const gs=new Set(t.exs.map(e=>e.grupo)),groups=Object.keys(GRUPOS).filter(g=>t.exs.some(e=>e.grupo===g&&(!U.tGrupo||g===U.tGrupo)));
    return '<article class="workout"><div class="workout-h"><div class="bm">'+bodyMap(gs)+'</div><div class="grow"><h3>'+esc(t.nome)+'</h3><div class="row" style="gap:6px"><span class="pill">'+diasTxt(t.dias)+'</span><span class="pill mute">'+t.exs.length+' exercício(s)</span>'+[...gs].filter(g=>g!=='cardio').map(g=>'<span class="pill ok">'+GRUPOS[g]+'</span>').join('')+'</div>'+(t.obs?'<p class="muted small" style="margin-top:6px">'+esc(t.obs)+'</p>':'')+'</div>'
     +'<div class="row" style="gap:6px"><button class="btn btn-sm btn-lime" data-act="doneTreino" data-t="'+t.id+'">'+I('circle-check')+'Registrar execução</button><button class="btn btn-sm btn-ghost" data-act="newEx" data-t="'+t.id+'">'+I('plus')+'Exercício</button><button class="icon-btn sm" data-act="editTreino" data-t="'+t.id+'" aria-label="Editar treino">'+I('pencil')+'</button><button class="icon-btn sm" data-act="delTreino" data-t="'+t.id+'" aria-label="Excluir treino">'+I('trash-2')+'</button></div></div>'
     +(groups.length?'<div class="ex-grid">'+groups.map(g=>t.exs.filter(e=>e.grupo===g).map(e=>exCard(t,e)).join('')).join('')+'</div>':'<div class="ex-group">Sem exercícios ainda</div><div style="padding:0 16px 16px"><button class="btn btn-ghost btn-sm" data-act="newEx" data-t="'+t.id+'">'+I('plus')+'Adicionar exercício</button></div>')+'</article>'}).join('')+'</div>';
  /* histórico */
  const X=[...(p.execucoes||[])].sort((a,b)=>a.data<b.data?1:-1),meta=num(p.metas.treinosSemana);
  h+='<div class="g-wide" style="margin-top:16px"><div class="card"><div class="card-h"><h2>Frequência</h2><span class="sub">'+execSemana(p)+(meta?' de '+meta:'')+' nesta semana</span></div>'+(X.length?barChart({items:weekCounts(p),ref:meta?{v:meta,label:'Meta '+meta+'/sem'}:null,color:'var(--emerald)',aria:'Treinos por semana'}):chartEmpty('Registre execuções para ver a frequência.'))+'</div>'
   +'<div class="card"><div class="card-h"><h2>Histórico de execução</h2></div>'+(X.length?'<ul class="feed">'+X.slice(0,12).map(x=>'<li><span class="fi em">'+I('dumbbell')+'</span><span class="ft"><b>'+esc(x.nome||'Treino')+'</b><small>'+esc(x.nota||'Sem anotações')+'</small></span><time>'+dBR(x.data)+'</time><button class="icon-btn sm" data-act="delExec" data-id="'+x.id+'" aria-label="Excluir registro">'+I('trash-2')+'</button></li>').join('')+'</ul>':'<p class="muted">Nenhuma execução registrada.</p>')+'</div></div>';
  return h;
}
function exCard(t,e){
  const im=safeImg(e.img);
  return '<div class="ex-card"><div class="ex-thumb">'+(im?'<img loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="Demonstração de '+esc(e.nome)+'" src="'+esc(im)+'">':bodyMap(new Set([e.grupo])))+'</div><div class="ex-body"><span class="pill ok">'+esc(GRUPOS[e.grupo]||'')+'</span><b>'+esc(e.nome)+'</b>'
   +'<div class="ex-stats"><span>'+esc(e.series||'–')+' × '+esc(e.reps||'–')+'</span>'+(e.carga?'<span>'+esc(e.carga)+'</span>':'')+(e.desc?'<span>'+I('timer')+' '+esc(e.desc)+' s</span>':'')+'</div>'+(e.obs?'<span class="obs">'+esc(e.obs)+'</span>':'')
   +'<div class="ex-actions"><button class="icon-btn sm" data-act="editEx" data-t="'+t.id+'" data-e="'+e.id+'" aria-label="Editar exercício">'+I('pencil')+'</button><button class="icon-btn sm" data-act="delEx" data-t="'+t.id+'" data-e="'+e.id+'" aria-label="Remover exercício">'+I('trash-2')+'</button></div></div></div>';
}
ACT.tDia=el=>{U.tDia=el.dataset.d===''?null:(U.tDia===+el.dataset.d?null:+el.dataset.d);render(true)};
ONCH.tGrupo=el=>{U.tGrupo=el.value;render(true)};
const findT=(p,id)=>(p.treinos||[]).find(t=>t.id===id);
ACT.newTreino=()=>treinoForm(null);
ACT.editTreino=el=>treinoForm(findT(curP(),el.dataset.t));
function treinoForm(t){
  const n=!t;t=t||{id:'',nome:'',dias:[],obs:''};
  formModal({title:n?'Novo treino':'Editar treino',form:'treino',submit:n?'Criar treino':'Salvar',size:'sm',body:'<input type="hidden" name="id" value="'+t.id+'">'
   +fieldHTML('Nome do treino *','nome',t.nome,{attrs:'maxlength="60" placeholder="Ex.: Treino A — Inferiores"'})
   +'<div class="field"><span>Dias da semana</span><div class="check-days">'+DIAS_ORD.map(d=>'<label><input type="checkbox" name="dia" value="'+d+'"'+((t.dias||[]).includes(d)?' checked':'')+'><span>'+DIAS[d]+'</span></label>').join('')+'</div></div>'
   +'<label class="field"><span>Observações</span><textarea name="obs" placeholder="Aquecimento, ritmo, cuidados...">'+esc(t.obs||'')+'</textarea></label>'});
}
FORM.treino=f=>{
  const p=curP(),v=formVals(f);let ok=true;if(v.nome.length<2)ok=fail(f,'nome','Dê um nome ao treino.');if(!ok)return;
  const dias=$$('input[name=dia]:checked',f).map(x=>+x.value);
  let t=v.id?findT(p,v.id):null;if(!t){t={id:uid(),exs:[]};(p.treinos=p.treinos||[]).push(t)}
  Object.assign(t,{nome:v.nome,dias,obs:v.obs});save();closeModal();toast('Treino salvo');render(true);
};
ACT.delTreino=el=>{const p=curP(),t=findT(p,el.dataset.t);
  confirmBox({title:'Excluir treino?',text:'“'+esc(t.nome)+'” e seus '+t.exs.length+' exercício(s) serão removidos. O histórico de execuções é mantido.',ok:'Excluir',onOk:()=>{p.treinos=p.treinos.filter(x=>x.id!==t.id);save();render(true);toast('Treino excluído')}})};
ACT.newEx=el=>exForm(el.dataset.t,null);
ACT.editEx=el=>exForm(el.dataset.t,findT(curP(),el.dataset.t).exs.find(e=>e.id===el.dataset.e));
function exForm(tid,e){
  const n=!e;e=e||{id:'',nome:'',grupo:'peito',series:'3',reps:'12',carga:'',desc:'60',obs:'',img:''};
  formModal({title:n?'Novo exercício':'Editar exercício',form:'ex',submit:n?'Adicionar':'Salvar',body:'<input type="hidden" name="tid" value="'+tid+'"><input type="hidden" name="id" value="'+e.id+'"><input type="hidden" name="img" value="'+esc(e.img||'')+'">'
   +'<div class="form-grid"><label class="field full"><span>Exercício *</span><input name="nome" list="exlib" value="'+esc(e.nome)+'" maxlength="80" data-in="exname" autocomplete="off"><datalist id="exlib">'+EXS.map(x=>'<option value="'+esc(x[0])+'">').join('')+'</datalist></label>'
   +selectHTML('Grupo muscular','grupo',Object.entries(GRUPOS),e.grupo)+fieldHTML('Séries','series',e.series,{attrs:'inputmode="numeric" maxlength="6"'})+fieldHTML('Repetições','reps',e.reps,{attrs:'maxlength="12" placeholder="12 ou 30 s"'})
   +fieldHTML('Carga','carga',e.carga,{attrs:'maxlength="30" placeholder="Ex.: 20 kg, Moderada"'})+fieldHTML('Descanso (segundos)','desc',e.desc,{type:'number',attrs:'inputmode="numeric" min="0" max="600"'})
   +'<label class="field full"><span>Observações</span><textarea name="obs" placeholder="Execução, amplitude, adaptações...">'+esc(e.obs||'')+'</textarea></label>'
   +'<div class="field full"><span>Imagem ou demonstração (opcional)</span><div class="row"><span class="ex-thumb" id="exPrev" style="width:64px;height:64px">'+(safeImg(e.img)?'<img alt="" src="'+esc(e.img)+'">':bodyMap(new Set([e.grupo])))+'</span><label class="btn btn-ghost btn-sm" style="cursor:pointer">'+I('upload')+'Enviar imagem<input type="file" accept="image/*" hidden data-ch="exfoto"></label><button type="button" class="btn btn-ghost btn-sm" data-act="exNoImg">Remover</button></div><span class="small" style="font-weight:400">Sem imagem, o app mostra o músculo trabalhado.</span></div></div>'});
}
ONIN.exname=el=>{const x=EXS.find(e=>norm(e[0])===norm(el.value));if(x)el.form.elements.grupo.value=x[1]};
ONCH.exfoto=async el=>{const f=el.form||$('[data-form=ex]');try{const u=await readImage(el.files[0],320);f.elements.img.value=u;$('#exPrev').innerHTML='<img alt="" src="'+esc(u)+'">'}catch(e){toast(e.message,'err')}};
ACT.exNoImg=()=>{const f=$('[data-form=ex]');f.elements.img.value='';$('#exPrev').innerHTML=bodyMap(new Set([f.elements.grupo.value]))};
FORM.ex=f=>{
  const p=curP(),v=formVals(f);let ok=true;
  if(v.nome.length<2)ok=fail(f,'nome','Informe o nome do exercício.');
  if(v.desc!==''&&(num(v.desc)<0||num(v.desc)>600))ok=fail(f,'desc','Use de 0 a 600 segundos.');
  if(!ok)return;const t=findT(p,v.tid);
  let e=v.id?t.exs.find(x=>x.id===v.id):null;if(!e){e={id:uid()};t.exs.push(e)}
  Object.assign(e,{nome:v.nome,grupo:v.grupo,series:v.series,reps:v.reps,carga:v.carga,desc:v.desc,obs:v.obs,img:safeImg(v.img)});
  save();closeModal();toast('Exercício salvo');render(true);
};
ACT.delEx=el=>{const t=findT(curP(),el.dataset.t);t.exs=t.exs.filter(e=>e.id!==el.dataset.e);save();render(true);toast('Exercício removido')};
ACT.doneTreino=el=>{
  const t=findT(curP(),el.dataset.t);
  formModal({title:'Registrar execução',form:'exec',submit:'Registrar',size:'sm',body:'<input type="hidden" name="tid" value="'+t.id+'"><p><b>'+esc(t.nome)+'</b></p>'+fieldHTML('Data da execução','data',today(),{type:'date',attrs:'max="'+today()+'"'})
   +'<label class="field"><span>Anotações (opcional)</span><textarea name="nota" placeholder="Cargas usadas, percepção de esforço..."></textarea></label>'});
};
FORM.exec=f=>{
  const p=curP(),v=formVals(f);let ok=true;if(!v.data||v.data>today())ok=fail(f,'data','Informe uma data válida (não futura).');if(!ok)return;
  const t=findT(p,v.tid);(p.execucoes=p.execucoes||[]).push({id:uid(),tid:t.id,nome:t.nome,data:v.data,nota:v.nota});save();closeModal();toast('Execução registrada');render(true);
};
ACT.delExec=el=>{const p=curP();confirmBox({title:'Excluir registro?',text:'Este registro de execução será removido do histórico.',ok:'Excluir',onOk:()=>{p.execucoes=p.execucoes.filter(x=>x.id!==el.dataset.id);save();render(true);toast('Registro excluído')}})};

/* ======================= 19. AJUSTES ======================= */
const SET_TABS=[['perfil','Perfil profissional','user'],['identidade','Identidade','palette'],['seguranca','Segurança','lock'],['interface','Interface','monitor'],['notificacoes','Notificações','bell'],['unidades','Unidades','ruler'],['dados','Dados e privacidade','database'],['conta','Conta','circle-user']];
const setRow=(t,s,ctl)=>'<div class="set-row"><div class="grow"><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</div>'+ctl+'</div>';
const switchHTML=(k,on)=>'<label class="switch"><input type="checkbox" data-ch="pref" data-k="'+k+'"'+(on?' checked':'')+'><i></i><span class="sr">Ativar</span></label>';
function vAjustes(){
  const tab=SET_TABS.some(t=>t[0]===U.sub)?U.sub:'perfil',P=D.prefs;
  let h='<div class="page-head"><div class="grow"><h1>Ajustes</h1><p>Perfil, aparência, notificações e dados.</p></div></div><div class="set-layout"><nav class="set-nav" aria-label="Categorias">'
   +SET_TABS.map(t=>'<button class="'+(tab===t[0]?'on':'')+'" data-act="go" data-to="ajustes/'+t[0]+'">'+I(t[2])+'<span>'+t[1]+'</span></button>').join('')+'</nav><div>';
  if(tab==='perfil')h+='<form class="card" data-form="prof" novalidate><div class="card-h"><h2>Perfil profissional</h2></div><input type="hidden" name="foto" value="'+esc(ACC.foto||'')+'">'
   +'<div class="row" style="margin-bottom:16px"><span id="accPrev">'+avatarHTML(ACC,'xl')+'</span><label class="btn btn-ghost btn-sm" style="cursor:pointer">'+I('camera')+'Foto de perfil<input type="file" accept="image/*" hidden data-ch="accfoto"></label><button type="button" class="btn btn-ghost btn-sm" data-act="accNoFoto">Remover</button></div>'
   +'<div class="form-grid">'+fieldHTML('Nome *','nome',ACC.nome,{attrs:'maxlength="80"'})+fieldHTML('E-mail *','email',ACC.email,{type:'email'})+fieldHTML('Registro profissional (CRN)','crn',ACC.crn,{attrs:'maxlength="30"'})+'</div>'
   +'<div class="row" style="margin-top:16px"><button class="btn btn-primary" type="submit">'+I('save')+'Salvar perfil</button></div></form>';
  if(tab==='identidade')h+='<form class="card" data-form="ident" novalidate><div class="card-h"><h2>Identidade do aplicativo</h2></div><p class="muted small" style="margin-bottom:14px">O nome aparece no menu, no cabeçalho e na tela de login.</p><div class="form-grid">'+fieldHTML('Nome do aplicativo','appName',P.appName,{attrs:'maxlength="30"'})+'</div><div class="row" style="margin-top:16px"><button class="btn btn-primary" type="submit">'+I('save')+'Salvar</button></div></form>';
  if(tab==='seguranca')h+='<form class="card" data-form="pass" novalidate><div class="card-h"><h2>Alterar senha</h2></div><div class="form-grid">'+fieldHTML('Senha atual','cur','',{type:'password',attrs:'autocomplete="current-password"'})+fieldHTML('Nova senha (mín. 8 caracteres)','nw','',{type:'password',attrs:'autocomplete="new-password"'})+fieldHTML('Confirmar nova senha','nw2','',{type:'password',attrs:'autocomplete="new-password"'})+'</div><div class="row" style="margin-top:16px"><button class="btn btn-primary" type="submit">'+I('key-round')+'Alterar senha</button></div></form>'
   +'<div class="card" style="margin-top:16px"><div class="card-h"><h2>Código de recuperação</h2></div><p class="muted small" style="margin-bottom:12px">Use o código para redefinir a senha caso a esqueça. Gerar um novo invalida o anterior.</p><button class="btn btn-ghost" data-act="newRecovery">'+I('refresh-cw')+'Gerar novo código</button></div>'
   +'<div class="banner warn" style="margin-top:16px">'+I('info')+'<span>A senha protege o acesso a esta tela, mas os dados ficam sem criptografia no navegador. Em computador compartilhado, saia ao terminar e use um servidor com criptografia para dados reais de pacientes.</span></div>';
  if(tab==='interface')h+='<div class="card"><div class="card-h"><h2>Aparência</h2></div><div class="theme-opts">'+[['light','Claro','#F3F5F9'],['dark','Escuro','#0B1322'],['auto','Automático','linear-gradient(90deg,#F3F5F9 50%,#0B1322 50%)']].map(t=>'<button class="theme-opt'+(P.tema===t[0]?' on':'')+'" data-act="setTema" data-v="'+t[0]+'"><span class="sw" style="background:'+t[2]+'"></span>'+t[1]+'</button>').join('')+'</div>'
   +setRow('Carregar imagens externas','Fotos de alimentos e treinos vêm do Unsplash. Desativado, o app usa ilustrações e não faz requisições de imagem.',switchHTML('imgs',P.imgs!==false))+'</div>';
  if(tab==='notificacoes')h+='<div class="card"><div class="card-h"><h2>Notificações</h2></div>'
   +setRow('Lembrete de pesagem','Avisa quando um paciente ativo está sem pesagem.',switchHTML('nPesagem',P.nPesagem))
   +setRow('Dias sem pesagem para avisar','Também define a data da próxima reavaliação no painel.','<input type="number" min="7" max="365" step="1" value="'+P.pesagemDias+'" data-ch="pref" data-k="pesagemDias" aria-label="Dias sem pesagem" style="width:96px">')
   +setRow('Paciente sem plano alimentar','',switchHTML('nPlano',P.nPlano))+setRow('Paciente sem treino registrado há 14 dias','',switchHTML('nTreino',P.nTreino))
   +setRow('Notificações lidas','<span class="num">'+P.notifRead.length+'</span> marcada(s) como lida(s)','<button class="btn btn-ghost btn-sm" data-act="resetNotif">Restaurar</button>')+'</div>';
  if(tab==='unidades')h+='<div class="card"><div class="card-h"><h2>Unidades de medida</h2></div>'
   +setRow('Peso e massa','Os dados são guardados em kg e convertidos na exibição.','<select data-ch="pref" data-k="uw" style="width:110px" aria-label="Unidade de peso"><option value="kg"'+(P.uw==='kg'?' selected':'')+'>Quilos (kg)</option><option value="lb"'+(P.uw==='lb'?' selected':'')+'>Libras (lb)</option></select>')
   +setRow('Altura e circunferências','Os dados são guardados em cm e convertidos na exibição.','<select data-ch="pref" data-k="ul" style="width:130px" aria-label="Unidade de comprimento"><option value="cm"'+(P.ul==='cm'?' selected':'')+'>Centímetros (cm)</option><option value="in"'+(P.ul==='in'?' selected':'')+'>Polegadas (in)</option></select>')+'</div>';
  if(tab==='dados'){
    const kb=Math.round((store.get(KEYS.data)||'').length/1024);
    h+='<div class="card"><div class="card-h"><h2>Backup e dados</h2></div>'
     +setRow('Exportar backup completo','Pacientes, alimentos cadastrados e preferências em um arquivo .json (sem a senha).','<button class="btn btn-ghost" data-act="exportAll">'+I('file-down')+'Exportar</button>')
     +setRow('Importar backup','Substitui os dados atuais pelo conteúdo do arquivo.','<label class="btn btn-ghost" style="cursor:pointer">'+I('file-up')+'Importar<input type="file" accept="application/json,.json" hidden data-ch="importFile"></label>')
     +(hasDemo()?setRow('Dados de demonstração','Remove somente os pacientes fictícios marcados como demonstração.','<button class="btn btn-ghost" data-act="removeDemo">'+I('eraser')+'Remover demonstração</button>'):'')
     +setRow('Espaço usado','<span class="num">'+kb+' KB</span> de cerca de 5.000 KB disponíveis no navegador.','')
     +setRow('Apagar todos os dados','Remove pacientes e alimentos cadastrados, mantendo sua conta.','<button class="btn btn-danger" data-act="wipeData">'+I('trash-2')+'Apagar dados</button>')+'</div>'
     +'<div class="card" style="margin-top:16px"><div class="card-h"><h2>Privacidade e LGPD</h2></div><ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px"><li>Tudo é armazenado somente neste navegador. Nenhum dado de paciente é enviado a servidores.</li><li>Com “Carregar imagens externas” ativado, o navegador busca fotos no Unsplash e as fontes no Google Fonts, o que expõe o endereço IP a esses serviços.</li><li>Registre o consentimento de cada paciente na aba Privacidade da ficha.</li><li>Dados de saúde são sensíveis. Para uso profissional real, prefira um sistema com servidor, criptografia, controle de acesso e backup.</li></ul></div>';
  }
  if(tab==='conta')h+='<div class="card"><div class="card-h"><h2>Conta</h2></div>'+setRow('Conectado como','<span>'+esc(ACC.email)+'</span>','<button class="btn btn-ghost" data-act="logout">'+I('log-out')+'Sair</button>')
   +setRow('Excluir conta e todos os dados','Remove a conta, os pacientes e as preferências deste navegador. Não dá para desfazer.','<button class="btn btn-danger" data-act="delAccount">'+I('trash-2')+'Excluir tudo</button>')+'</div>';
  return h+'</div></div>';
}
ONCH.pref=el=>{
  const k=el.dataset.k;let v;
  if(el.type==='checkbox')v=el.checked;
  else if(el.type==='number'){v=Math.round(num(el.value));if(k==='pesagemDias'&&(v<7||v>365)){toast('Use de 7 a 365 dias','err');el.value=D.prefs[k];return}}
  else v=el.value;
  D.prefs[k]=v;save();applyPrefs();renderBadge();toast('Preferência salva');
  if(['uw','ul','imgs'].includes(k))render(true);
};
ACT.setTema=el=>{D.prefs.tema=el.dataset.v;save();applyPrefs();render(true)};
ACT.resetNotif=()=>{D.prefs.notifRead=[];save();renderBadge();render(true);toast('Notificações restauradas')};
ACT.accNoFoto=()=>{const f=$('[data-form=prof]');f.elements.foto.value='';$('#accPrev').innerHTML=avatarHTML({nome:f.elements.nome.value},'xl')};
ONCH.accfoto=async el=>{const f=$('[data-form=prof]');try{const u=await readImage(el.files[0],256);f.elements.foto.value=u;$('#accPrev').innerHTML=avatarHTML({foto:u},'xl')}catch(e){toast(e.message,'err')}};
FORM.prof=f=>{
  const v=formVals(f);let ok=true;const em=v.email.toLowerCase();
  if(v.nome.length<2)ok=fail(f,'nome','Informe seu nome.');if(!okMail(em))ok=fail(f,'email','Digite um e-mail válido.');if(!ok)return;
  Object.assign(ACC,{nome:v.nome,email:em,crn:v.crn,foto:v.foto});
  if(saveAcc()===false){toast('Não foi possível salvar o perfil','err');return}
  [true,false].forEach(sv=>{if(store.get(KEYS.sess,sv))store.set(KEYS.sess,JSON.stringify({email:em,t:Date.now()}),sv)});renderUser();toast('Perfil salvo');render(true);
};
FORM.ident=f=>{const v=formVals(f);if(v.appName.length<2||v.appName.length>30)return fail(f,'appName','Use de 2 a 30 caracteres.');D.prefs.appName=v.appName;save();applyPrefs();toast('Identidade salva')};
FORM.pass=async f=>{
  const v=formVals(f);let ok=true;
  if(!v.cur)ok=fail(f,'cur','Informe a senha atual.');
  if(v.nw.length<8)ok=fail(f,'nw','A nova senha precisa ter no mínimo 8 caracteres.');
  if(v.nw!==v.nw2)ok=fail(f,'nw2','As senhas não conferem.');
  if(ok&&v.nw===v.cur)ok=fail(f,'nw','A nova senha deve ser diferente da atual.');
  if(!ok)return;
  if(await kdf(v.cur,ACC.salt)!==ACC.hash)return fail(f,'cur','Senha atual incorreta.');
  ACC.salt=hex(rnd(16));ACC.hash=await kdf(v.nw,ACC.salt);saveAcc();f.reset();toast('Senha alterada');
};
ACT.newRecovery=()=>formModal({title:'Novo código de recuperação',form:'recov',submit:'Gerar código',size:'sm',body:'<p class="muted small">Confirme sua senha para gerar um novo código. O anterior deixa de funcionar.</p>'+fieldHTML('Senha atual','cur','',{type:'password',attrs:'autocomplete="current-password"'})});
FORM.recov=async f=>{
  const v=formVals(f);if(!v.cur)return fail(f,'cur','Informe a senha.');
  if(await kdf(v.cur,ACC.salt)!==ACC.hash)return fail(f,'cur','Senha incorreta.');
  const code=genCode();ACC.rsalt=hex(rnd(16));ACC.rhash=await kdf(code.replace(/-/g,''),ACC.rsalt);saveAcc();
  openModal('<div class="modal-h"><h2>Guarde seu novo código</h2></div><div class="modal-b"><p class="muted">Ele aparece uma única vez. Anote em local seguro.</p><div class="code-box">'+code+'</div></div><div class="modal-f"><button class="btn btn-primary" data-act="closeModal">Anotei</button></div>','sm');
};
ACT.exportAll=()=>{
  downloadFile('nutristudio-backup-'+today()+'.json',JSON.stringify({app:'NutriStudio',versao:2,exportadoEm:new Date().toISOString(),prefs:D.prefs,foods:D.foods,patients:D.patients.filter(p=>!p.demo)},null,1),'application/json');toast('Backup exportado');
};
ONCH.importFile=el=>{
  const file=el.files[0];if(!file)return;
  const fr=new FileReader();fr.onerror=()=>toast('Não foi possível ler o arquivo','err');
  fr.onload=()=>{
    let o;try{o=JSON.parse(fr.result)}catch(e){return toast('Arquivo inválido: não é um JSON','err')}
    if(!o||!Array.isArray(o.patients)||o.patients.some(p=>!p||typeof p!=='object'||typeof p.nome!=='string'))return toast('Arquivo inválido: não parece um backup do NutriStudio','err');
    confirmBox({title:'Importar backup?',text:'Os dados atuais serão substituídos por <b>'+o.patients.length+' paciente(s)</b> do arquivo.',ok:'Importar',danger:false,onOk:()=>{
      D.patients=o.patients.map(p=>{const b=Object.assign(newPatient(),p);b.id=String(b.id||uid());['medidas','refeicoes','versoes','treinos','execucoes','obs'].forEach(k=>{if(!Array.isArray(b[k]))b[k]=[]});b.metas=Object.assign(newPatient().metas,b.metas||{});b.consent=b.consent||{ok:false,data:''};if(!STATUS[b.status])b.status='ativo';return b});
      D.foods=Array.isArray(o.foods)?o.foods:[];if(o.prefs&&typeof o.prefs==='object')D.prefs=Object.assign(defaultPrefs(),o.prefs);
      D.sel=(D.patients.find(p=>p.status!=='arquivado')||{}).id||null;D.demoSeeded=true;buildFoods();save();applyPrefs();toast('Backup importado');go('painel');
    }});
  };
  fr.readAsText(file);
};
ACT.removeDemo=()=>confirmBox({title:'Remover dados de demonstração?',text:'Os pacientes fictícios marcados como demonstração serão apagados. Seus pacientes reais não são afetados.',ok:'Remover',onOk:()=>{
  D.patients=D.patients.filter(p=>!p.demo);if(!getP(D.sel))D.sel=(D.patients.find(p=>p.status!=='arquivado')||{}).id||null;save();render(true);toast('Demonstração removida')}});
ACT.wipeData=()=>confirmBox({title:'Apagar todos os dados?',text:'Todos os pacientes e alimentos cadastrados serão apagados deste navegador. Sua conta e preferências permanecem. Considere exportar um backup antes.',ok:'Apagar tudo',onOk:()=>{
  D.patients=[];D.foods=[];D.sel=null;D.demoSeeded=true;buildFoods();save();toast('Dados apagados');go('painel')}});
ACT.delAccount=()=>confirmBox({title:'Excluir conta e todos os dados?',text:'A conta, os pacientes e as preferências serão removidos deste navegador. Não dá para desfazer.',ok:'Excluir tudo',onOk:()=>{
  [KEYS.acc,KEYS.data,KEYS.sess].forEach(k=>store.del(k));history.replaceState(null,'',location.pathname);location.reload()}});

/* ======================= 20. EVENTOS GLOBAIS E INICIALIZAÇÃO ======================= */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;
  const fn=ACT[el.dataset.act];if(fn)fn(el,e);
});
document.addEventListener('submit',e=>{
  const f=e.target.closest('form[data-form]');if(!f)return;e.preventDefault();
  const fn=FORM[f.dataset.form];if(fn)fn(f,e);
});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.in;if(k&&ONIN[k])ONIN[k](e.target,e)});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.ch;if(k&&ONCH[k])ONCH[k](e.target,e)});

let WB=window.innerWidth<700;
window.addEventListener('resize',debounce(()=>{const b=window.innerWidth<700;if(b!==WB){WB=b;if(!$('#app').hidden)render(true)}},250));

function startApp(){
  loadData();
  if(!D.demoSeeded&&!D.patients.length){seedDemo();saveNow()}
  if(D.sel&&!getP(D.sel))D.sel=null;
  if(!D.sel){const f=D.patients.find(p=>p.status!=='arquivado');D.sel=f?f.id:null}
  buildFoods();applyPrefs();renderUser();
  if(!location.hash||location.hash==='#')history.replaceState(null,'',location.pathname+location.search+'#/painel');
  render(false);
}
(function init(){
  loadData();loadAcc();buildFoods();applyPrefs();hydrate();
  let valid=false;
  try{const s=store.get(KEYS.sess,true)||store.get(KEYS.sess,false);valid=!!(s&&ACC&&JSON.parse(s).email===ACC.email)}catch(e){}
  if(valid){$('#auth').hidden=true;$('#app').hidden=false;startApp()}
  else{$('#auth').hidden=false;showAuth(ACC?'formLogin':'formRegister')}
  const b=$('#boot');if(b)b.remove();
})();
})();