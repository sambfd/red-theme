# Red theme (tiger)

A Claude mod that turns the desktop and mobile apps tiger red, a shade darker than a
tiger's coat. Light mode has warm amber surfaces; dark mode has deep ember brown ones.
Behind the conversation sit two full-body, snarling tigers in tiger red at low contrast,
back to back with their bodies overlapping in the middle and each face cut in half by the
edge of the window. The left one sits higher; the right one stands in front and hides it
where they overlap. Both are faint enough that the chat stays readable over them. The
terminal and editors draw no theme.

## Files

| File | What it is |
| --- | --- |
| `.claude-plugin/plugin.json` | The mod's name, version and description |
| `hooks/hooks.json` | Points to the hooks module |
| `hooks/register.tsx` | Sets the colours at session start and draws the tiger backdrop |
| `hooks/tiger-path.ts` | The traced tiger, as SVG path data, and its solid outline |
| `hooks/make-colors.js`, `hooks/make-colors.d.ts` | Claude's colour helper, copied unchanged |

## Installing it

Install it once at the user scope to have it in every Claude Code session on your computer.
At the prompt of a terminal session:

```
/plugin install red-theme --marketplace sambfd/red-theme
```

Or from a shell:

```bash
claude plugin install red-theme --marketplace sambfd/red-theme
```

Answer `y` to add the marketplace, then choose the user scope. In the desktop app, where
`/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with
`sambfd/red-theme`, then Add plugin.

### Cloud sessions

A Claude Code cloud session starts on a fresh machine each time. To have the theme in every
one, add this line to the setup script of the cloud environment:

```bash
claude plugin install red-theme --marketplace sambfd/red-theme --scope user
```

### Trying a working copy

```bash
claude --plugin-dir /path/to/red-theme
```

## Credit and licence

The tiger is traced from "Tiger" (1892), an educational wall chart after a watercolour by
O. A. Hermansen, colour lithograph in Alfred Jacobsen's series *Danske Billeder*. Scan by
AU Library, Campus Emdrup, on
[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tiger(11463).tif), licensed
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0). The traced tiger in
`hooks/tiger-path.ts` is shared under the same licence.
