---
name: hyperzod-html-section
description: Upload or edit a Custom HTML ("Custom Code") section on a Maale HaMishlohim page, or change a section's design or settings (visibility, serviceable zone, position), through the Hyperzod admin page builder in David's Chrome (Claude in Chrome). Covers store pages (hero / SEO / tips blocks, <slug>-hero.html, <slug>-seo.html) and the home feed ("Discovery page" promo blocks, <name>-home.html). Use when David asks to upload, paste, publish, update, hide or move a section on a store or on the home page, or to back up, verify or roll back a live section.
---

# Hyperzod HTML section: upload through the admin page builder

Sources: David's screen recording "איך לעלות סקשן html לחנות?" (28.11.2026, 80 s, no audio), plus a read-only walk through the admin and the public API on the same day. Steps that nobody has done on camera yet are marked **(unverified)**. If the UI looks different (Hyperzod ships builds often), take screenshots, continue carefully, and update this file afterwards.

## Safety rules (read first)

- **What David's standing approval covers:** uploading the sections he asks for, and the design or settings changes he asks for. Nothing else: no other store, no other section, and no Discovery-page or theme change he did not ask for. The request must come from David in chat.
- **Never delete or replace an existing section without his confirmation for that exact section.** A request that names the store and the block (for example "update the HaPardes hero with the new text") counts. Anything else: show him what is there now and ask.
- **Back up before you overwrite.** Run the backup snippet below. It saves every live Custom HTML block of the page to the scratchpad. If the live HTML differs in content from the repo file, David may have edited it in the admin himself. On 28.11 the live Dalia home promo had a shorter title than `dalia-home.html`. Tell him and ask before you replace it.
- **Never enter credentials.** If the admin shows a login page, stop and ask David to log in.
- **Never accept terms, prompts or dialogs.** Do not use **North** (Hyperzod's AI) or **Studio**. A "Leave site?" dialog means unsaved changes: stop and report it.
- Work only in a tab you opened. Never touch David's other tabs. Close your tab at the end with nothing left unsaved.
- **Report** what was published, where and how it was verified (see "Report" at the end). The section is still delivered to David as a file **and** as code in chat (CLAUDE.md), even when we upload it ourselves.

## Map of the admin

- **Admin:** `https://xcfqtqgd.hyperzod.app`. The left sidebar has Dashboard, Orders, Merchants, Chat, Customers, Promotions, Analytics, **Theme**, Settings, Apps and Plans. **Theme** opens the page builder at `https://xcfqtqgd.hyperzod.app/page-builder`. It shows a grey skeleton for 5–10 s, and the preview loads later than the section list.
- **The builder is a cross-origin iframe** (`#page-builder-iframe`, served from cdn-pagebuilder.hyperzod.app). `find`, `read_page` and `javascript_tool` see only the outer admin shell. Drive the builder with `computer` screenshots, zooms and coordinate clicks. Use coordinates from the latest screenshot frame only, and never coordinates from this file. The iframe's src carries a session token: never print, copy, log or open it.
- **Top bar, left to right:**
  - exit icon (←]);
  - **page selector** (an icon, the page name and ⌄);
  - **North** (AI, do not use);
  - device preview buttons: desktop, full screen, mobile;
  - undo and redo;
  - **View** (eye icon);
  - **Save**. It is grey and disabled when there is nothing to save, and black when there are unsaved changes.
- **Left rail.** Hovering over it expands the labels and can cover the panel, so move the mouse away before taking a screenshot.
  - **Sections** (`?sidebar=sections`).
  - **Add elements** (`addElements`).
  - **Assets** (`addAssets`): an image library we do not use, because our media lives on GitHub Pages.
  - **Studio**: a full-screen media/AI tool. Do not use it; it has a "Back" link.
  - **Theme settings** (gear): Logo, Color Schemes, Header & Footer, Animations, Custom Code, Social Media. Its **Custom Code** item holds the site-wide "Custom HTML head / Custom HTML Footer / Custom CSS" fields, grouped as Global and Web (and App, per CLAUDE.md; not seen on 28.11). Those fields load `global-cdn.css` and `custom-footer.js` (per CLAUDE.md; the editors were not opened). **Never edit it with this skill.**
