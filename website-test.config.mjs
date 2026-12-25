const languages = ['en'];
export default {
  ...{
  "prefix": "/",
  "url": "https://ixiehao.github.io/",
  "directory": "website",
  "build": null,
  "breakpoints": [
    440,
    720,
    1050
  ],
  "cards": ".app-card,.data-card",
  "uniform": [
    ".app-card"
  ],
  "notFound": true
},
  grids: [
    { selector: '#video-discovery-grid', columns: [[720, 1], [10000, 2]] },
    { selector: '#media-tools-grid', columns: [[720, 1], [1050, 2], [10000, 3]] },
    { selector: '#everyday-apps-grid', columns: [[720, 1], [10000, 2]] },
    { selector: '.data-grid', columns: [[720, 1], [10000, 2]] },
  ],
  languages
};
