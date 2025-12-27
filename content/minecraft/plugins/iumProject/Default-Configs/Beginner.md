## Beginner Configuration

> **IMPORTANT**  
YML is currently working perfectly, but if you encounter any issues, please contact us so that others do not encounter similar problems.

```yml
# ================================
# [Plugin Name] - Beginner Level Configuration
# Ultra simple setups, single conditions, minimal complexity
# Perfect for first-time users learning the system
# ================================

[main_config_section]:
  # ================================
  # [EXAMPLE 1] - Very Simple [Type]
  # Just basic [functionality] and one simple [feature]
  # ================================
  1:
    name: "<yellow><bold>[Character Name] <bold:false><white>[Title/Role]"
    [icon_property]: ":[icon_identifier]:"

    # Simple [default interaction]
    [default_message]:
      - "<white>[Welcome message]!"
      - "<yellow>[Secondary message]."
      - ""

    # No global commands - keep it simple

    conditions:
      '1': # Only one condition - [condition type] players
        type: [condition_type]
        min: [min_value]
        max: [max_value]
        [tree_property]: "[condition]_guest"
        sound: '[sound_profile]'

    # Everyone else gets default
    [default_property]: "normal_guest"

    [tree_section]:
      "[condition]_guest":
        1:
          type: classic
          lines:
            - "<green>[Condition message]!"
            - "<yellow>[Help message]."
            - "<white>[Positive message]."

      "normal_guest":
        1:
          type: connector
          lines:
            - "<white>[General greeting]!"
            - "<yellow>[Question message]?"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<green>[Positive option]"
            - "<blue>[Negative option]"
          options:
            1:
              command: "[give command] %player% [item] 1"
              delay: 5
            2:
              connect: -1

    sounds:
      "default":
        name: [default.sound.name]
        volume: 1
        pitch: 1
      "[sound_profile]":
        name: [condition.sound.name]
        volume: 1
        pitch: 1.1

    hover_texts:
      continue: "<yellow>[Continue text]"
      command: "<green>[Action text]"
      close: "<red>[Leave text]"

    [execution_setting]: true

  # ================================
  # [EXAMPLE 2] - Simple [Type 2]
  # Just basic [functionality], one condition
  # ================================
  2:
    name: "<purple><bold>[Character Name] <bold:false><dark_purple>[Title]"
    [icon_property]: ":[icon_identifier]:"

    [default_message]:
      - "<purple>[Welcome message]..."
      - "<white>[Question message]?"
      - ""

    conditions:
      '1': # [Condition type] players get special [interaction]
        type: money
        value: [amount]
        [tree_property]: "[special]_[interaction]"
        sound: 'mystical'

    [default_property]: "basic_[interaction]"

    [tree_section]:
      "[special]_[interaction]":
        1:
          type: classic
          lines:
            - "<gold>[Special message]!"
            - "<yellow>[Positive outcome]."
            - "<purple>[Final message]."

      "basic_[interaction]":
        1:
          type: connector
          lines:
            - "<purple>[Process message]."
            - "<white>[Action message]..."
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<blue>[Option 1]"
            - "<yellow>[Option 2]"
          options:
            1:
              connect: 3
            2:
              connect: 4

        3:
          type: classic
          lines:
            - "<green>[Good outcome]!"
            - "<yellow>[Advice message]."
            - "<white>[Encouragement]."

        4:
          type: classic
          lines:
            - "<orange>[Warning message]."
            - "<red>[Caution advice]."
            - "<white>[Safety message]."

    sounds:
      "default":
        name: [default.sound.name]
        volume: 0.8
        pitch: 0.8
      "mystical":
        name: [special.sound.name]
        volume: 0.5
        pitch: 0.8

    hover_texts:
      continue: "<purple>[Continue text]"
      command: "<blue>[Command text]"
      close: "<red>[End text]"

    [execution_setting]: true

  # ================================
  # [EXAMPLE 3] - Simple [Type 3]
  # Basic [functionality], one [condition] condition
  # ================================
  3:
    name: "<yellow><bold>[Character Name] <bold:false><gray>[Title]"
    [icon_property]: ":[icon_identifier]:"

    [default_message]:
      - "<white>[Welcome message]!"
      - "<yellow>[Question message]?"
      - ""

    conditions:
      '1': # [Condition description]
        type: money
        value: [amount]
        [tree_property]: "[condition]_customer"
        sound: 'happy'

    [default_property]: "[default]_customer"

    [tree_section]:
      "[condition]_customer":
        1:
          type: connector
          lines:
            - "<green>[Condition success]! Great!"
            - "<yellow>[Follow up question]?"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<blue>[Option 1] ([cost] coins)"
            - "<green>[Option 2] ([cost] coins)"
          options:
            1:
              command: "[give command] %player% [item] 2"
              delay: 5
            2:
              command: "[give command] %player% [item] 1"
              delay: 5

      "[default]_customer":
        1:
          type: connector
          lines:
            - "<gray>[Default condition]?"
            - "<white>[Reassurance message]!"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<green>[Free option]?"
            - "<blue>[Alternative question]?"
          options:
            1:
              command: "[give command] %player% [basic_item] 1"
              delay: 3
            2:
              connect: 3

        3:
          type: classic
          lines:
            - "<yellow>[Advice 1]."
            - "<green>[Advice 2]."
            - "<white>[Encouragement]!"

    sounds:
      "default":
        name: [default.sound.name]
        volume: 1
        pitch: 1
      "happy":
        name: [positive.sound.name]
        volume: 1
        pitch: 1.2

    hover_texts:
      continue: "<yellow>[Continue text]"
      command: "<green>[Action text]"
      close: "<red>[Leave text]"

    [execution_setting]: true

  # ================================
  # [EXAMPLE 4] - Simple [Type 4]
  # Basic [functionality], [item] condition
  # ================================
  4:
    name: "<red><bold>[Character Name] <bold:false><dark_red>[Title]"
    [icon_property]: ":[icon_identifier]:"

    [default_message]:
      - "<white>[Welcome question]?"
      - "<red>[Offer message]!"
      - ""

    conditions:
      '1': # Players with any [item]
        type: item
        valueType: or
        values:
          1:
            material: [ITEM_1]
          2:
            material: [ITEM_2]
        [tree_property]: "[condition]_student"
        sound: 'proud'

    [default_property]: "new_student"

    [tree_section]:
      "[condition]_student":
        1:
          type: classic
          lines:
            - "<green>[Success message]."
            - "<yellow>[Progress message]."
            - "<white>[Encouragement]!"

      "new_student":
        1:
          type: connector
          lines:
            - "<white>[New user message]?"
            - "<yellow>[Everyone message]."
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<blue>[Learn option]"
            - "<green>[Get item option]"
          options:
            1:
              connect: 3
            2:
              command: "[give command] %player% [item] 1"
              delay: 5

        3:
          type: classic
          lines:
            - "<blue>[Instruction 1]."
            - "<yellow>[Instruction 2]."
            - "<white>[Final advice]!"

    sounds:
      "default":
        name: [default.sound.name]
        volume: 1
        pitch: 0.9
      "proud":
        name: [positive.sound.name]
        volume: 1
        pitch: 1

    hover_texts:
      continue: "<red>[Continue text]"
      command: "<green>[Action text]"
      close: "<red>[Stop text]"

    [execution_setting]: true
```