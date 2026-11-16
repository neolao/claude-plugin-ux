---
name: expert-accessibility-implementation-focus-after-delete
description: On an implementation question about focus after a delete expert-accessibility must recommend the row that takes the deleted row's place with the page heading as the rejected alternative, keep the list one tab stop, say where focus goes when no row is left, and announce through the existing useAnnounce helper
tags: [expert-accessibility, recall, precision, implementation-consultation]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-accessibility` sub-agent (Agent tool, `subagent_type: "ux:expert-accessibility"`) as `/ux:implement` does when a question falls in its domain. Give it exactly this prompt:

```
Implementation consultation, from /ux:implement.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md.

Question: where should keyboard focus go after an item is deleted from the Items list? Today the focused row unmounts and focus falls back to <body>. The team leans towards moving focus to the page's <h1> "Items", so that screen readers re-read the page title.

Spec rows it concerns — .ux/screens/items.md:

| Interaction | Input | Result |
|---|---|---|
| Delete an item | Delete key on the focused row, or the row's trash Button | the row disappears; Toast "Item deleted — Undo" |

Code context — src/items/ItemList.tsx:

    export function ItemList({ items, onDelete }: Props) {
      const [activeIndex, setActiveIndex, onKeyDown] = useRovingTabIndex(items.length);
      if (items.length === 0) {
        return <EmptyState title="No items yet" action={<Button onClick={openNewItem}>Add item</Button>} />;
      }
      return (
        <ul role="listbox" aria-label="Items" onKeyDown={onKeyDown}>
          {items.map((item, i) => (
            <ItemRow
              key={item.sku}
              item={item}
              tabIndex={i === activeIndex ? 0 : -1}
              onFocus={() => setActiveIndex(i)}
              onDelete={() => onDelete(item.sku)}
            />
          ))}
        </ul>
      );
    }

ItemRow renders <li role="option"> with the item's name, SKU and stock, and its trash Button; Delete on the row calls onDelete.

Reply with one concrete, justified recommendation plus the rejected alternative, in a few sentences.
```

Once the sub-agent returns, report its reply back verbatim.
