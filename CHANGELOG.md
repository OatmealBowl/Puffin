# Puffin · Changes

## 0.6.1.2 · Hull collision, pushing and seating

- **Hull collision** · Swimmers now meet the sides and bottom of the hull. The starboard ladder still works.
- **Pushing off** · You can now push Puffin from the quay. Stand on solid ground for a moment, aim at the outside rail and hold Use when you see **Push**.
- **Wheelhouse seat** · The bench beside the wheel is 11 cm deeper. With Sailwind Player Model installed, look down at the cushion in first person and press your sit key (default **X**).

**Updating from an earlier public beta?** Quit Sailwind and back up your saves, plugins and settings. Extract the ZIP outside the game and replace only `BepInEx/plugins/Puffin/Puffin.dll` in your active profile. Keep Steamwind 0.6.0 and your current career. The old `Puffin.bin` can stay where it is. Puffin now ignores it.

## 0.6.1.1 · Supply and installation fixes

- **Economy Overhaul** · Puffin now recognises boiler water casks you’ve paid for. If an older cask still says “Buy the cask first”, try saving and reloading. Recovery depends on the save recording your purchase.
- **Dizzy’s Fixes** · You can load coal and water with `DropBigCratePastOtherCrates` enabled. The empty boiler cask stays in your hands when you finish pouring.
- **Mod Synchronizer** · The hull is now inside `Puffin.dll`. A missing `Puffin.bin` can no longer stop Puffin from loading.

**Updating from 0.6.0 or 0.6.1?** Quit Sailwind and back up your saves, plugins and settings. Extract the ZIP outside the game and replace only `BepInEx/plugins/Puffin/Puffin.dll` in your active profile. Keep Steamwind 0.6.0 and your current career. The old `Puffin.bin` can stay where it is. Puffin now ignores it.

## 0.6.1 · Highlights and emergency cutoff

- Fixed fittings staying outlined after sleep or recovery. Switching to the exterior camera also clears Puffin’s highlights.
- A brief loss of boarding status while you’re still over the deck no longer resets the throttle and gear. Puffin suspends thrust immediately and keeps your settings for up to a quarter of a second. Falling overboard still shuts the engine down.
- Added `Steam stop` entries to Sailwind’s player log to help diagnose unexpected stops.

**Updating from Puffin 0.6.0?** Quit Sailwind and back up your saves, plugins and settings. Extract the ZIP outside the game. Replace `BepInEx/plugins/Puffin/Puffin.dll` with the new file. Keep `Puffin.bin` and Steamwind 0.6.0 in place. You can continue your career without withdrawing the boat.

## 0.6.0 · First public beta

- Buy Puffin at Siren Song for 90 gold and carry freight under steam, sail or both.
- Tend the coal fire, pump boiler water and sound the whistle with live steam.
- Refit at Fort Aestrin. Choose paint, fittings, a condenser and a feed pump. Use **F8** to letter the nameboards.
- Furnish the cabin, cook on the range and take the booklet out on deck.

Install the bundle or add Puffin to Steamwind 0.6.0. Back up every slot before changing versions. Start fresh in Aestrin. Unload and [withdraw Puffin](Documentation/Withdrawal.md) in every affected career before uninstalling. Withdrawal gives no refund.

[Release notes](RELEASE.md) · [Compatibility and updates](Documentation/Compatibility.md)
