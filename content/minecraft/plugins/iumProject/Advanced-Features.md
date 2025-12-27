## Advanced Features

### Global Commands
Commands that execute on every [main feature] interaction:
```yml
commands:
  1:
    command: '[command type] %player% [parameter] "<green>[Dynamic message]"'
    delay: 0
  2:
    command: '[sound command] [sound.name] master %player%'
    delay: 5
```

### Command Delays
Stagger command execution for better player experience:
```yml
options:
  1:
    command: "[economy command] %player% [amount]"
    delay: 10                        # Wait 0.5 seconds before executing
```

### Hover Text Customization
Customize button tooltip messages:
```yml
hover_texts:
  continue: "<yellow>[Continue text]"
  command: "<green>[Action text]"
  close: "<red>[Close text]"
  back: "<blue>[Back text]"
```

### Smart [Feature] System
[Main features] automatically [perform smart actions] during interactions with smooth [animation/transition] effects.

### Conditional Command Execution
Commands only execute when specific conditions are met:
```yml
conditions:
  '1':
    type: money
    value: [amount]
    [tree_property]: "[service_type]"
    commands:
      1:
        command: '[give command] %player% [item] 1'
        delay: 10
      2:
        command: '[warp command] %player% [location]'
        delay: 30
```

---