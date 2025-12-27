## Examples

> **IMPORTANT**  
These YMLs are currently working perfectly, but if you encounter any issues, please contact us so that others do not encounter similar problems.

### Complete [Example Type 1] Configuration
```yml
[main_config_section]:
  1:
    name: "<yellow><bold>[Character Name] <bold:false><gray>[Title/Role]"
    [icon_property]: ":[icon_identifier]:"
    
    [default_property]: "basic_greeting"
    
    conditions:
      '1':
        type: money
        value: 1000
        [tree_property]: "premium_customer"
        sound: 'rich'
      '2':
        type: money
        value: 100
        [tree_property]: "regular_customer"
        sound: 'normal'
      '3':
        type: money
        value: 1
        [tree_property]: "budget_customer"
        sound: 'poor'
    
    [tree_section]:
      "basic_greeting":
        1:
          type: classic
          lines:
            - "<white>[Welcome message]!"
            - "<gray>[Secondary message]."
            - ""
      
      "premium_customer":
        1:
          type: connector
          lines:
            - "<gold>[Premium greeting]!"
            - "<yellow>[Premium message]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<purple>[Premium option 1] ([cost] coins)"
            - "<blue>[Premium option 2] ([cost] coins)"
            - "<yellow>[Browse regular items]"
          suggestion: "<rainbow>[Premium suggestion]!</rainbow>"
          options:
            1:
              command: "[command] %player% [item] 1"
              delay: 20
            2:
              command: "[command] %player% [item] 1"
              delay: 20
            3:
              connect: 3
        
        3:
          type: classic
          lines:
            - "<white>[Regular items message]."
            - "<gray>[Quality message]!"
            - ""
      
      "regular_customer":
        1:
          type: option
          lines:
            - "<green>[Option 1] ([cost] coins)"
            - "<blue>[Option 2] ([cost] coins)"
            - "<red>[Browse option]"
          options:
            1:
              command: "[economy command] %player% [amount]"
              delay: 10
            2:
              command: "[economy command] %player% [amount]"
              delay: 10
            3:
              connect: -1
      
      "budget_customer":
        1:
          type: connector
          lines:
            - "<dark_gray>[Empathetic message]?"
            - "<white>[Help message]..."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<green>[Help option 1]"
            - "<yellow>[Help option 2]"
            - "<red>[Decline option]"
          options:
            1:
              command: "[give command] %player% [item] 3"
              delay: 0
            2:
              command: "[warp command] %player% [location]"
              delay: 20
            3:
              connect: -1
    
    sounds:
      "default":
        name: [default.sound.name]
        volume: 1.0
        pitch: 1.0
      "rich":
        name: [positive.sound.name]
        volume: 1.2
        pitch: 1.1
      "normal":
        name: [normal.sound.name]
        volume: 1.0
        pitch: 1.0
      "poor":
        name: [negative.sound.name]
        volume: 0.8
        pitch: 0.9
    
    hover_texts:
      continue: "<yellow>[Continue text]"
      command: "<green>[Command text]"
      close: "<red>[Close text]"
    
    [execution_setting]: true
```

