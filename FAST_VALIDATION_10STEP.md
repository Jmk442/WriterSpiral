# Spiral Author — 10-Step Fast Validation (Chapter Reordering Core)

**Prep:** Have a sample manuscript with **10 clearly titled chapters** (e.g., "Ch01…Ch10").

## 1. **Upload full manuscript**
* **Expected:** All 10 chapters appear in sidebar; titles intact.
* [ ] Pass  [ ] Fail
* **Notes:** _________________________________

## 2. **Basic reorder (drag & drop)**
* Move **Ch10 → position 3**.
* **Expected:** New order reflects move immediately.
* [ ] Pass  [ ] Fail
* **Notes:** _________________________________

## 3. **Multi-move (if supported)**
* Select **Ch4–Ch6** together → move to end.
* **Expected:** Block moves together; order preserved within block. If not supported, mark N/A.
* [ ] Pass  [ ] Fail  [ ] N/A
* **Notes:** _________________________________

## 4. **Undo / Redo**
* Undo last two moves; redo them.
* **Expected:** Order flips back and forth correctly; no duplicates/missing.
* [ ] Pass  [ ] Fail
* **Notes:** _________________________________

## 5. **Save & reload integrity**
* Click **Save** → refresh app → reload project.
* **Expected:** Chapter order persists exactly.
* [ ] Pass  [ ] Fail
* **Notes:** _________________________________

## 6. **Export order**
* Export (Markdown preferred).
* **Expected:** Exported file lists chapters in the **current order** (not original).
* [ ] Pass  [ ] Fail
* **Notes:** _________________________________

## 7. **Content sticks to chapter**
* Open **three moved chapters** (e.g., Ch3, Ch5, Ch10) in editor.
* **Expected:** The **correct content** travels with the chapter title after reorders.
* [ ] Pass  [ ] Fail
* **Notes:** _________________________________

## 8. **Manual controls (if present)**
* Use any **Move Up/Down / Top/Bottom** buttons on **Ch2**.
* **Expected:** Precise repositioning works; numbering updates if shown.
* [ ] Pass  [ ] Fail  [ ] N/A
* **Notes:** _________________________________

## 9. **Focus & accessibility sanity**
* Toggle **Focus Mode**, bump **font size**, switch **high-contrast**, then return.
* **Expected:** Editor content never blanks; settings persist for session.
* [ ] Pass  [ ] Fail
* **Notes:** _________________________________

## 10. **Stability under load (15-min shuffle)**
* Spend **15 minutes** making rapid reorders (single + block), occasional saves.
* **Expected:** No crashes; drag remains responsive; no lost chapters.
* [ ] Pass  [ ] Fail
* **Notes:** _________________________________

---

## Quick call: pass/fail rule of thumb

* **Ship learnings → scaffold monorepo** if **Steps 1–7** all pass.
* If **5 or 7** fail (persistence or content attached to wrong chapter), log repro and **pause migration** until root cause is known.

---

## Test Session Summary

**Date:** _______________  
**Tester:** _______________  
**Overall Result:** [ ] Ready for migration  [ ] Needs fixes  

**Critical Issues Found:**
_________________________________
_________________________________
_________________________________

**Next Steps:**
_________________________________
_________________________________