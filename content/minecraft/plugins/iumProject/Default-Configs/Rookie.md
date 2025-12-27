## Rookie Configuration

> **IMPORTANT**  
This configuration adds more features while keeping complexity manageable. Perfect for users who understand the basics.

```yml
# ================================
# [Plugin Name] - Rookie Level Configuration  
# Multiple conditions, basic command chains, moderate complexity
# For users comfortable with YAML and basic plugin features
# ================================

[main_config_section]:
  # ================================
  # [ADVANCED EXAMPLE 1] - Multi-Condition [Type]
  # Multiple conditions with command chains
  # ================================
  1:
    name: "<gold><bold>[Character Name] <bold:false><yellow>[The Title]"
    [icon_property]: ":[icon_identifier]:"

    [default_property]: "standard_[interaction]"
    
    # Global effects for all interactions
    commands:
      1:
        command: '[effect command] %player%'
        delay: 5

    conditions:
      '1': # [High tier condition]
        type: money
        value: [high_amount]
        [tree_property]: "premium_[interaction]"
        sound: 'wealthy'
      '2': # [Medium tier condition]  
        type: money
        value: [medium_amount]
        [tree_property]: "standard_[interaction]"
        sound: 'normal'
      '3': # [Item condition]
        type: item
        valueType: and
        values:
          1: { material: [REQUIRED_ITEM_1] }
          2: { material: [REQUIRED_ITEM_2] }
        [tree_property]: "special_[interaction]"
        sound: 'interested'
      '4': # [Time-based condition]
        type: placeholder
        value: [time_placeholder]
        result: [time_value]
        [tree_property]: "time_[interaction]"
        sound: 'mysterious'

    [tree_section]:
      "premium_[interaction]":
        1:
          type: connector
          lines:
            - "<gold>[Premium greeting]!"
            - "<yellow>[Exclusive message]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<purple>[Exclusive option 1] ([high_cost] coins)"
            - "<blue>[Exclusive option 2] ([medium_cost] coins)" 
            - "<green>[Regular services]"
          suggestion: "<rainbow>[Premium suggestion]!</rainbow>"
          options:
            1:
              command: "[premium command] %player% [exclusive_item] 1"
              delay: 30
            2:
              command: "[standard command] %player% [premium_item] 1"
              delay: 20
            3:
              connect: 3
        
        3: # Regular services fallback
          type: option
          lines:
            - "<white>[Standard option 1] ([cost] coins)"
            - "<gray>[Standard option 2] ([cost] coins)"
            - "<red>[Exit]"
          options:
            1:
              command: "[economy command] %player% [amount]"
              delay: 10
            2:
              command: "[economy command] %player% [amount]"
              delay: 10  
            3:
              connect: -1

      "special_[interaction]":
        1:
          type: connector
          lines:
            - "<blue>[Item recognition]!"
            - "<green>[Special offer message]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<yellow>[Upgrade service] (Free)"
            - "<blue>[Exchange service]"
            - "<purple>[Enchantment service]"
          options:
            1:
              command: "[upgrade command] %player%"
              delay: 25
            2:
              connect: 3
            3:
              command: "[enchant command] %player% [enchantment] [level]"
              delay: 30
        
        3: # Exchange submenu
          type: option
          lines:
            - "<green>[Exchange option 1]"
            - "<blue>[Exchange option 2]"
            - "<yellow>[Back to main]"
          options:
            1:
              command: "[give command] %player% [exchange_item_1] 2"
              delay: 15
            2:  
              command: "[give command] %player% [exchange_item_2] 1"
              delay: 15
            3:
              connect: 2

      "time_[interaction]":
        1:
          type: connector
          lines:
            - "<dark_blue>[Time-specific greeting]..."
            - "<purple>[Special time message]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<dark_purple>[Time-limited offer]"
            - "<gold>[Special ritual]"
            - "<gray>[Normal services]"
          suggestion: "<dark_purple>[Time suggestion]...</dark_purple>"
          options:
            1:
              command: "[time command] %player% [time_item] 1"
              delay: 40
            2:
              command: "[ritual command] %player%"
              delay: 60
            3:
              connect: 3

      "standard_[interaction]":
        1:
          type: connector
          lines:
            - "<white>[Standard greeting]."
            - "<yellow>[Service question]?"
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<green>[Service 1] ([cost] coins)"
            - "<blue>[Service 2] ([cost] coins)"
            - "<yellow>[Information]"
          options:
            1:
              command: "[service command] %player% [service_1]"
              delay: 15
            2:
              command: "[service command] %player% [service_2]" 
              delay: 15
            3:
              connect: 3
        
        3: # Information submenu
          type: classic
          lines:
            - "<white>[Information line 1]."
            - "<gray>[Information line 2]."
            - "<yellow>[Come back message]!"

    sounds:
      "default":
        name: [default.sound.name]
        volume: 1.0
        pitch: 1.0
      "wealthy":
        name: [wealthy.sound.name]
        volume: 1.3
        pitch: 1.2
      "normal":
        name: [normal.sound.name]
        volume: 1.0
        pitch: 1.0
      "interested":
        name: [interested.sound.name]
        volume: 1.1
        pitch: 1.1
      "mysterious":
        name: [mysterious.sound.name]
        volume: 0.8
        pitch: 0.9

    hover_texts:
      continue: "<yellow>[Continue conversation]"
      command: "<green>[Select this option]"
      close: "<red>[End conversation]"
      back: "<blue>[Go back]"

    [execution_setting]: true

  # ================================
  # [ADVANCED EXAMPLE 2] - [Permission/Health Based Type]
  # Health + permission conditions with branching
  # ================================
  2:
    name: "<green><bold>[Healer Name] <bold:false><white>[The Healer]"
    [icon_property]: ":[healer_icon]:"

    [default_property]: "basic_[healing]"

    commands:
      1:
        command: '[healing effect] %player%'
        delay: 0

    conditions:
      '1': # [Critical condition]
        type: health
        min: 1
        max: [low_health]
        [tree_property]: "emergency_[healing]"
        sound: 'urgent'
      '2': # [VIP condition]
        type: permission
        value: [vip.permission]
        [tree_property]: "vip_[healing]"
        sound: 'special'
      '3': # [Item + health condition combination]
        type: placeholders
        placeholders:
          '1': { value: [health_placeholder], result: [medium_health] }
          '2': { value: [item_placeholder], result: [healing_item] }
        [tree_property]: "prepared_[healing]"
        sound: 'prepared'

    [tree_section]:
      "emergency_[healing]":
        1:
          type: connector
          lines:
            - "<red>[Emergency message]!"
            - "<yellow>[Immediate help]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<green>[Instant heal] (Free)"
            - "<blue>[Full recovery] (Free)"
            - "<purple>[Enhancement healing]"
          options:
            1:
              command: "[heal command] %player% [instant_amount]"
              delay: 0
            2:
              command: "[heal command] %player% full"
              delay: 10
            3:
              command: "[heal command] %player% full"
              delay: 10
              # Additional enhancement command
            # Could add second command here

      "vip_[healing]":
        1:
          type: connector
          lines:
            - "<gold>[VIP greeting]!"
            - "<yellow>[Exclusive service]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<rainbow>[Premium healing package]"
            - "<gold>[Stat enhancement]"
            - "<blue>[Standard healing]"
          suggestion: "<gold>[VIP suggestion]!</gold>"
          options:
            1:
              command: "[premium heal] %player%"
              delay: 20
            2:
              command: "[stat boost] %player% [stats]"
              delay: 30
            3:
              connect: 3

      "prepared_[healing]":
        1:
          type: connector
          lines:
            - "<blue>[Prepared message]!"
            - "<green>[Efficiency message]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<green>[Enhanced healing]"
            - "<blue>[Craft better potions]"
            - "<yellow>[Learn techniques]"
          options:
            1:
              command: "[enhanced heal] %player%"
              delay: 15
            2:
              command: "[teach command] %player% [craft_recipe]"
              delay: 25
            3:
              connect: 3
        
        3: # Teaching submenu
          type: classic
          lines:
            - "<white>[Teaching line 1]."
            - "<yellow>[Teaching line 2]."
            - "<green>[Encouragement]!"

      "basic_[healing]":
        1:
          type: option
          lines:
            - "<green>[Basic healing] ([cost] coins)"
            - "<blue>[Potion refill] ([cost] coins)"
            - "<yellow>[Health advice]"
          options:
            1:
              command: "[basic heal] %player% [amount]"
              delay: 10
            2:
              command: "[give command] %player% [healing_potion] 3"
              delay: 5
            3:
              connect: 2
        
        2: # Advice
          type: classic
          lines:
            - "<white>[Health advice 1]."
            - "<yellow>[Health advice 2]."
            - "<green>[Stay healthy message]!"

    sounds:
      "default":
        name: [healer.ambient.sound]
        volume: 1.0
        pitch: 1.0
      "urgent":
        name: [urgent.sound.name]
        volume: 1.5
        pitch: 1.3
      "special":
        name: [special.sound.name]
        volume: 1.2
        pitch: 1.1
      "prepared":
        name: [prepared.sound.name]
        volume: 1.0
        pitch: 1.0

    [execution_setting]: true
```