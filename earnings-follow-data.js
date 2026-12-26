// Editorial schedule, Beijing time. Estimates are windows, not announced release dates.
// Source: content/2027-01-earnings/data.json; reviewed 2026-12-16.
// All public cards use the same 14-day window. Dates alone never imply publication.
// Add review only after an actual article is published: {published:true,url:"./...",publishedOn:"YYYY-MM-DD"}.
window.SugarEarnings = {
  "checked": "2026-12-16",
  "companies": {
    "shop": {"start":"2027-02-10","end":"2027-02-10","confirmed":false,"source":"https://stockanalysis.com/stocks/shop/statistics/","checked":"2026-12-22","review":null},
    "tsm": {
      "start": "2027-01-11",
      "end": "2027-01-15",
      "confirmed": false,
      "source": "https://investor.tsmc.com/english/financial-calendar",
      "checked": "2026-12-16",
      "review": null
    },
    "nflx": {
      "start": "2027-01-22",
      "end": "2027-01-22",
      "confirmed": true,
      "source": "https://ir.netflix.net/investor-news-and-events/financial-releases/press-release-details/2026/Netflix-to-Announce-Fourth-Quarter-2026-Financial-Results/default.aspx",
      "checked": "2026-12-16",
      "review": null
    },
    "msft": {
      "start": "2027-01-26",
      "end": "2027-01-30",
      "confirmed": false,
      "source": "https://www.microsoft.com/en-us/investor/faq",
      "checked": "2026-12-16",
      "review": null
    },
    "meta": {
      "start": "2027-01-26",
      "end": "2027-01-30",
      "confirmed": false,
      "source": "https://investor.atmeta.com/investor-events/",
      "checked": "2026-12-16",
      "review": null
    },
    "tsla": {
      "start": "2027-01-26",
      "end": "2027-01-30",
      "confirmed": false,
      "source": "https://ir.tesla.com/",
      "checked": "2026-12-16",
      "review": null
    },
    "aapl": {
      "start": "2027-01-26",
      "end": "2027-01-30",
      "confirmed": false,
      "source": "https://www.apple.com/investor/earnings-call/",
      "checked": "2026-12-16",
      "review": null
    },
    "sbux": {
      "start": "2027-01-25",
      "end": "2027-01-30",
      "confirmed": false,
      "source": "https://s203.q4cdn.com/326826266/files/content_files/Q4-FY26-SBUX-Transcript.pdf",
      "checked": "2026-12-16",
      "review": null
    },
    "visa": {
      "start": "2027-01-28",
      "end": "2027-02-02",
      "confirmed": false,
      "source": "https://investor.visa.com/events-calendar/",
      "checked": "2026-12-16",
      "review": null
    },
    "googl": {
      "start": "2027-02-03",
      "end": "2027-02-05",
      "confirmed": false,
      "source": "https://abc.xyz/investor/",
      "checked": "2026-12-16",
      "review": null
    },
    "amzn": {
      "start": "2027-02-02",
      "end": "2027-02-06",
      "confirmed": false,
      "source": "https://ir.aboutamazon.com/overview/default.aspx",
      "checked": "2026-12-16",
      "review": null
    },
    "pltr": {
      "start": "2027-02-02",
      "end": "2027-02-06",
      "confirmed": false,
      "source": "https://investors.palantir.com/events",
      "checked": "2026-12-16",
      "review": null
    },
    "dis": {
      "start": "2027-01-25",
      "end": "2027-02-09",
      "confirmed": false,
      "source": "https://investors.thewaltdisneycompany.com/overview/default.aspx",
      "checked": "2026-12-16",
      "review": null
    },
    "pypl": {
      "start": "2027-02-02",
      "end": "2027-02-02",
      "confirmed": false,
      "source": "https://investor.pypl.com/news-and-events/events/default.aspx",
      "checked": "2026-12-16",
      "review": null
    }
  }
};


// Use Beijing calendar days for both the list and the detail page.
window.SugarEarnings.todayISO = function todayISO(){const parts=new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-');};
window.SugarEarnings.isPreheat = (id,today=window.SugarEarnings.todayISO())=>{
  const event=window.SugarEarnings.companies[id];
  if(!event?.start||!event.end||event.review?.published)return false;
  const preview=window.SugarDevbox?.phaseFor(id);
  if(preview!==undefined)return preview==='preheat';
  const daysUntilStart=(Date.parse(event.start)-Date.parse(today))/86400000;
  return daysUntilStart<=14 && today<=event.end;
};