- **Page selector:**
  - **Home page**: only the welcome banner.
  - **Discovery page**: the home feed of the site and the app. **The builder opens here by default** (both times on 28.11).
  - **Merchant page**: opens the **Select Merchant** modal ("Search merchants here", newest stores first). Click the store. The selector then shows a store icon and the store name.
- **Direct link to a store page** (verified 28.11):
  `https://xcfqtqgd.hyperzod.app/page-builder?sidebar=sections&query=merchant_id%3D<MERCHANT_ID>%26key%3DMerchantHomePage%26type%3DMerchantHomePage`
  The merchant id is the last segment of the store link `/he/m/<slug>/<id>`. While the page loads, the selector shows scrambled text; wait until it shows the store name.
  **For looking only (2.1.2027):** from this link every Save failed four times with the toast "Failed to save all changes" and nothing was written. The same paste saved at once after opening `/page-builder` and choosing the store in the selector. Use the selector whenever you are going to save.
- **Section rows.** Each row shows an icon and the type name. Every Custom HTML block is listed as "Custom Code", with nothing per store, so identify blocks by their position and with the API.
  - Hovering over a row shows 👁 (visibility) and ⋮⋮ (drag handle).
  - Hidden rows are grey with a crossed-out eye.
  - Clicking a row opens the section panel: ← back, the name, ✎ rename, and 🗑 **delete**. The preview scrolls to the section and outlines it with a blue "× Custom Code" tag.
  - The **Custom Code** panel has **Edit Custom HTML**, **Serviceable z… / All visitors ›** and **Edit Custom CSS** ("Add custom style to customize this section.").
- **Store page layout** (the standard used on about 20 stores):
  1. Header (global)
  2. Cover
  3. **Custom Code: the hero** (`<slug>-hero.html`)
  4. Product Recommendation (hidden)
  5. Merchant Products
  6. **Custom Code: the SEO block** (`<slug>-seo.html`)
  7. Footer (global)

  Dalia and Pasta Basta have a third Custom Code right under the hero (`dalia-tips.html`; `#mh-info-pasta-basta`). Some stores have only a hero (patricks, mifgash-hasheikh, roladin), and some have none (06, shibolet-hasharon, davidov).
- **Discovery page:** Custom Code blocks sit between the collections:
  - home-film hero (172267, first);
  - Katsefet promo (281007);
  - Dagei Yahalom promo (281008, `dagei-yahalom-home.html`, under "מכולות וסופרים"; it held the Dalia promo until 2.12);
  - Goa promo (274175);
  - two hidden legacy script blocks (168865, 197545).

  A stray copy of the Patricks hero (274135) sat at the very end until it was deleted on 28.11.

## Public read API (no login)

- **Store page:** `curl -s "https://api.hyperzod.app/public/v1/page-builder/client/page/merchant?tenant_id=6848&merchant_id=<id>&locale=he"`
  - `data.id` is the page id.
  - `data.sections[]` holds `{id, type, is_visible, sort_order, scope, attributes:[{key:"CustomHTML"|"CustomCSS", value}]}`.
  - The section `id` is the N in `div.CustomHTML--N` on the site.
  - **`data.id == 41659` means the shared MerchantHomePage template**: the store has no page of its own yet (only Cover, Product Recommendation and Merchant Products).
- **Discovery page:** `curl -s -H 'X-Tenant: www.maalehamishlohim.co.il' 'https://api.hyperzod.app/store/v1/boot?locale=he'`. Read `data.page_builder_boot.primaryPages[]` where `key == "DiscoveryPage"`.
- **What is stored:** the stored CustomHTML is exactly what was pasted (the repo file minus its trailing newline; verified on rico-salad and hapardes-seo). `scope` null or `{"mode":"all"}` means All visitors.
- **Do not trust `updated_at`.** The page's `updated_at` does not change when a section is edited, so compare content, not dates.

