{% hint style="success" %}
The primary purpose of MapPublisher is to prevent the main server from becoming overloaded. This ensures that you will not encounter any TPS issues on the main server when creating realms. For this reason, you will need two separate servers. One will be your main server, and the other will be the server that creates and transmits the Realms world in real time.<br>
{% endhint %}

# Adding Furniture

## ItemsAdder

1. **First**, find out the type of furniture you want to add (**ArmorStand** or **ItemFrame**).

2. Open `armor_stand.yml` or `item_frame.yml` file from `plugins/iumfurniture/furniture` folder depending on the type of furniture.

3. There are **2 ways to add furniture**:

### a. Add without namespace

You can add an item without namespace.

- Example:  
  `/iaget furniture:yellow_chair`  
  Here, the furniture namespace `yellow_chair` is the ID of the furniture.

- If you want to add it to the config file, it should look like this:

  ```yaml
  yellow_chair:
    furniture-name: Name-Here
    price: Price-Here (Max 6 Digit)
  ```

---

### b. Add with namespace

You can add items with a namespace to make it possible to add furnitures with the same ID but in a different namespace.

- Example:  
  `oneline/iaget furniture:yellow_chair`  
  `/iaget iumfurniture:yellow_chair`

  Here, `yellow_chair` is still the ID, but the namespace differentiates the furniture.

- If you want to add it to the config file, it should look like this:

  ```yaml
  furniture:yellow_chair:
    furniture-name: Name-Here
    price: Price-Here (Max 6 Digit)

  iumfurniture:yellow_chair:
    furniture-name: Name-Here
    price: Price-Here (Max 6 Digit)
  ```

---

Finally, use the following command and enjoy:

```bash
/iumfurniture reload
```