## Expert Configuration

> **IMPORTANT**  
YML is currently working perfectly, but if you encounter any issues, please contact us so that others do not encounter similar problems.

```yml
# ================================
# iumNPC - Expert Level NPCs
# Moderate complexity, multiple conditions, branched dialogues
# Good for users familiar with basic system
# ================================

npcs:
  # ================================
  # INNKEEPER - Experienced Host
  # Multiple service tiers, time-based interactions
  # ================================
  5:
    name: "<yellow><bold>Thomas <bold:false><brown>the Innkeeper"
    npcIcon: ":npc_innkeeper:"

    chat:
      - "<white>Welcome to the Golden Hearth Inn!"
      - "<yellow>Finest lodging in the kingdom."
      - ""

    commands:
      1:
        command: 'playsound minecraft:block.note_block.harp master %player% ~ ~ ~ 1 1.1'
        delay: 8
      2:
        command: 'heal %player%'
        delay: 45

    conditions:
      '1': # Night time guests (special evening service)
        type: placeholder
        value: server_time_H
        result: 20
        dialogue_tree: "evening_service"
        sound: 'cozy'
        commands:
          1:
            command: 'give %player% bed 1'
            delay: 15

      '2': # Hungry and poor guests
        type: hunger
        min: 0
        max: 6
        dialogue_tree: "hungry_poor_guest"
        sound: 'sympathetic'

      '3': # Wealthy regular customers
        type: money
        value: 2000
        dialogue_tree: "vip_guest"
        sound: 'pleased'
        commands:
          1:
            command: 'give %player% golden_apple 1'
            delay: 5

      '4': # Injured travelers
        type: health
        min: 1
        max: 12
        dialogue_tree: "injured_traveler"
        sound: 'concerned'

    default_dialogue: "regular_guest"

    dialogues:
      "evening_service":
        1:
          type: connector
          lines:
            - "<dark_blue>The evening brings weary travelers."
            - "<yellow>Our finest rooms await you."
            - "<white>What brings you here tonight?"
          connect: 2

        2:
          type: option
          lines:
            - "<purple>Premium suite (100 coins)"
            - "<blue>Standard room (50 coins)"
            - "<green>Just need some food"
          options:
            1:
              command: "eco take %player% 100"
              delay: 5
            2:
              command: "eco take %player% 50"
              delay: 5
            3:
              connect: 3

        3:
          type: classic
          lines:
            - "<green>Here's our evening special!"
            - "<yellow>Warm stew and fresh bread."
            - "<white>Perfect for a cold night."

      "hungry_poor_guest":
        1:
          type: connector
          lines:
            - "<orange>You look famished, friend."
            - "<white>I can see you're short on coin."
            - "<green>Let me help you out."
          connect: 2

        2:
          type: option
          lines:
            - "<blue>I can work for food"
            - "<green>Any charity meals?"
            - "<gray>I'll manage somehow"
          options:
            1:
              connect: 3
            2:
              command: "give %player% bread 2"
              delay: 10
            3:
              connect: 4

        3:
          type: classic
          lines:
            - "<blue>Clean the tables and I'll feed you."
            - "<yellow>Honest work for honest pay."
            - "<green>Come back when you're done!"

        4:
          type: classic
          lines:
            - "<white>Wait, take this bread anyway."
            - "<yellow>No one leaves my inn hungry."
            - "<green>Pay it forward when you can."

      "vip_guest":
        1:
          type: connector
          lines:
            - "<gold>A distinguished guest returns!"
            - "<yellow>Your usual table is ready."
            - "<white>What shall it be today?"
          connect: 2

        2:
          type: option
          lines:
            - "<purple>Royal feast (500 coins)"
            - "<gold>Private dining (200 coins)"
            - "<blue>Surprise me with something special"
          options:
            1:
              command: "eco take %player% 500"
              delay: 8
            2:
              command: "eco take %player% 200"
              delay: 8
            3:
              connect: 3

        3:
          type: classic
          lines:
            - "<purple>Chef's special mystery dish!"
            - "<gold>Made with our finest ingredients."
            - "<white>I think you'll love this surprise."

      "injured_traveler":
        1:
          type: connector
          lines:
            - "<red>By the gods, you're badly hurt!"
            - "<white>Sit down immediately!"
            - "<yellow>Let me tend to your wounds."
          connect: 2

        2:
          type: option
          lines:
            - "<green>Please help me heal"
            - "<blue>Just need a place to rest"
            - "<yellow>Do you know any healers?"
          options:
            1:
              command: "heal %player%"
              delay: 15
            2:
              command: "give %player% bed 1"
              delay: 10
            3:
              connect: 3

        3:
          type: classic
          lines:
            - "<blue>The temple healer is very skilled."
            - "<yellow>She's just north of the market."
            - "<white>Tell her Thomas sent you."

      "regular_guest":
        1:
          type: connector
          lines:
            - "<white>Welcome to our establishment!"
            - "<yellow>How may I serve you today?"
            - ""
          connect: 2

        2:
          type: option
          lines:
            - "<green>I need food and drink"
            - "<blue>Looking for a room"
            - "<yellow>Tell me about this place"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<green>Fresh ale and hot meals all day!"
            - "<yellow>Our cook makes the best stew in town."
            - "<white>Enjoy your meal, friend!"

        4:
          type: classic
          lines:
            - "<blue>Rooms are 50 coins per night."
            - "<white>Includes breakfast and bath access."
            - "<yellow>Shall I reserve one for you?"

        5:
          type: classic
          lines:
            - "<white>The Golden Hearth has served travelers for decades."
            - "<yellow>We pride ourselves on comfort and safety."
            - "<green>You're always welcome here!"

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 1.1
      "cozy":
        name: entity.villager.ambient
        volume: 1.2
        pitch: 1.3
      "sympathetic":
        name: entity.villager.ambient
        volume: 1
        pitch: 0.9
      "pleased":
        name: entity.villager.celebrate
        volume: 1.1
        pitch: 1.2
      "concerned":
        name: entity.villager.hurt
        volume: 1
        pitch: 1.1

    hover_texts:
      continue: "<yellow>Continue the conversation"
      command: "<green>Choose this service"
      close: "<red>Leave the inn"

    asConsole: true

  # ================================
  # ORACLE - Mystical Seer
  # Complex readings, item-based fortunes, time conditions
  # ================================
  6:
    name: "<dark_purple><bold>Celestine <bold:false><purple>the Oracle"
    npcIcon: ":npc_oracle:"

    chat:
      - "<purple>The cosmic winds whisper secrets..."
      - "<dark_purple>What mysteries shall we unveil?"
      - ""

    commands:
      1:
        command: 'playsound minecraft:block.portal.ambient master %player% ~ ~ ~ 0.7 0.8'
        delay: 12
      2:
        command: 'particle portal ~ ~2 ~ 0.3 0.3 0.3 0.1 15'
        delay: 25

    conditions:
      '1': # Midnight mystic hour
        type: placeholder
        value: server_time_H
        result: 0
        dialogue_tree: "midnight_prophecy"
        sound: 'mystical'
        commands:
          1:
            command: 'effect give %player% night_vision 300 1'
            delay: 0

      '2': # Players with magical items
        type: item
        valueType: or
        values:
          1:
            material: ENCHANTED_BOOK
          2:
            material: ENDER_PEARL
          3:
            material: GOLDEN_APPLE
        dialogue_tree: "magical_seeker"
        sound: 'impressed'

      '3': # High level players (experienced)
        type: placeholder
        value: player_level
        result: 20
        dialogue_tree: "experienced_soul"
        sound: 'wise'

      '4': # Wealthy fortune seekers
        type: money
        value: 1500
        dialogue_tree: "premium_reading"
        sound: 'pleased'

    default_dialogue: "curious_seeker"

    dialogues:
      "midnight_prophecy":
        1:
          type: connector
          lines:
            - "<dark_purple>The witching hour amplifies all visions!"
            - "<purple>Ancient powers stir in the darkness."
            - "<white>Your destiny reveals itself clearly..."
          connect: 2

        2:
          type: option
          lines:
            - "<gold>Reveal my ultimate destiny"
            - "<blue>Show me hidden dangers"
            - "<green>What opportunities await?"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<gold>I see greatness in your future path!"
            - "<yellow>Leadership and wisdom will define you."
            - "<purple>Embrace challenges as stepping stones."

        4:
          type: classic
          lines:
            - "<red>Beware of false friends bearing gifts."
            - "<yellow>Trust your instincts in dark places."
            - "<white>Preparation saves the prepared soul."

        5:
          type: classic
          lines:
            - "<green>Three paths of prosperity open soon."
            - "<yellow>Choose the one that challenges you most."
            - "<blue>Growth comes through brave choices."

      "magical_seeker":
        1:
          type: connector
          lines:
            - "<purple>Ah! You carry items touched by magic."
            - "<gold>The ethereal energies are strong with you."
            - "<white>This enhances my sight greatly..."
          connect: 2

        2:
          type: option
          lines:
            - "<purple>Enhance my magical abilities"
            - "<blue>Read the aura of my items"
            - "<gold>Predict my magical journey"
          options:
            1:
              command: "give %player% experience_bottle 3"
              delay: 10
            2:
              connect: 3
            3:
              connect: 4

        3:
          type: classic
          lines:
            - "<blue>Your items pulse with ancient power."
            - "<purple>They were meant to find you."
            - "<white>Use them wisely, their magic is pure."

        4:
          type: classic
          lines:
            - "<gold>I see you mastering powerful spells."
            - "<purple>Your magical journey has just begun."
            - "<yellow>Seek the library of forgotten tomes."

      "experienced_soul":
        1:
          type: connector
          lines:
            - "<white>An experienced soul approaches!"
            - "<purple>Your aura speaks of many adventures."
            - "<gold>What wisdom do you seek now?"
          connect: 2

        2:
          type: option
          lines:
            - "<red>Show me my greatest challenge"
            - "<blue>What have I learned so far?"
            - "<green>Where should I go next?"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<red>A test of leadership awaits you."
            - "<yellow>Others will look to you for guidance."
            - "<white>Trust in your accumulated wisdom."

        4:
          type: classic
          lines:
            - "<blue>You've learned that strength comes from within."
            - "<green>Patience and persistence are your virtues."
            - "<yellow>Knowledge shared is knowledge multiplied."

        5:
          type: classic
          lines:
            - "<green>The distant lands call your name."
            - "<blue>Seek the mountain peaks at dawn."
            - "<purple>Your greatest adventure awaits there."

      "premium_reading":
        1:
          type: connector
          lines:
            - "<gold>Your generous offering opens deeper visions."
            - "<purple>The spirits are pleased with your respect."
            - "<white>What profound truth do you seek?"
          connect: 2

        2:
          type: option
          lines:
            - "<gold>The meaning of my life's purpose"
            - "<purple>My connection to the cosmic forces"
            - "<blue>The legacy I will leave behind"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<gold>Your purpose is to bridge worlds."
            - "<white>You connect the material and spiritual."
            - "<purple>Your very existence brings balance."

        4:
          type: classic
          lines:
            - "<purple>The cosmic forces flow through you."
            - "<blue>You are a conduit for ancient wisdom."
            - "<gold>Trust the energy that guides you."

        5:
          type: classic
          lines:
            - "<blue>Your legacy will inspire generations."
            - "<white>Knowledge preserved, wisdom passed down."
            - "<yellow>Your influence echoes through time."

      "curious_seeker":
        1:
          type: connector
          lines:
            - "<purple>Curiosity brought you to my sanctuary."
            - "<white>The spirits sense your open heart."
            - "<yellow>What guidance do you seek?"
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Tell me about my future"
            - "<green>What should I focus on?"
            - "<yellow>Any warnings for me?"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<blue>I see interesting times ahead."
            - "<white>New friendships and discoveries await."
            - "<green>Stay open to unexpected opportunities."

        4:
          type: classic
          lines:
            - "<green>Focus on developing your inner strength."
            - "<yellow>Knowledge and compassion are your tools."
            - "<white>Small daily improvements lead to greatness."

        5:
          type: classic
          lines:
            - "<yellow>Be cautious of shortcuts to power."
            - "<red>True strength requires time and effort."
            - "<white>Listen to your inner voice of wisdom."

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 0.8
        pitch: 0.7
      "mystical":
        name: block.portal.ambient
        volume: 0.6
        pitch: 0.5
      "impressed":
        name: entity.player.levelup
        volume: 1
        pitch: 1.1
      "wise":
        name: block.enchantment_table.use
        volume: 0.8
        pitch: 0.9
      "pleased":
        name: entity.villager.celebrate
        volume: 1
        pitch: 1.2

    hover_texts:
      continue: "<purple>Delve deeper into the mysteries"
      command: "<dark_purple>Choose your mystical path"
      close: "<red>End the mystical encounter"

    asConsole: true

  # ================================
  # TRADER - Business Merchant
  # Multiple trading options, wealth-based service levels
  # ================================
  7:
    name: "<yellow><bold>Victoria <bold:false><gray>the Trader"
    npcIcon: ":npc_trader:"

    chat:
      - "<white>Welcome to Victoria's Premium Trading!"
      - "<yellow>Quality goods, honest dealings."
      - ""

    commands:
      1:
        command: 'playsound minecraft:entity.villager.ambient master %player%'
        delay: 6
      2:
        command: 'playsound minecraft:block.note_block.pling master %player% ~ ~ ~ 1 1.4'
        delay: 20

    conditions:
      '1': # Premium VIP customers
        type: money
        value: 5000
        dialogue_tree: "vip_customer"
        sound: 'rich'
        commands:
          1:
            command: 'give %player% emerald 3'
            delay: 0

      '2': # Bulk traders with valuable items
        type: item
        valueType: and
        values:
          1:
            material: DIAMOND
          2:
            material: EMERALD
        dialogue_tree: "bulk_trader"
        sound: 'interested'

      '3': # Regular paying customers
        type: money
        value: 500
        dialogue_tree: "regular_customer"
        sound: 'friendly'

      '4': # New customers with some money
        type: money
        value: 50
        dialogue_tree: "starter_customer"
        sound: 'encouraging'

    default_dialogue: "window_shopper"

    dialogues:
      "vip_customer":
        1:
          type: connector
          lines:
            - "<gold>My most valued customer returns!"
            - "<yellow>I've been saving special items for you."
            - "<white>What interests you today?"
          connect: 2

        2:
          type: option
          lines:
            - "<purple>Rare collectibles showcase"
            - "<gold>Investment opportunities"
            - "<blue>Custom order requests"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<purple>Behold! Items from distant realms."
            - "<gold>Each piece tells a unique story."
            - "<white>Perfect for a discerning collector."

        4:
          type: classic
          lines:
            - "<gold>I have insider knowledge on emerging markets."
            - "<green>Invest now, profit later."
            - "<yellow>Your wealth will multiply wisely."

        5:
          type: classic
          lines:
            - "<blue>I can acquire anything you desire."
            - "<white>My network spans the known world."
            - "<yellow>Give me time, I'll find it."

      "bulk_trader":
        1:
          type: connector
          lines:
            - "<green>Excellent! You have high-value inventory."
            - "<yellow>I'm always interested in bulk deals."
            - "<white>Let's discuss business terms."
          connect: 2

        2:
          type: option
          lines:
            - "<green>Sell everything at bulk rates"
            - "<blue>Trade for equivalent rare items"
            - "<yellow>Get current market analysis"
          options:
            1:
              command: "eco give %player% 2000"
              delay: 15
            2:
              connect: 3
            3:
              connect: 4

        3:
          type: classic
          lines:
            - "<blue>I'll trade these for enchanted gear."
            - "<green>Equal value, better utility."
            - "<white>A wise business decision!"

        4:
          type: classic
          lines:
            - "<yellow>Diamond prices are climbing steadily."
            - "<green>Emeralds remain stable and reliable."
            - "<blue>Perfect time for strategic trading."

      "regular_customer":
        1:
          type: connector
          lines:
            - "<white>Good to see a returning customer!"
            - "<yellow>Business has been excellent lately."
            - "<green>What can I help you find today?"
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Browse general merchandise"
            - "<green>Tools and equipment section"
            - "<red>Weapons and armor display"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<blue>Food, materials, and daily essentials."
            - "<white>Everything you need for comfortable living."
            - "<green>Quality guaranteed on all items!"

        4:
          type: classic
          lines:
            - "<green>Professional-grade tools for serious work."
            - "<yellow>Durable, efficient, reasonably priced."
            - "<white>The right tool makes all the difference."

        5:
          type: classic
          lines:
            - "<red>Combat gear for the adventurous spirit."
            - "<white>Protection and offense in perfect balance."
            - "<yellow>Safety first, victory second!"

      "starter_customer":
        1:
          type: connector
          lines:
            - "<white>Welcome! I see you're building your resources."
            - "<green>Smart to start with quality basics."
            - "<yellow>What essentials do you need?"
          connect: 2

        2:
          type: option
          lines:
            - "<green>Basic survival kit"
            - "<blue>Starter tool package"
            - "<yellow>Budget meal supplies"
          options:
            1:
              command: "give %player% wooden_sword 1"
              delay: 8
            2:
              command: "give %player% stone_pickaxe 1"
              delay: 8
            3:
              command: "give %player% bread 5"
              delay: 8

      "window_shopper":
        1:
          type: connector
          lines:
            - "<gray>Just browsing today?"
            - "<white>That's perfectly fine with me."
            - "<yellow>Feel free to look around!"
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Tell me about your business"
            - "<green>Any free samples?"
            - "<yellow>How can I afford to shop here?"
          options:
            1:
              connect: 3
            2:
              command: "give %player% apple 1"
              delay: 5
            3:
              connect: 4

        3:
          type: classic
          lines:
            - "<white>I've been trading for fifteen years."
            - "<yellow>Quality and trust are my foundations."
            - "<green>Every customer matters to me."

        4:
          type: classic
          lines:
            - "<yellow>Work hard, save consistently."
            - "<green>Help others, they'll help you back."
            - "<blue>Smart investments pay off over time."

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 1
      "rich":
        name: entity.villager.celebrate
        volume: 1.3
        pitch: 1.2
      "interested":
        name: entity.villager.ambient
        volume: 1.2
        pitch: 1.3
      "friendly":
        name: entity.villager.yes
        volume: 1.1
        pitch: 1.1
      "encouraging":
        name: entity.villager.ambient
        volume: 1
        pitch: 1.2

    hover_texts:
      continue: "<yellow>Continue business discussion"
      command: "<green>Select this business option"
      close: "<red>End business meeting"

    asConsole: true

  # ================================
  # WARRIOR - Combat Instructor
  # Training levels, equipment checks, combat readiness
  # ================================
  8:
    name: "<red><bold>Captain <bold:false><dark_red>Steel"
    npcIcon: ":npc_warrior:"

    chat:
      - "<white>Soldier! Ready for training?"
      - "<gray>This academy forges true warriors."
      - ""

    commands:
      1:
        command: 'playsound minecraft:entity.zombie.attack_iron_door master %player% ~ ~ ~ 1 0.9'
        delay: 4
      2:
        command: 'effect give %player% resistance 60 1'
        delay: 35

    conditions:
      '1': # Well-equipped veterans
        type: item
        valueType: and
        values:
          1:
            material: DIAMOND_SWORD
          2:
            material: DIAMOND_CHESTPLATE
          3:
            material: SHIELD
        dialogue_tree: "veteran_warrior"
        sound: 'impressed'

      '2': # Moderately equipped fighters
        type: item
        valueType: and
        values:
          1:
            material: IRON_SWORD
          2:
            material: IRON_CHESTPLATE
        dialogue_tree: "competent_fighter"
        sound: 'approving'

      '3': # Wounded soldiers
        type: health
        min: 1
        max: 10
        dialogue_tree: "wounded_soldier"
        sound: 'concerned'
        commands:
          1:
            command: 'heal %player%'
            delay: 0

      '4': # Basic equipped recruits
        type: item
        valueType: or
        values:
          1:
            material: WOODEN_SWORD
          2:
            material: STONE_SWORD
          3:
            material: LEATHER_CHESTPLATE
        dialogue_tree: "basic_recruit"
        sound: 'training'

    default_dialogue: "new_recruit"

    dialogues:
      "veteran_warrior":
        1:
          type: connector
          lines:
            - "<gold>Outstanding! A true warrior approaches."
            - "<red>Your equipment shows real combat experience."
            - "<white>What advanced training interests you?"
          connect: 2

        2:
          type: option
          lines:
            - "<purple>Master combat techniques"
            - "<gold>Leadership and tactics"
            - "<red>Elite warrior certification"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<purple>Perfect your timing and precision."
            - "<red>Every movement must have purpose."
            - "<white>True mastery comes from constant practice."

        4:
          type: classic
          lines:
            - "<gold>A warrior must also be a leader."
            - "<blue>Strategy wins more battles than strength."
            - "<white>Study your enemies, protect your allies."

        5:
          type: classic
          lines:
            - "<red>You've earned your place among the elite."
            - "<gold>Few reach this level of skill."
            - "<white>Use your abilities to protect the innocent."

      "competent_fighter":
        1:
          type: connector
          lines:
            - "<green>Good equipment, solid foundation."
            - "<white>You're ready for intermediate training."
            - "<yellow>Which skills need improvement?"
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Advanced sword techniques"
            - "<green>Shield and defense mastery"
            - "<yellow>Combat mobility training"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<blue>Learn to read your opponent's stance."
            - "<red>Anticipate, adapt, and counter-attack."
            - "<white>The sword is an extension of your will."

        4:
          type: classic
          lines:
            - "<green>Defense creates offensive opportunities."
            - "<blue>A well-timed block can save your life."
            - "<white>Master the shield, master survival."

        5:
          type: classic
          lines:
            - "<yellow>Speed and positioning win battles."
            - "<green>Be where your enemy doesn't expect."
            - "<white>Mobility is a weapon itself."

      "wounded_soldier":
        1:
          type: connector
          lines:
            - "<red>Soldier down! Medical attention needed!"
            - "<white>Hold still, let me assess your injuries."
            - "<yellow>How did this happen?"
          connect: 2

        2:
          type: option
          lines:
            - "<green>Please heal my wounds"
            - "<blue>It's just a training injury"
            - "<yellow>I was ambushed by bandits"
          options:
            1:
              command: "heal %player%"
              delay: 10
            2:
              connect: 3
            3:
              connect: 4

        3:
          type: classic
          lines:
            - "<blue>Training injuries are part of learning."
            - "<white>But always prioritize safety first."
            - "<green>Live to fight another day, soldier."

        4:
          type: classic
          lines:
            - "<yellow>Bandits prey on the unprepared."
            - "<red>Travel in groups when possible."
            - "<white>Your vigilance will improve with experience."

      "basic_recruit":
        1:
          type: connector
          lines:
            - "<white>I see you have basic equipment."
            - "<green>That's a good start for training."
            - "<yellow>What combat skills do you want to learn?"
          connect: 2

        2:
          type: option
          lines:
            - "<blue>Sword fighting fundamentals"
            - "<green>Basic defensive techniques"
            - "<yellow>Combat awareness training"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<blue>Stance, grip, and basic strikes first."
            - "<white>Practice these until they're natural."
            - "<green>Muscle memory saves lives in combat."

        4:
          type: classic
          lines:
            - "<green>Learn to protect yourself before attacking."
            - "<blue>A living defensive fighter beats a dead hero."
            - "<white>Patience and protection win battles."

        5:
          type: classic
          lines:
            - "<yellow>Always watch your surroundings."
            - "<red>Threats can come from any direction."
            - "<white>Awareness is your first line of defense."

      "new_recruit":
        1:
          type: connector
          lines:
            - "<white>A new face in my training grounds."
            - "<gray>No equipment? That's your first problem."
            - "<yellow>Want to become a real fighter?"
          connect: 2

        2:
          type: option
          lines:
            - "<green>Yes, train me!"
            - "<blue>What equipment do I need?"
            - "<gray>Maybe I'm not ready"
          options:
            1:
              connect: 3
            2:
              connect: 4
            3:
              connect: 5

        3:
          type: classic
          lines:
            - "<green>Excellent attitude! That's what I like to see."
            - "<white>Get some basic gear and return."
            - "<yellow>We'll make a warrior of you yet."

        4:
          type: classic
          lines:
            - "<blue>Sword, armor, shield - the basics."
            - "<white>Start with what you can afford."
            - "<yellow>Quality gear makes quality warriors."

        5:
          type: classic
          lines:
            - "<gray>Combat isn't for everyone, that's true."
            - "<white>But knowing self-defense is always wise."
            - "<green>Think it over and return if interested."

    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1
        pitch: 0.8
      "impressed":
        name: entity.player.levelup
        volume: 1.2
        pitch: 1.1
      "approving":
        name: entity.villager.yes
        volume: 1.1
        pitch: 0.9
      "concerned":
        name: entity.villager.hurt
        volume: 1
        pitch: 1.1
      "training":
        name: entity.zombie.attack_iron_door
        volume: 0.8
        pitch: 1.2

    hover_texts:
      continue: "<red>Continue military training"
      command: "<green>Select this training option"
      close: "<red>End training session"

    asConsole: true
```