## Configuration

### Basic [Main Feature] Structure

```yml
[main_config_section]:
  <[IDENTIFIER]>:                        # [Description of identifier]
    name: "<color><bold>[Display Name]"  # Display name with formatting
    [icon_property]: ":custom_icon:"     # [Description of icon system]
    
    # Default interaction for unmatched conditions
    [default_interaction]:
      - "[Default message line 1]"
      - "[Default message line 2]"
      - ""                               # Always include third line even if empty
    
    # Use [system] tree system
    [default_tree_property]: "default_tree"
    
    # Global commands (execute on every interaction)
    commands:
      1:
        command: '[example command] %player%'
        delay: 10                        # Delay in ticks (20 = 1 second)
    
    # Condition-based interactions
    conditions: { }
    
    # [Tree system] definitions
    [tree_section]: { }
    
    # Sound definitions
    sounds: { }
    
    # Execution settings
    [execution_setting]: true            # Run commands as console
```

### Condition System

Conditions are checked in numeric order. **First match wins**.

**Available Condition Types:**

#### Money Condition
```yml
conditions:
  '1':
    type: money
    value: 1000                          # Minimum balance required
    [tree_property]: "wealthy_response"
    sound: 'rich_customer'
```

#### Health Range
```yml
conditions:
  '2':
    type: health
    min: 1                               # Minimum health (inclusive)
    max: 10                              # Maximum health (inclusive)
    [tree_property]: "injured_player"
    sound: 'concerned'
```

#### Hunger Level
```yml
conditions:
  '3':
    type: hunger
    min: 0                               # Minimum food level
    max: 8                               # Maximum food level
    [tree_property]: "hungry_player"
```

#### Item Requirements
```yml
# Player has ANY of these items (OR logic)
conditions:
  '4':
    type: item
    valueType: or
    values:
      1: { material: [ITEM_1] }
      2: { material: [ITEM_2] }
    [tree_property]: "armed_player"
```

#### Permission Check
```yml
conditions:
  '6':
    type: permission
    value: [permission.node]             # Permission node to check
    [tree_property]: "vip_greeting"
```

#### PlaceholderAPI Integration
```yml
# Single placeholder check
conditions:
  '7':
    type: placeholder
    value: [placeholder_name]            # Placeholder without % symbols
    result: [expected_value]             # Expected value
    [tree_property]: "high_level"
```

### [Tree System] Trees

The [system] supports three interaction types:

#### Classic [Type]
Simple message that auto-closes after display.
```yml
[tree_section]:
  "[tree_name]":
    1:
      type: classic
      lines:
        - "<green>[Message line 1]"
        - "<white>[Message line 2]"
        - ""
```

#### Connector [Type]
Message with a continue button leading to another node.
```yml
[tree_section]:
  "[tree_name]":
    1:
      type: connector
      lines:
        - "<blue>[Message line 1]"
        - "<yellow>[Message line 2]"
        - ""
      connect: 2                         # Goes to node 2 when clicked

    2:
      type: classic
      lines:
        - "<white>[Message line 1]"
        - "<gray>[Message line 2]"
        - ""
```

#### Option [Type]
Interactive choices for players to select.
```yml
[tree_section]:
  "[tree_name]":
    1:
      type: option
      lines:
        - "<blue>[Option 1 description]"
        - "<green>[Option 2 description]"
        - "<red>[Option 3 description]"
      suggestion: "<rainbow>[Suggestion text]</rainbow>"
      options:
        1:
          connect: 2                     # Go to [target] menu
        2:
          connect: 3                     # Go to [target] menu
        3:
          connect: -1                    # -1 = close [system]

    2: # [Submenu] example
      type: option
      lines:
        - "<gold>[Option with cost] ([cost] coins)"
        - "<blue>[Option with cost] ([cost] coins)"
        - "<yellow>[Back option]"
      options:
        1:
          command: "[economy command] %player% [amount]"
          delay: 15
        2:
          command: "[economy command] %player% [amount]"
          delay: 15
        3:
          connect: 1                     # Back to main menu
```

### Sound System

Define custom sounds for different situations:

```yml
sounds:
  "default":
    name: [minecraft.sound.name]         # Minecraft sound name
    volume: 1.0                          # Volume (0.0-2.0+)
    pitch: 1.0                           # Pitch (0.0-2.0+)
  
  "[sound_profile_1]":
    name: [minecraft.sound.name]
    volume: 1.2
    pitch: 1.3
  
  "[sound_profile_2]":
    name: [minecraft.sound.name]
    volume: 1.0
    pitch: 1.1
  
  "[sound_profile_3]":
    name: [minecraft.sound.name]
    volume: 0.8
    pitch: 1.4
```

**Sound Tips:**
- Use standard Minecraft sound names
- Volume range: `0.8-1.2` for balanced audio
- Higher pitch = "brighter" feel, lower pitch = "deeper" feel
- Test sounds with `/playsound` before adding to config

---