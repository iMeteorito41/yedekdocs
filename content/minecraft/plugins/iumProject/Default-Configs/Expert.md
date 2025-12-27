## Expert Configuration

> **EXPERT LEVEL**  
Advanced configurations with complex condition chains, multiple PlaceholderAPI integrations, and sophisticated command sequences. Requires strong YAML knowledge.

```yml
# ================================
# [Plugin Name] - Expert Level Configuration
# Complex multi-layered conditions, advanced placeholder usage,
# sophisticated command chains with delays and error handling
# ================================

[main_config_section]:
  # ================================  
  # [MASTER EXAMPLE] - Advanced Multi-System Integration
  # Combines economy, permissions, placeholders, items, and time
  # ================================
  1:
    name: "<gradient:#FFD700:#FF6347>[Master Character] <gradient:#FF6347:#FFD700>[The Grand Title]"
    [icon_property]: ":[master_icon]:"

    [default_property]: "visitor_[interaction]"

    # Complex global command chain
    commands:
      1:
        command: '[title command] %player% title "<gold>[Title Text]"'
        delay: 0
      2:
        command: '[particle command] %player% [particle_type] ~ ~1 ~ 0.5 0.5 0.5 0.1 20'
        delay: 10
      3:
        command: '[sound command] %player% [ambient_sound] ~ ~ ~ 1.0 1.0'
        delay: 15

    conditions:
      '1': # [Ultra VIP - Multiple requirements]
        type: placeholders
        placeholders:
          '1': { value: [money_placeholder], result: [ultra_amount] }
          '2': { value: [level_placeholder], result: [max_level] }
          '3': { value: [permission_placeholder], result: true }
          '4': { value: [world_placeholder], result: [special_world] }
        [tree_property]: "grandmaster_[interaction]"
        sound: 'legendary'
      '2': # [Master tier - High requirements]
        type: placeholders
        placeholders:
          '1': { value: [money_placeholder], result: [high_amount] }
          '2': { value: [level_placeholder], result: [high_level] }
        [tree_property]: "master_[interaction]"
        sound: 'epic'
      '3': # [Professional tier - Item + stats]
        type: placeholders
        placeholders:
          '1': { value: [profession_placeholder], result: [profession_type] }
          '2': { value: [skill_placeholder], result: [skill_level] }
        [tree_property]: "professional_[interaction]"
        sound: 'skilled'
      '4': # [Time-based VIP]
        type: placeholders
        placeholders:
          '1': { value: [time_hour_placeholder], result: [special_hour] }
          '2': { value: [permission_placeholder], result: true }
        [tree_property]: "midnight_vip"
        sound: 'mystical'
      '5': # [Combat specialist]
        type: item
        valueType: and
        values:
          1: { material: [COMBAT_ITEM_1] }
          2: { material: [COMBAT_ITEM_2] }
          3: { material: [COMBAT_ITEM_3] }
        [tree_property]: "warrior_[interaction]"
        sound: 'battle'
      '6': # [Regular VIP]
        type: permission
        value: [vip.tier.1]
        [tree_property]: "vip_[interaction]"
        sound: 'premium'

    [tree_section]:
      "grandmaster_[interaction]":
        1:
          type: connector
          lines:
            - "<rainbow>[Grandmaster recognition]!</rainbow>"
            - "<gold>[Ultimate respect message]."
            - "<purple>[Exclusive access granted]."
          connect: 2

        2:
          type: option
          lines:
            - "<rainbow>[Legendary service] ([ultra_cost] coins)"
            - "<purple>[Artifact creation] ([high_cost] coins)"
            - "<gold>[Ancient knowledge] ([medium_cost] coins)"
            - "<blue>[Master services]"
          suggestion: "<rainbow>[Grandmaster suggestion]!</rainbow>"
          options:
            1:
              command: "[legendary command] %player% [ultimate_reward]"
              delay: 60
            2:
              command: "[artifact command] %player% [artifact_type] [tier]"
              delay: 45
            3:
              connect: 3
            4:
              connect: 10

        3: # Ancient knowledge branch
          type: connector
          lines:
            - "<dark_purple>[Ancient secrets unveiled]..."
            - "<gold>[Knowledge flows through you]."
            - ""
          connect: 4

        4:
          type: option
          lines:
            - "<purple>[Master all combat arts]"
            - "<blue>[Learn cosmic magic]"
            - "<green>[Unlock world secrets]"
            - "<yellow>[Return to main]"
          options:
            1:
              command: "[skill command] %player% combat master"
              delay: 30
            2:
              command: "[magic command] %player% cosmic unlock"
              delay: 35
            3:
              command: "[knowledge command] %player% world_secrets"
              delay: 40
            4:
              connect: 2

      "master_[interaction]":
        1:
          type: connector
          lines:
            - "<gold>[Master greeting]!"
            - "<yellow>[Impressive status recognition]."
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<purple>[Master crafting] ([high_cost] coins)"
            - "<blue>[Skill enhancement] ([medium_cost] coins)"
            - "<green>[Rare materials] ([low_cost] coins)"
            - "<yellow>[Professional services]"
          suggestion: "<gold>[Master suggestion]!</gold>"
          options:
            1:
              command: "[master craft] %player% [master_item]"
              delay: 40
            2:
              connect: 5
            3:
              command: "[give command] %player% [rare_material] [amount]"
              delay: 20
            4:
              connect: 8

        5: # Skill enhancement branch
          type: option
          lines:
            - "<blue>[Combat mastery] (+5 levels)"
            - "<green>[Magic mastery] (+5 levels)"
            - "<yellow>[Craft mastery] (+5 levels)"
            - "<red>[Back to main]"
          options:
            1:
              command: "[skill up] %player% combat 5"
              delay: 25
            2:
              command: "[skill up] %player% magic 5"
              delay: 25
            3:
              command: "[skill up] %player% crafting 5"
              delay: 25
            4:
              connect: 2

      "professional_[interaction]":
        1:
          type: connector
          lines:
            - "<blue>[Professional recognition]."
            - "<white>[Specialized service available]."
            - ""
          connect: 6

        6:
          type: option
          lines:
            - "<green>[Professional upgrade]"
            - "<blue>[Skill certification]"
            - "<yellow>[Trade network access]"
            - "<gray>[Standard services]"
          options:
            1:
              command: "[upgrade command] %player% professional"
              delay: 30
            2:
              command: "[certify command] %player% [skill_type]"
              delay: 25
            3:
              connect: 7
            4:
              connect: 10

        7: # Trade network
          type: option
          lines:
            - "<gold>[Exclusive materials exchange]"
            - "<blue>[Professional contracts]"
            - "<green>[Bulk discounts]"
            - "<yellow>[Back]"
          options:
            1:
              command: "[trade command] %player% exclusive_materials"
              delay: 20
            2:
              command: "[contract command] %player% professional"
              delay: 30
            3:
              command: "[discount command] %player% bulk enable"
              delay: 10
            4:
              connect: 6

      "midnight_vip":
        1:
          type: connector
          lines:
            - "<dark_blue>[Midnight mysteries await]..."
            - "<purple>[VIP midnight access granted]."
            - ""
          connect: 9

        9:
          type: option
          lines:
            - "<dark_purple>[Forbidden knowledge] ([high_cost] coins)"
            - "<blue>[Shadow crafting] ([medium_cost] coins)"
            - "<gold>[Lunar blessing] (Free)"
            - "<gray>[Leave the shadows]"
          suggestion: "<dark_purple>[Midnight VIP privileges]...</dark_purple>"
          options:
            1:
              command: "[forbidden command] %player% [forbidden_item]"
              delay: 50
            2:
              command: "[shadow craft] %player% [shadow_item]"
              delay: 35
            3:
              command: "[blessing command] %player% lunar"
              delay: 15
            4:
              connect: -1

      "warrior_[interaction]":
        1:
          type: connector
          lines:
            - "<red>[Warrior's equipment recognized]!"
            - "<yellow>[Combat services available]."
            - ""
          connect: 11

        11:
          type: option
          lines:
            - "<red>[Weapon mastery training]"
            - "<blue>[Combat enchantments]"
            - "<green>[Armor upgrades]"
            - "<purple>[Warrior challenges]"
          options:
            1:
              command: "[train command] %player% weapon_mastery"
              delay: 40
            2:
              command: "[enchant command] %player% combat_set"
              delay: 30
            3:
              command: "[upgrade command] %player% armor_set"
              delay: 25
            4:
              connect: 12

        12: # Warrior challenges
          type: option
          lines:
            - "<gold>[Arena champion path]"
            - "<red>[Dungeon master course]"
            - "<purple>[Legendary trials]"
            - "<yellow>[Back to services]"
          options:
            1:
              command: "[challenge command] %player% arena_champion"
              delay: 60
            2:
              command: "[challenge command] %player% dungeon_master"
              delay: 45
            3:
              command: "[challenge command] %player% legendary_trials"
              delay: 90
            4:
              connect: 11

      "vip_[interaction]":
        1:
          type: option
          lines:
            - "<gold>[VIP services] ([vip_cost] coins)"
            - "<blue>[Member benefits]"
            - "<green>[Exclusive access]"
            - "<yellow>[Standard services]"
          suggestion: "<gold>[VIP member privileges]!</gold>"
          options:
            1:
              command: "[vip service] %player% premium"
              delay: 25
            2:
              connect: 13
            3:
              command: "[access command] %player% exclusive_area"
              delay: 15
            4:
              connect: 10

        13: # VIP benefits
          type: classic
          lines:
            - "<gold>[VIP benefit 1 description]."
            - "<blue>[VIP benefit 2 description]."
            - "<green>[VIP benefit 3 description]."

      "visitor_[interaction]": # Default for non-matching conditions
        1:
          type: option
          lines:
            - "<white>[Basic service 1] ([cost] coins)"
            - "<gray>[Basic service 2] ([cost] coins)"
            - "<blue>[Information]"
            - "<red>[Leave]"
          options:
            1:
              command: "[basic command] %player% [service_1]"
              delay: 10
            2:
              command: "[basic command] %player% [service_2]"
              delay: 10
            3:
              connect: 14
            4:
              connect: -1

        14: # Information
          type: classic
          lines:
            - "<white>[Information about services]."
            - "<yellow>[How to unlock better tiers]."
            - "<green>[Welcome back anytime]!"

      # Shared high-level services accessible from multiple paths
      10:
        type: option
        lines:
          - "<green>[Standard service 1] ([cost] coins)"
          - "<blue>[Standard service 2] ([cost] coins)"
          - "<yellow>[Standard service 3] ([cost] coins)"
        options:
          1:
            command: "[service command] %player% [type_1]"
            delay: 15
          2:
            command: "[service command] %player% [type_2]"
            delay: 15
          3:
            command: "[service command] %player% [type_3]"
            delay: 15

    sounds:
      "default":
        name: [ambient.sound.name]
        volume: 1.0
        pitch: 1.0
      "legendary":
        name: [legendary.sound.name]
        volume: 1.5
        pitch: 1.4
      "epic":
        name: [epic.sound.name]
        volume: 1.3
        pitch: 1.2
      "skilled":
        name: [skilled.sound.name]
        volume: 1.1
        pitch: 1.1
      "mystical":
        name: [mystical.sound.name]
        volume: 0.8
        pitch: 0.7
      "battle":
        name: [battle.sound.name]
        volume: 1.2
        pitch: 1.0
      "premium":
        name: [premium.sound.name]
        volume: 1.1
        pitch: 1.1

    hover_texts:
      continue: "<yellow>[Continue the conversation]"
      command: "<green>[Select this option]"
      close: "<red>[End conversation]"
      back: "<blue>[Go back to previous]"
      special: "<purple>[Special action available]"

    [execution_setting]: true
```