<p align="center"><img src="README-banner.svg" alt="YouTube Old Layout userscript" width="100%"></p>

# YouTube - Old Layout (userscript)

A Tampermonkey userscript that restores the classic YouTube watch-page layout: recommendations back in the sidebar, description and comments under the player.

YouTube is A/B-testing a new watch-page design (recommendations as a grid under the player, description and comments in a fixed side rail, split scrolling, theater mode disabled). The new layout is controlled by internal experiment flags — this script forces those flags to `false`, so the site falls back to the classic layout.

Based on the fix originally published by [u/peedrooh on r/youtube](https://www.reddit.com/r/youtube/comments/1wzvguw/how_to_get_the_old_youtube_desktop_layout_back/), also covered by [4PDA](https://4pda.to/2026/10/13/462174/youtube_testiruet_novyj_dizajn_vot_kak_vernut_staryj_esli_on_vam_ne_ponravilsya/).

## Install (Chrome / Chromium)

1. Install [Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) from the Chrome Web Store.
2. Open `chrome://extensions` -> Tampermonkey -> **Details** -> enable **Allow user scripts** (if it is missing, turn on **Developer mode** first).
3. Open the script: **[youtube-old-layout.user.js](https://raw.githubusercontent.com/Ga4iGnida/youtube-old-layout/main/youtube-old-layout.user.js)** — Tampermonkey will offer to install it. Click **Install**.
4. Close and reopen YouTube tabs (or Ctrl+F5).

No Tampermonkey? Create a new script in its dashboard, paste the contents of `youtube-old-layout.user.js`, press Ctrl+S.

## How it works

The script runs at `document-start` and hooks the `window.yt` -> `yt.config_` -> `yt.config_.EXPERIMENT_FLAGS` chain. A `Proxy` makes every read of these flags return `false`:

- `web_watch_eligible_to_switch_to_grid`
- `web_watch_enable_single_column_grid_view`
- `web_fixed_panel_watch_next_grid_swap`
- `web_watch_fixed_default_panels`
- `web_engagement_panel_show_description`
- `web_watch_move_summary_to_sd`
- `web_watch_hero_list`
- `web_watch_split_scroll`
- `web_side_rail_dismissible_panels`
- `kevlar_watch_hide_comments_while_panel_open`
- `disable_theater_mode`

It also hides the `.ytSideRailViewModelHost` panel with CSS.

## Firefox alternative

Firefox still has full uBlock Origin, which can do the same thing without a userscript. In **My filters** paste:

```
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_watch_eligible_to_switch_to_grid, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_watch_enable_single_column_grid_view, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_fixed_panel_watch_next_grid_swap, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_watch_fixed_default_panels, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_engagement_panel_show_description, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_watch_move_summary_to_sd, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_watch_hero_list, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_watch_split_scroll, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.web_side_rail_dismissible_panels, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.kevlar_watch_hide_comments_while_panel_open, false)
youtube.com##+js(set, yt.config_.EXPERIMENT_FLAGS.disable_theater_mode, false)
youtube.com##.ytSideRailViewModelHost
```

## Limitations

This only works while YouTube still ships the old layout in its client code and keeps toggling it with these flags. If the experiment graduates and the old code is removed (or the flags are renamed), the script stops working and the flag list needs updating. Some parts of the roll-out may also be decided server-side for some accounts.

## Undo

Disable or delete the script in the Tampermonkey dashboard.

## Русский

Скрипт для Tampermonkey, возвращающий старый дизайн страницы просмотра YouTube (рекомендации справа, описание и комментарии под плеером). Новый интерфейс включается внутренними экспериментальными флагами — скрипт принудительно выставляет их в `false`.

Установка: Tampermonkey -> `chrome://extensions` -> Tampermonkey -> Подробнее -> включить «Разрешить пользовательские скрипты» -> открыть [youtube-old-layout.user.js](https://raw.githubusercontent.com/Ga4iGnida/youtube-old-layout/main/youtube-old-layout.user.js) -> Установить -> закрыть и заново открыть вкладки YouTube.

## License

MIT
