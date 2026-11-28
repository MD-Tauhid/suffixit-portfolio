/**
 * Field Force demo content, ported 1:1 from the original assets/js/main.js.
 * The mock app screens are static markup built on the server, so they are part of the
 * rendered HTML (good for SEO) and the client component only toggles which one is visible.
 * Sample data (names, amounts, times) is placeholder content, as noted in the original README.
 */
const A: string[] =['Rafi Ahmed','Sumi Akter','Karim Uddin','Nadia Islam','Tanvir Hasan'],col: string[] = ['#0072bc','#1fb88a','#8b6cf0','#f5a623','#e5484d'],ini=A.map(n=>n.split(' ').map(x=>x[0]).join(''));
const av=(i: number) =>`<i class="avt" style="background:${col[i]}">${ini[i]}</i>`;
const RT='M30 76 L130 76 L130 166 L270 166 L270 76 L370 76';
const map=(pins: [number, number, number][], big?: boolean) =>`<svg class="mp" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#eaf1f8"/><path d="M-10 238C70 205 140 268 240 214S360 170 410 190V310H-10Z" fill="#cfe4f7"/><rect x="292" y="14" width="84" height="46" rx="10" fill="#d6efdf"/><g fill="#dde7f1"><rect x="18" y="14" width="92" height="44" rx="8"/><rect x="150" y="14" width="100" height="44" rx="8"/><rect x="18" y="96" width="92" height="52" rx="8"/><rect x="150" y="96" width="100" height="52" rx="8"/><rect x="292" y="96" width="84" height="52" rx="8"/></g><g stroke="#fff" stroke-width="11" fill="none"><path d="M0 76H400M0 166H400M130 0V300M270 0V300"/></g><path d="M0 121H400" stroke="#ffe29a" stroke-width="5"/><path d="${RT}" stroke="#0072bc" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".22"/><path d="${RT}" stroke="#0072bc" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 8"><animate attributeName="stroke-dashoffset" to="-20" dur="1s" repeatCount="indefinite"/></path>${pins.map(([x,y,i])=>`<g transform="translate(${x} ${y})"><circle r="${big?12:14}" fill="${col[i]}" stroke="#fff" stroke-width="3"/><text fill="#fff" font-size="9" font-weight="800" text-anchor="middle" dy="3">${ini[i]}</text></g>`).join('')}<circle r="8" fill="#fff" stroke="#0072bc" stroke-width="4"><animateMotion dur="10s" repeatCount="indefinite" path="${RT}"/></circle></svg>`;
const sr='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
const milkSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0072bc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8v4H8z"/><path d="M6 6h12v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z"/><path d="M6 10h12"/></svg>';
const juiceSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b97708" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 2h10l-1 18a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2L7 2Z"/><path d="M6 6h12"/></svg>';
const snackSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#12875f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8 8 8 8"/></svg>';
const cookieSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e5484d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1" fill="#e5484d"/><circle cx="15" cy="10" r="1" fill="#e5484d"/><circle cx="11" cy="15" r="1" fill="#e5484d"/></svg>';
export const phoneScreens: string[] = [
`<div class="mapw">${map([[170,166,1],[200,76,2],[232,166,3]])}</div><div class="sr">${sr}Search agent or outlet</div><div class="chs"><span class="a">All 24</span><span>Active 18</span><span>Idle 6</span></div><div class="sheet"><div class="ag2">${av(0)}<div><b>Rafi Ahmed</b><small>On route · Banani → Gulshan</small></div><em class="lv">● Live</em></div><div class="st3"><div><b>28<u>km/h</u></b><small>Speed</small></div><div><b>82%</b><small>Battery</small></div><div><b>6/9</b><small>Visits</small></div></div><div class="bt">View timeline</div></div>`,
`<div class="ah"><div><small>Saturday, 17 Oct</small><b>Attendance</b></div>${av(0)}</div><div class="c2 geo"><div class="gm"><svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#eaf1f8"/><path d="M0 30H60M30 0V60" stroke="#fff" stroke-width="6"/><circle cx="30" cy="30" r="20" fill="#0072bc" opacity=".15"/><circle cx="30" cy="30" r="5" fill="#0072bc" stroke="#fff" stroke-width="2"/></svg></div><div><b>Banani Outlet</b><small>12 m from outlet</small><em class="vf">● Location verified</em></div></div><div class="rg"><div class="rb"><span id="wt">06:42:18</span><small>Working time</small></div></div><div class="bt g">Check out</div><div class="tl"><div><i class="dt"></i><b>Checked in</b><small>09:02 AM</small><em>On time</em></div><div><i class="dt a"></i><b>Break</b><small>01:10 PM</small><em class="p2">30 min</em></div></div><div class="wk">${['M','T','W','T','F','S','S'].map((d,i)=>`<span><small>${d}</small><i class="${['ok','ok','lt','ok','ok','nw',''][i]}"></i></span>`).join('')}</div>`,
`<div class="ah"><div><small>Gulshan Mart</small><b>New order</b></div><span class="cnt">4</span></div><div class="sr light">${sr}Search products</div><div class="chs"><span class="a">All</span><span>Beverage</span><span>Snacks</span></div>${[[milkSvg,'Fresh Milk 1L','৳ 95',2,'#e2eefb'],[juiceSvg,'Mango Juice 250ml','৳ 35',6,'#fff0d3'],[snackSvg,'Potato Chips 50g','৳ 40',4,'#d6f5e8'],[cookieSvg,'Butter Biscuit','৳ 25',3,'#ffeadf']].map(([e,n,p,q,c])=>`<div class="pr2"><div class="pt" style="background:${c}">${e}</div><div><b>${n}</b><small>${p}</small></div><div class="qt"><i>−</i>${q}<i>+</i></div></div>`).join('')}<div class="cart"><div><small>4 products · 15 pcs</small><b>৳ 635</b></div><div class="bt">Place order</div></div>`,
`<div class="ah"><div><small>Performance</small><b>Insights</b></div><div class="sg"><span>Day</span><span class="a">Week</span><span>Month</span></div></div><div class="kpi"><small>Total sales</small><b>৳ 4,82,500</b><em>▲ 12.4% vs last week</em></div><div class="c2"><div class="bs">${[48,62,40,78,66,90,72].map(h=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="bl">${[...'MTWTFSS'].map(d=>`<span>${d}</span>`).join('')}</div></div><div class="t2"><div class="c2"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" fill="none" stroke="#e3ebf6" stroke-width="5"/><circle cx="18" cy="18" r="14" fill="none" stroke="#0072bc" stroke-width="5" stroke-linecap="round" stroke-dasharray="69 88"/></svg><div><b>78%</b><small>Target</small></div></div><div class="c2"><div><b>142</b><small>Visits</small></div></div></div><div class="c2 tp"><b>Top performers</b>${[[0,92],[1,85]].map(([i,v])=>`<div>${av(i)}<span>${A[i].split(' ')[0]}</span><u><i style="width:${v}%"></i></u>${v}%</div>`).join('')}</div>`];
const st=['ok|Present','ok|Present','lt|Late','ok|Present','ab|Absent'],tms=['09:02 AM','08:55 AM','09:48 AM','09:10 AM','—'];
export const dashboardViews: string[] = [
`<div class="dk"><span><b>24</b>Agents online</span><span><b>138</b>Visits today</span><span><b>56</b>Orders</span></div><div class="dgr"><div class="dmap">${map([[130,166,1],[270,76,2],[60,166,3],[340,76,4]],true)}</div><div class="dls">${[0,1,2,3].map(i=>`<div class="dr">${av(i)}<div>${A[i].split(' ')[0]}<small>${['On route','At outlet','On route','On break'][i]}</small></div><s class="${i==3?'idle':''}"></s></div>`).join('')}</div></div>`,
`<div class="dk"><span><b>21</b>Present</span><span><b>2</b>Late</span><span><b>1</b>Absent</span></div><table class="tbl"><tr><th>Agent</th><th>Check in</th><th>Location</th><th>Status</th></tr>${A.map((n,i)=>{const[c,t]=st[i].split('|');return`<tr><td><div>${av(i)}${n}</div></td><td>${tms[i]}</td><td>${['Banani','Gulshan','Badda','Mirpur','—'][i]}</td><td><span class="pl2 ${c}">${t}</span></td></tr>`}).join('')}</table>`,
`<div class="dk"><span><b>56</b>Orders today</span><span><b>৳ 1.2L</b>Order value</span><span><b>4</b>Pending</span></div><table class="tbl"><tr><th>Order</th><th>Outlet</th><th>Amount</th><th>Status</th></tr>${[['#1042','Banani Outlet','৳ 18,500','Synced','ok'],['#1043','Gulshan Mart','৳ 635','Synced','ok'],['#1044','Badda Store','৳ 9,200','Pending','lt'],['#1045','Mirpur Shop','৳ 14,750','Synced','ok'],['#1046','Uttara Mart','৳ 6,300','New','bl']].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td><span class="pl2 ${r[4]}">${r[3]}</span></td></tr>`).join('')}</table>`,
`<div class="dk"><span><b>৳ 4.8L</b>Weekly sales</span><span><b>78%</b>Target</span><span><b>142</b>Visits</span></div><div class="drp"><div class="dch"><h5>Sales this week</h5><div class="dbs">${[48,62,40,78,66,90,72].map(h=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="dbl">${[...'MTWTFSS'].map(d=>`<span>${d}</span>`).join('')}</div></div><div class="dch"><h5>Top performers</h5><div class="dlg">${[0,1,2].map(i=>`<span><i style="background:${col[i]}"></i>${A[i]}</span>`).join('')}</div></div></div>`];

export const featureTabs: [string, string, string][] =[['Live tracking','See every field agent on the map in real time, with routes, speed and visit status.','24 agents online'],['Smart attendance','Check in and out with location verification, so attendance is always accurate.','Check-in verified'],['Order on the go','Take orders at the outlet and sync them to the office instantly.','Order synced to HQ'],['Reports & insights','Daily, weekly and monthly reports to guide better decisions.','Weekly report ready']];

export interface CoreProductTabIcon {
  label: string;
  paths: string[];
  circle?: boolean;
  rect?: boolean;
}

export interface CoreProductConfig {
  id: string;
  name: string;
  shortName: string;
  domain: string;
  ctaLabel: string;
  ctaHref: string;
  featureTabs: [string, string, string][];
  dashboardViews: string[];
  phoneScreens: string[];
  tabIcons: CoreProductTabIcon[];
  liveTimerSelector?: string;
}

const monitorDashboardViews: string[] = [
  `<div class="dk"><span><b>142</b>Substations live</span><span><b>99.6%</b>Uptime</span><span><b>0</b>Critical faults</span></div><table class="tbl"><tr><th>Feeder Node</th><th>Load</th><th>Voltage</th><th>Status</th></tr><tr><td><b>Substation-A1</b></td><td>78%</td><td>11.2 kV</td><td><span class="pl2 ok">Normal</span></td></tr><tr><td><b>Plant Line-B4</b></td><td>86%</td><td>415 V</td><td><span class="pl2 lt">Peak</span></td></tr><tr><td><b>Chiller Unit-02</b></td><td>62%</td><td>412 V</td><td><span class="pl2 ok">Normal</span></td></tr><tr><td><b>Boiler Bus-C</b></td><td>71%</td><td>11.0 kV</td><td><span class="pl2 ok">Normal</span></td></tr></table>`,
  `<div class="dk"><span><b>14.8 MWh</b>Daily usage</span><span><b>0.98</b>Power factor</span><span><b>-11%</b>Peak waste</span></div><div class="drp"><div class="dch"><h5>Hourly plant load</h5><div class="dbs">${[54,68,72,88,82,64,74].map(h=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="dbl">${['06','09','12','15','18','21','00'].map(d=>`<span>${d}</span>`).join('')}</div></div><div class="dch"><h5>Zone efficiency</h5><div class="dlg"><span><i style="background:#0072bc"></i>Line A · 98%</span><span><i style="background:#1fb88a"></i>Line B · 95%</span><span><i style="background:#8b6cf0"></i>HVAC · 92%</span></div></div></div>`,
  `<div class="dk"><span><b>3</b>Active alerts</span><span><b>18 ms</b>Poll interval</span><span><b>Auto</b>SMS &amp; Push</span></div><table class="tbl"><tr><th>Event</th><th>Zone</th><th>Metric</th><th>Severity</th></tr><tr><td><b>Harmonic drift</b></td><td>Plant B4</td><td>THD 5.8%</td><td><span class="pl2 lt">Warning</span></td></tr><tr><td><b>Temp threshold</b></td><td>TX-09</td><td>76 °C</td><td><span class="pl2 lt">Watch</span></td></tr><tr><td><b>Phase balanced</b></td><td>Main Bus</td><td>±1.2%</td><td><span class="pl2 ok">Cleared</span></td></tr><tr><td><b>Backup sync</b></td><td>UPS Grid</td><td>100%</td><td><span class="pl2 ok">Ready</span></td></tr></table>`,
  `<div class="dk"><span><b>30d</b>Audit logs</span><span><b>100%</b>ISO 50001</span><span><b>PDF</b>Export ready</span></div><div class="drp"><div class="dch"><h5>Monthly savings</h5><div class="dbs">${[42,58,64,75,80,86,94].map(h=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="dbl">${[...'JFMAMJJ'].map(d=>`<span>${d}</span>`).join('')}</div></div><div class="dch"><h5>Compliance</h5><div class="dlg"><span><i style="background:#1fb88a"></i>Zero downtime</span><span><i style="background:#0072bc"></i>Scheduled PM</span><span><i style="background:#f5a623"></i>Cost optimized</span></div></div></div>`
];

const monitorPhoneScreens: string[] = [
  `<div class="ah"><div><small>Live Telemetry</small><b>Grid Monitor</b></div><em class="lv">● Live</em></div><div class="kpi"><small>Active Plant Load</small><b>482.6 kW</b><em>▲ 98.4% Power Factor</em></div><div class="c2"><div class="bs">${[58,72,66,88,76,82,69].map(h=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="bl">${['M','T','W','T','F','S','S'].map(d=>`<span>${d}</span>`).join('')}</div></div><div class="tl"><div><i class="dt"></i><b>Substation A1</b><small>11.2 kV · 64 °C</small><em>Normal</em></div><div><i class="dt a"></i><b>Plant Line B4</b><small>415 V · 86% load</small><em class="p2">Peak</em></div></div>`,
  `<div class="ah"><div><small>Energy Analytics</small><b>Consumption</b></div><div class="sg"><span>Day</span><span class="a">Week</span><span>Month</span></div></div><div class="kpi"><small>Weekly Energy</small><b>103.6 MWh</b><em>▼ 11.2% vs baseline</em></div><div class="t2"><div class="c2"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" fill="none" stroke="#e3ebf6" stroke-width="5"/><circle cx="18" cy="18" r="14" fill="none" stroke="#1fb88a" stroke-width="5" stroke-linecap="round" stroke-dasharray="80 88"/></svg><div><b>98%</b><small>Efficiency</small></div></div><div class="c2"><div><b>৳ 1.8L</b><small>Saved</small></div></div></div><div class="c2 tp"><b>Top zones</b><div><i class="avt" style="background:#0072bc">A</i><span>Line A</span><u><i style="width:94%"></i></u>94%</div><div><i class="avt" style="background:#1fb88a">B</i><span>Line B</span><u><i style="width:88%"></i></u>88%</div></div>`,
  `<div class="ah"><div><small>Threshold Watch</small><b>Fault Alerts</b></div><span class="cnt">3</span></div><div class="chs"><span class="a">All 3</span><span>Watch 2</span><span>Cleared 1</span></div><div class="tl"><div><i class="dt a"></i><b>Harmonic Drift</b><small>Plant B4 · 2m ago</small><em class="p2">Warning</em></div><div><i class="dt a"></i><b>TX-09 Thermal</b><small>76 °C · 14m ago</small><em class="p2">Watch</em></div><div><i class="dt"></i><b>Voltage Surge</b><small>Feeder 2 · 1h ago</small><em>Cleared</em></div></div><div class="bt">Acknowledge alerts</div>`,
  `<div class="ah"><div><small>Audit &amp; Compliance</small><b>Shift Logs</b></div><em class="vf">● Synced</em></div><div class="rg"><div class="rb"><span>99.6%</span><small>Grid availability</small></div></div><div class="tl"><div><i class="dt"></i><b>Morning Shift</b><small>08:00 AM · Signed</small><em>Passed</em></div><div><i class="dt"></i><b>ISO 50001 Export</b><small>PDF &amp; CSV ready</small><em>Verified</em></div></div><div class="bt g">Download report</div>`
];

const callCenterDashboardViews: string[] = [
  `<div class="dk"><span><b>32</b>Agents active</span><span><b>4</b>In queue</span><span><b>18s</b>Avg wait</span></div><table class="tbl"><tr><th>Caller</th><th>Queue</th><th>Wait</th><th>Status</th></tr><tr><td><b>+880 1711-204</b></td><td>Enterprise</td><td>00:12</td><td><span class="pl2 ok">Connected</span></td></tr><tr><td><b>+880 1819-883</b></td><td>Billing</td><td>00:24</td><td><span class="pl2 bl">Ringing</span></td></tr><tr><td><b>+880 1912-551</b></td><td>Support</td><td>00:09</td><td><span class="pl2 ok">Connected</span></td></tr><tr><td><b>+880 1670-310</b></td><td>VIP Desk</td><td>00:05</td><td><span class="pl2 ok">Connected</span></td></tr></table>`,
  `<div class="dk"><span><b>94.2%</b>SLA met</span><span><b>3m 12s</b>Avg handle</span><span><b>89%</b>FCR rate</span></div><table class="tbl"><tr><th>Agent</th><th>State</th><th>Calls</th><th>CSAT</th></tr>${A.slice(0,4).map((n,i)=>`<tr><td><div>${av(i)}${n}</div></td><td><span class="pl2 ${i===3?'lt':'ok'}">${i===3?'Wrap-up':'On call'}</span></td><td>${[34,29,31,24][i]}</td><td><b>${['4.9','4.8','4.9','4.7'][i]}</b></td></tr>`).join('')}</table>`,
  `<div class="dk"><span><b>128</b>Tickets today</span><span><b>14</b>Escalated</span><span><b>Auto</b>CRM Pop</span></div><table class="tbl"><tr><th>Ticket</th><th>Account</th><th>Channel</th><th>Status</th></tr><tr><td><b>#CC-4821</b></td><td>Metro Retail</td><td>Voice + IVR</td><td><span class="pl2 ok">Synced</span></td></tr><tr><td><b>#CC-4822</b></td><td>Apex Foods</td><td>WhatsApp</td><td><span class="pl2 bl">Open</span></td></tr><tr><td><b>#CC-4823</b></td><td>Delta Textile</td><td>Voice</td><td><span class="pl2 ok">Resolved</span></td></tr><tr><td><b>#CC-4824</b></td><td>Prime Bank</td><td>Email + Voice</td><td><span class="pl2 lt">Pending</span></td></tr></table>`,
  `<div class="dk"><span><b>100%</b>Recorded</span><span><b>96.2%</b>QA Score</span><span><b>Live</b>Barge-in</span></div><div class="drp"><div class="dch"><h5>Daily call volume</h5><div class="dbs">${[52,70,84,92,78,66,58].map(h=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="dbl">${[...'MTWTFSS'].map(d=>`<span>${d}</span>`).join('')}</div></div><div class="dch"><h5>Sentiment mix</h5><div class="dlg"><span><i style="background:#1fb88a"></i>Positive · 82%</span><span><i style="background:#0072bc"></i>Neutral · 14%</span><span><i style="background:#f5a623"></i>Escalated · 4%</span></div></div></div>`
];

const callCenterPhoneScreens: string[] = [
  `<div class="ah"><div><small>Omnichannel Desk</small><b>Live Queue</b></div><em class="lv">● 32 Online</em></div><div class="kpi"><small>Active Calls</small><b>28 Concurrent</b><em>Avg Wait: 18 sec</em></div><div class="chs"><span class="a">All 28</span><span>VIP 6</span><span>Queue 4</span></div><div class="tl"><div><i class="dt"></i><b>+880 1711-204</b><small>Enterprise · 01:42</small><em>Active</em></div><div><i class="dt a"></i><b>+880 1819-883</b><small>Billing · 00:24</small><em class="p2">Queued</em></div></div><div class="bt">Open supervisor view</div>`,
  `<div class="ah"><div><small>Performance</small><b>Agent SLA</b></div>${av(1)}</div><div class="t2"><div class="c2"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" fill="none" stroke="#e3ebf6" stroke-width="5"/><circle cx="18" cy="18" r="14" fill="none" stroke="#0072bc" stroke-width="5" stroke-linecap="round" stroke-dasharray="83 88"/></svg><div><b>94%</b><small>SLA</small></div></div><div class="c2"><div><b>3m 12s</b><small>AHT</small></div></div></div><div class="c2 tp"><b>Top agents</b>${[[0,96],[1,92]].map(([i,v])=>`<div>${av(i)}<span>${A[i].split(' ')[0]}</span><u><i style="width:${v}%"></i></u>${v}%</div>`).join('')}</div>`,
  `<div class="ah"><div><small>CRM Screen Pop</small><b>Ticket #4821</b></div><span class="cnt">CRM</span></div><div class="sheet" style="position:static;margin-top:8px"><div class="ag2">${av(2)}<div><b>Metro Retail Ltd</b><small>Enterprise SLA · Dhaka</small></div><em class="vf">● Verified</em></div><div class="st3"><div><b>14</b><small>Orders</small></div><div><b>4.9★</b><small>CSAT</small></div><div><b>0</b><small>Open</small></div></div><div class="bt">Log call disposition</div></div>`,
  `<div class="ah"><div><small>Quality Assurance</small><b>Recordings</b></div><em class="vf">● 96.2% QA</em></div><div class="kpi"><small>Weekly Calls Handled</small><b>4,280 Calls</b><em>▲ 89% First-Call Resolution</em></div><div class="c2"><div class="bs">${[52,70,84,92,78,66,58].map(h=>`<i style="--h:${h}%"></i>`).join('')}</div><div class="bl">${[...'MTWTFSS'].map(d=>`<span>${d}</span>`).join('')}</div></div><div class="bt g">Export QA summary</div>`
];

export const coreProducts: CoreProductConfig[] = [
  {
    id: "ffms",
    name: "Field Force Management",
    shortName: "Field Force",
    domain: "ffms.suffixit.com",
    ctaLabel: "Request FFMS demo →",
    ctaHref: "/products/field-force",
    featureTabs,
    dashboardViews,
    phoneScreens,
    liveTimerSelector: "#wt",
    tabIcons: [
      { label: "Track", paths: ["M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"], circle: true },
      { label: "Attendance", paths: ["M8 3v4M16 3v4M8.5 13l2.5 2.5 4.5-5"], rect: true },
      { label: "Orders", paths: ["M5 8h14l-1 12H6z", "M9 8a3 3 0 0 1 6 0"] },
      { label: "Insights", paths: ["M5 20V10M12 20V4M19 20v-7"] },
    ],
  },
  {
    id: "industry-monitoring",
    name: "Industry Analysis & Monitoring",
    shortName: "Industry Analysis & Monitoring",
    domain: "monitor.suffixit.com",
    ctaLabel: "Request Monitoring demo →",
    ctaHref: "/products/transformer-monitoring",
    featureTabs: [
      ["Live grid telemetry", "Monitor transformer load, voltage, and harmonic health across substations in real time.", "142 substations live"],
      ["Energy & load analytics", "Track kWh consumption, peak demand spikes, and power factor efficiency per plant.", "98.4% power factor"],
      ["Fault & threshold alerts", "Instant SMS, push, and dashboard alerts on overload, phase loss, or thermal drift.", "0 critical faults"],
      ["Automated audit logs", "Generate shift-wise compliance reports, downtime logs, and predictive maintenance.", "ISO 50001 ready"],
    ],
    dashboardViews: monitorDashboardViews,
    phoneScreens: monitorPhoneScreens,
    tabIcons: [
      { label: "Telemetry", paths: ["M3 12h4l3-7 4 14 3-7h4"] },
      { label: "Energy", paths: ["M13 2L4 14h7l-1 8 9-12h-7l1-8z"] },
      { label: "Alerts", paths: ["M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9", "M13.7 21a2 2 0 0 1-3.4 0"] },
      { label: "Reports", paths: ["M5 20V10M12 20V4M19 20v-7"] },
    ],
  },
  {
    id: "call-center",
    name: "Call Center Product",
    shortName: "Call Center Product",
    domain: "contact.suffixit.com",
    ctaLabel: "Request Call Center demo →",
    ctaHref: "/contact",
    featureTabs: [
      ["Live queue & routing", "Smart ACD routing, IVR call flows, and real-time queue monitoring across all voice trunks.", "32 agents active"],
      ["Agent & SLA tracking", "Monitor average handle time, first-call resolution, and live agent availability.", "94.2% SLA met"],
      ["CRM & ticket sync", "Auto-pop caller profiles, log dispositions, and escalate support tickets instantly.", "Ticket #4821 synced"],
      ["Call recordings & QA", "Review call recordings, sentiment metrics, and supervisor barge-in analytics.", "QA score 96.2%"],
    ],
    dashboardViews: callCenterDashboardViews,
    phoneScreens: callCenterPhoneScreens,
    tabIcons: [
      { label: "Queue", paths: ["M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"] },
      { label: "Agents", paths: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"] },
      { label: "Tickets", paths: ["M4 5h16v14H4z", "M8 10h8M8 14h5"] },
      { label: "QA", paths: ["M5 20V10M12 20V4M19 20v-7"] },
    ],
  },
];