**Backup and compare snippet.** It lists the sections, saves every Custom HTML block as `CustomHTML--<id>.html` next to `page.json`, and marks rows identical to the given repo files. Run it before you change anything (that is the backup) and again after Save (that is the check).

```bash
SP=<this session's scratchpad>; M=<merchant_id>; D="$SP/pb-$M-$(date +%d%m-%H%M)"; mkdir -p "$D"
curl -s "https://api.hyperzod.app/public/v1/page-builder/client/page/merchant?tenant_id=6848&merchant_id=$M&locale=he" -o "$D/page.json"
# Discovery page instead: curl -s -H 'X-Tenant: www.maalehamishlohim.co.il' 'https://api.hyperzod.app/store/v1/boot?locale=he' -o "$D/page.json"
node -e '
const fs=require("fs"),path=require("path"),[j,...files]=process.argv.slice(1),d=JSON.parse(fs.readFileSync(j)).data;
const p=d.page_builder_boot?d.page_builder_boot.primaryPages.find(x=>x.key=="DiscoveryPage"):d;
console.log("page",p.id,p.key,p.id==41659?"= SHARED TEMPLATE (store has no page of its own)":"","merchant",p.merchant_id);
for(const s of p.sections){const h=((s.attributes.find(a=>a.key=="CustomHTML")||{}).value||"").trim();
 if(s.type=="CustomHTML")fs.writeFileSync(path.join(path.dirname(j),"CustomHTML--"+s.id+".html"),h+"\n");
 const same=files.filter(f=>fs.readFileSync(f,"utf8").trim()===h).map(f=>path.basename(f));
 console.log(s.sort_order,s.type,s.id,s.is_visible?"":"HIDDEN",(h.match(/id="(mh-[^"]+)"/)||[])[1]||"",same.length?"== "+same:"");}
' "$D/page.json" /Users/sanjeebtwo/maale-css/<slug>-hero.html /Users/sanjeebtwo/maale-css/<slug>-seo.html
```

## Before you start

1. **The file is final.** It sits in the repo root and follows the hero/SEO template ("תבנית בלוק ההירו/SEO" in `DESIGN_METHOD.md` §1.2). It passed the pre-delivery render check (`capture/hero-pardes-26.11/render.mjs`). Its media is live: `curl -sI https://davidebug10.github.io/maale-css/<slug>-hero.mp4` returns 200. Never paste HTML copied from the live DOM; DESIGN_METHOD has a pitfall about this (`data-mhh-kick`, prefixed selectors).
2. **Back up the live page** with the snippet. Note which row is the target (hero = the first Custom Code after Cover; SEO = the last one before Footer) and what it holds now.
3. **Chrome:** load the tools in one ToolSearch call (`tabs_context_mcp`, `tabs_create_mcp`, `navigate`, `computer`, `tabs_close_mcp`). Call `tabs_context_mcp` first, then work in a new tab. David's Chrome window must be in front: in a background window, clicks and screenshots freeze (DESIGN_METHOD §5.6).

## Upload or replace a section (the flow in David's video)

1. **Open the builder.** Open `https://xcfqtqgd.hyperzod.app/merchants`, click **Theme** in the sidebar, and wait for the section list. The builder opens in a **new tab**; work there. For a store, you can open the direct store link instead and skip steps 2–3.
   - **If the section list or the preview does not scroll:** close the builder tab and come back through admin → **Theme**, which opens a fresh tab where scrolling works. David, 28.11: "זה חוזר לפעמים". It happened in a tab opened by a direct link to `/page-builder`, after a window resize.
