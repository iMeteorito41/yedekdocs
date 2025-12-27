# ⚙️ settings.yml

Default configuration for the **Realm Settings GUI** in the iumRealms plugin.

```yaml
# =====================================
# ⚠️ This Plugin is in Beta! ⚠️
# =====================================
# Please note that this plugin is currently in Beta.
# There may be some bugs or unexpected issues.
# If you encounter any problems, please let us know!
#
# 💥 Report bugs & provide feedback via:
# - 🌐 Website: https://www.iumproject.com
# - 📘 Wiki: https://wiki.iumproject.com
# - 💬 Discord, Email, or Support Channels.
#
# 💙 Thank you for being part of our community!
#
# 🌍 Recreate your world. – iumProject & ium Technologies Limited.
# =====================================

title: "&6&lIR &aRealm Settings"
size: 27
items:
  filler:
    material: "GRAY_STAINED_GLASS_PANE"

  ia:
    material: itemsadder:ium.menu_icon
    display_name: "&a&lItemsAdder Item Example"
    slot: 11

  custom_model_data:
    material: PAPER
    display_name: "&6&lCustomModelData Item Example"
    custom_model_data: 10106
    slot: 12

  home:
    material: COMPASS
    display_name: "&6&lSet Home Location"
    lore:
      - "&7➤ Click and set the home location"
      - "&7of your Realm."
    slot: 13

  members:
    material: PLAYER_HEAD
    display_name: "&b&lManage Members"
    lore:
      - "&7➤ Click and manage the members"
      - "&7of your Realm."
    slot: 14

  delete:
    material: TNT
    display_name: "&c&lDelete Realm"
    lore:
      - "&7➤ Click and delete your Realm."
      - ""
      - "&c&l⚠️THIS ACTION CANNOT BE UNDONE!"
    slot: 15
