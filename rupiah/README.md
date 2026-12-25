# @raqolbi/rupiah

```ts
import { readRupiah, rupiah } from "@raqolbi/rupiah";

rupiah(28000); // "Rp 28.000"

const read = readRupiah("Rp 28.000");
if (read.ok) read.value; // 28000
else read.problem; // a sentence for the person who typed it
```

This package is the example in part 23 of [TypeScript from Scratch](https://raqolbi.my.id/notes/series/typescript/).