2. **Pick the page.** In the page selector, choose **Merchant page**, then click the store in **Select Merchant**. For a home-feed promo, stay on **Discovery page**.
3. **Confirm the page.** The selector shows the store name (or "Discovery page"), and the section list matches the API backup. Pasting while the builder still shows the Discovery page puts a store block on the home page.
4. **Open the block.** Click the target **Custom Code** row and check that the blue tag outlines the expected block in the preview. In the builder preview, the hero video can stay black; that is normal.
5. **Open the editor.** Click **Edit Custom HTML**. The modal reads "**Custom HTML** — Enter your custom HTML code below." It has a code editor with line numbers and folding (it looks like CodeMirror), and **Cancel**, **Save and Apply** and ×.
6. **Replace the code.** David clicks into the code, selects all and pastes. For Claude (verified 29.11 on Milk's hero + about):
   - **David's Chrome runs on HIS computer.** `pbcopy` on this Mac does not reach it: the extension's `cmd+v` pastes **David's** clipboard (29.11 his own text landed in the editor; Cancel, nothing saved).
   - **Exception, verified 28.12:** the Mac mini's Chrome (deviceId 6a7ded49) runs on the same computer as the session. There `LANG=he_IL.UTF-8 pbcopy < <file>`, then click into the code, `cmd+a`, `cmd+v` works. Check `pbpaste | wc -c` first and put the old content back afterwards.
   - **Typing is out:** the editor auto-closes tags (verified 29.11: typing `<b>y` added `</b></i>`).
   - **What works:**
     1. Push the file first; it is fetched from GitHub Pages.
     2. Back up David's clipboard. In the admin page (`javascript_tool`, top document), create a hidden `<textarea id="mh-clipbak">` and focus it. Press `key` "cmd+v". Store the textarea's value in `window.__mhClipBak`. Report only its length; never print it.
     3. Put the file in the clipboard. `fetch('https://davidebug10.github.io/maale-css/<file>?v=' + Date.now(), {cache:'no-store'})` (with an AbortController timeout), strip the trailing newline, put it in the textarea and `select()` it, then press `key` "cmd+c". This is a native copy, not the Clipboard API.
     4. Paste. Click inside the code text (not the gutter), press "cmd+a", then "cmd+v". Zoom: the first and last lines must match the file.
     - In `javascript_tool` use top-level `await`: an async function in parentheses returns `{}` before it ends, and the next key press copies the old text (2.1.2027). Compare a SHA-256 of the textarea with the file before "cmd+c".
     5. Restore the clipboard at the end. `sessionStorage.setItem` the backup, navigate the tab to another admin page (this kills any pending clipboard promise), put the backup in a hidden textarea, select it, press "cmd+c", then remove the textarea and the sessionStorage item.
   - **Check every clipboard step, and keep the backup until it passes** (17.12): after each `cmd+c`, focus a second hidden textarea, press `cmd+v` and compare its value with what you copied. Keep the backup in `localStorage` (not only in `window`, which a navigation clears), and delete it only after the restore check passes.
   - **After `navigate`, keys do not reach the page until a screenshot or a click** (17.12, `/merchants`): `javascript_tool` showed the textarea focused, but no `keydown` reached the document, so `cmd+c` / `cmd+v` silently did nothing (the check paste came back empty) and the clipboard was not restored. Take a `screenshot` of the tab first, then send the keys. In the builder this never showed up, because a row was clicked before any key.
   - **`navigator.clipboard.writeText` hangs** while David's Chrome window is in the background (`document.visibilityState` "hidden"; the evaluate timed out after 45 s). Do not use it, and navigate away afterwards so a pending call cannot overwrite the restored clipboard.
   - If pasting does not work at all: **Cancel** and ask David to paste it himself. You can then do steps 7–8, or he does them, and you verify.
7. **Save and Apply.** The modal closes, the preview re-renders, and the top **Save** turns black. **Nothing is live yet.** Save stays grey until something actually changes. In the video, David added one space to enable it, and that space is still live in the HaPardes hero (block 288100).
8. **Second block.** If David asked for a second block (the SEO), repeat steps 4–7 for it: ← back to the list, then click the other Custom Code row. One Save should carry both **(unverified)**.
9. **Save.** Click **Save** at the top right. The toast "**Changes saved successfully!** Page and settings changes are now live." appears and Save turns grey again. This is the publish: the page builder has no separate Publish step.
10. **Finish.** Run the snippet again and do the checks below. Then close the tab.

## Add a new Custom Code section (verified 4.12 by Claude on מיני 06 and דוידוב)

**Verified flow (4.12):**
1. Open the store page with the direct link.
2. Click **Add elements** in the rail, then **click** the **Custom Code** tile. Dragging is not needed.
3. The new "Custom Code" row is **appended after Merchant Products, above Footer**, which is the SEO position. Its panel opens at once, and **Save** turns black.
4. Click **Edit Custom HTML**. The editor opens with Hyperzod's placeholder (`<div style="height: 48px;">`). Replace it as in step 6 above, then click **Save and Apply**, then **Save**.
5. Each new section gets a new id (288866 and 288867). The API showed the other sections unchanged.

**Pitfall (4.12):** the Chrome extension disconnected in the middle of a job.
- The session lost its tab group. The old builder tab stayed open in Chrome, but this session could no longer see or control it, and it may have held an unsaved section.
- The clipboard backup was gone with it: sessionStorage belongs to one tab.
- Next time, keep the backup in `localStorage` (the admin origin, shared by tabs) and remove it at the end.
- If the tab is lost, ask David to close it **without saving**. A later Save from that stale tab would overwrite the page.

**Older notes, from before 4.12:**

1. Choose the store page, then **Add elements** in the rail. On a store page the panel offers Hero Banner, **Custom Code**, Collection Grid, Banners, Product Highlights, Image With Text, Customer Reviews and Offers. On the Discovery page it offers Hero Banner, Banners, Custom Code, Product Highlights, Image With Text, Collection Grid and Merchant Collection.
2. Add the **Custom Code** tile; it is not known whether you click or drag it. A new "Custom Code" row should appear in **Sections**. Drag it by ⋮⋮ into place: the hero goes right after Cover, and the SEO block right after Merchant Products. Then do steps 5–10 above.
3. **Store without its own page** (the API shows page 41659): the first Save should create the store's own page. HaPardes got page 85406, created 28.11 at 15:52 UTC, about an hour before the video was uploaded. Afterwards, check that another template store (for example davidov, `6af37ca93cf9f7321a0fc502`) still returns page 41659 with only its three default sections. That proves the shared template was not touched.

## Settings and design

- **Visibility:** the 👁 on the row, then **Save**. Hiding is the gentlest way to take a block down, and it keeps the block and its id.
- **Serviceable zone:** a dialog titled "Serviceable zone — Choose where this section is visible." with **All visitors** and **Selected zones**, and **Done** or ×. Keep All visitors unless David asks. Close with × when you change nothing.
- **Per-section Custom CSS:** the "Custom CSS — Enter your custom CSS code below." modal. Our blocks carry their CSS inside their own `<style>`, so leave it empty. Hyperzod prefixes that CSS with `.CustomHTML--N` and normalizes it. A `<script type="application/ld+json">` inside a block is removed. See DESIGN_METHOD.
- **Order:** drag ⋮⋮ in Sections, then Save. **Claude cannot do this (verified 29.11):** `left_click_drag` on the ⋮⋮ handle (with or without hovering first), keyboard (Space + arrows; Space only scrolls the list) and right-click all leave the list unchanged. Hand David an exact list of drags (rows show only the type, so name each one by its neighbours and content), then verify with the API.
- **Merchant Collection (Discovery page, verified 29.11):** click the row → panel: Heading, Description (the emoji line), Collection Type (Merchant / Business Category), Merchants (chips + "+N", dropdown with search; × on a chip removes it; after typing, wait for "Refreshing options..." to clear before clicking a result, or the click lands outside and closes the list), Layout (Default / List / Carousel = `carousel` / Multi carousel = `carousel2` / Logo carousel). **Add elements → Merchant Collection appends the new section at the END of the page** (above Footer) with Business Category and Default layout preselected. The admin keeps its own list order for merchants; a fixed position needs `PINS` in MH Collections.
- **Other controls:** ✎ rename changes only the row label **(unverified)**. The device buttons and **View** only change the preview **(unverified that View opens the live page)**.
- **Prefer editing in place** to delete-and-re-add. A new section gets a new `CustomHTML--N` id.
- **Delete a section** (verified 28.11 by removing the stray Patricks copy 274135 from the Discovery page):
  1. Click the row, then 🗑 in the panel header.
  2. Hyperzod shows its own modal, not a browser dialog: "Delete Section — Are you sure you want to delete this section? This action cannot be undone." with Cancel and **Delete**.
  3. After Delete, the row is gone and **Save** turns black. Nothing is live yet.
  4. Click the top **Save** to publish.
  5. Then compare the API before and after: only that id is removed, and the other ids, order, visibility and HTML are unchanged.
  - Delete only with David's explicit request for that section, and back it up first.

## Verify on the live site

1. **API:** the snippet shows `== <file>` on the target row. All other rows match the backup: same ids, same visibility, nothing else changed.
2. **The site still loads our code** (CLAUDE.md):
   - `curl -s https://www.maalehamishlohim.co.il/he | grep -c davidebug10` returns 4;
   - the same check on `https://www.maalehamishlohim.co.il/` returns 4;
   - `curl -sL https://xcfqtqgd.hyperzod.me/ | grep -c davidebug10` returns 4.

   `curl` of a store page does **not** contain the section HTML. The site is a SPA, and sections arrive from the API above.
3. **Render on the live page**, mobile and desktop. Run it from the scratchpad: `h3.mjs` writes a Chrome profile (`prof-<port>-<pid>`) into the current directory, which is most likely how `prof-9801-51277/` ended up in the repo root. Run it with `node --experimental-websocket verify.mjs`. On 28.11 it returned `ready:4, playing:true, overflowX:false` for HaPardes.

   ```js
   import { launch, sleep } from '/Users/sanjeebtwo/maale-css/capture/design-qa-22.10/cand/p1/b/h3.mjs';
   const URL = 'https://www.maalehamishlohim.co.il/he/m/<slug>/<merchant_id>', SEL = '#mh-hero-<slug>';
   for (const mobile of [true, false]) {
     const b = await launch({ mobile, files: 'live' });
     try {
       await b.send('Network.setBlockedURLs', { urls: [] });   // h3 blocks *.mp4 by default; the hero video has to load
       await b.goto(URL, 12000);
       console.log(mobile ? 'mobile' : 'desktop', JSON.stringify(await b.ev(`(async () => {
         const s = document.querySelector(${JSON.stringify(SEL)}); if (!s) return 'MISSING';
         const v = s.querySelector('video'), t0 = v && v.currentTime; await new Promise((r) => setTimeout(r, 1500));
         return { block: s.closest('[class*="CustomHTML--"]')?.className, video: v && { ready: v.readyState, playing: v.currentTime > t0 }, overflowX: document.documentElement.scrollWidth > innerWidth + 1 };
       })()`)));
       await b.ev(`document.querySelector(${JSON.stringify(SEL)})?.scrollIntoView({ block: 'center' }), 1`); await sleep(1500);
       await b.shot(`after-${mobile ? 'm' : 'd'}.png`);
     } finally { b.close(); }
   }
   ```

   For the SEO block, use `SEL = '#mh-about-<slug>'`. Blocks with links, such as the home promos that call `window.HYPVUEAPP.$router.push`, also need the app-mode check (`NATIVE=1` in `capture/home-qa-9.10/render.mjs`).
4. **Ask David to check** in the app and on his iPhone (Safari) after closing and reopening the app.

## Roll back

- **Before Save:** use **Cancel** in the modal, undo in the top bar, or close the tab without saving.
- **After Save:**
  1. Paste the backup `CustomHTML--<id>.html` back with steps 4–9.
  2. Run the snippet with that backup file as an argument: the row must show `== CustomHTML--<id>.html`.
  3. If something is broken right now, the fastest stop is hiding the block (👁, then Save), and then fixing it calmly.
- **Other source:** the git history of the repo file (`git log -p -- <file>`).

## Pitfalls

- **The page selector shows "Merchant page", not the store name (29.11 build).** After picking the store in **Select Merchant**, check it by two things: the tab URL carries `merchant_id%3D<id>`, and the editor opens on the block's own `id="mh-…-<slug>"`. The preview can stay grey for 20–30 s, and longer in a tab opened by the direct link.
- **Clicking Theme in the admin opens the builder in a tab outside Claude's tab group,** which Claude cannot see or close. Navigate your own tab to `/page-builder` instead and choose the store in the selector (29.11).

- **The builder opens on the Discovery page.** Always check the selector before you paste. The stray Patricks hero copy at the end of the Discovery page (274135) is probably this mistake.
- **"Save and Apply" is not live;** only the top **Save** is. Save is grey when nothing changed.
- **When David pastes it himself, the file must be in short lines (2.12).** He copied a single-line block from the chat and only the first 914 characters were saved: the image showed, and the text and button were missing. Split the HTML into short lines (the whitespace between tags collapses), tell him to use the code block's copy button, and add the plain link `https://raw.githubusercontent.com/davidebug10/maale-css/main/<file>` as a fallback. Afterwards, compare the API with the file.
- **Scrolling inside the builder sometimes stops working (it recurs; David 28.11).** In a builder tab opened by navigating straight to `/page-builder`, and after a window resize, neither the `scroll` action nor the keyboard reached the cross-origin iframe. Only about the first 14 rows were reachable, and the Discovery page has 29.
  - **What works (David's tip):** close the tab, open `https://xcfqtqgd.hyperzod.app/merchants` and click **Theme** in the sidebar. The builder opens in a NEW tab, and there `scroll` over the section list works normally.
  - Do not try drag tricks on rows. They can reorder sections.
- **A click right after a modal closes is often swallowed** by the closing overlay. This happened three times on 28.11. Wait about 1 s and take a new screenshot before the next click.
- **Several builder tabs:** a builder tab with stale content can overwrite your Save if it is saved later **(unverified)**. Make sure David is not editing the same page in parallel, and re-check with the API after he works in the builder.
- **Live can differ from the repo,** because David also edits text in the admin. Diff the backup against the file before you overwrite, and ask if the content differs.
- **The builder preview is not the proof.** The hero video can stay black there. The proof is the API diff plus the headless render on the live site.
- **Hyperzod's own `non-critical-*.css` has a global rule `video { position:absolute; top:0; left:0; width:100%; height:100% }`.** A block whose height comes from its `<video>` collapses to 0 px. That is why the Patricks copy on the home page is invisible. The template's fixed-height `.mh-hero-box` is not affected, so use the template.

## Report (to David in Hebrew; CLAUDE.md)

Tell him:
- what was published: the store, which block (hero, SEO or tips, `CustomHTML--N`), the source file and its commit;
- where: the link to the store page;
- when;
- how it was checked: the API is identical to the file, plus the mobile and desktop render (video ready and playing, no sideways scroll), with live "after" screenshots;
- that his clipboard was used and restored (if `pbcopy` was used);
- what is left for him to check on the phone (iPhone Safari, the app);
- anything that was not verified.

Then send the file plus the code in chat. Keep code changes separate from admin changes.
