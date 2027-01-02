# Puffin · Changes

## 0.7.0.2 · Better Drag compatibility

- Fixed a bug that could sink Puffin at the quay with **Better Drag** installed.
- Puffin keeps her usual buoyancy and drag when Better Drag cannot handle all 24 of her buoyancy points. Better Drag stays active on other supported boats.

## 0.7.0.1 · New Beginnings and Swan

- Restored Puffin to the **New Beginnings** starting boat menu.
- Fixed Puffin spawning in the same berth as the **Swan-class sloop** when starting at Siren Song. The unowned launch can now use the centre quay when the other berths are occupied and the centre is clear.

## 0.7.0 · The Ship’s Stores

- Keep the 13.8 m original or extend Puffin to 15.3 or 16.8 m. Four wheelhouses fit each length.
- Choose individual fittings or sets, from a chart drawer to a weather chest. Full enclosed storage rises from 322.4 to 598.7 litres.
- Fit a cruising or towing screw, boiler jacket, draught cap, twin whistle or a 240 L extra feed tank on the longest hull.
- Compare designs in the offline drawing office. The shipyard checks your order and backs up the last save before a paid refit.

## 0.6.2.1 · Mod compatibility hotfix

- Fixed a conflict with **HMS Leopard** that could leave Puffin unavailable, with the cargo hatch and most controls unresponsive. This could also interrupt loading an owned launch.
- Fixed repeated `Puffin / Deck` collision errors when **Dangerous Waters** built its collision surfaces.
- Fixed an error that could interrupt **NANDTweaks** while restoring ship state after loading a save.

## 0.6.2 · Machinery and lamp maintenance

- Added support for the optional Virtual Fireman 0.1.0 add-on. Hand controls and the F8 panel remain available.
- Automated draught adjustments no longer play the selection click. Manual controls and machinery sounds are unchanged.
- Added support for continuing existing engineering orders on the quay with the steam stop closed. Enable **Continue orders ashore** in F9 Settings.
- Revised the night lighting on Puffin’s roof and mast. The lenses stay lit when you look away and cast light on nearby surfaces.
- Updated the launch for Steamwind 0.6.1. Use the matching bundle or update both plugins. [Keep your career while updating](Documentation/Compatibility.md).

## Earlier releases

These notes describe earlier releases. Use the [current installation guide](Documentation/Installation.md) for this version.

## 0.6.1.2 · Hull collision, pushing and seating

- **Hull collision** · Swimmers now meet the sides and bottom of the hull. The starboard ladder still works.
- **Pushing off** · You can now push Puffin from the quay. Stand on solid ground for a moment, aim at the outside rail and hold Use when you see **Push**.
- **Wheelhouse seat** · The bench beside the wheel is 11 cm deeper. With Sailwind Player Model installed, look down at the cushion in first person and press your sit key (default **X**).

## 0.6.1.1 · Supply and installation fixes

- **Economy Overhaul** · Puffin now recognises boiler water casks you’ve paid for. If an older cask still says “Buy the cask first”, try saving and reloading. Recovery depends on the save recording your purchase.
- **Dizzy’s Fixes** · You can load coal and water with `DropBigCratePastOtherCrates` enabled. The empty boiler cask stays in your hands when you finish pouring.
- **Mod Synchronizer** · The hull is now inside `Puffin.dll`. A missing `Puffin.bin` can no longer stop Puffin from loading.

## 0.6.1 · Highlights and emergency cutoff

- Fixed fittings staying outlined after sleep or recovery. Switching to the exterior camera also clears Puffin’s highlights.
- A brief loss of boarding status while you’re still over the deck no longer resets the throttle and gear. Puffin suspends thrust immediately and keeps your settings for up to a quarter of a second. Falling overboard still shuts the engine down.
- Added `Steam stop` entries to Sailwind’s player log to help diagnose unexpected stops.

## 0.6.0 · First public beta

- Buy Puffin at Siren Song for 90 gold and carry freight under steam, sail or both.
- Tend the coal fire, pump boiler water and sound the whistle with live steam.
- Refit at Fort Aestrin. Choose paint, fittings, a condenser and a feed pump. Use **F8** to letter the nameboards.
- Furnish the cabin, cook on the range and take the booklet out on deck.

The original bundle used Steamwind 0.6.0. Back up every slot before changing versions. Start fresh in Aestrin. Unload and [withdraw Puffin](Documentation/Withdrawal.md) in every affected career before uninstalling. Withdrawal gives no refund.

[Release notes](RELEASE.md) · [Compatibility and updates](Documentation/Compatibility.md)
