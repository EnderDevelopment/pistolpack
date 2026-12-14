import { world, system } from "@minecraft/server";

const GUN_ITEM_ID = "enderdev:handgun";
const BULLET_ENTITY_ID = "enderdev:handgun_bullet";
const BULLET_SPEED = 3.5;
const MUZZLE_OFFSET = 0.8;

world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  if (!player || event.itemStack?.typeId !== GUN_ITEM_ID) return;

  system.run(() => {
    const view = player.getViewDirection();
    const spawnLoc = {
      x: player.location.x + view.x * MUZZLE_OFFSET,
      y: player.location.y + 1.5 + view.y * MUZZLE_OFFSET,
      z: player.location.z + view.z * MUZZLE_OFFSET
    };

    try {
      const bullet = player.dimension.spawnEntity(BULLET_ENTITY_ID, spawnLoc);
      bullet.applyImpulse({
        x: view.x * BULLET_SPEED,
        y: view.y * BULLET_SPEED,
        z: view.z * BULLET_SPEED
      });
      player.playSound("firework.launch", { volume: 0.6, pitch: 1.4 });
    } catch (e) {
      // Ignore spawn failures (e.g. dimension unloaded)
    }
  });
});
