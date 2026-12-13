"use strict";
const $=id=>document.getElementById(id), icons={"HouseHeart": [["path", {"d": "M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}], ["path", {"d": "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]], "Heart": [["path", {"d": "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]], "House": [["path", {"d": "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}], ["path", {"d": "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]], "CalendarDays": [["path", {"d": "M8 2v4"}], ["path", {"d": "M16 2v4"}], ["rect", {"width": "18", "height": "18", "x": "3", "y": "4", "rx": "2"}], ["path", {"d": "M3 10h18"}], ["path", {"d": "M8 14h.01"}], ["path", {"d": "M12 14h.01"}], ["path", {"d": "M16 14h.01"}], ["path", {"d": "M8 18h.01"}], ["path", {"d": "M12 18h.01"}], ["path", {"d": "M16 18h.01"}]], "Settings": [["path", {"d": "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}], ["circle", {"cx": "12", "cy": "12", "r": "3"}]], "Maximize": [["path", {"d": "M8 3H5a2 2 0 0 0-2 2v3"}], ["path", {"d": "M21 8V5a2 2 0 0 0-2-2h-3"}], ["path", {"d": "M3 16v3a2 2 0 0 0 2 2h3"}], ["path", {"d": "M16 21h3a2 2 0 0 0 2-2v-3"}]], "Minimize": [["path", {"d": "M8 3v3a2 2 0 0 1-2 2H3"}], ["path", {"d": "M21 8h-3a2 2 0 0 1-2-2V3"}], ["path", {"d": "M3 16h3a2 2 0 0 1 2 2v3"}], ["path", {"d": "M16 21v-3a2 2 0 0 1 2-2h3"}]], "Check": [["path", {"d": "M20 6 9 17l-5-5"}]], "CheckCheck": [["path", {"d": "M18 6 7 17l-5-5"}], ["path", {"d": "m22 10-7.5 7.5L13 16"}]], "ChevronRight": [["path", {"d": "m9 18 6-6-6-6"}]], "ChevronLeft": [["path", {"d": "m15 18-6-6 6-6"}]], "Plus": [["path", {"d": "M5 12h14"}], ["path", {"d": "M12 5v14"}]], "X": [["path", {"d": "M18 6 6 18"}], ["path", {"d": "m6 6 12 12"}]], "Pencil": [["path", {"d": "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}], ["path", {"d": "m15 5 4 4"}]], "Lightbulb": [["path", {"d": "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}], ["path", {"d": "M9 18h6"}], ["path", {"d": "M10 22h4"}]], "Wallet": [["path", {"d": "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}], ["path", {"d": "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]], "ShoppingBasket": [["path", {"d": "m15 11-1 9"}], ["path", {"d": "m19 11-4-7"}], ["path", {"d": "M2 11h20"}], ["path", {"d": "m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"}], ["path", {"d": "M4.5 15.5h15"}], ["path", {"d": "m5 11 4-7"}], ["path", {"d": "m9 11 1 9"}]], "Users": [["path", {"d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}], ["path", {"d": "M16 3.128a4 4 0 0 1 0 7.744"}], ["path", {"d": "M22 21v-2a4 4 0 0 0-3-3.87"}], ["circle", {"cx": "9", "cy": "7", "r": "4"}]], "CreditCard": [["rect", {"width": "20", "height": "14", "x": "2", "y": "5", "rx": "2"}], ["line", {"x1": "2", "x2": "22", "y1": "10", "y2": "10"}]], "Download": [["path", {"d": "M12 15V3"}], ["path", {"d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}], ["path", {"d": "m7 10 5 5 5-5"}]], "Upload": [["path", {"d": "M12 3v12"}], ["path", {"d": "m17 8-5-5-5 5"}], ["path", {"d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]], "Trash2": [["path", {"d": "M10 11v6"}], ["path", {"d": "M14 11v6"}], ["path", {"d": "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}], ["path", {"d": "M3 6h18"}], ["path", {"d": "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]], "Milk": [["path", {"d": "M8 2h8"}], ["path", {"d": "M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2"}], ["path", {"d": "M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0"}]], "Clock3": [["circle", {"cx": "12", "cy": "12", "r": "10"}], ["path", {"d": "M12 6v6h4"}]], "ArrowUpRight": [["path", {"d": "M7 7h10v10"}], ["path", {"d": "M7 17 17 7"}]], "CalendarPlus": [["path", {"d": "M16 19h6"}], ["path", {"d": "M16 2v4"}], ["path", {"d": "M19 16v6"}], ["path", {"d": "M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5"}], ["path", {"d": "M3 10h18"}], ["path", {"d": "M8 2v4"}]], "UserRound": [["circle", {"cx": "12", "cy": "8", "r": "5"}], ["path", {"d": "M20 21a8 8 0 0 0-16 0"}]], "Sparkles": [["path", {"d": "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}], ["path", {"d": "M20 2v4"}], ["path", {"d": "M22 4h-4"}], ["circle", {"cx": "4", "cy": "20", "r": "2"}]], "NotebookPen": [["path", {"d": "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}], ["path", {"d": "M2 6h4"}], ["path", {"d": "M2 10h4"}], ["path", {"d": "M2 14h4"}], ["path", {"d": "M2 18h4"}], ["path", {"d": "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]], "ReceiptText": [["path", {"d": "M13 16H8"}], ["path", {"d": "M14 8H8"}], ["path", {"d": "M16 12H8"}], ["path", {"d": "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]], "ListChecks": [["path", {"d": "M13 5h8"}], ["path", {"d": "M13 12h8"}], ["path", {"d": "M13 19h8"}], ["path", {"d": "m3 17 2 2 4-4"}], ["path", {"d": "m3 7 2 2 4-4"}]], "CirclePlus": [["circle", {"cx": "12", "cy": "12", "r": "10"}], ["path", {"d": "M8 12h8"}], ["path", {"d": "M12 8v8"}]], "Minus": [["path", {"d": "M5 12h14"}]], "RotateCw": [["path", {"d": "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}], ["path", {"d": "M21 3v5h-5"}]], "CircleHelp": [["circle", {"cx": "12", "cy": "12", "r": "10"}], ["path", {"d": "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}], ["path", {"d": "M12 17h.01"}]], "CloudSun": [["path", {"d": "M12 2v2"}], ["path", {"d": "m4.93 4.93 1.41 1.41"}], ["path", {"d": "M20 12h2"}], ["path", {"d": "m19.07 4.93-1.41 1.41"}], ["path", {"d": "M15.947 12.65a4 4 0 0 0-5.925-4.128"}], ["path", {"d": "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]], "Sun": [["circle", {"cx": "12", "cy": "12", "r": "4"}], ["path", {"d": "M12 2v2"}], ["path", {"d": "M12 20v2"}], ["path", {"d": "m4.93 4.93 1.41 1.41"}], ["path", {"d": "m17.66 17.66 1.41 1.41"}], ["path", {"d": "M2 12h2"}], ["path", {"d": "M20 12h2"}], ["path", {"d": "m6.34 17.66-1.41 1.41"}], ["path", {"d": "m19.07 4.93-1.41 1.41"}]], "Moon": [["path", {"d": "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]], "Monitor": [["rect", {"width": "20", "height": "14", "x": "2", "y": "3", "rx": "2"}], ["line", {"x1": "8", "x2": "16", "y1": "21", "y2": "21"}], ["line", {"x1": "12", "x2": "12", "y1": "17", "y2": "21"}]], "LayoutDashboard": [["rect", {"width": "7", "height": "9", "x": "3", "y": "3", "rx": "1"}], ["rect", {"width": "7", "height": "5", "x": "14", "y": "3", "rx": "1"}], ["rect", {"width": "7", "height": "9", "x": "14", "y": "12", "rx": "1"}], ["rect", {"width": "7", "height": "5", "x": "3", "y": "16", "rx": "1"}]], "GripVertical": [["circle", {"cx": "9", "cy": "12", "r": "1"}], ["circle", {"cx": "9", "cy": "5", "r": "1"}], ["circle", {"cx": "9", "cy": "19", "r": "1"}], ["circle", {"cx": "15", "cy": "12", "r": "1"}], ["circle", {"cx": "15", "cy": "5", "r": "1"}], ["circle", {"cx": "15", "cy": "19", "r": "1"}]], "ArrowLeft": [["path", {"d": "m12 19-7-7 7-7"}], ["path", {"d": "M19 12H5"}]], "ArrowRight": [["path", {"d": "M5 12h14"}], ["path", {"d": "m12 5 7 7-7 7"}]], "ArrowUp": [["path", {"d": "m5 12 7-7 7 7"}], ["path", {"d": "M12 19V5"}]], "ArrowDown": [["path", {"d": "M12 5v14"}], ["path", {"d": "m19 12-7 7-7-7"}]], "Image": [["rect", {"width": "18", "height": "18", "x": "3", "y": "3", "rx": "2", "ry": "2"}], ["circle", {"cx": "9", "cy": "9", "r": "2"}], ["path", {"d": "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]], "Images": [["path", {"d": "m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"}], ["path", {"d": "M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"}], ["circle", {"cx": "13", "cy": "7", "r": "1", "fill": "currentColor"}], ["rect", {"x": "8", "y": "2", "width": "14", "height": "14", "rx": "2"}]], "CloudRain": [["path", {"d": "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}], ["path", {"d": "M16 14v6"}], ["path", {"d": "M8 14v6"}], ["path", {"d": "M12 16v6"}]], "CloudSnow": [["path", {"d": "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}], ["path", {"d": "M8 15h.01"}], ["path", {"d": "M8 19h.01"}], ["path", {"d": "M12 17h.01"}], ["path", {"d": "M12 21h.01"}], ["path", {"d": "M16 15h.01"}], ["path", {"d": "M16 19h.01"}]], "Cloud": [["path", {"d": "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]], "CloudFog": [["path", {"d": "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}], ["path", {"d": "M16 17H7"}], ["path", {"d": "M17 21H9"}]], "CloudLightning": [["path", {"d": "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}], ["path", {"d": "m13 12-3 5h4l-3 5"}]], "EyeOff": [["path", {"d": "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}], ["path", {"d": "M14.084 14.158a3 3 0 0 1-4.242-4.242"}], ["path", {"d": "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}], ["path", {"d": "m2 2 20 20"}]], "Eye": [["path", {"d": "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}], ["circle", {"cx": "12", "cy": "12", "r": "3"}]], "PanelTop": [["rect", {"width": "18", "height": "18", "x": "3", "y": "3", "rx": "2"}], ["path", {"d": "M3 9h18"}]], "Expand": [["path", {"d": "m15 15 6 6"}], ["path", {"d": "m15 9 6-6"}], ["path", {"d": "M21 16v5h-5"}], ["path", {"d": "M21 8V3h-5"}], ["path", {"d": "M3 16v5h5"}], ["path", {"d": "m3 21 6-6"}], ["path", {"d": "M3 8V3h5"}], ["path", {"d": "M9 9 3 3"}]], "Minimize2": [["path", {"d": "m14 10 7-7"}], ["path", {"d": "M20 10h-6V4"}], ["path", {"d": "m3 21 7-7"}], ["path", {"d": "M4 14h6v6"}]], "Maximize2": [["path", {"d": "M15 3h6v6"}], ["path", {"d": "m21 3-7 7"}], ["path", {"d": "m3 21 7-7"}], ["path", {"d": "M9 21H3v-6"}]], "ArrowDownRight": [["path", {"d": "m7 7 10 10"}], ["path", {"d": "M17 7v10H7"}]], "ChartColumn": [["path", {"d": "M3 3v16a2 2 0 0 0 2 2h16"}], ["path", {"d": "M18 17V9"}], ["path", {"d": "M13 17V5"}], ["path", {"d": "M8 17v-3"}]], "CalendarCheck": [["path", {"d": "M8 2v4"}], ["path", {"d": "M16 2v4"}], ["rect", {"width": "18", "height": "18", "x": "3", "y": "4", "rx": "2"}], ["path", {"d": "M3 10h18"}], ["path", {"d": "m9 16 2 2 4-4"}]], "SlidersHorizontal": [["path", {"d": "M10 5H3"}], ["path", {"d": "M12 19H3"}], ["path", {"d": "M14 3v4"}], ["path", {"d": "M16 17v4"}], ["path", {"d": "M21 12h-9"}], ["path", {"d": "M21 19h-5"}], ["path", {"d": "M21 5h-7"}], ["path", {"d": "M8 10v4"}], ["path", {"d": "M8 12H3"}]], "PanelsTopLeft": [["rect", {"width": "18", "height": "18", "x": "3", "y": "3", "rx": "2"}], ["path", {"d": "M3 9h18"}], ["path", {"d": "M9 21V9"}]], "Play": [["path", {"d": "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]], "Pause": [["rect", {"x": "14", "y": "3", "width": "5", "height": "18", "rx": "1"}], ["rect", {"x": "5", "y": "3", "width": "5", "height": "18", "rx": "1"}]], "Settings2": [["path", {"d": "M14 17H5"}], ["path", {"d": "M19 7h-9"}], ["circle", {"cx": "17", "cy": "17", "r": "3"}], ["circle", {"cx": "7", "cy": "7", "r": "3"}]], "Camera": [["path", {"d": "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}], ["circle", {"cx": "12", "cy": "13", "r": "3"}]], "MapPin": [["path", {"d": "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}], ["circle", {"cx": "12", "cy": "10", "r": "3"}]]};
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const ic=n=>n?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+icons[n].map(([t,a])=>'<'+t+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>':'';
const btn=(a,t,c='',i='',tip='')=>'<button type="button" class="'+c+'" data-a="'+a+'" '+(tip?'title="'+esc(tip)+'" aria-label="'+esc(tip)+'"':'')+'>'+ic(i)+t+'</button>';
const ib=(a,i,t)=>btn(a,'','icon',i,t),plus=k=>ib('new:'+k,'Plus','Добавить');
const pad=n=>String(n).padStart(2,'0'),iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-'),at=s=>new Date(s+'T12:00:00'),today=()=>iso(new Date());
function shift(s,n){let d=at(s);d.setDate(d.getDate()+n);return iso(d)}
function nextMonth(s,n){let d=at(s);d.setDate(1);d.setMonth(d.getMonth()+n);return iso(d)}
const first=s=>s.slice(0,7)+'-01',delta=(a,b)=>Math.round((at(a)-at(b))/864e5);
const fmt=(s,opt={day:'numeric',month:'long'})=>at(s).toLocaleDateString('ru-RU',opt),cap=s=>s[0].toUpperCase()+s.slice(1);
const month=s=>cap(fmt(s,{month:'long',year:'numeric'}).replace(' г.','')), rub=n=>(n/100).toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
const cats=['Квартира','ЖКХ','Продукты','Подписки','Транспорт','Дети','Здоровье','Другое'],colors=['#00958c','#ff9c43','#a58af0','#4877c5','#dc7490','#e3ba38','#74ae7b','#8194ab'],pale=['#c7ece6','#ffe1c9','#e3d9fc','#d2e7fb','#f8ceda','#faeebb'];
const banks=['ПСБ','СберБанк','Ozon Банк','ВТБ','Другой банк','Наличные'];
const types={income:['Доход','CirclePlus'],bill:['Ежемесячный платёж','CalendarDays'],task:['План','CalendarDays'],cost:['Расход','Wallet'],sub:['Подписка','CreditCard'],idea:['Идея','Lightbulb'],buy:['Покупка','ShoppingBasket'],person:['Член семьи','UserRound']};
const pages={home:['Главная','House'],task:['Календарь','CalendarDays'],cost:['Финансы','Wallet'],person:['Семья','Users'],buy:['Покупки','ShoppingBasket'],idea:['Идеи','Lightbulb']};
const uid=()=>crypto.randomUUID(),blank=()=>({version:1,items:[]});
function sample(){
 let data=blank(),d=today();
 function push(k,title,other={}){let id=uid();data.items.push({id,k,title,...other});return id}
 push('income','Зарплата',{cents:17000000,date:d,bank:'ПСБ'});
 push('bill','Интернет',{cents:80000,day:25,cat:'Другое',date:first(d)});
 for(let i=1;i<=5;i++){
 let date=nextMonth(d,-i);
 push('income','Доход за месяц',{date,cents:[0,162000,175000,150000,155000,161000][i]*100,bank:'ПСБ'});
 for(let [j,n] of [65000,5500+i*300,21000+i*1500,3000+i*900].entries())push('cost',cats[j],{cat:cats[j],date,cents:n*100})
 }
 let ids=['Иван','Мама','Дочка'].map(t=>push('person',t));
 ['Каток с дочкой','Забрать заказ','Купить продукты','Семейное кино','Записаться в бассейн','Заказать подарки'].forEach((t,i)=>push('task',t,{date:shift(d,[0,0,0,0,1,3][i]),time:['11:00','14:00','16:30','19:00','10:00','18:00'][i],person:[ids[2],ids[0],ids[1],'',ids[2],ids[0]][i],done:false}));
 [65000,7500,20000].forEach((n,i)=>push('cost',cats[i],{cents:n*100,date:d,cat:cats[i]}));
 ['ChatGPT','Яндекс Плюс','Иви'].forEach((t,i)=>push('sub',t,{date:shift(d,[2,6,18][i]),cents:[200000,44900,39900][i]}));
 push('idea','Сделать фотокнигу за год',{person:''});
 ['Молоко, 2 л','Бананы','Яйца'].forEach(t=>push('buy',t,{done:false,person:''}));
 return data
}
function validate(obj){
 let str=(s,n)=>typeof s==='string'&&s.length<=n,ids=new Set();
 if(!obj||obj.version!==1||!Array.isArray(obj.items))throw Error();
 for(let x of obj.items){
 if(!x||!str(x.k,10)||!Object.hasOwn(types,x.k)||!str(x.id,36)||!/^[-a-f0-9]{36}$/.test(x.id)||ids.has(x.id)||!str(x.title,x.k==='idea'?2000:100)||!x.title.trim())throw Error();
 ids.add(x.id);
 if(['task','cost','sub','income','bill'].includes(x.k)&&(!str(x.date,10)||!/^\d{4}-\d\d-\d\d$/.test(x.date)||iso(at(x.date))!==x.date||x.date<'1900-01-01'||x.date>'2200-12-31'))throw Error();
 if(['cost','sub','income','bill'].includes(x.k)&&(!Number.isSafeInteger(x.cents)||x.cents<=0||x.cents>99999999999))throw Error();
 if(['cost','bill'].includes(x.k)&&!cats.includes(x.cat))throw Error();
 if(x.k==='bill'&&(!Number.isInteger(x.day)||x.day<1||x.day>31))throw Error();
 if(x.bank!==undefined&&!banks.includes(x.bank))throw Error();
 if(x.skip!==undefined&&typeof x.skip!=='boolean')throw Error();
 if(x.sig!==undefined&&!str(x.sig,400))throw Error();
 if(x.bill!==undefined&&!str(x.bill,36))throw Error();
 if(x.k==='task'&&(!str(x.time,5)||!/^($|([01]\d|2[0-3]):[0-5]\d)$/.test(x.time)))throw Error();
 if(['buy','task'].includes(x.k)&&typeof x.done!=='boolean')throw Error();
 }
 const people=new Set(obj.items.filter(x=>x.k==='person').map(x=>x.id));
 for(let x of obj.items)if(x.person!==undefined&&x.person!==''&&!people.has(x.person))throw Error();
 return obj
}
const base='nash-dom-v1-',dialog=$('dlg');
let demo=true,data,page='home',cursor=today(),period=first(today()),view=0,filter='',lastDay=today(),msgTimer,rev=null,blocked=false;
function flash(t){$('toast').textContent=t;clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('toast').textContent='',3200)}
const key=()=>base+(demo?'demo':'family');
function warning(t){$('warn').hidden=false;$('warn').textContent=t}
function load(){
 try{demo=localStorage.getItem(base+'mode')!=='family';rev=localStorage.getItem(key());data=rev===null?(demo?sample():blank()):validate(JSON.parse(rev));if(!rev){rev=JSON.stringify(data);localStorage.setItem(key(),rev)}}
 catch{blocked=true;data=data||blank();warning('Хранилище недоступно или повреждено. Изменения останутся в памяти вкладки. Скачайте копию перед закрытием.')}
}
async function commit(items,message,receipt){
 let obj=validate({version:1,items}),raw=JSON.stringify(obj);
 if(shared)return saveRemote(obj,message,receipt);
 if(!blocked)try{
 if(localStorage.getItem(key())!==rev){alert('Данные изменились в другой вкладке. Обновите страницу перед продолжением.');return}
 localStorage.setItem(key(),raw);rev=raw
 }catch{blocked=true;warning('Не удалось записать изменения. Скачайте копию до закрытия страницы.')}
 data=obj;dialog.close();render();flash(blocked?'Изменено только в этой вкладке':message)
}
const all=k=>data.items.filter(x=>x.k===k),find=id=>data.items.find(x=>x.id===id),owner=x=>find(x.person)?.title||'Вся семья',pi=x=>all('person').findIndex(p=>p.id===x.person)+1;
const avatar=p=>'<span class="avatar" style="background:'+pale[(all('person').indexOf(p)+1)%6]+'">'+esc(Array.from(p.title)[0].toUpperCase())+'</span>';
const empty=(msg,k)=>'<div class="empty">'+esc(msg)+(k?'<br>'+btn('new:'+k,'Добавить','soft','Plus'):'')+'</div>';
const title=(t,p,extra='',i='')=>'<div class="heading">'+btn('go:'+p,'<h2>'+ic(i)+t+'</h2>')+extra+'</div>';
const tabs=()=>'<div class="tabs">'+['День','Неделя','Месяц'].map((t,i)=>btn('view:'+i,t,view===i?'active':'')).join('')+'</div>';
function span(){
 let start=view===0?cursor:view===1?shift(cursor,-((at(cursor).getDay()+6)%7)):first(cursor);
 return [start,view===0?start:view===1?shift(start,6):shift(nextMonth(start,1),-1)]
}
function plans(){
 let [a,b]=span();return all('task').filter(x=>x.date>=a&&x.date<=b&&(!filter||x.person===filter||!x.person)).sort((x,y)=>(x.date+x.time).localeCompare(y.date+y.time))
}
function row(x,compact=false){
 let task=x.k==='task';
 return '<div class="row '+(x.done?'done':'')+'">'+(task?'<i class="bar" style="background:'+colors[pi(x)%8]+'"></i><time>'+esc(x.time||'Весь день')+'</time>':'')+btn('edit:'+x.id,'<span class="'+(compact?'ellipsis':'')+'">'+esc(x.title)+(!compact&&x.person?'<br><small>'+esc(owner(x))+'</small>':'')+'</span>','grow')+btn('toggle:'+x.id,'<span>'+(x.done?ic('Check'):'')+'</span>','check','',(x.done?'Вернуть: ':'Отметить: ')+x.title)+'</div>'
}
function agenda(compact=false){
 let list=plans();if(!list.length)return empty('Пока нет планов', 'task');
 let s='',prev='';
 for(let x of compact?list.slice(0,4):list){
 if(view&&prev!==x.date)s+='<h3>'+cap(fmt(x.date,{weekday:'short',day:'numeric',month:'long'}))+'</h3>';
 s+=row(x,compact);prev=x.date
 }
 return '<div>'+s+'</div>'+(compact&&list.length>4?btn('go:task','Ещё '+(list.length-4)+' →','soft'):'')
}
const costs=m=>all('cost').filter(x=>!x.skip&&first(x.date)===m).sort((a,b)=>b.date.localeCompare(a.date));
function summary(m,short=false){
 let list=costs(m),sum=list.reduce((n,x)=>n+x.cents,0),cat=cats.map((name,i)=>({name,color:colors[i],n:list.filter(x=>x.cat===name).reduce((a,x)=>a+x.cents,0)})).filter(x=>x.n);
 if(!sum)return empty('Расходов пока нет','cost');
 return '<div class="amount">'+rub(sum)+'</div><div class="track">'+cat.map(c=>'<div style="background:'+c.color+';width:'+c.n/sum*100+'%"></div>').join('')+'</div><div>'+cat.slice(0,short?3:cat.length).map(c=>'<div class="legend"><i class="dot" style="background:'+c.color+'"></i>'+c.name+'<b class="spacer"></b><b>'+rub(c.n)+'</b></div>').join('')+'</div>'+(short&&cat.length>3?btn('go:cost','Все категории →'):'')
}
function subscriptions(short=false){
 let list=all('sub').sort((a,b)=>a.date.localeCompare(b.date));
 if(!list.length)return empty('Нет подписок','sub');
 return '<div>'+list.slice(0,short?3:list.length).map((x,i)=>{
 let n=delta(x.date,today()),t=n<0?'Истекла':n===0?'Сегодня':n+' '+({one:'день',few:'дня',many:'дней'}[new Intl.PluralRules('ru').select(n)]||'дней');
 let color=n<=3?'#ffd4d0':n<=7?'#ffe5bc':'#cef1df';
 return '<div class="row"><span class="mark" style="background:'+['#168374','linear-gradient(135deg,#fd7242,#c541dd,#4b73fc)','#e73b65','#475b99'][i%4]+'">'+esc(Array.from(x.title)[0].toUpperCase())+'</span>'+btn('edit:'+x.id,'<span class="'+(short?'ellipsis':'')+'"><b>'+esc(x.title)+'</b>'+(!short?'<br><small>'+rub(x.cents)+' · '+fmt(x.date,{day:'numeric',month:'short',year:'numeric'})+'</small>':'')+'</span>','grow')+'<span class="tag" style="background:'+color+'">'+t+'</span></div>'
 }).join('')+'</div>'+(short&&list.length>3?btn('go:cost','Все подписки →','soft'):'')
}
function shops(){
 return '<div class="stores">'+[['Магнит','М','#ed3039','#ffe6e6','magnit.ru'],['Пятёрочка','5','#db2530','#dff3e7','5ka.ru'],['Яндекс Доставка','Я','#ffd328','#fff0ca','dostavka.yandex.ru'],['Ozon','O','#1461ef','#e1eaff','www.ozon.ru']].map(([n,l,c,b,url])=>'<a href="https://'+url+'/" target="_blank" rel="noopener noreferrer" style="background:'+b+'"><span class="mark" style="background:'+c+(l==='Я'?';color:#222':'')+'">'+l+'</span>'+n+'</a>').join('')+'</div>'
}
const toolbar=(t,more='')=>'<div class="toolbar"><h1>'+t+'</h1><div class="spacer"></div>'+more+'</div>';
const add=(k,t)=>btn('new:'+k,t,'primary','Plus');
function picker(k,t){return '<div class="flex">'+ib(k+':-1','ChevronLeft','Назад')+'<b>'+t+'</b>'+ib(k+':1','ChevronRight','Вперёд')+'</div>'}
let ledger='all',inbox=[];
const sumOf=a=>a.reduce((n,x)=>n+x.cents,0);
function totals(m){
 let rows=data.items.filter(x=>['income','cost'].includes(x.k)&&first(x.date)===m).sort((a,b)=>b.date.localeCompare(a.date));
 let expenses=rows.filter(x=>!x.skip&&x.k==='cost'),inc=sumOf(rows.filter(x=>!x.skip&&x.k==='income')),out=sumOf(expenses);
 let bills=all('bill').filter(x=>x.date<=m).sort((a,b)=>a.day-b.day),unpaid=bills.filter(b=>!expenses.some(x=>x.bill===b.id));
 return {rows,inc,out,bills,unpaid,left:inc-out}
}
const due=b=>period.slice(0,8)+pad(Math.min(b.day,Number(shift(nextMonth(period,1),-1).slice(-2))));
const stat=(t,n,c='')=>'<div class="stat '+c+'"><small>'+t+'</small><strong>'+rub(n)+'</strong></div>';
function dashboard(){
 let {inc,out,left,unpaid}=totals(first(today()));
 return '<div class="cash"><small>Доходы за вычетом расходов</small><div class="amount '+(left<0?'red':'green')+'">'+rub(left)+'</div></div><div class="mini">'+stat('Доходы',inc,'green')+stat('Расходы',out)+'</div><div class="track"><div style="background:#00978b;width:'+Math.min(100,out/Math.max(1,inc)*100)+'%"></div></div>'+btn('go:cost',unpaid.length?'К оплате · '+rub(sumOf(unpaid))+' →':'Открыть финансы →','soft')
}
function finance(){
 let {inc,out,left,rows,bills,unpaid}=totals(period);
 let list=rows.filter(x=>ledger==='skip'?x.skip:!x.skip&&(ledger==='all'||ledger===x.k));
 let pending=inbox.length?'<section class="card"><h3>Новые выписки</h3>'+inbox.map((f,i)=>btn('inbox:'+i,esc(f.name),'soft','ReceiptText')).join('')+'</section>':'';
 let bar=toolbar('Общий бюджет',picker('month',month(period))+btn('notices','СМС / push','soft','ReceiptText')+btn('bank','Выписка','soft','Upload')+btn('new:income','Доход','soft','Plus')+add('cost','Расход'));
 let metrics='<div class="metrics">'+stat('Доходы',inc,'green')+stat('Расходы',out)+stat('Итог месяца',left,left<0?'red':'green')+stat('После плановых платежей',left-sumOf(unpaid),'forecast')+'</div>';
 let heading='<div class="heading"><h2>Операции</h2><small>'+list.length+' за месяц</small></div>';
 let controls='<div class="tabs wrap">'+[['all','Все'],['income','Доходы'],['cost','Расходы'],['skip','Переводы']].map(([v,n])=>btn('ledger:'+v,n,v===ledger?'active':'')).join('')+'</div>';
 let tx=list.map(x=>'<div class="row"><i class="dot" style="background:'+(x.skip?'#aaa':x.k==='income'?'#00958c':colors[cats.indexOf(x.cat)])+'"></i>'+btn((x.skip?'unskip:':'edit:')+x.id,'<span>'+esc(x.title)+'<br><small>'+[fmt(x.date),x.bank,x.via==='notice'?'СМС / push':'',x.skip?'Вернуть в расчёт':x.k==='cost'?x.cat:'Доход'].filter(Boolean).map(esc).join(' · ')+'</small></span>','grow')+'<b class="'+(x.skip?'muted':x.k==='income'?'green':'')+'">'+(x.k==='income'?'+':'−')+rub(x.cents)+'</b></div>').join('');
 let schedule=bills.map(b=>'<div class="row">'+btn('edit:'+b.id,'<span>'+esc(b.title)+'<br><small>'+fmt(due(b))+' · '+rub(b.cents)+'</small></span>','grow')+(unpaid.includes(b)?btn('pay:'+b.id,'В расходы','soft'):'<b class="green">Учтено</b>')+'</div>').join('');
 return bar+metrics+'<div class="duo"><div class="stack">'+pending+charts()+'<section class="card">'+heading+controls+'<div>'+(tx||empty('Нет операций за этот месяц'))+'</div></section><section class="card"><h2>Расходы по категориям</h2>'+summary(period)+'</section></div><div class="stack"><section class="card"><div class="heading"><h2>Ежемесячные платежи</h2>'+plus('bill')+'</div><p class="hint">План с выбранного месяца. После оплаты нажмите «В расходы» или привяжите уже внесённый расход. Подписки учитываются в прогнозе, только если добавлены сюда.</p>'+(schedule||btn('new:bill','Запланировать платёж','soft','CalendarPlus'))+'</section><section class="card"><div class="heading"><h2>Подписки</h2>'+plus('sub')+'</div><p class="hint">Сроки рассчитаны на сегодня. Списания заносите в расходы один раз.</p>'+subscriptions()+'</section></div></div>'
}
function readCSV(text){
 let firstLine=text.split(/\r?\n/).find(s=>/дата|date/i.test(s))||'';
 let delim=[';','\t',','].sort((a,b)=>firstLine.split(b).length-firstLine.split(a).length)[0];
 let rows=[],r=[],t='',quoted=false;
 for(let i=0;i<text.length;i++){
  let c=text[i];
  if(c==='"'){if(quoted&&text[i+1]==='"'){t+='"';i++}else quoted=!quoted}
  else if(c===delim&&!quoted){r.push(t.trim());t=''}
  else if(c==='\n'&&!quoted){r.push(t.trim());if(r.some(Boolean))rows.push(r);r=[];t=''}
  else t+=c
 }
 if(quoted)throw Error('Незакрытые кавычки в CSV');
 r.push(t.trim());if(r.some(Boolean))rows.push(r);
 return rows
}
function parseAmount(s){
 let v=s.replace(/[\s\u00a0₽]/g,'').replace(/(руб\.?|rub|rur)$/i,'').replace('−','-').replace(',','.');
 if(!/^[+\-]?\d{1,9}(\.\d{1,2})?$/.test(v))return NaN;
 return Math.round(Number(v)*100)
}
function parseDay(v){
 let m=v.match(/^(\d\d?)[.\/](\d\d?)[.\/](\d{4})(?:\s|$)/);
 let date=m?m[3]+'-'+pad(+m[2])+'-'+pad(+m[1]):v.match(/^\d{4}-\d\d-\d\d(?=T|\s|$)/)?.[0];
 return date&&date>='1900-01-01'&&date<='2200-12-31'&&iso(at(date))===date?date:null
}
function guess(t){
 return [[/аренд|квартплат/i,0],[/жкх|коммунал|мособлеирц/i,1],[/магнит|пят[её]роч|продукт|перекр[её]ст|супермаркет|вкусвилл|ашан/i,2],[/подписк|яндекс плюс|chatgpt/i,3],[/метро|такси|азс|бензин|транспорт/i,4],[/детск|садик/i,5],[/аптек|медиц|клиник/i,6]].find(([re])=>re.test(t))?.[1]??7
}
function parseRows(rows,bank,alias){
 let pos=rows.findIndex(r=>r.some(h=>/^(дата|date)/i.test(h.trim()))&&r.some(h=>/сумма|расход|списан|дебет|amount|кредит/i.test(h)));
 if(pos<0)throw Error('Не вижу заголовки таблицы. Сверьтесь с примером CSV.');
 let h=rows[pos].map(c=>c.toLowerCase().replace(/ё/g,'е').trim()),idx=re=>h.findIndex(x=>re.test(x));
 let di=idx(/^(дата операции|дата и время операции|дата транзакции|date$)/);if(di<0)di=idx(/^дата/);
 let desc=idx(/описание|назначение|description|получатель|место совершения|наименование операции|^операция$/);
 let amt=idx(/^сумма (платежа|в валюте счета)/);if(amt<0)amt=idx(/^(сумма$|сумма операции|сумма,|сумма \(|amount)/);
 let debit=idx(/^(расход|списан|дебет|сумма списан|debit)/),credit=idx(/^(доход|приход|зачисл|кредит|поступлен|сумма зачисл|credit)/);
 let currency=idx(/^(валюта платежа|валюта счета)/);if(currency<0)currency=idx(/^(валюта|currency)/);
 let status=idx(/статус|status/),kind=idx(/тип операции|вид операции|направление/),cat=idx(/категори/);
 if(desc<0||amt<0&&(debit<0||credit<0))throw Error('Нужны описание и сумма со знаком либо две колонки «Расход» и «Приход».');
 let known=new Set(data.items.map(x=>x.sig).filter(Boolean)),found=[],bad=[],seen=new Set();
 for(let [i,r] of rows.slice(pos+1).entries()){
 let get=n=>(r[n]||'').trim(),date=parseDay(get(di)),title=get(desc).replace(/(?:\d[ -]?){12,19}/g,'••••').slice(0,100);
 let value=parseAmount(get(amt)),flow=get(kind);
 if(credit>=0&&debit>=0){
 let d=get(debit)?parseAmount(get(debit)):0,c=get(credit)?parseAmount(get(credit)):0;
 value=Number.isFinite(d+c)&&!!d!==!!c?Math.abs(c)-Math.abs(d):NaN
 }else if(/расход|списан|дебет/i.test(flow))value=-Math.abs(value);
 else if(/доход|зачислен|приход/i.test(flow))value=Math.abs(value);
 let cur=get(currency),state=get(status);
 if(!date||!title||!value||cur&&!/^(rub|rur|643|руб\.?|₽)$/i.test(cur)||state&&!/^(проведен[ао]?|выполнен[ао]?|исполнен[ао]?|успешн[ао]?|ok|success|завершен[ао]?|оплачено)$/i.test(state.replace(/ё/gi,'е'))){
 bad.push(pos+i+2);continue
 }
 let k=value<0?'cost':'income',cents=Math.abs(value);
 let sig=[bank,alias,get(di).slice(0,30),value,title].join('|').toLowerCase();
 let dup=known.has(sig)||seen.has(sig),transfer=/перевод|между своими|сбп/i.test(flow+' '+get(cat)+' '+title);
 let similar=data.items.some(y=>!y.sig&&(y.k===k||y.via==='notice')&&y.date===date&&y.cents===cents);
 let reason=dup?'Возможный дубль':transfer?'Проверьте перевод':similar?'Похожая запись в бюджете':'';
 let obj={id:uid(),title,k,cents,date,bank,sig};
 if(k==='cost')obj.cat=cats[guess(get(cat)+' '+title)];
 found.push({obj,reason,yes:!reason});seen.add(sig)
 }
 return {found,bad}
}
function example(){
 let a=document.createElement('a');a.download='example.csv';
 a.href=URL.createObjectURL(new Blob(['\ufeffДата;Описание;Сумма;Валюта\r\n'+today()+';Зарплата;70000;RUB\r\n'+today()+';Магнит;-1530,45;RUB\r\n'+today()+';Перевод между своими счетами;-2000;RUB\r\n'],{type:'text/csv'}));
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
let batch=null;
function bankDialog(source=null){
 let text=source?'Найдена выписка · '+esc(source.name):'Выберите выгрузку операций в рублях. Плюс означает доход, минус — расход. Перед сохранением проверьте суммы и направления.';
 let formats=shared?'CSV, XLSX':'CSV';
 modal('Импорт выписки','<form><p class="hint">'+text+'</p>'+select('Банк','bank',source?.bank||banks[0],banks.slice(0,-1).map(b=>[b,b]))+input('Метка счёта для проверки дублей','alias','','maxlength="30" placeholder="Например, Основной. Без номера карты"')+(source?'':'<label>Выписка · '+formats+'<input type="file" name="upload" accept=".csv,.txt'+(shared?',.xlsx':'')+'" required></label>')+'<p class="hint">Заголовки — Дата, Описание, Сумма или Расход и Приход. Для одного счёта используйте одну и ту же метку.</p><div id="issue" class="red"></div><div class="flex wrap">'+btn('sample','Пример CSV','soft','Download')+'<button class="primary">Проверить</button></div></form>');
 const form=dialog.querySelector('form');
 form.onsubmit=async ev=>{
 ev.preventDefault();let fd=new FormData(form),bank=fd.get('bank'),alias=fd.get('alias').trim();
 try{
 let file=fd.get('upload'),rows;
 if(/\d{6}/.test(alias))throw Error('Укажите короткое имя без номера счёта.');
 if(source)rows=source.rows;
 else{
 if(file.size>5000000)throw Error('Максимальный размер файла — 5 МБ.');
 if(/\.xlsx$/i.test(file.name)&&shared)rows=(await api('/xlsx','POST',file)).rows;
 else{
 let bytes=await file.arrayBuffer(),text;
 try{text=new TextDecoder('utf-8',{fatal:true}).decode(bytes)}catch{text=new TextDecoder('windows-1251').decode(bytes)}
 rows=readCSV(text)
 }}
 if(!dialog.open||!form.isConnected)return;
 if(rows.length>5000)throw Error('Разделите выписку на файлы до 5000 строк.');
 let result=parseRows(rows,bank,alias);
 if(!result.found.length)throw Error('Нет подходящих рублёвых операций. Проверьте даты, формат и знаки сумм.');
 batch={...result,source,bank};review()
 }catch(err){if($('issue'))$('issue').textContent=err.message}
 }
}
function review(){
 let {found,bad,bank}=batch;
 let opts=(a,v)=>a.map((s,i)=>'<option value="'+i+'" '+(v===s?'selected':'')+'>'+s+'</option>').join('');
 let body=found.map(({obj:x,reason,yes},i)=>'<div class="imp '+(reason?'risk':'')+'" data-index="'+i+'"><label><input type="checkbox" '+(yes?'checked':'')+'>'+x.date.slice(5).split('-').reverse().join('.')+'</label><span>'+esc(x.title)+(reason?'<br><small>'+reason+'</small>':'')+'</span><b>'+rub(x.cents)+'</b><select aria-label="Направление">'+opts(['Расход','Доход','Перевод'],x.k==='income'?'Доход':'Расход')+'</select><select aria-label="Категория" '+(x.k==='income'?'disabled':'')+'>'+opts(cats,x.cat||'Другое')+'</select></div>').join('');
 modal('Операции · '+bank,'<div class="column"><p class="hint">Сверьте направления с выпиской. Подозрительные совпадения и переводы сняты с выбора. Для внутреннего перевода выберите «Перевод» и поставьте галочку. Он не изменит бюджет.'+(bad.length?' Пропущено строк из-за формата, валюты или статуса — '+bad.length+' (№ '+bad.slice(0,12).join(', ')+').':'')+'</p><div class="review">'+body+'</div><div class="flex wrap"><b id="count" class="spacer"></b><button id="submitBatch" class="primary">Сохранить</button></div></div>');
 dialog.classList.add('wideDialog');
 const selected=()=>found.filter(x=>x.yes).map(x=>x.obj);
 function count(){
 let rows=selected();$('count').textContent='Выбрано '+rows.length+' из '+found.length+' · доходы '+rub(sumOf(rows.filter(x=>!x.skip&&x.k==='income')))+' · расходы '+rub(sumOf(rows.filter(x=>!x.skip&&x.k==='cost')));
 $('submitBatch').disabled=!rows.length&&!batch.source;
 $('submitBatch').textContent=rows.length?'Сохранить':'Пропустить файл'
 }
 dialog.querySelector('.review').onchange=e=>{
 let row=e.target.closest('.imp'),x=found[+row.dataset.index], [direction,category]=row.querySelectorAll('select');
 x.yes=row.querySelector('input').checked;
 x.obj.skip=direction.value==='2';if(!x.obj.skip)x.obj.k=direction.value==='1'?'income':'cost';
 category.disabled=x.obj.skip||x.obj.k==='income';
 if(x.obj.k==='cost')x.obj.cat=cats[+category.value];else delete x.obj.cat;
 count()
 };
 $('submitBatch').onclick=()=>{
 let added=selected();
 if(added.length)period=first(added.map(x=>x.date).sort().at(-1));
 ledger='all';commit([...added,...data.items],'Импортировано · '+added.length,batch.source?.token)
 };
 count()
}

function other(){
 let list=all(page);
 if(page==='buy')return toolbar('Покупки',add(page,'В список'))+'<div class="duo"><div class="card"><h2>Осталось купить · '+list.filter(x=>!x.done).length+'</h2><div>'+ (list.sort((a,b)=>a.done-b.done).map(x=>row(x)).join('')||empty('Список пуст',page))+'</div></div><div class="card"><h2>Доставка</h2>'+shops()+'<p class="hint">Сайты магазинов откроются в новой вкладке. Список остаётся на устройстве.</p></div></div>';
 if(page==='idea')return toolbar('Семейные идеи',add(page,'Идея'))+'<div class="tiles">'+(list.map(x=>'<div class="card note"><div class="heading"><b>'+esc(owner(x))+'</b>'+ib('edit:'+x.id,'Pencil','Изменить')+'</div>'+btn('edit:'+x.id,esc(x.title),'paper')+'</div>').join('')||empty('Записывайте здесь всё, что хочется сделать вместе.',page))+'</div>';
 return toolbar('Семья',add(page,'Добавить в семью'))+'<div class="tiles">'+(list.map(x=>'<div class="card"><div class="heading">'+avatar(x)+'<h2 class="grow">'+esc(x.title)+'</h2>'+ib('edit:'+x.id,'Pencil','Изменить')+'</div><p>Личных дел на сегодня · '+all('task').filter(t=>t.person===x.id&&!t.done&&t.date===today()).length+'</p>'+btn('family:'+x.id,'Посмотреть планы','soft','CalendarDays')+'</div>').join('')||empty('Добавьте имена членов семьи, чтобы назначать им дела и покупки.',page))+'</div>'
}
function tick(){
 if($('clock'))$('clock').textContent=new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
 if(lastDay!==today()&&!dialog.open){if(cursor===lastDay)cursor=today();lastDay=today();render()}
}
function render(){
 if(!data)return;
 $('head').innerHTML=headerUI();
 $('main').innerHTML=page==='home'?home():'<div class="page">'+(page==='task'?calendar():page==='cost'?finance():other())+'</div>';
 $('nav').innerHTML=Object.entries(pages).map(([p,[t,i]])=>btn('go:'+p,t,page===p?'active':'',i)).join('')+btn('add','Добавить','primary','Plus');
 tick();paintPhoto()
}
function modal(t,s){
 dialog.classList.remove('wideDialog');
 dialog.innerHTML='<div class="heading"><h2>'+esc(t)+'</h2>'+ib('close','X','Закрыть')+'</div>'+s;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
function ask(t,s,accept,fn,danger=false){
 modal(t,'<div class="column"><p>'+esc(s)+'</p><div class="flex wrap">'+btn('close','Отмена','soft')+'<span class="spacer"></span>'+btn('accept',accept,danger?'danger':'primary')+'</div></div>');
 dialog.querySelector('[data-a=accept]').onclick=fn
}
const input=(t,k,v='',extra='')=>'<label>'+t+'<input name="'+k+'" value="'+esc(v)+'" '+extra+'></label>';
const select=(t,k,v,arr)=>'<label>'+t+'<select name="'+k+'">'+arr.map(([id,n])=>'<option value="'+esc(id)+'" '+(v===id?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>';
function editor(k,x={}){
 const label={income:'Источник дохода',bill:'Название платежа',task:'Что запланировано',buy:'Что купить и сколько',cost:'За что заплатили',person:'Имя',sub:'Название сервиса'};
 let fields=k==='idea'?'<label>Текст идеи<textarea autofocus required name="title" maxlength="2000" rows="5">'+esc(x.title)+'</textarea></label>':input(label[k],'title',x.title,'required autofocus maxlength="100"');
 if(['cost','income'].includes(k))fields+=select('Банк или способ оплаты','bank',x.bank||'',[['','Не указан'],...banks.map(b=>[b,b])]);
 if(k==='bill')fields+=input('День месяца','day',x.day||1,'type="number" min="1" max="31" required')+'<p class="hint">Платёж повторяется с выбранного месяца. В коротких месяцах срок переносится на последний день.</p>';
 if(k==='bill'||k==='cost')fields+=select('Категория','cat',x.cat||'Продукты',cats.map(c=>[c,c]));
 if(['cost','sub','income','bill'].includes(k))fields+=input(k!=='sub'?'Сумма, ₽':'Стоимость за период, ₽','amount',x.cents?x.cents/100:'','inputmode="decimal" required placeholder="0,00" maxlength="12"');
 if(['task','cost','sub','income'].includes(k))fields+=input(k==='sub'?'Дата окончания или списания':'Дата','date',x.date||(k==='task'?cursor:['cost','income'].includes(k)&&first(today())!==period?period:today()),'type="date" min="1900-01-01" max="2200-12-31" required');
 if(k==='cost'){
 let schedules=all('bill');
 if(schedules.length)fields+=select('Ежемесячный платёж','bill',x.bill||'',[['','Разовый расход'],...schedules.map(b=>[b.id,b.title])])
 }
 if(k==='task')fields+=input('Время · по желанию','time',x.time,'type="time"');
 if(['task','idea','buy'].includes(k))fields+=select(k==='idea'?'Чья идея':'Для кого','person',x.person??filter,[['','Вся семья'],...all('person').map(p=>[p.id,p.title])]);
 if(k==='sub')fields+='<p class="hint">После продления укажите здесь новую дату.</p>';
 if(x.id&&['cost','income'].includes(k))fields+=btn('pair:'+x.id,'Исключить как перевод','soft');
 modal(types[k][0],'<form>'+fields+'<div class="flex">'+(x.id?btn('del:'+x.id,'Удалить','danger','Trash2'):'')+'<span class="spacer"></span><button type="submit" class="primary">Сохранить</button></div></form>');
 let form=dialog.querySelector('form');
 form.querySelector('[autofocus]').focus();
 form.oninput=e=>e.target.setCustomValidity('');
 form.onsubmit=e=>{
 e.preventDefault();let o=Object.fromEntries(new FormData(form));o.title=o.title.trim();
 const error=(n,t)=>{let el=form.elements[n];el.setCustomValidity(t);el.reportValidity()};
 if(!o.title)return error('title','Введите текст');
 if(o.amount!==undefined){
 let v=o.amount.trim().replace(/\s/g,'').replace(',','.');
 if(!/^\d{1,9}(\.\d{1,2})?$/.test(v)||Number(v)<=0)return error('amount','Укажите сумму от 0,01 до 999 999 999,99 ₽');
 o.cents=Math.round(Number(v)*100);delete o.amount
 }
 if(k==='task'||k==='buy')o.done=x.done||false;
 let fresh={id:x.id||uid(),k,...o};
 if(!o.bank)delete fresh.bank;
 if(x.sig)fresh.sig=x.sig;
 if(x.via==='notice')fresh.via='notice';
 if(!o.bill)delete fresh.bill;
 if(fresh.bill&&data.items.some(z=>z.id!==fresh.id&&!z.skip&&z.k==='cost'&&z.bill===fresh.bill&&first(z.date)===first(fresh.date)))return error('bill','Этот платёж уже учтён за месяц');
 if(k==='bill'){fresh.date=x.date||period;fresh.day=Number(o.day)}
 if(['cost','income'].includes(k))period=first(o.date);
 if(k==='task'&&page==='task'){cursor=o.date;if(filter&&o.person&&filter!==o.person)filter=''}
 commit([fresh,...data.items.filter(y=>y.id!==fresh.id)],demo?'Сохранено в деморежиме':'Сохранено')
 }
}
function settings(){
 if(shared)return serverSettings();
 modal('Настройки','<div class="menu">'+uiButtons()+'<b>Наш дом · 0.4.0</b><p>'+(demo?'Сейчас открыты примеры. Свои записи ведите в отдельном режиме.':'Открыты ваши данные. Примеры хранятся отдельно.')+'</p>'+btn('mode',demo?'Перейти к своим данным':'Посмотреть демо','soft','Users')+'<h3>Резервная копия</h3><p class="hint">Данные хранятся в этом браузере по адресу файла. До переименования, переноса, обновления или очистки браузера сохраните копию JSON. Файл копии не зашифрован.</p>'+btn('export','Скачать копию'+(demo?' примеров':''),'primary','Download')+btn('import','Восстановить из файла','soft','Upload')+'<p class="hint">Нажмите на запись, чтобы изменить или удалить её. Чтобы пользоваться монитором без панелей браузера, нажмите F11.</p></div>')
}
function changeMode(){
 if(shared)return;
 if(blocked)return alert('Откройте приложение в обычном браузере с разрешённым локальным хранилищем.');
 try{localStorage.setItem(base+'mode',demo?'family':'demo')}catch{return alert('Нет доступа к хранилищу')}
 dialog.close();clearPictures();editing=false;data=null;load();view=0;go('home');refreshAlbum();flash(demo?'Открыты примеры':'Открыты ваши данные')
}
function go(k){if(k!=='home')editing=false;ledger='all';filter='';page=k;cursor=today();period=first(today());render();window.scrollTo(0,0)}
function backup(){
 let a=document.createElement('a');a.download='NashDom-'+(demo?'demo-':'')+today()+'.json';
 a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'NashDom',demo,data},null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('file').onchange=async e=>{
 let file=e.target.files[0];e.target.value='';if(!file)return;
 try{
 let b=JSON.parse(await file.text());if(b.app!=='NashDom'||typeof b.demo!=='boolean')throw Error();
 let copy=validate(b.data);
 if(b.demo!==demo)return alert(b.demo?'Сначала перейдите в деморежим.':'Сначала переключитесь на свои данные.');
 ask('Восстановить копию?', 'Записей в копии — '+copy.items.length+'. Текущие записи ('+data.items.length+') будут заменены. Перед заменой сохраните их копию.', 'Заменить',()=>{filter='';commit(copy.items,'Копия восстановлена')},true)
 }catch{alert('Файл повреждён или имеет другой формат. Записи остались без изменений.')}
};
document.addEventListener('click',e=>{
 let target=e.target.closest('[data-a]');if(!target)return;
 let [a,v]=target.dataset.a.split(':'),x=find(v);
 switch(a){
 case 'go':go(v);break;
 case 'chart':page='cost';period=v;ledger='all';render();window.scrollTo(0,0);break;
 case 'pick':cursor=v;render();break;
 case 'rest':rest();break;
 case 'appearance':appearance();break;
 case 'album':gallery();break;
 case 'uploadPics':$('pictures').click();break;
 case 'slide':showSlide(+v);break;
 case 'getPic':downloadPicture();break;
 case 'removePic':removePicture();break;
 case 'theme':themeToggle();break;
 case 'forecast':forecastDialog();break;
 case 'noWeather':city={...city,on:false};weatherErr='';saveSetting('city',city);dialog.close();updateConditions();break;
 case 'layout':case 'finish':case 'cancelLayout':case 'hide':case 'show':case 'prev':case 'next':case 'size':case 'defaults':modifyPanels(a,v);break;
 case 'pair':ask('Исключить из бюджета?','Сумма перестанет влиять на итоги. Запись можно вернуть в разделе переводов.','Исключить',()=>commit(data.items.map(y=>y.id===v?{...y,skip:true}:y),'Перевод исключён'));break;
 case 'unskip':commit(data.items.map(y=>y.id===v?{...y,skip:false}:y),'Запись возвращена');break;
 case 'pay':editor('cost',{title:x.title,date:first(today())===period?today():due(x),cat:x.cat,cents:x.cents,bill:x.id});break;
 case 'notices':notices();break;
 case 'bank':bankDialog();break;
 case 'sample':example();break;
 case 'inbox':fromInbox(v);break;
 case 'ledger':ledger=v;render();break;
 case 'settings':settings();break;
 case 'mode':changeMode();break;
 case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>flash('Нажмите F11 в браузере'));break;
 case 'close':dialog.close();break;
 case 'export':backup();break;
 case 'import':$('file').click();break;
 case 'add':modal('Что добавить?','<div class="menu">'+btn('notices','СМС / push','soft','ReceiptText')+Object.entries(types).map(([k,[t,i]])=>btn('new:'+k,t,'soft',i)).join('')+'</div>');break;
 case 'new':editor(v);break;
 case 'edit':editor(x.k,x);break;
 case 'del':ask('Удалить запись?',x.k==='bill'?'План исчезнет во всех месяцах. Внесённые расходы останутся.':x.k==='person'?'Планы, покупки и идеи останутся общими.':x.title.slice(0,150),'Удалить',()=>{if(filter===v)filter='';commit(data.items.filter(y=>y.id!==v).map(y=>y.person===v?{...y,person:''}:y),'Запись удалена')},true);break;
 case 'toggle':commit(data.items.map(y=>y.id===v?{...y,done:!y.done}:y),x.done?'Возвращено в список':'Готово');break;
 case 'view':view=Number(v);render();break;
 case 'move':cursor=view===2?nextMonth(cursor,+v):shift(cursor,v*(view===0?1:7));render();break;
 case 'month':period=nextMonth(period,+v);render();break;
 case 'today':cursor=today();render();break;
 case 'date':cursor=v;view=0;render();break;
 case 'filter':filter=v||'';render();break;
 case 'family':page='task';filter=v;view=1;cursor=today();window.scrollTo(0,0);render();break
 }
});
document.addEventListener('fullscreenchange',render);
/* Only operates on one text deliberately supplied by the user. No original text in the result. */
function readNotice(raw){
 const s=String(raw).normalize('NFKC').replace(/[\u200B-\u200F\uFEFF]/g,'').replace(/\s+/g,' ').replace(/−/g,'-').trim();
 if(!s||s.length>1200)return {error:'one'};
 if(/код|парол|подтвер|никому|не сообщ|вход в|авторизац|секрет|однораз|(?:^|[^a-z])(?:otp|pin|cvc|cvv|code|password|passcode|пин)(?![a-zа-я])|https?:|www\.|(?:\d[ -]?){13,19}/i.test(s))return {error:'sensitive'};
 if(/отклон|отказ|не выполн|не прош|недостаточно|отмен|ошибк|заблокир|ожидан|неуспеш|запрос на|оплатите|ожидает|заявк/i.test(s))return {error:'failed'};
 let front=s.split(/(?:баланс|доступн|остаток|осталось|лимит|balance|available)/i)[0].trim();
 if(/покупк|перевод|оплат|зачисл|поступл|списан/i.test(s.slice(front.length)))return {error:'one'};
 let amounts=[...front.matchAll(/(?<![\d.,*+\-])([+-]?\s*(?:\d{1,3}(?: \d{3})+|\d{1,9})(?:[,.]\d{1,2})?)\s*(?:₽|руб(?:ля|лей|ль)?\.?|р\.?|rub|rur)(?![a-zа-яё])/gi)];
 if(amounts.length!==1||/usd|eur|[$€]|доллар|евро/i.test(front))return {error:'amount'};
 let token=amounts[0][1].trim(),n=Math.round(Math.abs(Number(token.replace(/\s+/g,'').replace(',','.')))*100);
 if(!Number.isSafeInteger(n)||n<1||n>99999999999)return {error:'amount'};
 let bankId=[/псб|промсвязь|(?:^|\W)psb/i,/сбер|sber/i,/(?:ozon|озон)\s*(?:банк|bank)/i,/втб|vtb/i].findIndex(x=>x.test(s));
 let bank=['ПСБ','СберБанк','Ozon Банк','ВТБ'][bankId]||'';
 let income=/зачисл|пополн|поступл|зарплат|аванс|возврат|получен|начислен|приход/i.test(front);
 let cost=/покупк|оплат|списан|расход|сняти|плат[её]ж|покупка|перев[её]л|вы отправили/i.test(front);
 let transfer=/перевод|между своими|сбп/i.test(front);
 if(!income&&!cost&&!transfer&&!/^[+-]/.test(token))return {error:'type'};
 let direction=transfer||income&&cost||cost&&token.startsWith('+')||income&&token.startsWith('-')?'':income||token.startsWith('+')?'income':'cost';
 let merchant=[[/магнит|magnit/i,'Магнит','Продукты'],[/пят[её]роч|pyateroch/i,'Пятёрочка','Продукты'],[/перекр[её]ст|perekrest/i,'Перекрёсток','Продукты'],[/вкусвилл|vkusvill/i,'ВкусВилл','Продукты'],[/аптек|apteka/i,'Аптека','Здоровье'],[/яндекс.?такси|yandex.?taxi|яндекс.?go/i,'Такси','Транспорт'],[/жкх|мособлеирц/i,'ЖКХ','ЖКХ'],[/подписк|яндекс плюс/i,'Подписка','Подписки'],[/аренд/i,'Аренда','Квартира']].find(([re])=>re.test(front));
 let title=transfer?'Перевод':/возврат/i.test(front)?'Возврат':/зарплат/i.test(front)?'Зарплата':/аванс/i.test(front)?'Аванс':merchant?.[1]||(direction==='income'?'Поступление':direction==='cost'?'Покупка':'Операция');
 let date='',d=front.match(/(?:^|\s)(\d{1,2})[./](\d{1,2})[./](\d{4})(?!\d)/);
 if(d){date=d[3]+'-'+d[2].padStart(2,'0')+'-'+d[1].padStart(2,'0');let t=new Date(date+'T12:00Z');if(!Number.isFinite(t.getTime())||t.toISOString().slice(0,10)!==date||date<'1900-01-01'||date>'2200-12-31')return {error:'date'}}
 return {cents:n,bank,title,date,direction,cat:merchant?.[2]||'Другое'}
}
const noticeErrors={one:'Вставьте текст одной операции.',sensitive:'Не используйте сообщения с кодами, ссылками или реквизитами. Укажите расход или доход вручную.',failed:'Операция не подтверждена. Проверьте её в банке.',amount:'Нужна одна однозначная сумма в рублях. Если сумм несколько, внесите операцию вручную.',type:'Не удалось определить операцию. Добавьте её вручную.',date:'Проверьте дату операции.'};
function notices(error=''){
 modal('СМС или push','<form autocomplete="off"><p class="hint">Вставьте текст одной завершённой операции. Уберите номера, имена и коды. Приложение сохранит только проверенные поля.</p><label>Текст уведомления<textarea name="notice" placeholder="Например, СберБанк. Покупка 635,40 ₽. Магнит. Баланс 8 300 ₽" maxlength="1200" autocomplete="off" spellcheck="false" required></textarea></label><div role="alert" class="red" id="noticeError">'+esc(noticeErrors[error]||'')+'</div><div class="flex wrap">'+btn('trymsg','Попробовать пример','soft')+'<button class="primary">Разобрать</button></div></form>');
 const form=dialog.querySelector('form'),area=form.elements.notice;
 form.onsubmit=e=>{e.preventDefault();let draft=readNotice(area.value);area.value='';if(draft.error){$('noticeError').textContent=noticeErrors[draft.error];return}noticeReview(draft)};
 form.querySelector('[data-a=trymsg]').onclick=()=>{area.value='СберБанк. Покупка 635,40 ₽. Магнит. Баланс 8 300 ₽';form.requestSubmit()};
 dialog.addEventListener('close',()=>{area.value=''},{once:true})
}
function noticeMatches(row){
 return data.items.filter(x=>['income','cost'].includes(x.k)&&x.date===row.date&&x.cents===row.cents&&(!x.bank||!row.bank||x.bank===row.bank))
}
function noticeReview(d){
 if(d.error)return notices(d.error);
 modal('Проверьте операцию','<form autocomplete="off"><p class="hint">'+(d.date?'Сверьте дату и сумму.':'Полной даты нет. Подставлена сегодняшняя, проверьте её.')+(d.direction?'':' Направление нужно выбрать вручную.')+'</p>'+
 select('Тип операции','kind',d.direction,[['','Выберите тип'],['cost','Расход'],['income','Доход'],['transfer','Внутри семьи · не учитывать']])+
 '<div class="pairFields">'+input('Сумма, ₽','amount',String(d.cents/100).replace('.',','),'inputmode="decimal" maxlength="12" required')+input('Дата','date',d.date||today(),'type="date" min="1900-01-01" max="2200-12-31" required')+'</div>'+
 select('Банк','bank',d.bank,[['','Выберите банк'],...banks.slice(0,-1).map(b=>[b,b])])+
 input('Название','title',d.title,'maxlength="100" required')+select('Категория','cat',d.cat,cats.map(c=>[c,c]))+
 '<div class="checkAgain" hidden id="dupBox"><b>Похожая операция уже есть</b><p id="possible"></p><label><input type="checkbox" name="confirm">Это другая операция</label></div><div class="flex wrap">'+btn('close','Отмена','soft')+'<span class="spacer"></span><button class="primary">Сохранить</button></div></form>');
 const f=dialog.querySelector('form'),a=f.elements;
 a.kind.required=true;a.bank.required=true;
 let matches=[];
 function check(){
 a.cat.parentNode.hidden=a.kind.value!=='cost';a.confirm.checked=false;
 let cents=parseAmount(a.amount.value.trim());
 matches=noticeMatches({date:a.date.value,bank:a.bank.value,cents});
 $('dupBox').hidden=!matches.length;
 $('possible').textContent=matches.slice(0,3).map(x=>[x.title,x.bank,rub(x.cents),x.skip?'Перевод':x.k==='cost'?'Расход':'Доход'].filter(Boolean).join(' · ')).join(' / ');
 a.confirm.required=matches.length>0;
 f.querySelector('button.primary').textContent=matches.length?'Добавить ещё одну':'Сохранить';
 }
 check();f.oninput=e=>{e.target.setCustomValidity('');if(e.target!==a.confirm)check()};
 f.onsubmit=e=>{
 e.preventDefault();
 let cents=parseAmount(a.amount.value.trim()),title=a.title.value.trim(),kind=a.kind.value;
 if(!Number.isSafeInteger(cents)||cents<=0){a.amount.setCustomValidity('Укажите положительную сумму в рублях');a.amount.reportValidity();return}
 if(!title||/код|парол|(?:\d[ -]?){6,}/i.test(title)){a.title.setCustomValidity('Введите короткое название без реквизитов и кодов');a.title.reportValidity();return}
 if(matches.length&&!a.confirm.checked)return;
 let obj={id:uid(),k:kind==='income'?'income':'cost',cents,date:a.date.value,bank:a.bank.value,title,skip:kind==='transfer',via:'notice'};
 if(obj.k==='cost')obj.cat=a.cat.value;
 period=first(obj.date);page='cost';ledger=obj.skip?'skip':'all';
 commit([obj,...data.items],demo?'Добавлено в деморежиме':obj.skip?'Перевод исключён из итогов':'Операция сохранена')
 }
}
function incoming(){
 let elem=document.querySelector('meta[name="incoming"]');
 if(!elem){
 if(new URLSearchParams(location.search).get('manual')==='1'){
 history.replaceState(null,'','/');notices();$('noticeError').textContent='Не удалось принять текст через «Поделиться». Вставьте его вручную.'
 }
 return
 }
 let d;try{d=JSON.parse(decodeURIComponent(elem.content))}catch{d={error:'one'}}
 elem.remove();
 history.replaceState(null,'','/');
 if(!d.error)go('cost');
 noticeReview(d)
}

const shared=document.querySelector('meta[name="family-server"]')!==null;
let auth='',saving=false,polling=false;
async function api(path,method='GET',body){
 let r=await fetch(path,{method,headers:{'X-Family-Key':auth},body,cache:'no-store',signal:AbortSignal.timeout(15000)});
 if(r.status===401)throw Error('Неверный код. После перезапуска сервера обновите страницу и введите новый код.');
 if(r.status===409)throw Error('На другом устройстве уже есть изменения. Запись не сохранена. Закройте форму и обновите страницу.');
 if(!r.ok)throw Error((await r.json().catch(()=>({}))).error||'Ошибка сервера. Проверьте файл и подключение.');
 return r.json()
}
function serverSettings(){
 modal('Настройки','<div class="menu">'+uiButtons()+'<b>Наш дом · 0.4.0 · Общая база</b><p class="hint">Изменения видны всем, кто вошёл на сервер. Копия JSON содержит общие данные без шифрования. Переносите только копии своих данных.</p>'+btn('export','Скачать копию','soft','Download')+btn('import','Восстановить из файла','soft','Upload')+btn('logout','Выйти','danger')+'</div>');
 dialog.querySelector('[data-a=logout]').onclick=()=>{sessionStorage.removeItem('family-auth');location.reload()}
}
async function fromInbox(i){
 try{let entry=inbox[i];let {rows}=await api('/read/'+entry.token);bankDialog({...entry,rows})}catch(e){alert(e.message)}
}
async function saveRemote(obj,message,receipt){
 if(saving)return;
 saving=true;
 try{
 let response=await api('/state','POST',JSON.stringify({rev,data:obj,receipt}));
 rev=response.rev;data=obj;dialog.close();$('warn').hidden=true;if(receipt)inbox=inbox.filter(x=>x.token!==receipt);
 render();flash(message)
 }catch(e){alert('Проверьте, сохранились ли данные. '+e.message)}finally{saving=false}
}
async function poll(){
 if(polling||!auth||saving||dialog.open||editing||albumLoading||document.hidden)return;
 polling=true;let old=rev;
 try{
 let response=await api('/state?rev='+old);
 if(dialog.open||saving||editing||albumLoading||old!==rev)return;
 if(response.photos)setPhotos(response.photos,'shared');
 let changed=JSON.stringify(inbox)!==JSON.stringify(response.inbox);
 inbox=response.inbox;
 if(response.data){data=validate(response.data);rev=response.rev;changed=true}
 if(changed)render();
 $('warn').hidden=true
 }catch(e){warning('Нет синхронизации. '+e.message)}finally{polling=false}
}
async function login(){
 demo=false;
 $('main').innerHTML='<section class="card" style="max-width:28rem;margin:10vh auto"><h1>'+ic('HouseHeart')+' Наш дом</h1><p>Общая семейная база</p><form>'+input('Код из окна сервера','code','','type="password" autocomplete="off" required autofocus')+'<p class="hint">Код меняется при каждом запуске сервера.</p><div id="issue" class="red"></div><button class="primary">Войти</button></form></section>';
 $('nav').hidden=true;
 const form=$('main').querySelector('form');
 async function connect(token){
 try{
 auth=token;
 let resp=await api('/state');
 data=validate(resp.data);rev=resp.rev;inbox=resp.inbox;sessionStorage.setItem('family-auth',auth);
 $('nav').hidden=false;render();setInterval(tick,10000);setInterval(poll,6500);setPhotos(resp.photos||[],'shared');refreshWeather();incoming()
 }catch(e){auth='';if($('issue'))$('issue').textContent=e.message}
 }
 form.onsubmit=e=>{e.preventDefault();connect(form.elements.code.value.trim())};
 if(sessionStorage.getItem('family-auth'))await connect(sessionStorage.getItem('family-auth'))
}
const widgetNames={plans:'Планы семьи',money:'Бюджет',subs:'Подписки',idea:'Идеи',delivery:'Доставка',weather:'Погода',photo:'Фотоальбом',purchases:'Покупки',stats:'График'};
const panelDefaults=()=>Object.keys(widgetNames).map((id,i)=>({id,size:i===0?1:0,show:i<5}));
function readSetting(k,fallback){
 try{return JSON.parse(localStorage.getItem('nd04-'+k))??fallback}catch{return fallback}
}
function saveSetting(k,value){
 try{localStorage.setItem('nd04-'+k,JSON.stringify(value))}catch{flash('Не удалось сохранить настройку на устройстве')}
}
function getPanels(){
 let p=readSetting('panels',[]);
 return Array.isArray(p)&&p.length===Object.keys(widgetNames).length&&p.every(x=>x&&Object.hasOwn(widgetNames,x.id)&&Number.isInteger(x.size)&&x.size>=0&&x.size<=2)&&new Set(p.map(x=>x.id)).size===p.length&&p.some(x=>x.show)?p:panelDefaults()
}
let panels=getPanels(),editing=false,draftPanels=null,theme=readSetting('theme','light'),chartFocus=null;
const sizes=['Обычный','Высокий','Широкий'];
function themeApply(){
 let dark=theme==='dark'||theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches;
 document.documentElement.dataset.mode=dark?'dark':'light';
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#121e27':'#eff5f4')
}
function themeToggle(){
 theme=document.documentElement.dataset.mode==='dark'?'light':'dark';saveSetting('theme',theme);themeApply();render()
}
function uiButtons(){
 return '<div class="flex wrap settingsBtns">'+btn('layout','Виджеты','soft','LayoutDashboard')+btn('appearance','Вид экрана','soft','Sun')+btn('album','Фотографии','soft','Images')+btn('forecast','Погода','soft','CloudSun')+btn('rest','Фоторамка','soft','Play')+'</div>'
}
function appearance(){
 modal('Экран устройства','<form>'+select('Тема','theme',theme,[['light','Светлая'],['dark','Тёмная'],['auto','Как на устройстве']])+select('Включать фоторамку через','idle',String(idle),[['0','Только вручную'],['1','1 минуту'],['3','3 минуты'],['5','5 минут'],['10','10 минут'],['30','30 минут']])+select('Смена фотографий','speed',String(speed),[['10','10 секунд'],['30','30 секунд'],['60','1 минуту'],['300','5 минут']])+select('Ближайшие планы в фоторамке','reveal',reveal?'yes':'no',[['yes','Показывать'],['no','Скрыть']])+'<p class="hint">Эти настройки действуют на этом устройстве. Фоторамка работает, пока вкладка открыта и экран включён.</p><button class="primary">Применить</button></form>');
 dialog.querySelector('form').onsubmit=e=>{
 e.preventDefault();let values=Object.fromEntries(new FormData(e.target));theme=values.theme;idle=+values.idle;speed=+values.speed;reveal=values.reveal==='yes';
 for(let [k,v] of Object.entries({theme,idle,speed,reveal}))saveSetting(k,v);
 themeApply();dialog.close();render();markActive()
 }
}
function headerUI(){
 const date=cap(fmt(today(),{weekday:'long',month:'long',day:'numeric'})),dark=document.documentElement.dataset.mode==='dark';
 return btn('go:home','Наш дом','brand','HouseHeart')+'<div class="dayStamp">'+date+(shared?'<small>Общая база</small>':'')+'</div><span class="spacer"></span>'+(demo?btn('mode','Демо<span class="wide"> · Свои данные</span>','demo'):'')+'<div id="weatherChip">'+weatherChip()+'</div><b id="clock"></b><div class="headIcons">'+btn('rest','','icon wide','Images','Фоторамка')+btn('theme','','icon wide',dark?'Sun':'Moon',dark?'Светлая тема':'Тёмная тема')+btn('layout','','icon', 'LayoutDashboard','Настроить виджеты')+btn('full','','icon wide',document.fullscreenElement?'Minimize':'Maximize','На весь экран')+ib('settings','Settings','Настройки')+'</div>'
}
function home(){
 let idea=all('idea')[0],tasks=plans(),done=tasks.filter(x=>x.done).length;
 let components={
 plans:()=>title('Планы семьи','task',btn('go:person',all('person').slice(0,4).map(avatar).join('')||ic('Users'),'avatars','','Семья'))+tabs()+'<div class="planList">'+agenda(true)+'</div>'+(tasks.length?'<div class="progress"><span>Выполнено '+done+' из '+tasks.length+'</span><div class="track"><i style="width:'+100*done/tasks.length+'%"></i></div></div>':'')+'<button type="button" class="land" data-a="album" aria-label="Семейный альбом"></button>',
 money:()=>title('Бюджет на '+fmt(today(),{month:'long'}),'cost',plus('cost'))+dashboard(),
 subs:()=>title('Подписки','cost',plus('sub'))+subscriptions(true),
 idea:()=>title('Идеи','idea',plus('idea'),'Lightbulb')+(idea?btn('edit:'+idea.id,'<span class="cut">'+esc(idea.title)+'</span>','paper')+btn('go:idea','Все идеи · '+all('idea').length+' →','noteCount'):empty('Запишите первую идею','idea')),
 delivery:()=>title('Доставка','buy',ib('go:buy','ArrowUpRight','К покупкам'))+shops(),
 weather:()=>'<div class="heading"><h2>Погода</h2>'+ib('forecast','Settings2','Настроить прогноз')+'</div><div id="weatherCard">'+weatherCard()+'</div>',
 photo:()=>'<div class="heading">'+btn('album','<h2>Семейный альбом</h2>')+ib('rest','Play','Фоторамка')+'</div>'+btn('album',ic('Images')+' Добавить фото','photoBox'),
 purchases:()=>title('Покупки','buy',plus('buy'))+('<div>'+all('buy').filter(x=>!x.done).slice(0,3).map(x=>row(x,true)).join('')+'</div>')+(all('buy').some(x=>!x.done)?btn('go:buy','Весь список →','soft'):empty('Список пуст','buy')),
 stats:()=>title('За полгода','cost',ib('go:cost','ArrowUpRight','Открыть финансы'))+bars(first(today()),true)
 };
 let p=editing?draftPanels:panels;
 let top=editing?'<div class="editBar flex wrap"><h2>Настройка виджетов</h2><span class="hint">Перетащите за ручку или используйте стрелки.</span><span class="spacer"></span>'+btn('defaults','Сбросить')+btn('cancelLayout','Отмена','soft')+btn('finish','Готово','primary','Check')+'</div><div class="flex wrap hiddenPanels">'+p.filter(x=>!x.show).map(x=>btn('show:'+x.id,widgetNames[x.id],'soft','Plus')).join('')+'</div>':'';
 let visible=p.filter(x=>x.show);
 return top+'<div class="board '+(editing?'editing':'')+'">'+visible.map((x,i)=>{
 let controls=editing?'<div class="grips"><span class="handle" data-grip="'+x.id+'">'+ic('GripVertical')+'</span><b>'+widgetNames[x.id]+'</b>'+ib('prev:'+x.id,'ArrowLeft','Раньше')+ib('next:'+x.id,'ArrowRight','Позже')+ib('hide:'+x.id,'EyeOff','Скрыть')+'</div>'+btn('size:'+x.id,sizes[x.size],'soft','Expand'):'';
 return '<section class="card widget w'+x.size+' '+(x.id==='idea'?'note':x.id)+'" data-panel="'+x.id+'">'+controls+'<div class="contents" '+(editing?'inert':'')+'>'+components[x.id]()+'</div></section>'
 }).join('')+'</div>'
}
function modifyPanels(a,v){
 if(a==='layout'){dialog.close();editing=true;draftPanels=structuredClone(panels);go('home');return}
 if(!editing)return;
 let active=draftPanels.filter(x=>x.show),index=active.findIndex(x=>x.id===v),x=draftPanels.find(z=>z.id===v);
 if(a==='finish'){panels=draftPanels;saveSetting('panels',panels);editing=false}
 if(a==='cancelLayout')editing=false;
 if(a==='defaults')draftPanels=panelDefaults();
 if(a==='hide'){if(active.length===1)return flash('Оставьте хотя бы один виджет');x.show=false}
 if(a==='show')x.show=true;
 if(a==='size')x.size=(x.size+1)%3;
 if(a==='prev'||a==='next')swapPanels(v,active[(index+(a==='prev'?-1:1)+active.length)%active.length].id);
 render()
}
function swapPanels(a,b){
 let i=draftPanels.findIndex(x=>x.id===a),j=draftPanels.findIndex(x=>x.id===b);
 if(i>=0&&j>=0)[draftPanels[i],draftPanels[j]]=[draftPanels[j],draftPanels[i]]
}
function installDrag(){
 document.addEventListener('pointerdown',e=>{
 let grip=e.target.closest('[data-grip]');if(!editing||!grip||e.button!==0)return;
 e.preventDefault();grip.setPointerCapture(e.pointerId);
 let start=grip.closest('.widget'),target=null;start.classList.add('dragged');
 grip.onpointermove=ev=>{
 if(ev.clientY>innerHeight-65)window.scrollBy(0,22);else if(ev.clientY<55)window.scrollBy(0,-22);
 target?.classList.remove('dropHere');target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-panel]');
 if(target!==start)target?.classList.add('dropHere')
 };
 grip.onpointerup=ev=>{if(target&&editing){swapPanels(start.dataset.panel,target.dataset.panel)}render()};
 grip.onpointercancel=()=>render()
 })
}
function bars(end,compact=false){
 let list=Array.from({length:6},(_,i)=>{let date=nextMonth(end,i-5);return {date,...totals(date)}}),peak=Math.max(1,...list.flatMap(x=>[x.inc,x.out]));
 return '<div class="chartLegend"><span>Доходы</span><span>Расходы</span></div><div class="columns '+(compact?'compact':'')+'">'+list.map(x=>btn('chart:'+x.date,'<span class="bars"><i style="height:'+100*x.inc/peak+'%"></i><i style="height:'+100*x.out/peak+'%"></i></span><b>'+fmt(x.date,{month:'short'}).replace('.','')+'</b>',x.date===end?'current':'','',month(x.date)+' · доходы '+rub(x.inc)+' · расходы '+rub(x.out))).join('')+'</div>'
}
function charts(){
 return '<section class="card chartCard"><div class="heading"><h2>Динамика за полгода</h2>'+ic('ChartColumn')+'</div>'+bars(period)+'<small>Выберите месяц на графике, чтобы открыть его операции. Переводы исключены.</small></section>'
}
function calendar(){
 let [a,b]=span(),label=view===0?cap(fmt(cursor,{weekday:'short',day:'numeric',month:'long',year:'numeric'})):view===1?fmt(a)+' — '+fmt(b):month(cursor);
 let list=plans(),body=agenda();
 if(view===2){
 let start=shift(a,-((at(a).getDay()+6)%7)),n=Math.ceil((delta(b,start)+1)/7)*7;
 let grid='<div class="monthView">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>'<b>'+d+'</b>').join('');
 for(let i=0;i<n;i++){
 let d=shift(start,i),items=list.filter(x=>x.date===d);
 grid+=btn('pick:'+d,'<strong>'+Number(d.slice(-2))+'</strong>'+items.slice(0,2).map(x=>'<span class="calEvent '+(x.done?'crossed':'')+'" style="--label:'+colors[pi(x)%8]+'">'+esc((x.time?x.time+' ':'')+x.title)+'</span>').join('')+(items.length>2?'<small>+'+(items.length-2)+'</small>':''),'daycell '+(d===cursor?'chosen ':'')+(d===today()?'now ':'')+(d<a||d>b?'outside':''),'',fmt(d)+' · событий '+items.length);
 }
 let day=list.filter(x=>x.date===cursor);
 body='<div class="calendarWide">'+grid+'</div><section class="selectedDay"><div class="heading"><h2>'+cap(fmt(cursor,{weekday:'long',day:'numeric',month:'long'}))+'</h2>'+plus('task')+'</div>'+(day.map(x=>row(x)).join('')||empty('Нет планов на этот день','task'))+'</section></div>'
 }
 return toolbar('Календарь',tabs()+add('task','План'))+'<div class="card"><div class="flex wrap">'+picker('move',label)+btn('today','Сегодня','soft')+'</div><div class="flex wrap">'+btn('filter','Все',filter?'':'soft')+all('person').map(p=>btn('filter:'+p.id,esc(p.title),p.id===filter?'soft':'')).join('')+'</div>'+body+'</div>'
}

const defaultCity={name:'Троицк',lat:55.48,lon:37.30,on:false};
let city=readSetting('city',defaultCity),climate=readSetting('weather',null),weatherBusy=false,weatherErr='',weatherTry=0;
function condition(c){
 return c===0?['Sun','Ясно']:c<=2?['CloudSun','Переменная облачность']:c===3?['Cloud','Пасмурно']:c<=48?['CloudFog','Туман']:c>=95?['CloudLightning','Гроза']:c>=71&&c<=77||c===85||c===86?['CloudSnow','Снег']:['CloudRain','Дождь']
}
const degree=n=>Math.round(n)+'°',weatherSource='<a class="source" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo ↗</a>';
function currentWeather(){
 return !!(city.on&&climate&&climate.lat===city.lat&&climate.lon===city.lon&&Date.now()-climate.ts<86400000)
}
function weatherChip(){
 let w=currentWeather()?climate:null;
 return btn('forecast',esc(city.name)+' · '+(w?degree(w.temp)+(weatherErr?' *':''):weatherBusy?'…':'Погода'),'meteo',w?condition(w.code)[0]:'CloudSun','Прогноз погоды')
}
function weatherCard(full=false){
 if(!currentWeather())return '<p class="hint">'+esc(city.name)+' · '+(weatherBusy?'Получаем прогноз…':weatherErr||'Подключите прогноз на 5 дней.')+'</p>'+(full?'':btn('forecast','Настроить','soft','MapPin'));
 let w=climate,[icon,t]=condition(w.code);
 return '<div class="forecastNow">'+ic(icon)+'<b>'+degree(w.temp)+'</b><span>'+esc(city.name)+'<br><small>'+t+'</small></span></div><div class="forecastDays">'+w.days.map((d,i)=>'<div><small>'+cap(fmt(d.date,{weekday:'short'}))+'</small>'+ic(condition(d.code)[0])+'<b>'+degree(d.max)+'</b><small>'+degree(d.min)+'</small></div>').join('')+'</div><div class="weatherFoot"><small>'+(weatherErr?'Сохранённые данные · ':'')+new Date(w.ts).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'</small>'+weatherSource+'</div>'
}
function updateConditions(){
 if($('weatherChip'))$('weatherChip').innerHTML=weatherChip();
 if($('weatherCard'))$('weatherCard').innerHTML=weatherCard();
 if($('weatherPreview'))$('weatherPreview').innerHTML=weatherCard(true);
 if($('weatherInfo'))$('weatherInfo').textContent=weatherErr
}
function checkedForecast(json,c){
 let w=json.current,d=json.daily;
 if(![w.temperature_2m,w.weather_code].every(Number.isFinite)||d.time.length<5)throw Error();
 let days=d.time.slice(0,5).map((date,i)=>{
 let min=d.temperature_2m_min[i],max=d.temperature_2m_max[i],code=d.weather_code[i];
 if(![min,max,code].every(Number.isFinite)||parseDay(date)!==date)throw Error();
 return {date,min,max,code}
 });
 return {lat:c.lat,lon:c.lon,ts:Date.now(),temp:w.temperature_2m,code:w.weather_code,days}
}
async function refreshWeather(force=false){
 if(!city.on||weatherBusy||!force&&(currentWeather()&&Date.now()-climate.ts<1800000||Date.now()-weatherTry<300000))return;
 let source=city;weatherTry=Date.now();weatherBusy=true;weatherErr='';updateConditions();
 try{
 let args=new URLSearchParams({latitude:source.lat,longitude:source.lon,current:'temperature_2m,weather_code',daily:'weather_code,temperature_2m_max,temperature_2m_min',forecast_days:'5',timezone:'auto'});
 let r=await fetch('https://api.open-meteo.com/v1/forecast?'+args,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10500)});
 if(!r.ok)throw Error();let result=checkedForecast(await r.json(),source);
 if(city===source){climate=result;saveSetting('weather',result)}
 }catch{if(city===source)weatherErr='Нет связи с погодным сервисом. Попробуйте позже.'}
 finally{weatherBusy=false;updateConditions();if(city!==source&&city.on)refreshWeather(true)}
}
function forecastDialog(){
 modal('Погода','<div class="column"><div id="weatherPreview">'+weatherCard(true)+'</div><form>'+input('Населённый пункт','name',city.name,'maxlength="36" required')+'<div class="pairFields">'+input('Широта','lat',city.lat,'type="number" step="any" min="-90" max="90" required')+input('Долгота','lon',city.lon,'type="number" step="any" min="-180" max="180" required')+'</div><p class="hint">Для прогноза используются координаты города. При включении они отправляются в Open-Meteo каждые 30 минут. Название — подпись на экране.</p><div id="weatherInfo" class="red"></div><div class="flex wrap">'+(city.on?btn('noWeather','Отключить','soft'):'')+'<span class="spacer"></span><button class="primary">'+(city.on?'Обновить':'Включить прогноз')+'</button></div></form></div>');
 dialog.querySelector('form').onsubmit=e=>{
 e.preventDefault();let o=Object.fromEntries(new FormData(e.target));city={name:o.name.trim()||'Мой город',lat:+o.lat,lon:+o.lon,on:true};saveSetting('city',city);refreshWeather(true)
 }
}

let photoExtension='jpg';
let idle=Number(readSetting('idle',0)),speed=Number(readSetting('speed',30)),reveal=readSetting('reveal',true);
let lastInput=Date.now(),slideTime=0,pictureIds=[],photoIndex=0,photoUrl='',photoKey='',photoSeq=0,photoDB,albumLoading=false,photoMode='';
function markActive(){lastInput=Date.now()}
function localPhoto(method,...args){
 return new Promise((resolve,reject)=>{
 function doJob(){
 try{
 let tx=photoDB.transaction('album',method==='getAllKeys'||method==='get'?'readonly':'readwrite');
 let req=tx.objectStore('album')[method](...args);
 tx.oncomplete=()=>resolve(req.result);tx.onerror=tx.onabort=()=>reject(Error('Не удалось сохранить фотографии в браузере.'))
 }catch(err){reject(err)}
 }
 if(photoDB)return doJob();
 let req=indexedDB.open('NashDom-photos',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('album');
 req.onerror=()=>reject(Error('Локальный фотоальбом недоступен.'));
 req.onsuccess=()=>{photoDB=req.result;doJob()}
 })
}
async function refreshAlbum(){
 let mode=shared?'shared':key(),seq=++photoSeq;
 try{
 let ids=shared?(await api('/photos')).ids:(await localPhoto('getAllKeys')).filter(id=>id.startsWith(mode+':')).reverse();
 if(seq!==photoSeq)return;
 setPhotos(ids,mode)
 }catch{if($('albumMsg'))$('albumMsg').textContent='Альбом недоступен. Проверьте соединение и настройки браузера.'}
}
function setPhotos(ids,mode=photoMode){
 if(!Array.isArray(ids)||shared&&ids.some(id=>!/^[a-f0-9]{64}$/.test(id)))return;
 if(photoMode===mode&&pictureIds.join()===ids.join()&&photoUrl){paintPhoto();return}
 pictureIds=ids;photoMode=mode;photoIndex=0;showSlide()
}
function clearPictures(){
 photoSeq++;pictureIds=[];photoKey='';if(photoUrl)URL.revokeObjectURL(photoUrl);photoUrl='';photoIndex=0;paintPhoto()
}
function paintPhoto(){
 let img=photoUrl?'<img alt="Фото из семейного альбома" src="'+photoUrl+'">':'';
 for(let box of document.querySelectorAll('.photoBox,.albumPreview,.restPhoto')){
 if(box.dataset.url===photoUrl)continue;
 box.dataset.url=photoUrl;
 box.innerHTML=img||(box.classList.contains('restPhoto')?'':ic('Images')+'<span>Добавить фотографии</span>')
 }
 let land=document.querySelector('[data-panel="plans"] .land');
 if(land){land.classList.toggle('realPhoto',!!img);if(land.dataset.url!==photoUrl){land.innerHTML=img;land.dataset.url=photoUrl}}
 if($('picCounter'))$('picCounter').textContent=pictureIds.length?(photoIndex+1)+' / '+pictureIds.length:'Пока нет снимков';
 if($('getPic'))$('getPic').hidden=!photoUrl;
 if($('removePhoto'))$('removePhoto').hidden=!pictureIds.length;
 if($('slideArrows'))$('slideArrows').hidden=pictureIds.length<2;
}
async function showSlide(direction=0){
 slideTime=Date.now();
 if(!pictureIds.length){clearPictures();return}
 photoIndex=(photoIndex+direction+pictureIds.length)%pictureIds.length;
 let id=pictureIds[photoIndex],seq=++photoSeq;
 if(id===photoKey&&photoUrl){paintPhoto();return}
 let url;
 try{
 let blob;
 if(shared){let r=await fetch('/photos/'+id,{headers:{'X-Family-Key':auth},cache:'no-store',signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error();blob=await r.blob()}
 else blob=await localPhoto('get',id);
 url=URL.createObjectURL(blob);
 let img=new Image();img.src=url;await img.decode();
 if(seq!==photoSeq){URL.revokeObjectURL(url);return}
 photoExtension=blob.type==='image/png'?'png':blob.type==='image/webp'?'webp':'jpg';let old=photoUrl;photoKey=id;photoUrl=url;paintPhoto();if(old)URL.revokeObjectURL(old)
 }catch{if(url)URL.revokeObjectURL(url);if(seq===photoSeq){photoKey='';if(photoUrl)URL.revokeObjectURL(photoUrl);photoUrl='';paintPhoto();if($('albumMsg'))$('albumMsg').textContent='Не удалось открыть этот снимок.'}}
}
function gallery(){
 modal('Семейный альбом','<div class="column">'+btn('uploadPics','','albumPreview')+'<div class="heading"><span id="picCounter"></span><div id="slideArrows">'+ib('slide:-1','ChevronLeft','Назад')+ib('slide:1','ChevronRight','Вперёд')+'</div><button id="getPic" class="soft" type="button" aria-label="Скачать фото" data-a="getPic">'+ic('Download')+'</button><button id="removePhoto"  data-a="removePic" class="danger" aria-label="Удалить фото">'+ic('Trash2')+'</button></div><p class="hint">'+(shared?'Оригиналы, включая метаданные, будут доступны всем с кодом общей базы.':'Фото сохраняются только в этом браузере и режиме.')+' До 40 снимков JPG, PNG или WebP по 12 МБ. Копия JSON не включает фото.</p><div id="albumMsg" role="status"></div><div class="flex wrap">'+btn('rest','Фоторамка','soft','Play')+btn('uploadPics',shared?'Добавить в общую базу':'Добавить фото','primary','Plus')+'</div></div>');
 paintPhoto();refreshAlbum()
}
async function addPictures(e){
 let files=Array.from(e.target.files);e.target.value='';
 if(!files.length||albumLoading||!dialog.open||!$('albumMsg'))return;
 albumLoading=true;let result=$('albumMsg'),oldCount=pictureIds.length,skipped=0,ids=pictureIds.slice(),mode=shared?'shared':key();
 try{
 for(let [i,file] of files.entries()){
 if(!dialog.open||!result.isConnected)break;
 result.textContent='Обработка '+(i+1)+' из '+files.length;
 if(ids.length>=40||file.size>12000000||!['image/png','image/jpeg','image/webp'].includes(file.type)){skipped++;continue}
 let u=URL.createObjectURL(file);
 try{
 let img=new Image();img.src=u;await img.decode();
 if(!dialog.open||!result.isConnected)break;
 if(shared)ids=(await api('/photos','POST',file)).ids;
 else{
 let hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('');
 let id=mode+':'+hash;if(!ids.includes(id)){await localPhoto('put',file,id);ids.unshift(id)}
 }
 }catch{skipped++}finally{URL.revokeObjectURL(u)}
 }
 if(shared||mode===key()){photoSeq++;setPhotos(ids,mode)}
 result.textContent='Добавлено '+Math.max(0,ids.length-oldCount)+(skipped?' · не загружено '+skipped:'')+'. Повторы пропущены.'
 }finally{albumLoading=false}
}
function downloadPicture(){
 if(!photoUrl)return;
 let a=document.createElement('a');a.href=photoUrl;a.download='NashDom-photo-'+(photoIndex+1)+'.'+photoExtension;a.click()
}
function removePicture(){
 let id=pictureIds[photoIndex];if(!id)return;
 ask('Удалить фотографию?',shared?'Снимок исчезнет из общего альбома на всех устройствах.':'Снимок исчезнет из альбома этого браузера.','Удалить',async()=>{
 try{if(shared)await api('/photos/'+id+'/remove','POST');else await localPhoto('delete',id);clearPictures();gallery()}catch(e){alert(e.message)}
 },true)
}
function restContent(){
 let d=today(),time=new Date().toTimeString().slice(0,5);
 let upcoming=all('task').filter(x=>!x.done&&(x.date>d||x.date===d&&(!x.time||x.time>=time))).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,2);
 return '<div class="restTime">'+time+'</div><h2>'+cap(fmt(d,{weekday:'long',month:'long',day:'numeric'}))+'</h2>'+(currentWeather()?'<p>'+esc(city.name)+' · '+degree(climate.temp)+'</p>':'')+(reveal&&upcoming.length?'<div class="coming"><b>Ближайшие планы</b>'+upcoming.map(x=>'<div><time>'+(x.date===d?'Сегодня':fmt(x.date))+' '+esc(x.time)+'</time><span class="ellipsis">'+esc(x.title)+'</span></div>').join('')+'</div>':'')
}
function rest(){
 if(dialog.open)dialog.close();let el=$('ambient');if(el.open)return;
 el.innerHTML='<div class="restPhoto"></div><section>'+restContent()+'</section><button autofocus data-a="wake">Коснитесь экрана, чтобы вернуться</button>';
 el.showModal();paintPhoto();slideTime=Date.now();el.onclick=()=>el.close();el.onclose=()=>{markActive();el.innerHTML=''}
}
function installScreen(){
 themeApply();installDrag();$('pictures').onchange=addPictures;
 matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(theme==='auto'){themeApply();if(data)render()}});
 for(let ev of ['pointermove','pointerdown','keydown','wheel','touchstart'])document.addEventListener(ev,markActive,{passive:true});
 document.addEventListener('keydown',()=>{if($('ambient').open)$('ambient').close()});
 document.addEventListener('visibilitychange',markActive);
 setInterval(()=>{
 if(!data||document.hidden)return;
 let active=$('ambient').open;
 if(!active&&idle>0&&!dialog.open&&!editing&&Date.now()-lastInput>=idle*60000)rest();
 if(active&&$('ambient').querySelector('section'))$('ambient').querySelector('section').innerHTML=restContent();
 if(pictureIds.length>1&&!albumLoading&&(active||page==='home'&&!dialog.open&&!editing)&&Date.now()-slideTime>speed*1000)showSlide(1)
 },2000);
 setInterval(()=>{if(data&&!document.hidden)refreshWeather()},60000)
}

if(typeof window!=='undefined')installScreen();
if(shared&&'serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(()=>warning('Поделиться через Android не удалось подключить. Используйте ручную вставку.'));
if(shared)login();else{load();render();setInterval(tick,10000);refreshAlbum();refreshWeather()}

