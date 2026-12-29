# AI Wallet approval screen, prototype

A working front-end prototype of a clearer approval screen for AI Wallet. It answers three questions before a visitor says yes: who is asking, for how long, and how much of their plan the site can use.

It is a design proposal for [tensorpass/aiconnect#1123](https://github.com/tensorpass/aiconnect/issues/1123), reported by EAustine. The ideas of a site name and icon, "allow once" and a daily limit come from that report.

- Design and notes: [Figma file](https://www.figma.com/design/Ekr6HUICdSwTwUqoaJw1yQ)
- It connects to no AI account, no wallet and no server.

## Open it

Open `index.html` in a browser. There is nothing to install or build.

## Try it

1. Choose **Just this visit** or **Every visit**. The black button repeats the choice.
2. Press the black button. A message confirms that the site is active, and the prototype ends there.
3. Refresh the page to start again.

**Dark mode** and **Light mode**, at the top, switch the theme. On a phone the card fills the screen.

## Not covered

The other states are drawn in the Figma file: a site that sends no name or icon, and what happens after the choice. Translations, right-to-left layout and testing with real visitors are still open.

## Credits

Talha Majeed, product designer.

The colours come from the `--aic-*` tokens of [AI Connect](https://github.com/tensorpass/aiconnect) and the Claude mark from its `packages/design`, under the Apache License 2.0. The Reddit Sans and Reddit Mono fonts are under the SIL Open Font License, in `fonts/`. Product names and marks belong to their owners.

### AI models

Claude Opus 5.6: wrote the code and this page, and drew the first version of the design
