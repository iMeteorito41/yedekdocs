## Advanced Features

### Global Commands
Commands that execute on every NPC interaction:
```yml
commands:
  1:
    command: 'title %player% subtitle "<green>Interacting with NPC"'
    delay: 0
  2:
    command: 'playsound entity.experience_orb.pickup master %player%'
    delay: 5
```

### Command Delays
Stagger command execution for better player experience:
```yml
options:
  1:
    command: "eco take %player% 100"
    delay: 10                        # Wait 0.5 seconds before executing
```

### Hover Text Customization
Customize button tooltip messages:
```yml
hover_texts:
  continue: "<yellow>Continue the conversation"
  command: "<green>Choose this option"
  close: "<red>End conversation"
  back: "<blue>Go back"
```

### Smart Look System
NPCs automatically face players during interactions with smooth rotation animations.

### Conditional Command Execution
Commands only execute when specific conditions are met:
```yml
conditions:
  '1':
    type: money
    value: 1000
    dialogue_tree: "premium_service"
    commands:
      1:
        command: 'give %player% diamond 1'
        delay: 10
      2:
        command: 'warp %player% vip_area'
        delay: 30
```

---