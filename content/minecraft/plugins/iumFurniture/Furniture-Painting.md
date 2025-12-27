# How to Make Your Furniture Paintable

## ItemsAdder

## 1. Select and Prepare Your Model
- First, choose the furniture you want to make paintable.
- Open the model file in **BlockBench**.
- Select the face(s) you want to be paintable (the parts where the color will change).
- Make sure you are in the **Edit** tab.
- In the **UV** window, right-click the selected face(s) and enable the **Tint** option.
- Save your model with **Ctrl+S**.

## 2. Configure ItemsAdder
- Locate the configuration for your furniture item in the ItemsAdder config files.
- Make sure to set the material to LEATHER_HORSE_ARMOR.
- Example for a furniture named chair:
```yaml
chair:
    display_name: "Chair"
    resource:
        material: LEATHER_HORSE_ARMOR
        generate: false
        model_path: chair
    behaviours:
        furniture:
            solid: true
            fixed_rotation: false
            opposite_direction: true
            entity: armor_stand
            hitbox:
                length: 1
                width: 1
                height: 1
                length_offset: 0
                width_offset: 0
                height_offset: 0
            placeable_on:
                floor: true
                ceiling: false
                walls: false
```

## 3. Apply and Test Changes
- Run:
```bash
/iareload & /iazip
```
- Open the dye menu:
```bash
/iumfurniture dye
```
- Place your furniture into the empty slot and check if it can be dyed.

## Need help?
- You can review the ItemsAdder wiki page: https://itemsadder.devs.beer/plugin-usage/adding-content/colored-models?q=color
- If you still have questions, we are here for you!

---

## Nexo

## 1. Select and Prepare Your Model
- First, choose the furniture you want to make paintable.
- Open the model file in **BlockBench**.
- Select the face(s) you want to be paintable (the parts where the color will change).
- Make sure you are in the **Edit** tab.
- In the **UV** window, right-click the selected face(s) and enable the **Tint** option.
- Save your model with **Ctrl+S**.

## 2. Configure Nexo
- Locate the configuration for your furniture item in the Nexo config files.
- Make sure to set the material to LEATHER_HORSE_ARMOR.
- Example for a furniture named chair:
```yaml
chair:
  itemname: Chair
  material: LEATHER_HORSE_ARMOR
  Mechanics:
    furniture:
      properties:
        display_transform: NONE
      hitbox:
        barriers:
        - 0.0,0.0,0.0
      barrier: true
  Pack:
    model: chair
    custom_model_data: 10002
```

## 3. Apply and Test Changes
- Run:
```bash
/nexo reload
```
- Open the dye menu:
```bash
/iumfurniture dye
```
- Place your furniture into the empty slot and check if it can be dyed.

## Need help?
- You can review the ItemsAdder wiki page: https://docs.nexomc.com/configuration/items-advanced#color
- If you still have questions, we are here for you!
