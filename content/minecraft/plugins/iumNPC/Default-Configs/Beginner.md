## Beginner Configuration

> **IMPORTANT**  
YML is currently working perfectly, but if you encounter any issues, please contact us so that others do not encounter similar problems.

```yml
# ================================
# iumNPC - Beginner Level NPCs
# Ultra simple dialogues, single conditions, minimal complexity
# Perfect for first-time users learning the system
# ================================

npcs:
  # ================================
  # INNKEEPER - Very Simple Host
  # Just basic welcome and one simple service
  # ================================
  1:
    name: "<yellow><bold>Anna <bold:false><white>the Innkeeper"
    npcIcon: ":npc_innkeeper:"

    # Simple welcome
    chat:
      - "<white>Welcome traveler!"
      - "<yellow>Rest here safely."
      - ""

    # No global commands - keep it simple

    conditions:
      '1': # Only one condition - hungry players
        type: hunger
        min: 0
        max: 8
        dialogue_tree: "hungry_guest"
        sound: 'kind'

    # Everyone else gets default
    default_dialogue: "normal_guest"

    dialogues:
      "hungry_guest":
        1:
          type: classic
          lines:
            - "<green>You look hungry!"
            - "<yellow>Here, take some bread."
            - "<white>Feel better soon."

      "normal_guest":
        1:
          type: connector
          lines:
            - "<white>Hello there!"
            - "<yellow>Need anything?"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<green>Yes, some food please"
            - "<blue>No thanks"
          options:
            1:
              command: "give %player% bread 1"
              delay: 5
            2:
              connect: -1

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 1
      "kind":
        name: entity.villager.yes
        volume: 1
        pitch: 1.1

    hover_texts:
      continue: "<yellow>Talk more"
      command: "<green>Choose this"
      close: "<red>Leave"

    asConsole: true

  # ================================
  # ORACLE - Simple Fortune Teller
  # Just basic predictions, one condition
  # ================================
  2:
    name: "<purple><bold>Sage <bold:false><dark_purple>Maya"
    npcIcon: ":npc_oracle:"

    chat:
      - "<purple>I see the future..."
      - "<white>What do you want to know?"
      - ""

    conditions:
      '1': # Rich players get special reading
        type: money
        value: 200
        dialogue_tree: "rich_reading"
        sound: 'mystical'

    default_dialogue: "basic_reading"

    dialogues:
      "rich_reading":
        1:
          type: classic
          lines:
            - "<gold>Your wealth brings clear visions!"
            - "<yellow>I see great success ahead."
            - "<purple>Fortune smiles on you."

      "basic_reading":
        1:
          type: connector
          lines:
            - "<purple>Let me look into your future."
            - "<white>The spirits are speaking..."
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Tell me something good"
            - "<yellow>Any warnings?"
          options:
            1:
              connect: 3
            2:
              connect: 4

        3:
          type: classic
          lines:
            - "<green>Good times are coming!"
            - "<yellow>Stay positive and hopeful."
            - "<white>Believe in yourself."

        4:
          type: classic
          lines:
            - "<orange>Be careful with strangers."
            - "<red>Trust your instincts."
            - "<white>Stay safe out there."

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 0.8
        pitch: 0.8
      "mystical":
        name: block.portal.ambient
        volume: 0.5
        pitch: 0.8

    hover_texts:
      continue: "<purple>Learn more"
      command: "<blue>Choose this"
      close: "<red>End reading"

    asConsole: true

  # ================================
  # TRADER - Simple Shop Owner
  # Basic buy/sell, one money condition
  # ================================
  3:
    name: "<yellow><bold>Jim <bold:false><gray>the Trader"
    npcIcon: ":npc_trader:"

    chat:
      - "<white>Welcome to my shop!"
      - "<yellow>What do you need?"
      - ""

    conditions:
      '1': # Customers with money
        type: money
        value: 50
        dialogue_tree: "buying_customer"
        sound: 'happy'

    default_dialogue: "poor_customer"

    dialogues:
      "buying_customer":
        1:
          type: connector
          lines:
            - "<green>You have money! Great!"
            - "<yellow>What would you like to buy?"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Some food (10 coins)"
            - "<green>A tool (20 coins)"
          options:
            1:
              command: "give %player% apple 2"
              delay: 5
            2:
              command: "give %player% wooden_pickaxe 1"
              delay: 5

      "poor_customer":
        1:
          type: connector
          lines:
            - "<gray>No money today?"
            - "<white>That's okay!"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<green>Any free stuff?"
            - "<blue>How to make money?"
          options:
            1:
              command: "give %player% stick 1"
              delay: 3
            2:
              connect: 3

        3:
          type: classic
          lines:
            - "<yellow>Try mining or farming."
            - "<green>Help other players too."
            - "<white>You'll earn money soon!"

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 1
      "happy":
        name: entity.villager.yes
        volume: 1
        pitch: 1.2

    hover_texts:
      continue: "<yellow>Keep talking"
      command: "<green>Buy this"
      close: "<red>Leave shop"

    asConsole: true

  # ================================
  # WARRIOR - Simple Trainer
  # Basic fighting tips, weapon condition
  # ================================
  4:
    name: "<red><bold>Rex <bold:false><dark_red>the Trainer"
    npcIcon: ":npc_warrior:"

    chat:
      - "<white>Want to learn fighting?"
      - "<red>I can teach you!"
      - ""

    conditions:
      '1': # Players with any weapon
        type: item
        valueType: or
        values:
          1:
            material: WOODEN_SWORD
          2:
            material: STONE_SWORD
        dialogue_tree: "armed_student"
        sound: 'proud'

    default_dialogue: "new_student"

    dialogues:
      "armed_student":
        1:
          type: classic
          lines:
            - "<green>Good! You have a weapon."
            - "<yellow>Now practice your swings."
            - "<white>You'll get stronger!"

      "new_student":
        1:
          type: connector
          lines:
            - "<white>New to fighting?"
            - "<yellow>Everyone starts somewhere."
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Teach me the basics"
            - "<green>Give me a weapon"
          options:
            1:
              connect: 3
            2:
              command: "give %player% wooden_sword 1"
              delay: 5

        3:
          type: classic
          lines:
            - "<blue>Hold your weapon firmly."
            - "<yellow>Aim before you swing."
            - "<white>Practice makes perfect!"

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 0.9
      "proud":
        name: entity.villager.yes
        volume: 1
        pitch: 1

    hover_texts:
      continue: "<red>Learn more"
      command: "<green>Do this"
      close: "<red>Stop training"

    asConsole: true
```