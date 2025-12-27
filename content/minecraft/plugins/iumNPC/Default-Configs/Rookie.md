## Rookie Configuration

> **IMPORTANT**  
YML is currently working perfectly, but if you encounter any issues, please contact us so that others do not encounter similar problems.

```yml
# ================================
# iumNPC - Rookie Level NPCs
# Simple dialogues, minimal conditions, basic interactions
# Perfect for newcomers to learn the system
# ================================

npcs:
  # ================================
  # INNKEEPER - Simple Welcome & Rest
  # Basic hospitality, simple food service
  # ================================
  1:
    name: "<yellow><bold>Mary <bold:false><white>the Innkeeper"
    npcIcon: ":npc_innkeeper:"

    # Simple welcome message
    chat:
      - "<white>Welcome to our cozy inn!"
      - "<yellow>Make yourself at home."
      - ""

    # Basic healing command
    commands:
      1:
        command: 'playsound minecraft:block.note_block.harp master %player% ~ ~ ~ 1 1'
        delay: 5

    conditions:
      '1': # Hungry players
        type: hunger
        min: 0
        max: 10
        dialogue_tree: "hungry_traveler"
        sound: 'caring'
        commands:
          1:
            command: 'give %player% bread 2'
            delay: 10

      '2': # Low health players
        type: health
        min: 1
        max: 8
        dialogue_tree: "tired_guest"
        sound: 'worried'

    # Default for everyone else
    default_dialogue: "welcome_guest"

    dialogues:
      "hungry_traveler":
        1:
          type: classic
          lines:
            - "<green>You look hungry, dear!"
            - "<yellow>Here's some fresh bread."
            - "<white>Eat up and feel better."

      "tired_guest":
        1:
          type: connector
          lines:
            - "<orange>You seem tired, traveler."
            - "<white>Would you like to rest?"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<green>Yes, I need rest"
            - "<blue>Just passing through"
          options:
            1:
              command: "heal %player%"
              delay: 15
            2:
              connect: -1

      "welcome_guest":
        1:
          type: connector
          lines:
            - "<white>Welcome to Mary's Inn!"
            - "<yellow>How can I help you today?"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<green>I'd like some food"
            - "<blue>Tell me about this place"
          options:
            1:
              command: "give %player% cooked_beef 1"
              delay: 5
            2:
              connect: 3

        3:
          type: classic
          lines:
            - "<white>This inn has served travelers for years."
            - "<yellow>We offer food, rest, and safety."
            - "<green>Come back anytime you need help!"

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 1.1
      "caring":
        name: entity.villager.yes
        volume: 1.2
        pitch: 1.2
      "worried":
        name: entity.villager.hurt
        volume: 1
        pitch: 1.1

    hover_texts:
      continue: "<yellow>Continue talking"
      command: "<green>Choose this option"
      close: "<red>End conversation"

    asConsole: true

  # ================================
  # ORACLE - Simple Fortune Telling
  # Basic mystical advice, simple predictions
  # ================================
  2:
    name: "<purple><bold>Luna <bold:false><dark_purple>the Oracle"
    npcIcon: ":npc_oracle:"

    chat:
      - "<purple>The spirits speak to me..."
      - "<dark_purple>What do you seek to know?"
      - ""

    commands:
      1:
        command: 'playsound minecraft:block.portal.ambient master %player% ~ ~ ~ 0.5 0.9'
        delay: 8

    conditions:
      '1': # Night time for special readings
        type: placeholder
        value: server_time_H
        result: 22
        dialogue_tree: "midnight_vision"
        sound: 'mystical'

      '2': # Players with gold (basic wealth check)
        type: money
        value: 500
        dialogue_tree: "wealthy_seeker"
        sound: 'pleased'

    default_dialogue: "first_reading"

    dialogues:
      "midnight_vision":
        1:
          type: connector
          lines:
            - "<dark_purple>The midnight hour enhances my sight!"
            - "<purple>I see clearer visions now."
            - "<white>Let me read your future..."
          connect: 2

        2:
          type: classic
          lines:
            - "<gold>I see good fortune coming your way!"
            - "<yellow>Within three days, seek the eastern path."
            - "<purple>The spirits smile upon you."

      "wealthy_seeker":
        1:
          type: connector
          lines:
            - "<purple>Your coins carry good energy."
            - "<gold>Prosperity surrounds you."
            - "<white>What guidance do you need?"
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Tell me about love"
            - "<green>What about my future wealth?"
          options:
            1:
              connect: 3
            2:
              connect: 4

        3:
          type: classic
          lines:
            - "<pink>Love will find you when least expected."
            - "<white>Keep your heart open to new people."
            - "<purple>Trust the spirits' guidance."

        4:
          type: classic
          lines:
            - "<gold>Your wealth will grow through wise choices."
            - "<green>Invest in friendships and knowledge."
            - "<yellow>Generosity brings greater returns."

      "first_reading":
        1:
          type: connector
          lines:
            - "<purple>Welcome, seeker of wisdom."
            - "<white>I sense you're new to the mystical arts."
            - "<yellow>Let me give you a simple reading."
          connect: 2

        2:
          type: classic
          lines:
            - "<blue>I see adventure in your near future."
            - "<white>Stay curious and brave."
            - "<purple>Return when you need guidance."

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 0.8
        pitch: 0.8
      "mystical":
        name: block.portal.ambient
        volume: 0.6
        pitch: 0.7
      "pleased":
        name: entity.villager.celebrate
        volume: 1
        pitch: 1.1

    hover_texts:
      continue: "<purple>Hear more wisdom"
      command: "<dark_purple>Choose your path"
      close: "<red>End the reading"

    asConsole: true

  # ================================
  # TRADER - Simple Shop Owner
  # Basic goods, simple transactions
  # ================================
  3:
    name: "<yellow><bold>Bob <bold:false><gray>the Trader"
    npcIcon: ":npc_trader:"

    chat:
      - "<white>Welcome to Bob's General Store!"
      - "<yellow>Good prices, quality items."
      - ""

    commands:
      1:
        command: 'playsound minecraft:entity.villager.ambient master %player%'
        delay: 5

    conditions:
      '1': # Customers with money
        type: money
        value: 100
        dialogue_tree: "paying_customer"
        sound: 'happy'

      '2': # Poor customers
        type: money
        value: 10
        dialogue_tree: "broke_customer"
        sound: 'sympathetic'

    default_dialogue: "new_customer"

    dialogues:
      "paying_customer":
        1:
          type: connector
          lines:
            - "<green>Ah, a customer with coin!"
            - "<yellow>What can I sell you today?"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Show me your tools"
            - "<green>I need some food"
          options:
            1:
              command: "give %player% iron_pickaxe 1"
              delay: 10
            2:
              command: "give %player% apple 3"
              delay: 5

      "broke_customer":
        1:
          type: connector
          lines:
            - "<gray>Short on coins today?"
            - "<white>Don't worry, everyone starts somewhere."
            - "<yellow>Maybe I can help you out."
          connect: 2

        2:
          type: option
          lines:
            - "<green>Do you have any free items?"
            - "<blue>How can I earn money?"
          options:
            1:
              command: "give %player% wooden_sword 1"
              delay: 8
            2:
              connect: 3

        3:
          type: classic
          lines:
            - "<yellow>Try mining or farming to start."
            - "<green>Help other players for rewards."
            - "<white>Come back when you have some coins!"

      "new_customer":
        1:
          type: connector
          lines:
            - "<white>First time shopping here?"
            - "<yellow>I'm Bob, I run this store."
            - "<green>Take a look around!"
          connect: 2

        2:
          type: classic
          lines:
            - "<white>I sell tools, food, and basic supplies."
            - "<yellow>Fair prices for everyone."
            - "<green>Come back when you need something!"

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 1
      "happy":
        name: entity.villager.yes
        volume: 1.1
        pitch: 1.2
      "sympathetic":
        name: entity.villager.ambient
        volume: 1
        pitch: 0.9

    hover_texts:
      continue: "<yellow>Continue shopping"
      command: "<green>Buy this item"
      close: "<red>Leave the store"

    asConsole: true

  # ================================
  # WARRIOR - Basic Combat Trainer
  # Simple training, basic equipment advice
  # ================================
  4:
    name: "<red><bold>Sam <bold:false><dark_red>the Warrior"
    npcIcon: ":npc_warrior:"

    chat:
      - "<white>Greetings, newcomer!"
      - "<gray>Ready to learn about combat?"
      - ""

    commands:
      1:
        command: 'playsound minecraft:entity.zombie.attack_iron_door master %player% ~ ~ ~ 0.8 1'
        delay: 6

    conditions:
      '1': # Players with weapons
        type: item
        valueType: or
        values:
          1:
            material: WOODEN_SWORD
          2:
            material: STONE_SWORD
          3:
            material: IRON_SWORD
        dialogue_tree: "armed_recruit"
        sound: 'approving'

      '2': # Weak players (low health)
        type: health
        min: 1
        max: 10
        dialogue_tree: "wounded_fighter"
        sound: 'concerned'

    default_dialogue: "new_recruit"

    dialogues:
      "armed_recruit":
        1:
          type: connector
          lines:
            - "<green>Good! You have a weapon."
            - "<white>Now you need to learn how to use it."
            - "<yellow>Want some basic training?"
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Teach me combat basics"
            - "<green>I'm ready to fight!"
          options:
            1:
              connect: 3
            2:
              command: "effect give %player% strength 60 1"
              delay: 5

        3:
          type: classic
          lines:
            - "<blue>Keep your guard up, strike fast."
            - "<white>Practice on training dummies first."
            - "<green>Come back when you need more tips!"

      "wounded_fighter":
        1:
          type: connector
          lines:
            - "<red>You're hurt, soldier!"
            - "<white>Let me help you recover."
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<green>Please heal me"
            - "<blue>I can handle it"
          options:
            1:
              command: "heal %player%"
              delay: 10
            2:
              connect: -1

      "new_recruit":
        1:
          type: connector
          lines:
            - "<white>New to fighting, I see."
            - "<yellow>Everyone starts as a beginner."
            - "<green>Want to learn the basics?"
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Yes, teach me!"
            - "<gray>Maybe later"
          options:
            1:
              connect: 3
            2:
              connect: -1

        3:
          type: classic
          lines:
            - "<white>First, get a weapon and some armor."
            - "<yellow>Practice your timing and movement."
            - "<green>Return when you're better equipped!"

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 0.9
      "approving":
        name: entity.villager.yes
        volume: 1.1
        pitch: 1
      "concerned":
        name: entity.villager.hurt
        volume: 1
        pitch: 1.1

    hover_texts:
      continue: "<red>Continue training"
      command: "<green>Choose this training"
      close: "<red>End training session"

    asConsole: true
```