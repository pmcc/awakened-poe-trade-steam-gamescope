# ![Awakener's Orb](https://web.poecdn.com/image/Art/2DItems/Currency/TransferOrb.png) Awakened PoE Trade

[![](https://user-images.githubusercontent.com/4292308/153364874-dde23599-278c-4350-8d86-dadbc4b978b3.svg)](https://somsubhra.github.io/github-release-stats/?username=SnosMe&repository=awakened-poe-trade)
[![](https://user-images.githubusercontent.com/4292308/153364769-e4fe1e82-1bbc-46ac-8a3c-f5a98a5667cc.svg)](https://patreon.com/awakened_poe_trade)
[![](https://user-images.githubusercontent.com/4292308/153364565-7a545d26-e617-4a33-a919-ff90d8feda3d.svg)](https://github.com/SnosMe/awakened-poe-trade/issues/22)


➡ [Download for Windows & Linux](https://snosme.github.io/awakened-poe-trade/download) ⬅

## Tool showcase

| Gem | Rare | Unique | Currency |
|-----|------|--------|----------|
| ![](https://i.imgur.com/LTsH2DZ.png) | ![](https://i.imgur.com/2XL5Wl8.png) | ![](https://i.imgur.com/UTV6prE.png) | ![](https://i.imgur.com/dQ9Sns6.png) |

### Linux: Steam + gamescope

Gamescope runs the game in its own nested X server (Xwayland). The overlay
must run inside the same gamescope session as the game, otherwise it cannot
see the game window. Gamescope also ignores normal X11 input focus requests,
so this build sets the `STEAM_OVERLAY` and `STEAM_INPUT_FOCUS` window
properties when it detects gamescope. The overlay can then take keyboard and
mouse input and hand focus back to the game.

1. Build and install the AppImage to `~/.local/bin/awakened-poe-trade`. This
   requires Node.js, a C/C++ toolchain and the `libxcb` development headers
   (`libxcb1-dev` on Debian/Ubuntu, `libxcb` on Arch):

   ```sh
   ./rebuild-install.sh --deps
   ```

   The build compiles `electron-overlay-window` from patched source, because
   the prebuilt binary does not include the gamescope support.

2. Create a launch wrapper, e.g. `~/.local/bin/poe-with-overlay`, and make it
   executable (`chmod +x`). It starts the overlay next to the game and stops
   it when the game exits. Without that, gamescope and Steam would keep
   running after you quit the game.

   ```bash
   #!/bin/bash
   # setsid puts the overlay in its own process group, so the whole
   # process tree (AppImage runtime, Electron, renderers) can be killed at once.
   setsid "$HOME/.local/bin/awakened-poe-trade" --no-updates --ozone-platform=x11 &
   ov=$!

   "$@"
   rc=$?

   kill -TERM -- "-$ov" 2>/dev/null
   for _ in 1 2 3 4 5 6 7 8 9 10; do
     kill -0 -- "-$ov" 2>/dev/null || break
     sleep 0.5
   done
   kill -KILL -- "-$ov" 2>/dev/null

   exit "$rc"
   ```

   - `--ozone-platform=x11` makes Electron use gamescope's X server, which
     the overlay needs.
   - `--no-updates` stops the app from replacing your build with the
     upstream release, which lacks the gamescope patch.

3. In Steam, open Path of Exile > Properties > General > Launch Options and
   put the wrapper between `gamescope ... --` and `%command%`:

   ```
   gamescope -f -W 3840 -H 2160 -r 240 --force-grab-cursor -- ~/.local/bin/poe-with-overlay %command%
   ```

   Set `-W`/`-H`/`-r` to your resolution and refresh rate. Other wrappers
   such as `env VAR=1` or `gamemoderun` go after the wrapper:

   ```
   gamescope -f -W 2560 -H 1440 -- ~/.local/bin/poe-with-overlay env PROTON_FSR4_UPGRADE=1 gamemoderun %command%
   ```

When the game runs through Proton, the app also looks for the game config in
`~/.local/share/Steam/steamapps/compatdata/238960/pfx/.../production_Config.ini`.

### Development

See [DEVELOPING.md](./DEVELOPING.md)

### Acknowledgments

- [libuiohook](https://github.com/kwhat/libuiohook)
- [RePoE](https://github.com/brather1ng/RePoE)
- [poeprices.info](https://www.poeprices.info/)
- [poe.ninja](https://poe.ninja/)

![](https://i.imgur.com/MATqhv7.png)
