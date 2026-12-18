# Linux Help Assistant

An Ubuntu lab student who asks how much space is left near their Downloads folder needs to choose the right command and know what value to read. Jakai Fenner and I built a small browser guide that turns a plain-language question into a command, an explanation, and a GNU Coreutils citation.

[Try the live guide](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [See the code](https://github.com/Sathvik-Alla/is373-linux-help-assistant/tree/main)

![MiniLM matches a question about the signed-in user to whoami in the live Linux Help Assistant](/linux-chat.jpg)

## Inside the updated chat

Try “What is the name of the person logged in?” With AI search enabled, MiniLM matched that question to `whoami` in a browser test. Check the explanation before using it. This command shows the effective username, which can differ from the original login.

The [chat update in PR #16](https://github.com/Sathvik-Alla/is373-linux-help-assistant/pull/16) expands the original disk guide to 36 examples across 18 tasks. Direct matches work immediately. For unfamiliar wording, the browser compares question embeddings and declines uncertain matches. The first AI search downloads a model. The guide displays prewritten examples and never runs a shell command.

Codex helped implement and test this update. The original peer feedback below covers the earlier disk-space guide.

**What to check first.** If the question is about free space, read the Avail column. If it is about the size of the folder itself, use the folder total from du.

## 01 — From the GNU manual to a usable answer

Ask “How much space is left on the drive that contains my Downloads folder?” The browser matches the question to our `GNU-DF:v1` note and displays `df -h ~/Downloads`. Read **Avail** for the filesystem containing that path. The GNU manual explains how a path selects its containing filesystem and how `-h` formats sizes. Our note applies that behavior to Downloads. Check that the folder exists or substitute the actual path. For the folder’s own disk usage, the guide returns `du -sh ~/Downloads`. [GNU `df` manual](https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html) · [GNU `du` manual](https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html)

## 02 — What I contributed and what changed

I brought retrieval research into the Plan and worked on source verification. I checked the hosted available-space, folder-usage, comparison, and out-of-scope responses. Jakai drafted the proposal, worked on question handling and command explanations, and built the local vector experiment. [Team Plan](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/main/PLAN.md)

Jakai pointed out that `df -h` could leave a beginner guessing which filesystem row to read. We added the Downloads path to select the relevant filesystem and showed the folder-usage example alongside it. Jakai retried the hosted walkthrough and confirmed that the answer pointed to **Avail** and that the cited manual supported the path behavior. [Peer feedback, issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1) · [Retest evidence](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/main/CHECKED-RELEASE.md#completed-teammate-review--december-8-2026)

## 03 — What the checks showed

The original release used phrase rules to choose between two reviewed, source-linked notes. Our local MiniLM vector experiment had difficulty distinguishing the two disk-space intents. The hosted phrase rules passed 10 of 10 development cases and four checks around measuring versus reclaiming space in the original release. Codex reran those checks and helped assemble the demo evidence. In the original walkthrough, “How can I free space on my Linux drive?” returned no matching source, so the student can see where the guide’s evidence ends. [Release evidence and limits](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/main/FINAL-DEMO.md)

The local vector prototype and its import tests remain separate from the browser release. The browser version uses MiniLM independently of that prototype. Similarity can still select an unrelated example. The uncoached classmate observation and same-classmate retry are pending.
