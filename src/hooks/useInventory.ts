import { useState } from 'react'; import { Item } from '../types'; export function useInventory() { const [items, setItems] = useState<Item[]>([]); return { items, setItems }; }

// Item filter handler
