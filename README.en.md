# diseno-web

*[Léelo en español](README.md)*

A Claude Code skill that designs and builds websites with a character of their own. You say what you need in your own words; it asks only what matters, offers three different directions in plain language, and **builds nothing until you pick one**.

> **This is a beta (0.9.0).** It works, but it has had little testing: only on Linux and with Claude Sonnet 5.6. Read ["What has been tested"](#what-has-been-tested) before trusting it with something important.

## An example

It was asked for the website of a made-up hair salon, "Tijera Azul", where people book through WhatsApp. This is what it built, with no touch-ups by hand:

![The page on a phone, at six moments](docs/ejemplo/celular.jpg)

![The same page on a computer](docs/ejemplo/computador.jpg)

Once the idea was agreed, it took 14 minutes. This is the second attempt: the first one revealed two problems, and the skill was fixed, not the page.

## Who it's for

People who need a website and don't know design or code: a hair salon, a workshop, a portfolio. Developers can use it too, as a starting point with some judgment behind it.

## What it does

- **Understands before it proposes.** It thinks about what people tend to forget: what your customer sees when something fails, how the link looks when shared, what it costs to keep the site running.
- **Uses what you already have.** Give it your logo, photos or text; it reviews them without changing the originals and tells you which ones work.
- **Offers three ideas** that differ in more than color, each with its cost and its risk.
- **Builds and measures:** that text is readable, and that the page works on a phone, with a keyboard and without animations.

The skill's own instructions are written in Spanish. It answers you in your language.

## Install

You need [Claude Code](https://code.claude.com/docs/en/setup) and your account. Open a terminal (PowerShell on Windows, Terminal on Mac), paste each line and press Enter:

```bash
claude plugin marketplace add danielife05/diseno-web
```

```bash
claude plugin install diseno-web@diseno-web
```

Open Claude Code in an empty folder and ask for something like:

> hi! i run a small dog walking business with my sister and need a website, people keep asking me the same questions on instagram

If it doesn't kick in by itself, start your message with `/diseno-web:diseno-web`.

**Update:**

```bash
claude plugin marketplace update diseno-web
```

```bash
claude plugin update diseno-web@diseno-web
```

**Remove:**

```bash
claude plugin uninstall diseno-web@diseno-web
```

If you saved your tastes in `~/.config/diseno-web/preferencias.md`, that file stays: it's yours. Delete it by hand if you don't want it.

## Nice to have

None of this is required. If something is missing, the skill carries on and tells you what it couldn't do.

| Program | What for |
|---|---|
| Git | Saving each version of your page so you can go back |
| Node 22 or later, plus Chrome, Chromium or Edge | Measuring the page and taking screenshots |
| Blender | Custom 3D objects |
| ffmpeg | A video that moves as you scroll |

## How much usage it takes

On a Claude plan you don't pay extra: it comes out of your usage limit. This is what the tests measured; the dollar figure is what it would cost on pay-as-you-go, for comparison:

| What | Time | Equivalent to |
|---|---|---|
| The first message | 15 to 50 seconds | $0.30 to $0.70 |
| A full page, once agreed | 10 to 14 minutes | $1.20 to $1.90 |

Each round of changes adds to it. A page with a 3D object will use more; that wasn't measured.

## What has been tested

| | |
|---|---|
| **Tested** | On one Linux machine (Fedora) with Chrome, Claude Code 2.1.289 and Claude Sonnet 5.6, on clean installs: the first message for four requests (a hair salon, a workshop that brings its own photos, a dog walking business in English and a home repair technician), the three directions for one of them, one full page built twice, and the install, update and remove commands. **It didn't go right the first time:** the skill had to be fixed and the tests repeated, and each case was run only a few times |
| **Not tested** | Real Mac and Windows machines (only finding the browser was simulated), other models, real phones, screen readers and claude.ai. Nobody outside the project has used it yet |

## What it doesn't do

- **It doesn't promise** more sales, visits or a spot on Google. It doesn't measure that.
- **It doesn't build the back end** of a site with accounts or payments: it makes the screens and tells you which service you need.
- **It doesn't publish the site** or buy the domain for you; it explains what's needed and which costs to look up.
- **It doesn't make up** reviews, figures or clients, and it doesn't use other people's photos or brands without permission. Filler is labeled as an example.
- **It doesn't replace a lawyer** if you collect personal data or take payments.

## Safety

The skill is a set of written instructions plus a few scripts that Claude runs on your computer when needed. None of them installs anything or sends your files anywhere. **Only one asks the internet for something on its own**, to show you what the typefaces look like (Google Fonts or Fontshare), and it tells you first. The ones that measure open your page in Chrome, and the page loads whatever it needs from the internet. [This table](skills/diseno-web/scripts/README.md#qué-hace-cada-uno-en-tu-equipo) (in Spanish) lists what each one runs, writes and deletes.

Claude Code asks for permission before running commands or changing files. Read the request before you accept.

## If something goes wrong

- **The terminal doesn't know `claude`:** Claude Code isn't installed yet, or you need to close and reopen the terminal.
- **It doesn't show up when you ask for a website:** close and reopen Claude Code, then check with `claude plugin list`.
- **It says a browser is missing:** install Chrome. It still builds without one, but it can't measure.
- **You don't like the result:** say so in your own words ("too serious", "I can't read the menu"). With Git installed, it keeps every version so you can go back.
- **Something really broke:** open a report in the *Issues* tab. Remove personal data and keys first.

## License

[MIT](LICENSE). Third-party material is listed in [NOTICE.md](skills/diseno-web/NOTICE.md). Changes in each version: [CHANGELOG.md](CHANGELOG.md).
