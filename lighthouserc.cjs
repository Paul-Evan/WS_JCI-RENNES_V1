module.exports = {
  ci: {
    collect: {
      url: [
        'http://127.0.0.1:4173/',
        'http://127.0.0.1:4173/contact',
        'http://127.0.0.1:4173/rennes-2028',
      ],
      numberOfRuns: 3,
      settings: {
        chromeFlags: '--headless --no-sandbox',
        formFactor: 'mobile',
      },
    },
    assert: {
      assertions: {
        'categories:performance': [
          'error',
          {
            minScore: 0.9,
            aggregationMethod: 'median',
          },
        ],
        'categories:accessibility': [
          'error',
          {
            minScore: 0.9,
            aggregationMethod: 'median',
          },
        ],
        'categories:best-practices': [
          'error',
          {
            minScore: 0.9,
            aggregationMethod: 'median',
          },
        ],
        'categories:seo': [
          'warn',
          {
            minScore: 0.9,
            aggregationMethod: 'median',
          },
        ],
        'largest-contentful-paint': [
          'error',
          {
            maxNumericValue: 2500,
            aggregationMethod: 'median',
          },
        ],
        'cumulative-layout-shift': [
          'error',
          {
            maxNumericValue: 0.1,
            aggregationMethod: 'median',
          },
        ],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: './test-results/lighthouse',
    },
  },
};