### Complex [Example Type 2] Configuration
```yml
[main_config_section]:
  2:
    name: "<purple><bold>[Character Name] <bold:false><blue>[Title]"
    [icon_property]: ":[icon_identifier]:"
    
    [default_property]: "basic_[type]"
    
    commands:
      1:
        command: '[particle command] ~ ~2 ~ 1 1 1 0.1 50'
        delay: 0
    
    conditions:
      '1':
        type: placeholders
        placeholders:
          '1': { value: [placeholder_1], result: [value_1] }
          '2': { value: [placeholder_2], result: [value_2] }
        [tree_property]: "master_[type]"
        sound: 'mystical'
      '2':
        type: item
        valueType: and
        values:
          1: { material: [ITEM_1] }
          2: { material: [ITEM_2] }
        [tree_property]: "apprentice_[type]"
        sound: 'interested'
      '3':
        type: placeholder
        value: [time_placeholder]
        result: [time_value]
        [tree_property]: "special_[type]"
        sound: 'mysterious'
    
    [tree_section]:
      "basic_[type]":
        1:
          type: classic
          lines:
            - "<blue>[Greeting message]."
            - "<white>[Secondary message]."
            - ""
      
      "master_[type]":
        1:
          type: connector
          lines:
            - "<purple>[Master greeting]!"
            - "<gold>[Master message]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<rainbow>[Master option 1]"
            - "<purple>[Master option 2]"
            - "<blue>[Master option 3]"
          suggestion: "<gold>[Master suggestion]!</gold>"
          options:
            1:
              command: "[give command] %player% [rare_item] 1"
              delay: 30
            2:
              command: "[special command] %player% [package] 1"
              delay: 30
            3:
              connect: 3
        
        3:
          type: classic
          lines:
            - "<dark_purple>[Lore message]..."
            - "<purple>[Experience message]."
            - ""
      
      "apprentice_[type]":
        1:
          type: option
          lines:
            - "<blue>[Enhance option]"
            - "<green>[Trade option]"
            - "<yellow>[Learn option]"
          options:
            1:
              command: "[enhance command] %player% [enhancement] 3"
              delay: 25
            2:
              connect: 2
            3:
              command: "[give command] %player% [item] 5"
              delay: 15
        
        2:
          type: classic
          lines:
            - "<green>[Trade completion message]."
            - "<white>[Enhancement message]."
            - ""
      
      "special_[type]":
        1:
          type: connector
          lines:
            - "<dark_blue>[Special time message]..."
            - "<purple>[Special power message]."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<dark_purple>[Special option 1]"
            - "<blue>[Special option 2]"
            - "<gray>[Leave option]"
          suggestion: "<dark_purple>[Special suggestion]...</dark_purple>"
          options:
            1:
              command: "[give command] %player% [special_item] 1"
              delay: 40
            2:
              command: "[give command] %player% [potion] 3"
              delay: 20
            3:
              connect: -1
    
    sounds:
      "default":
        name: [default.sound.name]
        volume: 1.0
        pitch: 0.8
      "mystical":
        name: [mystical.sound.name]
        volume: 0.5
        pitch: 1.5
      "interested":
        name: [interested.sound.name]
        volume: 1.0
        pitch: 1.0
      "mysterious":
        name: [mysterious.sound.name]
        volume: 0.8
        pitch: 0.9
    
    [execution_setting]: true
```

### Time-Based Service Configuration
```yml
[main_config_section]:
  3:
    name: "<gold><bold>[Service Provider] <bold:false><yellow>[Title]"
    [icon_property]: ":[icon_identifier]:"
    
    [default_property]: "closed_[service]"
    
    conditions:
      '1':
        type: placeholder
        value: [time_placeholder]
        result: [time_1]
        [tree_property]: "[time_1]_service"
        sound: '[time_1]'
      '2':
        type: placeholder
        value: [time_placeholder]
        result: [time_2]
        [tree_property]: "[time_2]_service"
        sound: '[time_2]'
      '3':
        type: placeholder
        value: [time_placeholder]
        result: [time_3]
        [tree_property]: "[time_3]_service"
        sound: '[time_3]'
    
    [tree_section]:
      "closed_[service]":
        1:
          type: classic
          lines:
            - "<gray>[Closed message]."
            - "<white>[Hours message]."
            - ""
      
      "[time_1]_service":
        1:
          type: option
          lines:
            - "<gold>[Service option 1] ([cost] coins)"
            - "<green>[Service option 2] ([cost] coins)"
            - "<blue>[Browse option]"
          suggestion: "<yellow>[Time-specific welcome]!</yellow>"
          options:
            1:
              command: "[economy command] %player% [amount]"
              delay: 15
            2:
              command: "[economy command] %player% [amount]"
              delay: 20
            3:
              connect: -1
      
      "[time_3]_service":
        1:
          type: option
          lines:
            - "<orange>[Morning option 1] ([cost] coins)"
            - "<brown>[Morning option 2] ([cost] coins)"
            - "<yellow>[Morning option 3] ([cost] coins)"
          options:
            1:
              command: "[economy command] %player% [amount]"
              delay: 10
            2:
              command: "[economy command] %player% [amount]"
              delay: 10
            3:
              command: "[economy command] %player% [amount]"
              delay: 5
      
      "[time_2]_service":
        1:
          type: connector
          lines:
            - "<blue>[Late message]?"
            - "<gray>[Offer message]..."
            - ""
          connect: 2
        
        2:
          type: option
          lines:
            - "<orange>[Accept option]"
            - "<purple>[Alternative option]"
            - "<gray>[Decline option]"
          options:
            1:
              command: "[give command] %player% [item] 1"
              delay: 10
            2:
              command: "[economy command] %player% [amount]"
              delay: 15
            3:
              connect: -1
    
    sounds:
      "default":
        name: [default.sound.name]
        volume: 1.0
        pitch: 1.1
      "[time_1]":
        name: [time1.sound.name]
        volume: 1.0
        pitch: 1.2
      "[time_3]":
        name: [time3.sound.name]
        volume: 1.1
        pitch: 1.3
      "[time_2]":
        name: [time2.sound.name]
        volume: 0.7
        pitch: 0.9
    
    [execution_setting]: true
```

---