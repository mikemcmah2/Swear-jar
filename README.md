# Swear Jar

A family swear jar. When someone slips up, the kids who heard it get paid. One shared jar syncs across every phone (Supabase), and payouts can be all at once or partial — pick which kids, and how much.

Web version: https://mikemcmah2.github.io/Swear-jar/ (same `index.html`).

## iOS app
Requires Node 22+ and Xcode.

```
npm install
npm run sync      # copies the web app into www/ and syncs the iOS project
npm run open      # opens Xcode
```

In Xcode: Product → Archive → Distribute App → App Store Connect. Signing uses team 79ZWZ73ZXF.

- Bundle ID: `com.checkridesbymike.swearjar`
- Store listing: `store/APP-STORE-LISTING.md`
- Privacy/support: https://mikemcmah2.github.io/swearjar/
