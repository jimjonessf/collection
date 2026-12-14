# collection

The Collection: Jim's records and CDs, embedded at mrjonessf.com/music.

## Two versions, one set of data

| Version | File | Test page |
|---|---|---|
| **Black (live)** | `collection.js` (loaded by the Squarespace code block) | `index.html` |
| Classic white (alternative) | `classic.js` | `classic.html` |

Both read the same files in `data/` and `weekly/` (albums, artists, covers, ratings, song ratings, concerts, new releases), so every collection update shows on both.

`collection.js` is generated: `classic.js` is the shared site code, `black.css` is the black look and `black_extras.js` adds the black home page's filter column. After changing any of them, run `python3 build_black.py`.

To switch the live site back to the white version, change the script in the Squarespace code block from `collection.js` to `classic.js`.
