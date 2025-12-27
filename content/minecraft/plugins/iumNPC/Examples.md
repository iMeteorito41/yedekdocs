## Examples

> **IMPORTANT**  
These YMLs are currently working perfectly, but if you encounter any issues, please contact us so that others do not encounter similar problems.

### Complete Shop NPC
```yml
npcs:
  1:
    name: "<yellow><bold>Marcus <bold:false><gray>the Merchant"
    npcIcon: ":npc_merchant:"
    
    default_dialogue: "basic_greeting"
    
    conditions:
      '1':
        type: money
        value: 1000
        dialogue_tree: "premium_customer"
        sound: 'rich'
      '2':
        type: money
        value: 100
        dialogue_tree: "regular_customer"
        sound: 'normal'
      '3':
        type: money
        value: 1
        dialogue_tree: "budget_customer"
        sound: 'poor'
    
    dialogues:
      "basic_greeting":
        1:
          type: classic
          lines:
            - "<white>Welcome to my shop!"
            - "<gray>Browse our wares."
            - ""
      
      "premium_customer":
        1:
          type: connector
          lines:
            - "<gold>Ah, a wealthy customer!"
            - "<yellow>Allow me to show premium items."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<purple>Legendary Gear (1000 coins)"
            - "<blue>Premium Package (500 coins)"
            - "<yellow>Browse regular items"
          suggestion: "<rainbow>Exclusive items available!</rainbow>"
          options:
            1:
              command: "crate give %player% legendary 1"
              delay: 20
            2:
              command: "crate give %player% premium 1"
              delay: 20
            3:
              connect: 3
        
        3:
          type: classic
          lines:
            - "<white>Regular shop items here."
            - "<gray>Quality guaranteed!"
            - ""
      
      "regular_customer":
        1:
          type: option
          lines:
            - "<green>Food & Supplies (50 coins)"
            - "<blue>Basic Tools (75 coins)"
            - "<red>Just browsing"
          options:
            1:
              command: "eco take %player% 50"
              delay: 10
            2:
              command: "eco take %player% 75"
              delay: 10
            3:
              connect: -1
      
      "budget_customer":
        1:
          type: connector
          lines:
            - "<dark_gray>Times are tough, eh?"
            - "<white>Let me help you out..."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<green>Accept free bread"
            - "<yellow>Work for coins"
            - "<red>No thank you"
          options:
            1:
              command: "give %player% bread 3"
              delay: 0
            2:
              command: "warp %player% jobs"
              delay: 20
            3:
              connect: -1
    
    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1.0
        pitch: 1.0
      "rich":
        name: entity.villager.celebrate
        volume: 1.2
        pitch: 1.1
      "normal":
        name: entity.villager.yes
        volume: 1.0
        pitch: 1.0
      "poor":
        name: entity.villager.no
        volume: 0.8
        pitch: 0.9
    
    hover_texts:
      continue: "<yellow>Continue shopping"
      command: "<green>Purchase this item"
      close: "<red>Leave shop"
    
    asConsole: true
```

