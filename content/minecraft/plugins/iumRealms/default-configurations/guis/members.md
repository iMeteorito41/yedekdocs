# 🧑‍🤝‍🧑 members.yml

Default configuration for the **realm members viewer GUI** in the iumRealms plugin.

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

title: "&6&lIR &aRealm Members"
size: 54
items:
  back:
    slot: 45
    material: "ARROW"
    display_name: "&e&lPrevious Page"
    lore:
      - "&7➤ Click to open previous page."

  next:
    slot: 53
    material: "ARROW"
    display_name: "&e&lNext Page"
    lore:
      - "&7➤ Click to open next page."

  filler:
    material: "GRAY_STAINED_GLASS_PANE"

  members:
    start_slot: 9
    end_slot: 35
    material: "PLAYER_HEAD"
    display_name: "&d&l%player%"
    format:
      lore:
        - "&7➤ Permission: &a&l%rank%"
    # skin: base64 skin
