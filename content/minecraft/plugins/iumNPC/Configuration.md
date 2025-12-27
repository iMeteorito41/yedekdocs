## Configuration

### Basic NPC Structure

```yml
npcs:
  <NPC_ID>:                          # Citizens NPC ID
    name: "<color><bold>NPC Name"    # Display name with formatting
    npcIcon: ":custom_icon:"         # NPCs portait
    
    # Default interaction for unmatched conditions
    chat:
      - "Hello there!"
      - "How can I help?"
      - ""                           # Always include third line even if it is empty
    
    # Use dialogue tree system
    default_dialogue: "default_tree"
    
    # Global commands (execute on every interaction)
    commands:
      1:
        command: 'playsound entity.villager.ambient master %player%'
        delay: 10                    # Delay in ticks (20 = 1 second)
    
    # Condition-based interactions
    conditions: { }
    
    # Dialogue tree definitions
    dialogues: { }
    
    # Sound definitions
    sounds: { }
    
    # Execution settings
    asConsole: true                  # Run commands as console
```

### Condition System

Conditions are checked in numeric order. **First match wins**.

**Available Condition Types:**

#### Money Condition
```yml
conditions:
  '1':
    type: money
    value: 1000                      # Minimum balance required
    dialogue_tree: "wealthy_response"
    sound: 'rich_customer'
```

#### Health Range
```yml
conditions:
  '2':
    type: health
    min: 1                           # Minimum health (inclusive)
    max: 10                          # Maximum health (inclusive)
    dialogue_tree: "injured_player"
    sound: 'concerned'
```

#### Hunger Level
```yml
conditions:
  '3':
    type: hunger
    min: 0                           # Minimum food level
    max: 8                           # Maximum food level
    dialogue_tree: "hungry_player"
```

#### Item Requirements
```yml
# Player has ANY of these items (OR logic)
conditions:
  '4':
    type: item
    valueType: or
    values:
      1: { material: DIAMOND_SWORD }
      2: { material: IRON_SWORD }
    dialogue_tree: "armed_player"
```

#### Permission Check
```yml
conditions:
  '6':
    type: permission
    value: vip.member                # Permission node to check
    dialogue_tree: "vip_greeting"
```

#### PlaceholderAPI Integration
```yml
# Single placeholder check
conditions:
  '7':
    type: placeholder
    value: player_level              # Placeholder without % symbols
    result: 25                       # Expected value
    dialogue_tree: "high_level"
```

### Dialogue Trees

The dialogue system supports three interaction types:

#### Classic Dialogue
Simple message that auto-closes after display.
```yml
dialogues:
  "simple_message":
    1:
      type: classic
      lines:
        - "<green>Welcome to our shop!"
        - "<white>Everything is 20% off today."
        - ""
```

#### Connector Dialogue
Message with a continue button leading to another node.
```yml
dialogues:
  "story_intro":
    1:
      type: connector
      lines:
        - "<blue>Welcome, adventurer!"
        - "<yellow>Let me tell you a story..."
        - ""
      connect: 2                     # Goes to node 2 when clicked

    2:
      type: classic
      lines:
        - "<white>Long ago, in a distant land..."
        - "<gray>Heroes like you were legends."
        - ""
```

#### Option Dialogue
Interactive choices for players to select.
```yml
dialogues:
  "shop_menu":
    1:
      type: option
      lines:
        - "<blue>Browse our weapon selection"
        - "<green>View armor collection"
        - "<red>Exit shop"
      suggestion: "<rainbow>What interests you today?</rainbow>"
      options:
        1:
          connect: 2                 # Go to weapons menu
        2:
          connect: 3                 # Go to armor menu
        3:
          connect: -1                # -1 = close dialogue

    2: # Weapons submenu
      type: option
      lines:
        - "<gold>Diamond Sword (500 coins)"
        - "<blue>Iron Sword (100 coins)"
        - "<yellow>Back to main menu"
      options:
        1:
          command: "eco take %player% 500"
          delay: 15
        2:
          command: "eco take %player% 100"
          delay: 15
        3:
          connect: 1                 # Back to main menu
```

### Sound System

Define custom sounds for different situations:

```yml
sounds:
  "default":
    name: entity.villager.ambient    # Minecraft sound name
    volume: 1.0                      # Volume (0.0-2.0+)
    pitch: 1.0                       # Pitch (0.0-2.0+)
  
  "rich_customer":
    name: entity.villager.celebrate
    volume: 1.2
    pitch: 1.3
  
  "concerned":
    name: entity.villager.hurt
    volume: 1.0
    pitch: 1.1
  
  "evening_ambiance":
    name: block.note_block.harp
    volume: 0.8
    pitch: 1.4
```

**Sound Tips:**
- Use standard Minecraft sound names
- Volume range: `0.8-1.2` for balanced audio
- Higher pitch = "brighter" feel, lower pitch = "deeper" feel
- Test sounds with `/playsound` before adding to config

---