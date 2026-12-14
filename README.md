# PistolPack – Handgun Add-on for Minecraft Bedrock Edition

PistolPack is a Minecraft Bedrock add-on that adds a usable handgun item to your world. When used, the handgun fires a fast bullet projectile in the direction the player is looking. The bullet deals impact damage with knockback, is affected by gravity, plays a firing sound and impact sound, and despawns automatically after flying. The pack consists of a behavior pack (item definition, bullet projectile entity and script) and a resource pack (item name and texture slot), built for Minecraft Bedrock 1.26.70.3 and above.

## Install

1. Download the pack as a `.mcaddon` file (the platform build packages Handgun_BP and Handgun_RP for you).
2. Open the `.mcaddon` file on any device running Minecraft Bedrock Edition — Minecraft imports both packs automatically.
3. Create or edit a world and activate both packs: World Settings > Behavior Packs and World Settings > Resource Packs.
4. Enable the pack's scripts if your world asks for experimental/script features.

## Use

1. Enter the activated world.
2. Give yourself the gun with the command: `/give @s enderdev:handgun`
3. Hold the handgun and use it (right-click on desktop, long-press on touch, left trigger on controller) to fire a bullet where you are looking.
4. The gun has a short 0.5 second cooldown between shots. Bullets deal 8 damage with knockback and are destroyed on impact.

## Notes

- Add a 16x16 PNG named `handgun.png` at `Handgun_RP/textures/items/handgun.png` for the item icon; textures cannot ship as plain text.
- Firing uses the vanilla `firework.launch` sound and bullet impacts use `bow.hit`, so no custom sound files are required.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/0268aff2-24fc-4818-91f2-079e86481621?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=0268aff2-24fc-4818-91f2-079e86481621