### Complex Quest NPC
```yml
npcs:
  2:
    name: "<purple><bold>Wizard <bold:false><blue>Eldrin"
    npcIcon: ":npc_wizard:"
    
    default_dialogue: "basic_wizard"
    
    commands:
      1:
        command: 'particle enchantment_table ~ ~2 ~ 1 1 1 0.1 50'
        delay: 0
    
    conditions:
      '1':
        type: placeholders
        placeholders:
          '1': { value: player_level, result: 30 }
          '2': { value: player_world, result: world_the_end }
        dialogue_tree: "master_wizard"
        sound: 'mystical'
      '2':
        type: item
        valueType: and
        values:
          1: { material: ENCHANTED_BOOK }
          2: { material: EXPERIENCE_BOTTLE }
        dialogue_tree: "apprentice_wizard"
        sound: 'interested'
      '3':
        type: placeholder
        value: server_time_H
        result: 0
        dialogue_tree: "midnight_wizard"
        sound: 'mysterious'
    
    dialogues:
      "basic_wizard":
        1:
          type: classic
          lines:
            - "<blue>Greetings, traveler."
            - "<white>The arcane arts await study."
            - ""
      
      "master_wizard":
        1:
          type: connector
          lines:
            - "<purple>Incredible! An End warrior!"
            - "<gold>You deserve my greatest magic."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<rainbow>Receive Master's Blessing"
            - "<purple>Learn Ancient Spells"
            - "<blue>Ask about the End"
          suggestion: "<gold>Master-level magic awaits!</gold>"
          options:
            1:
              command: "give %player% end_crystal 1"
              delay: 30
            2:
              command: "crate give %player% spells 1"
              delay: 30
            3:
              connect: 3
        
        3:
          type: classic
          lines:
            - "<dark_purple>The End holds many secrets..."
            - "<purple>You've seen what few have witnessed."
            - ""
      
      "apprentice_wizard":
        1:
          type: option
          lines:
            - "<blue>Enhance my equipment"
            - "<green>Trade magical items"
            - "<yellow>Learn basic spells"
          options:
            1:
              command: "enchant %player% unbreaking 3"
              delay: 25
            2:
              connect: 2
            3:
              command: "give %player% experience_bottle 5"
              delay: 15
        
        2:
          type: classic
          lines:
            - "<green>A fair trade indeed."
            - "<white>Your items have been enhanced."
            - ""
      
      "midnight_wizard":
        1:
          type: connector
          lines:
            - "<dark_blue>The witching hour approaches..."
            - "<purple>Special magic stirs at midnight."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<dark_purple>Perform midnight ritual"
            - "<blue>Brew mysterious potion"
            - "<gray>Leave quietly"
          suggestion: "<dark_purple>Midnight magic is powerful...</dark_purple>"
          options:
            1:
              command: "give %player% totem_of_undying 1"
              delay: 40
            2:
              command: "give %player% potion{Potion:\"night_vision\"} 3"
              delay: 20
            3:
              connect: -1
    
    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1.0
        pitch: 0.8
      "mystical":
        name: entity.ender_dragon.growl
        volume: 0.5
        pitch: 1.5
      "interested":
        name: block.enchantment_table.use
        volume: 1.0
        pitch: 1.0
      "mysterious":
        name: entity.witch.ambient
        volume: 0.8
        pitch: 0.9
    
    asConsole: true
```

### Time-Based Service NPC
```yml
npcs:
  3:
    name: "<gold><bold>Innkeeper <bold:false><yellow>Sarah"
    npcIcon: ":npc_innkeeper:"
    
    default_dialogue: "closed_inn"
    
    conditions:
      '1':
        type: placeholder
        value: server_time_H
        result: 18
        dialogue_tree: "dinner_service"
        sound: 'dinner'
      '2':
        type: placeholder
        value: server_time_H
        result: 22
        dialogue_tree: "late_night"
        sound: 'quiet'
      '3':
        type: placeholder
        value: server_time_H
        result: 8
        dialogue_tree: "breakfast_service"
        sound: 'morning'
    
    dialogues:
      "closed_inn":
        1:
          type: classic
          lines:
            - "<gray>The inn is currently closed."
            - "<white>Please come back during service hours."
            - ""
      
      "dinner_service":
        1:
          type: option
          lines:
            - "<gold>Order dinner special (25 coins)"
            - "<green>Rent a room (50 coins)"
            - "<blue>Just looking around"
          suggestion: "<yellow>Welcome to dinner service!</yellow>"
          options:
            1:
              command: "eco take %player% 25"
              delay: 15
            2:
              command: "eco take %player% 50"
              delay: 20
            3:
              connect: -1
      
      "breakfast_service":
        1:
          type: option
          lines:
            - "<orange>Fresh breakfast (15 coins)"
            - "<brown>Coffee and pastries (10 coins)"
            - "<yellow>Just coffee (5 coins)"
          options:
            1:
              command: "eco take %player% 15"
              delay: 10
            2:
              command: "eco take %player% 10"
              delay: 10
            3:
              command: "eco take %player% 5"
              delay: 5
      
      "late_night":
        1:
          type: connector
          lines:
            - "<blue>Up late tonight?"
            - "<gray>I have some hot soup left..."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<orange>Accept warm soup"
            - "<purple>Ask for a room"
            - "<gray>Just passing through"
          options:
            1:
              command: "give %player% mushroom_stew 1"
              delay: 10
            2:
              command: "eco take %player% 30"
              delay: 15
            3:
              connect: -1
    
    sounds:
      "default":
        name: entity.villager.ambient
        volume: 1.0
        pitch: 1.1
      "dinner":
        name: entity.villager.celebrate
        volume: 1.0
        pitch: 1.2
      "morning":
        name: entity.villager.yes
        volume: 1.1
        pitch: 1.3
      "quiet":
        name: block.note_block.harp
        volume: 0.7
        pitch: 0.9
    
    asConsole: true
```

---